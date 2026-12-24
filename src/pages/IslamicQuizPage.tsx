import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  buildQuizSessionQuestions,
  getLocalizedQuizContent,
  getQuizCategoryMeta,
  getQuizRating,
  loadQuizQuestionBank,
  QUIZ_CATEGORIES,
  QUIZ_HISTORY_KEY,
  QUIZ_QUESTION_LANG_KEY,
  QUIZ_RECENT_IDS_KEY,
  QUIZ_SESSION_SIZE,
  type QuizAttemptAnswerReview,
  type QuizAttemptRecord,
  type QuizCategoryId,
  type QuizDifficultyChoice,
  type QuizQuestion,
  type QuizQuestionLanguage,
} from '@/src/lib/quizBank';
import { useStoredState } from '@/src/lib/storage';

type QuizScreen = 'home' | 'session' | 'results' | 'history' | 'dashboard';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function IslamicQuizPage() {
  const { lang, dir, showToast } = useApp();

  // Bank loading state
  const [bank, setBank] = useState<QuizQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [bankError, setBankError] = useState<string | null>(null);

  // Persistent history & non-repeat memory
  const [history, setHistory] = useStoredState<QuizAttemptRecord[]>(QUIZ_HISTORY_KEY, []);
  const [recentIds, setRecentIds] = useStoredState<string[]>(QUIZ_RECENT_IDS_KEY, []);

  // Navigation & config
  const [screen, setScreen] = useState<QuizScreen>('home');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategoryId>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficultyChoice>('easy');
  const [questionLang, setQuestionLang] = useStoredState<QuizQuestionLanguage>(
    QUIZ_QUESTION_LANG_KEY,
    'en'
  );

  // Active quiz session state
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [sessionStartedAt, setSessionStartedAt] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showAbortConfirm, setShowAbortConfirm] = useState(false);

  // Active results / review view state
  const [activeResult, setActiveResult] = useState<QuizAttemptRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');

  // History clear/delete confirmation modals (no window.confirm)
  const [pendingDeleteAttemptId, setPendingDeleteAttemptId] = useState<string | null>(null);
  const [showClearHistoryModal, setShowClearHistoryModal] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setBankLoading(true);
    setBankError(null);
    loadQuizQuestionBank()
      .then((loaded) => {
        if (!cancelled) {
          setBank(loaded.questions);
          setBankLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setBankError(err instanceof Error ? err.message : 'Unable to load quiz bank');
          setBankLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Session elapsed timer
  useEffect(() => {
    if (screen !== 'session' || !sessionStartedAt) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - sessionStartedAt) / 1000)));
    }, 500);
    return () => window.clearInterval(id);
  }, [screen, sessionStartedAt]);

  // Body scroll lock & Escape / Hardware Back dismissal for confirmation modals
  const anyQuizModalOpen = Boolean(
    showSubmitConfirm || showAbortConfirm || pendingDeleteAttemptId || showClearHistoryModal
  );
  useBackHandler(anyQuizModalOpen, () => {
    setShowSubmitConfirm(false);
    setShowAbortConfirm(false);
    setPendingDeleteAttemptId(null);
    setShowClearHistoryModal(false);
  });
  useEffect(() => {
    if (!anyQuizModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSubmitConfirm(false);
        setShowAbortConfirm(false);
        setPendingDeleteAttemptId(null);
        setShowClearHistoryModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [anyQuizModalOpen]);

  // Available question count for chosen filter
  const matchingPoolCount = useMemo(() => {
    return bank.filter((q) => {
      const catOk = selectedCategory === 'all' || q.category === selectedCategory;
      const diffOk = selectedDifficulty === 'mixed' || q.difficulty === selectedDifficulty;
      return catOk && diffOk;
    }).length;
  }, [bank, selectedCategory, selectedDifficulty]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, { total: number; easy: number; medium: number }> = {};
    for (const q of bank) {
      const entry = map[q.category] ?? { total: 0, easy: 0, medium: 0 };
      entry.total += 1;
      if (q.difficulty === 'easy') entry.easy += 1;
      else entry.medium += 1;
      map[q.category] = entry;
    }
    return map;
  }, [bank]);

  const aggregateStats = useMemo(() => {
    const totalQuizzes = history.length;
    const totalQuestions = history.reduce((sum, h) => sum + h.totalQuestions, 0);
    const totalCorrect = history.reduce((sum, h) => sum + h.correctCount, 0);
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const bestPct = history.reduce((max, h) => Math.max(max, h.percentage), 0);
    const avgTimeSec =
      totalQuizzes > 0
        ? Math.round(history.reduce((sum, h) => sum + h.elapsedSeconds, 0) / totalQuizzes)
        : 0;

    const byCat: Record<string, { total: number; correct: number }> = {};
    for (const attempt of history) {
      for (const [cat, stats] of Object.entries(attempt.categoryBreakdown)) {
        const prev = byCat[cat] ?? { total: 0, correct: 0 };
        prev.total += stats.total;
        prev.correct += stats.correct;
        byCat[cat] = prev;
      }
    }

    return {
      totalQuizzes,
      totalQuestions,
      totalCorrect,
      accuracy,
      bestPct,
      avgTimeSec,
      byCat,
    };
  }, [history]);

  const startNewQuiz = (
    catOverride?: QuizCategoryId,
    diffOverride?: QuizDifficultyChoice
  ) => {
    if (bank.length === 0) return;
    const cat = catOverride ?? selectedCategory;
    const diff = diffOverride ?? selectedDifficulty;
    setSelectedCategory(cat);
    setSelectedDifficulty(diff);

    const questions = buildQuizSessionQuestions(
      bank,
      cat,
      diff,
      recentIds,
      QUIZ_SESSION_SIZE
    );

    setSessionQuestions(questions);
    setCurrentIndex(0);
    setAnswers({});
    setElapsedSec(0);
    setSessionStartedAt(Date.now());
    setShowSubmitConfirm(false);
    setShowAbortConfirm(false);
    setReviewFilter('all');
    setScreen('session');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalizeQuizSubmission = () => {
    setShowSubmitConfirm(false);
    const now = Date.now();
    const totalSeconds = Math.max(1, Math.floor((now - sessionStartedAt) / 1000));

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const categoryBreakdown: Record<string, { total: number; correct: number }> = {};

    const reviews: QuizAttemptAnswerReview[] = sessionQuestions.map((q, idx) => {
      const selected = idx in answers ? answers[idx] : null;
      const isCorrect = selected !== null && selected === q.correctIndex;
      if (selected === null) unansweredCount += 1;
      else if (isCorrect) correctCount += 1;
      else incorrectCount += 1;

      const catEntry = categoryBreakdown[q.category] ?? { total: 0, correct: 0 };
      catEntry.total += 1;
      if (isCorrect) catEntry.correct += 1;
      categoryBreakdown[q.category] = catEntry;

      return {
        questionId: q.id,
        question: q.question,
        options: q.options,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect,
        category: q.category,
        difficulty: q.difficulty,
        explanation: q.explanation,
        reference: q.reference,
      };
    });

    const total = sessionQuestions.length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const rating = getQuizRating(percentage);

    const record: QuizAttemptRecord = {
      id: `quiz-${now}`,
      createdAt: new Date(sessionStartedAt).toISOString(),
      completedAt: new Date(now).toISOString(),
      category: selectedCategory,
      difficulty: selectedDifficulty,
      totalQuestions: total,
      correctCount,
      incorrectCount,
      unansweredCount,
      percentage,
      elapsedSeconds: totalSeconds,
      ratingLabel: rating.en,
      ratingLabelUr: rating.ur,
      categoryBreakdown,
      reviews,
    };

    // Update non-repeat memory (keep last 300 seen IDs so consecutive quizzes stay fresh)
    const newSeenIds = sessionQuestions.map((q) => q.id);
    setRecentIds((prev) => {
      const merged = [...prev.filter((id) => !newSeenIds.includes(id)), ...newSeenIds];
      return merged.slice(-Math.min(350, Math.max(45, Math.floor(bank.length * 0.6))));
    });

    setHistory((prev) => [record, ...prev]);
    setActiveResult(record);
    setReviewFilter('all');
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAttempt = (attemptId: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== attemptId));
    setPendingDeleteAttemptId(null);
    if (activeResult?.id === attemptId) {
      setActiveResult(null);
      setScreen('history');
    }
    showToast(lang === 'ur' ? 'کوئز ریکارڈ حذف کر دیا گیا' : 'Quiz attempt deleted');
  };

  const handleClearAllHistory = () => {
    setHistory([]);
    setShowClearHistoryModal(false);
    setActiveResult(null);
    showToast(
      lang === 'ur' ? 'تمام کوئز ہسٹری صاف کر دی گئی' : 'Quiz history cleared'
    );
  };

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = sessionQuestions.length - answeredCount;
  const currentQuestion = sessionQuestions[currentIndex];
  const localizedCurrentQuestion = currentQuestion
    ? getLocalizedQuizContent(
        {
          id: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
        },
        questionLang
      )
    : null;

  const getCategoryDisplayName = (catId: QuizCategoryId) => {
    if (catId === 'all') return lang === 'ur' ? 'تمام موضوعات' : 'All Categories';
    const meta = getQuizCategoryMeta(catId);
    if (!meta) return catId;
    return lang === 'ur' ? meta.labelUr : meta.label;
  };

  const filteredReviews = useMemo(() => {
    if (!activeResult) return [];
    return activeResult.reviews
      .map((r, idx) => ({ ...r, originalIndex: idx + 1 }))
      .filter((r) => {
        if (reviewFilter === 'correct') return r.isCorrect;
        if (reviewFilter === 'incorrect') return !r.isCorrect;
        return true;
      });
  }, [activeResult, reviewFilter]);

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow={lang === 'ur' ? 'سمارٹ فیچرز · اسلامی کوئز' : 'Smart Features · Islamic Quiz'}
        title={lang === 'ur' ? 'اسلامی علمی کوئز' : 'Islamic Knowledge Quiz'}
        subtitle={
          lang === 'ur'
            ? 'قرآن، حدیث، سیرت، عقائد اور اسلامی تاریخ سے ۱۵ سوالات کا جامع امتحان'
            : 'Test your knowledge across 10 Islamic disciplines with randomized 15-question quizzes'
        }
        backTo="/features"
        icon="ri-questionnaire-line"
        actions={
          <span className="noor-pill font-display tabular-nums">
            {bank.length > 0 ? `${bank.length.toLocaleString()} Qs` : '1,000+ Qs'}
          </span>
        }
      />

      {/* Top Screen Switcher (hidden mid-quiz so user focuses cleanly on the session) */}
      {screen !== 'session' && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-panel border border-border bg-surface/75 p-1.5">
          {[
            {
              id: 'home' as const,
              icon: 'ri-play-circle-line',
              label: lang === 'ur' ? 'نیا کوئز' : 'New Quiz',
            },
            {
              id: 'dashboard' as const,
              icon: 'ri-bar-chart-grouped-line',
              label: lang === 'ur' ? 'کارکردگی' : 'Performance',
            },
            {
              id: 'history' as const,
              icon: 'ri-history-line',
              label:
                lang === 'ur'
                  ? `ہسٹری (${history.length})`
                  : `History (${history.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={`flex min-h-[40px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 rounded-btn px-2 text-[11px] font-semibold transition-colors sm:gap-1.5 sm:px-3 sm:text-xs ${
                screen === tab.id
                  ? 'noor-btn-selected'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <i className={`${tab.icon} shrink-0`} />
              <span className="truncate">{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Bank Loading / Error */}
      {bankLoading && (
        <div className="noor-card p-8 text-center">
          <i className="ri-loader-4-line animate-spin text-2xl text-primary" />
          <p className="mt-2 text-xs text-muted-foreground">
            {lang === 'ur'
              ? 'مستند اسلامی کوئز بینک لوڈ ہو رہا ہے…'
              : 'Loading verified Islamic question bank…'}
          </p>
        </div>
      )}

      {bankError && !bankLoading && (
        <div className="noor-card border border-rose-500/40 bg-rose-500/10 p-5 text-center">
          <p className="text-sm font-semibold text-foreground">{bankError}</p>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 1. QUIZ HOME SCREEN                                                   */}
      {/* ===================================================================== */}
      {!bankLoading && !bankError && screen === 'home' && (
        <div className="space-y-4">
          {/* Quick Stats Strip */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            <div className="noor-card min-w-0 p-2.5 text-center sm:p-3.5">
              <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[10px]">
                {lang === 'ur' ? 'کل کوئز' : 'Completed'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-foreground tabular-nums sm:text-xl">
                {aggregateStats.totalQuizzes}
              </p>
            </div>
            <div className="noor-card min-w-0 p-2.5 text-center sm:p-3.5">
              <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[10px]">
                {lang === 'ur' ? 'مجموعی درستگی' : 'Accuracy'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-primary tabular-nums sm:text-xl">
                {aggregateStats.accuracy}%
              </p>
            </div>
            <div className="noor-card min-w-0 p-2.5 text-center sm:p-3.5">
              <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[10px]">
                {lang === 'ur' ? 'بہترین اسکور' : 'Best Score'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-accent tabular-nums sm:text-xl">
                {aggregateStats.bestPct}%
              </p>
            </div>
          </div>

          {/* Setup Card */}
          <section className="noor-card space-y-5 p-5">
            {/* Difficulty Selector */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {lang === 'ur' ? 'مشکل کا درجہ منتخب کریں' : 'Select Difficulty Level'}
                </label>
                <span className="text-[11px] font-semibold text-primary tabular-nums">
                  {matchingPoolCount} {lang === 'ur' ? 'سوالات دستیاب' : 'questions in pool'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {(
                  [
                    {
                      id: 'easy' as const,
                      label: lang === 'ur' ? 'آسان (بنیادی)' : 'Easy',
                      sub: lang === 'ur' ? 'بنیادی معلومات' : 'Default',
                      icon: 'ri-seedling-line',
                    },
                    {
                      id: 'medium' as const,
                      label: lang === 'ur' ? 'درمیانہ' : 'Medium',
                      sub: lang === 'ur' ? 'تفصیلی علم' : 'Deeper study',
                      icon: 'ri-fire-line',
                    },
                    {
                      id: 'mixed' as const,
                      label: lang === 'ur' ? 'ملا جلا' : 'Mixed',
                      sub: lang === 'ur' ? 'ہر طرح کے سوالات' : 'Balanced mix',
                      icon: 'ri-shuffle-line',
                    },
                  ] as const
                ).map((d) => {
                  const active = selectedDifficulty === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDifficulty(d.id)}
                      className={`flex min-h-[58px] min-w-0 cursor-pointer flex-col items-center justify-center rounded-card border p-2 text-center transition-all sm:p-2.5 ${
                        active
                          ? 'border-primary bg-primary/12 text-foreground shadow-soft ring-1 ring-primary/40'
                          : 'border-border bg-surface/70 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      <span className="flex max-w-full items-center justify-center gap-1 text-[11px] font-bold sm:text-xs">
                        <i className={`${d.icon} shrink-0 ${active ? 'text-primary' : ''}`} />
                        <span className="truncate">{d.label}</span>
                      </span>
                      <span className="mt-0.5 max-w-full truncate text-[10px] opacity-75">{d.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Selector */}
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur' ? 'موضوع منتخب کریں' : 'Select Category'}
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {/* All Categories */}
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`flex min-h-[54px] w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-card border px-3.5 py-2.5 text-left transition-all sm:col-span-2 ${
                    selectedCategory === 'all'
                      ? 'border-primary bg-primary/12 text-foreground shadow-soft ring-1 ring-primary/40'
                      : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        selectedCategory === 'all'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-primary ring-1 ring-border'
                      }`}
                    >
                      <i className="ri-apps-2-line text-base" />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-xs font-bold">
                        {lang === 'ur' ? 'تمام موضوعات (جامع کوئز)' : 'All Categories (Mixed Topics)'}
                      </span>
                      <span className="block truncate text-[10px] text-muted-foreground">
                        {lang === 'ur'
                          ? 'تمام ۱۰ ابواب سے متوازن سوالات'
                          : 'Balanced draw across all 10 Islamic disciplines'}
                      </span>
                    </div>
                  </div>
                  <span className="noor-pill shrink-0 tabular-nums">{bank.length}</span>
                </button>

                {QUIZ_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  const counts = categoryCounts[cat.id] ?? { total: 0, easy: 0, medium: 0 };
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex min-h-[54px] w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-card border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? 'border-primary bg-primary/12 text-foreground shadow-soft ring-1 ring-primary/40'
                          : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-card text-primary ring-1 ring-border'
                          }`}
                        >
                          <i className={`${cat.icon} text-base`} />
                        </span>
                        <div className="min-w-0">
                          <span className="block truncate text-xs font-bold">
                            {lang === 'ur' ? cat.labelUr : cat.label}
                          </span>
                          <span className="block truncate text-[10px] text-muted-foreground tabular-nums">
                            {counts.easy} easy · {counts.medium} medium
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-bold text-muted-foreground tabular-nums">
                        {counts.total}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Language Selector (controls ONLY question stems and 4 answer options) */}
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {lang === 'ur' ? 'سوالات کی زبان' : 'Question Language'}
                </label>
                <span className="text-[11px] text-muted-foreground">
                  {lang === 'ur'
                    ? 'صرف سوالات اور آپشنز کے لیے'
                    : 'Applies to questions & options only'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {(
                  [
                    { id: 'en' as const, label: 'English' },
                    { id: 'roman' as const, label: 'Roman English' },
                    { id: 'ur' as const, label: 'Urdu (اردو)' },
                  ] as const
                ).map((ql) => {
                  const active = questionLang === ql.id;
                  return (
                    <button
                      key={ql.id}
                      type="button"
                      onClick={() => setQuestionLang(ql.id)}
                      className={`flex min-h-[42px] min-w-0 cursor-pointer items-center justify-center rounded-card border px-2 py-2 text-center text-[11px] font-bold transition-all sm:text-xs ${
                        active
                          ? 'border-primary bg-primary/12 text-foreground shadow-soft ring-1 ring-primary/40'
                          : 'border-border bg-surface/70 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      <span className="truncate">{ql.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Start Quiz CTA */}
            <div className="border-t border-border/70 pt-4">
              <button
                type="button"
                onClick={() => startNewQuiz()}
                className="noor-btn-primary min-h-[48px] w-full !text-sm"
              >
                <i className="ri-play-fill text-base" />
                {lang === 'ur'
                  ? `۱۵ سوالات کا کوئز شروع کریں`
                  : `Start 15-Question Quiz`}
              </button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'ہر سیشن میں ۱۵ نئے سوالات ہوں گے؛ صحیح جوابات اور مستند حوالے کوئز مکمل ہونے پر دکھائے جائیں گے۔'
                  : '15 unique randomized questions per session · Answers, explanations & references unlock upon submission.'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 2. ACTIVE QUIZ SESSION SCREEN                                         */}
      {/* ===================================================================== */}
      {!bankLoading && screen === 'session' && currentQuestion && (
        <div className="space-y-4">
          {/* Progress & Timer Header */}
          <div className="noor-card min-w-0 overflow-hidden p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="noor-pill shrink-0 font-display tabular-nums">
                  {lang === 'ur'
                    ? `سوال ${currentIndex + 1} / ${sessionQuestions.length}`
                    : `Question ${currentIndex + 1} / ${sessionQuestions.length}`}
                </span>
                <span className="max-w-full truncate rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
                  {getCategoryDisplayName(currentQuestion.category)}
                </span>
                <span className="shrink-0 rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                  {currentQuestion.difficulty}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 font-display text-xs font-bold text-foreground tabular-nums"
                  dir="ltr"
                >
                  <i className="ri-time-line text-primary" />
                  {formatDuration(elapsedSec)}
                </span>
                <button
                  type="button"
                  onClick={() => setShowAbortConfirm(true)}
                  className="flex min-h-[34px] cursor-pointer items-center gap-1 rounded-btn border border-border bg-surface px-2.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground"
                >
                  <i className="ri-close-line" />
                  {lang === 'ur' ? 'ختم' : 'Exit'}
                </button>
              </div>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{
                  width: `${((currentIndex + 1) / sessionQuestions.length) * 100}%`,
                }}
              />
            </div>

            {/* Quick question status dots */}
            <div className="mt-3 flex min-w-0 flex-wrap items-center gap-1.5">
              {sessionQuestions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = idx in answers;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Question ${idx + 1}`}
                    className={`flex h-7 min-w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg border px-1.5 font-display text-[11px] font-bold tabular-nums transition-colors ${
                      isCurrent
                        ? 'border-primary bg-primary text-primary-foreground'
                        : isAnswered
                          ? 'border-primary/45 bg-primary/15 text-primary'
                          : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Question Card */}
          <article className="noor-card p-4 sm:p-6">
            <h2
              dir={localizedCurrentQuestion?.dir ?? 'ltr'}
              className={`text-base font-bold leading-relaxed text-foreground sm:text-lg ${
                localizedCurrentQuestion?.isUrdu
                  ? 'font-urdu text-right leading-loose'
                  : 'font-display text-left'
              }`}
            >
              {localizedCurrentQuestion?.question ?? currentQuestion.question}
            </h2>

            <div className="mt-5 space-y-2.5">
              {(localizedCurrentQuestion?.options ?? currentQuestion.options).map((optionText, optIdx) => {
                const selected = answers[currentIndex] === optIdx;
                const isUrduQ = localizedCurrentQuestion?.isUrdu ?? false;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentIndex]: optIdx,
                      }))
                    }
                    className={`flex min-h-[52px] w-full cursor-pointer items-center gap-3 rounded-card border p-3.5 transition-all ${
                      selected
                        ? 'border-primary bg-primary/12 text-foreground shadow-soft ring-1 ring-primary/40'
                        : 'border-border bg-surface/70 text-foreground hover:border-primary/45 hover:bg-surface'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold ${
                        selected
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-muted-foreground ring-1 ring-border'
                      }`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span
                      dir={localizedCurrentQuestion?.dir ?? 'ltr'}
                      className={`min-w-0 flex-1 break-words font-medium ${
                        isUrduQ
                          ? 'font-urdu text-right text-sm leading-loose'
                          : 'text-left text-sm leading-snug'
                      }`}
                    >
                      {optionText}
                    </span>
                    {selected && (
                      <i className="ri-checkbox-circle-fill shrink-0 text-lg text-primary" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="noor-btn-ghost min-h-[44px] !px-4 !text-xs disabled:opacity-40"
              >
                <i className="ri-arrow-left-s-line text-base" />
                {lang === 'ur' ? 'پچھلا سوال' : 'Previous'}
              </button>

              <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                {answeredCount} / {sessionQuestions.length}{' '}
                {lang === 'ur' ? 'جواب دیے گئے' : 'answered'}
              </span>

              {currentIndex < sessionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                  }
                  className="noor-btn-primary min-h-[44px] !px-5 !text-xs"
                >
                  {lang === 'ur' ? 'اگلا سوال' : 'Next Question'}
                  <i className="ri-arrow-right-s-line text-base" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="noor-btn-primary min-h-[44px] !px-5 !text-xs"
                >
                  <i className="ri-check-double-line text-base" />
                  {lang === 'ur' ? 'کوئز جمع کروائیں' : 'Submit Quiz'}
                </button>
              )}
            </div>

            {currentIndex < sessionQuestions.length - 1 && (
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                >
                  {lang === 'ur' ? 'ابھی جمع کروائیں' : 'Finish & Submit Early'}
                </button>
              </div>
            )}
          </article>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3. RESULTS & COMPREHENSIVE ANSWER REVIEW SCREEN                       */}
      {/* ===================================================================== */}
      {!bankLoading && screen === 'results' && activeResult && (
        <div className="space-y-4">
          <section className="noor-card border border-primary/30 bg-gradient-to-br from-primary/12 via-card to-card p-5 text-center sm:p-6">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/35">
              <i className="ri-award-line text-3xl" />
            </span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-primary">
              {lang === 'ur' ? activeResult.ratingLabelUr : activeResult.ratingLabel}
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold text-foreground tabular-nums">
              {activeResult.correctCount} / {activeResult.totalQuestions}
            </h2>
            <p className="mt-1 text-sm font-semibold text-muted-foreground tabular-nums">
              {activeResult.percentage}% · {getCategoryDisplayName(activeResult.category)} (
              {activeResult.difficulty}) · {formatDuration(activeResult.elapsedSeconds)}
            </p>

            {/* Score Summary Pills */}
            <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-2">
              <div className="min-w-0 rounded-card border border-emerald-500/30 bg-emerald-500/10 p-2 sm:p-2.5">
                <span className="block truncate text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                  {lang === 'ur' ? 'درست' : 'Correct'}
                </span>
                <span className="font-display text-lg font-bold text-foreground tabular-nums">
                  {activeResult.correctCount}
                </span>
              </div>
              <div className="min-w-0 rounded-card border border-rose-500/30 bg-rose-500/10 p-2 sm:p-2.5">
                <span className="block truncate text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                  {lang === 'ur' ? 'غلط' : 'Incorrect'}
                </span>
                <span className="font-display text-lg font-bold text-foreground tabular-nums">
                  {activeResult.incorrectCount}
                </span>
              </div>
              <div className="min-w-0 rounded-card border border-border bg-surface p-2 sm:p-2.5">
                <span className="block truncate text-[10px] font-bold uppercase text-muted-foreground">
                  {lang === 'ur' ? 'خالی' : 'Skipped'}
                </span>
                <span className="font-display text-lg font-bold text-foreground tabular-nums">
                  {activeResult.unansweredCount}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  startNewQuiz(activeResult.category, activeResult.difficulty)
                }
                className="noor-btn-primary min-h-[44px] !px-4 !text-xs"
              >
                <i className="ri-refresh-line" />
                {lang === 'ur' ? 'نئے ۱۵ سوالات شروع کریں' : 'Try Another Quiz (Fresh 15)'}
              </button>
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
              >
                <i className="ri-equalizer-line" />
                {lang === 'ur' ? 'کیٹیگری بدلیں' : 'Change Category'}
              </button>
            </div>
          </section>

          {/* Category-wise Breakdown */}
          {Object.keys(activeResult.categoryBreakdown).length > 1 && (
            <section className="noor-card p-4 sm:p-5">
              <h3 className="mb-3 font-display text-sm font-bold text-foreground">
                {lang === 'ur' ? 'موضوع کے لحاظ سے کارکردگی' : 'Category Breakdown'}
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {Object.entries(activeResult.categoryBreakdown).map(([catKey, stat]) => {
                  const pct = Math.round((stat.correct / stat.total) * 100);
                  return (
                    <div
                      key={catKey}
                      className="rounded-card border border-border bg-surface/65 p-3"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{getCategoryDisplayName(catKey as QuizCategoryId)}</span>
                        <span className="text-primary tabular-nums">
                          {stat.correct}/{stat.total} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-card">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Complete Answer Review */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-foreground">
                {lang === 'ur' ? 'مکمل جوابات اور تشریح' : 'Complete Answer Review'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all' as const, label: lang === 'ur' ? 'سب' : 'All (15)' },
                    {
                      id: 'incorrect' as const,
                      label:
                        lang === 'ur'
                          ? `غلط (${activeResult.incorrectCount + activeResult.unansweredCount})`
                          : `Needs Review (${activeResult.incorrectCount + activeResult.unansweredCount})`,
                    },
                    {
                      id: 'correct' as const,
                      label:
                        lang === 'ur'
                          ? `درست (${activeResult.correctCount})`
                          : `Correct (${activeResult.correctCount})`,
                    },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setReviewFilter(f.id)}
                    className={`min-h-[34px] cursor-pointer rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                      reviewFilter === f.id
                        ? 'noor-btn-selected'
                        : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredReviews.map((rev) => {
              const revLoc = getLocalizedQuizContent(
                {
                  id: rev.questionId,
                  question: rev.question,
                  options: rev.options,
                },
                questionLang
              );
              return (
                <article
                  key={rev.questionId}
                  className={`noor-card min-w-0 border p-4 sm:p-5 ${
                    rev.isCorrect ? 'border-emerald-500/30' : 'border-rose-500/35'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="noor-pill max-w-full truncate font-display tabular-nums">
                      Q{rev.originalIndex} · {getCategoryDisplayName(rev.category)}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        rev.isCorrect
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : rev.selectedIndex === null
                            ? 'bg-muted text-muted-foreground'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {rev.isCorrect
                        ? lang === 'ur'
                          ? 'درست'
                          : 'Correct'
                        : rev.selectedIndex === null
                          ? lang === 'ur'
                            ? 'جواب نہیں دیا'
                            : 'Unanswered'
                          : lang === 'ur'
                            ? 'غلط'
                            : 'Incorrect'}
                    </span>
                  </div>

                  <h4
                    dir={revLoc.dir}
                    className={`mt-2.5 text-sm font-bold text-foreground ${
                      revLoc.isUrdu
                        ? 'font-urdu text-right leading-loose'
                        : 'font-display text-left'
                    }`}
                  >
                    {revLoc.question}
                  </h4>

                  <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {revLoc.options.map((opt, idx) => {
                      const isAnswer = idx === rev.correctIndex;
                      const isUserPick = idx === rev.selectedIndex;
                      return (
                        <div
                          key={idx}
                          className={`flex min-w-0 items-center gap-2 rounded-btn border px-3 py-2 text-xs ${
                            isAnswer
                              ? 'border-emerald-500/50 bg-emerald-500/12 font-semibold text-foreground'
                              : isUserPick
                                ? 'border-rose-500/50 bg-rose-500/12 text-foreground'
                                : 'border-border bg-surface/50 text-muted-foreground'
                          }`}
                        >
                          <span className="shrink-0 font-display text-[11px] font-bold">
                            {OPTION_LETTERS[idx]}.
                          </span>
                          <span
                            dir={revLoc.dir}
                            className={`min-w-0 flex-1 break-words ${
                              revLoc.isUrdu
                                ? 'font-urdu text-right leading-loose'
                                : 'text-left'
                            }`}
                          >
                            {opt}
                          </span>
                          {isAnswer && (
                            <i className="ri-check-line shrink-0 text-base text-emerald-600 dark:text-emerald-400" />
                          )}
                          {!isAnswer && isUserPick && (
                            <i className="ri-close-line shrink-0 text-base text-rose-600 dark:text-rose-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-card border border-border/75 bg-surface/75 p-3 text-xs leading-relaxed text-muted-foreground">
                    <p className="text-foreground">{rev.explanation}</p>
                    <p className="mt-1 text-[11px] font-semibold text-primary">
                      <i className="ri-book-marked-line mr-1" />
                      {lang === 'ur' ? 'حوالہ:' : 'Reference:'} {rev.reference}
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. PERSONAL PERFORMANCE DASHBOARD                                     */}
      {/* ===================================================================== */}
      {!bankLoading && screen === 'dashboard' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="noor-card p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur' ? 'مکمل کوئز' : 'Quizzes Taken'}
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-foreground tabular-nums">
                {aggregateStats.totalQuizzes}
              </p>
            </div>
            <div className="noor-card p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur' ? 'جوابات دیے' : 'Questions Done'}
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-foreground tabular-nums">
                {aggregateStats.totalQuestions}
              </p>
            </div>
            <div className="noor-card p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur' ? 'اوسط درستگی' : 'Overall Accuracy'}
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-primary tabular-nums">
                {aggregateStats.accuracy}%
              </p>
            </div>
            <div className="noor-card p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur' ? 'اوسط وقت' : 'Avg Time'}
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-accent tabular-nums">
                {formatDuration(aggregateStats.avgTimeSec)}
              </p>
            </div>
          </div>

          <section className="noor-card p-5">
            <h3 className="font-display text-sm font-bold text-foreground">
              {lang === 'ur' ? 'ہر موضوع میں کارکردگی' : 'Category Mastery Breakdown'}
            </h3>
            {history.length === 0 ? (
              <p className="mt-3 text-xs text-muted-foreground">
                {lang === 'ur'
                  ? 'کارکردگی کا چارٹ دیکھنے کے لیے کم از کم ایک کوئز مکمل کریں۔'
                  : 'Complete your first 15-question quiz to unlock category-wise mastery metrics.'}
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {QUIZ_CATEGORIES.map((cat) => {
                  const stat = aggregateStats.byCat[cat.id];
                  const total = stat?.total ?? 0;
                  const correct = stat?.correct ?? 0;
                  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
                  return (
                    <div key={cat.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">
                          <i className={`${cat.icon} mr-1.5 text-primary`} />
                          {lang === 'ur' ? cat.labelUr : cat.label}
                        </span>
                        <span className="text-[11px] font-bold text-muted-foreground tabular-nums">
                          {total > 0 ? `${correct}/${total} (${pct}%)` : '—'}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 5. QUIZ HISTORY SCREEN                                                */}
      {/* ===================================================================== */}
      {!bankLoading && screen === 'history' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-foreground">
              {lang === 'ur' ? 'پچھلے کوئز کے نتائج' : 'Past Quiz Attempts'}
            </h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setShowClearHistoryModal(true)}
                className="min-h-[36px] cursor-pointer inline-flex items-center gap-1 rounded-btn border border-rose-500/35 bg-rose-500/10 px-3 text-xs font-semibold text-rose-600 hover:bg-rose-500/15 dark:text-rose-300"
              >
                <i className="ri-delete-bin-6-line" />
                {lang === 'ur' ? 'تمام ہسٹری صاف کریں' : 'Clear All History'}
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="noor-card p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <i className="ri-history-line text-2xl" />
              </span>
              <p className="mt-3 text-sm font-semibold text-foreground">
                {lang === 'ur' ? 'ابھی کوئی کوئز ہسٹری موجود نہیں' : 'No quiz attempts recorded yet'}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {lang === 'ur'
                  ? 'اپنا پہلا ۱۵ سوالات کا اسلامی کوئز شروع کریں۔'
                  : 'Start your first 15-question quiz — your scores and answer reviews stay saved here.'}
              </p>
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="noor-btn-primary mt-4 min-h-[44px] !px-5 !text-xs"
              >
                {lang === 'ur' ? 'کوئز شروع کریں' : 'Go to Quiz Setup'}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {history.map((attempt) => (
                <article
                  key={attempt.id}
                  className="noor-card flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="noor-pill font-display tabular-nums">
                        {attempt.correctCount}/{attempt.totalQuestions} ({attempt.percentage}%)
                      </span>
                      <span className="text-xs font-bold text-foreground">
                        {getCategoryDisplayName(attempt.category)}
                      </span>
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">
                        {attempt.difficulty}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground tabular-nums">
                      {new Date(attempt.completedAt).toLocaleString()} ·{' '}
                      {formatDuration(attempt.elapsedSeconds)} ·{' '}
                      {lang === 'ur' ? attempt.ratingLabelUr : attempt.ratingLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveResult(attempt);
                        setReviewFilter('all');
                        setScreen('results');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="noor-btn-ghost min-h-[40px] !px-3 !text-xs"
                    >
                      <i className="ri-eye-line" />
                      {lang === 'ur' ? 'تفصیل' : 'Review'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDeleteAttemptId(attempt.id)}
                      aria-label="Delete attempt"
                      className="flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-btn border border-border bg-surface text-muted-foreground transition-colors hover:border-rose-500/40 hover:text-rose-500"
                    >
                      <i className="ri-delete-bin-line" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* IN-APP CONFIRMATION MODALS (No window.confirm / window.alert)         */}
      {/* ===================================================================== */}
      {showSubmitConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setShowSubmitConfirm(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[85dvh] w-full max-w-sm overflow-y-auto border border-primary/30 p-5 shadow-lift"
            >
              <h3 className="font-display text-base font-bold text-foreground">
                {lang === 'ur' ? 'کوئز جمع کروائیں؟' : 'Submit Quiz?'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {unansweredCount > 0
                  ? lang === 'ur'
                    ? `آپ کے ${unansweredCount} سوالات کے جواب باقی ہیں۔ کیا آپ ابھی کوئز جمع کروانا چاہتے ہیں؟`
                    : `You still have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}. Do you want to submit your answers now?`
                  : lang === 'ur'
                    ? 'آپ نے تمام ۱۵ سوالات کے جواب دے دیے ہیں۔ نتائج اور تشریح دیکھنے کے لیے جمع کروائیں۔'
                    : 'All 15 questions are answered. Submit now to see your score, rating, and verified explanations.'}
              </p>
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'واپس جائیں' : 'Keep Reviewing'}
                </button>
                <button
                  type="button"
                  onClick={finalizeQuizSubmission}
                  className="noor-btn-primary min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'ہاں، جمع کروائیں' : 'Confirm Submit'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {showAbortConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setShowAbortConfirm(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[85dvh] w-full max-w-sm overflow-y-auto border border-border p-5 shadow-lift"
            >
              <h3 className="font-display text-base font-bold text-foreground">
                {lang === 'ur' ? 'کوئز سیشن بند کریں؟' : 'Leave Current Quiz?'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {lang === 'ur'
                  ? 'موجودہ سیشن کے جوابات محفوظ نہیں ہوں گے۔'
                  : 'Your progress in this current 15-question session will not be saved unless submitted.'}
              </p>
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAbortConfirm(false)}
                  className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'جاری رکھیں' : 'Resume Quiz'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAbortConfirm(false);
                    setScreen('home');
                  }}
                  className="min-h-[44px] cursor-pointer rounded-btn border border-rose-500/40 bg-rose-500/15 px-4 text-xs font-bold text-rose-600 dark:text-rose-300"
                >
                  {lang === 'ur' ? 'باہر نکلیں' : 'Leave Quiz'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {pendingDeleteAttemptId &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setPendingDeleteAttemptId(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[85dvh] w-full max-w-sm overflow-y-auto border border-border p-5 shadow-lift"
            >
              <h3 className="font-display text-base font-bold text-foreground">
                {lang === 'ur' ? 'یہ ریکارڈ حذف کریں؟' : 'Delete Quiz Record?'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {lang === 'ur'
                  ? 'صرف یہ نتیجہ آپ کی ہسٹری سے حذف ہوگا۔ کوئز کے سوالات متاثر نہیں ہوں گے۔'
                  : 'This removes the selected attempt from your history. Your question bank remains completely intact.'}
              </p>
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPendingDeleteAttemptId(null)}
                  className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'منسوخ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteAttempt(pendingDeleteAttemptId)}
                  className="min-h-[44px] cursor-pointer rounded-btn border border-rose-500/40 bg-rose-500/15 px-4 text-xs font-bold text-rose-600 dark:text-rose-300"
                >
                  {lang === 'ur' ? 'حذف کریں' : 'Delete'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {showClearHistoryModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setShowClearHistoryModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[85dvh] w-full max-w-sm overflow-y-auto border border-border p-5 shadow-lift"
            >
              <h3 className="font-display text-base font-bold text-foreground">
                {lang === 'ur' ? 'تمام کوئز ہسٹری صاف کریں؟' : 'Clear All Quiz History?'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {lang === 'ur'
                  ? 'آپ کے تمام پچھلے اسکور اور ریکارڈز حذف ہو جائیں گے۔ کوئز بینک کے ۱,۰۰۰+ سوالات محفوظ رہیں گے۔'
                  : 'This permanently clears your saved quiz attempts and performance stats. All 1,000+ quiz bank questions stay intact.'}
              </p>
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowClearHistoryModal(false)}
                  className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'منسوخ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleClearAllHistory}
                  className="min-h-[44px] cursor-pointer rounded-btn border border-rose-500/40 bg-rose-500/15 px-4 text-xs font-bold text-rose-600 dark:text-rose-300"
                >
                  {lang === 'ur' ? 'سب صاف کریں' : 'Clear All'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
