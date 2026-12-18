import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  PREDEFINED_HABITS,
  WEEKDAY_LABELS_MON_SUN,
  type PredefinedHabitTemplate,
} from '@/src/lib/routineCatalog';
import {
  getAlarmRuntimeCapabilities,
  requestAlarmNotificationPermission,
} from '@/src/lib/routineNotifications';
import {
  computeHabitStreak,
  createEntityId,
  formatTimeDisplay,
  getWeekDateKeys,
  isHabitScheduledDayPattern,
  isHabitScheduledOnDate,
  toggleHabitCompletionInState,
  type RoutineHabit,
  type RoutineState,
} from '@/src/lib/routineTracker';

interface MyHabitsViewProps {
  state: RoutineState;
  todayKey: string;
  onUpdateState: (updater: (prev: RoutineState) => RoutineState) => void;
}

interface HabitFormDraft {
  id: string | null;
  title: string;
  description: string;
  scheduleType: 'daily' | 'custom';
  weekdays: number[];
  reminderEnabled: boolean;
  reminderTime: string;
  goalId: string;
}

function createEmptyHabitDraft(): HabitFormDraft {
  return {
    id: null,
    title: '',
    description: '',
    scheduleType: 'daily',
    weekdays: [0, 1, 2, 3, 4, 5, 6],
    reminderEnabled: false,
    reminderTime: '08:00',
    goalId: '',
  };
}

