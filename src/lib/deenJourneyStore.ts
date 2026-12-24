import { useSyncExternalStore } from 'react';
import {
  AZKAR_CATEGORIES,
  AZKAR_ITEMS,
  DEFAULT_GOOD_DEEDS,
  FARZ_SALAH_ITEMS,
  JUMUAH_SALAH_META,
  SADAQAH_EXAMPLES,
  SPECIAL_WORSHIP_ITEMS,
  SUNNAH_PRAYER_ITEMS,
  type AzkarCategoryId,
  type FarzSalahId,
  type FarzSalahItem,
} from '@/src/lib/deenJourneyData';

export const DEEN_JOURNEY_STORAGE_KEY = 'alnoor:deen-journey:v1';

export type CelebrationEventLevel = 'item' | 'category' | 'daily_goal';

export interface CelebrationEvent {
  id: string;
  level: CelebrationEventLevel;
  category?: 'salah' | 'sunnah' | 'azkar' | 'quran' | 'sadaqah' | 'deeds' | 'special';
  labelEn: string;
  labelUr: string;
  countLabel?: string;
  arabic?: string;
  translationEn?: string;
  translationUr?: string;
  virtueEn?: string;
  virtueUr?: string;
  reference?: string;
  grading?: string;
}

export interface QuranDayLog {
  pages: number;
  surahs: number;
  ayahs: number;
  memorizedAyahs: number;
  recitation: boolean;
  translation: boolean;
  tafsir: boolean;
  listening: boolean;
  wbwCounts: Record<string, number>;
  wbwWordsDone: string[];
}

export type SalahMode = 'individual' | 'congregation';
export type WitrTiming = 'after_isha' | 'after_tahajjud';
export type AzkarContentLang = 'ar' | 'en' | 'ur' | 'roman' | 'both';

export interface TahajjudNote {
  surah: string;
  ayahRange: string;
}

export interface DayRecord {
  dateKey: string;
  salah: Record<FarzSalahId, boolean>;
  salahMode: Partial<Record<FarzSalahId, SalahMode>>;
  salahOnTime: Partial<Record<FarzSalahId, boolean>>;
  conditionalApplicable: Record<string, boolean>;
  conditionalDone: Record<string, boolean>;
  witrTiming: WitrTiming | null;
  tahajjudNote: TahajjudNote;
  sunnah: Record<string, boolean>;
  /** Records exact Rak'ahs actually performed for flexible Sunnah/Nafl (e.g. Tahajjud, Witr, Duha) */
  sunnahRakahs: Record<string, number>;
  azkarCounts: Record<string, number>;
  sadaqahIds: string[];
  goodDeedIds: string[];
  specialWorshipIds: string[];
  quran: QuranDayLog;
  updatedAt: number;
}

export interface CustomGoodDeed {
  id: string;
  title: string;
  createdAt: number;
}

export interface DeenJourneyGoals {
  quranPagesGoal: number;
  goodDeedsGoal: number;
  wbwTarget: number;
  trackSunnah: boolean;
  trackAzkar: boolean;
  trackQuran: boolean;
  trackSadaqah: boolean;
  trackDeeds: boolean;
  trackSpecial: boolean;
}

export interface ReminderPrefs {
  enabled: boolean;
  salahApproaching: boolean;
  morningAzkar: boolean;
  eveningAzkar: boolean;
  quranDaily: boolean;
  beforeSleep: boolean;
  deviceNotifications: boolean;
}

export interface DeenJourneyState {
  version: 1;
  days: Record<string, DayRecord>;
  customGoodDeeds: CustomGoodDeed[];
  goals: DeenJourneyGoals;
  reminders: ReminderPrefs;
  azkarContentLang: AzkarContentLang;
  azkarTranslationEnabled: boolean;
}

export interface CategoryProgress {
  done: number;
  total: number;
  pct: number;
  complete: boolean;
}

export interface DaySummary {
  dateKey: string;
  hasRecord: boolean;
  salah: CategoryProgress;
  sunnah: CategoryProgress;
  rawatib: CategoryProgress;
  azkar: CategoryProgress;
  azkarByCategory: Record<AzkarCategoryId, CategoryProgress>;
  quran: CategoryProgress & {
    pages: number;
    surahs: number;
    ayahs: number;
    memorizedAyahs: number;
    wbwDoneCount: number;
    pagesGoal: number;
  };
  sadaqah: CategoryProgress & { duhaDone: boolean };
  deeds: CategoryProgress;
  special: CategoryProgress;
  /** Strictly separated Islamic classification pillars (never merged into one misleading % on dashboard) */
  pillars: {
    faraiz: CategoryProgress;
    sunnah: CategoryProgress;
    nawafil: CategoryProgress;
  };
  /** Exact 12 regular Sunnah Rawatib Rak'ahs completed today */
  rawatibRakahsDone: number;
  rawatibRakahsTotal: number;
  /** Unique completed activities across today (Duha/Tahajjud never counted twice) */
  uniqueDone: number;
  uniqueAvailable: number;
  isFriday: boolean;
  overallDone: number;
  overallTotal: number;
  overallPct: number;
  remainingCount: number;
  coreGoalMet: boolean;
  currentStreak: number;
}

export interface WeeklyDayPoint {
  dateKey: string;
  weekdayShortEn: string;
  weekdayShortUr: string;
  dayNumber: string;
  isToday: boolean;
  isFuture: boolean;
  hasRecord: boolean;
  salahDone: number;
  salahTotal: number;
  sunnahDone: number;
  azkarDone: number;
  quranPages: number;
  deedsDone: number;
  sadaqahDone: number;
  specialDone: number;
  overallPct: number;
}

export interface WeeklyReport {
  weekStartKey: string;
  weekEndKey: string;
  weekOffset: number;
  days: WeeklyDayPoint[];
  recordedDaysCount: number;
  totalSalahDone: number;
  possibleSalahRecorded: number;
  possibleSalahSoFar: number;
  totalSunnahDone: number;
  totalAzkarDone: number;
  totalQuranPages: number;
  totalQuranSurahs: number;
  totalQuranAyahs: number;
  totalDeedsDone: number;
  totalSadaqahDone: number;
  totalSpecialDone: number;
  avgOverallPct: number;
  bestDay: WeeklyDayPoint | null;
  areasToImprove: Array<{ key: string; en: string; ur: string; detailEn: string; detailUr: string }>;
}

export interface MonthlyDayCell {
  dateKey: string;
  dayNumber: number;
  isToday: boolean;
  isFuture: boolean;
  hasRecord: boolean;
  overallPct: number;
  salahDone: number;
}

export interface MonthlyReport {
  year: number;
  monthIndex: number; // 0-11
  monthOffset: number;
  labelEn: string;
  labelUr: string;
  leadingEmptySlots: number; // Mon=0..Sun=6
  cells: MonthlyDayCell[];
  daysInMonth: number;
  recordedDaysCount: number;
  avgOverallPct: number;
  totalSalahDone: number;
  possibleSalahRecorded: number;
  totalSunnahDone: number;
  totalAzkarDone: number;
  totalQuranPages: number;
  totalQuranAyahs: number;
  totalDeedsDone: number;
  totalSadaqahDone: number;
  totalSpecialDone: number;
  prevMonthAvgPct: number | null; // null if no records in previous month
  prevMonthRecordedDays: number;
}

const DEFAULT_GOALS: DeenJourneyGoals = {
  quranPagesGoal: 2,
  goodDeedsGoal: 3,
  wbwTarget: 10,
  trackSunnah: true,
  trackAzkar: true,
  trackQuran: true,
  trackSadaqah: true,
  trackDeeds: true,
  trackSpecial: true,
};

const DEFAULT_REMINDERS: ReminderPrefs = {
  enabled: true,
  salahApproaching: true,
  morningAzkar: true,
  eveningAzkar: true,
  quranDaily: true,
  beforeSleep: true,
  deviceNotifications: false,
};

