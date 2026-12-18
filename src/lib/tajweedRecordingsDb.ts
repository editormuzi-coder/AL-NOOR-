import type { TajweedAssessmentLevel } from '@/src/data/tajweedAcademyTypes';
import type {
  AudioMetrics,
  PracticeAssessmentResult,
  SelfAssessmentReport,
  TajweedAnalysisResult,
} from './tajweedEngine';

const TAJWEED_DB_NAME = 'alnoor-tajweed-db';
const TAJWEED_DB_VERSION = 2;
const STORE_RECORDINGS = 'recordings';
const STORE_TTS_CACHE = 'ttsCache';
const STORE_ASSESSMENTS = 'assessments';

export type RecordingSourceMode =
  | 'choose-ayat'
  | 'self-test'
  | 'letter-practice'
  | 'lesson-practice';

export interface SavedTajweedRecording {
  id: string;
  title: string;
  surahId: number;
  surahName: string;
  ayahNumber: number;
  verseAr: string;
  verseUr?: string;
  sourceMode: RecordingSourceMode;
  lessonId?: string;
  lessonTitle?: string;
  letterId?: string;
  assessmentLevel?: TajweedAssessmentLevel;
  createdAt: number;
  durationSec: number;
  mimeType: string;
  blob: Blob;
  audioMetrics?: AudioMetrics;
  analysis?: TajweedAnalysisResult;
  previousAnalysis?: TajweedAnalysisResult;
  practiceAssessment?: PracticeAssessmentResult;
  analyzedAt?: number;
}

export interface CachedTtsAudio {
  key: string;
  blob: Blob;
  createdAt: number;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openTajweedDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is unavailable in this browser.'));
  }
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(TAJWEED_DB_NAME, TAJWEED_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_RECORDINGS)) {
        const store = db.createObjectStore(STORE_RECORDINGS, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_TTS_CACHE)) {
        db.createObjectStore(STORE_TTS_CACHE, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_ASSESSMENTS)) {
        const aStore = db.createObjectStore(STORE_ASSESSMENTS, { keyPath: 'id' });
        aStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error('Failed to open Tajweed database.'));
    };
  });
  return dbPromise;
}

export async function listTajweedRecordings(): Promise<SavedTajweedRecording[]> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDINGS, 'readonly');
    const store = tx.objectStore(STORE_RECORDINGS);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = (req.result as SavedTajweedRecording[]) ?? [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => reject(req.error ?? new Error('Unable to load saved recordings.'));
  });
}

export async function saveTajweedRecording(
  record: SavedTajweedRecording
): Promise<SavedTajweedRecording> {
  if (!(record.blob instanceof Blob) || record.blob.size === 0) {
    throw new Error('Cannot save an empty audio recording.');
  }
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to persist recording.'));
    tx.onabort = () => reject(tx.error ?? new Error('Storage quota exceeded or write aborted.'));
    tx.objectStore(STORE_RECORDINGS).put(record);
  });
}

export async function updateTajweedRecordingAnalysis(
  recordingId: string,
  analysis: TajweedAnalysisResult
): Promise<SavedTajweedRecording | null> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
    const store = tx.objectStore(STORE_RECORDINGS);
    const getReq = store.get(recordingId);
    let updated: SavedTajweedRecording | null = null;
    getReq.onsuccess = () => {
      const existing = getReq.result as SavedTajweedRecording | undefined;
      if (!existing) {
        updated = null;
        return;
      }
      updated = {
        ...existing,
        previousAnalysis: existing.analysis ?? existing.previousAnalysis,
        analysis,
        analyzedAt: Date.now(),
      };
      store.put(updated);
    };
    tx.oncomplete = () => resolve(updated);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to update recording analysis.'));
  });
}

export async function updateTajweedPracticeRecordingAssessment(
  recordingId: string,
  practiceAssessment: PracticeAssessmentResult
): Promise<SavedTajweedRecording | null> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
    const store = tx.objectStore(STORE_RECORDINGS);
    const getReq = store.get(recordingId);
    let updated: SavedTajweedRecording | null = null;
    getReq.onsuccess = () => {
      const existing = getReq.result as SavedTajweedRecording | undefined;
      if (!existing) {
        updated = null;
        return;
      }
      updated = {
        ...existing,
        practiceAssessment,
        analyzedAt: Date.now(),
      };
      store.put(updated);
    };
    tx.oncomplete = () => resolve(updated);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to update practice assessment.'));
  });
}

export async function deleteTajweedRecording(recordingId: string): Promise<void> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to delete recording.'));
    tx.objectStore(STORE_RECORDINGS).delete(recordingId);
  });
}

export async function listSelfAssessments(): Promise<SelfAssessmentReport[]> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ASSESSMENTS, 'readonly');
    const req = tx.objectStore(STORE_ASSESSMENTS).getAll();
    req.onsuccess = () => {
      const items = (req.result as SelfAssessmentReport[]) ?? [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => reject(req.error ?? new Error('Unable to load assessment reports.'));
  });
}

export async function saveSelfAssessment(
  report: SelfAssessmentReport
): Promise<SelfAssessmentReport> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ASSESSMENTS, 'readwrite');
    tx.oncomplete = () => resolve(report);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save assessment report.'));
    tx.objectStore(STORE_ASSESSMENTS).put(report);
  });
}

export async function deleteSelfAssessment(reportId: string): Promise<void> {
  const db = await openTajweedDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ASSESSMENTS, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to delete assessment report.'));
    tx.objectStore(STORE_ASSESSMENTS).delete(reportId);
  });
}

export async function getCachedTtsBlob(key: string): Promise<Blob | null> {
  try {
    const db = await openTajweedDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_TTS_CACHE, 'readonly');
      const req = tx.objectStore(STORE_TTS_CACHE).get(key);
      req.onsuccess = () => {
        const hit = req.result as CachedTtsAudio | undefined;
        resolve(hit?.blob instanceof Blob && hit.blob.size > 44 ? hit.blob : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function setCachedTtsBlob(key: string, blob: Blob): Promise<void> {
  if (!(blob instanceof Blob) || blob.size <= 44) return;
  try {
    const db = await openTajweedDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_TTS_CACHE, 'readwrite');
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.objectStore(STORE_TTS_CACHE).put({
        key,
        blob,
        createdAt: Date.now(),
      } satisfies CachedTtsAudio);
    });
  } catch {
    // non-fatal cache error
  }
}
