import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { WEEKDAY_LABELS_MON_SUN } from '@/src/lib/routineCatalog';
import {
  computeDailySummary,
  computeMonthlyProgress,
  computeWeeklyProgress,
  formatReadableDate,
  parseLocalDateKey,
  type RoutineState,
} from '@/src/lib/routineTracker';

interface MyProgressViewProps {
  state: RoutineState;
  todayKey: string;
}

export function MyProgressView({ state, todayKey }: MyProgressViewProps) {
  const { lang } = useApp();
  const [weekOffset, setWeekOffset] = useState(0);

  const todayDateObj = useMemo(() => parseLocalDateKey(todayKey), [todayKey]);
  const [monthCursor, setMonthCursor] = useState<{ year: number; month: number }>(() => ({
    year: todayDateObj.getFullYear(),
    month: todayDateObj.getMonth(),
  }));
  const [selectedDayKey, setSelectedDayKey] = useState<string>(todayKey);

  const daily = useMemo(() => computeDailySummary(state, todayKey), [state, todayKey]);
  const weekly = useMemo(
    () => computeWeeklyProgress(state, todayKey, weekOffset),
    [state, todayKey, weekOffset]
  );
  const monthly = useMemo(
    () => computeMonthlyProgress(state, monthCursor.year, monthCursor.month, todayKey),
    [state, monthCursor.year, monthCursor.month, todayKey]
  );

  const monthHeading = useMemo(() => {
    const d = new Date(monthCursor.year, monthCursor.month, 1, 12, 0, 0);
    const locale = lang === 'ur' ? 'ur-PK' : 'en-US';
    try {
      return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(d);
    } catch {
      return `${monthCursor.year}-${String(monthCursor.month + 1).padStart(2, '0')}`;
    }
  }, [monthCursor, lang]);

  const weekRangeLabel = useMemo(() => {
    const s = formatReadableDate(weekly.weekStart, lang).dateText;
    const e = formatReadableDate(weekly.weekEnd, lang).dateText;
    return `${s} – ${e}`;
  }, [weekly.weekStart, weekly.weekEnd, lang]);

  const stepMonth = (delta: number) => {
    setMonthCursor((prev) => {
      const nextDate = new Date(prev.year, prev.month + delta, 1, 12, 0, 0);
      return { year: nextDate.getFullYear(), month: nextDate.getMonth() };
    });
  };

  const selectedDayCell = useMemo(
    () => monthly.cells.find((c) => c.dateKey === selectedDayKey),
    [monthly.cells, selectedDayKey]
  );

  return (
    <div className="space-y-5">
      {/* 1. Daily Progress Summary */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? 'روزانہ کی پیش رفت' : 'Daily Overview'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {formatReadableDate(todayKey, lang).weekday} ·{' '}
              {formatReadableDate(todayKey, lang).dateText}
            </p>
          </div>
          <span className="font-display text-2xl font-bold text-primary tabular-nums">
            {daily.percentage}%
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${daily.percentage}%` }}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground">
              {lang === 'ur' ? 'مکمل کام' : 'Tasks Completed'}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-foreground tabular-nums">
              {daily.tasksCompleted}
            </p>
          </div>
          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground">
              {lang === 'ur' ? 'باقی کام' : 'Tasks Remaining'}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-foreground tabular-nums">
              {daily.tasksRemaining}
            </p>
          </div>
          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground">
              {lang === 'ur' ? 'مکمل عادتیں' : 'Habits Completed'}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-foreground tabular-nums">
              {daily.habitsCompleted}/{daily.habitsTotal}
            </p>
          </div>
          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground">
              {lang === 'ur' ? 'آج کی تکمیل' : 'Completion Rate'}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-primary tabular-nums">
              {daily.percentage}%
            </p>
          </div>
        </div>
      </section>

      {/* 2. Weekly Progress (Monday – Sunday) */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? 'ہفتہ وار کارکردگی (پیر تا اتوار)' : 'Weekly Activity (Mon – Sun)'}
            </h2>
            <p className="text-xs text-muted-foreground tabular-nums">{weekRangeLabel}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setWeekOffset((w) => w - 1)}
              aria-label={lang === 'ur' ? 'پچھلا ہفتہ' : 'Previous week'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/45"
            >
              <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset(0)}
              disabled={weekOffset === 0}
              className="min-h-[40px] cursor-pointer rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-foreground disabled:opacity-45"
            >
              {lang === 'ur' ? 'اس ہفتے' : 'This Week'}
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset((w) => Math.min(0, w + 1))}
              disabled={weekOffset >= 0}
              aria-label={lang === 'ur' ? 'اگلا ہفتہ' : 'Next week'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/45 disabled:opacity-40"
            >
              <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Mon-Sun Bars */}
        <div className="mt-5 grid min-w-0 grid-cols-7 gap-1 sm:gap-2">
          {weekly.days.map((day, idx) => {
            const label = WEEKDAY_LABELS_MON_SUN[idx];
            const isToday = day.dateKey === todayKey;
            const isFuture = day.dateKey > todayKey;
            const barHeight = day.totalScheduled > 0 ? Math.max(8, day.percentage) : 4;
            return (
              <div key={day.dateKey} className="flex min-w-0 flex-col items-center gap-1.5">
                <span className="max-w-full truncate text-[9px] font-semibold text-muted-foreground tabular-nums min-[380px]:text-[11px]">
                  {day.totalScheduled > 0 ? `${day.percentage}%` : '—'}
                </span>
                <div className="flex h-28 w-full items-end justify-center rounded-xl border border-border/70 bg-surface/55 p-1 sm:p-1.5">
                  <div
                    className={`w-full rounded-lg transition-all duration-300 ${
                      isFuture
                        ? 'bg-muted'
                        : day.percentage > 0
                          ? isToday
                            ? 'bg-primary'
                            : 'bg-primary/75'
                          : 'bg-muted/70'
                    }`}
                    style={{ height: `${day.totalScheduled > 0 ? barHeight : 6}%` }}
                    title={`${day.totalCompleted}/${day.totalScheduled}`}
                  />
                </div>
                <span
                  className={`max-w-full truncate text-[9px] font-bold min-[380px]:text-[11px] ${
                    isToday ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {lang === 'ur' ? label.shortUr : label.shortEn}
                </span>
                <span className="max-w-full truncate text-[9px] text-muted-foreground tabular-nums min-[380px]:text-[10px]">
                  {day.totalCompleted}/{day.totalScheduled}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-border/70 pt-3.5 text-center tabular-nums sm:gap-2.5">
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-foreground">
              {weekly.totalTasksCompleted}
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'مکمل کام' : 'Tasks Done'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-foreground">
              {weekly.habitConsistencyPct}%
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'عادات کا تسلسل' : 'Habit Consistency'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-primary">
              {weekly.overallCompletionPct}%
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'ہفتہ وار اوسط' : 'Weekly Rate'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Monthly Calendar & Consistency */}
      <section className="noor-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? 'ماہانہ سرگرمی کیلنڈر' : 'Monthly Consistency'}
            </h2>
            <p className="text-xs font-medium text-primary">{monthHeading}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepMonth(-1)}
              aria-label={lang === 'ur' ? 'پچھلا مہینہ' : 'Previous month'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/45"
            >
              <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() =>
                setMonthCursor({
                  year: todayDateObj.getFullYear(),
                  month: todayDateObj.getMonth(),
                })
              }
              className="min-h-[40px] cursor-pointer rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-foreground"
            >
              {lang === 'ur' ? 'حالیہ مہینہ' : 'Current'}
            </button>
            <button
              type="button"
              onClick={() => stepMonth(1)}
              aria-label={lang === 'ur' ? 'اگلا مہینہ' : 'Next month'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/45"
            >
              <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="mt-4 grid min-w-0 grid-cols-7 gap-1 text-center sm:gap-1.5">
          {WEEKDAY_LABELS_MON_SUN.map((wd) => (
            <span
              key={wd.idx}
              className="min-w-0 truncate py-1 text-[9px] font-bold uppercase tracking-wide text-muted-foreground min-[380px]:text-[10px]"
            >
              {lang === 'ur' ? wd.shortUr : wd.shortEn}
            </span>
          ))}
        </div>

        {/* Calendar Cells */}
        <div className="mt-1 grid min-w-0 grid-cols-7 gap-1 sm:gap-1.5">
          {monthly.cells.map((cell) => {
            const s = cell.snapshot;
            const isToday = cell.dateKey === todayKey;
            const isSelected = cell.dateKey === selectedDayKey;
            const pct = s.percentage;
            let toneClass = 'border-border/60 bg-surface/50 text-muted-foreground';
            if (!cell.inMonth) {
              toneClass = 'border-transparent bg-transparent text-muted-foreground/35';
            } else if (s.totalCompleted > 0 && pct >= 80) {
              toneClass = 'border-primary/60 bg-primary/20 text-foreground font-bold';
            } else if (s.totalCompleted > 0 && pct >= 40) {
              toneClass = 'border-primary/40 bg-primary/10 text-foreground font-semibold';
            } else if (s.totalCompleted > 0) {
              toneClass = 'border-accent/40 bg-accent/10 text-foreground';
            }

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() => setSelectedDayKey(cell.dateKey)}
                className={`flex min-h-[44px] min-w-0 cursor-pointer flex-col items-center justify-center rounded-xl border text-xs transition-colors tabular-nums ${toneClass} ${
                  isSelected ? 'ring-2 ring-primary' : ''
                } ${isToday && !isSelected ? 'border-primary' : ''}`}
              >
                <span>{cell.dayNumber}</span>
                {cell.inMonth && s.totalCompleted > 0 && (
                  <span className="text-[9px] text-primary">
                    {s.totalCompleted}/{s.totalScheduled}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Date Detail */}
        {selectedDayCell && (
          <div className="mt-3 rounded-xl border border-border/80 bg-surface/65 px-3.5 py-2.5 text-xs tabular-nums">
            <span className="font-bold text-foreground">
              {formatReadableDate(selectedDayCell.dateKey, lang).weekday},{' '}
              {formatReadableDate(selectedDayCell.dateKey, lang).dateText}:
            </span>{' '}
            <span className="text-muted-foreground">
              {selectedDayCell.snapshot.totalScheduled > 0
                ? lang === 'ur'
                  ? `${selectedDayCell.snapshot.tasksCompleted} کام · ${selectedDayCell.snapshot.habitsCompleted} عادتیں (${selectedDayCell.snapshot.percentage}%)`
                  : `${selectedDayCell.snapshot.tasksCompleted} tasks · ${selectedDayCell.snapshot.habitsCompleted} habits completed (${selectedDayCell.snapshot.percentage}%)`
                : lang === 'ur'
                  ? 'اس دن کوئی سرگرمی درج نہیں'
                  : 'No routine items recorded for this date'}
            </span>
          </div>
        )}

        <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-border/70 pt-3.5 text-center tabular-nums sm:gap-2.5">
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-foreground">
              {monthly.totalTasksCompleted}
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'ماہانہ مکمل کام' : 'Monthly Tasks'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-foreground">
              {monthly.activeDaysCount}
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'فعال ایام' : 'Active Days'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-primary">
              {monthly.overallConsistencyPct}%
            </p>
            <p className="break-words text-[10px] text-muted-foreground sm:text-[11px]">
              {lang === 'ur' ? 'مجموعی تسلسل' : 'Overall Consistency'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
