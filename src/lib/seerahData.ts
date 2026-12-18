import { normalizeArabicForSearch } from './hadithData';
import { deleteOfflinePack, getOfflinePack, saveOfflinePack } from './offlineDb';
import { assetUrl } from './runtime';

export type SeerahLang = 'ur' | 'en' | 'roman';
export type SeerahBookId = 'pre-prophethood' | 'makki-period' | 'madani-period';

export type SeerahLocalizedText = Record<SeerahLang, string>;

export interface SeerahLanguageMeta {
  available: boolean;
  chapterCount: number;
  dir: 'rtl' | 'ltr';
  sourceLabel: string;
}

export interface SeerahCatalogBook {
  id: string;
  order: number;
  tone: string;
  arabic: string;
  periodBadge: SeerahLocalizedText;
  titles: SeerahLocalizedText;
  subtitles: SeerahLocalizedText;
  languages: Record<SeerahLang, SeerahLanguageMeta>;
}

export interface SeerahTocEntry {
  id: string;
  chapterNumber: number;
  title: string;
  periodLabel: string;
  dateLabel: string;
  hijriDate: string;
  sectionCount: number;
  paragraphCount: number;
}

export interface SeerahArabicQuote {
  text: string;
  reference?: string;
}

export interface SeerahChapterSection {
  heading?: string;
  dateLabel?: string;
  hijriDate?: string;
  arabicQuote?: SeerahArabicQuote;
  paragraphs: string[];
  notes?: string;
  sourceRef?: string;
}

export interface SeerahChapter {
  id: string;
  chapterNumber: number;
  bookId: string;
  lang: SeerahLang;
  title: string;
  periodLabel: string;
  dateLabel?: string;
  hijriDate?: string;
  arabicReference?: string;
  sections: SeerahChapterSection[];
  sourceAttribution?: string;
}

export interface SeerahBookMeta extends SeerahCatalogBook {
  descriptions: SeerahLocalizedText;
  toc: Record<SeerahLang, SeerahTocEntry[]>;
  licenseSummary: SeerahLocalizedText;
}

export interface SeerahCatalog {
  generatedAt: string;
  periodModel: string;
  books: SeerahCatalogBook[];
}

export const SEERAH_LANG_STORAGE_KEY = 'alnoor:seerah-lang';
const SEERAH_LANG_EVENT = 'alnoor:seerah-lang-change';

export const SEERAH_LANG_OPTIONS: Array<{
  id: SeerahLang;
  label: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
  subtitle: string;
}> = [
  {
    id: 'ur',
    label: 'Urdu (اردو)',
    shortLabel: 'اردو',
    dir: 'rtl',
    subtitle: 'اردو متن · دائیں سے بائیں',
  },
  {
    id: 'en',
    label: 'English',
    shortLabel: 'English',
    dir: 'ltr',
    subtitle: 'Complete English narrative',
  },
  {
    id: 'roman',
    label: 'Roman Urdu',
    shortLabel: 'Roman Urdu',
    dir: 'ltr',
    subtitle: 'Roman Urdu script (LTR)',
  },
];

export function isValidSeerahLang(val: string | null | undefined): val is SeerahLang {
  return val === 'ur' || val === 'en' || val === 'roman';
}

