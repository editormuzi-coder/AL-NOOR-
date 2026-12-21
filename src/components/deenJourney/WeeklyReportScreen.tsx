import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  computeDaySummary,
  computeMonthlyReport,
  computeWeeklyReport,
  parseLocalDateKey,
  type DeenJourneyState,
} from '@/src/lib/deenJourneyStore';
import { ProgressRing } from './ProgressRing';

interface WeeklyReportScreenProps {
  state: DeenJourneyState;
  todayKey: string;
}

export function WeeklyReportScreen({ state, todayKey }: WeeklyReportScreenProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';
  const [mode, setMode] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);

  const daySummary = useMemo(
    () => computeDaySummary(state, todayKey),
    [state, todayKey]
  );

  const weekly = useMemo(
    () => computeWeeklyReport(state, weekOffset, todayKey),
    [state, weekOffset, todayKey]
  );

  const monthly = useMemo(
    () => computeMonthlyReport(state, monthOffset, todayKey),
    [state, monthOffset, todayKey]
  );

  const weekRangeLabel = useMemo(() => {
    const start = parseLocalDateKey(weekly.weekStartKey);
    const end = parseLocalDateKey(weekly.weekEndKey);
    const fmt = new Intl.DateTimeFormat(isUr ? 'ur-PK' : 'en-US', {
      month: 'short',
      day: 'numeric',
    });
    return `${fmt.format(start)} – ${fmt.format(end)}`;
  }, [weekly.weekStartKey, weekly.weekEndKey, isUr]);

  const monthDelta =
    monthly.prevMonthAvgPct !== null && monthly.recordedDaysCount > 0
      ? monthly.avgOverallPct - monthly.prevMonthAvgPct
      : null;

  return (
    <div className="space-y-4">
      {/* Daily | Weekly | Monthly segmented control */}
      <div
        className="grid grid-cols-3 rounded-btn border border-border bg-surface p-1"
        role="tablist"
      >
        {(
          [
            { id: 'daily', en: 'Daily', ur: 'یومیہ' },
            { id: 'weekly', en: 'Weekly', ur: 'ہفتہ وار' },
            { id: 'monthly', en: 'Monthly', ur: 'ماہانہ' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`min-h-[40px] cursor-pointer rounded-[8px] px-2 text-xs font-bold transition-colors ${
              mode === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isUr ? tab.ur : tab.en}
          </button>
        ))}
      </div>

      {/* DAILY OVERVIEW */}
      {mode === 'daily' && (
        <div className="space-y-4">
          <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
            <div className="min-w-0 flex-1 text-center sm:text-start">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {isUr ? 'آج کی حقیقی صورتحال' : 'Today’s Real Snapshot'}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
                {isUr ? 'یومیہ کارکردگی' : 'Daily Overview'}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                {isUr
                  ? `مکمل: ${daySummary.overallDone} · باقی: ${daySummary.remainingCount}`
                  : `Completed: ${daySummary.overallDone} · Pending: ${daySummary.remainingCount}`}
              </p>
            </div>
            <ProgressRing
              value={daySummary.overallPct}
              size={104}
              stroke={9}
              label={`${daySummary.overallPct}%`}
              sublabel={isUr ? 'آج' : 'Today'}
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              {
                labelEn: 'Faraiz (Obligatory Salah)',
                labelUr: 'فرائض (فرض نمازیں)',
                done: daySummary.pillars.faraiz.done,
                total: daySummary.pillars.faraiz.total,
                pct: daySummary.pillars.faraiz.pct,
                status: daySummary.pillars.faraiz.complete
                  ? isUr ? 'مکمل' : 'Complete'
                  : isUr ? 'باقی' : 'Remaining',
              },
              {
                labelEn: 'Sunnah (Rawatib & Core Azkar)',
                labelUr: 'سنن (رواتب و اذکار)',
                done: daySummary.pillars.sunnah.done,
                total: daySummary.pillars.sunnah.total,
                pct: daySummary.pillars.sunnah.pct,
                status: daySummary.pillars.sunnah.complete
                  ? isUr ? 'مکمل' : 'Complete'
                  : isUr ? 'روزانہ برکت' : 'Enrich your day',
              },
              {
                labelEn: 'Nawafil & Good Deeds',
                labelUr: 'نوافل و نیک اعمال',
                done: daySummary.pillars.nawafil.done,
                total: daySummary.pillars.nawafil.total,
                pct: daySummary.pillars.nawafil.pct,
                status: daySummary.pillars.nawafil.done > 0
                  ? isUr ? 'جاری' : 'Growing'
                  : isUr ? 'اضافی اجر' : 'Extra rewards',
              },
              {
                labelEn: 'Quran Journey',
                labelUr: 'قرآنی سفر',
                done: daySummary.quran.done,
                total: daySummary.quran.total,
                pct: daySummary.quran.pct,
                status: daySummary.quran.complete ? (isUr ? 'مکمل' : 'Complete') : isUr ? 'جاری' : 'In progress',
              },
              {
                labelEn: '360° Daily Sadaqah',
                labelUr: '۳۶۰° صدقہ',
                done: daySummary.sadaqah.done,
                total: daySummary.sadaqah.total,
                pct: daySummary.sadaqah.pct,
                status: daySummary.sadaqah.duhaDone ? (isUr ? 'چاشت مکمل' : 'Duha Prayed') : isUr ? 'شکرگزاری' : 'Gratitude acts',
              },
              {
                labelEn: 'Daily Good Deeds',
                labelUr: 'نیک اعمال',
                done: daySummary.deeds.done,
                total: daySummary.deeds.total,
                pct: daySummary.deeds.pct,
                status: daySummary.deeds.complete ? (isUr ? 'ہدف مکمل' : 'Goal Met') : isUr ? 'خیر کا موقع' : 'Keep going',
              },
            ].map((item) => (
              <div key={item.labelEn} className="noor-card p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-foreground">
                    {isUr ? item.labelUr : item.labelEn}
                  </span>
                  <span className="text-muted-foreground">{item.status}</span>
                </div>
                <p className="mt-2 font-display text-xl font-bold text-primary tabular-nums">
                  {item.done}/{item.total}{' '}
                  <span className="text-xs font-medium text-muted-foreground">({item.pct}%)</span>
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WEEKLY OVERVIEW */}
      {mode === 'weekly' && (
        <div className="space-y-4">
          <div className="noor-card flex items-center justify-between gap-2 p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setWeekOffset((o) => o - 1)}
              className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-3 !text-xs"
            >
              <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
              <span className="hidden sm:inline">{isUr ? 'پچھلا ہفتہ' : 'Prev'}</span>
            </button>
            <div className="min-w-0 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                {weekOffset === 0
                  ? isUr ? 'موجودہ ہفتہ' : 'This Week'
                  : weekOffset === -1
                    ? isUr ? 'گزشتہ ہفتہ' : 'Last Week'
                    : isUr ? 'ہفتہ وار ریکارڈ' : 'Week History'}
              </p>
              <p className="truncate text-sm font-bold text-foreground tabular-nums">
                {weekRangeLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWeekOffset((o) => Math.min(0, o + 1))}
              disabled={weekOffset >= 0}
              className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-3 !text-xs disabled:opacity-40"
            >
              <span className="hidden sm:inline">{isUr ? 'اگلا ہفتہ' : 'Next'}</span>
              <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
            </button>
          </div>

          <div className="noor-card p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {isUr ? '۷ روزہ تسلسل' : '7-Day Consistency'}
              </h3>
              <span className="text-[11px] font-semibold text-primary tabular-nums">
                {weekly.recordedDaysCount > 0
                  ? `${weekly.avgOverallPct}% ${isUr ? 'اوسط' : 'active avg'}`
                  : isUr ? 'کوئی ریکارڈ نہیں' : 'No records yet'}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weekly.days.map((d) => {
                const barH = d.hasRecord ? Math.max(10, d.overallPct) : 0;
                return (
                  <div key={d.dateKey} className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-bold text-muted-foreground tabular-nums">
                      {d.hasRecord ? `${d.overallPct}%` : d.isFuture ? '·' : '—'}
                    </span>
                    <div
                      className={`relative flex h-28 w-full max-w-[36px] items-end overflow-hidden rounded-lg ${
                        d.hasRecord
                          ? 'bg-muted'
                          : 'border border-dashed border-border bg-surface/60'
                      }`}
                    >
                      {d.hasRecord && (
                        <div
                          className="w-full rounded-t-md bg-primary transition-all duration-300"
                          style={{ height: `${barH}%` }}
                        />
                      )}
                    </div>
                    <span className={`text-[11px] font-bold ${d.isToday ? 'text-primary' : 'text-foreground'}`}>
                      {isUr ? d.weekdayShortUr : d.weekdayShortEn}
                    </span>
                    <span className="text-[10px] text-muted-foreground tabular-nums">
                      {d.dayNumber}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: isUr ? 'فرض نمازیں' : 'Farz Salah', value: weekly.recordedDaysCount > 0 ? `${weekly.totalSalahDone}/${weekly.possibleSalahRecorded}` : '0/0' },
              { label: isUr ? 'سنن و نوافل' : 'Sunnah & Nafl', value: String(weekly.totalSunnahDone) },
              { label: isUr ? 'اذکار' : 'Azkar Items', value: String(weekly.totalAzkarDone) },
              { label: isUr ? 'قرآن صفحات' : 'Quran Pages', value: String(weekly.totalQuranPages) },
              { label: isUr ? 'نیک اعمال' : 'Good Deeds', value: String(weekly.totalDeedsDone) },
              { label: isUr ? 'مخصوص عبادات' : 'Special Acts', value: String(weekly.totalSpecialDone) },
            ].map((s) => (
              <div key={s.label} className="noor-card p-4">
                <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
                <p className="mt-1.5 font-display text-2xl font-bold text-foreground tabular-nums">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          {weekly.recordedDaysCount === 0 && (
            <div className="rounded-panel border border-dashed border-border bg-surface/60 p-6 text-center">
              <p className="text-sm font-bold text-foreground">
                {isUr ? 'اس ہفتے ابھی کوئی ریکارڈ نہیں' : 'No recorded activity for this week yet'}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isUr
                  ? 'صرف آپ کا حقیقی محفوظ کردہ ڈیٹا دکھایا جاتا ہے — کوئی فرضی اعدادوشمار شامل نہیں۔'
                  : 'Only your real saved records appear here — never sample or fabricated statistics.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* MONTHLY OVERVIEW */}
      {mode === 'monthly' && (
        <div className="space-y-4">
          <div className="noor-card flex items-center justify-between gap-2 p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setMonthOffset((o) => o - 1)}
              className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-3 !text-xs"
            >
              <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
              <span className="hidden sm:inline">{isUr ? 'پچھلا مہینہ' : 'Prev'}</span>
            </button>
            <div className="min-w-0 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                {isUr ? 'ماہانہ جائزہ' : 'Monthly Consistency'}
              </p>
              <p className="truncate text-sm font-bold text-foreground">
                {isUr ? monthly.labelUr : monthly.labelEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMonthOffset((o) => Math.min(0, o + 1))}
              disabled={monthOffset >= 0}
              className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-3 !text-xs disabled:opacity-40"
            >
              <span className="hidden sm:inline">{isUr ? 'اگلا مہینہ' : 'Next'}</span>
              <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
            </button>
          </div>

          <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
            <div className="min-w-0 flex-1 text-center sm:text-start">
              <h3 className="font-display text-xl font-bold text-foreground">
                {isUr ? monthly.labelUr : monthly.labelEn}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                {isUr
                  ? `${monthly.recordedDaysCount}/${monthly.daysInMonth} دنوں میں عبادات درج ہوئیں`
                  : `${monthly.recordedDaysCount} of ${monthly.daysInMonth} days recorded`}
              </p>
              {monthDelta !== null && (
                <p className="mt-1 text-xs font-semibold text-primary tabular-nums">
                  {monthDelta >= 0 ? '+' : ''}
                  {monthDelta}% {isUr ? 'گزشتہ مہینے کے مقابلے میں' : 'vs previous month'}
                </p>
              )}
            </div>
            <ProgressRing
              value={monthly.avgOverallPct}
              size={104}
              stroke={9}
              label={`${monthly.avgOverallPct}%`}
              sublabel={isUr ? 'اوسط' : 'Active Avg'}
            />
          </div>

          {/* Real calendar grid */}
          <div className="noor-card p-4 sm:p-5">
            <div className="mb-3 grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-muted-foreground">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((lbl, idx) => (
                <span key={idx}>{lbl}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: monthly.leadingEmptySlots }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}
              {monthly.cells.map((cell) => {
                const bg = !cell.hasRecord
                  ? cell.isFuture
                    ? 'bg-transparent text-muted-foreground/50'
                    : 'border border-dashed border-border bg-surface/50 text-muted-foreground'
                  : cell.overallPct >= 75
                    ? 'bg-primary text-primary-foreground'
                    : cell.overallPct >= 35
                      ? 'bg-primary/45 text-foreground'
                      : 'bg-primary/20 text-foreground';
                return (
                  <div
                    key={cell.dateKey}
                    title={
                      cell.hasRecord
                        ? `${cell.dateKey}: ${cell.overallPct}% (${cell.salahDone}/5 Salah)`
                        : cell.isFuture
                          ? `${cell.dateKey}: upcoming`
                          : `${cell.dateKey}: not recorded`
                    }
                    className={`flex aspect-square items-center justify-center rounded-lg text-[11px] font-bold tabular-nums ${bg} ${
                      cell.isToday ? 'ring-2 ring-accent ring-offset-1 ring-offset-card' : ''
                    }`}
                  >
                    {cell.dayNumber}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: isUr ? 'کل فرض نمازیں' : 'Total Farz Salah', value: monthly.recordedDaysCount > 0 ? `${monthly.totalSalahDone}/${monthly.possibleSalahRecorded}` : '0/0' },
              { label: isUr ? 'کل سنن و نوافل' : 'Total Sunnah', value: String(monthly.totalSunnahDone) },
              { label: isUr ? 'کل اذکار' : 'Total Azkar', value: String(monthly.totalAzkarDone) },
              { label: isUr ? 'کل قرآن صفحات' : 'Quran Pages', value: String(monthly.totalQuranPages) },
              { label: isUr ? 'کل آیات' : 'Quran Ayahs', value: String(monthly.totalQuranAyahs) },
              { label: isUr ? 'کل نیک اعمال' : 'Good Deeds', value: String(monthly.totalDeedsDone) },
            ].map((s) => (
              <div key={s.label} className="noor-card p-4">
                <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
                <p className="mt-1.5 font-display text-2xl font-bold text-foreground tabular-nums">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
