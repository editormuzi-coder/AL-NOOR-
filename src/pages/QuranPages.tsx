import { Fragment, memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { LastSeenBanner } from '@/src/components/LastSeenBanner';
import { PageHeader } from '@/src/components/Layout';
import { QuranArabicText } from '@/src/components/QuranArabicText';
import {
  useApp,
  type QuranTranslationLanguage,
  type QuranTranslationMode,
} from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { RECITERS, type Lang } from '@/src/data/coreMeta';
import { SAMPLE_AYAHS, SURAHS, type AyahItem, type SurahMeta } from '@/src/data/quranMeta';
import { useBackHandler } from '@/src/lib/backNavigation';
import { buildQuranCardPayload } from '@/src/lib/cardStudioLibraryHelpers';
import { persistCardStudioSessionPayload } from '@/src/lib/cardStudioTypes';
import {
  getActiveQuranLastSeen,
  READING_PROGRESS_EVENT,
  saveQuranManualLastSeen,
  type ActiveLastSeenResult,
  type QuranLastSeen,
} from '@/src/lib/readingProgress';
import {
  formatQuranArabicDisplay,
  getAyahStructuralInfo,
  getGlobalAyahNumber,
  getSurahMeta,
  QURAN_PARAS,
  resolvePlayableAudioSrc,
  splitQuranArabicSegments,
  toArabicIndic,
  useSurahReaderData,
} from '@/src/lib/quranData';
import {
  getAvailableTranslationLanguages,
  getPreferredTafseerForLanguage,
  getTafseerMeta,
  getUrduTranslationMeta,
  useBayanAudioTracks,
  useSurahTafseer,
  useUrduTranslationEdition,
  type TafseerCollectionId,
  type TafseerLanguage,
  type TafseerSurahResponse,
  type UrduTranslationId,
} from '@/src/lib/quranCommentary';
import {
  AyahTafseerBlock,
  QuranTafseerModal,
  QuranTranslationModal,
  TafseerSurahHeader,
} from '@/src/components/QuranCommentaryControls';

const TRANSLATION_OPTIONS: Array<{
  id: QuranTranslationLanguage;
  title: string;
  subtitle: string;
  badge: string;
  sample: string;
  rtl?: boolean;
}> = [
  {
    id: 'ur',
    title: 'Urdu — Fateh Muhammad Jalandhry',
    subtitle: 'اردو ترجمہ (فتح محمد جالندھری)',
    badge: 'اردو',
    sample: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    rtl: true,
  },
  {
    id: 'en',
    title: 'English — Saheeh International',
    subtitle: 'Clear modern English translation',
    badge: 'English',
    sample: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
  },
];

export { QuranArabicText };

function AyahEndMedallion({ n, label }: { n: number; label: string }) {
  const digits = toArabicIndic(n);
  const digitFontSize = n >= 100 ? '0.9em' : n >= 10 ? '1.06em' : '1.18em';
  return (
    <span
      className="relative mx-1 inline-flex select-none items-center justify-center align-middle leading-none text-primary"
      dir="rtl"
      aria-label={label}
    >
      <span aria-hidden="true" className="leading-none">
        {'\u06DD'}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 whitespace-nowrap leading-none text-foreground"
        style={{
          top: '46.7%',
          transform: 'translate(-50%, -55.5%)',
          fontSize: digitFontSize,
        }}
      >
        {digits}
      </span>
    </span>
  );
}

type QuranBrowseSection = 'surah' | 'para' | 'favourites';

const SurahListCard = memo(function SurahListCard({
  surah,
  isFavourite,
  onToggleFavourite,
  ayahsLabel,
  typeLabel,
  favLabel,
  fromSearch = false,
}: {
  surah: SurahMeta;
  isFavourite: boolean;
  onToggleFavourite: (id: number) => void;
  ayahsLabel: string;
  typeLabel: string;
  favLabel: string;
  fromSearch?: boolean;
}) {
  return (
    <div className="hadith-card-optimize group relative flex items-center gap-3 overflow-hidden rounded-card border border-border bg-card p-3 transition-all hover:border-primary/60 hover:bg-muted/40">
      <Link
        to={fromSearch ? `/library/quran/${surah.id}?from=search` : `/library/quran/${surah.id}`}
        state={fromSearch ? { fromSearch: true } : undefined}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          <span className="absolute inset-0 rotate-45 rounded-xl border border-primary/30 bg-primary/10" />
          <span className="relative text-xs font-bold text-primary">{surah.id}</span>
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-sm font-bold text-foreground">{surah.name}</span>
            <span
              className="shrink-0 font-arabic text-lg leading-[1.8] text-primary"
              dir="rtl"
            >
              {formatQuranArabicDisplay(surah.arabic)}
            </span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
            <span className="font-medium">
              {surah.ayahs} {ayahsLabel}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                surah.type === 'Makki'
                  ? 'bg-accent/15 text-accent'
                  : 'bg-primary/15 text-primary'
              }`}
            >
              {typeLabel}
            </span>
          </span>
        </span>
      </Link>

      <button
        type="button"
        onClick={() => onToggleFavourite(surah.id)}
        aria-pressed={isFavourite}
        aria-label={favLabel}
        title={favLabel}
        className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
          isFavourite
            ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
            : 'border-border bg-surface text-muted-foreground hover:border-rose-500/40 hover:text-rose-500'
        }`}
      >
        <i className={isFavourite ? 'ri-heart-fill text-base' : 'ri-heart-line text-base'} />
      </button>
    </div>
  );
});

