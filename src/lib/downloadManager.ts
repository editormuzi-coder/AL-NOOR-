import { useEffect, useState } from 'react';
import { RECITERS } from '@/src/data/coreMeta';
import { SAMPLE_AYAHS, SURAHS } from '@/src/data/quranMeta';
import {
  clearAllOfflineStores,
  deleteOfflinePack,
  deleteOfflineSurah,
  deleteOfflineSurahAudio,
  deleteOfflineTafsirCollection,
  deleteOfflineTranslationEdition,
  getOfflineMeta,
  getStorageQuota,
  listOfflineAudioStats,
  listOfflinePacks,
  listOfflineSurahSummaries,
  saveOfflineAudioBlob,
  saveOfflinePack,
  saveOfflineSurah,
  setOfflineMeta,
  summarizeOfflineTafsirs,
  summarizeOfflineTranslations,
} from './offlineDb';
import {
  ALL_TRANSLATION_CATALOG,
  fetchSurahTafseer,
  fetchTranslationEdition,
  getTafseerMeta,
  TAFSEER_CATALOG,
  type TafseerCollectionId,
  type TafseerLanguage,
  type TranslationEditionId,
} from './quranCommentary';
import {
  DEFAULT_QURAN_EDITIONS,
  fetchAndStoreSurah,
  getGlobalAyahNumber,
  getReciterAudioUrl,
  getSurahMeta,
  loadIndoPakQuran,
} from './quranData';
import { persistFullHadithLibraryOffline } from './hadithData';

export type DownloadStatus = 'idle' | 'downloading' | 'paused' | 'completed' | 'error';

export type QueueTask =
  | { kind: 'surah'; surahId: number; label: string; editions: string[] }
  | {
      kind: 'translation-surah';
      edition: TranslationEditionId;
      surahId: number;
      label: string;
    }
  | {
      kind: 'tafseer-surah';
      collection: TafseerCollectionId;
      language: TafseerLanguage;
      surahId: number;
      label: string;
    }
  | { kind: 'audio'; surahId: number; reciter: string; label: string }
  | { kind: 'pack'; packId: 'hadith' | 'duas' | 'fiqh' | 'seerah' | 'learn'; label: string };

export interface DownloadManagerState {
  status: DownloadStatus;
  selectedEditions: string[];
  totalTasks: number;
  completedTasks: number;
  currentLabel: string;
  errorMessage: string | null;
  downloadedSurahs: Record<number, { editions: string[]; ayahCount: number; sizeBytes: number }>;
  downloadedTranslations: Record<
    string,
    { surahIds: number[]; completedCount: number; isComplete: boolean; sizeBytes: number }
  >;
  downloadedTafsirs: Record<
    string,
    {
      collection: string;
      language: string;
      surahIds: number[];
      completedCount: number;
      isComplete: boolean;
      sizeBytes: number;
    }
  >;
  downloadedAudio: Array<{ reciter: string; surahId: number; ayahCount: number; sizeBytes: number }>;
  downloadedPacks: Array<{ id: string; title: string; category: string; count: number; sizeBytes: number }>;
  quota: { usage: number; quota: number };
  pendingCount: number;
}

const EDITIONS_META_KEY = 'selected-editions';
const PENDING_QUEUE_META_KEY = 'pending-queue';
const TOTAL_SURAHS = 114;

let pendingQueue: QueueTask[] = [];
let abortCtrl: AbortController | null = null;
let isProcessing = false;

let state: DownloadManagerState = {
  status: 'idle',
  selectedEditions: [...DEFAULT_QURAN_EDITIONS],
  totalTasks: 0,
  completedTasks: 0,
  currentLabel: '',
  errorMessage: null,
  downloadedSurahs: {},
  downloadedTranslations: {},
  downloadedTafsirs: {},
  downloadedAudio: [],
  downloadedPacks: [],
  quota: { usage: 0, quota: 0 },
  pendingCount: 0,
};

const listeners = new Set<(s: DownloadManagerState) => void>();
let initialized = false;

function emit() {
  const snapshot = { ...state, pendingCount: pendingQueue.length };
  listeners.forEach((fn) => fn(snapshot));
}