export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map((n) => Number(n));
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
    return new Date();
  }
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function addDaysToKey(dateKey: string, delta: number): string {
  const dt = parseLocalDateKey(dateKey);
  dt.setDate(dt.getDate() + delta);
  return toLocalDateKey(dt);
}

export function isFridayDateKey(dateKey: string): boolean {
  return parseLocalDateKey(dateKey).getDay() === 5;
}

export function getFarzSalahDisplayMeta(
  id: FarzSalahId,
  dateKey: string = toLocalDateKey()
): FarzSalahItem {
  if (id === 'dhuhr' && isFridayDateKey(dateKey)) {
    return JUMUAH_SALAH_META;
  }
  return FARZ_SALAH_ITEMS.find((x) => x.id === id) ?? FARZ_SALAH_ITEMS[0];
}

export function createEmptyDayRecord(dateKey: string): DayRecord {
  return {
    dateKey,
    salah: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
    salahMode: {},
    salahOnTime: {},
    conditionalApplicable: {},
    conditionalDone: {},
    witrTiming: null,
    tahajjudNote: { surah: '', ayahRange: '' },
    sunnah: {},
    sunnahRakahs: {},
    azkarCounts: {},
    sadaqahIds: [],
    goodDeedIds: [],
    specialWorshipIds: [],
    quran: {
      pages: 0,
      surahs: 0,
      ayahs: 0,
      memorizedAyahs: 0,
      recitation: false,
      translation: false,
      tafsir: false,
      listening: false,
      wbwCounts: {},
      wbwWordsDone: [],
    },
    updatedAt: 0,
  };
}

export function createInitialState(): DeenJourneyState {
  return {
    version: 1,
    days: {},
    customGoodDeeds: [],
    goals: { ...DEFAULT_GOALS },
    reminders: { ...DEFAULT_REMINDERS },
    azkarContentLang: 'both',
    azkarTranslationEnabled: true,
  };
}

function clampNonNegativeInt(value: unknown, max = 10000): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, Math.floor(value)));
}

function sanitizeDayRecord(dateKey: string, raw: unknown): DayRecord {
  const base = createEmptyDayRecord(dateKey);
  if (!raw || typeof raw !== 'object') return base;
  const src = raw as Partial<DayRecord>;

  if (src.salah && typeof src.salah === 'object') {
    for (const item of FARZ_SALAH_ITEMS) {
      base.salah[item.id] = Boolean(src.salah[item.id]);
    }
  }
  if (src.salahMode && typeof src.salahMode === 'object') {
    for (const item of FARZ_SALAH_ITEMS) {
      const m = src.salahMode[item.id];
      if (m === 'individual' || m === 'congregation') base.salahMode[item.id] = m;
    }
  }
  if (src.salahOnTime && typeof src.salahOnTime === 'object') {
    for (const item of FARZ_SALAH_ITEMS) {
      if (typeof src.salahOnTime[item.id] === 'boolean') {
        base.salahOnTime[item.id] = Boolean(src.salahOnTime[item.id]);
      }
    }
  }
  if (src.conditionalApplicable && typeof src.conditionalApplicable === 'object') {
    for (const [k, v] of Object.entries(src.conditionalApplicable)) {
      if (typeof k === 'string' && v === true) base.conditionalApplicable[k] = true;
    }
  }
  if (src.conditionalDone && typeof src.conditionalDone === 'object') {
    for (const [k, v] of Object.entries(src.conditionalDone)) {
      if (typeof k === 'string' && v === true) base.conditionalDone[k] = true;
    }
  }
  if (src.witrTiming === 'after_isha' || src.witrTiming === 'after_tahajjud') {
    base.witrTiming = src.witrTiming;
  }
  if (src.tahajjudNote && typeof src.tahajjudNote === 'object') {
    const surah = typeof src.tahajjudNote.surah === 'string' ? src.tahajjudNote.surah.slice(0, 60) : '';
    const ayahRange =
      typeof src.tahajjudNote.ayahRange === 'string' ? src.tahajjudNote.ayahRange.slice(0, 40) : '';
    base.tahajjudNote = { surah, ayahRange };
  }
  if (src.sunnah && typeof src.sunnah === 'object') {
    for (const [k, v] of Object.entries(src.sunnah)) {
      if (typeof k === 'string' && v === true) base.sunnah[k] = true;
    }
  }
  if (src.sunnahRakahs && typeof src.sunnahRakahs === 'object') {
    for (const [k, v] of Object.entries(src.sunnahRakahs)) {
      const n = clampNonNegativeInt(v, 40);
      if (typeof k === 'string' && n > 0) base.sunnahRakahs[k] = n;
    }
  }
  if (src.azkarCounts && typeof src.azkarCounts === 'object') {
    for (const [k, v] of Object.entries(src.azkarCounts)) {
      const n = clampNonNegativeInt(v, 999);
      if (typeof k === 'string' && n > 0) base.azkarCounts[k] = n;
    }
  }
  if (Array.isArray(src.sadaqahIds)) {
    base.sadaqahIds = Array.from(new Set(src.sadaqahIds.filter((x): x is string => typeof x === 'string')));
  }
  if (Array.isArray(src.goodDeedIds)) {
    base.goodDeedIds = Array.from(new Set(src.goodDeedIds.filter((x): x is string => typeof x === 'string')));
  }
  if (Array.isArray(src.specialWorshipIds)) {
    base.specialWorshipIds = Array.from(
      new Set(src.specialWorshipIds.filter((x): x is string => typeof x === 'string'))
    );
  }
  if (src.quran && typeof src.quran === 'object') {
    const qRaw = src.quran as Partial<QuranDayLog>;
    const wbwCounts: Record<string, number> = {};
    if (qRaw.wbwCounts && typeof qRaw.wbwCounts === 'object') {
      for (const [k, v] of Object.entries(qRaw.wbwCounts)) {
        const n = clampNonNegativeInt(v, 200);
        if (typeof k === 'string' && n > 0) wbwCounts[k] = n;
      }
    }
    base.quran = {
      pages: clampNonNegativeInt(qRaw.pages, 604),
      surahs: clampNonNegativeInt(qRaw.surahs, 114),
      ayahs: clampNonNegativeInt(qRaw.ayahs, 6236),
      memorizedAyahs: clampNonNegativeInt(qRaw.memorizedAyahs, 6236),
      recitation: Boolean(qRaw.recitation),
      translation: Boolean(qRaw.translation),
      tafsir: Boolean(qRaw.tafsir),
      listening: Boolean(qRaw.listening),
      wbwCounts,
      wbwWordsDone: Array.isArray(qRaw.wbwWordsDone)
        ? Array.from(new Set(qRaw.wbwWordsDone.filter((x): x is string => typeof x === 'string')))
        : [],
    };
  }
  base.updatedAt = typeof src.updatedAt === 'number' && Number.isFinite(src.updatedAt) ? src.updatedAt : 0;
  return base;
}

