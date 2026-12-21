import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import { AppShell } from '@/src/components/Layout';
import { SaveToCollectionModal } from '@/src/components/collection/SaveToCollectionModal';
import { AppProvider } from '@/src/context/AppContext';
import { CollectionProvider } from '@/src/context/CollectionContext';
import { scheduleTabPrefetchWarmUp } from '@/src/lib/routePrefetch';
import { HomePage } from '@/src/pages/HomePage';

const LibraryPage = lazy(() =>
  import('@/src/pages/LibraryPage').then((m) => ({ default: m.LibraryPage }))
);
const QuranListPage = lazy(() =>
  import('@/src/pages/QuranPages').then((m) => ({ default: m.QuranListPage }))
);
const SurahReaderPage = lazy(() =>
  import('@/src/pages/QuranPages').then((m) => ({ default: m.SurahReaderPage }))
);
const HadithCollectionsPage = lazy(() =>
  import('@/src/pages/HadithPages').then((m) => ({ default: m.HadithCollectionsPage }))
);
const HadithBookPage = lazy(() =>
  import('@/src/pages/HadithPages').then((m) => ({ default: m.HadithBookPage }))
);
const HadithChapterPage = lazy(() =>
  import('@/src/pages/HadithPages').then((m) => ({ default: m.HadithChapterPage }))
);
const DuasPage = lazy(() =>
  import('@/src/pages/DuasPage').then((m) => ({ default: m.DuasPage }))
);
const FiqhListPage = lazy(() =>
  import('@/src/pages/FiqhPages').then((m) => ({ default: m.FiqhListPage }))
);
const FiqhCategoryOrLegacyPage = lazy(() =>
  import('@/src/pages/FiqhPages').then((m) => ({ default: m.FiqhCategoryOrLegacyPage }))
);
const FiqhMaslaPage = lazy(() =>
  import('@/src/pages/FiqhPages').then((m) => ({ default: m.FiqhMaslaPage }))
);
const SeerahPage = lazy(() =>
  import('@/src/pages/SeerahPage').then((m) => ({ default: m.SeerahPage }))
);
const SeerahBookPage = lazy(() =>
  import('@/src/pages/SeerahPage').then((m) => ({ default: m.SeerahBookPage }))
);
const AsmaUlHusnaPage = lazy(() =>
  import('@/src/pages/AsmaUlHusnaPage').then((m) => ({ default: m.AsmaUlHusnaPage }))
);
const ToolsHubPage = lazy(() =>
  import('@/src/pages/ToolsHubPage').then((m) => ({ default: m.ToolsHubPage }))
);
const PrayerToolPage = lazy(() =>
  import('@/src/pages/PrayerToolPage').then((m) => ({ default: m.PrayerToolPage }))
);
const QiblaPage = lazy(() =>
  import('@/src/pages/QiblaPage').then((m) => ({ default: m.QiblaPage }))
);
const ZakatPage = lazy(() =>
  import('@/src/pages/CalculatorsPages').then((m) => ({ default: m.ZakatPage }))
);
const InheritancePage = lazy(() =>
  import('@/src/pages/CalculatorsPages').then((m) => ({ default: m.InheritancePage }))
);
const TasbeehPage = lazy(() =>
  import('@/src/pages/TasbeehAndUtilitiesPages').then((m) => ({ default: m.TasbeehPage }))
);
const FeaturesHubPage = lazy(() =>
  import('@/src/pages/FeaturesHubPage').then((m) => ({ default: m.FeaturesHubPage }))
);
const TajweedPage = lazy(() =>
  import('@/src/pages/FeaturesPages').then((m) => ({ default: m.TajweedPage }))
);
const LearnPage = lazy(() =>
  import('@/src/pages/LearnPage').then((m) => ({ default: m.LearnPage }))
);
const DeenJourneyPage = lazy(() =>
  import('@/src/pages/DeenJourneyPage').then((m) => ({ default: m.DeenJourneyPage }))
);
const IslamicQuizPage = lazy(() =>
  import('@/src/pages/IslamicQuizPage').then((m) => ({ default: m.IslamicQuizPage }))
);
const CardStudioPage = lazy(() =>
  import('@/src/pages/CardStudioPage').then((m) => ({ default: m.CardStudioPage }))
);
const AgentPage = lazy(() =>
  import('@/src/pages/AgentAndAccountPages').then((m) => ({ default: m.AgentPage }))
);
const SettingsPage = lazy(() =>
  import('@/src/pages/AgentAndAccountPages').then((m) => ({ default: m.SettingsPage }))
);
const CollectionPage = lazy(() =>
  import('@/src/pages/CollectionPage').then((m) => ({ default: m.CollectionPage }))
);
const NotFoundPage = lazy(() =>
  import('@/src/pages/AgentAndAccountPages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[38vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
    </div>
  );
}

export default function App() {
  useEffect(() => scheduleTabPrefetchWarmUp(), []);

  return (
    <ErrorBoundary>
      <AppProvider>
        <CollectionProvider>
          <BrowserRouter basename="/">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<AppShell />}>
                  <Route index element={<HomePage />} />
                  <Route path="library" element={<LibraryPage />} />
                  <Route path="library/collection" element={<CollectionPage />} />
                  <Route path="library/quran" element={<QuranListPage />} />
                  <Route path="library/quran/:id" element={<SurahReaderPage />} />
                  <Route path="library/hadith" element={<HadithCollectionsPage />} />
                  <Route path="library/hadith/:bookId" element={<HadithBookPage />} />
                  <Route path="library/hadith/:bookId/:chapterId" element={<HadithChapterPage />} />
                  <Route path="library/duas" element={<DuasPage />} />
                  <Route path="library/fiqh" element={<FiqhListPage />} />
                  <Route path="library/fiqh/:categoryOrLegacyId" element={<FiqhCategoryOrLegacyPage />} />
                  <Route path="library/fiqh/:categoryId/:maslaId" element={<FiqhMaslaPage />} />
                  <Route path="library/seerah" element={<SeerahPage />} />
                  <Route path="library/seerah/:bookId" element={<SeerahBookPage />} />
                  <Route path="library/asma-ul-husna" element={<AsmaUlHusnaPage />} />
                  <Route path="tools" element={<ToolsHubPage />} />
                  <Route path="tools/prayer" element={<PrayerToolPage />} />
                  <Route path="tools/qibla" element={<QiblaPage />} />
                  <Route path="tools/zakat" element={<ZakatPage />} />
                  <Route path="tools/inheritance" element={<InheritancePage />} />
                  <Route path="tools/tasbeeh" element={<TasbeehPage />} />
                  <Route path="features" element={<FeaturesHubPage />} />
                  <Route path="features/tajweed" element={<TajweedPage />} />
                  <Route path="features/quiz" element={<IslamicQuizPage />} />
                  <Route path="features/learn" element={<LearnPage />} />
                  <Route path="features/deen-journey" element={<DeenJourneyPage />} />
                  <Route path="features/card-studio" element={<CardStudioPage />} />
                  <Route path="agent" element={<AgentPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
            <SaveToCollectionModal />
          </BrowserRouter>
        </CollectionProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}
