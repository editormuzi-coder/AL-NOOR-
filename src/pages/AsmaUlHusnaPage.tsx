import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { ASMA_UL_HUSNA, type AsmaNameEntry } from '@/src/data/asmaUlHusna';
import { apiUrl, isNativeOrFileShell } from '@/src/lib/runtime';
import { useStoredState } from '@/src/lib/storage';

type AsmaDisplayLang = 'ur' | 'en';
type AudioStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

const ASMA_CDN_BASE = 'https://cdn.jsdelivr.net/gh/soachishti/Asma-ul-Husna@master/audio';
const ASMA_RAW_BASE = 'https://raw.githubusercontent.com/soachishti/Asma-ul-Husna/master/audio';

function getAsmaAudioSources(num: number): string[] {
  const safeNum = Math.max(1, Math.min(ASMA_UL_HUSNA.length, Math.trunc(num)));
  const cdnUrl = `${ASMA_CDN_BASE}/${safeNum}.mp3`;
  const rawUrl = `${ASMA_RAW_BASE}/${safeNum}.mp3`;
  if (isNativeOrFileShell()) {
    return [cdnUrl, rawUrl];
  }
  return [apiUrl(`/api/asma/audio/${safeNum}`), cdnUrl, rawUrl];
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const AsmaIndexGrid = memo(function AsmaIndexGrid({
  items,
  currentNumber,
  favoritesSet,
  asmaLang,
  onSelect,
}: {
  items: AsmaNameEntry[];
  currentNumber: number;
  favoritesSet: Set<number>;
  asmaLang: AsmaDisplayLang;
  onSelect: (num: number) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const active = item.number === currentNumber;
        const fav = favoritesSet.has(item.number);
        return (
          <button
            key={item.number}
            type="button"
            onClick={() => onSelect(item.number)}
            className={`hadith-card-optimize flex min-h-[68px] min-w-0 cursor-pointer items-center justify-between gap-2.5 overflow-hidden rounded-card border p-3 text-left transition-all ${
              active
                ? 'border-primary/65 bg-primary/10 shadow-soft'
                : 'border-border bg-surface/60 hover:border-primary/40 hover:bg-surface'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold tabular-nums ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground ring-1 ring-border'
                }`}
              >
                {item.number}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="truncate font-display text-xs font-bold text-foreground">
                    {item.transliteration}
                  </span>
                  {fav && <i className="ri-heart-fill shrink-0 text-[10px] text-rose-500" />}
                </div>
                <p
                  className={`truncate text-[11px] text-muted-foreground ${
                    asmaLang === 'ur' ? 'font-urdu' : ''
                  }`}
                  dir={asmaLang === 'ur' ? 'rtl' : 'ltr'}
                >
                  {asmaLang === 'ur' ? item.urMeaning : item.enMeaning}
                </p>
              </div>
            </div>

            <span className="font-arabic shrink-0 text-xl leading-none text-primary" dir="rtl">
              {item.arabic}
            </span>
          </button>
        );
      })}
    </div>
  );
});

function normalizeArabicQuery(str: string): string {
  return str
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[آأإٱ]/g, 'ا')
    .replace(/[ىيی]/g, 'ي')
    .replace(/[ةهہ]/g, 'ه')
    .trim()
    .toLowerCase();
}

