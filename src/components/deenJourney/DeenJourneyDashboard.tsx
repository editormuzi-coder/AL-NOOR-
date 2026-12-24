import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import {
  AZKAR_ITEMS,
  DEFAULT_GOOD_DEEDS,
  FARZ_SALAH_ITEMS,
  SADAQAH_EXAMPLES,
  SPECIAL_WORSHIP_ITEMS,
  SUNNAH_PRAYER_ITEMS,
  type AzkarCategoryId,
  type FarzSalahId,
} from '@/src/lib/deenJourneyData';
import {
  ACTIVITY_GUIDES,
  CLEANLINESS_SUNNAH_TIPS,
  RAWATIB_BREAKDOWN_SLOTS,
  SUNNAH_ROUTINE_GROUPS,
} from '@/src/lib/deenJourneyGuides';
import { type DeenJourneyTargetView } from '@/src/lib/deenJourneyReminders';
import {
  getFarzSalahDisplayMeta,
  isAzkarItemDone,
  type DayRecord,
  type DaySummary,
  type DeenJourneyGoals,
  type DeenJourneyState,
  type WitrTiming,
} from '@/src/lib/deenJourneyStore';
import { formatHHMMDisplay } from '@/src/lib/prayerAlarms';
import { ActivityInfoPanel } from './ActivityInfoPanel';
import { ProgressRing } from './ProgressRing';
import { RotatingMotivationCard } from './RotatingMotivationCard';

export type DeenJourneyView = DeenJourneyTargetView;

interface DeenJourneyDashboardProps {
  state: DeenJourneyState;
  record: DayRecord;
  summary: DaySummary;
  goals: DeenJourneyGoals;
  onNavigate: (view: DeenJourneyView, azkarCat?: AzkarCategoryId) => void;
  onQuickToggleSalah: (id: FarzSalahId) => void;
  onToggleSunnah: (id: string, rakahs?: number) => void;
  onChangeSunnahRakahs: (id: string, rakahs: number) => void;
  onSetWitrTiming: (timing: WitrTiming) => void;
  onToggleSadaqah: (id: string) => void;
  onToggleAzkarComplete: (id: string) => void;
  onToggleGoodDeed: (id: string) => void;
  onToggleSpecial: (id: string) => void;
  onOpenReminders: () => void;
  onOpenGuide: () => void;
  onResetToday: () => void;
}

const WITR_OPTIONS = [1, 3, 5, 7, 9] as const;