export async function refreshOfflineInventory(): Promise<void> {
  const [surahs, translations, tafsirs, audio, packs, quota] = await Promise.all([
    listOfflineSurahSummaries(),
    summarizeOfflineTranslations(),
    summarizeOfflineTafsirs(),
    listOfflineAudioStats(),
    listOfflinePacks(),
    getStorageQuota(),
  ]);

  const surahMap: DownloadManagerState['downloadedSurahs'] = {};
  for (const s of surahs) {
    surahMap[s.id] = {
      editions: s.editions,
      ayahCount: s.ayahCount,
      sizeBytes: s.sizeBytes,
    };
  }

  const trMap: DownloadManagerState['downloadedTranslations'] = {};
  for (const [edition, summary] of Object.entries(translations)) {
    trMap[edition] = {
      surahIds: summary.surahIds,
      completedCount: summary.completedCount,
      isComplete: summary.completedCount === TOTAL_SURAHS,
      sizeBytes: summary.sizeBytes,
    };
  }

  const tafMap: DownloadManagerState['downloadedTafsirs'] = {};
  for (const [key, summary] of Object.entries(tafsirs)) {
    tafMap[key] = {
      collection: summary.collection,
      language: summary.language,
      surahIds: summary.surahIds,
      completedCount: summary.completedCount,
      isComplete: summary.completedCount === TOTAL_SURAHS,
      sizeBytes: summary.sizeBytes,
    };
  }

  state = {
    ...state,
    downloadedSurahs: surahMap,
    downloadedTranslations: trMap,
    downloadedTafsirs: tafMap,
    downloadedAudio: audio,
    downloadedPacks: packs,
    quota,
  };
  emit();
}

async function ensureInitialized() {
  if (initialized) return;
  initialized = true;
  const [savedEditions, savedQueue] = await Promise.all([
    getOfflineMeta<string[]>(EDITIONS_META_KEY, DEFAULT_QURAN_EDITIONS),
    getOfflineMeta<QueueTask[]>(PENDING_QUEUE_META_KEY, []),
  ]);
  state = {
    ...state,
    selectedEditions: savedEditions.length ? savedEditions : [...DEFAULT_QURAN_EDITIONS],
  };
  if (savedQueue.length > 0) {
    pendingQueue = savedQueue;
    state = {
      ...state,
      status: 'paused',
      totalTasks: savedQueue.length,
      completedTasks: 0,
      currentLabel: savedQueue[0].label,
    };
  }
  await refreshOfflineInventory();
}

async function persistQueue() {
  await setOfflineMeta(PENDING_QUEUE_META_KEY, pendingQueue);
}

async function executePackDownload(packId: 'hadith' | 'duas' | 'fiqh' | 'seerah' | 'learn') {
  if (packId === 'hadith') {
    const { HADITH_COLLECTIONS, HADITH_ITEMS } = await import('@/src/data/hadithMeta');
    const { totalItems, totalBytes } = await persistFullHadithLibraryOffline((_, __, label) => {
      state = { ...state, currentLabel: `Hadith · ${label}` };
      emit();
    });
    const fallbackSize = new Blob([
      JSON.stringify({ collections: HADITH_COLLECTIONS, items: HADITH_ITEMS }),
    ]).size;
    await saveOfflinePack({
      id: 'hadith',
      title: 'Hadith Collections (9 Books Index)',
      category: 'hadith',
      count: totalItems || HADITH_ITEMS.length,
      sizeBytes: totalBytes || fallbackSize,
      updatedAt: Date.now(),
      payload: { collections: HADITH_COLLECTIONS, items: HADITH_ITEMS, completeCount: totalItems },
    });
  } else if (packId === 'duas') {
    const { loadMasnoonDuasDataset } = await import('./duasData');
    const dataset = await loadMasnoonDuasDataset();
    const sizeBytes = new Blob([JSON.stringify(dataset)]).size;
    await saveOfflinePack({
      id: 'duas',
      title: 'Masnoon Duas & Adhkar',
      category: 'duas',
      count: dataset.items.length,
      sizeBytes,
      updatedAt: Date.now(),
      payload: dataset,
    });
  } else if (packId === 'fiqh') {
    const {
      FIQH_FAQ,
      FIQH_MASTER_CATEGORIES,
      FIQH_TOPIC_CATALOG,
      FIQH_TOPICS,
      loadAllPublishedFiqhArticles,
    } = await import('@/src/data/fiqhData');
    const articles = await loadAllPublishedFiqhArticles();
    const payload = {
      categories: FIQH_MASTER_CATEGORIES,
      catalog: FIQH_TOPIC_CATALOG,
      articles,
      topics: FIQH_TOPICS,
      faq: FIQH_FAQ,
    };
    const sizeBytes = new Blob([JSON.stringify(payload)]).size;
    await saveOfflinePack({
      id: 'fiqh',
      title: 'Fiqhi Masail Library (A–Z)',
      category: 'fiqh',
      count: articles.length,
      sizeBytes,
      updatedAt: Date.now(),
      payload,
    });
  } else if (packId === 'seerah') {
    const { SEERAH_EVENTS } = await import('@/src/data');
    const sizeBytes = new Blob([JSON.stringify(SEERAH_EVENTS)]).size;
    await saveOfflinePack({
      id: 'seerah',
      title: 'Seerah Timeline (19 Events)',
      category: 'seerah',
      count: SEERAH_EVENTS.length,
      sizeBytes,
      updatedAt: Date.now(),
      payload: SEERAH_EVENTS,
    });
  } else if (packId === 'learn') {
    const { LEARN_TRACKS } = await import('@/src/data');
    const sizeBytes = new Blob([JSON.stringify(LEARN_TRACKS)]).size;
    await saveOfflinePack({
      id: 'learn',
      title: 'Wudu & Salah Learning Tracks',
      category: 'learn',
      count: LEARN_TRACKS.length,
      sizeBytes,
      updatedAt: Date.now(),
      payload: LEARN_TRACKS,
    });
  }
}