function sanitizeState(raw: unknown): DeenJourneyState {
  const initial = createInitialState();
  if (!raw || typeof raw !== 'object') return initial;
  const src = raw as Partial<DeenJourneyState>;

  if (src.days && typeof src.days === 'object') {
    for (const [k, v] of Object.entries(src.days)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k)) {
        const cleaned = sanitizeDayRecord(k, v);
        if (hasAnyActivity(cleaned)) {
          initial.days[k] = cleaned;
        }
      }
    }
  }

  if (Array.isArray(src.customGoodDeeds)) {
    const seen = new Set<string>();
    initial.customGoodDeeds = src.customGoodDeeds
      .filter(
        (item): item is CustomGoodDeed =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          item.title.trim().length > 0 &&
          !seen.has(item.id) &&
          Boolean(seen.add(item.id))
      )
      .map((item) => ({
        id: item.id,
        title: item.title.trim().slice(0, 80),
        createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
      }));
  }

  if (src.goals && typeof src.goals === 'object') {
    initial.goals = {
      quranPagesGoal: Math.max(1, Math.min(30, clampNonNegativeInt(src.goals.quranPagesGoal, 30) || 2)),
      goodDeedsGoal: Math.max(1, Math.min(15, clampNonNegativeInt(src.goals.goodDeedsGoal, 15) || 3)),
      wbwTarget: Math.max(1, Math.min(50, clampNonNegativeInt(src.goals.wbwTarget, 50) || 10)),
      trackSunnah: src.goals.trackSunnah !== false,
      trackAzkar: src.goals.trackAzkar !== false,
      trackQuran: src.goals.trackQuran !== false,
      trackSadaqah: src.goals.trackSadaqah !== false,
      trackDeeds: src.goals.trackDeeds !== false,
      trackSpecial: src.goals.trackSpecial !== false,
    };
  }

  if (src.reminders && typeof src.reminders === 'object') {
    initial.reminders = {
      enabled: src.reminders.enabled !== false,
      salahApproaching: src.reminders.salahApproaching !== false,
      morningAzkar: src.reminders.morningAzkar !== false,
      eveningAzkar: src.reminders.eveningAzkar !== false,
      quranDaily: src.reminders.quranDaily !== false,
      beforeSleep: src.reminders.beforeSleep !== false,
      deviceNotifications: Boolean(src.reminders.deviceNotifications),
    };
  }

  if (
    src.azkarContentLang === 'ar' ||
    src.azkarContentLang === 'en' ||
    src.azkarContentLang === 'ur' ||
    src.azkarContentLang === 'roman' ||
    src.azkarContentLang === 'both'
  ) {
    initial.azkarContentLang = src.azkarContentLang;
  }
  initial.azkarTranslationEnabled = src.azkarTranslationEnabled !== false;

  return initial;
}

export function hasAnyActivity(rec: DayRecord | undefined): boolean {
  if (!rec) return false;
  if (Object.values(rec.salah).some(Boolean)) return true;
  if (Object.values(rec.sunnah).some(Boolean)) return true;
  if (Object.values(rec.azkarCounts).some((n) => n > 0)) return true;
  if (rec.sadaqahIds.length > 0) return true;
  if (rec.goodDeedIds.length > 0) return true;
  if (rec.specialWorshipIds.length > 0) return true;
  if (rec.tahajjudNote.surah.trim() || rec.tahajjudNote.ayahRange.trim()) return true;
  const q = rec.quran;
  if (
    q.pages > 0 ||
    q.surahs > 0 ||
    q.ayahs > 0 ||
    q.memorizedAyahs > 0 ||
    q.recitation ||
    q.translation ||
    q.tafsir ||
    q.listening ||
    q.wbwWordsDone.length > 0 ||
    Object.values(q.wbwCounts).some((n) => n > 0)
  ) {
    return true;
  }
  return false;
}

export function getDayRecord(state: DeenJourneyState, dateKey: string): DayRecord {
  return state.days[dateKey] ?? createEmptyDayRecord(dateKey);
}

export function isAzkarItemDone(rec: DayRecord, itemId: string, targetCount: number): boolean {
  return (rec.azkarCounts[itemId] ?? 0) >= targetCount;
}

function makePct(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
}

function buildCategoryProgress(done: number, total: number): CategoryProgress {
  const safeTotal = Math.max(0, total);
  const safeDone = Math.max(0, Math.min(safeTotal, done));
  return {
    done: safeDone,
    total: safeTotal,
    pct: makePct(safeDone, safeTotal),
    complete: safeTotal > 0 && safeDone >= safeTotal,
  };
}

export function computeStreak(state: DeenJourneyState, todayKey: string = toLocalDateKey()): number {
  let streak = 0;
  let cursor = todayKey;
  if (!hasAnyActivity(state.days[cursor])) {
    cursor = addDaysToKey(cursor, -1);
  }
  for (let i = 0; i < 365; i++) {
    const rec = state.days[cursor];
    if (!hasAnyActivity(rec)) break;
    streak++;
    cursor = addDaysToKey(cursor, -1);
  }
  return streak;
}

