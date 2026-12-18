import { useCallback, useEffect, useState } from 'react';
import { SURAHS } from '@/src/data/quranMeta';
import {
  getOfflineSurah,
  getOfflineTafsir,
  getOfflineTranslation,
  makeTafsirKey,
  makeTranslationKey,
  saveOfflineTafsir,
  saveOfflineTranslation,
} from './offlineDb';
import { assetUrl } from './runtime';

export type UrduTranslationId =
  | 'ur.jalandhry'
  | 'urdu_junagarhi'
  | 'ur.taqiusmani'
  | 'ur.maududi'
  | 'ur.kanzuliman';

export type TranslationEditionId = UrduTranslationId | 'en.sahih';

export type TafseerCollectionId =
  | 'bayan-ul-quran'
  | 'tafheem-ul-quran'
  | 'maariful-quran'
  | 'aasan-tarjuma-notes'
  | 'khazain-ul-irfan';

export type TafseerLanguage = 'ur' | 'en';
export type VerifiedTranslationLanguage = 'ur' | 'en';

export interface UrduTranslationMeta {
  id: UrduTranslationId;
  title: string;
  titleUr: string;
  translator: string;
  translatorUr: string;
  sourceAttribution: string;
  version?: string;
  isDefault?: boolean;
  noteEn: string;
  noteUr: string;
}

export interface TranslationDownloadMeta {
  id: TranslationEditionId;
  language: VerifiedTranslationLanguage;
  title: string;
  titleUr: string;
  translator: string;
  translatorUr: string;
  sourceAttribution: string;
  version?: string;
  isDefault?: boolean;
  noteEn?: string;
  noteUr?: string;
}

export const URDU_TRANSLATION_CATALOG: UrduTranslationMeta[] = [
  {
    id: 'ur.jalandhry',
    title: 'Fateh Muhammad Jalandhry',
    titleUr: 'فتح محمد جالندھری (بنیادی)',
    translator: 'Maulana Fateh Muhammad Jalandhry',
    translatorUr: 'مولانا فتح محمد جالندھری',
    sourceAttribution: 'AlQuran Cloud (ur.jalandhry)',
    isDefault: true,
    noteEn: 'Default Urdu translation preserved across the app.',
    noteUr: 'ایپ کا بنیادی اور مستند اردو ترجمہ۔',
  },
  {
    id: 'urdu_junagarhi',
    title: 'Muhammad Junagarhi',
    titleUr: 'محمد جوناگڑھی',
    translator: 'Maulana Muhammad Ibrahim Junagarhi',
    translatorUr: 'مولانا محمد ابراہیم جوناگڑھی',
    sourceAttribution: 'QuranEnc · Rowwad Translation Center',
    version: '1.1.3',
    noteEn: 'Translated by Muhammad Ibrahim Junagarhi under the supervision of Rowwad Translation Center (v1.1.3).',
    noteUr: 'مترجم: مولانا محمد ابراہیم جوناگڑھی، زیرِ نگرانی روّاد سنٹر (نسخہ 1.1.3)۔',
  },
  {
    id: 'ur.taqiusmani',
    title: 'Aasan Tarjuma-e-Quran',
    titleUr: 'آسان ترجمۂ قرآن — مفتی تقی عثمانی',
    translator: 'Mufti Muhammad Taqi Usmani',
    translatorUr: 'مفتی محمد تقی عثمانی',
    sourceAttribution: 'Aasan Tarjuma-e-Quran (muftitaqiusmani.com / jamiat.org.in)',
    noteEn: 'Authentic clear Urdu translation from Aasan Tarjuma-e-Quran by Mufti Muhammad Taqi Usmani.',
    noteUr: 'مفتی محمد تقی عثمانی صاحب کا سادہ اور عام فہم اردو ترجمۂ قرآن۔',
  },
  {
    id: 'ur.maududi',
    title: 'Tafheem-ul-Quran',
    titleUr: 'تفہیم القرآن — مولانا مودودی',
    translator: 'Sayyid Abul A‘la Maududi',
    translatorUr: 'سید ابوالاعلیٰ مودودی',
    sourceAttribution: 'Tafheem-ul-Quran (Built-in Offline Dataset)',
    noteEn: 'Authentic Urdu translation of Tafheem-ul-Quran by Sayyid Abul A‘la Maududi.',
    noteUr: 'سید ابوالاعلیٰ مودودیؒ کا اردو ترجمہ (حوالہ نمبر حواشی کے ساتھ)۔',
  },
  {
    id: 'ur.kanzuliman',
    title: 'Kanz-ul-Iman',
    titleUr: 'کنز الایمان — امام احمد رضا خان',
    translator: 'Imam Ahmad Raza Khan Barelvi',
    translatorUr: 'امام احمد رضا خان بریلوی',
    sourceAttribution: 'Kanz-ul-Iman (ur.kanzuliman · ridawi.org)',
    noteEn: 'Authentic Urdu translation Kanz-ul-Iman by Imam Ahmad Raza Khan Barelvi (distinct from Khazain-ul-Irfan Tafseer).',
    noteUr: 'امام احمد رضا خان بریلویؒ کا اردو ترجمۂ قرآن (خزائن العرفان تفسیر سے الگ)۔',
  },
];

export const ENGLISH_TRANSLATION_CATALOG: TranslationDownloadMeta[] = [
  {
    id: 'en.sahih',
    language: 'en',
    title: 'Saheeh International',
    titleUr: 'صحیح انٹرنیشنل (انگریزی)',
    translator: 'Saheeh International',
    translatorUr: 'صحیح انٹرنیشنل',
    sourceAttribution: 'AlQuran Cloud (en.sahih)',
    isDefault: true,
    noteEn: 'Clear, verified contemporary English translation of the Holy Quran.',
    noteUr: 'قرآنِ مجید کا مستند اور واضح انگریزی ترجمہ۔',
  },
];

export const ALL_TRANSLATION_CATALOG: TranslationDownloadMeta[] = [
  ...URDU_TRANSLATION_CATALOG.map((u) => ({
    id: u.id as TranslationEditionId,
    language: 'ur' as const,
    title: u.title,
    titleUr: u.titleUr,
    translator: u.translator,
    translatorUr: u.translatorUr,
    sourceAttribution: u.sourceAttribution,
    version: u.version,
    isDefault: u.isDefault,
    noteEn: u.noteEn,
    noteUr: u.noteUr,
  })),
  ...ENGLISH_TRANSLATION_CATALOG,
];

export interface TafseerCollectionMeta {
  id: TafseerCollectionId;
  title: string;
  titleUr: string;
  author: string;
  authorUr: string;
  kindLabelEn: string;
  kindLabelUr: string;
  languages: TafseerLanguage[];
  canonicalTextLanguage: TafseerLanguage;
  sourceAttribution: string;
  officialUrl: string;
  summaryEn: string;
  summaryUr: string;
  hasPerAyahText: boolean;
}