async function processQueue() {
  if (isProcessing) return;
  isProcessing = true;
  state = { ...state, status: 'downloading', errorMessage: null };
  emit();

  try {
    while (pendingQueue.length > 0) {
      if (state.status === 'paused' || state.status === 'idle') {
        break;
      }

      const task = pendingQueue[0];
      state = { ...state, currentLabel: task.label };
      emit();

      abortCtrl = new AbortController();

      try {
        if (task.kind === 'surah') {
          try {
            await fetchAndStoreSurah(task.surahId, task.editions, abortCtrl.signal);
          } catch (err) {
            if ((err as Error).name === 'AbortError') throw err;
            const sample = SAMPLE_AYAHS[String(task.surahId)];
            const indopak = await loadIndoPakQuran();
            const indopakList = indopak?.[task.surahId - 1];
            if (sample?.length) {
              const meta = getSurahMeta(task.surahId);
              const normalized = sample.map((a) => ({
                n: a.n,
                global: getGlobalAyahNumber(task.surahId, a.n),
                juz: meta?.juz ?? 1,
                ar: indopakList?.[a.n - 1] ?? a.ar,
                ur: a.ur,
                en: a.en,
                tr: a.tr ?? '',
              }));
              const sizeBytes = new Blob([JSON.stringify(normalized)]).size;
              await saveOfflineSurah({
                id: task.surahId,
                ayahs: normalized,
                editions: ['quran-uthmani', 'ur.jalandhry', 'en.sahih'],
                updatedAt: Date.now(),
                sizeBytes,
              });
            } else {
              throw err;
            }
          }
        } else if (task.kind === 'translation-surah') {
          await fetchTranslationEdition(task.edition, task.surahId, abortCtrl.signal);
        } else if (task.kind === 'tafseer-surah') {
          await fetchSurahTafseer(task.collection, task.surahId, task.language, abortCtrl.signal);
        } else if (task.kind === 'audio') {
          const reciter = RECITERS[0]?.id ?? task.reciter ?? 'alafasy';
          const meta = getSurahMeta(task.surahId);
          const count = meta?.ayahs ?? 7;
          for (let ayah = 1; ayah <= count; ayah += 1) {
            if (state.status !== 'downloading') {
              throw new DOMException('Paused', 'AbortError');
            }
            const audioUrl = getReciterAudioUrl(reciter, task.surahId, ayah);
            const res = await fetch(audioUrl, { signal: abortCtrl.signal });
            if (!res.ok) throw new Error(`Audio unavailable for ayah ${ayah}`);
            const blob = await res.blob();
            await saveOfflineAudioBlob(reciter, task.surahId, ayah, blob);
          }
        } else if (task.kind === 'pack') {
          await executePackDownload(task.packId);
        }

        pendingQueue.shift();
        await persistQueue();
        state = {
          ...state,
          completedTasks: state.completedTasks + 1,
        };
        await refreshOfflineInventory();
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          break;
        }
        state = {
          ...state,
          status: 'error',
          errorMessage:
            err instanceof Error ? err.message : 'Download paused due to network error',
        };
        await persistQueue();
        emit();
        return;
      }
    }

    if (pendingQueue.length === 0 && state.status === 'downloading') {
      state = {
        ...state,
        status: 'completed',
        currentLabel: '',
      };
      await persistQueue();
      emit();
    }
  } finally {
    abortCtrl = null;
    isProcessing = false;
  }
}

