import { useEffect, useState } from 'react';
import type {
  HadithChapter,
  HadithCollection,
  HadithGradeCategory,
  HadithItem,
} from '@/src/data/coreMeta';
import { getOfflinePack, saveOfflinePack } from './offlineDb';
import { assetUrl } from './runtime';

export const COMPLETE_HADITH_COLLECTIONS = new Set([
  'bukhari',
  'muslim',
  'abudawud',
  'tirmidhi',
  'nasai',
  'ibnmajah',
  'mishkat',
  'ahmad',
  'nawawi',
]);

export const UNGRADED_LABEL = 'درجہ الگ سے دستیاب نہیں';

export interface HadithCollectionMeta {
  id: string;
  name: string;
  arabic: string;
  urdu: string;
  author: string;
  totalHadiths: number;
  uniqueMatnCount?: number;
  repeatedCount?: number;
  totalBooks: number;
  arabicCount: number;
  englishCount: number;
  urduCount: number;
  narratorCount: number;
  gradedCount?: number;
  ungradedCount?: number;
  skippedEmptySlots: number;
  restoredSlots?: number;
  repairedUfffd: number;
  gradeCounts: Record<HadithGradeCategory, number>;
  edition?: string;
  sourceUrl?: string;
  translationAttribution?: string;
  lastVerifiedAt?: string;
  referenceTargetCount?: number;
  knownLimitations?: string;
  source: string;
  chunkFiles: string[];
  chapters: Array<{
    id: string;
    bookNumber: number;
    name: string;
    arabic: string;
    urdu: string;
    hadithCount: number;
    firstHadith: number;
    lastHadith: number;
    extraNumbers?: number[];
    urduCount: number;
    englishCount: number;
    chunkFiles: string[];
  }>;
}

export interface HadithCatalogEntry {
  id: string;
  name: string;
  arabic: string;
  urdu: string;
  author: string;
  totalHadiths: number;
  uniqueMatnCount?: number;
  repeatedCount?: number;
  totalBooks: number;
  arabicCount: number;
  englishCount: number;
  urduCount: number;
  narratorCount: number;
  gradedCount?: number;
  ungradedCount?: number;
  skippedEmptySlots: number;
  restoredSlots?: number;
  repairedUfffd: number;
  gradeCounts: Record<HadithGradeCategory, number>;
  edition?: string;
  referenceTargetCount?: number;
  knownLimitations?: string;
  chunkCount: number;
}

export interface HadithCatalog {
  generatedAt: string;
  collections: HadithCatalogEntry[];
}

const MAX_CHUNKS_IN_RAM = 12;
const metaMemoryCache = new Map<string, HadithCollectionMeta>();
const chunkMemoryCache = new Map<string, HadithItem[]>();
const inflightMeta = new Map<string, Promise<HadithCollectionMeta>>();
const inflightChunks = new Map<string, Promise<HadithItem[]>>();
let catalogMemoryCache: HadithCatalog | null = null;
let inflightCatalog: Promise<HadithCatalog | null> | null = null;

function setBoundedChunkCache(key: string, value: HadithItem[]) {
  if (chunkMemoryCache.has(key)) {
    chunkMemoryCache.delete(key);
  }
  chunkMemoryCache.set(key, value);
  while (chunkMemoryCache.size > MAX_CHUNKS_IN_RAM) {
    const oldest = chunkMemoryCache.keys().next().value;
    if (oldest !== undefined) chunkMemoryCache.delete(oldest);
    else break;
  }
}

export function isCompleteHadithCollection(bookId: string): boolean {
  return COMPLETE_HADITH_COLLECTIONS.has(bookId);
}

/**
 * Strip Arabic diacritics & normalize Alef/Ya/Ta-Marbuta strictly for search matching
 * (original stored Arabic text is never altered).
 */
export function normalizeArabicForSearch(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200E\u200F]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

export type HadithVisualGrade =
  | 'sahih'
  | 'hasan'
  | 'daif'
  | 'daif_jiddan'
  | 'mawdu'
  | 'ungraded';

export function isWeakChainOnlyGrade(grade?: string): boolean {
  const g = String(grade || '').trim().toLowerCase();
  if (!g) return false;
  return (
    g.includes('ضعيف الإسناد') ||
    g.includes('ضعیف الإسناد') ||
    g.includes('daif isnaad') ||
    g.includes("da'if isnaad") ||
    g.includes('daif isnad') ||
    g.includes('sanad daif') ||
    g.includes('isnaad malool') ||
    g.includes('isnad malool')
  );
}

