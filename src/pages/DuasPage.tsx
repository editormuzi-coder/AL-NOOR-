import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import type { DuaCategory, DuaItem, DuaSubcategory } from '@/src/data/coreMeta';
import {
  performSmartBack,
  restoreSubViewScroll,
  saveSubViewScroll,
  useBackHandler,
} from '@/src/lib/backNavigation';
import { getSyncBundledDuasDataset, loadMasnoonDuasDataset } from '@/src/lib/duasData';
import { buildDuaCardPayload } from '@/src/lib/cardStudioLibraryHelpers';
import { persistCardStudioSessionPayload } from '@/src/lib/cardStudioTypes';
import { useStoredState } from '@/src/lib/storage';

interface DuasReaderSettings {
  headingLang: 'en' | 'ur';
  uiLang?: 'en' | 'ur';
  translationLang: 'en' | 'ur';
  arabicSize: number;
  translationSize: number;
}

const PAGE_BATCH_SIZE = 60;

function toEnglishDigits(text: string): string {
  return text
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0));
}

function normalizeSearchText(text: string): string {
  return text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[آأإٱ]/g, 'ا')
    .replace(/[ىيی]/g, 'ي')
    .replace(/[ةهہ]/g, 'ه')
    .replace(/[كک]/g, 'ك')
    .trim()
    .toLowerCase();
}

