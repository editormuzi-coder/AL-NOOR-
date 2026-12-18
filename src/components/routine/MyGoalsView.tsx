import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { GOAL_TEMPLATES, type GoalTemplate } from '@/src/lib/routineCatalog';
import {
  addDaysToDateKey,
  computeGoalProgress,
  createEntityId,
  formatReadableDate,
  type GoalStatus,
  type RoutineGoal,
  type RoutineState,
} from '@/src/lib/routineTracker';

interface MyGoalsViewProps {
  state: RoutineState;
  todayKey: string;
  onUpdateState: (updater: (prev: RoutineState) => RoutineState) => void;
}

interface GoalFormDraft {
  id: string | null;
  title: string;
  description: string;
  startDate: string;
  targetDate: string;
  status: GoalStatus;
  linkedTaskIds: string[];
  linkedHabitIds: string[];
  templateKey?: string | null;
}

function createEmptyGoalDraft(todayKey: string): GoalFormDraft {
  return {
    id: null,
    title: '',
    description: '',
    startDate: todayKey,
    targetDate: addDaysToDateKey(todayKey, 14),
    status: 'active',
    linkedTaskIds: [],
    linkedHabitIds: [],
    templateKey: null,
  };
}

export function MyGoalsView({ state, todayKey, onUpdateState }: MyGoalsViewProps) {
  const { lang, showToast } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<GoalFormDraft>(() => createEmptyGoalDraft(todayKey));
  const [statusFilter, setStatusFilter] = useState<'all' | GoalStatus>('all');

  const filteredGoals = useMemo(() => {
    if (statusFilter === 'all') return state.goals;
    return state.goals.filter((g) => g.status === statusFilter);
  }, [state.goals, statusFilter]);

  const openCreateFromTemplate = (tpl?: GoalTemplate) => {
    if (!tpl) {
      setDraft(createEmptyGoalDraft(todayKey));
    } else {
      setDraft({
        id: null,
        title: lang === 'ur' ? tpl.titleUr : tpl.title,
        description: lang === 'ur' ? tpl.descriptionUr : tpl.description,
        startDate: todayKey,
        targetDate: addDaysToDateKey(todayKey, tpl.suggestedDays),
        status: 'active',
        linkedTaskIds: [],
        linkedHabitIds: [],
        templateKey: tpl.key,
      });
    }
    setShowForm(true);
  };

  const openEditGoal = (goal: RoutineGoal) => {
    setDraft({
      id: goal.id,
      title: goal.title,
      description: goal.description,
      startDate: goal.startDate,
      targetDate: goal.targetDate,
      status: goal.status,
      linkedTaskIds: [...goal.linkedTaskIds],
      linkedHabitIds: [...goal.linkedHabitIds],
      templateKey: goal.templateKey ?? null,
    });
    setShowForm(true);
  };

  const toggleLinkedTask = (taskId: string) => {
    setDraft((d) => ({
      ...d,
      linkedTaskIds: d.linkedTaskIds.includes(taskId)
        ? d.linkedTaskIds.filter((id) => id !== taskId)
        : [...d.linkedTaskIds, taskId],
    }));
  };

  const toggleLinkedHabit = (habitId: string) => {
    setDraft((d) => ({
      ...d,
      linkedHabitIds: d.linkedHabitIds.includes(habitId)
        ? d.linkedHabitIds.filter((id) => id !== habitId)
        : [...d.linkedHabitIds, habitId],
    }));
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = draft.title.trim();
    if (!cleanTitle) {
      showToast(lang === 'ur' ? 'ہدف کا عنوان لکھیں' : 'Please enter a goal title');
      return;
    }

    const start = draft.startDate || todayKey;
    const target = draft.targetDate >= start ? draft.targetDate : start;
    const now = Date.now();
    const goalId = draft.id ?? createEntityId('goal');

    onUpdateState((prev) => {
      const nextGoals = draft.id
        ? prev.goals.map((g) =>
            g.id === draft.id
              ? {
                  ...g,
                  title: cleanTitle,
                  description: draft.description.trim(),
                  startDate: start,
                  targetDate: target,
                  status: draft.status,
                  linkedTaskIds: [...draft.linkedTaskIds],
                  linkedHabitIds: [...draft.linkedHabitIds],
                  updatedAt: now,
                }
              : g
          )
        : [
            {
              id: goalId,
              title: cleanTitle,
              description: draft.description.trim(),
              startDate: start,
              targetDate: target,
              status: draft.status,
              linkedTaskIds: [...draft.linkedTaskIds],
              linkedHabitIds: [...draft.linkedHabitIds],
              templateKey: draft.templateKey ?? null,
              createdAt: now,
              updatedAt: now,
            },
            ...prev.goals,
          ];

      const linkedTaskSet = new Set(draft.linkedTaskIds);
      const linkedHabitSet = new Set(draft.linkedHabitIds);

      const nextTasks = prev.tasks.map((t) => {
        if (linkedTaskSet.has(t.id)) return { ...t, goalId };
        if (t.goalId === goalId) return { ...t, goalId: null };
        return t;
      });

      const nextHabits = prev.habits.map((h) => {
        if (linkedHabitSet.has(h.id)) return { ...h, goalId };
        if (h.goalId === goalId) return { ...h, goalId: null };
        return h;
      });

      return { ...prev, goals: nextGoals, tasks: nextTasks, habits: nextHabits };
    });

    showToast(
      draft.id
        ? lang === 'ur'
          ? 'ہدف اپڈیٹ ہو گیا'
          : 'Goal updated'
        : lang === 'ur'
          ? 'نیا ہدف شامل ہو گیا'
          : 'Goal created'
    );
    setShowForm(false);
    setDraft(createEmptyGoalDraft(todayKey));
  };

  const setGoalStatus = (goalId: string, status: GoalStatus) => {
    onUpdateState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, status, updatedAt: Date.now() } : g
      ),
    }));
  };

  const handleDeleteGoal = (goalId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
      tasks: prev.tasks.map((t) => (t.goalId === goalId ? { ...t, goalId: null } : t)),
      habits: prev.habits.map((h) => (h.goalId === goalId ? { ...h, goalId: null } : h)),
    }));
    showToast(lang === 'ur' ? 'ہدف حذف کر دیا گیا' : 'Goal deleted');
  };

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? 'میرے ذاتی اہداف' : 'My Goals'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'اپنے کاموں اور عادتوں کو اہداف سے جوڑیں — پیش رفت حقیقی کارکردگی سے حساب ہوتی ہے۔'
                : 'Link tasks or habits to personal goals. Progress updates automatically as you complete them.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCreateFromTemplate()}
            className="noor-btn-primary min-h-[44px] !px-4 !py-2 !text-xs"
          >
            <i className="ri-add-line" />
            {lang === 'ur' ? 'نیا ہدف' : 'New Goal'}
          </button>
        </div>

        {/* Status Filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(['all', 'active', 'paused', 'completed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`min-h-[40px] cursor-pointer rounded-btn border px-3 text-xs font-semibold transition-colors ${
                statusFilter === status
                  ? 'border-primary bg-primary/12 text-primary'
                  : 'border-border bg-surface/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              {status === 'all'
                ? lang === 'ur'
                  ? 'تمام'
                  : 'All'
                : status === 'active'
                  ? lang === 'ur'
                    ? 'جاری'
                    : 'Active'
                  : status === 'paused'
                    ? lang === 'ur'
                      ? 'موقوف'
                      : 'Paused'
                    : lang === 'ur'
                      ? 'مکمل'
                      : 'Completed'}
            </button>
          ))}
        </div>
      </section>

      {/* Create / Edit Goal Form */}
      {showForm && (
        <form
          onSubmit={handleSaveGoal}
          className="noor-card space-y-3.5 border-primary/35 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-primary">
              {draft.id
                ? lang === 'ur'
                  ? 'ہدف میں ترمیم کریں'
                  : 'Edit Goal'
                : lang === 'ur'
                  ? 'نیا ہدف بنائیں'
                  : 'Create Personal Goal'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              {lang === 'ur' ? 'منسوخ' : 'Cancel'}
            </button>
          </div>

          {/* Quick Idea Chips */}
          {!draft.id && (
            <div>
              <p className="text-[11px] font-semibold text-muted-foreground">
                {lang === 'ur' ? 'فوری ٹیمپلیٹ منتخب کریں (اختیاری)' : 'Quick goal ideas (optional)'}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {GOAL_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.key}
                    type="button"
                    onClick={() => openCreateFromTemplate(tpl)}
                    className="min-h-[36px] cursor-pointer rounded-lg border border-border bg-surface/70 px-2.5 text-[11px] font-semibold text-foreground hover:border-primary/50"
                  >
                    {lang === 'ur' ? tpl.titleUr : tpl.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-foreground">
              {lang === 'ur' ? 'ہدف کا عنوان' : 'Goal title'}
            </label>
            <input
              type="text"
              required
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder={
                lang === 'ur' ? 'مثلاً: ایک کتاب مکمل پڑھیں' : 'e.g. Complete a Quran Reading Goal'
              }
              className="noor-input mt-1 w-full"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-foreground">
              {lang === 'ur' ? 'مختصر تفصیل (اختیاری)' : 'Short description (optional)'}
            </label>
            <input
              type="text"
              value={draft.description}
              onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
              placeholder={lang === 'ur' ? 'تفصیل…' : 'What does success look like?'}
              className="noor-input mt-1 w-full"
            />
          </div>

          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="block text-[11px] font-semibold text-foreground">
                {lang === 'ur' ? 'آغاز کی تاریخ' : 'Start date'}
              </label>
              <input
                type="date"
                value={draft.startDate}
                onChange={(e) => setDraft((d) => ({ ...d, startDate: e.target.value }))}
                className="noor-input mt-1 w-full"
                dir="ltr"
              />
            </div>
            <div className="min-w-0">
              <label className="block text-[11px] font-semibold text-foreground">
                {lang === 'ur' ? 'ہدف کی تاریخ' : 'Target date'}
              </label>
              <input
                type="date"
                value={draft.targetDate}
                onChange={(e) => setDraft((d) => ({ ...d, targetDate: e.target.value }))}
                className="noor-input mt-1 w-full"
                dir="ltr"
              />
            </div>
          </div>

          {/* Link Tasks & Habits */}
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-border bg-surface/60 p-3">
              <p className="text-[11px] font-bold text-foreground">
                {lang === 'ur' ? 'منسلک عادتیں' : 'Link Habits'}
              </p>
              {state.habits.length === 0 ? (
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {lang === 'ur' ? 'کوئی عادت موجود نہیں' : 'No habits created yet'}
                </p>
              ) : (
                <div className="mt-2 max-h-36 space-y-1.5 overflow-y-auto">
                  {state.habits.map((h) => (
                    <label
                      key={h.id}
                      className="flex min-h-[32px] cursor-pointer items-center gap-2 text-xs text-foreground"
                    >
                      <input
                        type="checkbox"
                        checked={draft.linkedHabitIds.includes(h.id)}
                        onChange={() => toggleLinkedHabit(h.id)}
                        className="h-4 w-4 accent-[rgb(var(--n-primary))]"
                      />
                      <span className="truncate">{h.title}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="min-w-0 rounded-xl border border-border bg-surface/60 p-3">
              <p className="text-[11px] font-bold text-foreground">
                {lang === 'ur' ? 'منسلک کام' : 'Link Tasks'}
              </p>
              {state.tasks.length === 0 ? (
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {lang === 'ur' ? 'کوئی کام موجود نہیں' : 'No tasks created yet'}
                </p>
              ) : (
                <div className="mt-2 max-h-36 space-y-1.5 overflow-y-auto">
                  {state.tasks.map((t) => (
                    <label
                      key={t.id}
                      className="flex min-h-[32px] cursor-pointer items-center gap-2 text-xs text-foreground"
                    >
                      <input
                        type="checkbox"
                        checked={draft.linkedTaskIds.includes(t.id)}
                        onChange={() => toggleLinkedTask(t.id)}
                        className="h-4 w-4 accent-[rgb(var(--n-primary))]"
                      />
                      <span className="truncate">{t.title}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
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
                  ? 'ہدف محفوظ کریں'
                  : 'Save Goal'
                : lang === 'ur'
                  ? 'ہدف بنائیں'
                  : 'Create Goal'}
            </button>
          </div>
        </form>
      )}

      {/* Goals List */}
      {filteredGoals.length === 0 ? (
        <section className="noor-card p-6 sm:p-8">
          <div className="text-center">
            <h3 className="text-sm font-bold text-foreground">
              {lang === 'ur' ? 'ابھی کوئی ہدف مقرر نہیں' : 'No goals set yet'}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'نیچے کسی خیال سے آغاز کریں یا اپنا ذاتی ہدف بنائیں۔'
                : 'Start from an idea below or create your own custom goal.'}
            </p>
          </div>

          <div className="mt-5 grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {GOAL_TEMPLATES.map((tpl) => (
              <button
                key={tpl.key}
                type="button"
                onClick={() => openCreateFromTemplate(tpl)}
                className="flex min-h-[68px] min-w-0 cursor-pointer flex-col items-start justify-between rounded-xl border border-border bg-surface/65 p-3.5 text-left transition-colors hover:border-primary/50 rtl:text-right"
              >
                <p className="break-words text-xs font-bold text-foreground">
                  {lang === 'ur' ? tpl.titleUr : tpl.title}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-primary">
                  + {tpl.suggestedDays} {lang === 'ur' ? 'دن کا ہدف' : 'days'}
                </p>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          {filteredGoals.map((goal) => {
            const progress = computeGoalProgress(goal, state);
            const startFmt = formatReadableDate(goal.startDate, lang).dateText;
            const targetFmt = formatReadableDate(goal.targetDate, lang).dateText;
            return (
              <article
                key={goal.id}
                className="noor-card flex min-w-0 flex-col justify-between overflow-hidden p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                        {goal.status === 'completed'
                          ? lang === 'ur'
                            ? 'مکمل'
                            : 'Completed'
                          : goal.status === 'paused'
                            ? lang === 'ur'
                              ? 'موقوف'
                              : 'Paused'
                            : lang === 'ur'
                              ? 'جاری ہدف'
                              : 'Active Goal'}
                      </p>
                      <h3 className="mt-0.5 break-words text-base font-bold text-foreground">{goal.title}</h3>
                      {goal.description && (
                        <p className="mt-1 break-words text-xs text-muted-foreground">{goal.description}</p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => openEditGoal(goal)}
                        aria-label={lang === 'ur' ? 'ترمیم' : 'Edit goal'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <i className="ri-edit-line text-base" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGoal(goal.id)}
                        aria-label={lang === 'ur' ? 'حذف' : 'Delete goal'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500"
                      >
                        <i className="ri-delete-bin-line text-base" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-[11px] text-muted-foreground tabular-nums">
                    <i className="ri-calendar-2-line mr-1 text-primary" />
                    {startFmt} → {targetFmt}
                  </p>

                  {/* Real Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                      <span className="font-semibold text-muted-foreground">
                        {progress.totalUnits > 0
                          ? lang === 'ur'
                            ? `${progress.completedUnits} از ${progress.totalUnits} سرگرمیاں مکمل`
                            : `${progress.completedUnits} of ${progress.totalUnits} linked milestones`
                          : lang === 'ur'
                            ? 'پیش رفت دیکھنے کے لیے کام یا عادت منسلک کریں'
                            : 'Link tasks or habits to track live progress'}
                      </span>
                      <span className="font-display text-lg font-bold text-primary">
                        {progress.percentage}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                        style={{ width: `${progress.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    {lang === 'ur'
                      ? `${progress.totalTasks} کام · ${goal.linkedHabitIds.length} عادتیں`
                      : `${progress.totalTasks} tasks · ${goal.linkedHabitIds.length} habits linked`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {goal.status !== 'completed' && (
                      <button
                        type="button"
                        onClick={() =>
                          setGoalStatus(goal.id, goal.status === 'paused' ? 'active' : 'paused')
                        }
                        className="min-h-[38px] cursor-pointer rounded-btn border border-border bg-surface px-3 text-[11px] font-semibold text-foreground hover:border-primary/45"
                      >
                        {goal.status === 'paused'
                          ? lang === 'ur'
                            ? 'جاری کریں'
                            : 'Resume'
                          : lang === 'ur'
                            ? 'روکیں'
                            : 'Pause'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setGoalStatus(
                          goal.id,
                          goal.status === 'completed' ? 'active' : 'completed'
                        )
                      }
                      className={`min-h-[38px] cursor-pointer rounded-btn border px-3 text-[11px] font-semibold transition-colors ${
                        goal.status === 'completed'
                          ? 'border-border bg-surface text-foreground'
                          : 'border-primary/45 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      {goal.status === 'completed'
                        ? lang === 'ur'
                          ? 'دوبارہ کھولیں'
                          : 'Reopen'
                        : lang === 'ur'
                          ? 'مکمل نشان زد کریں'
                          : 'Mark Complete'}
                    </button>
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
