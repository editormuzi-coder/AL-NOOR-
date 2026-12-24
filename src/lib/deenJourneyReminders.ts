import type { AzkarCategoryId, FarzSalahId } from '@/src/lib/deenJourneyData';
import { getWallClockParts, type PrayerTimesMap } from '@/src/lib/prayerMath';
import { isValidHHMM } from '@/src/lib/prayerAlarms';
import {
  computeDaySummary,
  getDayRecord,
  isFridayDateKey,
  toLocalDateKey,
  type DeenJourneyState,
} from '@/src/lib/deenJourneyStore';

export type DeenJourneyTargetView =
  | 'dashboard'
  | 'salah'
  | 'sunnah'
  | 'tahajjud'
  | 'azkar'
  | 'quran'
  | 'sadaqah'
  | 'deeds'
  | 'special'
  | 'performance';

export interface SmartReminderItem {
  id: string;
  targetView: DeenJourneyTargetView;
  targetAzkarCat?: AzkarCategoryId;
  icon: string;
  priority: number; // higher shown first
  titleEn: string;
  titleUr: string;
  subEn: string;
  subUr: string;
}

export interface RoutineWindowStatus {
  id: string;
  labelEn: string;
  labelUr: string;
  status: 'completed' | 'pending' | 'encouraged';
  targetView: DeenJourneyTargetView;
  targetAzkarCat?: AzkarCategoryId;
  icon: string;
  classification: 'fard' | 'sunnah' | 'nafl';
}

export type DayPeriodId = 'morning' | 'afternoon' | 'evening' | 'night';

export interface DailyRoutineSection {
  id: DayPeriodId;
  labelEn: string;
  labelUr: string;
  hintEn: string;
  hintUr: string;
  icon: string;
  isCurrent: boolean;
  items: RoutineWindowStatus[];
}

