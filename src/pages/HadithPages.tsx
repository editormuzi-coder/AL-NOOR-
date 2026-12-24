import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { buildHadithCardPayload } from '@/src/lib/cardStudioLibraryHelpers';
import { persistCardStudioSessionPayload } from '@/src/lib/cardStudioTypes';
import { isPureArabicText, MixedArabicText } from '@/src/components/ArabicText';
import { LastSeenBanner } from '@/src/components/LastSeenBanner';
import { HadithBookCover, PageHeader } from '@/src/components/Layout';
import { useApp, type HadithTranslationLanguage } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import type {
  HadithChapter,
  HadithCollection,
  HadithGradeCategory,
  HadithItem,
} from '@/src/data/coreMeta';
import { HADITH_COLLECTIONS, HADITH_ITEMS } from '@/src/data/hadithMeta';
import {
  classifyGradeCategory,
  getHadithGradeBadgeClasses,
  getHadithTextColorClasses,
  isWeakChainOnlyGrade,
  matchesHadithGradeFilter,
  matchesHadithQuery,
  useHadithBookData,
  useHadithChapterData,
} from '@/src/lib/hadithData';
import {
  getActiveHadithBookLastSeen,
  getActiveHadithOverallLastSeen,
  READING_PROGRESS_EVENT,
  saveHadithManualLastSeen,
  type ActiveLastSeenResult,
  type HadithLastSeenEntry,
} from '@/src/lib/readingProgress';

const PAGE_SIZE = 30;

const getBook = (bookId: string): HadithCollection | undefined =>
  HADITH_COLLECTIONS.find((b) => b.id === bookId);

const getHadith = (hadithId: string): HadithItem | undefined =>
  HADITH_ITEMS.find((h) => h.id === hadithId);



function formatChapterRangeLabel(ch: {
  firstHadith?: number;
  lastHadith?: number;
  hadithCount?: number;
  hadithIds?: string[];
}): string {
  const count = ch.hadithCount ?? ch.hadithIds?.length ?? 0;
  if (ch.firstHadith === undefined || ch.lastHadith === undefined || count <= 0) {
    return '';
  }
  if (ch.firstHadith === ch.lastHadith) {
    return `Hadith No. #${ch.firstHadith}`;
  }
  return `Hadith No. #${ch.firstHadith} – #${ch.lastHadith}`;
}

const GRADE_FILTER_OPTIONS: Array<{
  id: 'all' | HadithGradeCategory;
  en: string;
  ur: string;
}> = [
  { id: 'all', en: 'All Grades', ur: 'تمام درجات' },
  { id: 'sahih', en: 'Sahih', ur: 'صحیح' },
  { id: 'hasan', en: 'Hasan', ur: 'حسن' },
  { id: 'daif', en: "Da'if", ur: 'ضعیف' },
  { id: 'other', en: 'Other / Ungraded', ur: 'بلا الگ درجہ / دیگر' },
];

