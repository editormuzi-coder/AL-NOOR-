import { SAMPLE_AYAHS, SURAHS } from '@/src/data/quranMeta';
import type { AppSettings } from '@/src/context/AppContext';
import type { HadithGradeCategory } from '@/src/data/coreMeta';
import { loadMasnoonDuasDataset } from './duasData';
import {
  COMPLETE_HADITH_COLLECTIONS,
  fetchHadithCatalog,
  loadHadithChunk,
  loadHadithCollectionMeta,
} from './hadithData';
import { getOfflineSurah, getOfflineTranslation } from './offlineDb';
import {
  fetchTranslationEdition,
  getTranslationMeta,
  type TranslationEditionId,
  type UrduTranslationId,
} from './quranCommentary';
import {
  getGlobalAyahNumber,
  getSurahMeta,
  loadIndoPakQuran,
  normalizeQuranAyahText,
} from './quranData';

export interface AyahMomentItem {
  key: string;
  surahId: number;
  ayahNum: number;
  surahName: string;
  surahArabic: string;
  ar: string;
  ref: string;
  href: string;
  fallbackUr: string;
  fallbackEn: string;
}

export interface AyahMomentTranslationState {
  text: string;
  language: 'ur' | 'en';
  edition: TranslationEditionId;
  translatorLabel: string;
  loading: boolean;
}

export interface HadithMomentItem {
  key: string;
  collectionId: string;
  bookName: string;
  bookNameUr: string;
  hadithNumber: string;
  ar: string;
  ur: string;
  en: string;
  grade?: string;
  gradeCategory?: HadithGradeCategory;
  ref: string;
  href: string;
}

export interface DuaMomentItem {
  key: string;
  id: string;
  title: string;
  titleUr: string;
  ar: string;
  ur: string;
  en: string;
  ref: string;
  refUr: string;
  href: string;
}

export interface ResolvedQuranTranslationConfig {
  language: 'ur' | 'en';
  edition: TranslationEditionId;
  translatorLabel: string;
}

const TOTAL_QURAN_AYAHS = SURAHS.reduce((sum, s) => sum + s.ayahs, 0);

const CUMULATIVE_SURAH_END = (() => {
  const ranges: Array<{ surahId: number; startGlobal: number; endGlobal: number }> = [];
  let cursor = 1;
  for (const s of SURAHS) {
    ranges.push({ surahId: s.id, startGlobal: cursor, endGlobal: cursor + s.ayahs - 1 });
    cursor += s.ayahs;
  }
  return ranges;
})();

function globalToSurahAyah(globalNum: number): { surahId: number; ayahNum: number } {
  const clamped = Math.max(1, Math.min(TOTAL_QURAN_AYAHS, globalNum));
  let lo = 0;
  let hi = CUMULATIVE_SURAH_END.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const range = CUMULATIVE_SURAH_END[mid];
    if (clamped < range.startGlobal) {
      hi = mid - 1;
    } else if (clamped > range.endGlobal) {
      lo = mid + 1;
    } else {
      return { surahId: range.surahId, ayahNum: clamped - range.startGlobal + 1 };
    }
  }
  return { surahId: 1, ayahNum: 1 };
}

function randomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  return Math.floor(Math.random() * maxExclusive);
}

export function resolveEffectiveQuranTranslation(
  settings: Pick<
    AppSettings,
    'quranTranslation' | 'quranSelectedTranslations' | 'urduTranslationEdition' | 'lang'
  >
): ResolvedQuranTranslationConfig {
  const selectedArr = settings.quranSelectedTranslations;
  let language: 'ur' | 'en';
  if (Array.isArray(selectedArr) && selectedArr.length === 1) {
    language = selectedArr[0] === 'en' ? 'en' : 'ur';
  } else if (settings.quranTranslation === 'ur' || settings.quranTranslation === 'en') {
    language = settings.quranTranslation;
  } else {
    language = settings.lang === 'en' ? 'en' : 'ur';
  }

  const urduEdition: UrduTranslationId = settings.urduTranslationEdition ?? 'ur.jalandhry';
  const edition: TranslationEditionId = language === 'ur' ? urduEdition : 'en.sahih';
  const meta = getTranslationMeta(edition);
  const translatorLabel = language === 'ur' ? meta.translatorUr : meta.translator;

  return { language, edition, translatorLabel };
}