export function classifyVisualHadithGrade(
  grade?: string,
  explicit?: HadithGradeCategory
): HadithVisualGrade {
  const g = String(grade || '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .trim()
    .toLowerCase();

  if (
    !g ||
    g === '-' ||
    g === 'ungraded' ||
    g.includes('ungraded') ||
    g.includes('دستیاب نہیں') ||
    g.includes('مقدمہ') ||
    g === 'maqtu'
  ) {
    if (!g && explicit) {
      if (explicit === 'sahih') return 'sahih';
      if (explicit === 'hasan') return 'hasan';
      if (explicit === 'daif') return 'daif';
    }
    return 'ungraded';
  }

  if (
    g.includes('mawdu') ||
    g.includes("mawdu'") ||
    g.includes('fabricated') ||
    /\bbatil\b/.test(g) ||
    g.includes('موضوع') ||
    g.includes('بالوضع') ||
    g.includes('كذاب') ||
    g.includes('وضاع') ||
    g.includes('يضع الحديث')
  ) {
    return 'mawdu';
  }

  if (
    g.includes('very daif') ||
    g.includes("very da'if") ||
    g.includes('jiddan') ||
    g.includes('شديد الضعف') ||
    g.includes('شدید الضعف') ||
    g.includes('متروك') ||
    g.includes('munkar') ||
    g.includes('shadh') ||
    g.includes('منكر') ||
    g.includes('شاذ') ||
    isWeakChainOnlyGrade(g)
  ) {
    return 'daif_jiddan';
  }

  if (
    g.includes('daif') ||
    g.includes("da'if") ||
    g.includes('mursal') ||
    g.includes('ضعيف') ||
    g.includes('ضعیف') ||
    g.includes('انقطاع') ||
    g.includes('منقطع') ||
    g.includes('موضع إرسال')
  ) {
    return 'daif';
  }

  if (
    g.includes('hasan sahih') ||
    g.includes('agreed upon') ||
    g.includes('sahih') ||
    g.includes('صحيح') ||
    g.includes('صحیح') ||
    g.includes('متفق')
  ) {
    return 'sahih';
  }

  if (g.includes('hasan') || g.includes('حسن')) {
    return 'hasan';
  }

  if (g.includes('إسناده متصل') && g.includes('رجاله ثقات')) {
    if (g.includes('صدوق') || g.includes('مقبول') || g.includes('أوهام') || g.includes('تعليق')) {
      return 'hasan';
    }
    return 'sahih';
  }

  if (explicit === 'sahih') return 'sahih';
  if (explicit === 'hasan') return 'hasan';
  if (explicit === 'daif') return 'daif';
  return 'ungraded';
}

export function getHadithGradeBadgeClasses(
  grade?: string,
  explicit?: HadithGradeCategory
): string {
  switch (classifyVisualHadithGrade(grade, explicit)) {
    case 'sahih':
      return 'border border-emerald-600/35 bg-emerald-600/12 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300';
    case 'hasan':
      return 'border border-teal-600/35 bg-teal-600/12 text-teal-800 dark:border-teal-400/35 dark:bg-teal-500/15 dark:text-teal-300';
    case 'daif':
      return 'border border-red-600/35 bg-red-600/12 text-red-800 dark:border-red-400/35 dark:bg-red-500/15 dark:text-red-300';
    case 'daif_jiddan':
      return 'border border-orange-600/40 bg-orange-600/12 text-orange-800 dark:border-orange-400/40 dark:bg-orange-500/15 dark:text-orange-300';
    case 'mawdu':
      return 'border border-purple-600/35 bg-purple-600/12 text-purple-800 dark:border-purple-400/40 dark:bg-purple-500/15 dark:text-purple-300';
    case 'ungraded':
    default:
      return 'border border-border bg-muted text-muted-foreground';
  }
}

export function getHadithTextColorClasses(
  grade?: string,
  explicit?: HadithGradeCategory
): string {
  switch (classifyVisualHadithGrade(grade, explicit)) {
    case 'sahih':
      return 'text-emerald-800 dark:text-emerald-300';
    case 'hasan':
      return 'text-teal-800 dark:text-teal-300';
    case 'daif':
      return 'text-red-800 dark:text-red-300';
    case 'daif_jiddan':
      return 'text-orange-800 dark:text-orange-300';
    case 'mawdu':
      return 'text-purple-800 dark:text-purple-300';
    case 'ungraded':
    default:
      return 'text-neutral-700 dark:text-neutral-300';
  }
}

export function classifyGradeCategory(grade?: string, explicit?: HadithGradeCategory): HadithGradeCategory {
  if (explicit) return explicit;
  const g = String(grade || '').trim().toLowerCase();
  if (!g || g === '-' || g === 'ungraded' || g.includes('ungraded') || g.includes('دستیاب نہیں')) return 'other';
  if (g.includes('mawdu') || g.includes('fabricated') || g.includes('موضوع')) return 'other';
  if (
    g.includes('daif') ||
    g.includes("da'if") ||
    g.includes('munkar') ||
    g.includes('shadh') ||
    g.includes('mursal') ||
    g.includes('ضعيف') ||
    g.includes('ضعیف') ||
    g.includes('انقطاع')
  ) {
    return 'daif';
  }
  if (
    g.includes('hasan sahih') ||
    g.includes('agreed upon') ||
    g.includes('sahih') ||
    g.includes('صحيح') ||
    g.includes('صحیح') ||
    g.includes('متفق')
  ) {
    return 'sahih';
  }
  if (g.includes('hasan') || g.includes('حسن')) return 'hasan';
  return 'other';
}

export function matchesHadithGradeFilter(
  h: HadithItem,
  filter: 'all' | HadithGradeCategory
): boolean {
  if (filter === 'all') return true;
  return classifyGradeCategory(h.grade, h.gradeCategory) === filter;
}

export function matchesHadithQuery(h: HadithItem, rawQuery: string): boolean {
  const trimmed = rawQuery.trim();
  if (!trimmed) return true;

  const qLower = trimmed.toLowerCase();
  const numQuery = qLower.startsWith('#') ? qLower.slice(1) : qLower;
  const isPureNumeric = /^\d+(?:\.\d+)?[a-z]?$/i.test(numQuery);

  if (
    String(h.number) === numQuery ||
    (h.internationalNumber !== undefined && String(h.internationalNumber).toLowerCase() === numQuery) ||
    (h.bookHadithNumber !== undefined && String(h.bookHadithNumber) === numQuery) ||
    (h.arabicNumber !== undefined && String(h.arabicNumber) === numQuery)
  ) {
    return true;
  }

  if (isPureNumeric) {
    return false;
  }

  if (h.en && h.en.toLowerCase().includes(qLower)) return true;
  if (h.ur && h.ur.includes(trimmed)) return true;
  if (h.narrator && h.narrator.toLowerCase().includes(qLower)) return true;
  if (h.chapterName && h.chapterName.toLowerCase().includes(qLower)) return true;
  if (h.chapterArabic && h.chapterArabic.includes(trimmed)) return true;
  if (h.ref && h.ref.toLowerCase().includes(qLower)) return true;
  if (h.ar) {
    if (h.ar.includes(trimmed)) return true;
    const normQuery = normalizeArabicForSearch(trimmed);
    if (normQuery.length >= 2 && normalizeArabicForSearch(h.ar).includes(normQuery)) {
      return true;
    }
  }
  return false;
}

export async function fetchHadithCatalog(): Promise<HadithCatalog | null> {
  if (catalogMemoryCache) return catalogMemoryCache;
  if (inflightCatalog) return inflightCatalog;

  inflightCatalog = (async () => {
    try {
      const res = await fetch(assetUrl('/data/hadith/catalog.json'), { cache: 'no-cache' });
      if (!res.ok) throw new Error('Catalog unavailable');
      const contentLength = Number(res.headers.get('content-length') || 4096);
      const data = (await res.json()) as HadithCatalog;
      catalogMemoryCache = data;
      void saveOfflinePack({
        id: 'hadith-catalog',
        title: 'Hadith Catalog',
        category: 'hadith',
        count: data.collections.length,
        sizeBytes: contentLength,
        updatedAt: Date.now(),
        payload: data,
      });
      return data;
    } catch {
      const cached = await getOfflinePack('hadith-catalog');
      const fallback = (cached?.payload as HadithCatalog | undefined) ?? null;
      if (fallback) catalogMemoryCache = fallback;
      return fallback;
    }
  })();

  try {
    return await inflightCatalog;
  } finally {
    inflightCatalog = null;
  }
}

function isValidCollectionMeta(parsed: unknown): parsed is HadithCollectionMeta {
  if (!parsed || typeof parsed !== 'object') return false;
  const candidate = parsed as Partial<HadithCollectionMeta>;
  return (
    typeof candidate.totalHadiths === 'number' &&
    candidate.totalHadiths > 0 &&
    Array.isArray(candidate.chapters) &&
    candidate.chapters.length > 0 &&
    Array.isArray(candidate.chunkFiles) &&
    candidate.chunkFiles.length > 0
  );
}

async function purgeLegacyHadithSwCache(): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    await caches.delete('alnoor-hadith-data-v1');
  } catch {
    // ignore CacheStorage access restrictions
  }
}

