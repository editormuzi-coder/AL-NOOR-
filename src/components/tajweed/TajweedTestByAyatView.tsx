import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { SAMPLE_AYAHS, SURAHS, type AyahItem } from '@/src/data/quranMeta';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import {
  formatQuranArabicDisplay,
  getGlobalAyahNumber,
  useSurahReaderData,
} from '@/src/lib/quranData';
import { isNativeOrFileShell } from '@/src/lib/runtime';
import {
  acquireMicrophoneStream,
  analyzeTajweedRecording,
  classifyMicrophoneError,
  detectExpectedVerseRules,
  formatMicrophoneErrorMessage,
  inspectMicrophoneEnvironment,
  openNativeAppPermissionSettings,
  preprocessRecordedAudio,
  selectSupportedAudioMimeType,
  type AudioMetrics,
  type MicFailureReason,
} from '@/src/lib/tajweedEngine';
import {
  deleteTajweedRecording,
  saveTajweedRecording,
  updateTajweedRecordingAnalysis,
  type SavedTajweedRecording,
} from '@/src/lib/tajweedStorage';
import { TajweedAnalysisReport } from './TajweedAnalysisReport';
import { QariWordStrip, TajweedAudioControls } from './TajweedAudioControls';
import { TajweedRecordingCard } from './TajweedRecordingCard';

interface TajweedTestByAyatViewProps {
  uiLang: TajweedLearningLanguage;
  initialSurahId?: number | null;
  initialAyahNum?: number | null;
  onConsumeTarget?: () => void;
  recordings: SavedTajweedRecording[];
  recordingsLoading: boolean;
  onRecordingsChange: React.Dispatch<React.SetStateAction<SavedTajweedRecording[]>>;
}