export function getSyncInitialAyahMoment(): AyahMomentItem {
  const keys = Object.keys(SAMPLE_AYAHS);
  const firstSurahId = Number(keys[0] ?? 1) || 1;
  const sampleList = SAMPLE_AYAHS[String(firstSurahId)] ?? [];
  const sample = sampleList[0] ?? {
    n: 1,
    ar: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    ur: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    en: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
  };
  const meta = getSurahMeta(firstSurahId);
  return {
    key: `ayah-${firstSurahId}-${sample.n}`,
    surahId: firstSurahId,
    ayahNum: sample.n,
    surahName: meta?.name ?? 'Al-Fatihah',
    surahArabic: meta?.arabic ?? 'الفاتحة',
    ar: normalizeQuranAyahText(firstSurahId, sample.n, sample.ar),
    ref: `${meta?.name ?? 'Al-Fatihah'} · ${firstSurahId}:${sample.n}`,
    href: `/library/quran/${firstSurahId}?ayah=${sample.n}`,
    fallbackUr: sample.ur,
    fallbackEn: sample.en,
  };
}

export async function pickRandomAyahMoment(excludeKey?: string): Promise<AyahMomentItem> {
  try {
    const indopak = await loadIndoPakQuran();
    if (indopak && indopak.length === 114) {
      let chosen: AyahMomentItem | null = null;
      for (let attempt = 0; attempt < 12; attempt++) {
        const globalNum = randomInt(TOTAL_QURAN_AYAHS) + 1;
        const { surahId, ayahNum } = globalToSurahAyah(globalNum);
        const rawAr = indopak[surahId - 1]?.[ayahNum - 1];
        if (!rawAr) continue;
        const cleanedAr = normalizeQuranAyahText(surahId, ayahNum, rawAr).trim();
        if (!cleanedAr) continue;
        const key = `ayah-${surahId}-${ayahNum}`;
        if (key === excludeKey) continue;
        // Prefer ayahs that read comfortably on a home carousel card while allowing fallback
        if (cleanedAr.length > 380 && attempt < 9) continue;

        const meta = getSurahMeta(surahId);
        const sampleMatch = (SAMPLE_AYAHS[String(surahId)] ?? []).find((a) => a.n === ayahNum);
        chosen = {
          key,
          surahId,
          ayahNum,
          surahName: meta?.name ?? `Surah ${surahId}`,
          surahArabic: meta?.arabic ?? '',
          ar: cleanedAr,
          ref: `${meta?.name ?? `Surah ${surahId}`} · ${surahId}:${ayahNum}`,
          href: `/library/quran/${surahId}?ayah=${ayahNum}`,
          fallbackUr: sampleMatch?.ur ?? '',
          fallbackEn: sampleMatch?.en ?? '',
        };
        break;
      }
      if (chosen) return chosen;
    }
  } catch {
    // Fallback below to bundled sample Ayahs across bundled Surahs
  }

  const bundled: AyahMomentItem[] = Object.entries(SAMPLE_AYAHS).flatMap(([idStr, list]) => {
    const sId = Number(idStr);
    const meta = getSurahMeta(sId);
    if (!meta) return [];
    return list.map((a) => ({
      key: `ayah-${sId}-${a.n}`,
      surahId: sId,
      ayahNum: a.n,
      surahName: meta.name,
      surahArabic: meta.arabic,
      ar: normalizeQuranAyahText(sId, a.n, a.ar),
      ref: `${meta.name} · ${sId}:${a.n}`,
      href: `/library/quran/${sId}?ayah=${a.n}`,
      fallbackUr: a.ur,
      fallbackEn: a.en,
    }));
  });
  const pool = bundled.filter((b) => b.key !== excludeKey);
  const list = pool.length ? pool : bundled;
  if (!list.length) return getSyncInitialAyahMoment();
  return list[randomInt(list.length)];
}