export const TAFSEER_CATALOG: TafseerCollectionMeta[] = [
  {
    id: 'bayan-ul-quran',
    title: 'Bayan-ul-Quran',
    titleUr: 'بیان القرآن — ڈاکٹر اسرار احمد',
    author: 'Dr. Israr Ahmad',
    authorUr: 'ڈاکٹر اسرار احمد',
    kindLabelEn: 'Written Urdu Tafseer + Audio',
    kindLabelUr: 'تحریری اردو تفسیر + آڈیو',
    languages: ['ur'],
    canonicalTextLanguage: 'ur',
    sourceAttribution: 'Tanzeem-e-Islami (tanzeem.org) & Quran.com Tafsir #159',
    officialUrl: 'https://www.tanzeem.org/bayan-ul-quran-by-dr-israr-ahmad/',
    summaryEn:
      'Written Urdu commentary per Ayah with Surah-by-Surah audio lectures from Tanzeem-e-Islami.',
    summaryUr:
      'ہر آیت کی مستند اردو تفسیر اور تنظیمِ اسلامی کی سورت وار آڈیو دروس۔',
    hasPerAyahText: true,
  },
  {
    id: 'tafheem-ul-quran',
    title: 'Tafheem-ul-Quran',
    titleUr: 'تفہیم القرآن — مولانا مودودی',
    author: 'Sayyid Abul A‘la Maududi',
    authorUr: 'سید ابوالاعلیٰ مودودی',
    kindLabelEn: 'Complete Urdu Tafseer & Notes',
    kindLabelUr: 'مکمل اردو تفسیر، سورتوں کے مقدمات اور حواشی',
    languages: ['ur'],
    canonicalTextLanguage: 'ur',
    sourceAttribution: 'Tafheem-ul-Quran (Built-in Offline Dataset)',
    officialUrl: 'https://tafheemulquran.uk/',
    summaryEn:
      'Original Urdu explanatory notes mapped to each Ayah plus Urdu Surah introductions.',
    summaryUr:
      'آیات سے منسلک اصل اردو تفسیری حواشی اور سورتوں کے مستند مقدمات۔',
    hasPerAyahText: true,
  },
  {
    id: 'maariful-quran',
    title: 'Maariful-Quran',
    titleUr: 'معارف القرآن — مفتی محمد شفیع',
    author: 'Mufti Muhammad Shafi (English ed. rev. Mufti Taqi Usmani)',
    authorUr: 'مفتی محمد شفیعؒ (انگریزی نظرِ ثانی: مفتی تقی عثمانی)',
    kindLabelEn: 'Complete English Tafseer (Grouped Ayahs)',
    kindLabelUr: 'تفسیر معارف القرآن (مکمل انگریزی ایڈیشن)',
    languages: ['en'],
    canonicalTextLanguage: 'en',
    sourceAttribution: 'Islamic Database (islamicdatabase.org) & Quran.com Tafsir #168',
    officialUrl: 'https://www.islamicdatabase.org/book/export/html/133',
    summaryEn:
      'Authored by Mufti Muhammad Shafi (English translation revised and introduced by Mufti Muhammad Taqi Usmani). Complete English edition.',
    summaryUr:
      'مصنف: مفتی محمد شفیعؒ۔ انگریزی ایڈیشن مکمل دستیاب ہے۔',
    hasPerAyahText: true,
  },
  {
    id: 'aasan-tarjuma-notes',
    title: 'Aasan Tarjuma-e-Quran (Notes)',
    titleUr: 'آسان ترجمۂ قرآن — توضیحی حواشی و آڈیو',
    author: 'Mufti Muhammad Taqi Usmani',
    authorUr: 'مفتی محمد تقی عثمانی',
    kindLabelEn: 'Urdu Explanatory Notes & Audio',
    kindLabelUr: 'اردو ترجمہ و توضیحی حواشی (سورت وار آڈیو)',
    languages: ['ur'],
    canonicalTextLanguage: 'ur',
    sourceAttribution: 'muftitaqiusmani.com & Jamiat Ulama-i-Hind Audio',
    officialUrl: 'https://www.jamiat.org.in/masters/Aasan_Tarjuma_Quran/',
    summaryEn:
      'Urdu explanatory notes context & verified Surah-wise Urdu audio recordings by Jamiat Ulama-i-Hind.',
    summaryUr:
      'یہ آسان ترجمے کے مختصر اردو توضیحی حواشی ہیں؛ جمعیت علماء ہند کی آڈیو یہاں دستیاب ہے۔',
    hasPerAyahText: false,
  },
  {
    id: 'khazain-ul-irfan',
    title: 'Khazain-ul-Irfan',
    titleUr: 'خزائن العرفان — علامہ نعیم الدین مرادآبادی',
    author: 'Sadr-ul-Afazil Allama Naeemuddin Muradabadi',
    authorUr: 'صدر الافاضل علامہ نعیم الدین مرادآبادی',
    kindLabelEn: 'Urdu Tafseer of Kanz-ul-Iman (Official PDF Access)',
    kindLabelUr: 'کنز الایمان کی اردو تفسیر (مستند پی ڈی ایف حوالہ)',
    languages: ['ur'],
    canonicalTextLanguage: 'ur',
    sourceAttribution: 'Ridawi Digital Archive (ridawi.org)',
    officialUrl: 'https://www.ridawi.org/alahazrat-books-download/',
    summaryEn:
      'Classical Urdu Tafseer accompanying Kanz-ul-Iman with verified print PDF access.',
    summaryUr:
      'امام احمد رضا خانؒ کے ترجمۂ کنز الایمان کی مستند اردو تفسیر (مستند مطبوعہ پی ڈی ایف لنک)۔',
    hasPerAyahText: false,
  },
];

export const AVAILABLE_TAFSEER_LANGUAGES: TafseerLanguage[] = (['ur', 'en'] as const).filter(
  (langCode) => TAFSEER_CATALOG.some((item) => item.canonicalTextLanguage === langCode && item.languages.includes(langCode))
);

