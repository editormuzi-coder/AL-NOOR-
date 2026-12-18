import type { AyahItem } from '@/src/data/coreMeta';
import type {
  CardAspectRatio,
  CardCategory,
  CardStudioPayload,
} from './cardStudioTypes';

const DB_NAME = 'alnoor-offline-db';
const DB_VERSION = 3;

export interface StoredSurahRecord {
  id: number;
  ayahs: AyahItem[];
  editions: string[];
  updatedAt: number;
  sizeBytes: number;
}

export interface StoredAudioRecord {
  key: string; // `${reciter}:${surahId}:${ayahNum}`
  reciter: string;
  surahId: number;
  ayahNum: number;
  blob: Blob;
  sizeBytes: number;
  updatedAt: number;
}

export interface StoredPackRecord {
  id: string; // e.g. 'hadith:bukhari', 'duas', 'fiqh', 'seerah', 'learn'
  title: string;
  category: 'hadith' | 'duas' | 'fiqh' | 'seerah' | 'learn';
  count: number;
  sizeBytes: number;
  updatedAt: number;
  payload: unknown;
}

export interface StoredTranslationRecord<T = unknown> {
  key: string; // `${edition}:${surah}`
  edition: string;
  surah: number;
  ayahCount: number;
  sizeBytes: number;
  updatedAt: number;
  payload: T;
}

export interface StoredTafsirRecord<T = unknown> {
  key: string; // `${collection}:${language}:${surah}`
  collection: string;
  language: string;
  surah: number;
  entryCount: number;
  sizeBytes: number;
  updatedAt: number;
  payload: T;
}

export interface OfflineTranslationSummary {
  edition: string;
  surahIds: number[];
  completedCount: number;
  sizeBytes: number;
  updatedAt: number;
}

export interface OfflineTafsirSummary {
  key: string; // `${collection}:${language}`
  collection: string;
  language: string;
  surahIds: number[];
  completedCount: number;
  sizeBytes: number;
  updatedAt: number;
}

let dbPromise: Promise<IDBDatabase> | null = null;

export function openOfflineDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB unavailable'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('surahs')) {
        db.createObjectStore('surahs', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('audio')) {
        const audioStore = db.createObjectStore('audio', { keyPath: 'key' });
        audioStore.createIndex('bySurahReciter', ['reciter', 'surahId'], { unique: false });
      }
      if (!db.objectStoreNames.contains('packs')) {
        db.createObjectStore('packs', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('meta')) {
        db.createObjectStore('meta', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('translations')) {
        const trStore = db.createObjectStore('translations', { keyPath: 'key' });
        trStore.createIndex('byEdition', 'edition', { unique: false });
      }
      if (!db.objectStoreNames.contains('tafsirs')) {
        const tafStore = db.createObjectStore('tafsirs', { keyPath: 'key' });
        tafStore.createIndex('byCollectionLang', ['collection', 'language'], { unique: false });
      }
      if (!db.objectStoreNames.contains('createdCardAssets')) {
        const cardStore = db.createObjectStore('createdCardAssets', { keyPath: 'id' });
        cardStore.createIndex('byCategory', 'cardCategory', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error('Failed to open IndexedDB'));
    };
  });

  return dbPromise;
}

function runTx<T>(
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openOfflineDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = executor(store);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}

// --- Surah Offline Store ---
export async function getOfflineSurah(id: number): Promise<StoredSurahRecord | null> {
  try {
    const res = await runTx<StoredSurahRecord | undefined>('surahs', 'readonly', (s) => s.get(id));
    return res ?? null;
  } catch {
    return null;
  }
}

export async function saveOfflineSurah(record: StoredSurahRecord): Promise<void> {
  try {
    await runTx('surahs', 'readwrite', (s) => s.put(record));
  } catch {
    // ignore
  }
}

export async function deleteOfflineSurah(id: number): Promise<void> {
  try {
    await runTx('surahs', 'readwrite', (s) => s.delete(id));
    localStorage.removeItem(`alnoor:quran:${id}`);
  } catch {
    // ignore
  }
}

export async function listOfflineSurahSummaries(): Promise<
  Array<{ id: number; editions: string[]; ayahCount: number; sizeBytes: number; updatedAt: number }>