export function QuranListPage() {
  const {
    t,
    lang,
    favouriteSurahs,
    toggleFavouriteSurah,
    isFavouriteSurah,
    showToast,
  } = useApp();
  const navigate = useNavigate();
  const [section, setSection] = useState<QuranBrowseSection>('surah');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [searchBy, setSearchBy] = useState<'name' | 'number'>('name');
  const [expandedPara, setExpandedPara] = useState<number | null>(1);
  const [jumpSurahId, setJumpSurahId] = useState<number>(1);
  const [jumpAyahInput, setJumpAyahInput] = useState<string>('');
  const [jumpError, setJumpError] = useState<string>('');
  const [lastSeenInfo, setLastSeenInfo] = useState<ActiveLastSeenResult<QuranLastSeen>>(() =>
    getActiveQuranLastSeen()
  );

  useEffect(() => {
    const syncLastSeen = () => setLastSeenInfo(getActiveQuranLastSeen());
    syncLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncLastSeen);
    window.addEventListener('storage', syncLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncLastSeen);
      window.removeEventListener('storage', syncLastSeen);
    };
  }, []);

  const jumpSurahMeta = useMemo(
    () => getSurahMeta(jumpSurahId) ?? SURAHS[0],
    [jumpSurahId]
  );

  // Parse inline Surah:Ayah shorthand such as "2:255", "1 6", or "Al-Baqarah 255"
  const inlineJump = useMemo(() => {
    const trimmed = deferredQuery.trim();
    if (!trimmed) return null;

    const numPair = trimmed.match(/^(\d{1,3})\s*[:./\s-]\s*(\d{1,4})$/);
    if (numPair) {
      const sId = Number(numPair[1]);
      const aNum = Number(numPair[2]);
      const meta = getSurahMeta(sId);
      if (!meta) {
        return {
          error:
            lang === 'ur'
              ? `سورت نمبر 1 تا 114 کے درمیان ہونا چاہیے۔`
              : `Surah number must be between 1 and 114.`,
        };
      }
      if (!Number.isInteger(aNum) || aNum < 1 || aNum > meta.ayahs) {
        return {
          meta,
          error:
            lang === 'ur'
              ? `${meta.name} میں کل ${meta.ayahs} آیات ہیں (1 تا ${meta.ayahs})۔`
              : `${meta.name} has ${meta.ayahs} ayahs (1–${meta.ayahs}).`,
        };
      }
      return { meta, ayahNum: aNum };
    }

    const namePair = trimmed.match(/^(.+?)\s+(\d{1,4})$/);
    if (namePair && !/^\d+$/.test(namePair[1].trim())) {
      const sQuery = namePair[1].trim().toLowerCase();
      const aNum = Number(namePair[2]);
      const matches = SURAHS.filter(
        (s) =>
          s.name.toLowerCase().includes(sQuery) ||
          s.arabic.includes(namePair[1].trim()) ||
          s.urdu.includes(namePair[1].trim())
      );
      if (matches.length >= 1) {
        const meta =
          matches.find((s) => s.name.toLowerCase() === sQuery) ?? matches[0];
        if (!Number.isInteger(aNum) || aNum < 1 || aNum > meta.ayahs) {
          return {
            meta,
            error:
              lang === 'ur'
                ? `${meta.name} میں کل ${meta.ayahs} آیات ہیں (1 تا ${meta.ayahs})۔`
                : `${meta.name} has ${meta.ayahs} ayahs (1–${meta.ayahs}).`,
          };
        }
        return { meta, ayahNum: aNum };
      }
    }

    return null;
  }, [deferredQuery, lang]);

  const matchesSurahQuery = useCallback(
    (s: SurahMeta, rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) return true;
      const baseQuery = inlineJump?.meta
        ? String(inlineJump.meta.id)
        : trimmed;
      const q = baseQuery.toLowerCase();
      if (searchBy === 'number' || inlineJump?.meta) {
        return String(s.id) === q || String(s.id).startsWith(q);
      }
      if (/^\d+$/.test(q) && (String(s.id) === q || String(s.id).startsWith(q))) {
        return true;
      }
      return (
        s.name.toLowerCase().includes(q) ||
        s.arabic.includes(trimmed) ||
        s.urdu.includes(trimmed) ||
        s.meaning.toLowerCase().includes(q)
      );
    },
    [inlineJump, searchBy]
  );

  const filteredSurahs = useMemo(
    () => SURAHS.filter((s) => matchesSurahQuery(s, deferredQuery)),
    [deferredQuery, matchesSurahQuery]
  );

  // Sync Surah picker automatically when search narrows down to a clear Surah match
  useEffect(() => {
    if (inlineJump?.meta) {
      setJumpSurahId(inlineJump.meta.id);
      return;
    }
    if (deferredQuery.trim() && filteredSurahs.length === 1) {
      setJumpSurahId(filteredSurahs[0].id);
    }
  }, [deferredQuery, filteredSurahs, inlineJump]);

  const handleDirectAyahJump = (e: React.FormEvent) => {
    e.preventDefault();
    const meta = getSurahMeta(jumpSurahId);
    if (!meta) {
      setJumpError(
        lang === 'ur'
          ? 'درست سورت منتخب کریں (1 تا 114)۔'
          : 'Please select a valid Surah (1–114).'
      );
      return;
    }
    const rawAyah = jumpAyahInput.trim();
    if (!rawAyah) {
      setJumpError('');
      navigate(`/library/quran/${meta.id}`);
      return;
    }
    if (!/^\d+$/.test(rawAyah)) {
      setJumpError(
        lang === 'ur'
          ? `براہِ کرم 1 تا ${meta.ayahs} کے درمیان درست آیت نمبر درج کریں۔`
          : `Please enter a valid Ayah number between 1 and ${meta.ayahs}.`
      );
      return;
    }
    const ayahNum = Number(rawAyah);
    if (!Number.isInteger(ayahNum) || ayahNum < 1 || ayahNum > meta.ayahs) {
      setJumpError(
        lang === 'ur'
          ? `${meta.name} میں کل ${meta.ayahs} آیات ہیں۔ 1 تا ${meta.ayahs} کے درمیان نمبر درج کریں۔`
          : `${meta.name} has ${meta.ayahs} ayahs. Enter an Ayah between 1 and ${meta.ayahs}.`
      );
      return;
    }
    setJumpError('');
    navigate(`/library/quran/${meta.id}?ayah=${ayahNum}&from=search`, {
      state: { fromSearch: true },
    });
  };

  const filteredFavouriteSurahs = useMemo(
    () => SURAHS.filter((s) => favouriteSurahs.includes(s.id) && matchesSurahQuery(s, deferredQuery)),
    [favouriteSurahs, deferredQuery, matchesSurahQuery]
  );

  const filteredParas = useMemo(() => {
    const trimmed = deferredQuery.trim();
    if (!trimmed) return QURAN_PARAS;
    const q = trimmed.toLowerCase();
    return QURAN_PARAS.filter((p) => {
      if (searchBy === 'number') {
        return (
          String(p.para) === q ||
          String(p.para).startsWith(q) ||
          p.slices.some((sl) => String(sl.surahId) === q || String(sl.surahId).startsWith(q))
        );
      }
      if (/^\d+$/.test(q)) {
        return (
          String(p.para) === q ||
          String(p.para).startsWith(q) ||
          p.slices.some((sl) => String(sl.surahId) === q || String(sl.surahId).startsWith(q))
        );
      }
      return (
        p.name.toLowerCase().includes(q) ||
        p.arabic.includes(trimmed) ||
        `para ${p.para}`.includes(q) ||
        `juz ${p.para}`.includes(q) ||
        p.slices.some(
          (sl) => sl.name.toLowerCase().includes(q) || sl.arabic.includes(trimmed)
        )
      );
    });
  }, [deferredQuery, searchBy]);

  const handleToggleFav = useCallback(
    (surahId: number) => {
      const added = toggleFavouriteSurah(surahId);
      showToast(
        added
          ? lang === 'ur'
            ? 'سورت پسندیدہ میں شامل ہو گئی'
            : 'Added to Favourites'
          : lang === 'ur'
            ? 'پسندیدہ سے ہٹا دی گئی'
            : 'Removed from Favourites'
      );
    },
    [toggleFavouriteSurah, showToast, lang]
  );

  const navTabs: Array<{ id: QuranBrowseSection; label: string; count?: number }> = [
    { id: 'surah', label: lang === 'ur' ? 'سورتیں' : 'BY SURAH' },
    { id: 'para', label: lang === 'ur' ? 'پارے' : 'BY PARA' },
    {
      id: 'favourites',
      label: lang === 'ur' ? 'پسندیدہ' : 'FAVOURITES',
      count: favouriteSurahs.length,
    },
  ];

  const getFavLabel = (s: SurahMeta, active: boolean) =>
    active
      ? lang === 'ur'
        ? `${s.name} پسندیدہ سے ہٹائیں`
        : `Remove ${s.name} from Favourites`
      : lang === 'ur'
        ? `${s.name} پسندیدہ میں شامل کریں`
        : `Add ${s.name} to Favourites`;

  return (
    <div>
      <PageHeader
        eyebrow="Al-Quran Al-Kareem"
        title={t('surahIndex')}
        subtitle={t('surahIndexSub')}
        backTo="/library"
        icon="ri-book-open-line"
      />

      {lastSeenInfo.active && (
        <LastSeenBanner
          className="mb-3"
          lang={lang}
          icon="ri-book-open-line"
          label={lang === 'ur' ? 'آخری مطالعہ' : 'Last Seen'}
          mode={lastSeenInfo.mode}
          title={`${t('surah')} ${lastSeenInfo.active.surahName} · ${t('ayah')} ${lastSeenInfo.active.ayahNum}`}
          titleArabic={
            lastSeenInfo.active.surahArabic
              ? formatQuranArabicDisplay(lastSeenInfo.active.surahArabic)
              : undefined
          }
          to={`/library/quran/${lastSeenInfo.active.surahId}?ayah=${lastSeenInfo.active.ayahNum}&resume=1${
            lastSeenInfo.active.scrollY !== undefined
              ? `&scroll=${lastSeenInfo.active.scrollY}`
              : ''
          }${
            lastSeenInfo.active.viewportOffset !== undefined
              ? `&offset=${lastSeenInfo.active.viewportOffset}`
              : ''
          }`}
          resumeLabel={lang === 'ur' ? 'مطالعہ جاری رکھیں' : 'Resume Reading'}
        />
      )}

      <div className="noor-card mb-3 p-3.5 md:p-4 space-y-2.5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground rtl:left-auto rtl:right-3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                section === 'para'
                  ? lang === 'ur'
                    ? 'پارہ نمبر یا سورت کا نام تلاش کریں…'
                    : 'Search Para, Surah name or number…'
                  : lang === 'ur'
                    ? 'سورت کا نام، نمبر یا آیت (مثلاً 2:255) تلاش کریں…'
                    : 'Search Surah name, number, or Surah:Ayah (e.g. 2:255)…'
              }
              className="noor-input pl-9 pr-9 rtl:pl-9 rtl:pr-9"
              aria-label={t('search')}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('reset')}
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground rtl:left-2.5 rtl:right-auto"
              >
                <i className="ri-close-line text-sm" />
              </button>
            )}
          </div>

          <div className="flex shrink-0 rounded-full border border-border bg-surface p-1 self-start sm:self-auto">
            {(['name', 'number'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSearchBy(mode)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  searchBy === mode
                    ? 'noor-btn-selected'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t(mode === 'name' ? 'searchSurah' : 'searchNumber')}
              </button>
            ))}
          </div>
        </div>

        {inlineJump && (
          <div
            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
              inlineJump.error
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                : 'border-primary/35 bg-primary/10 text-foreground'
            }`}
          >
            {inlineJump.error ? (
              <span className="flex items-center gap-1.5 font-medium">
                <i className="ri-error-warning-line text-sm shrink-0" />
                {inlineJump.error}
              </span>
            ) : inlineJump.meta && inlineJump.ayahNum ? (
              <>
                <span className="flex items-center gap-1.5 font-semibold">
                  <i className="ri-compass-3-line text-primary" />
                  {t('surah')} {inlineJump.meta.id} ({inlineJump.meta.name}) · {t('ayah')}{' '}
                  {inlineJump.ayahNum}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/library/quran/${inlineJump.meta!.id}?ayah=${inlineJump.ayahNum}&from=search`,
                      { state: { fromSearch: true } }
                    )
                  }
                  className="noor-btn-primary !rounded-lg !px-3 !py-1 !text-[11px]"
                >
                  {lang === 'ur' ? 'آیت کھولیں' : 'Open Ayah'}
                  <i className="ri-arrow-right-line rtl:rotate-180" />
                </button>
              </>
            ) : null}
          </div>
        )}

        <form
          onSubmit={handleDirectAyahJump}
          className="flex flex-col gap-2 border-t border-border/60 pt-2.5 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <label
              htmlFor="quran-jump-surah"
              className="shrink-0 text-[11px] font-semibold text-muted-foreground"
            >
              {lang === 'ur' ? 'آیت پر جائیں:' : 'Go to Ayah:'}
            </label>
            <select
              id="quran-jump-surah"
              value={jumpSurahId}
              onChange={(e) => {
                setJumpSurahId(Number(e.target.value));
                setJumpError('');
              }}
              className="noor-input min-w-0 max-w-full flex-1 !py-1.5 text-xs"
              aria-label={t('surah')}
            >
              {SURAHS.map((s) => (
                <option key={s.id} value={s.id} className="bg-background text-foreground">
                  {s.id}. {s.name} ({s.ayahs})
                </option>
              ))}
            </select>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <input
              id="quran-jump-ayah"
              type="number"
              inputMode="numeric"
              min={1}
              max={jumpSurahMeta.ayahs}
              value={jumpAyahInput}
              onChange={(e) => {
                setJumpAyahInput(e.target.value);
                if (jumpError) setJumpError('');
              }}
              placeholder={
                lang === 'ur'
                  ? `آیت (1–${jumpSurahMeta.ayahs})`
                  : `Ayah (1–${jumpSurahMeta.ayahs})`
              }
              aria-label={t('ayah')}
              className="noor-input min-w-0 flex-1 !py-1.5 text-xs sm:w-36 sm:flex-none"
            />
            <button
              type="submit"
              className="noor-btn-primary shrink-0 !rounded-xl !px-3.5 !py-1.5 !text-xs"
            >
              <i className="ri-arrow-right-up-line" />
              {lang === 'ur' ? 'کھولیں' : 'Go'}
            </button>
          </div>
        </form>

        {jumpError && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"
          >
            <i className="ri-error-warning-line shrink-0 text-sm" />
            {jumpError}
          </p>
        )}
      </div>

      <div
        role="tablist"
        aria-label={lang === 'ur' ? 'قرآن نیویگیشن' : 'Quran navigation sections'}
        className="mb-4 grid grid-cols-3 gap-1 rounded-card border border-border bg-card p-1 shadow-soft sm:gap-1.5 sm:p-1.5"
      >
        {navTabs.map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSection(tab.id)}
              className={`flex min-w-0 cursor-pointer items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10.5px] font-bold tracking-wide transition-all sm:gap-1.5 sm:px-2 sm:py-2.5 sm:text-xs ${
                active
                  ? 'noor-btn-selected shadow-soft'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
              }`}
            >
              {tab.id === 'favourites' && (
                <i className={active ? 'ri-heart-fill shrink-0 text-xs sm:text-sm' : 'ri-heart-line shrink-0 text-xs sm:text-sm'} />
              )}
              <span className="truncate">{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span
                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] leading-none sm:text-[10px] ${
                    active ? 'bg-black/15 text-current' : 'bg-primary/15 text-primary'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {section === 'surah' && (
        filteredSurahs.length === 0 ? (
          <div className="noor-card p-10 text-center">
            <i className="ri-search-eye-line text-3xl text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              {t('search')} — “{query}”
            </p>
            <button type="button" onClick={() => setQuery('')} className="noor-btn-ghost mt-4">
              {t('reset')}
            </button>
          </div>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSurahs.map((s) => {
              const fav = isFavouriteSurah(s.id);
              return (
                <SurahListCard
                  key={s.id}
                  surah={s}
                  isFavourite={fav}
                  onToggleFavourite={handleToggleFav}
                  ayahsLabel={t('ayahs')}
                  typeLabel={s.type === 'Makki' ? t('makki') : t('madani')}
                  favLabel={getFavLabel(s, fav)}
                  fromSearch={query.trim().length > 0}
                />
              );
            })}
          </div>
        )
      )}

      {section === 'para' && (
        filteredParas.length === 0 ? (
          <div className="noor-card p-10 text-center">
            <i className="ri-search-eye-line text-3xl text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              {t('search')} — “{query}”
            </p>
            <button type="button" onClick={() => setQuery('')} className="noor-btn-ghost mt-4">
              {t('reset')}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredParas.map((p) => {
              const isOpen = query.trim().length > 0 || expandedPara === p.para;
              const firstSlice = p.slices[0];
              const lastSlice = p.slices[p.slices.length - 1];
              const rangeLabel =
                firstSlice && lastSlice
                  ? firstSlice.surahId === lastSlice.surahId
                    ? `${firstSlice.name} ${firstSlice.fromAyah}–${lastSlice.toAyah}`
                    : `${firstSlice.name} ${firstSlice.surahId}:${firstSlice.fromAyah} – ${lastSlice.name} ${lastSlice.surahId}:${lastSlice.toAyah}`
                  : '';

              return (
                <section
                  key={p.para}
                  className="hadith-card-optimize overflow-hidden rounded-card border border-border bg-card shadow-soft"
                >
                  <div className="flex items-center gap-2 p-2.5 transition-colors hover:bg-muted/30 sm:gap-3 sm:p-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPara((curr) => (curr === p.para ? null : p.para))
                      }
                      aria-expanded={isOpen}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left sm:gap-3 rtl:text-right"
                    >
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center sm:h-11 sm:w-11">
                        <span className="absolute inset-0 rotate-45 rounded-xl border border-primary/30 bg-primary/10" />
                        <span className="relative text-xs font-bold text-primary">{p.para}</span>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                            {lang === 'ur' ? `پارہ ${toArabicIndic(p.para)}` : `Para ${p.para}`} · {p.name}
                          </span>
                          <span
                            className="shrink-0 font-arabic text-base leading-[1.8] text-primary sm:text-lg"
                            dir="rtl"
                          >
                            {formatQuranArabicDisplay(p.arabic)}
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                          {rangeLabel}
                        </span>
                      </span>

                      <i
                        className={`${
                          isOpen ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
                        } shrink-0 text-lg text-muted-foreground`}
                      />
                    </button>

                    {firstSlice && (
                      <Link
                        to={`/library/quran/${firstSlice.surahId}?ayah=${firstSlice.fromAyah}${
                          query.trim().length > 0 ? '&from=search' : ''
                        }`}
                        state={query.trim().length > 0 ? { fromSearch: true } : undefined}
                        className="noor-btn-ghost shrink-0 !rounded-xl !px-2.5 !py-1.5 !text-[11px] sm:!px-3"
                      >
                        <i className="ri-book-open-line text-primary" />
                        {t('read')}
                      </Link>
                    )}
                  </div>

                  {isOpen && (
                    <div className="border-t border-border/70 bg-surface/50 p-2.5 space-y-2">
                      {p.slices.map((slice) => {
                        const surahMeta = getSurahMeta(slice.surahId);
                        const fav = isFavouriteSurah(slice.surahId);
                        const searchActive = query.trim().length > 0;
                        return (
                          <div
                            key={`${p.para}-${slice.surahId}`}
                            className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-3 py-2.5 transition-colors hover:border-primary/50"
                          >
                            <Link
                              to={`/library/quran/${slice.surahId}?ayah=${slice.fromAyah}${
                                searchActive ? '&from=search' : ''
                              }`}
                              state={searchActive ? { fromSearch: true } : undefined}
                              className="flex min-w-0 flex-1 items-center gap-3"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-[11px] font-bold text-primary">
                                {slice.surahId}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-baseline justify-between gap-2">
                                  <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                                    {slice.name}
                                  </span>
                                  <span
                                    className="shrink-0 font-arabic text-base leading-[1.8] text-primary"
                                    dir="rtl"
                                  >
                                    {formatQuranArabicDisplay(slice.arabic)}
                                  </span>
                                </span>
                                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                                  <span>
                                    {slice.isPartial
                                      ? lang === 'ur'
                                        ? `آیات ${toArabicIndic(slice.fromAyah)} تا ${toArabicIndic(slice.toAyah)}`
                                        : `Ayahs ${slice.fromAyah}–${slice.toAyah}`
                                      : `${slice.totalAyahs} ${t('ayahs')}`}
                                  </span>
                                  <span
                                    className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                                      slice.type === 'Makki'
                                        ? 'bg-accent/15 text-accent'
                                        : 'bg-primary/15 text-primary'
                                    }`}
                                  >
                                    {slice.type === 'Makki' ? t('makki') : t('madani')}
                                  </span>
                                </span>
                              </span>
                            </Link>

                            {surahMeta && (
                              <button
                                type="button"
                                onClick={() => handleToggleFav(slice.surahId)}
                                aria-pressed={fav}
                                aria-label={getFavLabel(surahMeta, fav)}
                                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                                  fav
                                    ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
                                    : 'border-border bg-surface text-muted-foreground hover:border-rose-500/40 hover:text-rose-500'
                                }`}
                              >
                                <i className={fav ? 'ri-heart-fill text-sm' : 'ri-heart-line text-sm'} />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )
      )}

      {section === 'favourites' && (
        favouriteSurahs.length === 0 ? (
          <div className="noor-card p-10 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/10 text-rose-500">
              <i className="ri-heart-line text-2xl" />
            </span>
            <h2 className="noor-title mt-3 text-base font-bold text-foreground">
              {lang === 'ur' ? 'کوئی پسندیدہ سورت موجود نہیں' : 'No Favourite Surahs Yet'}
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'کسی بھی سورت کے دل کے نشان پر ٹیپ کر کے اسے یہاں محفوظ کریں۔'
                : 'Tap the heart icon on any Surah card to add it to your Favourites.'}
            </p>
            <button
              type="button"
              onClick={() => setSection('surah')}
              className="noor-btn-primary mt-4 !text-xs"
            >
              <i className="ri-book-open-line" />
              {lang === 'ur' ? 'سورتیں دیکھیں' : 'Browse Surahs'}
            </button>
          </div>
        ) : filteredFavouriteSurahs.length === 0 ? (
          <div className="noor-card p-10 text-center">
            <i className="ri-search-eye-line text-3xl text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              {t('search')} — “{query}”
            </p>
            <button type="button" onClick={() => setQuery('')} className="noor-btn-ghost mt-4">
              {t('reset')}
            </button>
          </div>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFavouriteSurahs.map((s) => (
              <SurahListCard
                key={s.id}
                surah={s}
                isFavourite
                onToggleFavourite={handleToggleFav}
                ayahsLabel={t('ayahs')}
                typeLabel={s.type === 'Makki' ? t('makki') : t('madani')}
                favLabel={getFavLabel(s, true)}
                fromSearch={query.trim().length > 0}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}

interface TranslationDisplayEntry {
  code: QuranTranslationLanguage;
  text: string;
  rtl: boolean;
  isNote: boolean;
  translatorBadge?: string;
  footnotes?: string;
}

interface SurahAyahCardProps {
  ayah: AyahItem;
  surahId: number;
  lang: Lang;
  surahLabel: string;
  ayahLabel: string;
  playingLabel: string;
  listenLabel: string;
  copyLabel: string;
  shareLabel: string;
  savedLabel: string;
  saveLabel: string;
  translationEnabled: boolean;
  singleResolvedTrans: QuranTranslationLanguage;
  urduEdition: UrduTranslationId;
  urduBadge: string;
  externalUrduEntry?: { text: string; footnotes?: string };
  externalUrduLoading: boolean;
  externalUrduError: boolean;
  loadingTranslationText: string;
  errorTranslationText: string;
  tafseerEnabled: boolean;
  tafseerCollection: TafseerCollectionId;
  tafseerData: TafseerSurahResponse | null;
  arabicFontSize: number;
  translationFontSize: number;
  isSaved: boolean;
  isPlaying: boolean;
  isMenuOpen: boolean;
  isHighlighted: boolean;
  isManualPinned: boolean;
  onToggleMenu: (ayahNum: number) => void;
  onPlayAyah: (ayahNum: number) => void;
  onCopyAyah: (ayah: AyahItem) => void;
  onShareAyah: (ayah: AyahItem) => void;
  onBookmarkAyah: (ayah: AyahItem) => void;
  onCreateCard: (ayah: AyahItem) => void;
  onSaveResumePoint: (ayahNum: number) => void;
  onOpenTranslationPicker: () => void;
  onOpenTafseerPicker: () => void;
}

const SurahAyahCard = memo(function SurahAyahCard({
  ayah,
  surahId,
  lang,
  surahLabel,
  ayahLabel,
  playingLabel,
  listenLabel,
  copyLabel,
  shareLabel,
  savedLabel,
  saveLabel,
  translationEnabled,
  singleResolvedTrans,
  urduEdition,
  urduBadge,
  externalUrduEntry,
  externalUrduLoading,
  externalUrduError,
  loadingTranslationText,
  errorTranslationText,
  tafseerEnabled,
  tafseerCollection,
  tafseerData,
  arabicFontSize,
  translationFontSize,
  isSaved,
  isPlaying,
  isMenuOpen,
  isHighlighted,
  isManualPinned,
  onToggleMenu,
  onPlayAyah,
  onCopyAyah,
  onShareAyah,
  onBookmarkAyah,
  onCreateCard,
  onSaveResumePoint,
  onOpenTranslationPicker,
  onOpenTafseerPicker,
}: SurahAyahCardProps) {
  const struct = getAyahStructuralInfo(surahId, ayah.n);
  const sajdaInfo = typeof ayah.sajda === 'object' && ayah.sajda ? ayah.sajda : struct.sajda;
  const quarterGlyph =
    struct.quarterInHizb === 0
      ? ''
      : struct.quarterInHizb === 1
        ? ' ¼'
        : struct.quarterInHizb === 2
          ? ' ½'
          : ' ¾';

  const entries: TranslationDisplayEntry[] = !translationEnabled
    ? []
    : singleResolvedTrans === 'ur'
      ? urduEdition === 'ur.jalandhry'
        ? ayah.ur
          ? [{ code: 'ur', text: ayah.ur, rtl: true, isNote: false, translatorBadge: urduBadge }]
          : []
        : externalUrduEntry?.text
          ? [
              {
                code: 'ur',
                text: externalUrduEntry.text,
                rtl: true,
                isNote: false,
                translatorBadge: urduBadge,
                footnotes: externalUrduEntry.footnotes,
              },
            ]
          : externalUrduLoading
            ? [
                {
                  code: 'ur',
                  text: loadingTranslationText,
                  rtl: lang === 'ur',
                  isNote: true,
                  translatorBadge: urduBadge,
                },
              ]
            : externalUrduError
              ? [
                  {
                    code: 'ur',
                    text: errorTranslationText,
                    rtl: lang === 'ur',
                    isNote: true,
                    translatorBadge: urduBadge,
                  },
                ]
              : []
      : ayah.en
        ? [{ code: 'en', text: ayah.en, rtl: false, isNote: false, translatorBadge: 'Saheeh International' }]
        : [];

  const hasTrans = translationEnabled && entries.length > 0;

  return (
    <article
      id={`ayah-${ayah.n}`}
      className={`ayah-frame scroll-mt-24 ${!isMenuOpen ? 'ayah-card-optimize' : ''} ${isHighlighted ? 'ring-1 ring-primary/50' : ''} ${isMenuOpen ? 'z-30' : ''}`}
    >
      <div className="relative">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
              <i className="ri-bookmark-3-line" />
              {surahLabel} {surahId} · {ayahLabel} {ayah.n}
            </span>

            {struct.isRukuStart && (
              <span
                className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold text-foreground"
                title={`Global Ruku #${struct.ruku}`}
              >
                {lang === 'ur' ? `رکوع ${toArabicIndic(struct.rukuInSurah)}` : `Ruku ${struct.rukuInSurah}`}
              </span>
            )}

            {struct.isHizbQuarterStart && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                <span className="font-arabic text-xs leading-none">۞</span>
                {lang === 'ur'
                  ? `حزب ${struct.hizb}${quarterGlyph}`
                  : `Hizb ${struct.hizb}${quarterGlyph}`}
              </span>
            )}

            {sajdaInfo && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                <span className="font-arabic text-xs leading-none">۩</span>
                {lang === 'ur'
                  ? sajdaInfo.obligatory
                    ? 'سجدہ تلاوت (واجب)'
                    : 'سجدہ تلاوت (مستحب)'
                  : sajdaInfo.obligatory
                    ? 'Sajdah Tilawah (Wajib)'
                    : 'Sajdah Tilawah'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isPlaying && (
              <span className="flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                <i className="ri-volume-up-line" /> {playingLabel}
              </span>
            )}

            <div className="relative" data-ayah-menu-container>
              <button
                type="button"
                onClick={() => onToggleMenu(ayah.n)}
                aria-haspopup="menu"
                aria-expanded={isMenuOpen}
                aria-label={
                  lang === 'ur'
                    ? `آیت ${ayah.n} کے اختیارات`
                    : `Actions for Surah ${surahId} Ayah ${ayah.n}`
                }
                className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  isMenuOpen
                    ? 'border-primary/50 bg-primary/15 text-primary'
                    : 'border-border/80 bg-surface/80 text-muted-foreground hover:border-primary/40 hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <i className="ri-more-2-fill text-sm" />
              </button>

              {isMenuOpen && (
                <div
                  role="menu"
                  aria-label={
                    lang === 'ur'
                      ? `آیت ${ayah.n} مینو`
                      : `Surah ${surahId} Ayah ${ayah.n} actions`
                  }
                  className="absolute right-0 top-full z-40 mt-1.5 min-w-[172px] max-w-[calc(100vw-2.5rem)] origin-top-right animate-pop overflow-hidden rounded-xl border border-border bg-card p-1.5 shadow-lift rtl:left-0 rtl:right-auto rtl:origin-top-left"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onPlayAyah(ayah.n);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors rtl:text-right ${
                      isPlaying
                        ? 'bg-primary/15 font-semibold text-primary'
                        : 'text-foreground hover:bg-muted/70'
                    }`}
                  >
                    <i
                      className={`${
                        isPlaying ? 'ri-pause-circle-line' : 'ri-play-circle-line'
                      } shrink-0 text-sm text-primary`}
                    />
                    <span>{isPlaying ? playingLabel : listenLabel}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onCopyAyah(ayah);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted/70 rtl:text-right"
                  >
                    <i className="ri-file-copy-line shrink-0 text-sm text-muted-foreground" />
                    <span>{copyLabel}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onShareAyah(ayah);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted/70 rtl:text-right"
                  >
                    <i className="ri-share-forward-line shrink-0 text-sm text-muted-foreground" />
                    <span>{shareLabel}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onBookmarkAyah(ayah);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors rtl:text-right ${
                      isSaved
                        ? 'bg-primary/10 font-semibold text-primary hover:bg-primary/15'
                        : 'text-foreground hover:bg-muted/70'
                    }`}
                  >
                    <i
                      className={`${
                        isSaved ? 'ri-bookmark-fill text-primary' : 'ri-bookmark-line text-muted-foreground'
                      } shrink-0 text-sm`}
                    />
                    <span>{isSaved ? savedLabel : saveLabel}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onCreateCard(ayah);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted rtl:text-right"
                  >
                    <i className="ri-gallery-line shrink-0 text-sm text-primary" />
                    <span>{lang === 'ur' ? 'کارڈ بنائیں' : 'Create Card'}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onSaveResumePoint(ayah.n);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors hover:bg-muted/70 rtl:text-right ${
                      isManualPinned ? 'bg-primary/10 font-semibold text-primary' : 'text-foreground'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <i className="ri-pushpin-2-line shrink-0 text-sm text-primary" />
                      <span>{lang === 'ur' ? 'آخری مطالعہ سیٹ کریں' : 'Set as Last Seen'}</span>
                    </span>
                    {isManualPinned && <i className="ri-check-line shrink-0 text-sm text-primary" />}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onOpenTranslationPicker();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted/70 rtl:text-right"
                  >
                    <span className="flex items-center gap-2.5">
                      <i className="ri-translate-2 shrink-0 text-sm text-primary" />
                      <span>{lang === 'ur' ? 'ترجمہ' : 'Translation'}</span>
                    </span>
                    <span className="text-[10px] font-semibold uppercase text-muted-foreground">
                      {!translationEnabled ? 'OFF' : singleResolvedTrans.toUpperCase()}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleMenu(ayah.n);
                      onOpenTafseerPicker();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted/70 rtl:text-right"
                  >
                    <span className="flex items-center gap-2.5">
                      <i className="ri-book-2-line shrink-0 text-sm text-accent" />
                      <span>{lang === 'ur' ? 'تفسیر' : 'Tafseer'}</span>
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase ${
                        tafseerEnabled ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {tafseerEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <p
          className="font-arabic py-1 text-right leading-[2.4] text-foreground"
          style={{ fontSize: `${arabicFontSize}px` }}
          dir="rtl"
        >
          <QuranArabicText text={ayah.ar} />{' '}
          <AyahEndMedallion n={ayah.n} label={`${ayahLabel} ${ayah.n}`} />
          {struct.isRukuEnd && (
            <span
              className="font-arabic mx-1.5 inline-block select-none align-baseline leading-none text-primary"
              style={{ fontSize: '0.88em' }}
              dir="rtl"
              title={
                lang === 'ur'
                  ? `ختمِ رکوع ${toArabicIndic(struct.rukuInSurah)}`
                  : `End of Ruku ${struct.rukuInSurah}`
              }
              aria-label={
                lang === 'ur'
                  ? `ختمِ رکوع ${toArabicIndic(struct.rukuInSurah)}`
                  : `End of Ruku ${struct.rukuInSurah}`
              }
            >
              {'\u0639'}
            </span>
          )}
        </p>

        {hasTrans && (
          <>
            <div className="ornament-divider my-3" />
            <div className="space-y-2.5">
              {entries.map((entry) => (
                <div key={entry.code} dir={entry.rtl ? 'rtl' : 'ltr'}>
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    {entries.length > 1 && (
                      <span className="inline-block rounded-md border border-border bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        {entry.code === 'ur' ? 'اردو' : 'English'}
                      </span>
                    )}
                    {entry.translatorBadge && (
                      <span className="inline-block rounded-md bg-primary/8 px-1.5 py-0.5 text-[10px] font-medium text-primary/90">
                        {entry.translatorBadge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-muted-foreground ${
                      entry.code === 'ur'
                        ? 'font-urdu urdu-line'
                        : 'leading-relaxed'
                    } ${entry.isNote ? 'italic opacity-75' : ''}`}
                    style={{ fontSize: `${translationFontSize}px` }}
                  >
                    {entry.text}
                  </p>
                  {entry.footnotes && (
                    <p
                      className="font-urdu urdu-line mt-1.5 rounded-lg border border-border/70 bg-surface/65 p-2 text-muted-foreground"
                      style={{ fontSize: `${Math.max(12, translationFontSize - 2)}px` }}
                    >
                      {entry.footnotes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {tafseerEnabled && (
          <AyahTafseerBlock
            surahId={surahId}
            ayahNum={ayah.n}
            lang={lang}
            tafseerCollection={tafseerCollection}
            tafseerData={tafseerData}
            fontSize={translationFontSize}
            hasTranslationAbove={hasTrans}
          />
        )}

        {isPlaying && (
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 animate-shimmer rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
          </div>
        )}
      </div>
    </article>
  );
});

export function SurahReaderPage() {
  const { id } = useParams();
  const surahId = Number(id);
  const meta = getSurahMeta(surahId);
  const {
    t,
    lang,
    settings,
    setSetting,
    resetQuranFontSettings,
    showToast,
  } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const targetAyah = Number(searchParams.get('ayah')) || 1;
  const requestedScrollY = Math.max(0, Number(searchParams.get('scroll') ?? 0) || 0);
  const rawOffsetParam = Number(searchParams.get('offset'));
  const requestedOffset =
    Number.isFinite(rawOffsetParam) && rawOffsetParam >= 40
      ? Math.min(500, Math.round(rawOffsetParam))
      : undefined;
  const isSearchSession =
    searchParams.get('from') === 'search' ||
    Boolean((location.state as { fromSearch?: boolean } | null)?.fromSearch);
  const isResumeSession = searchParams.get('resume') === '1';
  const transMode: QuranTranslationMode = settings.quranTranslation ?? 'auto';
  const translationEnabled = settings.translationEnabled ?? true;
  const urduEdition: UrduTranslationId = settings.urduTranslationEdition ?? 'ur.jalandhry';
  const tafseerEnabled = settings.tafseerEnabled ?? false;
  const tafseerCollection: TafseerCollectionId = settings.tafseerCollection ?? 'bayan-ul-quran';
  const tafseerLanguage: TafseerLanguage =
    settings.tafseerLanguage ?? (lang === 'en' ? 'en' : 'ur');

  const autoResolvedTrans: QuranTranslationLanguage = lang === 'ur' ? 'ur' : 'en';
  const singleResolvedTrans: QuranTranslationLanguage =
    transMode === 'auto' ? autoResolvedTrans : transMode;
  const needsExternalUrdu =
    Boolean(meta) && translationEnabled && singleResolvedTrans === 'ur' && urduEdition !== 'ur.jalandhry';
  const {
    data: externalUrduData,
    loading: externalUrduLoading,
    error: externalUrduError,
    retry: retryExternalUrdu,
  } = useUrduTranslationEdition(urduEdition, surahId, needsExternalUrdu);

  const selectSingleTranslation = (mode: QuranTranslationMode) => {
    setSetting('quranSelectedTranslations', null);
    setSetting('quranTranslation', mode);
    setSetting('translationEnabled', true);
  };
  const [fontSettingsOpen, setFontSettingsOpen] = useState(false);
  const [translationPickerOpen, setTranslationPickerOpen] = useState(false);
  const [tafseerPickerOpen, setTafseerPickerOpen] = useState(false);
  const [openMenuAyah, setOpenMenuAyah] = useState<number | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [lastSeenInfo, setLastSeenInfo] = useState<ActiveLastSeenResult<QuranLastSeen>>(() =>
    getActiveQuranLastSeen()
  );
  const audioRef = useRef<HTMLAudioElement>(null);
  const fontDialogRef = useRef<HTMLDivElement>(null);
  const revokeRef = useRef<(() => void) | undefined>(undefined);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const syncLastSeen = () => setLastSeenInfo(getActiveQuranLastSeen());
    syncLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncLastSeen);
    window.addEventListener('storage', syncLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncLastSeen);
      window.removeEventListener('storage', syncLastSeen);
    };
  }, []);

  useBackHandler(fontSettingsOpen, () => setFontSettingsOpen(false));
  useBackHandler(openMenuAyah !== null, () => setOpenMenuAyah(null));

  const fallbackSamples = useMemo<AyahItem[]>(
    () =>
      (SAMPLE_AYAHS[String(surahId)] ?? []).map((a) => ({
        n: a.n,
        global: getGlobalAyahNumber(surahId, a.n),
        juz: meta?.juz ?? 1,
        ar: a.ar,
        ur: a.ur,
        en: a.en,
        tr: a.tr ?? '',
      })),
    [surahId, meta?.juz]
  );

  const { ayahs, status, retry } = useSurahReaderData(surahId, fallbackSamples);
  const isDataComplete = Boolean(
    meta && ayahs.length > 0 && (ayahs.length >= meta.ayahs || status !== 'loading')
  );
  const isTranslationReady = !(needsExternalUrdu && externalUrduLoading);

  const initialRenderLimit = useMemo(() => {
    if (ayahs.length <= 48) return ayahs.length;
    return Math.min(ayahs.length, Math.max(40, targetAyah + 16));
  }, [ayahs.length, targetAyah]);

  const hydrationKey = `${surahId}:${targetAyah}:${ayahs.length}`;
  const [hydrationState, setHydrationState] = useState<{ key: string; count: number }>({
    key: hydrationKey,
    count: initialRenderLimit,
  });
  const effectiveRenderLimit =
    hydrationState.key === hydrationKey ? hydrationState.count : initialRenderLimit;

  useEffect(() => {
    if (!ayahs.length) return;
    if (ayahs.length <= 48 || initialRenderLimit >= ayahs.length) {
      setHydrationState({ key: hydrationKey, count: ayahs.length });
      return;
    }

    let current = initialRenderLimit;
    setHydrationState({ key: hydrationKey, count: current });

    let cancelled = false;
    let rafId = 0;
    const step = () => {
      if (cancelled) return;
      current = Math.min(ayahs.length, current + 64);
      setHydrationState({ key: hydrationKey, count: current });
      if (current < ayahs.length) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [ayahs.length, initialRenderLimit, hydrationKey]);

  const renderedAyahs = useMemo(
    () =>
      ayahs.length <= effectiveRenderLimit
        ? ayahs
        : ayahs.slice(0, effectiveRenderLimit),
    [ayahs, effectiveRenderLimit]
  );

  const cardActionsRef = useRef<{
    playAyah: (n: number) => Promise<void>;
    copyAyah: (a: AyahItem) => Promise<void>;
    shareAyah: (a: AyahItem) => Promise<void>;
    handleBookmark: (a: AyahItem) => void;
    createCard: (a: AyahItem) => void;
    saveResumePoint: (n: number) => void;
  } | null>(null);

  const handleToggleMenuCard = useCallback((ayahNum: number) => {
    setOpenMenuAyah((curr) => (curr === ayahNum ? null : ayahNum));
  }, []);
  const handlePlayAyahCard = useCallback((ayahNum: number) => {
    void cardActionsRef.current?.playAyah(ayahNum);
  }, []);
  const handleCopyAyahCard = useCallback((ayah: AyahItem) => {
    void cardActionsRef.current?.copyAyah(ayah);
  }, []);
  const handleShareAyahCard = useCallback((ayah: AyahItem) => {
    void cardActionsRef.current?.shareAyah(ayah);
  }, []);
  const handleBookmarkCard = useCallback((ayah: AyahItem) => {
    cardActionsRef.current?.handleBookmark(ayah);
  }, []);
  const handleCreateCard = useCallback((ayah: AyahItem) => {
    cardActionsRef.current?.createCard(ayah);
  }, []);
  const handleSaveResumeCard = useCallback((ayahNum: number) => {
    cardActionsRef.current?.saveResumePoint(ayahNum);
  }, []);
  const handleOpenTransPickerCard = useCallback(() => {
    setTranslationPickerOpen(true);
  }, []);
  const handleOpenTafseerPickerCard = useCallback(() => {
    setTafseerPickerOpen(true);
  }, []);

  useEffect(() => {
    scrolledRef.current = false;
  }, [surahId, targetAyah, isResumeSession]);

  // Exact reading-position restoration after full Surah & active translation render
  useEffect(() => {
    if (!meta || !isDataComplete || !isTranslationReady || scrolledRef.current) return;

    const needsTargetRestore = targetAyah > 1 || (isResumeSession && requestedScrollY > 0);
    if (!needsTargetRestore) {
      scrolledRef.current = true;
      return;
    }

    let cancelled = false;
    let userInteracted = false;
    const timers: number[] = [];

    const markUserInteracted = () => {
      userInteracted = true;
    };

    const desiredTop = requestedOffset ?? Math.min(Math.round(window.innerHeight * 0.24), 170);

    const alignToTarget = () => {
      if (cancelled || userInteracted) return false;
      const el = document.getElementById(`ayah-${targetAyah}`);
      if (el && el.isConnected) {
        const rect = el.getBoundingClientRect();
        const delta = rect.top - desiredTop;
        if (Math.abs(delta) > 4 || window.scrollY === 0) {
          const nextTop = Math.max(0, window.scrollY + delta);
          window.scrollTo({ top: nextTop, left: 0, behavior: 'instant' });
        }
        return true;
      }
      if (requestedScrollY > 0) {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.min(requestedScrollY, maxY), left: 0, behavior: 'instant' });
        return true;
      }
      return false;
    };

    window.addEventListener('wheel', markUserInteracted, { passive: true, once: true });
    window.addEventListener('touchstart', markUserInteracted, { passive: true, once: true });
    window.addEventListener('pointerdown', markUserInteracted, { passive: true, once: true });

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const aligned = alignToTarget();
      if (!aligned) {
        scrolledRef.current = true;
        return;
      }

      scrolledRef.current = true;

      // Second & third layout verification passes counteract content-visibility/font shifts
      timers.push(
        window.setTimeout(() => {
          alignToTarget();
        }, 90)
      );
      timers.push(
        window.setTimeout(() => {
          alignToTarget();
        }, 230)
      );
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('wheel', markUserInteracted);
      window.removeEventListener('touchstart', markUserInteracted);
      window.removeEventListener('pointerdown', markUserInteracted);
    };
  }, [
    meta,
    isDataComplete,
    isTranslationReady,
    targetAyah,
    requestedScrollY,
    requestedOffset,
    isResumeSession,
  ]);

  useEffect(() => {
    scrolledRef.current = false;
    setOpenMenuAyah(null);
    setTranslationPickerOpen(false);
    setTafseerPickerOpen(false);
    setFontSettingsOpen(false);
    audioRef.current?.pause();
    setPlayingAyah(null);
    setAutoPlayNext(false);
    setAudioFailed(false);
  }, [surahId]);

  useEffect(() => {
    if (openMenuAyah === null && !translationPickerOpen && !tafseerPickerOpen && !fontSettingsOpen) {
      return;
    }
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (openMenuAyah !== null && !target?.closest('[data-ayah-menu-container]')) {
        setOpenMenuAyah(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuAyah(null);
        setTranslationPickerOpen(false);
        setTafseerPickerOpen(false);
        setFontSettingsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuAyah, translationPickerOpen, tafseerPickerOpen, fontSettingsOpen]);

  useEffect(() => {
    if (!fontSettingsOpen && !translationPickerOpen && !tafseerPickerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (fontSettingsOpen) {
      window.requestAnimationFrame(() => {
        const el = fontDialogRef.current;
        if (el) {
          el.scrollTop = 0;
          el.focus({ preventScroll: true });
        }
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [fontSettingsOpen, translationPickerOpen, tafseerPickerOpen]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      revokeRef.current?.();
    };
  }, []);

  if (!meta) {
    return (
      <div>
        <PageHeader backTo="/library/quran" />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">{t('notFound')}</p>
          <Link to="/library/quran" className="noor-btn-primary">
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  const arabicFontSize = Math.min(52, Math.max(18, settings.arabicSize ?? 30));
  const translationFontSize = Math.min(32, Math.max(12, settings.translationSize ?? 16));
  const activeTranslations: QuranTranslationLanguage[] = translationEnabled
    ? [singleResolvedTrans]
    : [];

  const externalUrduByAyah = useMemo(() => {
    const map = new Map<number, { text: string; footnotes?: string }>();
    for (const row of externalUrduData?.ayahs ?? []) {
      map.set(row.ayah, { text: row.text, footnotes: row.footnotes });
    }
    return map;
  }, [externalUrduData]);

  const availableTranslationLanguages = useMemo(() => getAvailableTranslationLanguages(), []);

  const activeTafseerMeta = getTafseerMeta(tafseerCollection);
  const resolvedTafseerLanguage: TafseerLanguage =
    activeTafseerMeta.canonicalTextLanguage === tafseerLanguage
      ? tafseerLanguage
      : activeTafseerMeta.canonicalTextLanguage;

  const handleSelectTafseerLanguage = (nextLang: TafseerLanguage) => {
    setSetting('tafseerLanguage', nextLang);
    if (getTafseerMeta(tafseerCollection).canonicalTextLanguage !== nextLang) {
      setSetting('tafseerCollection', getPreferredTafseerForLanguage(nextLang));
    }
  };

  const {
    data: tafseerData,
    loading: tafseerLoading,
    error: tafseerError,
    retry: retryTafseer,
  } = useSurahTafseer(tafseerCollection, surahId, resolvedTafseerLanguage, tafseerEnabled);

  const bayanAudioTracks = useBayanAudioTracks(
    surahId,
    resolvedTafseerLanguage,
    tafseerEnabled && tafseerCollection === 'bayan-ul-quran'
  );

  const activeUrduMeta = getUrduTranslationMeta(urduEdition);

  interface TranslationDisplayEntry {
    code: QuranTranslationLanguage;
    text: string;
    rtl: boolean;
    isNote: boolean;
    translatorBadge?: string;
    footnotes?: string;
  }

  const getTranslationEntries = (ayah: AyahItem): TranslationDisplayEntry[] => {
    if (!translationEnabled) return [];
    if (singleResolvedTrans === 'ur') {
      const badge =
        lang === 'ur'
          ? activeUrduMeta.translatorUr
          : `${activeUrduMeta.title}${activeUrduMeta.version ? ` v${activeUrduMeta.version}` : ''}`;
      if (urduEdition === 'ur.jalandhry') {
        return ayah.ur
          ? [{ code: 'ur', text: ayah.ur, rtl: true, isNote: false, translatorBadge: badge }]
          : [];
      }
      const matched = externalUrduByAyah.get(ayah.n);
      if (matched?.text) {
        return [
          {
            code: 'ur',
            text: matched.text,
            rtl: true,
            isNote: false,
            translatorBadge: badge,
            footnotes: matched.footnotes,
          },
        ];
      }
      if (externalUrduLoading) {
        return [
          {
            code: 'ur',
            text:
              lang === 'ur'
                ? `${activeUrduMeta.titleUr} لوڈ ہو رہا ہے…`
                : `Loading ${activeUrduMeta.title}…`,
            rtl: lang === 'ur',
            isNote: true,
            translatorBadge: badge,
          },
        ];
      }
      if (externalUrduError) {
        return [
          {
            code: 'ur',
            text:
              lang === 'ur'
                ? `${activeUrduMeta.titleUr} آف لائن دستیاب نہیں — انٹرنیٹ چیک کریں۔`
                : `${activeUrduMeta.title} requires an active connection to load.`,
            rtl: lang === 'ur',
            isNote: true,
            translatorBadge: badge,
          },
        ];
      }
      return [];
    }

    return ayah.en
      ? [{ code: 'en', text: ayah.en, rtl: false, isNote: false, translatorBadge: 'Saheeh International' }]
      : [];
  };

  const getCombinedTranslationsText = (ayah: AyahItem) =>
    getTranslationEntries(ayah)
      .filter((entry) => !entry.isNote && Boolean(entry.text))
      .map((entry) => entry.text)
      .join('\n');

  const playAyah = async (ayahNum: number) => {
    const el = audioRef.current;
    if (!el) return;
    if (playingAyah === ayahNum) {
      el.pause();
      setPlayingAyah(null);
      setAutoPlayNext(false);
      return;
    }
    try {
      revokeRef.current?.();
      const resolved = await resolvePlayableAudioSrc(settings.reciter, surahId, ayahNum);
      revokeRef.current = resolved.revoke;
      el.src = resolved.src;
      await el.play();
      setPlayingAyah(ayahNum);
      setAudioFailed(false);
    } catch {
      setAudioFailed(true);
      showToast(lang === 'ur' ? 'آڈیو کے لیے انٹرنیٹ درکار ہے' : 'Audio needs a connection');
    }
  };

  const saveResumePoint = (ayahNum: number) => {
    const el = document.getElementById(`ayah-${ayahNum}`);
    const viewportOffset =
      el && el.isConnected
        ? Math.max(60, Math.min(500, Math.round(el.getBoundingClientRect().top)))
        : undefined;
    saveQuranManualLastSeen({
      surahId: meta.id,
      surahName: meta.name,
      surahArabic: meta.arabic,
      ayahNum,
      scrollY: Math.max(0, Math.round(window.scrollY)),
      viewportOffset,
    });
    showToast(
      lang === 'ur'
        ? `دستی آخری مطالعہ محفوظ: ${meta.name}، آیت ${ayahNum}`
        : `Manual Last Seen set: ${meta.name}, Ayah ${ayahNum}`
    );
  };

  const copyAyah = async (ayah: AyahItem) => {
    const transTxt = getCombinedTranslationsText(ayah);
    const txt = [ayah.ar, transTxt, `— ${meta.name} ${meta.id}:${ayah.n}`]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      // ignore
    }
    showToast(t('copied'));
  };

  const shareAyah = async (ayah: AyahItem) => {
    const transTxt = getCombinedTranslationsText(ayah);
    const txt = [ayah.ar, transTxt, `— ${meta.name} (${meta.id}:${ayah.n})`]
      .filter(Boolean)
      .join('\n');
    try {
      if (navigator.share) {
        await navigator.share({ title: meta.name, text: txt });
      } else {
        await navigator.clipboard.writeText(txt);
        showToast(t('copied'));
      }
    } catch {
      // ignore
    }
  };

  const handleBookmark = (ayah: AyahItem) => {
    const extUr = externalUrduByAyah.get(ayah.n)?.text;
    openSaveModal({
      canonicalKey: `ayah:${meta.id}:${ayah.n}`,
      kind: 'ayah',
      title: `${meta.name} · ${t('ayah')} ${ayah.n}`,
      titleUr: `${meta.arabic} · آیت ${ayah.n}`,
      subtitle: `${meta.arabic} · Juz ${ayah.juz}`,
      subtitleUr: `پارہ ${ayah.juz} · ${meta.ayahs} آیات`,
      arabicText: ayah.ar,
      urduText: extUr || ayah.ur || undefined,
      englishText: ayah.en || undefined,
      transliteration: ayah.tr || undefined,
      reference: `Surah ${meta.name} (${meta.id}:${ayah.n}) · Juz ${ayah.juz}`,
      href: `/library/quran/${meta.id}?ayah=${ayah.n}`,
    });
  };

  const handleSaveSurah = () => {
    openSaveModal({
      canonicalKey: `surah:${meta.id}`,
      kind: 'surah',
      title: `${meta.id}. ${meta.name} (${meta.arabic})`,
      titleUr: `${meta.id}. ${meta.arabic} (${meta.name})`,
      subtitle: `${meta.meaning} · ${meta.ayahs} ${t('ayahs')} · ${meta.type}`,
      arabicText: ayahs[0]?.ar || meta.arabic,
      urduText:
        ayahs
          .slice(0, 3)
          .map((a) => externalUrduByAyah.get(a.n)?.text || a.ur)
          .filter(Boolean)
          .join(' ') || undefined,
      englishText:
        ayahs
          .slice(0, 3)
          .map((a) => a.en)
          .filter(Boolean)
          .join(' ') || undefined,
      reference: `Surah ${meta.id} · ${meta.ayahs} Ayat · Juz ${meta.juz}`,
      href: `/library/quran/${meta.id}`,
    });
  };

  const handleCreateCardFromAyah = (ayah: AyahItem) => {
    const extUr = externalUrduByAyah.get(ayah.n)?.text?.trim();
    const effectiveUrduText = extUr || ayah.ur || '';
    const effectiveEditionId: UrduTranslationId =
      urduEdition !== 'ur.jalandhry' && extUr ? urduEdition : 'ur.jalandhry';
    const effectiveUrMeta = getUrduTranslationMeta(effectiveEditionId);
    const payload = buildQuranCardPayload({
      surahId: meta.id,
      ayahNumber: ayah.n,
      arabicText: ayah.ar,
      translationUr: effectiveUrduText,
      translationEn: ayah.en || '',
      translationRoman: ayah.tr || undefined,
      translatorUr: effectiveUrMeta.translatorUr,
      translatorEn: 'Saheeh International',
      urduEditionId: effectiveEditionId,
      translationLang: singleResolvedTrans === 'ur' ? 'ur' : 'en',
    });
    persistCardStudioSessionPayload(payload);
    navigate('/features/card-studio', { state: { cardPayload: payload } });
  };

  cardActionsRef.current = {
    playAyah,
    copyAyah,
    shareAyah,
    handleBookmark,
    createCard: handleCreateCardFromAyah,
    saveResumePoint,
  };

  const urduBadge =
    lang === 'ur'
      ? activeUrduMeta.translatorUr
      : `${activeUrduMeta.title}${activeUrduMeta.version ? ` v${activeUrduMeta.version}` : ''}`;
  const loadingTranslationText =
    lang === 'ur' ? `${activeUrduMeta.titleUr} لوڈ ہو رہا ہے…` : `Loading ${activeUrduMeta.title}…`;
  const errorTranslationText =
    lang === 'ur'
      ? `${activeUrduMeta.titleUr} آف لائن دستیاب نہیں — انٹرنیٹ چیک کریں۔`
      : `${activeUrduMeta.title} requires an active connection to load.`;

  const surahLabel = t('surah');
  const ayahLabel = t('ayah');
  const playingLabel = t('playing');
  const listenLabel = t('listen');
  const copyLabel = t('copy');
  const shareLabel = t('share');
  const savedLabel = t('saved');
  const saveLabel = t('save');

  const prevSurah = getSurahMeta(meta.id - 1);
  const nextSurah = getSurahMeta(meta.id + 1);

  return (
    <div>
      <PageHeader
        eyebrow={`${t('surah')} ${meta.id} · ${meta.type === 'Makki' ? t('makki') : t('madani')} · ${t('juz')} ${meta.juz}`}
        title={
          (
            <span className="flex flex-wrap items-baseline gap-2">
              {meta.name}
              <span className="font-arabic text-lg leading-[1.85] text-primary md:text-2xl" dir="rtl">
                {meta.arabic}
              </span>
            </span>
          ) as unknown as string
        }
        subtitle={`${meta.ayahs} ${t('ayahs')} · ${t('meaning')}: ${meta.meaning}`}
        backTo="/library/quran"
        icon="ri-book-open-line"
      />

      <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-panel border border-border bg-card/98 p-2.5 shadow-soft sm:gap-2">
        <button
          type="button"
          onClick={() => setFontSettingsOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={fontSettingsOpen}
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-primary/35 bg-surface px-3 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
        >
          <i className="ri-font-size text-sm text-primary" />
          <span>Size</span>
        </button>

        <div className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5">
          <i className="ri-translate-2 shrink-0 text-sm text-primary" />
          <select
            value={!translationEnabled ? 'off' : transMode}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'off') {
                setSetting('translationEnabled', false);
              } else {
                selectSingleTranslation(val as QuranTranslationMode);
              }
            }}
            className="min-w-0 max-w-full cursor-pointer truncate bg-transparent text-[11px] font-medium text-foreground outline-none"
            aria-label="Translation"
          >
            <option value="auto" className="bg-background">
              {lang === 'ur' ? 'خودکار ترجمہ' : 'Auto translation'}
            </option>
            {availableTranslationLanguages.includes('ur') && (
              <option value="ur" className="bg-background">
                اردو
              </option>
            )}
            {availableTranslationLanguages.includes('en') && (
              <option value="en" className="bg-background">
                English
              </option>
            )}
            <option value="off" className="bg-background">
              {lang === 'ur' ? 'ترجمہ آف' : 'Translation OFF'}
            </option>
          </select>
        </div>

        <div className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5">
          <i className="ri-volume-up-line shrink-0 text-sm text-primary" />
          <span className="truncate text-[11px] font-medium text-foreground">
            {lang === 'ur' ? RECITERS[0]?.nameUr : RECITERS[0]?.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (playingAyah !== null && autoPlayNext) {
              audioRef.current?.pause();
              setPlayingAyah(null);
              setAutoPlayNext(false);
              return;
            }
            setAutoPlayNext(true);
            void playAyah(ayahs[0]?.n ?? 1);
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1.5 text-[11px] font-semibold text-primary hover:bg-primary/20"
        >
          <i className={playingAyah !== null && autoPlayNext ? 'ri-pause-fill' : 'ri-play-fill'} />
          {lang === 'ur' ? 'مکمل تلاوت' : 'Play Surah'}
        </button>

        <button
          type="button"
          onClick={handleSaveSurah}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
            isItemSaved(`surah:${meta.id}`)
              ? 'border-primary/50 bg-primary/12 text-primary'
              : 'border-border bg-surface text-foreground hover:bg-muted'
          }`}
        >
          <i
            className={`${
              isItemSaved(`surah:${meta.id}`) ? 'ri-bookmark-fill text-primary' : 'ri-bookmark-line'
            } text-sm`}
          />
          {isItemSaved(`surah:${meta.id}`)
            ? lang === 'ur'
              ? 'سورت محفوظ ہے'
              : 'Surah Saved'
            : lang === 'ur'
              ? 'سورت محفوظ کریں'
              : 'Save Surah'}
        </button>

        <Link
          to="/library/quran"
          className="ml-auto hidden items-center gap-1 text-[11px] font-semibold text-primary hover:underline sm:flex"
        >
          <i className="ri-list-check-2" />
          {t('surahIndex')}
        </Link>
      </div>



      {ayahs.length === 0 ? (
        <div className="noor-card p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <i
              className={`${status === 'loading' ? 'ri-loader-4-line animate-spin' : 'ri-cloud-off-line'} text-2xl`}
            />
          </span>
          <h2 className="noor-title mt-3 text-base font-bold">
            {status === 'loading'
              ? lang === 'ur'
                ? 'مکمل متن لوڈ ہو رہا ہے…'
                : 'Loading the full text…'
              : lang === 'ur'
                ? 'متن لوڈ نہیں ہو سکا'
                : 'The text could not load'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
            {status === 'loading'
              ? `${meta.name} · ${meta.ayahs} ${t('ayahs')}`
              : lang === 'ur'
                ? 'انٹرنیٹ کنکشن چیک کریں اور دوبارہ کوشش کریں — ایک بار لوڈ ہونے کے بعد سورت آف لائن بھی پڑھی جا سکتی ہے۔'
                : 'Check your connection and try again — once loaded, this surah stays available offline.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={retry} className="noor-btn-primary !text-xs">
              <i className="ri-refresh-line" /> {lang === 'ur' ? 'دوبارہ کوشش' : 'Retry'}
            </button>
            <Link to="/library/quran/1" className="noor-btn-ghost !text-xs">
              {t('surah')} Al-Fatihah
            </Link>
            <Link to="/library/quran" className="noor-btn-ghost !text-xs">
              {t('browseSurah')}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {meta.id !== 1 && meta.id !== 9 && (
            <div className="mb-4 rounded-card border border-primary/25 bg-primary/5 p-4 text-center">
              <p className="font-arabic py-1 text-xl leading-[2.35] text-foreground" dir="rtl">
                <QuranArabicText text="بِسۡمِ اللّٰهِ الرَّحۡمٰنِ الرَّحِيۡمِ" />
              </p>
            </div>
          )}

          {externalUrduError && needsExternalUrdu && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-card border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground">
              <span className="min-w-0 flex-1">
                {lang === 'ur'
                  ? `${activeUrduMeta.titleUr} لوڈ نہیں ہو سکا۔ انٹرنیٹ چیک کریں یا دوبارہ کوشش کریں۔`
                  : `Could not load ${activeUrduMeta.title}. Check connection or tap Retry.`}
              </span>
              <button
                type="button"
                onClick={retryExternalUrdu}
                className="noor-btn-primary shrink-0 !px-3 !py-1.5 !text-[11px]"
              >
                <i className="ri-refresh-line" />
                {lang === 'ur' ? 'دوبارہ کوشش' : 'Retry'}
              </button>
            </div>
          )}

          {tafseerEnabled && (
            <TafseerSurahHeader
              surahId={meta.id}
              lang={lang}
              tafseerCollection={tafseerCollection}
              tafseerLanguage={resolvedTafseerLanguage}
              tafseerData={tafseerData}
              loading={tafseerLoading}
              error={tafseerError}
              bayanTracks={bayanAudioTracks}
              onChangeTafseerLang={handleSelectTafseerLanguage}
              onOpenTafseerModal={() => setTafseerPickerOpen(true)}
              onRetry={retryTafseer}
            />
          )}

          <div className="space-y-3.5">
            {renderedAyahs.map((ayah) => (
              <SurahAyahCard
                key={ayah.n}
                ayah={ayah}
                surahId={meta.id}
                lang={lang}
                surahLabel={surahLabel}
                ayahLabel={ayahLabel}
                playingLabel={playingLabel}
                listenLabel={listenLabel}
                copyLabel={copyLabel}
                shareLabel={shareLabel}
                savedLabel={savedLabel}
                saveLabel={saveLabel}
                translationEnabled={translationEnabled}
                singleResolvedTrans={singleResolvedTrans}
                urduEdition={urduEdition}
                urduBadge={urduBadge}
                externalUrduEntry={externalUrduByAyah.get(ayah.n)}
                externalUrduLoading={externalUrduLoading}
                externalUrduError={Boolean(externalUrduError)}
                loadingTranslationText={loadingTranslationText}
                errorTranslationText={errorTranslationText}
                tafseerEnabled={tafseerEnabled}
                tafseerCollection={tafseerCollection}
                tafseerData={tafseerData}
                arabicFontSize={arabicFontSize}
                translationFontSize={translationFontSize}
                isSaved={isItemSaved(`ayah:${meta.id}:${ayah.n}`)}
                isPlaying={playingAyah === ayah.n}
                isMenuOpen={openMenuAyah === ayah.n}
                isHighlighted={ayah.n === targetAyah}
                isManualPinned={
                  lastSeenInfo.isManual &&
                  lastSeenInfo.manual?.surahId === meta.id &&
                  lastSeenInfo.manual?.ayahNum === ayah.n
                }
                onToggleMenu={handleToggleMenuCard}
                onPlayAyah={handlePlayAyahCard}
                onCopyAyah={handleCopyAyahCard}
                onShareAyah={handleShareAyahCard}
                onBookmarkAyah={handleBookmarkCard}
                onCreateCard={handleCreateCard}
                onSaveResumePoint={handleSaveResumeCard}
                onOpenTranslationPicker={handleOpenTransPickerCard}
                onOpenTafseerPicker={handleOpenTafseerPickerCard}
              />
            ))}
          </div>

          {audioFailed && (
            <p className="mt-3 rounded-xl border border-accent/40 bg-accent/10 p-2.5 text-[11px] text-foreground">
              {lang === 'ur'
                ? 'آڈیو لوڈ نہیں ہو سکی — متن پھر بھی مکمل دستیاب ہے۔'
                : 'Audio could not load — the full text is still available.'}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            {prevSurah ? (
              <Link to={`/library/quran/${prevSurah.id}`} replace className="noor-btn-ghost min-w-0 max-w-full !px-3 !py-2 !text-xs">
                <i className="ri-arrow-left-line shrink-0 rtl:rotate-180" />
                <span className="truncate">{prevSurah.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {nextSurah && (
              <Link to={`/library/quran/${nextSurah.id}`} replace className="noor-btn-ghost min-w-0 max-w-full !px-3 !py-2 !text-xs">
                <span className="truncate">{nextSurah.name}</span>
                <i className="ri-arrow-right-line shrink-0 rtl:rotate-180" />
              </Link>
            )}
          </div>
        </>
      )}

      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          if (!autoPlayNext || playingAyah === null) {
            setPlayingAyah(null);
            return;
          }
          const next = ayahs.find((a) => a.n === playingAyah + 1);
          if (next) void playAyah(next.n);
          else {
            setPlayingAyah(null);
            setAutoPlayNext(false);
          }
        }}
        onError={() => setAudioFailed(true)}
      >
        <track kind="captions" />
      </audio>

      <QuranTranslationModal
        open={translationPickerOpen}
        lang={lang}
        closeLabel={t('close')}
        translationEnabled={translationEnabled}
        transMode={transMode}
        selectedLanguage={singleResolvedTrans}
        availableLanguages={availableTranslationLanguages}
        urduEdition={urduEdition}
        onClose={() => setTranslationPickerOpen(false)}
        onToggleTranslationEnabled={(next) => setSetting('translationEnabled', next)}
        onSelectLanguage={(mode) => selectSingleTranslation(mode)}
        onSelectUrduEdition={(edition) => {
          setSetting('urduTranslationEdition', edition);
          setSetting('quranTranslation', 'ur');
          setSetting('translationEnabled', true);
        }}
        onSelectEnglishEdition={() => {
          setSetting('quranTranslation', 'en');
          setSetting('translationEnabled', true);
        }}
        onShowToast={showToast}
      />

      <QuranTafseerModal
        open={tafseerPickerOpen}
        lang={lang}
        closeLabel={t('close')}
        tafseerEnabled={tafseerEnabled}
        tafseerCollection={tafseerCollection}
        tafseerLanguage={resolvedTafseerLanguage}
        onClose={() => setTafseerPickerOpen(false)}
        onToggleTafseerEnabled={(next) => setSetting('tafseerEnabled', next)}
        onSelectCollection={(collection) => {
          setSetting('tafseerCollection', collection);
          setSetting('tafseerEnabled', true);
          const nextMeta = getTafseerMeta(collection);
          setSetting('tafseerLanguage', nextMeta.canonicalTextLanguage);
        }}
        onSelectLanguage={handleSelectTafseerLanguage}
        onShowToast={showToast}
      />

      {fontSettingsOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
            onClick={() => setFontSettingsOpen(false)}
            role="presentation"
          >
            <div
              ref={fontDialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Font Settings"
              className="max-h-full w-full max-w-lg animate-pop overflow-y-auto overscroll-contain rounded-card border border-border bg-card p-3.5 shadow-lift outline-none sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <i className="ri-font-size text-lg" />
                  </span>
                  <div>
                    <h2 className="noor-title text-base font-bold text-foreground">
                      Font Settings
                    </h2>
                    <p className="text-[11px] text-muted-foreground">
                      {lang === 'ur'
                        ? 'تمام سورتوں اور آیات کے لیے یکساں ترتیبات'
                        : 'Applies globally across all 114 Surahs and Ayahs'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFontSettingsOpen(false)}
                  aria-label={t('close')}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              {/* A. Live Arabic & Translation Preview Box */}
              <div className="mb-3 rounded-card border border-primary/25 bg-surface p-3 sm:p-4">
                <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                  <span>Arabic Font Preview</span>
                  <span>{arabicFontSize}px · Noor-e-Huda</span>
                </div>
                <p
                  className="font-arabic py-1 text-center leading-[2.2] text-foreground"
                  style={{ fontSize: `${arabicFontSize}px` }}
                  dir="rtl"
                >
                  <QuranArabicText text="بِسۡمِ اللّٰهِ الرَّحۡمٰنِ الرَّحِيۡمِ" />
                </p>

                {activeTranslations.length > 0 ? (
                  <>
                    <div className="ornament-divider my-2" />
                    <div className="space-y-1.5">
                      {TRANSLATION_OPTIONS.filter((opt) => activeTranslations.includes(opt.id)).map(
                        (opt) => (
                          <div key={opt.id} dir={opt.rtl ? 'rtl' : 'ltr'}>
                            {activeTranslations.length > 1 && (
                              <span className="mb-0.5 inline-block rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                                {opt.badge}
                              </span>
                            )}
                            <p
                              className={`text-muted-foreground ${
                                opt.id === 'ur' ? 'font-urdu urdu-line' : 'leading-relaxed'
                              }`}
                              style={{ fontSize: `${translationFontSize}px` }}
                            >
                              {opt.sample}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </>
                ) : (
                  <p className="mt-2 border-t border-border/60 pt-2 text-center text-[11px] italic text-muted-foreground">
                    Arabic-only Mushaf view (all translations hidden)
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {/* B. Arabic Font Size Control */}
                <div className="rounded-xl border border-border bg-surface/70 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                      htmlFor="quran-arabic-size-slider"
                      className="text-xs font-bold text-foreground"
                    >
                      Arabic Font Size
                    </label>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                      {arabicFontSize}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSetting('arabicSize', Math.max(18, arabicFontSize - 2))
                      }
                      aria-label="Decrease Arabic Font Size"
                      className="flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      A-
                    </button>
                    <input
                      id="quran-arabic-size-slider"
                      type="range"
                      min={18}
                      max={52}
                      step={1}
                      value={arabicFontSize}
                      onChange={(e) => setSetting('arabicSize', Number(e.target.value))}
                      className="w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSetting('arabicSize', Math.min(52, arabicFontSize + 2))
                      }
                      aria-label="Increase Arabic Font Size"
                      className="flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* C. Translation and Tafseer Font Size Control */}
                <div className="rounded-xl border border-border bg-surface/70 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                      htmlFor="quran-translation-size-slider"
                      className="text-xs font-bold text-foreground"
                    >
                      Translation And Tafseer Font Size
                    </label>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                      {translationFontSize}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSetting('translationSize', Math.max(12, translationFontSize - 1))
                      }
                      aria-label="Decrease Translation And Tafseer Font Size"
                      className="flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      A-
                    </button>
                    <input
                      id="quran-translation-size-slider"
                      type="range"
                      min={12}
                      max={32}
                      step={1}
                      value={translationFontSize}
                      onChange={(e) => setSetting('translationSize', Number(e.target.value))}
                      className="w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSetting('translationSize', Math.min(32, translationFontSize + 1))
                      }
                      aria-label="Increase Translation And Tafseer Font Size"
                      className="flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* D. Translation Language Settings (Strict Single-Language Selection) */}
                <div className="rounded-xl border border-border bg-surface/70 p-3">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        {lang === 'ur' ? 'قرآن ترجمہ کی زبان' : 'Translation Display Settings'}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">
                        {lang === 'ur'
                          ? 'صرف منتخب کردہ زبان کا ترجمہ دکھایا جائے گا'
                          : 'Choose one verified translation language below each Ayah'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectSingleTranslation('auto')}
                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                          translationEnabled && transMode === 'auto'
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
                        }`}
                      >
                        Auto ({autoResolvedTrans.toUpperCase()})
                      </button>
                      <button
                        type="button"
                        onClick={() => setSetting('translationEnabled', false)}
                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                          !translationEnabled
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
                        }`}
                      >
                        OFF
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5" role="radiogroup" aria-label="Translation language">
                    {TRANSLATION_OPTIONS.filter((opt) =>
                      availableTranslationLanguages.includes(opt.id)
                    ).map((opt) => {
                      const selected = translationEnabled && singleResolvedTrans === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => selectSingleTranslation(opt.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-colors rtl:text-right ${
                            selected
                              ? 'border-primary bg-primary/10 text-foreground'
                              : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/40'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold">{opt.title}</p>
                            <p className="text-[10px] text-muted-foreground">{opt.subtitle}</p>
                          </div>
                          <i
                            className={`${
                              selected
                                ? 'ri-checkbox-circle-fill text-primary'
                                : 'ri-checkbox-blank-circle-line text-muted-foreground'
                            } shrink-0 text-lg`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* E. Bottom Actions: Set Default */}
              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/80 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    resetQuranFontSettings();
                    showToast(
                      lang === 'ur'
                        ? 'فونٹ اور ترجمہ کی ترتیبات ڈیفالٹ پر بحال ہو گئیں'
                        : 'Quran font and translation settings restored to default'
                    );
                  }}
                  className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs font-semibold"
                >
                  <i className="ri-restart-line" />
                  <span>Set Default</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFontSettingsOpen(false)}
                  className="noor-btn-primary !px-4 !py-2 !text-xs"
                >
                  {lang === 'ur' ? 'مکمل' : 'Done'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
