import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import { PRAYER_LABELS } from '@/src/data/coreMeta';
import { computeNextPrayer, resolveTomorrowFajr } from '@/src/lib/prayerMath';
import {
  getSyncInitialAyahMoment,
  getSyncInitialDuaMoment,
  getSyncInitialHadithMoment,
  pickRandomAyahMoment,
  pickRandomDuaMoment,
  pickRandomHadithMoment,
  resolveAyahMomentTranslation,
  resolveEffectiveQuranTranslation,
  type AyahMomentItem,
  type AyahMomentTranslationState,
  type DuaMomentItem,
  type HadithMomentItem,
} from '@/src/lib/momentsEngine';
import { QuranArabicText } from '@/src/components/QuranArabicText';
import { getHadithGradeBadgeClasses, getHadithTextColorClasses } from '@/src/lib/hadithData';
import { prefetchRoute } from '@/src/lib/routePrefetch';
import { useStoredState } from '@/src/lib/storage';
import {
  computeDaySummary,
  toLocalDateKey,
  toggleFarzSalah,
  toggleSpecialWorship,
  toggleSunnahPrayer,
  useDeenJourneyStore,
} from '@/src/lib/deenJourneyStore';
import type { FarzSalahId } from '@/src/lib/deenJourneyData';
import {
  getCurrentPrayerPeriodPanel,
  getSmartPendingReminders,
  type PrayerPeriodActionItem,
} from '@/src/lib/deenJourneyReminders';
import { formatHHMMDisplay } from '@/src/lib/prayerAlarms';

const QUICK_ACTION_CATALOG = [
  { id: 'tasbeeh', to: '/tools/tasbeeh', icon: 'ri-fingerprint-line', label: 'Tasbeeh', labelUr: 'تسبیح' },
  { id: 'dua', to: '/library/duas', icon: 'ri-hand-heart-line', label: 'Daily Dua', labelUr: 'دعا' },
  { id: 'qibla', to: '/tools/qibla', icon: 'ri-compass-3-line', label: 'Qibla', labelUr: 'قبلہ' },
  { id: 'smart', to: '/features', icon: 'ri-sparkling-2-line', label: 'Smart', labelUr: 'اسمارٹ' },
  { id: 'quran', to: '/library/quran', icon: 'ri-book-open-line', label: 'Quran', labelUr: 'قرآن' },
  { id: 'hadith', to: '/library/hadith', icon: 'ri-quill-pen-line', label: 'Hadith', labelUr: 'حدیث' },
  { id: 'prayer', to: '/tools/prayer', icon: 'ri-time-line', label: 'Prayer', labelUr: 'نماز' },
  { id: 'deen-journey', to: '/features/deen-journey', icon: 'ri-compass-3-line', label: 'Deen Journey', labelUr: 'دینی سفر' },
  { id: 'zakat', to: '/tools/zakat', icon: 'ri-hand-coin-line', label: 'Zakat', labelUr: 'زکوۃ' },
  { id: 'learn', to: '/features/learn', icon: 'ri-graduation-cap-line', label: 'Learn', labelUr: 'سیکھیں' },
];

const DEFAULT_QUICK_ACTION_IDS = ['tasbeeh', 'dua', 'qibla', 'smart'];
const MAX_QUICK_ACTIONS = 8;

const DateCards = memo(function DateCards() {
  const { lang, islamicDate: hijri, gregorianDate: greg, place } = useApp();
  const maghribStatus =
    lang === 'ur'
      ? hijri.hasMaghribOccurred
        ? `مغرب (${hijri.maghribTime}) کے بعد`
        : `مغرب ${hijri.maghribTime}`
      : hijri.hasMaghribOccurred
        ? `After Maghrib (${hijri.maghribTime})`
        : `Maghrib ${hijri.maghribTime}`;

  return (
    <section className="grid gap-2.5 sm:grid-cols-2">
      <div className="relative overflow-hidden rounded-panel border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-4 shadow-soft">
        <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.22)_0%,transparent_72%)]" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              <i className="ri-moon-clear-line text-sm" />
              {lang === 'ur' ? 'ہجری' : 'Hijri'}
            </p>
            <p className="mt-1.5 truncate font-display text-2xl font-bold leading-none text-foreground">
              {hijri.day} <span className="text-base font-semibold">{hijri.month}</span>
            </p>
            <p className="mt-1 truncate text-[11px] font-medium text-muted-foreground">
              {hijri.year} {hijri.era} · {hijri.weekday}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-primary/90">
              {maghribStatus} · {lang === 'ur' ? place.nameUr : place.name}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary">
            <i className="ri-calendar-2-line text-xl" />
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-panel border border-accent/30 bg-gradient-to-br from-accent/15 via-card to-card p-4 shadow-soft">
        <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgb(var(--n-accent)/0.22)_0%,transparent_72%)]" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
              <i className="ri-sun-line text-sm" />
              {lang === 'ur' ? 'عیسوی' : 'Gregorian'}
            </p>
            <p className="mt-1.5 truncate font-display text-2xl font-bold leading-none text-foreground">
              {greg.day} <span className="text-base font-semibold">{greg.month}</span>
            </p>
            <p className="mt-1 text-[11px] font-medium text-muted-foreground">
              {greg.year} · {greg.weekday}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-accent/15 text-accent">
            <i className="ri-calendar-event-line text-xl" />
          </span>
        </div>
      </div>
    </section>
  );
});