> {
  try {
    const records = await runTx<StoredSurahRecord[]>('surahs', 'readonly', (s) => s.getAll());
    return records.map((r) => ({
      id: r.id,
      editions: r.editions,
      ayahCount: r.ayahs.length,
      sizeBytes: r.sizeBytes,
      updatedAt: r.updatedAt,
    }));
  } catch {
    return [];
  }
}

// --- Quran Translations Offline Store ---
export const makeTranslationKey = (edition: string, surah: number) => `${edition}:${surah}`;

export async function getOfflineTranslation<T = unknown>(
  edition: string,
  surah: number
): Promise<StoredTranslationRecord<T> | null> {
  try {
    const key = makeTranslationKey(edition, surah);
    const res = await runTx<StoredTranslationRecord<T> | undefined>('translations', 'readonly', (s) =>
      s.get(key)
    );
    return res ?? null;
  } catch {
    return null;
  }
}

export async function saveOfflineTranslation<T = unknown>(
  record: StoredTranslationRecord<T>
): Promise<void> {
  try {
    await runTx('translations', 'readwrite', (s) => s.put(record));
  } catch {
    // ignore
  }
}

export async function deleteOfflineTranslationEdition(edition: string): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('translations', 'readwrite');
      const index = tx.objectStore('translations').index('byEdition');
      const req = index.openCursor(IDBKeyRange.only(edition));
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          resolve();
          return;
        }
        cursor.delete();
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

export async function summarizeOfflineTranslations(): Promise<
  Record<string, OfflineTranslationSummary>
> {
  try {
    const db = await openOfflineDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('translations', 'readonly');
      const store = tx.objectStore('translations');
      const map = new Map<string, OfflineTranslationSummary>();
      const seenSurahs = new Map<string, Set<number>>();
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          const out: Record<string, OfflineTranslationSummary> = {};
          for (const [edition, summary] of map.entries()) {
            const ids = Array.from(seenSurahs.get(edition) ?? []).sort((a, b) => a - b);
            out[edition] = {
              ...summary,
              surahIds: ids,
              completedCount: ids.length,
            };
          }
          resolve(out);
          return;
        }
        const rec = cursor.value as StoredTranslationRecord;
        const existing = map.get(rec.edition) ?? {
          edition: rec.edition,
          surahIds: [],
          completedCount: 0,
          sizeBytes: 0,
          updatedAt: 0,
        };
        const set = seenSurahs.get(rec.edition) ?? new Set<number>();
        if (rec.surah >= 1 && rec.surah <= 114 && rec.ayahCount > 0) {
          set.add(rec.surah);
        }
        seenSurahs.set(rec.edition, set);
        existing.sizeBytes += rec.sizeBytes || 0;
        existing.updatedAt = Math.max(existing.updatedAt, rec.updatedAt || 0);
        map.set(rec.edition, existing);
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

// --- Quran Tafsirs Offline Store ---
export const makeTafsirKey = (collection: string, language: string, surah: number) =>
  `${collection}:${language}:${surah}`;

export async function getOfflineTafsir<T = unknown>(
  collection: string,
  language: string,
  surah: number
): Promise<StoredTafsirRecord<T> | null> {
  try {
    const key = makeTafsirKey(collection, language, surah);
    const res = await runTx<StoredTafsirRecord<T> | undefined>('tafsirs', 'readonly', (s) =>
      s.get(key)
    );
    return res ?? null;
  } catch {
    return null;
  }
}

export async function saveOfflineTafsir<T = unknown>(
  record: StoredTafsirRecord<T>
): Promise<void> {
  try {
    await runTx('tafsirs', 'readwrite', (s) => s.put(record));
  } catch {
    // ignore
  }
}

export async function deleteOfflineTafsirCollection(
  collection: string,
  language?: string
): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('tafsirs', 'readwrite');
      const store = tx.objectStore('tafsirs');
      if (language) {
        const index = store.index('byCollectionLang');
        const req = index.openCursor(IDBKeyRange.only([collection, language]));
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) {
            resolve();
            return;
          }
          cursor.delete();
          cursor.continue();
        };
        req.onerror = () => reject(req.error);
      } else {
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) {
            resolve();
            return;
          }
          const rec = cursor.value as StoredTafsirRecord;
          if (rec.collection === collection) {
            cursor.delete();
          }
          cursor.continue();
        };
        req.onerror = () => reject(req.error);
      }
    });
  } catch {
    // ignore
  }
}

