import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { findTajweedLesson } from '@/src/data/tajweedAcademy';
import type {
  TajweedAssessmentLevel,
  TajweedLearningLanguage,
} from '@/src/data/tajweedAcademyTypes';
import {
  FINAL_ASSESSMENT_LEVELS,
  getAssessmentPassages,
  pickT,
} from '@/src/data/tajweedTranslations';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import { isNativeOrFileShell } from '@/src/lib/runtime';
import {
  acquireMicrophoneStream,
  analyzeTajweedRecording,
  buildSelfAssessmentReport,
  classifyMicrophoneError,
  detectExpectedVerseRules,
  formatMicrophoneErrorMessage,
  inspectMicrophoneEnvironment,
  openNativeAppPermissionSettings,
  preprocessRecordedAudio,
  selectSupportedAudioMimeType,
  type MicFailureReason,
  type SelfAssessmentReport,
  type TajweedAnalysisResult,
} from '@/src/lib/tajweedEngine';
import { downloadSelfAssessmentPdf } from '@/src/lib/tajweedPdf';
import {
  deleteSelfAssessment,
  listSelfAssessments,
  saveSelfAssessment,
  saveTajweedRecording,
  setLastAssessmentLevel,
  updateTajweedRecordingAnalysis,
  type SavedTajweedRecording,
  type TajweedAcademyProgress,
} from '@/src/lib/tajweedStorage';
import { TajweedAnalysisReport } from './TajweedAnalysisReport';
import { TajweedAudioControls } from './TajweedAudioControls';

interface TajweedSelfAssessmentViewProps {
  uiLang: TajweedLearningLanguage;
  progress: TajweedAcademyProgress;
  onProgressUpdated: (next: TajweedAcademyProgress) => void;
  recordings: SavedTajweedRecording[];
  onRecordingsChange: React.Dispatch<React.SetStateAction<SavedTajweedRecording[]>>;
  onOpenRecommendedLesson: (lessonId: string) => void;
  onReportsCountChange?: (count: number) => void;
}

type AssessmentScreen = 'intro' | 'exam' | 'review' | 'report';

function RecordedAudioPlayer({ blob }: { blob?: Blob }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!blob) {
      setUrl('');
      return;
    }
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  if (!url) return null;
  return (
    <audio controls src={url} className="h-9 w-full">
      <track kind="captions" />
    </audio>
  );
}

function getLevelDisplayLabel(
  level: TajweedAssessmentLevel,
  uiLang: TajweedLearningLanguage
): string {
  const meta = FINAL_ASSESSMENT_LEVELS.find((l) => l.level === level);
  if (!meta) return level;
  return pickT(uiLang, meta.titleEn, meta.titleUr, meta.titleAr);
}

