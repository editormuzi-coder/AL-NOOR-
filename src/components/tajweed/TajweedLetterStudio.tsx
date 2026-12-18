import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  ARABIC_ALPHABET,
  getLetterRichMeta,
  type ArabicLetterLesson,
} from '@/src/data/tajweedLetters';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { isNativeOrFileShell } from '@/src/lib/runtime';
import {
  acquireMicrophoneStream,
  assessTajweedPracticeRecording,
  classifyMicrophoneError,
  formatMicrophoneErrorMessage,
  inspectMicrophoneEnvironment,
  openNativeAppPermissionSettings,
  preprocessRecordedAudio,
  selectSupportedAudioMimeType,
  type MicFailureReason,
  type PracticeAssessmentResult,
} from '@/src/lib/tajweedEngine';
import {
  saveLetterPracticeProgress,
  saveTajweedRecording,
  updateTajweedPracticeRecordingAssessment,
  type SavedTajweedRecording,
  type TajweedAcademyProgress,
} from '@/src/lib/tajweedStorage';
import { TajweedAudioControls } from './TajweedAudioControls';

interface TajweedLetterStudioProps {
  uiLang: TajweedLearningLanguage;
  progress: TajweedAcademyProgress;
  initialLetterId?: string | null;
  onProgressUpdated: (next: TajweedAcademyProgress) => void;
  onRecordingsChange: React.Dispatch<React.SetStateAction<SavedTajweedRecording[]>>;
  onBackToCurriculum: () => void;
}

