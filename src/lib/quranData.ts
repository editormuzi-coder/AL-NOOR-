import { useEffect, useState } from 'react';
import type { AyahItem, AyahSajda, SurahMeta } from '@/src/data/coreMeta';
import {
  QURAN_STRUCTURE,
  RECITER_EDITIONS,
  SAMPLE_AYAHS,
  SURAHS,
} from '@/src/data/quranMeta';
import {
  formatQuranArabicDisplay,
  normalizeQuranAyahText,
  splitQuranArabicSegments,
  toArabicIndic,
  type QuranArabicSegment,
} from './quranTextFormat';
import {
  getOfflineAudioBlob,
  getOfflineSurah,
  getOfflineTranslation,
  makeTranslationKey,
  saveOfflineSurah,
  saveOfflineTranslation,
} from './offlineDb';
import { assetUrl } from './runtime';

const QURAN_CACHE_PREFIX = 'alnoor:quran:';
export const DEFAULT_QURAN_EDITIONS = [
  'quran-uthmani',
  'ur.jalandhry',
  'en.sahih',
];

const SURAH_OFFSET: Record<number, number> = (() => {
  const map: Record<number, number> = {};
  let total = 0;
  for (const s of SURAHS) {
    map[s.id] = total;
    total += s.ayahs;
  }
  return map;
})();

export {
  formatQuranArabicDisplay,
  normalizeQuranAyahText,
  splitQuranArabicSegments,
  toArabicIndic,
  type QuranArabicSegment,
};

export const getSurahMeta = (id: number): SurahMeta | undefined =>
  SURAHS.find((s) => s.id === id);

export const getGlobalAyahNumber = (surahId: number, ayahNum: number): number =>
  (SURAH_OFFSET[surahId] ?? 0) + ayahNum;

function findBoundaryIndex(starts: number[], globalAyah: number): number {
  let lo = 0;
  let hi = starts.length - 1;
  let ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] <= globalAyah) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans + 1; // 1-indexed
}

const SAJDA_BY_GLOBAL = new Map(
  QURAN_STRUCTURE.sajdas.map((s) => [s.global, s])
);

const RUKU_STARTS_SET = new Set(QURAN_STRUCTURE.rukuStarts);
const HQ_STARTS_SET = new Set(QURAN_STRUCTURE.hqStarts);
const PAGE_STARTS_SET = new Set(QURAN_STRUCTURE.pageStarts);

export interface AyahStructuralInfo {
  global: number;
  juz: number;
  hizb: number;
  hizbQuarter: number;
  quarterInHizb: 0 | 1 | 2 | 3; // 0=Hizb start, 1=Rub (1/4), 2=Nisf (1/2), 3=Thalathat Arba (3/4)
  isHizbQuarterStart: boolean;
  ruku: number;
  rukuInSurah: number;
  isRukuStart: boolean;
  isRukuEnd: boolean;
  page: number;
  isPageStart: boolean;
  manzil: number;
  sajda: AyahSajda | null;
}

const STRUCTURAL_INFO_CACHE = new Map<number, AyahStructuralInfo>();

export function getAyahStructuralInfo(surahId: number, ayahNum: number): AyahStructuralInfo {
  const cacheKey = surahId * 1000 + ayahNum;
  const cached = STRUCTURAL_INFO_CACHE.get(cacheKey);
  if (cached) return cached;

  const global = getGlobalAyahNumber(surahId, ayahNum);
  const firstSurahGlobal = getGlobalAyahNumber(surahId, 1);
  const meta = getSurahMeta(surahId);
  const lastSurahGlobal = getGlobalAyahNumber(surahId, meta?.ayahs ?? ayahNum);

  const ruku = findBoundaryIndex(QURAN_STRUCTURE.rukuStarts, global);
  const firstSurahRuku = findBoundaryIndex(QURAN_STRUCTURE.rukuStarts, firstSurahGlobal);
  const rukuInSurah = Math.max(1, ruku - firstSurahRuku + 1);

  const hizbQuarter = findBoundaryIndex(QURAN_STRUCTURE.hqStarts, global);
  const juz = Math.min(30, Math.max(1, Math.ceil(hizbQuarter / 8)));
  const hizb = Math.min(60, Math.max(1, Math.ceil(hizbQuarter / 4)));
  const quarterInHizb = ((hizbQuarter - 1) % 4) as 0 | 1 | 2 | 3;

  const page = findBoundaryIndex(QURAN_STRUCTURE.pageStarts, global);
  const manzil = findBoundaryIndex(QURAN_STRUCTURE.manzilStarts, global);
  const sajdaRec = SAJDA_BY_GLOBAL.get(global);

  const isRukuStart = RUKU_STARTS_SET.has(global);
  const isRukuEnd =
    global === lastSurahGlobal || RUKU_STARTS_SET.has(global + 1);

  const info: AyahStructuralInfo = {
    global,
    juz,
    hizb,
    hizbQuarter,
    quarterInHizb,
    isHizbQuarterStart: HQ_STARTS_SET.has(global),
    ruku,
    rukuInSurah,
    isRukuStart,
    isRukuEnd,
    page,
    isPageStart: PAGE_STARTS_SET.has(global),
    manzil,
    sajda: sajdaRec
      ? {
          recommended: sajdaRec.recommended,
          obligatory: sajdaRec.obligatory,
        }
      : null,
  };
  STRUCTURAL_INFO_CACHE.set(cacheKey, info);
  return info;
}

