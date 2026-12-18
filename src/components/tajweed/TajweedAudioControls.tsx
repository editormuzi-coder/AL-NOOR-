import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { formatQuranArabicDisplay, resolvePlayableAudioSrc } from '@/src/lib/quranData';
import { fetchQariVerseWords, type QariVerseWord } from '@/src/lib/tajweedEngine';

interface TajweedAudioControlsProps {
  mode: 'qari' | 'qari-word' | 'tts';
  surahId?: number;
  ayahNum?: number;
  wordAudioUrl?: string | null;
  ttsText?: string;
  ttsHint?: string;
  label?: string;
  compact?: boolean;
  defaultSpeed?: 0.75 | 1 | 1.25;
  uiLang?: TajweedLearningLanguage;
}

const SPEED_OPTIONS = [0.75, 1, 1.25] as const;

export function TajweedAudioControls({
  mode,
  surahId,
  ayahNum,
  wordAudioUrl,
  ttsText,
  ttsHint,
  label,
  compact = false,
  defaultSpeed = 1,
  uiLang,
}: TajweedAudioControlsProps) {
  const { lang: appLang, settings, showToast } = useApp();
  const activeLang: TajweedLearningLanguage =
    uiLang ?? (appLang === 'ur' ? 'ur' : 'en');
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');
  const [speed, setSpeed] = useState<number>(defaultSpeed);
  const [progressPct, setProgressPct] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const revokeRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);

  const cleanupAudio = (resetStatus = true) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (revokeRef.current) {
      revokeRef.current();
      revokeRef.current = null;
    }
    if (resetStatus && mountedRef.current) {
      setStatus('idle');
      setProgressPct(0);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cleanupAudio(false);
    };
  }, []);

  useEffect(() => {
    cleanupAudio(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, surahId, ayahNum, wordAudioUrl, ttsText, ttsHint]);

  const attachAndPlay = async (src: string, revoke?: () => void) => {
    if (!mountedRef.current) {
      revoke?.();
      return;
    }
    cleanupAudio(false);
    revokeRef.current = revoke ?? null;
    const audio = new Audio(src);
    audio.playbackRate = speed;
    audioRef.current = audio;

    audio.ontimeupdate = () => {
      if (!mountedRef.current) return;
      if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
        setProgressPct(Math.min(100, Math.round((audio.currentTime / audio.duration) * 100)));
      }
    };
    audio.onended = () => {
      cleanupAudio(true);
    };
    audio.onerror = () => {
      cleanupAudio(true);
      showToast(
        pickT(
          activeLang,
          'Unable to play audio clip right now.',
          'آڈیو چلانے میں مسئلہ ہوا۔ انٹرنیٹ یا آڈیو چیک کریں۔',
          'تعذر تشغيل الصوت الآن. تحقق من الاتصال.'
        )
      );
    };

    try {
      await audio.play();
      if (mountedRef.current) setStatus('playing');
    } catch {
      cleanupAudio(true);
      showToast(
        pickT(
          activeLang,
          'Browser blocked audio playback. Tap Play again.',
          'براؤزر آڈیو چلانے کی اجازت نہیں دے سکا۔ دوبارہ دبائیں۔',
          'منع المتصفح تشغيل الصوت. اضغط تشغيل مرة أخرى.'
        )
      );
    }
  };

  const loadAndStart = async () => {
    setStatus('loading');
    try {
      if (mode === 'qari-word' && wordAudioUrl) {
        await attachAndPlay(wordAudioUrl);
        return;
      }

      if ((mode === 'qari' || mode === 'qari-word') && surahId && ayahNum) {
        const resolved = await resolvePlayableAudioSrc(
          settings.reciter || 'alafasy',
          surahId,
          ayahNum
        );
        await attachAndPlay(resolved.src, resolved.revoke);
        return;
      }

      const text = (ttsText || '').trim();
      if (!text) {
        setStatus('idle');
        return;
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
        cleanupAudio(false);
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ar-SA';
        utter.rate = speed;
        utter.onend = () => cleanupAudio(true);
        utter.onerror = () => cleanupAudio(true);
        if (mountedRef.current) setStatus('playing');
        window.speechSynthesis.speak(utter);
        return;
      }

      throw new Error(
        pickT(
          activeLang,
          'Device speech playback is unavailable here — use Reference Qari Play above.',
          'اس ڈیوائس پر صوتی رہنما دستیاب نہیں — اوپر قاری تلاوت سنیں۔',
          'النطق التلقائي غير مدعوم هنا — استخدم تلاوة القارئ أعلاه.'
        )
      );
    } catch (err) {
      cleanupAudio(true);
      const msg =
        err instanceof Error
          ? err.message
          : pickT(
              activeLang,
              'Could not load pronunciation audio',
              'آڈیو لوڈ نہیں ہو سکی',
              'تعذر تحميل الصوت'
            );
      showToast(msg);
    }
  };

  const handlePlayPauseResume = async () => {
    if (status === 'loading') return;
    if (status === 'idle') {
      await loadAndStart();
      return;
    }
    const audio = audioRef.current;
    if (!audio) {
      await loadAndStart();
      return;
    }
    if (status === 'playing') {
      audio.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      try {
        audio.playbackRate = speed;
        await audio.play();
        setStatus('playing');
      } catch {
        cleanupAudio(true);
      }
    }
  };

  const handleReplay = async () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = speed;
      try {
        await audioRef.current.play();
        setStatus('playing');
        return;
      } catch {
        // fallback reload below
      }
    }
    await loadAndStart();
  };

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(speed as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setSpeed(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  };

  return (
    <div
      className={`flex min-w-0 max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface/80 ${
        compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
      }`}
    >
      <button
        type="button"
        onClick={handlePlayPauseResume}
        disabled={status === 'loading'}
        className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-btn bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground transition-opacity hover:opacity-95 disabled:opacity-60"
      >
        <i
          className={
            status === 'loading'
              ? 'ri-loader-4-line animate-spin'
              : status === 'playing'
                ? 'ri-pause-fill'
                : 'ri-play-fill'
          }
        />
        <span>
          {status === 'loading'
            ? pickT(activeLang, 'Loading…', 'لوڈنگ…', 'جارٍ التحميل…')
            : status === 'playing'
              ? pickT(activeLang, 'Pause', 'وقفہ', 'إيقاف مؤقت')
              : status === 'paused'
                ? pickT(activeLang, 'Resume', 'جاری رکھیں', 'استئناف')
                : pickT(activeLang, 'Play', 'سنیں', 'استمع')}
        </span>
      </button>

      {(status === 'playing' || status === 'paused') && (
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1 rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:border-primary/50"
          aria-label="Replay audio"
          title={pickT(activeLang, 'Replay', 'دوبارہ سنیں', 'إعادة')}
        >
          <i className="ri-restart-line" />
          {!compact && <span>{pickT(activeLang, 'Replay', 'دوبارہ', 'إعادة')}</span>}
        </button>
      )}

      <button
        type="button"
        onClick={cycleSpeed}
        className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] font-bold tabular-nums text-muted-foreground hover:border-primary/50 hover:text-foreground"
        title={pickT(activeLang, 'Playback speed', 'آواز کی رفتار', 'سرعة الصوت')}
        dir="ltr"
      >
        {speed}x
      </button>

      {label && (
        <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-muted-foreground">
          {label}
        </span>
      )}

      {(status === 'playing' || status === 'paused') && (
        <div className="h-1 w-full overflow-hidden rounded-full bg-border/60">
          <div
            className="h-full bg-primary transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </div>
  );
}

/**
 * Displays verified word-by-word Qari audio chips from Quran.com Audio CDN
 * so beginners can tap any individual Arabic word in an Ayah and hear authentic Tajweed.
 */
export function QariWordStrip({
  surahId,
  ayahNum,
  uiLang,
}: {
  surahId: number;
  ayahNum: number;
  uiLang: TajweedLearningLanguage;
}) {
  const { showToast } = useApp();
  const [words, setWords] = useState<QariVerseWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingPos, setPlayingPos] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchQariVerseWords(surahId, ayahNum)
      .then((res) => {
        if (active) setWords(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [surahId, ayahNum]);

  const playWord = async (w: QariVerseWord) => {
    if (!w.audioUrl) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    const audio = new Audio(w.audioUrl);
    audioRef.current = audio;
    setPlayingPos(w.position);
    audio.onended = () => setPlayingPos(null);
    audio.onerror = () => {
      setPlayingPos(null);
      showToast(
        pickT(
          uiLang,
          'Word audio unavailable offline — use full Ayah Qari play above.',
          'لفظ کی الگ آڈیو دستیاب نہیں — اوپر مکمل آیت قاری آڈیو سنیں۔',
          'صوت الكلمة غير متاح حالياً — استخدم تشغيل الآية الكاملة.'
        )
      );
    };
    try {
      await audio.play();
    } catch {
      setPlayingPos(null);
    }
  };

  if (loading || words.length === 0) return null;

  return (
    <div className="mt-2.5 rounded-xl border border-border/70 bg-surface/60 p-2.5">
      <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        <i className="ri-volume-up-line text-primary" />
        {pickT(
          uiLang,
          'Tap any word for verified Qari pronunciation:',
          'کسی بھی لفظ پر ٹیپ کر کے قاری کا درست تلفظ سنیں:',
          'اضغط على أي كلمة لسماع نطق القارئ:'
        )}
      </p>
      <div className="flex flex-wrap gap-1.5" dir="rtl">
        {words.map((w) => {
          const isPlaying = playingPos === w.position;
          return (
            <button
              key={w.position}
              type="button"
              disabled={!w.audioUrl}
              onClick={() => void playWord(w)}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-0.5 text-base transition-colors disabled:opacity-50 ${
                isPlaying
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-card text-foreground hover:border-primary/50'
              }`}
            >
              <span className="font-arabic">{formatQuranArabicDisplay(w.text)}</span>
              <i
                className={`text-[11px] ${
                  isPlaying ? 'ri-volume-vibrate-line text-primary' : 'ri-play-mini-fill opacity-60'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