export function TajweedLetterStudio({
  uiLang,
  progress,
  initialLetterId,
  onProgressUpdated,
  onRecordingsChange,
  onBackToCurriculum,
}: TajweedLetterStudioProps) {
  const { showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [filterMode, setFilterMode] = useState<'all' | 'difficult' | 'mastered'>('all');
  const [selectedId, setSelectedId] = useState<string>(
    () => initialLetterId || ARABIC_ALPHABET[0].id
  );
  const [activeDrillIdx, setActiveDrillIdx] = useState(0);

  // Mic & evaluation state
  const [recState, setRecState] = useState<'idle' | 'listening'>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [micError, setMicError] = useState('');
  const [micFailureReason, setMicFailureReason] = useState<MicFailureReason | null>(null);
  const [currentRecording, setCurrentRecording] = useState<SavedTajweedRecording | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [evaluating, setEvaluating] = useState(false);
  const [evalError, setEvalError] = useState('');
  const [assessment, setAssessment] = useState<PracticeAssessmentResult | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const peakRmsRef = useRef<number>(0);
  const startMsRef = useRef<number>(0);
  const rafRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialLetterId && ARABIC_ALPHABET.some((l) => l.id === initialLetterId)) {
      setSelectedId(initialLetterId);
    }
  }, [initialLetterId]);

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
    if (!currentRecording) {
      setPreviewUrl('');
      return;
    }
    const url = URL.createObjectURL(currentRecording.blob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [currentRecording]);

  useEffect(() => {
    setActiveDrillIdx(0);
    setCurrentRecording(null);
    setAssessment(null);
    setEvalError('');
    setMicError('');
  }, [selectedId]);

  const filteredLetters = useMemo(() => {
    return ARABIC_ALPHABET.filter((item) => {
      const rich = getLetterRichMeta(item.id);
      if (filterMode === 'difficult') return rich.difficult;
      if (filterMode === 'mastered') return Boolean(progress.letterProgress[item.id]?.mastered);
      return true;
    });
  }, [filterMode, progress.letterProgress]);

  const activeIndex = useMemo(
    () => Math.max(0, ARABIC_ALPHABET.findIndex((l) => l.id === selectedId)),
    [selectedId]
  );
  const letterOrder = activeIndex + 1;
  const letter: ArabicLetterLesson = ARABIC_ALPHABET[activeIndex] ?? ARABIC_ALPHABET[0];
  const rich = getLetterRichMeta(letter.id);
  const contrastLetter = rich.contrastPairId
    ? ARABIC_ALPHABET.find((l) => l.id === rich.contrastPairId) ?? null
    : null;
  const letterState = progress.letterProgress[letter.id];
  const isMastered = Boolean(letterState?.mastered);

  const drillSyllables = useMemo(() => {
    const tokens = rich.harakatLine.split(/\s+/).filter(Boolean);
    const labels = [
      pickT(uiLang, 'Fatha (Zabar)', 'زبر', 'مفتوح'),
      pickT(uiLang, 'Kasra (Zer)', 'زیر', 'مكسور'),
      pickT(uiLang, 'Damma (Pesh)', 'پیش', 'مضموم'),
      pickT(uiLang, 'Sukoon', 'سکون', 'ساكن'),
      pickT(uiLang, 'Shaddah', 'تشدید', 'مشدد'),
    ];
    return tokens.map((tok, i) => ({
      text: tok,
      label: labels[i] ?? '',
    }));
  }, [rich.harakatLine, uiLang]);

  const activeDrill = drillSyllables[activeDrillIdx] ?? {
    text: rich.listeningAudioText,
    label: pickT(uiLang, 'Letter Sound', 'حرف کی آواز', 'صوت الحرف'),
  };

  const masteredCount = useMemo(
    () => ARABIC_ALPHABET.filter((l) => progress.letterProgress[l.id]?.mastered).length,
    [progress.letterProgress]
  );

  const startRecording = async () => {
    setMicError('');
    setMicFailureReason(null);
    setEvalError('');
    setAssessment(null);

    const diag = await inspectMicrophoneEnvironment();
    if (!diag.isSecureContext || !diag.hasMediaDevices || !diag.hasMediaRecorder) {
      setMicFailureReason('unsupported_browser');
      setMicError(
        pickT(
          uiLang,
          'Microphone unavailable here. Open over HTTPS in Chrome/Safari or upload an audio clip.',
          'یہاں مائیکروفون دستیاب نہیں ہے۔ Chrome یا Safari میں HTTPS پر کھولیں یا آڈیو اپلوڈ کریں۔',
          'الميكروفون غير متاح هنا. افتح عبر HTTPS أو ارفع ملفاً صوتياً.'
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
        rec.start(mime.includes('mp4') ? undefined : 200);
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

  const stopRecording = async () => {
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

    if (!rawBlob || rawBlob.size < 450 || elapsedMs < 450) {
      setMicError(
        pickT(
          uiLang,
          'Recording was too short. Hold Record and pronounce the letter clearly.',
          'ریکارڈنگ بہت مختصر تھی۔ حرف واضح بول کر کم از کم ۱ سیکنڈ ریکارڈ کریں۔',
          'التسجيل قصير جداً. انطق الحرف بوضوح لمدة ثانية على الأقل.'
        )
      );
      return;
    }

    if (peakRms < 0.0015) {
      setMicError(
        pickT(
          uiLang,
          'Only silence detected. Speak clearly closer to the microphone.',
          'مائیکروفون میں آواز نہیں آئی۔ قریب سے واضح بولیں۔',
          'لم يتم التقاط صوت واضح.'
        )
      );
      return;
    }

    const processed = await preprocessRecordedAudio(rawBlob);
    const saved: SavedTajweedRecording = {
      id: `letter-${letter.id}-${Date.now()}`,
      title: `${pickT(uiLang, 'Letter Practice', 'حرف مشق', 'تدريب حرف')}: ${letter.letter} (${letter.name})`,
      surahId: 1,
      surahName: 'Noorani Letters',
      ayahNumber: letterOrder,
      verseAr: activeDrill.text,
      sourceMode: 'letter-practice',
      lessonId: `letter:${letter.id}`,
      lessonTitle: `${letter.name} (${letter.letter})`,
      letterId: letter.id,
      createdAt: Date.now(),
      durationSec: processed.metrics.durationSec || Math.max(1, elapsedSec),
      mimeType: processed.blob.type || 'audio/wav',
      blob: processed.blob,
      audioMetrics: processed.metrics,
    };

    await saveTajweedRecording(saved);
    onRecordingsChange((prev) => [saved, ...prev]);
    setCurrentRecording(saved);
    const nextProg = saveLetterPracticeProgress(progress, letter.id, {
      recordingId: saved.id,
      incrementPractice: true,
    });
    onProgressUpdated(nextProg);
    showToast(pickT(uiLang, 'Recording saved!', 'ریکارڈنگ محفوظ ہو گئی!', 'تم حفظ التسجيل!'));
  };

  const handleUploadAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const processed = await preprocessRecordedAudio(file);
    const saved: SavedTajweedRecording = {
      id: `letter-${letter.id}-${Date.now()}`,
      title: `${pickT(uiLang, 'Letter Practice', 'حرف مشق', 'تدريب حرف')}: ${letter.letter} (${letter.name})`,
      surahId: 1,
      surahName: 'Noorani Letters',
      ayahNumber: letterOrder,
      verseAr: activeDrill.text,
      sourceMode: 'letter-practice',
      lessonId: `letter:${letter.id}`,
      lessonTitle: `${letter.name} (${letter.letter})`,
      letterId: letter.id,
      createdAt: Date.now(),
      durationSec: processed.metrics.durationSec || 1,
      mimeType: processed.blob.type || 'audio/wav',
      blob: processed.blob,
      audioMetrics: processed.metrics,
    };
    await saveTajweedRecording(saved);
    onRecordingsChange((prev) => [saved, ...prev]);
    setCurrentRecording(saved);
    onProgressUpdated(
      saveLetterPracticeProgress(progress, letter.id, {
        recordingId: saved.id,
        incrementPractice: true,
      })
    );
  };

  const handleEvaluate = async () => {
    if (!currentRecording) return;
    setEvaluating(true);
    setEvalError('');
    try {
      const result = await assessTajweedPracticeRecording({
        audioBlob: currentRecording.blob,
        targetText: activeDrill.text,
        targetLabel: `${letter.name} (${letter.letter}) — ${activeDrill.label}`,
        practiceKind: 'letter',
        lang: uiLang,
        makhrajHint: `${letter.makhrajDetail} | ${letter.mouthTongueGuide}`,
        audioMetrics: currentRecording.audioMetrics,
      });
      setAssessment(result);
      const updatedRec = await updateTajweedPracticeRecordingAssessment(
        currentRecording.id,
        result
      );
      if (updatedRec) {
        onRecordingsChange((prev) =>
          prev.map((item) => (item.id === updatedRec.id ? updatedRec : item))
        );
        setCurrentRecording(updatedRec);
      }
      const nextProg = saveLetterPracticeProgress(progress, letter.id, {
        status: result.status,
        needsTeacherReview: result.needsTeacherReview,
        mastered: result.status === 'correct' ? true : undefined,
      });
      onProgressUpdated(nextProg);
    } catch (err) {
      setEvalError(
        err instanceof Error
          ? err.message
          : pickT(uiLang, 'Assessment failed. Retry.', 'تجزیہ نہ ہو سکا، دوبارہ کوشش کریں۔', 'تعذر التقييم.')
      );
    } finally {
      setEvaluating(false);
    }
  };

  const toggleMastered = () => {
    const nextState = !isMastered;
    onProgressUpdated(
      saveLetterPracticeProgress(progress, letter.id, { mastered: nextState })
    );
    showToast(
      nextState
        ? pickT(uiLang, `${letter.name} marked mastered`, `${letter.letter} مکمل قرار دیا گیا`, `تم إتقان ${letter.letter}`)
        : pickT(uiLang, 'Mastery mark cleared', 'نشان ہٹا دیا گیا', 'تم إلغاء التحديد')
    );
  };

  const goAdjacent = (delta: number) => {
    const nextIdx = (activeIndex + delta + ARABIC_ALPHABET.length) % ARABIC_ALPHABET.length;
    setSelectedId(ARABIC_ALPHABET[nextIdx].id);
  };

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top Studio Header */}
      <section className="noor-card space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToCurriculum}
            className="noor-btn-ghost min-h-[36px] !px-3 !py-1.5 !text-xs"
          >
            <i className={isRtl ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
            {pickT(uiLang, 'Beginner Modules', 'ابتدائی اسباق', 'وحدات المبتدئين')}
          </button>

          <span className="rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-bold tabular-nums text-primary">
            {masteredCount}/28 {pickT(uiLang, 'Letters Mastered', 'حروف مکمل', 'حروف متقنة')}
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-foreground">
            {pickT(
              uiLang,
              'Tap any of the 28 Arabic letters for its dedicated lesson & mic check:',
              '۲۸ عربی حروف میں سے کسی بھی حرف پر ٹیپ کر کے اس کی مکمل مشق کھولیں:',
              'اختر أي حرف من الحروف الـ ٢٨ لفتح درسه الفردي والتدريب الصوتي:'
            )}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', pickT(uiLang, 'All 28', 'تمام ۲۸', 'الكل ٢٨')],
                ['difficult', pickT(uiLang, 'Difficult Letters', 'مشکل حروف', 'الحروف الصعبة')],
                ['mastered', pickT(uiLang, 'Mastered', 'مکمل', 'المتقنة')],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilterMode(k)}
                className={`min-h-[32px] cursor-pointer rounded-btn border px-2.5 py-1 text-[11px] font-semibold ${
                  filterMode === k
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* 28 Arabic Alphabet Grid */}
        <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-14" dir="rtl">
          {filteredLetters.map((item, idx) => {
            const active = item.id === letter.id;
            const done = Boolean(progress.letterProgress[item.id]?.mastered);
            const itemRich = getLetterRichMeta(item.id);
            const itemOrder = ARABIC_ALPHABET.findIndex((a) => a.id === item.id) + 1 || idx + 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative flex min-h-[46px] cursor-pointer flex-col items-center justify-center rounded-xl border p-1 transition-all ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground ring-2 ring-primary/40'
                    : done
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-foreground'
                      : 'border-border bg-surface text-foreground hover:border-primary/60'
                }`}
              >
                <span className="font-arabic text-xl leading-none">{item.letter}</span>
                <span className="mt-0.5 text-[9px] opacity-80" dir="ltr">
                  {itemOrder}
                </span>
                {itemRich.difficult && !active && (
                  <span
                    className="absolute top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-amber-500"
                    title="High-attention letter"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Dedicated Single-Letter Learning Screen */}
      <article className="noor-card space-y-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-btn border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
              {pickT(uiLang, `Letter ${letterOrder} of 28`, `حرف ${letterOrder} از ۲۸`, `الحرف ${letterOrder} من ٢٨`)}
            </span>
            {rich.difficult && (
              <span className="rounded-btn border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                <i className="ri-focus-2-line mr-1" />
                {pickT(uiLang, 'High-Attention Letter', 'خاص توجہ طلب حرف', 'حرف يحتاج لعناية')}
              </span>
            )}
            {letterState?.needsTeacherReview && (
              <span className="rounded-btn border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                <i className="ri-user-voice-line mr-1" />
                {pickT(uiLang, 'Needs Teacher Review', 'استاد سے تصحیح درکار', 'يحتاج لمراجعة معلم')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={toggleMastered}
            className={`min-h-[36px] cursor-pointer rounded-btn border px-3 py-1 text-xs font-bold transition-colors ${
              isMastered
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'border-border bg-surface text-foreground hover:border-primary/50'
            }`}
          >
            <i className={isMastered ? 'ri-checkbox-circle-fill mr-1' : 'ri-check-line mr-1'} />
            {isMastered
              ? pickT(uiLang, 'Mastered', 'مکمل شدہ', 'متقن')
              : pickT(uiLang, 'Mark Mastered', 'مکمل نشان زد کریں', 'تحديد كمتقن')}
          </button>
        </div>

        {/* Hero Arabic Display & Authentic Audio */}
        <div className="noor-inset grid items-center gap-4 p-4 sm:grid-cols-[auto_1fr]">
          <div className="mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-primary/40 bg-card shadow-sm">
            <span className="font-arabic text-6xl leading-none text-foreground" dir="rtl">
              {letter.letter}
            </span>
          </div>

          <div className="space-y-2.5">
            <div>
              <h2 className="text-lg font-bold text-foreground sm:text-xl">
                {pickT(uiLang, letter.name, `${letter.nameUr} (${letter.name})`, rich.nameAr)}{' '}
                <span className="text-sm font-medium text-muted-foreground" dir="ltr">
                  · {rich.soundCue}
                </span>
              </h2>
              <p className="text-xs text-primary font-semibold">
                {pickT(uiLang, letter.makhrajDetail, letter.makhrajDetailUr, rich.makhrajAr)}
              </p>
            </div>

            <TajweedAudioControls
              mode="tts"
              ttsText={activeDrill.text}
              ttsHint={`Slow single Arabic pronunciation: ${letter.name} (${activeDrill.label})`}
              defaultSpeed={0.75}
              uiLang={uiLang}
              label={pickT(
                uiLang,
                `Listen: ${activeDrill.text} (${activeDrill.label})`,
                `سنیں: ${activeDrill.text} (${activeDrill.label})`,
                `استمع: ${activeDrill.text} (${activeDrill.label})`
              )}
            />

            {/* Tap any vowel combination */}
            <div className="flex flex-wrap items-center gap-1.5" dir="rtl">
              {drillSyllables.map((s, idx) => (
                <button
                  key={`${s.text}-${idx}`}
                  type="button"
                  onClick={() => setActiveDrillIdx(idx)}
                  className={`min-h-[36px] cursor-pointer rounded-lg border px-2.5 py-1 transition-colors ${
                    activeDrillIdx === idx
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-border bg-card text-foreground hover:border-primary/50'
                  }`}
                >
                  <span className="font-arabic text-lg">{s.text}</span>
                  <span className="ml-1 text-[10px] text-muted-foreground" dir="ltr">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Makhraj, Forms & Common Mistake Grid */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs">
            <p className="font-bold text-emerald-700 dark:text-emerald-300">
              <i className="ri-checkbox-circle-fill mr-1" />
              {pickT(uiLang, 'Mouth & Tongue Guide', 'منہ اور زبان کی درست حالت', 'كيفية النطق الصحيحة')}
            </p>
            <p className="mt-1.5 leading-relaxed text-foreground">
              {pickT(uiLang, letter.mouthTongueGuide, letter.mouthTongueGuideUr, rich.mouthGuideAr)}
            </p>
            <p className="mt-2 border-t border-emerald-500/20 pt-2 text-[11px] text-muted-foreground">
              {pickT(uiLang, rich.correctWayEn, rich.correctWayUr, rich.correctWayAr)}
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs">
            <p className="font-bold text-rose-700 dark:text-rose-300">
              <i className="ri-error-warning-line mr-1" />
              {pickT(uiLang, 'Common Mistake to Avoid', 'عام غلطی جس سے بچیں', 'الخطأ الشائع')}
            </p>
            <p className="mt-1.5 leading-relaxed text-foreground">
              {pickT(uiLang, letter.commonMistake, letter.commonMistakeUr, rich.commonMistakeAr)}
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-rose-500/20 pt-2 text-[11px]">
              <span className="font-semibold text-muted-foreground">
                {pickT(uiLang, 'Forms (Start · Mid · End):', 'شکلیں (شروع، درمیاں، آخر):', 'أشكال الحرف:')}
              </span>
              <span className="font-arabic text-base text-foreground" dir="rtl">
                {letter.forms.isolated} · {letter.forms.initial} · {letter.forms.medial} · {letter.forms.final}
              </span>
            </div>
          </div>
        </div>

        {/* Contrast Pair & Quranic Example */}
        <div className="grid gap-3 sm:grid-cols-2">
          {contrastLetter && (
            <div className="noor-inset flex items-center justify-between gap-3 p-3.5 text-xs">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {pickT(uiLang, 'Confused Pair Comparison', 'ملتے جلتے حرف سے فرق', 'المقارنة مع الحرف المقارب')}
                </p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {letter.letter} ({letter.name}) vs. {contrastLetter.letter} ({contrastLetter.name})
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {pickT(
                    uiLang,
                    contrastLetter.makhrajDetail,
                    contrastLetter.makhrajDetailUr,
                    getLetterRichMeta(contrastLetter.id).makhrajAr
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(contrastLetter.id)}
                className="noor-btn-ghost shrink-0 !px-3 !py-1.5 !text-xs"
              >
                {pickT(uiLang, `Open ${contrastLetter.letter}`, `${contrastLetter.letter} دیکھیں`, `افتح ${contrastLetter.letter}`)}
              </button>
            </div>
          )}

          <div className="noor-inset flex items-center justify-between gap-3 p-3.5 text-xs">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                {pickT(uiLang, 'Quranic Word Example', 'قرآنی مثال', 'مثال قرآني')} · {letter.exampleRef}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {letter.translit} · {letter.name} ({letter.nameUr})
              </p>
            </div>
            <span className="font-arabic shrink-0 text-2xl text-foreground" dir="rtl">
              {letter.exampleWord}
            </span>
          </div>
        </div>

        {/* Practice Recording & AI Assessment Studio */}
        <div className="rounded-2xl border border-primary/45 bg-primary/5 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                <i className="ri-mic-2-line mr-1" />
                {pickT(
                  uiLang,
                  `Record & Check Pronunciation: ${activeDrill.text}`,
                  `اپنی آواز ریکارڈ کر کے جانچیں: ${activeDrill.text}`,
                  `سجّل وقيّم نطقك: ${activeDrill.text}`
                )}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {pickT(
                  uiLang,
                  'Record cleanly -> listen back -> submit for AI feedback. Previous clips stay saved in My Recordings.',
                  'صاف آواز میں ریکارڈ کریں، خود سنیں، اور AI سے تصدیق لیں۔ تمام ریکارڈنگز محفوظ رہتی ہیں۔',
                  'سجّل بوضوح ثم استمع لصوتك ثم أرسله للتقييم الذكي.'
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {recState === 'idle' ? (
              <>
                <button
                  type="button"
                  disabled={evaluating}
                  onClick={() => void startRecording()}
                  className="noor-btn-primary min-h-[42px] !px-4 !py-2 !text-xs"
                >
                  <i className="ri-mic-2-line" />
                  {currentRecording
                    ? pickT(uiLang, 'Record Again', 'دوبارہ ریکارڈ کریں', 'إعادة التسجيل')
                    : pickT(uiLang, 'Start Recording', 'ریکارڈ شروع کریں', 'ابدأ التسجيل')}
                </button>
                <button
                  type="button"
                  disabled={evaluating}
                  onClick={() => fileInputRef.current?.click()}
                  className="noor-btn-ghost min-h-[42px] !px-3.5 !py-2 !text-xs"
                >
                  <i className="ri-upload-2-line" />
                  {pickT(uiLang, 'Upload Audio', 'آڈیو اپلوڈ', 'رفع صوت')}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => void stopRecording()}
                className="min-h-[42px] cursor-pointer rounded-btn bg-rose-600 px-5 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                <i className="ri-stop-circle-line mr-1.5" />
                {pickT(uiLang, 'Stop & Save', 'روکیں اور محفوظ کریں', 'إيقاف وحفظ')} ({elapsedSec}s)
              </button>
            )}

            {currentRecording && recState === 'idle' && (
              <button
                type="button"
                disabled={evaluating}
                onClick={() => void handleEvaluate()}
                className="min-h-[42px] cursor-pointer rounded-btn border border-emerald-600/50 bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {evaluating ? (
                  <>
                    <i className="ri-loader-4-line mr-1.5 animate-spin" />
                    {pickT(uiLang, 'Checking Audio…', 'آڈیو چیک ہو رہی ہے…', 'جارٍ التقييم…')}
                  </>
                ) : (
                  <>
                    <i className="ri-sparkling-2-line mr-1.5" />
                    {pickT(uiLang, 'Submit for AI Check', 'AI جانچ کے لیے بھیجیں', 'إرسال للتقييم الذكي')}
                  </>
                )}
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleUploadAudio}
          />

          {previewUrl && (
            <div className="rounded-xl border border-border bg-card p-2.5">
              <p className="mb-1 text-[10px] font-bold text-primary">
                {pickT(uiLang, 'Play Back Your Take:', 'اپنی ریکارڈنگ سنیں:', 'استمع لتسجيلك:')}
              </p>
              <audio controls src={previewUrl} className="h-9 w-full">
                <track kind="captions" />
              </audio>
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

          {evalError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
              {evalError}
            </div>
          )}

          {assessment && (
            <div
              className={`rounded-xl border p-3.5 text-xs space-y-2 ${
                assessment.status === 'correct'
                  ? 'border-emerald-500/50 bg-emerald-500/12'
                  : assessment.status === 'unable_to_assess' || assessment.needsTeacherReview
                    ? 'border-amber-500/50 bg-amber-500/12'
                    : 'border-rose-500/50 bg-rose-500/10'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-foreground">
                  {assessment.status === 'correct'
                    ? pickT(uiLang, 'Clear Pronunciation Detected', 'درست تلفظ کی تصدیق', 'نطق واضح وصحيح')
                    : assessment.status === 'unable_to_assess'
                      ? pickT(uiLang, 'Unable to Assess — Needs Teacher Review', 'یقینی فیصلہ ممکن نہیں — استاد سے سنوائیں', 'تعذر التقييم — يحتاج لمراجعة معلم')
                      : assessment.status === 'possible_issue'
                        ? pickT(uiLang, 'Possible Articulation Issue', 'ممکنہ مخرج کی غلطی', 'احتمال وجود خطأ في المخرج')
                        : pickT(uiLang, 'Needs More Practice', 'مزید مشق کی ضرورت ہے', 'يحتاج لمزيد من التدريب')}
                </span>
                <span className="rounded-btn border border-border bg-card px-2 py-0.5 text-[10px] font-bold tabular-nums text-foreground">
                  {assessment.confidence}% · {assessment.audioQuality}
                </span>
              </div>

              <p className="text-foreground">
                <strong>{pickT(uiLang, 'Heard: ', 'سنا گیا تلفظ: ', 'المسموع: ')}</strong>
                {pickT(
                  uiLang,
                  assessment.observedSoundEn,
                  assessment.observedSoundUr,
                  assessment.observedSoundAr
                )}
              </p>
              <p className="text-foreground">
                {pickT(uiLang, assessment.feedbackEn, assessment.feedbackUr, assessment.feedbackAr)}
              </p>
              <p className="text-muted-foreground">
                <strong className="text-primary">
                  {pickT(uiLang, 'Tip: ', 'اصلاح: ', 'التوجيه: ')}
                </strong>
                {pickT(uiLang, assessment.howToFixEn, assessment.howToFixUr, assessment.howToFixAr)}
              </p>

              {assessment.needsTeacherReview && (
                <p className="rounded-lg border border-amber-500/40 bg-card/70 px-2.5 py-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  <i className="ri-user-voice-line mr-1" />
                  {pickT(
                    uiLang,
                    'Flagged "Needs Teacher Review": short isolated letter recordings can sound similar over microphones — confirm with a qualified Qari.',
                    'نشان زد: "استاد سے تصحیح درکار" — تنہا حرف کی ریکارڈنگ مائیک پر کبھی غیر واضح ہو سکتی ہے، قاری صاحب سے ضرور سنوائیں۔',
                    'معلّم كـ "يحتاج لمراجعة معلم": تأكد من النطق مع معلم متقن.'
                  )}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Bottom Prev / Next Letter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <button
            type="button"
            onClick={() => goAdjacent(-1)}
            className="noor-btn-ghost min-h-[40px] !px-3.5 !py-2 !text-xs"
          >
            <i className={isRtl ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} />
            {pickT(uiLang, 'Previous Letter', 'پچھلا حرف', 'الحرف السابق')}
          </button>
          <button
            type="button"
            onClick={() => goAdjacent(1)}
            className="noor-btn-primary min-h-[40px] !px-4 !py-2 !text-xs"
          >
            {pickT(uiLang, 'Next Letter', 'اگلا حرف', 'الحرف التالي')}
            <i className={isRtl ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
          </button>
        </div>
      </article>
    </div>
  );
}