export function MyHabitsView({ state, todayKey, onUpdateState }: MyHabitsViewProps) {
  const { lang, showToast } = useApp();
  const [filter, setFilter] = useState<'active' | 'paused' | 'all'>('active');
  const [showForm, setShowForm] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [draft, setDraft] = useState<HabitFormDraft>(() => createEmptyHabitDraft());

  const currentWeekKeys = useMemo(() => getWeekDateKeys(todayKey, 0), [todayKey]);

  const filteredHabits = useMemo(() => {
    if (filter === 'active') return state.habits.filter((h) => !h.paused);
    if (filter === 'paused') return state.habits.filter((h) => h.paused);
    return state.habits;
  }, [state.habits, filter]);

  const existingPresetKeys = useMemo(
    () => new Set(state.habits.map((h) => h.presetKey).filter((k): k is string => Boolean(k))),
    [state.habits]
  );

  const openCreateForm = () => {
    setDraft(createEmptyHabitDraft());
    setShowForm(true);
  };

  const openEditForm = (habit: RoutineHabit) => {
    setDraft({
      id: habit.id,
      title: habit.title,
      description: habit.description,
      scheduleType: habit.scheduleType,
      weekdays: [...habit.weekdays],
      reminderEnabled: Boolean(habit.reminder?.enabled),
      reminderTime: habit.reminder?.time ?? '08:00',
      goalId: habit.goalId ?? '',
    });
    setShowForm(true);
  };

  const toggleDraftWeekday = (wd: number) => {
    setDraft((prev) => {
      const exists = prev.weekdays.includes(wd);
      const next = exists
        ? prev.weekdays.filter((d) => d !== wd)
        : [...prev.weekdays, wd].sort((a, b) => a - b);
      return { ...prev, weekdays: next };
    });
  };

  const handleSaveHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = draft.title.trim();
    if (!cleanTitle) {
      showToast(lang === 'ur' ? 'عادت کا نام درج کریں' : 'Please enter a habit name');
      return;
    }
    if (draft.scheduleType === 'custom' && draft.weekdays.length === 0) {
      showToast(
        lang === 'ur' ? 'کم از کم ایک دن منتخب کریں' : 'Select at least one weekday'
      );
      return;
    }

    if (draft.reminderEnabled) {
      const caps = getAlarmRuntimeCapabilities();
      if (caps.supportsWebNotifications && caps.notificationPermission === 'default') {
        await requestAlarmNotificationPermission();
      }
    }

    const now = Date.now();
    const finalWeekdays =
      draft.scheduleType === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : [...draft.weekdays];
    const reminderConfig = draft.reminderEnabled
      ? {
          enabled: true,
          time: draft.reminderTime || '08:00',
          repeat: (draft.scheduleType === 'daily' ? 'daily' : 'weekdays') as 'daily' | 'weekdays',
          weekdays: finalWeekdays,
          snoozedUntil: null,
          lastTriggeredKey: null,
        }
      : undefined;

    const selectedGoalId = draft.goalId || null;

    onUpdateState((prev) => {
      const habitId = draft.id ?? createEntityId('habit');
      const nextHabits = draft.id
        ? prev.habits.map((h) =>
            h.id === draft.id
              ? {
                  ...h,
                  title: cleanTitle,
                  description: draft.description.trim(),
                  scheduleType: draft.scheduleType,
                  weekdays: finalWeekdays,
                  reminder: reminderConfig,
                  goalId: selectedGoalId,
                  updatedAt: now,
                }
              : h
          )
        : [
            {
              id: habitId,
              title: cleanTitle,
              description: draft.description.trim(),
              scheduleType: draft.scheduleType,
              weekdays: finalWeekdays,
              paused: false,
              reminder: reminderConfig,
              goalId: selectedGoalId,
              completionDates: [],
              createdAt: now,
              updatedAt: now,
            },
            ...prev.habits,
          ];

      const nextGoals = prev.goals.map((g) => {
        const cleanLinked = g.linkedHabitIds.filter((id) => id !== habitId);
        return selectedGoalId === g.id
          ? { ...g, linkedHabitIds: [...cleanLinked, habitId], updatedAt: now }
          : { ...g, linkedHabitIds: cleanLinked };
      });

      return { ...prev, habits: nextHabits, goals: nextGoals };
    });

    showToast(
      draft.id
        ? lang === 'ur'
          ? 'عادت اپڈیٹ ہو گئی'
          : 'Habit updated'
        : lang === 'ur'
          ? 'نئی عادت شامل ہو گئی'
          : 'Habit added'
    );
    setShowForm(false);
    setDraft(createEmptyHabitDraft());
  };

  const handleAddPresetHabit = (tpl: PredefinedHabitTemplate) => {
    const now = Date.now();
    onUpdateState((prev) => ({
      ...prev,
      habits: [
        {
          id: createEntityId('habit'),
          title: lang === 'ur' ? tpl.titleUr : tpl.title,
          description: lang === 'ur' ? tpl.descriptionUr : tpl.description,
          scheduleType: tpl.defaultScheduleType,
          weekdays: [...tpl.defaultWeekdays],
          paused: false,
          reminder: tpl.defaultReminderTime
            ? {
                enabled: false,
                time: tpl.defaultReminderTime,
                repeat: tpl.defaultScheduleType === 'daily' ? 'daily' : 'weekdays',
                weekdays: [...tpl.defaultWeekdays],
              }
            : undefined,
          completionDates: [],
          presetKey: tpl.key,
          createdAt: now,
          updatedAt: now,
        },
        ...prev.habits,
      ],
    }));
    showToast(
      lang === 'ur'
        ? `${tpl.titleUr} شامل کر دی گئی`
        : `${tpl.title} added to your habits`
    );
  };

  const handleTogglePaused = (habitId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId
          ? {
              ...h,
              paused: !h.paused,
              reminder: h.reminder ? { ...h.reminder, snoozedUntil: null } : undefined,
              updatedAt: Date.now(),
            }
          : h
      ),
    }));
  };

  const handleDeleteHabit = (habitId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
      goals: prev.goals.map((g) => ({
        ...g,
        linkedHabitIds: g.linkedHabitIds.filter((id) => id !== habitId),
      })),
    }));
    showToast(lang === 'ur' ? 'عادت حذف کر دی گئی' : 'Habit deleted');
  };

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? 'میری عادتیں' : 'My Habits'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'روزانہ یا ہفتے کے مخصوص دنوں کی عادتیں ترتیب دیں اور تسلسل برقرار رکھیں۔'
                : 'Repeating daily or weekday routines with honest streak tracking.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowLibrary((v) => !v)}
              className="noor-btn-ghost min-h-[44px] !px-3.5 !py-2 !text-xs"
            >
              <i className="ri-sparkling-line text-primary" />
              {lang === 'ur' ? 'تیار شدہ عادتیں' : 'Suggested Habits'}
            </button>
            <button
              type="button"
              onClick={openCreateForm}
              className="noor-btn-primary min-h-[44px] !px-4 !py-2 !text-xs"
            >
              <i className="ri-add-line" />
              {lang === 'ur' ? 'نئی عادت' : 'New Habit'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(['active', 'paused', 'all'] as const).map((tab) => {
            const count =
              tab === 'active'
                ? state.habits.filter((h) => !h.paused).length
                : tab === 'paused'
                  ? state.habits.filter((h) => h.paused).length
                  : state.habits.length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[40px] cursor-pointer rounded-btn border px-3 text-xs font-semibold transition-colors tabular-nums ${
                  filter === tab
                    ? 'border-primary bg-primary/12 text-primary'
                    : 'border-border bg-surface/60 text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'active'
                  ? lang === 'ur'
                    ? 'فعال'
                    : 'Active'
                  : tab === 'paused'
                    ? lang === 'ur'
                      ? 'موقوف'
                      : 'Paused'
                    : lang === 'ur'
                      ? 'سب'
                      : 'All'}{' '}
                ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Optional Suggested Habits Picker */}
      {showLibrary && (
        <section className="noor-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-foreground">
                {lang === 'ur' ? 'اختیاری ابتدائی عادتیں' : 'Optional Starter Habits'}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'جن عادتوں کو شامل کرنا چاہیں ان پر کلک کریں۔'
                  : 'Tap any habit you would like to add to your routine.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLibrary(false)}
              className="min-h-[40px] cursor-pointer px-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              {lang === 'ur' ? 'بند کریں' : 'Close'}
            </button>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {PREDEFINED_HABITS.map((tpl) => {
              const alreadyAdded = existingPresetKeys.has(tpl.key);
              return (
                <div
                  key={tpl.key}
                  className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-foreground">
                      {lang === 'ur' ? tpl.titleUr : tpl.title}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {lang === 'ur' ? tpl.descriptionUr : tpl.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => handleAddPresetHabit(tpl)}
                    className={`min-h-[40px] shrink-0 cursor-pointer rounded-btn border px-3 text-xs font-semibold transition-colors ${
                      alreadyAdded
                        ? 'cursor-default border-border bg-muted text-muted-foreground'
                        : 'border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
                    }`}
                  >
                    {alreadyAdded
                      ? lang === 'ur'
                        ? 'شامل ہے'
                        : 'Added'
                      : lang === 'ur'
                        ? '+ شامل کریں'
                        : '+ Add'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Create / Edit Habit Form */}
      {showForm && (
        <form
          onSubmit={handleSaveHabit}
          className="noor-card space-y-3.5 border-primary/35 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-primary">
              {draft.id
                ? lang === 'ur'
                  ? 'عادت میں ترمیم کریں'
                  : 'Edit Habit'
                : lang === 'ur'
                  ? 'نئی عادت بنائیں'
                  : 'Create Custom Habit'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              {lang === 'ur' ? 'منسوخ' : 'Cancel'}
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-foreground">
              {lang === 'ur' ? 'عادت کا نام' : 'Habit name'}
            </label>
            <input
              type="text"
              required
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder={lang === 'ur' ? 'مثلاً: فجر کے بعد تلاوت' : 'e.g. Evening Reading'}
              className="noor-input mt-1 w-full"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-foreground">
              {lang === 'ur' ? 'مختصر تفصیل (اختیاری)' : 'Description (optional)'}
            </label>
            <input
              type="text"
              value={draft.description}
              onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
              placeholder={lang === 'ur' ? 'هدف یا نوٹ…' : 'Short note or target…'}
              className="noor-input mt-1 w-full"
            />
          </div>

          <div>
            <p className="text-[11px] font-semibold text-foreground">
              {lang === 'ur' ? 'شیڈول' : 'Schedule'}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2 sm:flex-nowrap">
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, scheduleType: 'daily' }))}
                className={`min-h-[42px] min-w-0 flex-1 cursor-pointer rounded-btn border px-3 text-xs font-semibold transition-colors ${
                  draft.scheduleType === 'daily'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                {lang === 'ur' ? 'ہر روز' : 'Daily (Every Day)'}
              </button>
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, scheduleType: 'custom' }))}
                className={`min-h-[42px] min-w-0 flex-1 cursor-pointer rounded-btn border px-3 text-xs font-semibold transition-colors ${
                  draft.scheduleType === 'custom'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                {lang === 'ur' ? 'ہفتے کے مخصوص دن' : 'Custom Weekdays'}
              </button>
            </div>

            {draft.scheduleType === 'custom' && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {WEEKDAY_LABELS_MON_SUN.map((wd) => {
                  const selected = draft.weekdays.includes(wd.idx);
                  return (
                    <button
                      key={wd.idx}
                      type="button"
                      onClick={() => toggleDraftWeekday(wd.idx)}
                      className={`min-h-[40px] min-w-[44px] cursor-pointer rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-primary bg-primary/15 text-primary'
                          : 'border-border bg-surface text-muted-foreground'
                      }`}
                    >
                      {lang === 'ur' ? wd.shortUr : wd.shortEn}
                    </button>
                  );
                })}
              </div>
            )}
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

          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <label className="flex min-h-[36px] cursor-pointer items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                <i className="ri-notification-3-line mr-1.5 text-primary" />
                {lang === 'ur' ? 'یاد دہانی کا وقت مقرر کریں' : 'Habit Reminder'}
              </span>
              <input
                type="checkbox"
                checked={draft.reminderEnabled}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, reminderEnabled: e.target.checked }))
                }
                className="h-4 w-4 accent-[rgb(var(--n-primary))]"
              />
            </label>
            {draft.reminderEnabled && (
              <div className="mt-2.5 border-t border-border/70 pt-2.5">
                <label className="block text-[11px] text-muted-foreground">
                  {lang === 'ur' ? 'طے شدہ دنوں پر یاد دہانی کا وقت' : 'Reminder time on scheduled days'}
                </label>
                <input
                  type="time"
                  value={draft.reminderTime}
                  onChange={(e) => setDraft((d) => ({ ...d, reminderTime: e.target.value }))}
                  className="noor-input mt-1 w-full max-w-[11rem]"
                  dir="ltr"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
            >
              {lang === 'ur' ? 'منسوخ' : 'Cancel'}
            </button>
            <button type="submit" className="noor-btn-primary min-h-[44px] !px-5 !text-xs">
              {draft.id
                ? lang === 'ur'
                  ? 'محفوظ کریں'
                  : 'Save Habit'
                : lang === 'ur'
                  ? 'عادت شامل کریں'
                  : 'Create Habit'}
            </button>
          </div>
        </form>
      )}

      {/* Habit List */}
      {filteredHabits.length === 0 ? (
        <section className="noor-card p-8 text-center">
          <p className="text-sm font-semibold text-foreground">
            {filter === 'paused'
              ? lang === 'ur'
                ? 'کوئی موقوف عادت نہیں ہے۔'
                : 'No paused habits.'
              : lang === 'ur'
                ? 'ابھی کوئی عادت شامل نہیں کی گئی۔'
                : 'No habits added yet.'}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {lang === 'ur'
              ? 'اپنی پسند کی نئی عادت بنائیں یا تیار شدہ عادتوں میں سے منتخب کریں۔'
              : 'Create your own custom habit or pick optional ideas from Suggested Habits.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowLibrary(true)}
              className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
            >
              {lang === 'ur' ? 'تیار شدہ عادتیں دیکھیں' : 'Browse Suggested Habits'}
            </button>
            <button
              type="button"
              onClick={openCreateForm}
              className="noor-btn-primary min-h-[44px] !px-4 !text-xs"
            >
              <i className="ri-add-line" />
              {lang === 'ur' ? 'عادت بنائیں' : 'Create Habit'}
            </button>
          </div>
        </section>
      ) : (
        <div className="grid min-w-0 gap-3.5 md:grid-cols-2">
          {filteredHabits.map((habit) => {
            const doneToday = habit.completionDates.includes(todayKey);
            const scheduledToday = isHabitScheduledOnDate(habit, todayKey);
            const streak = computeHabitStreak(habit, todayKey);
            const scheduleSummary =
              habit.scheduleType === 'daily'
                ? lang === 'ur'
                  ? 'روزانہ'
                  : 'Daily'
                : habit.weekdays
                    .map((wd) =>
                      lang === 'ur'
                        ? WEEKDAY_LABELS_MON_SUN[wd]?.shortUr
                        : WEEKDAY_LABELS_MON_SUN[wd]?.shortEn
                    )
                    .join(', ');

            return (
              <article
                key={habit.id}
                className={`noor-card flex min-w-0 flex-col justify-between overflow-hidden p-4 ${
                  habit.paused ? 'opacity-75' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5">
                    <button
                      type="button"
                      disabled={habit.paused}
                      onClick={() =>
                        onUpdateState((prev) => toggleHabitCompletionInState(prev, habit.id, todayKey))
                      }
                      className="flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left disabled:cursor-default rtl:text-right"
                    >
                      <i
                        className={`mt-0.5 shrink-0 text-2xl ${
                          habit.paused
                            ? 'ri-pause-circle-line text-muted-foreground'
                            : doneToday
                              ? 'ri-checkbox-circle-fill text-primary'
                              : 'ri-checkbox-blank-circle-line text-muted-foreground'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-sm font-bold text-foreground">{habit.title}</h3>
                        {habit.description && (
                          <p className="mt-0.5 line-clamp-2 break-words text-xs text-muted-foreground">
                            {habit.description}
                          </p>
                        )}
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => handleTogglePaused(habit.id)}
                        title={
                          habit.paused
                            ? lang === 'ur'
                              ? 'دوبارہ فعال کریں'
                              : 'Resume habit'
                            : lang === 'ur'
                              ? 'موقوف کریں'
                              : 'Pause habit'
                        }
                        aria-label={habit.paused ? 'Resume habit' : 'Pause habit'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <i className={habit.paused ? 'ri-play-line text-base' : 'ri-pause-line text-base'} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditForm(habit)}
                        title={lang === 'ur' ? 'ترمیم' : 'Edit habit'}
                        aria-label={lang === 'ur' ? 'ترمیم' : 'Edit habit'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <i className="ri-edit-line text-base" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHabit(habit.id)}
                        title={lang === 'ur' ? 'حذف' : 'Delete habit'}
                        aria-label={lang === 'ur' ? 'حذف' : 'Delete habit'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500"
                      >
                        <i className="ri-delete-bin-line text-base" />
                      </button>
                    </div>
                  </div>

                  {/* Schedule + Streak Metadata Row (Clean borderless typography, zero pills) */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground tabular-nums">
                    <span>
                      <i className="ri-calendar-line mr-1 text-primary" />
                      {scheduleSummary}
                    </span>
                    {habit.reminder?.enabled && (
                      <span>
                        <i className="ri-notification-3-line mr-1 text-primary" />
                        {formatTimeDisplay(habit.reminder.time, lang)}
                      </span>
                    )}
                    {habit.paused ? (
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {lang === 'ur' ? 'موقوف' : 'Paused'}
                      </span>
                    ) : (
                      !scheduledToday && (
                        <span>{lang === 'ur' ? 'آج آرام کا دن' : 'Rest day today'}</span>
                      )
                    )}
                  </div>
                </div>

                {/* Weekly Mon-Sun Completion Strip & Streak */}
                <div className="mt-4 border-t border-border/70 pt-3">
                  <div className="grid grid-cols-7 gap-1">
                    {currentWeekKeys.map((dateKey, idx) => {
                      const done = habit.completionDates.includes(dateKey);
                      const scheduled = isHabitScheduledDayPattern(habit, dateKey);
                      const isToday = dateKey === todayKey;
                      const label = WEEKDAY_LABELS_MON_SUN[idx];
                      return (
                        <div key={dateKey} className="flex min-w-0 flex-col items-center gap-1">
                          <span className="max-w-full truncate text-[9px] font-medium text-muted-foreground min-[380px]:text-[10px]">
                            {lang === 'ur' ? label.shortUr.slice(0, 2) : label.narrowEn}
                          </span>
                          <div
                            className={`flex h-7 w-full items-center justify-center rounded-md border text-[11px] font-bold ${
                              done
                                ? 'border-primary/60 bg-primary/15 text-primary'
                                : !scheduled
                                  ? 'border-transparent bg-muted/40 text-muted-foreground/50'
                                  : isToday
                                    ? 'border-primary/45 bg-surface text-foreground'
                                    : 'border-border/80 bg-surface/50 text-muted-foreground'
                            }`}
                          >
                            {done ? <i className="ri-check-line" /> : scheduled ? '·' : '—'}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] tabular-nums">
                    <span className="font-semibold text-foreground">
                      <i className="ri-fire-line mr-1 text-accent" />
                      {lang === 'ur'
                        ? `موجودہ تسلسل: ${streak.currentStreak} دن`
                        : `Streak: ${streak.currentStreak} day${streak.currentStreak === 1 ? '' : 's'}`}
                      {streak.milestone && (
                        <span className="ml-2 font-bold text-primary">
                          · {streak.milestone}
                          {lang === 'ur' ? ' دن کا سنگِ میل!' : '-Day Milestone'}
                        </span>
                      )}
                    </span>
                    <span className="text-muted-foreground">
                      {lang === 'ur'
                        ? `بہترین: ${streak.bestStreak}`
                        : `Best: ${streak.bestStreak}d`}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