export async function toggleSelectedEdition(editionId: string): Promise<void> {
  if (editionId === 'quran-uthmani') return;
  const exists = state.selectedEditions.includes(editionId);
  const next = exists
    ? state.selectedEditions.filter((e) => e !== editionId)
    : [...state.selectedEditions, editionId];
  state = { ...state, selectedEditions: next };
  await setOfflineMeta(EDITIONS_META_KEY, next);
  emit();
}

function getTaskSignature(t: QueueTask): string {
  switch (t.kind) {
    case 'surah':
      return `s:${t.surahId}`;
    case 'translation-surah':
      return `tr:${t.edition}:${t.surahId}`;
    case 'tafseer-surah':
      return `taf:${t.collection}:${t.language}:${t.surahId}`;
    case 'audio':
      return `a:${t.reciter}:${t.surahId}`;
    case 'pack':
      return `p:${t.packId}`;
  }
}

export function enqueueTasks(tasks: QueueTask[]) {
  const existingSignatures = new Set(pendingQueue.map(getTaskSignature));
  const uniqueNew = tasks.filter((t) => !existingSignatures.has(getTaskSignature(t)));

  if (!uniqueNew.length) {
    if (pendingQueue.length && state.status !== 'downloading') {
      void processQueue();
    }
    return;
  }

  pendingQueue = [...pendingQueue, ...uniqueNew];
  const resetProgress = state.status === 'idle' || state.status === 'completed';
  state = {
    ...state,
    totalTasks: (resetProgress ? 0 : state.totalTasks) + uniqueNew.length,
    completedTasks: resetProgress ? 0 : state.completedTasks,
    errorMessage: null,
  };
  void persistQueue().then(() => processQueue());
}

export function downloadSingleSurah(surahId: number) {
  const meta = getSurahMeta(surahId);
  enqueueTasks([
    {
      kind: 'surah',
      surahId,
      editions: state.selectedEditions,
      label: meta ? `${meta.id}. ${meta.name}` : `Surah ${surahId}`,
    },
  ]);
}

export function downloadSurahAudio(surahId: number, _reciter?: string) {
  const reciter = RECITERS[0]?.id ?? 'alafasy';
  const meta = getSurahMeta(surahId);
  enqueueTasks([
    {
      kind: 'audio',
      surahId,
      reciter,
      label: `Audio · ${meta ? meta.name : `Surah ${surahId}`}`,
    },
  ]);
}

export function downloadKnowledgePack(
  packId: 'hadith' | 'duas' | 'fiqh' | 'seerah' | 'learn',
  label?: string
) {
  enqueueTasks([
    {
      kind: 'pack',
      packId,
      label: label ?? packId.toUpperCase(),
    },
  ]);
}

function buildMissingSurahTasks(): QueueTask[] {
  return SURAHS.filter((s) => {
    const existing = state.downloadedSurahs[s.id];
    if (!existing || existing.ayahCount < s.ayahs) return true;
    return state.selectedEditions.some((ed) => !existing.editions.includes(ed));
  }).map((s) => ({
    kind: 'surah' as const,
    surahId: s.id,
    editions: state.selectedEditions,
    label: `${s.id}. ${s.name}`,
  }));
}

export function buildMissingTranslationTasks(edition: TranslationEditionId): QueueTask[] {
  const trMeta = ALL_TRANSLATION_CATALOG.find((t) => t.id === edition);
  const savedSet = new Set(state.downloadedTranslations[edition]?.surahIds ?? []);
  return SURAHS.filter((s) => !savedSet.has(s.id)).map((s) => ({
    kind: 'translation-surah' as const,
    edition,
    surahId: s.id,
    label: `${trMeta?.title ?? edition} · ${s.id}. ${s.name}`,
  }));
}

export function buildMissingTafseerTasks(collection: TafseerCollectionId): QueueTask[] {
  const meta = getTafseerMeta(collection);
  const lang = meta.canonicalTextLanguage;
  const key = `${collection}:${lang}`;
  const savedSet = new Set(state.downloadedTafsirs[key]?.surahIds ?? []);
  return SURAHS.filter((s) => !savedSet.has(s.id)).map((s) => ({
    kind: 'tafseer-surah' as const,
    collection,
    language: lang,
    surahId: s.id,
    label: `${meta.title} · ${s.id}. ${s.name}`,
  }));
}