export function DeenJourneyDashboard({
  state,
  record,
  summary,
  goals,
  onNavigate,
  onQuickToggleSalah,
  onToggleSunnah,
  onChangeSunnahRakahs,
  onSetWitrTiming,
  onToggleSadaqah,
  onToggleAzkarComplete,
  onToggleGoodDeed,
  onToggleSpecial,
  onOpenReminders,
  onOpenGuide,
  onResetToday,
}: DeenJourneyDashboardProps) {
  const { lang, islamicDate, gregorianDate, times } = useApp();
  const isUr = lang === 'ur';

  // Category expansion states: Faraa'id open first so beginners immediately know their core prayers
  const [openCategory, setOpenCategory] = useState<'faraid' | 'sunnah' | 'nawafil' | null>('faraid');
  const [sadaqahOpen, setSadaqahOpen] = useState(false);
  const [openRoutineId, setOpenRoutineId] = useState<string | null>(null);
  const [openInfoId, setOpenInfoId] = useState<string | null>(null);

  const toggleCategory = (cat: 'faraid' | 'sunnah' | 'nawafil') => {
    setOpenCategory((prev) => (prev === cat ? null : cat));
  };

  const toggleInfo = (id: string) => {
    setOpenInfoId((prev) => (prev === id ? null : id));
  };

  const { faraiz, sunnah, nawafil } = summary.pillars;
  const faraizRemaining = Math.max(0, faraiz.total - faraiz.done);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (isUr) {
      if (hour < 12) return 'السلام علیکم · صبح بخیر';
      if (hour < 17) return 'السلام علیکم · خوش آمدید';
      return 'السلام علیکم · شام بخیر';
    }
    if (hour < 12) return 'Assalamu Alaikum · Good morning';
    if (hour < 17) return 'Assalamu Alaikum · Good afternoon';
    return 'Assalamu Alaikum · Good evening';
  }, [isUr]);

  // Honest, encouraging message based strictly on real completed counts
  const progressHeadline = useMemo(() => {
    if (faraiz.complete && summary.uniqueDone > faraiz.total) {
      return isUr
        ? `ماشاءاللہ! آج کی پانچوں فرض نمازیں اور کل ${summary.uniqueDone} اعمال مکمل ہو چکے ہیں۔`
        : `Alhamdulillah! All 5 Faraa’id complete — ${summary.uniqueDone} of your daily activities done.`;
    }
    if (faraiz.complete) {
      return isUr
        ? 'الحمد للہ! آج کی پانچوں فرض نمازیں مکمل ہو گئیں۔'
        : 'Alhamdulillah! You have completed all 5 obligatory prayers today.';
    }
    if (summary.uniqueDone > 0) {
      return isUr
        ? `الحمد للہ! آپ نے آج ${summary.uniqueDone} اعمال مکمل کیے ہیں۔`
        : `Alhamdulillah! You have completed ${summary.uniqueDone} of your daily activities.`;
    }
    return isUr
      ? 'آج کا آغاز سکون سے اپنی فرض نمازوں کے ساتھ کریں۔'
      : 'Begin gently today with your five essential daily prayers.';
  }, [faraiz.complete, faraiz.total, summary.uniqueDone, isUr]);

  const witrItem = SUNNAH_PRAYER_ITEMS.find((x) => x.id === 'nafl_witr');
  const witrDone = Boolean(record.sunnah.nafl_witr);
  const witrRakahs = record.sunnahRakahs.nafl_witr ?? witrItem?.defaultRakahs ?? 3;
  const witrTiming: WitrTiming = record.witrTiming ?? 'after_isha';

  const tahajjudItem = SUNNAH_PRAYER_ITEMS.find((x) => x.id === 'nafl_tahajjud');
  const tahajjudDone = Boolean(record.sunnah.nafl_tahajjud);
  const tahajjudRakahs = record.sunnahRakahs.nafl_tahajjud ?? tahajjudItem?.defaultRakahs ?? 2;

  const duhaItem = SADAQAH_EXAMPLES.find((s) => s.id === 'sd_duha');
  const sadaqahOtherItems = SADAQAH_EXAMPLES.filter((s) => s.id !== 'sd_duha');

  const nawafilPrayerItems = SUNNAH_PRAYER_ITEMS.filter((x) =>
    ['nafl_ishraq', 'nafl_duha', 'nafl_tahajjud', 'nafl_awwabin', 'sunnah_asr_before'].includes(x.id)
  );
  const fastingItems = SPECIAL_WORSHIP_ITEMS.filter(
    (x) => x.category === 'weekly_fast' || x.category === 'monthly_fast'
  );
  const extraSpecialItems = SPECIAL_WORSHIP_ITEMS.filter((x) => x.category === 'ongoing');

  const rawatibItems = SUNNAH_PRAYER_ITEMS.filter((x) => x.group === 'rawatib');

  return (
    <div className="animate-tab space-y-5">
      {/* ============================================================
          1. REFRESH YOUR DEEN (Motivational Anchor First)
         ============================================================ */}
      <RotatingMotivationCard isUr={isUr} />

      {/* ============================================================
          2. OVERALL PROGRESS DASHBOARD
         ============================================================ */}
      <section className="noor-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-primary">{greeting}</p>
            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
              {islamicDate.day} {islamicDate.month} {islamicDate.year}
              <span aria-hidden="true"> · </span>
              {gregorianDate.day} {gregorianDate.month} {gregorianDate.year}
              {summary.isFriday ? (isUr ? ' · جمعہ المبارک' : ' · Jumu‘ah Mubarak') : ''}
              {summary.currentStreak > 0 ? (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="font-semibold text-primary">
                    {summary.currentStreak} {isUr ? 'دن تسلسل' : 'day streak'}
                  </span>
                </>
              ) : null}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenGuide}
              className="noor-btn-ghost min-h-[40px] whitespace-nowrap !px-3 !py-1.5 !text-xs"
            >
              <i className="ri-information-line text-sm text-primary" />
              {isUr ? 'رہنما' : 'Guide'}
            </button>
            <button
              type="button"
              onClick={onOpenReminders}
              aria-label={isUr ? 'یاد دہانی کی ترتیبات' : 'Reminder settings'}
              className="noor-btn-ghost min-h-[40px] min-w-[40px] !px-2.5 !py-1.5 !text-xs"
            >
              <i className="ri-notification-3-line text-sm text-primary" />
            </button>
          </div>
        </div>

        {/* Hero progress split: Primary ring (Faraa'id only) + dynamic message + 3 separate bars */}
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex flex-col items-center gap-1.5 sm:shrink-0">
            <ProgressRing
              value={faraiz.pct}
              size={118}
              stroke={10}
              tone="primary"
              label={`${faraiz.pct}%`}
              sublabel={`${faraiz.done}/${faraiz.total} ${isUr ? 'فرائض' : 'Faraa’id'}`}
            />
            <span className="text-[11px] font-medium text-muted-foreground">
              {faraiz.complete
                ? isUr
                  ? 'بنیادی فرض مکمل'
                  : 'Core obligations done'
                : isUr
                  ? `${faraizRemaining} فرض باقی`
                  : 'Essential obligations'}
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <div>
              <h2
                className={
                  isUr
                    ? 'font-urdu text-lg font-bold leading-snug text-foreground sm:text-xl'
                    : 'font-display text-lg font-bold leading-snug text-foreground sm:text-xl [text-wrap:balance]'
                }
              >
                {progressHeadline}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                {isUr
                  ? `کل منفرد اعمال: ${summary.uniqueDone} / ${summary.uniqueAvailable} · نفلی اعمال اختیاری ہیں اور فرض کی شرح کم نہیں کرتے۔`
                  : `${summary.uniqueDone} of ${summary.uniqueAvailable} daily activities logged · Optional deeds never reduce your Faraa’id score.`}
              </p>
            </div>

            {/* 3 Strictly Separate Horizontal Progress Bars */}
            <div className="space-y-3 border-t border-border/65 pt-3.5">
              <PillarBar
                label={isUr ? 'فرائض' : 'Faraa’id'}
                meta={isUr ? 'لازمی' : 'Obligatory'}
                done={faraiz.done}
                total={faraiz.total}
                pct={faraiz.pct}
                tone="primary"
                onClick={() => {
                  setOpenCategory('faraid');
                }}
              />
              <PillarBar
                label={isUr ? 'سنن' : 'Sunnah'}
                meta={isUr ? 'نبوی معمولات' : 'Recommended'}
                done={sunnah.done}
                total={sunnah.total}
                pct={sunnah.pct}
                tone="secondary"
                onClick={() => {
                  setOpenCategory('sunnah');
                }}
              />
              <PillarBar
                label={isUr ? 'نوافل' : 'Nawafil'}
                meta={isUr ? 'اختیاری اجر' : 'Optional · extra reward'}
                done={nawafil.done}
                total={nawafil.total}
                pct={nawafil.pct}
                tone="accent"
                onClick={() => {
                  setOpenCategory('nawafil');
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. THREE MAIN WORSHIP CATEGORIES
         ============================================================ */}
      <div className="space-y-3.5">
        {/* CATEGORY 1: FARAIZ & LAZMI */}
        <section className="noor-card overflow-hidden">
          <CategoryHeaderButton
            indexLabel={isUr ? 'پہلا درجہ · لازمی' : 'Category 1 · Obligatory'}
            title={isUr ? 'فرائض اور لازمی عبادات' : 'Faraiz & Lazmi'}
            subtitle={
              isUr
                ? 'پانچ فرض نمازیں، مشروط فرائض اور روزانہ شکرگزاری۔'
                : 'Five daily obligatory prayers, conditional duties & 360-joint gratitude.'
            }
            stat={`${faraiz.done}/${faraiz.total}`}
            statHint={faraiz.complete ? (isUr ? 'مکمل' : 'Done') : isUr ? 'فرض' : 'Farz'}
            icon="ri-compass-3-line"
            tone="primary"
            isOpen={openCategory === 'faraid'}
            isUr={isUr}
            onToggle={() => toggleCategory('faraid')}
          />

          {openCategory === 'faraid' && (
            <div className="animate-panel space-y-5 border-t border-border/70 px-4 pb-5 pt-4 sm:px-6">
              {/* 5 Obligatory Daily Prayers */}
              <div className="divide-y divide-border/60">
                {FARZ_SALAH_ITEMS.map((baseItem) => {
                  const item = getFarzSalahDisplayMeta(baseItem.id, summary.dateKey);
                  const done = Boolean(record.salah[item.id]);
                  const isJumuah = item.id === 'dhuhr' && summary.isFriday;
                  const shortTime = times[item.id] ? formatHHMMDisplay(times[item.id], lang) : '';
                  const guide = ACTIVITY_GUIDES[baseItem.id];
                  const infoOpen = openInfoId === `fard:${baseItem.id}`;

                  return (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onQuickToggleSalah(item.id)}
                          aria-pressed={done}
                          aria-label={
                            done ? `Unmark ${item.name.en}` : `Mark ${item.name.en} completed`
                          }
                          className={`mt-0.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border transition-all active:scale-95 ${
                            done
                              ? 'animate-count-bounce border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-surface text-primary hover:border-primary/50'
                          }`}
                        >
                          <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                            <p
                              className={
                                isUr
                                  ? 'font-urdu text-sm font-bold text-foreground'
                                  : 'font-display text-sm font-bold text-foreground'
                              }
                            >
                              {isJumuah
                                ? isUr
                                  ? 'نمازِ جمعہ'
                                  : 'Jumu‘ah (replaces Dhuhr)'
                                : isUr
                                  ? item.name.ur
                                  : `${item.name.en} Prayer`}
                            </p>
                            <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                              {item.rakahs} {isUr ? 'فرض' : 'Farz'}
                              {shortTime ? ` · ${shortTime}` : ''}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {isUr ? item.note.ur : item.note.en}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                            <button
                              type="button"
                              onClick={() => toggleInfo(`fard:${baseItem.id}`)}
                              aria-expanded={infoOpen}
                              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 font-semibold text-primary hover:underline"
                            >
                              <i
                                className={
                                  infoOpen ? 'ri-arrow-up-s-line' : 'ri-information-line'
                                }
                              />
                              {infoOpen
                                ? isUr
                                  ? 'رہنمائی بند کریں'
                                  : 'Hide details'
                                : isUr
                                  ? 'تفصیل اور طریقہ'
                                  : 'Learn how & why'}
                            </button>
                            <span className="text-[11px] text-muted-foreground">
                              {isUr ? 'فرض' : 'Obligatory'}
                              {item.virtue ? ` · ${item.virtue.source} ${item.virtue.reference}` : ''}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onQuickToggleSalah(item.id)}
                          aria-pressed={done}
                          className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-btn border px-3 text-xs font-semibold transition-all active:scale-95 ${
                            done
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-surface text-foreground hover:border-primary/45'
                          }`}
                        >
                          {done
                            ? isUr
                              ? 'ادا ہوگئی'
                              : 'Done'
                            : isUr
                              ? 'نشان لگائیں'
                              : 'Mark'}
                        </button>
                      </div>

                      {infoOpen && guide && <ActivityInfoPanel guide={guide} isUr={isUr} />}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/65 pt-3.5">
                <p className="text-xs text-muted-foreground">
                  {isUr
                    ? 'جماعت / انفرادی ریکارڈ اور نماز کے بعد اذکار کے لیے مکمل اسکرین کھولیں۔'
                    : 'Log congregation mode and view linked post-salah Azkar in full view.'}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('salah')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline"
                >
                  {isUr ? 'مکمل نماز اسکرین' : 'Open full Salah view'}
                  <i className="ri-arrow-right-s-line rtl:rotate-180" />
                </button>
              </div>

              {/* Dedicated Interactive Subsection: Daily Sadaqah: 360 Joints */}
              <div className="border-t border-border/75 pt-4">
                <button
                  type="button"
                  onClick={() => setSadaqahOpen((v) => !v)}
                  aria-expanded={sadaqahOpen}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 text-start"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <i className="ri-heart-3-line text-lg" />
                    </span>
                    <div className="min-w-0">
                      <h4
                        className={
                          isUr
                            ? 'font-urdu text-sm font-bold text-foreground'
                            : 'font-display text-sm font-bold text-foreground'
                        }
                      >
                        {isUr ? 'روزانہ صدقہ: ۳۶۰ جوڑ' : 'Daily Sadaqah: 360 Joints'}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {isUr
                          ? 'ذکر، بھلائی اور چاشت کے ذریعے روزانہ شکرگزاری'
                          : 'Daily gratitude expressed through dhikr, kindness & service'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-xs font-bold text-accent tabular-nums">
                      {summary.sadaqah.done}/{summary.sadaqah.total}
                    </span>
                    <i
                      className={`ri-arrow-${sadaqahOpen ? 'up' : 'down'}-s-line text-lg text-muted-foreground`}
                    />
                  </div>
                </button>

                {sadaqahOpen && (
                  <div className="animate-panel mt-3 space-y-3.5">
                    <p
                      className={
                        isUr
                          ? 'font-urdu text-xs leading-[1.9] text-muted-foreground'
                          : 'text-xs leading-relaxed text-muted-foreground'
                      }
                      dir={isUr ? 'rtl' : 'ltr'}
                    >
                      {isUr
                        ? 'حدیث کے مطابق انسان کے جسم میں ۳۶۰ جوڑ ہیں اور ہر صبح ان پر شکر کے طور پر صدقہ کرنا ہے۔ ہر ایک الگ عمل اکیلا تمام ۳۶۰ کو پورا نہیں کرتا، البتہ صحیح مسلم 720 کے مطابق چاشت کی ۲ رکعتیں تمام جوڑوں کی طرف سے کافی ہو جاتی ہیں۔ حوالہ: صحیح مسلم 1007a · صحیح البخاری 2989۔'
                        : 'Authentic Hadith describes a daily charity of gratitude linked to the 360 joints of the human body. No single small act below is claimed to independently fulfil all 360 — rather, each is a genuine Prophetic way to contribute, while two Rak‘ahs of Duha suffice for all joints (Sahih Muslim 720). References: Sahih Muslim 1007a · Sahih al-Bukhari 2989 · Sahih Muslim 1009.'}
                    </p>

                    {/* Duha 2 Rak'ah sufficiency row */}
                    {duhaItem && (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-accent/10 p-3.5">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-foreground">
                            {isUr ? duhaItem.title.ur : duhaItem.title.en}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {isUr
                              ? 'صحیح مسلم 720 · تمام ۳۶۰ جوڑوں کے لیے کافی (نوافلِ چاشت سے منسلک)'
                              : 'Sahih Muslim 720 · Suffices for all joints (synced with Duha prayer)'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleSadaqah('sd_duha')}
                          aria-pressed={summary.sadaqah.duhaDone}
                          className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-btn border px-3 text-xs font-semibold ${
                            summary.sadaqah.duhaDone
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-foreground hover:border-primary/45'
                          }`}
                        >
                          {summary.sadaqah.duhaDone
                            ? isUr
                              ? 'ادا ہوگئی'
                              : 'Logged'
                            : isUr
                              ? 'چاشت درج کریں'
                              : 'Log Duha'}
                        </button>
                      </div>
                    )}

                    {/* Toggleable 360-Joint ways */}
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {sadaqahOtherItems.map((sd) => {
                        const checked = record.sadaqahIds.includes(sd.id);
                        return (
                          <button
                            key={sd.id}
                            type="button"
                            onClick={() => onToggleSadaqah(sd.id)}
                            aria-pressed={checked}
                            className={`flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-card border px-3 py-2 text-start transition-colors ${
                              checked
                                ? 'border-primary/45 bg-primary/8'
                                : 'border-border/75 bg-surface/65 hover:border-primary/35'
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                                checked
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-card text-accent'
                              }`}
                            >
                              <i className={`${checked ? 'ri-check-line' : sd.icon} text-sm`} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold text-foreground">
                                {isUr ? sd.title.ur : sd.title.en}
                              </p>
                              <p className="truncate text-[10px] text-muted-foreground">
                                {sd.reference}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onNavigate('sadaqah')}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        {isUr ? 'مکمل ۳۶۰° صدقہ صفحہ' : 'Open full 360° Sadaqah view'}
                        <i className="ri-arrow-right-s-line rtl:rotate-180" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* CATEGORY 2: SUNNAH */}
        <section className="noor-card overflow-hidden">
          <CategoryHeaderButton
            indexLabel={isUr ? 'دوسرا درجہ · سنن' : 'Category 2 · Recommended'}
            title={isUr ? 'سنتیں اور نبوی معمولات' : 'Sunnah'}
            subtitle={
              isUr
                ? '۱۲ سننِ مؤکدہ اور نبی کریم ﷺ کے روزمرہ مسنون اعمال۔'
                : '12 regular Sunnah Mu’akkadah rak‘ahs & daily Prophetic practices.'
            }
            stat={`${summary.rawatibRakahsDone}/12`}
            statHint={isUr ? 'رکعت رواتب' : 'Sunnah Rak‘ahs'}
            icon="ri-sun-line"
            tone="secondary"
            isOpen={openCategory === 'sunnah'}
            isUr={isUr}
            onToggle={() => toggleCategory('sunnah')}
          />

          {openCategory === 'sunnah' && (
            <div className="animate-panel space-y-6 border-t border-border/70 px-4 pb-5 pt-4 sm:px-6">
              {/* A. Sunnah Muakkadah — Visual 12 Rak'ahs Breakdown */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4
                      className={
                        isUr
                          ? 'font-urdu text-sm font-bold text-foreground'
                          : 'font-display text-sm font-bold text-foreground'
                      }
                    >
                      {isUr ? 'الف۔ سننِ مؤکدہ (۱۲ رکعت رواتب)' : 'A. Sunnah Muakkadah (12 Regular Rak‘ahs)'}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      Sahih Muslim 728a · Sahih Muslim 725a
                    </p>
                  </div>
                  <span className="text-xs font-bold text-primary tabular-nums">
                    {summary.rawatibRakahsDone} / 12 {isUr ? 'رکعت' : 'Rak‘ahs'}
                  </span>
                </div>

                {/* Visual 5-slot breakdown */}
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {RAWATIB_BREAKDOWN_SLOTS.map((slot) => {
                    const done = Boolean(record.sunnah[slot.id]);
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => onToggleSunnah(slot.id, slot.rakahs)}
                        aria-pressed={done}
                        className={`flex min-h-[72px] min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-card border px-1 py-2 text-center transition-all active:scale-95 ${
                          done
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-surface text-foreground hover:border-primary/45'
                        }`}
                      >
                        <span className="font-display text-base font-bold leading-none tabular-nums">
                          {slot.rakahs}
                        </span>
                        <span className="text-[10px] font-semibold">
                          {isUr ? slot.posUr : slot.posEn}
                        </span>
                        <span className="max-w-full truncate text-[10px] opacity-85">
                          {isUr ? slot.shortUr : slot.shortEn}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Expandable details per slot */}
                <div className="divide-y divide-border/55">
                  {rawatibItems.map((item) => {
                    const done = Boolean(record.sunnah[item.id]);
                    const infoOpen = openInfoId === `sun:${item.id}`;
                    const guide = ACTIVITY_GUIDES[item.id];
                    return (
                      <div key={item.id} className="py-2">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleInfo(`sun:${item.id}`)}
                            aria-expanded={infoOpen}
                            className="flex min-h-[38px] min-w-0 flex-1 cursor-pointer items-center gap-2 text-start text-xs"
                          >
                            <i
                              className={
                                done
                                  ? 'ri-checkbox-circle-fill shrink-0 text-primary'
                                  : 'ri-checkbox-blank-circle-line shrink-0 text-muted-foreground'
                              }
                            />
                            <span className="truncate font-semibold text-foreground">
                              {isUr ? item.name.ur : item.name.en}
                            </span>
                            <span className="hidden text-[11px] text-muted-foreground sm:inline">
                              · {isUr ? 'تفصیل' : 'Guide'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSunnah(item.id, Number(item.rakahs) || 2)}
                            aria-pressed={done}
                            className="min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap px-2.5 text-xs font-semibold text-primary hover:underline"
                          >
                            {done ? (isUr ? 'مکمل' : 'Done') : isUr ? 'درج' : 'Mark'}
                          </button>
                        </div>
                        {infoOpen && guide && <ActivityInfoPanel guide={guide} isUr={isUr} />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* B. Dedicated Witr Card */}
              <div className="border-t border-border/70 pt-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h4
                      className={
                        isUr
                          ? 'font-urdu text-sm font-bold text-foreground'
                          : 'font-display text-sm font-bold text-foreground'
                      }
                    >
                      {isUr ? 'ب۔ نمازِ وتر' : 'B. Witr Prayer'}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {isUr
                        ? 'احناف کے نزدیک واجب، جبکہ شافعی، مالکی اور حنبلی مذاہب میں سنتِ مؤکدہ ہے۔ عشاء کے بعد یا تہجد کے وقت ادا کی جا سکتی ہے۔'
                        : 'Strongly emphasized (Wajib) in the Hanafi school, and Sunnah Mu’akkadah in the Shafi‘i, Maliki, and Hanbali schools. Pray after Isha or later during Tahajjud time.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSunnah('nafl_witr', witrRakahs)}
                    aria-pressed={witrDone}
                    className={`min-h-[44px] shrink-0 whitespace-nowrap !px-4 !text-xs ${
                      witrDone ? 'noor-btn-primary' : 'noor-btn-ghost'
                    }`}
                  >
                    {witrDone
                      ? isUr
                        ? `مکمل (${witrRakahs})`
                        : `Done (${witrRakahs})`
                      : isUr
                        ? 'وتر درج کریں'
                        : 'Log Witr'}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-medium text-muted-foreground">
                      {isUr ? 'رکعات:' : 'Rak‘ahs:'}
                    </span>
                    {WITR_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onChangeSunnahRakahs('nafl_witr', opt)}
                        aria-pressed={witrRakahs === opt}
                        className={`min-h-[40px] min-w-[40px] cursor-pointer rounded-btn border text-xs font-bold tabular-nums transition-colors ${
                          witrRakahs === opt
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-surface text-foreground hover:border-primary/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-btn border border-border bg-surface p-0.5">
                    {(
                      [
                        { id: 'after_isha', en: 'After Isha', ur: 'عشاء کے بعد' },
                        { id: 'after_tahajjud', en: 'After Tahajjud', ur: 'تہجد کے بعد' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSetWitrTiming(t.id)}
                        className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                          witrTiming === t.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {isUr ? t.ur : t.en}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleInfo('sun:nafl_witr')}
                  aria-expanded={openInfoId === 'sun:nafl_witr'}
                  className="mt-2 inline-flex min-h-[34px] cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <i
                    className={
                      openInfoId === 'sun:nafl_witr' ? 'ri-arrow-up-s-line' : 'ri-information-line'
                    }
                  />
                  {openInfoId === 'sun:nafl_witr'
                    ? isUr
                      ? 'رہنمائی بند کریں'
                      : 'Hide details'
                    : isUr
                      ? 'وتر کی رہنمائی اور حوالہ'
                      : 'Learn more about Witr'}
                </button>
                {openInfoId === 'sun:nafl_witr' && ACTIVITY_GUIDES.nafl_witr && (
                  <ActivityInfoPanel guide={ACTIVITY_GUIDES.nafl_witr} isUr={isUr} />
                )}
              </div>

              {/* C. Tahajjud */}
              <div className="border-t border-border/70 pt-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h4
                      className={
                        isUr
                          ? 'font-urdu text-sm font-bold text-foreground'
                          : 'font-display text-sm font-bold text-foreground'
                      }
                    >
                      {isUr ? 'ج۔ نمازِ تہجد (اختیاری)' : 'C. Tahajjud (Optional Night Prayer)'}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {isUr
                        ? 'رات کے آخری تہائی حصے میں دو دو رکعت کر کے ادا کی جاتی ہے۔ نوافل حصے سے مشترکہ ٹریکنگ (دوہرا شمار نہیں)۔'
                        : 'Most virtuous in the last third of the night, prayed in pairs of 2 Rak‘ahs (Bukhari 990). Shared with Nawafil so it is never counted twice.'}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSunnah('nafl_tahajjud', tahajjudRakahs)}
                      aria-pressed={tahajjudDone}
                      className={`min-h-[44px] whitespace-nowrap !px-3.5 !text-xs ${
                        tahajjudDone ? 'noor-btn-primary' : 'noor-btn-ghost'
                      }`}
                    >
                      {tahajjudDone
                        ? isUr
                          ? `مکمل (${tahajjudRakahs})`
                          : `Done (${tahajjudRakahs})`
                        : isUr
                          ? 'درج کریں'
                          : 'Log'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('tahajjud')}
                      aria-label={isUr ? 'تہجد اسکرین کھولیں' : 'Open Tahajjud screen'}
                      className="noor-btn-ghost min-h-[44px] min-w-[44px] !px-2.5"
                    >
                      <i className="ri-arrow-right-up-line" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleInfo('sun:nafl_tahajjud')}
                  aria-expanded={openInfoId === 'sun:nafl_tahajjud'}
                  className="mt-2 inline-flex min-h-[34px] cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <i
                    className={
                      openInfoId === 'sun:nafl_tahajjud'
                        ? 'ri-arrow-up-s-line'
                        : 'ri-information-line'
                    }
                  />
                  {openInfoId === 'sun:nafl_tahajjud'
                    ? isUr
                      ? 'رہنمائی بند کریں'
                      : 'Hide details'
                    : isUr
                      ? 'وقت، طریقہ اور فضیلت'
                      : 'Time, how-to & benefits'}
                </button>
                {openInfoId === 'sun:nafl_tahajjud' && ACTIVITY_GUIDES.nafl_tahajjud && (
                  <ActivityInfoPanel guide={ACTIVITY_GUIDES.nafl_tahajjud} isUr={isUr} />
                )}
              </div>

              {/* D. Other Daily Sunnahs organized by routine */}
              <div className="space-y-3 border-t border-border/70 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4
                    className={
                      isUr
                        ? 'font-urdu text-sm font-bold text-foreground'
                        : 'font-display text-sm font-bold text-foreground'
                    }
                  >
                    {isUr ? 'د۔ دیگر روزمرہ سنتیں (معمول کے مطابق)' : 'D. Other Daily Sunnahs (By Routine)'}
                  </h4>
                  <Link
                    to="/library/duas"
                    className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    {isUr ? 'مکمل مسنون دعائیں' : 'Masnoon Duas library'}
                    <i className="ri-arrow-right-up-line" />
                  </Link>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {SUNNAH_ROUTINE_GROUPS.map((grp) => {
                    const azkarItems = grp.azkarIds
                      .map((id) => AZKAR_ITEMS.find((a) => a.id === id))
                      .filter((x): x is NonNullable<typeof x> => Boolean(x));
                    const deedItems = (grp.deedIds ?? [])
                      .map((id) => DEFAULT_GOOD_DEEDS.find((d) => d.id === id))
                      .filter((x): x is NonNullable<typeof x> => Boolean(x));
                    const totalInGroup = azkarItems.length + deedItems.length;
                    const doneInGroup =
                      azkarItems.filter((a) => isAzkarItemDone(record, a.id, a.targetCount)).length +
                      deedItems.filter((d) => record.goodDeedIds.includes(d.id)).length;
                    const isExpanded = openRoutineId === grp.id;

                    return (
                      <div
                        key={grp.id}
                        className={`rounded-card border transition-colors ${
                          isExpanded
                            ? 'border-primary/40 bg-surface sm:col-span-2'
                            : 'border-border/80 bg-surface/60 hover:border-primary/35'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenRoutineId(isExpanded ? null : grp.id)}
                          aria-expanded={isExpanded}
                          className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-2.5 p-3 text-start"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                              <i className={`${grp.icon} text-base`} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-foreground">
                                {isUr ? grp.title.ur : grp.title.en}
                              </p>
                              <p className="truncate text-[11px] text-muted-foreground">
                                {isUr ? grp.subtitle.ur : grp.subtitle.en}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="text-[11px] font-bold text-primary tabular-nums">
                              {doneInGroup}/{totalInGroup}
                            </span>
                            <i
                              className={`ri-arrow-${isExpanded ? 'up' : 'down'}-s-line text-muted-foreground`}
                            />
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="animate-panel divide-y divide-border/55 border-t border-border/60 px-3 pb-2 pt-1">
                            {azkarItems.map((az) => {
                              const done = isAzkarItemDone(record, az.id, az.targetCount);
                              return (
                                <button
                                  key={az.id}
                                  type="button"
                                  onClick={() => onToggleAzkarComplete(az.id)}
                                  aria-pressed={done}
                                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2.5 py-2 text-start"
                                >
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-semibold text-foreground">
                                      {isUr ? az.title.ur : az.title.en}
                                    </p>
                                    <p className="truncate text-[11px] text-muted-foreground">
                                      {az.source} · {az.reference}
                                    </p>
                                  </div>
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                      done
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-card text-muted-foreground'
                                    }`}
                                  >
                                    <i className={done ? 'ri-check-line' : 'ri-add-line'} />
                                  </span>
                                </button>
                              );
                            })}
                            {grp.id === 'sr_cleanliness' &&
                              CLEANLINESS_SUNNAH_TIPS.map((tip) => (
                                <div key={tip.id} className="space-y-0.5 py-2.5">
                                  <p className="text-xs font-semibold text-foreground">
                                    {isUr ? tip.title.ur : tip.title.en}
                                  </p>
                                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                                    {isUr ? tip.detail.ur : tip.detail.en}
                                  </p>
                                  <p className="text-[10px] font-medium text-primary">
                                    {tip.reference}
                                  </p>
                                </div>
                              ))}
                            {deedItems.map((deed) => {
                              const done = record.goodDeedIds.includes(deed.id);
                              return (
                                <button
                                  key={deed.id}
                                  type="button"
                                  onClick={() => onToggleGoodDeed(deed.id)}
                                  aria-pressed={done}
                                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2.5 py-2 text-start"
                                >
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-semibold text-foreground">
                                      {isUr ? deed.title.ur : deed.title.en}
                                    </p>
                                    <p className="truncate text-[11px] text-muted-foreground">
                                      {isUr ? deed.description.ur : deed.description.en}
                                    </p>
                                  </div>
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                      done
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-card text-muted-foreground'
                                    }`}
                                  >
                                    <i className={done ? 'ri-check-line' : 'ri-add-line'} />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* CATEGORY 3: NAWAFIL */}
        <section className="noor-card overflow-hidden">
          <CategoryHeaderButton
            indexLabel={isUr ? 'تیسرا درجہ · اختیاری' : 'Category 3 · Optional'}
            title={isUr ? 'اضافی عبادات اور نوافل' : 'Extra Ibadat & Nawafil'}
            subtitle={
              isUr
                ? 'تہجد، اشراق، چاشت، اوابین، اذکار اور دیگر نفلی نیکیاں۔'
                : 'Tahajjud, Ishraq, Duha, Awwabin, voluntary fasts & extra good deeds.'
            }
            stat={`${nawafil.done}/${nawafil.total}`}
            statHint={isUr ? 'اختیاری' : 'Optional'}
            icon="ri-sparkling-2-line"
            tone="accent"
            isOpen={openCategory === 'nawafil'}
            isUr={isUr}
            onToggle={() => toggleCategory('nawafil')}
          />

          {openCategory === 'nawafil' && (
            <div className="animate-panel space-y-5 border-t border-border/70 px-4 pb-5 pt-4 sm:px-6">
              {/* Voluntary Prayers Grid */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {nawafilPrayerItems.map((item) => {
                  const done = Boolean(record.sunnah[item.id]);
                  const selectedRakahs =
                    record.sunnahRakahs[item.id] ?? item.defaultRakahs ?? 2;
                  const infoOpen = openInfoId === `naf:${item.id}`;
                  const guide = ACTIVITY_GUIDES[item.id];
                  const isSharedTahajjud = item.id === 'nafl_tahajjud';
                  const isSharedDuha = item.id === 'nafl_duha';

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col justify-between gap-2.5 rounded-card border p-3.5 transition-colors ${
                        done
                          ? 'border-primary/45 bg-primary/6'
                          : 'border-border/80 bg-surface/65 hover:border-accent/45'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                done
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-accent/15 text-accent'
                              }`}
                            >
                              <i className={`${done ? 'ri-check-line' : item.icon} text-base`} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-foreground">
                                {isUr ? item.name.ur : item.name.en}
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                {item.classification === 'sunnah'
                                  ? isUr
                                    ? 'مسنون'
                                    : 'Recommended Sunnah'
                                  : isUr
                                    ? 'نفل · اختیاری'
                                    : 'Optional Nafl'}
                                {isSharedTahajjud
                                  ? isUr
                                    ? ' · سنن سے منسلک'
                                    : ' · synced w/ Sunnah'
                                  : isSharedDuha
                                    ? isUr
                                      ? ' · ۳۶۰ جوڑوں سے منسلک'
                                      : ' · synced w/ 360 Joints'
                                    : ''}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleSunnah(item.id, selectedRakahs)}
                            aria-pressed={done}
                            className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-btn border px-3 text-xs font-semibold ${
                              done
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-card text-foreground hover:border-primary/45'
                            }`}
                          >
                            {done ? (isUr ? 'مکمل' : 'Done') : isUr ? 'درج' : 'Log'}
                          </button>
                        </div>

                        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                          {isUr ? item.timing.ur : item.timing.en}
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleInfo(`naf:${item.id}`)}
                          aria-expanded={infoOpen}
                          className="mt-1 inline-flex min-h-[30px] cursor-pointer items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                        >
                          <i
                            className={
                              infoOpen ? 'ri-arrow-up-s-line' : 'ri-information-line'
                            }
                          />
                          {infoOpen
                            ? isUr
                              ? 'چھپائیں'
                              : 'Hide details'
                            : isUr
                              ? 'تفصیل و حوالہ'
                              : 'Details & reference'}
                        </button>
                        {infoOpen && guide && <ActivityInfoPanel guide={guide} isUr={isUr} />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Voluntary Fasting + Extra Knowledge/Service */}
              <div className="space-y-2.5 border-t border-border/65 pt-4">
                <h4 className="text-xs font-bold text-foreground">
                  {isUr
                    ? 'نفلی روزے اور اضافی خیر کے اعمال'
                    : 'Voluntary Fasting & Ongoing Good'}
                </h4>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {[...fastingItems, ...extraSpecialItems].map((sp) => {
                    const done = record.specialWorshipIds.includes(sp.id);
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => onToggleSpecial(sp.id)}
                        aria-pressed={done}
                        className={`flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-card border px-3 py-2 text-start transition-colors ${
                          done
                            ? 'border-primary/45 bg-primary/8'
                            : 'border-border/75 bg-surface/65 hover:border-accent/45'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            done
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-card text-accent'
                          }`}
                        >
                          <i className={`${done ? 'ri-check-line' : sp.icon} text-sm`} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {isUr ? sp.title.ur : sp.title.en}
                          </p>
                          <p className="truncate text-[10px] text-muted-foreground">
                            {sp.reference}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* ============================================================
          D. ADDITIONAL ISLAMIC DAILY LIFE SECTIONS
         ============================================================ */}
      <section className="space-y-3 pt-1">
        <div className="px-0.5">
          <h3
            className={
              isUr
                ? 'font-urdu text-base font-bold text-foreground'
                : 'font-display text-base font-bold text-foreground'
            }
          >
            {isUr ? 'روزمرہ اسلامی زندگی کے دیگر شعبے' : 'Daily Islamic Life'}
          </h3>
          <p className="text-xs text-muted-foreground">
            {isUr
              ? 'قرآن، اذکار، مسنون دعائیں، اخلاق، علم اور رپورٹس — ہر چیز محفوظ اور منظم۔'
              : 'Every existing tool and practice preserved in clear, focused spaces.'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {goals.trackQuran && (
            <SectionCard
              icon="ri-book-open-line"
              title={isUr ? 'قرآن و تلاوت' : 'Quran & Tilawat'}
              sub={
                isUr
                  ? `${summary.quran.pages}/${summary.quran.pagesGoal} صفحات · لفظ بہ لفظ مشق`
                  : `${summary.quran.pages}/${summary.quran.pagesGoal} pages · Word-by-word`
              }
              stat={`${summary.quran.done}/${summary.quran.total}`}
              pct={summary.quran.pct}
              isUr={isUr}
              onClick={() => onNavigate('quran')}
            />
          )}

          {goals.trackAzkar && (
            <SectionCard
              icon="ri-sun-foggy-line"
              title={isUr ? 'صبح و شام کے اذکار' : 'Morning & Evening Adhkar'}
              sub={
                isUr
                  ? 'صبح، شام، نماز کے بعد اور سونے سے پہلے'
                  : 'Morning, Evening, After-Salah & Bedtime'
              }
              stat={`${summary.azkar.done}/${summary.azkar.total}`}
              pct={summary.azkar.pct}
              isUr={isUr}
              onClick={() => onNavigate('azkar', 'morning')}
            />
          )}

          <SectionCard
            icon="ri-chat-heart-line"
            title={isUr ? 'روزمرہ مسنون دعائیں' : 'Daily Masnoon Duas'}
            sub={
              isUr
                ? 'سفر، کھانا، گھر، مسجد اور زندگی کی دعائیں'
                : 'Verified duas for meals, home, travel & more'
            }
            stat={isUr ? 'کھولیں' : 'Open'}
            isUr={isUr}
            onClick={() => onNavigate('azkar', 'daily_duas')}
          />

          <SectionCard
            icon="ri-fingerprint-line"
            title={isUr ? 'ذکر اور تسبیح' : 'Dhikr & Tasbeeh'}
            sub={
              isUr
                ? 'روزمرہ تسبیحات اور شمار کنندہ'
                : 'Daily tasbihat & focused remembrance'
            }
            stat={`${summary.azkarByCategory.tasbihat.done}/${summary.azkarByCategory.tasbihat.total}`}
            pct={summary.azkarByCategory.tasbihat.pct}
            isUr={isUr}
            onClick={() => onNavigate('azkar', 'tasbihat')}
          />

          {goals.trackDeeds && (
            <SectionCard
              icon="ri-parent-line"
              title={isUr ? 'اخلاق اور خاندانی حقوق' : 'Akhlaq & Family Rights'}
              sub={
                isUr
                  ? 'والدین، رشتہ دار، ہمسائے اور ذاتی نیکیاں'
                  : 'Parents, family ties, neighbors & kindness'
              }
              stat={`${summary.deeds.done}/${summary.deeds.total}`}
              pct={summary.deeds.pct}
              isUr={isUr}
              onClick={() => onNavigate('deeds')}
            />
          )}

          {goals.trackSadaqah && (
            <SectionCard
              icon="ri-hand-heart-line"
              title={isUr ? 'صدقہ و خدمتِ خلق' : 'Sadaqah & Helping Others'}
              sub={
                isUr
                  ? '۳۶۰ جوڑ، چاشت اور روزمرہ خیر کے کام'
                  : '360 Joints, Duha & everyday service'
              }
              stat={`${summary.sadaqah.done}/${summary.sadaqah.total}`}
              pct={summary.sadaqah.pct}
              accent
              isUr={isUr}
              onClick={() => onNavigate('sadaqah')}
            />
          )}

          {goals.trackSpecial && (
            <SectionCard
              icon="ri-graduation-cap-line"
              title={isUr ? 'دینی علم و جمعہ اعمال' : 'Islamic Knowledge & Jumu‘ah'}
              sub={
                isUr
                  ? 'سورۃ الکہف، نفلی روزے اور مطالعہ'
                  : 'Surah Al-Kahf, Sunnah fasts & study'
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
                ? 'ہفتہ وار اور ماہانہ حقیقی پیش رفت'
                : 'Weekly & monthly real progress history'
            }
            stat={isUr ? 'دیکھیں' : 'View'}
            isUr={isUr}
            onClick={() => onNavigate('performance')}
          />

          <Link
            to="/tools/tasbeeh"
            className="group flex min-h-[108px] min-w-0 flex-col justify-between gap-2 rounded-panel border border-border bg-card p-4 text-start shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <i className="ri-contrast-drop-2-line text-lg" />
              </span>
              <span className="text-xs font-semibold text-primary">
                {isUr ? 'کاؤنٹر' : 'Counter'}
              </span>
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5">
                <h4
                  className={
                    isUr
                      ? 'font-urdu truncate text-sm font-bold text-foreground'
                      : 'truncate font-display text-sm font-bold text-foreground'
                  }
                >
                  {isUr ? 'مسنون تسبیح کاؤنٹر' : 'Tasbeeh Counter'}
                </h4>
                <i className="ri-arrow-right-up-line shrink-0 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {isUr ? 'مستند تسبیحات اور سید الاستغفار' : '12 Masnoon Tasbeehat & Sayyid al-Istighfar'}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {summary.hasRecord && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onResetToday}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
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

function PillarBar({
  label,
  meta,
  done,
  total,
  pct,
  tone,
  onClick,
}: {
  label: string;
  meta: string;
  done: number;
  total: number;
  pct: number;
  tone: 'primary' | 'secondary' | 'accent';
  onClick: () => void;
}) {
  const fillClass =
    tone === 'accent'
      ? 'bg-accent'
      : tone === 'secondary'
        ? 'bg-secondary'
        : 'bg-primary';
  const textClass =
    tone === 'accent'
      ? 'text-accent'
      : tone === 'secondary'
        ? 'text-foreground'
        : 'text-primary';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group block w-full cursor-pointer text-start"
    >
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="min-w-0 truncate">
          <span className="font-bold text-foreground group-hover:text-primary">{label}</span>
          <span className="text-muted-foreground"> · {meta}</span>
        </span>
        <span className={`shrink-0 font-bold tabular-nums ${textClass}`}>
          {done}/{total} · {pct}%
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </button>
  );
}

function CategoryHeaderButton({
  indexLabel,
  title,
  subtitle,
  stat,
  statHint,
  icon,
  tone,
  isOpen,
  isUr,
  onToggle,
}: {
  indexLabel: string;
  title: string;
  subtitle: string;
  stat: string;
  statHint: string;
  icon: string;
  tone: 'primary' | 'secondary' | 'accent';
  isOpen: boolean;
  isUr: boolean;
  onToggle: () => void;
}) {
  const iconTone =
    tone === 'accent'
      ? 'bg-accent/15 text-accent'
      : tone === 'secondary'
        ? 'bg-secondary/18 text-foreground'
        : 'bg-primary/12 text-primary';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex min-h-[82px] w-full cursor-pointer items-center justify-between gap-3 p-4 text-start transition-colors hover:bg-surface/65 sm:p-5"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconTone}`}>
          <i className={`${icon} text-xl`} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-muted-foreground">{indexLabel}</p>
          <h3
            className={
              isUr
                ? 'font-urdu truncate text-base font-bold text-foreground sm:text-lg'
                : 'truncate font-display text-base font-bold text-foreground sm:text-lg'
            }
          >
            {title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <div className="text-end">
          <p className="font-display text-base font-bold leading-none text-foreground tabular-nums">
            {stat}
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-muted-foreground">{statHint}</p>
        </div>
        <i
          className={`ri-arrow-${isOpen ? 'up' : 'down'}-s-line text-xl text-muted-foreground transition-transform`}
        />
      </div>
    </button>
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
      className="group flex min-h-[108px] min-w-0 cursor-pointer flex-col justify-between gap-2 rounded-panel border border-border bg-card p-4 text-start shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface active:scale-[0.99]"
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
        <span className="font-display text-xs font-bold text-primary tabular-nums">{stat}</span>
      </div>

      <div className="min-w-0">
        <div className="flex items-center justify-between gap-1.5">
          <h4
            className={
              isUr
                ? 'font-urdu truncate text-sm font-bold text-foreground'
                : 'truncate font-display text-sm font-bold text-foreground'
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
              className={`h-full rounded-full transition-all duration-300 ${
                accent ? 'bg-accent' : 'bg-primary'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        )}
      </div>
    </button>
  );
}