export async function resolveAyahMomentTranslation(
  item: AyahMomentItem,
  config: ResolvedQuranTranslationConfig,
  signal?: AbortSignal
): Promise<AyahMomentTranslationState> {
  const { edition, language, translatorLabel } = config;

  // 1. Primary path: fetch exact selected edition via unified cache / IDB / bundled / API
  try {
    const res = await fetchTranslationEdition(edition, item.surahId, signal);
    const entry = res.ayahs.find((a) => a.ayah === item.ayahNum);
    const text = entry?.text?.trim() ?? '';
    if (text) {
      return {
        text,
        language,
        edition,
        translatorLabel,
        loading: false,
      };
    }
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  // 2. Offline resilience in the SAME language (never mix Urdu/English)
  if (language === 'ur') {
    // All 114 surahs of ur.maududi are bundled locally in /data/tafsir/tafheem/${surahId}.json
    try {
      const offlineSameLang = await getOfflineTranslation<{
        ayahs?: Array<{ ayah: number; text: string }>;
      }>('ur.jalandhry', item.surahId);
      const jalText = offlineSameLang?.payload?.ayahs
        ?.find((a) => a.ayah === item.ayahNum)
        ?.text?.trim();
      if (jalText) {
        const meta = getTranslationMeta('ur.jalandhry');
        return {
          text: jalText,
          language: 'ur',
          edition: 'ur.jalandhry',
          translatorLabel: meta.translatorUr,
          loading: false,
        };
      }
      if (edition !== 'ur.maududi') {
        const maududi = await fetchTranslationEdition('ur.maududi', item.surahId, signal);
        const mText = maududi.ayahs.find((a) => a.ayah === item.ayahNum)?.text?.trim();
        if (mText) {
          const meta = getTranslationMeta('ur.maududi');
          return {
            text: mText,
            language: 'ur',
            edition: 'ur.maududi',
            translatorLabel: meta.translatorUr,
            loading: false,
          };
        }
      }
    } catch {
      // continue to offline surah/sample check
    }
    if (item.fallbackUr) {
      return {
        text: item.fallbackUr,
        language: 'ur',
        edition: 'ur.jalandhry',
        translatorLabel: getTranslationMeta('ur.jalandhry').translatorUr,
        loading: false,
      };
    }
  } else {
    try {
      const offlineSurah = await getOfflineSurah(item.surahId);
      const enText = offlineSurah?.ayahs
        ?.find((a) => a.n === item.ayahNum)
        ?.en?.trim();
      if (enText) {
        return {
          text: enText,
          language: 'en',
          edition: 'en.sahih',
          translatorLabel,
          loading: false,
        };
      }
    } catch {
      // continue
    }
    if (item.fallbackEn) {
      return {
        text: item.fallbackEn,
        language: 'en',
        edition: 'en.sahih',
        translatorLabel,
        loading: false,
      };
    }
  }

  // Ensure global number reference calculation stays aligned cleanly
  void getGlobalAyahNumber(item.surahId, item.ayahNum);

  return {
    text: '',
    language,
    edition,
    translatorLabel,
    loading: false,
  };
}

const SYNC_FALLBACK_HADITH: HadithMomentItem = {
  key: 'hadith-bukhari-1',
  collectionId: 'bukhari',
  bookName: 'Sahih al-Bukhari',
  bookNameUr: 'صحیح بخاری',
  hadithNumber: '1',
  ar: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
  ur: 'تمام اعمال کا دارومدار نیتوں پر ہے اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔',
  en: 'The reward of deeds depends upon the intentions and every person will get the reward according to what they have intended.',
  grade: 'Sahih',
  gradeCategory: 'sahih',
  ref: 'Sahih al-Bukhari · #1',
  href: '/library/hadith/bukhari/1#hadith-1',
};

const SYNC_FALLBACK_DUA: DuaMomentItem = {
  key: 'dua-hasanah',
  id: 'hasanah',
  title: 'Good in This World & the Hereafter',
  titleUr: 'دنیا و آخرت کی بھلائی کی دعا',
  ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔',
  en: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
  ref: 'Quran 2:201',
  refUr: 'القرآن ۲:۲۰۱',
  href: '/library/duas',
};

export function getSyncInitialHadithMoment(): HadithMomentItem | null {
  return SYNC_FALLBACK_HADITH;
}

export async function pickRandomHadithMoment(
  excludeKey?: string,
  preferredLang: 'ur' | 'en' = 'ur'
): Promise<HadithMomentItem | null> {
  const { HADITH_COLLECTIONS, HADITH_ITEMS } = await import('@/src/data/hadithMeta');
  try {
    const catalog = await fetchHadithCatalog();
    const candidates = (catalog?.collections ?? []).filter((c) => {
      if (!COMPLETE_HADITH_COLLECTIONS.has(c.id) || c.chunkCount <= 0) return false;
      return preferredLang === 'en' ? c.totalHadiths > 0 : c.urduCount > 0;
    });

    const collectionIds = candidates.length
      ? candidates.map((c) => c.id)
      : Array.from(COMPLETE_HADITH_COLLECTIONS);

    // Shuffle candidate order across attempts so every collection stays reachable without biasing one book
    for (let attempt = 0; attempt < 6; attempt++) {
      const colId = collectionIds[randomInt(collectionIds.length)];
      const colInfo = HADITH_COLLECTIONS.find((c) => c.id === colId);
      const meta = await loadHadithCollectionMeta(colId).catch(() => null);
      if (!meta || !meta.chunkFiles.length) continue;

      const chunkFile = meta.chunkFiles[randomInt(meta.chunkFiles.length)];
      const items = await loadHadithChunk(colId, chunkFile).catch(() => []);
      if (!items.length) continue;

      const validAll = items.filter((h) => {
        const key = `hadith-${colId}-${h.id}`;
        const hasTargetTrans =
          preferredLang === 'en'
            ? Boolean(h.en && h.en.trim().length > 0)
            : Boolean(h.ur && h.ur.trim().length > 0);
        return key !== excludeKey && hasTargetTrans && Boolean(h.chapterId);
      });
      if (!validAll.length) continue;

      const comfortable = validAll.filter((h) => {
        const transLen = (preferredLang === 'en' ? h.en : h.ur).trim().length;
        return transLen <= 680;
      });
      const pool = comfortable.length ? comfortable : validAll;
      const picked = pool[randomInt(pool.length)];
      const numStr = String(picked.internationalNumber ?? picked.number);

      return {
        key: `hadith-${colId}-${picked.id}`,
        collectionId: colId,
        bookName: colInfo?.name ?? meta.name,
        bookNameUr: colInfo?.urdu ?? meta.urdu,
        hadithNumber: numStr,
        ar: picked.ar.trim(),
        ur: (picked.ur ?? '').trim(),
        en: (picked.en ?? '').trim(),
        grade: picked.grade?.trim(),
        gradeCategory: picked.gradeCategory,
        ref: picked.ref || `${colInfo?.name ?? meta.name} · #${numStr}`,
        href: `/library/hadith/${colId}/${picked.chapterId}#hadith-${numStr}`,
      };
    }
  } catch {
    // Fallback below to bundled Hadith items
  }

  const pool = HADITH_ITEMS.filter((h) => {
    const hasTargetTrans =
      preferredLang === 'en'
        ? Boolean(h.en && h.en.trim().length > 0)
        : Boolean(h.ur && h.ur.trim().length > 0);
    return `hadith-${h.collectionId ?? 'bukhari'}-${h.id}` !== excludeKey && hasTargetTrans;
  });
  const list = pool.length ? pool : HADITH_ITEMS;
  if (!list.length) return getSyncInitialHadithMoment();
  const h = list[randomInt(list.length)];
  const col = HADITH_COLLECTIONS.find((c) => c.id === (h.collectionId ?? 'bukhari'));
  const numStr = String(h.internationalNumber ?? h.number);
  return {
    key: `hadith-${h.collectionId ?? 'bukhari'}-${h.id}`,
    collectionId: h.collectionId ?? 'bukhari',
    bookName: col?.name ?? 'Sahih al-Bukhari',
    bookNameUr: col?.urdu ?? 'صحیح بخاری',
    hadithNumber: numStr,
    ar: h.ar.trim(),
    ur: h.ur.trim(),
    en: h.en.trim(),
    grade: h.grade?.trim(),
    gradeCategory: h.gradeCategory,
    ref: h.ref || `${col?.name ?? 'Sahih al-Bukhari'} · #${numStr}`,
    href: `/library/hadith/${h.collectionId ?? 'bukhari'}/${h.chapterId}#hadith-${numStr}`,
  };
}

export function getSyncInitialDuaMoment(): DuaMomentItem | null {
  return SYNC_FALLBACK_DUA;
}

export async function pickRandomDuaMoment(excludeKey?: string): Promise<DuaMomentItem | null> {
  try {
    const dataset = await loadMasnoonDuasDataset();
    const valid = dataset.items.filter((d) => {
      const ar = (d.ar || d.introAr || '').trim();
      const ur = (d.ur || d.introUr || '').trim();
      return ar.length > 0 && ur.length > 0 && `dua-${d.id}` !== excludeKey;
    });
    const pool = valid.length
      ? valid
      : dataset.items.filter(
          (d) => (d.ar || d.introAr || '').trim().length > 0 && (d.ur || d.introUr || '').trim().length > 0
        );
    if (pool.length > 0) {
      const comfortable = pool.filter(
        (d) => (d.ar || d.introAr || '').trim().length <= 680 && (d.ur || d.introUr || '').trim().length <= 680
      );
      const finalPool = comfortable.length ? comfortable : pool;
      const d = finalPool[randomInt(finalPool.length)];
      return {
        key: `dua-${d.id}`,
        id: d.id,
        title: d.title,
        titleUr: d.titleUr,
        ar: (d.ar || d.introAr || '').trim(),
        ur: (d.ur || d.introUr || '').trim(),
        en: (d.en || d.introEn || '').trim(),
        ref: (d.ref || d.refUr || '').trim(),
        refUr: (d.refUr || d.ref || '').trim(),
        href: `/library/duas?id=${encodeURIComponent(d.id)}`,
      };
    }
  } catch {
    // Fallback below
  }
  return getSyncInitialDuaMoment();
}
