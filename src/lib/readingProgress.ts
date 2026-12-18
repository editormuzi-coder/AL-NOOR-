import type { SeerahLang } from '@/src/lib/seerahData';

const QURAN_LAST_SEEN_KEY = 'alnoor:last-seen:quran';
const HADITH_LAST_SEEN_KEY = 'alnoor:last-seen:hadith';
const SEERAH_LAST_SEEN_KEY = 'alnoor:last-seen:seerah';

export const READING_PROGRESS_EVENT = 'alnoor:reading-progress';

export type LastSeenMode = 'auto' | 'manual';

export interface ActiveLastSeenResult<T> {
  mode: LastSeenMode;
  active: T | null;
  auto: T | null;
  manual: T | null;
  isManual: boolean;
}

export interface QuranLastSeen {
  surahId: number;
  surahName: string;
  surahArabic: string;
  ayahNum: number;
  scrollY?: number;
  viewportOffset?: number;
  updatedAt: number;
}

export interface QuranLastSeenState {
  mode: LastSeenMode;
  auto: QuranLastSeen | null;
  manual: QuranLastSeen | null;
}

export interface HadithLastSeenEntry {
  bookId: string;
  bookName: string;
  bookNameUr: string;
  chapterId: string;
  chapterName: string;
  hadithNumber: string;
  page?: number;
  scrollY?: number;
  viewportOffset?: number;
  updatedAt: number;
}

export interface HadithBookLastSeenState {
  mode: LastSeenMode;
  auto: HadithLastSeenEntry | null;
  manual: HadithLastSeenEntry | null;
}

export interface HadithLastSeenStore {
  byBook: Record<string, HadithBookLastSeenState>;
}

export interface SeerahLastSeen {
  bookId: string;
  bookTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionIndex?: number;
  paragraphIndex?: number;
  lang: SeerahLang;
  scrollY: number;
  scrollRatio: number;
  viewportOffset?: number;
  updatedAt: number;
}

export interface SeerahLastSeenState {
  mode: LastSeenMode;
  auto: SeerahLastSeen | null;
  manual: SeerahLastSeen | null;
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(READING_PROGRESS_EVENT, { detail: { key } }));
    }
  } catch {
    // Ignore storage quota/restriction failures safely
  }
}

function sanitizeScrollY(val: unknown): number | undefined {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) return undefined;
  return Math.round(val);
}

function sanitizeViewportOffset(val: unknown): number | undefined {
  if (typeof val !== 'number' || !Number.isFinite(val)) return undefined;
  return Math.max(40, Math.min(700, Math.round(val)));
}

function resolveBookActive<T>(state: { mode: LastSeenMode; auto: T | null; manual: T | null }): ActiveLastSeenResult<T> {
  if (state.mode === 'manual' && state.manual) {
    return {
      mode: 'manual',
      active: state.manual,
      auto: state.auto,
      manual: state.manual,
      isManual: true,
    };
  }
  return {
    mode: 'auto',
    active: state.auto ?? state.manual,
    auto: state.auto,
    manual: state.manual,
    isManual: false,
  };
}

// ---------------------------------------------------------------------------
// QURAN LAST SEEN (Dual Mode: Auto + Manual)
// ---------------------------------------------------------------------------
function sanitizeQuranEntry(raw: unknown): QuranLastSeen | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<QuranLastSeen>;
  const surahId = Number(obj.surahId);
  const ayahNum = Number(obj.ayahNum);
  if (
    !Number.isInteger(surahId) ||
    surahId < 1 ||
    surahId > 114 ||
    !Number.isInteger(ayahNum) ||
    ayahNum < 1 ||
    typeof obj.surahName !== 'string' ||
    !obj.surahName.trim()
  ) {
    return null;
  }
  return {
    surahId,
    surahName: obj.surahName.trim(),
    surahArabic: typeof obj.surahArabic === 'string' ? obj.surahArabic.trim() : '',
    ayahNum,
    scrollY: sanitizeScrollY(obj.scrollY),
    viewportOffset: sanitizeViewportOffset(obj.viewportOffset),
    updatedAt:
      typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt)
        ? obj.updatedAt
        : Date.now(),
  };
}

