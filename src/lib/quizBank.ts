import { assetUrl } from './runtime';

export type QuizDifficulty = 'easy' | 'medium';
export type QuizDifficultyChoice = 'easy' | 'medium' | 'mixed';

export type QuizCategoryId =
  | 'all'
  | 'quran'
  | 'hadith'
  | 'seerah'
  | 'history'
  | 'beliefs'
  | 'worship'
  | 'islamic_gk'
  | 'personalities'
  | 'months_events'
  | 'general_islamic';

export interface QuizCategoryMeta {
  id: Exclude<QuizCategoryId, 'all'>;
  label: string;
  labelUr: string;
  icon: string;
}

export const QUIZ_CATEGORIES: QuizCategoryMeta[] = [
  {
    id: 'quran',
    label: 'Quran Knowledge',
    labelUr: 'علومِ قرآن',
    icon: 'ri-book-open-line',
  },
  {
    id: 'hadith',
    label: 'Hadith Knowledge',
    labelUr: 'علومِ حدیث',
    icon: 'ri-quill-pen-line',
  },
  {
    id: 'seerah',
    label: 'Seerah of Prophet Muhammad ﷺ',
    labelUr: 'سیرت النبی ﷺ',
    icon: 'ri-community-line',
  },
  {
    id: 'history',
    label: 'Islamic History',
    labelUr: 'اسلامی تاریخ',
    icon: 'ri-ancient-gate-line',
  },
  {
    id: 'beliefs',
    label: 'Islamic Beliefs',
    labelUr: 'عقائدِ اسلام',
    icon: 'ri-shield-star-line',
  },
  {
    id: 'worship',
    label: 'Salah and Worship',
    labelUr: 'نماز اور عبادات',
    icon: 'ri-hand-heart-line',
  },
  {
    id: 'islamic_gk',
    label: 'Islamic General Knowledge',
    labelUr: 'اسلامی معلوماتِ عامہ',
    icon: 'ri-compass-3-line',
  },
  {
    id: 'personalities',
    label: 'Islamic Personalities',
    labelUr: 'اسلامی شخصیات',
    icon: 'ri-user-star-line',
  },
  {
    id: 'months_events',
    label: 'Islamic Months and Events',
    labelUr: 'اسلامی مہینے اور واقعات',
    icon: 'ri-calendar-event-line',
  },
  {
    id: 'general_islamic',
    label: 'General Islamic Knowledge',
    labelUr: 'عمومی دینی معلومات',
    icon: 'ri-lightbulb-flash-line',
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  category: Exclude<QuizCategoryId, 'all'>;
  difficulty: QuizDifficulty;
  explanation: string;
  reference: string;
}

export interface QuizPackManifest {
  version: number;
  totalQuestions: number;
  packs: Array<{
    id: string;
    url: string;
    count: number;
  }>;
}

export interface QuizAttemptAnswerReview {
  questionId: string;
  question: string;
  options: [string, string, string, string];
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  category: Exclude<QuizCategoryId, 'all'>;
  difficulty: QuizDifficulty;
  explanation: string;
  reference: string;
}

export interface QuizAttemptRecord {
  id: string;
  createdAt: string;
  completedAt: string;
  category: QuizCategoryId;
  difficulty: QuizDifficultyChoice;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  percentage: number;
  elapsedSeconds: number;
  ratingLabel: string;
  ratingLabelUr: string;
  categoryBreakdown: Record<
    string,
    { total: number; correct: number }
  >;
  reviews: QuizAttemptAnswerReview[];
}

export type QuizQuestionLanguage = 'en' | 'roman' | 'ur';
export const QUIZ_SESSION_SIZE = 15;
export const QUIZ_HISTORY_KEY = 'alnoor:quiz-history-v1';
export const QUIZ_RECENT_IDS_KEY = 'alnoor:quiz-recent-ids-v1';
export const QUIZ_QUESTION_LANG_KEY = 'alnoor:quiz-question-lang-v1';

export interface QuizTranslationEntry {
  r: string;
  u: string;
}

export interface QuizTranslationPack {
  version: number;
  questions: Record<string, QuizTranslationEntry>;
  options: Record<string, QuizTranslationEntry>;
}

let memoryCache: {
  questions: QuizQuestion[];
  manifest: QuizPackManifest;
} | null = null;

let translationCache: QuizTranslationPack | null = null;

async function loadQuizTranslationPack(): Promise<QuizTranslationPack | null> {
  if (translationCache) return translationCache;
  try {
    const res = await fetch(assetUrl('/data/quiz/questions.lang.v1.json'));
    if (!res.ok) return null;
    const parsed = (await res.json()) as QuizTranslationPack;
    if (parsed && parsed.questions && parsed.options) {
      translationCache = parsed;
      return translationCache;
    }
    return null;
  } catch {
    return null;
  }
}

export async function loadQuizQuestionBank(): Promise<{
  questions: QuizQuestion[];
  manifest: QuizPackManifest;
}> {
  if (memoryCache) {
    if (!translationCache) {
      await loadQuizTranslationPack();
    }
    return memoryCache;
  }

  const manifestRes = await fetch(assetUrl('/data/quiz/manifest.json'));
  if (!manifestRes.ok) {
    throw new Error('Failed to load quiz manifest.');
  }
  const manifest = (await manifestRes.json()) as QuizPackManifest;

  const [packArrays] = await Promise.all([
    Promise.all(
      manifest.packs.map(async (pack) => {
        const res = await fetch(assetUrl(pack.url));
        if (!res.ok) {
          throw new Error(`Failed to load quiz pack ${pack.id}.`);
        }
        return (await res.json()) as QuizQuestion[];
      })
    ),
    loadQuizTranslationPack(),
  ]);

  // Deduplicate defensively across packs
  const seenIds = new Set<string>();
  const seenQuestions = new Set<string>();
  const merged: QuizQuestion[] = [];

  for (const list of packArrays) {
    for (const q of list) {
      const normStem = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
      if (seenIds.has(q.id) || seenQuestions.has(normStem)) continue;
      if (!Array.isArray(q.options) || q.options.length !== 4) continue;
      if (q.correctIndex < 0 || q.correctIndex > 3) continue;
      seenIds.add(q.id);
      seenQuestions.add(normStem);
      merged.push(q);
    }
  }

  memoryCache = { questions: merged, manifest };
  return memoryCache;
}

export function getLocalizedQuizContent(
  input: {
    id: string;
    question: string;
    options: [string, string, string, string];
  },
  questionLang: QuizQuestionLanguage
): {
  question: string;
  options: [string, string, string, string];
  dir: 'ltr' | 'rtl';
  isUrdu: boolean;
} {
  if (questionLang === 'en' || !translationCache) {
    return {
      question: input.question,
      options: input.options,
      dir: 'ltr',
      isUrdu: false,
    };
  }
  const field = questionLang === 'ur' ? 'u' : 'r';
  const qEntry = translationCache.questions[input.id];
  const localizedQuestion =
    qEntry && typeof qEntry[field] === 'string' && qEntry[field].trim()
      ? qEntry[field]
      : input.question;
  const localizedOptions = input.options.map((opt) => {
    const oEntry = translationCache?.options[opt];
    return oEntry && typeof oEntry[field] === 'string' && oEntry[field].trim()
      ? oEntry[field]
      : opt;
  }) as [string, string, string, string];

  return {
    question: localizedQuestion,
    options: localizedOptions,
    dir: questionLang === 'ur' ? 'rtl' : 'ltr',
    isUrdu: questionLang === 'ur',
  };
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Selects exactly 15 unique random questions for the requested category & difficulty,
 * prioritizing unseen questions before repeating recently seen ones.
 * When `category === 'all'`, balances questions smoothly across categories.
 */
export function buildQuizSessionQuestions(
  allQuestions: QuizQuestion[],
  category: QuizCategoryId,
  difficulty: QuizDifficultyChoice,
  recentQuestionIds: string[],
  count = QUIZ_SESSION_SIZE
): QuizQuestion[] {
  let pool = allQuestions.filter((q) => {
    const catOk = category === 'all' || q.category === category;
    const diffOk = difficulty === 'mixed' || q.difficulty === difficulty;
    return catOk && diffOk;
  });

  if (pool.length < count && difficulty !== 'mixed') {
    // Safety fallback if a tiny filter ever had fewer than 15 items
    const expanded = allQuestions.filter((q) => category === 'all' || q.category === category);
    pool = expanded.length >= count ? expanded : allQuestions;
  }

  const recentSet = new Set(recentQuestionIds);
  const freshPool = pool.filter((q) => !recentSet.has(q.id));
  const fallbackPool = pool.filter((q) => recentSet.has(q.id));

  let selected: QuizQuestion[] = [];

  if (category === 'all') {
    // Balanced round-robin pick across categories from freshPool first
    const byCat = new Map<string, QuizQuestion[]>();
    for (const q of shuffleArray(freshPool)) {
      const list = byCat.get(q.category) ?? [];
      list.push(q);
      byCat.set(q.category, list);
    }
    const catKeys = shuffleArray(Array.from(byCat.keys()));
    let safety = 0;
    while (selected.length < count && safety < 50) {
      let progressed = false;
      for (const k of catKeys) {
        if (selected.length >= count) break;
        const list = byCat.get(k);
        if (list && list.length > 0) {
          selected.push(list.pop()!);
          progressed = true;
        }
      }
      if (!progressed) break;
      safety += 1;
    }
    if (selected.length < count) {
      const pickedIds = new Set(selected.map((s) => s.id));
      for (const q of shuffleArray(fallbackPool)) {
        if (selected.length >= count) break;
        if (!pickedIds.has(q.id)) {
          selected.push(q);
          pickedIds.add(q.id);
        }
      }
    }
  } else {
    const shuffledFresh = shuffleArray(freshPool);
    selected = shuffledFresh.slice(0, count);
    if (selected.length < count) {
      const pickedIds = new Set(selected.map((s) => s.id));
      for (const q of shuffleArray(fallbackPool)) {
        if (selected.length >= count) break;
        if (!pickedIds.has(q.id)) {
          selected.push(q);
          pickedIds.add(q.id);
        }
      }
    }
  }

  return shuffleArray(selected).slice(0, count);
}

export function getQuizRating(percentage: number): { en: string; ur: string } {
  if (percentage >= 90) return { en: 'Outstanding', ur: 'ممتاز / شاندار' };
  if (percentage >= 75) return { en: 'Very Good', ur: 'بہت عمدہ' };
  if (percentage >= 60) return { en: 'Good', ur: 'اچھا' };
  if (percentage >= 40) return { en: 'Keep Learning', ur: 'مزید محنت جاری رکھیں' };
  return { en: 'Review & Retry', ur: 'دوبارہ مشق کریں' };
}

export function getQuizCategoryMeta(id: string): QuizCategoryMeta | undefined {
  return QUIZ_CATEGORIES.find((c) => c.id === id);
}
