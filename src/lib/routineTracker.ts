import { useCallback, useSyncExternalStore } from 'react';

export const ROUTINE_STORAGE_KEY = 'alnoor:routine-v1';
const LEGACY_HABITS_KEY = 'alnoor:habits';

export type ReminderRepeat = 'once' | 'daily' | 'weekdays';

export interface RoutineReminderConfig {
  enabled: boolean;
  time: string; // HH:mm
  repeat: ReminderRepeat;
  weekdays: number[]; // 0 = Mon .. 6 = Sun
  snoozedUntil?: number | null; // epoch ms
  lastTriggeredKey?: string | null; // YYYY-MM-DD|HH:mm to prevent duplicate fires
}

export interface RoutineTask {
  id: string;
  title: string;
  description: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime: string; // '' or HH:mm
  completed: boolean;
  completedDate: string | null; // YYYY-MM-DD when marked completed
  completedAt: number | null;
  postponedFrom?: string | null;
  reminder?: RoutineReminderConfig;
  goalId?: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface RoutineHabit {
  id: string;
  title: string;
  description: string;
  scheduleType: 'daily' | 'custom';
  weekdays: number[]; // 0 = Mon .. 6 = Sun
  paused: boolean;
  reminder?: RoutineReminderConfig;
  goalId?: string | null;
  completionDates: string[]; // unique sorted YYYY-MM-DD dates
  presetKey?: string | null;
  createdAt: number;
  updatedAt: number;
}

export type GoalStatus = 'active' | 'paused' | 'completed';

export interface RoutineGoal {
  id: string;
  title: string;
  description: string;
  startDate: string; // YYYY-MM-DD
  targetDate: string; // YYYY-MM-DD
  status: GoalStatus;
  linkedTaskIds: string[];
  linkedHabitIds: string[];
  templateKey?: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface RoutineNotificationSettings {
  enabled: boolean;
  soundEnabled: boolean;
}

export interface MigratedLegacySummary {
  prayerDays: number;
  quranDays: number;
  sadaqahDays: number;
}

export interface RoutineState {
  version: 1;
  onboardingDone: boolean;
  migratedLegacy: boolean;
  migratedSummary?: MigratedLegacySummary | null;
  notificationSettings: RoutineNotificationSettings;
  tasks: RoutineTask[];
  habits: RoutineHabit[];
  goals: RoutineGoal[];
}

export const STREAK_MILESTONES = [3, 7, 14, 30] as const;

// ---------------------------------------------------------------------------
// Timezone-safe Local Date & Weekday Helpers (0 = Monday .. 6 = Sunday)
// ---------------------------------------------------------------------------
export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isValidDateKey(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function parseLocalDateKey(dateKey: string): Date {
  if (!isValidDateKey(dateKey)) return new Date();
  const [y, m, d] = dateKey.split('-').map(Number);
  // Anchor at local noon to stay immune to DST transitions
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const d = parseLocalDateKey(dateKey);
  d.setDate(d.getDate() + deltaDays);
  return toLocalDateKey(d);
}

/**
 * Returns 0 for Monday, 1 for Tuesday, ..., 6 for Sunday.
 */
export function getMondayWeekdayIndex(dateOrKey: Date | string): number {
  const d = typeof dateOrKey === 'string' ? parseLocalDateKey(dateOrKey) : dateOrKey;
  return (d.getDay() + 6) % 7;
}

export function getTimeOfDayGreeting(lang: 'en' | 'ur' | 'roman', now: Date = new Date()): string {
  const hour = now.getHours();
  if (hour < 12) {
    return lang === 'ur' ? 'صبح بخیر' : 'Good Morning';
  }
  if (hour < 17) {
    return lang === 'ur' ? 'سہ پہر بخیر' : 'Good Afternoon';
  }
  return lang === 'ur' ? 'شام بخیر' : 'Good Evening';
}

export function formatReadableDate(dateKey: string, lang: 'en' | 'ur' | 'roman'): {
  weekday: string;
  dateText: string;
} {
  const d = parseLocalDateKey(dateKey);
  const locale = lang === 'ur' ? 'ur-PK' : 'en-US';
  try {
    return {
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(d),
      dateText: new Intl.DateTimeFormat(locale, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(d),
    };
  } catch {
    return {
      weekday: d.toDateString(),
      dateText: dateKey,
    };
  }
}

export function formatTimeDisplay(hhmm: string | undefined | null, lang: 'en' | 'ur' | 'roman'): string {
  if (!hhmm || !/^([01]\d|2[0-3]):([0-5]\d)$/.test(hhmm)) return '';
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? (lang === 'ur' ? 'شام' : 'PM') : lang === 'ur' ? 'صبح' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getWeekDateKeys(anchorDateKey: string, weekOffset = 0): string[] {
  const anchorMonOffset = -getMondayWeekdayIndex(anchorDateKey) + weekOffset * 7;
  const mondayKey = addDaysToDateKey(anchorDateKey, anchorMonOffset);
  return Array.from({ length: 7 }, (_, i) => addDaysToDateKey(mondayKey, i));
}

export interface MonthCalendarCell {
  dateKey: string;
  dayNumber: number;
  inMonth: boolean;
}

export function getMonthCalendarCells(year: number, monthIndex: number): MonthCalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, monthIndex + 1, 0, 12, 0, 0, 0).getDate();
  const leadingBlanks = getMondayWeekdayIndex(firstDay);
  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
  const cells: MonthCalendarCell[] = [];

  for (let i = 0; i < totalCells; i += 1) {
    const dayOffset = i - leadingBlanks;
    const cellDate = new Date(year, monthIndex, 1 + dayOffset, 12, 0, 0, 0);
    cells.push({
      dateKey: toLocalDateKey(cellDate),
      dayNumber: cellDate.getDate(),
      inMonth: dayOffset >= 0 && dayOffset < daysInMonth,
    });
  }
  return cells;
}

export function createEntityId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

// ---------------------------------------------------------------------------
// Default State & Idempotent Legacy Migration
// ---------------------------------------------------------------------------
interface LegacyDayHabitLog {
  prayers?: unknown;
  pages?: unknown;
  sadaqah?: unknown;
  amount?: unknown;
}

export function createEmptyRoutineState(): RoutineState {
  return {
    version: 1,
    onboardingDone: false,
    migratedLegacy: false,
    migratedSummary: null,
    notificationSettings: {
      enabled: true,
      soundEnabled: true,
    },
    tasks: [],
    habits: [],
    goals: [],
  };
}

function dedupeSortedDates(dates: string[]): string[] {
  return Array.from(new Set(dates.filter(isValidDateKey))).sort();
}

function migrateLegacyHabitsIfNeeded(): RoutineState {
  const base = createEmptyRoutineState();
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return base;
  }

  let legacyRaw: string | null = null;
  try {
    legacyRaw = localStorage.getItem(LEGACY_HABITS_KEY);
  } catch {
    return base;
  }
  if (!legacyRaw) return base;

  let parsed: Record<string, LegacyDayHabitLog> | null = null;
  try {
    const rawJson = JSON.parse(legacyRaw);
    if (rawJson && typeof rawJson === 'object' && !Array.isArray(rawJson)) {
      parsed = rawJson as Record<string, LegacyDayHabitLog>;
    }
  } catch {
    return base;
  }

  if (!parsed) return base;

  const prayerDates: string[] = [];
  const quranDates: string[] = [];
  const sadaqahDates: string[] = [];

  for (const [dateKey, entry] of Object.entries(parsed)) {
    if (!isValidDateKey(dateKey) || !entry || typeof entry !== 'object') continue;
    const prayers = Array.isArray(entry.prayers)
      ? entry.prayers.filter((p): p is string => typeof p === 'string')
      : [];
    const pages = typeof entry.pages === 'number' && Number.isFinite(entry.pages) ? entry.pages : 0;
    const sadaqah = entry.sadaqah === true;

    if (prayers.length >= 5) {
      prayerDates.push(dateKey);
    }
    if (pages > 0) {
      quranDates.push(dateKey);
    }
    if (sadaqah) {
      sadaqahDates.push(dateKey);
    }
  }

  const migratedHabits: RoutineHabit[] = [];
  const nowTs = Date.now();

  if (prayerDates.length > 0) {
    migratedHabits.push({
      id: 'migrated-daily-prayers',
      title: 'Five Daily Prayers',
      description: 'Migrated from your previous Daily Prayer logs',
      scheduleType: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      paused: false,
      completionDates: dedupeSortedDates(prayerDates),
      presetKey: 'migrated-prayers',
      createdAt: nowTs,
      updatedAt: nowTs,
    });
  }

  if (quranDates.length > 0) {
    migratedHabits.push({
      id: 'migrated-quran-reading',
      title: 'Quran Reading',
      description: 'Migrated from your previous Quran reading logs',
      scheduleType: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      paused: false,
      completionDates: dedupeSortedDates(quranDates),
      presetKey: 'quran-reading',
      createdAt: nowTs,
      updatedAt: nowTs,
    });
  }

  if (sadaqahDates.length > 0) {
    migratedHabits.push({
      id: 'migrated-good-deeds',
      title: 'Good Deeds & Sadaqah',
      description: 'Migrated from your previous good deeds / Sadaqah logs',
      scheduleType: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      paused: false,
      completionDates: dedupeSortedDates(sadaqahDates),
      presetKey: 'migrated-sadaqah',
      createdAt: nowTs,
      updatedAt: nowTs,
    });
  }

  const hasMigratedAnything = migratedHabits.length > 0;
  return {
    ...base,
    onboardingDone: hasMigratedAnything,
    migratedLegacy: true,
    migratedSummary: hasMigratedAnything
      ? {
          prayerDays: prayerDates.length,
          quranDays: quranDates.length,
          sadaqahDays: sadaqahDates.length,
        }
      : null,
    habits: migratedHabits,
  };
}

function sanitizeWeekdays(input: unknown): number[] {
  if (!Array.isArray(input)) return [0, 1, 2, 3, 4, 5, 6];
  const valid = Array.from(
    new Set(input.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 6))
  ).sort((a, b) => a - b);
  return valid.length > 0 ? valid : [0, 1, 2, 3, 4, 5, 6];
}

function sanitizeReminder(raw: unknown): RoutineReminderConfig | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const r = raw as Partial<RoutineReminderConfig>;
  const time = typeof r.time === 'string' && /^([01]\d|2[0-3]):([0-5]\d)$/.test(r.time) ? r.time : '09:00';
  const repeat: ReminderRepeat =
    r.repeat === 'once' || r.repeat === 'daily' || r.repeat === 'weekdays' ? r.repeat : 'daily';
  return {
    enabled: Boolean(r.enabled),
    time,
    repeat,
    weekdays: sanitizeWeekdays(r.weekdays),
    snoozedUntil: typeof r.snoozedUntil === 'number' ? r.snoozedUntil : null,
    lastTriggeredKey: typeof r.lastTriggeredKey === 'string' ? r.lastTriggeredKey : null,
  };
}

