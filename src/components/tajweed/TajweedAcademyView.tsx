import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import {
  ALL_TAJWEED_LESSONS,
  ALL_TAJWEED_MODULES,
  FINAL_TAJWEED_EXAM,
  findTajweedLesson,
  getAdjacentLessons,
  getLevelTitle,
  getModulesByLevel,
  normalizeToThreeLevelId,
  TAJWEED_LEVELS,
} from '@/src/data/tajweedAcademy';
import type {
  TajweedLearningLanguage,
  TajweedLesson,
  TajweedQuizQuestion,
} from '@/src/data/tajweedAcademyTypes';
import {
  getLessonComparison,
  getLessonStage,
  MODULE_ARABIC_META,
  pickT,
  TAJWEED_STAGE_META,
} from '@/src/data/tajweedTranslations';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import { isNativeOrFileShell } from '@/src/lib/runtime';
import {
  acquireMicrophoneStream,
  analyzeTajweedRecording,
  assessTajweedPracticeRecording,
  classifyMicrophoneError,
  detectExpectedVerseRules,
  formatMicrophoneErrorMessage,
  inspectMicrophoneEnvironment,
  openNativeAppPermissionSettings,
  preprocessRecordedAudio,
  selectSupportedAudioMimeType,
  type MicFailureReason,
  type PracticeAssessmentResult,
  type TajweedAnalysisResult,
} from '@/src/lib/tajweedEngine';
import {
  computeAcademyStats,
  getTajweedProgress,
  markExerciseCompleted,
  markLessonCompleted,
  recordLessonVisit,
  saveLastLessonStep,
  saveQuizResult,
  setTajweedLearningLanguage,
  toggleLessonBookmark,
  toggleRevisionTopic,
  saveTajweedRecording,
  updateTajweedPracticeRecordingAssessment,
  updateTajweedRecordingAnalysis,
  type SavedTajweedRecording,
  type TajweedAcademyProgress,
} from '@/src/lib/tajweedStorage';
import { TajweedAnalysisReport } from './TajweedAnalysisReport';
import { TajweedAssistantPanel } from './TajweedAssistantPanel';
import { QariWordStrip, TajweedAudioControls } from './TajweedAudioControls';
import { TajweedDiagrams } from './TajweedDiagrams';

interface TajweedAcademyViewProps {
  uiLang: TajweedLearningLanguage;
  hasChosenLanguage: boolean;
  initialLessonId?: string | null;
  initialStep?: number | null;
  onConsumeInitialLesson?: () => void;
  onChangeLanguage: (lang: TajweedLearningLanguage) => void;
  onOpenLetterStudio: (letterId?: string) => void;
  onOpenPracticalVerse: (surahId: number, ayahNum: number) => void;
  onOpenSelfAssessment: () => void;
  onRecordingsChange: React.Dispatch<React.SetStateAction<SavedTajweedRecording[]>>;
  onProgressUpdated?: (progress: TajweedAcademyProgress) => void;
}

type AcademyScreen =
  | 'language'
  | 'levels'
  | 'lectures'
  | 'lecture'
  | 'bookmarks'
  | 'revision'
  | 'final-exam';

const TOTAL_LESSON_STEPS = 12;

