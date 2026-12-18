import { useEffect, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  buildHabitSnoozeReminder,
  buildTaskSnoozeReminder,
  dispatchRoutineWebNotification,
  findDueAndNextRoutineReminders,
  markRoutineReminderFired,
  playGentleReminderTone,
  type ActiveRoutineReminder,
} from '@/src/lib/routineNotifications';
import {
  formatTimeDisplay,
  toLocalDateKey,
  toggleHabitCompletionInState,
  toggleTaskCompletionInState,
  useRoutineStore,
} from '@/src/lib/routineTracker';

export function RoutineReminderHost() {
  const { lang, showToast } = useApp();
  const [state, setState] = useRoutineStore();
  const [activePrompt, setActivePrompt] = useState<ActiveRoutineReminder | null>(null);

  useEffect(() => {
    let timerId: number | null = null;
    let disposed = false;

    const evaluate = () => {
      if (disposed) return;
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }

      const nowMs = Date.now();
      const { dueNow, earliestNext } = findDueAndNextRoutineReminders(state, nowMs, 60_000);

      if (dueNow.length > 0) {
        const first = dueNow[0];
        markRoutineReminderFired(first.dedupeKey);

        // Record lastTriggeredKey & clear expired snooze on that entity so it never double-fires
        setState((prev) => ({
          ...prev,
          tasks:
            first.kind === 'task'
              ? prev.tasks.map((t) =>
                  t.id === first.entityId && t.reminder
                    ? {
                        ...t,
                        reminder: {
                          ...t.reminder,
                          snoozedUntil: null,
                          lastTriggeredKey: first.dedupeKey,
                        },
                      }
                    : t
                )
              : prev.tasks,
          habits:
            first.kind === 'habit'
              ? prev.habits.map((h) =>
                  h.id === first.entityId && h.reminder
                    ? {
                        ...h,
                        reminder: {
                          ...h.reminder,
                          snoozedUntil: null,
                          lastTriggeredKey: first.dedupeKey,
                        },
                      }
                    : h
                )
              : prev.habits,
        }));

        if (state.notificationSettings.soundEnabled) {
          playGentleReminderTone();
        }

        const notifTitle =
          first.kind === 'habit'
            ? lang === 'ur'
              ? `عادت کی یاد دہانی: ${first.title}`
              : `Habit Reminder: ${first.title}`
            : lang === 'ur'
              ? `کام کی یاد دہانی: ${first.title}`
              : `Task Reminder: ${first.title}`;
        const notifBody =
          first.description ||
          (lang === 'ur'
            ? `وقت: ${formatTimeDisplay(first.timeLabel, lang)} — ابھی مکمل کریں`
            : `Scheduled for ${formatTimeDisplay(first.timeLabel, lang)}`);

        void dispatchRoutineWebNotification(notifTitle, notifBody, first.dedupeKey);

        setActivePrompt({
          kind: first.kind,
          entityId: first.entityId,
          title: first.title,
          description: first.description,
          timeLabel: first.timeLabel,
          dateKey: first.dateKey,
          dedupeKey: first.dedupeKey,
          triggeredAt: nowMs,
        });
      }

      if (earliestNext) {
        const waitMs = Math.max(250, Math.min(earliestNext.triggerAtMs - nowMs + 100, 5 * 60 * 1000));
        timerId = window.setTimeout(evaluate, waitMs);
      } else {
        // Re-check at next local midnight so daily/weekday reminders rollover automatically
        const tomorrow = new Date(nowMs);
        tomorrow.setHours(24, 0, 1, 0);
        const untilMidnight = Math.max(5000, Math.min(tomorrow.getTime() - nowMs, 15 * 60 * 1000));
        timerId = window.setTimeout(evaluate, untilMidnight);
      }
    };

    evaluate();

    const onWake = () => {
      if (document.visibilityState === 'visible') {
        evaluate();
      }
    };
    document.addEventListener('visibilitychange', onWake);
    window.addEventListener('focus', evaluate);
    window.addEventListener('pageshow', evaluate);

    return () => {
      disposed = true;
      if (timerId !== null) window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', onWake);
      window.removeEventListener('focus', evaluate);
      window.removeEventListener('pageshow', evaluate);
    };
  }, [state, lang, setState]);

  // Dismiss prompt automatically if user marks the item completed elsewhere
  useEffect(() => {
    if (!activePrompt) return;
    if (activePrompt.kind === 'task') {
      const task = state.tasks.find((t) => t.id === activePrompt.entityId);
      if (!task || task.completed || !task.reminder?.enabled) {
        setActivePrompt(null);
      }
    } else {
      const habit = state.habits.find((h) => h.id === activePrompt.entityId);
      if (
        !habit ||
        habit.paused ||
        !habit.reminder?.enabled ||
        habit.completionDates.includes(toLocalDateKey())
      ) {
        setActivePrompt(null);
      }
    }
  }, [activePrompt, state.tasks, state.habits]);

  if (!activePrompt) return null;

  const handleMarkCompleted = () => {
    const todayKey = toLocalDateKey();
    setState((prev) =>
      activePrompt.kind === 'task'
        ? toggleTaskCompletionInState(prev, activePrompt.entityId, todayKey)
        : toggleHabitCompletionInState(prev, activePrompt.entityId, todayKey)
    );
    showToast(lang === 'ur' ? 'مکمل کے طور پر محفوظ کر لیا گیا' : 'Marked as completed');
    setActivePrompt(null);
  };

  const handleSnooze = (minutes: number) => {
    const nowMs = Date.now();
    setState((prev) => ({
      ...prev,
      tasks:
        activePrompt.kind === 'task'
          ? prev.tasks.map((t) =>
              t.id === activePrompt.entityId ? buildTaskSnoozeReminder(t, minutes, nowMs) : t
            )
          : prev.tasks,
      habits:
        activePrompt.kind === 'habit'
          ? prev.habits.map((h) =>
              h.id === activePrompt.entityId ? buildHabitSnoozeReminder(h, minutes, nowMs) : h
            )
          : prev.habits,
    }));
    showToast(
      lang === 'ur'
        ? `${minutes} منٹ کے لیے مؤخر کر دیا گیا`
        : `Snoozed for ${minutes} minutes`
    );
    setActivePrompt(null);
  };

  const handleDisableReminder = () => {
    setState((prev) => ({
      ...prev,
      tasks:
        activePrompt.kind === 'task'
          ? prev.tasks.map((t) =>
              t.id === activePrompt.entityId && t.reminder
                ? { ...t, reminder: { ...t.reminder, enabled: false, snoozedUntil: null } }
                : t
            )
          : prev.tasks,
      habits:
        activePrompt.kind === 'habit'
          ? prev.habits.map((h) =>
              h.id === activePrompt.entityId && h.reminder
                ? { ...h, reminder: { ...h.reminder, enabled: false, snoozedUntil: null } }
                : h
            )
          : prev.habits,
    }));
    showToast(lang === 'ur' ? 'یاد دہانی بند کر دی گئی' : 'Reminder disabled');
    setActivePrompt(null);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[85] mx-auto w-full max-w-md px-3 sm:bottom-[calc(6.75rem+env(safe-area-inset-bottom))]"
    >
      <div className="noor-card animate-pop overflow-hidden border-primary/45 bg-card/95 p-4 shadow-lift backdrop-blur-md">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <i className="ri-notification-3-line text-lg" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                {activePrompt.kind === 'habit'
                  ? lang === 'ur'
                    ? 'عادت کی یاد دہانی'
                    : 'Habit Reminder'
                  : lang === 'ur'
                    ? 'کام کی یاد دہانی'
                    : 'Task Reminder'}
                {' · '}
                {formatTimeDisplay(activePrompt.timeLabel, lang)}
              </span>
              <button
                type="button"
                onClick={() => setActivePrompt(null)}
                aria-label={lang === 'ur' ? 'بند کریں' : 'Dismiss'}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <i className="ri-close-line text-base" />
              </button>
            </div>
            <p className="mt-0.5 break-words text-sm font-bold text-foreground">{activePrompt.title}</p>
            {activePrompt.description && (
              <p className="mt-0.5 line-clamp-2 break-words text-xs text-muted-foreground">
                {activePrompt.description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleMarkCompleted}
            className="noor-btn-primary min-h-[40px] flex-1 !px-3 !py-1.5 !text-xs"
          >
            <i className="ri-check-line" />
            {lang === 'ur' ? 'مکمل ہو گیا' : 'Mark Completed'}
          </button>
          <button
            type="button"
            onClick={() => handleSnooze(10)}
            className="noor-btn-ghost min-h-[40px] !px-3 !py-1.5 !text-xs"
          >
            <i className="ri-time-line" />
            {lang === 'ur' ? '۱۰ منٹ بعد' : 'Snooze 10m'}
          </button>
          <button
            type="button"
            onClick={handleDisableReminder}
            className="noor-btn-ghost min-h-[40px] !px-2.5 !py-1.5 !text-xs text-muted-foreground"
            title={lang === 'ur' ? 'یاد دہانی بند کریں' : 'Disable reminder'}
          >
            <i className="ri-notification-off-line" />
            {lang === 'ur' ? 'بند' : 'Disable'}
          </button>
        </div>
      </div>
    </div>
  );
}
