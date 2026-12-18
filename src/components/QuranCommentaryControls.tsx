import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Lang } from '@/src/data/coreMeta';
import type {
  QuranTranslationLanguage,
  QuranTranslationMode,
} from '@/src/context/AppContext';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  AVAILABLE_TAFSEER_LANGUAGES,
  ENGLISH_TRANSLATION_CATALOG,
  fetchGroupedAyahTafseer,
  getTafseerCollectionsForLanguage,
  getTafseerMeta,
  getTranslationsForLanguage,
  getUrduTranslationMeta,
  URDU_TRANSLATION_CATALOG,
  type BayanMappedTrack,
  type TafseerAyahEntry,
  type TafseerCollectionId,
  type TafseerLanguage,
  type TafseerSurahResponse,
  type TranslationDownloadMeta,
  type UrduTranslationId,
  type VerifiedTranslationLanguage,
} from '@/src/lib/quranCommentary';

function formatMediaTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function TafseerSurahHeader({
  surahId,
  lang,
  tafseerCollection,
  tafseerLanguage,
  tafseerData,
  loading,
  error,
  bayanTracks,
  onChangeTafseerLang,
  onOpenTafseerModal,
  onRetry,
}: {
  surahId: number;
  lang: Lang;
  tafseerCollection: TafseerCollectionId;
  tafseerLanguage: TafseerLanguage;
  tafseerData: TafseerSurahResponse | null;
  loading: boolean;
  error: string | null;
  bayanTracks: BayanMappedTrack[];
  onChangeTafseerLang: (nextLang: TafseerLanguage) => void;
  onOpenTafseerModal: () => void;
  onRetry?: () => void;
}) {
  const meta = getTafseerMeta(tafseerCollection);
  const [introOpen, setIntroOpen] = useState(false);
  const [selectedTrackUrl, setSelectedTrackUrl] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioErr, setAudioErr] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const audioOptions = useMemo(() => {
    if (tafseerCollection === 'bayan-ul-quran') {
      return bayanTracks.map((t) => ({
        url: t.url,
        label: t.rangeLabel,
        title: t.title,
      }));
    }
    if (tafseerCollection === 'aasan-tarjuma-notes' && tafseerData?.audioUrl) {
      return [
        {
          url: tafseerData.audioUrl,
          label: `Surah ${surahId} Audio Lecture (Jamiat Ulama-i-Hind)`,
          title: `Mufti Taqi Usmani — Surah ${surahId}`,
        },
      ];
    }
    return [];
  }, [tafseerCollection, bayanTracks, tafseerData?.audioUrl, surahId]);

  const activeAudio = useMemo(
    () => audioOptions.find((o) => o.url === selectedTrackUrl) ?? audioOptions[0] ?? null,
    [audioOptions, selectedTrackUrl]
  );

  useEffect(() => {
    setIntroOpen(false);
    setIsPlaying(false);
    setAudioErr(false);
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setSelectedTrackUrl(audioOptions[0]?.url ?? '');
  }, [surahId, tafseerCollection, tafseerLanguage]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || !activeAudio) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }
    try {
      setAudioErr(false);
      setAudioLoading(true);
      if (el.src !== activeAudio.url) {
        el.src = activeAudio.url;
      }
      await el.play();
      setIsPlaying(true);
    } catch {
      setAudioErr(true);
      setIsPlaying(false);
    } finally {
      setAudioLoading(false);
    }
  };

  const introParagraphs =
    tafseerLanguage === 'en'
      ? (tafseerData?.surahIntroEnglish ?? [])
      : (tafseerData?.surahIntroUrdu ?? []);
  const introIsRtl = tafseerLanguage === 'ur';

  return (
    <div className="mb-4 rounded-card border border-accent/35 bg-card/95 p-3.5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent">
              <i className="ri-book-2-line" />
              {lang === 'ur' ? meta.titleUr : meta.title}
            </span>
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
              {lang === 'ur' ? meta.kindLabelUr : meta.kindLabelEn}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {lang === 'ur' ? meta.authorUr : meta.author} · {meta.sourceAttribution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {AVAILABLE_TAFSEER_LANGUAGES.length > 1 && (
            <div className="flex items-center overflow-hidden rounded-lg border border-border bg-surface text-[10px] font-semibold">
              {AVAILABLE_TAFSEER_LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeTafseerLang(code)}
                  className={`cursor-pointer px-2 py-1 transition-colors ${
                    tafseerLanguage === code
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {code === 'ur' ? 'اردو' : 'English'}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onOpenTafseerModal}
            className="cursor-pointer rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20"
          >
            <i className="ri-settings-3-line mr-1" />
            {lang === 'ur' ? 'تفسیر تبدیل' : 'Tafseer'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="mt-2.5 flex items-center gap-2 text-[11px] text-muted-foreground">
          <i className="ri-loader-4-line animate-spin text-primary" />
          <span>{lang === 'ur' ? 'تفسیر لوڈ ہو رہی ہے…' : 'Loading authentic commentary…'}</span>
        </div>
      )}

      {error && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-2 text-[11px] text-foreground">
          <span className="min-w-0 flex-1">{error}</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-primary/40 bg-primary/15 px-2.5 py-1 text-[10px] font-semibold text-primary hover:bg-primary/25"
            >
              <i className="ri-refresh-line" />
              {lang === 'ur' ? 'دوبارہ کوشش' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {tafseerData?.availabilityNote && (
        <div className="mt-2.5 rounded-lg border border-border bg-surface/80 p-2.5 text-[11px] leading-relaxed text-muted-foreground">
          <p>{tafseerData.availabilityNote}</p>
          {(tafseerData.officialReferenceUrl || tafseerData.pdfLinks?.length) && (
            <div className="mt-2 flex flex-wrap gap-2">
              {tafseerData.officialReferenceUrl && (
                <a
                  href={tafseerData.officialReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-primary/35 bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary hover:bg-primary/20"
                >
                  <i className="ri-external-link-line" />
                  <span>{lang === 'ur' ? 'مستند ویب سائٹ' : 'Official Source'}</span>
                </a>
              )}
              {tafseerData.pdfLinks?.map((pdf) => (
                <a
                  key={pdf.url}
                  href={pdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-2 py-1 text-[10px] font-semibold text-accent hover:bg-accent/20"
                >
                  <i className="ri-file-pdf-2-line" />
                  <span>{pdf.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {introParagraphs.length > 0 && (
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => setIntroOpen((v) => !v)}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:border-primary/40"
          >
            <i className={introOpen ? 'ri-arrow-up-s-line text-primary' : 'ri-arrow-down-s-line text-primary'} />
            <span>
              {lang === 'ur'
                ? 'سورت کا مقدمہ اور پس منظر (تفہیم القرآن)'
                : 'Surah Introduction & Background (Tafheem-ul-Quran)'}
            </span>
          </button>

          {introOpen && (
            <div
              dir={introIsRtl ? 'rtl' : 'ltr'}
              className={`mt-2 max-h-80 space-y-2 overflow-y-auto rounded-xl border border-border bg-surface/90 p-3 text-xs text-muted-foreground ${
                introIsRtl ? 'font-urdu urdu-line' : 'leading-relaxed'
              }`}
            >
              {introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {audioOptions.length > 0 && activeAudio && (
        <div className="mt-3 rounded-xl border border-primary/25 bg-surface/85 p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => void togglePlay()}
                aria-label={isPlaying ? 'Pause Tafseer Audio' : 'Play Tafseer Audio'}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft hover:opacity-90"
              >
                <i
                  className={
                    audioLoading
                      ? 'ri-loader-4-line animate-spin text-base'
                      : isPlaying
                        ? 'ri-pause-fill text-base'
                        : 'ri-play-fill text-base'
                  }
                />
              </button>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-foreground">
                  {tafseerCollection === 'bayan-ul-quran'
                    ? `${tafseerLanguage === 'en' ? 'English' : 'Urdu'} Bayan-ul-Quran Audio · ${activeAudio.label}`
                    : activeAudio.label}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {formatMediaTime(currentTime)}
                  {duration > 0 ? ` / ${formatMediaTime(duration)}` : ''}
                  {audioErr
                    ? lang === 'ur'
                      ? ' · آڈیو لوڈ نہ ہو سکی'
                      : ' · Stream unavailable'
                    : ''}
                </p>
              </div>
            </div>

            {audioOptions.length > 1 && (
              <select
                value={activeAudio.url}
                onChange={(e) => {
                  const nextUrl = e.target.value;
                  const wasPlaying = isPlaying;
                  if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                    audioRef.current.src = nextUrl;
                  }
                  setSelectedTrackUrl(nextUrl);
                  setCurrentTime(0);
                  setDuration(0);
                  if (wasPlaying && audioRef.current) {
                    void audioRef.current.play().catch(() => setIsPlaying(false));
                  }
                }}
                className="w-full min-w-0 max-w-full cursor-pointer truncate rounded-lg border border-border bg-card px-2 py-1 text-[10px] font-medium text-foreground outline-none sm:w-auto sm:max-w-[260px]"
                aria-label="Select Surah Lecture Segment"
              >
                {audioOptions.map((opt) => (
                  <option key={opt.url} value={opt.url}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {duration > 0 && (
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={Math.min(currentTime, duration)}
              onChange={(e) => {
                const nextSec = Number(e.target.value);
                setCurrentTime(nextSec);
                if (audioRef.current) {
                  audioRef.current.currentTime = nextSec;
                }
              }}
              className="mt-2 h-1.5 w-full cursor-pointer accent-[rgb(var(--n-primary))]"
              aria-label="Seek Tafseer Audio"
            />
          )}

          <audio
            ref={audioRef}
            preload="none"
            onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
            onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setAudioErr(true);
              setAudioLoading(false);
              setIsPlaying(false);
            }}
          >
            <track kind="captions" />
          </audio>
        </div>
      )}
    </div>
  );
}

export function AyahTafseerBlock({
  surahId,
  ayahNum,
  lang,
  tafseerCollection,
  tafseerData,
  fontSize,
  hasTranslationAbove,
}: {
  surahId: number;
  ayahNum: number;
  lang: Lang;
  tafseerCollection: TafseerCollectionId;
  tafseerData: TafseerSurahResponse | null;
  fontSize: number;
  hasTranslationAbove: boolean;
}) {
  const meta = getTafseerMeta(tafseerCollection);
  const [expanded, setExpanded] = useState(false);
  const [groupedEntry, setGroupedEntry] = useState<TafseerAyahEntry | null>(null);
  const [loadingGrouped, setLoadingGrouped] = useState(false);

  const chapterEntry = useMemo(() => {
    if (!tafseerData?.entries?.length) return null;
    return (
      tafseerData.entries.find((e) => ayahNum >= e.startAyah && ayahNum <= e.endAyah) ??
      tafseerData.entries.find((e) => e.verseKey === `${surahId}:${ayahNum}`) ??
      null
    );
  }, [tafseerData, surahId, ayahNum]);

  useEffect(() => {
    setExpanded(false);
    setGroupedEntry(null);
  }, [surahId, ayahNum, tafseerCollection]);

  const effectiveEntry =
    chapterEntry && chapterEntry.paragraphs.length > 0 ? chapterEntry : groupedEntry;

  const needsGroupedLookup =
    (tafseerCollection === 'bayan-ul-quran' || tafseerCollection === 'maariful-quran') &&
    Boolean(chapterEntry) &&
    chapterEntry!.paragraphs.length === 0 &&
    !groupedEntry;

  useEffect(() => {
    if (!needsGroupedLookup) return;
    let active = true;
    setLoadingGrouped(true);
    fetchGroupedAyahTafseer(tafseerCollection, surahId, ayahNum)
      .then((res) => {
        if (active && res) setGroupedEntry(res);
      })
      .finally(() => {
        if (active) setLoadingGrouped(false);
      });
    return () => {
      active = false;
    };
  }, [needsGroupedLookup, tafseerCollection, surahId, ayahNum]);

  if (
    tafseerCollection === 'aasan-tarjuma-notes' ||
    tafseerCollection === 'khazain-ul-irfan'
  ) {
    return null;
  }

  if (tafseerData && tafseerData.language !== meta.canonicalTextLanguage) {
    return null;
  }

  if (loadingGrouped) {
    return (
      <div className={hasTranslationAbove ? 'mt-3 border-t border-border/60 pt-2.5' : 'mt-3'}>
        {!hasTranslationAbove && <div className="ornament-divider mb-3" />}
        <p className="text-[11px] text-muted-foreground">
          <i className="ri-loader-4-line mr-1 animate-spin text-primary" />
          {lang === 'ur' ? 'تفسیر لوڈ ہو رہی ہے…' : 'Loading grouped Ayah commentary…'}
        </p>
      </div>
    );
  }

  if (!effectiveEntry || effectiveEntry.paragraphs.length === 0) {
    return null;
  }

  const isUrduCommentary = meta.canonicalTextLanguage === 'ur';
  const totalChars = effectiveEntry.paragraphs.reduce((acc, p) => acc + p.length, 0);
  const isLong = effectiveEntry.paragraphs.length > 2 || totalChars > 460;
  const visibleParagraphs =
    isLong && !expanded ? effectiveEntry.paragraphs.slice(0, 2) : effectiveEntry.paragraphs;
  const rangeBadge =
    effectiveEntry.endAyah > effectiveEntry.startAyah
      ? lang === 'ur'
        ? `آیات ${effectiveEntry.startAyah}–${effectiveEntry.endAyah}`
        : `Ayahs ${effectiveEntry.startAyah}–${effectiveEntry.endAyah}`
      : null;

  return (
    <div className={hasTranslationAbove ? 'mt-3 border-t border-border/60 pt-3' : 'mt-3'}>
      {!hasTranslationAbove && <div className="ornament-divider mb-3" />}
      <div className="rounded-xl border border-accent/25 bg-surface/75 p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
              <i className="ri-book-2-line" />
              {lang === 'ur' ? meta.titleUr : `${meta.title} · ${meta.author}`}
            </span>
            {rangeBadge && (
              <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                {rangeBadge}
              </span>
            )}
          </div>
        </div>

        <div
          dir={isUrduCommentary ? 'rtl' : 'ltr'}
          className={`space-y-2 text-muted-foreground ${
            isUrduCommentary ? 'font-urdu urdu-line' : 'leading-relaxed'
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {visibleParagraphs.map((para, idx) => (
            <p key={idx} className={!expanded && isLong && idx === visibleParagraphs.length - 1 ? 'line-clamp-5' : ''}>
              {para}
            </p>
          ))}
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
          >
            <i className={expanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} />
            <span>
              {expanded
                ? lang === 'ur'
                  ? 'مختصر کریں'
                  : 'Show less'
                : lang === 'ur'
                  ? 'مکمل تفسیر پڑھیں'
                  : 'Read full commentary'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export function QuranTranslationModal({
  open,
  lang,
  closeLabel,
  translationEnabled,
  transMode,
  selectedLanguage,
  availableLanguages,
  urduEdition,
  onClose,
  onToggleTranslationEnabled,
  onSelectLanguage,
  onSelectUrduEdition,
  onSelectEnglishEdition,
  onShowToast,
}: {
  open: boolean;
  lang: Lang;
  closeLabel: string;
  translationEnabled: boolean;
  transMode: QuranTranslationMode;
  selectedLanguage: VerifiedTranslationLanguage;
  availableLanguages: QuranTranslationLanguage[];
  urduEdition: UrduTranslationId;
  onClose: () => void;
  onToggleTranslationEnabled: (next: boolean) => void;
  onSelectLanguage: (mode: QuranTranslationMode) => void;
  onSelectUrduEdition: (edition: UrduTranslationId) => void;
  onSelectEnglishEdition: () => void;
  onShowToast: (msg: string) => void;
}) {
  useBackHandler(open, onClose);

  if (!open || typeof document === 'undefined') return null;

  const activeUrduMeta = getUrduTranslationMeta(urduEdition);
  const filteredTranslations: TranslationDownloadMeta[] = getTranslationsForLanguage(selectedLanguage);
  const languageChoices: Array<{ id: VerifiedTranslationLanguage; label: string }> = availableLanguages.map(
    (code) => ({
      id: code,
      label: code === 'ur' ? 'اردو (Urdu)' : 'English',
    })
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ur' ? 'قرآن ترجمہ ترتیبات' : 'Quran Translation Settings'}
        className="max-h-full w-full max-w-lg animate-pop overflow-y-auto overscroll-contain rounded-card border border-border bg-card p-3.5 shadow-lift sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <i className="ri-translate-2 text-base" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold text-foreground">
                {lang === 'ur' ? 'قرآن ترجمہ' : 'Quran Translation'}
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'تمام 114 سورتوں پر عالمی طور پر لاگو'
                  : 'Applies globally across all 114 Surahs'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
          >
            <i className="ri-close-line text-base" />
          </button>
        </div>

        {/* Independent ON / OFF Switch */}
        <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-primary/25 bg-surface p-3">
          <div>
            <p className="text-xs font-bold text-foreground">
              {lang === 'ur' ? 'ترجمہ دکھائیں (آن / آف)' : 'Display Translation (ON / OFF)'}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {lang === 'ur'
                ? 'بند کرنے پر صرف عربی متن (یا فعال تفسیر) نظر آئے گی'
                : 'Independent of Tafseer — hide translations anytime without resetting scholar'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={translationEnabled}
            onClick={() => {
              const next = !translationEnabled;
              onToggleTranslationEnabled(next);
              onShowToast(
                lang === 'ur'
                  ? next
                    ? 'ترجمہ آن کر دیا گیا'
                    : 'ترجمہ آف کر دیا گیا'
                  : next
                    ? 'Translation turned ON'
                    : 'Translation turned OFF'
              );
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
              translationEnabled ? 'bg-primary' : 'bg-muted-foreground/35'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                translationEnabled ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Step 1: Verified Language Selection Only (Urdu or English) */}
        <div className="mb-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {lang === 'ur' ? 'ترجمہ کی زبان' : 'Translation Language'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectLanguage('auto');
                if (!translationEnabled) onToggleTranslationEnabled(true);
              }}
              className={`cursor-pointer rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                transMode === 'auto'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {lang === 'ur' ? 'خودکار' : 'Auto'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {languageChoices.map((opt) => {
              const active = selectedLanguage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(opt.id);
                    if (!translationEnabled) onToggleTranslationEnabled(true);
                  }}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Translators Filtered Strictly for Selected Language */}
        {selectedLanguage === 'ur' ? (
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur'
                  ? `اردو تراجم (${URDU_TRANSLATION_CATALOG.length} مستند مترجمین)`
                  : `Urdu Translations (${URDU_TRANSLATION_CATALOG.length} Authentic Scholars)`}
              </p>
            </div>

            <div className="space-y-1.5">
              {filteredTranslations
                .filter((item): item is TranslationDownloadMeta & { id: UrduTranslationId } => item.language === 'ur')
                .map((item) => {
                  const selected = urduEdition === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectUrduEdition(item.id);
                        onShowToast(
                          lang === 'ur'
                            ? `اردو ترجمہ: ${item.titleUr}`
                            : `Urdu translation: ${item.title}`
                        );
                      }}
                      className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-2.5 text-left transition-colors rtl:text-right ${
                        selected
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'border-border bg-surface/65 text-foreground hover:border-primary/40 hover:bg-muted/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-xs font-bold">
                            {lang === 'ur' ? item.titleUr : item.title}
                          </p>
                          {item.isDefault && (
                            <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                              Default
                            </span>
                          )}
                          {item.version && (
                            <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                              v{item.version}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] font-medium text-primary/90">
                          {lang === 'ur' ? item.translatorUr : item.translator}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {item.sourceAttribution}
                        </p>
                      </div>
                      <i
                        className={`${
                          selected
                            ? 'ri-checkbox-circle-fill text-primary'
                            : 'ri-checkbox-blank-circle-line text-muted-foreground'
                        } mt-0.5 shrink-0 text-lg`}
                      />
                    </button>
                  );
                })}
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              {lang === 'ur' ? activeUrduMeta.noteUr : activeUrduMeta.noteEn}
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {lang === 'ur'
                  ? `انگریزی تراجم (${ENGLISH_TRANSLATION_CATALOG.length})`
                  : `English Translations (${ENGLISH_TRANSLATION_CATALOG.length})`}
              </p>
            </div>

            <div className="space-y-1.5">
              {filteredTranslations
                .filter((item) => item.language === 'en')
                .map((item) => {
                  const selected = selectedLanguage === 'en';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectEnglishEdition();
                        onShowToast(
                          lang === 'ur'
                            ? `انگریزی ترجمہ: ${item.titleUr}`
                            : `English translation: ${item.title}`
                        );
                      }}
                      className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-2.5 text-left transition-colors rtl:text-right ${
                        selected
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'border-border bg-surface/65 text-foreground hover:border-primary/40 hover:bg-muted/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-xs font-bold">
                            {lang === 'ur' ? item.titleUr : item.title}
                          </p>
                          {item.isDefault && (
                            <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] font-medium text-primary/90">
                          {lang === 'ur' ? item.translatorUr : item.translator}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {item.sourceAttribution}
                        </p>
                      </div>
                      <i
                        className={`${
                          selected
                            ? 'ri-checkbox-circle-fill text-primary'
                            : 'ri-checkbox-blank-circle-line text-muted-foreground'
                        } mt-0.5 shrink-0 text-lg`}
                      />
                    </button>
                  );
                })}
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              {lang === 'ur'
                ? ENGLISH_TRANSLATION_CATALOG[0]?.noteUr
                : ENGLISH_TRANSLATION_CATALOG[0]?.noteEn}
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export function QuranTafseerModal({
  open,
  lang,
  closeLabel,
  tafseerEnabled,
  tafseerCollection,
  tafseerLanguage,
  onClose,
  onToggleTafseerEnabled,
  onSelectCollection,
  onSelectLanguage,
  onShowToast,
}: {
  open: boolean;
  lang: Lang;
  closeLabel: string;
  tafseerEnabled: boolean;
  tafseerCollection: TafseerCollectionId;
  tafseerLanguage: TafseerLanguage;
  onClose: () => void;
  onToggleTafseerEnabled: (next: boolean) => void;
  onSelectCollection: (collection: TafseerCollectionId) => void;
  onSelectLanguage: (nextLang: TafseerLanguage) => void;
  onShowToast: (msg: string) => void;
}) {
  useBackHandler(open, onClose);

  if (!open || typeof document === 'undefined') return null;

  const collectionsForLang = getTafseerCollectionsForLanguage(tafseerLanguage);

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ur' ? 'قرآن تفسیر ترتیبات' : 'Quran Tafseer Settings'}
        className="max-h-full w-full max-w-lg animate-pop overflow-y-auto overscroll-contain rounded-card border border-border bg-card p-3.5 shadow-lift sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <i className="ri-book-2-line text-base" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold text-foreground">
                {lang === 'ur' ? 'تفسیرِ قرآن' : 'Quran Tafseer'}
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'ترجمہ سے آزاد — تمام سورتوں کے لیے'
                  : 'Independent of Translation — persists globally'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
          >
            <i className="ri-close-line text-base" />
          </button>
        </div>

        {/* Independent Tafseer ON / OFF */}
        <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-accent/30 bg-surface p-3">
          <div>
            <p className="text-xs font-bold text-foreground">
              {lang === 'ur' ? 'تفسیر دکھائیں (آن / آف)' : 'Display Tafseer (ON / OFF)'}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {lang === 'ur'
                ? 'آف کرنے پر منتخب تفسیر محفوظ رہے گی مگر اسکرین پر ظاہر نہیں ہوگی'
                : 'Turn OFF to hide commentary while keeping your selected Tafseer'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={tafseerEnabled}
            onClick={() => {
              const next = !tafseerEnabled;
              onToggleTafseerEnabled(next);
              onShowToast(
                lang === 'ur'
                  ? next
                    ? 'تفسیر آن کر دی گئی'
                    : 'تفسیر آف کر دی گئی'
                  : next
                    ? 'Tafseer turned ON'
                    : 'Tafseer turned OFF'
              );
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
              tafseerEnabled ? 'bg-primary' : 'bg-muted-foreground/35'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                tafseerEnabled ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Tafseer Language — Strictly available written Tafsir languages */}
        <div className="mb-3">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {lang === 'ur' ? 'تفسیر کی زبان' : 'Tafseer Language'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {AVAILABLE_TAFSEER_LANGUAGES.map((code) => {
              const active = tafseerLanguage === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(code);
                  }}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                  }`}
                >
                  {code === 'ur' ? 'اردو (Urdu)' : 'English'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Strict language-filtered Tafseer collections */}
        <div>
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {tafseerLanguage === 'ur'
              ? lang === 'ur'
                ? 'اردو تفاسیر'
                : 'Urdu Tafseer Collections'
              : lang === 'ur'
                ? 'انگریزی تفاسیر'
                : 'English Tafseer Collections'}
          </p>
          <div className="space-y-1.5">
            {collectionsForLang.map((item) => {
              const selected = tafseerCollection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectCollection(item.id);
                    onShowToast(
                      lang === 'ur'
                        ? `منتخب تفسیر: ${item.titleUr}`
                        : `Selected Tafseer: ${item.title}`
                    );
                  }}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-2.5 text-left transition-colors rtl:text-right ${
                    selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-surface/65 text-foreground hover:border-primary/40 hover:bg-muted/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-xs font-bold">
                        {lang === 'ur' ? item.titleUr : item.title}
                      </p>
                      <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                        {item.languages.map((l) => l.toUpperCase()).join(' / ')}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-primary/90">
                      {lang === 'ur' ? item.authorUr : item.author}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">
                      {lang === 'ur' ? item.summaryUr : item.summaryEn}
                    </p>
                  </div>
                  <i
                    className={`${
                      selected
                        ? 'ri-checkbox-circle-fill text-primary'
                        : 'ri-checkbox-blank-circle-line text-muted-foreground'
                    } mt-0.5 shrink-0 text-lg`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