export function computeDaySummary(
  state: DeenJourneyState,
  dateKey: string = toLocalDateKey()
): DaySummary {
  const rec = getDayRecord(state, dateKey);
  const hasRec = hasAnyActivity(state.days[dateKey]);

  const salahDone = FARZ_SALAH_ITEMS.filter((item) => rec.salah[item.id]).length;
  const salah = buildCategoryProgress(salahDone, FARZ_SALAH_ITEMS.length);

  const rawatibItems = SUNNAH_PRAYER_ITEMS.filter((x) => x.group === 'rawatib');
  const rawatibDone = rawatibItems.filter((item) => rec.sunnah[item.id]).length;
  const rawatib = buildCategoryProgress(rawatibDone, rawatibItems.length);

  const sunnahDone = SUNNAH_PRAYER_ITEMS.filter((item) => rec.sunnah[item.id]).length;
  const sunnah = buildCategoryProgress(sunnahDone, SUNNAH_PRAYER_ITEMS.length);

  const azkarByCategory = {} as Record<AzkarCategoryId, CategoryProgress>;
  let azkarDoneTotal = 0;
  for (const cat of AZKAR_CATEGORIES) {
    const items = AZKAR_ITEMS.filter((a) => a.category === cat.id);
    const done = items.filter((a) => isAzkarItemDone(rec, a.id, a.targetCount)).length;
    azkarByCategory[cat.id] = buildCategoryProgress(done, items.length);
    azkarDoneTotal += done;
  }
  const azkar = buildCategoryProgress(azkarDoneTotal, AZKAR_ITEMS.length);

  const q = rec.quran;
  const qGoal = Math.max(1, state.goals.quranPagesGoal || 2);
  const qChecksDone =
    (q.pages >= qGoal ? 1 : 0) +
    (q.recitation ? 1 : 0) +
    (q.translation ? 1 : 0) +
    (q.tafsir ? 1 : 0) +
    (q.listening ? 1 : 0);
  const quranBase = buildCategoryProgress(qChecksDone, 5);
  const quran = {
    ...quranBase,
    pages: q.pages,
    surahs: q.surahs,
    ayahs: q.ayahs,
    memorizedAyahs: q.memorizedAyahs,
    wbwDoneCount: q.wbwWordsDone.length,
    pagesGoal: qGoal,
  };

  const duhaDone = Boolean(rec.sunnah['nafl_duha']) || rec.sadaqahIds.includes('sd_duha');
  const effectiveSadaqahSet = new Set(rec.sadaqahIds);
  if (duhaDone) effectiveSadaqahSet.add('sd_duha');
  const sadaqah = {
    ...buildCategoryProgress(effectiveSadaqahSet.size, SADAQAH_EXAMPLES.length),
    duhaDone,
  };

  const availableDeedIds = new Set([
    ...DEFAULT_GOOD_DEEDS.map((d) => d.id),
    ...state.customGoodDeeds.map((d) => d.id),
  ]);
  const deedsDoneCount = rec.goodDeedIds.filter((id) => availableDeedIds.has(id)).length;
  const deedsGoal = Math.max(1, Math.min(availableDeedIds.size || 1, state.goals.goodDeedsGoal || 3));
  const deeds = buildCategoryProgress(deedsDoneCount, deedsGoal);

  const special = buildCategoryProgress(rec.specialWorshipIds.length, SPECIAL_WORSHIP_ITEMS.length);
  const isFriday = isFridayDateKey(dateKey);

  // Strictly separated Islamic classification pillars
  const coreSunnahAzkarCats: AzkarCategoryId[] = ['morning', 'evening', 'after_salah', 'before_sleep'];
  const sunnahAzkarDone = coreSunnahAzkarCats.filter((id) => azkarByCategory[id].complete).length;
  const sunnahPillar = buildCategoryProgress(
    rawatib.done + sunnahAzkarDone,
    rawatib.total + coreSunnahAzkarCats.length
  );

  const nawafilPrayerIds = ['nafl_duha', 'nafl_tahajjud', 'nafl_ishraq', 'nafl_awwabin'];
  const nawafilPrayersDone = nawafilPrayerIds.filter((id) => rec.sunnah[id]).length;
  const nawafilTotalCount =
    nawafilPrayerIds.length + 1 + 1 + deedsGoal; // 4 nafl prayers + quran recitation + sadaqah act + deeds goal
  const nawafilDoneCount =
    nawafilPrayersDone +
    (q.pages > 0 || q.recitation ? 1 : 0) +
    (effectiveSadaqahSet.size > 0 ? 1 : 0) +
    Math.min(deedsGoal, deedsDoneCount);
  const nawafilPillar = buildCategoryProgress(nawafilDoneCount, nawafilTotalCount);

  // Legacy daily score retained for weekly/monthly charts (backward compatible)
  let overallDone = salah.done;
  let overallTotal = salah.total;
  if (state.goals.trackSunnah) {
    overallDone += rawatib.done;
    overallTotal += rawatib.total;
  }
  if (state.goals.trackAzkar) {
    overallDone += sunnahAzkarDone;
    overallTotal += coreSunnahAzkarCats.length;
  }
  if (state.goals.trackQuran) {
    overallDone += quran.done;
    overallTotal += quran.total;
  }
  if (state.goals.trackDeeds) {
    overallDone += deeds.done;
    overallTotal += deeds.total;
  }
  if (state.goals.trackSadaqah) {
    overallDone += effectiveSadaqahSet.size > 0 ? 1 : 0;
    overallTotal += 1;
  }

  const rawatibRakahsDone = rawatibItems.reduce(
    (sum, item) => sum + (rec.sunnah[item.id] ? Number(item.rakahs) || 0 : 0),
    0
  );
  const rawatibRakahsTotal = 12;

  // Deduplicated unique count of core daily trackable activities (Duha & Tahajjud counted strictly once).
  // Numerator and denominator intentionally share the exact same scope so uniqueDone <= uniqueAvailable always.
  const validSadaqahIds = new Set(SADAQAH_EXAMPLES.map((item) => item.id));
  const uniqueCompletedIds = new Set<string>();
  for (const item of FARZ_SALAH_ITEMS) {
    if (rec.salah[item.id]) uniqueCompletedIds.add(`salah:${item.id}`);
  }
  for (const item of SUNNAH_PRAYER_ITEMS) {
    if (rec.sunnah[item.id]) uniqueCompletedIds.add(`prayer:${item.id}`);
  }
  for (const catId of coreSunnahAzkarCats) {
    if (azkarByCategory[catId].complete) uniqueCompletedIds.add(`azkar_cat:${catId}`);
  }
  if (q.pages > 0 || q.recitation) uniqueCompletedIds.add('quran:daily');
  for (const sid of effectiveSadaqahSet) {
    if (sid === 'sd_duha') {
      uniqueCompletedIds.add('prayer:nafl_duha'); // shared key prevents duplicate counting
    } else if (validSadaqahIds.has(sid)) {
      uniqueCompletedIds.add(`sadaqah:${sid}`);
    }
  }
  const deedsCompletedForUnique = rec.goodDeedIds
    .filter((did) => availableDeedIds.has(did))
    .slice(0, deedsGoal);
  for (const did of deedsCompletedForUnique) {
    uniqueCompletedIds.add(`deed:${did}`);
  }

  const uniqueAvailable =
    FARZ_SALAH_ITEMS.length + // 5 Faraiz
    SUNNAH_PRAYER_ITEMS.length + // 5 Rawatib + Witr + Duha + Tahajjud + Ishraq + Awwabin + Before-Asr
    coreSunnahAzkarCats.length + // 4 core Sunnah Azkar sets
    1 + // Daily Quran
    (SADAQAH_EXAMPLES.length - 1) + // 360-Joint ways excluding sd_duha (shared with nafl_duha)
    deedsGoal;

  const overallPct = makePct(overallDone, overallTotal);
  const coreGoalMet = salah.complete && (!state.goals.trackQuran || q.pages >= qGoal || q.recitation);

  return {
    dateKey,
    hasRecord: hasRec,
    salah,
    sunnah,
    rawatib,
    azkar,
    azkarByCategory,
    quran,
    sadaqah,
    deeds,
    special,
    pillars: {
      faraiz: salah,
      sunnah: sunnahPillar,
      nawafil: nawafilPillar,
    },
    rawatibRakahsDone,
    rawatibRakahsTotal,
    uniqueDone: uniqueCompletedIds.size,
    uniqueAvailable,
    isFriday,
    overallDone,
    overallTotal,
    overallPct,
    remainingCount: Math.max(0, overallTotal - overallDone),
    coreGoalMet,
    currentStreak: computeStreak(state, dateKey),
  };
}

function getWeekStartMonday(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  const dow = dt.getDay();
  const offset = dow === 0 ? -6 : 1 - dow;
  dt.setDate(dt.getDate() + offset);
  return toLocalDateKey(dt);
}

const WEEKDAY_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAY_SHORT_UR = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];

export function computeWeeklyReport(
  state: DeenJourneyState,
  weekOffset: number = 0,
  todayKey: string = toLocalDateKey()
): WeeklyReport {
  const currentWeekStart = getWeekStartMonday(todayKey);
  const weekStartKey = addDaysToKey(currentWeekStart, weekOffset * 7);
  const weekEndKey = addDaysToKey(weekStartKey, 6);

  const days: WeeklyDayPoint[] = [];
  let recordedDaysCount = 0;
  let totalSalahDone = 0;
  let possibleSalahRecorded = 0;
  let possibleSalahSoFar = 0;
  let totalSunnahDone = 0;
  let totalAzkarDone = 0;
  let totalQuranPages = 0;
  let totalQuranSurahs = 0;
  let totalQuranAyahs = 0;
  let totalDeedsDone = 0;
  let totalSadaqahDone = 0;
  let totalSpecialDone = 0;
  let pctSumRecorded = 0;
  let bestDay: WeeklyDayPoint | null = null;

  for (let i = 0; i < 7; i++) {
    const dk = addDaysToKey(weekStartKey, i);
    const dt = parseLocalDateKey(dk);
    const isFuture = dk > todayKey;
    const summary = computeDaySummary(state, dk);
    const point: WeeklyDayPoint = {
      dateKey: dk,
      weekdayShortEn: WEEKDAY_SHORT_EN[dt.getDay()],
      weekdayShortUr: WEEKDAY_SHORT_UR[dt.getDay()],
      dayNumber: String(dt.getDate()),
      isToday: dk === todayKey,
      isFuture,
      hasRecord: summary.hasRecord,
      salahDone: summary.salah.done,
      salahTotal: summary.salah.total,
      sunnahDone: summary.sunnah.done,
      azkarDone: summary.azkar.done,
      quranPages: summary.quran.pages,
      deedsDone: summary.deeds.done,
      sadaqahDone: summary.sadaqah.done,
      specialDone: summary.special.done,
      overallPct: summary.overallPct,
    };
    days.push(point);

    if (!isFuture) possibleSalahSoFar += 5;
    if (summary.hasRecord) {
      recordedDaysCount++;
      totalSalahDone += summary.salah.done;
      possibleSalahRecorded += 5;
      totalSunnahDone += summary.sunnah.done;
      totalAzkarDone += summary.azkar.done;
      totalQuranPages += summary.quran.pages;
      totalQuranSurahs += summary.quran.surahs;
      totalQuranAyahs += summary.quran.ayahs;
      totalDeedsDone += summary.deeds.done;
      totalSadaqahDone += summary.sadaqah.done;
      totalSpecialDone += summary.special.done;
      pctSumRecorded += summary.overallPct;

      if (!bestDay || point.overallPct > bestDay.overallPct) {
        bestDay = point;
      }
    }
  }

  const areasToImprove: WeeklyReport['areasToImprove'] = [];
  if (recordedDaysCount > 0) {
    if (totalSalahDone < possibleSalahRecorded) {
      areasToImprove.push({
        key: 'salah',
        en: 'Farz Salah Consistency',
        ur: 'فرض نمازوں میں پابندی',
        detailEn: `${totalSalahDone}/${possibleSalahRecorded} logged on active days`,
        detailUr: `فعال دنوں میں ${totalSalahDone}/${possibleSalahRecorded} نمازیں درج ہوئیں`,
      });
    }
    if (totalAzkarDone === 0 && state.goals.trackAzkar) {
      areasToImprove.push({
        key: 'azkar',
        en: 'Daily Azkar',
        ur: 'روزمرہ اذکار',
        detailEn: 'No azkar completed yet this week',
        detailUr: 'اس ہفتے ابھی کوئی اذکار مکمل نہیں ہوئے',
      });
    }
    if (totalQuranPages === 0 && state.goals.trackQuran) {
      areasToImprove.push({
        key: 'quran',
        en: 'Quran Connection',
        ur: 'قرآنِ مجید سے تعلق',
        detailEn: 'Start gently with even a few Ayahs or half a page',
        detailUr: 'چند آیات یا آدھے صفحے سے آغاز کریں',
      });
    }
  }

  return {
    weekStartKey,
    weekEndKey,
    weekOffset,
    days,
    recordedDaysCount,
    totalSalahDone,
    possibleSalahRecorded,
    possibleSalahSoFar,
    totalSunnahDone,
    totalAzkarDone,
    totalQuranPages,
    totalQuranSurahs,
    totalQuranAyahs,
    totalDeedsDone,
    totalSadaqahDone,
    totalSpecialDone,
    avgOverallPct: recordedDaysCount > 0 ? Math.round(pctSumRecorded / recordedDaysCount) : 0,
    bestDay,
    areasToImprove: areasToImprove.slice(0, 3),
  };
}