function isSameQuranEntry(a: QuranLastSeen | null, b: QuranLastSeen): boolean {
  if (!a) return false;
  if (a.surahId !== b.surahId || a.ayahNum !== b.ayahNum || a.surahName !== b.surahName) {
    return false;
  }
  const scrollDiff = Math.abs((a.scrollY ?? 0) - (b.scrollY ?? 0));
  const offsetDiff = Math.abs((a.viewportOffset ?? 0) - (b.viewportOffset ?? 0));
  return scrollDiff < 24 && offsetDiff < 16;
}

export function getQuranLastSeenState(): QuranLastSeenState {
  const raw = safeReadJson<unknown>(QURAN_LAST_SEEN_KEY, null);
  if (!raw || typeof raw !== 'object') {
    return { mode: 'auto', auto: null, manual: null };
  }
  const obj = raw as Partial<QuranLastSeenState> & Partial<QuranLastSeen>;
  // Backward-compatible migration from legacy single-entry format
  if ('surahId' in obj && !('auto' in obj) && !('manual' in obj)) {
    const legacy = sanitizeQuranEntry(obj);
    return { mode: 'auto', auto: legacy, manual: null };
  }
  const auto = sanitizeQuranEntry(obj.auto);
  const manual = sanitizeQuranEntry(obj.manual);
  const mode: LastSeenMode = obj.mode === 'manual' && manual ? 'manual' : 'auto';
  return { mode, auto, manual };
}

export function getActiveQuranLastSeen(): ActiveLastSeenResult<QuranLastSeen> {
  const { manual } = getQuranLastSeenState();
  return {
    mode: 'manual',
    active: manual,
    auto: null,
    manual,
    isManual: Boolean(manual),
  };
}

export function getQuranLastSeen(): QuranLastSeen | null {
  return getActiveQuranLastSeen().active;
}

export function saveQuranAutoLastSeen(
  entry: Omit<QuranLastSeen, 'updatedAt'> & { updatedAt?: number }
): QuranLastSeenState {
  const state = getQuranLastSeenState();
  const normalized = sanitizeQuranEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!normalized) return state;
  if (isSameQuranEntry(state.auto, normalized)) {
    return state;
  }
  const next: QuranLastSeenState = {
    mode: state.mode,
    auto: normalized,
    manual: state.manual,
  };
  safeWriteJson(QURAN_LAST_SEEN_KEY, next);
  return next;
}

export function saveQuranManualLastSeen(
  entry: Omit<QuranLastSeen, 'updatedAt'> & { updatedAt?: number }
): QuranLastSeenState {
  const state = getQuranLastSeenState();
  const normalized = sanitizeQuranEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!normalized) return state;
  const next: QuranLastSeenState = {
    mode: 'manual',
    auto: state.auto,
    manual: normalized,
  };
  safeWriteJson(QURAN_LAST_SEEN_KEY, next);
  return next;
}

export function setQuranLastSeenMode(
  mode: LastSeenMode,
  fallbackAutoEntry?: Omit<QuranLastSeen, 'updatedAt'> & { updatedAt?: number }
): QuranLastSeenState {
  const state = getQuranLastSeenState();
  if (mode === 'manual' && !state.manual) {
    return state;
  }
  let nextAuto = state.auto;
  if (mode === 'auto' && fallbackAutoEntry) {
    const cleanFallback = sanitizeQuranEntry({
      ...fallbackAutoEntry,
      updatedAt: fallbackAutoEntry.updatedAt ?? Date.now(),
    });
    if (cleanFallback) {
      nextAuto = cleanFallback;
    }
  }
  const next: QuranLastSeenState = {
    mode,
    auto: nextAuto,
    manual: state.manual,
  };
  safeWriteJson(QURAN_LAST_SEEN_KEY, next);
  return next;
}