export async function loadHadithCollectionMeta(bookId: string): Promise<HadithCollectionMeta> {
  const mem = metaMemoryCache.get(bookId);
  if (mem && isValidCollectionMeta(mem)) return mem;
  metaMemoryCache.delete(bookId);

  const existing = inflightMeta.get(bookId);
  if (existing) return existing;

  const task = (async () => {
    const offlineKey = `hadith-meta:${bookId}`;
    const url = assetUrl(`/data/hadith/${bookId}/meta.json`);
    const attempts: RequestCache[] = ['no-cache', 'reload'];

    for (const cacheMode of attempts) {
      try {
        const res = await fetch(url, { cache: cacheMode });
        if (res.ok) {
          const contentLength = Number(res.headers.get('content-length') || 16384);
          const parsed = (await res.json()) as unknown;
          if (isValidCollectionMeta(parsed)) {
            metaMemoryCache.set(bookId, parsed);
            void saveOfflinePack({
              id: offlineKey,
              title: `${parsed.name} Index`,
              category: 'hadith',
              count: parsed.totalBooks,
              sizeBytes: contentLength,
              updatedAt: Date.now(),
              payload: parsed,
            });
            return parsed;
          }
          await purgeLegacyHadithSwCache();
        }
      } catch {
        // Retry with reload or fall back to valid offline IndexedDB cache
      }
    }

    const stored = await getOfflinePack(offlineKey);
    if (stored?.payload && isValidCollectionMeta(stored.payload)) {
      metaMemoryCache.set(bookId, stored.payload);
      return stored.payload;
    }
    throw new Error(`Failed to load Hadith collection metadata for ${bookId}`);
  })();

  inflightMeta.set(bookId, task);
  try {
    return await task;
  } finally {
    inflightMeta.delete(bookId);
  }
}

