import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { MOTIVATION_QUOTES, WEEKDAY_LABELS_MON_SUN } from '@/src/lib/routineCatalog';
import {
  getAlarmRuntimeCapabilities,
  requestAlarmNotificationPermission,
} from '@/src/lib/routineNotifications';
import {
  addDaysToDateKey,
  computeDailySummary,
  computeHabitStreak,
  createEntityId,
  formatReadableDate,
  formatTimeDisplay,
  getMondayWeekdayIndex,
  getTimeOfDayGreeting,
  toggleHabitCompletionInState,
  toggleTaskCompletionInState,
  type ReminderRepeat,
  type RoutineState,
  type RoutineTask,
} from '@/src/lib/routineTracker';

interface TodayDashboardViewProps {
  state: RoutineState;
  todayKey: string;
  onUpdateState: (updater: (prev: RoutineState) => RoutineState) => void;
  onOpenReminders: () => void;
  onSwitchTab: (tab: 'today' | 'habits' | 'goals' | 'progress') => void;
}

interface TaskFormDraft {
  id: string | null;
  title: string;
  description: string;
  scheduledDate: string;
  scheduledTime: string;
  reminderEnabled: boolean;
  reminderTime: string;
  reminderRepeat: ReminderRepeat;
  reminderWeekdays: number[];
  goalId: string;
}

function createDefaultDraft(todayKey: string): TaskFormDraft {
  return {
    id: null,
    title: '',
    description: '',
    scheduledDate: todayKey,
    scheduledTime: '',
    reminderEnabled: false,
    reminderTime: '09:00',
    reminderRepeat: 'once',
    reminderWeekdays: [0, 1, 2, 3, 4, 5, 6],
    goalId: '',
  };
}

