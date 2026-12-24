import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import {
  restoreSubViewScroll,
  saveSubViewScroll,
  useBackHandler,
} from '@/src/lib/backNavigation';
import type { AzkarCategoryId } from '@/src/lib/deenJourneyData';
import {
  addCustomGoodDeed,
  completeAzkarItem,
  computeDaySummary,
  deleteCustomGoodDeed,
  getDayRecord,
  resetAzkarItem,
  resetDayOnly,
  setAzkarContentLang,
  setAzkarTranslationEnabled,
  setConditionalApplicable,
  setSalahMode,
  setSalahOnTime,
  setSunnahRakahCount,
  setWitrTiming,
  stepAzkarCount,
  stepWbwWordCount,
  toggleConditionalDone,
  toggleFarzSalah,
  toggleGoodDeed,
  toggleSadaqahItem,
  toggleSpecialWorship,
  toggleSunnahPrayer,
  toLocalDateKey,
  updateGoals,
  updateQuranDayLog,
  updateReminderPrefs,
  updateTahajjudNote,
  useDeenJourneyStore,
  type CelebrationEvent,
  type MutationResult,
} from '@/src/lib/deenJourneyStore';
import { AzkarScreen } from '@/src/components/deenJourney/AzkarScreen';
import {
  CelebrationOverlay,
  type CelebrationMode,
} from '@/src/components/deenJourney/CelebrationOverlay';
import {
  hasSeenDeenJourneyIntro,
  markDeenJourneyIntroSeen,
} from '@/src/lib/deenJourneyGuides';
import {
  DeenJourneyDashboard,
  type DeenJourneyView,
} from '@/src/components/deenJourney/DeenJourneyDashboard';
import { FirstTimeIntro } from '@/src/components/deenJourney/FirstTimeIntro';
import { GoodDeedsScreen } from '@/src/components/deenJourney/GoodDeedsScreen';
import { QuranJourneyScreen } from '@/src/components/deenJourney/QuranJourneyScreen';
import { RemindersSheet } from '@/src/components/deenJourney/RemindersSheet';
import { Sadaqah360Screen } from '@/src/components/deenJourney/Sadaqah360Screen';
import { SalahScreen } from '@/src/components/deenJourney/SalahScreen';
import { SpecialWorshipScreen } from '@/src/components/deenJourney/SpecialWorshipScreen';
import { SunnahScreen } from '@/src/components/deenJourney/SunnahScreen';
import { TahajjudScreen } from '@/src/components/deenJourney/TahajjudScreen';
import { WeeklyReportScreen } from '@/src/components/deenJourney/WeeklyReportScreen';

const SCROLL_KEY = 'deen-journey:dashboard';
const VALID_VIEWS = new Set<DeenJourneyView>([
  'dashboard',
  'salah',
  'sunnah',
  'tahajjud',
  'azkar',
  'quran',
  'sadaqah',
  'deeds',
  'special',
  'performance',
]);

const VALID_AZKAR_CATS = new Set<AzkarCategoryId>([
  'morning',
  'evening',
  'after_salah',
  'before_sleep',
  'waking_up',
  'daily_duas',
  'travel',
  'tasbihat',
  'other',
]);

