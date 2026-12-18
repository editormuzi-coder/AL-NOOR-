import {
  ALL_TAJWEED_LESSONS,
  ALL_TAJWEED_MODULES,
  ARABIC_ALPHABET,
  findTajweedLesson,
  getModulesByLevel,
  normalizeToThreeLevelId,
  TAJWEED_LEVELS,
} from '@/src/data/tajweedAcademy';
import type {
  TajweedAssessmentLevel,
  TajweedLearningLanguage,
} from '@/src/data/tajweedAcademyTypes';
import type { PracticeAssessmentStatus } from './tajweedEngine';

export {
  deleteSelfAssessment,
  deleteTajweedRecording,
  getCachedTtsBlob,
  listSelfAssessments,
  listTajweedRecordings,
  saveSelfAssessment,
  saveTajweedRecording,
  setCachedTtsBlob,
  updateTajweedPracticeRecordingAssessment,
  updateTajweedRecordingAnalysis,
  type CachedTtsAudio,
  type RecordingSourceMode,
  type SavedTajweedRecording,
} from './tajweedRecordingsDb';

const PROGRESS_STORAGE_KEY = 'alnoor:tajweed:academy-progress:v1';

export interface QuizScoreRecord {
  score: number;
  total: number;
  percent: number;
  completedAt: number;
}

export interface QuizAttemptRecord {
  id: string;
  quizKey: string;
  title: string;
  sourceLessonId?: string;
  score: number;
  total: number;
  percent: number;
  completedAt: number;
}

export interface LetterMasteryRecord {
  letterId: string;
  practicedCount: number;
  mastered: boolean;
  lastStatus?: PracticeAssessmentStatus;
  needsTeacherReview?: boolean;
  lastRecordingId?: string;
  updatedAt: number;
}

export interface TajweedAcademyProgress {
  learningLanguage?: TajweedLearningLanguage | null;
  lastLevelId?: 'beginner' | 'intermediate' | 'advanced';
  completedLessonIds: string[];
  completedExerciseIds: string[];
  bookmarkedLessonIds: string[];
  revisionLessonIds: string[];
  recentLessonIds: string[];
  lastLessonId: string;
  lastLessonStep: number;
  lastCompletedLessonId?: string;
  lastAssessmentLevel?: TajweedAssessmentLevel;
  letterProgress: Record<string, LetterMasteryRecord>;
  quizResults: Record<string, QuizScoreRecord>;
  quizAttemptHistory: QuizAttemptRecord[];
  finalExamResult?: QuizScoreRecord;
  updatedAt: number;
}

const DEFAULT_PROGRESS: TajweedAcademyProgress = {
  learningLanguage: null,
  lastLevelId: 'beginner',
  completedLessonIds: [],
  completedExerciseIds: [],
  bookmarkedLessonIds: [],
  revisionLessonIds: [],
  recentLessonIds: [],
  lastLessonId: ALL_TAJWEED_LESSONS[0]?.id ?? 'fnd-let-1',
  lastLessonStep: 0,
  lastCompletedLessonId: undefined,
  lastAssessmentLevel: 'beginner',
  letterProgress: {},
  quizResults: {},
  quizAttemptHistory: [],
  updatedAt: Date.now(),
};

