import { useEffect, useMemo, useRef, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import type { ExtendedSalahStep } from '@/src/data/extraNamazTypes';
import {
  SALAH_CATEGORY_CARDS,
  SALAH_GUIDE_STEP_IDS,
  type GuideId,
} from '@/src/data/salahGuideMeta';
import {
  TAHARAT_CATEGORY_CARDS,
  TAHARAT_GUIDE_STEP_IDS,
  type TaharatCategoryCard,
  type TaharatGuideId,
} from '@/src/data/taharatMeta';
import {
  HAJJ_CATEGORY_CARDS,
  HAJJ_UMRAH_STEP_IDS,
  UMRAH_CATEGORY_CARDS,
  type HajjUmrahCategoryCard,
  type HajjUmrahGuideId,
} from '@/src/data/hajjUmrahMeta';
import type { NamazCategoryCard } from '@/src/data/salahLearningData';
import {
  restoreSubViewScroll,
  saveSubViewScroll,
  useBackHandler,
} from '@/src/lib/backNavigation';
import { useStoredState } from '@/src/lib/storage';
import { getHadithTextColorClasses } from '@/src/lib/hadithData';
import { getGradeBadgeStyle, SupplicationCarousel } from './SupplicationCarousel';

type ScreenView = 'root' | 'categories' | 'guide';
type SectionTrack = 'namaz' | 'taharat' | 'hajj' | 'umrah';
type UnifiedGuideId = GuideId | TaharatGuideId | HajjUmrahGuideId;
type SalahLang = 'en' | 'ur';
type EidOccasion = 'fitr' | 'adha';

const ALL_GUIDE_STEP_IDS: Record<UnifiedGuideId, readonly string[]> = {
  ...SALAH_GUIDE_STEP_IDS,
  ...TAHARAT_GUIDE_STEP_IDS,
  ...HAJJ_UMRAH_STEP_IDS,
};

const NAMAZ_GUIDE_IDS: readonly GuideId[] = ['namaz-ka-tareeqa', 'witr', 'janaza', 'eid'];
const TAHARAT_GUIDE_IDS: readonly TaharatGuideId[] = ['wuzu', 'ghusl', 'tayammum', 'masah'];

const guideStepsCache: Partial<Record<UnifiedGuideId, ExtendedSalahStep[]>> = {};
const guideLoadPromises: Partial<Record<UnifiedGuideId, Promise<ExtendedSalahStep[]>>> = {};

function loadGuideSteps(guideId: UnifiedGuideId): Promise<ExtendedSalahStep[]> {
  const cached = guideStepsCache[guideId];
  if (cached) return Promise.resolve(cached);
  const existing = guideLoadPromises[guideId];
  if (existing) return existing;

  let loader: Promise<ExtendedSalahStep[]>;
  switch (guideId) {
    case 'namaz-ka-tareeqa':
      loader = import('@/src/data/salahLearningData').then((m) => m.NAMAZ_TAREEQA_STEPS);
      break;
    case 'witr':
      loader = import('@/src/data/witrLearningData').then((m) => m.WITR_STEPS);
      break;
    case 'janaza':
      loader = import('@/src/data/janazaLearningData').then((m) => m.JANAZA_STEPS);
      break;
    case 'eid':
      loader = import('@/src/data/eidLearningData').then((m) => m.EID_STEPS);
      break;
    case 'wuzu':
      loader = import('@/src/data/wuzuLearningData').then((m) => m.WUZU_STEPS);
      break;
    case 'ghusl':
      loader = import('@/src/data/ghuslLearningData').then((m) => m.GHUSL_STEPS);
      break;
    case 'tayammum':
      loader = import('@/src/data/tayammumLearningData').then((m) => m.TAYAMMUM_STEPS);
      break;
    case 'masah':
      loader = import('@/src/data/masahLearningData').then((m) => m.MASAH_STEPS);
      break;
    case 'hajj-ka-tareeqa':
      loader = import('@/src/data/hajjLearningData').then((m) => m.HAJJ_STEPS);
      break;
    case 'umrah-ka-tareeqa':
      loader = import('@/src/data/umrahLearningData').then((m) => m.UMRAH_STEPS);
      break;
  }

  const tracked = loader.then((steps) => {
    guideStepsCache[guideId] = steps;
    return steps;
  });
  guideLoadPromises[guideId] = tracked;
  return tracked;
}

function prefetchGuideAssets(guideId: UnifiedGuideId): void {
  void loadGuideSteps(guideId);
}

export function NamazLearningView() {
  const { lang: appLang, showToast } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();
  const [screen, setScreen] = useState<ScreenView>('root');
  const [activeSection, setActiveSection] = useState<SectionTrack>('namaz');
  const [activeGuideId, setActiveGuideId] = useState<UnifiedGuideId>('namaz-ka-tareeqa');
  const [stepIdxByGuide, setStepIdxByGuide] = useState<Record<UnifiedGuideId, number>>({
    'namaz-ka-tareeqa': 0,
    witr: 0,
    janaza: 0,
    eid: 0,
    wuzu: 0,
    ghusl: 0,
    tayammum: 0,
    masah: 0,
    'hajj-ka-tareeqa': 0,
    'umrah-ka-tareeqa': 0,
  });
  const [eidOccasion, setEidOccasion] = useState<EidOccasion>('fitr');

  // Keep original Namaz & Taharat storage keys untouched; separate keys for Hajj & Umrah
  const [tareeqaDoneIds, setTareeqaDoneIds] = useStoredState<string[]>('alnoor:salah-tareeqa-done', []);
  const [witrDoneIds, setWitrDoneIds] = useStoredState<string[]>('alnoor:salah-witr-done', []);
  const [janazaDoneIds, setJanazaDoneIds] = useStoredState<string[]>('alnoor:salah-janaza-done', []);
  const [eidDoneIds, setEidDoneIds] = useStoredState<string[]>('alnoor:salah-eid-done', []);

  const [wuzuDoneIds, setWuzuDoneIds] = useStoredState<string[]>('alnoor:taharat-wuzu-done', []);
  const [ghuslDoneIds, setGhuslDoneIds] = useStoredState<string[]>('alnoor:taharat-ghusl-done', []);
  const [tayammumDoneIds, setTayammumDoneIds] = useStoredState<string[]>('alnoor:taharat-tayammum-done', []);
  const [masahDoneIds, setMasahDoneIds] = useStoredState<string[]>('alnoor:taharat-masah-done', []);

  const [hajjDoneIds, setHajjDoneIds] = useStoredState<string[]>('alnoor:hajj-tareeqa-done', []);
  const [umrahDoneIds, setUmrahDoneIds] = useStoredState<string[]>('alnoor:umrah-tareeqa-done', []);

  const [savedSalahLang, setSavedSalahLang] = useStoredState<SalahLang | null>(
    'alnoor:salah-lang',
    null
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [stepsDrawerOpen, setStepsDrawerOpen] = useState(false);

  const settingsRef = useRef<HTMLDivElement | null>(null);

  const salahLang: SalahLang = savedSalahLang ?? (appLang === 'ur' ? 'ur' : 'en');
  const isUr = salahLang === 'ur';
  const isAppUr = appLang === 'ur';

  const [loadedStepsByGuide, setLoadedStepsByGuide] = useState<
    Partial<Record<UnifiedGuideId, ExtendedSalahStep[]>>
  >(() => ({ ...guideStepsCache }));

  const doneIdsByGuide = useMemo<Record<UnifiedGuideId, string[]>>(
    () => ({
      'namaz-ka-tareeqa': tareeqaDoneIds,
      witr: witrDoneIds,
      janaza: janazaDoneIds,
      eid: eidDoneIds,
      wuzu: wuzuDoneIds,
      ghusl: ghuslDoneIds,
      tayammum: tayammumDoneIds,
      masah: masahDoneIds,
      'hajj-ka-tareeqa': hajjDoneIds,
      'umrah-ka-tareeqa': umrahDoneIds,
    }),
    [
      tareeqaDoneIds,
      witrDoneIds,
      janazaDoneIds,
      eidDoneIds,
      wuzuDoneIds,
      ghuslDoneIds,
      tayammumDoneIds,
      masahDoneIds,
      hajjDoneIds,
      umrahDoneIds,
    ]
  );

  const setDoneIdsForActiveGuide = (next: string[]) => {
    switch (activeGuideId) {
      case 'namaz-ka-tareeqa':
        setTareeqaDoneIds(next);
        break;
      case 'witr':
        setWitrDoneIds(next);
        break;
      case 'janaza':
        setJanazaDoneIds(next);
        break;
      case 'eid':
        setEidDoneIds(next);
        break;
      case 'wuzu':
        setWuzuDoneIds(next);
        break;
      case 'ghusl':
        setGhuslDoneIds(next);
        break;
      case 'tayammum':
        setTayammumDoneIds(next);
        break;
      case 'masah':
        setMasahDoneIds(next);
        break;
      case 'hajj-ka-tareeqa':
        setHajjDoneIds(next);
        break;
      case 'umrah-ka-tareeqa':
        setUmrahDoneIds(next);
        break;
    }
  };

  useEffect(() => {
    if (screen !== 'guide') return;
    if (loadedStepsByGuide[activeGuideId]) return;
    let cancelled = false;
    void loadGuideSteps(activeGuideId).then((steps) => {
      if (cancelled) return;
      setLoadedStepsByGuide((prev) => ({ ...prev, [activeGuideId]: steps }));
    });
    return () => {
      cancelled = true;
    };
  }, [screen, activeGuideId, loadedStepsByGuide]);

  const activeSteps = loadedStepsByGuide[activeGuideId] ?? [];
  const stepIdx = stepIdxByGuide[activeGuideId] ?? 0;
  const doneIds = doneIdsByGuide[activeGuideId];
  const totalSteps = activeSteps.length || ALL_GUIDE_STEP_IDS[activeGuideId].length;
  const currentStep = activeSteps[stepIdx] ?? activeSteps[0];

  const learnedCount = useMemo(() => {
    const idSet = new Set(ALL_GUIDE_STEP_IDS[activeGuideId]);
    return doneIds.filter((id) => idSet.has(id)).length;
  }, [activeGuideId, doneIds]);

  const namazOverallProgress = useMemo(() => {
    let total = 0;
    let learned = 0;
    for (const gid of NAMAZ_GUIDE_IDS) {
      const ids = ALL_GUIDE_STEP_IDS[gid];
      const idSet = new Set(ids);
      total += ids.length;
      learned += doneIdsByGuide[gid].filter((id) => idSet.has(id)).length;
    }
    return { total, learned };
  }, [doneIdsByGuide]);

  const taharatOverallProgress = useMemo(() => {
    let total = 0;
    let learned = 0;
    for (const gid of TAHARAT_GUIDE_IDS) {
      const ids = ALL_GUIDE_STEP_IDS[gid];
      const idSet = new Set(ids);
      total += ids.length;
      learned += doneIdsByGuide[gid].filter((id) => idSet.has(id)).length;
    }
    return { total, learned };
  }, [doneIdsByGuide]);

  const hajjOverallProgress = useMemo(() => {
    const ids = ALL_GUIDE_STEP_IDS['hajj-ka-tareeqa'];
    const idSet = new Set(ids);
    return {
      total: ids.length,
      learned: hajjDoneIds.filter((id) => idSet.has(id)).length,
    };
  }, [hajjDoneIds]);

  const umrahOverallProgress = useMemo(() => {
    const ids = ALL_GUIDE_STEP_IDS['umrah-ka-tareeqa'];
    const idSet = new Set(ids);
    return {
      total: ids.length,
      learned: umrahDoneIds.filter((id) => idSet.has(id)).length,
    };
  }, [umrahDoneIds]);

  // Android hardware back & Escape handling across Screens 3 -> 2 -> 1 and overlays
  useBackHandler(settingsOpen, () => setSettingsOpen(false));
  useBackHandler(stepsDrawerOpen, () => setStepsDrawerOpen(false));
  useBackHandler(screen === 'guide', () => {
    setSettingsOpen(false);
    setStepsDrawerOpen(false);
    setScreen('categories');
    restoreSubViewScroll(`namaz:categories:${activeSection}`);
  });
  useBackHandler(screen === 'categories', () => {
    setSettingsOpen(false);
    setScreen('root');
    restoreSubViewScroll('namaz:root');
  });

  // Close settings popover on outside pointer tap
  useEffect(() => {
    if (!settingsOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [settingsOpen]);

  const goToStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalSteps - 1, nextIdx));
    setStepIdxByGuide((prev) => ({ ...prev, [activeGuideId]: clamped }));
    setStepsDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleLearned = (stepId: string) => {
    if (doneIds.includes(stepId)) {
      setDoneIdsForActiveGuide(doneIds.filter((id) => id !== stepId));
    } else {
      setDoneIdsForActiveGuide([...doneIds, stepId]);
      showToast('Step marked as learned');
    }
  };

  const handleCategoryClick = (
    cat: NamazCategoryCard | TaharatCategoryCard | HajjUmrahCategoryCard
  ) => {
    saveSubViewScroll(`namaz:categories:${activeSection}`);
    setActiveGuideId(cat.id);
    setStepsDrawerOpen(false);
    setSettingsOpen(false);
    setScreen('guide');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // =========================================================================
  // SCREEN 1: 3D Visualization (Namaz, Taharat, Hajj & Umrah Categories)
  // =========================================================================
  if (screen === 'root') {
    return (
      <div>
        <PageHeader
          eyebrow={isAppUr ? 'عملی بصری رہنمائی' : 'Interactive 3D Learning'}
          title={isAppUr ? 'تھری ڈی ویژولائزیشن' : '3D Visualization'}
          subtitle={
            isAppUr
              ? 'مرحلہ وار تھری ڈی مظاہرہ، آسان ہدایات اور مستند حوالہ جات کے ساتھ سیکھیں'
              : 'Step-by-step interactive 3D demonstrations with simple guidance & authentic references'
          }
          backTo="/features"
          icon="ri-3d-cube-sphere-line"
        />

        <div className="space-y-4">
          {/* Top-Level Category 1: Namaz */}
          <button
            type="button"
            onPointerEnter={() => prefetchGuideAssets('namaz-ka-tareeqa')}
            onTouchStart={() => prefetchGuideAssets('namaz-ka-tareeqa')}
            onFocus={() => prefetchGuideAssets('namaz-ka-tareeqa')}
            onClick={() => {
              saveSubViewScroll('namaz:root');
              setActiveSection('namaz');
              setScreen('categories');
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="noor-card group w-full cursor-pointer overflow-hidden p-0 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift"
          >
            <div className="grid items-stretch sm:grid-cols-[180px_1fr]">
              <div className="relative h-44 overflow-hidden bg-[#efe5d2] sm:h-auto">
                <img
                  src="/assets/images/namaz-step-1-takbeer.jpg"
                  alt="Namaz 3D Learning"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  <i className="ri-box-3-line text-xs" />
                  3D
                </span>
              </div>

              <div className="flex flex-col justify-between p-5" dir={isAppUr ? 'rtl' : 'ltr'}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      <i className="ri-star-smile-line" />
                      {isAppUr ? '۴ مکمل کورسز' : '4 Prayer Guides'}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {namazOverallProgress.learned}/{namazOverallProgress.total}{' '}
                      {isAppUr ? 'مراحل مکمل' : 'learned'}
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 text-xl font-bold text-foreground ${
                      isAppUr ? 'font-urdu' : 'font-display'
                    }`}
                  >
                    {isAppUr ? 'نماز (Namaz)' : 'Namaz'}
                  </h2>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm ${
                      isAppUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isAppUr
                      ? 'روزانہ کی نماز، وتر، نمازِ جنازہ اور عیدین — ہر رکن کی تھری ڈی حرکت، سادہ ہدایات اور مستند احادیث کے ساتھ مکمل رہنمائی۔'
                      : 'Complete beginner-friendly 3D prayer guides covering Daily Salah, Witr, Namaz-e-Janaza, and Eid-ul-Fitr & Eid-ul-Adha — backed by verified Hadith & Quran references.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          namazOverallProgress.total > 0
                            ? (namazOverallProgress.learned / namazOverallProgress.total) * 100
                            : 0
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <span>{isAppUr ? 'شروع کریں' : 'Open Namaz'}</span>
                    <i className="ri-arrow-right-line rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* Top-Level Category 2: Taharat (Purification) */}
          <button
            type="button"
            onPointerEnter={() => prefetchGuideAssets('wuzu')}
            onTouchStart={() => prefetchGuideAssets('wuzu')}
            onFocus={() => prefetchGuideAssets('wuzu')}
            onClick={() => {
              saveSubViewScroll('namaz:root');
              setActiveSection('taharat');
              setScreen('categories');
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="noor-card group w-full cursor-pointer overflow-hidden p-0 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift"
          >
            <div className="grid items-stretch sm:grid-cols-[180px_1fr]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#e7efe9] via-[#efe5d2] to-[#dfece7] sm:h-auto dark:from-[#163029] dark:via-[#1b2b25] dark:to-[#132620]">
                <div className="flex flex-col items-center gap-2 text-primary transition-transform duration-300 group-hover:scale-105">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-background/80 shadow-soft">
                    <i className="ri-drop-fill text-3xl text-primary" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary/85">
                    {isAppUr ? 'وضو · غسل · تیمم · مسح' : 'Wuzu · Ghusl · Tayammum · Masah'}
                  </span>
                </div>
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  <i className="ri-box-3-line text-xs" />
                  3D
                </span>
              </div>

              <div className="flex flex-col justify-between p-5" dir={isAppUr ? 'rtl' : 'ltr'}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      <i className="ri-sparkling-line" />
                      {isAppUr ? '۴ مکمل کورسز' : '4 Purification Guides'}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {taharatOverallProgress.learned}/{taharatOverallProgress.total}{' '}
                      {isAppUr ? 'مراحل مکمل' : 'learned'}
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 text-xl font-bold text-foreground ${
                      isAppUr ? 'font-urdu' : 'font-display'
                    }`}
                  >
                    {isAppUr ? 'طہارت (Taharat)' : 'Taharat'}
                  </h2>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm ${
                      isAppUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isAppUr
                      ? 'وضو، غسل، تیمم اور موزوں/جرابوں و سر پر مسح کا مکمل مسنون طریقہ — تھری ڈی حرکات، فرائض و سنن کی وضاحت اور مستند احادیث کے ساتھ۔'
                      : 'Complete step-by-step 3D purification guides covering Wuzu, Ghusl, Tayammum, and Masah over socks & head — backed by authentic Quran & Hadith references.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          taharatOverallProgress.total > 0
                            ? (taharatOverallProgress.learned / taharatOverallProgress.total) * 100
                            : 0
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <span>{isAppUr ? 'شروع کریں' : 'Open Taharat'}</span>
                    <i className="ri-arrow-right-line rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* Top-Level Category 3: Hajj */}
          <button
            type="button"
            onPointerEnter={() => prefetchGuideAssets('hajj-ka-tareeqa')}
            onTouchStart={() => prefetchGuideAssets('hajj-ka-tareeqa')}
            onFocus={() => prefetchGuideAssets('hajj-ka-tareeqa')}
            onClick={() => {
              saveSubViewScroll('namaz:root');
              setActiveSection('hajj');
              setScreen('categories');
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="noor-card group w-full cursor-pointer overflow-hidden p-0 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift"
          >
            <div className="grid items-stretch sm:grid-cols-[180px_1fr]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#efe5d2] via-[#e9dec6] to-[#dfd2b6] sm:h-auto dark:from-[#262118] dark:via-[#1e2621] dark:to-[#17211d]">
                <div className="flex flex-col items-center gap-2 text-primary transition-transform duration-300 group-hover:scale-105">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c8a96e]/45 bg-[#1b1b1e] shadow-soft">
                    <span className="h-9 w-9 rounded-lg border-2 border-[#d4af37] bg-[#18181b] flex items-center justify-center">
                      <i className="ri-building-2-line text-xl text-[#e2be58]" />
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#7c5d26] dark:text-[#d8b76e]">
                    {isAppUr ? 'منیٰ · عرفات · مزدلفہ · طواف' : 'Mina · Arafat · Muzdalifah'}
                  </span>
                </div>
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  <i className="ri-box-3-line text-xs" />
                  3D
                </span>
              </div>

              <div className="flex flex-col justify-between p-5" dir={isAppUr ? 'rtl' : 'ltr'}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      <i className="ri-road-map-line" />
                      {isAppUr ? 'مکمل عملی کورس' : 'Hajj ka Tareeqa'}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {hajjOverallProgress.learned}/{hajjOverallProgress.total}{' '}
                      {isAppUr ? 'مراحل مکمل' : 'learned'}
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 text-xl font-bold text-foreground ${
                      isAppUr ? 'font-urdu' : 'font-display'
                    }`}
                  >
                    {isAppUr ? 'حج (Hajj)' : 'Hajj'}
                  </h2>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm ${
                      isAppUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isAppUr
                      ? 'تمتع، قران اور افراد کی اقسام سے لے کر ۸ تا ۱۳ ذوالحجہ — منیٰ، وقوفِ عرفات، مزدلفہ، رمی جمرات، قربانی، حلق، طوافِ افاضہ اور طوافِ وداع تک مکمل تھری ڈی رہنمائی۔'
                      : 'Complete chronological 3D guide covering Tamattu, Qiran & Ifrad, 8th–13th Dhul-Hijjah rituals (Mina, Arafat, Muzdalifah, Jamarat Rami, Hadi, Halq, Tawaf al-Ifadah & Wida).'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          hajjOverallProgress.total > 0
                            ? (hajjOverallProgress.learned / hajjOverallProgress.total) * 100
                            : 0
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <span>{isAppUr ? 'شروع کریں' : 'Open Hajj'}</span>
                    <i className="ri-arrow-right-line rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* Top-Level Category 4: Umrah */}
          <button
            type="button"
            onPointerEnter={() => prefetchGuideAssets('umrah-ka-tareeqa')}
            onTouchStart={() => prefetchGuideAssets('umrah-ka-tareeqa')}
            onFocus={() => prefetchGuideAssets('umrah-ka-tareeqa')}
            onClick={() => {
              saveSubViewScroll('namaz:root');
              setActiveSection('umrah');
              setScreen('categories');
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="noor-card group w-full cursor-pointer overflow-hidden p-0 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift"
          >
            <div className="grid items-stretch sm:grid-cols-[180px_1fr]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#e2ece7] via-[#efe5d2] to-[#e9dec6] sm:h-auto dark:from-[#162b24] dark:via-[#1e2621] dark:to-[#242018]">
                <div className="flex flex-col items-center gap-2 text-primary transition-transform duration-300 group-hover:scale-105">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-background/85 shadow-soft">
                    <i className="ri-compass-3-fill text-3xl text-primary" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary/85">
                    {isAppUr ? 'احرام · طواف · سعی · حلق' : 'Ihram · Tawaf · Sa‘i · Halq'}
                  </span>
                </div>
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  <i className="ri-box-3-line text-xs" />
                  3D
                </span>
              </div>

              <div className="flex flex-col justify-between p-5" dir={isAppUr ? 'rtl' : 'ltr'}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      <i className="ri-sparkling-line" />
                      {isAppUr ? '۲۰ مسنون مراحل' : 'Umrah ka Tareeqa'}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {umrahOverallProgress.learned}/{umrahOverallProgress.total}{' '}
                      {isAppUr ? 'مراحل مکمل' : 'learned'}
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 text-xl font-bold text-foreground ${
                      isAppUr ? 'font-urdu' : 'font-display'
                    }`}
                  >
                    {isAppUr ? 'عمرہ (Umrah)' : 'Umrah'}
                  </h2>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm ${
                      isAppUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isAppUr
                      ? 'غسل و احرام، میقات و تلبیہ، اضطباع و استلام، رمل، طواف کے سات چکر، مقامِ ابراہیم پر دو رکعت، آبِ زمزم، صفا و مروہ کی سعی اور حلق/قصر تک ۲۰ مراحل پر مشتمل مکمل عمرہ رہنمائی۔'
                      : 'Complete 20-step 3D Sunnah Umrah guide: Miqat Ihram, Talbiyah, Idtiba, Black Stone Istilam, Raml, 7-circuit Tawaf, Maqam Ibrahim Salah, Zamzam, Safa-Marwah Sa‘i & Halq/Qasr.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          umrahOverallProgress.total > 0
                            ? (umrahOverallProgress.learned / umrahOverallProgress.total) * 100
                            : 0
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <span>{isAppUr ? 'شروع کریں' : 'Open Umrah'}</span>
                    <i className="ri-arrow-right-line rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN 2: Categories (4 Namaz Guides OR 4 Taharat OR 1 Hajj OR 1 Umrah)
  // =========================================================================
  if (screen === 'categories') {
    const categoryCards: ReadonlyArray<
      NamazCategoryCard | TaharatCategoryCard | HajjUmrahCategoryCard
    > =
      activeSection === 'taharat'
        ? TAHARAT_CATEGORY_CARDS
        : activeSection === 'hajj'
          ? HAJJ_CATEGORY_CARDS
          : activeSection === 'umrah'
            ? UMRAH_CATEGORY_CARDS
            : SALAH_CATEGORY_CARDS;

    const sectionBadgeIcon =
      activeSection === 'taharat'
        ? 'ri-drop-line'
        : activeSection === 'hajj'
          ? 'ri-building-2-line'
          : activeSection === 'umrah'
            ? 'ri-compass-3-line'
            : 'ri-compasses-2-line';

    const sectionPillLabel =
      activeSection === 'taharat'
        ? isAppUr
          ? 'طہارت کی اقسام'
          : 'Taharat Categories'
        : activeSection === 'hajj'
          ? isAppUr
            ? 'حج رہنمائی'
            : 'Hajj Guide'
          : activeSection === 'umrah'
            ? isAppUr
              ? 'عمرہ رہنمائی'
              : 'Umrah Guide'
            : isAppUr
              ? 'نماز کی اقسام'
              : 'Namaz Categories';

    const sectionHeading =
      activeSection === 'taharat'
        ? isAppUr
          ? 'طہارت و پاکیزگی سیکھنے کے شعبے'
          : 'Taharat Learning'
        : activeSection === 'hajj'
          ? isAppUr
            ? 'حج سیکھنے کی مکمل رہنمائی'
            : 'Hajj Learning'
          : activeSection === 'umrah'
            ? isAppUr
              ? 'عمرہ سیکھنے کی مکمل رہنمائی'
              : 'Umrah Learning'
            : isAppUr
              ? 'نماز سیکھنے کے شعبے'
              : 'Namaz Learning';

    const sectionSubtitle =
      activeSection === 'taharat'
        ? isAppUr
          ? 'وضو، غسل، تیمم اور مسح میں سے اپنا کورس منتخب کریں'
          : 'Choose a purification module to start interactive step-by-step 3D learning'
        : activeSection === 'hajj'
          ? isAppUr
            ? 'میقات، منیٰ، عرفات، مزدلفہ، رمی، قربانی اور طوافِ افاضہ و وداع کا مکمل عملی کورس شروع کریں'
            : 'Start the complete chronological step-by-step Hajj guide in English or Urdu'
          : activeSection === 'umrah'
            ? isAppUr
              ? 'احرام، طواف، سعی اور حلق/قصر تک عمرہ کا مکمل عملی کورس شروع کریں'
              : 'Start the complete 20-step chronological Umrah guide in English or Urdu'
            : isAppUr
              ? 'سیکھنے کے لیے نماز کا طریقہ منتخب کریں'
              : 'Choose a prayer module to start interactive step-by-step 3D learning';

    return (
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setScreen('root');
              restoreSubViewScroll('namaz:root');
            }}
            className="noor-btn-ghost !px-3 !py-2 !text-xs"
          >
            <i className="ri-arrow-left-line rtl:rotate-180" />
            <span>{isAppUr ? 'واپس' : 'Back'}</span>
          </button>

          <span className="noor-pill">
            <i className={`${sectionBadgeIcon} text-primary`} />
            {sectionPillLabel}
          </span>
        </div>

        <div className="mb-5" dir={isAppUr ? 'rtl' : 'ltr'}>
          <h1
            className={`text-2xl font-bold text-foreground ${isAppUr ? 'font-urdu' : 'font-display'}`}
          >
            {sectionHeading}
          </h1>
          <p className={`mt-1 text-xs text-muted-foreground sm:text-sm ${isAppUr ? 'font-urdu' : ''}`}>
            {sectionSubtitle}
          </p>
        </div>

        <div className={categoryCards.length === 1 ? 'grid gap-3' : 'grid gap-3 sm:grid-cols-2'}>
          {categoryCards.map((cat) => {
            const catStepIds = ALL_GUIDE_STEP_IDS[cat.id];
            const catDoneSet = new Set(doneIdsByGuide[cat.id]);
            const catLearned = catStepIds.filter((id) => catDoneSet.has(id)).length;
            const catTotal = catStepIds.length;
            const subtitleEn =
              cat.id === 'eid'
                ? 'Eid-ul-Fitr & Eid-ul-Adha prayer guide including extra Takbeers & occasion differences'
                : cat.subtitleEn;
            const subtitleUr =
              cat.id === 'eid'
                ? 'عید الفطر اور عید الاضحیٰ کی نماز، زائد تکبیرات اور دونوں عیدوں کی الگ سنتوں کی مکمل رہنمائی'
                : cat.subtitleUr;

            return (
              <button
                key={cat.id}
                type="button"
                onPointerEnter={() => prefetchGuideAssets(cat.id)}
                onTouchStart={() => prefetchGuideAssets(cat.id)}
                onFocus={() => prefetchGuideAssets(cat.id)}
                onClick={() => handleCategoryClick(cat)}
                dir={isAppUr ? 'rtl' : 'ltr'}
                className="noor-card group flex w-full cursor-pointer flex-col justify-between border-primary/45 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-lift"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/35 bg-primary/15 text-primary">
                      <i className={`${cat.icon} text-xl`} />
                    </span>

                    <span className="rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {isAppUr ? 'مکمل رہنمائی' : 'Complete Guide'}
                    </span>
                  </div>

                  <h2
                    className={`mt-3.5 text-base font-bold text-foreground sm:text-lg ${
                      isAppUr ? 'font-urdu text-right' : 'font-display'
                    }`}
                  >
                    {isAppUr ? cat.titleUr : cat.titleEn}
                  </h2>
                  <p
                    className={`mt-1 text-xs leading-relaxed text-muted-foreground ${
                      isAppUr ? 'font-urdu text-right leading-loose' : ''
                    }`}
                  >
                    {isAppUr ? subtitleUr : subtitleEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs">
                  <span className="font-semibold text-muted-foreground">
                    {catLearned}/{catTotal} {isAppUr ? 'مکمل' : 'Steps'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-primary">
                    <span>{isAppUr ? 'کھولیں' : 'Start Learning'}</span>
                    <i className="ri-arrow-right-line rtl:rotate-180" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN 3: Complete Namaz Learning (Namaz ka Tareeqa)
  // =========================================================================
  if (!currentStep) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between" dir="ltr">
          <button
            type="button"
            onClick={() => {
              setScreen('categories');
              restoreSubViewScroll(`namaz:categories:${activeSection}`);
            }}
            className="noor-btn-ghost !px-3 !py-2 !text-xs"
          >
            <i className="ri-arrow-left-line" />
            <span>Back</span>
          </button>
        </div>
        <div className="noor-card flex min-h-[260px] flex-col items-center justify-center gap-3 p-6" dir="ltr">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
          <p className="text-xs text-muted-foreground">
            Loading steps...
          </p>
        </div>
      </div>
    );
  }

  const isLearned = doneIds.includes(currentStep.id);
  const progressPercent = Math.round(((stepIdx + 1) / totalSteps) * 100);

  return (
    <div className="space-y-4">
      {/* Top Bar: Back + Step Counter / Progress + Compact Settings Gear */}
      <div className="noor-card p-3 sm:p-4" dir="ltr">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSettingsOpen(false);
              setStepsDrawerOpen(false);
              setScreen('categories');
              restoreSubViewScroll(`namaz:categories:${activeSection}`);
            }}
            className="noor-btn-ghost shrink-0 !px-2.5 !py-1.5 !text-xs"
          >
            <i className="ri-arrow-left-line" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => setStepsDrawerOpen((v) => !v)}
            className="flex min-w-0 cursor-pointer flex-col items-center rounded-xl px-2 py-1 transition-colors hover:bg-muted/60"
            title="View all steps"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
              {currentStep.sectionEn}
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-foreground">
              <span>{`Step ${currentStep.stepNumber} of ${totalSteps}`}</span>
              <i className={`ri-arrow-${stepsDrawerOpen ? 'up' : 'down'}-s-line text-sm text-muted-foreground`} />
            </span>
          </button>

          {/* Compact Settings Gear with English / Urdu selector */}
          <div className="relative shrink-0" ref={settingsRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              aria-label="Language settings"
              aria-expanded={settingsOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <i className="ri-settings-3-line text-lg" />
            </button>

            {settingsOpen && (
              <div className="noor-card absolute right-0 top-11 z-30 w-52 border-primary/30 p-3 shadow-lift" dir="ltr">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Instruction Language
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSavedSalahLang('en');
                      setSettingsOpen(false);
                    }}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      salahLang === 'en'
                        ? 'noor-btn-selected'
                        : 'border-border bg-surface text-foreground hover:border-primary/40'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedSalahLang('ur');
                      setSettingsOpen(false);
                    }}
                    className={`font-urdu cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      salahLang === 'ur'
                        ? 'noor-btn-selected'
                        : 'border-border bg-surface text-foreground hover:border-primary/40'
                    }`}
                  >
                    اردو
                  </button>
                </div>
                <p className="mt-2 text-[10px] leading-snug text-muted-foreground">
                  Arabic Quran & Hadith text stays in Arabic script; book references stay in English.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="mt-3 flex items-center gap-2.5">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="shrink-0 text-[10px] font-bold text-muted-foreground">
            {learnedCount}/{totalSteps} ✓
          </span>
        </div>

        {/* Collapsible Step Index Navigator */}
        {stepsDrawerOpen && (
          <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-border bg-surface p-2">
            <div className="grid gap-1.5 sm:grid-cols-2">
              {activeSteps.map((s, idx) => {
                const active = idx === stepIdx;
                const done = doneIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStep(idx)}
                    dir={isUr ? 'rtl' : 'ltr'}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-primary bg-primary/10 text-foreground'
                        : 'border-transparent hover:bg-muted/60 text-foreground/85'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        done
                          ? 'bg-emerald-500 text-white'
                          : active
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                      }`}
                    >
                      {done ? <i className="ri-check-line" /> : s.stepNumber}
                    </span>
                    <span
                      className={`min-w-0 flex-1 truncate text-xs ${
                        isUr ? 'font-urdu text-right' : 'font-medium'
                      }`}
                    >
                      {isUr ? s.titleUr : s.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Eid-ul-Fitr vs Eid-ul-Adha Occasion Focus Selector (Eid Guide only) */}
      {activeGuideId === 'eid' && (
        <div
          className="noor-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
          dir={isUr ? 'rtl' : 'ltr'}
        >
          <span className={`text-xs font-bold text-foreground ${isUr ? 'font-urdu' : ''}`}>
            {isUr ? 'عید کی مناسبت منتخب کریں:' : 'Focus Eid Occasion:'}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setEidOccasion('fitr')}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                eidOccasion === 'fitr'
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-foreground hover:border-primary/40'
              } ${isUr ? 'font-urdu' : ''}`}
            >
              {isUr ? 'عید الفطر' : 'Eid-ul-Fitr'}
            </button>
            <button
              type="button"
              onClick={() => setEidOccasion('adha')}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                eidOccasion === 'adha'
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-foreground hover:border-primary/40'
              } ${isUr ? 'font-urdu' : ''}`}
            >
              {isUr ? 'عید الاضحیٰ' : 'Eid-ul-Adha'}
            </button>
          </div>
        </div>
      )}

      {/* Top Visual Guide Animation Placeholder */}
      <div
        className="relative overflow-hidden rounded-panel border border-border bg-gradient-to-br from-surface via-card to-muted/80 shadow-soft"
        role="region"
        aria-label="3D Animation Coming Soon"
        dir="ltr"
      >
        {/* Subtle ambient theme-matched lighting */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-2xl" />
          <div className="absolute -right-8 -top-8 h-32 w-48 rounded-full bg-accent/15 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-32 w-48 rounded-full bg-primary/10 blur-2xl" />
        </div>

        {/* Delicate static 3D viewport perspective rings & floor grid */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full text-primary opacity-[0.14]"
        >
          <defs>
            <linearGradient id="noorStageFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <ellipse cx="320" cy="248" rx="210" ry="34" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <ellipse cx="320" cy="248" rx="135" ry="20" fill="none" stroke="currentColor" strokeWidth="1" />
          <path
            d="M40 288 L190 218 M120 298 L240 218 M220 302 L285 218 M320 304 L320 218 M420 302 L355 218 M520 298 L400 218 M600 288 L450 218"
            stroke="url(#noorStageFade)"
            strokeWidth="0.9"
            fill="none"
          />
          <circle cx="320" cy="112" r="96" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
        </svg>

        {/* Subtle inner viewport corner frame markers */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-3.5 sm:inset-4">
          <span className="absolute left-0 top-0 h-4 w-4 rounded-tl-md border-l border-t border-primary/28" />
          <span className="absolute right-0 top-0 h-4 w-4 rounded-tr-md border-r border-t border-primary/28" />
          <span className="absolute bottom-0 left-0 h-4 w-4 rounded-bl-md border-b border-l border-primary/28" />
          <span className="absolute bottom-0 right-0 h-4 w-4 rounded-br-md border-b border-r border-primary/28" />
        </div>

        <div className="relative flex h-64 w-full flex-col items-center justify-center px-6 text-center sm:h-72 md:h-80">
          {/* Static Isometric 3D Box & Play Emblem */}
          <div className="relative mb-3.5 flex h-16 w-16 items-center justify-center sm:mb-4 sm:h-[72px] sm:w-[72px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              className="h-full w-full drop-shadow-[0_10px_18px_rgba(20,92,72,0.18)]"
            >
              <defs>
                <linearGradient id="noorCubeTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--n-primary))" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="rgb(var(--n-primary))" stopOpacity="0.68" />
                </linearGradient>
                <linearGradient id="noorCubeLeft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--n-primary))" stopOpacity="1" />
                  <stop offset="100%" stopColor="rgb(var(--n-primary))" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient id="noorCubeRight" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--n-accent))" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="rgb(var(--n-accent))" stopOpacity="0.72" />
                </linearGradient>
              </defs>
              {/* Soft grounded ellipse */}
              <ellipse cx="44" cy="77" rx="22" ry="5" fill="rgb(var(--n-primary))" fillOpacity="0.16" />
              {/* Outer geometric halo */}
              <polygon
                points="44,4 78,24 78,60 44,80 10,60 10,24"
                fill="rgb(var(--n-surface))"
                fillOpacity="0.82"
                stroke="rgb(var(--n-accent))"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              {/* Isometric 3D cube faces */}
              <polygon points="44,14 68,28 44,42 20,28" fill="url(#noorCubeTop)" />
              <polygon points="20,28 44,42 44,69 20,55" fill="url(#noorCubeLeft)" />
              <polygon points="68,28 44,42 44,69 68,55" fill="url(#noorCubeRight)" />
              {/* Crisp edge highlights */}
              <path
                d="M44 14 L68 28 L68 55 L44 69 L20 55 L20 28 Z M44 42 L44 69 M20 28 L44 42 L68 28"
                fill="none"
                stroke="rgb(var(--n-primary-fg))"
                strokeOpacity="0.42"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {/* Centered play emblem badge */}
              <circle
                cx="44"
                cy="42"
                r="13.5"
                fill="rgb(var(--n-surface))"
                stroke="rgb(var(--n-accent))"
                strokeWidth="1.5"
              />
              <polygon points="40.5,35.8 51,42 40.5,48.2" fill="rgb(var(--n-primary))" />
            </svg>
          </div>

          <h2 className="font-display text-lg font-bold tracking-[0.14em] text-foreground sm:text-xl">
            3D ANIMATION
          </h2>

          <span className="mt-2.5 inline-flex items-center rounded-full border border-accent/45 bg-accent/15 px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-foreground sm:text-[11px]">
            COMING SOON
          </span>

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground sm:max-w-sm sm:text-[13px]">
            Step-by-step visual animation is being prepared.
          </p>
        </div>
      </div>

      {/* Below Animation: Simple Beginner Instructions, Supplication Carousel & Authentic References */}
      <article className="noor-card min-w-0 overflow-hidden p-4 sm:p-5" dir={isUr ? 'rtl' : 'ltr'}>
        {currentStep.isPostSalah && (
          <div className="mb-3 flex items-start gap-2 rounded-xl border border-primary/35 bg-primary/10 px-3 py-2 text-xs text-primary">
            <i className="ri-information-line mt-0.5 text-sm shrink-0" />
            <span className={isUr ? 'font-urdu leading-relaxed' : 'leading-relaxed'}>
              {activeGuideId === 'eid'
                ? isUr
                  ? 'اہم وضاحت: عید کی دو رکعت نماز سلام پھیر کر مکمل ہو چکی ہے۔ اب عید کا خطبہ اور عید کی بقیہ سنتیں بیان کی جا رہی ہیں۔'
                  : 'Clear Distinction: The 2-Rak‘ah Eid prayer ended with Salam. Below are the post-prayer Eid Khutbah and occasion-specific Sunnahs.'
                : activeGuideId === 'witr'
                  ? isUr
                    ? 'اہم وضاحت: نمازِ وتر سلام پھیر کر مکمل ہو چکی ہے۔ ذیل میں وتر کے بعد کا مسنون ذکر بیان کیا گیا ہے۔'
                    : 'Clear Distinction: Your Witr prayer ended with Salam. Below is the recommended post-Witr Sunnah Dhikr.'
                  : isUr
                    ? 'اہم وضاحت: نماز سلام پھیر کر مکمل ہو چکی ہے۔ ذیل میں نماز کے بعد کے مسنون اذکار بیان کیے گئے ہیں، جو نماز کے اندر فرض حصہ نہیں۔'
                    : 'Clear Distinction: Your obligatory Salah ended with Salam. Below are recommended post-Salah Sunnah Adhkar — separate from Salah itself.'}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0 flex-1">
            <p className="break-words text-[11px] font-bold uppercase tracking-wider text-primary">
              {isUr
                ? `مرحلہ ${currentStep.stepNumber} · ${currentStep.sectionUr}`
                : `Step ${currentStep.stepNumber} · ${currentStep.sectionEn}`}
            </p>
            <h1
              className={`mt-1 break-words text-lg font-bold leading-snug text-foreground sm:text-xl ${
                isUr ? 'font-urdu leading-relaxed' : 'font-display'
              }`}
            >
              {isUr ? currentStep.titleUr : currentStep.titleEn}
            </h1>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            {(() => {
              const stepKey = `learning:${activeGuideId}:${currentStep.id}`;
              const stepSaved = isItemSaved(stepKey);
              const firstSup = currentStep.supplicationCards?.[0];
              const firstRef = currentStep.references?.[0];
              return (
                <button
                  type="button"
                  onClick={() =>
                    openSaveModal({
                      canonicalKey: stepKey,
                      kind: 'visual',
                      title: `${currentStep.titleEn} (Step ${currentStep.stepNumber})`,
                      titleUr: `${currentStep.titleUr} (مرحلہ ${currentStep.stepNumber})`,
                      subtitle: currentStep.sectionEn,
                      subtitleUr: currentStep.sectionUr,
                      arabicText: firstSup?.arabic || undefined,
                      urduText: [currentStep.summaryUr, firstSup?.translationUr]
                        .filter(Boolean)
                        .join('\n\n'),
                      englishText: [currentStep.summaryEn, firstSup?.translationEn]
                        .filter(Boolean)
                        .join('\n\n'),
                      transliteration: firstSup?.transliteration || undefined,
                      reference: firstRef
                        ? `${firstRef.book}${firstRef.reference ? ` · ${firstRef.reference}` : ''}`
                        : undefined,
                      href: '/features/learn',
                    })
                  }
                  className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    stepSaved
                      ? 'border-primary/50 bg-primary/12 text-primary'
                      : 'border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  <i className={stepSaved ? 'ri-bookmark-fill text-xs' : 'ri-bookmark-line text-xs'} />
                  <span>
                    {stepSaved
                      ? isUr
                        ? 'محفوظ ہے'
                        : 'Saved'
                      : isUr
                        ? 'محفوظ کریں'
                        : 'Save Step'}
                  </span>
                </button>
              );
            })()}
            {isLearned && (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                <i className="ri-check-double-line text-base" />
              </span>
            )}
          </div>
        </div>

        <p
          className={`mt-2 text-sm leading-relaxed text-muted-foreground ${
            isUr ? 'font-urdu leading-loose' : ''
          }`}
        >
          {isUr ? currentStep.summaryUr : currentStep.summaryEn}
        </p>

        {/* Clear Action List ("What to do") */}
        <div className="mt-4 rounded-xl border border-border/70 bg-surface/80 p-3.5">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-foreground">
            <i className="ri-list-check-2 text-primary" />
            <span>{isUr ? 'اس مرحلے میں کیا کریں' : 'What to Do'}</span>
          </p>
          <ol className="space-y-2">
            {(isUr ? currentStep.whatToDoUr : currentStep.whatToDoEn).map((line, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90 sm:text-[13px]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                  {i + 1}
                </span>
                <span className={isUr ? 'font-urdu leading-loose' : ''}>{line}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Horizontal Swipeable Supplication Cards (where applicable) */}
        {currentStep.supplicationCards && currentStep.supplicationCards.length > 0 && (
          <SupplicationCarousel
            cards={currentStep.supplicationCards}
            lang={salahLang}
            stepId={currentStep.id}
          />
        )}

        {/* Eid-ul-Fitr vs Eid-ul-Adha Occasion Comparison Cards (Eid Guide only when applicable) */}
        {currentStep.eidOccasionNotes && (
          <div className="mt-4 space-y-2.5">
            <div
              className={`rounded-xl border p-3.5 ${
                eidOccasion === 'fitr'
                  ? 'border-primary/50 bg-primary/8'
                  : 'border-border/70 bg-surface/65 opacity-85'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                  <i className="ri-moon-clear-line" />
                  <span>
                    {isUr
                      ? currentStep.eidOccasionNotes.fitrTitleUr
                      : currentStep.eidOccasionNotes.fitrTitleEn}
                  </span>
                </p>
                {eidOccasion === 'fitr' && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {isUr ? 'منتخب' : 'Selected'}
                  </span>
                )}
              </div>
              <ul className="space-y-1.5">
                {(isUr
                  ? currentStep.eidOccasionNotes.fitrPointsUr
                  : currentStep.eidOccasionNotes.fitrPointsEn
                ).map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                    <i className="ri-checkbox-blank-circle-fill mt-1.5 text-[6px] text-primary shrink-0" />
                    <span className={isUr ? 'font-urdu leading-loose' : ''}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`rounded-xl border p-3.5 ${
                eidOccasion === 'adha'
                  ? 'border-primary/50 bg-primary/8'
                  : 'border-border/70 bg-surface/65 opacity-85'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                  <i className="ri-sun-line" />
                  <span>
                    {isUr
                      ? currentStep.eidOccasionNotes.adhaTitleUr
                      : currentStep.eidOccasionNotes.adhaTitleEn}
                  </span>
                </p>
                {eidOccasion === 'adha' && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {isUr ? 'منتخب' : 'Selected'}
                  </span>
                )}
              </div>
              <ul className="space-y-1.5">
                {(isUr
                  ? currentStep.eidOccasionNotes.adhaPointsUr
                  : currentStep.eidOccasionNotes.adhaPointsEn
                ).map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                    <i className="ri-checkbox-blank-circle-fill mt-1.5 text-[6px] text-primary shrink-0" />
                    <span className={isUr ? 'font-urdu leading-loose' : ''}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Verified Method Variants Card (Witr Methods / Janaza Salam / Eid Takbeer Count) */}
        {currentStep.methodVariants && currentStep.methodVariants.items.length > 0 && (
          <div className="mt-4 rounded-xl border border-primary/25 bg-surface/75 p-3.5">
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
              <i className="ri-git-branch-line" />
              <span>
                {isUr
                  ? currentStep.methodVariants.headingUr
                  : currentStep.methodVariants.headingEn}
              </span>
            </p>
            <div className="space-y-2.5">
              {currentStep.methodVariants.items.map((item) => (
                <div
                  key={item.badge}
                  className="rounded-xl border border-border/70 bg-background/60 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary"
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(item.grade)}`}
                    >
                      {item.grade}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 text-xs font-bold text-foreground sm:text-sm ${
                      isUr ? 'font-urdu' : ''
                    }`}
                  >
                    {isUr ? item.titleUr : item.titleEn}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed text-muted-foreground ${
                      isUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isUr ? item.detailUr : item.detailEn}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-primary/90" dir="ltr">
                    {item.referenceEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Structured Post-Salam Azkar Sections (Step 32 only) */}
        {currentStep.azkarSections && currentStep.azkarSections.length > 0 && (
          <div className="mt-5 space-y-5">
            {currentStep.azkarSections.map((section) => (
              <section
                key={section.id}
                className="min-w-0 overflow-hidden rounded-2xl border border-primary/25 bg-surface/75 p-3.5 sm:p-4"
                aria-label={isUr ? section.titleUr : section.titleEn}
              >
                <div className="mb-3 min-w-0 border-b border-border/60 pb-2.5">
                  <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <i className="ri-sparkling-2-line shrink-0" />
                    <span className="break-words">{isUr ? section.badgeUr : section.badgeEn}</span>
                  </span>
                  <h2
                    className={`mt-1.5 break-words text-base font-bold leading-snug text-foreground sm:text-lg ${
                      isUr ? 'font-urdu leading-relaxed' : 'font-display'
                    }`}
                  >
                    {isUr ? section.titleUr : section.titleEn}
                  </h2>
                  <p
                    className={`mt-0.5 break-words text-xs leading-relaxed text-muted-foreground ${
                      isUr ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {isUr ? section.subtitleUr : section.subtitleEn}
                  </p>
                </div>

                <div className="space-y-3">
                  {section.items.map((item) => {
                    const hadithRefGrade = item.references.find(
                      (r) => r.grade !== 'Quran' && r.grade !== 'Scholarly Note'
                    )?.grade;
                    const dhikrTextClass = hadithRefGrade
                      ? getHadithTextColorClasses(hadithRefGrade)
                      : 'text-foreground';
                    const dhikrTransClass = hadithRefGrade
                      ? getHadithTextColorClasses(hadithRefGrade)
                      : 'text-foreground/90';

                    return (
                    <div key={item.id} className="ayah-frame min-w-0 overflow-hidden !p-3.5 sm:!p-4">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex min-w-0 items-start gap-2">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground tabular-nums">
                            {item.number}
                          </span>
                          <h3
                            className={`min-w-0 flex-1 break-words text-sm font-bold leading-snug text-foreground ${
                              isUr ? 'font-urdu leading-relaxed' : ''
                            }`}
                          >
                            {isUr ? item.titleUr : item.titleEn}
                          </h3>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:justify-end">
                          {(isUr ? item.timingTagsUr : item.timingTagsEn)?.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex max-w-full items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
                            >
                              <i className="ri-time-line shrink-0" />
                              <span className="break-words">{tag}</span>
                            </span>
                          ))}
                          <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-primary/35 bg-primary/12 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                            <i className="ri-repeat-line shrink-0" />
                            <span className="break-words">{isUr ? item.countUr : item.countEn}</span>
                          </span>
                        </div>
                      </div>

                      <p
                        className={`font-arabic mt-3 break-words text-center text-xl leading-[2.2] sm:text-2xl ${dhikrTextClass}`}
                        dir="rtl"
                        lang="ar"
                      >
                        {item.arabic}
                      </p>

                      <p
                        className="mt-2 break-words text-center text-[12px] font-medium italic leading-relaxed text-primary/90"
                        dir="ltr"
                      >
                        {item.transliteration}
                      </p>

                      <div className="ornament-divider my-2.5" />

                      <p
                        className={`break-words text-center leading-relaxed ${dhikrTransClass} ${
                          isUr ? 'font-urdu text-sm leading-loose' : 'text-xs sm:text-[13px]'
                        }`}
                      >
                        {isUr ? item.translationUr : item.translationEn}
                      </p>

                      {(isUr ? item.noteUr : item.noteEn) && (
                        <p
                          className={`mt-2.5 break-words rounded-xl border border-border/60 bg-muted/40 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground ${
                            isUr ? 'font-urdu leading-loose' : ''
                          }`}
                        >
                          {isUr ? item.noteUr : item.noteEn}
                        </p>
                      )}

                      {item.scholarGradings && item.scholarGradings.length > 0 && (
                        <div className="mt-2.5 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-surface/80 p-2.5" dir="ltr">
                          <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                            <i className="ri-scales-3-line shrink-0" />
                            <span className="break-words">Scholarly Verification Breakdown</span>
                          </p>
                          <ul className="space-y-1.5">
                            {item.scholarGradings.map((sg) => (
                              <li
                                key={sg.scholar}
                                dir="ltr"
                                className="flex flex-wrap items-start justify-between gap-2 text-[11px] text-foreground/90"
                              >
                                {isUr ? (
                                  <>
                                    <span
                                      className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(sg.grade)}`}
                                    >
                                      {sg.grade}
                                    </span>
                                    <div className="min-w-0 flex-1 break-words text-right" dir="rtl">
                                      <bdi dir="ltr" className="break-words font-semibold">
                                        {sg.scholar}
                                      </bdi>
                                      {(sg.noteUr ?? sg.noteEn) && (
                                        <span className="mr-1.5 break-words font-urdu text-[10px] text-muted-foreground">
                                          {' '}
                                          — {sg.noteUr ?? sg.noteEn}
                                        </span>
                                      )}
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="min-w-0 flex-1 break-words text-left" dir="ltr">
                                      <span className="break-words font-semibold">{sg.scholar}</span>
                                      {sg.noteEn && (
                                        <span className="ml-1.5 break-words text-[10px] text-muted-foreground">
                                          {' '}
                                          — {sg.noteEn}
                                        </span>
                                      )}
                                    </div>
                                    <span
                                      className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(sg.grade)}`}
                                    >
                                      {sg.grade}
                                    </span>
                                  </>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div
                        className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-border/50 pt-2 text-[11px]"
                        dir="ltr"
                      >
                        {item.references.map((ref, idx) => (
                          <div
                            key={`${item.id}-${ref.book}-${ref.reference}-${idx}`}
                            className="flex min-w-0 max-w-full flex-wrap items-center justify-center gap-1.5"
                          >
                            <i className="ri-bookmark-3-line shrink-0 text-primary" />
                            <span className="break-words font-semibold text-foreground/85">
                              {ref.book} {ref.reference}
                            </span>
                            <span
                              className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(ref.grade)}`}
                            >
                              {ref.grade}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Posture & Key Checklist */}
        {currentStep.postureChecklist.length > 0 && (
          <div className="mt-4 rounded-xl border border-border/60 bg-muted/35 p-3.5">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <i className="ri-shield-check-line text-primary" />
              <span>{isUr ? 'اہم نکات' : 'Posture Checklist'}</span>
            </p>
            <ul className="space-y-1.5">
              {currentStep.postureChecklist.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-foreground/90"
                >
                  <i className="ri-checkbox-circle-line mt-0.5 text-sm text-primary shrink-0" />
                  <span className={isUr ? 'font-urdu leading-relaxed' : ''}>
                    {isUr ? item.ur : item.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Scholarly Differences Note (Transparent & Non-Sectarian) */}
        {currentStep.scholarlyNoteEn && (
          <div className="mt-4 rounded-xl border border-primary/25 bg-primary/5 p-3.5">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
              <i className="ri-scales-3-line" />
              <span>{isUr ? 'فقہی اختلاف کی دیانتدارانہ وضاحت' : 'Scholarly Context'}</span>
            </p>
            <p
              className={`text-xs leading-relaxed text-foreground/85 ${
                isUr ? 'font-urdu leading-loose' : ''
              }`}
            >
              {isUr ? currentStep.scholarlyNoteUr : currentStep.scholarlyNoteEn}
            </p>
          </div>
        )}

        {/* Caution Note */}
        {currentStep.cautionEn && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 p-3.5">
            <i className="ri-alert-line mt-0.5 shrink-0 text-sm text-amber-600 dark:text-amber-300" />
            <p
              className={`text-xs leading-relaxed text-foreground ${
                isUr ? 'font-urdu leading-loose' : ''
              }`}
            >
              {isUr ? currentStep.cautionUr : currentStep.cautionEn}
            </p>
          </div>
        )}

        {/* Verified References (Heading & badges ALWAYS English; Urdu notes RTL with badge on LEFT) */}
        <div className="mt-4 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-surface/70 p-3.5" dir="ltr">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
            <i className="ri-book-2-line shrink-0" />
            <span>Authentic References</span>
          </p>
          <ul className="space-y-2">
            {currentStep.references.map((ref, idx) => (
              <li
                key={`${ref.book}-${ref.reference}-${idx}`}
                dir="ltr"
                className="flex flex-wrap items-start justify-between gap-2 text-xs text-foreground/90"
              >
                {isUr ? (
                  <>
                    <span
                      className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(ref.grade)}`}
                    >
                      {ref.grade}
                    </span>
                    <div className="min-w-0 flex-1 break-words text-right" dir="rtl">
                      <bdi dir="ltr" className="break-words font-semibold">
                        {ref.book} {ref.reference}
                      </bdi>
                      {(ref.noteUr || ref.noteEn) && (
                        <span className="mr-1.5 break-words font-urdu text-[11px] leading-relaxed text-muted-foreground">
                          {' '}
                          — {ref.noteUr ?? ref.noteEn}
                        </span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="min-w-0 flex-1 break-words text-left" dir="ltr">
                      <span className="break-words font-semibold">
                        {ref.book} {ref.reference}
                      </span>
                      {ref.noteEn && (
                        <span className="ml-1.5 text-[11px] text-muted-foreground">
                          {' '}
                          — {ref.noteEn}
                        </span>
                      )}
                    </div>
                    <span
                      className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(ref.grade)}`}
                    >
                      {ref.grade}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Step Controls: Previous · Mark as Learned · Next (ALWAYS English) */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4"
          dir="ltr"
        >
          <button
            type="button"
            onClick={() => goToStep(stepIdx - 1)}
            disabled={stepIdx === 0}
            className="noor-btn-ghost !px-3.5 !py-2.5 !text-xs disabled:opacity-40"
          >
            <i className="ri-arrow-left-line" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => toggleLearned(currentStep.id)}
            className={`noor-btn !px-3.5 !py-2.5 !text-xs ${
              isLearned ? 'bg-emerald-600 text-white' : 'noor-btn-primary'
            }`}
          >
            <i className={isLearned ? 'ri-check-double-line' : 'ri-check-line'} />
            <span>{isLearned ? 'Learned ✓' : 'Mark as Learned'}</span>
          </button>

          <button
            type="button"
            onClick={() => goToStep(stepIdx + 1)}
            disabled={stepIdx === totalSteps - 1}
            className="noor-btn-ghost !px-3.5 !py-2.5 !text-xs disabled:opacity-40"
          >
            <span>Next</span>
            <i className="ri-arrow-right-line" />
          </button>
        </div>
      </article>
    </div>
  );
}
