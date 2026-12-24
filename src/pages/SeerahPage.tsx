import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { MixedArabicText } from '@/src/components/ArabicText';
import { LastSeenBanner } from '@/src/components/LastSeenBanner';
import { HadithBookCover, PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  chapterContainsQuery,
  fetchSeerahBookMeta,
  fetchSeerahCatalog,
  fetchSeerahChapters,
  getStoredSeerahLang,
  INITIAL_SEERAH_BOOKS,
  isSeerahBookOfflineSaved,
  matchesSeerahTocEntry,
  removeSeerahBookOffline,
  saveSeerahBookOffline,
  SEERAH_LANG_OPTIONS,
  setStoredSeerahLang,
  subscribeSeerahLang,
  type SeerahBookMeta,
  type SeerahCatalogBook,
  type SeerahChapter,
  type SeerahLang,
  type SeerahTocEntry,
} from '@/src/lib/seerahData';
import {
  getActiveSeerahLastSeen,
  READING_PROGRESS_EVENT,
  saveSeerahAutoLastSeen,
  saveSeerahManualLastSeen,
  setSeerahLastSeenMode,
  type ActiveLastSeenResult,
  type SeerahLastSeen,
} from '@/src/lib/readingProgress';

// ---------------------------------------------------------------------------
// Shared Hook & Top-Right Settings Icon 3-Language Selector
// ---------------------------------------------------------------------------
function useSeerahLang(): [SeerahLang, (next: SeerahLang) => void] {
  const { lang: appLang } = useApp();
  const [seerahLang, setSeerahLangState] = useState<SeerahLang>(() =>
    getStoredSeerahLang(appLang === 'ur' ? 'ur' : 'en')
  );

  useEffect(() => {
    return subscribeSeerahLang((next) => {
      setSeerahLangState(next);
    });
  }, []);

  const updateLang = useCallback((next: SeerahLang) => {
    setSeerahLangState(next);
    setStoredSeerahLang(next);
  }, []);

  return [seerahLang, updateLang];
}

