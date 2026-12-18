import { memo, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FiqhArticleView } from '@/src/components/fiqh/FiqhArticleView';
import { FiqhLanguageToggle } from '@/src/components/fiqh/FiqhLanguageToggle';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { getFiqhVerificationBadgeMeta } from '@/src/data/fiqh/helpers';
import {
  FIQH_MASTER_CATEGORIES,
  FIQH_TOPIC_CATALOG,
  findCatalogItemByIdOrLegacy,
  findCategoryById,
  loadFiqhArticleById,
} from '@/src/data/fiqhData';
import { useFiqhLang } from '@/src/hooks/useFiqhLang';
import type { FiqhArticle, FiqhTopicCatalogItem } from '@/src/types/fiqh';

function matchesSearch(item: FiqhTopicCatalogItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (item.title.en.toLowerCase().includes(q)) return true;
  if (item.title.ur.toLowerCase().includes(q)) return true;
  if (item.summary.en.toLowerCase().includes(q)) return true;
  if (item.summary.ur.toLowerCase().includes(q)) return true;
  if (item.keywords.some((kw) => kw.toLowerCase().includes(q))) return true;
  if (
    item.featuredQuestions?.some(
      (fq) => fq.en.toLowerCase().includes(q) || fq.ur.toLowerCase().includes(q)
    )
  ) {
    return true;
  }
  return false;
}