// Legacy alias kept safe (respects current mode rules: routes to auto updater)
export function saveQuranLastSeen(
  entry: Omit<QuranLastSeen, 'updatedAt'> & { updatedAt?: number }
): QuranLastSeen | null {
  return saveQuranAutoLastSeen(entry).auto;
}

// ---------------------------------------------------------------------------
// HADITH LAST SEEN (Two-Level: Per-Book Dual Mode + Overall Recent)
// ---------------------------------------------------------------------------
function sanitizeHadithEntry(raw: unknown): HadithLastSeenEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<HadithLastSeenEntry>;
  if (
    typeof obj.bookId !== 'string' ||
    !obj.bookId.trim() ||
    typeof obj.bookName !== 'string' ||
    !obj.bookName.trim() ||
    typeof obj.chapterId !== 'string' ||
    !obj.chapterId.trim() ||
    typeof obj.chapterName !== 'string' ||
    !obj.chapterName.trim() ||
    (typeof obj.hadithNumber !== 'string' && typeof obj.hadithNumber !== 'number')
  ) {
    return null;
  }
  const hadithNumStr = String(obj.hadithNumber).trim();
  if (!hadithNumStr) return null;

  return {
    bookId: obj.bookId.trim(),
    bookName: obj.bookName.trim(),
    bookNameUr: typeof obj.bookNameUr === 'string' ? obj.bookNameUr.trim() : obj.bookName.trim(),
    chapterId: obj.chapterId.trim(),
    chapterName: obj.chapterName.trim(),
    hadithNumber: hadithNumStr,
    page:
      typeof obj.page === 'number' && Number.isInteger(obj.page) && obj.page >= 1
        ? obj.page
        : undefined,
    scrollY: sanitizeScrollY(obj.scrollY),
    viewportOffset: sanitizeViewportOffset(obj.viewportOffset),
    updatedAt:
      typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt)
        ? obj.updatedAt
        : Date.now(),
  };
}

function isSameHadithEntry(a: HadithLastSeenEntry | null, b: HadithLastSeenEntry): boolean {
  if (!a) return false;
  if (
    a.bookId !== b.bookId ||
    a.chapterId !== b.chapterId ||
    a.hadithNumber !== b.hadithNumber ||
    (a.page ?? 1) !== (b.page ?? 1)
  ) {
    return false;
  }
  const scrollDiff = Math.abs((a.scrollY ?? 0) - (b.scrollY ?? 0));
  const offsetDiff = Math.abs((a.viewportOffset ?? 0) - (b.viewportOffset ?? 0));
  return scrollDiff < 24 && offsetDiff < 16;
}

function sanitizeHadithBookState(raw: unknown): HadithBookLastSeenState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<HadithBookLastSeenState> & Partial<HadithLastSeenEntry>;
  if ('bookId' in obj && !('auto' in obj) && !('manual' in obj)) {
    const legacy = sanitizeHadithEntry(obj);
    return legacy ? { mode: 'auto', auto: legacy, manual: null } : null;
  }
  const auto = sanitizeHadithEntry(obj.auto);
  const manual = sanitizeHadithEntry(obj.manual);
  if (!auto && !manual) return null;
  const mode: LastSeenMode = obj.mode === 'manual' && manual ? 'manual' : 'auto';
  return { mode, auto, manual };
}