function HadithLanguageSelector({
  value,
  onChange,
  uiLang,
  compact = false,
}: {
  value: HadithTranslationLanguage;
  onChange: (lang: HadithTranslationLanguage) => void;
  uiLang: string;
  compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={uiLang === 'ur' ? 'حدیث کے ترجمے کی زبان' : 'Hadith translation language'}
      className={`flex flex-wrap items-center justify-between gap-2 ${
        compact ? '' : 'noor-card mb-4 px-3.5 py-2.5'
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
          <i className="ri-translate-2 text-sm" />
        </span>
        <span>{uiLang === 'ur' ? 'ترجمے کی زبان' : 'Translation Language'}</span>
      </div>

      <div className="inline-flex shrink-0 items-center rounded-xl border border-border bg-surface p-0.5">
        {([
          { id: 'ur' as const, label: 'اردو' },
          { id: 'en' as const, label: 'English' },
        ]).map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'noor-btn-selected shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HadithCollectionsPage() {
  const { t, lang, settings, setSetting, showToast } = useApp();
  const hadithLang: HadithTranslationLanguage =
    settings.hadithTranslationLanguage === 'en' ? 'en' : 'ur';
  const [overallInfo, setOverallInfo] = useState<ActiveLastSeenResult<HadithLastSeenEntry>>(() =>
    getActiveHadithOverallLastSeen()
  );

  useEffect(() => {
    const syncLastSeen = () => setOverallInfo(getActiveHadithOverallLastSeen());
    syncLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncLastSeen);
    window.addEventListener('storage', syncLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncLastSeen);
      window.removeEventListener('storage', syncLastSeen);
    };
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Hadith"
        title={t('hadithTitle')}
        subtitle={t('hadithSub')}
        backTo="/library"
        icon="ri-quill-pen-line"
      />

      <HadithLanguageSelector
        value={hadithLang}
        onChange={(next) => setSetting('hadithTranslationLanguage', next)}
        uiLang={lang}
      />

      {overallInfo.active && (
        <LastSeenBanner
          className="mb-4"
          lang={lang}
          icon="ri-history-line"
          label={lang === 'ur' ? 'حالیہ آخری مطالعہ' : 'Recent Last Seen'}
          mode={overallInfo.mode}
          title={`${lang === 'ur' ? overallInfo.active.bookNameUr : overallInfo.active.bookName} – ${t('hadith')} #${overallInfo.active.hadithNumber}`}
          subtitle={overallInfo.active.chapterName}
          to={`/library/hadith/${overallInfo.active.bookId}/${overallInfo.active.chapterId}?page=${
            overallInfo.active.page ?? 1
          }&resume=1${
            overallInfo.active.scrollY !== undefined ? `&scroll=${overallInfo.active.scrollY}` : ''
          }${
            overallInfo.active.viewportOffset !== undefined
              ? `&offset=${overallInfo.active.viewportOffset}`
              : ''
          }#hadith-${encodeURIComponent(overallInfo.active.hadithNumber)}`}
          resumeLabel={lang === 'ur' ? 'جاری رکھیں' : 'Resume'}
        />
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {HADITH_COLLECTIONS.map((book) => (
          <Link
            key={book.id}
            to={`/library/hadith/${book.id}`}
            className="group relative flex min-w-0 flex-col rounded-card border border-border bg-card p-2.5 transition-all hover:border-primary/60 hover:shadow-lift sm:p-3"
          >
            <HadithBookCover
              title={book.name}
              arabic={book.arabic}
              urdu={book.urdu}
              tone={book.accent}
              compact
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function HadithBookPage() {
  const { bookId = '' } = useParams();
  const book = getBook(bookId);
  const { t, lang, settings, setSetting, showToast } = useApp();
  const hadithLang: HadithTranslationLanguage =
    settings.hadithTranslationLanguage === 'en' ? 'en' : 'ur';
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const bookData = useHadithBookData(bookId, book);
  const isComplete = bookData.isComplete;
  const chaptersList: HadithChapter[] = bookData.chapters;
  const [bookLastSeenInfo, setBookLastSeenInfo] = useState<
    ActiveLastSeenResult<HadithLastSeenEntry>
  >(() => getActiveHadithBookLastSeen(bookId));

  useEffect(() => {
    setQuery('');
    const syncBookLastSeen = () => setBookLastSeenInfo(getActiveHadithBookLastSeen(bookId));
    syncBookLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncBookLastSeen);
    window.addEventListener('storage', syncBookLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncBookLastSeen);
      window.removeEventListener('storage', syncBookLastSeen);
    };
  }, [bookId]);

  const numericJumpTarget = useMemo(() => {
    const cleaned = deferredQuery.trim().replace(/^#/, '');
    if (!/^\d+$/.test(cleaned)) return null;
    const targetNum = Number(cleaned);
    if (!Number.isFinite(targetNum) || targetNum <= 0) return null;
    const matchingChapters = chaptersList.filter(
      (ch) =>
        (ch.firstHadith !== undefined &&
          ch.lastHadith !== undefined &&
          targetNum >= ch.firstHadith &&
          targetNum <= ch.lastHadith) ||
        (ch.extraNumbers?.includes(targetNum) ?? false)
    );
    return { targetNum, matchingChapters };
  }, [deferredQuery, chaptersList]);

  const filteredChapters = useMemo(() => {
    const trimmed = deferredQuery.trim();
    if (!trimmed) return chaptersList;
    const q = trimmed.toLowerCase();
    const cleanedNum = q.replace(/^#/, '');
    const isNum = /^\d+$/.test(cleanedNum);
    const numVal = isNum ? Number(cleanedNum) : -1;

    return chaptersList.filter((ch) => {
      if (ch.name.toLowerCase().includes(q)) return true;
      if (ch.bookNumber !== undefined && String(ch.bookNumber) === cleanedNum) return true;
      if (
        isNum &&
        ((ch.firstHadith !== undefined &&
          ch.lastHadith !== undefined &&
          numVal >= ch.firstHadith &&
          numVal <= ch.lastHadith) ||
          (ch.extraNumbers?.includes(numVal) ?? false))
      ) {
        return true;
      }
      return false;
    });
  }, [chaptersList, deferredQuery]);

  if (!book) {
    return (
      <div>
        <PageHeader backTo="/library/hadith" />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">{t('notFound')}</p>
          <Link to="/library/hadith" className="noor-btn-primary">
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={book.author}
        title={book.name}
        subtitle={`${
          bookData.meta ? bookData.meta.totalHadiths.toLocaleString('en-US') : book.total
        } ${t('hadith')}`}
        backTo="/library/hadith"
      />

      <div className="grid gap-5 md:grid-cols-[190px_1fr]">
        <div className="mx-auto w-44 md:mx-0 md:w-full">
          <HadithBookCover
            title={book.name}
            arabic={book.arabic}
            urdu={book.urdu}
            tone={book.accent}
          />
          {isComplete && bookData.meta && (
            <div className="mt-3 space-y-1.5 rounded-card border border-border bg-card p-3 text-xs text-muted-foreground">
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'ur' ? 'کل احادیث' : 'Total Hadiths'}</span>
                <strong className="text-foreground">
                  {bookData.meta.totalHadiths.toLocaleString()}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'ur' ? 'کل ابواب' : 'Chapters'}</span>
                <strong className="text-foreground">{bookData.meta.totalBooks}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <div className="noor-card mb-3.5 space-y-2.5 p-2.5">
            <HadithLanguageSelector
              value={hadithLang}
              onChange={(next) => setSetting('hadithTranslationLanguage', next)}
              uiLang={lang}
              compact
            />
            <div className="flex items-center gap-2 border-t border-border/60 pt-2.5">
              <div className="relative min-w-0 flex-1">
                <i className="ri-search-line pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base leading-none text-muted-foreground rtl:left-auto rtl:right-3.5" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    lang === 'ur'
                      ? 'انگریزی باب یا حدیث نمبر تلاش کریں...'
                      : 'Search chapter name or enter Hadith #...'
                  }
                  className="noor-input pl-10 pr-9 rtl:pl-9 rtl:pr-10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={lang === 'ur' ? 'تلاش صاف کریں' : 'Clear search'}
                    className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground rtl:left-2.5 rtl:right-auto"
                  >
                    <i className="ri-close-line text-sm leading-none" />
                  </button>
                )}
              </div>
            </div>

            {numericJumpTarget && numericJumpTarget.matchingChapters.length > 0 && (
              <div className="mt-2.5 space-y-1.5 border-t border-border/60 pt-2.5">
                {numericJumpTarget.matchingChapters.map((ch) => (
                  <Link
                    key={`jump-${ch.id}`}
                    to={`/library/hadith/${book.id}/${ch.id}#hadith-${numericJumpTarget.targetNum}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate" dir="ltr">
                      <i className="ri-arrow-right-circle-line shrink-0 text-sm" />
                      <span className="truncate">
                        Open Hadith #{numericJumpTarget.targetNum} — {ch.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-[11px]">#{ch.bookNumber}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {bookLastSeenInfo.active && (
            <LastSeenBanner
              className="mb-3.5"
              lang={lang}
              icon="ri-book-marked-line"
              label={lang === 'ur' ? `${book.urdu} میں آخری مطالعہ` : `Last Seen · ${book.name}`}
              mode={bookLastSeenInfo.mode}
              title={`${t('hadith')} #${bookLastSeenInfo.active.hadithNumber}`}
              subtitle={bookLastSeenInfo.active.chapterName}
              to={`/library/hadith/${book.id}/${bookLastSeenInfo.active.chapterId}?page=${
                bookLastSeenInfo.active.page ?? 1
              }&resume=1${
                bookLastSeenInfo.active.scrollY !== undefined
                  ? `&scroll=${bookLastSeenInfo.active.scrollY}`
                  : ''
              }${
                bookLastSeenInfo.active.viewportOffset !== undefined
                  ? `&offset=${bookLastSeenInfo.active.viewportOffset}`
                  : ''
              }#hadith-${encodeURIComponent(bookLastSeenInfo.active.hadithNumber)}`}
              resumeLabel={lang === 'ur' ? 'جاری رکھیں' : 'Resume'}
            />
          )}

          <div className="space-y-3">
            {bookData.loadingMeta && chaptersList.length === 0 && (
              <div className="noor-card p-6 text-center text-xs text-muted-foreground">
                <i className="ri-loader-4-line mr-1.5 inline-block animate-spin text-primary" />
                {lang === 'ur' ? 'ابواب لوڈ ہو رہے ہیں...' : 'Loading chapters...'}
              </div>
            )}

            {!bookData.loadingMeta && filteredChapters.length === 0 && (
              <div className="noor-card p-6 text-center text-sm text-muted-foreground">
                {query.trim()
                  ? lang === 'ur'
                    ? `کوئی باب نہیں ملا — “${query}”`
                    : `No chapters match “${query}”`
                  : lang === 'ur'
                    ? 'کوئی باب دستیاب نہیں۔'
                    : 'No chapters available.'}
              </div>
            )}

            {filteredChapters.map((ch, idx) => {
              const displayNum = ch.bookNumber !== undefined ? ch.bookNumber : idx + 1;
              const rangeLabel = formatChapterRangeLabel(ch);

              return (
                <Link
                  key={ch.id}
                  to={`/library/hadith/${book.id}/${ch.id}`}
                  dir="ltr"
                  className="hadith-card-optimize group flex min-h-[84px] min-w-0 items-center gap-3.5 rounded-card border border-border bg-card p-4 transition-colors hover:border-primary/60 hover:bg-muted/40 sm:min-h-[92px] sm:gap-4 sm:p-4.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-xs font-bold text-primary sm:h-11 sm:w-11 sm:text-sm">
                    {displayNum}
                  </span>

                  <span className="min-w-0 flex-1 space-y-1.5 text-left">
                    <span className="block break-words text-[15px] font-semibold leading-snug text-foreground sm:text-base">
                      {ch.name}
                    </span>
                    {rangeLabel && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary/90">
                        <i className="ri-hashtag text-xs opacity-80" />
                        <span>{rangeLabel}</span>
                      </span>
                    )}
                  </span>

                  <i className="ri-arrow-right-s-line shrink-0 text-xl text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface HadithCardProps {
  hadith: HadithItem;
  bookName: string;
  chapterName: string;
  collectionEdition?: string;
  lang: string;
  arabicSize: number;
  urduSize: number;
  translationSize: number;
  saved: boolean;
  menuOpen: boolean;
  explanationOpen: boolean;
  translationLang: HadithTranslationLanguage;
  arabicEnabled: boolean;
  isManualPinned: boolean;
  hadithLabel: string;
  statusLabel: string;
  explanationLabel: string;
  onToggleMenu: (id: string) => void;
  onSelectTranslationLang: (nextLang: HadithTranslationLanguage) => void;
  onToggleArabic: () => void;
  onSetManualLastSeen: (h: HadithItem) => void;
  onCopy: (h: HadithItem, trLang: HadithTranslationLanguage) => void;
  onShare: (h: HadithItem, trLang: HadithTranslationLanguage) => void;
  onBookmark: (h: HadithItem) => void;
  onCreateCard: (h: HadithItem, trLang: HadithTranslationLanguage) => void;
  onToggleExplanation: (id: string) => void;
}

const HadithCard = React.memo(function HadithCard({
  hadith: h,
  bookName,
  chapterName,
  collectionEdition,
  lang,
  arabicSize,
  urduSize,
  translationSize,
  saved,
  menuOpen,
  explanationOpen,
  translationLang,
  arabicEnabled,
  isManualPinned,
  hadithLabel,
  statusLabel,
  explanationLabel,
  onToggleMenu,
  onSelectTranslationLang,
  onToggleArabic,
  onSetManualLastSeen,
  onCopy,
  onShare,
  onBookmark,
  onCreateCard,
  onToggleExplanation,
}: HadithCardProps) {
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        onToggleMenu(h.id);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleMenu(h.id);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, h.id, onToggleMenu]);

  const hasUrdu = Boolean(h.ur && h.ur.trim().length > 0);
  const hasEnglish = Boolean(h.en && h.en.trim().length > 0);

  const hasScholarlyDetails = Boolean(
    h.grades &&
      (h.grades.length > 1 || (h.grades.length === 1 && h.grades[0].grade !== h.grade))
  );

  const primaryNumberLabel =
    h.internationalNumber !== undefined && String(h.internationalNumber) !== String(h.number)
      ? String(h.internationalNumber)
      : String(h.number);

  const sourceLine = h.edition || collectionEdition || h.source || '';

  const weakChainOnly = isWeakChainOnlyGrade(h.grade);
  const trimmedGrade = h.grade?.trim() || '';
  const gradeTextClass = getHadithTextColorClasses(trimmedGrade, h.gradeCategory);

  return (
    <article
      id={`hadith-${primaryNumberLabel}`}
      className="noor-card hadith-card-optimize scroll-mt-24 p-3.5 sm:p-4 md:p-5"
    >
      {/* Card Header: Hadith Number, Grade Badge & Quick Actions + Three-dot Menu */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
            {hadithLabel} #{primaryNumberLabel}
          </span>
          {h.bookHadithNumber !== undefined && h.bookHadithNumber !== h.number && (
            <span className="noor-pill">
              Book #{h.bookHadithNumber}
            </span>
          )}
          <span
            className={`max-w-full rounded-full px-2.5 py-0.5 text-[10px] font-semibold leading-snug ${getHadithGradeBadgeClasses(
              trimmedGrade,
              h.gradeCategory
            )}`}
          >
            {trimmedGrade || (lang === 'ur' ? 'درجہ دستیاب نہیں' : 'Ungraded')}
          </span>
          {weakChainOnly && (
            <span
              title={
                lang === 'ur'
                  ? 'راویوں کی سند میں ضعف ہے؛ متن کا موضوع ہونا ضروری نہیں۔'
                  : 'Weakness is in the narration chain (Isnad); does not itself mean fabricated.'
              }
              className="rounded-full border border-orange-600/35 bg-orange-600/10 px-2 py-0.5 text-[10px] font-medium text-orange-800 dark:border-orange-400/35 dark:bg-orange-500/15 dark:text-orange-300"
            >
              {lang === 'ur' ? 'صرف سند ضعیف ہے' : 'Weak chain only'}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onCopy(h, translationLang)}
            aria-label={lang === 'ur' ? 'حدیث کاپی کریں' : 'Copy Hadith'}
            title={lang === 'ur' ? 'حدیث کاپی کریں' : 'Copy Hadith'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface/70 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-muted hover:text-primary"
          >
            <i className="ri-file-copy-line text-base leading-none" />
          </button>

          <button
            type="button"
            onClick={() => onBookmark(h)}
            aria-label={saved ? (lang === 'ur' ? 'بُک مارک ختم کریں' : 'Remove Bookmark') : (lang === 'ur' ? 'حدیث بُک مارک کریں' : 'Bookmark Hadith')}
            title={saved ? (lang === 'ur' ? 'بُک مارک ختم کریں' : 'Remove Bookmark') : (lang === 'ur' ? 'حدیث بُک مارک کریں' : 'Bookmark Hadith')}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
              saved
                ? 'border-primary/40 bg-primary/15 text-primary'
                : 'border-border bg-surface/70 text-muted-foreground hover:border-primary/40 hover:bg-muted hover:text-primary'
            }`}
          >
            <i className={`${saved ? 'ri-bookmark-fill' : 'ri-bookmark-line'} text-base leading-none`} />
          </button>

          <div ref={menuContainerRef} className="relative">
            <button
              type="button"
              onClick={() => onToggleMenu(h.id)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label={lang === 'ur' ? 'مزید اختیارات' : 'More Hadith options'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface/70 text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <i className="ri-more-2-fill text-lg leading-none" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="animate-pop absolute right-0 top-[calc(100%+6px)] z-30 w-60 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card p-1.5 shadow-lift rtl:left-0 rtl:right-auto"
              >
                <div className="rounded-xl px-2.5 py-2">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                    <i className="ri-translate-2 text-primary" />
                    <span>
                      {lang === 'ur' ? 'ترجمے کی زبان' : 'Translation Language'}
                    </span>
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      { id: 'ur', label: 'اردو' },
                      { id: 'en', label: 'English' },
                    ] as const).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={translationLang === opt.id}
                        onClick={() => onSelectTranslationLang(opt.id)}
                        className={`cursor-pointer rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                          translationLang === opt.id
                            ? 'noor-btn-selected'
                            : 'border-border bg-surface text-foreground hover:bg-muted'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="my-1 h-px bg-border/70" />

                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={arabicEnabled}
                  onClick={onToggleArabic}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted rtl:text-right"
                >
                  <span className="flex items-center gap-2.5">
                    <i
                      className={`${
                        arabicEnabled ? 'ri-eye-line text-primary' : 'ri-eye-off-line text-muted-foreground'
                      } text-base`}
                    />
                    <span>{lang === 'ur' ? 'عربی متن' : 'Arabic Text'}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      arabicEnabled
                        ? 'bg-primary/15 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {arabicEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                <div className="my-1 h-px bg-border/70" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onSetManualLastSeen(h)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors hover:bg-muted rtl:text-right ${
                    isManualPinned ? 'bg-primary/10 text-primary' : 'text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <i className="ri-pushpin-2-line text-base text-primary" />
                    <span>{lang === 'ur' ? 'آخری مطالعہ سیٹ کریں' : 'Set as Last Seen'}</span>
                  </span>
                  {isManualPinned && <i className="ri-check-line text-base text-primary" />}
                </button>

                <div className="my-1 h-px bg-border/70" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onCopy(h, translationLang)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted rtl:text-right"
                >
                  <i className="ri-file-copy-line text-base text-primary" />
                  <span>{lang === 'ur' ? 'حدیث کاپی کریں' : 'Copy Hadith'}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onShare(h, translationLang)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted rtl:text-right"
                >
                  <i className="ri-share-forward-line text-base text-primary" />
                  <span>{lang === 'ur' ? 'حدیث شیئر کریں' : 'Share Hadith'}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onBookmark(h)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted rtl:text-right"
                >
                  <i
                    className={`${
                      saved ? 'ri-bookmark-fill text-primary' : 'ri-bookmark-line text-primary'
                    } text-base`}
                  />
                  <span>
                    {saved
                      ? lang === 'ur'
                        ? 'مجموعہ میں محفوظ (تبدیل کریں)'
                        : 'Saved in Collection'
                      : lang === 'ur'
                        ? 'مجموعہ میں محفوظ کریں'
                        : 'Save to Collection'}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onCreateCard(h, translationLang)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted rtl:text-right"
                >
                  <i className="ri-gallery-line text-base text-primary" />
                  <span>{lang === 'ur' ? 'کارڈ بنائیں' : 'Create Card'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Original Arabic Matn (globally controlled by Hadith Library Arabic ON/OFF toggle) */}
      {arabicEnabled && (
        <>
          <p
            className={`font-arabic text-right leading-[2.35] ${gradeTextClass}`}
            style={{ fontSize: `${Math.max(20, arabicSize - 4)}px` }}
            dir="rtl"
          >
            {h.ar}
          </p>

          <div className="ornament-divider my-3" />
        </>
      )}

      {/* Selected Hadith Translation (Urdu OR English — never simultaneous) */}
      {translationLang === 'ur' ? (
        <div>
          {hasUrdu ? (
            <p
              className={`font-urdu urdu-line text-right ${gradeTextClass}`}
              style={{ fontSize: `${urduSize}px` }}
              dir="rtl"
            >
              {h.ur}
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="italic text-muted-foreground/85">
                {lang === 'ur'
                  ? 'اس حدیث کا مصدقہ اردو ترجمہ دستیاب نہیں ہے۔'
                  : 'Verified Urdu translation is unavailable for this narration.'}
              </p>
              {hasEnglish && (
                <button
                  type="button"
                  onClick={() => onSelectTranslationLang('en')}
                  className="cursor-pointer rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/15"
                >
                  {lang === 'ur' ? 'انگریزی ترجمہ دیکھیں' : 'View English'}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div>
          {hasEnglish ? (
            <p
              className={`text-left leading-relaxed ${gradeTextClass}`}
              style={{ fontSize: `${Math.max(13, translationSize - 1)}px` }}
              dir="ltr"
            >
              {h.en}
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs" dir="ltr">
              <p className="italic text-muted-foreground/85">
                Verified English translation is unavailable for this narration.
              </p>
              {hasUrdu && (
                <button
                  type="button"
                  onClick={() => onSelectTranslationLang('ur')}
                  className="cursor-pointer rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/15"
                >
                  View اردو
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Reference, Collection, Chapter, Grading & Source Metadata */}
      <div className="mt-3 space-y-1 rounded-xl border border-border/60 bg-surface/40 px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="min-w-0 break-words font-medium text-foreground/85">
            <i className="ri-book-marked-line mr-1 text-primary/80" />
            <MixedArabicText
              text={h.ref || `${bookName} · ${chapterName} · #${primaryNumberLabel}`}
            />
          </span>
          {h.gradeBy && (
            <span className="shrink-0 text-[10px] text-muted-foreground">
              {statusLabel}: {h.gradeBy}
            </span>
          )}
        </div>
        {sourceLine && (
          <p className="break-words text-[10px] text-muted-foreground/85" dir="ltr">
            Source: {sourceLine}
          </p>
        )}
      </div>

      {/* Expandable Commentary / Multi-Scholar Grading if present */}
      {(h.explanation || hasScholarlyDetails) && (
        <>
          <button
            type="button"
            onClick={() => onToggleExplanation(h.id)}
            className="mt-2.5 flex w-full cursor-pointer items-center justify-between rounded-xl border border-border bg-surface/60 px-3 py-2 text-[11px] font-semibold text-foreground hover:bg-muted"
          >
            <span className="flex items-center gap-1.5">
              <i className="ri-book-2-line text-primary" />
              {h.explanation
                ? explanationLabel
                : lang === 'ur'
                  ? 'تحقیق و درجاتِ اسناد'
                  : 'Scholarly Gradings'}
            </span>
            <i
              className={`${
                explanationOpen ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
              } text-base text-muted-foreground`}
            />
          </button>
          {explanationOpen && (
            <div className="animate-pop mt-2 space-y-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
              {h.explanation && (
                <p className="font-urdu urdu-line text-xs text-muted-foreground" dir="rtl">
                  {h.explanation}
                </p>
              )}
              {hasScholarlyDetails && (
                <div className="space-y-1.5 text-xs">
                  {h.grades!.map((g) => (
                    <div
                      key={`${g.name}-${g.grade}`}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-1 last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-foreground">{g.name}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${getHadithGradeBadgeClasses(
                          g.grade
                        )} ${
                          isPureArabicText(g.grade) ? 'font-arabic text-xs leading-[1.8]' : 'text-[10px]'
                        }`}
                        dir="auto"
                      >
                        {g.grade}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </article>
  );
});

export function HadithChapterPage() {
  const { bookId = '', chapterId = '' } = useParams();
  const { hash } = useLocation();
  const [searchParams] = useSearchParams();
  const requestedPageParam = Math.max(1, Number(searchParams.get('page')) || 1);
  const requestedScrollY = Math.max(0, Number(searchParams.get('scroll') ?? 0) || 0);
  const rawOffsetParam = Number(searchParams.get('offset'));
  const requestedOffset =
    Number.isFinite(rawOffsetParam) && rawOffsetParam >= 40
      ? Math.min(500, Math.round(rawOffsetParam))
      : undefined;
  const isResumeSession = searchParams.get('resume') === '1';

  const book = getBook(bookId);
  const navigate = useNavigate();
  const { t, lang, settings, setSetting, showToast } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();
  const hadithLang: HadithTranslationLanguage =
    settings.hadithTranslationLanguage === 'en' ? 'en' : 'ur';
  const arabicEnabled = settings.hadithArabicEnabled !== false;
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openExplanation, setOpenExplanation] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [gradeFilter, setGradeFilter] = useState<'all' | HadithGradeCategory>('all');
  const [page, setPage] = useState(requestedPageParam);
  const [bookLastSeenInfo, setBookLastSeenInfo] = useState<
    ActiveLastSeenResult<HadithLastSeenEntry>
  >(() => getActiveHadithBookLastSeen(bookId));
  const restoredRef = useRef(false);

  useEffect(() => {
    const syncBookLastSeen = () => setBookLastSeenInfo(getActiveHadithBookLastSeen(bookId));
    syncBookLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncBookLastSeen);
    window.addEventListener('storage', syncBookLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncBookLastSeen);
      window.removeEventListener('storage', syncBookLastSeen);
    };
  }, [bookId]);

  const chapterData = useHadithChapterData(bookId, chapterId);
  const isComplete = chapterData.isComplete;

  const sampleChapter = useMemo(
    () => (!isComplete ? book?.chapters.find((c) => c.id === chapterId) : undefined),
    [isComplete, book?.chapters, chapterId]
  );

  const chapterInfo = useMemo(
    () =>
      isComplete
        ? chapterData.chapterMeta
          ? {
              id: chapterData.chapterMeta.id,
              bookNumber: chapterData.chapterMeta.bookNumber,
              name: chapterData.chapterMeta.name,
              arabic: chapterData.chapterMeta.arabic,
              urdu: chapterData.chapterMeta.urdu || chapterData.chapterMeta.name,
              firstHadith: chapterData.chapterMeta.firstHadith,
              lastHadith: chapterData.chapterMeta.lastHadith,
              hadithCount: chapterData.chapterMeta.hadithCount,
            }
          : null
        : sampleChapter
          ? {
              id: sampleChapter.id,
              bookNumber: sampleChapter.bookNumber,
              name: sampleChapter.name,
              arabic: sampleChapter.arabic || '',
              urdu: sampleChapter.urdu,
              firstHadith: sampleChapter.firstHadith,
              lastHadith: sampleChapter.lastHadith,
              hadithCount: sampleChapter.hadithIds.length,
            }
          : null,
    [isComplete, chapterData.chapterMeta, sampleChapter]
  );

  const { prevChapter, nextChapter } = useMemo(() => {
    const chs = chapterData.meta?.chapters ?? book?.chapters ?? [];
    const idx = chs.findIndex((c) => c.id === chapterId);
    return {
      prevChapter: idx > 0 ? chs[idx - 1] : null,
      nextChapter: idx >= 0 && idx < chs.length - 1 ? chs[idx + 1] : null,
    };
  }, [chapterData.meta?.chapters, book?.chapters, chapterId]);

  const rawList: HadithItem[] = useMemo(() => {
    if (isComplete) return chapterData.items;
    if (!sampleChapter) return [];
    return sampleChapter.hadithIds.map((hid) => getHadith(hid)).filter(Boolean) as HadithItem[];
  }, [isComplete, chapterData.items, sampleChapter]);

  const gradeCounts = useMemo(() => {
    const counts: Record<'all' | HadithGradeCategory, number> = {
      all: rawList.length,
      sahih: 0,
      hasan: 0,
      daif: 0,
      other: 0,
    };
    for (const h of rawList) {
      const cat = classifyGradeCategory(h.grade, h.gradeCategory);
      counts[cat] += 1;
    }
    return counts;
  }, [rawList]);

  const hasMultipleGrades = useMemo(() => {
    let nonZero = 0;
    if (gradeCounts.sahih > 0) nonZero += 1;
    if (gradeCounts.hasan > 0) nonZero += 1;
    if (gradeCounts.daif > 0) nonZero += 1;
    if (gradeCounts.other > 0) nonZero += 1;
    return nonZero > 1;
  }, [gradeCounts]);

  const filteredList = useMemo(() => {
    return rawList.filter(
      (h) => matchesHadithGradeFilter(h, gradeFilter) && matchesHadithQuery(h, deferredQuery)
    );
  }, [rawList, gradeFilter, deferredQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedList = useMemo(
    () => filteredList.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredList, safePage]
  );

  const getPrimaryHadithNumber = (h: HadithItem): string =>
    h.internationalNumber !== undefined && String(h.internationalNumber) !== String(h.number)
      ? String(h.internationalNumber)
      : String(h.number);

  useEffect(() => {
    setQuery('');
    setGradeFilter('all');
    setPage(requestedPageParam);
    setOpenExplanation(null);
    setOpenMenuId(null);
    restoredRef.current = false;
  }, [bookId, chapterId, hash, isResumeSession, requestedPageParam]);

  // Exact reading-position restoration after chapter items & target page render
  useEffect(() => {
    if (!book || !chapterInfo || !filteredList.length || restoredRef.current) return;

    const match = hash ? hash.match(/^#hadith-(.+)$/) : null;
    const targetNum = match ? decodeURIComponent(match[1]) : null;
    const idx = targetNum
      ? filteredList.findIndex(
          (h) => String(h.number) === targetNum || String(h.internationalNumber) === targetNum
        )
      : -1;

    if (idx >= 0) {
      const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      if (safePage !== targetPage) {
        setPage(targetPage);
        return;
      }
    }

    const needsTargetRestore = idx >= 0 || (isResumeSession && requestedScrollY > 0);
    if (!needsTargetRestore) {
      restoredRef.current = true;
      return;
    }

    let cancelled = false;
    let userInteracted = false;
    const timers: number[] = [];
    const markUserInteracted = () => {
      userInteracted = true;
    };

    const exactHadith = idx >= 0 ? filteredList[idx] : null;
    const resolvedNumStr = exactHadith ? getPrimaryHadithNumber(exactHadith) : null;
    const desiredTop = requestedOffset ?? Math.min(Math.round(window.innerHeight * 0.24), 170);

    const alignTarget = () => {
      if (cancelled || userInteracted) return false;
      const el = resolvedNumStr
        ? document.getElementById(`hadith-${targetNum}`) ||
          document.getElementById(`hadith-${resolvedNumStr}`)
        : null;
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
      const aligned = alignTarget();
      if (!aligned) {
        restoredRef.current = true;
        return;
      }

      restoredRef.current = true;
      timers.push(window.setTimeout(() => alignTarget(), 90));
      timers.push(
        window.setTimeout(() => {
          alignTarget();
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
    book,
    chapterInfo,
    filteredList,
    safePage,
    hash,
    isResumeSession,
    requestedScrollY,
    requestedOffset,
  ]);

  const handleToggleMenu = useCallback((id: string) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  }, []);

  const handleToggleExplanation = useCallback((id: string) => {
    setOpenExplanation((prev) => (prev === id ? null : id));
  }, []);

  const handleSelectTranslationLang = useCallback(
    (nextLang: HadithTranslationLanguage) => {
      setSetting('hadithTranslationLanguage', nextLang);
      setOpenMenuId(null);
    },
    [setSetting]
  );

  const handleToggleArabic = useCallback(() => {
    const next = !arabicEnabled;
    setSetting('hadithArabicEnabled', next);
    setOpenMenuId(null);
    showToast(
      next
        ? lang === 'ur'
          ? 'عربی متن ظاہر کر دیا گیا ہے'
          : 'Arabic text ON across Hadith Library'
        : lang === 'ur'
          ? 'عربی متن چھپا دیا گیا ہے'
          : 'Arabic text OFF across Hadith Library'
    );
  }, [arabicEnabled, lang, setSetting, showToast]);

  const handleSetManualLastSeen = useCallback(
    (h: HadithItem) => {
      setOpenMenuId(null);
      if (!book || !chapterInfo) return;
      const numStr = getPrimaryHadithNumber(h);
      const el = document.getElementById(`hadith-${numStr}`);
      const viewportOffset =
        el && el.isConnected
          ? Math.max(60, Math.min(500, Math.round(el.getBoundingClientRect().top)))
          : undefined;
      saveHadithManualLastSeen({
        bookId: book.id,
        bookName: book.name,
        bookNameUr: book.urdu,
        chapterId: chapterInfo.id,
        chapterName: chapterInfo.name,
        hadithNumber: numStr,
        page: safePage,
        scrollY: Math.max(0, Math.round(window.scrollY)),
        viewportOffset,
      });
      showToast(
        lang === 'ur'
          ? `دستی آخری مطالعہ محفوظ: ${book.urdu} · #${numStr}`
          : `Manual Last Seen set: ${book.name} · #${numStr}`
      );
    },
    [book, chapterInfo, lang, safePage, showToast]
  );

  const buildFormattedHadithText = useCallback(
    (h: HadithItem, trLang: HadithTranslationLanguage) => {
      if (!book || !chapterInfo) return h.ar;
      const numStr =
        h.internationalNumber !== undefined && String(h.internationalNumber) !== String(h.number)
          ? String(h.internationalNumber)
          : String(h.number);
      const refLine = h.ref || `${book.name} · ${chapterInfo.name} · #${numStr}`;
      const editionLine = h.edition || chapterData.meta?.edition || h.source || '';
      const selectedTranslation =
        trLang === 'ur' ? (h.ur?.trim() ? h.ur : '') : h.en?.trim() ? h.en : '';
      return [
        `${book.name} (${chapterInfo.name}) — ${t('hadith')} #${numStr}`,
        h.ar,
        selectedTranslation,
        `Reference: ${refLine}`,
        `${t('status')}: ${h.grade}${h.gradeBy ? ` (${h.gradeBy})` : ''}`,
        editionLine ? `Source: ${editionLine}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    },
    [book, chapterData.meta?.edition, chapterInfo, t]
  );

  const handleBookmark = useCallback(
    (h: HadithItem) => {
      if (!book || !chapterInfo) return;
      const numStr =
        h.internationalNumber !== undefined && String(h.internationalNumber) !== String(h.number)
          ? String(h.internationalNumber)
          : String(h.number);
      setOpenMenuId(null);
      openSaveModal({
        canonicalKey: `hadith:${book.id}:${h.id}`,
        kind: 'hadith',
        title: `${book.name} · #${numStr}`,
        titleUr: `${book.arabic} · حدیث #${numStr}`,
        subtitle: `${chapterInfo.name} · ${h.grade}`,
        subtitleUr: chapterInfo.urdu || chapterInfo.name,
        arabicText: h.ar,
        urduText: h.ur,
        englishText: h.en,
        grade: h.grade,
        gradeCategory: h.gradeCategory ?? classifyGradeCategory(h.grade),
        gradeBy: h.gradeBy,
        reference: h.ref,
        href: `/library/hadith/${book.id}/${chapterInfo.id}#hadith-${numStr}`,
      });
    },
    [book, chapterInfo, openSaveModal]
  );

  const handleCreateCard = useCallback(
    (h: HadithItem, trLang: HadithTranslationLanguage) => {
      setOpenMenuId(null);
      if (!book) return;
      const payload = buildHadithCardPayload({
        hadith: h,
        collectionId: book.id,
        bookName: book.name,
        bookNameUr: book.urdu,
        chapterName: chapterInfo?.name,
        chapterNameUr: chapterInfo?.urdu,
        translationLang: trLang,
        includeArabic: arabicEnabled,
      });
      persistCardStudioSessionPayload(payload);
      navigate('/features/card-studio', { state: { cardPayload: payload } });
    },
    [arabicEnabled, book, chapterInfo?.name, navigate]
  );

  const handleCopy = useCallback(
    async (h: HadithItem, trLang: HadithTranslationLanguage) => {
      setOpenMenuId(null);
      try {
        await navigator.clipboard.writeText(buildFormattedHadithText(h, trLang));
        showToast(t('copied'));
      } catch {
        showToast(t('copied'));
      }
    },
    [buildFormattedHadithText, showToast, t]
  );

  const handleShare = useCallback(
    async (h: HadithItem, trLang: HadithTranslationLanguage) => {
      setOpenMenuId(null);
      if (!book) return;
      const shareText = buildFormattedHadithText(h, trLang);
      const shareTitle = `${book.name} · #${h.internationalNumber ?? h.number}`;
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          await navigator.share({ title: shareTitle, text: shareText });
          return;
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
      try {
        await navigator.clipboard.writeText(shareText);
        showToast(
          lang === 'ur'
            ? 'حدیث شیئر کرنے کے لیے کلپ بورڈ میں کاپی ہو گئی'
            : 'Hadith copied cleanly for sharing'
        );
      } catch {
        showToast(t('copied'));
      }
    },
    [book, buildFormattedHadithText, lang, showToast, t]
  );

  if (!book) {
    return (
      <div>
        <PageHeader backTo="/library/hadith" />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">{t('notFound')}</p>
          <Link to="/library/hadith" className="noor-btn-primary">
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  if (isComplete && chapterData.loading && !chapterInfo) {
    return (
      <div>
        <PageHeader backTo={`/library/hadith/${book.id}`} />
        <div className="noor-card p-8 text-center text-sm text-muted-foreground">
          <i className="ri-loader-4-line mr-2 inline-block animate-spin text-primary" />
          {lang === 'ur' ? 'باب کی احادیث لوڈ ہو رہی ہیں...' : 'Loading chapter narrations...'}
        </div>
      </div>
    );
  }

  if (isComplete && chapterData.error) {
    return (
      <div>
        <PageHeader backTo={`/library/hadith/${book.id}`} />
        <div className="noor-card p-6 text-center">
          <p className="mb-3 text-sm text-muted-foreground">
            {lang === 'ur' ? 'باب لوڈ کرنے میں مسئلہ پیش آیا۔' : 'Unable to load this chapter.'}
          </p>
          <button type="button" onClick={chapterData.retry} className="noor-btn-primary">
            {lang === 'ur' ? 'دوبارہ کوشش کریں' : 'Retry'}
          </button>
        </div>
      </div>
    );
  }

  if (!chapterInfo) {
    return (
      <div>
        <PageHeader backTo={`/library/hadith/${book.id}`} />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">{t('notFound')}</p>
          <Link to={`/library/hadith/${book.id}`} className="noor-btn-primary">
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  const chapterRange = formatChapterRangeLabel(chapterInfo);

  return (
    <div>
      <PageHeader
        eyebrow={`${book.name} · ${chapterInfo.name}`}
        title={chapterInfo.name}
        subtitle={chapterRange || `${rawList.length} ${t('hadith')}`}
        backTo={`/library/hadith/${book.id}`}
        icon="ri-quill-pen-line"
        actions={
          chapterRange ? <span className="noor-pill">{chapterRange}</span> : undefined
        }
      />

      {/* Compact chapter header, translation language selector & filter bar */}
      <div className="noor-card mb-4 space-y-3 p-3.5 sm:p-4">
        <div className="space-y-1 text-left" dir="ltr">
          <p className="text-xs font-semibold text-primary">
            {book.name}
            {chapterInfo.bookNumber !== undefined ? ` · Chapter ${chapterInfo.bookNumber}` : ''}
            {chapterRange ? ` · ${chapterRange}` : ''}
          </p>
          <h2 className="font-display break-words text-base font-bold text-foreground md:text-lg">
            {chapterInfo.name}
          </h2>
        </div>

        <div className="border-t border-border/60 pt-2.5">
          <HadithLanguageSelector
            value={hadithLang}
            onChange={handleSelectTranslationLang}
            uiLang={lang}
            compact
          />
        </div>

        {(rawList.length > 8 || query || hasMultipleGrades) && (
          <div className="space-y-2 border-t border-border/60 pt-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPage(1);
              }}
              className="flex items-center gap-2"
            >
              <div className="relative min-w-0 flex-1">
                <i className="ri-search-line pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm leading-none text-muted-foreground rtl:left-auto rtl:right-3.5" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t('searchHadith')}
                  className="noor-input pl-10 pr-9 text-xs rtl:pl-9 rtl:pr-10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setPage(1);
                    }}
                    aria-label={lang === 'ur' ? 'تلاش صاف کریں' : 'Clear search'}
                    className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground rtl:left-2.5 rtl:right-auto"
                  >
                    <i className="ri-close-line text-sm leading-none" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="noor-btn-primary inline-flex shrink-0 items-center justify-center gap-1.5 !px-3.5 !py-2 !text-xs leading-none"
              >
                <i className="ri-search-line text-sm leading-none" />
                <span>{t('search')}</span>
              </button>
            </form>

            {hasMultipleGrades && (
              <div className="flex flex-wrap gap-1.5">
                {GRADE_FILTER_OPTIONS.map((opt) => {
                  const cnt = gradeCounts[opt.id];
                  if (opt.id !== 'all' && cnt === 0) return null;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setGradeFilter(opt.id);
                        setPage(1);
                      }}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                        gradeFilter === opt.id
                          ? 'noor-btn-selected'
                          : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {lang === 'ur' ? opt.ur : opt.en} ({cnt})
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {chapterData.loading && rawList.length === 0 ? (
        <div className="noor-card p-8 text-center text-sm text-muted-foreground">
          <i className="ri-loader-4-line mr-2 inline-block animate-spin text-primary" />
          {lang === 'ur' ? 'احادیث لوڈ ہو رہی ہیں...' : 'Loading narrations...'}
        </div>
      ) : filteredList.length === 0 ? (
        <div className="noor-card p-8 text-center text-sm text-muted-foreground">
          {rawList.length === 0 && !query.trim()
            ? lang === 'ur'
              ? 'اس باب میں فی الحال کوئی روایت موجود نہیں۔'
              : 'No narrations in this chapter yet.'
            : `${t('search')} — “${query || gradeFilter}”`}
        </div>
      ) : (
        <div className="space-y-3.5">
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
              <span>
                {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filteredList.length)} /{' '}
                {filteredList.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="noor-btn-ghost !py-1 !px-2.5 !text-[11px] disabled:opacity-40"
                >
                  {lang === 'ur' ? 'پچھلا' : 'Prev'}
                </button>
                <span className="font-semibold text-foreground">
                  {safePage}/{totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="noor-btn-ghost !py-1 !px-2.5 !text-[11px] disabled:opacity-40"
                >
                  {lang === 'ur' ? 'اگلا' : 'Next'}
                </button>
              </div>
            </div>
          )}

          {pagedList.map((h) => {
            const numStr = getPrimaryHadithNumber(h);
            const isManualPinned =
              bookLastSeenInfo.isManual &&
              bookLastSeenInfo.manual?.chapterId === chapterInfo.id &&
              bookLastSeenInfo.manual?.hadithNumber === numStr;
            return (
              <HadithCard
                key={h.id}
                hadith={h}
                bookName={book.name}
                chapterName={chapterInfo.name}
                collectionEdition={chapterData.meta?.edition}
                lang={lang}
                arabicSize={settings.arabicSize}
                urduSize={settings.urduSize}
                translationSize={settings.translationSize}
                saved={isItemSaved(`hadith:${book.id}:${h.id}`)}
                menuOpen={openMenuId === h.id}
                explanationOpen={openExplanation === h.id}
                translationLang={hadithLang}
                arabicEnabled={arabicEnabled}
                isManualPinned={isManualPinned}
                hadithLabel={t('hadith')}
                statusLabel={t('status')}
                explanationLabel={t('explanation')}
                onToggleMenu={handleToggleMenu}
                onSelectTranslationLang={handleSelectTranslationLang}
                onToggleArabic={handleToggleArabic}
                onSetManualLastSeen={handleSetManualLastSeen}
                onCopy={handleCopy}
                onShare={handleShare}
                onBookmark={handleBookmark}
                onCreateCard={handleCreateCard}
                onToggleExplanation={handleToggleExplanation}
              />
            );
          })}

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="noor-btn-ghost !py-1.5 !px-3 !text-xs disabled:opacity-40"
              >
                <i className="ri-arrow-left-s-line rtl:rotate-180" />
                {lang === 'ur' ? 'پچھلا صفحہ' : 'Previous'}
              </button>
              <span className="text-xs font-semibold text-muted-foreground">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="noor-btn-ghost !py-1.5 !px-3 !text-xs disabled:opacity-40"
              >
                {lang === 'ur' ? 'اگلا صفحہ' : 'Next'}
                <i className="ri-arrow-right-s-line rtl:rotate-180" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Chapter-to-Chapter Navigation */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {prevChapter && (
            <Link
              to={`/library/hadith/${book.id}/${prevChapter.id}`}
              replace
              className="noor-btn-ghost !py-1.5 !px-3 !text-xs"
            >
              <i className="ri-arrow-left-s-line rtl:rotate-180" />
              <span className="max-w-[150px] truncate">{prevChapter.name}</span>
            </Link>
          )}
          <Link to={`/library/hadith/${book.id}`} className="noor-btn-ghost !py-1.5 !px-3 !text-xs">
            <i className="ri-list-unordered" /> {t('chapters')}
          </Link>
        </div>

        {nextChapter ? (
          <Link
            to={`/library/hadith/${book.id}/${nextChapter.id}`}
            replace
            className="noor-btn-primary !py-1.5 !px-3 !text-xs"
          >
            <span className="max-w-[150px] truncate">{nextChapter.name}</span>
            <i className="ri-arrow-right-s-line rtl:rotate-180" />
          </Link>
        ) : (
          <Link to="/library/hadith" className="text-[11px] font-semibold text-primary hover:underline">
            {t('libraryTitle')}
          </Link>
        )}
      </div>
    </div>
  );
}