export function TodayDashboardView({
  state,
  todayKey,
  onUpdateState,
  onOpenReminders,
  onSwitchTab,
}: TodayDashboardViewProps) {
  const { lang, showToast } = useApp();
  const [quoteOffset, setQuoteOffset] = useState(0);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [draft, setDraft] = useState<TaskFormDraft>(() => createDefaultDraft(todayKey));

  const summary = useMemo(() => computeDailySummary(state, todayKey), [state, todayKey]);
  const readableDate = useMemo(() => formatReadableDate(todayKey, lang), [todayKey, lang]);
  const greeting = getTimeOfDayGreeting(lang);

  // Deterministic quote per date, cycling cleanly with optional manual step
  const activeQuote = useMemo(() => {
    const daySeed = todayKey.split('-').reduce((acc, n) => acc + Number(n), 0);
    const idx = (daySeed + quoteOffset) % MOTIVATION_QUOTES.length;
    return MOTIVATION_QUOTES[idx];
  }, [todayKey, quoteOffset]);

  const activeRemindersCount = useMemo(
    () =>
      state.tasks.filter((t) => !t.completed && t.reminder?.enabled).length +
      state.habits.filter((h) => !h.paused && h.reminder?.enabled).length,
    [state.tasks, state.habits]
  );

  const openAddForm = () => {
    setDraft(createDefaultDraft(todayKey));
    setShowTaskForm(true);
  };

  const openEditForm = (task: RoutineTask) => {
    setDraft({
      id: task.id,
      title: task.title,
      description: task.description,
      scheduledDate: task.scheduledDate,
      scheduledTime: task.scheduledTime,
      reminderEnabled: Boolean(task.reminder?.enabled),
      reminderTime: task.reminder?.time ?? (task.scheduledTime || '09:00'),
      reminderRepeat: task.reminder?.repeat ?? 'once',
      reminderWeekdays: task.reminder?.weekdays ?? [0, 1, 2, 3, 4, 5, 6],
      goalId: task.goalId ?? '',
    });
    setShowTaskForm(true);
  };

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = draft.title.trim();
    if (!cleanTitle) {
      showToast(lang === 'ur' ? 'براہ کرم کام کا عنوان لکھیں' : 'Please enter a task title');
      return;
    }

    if (draft.reminderEnabled) {
      const caps = getAlarmRuntimeCapabilities();
      if (caps.supportsWebNotifications && caps.notificationPermission === 'default') {
        await requestAlarmNotificationPermission();
      }
    }

    const now = Date.now();
    const reminderConfig = draft.reminderEnabled
      ? {
          enabled: true,
          time: draft.reminderTime || draft.scheduledTime || '09:00',
          repeat: draft.reminderRepeat,
          weekdays:
            draft.reminderWeekdays.length > 0
              ? draft.reminderWeekdays
              : [getMondayWeekdayIndex(draft.scheduledDate)],
          snoozedUntil: null,
          lastTriggeredKey: null,
        }
      : undefined;

    const selectedGoalId = draft.goalId || null;

    onUpdateState((prev) => {
      const taskId = draft.id ?? createEntityId('task');
      const nextTasks = draft.id
        ? prev.tasks.map((t) =>
            t.id === draft.id
              ? {
                  ...t,
                  title: cleanTitle,
                  description: draft.description.trim(),
                  scheduledDate: draft.scheduledDate,
                  scheduledTime: draft.scheduledTime,
                  reminder: reminderConfig,
                  goalId: selectedGoalId,
                  updatedAt: now,
                }
              : t
          )
        : [
            {
              id: taskId,
              title: cleanTitle,
              description: draft.description.trim(),
              scheduledDate: draft.scheduledDate,
              scheduledTime: draft.scheduledTime,
              completed: false,
              completedDate: null,
              completedAt: null,
              reminder: reminderConfig,
              goalId: selectedGoalId,
              createdAt: now,
              updatedAt: now,
            },
            ...prev.tasks,
          ];

      // Keep goal linkedTaskIds synced cleanly
      const nextGoals = prev.goals.map((g) => {
        const cleanLinked = g.linkedTaskIds.filter((id) => id !== taskId);
        return selectedGoalId === g.id
          ? { ...g, linkedTaskIds: [...cleanLinked, taskId], updatedAt: now }
          : { ...g, linkedTaskIds: cleanLinked };
      });

      return { ...prev, tasks: nextTasks, goals: nextGoals };
    });

    showToast(
      draft.id
        ? lang === 'ur'
          ? 'کام اپڈیٹ ہو گیا'
          : 'Task updated'
        : lang === 'ur'
          ? 'کام شامل کر دیا گیا'
          : 'Task added'
    );
    setShowTaskForm(false);
    setDraft(createDefaultDraft(todayKey));
  };

  const handleToggleTask = (taskId: string) => {
    onUpdateState((prev) => toggleTaskCompletionInState(prev, taskId, todayKey));
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(14);
    }
  };

  const handlePostponeTask = (task: RoutineTask) => {
    const tomorrowKey = addDaysToDateKey(todayKey, 1);
    onUpdateState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === task.id
          ? {
              ...t,
              scheduledDate: tomorrowKey,
              postponedFrom: t.scheduledDate,
              reminder: t.reminder ? { ...t.reminder, snoozedUntil: null } : undefined,
              updatedAt: Date.now(),
            }
          : t
      ),
    }));
    showToast(lang === 'ur' ? 'کام کل پر منتقل کر دیا گیا' : 'Task postponed to tomorrow');
  };

  const handleDeleteTask = (taskId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
      goals: prev.goals.map((g) => ({
        ...g,
        linkedTaskIds: g.linkedTaskIds.filter((id) => id !== taskId),
      })),
    }));
    showToast(lang === 'ur' ? 'کام حذف کر دیا گیا' : 'Task deleted');
  };

  const handleMoveOverdueToToday = () => {
    onUpdateState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        !t.completed && t.scheduledDate < todayKey
          ? { ...t, scheduledDate: todayKey, postponedFrom: t.scheduledDate, updatedAt: Date.now() }
          : t
      ),
    }));
    showToast(lang === 'ur' ? 'پچھلے نامکمل کام آج میں شامل ہو گئے' : 'Earlier tasks moved to today');
  };

  const handleToggleHabitToday = (habitId: string) => {
    onUpdateState((prev) => toggleHabitCompletionInState(prev, habitId, todayKey));
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(14);
    }
  };

  const toggleDraftWeekday = (wd: number) => {
    setDraft((prev) => {
      const exists = prev.reminderWeekdays.includes(wd);
      const next = exists
        ? prev.reminderWeekdays.filter((d) => d !== wd)
        : [...prev.reminderWeekdays, wd].sort((a, b) => a - b);
      return { ...prev, reminderWeekdays: next };
    });
  };

  const sortedTodayTasks = useMemo(
    () =>
      [...summary.dueTasks].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.scheduledTime && b.scheduledTime) {
          return a.scheduledTime.localeCompare(b.scheduledTime);
        }
        if (a.scheduledTime) return -1;
        if (b.scheduledTime) return 1;
        return b.createdAt - a.createdAt;
      }),
    [summary.dueTasks]
  );

  return (
    <div className="space-y-5">
      {/* Daily Header Summary Card */}
      <section className="noor-card relative overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              {readableDate.weekday} · {readableDate.dateText}
            </p>
            <h2 className="noor-title mt-1 text-2xl font-bold text-foreground sm:text-3xl">
              {greeting}
            </h2>
            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
              {summary.totalItems > 0
                ? lang === 'ur'
                  ? `آج کے ${summary.completedItems} مکمل · ${summary.remainingItems} باقی`
                  : `${summary.completedItems} completed · ${summary.remainingItems} remaining today`
                : lang === 'ur'
                  ? 'آج کا دن ترتیب دیں — کام یا عادت شامل کریں'
                  : 'Plan your day — add a task or daily habit below'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenReminders}
              className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-btn border border-border bg-surface/80 px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/45"
            >
              <i className="ri-notification-3-line text-primary" />
              <span>{lang === 'ur' ? 'یاد دہانیاں' : 'Reminders'}</span>
              <span className="font-bold text-primary tabular-nums">{activeRemindersCount}</span>
            </button>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {lang === 'ur' ? 'آج کی مجموعی پیش رفت' : "Today's overall progress"}
            </span>
            <span className="font-display text-2xl font-bold text-primary tabular-nums">
              {summary.percentage}%
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
              style={{ width: `${summary.percentage}%` }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground tabular-nums">
            <span>
              {lang === 'ur'
                ? `کام: ${summary.tasksCompleted}/${summary.tasksTotal}`
                : `Tasks: ${summary.tasksCompleted}/${summary.tasksTotal}`}
              {' · '}
              {lang === 'ur'
                ? `عادتیں: ${summary.habitsCompleted}/${summary.habitsTotal}`
                : `Habits: ${summary.habitsCompleted}/${summary.habitsTotal}`}
            </span>
            {summary.totalItems > 0 && summary.percentage === 100 && (
              <span className="font-semibold text-primary">
                <i className="ri-check-double-line mr-1" />
                {lang === 'ur' ? 'ماشاء اللہ، آج کا ہدف مکمل!' : 'All routine items completed today'}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Compact Motivational Section */}
      <section className="flex items-center justify-between gap-3 rounded-card border border-primary/20 bg-primary/5 px-4 py-3">
        <div className="flex min-w-0 flex-1 items-start gap-2.5">
          <i className="ri-sparkling-line mt-0.5 shrink-0 text-base text-primary" />
          <p className="min-w-0 flex-1 break-words text-xs font-medium leading-relaxed text-foreground sm:text-sm">
            {lang === 'ur' ? activeQuote.ur : activeQuote.en}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setQuoteOffset((o) => o + 1)}
          aria-label={lang === 'ur' ? 'اگلا پیغام' : 'Next message'}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-card hover:text-primary"
        >
          <i className="ri-refresh-line text-base" />
        </button>
      </section>

      {/* Optional Catch-up Banner for Earlier Incomplete Tasks */}
      {summary.overdueIncompleteTasks.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-accent/35 bg-accent/8 px-4 py-3 text-xs">
          <span className="min-w-0 flex-1 break-words font-medium text-foreground">
            {lang === 'ur'
              ? `گزشتہ دنوں کے ${summary.overdueIncompleteTasks.length} نامکمل کام باقی ہیں`
              : `${summary.overdueIncompleteTasks.length} earlier incomplete task${summary.overdueIncompleteTasks.length === 1 ? '' : 's'} waiting`}
          </span>
          <button
            type="button"
            onClick={handleMoveOverdueToToday}
            className="min-h-[38px] shrink-0 cursor-pointer rounded-btn border border-accent/45 bg-card px-3 text-[11px] font-semibold text-foreground hover:border-primary"
          >
            {lang === 'ur' ? 'آج میں منتقل کریں' : 'Move to Today'}
          </button>
        </div>
      )}

      <div className="grid min-w-0 gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Left Column: Today's Tasks */}
        <section className="noor-card min-w-0 overflow-hidden p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-foreground">
                {lang === 'ur' ? 'آج کے کام' : "Today's Tasks"}
              </h3>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {summary.tasksTotal > 0
                  ? lang === 'ur'
                    ? `${summary.tasksCompleted} از ${summary.tasksTotal} مکمل`
                    : `${summary.tasksCompleted} of ${summary.tasksTotal} completed`
                  : lang === 'ur'
                    ? 'کوئی کام درج نہیں'
                    : 'No tasks scheduled for today'}
              </p>
            </div>
            <button
              type="button"
              onClick={openAddForm}
              className="noor-btn-primary min-h-[44px] shrink-0 !px-3.5 !py-2 !text-xs"
            >
              <i className="ri-add-line" />
              {lang === 'ur' ? 'کام شامل کریں' : 'Add Task'}
            </button>
          </div>

          {/* Add / Edit Task Form */}
          {showTaskForm && (
            <form
              onSubmit={handleSaveTask}
              className="mt-4 space-y-3 rounded-xl border border-primary/30 bg-surface/75 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-primary">
                  {draft.id
                    ? lang === 'ur'
                      ? 'کام میں ترمیم'
                      : 'Edit Task'
                    : lang === 'ur'
                      ? 'نیا کام شامل کریں'
                      : 'New Task'}
                </p>
                <button
                  type="button"
                  onClick={() => setShowTaskForm(false)}
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  {lang === 'ur' ? 'منسوخ' : 'Cancel'}
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-foreground">
                  {lang === 'ur' ? 'عنوان' : 'Task title'}
                </label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                  placeholder={lang === 'ur' ? 'کام لکھیں…' : 'What needs to get done?'}
                  className="noor-input mt-1 w-full"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-foreground">
                  {lang === 'ur' ? 'تفصیل (اختیاری)' : 'Description (optional)'}
                </label>
                <input
                  type="text"
                  value={draft.description}
                  onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                  placeholder={lang === 'ur' ? 'مختصر نوٹ…' : 'Brief note or detail…'}
                  className="noor-input mt-1 w-full"
                />
              </div>

              <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <label className="block text-[11px] font-semibold text-foreground">
                    {lang === 'ur' ? 'تاریخ' : 'Date'}
                  </label>
                  <input
                    type="date"
                    value={draft.scheduledDate}
                    onChange={(e) => setDraft((d) => ({ ...d, scheduledDate: e.target.value }))}
                    className="noor-input mt-1 w-full"
                    dir="ltr"
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-[11px] font-semibold text-foreground">
                    {lang === 'ur' ? 'مقررہ وقت (اختیاری)' : 'Time (optional)'}
                  </label>
                  <input
                    type="time"
                    value={draft.scheduledTime}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        scheduledTime: e.target.value,
                        reminderTime: d.reminderEnabled ? d.reminderTime : e.target.value || d.reminderTime,
                      }))
                    }
                    className="noor-input mt-1 w-full"
                    dir="ltr"
                  />
                </div>
              </div>

              {state.goals.length > 0 && (
                <div>
                  <label className="block text-[11px] font-semibold text-foreground">
                    {lang === 'ur' ? 'ہدف سے منسلک کریں (اختیاری)' : 'Link to Goal (optional)'}
                  </label>
                  <select
                    value={draft.goalId}
                    onChange={(e) => setDraft((d) => ({ ...d, goalId: e.target.value }))}
                    className="noor-input mt-1 w-full"
                  >
                    <option value="">{lang === 'ur' ? 'کوئی ہدف نہیں' : 'No goal linked'}</option>
                    {state.goals.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="rounded-xl border border-border/80 bg-card/70 p-3">
                <label className="flex min-h-[36px] cursor-pointer items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    <i className="ri-notification-3-line mr-1.5 text-primary" />
                    {lang === 'ur' ? 'یاد دہانی مقرر کریں' : 'Set Reminder'}
                  </span>
                  <input
                    type="checkbox"
                    checked={draft.reminderEnabled}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        reminderEnabled: e.target.checked,
                        reminderTime: d.scheduledTime || d.reminderTime || '09:00',
                      }))
                    }
                    className="h-4 w-4 accent-[rgb(var(--n-primary))]"
                  />
                </label>

                {draft.reminderEnabled && (
                  <div className="mt-2.5 space-y-2.5 border-t border-border/70 pt-2.5">
                    <div className="grid min-w-0 gap-2.5 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label className="block text-[11px] font-medium text-muted-foreground">
                          {lang === 'ur' ? 'یاد دہانی کا وقت' : 'Reminder time'}
                        </label>
                        <input
                          type="time"
                          value={draft.reminderTime}
                          onChange={(e) => setDraft((d) => ({ ...d, reminderTime: e.target.value }))}
                          className="noor-input mt-1 w-full"
                          dir="ltr"
                        />
                      </div>
                      <div className="min-w-0">
                        <label className="block text-[11px] font-medium text-muted-foreground">
                          {lang === 'ur' ? 'دہرائی' : 'Repeat'}
                        </label>
                        <select
                          value={draft.reminderRepeat}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              reminderRepeat: e.target.value as ReminderRepeat,
                            }))
                          }
                          className="noor-input mt-1 w-full"
                        >
                          <option value="once">
                            {lang === 'ur' ? 'صرف ایک بار' : 'Once on scheduled date'}
                          </option>
                          <option value="daily">{lang === 'ur' ? 'روزانہ' : 'Repeat daily'}</option>
                          <option value="weekdays">
                            {lang === 'ur' ? 'مخصوص دن' : 'Selected weekdays'}
                          </option>
                        </select>
                      </div>
                    </div>

                    {draft.reminderRepeat === 'weekdays' && (
                      <div className="flex flex-wrap gap-1.5">
                        {WEEKDAY_LABELS_MON_SUN.map((wd) => {
                          const active = draft.reminderWeekdays.includes(wd.idx);
                          return (
                            <button
                              key={wd.idx}
                              type="button"
                              onClick={() => toggleDraftWeekday(wd.idx)}
                              className={`min-h-[36px] min-w-[40px] cursor-pointer rounded-lg border px-2 text-[11px] font-semibold transition-colors ${
                                active
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-border bg-surface text-foreground'
                              }`}
                            >
                              {lang === 'ur' ? wd.shortUr : wd.shortEn}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowTaskForm(false)}
                  className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
                >
                  {lang === 'ur' ? 'منسوخ' : 'Cancel'}
                </button>
                <button type="submit" className="noor-btn-primary min-h-[44px] !px-5 !text-xs">
                  {draft.id
                    ? lang === 'ur'
                      ? 'تبدیلیاں محفوظ کریں'
                      : 'Save Changes'
                    : lang === 'ur'
                      ? 'شامل کریں'
                      : 'Add Task'}
                </button>
              </div>
            </form>
          )}

          {/* Tasks Checklist */}
          {sortedTodayTasks.length === 0 && !showTaskForm ? (
            <div className="mt-4 rounded-xl border border-dashed border-border bg-surface/40 p-6 text-center">
              <p className="text-xs font-medium text-muted-foreground">
                {lang === 'ur'
                  ? 'آج کے لیے کوئی کام درج نہیں۔ اپنا پہلا کام شامل کر کے آغاز کریں۔'
                  : 'No tasks scheduled for today yet. Add a task to get started.'}
              </p>
              <button
                type="button"
                onClick={openAddForm}
                className="noor-btn-ghost mt-3 min-h-[44px] !px-4 !text-xs text-primary"
              >
                <i className="ri-add-line" />
                {lang === 'ur' ? 'پہلا کام شامل کریں' : 'Add Your First Task'}
              </button>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border/70">
              {sortedTodayTasks.map((task) => {
                const timeText = formatTimeDisplay(task.scheduledTime, lang);
                const remText = task.reminder?.enabled
                  ? formatTimeDisplay(task.reminder.time, lang)
                  : '';
                return (
                  <li key={task.id} className="flex min-w-0 flex-wrap items-start justify-between gap-2 py-3">
                    <div className="flex min-w-[min(100%,14rem)] flex-1 items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleToggleTask(task.id)}
                        aria-label={
                          task.completed
                            ? lang === 'ur'
                              ? 'نامکمل کریں'
                              : 'Mark incomplete'
                            : lang === 'ur'
                              ? 'مکمل کریں'
                              : 'Mark completed'
                        }
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-muted/70"
                      >
                        <i
                          className={`text-2xl ${
                            task.completed
                              ? 'ri-checkbox-circle-fill text-primary'
                              : 'ri-checkbox-blank-circle-line text-muted-foreground'
                          }`}
                        />
                      </button>

                      <div className="min-w-0 flex-1 pt-1">
                        <p
                          className={`break-words text-sm font-semibold leading-snug ${
                            task.completed
                              ? 'text-muted-foreground line-through'
                              : 'text-foreground'
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="mt-0.5 break-words text-xs text-muted-foreground">
                            {task.description}
                          </p>
                        )}
                        {(timeText || remText) && (
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground tabular-nums">
                            {timeText && (
                              <span className="inline-flex items-center gap-1">
                                <i className="ri-time-line text-primary" />
                                {timeText}
                              </span>
                            )}
                            {remText && !task.completed && (
                              <span className="inline-flex items-center gap-1 text-primary">
                                <i className="ri-notification-3-line" />
                                {remText}
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="ml-auto flex shrink-0 items-center gap-0.5 pt-0.5 rtl:ml-0 rtl:mr-auto">
                      {!task.completed && (
                        <button
                          type="button"
                          onClick={() => handlePostponeTask(task)}
                          title={lang === 'ur' ? 'کل پر منتقل کریں' : 'Postpone to tomorrow'}
                          aria-label={lang === 'ur' ? 'کل پر منتقل کریں' : 'Postpone to tomorrow'}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <i className="ri-calendar-schedule-line text-base" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditForm(task)}
                        title={lang === 'ur' ? 'ترمیم' : 'Edit task'}
                        aria-label={lang === 'ur' ? 'ترمیم' : 'Edit task'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <i className="ri-edit-line text-base" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        title={lang === 'ur' ? 'حذف' : 'Delete task'}
                        aria-label={lang === 'ur' ? 'حذف' : 'Delete task'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500"
                      >
                        <i className="ri-delete-bin-line text-base" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Right Column: Due Today Habits Quick Check */}
        <section className="noor-card min-w-0 overflow-hidden p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-foreground">
                {lang === 'ur' ? 'آج کی عادتیں' : 'Habits Due Today'}
              </h3>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {summary.habitsTotal > 0
                  ? lang === 'ur'
                    ? `${summary.habitsCompleted} از ${summary.habitsTotal} مکمل`
                    : `${summary.habitsCompleted} of ${summary.habitsTotal} checked`
                  : lang === 'ur'
                    ? 'آج کوئی طے شدہ عادت نہیں'
                    : 'No habits scheduled today'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSwitchTab('habits')}
              className="min-h-[40px] shrink-0 cursor-pointer px-2 text-xs font-semibold text-primary hover:underline"
            >
              {lang === 'ur' ? 'انتظام کریں' : 'Manage'}
            </button>
          </div>

          {summary.dueHabits.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-border bg-surface/40 p-5 text-center">
              <p className="text-xs text-muted-foreground">
                {lang === 'ur'
                  ? 'آپ "میری عادتیں" سیکشن سے اپنی پسند کی عادتیں شامل یا فعال کر سکتے ہیں۔'
                  : 'Create custom habits or pick optional starter habits from My Habits.'}
              </p>
              <button
                type="button"
                onClick={() => onSwitchTab('habits')}
                className="noor-btn-ghost mt-3 min-h-[44px] !px-4 !text-xs text-primary"
              >
                <i className="ri-repeat-line" />
                {lang === 'ur' ? 'میری عادتیں کھولیں' : 'Go to My Habits'}
              </button>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border/70">
              {summary.dueHabits.map((habit) => {
                const done = habit.completionDates.includes(todayKey);
                const streak = computeHabitStreak(habit, todayKey);
                return (
                  <li key={habit.id} className="flex min-w-0 items-center gap-2.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggleHabitToday(habit.id)}
                      className="flex min-h-[48px] min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-xl px-1 text-left transition-colors hover:bg-muted/50 rtl:text-right"
                    >
                      <i
                        className={`shrink-0 text-2xl ${
                          done
                            ? 'ri-checkbox-circle-fill text-primary'
                            : 'ri-checkbox-blank-circle-line text-muted-foreground'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className={`break-words text-sm font-semibold ${
                            done ? 'text-muted-foreground line-through' : 'text-foreground'
                          }`}
                        >
                          {habit.title}
                        </p>
                        {habit.reminder?.enabled && (
                          <p className="text-[11px] text-muted-foreground tabular-nums">
                            <i className="ri-notification-3-line mr-1 text-primary" />
                            {formatTimeDisplay(habit.reminder.time, lang)}
                          </p>
                        )}
                      </div>
                    </button>
                    <span className="shrink-0 text-xs font-bold text-primary tabular-nums">
                      {streak.currentStreak}
                      {lang === 'ur' ? ' دن' : 'd'}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