const TopicCatalogCard = memo(function TopicCatalogCard({
  item,
  categoryCode,
  categoryTitleEn,
  translateContent,
  showCategoryBadge = false,
}: {
  item: FiqhTopicCatalogItem;
  categoryCode?: string;
  categoryTitleEn?: string;
  translateContent: boolean;
  showCategoryBadge?: boolean;
}) {
  const isPublished = item.status === 'published';
  const badge = getFiqhVerificationBadgeMeta(item.researchStatus);
  return (
    <Link
      to={`/library/fiqh/${item.categoryId}/${item.id}`}
      dir="ltr"
      className="noor-card hadith-card-optimize group flex flex-col justify-between gap-2.5 p-3.5 transition-all hover:border-primary/60 hover:shadow-lift sm:p-4"
    >
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5" dir="ltr">
          {showCategoryBadge && categoryCode ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
              {categoryCode} · {categoryTitleEn}
            </span>
          ) : (
            <span />
          )}

          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${badge.cls}`}
          >
            <i className={badge.icon} />
            <span>{badge.shortLabel}</span>
          </span>
        </div>

        {/* Selectively translatable guide title */}
        <h3
          dir={translateContent ? 'rtl' : 'ltr'}
          className={`font-bold text-foreground transition-colors group-hover:text-primary ${
            translateContent
              ? 'font-urdu text-right text-base leading-[1.85]'
              : 'text-left text-sm leading-snug'
          }`}
        >
          {translateContent ? item.title.ur : item.title.en}
        </h3>

        {/* Selectively translatable explanatory description */}
        <p
          dir={translateContent ? 'rtl' : 'ltr'}
          className={`mt-1 line-clamp-2 text-muted-foreground ${
            translateContent
              ? 'font-urdu urdu-line text-right text-xs leading-[1.9]'
              : 'text-left text-[11px] leading-relaxed'
          }`}
        >
          {translateContent ? item.summary.ur : item.summary.en}
        </p>

        {/* Common question previews stay English on category pages */}
        {item.featuredQuestions && item.featuredQuestions.length > 0 && (
          <div className="mt-2 space-y-1" dir="ltr">
            {item.featuredQuestions.slice(0, 2).map((q, idx) => (
              <p key={idx} className="truncate text-left text-[11px] text-foreground/75">
                <i className="ri-question-line me-1 text-primary" />
                {q.en}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA always stays English */}
      <div
        dir="ltr"
        className="mt-1 flex items-center justify-between border-t border-border/50 pt-2 text-[11px] font-semibold text-primary"
      >
        <span>{isPublished ? 'Read Full Verified Guide' : 'View Status & Related Guide'}</span>
        <i className="ri-arrow-right-s-line text-base" />
      </div>
    </Link>
  );
});

// ============================================================================
// LEVEL 1: MAIN FIQHI MASAIL LIBRARY SCREEN (/library/fiqh) — ALWAYS ENGLISH
// ============================================================================
export function FiqhListPage() {
  const { items: savedCollectionItems } = useCollection();
  const { fiqhLang, setFiqhLang } = useFiqhLang();
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'published' | 'bookmarked'>('all');

  const categoryStats = useMemo(() => {
    const map = new Map<string, { total: number; published: number }>();
    for (const item of FIQH_TOPIC_CATALOG) {
      const cur = map.get(item.categoryId) ?? { total: 0, published: 0 };
      cur.total += 1;
      if (item.status === 'published') cur.published += 1;
      map.set(item.categoryId, cur);
    }
    return map;
  }, []);

  const totalPublished = useMemo(
    () => FIQH_TOPIC_CATALOG.filter((item) => item.status === 'published').length,
    []
  );

  const bookmarkedFiqhIds = useMemo(
    () =>
      new Set(
        savedCollectionItems
          .filter((item) => item.kind === 'fiqh')
          .map((item) => item.canonicalKey.replace(/^fiqh:/, ''))
      ),
    [savedCollectionItems]
  );

  const categoryById = useMemo(
    () => new Map(FIQH_MASTER_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const filteredTopics = useMemo(() => {
    const q = query.trim();
    const shouldListTopics = q.length > 0 || filterMode !== 'all';
    if (!shouldListTopics) return [];

    return FIQH_TOPIC_CATALOG.filter((item) => {
      if (filterMode === 'published' && item.status !== 'published') return false;
      if (filterMode === 'bookmarked' && !bookmarkedFiqhIds.has(item.id)) return false;
      if (!q) return true;
      if (matchesSearch(item, q)) return true;
      const cat = categoryById.get(item.categoryId);
      if (
        cat &&
        (cat.title.en.toLowerCase().includes(q.toLowerCase()) ||
          cat.title.ur.toLowerCase().includes(q.toLowerCase()) ||
          cat.subtitle.en.toLowerCase().includes(q.toLowerCase()) ||
          cat.subtitle.ur.toLowerCase().includes(q.toLowerCase()))
      ) {
        return true;
      }
      return false;
    });
  }, [query, filterMode, bookmarkedFiqhIds, categoryById]);

  const showSearchResults = query.trim().length > 0 || filterMode !== 'all';

  return (
    <div className="space-y-4 pb-6" dir="ltr">
      <PageHeader
        backTo="/library"
        backLabel="Back"
        actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
      />

      {/* Hero Banner — Always English */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              <i className="ri-scales-3-line" />
              Complete Fiqhi Masail Library (A to Z)
            </span>
            <h1 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
              Fiqhi Masail &amp; Islamic Jurisprudence
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Comprehensive educational guidance grounded in the Qur&apos;an, verified Sahih Hadith &amp; respectful juristic clarity
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-border/60 pt-3 text-center">
          <div className="rounded-xl bg-surface px-2 py-2">
            <p className="text-base font-bold text-primary">{FIQH_MASTER_CATEGORIES.length}</p>
            <p className="text-[10px] text-muted-foreground">Main Categories</p>
          </div>
          <div className="rounded-xl bg-surface px-2 py-2">
            <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
              {totalPublished}
            </p>
            <p className="text-[10px] text-muted-foreground">Verified Guides</p>
          </div>
          <div className="rounded-xl bg-surface px-2 py-2">
            <p className="text-base font-bold text-foreground">{FIQH_TOPIC_CATALOG.length}</p>
            <p className="text-[10px] text-muted-foreground">Catalogued Topics</p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative mt-3.5">
          <i className="ri-search-line pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any topic, question, or category (e.g. Wudu, Talaq, Zakat, Riba)..."
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <i className="ri-close-circle-line text-base" />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: 'All 20 Categories' },
            { id: 'published' as const, label: `Complete Verified Guides (${totalPublished})` },
            { id: 'bookmarked' as const, label: `Bookmarked (${bookmarkedFiqhIds.size})` },
          ].map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilterMode(chip.id)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                filterMode === chip.id
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-muted-foreground hover:text-foreground'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      {/* Search / Filtered Topics Results OR 20 Master Category Cards */}
      {showSearchResults ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Matching Masail ({filteredTopics.length})
            </h2>
            {filterMode !== 'all' && !query && (
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline"
              >
                View all 20 categories
              </button>
            )}
          </div>

          {filteredTopics.length === 0 ? (
            <div className="noor-card p-6 text-center">
              <i className="ri-search-eye-line text-3xl text-muted-foreground/60" />
              <p className="mt-2 text-sm text-muted-foreground">
                {filterMode === 'bookmarked'
                  ? 'No Fiqh Masail bookmarked yet.'
                  : 'No matching Fiqh topics found. Try a broader keyword.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTopics.map((item) => {
                const cat = categoryById.get(item.categoryId);
                return (
                  <TopicCatalogCard
                    key={item.id}
                    item={item}
                    categoryCode={cat?.code}
                    categoryTitleEn={cat?.title.en}
                    translateContent={false}
                    showCategoryBadge
                  />
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FIQH_MASTER_CATEGORIES.map((category) => {
            const stats = categoryStats.get(category.id) ?? { total: 0, published: 0 };
            return (
              <Link
                key={category.id}
                to={`/library/fiqh/${category.id}`}
                className="noor-card group flex flex-col justify-between gap-2.5 p-4 transition-all hover:border-primary/60 hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <i className={`${category.icon} text-lg`} />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        {stats.published} verified
                      </span>
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                        {category.code}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {category.title.en}
                  </h2>

                  <p className="font-urdu mt-0.5 text-[11px] text-muted-foreground/85" dir="rtl">
                    {category.title.ur}
                  </p>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {category.subtitle.en}
                  </p>
                </div>

                <div className="mt-1 flex items-center justify-between border-t border-border/50 pt-2.5 text-[11px] font-semibold text-primary">
                  <span>
                    {category.subcategories.length} sections · {stats.total} topics
                  </span>
                  <i className="ri-arrow-right-s-line text-base" />
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </div>
  );
}

// ============================================================================
// LEVEL 2: CATEGORY / SUBCATEGORIES SCREEN (+ LEGACY SLUG REDIRECTS)
// Category shell stays English; individual guide card titles/summaries follow selected lang
// ============================================================================
export function FiqhCategoryOrLegacyPage() {
  const { categoryOrLegacyId = '' } = useParams();
  const { fiqhLang, setFiqhLang, isUr } = useFiqhLang();
  const [inCatQuery, setInCatQuery] = useState('');
  const [onlyVerified, setOnlyVerified] = useState(false);

  const category = findCategoryById(categoryOrLegacyId);

  if (!category) {
    const legacyMatch = findCatalogItemByIdOrLegacy(categoryOrLegacyId);
    if (legacyMatch) {
      return <Navigate to={`/library/fiqh/${legacyMatch.categoryId}/${legacyMatch.id}`} replace />;
    }
    return (
      <div className="space-y-4 pb-6" dir="ltr">
        <PageHeader
          backTo="/library/fiqh"
          backLabel="Back"
          actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
        />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">
            Fiqh category could not be found.
          </p>
          <Link to="/library/fiqh" className="noor-btn-primary">
            Browse All Categories
          </Link>
        </div>
      </div>
    );
  }

  const categoryItems = FIQH_TOPIC_CATALOG.filter((item) => item.categoryId === category.id);
  const publishedCount = categoryItems.filter((item) => item.status === 'published').length;

  return (
    <div className="space-y-4 pb-6" dir="ltr">
      <PageHeader
        backTo="/library/fiqh"
        backLabel="Back"
        actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
      />

      {/* Breadcrumb — Always English */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
      >
        <Link to="/library/fiqh" className="hover:text-primary">
          Fiqhi Masail
        </Link>
        <i className="ri-arrow-right-s-line" />
        <span className="text-foreground/85">{category.title.en}</span>
      </nav>

      {/* Category Hero — Always English */}
      <header className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <i className={`${category.icon} text-lg`} />
            </span>
            <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
              Category {category.code}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
              {publishedCount} complete guides
            </span>
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-semibold text-muted-foreground">
              {categoryItems.length} topics
            </span>
          </div>
        </div>

        <h1 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">
          {category.title.en}
        </h1>

        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {category.subtitle.en}
        </p>

        {/* In-category search + verified toggle — Always English */}
        <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={inCatQuery}
              onChange={(e) => setInCatQuery(e.target.value)}
              placeholder="Filter topics in this category..."
              className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyVerified((prev) => !prev)}
            className={`shrink-0 cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              onlyVerified
                ? 'noor-btn-selected'
                : 'border-border bg-surface text-muted-foreground hover:text-foreground'
            }`}
          >
            <i className="ri-verified-badge-line me-1" />
            Verified guides only
          </button>
        </div>
      </header>

      {/* Subcategories — Headings/descriptions always English; guide cards use selective translation */}
      <div className="space-y-5">
        {category.subcategories.map((sub) => {
          const subItems = categoryItems.filter((item) => {
            if (item.subcategoryId !== sub.id) return false;
            if (onlyVerified && item.status !== 'published') return false;
            return matchesSearch(item, inCatQuery);
          });

          if (subItems.length === 0) return null;

          return (
            <section key={sub.id} className="space-y-2.5">
              <div className="border-b border-border/60 pb-2">
                <h2 className="text-sm font-bold text-foreground sm:text-base">
                  {sub.title.en}
                </h2>
                <p className="text-xs text-muted-foreground">{sub.description.en}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {subItems.map((item) => (
                  <TopicCatalogCard key={item.id} item={item} translateContent={isUr} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// LEVEL 3: COMPLETE INDIVIDUAL MASLA ARTICLE SCREEN (/library/fiqh/:cat/:id)
// ============================================================================
export function FiqhMaslaPage() {
  const { categoryId = '', maslaId = '' } = useParams();
  const { setLastRead } = useApp();
  const { fiqhLang, setFiqhLang, isUr, pick } = useFiqhLang();

  const catalogItem = findCatalogItemByIdOrLegacy(maslaId);
  const category =
    findCategoryById(categoryId) ??
    (catalogItem ? findCategoryById(catalogItem.categoryId) : undefined);

  const [article, setArticle] = useState<FiqhArticle | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!catalogItem || catalogItem.status !== 'published') {
      setArticle(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    void loadFiqhArticleById(catalogItem.id)
      .then((loaded) => {
        if (!active) return;
        setArticle(loaded);
        if (loaded && category) {
          setLastRead({
            id: `fiqh-${loaded.id}`,
            kind: 'fiqh',
            title: loaded.title.en,
            subtitle: loaded.title.ur,
            href: `/library/fiqh/${category.id}/${loaded.id}`,
            detail: category.title.en,
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [catalogItem, category, setLastRead]);

  const backLabel = isUr ? 'واپس' : 'Back';

  if (!catalogItem || !category) {
    return (
      <div className="space-y-4 pb-6" dir="ltr">
        <PageHeader
          backTo="/library/fiqh"
          backLabel={backLabel}
          actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
        />
        <div className="noor-card p-6 text-center">
          <p className="mb-4 text-sm font-semibold text-foreground">
            Requested Fiqh article was not found.
          </p>
          <Link to="/library/fiqh" className="noor-btn-primary">
            Back to Fiqhi Masail
          </Link>
        </div>
      </div>
    );
  }

  const backHref = `/library/fiqh/${category.id}`;
  const subcategory = category.subcategories.find((s) => s.id === catalogItem.subcategoryId);

  if (catalogItem.status === 'published') {
    if (loading || !article) {
      return (
        <div className="space-y-4 pb-6" dir="ltr">
          <PageHeader
            backTo={backHref}
            backLabel={backLabel}
            actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
          />
          <div className="noor-card flex min-h-[34vh] flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
            <p className="text-xs text-muted-foreground">
              Loading verified article &amp; references...
            </p>
          </div>
        </div>
      );
    }

    return (
      <div dir="ltr">
        <PageHeader
          backTo={backHref}
          backLabel={backLabel}
          actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
        />
        <FiqhArticleView
          article={article}
          category={category}
          subcategory={subcategory}
          fiqhLang={fiqhLang}
        />
      </div>
    );
  }

  // Queued / under-verification topic screen
  const relatedGuide = catalogItem.relatedPublishedId
    ? findCatalogItemByIdOrLegacy(catalogItem.relatedPublishedId)
    : undefined;
  const queuedBadge = getFiqhVerificationBadgeMeta(catalogItem.researchStatus);

  return (
    <div className="space-y-4 pb-6" dir="ltr">
      <PageHeader
        backTo={backHref}
        backLabel={backLabel}
        actions={<FiqhLanguageToggle value={fiqhLang} onChange={setFiqhLang} />}
      />

      {/* Breadcrumb — Always English */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
      >
        <Link to="/library/fiqh" className="hover:text-primary">
          Fiqhi Masail
        </Link>
        <i className="ri-arrow-right-s-line" />
        <Link to={backHref} className="hover:text-primary">
          {category.title.en}
        </Link>
        {subcategory && (
          <>
            <i className="ri-arrow-right-s-line" />
            <span>{subcategory.title.en}</span>
          </>
        )}
      </nav>

      <article className="noor-card p-5 sm:p-6">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${queuedBadge.cls}`}
        >
          <i className={queuedBadge.icon} />
          <span>{queuedBadge.shortLabel}</span>
        </span>

        <h1
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mt-3 font-bold text-foreground ${
            isUr
              ? 'font-urdu text-right text-xl leading-[1.95] sm:text-2xl'
              : 'text-left text-lg sm:text-xl'
          }`}
        >
          {pick(catalogItem.title)}
        </h1>

        <p
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mt-2 text-muted-foreground ${
            isUr
              ? 'font-urdu urdu-line text-right text-sm'
              : 'text-left text-xs leading-relaxed sm:text-sm'
          }`}
        >
          {pick(catalogItem.summary)}
        </p>

        <div className="mt-4 rounded-xl border border-border/70 bg-surface p-4">
          <p
            dir={isUr ? 'rtl' : 'ltr'}
            className={`text-foreground/90 ${
              isUr
                ? 'font-urdu urdu-line text-right text-sm'
                : 'text-left text-xs leading-relaxed sm:text-sm'
            }`}
          >
            {isUr
              ? 'اس ذیلی موضوع کے لیے مخصوص قرآنی آیات، احادیثِ مبارکہ اور تفصیلی سوالات کی علیحدہ دستاویزی تصدیق جاری ہے۔ النور میں کسی بھی غیر مصدقہ حوالہ یا نامکمل مضمون کو “مکمل” ظاہر نہیں کیا جاتا۔'
              : 'Detailed primary Qur’an, Hadith, and Q&A verification specifically for this sub-topic is currently queued. Al Noor never fabricates unverified Hadith numbers or presents partial drafts as complete.'}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5" dir="ltr">
          {relatedGuide && (
            <Link
              to={`/library/fiqh/${relatedGuide.categoryId}/${relatedGuide.id}`}
              className="noor-btn-primary !rounded-full !px-4 !py-2 !text-xs"
            >
              <i className="ri-verified-badge-line" />
              <span>Read Related Complete Guide: {relatedGuide.title.en}</span>
            </Link>
          )}

          <Link to={backHref} className="noor-btn-ghost !rounded-full !px-4 !py-2 !text-xs">
            <i className="ri-arrow-left-line" />
            <span>Back to Category Topics</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
