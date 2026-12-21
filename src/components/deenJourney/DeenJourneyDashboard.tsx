import { useMemo } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  FARZ_SALAH_ITEMS,
  pickDailyHadithQuote,
  type AzkarCategoryId,
  type FarzSalahId,
} from '@/src/lib/deenJourneyData';
import {
  computeDailyRoutineSections,
  getSmartPendingReminders,
  type DeenJourneyTargetView,
} from '@/src/lib/deenJourneyReminders';
import {
  getFarzSalahDisplayMeta,
  type DayRecord,
  type DaySummary,
  type DeenJourneyGoals,
  type DeenJourneyState,
} from '@/src/lib/deenJourneyStore';
import { formatHHMMDisplay } from '@/src/lib/prayerAlarms';
import { ProgressRing } from './ProgressRing';

export type DeenJourneyView = DeenJourneyTargetView;

interface DeenJourneyDashboardProps {
  state: DeenJourneyState;
  record: DayRecord;
  summary: DaySummary;
  goals: DeenJourneyGoals;
  onNavigate: (view: DeenJourneyView, azkarCat?: AzkarCategoryId) => void;
  onQuickToggleSalah: (id: FarzSalahId) => void;
  onOpenReminders: () => void;
  onResetToday: () => void;
}

export function DeenJourneyDashboard({
  state,
  record,
  summary,
  goals,
  onNavigate,
  onQuickToggleSalah,
  onOpenReminders,
  onResetToday,
}: DeenJourneyDashboardProps) {
  const { lang, islamicDate, gregorianDate, times } = useApp();
  const isUr = lang === 'ur';
  const dailyHadith = useMemo(() => pickDailyHadithQuote(summary.dateKey), [summary.dateKey]);
  const reminders = useMemo(
    () => getSmartPendingReminders(state, times, new Date()),
    [state, times]
  );
  const routineSections = useMemo(
    () => computeDailyRoutineSections(state, times, new Date()),
    [state, times]
  );

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (isUr) {
      if (hour < 12) return 'السلام علیکم · صبح بخیر';
      if (hour < 17) return 'السلام علیکم · خوش آمدید';
      return 'السلام علیکم · شام بخیر';
    }
    if (hour < 12) return 'As-salamu alaykum · Good morning';
    if (hour < 17) return 'As-salamu alaykum · Good afternoon';
    return 'As-salamu alaykum · Good evening';
  }, [isUr]);

  const { faraiz, sunnah, nawafil } = summary.pillars;

  const currentRoutine =
    routineSections.find((s) => s.isCurrent) ?? routineSections[0];

  return (
    <div className="space-y-5">
      {/* Top Greeting & 3 SEPARATE Progress Pillars (Faraiz / Sunnah / Nawafil) */}
      <section className="noor-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-primary">{greeting}</p>
            <h2
              className={
                isUr
                  ? 'font-urdu mt-0.5 text-2xl font-bold leading-snug text-foreground'
                  : 'mt-0.5 font-display text-2xl font-bold leading-tight text-foreground'
              }
            >
              {isUr ? 'میرا دینی سفر' : 'Daily Ibadah Companion'}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {islamicDate.day} {islamicDate.month} {islamicDate.year} · {gregorianDate.day}{' '}
              {gregorianDate.month} {gregorianDate.year}
              {summary.isFriday ? (isUr ? ' · جمعہ المبارک' : ' · Jumu‘ah Mubarak') : ''}
            </p>
          </div>

          {summary.currentStreak > 0 && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary tabular-nums">
              <i className="ri-fire-line text-base" />
              <span>
                {summary.currentStreak} {isUr ? 'دن تسلسل' : 'day streak'}
              </span>
            </div>
          )}
        </div>

        {/* 3 strictly separate rings — never merged into one misleading score */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/70 pt-4 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('salah')}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-card p-2 text-center transition-colors hover:bg-surface"
          >
            <ProgressRing
              value={faraiz.pct}
              size={76}
              stroke={7}
              label={`${faraiz.done}/${faraiz.total}`}
            />
            <div>
              <p className="text-xs font-bold text-foreground">
                {isUr ? 'فرائض' : 'Faraiz'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {faraiz.complete
                  ? isUr
                    ? 'مکمل ✓'
                    : 'Complete ✓'
                  : isUr
                    ? `${faraiz.total - faraiz.done} باقی`
                    : `${faraiz.total - faraiz.done} left`}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('sunnah')}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-card p-2 text-center transition-colors hover:bg-surface"
          >
            <ProgressRing
              value={sunnah.pct}
              size={76}
              stroke={7}
              label={`${sunnah.done}/${sunnah.total}`}
            />
            <div>
              <p className="text-xs font-bold text-foreground">
                {isUr ? 'سنن' : 'Sunnah'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {sunnah.complete
                  ? isUr
                    ? 'مکمل ✓'
                    : 'Complete ✓'
                  : isUr
                    ? 'معمول بہتر'
                    : 'Routine'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tahajjud')}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-card p-2 text-center transition-colors hover:bg-surface"
          >
            <ProgressRing
              value={nawafil.pct}
              size={76}
              stroke={7}
              label={`${nawafil.done}/${nawafil.total}`}
            />
            <div>
              <p className="text-xs font-bold text-foreground">
                {isUr ? 'نوافل' : 'Nawafil'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {isUr ? 'اضافی اجر' : 'Extra rewards'}
              </p>
            </div>
          </button>
        </div>

        {/* Inline Quick-Action Prayers Row (Faraiz — Jumu'ah replaces Dhuhr on Fridays) */}
        <div className="border-t border-border/70 pt-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-foreground">
              {summary.isFriday
                ? isUr
                  ? 'آج کی فرض نمازیں (جمعہ سمیت)'
                  : 'Today’s Faraiz · Jumu‘ah Schedule'
                : isUr
                  ? 'آج کی پانچوں فرض نمازیں'
                  : 'Quick Log · Five Daily Faraiz'}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('salah')}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              {isUr ? 'تفصیلات' : 'Details'}
            </button>
          </div>
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {FARZ_SALAH_ITEMS.map((baseItem) => {
              const item = getFarzSalahDisplayMeta(baseItem.id, summary.dateKey);
              const done = Boolean(record.salah[item.id]);
              const isJumuah = item.id === 'dhuhr' && summary.isFriday;
              const shortTime = times[item.id] ? formatHHMMDisplay(times[item.id], lang) : '';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onQuickToggleSalah(item.id)}
                  aria-pressed={done}
                  className={`flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-1 rounded-card border px-1 py-2 text-center transition-colors ${
                    done
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface text-foreground hover:border-primary/45'
                  }`}
                >
                  <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                  <span className="max-w-full truncate text-[11px] font-bold">
                    {isJumuah
                      ? isUr
                        ? 'جمعہ'
                        : 'Jumu‘ah'
                      : isUr
                        ? item.name.ur
                        : item.name.en}
                  </span>
                  {shortTime && (
                    <span
                      className={`hidden text-[10px] tabular-nums sm:inline ${
                        done ? 'text-primary-foreground/85' : 'text-muted-foreground'
                      }`}
                      dir="ltr"
                    >
                      {shortTime}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Smart Reminders */}
      {reminders.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center justify-between gap-2 px-1">
            <h3 className="text-xs font-bold text-muted-foreground">
              {isUr ? 'اس وقت کے اہم اعمال' : 'Gentle Reminders for Now'}
            </h3>
            <button
              type="button"
              onClick={onOpenReminders}
              className="cursor-pointer inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <i className="ri-notification-3-line" />
              {isUr ? 'ترتیبات' : 'Settings'}
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {reminders.map((rem) => (
              <button
                key={rem.id}
                type="button"
                onClick={() => onNavigate(rem.targetView, rem.targetAzkarCat)}
                className="group flex min-h-[60px] cursor-pointer items-center gap-3 rounded-panel border border-accent/35 bg-accent/8 px-3.5 py-2.5 text-start transition-colors hover:border-primary/45 hover:bg-primary/8"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent group-hover:bg-primary group-hover:text-primary-foreground">
                  <i className={`${rem.icon} text-lg`} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-foreground">
                    {isUr ? rem.titleUr : rem.titleEn}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {isUr ? rem.subUr : rem.subEn}
                  </p>
                </div>
                <i className="ri-arrow-right-s-line text-muted-foreground rtl:rotate-180" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Time-Aware Smart Daily Routine (Morning / Afternoon / Evening / Night) */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-foreground">
              {isUr ? 'آج کا اسمارٹ معمول' : 'Smart Daily Routine'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isUr ? currentRoutine.hintUr : currentRoutine.hintEn}
            </p>
          </div>
          {reminders.length === 0 && (
            <button
              type="button"
              onClick={onOpenReminders}
              className="cursor-pointer inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <i className="ri-notification-3-line" />
              {isUr ? 'یاد دہانیاں' : 'Reminders'}
            </button>
          )}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {routineSections.map((sec) => (
            <div
              key={sec.id}
              className={`rounded-card border p-3 ${
                sec.isCurrent
                  ? 'border-primary/45 bg-primary/6'
                  : 'border-border/80 bg-surface/60'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <i className={`${sec.icon} text-primary`} />
                  {isUr ? sec.labelUr : sec.labelEn}
                </span>
                {sec.isCurrent && (
                  <span className="text-[10px] font-bold text-primary">
                    {isUr ? 'ابھی' : 'Now'}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                {sec.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.targetView, item.targetAzkarCat)}
                    className="flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-1.5 text-start text-xs transition-colors hover:bg-card"
                  >
                    <span className="truncate font-medium text-foreground">
                      {isUr ? item.labelUr : item.labelEn}
                    </span>
                    <i
                      className={
                        item.status === 'completed'
                          ? 'ri-check-line shrink-0 text-primary'
                          : 'ri-arrow-right-s-line shrink-0 text-muted-foreground rtl:rotate-180'
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION B: SUNNAH */}
      <section className="space-y-2.5">
        <div className="px-1">
          <h3 className="font-display text-sm font-bold text-foreground">
            {isUr ? 'سنن اور مسنون اذکار' : 'Sunnah Practices'}
          </h3>
          <p className="text-xs text-muted-foreground">
            {isUr
              ? 'اپنے معمول میں خوبصورت سنن شامل کریں'
              : 'Add a beautiful Sunnah to your routine'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {goals.trackSunnah && (
            <SectionCard
              icon="ri-sparkling-line"
              title={isUr ? 'سننِ مؤکدہ، وتر اور نمازیں' : 'Sunnah Rawatib & Witr'}
              sub={
                isUr
                  ? '۱۲ سننِ مؤکدہ · وتر کی مکمل ترتیب · عصر کی مسنون نماز'
                  : '12 Rawatib · Dedicated Witr tracker · Before-Asr guidance'
              }
              stat={`${summary.rawatib.done}/${summary.rawatib.total}`}
              pct={summary.rawatib.pct}
              isUr={isUr}
              onClick={() => onNavigate('sunnah')}
            />
          )}

          {goals.trackAzkar && (
            <SectionCard
              icon="ri-fingerprint-line"
              title={isUr ? 'اذکار اور مسنون دعائیں' : 'Azkar & Masnoon Duas'}
              sub={
                isUr
                  ? 'صبح و شام · نماز کے بعد · سفر · سونے سے پہلے (۹ اقسام)'
                  : 'Morning, Evening, After-Salah, Travel & more (9 sets)'
              }
              stat={`${summary.azkar.done}/${summary.azkar.total}`}
              pct={summary.azkar.pct}
              isUr={isUr}
              onClick={() => onNavigate('azkar')}
            />
          )}
        </div>
      </section>

      {/* SECTION C: NAWAFIL & GOOD DEEDS */}
      <section className="space-y-2.5">
        <div className="px-1">
          <h3 className="font-display text-sm font-bold text-foreground">
            {isUr ? 'نوافل، قرآن اور نیک اعمال' : 'Nawafil & Extra Good Deeds'}
          </h3>
          <p className="text-xs text-muted-foreground">
            {isUr
              ? 'اپنے روزانہ اجر میں اضافہ کریں اور اللہ سے قرب بڑھائیں'
              : 'Increase your daily rewards and strengthen your connection with Allah'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <SectionCard
            icon="ri-moon-clear-line"
            title={isUr ? 'تہجد اور قیام اللیل' : 'Tahajjud & Qiyam-ul-Layl'}
            sub={
              record.sunnah.nafl_tahajjud
                ? isUr
                  ? `آج ${record.sunnahRakahs.nafl_tahajjud ?? 2} رکعت درج ہوئیں`
                  : `${record.sunnahRakahs.nafl_tahajjud ?? 2} Rak‘ahs prayed tonight`
                : isUr
                  ? 'لچکدار رکعات · قرآنی نوٹ · مسنون دعا'
                  : 'Flexible Rak‘ahs, Quran note & Bukhari 1120 dua'
            }
            stat={record.sunnah.nafl_tahajjud ? '✓' : isUr ? 'آغاز' : 'Log'}
            accent
            isUr={isUr}
            onClick={() => onNavigate('tahajjud')}
          />

          {goals.trackQuran && (
            <SectionCard
              icon="ri-book-open-line"
              title={isUr ? 'قرآنی سفر' : 'Quran Journey'}
              sub={
                isUr
                  ? `${summary.quran.pages}/${summary.quran.pagesGoal} صفحات · لفظ بہ لفظ مشق`
                  : `${summary.quran.pages}/${summary.quran.pagesGoal} pages · Word-by-word practice`
              }
              stat={`${summary.quran.done}/${summary.quran.total}`}
              pct={summary.quran.pct}
              isUr={isUr}
              onClick={() => onNavigate('quran')}
            />
          )}

          {goals.trackSadaqah && (
            <SectionCard
              icon="ri-heart-3-line"
              title={isUr ? '۳۶۰° روزانہ صدقہ و چاشت' : '360° Daily Sadaqah & Duha'}
              sub={
                summary.sadaqah.duhaDone
                  ? isUr
                    ? 'چاشت ادا ہوگئی · یومیہ شکرگزاری'
                    : 'Duha completed · Daily gratitude'
                  : isUr
                    ? 'صحیح مسلم 1007a اور 720 کی روشنی میں خیر کے کام'
                    : 'Authentic guidance on daily charity & Duha'
              }
              stat={`${summary.sadaqah.done}/${summary.sadaqah.total}`}
              pct={summary.sadaqah.pct}
              accent
              isUr={isUr}
              onClick={() => onNavigate('sadaqah')}
            />
          )}

          {goals.trackDeeds && (
            <SectionCard
              icon="ri-hand-heart-line"
              title={isUr ? 'نیک اعمال' : 'Daily Good Deeds'}
              sub={
                isUr
                  ? 'والدین، حسنِ سلوک اور آپ کے ذاتی اعمال'
                  : 'Kindness, parents, charity & custom deeds'
              }
              stat={`${summary.deeds.done}/${summary.deeds.total}`}
              pct={summary.deeds.pct}
              isUr={isUr}
              onClick={() => onNavigate('deeds')}
            />
          )}

          {goals.trackSpecial && (
            <SectionCard
              icon="ri-calendar-event-line"
              title={isUr ? 'جمعہ اور موسمی عبادات' : 'Jumu‘ah & Weekly Sunnahs'}
              sub={
                isUr
                  ? 'سورۃ الکہف · پیر/جمعرات روزہ · ایامِ بیض'
                  : 'Surah Al-Kahf · Mon/Thu fast · Ayyam al-Beed'
              }
              stat={`${summary.special.done}`}
              accent
              isUr={isUr}
              onClick={() => onNavigate('special')}
            />
          )}

          <SectionCard
            icon="ri-bar-chart-grouped-line"
            title={isUr ? 'رپورٹس اور تسلسل' : 'Consistency & History'}
            sub={
              isUr
                ? 'یومیہ، ہفتہ وار اور ماہانہ حقیقی جائزہ'
                : 'Daily, weekly & monthly real history'
            }
            stat={isUr ? 'دیکھیں' : 'View'}
            isUr={isUr}
            onClick={() => onNavigate('performance')}
          />
        </div>
      </section>

      {/* Authentic Daily Hadith Reminder */}
      <section className="noor-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-primary">
            {isUr ? dailyHadith.topic.ur : dailyHadith.topic.en}
          </p>
          <p className="text-[11px] font-medium text-muted-foreground">
            {dailyHadith.book} · {dailyHadith.reference} · {dailyHadith.grading}
          </p>
        </div>
        <p className="font-arabic mt-3 text-xl leading-[2] text-foreground" dir="rtl">
          {dailyHadith.arabic}
        </p>
        <p
          className={
            isUr
              ? 'font-urdu mt-2 text-sm leading-relaxed text-muted-foreground'
              : 'mt-2 text-sm leading-relaxed text-muted-foreground'
          }
        >
          {isUr ? dailyHadith.translation.ur : dailyHadith.translation.en}
        </p>
      </section>

      {summary.hasRecord && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onResetToday}
            className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <i className="ri-restart-line" />
            {isUr
              ? 'آج کا ریکارڈ صاف کریں (گزشتہ تاریخ محفوظ رہے گی)'
              : 'Reset today only (past history stays safe)'}
          </button>
        </div>
      )}
    </div>
  );
}

function SectionCard({
  icon,
  title,
  sub,
  stat,
  pct,
  accent,
  isUr,
  onClick,
}: {
  icon: string;
  title: string;
  sub: string;
  stat: string;
  pct?: number;
  accent?: boolean;
  isUr: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[112px] cursor-pointer flex-col justify-between gap-2.5 rounded-panel border border-border bg-card p-4 text-start transition-colors hover:border-primary/45 hover:bg-surface"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
            accent
              ? 'bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white'
              : 'bg-primary/12 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
          }`}
        >
          <i className={`${icon} text-lg`} />
        </span>
        <span className="font-display text-sm font-bold text-primary tabular-nums">{stat}</span>
      </div>

      <div>
        <div className="flex items-center justify-between gap-1.5">
          <h4
            className={
              isUr
                ? 'font-urdu text-sm font-bold text-foreground'
                : 'font-display text-sm font-bold text-foreground'
            }
          >
            {title}
          </h4>
          <i className="ri-arrow-right-s-line shrink-0 text-lg text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary rtl:rotate-180" />
        </div>
        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{sub}</p>
        {typeof pct === 'number' && (
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        )}
      </div>
    </button>
  );
}