function computeMonthStatsRaw(
  state: DeenJourneyState,
  year: number,
  monthIndex: number,
  todayKey: string
) {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstDow = new Date(year, monthIndex, 1).getDay(); // 0=Sun..6=Sat
  const leadingEmptySlots = firstDow === 0 ? 6 : firstDow - 1; // Mon=0..Sun=6
  const cells: MonthlyDayCell[] = [];
  let recordedDaysCount = 0;
  let pctSum = 0;
  let totalSalahDone = 0;
  let possibleSalahRecorded = 0;
  let totalSunnahDone = 0;
  let totalAzkarDone = 0;
  let totalQuranPages = 0;
  let totalQuranAyahs = 0;
  let totalDeedsDone = 0;
  let totalSadaqahDone = 0;
  let totalSpecialDone = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const dk = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const summary = computeDaySummary(state, dk);
    const isFuture = dk > todayKey;
    cells.push({
      dateKey: dk,
      dayNumber: d,
      isToday: dk === todayKey,
      isFuture,
      hasRecord: summary.hasRecord,
      overallPct: summary.overallPct,
      salahDone: summary.salah.done,
    });
    if (summary.hasRecord) {
      recordedDaysCount++;
      pctSum += summary.overallPct;
      totalSalahDone += summary.salah.done;
      possibleSalahRecorded += 5;
      totalSunnahDone += summary.sunnah.done;
      totalAzkarDone += summary.azkar.done;
      totalQuranPages += summary.quran.pages;
      totalQuranAyahs += summary.quran.ayahs;
      totalDeedsDone += summary.deeds.done;
      totalSadaqahDone += summary.sadaqah.done;
      totalSpecialDone += summary.special.done;
    }
  }

  return {
    daysInMonth,
    leadingEmptySlots,
    cells,
    recordedDaysCount,
    avgOverallPct: recordedDaysCount > 0 ? Math.round(pctSum / recordedDaysCount) : 0,
    totalSalahDone,
    possibleSalahRecorded,
    totalSunnahDone,
    totalAzkarDone,
    totalQuranPages,
    totalQuranAyahs,
    totalDeedsDone,
    totalSadaqahDone,
    totalSpecialDone,
  };
}

export function computeMonthlyReport(
  state: DeenJourneyState,
  monthOffset: number = 0,
  todayKey: string = toLocalDateKey()
): MonthlyReport {
  const base = parseLocalDateKey(todayKey);
  const target = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const year = target.getFullYear();
  const monthIndex = target.getMonth();
  const prevTarget = new Date(year, monthIndex - 1, 1);

  const currentStats = computeMonthStatsRaw(state, year, monthIndex, todayKey);
  const prevStats = computeMonthStatsRaw(state, prevTarget.getFullYear(), prevTarget.getMonth(), todayKey);

  const labelEn = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(target);
  const labelUr = new Intl.DateTimeFormat('ur-PK', { month: 'long', year: 'numeric' }).format(target);

  return {
    year,
    monthIndex,
    monthOffset,
    labelEn,
    labelUr,
    ...currentStats,
    prevMonthAvgPct: prevStats.recordedDaysCount > 0 ? prevStats.avgOverallPct : null,
    prevMonthRecordedDays: prevStats.recordedDaysCount,
  };
}

export interface MutationResult {
  nextState: DeenJourneyState;
  events: CelebrationEvent[];
}

function makeEventId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function putDayRecord(state: DeenJourneyState, dateKey: string, rec: DayRecord): DeenJourneyState {
  const days = { ...state.days };
  if (hasAnyActivity(rec)) {
    days[dateKey] = { ...rec, dateKey, updatedAt: Date.now() };
  } else {
    delete days[dateKey];
  }
  return { ...state, days };
}

function detectDailyGoalTransition(
  prevState: DeenJourneyState,
  nextState: DeenJourneyState,
  dateKey: string
): CelebrationEvent | null {
  const prev = computeDaySummary(prevState, dateKey);
  const next = computeDaySummary(nextState, dateKey);
  if ((!prev.salah.complete || !prev.coreGoalMet) && next.salah.complete && next.coreGoalMet) {
    return {
      id: makeEventId('goal'),
      level: 'daily_goal',
      labelEn: 'Daily core worship completed',
      labelUr: 'آج کی بنیادی عبادات مکمل',
      virtueEn: 'The most beloved deeds to Allah are those done consistently, even if they are few.',
      virtueUr: 'اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشہ کیا جائے، خواہ وہ تھوڑا ہی ہو۔',
      reference: 'Sahih al-Bukhari 6465',
      grading: 'Sahih',
    };
  }
  return null;
}

export function toggleFarzSalah(
  state: DeenJourneyState,
  dateKey: string,
  salahId: FarzSalahId
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const prevVal = Boolean(rec.salah[salahId]);
  const nextVal = !prevVal;
  const nextRec: DayRecord = { ...rec, salah: { ...rec.salah, [salahId]: nextVal } };
  const nextState = putDayRecord(state, dateKey, nextRec);
  const events: CelebrationEvent[] = [];

  if (!prevVal && nextVal) {
    const prevSum = computeDaySummary(state, dateKey);
    const nextSum = computeDaySummary(nextState, dateKey);
    const meta = getFarzSalahDisplayMeta(salahId, dateKey);
    const goalEv = detectDailyGoalTransition(state, nextState, dateKey);
    if (goalEv) {
      events.push({
        ...goalEv,
        category: 'salah',
        arabic: meta.virtue?.arabic,
        countLabel: `${nextSum.salah.done}/5 Faraiz`,
      });
    } else if (!prevSum.salah.complete && nextSum.salah.complete) {
      events.push({
        id: makeEventId('cat-salah'),
        level: 'category',
        category: 'salah',
        labelEn: 'All 5 Faraiz prayers completed today',
        labelUr: 'آج کی پانچوں فرض نمازیں مکمل',
        countLabel: '5/5 Faraiz',
        arabic: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ',
        translationEn: 'Guard strictly the obligatory prayers.',
        translationUr: 'تمام نمازوں کی پابندی کرو۔',
        reference: 'Quran 2:238',
        grading: 'Quran',
      });
    } else {
      events.push({
        id: makeEventId('salah'),
        level: 'item',
        category: 'salah',
        labelEn: `${meta.name.en} prayer completed`,
        labelUr: `${meta.name.ur} مکمل`,
        countLabel: `${meta.rakahs} Farz · ${nextSum.salah.done}/5`,
        arabic: meta.virtue?.arabic,
        translationEn: meta.virtue?.translation.en,
        translationUr: meta.virtue?.translation.ur,
        reference: meta.virtue ? `${meta.virtue.source} ${meta.virtue.reference}` : undefined,
        grading: meta.virtue?.grading,
      });
    }
  }
  return { nextState, events };
}