export function classifyTextScriptLanguage(text: string): VerifiedTranslationLanguage | 'unknown' {
  if (!text) return 'unknown';
  const stripped = text.replace(/\d+|[\s.,;:!?'"()[\]{}\-–—]/g, '');
  if (!stripped) return 'unknown';
  const arabicUrduMatches = stripped.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g)?.length ?? 0;
  const latinMatches = stripped.match(/[A-Za-z]/g)?.length ?? 0;
  if (arabicUrduMatches === 0 && latinMatches === 0) return 'unknown';
  if (arabicUrduMatches >= latinMatches * 1.2 && arabicUrduMatches >= 4) return 'ur';
  if (latinMatches > arabicUrduMatches && latinMatches >= 4) return 'en';
  return 'unknown';
}

export function classifyTranslationPayloadLanguage(
  ayahs: TranslationAyahRecord[]
): VerifiedTranslationLanguage | 'unknown' {
  if (!Array.isArray(ayahs) || ayahs.length === 0) return 'unknown';
  const sample = ayahs
    .slice(0, 12)
    .map((a) => a.text || '')
    .join(' ');
  return classifyTextScriptLanguage(sample);
}

export function classifyTafsirPayloadLanguage(
  entries: TafseerAyahEntry[]
): TafseerLanguage | 'unknown' {
  if (!Array.isArray(entries) || entries.length === 0) return 'unknown';
  const sample = entries
    .slice(0, 6)
    .flatMap((e) => e.paragraphs || [])
    .join(' ');
  return classifyTextScriptLanguage(sample);
}

export function getTranslationMeta(id: TranslationEditionId): TranslationDownloadMeta {
  return ALL_TRANSLATION_CATALOG.find((item) => item.id === id) ?? ALL_TRANSLATION_CATALOG[0];
}

export function getTranslationsForLanguage(
  language: VerifiedTranslationLanguage
): TranslationDownloadMeta[] {
  return ALL_TRANSLATION_CATALOG.filter((item) => item.language === language);
}

export function getTafseerCollectionsForLanguage(
  language: TafseerLanguage
): TafseerCollectionMeta[] {
  return TAFSEER_CATALOG.filter(
    (item) => item.canonicalTextLanguage === language && item.languages.includes(language)
  );
}

export function getPreferredTafseerForLanguage(
  language: TafseerLanguage
): TafseerCollectionId {
  return getTafseerCollectionsForLanguage(language)[0]?.id ?? 'bayan-ul-quran';
}

export function getAvailableTranslationLanguages(): VerifiedTranslationLanguage[] {
  const langs = new Set<VerifiedTranslationLanguage>();
  for (const item of ALL_TRANSLATION_CATALOG) {
    langs.add(item.language);
  }
  return (['ur', 'en'] as const).filter((code) => langs.has(code));
}

export interface TranslationAyahRecord {
  ayah: number;
  text: string;
  footnotes?: string;
  footnoteNumbers?: number[];
}

export interface TranslationSurahResponse {
  edition: string;
  surah: number;
  version?: string;
  source?: string;
  ayahs: TranslationAyahRecord[];
}

export interface TafseerAyahEntry {
  verseKey: string;
  startAyah: number;
  endAyah: number;
  footnoteNumbers?: number[];
  paragraphs: string[];
}

export interface TafseerSurahResponse {
  collection: TafseerCollectionId;
  surah: number;
  language: TafseerLanguage;
  requestedLanguage?: TafseerLanguage;
  source: string;
  officialReferenceUrl?: string;
  secondaryReferenceUrl?: string;
  availabilityNote?: string;
  isExplanatoryNotesOnly?: boolean;
  copyrightRestrictedNotes?: boolean;
  copyrightOrOcrNotice?: boolean;
  urduAvailable?: boolean;
  audioAvailable?: boolean;
  audioUrl?: string | null;
  pdfLinks?: Array<{ label: string; url: string }>;
  surahIntroUrdu?: string[];
  surahIntroEnglish?: string[];
  entries: TafseerAyahEntry[];
}

export interface BayanAudioTrackRaw {
  title: string;
  url: string;
}

export interface BayanAudioIndexRaw {
  source: string;
  speaker: string;
  collections: {
    ur: { name: string; categoryUrl: string; tracks: BayanAudioTrackRaw[] };
    en: { name: string; categoryUrl: string; tracks: BayanAudioTrackRaw[] };
  };
}

export interface BayanMappedTrack {
  index: number;
  title: string;
  url: string;
  language: 'ur' | 'en';
  rangeLabel: string;
  startSurah: number;
  startAyah: number;
  endSurah: number;
  endAyah: number;
}

interface BundledTafheemSurahFile {
  surah: number;
  source?: string;
  surahIntroUrdu?: string[];
  surahIntroEnglish?: string[];
  urTranslationAyahs?: TranslationAyahRecord[];
  entries?: TafseerAyahEntry[];
}

const TRANS_CACHE_PREFIX = 'alnoor:tr:v1:';
const TAF_CACHE_PREFIX = 'alnoor:taf:v1:';

const translationMemCache = new Map<string, TranslationSurahResponse>();
const tafseerMemCache = new Map<string, TafseerSurahResponse>();
const tafseerAyahMemCache = new Map<string, TafseerAyahEntry>();
let aasanAudioIndexCache: Record<string, string> | null = null;
let aasanAudioIndexPromise: Promise<Record<string, string>> | null = null;

export function getUrduTranslationMeta(id: UrduTranslationId): UrduTranslationMeta {
  return URDU_TRANSLATION_CATALOG.find((item) => item.id === id) ?? URDU_TRANSLATION_CATALOG[0];
}

export function getTafseerMeta(id: TafseerCollectionId): TafseerCollectionMeta {
  return TAFSEER_CATALOG.find((item) => item.id === id) ?? TAFSEER_CATALOG[0];
}

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&#8217;|&#8216;/gi, "'")
    .replace(/&#8220;|&#8221;/gi, '"')
    .replace(/&#8211;|&ndash;|&#8212;|&mdash;/gi, '–')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export function htmlToParagraphs(rawHtml: string): string[] {
  if (!rawHtml) return [];
  const withBreaks = rawHtml
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*(?:p|div|li|h[1-6]|blockquote)\s*>/gi, '\n\n')
    .replace(/<\s*li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '');
  const decoded = decodeHtmlEntities(withBreaks);
  return decoded
    .split(/\n{2,}/)
    .map((p) => p.replace(/[ \t]+/g, ' ').replace(/\n+/g, '\n').trim())
    .filter((p) => p.length > 0);
}

export function parseVerseRangeFromMap(
  fallbackKey: string,
  versesMap?: Record<string, unknown> | null
): { startAyah: number; endAyah: number } {
  const nums: number[] = [];
  if (versesMap && typeof versesMap === 'object') {
    for (const k of Object.keys(versesMap)) {
      const part = Number(k.split(':')[1]);
      if (Number.isFinite(part) && part > 0) nums.push(part);
    }
  }
  if (nums.length > 0) {
    return { startAyah: Math.min(...nums), endAyah: Math.max(...nums) };
  }
  const single = Number(fallbackKey.split(':')[1]) || 1;
  return { startAyah: single, endAyah: single };
}

function readLegacyLocalStorage<T>(key: string): T | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function removeLegacyLocalStorage(key: string): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function isValidSurahTranslation(
  surahId: number,
  payload: TranslationSurahResponse | null | undefined,
  expectedLanguage?: VerifiedTranslationLanguage
): payload is TranslationSurahResponse {
  if (!payload || !Array.isArray(payload.ayahs) || payload.ayahs.length === 0) return false;
  const expectedAyahs = SURAHS[surahId - 1]?.ayahs ?? 0;
  if (expectedAyahs > 0 && payload.ayahs.length < expectedAyahs) return false;
  if (!payload.ayahs.some((a) => typeof a.text === 'string' && a.text.trim().length > 0)) {
    return false;
  }
  if (expectedLanguage) {
    const detected = classifyTranslationPayloadLanguage(payload.ayahs);
    if (detected !== 'unknown' && detected !== expectedLanguage) {
      return false;
    }
  }
  return true;
}

function decorateTafseerResponse(
  base: TafseerSurahResponse,
  collection: TafseerCollectionId,
  requestedLanguage: TafseerLanguage
): TafseerSurahResponse {
  const canonicalLang = getTafseerMeta(collection).canonicalTextLanguage;
  if (requestedLanguage !== canonicalLang) {
    return {
      ...base,
      language: canonicalLang,
      requestedLanguage,
      entries: [],
      surahIntroUrdu: [],
      surahIntroEnglish: [],
      availabilityNote:
        requestedLanguage === 'en'
          ? `${getTafseerMeta(collection).title} is available in Urdu only. Switch Tafsir collection to Maariful-Quran for authentic English Tafsir.`
          : `${getTafseerMeta(collection).title} is available in English only. Switch Tafsir collection to Bayan-ul-Quran or Tafheem-ul-Quran for Urdu Tafsir.`,
    };
  }
  const detectedContentLang = classifyTafsirPayloadLanguage(base.entries);
  if (detectedContentLang !== 'unknown' && detectedContentLang !== canonicalLang) {
    return {
      ...base,
      language: canonicalLang,
      requestedLanguage,
      entries: [],
      surahIntroUrdu: [],
      surahIntroEnglish: [],
      availabilityNote: `Blocked mismatched Tafsir content (expected ${canonicalLang.toUpperCase()}, detected ${detectedContentLang.toUpperCase()}).`,
    };
  }
  return {
    ...base,
    language: canonicalLang,
    requestedLanguage,
    surahIntroUrdu: canonicalLang === 'ur' ? (base.surahIntroUrdu ?? []) : [],
    surahIntroEnglish: canonicalLang === 'en' ? (base.surahIntroEnglish ?? []) : [],
  };
}

async function fetchJsonWithTimeout<T>(url: string, signal?: AbortSignal, timeoutMs = 15000): Promise<T> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  const onParentAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onParentAbort, { once: true });
  }
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    globalThis.clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onParentAbort);
  }
}