let indopakCache: string[][] | null = null;
let indopakPromise: Promise<string[][] | null> | null = null;

export function getIndoPakSurahSync(surahId: number): string[] | null {
  if (!indopakCache) return null;
  return indopakCache[surahId - 1] ?? null;
}

export function loadIndoPakQuran(): Promise<string[][] | null> {
  if (indopakCache) return Promise.resolve(indopakCache);
  if (typeof fetch === 'undefined') return Promise.resolve(null);
  if (!indopakPromise) {
    indopakPromise = fetch(assetUrl('/data/quran-indopak.json'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length === 114) {
          indopakCache = data as string[][];
          return indopakCache;
        }
        indopakPromise = null;
        return null;
      })
      .catch(() => {
        indopakPromise = null;
        return null;
      });
  }
  return indopakPromise;
}

export interface QuranParaSlice {
  surahId: number;
  name: string;
  arabic: string;
  type: 'Makki' | 'Madani';
  totalAyahs: number;
  fromAyah: number;
  toAyah: number;
  isPartial: boolean;
}

export interface QuranParaInfo {
  para: number;
  arabic: string;
  name: string;
  startGlobal: number;
  endGlobal: number;
  slices: QuranParaSlice[];
}

export const PARA_NAMES: Array<{ arabic: string; name: string }> = [
  { arabic: 'الم', name: 'Alif Lam Meem' },
  { arabic: 'سَيَقُولُ', name: 'Sayaqool' },
  { arabic: 'تِلْكَ الرُّسُلُ', name: 'Tilkal Rusul' },
  { arabic: 'لَنْ تَنَالُوا', name: 'Lan Tana Loo' },
  { arabic: 'وَالْمُحْصَنَاتُ', name: 'Wal Mohsanat' },
  { arabic: 'لَا يُحِبُّ اللَّهُ', name: 'La Yuhibbullah' },
  { arabic: 'وَإِذَا سَمِعُوا', name: 'Wa Iza Samiu' },
  { arabic: 'وَلَوْ أَنَّنَا', name: 'Wa Lau Annana' },
  { arabic: 'قَالَ الْمَلَأُ', name: 'Qalal Malao' },
  { arabic: 'وَاعْلَمُوا', name: "Wa A'lamu" },
  { arabic: 'يَعْتَذِرُونَ', name: 'Yatazeroon' },
  { arabic: 'وَمَا مِنْ دَابَّةٍ', name: "Wa Mamin Da'abat" },
  { arabic: 'وَمَا أُبَرِّئُ', name: 'Wa Ma Ubrioo' },
  { arabic: 'رُبَمَا', name: 'Rubama' },
  { arabic: 'سُبْحَانَ الَّذِي', name: 'Subhanallazi' },
  { arabic: 'قَالَ أَلَمْ', name: 'Qal Alam' },
  { arabic: 'اقْتَرَبَ', name: 'Aqtarabo' },
  { arabic: 'قَدْ أَفْلَحَ', name: 'Qadd Aflaha' },
  { arabic: 'وَقَالَ الَّذِينَ', name: 'Wa Qalallazina' },
  { arabic: 'أَمَّنْ خَلَقَ', name: "A'man Khalaq" },
  { arabic: 'اتْلُ مَا أُوحِيَ', name: 'Utlu Ma Oohi' },
  { arabic: 'وَمَنْ يَقْنُتْ', name: 'Wa Manyaqnut' },
  { arabic: 'وَمَا لِيَ', name: 'Wa Mali' },
  { arabic: 'فَمَنْ أَظْلَمُ', name: 'Faman Azlam' },
  { arabic: 'إِلَيْهِ يُرَدُّ', name: 'Elahe Yuruddo' },
  { arabic: 'حم', name: 'Ha Meem' },
  { arabic: 'قَالَ فَمَا خَطْبُكُمْ', name: 'Qala Fama Khatbukum' },
  { arabic: 'قَدْ سَمِعَ اللَّهُ', name: 'Qadd Sami Allah' },
  { arabic: 'تَبَارَكَ الَّذِي', name: 'Tabarakallazi' },
  { arabic: 'عَمَّ يَتَسَاءَلُونَ', name: "Amma Yatasa'aloon" },
];