export async function summarizeOfflineTafsirs(): Promise<Record<string, OfflineTafsirSummary>> {
  try {
    const db = await openOfflineDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('tafsirs', 'readonly');
      const store = tx.objectStore('tafsirs');
      const map = new Map<string, OfflineTafsirSummary>();
      const seenSurahs = new Map<string, Set<number>>();
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          const out: Record<string, OfflineTafsirSummary> = {};
          for (const [k, summary] of map.entries()) {
            const ids = Array.from(seenSurahs.get(k) ?? []).sort((a, b) => a - b);
            out[k] = {
              ...summary,
              surahIds: ids,
              completedCount: ids.length,
            };
          }
          resolve(out);
          return;
        }
        const rec = cursor.value as StoredTafsirRecord;
        const k = `${rec.collection}:${rec.language}`;
        const existing = map.get(k) ?? {
          key: k,
          collection: rec.collection,
          language: rec.language,
          surahIds: [],
          completedCount: 0,
          sizeBytes: 0,
          updatedAt: 0,
        };
        const set = seenSurahs.get(k) ?? new Set<number>();
        if (rec.surah >= 1 && rec.surah <= 114) {
          set.add(rec.surah);
        }
        seenSurahs.set(k, set);
        existing.sizeBytes += rec.sizeBytes || 0;
        existing.updatedAt = Math.max(existing.updatedAt, rec.updatedAt || 0);
        map.set(k, existing);
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

// --- Audio Offline Store ---
export const makeAudioKey = (reciter: string, surahId: number, ayahNum: number) =>
  `${reciter}:${surahId}:${ayahNum}`;

export async function getOfflineAudioBlob(
  reciter: string,
  surahId: number,
  ayahNum: number
): Promise<Blob | null> {
  try {
    const key = makeAudioKey(reciter, surahId, ayahNum);
    const rec = await runTx<StoredAudioRecord | undefined>('audio', 'readonly', (s) => s.get(key));
    return rec?.blob ?? null;
  } catch {
    return null;
  }
}

export async function saveOfflineAudioBlob(
  reciter: string,
  surahId: number,
  ayahNum: number,
  blob: Blob
): Promise<void> {
  try {
    const rec: StoredAudioRecord = {
      key: makeAudioKey(reciter, surahId, ayahNum),
      reciter,
      surahId,
      ayahNum,
      blob,
      sizeBytes: blob.size,
      updatedAt: Date.now(),
    };
    await runTx('audio', 'readwrite', (s) => s.put(rec));
  } catch {
    // ignore
  }
}

export async function listOfflineAudioStats(): Promise<
  Array<{ reciter: string; surahId: number; ayahCount: number; sizeBytes: number }>
> {
  try {
    const db = await openOfflineDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('audio', 'readonly');
      const store = tx.objectStore('audio');
      const map = new Map<string, { reciter: string; surahId: number; ayahCount: number; sizeBytes: number }>();
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          resolve(Array.from(map.values()));
          return;
        }
        const val = cursor.value as StoredAudioRecord;
        const groupKey = `${val.reciter}:${val.surahId}`;
        const existing = map.get(groupKey) ?? {
          reciter: val.reciter,
          surahId: val.surahId,
          ayahCount: 0,
          sizeBytes: 0,
        };
        existing.ayahCount += 1;
        existing.sizeBytes += val.sizeBytes || 0;
        map.set(groupKey, existing);
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteOfflineSurahAudio(reciter: string, surahId: number): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('audio', 'readwrite');
      const index = tx.objectStore('audio').index('bySurahReciter');
      const req = index.openCursor(IDBKeyRange.only([reciter, surahId]));
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          resolve();
          return;
        }
        cursor.delete();
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

// --- Knowledge Packs Store (Hadith, Duas, Fiqh, Seerah, Learn) ---
export async function getOfflinePack(id: string): Promise<StoredPackRecord | null> {
  try {
    const res = await runTx<StoredPackRecord | undefined>('packs', 'readonly', (s) => s.get(id));
    return res ?? null;
  } catch {
    return null;
  }
}

export async function saveOfflinePack(record: StoredPackRecord): Promise<void> {
  try {
    await runTx('packs', 'readwrite', (s) => s.put(record));
  } catch {
    // ignore
  }
}

export async function deleteOfflinePack(id: string): Promise<void> {
  try {
    await runTx('packs', 'readwrite', (s) => s.delete(id));
  } catch {
    // ignore
  }
}

export async function listOfflinePacks(): Promise<Omit<StoredPackRecord, 'payload'>[]> {
  try {
    const all = await runTx<StoredPackRecord[]>('packs', 'readonly', (s) => s.getAll());
    return all.map(({ payload: _ignored, ...rest }) => rest);
  } catch {
    return [];
  }
}

// --- Meta KV Store ---
export async function getOfflineMeta<T>(key: string, fallback: T): Promise<T> {
  try {
    const res = await runTx<{ key: string; value: T } | undefined>('meta', 'readonly', (s) => s.get(key));
    return res ? res.value : fallback;
  } catch {
    return fallback;
  }
}

export async function setOfflineMeta<T>(key: string, value: T): Promise<void> {
  try {
    await runTx('meta', 'readwrite', (s) => s.put({ key, value }));
  } catch {
    // ignore
  }
}

export async function clearAllOfflineStores(): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(
        ['surahs', 'audio', 'packs', 'meta', 'translations', 'tafsirs'],
        'readwrite'
      );
      tx.objectStore('surahs').clear();
      tx.objectStore('audio').clear();
      tx.objectStore('packs').clear();
      tx.objectStore('meta').clear();
      tx.objectStore('translations').clear();
      tx.objectStore('tafsirs').clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    for (let i = 1; i <= 114; i += 1) {
      localStorage.removeItem(`alnoor:quran:${i}`);
    }
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('alnoor:tr:v1:') || k.startsWith('alnoor:taf:v1:'))) {
        keysToRemove.push(k);
      }
    }
    for (const k of keysToRemove) {
      localStorage.removeItem(k);
    }
  } catch {
    // ignore
  }
}