export function getStoredSeerahLang(fallback: 'ur' | 'en' = 'ur'): SeerahLang {
  try {
    const raw = window.localStorage.getItem(SEERAH_LANG_STORAGE_KEY);
    if (isValidSeerahLang(raw)) return raw;
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return fallback;
}

export function setStoredSeerahLang(lang: SeerahLang): void {
  try {
    window.localStorage.setItem(SEERAH_LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<SeerahLang>(SEERAH_LANG_EVENT, { detail: lang }));
  }
}

export function subscribeSeerahLang(cb: (lang: SeerahLang) => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const handler = (ev: Event) => {
    const custom = ev as CustomEvent<SeerahLang>;
    if (isValidSeerahLang(custom.detail)) {
      cb(custom.detail);
    }
  };
  const storageHandler = (ev: StorageEvent) => {
    if (ev.key === SEERAH_LANG_STORAGE_KEY && isValidSeerahLang(ev.newValue)) {
      cb(ev.newValue);
    }
  };
  window.addEventListener(SEERAH_LANG_EVENT, handler);
  window.addEventListener('storage', storageHandler);
  return () => {
    window.removeEventListener(SEERAH_LANG_EVENT, handler);
    window.removeEventListener('storage', storageHandler);
  };
}

export const INITIAL_SEERAH_BOOKS: SeerahCatalogBook[] = [
  {
    id: 'pre-prophethood',
    order: 1,
    tone: 'emerald',
    arabic: 'العهد المكي قبل البعثة',
    periodBadge: {
      en: 'Until 610 CE · Up to Age 40',
      ur: '610ء تک · عمر 40 سال تک',
      roman: '610 CE tak · Umar 40 saal tak',
    },
    titles: {
      en: 'Pre-Prophethood',
      ur: 'بعثت سے پہلے',
      roman: "Bi'that se Pehle",
    },
    subtitles: {
      en: "Arabia before Islam, the Prophet's ﷺ lineage and early life",
      ur: 'اسلام سے قبل عرب کے حالات، نسبِ مبارک اور ابتدائی حیاتِ طیبہ',
      roman: 'Islam se qabl Arab ke haalaat, nasab-e-mubarak aur ibtidai hayat-e-tayyibah',
    },
    languages: {
      ur: {
        available: true,
        chapterCount: 5,
        dir: 'rtl',
        sourceLabel: 'رسولِ اسلام محمد ﷺ (IslamHouse) اور مستند زمانی سیرت کارپس',
      },
      en: {
        available: true,
        chapterCount: 6,
        dir: 'ltr',
        sourceLabel: "The Prophet's Biography (IslamHouse · Educational Public Domain Notice)",
      },
      roman: {
        available: true,
        chapterCount: 5,
        dir: 'ltr',
        sourceLabel: 'Rasul-e-Islam ﷺ (IslamHouse) & Chronological Seerah Corpus (Roman Urdu)',
      },
    },
  },
  {
    id: 'makki-period',
    order: 2,
    tone: 'gold',
    arabic: 'العهد المكي',
    periodBadge: {
      en: '610–622 CE · Age 40–53',
      ur: '610ء تا 622ء · عمر 40 تا 53 سال',
      roman: '610–622 CE · Umar 40–53 saal',
    },
    titles: {
      en: 'Makki Period',
      ur: 'مکی دور',
      roman: 'Makki Daur',
    },
    subtitles: {
      en: 'Revelation, the call in Makkah, hardships and Hijrah',
      ur: 'نزولِ وحی، مکہ میں دعوتِ اسلام، مصائب اور ہجرتِ مدینہ',
      roman: 'Nuzul-e-Wahi, Makkah mein dawat-e-Islam, masaaib aur Hijrat-e-Madinah',
    },
    languages: {
      ur: {
        available: true,
        chapterCount: 8,
        dir: 'rtl',
        sourceLabel: 'رسولِ اسلام محمد ﷺ (IslamHouse) اور مستند زمانی سیرت کارپس',
      },
      en: {
        available: true,
        chapterCount: 8,
        dir: 'ltr',
        sourceLabel: "The Prophet's Biography (IslamHouse · Educational Public Domain Notice)",
      },
      roman: {
        available: true,
        chapterCount: 8,
        dir: 'ltr',
        sourceLabel: 'Rasul-e-Islam ﷺ (IslamHouse) & Chronological Seerah Corpus (Roman Urdu)',
      },
    },
  },
  {
    id: 'madani-period',
    order: 3,
    tone: 'jade',
    arabic: 'العهد المدني',
    periodBadge: {
      en: '622–632 CE · Age 53–63',
      ur: '622ء تا 632ء · عمر 53 تا 63 سال',
      roman: '622–632 CE · Umar 53–63 saal',
    },
    titles: {
      en: 'Madani Period',
      ur: 'مدنی دور',
      roman: 'Madani Daur',
    },
    subtitles: {
      en: 'Madinan community, treaties, conquest of Makkah and farewell',
      ur: 'مدنی معاشرہ، معاہدات، غزوات، فتحِ مکہ اور حجۃ الوداع',
      roman: "Madani mu'asharah, mu'ahadaat, ghazwaat, Fath-e-Makkah aur Hajjatul-Wada",
    },
    languages: {
      ur: {
        available: true,
        chapterCount: 17,
        dir: 'rtl',
        sourceLabel: 'رسولِ اسلام محمد ﷺ (IslamHouse) اور مستند زمانی سیرت کارپس',
      },
      en: {
        available: true,
        chapterCount: 11,
        dir: 'ltr',
        sourceLabel: "The Prophet's Biography (IslamHouse · Educational Public Domain Notice)",
      },
      roman: {
        available: true,
        chapterCount: 17,
        dir: 'ltr',
        sourceLabel: 'Rasul-e-Islam ﷺ (IslamHouse) & Chronological Seerah Corpus (Roman Urdu)',
      },
    },
  },
];

let catalogCache: SeerahCatalog | null = null;
const metaCache = new Map<string, SeerahBookMeta>();
const chaptersCache = new Map<string, SeerahChapter[]>();
const inflightMeta = new Map<string, Promise<SeerahBookMeta | null>>();
const inflightChapters = new Map<string, Promise<SeerahChapter[]>>();

export function getSeerahOfflinePackId(bookId: string): string {
  return `seerah:${bookId}`;
}

export async function fetchSeerahCatalog(): Promise<SeerahCatalog> {
  if (catalogCache) return catalogCache;
  try {
    const res = await fetch(assetUrl('/data/seerah/catalog.json'), { cache: 'no-cache' });
    if (!res.ok) throw new Error('Failed to load Seerah catalog');
    const data = (await res.json()) as SeerahCatalog;
    catalogCache = data;
    return data;
  } catch {
    return {
      generatedAt: '',
      periodModel: 'Three Historical Periods (Pre-Prophethood, Makki Period, Madani Period)',
      books: INITIAL_SEERAH_BOOKS,
    };
  }
}

export async function fetchSeerahBookMeta(bookId: string): Promise<SeerahBookMeta | null> {
  const cached = metaCache.get(bookId);
  if (cached) return cached;

  const existing = inflightMeta.get(bookId);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const offline = await getOfflinePack(getSeerahOfflinePackId(bookId));
      if (offline?.payload && typeof offline.payload === 'object') {
        const payload = offline.payload as {
          meta?: SeerahBookMeta;
          chaptersByLang?: Partial<Record<SeerahLang, SeerahChapter[]>>;
        };
        if (payload.meta) {
          metaCache.set(bookId, payload.meta);
          if (payload.chaptersByLang) {
            for (const [langKey, chs] of Object.entries(payload.chaptersByLang)) {
              if (chs) chaptersCache.set(`${bookId}/${langKey}`, chs);
            }
          }
          return payload.meta;
        }
      }

      const res = await fetch(assetUrl(`/data/seerah/${encodeURIComponent(bookId)}/meta.json`));
      if (!res.ok) return null;
      const meta = (await res.json()) as SeerahBookMeta;
      metaCache.set(bookId, meta);
      return meta;
    } catch {
      return null;
    } finally {
      inflightMeta.delete(bookId);
    }
  })();

  inflightMeta.set(bookId, promise);
  return promise;
}