export function getHadithLastSeenStore(): HadithLastSeenStore {
  const raw = safeReadJson<unknown>(HADITH_LAST_SEEN_KEY, null);
  if (!raw || typeof raw !== 'object') {
    return { byBook: {} };
  }
  const obj = raw as {
    byBook?: Record<string, unknown>;
    overall?: unknown;
  };
  const byBook: Record<string, HadithBookLastSeenState> = {};

  if (obj.byBook && typeof obj.byBook === 'object') {
    for (const [bookId, rawBookState] of Object.entries(obj.byBook)) {
      const cleanState = sanitizeHadithBookState(rawBookState);
      if (cleanState) {
        byBook[bookId] = cleanState;
      }
    }
  }

  // Backward-compatible check if legacy overall existed without matching byBook entry
  const legacyOverall = sanitizeHadithEntry(obj.overall);
  if (legacyOverall && !byBook[legacyOverall.bookId]) {
    byBook[legacyOverall.bookId] = { mode: 'auto', auto: legacyOverall, manual: null };
  }

  return { byBook };
}

export function getActiveHadithBookLastSeen(
  bookId: string
): ActiveLastSeenResult<HadithLastSeenEntry> {
  if (!bookId) {
    return { mode: 'manual', active: null, auto: null, manual: null, isManual: false };
  }
  const bookState = getHadithLastSeenStore().byBook[bookId];
  const manual = bookState?.manual ?? null;
  return {
    mode: 'manual',
    active: manual,
    auto: null,
    manual,
    isManual: Boolean(manual),
  };
}

export function getActiveHadithOverallLastSeen(): ActiveLastSeenResult<HadithLastSeenEntry> {
  const store = getHadithLastSeenStore();
  let bestManual: HadithLastSeenEntry | null = null;

  for (const bookState of Object.values(store.byBook)) {
    const manual = bookState?.manual ?? null;
    if (!manual) continue;
    if (!bestManual || manual.updatedAt > bestManual.updatedAt) {
      bestManual = manual;
    }
  }

  return {
    mode: 'manual',
    active: bestManual,
    auto: null,
    manual: bestManual,
    isManual: Boolean(bestManual),
  };
}

export function getHadithOverallLastSeen(): HadithLastSeenEntry | null {
  return getActiveHadithOverallLastSeen().active;
}

export function getHadithBookLastSeen(bookId: string): HadithLastSeenEntry | null {
  return getActiveHadithBookLastSeen(bookId).active;
}

export function saveHadithAutoLastSeen(
  entry: Omit<HadithLastSeenEntry, 'updatedAt'> & { updatedAt?: number }
): HadithLastSeenStore {
  const store = getHadithLastSeenStore();
  const clean = sanitizeHadithEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!clean) return store;

  const existingBook = store.byBook[clean.bookId] ?? { mode: 'auto', auto: null, manual: null };
  if (isSameHadithEntry(existingBook.auto, clean)) {
    return store;
  }

  const nextStore: HadithLastSeenStore = {
    byBook: {
      ...store.byBook,
      [clean.bookId]: {
        mode: existingBook.mode,
        auto: clean,
        manual: existingBook.manual,
      },
    },
  };
  safeWriteJson(HADITH_LAST_SEEN_KEY, nextStore);
  return nextStore;
}

export function saveHadithManualLastSeen(
  entry: Omit<HadithLastSeenEntry, 'updatedAt'> & { updatedAt?: number }
): HadithLastSeenStore {
  const store = getHadithLastSeenStore();
  const clean = sanitizeHadithEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!clean) return store;

  const existingBook = store.byBook[clean.bookId] ?? { mode: 'auto', auto: null, manual: null };
  const nextStore: HadithLastSeenStore = {
    byBook: {
      ...store.byBook,
      [clean.bookId]: {
        mode: 'manual',
        auto: existingBook.auto,
        manual: clean,
      },
    },
  };
  safeWriteJson(HADITH_LAST_SEEN_KEY, nextStore);
  return nextStore;
}