export async function getStorageQuota(): Promise<{ usage: number; quota: number }> {
  try {
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      return { usage: est.usage ?? 0, quota: est.quota ?? 0 };
    }
  } catch {
    // ignore
  }
  return { usage: 0, quota: 0 };
}

// --- Created Islamic Cards Asset Store (Persisted independently of Download Cache) ---
export interface StoredCreatedCardAsset {
  id: string; // matches SavedCollectionItem.id
  imageBlob: Blob;
  thumbBlob: Blob;
  mimeType: string;
  width: number;
  height: number;
  aspectRatio: CardAspectRatio;
  cardCategory: CardCategory;
  payload: CardStudioPayload;
  sizeBytes: number;
  createdAt: number;
  updatedAt: number;
}

export async function saveCreatedCardAsset(
  asset: StoredCreatedCardAsset
): Promise<void> {
  if (!(asset.imageBlob instanceof Blob) || asset.imageBlob.size === 0) {
    throw new Error('Cannot save an empty card image');
  }
  const db = await openOfflineDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('createdCardAssets', 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save card image asset'));
    tx.onabort = () => reject(tx.error ?? new Error('Device storage quota reached while saving card'));
    tx.objectStore('createdCardAssets').put(asset);
  });
}

export async function getCreatedCardAsset(
  id: string
): Promise<StoredCreatedCardAsset | null> {
  try {
    const res = await runTx<StoredCreatedCardAsset | undefined>(
      'createdCardAssets',
      'readonly',
      (s) => s.get(id)
    );
    return res ?? null;
  } catch {
    return null;
  }
}

export async function listCreatedCardAssets(): Promise<StoredCreatedCardAsset[]> {
  try {
    const all = await runTx<StoredCreatedCardAsset[]>(
      'createdCardAssets',
      'readonly',
      (s) => s.getAll()
    );
    return Array.isArray(all) ? all : [];
  } catch {
    return [];
  }
}

export async function deleteCreatedCardAsset(id: string): Promise<void> {
  try {
    await runTx('createdCardAssets', 'readwrite', (s) => s.delete(id));
  } catch {
    // ignore cleanup errors
  }
}

export async function deleteCreatedCardAssetsBulk(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction('createdCardAssets', 'readwrite');
      const store = tx.objectStore('createdCardAssets');
      for (const id of ids) {
        store.delete(id);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore cleanup errors
  }
}