export function TajweedSelfAssessmentView({
  uiLang,
  progress,
  onProgressUpdated,
  recordings,
  onRecordingsChange,
  onOpenRecommendedLesson,
  onReportsCountChange,
}: TajweedSelfAssessmentViewProps) {
  const { settings, showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [selectedLevel, setSelectedLevel] = useState<TajweedAssessmentLevel>(
    progress.lastAssessmentLevel ?? 'beginner'
  );
  const [screen, setScreen] = useState<AssessmentScreen>('intro');
  const [reports, setReports] = useState<SelfAssessmentReport[]>([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [confirmDeleteReportId, setConfirmDeleteReportId] = useState<string | null>(null);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  // Active exam session state
  const [passageIdx, setPassageIdx] = useState(0);
  const [sessionRecordings, setSessionRecordings] = useState<
    Record<string, SavedTajweedRecording>
  >({});
  const [evaluating, setEvaluating] = useState(false);
  const [evalProgressText, setEvalProgressText] = useState('');
  const [evalError, setEvalError] = useState('');
  const [expandedPassageDetailId, setExpandedPassageDetailId] = useState<string | null>(null);
  const [reportFilterMistakesOnly, setReportFilterMistakesOnly] = useState(false);

  // Recorder hardware state
  const [recState, setRecState] = useState<'idle' | 'listening'>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [micError, setMicError] = useState('');
  const [micFailureReason, setMicFailureReason] = useState<MicFailureReason | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const peakRmsRef = useRef<number>(0);
  const startMsRef = useRef<number>(0);
  const rafRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    listSelfAssessments()
      .then((list) => {
        if (!active) return;
        setReports(list);
        onReportsCountChange?.(list.length);
        if (list[0]) setActiveReportId(list[0].id);
      })
      .catch(() => {
        // ignore storage read issue
      })
      .finally(() => {
        if (active) setReportsLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      abortRef.current?.abort();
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

  const levelPassages = useMemo(
    () => getAssessmentPassages(selectedLevel),
    [selectedLevel]
  );
  const selectedLevelMeta = useMemo(
    () =>
      FINAL_ASSESSMENT_LEVELS.find((l) => l.level === selectedLevel) ??
      FINAL_ASSESSMENT_LEVELS[0],
    [selectedLevel]
  );

  const currentPassage = levelPassages[passageIdx] ?? levelPassages[0];
  const recordedCount = levelPassages.filter((p) => Boolean(sessionRecordings[p.id])).length;
  const missingPassageNumbers = levelPassages
    .map((p, i) => (sessionRecordings[p.id] ? null : i + 1))
    .filter((n): n is number => n !== null);
  const allPassagesRecorded = recordedCount === levelPassages.length && levelPassages.length > 0;

  const activeReport = useMemo(
    () => reports.find((r) => r.id === activeReportId) ?? reports[0] ?? null,
    [reports, activeReportId]
  );

  const recordingLookup = useMemo(() => {
    const map = new Map<string, SavedTajweedRecording>();
    for (const r of recordings) map.set(r.id, r);
    for (const r of Object.values(sessionRecordings)) map.set(r.id, r);
    return map;
  }, [recordings, sessionRecordings]);

  const handleSelectLevel = (lvl: TajweedAssessmentLevel) => {
    setSelectedLevel(lvl);
    const updated = setLastAssessmentLevel(progress, lvl);
    onProgressUpdated(updated);
  };

  const startNewAssessment = (lvl?: TajweedAssessmentLevel) => {
    const targetLevel = lvl ?? selectedLevel;
    if (lvl && lvl !== selectedLevel) {
      handleSelectLevel(lvl);
    }
    cleanupMic();
    setRecState('idle');
    setPassageIdx(0);
    setSessionRecordings({});
    setEvalError('');
    setMicError('');
    setMicFailureReason(null);
    setScreen('exam');
    void targetLevel;
  };

  const startPassageMic = async () => {
    setMicError('');
    setMicFailureReason(null);

    const diag = await inspectMicrophoneEnvironment();
    if (!diag.isSecureContext || !diag.hasMediaDevices || !diag.hasMediaRecorder) {
      setMicFailureReason('unsupported_browser');
      setMicError(
        pickT(
          uiLang,
          'Microphone unavailable here. Open over HTTPS in Chrome/Safari or upload audio.',
          'مائیکروفون دستیاب نہیں ہے۔ Chrome/Safari میں HTTPS پر کھولیں یا آڈیو اپلوڈ کریں۔',
          'الميكروفون غير متاح هنا. افتح المتصفح عبر HTTPS أو ارفع ملفاً صوتياً.'
        )
      );
      return;
    }
    if (diag.permissionsPolicyAllowsMic === false) {
      setMicFailureReason('iframe_policy_blocked');
      setMicError(
        pickT(
          uiLang,
          'Embedded preview frame blocked microphone permission. Open in a standalone tab below or upload audio.',
          'پیش نظارہ فریم نے مائیک روکا ہے — الگ ٹیب میں کھولیں یا آڈیو اپلوڈ کریں۔',
          'إطار المعاينة يمنع الميكروفون. افتح في تبويب مستقل أو ارفع صوتاً.'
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
        rec.start(250);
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

  const stopPassageMic = async () => {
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

    if (!rawBlob || rawBlob.size < 800 || elapsedMs < 600) {
      setMicError(
        pickT(
          uiLang,
          'Recording was too short. Recite the passage clearly for at least 1 second.',
          'ریکارڈنگ بہت مختصر تھی۔ کم از کم ۱ سیکنڈ واضح تلاوت کریں۔',
          'التسجيل قصير جداً. يرجى التلاوة لمدة ثانية على الأقل.'
        )
      );
      return;
    }

    if (peakRms < 0.002) {
      setMicError(
        pickT(
          uiLang,
          'Microphone captured only silence. Recite closer to the mic.',
          'مائیکروفون میں آواز نہیں آئی۔ مائیک کے قریب واضح تلاوت کریں۔',
          'لم يلتقط الميكروفون أي صوت.'
        )
      );
      return;
    }

    const processed = await preprocessRecordedAudio(rawBlob);
    const saved: SavedTajweedRecording = {
      id: `sa-rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: `Final Exam (${selectedLevel}) · ${currentPassage.surahName} ${currentPassage.surahId}:${currentPassage.ayahNum}`,
      surahId: currentPassage.surahId,
      surahName: currentPassage.surahName,
      ayahNumber: currentPassage.ayahNum,
      verseAr: currentPassage.arabic,
      verseUr: currentPassage.urdu,
      sourceMode: 'self-test',
      assessmentLevel: selectedLevel,
      createdAt: Date.now(),
      durationSec: processed.metrics.durationSec || Math.max(1, elapsedSec),
      mimeType: processed.blob.type || 'audio/wav',
      blob: processed.blob,
      audioMetrics: processed.metrics,
    };

    await saveTajweedRecording(saved);
    onRecordingsChange((prev) => [saved, ...prev]);
    setSessionRecordings((prev) => ({ ...prev, [currentPassage.id]: saved }));
    showToast(
      pickT(
        uiLang,
        'Passage recording saved!',
        'اس آیت کی ریکارڈنگ محفوظ ہو گئی!',
        'تم حفظ تسجيل هذه الآية!'
      )
    );
  };

  const handleUploadPassageAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setMicError(
        pickT(uiLang, 'File exceeds 10 MB limit.', 'فائل 10 MB سے بڑی ہے۔', 'الملف أكبر من 10 ميجابايت.')
      );
      return;
    }
    const processed = await preprocessRecordedAudio(file);
    const saved: SavedTajweedRecording = {
      id: `sa-rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: `Final Exam (${selectedLevel}) · ${currentPassage.surahName} ${currentPassage.surahId}:${currentPassage.ayahNum}`,
      surahId: currentPassage.surahId,
      surahName: currentPassage.surahName,
      ayahNumber: currentPassage.ayahNum,
      verseAr: currentPassage.arabic,
      verseUr: currentPassage.urdu,
      sourceMode: 'self-test',
      assessmentLevel: selectedLevel,
      createdAt: Date.now(),
      durationSec: processed.metrics.durationSec || 1,
      mimeType: processed.blob.type || 'audio/wav',
      blob: processed.blob,
      audioMetrics: processed.metrics,
    };
    await saveTajweedRecording(saved);
    onRecordingsChange((prev) => [saved, ...prev]);
    setSessionRecordings((prev) => ({ ...prev, [currentPassage.id]: saved }));
  };

  const runFullEvaluation = async () => {
    if (!allPassagesRecorded) {
      setEvalError(
        pickT(
          uiLang,
          `Please record all ${levelPassages.length} passages before submitting.`,
          `براہ کرم جمع کرانے سے پہلے تمام ${levelPassages.length} آیات ریکارڈ کریں۔`,
          `يرجى تسجيل جميع المقاطع (${levelPassages.length}) قبل الإرسال.`
        )
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setEvaluating(true);
    setEvalError('');

    const analyzedMap: Record<string, { recordingId: string; analysis: TajweedAnalysisResult }> = {};

    try {
      for (let i = 0; i < levelPassages.length; i += 1) {
        const passage = levelPassages[i];
        const rec = sessionRecordings[passage.id];
        setEvalProgressText(
          pickT(
            uiLang,
            `Analyzing passage ${i + 1} of ${levelPassages.length}: ${passage.surahName} (${passage.surahId}:${passage.ayahNum})…`,
            `آیت ${i + 1} از ${levelPassages.length} کا تجزیہ جاری ہے: ${passage.surahNameUr}…`,
            `جارٍ تحليل الآية ${i + 1} من ${levelPassages.length}: ${passage.surahNameAr}…`
          )
        );

        let result = rec.analysis;
        if (!result) {
          const rulesForVerse = detectExpectedVerseRules(passage.arabic);
          result = await analyzeTajweedRecording({
            audioBlob: rec.blob,
            verseAr: passage.arabic,
            surahId: passage.surahId,
            surahName: passage.surahName,
            ayahNumber: passage.ayahNum,
            lang: uiLang,
            applicableRules: rulesForVerse,
            audioMetrics: rec.audioMetrics,
            signal: controller.signal,
          });
          const updated = await updateTajweedRecordingAnalysis(rec.id, result);
          if (updated) {
            onRecordingsChange((prev) =>
              prev.map((item) => (item.id === updated.id ? updated : item))
            );
            setSessionRecordings((prev) => ({ ...prev, [passage.id]: updated }));
          }
        }
        analyzedMap[passage.id] = { recordingId: rec.id, analysis: result };
      }

      const report = buildSelfAssessmentReport({
        passages: levelPassages,
        passageAnalyses: analyzedMap,
        lang: uiLang,
        level: selectedLevel,
      });

      await saveSelfAssessment(report);
      const nextReports = [report, ...reports];
      setReports(nextReports);
      onReportsCountChange?.(nextReports.length);
      setActiveReportId(report.id);
      setScreen('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg =
        err instanceof Error
          ? err.message
          : pickT(
              uiLang,
              'Could not complete evaluation. Check your connection and retry.',
              'تجزیہ مکمل نہ ہو سکا۔ دوبارہ کوشش کریں۔',
              'تعذر إكمال التقييم. أعد المحاولة.'
            );
      setEvalError(msg);
      showToast(msg);
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setEvaluating(false);
      setEvalProgressText('');
    }
  };

  const handleDeleteReport = async (id: string) => {
    try {
      await deleteSelfAssessment(id);
      const next = reports.filter((r) => r.id !== id);
      setReports(next);
      onReportsCountChange?.(next.length);
      setConfirmDeleteReportId(null);
      if (activeReportId === id) {
        setActiveReportId(next[0]?.id ?? null);
        if (screen === 'report') setScreen('intro');
      }
      showToast(pickT(uiLang, 'Assessment report deleted', 'رپورٹ حذف کر دی گئی', 'تم حذف التقرير'));
    } catch {
      showToast(pickT(uiLang, 'Unable to delete report', 'رپورٹ حذف نہ ہو سکی', 'تعذر حذف التقرير'));
    }
  };

  const handleDownloadPdf = async (report: SelfAssessmentReport) => {
    setPdfDownloading(true);
    try {
      await downloadSelfAssessmentPdf(report, uiLang);
      showToast(pickT(uiLang, 'PDF report downloaded', 'PDF رپورٹ ڈاؤن لوڈ ہو گئی', 'تم تنزيل ملف PDF'));
    } catch {
      showToast(pickT(uiLang, 'Unable to export PDF', 'PDF بنانے میں مسئلہ ہوا', 'تعذر إنشاء ملف PDF'));
    } finally {
      setPdfDownloading(false);
    }
  };

  // -------------------------------------------------------------------------
  // SCREEN 1: 3-LEVEL SELECTOR + PASSAGE PREVIEW + SAVED REPORTS HISTORY
  // -------------------------------------------------------------------------
  if (screen === 'intro') {
    return (
      <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
        <section className="noor-card space-y-4 p-4 sm:p-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(
                uiLang,
                '3-Level Final Tajweed Assessment',
                'تین درجات کا حتمی تجوید امتحان',
                'التقييم النهائي للتجويد (٣ مستويات)'
              )}
            </p>
            <h2 className="mt-1 text-base font-bold text-foreground sm:text-lg">
              {pickT(
                uiLang,
                'Choose Your Assessment Level',
                'اپنا امتحانی درجہ منتخب کریں',
                'اختر مستوى التقييم المناسب لك'
              )}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {pickT(
                uiLang,
                'Record every passage in your chosen level, listen back to verify every clip in the Review screen, then submit all recordings together for real AI analysis and a downloadable PDF report.',
                'منتخب درجے کی تمام آیات ریکارڈ کریں، جمع کرانے سے پہلے ریویو اسکرین پر تمام کلپس سنیں، پھر بیک وقت AI تجزیہ اور PDF رپورٹ حاصل کریں۔',
                'سجّل جميع مقاطع المستوى المختار، وراجعها قبل الإرسال ثم احصل على تقييم صوتي متكامل وتقرير PDF.'
              )}
            </p>
          </div>

          {/* 3 Final Assessment Level Cards */}
          <div className="grid gap-2.5 sm:grid-cols-3">
            {FINAL_ASSESSMENT_LEVELS.map((lvl) => {
              const isSelected = selectedLevel === lvl.level;
              const count = getAssessmentPassages(lvl.level).length;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => handleSelectLevel(lvl.level)}
                  className={`flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border p-3.5 text-start transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/10 ring-1 ring-primary'
                      : 'border-border bg-surface hover:border-primary/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="rounded-btn border border-primary/40 bg-card px-2 py-0.5 text-[10px] font-bold text-primary">
                        {pickT(uiLang, lvl.badgeEn, lvl.badgeUr, lvl.badgeAr)}
                      </span>
                      <span className="text-[10px] font-semibold text-muted-foreground tabular-nums">
                        {count} {pickT(uiLang, 'passages', 'آیات', 'آيات')}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xs font-bold text-foreground sm:text-sm">
                      {pickT(uiLang, lvl.titleEn, lvl.titleUr, lvl.titleAr)}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      {pickT(uiLang, lvl.descriptionEn, lvl.descriptionUr, lvl.descriptionAr)}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-primary">
                    {isSelected
                      ? pickT(uiLang, '✓ Selected Level', '✓ منتخب درجہ', '✓ المستوى المختار')
                      : pickT(uiLang, 'Select Level', 'منتخب کریں', 'اختر هذا المستوى')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
            <div className="text-xs font-semibold text-foreground">
              {pickT(uiLang, selectedLevelMeta.titleEn, selectedLevelMeta.titleUr, selectedLevelMeta.titleAr)}{' '}
              · {levelPassages.length} {pickT(uiLang, 'Passages', 'آیات', 'آيات')}
            </div>
            <button
              type="button"
              onClick={() => startNewAssessment(selectedLevel)}
              className="noor-btn-primary min-h-[44px] w-full !px-5 !py-2.5 !text-xs sm:w-auto"
            >
              <i className="ri-play-circle-line" />
              {pickT(
                uiLang,
                `Start ${selectedLevelMeta.titleEn}`,
                `${selectedLevelMeta.titleUr} شروع کریں`,
                `ابدأ ${selectedLevelMeta.titleAr}`
              )}
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {levelPassages.map((p, idx) => (
              <div key={p.id} className="noor-inset p-3 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {pickT(uiLang, `Passage ${idx + 1}`, `آیت ${idx + 1}`, `الآية ${idx + 1}`)} ·{' '}
                  {pickT(uiLang, p.surahName, p.surahNameUr, p.surahNameAr)} ({p.surahId}:{p.ayahNum})
                </span>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {pickT(uiLang, p.focusSummaryEn, p.focusSummaryUr, p.focusSummaryAr)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Past Assessments */}
        <section className="noor-card space-y-3 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {pickT(
              uiLang,
              `Saved Final Assessment Reports (${reports.length})`,
              `محفوظ امتحانی رپورٹس (${reports.length})`,
              `تقارير التقييم المحفوظة (${reports.length})`
            )}
          </h3>

          {reportsLoading ? (
            <p className="text-xs text-muted-foreground">
              {pickT(uiLang, 'Loading reports…', 'رپورٹس لوڈ ہو رہی ہیں…', 'جارٍ التحميل…')}
            </p>
          ) : reports.length === 0 ? (
            <div className="noor-inset p-4 text-center text-xs text-muted-foreground">
              {pickT(
                uiLang,
                'No saved assessment reports yet. Choose a level above and tap Start to take the guided exam.',
                'ابھی تک کوئی محفوظ رپورٹ نہیں ہے۔ اوپر درجہ منتخب کر کے امتحان شروع کریں۔',
                'لا توجد تقارير محفوظة بعد. اختر المستوى أعلاه وابدأ الاختبار.'
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {reports.map((rep) => (
                <div key={rep.id} className="noor-inset space-y-2 p-3.5 text-xs">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-btn border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                          {getLevelDisplayLabel(rep.level ?? 'advanced', uiLang)}
                        </span>
                        {rep.scorePendingReview ? (
                          <span className="rounded-btn border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                            {pickT(uiLang, 'Pending Teacher Review', 'استاد کی نظرثانی طلب', 'قيد المراجعة')}
                          </span>
                        ) : (
                          <span className="rounded-btn border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                            {rep.scorePercent}%
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-bold text-foreground">
                        {new Date(rep.createdAt).toLocaleString(
                          uiLang === 'ur' ? 'ur-PK' : uiLang === 'ar' ? 'ar-SA' : undefined,
                          { dateStyle: 'medium', timeStyle: 'short' }
                        )}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                        {pickT(uiLang, 'Passages', 'آیات', 'الآيات')}: {rep.passagesAttempted}/{rep.totalPassages} ·{' '}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {rep.correctCount} {pickT(uiLang, 'correct', 'درست', 'صحيح')}
                        </span>{' '}
                        ·{' '}
                        <span className="text-rose-600 dark:text-rose-400">
                          {rep.errorCount} {pickT(uiLang, 'mistakes', 'غلطیاں', 'أخطاء')}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReportId(rep.id);
                          setScreen('report');
                        }}
                        className="noor-btn-primary min-h-[36px] !px-3 !py-1.5 !text-[11px]"
                      >
                        <i className="ri-eye-line" />
                        {pickT(uiLang, 'View Report', 'رپورٹ دیکھیں', 'عرض التقرير')}
                      </button>
                      <button
                        type="button"
                        disabled={pdfDownloading}
                        onClick={() => void handleDownloadPdf(rep)}
                        className="noor-btn-ghost min-h-[36px] !px-3 !py-1.5 !text-[11px]"
                      >
                        <i className="ri-file-pdf-2-line text-rose-500" />
                        PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteReportId(rep.id)}
                        className="min-h-[36px] cursor-pointer rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] text-rose-600 hover:bg-rose-500/10"
                        aria-label="Delete report"
                      >
                        <i className="ri-delete-bin-6-line" />
                      </button>
                    </div>
                  </div>

                  {confirmDeleteReportId === rep.id && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2">
                      <span>
                        {pickT(
                          uiLang,
                          'Delete this assessment report?',
                          'کیا یہ رپورٹ حذف کر دی جائے؟',
                          'حذف هذا التقرير؟'
                        )}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteReportId(null)}
                          className="cursor-pointer rounded-btn border border-border bg-card px-2.5 py-1 text-[11px]"
                        >
                          {pickT(uiLang, 'Cancel', 'منسوخ', 'إلغاء')}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteReport(rep.id)}
                          className="cursor-pointer rounded-btn bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white"
                        >
                          {pickT(uiLang, 'Delete', 'حذف کریں', 'حذف')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // SCREEN 2: ACTIVE GUIDED LEVEL PASSAGE EXAM STEPPER
  // -------------------------------------------------------------------------
  if (screen === 'exam') {
    const existingTake = sessionRecordings[currentPassage.id];
    const hasNext = passageIdx < levelPassages.length - 1;

    return (
      <div className="min-w-0 space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
        {/* Exam Header & Step Pills */}
        <section className="noor-card min-w-0 overflow-hidden space-y-3 p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={evaluating}
              onClick={() => {
                cleanupMic();
                setRecState('idle');
                setScreen('intro');
              }}
              className="noor-btn-ghost min-h-[36px] shrink-0 !px-3 !py-1 !text-xs"
            >
              <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              {pickT(uiLang, 'Exit Exam', 'امتحان سے باہر نکلیں', 'إنهاء الجلسة')}
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <span className="shrink-0 rounded-btn border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                {getLevelDisplayLabel(selectedLevel, uiLang)}
              </span>
              <span className="shrink-0 whitespace-nowrap text-xs font-bold text-primary tabular-nums">
                {pickT(
                  uiLang,
                  `Recorded ${recordedCount}/${levelPassages.length}`,
                  `ریکارڈ شدہ: ${recordedCount}/${levelPassages.length}`,
                  `المسجّلة: ${recordedCount}/${levelPassages.length}`
                )}
              </span>
            </div>
          </div>

          <div
            className={`grid min-w-0 grid-cols-2 gap-1.5 min-[360px]:grid-cols-3 ${
              levelPassages.length <= 5 ? 'sm:grid-cols-5' : 'sm:grid-cols-6'
            }`}
            dir="ltr"
          >
            {levelPassages.map((p, idx) => {
              const done = Boolean(sessionRecordings[p.id]);
              const active = idx === passageIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={evaluating || recState === 'listening'}
                  onClick={() => setPassageIdx(idx)}
                  className={`flex min-h-[38px] min-w-0 cursor-pointer items-center justify-center gap-1 truncate rounded-btn border px-2 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : done
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-border bg-surface text-muted-foreground'
                  }`}
                >
                  <span className="truncate">
                    {idx + 1}. {p.surahId}:{p.ayahNum}
                  </span>
                  {done && <i className="ri-check-line shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Current Exam Passage */}
        <section className="noor-card space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {pickT(
                  uiLang,
                  `Passage ${passageIdx + 1} of ${levelPassages.length}`,
                  `آیت ${passageIdx + 1} از ${levelPassages.length}`,
                  `الآية ${passageIdx + 1} من ${levelPassages.length}`
                )}
              </span>
              <h3 className="text-sm font-bold text-foreground">
                {pickT(
                  uiLang,
                  currentPassage.surahName,
                  currentPassage.surahNameUr,
                  currentPassage.surahNameAr
                )}{' '}
                ({currentPassage.surahId}:{currentPassage.ayahNum})
              </h3>
            </div>
            <span className="rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
              {pickT(
                uiLang,
                currentPassage.focusSummaryEn,
                currentPassage.focusSummaryUr,
                currentPassage.focusSummaryAr
              )}
            </span>
          </div>

          <p
            className="font-arabic text-center leading-[2.3] text-foreground"
            style={{ fontSize: `${Math.max(25, settings.arabicSize)}px` }}
            dir="rtl"
          >
            {formatQuranArabicDisplay(currentPassage.arabic)}
          </p>
          <p className="text-center text-xs text-muted-foreground">
            {uiLang === 'ur' ? currentPassage.urdu : currentPassage.english}
          </p>

          <TajweedAudioControls
            mode="qari"
            surahId={currentPassage.surahId}
            ayahNum={currentPassage.ayahNum}
            uiLang={uiLang}
            label={pickT(
              uiLang,
              `Listen Qari Reference (${currentPassage.surahId}:${currentPassage.ayahNum})`,
              'قاری کی مثالی تلاوت سنیں',
              'استمع لتلاوة القارئ'
            )}
          />

          {/* Mic Controls */}
          <div className="noor-inset flex flex-col items-center gap-3 p-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {recState === 'idle' ? (
                <>
                  <button
                    type="button"
                    disabled={evaluating}
                    onClick={() => void startPassageMic()}
                    className="noor-btn-primary min-h-[44px] !px-5 !py-2.5 !text-xs"
                  >
                    <i className="ri-mic-2-line" />
                    {existingTake
                      ? pickT(uiLang, 'Re-Record Passage', 'دوبارہ ریکارڈ کریں', 'إعادة التسجيل')
                      : pickT(uiLang, 'Record Recitation', 'تلاوت ریکارڈ کریں', 'تسجيل التلاوة')}
                  </button>
                  <button
                    type="button"
                    disabled={evaluating}
                    onClick={() => fileInputRef.current?.click()}
                    className="noor-btn-ghost min-h-[44px] !px-3.5 !py-2 !text-xs"
                  >
                    <i className="ri-upload-2-line" />
                    {pickT(uiLang, 'Upload', 'اپلوڈ', 'رفع ملف')}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => void stopPassageMic()}
                  className="min-h-[44px] cursor-pointer rounded-btn bg-rose-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  <i className="ri-stop-circle-line mr-1.5" />
                  {pickT(uiLang, 'Stop & Save', 'روکیں اور محفوظ کریں', 'إيقاف وحفظ')} ({elapsedSec}s)
                </button>
              )}
            </div>

            {existingTake && (
              <div className="w-full space-y-1.5">
                <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <i className="ri-checkbox-circle-fill mr-1" />
                  {pickT(
                    uiLang,
                    `Saved (${existingTake.durationSec.toFixed(1)}s) — replay below before advancing:`,
                    `محفوظ (${existingTake.durationSec.toFixed(1)}s) — آگے بڑھنے سے پہلے سن لیں:`,
                    `تم الحفظ (${existingTake.durationSec.toFixed(1)} ث) — استمع قبل المتابعة:`
                  )}
                </p>
                <RecordedAudioPlayer blob={existingTake.blob} />
              </div>
            )}

            {micError && (
              <div className="w-full rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-foreground">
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
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleUploadPassageAudio}
          />

          {/* Completeness Notice when some passages are still missing */}
          {!allPassagesRecorded && (
            <div className="rounded-xl border border-border bg-surface/80 p-3 text-xs text-muted-foreground">
              <i className="ri-information-line mr-1 text-primary" />
              {pickT(
                uiLang,
                `Record all ${levelPassages.length} passages to unlock final review & AI grading. Remaining: Passage(s) ${missingPassageNumbers.join(', ')}.`,
                `حتمی جانچ اور رپورٹ کے لیے تمام ${levelPassages.length} آیات ریکارڈ کریں۔ باقی آیات: ${missingPassageNumbers.join('، ')}`,
                `سجّل جميع المقاطع (${levelPassages.length}) لفتح المراجعة النهائية والتقييم. المتبقي: ${missingPassageNumbers.join('، ')}`
              )}
            </div>
          )}

          {/* Stepper Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
            <button
              type="button"
              disabled={passageIdx === 0 || evaluating || recState === 'listening'}
              onClick={() => setPassageIdx((i) => Math.max(0, i - 1))}
              className="noor-btn-ghost min-h-[40px] !px-3.5 !py-2 !text-xs disabled:opacity-40"
            >
              <i className={isRtl ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} />
              {pickT(uiLang, 'Previous', 'پچھلی آیت', 'السابق')}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {hasNext && (
                <button
                  type="button"
                  disabled={evaluating || recState === 'listening'}
                  onClick={() => setPassageIdx((i) => i + 1)}
                  className="noor-btn-ghost min-h-[40px] !px-4 !py-2 !text-xs"
                >
                  {pickT(uiLang, 'Next Passage', 'اگلی آیت', 'الآية التالية')}
                  <i className={isRtl ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
                </button>
              )}

              <button
                type="button"
                disabled={!allPassagesRecorded || evaluating || recState === 'listening'}
                onClick={() => {
                  setEvalError('');
                  setScreen('review');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="noor-btn-primary min-h-[42px] !px-4 !py-2 !text-xs disabled:opacity-50"
              >
                <i className="ri-checkbox-multiple-line" />
                {pickT(
                  uiLang,
                  `Review & Submit (${recordedCount}/${levelPassages.length})`,
                  `ریویو اور جمع کرائیں (${recordedCount}/${levelPassages.length})`,
                  `مراجعة وإرسال (${recordedCount}/${levelPassages.length})`
                )}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // SCREEN 3: PRE-SUBMISSION AUDIO REVIEW GATE
  // -------------------------------------------------------------------------
  if (screen === 'review') {
    return (
      <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
        <section className="noor-card space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {getLevelDisplayLabel(selectedLevel, uiLang)}
              </p>
              <h2 className="mt-0.5 text-base font-bold text-foreground">
                {pickT(
                  uiLang,
                  'Review Your Recorded Passages Before Submission',
                  'جمع کرانے سے پہلے اپنی تمام ریکارڈنگز سن لیں',
                  'راجع تسجيلاتك قبل الإرسال للتقييم'
                )}
              </h2>
            </div>
            <button
              type="button"
              disabled={evaluating}
              onClick={() => setScreen('exam')}
              className="noor-btn-ghost min-h-[38px] !px-3.5 !py-1.5 !text-xs"
            >
              <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              {pickT(uiLang, 'Back to Recorder', 'ریکارڈر پر واپس جائیں', 'العودة للتسجيل')}
            </button>
          </div>

          <div className="space-y-2.5">
            {levelPassages.map((p, idx) => {
              const rec = sessionRecordings[p.id];
              return (
                <div key={p.id} className="noor-inset space-y-2 p-3.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-foreground">
                        {idx + 1}. {pickT(uiLang, p.surahName, p.surahNameUr, p.surahNameAr)} ({p.surahId}:{p.ayahNum})
                      </span>
                      {rec && (
                        <span className="ml-2 text-[11px] text-emerald-600 dark:text-emerald-400 tabular-nums">
                          · {rec.durationSec.toFixed(1)}s
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={evaluating}
                      onClick={() => {
                        setPassageIdx(idx);
                        setScreen('exam');
                      }}
                      className="noor-btn-ghost min-h-[32px] !px-2.5 !py-1 !text-[11px]"
                    >
                      <i className="ri-mic-2-line text-primary" />
                      {pickT(uiLang, 'Re-Record', 'دوبارہ ریکارڈ', 'إعادة التسجيل')}
                    </button>
                  </div>
                  <p className="font-arabic text-right text-lg text-foreground" dir="rtl">
                    {formatQuranArabicDisplay(p.arabic)}
                  </p>
                  {rec && <RecordedAudioPlayer blob={rec.blob} />}
                </div>
              );
            })}
          </div>

          {evalError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
              <i className="ri-error-warning-line mr-1" />
              {evalError}
            </div>
          )}

          {evaluating && (
            <div className="rounded-xl border border-primary/40 bg-primary/10 p-3 text-xs font-semibold text-primary">
              <i className="ri-loader-4-line mr-1.5 animate-spin" />
              {evalProgressText}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/70 pt-3">
            <button
              type="button"
              disabled={!allPassagesRecorded || evaluating}
              onClick={() => void runFullEvaluation()}
              className="noor-btn-primary min-h-[44px] w-full !px-5 !py-2.5 !text-xs sm:w-auto disabled:opacity-50"
            >
              <i className={evaluating ? 'ri-loader-4-line animate-spin' : 'ri-sparkling-2-line'} />
              {evaluating
                ? pickT(uiLang, 'Evaluating Recordings…', 'تجزیہ جاری ہے…', 'جارٍ التقييم…')
                : pickT(
                    uiLang,
                    'Submit All Passages for AI Evaluation',
                    'تمام آیات AI تجزیہ کے لیے جمع کرائیں',
                    'إرسال جميع المقاطع للتقييم'
                  )}
            </button>
          </div>
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // SCREEN 4: PERSISTENT STRUCTURED REPORT + PDF EXPORT + REPLAY
  // -------------------------------------------------------------------------
  if (!activeReport) {
    return (
      <div className="noor-card p-5 text-center text-xs" dir={isRtl ? 'rtl' : 'ltr'}>
        <p className="text-muted-foreground">
          {pickT(uiLang, 'No assessment report selected.', 'کوئی رپورٹ منتخب نہیں ہے۔', 'لم يتم اختيار تقرير.')}
        </p>
        <button
          type="button"
          onClick={() => setScreen('intro')}
          className="noor-btn-primary mt-3 !px-4 !py-2 !text-xs"
        >
          {pickT(uiLang, 'Back to Final Assessment', 'واپس جائیں', 'رجوع')}
        </button>
      </div>
    );
  }

  const weakCategories = activeReport.categoryBreakdown.filter(
    (c) => c.status === 'needs_practice' || c.status === 'uncertain'
  );

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Report Header & Primary Actions */}
      <section className="noor-card space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => setScreen('intro')}
              className="mb-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              {pickT(uiLang, 'All Saved Reports', 'تمام محفوظ رپورٹس', 'كل التقارير المحفوظة')}
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-foreground sm:text-lg">
                {pickT(
                  uiLang,
                  'Final Tajweed Assessment Report',
                  'حتمی تجوید اسیسمنٹ رپورٹ',
                  'تقرير التقييم النهائي للتجويد'
                )}
              </h2>
              <span className="rounded-btn border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                {getLevelDisplayLabel(activeReport.level ?? 'advanced', uiLang)}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {new Date(activeReport.createdAt).toLocaleString(
                uiLang === 'ur' ? 'ur-PK' : uiLang === 'ar' ? 'ar-SA' : undefined,
                { dateStyle: 'medium', timeStyle: 'short' }
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={pdfDownloading}
              onClick={() => void handleDownloadPdf(activeReport)}
              className="noor-btn-primary min-h-[40px] !px-4 !py-2 !text-xs"
            >
              <i className={pdfDownloading ? 'ri-loader-4-line animate-spin' : 'ri-file-pdf-2-line'} />
              {pickT(uiLang, 'Download Report as PDF', 'PDF رپورٹ ڈاؤن لوڈ کریں', 'تنزيل التقرير PDF')}
            </button>
            <button
              type="button"
              onClick={() => startNewAssessment(activeReport.level ?? selectedLevel)}
              className="noor-btn-ghost min-h-[40px] !px-3.5 !py-2 !text-xs"
            >
              <i className="ri-restart-line" />
              {pickT(uiLang, 'New Assessment', 'نیا امتحان', 'اختبار جديد')}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeleteReportId(activeReport.id)}
              className="min-h-[40px] cursor-pointer rounded-btn border border-border bg-surface px-3 py-2 text-xs text-rose-600 hover:bg-rose-500/10"
            >
              <i className="ri-delete-bin-6-line" />
            </button>
          </div>
        </div>

        {confirmDeleteReportId === activeReport.id && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs">
            <span>
              {pickT(uiLang, 'Permanently delete this report?', 'کیا یہ رپورٹ حذف کر دی جائے؟', 'هل تريد حذف التقرير؟')}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteReportId(null)}
                className="cursor-pointer rounded-btn border border-border bg-card px-3 py-1"
              >
                {pickT(uiLang, 'Cancel', 'منسوخ', 'إلغاء')}
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteReport(activeReport.id)}
                className="cursor-pointer rounded-btn bg-rose-600 px-3 py-1 font-semibold text-white"
              >
                {pickT(uiLang, 'Delete Assessment', 'رپورٹ حذف کریں', 'تأكيد الحذف')}
              </button>
            </div>
          </div>
        )}

        {/* Honest Pending Teacher Review Notice */}
        {(activeReport.scorePendingReview ||
          (activeReport.needsTeacherReviewPassages?.length ?? 0) > 0) && (
          <div className="rounded-xl border border-amber-500/60 bg-amber-500/15 p-3 text-xs leading-relaxed text-foreground">
            <p className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-300">
              <i className="ri-user-voice-line" />
              {activeReport.scorePendingReview
                ? pickT(
                    uiLang,
                    'Score Pending Teacher Review',
                    'اسکور غیر حتمی ہے — استاد کی نظرثانی درکار ہے',
                    'النتيجة معلّقة وتحتاج مراجعة معلم'
                  )
                : pickT(
                    uiLang,
                    `${activeReport.needsTeacherReviewPassages?.length ?? 0} Passage(s) Flagged for Teacher Review`,
                    `${activeReport.needsTeacherReviewPassages?.length ?? 0} آیات میں استاد کی نظرثانی درکار ہے`,
                    `${activeReport.needsTeacherReviewPassages?.length ?? 0} مقاطع تحتاج مراجعة معلم`
                  )}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {pickT(
                uiLang,
                'One or more recordings had background noise, quiet volume, or unclear/mismatched audio. We do not fabricate scores when audio certainty is low — replay below or re-record in a quiet spot.',
                'ایک یا زائد ریکارڈنگز میں شور، کم آواز یا غیر یقینی صورتحال تھی۔ غیر واضح آواز پر فرضی اسکور نہیں دیا جاتا — نیچے آڈیو سنیں یا پرسکون جگہ پر دوبارہ ریکارڈ کریں۔',
                'أحد التسجيلات يعاني من انخفاض الصوت أو الضجيج أو عدم التطابق. لا نصدر درجة وهمية عند ضعف الوضوح — يمكنك الاستماع أدناه أو إعادة التسجيل.'
              )}
            </p>
          </div>
        )}

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          <div className="noor-inset p-3 text-center">
            <p className="text-xl font-bold tabular-nums text-primary">
              {activeReport.scorePendingReview
                ? pickT(uiLang, 'Review', 'نظرثانی', 'مراجعة')
                : `${activeReport.scorePercent}%`}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Overall Score', 'مجموعی اسکور', 'النتيجة')}
            </p>
          </div>
          <div className="noor-inset p-3 text-center">
            <p className="text-xl font-bold tabular-nums text-foreground">
              {activeReport.passagesAttempted}/{activeReport.totalPassages}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Passages', 'آیات', 'الآيات')}
            </p>
          </div>
          <div className="noor-inset p-3 text-center">
            <p className="text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {activeReport.correctCount}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Correct Words', 'درست کلمات', 'كلمات صحيحة')}
            </p>
          </div>
          <div className="noor-inset p-3 text-center">
            <p className="text-xl font-bold tabular-nums text-rose-600 dark:text-rose-400">
              {activeReport.errorCount}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Mistakes Found', 'غلطیاں', 'أخطاء')}
            </p>
          </div>
          <div className="noor-inset p-3 text-center col-span-2 sm:col-span-1">
            <p className="text-xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
              {activeReport.uncertainCount}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Uncertain', 'غیر واضح', 'تحتاج مراجعة')}
            </p>
          </div>
        </div>

        <div className="noor-inset p-3.5 text-xs leading-relaxed text-foreground">
          <span className="font-bold text-primary">
            {pickT(uiLang, 'Summary: ', 'مجموعی خلاصہ: ', 'الملخص: ')}
          </span>
          {pickT(
            uiLang,
            activeReport.overallSummaryEn,
            activeReport.overallSummaryUr,
            activeReport.overallSummaryAr
          )}
        </div>
      </section>

      {/* Level-Scoped Rule Category Matrix */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
          {pickT(
            uiLang,
            'Evaluation Across Tajweed Rule Categories',
            'تجوید کے قواعد کے مطابق کارکردگی',
            'الأداء حسب أحكام التجويد'
          )}
        </h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {activeReport.categoryBreakdown.map((cat) => {
            const badge =
              cat.status === 'strong'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : cat.status === 'needs_practice'
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  : cat.status === 'uncertain'
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border-border bg-surface text-muted-foreground';
            const statusText =
              cat.status === 'strong'
                ? pickT(uiLang, 'Strong', 'درست', 'ممتاز')
                : cat.status === 'needs_practice'
                  ? pickT(uiLang, 'Needs Practice', 'تصحیح طلب', 'يحتاج تدريب')
                  : cat.status === 'uncertain'
                    ? pickT(uiLang, 'Uncertain', 'غیر واضح', 'غير مؤكد')
                    : pickT(uiLang, 'Not Tested', 'شامل نہیں', 'غير مختبر');

            return (
              <div key={cat.categoryId} className="noor-inset flex items-center justify-between gap-2 p-3 text-xs">
                <span className="min-w-0 font-semibold text-foreground">
                  {pickT(uiLang, cat.labelEn, cat.labelUr, cat.labelAr)}
                </span>
                <span className={`shrink-0 rounded-btn border px-2 py-0.5 text-[10px] font-bold ${badge}`}>
                  {statusText}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Academy Lessons & Practice Exercises */}
      {(weakCategories.length > 0 || activeReport.recommendedLessonIds.length > 0) && (
        <section className="noor-card space-y-3 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {pickT(
              uiLang,
              'Recommended Lessons & Practice Exercises',
              'اصلاح کے لیے تجویز کردہ اسباق اور مشقیں',
              'الدروس والتمارين المقترحة للتحسين'
            )}
          </h3>

          {weakCategories.length > 0 && (
            <div className="space-y-2">
              {weakCategories.map((cat) => (
                <div key={cat.categoryId} className="noor-inset p-3 text-xs">
                  <p className="font-bold text-foreground">
                    {pickT(uiLang, cat.labelEn, cat.labelUr, cat.labelAr)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {pickT(
                      uiLang,
                      cat.exerciseSuggestionEn,
                      cat.exerciseSuggestionUr,
                      cat.exerciseSuggestionAr
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {activeReport.recommendedLessonIds.map((lid) => {
              const found = findTajweedLesson(lid);
              if (!found) return null;
              return (
                <button
                  key={lid}
                  type="button"
                  onClick={() => onOpenRecommendedLesson(lid)}
                  className="min-h-[38px] cursor-pointer rounded-btn border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  <i className="ri-book-open-line mr-1" />
                  Unit {found.module.moduleNumber}.{found.lesson.lessonNumber}:{' '}
                  {pickT(uiLang, found.lesson.title, found.lesson.titleUr, found.lesson.titleAr)}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Passage Replay Recordings & Review Mistakes */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {pickT(
              uiLang,
              'Recorded Passages & Detailed Mistake Review',
              'ریکارڈ شدہ آیات، آڈیو پلے بیک اور غلطیوں کا جائزہ',
              'مراجعة التلاوات المسجلة والأخطاء'
            )}
          </h3>
          <button
            type="button"
            onClick={() => setReportFilterMistakesOnly((f) => !f)}
            className={`min-h-[34px] cursor-pointer rounded-btn border px-3 py-1 text-[11px] font-semibold ${
              reportFilterMistakesOnly
                ? 'border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                : 'border-border bg-surface text-foreground'
            }`}
          >
            {reportFilterMistakesOnly
              ? pickT(uiLang, 'Showing Mistakes Only', 'صرف غلطیوں والی آیات', 'الآيات ذات الأخطاء فقط')
              : pickT(uiLang, 'Review Mistakes Only', 'صرف غلطیاں دیکھیں', 'مراجعة الأخطاء فقط')}
          </button>
        </div>

        <div className="space-y-3">
          {activeReport.passageResults
            .filter((pr) => {
              const prErrors = pr.analysis.words.filter(
                (w) => w.status === 'incorrect' || w.status === 'needs_improvement'
              ).length;
              return !reportFilterMistakesOnly || prErrors > 0;
            })
            .map((pr) => {
              const rec = recordingLookup.get(pr.recordingId);
              const isExpanded = expandedPassageDetailId === pr.passageId;
              const prErrors = pr.analysis.words.filter(
                (w) => w.status === 'incorrect' || w.status === 'needs_improvement'
              ).length;
              const prUncertain = pr.analysis.words.filter(
                (w) => w.status === 'possible_mistake' || w.status === 'unable_to_assess'
              ).length;

              return (
                <div key={pr.passageId} className="noor-inset space-y-2.5 p-3.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="font-bold text-foreground">
                          {pickT(uiLang, pr.surahName, pr.surahNameUr, pr.surahNameAr)} ({pr.surahId}:
                          {pr.ayahNum})
                        </p>
                        {pr.analysis.needsTeacherReview && (
                          <span className="rounded-btn border border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                            {pickT(uiLang, 'Needs Teacher Review', 'استاد کی نظرثانی', 'مراجعة معلم')}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {pr.analysis.correctCount} {pickT(uiLang, 'correct', 'درست', 'صحيح')} ·{' '}
                        {prErrors} {pickT(uiLang, 'mistakes', 'غلطیاں', 'أخطاء')} ·{' '}
                        {prUncertain} {pickT(uiLang, 'uncertain', 'غیر واضح', 'غير مؤكد')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPassageDetailId(isExpanded ? null : pr.passageId)
                      }
                      className="noor-btn-ghost min-h-[34px] !px-3 !py-1 !text-[11px]"
                    >
                      {isExpanded
                        ? pickT(uiLang, 'Hide Details', 'تفصیل چھپائیں', 'إخفاء التفاصيل')
                        : pickT(uiLang, 'View Word Feedback', 'لفظ بہ لفظ تفصیل', 'تفاصيل الكلمات')}
                    </button>
                  </div>

                  {rec && <RecordedAudioPlayer blob={rec.blob} />}

                  {isExpanded && rec && (
                    <TajweedAnalysisReport
                      recording={rec}
                      analysis={pr.analysis}
                      uiLang={uiLang}
                      onPracticeAgain={() =>
                        startNewAssessment(activeReport.level ?? selectedLevel)
                      }
                    />
                  )}
                </div>
              );
            })}
        </div>
      </section>
    </div>
  );
}
