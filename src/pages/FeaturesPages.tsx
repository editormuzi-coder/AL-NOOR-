import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { SAMPLE_AYAHS, SURAHS, type AyahItem } from '@/src/data/quranMeta';

import {
  TajweedAudioManager,
  type PlaySegmentRequest,
} from '@/src/components/TajweedAudioManager';
import { TajweedResultsPanel } from '@/src/components/TajweedResultsPanel';
import {
  getGlobalAyahNumber,
  resolvePlayableAudioSrc,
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
  splitQuranWords,
  validateAudioFile,
  type AudioMetrics,
  type MicFailureReason,
  type TajweedAnalysisResult,
  type TajweedProgressStage,
} from '@/src/lib/tajweedEngine';
import {
  deleteTajweedRecording,
  listTajweedRecordings,
  saveTajweedRecording,
  type SavedTajweedRecording,
} from '@/src/lib/tajweedRecordingsDb';
import { useStoredState } from '@/src/lib/storage';
import { QuranArabicText } from '@/src/components/QuranArabicText';

// FeaturesHubPage has been isolated into src/pages/FeaturesHubPage.tsx for instant tab loading.
// ---------------------------------------------------------------------------
// 2. AI Tajweed & Recitation Checker (/features/tajweed)
// ---------------------------------------------------------------------------
const TAJWEED_SELF_TEST = [
  {
    surahId: 112,
    surah: 'Al-Ikhlas',
    surahUr: 'سورۃ الاخلاص',
    ayah: 1,
    ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
    ur: 'کہہ دو وہ اللہ ایک ہے۔',
    globalAyah: 6222,
  },
  {
    surahId: 1,
    surah: 'Al-Fatihah',
    surahUr: 'سورۃ الفاتحہ',
    ayah: 5,
    ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    ur: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔',
    globalAyah: 5,
  },
  {
    surahId: 103,
    surah: 'Al-Asr',
    surahUr: 'سورۃ العصر',
    ayah: 3,
    ar: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ',
    ur: 'سوائے ان کے جو ایمان لائے اور نیک عمل کیے۔',
    globalAyah: 6179,
  },
];

const TAJWEED_COMING_SOON = true;