export function QuizRunner({
  quizKey,
  title,
  questions,
  sourceLessonId,
  uiLang,
  onCompleted,
  onReviewLesson,
}: {
  quizKey: string;
  title: string;
  questions: TajweedQuizQuestion[];
  sourceLessonId?: string;
  uiLang: TajweedLearningLanguage;
  onCompleted: (
    quizKey: string,
    score: number,
    total: number,
    sourceLessonId?: string,
    quizTitle?: string
  ) => void;
  onReviewLesson?: (lessonRefId: string) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = questions.filter((q) => typeof answers[q.id] === 'number').length;
  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const percent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="noor-card space-y-3 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {title}
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {questions.length} {pickT(uiLang, 'questions', 'سوالات', 'أسئلة')} · {answeredCount}/
            {questions.length} {pickT(uiLang, 'answered', 'جوابات منتخب', 'مجاب')}
          </p>
        </div>
        {submitted && (
          <span
            className={`rounded-btn border px-2.5 py-1 text-xs font-bold tabular-nums ${
              percent >= 70
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            }`}
          >
            {score}/{questions.length} ({percent}%)
          </span>
        )}
      </div>

      <div className="space-y-3">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const opts =
            uiLang === 'ur' && q.optionsUr
              ? q.optionsUr
              : uiLang === 'ar' && q.optionsAr
                ? q.optionsAr
                : q.options;

          return (
            <div key={q.id} className="noor-inset space-y-2 p-3 text-xs">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-semibold text-foreground">
                  <span className="mr-1 text-primary tabular-nums">{qIdx + 1}.</span>
                  {pickT(uiLang, q.prompt, q.promptUr, q.promptAr)}
                </p>
                {q.arabicSnippet && (
                  <span
                    className="font-arabic rounded-lg border border-border bg-card px-2.5 py-0.5 text-lg text-foreground"
                    dir="rtl"
                  >
                    {formatQuranArabicDisplay(q.arabicSnippet)}
                  </span>
                )}
              </div>

              {q.listeningAudioText && (
                <TajweedAudioControls
                  mode="tts"
                  ttsText={q.listeningAudioText}
                  defaultSpeed={0.75}
                  uiLang={uiLang}
                  label={pickT(uiLang, 'Listen Prompt Audio', 'سوال کی آواز سنیں', 'استمع لصوت السؤال')}
                  compact
                />
              )}

              {!q.listeningAudioText && q.surahId && q.ayahNum && (
                <TajweedAudioControls
                  mode="qari"
                  surahId={q.surahId}
                  ayahNum={q.ayahNum}
                  uiLang={uiLang}
                  compact
                />
              )}

              <div className="space-y-1.5">
                {opts.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRight = optIdx === q.correctIndex;
                  let btnTone = 'border-border bg-card text-foreground hover:border-primary/50';
                  if (submitted) {
                    if (isRight) {
                      btnTone =
                        'border-emerald-500/60 bg-emerald-500/15 font-semibold text-foreground';
                    } else if (isPicked && !isRight) {
                      btnTone = 'border-rose-500/60 bg-rose-500/15 text-foreground';
                    }
                  } else if (isPicked) {
                    btnTone = 'border-primary bg-primary/15 font-semibold text-foreground';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start transition-colors ${btnTone}`}
                    >
                      <span className="min-w-0 flex-1 break-words">{opt}</span>
                      {submitted && isRight && (
                        <i className="ri-checkbox-circle-fill shrink-0 text-emerald-500" />
                      )}
                      {submitted && isPicked && !isRight && (
                        <i className="ri-close-circle-fill shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                  <p>
                    <span className="font-semibold text-primary">
                      {pickT(uiLang, 'Explanation: ', 'وضاحت: ', 'التوضيح: ')}
                    </span>
                    {pickT(uiLang, q.explanation, q.explanationUr, q.explanationAr)}
                  </p>
                  {picked !== q.correctIndex && q.lessonRefId && onReviewLesson && (
                    <button
                      type="button"
                      onClick={() => onReviewLesson(q.lessonRefId!)}
                      className="cursor-pointer rounded-btn border border-primary/50 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary"
                    >
                      {pickT(uiLang, 'Review Lesson', 'متعلقہ سبق دیکھیں', 'مراجعة الدرس')}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!submitted ? (
          <button
            type="button"
            disabled={answeredCount < questions.length}
            onClick={() => {
              setSubmitted(true);
              onCompleted(quizKey, score, questions.length, sourceLessonId, title);
            }}
            className="noor-btn-primary min-h-[40px] !px-4 !py-2 !text-xs disabled:opacity-50"
          >
            <i className="ri-check-double-line" />
            {pickT(uiLang, 'Check Answers', 'جوابات چیک کریں', 'تحقق من الإجابات')}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="noor-btn-ghost min-h-[40px] !px-3.5 !py-2 !text-xs"
            >
              <i className="ri-restart-line" />
              {pickT(uiLang, 'Retake Quiz (Saved Separately)', 'دوبارہ حل کریں (نیا ریکارڈ)', 'إعادة الاختبار')}
            </button>
            {percent < 70 && (
              <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                {pickT(
                  uiLang,
                  'Below 70% — added to Topics to Revise.',
                  '۷۰٪ سے کم اسکور کی وجہ سے دہرائی فہرست میں شامل کر دیا گیا۔',
                  'أقل من ٧٠٪ — تمت إضافته لقائمة المراجعة.'
                )}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function TajweedAcademyView({
  uiLang,
  hasChosenLanguage,
  initialLessonId,
  initialStep,
  onConsumeInitialLesson,
  onChangeLanguage,
  onOpenLetterStudio,
  onOpenPracticalVerse,
  onOpenSelfAssessment,
  onRecordingsChange,
  onProgressUpdated,
}: TajweedAcademyViewProps) {
  const { showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [progress, setProgress] = useState<TajweedAcademyProgress>(() => getTajweedProgress());
  const [screen, setScreen] = useState<AcademyScreen>(() => {
    if (initialLessonId) return 'lecture';
    return hasChosenLanguage ? 'levels' : 'language';
  });
  const [selectedLevelId, setSelectedLevelId] = useState<
    'beginner' | 'intermediate' | 'advanced'
  >(() => getTajweedProgress().lastLevelId || 'beginner');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => initialLessonId || getTajweedProgress().lastLessonId || 'fnd-let-1'
  );
  const [lessonStep, setLessonStep] = useState<number>(() =>
    typeof initialStep === 'number'
      ? Math.max(0, Math.min(TOTAL_LESSON_STEPS - 1, initialStep))
      : Math.max(0, Math.min(TOTAL_LESSON_STEPS - 1, getTajweedProgress().lastLessonStep || 0))
  );
  const [selectedTargetIdx, setSelectedTargetIdx] = useState(0);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, number>>({});
  const [showModuleTest, setShowModuleTest] = useState(false);

  // Lesson voice recording & AI check state (Steps 8 & 9)
  const [recState, setRecState] = useState<'idle' | 'listening'>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [micError, setMicError] = useState('');
  const [micFailureReason, setMicFailureReason] = useState<MicFailureReason | null>(null);
  const [lessonRecording, setLessonRecording] = useState<SavedTajweedRecording | null>(null);
  const [lessonRecUrl, setLessonRecUrl] = useState<string>('');
  const [evaluatingRec, setEvaluatingRec] = useState(false);
  const [evalRecError, setEvalRecError] = useState('');
  const [practiceFeedback, setPracticeFeedback] = useState<PracticeAssessmentResult | null>(null);
  const [verseAnalysisFeedback, setVerseAnalysisFeedback] =
    useState<TajweedAnalysisResult | null>(null);

  const lectureTopRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const peakRmsRef = useRef<number>(0);
  const startMsRef = useRef<number>(0);
  const rafRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const syncProgress = (next: TajweedAcademyProgress) => {
    setProgress(next);
    onProgressUpdated?.(next);
  };

  const cleanupMic = () => {
    window.cancelAnimationFrame(rafRef.current);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => void 0);
    audioCtxRef.current = null;
  };

  useEffect(() => {
    return () => {
      try {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
        }
      } catch {
        // ignore
      }
      cleanupMic();
    };
  }, []);

  useEffect(() => {
    if (!lessonRecording) {
      setLessonRecUrl('');
      return;
    }
    const url = URL.createObjectURL(lessonRecording.blob);
    setLessonRecUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [lessonRecording]);

  useEffect(() => {
    if (initialLessonId) {
      const info = findTajweedLesson(initialLessonId);
      if (info) {
        const startStep =
          typeof initialStep === 'number'
            ? Math.max(0, Math.min(TOTAL_LESSON_STEPS - 1, initialStep))
            : getTajweedProgress().lastLessonId === info.lesson.id
              ? Math.max(0, Math.min(TOTAL_LESSON_STEPS - 1, getTajweedProgress().lastLessonStep))
              : 0;
        setActiveLessonId(info.lesson.id);
        setSelectedLevelId(normalizeToThreeLevelId(info.module.levelId));
        setScreen('lecture');
        setLessonStep(startStep);
        setExerciseAnswers({});
        setShowModuleTest(false);
        setSelectedTargetIdx(0);
        setLessonRecording(null);
        setPracticeFeedback(null);
        setVerseAnalysisFeedback(null);
        const updated = recordLessonVisit(getTajweedProgress(), info.lesson.id, startStep);
        syncProgress(updated);
      }
      onConsumeInitialLesson?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLessonId, initialStep]);

  const stats = useMemo(() => computeAcademyStats(progress), [progress]);
  const levelModules = useMemo(() => getModulesByLevel(selectedLevelId), [selectedLevelId]);
  const found = useMemo(() => findTajweedLesson(activeLessonId), [activeLessonId]);
  const activeModule = found?.module ?? ALL_TAJWEED_MODULES[0];
  const activeLesson = found?.lesson ?? ALL_TAJWEED_LESSONS[0];
  const { prev, next } = useMemo(
    () => getAdjacentLessons(activeLesson.id),
    [activeLesson.id]
  );

  const activeStage = getLessonStage(activeLesson, activeModule);
  const stageMeta = TAJWEED_STAGE_META[activeStage];
  const comparison = getLessonComparison(activeLesson);
  const modArabic = MODULE_ARABIC_META[activeModule.id];

  const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(activeLesson.id);
  const isFlaggedRevision = progress.revisionLessonIds.includes(activeLesson.id);

  const practiceItems = useMemo(() => {
    if (activeLesson.practiceTargets && activeLesson.practiceTargets.length > 0) {
      return activeLesson.practiceTargets;
    }
    if (activeLesson.examples.length > 0) {
      return activeLesson.examples.map((ex) => ({
        arabic: ex.arabic,
        translit: ex.translit,
        labelEn: ex.ruleTag,
        labelUr: ex.ruleTagUr,
        labelAr: ex.ruleTagAr || ex.ruleTag,
      }));
    }
    return [
      {
        arabic: comparison.arabicExample || 'بِسْمِ ٱللَّهِ',
        translit: activeLesson.title,
        labelEn: activeLesson.title,
        labelUr: activeLesson.titleUr,
        labelAr: activeLesson.titleAr || activeLesson.title,
      },
    ];
  }, [activeLesson, comparison.arabicExample]);

  const currentPracticeTarget = practiceItems[selectedTargetIdx] ?? practiceItems[0];

  const openLesson = (lessonId: string, step = 0) => {
    const info = findTajweedLesson(lessonId);
    if (!info) return;
    cleanupMic();
    setRecState('idle');
    setActiveLessonId(lessonId);
    setSelectedLevelId(normalizeToThreeLevelId(info.module.levelId));
    setScreen('lecture');
    setLessonStep(step);
    setShowModuleTest(false);
    setExerciseAnswers({});
    setSelectedTargetIdx(0);
    setLessonRecording(null);
    setPracticeFeedback(null);
    setVerseAnalysisFeedback(null);
    setMicError('');
    setEvalRecError('');
    const updated = recordLessonVisit(progress, lessonId, step);
    syncProgress(updated);
    window.setTimeout(() => {
      lectureTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const changeLessonStep = (nextStep: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_LESSON_STEPS - 1, nextStep));
    setLessonStep(clamped);
    syncProgress(saveLastLessonStep(progress, activeLesson.id, clamped));
    window.setTimeout(() => {
      lectureTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleLanguagePick = (chosen: TajweedLearningLanguage) => {
    const updated = setTajweedLearningLanguage(progress, chosen);
    syncProgress(updated);
    onChangeLanguage(chosen);
    setScreen('levels');
  };

  const handleToggleCompleted = () => {
    const nextState = !isCompleted;
    const updated = markLessonCompleted(progress, activeLesson.id, nextState);
    syncProgress(updated);
    showToast(
      nextState
        ? pickT(uiLang, 'Lesson marked completed', 'سبق مکمل قرار دیا گیا', 'تم إكمال الدرس')
        : pickT(uiLang, 'Lesson marked incomplete', 'سبق نامکمل نشان زد کیا گیا', 'تم إلغاء الإكمال')
    );
  };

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
    syncProgress(updated);
  };

  const startLessonMic = async () => {
    setMicError('');
    setMicFailureReason(null);
    setEvalRecError('');

    const diag = await inspectMicrophoneEnvironment();
    if (!diag.isSecureContext || !diag.hasMediaDevices || !diag.hasMediaRecorder) {
      setMicFailureReason('unsupported_browser');
      setMicError(
        pickT(
          uiLang,
          'Microphone unavailable here. Open over HTTPS or upload an audio file.',
          'یہاں مائیکروفون دستیاب نہیں ہے۔ HTTPS پر کھولیں یا آڈیو اپلوڈ کریں۔',
          'الميكروفون غير متاح هنا. افتح عبر HTTPS أو ارفع صوتاً.'
        )
      );
      return;
    }

    try {
      const stream = await acquireMicrophoneStream();
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') await ctx.resume().catch(() => void 0);
        audioCtxRef.current = ctx;
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const timeData = new Uint8Array(analyser.fftSize);
        peakRmsRef.current = 0;
        const tick = () => {
          analyser.getByteTimeDomainData(timeData);
          let sumSq = 0;
          for (let i = 0; i < timeData.length; i += 1) {
            const norm = (timeData[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / timeData.length);
          if (rms > peakRmsRef.current) peakRmsRef.current = rms;
          rafRef.current = window.requestAnimationFrame(tick);
        };
        tick();
      } else {
        peakRmsRef.current = 0.05;
      }

      const mime = selectSupportedAudioMimeType();
      let rec: MediaRecorder;
      try {
        rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      } catch {
        rec = new MediaRecorder(stream);
      }
      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      try {
        rec.start(200);
      } catch {
        rec.start();
      }
      recorderRef.current = rec;
      startMsRef.current = Date.now();
      setElapsedSec(0);
      timerRef.current = window.setInterval(() => {
        setElapsedSec(Math.floor((Date.now() - startMsRef.current) / 1000));
      }, 250);
      setRecState('listening');
    } catch (err) {
      cleanupMic();
      const latestDiag = await inspectMicrophoneEnvironment();
      const classified = classifyMicrophoneError(err, latestDiag);
      setMicFailureReason(classified.reason);
      setMicError(formatMicrophoneErrorMessage(classified.reason, classified.detail, uiLang));
    }
  };

  const saveProcessedLessonClip = async (rawBlob: Blob, fallbackDuration: number) => {
    const processed = await preprocessRecordedAudio(rawBlob);
    const saved: SavedTajweedRecording = {
      id: `lesson-${activeLesson.id}-${Date.now()}`,
      title: `${pickT(uiLang, 'Lesson Practice', 'سبق مشق', 'تدريب درس')}: ${pickT(uiLang, activeLesson.title, activeLesson.titleUr, activeLesson.titleAr)}`,
      surahId: activeLesson.qariDemo?.surahId ?? activeLesson.practicalPracticeTarget?.surahId ?? 1,
      surahName: activeLesson.practicalPracticeTarget?.surahName ?? 'Tajweed Academy',
      ayahNumber: activeLesson.qariDemo?.ayahNum ?? activeLesson.practicalPracticeTarget?.ayahNum ?? activeLesson.lessonNumber,
      verseAr: currentPracticeTarget.arabic,
      sourceMode: 'lesson-practice',
      lessonId: activeLesson.id,
      lessonTitle: activeLesson.title,
      createdAt: Date.now(),
      durationSec: processed.metrics.durationSec || fallbackDuration,
      mimeType: processed.blob.type || 'audio/wav',
      blob: processed.blob,
      audioMetrics: processed.metrics,
    };
    await saveTajweedRecording(saved);
    onRecordingsChange((prev) => [saved, ...prev]);
    setLessonRecording(saved);
    setPracticeFeedback(null);
    setVerseAnalysisFeedback(null);
    showToast(pickT(uiLang, 'Practice recording saved!', 'ریکارڈنگ محفوظ ہو گئی!', 'تم حفظ التسجيل!'));
  };

  const stopLessonMic = async () => {
    const rec = recorderRef.current;
    recorderRef.current = null;
    const elapsedMs = Date.now() - startMsRef.current;
    const peakRms = peakRmsRef.current;

    const finalize = (): Promise<Blob | null> =>
      new Promise((resolve) => {
        if (!rec || rec.state === 'inactive') {
          resolve(chunksRef.current.length > 0 ? new Blob(chunksRef.current) : null);
          return;
        }
        const t = window.setTimeout(() => {
          resolve(
            chunksRef.current.length > 0
              ? new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' })
              : null
          );
        }, 1200);
        rec.onstop = () => {
          window.clearTimeout(t);
          const mime = chunksRef.current[0]?.type || rec.mimeType || 'audio/webm';
          resolve(chunksRef.current.length > 0 ? new Blob(chunksRef.current, { type: mime }) : null);
        };
        try {
          rec.stop();
        } catch {
          window.clearTimeout(t);
          resolve(null);
        }
      });

    const rawBlob = await finalize();
    cleanupMic();
    setRecState('idle');

    if (!rawBlob || rawBlob.size < 500 || elapsedMs < 500) {
      setMicError(
        pickT(
          uiLang,
          'Recording was too short. Recite clearly for at least 1 second.',
          'ریکارڈنگ بہت مختصر تھی۔ کم از کم ۱ سیکنڈ واضح پڑھیں۔',
          'التسجيل قصير جداً.'
        )
      );
      return;
    }

    if (peakRms < 0.0015) {
      setMicError(
        pickT(
          uiLang,
          'Only silence detected. Recite closer to the microphone.',
          'آواز سنائی نہیں دی۔ مائیک کے قریب بولیں۔',
          'لم يلتقط الميكروفون صوتاً.'
        )
      );
      return;
    }

    await saveProcessedLessonClip(rawBlob, Math.max(1, elapsedSec));
  };

  const handleUploadLessonAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await saveProcessedLessonClip(file, 1);
  };

  const evaluateLessonRecording = async () => {
    if (!lessonRecording) return;
    setEvaluatingRec(true);
    setEvalRecError('');
    try {
      const targetWordCount = currentPracticeTarget.arabic.trim().split(/\s+/).filter(Boolean).length;
      if (activeLesson.qariDemo && targetWordCount >= 4) {
        const res = await analyzeTajweedRecording({
          audioBlob: lessonRecording.blob,
          verseAr: currentPracticeTarget.arabic,
          surahId: activeLesson.qariDemo.surahId,
          surahName: activeLesson.title,
          ayahNumber: activeLesson.qariDemo.ayahNum,
          lang: uiLang,
          applicableRules: detectExpectedVerseRules(currentPracticeTarget.arabic),
          audioMetrics: lessonRecording.audioMetrics,
        });
        setVerseAnalysisFeedback(res);
        setPracticeFeedback(null);
        const updatedRec = await updateTajweedRecordingAnalysis(lessonRecording.id, res);
        if (updatedRec) {
          onRecordingsChange((prev) =>
            prev.map((item) => (item.id === updatedRec.id ? updatedRec : item))
          );
          setLessonRecording(updatedRec);
        }
      } else {
        const res = await assessTajweedPracticeRecording({
          audioBlob: lessonRecording.blob,
          targetText: currentPracticeTarget.arabic,
          targetLabel: pickT(
            uiLang,
            currentPracticeTarget.labelEn,
            currentPracticeTarget.labelUr,
            currentPracticeTarget.labelAr
          ),
          practiceKind: activeLesson.practiceKind ?? 'reading',
          lang: uiLang,
          makhrajHint: activeLesson.mouthTongueGuidance,
          audioMetrics: lessonRecording.audioMetrics,
        });
        setPracticeFeedback(res);
        setVerseAnalysisFeedback(null);
        const updatedRec = await updateTajweedPracticeRecordingAssessment(lessonRecording.id, res);
        if (updatedRec) {
          onRecordingsChange((prev) =>
            prev.map((item) => (item.id === updatedRec.id ? updatedRec : item))
          );
          setLessonRecording(updatedRec);
        }
      }
      // Advance directly to Step 9 (AI Assessment)
      changeLessonStep(8);
    } catch (err) {
      setEvalRecError(
        err instanceof Error
          ? err.message
          : pickT(uiLang, 'AI assessment failed. Please retry.', 'تجزیہ نہ ہو سکا، دوبارہ کوشش کریں۔', 'تعذر التقييم.')
      );
    } finally {
      setEvaluatingRec(false);
    }
  };

  const bookmarkedLessons = useMemo(
    () =>
      progress.bookmarkedLessonIds
        .map((id) => findTajweedLesson(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [progress.bookmarkedLessonIds]
  );

  const revisionLessons = useMemo(
    () =>
      progress.revisionLessonIds
        .map((id) => findTajweedLesson(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [progress.revisionLessonIds]
  );

  // 12-Step Labels
  const STEP_LABELS = [
    pickT(uiLang, '1. Intro', '۱. تعارف', '١. تمهيد'),
    pickT(uiLang, '2. Explain', '۲. وضاحت', '٢. شرح'),
    pickT(uiLang, '3. Visual', '۳. مثالیں', '٣. توضيح'),
    pickT(uiLang, '4. Teacher', '۴. استاد آڈیو', '٤. المعلم'),
    pickT(uiLang, '5. Listen', '۵. غور سے سنیں', '٥. استماع'),
    pickT(uiLang, '6. Guided', '۶. رہنمائی مشق', '٦. تدريب موجه'),
    pickT(uiLang, '7. Solo', '۷. خود پڑھیں', '٧. تدريب ذاتي'),
    pickT(uiLang, '8. Record', '۸. ریکارڈنگ', '٨. تسجيل'),
    pickT(uiLang, '9. AI Check', '۹. AI جائزہ', '٩. تقييم'),
    pickT(uiLang, '10. Quiz', '۱۰. مختصر ٹیسٹ', '١٠. اختبار'),
    pickT(uiLang, '11. Coach', '۱۱. فیڈبیک', '١١. توجيه'),
    pickT(uiLang, '12. Done', '۱۲. تکمیل', '١٢. إتمام'),
  ];

  // -------------------------------------------------------------------------
  // STEP 1: LANGUAGE SELECTION SCREEN
  // -------------------------------------------------------------------------
  if (screen === 'language') {
    const langChoices: Array<{
      id: TajweedLearningLanguage;
      native: string;
      sub: string;
      desc: string;
      icon: string;
    }> = [
      {
        id: 'ur',
        native: 'اردو',
        sub: 'Urdu',
        desc: 'نورانی قاعدہ اور مکمل تجوید آسان اردو میں سمجھیں',
        icon: 'ri-translate-2',
      },
      {
        id: 'en',
        native: 'English',
        sub: 'Clear Beginner Guide',
        desc: 'Learn Arabic letters, Noorani reading & Hafs rules step by step',
        icon: 'ri-global-line',
      },
      {
        id: 'ar',
        native: 'العربية',
        sub: 'Arabic',
        desc: 'تعلّم الحروف ومخارجها وأحكام التجويد بشرح عربي ميسّر',
        icon: 'ri-book-open-line',
      },
    ];

    return (
      <section className="noor-card space-y-4 p-4 sm:p-6" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <i className="ri-translate-2 text-2xl" />
          </span>
          <h2 className="mt-2.5 text-lg font-bold text-foreground">
            {pickT(
              uiLang,
              'Choose Your Tajweed Learning Language',
              'تجوید سیکھنے کی زبان منتخب کریں',
              'اختر لغة تعلّم التجويد'
            )}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {pickT(
              uiLang,
              'Switch languages anytime without losing any progress, recordings, or test scores.',
              'آپ کسی بھی وقت پیش رفت یا ریکارڈنگ ضائع کیے بغیر زبان بدل سکتے ہیں۔',
              'يمكنك تغيير اللغة في أي وقت مع الاحتفاظ بتقدمك وتسجيلاتك.'
            )}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3" dir="ltr">
          {langChoices.map((choice) => {
            const active = uiLang === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleLanguagePick(choice.id)}
                className={`flex min-h-[120px] cursor-pointer flex-col justify-between rounded-card border p-4 text-left transition-all hover:border-primary/60 ${
                  active
                    ? 'border-primary bg-primary/10 ring-1 ring-primary'
                    : 'border-border bg-surface/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-bold text-foreground">{choice.native}</span>
                  <i className={`${choice.icon} text-lg text-primary`} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {choice.sub}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{choice.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <div className="min-w-0 max-w-full space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top Academy Bar */}
      <section className="noor-card min-w-0 overflow-hidden p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(
                uiLang,
                "Al-Noor Tajweed Academy · Hafs 'an 'Asim",
                'النور تجوید اکیڈمی · روایتِ حفص عن عاصم',
                'أكاديمية النور للتجويد · رواية حفص عن عاصم'
              )}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
              {pickT(
                uiLang,
                `Lessons ${stats.completedLessons}/${stats.totalLessons} (${stats.overallPercent}%) · Letters: ${stats.lettersMasteredCount}/28`,
                `اسباق: ${stats.completedLessons}/${stats.totalLessons} (${stats.overallPercent}%) · حروف: ${stats.lettersMasteredCount}/28`,
                `الدروس: ${stats.completedLessons}/${stats.totalLessons} (${stats.overallPercent}%) · الحروف: ${stats.lettersMasteredCount}/28`
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setScreen('language')}
              className="min-h-[36px] cursor-pointer rounded-btn border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary/50"
            >
              <i className="ri-translate-2 mr-1 text-primary" />
              {uiLang === 'ur' ? 'اردو' : uiLang === 'ar' ? 'العربية' : 'English'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLetterStudio()}
              className="min-h-[36px] cursor-pointer rounded-btn border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary/50"
            >
              {pickT(uiLang, '28 Letters', '۲۸ حروف', '٢٨ حرفاً')}
            </button>
            <button
              type="button"
              onClick={() => setScreen('levels')}
              className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-xs font-semibold ${
                screen === 'levels' || screen === 'lectures' || screen === 'lecture'
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-foreground'
              }`}
            >
              {pickT(uiLang, 'Levels', 'درجات', 'المستويات')}
            </button>
            <button
              type="button"
              onClick={() => setScreen('bookmarks')}
              className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-xs font-semibold ${
                screen === 'bookmarks'
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-foreground'
              }`}
            >
              <i className="ri-bookmark-line mr-1" />
              ({stats.bookmarkCount})
            </button>
            <button
              type="button"
              onClick={() => setScreen('revision')}
              className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-xs font-semibold ${
                screen === 'revision'
                  ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : 'border-border bg-surface text-foreground'
              }`}
            >
              <i className="ri-refresh-line mr-1" />
              ({stats.revisionCount})
            </button>
            <button
              type="button"
              onClick={() => setScreen('final-exam')}
              className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-xs font-semibold ${
                screen === 'final-exam'
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-foreground'
              }`}
            >
              {pickT(uiLang, 'Theory Exam', 'نظریاتی امتحان', 'اختبار نظري')}
            </button>
          </div>
        </div>

        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${stats.overallPercent}%` }}
          />
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* STEP 2: 3 LEVELS (BEGINNER / INTERMEDIATE / ADVANCED)               */}
      {/* ------------------------------------------------------------------- */}
      {screen === 'levels' && (
        <div className="space-y-4">
          <section className="noor-card flex flex-wrap items-center justify-between gap-3 border border-primary/40 bg-primary/5 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                <i className="ri-bookmark-3-line mr-1" />
                {pickT(uiLang, 'Resume Where You Stopped', 'جہاں چھوڑا تھا وہیں سے جاری رکھیں', 'استأنف من حيث توقفت')}
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-foreground">
                {pickT(
                  uiLang,
                  findTajweedLesson(stats.continueLessonId)?.lesson.title || 'Lesson 1',
                  findTajweedLesson(stats.continueLessonId)?.lesson.titleUr || 'سبق ۱',
                  findTajweedLesson(stats.continueLessonId)?.lesson.titleAr
                )}
              </h3>
              <p className="text-xs text-muted-foreground">
                {getLevelTitle(
                  findTajweedLesson(stats.continueLessonId)?.module.levelId || 'beginner',
                  uiLang
                )}{' '}
                · {STEP_LABELS[stats.lastLessonStep] || STEP_LABELS[0]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openLesson(stats.continueLessonId, stats.lastLessonStep)}
              className="noor-btn-primary min-h-[42px] w-full !px-4 !py-2 !text-xs sm:w-auto"
            >
              <i className="ri-play-circle-line" />
              {pickT(uiLang, 'Resume Lesson', 'سبق کھولیں', 'افتح الدرس')}
            </button>
          </section>

          <div className="grid gap-3.5 md:grid-cols-3">
            {TAJWEED_LEVELS.map((lvl) => {
              const mods = getModulesByLevel(lvl.id);
              const totalL = mods.reduce((s, m) => s + m.lessons.length, 0);
              const doneL = mods.reduce(
                (s, m) =>
                  s + m.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length,
                0
              );
              const pct = totalL > 0 ? Math.round((doneL / totalL) * 100) : 0;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    setSelectedLevelId(normalizeToThreeLevelId(lvl.id));
                    setScreen('lectures');
                  }}
                  className="noor-card group flex min-w-0 cursor-pointer flex-col justify-between p-4 text-start transition-all hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        {pickT(uiLang, `Level ${lvl.order}`, `درجہ ${lvl.order}`, `المستوى ${lvl.order}`)}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-muted-foreground">
                        {doneL}/{totalL}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-foreground">
                      {pickT(uiLang, lvl.title, lvl.titleUr, lvl.titleAr)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {pickT(uiLang, lvl.subtitle, lvl.subtitleUr, lvl.subtitleAr)}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                      <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold text-primary">
                      <span>
                        {mods.length} {pickT(uiLang, 'Units', 'ابواب', 'وحدات')} · {totalL}{' '}
                        {pickT(uiLang, 'Lessons', 'اسباق', 'دروس')}
                      </span>
                      <i className={isRtl ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* STEP 3: LEVEL MODULES & LESSON LIST                                 */}
      {/* ------------------------------------------------------------------- */}
      {screen === 'lectures' && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setScreen('levels')}
              className="noor-btn-ghost min-h-[38px] !px-3 !py-1.5 !text-xs"
            >
              <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              {pickT(uiLang, 'All 3 Levels', 'تینوں درجات', 'كل المستويات')}
            </button>
            <h2 className="text-sm font-bold text-foreground">
              {getLevelTitle(selectedLevelId, uiLang)}
            </h2>
          </div>

          <div className="space-y-3">
            {levelModules.map((mod) => {
              const modDone = mod.lessons.filter((l) =>
                progress.completedLessonIds.includes(l.id)
              ).length;
              const modAr = MODULE_ARABIC_META[mod.id];

              return (
                <section key={mod.id} className="noor-card p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-foreground">
                        {mod.moduleNumber}. {pickT(uiLang, mod.title, mod.titleUr, modAr?.titleAr || mod.titleAr)}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {pickT(uiLang, mod.summary, mod.summaryUr, modAr?.summaryAr || mod.summaryAr)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {mod.isLetterStudioModule && (
                        <button
                          type="button"
                          onClick={() => onOpenLetterStudio()}
                          className="noor-btn-primary min-h-[32px] !px-3 !py-1 !text-[11px]"
                        >
                          <i className="ri-character-recognition-line" />
                          {pickT(uiLang, 'Open All 28 Letters', 'تمام ۲۸ حروف کھولیں', 'فتح الحروف الـ ٢٨')}
                        </button>
                      )}
                      <span className="rounded-btn border border-border bg-surface px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
                        {modDone}/{mod.lessons.length}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {mod.lessons.map((lesson) => {
                      const done = progress.completedLessonIds.includes(lesson.id);
                      const isLast = progress.lastLessonId === lesson.id;
                      const st = TAJWEED_STAGE_META[getLessonStage(lesson, mod)];
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => openLesson(lesson.id, 0)}
                          className={`noor-inset flex min-h-[56px] cursor-pointer items-center justify-between gap-2 p-3 text-start transition-colors hover:border-primary/60 ${
                            isLast ? 'ring-1 ring-primary/50' : ''
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                              <span className="font-bold uppercase tracking-wider text-primary">
                                {pickT(uiLang, st.badgeEn, st.badgeUr, st.badgeAr)}
                              </span>
                              <span className="text-muted-foreground">· {lesson.durationMin}m</span>
                            </div>
                            <p className="mt-0.5 truncate text-xs font-bold text-foreground">
                              {lesson.lessonNumber}.{' '}
                              {pickT(uiLang, lesson.title, lesson.titleUr, lesson.titleAr)}
                            </p>
                          </div>
                          <i
                            className={`text-lg ${
                              done
                                ? 'ri-checkbox-circle-fill text-emerald-500'
                                : 'ri-play-circle-line text-primary'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* STEP 4: 12-STEP BITE-SIZED LESSON STEPPER                           */}
      {/* ------------------------------------------------------------------- */}
      {screen === 'lecture' && (
        <div ref={lectureTopRef} className="min-w-0 max-w-full space-y-3.5">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setScreen('lectures')}
              className="noor-btn-ghost min-h-[38px] !px-3 !py-1.5 !text-xs"
            >
              <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              {pickT(uiLang, 'Back to Units', 'اسباق کی فہرست', 'العودة للدروس')}
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeLesson.letterId && (
                <button
                  type="button"
                  onClick={() => onOpenLetterStudio(activeLesson.letterId)}
                  className="noor-btn-primary min-h-[36px] !px-3 !py-1 !text-[11px]"
                >
                  <i className="ri-character-recognition-line" />
                  {pickT(uiLang, '28 Letter Studio', '۲۸ حروف اسٹوڈیو', 'استوديو الحروف')}
                </button>
              )}
              <button
                type="button"
                onClick={() => syncProgress(toggleLessonBookmark(progress, activeLesson.id))}
                className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-[11px] font-semibold ${
                  isBookmarked
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                }`}
              >
                <i className={isBookmarked ? 'ri-bookmark-fill mr-1' : 'ri-bookmark-line mr-1'} />
                {pickT(uiLang, 'Flag Lesson', 'سبق نشان', 'حفظ')}
              </button>
              <TajweedCollectionButton lesson={activeLesson} uiLang={uiLang} />
              <button
                type="button"
                onClick={() => syncProgress(toggleRevisionTopic(progress, activeLesson.id))}
                className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-[11px] font-semibold ${
                  isFlaggedRevision
                    ? 'border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                }`}
              >
                <i className="ri-refresh-line mr-1" />
                {pickT(uiLang, 'Revise', 'دہرائی', 'مراجعة')}
              </button>
            </div>
          </div>

          {/* Compact Mobile 12-Step Progress Ribbon */}
          <section className="noor-card min-w-0 max-w-full overflow-hidden space-y-2.5 p-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="break-words text-[10px] font-bold uppercase tracking-wider text-primary">
                  {pickT(uiLang, stageMeta.badgeEn, stageMeta.badgeUr, stageMeta.badgeAr)} ·{' '}
                  {pickT(
                    uiLang,
                    `Unit ${activeModule.moduleNumber} · Lesson ${activeLesson.lessonNumber}`,
                    `باب ${activeModule.moduleNumber} · سبق ${activeLesson.lessonNumber}`,
                    `الوحدة ${activeModule.moduleNumber} · الدرس ${activeLesson.lessonNumber}`
                  )}
                </p>
                <h2 className="mt-0.5 break-words text-base font-bold leading-snug text-foreground sm:text-lg">
                  {pickT(uiLang, activeLesson.title, activeLesson.titleUr, activeLesson.titleAr)}
                </h2>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-bold tabular-nums text-primary">
                {pickT(uiLang, `Step ${lessonStep + 1} / 12`, `مرحلہ ${lessonStep + 1} / ۱۲`, `الخطوة ${lessonStep + 1} / ١٢`)}
              </span>
            </div>

            <div className="thin-scroll flex w-full max-w-full items-center gap-1.5 overflow-x-auto overscroll-x-contain pb-1.5">
              {STEP_LABELS.map((lbl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => changeLessonStep(idx)}
                  className={`shrink-0 whitespace-nowrap cursor-pointer rounded-btn border px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                    lessonStep === idx
                      ? 'border-primary bg-primary text-primary-foreground'
                      : idx < lessonStep
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </section>

          {/* Active Step Card */}
          <article className="noor-card space-y-4 p-4 sm:p-5">
            {/* STEP 1: INTRODUCTION */}
            {lessonStep === 0 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 1 · Introduction & Goals', 'مرحلہ ۱ · تعارف اور مقاصد', 'الخطوة ١ · المقدمة والأهداف')}
                </span>
                <div className="noor-inset p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {pickT(uiLang, 'What You Will Master', 'اس سبق میں آپ کیا سیکھیں گے', 'أهداف هذا الدرس')}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-foreground">
                    {(uiLang === 'ur'
                      ? activeLesson.objectivesUr
                      : uiLang === 'ar' && activeLesson.objectivesAr
                        ? activeLesson.objectivesAr
                        : activeLesson.objectives
                    ).map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <i className="ri-check-line mt-0.5 shrink-0 text-primary" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {pickT(uiLang, activeModule.summary, activeModule.summaryUr, modArabic?.summaryAr || activeModule.summaryAr)}
                </p>
              </div>
            )}

            {/* STEP 2: SIMPLE EXPLANATION */}
            {lessonStep === 1 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 2 · Simple Explanation', 'مرحلہ ۲ · آسان وضاحت', 'الخطوة ٢ · الشرح الميسر')}
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  {pickT(uiLang, activeLesson.explanation, activeLesson.explanationUr, activeLesson.explanationAr)}
                </p>
                <div className="rounded-xl border border-primary/35 bg-primary/5 p-3.5 text-xs leading-relaxed">
                  <p className="font-bold text-primary">
                    <i className="ri-sound-module-line mr-1" />
                    {pickT(uiLang, 'Mouth & Tongue Placement', 'منہ اور زبان کی رہنمائی', 'موضع النطق')}
                  </p>
                  <p className="mt-1.5 text-foreground">
                    {pickT(
                      uiLang,
                      activeLesson.mouthTongueGuidance,
                      activeLesson.mouthTongueGuidanceUr,
                      activeLesson.mouthTongueGuidanceAr
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3: VISUAL DEMONSTRATION & CONTRAST */}
            {lessonStep === 2 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 3 · Visual Demonstration & Contrast', 'مرحلہ ۳ · بصری مثالیں اور درست بمقابلہ غلط', 'الخطوة ٣ · التوضيح البصري والمقارنة')}
                </span>

                {activeLesson.examples.length > 0 && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {activeLesson.examples.map((ex, idx) => (
                      <div key={idx} className="noor-inset p-3 text-xs">
                        <div className="flex items-center justify-between gap-2 text-[10px]">
                          <span className="font-bold text-primary">
                            {pickT(uiLang, ex.ruleTag, ex.ruleTagUr, ex.ruleTagAr)}
                          </span>
                          <span className="text-muted-foreground">{ex.surahRef}</span>
                        </div>
                        <p className="font-arabic mt-2 text-center text-2xl leading-[2] text-foreground" dir="rtl">
                          {formatQuranArabicDisplay(ex.arabic)}
                        </p>
                        <p className="text-[11px] font-medium text-foreground">{ex.translit}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {pickT(uiLang, ex.meaning, ex.meaningUr, ex.meaningAr)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <TajweedDiagrams
                  type={activeLesson.diagramType}
                  focusRegion={activeLesson.diagramFocusRegion}
                />

                <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                    <p className="font-bold text-emerald-700 dark:text-emerald-300">
                      <i className="ri-checkbox-circle-fill mr-1" />
                      {pickT(uiLang, 'Correct Way', 'درست طریقہ', 'النطق الصحيح')}
                    </p>
                    <p className="mt-1 text-foreground">
                      {pickT(uiLang, comparison.correctEn, comparison.correctUr, comparison.correctAr)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
                    <p className="font-bold text-rose-700 dark:text-rose-300">
                      <i className="ri-close-circle-fill mr-1" />
                      {pickT(uiLang, 'Common Mistake', 'عام غلطی', 'الخطأ الشائع')}
                    </p>
                    <p className="mt-1 text-foreground">
                      {pickT(uiLang, comparison.incorrectEn, comparison.incorrectUr, comparison.incorrectAr)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: TEACHER DEMONSTRATION */}
            {lessonStep === 3 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 4 · Teacher Audio Demonstration', 'مرحلہ ۴ · استاد / قاری کی مثالی آواز', 'الخطوة ٤ · نموذج المعلم الصوتي')}
                </span>
                {activeLesson.qariDemo ? (
                  <div className="space-y-2.5">
                    <TajweedAudioControls
                      mode="qari"
                      surahId={activeLesson.qariDemo.surahId}
                      ayahNum={activeLesson.qariDemo.ayahNum}
                      defaultSpeed={0.75}
                      uiLang={uiLang}
                      label={pickT(
                        uiLang,
                        activeLesson.qariDemo.label,
                        activeLesson.qariDemo.labelUr,
                        activeLesson.qariDemo.labelAr
                      )}
                    />
                    <QariWordStrip
                      surahId={activeLesson.qariDemo.surahId}
                      ayahNum={activeLesson.qariDemo.ayahNum}
                      uiLang={uiLang}
                    />
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <TajweedAudioControls
                      mode="tts"
                      ttsText={currentPracticeTarget.arabic}
                      ttsHint={activeLesson.title}
                      defaultSpeed={0.75}
                      uiLang={uiLang}
                      label={pickT(
                        uiLang,
                        `Teacher Sound Guide: ${currentPracticeTarget.arabic}`,
                        `صوتی رہنمائی: ${currentPracticeTarget.arabic}`,
                        `النطق النموذجي: ${currentPracticeTarget.arabic}`
                      )}
                    />
                  </div>
                )}

                {activeLesson.commonMistakes.length > 0 && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs">
                    <p className="font-bold text-amber-700 dark:text-amber-300">
                      {pickT(uiLang, 'What to Watch Out For:', 'سننے میں ان باتوں پر دھیان دیں:', 'انتبه أثناء الاستماع:')}
                    </p>
                    <ul className="mt-1 space-y-1 text-foreground">
                      {(uiLang === 'ur'
                        ? activeLesson.commonMistakesUr
                        : uiLang === 'ar' && activeLesson.commonMistakesAr
                          ? activeLesson.commonMistakesAr
                          : activeLesson.commonMistakes
                      ).map((m, i) => (
                        <li key={i}>• {m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: LISTEN CAREFULLY */}
            {lessonStep === 4 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 5 · Listen Carefully (Ear Training)', 'مرحلہ ۵ · غور سے سنیں اور پہچانیں', 'الخطوة ٥ · استمع جيداً (تدريب السمع)')}
                </span>
                <p className="text-xs text-muted-foreground">
                  {pickT(
                    uiLang,
                    'Play the example slowly (0.75x) and then at natural speed (1x). Train your ear before speaking.',
                    'بولنے سے پہلے آواز کو آہستہ (0.75x) اور عام رفتار (1x) پر بار بار سن کر فرق محسوس کریں۔',
                    'استمع للنطق ببطء ثم بالسرعة الطبيعية لتدريب أذنك قبل التلاوة.'
                  )}
                </p>
                <div className="space-y-2">
                  {practiceItems.map((item, i) => (
                    <div key={i} className="noor-inset flex flex-wrap items-center justify-between gap-2 p-3">
                      <span className="font-arabic text-2xl text-foreground" dir="rtl">
                        {formatQuranArabicDisplay(item.arabic)}
                      </span>
                      <div className="w-full sm:w-auto sm:min-w-[240px]">
                        <TajweedAudioControls
                          mode={activeLesson.qariDemo && practiceItems.length === 1 ? 'qari' : 'tts'}
                          surahId={activeLesson.qariDemo?.surahId}
                          ayahNum={activeLesson.qariDemo?.ayahNum}
                          ttsText={item.arabic}
                          defaultSpeed={0.75}
                          uiLang={uiLang}
                          label={pickT(uiLang, item.labelEn, item.labelUr, item.labelAr)}
                          compact
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 6: GUIDED PRACTICE */}
            {lessonStep === 5 && (
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 6 · Guided Practice', 'مرحلہ ۶ · رہنمائی کے ساتھ مشق', 'الخطوة ٦ · التدريب الموجه')}
                </span>
                {activeLesson.exercise.items.length > 0 ? (
                  activeLesson.exercise.items.map((item) => {
                    const chosen = exerciseAnswers[item.id];
                    const isAnswered = typeof chosen === 'number';
                    const opts =
                      uiLang === 'ur' && item.optionsUr
                        ? item.optionsUr
                        : uiLang === 'ar' && item.optionsAr
                          ? item.optionsAr
                          : item.options;

                    return (
                      <div key={item.id} className="noor-inset space-y-2 p-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-foreground">
                            {pickT(uiLang, item.prompt, item.promptUr, item.promptAr)}
                          </p>
                          <span className="font-arabic text-xl text-primary" dir="rtl">
                            {formatQuranArabicDisplay(item.arabic)}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {opts.map((opt, idx) => {
                            const right = idx === item.correctIndex;
                            const picked = chosen === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setExerciseAnswers((prevA) => ({ ...prevA, [item.id]: idx }));
                                  if (right) {
                                    syncProgress(markExerciseCompleted(progress, item.id));
                                  }
                                }}
                                className={`flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start transition-colors ${
                                  isAnswered
                                    ? right
                                      ? 'border-emerald-500/60 bg-emerald-500/15 font-semibold text-foreground'
                                      : picked
                                        ? 'border-rose-500/60 bg-rose-500/15 text-foreground'
                                        : 'border-border bg-card text-muted-foreground'
                                    : 'border-border bg-card text-foreground hover:border-primary/50'
                                }`}
                              >
                                <span className="min-w-0 flex-1 break-words">{opt}</span>
                                {isAnswered && right && (
                                  <i className="ri-checkbox-circle-fill shrink-0 text-emerald-500" />
                                )}
                                {isAnswered && picked && !right && (
                                  <i className="ri-close-circle-fill shrink-0 text-rose-500" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {isAnswered && (
                          <p className="border-t border-border/60 pt-1.5 text-[11px] text-muted-foreground">
                            {pickT(uiLang, item.explanation, item.explanationUr, item.explanationAr)}
                          </p>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {pickT(uiLang, 'Proceed to Independent Practice next.', 'اب خود بول کر مشق کرنے کے لیے اگلے مرحلے پر جائیں۔', 'انتقل للتدريب الذاتي.')}
                  </p>
                )}
              </div>
            )}

            {/* STEP 7: INDEPENDENT PRACTICE */}
            {lessonStep === 6 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 7 · Independent Aloud Practice', 'مرحلہ ۷ · خود بلند آواز سے پڑھنے کی مشق', 'الخطوة ٧ · التدريب الذاتي')}
                </span>
                <p className="text-xs text-muted-foreground">
                  {pickT(
                    uiLang,
                    'Select the word or phrase you want to practice and recite it aloud 3 times smoothly before recording.',
                    'نیچے سے کوئی لفظ یا مثال منتخب کر کے ریکارڈنگ سے پہلے ۳ بار واضح آواز میں دہرائیں۔',
                    'اختر المثال الذي تريد التدرب عليه واقرأه ٣ مرات بوضوح قبل التسجيل.'
                  )}
                </p>
                <div className="flex flex-wrap gap-2" dir="rtl">
                  {practiceItems.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedTargetIdx(idx)}
                      className={`min-h-[46px] cursor-pointer rounded-xl border px-3.5 py-2 transition-colors ${
                        selectedTargetIdx === idx
                          ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary'
                          : 'border-border bg-surface text-foreground hover:border-primary/50'
                      }`}
                    >
                      <span className="font-arabic text-2xl">
                        {formatQuranArabicDisplay(item.arabic)}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="noor-inset p-4 text-center space-y-1.5">
                  <p className="font-arabic text-3xl leading-[2.1] text-foreground" dir="rtl">
                    {formatQuranArabicDisplay(currentPracticeTarget.arabic)}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    {currentPracticeTarget.translit}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 8: VOICE RECORDING */}
            {lessonStep === 7 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 8 · Voice Recording', 'مرحلہ ۸ · اپنی آواز ریکارڈ کریں', 'الخطوة ٨ · التسجيل الصوتي')}
                </span>
                <div className="noor-inset p-4 text-center space-y-2">
                  <p className="text-[11px] font-semibold text-primary">
                    {pickT(uiLang, 'Recite Clearly:', 'صاف آواز میں پڑھیں:', 'اقرأ بوضوح:')}
                  </p>
                  <p className="font-arabic text-3xl leading-[2.1] text-foreground" dir="rtl">
                    {formatQuranArabicDisplay(currentPracticeTarget.arabic)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {recState === 'idle' ? (
                    <>
                      <button
                        type="button"
                        disabled={evaluatingRec}
                        onClick={() => void startLessonMic()}
                        className="noor-btn-primary min-h-[44px] !px-5 !py-2.5 !text-xs"
                      >
                        <i className="ri-mic-2-line" />
                        {lessonRecording
                          ? pickT(uiLang, 'Re-Record', 'دوبارہ ریکارڈ کریں', 'إعادة التسجيل')
                          : pickT(uiLang, 'Start Recording', 'ریکارڈنگ شروع کریں', 'ابدأ التسجيل')}
                      </button>
                      <button
                        type="button"
                        disabled={evaluatingRec}
                        onClick={() => fileInputRef.current?.click()}
                        className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                      >
                        <i className="ri-upload-2-line" />
                        {pickT(uiLang, 'Upload Audio', 'اپلوڈ', 'رفع صوت')}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void stopLessonMic()}
                      className="min-h-[44px] cursor-pointer rounded-btn bg-rose-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
                    >
                      <i className="ri-stop-circle-line mr-1.5" />
                      {pickT(uiLang, 'Stop & Save', 'روکیں اور محفوظ کریں', 'إيقاف وحفظ')} ({elapsedSec}s)
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  className="hidden"
                  onChange={handleUploadLessonAudio}
                />

                {lessonRecUrl && (
                  <div className="space-y-2.5 rounded-xl border border-border bg-surface/60 p-3">
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <i className="ri-checkbox-circle-fill mr-1" />
                      {pickT(uiLang, 'Saved! Listen back & submit for AI assessment:', 'محفوظ ہو گئی! سنیں اور AI تجزیہ کے لیے بھیجیں:', 'تم الحفظ! استمع وأرسل للتقييم:')}
                    </p>
                    <audio controls src={lessonRecUrl} className="h-9 w-full">
                      <track kind="captions" />
                    </audio>
                    <button
                      type="button"
                      disabled={evaluatingRec}
                      onClick={() => void evaluateLessonRecording()}
                      className="noor-btn-primary min-h-[42px] w-full !text-xs"
                    >
                      {evaluatingRec ? (
                        <>
                          <i className="ri-loader-4-line animate-spin" />
                          {pickT(uiLang, 'Analyzing Recording…', 'تجزیہ جاری ہے…', 'جارٍ التحليل…')}
                        </>
                      ) : (
                        <>
                          <i className="ri-sparkling-2-line" />
                          {pickT(uiLang, 'Submit for AI Assessment (Step 9)', 'AI تجزیہ کے لیے بھیجیں (مرحلہ ۹)', 'إرسال للتقييم الذكي')}
                        </>
                      )}
                    </button>
                  </div>
                )}

                {micError && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-foreground">
                    <p>{micError}</p>
                    {(micFailureReason === 'iframe_policy_blocked' ||
                      micFailureReason === 'permission_denied') &&
                      (isNativeOrFileShell() && micFailureReason === 'permission_denied' ? (
                        <button
                          type="button"
                          onClick={() => void openNativeAppPermissionSettings()}
                          className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-btn bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground"
                        >
                          <i className="ri-settings-3-line" />
                          {pickT(uiLang, 'Open App Settings', 'ایپ سیٹنگز کھولیں', 'فتح إعدادات التطبيق')}
                        </button>
                      ) : (
                        <a
                          href={typeof window !== 'undefined' ? window.location.href : '/features/tajweed'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 rounded-btn bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground"
                        >
                          <i className="ri-external-link-line" />
                          {pickT(uiLang, 'Open Standalone Tab', 'الگ ٹیب میں کھولیں', 'فتح في تبويب مستقل')}
                        </a>
                      ))}
                  </div>
                )}
                {evalRecError && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                    {evalRecError}
                  </div>
                )}
              </div>
            )}

            {/* STEP 9: AI ASSESSMENT */}
            {lessonStep === 8 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 9 · AI Pronunciation Feedback', 'مرحلہ ۹ · AI تلاوت جائزہ', 'الخطوة ٩ · التقييم الذكي')}
                </span>
                {practiceFeedback ? (
                  <div
                    className={`rounded-xl border p-4 text-xs space-y-2 ${
                      practiceFeedback.status === 'correct'
                        ? 'border-emerald-500/50 bg-emerald-500/12'
                        : practiceFeedback.status === 'unable_to_assess' || practiceFeedback.needsTeacherReview
                          ? 'border-amber-500/50 bg-amber-500/12'
                          : 'border-rose-500/50 bg-rose-500/10'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-foreground">
                        {practiceFeedback.status === 'correct'
                          ? pickT(uiLang, 'Accurate Pronunciation', 'درست ادائیگی', 'نطق صحيح')
                          : practiceFeedback.status === 'unable_to_assess'
                            ? pickT(uiLang, 'Unable to Assess — Needs Teacher Review', 'یقینی تجزیہ ممکن نہیں — استاد سے تصحیح کرائیں', 'تعذر التقييم — يحتاج لمراجعة معلم')
                            : pickT(uiLang, 'Needs Practice', 'مزید مشق درکار', 'يحتاج لمزيد من التدريب')}
                      </span>
                      <span className="rounded-btn border border-border bg-card px-2 py-0.5 text-[10px] font-bold">
                        {practiceFeedback.confidence}% · {practiceFeedback.audioQuality}
                      </span>
                    </div>
                    <p className="text-foreground">
                      {pickT(uiLang, practiceFeedback.observedSoundEn, practiceFeedback.observedSoundUr, practiceFeedback.observedSoundAr)}
                    </p>
                    <p className="text-foreground">
                      {pickT(uiLang, practiceFeedback.feedbackEn, practiceFeedback.feedbackUr, practiceFeedback.feedbackAr)}
                    </p>
                    <p className="text-muted-foreground">
                      <strong className="text-primary">{pickT(uiLang, 'How to fix: ', 'اصلاح: ', 'التصحيح: ')}</strong>
                      {pickT(uiLang, practiceFeedback.howToFixEn, practiceFeedback.howToFixUr, practiceFeedback.howToFixAr)}
                    </p>
                    {practiceFeedback.needsTeacherReview && (
                      <p className="rounded-lg border border-amber-500/40 bg-card/70 px-2.5 py-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        <i className="ri-user-voice-line mr-1" />
                        {pickT(uiLang, 'Flagged: Needs Teacher Review', 'نشان زد: استاد سے تصحیح درکار', 'يحتاج لمراجعة معلم')}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => changeLessonStep(7)}
                      className="noor-btn-ghost mt-2 !px-3.5 !py-1.5 !text-xs"
                    >
                      <i className="ri-restart-line" />
                      {pickT(uiLang, 'Record Again', 'دوبارہ ریکارڈ کریں', 'تسجيل جديد')}
                    </button>
                  </div>
                ) : verseAnalysisFeedback && lessonRecording ? (
                  <TajweedAnalysisReport
                    recording={lessonRecording}
                    analysis={verseAnalysisFeedback}
                    uiLang={uiLang}
                    onPracticeAgain={() => changeLessonStep(7)}
                  />
                ) : (
                  <div className="noor-inset p-4 text-center text-xs space-y-2.5">
                    <p className="text-muted-foreground">
                      {pickT(
                        uiLang,
                        'Record or upload your voice in Step 8 first, then submit it for AI feedback.',
                        'پہلے مرحلہ ۸ میں اپنی آواز ریکارڈ کر کے AI جانچ کے لیے بھیجیں۔',
                        'سجّل صوتك في الخطوة ٨ أولاً ثم أرسله للتقييم.'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => changeLessonStep(7)}
                      className="noor-btn-primary !px-4 !py-2 !text-xs"
                    >
                      {pickT(uiLang, 'Go to Step 8 (Record)', 'مرحلہ ۸ (ریکارڈنگ) کھولیں', 'الانتقال للتسجيل')}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* STEP 10: SHORT QUIZ */}
            {lessonStep === 9 && (
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 10 · Short Quiz', 'مرحلہ ۱۰ · مختصر کوئز', 'الخطوة ١٠ · اختبار قصير')}
                </span>
                {activeLesson.quiz.length > 0 ? (
                  <QuizRunner
                    key={`quiz-${activeLesson.id}`}
                    quizKey={`lesson:${activeLesson.id}`}
                    title={pickT(
                      uiLang,
                      `Lesson ${activeLesson.lessonNumber}: ${activeLesson.title}`,
                      `سبق ${activeLesson.lessonNumber}: ${activeLesson.titleUr}`,
                      `الدرس ${activeLesson.lessonNumber}`
                    )}
                    questions={activeLesson.quiz}
                    sourceLessonId={activeLesson.id}
                    uiLang={uiLang}
                    onCompleted={handleQuizComplete}
                    onReviewLesson={(lessonRefId) => openLesson(lessonRefId, 1)}
                  />
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {pickT(uiLang, 'No quiz in this lesson — advance to Feedback.', 'اس سبق میں کوئز نہیں — اگلے مرحلے پر جائیں۔', 'لا يوجد اختبار لهذا الدرس.')}
                  </p>
                )}

                {activeModule.moduleTest.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowModuleTest((s) => !s)}
                      className="noor-btn-ghost min-h-[40px] w-full justify-between !px-3.5 !py-2 !text-xs"
                    >
                      <span>
                        <i className="ri-award-line mr-1.5 text-primary" />
                        {pickT(
                          uiLang,
                          `Unit ${activeModule.moduleNumber} Mastery Quiz`,
                          `باب ${activeModule.moduleNumber} کا مکمل جائزہ کوئز`,
                          `اختبار الوحدة ${activeModule.moduleNumber}`
                        )}
                      </span>
                      <i className={showModuleTest ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} />
                    </button>
                    {showModuleTest && (
                      <QuizRunner
                        key={`mod-test-${activeModule.id}`}
                        quizKey={`module:${activeModule.id}`}
                        title={pickT(
                          uiLang,
                          `Unit ${activeModule.moduleNumber}: ${activeModule.title}`,
                          `باب ${activeModule.moduleNumber}: ${activeModule.titleUr}`,
                          `اختبار الوحدة ${activeModule.moduleNumber}`
                        )}
                        questions={activeModule.moduleTest}
                        uiLang={uiLang}
                        onCompleted={handleQuizComplete}
                        onReviewLesson={(lessonRefId) => openLesson(lessonRefId, 1)}
                      />
                    )}
                  </div>
                )}
              </div>
            )}

            {/* STEP 11: FEEDBACK & AI TUTOR Q&A */}
            {lessonStep === 10 && (
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Step 11 · Summary Feedback & Ask Tutor', 'مرحلہ ۱۱ · خلاصہ اور استاد سے سوال', 'الخطوة ١١ · الملخص وسؤال المعلم')}
                </span>
                <div className="noor-inset p-3.5 text-xs space-y-2">
                  <p className="font-bold text-foreground">
                    {pickT(uiLang, 'Latest Quiz Record:', 'آخری کوئز اسکور:', 'آخر نتيجة اختبار:')}
                  </p>
                  {progress.quizResults[`lesson:${activeLesson.id}`] ? (
                    <p className="text-primary font-semibold tabular-nums">
                      {progress.quizResults[`lesson:${activeLesson.id}`].score}/
                      {progress.quizResults[`lesson:${activeLesson.id}`].total} (
                      {progress.quizResults[`lesson:${activeLesson.id}`].percent}%)
                    </p>
                  ) : (
                    <p className="text-muted-foreground">
                      {pickT(uiLang, 'Not attempted yet — you can complete Step 10 anytime.', 'ابھی کوئز حل نہیں ہوا — آپ مرحلہ ۱۰ میں حل کر سکتے ہیں۔', 'لم تحل الاختبار بعد.')}
                    </p>
                  )}
                </div>

                {activeLesson.practicalPracticeTarget && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPracticalVerse(
                        activeLesson.practicalPracticeTarget!.surahId,
                        activeLesson.practicalPracticeTarget!.ayahNum
                      )
                    }
                    className="noor-btn-ghost w-full justify-between !px-3.5 !py-2.5 !text-xs"
                  >
                    <span>
                      <i className="ri-book-read-line mr-1.5 text-primary" />
                      {pickT(
                        uiLang,
                        `Open Full Ayah Practice (${activeLesson.practicalPracticeTarget.surahName} ${activeLesson.practicalPracticeTarget.surahId}:${activeLesson.practicalPracticeTarget.ayahNum})`,
                        'مکمل آیت ٹیسٹ کھولیں',
                        'فتح التدريب بالآية'
                      )}
                    </span>
                    <i className={isRtl ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} />
                  </button>
                )}

                <TajweedAssistantPanel
                  activeModule={activeModule}
                  activeLesson={activeLesson}
                  uiLang={uiLang}
                />
              </div>
            )}

            {/* STEP 12: LESSON COMPLETION */}
            {lessonStep === 11 && (
              <div className="space-y-4 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <i className={isCompleted ? 'ri-checkbox-circle-fill text-2xl' : 'ri-award-line text-2xl'} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    {pickT(uiLang, 'Step 12 · Lesson Completion', 'مرحلہ ۱۲ · سبق کی تکمیل', 'الخطوة ١٢ · إتمام الدرس')}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {pickT(
                      uiLang,
                      'Mark this lesson completed to update your Progress Tracker, or move directly to the next lesson.',
                      'اپنی پیش رفت اپڈیٹ کرنے کے لیے اس سبق کو مکمل قرار دیں یا اگلے سبق پر جائیں۔',
                      'حدّد الدرس كمكتمل لتحديث تقدمك أو انتقل للدرس التالي.'
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleCompleted}
                    className={`min-h-[42px] cursor-pointer rounded-btn px-5 py-2 text-xs font-bold transition-colors ${
                      isCompleted
                        ? 'border border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'noor-btn-primary'
                    }`}
                  >
                    <i className={isCompleted ? 'ri-checkbox-circle-fill mr-1' : 'ri-check-line mr-1'} />
                    {isCompleted
                      ? pickT(uiLang, 'Completed', 'مکمل ہو گیا', 'مكتمل')
                      : pickT(uiLang, 'Mark Lesson Completed', 'سبق مکمل کریں', 'إتمام الدرس')}
                  </button>
                  {next && (
                    <button
                      type="button"
                      onClick={() => openLesson(next.id, 0)}
                      className="noor-btn-ghost min-h-[42px] !px-4 !py-2 !text-xs"
                    >
                      {pickT(uiLang, 'Start Next Lesson', 'اگلا سبق شروع کریں', 'ابدأ الدرس التالي')}
                      <i className={isRtl ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Step-by-Step Prev / Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
              <button
                type="button"
                disabled={lessonStep === 0}
                onClick={() => changeLessonStep(lessonStep - 1)}
                className="noor-btn-ghost min-h-[40px] !px-3.5 !py-2 !text-xs disabled:opacity-40"
              >
                <i className={isRtl ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} />
                {pickT(uiLang, 'Previous Step', 'پچھلا مرحلہ', 'الخطوة السابقة')}
              </button>

              {lessonStep < TOTAL_LESSON_STEPS - 1 ? (
                <button
                  type="button"
                  onClick={() => changeLessonStep(lessonStep + 1)}
                  className="noor-btn-primary min-h-[40px] !px-4 !py-2 !text-xs"
                >
                  {pickT(uiLang, 'Next Step', 'اگلا مرحلہ', 'الخطوة التالية')}
                  <i className={isRtl ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!next}
                  onClick={() => next && openLesson(next.id, 0)}
                  className="noor-btn-primary min-h-[40px] !px-4 !py-2 !text-xs disabled:opacity-40"
                >
                  {pickT(uiLang, 'Next Lesson', 'اگلا سبق', 'الدرس التالي')}
                  <i className={isRtl ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
                </button>
              )}
            </div>
          </article>

          {/* Bottom Lesson Navigation Strip */}
          <div className="noor-card flex flex-wrap items-center justify-between gap-2 p-3">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && openLesson(prev.id, 0)}
              className="noor-btn-ghost min-h-[38px] !px-3 !py-1.5 !text-xs disabled:opacity-40"
            >
              <i className={isRtl ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} />
              {pickT(uiLang, 'Prev Lesson', 'پچھلا سبق', 'الدرس السابق')}
            </button>
            <button
              type="button"
              onClick={handleToggleCompleted}
              className={`min-h-[38px] cursor-pointer rounded-btn px-3.5 py-1.5 text-xs font-bold ${
                isCompleted
                  ? 'border border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border border-border bg-surface text-foreground hover:border-primary/50'
              }`}
            >
              <i className={isCompleted ? 'ri-checkbox-circle-fill mr-1' : 'ri-check-line mr-1'} />
              {isCompleted
                ? pickT(uiLang, 'Completed', 'مکمل', 'مكتمل')
                : pickT(uiLang, 'Mark Complete', 'مکمل کریں', 'إتمام')}
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && openLesson(next.id, 0)}
              className="noor-btn-ghost min-h-[38px] !px-3 !py-1.5 !text-xs disabled:opacity-40"
            >
              {pickT(uiLang, 'Next Lesson', 'اگلا سبق', 'الدرس التالي')}
              <i className={isRtl ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
            </button>
          </div>
        </div>
      )}

      {/* BOOKMARKS / REVISION / FINAL THEORY EXAM */}
      {screen === 'bookmarks' && (
        <section className="noor-card p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-foreground">
              {pickT(uiLang, 'Bookmarked Lessons', 'محفوظ شدہ اسباق', 'الدروس المحفوظة')}
            </h3>
            <button
              type="button"
              onClick={() => setScreen('levels')}
              className="noor-btn-ghost !px-2.5 !py-1 !text-xs"
            >
              {pickT(uiLang, 'Back', 'واپس', 'رجوع')}
            </button>
          </div>
          {bookmarkedLessons.length === 0 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              {pickT(
                uiLang,
                'Tap Save on any lesson to bookmark it here.',
                'کسی بھی سبق پر محفوظ کا بٹن دبا کر یہاں شامل کریں۔',
                'اضغط على حفظ في أي درس لإضافته هنا.'
              )}
            </p>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {bookmarkedLessons.map(({ module: mod, lesson }) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => openLesson(lesson.id, 0)}
                  className="noor-inset cursor-pointer p-3 text-start transition-colors hover:border-primary/50"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Unit {mod.moduleNumber} · Lesson {lesson.lessonNumber}
                  </span>
                  <p className="mt-0.5 text-xs font-bold text-foreground">
                    {pickT(uiLang, lesson.title, lesson.titleUr, lesson.titleAr)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {screen === 'revision' && (
        <section className="noor-card p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-foreground">
              {pickT(uiLang, 'Topics Flagged for Revision', 'دہرائی کے موضوعات', 'دروس للمراجعة')}
            </h3>
            <button
              type="button"
              onClick={() => setScreen('levels')}
              className="noor-btn-ghost !px-2.5 !py-1 !text-xs"
            >
              {pickT(uiLang, 'Back', 'واپس', 'رجوع')}
            </button>
          </div>
          {revisionLessons.length === 0 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              {pickT(
                uiLang,
                'No topics flagged for revision yet.',
                'ابھی کوئی موضوع دہرائی کے لیے نشان زد نہیں ہے۔',
                'لا توجد دروس محددة للمراجعة.'
              )}
            </p>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {revisionLessons.map(({ module: mod, lesson }) => (
                <div
                  key={lesson.id}
                  className="noor-inset flex items-center justify-between gap-2 p-3"
                >
                  <button
                    type="button"
                    onClick={() => openLesson(lesson.id, 0)}
                    className="min-w-0 flex-1 cursor-pointer text-start"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Unit {mod.moduleNumber} · Lesson {lesson.lessonNumber}
                    </span>
                    <p className="truncate text-xs font-bold text-foreground">
                      {pickT(uiLang, lesson.title, lesson.titleUr, lesson.titleAr)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => syncProgress(toggleRevisionTopic(progress, lesson.id, false))}
                    className="cursor-pointer rounded-btn border border-border bg-card px-2 py-1 text-[10px] font-semibold text-muted-foreground hover:text-foreground"
                  >
                    {pickT(uiLang, 'Clear', 'ہٹائیں', 'إزالة')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {screen === 'final-exam' && (
        <div className="space-y-4">
          <section className="noor-card p-4 text-xs leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {pickT(uiLang, 'Theory Exam & Final Assessment', 'جامع نظریاتی امتحان', 'الاختبار الشامل')}
                </p>
                <h3 className="mt-0.5 text-sm font-bold text-foreground">
                  {pickT(
                    uiLang,
                    'Complete Tajweed Theory Quiz (15 Cross-Unit Questions)',
                    'مکمل نصاب کا نظریاتی و عملی جائزہ',
                    'اختبار شامل لجميع وحدات التجويد'
                  )}
                </h3>
              </div>
              <button
                type="button"
                onClick={onOpenSelfAssessment}
                className="noor-btn-primary !px-3.5 !py-2 !text-xs"
              >
                <i className="ri-award-line" />
                {pickT(uiLang, 'Open Final Recitation Exam', 'عملی حتمی امتحان کھولیں', 'التقييم الصوتي الشامل')}
              </button>
            </div>
          </section>

          <QuizRunner
            quizKey="final-exam"
            title={pickT(
              uiLang,
              'Theory Exam (15 Questions)',
              'نظریاتی امتحان (۱۵ سوالات)',
              'الاختبار النظري (١٥ سؤالاً)'
            )}
            questions={FINAL_TAJWEED_EXAM}
            uiLang={uiLang}
            onCompleted={handleQuizComplete}
            onReviewLesson={(lessonId) => openLesson(lessonId, 0)}
          />
        </div>
      )}
    </div>
  );
}

function TajweedCollectionButton({
  lesson,
  uiLang,
}: {
  lesson: TajweedLesson;
  uiLang: TajweedLearningLanguage;
}) {
  const { openSaveModal, isItemSaved } = useCollection();
  const key = `learning:tajweed:${lesson.id}`;
  const saved = isItemSaved(key);
  const firstEx = lesson.examples[0];

  return (
    <button
      type="button"
      onClick={() =>
        openSaveModal({
          canonicalKey: key,
          kind: 'learning',
          title: `Tajweed ${lesson.lessonNumber}. ${lesson.title}`,
          titleUr: `تجوید ${lesson.lessonNumber}. ${lesson.titleUr}`,
          subtitle: firstEx?.ruleTag || 'Tajweed Academy',
          subtitleUr: firstEx?.ruleTagUr || 'تجوید اکیڈمی',
          arabicText: firstEx?.arabic || undefined,
          urduText: lesson.explanationUr,
          englishText: lesson.explanation,
          reference: firstEx?.surahRef || undefined,
          href: '/features/tajweed',
        })
      }
      className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
        saved
          ? 'border-primary/50 bg-primary/12 text-primary'
          : 'border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary'
      }`}
    >
      <i className={saved ? 'ri-folder-heart-fill mr-1' : 'ri-folder-add-line mr-1'} />
      {saved
        ? pickT(uiLang, 'In Collection', 'مجموعہ میں محفوظ', 'في المجموعة')
        : pickT(uiLang, 'Collection', 'مجموعہ', 'المجموعة')}
    </button>
  );
}