export function setHadithBookLastSeenMode(
  bookId: string,
  mode: LastSeenMode,
  fallbackAutoEntry?: Omit<HadithLastSeenEntry, 'updatedAt'> & { updatedAt?: number }
): HadithLastSeenStore {
  const store = getHadithLastSeenStore();
  const existingBook = store.byBook[bookId];
  if (!existingBook && !fallbackAutoEntry) return store;
  if (mode === 'manual' && !existingBook?.manual) return store;

  let nextAuto = existingBook?.auto ?? null;
  if (mode === 'auto' && fallbackAutoEntry) {
    const cleanFallback = sanitizeHadithEntry({
      ...fallbackAutoEntry,
      updatedAt: fallbackAutoEntry.updatedAt ?? Date.now(),
    });
    if (cleanFallback) {
      nextAuto = cleanFallback;
    }
  } else if (mode === 'auto' && nextAuto) {
    // Bump auto timestamp so this book also reflects the user's explicit switch as most recent
    nextAuto = { ...nextAuto, updatedAt: Date.now() };
  }

  const nextStore: HadithLastSeenStore = {
    byBook: {
      ...store.byBook,
      [bookId]: {
        mode,
        auto: nextAuto,
        manual: existingBook?.manual ?? null,
      },
    },
  };
  safeWriteJson(HADITH_LAST_SEEN_KEY, nextStore);
  return nextStore;
}

export function saveHadithLastSeen(
  entry: Omit<HadithLastSeenEntry, 'updatedAt'> & { updatedAt?: number }
): HadithLastSeenStore {
  return saveHadithAutoLastSeen(entry);
}

// ---------------------------------------------------------------------------
// SEERAH LAST SEEN (Dual Mode: Auto + Manual)
// ---------------------------------------------------------------------------
function sanitizeSeerahEntry(raw: unknown): SeerahLastSeen | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<SeerahLastSeen>;
  const chapterNumber = Number(obj.chapterNumber);
  if (
    typeof obj.bookId !== 'string' ||
    !obj.bookId.trim() ||
    typeof obj.bookTitle !== 'string' ||
    !obj.bookTitle.trim() ||
    typeof obj.chapterTitle !== 'string' ||
    !obj.chapterTitle.trim() ||
    !Number.isInteger(chapterNumber) ||
    chapterNumber < 1
  ) {
    return null;
  }
  const lang: SeerahLang =
    obj.lang === 'en' || obj.lang === 'roman' || obj.lang === 'ur' ? obj.lang : 'ur';
  const scrollY =
    typeof obj.scrollY === 'number' && Number.isFinite(obj.scrollY)
      ? Math.max(0, Math.round(obj.scrollY))
      : 0;
  const scrollRatio =
    typeof obj.scrollRatio === 'number' && Number.isFinite(obj.scrollRatio)
      ? Math.max(0, Math.min(1, obj.scrollRatio))
      : 0;
  const sectionIndex =
    typeof obj.sectionIndex === 'number' && Number.isInteger(obj.sectionIndex) && obj.sectionIndex >= 0
      ? obj.sectionIndex
      : undefined;
  const paragraphIndex =
    typeof obj.paragraphIndex === 'number' && Number.isInteger(obj.paragraphIndex) && obj.paragraphIndex >= 0
      ? obj.paragraphIndex
      : undefined;

  return {
    bookId: obj.bookId.trim(),
    bookTitle: obj.bookTitle.trim(),
    chapterNumber,
    chapterTitle: obj.chapterTitle.trim(),
    sectionIndex,
    paragraphIndex,
    lang,
    scrollY,
    scrollRatio,
    viewportOffset: sanitizeViewportOffset(obj.viewportOffset),
    updatedAt:
      typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt)
        ? obj.updatedAt
        : Date.now(),
  };
}

function isSameSeerahEntry(a: SeerahLastSeen | null, b: SeerahLastSeen): boolean {
  if (!a) return false;
  return (
    a.bookId === b.bookId &&
    a.chapterNumber === b.chapterNumber &&
    a.lang === b.lang &&
    a.sectionIndex === b.sectionIndex &&
    a.paragraphIndex === b.paragraphIndex &&
    Math.abs(a.scrollY - b.scrollY) < 24 &&
    Math.abs(a.scrollRatio - b.scrollRatio) < 0.02
  );
}