export function normalizeRoutineState(raw: unknown): RoutineState {
  if (!raw || typeof raw !== 'object') return createEmptyRoutineState();
  const obj = raw as Partial<RoutineState>;
  const tasks: RoutineTask[] = Array.isArray(obj.tasks)
    ? obj.tasks
        .filter((t): t is RoutineTask => Boolean(t && typeof t === 'object' && typeof t.title === 'string'))
        .map((t) => ({
          id: typeof t.id === 'string' ? t.id : createEntityId('task'),
          title: t.title.trim(),
          description: typeof t.description === 'string' ? t.description : '',
          scheduledDate: isValidDateKey(t.scheduledDate) ? t.scheduledDate : toLocalDateKey(),
          scheduledTime:
            typeof t.scheduledTime === 'string' && /^([01]\d|2[0-3]):([0-5]\d)$/.test(t.scheduledTime)
              ? t.scheduledTime
              : '',
          completed: Boolean(t.completed),
          completedDate: isValidDateKey(t.completedDate) ? t.completedDate : null,
          completedAt: typeof t.completedAt === 'number' ? t.completedAt : null,
          postponedFrom: isValidDateKey(t.postponedFrom) ? t.postponedFrom : null,
          reminder: sanitizeReminder(t.reminder),
          goalId: typeof t.goalId === 'string' ? t.goalId : null,
          createdAt: typeof t.createdAt === 'number' ? t.createdAt : Date.now(),
          updatedAt: typeof t.updatedAt === 'number' ? t.updatedAt : Date.now(),
        }))
    : [];

  const habits: RoutineHabit[] = Array.isArray(obj.habits)
    ? obj.habits
        .filter((h): h is RoutineHabit => Boolean(h && typeof h === 'object' && typeof h.title === 'string'))
        .map((h) => ({
          id: typeof h.id === 'string' ? h.id : createEntityId('habit'),
          title: h.title.trim(),
          description: typeof h.description === 'string' ? h.description : '',
          scheduleType: h.scheduleType === 'custom' ? 'custom' : 'daily',
          weekdays:
            h.scheduleType === 'custom' ? sanitizeWeekdays(h.weekdays) : [0, 1, 2, 3, 4, 5, 6],
          paused: Boolean(h.paused),
          reminder: sanitizeReminder(h.reminder),
          goalId: typeof h.goalId === 'string' ? h.goalId : null,
          completionDates: dedupeSortedDates(Array.isArray(h.completionDates) ? h.completionDates : []),
          presetKey: typeof h.presetKey === 'string' ? h.presetKey : null,
          createdAt: typeof h.createdAt === 'number' ? h.createdAt : Date.now(),
          updatedAt: typeof h.updatedAt === 'number' ? h.updatedAt : Date.now(),
        }))
    : [];

  const goals: RoutineGoal[] = Array.isArray(obj.goals)
    ? obj.goals
        .filter((g): g is RoutineGoal => Boolean(g && typeof g === 'object' && typeof g.title === 'string'))
        .map((g) => ({
          id: typeof g.id === 'string' ? g.id : createEntityId('goal'),
          title: g.title.trim(),
          description: typeof g.description === 'string' ? g.description : '',
          startDate: isValidDateKey(g.startDate) ? g.startDate : toLocalDateKey(),
          targetDate: isValidDateKey(g.targetDate)
            ? g.targetDate
            : addDaysToDateKey(toLocalDateKey(), 14),
          status:
            g.status === 'paused' || g.status === 'completed' ? g.status : 'active',
          linkedTaskIds: Array.isArray(g.linkedTaskIds)
            ? Array.from(new Set(g.linkedTaskIds.filter((id): id is string => typeof id === 'string')))
            : [],
          linkedHabitIds: Array.from(
            new Set(
              (Array.isArray(g.linkedHabitIds) ? g.linkedHabitIds : []).filter(
                (id): id is string => typeof id === 'string'
              )
            )
          ),
          templateKey: typeof g.templateKey === 'string' ? g.templateKey : null,
          createdAt: typeof g.createdAt === 'number' ? g.createdAt : Date.now(),
          updatedAt: typeof g.updatedAt === 'number' ? g.updatedAt : Date.now(),
        }))
    : [];

  return {
    version: 1,
    onboardingDone: Boolean(obj.onboardingDone),
    migratedLegacy: Boolean(obj.migratedLegacy),
    migratedSummary: obj.migratedSummary ?? null,
    notificationSettings: {
      enabled: obj.notificationSettings?.enabled ?? true,
      soundEnabled: obj.notificationSettings?.soundEnabled ?? true,
    },
    tasks,
    habits,
    goals,
  };
}