export async function fetchSeerahChapters(
  bookId: string,
  lang: SeerahLang
): Promise<SeerahChapter[]> {
  const key = `${bookId}/${lang}`;
  const cached = chaptersCache.get(key);
  if (cached) return cached;

  const existing = inflightChapters.get(key);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const offline = await getOfflinePack(getSeerahOfflinePackId(bookId));
      if (offline?.payload && typeof offline.payload === 'object') {
        const payload = offline.payload as {
          chaptersByLang?: Partial<Record<SeerahLang, SeerahChapter[]>>;
        };
        const offlineList = payload.chaptersByLang?.[lang];
        if (offlineList && offlineList.length > 0) {
          chaptersCache.set(key, offlineList);
          return offlineList;
        }
      }

      const res = await fetch(
        assetUrl(`/data/seerah/${encodeURIComponent(bookId)}/${encodeURIComponent(lang)}/chapters.json`)
      );
      if (!res.ok) return [];
      const chapters = (await res.json()) as SeerahChapter[];
      chaptersCache.set(key, chapters);
      return chapters;
    } catch {
      return [];
    } finally {
      inflightChapters.delete(key);
    }
  })();

  inflightChapters.set(key, promise);
  return promise;
}

export async function saveSeerahBookOffline(
  meta: SeerahBookMeta,
  onProgress?: (loaded: number, total: number) => void
): Promise<number> {
  const langs: SeerahLang[] = ['ur', 'en', 'roman'];
  const chaptersByLang: Partial<Record<SeerahLang, SeerahChapter[]>> = {};
  let totalChapters = 0;

  for (let i = 0; i < langs.length; i += 1) {
    const l = langs[i];
    const items = await fetchSeerahChapters(meta.id, l);
    chaptersByLang[l] = items;
    if (l === 'ur') totalChapters = items.length;
    onProgress?.(i + 1, langs.length);
  }

  const payload = { meta, chaptersByLang };
  const sizeBytes = new Blob([JSON.stringify(payload)]).size;
  await saveOfflinePack({
    id: getSeerahOfflinePackId(meta.id),
    title: meta.titles.en,
    category: 'seerah',
    count: totalChapters,
    sizeBytes,
    updatedAt: Date.now(),
    payload,
  });

  return sizeBytes;
}