export function TajweedTestByAyatView({
  uiLang,
  initialSurahId,
  initialAyahNum,
  onConsumeTarget,
  recordings,
  recordingsLoading,
  onRecordingsChange,
}: TajweedTestByAyatViewProps) {
  const { settings, showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [surahId, setSurahId] = useState<number>(() => initialSurahId || 112);
  const [ayahIdx, setAyahIdx] = useState(0);
  const [pendingAyahNum, setPendingAyahNum] = useState<number | null>(() => initialAyahNum ?? null);
  const [showStudyGuide, setShowStudyGuide] = useState(false);

  // Mic & waveform state
  const [recState, setRecState] = useState<'idle' | 'listening' | 'paused'>('idle');
  const [micError, setMicError] = useState('');
  const [micFailureReason, setMicFailureReason] = useState<MicFailureReason | null>(null);
  const [bars, setBars] = useState<number[]>(() => Array(28).fill(10));
  const [elapsedSec, setElapsedSec] = useState(0);

  // Active report & analysis state
  const [activeRecordingId, setActiveRecordingId] = useState<string | null>(null);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState('');

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef(0);
  const tickRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const accumulatedMsRef = useRef<number>(0);
  const segmentStartRef = useRef<number>(0);
  const peakRmsRef = useRef<number>(0);
  const durationIntervalRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fallbackAyahs = useMemo<AyahItem[]>(
    () =>
      (SAMPLE_AYAHS[String(surahId)] ?? []).map((a) => ({
        n: a.n,
        global: getGlobalAyahNumber(surahId, a.n),
        juz: 1,
        ar: a.ar,
        ur: a.ur,
        en: a.en,
        tr: a.tr ?? '',
      })),
    [surahId]
  );

  const { ayahs } = useSurahReaderData(surahId, fallbackAyahs);

  const cleanupRecordingHardware = () => {
    window.cancelAnimationFrame(rafRef.current);
    if (durationIntervalRef.current !== null) {
      window.clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => void 0);
    audioCtxRef.current = null;
  };

  useEffect(() => {
    if (initialSurahId) {
      setSurahId(initialSurahId);
      setPendingAyahNum(initialAyahNum ?? 1);
      onConsumeTarget?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSurahId, initialAyahNum]);

  useEffect(() => {
    if (pendingAyahNum !== null && ayahs.length > 0) {
      const idx = ayahs.findIndex((a) => a.n === pendingAyahNum);
      if (idx >= 0) {
        setAyahIdx(idx);
        setPendingAyahNum(null);
        return;
      }
    }
    if (ayahIdx > Math.max(0, ayahs.length - 1)) {
      setAyahIdx(0);
    }
  }, [ayahs, ayahIdx, pendingAyahNum]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      try {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
        }
      } catch {
        // ignore unmount stop edge case
      }
      cleanupRecordingHardware();
    };
  }, []);

  const currentAyah = ayahs[ayahIdx] ?? fallbackAyahs[0];
  const activeAyahNumber = currentAyah?.n ?? 1;
  const activeSurahName = SURAHS.find((s) => s.id === surahId)?.name ?? `Surah ${surahId}`;
  const verseAr = currentAyah?.ar ?? '';
  const verseUr = currentAyah?.ur ?? '';
  const verseEn = currentAyah?.en ?? '';
  const verseBadge = `${activeSurahName} · ${pickT(uiLang, 'Ayah', 'آیت', 'آية')} ${activeAyahNumber}`;
  const studyRules = useMemo(() => detectExpectedVerseRules(verseAr), [verseAr]);

  const resetActiveRecorder = () => {
    try {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
    } catch {
      // ignore
    }
    cleanupRecordingHardware();
    recorderRef.current = null;
    setRecState('idle');
    setElapsedSec(0);
    accumulatedMsRef.current = 0;
    setBars(Array(28).fill(10));
    setMicError('');
    setMicFailureReason(null);
  };

  const persistCapturedAudio = async (
    blob: Blob,
    metrics?: AudioMetrics
  ): Promise<SavedTajweedRecording | null> => {
    const existingForVerse = recordings.filter(
      (r) => r.surahId === surahId && r.ayahNumber === activeAyahNumber
    ).length;
    const takeNum = existingForVerse + 1;
    const newRecord: SavedTajweedRecording = {
      id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: pickT(
        uiLang,
        `Recording #${takeNum}`,
        `ریکارڈنگ #${takeNum}`,
        `تسجيل #${takeNum}`
      ),
      surahId,
      surahName: activeSurahName,
      ayahNumber: activeAyahNumber,
      verseAr,
      verseUr,
      sourceMode: 'choose-ayat',
      createdAt: Date.now(),
      durationSec: metrics?.durationSec ?? Math.max(1, elapsedSec),
      mimeType: blob.type || 'audio/wav',
      blob,
      audioMetrics: metrics,
    };

    try {
      await saveTajweedRecording(newRecord);
      onRecordingsChange((prev) => [newRecord, ...prev]);
      setActiveRecordingId(newRecord.id);
      setAnalysisError('');
      showToast(
        pickT(
          uiLang,
          'Recording saved! Tap Analyze to run word-by-word Tajweed feedback.',
          'ریکارڈنگ محفوظ ہو گئی! تجزیہ کے لیے Analyze دبائیں۔',
          'تم حفظ التسجيل! اضغط تحليل لفحص التلاوة.'
        )
      );
      return newRecord;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : pickT(
              uiLang,
              'Unable to save recording to device storage.',
              'ریکارڈنگ محفوظ نہیں ہو سکی۔',
              'تعذر حفظ التسجيل.'
            );
      setMicError(msg);
      return null;
    }
  };

  const startRec = async () => {
    setMicError('');
    setMicFailureReason(null);
    setAnalysisError('');

    if (!verseAr) {
      showToast(pickT(uiLang, 'Pick a verse first', 'پہلے آیت منتخب کریں', 'اختر آية أولاً'));
      return;
    }

    const diag = await inspectMicrophoneEnvironment();
    if (!diag.isSecureContext) {
      setMicFailureReason('insecure_context');
      setMicError(
        pickT(
          uiLang,
          'Microphone access requires HTTPS or localhost.',
          'مائیکروفون کے لیے محفوظ HTTPS کنکشن ضروری ہے۔',
          'يتطلب الميكروفون اتصالاً آمناً عبر HTTPS.'
        )
      );
      return;
    }
    if (!diag.hasMediaDevices || !diag.hasMediaRecorder) {
      setMicFailureReason('unsupported_browser');
      setMicError(
        pickT(
          uiLang,
          'Browser audio recording is unavailable here. Use Chrome or Safari, or upload an audio clip.',
          'آپ کا براؤزر مائیک ریکارڈنگ کو سپورٹ نہیں کرتا۔ براہ کرم Chrome یا Safari استعمال کریں۔',
          'المتصفح لا يدعم التسجيل الصوتي.'
        )
      );
      return;
    }
    if (diag.permissionsPolicyAllowsMic === false) {
      setMicFailureReason('iframe_policy_blocked');
      setMicError(
        pickT(
          uiLang,
          'Embedded preview frame blocked microphone permission. Open Al-Noor in a standalone browser tab or upload audio.',
          'پیش نظارہ فریم نے مائیکروفون روکا ہے۔ الگ ٹیب میں کھولیں یا آڈیو اپلوڈ کریں۔',
          'إطار المعاينة يمنع الميكروفون. افتح في تبويب مستقل أو ارفع ملفاً صوتياً.'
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
        if (ctx.state === 'suspended') {
          await ctx.resume().catch(() => void 0);
        }
        audioCtxRef.current = ctx;
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const freqData = new Uint8Array(analyser.frequencyBinCount);
        const timeData = new Uint8Array(analyser.fftSize);

        peakRmsRef.current = 0;
        const animate = () => {
          tickRef.current += 1;
          analyser.getByteTimeDomainData(timeData);
          let sumSq = 0;
          for (let i = 0; i < timeData.length; i += 1) {
            const norm = (timeData[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / timeData.length);
          if (rms > peakRmsRef.current) {
            peakRmsRef.current = rms;
          }

          if (tickRef.current % 3 === 0) {
            analyser.getByteFrequencyData(freqData);
            setBars(
              Array.from(freqData)
                .slice(0, 28)
                .map((v) => Math.max(8, Math.round((v / 255) * 100)))
            );
          }
          rafRef.current = window.requestAnimationFrame(animate);
        };
        animate();
      } else {
        peakRmsRef.current = 0.05;
      }

      const preferredMime = selectSupportedAudioMimeType();
      let rec: MediaRecorder;
      try {
        rec = preferredMime
          ? new MediaRecorder(stream, { mimeType: preferredMime })
          : new MediaRecorder(stream);
      } catch {
        rec = new MediaRecorder(stream);
      }

      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      try {
        rec.start(250);
      } catch {
        rec.start();
      }
      recorderRef.current = rec;
      accumulatedMsRef.current = 0;
      segmentStartRef.current = Date.now();
      setElapsedSec(0);
      durationIntervalRef.current = window.setInterval(() => {
        const currentMs =
          accumulatedMsRef.current +
          (segmentStartRef.current ? Date.now() - segmentStartRef.current : 0);
        setElapsedSec(Math.floor(currentMs / 1000));
      }, 250);
      setRecState('listening');
    } catch (err) {
      cleanupRecordingHardware();
      const latestDiag = await inspectMicrophoneEnvironment();
      const classified = classifyMicrophoneError(err, latestDiag);
      setMicFailureReason(classified.reason);
      setMicError(formatMicrophoneErrorMessage(classified.reason, classified.detail, uiLang));
    }
  };

  const pauseRec = () => {
    const rec = recorderRef.current;
    if (!rec || rec.state !== 'recording') return;
    try {
      rec.pause();
      if (segmentStartRef.current) {
        accumulatedMsRef.current += Date.now() - segmentStartRef.current;
        segmentStartRef.current = 0;
      }
      window.cancelAnimationFrame(rafRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        void audioCtxRef.current.suspend().catch(() => void 0);
      }
      setRecState('paused');
    } catch {
      showToast(
        pickT(
          uiLang,
          'Pause is unsupported on this device — tap Stop when finished.',
          'اس ڈیوائس پر وقفہ دستیاب نہیں — مکمل ہونے پر Stop دبائیں۔',
          'الإيقاف المؤقت غير مدعوم هنا — اضغط إيقاف عند الانتهاء.'
        )
      );
    }
  };

  const resumeRec = async () => {
    const rec = recorderRef.current;
    if (!rec || rec.state !== 'paused') return;
    try {
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume().catch(() => void 0);
      }
      rec.resume();
      segmentStartRef.current = Date.now();
      setRecState('listening');
    } catch {
      showToast(
        pickT(uiLang, 'Could not resume recording', 'دوبارہ شروع کرنے میں مسئلہ', 'تعذر الاستئناف')
      );
    }
  };

  const stopRec = async () => {
    const rec = recorderRef.current;
    recorderRef.current = null;

    if (segmentStartRef.current) {
      accumulatedMsRef.current += Date.now() - segmentStartRef.current;
      segmentStartRef.current = 0;
    }
    const recordedMs = accumulatedMsRef.current;
    const peakRms = peakRmsRef.current;

    const finalizeBlob = (): Promise<Blob | null> =>
      new Promise((resolve) => {
        if (!rec || rec.state === 'inactive') {
          const fallbackType = chunksRef.current[0]?.type || 'audio/webm';
          resolve(
            chunksRef.current.length > 0
              ? new Blob(chunksRef.current, { type: fallbackType })
              : null
          );
          return;
        }
        const timer = window.setTimeout(() => {
          const fallbackType = chunksRef.current[0]?.type || rec.mimeType || 'audio/webm';
          resolve(
            chunksRef.current.length > 0
              ? new Blob(chunksRef.current, { type: fallbackType })
              : null
          );
        }, 1200);
        rec.onstop = () => {
          window.clearTimeout(timer);
          const mime = chunksRef.current[0]?.type || rec.mimeType || 'audio/webm';
          resolve(
            chunksRef.current.length > 0 ? new Blob(chunksRef.current, { type: mime }) : null
          );
        };
        try {
          rec.stop();
        } catch {
          window.clearTimeout(timer);
          resolve(null);
        }
      });

    const rawBlob = await finalizeBlob();
    cleanupRecordingHardware();
    setRecState('idle');
    setBars(Array(28).fill(10));

    if (!rawBlob || rawBlob.size < 800 || recordedMs < 600) {
      setMicError(
        pickT(
          uiLang,
          'Recording was too short or empty. Recite clearly for at least 1 second.',
          'ریکارڈنگ بہت مختصر تھی۔ کم از کم ۱ سیکنڈ واضح تلاوت ریکارڈ کریں۔',
          'التسجيل قصير جداً. يرجى التلاوة بوضوح لمدة ثانية على الأقل.'
        )
      );
      return;
    }

    // Android-friendly threshold: only reject true digital zero silence (< 0.002)
    if (peakRms < 0.002) {
      setMicError(
        pickT(
          uiLang,
          'Microphone captured only silence. Check microphone input and speak closer to your phone.',
          'مائیکروفون میں آواز بالکل نہیں آئی۔ فون کے قریب واضح تلاوت کریں۔',
          'لم يلتقط الميكروفون أي صوت. يرجى القراءة بالقرب من الهاتف.'
        )
      );
      return;
    }

    const processed = await preprocessRecordedAudio(rawBlob);
    await persistCapturedAudio(processed.blob, processed.metrics);
  };

  const handleUploadedAudioFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setMicError(
        pickT(
          uiLang,
          'Selected audio file exceeds 10 MB limit.',
          'آڈیو فائل 10 MB سے بڑی ہے۔',
          'حجم الملف يتجاوز 10 ميجابايت.'
        )
      );
      return;
    }
    const processed = await preprocessRecordedAudio(file);
    await persistCapturedAudio(processed.blob, processed.metrics);
  };

  const analyzeSavedRecording = async (recording: SavedTajweedRecording) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setAnalyzingId(recording.id);
    setAnalysisError('');
    setActiveRecordingId(recording.id);

    try {
      const rulesForVerse = detectExpectedVerseRules(recording.verseAr);
      const result = await analyzeTajweedRecording({
        audioBlob: recording.blob,
        verseAr: recording.verseAr,
        surahId: recording.surahId,
        surahName: recording.surahName,
        ayahNumber: recording.ayahNumber,
        lang: uiLang,
        applicableRules: rulesForVerse,
        audioMetrics: recording.audioMetrics,
        signal: controller.signal,
      });
      if (abortRef.current !== controller) return;
      const updated = await updateTajweedRecordingAnalysis(recording.id, result);
      if (updated) {
        onRecordingsChange((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
      }
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg =
        err instanceof Error
          ? err.message
          : pickT(
              uiLang,
              'Unable to analyze your recitation audio right now.',
              'آواز کا تجزیہ مکمل نہ ہو سکا۔',
              'تعذر تحليل التلاوة الآن.'
            );
      setAnalysisError(msg);
      showToast(msg);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setAnalyzingId(null);
    }
  };

  const handleDeleteRecording = async (recordingId: string) => {
    try {
      await deleteTajweedRecording(recordingId);
      onRecordingsChange((prev) => prev.filter((item) => item.id !== recordingId));
      if (activeRecordingId === recordingId) {
        setActiveRecordingId(null);
      }
      showToast(pickT(uiLang, 'Recording deleted', 'ریکارڈنگ حذف کر دی گئی', 'تم حذف التسجيل'));
    } catch {
      showToast(
        pickT(uiLang, 'Could not delete recording', 'ریکارڈنگ حذف نہ ہو سکی', 'تعذر الحذف')
      );
    }
  };

  const chooseAyatRecordings = useMemo(
    () =>
      recordings.filter(
        (r) => r.surahId === surahId && r.ayahNumber === activeAyahNumber
      ),
    [recordings, surahId, activeAyahNumber]
  );

  const activeReportRecording = useMemo(() => {
    const picked = recordings.find((r) => r.id === activeRecordingId && r.analysis);
    if (picked) return picked;
    return chooseAyatRecordings.find((r) => Boolean(r.analysis)) ?? null;
  }, [recordings, activeRecordingId, chooseAyatRecordings]);

  const formatTimer = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Surah & Ayah Selector */}
      <section className="noor-card p-3.5 sm:p-4">
        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <select
            value={surahId}
            onChange={(e) => {
              resetActiveRecorder();
              setSurahId(Number(e.target.value));
              setAyahIdx(0);
            }}
            className="noor-input min-h-[42px] min-w-0 cursor-pointer py-2 text-xs"
            aria-label="Select Surah"
          >
            {SURAHS.map((s) => (
              <option key={s.id} value={s.id} className="bg-background">
                {s.id}. {s.name} — {s.arabic} ({s.ayahs})
              </option>
            ))}
          </select>

          <div className="flex items-center justify-between gap-1 rounded-btn border border-border bg-surface px-1.5 py-1" dir="ltr">
            <button
              type="button"
              onClick={() => {
                resetActiveRecorder();
                setAyahIdx((i) => Math.max(0, i - 1));
              }}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
              aria-label="Previous ayah"
            >
              <i className="ri-arrow-left-s-line" />
            </button>
            <span className="min-w-[82px] text-center text-[11px] font-bold tabular-nums text-foreground">
              Ayah {activeAyahNumber}
              <span className="text-muted-foreground"> / {ayahs.length || '—'}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                resetActiveRecorder();
                setAyahIdx((i) => Math.min(Math.max(0, ayahs.length - 1), i + 1));
              }}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
              aria-label="Next ayah"
            >
              <i className="ri-arrow-right-s-line" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Split: Target Verse + Live Recorder | Saved Recordings */}
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="noor-card min-w-0 overflow-hidden p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-primary">{verseBadge}</span>
            <button
              type="button"
              onClick={() => setShowStudyGuide((s) => !s)}
              className="min-h-[34px] cursor-pointer rounded-btn border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground"
            >
              <i className="ri-book-open-line mr-1 text-primary" />
              {showStudyGuide
                ? pickT(uiLang, 'Hide Study Guide', 'قواعد چھپائیں', 'إخفاء القواعد')
                : pickT(
                    uiLang,
                    `Verse Rules (${studyRules.length})`,
                    `آیت کے قواعد (${studyRules.length})`,
                    `أحكام الآية (${studyRules.length})`
                  )}
            </button>
          </div>

          <p
            className="font-arabic mt-4 text-center leading-[2.3] text-foreground"
            style={{ fontSize: `${Math.max(24, settings.arabicSize - 2)}px` }}
            dir="rtl"
          >
            {verseAr
              ? formatQuranArabicDisplay(verseAr)
              : pickT(uiLang, 'Select a verse', 'آیت منتخب کریں', 'اختر آية')}
          </p>
          {uiLang === 'ur' && verseUr && (
            <p className="font-urdu mt-2 text-center text-sm text-muted-foreground" dir="rtl">
              {verseUr}
            </p>
          )}
          {uiLang === 'en' && verseEn && (
            <p className="mt-2 text-center text-xs text-muted-foreground">{verseEn}</p>
          )}

          <div className="mt-3">
            <TajweedAudioControls
              mode="qari"
              surahId={surahId}
              ayahNum={activeAyahNumber}
              uiLang={uiLang}
              label={pickT(
                uiLang,
                `Reference Qari Audio (${verseBadge})`,
                `حوالہ قاری کی تلاوت (${verseBadge})`,
                `تلاوة القارئ المرجعية (${verseBadge})`
              )}
            />
            <QariWordStrip surahId={surahId} ayahNum={activeAyahNumber} uiLang={uiLang} />
          </div>

          {showStudyGuide && studyRules.length > 0 && (
            <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {pickT(
                  uiLang,
                  'Pre-Recording Study Notes (not an analysis):',
                  'مشق کے لیے نکات (یہ تجزیہ نہیں ہے):',
                  'ملاحظات قبل التسجيل:'
                )}
              </p>
              {studyRules.slice(0, 6).map((item) => (
                <div key={`${item.rule}-${item.word}`} className="noor-inset p-2 text-[11px]">
                  <div className="flex items-center justify-between gap-2 font-semibold text-foreground">
                    <span>{pickT(uiLang, item.rule, item.ruleUr, item.ruleAr)}</span>
                    <span className="font-arabic text-sm" dir="rtl">
                      {formatQuranArabicDisplay(item.word)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-muted-foreground">
                    {pickT(uiLang, item.tip, item.tipUr, item.tipAr)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Direct Mobile-Friendly Microphone Recorder */}
          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={
                recState === 'listening'
                  ? () => void stopRec()
                  : recState === 'paused'
                    ? () => void resumeRec()
                    : () => void startRec()
              }
              className={`relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
                recState === 'listening'
                  ? 'border-accent bg-accent/15 text-accent'
                  : recState === 'paused'
                    ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                    : 'border-primary/50 bg-primary/10 text-primary hover:bg-primary/20'
              }`}
              aria-label={pickT(
                uiLang,
                recState === 'listening' ? 'Stop recording' : 'Start recording',
                recState === 'listening' ? 'روکیں' : 'ریکارڈ کریں',
                recState === 'listening' ? 'إيقاف' : 'تسجيل'
              )}
            >
              {recState === 'listening' && (
                <span className="absolute inset-0 animate-ping rounded-full border border-accent/40" />
              )}
              <i
                className={`${
                  recState === 'listening'
                    ? 'ri-mic-fill'
                    : recState === 'paused'
                      ? 'ri-pause-circle-line'
                      : 'ri-mic-2-line'
                } text-3xl`}
              />
            </button>

            <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-foreground">
              {(recState === 'listening' || recState === 'paused') && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-display text-[11px] tabular-nums ${
                    recState === 'listening'
                      ? 'bg-rose-500/15 text-rose-500'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  }`}
                  dir="ltr"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      recState === 'listening' ? 'animate-pulse bg-rose-500' : 'bg-amber-500'
                    }`}
                  />
                  {formatTimer(elapsedSec)}
                </span>
              )}
              <span>
                {recState === 'idle' &&
                  pickT(
                    uiLang,
                    'Tap microphone and recite clearly',
                    'مائیک دبا کر واضح تلاوت کریں',
                    'اضغط الميكروفون ورتّل بوضوح'
                  )}
                {recState === 'listening' &&
                  pickT(
                    uiLang,
                    'Recording… recite the verse clearly',
                    'ریکارڈنگ جاری ہے… واضح تلاوت کریں',
                    'جارٍ التسجيل… تلاوة واضحة'
                  )}
                {recState === 'paused' &&
                  pickT(uiLang, 'Recording paused', 'ریکارڈنگ موقوف ہے', 'التسجيل متوقف مؤقتاً')}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {recState === 'idle' && (
                <>
                  <button
                    type="button"
                    onClick={() => void startRec()}
                    className="noor-btn-primary min-h-[42px] !px-5 !py-2 !text-xs"
                  >
                    <i className="ri-record-circle-line" />
                    {pickT(uiLang, 'Start Recitation', 'تلاوت ریکارڈ کریں', 'ابدأ التسجيل')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="noor-btn-ghost min-h-[42px] !px-3.5 !py-2 !text-xs"
                  >
                    <i className="ri-upload-2-line" />
                    {pickT(uiLang, 'Upload Audio', 'آڈیو اپلوڈ', 'رفع صوت')}
                  </button>
                </>
              )}

              {recState === 'listening' && (
                <>
                  <button
                    type="button"
                    onClick={pauseRec}
                    className="noor-btn-ghost min-h-[42px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-pause-line" />
                    {pickT(uiLang, 'Pause', 'وقفہ', 'إيقاف مؤقت')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void stopRec()}
                    className="noor-btn-primary min-h-[42px] !px-5 !py-2 !text-xs"
                  >
                    <i className="ri-stop-circle-line" />
                    {pickT(uiLang, 'Stop & Save', 'روکیں اور محفوظ کریں', 'إيقاف وحفظ')}
                  </button>
                </>
              )}

              {recState === 'paused' && (
                <>
                  <button
                    type="button"
                    onClick={() => void resumeRec()}
                    className="noor-btn-primary min-h-[42px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-play-circle-line" />
                    {pickT(uiLang, 'Resume', 'جاری رکھیں', 'استئناف')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void stopRec()}
                    className="noor-btn-ghost min-h-[42px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-stop-circle-line" />
                    {pickT(uiLang, 'Stop & Save', 'روکیں اور محفوظ کریں', 'إيقاف وحفظ')}
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            className="mt-4 flex h-12 max-w-full items-end justify-center gap-0.5 overflow-hidden sm:gap-1"
            aria-hidden="true"
            dir="ltr"
          >
            {bars.map((val, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full transition-all duration-100 sm:w-1.5 ${
                  recState === 'listening'
                    ? 'bg-primary/80'
                    : recState === 'paused'
                      ? 'bg-amber-500/60'
                      : 'bg-border'
                }`}
                style={{ height: `${recState === 'listening' ? val : 8}%` }}
              />
            ))}
          </div>

          {micError && (
            <div className="mt-3 space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs leading-relaxed text-foreground">
              <div className="flex items-start gap-2">
                <i className="ri-error-warning-line mt-0.5 shrink-0 text-sm text-rose-500" />
                <p>{micError}</p>
              </div>
              {(micFailureReason === 'iframe_policy_blocked' ||
                micFailureReason === 'permission_denied') && (
                <div className="flex flex-wrap items-center gap-2 border-t border-rose-500/20 pt-2">
                  {isNativeOrFileShell() && micFailureReason === 'permission_denied' ? (
                    <button
                      type="button"
                      onClick={() => void openNativeAppPermissionSettings()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-btn bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <i className="ri-settings-3-line" />
                      {pickT(uiLang, 'Open App Settings', 'ایپ سیٹنگز کھولیں', 'فتح إعدادات التطبيق')}
                    </button>
                  ) : (
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '/features/tajweed'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-btn bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <i className="ri-external-link-line" />
                      {pickT(uiLang, 'Open Standalone Tab', 'الگ ٹیب میں کھولیں', 'فتح في تبويب مستقل')}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-btn border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground"
                  >
                    <i className="ri-upload-2-line" />
                    {pickT(uiLang, 'Upload Audio', 'آڈیو اپلوڈ کریں', 'رفع صوت')}
                  </button>
                </div>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleUploadedAudioFile}
          />
        </section>

        {/* Saved Recordings Library for Selected Ayah */}
        <section className="noor-card min-w-0 space-y-3 p-3.5 sm:p-5">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(
                uiLang,
                `Saved Recordings for This Ayah (${chooseAyatRecordings.length})`,
                `اس آیت کی محفوظ ریکارڈنگز (${chooseAyatRecordings.length})`,
                `التسجيلات المحفوظة لهذه الآية (${chooseAyatRecordings.length})`
              )}
            </h2>
            <p className="text-[11px] text-muted-foreground">
              {pickT(
                uiLang,
                'Every take stays saved. Listen, download, delete, or tap Analyze.',
                'ہر ریکارڈنگ محفوظ رہتی ہے۔ سنیں، ڈاؤن لوڈ/حذف کریں یا Analyze دبائیں۔',
                'يُحفظ كل تسجيل. استمع أو حلل أو نزّل أو احذف من القائمة.'
              )}
            </p>
          </div>

          {analysisError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
              <i className="ri-error-warning-line mr-1" />
              {analysisError}
            </div>
          )}

          {recordingsLoading ? (
            <p className="text-xs text-muted-foreground">
              {pickT(uiLang, 'Loading saved recordings…', 'ریکارڈنگز لوڈ ہو رہی ہیں…', 'جارٍ التحميل…')}
            </p>
          ) : chooseAyatRecordings.length === 0 ? (
            <div className="noor-inset p-4 text-center text-xs text-muted-foreground">
              <i className="ri-mic-off-line mb-1 block text-2xl opacity-50" />
              <p>
                {pickT(
                  uiLang,
                  'No recordings yet for this Ayah. Record above to create an audio card and run real AI analysis.',
                  'اس آیت کے لیے ابھی کوئی ریکارڈنگ نہیں ہے۔ اوپر مائیک بٹن سے ریکارڈ کر کے AI تجزیہ چلائیں۔',
                  'لا توجد تسجيلات لهذه الآية بعد. سجّل تلاوتك أولاً لتشغيل التحليل.'
                )}
              </p>
            </div>
          ) : (
            <div className="max-h-[440px] space-y-2.5 overflow-y-auto pr-1">
              {chooseAyatRecordings.map((rec) => (
                <TajweedRecordingCard
                  key={rec.id}
                  recording={rec}
                  uiLang={uiLang}
                  isSelectedForReport={activeReportRecording?.id === rec.id}
                  isAnalyzing={analyzingId === rec.id}
                  onAnalyze={(r) => void analyzeSavedRecording(r)}
                  onSelectReport={(r) => {
                    setActiveRecordingId(r.id);
                    window.setTimeout(() => {
                      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 40);
                  }}
                  onDelete={(id) => void handleDeleteRecording(id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Real Post-Analysis Word-by-Word Report */}
      {activeReportRecording && activeReportRecording.analysis && (
        <section ref={resultsRef} id="tajweed-results">
          <TajweedAnalysisReport
            recording={activeReportRecording}
            analysis={activeReportRecording.analysis}
            prevAnalysis={activeReportRecording.previousAnalysis}
            uiLang={uiLang}
            onPracticeAgain={(sId, aNum) => {
              resetActiveRecorder();
              setSurahId(sId);
              setPendingAyahNum(aNum);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </section>
      )}
    </div>
  );
}