export function setSalahMode(
  state: DeenJourneyState,
  dateKey: string,
  salahId: FarzSalahId,
  mode: SalahMode
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  return putDayRecord(state, dateKey, {
    ...rec,
    salahMode: { ...rec.salahMode, [salahId]: mode },
  });
}

export function setSalahOnTime(
  state: DeenJourneyState,
  dateKey: string,
  salahId: FarzSalahId,
  onTime: boolean
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  return putDayRecord(state, dateKey, {
    ...rec,
    salahOnTime: { ...rec.salahOnTime, [salahId]: onTime },
  });
}

export function setConditionalApplicable(
  state: DeenJourneyState,
  dateKey: string,
  id: string,
  applicable: boolean
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  const nextApp = { ...rec.conditionalApplicable };
  const nextDone = { ...rec.conditionalDone };
  if (applicable) {
    nextApp[id] = true;
  } else {
    delete nextApp[id];
    delete nextDone[id];
  }
  return putDayRecord(state, dateKey, {
    ...rec,
    conditionalApplicable: nextApp,
    conditionalDone: nextDone,
  });
}

export function toggleConditionalDone(
  state: DeenJourneyState,
  dateKey: string,
  id: string
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  const nextDone = { ...rec.conditionalDone };
  const nextApp = { ...rec.conditionalApplicable };
  if (nextDone[id]) {
    delete nextDone[id];
  } else {
    nextApp[id] = true;
    nextDone[id] = true;
  }
  return putDayRecord(state, dateKey, {
    ...rec,
    conditionalApplicable: nextApp,
    conditionalDone: nextDone,
  });
}

export function setWitrTiming(
  state: DeenJourneyState,
  dateKey: string,
  timing: WitrTiming
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  return putDayRecord(state, dateKey, { ...rec, witrTiming: timing });
}

export function updateTahajjudNote(
  state: DeenJourneyState,
  dateKey: string,
  patch: Partial<TahajjudNote>
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  return putDayRecord(state, dateKey, {
    ...rec,
    tahajjudNote: {
      surah: (patch.surah ?? rec.tahajjudNote.surah).slice(0, 60),
      ayahRange: (patch.ayahRange ?? rec.tahajjudNote.ayahRange).slice(0, 40),
    },
  });
}

export function toggleSunnahPrayer(
  state: DeenJourneyState,
  dateKey: string,
  sunnahId: string,
  rakahs?: number
): MutationResult {
  const meta = SUNNAH_PRAYER_ITEMS.find((x) => x.id === sunnahId);
  const rec = getDayRecord(state, dateKey);
  const prevVal = Boolean(rec.sunnah[sunnahId]);
  const nextVal = !prevVal;
  const nextSunnah = { ...rec.sunnah };
  const nextRakahs = { ...rec.sunnahRakahs };

  if (nextVal) {
    nextSunnah[sunnahId] = true;
    const chosen = rakahs ?? meta?.defaultRakahs ?? (Number(meta?.rakahs) || 0);
    if (chosen > 0) nextRakahs[sunnahId] = chosen;
  } else {
    delete nextSunnah[sunnahId];
    delete nextRakahs[sunnahId];
  }

  let nextSadaqah = [...rec.sadaqahIds];
  if (sunnahId === 'nafl_duha') {
    if (nextVal && !nextSadaqah.includes('sd_duha')) nextSadaqah.push('sd_duha');
    if (!nextVal) nextSadaqah = nextSadaqah.filter((id) => id !== 'sd_duha');
  }

  const nextState = putDayRecord(state, dateKey, {
    ...rec,
    sunnah: nextSunnah,
    sunnahRakahs: nextRakahs,
    sadaqahIds: nextSadaqah,
  });
  const events: CelebrationEvent[] = [];

  if (!prevVal && nextVal && meta) {
    const prevSum = computeDaySummary(state, dateKey);
    const nextSum = computeDaySummary(nextState, dateKey);
    const performedRakahs = nextRakahs[sunnahId];
    const countLabel = performedRakahs
      ? `${performedRakahs} Rak‘ahs`
      : `${meta.rakahs} Rak‘ahs`;

    if (!prevSum.rawatib.complete && nextSum.rawatib.complete) {
      events.push({
        id: makeEventId('cat-rawatib'),
        level: 'category',
        category: 'sunnah',
        labelEn: 'All 12 Sunnah Rawatib completed',
        labelUr: 'بارہ رکعت سننِ مؤکدہ مکمل',
        countLabel: '12 Rak‘ahs',
        arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
        translationEn: 'A house will be built in Paradise for anyone who prays twelve rak‘ahs (Sunnah Rawatib) in a day and a night.',
        translationUr: 'جس نے دن اور رات میں بارہ رکعت (سننِ مؤکدہ) پڑھیں، اس کے لیے ان کے بدلے جنت میں ایک گھر بنایا جائے گا۔',
        reference: 'Sahih Muslim 728a',
        grading: 'Sahih',
      });
    } else {
      events.push({
        id: makeEventId('sunnah'),
        level: 'item',
        category: 'sunnah',
        labelEn: meta.name.en,
        labelUr: meta.name.ur,
        countLabel,
        arabic: meta.virtue.arabic,
        translationEn: meta.virtue.translation.en,
        translationUr: meta.virtue.translation.ur,
        virtueEn: 'Alhamdulillah! You have completed this Sunnah practice. May Allah grant you consistency and accept your efforts.',
        virtueUr: 'الحمد للہ! آپ نے یہ سنت عمل مکمل کیا۔ اللہ آپ کو استقامت عطا فرمائے اور آپ کی کوششیں قبول فرمائے۔',
        reference: `${meta.virtue.source} ${meta.virtue.reference}`,
        grading: meta.virtue.grading,
      });
    }
  }
  return { nextState, events };
}

export function setSunnahRakahCount(
  state: DeenJourneyState,
  dateKey: string,
  sunnahId: string,
  rakahs: number
): DeenJourneyState {
  const rec = getDayRecord(state, dateKey);
  const safeRakahs = Math.max(0, Math.min(40, Math.floor(rakahs)));
  if (safeRakahs === 0) return state;
  const nextRakahs = { ...rec.sunnahRakahs, [sunnahId]: safeRakahs };
  return putDayRecord(state, dateKey, { ...rec, sunnahRakahs: nextRakahs });
}

