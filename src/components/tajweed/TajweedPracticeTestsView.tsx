import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  ALL_TAJWEED_LESSONS,
  ARABIC_ALPHABET,
  DIFFICULT_LETTER_IDS,
  getLevelTitle,
  getModulesByLevel,
} from '@/src/data/tajweedAcademy';
import type {
  TajweedLearningLanguage,
  TajweedLesson,
  TajweedQuizQuestion,
} from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import {
  saveQuizResult,
  type TajweedAcademyProgress,
} from '@/src/lib/tajweedStorage';
import { QuizRunner } from './TajweedAcademyView';

interface TajweedPracticeTestsViewProps {
  uiLang: TajweedLearningLanguage;
  progress: TajweedAcademyProgress;
  onProgressUpdated: (next: TajweedAcademyProgress) => void;
  onOpenLetterStudio: (letterId?: string) => void;
  onOpenLessonStep: (lessonId: string, stepIndex?: number) => void;
}

export function TajweedPracticeTestsView({
  uiLang,
  progress,
  onProgressUpdated,
  onOpenLetterStudio,
  onOpenLessonStep,
}: TajweedPracticeTestsViewProps) {
  const { showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [levelTab, setLevelTab] = useState<'beginner' | 'intermediate' | 'advanced'>(
    progress.lastLevelId ?? 'beginner'
  );
  const [activeLessonQuiz, setActiveLessonQuiz] = useState<TajweedLesson | null>(null);
  const [listeningDrillOpen, setListeningDrillOpen] = useState(false);
  const [listeningSeed, setListeningSeed] = useState(0);

  const difficultLetters = useMemo(
    () => ARABIC_ALPHABET.filter((l) => DIFFICULT_LETTER_IDS.has(l.id)),
    []
  );

  const allListeningPool = useMemo(() => {
    const items: TajweedQuizQuestion[] = [];
    for (const lesson of ALL_TAJWEED_LESSONS) {
      for (const q of lesson.quiz) {
        if (q.listeningAudioText || q.type === 'audio_listen') {
          items.push(q);
        }
      }
    }
    return items;
  }, []);

  const listeningSet = useMemo(() => {
    if (allListeningPool.length <= 6) return allListeningPool;
    const offset = (listeningSeed * 3) % allListeningPool.length;
    const rotated = [...allListeningPool.slice(offset), ...allListeningPool.slice(0, offset)];
    return rotated.slice(0, 6);
  }, [allListeningPool, listeningSeed]);

  const levelModules = useMemo(() => getModulesByLevel(levelTab), [levelTab]);

  const handleQuizComplete = (
    quizKey: string,
    score: number,
    total: number,
    sourceLessonId?: string,
    quizTitle?: string
  ) => {
    const updated = saveQuizResult(
      progress,
      quizKey,
      score,
      total,
      sourceLessonId,
      quizTitle
    );
    onProgressUpdated(updated);
    showToast(
      pickT(
        uiLang,
        `Saved attempt: ${score}/${total}`,
        `نتیجہ محفوظ ہو گیا: ${score}/${total}`,
        `تم حفظ النتيجة: ${score}/${total}`
      )
    );
  };

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* 1. Quick Launch: 28 Letters Studio & Difficult Letters */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Letter & Sound Drills', 'حروف اور آواز کی مشق', 'تدريبات الحروف والأصوات')}
            </p>
            <h2 className="mt-0.5 text-base font-bold text-foreground">
              {pickT(
                uiLang,
                'Practice Difficult Letters & Articulation',
                'مشکل حروف اور مخارج کی خصوصی مشق',
                'تدريب الحروف الصعبة والمخارج'
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenLetterStudio()}
            className="noor-btn-primary min-h-[38px] !px-3.5 !py-1.5 !text-xs"
          >
            <i className="ri-grid-fill" />
            {pickT(uiLang, 'Open All 28 Letters', 'تمام ۲۸ حروف کھولیں', 'افتح الحروف الـ ٢٨')}
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          {pickT(
            uiLang,
            'Tap any difficult letter below to listen to its Makhraj, practice Fatha/Kasra/Damma/Sukoon, and check your pronunciation by voice:',
            'کسی بھی مشکل حرف پر ٹیپ کریں تاکہ اس کا مخرج سنیں، حرکات کے ساتھ مشق کریں اور اپنی آواز چیک کریں:',
            'اضغط على أي حرف صعب للاستماع إلى مخرجه والتدرّب بالحركات وفحص نطقك صوتياً:'
          )}
        </p>

        <div className="flex flex-wrap gap-2" dir="rtl">
          {difficultLetters.map((letter) => {
            const mastery = progress.letterProgress[letter.id];
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => onOpenLetterStudio(letter.id)}
                className={`flex min-h-[46px] min-w-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border px-3 py-1.5 transition-all hover:border-primary ${
                  mastery?.mastered
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-foreground'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                <span className="font-arabic text-2xl leading-none">{letter.letter}</span>
                <span className="mt-1 text-[10px] font-semibold text-muted-foreground" dir="ltr">
                  {uiLang === 'ur' ? letter.nameUr : letter.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Listening Discrimination Mini-Quiz */}
      {allListeningPool.length > 0 && (
        <section className="noor-card space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {pickT(uiLang, 'Audio Ear Training', 'آواز سن کر پہچاننے کا ٹیسٹ', 'تدريب التمييز السمعي')}
              </p>
              <h3 className="text-sm font-bold text-foreground">
                {pickT(
                  uiLang,
                  'Listening Discrimination Mini-Quiz',
                  'سن کر درست حرف/قاعدہ پہچاننے کا منی کوئز',
                  'اختبار التمييز السمعي السريع'
                )}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {listeningDrillOpen && (
                <button
                  type="button"
                  onClick={() => setListeningSeed((s) => s + 1)}
                  className="noor-btn-ghost min-h-[36px] !px-3 !py-1 !text-xs"
                >
                  <i className="ri-shuffle-line" />
                  {pickT(uiLang, 'New Questions', 'نئے سوالات', 'أسئلة جديدة')}
                </button>
              )}
              <button
                type="button"
                onClick={() => setListeningDrillOpen((v) => !v)}
                className={
                  listeningDrillOpen
                    ? 'noor-btn-ghost min-h-[36px] !px-3 !py-1 !text-xs'
                    : 'noor-btn-primary min-h-[36px] !px-3.5 !py-1.5 !text-xs'
                }
              >
                <i className={listeningDrillOpen ? 'ri-close-line' : 'ri-headphone-line'} />
                {listeningDrillOpen
                  ? pickT(uiLang, 'Close Listening Quiz', 'کوئز بند کریں', 'إغلاق الاختبار')
                  : pickT(
                      uiLang,
                      `Start Listening Quiz (${listeningSet.length})`,
                      `سننے کا کوئز شروع کریں (${listeningSet.length})`,
                      `ابدأ الاختبار السمعي (${listeningSet.length})`
                    )}
              </button>
            </div>
          </div>

          {listeningDrillOpen && (
            <QuizRunner
              key={`listen-${listeningSeed}`}
              quizKey={`listening-drill`}
              title={pickT(
                uiLang,
                'Listening Discrimination Mini-Quiz',
                'آواز سن کر پہچاننے کا منی کوئز',
                'اختبار التمييز السمعي'
              )}
              questions={listeningSet}
              uiLang={uiLang}
              onCompleted={handleQuizComplete}
              onReviewLesson={(lid) => onOpenLessonStep(lid, 0)}
            />
          )}
        </section>
      )}

      {/* 3. Inline Active Lesson Quiz Drawer */}
      {activeLessonQuiz && (
        <section className="space-y-2">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold text-primary">
              {pickT(uiLang, 'Active Lesson Quiz', 'موجودہ سبق کا ٹیسٹ', 'الاختبار النشط للدرس')}
            </span>
            <button
              type="button"
              onClick={() => setActiveLessonQuiz(null)}
              className="noor-btn-ghost min-h-[32px] !px-2.5 !py-1 !text-xs"
            >
              <i className="ri-close-line" />
              {pickT(uiLang, 'Close Quiz', 'بند کریں', 'إغلاق')}
            </button>
          </div>
          <QuizRunner
            key={`practice-lesson-${activeLessonQuiz.id}`}
            quizKey={`lesson-quiz:${activeLessonQuiz.id}`}
            title={pickT(
              uiLang,
              activeLessonQuiz.title,
              activeLessonQuiz.titleUr,
              activeLessonQuiz.titleAr || activeLessonQuiz.title
            )}
            questions={activeLessonQuiz.quiz}
            sourceLessonId={activeLessonQuiz.id}
            uiLang={uiLang}
            onCompleted={handleQuizComplete}
            onReviewLesson={(lid) => onOpenLessonStep(lid, 0)}
          />
        </section>
      )}

      {/* 4. Lesson Mini-Tests by Level */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Curriculum Lesson Tests', 'اسباق کے ٹیسٹ', 'اختبارات الدروس')}
            </p>
            <h3 className="text-sm font-bold text-foreground">
              {pickT(
                uiLang,
                'Practice & Quiz Every Lesson by Level',
                'ہر درجے کے اسباق کی مشق اور منی ٹیسٹ',
                'تدرب واختبر كل درس حسب المستوى'
              )}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelTab(lvl)}
                className={`min-h-[36px] cursor-pointer rounded-btn border px-3 py-1 text-xs font-bold transition-colors ${
                  levelTab === lvl
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground hover:border-primary/50'
                }`}
              >
                {getLevelTitle(lvl, uiLang)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {levelModules.map((mod) => (
            <div key={mod.id} className="noor-inset space-y-2 p-3">
              <p className="text-xs font-bold text-primary">
                {pickT(uiLang, mod.title, mod.titleUr, mod.titleAr || mod.title)}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {mod.lessons.map((lesson) => {
                  const quizKey = `lesson-quiz:${lesson.id}`;
                  const latestScore = progress.quizResults[quizKey];
                  const isDone = progress.completedLessonIds.includes(lesson.id);

                  return (
                    <div
                      key={lesson.id}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-border bg-card p-3 text-xs"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            {pickT(
                              uiLang,
                              `Lesson ${lesson.lessonNumber}`,
                              `سبق ${lesson.lessonNumber}`,
                              `الدرس ${lesson.lessonNumber}`
                            )}
                          </span>
                          {latestScore ? (
                            <span
                              className={`rounded-btn border px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                                latestScore.percent >= 70
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                  : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {latestScore.score}/{latestScore.total} ({latestScore.percent}%)
                            </span>
                          ) : isDone ? (
                            <span className="rounded-btn border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                              {pickT(uiLang, 'Completed', 'مکمل', 'مكتمل')}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 font-bold text-foreground">
                          {pickT(uiLang, lesson.title, lesson.titleUr, lesson.titleAr || lesson.title)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {lesson.quiz.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveLessonQuiz(lesson);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="noor-btn-primary min-h-[34px] flex-1 !px-2.5 !py-1 !text-[11px]"
                          >
                            <i className="ri-questionnaire-line" />
                            {pickT(
                              uiLang,
                              `Quiz (${lesson.quiz.length})`,
                              `کوئز (${lesson.quiz.length})`,
                              `اختبار (${lesson.quiz.length})`
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            lesson.letterId
                              ? onOpenLetterStudio(lesson.letterId)
                              : onOpenLessonStep(lesson.id, 7)
                          }
                          className="noor-btn-ghost min-h-[34px] flex-1 !px-2.5 !py-1 !text-[11px]"
                        >
                          <i className="ri-mic-2-line text-primary" />
                          {pickT(uiLang, 'Voice Drill', 'آواز مشق', 'تدريب صوتي')}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Preserved Historical Quiz Attempts (Never Overwritten) */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Saved Test Log', 'محفوظ امتحانی ریکارڈ', 'سجل المحاولات المحفوظة')}
            </p>
            <h3 className="text-sm font-bold text-foreground">
              {pickT(
                uiLang,
                `Preserved Quiz & Practice Attempts (${progress.quizAttemptHistory.length})`,
                `تمام محفوظ کوئز کوششیں (${progress.quizAttemptHistory.length})`,
                `سجل المحاولات الكامل (${progress.quizAttemptHistory.length})`
              )}
            </h3>
          </div>
        </div>

        {progress.quizAttemptHistory.length === 0 ? (
          <div className="noor-inset p-4 text-center text-xs text-muted-foreground">
            {pickT(
              uiLang,
              'No quiz attempts yet. Every time you take or retake a quiz, each attempt is saved separately here.',
              'ابھی تک کوئی کوئز حل نہیں ہوا۔ ہر نیا یا دوبارہ دیا گیا ٹیسٹ یہاں الگ سے محفوظ ہوگا۔',
              'لا توجد محاولات بعد. يتم حفظ كل محاولة هنا بشكل مستقل دون استبدال المحاولات السابقة.'
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {progress.quizAttemptHistory.slice(0, 30).map((attempt) => (
              <div
                key={attempt.id}
                className="noor-inset flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-foreground">{attempt.title}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(attempt.completedAt).toLocaleString(
                      uiLang === 'ur' ? 'ur-PK' : uiLang === 'ar' ? 'ar-SA' : undefined,
                      { dateStyle: 'medium', timeStyle: 'short' }
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-btn border px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      attempt.percent >= 70
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {attempt.score}/{attempt.total} ({attempt.percent}%)
                  </span>
                  {attempt.sourceLessonId && (
                    <button
                      type="button"
                      onClick={() => onOpenLessonStep(attempt.sourceLessonId!, 0)}
                      className="noor-btn-ghost min-h-[30px] !px-2.5 !py-1 !text-[10px]"
                    >
                      {pickT(uiLang, 'Lesson', 'سبق', 'الدرس')}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