const NextPrayerCard = memo(function NextPrayerCard() {
  const { t, lang, prefs, times, place, islamicDate, refreshIslamicDate } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNow(new Date());
    };
    const id = window.setInterval(tick, 1000);
    const onVisible = () => {
      if (!document.hidden) setNow(new Date());
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (now.getTime() >= islamicDate.nextTransitionAt.getTime()) {
      refreshIslamicDate();
    }
  }, [now, islamicDate.nextTransitionAt, refreshIslamicDate]);

  const localDayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const dayAnchorDate = useMemo(() => new Date(), [localDayKey]);

  const tomorrowFajr = useMemo(
    () =>
      resolveTomorrowFajr(times, dayAnchorDate, place, prefs.method, {
        madhab: prefs.madhab,
        highLatitudeRule: prefs.highLatitudeRule,
        adjustments: prefs.adjustments,
        customFajrAngle: prefs.customFajrAngle,
        customIshaAngle: prefs.customIshaAngle,
        tzName: place.tzName,
      }),
    [
      times,
      dayAnchorDate,
      place,
      prefs.method,
      prefs.madhab,
      prefs.highLatitudeRule,
      prefs.adjustments,
      prefs.customFajrAngle,
      prefs.customIshaAngle,
    ]
  );
  const next = useMemo(
    () => computeNextPrayer(times, now, place.tz, tomorrowFajr, place.tzName),
    [times, now, place.tz, tomorrowFajr, place.tzName]
  );

  return (
    <div className="relative min-w-0 overflow-hidden rounded-panel border border-primary/30 bg-gradient-to-br from-primary/18 via-card to-card p-5 shadow-soft transition-all">
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/[0.03] to-transparent opacity-85" />
      <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.22)_0%,transparent_72%)]" />
      <span className="pointer-events-none absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.14)_0%,transparent_72%)]" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <i className="ri-sparkling-line text-xs" />
            {next.isPrayer
              ? t('nextPrayer')
              : lang === 'ur'
                ? 'اگلا وقت · طلوعِ شمس'
                : 'Next Event · Sunrise'}
          </p>
          <h3 className="noor-title mt-1 break-words text-2xl font-bold text-foreground md:text-3xl">
            {lang === 'ur' ? next.labelUr : next.label}
            <span className="ml-2 text-sm font-medium text-muted-foreground">{next.time}</span>
          </h3>
          <p className="mt-1 text-[11px] text-muted-foreground">
            <i className="ri-map-pin-line mr-1 text-primary/80" />
            {lang === 'ur' ? place.nameUr : place.name}
            {place.country ? `, ${place.country}` : ''}
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/35 bg-card/90 text-primary shadow-sm ring-1 ring-primary/15">
          <i className={`${next.isPrayer ? 'ri-time-line' : 'ri-sun-line'} text-xl`} />
        </span>
      </div>

      <div className="relative mt-4 flex items-end justify-between gap-4">
        <p
          className="font-display text-3xl font-bold tabular-nums tracking-tight text-foreground md:text-4xl"
          dir="ltr"
        >
          {next.clock}
        </p>
        <p className="pb-1 text-[11px] font-medium text-muted-foreground">{t('remaining')}</p>
      </div>

      <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-primary/15">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent transition-all duration-1000"
          style={{ width: `${Math.round(next.progress * 100)}%` }}
        />
      </div>

      <div
        className="relative mt-3.5 grid grid-cols-3 gap-1.5"
        aria-label={lang === 'ur' ? 'آج کے اوقاتِ نماز و طلوعِ آفتاب' : "Today's prayer and sunrise schedule"}
      >
        {PRAYER_LABELS.map((item) => {
          const isSunrise = item.key === 'sunrise';
          const isUpcoming = next.key === item.key;
          return (
            <div
              key={item.key}
              title={
                isSunrise
                  ? lang === 'ur'
                    ? 'طلوعِ آفتاب (فلکی وقت · فرض نماز نہیں)'
                    : 'Sunrise (Astronomical solar timing · Not an obligatory Salah)'
                  : lang === 'ur'
                    ? item.ur
                    : item.en
              }
              className={`min-w-0 rounded-xl border px-2 py-2 transition-colors sm:px-2.5 ${
                isUpcoming
                  ? 'border-primary/55 bg-gradient-to-br from-primary/18 via-primary/8 to-card shadow-sm'
                  : isSunrise
                    ? 'border-accent/35 bg-gradient-to-br from-accent/12 via-card/95 to-card'
                    : 'border-primary/20 bg-card/85 hover:border-primary/35'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`truncate text-[10px] font-semibold ${
                    isUpcoming
                      ? 'text-primary'
                      : isSunrise
                        ? 'text-accent'
                        : 'text-muted-foreground'
                  }`}
                >
                  {lang === 'ur' ? item.ur : item.en}
                </span>
                <i
                  className={`${item.icon} shrink-0 text-[11px] ${
                    isUpcoming
                      ? 'text-primary'
                      : isSunrise
                        ? 'text-accent'
                        : 'text-primary/65'
                  }`}
                />
              </div>
              <p
                className="mt-0.5 font-display text-xs font-bold tabular-nums text-foreground"
                dir="ltr"
              >
                {times[item.key]}
              </p>
            </div>
          );
        })}
      </div>

      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-primary/15 pt-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
          <i className="ri-calendar-2-line text-primary" />
          {islamicDate.formatted}
        </span>
        <Link
          to="/tools/prayer"
          onPointerEnter={() => prefetchRoute('/tools/prayer')}
          onTouchStart={() => prefetchRoute('/tools/prayer')}
          className="inline-flex items-center gap-1 rounded-btn border border-primary/30 bg-card/90 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/55 hover:bg-primary/10"
        >
          {t('prayerTimes')}
          <i className="ri-arrow-right-s-line rtl:rotate-180" />
        </Link>
      </div>
    </div>
  );
});

const DailyTrackerHomeCard = memo(function DailyTrackerHomeCard() {
  const { lang, gregorianDate, times, place, showToast } = useApp();
  const [journeyState, setJourneyState] = useDeenJourneyStore();
  const [nowTick, setNowTick] = useState(() => new Date());

  // Refresh active prayer window every minute so sunrise/prayer boundaries flip automatically
  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const periodPanel = useMemo(
    () =>
      getCurrentPrayerPeriodPanel(journeyState, times, nowTick, {
        tz: place.tz,
        tzName: place.tzName,
      }),
    [journeyState, times, nowTick, place.tz, place.tzName]
  );

  const todayKey = periodPanel.dateKey || toLocalDateKey(nowTick);
  const summary = useMemo(
    () => computeDaySummary(journeyState, todayKey),
    [journeyState, todayKey]
  );
  const topReminder = useMemo(() => {
    const list = getSmartPendingReminders(journeyState, times, nowTick);
    return list[0] ?? null;
  }, [journeyState, times, nowTick]);

  const handleActionToggle = useCallback(
    (action: PrayerPeriodActionItem) => {
      const wasDone = action.done;
      if (action.kind === 'salah') {
        const res = toggleFarzSalah(journeyState, todayKey, action.targetId as FarzSalahId);
        setJourneyState(res.nextState);
      } else if (action.kind === 'sunnah') {
        const res = toggleSunnahPrayer(journeyState, todayKey, action.targetId, action.rakahs);
        setJourneyState(res.nextState);
      } else if (action.kind === 'special') {
        const res = toggleSpecialWorship(journeyState, todayKey, action.targetId);
        setJourneyState(res.nextState);
      }
      if (!wasDone) {
        showToast(
          lang === 'ur'
            ? `الحمد للہ! ${action.labelUr} مکمل۔`
            : `Alhamdulillah! ${action.labelEn} logged.`
        );
      }
    },
    [journeyState, todayKey, setJourneyState, showToast, lang]
  );

  const nextTimeFormatted = periodPanel.nextTime
    ? formatHHMMDisplay(periodPanel.nextTime, lang)
    : '';

  return (
    <section aria-label={lang === 'ur' ? 'میرا دینی سفر' : 'My Deen Journey'}>
      <div className="noor-card space-y-3.5 p-4">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <i className={`${periodPanel.icon} text-lg`} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    {lang === 'ur' ? periodPanel.labelUr : periodPanel.labelEn}
                  </p>
                  <p className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {gregorianDate.weekday} · {gregorianDate.day} {gregorianDate.month}
                    {nextTimeFormatted
                      ? ` · ${lang === 'ur' ? `اگلا: ${periodPanel.nextLabelUr}` : `Next: ${periodPanel.nextLabelEn}`} ${nextTimeFormatted}`
                      : ''}
                  </p>
                </div>
              </div>

              <span className="font-display text-lg font-bold text-primary tabular-nums">
                {summary.pillars.faraiz.done}/{summary.pillars.faraiz.total}{' '}
                <span className="text-xs font-medium text-muted-foreground">
                  {lang === 'ur' ? 'فرائض' : 'Faraiz'}
                </span>
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${summary.pillars.faraiz.pct}%` }}
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
              <span className="font-medium text-foreground">
                {summary.pillars.faraiz.complete
                  ? lang === 'ur'
                    ? 'آج کے تمام فرائض مکمل ✓'
                    : 'All Faraiz complete today ✓'
                  : lang === 'ur'
                    ? periodPanel.subtitleUr
                    : periodPanel.subtitleEn}
              </span>
              <span className="text-[11px]">
                {lang === 'ur'
                  ? `سنن ${summary.pillars.sunnah.done}/${summary.pillars.sunnah.total} · نوافل ${summary.pillars.nawafil.done}/${summary.pillars.nawafil.total}`
                  : `Sunnah ${summary.pillars.sunnah.done}/${summary.pillars.sunnah.total} · Nawafil ${summary.pillars.nawafil.done}/${summary.pillars.nawafil.total}`}
              </span>
            </div>
          </div>

          <Link
            to="/features/deen-journey"
            onPointerEnter={() => prefetchRoute('/features/deen-journey')}
            onTouchStart={() => prefetchRoute('/features/deen-journey')}
            className="noor-btn-primary min-h-[44px] w-full shrink-0 !px-4 !py-2.5 !text-xs sm:w-auto"
          >
            <i className="ri-compass-3-line" />
            {lang === 'ur' ? 'سفر کھولیں' : 'Open Journey'}
          </Link>
        </div>

        {/* Prayer-Time-Based Interactive Daily Actions (live-synced with My Deen Journey) */}
        <div className="grid grid-cols-1 gap-2 border-t border-border/60 pt-3 sm:grid-cols-3">
          {periodPanel.actions.slice(0, 3).map((action) => {
            const classLabel =
              action.classification === 'fard'
                ? lang === 'ur'
                  ? 'فرض'
                  : 'Fard'
                : action.classification === 'sunnah'
                  ? lang === 'ur'
                    ? 'سنت'
                    : 'Sunnah'
                  : lang === 'ur'
                    ? 'نفل'
                    : 'Nafl';

            if (action.kind === 'azkar_cat') {
              return (
                <Link
                  key={action.id}
                  to={`/features/deen-journey?view=azkar&cat=${action.targetId}`}
                  onPointerEnter={() => prefetchRoute('/features/deen-journey')}
                  className={`flex min-h-[48px] items-center justify-between gap-2 rounded-card border px-3 py-2 text-start transition-colors ${
                    action.done
                      ? 'border-primary/45 bg-primary/10'
                      : 'border-border/80 bg-surface/65 hover:border-primary/45'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        action.done
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-accent'
                      }`}
                    >
                      <i className={`${action.done ? 'ri-check-line' : action.icon} text-sm`} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {lang === 'ur' ? action.labelUr : action.labelEn}
                      </p>
                      <p className="text-[10px] text-muted-foreground">{classLabel}</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line shrink-0 text-sm text-muted-foreground rtl:rotate-180" />
                </Link>
              );
            }

            return (
              <button
                key={action.id}
                type="button"
                onClick={() => handleActionToggle(action)}
                aria-pressed={action.done}
                className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-card border px-3 py-2 text-start transition-all active:scale-[0.98] ${
                  action.done
                    ? 'border-primary/45 bg-primary/10'
                    : 'border-border/80 bg-surface/65 hover:border-primary/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      action.done
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card text-primary'
                    }`}
                  >
                    <i className={`${action.done ? 'ri-check-line' : action.icon} text-sm`} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {lang === 'ur' ? action.labelUr : action.labelEn}
                    </p>
                    <p className="text-[10px] text-muted-foreground">{classLabel}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-bold ${
                    action.done ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {action.done ? (lang === 'ur' ? 'مکمل' : 'Done') : lang === 'ur' ? 'نشان' : 'Mark'}
                </span>
              </button>
            );
          })}
        </div>

        {topReminder && (
          <Link
            to={`/features/deen-journey?view=${topReminder.targetView}${topReminder.targetAzkarCat ? `&cat=${topReminder.targetAzkarCat}` : ''}`}
            onPointerEnter={() => prefetchRoute('/features/deen-journey')}
            className="flex min-h-[44px] items-center justify-between gap-3 rounded-card border border-accent/30 bg-accent/8 px-3.5 py-2 text-xs transition-colors hover:border-primary/45 hover:bg-primary/8"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <i className={`${topReminder.icon} shrink-0 text-base text-accent`} />
              <div className="min-w-0">
                <p className="truncate font-bold text-foreground">
                  {lang === 'ur' ? topReminder.titleUr : topReminder.titleEn}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {lang === 'ur' ? topReminder.subUr : topReminder.subEn}
                </p>
              </div>
            </div>
            <i className="ri-arrow-right-s-line shrink-0 text-base text-muted-foreground rtl:rotate-180" />
          </Link>
        )}
      </div>
    </section>
  );
});

const QuickActions = memo(function QuickActions() {
  const { lang } = useApp();
  const [actionIds, setActionIds] = useStoredState<string[]>(
    'alnoor:quick-actions',
    DEFAULT_QUICK_ACTION_IDS
  );
  const [editing, setEditing] = useState(false);

  const selectedItems = useMemo(
    () =>
      actionIds
        .map((id) => QUICK_ACTION_CATALOG.find((c) => c.id === id))
        .filter((x): x is (typeof QUICK_ACTION_CATALOG)[number] => Boolean(x)),
    [actionIds]
  );

  const availableItems = QUICK_ACTION_CATALOG.filter((c) => !actionIds.includes(c.id));

  const moveItem = (idx: number, delta: number) => {
    const next = [...actionIds];
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= next.length) return;
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setActionIds(next);
  };

  const removeItem = (id: string) => {
    setActionIds(actionIds.filter((x) => x !== id));
  };

  const addItem = (id: string) => {
    if (actionIds.length >= MAX_QUICK_ACTIONS) return;
    setActionIds([...actionIds, id]);
  };

  return (
    <section>
      <div className="mb-2.5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="noor-title text-lg font-bold md:text-xl">
            {lang === 'ur' ? 'فوری رسائی' : 'Quick actions'}
          </h2>
          <p className="text-[11px] text-muted-foreground">
            {lang === 'ur'
              ? 'اپنے پسندیدہ شارٹ کٹ ترتیب دیں'
              : 'Your own shortcuts — reorder, add or swap'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className={`noor-btn !px-3 !py-1.5 !text-[11px] ${
              editing
                ? 'noor-btn-selected'
                : 'border border-border bg-surface/70 text-foreground'
            }`}
          >
            <i className={editing ? 'ri-check-line' : 'ri-equalizer-2-line'} />
            {editing
              ? lang === 'ur'
                ? 'مکمل'
                : 'Done'
              : lang === 'ur'
                ? 'ترتیب دیں'
                : 'Customize'}
          </button>
          <Link
            to="/tools"
            onPointerEnter={() => prefetchRoute('/tools')}
            onTouchStart={() => prefetchRoute('/tools')}
            className="text-xs font-semibold text-primary hover:underline"
          >
            {lang === 'ur' ? 'تمام ٹولز' : 'All tools'}
          </Link>
        </div>
      </div>

      {selectedItems.length === 0 ? (
        <div className="noor-card p-6 text-center">
          <p className="text-xs text-muted-foreground">
            {lang === 'ur' ? 'کوئی شارٹ کٹ منتخب نہیں — نیچے سے شامل کریں۔' : 'No shortcuts yet — add some below.'}
          </p>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="noor-btn-primary mt-3 !text-xs"
          >
            <i className="ri-add-line" /> {lang === 'ur' ? 'شامل کریں' : 'Add shortcuts'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
          {selectedItems.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              onPointerEnter={() => prefetchRoute(item.to)}
              onTouchStart={() => prefetchRoute(item.to)}
              className="noor-card group flex min-w-0 flex-col items-center gap-1.5 overflow-hidden px-1 py-3 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-soft"
            >
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/30 bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <i className={`${item.icon} text-xl`} />
              </span>
              <span className="w-full truncate px-0.5 text-center text-[10px] font-bold leading-none text-foreground">
                {lang === 'ur' ? item.labelUr : item.label}
              </span>
            </Link>
          ))}
        </div>
      )}

      {editing && (
        <div className="noor-card mt-3 animate-pop p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {lang === 'ur' ? 'ترتیب و تبدیلی' : 'Reorder & swap'}
            </p>
            <button
              type="button"
              onClick={() => setActionIds(DEFAULT_QUICK_ACTION_IDS)}
              className="cursor-pointer text-[11px] font-semibold text-primary hover:underline"
            >
              {lang === 'ur' ? 'ڈیفالٹ' : 'Reset'}
            </button>
          </div>

          <div className="mt-3 space-y-1.5">
            {selectedItems.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface/60 p-2"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <i className={`${item.icon} text-base`} />
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-semibold text-foreground">
                  {lang === 'ur' ? item.labelUr : item.label}
                </span>
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground disabled:opacity-30"
                >
                  <i className="ri-arrow-up-line text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === selectedItems.length - 1}
                  aria-label="Move down"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground disabled:opacity-30"
                >
                  <i className="ri-arrow-down-line text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent"
                >
                  <i className="ri-close-line text-sm" />
                </button>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {lang === 'ur'
              ? `شامل کریں (${actionIds.length}/${MAX_QUICK_ACTIONS})`
              : `Add shortcut (${actionIds.length}/${MAX_QUICK_ACTIONS})`}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {availableItems.length === 0 && (
              <span className="text-[11px] text-muted-foreground">
                {lang === 'ur' ? 'تمام شارٹ کٹ شامل ہیں۔' : 'All shortcuts are already added.'}
              </span>
            )}
            {availableItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => addItem(item.id)}
                disabled={actionIds.length >= MAX_QUICK_ACTIONS}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 disabled:opacity-40"
              >
                <i className={`${item.icon} text-sm text-primary`} />
                {lang === 'ur' ? item.labelUr : item.label}
                <i className="ri-add-line text-xs text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
});

interface DuasFontSnapshot {
  arabicSize?: number;
  translationSize?: number;
}

interface SessionMomentsCache {
  ayah: AyahMomentItem;
  hadith: HadithMomentItem | null;
  dua: DuaMomentItem | null;
  hadithLang: 'ur' | 'en';
  shuffledOnce: boolean;
}

let sessionMomentsCache: SessionMomentsCache | null = null;

function readDuasLibraryFonts(): DuasFontSnapshot | null {
  try {
    const raw = localStorage.getItem('alnoor:duas-reader-settings-v1');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DuasFontSnapshot>;
    return {
      arabicSize:
        typeof parsed.arabicSize === 'number' && Number.isFinite(parsed.arabicSize)
          ? parsed.arabicSize
          : undefined,
      translationSize:
        typeof parsed.translationSize === 'number' && Number.isFinite(parsed.translationSize)
          ? parsed.translationSize
          : undefined,
    };
  } catch {
    return null;
  }
}

const DailyMoments = memo(function DailyMoments() {
  const { t, settings, lang } = useApp();
  const [duasFonts, setDuasFonts] = useState<DuasFontSnapshot | null>(() => readDuasLibraryFonts());

  useEffect(() => {
    const syncDuasFonts = () => setDuasFonts(readDuasLibraryFonts());
    window.addEventListener('storage', syncDuasFonts);
    window.addEventListener('focus', syncDuasFonts);
    return () => {
      window.removeEventListener('storage', syncDuasFonts);
      window.removeEventListener('focus', syncDuasFonts);
    };
  }, []);

  const libraryArabicSize = Math.min(52, Math.max(18, Number(settings.arabicSize) || 30));
  const libraryTranslationSize = Math.min(32, Math.max(12, Number(settings.translationSize) || 16));
  const libraryUrduSize = Math.min(34, Math.max(14, Number(settings.urduSize) || 20));

  // Sync Dua sizing cleanly if user customized Duas Library sliders while global Quran defaults are active
  const duaArabicSize =
    duasFonts?.arabicSize !== undefined &&
    duasFonts.arabicSize !== 30 &&
    libraryArabicSize === 30
      ? Math.min(46, Math.max(18, duasFonts.arabicSize))
      : libraryArabicSize;
  const duaTranslationSize =
    duasFonts?.translationSize !== undefined &&
    duasFonts.translationSize !== 16 &&
    libraryTranslationSize === 16
      ? Math.min(28, Math.max(12, duasFonts.translationSize))
      : libraryTranslationSize !== 16 || libraryUrduSize === 20
        ? libraryTranslationSize
        : libraryUrduSize;

  const hadithTranslationLang: 'ur' | 'en' =
    settings.hadithTranslationLanguage === 'en' ? 'en' : 'ur';

  const hadithUrduSize =
    libraryTranslationSize !== 16 && libraryUrduSize === 20
      ? libraryTranslationSize
      : libraryUrduSize;
  const hadithTranslationSize =
    hadithTranslationLang === 'en' ? libraryTranslationSize : hadithUrduSize;

  const resolvedQuran = useMemo(
    () =>
      resolveEffectiveQuranTranslation({
        quranTranslation: settings.quranTranslation,
        quranSelectedTranslations: settings.quranSelectedTranslations,
        urduTranslationEdition: settings.urduTranslationEdition,
        lang: settings.lang,
      }),
    [
      settings.quranTranslation,
      settings.quranSelectedTranslations,
      settings.urduTranslationEdition,
      settings.lang,
    ]
  );

  const [ayahMoment, setAyahMoment] = useState<AyahMomentItem>(
    () => sessionMomentsCache?.ayah ?? getSyncInitialAyahMoment()
  );
  const [ayahTranslation, setAyahTranslation] = useState<AyahMomentTranslationState>(() => ({
    text:
      resolvedQuran.language === 'ur'
        ? (sessionMomentsCache?.ayah ?? getSyncInitialAyahMoment()).fallbackUr
        : (sessionMomentsCache?.ayah ?? getSyncInitialAyahMoment()).fallbackEn,
    language: resolvedQuran.language,
    edition: resolvedQuran.edition,
    translatorLabel: resolvedQuran.translatorLabel,
    loading: false,
  }));
  const [hadithMoment, setHadithMoment] = useState<HadithMomentItem | null>(
    () => sessionMomentsCache?.hadith ?? getSyncInitialHadithMoment()
  );
  const [duaMoment, setDuaMoment] = useState<DuaMomentItem | null>(
    () => sessionMomentsCache?.dua ?? getSyncInitialDuaMoment()
  );
  const [isShuffling, setIsShuffling] = useState(false);

  const [slideIdx, setSlideIdx] = useState(0);
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollRafRef = useRef<number | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const safeIdxRef = useRef(0);
  const lastTrackWidthRef = useRef(0);
  const shuffleSeqRef = useRef(0);
  const currentKeysRef = useRef({
    ayah: ayahMoment.key,
    hadith: hadithMoment?.key ?? '',
    dua: duaMoment?.key ?? '',
  });

  currentKeysRef.current = {
    ayah: ayahMoment.key,
    hadith: hadithMoment?.key ?? '',
    dua: duaMoment?.key ?? '',
  };

  const shuffleAll = useCallback(async () => {
    const seq = ++shuffleSeqRef.current;
    setIsShuffling(true);
    try {
      const [nextAyah, nextHadith, nextDua] = await Promise.all([
        pickRandomAyahMoment(currentKeysRef.current.ayah),
        pickRandomHadithMoment(currentKeysRef.current.hadith, hadithTranslationLang),
        pickRandomDuaMoment(currentKeysRef.current.dua),
      ]);
      if (seq !== shuffleSeqRef.current) return;
      setAyahMoment(nextAyah);
      if (nextHadith) setHadithMoment(nextHadith);
      if (nextDua) setDuaMoment(nextDua);
      sessionMomentsCache = {
        ayah: nextAyah,
        hadith: nextHadith ?? hadithMoment ?? null,
        dua: nextDua ?? duaMoment ?? null,
        hadithLang: hadithTranslationLang,
        shuffledOnce: true,
      };
    } finally {
      if (seq === shuffleSeqRef.current) {
        setIsShuffling(false);
      }
    }
  }, [hadithTranslationLang, hadithMoment, duaMoment]);

  // Pick initial session moments once (or when Hadith translation language explicitly changes) so returning Home renders with 0ms layout shift
  useEffect(() => {
    if (
      sessionMomentsCache?.shuffledOnce &&
      sessionMomentsCache.hadithLang === hadithTranslationLang
    ) {
      return;
    }
    void shuffleAll();
  }, [hadithTranslationLang, shuffleAll]);

  // Keep Ayat of the Moment translation automatically synced with user's Quran Library selection
  useEffect(() => {
    const controller = new AbortController();
    setAyahTranslation((prev) => ({
      ...prev,
      language: resolvedQuran.language,
      edition: resolvedQuran.edition,
      translatorLabel: resolvedQuran.translatorLabel,
      loading: true,
    }));

    resolveAyahMomentTranslation(ayahMoment, resolvedQuran, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setAyahTranslation(res);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setAyahTranslation((prev) => ({ ...prev, loading: false }));
        }
      });

    return () => controller.abort();
  }, [ayahMoment, resolvedQuran]);

  const slides = useMemo(() => {
    const hadithSelectedText = hadithMoment
      ? hadithTranslationLang === 'en'
        ? hadithMoment.en || hadithMoment.ur
        : hadithMoment.ur || hadithMoment.en
      : '';
    const hadithTextDir: 'rtl' | 'ltr' =
      hadithMoment && hadithTranslationLang === 'en' && hadithMoment.en ? 'ltr' : 'rtl';

    return [
      {
        key: `ayah-${ayahMoment.key}`,
        id: 'ayah' as const,
        label: t('ayahOfMoment'),
        tabLabel: lang === 'ur' ? 'آیت' : 'Ayat',
        icon: 'ri-book-open-line',
        href: ayahMoment.href,
        arabic: ayahMoment.ar,
        arabicFontSize: libraryArabicSize,
        translation: ayahTranslation.text,
        translationDir: (ayahTranslation.language === 'ur' ? 'rtl' : 'ltr') as 'rtl' | 'ltr',
        translationFontSize: libraryTranslationSize,
        translationLoading: ayahTranslation.loading,
        refPrimary: ayahMoment.ref,
        refSecondary: ayahTranslation.translatorLabel,
      },
      hadithMoment && {
        key: `hadith-${hadithMoment.key}`,
        id: 'hadith' as const,
        label: t('hadithOfMoment'),
        tabLabel: lang === 'ur' ? 'حدیث' : 'Hadith',
        icon: 'ri-quill-pen-line',
        href: hadithMoment.href,
        // Home Screen Hadith of the Moment always shows ONLY the selected translation (never Arabic)
        arabic: '',
        arabicFontSize: libraryArabicSize,
        translation: hadithSelectedText,
        translationDir: hadithTextDir,
        translationFontSize: hadithTranslationSize,
        translationLoading: false,
        refPrimary: `${lang === 'ur' ? hadithMoment.bookNameUr : hadithMoment.bookName} · #${hadithMoment.hadithNumber}`,
        refSecondary: hadithMoment.ref,
        hadithGrade: hadithMoment.grade,
        hadithGradeCategory: hadithMoment.gradeCategory,
      },
      duaMoment && {
        key: `dua-${duaMoment.key}`,
        id: 'dua' as const,
        label: t('duaOfMoment'),
        tabLabel: lang === 'ur' ? 'دعا' : 'Dua',
        icon: 'ri-hand-heart-line',
        href: duaMoment.href,
        arabic: duaMoment.ar,
        arabicFontSize: duaArabicSize,
        translation: duaMoment.ur,
        translationDir: 'rtl' as const,
        translationFontSize: duaTranslationSize,
        translationLoading: false,
        refPrimary: lang === 'ur' ? duaMoment.titleUr || duaMoment.title : duaMoment.title || duaMoment.titleUr,
        refSecondary: lang === 'ur' ? duaMoment.refUr || duaMoment.ref : duaMoment.ref || duaMoment.refUr,
      },
    ].filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [
    ayahMoment,
    ayahTranslation,
    hadithMoment,
    hadithTranslationLang,
    duaMoment,
    lang,
    t,
    libraryArabicSize,
    libraryTranslationSize,
    hadithTranslationSize,
    duaArabicSize,
    duaTranslationSize,
  ]);

  const safeIdx = slides.length > 0 ? Math.min(slideIdx, slides.length - 1) : 0;
  safeIdxRef.current = safeIdx;
  const activeSlide = slides[safeIdx];

  // Keep viewport height strictly fitted to the currently active slide so short Ayat stays compact and long Hadith expands cleanly without clipping
  useLayoutEffect(() => {
    const activeEl = slideRefs.current[safeIdx];
    if (!activeEl) return;

    const measure = () => {
      const nextHeight = Math.max(
        Math.ceil(activeEl.getBoundingClientRect().height),
        activeEl.scrollHeight
      );
      if (nextHeight > 0) {
        setViewportHeight((prev) => (prev === nextHeight ? prev : nextHeight));
      }
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      let measureRaf = 0;
      const observer = new ResizeObserver(() => {
        if (measureRaf) return;
        measureRaf = window.requestAnimationFrame(() => {
          measureRaf = 0;
          measure();
        });
      });
      observer.observe(activeEl);
      return () => {
        if (measureRaf) window.cancelAnimationFrame(measureRaf);
        observer.disconnect();
      };
    }
  }, [
    safeIdx,
    slides,
    libraryArabicSize,
    libraryTranslationSize,
    hadithTranslationSize,
    duaArabicSize,
    duaTranslationSize,
  ]);

  // Re-align horizontal scroll position ONLY when container width actually changes (e.g., viewport rotation)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    lastTrackWidthRef.current = track.clientWidth;
    const alignScroll = () => {
      const width = track.clientWidth;
      if (width > 0 && width !== lastTrackWidthRef.current) {
        lastTrackWidthRef.current = width;
        track.scrollTo({ left: safeIdxRef.current * width, behavior: 'auto' });
      }
    };
    let alignRaf = 0;
    const observer = new ResizeObserver(() => {
      if (alignRaf) return;
      alignRaf = window.requestAnimationFrame(() => {
        alignRaf = 0;
        alignScroll();
      });
    });
    observer.observe(track);
    return () => {
      if (alignRaf) window.cancelAnimationFrame(alignRaf);
      observer.disconnect();
    };
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      if (!slides.length) return;
      const wrapped = (targetIdx + slides.length) % slides.length;
      programmaticTargetRef.current = wrapped;
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
        programmaticTimerRef.current = null;
      }, 450);

      setSlideIdx(wrapped);
      const track = trackRef.current;
      if (track) {
        track.scrollTo({ left: wrapped * track.clientWidth, behavior: 'smooth' });
      }
    },
    [slides.length]
  );

  const handleTrackScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track || track.clientWidth <= 0) return;

      const target = programmaticTargetRef.current;
      if (target !== null) {
        if (Math.abs(track.scrollLeft - target * track.clientWidth) <= 4) {
          programmaticTargetRef.current = null;
          if (programmaticTimerRef.current !== null) {
            window.clearTimeout(programmaticTimerRef.current);
            programmaticTimerRef.current = null;
          }
        }
        return;
      }

      const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
      if (nextIdx >= 0 && nextIdx < slides.length && nextIdx !== slideIdx) {
        setSlideIdx(nextIdx);
      }
    });
  }, [slideIdx, slides.length]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  if (slides.length === 0 || !activeSlide) return null;

  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {t('moments')}
          </h2>
          <button
            type="button"
            onClick={() => void shuffleAll()}
            disabled={isShuffling}
            className="flex cursor-pointer items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary transition-colors hover:bg-primary/20 disabled:opacity-60"
            aria-label={lang === 'ur' ? 'نیا انتخاب' : 'Shuffle selection'}
          >
            <i className={`ri-refresh-line text-xs ${isShuffling ? 'animate-spin' : ''}`} />
            {lang === 'ur' ? 'نیا' : 'Shuffle'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToSlide(safeIdx - 1)}
            aria-label={lang === 'ur' ? 'پچھلا' : 'Previous'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-muted"
          >
            <i className="ri-arrow-left-s-line text-base rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(safeIdx + 1)}
            aria-label={lang === 'ur' ? 'اگلا' : 'Next'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-muted"
          >
            <i className="ri-arrow-right-s-line text-base rtl:rotate-180" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-panel border border-primary/25 bg-surface/90 shadow-soft">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.18)_0%,transparent_72%)]" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgb(var(--n-accent)/0.16)_0%,transparent_72%)]" />

        {/* Dynamic-height viewport wrapper synchronized to active slide */}
        <div
          className="relative overflow-hidden transition-[height] duration-300 ease-out"
          style={viewportHeight !== null ? { height: `${viewportHeight}px` } : undefined}
        >
          {/* Horizontal scroll-snap track (items-start prevents taller offscreen slides from stretching shorter active slides) */}
          <div
            ref={trackRef}
            dir="ltr"
            onScroll={handleTrackScroll}
            className="no-scrollbar relative flex items-start snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth"
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.key}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                dir={lang === 'ur' ? 'rtl' : 'ltr'}
                className="w-full min-w-full shrink-0 snap-center p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="noor-pill border-primary/40 bg-primary/10 text-primary">
                      <i className={`${slide.icon} text-sm`} />
                      {slide.label}
                    </span>
                    {slide.id === 'hadith' && 'hadithGrade' in slide && slide.hadithGrade && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${getHadithGradeBadgeClasses(
                          slide.hadithGrade,
                          slide.hadithGradeCategory
                        )}`}
                      >
                        {slide.hadithGrade}
                      </span>
                    )}
                  </div>
                  <span className="max-w-[60%] truncate text-[11px] font-semibold text-foreground/85">
                    {slide.refPrimary}
                  </span>
                </div>

                {slide.arabic && (
                  <>
                    <p
                      className="font-arabic mt-4 break-words py-1 text-center leading-[2.35] text-foreground"
                      style={{ fontSize: `${slide.arabicFontSize}px` }}
                      dir="rtl"
                    >
                      {slide.id === 'ayah' ? <QuranArabicText text={slide.arabic} /> : slide.arabic}
                    </p>
                    <div className="ornament-divider my-3.5" />
                  </>
                )}

                {slide.translation ? (
                  <p
                    className={`break-words text-center ${
                      slide.id === 'hadith' && 'hadithGrade' in slide
                        ? getHadithTextColorClasses(slide.hadithGrade, slide.hadithGradeCategory)
                        : 'text-muted-foreground'
                    } ${
                      slide.arabic ? '' : 'mt-4'
                    } ${
                      slide.translationDir === 'rtl'
                        ? 'font-urdu urdu-line'
                        : 'leading-relaxed'
                    }`}
                    style={{ fontSize: `${slide.translationFontSize}px` }}
                    dir={slide.translationDir}
                  >
                    {slide.translation}
                  </p>
                ) : (
                  <p className="text-center text-xs italic text-muted-foreground/80">
                    {slide.translationLoading
                      ? lang === 'ur'
                        ? 'ترجمہ لوڈ ہو رہا ہے...'
                        : 'Loading translation...'
                      : lang === 'ur'
                        ? 'اس آیت کا منتخب ترجمہ دستیاب نہیں ہے۔'
                        : 'Selected translation is currently unavailable offline for this Surah.'}
                  </p>
                )}

                {slide.refSecondary && (
                  <p
                    className="mt-2.5 truncate text-center text-[10px] font-medium text-muted-foreground/90"
                    dir="auto"
                  >
                    {slide.refSecondary}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Anchored carousel navigation bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-border/50 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-1.5" role="tablist" aria-label={t('moments')}>
            {slides.map((s, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={s.label}
                  onClick={() => scrollToSlide(idx)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-muted/80 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {s.tabLabel}
                </button>
              );
            })}
          </div>

          <Link to={activeSlide.href} className="noor-btn-ghost !py-1.5 !text-xs">
            {t('read')}
            <i className="ri-arrow-right-s-line rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
});

export function HomePage() {
  const { t, lang, islamicDate } = useApp();
  const hijriLabel = islamicDate.formatted;

  return (
    <div className="space-y-6 md:space-y-8">
      <DateCards />

      <section className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="relative min-w-0 overflow-hidden rounded-panel border border-primary/25 shadow-lift">
          <img
            src="/assets/images/noor-hero-islamic-3d-01.jpg"
            alt="Al-Noor Islamic ecosystem hero with golden arches and emerald marble"
            title="Al-Noor Islamic app hero"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/35" />

          <div className="relative flex min-h-[300px] flex-col justify-between p-5 md:min-h-[360px] md:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/95">
                {hijriLabel}
              </span>
              <span className="rounded-full border border-primary/50 bg-primary/35 px-3 py-1 text-[10px] font-semibold text-white">
                {t('totalSurahs')} · 9 {t('navBooks')}
              </span>
            </div>

            <div className="mt-6 max-w-xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C478]">
                {lang === 'ur' ? 'اسلامی ایکو سسٹم' : 'The Islamic Ecosystem'}
              </p>
              <h1 className="noor-title text-2xl font-bold leading-tight text-white md:text-4xl">
                {lang === 'ur' ? (
                  <>
                    قرآن، حدیث اور عبادت — <span className="text-[#E8C478]">ایک جگہ</span>
                  </>
                ) : (
                  <>
                    Quran, Hadith and worship — <span className="text-[#E8C478]">beautifully connected</span>
                  </>
                )}
              </h1>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-white/80 md:text-sm">
                {lang === 'ur'
                  ? 'تمام ۱۱۴ سورتیں، ۹ مستند حدیث کے مجموعے، مسنون دعائیں، فقہی مسائل اور زندہ نماز کاؤنٹ ڈاؤن۔'
                  : 'All 114 Surahs, 9 authentic Hadith collections, Masnoon Duas, Fiqh guides and a live prayer countdown.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/library/quran"
                  onPointerEnter={() => prefetchRoute('/library/quran')}
                  onTouchStart={() => prefetchRoute('/library/quran')}
                  className="noor-btn-primary"
                >
                  <i className="ri-book-open-line" />
                  {lang === 'ur' ? 'قرآن پڑھیں' : 'Read the Quran'}
                </Link>
                <Link
                  to="/library"
                  onPointerEnter={() => prefetchRoute('/library')}
                  onTouchStart={() => prefetchRoute('/library')}
                  className="noor-btn border border-white/25 bg-black/35 text-white hover:bg-black/50"
                >
                  {lang === 'ur' ? 'کتب خانہ' : 'Explore Library'}
                  <i className="ri-arrow-right-s-line rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <NextPrayerCard />
      </section>

      <DailyTrackerHomeCard />
      <QuickActions />
      <DailyMoments />

      <p className="pb-2 text-center text-[11px] leading-relaxed text-muted-foreground">
        {t('sampleNote')}
      </p>
    </div>
  );
}