// ---------------------------------------------------------------------------
// Tajweed Academy Progress, Letter Mastery & Non-Overwriting Attempt History
// ---------------------------------------------------------------------------
export function getTajweedProgress(): TajweedAcademyProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<TajweedAcademyProgress>;
    const validLang: TajweedLearningLanguage | null =
      parsed.learningLanguage === 'ur' ||
      parsed.learningLanguage === 'en' ||
      parsed.learningLanguage === 'ar'
        ? parsed.learningLanguage
        : null;
    const validLevel: 'beginner' | 'intermediate' | 'advanced' =
      parsed.lastLevelId === 'intermediate' || parsed.lastLevelId === 'advanced'
        ? parsed.lastLevelId
        : 'beginner';
    const validAssessLevel: TajweedAssessmentLevel =
      parsed.lastAssessmentLevel === 'intermediate' || parsed.lastAssessmentLevel === 'advanced'
        ? parsed.lastAssessmentLevel
        : 'beginner';

    const resolvedLastLessonId =
      typeof parsed.lastLessonId === 'string' && findTajweedLesson(parsed.lastLessonId)
        ? parsed.lastLessonId
        : DEFAULT_PROGRESS.lastLessonId;

    return {
      learningLanguage: validLang,
      lastLevelId: validLevel,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      completedExerciseIds: Array.isArray(parsed.completedExerciseIds)
        ? parsed.completedExerciseIds
        : [],
      bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds)
        ? parsed.bookmarkedLessonIds
        : [],
      revisionLessonIds: Array.isArray(parsed.revisionLessonIds)
        ? parsed.revisionLessonIds
        : [],
      recentLessonIds: Array.isArray(parsed.recentLessonIds) ? parsed.recentLessonIds : [],
      lastLessonId: resolvedLastLessonId,
      lastLessonStep:
        typeof parsed.lastLessonStep === 'number' && parsed.lastLessonStep >= 0
          ? parsed.lastLessonStep
          : 0,
      lastCompletedLessonId:
        typeof parsed.lastCompletedLessonId === 'string'
          ? parsed.lastCompletedLessonId
          : Array.isArray(parsed.completedLessonIds) && parsed.completedLessonIds.length > 0
            ? parsed.completedLessonIds[parsed.completedLessonIds.length - 1]
            : undefined,
      lastAssessmentLevel: validAssessLevel,
      letterProgress:
        parsed.letterProgress && typeof parsed.letterProgress === 'object'
          ? parsed.letterProgress
          : {},
      quizResults:
        parsed.quizResults && typeof parsed.quizResults === 'object'
          ? parsed.quizResults
          : {},
      quizAttemptHistory: Array.isArray(parsed.quizAttemptHistory)
        ? parsed.quizAttemptHistory
        : [],
      finalExamResult: parsed.finalExamResult,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveTajweedProgress(progress: TajweedAcademyProgress): TajweedAcademyProgress {
  const next = { ...progress, updatedAt: Date.now() };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function setTajweedLearningLanguage(
  current: TajweedAcademyProgress,
  language: TajweedLearningLanguage
): TajweedAcademyProgress {
  return saveTajweedProgress({
    ...current,
    learningLanguage: language,
  });
}

export function setLastAssessmentLevel(
  current: TajweedAcademyProgress,
  level: TajweedAssessmentLevel
): TajweedAcademyProgress {
  return saveTajweedProgress({
    ...current,
    lastAssessmentLevel: level,
  });
}

export function markExerciseCompleted(
  current: TajweedAcademyProgress,
  exerciseItemId: string
): TajweedAcademyProgress {
  if (current.completedExerciseIds.includes(exerciseItemId)) return current;
  return saveTajweedProgress({
    ...current,
    completedExerciseIds: [...current.completedExerciseIds, exerciseItemId],
  });
}

export function markLessonCompleted(
  current: TajweedAcademyProgress,
  lessonId: string,
  completed = true
): TajweedAcademyProgress {
  const set = new Set(current.completedLessonIds);
  if (completed) {
    set.add(lessonId);
  } else {
    set.delete(lessonId);
  }
  const arr = Array.from(set);
  return saveTajweedProgress({
    ...current,
    completedLessonIds: arr,
    lastCompletedLessonId: completed
      ? lessonId
      : arr.length > 0
        ? arr[arr.length - 1]
        : undefined,
  });
}

export function saveLetterPracticeProgress(
  current: TajweedAcademyProgress,
  letterId: string,
  update: {
    mastered?: boolean;
    status?: PracticeAssessmentStatus;
    needsTeacherReview?: boolean;
    recordingId?: string;
    incrementPractice?: boolean;
  }
): TajweedAcademyProgress {
  const existing = current.letterProgress[letterId] ?? {
    letterId,
    practicedCount: 0,
    mastered: false,
    updatedAt: Date.now(),
  };
  const nextRecord: LetterMasteryRecord = {
    letterId,
    practicedCount: existing.practicedCount + (update.incrementPractice ? 1 : 0),
    mastered:
      typeof update.mastered === 'boolean'
        ? update.mastered
        : update.status === 'correct'
          ? true
          : existing.mastered,
    lastStatus: update.status ?? existing.lastStatus,
    needsTeacherReview:
      typeof update.needsTeacherReview === 'boolean'
        ? update.needsTeacherReview
        : existing.needsTeacherReview,
    lastRecordingId: update.recordingId ?? existing.lastRecordingId,
    updatedAt: Date.now(),
  };

  return saveTajweedProgress({
    ...current,
    letterProgress: {
      ...current.letterProgress,
      [letterId]: nextRecord,
    },
  });
}

export function toggleLessonBookmark(
  current: TajweedAcademyProgress,
  lessonId: string
): TajweedAcademyProgress {
  const set = new Set(current.bookmarkedLessonIds);
  if (set.has(lessonId)) {
    set.delete(lessonId);
  } else {
    set.add(lessonId);
  }
  return saveTajweedProgress({
    ...current,
    bookmarkedLessonIds: Array.from(set),
  });
}

export function toggleRevisionTopic(
  current: TajweedAcademyProgress,
  lessonId: string,
  forceAdd?: boolean
): TajweedAcademyProgress {
  const set = new Set(current.revisionLessonIds);
  if (forceAdd === true) {
    set.add(lessonId);
  } else if (forceAdd === false) {
    set.delete(lessonId);
  } else if (set.has(lessonId)) {
    set.delete(lessonId);
  } else {
    set.add(lessonId);
  }
  return saveTajweedProgress({
    ...current,
    revisionLessonIds: Array.from(set),
  });
}

export function recordLessonVisit(
  current: TajweedAcademyProgress,
  lessonId: string,
  step = 0
): TajweedAcademyProgress {
  const found = findTajweedLesson(lessonId);
  const resolvedLevel = found ? normalizeToThreeLevelId(found.module.levelId) : current.lastLevelId;
  const recent = [lessonId, ...current.recentLessonIds.filter((id) => id !== lessonId)].slice(0, 8);
  const preserveStep = current.lastLessonId === lessonId ? current.lastLessonStep : step;
  return saveTajweedProgress({
    ...current,
    lastLessonId: lessonId,
    lastLessonStep: preserveStep,
    lastLevelId: resolvedLevel ?? 'beginner',
    recentLessonIds: recent,
  });
}

export function saveLastLessonStep(
  current: TajweedAcademyProgress,
  lessonId: string,
  step: number
): TajweedAcademyProgress {
  return saveTajweedProgress({
    ...current,
    lastLessonId: lessonId,
    lastLessonStep: Math.max(0, step),
  });
}

/**
 * Saves quiz result AND appends a distinct historical attempt record
 * so previous test/practice attempts are NEVER overwritten.
 */
export function saveQuizResult(
  current: TajweedAcademyProgress,
  quizKey: string,
  score: number,
  total: number,
  sourceLessonId?: string,
  quizTitle?: string
): TajweedAcademyProgress {
  const now = Date.now();
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const revSet = new Set(current.revisionLessonIds);
  if (sourceLessonId) {
    if (percent < 70) {
      revSet.add(sourceLessonId);
    } else {
      revSet.delete(sourceLessonId);
    }
  }

  const resolvedTitle =
    quizTitle ||
    (sourceLessonId
      ? findTajweedLesson(sourceLessonId)?.lesson.title || quizKey
      : quizKey);

  const attemptRecord: QuizAttemptRecord = {
    id: `attempt-${now}-${Math.random().toString(36).slice(2, 6)}`,
    quizKey,
    title: resolvedTitle,
    sourceLessonId,
    score,
    total,
    percent,
    completedAt: now,
  };

  const next: TajweedAcademyProgress = {
    ...current,
    revisionLessonIds: Array.from(revSet),
    quizResults: {
      ...current.quizResults,
      [quizKey]: {
        score,
        total,
        percent,
        completedAt: now,
      },
    },
    quizAttemptHistory: [attemptRecord, ...current.quizAttemptHistory].slice(0, 250),
  };

  if (quizKey === 'final-exam') {
    next.finalExamResult = {
      score,
      total,
      percent,
      completedAt: now,
    };
  }
  return saveTajweedProgress(next);
}

export interface TajweedAcademyStats {
  totalModules: number;
  completedModules: number;
  totalLessons: number;
  completedLessons: number;
  completedExercises: number;
  lettersMasteredCount: number;
  totalLetters: number;
  overallPercent: number;
  currentLevelId: 'beginner' | 'intermediate' | 'advanced';
  continueLessonId: string;
  lastLessonStep: number;
  lastCompletedLessonId?: string;
  revisionCount: number;
  bookmarkCount: number;
  totalQuizAttempts: number;
  averageQuizPercent: number | null;
}

export function computeAcademyStats(progress: TajweedAcademyProgress): TajweedAcademyStats {
  const completedSet = new Set(progress.completedLessonIds);
  const totalLessons = ALL_TAJWEED_LESSONS.length;
  const completedLessons = ALL_TAJWEED_LESSONS.filter((l) => completedSet.has(l.id)).length;
  const completedModules = ALL_TAJWEED_MODULES.filter(
    (m) => m.lessons.length > 0 && m.lessons.every((l) => completedSet.has(l.id))
  ).length;

  const totalLetters = ARABIC_ALPHABET.length;
  const lettersMasteredCount = ARABIC_ALPHABET.filter(
    (l) => progress.letterProgress[l.id]?.mastered
  ).length;

  const overallPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  let currentLevelId: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  for (const level of TAJWEED_LEVELS) {
    const levelModules = getModulesByLevel(level.id);
    const allLevelDone =
      levelModules.length > 0 &&
      levelModules.every((m) => m.lessons.every((l) => completedSet.has(l.id)));
    currentLevelId = normalizeToThreeLevelId(level.id);
    if (!allLevelDone) {
      break;
    }
  }

  const nextUnread = ALL_TAJWEED_LESSONS.find((l) => !completedSet.has(l.id));
  const continueLessonId =
    progress.lastLessonId || nextUnread?.id || ALL_TAJWEED_LESSONS[0]?.id || 'fnd-let-1';

  const quizEntries = Object.values(progress.quizResults);
  const averageQuizPercent =
    quizEntries.length > 0
      ? Math.round(quizEntries.reduce((sum, q) => sum + q.percent, 0) / quizEntries.length)
      : null;

  return {
    totalModules: ALL_TAJWEED_MODULES.length,
    completedModules,
    totalLessons,
    completedLessons,
    completedExercises: progress.completedExerciseIds.length,
    lettersMasteredCount,
    totalLetters,
    overallPercent,
    currentLevelId,
    continueLessonId,
    lastLessonStep: progress.lastLessonStep ?? 0,
    lastCompletedLessonId: progress.lastCompletedLessonId,
    revisionCount: progress.revisionLessonIds.length,
    bookmarkCount: progress.bookmarkedLessonIds.length,
    totalQuizAttempts: progress.quizAttemptHistory.length,
    averageQuizPercent,
  };
}