async function fetchBundledTafheemSurah(
  surahId: number,
  signal?: AbortSignal
): Promise<BundledTafheemSurahFile | null> {
  try {
    const data = await fetchJsonWithTimeout<BundledTafheemSurahFile>(
      assetUrl(`/data/tafsir/tafheem/${surahId}.json`),
      signal,
      10000
    );
    if (data && data.surah === surahId) return data;
    return null;
  } catch {
    return null;
  }
}

async function loadAasanAudioIndex(signal?: AbortSignal): Promise<Record<string, string>> {
  if (aasanAudioIndexCache) return aasanAudioIndexCache;
  if (!aasanAudioIndexPromise) {
    aasanAudioIndexPromise = fetchJsonWithTimeout<{ surahs?: Record<string, string> }>(
      assetUrl('/data/aasan-audio-index.json'),
      signal,
      8000
    )
      .then((json) => {
        aasanAudioIndexCache = json?.surahs ?? {};
        return aasanAudioIndexCache;
      })
      .catch(() => {
        aasanAudioIndexPromise = null;
        return {};
      });
  }
  return aasanAudioIndexPromise;
}

async function fetchTranslationFromUpstream(
  edition: TranslationEditionId,
  surahId: number,
  signal?: AbortSignal
): Promise<TranslationSurahResponse> {
  if (edition === 'urdu_junagarhi') {
    const json = await fetchJsonWithTimeout<{
      result?: Array<{ aya: string | number; translation: string; footnotes?: string }>;
    }>(`https://quranenc.com/api/v1/translation/sura/urdu_junagarhi/${surahId}`, signal);
    const list = Array.isArray(json?.result) ? json.result : [];
    const payload: TranslationSurahResponse = {
      edition,
      surah: surahId,
      version: '1.1.3',
      source: 'QuranEnc (Rowwad Translation Center)',
      ayahs: list.map((item) => ({
        ayah: Number(item.aya),
        text: String(item.translation || '').trim(),
        footnotes: item.footnotes ? String(item.footnotes).trim() : undefined,
      })),
    };
    if (!isValidSurahTranslation(surahId, payload)) {
      throw new Error(`Incomplete QuranEnc response for Surah ${surahId}`);
    }
    return payload;
  }

  if (edition === 'ur.taqiusmani') {
    let json: { chapter?: Array<{ verse: number; text: string }> } | null = null;
    try {
      json = await fetchJsonWithTimeout<{ chapter?: Array<{ verse: number; text: string }> }>(
        `https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/urd-muhammadtaqiusm/${surahId}.json`,
        signal
      );
    } catch (err) {
      if (signal?.aborted) throw err;
      json = await fetchJsonWithTimeout<{ chapter?: Array<{ verse: number; text: string }> }>(
        `https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/urd-muhammadtaqiusm/${surahId}.json`,
        signal
      );
    }
    const list = Array.isArray(json?.chapter) ? json.chapter : [];
    const payload: TranslationSurahResponse = {
      edition,
      surah: surahId,
      source: 'Aasan Tarjuma-e-Quran (Mufti Muhammad Taqi Usmani)',
      ayahs: list.map((item) => ({
        ayah: Number(item.verse),
        text: String(item.text || '').trim(),
      })),
    };
    if (!isValidSurahTranslation(surahId, payload)) {
      throw new Error(`Incomplete Aasan Tarjuma response for Surah ${surahId}`);
    }
    return payload;
  }

  if (edition === 'ur.maududi') {
    const bundled = await fetchBundledTafheemSurah(surahId, signal);
    if (bundled && Array.isArray(bundled.urTranslationAyahs) && bundled.urTranslationAyahs.length > 0) {
      const payload: TranslationSurahResponse = {
        edition,
        surah: surahId,
        source: bundled.source ?? 'Tafheem-ul-Quran (Built-in Offline Dataset)',
        ayahs: bundled.urTranslationAyahs.map((item) => ({
          ayah: Number(item.ayah),
          text: String(item.text || '').trim(),
          footnoteNumbers: item.footnoteNumbers,
        })),
      };
      if (isValidSurahTranslation(surahId, payload)) {
        return payload;
      }
    }
    // Fallback to AlQuran Cloud only if bundled asset is missing
    const json = await fetchJsonWithTimeout<{
      data?: { ayahs?: Array<{ numberInSurah: number; text: string }> };
    }>(`https://api.alquran.cloud/v1/surah/${surahId}/ur.maududi`, signal);
    const list = json?.data?.ayahs ?? [];
    const fallbackPayload: TranslationSurahResponse = {
      edition,
      surah: surahId,
      source: 'AlQuran Cloud (ur.maududi)',
      ayahs: list.map((a) => ({
        ayah: Number(a.numberInSurah),
        text: String(a.text || '').trim(),
      })),
    };
    if (!isValidSurahTranslation(surahId, fallbackPayload)) {
      throw new Error(`Incomplete Maududi translation for Surah ${surahId}`);
    }
    return fallbackPayload;
  }

  // ur.jalandhry | ur.kanzuliman | en.sahih
  const expectedLang: VerifiedTranslationLanguage = getTranslationMeta(edition).language;
  const json = await fetchJsonWithTimeout<{
    data?: { ayahs?: Array<{ numberInSurah: number; text: string }> };
  }>(`https://api.alquran.cloud/v1/surah/${surahId}/${encodeURIComponent(edition)}`, signal);
  const list = json?.data?.ayahs ?? [];
  const payload: TranslationSurahResponse = {
    edition,
    surah: surahId,
    source: 'AlQuran Cloud',
    ayahs: list.map((a) => ({
      ayah: Number(a.numberInSurah),
      text: String(a.text || '').trim(),
    })),
  };
  if (!isValidSurahTranslation(surahId, payload, expectedLang)) {
    throw new Error(`Invalid or language-mismatched ${edition} translation for Surah ${surahId}`);
  }
  return payload;
}

export async function persistTranslationToOfflineDb(
  edition: TranslationEditionId,
  surahId: number,
  data: TranslationSurahResponse
): Promise<void> {
  const expectedLang = getTranslationMeta(edition).language;
  if (!isValidSurahTranslation(surahId, data, expectedLang)) return;
  const serialized = JSON.stringify(data);
  const sizeBytes = new Blob([serialized]).size;
  await saveOfflineTranslation({
    key: makeTranslationKey(edition, surahId),
    edition,
    surah: surahId,
    ayahCount: data.ayahs.length,
    sizeBytes,
    updatedAt: Date.now(),
    payload: data,
  });
}