export function getSeerahLastSeenState(): SeerahLastSeenState {
  const raw = safeReadJson<unknown>(SEERAH_LAST_SEEN_KEY, null);
  if (!raw || typeof raw !== 'object') {
    return { mode: 'auto', auto: null, manual: null };
  }
  const obj = raw as Partial<SeerahLastSeenState> & Partial<SeerahLastSeen>;
  if ('bookId' in obj && !('auto' in obj) && !('manual' in obj)) {
    const legacy = sanitizeSeerahEntry(obj);
    return { mode: 'auto', auto: legacy, manual: null };
  }
  const auto = sanitizeSeerahEntry(obj.auto);
  const manual = sanitizeSeerahEntry(obj.manual);
  const mode: LastSeenMode = obj.mode === 'manual' && manual ? 'manual' : 'auto';
  return { mode, auto, manual };
}

export function getActiveSeerahLastSeen(): ActiveLastSeenResult<SeerahLastSeen> {
  return resolveBookActive(getSeerahLastSeenState());
}

export function getSeerahLastSeen(): SeerahLastSeen | null {
  return getActiveSeerahLastSeen().active;
}

export function saveSeerahAutoLastSeen(
  entry: Omit<SeerahLastSeen, 'updatedAt'> & { updatedAt?: number }
): SeerahLastSeenState {
  const state = getSeerahLastSeenState();
  const clean = sanitizeSeerahEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!clean) return state;
  if (isSameSeerahEntry(state.auto, clean)) {
    return state;
  }
  const next: SeerahLastSeenState = {
    mode: state.mode,
    auto: clean,
    manual: state.manual,
  };
  safeWriteJson(SEERAH_LAST_SEEN_KEY, next);
  return next;
}

export function saveSeerahManualLastSeen(
  entry: Omit<SeerahLastSeen, 'updatedAt'> & { updatedAt?: number }
): SeerahLastSeenState {
  const state = getSeerahLastSeenState();
  const clean = sanitizeSeerahEntry({
    ...entry,
    updatedAt: entry.updatedAt ?? Date.now(),
  });
  if (!clean) return state;
  const next: SeerahLastSeenState = {
    mode: 'manual',
    auto: state.auto,
    manual: clean,
  };
  safeWriteJson(SEERAH_LAST_SEEN_KEY, next);
  return next;
}

export function setSeerahLastSeenMode(
  mode: LastSeenMode,
  fallbackAutoEntry?: Omit<SeerahLastSeen, 'updatedAt'> & { updatedAt?: number }
): SeerahLastSeenState {
  const state = getSeerahLastSeenState();
  if (mode === 'manual' && !state.manual) {
    return state;
  }
  let nextAuto = state.auto;
  if (mode === 'auto' && fallbackAutoEntry) {
    const cleanFallback = sanitizeSeerahEntry({
      ...fallbackAutoEntry,
      updatedAt: fallbackAutoEntry.updatedAt ?? Date.now(),
    });
    if (cleanFallback) {
      nextAuto = cleanFallback;
    }
  }
  const next: SeerahLastSeenState = {
    mode,
    auto: nextAuto,
    manual: state.manual,
  };
  safeWriteJson(SEERAH_LAST_SEEN_KEY, next);
  return next;
}

export function saveSeerahLastSeen(
  entry: Omit<SeerahLastSeen, 'updatedAt'> & { updatedAt?: number }
): SeerahLastSeen | null {
  return saveSeerahAutoLastSeen(entry).auto;
}

export function clearAllReadingProgressForTests(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(QURAN_LAST_SEEN_KEY);
    localStorage.removeItem(HADITH_LAST_SEEN_KEY);
    localStorage.removeItem(SEERAH_LAST_SEEN_KEY);
  } catch {
    // ignore
  }
}