export function DeenJourneyPage() {
  const { lang, settings, showToast } = useApp();
  const isUr = lang === 'ur';
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useDeenJourneyStore();
  const [todayKey, setTodayKey] = useState(() => toLocalDateKey());
  const [celebration, setCelebration] = useState<CelebrationEvent | null>(null);
  const [remindersOpen, setRemindersOpen] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(() => !hasSeenDeenJourneyIntro());

  const initialViewParam = searchParams.get('view') as DeenJourneyView | null;
  const initialCatParam = searchParams.get('cat') as AzkarCategoryId | null;

  const [view, setView] = useState<DeenJourneyView>(() =>
    initialViewParam && VALID_VIEWS.has(initialViewParam) ? initialViewParam : 'dashboard'
  );
  const [azkarInitialCat, setAzkarInitialCat] = useState<AzkarCategoryId | undefined>(() =>
    initialCatParam && VALID_AZKAR_CATS.has(initialCatParam) ? initialCatParam : undefined
  );

  // Sync deep-link ?view= and ?cat= changes from Home screen reminders
  useEffect(() => {
    const param = searchParams.get('view') as DeenJourneyView | null;
    const cat = searchParams.get('cat') as AzkarCategoryId | null;
    if (param && VALID_VIEWS.has(param)) {
      setView((prev) => {
        if (prev !== param) {
          window.scrollTo({ top: 0, behavior: 'auto' });
          return param;
        }
        return prev;
      });
    } else if (!param) {
      setView((prev) => (prev !== 'dashboard' ? 'dashboard' : prev));
    }
    if (cat && VALID_AZKAR_CATS.has(cat)) {
      setAzkarInitialCat(cat);
    }
  }, [searchParams]);

  // Automatic local midnight rollover without losing history
  useEffect(() => {
    const checkDate = () => {
      const current = toLocalDateKey();
      setTodayKey((prev) => (prev === current ? prev : current));
    };
    const timer = window.setInterval(checkDate, 30_000);
    window.addEventListener('focus', checkDate);
    document.addEventListener('visibilitychange', checkDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', checkDate);
      document.removeEventListener('visibilitychange', checkDate);
    };
  }, []);

  const navigateView = useCallback(
    (next: DeenJourneyView, azkarCat?: AzkarCategoryId) => {
      if (azkarCat) setAzkarInitialCat(azkarCat);
      if (next === view && !azkarCat) return;
      if (view === 'dashboard' && next !== 'dashboard') {
        saveSubViewScroll(SCROLL_KEY);
      }
      setView(next);
      if (next === 'dashboard') {
        setSearchParams({}, { replace: true });
        restoreSubViewScroll(SCROLL_KEY);
      } else {
        const params: Record<string, string> = { view: next };
        if (next === 'azkar' && azkarCat) params.cat = azkarCat;
        setSearchParams(params, { replace: true });
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [view, setSearchParams]
  );

  const handleCloseIntro = useCallback(() => {
    markDeenJourneyIntroSeen();
    setShowIntro(false);
  }, []);

  useBackHandler(
    view !== 'dashboard' || remindersOpen || (view === 'dashboard' && showIntro),
    useCallback(() => {
      if (remindersOpen) {
        setRemindersOpen(false);
        return true;
      }
      if (view === 'dashboard' && showIntro) {
        handleCloseIntro();
        return true;
      }
      navigateView('dashboard');
      return true;
    }, [remindersOpen, view, showIntro, handleCloseIntro, navigateView])
  );

  const celebrationMode: CelebrationMode = settings.celebrationAnimations ?? 'full';

  const applyMutation = useCallback(
    (result: MutationResult, preferQuietToast = false) => {
      setState(result.nextState);
      if (result.events.length === 0) return;
      const priority = { daily_goal: 3, category: 2, item: 1 };
      const best = [...result.events].sort(
        (a, b) => priority[b.level] - priority[a.level]
      )[0];
      if (preferQuietToast && best.level === 'item') {
        showToast(
          isUr
            ? 'الحمد للہ! اللہ آپ کا یہ نیک عمل قبول فرمائے۔'
            : 'Alhamdulillah! May Allah accept your good deed.'
        );
        return;
      }
      if (celebrationMode !== 'off') {
        setCelebration(best);
      }
    },
    [setState, celebrationMode, showToast, isUr]
  );

  const record = useMemo(() => getDayRecord(state, todayKey), [state, todayKey]);
  const summary = useMemo(() => computeDaySummary(state, todayKey), [state, todayKey]);

  const handleDismissCelebration = useCallback(() => setCelebration(null), []);

  const handleResetToday = useCallback(() => {
    setState(resetDayOnly(state, todayKey));
    showToast(
      isUr
        ? 'آج کا ریکارڈ صاف کر دیا گیا (گزشتہ دن محفوظ ہیں)'
        : 'Today’s checklist cleared (past history preserved)'
    );
  }, [state, todayKey, setState, showToast, isUr]);

  const headerMeta = useMemo(() => {
    switch (view) {
      case 'salah':
        return {
          title: summary.isFriday
            ? isUr
              ? 'فرض نمازیں اور جمعہ'
              : 'Faraiz & Jumu‘ah'
            : isUr
              ? 'فرض نمازیں'
              : 'Five Daily Faraiz',
          icon: 'ri-time-line',
        };
      case 'sunnah':
        return { title: isUr ? 'سنن، وتر اور نوافل' : 'Sunnah, Witr & Nawafil', icon: 'ri-sparkling-line' };
      case 'tahajjud':
        return { title: isUr ? 'تہجد اور قیام اللیل' : 'Tahajjud & Qiyam-ul-Layl', icon: 'ri-moon-clear-line' };
      case 'azkar':
        return { title: isUr ? 'اذکار اور مسنون دعائیں' : 'Azkar & Masnoon Duas', icon: 'ri-fingerprint-line' };
      case 'quran':
        return { title: isUr ? 'قرآنی سفر' : 'Quran Journey', icon: 'ri-book-open-line' };
      case 'sadaqah':
        return { title: isUr ? '۳۶۰° روزانہ صدقہ' : '360° Daily Sadaqah', icon: 'ri-heart-3-line' };
      case 'deeds':
        return { title: isUr ? 'نیک اعمال' : 'Daily Good Deeds', icon: 'ri-hand-heart-line' };
      case 'special':
        return { title: isUr ? 'جمعہ اور موسمی عبادات' : 'Jumu‘ah & Weekly Sunnahs', icon: 'ri-calendar-event-line' };
      case 'performance':
        return { title: isUr ? 'رپورٹس اور تسلسل' : 'Consistency & History', icon: 'ri-bar-chart-grouped-line' };
      default:
        return { title: isUr ? 'میرا دینی سفر' : 'My Deen Journey', icon: 'ri-compass-3-line' };
    }
  }, [view, isUr, summary.isFriday]);

  return (
    <div className="space-y-4">
      {view === 'dashboard' ? (
        <PageHeader
          eyebrow={isUr ? 'اسمارٹ اسلامی عبادت ساتھی' : 'Daily Ibadah Companion'}
          title={headerMeta.title}
          subtitle={
            isUr
              ? 'فرائض، سنن، نوافل، اذکار، قرآن، وتر اور تہجد کا آسان اور مستند نظام'
              : 'Faraiz, Sunnah, Nawafil, Witr, Tahajjud, complete Azkar, Quran & real history'
          }
          icon={headerMeta.icon}
        />
      ) : (
        <div className="flex items-center gap-3 pb-1">
          <button
            type="button"
            onClick={() => navigateView('dashboard')}
            aria-label={isUr ? 'واپس ڈیش بورڈ' : 'Back to Dashboard'}
            className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-3"
          >
            <i className="ri-arrow-left-line text-lg rtl:rotate-180" />
            <span className="hidden text-xs sm:inline">
              {isUr ? 'ڈیش بورڈ' : 'Dashboard'}
            </span>
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-primary">
              {isUr ? 'میرا دینی سفر' : 'My Deen Journey'}
            </p>
            <h1
              className={
                isUr
                  ? 'font-urdu truncate text-lg font-bold text-foreground'
                  : 'truncate font-display text-lg font-bold text-foreground'
              }
            >
              {headerMeta.title}
            </h1>
          </div>
        </div>
      )}

      {view === 'dashboard' && showIntro && (
        <FirstTimeIntro
          isUr={isUr}
          onComplete={handleCloseIntro}
          onSkip={handleCloseIntro}
        />
      )}

      {view === 'dashboard' && !showIntro && (
        <DeenJourneyDashboard
          state={state}
          record={record}
          summary={summary}
          goals={state.goals}
          onNavigate={navigateView}
          onQuickToggleSalah={(id) => applyMutation(toggleFarzSalah(state, todayKey, id), true)}
          onToggleSunnah={(id, rakahs) =>
            applyMutation(toggleSunnahPrayer(state, todayKey, id, rakahs), true)
          }
          onChangeSunnahRakahs={(id, rakahs) =>
            setState(setSunnahRakahCount(state, todayKey, id, rakahs))
          }
          onSetWitrTiming={(timing) => setState(setWitrTiming(state, todayKey, timing))}
          onToggleSadaqah={(id) => applyMutation(toggleSadaqahItem(state, todayKey, id), true)}
          onToggleAzkarComplete={(id) => applyMutation(completeAzkarItem(state, todayKey, id), true)}
          onToggleGoodDeed={(id) => applyMutation(toggleGoodDeed(state, todayKey, id), true)}
          onToggleSpecial={(id) => applyMutation(toggleSpecialWorship(state, todayKey, id), true)}
          onOpenReminders={() => setRemindersOpen(true)}
          onOpenGuide={() => setShowIntro(true)}
          onResetToday={handleResetToday}
        />
      )}

      {view === 'salah' && (
        <SalahScreen
          record={record}
          summary={summary}
          onToggleSalah={(id) => applyMutation(toggleFarzSalah(state, todayKey, id))}
          onSetSalahMode={(id, mode) => setState(setSalahMode(state, todayKey, id, mode))}
          onSetSalahOnTime={(id, onTime) => setState(setSalahOnTime(state, todayKey, id, onTime))}
          onSetConditionalApplicable={(id, applicable) =>
            setState(setConditionalApplicable(state, todayKey, id, applicable))
          }
          onToggleConditionalDone={(id) => setState(toggleConditionalDone(state, todayKey, id))}
          onToggleSunnah={(id, rakahs) =>
            applyMutation(toggleSunnahPrayer(state, todayKey, id, rakahs))
          }
          onChangeSunnahRakahs={(id, rakahs) =>
            setState(setSunnahRakahCount(state, todayKey, id, rakahs))
          }
          onSetWitrTiming={(timing) => setState(setWitrTiming(state, todayKey, timing))}
          onToggleSpecial={(id) => applyMutation(toggleSpecialWorship(state, todayKey, id))}
          onOpenAzkar={(cat) => navigateView('azkar', cat)}
          onGoToSunnah={() => navigateView('sunnah')}
          onGoToTahajjud={() => navigateView('tahajjud')}
        />
      )}

      {view === 'sunnah' && (
        <SunnahScreen
          record={record}
          summary={summary}
          onToggleSunnah={(id, rakahs) =>
            applyMutation(toggleSunnahPrayer(state, todayKey, id, rakahs))
          }
          onChangeRakahs={(id, rakahs) =>
            setState(setSunnahRakahCount(state, todayKey, id, rakahs))
          }
          onSetWitrTiming={(timing) => setState(setWitrTiming(state, todayKey, timing))}
          onGoToSadaqah={() => navigateView('sadaqah')}
          onGoToTahajjud={() => navigateView('tahajjud')}
        />
      )}

      {view === 'tahajjud' && (
        <TahajjudScreen
          record={record}
          onToggleSunnah={(id, rakahs) =>
            applyMutation(toggleSunnahPrayer(state, todayKey, id, rakahs))
          }
          onChangeRakahs={(id, rakahs) =>
            setState(setSunnahRakahCount(state, todayKey, id, rakahs))
          }
          onSetWitrTiming={(timing) => setState(setWitrTiming(state, todayKey, timing))}
          onUpdateNote={(patch) => setState(updateTahajjudNote(state, todayKey, patch))}
        />
      )}

      {view === 'azkar' && (
        <AzkarScreen
          record={record}
          summary={summary}
          initialCategory={azkarInitialCat}
          contentLang={state.azkarContentLang}
          translationEnabled={state.azkarTranslationEnabled}
          onChangeContentLang={(l) => setState(setAzkarContentLang(state, l))}
          onToggleTranslation={(enabled) =>
            setState(setAzkarTranslationEnabled(state, enabled))
          }
          onStepCount={(id, delta) => applyMutation(stepAzkarCount(state, todayKey, id, delta))}
          onCompleteItem={(id) => applyMutation(completeAzkarItem(state, todayKey, id))}
          onResetItem={(id) => setState(resetAzkarItem(state, todayKey, id).nextState)}
        />
      )}

      {view === 'quran' && (
        <QuranJourneyScreen
          record={record}
          summary={summary}
          pagesGoal={state.goals.quranPagesGoal}
          wbwTarget={state.goals.wbwTarget}
          onUpdateQuran={(patch) => applyMutation(updateQuranDayLog(state, todayKey, patch))}
          onUpdateGoal={(pagesGoal) => setState(updateGoals(state, { quranPagesGoal: pagesGoal }))}
          onUpdateWbwTarget={(wbwTarget) => setState(updateGoals(state, { wbwTarget }))}
          onStepWbwWord={(wordKey, wordArabic, meaningEn, meaningUr, delta) =>
            applyMutation(
              stepWbwWordCount(state, todayKey, wordKey, wordArabic, meaningEn, meaningUr, delta)
            )
          }
        />
      )}

      {view === 'sadaqah' && (
        <Sadaqah360Screen
          record={record}
          summary={summary}
          onToggleSadaqah={(id) => applyMutation(toggleSadaqahItem(state, todayKey, id))}
        />
      )}

      {view === 'deeds' && (
        <GoodDeedsScreen
          record={record}
          summary={summary}
          customDeeds={state.customGoodDeeds}
          goodDeedsGoal={state.goals.goodDeedsGoal}
          onToggleDeed={(id) => applyMutation(toggleGoodDeed(state, todayKey, id))}
          onAddCustomDeed={(title) => setState(addCustomGoodDeed(state, title))}
          onDeleteCustomDeed={(id) => setState(deleteCustomGoodDeed(state, id))}
          onUpdateGoal={(goodDeedsGoal) => setState(updateGoals(state, { goodDeedsGoal }))}
        />
      )}

      {view === 'special' && (
        <SpecialWorshipScreen
          record={record}
          onToggleSpecial={(id) => applyMutation(toggleSpecialWorship(state, todayKey, id))}
        />
      )}

      {view === 'performance' && <WeeklyReportScreen state={state} todayKey={todayKey} />}

      <RemindersSheet
        open={remindersOpen}
        prefs={state.reminders}
        onChange={(patch) => setState(updateReminderPrefs(state, patch))}
        onClose={() => setRemindersOpen(false)}
      />

      <CelebrationOverlay
        event={celebration}
        mode={celebrationMode}
        lang={lang}
        onDismiss={handleDismissCelebration}
        onOpenAfterSalah={() => navigateView('azkar', 'after_salah')}
      />
    </div>
  );
}
