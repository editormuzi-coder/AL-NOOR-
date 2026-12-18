import { useEffect, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { MyGoalsView } from '@/src/components/routine/MyGoalsView';
import { MyHabitsView } from '@/src/components/routine/MyHabitsView';
import { MyProgressView } from '@/src/components/routine/MyProgressView';
import { RemindersModal } from '@/src/components/routine/RemindersModal';
import { RoutineOnboarding } from '@/src/components/routine/RoutineOnboarding';
import { TodayDashboardView } from '@/src/components/routine/TodayDashboardView';
import { useApp } from '@/src/context/AppContext';
import { toLocalDateKey, useRoutineStore } from '@/src/lib/routineTracker';

export type RoutineTabKey = 'today' | 'habits' | 'goals' | 'progress';

export function RoutineTrackerPage() {
  const { lang, showToast } = useApp();
  const [state, setState] = useRoutineStore();
  const [activeTab, setActiveTab] = useState<RoutineTabKey>('today');
  const [remindersOpen, setRemindersOpen] = useState(false);
  const [todayKey, setTodayKey] = useState(() => toLocalDateKey());

  // Automatically roll over todayKey at local midnight or tab resume
  useEffect(() => {
    const syncDate = () => {
      const next = toLocalDateKey();
      setTodayKey((prev) => (prev === next ? prev : next));
    };

    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 1, 0);
    const delay = Math.max(1000, Math.min(nextMidnight.getTime() - now.getTime(), 15 * 60 * 1000));
    const timer = window.setTimeout(syncDate, delay);

    const onWake = () => {
      if (document.visibilityState === 'visible') syncDate();
    };
    document.addEventListener('visibilitychange', onWake);
    window.addEventListener('focus', syncDate);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onWake);
      window.removeEventListener('focus', syncDate);
    };
  }, [todayKey]);

  const tabs: Array<{ key: RoutineTabKey; icon: string; en: string; ur: string }> = [
    { key: 'today', icon: 'ri-sun-line', en: 'Today', ur: 'آج' },
    { key: 'habits', icon: 'ri-repeat-line', en: 'My Habits', ur: 'میری عادتیں' },
    { key: 'goals', icon: 'ri-flag-line', en: 'My Goals', ur: 'میرے اہداف' },
    { key: 'progress', icon: 'ri-bar-chart-2-line', en: 'My Progress', ur: 'میری کارکردگی' },
  ];

  const dismissMigrationBanner = () => {
    setState((prev) => ({
      ...prev,
      migratedSummary: null,
    }));
  };

  return (
    <div className="min-w-0 space-y-4">
      <PageHeader
        backTo="/features"
        actions={
          <button
            type="button"
            onClick={() => setRemindersOpen(true)}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-btn border border-border bg-surface/85 px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/45"
          >
            <i className="ri-notification-3-line text-primary" />
            <span>{lang === 'ur' ? 'یاد دہانیاں' : 'Reminders'}</span>
          </button>
        }
      />

      <header className="flex flex-wrap items-end justify-between gap-2 px-0.5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
            {lang === 'ur' ? 'روزانہ کا نظم و تسلسل' : 'Daily Routine & Tracker'}
          </p>
          <h1 className="noor-title text-xl font-bold text-foreground sm:text-2xl">
            {lang === 'ur' ? 'آج کی روٹین، عادات اور اہداف' : 'Tasks, Habits & Goals'}
          </h1>
        </div>
      </header>

      {/* Preserved Legacy Data Notice (shown once if existing prayer/Quran/Sadaqah logs were migrated) */}
      {state.migratedSummary && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-primary/30 bg-primary/8 px-4 py-3 text-xs">
          <p className="min-w-0 flex-1 break-words text-foreground">
            <i className="ri-history-line mr-1.5 text-primary" />
            {lang === 'ur'
              ? 'آپ کے پچھلے عبادت و تلاوت ریکارڈز کو نئے عادات ٹریکر میں محفوظ طریقے سے منتقل کر دیا گیا ہے۔'
              : 'Your previous tracker history has been safely preserved as habits in the new Daily Routine & Tracker.'}
          </p>
          <button
            type="button"
            onClick={dismissMigrationBanner}
            className="min-h-[36px] cursor-pointer rounded-lg px-2.5 text-[11px] font-semibold text-primary hover:bg-primary/10"
          >
            {lang === 'ur' ? 'ٹھیک ہے' : 'Got it'}
          </button>
        </div>
      )}

      {!state.onboardingDone ? (
        <RoutineOnboarding
          state={state}
          onComplete={(next) => {
            setState(next);
            showToast(lang === 'ur' ? 'آپ کی روٹین تیار ہے!' : 'Routine ready!');
          }}
          onSkip={() => {
            setState((prev) => ({ ...prev, onboardingDone: true }));
          }}
        />
      ) : (
        <>
          {/* Clean 4-Tab Bar (44px+ hit targets) */}
          <nav
            aria-label={lang === 'ur' ? 'روٹین سیکشنز' : 'Routine sections'}
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex min-h-[46px] min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors sm:gap-2 sm:px-3 ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                      : 'border-border bg-card text-foreground hover:border-primary/45'
                  }`}
                >
                  <i className={`${tab.icon} shrink-0 text-base`} />
                  <span className="truncate">{lang === 'ur' ? tab.ur : tab.en}</span>
                </button>
              );
            })}
          </nav>

          {activeTab === 'today' && (
            <TodayDashboardView
              state={state}
              todayKey={todayKey}
              onUpdateState={setState}
              onOpenReminders={() => setRemindersOpen(true)}
              onSwitchTab={setActiveTab}
            />
          )}

          {activeTab === 'habits' && (
            <MyHabitsView state={state} todayKey={todayKey} onUpdateState={setState} />
          )}

          {activeTab === 'goals' && (
            <MyGoalsView state={state} todayKey={todayKey} onUpdateState={setState} />
          )}

          {activeTab === 'progress' && (
            <MyProgressView state={state} todayKey={todayKey} />
          )}
        </>
      )}

      <RemindersModal
        open={remindersOpen}
        state={state}
        onUpdateState={setState}
        onClose={() => setRemindersOpen(false)}
      />
    </div>
  );
}
