const prefetchedPaths = new Set<string>();

const ROUTE_LOADERS: Record<string, () => Promise<unknown>> = {
  '/library': () => import('@/src/pages/LibraryPage'),
  '/library/collection': () => import('@/src/pages/CollectionPage'),
  '/library/quran': () => import('@/src/pages/QuranPages'),
  '/library/hadith': () => import('@/src/pages/HadithPages'),
  '/library/duas': () => import('@/src/pages/DuasPage'),
  '/library/fiqh': () => import('@/src/pages/FiqhPages'),
  '/library/seerah': () => import('@/src/pages/SeerahPage'),
  '/library/asma-ul-husna': () => import('@/src/pages/AsmaUlHusnaPage'),
  '/tools': () => import('@/src/pages/ToolsHubPage'),
  '/tools/prayer': () => import('@/src/pages/PrayerToolPage'),
  '/tools/qibla': () => import('@/src/pages/QiblaPage'),
  '/tools/zakat': () => import('@/src/pages/CalculatorsPages'),
  '/tools/inheritance': () => import('@/src/pages/CalculatorsPages'),
  '/tools/tasbeeh': () => import('@/src/pages/TasbeehAndUtilitiesPages'),
  '/features': () => import('@/src/pages/FeaturesHubPage'),
  '/features/tajweed': () => import('@/src/pages/FeaturesPages'),
  '/features/quiz': () => import('@/src/pages/IslamicQuizPage'),
  '/features/learn': () => import('@/src/pages/LearnPage'),
  '/features/deen-journey': () => import('@/src/pages/DeenJourneyPage'),
  '/features/card-studio': () => import('@/src/pages/CardStudioPage'),
  '/agent': () => import('@/src/pages/AgentAndAccountPages'),
  '/settings': () => import('@/src/pages/AgentAndAccountPages'),
};

export function prefetchRoute(path: string): void {
  const loader = ROUTE_LOADERS[path];
  if (!loader || prefetchedPaths.has(path)) return;
  prefetchedPaths.add(path);
  loader().catch(() => {
    prefetchedPaths.delete(path);
  });
}

let warmUpScheduled = false;

export function scheduleTabPrefetchWarmUp(): () => void {
  if (warmUpScheduled || typeof window === 'undefined') return () => undefined;
  warmUpScheduled = true;

  const warm = () => {
    // Only pre-warm lightweight hub shells so mobile bandwidth stays crisp and idle CPU stays clear
    prefetchRoute('/library');
    prefetchRoute('/tools');
    prefetchRoute('/features');
  };

  const w = window as unknown as {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof w.requestIdleCallback === 'function') {
    const idleId = w.requestIdleCallback(warm, { timeout: 2200 });
    return () => w.cancelIdleCallback?.(idleId);
  }
  const timerId = window.setTimeout(warm, 900);
  return () => window.clearTimeout(timerId);
}