export async function fetchTranslationEdition(
  edition: TranslationEditionId,
  surahId: number,
  signal?: AbortSignal
): Promise<TranslationSurahResponse> {
  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    throw new Error('Invalid Surah ID');
  }

  const expectedLang = getTranslationMeta(edition).language;
  const key = makeTranslationKey(edition, surahId);
  const mem = translationMemCache.get(key);
  if (mem && isValidSurahTranslation(surahId, mem, expectedLang)) return mem;

  // Check IndexedDB translations store
  const idb = await getOfflineTranslation<TranslationSurahResponse>(edition, surahId);
  if (idb?.payload && isValidSurahTranslation(surahId, idb.payload, expectedLang)) {
    translationMemCache.set(key, idb.payload);
    return idb.payload;
  }

  // Check if default editions are already stored in 'surahs' store
  if (edition === 'ur.jalandhry' || edition === 'en.sahih') {
    const surahRec = await getOfflineSurah(surahId);
    const expectedAyahs = SURAHS[surahId - 1]?.ayahs ?? 0;
    if (surahRec?.ayahs && surahRec.ayahs.length >= expectedAyahs) {
      const field = edition === 'ur.jalandhry' ? 'ur' : 'en';
      const mapped: TranslationAyahRecord[] = surahRec.ayahs.map((a) => ({
        ayah: a.n,
        text: String(a[field] ?? '').trim(),
      }));
      const derived: TranslationSurahResponse = {
        edition,
        surah: surahId,
        source: 'AlQuran Cloud (Offline Surah Store)',
        ayahs: mapped,
      };
      if (isValidSurahTranslation(surahId, derived, expectedLang)) {
        translationMemCache.set(key, derived);
        void persistTranslationToOfflineDb(edition, surahId, derived);
        return derived;
      }
    }
  }

  // Migrate any legacy localStorage cache to IndexedDB
  const legacyKey = `${TRANS_CACHE_PREFIX}${key}`;
  const legacy = readLegacyLocalStorage<TranslationSurahResponse>(legacyKey);
  if (legacy && isValidSurahTranslation(surahId, legacy, expectedLang)) {
    translationMemCache.set(key, legacy);
    await persistTranslationToOfflineDb(edition, surahId, legacy);
    removeLegacyLocalStorage(legacyKey);
    return legacy;
  }

  // Fetch directly from APK-safe source (bundled or CORS upstream)
  const fresh = await fetchTranslationFromUpstream(edition, surahId, signal);
  if (!isValidSurahTranslation(surahId, fresh, expectedLang)) {
    throw new Error(`Translation content language did not match ${expectedLang.toUpperCase()}`);
  }
  translationMemCache.set(key, fresh);
  await persistTranslationToOfflineDb(edition, surahId, fresh);
  return fresh;
}

export const fetchUrduTranslationEdition = fetchTranslationEdition;

async function fetchQuranComTafsirChapter(
  tafsirId: 159 | 168,
  surahId: number,
  signal?: AbortSignal
): Promise<TafseerAyahEntry[]> {
  const allRaw: Array<{ verse_key: string; text: string; verses?: Record<string, unknown> }> = [];
  let page = 1;
  let totalPages = 1;

  do {
    const json = await fetchJsonWithTimeout<{
      tafsirs?: Array<{ verse_key: string; text: string; verses?: Record<string, unknown> }>;
      pagination?: { total_pages?: number; next_page?: number | null };
    }>(
      `https://api.quran.com/api/v4/tafsirs/${tafsirId}/by_chapter/${surahId}?per_page=300&page=${page}`,
      signal,
      16000
    );
    if (Array.isArray(json?.tafsirs)) {
      allRaw.push(...json.tafsirs);
    }
    totalPages = json?.pagination?.total_pages ?? 1;
    if (!json?.pagination?.next_page && page >= totalPages) break;
    page += 1;
  } while (page <= totalPages && page <= 5);

  const entries = allRaw.map((item) => {
    const range = parseVerseRangeFromMap(item.verse_key, item.verses);
    return {
      verseKey: item.verse_key,
      startAyah: range.startAyah,
      endAyah: range.endAyah,
      paragraphs: htmlToParagraphs(item.text || ''),
    };
  });

  if (entries.length === 0) {
    throw new Error(`No Tafsir entries returned for Surah ${surahId}`);
  }
  return entries;
}

async function fetchTafseerFromUpstream(
  collection: TafseerCollectionId,
  surahId: number,
  requestedLanguage: TafseerLanguage,
  signal?: AbortSignal
): Promise<TafseerSurahResponse> {
  if (collection === 'bayan-ul-quran') {
    const entries = await fetchQuranComTafsirChapter(159, surahId, signal);
    return {
      collection,
      surah: surahId,
      language: 'ur',
      requestedLanguage,
      source: 'api.quran.com (Tafsir 159 — Dr. Israr Ahmad)',
      audioAvailable: true,
      entries,
    };
  }

  if (collection === 'maariful-quran') {
    const entries = await fetchQuranComTafsirChapter(168, surahId, signal);
    return decorateTafseerResponse(
      {
        collection,
        surah: surahId,
        language: 'en',
        requestedLanguage,
        urduAvailable: false,
        source: 'api.quran.com (Tafsir 168) & islamicdatabase.org',
        officialReferenceUrl: 'https://www.islamicdatabase.org/book/export/html/133',
        entries,
      },
      collection,
      requestedLanguage
    );
  }

  if (collection === 'tafheem-ul-quran') {
    const bundled = await fetchBundledTafheemSurah(surahId, signal);
    if (!bundled) {
      throw new Error(`Tafheem-ul-Quran data unavailable for Surah ${surahId}`);
    }
    return decorateTafseerResponse(
      {
        collection,
        surah: surahId,
        language: requestedLanguage,
        requestedLanguage,
        source: bundled.source ?? 'Tafheem-ul-Quran (Built-in Offline Dataset)',
        officialReferenceUrl: 'https://tafheemulquran.uk/',
        surahIntroUrdu: bundled.surahIntroUrdu ?? [],
        surahIntroEnglish: bundled.surahIntroEnglish ?? [],
        entries: bundled.entries ?? [],
      },
      collection,
      requestedLanguage
    );
  }

  if (collection === 'aasan-tarjuma-notes') {
    const audioIndex = await loadAasanAudioIndex(signal);
    const audioUrl = audioIndex[String(surahId)] ?? null;
    return {
      collection,
      surah: surahId,
      language: 'ur',
      requestedLanguage,
      isExplanatoryNotesOnly: true,
      copyrightRestrictedNotes: true,
      audioUrl,
      source: 'Mufti Muhammad Taqi Usmani (muftitaqiusmani.com & jamiat.org.in)',
      officialReferenceUrl: 'https://www.jamiat.org.in/masters/Aasan_Tarjuma_Quran/',
      secondaryReferenceUrl: 'https://muftitaqiusmani.com/en/',
      availabilityNote:
        'Aasan Tarjuma-e-Quran provides a clear Urdu translation with brief explanatory notes (Tafseeri Hawashi), not an exhaustive classical Tafseer. While the Urdu translation text is integrated in the Translation panel, the printed Urdu marginal explanatory notes (published by Maktaba Maariful Quran, Karachi) remain under publisher copyright and are not redistributed via public open APIs. Official Surah-wise audio recordings by Jamiat Ulama-i-Hind are provided below.',
      entries: [],
    };
  }

  if (collection === 'khazain-ul-irfan') {
    return {
      collection,
      surah: surahId,
      language: 'ur',
      requestedLanguage,
      copyrightOrOcrNotice: true,
      source: 'Ridawi / AlaHazrat Digital Archive (ridawi.org)',
      officialReferenceUrl: 'https://www.ridawi.org/alahazrat-books-download/',
      secondaryReferenceUrl: 'https://www.ridawi.org/kanz/',
      pdfLinks: [
        {
          label: 'Kanz-ul-Iman & Khazain-ul-Irfan (Print PDF · Archive.org)',
          url: 'https://archive.org/download/kanzul-iman-and-khazayin-noorul-irfan/kanzul%20iman%20and%20khazayin%20irfan%2C%20new%20print.pdf',
        },
        {
          label: 'AlaHazrat Published Works Library (ridawi.org)',
          url: 'https://www.ridawi.org/alahazrat-books-download/',
        },
      ],
      availabilityNote:
        'Khazain-ul-Irfan by Sadr-ul-Afazil Allama Naeemuddin Muradabadi is the classical Urdu Tafseer accompanying Kanz-ul-Iman (translated by Imam Ahmad Raza Khan Barelvi). No verified, non-OCR structured digital per-ayah Urdu API/dataset is publicly published without risk of OCR corruption. Verified official print PDF editions are linked directly above to preserve scholarly accuracy.',
      entries: [],
    };
  }

  throw new Error('Unsupported Tafseer collection.');
}