function hydrateHadithItem(item: HadithItem, meta?: HadithCollectionMeta): HadithItem {
  const hasArabic = Boolean(item.ar && item.ar.trim());
  const hasTranslation = Boolean((item.ur && item.ur.trim()) || (item.en && item.en.trim()));
  return {
    ...item,
    internationalNumber: item.internationalNumber ?? item.number,
    chapterNumber: item.chapterNumber ?? item.bookNumber,
    bookNameArabic: item.bookNameArabic ?? item.chapterArabic,
    bookNameUrdu: item.bookNameUrdu ?? item.chapterUrdu,
    edition: item.edition ?? meta?.edition,
    sourceUrl: item.sourceUrl ?? meta?.sourceUrl,
    importSource: item.importSource ?? item.source ?? meta?.source,
    translationAttribution: item.translationAttribution ?? meta?.translationAttribution,
    lastVerifiedAt: item.lastVerifiedAt ?? meta?.lastVerifiedAt,
    verificationStatus:
      item.verificationStatus ??
      (hasArabic && hasTranslation ? 'verified' : hasArabic ? 'partial_translation' : 'unverified_gap'),
  };
}

export async function loadHadithChunk(bookId: string, chunkFile: string): Promise<HadithItem[]> {
  const key = `${bookId}/${chunkFile}`;
  const mem = chunkMemoryCache.get(key);
  if (mem) {
    // refresh LRU position
    setBoundedChunkCache(key, mem);
    return mem;
  }

  const existing = inflightChunks.get(key);
  if (existing) return existing;

  const task = (async () => {
    const offlineKey = `hadith-chunk:${bookId}:${chunkFile}`;
    const meta = metaMemoryCache.get(bookId);
    try {
      const res = await fetch(assetUrl(`/data/hadith/${bookId}/${chunkFile}`));
      if (res.ok) {
        const contentLength = Number(res.headers.get('content-length') || 262144);
        const raw = (await res.json()) as HadithItem[];
        const parsed = raw.map((it) => hydrateHadithItem(it, meta));
        setBoundedChunkCache(key, parsed);
        void saveOfflinePack({
          id: offlineKey,
          title: `${bookId} · ${chunkFile}`,
          category: 'hadith',
          count: parsed.length,
          sizeBytes: contentLength,
          updatedAt: Date.now(),
          payload: raw,
        });
        return parsed;
      }
    } catch {
      // Fallback to offline IndexedDB cache
    }

    const stored = await getOfflinePack(offlineKey);
    if (stored?.payload && Array.isArray(stored.payload)) {
      const parsed = (stored.payload as HadithItem[]).map((it) => hydrateHadithItem(it, meta));
      setBoundedChunkCache(key, parsed);
      return parsed;
    }
    throw new Error(`Failed to load Hadith chunk ${key}`);
  })();

  inflightChunks.set(key, task);
  try {
    return await task;
  } finally {
    inflightChunks.delete(key);
  }
}