const storeListeners = new Set<() => void>();
let cachedRoutineState: RoutineState | null = null;
const SERVER_EMPTY_ROUTINE_STATE: RoutineState = createEmptyRoutineState();
let storageListenerAttached = false;

function ensureStorageListener() {
  if (storageListenerAttached || typeof window === 'undefined') return;
  storageListenerAttached = true;
  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === ROUTINE_STORAGE_KEY) {
      cachedRoutineState = loadRoutineStateFromStorage();
      storeListeners.forEach((listener) => listener());
    }
  });
}

function loadRoutineStateFromStorage(): RoutineState {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return createEmptyRoutineState();
  }
  try {
    const raw = localStorage.getItem(ROUTINE_STORAGE_KEY);
    if (raw) {
      return normalizeRoutineState(JSON.parse(raw));
    }
  } catch {
    // fallback to migration
  }
  const migrated = migrateLegacyHabitsIfNeeded();
  try {
    localStorage.setItem(ROUTINE_STORAGE_KEY, JSON.stringify(migrated));
  } catch {
    // ignore quota error
  }
  return migrated;
}

export function loadRoutineState(): RoutineState {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return SERVER_EMPTY_ROUTINE_STATE;
  }
  if (!cachedRoutineState) {
    cachedRoutineState = loadRoutineStateFromStorage();
  }
  return cachedRoutineState;
}