function hhmmToMinutes(hhmm: string | undefined): number | null {
  if (!isValidHHMM(hhmm)) return null;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function getSmartPendingReminders(
  state: DeenJourneyState,
  times: PrayerTimesMap,
  now: Date = new Date()
): SmartReminderItem[] {
  if (!state.reminders.enabled) return [];

  const todayKey = toLocalDateKey(now);
  const summary = computeDaySummary(state, todayKey);
  const rec = getDayRecord(state, todayKey);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isFriday = isFridayDateKey(todayKey);

  const fajrMin = hhmmToMinutes(times.fajr) ?? 5 * 60;
  const dhuhrMin = hhmmToMinutes(times.dhuhr) ?? 12 * 60 + 30;
  const asrMin = hhmmToMinutes(times.asr) ?? 15 * 60 + 45;
  const maghribMin = hhmmToMinutes(times.maghrib) ?? 18 * 60 + 15;
  const ishaMin = hhmmToMinutes(times.isha) ?? 19 * 60 + 45;

  const list: SmartReminderItem[] = [];

  // 1. Approaching Farz Salah (within 40 min) if not marked complete
  if (state.reminders.salahApproaching) {
    const salahWindows: Array<{
      id: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
      min: number;
      en: string;
      ur: string;
    }> = [
      { id: 'fajr', min: fajrMin, en: 'Fajr', ur: 'فجر' },
      {
        id: 'dhuhr',
        min: dhuhrMin,
        en: isFriday ? 'Jumu‘ah' : 'Dhuhr',
        ur: isFriday ? 'جمعہ' : 'ظہر',
      },
      { id: 'asr', min: asrMin, en: 'Asr', ur: 'عصر' },
      { id: 'maghrib', min: maghribMin, en: 'Maghrib', ur: 'مغرب' },
      { id: 'isha', min: ishaMin, en: 'Isha', ur: 'عشاء' },
    ];
    for (const p of salahWindows) {
      const diff = p.min - nowMin;
      if (diff >= -5 && diff <= 40 && !rec.salah[p.id]) {
        list.push({
          id: `rem-salah-${p.id}`,
          targetView: 'salah',
          icon: 'ri-time-line',
          priority: 100,
          titleEn: diff <= 0 ? `${p.en} Salah time has begun` : `${p.en} Salah is approaching`,
          titleUr: diff <= 0 ? `نمازِ ${p.ur} کا وقت ہوگیا ہے` : `نمازِ ${p.ur} قریب ہے`,
          subEn: diff <= 0 ? 'Tap to log once prayed' : `In ${diff} min · Tap to view`,
          subUr: diff <= 0 ? 'ادا کرنے کے بعد درج کریں' : `${diff} منٹ باقی · دیکھیں`,
        });
        break;
      }
    }
  }

  // 2. Morning Azkar pending (after Fajr until Dhuhr)
  if (
    state.reminders.morningAzkar &&
    state.goals.trackAzkar &&
    nowMin >= fajrMin &&
    nowMin < dhuhrMin &&
    !summary.azkarByCategory.morning.complete
  ) {
    list.push({
      id: 'rem-azkar-morning',
      targetView: 'azkar',
      targetAzkarCat: 'morning',
      icon: 'ri-sun-foggy-line',
      priority: 80,
      titleEn: 'Enrich your morning with Azkar',
      titleUr: 'صبح کے اذکار سے دن کو بابرکت بنائیں',
      subEn: `${summary.azkarByCategory.morning.done}/${summary.azkarByCategory.morning.total} completed today`,
      subUr: `آج ${summary.azkarByCategory.morning.done}/${summary.azkarByCategory.morning.total} مکمل`,
    });
  }

  // 3. Evening Azkar pending (from Asr until Isha + 90m)
  if (
    state.reminders.eveningAzkar &&
    state.goals.trackAzkar &&
    nowMin >= asrMin &&
    nowMin < ishaMin + 90 &&
    !summary.azkarByCategory.evening.complete
  ) {
    list.push({
      id: 'rem-azkar-evening',
      targetView: 'azkar',
      targetAzkarCat: 'evening',
      icon: 'ri-haze-2-line',
      priority: 78,
      titleEn: 'Evening Azkar for protection & peace',
      titleUr: 'شام کے اذکار — سکون اور حفاظت کا ذریعہ',
      subEn: `${summary.azkarByCategory.evening.done}/${summary.azkarByCategory.evening.total} completed today`,
      subUr: `آج ${summary.azkarByCategory.evening.done}/${summary.azkarByCategory.evening.total} مکمل`,
    });
  }

  // 4. Before sleeping Azkar (after Isha)
  if (
    state.reminders.beforeSleep &&
    state.goals.trackAzkar &&
    nowMin >= ishaMin &&
    !summary.azkarByCategory.before_sleep.complete
  ) {
    list.push({
      id: 'rem-azkar-sleep',
      targetView: 'azkar',
      targetAzkarCat: 'before_sleep',
      icon: 'ri-moon-line',
      priority: 72,
      titleEn: 'End your night with bedtime Azkar',
      titleUr: 'رات سونے سے پہلے کے اذکار پڑھیں',
      subEn: `${summary.azkarByCategory.before_sleep.done}/${summary.azkarByCategory.before_sleep.total} completed`,
      subUr: `${summary.azkarByCategory.before_sleep.done}/${summary.azkarByCategory.before_sleep.total} مکمل`,
    });
  }

  // 5. Daily Quran reading pending
  if (
    state.reminders.quranDaily &&
    state.goals.trackQuran &&
    nowMin >= fajrMin + 30 &&
    summary.quran.pages === 0 &&
    !rec.quran.recitation
  ) {
    list.push({
      id: 'rem-quran-daily',
      targetView: 'quran',
      icon: 'ri-book-open-line',
      priority: 65,
      titleEn: 'Strengthen your connection with the Quran',
      titleUr: 'آج قرآن مجید کی چند آیات کی تلاوت کریں',
      subEn: `Personal goal: ${state.goals.quranPagesGoal} pages · Even a few Ayahs count`,
      subUr: `ہدف: ${state.goals.quranPagesGoal} صفحات · چند آیات سے آغاز کریں`,
    });
  }

  // 6. Friday reminder for Surah Al-Kahf
  if (isFriday && !rec.specialWorshipIds.includes('sp_kahf')) {
    list.push({
      id: 'rem-friday-kahf',
      targetView: 'special',
      icon: 'ri-sparkling-2-line',
      priority: 74,
      titleEn: 'Friday Sunnah: Surah Al-Kahf',
      titleUr: 'جمعہ کی سنت: سورۃ الکہف',
      subEn: 'A beautiful weekly practice for Jumu‘ah',
      subUr: 'جمعہ کے مسنون اعمال دیکھنے کے لیے کھولیں',
    });
  }

  return list.sort((a, b) => b.priority - a.priority).slice(0, 3);
}

/** 4 Time-aware Smart Daily Routine sections organized around live prayer times */
export function computeDailyRoutineSections(
  state: DeenJourneyState,
  times: PrayerTimesMap,
  now: Date = new Date()
): DailyRoutineSection[] {
  const todayKey = toLocalDateKey(now);
  const summary = computeDaySummary(state, todayKey);
  const rec = getDayRecord(state, todayKey);
  const isFriday = isFridayDateKey(todayKey);
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const dhuhrMin = hhmmToMinutes(times.dhuhr) ?? 12 * 60 + 30;
  const asrMin = hhmmToMinutes(times.asr) ?? 15 * 60 + 45;
  const ishaMin = hhmmToMinutes(times.isha) ?? 19 * 60 + 45;

  const currentPeriod: DayPeriodId =
    nowMin < dhuhrMin
      ? 'morning'
      : nowMin < asrMin
        ? 'afternoon'
        : nowMin < ishaMin
          ? 'evening'
          : 'night';

  const afternoonItems: RoutineWindowStatus[] = isFriday
    ? [
        {
          id: 'rt_jumuah',
          labelEn: 'Jumu‘ah',
          labelUr: 'جمعہ',
          status: rec.salah.dhuhr ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-building-2-line',
          classification: 'fard',
        },
        {
          id: 'rt_kahf',
          labelEn: 'Surah Al-Kahf',
          labelUr: 'سورۃ الکہف',
          status: rec.specialWorshipIds.includes('sp_kahf') ? 'completed' : 'encouraged',
          targetView: 'special',
          icon: 'ri-book-open-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_salawat',
          labelEn: 'Friday Salawat',
          labelUr: 'جمعہ کا درود',
          status: rec.specialWorshipIds.includes('sp_friday_salawat') ? 'completed' : 'encouraged',
          targetView: 'special',
          icon: 'ri-heart-3-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_after_salah_fri',
          labelEn: 'After-Salah Azkar',
          labelUr: 'نماز کے بعد اذکار',
          status: summary.azkarByCategory.after_salah.complete ? 'completed' : 'encouraged',
          targetView: 'azkar',
          targetAzkarCat: 'after_salah',
          icon: 'ri-hand-heart-line',
          classification: 'sunnah',
        },
      ]
    : [
        {
          id: 'rt_dhuhr',
          labelEn: 'Dhuhr Farz',
          labelUr: 'ظہر فرض',
          status: rec.salah.dhuhr ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-sun-line',
          classification: 'fard',
        },
        {
          id: 'rt_dhuhr_sunnah',
          labelEn: 'Dhuhr Sunnah',
          labelUr: 'ظہر سنن',
          status:
            rec.sunnah.rawatib_dhuhr_before && rec.sunnah.rawatib_dhuhr_after
              ? 'completed'
              : 'encouraged',
          targetView: 'sunnah',
          icon: 'ri-sparkling-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_after_salah',
          labelEn: 'After-Salah Azkar',
          labelUr: 'نماز کے بعد اذکار',
          status: summary.azkarByCategory.after_salah.complete ? 'completed' : 'encouraged',
          targetView: 'azkar',
          targetAzkarCat: 'after_salah',
          icon: 'ri-hand-heart-line',
          classification: 'sunnah',
        },
      ];

  return [
    {
      id: 'morning',
      labelEn: 'Morning',
      labelUr: 'صبح',
      hintEn: 'Begin with Fajr, remembrance & Quran',
      hintUr: 'فجر، صبح کے اذکار اور قرآن سے آغاز',
      icon: 'ri-sun-foggy-line',
      isCurrent: currentPeriod === 'morning',
      items: [
        {
          id: 'rt_fajr',
          labelEn: 'Fajr Farz',
          labelUr: 'فجر فرض',
          status: rec.salah.fajr ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-sun-foggy-line',
          classification: 'fard',
        },
        {
          id: 'rt_fajr_sunnah',
          labelEn: '2 Sunnah Fajr',
          labelUr: 'فجر کی ۲ سنتیں',
          status: rec.sunnah.rawatib_fajr_before ? 'completed' : 'encouraged',
          targetView: 'sunnah',
          icon: 'ri-sparkling-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_morning_azkar',
          labelEn: 'Morning Azkar',
          labelUr: 'صبح اذکار',
          status: summary.azkarByCategory.morning.complete ? 'completed' : 'encouraged',
          targetView: 'azkar',
          targetAzkarCat: 'morning',
          icon: 'ri-sun-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_quran_am',
          labelEn: 'Quran',
          labelUr: 'تلاوتِ قرآن',
          status: rec.quran.pages > 0 || rec.quran.recitation ? 'completed' : 'encouraged',
          targetView: 'quran',
          icon: 'ri-book-open-line',
          classification: 'nafl',
        },
        {
          id: 'rt_duha',
          labelEn: 'Duha / Chasht',
          labelUr: 'نمازِ چاشت',
          status: summary.sadaqah.duhaDone ? 'completed' : 'encouraged',
          targetView: 'sadaqah',
          icon: 'ri-sun-fill',
          classification: 'nafl',
        },
      ],
    },
    {
      id: 'afternoon',
      labelEn: 'Afternoon',
      labelUr: 'دوپہر',
      hintEn: isFriday
        ? 'Jumu‘ah blessings, Khutbah & Surah Al-Kahf'
        : 'Midday prayer, Sunnah & remembrance',
      hintUr: isFriday ? 'جمعہ کی برکتیں، خطبہ اور سورۃ الکہف' : 'ظہر، سنن اور نماز کے بعد کے اذکار',
      icon: isFriday ? 'ri-building-2-line' : 'ri-sun-line',
      isCurrent: currentPeriod === 'afternoon',
      items: afternoonItems,
    },
    {
      id: 'evening',
      labelEn: 'Evening',
      labelUr: 'شام',
      hintEn: 'Asr, Maghrib & evening protection Azkar',
      hintUr: 'عصر، مغرب اور شام کے حفاظتی اذکار',
      icon: 'ri-haze-2-line',
      isCurrent: currentPeriod === 'evening',
      items: [
        {
          id: 'rt_asr',
          labelEn: 'Asr Farz',
          labelUr: 'عصر فرض',
          status: rec.salah.asr ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-sun-cloudy-line',
          classification: 'fard',
        },
        {
          id: 'rt_maghrib',
          labelEn: 'Maghrib Farz',
          labelUr: 'مغرب فرض',
          status: rec.salah.maghrib ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-haze-2-line',
          classification: 'fard',
        },
        {
          id: 'rt_evening_azkar',
          labelEn: 'Evening Azkar',
          labelUr: 'شام اذکار',
          status: summary.azkarByCategory.evening.complete ? 'completed' : 'encouraged',
          targetView: 'azkar',
          targetAzkarCat: 'evening',
          icon: 'ri-moon-foggy-line',
          classification: 'sunnah',
        },
      ],
    },
    {
      id: 'night',
      labelEn: 'Night',
      labelUr: 'رات',
      hintEn: 'Isha, Witr, bedtime Azkar & Qiyam-ul-Layl',
      hintUr: 'عشاء، وتر، سونے کے اذکار اور تہجد',
      icon: 'ri-moon-clear-line',
      isCurrent: currentPeriod === 'night',
      items: [
        {
          id: 'rt_isha',
          labelEn: 'Isha Farz',
          labelUr: 'عشاء فرض',
          status: rec.salah.isha ? 'completed' : 'pending',
          targetView: 'salah',
          icon: 'ri-moon-clear-line',
          classification: 'fard',
        },
        {
          id: 'rt_witr',
          labelEn: 'Witr',
          labelUr: 'نمازِ وتر',
          status: rec.sunnah.nafl_witr ? 'completed' : 'encouraged',
          targetView: 'sunnah',
          icon: 'ri-moon-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_sleep_azkar',
          labelEn: 'Bedtime Azkar',
          labelUr: 'سونے کے اذکار',
          status: summary.azkarByCategory.before_sleep.complete ? 'completed' : 'encouraged',
          targetView: 'azkar',
          targetAzkarCat: 'before_sleep',
          icon: 'ri-zzz-line',
          classification: 'sunnah',
        },
        {
          id: 'rt_tahajjud',
          labelEn: 'Tahajjud',
          labelUr: 'تہجد / قیام',
          status: rec.sunnah.nafl_tahajjud ? 'completed' : 'encouraged',
          targetView: 'tahajjud',
          icon: 'ri-sparkling-2-line',
          classification: 'nafl',
        },
      ],
    },
  ];
}

export function computeDailyRoutineTimeline(
  state: DeenJourneyState,
  todayKey: string = toLocalDateKey()
): RoutineWindowStatus[] {
  const summary = computeDaySummary(state, todayKey);
  const rec = getDayRecord(state, todayKey);
  const isFriday = isFridayDateKey(todayKey);

  return [
    {
      id: 'rt_fajr',
      labelEn: 'Fajr',
      labelUr: 'فجر',
      status: rec.salah.fajr ? 'completed' : 'pending',
      targetView: 'salah',
      icon: 'ri-sun-foggy-line',
      classification: 'fard',
    },
    {
      id: 'rt_morning',
      labelEn: 'Morning Azkar',
      labelUr: 'صبح اذکار',
      status: summary.azkarByCategory.morning.complete ? 'completed' : 'encouraged',
      targetView: 'azkar',
      targetAzkarCat: 'morning',
      icon: 'ri-sun-line',
      classification: 'sunnah',
    },
    {
      id: 'rt_dhuhr_asr',
      labelEn: isFriday ? 'Jumu‘ah & Asr' : 'Dhuhr & Asr',
      labelUr: isFriday ? 'جمعہ و عصر' : 'ظہر و عصر',
      status: rec.salah.dhuhr && rec.salah.asr ? 'completed' : 'pending',
      targetView: 'salah',
      icon: isFriday ? 'ri-building-2-line' : 'ri-sun-cloudy-line',
      classification: 'fard',
    },
    {
      id: 'rt_evening',
      labelEn: 'Evening Azkar',
      labelUr: 'شام اذکار',
      status: summary.azkarByCategory.evening.complete ? 'completed' : 'encouraged',
      targetView: 'azkar',
      targetAzkarCat: 'evening',
      icon: 'ri-haze-2-line',
      classification: 'sunnah',
    },
    {
      id: 'rt_maghrib_isha',
      labelEn: 'Maghrib & Isha',
      labelUr: 'مغرب و عشاء',
      status: rec.salah.maghrib && rec.salah.isha ? 'completed' : 'pending',
      targetView: 'salah',
      icon: 'ri-moon-clear-line',
      classification: 'fard',
    },
    {
      id: 'rt_tahajjud',
      labelEn: 'Tahajjud',
      labelUr: 'تہجد',
      status: rec.sunnah.nafl_tahajjud ? 'completed' : 'encouraged',
      targetView: 'tahajjud',
      icon: 'ri-sparkling-2-line',
      classification: 'nafl',
    },
  ];
}

export type ActivePrayerPeriodId =
  | 'tahajjud'
  | 'fajr'
  | 'duha'
  | 'dhuhr'
  | 'asr'
  | 'maghrib'
  | 'isha';

export interface PrayerPeriodActionItem {
  id: string;
  kind: 'salah' | 'sunnah' | 'azkar_cat' | 'sadaqah' | 'special';
  targetId: string;
  rakahs?: number;
  labelEn: string;
  labelUr: string;
  classification: 'fard' | 'sunnah' | 'nafl';
  done: boolean;
  icon: string;
}

export interface PrayerPeriodPanelData {
  periodId: ActivePrayerPeriodId;
  dateKey: string;
  labelEn: string;
  labelUr: string;
  subtitleEn: string;
  subtitleUr: string;
  nextLabelEn: string;
  nextLabelUr: string;
  nextTime?: string;
  icon: string;
  isFriday: boolean;
  actions: PrayerPeriodActionItem[];
}

/**
 * Determines the currently active prayer period using the app's existing
 * `times` and location timezone (`getWallClockParts`) — zero duplicate math.
 */
export function getCurrentPrayerPeriodPanel(
  state: DeenJourneyState,
  times: PrayerTimesMap,
  now: Date = new Date(),
  tzOpts?: { tz?: number; tzName?: string }
): PrayerPeriodPanelData {
  const clock = getWallClockParts(now, tzOpts?.tz, tzOpts?.tzName);
  const dateKey = clock.dateKey;
  const nowMin = clock.hours * 60 + clock.minutes;
  const isFriday = clock.weekdayIndex === 5;
  const rec = getDayRecord(state, dateKey);
  const summary = computeDaySummary(state, dateKey);

  const fajrMin = hhmmToMinutes(times.fajr) ?? 5 * 60;
  const sunriseMin = hhmmToMinutes(times.sunrise) ?? fajrMin + 75;
  const dhuhrMin = hhmmToMinutes(times.dhuhr) ?? 12 * 60 + 30;
  const asrMin = hhmmToMinutes(times.asr) ?? 15 * 60 + 45;
  const maghribMin = hhmmToMinutes(times.maghrib) ?? 18 * 60 + 15;
  const ishaMin = hhmmToMinutes(times.isha) ?? 19 * 60 + 45;

  const salahAction = (
    id: FarzSalahId,
    labelEn: string,
    labelUr: string,
    icon: string
  ): PrayerPeriodActionItem => ({
    id: `pa-salah-${id}`,
    kind: 'salah',
    targetId: id,
    labelEn,
    labelUr,
    classification: 'fard',
    done: Boolean(rec.salah[id]),
    icon,
  });

  const sunnahAction = (
    id: string,
    labelEn: string,
    labelUr: string,
    rakahs: number,
    icon: string,
    classification: 'sunnah' | 'nafl' = 'sunnah'
  ): PrayerPeriodActionItem => ({
    id: `pa-sun-${id}`,
    kind: 'sunnah',
    targetId: id,
    rakahs,
    labelEn,
    labelUr,
    classification,
    done: Boolean(rec.sunnah[id]),
    icon,
  });

  // Pre-Fajr (after midnight until Fajr)
  if (nowMin < fajrMin) {
    return {
      periodId: 'tahajjud',
      dateKey,
      labelEn: 'Pre-Fajr & Tahajjud',
      labelUr: 'تہجد اور قبلِ فجر',
      subtitleEn: 'Quiet hours before dawn for night prayer & Witr',
      subtitleUr: 'فجر سے پہلے تہجد، وتر اور دعا کا پُرسکون وقت',
      nextLabelEn: 'Fajr',
      nextLabelUr: 'فجر',
      nextTime: times.fajr,
      icon: 'ri-sparkling-2-line',
      isFriday,
      actions: [
        sunnahAction('nafl_tahajjud', 'Tahajjud', 'نمازِ تہجد', 2, 'ri-moon-clear-line', 'nafl'),
        sunnahAction('nafl_witr', 'Witr', 'نمازِ وتر', rec.sunnahRakahs.nafl_witr ?? 3, 'ri-moon-line', 'sunnah'),
        {
          id: 'pa-az-sleep',
          kind: 'azkar_cat',
          targetId: 'waking_up',
          labelEn: 'Waking Azkar',
          labelUr: 'جاگنے کے اذکار',
          classification: 'sunnah',
          done: summary.azkarByCategory.waking_up.complete,
          icon: 'ri-sun-foggy-line',
        },
      ],
    };
  }

  // Fajr window (Fajr -> Sunrise)
  if (nowMin < sunriseMin) {
    return {
      periodId: 'fajr',
      dateKey,
      labelEn: 'Fajr Time',
      labelUr: 'وقتِ فجر',
      subtitleEn: 'Start your day with Fajr & morning protection',
      subtitleUr: 'فجر، دو سنتیں اور صبح کے اذکار سے دن کا آغاز',
      nextLabelEn: 'Sunrise',
      nextLabelUr: 'طلوعِ آفتاب',
      nextTime: times.sunrise,
      icon: 'ri-sun-foggy-line',
      isFriday,
      actions: [
        salahAction('fajr', 'Fajr Farz', 'فجر فرض', 'ri-sun-foggy-line'),
        sunnahAction('rawatib_fajr_before', '2 Sunnah Fajr', '۲ سنتِ فجر', 2, 'ri-sparkling-line'),
        {
          id: 'pa-az-morning',
          kind: 'azkar_cat',
          targetId: 'morning',
          labelEn: 'Morning Azkar',
          labelUr: 'صبح کے اذکار',
          classification: 'sunnah',
          done: summary.azkarByCategory.morning.complete,
          icon: 'ri-sun-line',
        },
      ],
    };
  }

  // Morning after Sunrise until Dhuhr (Ishraq / Duha)
  if (nowMin < dhuhrMin) {
    return {
      periodId: 'duha',
      dateKey,
      labelEn: 'Morning · Duha Window',
      labelUr: 'صبح · وقتِ چاشت',
      subtitleEn: 'Fajr check-in, Duha prayer & morning remembrance',
      subtitleUr: 'اشراق، چاشت اور صبح کے اذکار کا وقت',
      nextLabelEn: isFriday ? 'Jumu‘ah' : 'Dhuhr',
      nextLabelUr: isFriday ? 'جمعہ' : 'ظہر',
      nextTime: times.dhuhr,
      icon: 'ri-sun-line',
      isFriday,
      actions: [
        salahAction('fajr', 'Fajr Farz', 'فجر فرض', 'ri-sun-foggy-line'),
        sunnahAction('nafl_duha', 'Duha (2 Rak‘ahs)', 'نمازِ چاشت', 2, 'ri-sun-fill', 'nafl'),
        {
          id: 'pa-az-morning',
          kind: 'azkar_cat',
          targetId: 'morning',
          labelEn: 'Morning Azkar',
          labelUr: 'صبح کے اذکار',
          classification: 'sunnah',
          done: summary.azkarByCategory.morning.complete,
          icon: 'ri-fingerprint-line',
        },
      ],
    };
  }

  // Dhuhr / Jumu'ah window
  if (nowMin < asrMin) {
    return {
      periodId: 'dhuhr',
      dateKey,
      labelEn: isFriday ? 'Jumu‘ah Time' : 'Dhuhr Time',
      labelUr: isFriday ? 'وقتِ جمعہ' : 'وقتِ ظہر',
      subtitleEn: isFriday
        ? 'Friday congregational prayer & recommended Sunnahs'
        : 'Midday Fard & regular Rawatib Sunnah prayers',
      subtitleUr: isFriday
        ? 'نمازِ جمعہ اور جمعہ کے مسنون اعمال'
        : 'فرض ظہر اور سننِ مؤکدہ کا وقت',
      nextLabelEn: 'Asr',
      nextLabelUr: 'عصر',
      nextTime: times.asr,
      icon: isFriday ? 'ri-building-2-line' : 'ri-sun-line',
      isFriday,
      actions: isFriday
        ? [
            salahAction('dhuhr', 'Jumu‘ah Farz', 'جمعہ فرض', 'ri-building-2-line'),
            {
              id: 'pa-sp-kahf',
              kind: 'special',
              targetId: 'sp_kahf',
              labelEn: 'Surah Al-Kahf',
              labelUr: 'سورۃ الکہف',
              classification: 'sunnah',
              done: rec.specialWorshipIds.includes('sp_kahf'),
              icon: 'ri-book-open-line',
            },
            {
              id: 'pa-sp-salawat',
              kind: 'special',
              targetId: 'sp_friday_salawat',
              labelEn: 'Friday Salawat',
              labelUr: 'جمعہ کا درود',
              classification: 'sunnah',
              done: rec.specialWorshipIds.includes('sp_friday_salawat'),
              icon: 'ri-heart-3-line',
            },
          ]
        : [
            salahAction('dhuhr', 'Dhuhr Farz', 'ظہر فرض', 'ri-sun-line'),
            sunnahAction('rawatib_dhuhr_before', '4 Before Dhuhr', '۴ سنت قبل ظہر', 4, 'ri-sparkling-line'),
            sunnahAction('rawatib_dhuhr_after', '2 After Dhuhr', '۲ سنت بعد ظہر', 2, 'ri-sparkling-line'),
          ],
    };
  }

  // Asr window
  if (nowMin < maghribMin) {
    return {
      periodId: 'asr',
      dateKey,
      labelEn: 'Asr Time',
      labelUr: 'وقتِ عصر',
      subtitleEn: 'Guard Asr & begin your evening remembrance',
      subtitleUr: 'فرض عصر کی حفاظت اور شام کے اذکار',
      nextLabelEn: 'Maghrib',
      nextLabelUr: 'مغرب',
      nextTime: times.maghrib,
      icon: 'ri-sun-cloudy-line',
      isFriday,
      actions: [
        salahAction('asr', 'Asr Farz', 'عصر فرض', 'ri-sun-cloudy-line'),
        sunnahAction('sunnah_asr_before', '4 Before Asr', '۴ سنت قبل عصر', 4, 'ri-sparkling-line', 'nafl'),
        {
          id: 'pa-az-evening',
          kind: 'azkar_cat',
          targetId: 'evening',
          labelEn: 'Evening Azkar',
          labelUr: 'شام کے اذکار',
          classification: 'sunnah',
          done: summary.azkarByCategory.evening.complete,
          icon: 'ri-haze-2-line',
        },
      ],
    };
  }

  // Maghrib window
  if (nowMin < ishaMin) {
    return {
      periodId: 'maghrib',
      dateKey,
      labelEn: 'Maghrib Time',
      labelUr: 'وقتِ مغرب',
      subtitleEn: 'Sunset prayer, 2 Sunnah & evening Adhkar',
      subtitleUr: 'فرض مغرب، ۲ سنتیں اور شام کے اذکار',
      nextLabelEn: 'Isha',
      nextLabelUr: 'عشاء',
      nextTime: times.isha,
      icon: 'ri-haze-2-line',
      isFriday,
      actions: [
        salahAction('maghrib', 'Maghrib Farz', 'مغرب فرض', 'ri-haze-2-line'),
        sunnahAction('rawatib_maghrib_after', '2 After Maghrib', '۲ سنت بعد مغرب', 2, 'ri-sparkling-line'),
        {
          id: 'pa-az-evening',
          kind: 'azkar_cat',
          targetId: 'evening',
          labelEn: 'Evening Azkar',
          labelUr: 'شام کے اذکار',
          classification: 'sunnah',
          done: summary.azkarByCategory.evening.complete,
          icon: 'ri-moon-foggy-line',
        },
      ],
    };
  }

  // Isha / Night window
  return {
    periodId: 'isha',
    dateKey,
    labelEn: 'Isha & Night',
    labelUr: 'وقتِ عشاء و شب',
    subtitleEn: 'Close your day with Isha, Witr & bedtime Azkar',
    subtitleUr: 'عشاء، ۲ سنتیں، وتر اور سونے سے پہلے کے اذکار',
    nextLabelEn: 'Fajr',
    nextLabelUr: 'فجر',
    nextTime: times.fajr,
    icon: 'ri-moon-clear-line',
    isFriday,
    actions: [
      salahAction('isha', 'Isha Farz', 'عشاء فرض', 'ri-moon-clear-line'),
      sunnahAction('rawatib_isha_after', '2 After Isha', '۲ سنت بعد عشاء', 2, 'ri-sparkling-line'),
      sunnahAction('nafl_witr', 'Witr', 'نمازِ وتر', rec.sunnahRakahs.nafl_witr ?? 3, 'ri-moon-line', 'sunnah'),
      {
        id: 'pa-az-sleep',
        kind: 'azkar_cat',
        targetId: 'before_sleep',
        labelEn: 'Bedtime Azkar',
        labelUr: 'سونے کے اذکار',
        classification: 'sunnah',
        done: summary.azkarByCategory.before_sleep.complete,
        icon: 'ri-zzz-line',
      },
    ],
  };
}
