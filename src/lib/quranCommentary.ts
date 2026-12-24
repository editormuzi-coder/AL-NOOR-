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

export type UrduTranslationId = 'ur.jalandhry' | 'ur.maududi';

export type TranslationEditionId = UrduTranslationId | 'en.sahih';

export type TafseerCollectionId = 'tafheem-ul-quran';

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
    id: 'ur.maududi',
    title: 'Tafheem-ul-Quran',
    titleUr: 'تفہیم القرآن — مولانا مودودی',
    translator: 'Sayyid Abul A‘la Maududi',
    translatorUr: 'سید ابوالاعلیٰ مودودی',
    sourceAttribution: 'Tafheem-ul-Quran (Built-in Offline Dataset)',
    noteEn: 'Authentic Urdu translation of Tafheem-ul-Quran by Sayyid Abul A‘la Maududi.',
    noteUr: 'سید ابوالاعلیٰ مودودیؒ کا اردو ترجمہ (حوالہ نمبر حواشی کے ساتھ)۔',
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
  return getTafseerCollectionsForLanguage(language)[0]?.id ?? 'tafheem-ul-quran';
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
      availabilityNote: `${getTafseerMeta(collection).title} is available in Urdu only.`,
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

async function fetchTranslationFromUpstream(
  edition: TranslationEditionId,
  surahId: number,
  signal?: AbortSignal
): Promise<TranslationSurahResponse> {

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

  // ur.jalandhry | en.sahih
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

async function fetchTafseerFromUpstream(
  collection: TafseerCollectionId,
  surahId: number,
  requestedLanguage: TafseerLanguage,
  signal?: AbortSignal
): Promise<TafseerSurahResponse> {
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
  _collection: TafseerCollectionId,
  _surahId: number,
  _ayahNum: number,
  _signal?: AbortSignal
): Promise<TafseerAyahEntry | null> {
  return null;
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