export const QURAN_PARAS: QuranParaInfo[] = (() => {
  const totalQuranAyahs = SURAHS.reduce((acc, s) => acc + s.ayahs, 0);
  const paras: QuranParaInfo[] = [];
  for (let para = 1; para <= 30; para++) {
    const startGlobal = QURAN_STRUCTURE.hqStarts[(para - 1) * 8] ?? 1;
    const endGlobal =
      para < 30 ? (QURAN_STRUCTURE.hqStarts[para * 8] ?? totalQuranAyahs + 1) - 1 : totalQuranAyahs;
    const slices: QuranParaSlice[] = [];
    for (const s of SURAHS) {
      const sStart = (SURAH_OFFSET[s.id] ?? 0) + 1;
      const sEnd = sStart + s.ayahs - 1;
      const overlapStart = Math.max(startGlobal, sStart);
      const overlapEnd = Math.min(endGlobal, sEnd);
      if (overlapStart <= overlapEnd) {
        const fromAyah = overlapStart - sStart + 1;
        const toAyah = overlapEnd - sStart + 1;
        slices.push({
          surahId: s.id,
          name: s.name,
          arabic: s.arabic,
          type: s.type,
          totalAyahs: s.ayahs,
          fromAyah,
          toAyah,
          isPartial: fromAyah > 1 || toAyah < s.ayahs,
        });
      }
    }
    const label = PARA_NAMES[para - 1] ?? { arabic: '', name: `Para ${para}` };
    paras.push({
      para,
      arabic: label.arabic,
      name: label.name,
      startGlobal,
      endGlobal,
      slices,
    });
  }
  return paras;
})();

export function enrichAyahMetadata(surahId: number, ayah: AyahItem): AyahItem {
  const info = getAyahStructuralInfo(surahId, ayah.n);
  const indopakAr = getIndoPakSurahSync(surahId)?.[ayah.n - 1];
  return {
    ...ayah,
    global: ayah.global ?? info.global,
    juz: ayah.juz ?? info.juz,
    ruku: ayah.ruku ?? info.ruku,
    hizbQuarter: ayah.hizbQuarter ?? info.hizbQuarter,
    page: ayah.page ?? info.page,
    manzil: ayah.manzil ?? info.manzil,
    sajda: ayah.sajda ?? (info.sajda ?? false),
    ar: normalizeQuranAyahText(surahId, ayah.n, indopakAr ?? ayah.ar),
  };
}

export const getReciterAudioUrl = (
  reciterId: string,
  surahId: number,
  ayahNum: number
): string => {
  const edition = RECITER_EDITIONS[reciterId] ?? RECITER_EDITIONS.alafasy;
  const global = getGlobalAyahNumber(surahId, ayahNum);
  return `https://cdn.islamic.network/quran/audio/128/${edition}/${global}.mp3`;
};

export async function resolvePlayableAudioSrc(
  reciterId: string,
  surahId: number,
  ayahNum: number
): Promise<{ src: string; revoke?: () => void; offline: boolean }> {
  const blob = await getOfflineAudioBlob(reciterId, surahId, ayahNum);
  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    return {
      src: objectUrl,
      revoke: () => URL.revokeObjectURL(objectUrl),
      offline: true,
    };
  }
  return {
    src: getReciterAudioUrl(reciterId, surahId, ayahNum),
    offline: false,
  };
}