export function stepAzkarCount(
  state: DeenJourneyState,
  dateKey: string,
  itemId: string,
  delta: number
): MutationResult {
  const meta = AZKAR_ITEMS.find((a) => a.id === itemId);
  if (!meta) return { nextState: state, events: [] };

  const rec = getDayRecord(state, dateKey);
  const prevCount = rec.azkarCounts[itemId] ?? 0;
  const nextCount = Math.max(0, Math.min(meta.targetCount, prevCount + delta));
  if (nextCount === prevCount) return { nextState: state, events: [] };

  const nextCounts = { ...rec.azkarCounts };
  if (nextCount > 0) nextCounts[itemId] = nextCount;
  else delete nextCounts[itemId];

  const nextState = putDayRecord(state, dateKey, { ...rec, azkarCounts: nextCounts });
  const events: CelebrationEvent[] = [];

  if (prevCount < meta.targetCount && nextCount >= meta.targetCount) {
    const prevSum = computeDaySummary(state, dateKey);
    const nextSum = computeDaySummary(nextState, dateKey);
    const catDone =
      !prevSum.azkarByCategory[meta.category].complete &&
      nextSum.azkarByCategory[meta.category].complete;
    const catMeta = AZKAR_CATEGORIES.find((c) => c.id === meta.category);
    events.push({
      id: makeEventId(catDone ? `cat-azkar-${meta.category}` : 'azkar'),
      level: catDone ? 'category' : 'item',
      category: 'azkar',
      labelEn: catDone ? `${catMeta?.title.en ?? 'Azkar'} completed` : meta.title.en,
      labelUr: catDone ? `${catMeta?.title.ur ?? 'اذکار'} مکمل` : meta.title.ur,
      countLabel: `${meta.targetCount}/${meta.targetCount}`,
      arabic: meta.arabic,
      translationEn: meta.translation.en,
      translationUr: meta.translation.ur,
      virtueEn: meta.virtue?.en,
      virtueUr: meta.virtue?.ur,
      reference: `${meta.source} · ${meta.reference}`,
      grading: meta.grading,
    });
  }
  return { nextState, events };
}

export function completeAzkarItem(
  state: DeenJourneyState,
  dateKey: string,
  itemId: string
): MutationResult {
  const meta = AZKAR_ITEMS.find((a) => a.id === itemId);
  if (!meta) return { nextState: state, events: [] };
  const rec = getDayRecord(state, dateKey);
  const current = rec.azkarCounts[itemId] ?? 0;
  if (current >= meta.targetCount) {
    return stepAzkarCount(state, dateKey, itemId, -current);
  }
  return stepAzkarCount(state, dateKey, itemId, meta.targetCount - current);
}

export function resetAzkarItem(
  state: DeenJourneyState,
  dateKey: string,
  itemId: string
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const current = rec.azkarCounts[itemId] ?? 0;
  if (current === 0) return { nextState: state, events: [] };
  return stepAzkarCount(state, dateKey, itemId, -current);
}

export function updateQuranDayLog(
  state: DeenJourneyState,
  dateKey: string,
  patch: Partial<QuranDayLog>
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const prevQ = rec.quran;
  const nextQ: QuranDayLog = {
    pages: patch.pages !== undefined ? clampNonNegativeInt(patch.pages, 604) : prevQ.pages,
    surahs: patch.surahs !== undefined ? clampNonNegativeInt(patch.surahs, 114) : prevQ.surahs,
    ayahs: patch.ayahs !== undefined ? clampNonNegativeInt(patch.ayahs, 6236) : prevQ.ayahs,
    memorizedAyahs:
      patch.memorizedAyahs !== undefined
        ? clampNonNegativeInt(patch.memorizedAyahs, 6236)
        : prevQ.memorizedAyahs,
    recitation: patch.recitation !== undefined ? Boolean(patch.recitation) : prevQ.recitation,
    translation: patch.translation !== undefined ? Boolean(patch.translation) : prevQ.translation,
    tafsir: patch.tafsir !== undefined ? Boolean(patch.tafsir) : prevQ.tafsir,
    listening: patch.listening !== undefined ? Boolean(patch.listening) : prevQ.listening,
    wbwCounts: patch.wbwCounts ?? prevQ.wbwCounts,
    wbwWordsDone: patch.wbwWordsDone ?? prevQ.wbwWordsDone,
  };
  const nextState = putDayRecord(state, dateKey, { ...rec, quran: nextQ });
  const events: CelebrationEvent[] = [];

  const qGoal = Math.max(1, state.goals.quranPagesGoal || 2);
  const prevSum = computeDaySummary(state, dateKey);
  const nextSum = computeDaySummary(nextState, dateKey);
  const toggleTurnedOn =
    (!prevQ.recitation && nextQ.recitation) ||
    (!prevQ.translation && nextQ.translation) ||
    (!prevQ.tafsir && nextQ.tafsir) ||
    (!prevQ.listening && nextQ.listening);

  const quranHadith = {
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    translationEn: 'The best among you are those who learn the Quran and teach it.',
    translationUr: 'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔',
    reference: 'Sahih al-Bukhari 5027',
    grading: 'Sahih',
  };

  if (!prevSum.quran.complete && nextSum.quran.complete) {
    events.push({
      id: makeEventId('cat-quran'),
      level: 'category',
      category: 'quran',
      labelEn: 'Daily Quran Journey completed',
      labelUr: 'آج کا قرآنی سفر مکمل',
      countLabel: `${nextQ.pages} pages · ${nextQ.ayahs} ayahs`,
      ...quranHadith,
    });
  } else if (prevQ.pages < qGoal && nextQ.pages >= qGoal) {
    const goalEv = detectDailyGoalTransition(state, nextState, dateKey);
    events.push(
      goalEv ?? {
        id: makeEventId('quran-pages'),
        level: 'category',
        category: 'quran',
        labelEn: `Daily Quran goal reached`,
        labelUr: 'قرآن کا روزانہ ہدف مکمل',
        countLabel: `${nextQ.pages}/${qGoal} pages`,
        ...quranHadith,
      }
    );
  } else if (toggleTurnedOn) {
    events.push({
      id: makeEventId('quran-item'),
      level: 'item',
      category: 'quran',
      labelEn: 'Quran activity logged',
      labelUr: 'قرآنی عمل درج ہوگیا',
      countLabel: `${nextQ.pages} pages · ${nextQ.ayahs} ayahs`,
      ...quranHadith,
    });
  }
  return { nextState, events };
}

export function stepWbwWordCount(
  state: DeenJourneyState,
  dateKey: string,
  wordKey: string,
  wordArabic: string,
  wordMeaningEn: string,
  wordMeaningUr: string,
  delta: number
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const target = Math.max(1, state.goals.wbwTarget || 10);
  const prev = rec.quran.wbwCounts[wordKey] ?? 0;
  const next = Math.max(0, Math.min(target, prev + delta));
  if (next === prev) return { nextState: state, events: [] };

  const wbwCounts = { ...rec.quran.wbwCounts };
  if (next > 0) wbwCounts[wordKey] = next;
  else delete wbwCounts[wordKey];

  const doneSet = new Set(rec.quran.wbwWordsDone);
  if (next >= target) doneSet.add(wordKey);
  else doneSet.delete(wordKey);

  const nextState = putDayRecord(state, dateKey, {
    ...rec,
    quran: { ...rec.quran, wbwCounts, wbwWordsDone: Array.from(doneSet) },
  });
  const events: CelebrationEvent[] = [];

  if (prev < target && next >= target) {
    events.push({
      id: makeEventId('wbw'),
      level: 'item',
      category: 'quran',
      labelEn: 'Word practice completed',
      labelUr: 'لفظ کی مشق مکمل',
      countLabel: `${target}/${target} (personal target)`,
      arabic: wordArabic,
      translationEn: wordMeaningEn,
      translationUr: wordMeaningUr,
      virtueEn: 'Personal repetition targets support reflection and memory (not an obligatory count).',
      virtueUr: 'ذاتی تکرار کا ہدف یاد دہانی اور فہم کے لیے ہے (یہ کوئی فرض تعداد نہیں)۔',
      reference: 'Sahih al-Bukhari 5027',
      grading: 'Sahih',
    });
  }
  return { nextState, events };
}