export function saveRoutineState(next: RoutineState): void {
  const normalized = normalizeRoutineState(next);
  cachedRoutineState = normalized;
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ROUTINE_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // ignore quota error
    }
  }
  storeListeners.forEach((listener) => listener());
}

export function updateRoutineState(updater: (prev: RoutineState) => RoutineState): RoutineState {
  const current = loadRoutineState();
  const next = normalizeRoutineState(updater(current));
  saveRoutineState(next);
  return next;
}

function subscribeRoutineStore(listener: () => void): () => void {
  ensureStorageListener();
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

function getRoutineSnapshot(): RoutineState {
  return loadRoutineState();
}

function getRoutineServerSnapshot(): RoutineState {
  return SERVER_EMPTY_ROUTINE_STATE;
}

export function useRoutineStore() {
  const state = useSyncExternalStore(
    subscribeRoutineStore,
    getRoutineSnapshot,
    getRoutineServerSnapshot
  );

  const update = useCallback(
    (updater: RoutineState | ((prev: RoutineState) => RoutineState)) => {
      const current = loadRoutineState();
      const candidate = typeof updater === 'function' ? updater(current) : updater;
      saveRoutineState(candidate);
    },
    []
  );

  return [state, update] as const;
}

// ---------------------------------------------------------------------------
// Scheduling, Streak, Goal & Analytics Math (Pure & Deterministic)
// ---------------------------------------------------------------------------
export function isHabitScheduledOnDate(habit: RoutineHabit, dateKey: string): boolean {
  if (habit.paused) return false;
  if (habit.scheduleType === 'daily') return true;
  const weekday = getMondayWeekdayIndex(dateKey);
  return habit.weekdays.includes(weekday);
}

/**
 * Evaluates whether a habit is scheduled on a weekday index regardless of paused flag
 * (used for historical streak checks or editing).
 */
export function isHabitScheduledDayPattern(habit: RoutineHabit, dateKey: string): boolean {
  if (habit.scheduleType === 'daily') return true;
  return habit.weekdays.includes(getMondayWeekdayIndex(dateKey));
}

export function computeHabitStreak(
  habit: RoutineHabit,
  todayKey: string = toLocalDateKey()
): {
  currentStreak: number;
  bestStreak: number;
  milestone: number | null;
  nextMilestone: number;
} {
  const doneSet = new Set(habit.completionDates);

  // Current streak walking backwards from today, skipping unscheduled weekdays.
  // If today IS scheduled and not yet checked off, keep streak from yesterday alive until midnight.
  let currentStreak = 0;
  for (let i = 0; i < 730; i += 1) {
    const key = addDaysToDateKey(todayKey, -i);
    const scheduled = isHabitScheduledDayPattern(habit, key);
    if (!scheduled) {
      continue;
    }
    if (doneSet.has(key)) {
      currentStreak += 1;
    } else if (i === 0) {
      // Today is scheduled & pending; check prior scheduled days without zeroing streak yet
      continue;
    } else {
      break;
    }
  }

  // Compute historical best streak across all recorded dates
  let bestStreak = currentStreak;
  if (habit.completionDates.length > 0) {
    const sorted = [...habit.completionDates].sort();
    const earliest = sorted[0];
    let run = 0;
    let cursor = earliest;
    for (let guard = 0; guard < 1100 && cursor <= todayKey; guard += 1) {
      if (isHabitScheduledDayPattern(habit, cursor)) {
        if (doneSet.has(cursor)) {
          run += 1;
          if (run > bestStreak) bestStreak = run;
        } else if (cursor !== todayKey) {
          run = 0;
        }
      }
      cursor = addDaysToDateKey(cursor, 1);
    }
  }

  const achieved = STREAK_MILESTONES.filter((m) => currentStreak >= m);
  const milestone = achieved.length > 0 ? achieved[achieved.length - 1] : null;
  const nextMilestone = STREAK_MILESTONES.find((m) => m > currentStreak) ?? 30;

  return { currentStreak, bestStreak, milestone, nextMilestone };
}

export interface DailySummary {
  dateKey: string;
  tasksTotal: number;
  tasksCompleted: number;
  tasksRemaining: number;
  habitsTotal: number;
  habitsCompleted: number;
  habitsRemaining: number;
  totalItems: number;
  completedItems: number;
  remainingItems: number;
  percentage: number;
  dueTasks: RoutineTask[];
  overdueIncompleteTasks: RoutineTask[];
  dueHabits: RoutineHabit[];
}

export function computeDailySummary(
  state: RoutineState,
  dateKey: string = toLocalDateKey()
): DailySummary {
  const dueTasks = state.tasks.filter((t) => t.scheduledDate === dateKey);
  const overdueIncompleteTasks = state.tasks.filter(
    (t) => !t.completed && t.scheduledDate < dateKey
  );
  const dueHabits = state.habits.filter((h) => isHabitScheduledOnDate(h, dateKey));

  const tasksTotal = dueTasks.length;
  const tasksCompleted = dueTasks.filter((t) => t.completed).length;
  const tasksRemaining = tasksTotal - tasksCompleted;

  const habitsTotal = dueHabits.length;
  const habitsCompleted = dueHabits.filter((h) => h.completionDates.includes(dateKey)).length;
  const habitsRemaining = habitsTotal - habitsCompleted;

  const totalItems = tasksTotal + habitsTotal;
  const completedItems = tasksCompleted + habitsCompleted;
  const remainingItems = totalItems - completedItems;
  const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return {
    dateKey,
    tasksTotal,
    tasksCompleted,
    tasksRemaining,
    habitsTotal,
    habitsCompleted,
    habitsRemaining,
    totalItems,
    completedItems,
    remainingItems,
    percentage,
    dueTasks,
    overdueIncompleteTasks,
    dueHabits,
  };
}

export interface GoalProgressResult {
  percentage: number;
  completedUnits: number;
  totalUnits: number;
  completedTasks: number;
  totalTasks: number;
  completedHabitDays: number;
  expectedHabitDays: number;
}

export function computeGoalProgress(
  goal: RoutineGoal,
  state: RoutineState
): GoalProgressResult {
  const taskSet = new Set(goal.linkedTaskIds);
  const habitSet = new Set(goal.linkedHabitIds);

  const linkedTasks = state.tasks.filter((t) => taskSet.has(t.id) || t.goalId === goal.id);
  const linkedHabits = state.habits.filter((h) => habitSet.has(h.id) || h.goalId === goal.id);

  const totalTasks = linkedTasks.length;
  const completedTasks = linkedTasks.filter((t) => t.completed).length;

  let expectedHabitDays = 0;
  let completedHabitDays = 0;

  if (linkedHabits.length > 0) {
    const start = goal.startDate <= goal.targetDate ? goal.startDate : goal.targetDate;
    const end = goal.targetDate >= goal.startDate ? goal.targetDate : goal.startDate;
    for (const habit of linkedHabits) {
      const doneSet = new Set(habit.completionDates);
      let cursor = start;
      for (let guard = 0; guard < 366 && cursor <= end; guard += 1) {
        if (isHabitScheduledDayPattern(habit, cursor)) {
          expectedHabitDays += 1;
          if (doneSet.has(cursor)) {
            completedHabitDays += 1;
          }
        }
        cursor = addDaysToDateKey(cursor, 1);
      }
    }
  }

  const totalUnits = totalTasks + expectedHabitDays;
  const completedUnits = completedTasks + completedHabitDays;

  let percentage = 0;
  if (goal.status === 'completed' && totalUnits === 0) {
    percentage = 100;
  } else if (totalUnits > 0) {
    percentage = Math.min(100, Math.round((completedUnits / totalUnits) * 100));
  }

  return {
    percentage,
    completedUnits,
    totalUnits,
    completedTasks,
    totalTasks,
    completedHabitDays,
    expectedHabitDays,
  };
}

export interface DayAnalyticsSnapshot {
  dateKey: string;
  tasksScheduled: number;
  tasksCompleted: number;
  habitsScheduled: number;
  habitsCompleted: number;
  totalScheduled: number;
  totalCompleted: number;
  percentage: number;
}

export function computeDaySnapshot(state: RoutineState, dateKey: string): DayAnalyticsSnapshot {
  const tasksForDay = state.tasks.filter(
    (t) => t.scheduledDate === dateKey || (t.completed && t.completedDate === dateKey)
  );
  const tasksScheduled = tasksForDay.length;
  const tasksCompleted = tasksForDay.filter(
    (t) => t.completed && (t.completedDate === dateKey || (!t.completedDate && t.scheduledDate === dateKey))
  ).length;

  const activeHabitsOnDay = state.habits.filter((h) => {
    const createdKey = toLocalDateKey(new Date(h.createdAt));
    if (dateKey < createdKey && !h.completionDates.includes(dateKey)) {
      return false;
    }
    return isHabitScheduledOnDate(h, dateKey) || h.completionDates.includes(dateKey);
  });
  const habitsScheduled = activeHabitsOnDay.length;
  const habitsCompleted = activeHabitsOnDay.filter((h) => h.completionDates.includes(dateKey)).length;

  const totalScheduled = tasksScheduled + habitsScheduled;
  const totalCompleted = tasksCompleted + habitsCompleted;
  const percentage = totalScheduled > 0 ? Math.round((totalCompleted / totalScheduled) * 100) : 0;

  return {
    dateKey,
    tasksScheduled,
    tasksCompleted,
    habitsScheduled,
    habitsCompleted,
    totalScheduled,
    totalCompleted,
    percentage,
  };
}

export function computeWeeklyProgress(
  state: RoutineState,
  anchorTodayKey: string,
  weekOffset = 0
): {
  days: DayAnalyticsSnapshot[];
  weekStart: string;
  weekEnd: string;
  totalTasksCompleted: number;
  totalHabitCheckins: number;
  habitConsistencyPct: number;
  overallCompletionPct: number;
} {
  const dateKeys = getWeekDateKeys(anchorTodayKey, weekOffset);
  const days = dateKeys.map((k) => computeDaySnapshot(state, k));

  let totalTasksCompleted = 0;
  let totalHabitCheckins = 0;
  let totalHabitScheduled = 0;
  let totalAllCompleted = 0;
  let totalAllScheduled = 0;

  for (const d of days) {
    // Limit future-only expectations to today or earlier so future unfilled days don't tank current week %
    totalTasksCompleted += d.tasksCompleted;
    totalHabitCheckins += d.habitsCompleted;
    if (d.dateKey <= anchorTodayKey) {
      totalHabitScheduled += d.habitsScheduled;
      totalAllCompleted += d.totalCompleted;
      totalAllScheduled += d.totalScheduled;
    }
  }

  return {
    days,
    weekStart: dateKeys[0],
    weekEnd: dateKeys[6],
    totalTasksCompleted,
    totalHabitCheckins,
    habitConsistencyPct:
      totalHabitScheduled > 0 ? Math.round((totalHabitCheckins / totalHabitScheduled) * 100) : 0,
    overallCompletionPct:
      totalAllScheduled > 0 ? Math.round((totalAllCompleted / totalAllScheduled) * 100) : 0,
  };
}

export function computeMonthlyProgress(
  state: RoutineState,
  year: number,
  monthIndex: number,
  anchorTodayKey: string
): {
  cells: Array<MonthCalendarCell & { snapshot: DayAnalyticsSnapshot }>;
  totalTasksCompleted: number;
  totalHabitCheckins: number;
  activeDaysCount: number;
  overallConsistencyPct: number;
} {
  const rawCells = getMonthCalendarCells(year, monthIndex);
  const cells = rawCells.map((cell) => ({
    ...cell,
    snapshot: computeDaySnapshot(state, cell.dateKey),
  }));

  let totalTasksCompleted = 0;
  let totalHabitCheckins = 0;
  let activeDaysCount = 0;
  let scheduledUnitsPast = 0;
  let completedUnitsPast = 0;

  for (const cell of cells) {
    if (!cell.inMonth) continue;
    const s = cell.snapshot;
    totalTasksCompleted += s.tasksCompleted;
    totalHabitCheckins += s.habitsCompleted;
    if (s.totalCompleted > 0) activeDaysCount += 1;
    if (cell.dateKey <= anchorTodayKey) {
      scheduledUnitsPast += s.totalScheduled;
      completedUnitsPast += s.totalCompleted;
    }
  }

  return {
    cells,
    totalTasksCompleted,
    totalHabitCheckins,
    activeDaysCount,
    overallConsistencyPct:
      scheduledUnitsPast > 0 ? Math.round((completedUnitsPast / scheduledUnitsPast) * 100) : 0,
  };
}

// ---------------------------------------------------------------------------
// CRUD Mutation Helpers
// ---------------------------------------------------------------------------
export function toggleTaskCompletionInState(
  state: RoutineState,
  taskId: string,
  todayKey: string = toLocalDateKey()
): RoutineState {
  const now = Date.now();
  return {
    ...state,
    tasks: state.tasks.map((t) => {
      if (t.id !== taskId) return t;
      const nextDone = !t.completed;
      return {
        ...t,
        completed: nextDone,
        completedDate: nextDone ? todayKey : null,
        completedAt: nextDone ? now : null,
        reminder: t.reminder
          ? {
              ...t.reminder,
              snoozedUntil: null,
            }
          : undefined,
        updatedAt: now,
      };
    }),
  };
}

export function toggleHabitCompletionInState(
  state: RoutineState,
  habitId: string,
  dateKey: string = toLocalDateKey()
): RoutineState {
  const now = Date.now();
  return {
    ...state,
    habits: state.habits.map((h) => {
      if (h.id !== habitId) return h;
      const has = h.completionDates.includes(dateKey);
      const nextDates = has
        ? h.completionDates.filter((d) => d !== dateKey)
        : dedupeSortedDates([...h.completionDates, dateKey]);
      return {
        ...h,
        completionDates: nextDates,
        reminder: h.reminder
          ? {
              ...h.reminder,
              snoozedUntil: null,
            }
          : undefined,
        updatedAt: now,
      };
    }),
  };
}