export function getCachedSurahSync(surahId: number): AyahItem[] | null {
  try {
    const raw = localStorage.getItem(`${QURAN_CACHE_PREFIX}${surahId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length
      ? (parsed as AyahItem[]).map((a) => enrichAyahMetadata(surahId, a))
      : null;
  } catch {
    return null;
  }
}

export function setCachedSurahSync(surahId: number, ayahs: AyahItem[]): void {
  try {
    localStorage.setItem(`${QURAN_CACHE_PREFIX}${surahId}`, JSON.stringify(ayahs));
  } catch {
    // ignore storage quota errors on localStorage since IndexedDB is primary
  }
}

interface RawApiAyah {
  numberInSurah: number;
  number: number;
  juz?: number;
  ruku?: number;
  hizbQuarter?: number;
  page?: number;
  manzil?: number;
  sajda?: boolean | AyahSajda;
  text: string;
}

export async function fetchAndStoreSurah(
  surahId: number,
  editions: string[] = DEFAULT_QURAN_EDITIONS,
  signal?: AbortSignal
): Promise<AyahItem[]> {
  const requested = editions.includes('quran-uthmani')
    ? editions
    : ['quran-uthmani', ...editions];

  const url = `https://api.alquran.cloud/v1/surah/${surahId}/editions/${requested.join(',')}`;
  const [, indopakData] = await Promise.all([
    Promise.resolve(),
    loadIndoPakQuran(),
  ]);
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Quran service unavailable');
  const json = await res.json();
  const data = json?.data;
  if (!Array.isArray(data) || !data.length) throw new Error('Unexpected Quran response');

  const byEdition = new Map<string, RawApiAyah[]>();
  for (const ed of data) {
    const id = ed?.edition?.identifier;
    if (id && Array.isArray(ed.ayahs)) {
      byEdition.set(id, ed.ayahs);
    }
  }

  const arabicList = byEdition.get('quran-uthmani') ?? data[0].ayahs ?? [];
  const indopakList = indopakData?.[surahId - 1] ?? getIndoPakSurahSync(surahId);
  const urList = byEdition.get('ur.jalandhry') ?? [];
  const enList = byEdition.get('en.sahih') ?? [];

  const ayahs: AyahItem[] = arabicList.map((a: RawApiAyah, idx: number) =>
    enrichAyahMetadata(surahId, {
      n: a.numberInSurah,
      global: a.number,
      juz: a.juz,
      ruku: a.ruku,
      hizbQuarter: a.hizbQuarter,
      page: a.page,
      manzil: a.manzil,
      sajda: a.sajda,
      ar: indopakList?.[a.numberInSurah - 1] ?? a.text ?? '',
      ur: urList[idx]?.text ?? '',
      en: enList[idx]?.text ?? '',
      tr: '',
    })
  );

  if (!ayahs.length) throw new Error('Empty surah');

  const sizeBytes = new Blob([JSON.stringify(ayahs)]).size;
  await saveOfflineSurah({
    id: surahId,
    ayahs,
    editions: requested,
    updatedAt: Date.now(),
    sizeBytes,
  });

  // Also index individual translation editions into the dedicated translations store
  const mirrorEditions: Array<{ id: string; field: 'ur' | 'en'; source: string }> = [
    { id: 'ur.jalandhry', field: 'ur', source: 'AlQuran Cloud (ur.jalandhry)' },
    { id: 'en.sahih', field: 'en', source: 'AlQuran Cloud (en.sahih)' },
  ];
  for (const ed of mirrorEditions) {
    if (!requested.includes(ed.id)) continue;
    const mappedAyahs = ayahs.map((a) => ({ ayah: a.n, text: String(a[ed.field] ?? '').trim() }));
    if (mappedAyahs.some((a) => a.text.length > 0)) {
      const trPayload = {
        edition: ed.id,
        surah: surahId,
        source: ed.source,
        ayahs: mappedAyahs,
      };
      await saveOfflineTranslation({
        key: makeTranslationKey(ed.id, surahId),
        edition: ed.id,
        surah: surahId,
        ayahCount: mappedAyahs.length,
        sizeBytes: new Blob([JSON.stringify(trPayload)]).size,
        updatedAt: Date.now(),
        payload: trPayload,
      });
    }
  }

  setCachedSurahSync(surahId, ayahs);
  return ayahs;
}

export function useSurahReaderData(surahId: number, fallbackAyahs: AyahItem[]) {
  const [ayahs, setAyahs] = useState<AyahItem[]>(
    () => getCachedSurahSync(surahId) ?? fallbackAyahs.map((a) => enrichAyahMetadata(surahId, a))
  );
  const [status, setStatus] = useState<'cached' | 'loading' | 'live' | 'offline'>(() =>
    getCachedSurahSync(surahId) ? 'cached' : 'loading'
  );
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    let active = true;
    const syncCached = getCachedSurahSync(surahId);
    const expectedCount = getSurahMeta(surahId)?.ayahs ?? 0;
    const isComplete = (list: AyahItem[] | null | undefined): boolean =>
      Boolean(list && list.length > 0 && (expectedCount === 0 || list.length >= expectedCount));
    const normalizeList = (list: AyahItem[]): AyahItem[] =>
      list.map((a) => enrichAyahMetadata(surahId, a));

    (async () => {
      const [idbRecord, urOffline, enOffline, indopakAll] = await Promise.all([
        getOfflineSurah(surahId),
        getOfflineTranslation<{ ayahs?: Array<{ ayah: number; text: string }> }>('ur.jalandhry', surahId),
        getOfflineTranslation<{ ayahs?: Array<{ ayah: number; text: string }> }>('en.sahih', surahId),
        loadIndoPakQuran(),
      ]);
      if (!active) return;

      const hydrateFromTranslationStores = (list: AyahItem[]): AyahItem[] => {
        const urMap = new Map((urOffline?.payload?.ayahs ?? []).map((x) => [x.ayah, x.text]));
        const enMap = new Map((enOffline?.payload?.ayahs ?? []).map((x) => [x.ayah, x.text]));
        return list.map((a) => ({
          ...a,
          ur: a.ur || urMap.get(a.n) || '',
          en: a.en || enMap.get(a.n) || '',
          tr: a.tr || '',
        }));
      };

      if (idbRecord?.ayahs && isComplete(idbRecord.ayahs)) {
        setAyahs(hydrateFromTranslationStores(normalizeList(idbRecord.ayahs)));
        setStatus('cached');
        return;
      }

      if (syncCached && isComplete(syncCached)) {
        setAyahs(hydrateFromTranslationStores(normalizeList(syncCached)));
        setStatus('cached');
        return;
      }

      const indopakSurah = indopakAll?.[surahId - 1];
      const hasAnyOfflineTranslation = Boolean(
        urOffline?.payload?.ayahs?.length || enOffline?.payload?.ayahs?.length
      );
      const indopakConstructed: AyahItem[] | null =
        indopakSurah && indopakSurah.length > 0
          ? hydrateFromTranslationStores(
              indopakSurah.map((arText, i) =>
                enrichAyahMetadata(surahId, {
                  n: i + 1,
                  ar: arText,
                  ur: fallbackAyahs.find((f) => f.n === i + 1)?.ur ?? '',
                  en: fallbackAyahs.find((f) => f.n === i + 1)?.en ?? '',
                  tr: fallbackAyahs.find((f) => f.n === i + 1)?.tr ?? '',
                })
              )
            )
          : null;

      if (indopakConstructed && hasAnyOfflineTranslation && isComplete(indopakConstructed)) {
        setAyahs(indopakConstructed);
        setStatus('cached');
        return;
      }

      const cachedPartial = idbRecord?.ayahs?.length
        ? hydrateFromTranslationStores(normalizeList(idbRecord.ayahs))
        : syncCached?.length
          ? hydrateFromTranslationStores(normalizeList(syncCached))
          : null;
      const initialDisplay =
        cachedPartial ?? indopakConstructed ?? hydrateFromTranslationStores(normalizeList(fallbackAyahs));

      setAyahs(initialDisplay);
      setStatus('loading');

      try {
        const live = await fetchAndStoreSurah(surahId, DEFAULT_QURAN_EDITIONS);
        if (active) {
          setAyahs(hydrateFromTranslationStores(live));
          setStatus('live');
        }
      } catch {
        if (active) {
          setAyahs(initialDisplay);
          setStatus(cachedPartial || indopakConstructed ? 'cached' : 'offline');
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [surahId, retryTick, fallbackAyahs]);

  return {
    ayahs,
    status,
    retry: () => setRetryTick((x) => x + 1),
  };
}

// Daily inspirations & moments derived from authentic bundled samples
export const BUNDLED_AYAH_ENTRIES = Object.entries(SAMPLE_AYAHS).flatMap(([idStr, list]) => {
  const meta = getSurahMeta(Number(idStr));
  if (!meta) return [];
  return list.map((a) => ({
    key: `ayah-${idStr}-${a.n}`,
    ar: a.ar,
    ur: a.ur,
    en: a.en,
    ref: `${meta.name} ${meta.id}:${a.n}`,
    href: `/library/quran/${meta.id}?ayah=${a.n}`,
    global: getGlobalAyahNumber(meta.id, a.n),
    surah: meta.id,
  }));
});