export async function persistTafseerToOfflineDb(
  collection: TafseerCollectionId,
  surahId: number,
  data: TafseerSurahResponse
): Promise<void> {
  const canonicalLang = getTafseerMeta(collection).canonicalTextLanguage;
  const serialized = JSON.stringify(data);
  const sizeBytes = new Blob([serialized]).size;
  await saveOfflineTafsir({
    key: makeTafsirKey(collection, canonicalLang, surahId),
    collection,
    language: canonicalLang,
    surah: surahId,
    entryCount: data.entries?.length ?? 0,
    sizeBytes,
    updatedAt: Date.now(),
    payload: data,
  });
}

export async function fetchSurahTafseer(
  collection: TafseerCollectionId,
  surahId: number,
  language: TafseerLanguage,
  signal?: AbortSignal
): Promise<TafseerSurahResponse> {
  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    throw new Error('Invalid Surah ID');
  }

  const meta = getTafseerMeta(collection);
  const canonicalLang = meta.canonicalTextLanguage;

  if (!meta.languages.includes(language)) {
    throw new Error(
      `${meta.title} does not provide written Tafsir in ${language === 'ur' ? 'Urdu' : 'English'}.`
    );
  }

  const reqKey = makeTafsirKey(collection, language, surahId);
  const canonKey = makeTafsirKey(collection, canonicalLang, surahId);

  const mem = tafseerMemCache.get(reqKey) ?? tafseerMemCache.get(canonKey);
  if (mem) {
    const decorated = decorateTafseerResponse(mem, collection, language);
    tafseerMemCache.set(reqKey, decorated);
    return decorated;
  }

  // Check IndexedDB tafsirs store
  const idb = await getOfflineTafsir<TafseerSurahResponse>(collection, canonicalLang, surahId);
  if (idb?.payload && idb.payload.collection === collection && idb.payload.surah === surahId) {
    const isValidText = !meta.hasPerAyahText || (idb.payload.entries && idb.payload.entries.length > 0);
    if (isValidText) {
      const decorated = decorateTafseerResponse(idb.payload, collection, language);
      tafseerMemCache.set(canonKey, idb.payload);
      tafseerMemCache.set(reqKey, decorated);
      return decorated;
    }
  }

  // Migrate any legacy localStorage cache
  for (const candidateKey of [`${TAF_CACHE_PREFIX}${reqKey}`, `${TAF_CACHE_PREFIX}${canonKey}`]) {
    const legacy = readLegacyLocalStorage<TafseerSurahResponse>(candidateKey);
    if (legacy && legacy.collection === collection && legacy.surah === surahId) {
      const isValidText = !meta.hasPerAyahText || (legacy.entries && legacy.entries.length > 0);
      if (isValidText) {
        const decorated = decorateTafseerResponse(legacy, collection, language);
        tafseerMemCache.set(canonKey, legacy);
        tafseerMemCache.set(reqKey, decorated);
        await persistTafseerToOfflineDb(collection, surahId, legacy);
        removeLegacyLocalStorage(candidateKey);
        return decorated;
      }
    }
  }

  // Fetch directly from APK-safe source
  const fresh = await fetchTafseerFromUpstream(collection, surahId, language, signal);
  tafseerMemCache.set(canonKey, fresh);
  tafseerMemCache.set(reqKey, fresh);
  await persistTafseerToOfflineDb(collection, surahId, fresh);
  return fresh;
}

export async function fetchGroupedAyahTafseer(
  collection: TafseerCollectionId,
  surahId: number,
  ayahNum: number,
  signal?: AbortSignal
): Promise<TafseerAyahEntry | null> {
  if (collection !== 'bayan-ul-quran' && collection !== 'maariful-quran') return null;
  const key = `${collection}:${surahId}:${ayahNum}`;
  const mem = tafseerAyahMemCache.get(key);
  if (mem) return mem;

  // Check IndexedDB full Surah Tafsir first for zero-network offline support
  const canonicalLang = getTafseerMeta(collection).canonicalTextLanguage;
  const idb = await getOfflineTafsir<TafseerSurahResponse>(collection, canonicalLang, surahId);
  const idbHit =
    idb?.payload?.entries?.find(
      (e) =>
        e.paragraphs?.length > 0 &&
        ((ayahNum >= e.startAyah && ayahNum <= e.endAyah) ||
          e.verseKey === `${surahId}:${ayahNum}`)
    ) ?? null;
  if (idbHit) {
    tafseerAyahMemCache.set(key, idbHit);
    return idbHit;
  }

  const tafsirId = collection === 'bayan-ul-quran' ? 159 : 168;
  try {
    const json = await fetchJsonWithTimeout<{
      tafsir?: { text?: string; verses?: Record<string, unknown> };
    }>(
      `https://api.quran.com/api/v4/tafsirs/${tafsirId}/by_ayah/${surahId}:${ayahNum}`,
      signal,
      12000
    );
    const range = parseVerseRangeFromMap(`${surahId}:${ayahNum}`, json?.tafsir?.verses);
    const entry: TafseerAyahEntry = {
      verseKey: `${surahId}:${ayahNum}`,
      startAyah: range.startAyah,
      endAyah: range.endAyah,
      paragraphs: htmlToParagraphs(json?.tafsir?.text || ''),
    };
    if (entry.paragraphs.length > 0) {
      tafseerAyahMemCache.set(key, entry);
      return entry;
    }
    return null;
  } catch {
    return null;
  }
}