export async function persistFullHadithLibraryOffline(
  onProgress?: (completed: number, total: number, label: string) => void
): Promise<{ totalItems: number; totalBytes: number }> {
  const catalog = await fetchHadithCatalog();
  const ids = catalog?.collections.map((c) => c.id) ?? Array.from(COMPLETE_HADITH_COLLECTIONS);
  const metas = await Promise.all(ids.map((id) => loadHadithCollectionMeta(id)));

  const totalSteps = metas.reduce((sum, m) => sum + m.chunkFiles.length, 0);
  let completed = 0;
  let totalItems = 0;
  let totalBytes = 0;

  for (const meta of metas) {
    for (const cf of meta.chunkFiles) {
      onProgress?.(completed, totalSteps, `${meta.name} (${cf.replace('.json', '')})`);
      const items = await loadHadithChunk(meta.id, cf);
      totalItems += items.length;
      totalBytes += items.length * 650;
      completed += 1;
      onProgress?.(completed, totalSteps, meta.name);
    }
  }
  return { totalItems, totalBytes };
}

export function metaChaptersToHadithChapters(meta: HadithCollectionMeta): HadithChapter[] {
  return meta.chapters.map((ch) => ({
    id: ch.id,
    bookNumber: ch.bookNumber,
    name: ch.name,
    arabic: ch.arabic,
    urdu: ch.urdu || ch.arabic || ch.name,
    hadithIds: [],
    hadithCount: ch.hadithCount,
    firstHadith: ch.firstHadith,
    lastHadith: ch.lastHadith,
    ...(ch.extraNumbers ? { extraNumbers: ch.extraNumbers } : {}),
    chunkFiles: ch.chunkFiles,
  }));
}

export function useHadithBookData(bookId: string, fallbackBook?: HadithCollection) {
  const isComplete = isCompleteHadithCollection(bookId);
  const [meta, setMeta] = useState<HadithCollectionMeta | null>(() =>
    metaMemoryCache.get(bookId) ?? null
  );
  const [loadingMeta, setLoadingMeta] = useState<boolean>(() =>
    isComplete && !metaMemoryCache.has(bookId)
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);

    if (!isComplete) {
      setMeta(null);
      setLoadingMeta(false);
      return;
    }

    const cachedMeta = metaMemoryCache.get(bookId) ?? null;
    setMeta(cachedMeta);
    setLoadingMeta(!cachedMeta);

    loadHadithCollectionMeta(bookId)
      .then((loaded) => {
        if (!active) return;
        setMeta(loaded);
        setLoadingMeta(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load collection index');
        setLoadingMeta(false);
      });

    return () => {
      active = false;
    };
  }, [bookId, isComplete]);

  const chapters: HadithChapter[] = meta
    ? metaChaptersToHadithChapters(meta)
    : fallbackBook?.chapters ?? [];

  return {
    isComplete,
    meta,
    chapters,
    loadingMeta,
    error,
  };
}

export function useHadithChapterData(bookId: string, chapterId: string) {
  const isComplete = isCompleteHadithCollection(bookId);
  const [meta, setMeta] = useState<HadithCollectionMeta | null>(() =>
    metaMemoryCache.get(bookId) ?? null
  );
  const [items, setItems] = useState<HadithItem[]>([]);
  const [loading, setLoading] = useState<boolean>(isComplete);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState<number>(0);

  useEffect(() => {
    let active = true;
    setError(null);

    if (!isComplete) {
      setMeta(null);
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    (async () => {
      try {
        const loadedMeta = await loadHadithCollectionMeta(bookId);
        if (!active) return;
        setMeta(loadedMeta);

        const ch = loadedMeta.chapters.find((c) => c.id === chapterId);
        if (!ch) {
          setItems([]);
          setLoading(false);
          return;
        }

        const chunkLists = await Promise.all(
          ch.chunkFiles.map((cf) => loadHadithChunk(bookId, cf))
        );
        if (!active) return;

        const filtered = chunkLists
          .flat()
          .filter((h) => h.chapterId === ch.id);
        setItems(filtered);
        setLoading(false);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load chapter Hadiths');
        setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [bookId, chapterId, isComplete, retryTick]);

  const chapterMeta = meta?.chapters.find((c) => c.id === chapterId) ?? null;

  return {
    isComplete,
    meta,
    chapterMeta,
    items,
    loading,
    error,
    retry: () => setRetryTick((n) => n + 1),
  };
}