export function toggleSadaqahItem(
  state: DeenJourneyState,
  dateKey: string,
  sadaqahId: string
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const has = rec.sadaqahIds.includes(sadaqahId);
  const nextIds = has
    ? rec.sadaqahIds.filter((id) => id !== sadaqahId)
    : [...rec.sadaqahIds, sadaqahId];

  const nextSunnah = { ...rec.sunnah };
  const nextRakahs = { ...rec.sunnahRakahs };
  if (sadaqahId === 'sd_duha') {
    if (!has) {
      nextSunnah['nafl_duha'] = true;
      nextRakahs['nafl_duha'] = nextRakahs['nafl_duha'] || 2;
    } else {
      delete nextSunnah['nafl_duha'];
      delete nextRakahs['nafl_duha'];
    }
  }

  const nextState = putDayRecord(state, dateKey, {
    ...rec,
    sadaqahIds: nextIds,
    sunnah: nextSunnah,
    sunnahRakahs: nextRakahs,
  });
  const events: CelebrationEvent[] = [];

  if (!has) {
    const meta = SADAQAH_EXAMPLES.find((s) => s.id === sadaqahId);
    events.push({
      id: makeEventId('sadaqah'),
      level: sadaqahId === 'sd_duha' ? 'category' : 'item',
      category: 'sadaqah',
      labelEn: meta?.title.en ?? 'Daily Sadaqah logged',
      labelUr: meta?.title.ur ?? 'روزانہ صدقہ درج ہوگیا',
      arabic: meta?.arabic,
      translationEn: meta?.description.en,
      translationUr: meta?.description.ur,
      reference: meta?.reference,
      grading: 'Sahih',
    });
  }
  return { nextState, events };
}

export function toggleGoodDeed(
  state: DeenJourneyState,
  dateKey: string,
  deedId: string
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const has = rec.goodDeedIds.includes(deedId);
  const nextIds = has
    ? rec.goodDeedIds.filter((id) => id !== deedId)
    : [...rec.goodDeedIds, deedId];

  const nextState = putDayRecord(state, dateKey, { ...rec, goodDeedIds: nextIds });
  const events: CelebrationEvent[] = [];

  if (!has) {
    const prevSum = computeDaySummary(state, dateKey);
    const nextSum = computeDaySummary(nextState, dateKey);
    const defaultMeta = DEFAULT_GOOD_DEEDS.find((d) => d.id === deedId);
    const customMeta = state.customGoodDeeds.find((d) => d.id === deedId);
    const isGoal = !prevSum.deeds.complete && nextSum.deeds.complete;
    events.push({
      id: makeEventId(isGoal ? 'cat-deeds' : 'deed'),
      level: isGoal ? 'category' : 'item',
      category: 'deeds',
      labelEn: isGoal
        ? 'Daily Good Deeds goal reached'
        : defaultMeta?.title.en ?? customMeta?.title ?? 'Good deed logged',
      labelUr: isGoal
        ? 'آج کے نیک اعمال کا ہدف پورا'
        : defaultMeta?.title.ur ?? customMeta?.title ?? 'نیک عمل درج ہوگیا',
      countLabel: `${nextSum.deeds.done}/${nextSum.deeds.total}`,
      virtueEn: 'Keep practicing kindness sincerely and ask Allah for acceptance.',
      virtueUr: 'اخلاص کے ساتھ نیکی جاری رکھیں اور اللہ سے قبولیت کی دعا کریں۔',
    });
  }
  return { nextState, events };
}

export function toggleSpecialWorship(
  state: DeenJourneyState,
  dateKey: string,
  specialId: string
): MutationResult {
  const rec = getDayRecord(state, dateKey);
  const has = rec.specialWorshipIds.includes(specialId);
  const nextIds = has
    ? rec.specialWorshipIds.filter((id) => id !== specialId)
    : [...rec.specialWorshipIds, specialId];

  const nextState = putDayRecord(state, dateKey, { ...rec, specialWorshipIds: nextIds });
  const events: CelebrationEvent[] = [];

  if (!has) {
    const meta = SPECIAL_WORSHIP_ITEMS.find((x) => x.id === specialId);
    events.push({
      id: makeEventId('special'),
      level: 'item',
      category: 'special',
      labelEn: meta?.title.en ?? 'Worship logged',
      labelUr: meta?.title.ur ?? 'عبادت درج ہوگئی',
      arabic: meta?.arabic,
      translationEn: meta?.virtue?.translation.en ?? meta?.subtitle.en,
      translationUr: meta?.virtue?.translation.ur ?? meta?.subtitle.ur,
      reference: meta?.reference,
      grading: meta?.grading,
    });
  }
  return { nextState, events };
}

export function addCustomGoodDeed(state: DeenJourneyState, title: string): DeenJourneyState {
  const trimmed = title.trim().slice(0, 80);
  if (!trimmed) return state;
  return {
    ...state,
    customGoodDeeds: [
      ...state.customGoodDeeds,
      { id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, title: trimmed, createdAt: Date.now() },
    ],
  };
}

export function deleteCustomGoodDeed(state: DeenJourneyState, id: string): DeenJourneyState {
  return { ...state, customGoodDeeds: state.customGoodDeeds.filter((item) => item.id !== id) };
}

export function updateGoals(state: DeenJourneyState, patch: Partial<DeenJourneyGoals>): DeenJourneyState {
  return {
    ...state,
    goals: {
      ...state.goals,
      ...patch,
      quranPagesGoal: Math.max(1, Math.min(30, patch.quranPagesGoal ?? state.goals.quranPagesGoal)),
      goodDeedsGoal: Math.max(1, Math.min(15, patch.goodDeedsGoal ?? state.goals.goodDeedsGoal)),
      wbwTarget: Math.max(1, Math.min(50, patch.wbwTarget ?? state.goals.wbwTarget)),
    },
  };
}

export function updateReminderPrefs(
  state: DeenJourneyState,
  patch: Partial<ReminderPrefs>
): DeenJourneyState {
  return { ...state, reminders: { ...state.reminders, ...patch } };
}

export function setAzkarContentLang(
  state: DeenJourneyState,
  lang: AzkarContentLang
): DeenJourneyState {
  return { ...state, azkarContentLang: lang };
}

export function setAzkarTranslationEnabled(
  state: DeenJourneyState,
  enabled: boolean
): DeenJourneyState {
  return { ...state, azkarTranslationEnabled: enabled };
}

export function resetDayOnly(state: DeenJourneyState, dateKey: string): DeenJourneyState {
  if (!state.days[dateKey]) return state;
  const nextDays = { ...state.days };
  delete nextDays[dateKey];
  return { ...state, days: nextDays };
}

// ---------------------------------------------------------------------------
// Reactive localStorage-backed store
// ---------------------------------------------------------------------------

let memoryState: DeenJourneyState | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): DeenJourneyState {
  try {
    if (typeof localStorage === 'undefined') return createInitialState();
    const raw = localStorage.getItem(DEEN_JOURNEY_STORAGE_KEY);
    if (!raw) return createInitialState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

export function getDeenJourneySnapshot(): DeenJourneyState {
  if (!memoryState) memoryState = readFromStorage();
  return memoryState;
}

export function commitDeenJourneyState(next: DeenJourneyState): void {
  memoryState = next;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(DEEN_JOURNEY_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota errors safely
  }
  listeners.forEach((cb) => cb());
}

export function subscribeDeenJourney(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = (ev: StorageEvent) => {
    if (ev.key === DEEN_JOURNEY_STORAGE_KEY) {
      memoryState = readFromStorage();
      cb();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    listeners.delete(cb);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

const SERVER_SNAPSHOT: DeenJourneyState = createInitialState();

function getServerSnapshot(): DeenJourneyState {
  return SERVER_SNAPSHOT;
}

export function useDeenJourneyStore(): [DeenJourneyState, (next: DeenJourneyState) => void] {
  const state = useSyncExternalStore(
    subscribeDeenJourney,
    getDeenJourneySnapshot,
    getServerSnapshot
  );
  return [state, commitDeenJourneyState];
}