function SeerahLanguageBar({
  seerahLang,
  availableLangs,
  onSelect,
}: {
  seerahLang: SeerahLang;
  availableLangs: SeerahLang[];
  onSelect: (lang: SeerahLang) => void;
}) {
  const options = SEERAH_LANG_OPTIONS.filter((opt) => availableLangs.includes(opt.id));
  if (options.length === 0) return null;

  return (
    <div
      role="tablist"
      aria-label="Seerah Reading Language"
      className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-border bg-card p-2 shadow-soft"
    >
      <div className="flex items-center gap-2 px-1.5">
        <i className="ri-translate-2 text-base text-primary" />
        <span className="text-xs font-bold text-foreground">
          {seerahLang === 'ur' ? 'مطالعہ کی زبان' : 'Reading Language'}
        </span>
      </div>
      <div
        className={`grid flex-1 gap-1.5 sm:max-w-md ${
          options.length === 1
            ? 'grid-cols-1'
            : options.length === 2
              ? 'grid-cols-2'
              : 'grid-cols-3'
        }`}
      >
        {options.map((opt) => {
          const active = opt.id === seerahLang;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(opt.id)}
              className={`cursor-pointer truncate rounded-xl border px-2.5 py-2 text-center text-xs font-bold transition-colors ${
                active
                  ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                  : 'border-border bg-surface text-foreground hover:border-primary/45 hover:bg-muted/50'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. Seerah Library Landing (/library/seerah) — Exact 3 Period Book Cards
// ---------------------------------------------------------------------------
export function SeerahPage() {
  const { showToast } = useApp();
  const [seerahLang, setSeerahLang] = useSeerahLang();
  const [books, setBooks] = useState<SeerahCatalogBook[]>(INITIAL_SEERAH_BOOKS);
  const [offlineMap, setOfflineMap] = useState<Record<string, boolean>>({});
  const [seerahLastSeenInfo, setSeerahLastSeenInfo] = useState<
    ActiveLastSeenResult<SeerahLastSeen>
  >(() => getActiveSeerahLastSeen());

  useEffect(() => {
    const syncLastSeen = () => setSeerahLastSeenInfo(getActiveSeerahLastSeen());
    syncLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncLastSeen);
    window.addEventListener('storage', syncLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncLastSeen);
      window.removeEventListener('storage', syncLastSeen);
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetchSeerahCatalog().then((cat) => {
      if (active && cat?.books?.length) {
        setBooks([...cat.books].sort((a, b) => a.order - b.order));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all(
      books.map(async (b) => [b.id, await isSeerahBookOfflineSaved(b.id)] as const)
    ).then((pairs) => {
      if (!active) return;
      setOfflineMap(Object.fromEntries(pairs));
    });
    return () => {
      active = false;
    };
  }, [books]);

  const availableLangs = useMemo(
    () =>
      SEERAH_LANG_OPTIONS.map((o) => o.id).filter((id) =>
        books.some((b) => b.languages[id]?.available && b.languages[id].chapterCount > 0)
      ),
    [books]
  );

  const effectiveLang: SeerahLang = availableLangs.includes(seerahLang)
    ? seerahLang
    : (availableLangs[0] ?? 'ur');

  const isUr = effectiveLang === 'ur';

  return (
    <div className="space-y-4">
      <PageHeader backTo="/library" />

      <SeerahLanguageBar
        seerahLang={effectiveLang}
        availableLangs={availableLangs}
        onSelect={setSeerahLang}
      />

      {seerahLastSeenInfo.active && (
        <LastSeenBanner
          lang={effectiveLang}
          icon="ri-book-marked-line"
          label={`${isUr ? 'آخری مطالعہ' : effectiveLang === 'roman' ? 'Akhri Mutalaah' : 'Last Seen'}${
            seerahLastSeenInfo.active.scrollRatio > 0.02
              ? ` · ${Math.round(seerahLastSeenInfo.active.scrollRatio * 100)}%`
              : ''
          }`}
          mode={seerahLastSeenInfo.mode}
          title={`${seerahLastSeenInfo.active.bookTitle} · ${
            isUr
              ? `باب ${seerahLastSeenInfo.active.chapterNumber}`
              : `Ch. ${seerahLastSeenInfo.active.chapterNumber}`
          }`}
          subtitle={seerahLastSeenInfo.active.chapterTitle}
          autoHint={
            seerahLastSeenInfo.isManual && seerahLastSeenInfo.auto
              ? `${seerahLastSeenInfo.auto.bookTitle} · ${
                  isUr
                    ? `باب ${seerahLastSeenInfo.auto.chapterNumber}`
                    : `Ch. ${seerahLastSeenInfo.auto.chapterNumber}`
                }`
              : null
          }
          to={`/library/seerah/${seerahLastSeenInfo.active.bookId}?ch=${
            seerahLastSeenInfo.active.chapterNumber
          }&scroll=${Math.round(seerahLastSeenInfo.active.scrollY)}&resume=1${
            seerahLastSeenInfo.active.sectionIndex !== undefined
              ? `&sec=${seerahLastSeenInfo.active.sectionIndex}`
              : ''
          }${
            seerahLastSeenInfo.active.paragraphIndex !== undefined
              ? `&p=${seerahLastSeenInfo.active.paragraphIndex}`
              : ''
          }${
            seerahLastSeenInfo.active.viewportOffset !== undefined
              ? `&offset=${seerahLastSeenInfo.active.viewportOffset}`
              : ''
          }`}
          resumeLabel={isUr ? 'جاری رکھیں' : effectiveLang === 'roman' ? 'Jari Rakhein' : 'Resume'}
          onUseAutomatic={() => {
            setSeerahLastSeenMode('auto');
            showToast(
              isUr ? 'خودکار آخری مطالعہ فعال ہو گیا' : 'Switched to Automatic Last Seen'
            );
          }}
        />
      )}

      {/* Exact 3 Seerah Period Books */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {books.slice(0, 3).map((book, idx) => {
          const langMeta = book.languages[effectiveLang];
          const chCount = langMeta?.chapterCount ?? 0;
          const localizedTitle = book.titles[effectiveLang];
          const localizedSubtitle = book.subtitles[effectiveLang];
          const localizedPeriod = book.periodBadge[effectiveLang];
          const isSavedOffline = Boolean(offlineMap[book.id]);

          return (
            <Link
              key={book.id}
              to={`/library/seerah/${book.id}`}
              dir={isUr ? 'rtl' : 'ltr'}
              className="group relative flex flex-col rounded-card border border-border bg-card p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift"
            >
              <div className="mx-auto w-40 sm:w-full">
                <HadithBookCover
                  title={localizedTitle}
                  arabic={book.arabic}
                  tone={book.tone}
                  compact
                />
              </div>

              <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {localizedPeriod}
                    </span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold tabular-nums text-primary">
                      {idx + 1}
                    </span>
                  </div>

                  <h2
                    className={`mt-2 text-sm font-bold leading-snug text-foreground ${
                      isUr ? 'font-urdu' : ''
                    }`}
                  >
                    {localizedTitle}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                    {localizedSubtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
                  <span className="font-semibold text-primary">
                    {chCount}{' '}
                    {isUr ? 'ابواب' : effectiveLang === 'roman' ? 'Abwab' : 'Chapters'}
                  </span>
                  {isSavedOffline ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <i className="ri-check-double-line" />
                      {isUr ? 'آف لائن' : 'Offline'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-foreground/80">
                      {isUr ? 'مطالعہ کریں' : effectiveLang === 'roman' ? 'Parhein' : 'Read Book'}
                      <i className="ri-arrow-right-s-line text-xs rtl:rotate-180" />
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Seerah Dedicated Multilingual Book Reader (/library/seerah/:bookId)
// ---------------------------------------------------------------------------
export function SeerahBookPage() {
  const { bookId = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    t,
    settings,
    setSetting,
    showToast,
  } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();

  const [seerahLang, setSeerahLang] = useSeerahLang();
  const [meta, setMeta] = useState<SeerahBookMeta | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [chapters, setChapters] = useState<SeerahChapter[]>([]);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [activeChapterNumber, setActiveChapterNumber] = useState<number>(1);

  const [tocOpen, setTocOpen] = useState(false);
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [fullSearchMode, setFullSearchMode] = useState(false);
  const [fullSearchMatches, setFullSearchMatches] = useState<SeerahTocEntry[] | null>(null);

  const [offlineSaved, setOfflineSaved] = useState(false);
  const [savingOffline, setSavingOffline] = useState(false);
  const [offlineProgress, setOfflineProgress] = useState<string>('');
  const [seerahLastSeenInfo, setSeerahLastSeenInfo] = useState<
    ActiveLastSeenResult<SeerahLastSeen>
  >(() => getActiveSeerahLastSeen());

  const readerTopRef = useRef<HTMLDivElement | null>(null);
  const queryChapterParam = searchParams.get('ch') || '';
  const isResumeRequest = searchParams.get('resume') === '1' || searchParams.has('scroll');
  const requestedScrollY = Math.max(0, Number(searchParams.get('scroll') ?? 0) || 0);
  const rawSecParam = searchParams.get('sec');
  const requestedSecIdx =
    rawSecParam !== null && /^\d+$/.test(rawSecParam) ? Number(rawSecParam) : undefined;
  const rawParaParam = searchParams.get('p');
  const requestedParaIdx =
    rawParaParam !== null && /^\d+$/.test(rawParaParam) ? Number(rawParaParam) : undefined;
  const rawOffsetParam = Number(searchParams.get('offset'));
  const requestedOffset =
    Number.isFinite(rawOffsetParam) && rawOffsetParam >= 40
      ? Math.min(500, Math.round(rawOffsetParam))
      : undefined;

  const scrollRestoredRef = useRef(false);
  const trackingReadyRef = useRef(false);
  const scrollSaveTimerRef = useRef<number | null>(null);
  const measureRafRef = useRef<number | null>(null);
  const latestPosRef = useRef<{
    bookId: string;
    bookTitle: string;
    chapterNumber: number;
    chapterTitle: string;
    sectionIndex?: number;
    paragraphIndex?: number;
    lang: SeerahLang;
    scrollY: number;
    scrollRatio: number;
    viewportOffset?: number;
  } | null>(null);

  useEffect(() => {
    const syncLastSeen = () => setSeerahLastSeenInfo(getActiveSeerahLastSeen());
    syncLastSeen();
    window.addEventListener(READING_PROGRESS_EVENT, syncLastSeen);
    window.addEventListener('storage', syncLastSeen);
    return () => {
      window.removeEventListener(READING_PROGRESS_EVENT, syncLastSeen);
      window.removeEventListener('storage', syncLastSeen);
    };
  }, []);

  useBackHandler(tocOpen, () => setTocOpen(false));
  useBackHandler(openMenuKey !== null, () => setOpenMenuKey(null));

  useEffect(() => {
    if (openMenuKey === null) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest('[data-seerah-menu-container]')) {
        setOpenMenuKey(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuKey(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuKey]);

  const availableLangs = useMemo<SeerahLang[]>(() => {
    if (!meta) return SEERAH_LANG_OPTIONS.map((o) => o.id);
    const langs = SEERAH_LANG_OPTIONS.map((o) => o.id).filter(
      (id) => meta.languages[id]?.available && meta.languages[id].chapterCount > 0
    );
    return langs.length ? langs : ['ur'];
  }, [meta]);

  const effectiveLang: SeerahLang = availableLangs.includes(seerahLang)
    ? seerahLang
    : (availableLangs[0] ?? 'ur');

  const isUr = effectiveLang === 'ur';
  const dir: 'rtl' | 'ltr' = isUr ? 'rtl' : 'ltr';

  // Load book metadata once per bookId (never re-fetch on chapter switches!)
  useEffect(() => {
    let active = true;
    setLoadingMeta(true);
    setMeta(null);
    setChapters([]);
    setQuery('');
    setFullSearchMode(false);
    setFullSearchMatches(null);

    Promise.all([fetchSeerahBookMeta(bookId), isSeerahBookOfflineSaved(bookId)]).then(
      ([bookMeta, saved]) => {
        if (!active) return;
        setMeta(bookMeta);
        setOfflineSaved(saved);
        setLoadingMeta(false);
      }
    );

    return () => {
      active = false;
    };
  }, [bookId]);

  // Sync active chapter number from URL parameter when book meta loads or URL ?ch changes
  useEffect(() => {
    if (!meta) return;
    if (!queryChapterParam) {
      setActiveChapterNumber(1);
      return;
    }
    const parsedNum = Number.parseInt(queryChapterParam, 10);
    if (Number.isFinite(parsedNum) && parsedNum >= 1) {
      setActiveChapterNumber(parsedNum);
    } else {
      const matchById = Object.values(meta.toc)
        .flat()
        .find((entry) => entry.id === queryChapterParam);
      setActiveChapterNumber(matchById ? matchById.chapterNumber : 1);
    }
  }, [meta, queryChapterParam]);

  // Load chapters for the active Seerah language (and clamp chapterNumber safely)
  useEffect(() => {
    if (!meta) return;
    let active = true;
    setLoadingChapters(true);
    setQuery('');
    setFullSearchMode(false);
    setFullSearchMatches(null);

    fetchSeerahChapters(meta.id, effectiveLang).then((list) => {
      if (!active) return;
      setChapters(list);
      setLoadingChapters(false);
      if (list.length > 0) {
        setActiveChapterNumber((prev) => Math.min(Math.max(1, prev), list.length));
      }
    });

    return () => {
      active = false;
    };
  }, [meta, effectiveLang]);

  const currentToc: SeerahTocEntry[] = useMemo(() => {
    if (!meta) return [];
    return meta.toc[effectiveLang] ?? [];
  }, [meta, effectiveLang]);

  const activeChapter: SeerahChapter | null = useMemo(() => {
    if (!chapters.length) return null;
    return (
      chapters.find((c) => c.chapterNumber === activeChapterNumber) ?? chapters[0] ?? null
    );
  }, [chapters, activeChapterNumber]);

  const measureCurrentSeerahPos = useCallback((): {
    sectionIndex?: number;
    paragraphIndex?: number;
    scrollY: number;
    scrollRatio: number;
    viewportOffset?: number;
  } | null => {
    if (!activeChapter || !readerTopRef.current || !readerTopRef.current.isConnected) {
      return null;
    }
    const maxScrollable = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const scrollY = Math.max(0, Math.round(window.scrollY));
    const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScrollable));
    const anchorY = Math.min(window.innerHeight * 0.34, 210);

    let bestSecIdx: number | undefined;
    let bestParaIdx: number | undefined;
    let bestOffset: number | undefined;

    for (let sIdx = 0; sIdx < activeChapter.sections.length; sIdx++) {
      const secEl = document.getElementById(`seerah-sec-${sIdx}`);
      if (!secEl || !secEl.isConnected) return null;
      const secRect = secEl.getBoundingClientRect();
      if (secRect.top <= anchorY) {
        bestSecIdx = sIdx;
        bestOffset = Math.max(60, Math.min(500, Math.round(secRect.top)));
      }
      if (secRect.top <= anchorY && secRect.bottom >= anchorY) {
        const paras = activeChapter.sections[sIdx].paragraphs;
        for (let pIdx = 0; pIdx < paras.length; pIdx++) {
          const pEl = document.getElementById(`seerah-sec-${sIdx}-p-${pIdx}`);
          if (!pEl || !pEl.isConnected) continue;
          const pRect = pEl.getBoundingClientRect();
          if (pRect.top <= anchorY) {
            bestParaIdx = pIdx;
            bestOffset = Math.max(60, Math.min(500, Math.round(pRect.top)));
          }
          if (pRect.bottom >= anchorY) break;
        }
        break;
      }
      if (secRect.top > anchorY) break;
    }

    return {
      sectionIndex: bestSecIdx,
      paragraphIndex: bestParaIdx,
      scrollY,
      scrollRatio,
      viewportOffset: bestOffset,
    };
  }, [activeChapter]);

  // Reset scroll restoration flag when opening a different book / resume request
  useEffect(() => {
    scrollRestoredRef.current = false;
    trackingReadyRef.current = false;
    latestPosRef.current = null;
  }, [bookId, queryChapterParam, isResumeRequest]);

  // Exact scroll & section restoration after chapter content is rendered and measured
  useEffect(() => {
    if (!meta || loadingChapters || !activeChapter || scrollRestoredRef.current) return;

    const requestedChNum = Number.parseInt(queryChapterParam, 10);
    if (Number.isFinite(requestedChNum) && requestedChNum >= 1 && activeChapter.chapterNumber !== requestedChNum) {
      // Wait for activeChapterNumber sync to match requested chapter before restoring
      return;
    }

    const hasRestoreTarget =
      isResumeRequest &&
      (requestedScrollY > 0 || requestedSecIdx !== undefined || requestedParaIdx !== undefined);

    if (!hasRestoreTarget) {
      scrollRestoredRef.current = true;
      trackingReadyRef.current = true;
      const settleId = window.setTimeout(() => {
        if (!latestPosRef.current && trackingReadyRef.current) {
          const measured = measureCurrentSeerahPos();
          if (measured) {
            const entry = {
              bookId: meta.id,
              bookTitle: meta.titles[effectiveLang],
              chapterNumber: activeChapter.chapterNumber,
              chapterTitle: activeChapter.title,
              lang: effectiveLang,
              ...measured,
            };
            latestPosRef.current = entry;
            saveSeerahAutoLastSeen(entry);
          }
        }
      }, 1200);
      return () => window.clearTimeout(settleId);
    }

    let cancelled = false;
    let userInteracted = false;
    const timers: number[] = [];
    const markUserInteracted = () => {
      userInteracted = true;
    };

    const alignTarget = () => {
      if (cancelled || userInteracted) return false;
      const targetEl =
        requestedSecIdx !== undefined && requestedParaIdx !== undefined
          ? document.getElementById(`seerah-sec-${requestedSecIdx}-p-${requestedParaIdx}`) ||
            document.getElementById(`seerah-sec-${requestedSecIdx}`)
          : requestedSecIdx !== undefined
            ? document.getElementById(`seerah-sec-${requestedSecIdx}`)
            : null;

      if (targetEl && targetEl.isConnected && requestedOffset !== undefined) {
        const rect = targetEl.getBoundingClientRect();
        const nextTop = Math.max(0, window.scrollY + (rect.top - requestedOffset));
        window.scrollTo({ top: nextTop, left: 0, behavior: 'instant' });
        return true;
      }

      if (requestedScrollY > 0) {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.min(requestedScrollY, maxY), left: 0, behavior: 'instant' });
        return true;
      }

      if (targetEl && targetEl.isConnected) {
        const rect = targetEl.getBoundingClientRect();
        const nextTop = Math.max(0, window.scrollY + rect.top - 110);
        window.scrollTo({ top: nextTop, left: 0, behavior: 'instant' });
        return true;
      }
      return false;
    };

    window.addEventListener('wheel', markUserInteracted, { passive: true, once: true });
    window.addEventListener('touchstart', markUserInteracted, { passive: true, once: true });
    window.addEventListener('pointerdown', markUserInteracted, { passive: true, once: true });

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      alignTarget();
      scrollRestoredRef.current = true;

      timers.push(window.setTimeout(() => alignTarget(), 90));
      timers.push(
        window.setTimeout(() => {
          alignTarget();
          if (!cancelled) {
            const measured = measureCurrentSeerahPos();
            if (measured) {
              latestPosRef.current = {
                bookId: meta.id,
                bookTitle: meta.titles[effectiveLang],
                chapterNumber: activeChapter.chapterNumber,
                chapterTitle: activeChapter.title,
                lang: effectiveLang,
                ...measured,
              };
            }
            trackingReadyRef.current = true;
          }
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
    loadingChapters,
    activeChapter,
    effectiveLang,
    queryChapterParam,
    isResumeRequest,
    requestedScrollY,
    requestedSecIdx,
    requestedParaIdx,
    requestedOffset,
    measureCurrentSeerahPos,
  ]);

  // Automatic debounced scroll tracker + synchronous useLayoutEffect unmount flush (never overwrites Manual Mode)
  useLayoutEffect(() => {
    if (!meta || loadingChapters || !activeChapter) return;

    const captureCurrentPos = () => {
      if (!trackingReadyRef.current) return null;
      const measured = measureCurrentSeerahPos();
      if (measured) {
        const snapshot = {
          bookId: meta.id,
          bookTitle: meta.titles[effectiveLang],
          chapterNumber: activeChapter.chapterNumber,
          chapterTitle: activeChapter.title,
          lang: effectiveLang,
          ...measured,
        };
        latestPosRef.current = snapshot;
        return snapshot;
      }
      return latestPosRef.current;
    };

    const flushAutoProgress = () => {
      if (!trackingReadyRef.current) return;
      const pos = captureCurrentPos();
      if (pos) {
        saveSeerahAutoLastSeen(pos);
      }
    };

    const handleScroll = () => {
      if (!trackingReadyRef.current) return;
      if (measureRafRef.current === null) {
        measureRafRef.current = window.requestAnimationFrame(() => {
          measureRafRef.current = null;
          captureCurrentPos();
        });
      }
      if (scrollSaveTimerRef.current !== null) {
        window.clearTimeout(scrollSaveTimerRef.current);
      }
      scrollSaveTimerRef.current = window.setTimeout(() => {
        scrollSaveTimerRef.current = null;
        flushAutoProgress();
      }, 260);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushAutoProgress();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', flushAutoProgress);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', flushAutoProgress);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (measureRafRef.current !== null) {
        window.cancelAnimationFrame(measureRafRef.current);
        measureRafRef.current = null;
      }
      if (scrollSaveTimerRef.current !== null) {
        window.clearTimeout(scrollSaveTimerRef.current);
        scrollSaveTimerRef.current = null;
      }
      flushAutoProgress();
    };
  }, [meta, loadingChapters, activeChapter, effectiveLang, measureCurrentSeerahPos]);

  // TOC filtering (title + date + optional full-text content search)
  const visibleToc = useMemo(() => {
    const trimmed = deferredQuery.trim();
    if (fullSearchMode && fullSearchMatches) {
      return fullSearchMatches;
    }
    if (trimmed) {
      return currentToc.filter((entry) => matchesSeerahTocEntry(entry, trimmed));
    }
    return currentToc;
  }, [currentToc, deferredQuery, fullSearchMode, fullSearchMatches]);

  const handleRunFullSearch = useCallback(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      showToast(
        isUr
          ? 'تلاش کے لیے کم از کم 2 حروف درج کریں'
          : 'Enter at least 2 characters to search chapter text'
      );
      return;
    }
    const tocByNum = new Map(currentToc.map((c) => [c.chapterNumber, c]));
    const matches: SeerahTocEntry[] = [];
    for (const ch of chapters) {
      if (chapterContainsQuery(ch, trimmed)) {
        const entry = tocByNum.get(ch.chapterNumber);
        if (entry) matches.push(entry);
      }
    }
    setFullSearchMode(true);
    setFullSearchMatches(matches);
  }, [query, currentToc, chapters, isUr, showToast]);

  const handleSelectChapter = useCallback(
    (chNum: number) => {
      setActiveChapterNumber(chNum);
      setTocOpen(false);
      setSearchParams({ ch: String(chNum) }, { replace: true });
      requestAnimationFrame(() => {
        readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    [setSearchParams]
  );

  const activeIdx = currentToc.findIndex((c) => c.chapterNumber === activeChapterNumber);
  const prevEntry = activeIdx > 0 ? currentToc[activeIdx - 1] : undefined;
  const nextEntry =
    activeIdx >= 0 && activeIdx < currentToc.length - 1 ? currentToc[activeIdx + 1] : undefined;

  const handleToggleOffline = async () => {
    if (!meta) return;
    if (offlineSaved) {
      await removeSeerahBookOffline(meta.id);
      setOfflineSaved(false);
      showToast(isUr ? 'آف لائن کتاب ہٹائی گئی' : 'Removed book from offline storage');
      return;
    }
    setSavingOffline(true);
    setOfflineProgress('0%');
    try {
      await saveSeerahBookOffline(meta, (loaded, total) => {
        setOfflineProgress(`${Math.round((loaded / Math.max(1, total)) * 100)}%`);
      });
      setOfflineSaved(true);
      showToast(
        isUr
          ? 'تینوں زبانوں میں مکمل کتاب آف لائن محفوظ ہو گئی'
          : 'Saved complete book offline in all 3 languages'
      );
    } catch {
      showToast(isUr ? 'آف لائن محفوظ کرنے میں دقت پیش آئی' : 'Failed to save offline');
    } finally {
      setSavingOffline(false);
      setOfflineProgress('');
    }
  };

  const readingSize = Math.min(34, Math.max(15, settings.urduSize || 18));
  const adjustFont = (delta: number) => {
    const next = Math.min(34, Math.max(15, readingSize + delta));
    setSetting('urduSize', next);
  };

  if (loadingMeta) {
    return (
      <div className="space-y-4">
        <PageHeader backTo="/library/seerah" />
        <SeerahLanguageBar
          seerahLang={effectiveLang}
          availableLangs={availableLangs}
          onSelect={setSeerahLang}
        />
        <div className="noor-card p-8 text-center text-sm text-muted-foreground">
          <i className="ri-loader-4-line mr-2 inline-block animate-spin text-primary" />
          {isUr ? 'سیرت کی جلد لوڈ ہو رہی ہے...' : 'Loading Seerah volume...'}
        </div>
      </div>
    );
  }

  if (!meta) {
    return (
      <div className="space-y-4">
        <PageHeader backTo="/library/seerah" />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">{t('notFound')}</p>
          <Link to="/library/seerah" className="noor-btn-primary">
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  const seerahCanonicalKey = activeChapter
    ? `seerah:${meta.id}-ch-${activeChapter.chapterNumber}`
    : '';
  const chapterSaved = seerahCanonicalKey ? isItemSaved(seerahCanonicalKey) : false;

  const handleSetSeerahManualLastSeen = (sectionIdx?: number) => {
    if (!activeChapter) return;
    setOpenMenuKey(null);
    const live = measureCurrentSeerahPos();
    let targetScrollY = live?.scrollY ?? Math.max(0, Math.round(window.scrollY));
    let targetOffset = live?.viewportOffset;
    if (sectionIdx !== undefined) {
      const secEl = document.getElementById(`seerah-sec-${sectionIdx}`);
      if (secEl && secEl.isConnected) {
        targetOffset = Math.max(60, Math.min(500, Math.round(secEl.getBoundingClientRect().top)));
        targetScrollY = Math.max(0, Math.round(window.scrollY));
      }
    }
    const maxScrollable = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const ratio = Math.min(1, Math.max(0, targetScrollY / maxScrollable));

    saveSeerahManualLastSeen({
      bookId: meta.id,
      bookTitle: meta.titles[effectiveLang],
      chapterNumber: activeChapter.chapterNumber,
      chapterTitle: activeChapter.title,
      sectionIndex: sectionIdx ?? live?.sectionIndex,
      paragraphIndex: sectionIdx !== undefined ? 0 : live?.paragraphIndex,
      lang: effectiveLang,
      scrollY: targetScrollY,
      scrollRatio: ratio,
      viewportOffset: targetOffset,
    });
    showToast(
      isUr
        ? `دستی آخری مطالعہ محفوظ: باب ${activeChapter.chapterNumber}`
        : `Manual Last Seen set: Ch. ${activeChapter.chapterNumber}`
    );
  };

  const handleUseSeerahAutoLastSeen = () => {
    if (!activeChapter) return;
    setOpenMenuKey(null);
    const live = measureCurrentSeerahPos();
    setSeerahLastSeenMode(
      'auto',
      live
        ? {
            bookId: meta.id,
            bookTitle: meta.titles[effectiveLang],
            chapterNumber: activeChapter.chapterNumber,
            chapterTitle: activeChapter.title,
            lang: effectiveLang,
            ...live,
          }
        : undefined
    );
    showToast(
      isUr ? 'خودکار آخری مطالعہ فعال ہو گیا' : 'Using Automatic Last Seen'
    );
  };

  return (
    <div className="space-y-4">
      <PageHeader
        backTo="/library/seerah"
        actions={
          <button
            type="button"
            disabled={savingOffline}
            onClick={() => void handleToggleOffline()}
            className="noor-btn-ghost !py-1.5 !px-3 !text-xs disabled:opacity-60"
          >
            <i
              className={
                savingOffline
                  ? 'ri-loader-4-line animate-spin text-primary'
                  : offlineSaved
                    ? 'ri-check-double-line text-emerald-500'
                    : 'ri-download-2-line text-primary'
              }
            />
            {savingOffline
              ? `${isUr ? 'محفوظ ہو رہا ہے' : 'Saving'} ${offlineProgress}`
              : offlineSaved
                ? isUr
                  ? 'آف لائن محفوظ'
                  : 'Offline Ready'
                : isUr
                  ? 'آف لائن محفوظ کریں'
                  : 'Save Offline'}
          </button>
        }
      />

      <SeerahLanguageBar
        seerahLang={effectiveLang}
        availableLangs={availableLangs}
        onSelect={setSeerahLang}
      />

      {/* Period Book Overview Card */}
      <section className="noor-card p-4 md:p-5" dir={dir}>
        <div className="grid gap-5 md:grid-cols-[155px_1fr]">
          <div className="mx-auto w-36 md:mx-0 md:w-full">
            <HadithBookCover
              title={meta.titles[effectiveLang]}
              arabic={meta.arabic}
              tone={meta.tone}
            />
          </div>

          <div className="min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                {meta.periodBadge[effectiveLang]}
              </span>
              <span className="noor-pill">
                {currentToc.length}{' '}
                {isUr ? 'ابواب' : effectiveLang === 'roman' ? 'Abwab' : 'Chapters'}
              </span>
            </div>

            <div>
              <h1
                className={`font-display text-xl font-bold text-foreground md:text-2xl ${
                  isUr ? 'font-urdu' : ''
                }`}
              >
                {meta.titles[effectiveLang]}
              </h1>
              <p className="font-arabic mt-0.5 text-base text-primary" dir="rtl">
                {meta.arabic}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {meta.descriptions[effectiveLang]}
            </p>

            <p className="text-[11px] text-muted-foreground">
              <i className="ri-shield-check-line mr-1 text-primary" />
              {meta.languages[effectiveLang]?.sourceLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Search, Font Size & Mobile TOC Controls */}
      <div className="noor-card flex flex-wrap items-center gap-2 p-3" dir={dir}>
        <div className="relative min-w-0 w-full sm:w-auto sm:min-w-[200px] sm:flex-1">
          <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!e.target.value.trim()) {
                setFullSearchMode(false);
                setFullSearchMatches(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleRunFullSearch();
              }
            }}
            placeholder={
              isUr
                ? 'ابواب یا مکمل متن میں تلاش کریں...'
                : effectiveLang === 'roman'
                  ? 'Abwab ya mukammal matn mein talash karein...'
                  : 'Search chapters or full text...'
            }
            className="noor-input !py-2 !pl-9 !pr-3 text-xs rtl:!pl-3 rtl:!pr-9"
          />
        </div>

        <button
          type="button"
          onClick={handleRunFullSearch}
          className="noor-btn-primary !py-2 !px-3.5 !text-xs"
        >
          <i className="ri-search-eye-line" />
          {isUr ? 'متن میں تلاش' : effectiveLang === 'roman' ? 'Matn Talash' : 'Search Text'}
        </button>

        {fullSearchMode && (
          <button
            type="button"
            onClick={() => {
              setFullSearchMode(false);
              setFullSearchMatches(null);
            }}
            className="noor-btn-ghost !py-2 !px-3 !text-xs"
          >
            {isUr ? 'صاف کریں' : 'Clear'}
          </button>
        )}

        <div className="flex items-center gap-1 rounded-xl border border-border bg-surface px-2 py-1 text-xs">
          <button
            type="button"
            onClick={() => adjustFont(-2)}
            aria-label="Decrease reading font size"
            className="cursor-pointer rounded-lg px-2 py-1 font-bold text-foreground hover:bg-muted"
          >
            A-
          </button>
          <span className="px-1 text-[11px] font-semibold text-muted-foreground">
            {readingSize}px
          </span>
          <button
            type="button"
            onClick={() => adjustFont(2)}
            aria-label="Increase reading font size"
            className="cursor-pointer rounded-lg px-2 py-1 font-bold text-foreground hover:bg-muted"
          >
            A+
          </button>
        </div>

        <button
          type="button"
          onClick={() => setTocOpen((v) => !v)}
          className="noor-btn-ghost !py-2 !px-3 !text-xs lg:hidden"
        >
          <i className="ri-list-check-2" />
          {tocOpen
            ? isUr
              ? 'فہرست چھپائیں'
              : 'Hide Chapters'
            : isUr
              ? 'ابواب'
              : effectiveLang === 'roman'
                ? 'Abwab'
                : 'Chapters'}
        </button>
      </div>

      {/* Chapters TOC + Dedicated Reader */}
      <div className="grid gap-4 lg:grid-cols-[310px_1fr]">
        <aside
          dir={dir}
          className={`noor-card flex max-h-[520px] flex-col overflow-hidden lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] ${
            tocOpen ? 'block' : 'hidden lg:flex'
          }`}
        >
          <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5 text-xs">
            <span className="font-bold text-foreground">
              {fullSearchMode
                ? isUr
                  ? `متن میں نتائج (${visibleToc.length})`
                  : `Text Matches (${visibleToc.length})`
                : isUr
                  ? `فہرستِ ابواب (${visibleToc.length})`
                  : effectiveLang === 'roman'
                    ? `Fehrist-e-Abwab (${visibleToc.length})`
                    : `Chapters (${visibleToc.length})`}
            </span>
            <span className="text-[10px] text-muted-foreground">
              {meta.titles[effectiveLang]}
            </span>
          </div>

          <div className="thin-scroll flex-1 divide-y divide-border/60 overflow-y-auto">
            {visibleToc.length === 0 ? (
              <p className="p-4 text-center text-xs text-muted-foreground">
                {isUr ? 'اس تلاش سے کوئی باب نہیں ملا۔' : 'No matching chapters found.'}
              </p>
            ) : (
              visibleToc.map((entry) => {
                const isSelected = entry.chapterNumber === activeChapterNumber;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleSelectChapter(entry.chapterNumber)}
                    className={`flex w-full cursor-pointer items-start gap-2.5 px-3.5 py-2.5 transition-colors ${
                      isUr ? 'text-right' : 'text-left'
                    } ${
                      isSelected
                        ? 'bg-primary/12 text-primary'
                        : 'text-foreground hover:bg-surface/80'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 min-w-[26px] shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
                        isSelected
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {entry.chapterNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-xs font-semibold leading-snug ${
                          isUr ? 'font-urdu text-sm' : ''
                        }`}
                      >
                        {entry.title}
                      </span>
                      {(entry.dateLabel || entry.hijriDate) && (
                        <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                          {[entry.dateLabel, entry.hijriDate].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Active Chapter Reader */}
        <article ref={readerTopRef} dir={dir} className="noor-card min-w-0 p-3.5 sm:p-4 md:p-6">
          {loadingChapters || !activeChapter ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              <i className="ri-loader-4-line mr-2 inline-block animate-spin text-primary" />
              {isUr ? 'باب لوڈ ہو رہا ہے...' : 'Loading chapter...'}
            </div>
          ) : (
            <div>
              {/* Chapter Header & Bookmark */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-bold text-primary">
                      {activeChapter.periodLabel}
                    </span>
                    <span className="noor-pill">
                      {isUr
                        ? `باب ${activeChapter.chapterNumber} / ${currentToc.length}`
                        : `Chapter ${activeChapter.chapterNumber} / ${currentToc.length}`}
                    </span>
                    {activeChapter.dateLabel && (
                      <span className="noor-pill">{activeChapter.dateLabel}</span>
                    )}
                    {activeChapter.hijriDate && (
                      <span className="noor-pill">{activeChapter.hijriDate}</span>
                    )}
                  </div>

                  <h2
                    className={`mt-2.5 font-bold leading-relaxed text-foreground ${
                      isUr ? 'font-urdu text-xl md:text-2xl' : 'font-display text-lg md:text-2xl'
                    }`}
                  >
                    {activeChapter.title}
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-1.5" data-seerah-menu-container>
                  <button
                    type="button"
                    onClick={() => {
                      const excerpt = activeChapter.sections
                        ?.flatMap((s) => s.paragraphs)
                        .slice(0, 2)
                        .join('\n\n');
                      openSaveModal({
                        canonicalKey: seerahCanonicalKey,
                        kind: 'seerah',
                        title: `${meta.titles.en} · Ch. ${activeChapter.chapterNumber}`,
                        titleUr: `${meta.titles.ur} · باب ${activeChapter.chapterNumber}`,
                        subtitle: activeChapter.title,
                        arabicText: activeChapter.arabicReference || undefined,
                        urduText: effectiveLang === 'ur' ? excerpt || undefined : undefined,
                        englishText: effectiveLang !== 'ur' ? excerpt || undefined : undefined,
                        reference: activeChapter.dateLabel || meta.periodBadge[effectiveLang],
                        href: `/library/seerah/${meta.id}?ch=${activeChapter.chapterNumber}`,
                      });
                    }}
                    className={`noor-btn-ghost !py-1.5 !px-3 !text-xs ${
                      chapterSaved ? 'border-primary/50 bg-primary/10 text-primary' : ''
                    }`}
                  >
                    <i className={chapterSaved ? 'ri-bookmark-fill' : 'ri-bookmark-line'} />
                    {chapterSaved
                      ? isUr
                        ? 'محفوظ ہے'
                        : 'Saved'
                      : isUr
                        ? 'مجموعہ میں محفوظ کریں'
                        : 'Save'}
                  </button>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuKey((prev) => (prev === 'chapter' ? null : 'chapter'))
                      }
                      aria-haspopup="menu"
                      aria-expanded={openMenuKey === 'chapter'}
                      aria-label={isUr ? 'آخری مطالعہ کے اختیارات' : 'Chapter Last Seen options'}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface/80 text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
                    >
                      <i className="ri-more-2-fill text-base" />
                    </button>

                    {openMenuKey === 'chapter' && (
                      <div
                        role="menu"
                        className="animate-pop absolute right-0 top-[calc(100%+6px)] z-30 w-56 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card p-1.5 shadow-lift rtl:left-0 rtl:right-auto"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleSetSeerahManualLastSeen()}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors hover:bg-muted rtl:text-right ${
                            seerahLastSeenInfo.isManual &&
                            seerahLastSeenInfo.manual?.bookId === meta.id &&
                            seerahLastSeenInfo.manual?.chapterNumber === activeChapter.chapterNumber
                              ? 'bg-primary/10 text-primary'
                              : 'text-foreground'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <i className="ri-pushpin-2-line text-sm text-primary" />
                            <span>
                              {isUr ? 'آخری مطالعہ سیٹ کریں' : 'Set as Last Seen'}
                            </span>
                          </span>
                          {seerahLastSeenInfo.isManual &&
                            seerahLastSeenInfo.manual?.bookId === meta.id &&
                            seerahLastSeenInfo.manual?.chapterNumber ===
                              activeChapter.chapterNumber && (
                              <i className="ri-check-line text-sm text-primary" />
                            )}
                        </button>

                        {seerahLastSeenInfo.isManual && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleUseSeerahAutoLastSeen}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-primary transition-colors hover:bg-primary/10 rtl:text-right"
                          >
                            <i className="ri-refresh-line text-sm" />
                            <span>
                              {isUr
                                ? 'خودکار آخری مطالعہ استعمال کریں'
                                : 'Use Automatic Last Seen'}
                            </span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Chapter Body */}
              <div className="mt-5 space-y-6">
                {activeChapter.sections.map((sec, sIdx) => {
                  const secMenuKey = `sec-${sIdx}`;
                  const secPinned =
                    seerahLastSeenInfo.isManual &&
                    seerahLastSeenInfo.manual?.bookId === meta.id &&
                    seerahLastSeenInfo.manual?.chapterNumber === activeChapter.chapterNumber &&
                    seerahLastSeenInfo.manual?.sectionIndex === sIdx;
                  return (
                    <section key={sIdx} id={`seerah-sec-${sIdx}`} className="scroll-mt-24 space-y-3">
                      {sec.heading && (
                        <div className="space-y-1">
                          <div
                            className={`flex items-center justify-between gap-2 rounded-xl bg-primary/8 px-3.5 py-2 ${
                              isUr
                                ? 'border-r-4 border-primary'
                                : 'border-l-4 border-primary'
                            }`}
                          >
                            <h3
                              className={`min-w-0 flex-1 font-bold leading-relaxed text-primary ${
                                isUr ? 'font-urdu text-base' : 'text-sm md:text-base'
                              }`}
                            >
                              {sec.heading}
                            </h3>

                            <div className="relative shrink-0" data-seerah-menu-container>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenMenuKey((prev) => (prev === secMenuKey ? null : secMenuKey))
                                }
                                aria-haspopup="menu"
                                aria-expanded={openMenuKey === secMenuKey}
                                aria-label={isUr ? 'سیکشن کے اختیارات' : 'Section options'}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-primary/80 transition-colors hover:bg-primary/15 hover:text-primary"
                              >
                                <i className="ri-more-2-fill text-sm" />
                              </button>

                              {openMenuKey === secMenuKey && (
                                <div
                                  role="menu"
                                  className="animate-pop absolute right-0 top-[calc(100%+4px)] z-30 w-56 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card p-1.5 shadow-lift rtl:left-0 rtl:right-auto"
                                >
                                  <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => handleSetSeerahManualLastSeen(sIdx)}
                                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors hover:bg-muted rtl:text-right ${
                                      secPinned ? 'bg-primary/10 text-primary' : 'text-foreground'
                                    }`}
                                  >
                                    <span className="flex items-center gap-2">
                                      <i className="ri-pushpin-2-line text-sm text-primary" />
                                      <span>
                                        {isUr ? 'آخری مطالعہ سیٹ کریں' : 'Set as Last Seen'}
                                      </span>
                                    </span>
                                    {secPinned && <i className="ri-check-line text-sm text-primary" />}
                                  </button>

                                  {seerahLastSeenInfo.isManual && (
                                    <button
                                      type="button"
                                      role="menuitem"
                                      onClick={handleUseSeerahAutoLastSeen}
                                      className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-primary transition-colors hover:bg-primary/10 rtl:text-right"
                                    >
                                      <i className="ri-refresh-line text-sm" />
                                      <span>
                                        {isUr
                                          ? 'خودکار آخری مطالعہ استعمال کریں'
                                          : 'Use Automatic Last Seen'}
                                      </span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          {(sec.dateLabel || sec.hijriDate) && (
                            <div className="flex flex-wrap items-center gap-1.5 px-1 text-[10px] text-muted-foreground">
                              {sec.dateLabel && (
                                <span className="rounded-md bg-muted px-2 py-0.5 font-medium">
                                  {sec.dateLabel}
                                </span>
                              )}
                              {sec.hijriDate && (
                                <span className="rounded-md bg-muted px-2 py-0.5 font-medium">
                                  {sec.hijriDate}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Preserved Original Arabic Quotation */}
                      {sec.arabicQuote && (
                        <div className="ayah-frame !p-3.5" dir="rtl">
                          <p className="font-arabic text-right text-base leading-[2.1] text-foreground md:text-lg">
                            {sec.arabicQuote.text}
                          </p>
                          {sec.arabicQuote.reference && (
                            <p className="mt-1.5 text-right text-[11px] text-primary">
                              <MixedArabicText text={sec.arabicQuote.reference} />
                            </p>
                          )}
                        </div>
                      )}

                      {sec.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          id={`seerah-sec-${sIdx}-p-${pIdx}`}
                          className={
                            isUr
                              ? 'font-urdu text-right leading-[2.3] text-foreground'
                              : 'text-left leading-[1.85] text-foreground'
                          }
                          style={{
                            fontSize: `${readingSize}px`,
                          }}
                        >
                          {isUr ? para : <MixedArabicText text={para} />}
                        </p>
                      ))}

                      {sec.notes && (
                        <div
                          className={`noor-inset px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground ${
                            isUr ? 'font-urdu text-right text-sm leading-[2.2]' : ''
                          }`}
                          dir={isUr ? 'rtl' : undefined}
                        >
                          <span className="font-bold text-primary">
                            {isUr ? 'توضیح: ' : effectiveLang === 'roman' ? 'Wazahat: ' : 'Note: '}
                          </span>
                          {isUr ? sec.notes : <MixedArabicText text={sec.notes} />}
                        </div>
                      )}

                      {sec.sourceRef && (
                        <p className="text-[11px] text-muted-foreground">
                          <i className="ri-book-2-line mr-1 text-primary" />
                          {sec.sourceRef}
                        </p>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Attribution Footer & Previous / Next Chapter Navigation */}
              <div className="mt-8 border-t border-border/80 pt-4">
                {activeChapter.sourceAttribution && (
                  <p className="mb-4 text-[11px] text-muted-foreground">
                    <i className="ri-shield-check-line mr-1 text-primary" />
                    {activeChapter.sourceAttribution}
                  </p>
                )}

                <div className="flex flex-col items-stretch justify-between gap-2 min-[420px]:flex-row min-[420px]:items-center">
                  <button
                    type="button"
                    disabled={!prevEntry}
                    onClick={() => prevEntry && handleSelectChapter(prevEntry.chapterNumber)}
                    className="noor-btn-ghost w-full !py-2 !px-3.5 !text-xs disabled:opacity-40 min-[420px]:w-auto min-[420px]:max-w-[48%]"
                  >
                    <i className="ri-arrow-left-line shrink-0 rtl:rotate-180" />
                    <span className="truncate">
                      {prevEntry
                        ? `${isUr ? 'پچھلا' : effectiveLang === 'roman' ? 'Pichhla' : 'Prev'}: ${prevEntry.title}`
                        : isUr
                          ? 'پہلا باب'
                          : 'First Chapter'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={!nextEntry}
                    onClick={() => nextEntry && handleSelectChapter(nextEntry.chapterNumber)}
                    className="noor-btn-primary w-full !py-2 !px-3.5 !text-xs disabled:opacity-40 min-[420px]:w-auto min-[420px]:max-w-[48%]"
                  >
                    <span className="truncate">
                      {nextEntry
                        ? `${isUr ? 'اگلا' : effectiveLang === 'roman' ? 'Agla' : 'Next'}: ${nextEntry.title}`
                        : isUr
                          ? 'آخری باب'
                          : 'Last Chapter'}
                    </span>
                    <i className="ri-arrow-right-line shrink-0 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