export function DuasPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const targetDuaId = searchParams.get('id');
  const { lang, dir, settings, showToast } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();

  const initialUiLang: 'en' | 'ur' = lang === 'ur' ? 'ur' : 'en';
  const [duasSettings, setDuasSettings] = useStoredState<DuasReaderSettings>(
    'alnoor:duas-reader-settings-v1',
    {
      headingLang: initialUiLang,
      translationLang: initialUiLang,
      arabicSize: Math.min(46, Math.max(18, settings.arabicSize || 26)),
      translationSize: Math.min(28, Math.max(12, settings.translationSize || 16)),
    }
  );

  const [dataset, setDataset] = useState<{
    categories: DuaCategory[];
    subcategories: DuaSubcategory[];
    items: DuaItem[];
    loadedFull: boolean;
  }>(() => {
    const sync = getSyncBundledDuasDataset();
    return {
      categories: sync.categories,
      subcategories: sync.subcategories,
      items: sync.items,
      loadedFull: false,
    };
  });
  const [loadError, setLoadError] = useState(false);

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useBackHandler(settingsOpen, () => setSettingsOpen(false));
  useBackHandler(
    !settingsOpen && Boolean(selectedSubcategoryId) && !query.trim(),
    () => {
      const catId = selectedCategoryId;
      setSelectedSubcategoryId(null);
      setExpanded(null);
      if (catId) restoreSubViewScroll(`duas:cat:${catId}`);
    }
  );
  useBackHandler(
    !settingsOpen && Boolean(selectedCategoryId) && !selectedSubcategoryId && !query.trim(),
    () => {
      setSelectedCategoryId(null);
      setExpanded(null);
      restoreSubViewScroll('duas:root');
    }
  );

  useEffect(() => {
    let active = true;
    loadMasnoonDuasDataset()
      .then((res) => {
        if (!active) return;
        setDataset({
          categories: res.categories,
          subcategories: res.subcategories,
          items: res.items,
          loadedFull: res.items.length > 0,
        });
        setLoadError(false);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!targetDuaId || !dataset.items.length) return;
    let preferredCat: string | null = null;
    let foundItem = dataset.items.find((d) => d.id === targetDuaId);
    if (!foundItem && targetDuaId.includes('--')) {
      const [legacyCat, legacySlug] = targetDuaId.split('--');
      foundItem = dataset.items.find((d) => d.id === legacySlug || d.canonicalId === legacySlug);
      if (foundItem) preferredCat = legacyCat || null;
    }
    if (!foundItem) return;
    const itemCats = foundItem.categories?.length ? foundItem.categories : [foundItem.category];
    let targetCat =
      preferredCat && itemCats.includes(preferredCat) ? preferredCat : foundItem.category;
    let targetSub: string | null = null;
    if (preferredCat && !itemCats.includes(preferredCat)) {
      const matchedSub = dataset.subcategories.find((s) => String(s.id) === preferredCat);
      if (matchedSub?.categoryId && itemCats.includes(matchedSub.categoryId)) {
        targetCat = matchedSub.categoryId;
        targetSub = String(matchedSub.id);
      }
    }
    if (!targetSub) {
      const placement = foundItem.placements?.find((p) => p.categoryId === targetCat);
      if (placement?.subcategoryId) {
        targetSub = placement.subcategoryId;
      } else {
        const subInCat = dataset.subcategories.find(
          (s) =>
            (s.categoryId || s.category) === targetCat &&
            (foundItem.subcategories ?? []).includes(String(s.id))
        );
        if (subInCat) targetSub = String(subInCat.id);
      }
    }
    setQuery('');
    setSelectedCategoryId(targetCat);
    setSelectedSubcategoryId(targetSub);
    setExpanded(foundItem.id);
    const listItems = dataset.items.filter((d) =>
      targetSub
        ? (d.subcategories ?? []).includes(targetSub)
        : (d.categories?.length ? d.categories : [d.category]).includes(targetCat)
    );
    const itemIdx = listItems.findIndex((d) => d.id === foundItem.id);
    setVisibleLimit((prev) => Math.max(prev, (itemIdx >= 0 ? itemIdx : 0) + 10));
    const timer = window.setTimeout(() => {
      document.getElementById(`dua-entry-${foundItem.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [targetDuaId, dataset.items, dataset.subcategories]);

  useEffect(() => {
    setVisibleLimit(PAGE_BATCH_SIZE);
  }, [query, selectedCategoryId, selectedSubcategoryId]);

  const rawHeadingSetting = duasSettings.headingLang ?? duasSettings.uiLang;
  const headingLang: 'en' | 'ur' = rawHeadingSetting === 'ur' ? 'ur' : 'en';
  const appUiLang: 'en' | 'ur' = lang === 'ur' ? 'ur' : 'en';
  const translationLang: 'en' | 'ur' = duasSettings.translationLang === 'ur' ? 'ur' : 'en';
  const arabicSize = Math.min(46, Math.max(18, Number(duasSettings.arabicSize) || 26));
  const translationSize = Math.min(28, Math.max(12, Number(duasSettings.translationSize) || 16));

  const categoryMap = useMemo(
    () => new Map(dataset.categories.map((c) => [c.id, c])),
    [dataset.categories]
  );

  const subcategoryMap = useMemo(
    () => new Map(dataset.subcategories.map((s) => [String(s.id), s])),
    [dataset.subcategories]
  );

  const subcategoriesByCat = useMemo(() => {
    const map = new Map<string, DuaSubcategory[]>();
    for (const sub of dataset.subcategories) {
      const parentId = sub.categoryId || sub.category;
      if (!parentId) continue;
      const list = map.get(parentId) ?? [];
      list.push(sub);
      map.set(parentId, list);
    }
    return map;
  }, [dataset.subcategories]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of dataset.items) {
      const linkedCats = Array.from(
        new Set(item.categories?.length ? item.categories : [item.category])
      );
      for (const catId of linkedCats) {
        counts.set(catId, (counts.get(catId) ?? 0) + 1);
      }
    }
    return counts;
  }, [dataset.items]);

  const subcategoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of dataset.items) {
      const linkedSubs = Array.from(new Set(item.subcategories ?? []));
      for (const subId of linkedSubs) {
        counts.set(subId, (counts.get(subId) ?? 0) + 1);
      }
    }
    return counts;
  }, [dataset.items]);

  const activeCategory = selectedCategoryId ? categoryMap.get(selectedCategoryId) ?? null : null;
  const activeCategorySubcategories = activeCategory
    ? subcategoriesByCat.get(activeCategory.id) ?? []
    : [];
  const activeSubcategory = selectedSubcategoryId
    ? subcategoryMap.get(selectedSubcategoryId) ?? null
    : null;
  const showingSubcategoryHub =
    !deferredQuery.trim() &&
    Boolean(activeCategory) &&
    activeCategorySubcategories.length > 0 &&
    !activeSubcategory;

  const isSearching = deferredQuery.trim().length > 0;

  const filtered = useMemo(() => {
    const rawQ = deferredQuery.trim();
    if (!rawQ) {
      if (selectedSubcategoryId) {
        return dataset.items.filter((d) =>
          (d.subcategories ?? []).includes(selectedSubcategoryId)
        );
      }
      if (selectedCategoryId) {
        return dataset.items.filter((d) =>
          (d.categories?.length ? d.categories : [d.category]).includes(selectedCategoryId)
        );
      }
      return dataset.items;
    }

    const qLower = rawQ.toLowerCase();
    const qNorm = normalizeSearchText(rawQ);

    return dataset.items.filter((d) => {
      const catIds = [d.category, ...(d.categories ?? [])];
      const catMatch = catIds.some((id) => {
        const meta = categoryMap.get(id);
        if (!meta) return false;
        return (
          meta.name.toLowerCase().includes(qLower) ||
          meta.nameUr.includes(rawQ) ||
          normalizeSearchText(meta.nameUr).includes(qNorm)
        );
      });

      const subIds = [
        ...(d.subcategoryId != null ? [String(d.subcategoryId)] : []),
        ...(d.subcategories ?? []),
      ];
      const subMatch = subIds.some((id) => {
        const subMeta = subcategoryMap.get(id);
        if (!subMeta) return false;
        return (
          subMeta.name.toLowerCase().includes(qLower) ||
          subMeta.nameUr.includes(rawQ) ||
          normalizeSearchText(subMeta.nameUr).includes(qNorm)
        );
      });

      return (
        catMatch ||
        subMatch ||
        d.title.toLowerCase().includes(qLower) ||
        d.en.toLowerCase().includes(qLower) ||
        d.ref.toLowerCase().includes(qLower) ||
        Boolean(d.authenticity && d.authenticity.toLowerCase().includes(qLower)) ||
        Boolean(d.introEn && d.introEn.toLowerCase().includes(qLower)) ||
        Boolean(d.variantLabel && d.variantLabel.toLowerCase().includes(qLower)) ||
        Boolean(d.variantLabelUr && d.variantLabelUr.includes(rawQ)) ||
        d.titleUr.includes(rawQ) ||
        Boolean(d.titleAr && (d.titleAr.includes(rawQ) || normalizeSearchText(d.titleAr).includes(qNorm))) ||
        d.ar.includes(rawQ) ||
        d.ur.includes(rawQ) ||
        Boolean(d.refUr && (d.refUr.includes(rawQ) || normalizeSearchText(d.refUr).includes(qNorm))) ||
        Boolean(d.introAr && (d.introAr.includes(rawQ) || normalizeSearchText(d.introAr).includes(qNorm))) ||
        Boolean(d.introUr && (d.introUr.includes(rawQ) || normalizeSearchText(d.introUr).includes(qNorm))) ||
        normalizeSearchText(d.ar).includes(qNorm) ||
        normalizeSearchText(d.ur).includes(qNorm) ||
        normalizeSearchText(d.titleUr).includes(qNorm) ||
        normalizeSearchText(d.ref).includes(qNorm)
      );
    });
  }, [deferredQuery, selectedCategoryId, selectedSubcategoryId, dataset.items, categoryMap, subcategoryMap]);

  const visibleItems = useMemo(
    () => filtered.slice(0, visibleLimit),
    [filtered, visibleLimit]
  );

  const labels = appUiLang === 'ur'
    ? {
        back: 'واپس',
        settings: 'ترتیبات',
        searchPlaceholder: 'دعا، عنوان، عربی، ترجمہ یا زمرہ تلاش کریں…',
        clear: 'صاف کریں',
        noResults: 'کوئی دعا نہیں ملی۔ تلاش کے الفاظ تبدیل کریں۔',
        pendingRef: 'حوالہ تصدیق طلب',
        pendingRefDetail: 'اس اندراج کے ماخذ میں قرآن یا حدیث کا حوالہ درج نہیں ہے۔',
        save: 'محفوظ کریں',
        saved: 'محفوظ',
        copy: 'کاپی',
        copied: 'کاپی ہو گیا',
        createCard: 'کارڈ بنائیں',
        bookmarkAdded: 'بک مارک میں محفوظ ہو گیا',
        bookmarkRemoved: 'بک مارک سے ہٹا دیا گیا',
        showMore: 'مزید دعائیں دیکھیں',
        settingsTitle: 'دعا ترتیبات',
        headingLanguage: 'عنوان کی زبان',
        transLanguage: 'ترجمہ کی زبان',
        arabicSizeLabel: 'عربی متن کا سائز',
        translationSizeLabel: 'ترجمے کا سائز',
        done: 'مکمل',
        contextLabel: 'ہدایت / پسِ منظر',
      }
    : {
        back: 'Back',
        settings: 'Settings',
        searchPlaceholder: 'Search Duas, titles, Arabic, translation, category…',
        clear: 'Clear',
        noResults: 'No matching supplications found.',
        pendingRef: 'Reference pending verification',
        pendingRefDetail: 'No source Quran or Hadith reference was listed in the source dataset for this entry.',
        save: 'Save',
        saved: 'Saved',
        copy: 'Copy',
        copied: 'Copied',
        createCard: 'Create Card',
        bookmarkAdded: 'Saved to bookmarks',
        bookmarkRemoved: 'Removed from bookmarks',
        showMore: 'Load more Duas',
        settingsTitle: 'Duas Settings',
        headingLanguage: 'Heading Language',
        transLanguage: 'Translation Language',
        arabicSizeLabel: 'Arabic Text Size',
        translationSizeLabel: 'Translation Text Size',
        done: 'Done',
        contextLabel: 'Context',
      };

  return (
    <div dir={dir} className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            if (isSearching) {
              setQuery('');
              return;
            }
            if (selectedSubcategoryId) {
              const catId = selectedCategoryId;
              setSelectedSubcategoryId(null);
              setExpanded(null);
              if (catId) restoreSubViewScroll(`duas:cat:${catId}`);
              return;
            }
            if (selectedCategoryId) {
              setSelectedCategoryId(null);
              setExpanded(null);
              restoreSubViewScroll('duas:root');
              return;
            }
            performSmartBack(navigate, '/library/duas', '/library');
          }}
          className="group flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface/70 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
            <i className="ri-arrow-left-line text-sm rtl:rotate-180" />
          </span>
          {labels.back}
        </button>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={settingsOpen}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface/85 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <i className="ri-settings-3-line text-sm text-primary" />
          <span>{labels.settings}</span>
        </button>
      </div>

      <div className="noor-card mb-3 p-2.5">
        <div className="relative">
          <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground rtl:left-auto rtl:right-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="noor-input pl-9 pr-9 rtl:pl-9 rtl:pr-9"
            aria-label={labels.searchPlaceholder}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={labels.clear}
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground rtl:left-2.5 rtl:right-auto"
            >
              <i className="ri-close-line text-sm" />
            </button>
          )}
        </div>
      </div>

      {loadError && !dataset.loadedFull && (
        <div className="noor-card mb-3 p-3 text-xs text-amber-600 dark:text-amber-400">
          {appUiLang === 'ur'
            ? 'مکمل دعا ڈیٹا لوڈ کرنے میں مسئلہ آیا؛ دستیاب مجموعہ دکھایا جا رہا ہے۔'
            : 'Showing bundled subset because the full local Dua dataset could not be loaded.'}
        </div>
      )}

      {!isSearching && !activeCategory ? (
        <section aria-label={headingLang === 'ur' ? 'مسنون دعاؤں کے زمرے' : 'Masnoon Dua Categories'} className="space-y-3">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {dataset.categories.map((cat) => {
              const count = categoryCounts.get(cat.id) ?? 0;
              const subCount = (subcategoriesByCat.get(cat.id) ?? []).length;
              const catLabel = headingLang === 'ur' ? (cat.nameUr || cat.name) : (cat.name || cat.nameUr);
              const countLabel =
                appUiLang === 'ur'
                  ? subCount > 0
                    ? `${subCount} ذیلی زمرے · ${count} ${count === 1 ? 'دعا' : 'دعائیں'}`
                    : `${count} ${count === 1 ? 'دعا' : 'دعائیں'}`
                  : subCount > 0
                    ? `${subCount} sections · ${count} ${count === 1 ? 'dua' : 'duas'}`
                    : `${count} ${count === 1 ? 'dua' : 'duas'}`;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    saveSubViewScroll('duas:root');
                    setSelectedCategoryId(cat.id);
                    setSelectedSubcategoryId(null);
                    setExpanded(null);
                    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className="noor-card group flex w-full min-w-0 cursor-pointer items-center gap-3 overflow-hidden p-3 text-left transition-colors hover:border-primary/45 sm:p-3.5 rtl:text-right"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform group-hover:scale-105">
                    <i className={`${cat.icon || 'ri-book-open-line'} text-lg`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      dir={headingLang === 'ur' ? 'rtl' : 'ltr'}
                      className={`block break-words text-sm font-semibold text-foreground ${
                        headingLang === 'ur' ? 'font-urdu leading-relaxed' : 'leading-snug'
                      }`}
                    >
                      {catLabel}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium text-muted-foreground tabular-nums">
                      {countLabel}
                    </span>
                  </span>
                  <i className="ri-arrow-right-s-line shrink-0 text-lg text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </button>
              );
            })}
          </div>
        </section>
      ) : showingSubcategoryHub && activeCategory ? (
        <section aria-label={headingLang === 'ur' ? activeCategory.nameUr : activeCategory.name} className="space-y-3">
          <div className="noor-card flex min-w-0 items-center gap-3 overflow-hidden p-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <i className={`${activeCategory.icon || 'ri-book-open-line'} text-lg`} />
            </span>
            <div className="min-w-0 flex-1">
              <h1
                dir={headingLang === 'ur' ? 'rtl' : 'ltr'}
                className={`break-words text-base font-bold text-foreground ${
                  headingLang === 'ur' ? 'font-urdu leading-relaxed' : 'leading-snug'
                }`}
              >
                {headingLang === 'ur'
                  ? activeCategory.nameUr || activeCategory.name
                  : activeCategory.name || activeCategory.nameUr}
              </h1>
              <p className="text-[11px] font-medium text-muted-foreground tabular-nums">
                {appUiLang === 'ur'
                  ? `${activeCategorySubcategories.length} ذیلی زمرے · ${categoryCounts.get(activeCategory.id) ?? 0} مصدقہ دعائیں`
                  : `${activeCategorySubcategories.length} sections · ${categoryCounts.get(activeCategory.id) ?? 0} verified duas`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activeCategorySubcategories.map((sub, idx) => {
              const subId = String(sub.id);
              const subDuaCount = subcategoryCounts.get(subId) ?? 0;
              const seqNumber = String(idx + 1).padStart(2, '0');
              const subLabel = headingLang === 'ur' ? (sub.nameUr || sub.name) : (sub.name || sub.nameUr);
              const subCountLabel =
                appUiLang === 'ur'
                  ? `${subDuaCount} ${subDuaCount === 1 ? 'مصدقہ دعا' : 'مصدقہ دعائیں'}`
                  : `${subDuaCount} ${subDuaCount === 1 ? 'verified dua' : 'verified duas'}`;
              return (
                <button
                  key={subId}
                  type="button"
                  onClick={() => {
                    if (activeCategory) saveSubViewScroll(`duas:cat:${activeCategory.id}`);
                    setSelectedSubcategoryId(subId);
                    setExpanded(null);
                    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className="noor-card group flex w-full min-w-0 cursor-pointer items-center gap-3 overflow-hidden p-3 text-left transition-colors hover:border-primary/45 sm:p-3.5 rtl:text-right"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-xs font-bold text-primary tabular-nums">
                    {seqNumber}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      dir={headingLang === 'ur' ? 'rtl' : 'ltr'}
                      className={`block break-words text-sm font-semibold text-foreground ${
                        headingLang === 'ur' ? 'font-urdu leading-relaxed' : 'leading-snug'
                      }`}
                    >
                      {subLabel}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium text-muted-foreground tabular-nums">
                      {subCountLabel}
                    </span>
                  </span>
                  <i className="ri-arrow-right-s-line shrink-0 text-lg text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="space-y-2.5">
          {!isSearching && activeCategory && (
            <div className="noor-card flex min-w-0 items-center gap-3 overflow-hidden p-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <i className={`${activeCategory.icon || 'ri-book-open-line'} text-lg`} />
              </span>
              <div className="min-w-0 flex-1">
                <h1
                  dir={headingLang === 'ur' ? 'rtl' : 'ltr'}
                  className={`break-words text-base font-bold text-foreground ${
                    headingLang === 'ur' ? 'font-urdu leading-relaxed' : 'leading-snug'
                  }`}
                >
                  {activeSubcategory
                    ? headingLang === 'ur'
                      ? activeSubcategory.nameUr || activeSubcategory.name
                      : activeSubcategory.name || activeSubcategory.nameUr
                    : headingLang === 'ur'
                      ? activeCategory.nameUr || activeCategory.name
                      : activeCategory.name || activeCategory.nameUr}
                </h1>
                <p className="text-[11px] font-medium text-muted-foreground tabular-nums">
                  {activeSubcategory
                    ? `${headingLang === 'ur' ? activeCategory.nameUr : activeCategory.name} · `
                    : ''}
                  {appUiLang === 'ur'
                    ? `${filtered.length} ${filtered.length === 1 ? 'مصدقہ دعا' : 'مصدقہ دعائیں'}`
                    : `${filtered.length} ${filtered.length === 1 ? 'verified dua' : 'verified duas'}`}
                </p>
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="noor-card p-6 text-center text-xs text-muted-foreground">
              {labels.noResults}
            </div>
          )}

          {visibleItems.map((dua, index) => {
            const isOpen = expanded === dua.id;
            const saved = isItemSaved(`dua:${dua.id}`);
            const seqNumber = String(index + 1).padStart(2, '0');
            const displayTitle =
              headingLang === 'ur' ? (dua.titleUr || dua.title) : (dua.title || dua.titleUr);
            const activePlacement = !isSearching
              ? dua.placements?.find(
                  (p) =>
                    (selectedSubcategoryId && p.subcategoryId === selectedSubcategoryId) ||
                    (!selectedSubcategoryId && selectedCategoryId && p.categoryId === selectedCategoryId)
                ) ??
                dua.placements?.find((p) => selectedCategoryId && p.categoryId === selectedCategoryId)
              : undefined;
            const rawRefSource =
              appUiLang === 'ur'
                ? (activePlacement?.refUr || activePlacement?.ref || dua.refUr || dua.ref || dua.refAr || '')
                : (activePlacement?.ref || dua.ref || dua.refUr || dua.refAr || '');
            const rawRef = rawRefSource ? toEnglishDigits(rawRefSource) : '';
            const displayRef = rawRef || labels.pendingRef;
            const displayAuth = activePlacement?.authenticity || dua.authenticity;
            const displayReps = activePlacement?.repetitions || dua.repetitions;
            const displayVariant =
              appUiLang === 'ur'
                ? (dua.variantLabelUr || dua.variantLabel)
                : (dua.variantLabel || dua.variantLabelUr);

            const primaryArabic = dua.ar.trim().length > 0 ? dua.ar : (dua.introAr ?? '');
            const hasArabic = primaryArabic.trim().length > 0;
            const selectedTranslation =
              translationLang === 'ur'
                ? (dua.ur.trim().length > 0 ? dua.ur : (dua.introUr ?? ''))
                : (dua.en.trim().length > 0 ? dua.en : (dua.introEn ?? ''));
            const placementContext =
              translationLang === 'ur' ? activePlacement?.contextUr : activePlacement?.contextEn;
            const contextIntro =
              dua.ar.trim().length > 0
                ? (placementContext || (translationLang === 'ur' ? dua.introUr : dua.introEn))
                : undefined;

            return (
              <article
                key={dua.id}
                id={`dua-entry-${dua.id}`}
                className="noor-card ayah-card-optimize min-w-0 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : dua.id)}
                  aria-expanded={isOpen}
                  className="flex w-full min-w-0 cursor-pointer items-center gap-3 p-3 sm:p-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-xs font-bold text-primary tabular-nums">
                    {seqNumber}
                  </span>
                  <span className="min-w-0 flex-1 text-left rtl:text-right">
                    <span
                      dir={headingLang === 'ur' ? 'rtl' : 'ltr'}
                      className={`block break-words text-sm font-semibold text-foreground ${
                        headingLang === 'ur' ? 'font-urdu leading-relaxed' : 'leading-snug'
                      }`}
                    >
                      {displayTitle}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-muted-foreground tabular-nums">
                      {displayRef}
                    </span>
                  </span>
                  <i
                    className={`${
                      isOpen ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
                    } shrink-0 text-lg text-muted-foreground`}
                  />
                </button>

                {isOpen && (
                  <div className="animate-pop min-w-0 border-t border-border/60 px-3 pb-3.5 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3">
                    {contextIntro && (
                      <p
                        dir={translationLang === 'ur' ? 'rtl' : 'ltr'}
                        className={`mb-2 break-words text-xs text-muted-foreground ${
                          translationLang === 'ur' ? 'font-urdu urdu-line' : 'leading-relaxed'
                        }`}
                      >
                        {contextIntro}
                      </p>
                    )}

                    {hasArabic && (
                      <>
                        <p
                          className="font-arabic break-words text-right leading-[2.3] text-foreground"
                          style={{ fontSize: `${arabicSize}px` }}
                          dir="rtl"
                        >
                          {primaryArabic}
                        </p>
                        <div className="ornament-divider my-3" />
                      </>
                    )}

                    {selectedTranslation && (
                      <p
                        className={`break-words text-muted-foreground ${
                          translationLang === 'ur'
                            ? 'font-urdu urdu-line'
                            : 'leading-relaxed'
                        }`}
                        style={{ fontSize: `${translationSize}px` }}
                        dir={translationLang === 'ur' ? 'rtl' : 'ltr'}
                      >
                        {selectedTranslation}
                      </p>
                    )}

                    <div className="mt-3 min-w-0 rounded-xl border border-border/70 bg-surface/65 px-3 py-2 text-[11px] text-muted-foreground">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="min-w-0 break-words font-semibold text-foreground tabular-nums">
                          {displayRef}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {displayReps && (
                            <span className="shrink-0 rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-semibold text-foreground tabular-nums">
                              {displayReps}
                            </span>
                          )}
                          {displayAuth && (
                            <span className="shrink-0 rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                              {displayAuth}
                            </span>
                          )}
                        </div>
                      </div>
                      {(displayVariant || activePlacement?.inBookRef || dua.inBookRef || dua.gradingDetail) && (
                        <p className="mt-1 break-words text-[10px] text-muted-foreground tabular-nums">
                          {[displayVariant, activePlacement?.inBookRef || dua.inBookRef, dua.gradingDetail]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {Array.isArray(dua.altRefs) && dua.altRefs.length > 0 && (
                        <p className="mt-0.5 break-words text-[10px] text-muted-foreground tabular-nums">
                          {appUiLang === 'ur' ? 'دیگر حوالے: ' : 'Also in: '}
                          {dua.altRefs.join(' · ')}
                        </p>
                      )}
                      {dua.needsReferenceVerification && (
                        <p className="mt-0.5 text-[10px] text-amber-600 dark:text-amber-400">
                          {labels.pendingRefDetail}
                        </p>
                      )}
                    </div>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        openSaveModal({
                          canonicalKey: `dua:${dua.id}`,
                          kind: 'dua',
                          title: dua.title || dua.titleUr,
                          titleUr: dua.titleUr || dua.title,
                          subtitle: displayRef,
                          arabicText: primaryArabic || undefined,
                          urduText: dua.ur.trim() || dua.introUr || undefined,
                          englishText: dua.en.trim() || dua.introEn || undefined,
                          reference: rawRef || undefined,
                          href: `/library/duas?id=${encodeURIComponent(dua.id)}`,
                        })
                      }
                      className={`noor-btn !px-3 !py-1.5 !text-[11px] ${
                        saved
                          ? 'noor-btn-selected'
                          : 'border border-border bg-surface/60'
                      }`}
                    >
                      <i className={saved ? 'ri-bookmark-fill' : 'ri-bookmark-line'} />{' '}
                      {saved ? labels.saved : labels.save}
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const parts = [
                            primaryArabic,
                            selectedTranslation,
                            rawRef ? `— ${rawRef}` : '',
                          ].filter(Boolean);
                          await navigator.clipboard.writeText(parts.join('\n'));
                        } catch {
                          // ignore
                        }
                        showToast(labels.copied);
                      }}
                      className="noor-btn-ghost !px-3 !py-1.5 !text-[11px]"
                    >
                      <i className="ri-file-copy-line" /> {labels.copy}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const payload = buildDuaCardPayload({
                          dua,
                          categories: dataset.categories,
                          subcategories: dataset.subcategories,
                          translationLang,
                        });
                        persistCardStudioSessionPayload(payload);
                        navigate('/features/card-studio', {
                          state: { cardPayload: payload },
                        });
                      }}
                      className="noor-btn-ghost !px-3 !py-1.5 !text-[11px] text-primary"
                    >
                      <i className="ri-gallery-line" /> {labels.createCard}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {filtered.length > visibleLimit && (
          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + PAGE_BATCH_SIZE)}
              className="noor-btn-ghost border border-border !px-4 !py-2 !text-xs font-semibold"
            >
              <i className="ri-arrow-down-line text-primary" />
              <span>
                {labels.showMore} ({filtered.length - visibleLimit})
              </span>
            </button>
          </div>
        )}
        </div>
      )}

      {settingsOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
            onClick={() => setSettingsOpen(false)}
            role="presentation"
          >
            <div
              dir={dir}
              role="dialog"
              aria-modal="true"
              aria-label={labels.settingsTitle}
              className="max-h-full w-full max-w-sm animate-pop overflow-y-auto overscroll-contain rounded-card border border-border bg-card p-3.5 shadow-lift sm:p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <i className="ri-settings-3-line text-base" />
                  </span>
                  <h2 className="truncate text-sm font-bold text-foreground">
                    {labels.settingsTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label={labels.done}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="space-y-3">
                {/* 1. Heading Language (controls ONLY Dua headings) */}
                <div>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {labels.headingLanguage}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      { id: 'en' as const, label: 'English' },
                      { id: 'ur' as const, label: 'اردو (Urdu)' },
                    ]).map((opt) => {
                      const active = headingLang === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setDuasSettings((prev) => ({
                              ...prev,
                              headingLang: opt.id,
                            }))
                          }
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

                {/* 2. Dua Translation Language (independent of uiLang) */}
                <div>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {labels.transLanguage}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      { id: 'en' as const, label: 'English' },
                      { id: 'ur' as const, label: 'اردو (Urdu)' },
                    ]).map((opt) => {
                      const active = translationLang === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setDuasSettings((prev) => ({
                              ...prev,
                              translationLang: opt.id,
                            }))
                          }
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

                {/* 3. Arabic Text Size */}
                <div className="rounded-xl border border-border bg-surface/70 p-2.5">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label htmlFor="duas-arabic-size" className="text-xs font-bold text-foreground">
                      {labels.arabicSizeLabel}
                    </label>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                      {arabicSize}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          arabicSize: Math.max(18, (prev.arabicSize || 26) - 2),
                        }))
                      }
                      aria-label="Decrease Arabic Text Size"
                      className="flex h-7 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground hover:border-primary/50"
                    >
                      A-
                    </button>
                    <input
                      id="duas-arabic-size"
                      type="range"
                      min={18}
                      max={46}
                      step={1}
                      value={arabicSize}
                      onChange={(e) =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          arabicSize: Number(e.target.value),
                        }))
                      }
                      className="w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          arabicSize: Math.min(46, (prev.arabicSize || 26) + 2),
                        }))
                      }
                      aria-label="Increase Arabic Text Size"
                      className="flex h-7 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground hover:border-primary/50"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* 4. Translation Text Size */}
                <div className="rounded-xl border border-border bg-surface/70 p-2.5">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label htmlFor="duas-trans-size" className="text-xs font-bold text-foreground">
                      {labels.translationSizeLabel}
                    </label>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                      {translationSize}px
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          translationSize: Math.max(12, (prev.translationSize || 16) - 1),
                        }))
                      }
                      aria-label="Decrease Translation Text Size"
                      className="flex h-7 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground hover:border-primary/50"
                    >
                      A-
                    </button>
                    <input
                      id="duas-trans-size"
                      type="range"
                      min={12}
                      max={28}
                      step={1}
                      value={translationSize}
                      onChange={(e) =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          translationSize: Number(e.target.value),
                        }))
                      }
                      className="w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDuasSettings((prev) => ({
                          ...prev,
                          translationSize: Math.min(28, (prev.translationSize || 16) + 1),
                        }))
                      }
                      aria-label="Increase Translation Text Size"
                      className="flex h-7 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-xs font-bold text-foreground hover:border-primary/50"
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex justify-end border-t border-border/70 pt-3">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="noor-btn-primary !px-4 !py-1.5 !text-xs"
                >
                  {labels.done}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