export async function removeSeerahBookOffline(bookId: string): Promise<void> {
  await deleteOfflinePack(getSeerahOfflinePackId(bookId));
}

export async function isSeerahBookOfflineSaved(bookId: string): Promise<boolean> {
  const rec = await getOfflinePack(getSeerahOfflinePackId(bookId));
  return Boolean(rec);
}

function textMatchesQuery(haystack: string | undefined, rawQuery: string, normArabicQ: string): boolean {
  if (!haystack) return false;
  if (haystack.toLowerCase().includes(rawQuery.toLowerCase())) return true;
  if (normArabicQ.length >= 2 && normalizeArabicForSearch(haystack).includes(normArabicQ)) {
    return true;
  }
  return false;
}

export function matchesSeerahTocEntry(entry: SeerahTocEntry, rawQuery: string): boolean {
  const q = rawQuery.trim();
  if (!q) return true;
  if (String(entry.chapterNumber) === q) return true;
  const normQ = normalizeArabicForSearch(q);
  return (
    textMatchesQuery(entry.title, q, normQ) ||
    textMatchesQuery(entry.dateLabel, q, normQ) ||
    textMatchesQuery(entry.hijriDate, q, normQ)
  );
}

export function chapterContainsQuery(ch: SeerahChapter, rawQuery: string): boolean {
  const q = rawQuery.trim();
  if (!q) return true;
  const normQ = normalizeArabicForSearch(q);
  if (textMatchesQuery(ch.title, q, normQ)) return true;
  if (textMatchesQuery(ch.dateLabel, q, normQ)) return true;
  if (textMatchesQuery(ch.hijriDate, q, normQ)) return true;
  if (textMatchesQuery(ch.arabicReference, q, normQ)) return true;

  for (const sec of ch.sections) {
    if (textMatchesQuery(sec.heading, q, normQ)) return true;
    if (textMatchesQuery(sec.notes, q, normQ)) return true;
    if (textMatchesQuery(sec.sourceRef, q, normQ)) return true;
    if (sec.arabicQuote && textMatchesQuery(sec.arabicQuote.text, q, normQ)) return true;
    for (const p of sec.paragraphs) {
      if (textMatchesQuery(p, q, normQ)) return true;
    }
  }
  return false;
}