function TajweedComingSoonView() {
  const { t, lang } = useApp();
  const isUr = lang === 'ur';

  const plannedCapabilities = [
    {
      icon: 'ri-mic-line',
      en: 'Guided verse-by-verse recitation recording with clear waveform feedback.',
      ur: 'واضح آواز کی رہنمائی کے ساتھ آیت بہ آیت تلاوت ریکارڈ کرنے کی سہولت۔',
    },
    {
      icon: 'ri-book-open-line',
      en: 'Interactive Tajweed rules check (Madd, Ghunnah, Qalqalah & Ikhfa).',
      ur: 'تجوید کے قواعد (مد، غنہ، قلقلہ اور اخفاء) کی خودکار جانچ اور اصلاح۔',
    },
    {
      icon: 'ri-volume-up-line',
      en: 'Side-by-side comparison with verified Qari recitation.',
      ur: 'مستند قاری کی تلاوت کے ساتھ تقابلی مشق اور درست تلفظ کی رہنمائی۔',
    },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow={t('navFeatures')}
        title={isUr ? 'اے آئی تجوید چیکر' : 'AI Tajweed Checker'}
        subtitle={isUr ? 'جلد آرہا ہے' : 'Coming Soon'}
        backTo="/features"
        icon="ri-mic-ai-line"
        actions={
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/12 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
            <i className="ri-time-line text-xs" />
            {isUr ? 'جلد آرہا ہے' : 'Coming Soon'}
          </span>
        }
      />

      <div className="noor-card mx-auto max-w-2xl p-5 sm:p-7">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300">
            <i className="ri-mic-ai-line text-2xl" />
          </span>

          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            <i className="ri-sparkling-2-line text-xs" />
            <span>{isUr ? 'جلد دستیاب ہوگا' : 'Coming Soon'}</span>
          </span>

          <h2 className="mt-3 font-display text-lg font-bold text-foreground sm:text-xl">
            {isUr ? 'اے آئی تجوید اور تلاوت چیکر' : 'AI Tajweed & Recitation Checker'}
          </h2>

          <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm" dir="ltr">
            This feature is currently in preparation so we can deliver accurate Quranic recitation
            feedback before making it live. Microphone recording and analysis are temporarily
            paused until release.
          </p>

          <p
            className="mt-2.5 max-w-lg font-urdu text-sm leading-loose text-foreground/90"
            dir="rtl"
          >
            یہ سہولت فی الحال تیاری کے مرحلے میں ہے تاکہ تلاوت اور تجوید کی جانچ کا معیاری اور
            مستند تجربہ فراہم کیا جا سکے۔ اس دوران مائیکروفون اور آڈیو تجزیہ عارضی طور پر بند رکھا
            گیا ہے۔
          </p>
        </div>

        <div className="mt-5 rounded-card border border-border/80 bg-surface/75 p-4">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {isUr ? 'متوقع سہولیات (منصوبہ بندی)' : 'Planned Capabilities'}
          </p>
          <ul className="space-y-2.5">
            {plannedCapabilities.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <i className={item.icon} />
                </span>
                <span className={isUr ? 'font-urdu text-sm leading-[1.9]' : ''}>
                  {isUr ? item.ur : item.en}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <Link to="/library/quran" className="noor-btn-primary !py-2 !text-xs">
            <i className="ri-book-open-line" />
            {isUr ? 'قرآنِ مجید کی تلاوت کریں' : 'Read Al-Quran'}
          </Link>
          <Link to="/features" className="noor-btn-ghost !py-2 !text-xs">
            <i className="ri-arrow-left-line rtl:rotate-180" />
            {isUr ? 'فیچرز پر واپس جائیں' : 'Back to Features'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TajweedPage() {
  if (TAJWEED_COMING_SOON) {
    return <TajweedComingSoonView />;
  }
  return <TajweedWorkbench />;
}

function TajweedWorkbench() {
  const { t, lang, settings, showToast } = useApp();
  const [mode, setMode] = useState<'practice' | 'test'>('practice');
  const [surahId, setSurahId] = useState(112);
  const [ayahIdx, setAyahIdx] = useState(0);
  const [ayahCount, setAyahCount] = useState(1);
  const [testIdx, setTestIdx] = useState(0);
  const [recState, setRecState] = useState<
    'idle' | 'listening' | 'paused' | 'recorded' | 'analyzing' | 'done'
  >('idle');
  const [micError, setMicError] = useState('');
  const [micFailureReason, setMicFailureReason] = useState<MicFailureReason | null>(null);
  const [micPermissionState, setMicPermissionState] = useState<
    PermissionState | 'permanently_denied' | 'unsupported'
  >('unsupported');
  const [bars, setBars] = useState<number[]>(() => Array(28).fill(10));
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [originalBlob, setOriginalBlob] = useState<Blob | null>(null);
  const [analysisBlob, setAnalysisBlob] = useState<Blob | null>(null);
  const [audioSource, setAudioSource] = useState<'mic' | 'upload'>('mic');
  const [uploadedFileName, setUploadedFileName] = useState<string | undefined>(undefined);
  const [recordedDurationSec, setRecordedDurationSec] = useState(0);
  const [audioMetrics, setAudioMetrics] = useState<AudioMetrics | null>(null);
  const [analysis, setAnalysis] = useState<TajweedAnalysisResult | null>(null);
  const [prevAnalysis, setPrevAnalysis] = useState<TajweedAnalysisResult | null>(null);
  const [progressStage, setProgressStage] = useState<TajweedProgressStage | null>(null);
  const [progressPercent, setProgressPercent] = useState<number | undefined>(undefined);
  const [playSegmentRequest, setPlaySegmentRequest] = useState<PlaySegmentRequest | null>(null);
  const [savedRecordings, setSavedRecordings] = useState<SavedTajweedRecording[]>([]);
  const [activeSavedId, setActiveSavedId] = useState<string | null>(null);
  const [isSavingRecording, setIsSavingRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [qariPlaying, setQariPlaying] = useState(false);
  const [selectedReciter, setSelectedReciter] = useState<string>(settings.reciter || 'alafasy');

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef(0);
  const tickRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animateLoopRef = useRef<(() => void) | null>(null);
  const recordingUrlRef = useRef<string | null>(null);
  const analysisPcm16kRef = useRef<Float32Array | null>(null);
  const accumulatedMsRef = useRef<number>(0);
  const segmentStartRef = useRef<number>(0);
  const durationIntervalRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const analyzingLockRef = useRef(false);
  const qariAudioRef = useRef<HTMLAudioElement | null>(null);
  const qariRevokeRef = useRef<(() => void) | undefined>(undefined);
  const qariSeqCancelledRef = useRef(false);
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

  const { ayahs, status } = useSurahReaderData(surahId, fallbackAyahs);

  const cleanupRecordingHardware = () => {
    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    animateLoopRef.current = null;
    if (durationIntervalRef.current !== null) {
      window.clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => void 0);
    audioCtxRef.current = null;
  };

  const stopQariAudio = () => {
    qariSeqCancelledRef.current = true;
    if (qariAudioRef.current) {
      qariAudioRef.current.pause();
      qariAudioRef.current = null;
    }
    if (qariRevokeRef.current) {
      qariRevokeRef.current();
      qariRevokeRef.current = undefined;
    }
    setQariPlaying(false);
  };

  useEffect(() => {
    let active = true;
    listTajweedRecordings()
      .then((items) => {
        if (active) setSavedRecordings(items);
      })
      .catch(() => {
        // IndexedDB optional in restricted private windows
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let permStatus: PermissionStatus | null = null;
    let cancelled = false;

    const refreshMicPerm = () => {
      void inspectMicrophoneEnvironment()
        .then((diag) => {
          if (cancelled) return;
          const nextState =
            diag.permissionStatus === 'permanently_denied'
              ? 'permanently_denied'
              : diag.permissionState;
          setMicPermissionState(nextState);
          if (diag.permissionStatus === 'granted') {
            setMicError('');
            setMicFailureReason(null);
          }
        })
        .catch(() => void 0);
    };

    refreshMicPerm();

    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'microphone' as PermissionName })
        .then((res) => {
          if (cancelled) return;
          permStatus = res;
          res.onchange = () => {
            if (!cancelled) refreshMicPerm();
          };
        })
        .catch(() => {
          // Handled via inspectMicrophoneEnvironment above
        });
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') refreshMicPerm();
    };
    window.addEventListener('focus', refreshMicPerm);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelled = true;
      if (permStatus) permStatus.onchange = null;
      window.removeEventListener('focus', refreshMicPerm);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      analyzingLockRef.current = false;
      abortRef.current?.abort();
      try {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
        }
      } catch {
        // ignore unmount stop edge case
      }
      cleanupRecordingHardware();
      stopQariAudio();
      if (recordingUrlRef.current) {
        URL.revokeObjectURL(recordingUrlRef.current);
        recordingUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (mode === 'practice' && ayahIdx > Math.max(0, ayahs.length - 1)) {
      setAyahIdx(0);
    }
  }, [ayahs.length, ayahIdx, mode]);

  const testPreset = TAJWEED_SELF_TEST[testIdx];
  const maxSpanAvailable = Math.max(1, Math.min(5, ayahs.length - ayahIdx));
  const effectiveAyahCount = mode === 'test' ? 1 : Math.min(ayahCount, maxSpanAvailable);
  const selectedAyahs = useMemo(() => {
    if (mode === 'test') return [];
    const list = ayahs.length > 0 ? ayahs : fallbackAyahs;
    return list.slice(ayahIdx, ayahIdx + effectiveAyahCount);
  }, [ayahIdx, ayahs, effectiveAyahCount, fallbackAyahs, mode]);

  const currentAyah = mode === 'test' ? null : (selectedAyahs[0] ?? fallbackAyahs[0]);
  const activeSurahId = mode === 'test' ? testPreset.surahId : surahId;
  const activeAyahNumber = mode === 'test' ? testPreset.ayah : (currentAyah?.n ?? 1);
  const lastAyahNumber =
    mode === 'test'
      ? testPreset.ayah
      : (selectedAyahs[selectedAyahs.length - 1]?.n ?? activeAyahNumber);
  const activeSurahName =
    mode === 'test'
      ? testPreset.surah
      : (SURAHS.find((s) => s.id === surahId)?.name ?? `Surah ${surahId}`);
  const verseAr =
    mode === 'test'
      ? testPreset.ar
      : selectedAyahs
          .map((a) => a.ar.trim())
          .filter(Boolean)
          .join(' ');
  const verseUr =
    mode === 'test'
      ? testPreset.ur
      : selectedAyahs
          .map((a) => a.ur.trim())
          .filter(Boolean)
          .join(' ');
  const ayahRangeText =
    activeAyahNumber === lastAyahNumber
      ? `${activeAyahNumber}`
      : `${activeAyahNumber}-${lastAyahNumber}`;
  const verseBadge =
    mode === 'test'
      ? `${testPreset.surah} · Ayah ${testPreset.ayah}`
      : activeAyahNumber === lastAyahNumber
        ? `${activeSurahName} · Ayah ${activeAyahNumber}`
        : `${activeSurahName} · Ayat ${activeAyahNumber}–${lastAyahNumber}`;
  const words = useMemo(() => splitQuranWords(verseAr), [verseAr]);
  const studyRules = useMemo(() => detectExpectedVerseRules(verseAr), [verseAr]);

  const clearAudioState = (preservePrevious = false) => {
    analyzingLockRef.current = false;
    abortRef.current?.abort();
    abortRef.current = null;
    try {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
    } catch {
      // ignore
    }
    cleanupRecordingHardware();
    recorderRef.current = null;
    if (recordingUrlRef.current) {
      URL.revokeObjectURL(recordingUrlRef.current);
      recordingUrlRef.current = null;
    }
    if (!preservePrevious) {
      setPrevAnalysis(null);
    }
    analysisPcm16kRef.current = null;
    setRecState('idle');
    setAnalysis(null);
    setOriginalBlob(null);
    setAnalysisBlob(null);
    setAudioSource('mic');
    setUploadedFileName(undefined);
    setRecordedDurationSec(0);
    setAudioMetrics(null);
    setRecordingUrl(null);
    setProgressStage(null);
    setProgressPercent(undefined);
    setPlaySegmentRequest(null);
    setActiveSavedId(null);
    setElapsedSec(0);
    accumulatedMsRef.current = 0;
    setBars(Array(28).fill(10));
    setMicError('');
    setMicFailureReason(null);
  };

  const toggleQariReference = async (reciterOverride?: string) => {
    const reciterToPlay = reciterOverride || selectedReciter || settings.reciter || 'alafasy';
    if (qariPlaying && !reciterOverride) {
      stopQariAudio();
      return;
    }
    const wasPlayingSame = qariPlaying && reciterOverride === selectedReciter;
    stopQariAudio();
    if (wasPlayingSame) return;

    const ayahQueue =
      mode === 'test'
        ? [testPreset.ayah]
        : selectedAyahs.length > 0
          ? selectedAyahs.map((a) => a.n)
          : [activeAyahNumber];

    qariSeqCancelledRef.current = false;
    setQariPlaying(true);

    const playAtIndex = async (idx: number) => {
      if (qariSeqCancelledRef.current || idx >= ayahQueue.length) {
        stopQariAudio();
        return;
      }
      try {
        const resolved = await resolvePlayableAudioSrc(reciterToPlay, activeSurahId, ayahQueue[idx]);
        if (qariSeqCancelledRef.current) {
          resolved.revoke?.();
          return;
        }
        qariRevokeRef.current = resolved.revoke;
        const audio = new Audio(resolved.src);
        qariAudioRef.current = audio;
        audio.onended = () => {
          if (qariRevokeRef.current) {
            qariRevokeRef.current();
            qariRevokeRef.current = undefined;
          }
          qariAudioRef.current = null;
          void playAtIndex(idx + 1);
        };
        audio.onerror = () => {
          stopQariAudio();
          showToast(
            lang === 'ur'
              ? 'حوالہ قراءت آڈیو لوڈ نہیں ہو سکی'
              : 'Unable to load reference recitation audio'
          );
        };
        await audio.play();
      } catch {
        stopQariAudio();
        showToast(
          lang === 'ur'
            ? 'حوالہ قراءت چلانے میں مسئلہ ہوا'
            : 'Could not play reference recitation'
        );
      }
    };

    void playAtIndex(0);
  };

  const acquireMicStream = acquireMicrophoneStream;

  const startRec = async () => {
    if (analyzingLockRef.current) return;
    stopQariAudio();
    abortRef.current?.abort();
    abortRef.current = null;
    if (recordingUrlRef.current) {
      URL.revokeObjectURL(recordingUrlRef.current);
      recordingUrlRef.current = null;
    }
    setRecordingUrl(null);
    setOriginalBlob(null);
    setAnalysisBlob(null);
    setUploadedFileName(undefined);
    setRecordedDurationSec(0);
    setAudioMetrics(null);
    setMicError('');
    setMicFailureReason(null);
    if (analysis) {
      setPrevAnalysis(analysis);
    }
    setAnalysis(null);

    if (!verseAr) {
      showToast(lang === 'ur' ? 'پہلے آیت منتخب کریں' : 'Pick a verse first');
      return;
    }

    const diag = await inspectMicrophoneEnvironment();
    setMicPermissionState(
      diag.permissionStatus === 'permanently_denied'
        ? 'permanently_denied'
        : diag.permissionState
    );

    if (!diag.isSecureContext) {
      setMicFailureReason('insecure_context');
      setMicError(
        lang === 'ur'
          ? 'مائیکروفون کے لیے محفوظ HTTPS کنکشن ضروری ہے۔ براہ کرم ایپ کو HTTPS لنک پر کھولیں۔'
          : 'Microphone access requires a secure HTTPS context. Open this app over HTTPS or localhost.'
      );
      return;
    }
    if (!diag.hasMediaDevices || !diag.hasMediaRecorder) {
      setMicFailureReason('unsupported_browser');
      setMicError(
        lang === 'ur'
          ? 'آپ کا براؤزر مائیکروفون ریکارڈنگ کو سپورٹ نہیں کرتا۔ براہ کرم جدید Chrome، Edge یا Safari استعمال کریں۔'
          : 'Audio recording (MediaDevices / MediaRecorder) is not supported in this browser. Please use a modern Chrome, Edge, or Safari browser.'
      );
      return;
    }

    // Create/resume AudioContext synchronously inside user click before awaiting getUserMedia
    let userCtx: AudioContext | null = null;
    const AudioCtx =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined;
    if (AudioCtx) {
      try {
        userCtx = new AudioCtx();
        if (userCtx.state === 'suspended') {
          void userCtx.resume().catch(() => void 0);
        }
      } catch {
        userCtx = null;
      }
    }

    try {
      const stream = await acquireMicStream();
      streamRef.current = stream;
      setMicPermissionState('granted');

      if (userCtx) {
        if (userCtx.state === 'suspended') {
          await userCtx.resume().catch(() => void 0);
        }
        audioCtxRef.current = userCtx;
        const analyser = userCtx.createAnalyser();
        analyser.fftSize = 128;
        userCtx.createMediaStreamSource(stream).connect(analyser);
        const freqData = new Uint8Array(analyser.frequencyBinCount);

        const animate = () => {
          tickRef.current += 1;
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
        animateLoopRef.current = animate;
        animate();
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
      rec.onerror = () => {
        cleanupRecordingHardware();
        recorderRef.current = null;
        setRecState('idle');
        setMicError(
          lang === 'ur'
            ? 'ریکارڈنگ کے دوران آڈیو اسٹریم میں خرابی آگئی۔ براہ کرم دوبارہ کوشش کریں۔'
            : 'Audio recording stream encountered an error. Please check your microphone and try again.'
        );
      };

      // Safari/WebKit audio/mp4 records cleanly without short 250ms timeslices
      if ((rec.mimeType || preferredMime).includes('mp4')) {
        rec.start();
      } else {
        try {
          rec.start(250);
        } catch {
          rec.start();
        }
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
      setAudioSource('mic');
      setRecState('listening');
    } catch (err) {
      userCtx?.close().catch(() => void 0);
      cleanupRecordingHardware();
      const latestDiag = await inspectMicrophoneEnvironment();
      setMicPermissionState(
        latestDiag.permissionStatus === 'permanently_denied'
          ? 'permanently_denied'
          : latestDiag.permissionState
      );
      const classified = classifyMicrophoneError(err, latestDiag);
      setMicFailureReason(classified.reason);
      setMicError(formatMicrophoneErrorMessage(classified.reason, classified.detail, lang));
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
      showToast(lang === 'ur' ? 'وقفہ ممکن نہیں ہو سکا' : 'Pause is not supported on this device');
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
      if (animateLoopRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        animateLoopRef.current();
      }
      setRecState('listening');
    } catch {
      showToast(lang === 'ur' ? 'دوبارہ شروع کرنے میں مسئلہ' : 'Could not resume recording');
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
        }, 1500);
        rec.onstop = () => {
          window.clearTimeout(timer);
          const mime = chunksRef.current[0]?.type || rec.mimeType || 'audio/webm';
          resolve(
            chunksRef.current.length > 0 ? new Blob(chunksRef.current, { type: mime }) : null
          );
        };
        try {
          if (typeof rec.requestData === 'function' && rec.state === 'recording') {
            rec.requestData();
          }
          rec.stop();
        } catch {
          window.clearTimeout(timer);
          resolve(null);
        }
      });

    const rawBlob = await finalizeBlob();
    cleanupRecordingHardware();

    if (!rawBlob || rawBlob.size < 512) {
      setRecState('idle');
      setMicError(
        lang === 'ur'
          ? 'کوئی آڈیو ڈیٹا ریکارڈ نہیں ہو سکا۔ براہ کرم مائیکروفون چیک کر کے دوبارہ کوشش کریں۔'
          : 'No audio data was captured from the microphone. Please check your input device and try again.'
      );
      return;
    }

    const fallbackSec = Math.max(0, Number((recordedMs / 1000).toFixed(2)));
    const processed = await preprocessRecordedAudio(rawBlob, fallbackSec);
    const actualDuration = processed.metrics.durationSec || fallbackSec;

    if (actualDuration < 0.45 && recordedMs < 450) {
      setRecState('idle');
      setMicError(
        lang === 'ur'
          ? 'ریکارڈنگ بہت مختصر تھی۔ کم از کم ۱ سیکنڈ تلاوت ریکارڈ کریں۔'
          : 'Recording was too short. Please recite clearly for at least 1 second.'
      );
      return;
    }

    // Only reject completely dead/muted hardware captures, never soft microphones
    if (
      processed.decodedSuccessfully &&
      processed.metrics.peakAmplitude < 0.0005 &&
      processed.metrics.rmsLevel < 0.0002
    ) {
      setRecState('idle');
      setMicError(
        lang === 'ur'
          ? 'مائیکروفون مکمل طور پر خاموش یا میوٹ ہے — کوئی آواز موصول نہیں ہوئی۔ سسٹم/براؤزر مائیک سیٹنگ چیک کریں۔'
          : 'Microphone track was completely silent (hardware muted or wrong input device). Check your microphone settings and try again.'
      );
      return;
    }

    if (recordingUrlRef.current) {
      URL.revokeObjectURL(recordingUrlRef.current);
    }
    // Keep original recording Blob intact for high-fidelity playback & download
    const nextUrl = URL.createObjectURL(rawBlob);
    recordingUrlRef.current = nextUrl;
    analysisPcm16kRef.current = processed.pcm16k ?? null;
    setRecordingUrl(nextUrl);
    setOriginalBlob(rawBlob);
    setAnalysisBlob(processed.blob);
    setAudioSource('mic');
    setUploadedFileName(undefined);
    setRecordedDurationSec(actualDuration);
    setAudioMetrics(processed.metrics);
    setActiveSavedId(null);
    setMicError('');
    setMicFailureReason(null);
    setRecState('recorded');
  };

  const handleUploadedAudioFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateAudioFile(file, lang);
    if (!validation.valid) {
      setMicError(validation.error || 'Unsupported audio file.');
      return;
    }

    const processed = await preprocessRecordedAudio(file);
    if (!processed.decodedSuccessfully && processed.metrics.durationSec <= 0) {
      setMicError(
        lang === 'ur'
          ? 'یہ آڈیو فائل براؤزر میں چل نہیں سکی یا خراب ہے۔ براہ کرم MP3، WAV، M4A یا OGG فائل منتخب کریں۔'
          : 'This audio file could not be decoded or played. Please select a valid MP3, WAV, M4A, OGG, or WEBM recording.'
      );
      return;
    }

    if (recordingUrlRef.current) {
      URL.revokeObjectURL(recordingUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    recordingUrlRef.current = nextUrl;
    analysisPcm16kRef.current = processed.pcm16k ?? null;
    setRecordingUrl(nextUrl);
    setOriginalBlob(file);
    setAnalysisBlob(processed.blob);
    setAudioSource('upload');
    setUploadedFileName(file.name);
    setRecordedDurationSec(processed.metrics.durationSec);
    setAudioMetrics(processed.metrics);
    setActiveSavedId(null);
    setMicError('');
    setMicFailureReason(null);
    if (analysis) {
      setPrevAnalysis(analysis);
    }
    setAnalysis(null);
    setRecState('recorded');
  };

  const submitAnalysis = async () => {
    if (analyzingLockRef.current) return;
    const blobForAnalysis = analysisBlob ?? originalBlob;
    if (!blobForAnalysis) {
      setMicError(
        lang === 'ur'
          ? 'تجزیہ کے لیے پہلے تلاوت ریکارڈ یا اپلوڈ کریں۔'
          : 'Record or upload your recitation first before analyzing.'
      );
      return;
    }

    analyzingLockRef.current = true;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setMicError('');
    setProgressStage('preparing');
    setProgressPercent(undefined);
    setRecState('analyzing');

    try {
      const result = await analyzeTajweedRecording({
        audioBlob: blobForAnalysis,
        pcm16k: analysisPcm16kRef.current ?? undefined,
        mimeType: blobForAnalysis.type || 'audio/wav',
        verseAr,
        words,
        surahId: activeSurahId,
        surahName: activeSurahName,
        ayahNumber: activeAyahNumber,
        lang,
        applicableRules: studyRules,
        audioMetrics: audioMetrics ?? undefined,
        signal: controller.signal,
        onProgress: (stage, pct) => {
          setProgressStage(stage);
          if (typeof pct === 'number') setProgressPercent(pct);
        },
      });
      if (abortRef.current !== controller) return;
      if (analysis && !prevAnalysis) {
        setPrevAnalysis(analysis);
      }
      setAnalysis(result);
      setActiveSavedId(null);
      setRecState('done');
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 120);
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg =
        err instanceof Error
          ? err.message
          : lang === 'ur'
            ? 'آواز کا تجزیہ مکمل نہ ہو سکا۔'
            : 'Unable to analyze your recitation audio right now.';
      setMicError(msg);
      setRecState('recorded');
    } finally {
      analyzingLockRef.current = false;
      setProgressStage(null);
      setProgressPercent(undefined);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleSaveAttempt = async () => {
    if (!originalBlob || isSavingRecording) return;
    setIsSavingRecording(true);
    try {
      const record: SavedTajweedRecording = {
        id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: verseBadge,
        surahId: activeSurahId,
        surahName: activeSurahName,
        ayahNumber: activeAyahNumber,
        verseAr,
        verseUr,
        sourceMode: mode === 'test' ? 'self-test' : 'choose-ayat',
        createdAt: Date.now(),
        durationSec: recordedDurationSec || audioMetrics?.durationSec || 0,
        mimeType: originalBlob.type || 'audio/webm',
        blob: originalBlob,
        audioMetrics: audioMetrics ?? undefined,
        analysis: analysis ?? undefined,
        previousAnalysis: prevAnalysis ?? undefined,
        analyzedAt: analysis?.analyzedAt,
      };
      await saveTajweedRecording(record);
      setSavedRecordings((prev) => [record, ...prev]);
      setActiveSavedId(record.id);
      showToast(lang === 'ur' ? 'تلاوت محفوظ کر لی گئی' : 'Recitation attempt saved locally');
    } catch {
      showToast(lang === 'ur' ? 'محفوظ کرنے میں مسئلہ ہوا' : 'Could not save recording locally');
    } finally {
      setIsSavingRecording(false);
    }
  };

  const handleLoadSavedAttempt = (item: SavedTajweedRecording) => {
    stopQariAudio();
    if (recordingUrlRef.current) {
      URL.revokeObjectURL(recordingUrlRef.current);
    }
    const url = URL.createObjectURL(item.blob);
    recordingUrlRef.current = url;
    analysisPcm16kRef.current = null;
    setRecordingUrl(url);
    setOriginalBlob(item.blob);
    setAnalysisBlob(item.blob);
    setAudioSource('mic');
    setUploadedFileName(undefined);
    setRecordedDurationSec(item.durationSec);
    setAudioMetrics(item.audioMetrics ?? null);
    setPrevAnalysis(item.previousAnalysis ?? null);
    setAnalysis(item.analysis ?? null);
    setActiveSavedId(item.id);
    setMicError('');
    setRecState(item.analysis ? 'done' : 'recorded');
  };

  const handleDeleteSavedAttempt = async (id: string) => {
    try {
      await deleteTajweedRecording(id);
      setSavedRecordings((prev) => prev.filter((item) => item.id !== id));
      if (activeSavedId === id) {
        setActiveSavedId(null);
      }
      showToast(lang === 'ur' ? 'محفوظ شدہ ریکارڈنگ حذف ہو گئی' : 'Saved attempt deleted');
    } catch {
      showToast(lang === 'ur' ? 'حذف کرنے میں مسئلہ' : 'Unable to delete saved attempt');
    }
  };

  const handleReplaySegment = (startSec: number, endSec: number) => {
    setPlaySegmentRequest({
      startSec,
      endSec,
      nonce: Date.now() + Math.random(),
    });
  };

  const handleDeleteRecording = () => {
    stopQariAudio();
    clearAudioState(false);
    showToast(lang === 'ur' ? 'ریکارڈنگ حذف کر دی گئی' : 'Recording deleted');
  };

  const formatTimer = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div>
      <PageHeader
        eyebrow={lang === 'ur' ? 'اے آئی تجوید کوچ' : 'AI Tajweed coach'}
        title={t('tajweedTitle')}
        subtitle={t('tajweedSub')}
        backTo="/features"
        icon="ri-mic-2-line"
        actions={
          <span className="noor-pill">
            {status === 'offline'
              ? lang === 'ur'
                ? 'آف لائن'
                : 'Offline'
              : lang === 'ur'
                ? 'قرآن ڈیٹا'
                : 'Quran data'}
          </span>
        }
      />

      <div className="noor-card mb-4 p-3.5">
        <div className="flex rounded-full border border-border bg-surface p-1">
          {(['practice', 'test'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                stopQariAudio();
                setMode(m);
                clearAudioState();
              }}
              className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === m
                  ? 'noor-btn-selected'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {m === 'practice'
                ? lang === 'ur'
                  ? 'کوئی بھی آیت منتخب کریں'
                  : 'Choose any ayah'
                : lang === 'ur'
                  ? 'تجوید سیلف ٹیسٹ'
                  : 'Tajweed self-test'}
            </button>
          ))}
        </div>

        {mode === 'practice' ? (
          <div className="mt-3 grid min-w-0 gap-2 sm:grid-cols-[1fr_auto_auto]">
            <select
              value={surahId}
              onChange={(e) => {
                stopQariAudio();
                setSurahId(Number(e.target.value));
                setAyahIdx(0);
                setAyahCount(1);
                clearAudioState();
              }}
              className="noor-input min-w-0 w-full cursor-pointer py-2 text-xs"
              aria-label={t('surah')}
            >
              {SURAHS.map((s) => (
                <option key={s.id} value={s.id} className="bg-background">
                  {s.id}. {s.name} — {s.arabic} ({s.ayahs})
                </option>
              ))}
            </select>

            <div className="flex min-w-0 items-center justify-between gap-1 rounded-btn border border-border bg-surface px-1.5 py-1">
              <button
                type="button"
                onClick={() => {
                  stopQariAudio();
                  setAyahIdx((i) => Math.max(0, i - 1));
                  clearAudioState();
                }}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
                aria-label="Previous ayah"
              >
                <i className="ri-arrow-left-s-line" />
              </button>
              <span className="min-w-[78px] text-center text-[11px] font-bold text-foreground">
                {lang === 'ur' ? 'آیت' : 'Ayah'}{' '}
                {activeAyahNumber === lastAyahNumber
                  ? activeAyahNumber
                  : `${activeAyahNumber}–${lastAyahNumber}`}
                <span className="text-muted-foreground"> / {ayahs.length || '—'}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  stopQariAudio();
                  setAyahIdx((i) => Math.min(Math.max(0, ayahs.length - 1), i + 1));
                  clearAudioState();
                }}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
                aria-label="Next ayah"
              >
                <i className="ri-arrow-right-s-line" />
              </button>
            </div>

            <select
              value={effectiveAyahCount}
              onChange={(e) => {
                stopQariAudio();
                setAyahCount(Number(e.target.value));
                clearAudioState();
              }}
              aria-label={lang === 'ur' ? 'آیات کی تعداد' : 'Number of ayat'}
              className="noor-input cursor-pointer py-2 text-xs sm:w-auto"
            >
              {Array.from({ length: maxSpanAvailable }, (_, idx) => idx + 1).map((cnt) => (
                <option key={cnt} value={cnt} className="bg-background">
                  {cnt === 1
                    ? lang === 'ur'
                      ? '۱ آیت'
                      : '1 Ayah'
                    : lang === 'ur'
                      ? `${cnt} آیات`
                      : `${cnt} Ayat`}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="mt-3 grid min-w-0 grid-cols-3 gap-2">
            {TAJWEED_SELF_TEST.map((item, idx) => (
              <button
                key={item.globalAyah}
                type="button"
                onClick={() => {
                  stopQariAudio();
                  setTestIdx(idx);
                  clearAudioState();
                }}
                className={`min-w-0 cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors ${
                  idx === testIdx
                    ? 'border-primary/60 bg-primary/10'
                    : 'border-border bg-surface hover:border-primary/40'
                }`}
              >
                <span className="block truncate text-[10px] font-bold text-foreground">{item.surah}</span>
                <span className="block text-[10px] text-muted-foreground">
                  {lang === 'ur' ? 'آیت' : 'Ayah'} {item.ayah}
                </span>
              </button>
            ))}
          </div>
        )}

        {mode === 'test' && (
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
            {lang === 'ur'
              ? 'ٹیسٹ موڈ میں آپ کی ریکارڈ شدہ آواز کی بنیاد پر تجوید اور مخارج کا جائزہ لیا جاتا ہے۔'
              : 'Self-test mode evaluates your actual recorded recitation against authentic Hafs Tajweed rules.'}
          </p>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="noor-card overflow-hidden p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="noor-pill">{verseBadge}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleQariReference()}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <i
                  className={
                    qariPlaying ? 'ri-stop-circle-line text-accent' : 'ri-volume-up-line text-primary'
                  }
                />
                {qariPlaying
                  ? lang === 'ur'
                    ? 'قراءت روکیں'
                    : 'Stop Qari'
                  : lang === 'ur'
                    ? 'قاری سے سنیں'
                    : 'Listen Qari'}
              </button>
              <span className="text-[10px] text-muted-foreground">
                {words.length} {lang === 'ur' ? 'کلمات' : 'words'}
              </span>
            </div>
          </div>

          <p
            className="font-arabic mt-5 text-center leading-[2.3] text-foreground"
            style={{ fontSize: `${Math.max(24, settings.arabicSize - 2)}px` }}
            dir="rtl"
          >
            {verseAr ? (
              <QuranArabicText text={verseAr} />
            ) : lang === 'ur' ? (
              'آیت منتخب کریں'
            ) : (
              'Select a verse to practise'
            )}
          </p>
          <p className="font-urdu mt-2 text-center text-sm text-muted-foreground" dir="rtl">
            {verseUr}
          </p>

          <div className="mt-6 flex flex-col items-center">
            <button
              type="button"
              onClick={
                recState === 'listening'
                  ? stopRec
                  : recState === 'paused'
                    ? resumeRec
                    : recState === 'analyzing'
                      ? undefined
                      : startRec
              }
              disabled={recState === 'analyzing'}
              className={`relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
                recState === 'listening'
                  ? 'border-accent bg-accent/15 text-accent'
                  : recState === 'paused'
                    ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                    : 'border-primary/50 bg-primary/10 text-primary hover:bg-primary/20'
              } ${recState === 'analyzing' ? 'animate-glow opacity-80' : ''}`}
              aria-label={t(recState === 'listening' ? 'tajweedStop' : 'tajweedRecord')}
            >
              {recState === 'listening' && (
                <span className="absolute inset-0 animate-ping rounded-full border border-accent/40" />
              )}
              <i
                className={`${
                  recState === 'analyzing'
                    ? 'ri-loader-4-line animate-spin'
                    : recState === 'listening'
                      ? 'ri-mic-fill'
                      : recState === 'paused'
                        ? 'ri-pause-circle-line'
                        : 'ri-mic-2-line'
                } text-4xl`}
              />
            </button>

            <div className="mt-3 flex items-center gap-2 text-center text-xs font-semibold text-foreground">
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
                {recState === 'idle' && t('tajweedReady')}
                {recState === 'listening' &&
                  (lang === 'ur' ? 'ریکارڈنگ جاری ہے… واضح تلاوت کریں' : 'Recording… recite clearly')}
                {recState === 'paused' &&
                  (lang === 'ur' ? 'ریکارڈنگ موقوف ہے' : 'Recording paused')}
                {recState === 'recorded' &&
                  (lang === 'ur'
                    ? 'آڈیو تیار ہے — سنیں یا تجزیہ شروع کریں'
                    : 'Audio ready — listen, manage, or analyze')}
                {recState === 'analyzing' && t('tajweedAnalyzing')}
                {recState === 'done' &&
                  (lang === 'ur' ? 'آڈیو تجوید جائزہ مکمل' : 'Audio Tajweed evaluation ready')}
              </span>
            </div>

            {(micPermissionState === 'denied' || micPermissionState === 'permanently_denied') &&
              recState === 'idle' &&
              !micError && (
                <div className="mt-2 flex flex-col items-center gap-1.5 text-center text-[11px] text-amber-600 dark:text-amber-400">
                  <p>
                    <i className="ri-mic-off-line mr-1" />
                    {isNativeOrFileShell()
                      ? micPermissionState === 'permanently_denied'
                        ? lang === 'ur'
                          ? 'مائیکروفون کی اجازت مستقل بند ہے — نیچے App Settings سے Allow کریں یا آڈیو اپلوڈ کریں۔'
                          : 'Microphone permission is permanently denied — open App Settings to allow access or upload an audio clip.'
                        : lang === 'ur'
                          ? 'ایپ میں مائیکروفون کی اجازت ابھی بند ہے — اجازت دینے کے لیے Record دبائیں یا آڈیو اپلوڈ کریں۔'
                          : 'Microphone permission is off for the app — tap Record to allow permission or upload an audio clip.'
                      : lang === 'ur'
                        ? 'براؤزر میں مائیکروفون کی اجازت بند ہے — شروع کرنے پر ہدایات دکھائی جائیں گی یا آڈیو اپلوڈ کریں۔'
                        : 'Browser microphone access is currently blocked — tap Start for instructions or upload an audio file.'}
                  </p>
                  {isNativeOrFileShell() && micPermissionState === 'permanently_denied' && (
                    <button
                      type="button"
                      onClick={() => openNativeAppPermissionSettings()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-btn bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <i className="ri-settings-3-line" />
                      {lang === 'ur' ? 'ایپ سیٹنگز کھولیں' : 'Open App Settings'}
                    </button>
                  )}
                </div>
              )}

            {/* Primary Recording & Upload Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {recState === 'idle' && (
                <>
                  <button
                    type="button"
                    onClick={startRec}
                    className="noor-btn-primary min-h-[44px] !px-5 !py-2 !text-xs"
                  >
                    <i className="ri-record-circle-line" />
                    {t('tajweedRecord')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-upload-2-line text-primary" />
                    {lang === 'ur' ? 'آڈیو اپلوڈ کریں' : 'Upload Audio'}
                  </button>
                </>
              )}

              {recState === 'listening' && (
                <>
                  <button
                    type="button"
                    onClick={pauseRec}
                    className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-pause-line" />
                    {t('tajweedPause')}
                  </button>
                  <button
                    type="button"
                    onClick={stopRec}
                    className="noor-btn-primary min-h-[44px] !px-5 !py-2 !text-xs"
                  >
                    <i className="ri-stop-circle-line" />
                    {t('tajweedStop')}
                  </button>
                </>
              )}

              {recState === 'paused' && (
                <>
                  <button
                    type="button"
                    onClick={resumeRec}
                    className="noor-btn-primary min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-play-circle-line" />
                    {t('tajweedResume')}
                  </button>
                  <button
                    type="button"
                    onClick={stopRec}
                    className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-stop-circle-line" />
                    {t('tajweedStop')}
                  </button>
                </>
              )}

              {(recState === 'recorded' || recState === 'done') && (
                <>
                  <button
                    type="button"
                    onClick={startRec}
                    className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-mic-2-line text-primary" />
                    {lang === 'ur' ? 'نئی ریکارڈنگ' : 'Record New'}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="noor-btn-ghost min-h-[44px] !px-4 !py-2 !text-xs"
                  >
                    <i className="ri-upload-2-line text-primary" />
                    {lang === 'ur' ? 'دوسری آڈیو اپلوڈ' : 'Upload Other'}
                  </button>
                </>
              )}

              {recState === 'analyzing' && (
                <button
                  type="button"
                  disabled
                  className="noor-btn-primary min-h-[44px] !px-5 !py-2 !text-xs opacity-75"
                >
                  <i className="ri-loader-4-line animate-spin" />
                  {t('tajweedAnalyzing')}
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex h-14 items-end justify-center gap-1" aria-hidden="true">
            {bars.map((val, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full transition-all duration-100 ${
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
            <div
              role="alert"
              className="mt-3 space-y-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs leading-relaxed text-foreground"
            >
              <div className="flex items-start gap-2">
                <i className="ri-error-warning-line mt-0.5 shrink-0 text-sm text-rose-500" />
                <p>{micError}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-rose-500/20 pt-2">
                {micFailureReason === 'permission_denied' && isNativeOrFileShell() && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!openNativeAppPermissionSettings()) {
                        showToast(
                          lang === 'ur'
                            ? 'Android Settings > Apps > Al Noor > Permissions > Microphone کھولیں'
                            : 'Open Android Settings > Apps > Al Noor > Permissions > Microphone'
                        );
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-btn bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"
                  >
                    <i className="ri-settings-3-line" />
                    {lang === 'ur' ? 'ایپ سیٹنگز کھولیں' : 'Open App Settings'}
                  </button>
                )}
                {micFailureReason === 'iframe_policy_blocked' && (
                  <>
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '/features/tajweed'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-btn bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <i className="ri-external-link-line" />
                      {lang === 'ur' ? 'الگ ٹیب میں کھولیں' : 'Open Standalone Tab'}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          void navigator.clipboard.writeText(window.location.href);
                          showToast(lang === 'ur' ? 'لنک کاپی ہو گیا' : 'App URL copied');
                        }
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-btn border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground"
                    >
                      <i className="ri-file-copy-line" />
                      {lang === 'ur' ? 'لنک کاپی کریں' : 'Copy URL'}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={startRec}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-1.5 text-[11px] font-semibold text-primary"
                >
                  <i className="ri-refresh-line" />
                  {lang === 'ur' ? 'دوبارہ کوشش کریں' : 'Check & Retry'}
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-btn border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground"
                >
                  <i className="ri-upload-2-line" />
                  {lang === 'ur' ? 'آڈیو فائل اپلوڈ کریں' : 'Upload Audio File'}
                </button>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".mp3,.wav,.webm,.ogg,.m4a,.mp4,.aac,.flac,audio/*"
            className="hidden"
            onChange={handleUploadedAudioFile}
          />

          {/* Audio Recording Management Interface */}
          {recordingUrl && originalBlob && recState !== 'listening' && recState !== 'paused' && (
            <TajweedAudioManager
              lang={lang}
              recordingUrl={recordingUrl}
              originalBlob={originalBlob}
              audioSource={audioSource}
              uploadedFileName={uploadedFileName}
              surahId={activeSurahId}
              ayahLabel={ayahRangeText}
              durationSec={recordedDurationSec}
              audioMetrics={audioMetrics}
              isAnalyzing={recState === 'analyzing'}
              hasAnalysis={Boolean(analysis)}
              isSaved={Boolean(activeSavedId)}
              isSaving={isSavingRecording}
              playSegmentRequest={playSegmentRequest}
              onSaveAttempt={handleSaveAttempt}
              onAnalyze={submitAnalysis}
              onDeleteConfirm={handleDeleteRecording}
            />
          )}

          {/* Saved Recitations History (IndexedDB — persists across restarts) */}
          {savedRecordings.length > 0 && recState !== 'listening' && recState !== 'paused' && (
            <div className="mt-4 rounded-xl border border-border/70 bg-surface/65 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {lang === 'ur' ? 'محفوظ تلاوتوں کا ریکارڈ' : 'Saved Recitation Attempts'} (
                  {savedRecordings.length})
                </p>
              </div>
              <ul className="mt-2 max-h-44 space-y-1.5 overflow-y-auto pr-0.5">
                {savedRecordings.slice(0, 8).map((item) => {
                  const isActive = activeSavedId === item.id;
                  return (
                    <li
                      key={item.id}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                        isActive
                          ? 'border-primary/50 bg-primary/10'
                          : 'border-border/70 bg-card/75 hover:border-primary/35'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadSavedAttempt(item)}
                        className="min-w-0 flex-1 cursor-pointer text-left rtl:text-right"
                      >
                        <p className="truncate font-semibold text-foreground">{item.title}</p>
                        <p className="text-[10px] text-muted-foreground" dir="ltr">
                          {new Date(item.createdAt).toLocaleDateString()} ·{' '}
                          {item.durationSec > 0 ? `${item.durationSec.toFixed(1)}s` : 'Audio'}
                          {item.analysis
                            ? ` · ${item.analysis.correctCount}/${item.analysis.words.length} ${
                                lang === 'ur' ? 'درست' : 'ok'
                              }`
                            : ''}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSavedAttempt(item.id)}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-500/15 hover:text-rose-500"
                        aria-label={lang === 'ur' ? 'محفوظ ریکارڈنگ حذف کریں' : 'Delete saved attempt'}
                      >
                        <i className="ri-delete-bin-line text-sm" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        <section ref={resultsRef} id="tajweed-results" className="noor-card min-w-0 overflow-hidden p-4 sm:p-5">
          <TajweedResultsPanel
            lang={lang}
            words={words}
            studyRules={studyRules}
            analysis={analysis}
            prevAnalysis={prevAnalysis}
            isAnalyzing={recState === 'analyzing'}
            progressStage={progressStage}
            progressPercent={progressPercent}
            canReplaySegment={Boolean(recordingUrl)}
            qariPlaying={qariPlaying}
            selectedReciter={selectedReciter}
            onSelectReciter={setSelectedReciter}
            onToggleQariReference={toggleQariReference}
            onReplaySegment={handleReplaySegment}
            onRecordAnother={startRec}
          />
        </section>
      </div>
    </div>
  );
}

export { FeaturesHubPage } from '@/src/pages/FeaturesHubPage';
export { LearnPage } from '@/src/pages/LearnPage';
export { RoutineTrackerPage as HabitsPage } from '@/src/pages/RoutineTrackerPage';