export function downloadAllSurahs() {
  enqueueTasks(buildMissingSurahTasks());
}

export function downloadTranslationEdition(edition: TranslationEditionId) {
  enqueueTasks(buildMissingTranslationTasks(edition));
}

export function downloadAllTranslations() {
  const tasks = ALL_TRANSLATION_CATALOG.flatMap((tr) => buildMissingTranslationTasks(tr.id));
  enqueueTasks(tasks);
}

export function downloadTafseerCollection(collection: TafseerCollectionId) {
  enqueueTasks(buildMissingTafseerTasks(collection));
}

export function downloadAllTafsirs() {
  const tasks = TAFSEER_CATALOG.flatMap((tf) => buildMissingTafseerTasks(tf.id));
  enqueueTasks(tasks);
}

export function downloadAllOfflineContent() {
  const packs: QueueTask[] = [
    { kind: 'pack', packId: 'hadith', label: 'Hadith Collections Index Pack' },
    { kind: 'pack', packId: 'duas', label: 'Masnoon Duas Pack' },
    { kind: 'pack', packId: 'fiqh', label: 'Fiqh Guides Pack' },
    { kind: 'pack', packId: 'seerah', label: 'Seerah Timeline Pack' },
    { kind: 'pack', packId: 'learn', label: 'Wudu & Salah Learning Pack' },
  ];
  const surahTasks = buildMissingSurahTasks();
  const translationTasks = ALL_TRANSLATION_CATALOG.flatMap((tr) =>
    buildMissingTranslationTasks(tr.id)
  );
  const tafsirTasks = TAFSEER_CATALOG.flatMap((tf) => buildMissingTafseerTasks(tf.id));
  enqueueTasks([...packs, ...surahTasks, ...translationTasks, ...tafsirTasks]);
}

export function pauseDownloads() {
  if (state.status !== 'downloading') return;
  state = { ...state, status: 'paused' };
  abortCtrl?.abort();
  void persistQueue();
  emit();
}

export function resumeDownloads() {
  if (pendingQueue.length === 0) return;
  void processQueue();
}

export function cancelDownloads() {
  pendingQueue = [];
  state = {
    ...state,
    status: 'idle',
    totalTasks: 0,
    completedTasks: 0,
    currentLabel: '',
    errorMessage: null,
  };
  abortCtrl?.abort();
  void persistQueue();
  emit();
}

export async function removeDownloadedSurah(surahId: number) {
  await deleteOfflineSurah(surahId);
  await refreshOfflineInventory();
}

export async function removeDownloadedTranslation(edition: string) {
  await deleteOfflineTranslationEdition(edition);
  await refreshOfflineInventory();
}

export async function removeDownloadedTafsir(collection: string, language?: string) {
  await deleteOfflineTafsirCollection(collection, language);
  await refreshOfflineInventory();
}

export async function removeDownloadedAudio(reciter: string, surahId: number) {
  await deleteOfflineSurahAudio(reciter, surahId);
  await refreshOfflineInventory();
}

export async function removeDownloadedPack(packId: string) {
  await deleteOfflinePack(packId);
  await refreshOfflineInventory();
}

export async function clearAllOfflineDownloads() {
  cancelDownloads();
  await clearAllOfflineStores();
  await refreshOfflineInventory();
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function useDownloadManager() {
  const [snapshot, setSnapshot] = useState<DownloadManagerState>(() => ({
    ...state,
    pendingCount: pendingQueue.length,
  }));

  useEffect(() => {
    listeners.add(setSnapshot);
    void ensureInitialized().then(() => {
      setSnapshot({ ...state, pendingCount: pendingQueue.length });
    });
    return () => {
      listeners.delete(setSnapshot);
    };
  }, []);

  return {
    ...snapshot,
    downloadSingleSurah,
    downloadSurahAudio,
    downloadKnowledgePack,
    downloadAllSurahs,
    downloadTranslationEdition,
    downloadAllTranslations,
    downloadTafseerCollection,
    downloadAllTafsirs,
    downloadAllOfflineContent,
    toggleSelectedEdition,
    pauseDownloads,
    resumeDownloads,
    cancelDownloads,
    removeDownloadedSurah,
    removeDownloadedTranslation,
    removeDownloadedTafsir,
    removeDownloadedAudio,
    removeDownloadedPack,
    clearAllOfflineDownloads,
    refreshOfflineInventory,
  };
}