export function AsmaUlHusnaPage() {
  const { lang, showToast } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();
  const [searchParams, setSearchParams] = useSearchParams();

  // Default to Urdu ('ur'), persisted cleanly across sessions
  const [asmaLang, setAsmaLang] = useStoredState<AsmaDisplayLang>('alnoor:asma-lang', 'ur');
  const [favorites, setFavorites] = useStoredState<number[]>('alnoor:asma-favorites', []);

  const initialIdx = useMemo(() => {
    const rawN = Number(searchParams.get('n'));
    if (Number.isInteger(rawN) && rawN >= 1 && rawN <= ASMA_UL_HUSNA.length) {
      return rawN - 1;
    }
    return 0;
  }, [searchParams]);

  const [currentIdx, setCurrentIdx] = useState<number>(initialIdx);
  const [listFilter, setListFilter] = useState<'all' | 'favorites'>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // Persistent single <audio> element for mobile/Android WebView gesture-safe continuous playback
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackRef = useRef<number | null>(null);
  const activeSourceIdxRef = useRef<number>(0);
  const playSessionRef = useRef<number>(0);
  const playAllRef = useRef(false);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());

  const [audioStatus, setAudioStatus] = useState<AudioStatus>('idle');
  const [audioError, setAudioError] = useState<string | null>(null);
  const [playAllActive, setPlayAllActive] = useState(false);
  const [audioTiming, setAudioTiming] = useState<{ currentTime: number; duration: number }>({
    currentTime: 0,
    duration: 0,
  });

  // Pointer/Touch swipe tracking
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const current: AsmaNameEntry = ASMA_UL_HUSNA[currentIdx] ?? ASMA_UL_HUSNA[0];
  const isFav = favorites.includes(current.number);
  const isSavedBookmark = isItemSaved(`asma:${current.number}`);

  useEffect(() => {
    const rawN = Number(searchParams.get('n'));
    if (Number.isInteger(rawN) && rawN >= 1 && rawN <= ASMA_UL_HUSNA.length) {
      setCurrentIdx(rawN - 1);
    }
  }, [searchParams]);

  const preloadNextTrack = useCallback((nextNum: number) => {
    if (nextNum < 1 || nextNum > ASMA_UL_HUSNA.length) return;
    const sources = getAsmaAudioSources(nextNum);
    const primary = sources[0];
    if (!primary || preloadedUrlsRef.current.has(primary)) return;
    preloadedUrlsRef.current.add(primary);
    try {
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = primary;
      pre.load();
    } catch {
      // ignore preloading failures
    }
  }, []);

  const stopAudioEngine = useCallback((clearPlayAll = true) => {
    playSessionRef.current += 1;
    const el = audioElRef.current;
    if (el) {
      try {
        el.pause();
        el.removeAttribute('src');
        el.load();
      } catch {
        // ignore audio teardown issues
      }
    }
    activeTrackRef.current = null;
    activeSourceIdxRef.current = 0;
    setAudioStatus('idle');
    setAudioError(null);
    setAudioTiming({ currentTime: 0, duration: 0 });
    if (clearPlayAll) {
      playAllRef.current = false;
      setPlayAllActive(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAudioEngine(true);
    };
  }, [stopAudioEngine]);

  const updateMediaSessionMetadata = useCallback((num: number) => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const entry = ASMA_UL_HUSNA[num - 1];
    if (!entry || typeof MediaMetadata === 'undefined') return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${entry.number}. ${entry.transliteration} — ${entry.arabic}`,
        artist: 'Asma ul Husna · 99 Names of Allah',
        album: 'Al-Noor Islamic Companion',
      });
    } catch {
      // ignore unsupported MediaMetadata environments
    }
  }, []);

  const attemptLoadAndPlaySource = useCallback(
    async (num: number, sourceIdx: number, sessionId: number) => {
      const el = audioElRef.current;
      if (!el || playSessionRef.current !== sessionId) return;

      const sources = getAsmaAudioSources(num);
      const url = sources[sourceIdx];
      if (!url) {
        setAudioStatus('error');
        setAudioError(
          asmaLang === 'ur'
            ? 'آڈیو تلاوت لوڈ نہیں ہو سکی۔ انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔'
            : 'Audio recitation could not be loaded. Check your internet connection and tap Retry.'
        );
        return;
      }

      activeTrackRef.current = num;
      activeSourceIdxRef.current = sourceIdx;
      setAudioStatus('loading');
      setAudioError(null);
      setAudioTiming({ currentTime: 0, duration: 0 });
      updateMediaSessionMetadata(num);

      try {
        el.pause();
        el.src = url;
        el.load();
        await el.play();
        if (playSessionRef.current === sessionId) {
          setAudioStatus('playing');
          if (playAllRef.current && num < ASMA_UL_HUSNA.length) {
            preloadNextTrack(num + 1);
          }
        }
      } catch (err) {
        if (playSessionRef.current !== sessionId) return;
        // AbortError happens naturally if user rapidly switched tracks; ignore if superseded
        if (err instanceof DOMException && err.name === 'AbortError') return;

        // Try fallback audio mirror before surfacing error
        if (sourceIdx + 1 < sources.length) {
          void attemptLoadAndPlaySource(num, sourceIdx + 1, sessionId);
          return;
        }
        setAudioStatus('error');
        setAudioError(
          asmaLang === 'ur'
            ? 'آڈیو چلانے میں دشواری پیش آئی — دوبارہ کوشش کریں۔'
            : 'Could not play audio for this Name right now. Please check connection and tap Retry.'
        );
      }
    },
    [asmaLang, preloadNextTrack, updateMediaSessionMetadata]
  );

  const playTrackByNumber = useCallback(
    (num: number, sequentialMode: boolean) => {
      const clampedNum = Math.max(1, Math.min(ASMA_UL_HUSNA.length, num));
      const sessionId = playSessionRef.current + 1;
      playSessionRef.current = sessionId;
      playAllRef.current = sequentialMode;
      setPlayAllActive(sequentialMode);
      void attemptLoadAndPlaySource(clampedNum, 0, sessionId);
    },
    [attemptLoadAndPlaySource]
  );

  const handleToggleSinglePlay = () => {
    const el = audioElRef.current;
    if (activeTrackRef.current === current.number && el) {
      if (audioStatus === 'playing') {
        el.pause();
        setAudioStatus('paused');
        return;
      }
      if (audioStatus === 'paused') {
        setAudioError(null);
        const sessionId = playSessionRef.current;
        void el
          .play()
          .then(() => {
            if (playSessionRef.current === sessionId) setAudioStatus('playing');
          })
          .catch(() => {
            playTrackByNumber(current.number, playAllRef.current);
          });
        return;
      }
    }
    playTrackByNumber(current.number, false);
  };

  const handlePlayAllToggle = () => {
    if (playAllActive) {
      if (audioStatus === 'playing' && audioElRef.current) {
        audioElRef.current.pause();
        setAudioStatus('paused');
        return;
      }
      if (audioStatus === 'paused' && audioElRef.current) {
        const sessionId = playSessionRef.current;
        void audioElRef.current
          .play()
          .then(() => {
            if (playSessionRef.current === sessionId) setAudioStatus('playing');
          })
          .catch(() => {
            playTrackByNumber(current.number, true);
          });
        return;
      }
      stopAudioEngine(true);
      return;
    }
    playTrackByNumber(current.number, true);
  };

  const handlePlayAllFromStart = () => {
    setCurrentIdx(0);
    if (searchParams.has('n')) {
      setSearchParams({ n: '1' }, { replace: true });
    }
    playTrackByNumber(1, true);
  };

  const handleRetryAudio = () => {
    playTrackByNumber(current.number, playAllRef.current);
  };

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(ASMA_UL_HUSNA.length - 1, nextIdx));
      if (clamped === currentIdx) return;
      const keepPlayAll = playAllRef.current;
      setCurrentIdx(clamped);
      if (searchParams.has('n')) {
        setSearchParams({ n: String(clamped + 1) }, { replace: true });
      }
      if (keepPlayAll) {
        playTrackByNumber(clamped + 1, true);
      } else {
        stopAudioEngine(true);
      }
    },
    [currentIdx, playTrackByNumber, searchParams, setSearchParams, stopAudioEngine]
  );

  const handlePrev = useCallback(() => {
    goToIndex(currentIdx > 0 ? currentIdx - 1 : ASMA_UL_HUSNA.length - 1);
  }, [currentIdx, goToIndex]);

  const handleNext = useCallback(() => {
    goToIndex(currentIdx < ASMA_UL_HUSNA.length - 1 ? currentIdx + 1 : 0);
  }, [currentIdx, goToIndex]);

  // DOM listeners attached to the persistent <audio> element
  const onAudioEnded = useCallback(() => {
    const activeNum = activeTrackRef.current;
    if (!activeNum) {
      stopAudioEngine(true);
      return;
    }
    if (playAllRef.current && activeNum < ASMA_UL_HUSNA.length) {
      const nextNum = activeNum + 1;
      setCurrentIdx(nextNum - 1);
      if (searchParams.has('n')) {
        setSearchParams({ n: String(nextNum) }, { replace: true });
      }
      playTrackByNumber(nextNum, true);
    } else {
      const finishedAll = playAllRef.current && activeNum === ASMA_UL_HUSNA.length;
      stopAudioEngine(true);
      if (finishedAll) {
        showToast(
          asmaLang === 'ur'
            ? 'الحمد للہ! تمام ۹۹ اسمائے حسنیٰ کی تلاوت مکمل ہو گئی۔'
            : 'Alhamdulillah — finished playing all 99 Names of Allah.'
        );
      }
    }
  }, [asmaLang, playTrackByNumber, searchParams, setSearchParams, showToast, stopAudioEngine]);

  const onAudioError = useCallback(() => {
    const el = audioElRef.current;
    const activeNum = activeTrackRef.current;
    if (!el || !activeNum || !el.getAttribute('src')) return;
    const sources = getAsmaAudioSources(activeNum);
    const nextIdx = activeSourceIdxRef.current + 1;
    if (nextIdx < sources.length) {
      void attemptLoadAndPlaySource(activeNum, nextIdx, playSessionRef.current);
      return;
    }
    setAudioStatus('error');
    setAudioError(
      asmaLang === 'ur'
        ? 'آڈیو تلاوت دستیاب نہیں ہو سکی۔ براہ کرم انٹرنیٹ چیک کریں۔'
        : 'Audio recitation is unavailable right now. Check connection and tap Retry.'
    );
  }, [asmaLang, attemptLoadAndPlaySource]);

  const onAudioTimeUpdate = useCallback(() => {
    const el = audioElRef.current;
    if (!el) return;
    setAudioTiming({
      currentTime: Number.isFinite(el.currentTime) ? el.currentTime : 0,
      duration: Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 0,
    });
  }, []);

  // Wire lock-screen / notification hardware MediaSession controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (audioElRef.current && activeTrackRef.current) {
          void audioElRef.current.play();
          setAudioStatus('playing');
        } else {
          playTrackByNumber(current.number, playAllRef.current);
        }
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        audioElRef.current?.pause();
        setAudioStatus('paused');
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => handlePrev());
      navigator.mediaSession.setActionHandler('nexttrack', () => handleNext());
      navigator.mediaSession.setActionHandler('stop', () => stopAudioEngine(true));
    } catch {
      // ignore unsupported MediaSession handlers
    }
  }, [current.number, handleNext, handlePrev, playTrackByNumber, stopAudioEngine]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
    setDragOffsetX(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
      setDragOffsetX(Math.max(-56, Math.min(56, dx * 0.45)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    setDragOffsetX(0);

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const toggleFavorite = (num: number) => {
    setFavorites((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num].sort((a, b) => a - b)
    );
  };

  const handleBookmarkCurrent = () => {
    openSaveModal({
      canonicalKey: `asma:${current.number}`,
      kind: 'asma',
      title: `${current.number}. ${current.transliteration} — ${current.arabic}`,
      titleUr: `${current.number}. ${current.arabic} — ${current.urMeaning}`,
      subtitle: asmaLang === 'ur' ? current.urMeaning : current.enMeaning,
      subtitleUr: current.urMeaning,
      arabicText: current.arabic,
      urduText: `${current.urMeaning} — ${current.urExplanation}`,
      englishText: `${current.enMeaning} — ${current.enExplanation}`,
      transliteration: current.transliteration,
      reference: current.reference,
      audioUrl: `${ASMA_CDN_BASE}/${current.number}.mp3`,
      href: `/library/asma-ul-husna?n=${current.number}`,
    });
  };

  const handleShareCurrent = async () => {
    const shareText = [
      `${current.number}/99 — ${current.arabic} (${current.transliteration})`,
      `Urdu: ${current.urMeaning} — ${current.urExplanation}`,
      `English: ${current.enMeaning} — ${current.enExplanation}`,
      `Reference: ${current.reference}`,
      '— Al-Noor Islamic Companion',
    ].join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${current.arabic} (${current.transliteration})`,
          text: shareText,
        });
        return;
      } catch {
        // user dismissed or unavailable -> fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showToast(lang === 'ur' ? 'مبارک نام کاپی ہو گیا' : 'Copied to clipboard');
    } catch {
      showToast(lang === 'ur' ? 'کاپی نہیں ہو سکا' : 'Unable to copy');
    }
  };

  const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

  const handleSelectGridName = useCallback(
    (num: number) => {
      goToIndex(num - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [goToIndex]
  );

  const filteredList = useMemo(() => {
    const raw = deferredQuery.trim();
    const qLower = raw.toLowerCase();
    const qNorm = normalizeArabicQuery(raw);

    return ASMA_UL_HUSNA.filter((item) => {
      if (listFilter === 'favorites' && !favoritesSet.has(item.number)) return false;
      if (!raw) return true;
      return (
        String(item.number) === raw ||
        item.transliteration.toLowerCase().includes(qLower) ||
        item.enMeaning.toLowerCase().includes(qLower) ||
        item.enExplanation.toLowerCase().includes(qLower) ||
        item.urMeaning.includes(raw) ||
        item.urExplanation.includes(raw) ||
        item.arabic.includes(raw) ||
        normalizeArabicQuery(item.arabic).includes(qNorm) ||
        normalizeArabicQuery(item.urMeaning).includes(qNorm)
      );
    });
  }, [favoritesSet, listFilter, deferredQuery]);

  const trackPercent =
    audioTiming.duration > 0
      ? Math.min(100, Math.round((audioTiming.currentTime / audioTiming.duration) * 100))
      : 0;

  return (
    <div className="space-y-4">
      {/* Persistent hidden audio element keeps mobile/Android WebView playback unlocked across 1..99 */}
      <audio
        ref={audioElRef}
        preload="auto"
        playsInline
        className="sr-only"
        onWaiting={() => {
          if (activeTrackRef.current) setAudioStatus('loading');
        }}
        onPlaying={() => {
          if (activeTrackRef.current) setAudioStatus('playing');
        }}
        onPause={() => {
          const el = audioElRef.current;
          if (el && !el.ended && activeTrackRef.current && audioStatus === 'playing') {
            setAudioStatus('paused');
          }
        }}
        onTimeUpdate={onAudioTimeUpdate}
        onLoadedMetadata={onAudioTimeUpdate}
        onDurationChange={onAudioTimeUpdate}
        onEnded={onAudioEnded}
        onError={onAudioError}
      />

      <PageHeader
        eyebrow={lang === 'ur' ? 'کتب خانہ · اسمائے حسنیٰ' : 'Library · 99 Names of Allah'}
        title={lang === 'ur' ? 'اسمائے حسنیٰ' : 'Asma ul Husna'}
        subtitle={
          lang === 'ur'
            ? 'اللہ تعالیٰ کے ۹۹ مبارک نام، اردو و انگریزی معانی، تشریح اور آڈیو تلاوت'
            : 'All 99 Beautiful Names of Allah in authentic sequence with meanings & audio'
        }
        backTo="/library"
        icon="ri-sparkling-2-line"
        actions={
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1">
            {(['ur', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setAsmaLang(code)}
                className={`min-h-[34px] cursor-pointer rounded-full px-3 text-[11px] font-bold transition-colors ${
                  asmaLang === code
                    ? 'noor-btn-selected'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {code === 'ur' ? 'اردو' : 'English'}
              </button>
            ))}
          </div>
        }
      />

      {/* Interactive Single-Card Focus Showcase */}
      <section
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartRef.current = null;
          setDragOffsetX(0);
        }}
        className="noor-card relative touch-pan-y select-none overflow-hidden border border-primary/25 p-5 shadow-soft sm:p-7"
        style={{
          transform: dragOffsetX ? `translateX(${dragOffsetX}px)` : undefined,
          transition: dragOffsetX ? 'none' : 'transform 200ms ease-out',
        }}
      >
        {/* Top Meta Bar: Counter + Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="noor-pill font-display tabular-nums">
              {current.number} / 99
            </span>
            <span className="rounded-full border border-border bg-surface/80 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
              {current.reference}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleFavorite(current.number)}
              aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
              className={`flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-btn border transition-colors ${
                isFav
                  ? 'border-rose-500/40 bg-rose-500/12 text-rose-500'
                  : 'border-border bg-surface text-muted-foreground hover:text-foreground'
              }`}
            >
              <i className={isFav ? 'ri-heart-fill text-base' : 'ri-heart-line text-base'} />
            </button>

            <button
              type="button"
              onClick={handleBookmarkCurrent}
              aria-label={isSavedBookmark ? 'Manage saved bookmark' : 'Bookmark name'}
              className={`flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-btn border transition-colors ${
                isSavedBookmark
                  ? 'border-primary/50 bg-primary/12 text-primary'
                  : 'border-border bg-surface text-muted-foreground hover:text-foreground'
              }`}
            >
              <i
                className={
                  isSavedBookmark ? 'ri-bookmark-fill text-base' : 'ri-bookmark-line text-base'
                }
              />
            </button>

            <button
              type="button"
              onClick={() => void handleShareCurrent()}
              aria-label={lang === 'ur' ? 'شیئر یا کاپی' : 'Share or copy'}
              className="flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-btn border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <i className="ri-share-forward-line text-base" />
            </button>
          </div>
        </div>

        {/* Centerpiece Arabic Calligraphic Name */}
        <div className="my-5 rounded-panel border border-primary/20 bg-gradient-to-br from-primary/12 via-surface/70 to-card px-4 py-7 text-center sm:py-9">
          <p
            className="font-arabic break-words text-5xl leading-[1.8] text-foreground sm:text-6xl"
            dir="rtl"
          >
            {current.arabic}
          </p>
          <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-primary sm:text-2xl">
            {current.transliteration}
          </h2>

          {asmaLang === 'ur' ? (
            <div className="mt-4 space-y-2" dir="rtl">
              <p className="font-urdu text-xl font-bold text-foreground sm:text-2xl">
                {current.urMeaning}
              </p>
              <p className="font-urdu mx-auto max-w-xl text-sm leading-loose text-muted-foreground">
                {current.urExplanation}
              </p>
              <p className="pt-1 text-xs font-medium text-muted-foreground/85" dir="ltr">
                {current.enMeaning}
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2" dir="ltr">
              <p className="font-display text-lg font-bold text-foreground sm:text-xl">
                {current.enMeaning}
              </p>
              <p className="mx-auto max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {current.enExplanation}
              </p>
              <p className="font-urdu pt-1 text-sm font-medium text-muted-foreground/85" dir="rtl">
                {current.urMeaning}
              </p>
            </div>
          )}
        </div>

        {/* Audio Playback & Continuous Play All Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleToggleSinglePlay}
            className="noor-btn-primary min-h-[44px] !px-5 !text-xs"
          >
            {audioStatus === 'loading' && !playAllActive ? (
              <>
                <i className="ri-loader-4-line animate-spin text-base" />
                {asmaLang === 'ur' ? 'لوڈ ہو رہا ہے…' : 'Loading…'}
              </>
            ) : audioStatus === 'playing' && !playAllActive ? (
              <>
                <i className="ri-pause-circle-line text-base" />
                {asmaLang === 'ur' ? 'روکیں' : 'Pause'}
              </>
            ) : audioStatus === 'paused' && !playAllActive ? (
              <>
                <i className="ri-play-circle-line text-base" />
                {asmaLang === 'ur' ? 'جاری رکھیں' : 'Resume'}
              </>
            ) : (
              <>
                <i className="ri-volume-up-line text-base" />
                {asmaLang === 'ur' ? 'سنیں' : 'Listen'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePlayAllToggle}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-btn border px-4 text-xs font-semibold transition-colors ${
              playAllActive
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border bg-surface text-foreground hover:border-primary/50 hover:text-primary'
            }`}
          >
            <i
              className={
                playAllActive
                  ? audioStatus === 'playing'
                    ? 'ri-pause-circle-fill text-base'
                    : 'ri-play-circle-fill text-base'
                  : 'ri-play-list-2-line text-base'
              }
            />
            {playAllActive
              ? audioStatus === 'playing'
                ? asmaLang === 'ur'
                  ? `وقفہ کریں (${current.number}/99)`
                  : `Pause All (${current.number}/99)`
                : asmaLang === 'ur'
                  ? `جاری رکھیں (${current.number}/99)`
                  : `Resume All (${current.number}/99)`
              : asmaLang === 'ur'
                ? 'تمام ۹۹ نام سنیں'
                : 'Play All 99'}
          </button>

          {current.number > 1 && !playAllActive && (
            <button
              type="button"
              onClick={handlePlayAllFromStart}
              className="noor-btn-ghost min-h-[44px] border border-border !px-3.5 !text-xs"
            >
              <i className="ri-restart-line" />
              {asmaLang === 'ur' ? 'شروع (۱) سے ۹۹ تک' : 'Play 1 → 99'}
            </button>
          )}
        </div>

        {/* Active Playback / Continuous Play All Progress & Controls Bar */}
        {(playAllActive || audioStatus === 'playing' || audioStatus === 'paused' || audioStatus === 'loading') && (
          <div className="mt-3.5 rounded-xl border border-primary/25 bg-surface/85 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex min-w-0 items-center gap-2">
                {audioStatus === 'loading' ? (
                  <i className="ri-loader-4-line animate-spin text-primary" />
                ) : audioStatus === 'playing' ? (
                  <i className="ri-soundwave-line text-primary" />
                ) : (
                  <i className="ri-pause-mini-fill text-muted-foreground" />
                )}
                <span className="truncate font-bold text-foreground">
                  {playAllActive
                    ? asmaLang === 'ur'
                      ? `مسلسل تلاوت: ${current.number} / 99 — ${current.transliteration}`
                      : `Playing ${current.number} / 99 — ${current.transliteration}`
                    : `${current.number}. ${current.transliteration}`}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                {formatSeconds(audioTiming.currentTime)}
                {audioTiming.duration > 0 ? ` / ${formatSeconds(audioTiming.duration)}` : ''}
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-150"
                style={{ width: `${trackPercent}%` }}
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Name Audio"
                className="noor-btn-ghost min-h-[38px] border border-border !px-3 !text-xs"
              >
                <i className="ri-skip-back-mini-fill text-base" />
                <span>{asmaLang === 'ur' ? 'پچھلا' : 'Prev'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  playAllActive ? handlePlayAllToggle() : handleToggleSinglePlay()
                }
                className="noor-btn-primary min-h-[38px] !px-4 !text-xs"
              >
                <i
                  className={
                    audioStatus === 'playing'
                      ? 'ri-pause-fill text-base'
                      : 'ri-play-fill text-base'
                  }
                />
                <span>
                  {audioStatus === 'playing'
                    ? asmaLang === 'ur'
                      ? 'وقفہ'
                      : 'Pause'
                    : asmaLang === 'ur'
                      ? 'چلائیں'
                      : 'Play'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Name Audio"
                className="noor-btn-ghost min-h-[38px] border border-border !px-3 !text-xs"
              >
                <span>{asmaLang === 'ur' ? 'اگلا' : 'Next'}</span>
                <i className="ri-skip-forward-mini-fill text-base" />
              </button>

              <button
                type="button"
                onClick={() => stopAudioEngine(true)}
                aria-label="Stop Audio"
                className="noor-btn-ghost min-h-[38px] border border-border !px-3 !text-xs text-rose-600 dark:text-rose-400"
              >
                <i className="ri-stop-fill text-base" />
                <span>{asmaLang === 'ur' ? 'بند' : 'Stop'}</span>
              </button>
            </div>
          </div>
        )}

        {audioError && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-card border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-foreground">
            <div className="flex items-center gap-2">
              <i className="ri-error-warning-line shrink-0 text-amber-500" />
              <span>{audioError}</span>
            </div>
            <button
              type="button"
              onClick={handleRetryAudio}
              className="noor-btn-primary min-h-[34px] !px-3 !py-1 !text-[11px]"
            >
              <i className="ri-refresh-line" />
              {asmaLang === 'ur' ? 'دوبارہ کوشش' : 'Retry'}
            </button>
          </div>
        )}

        {/* Navigation: Previous / Swipe Hint / Next */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-4">
          <button
            type="button"
            onClick={handlePrev}
            className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
          >
            <i className="ri-arrow-left-s-line text-base" />
            {asmaLang === 'ur' ? 'پچھلا نام' : 'Previous'}
          </button>

          <span className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:inline-flex">
            <i className="ri-arrow-left-right-line text-primary" />
            {asmaLang === 'ur'
              ? 'بائیں یا دائیں سوائپ کریں'
              : 'Swipe left / right or use arrow keys'}
          </span>

          <button
            type="button"
            onClick={handleNext}
            className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
          >
            {asmaLang === 'ur' ? 'اگلا نام' : 'Next'}
            <i className="ri-arrow-right-s-line text-base" />
          </button>
        </div>
      </section>

      {/* Progress Strip across 99 Names */}
      <div className="noor-card p-3.5">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>{asmaLang === 'ur' ? 'ترتیبِ اسمائے حسنیٰ' : 'Progression through 99 Names'}</span>
          <span className="font-bold text-primary tabular-nums">{current.number} / 99</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${(current.number / ASMA_UL_HUSNA.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Complete Searchable 99 Names Directory */}
      <section className="noor-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h3 className="font-display text-sm font-bold text-foreground">
              {asmaLang === 'ur' ? 'مکمل فہرست (۹۹ اسمائے حسنیٰ)' : 'Complete 99 Names Index'}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {asmaLang === 'ur'
                ? 'کسی بھی اسم پر ٹیپ کر کے فوراً کارڈ کھولیں'
                : 'Tap any Name to jump directly to its showcase card'}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setListFilter('all')}
              className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                listFilter === 'all'
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-muted-foreground hover:text-foreground'
              }`}
            >
              {asmaLang === 'ur' ? 'سب (99)' : 'All (99)'}
            </button>
            <button
              type="button"
              onClick={() => setListFilter('favorites')}
              className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                listFilter === 'favorites'
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-muted-foreground hover:text-foreground'
              }`}
            >
              <i className="ri-heart-fill mr-1 text-rose-500" />
              {asmaLang === 'ur' ? `پسندیدہ (${favorites.length})` : `Favorites (${favorites.length})`}
            </button>
          </div>
        </div>

        <div className="relative mb-3.5">
          <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground rtl:left-auto rtl:right-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              asmaLang === 'ur'
                ? 'نمبر، عربی، تلفظ یا معنی سے تلاش کریں…'
                : 'Search by number, Arabic, transliteration, Urdu, or English meaning…'
            }
            className="noor-input pl-9 rtl:pl-3.5 rtl:pr-9"
          />
        </div>

        {filteredList.length === 0 ? (
          <p className="rounded-card border border-border bg-surface/60 p-6 text-center text-xs text-muted-foreground">
            {listFilter === 'favorites'
              ? asmaLang === 'ur'
                ? 'ابھی کوئی اسم پسندیدہ میں شامل نہیں کیا گیا۔'
                : 'No favorite Names saved yet. Tap the heart icon on any card to save it.'
              : asmaLang === 'ur'
                ? 'تلاش کے مطابق کوئی نام نہیں ملا۔'
                : 'No matching Names found.'}
          </p>
        ) : (
          <AsmaIndexGrid
            items={filteredList}
            currentNumber={current.number}
            favoritesSet={favoritesSet}
            asmaLang={asmaLang}
            onSelect={handleSelectGridName}
          />
        )}
      </section>
    </div>
  );
}