export function useUrduTranslationEdition(
  edition: UrduTranslationId,
  surahId: number,
  enabled: boolean
) {
  const [retryTick, setRetryTick] = useState(0);
  const [data, setData] = useState<TranslationSurahResponse | null>(() => {
    if (!enabled || edition === 'ur.jalandhry') return null;
    const key = makeTranslationKey(edition, surahId);
    return translationMemCache.get(key) ?? null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || edition === 'ur.jalandhry') {
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    const controller = new AbortController();
    const key = makeTranslationKey(edition, surahId);
    const existing = translationMemCache.get(key);

    if (existing && isValidSurahTranslation(surahId, existing)) {
      setData(existing);
      setLoading(false);
      setError(null);
      return;
    }

    setData(null);
    setLoading(true);
    setError(null);

    fetchTranslationEdition(edition, surahId, controller.signal)
      .then((res) => {
        if (!active) return;
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active || (err instanceof Error && err.name === 'AbortError')) return;
        setError(err instanceof Error ? err.message : 'Unable to load translation');
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [edition, surahId, enabled, retryTick]);

  const retry = useCallback(() => setRetryTick((n) => n + 1), []);
  return { data, loading, error, retry };
}

export function useSurahTafseer(
  collection: TafseerCollectionId,
  surahId: number,
  language: TafseerLanguage,
  enabled: boolean
) {
  const [retryTick, setRetryTick] = useState(0);
  const [data, setData] = useState<TafseerSurahResponse | null>(() => {
    if (!enabled) return null;
    const key = makeTafsirKey(collection, language, surahId);
    return tafseerMemCache.get(key) ?? null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    const controller = new AbortController();
    const key = makeTafsirKey(collection, language, surahId);
    const existing = tafseerMemCache.get(key);

    if (existing && existing.collection === collection && existing.surah === surahId) {
      setData(existing);
      setLoading(false);
      setError(null);
      return;
    }

    setData(null);
    setLoading(true);
    setError(null);

    fetchSurahTafseer(collection, surahId, language, controller.signal)
      .then((res) => {
        if (!active) return;
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active || (err instanceof Error && err.name === 'AbortError')) return;
        setError(err instanceof Error ? err.message : 'Unable to load Tafseer');
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [collection, surahId, language, enabled, retryTick]);

  const retry = useCallback(() => setRetryTick((n) => n + 1), []);
  return { data, loading, error, retry };
}

// --- Bayan-ul-Quran Tanzeem Audio Index & Exact Surah-Range Mapper ---

const SURAH_TITLE_ALIASES: Array<{ id: number; patterns: string[] }> = [
  { id: 1, patterns: ['al-fateha', 'al-fatiha', 'fatiha'] },
  { id: 2, patterns: ['al-baqarah', 'baqarah'] },
  { id: 3, patterns: ['al-imran', 'aal-imran', 'imran'] },
  { id: 4, patterns: ['al-nisa', 'an-nisa', 'nisa'] },
  { id: 5, patterns: ['al-maida', 'al-maidah', 'maida'] },
  { id: 6, patterns: ["al-ana'am", 'al-anaam', 'al-anam', "ana'am"] },
  { id: 7, patterns: ["al-a'araf", 'al-aaraf', 'al-araf', "a'araf"] },
  { id: 8, patterns: ['al-anfal', 'anfal'] },
  { id: 9, patterns: ['al-tauba', 'al-tawbah', 'tauba'] },
  { id: 10, patterns: ['younus', 'younas', 'yunus'] },
  { id: 11, patterns: ['hood', 'hud'] },
  { id: 12, patterns: ['yousaf', 'yousuf', 'yusuf'] },
  { id: 13, patterns: ["al-ra'ad", 'al-raad', "ra'ad"] },
  { id: 14, patterns: ['ibraheem', 'ibrahim'] },
  { id: 15, patterns: ['al-hijr', 'hijr'] },
  { id: 16, patterns: ['al-nahal', 'al-nahl', 'nahal'] },
  { id: 17, patterns: ['bani-israel', 'al-isra', 'isra'] },
  { id: 18, patterns: ['al-kahaf', 'al-kahf', 'kahaf'] },
  { id: 19, patterns: ['mariyam', 'maryam'] },
  { id: 20, patterns: ['ta-ha', 'taha'] },
  { id: 21, patterns: ["al-an'mbia", 'al-anbiya', 'al-ambiya'] },
  { id: 22, patterns: ['al-hajj', 'hajj'] },
  { id: 23, patterns: ['al-mominoon', 'al-muminun', 'mominoon'] },
  { id: 24, patterns: ['al-noor', 'an-nur', 'noor'] },
  { id: 25, patterns: ['al-furqan', 'furqan'] },
  { id: 26, patterns: ["al-shu'ara", 'al-shuara', 'ash-shuara'] },
  { id: 27, patterns: ['al-namal', 'an-naml', 'namal'] },
  { id: 28, patterns: ['al-qasas', 'qasas'] },
  { id: 29, patterns: ['al-ankaboot', 'ankabut'] },
  { id: 30, patterns: ['al-room', 'ar-rum', 'room'] },
  { id: 31, patterns: ['luqman'] },
  { id: 32, patterns: ['al-sajda', 'as-sajdah', 'sajda'] },
  { id: 33, patterns: ['al-ahzab', 'ahzab'] },
  { id: 34, patterns: ['al-saba', 'saba'] },
  { id: 35, patterns: ['fatir'] },
  { id: 36, patterns: ['yaseen', 'ya-sin'] },
  { id: 37, patterns: ['al-safat', 'al-saffat', 'as-saffat'] },
  { id: 38, patterns: ['suad', 'sad'] },
  { id: 39, patterns: ['al-zumar', 'az-zumar', 'zumar'] },
  { id: 40, patterns: ['al-momin', 'ghafir', 'momin'] },
  { id: 41, patterns: ['ha-meem-sajda', 'fussilat'] },
  { id: 42, patterns: ['al-shura', 'ash-shura'] },
  { id: 43, patterns: ['al-zukhruf', 'az-zukhruf', 'zukhruf'] },
  { id: 44, patterns: ['al-dukhan', 'dukhan'] },
  { id: 45, patterns: ['al-jasia', 'al-jathiya', 'jasia'] },
  { id: 46, patterns: ['al-ahqaf', 'ahqaf'] },
  { id: 47, patterns: ['muhammad'] },
  { id: 48, patterns: ['al-fatah', 'al-fath', 'fatah'] },
  { id: 49, patterns: ['al-hujrat', 'al-hujurat', 'hujrat'] },
  { id: 50, patterns: ['qaaf', 'qaf'] },
  { id: 51, patterns: ['al-zariyat', 'adh-dhariyat', 'zariyat'] },
  { id: 52, patterns: ['al-toor', 'at-tur', 'toor'] },
  { id: 53, patterns: ['al-najam', 'an-najm', 'najam'] },
  { id: 54, patterns: ['al-qamar', 'qamar'] },
  { id: 55, patterns: ['al-rahman', 'ar-rahman'] },
  { id: 56, patterns: ['al-waqia', 'waqia'] },
  { id: 57, patterns: ['al-hadeed', 'al-hadid', 'hadeed'] },
  { id: 58, patterns: ['al-mujadila', 'mujadila'] },
  { id: 59, patterns: ['al-hashar', 'al-hashr', 'hashar'] },
  { id: 60, patterns: ['al-mumtahina', 'mumtahana'] },
  { id: 61, patterns: ['al-saff', 'as-saf', 'saff'] },
  { id: 62, patterns: ['al-juma', 'al-jumuah'] },
  { id: 63, patterns: ['al-munafiqun', 'al-munafiqoon'] },
  { id: 64, patterns: ['al-taghabun', 'taghabun'] },
  { id: 65, patterns: ['al-talaq', 'talaq'] },
  { id: 66, patterns: ['al-tahreem', 'at-tahrim', 'tahreem'] },
  { id: 67, patterns: ['al-mulk', 'mulk'] },
  { id: 68, patterns: ['al-qalam', 'qalam'] },
  { id: 69, patterns: ['al-haaqqah', 'al-haqqah', 'haqqah'] },
  { id: 70, patterns: ["al-ma'arij", 'al-maarij', 'maarij'] },
  { id: 71, patterns: ['al-nooh', 'nuh', 'nooh'] },
  { id: 72, patterns: ['al-jin', 'al-jinn'] },
  { id: 73, patterns: ['al-muzammil', 'muzammil'] },
  { id: 74, patterns: ['al-mudassir', 'al-muddaththir', 'mudassir'] },
  { id: 75, patterns: ['al-qaiyama', 'al-qiamah', 'al-qiyamah'] },
  { id: 76, patterns: ['al-dahar', 'al-insan'] },
  { id: 77, patterns: ['al-mursalat'] },
  { id: 78, patterns: ['al-naba', 'an-naba'] },
  { id: 79, patterns: ["al-naze'aat", 'al-naziaat', 'an-naziat'] },
  { id: 80, patterns: ['abasa'] },
  { id: 81, patterns: ['al-takweer', 'at-takwir'] },
  { id: 82, patterns: ['al-infetar', 'al-infitar'] },
  { id: 83, patterns: ['al-mutafifeen', 'al-mutaffifeen'] },
  { id: 84, patterns: ['al-inshiqaq'] },
  { id: 85, patterns: ['al-burooj', 'al-buruj'] },
  { id: 86, patterns: ['al-tariq', 'at-tariq'] },
  { id: 87, patterns: ["al-a'ala", 'al-ala'] },
  { id: 88, patterns: ['al-ghashia', 'al-ghashiyah'] },
  { id: 89, patterns: ['al-fajar', 'al-fajr'] },
  { id: 90, patterns: ['al-balad'] },
  { id: 91, patterns: ['al-shams'] },
  { id: 92, patterns: ['al-lail'] },
  { id: 93, patterns: ['al-zuha', 'ad-duha'] },
  { id: 94, patterns: ['al-insharah', 'ash-sharh'] },
  { id: 95, patterns: ['al-teen', 'at-tin'] },
  { id: 96, patterns: ['al-alaq'] },
  { id: 97, patterns: ['al-qadr'] },
  { id: 98, patterns: ['al-bayyinah'] },
  { id: 99, patterns: ['al-zilzal', 'az-zalzalah'] },
  { id: 100, patterns: ["al-a'adiat", 'al-adiyat'] },
  { id: 101, patterns: ['al-qariaa', 'al-qariah'] },
  { id: 102, patterns: ['al-takasur'] },
  { id: 103, patterns: ['al-asr'] },
  { id: 104, patterns: ['al-humazah'] },
  { id: 105, patterns: ['al-feel'] },
  { id: 106, patterns: ['quraish'] },
  { id: 107, patterns: ['al-maoon'] },
  { id: 108, patterns: ['al-kausar'] },
  { id: 109, patterns: ['al-kafiroon'] },
  { id: 110, patterns: ['al-nasr'] },
  { id: 111, patterns: ['al-lahab'] },
  { id: 112, patterns: ['al-ikhlas'] },
  { id: 113, patterns: ['al-falaq'] },
  { id: 114, patterns: ["al-n'nas", 'al-nass', 'al-nas', 'an-nas'] },
];

function findSurahsInTitle(titleAfterPipe: string): Array<{ surahId: number; pos: number }> {
  const lower = titleAfterPipe.toLowerCase();
  const hits: Array<{ surahId: number; pos: number }> = [];
  for (const entry of SURAH_TITLE_ALIASES) {
    let bestPos = Infinity;
    for (const pat of entry.patterns) {
      const idx = lower.indexOf(pat);
      if (idx !== -1 && idx < bestPos) {
        bestPos = idx;
      }
    }
    if (bestPos !== Infinity) {
      hits.push({ surahId: entry.id, pos: bestPos });
    }
  }
  hits.sort((a, b) => a.pos - b.pos);
  return hits;
}

function parseSingleTrackBoundaries(
  tracks: BayanAudioTrackRaw[],
  language: 'ur' | 'en'
): BayanMappedTrack[] {
  let cursorSurah = 1;
  let cursorAyah = 1;

  return tracks.map((track, idx) => {
    const parts = track.title.split('|');
    const desc = (parts[1] ?? track.title).trim();
    const hits = findSurahsInTitle(desc);

    const startSurah = hits[0]?.surahId ?? cursorSurah;
    const endSurah = hits.length > 1 ? hits[hits.length - 1].surahId : startSurah;

    const ayahNumbersInDesc = [...desc.matchAll(/(?:ayah\s*-?\s*|[\[(-\s])(\d{1,3})(?=[\])\s]|$)/gi)]
      .map((m) => Number(m[1]))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= 286);

    const hasEndWord = /\bend\b/i.test(desc);
    const startSurahMax = SURAHS[startSurah - 1]?.ayahs ?? 286;
    const endSurahMax = SURAHS[endSurah - 1]?.ayahs ?? 286;

    let startAyah = cursorSurah === startSurah ? cursorAyah : 1;
    let endAyah = endSurahMax;

    if (hits.length === 1) {
      if (/introduction/i.test(desc)) {
        startAyah = 1;
        endAyah = endSurahMax;
      } else if (ayahNumbersInDesc.length >= 2) {
        startAyah = Math.min(startSurahMax, ayahNumbersInDesc[0]);
        endAyah = hasEndWord ? endSurahMax : Math.min(endSurahMax, ayahNumbersInDesc[1]);
      } else if (ayahNumbersInDesc.length === 1 && hasEndWord) {
        startAyah = Math.min(startSurahMax, ayahNumbersInDesc[0]);
        endAyah = endSurahMax;
      } else {
        startAyah = 1;
        endAyah = endSurahMax;
      }
    } else if (hits.length >= 2) {
      if (ayahNumbersInDesc.length >= 2) {
        startAyah = Math.min(startSurahMax, ayahNumbersInDesc[0]);
        endAyah = hasEndWord
          ? endSurahMax
          : Math.min(endSurahMax, ayahNumbersInDesc[ayahNumbersInDesc.length - 1]);
      } else if (ayahNumbersInDesc.length === 1) {
        if (hasEndWord) {
          startAyah = Math.min(startSurahMax, ayahNumbersInDesc[0]);
          endAyah = endSurahMax;
        } else {
          startAyah = cursorSurah === startSurah ? cursorAyah : 1;
          endAyah = Math.min(endSurahMax, ayahNumbersInDesc[0]);
        }
      } else {
        startAyah = 1;
        endAyah = endSurahMax;
      }
    }

    if (endAyah >= endSurahMax) {
      cursorSurah = Math.min(114, endSurah + 1);
      cursorAyah = 1;
    } else {
      cursorSurah = endSurah;
      cursorAyah = endAyah + 1;
    }

    return {
      index: idx + 1,
      title: track.title,
      url: track.url,
      language,
      rangeLabel: desc,
      startSurah,
      startAyah,
      endSurah,
      endAyah,
    };
  });
}

let bayanIndexPromise: Promise<{ ur: BayanMappedTrack[]; en: BayanMappedTrack[] } | null> | null =
  null;
let bayanIndexCache: { ur: BayanMappedTrack[]; en: BayanMappedTrack[] } | null = null;

export function loadBayanAudioIndex(): Promise<{
  ur: BayanMappedTrack[];
  en: BayanMappedTrack[];
} | null> {
  if (bayanIndexCache) return Promise.resolve(bayanIndexCache);
  if (typeof fetch === 'undefined') return Promise.resolve(null);
  if (!bayanIndexPromise) {
    bayanIndexPromise = fetch(assetUrl('/data/bayan-audio-index.json'))
      .then((r) => (r.ok ? r.json() : null))
      .then((raw: BayanAudioIndexRaw | null) => {
        if (!raw?.collections) return null;
        bayanIndexCache = {
          ur: parseSingleTrackBoundaries(raw.collections.ur?.tracks ?? [], 'ur'),
          en: parseSingleTrackBoundaries(raw.collections.en?.tracks ?? [], 'en'),
        };
        return bayanIndexCache;
      })
      .catch(() => null);
  }
  return bayanIndexPromise;
}

export function getBayanTracksForSurah(
  tracks: BayanMappedTrack[],
  surahId: number
): BayanMappedTrack[] {
  return tracks.filter((t) => surahId >= t.startSurah && surahId <= t.endSurah);
}

export function useBayanAudioTracks(surahId: number, language: TafseerLanguage, enabled: boolean) {
  const [tracks, setTracks] = useState<BayanMappedTrack[]>(() => {
    if (!enabled || !bayanIndexCache) return [];
    const pool = language === 'en' ? bayanIndexCache.en : bayanIndexCache.ur;
    return getBayanTracksForSurah(pool, surahId);
  });

  useEffect(() => {
    if (!enabled) {
      setTracks([]);
      return;
    }
    let active = true;
    loadBayanAudioIndex().then((index) => {
      if (!active || !index) return;
      const pool = language === 'en' ? index.en : index.ur;
      setTracks(getBayanTracksForSurah(pool, surahId));
    });
    return () => {
      active = false;
    };
  }, [surahId, language, enabled]);

  return tracks;
}
