import {
  dispatchJamaatNotification,
  getAlarmRuntimeCapabilities,
  isValidHHMM,
  requestAlarmNotificationPermission,
} from '@/src/lib/prayerAlarms';
import {
  addDaysToDateKey,
  getMondayWeekdayIndex,
  isHabitScheduledOnDate,
  parseLocalDateKey,
  toLocalDateKey,
  type RoutineHabit,
  type RoutineReminderConfig,
  type RoutineState,
  type RoutineTask,
} from '@/src/lib/routineTracker';

export interface ActiveRoutineReminder {
  kind: 'task' | 'habit';
  entityId: string;
  title: string;
  description: string;
  timeLabel: string;
  dateKey: string;
  dedupeKey: string;
  triggeredAt: number;
}

export interface UpcomingReminderCandidate {
  kind: 'task' | 'habit';
  entityId: string;
  title: string;
  description: string;
  timeLabel: string;
  triggerAtMs: number;
  dateKey: string;
  dedupeKey: string;
  isSnooze: boolean;
}

const FIRED_ROUTINE_REMINDERS_KEY = 'alnoor:routine-reminders-fired-v1';

export { getAlarmRuntimeCapabilities, requestAlarmNotificationPermission };

export function getFiredRoutineReminders(): Set<string> {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return new Set();
  }
  try {
    const raw = localStorage.getItem(FIRED_ROUTINE_REMINDERS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((s): s is string => typeof s === 'string').slice(-150));
  } catch {
    return new Set();
  }
}

export function markRoutineReminderFired(dedupeKey: string): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  const set = getFiredRoutineReminders();
  set.add(dedupeKey);
  try {
    localStorage.setItem(FIRED_ROUTINE_REMINDERS_KEY, JSON.stringify(Array.from(set).slice(-150)));
  } catch {
    // ignore storage errors
  }
}

function buildLocalDateTimeMs(dateKey: string, hhmm: string): number {
  const base = parseLocalDateKey(dateKey);
  const [h, m] = hhmm.split(':').map(Number);
  base.setHours(h, m, 0, 0);
  return base.getTime();
}

function matchesReminderDate(
  reminder: RoutineReminderConfig,
  dateKey: string,
  anchorDateKey: string
): boolean {
  if (reminder.repeat === 'once') {
    return dateKey === anchorDateKey;
  }
  if (reminder.repeat === 'daily') {
    return dateKey >= anchorDateKey;
  }
  // weekdays
  if (dateKey < anchorDateKey) return false;
  const wd = getMondayWeekdayIndex(dateKey);
  return reminder.weekdays.includes(wd);
}

function resolveCandidateForEntity(
  kind: 'task' | 'habit',
  entityId: string,
  title: string,
  description: string,
  reminder: RoutineReminderConfig | undefined,
  anchorDateKey: string,
  isCompletedOnDate: (dateKey: string) => boolean,
  isHabitEligibleOnDate: (dateKey: string) => boolean,
  nowMs: number,
  firedSet: Set<string>,
  graceMs = 60_000
): UpcomingReminderCandidate | null {
  if (!reminder || !reminder.enabled || !isValidHHMM(reminder.time)) {
    return null;
  }

  const todayKey = toLocalDateKey(new Date(nowMs));

  // 1. Check active snooze first
  if (typeof reminder.snoozedUntil === 'number' && reminder.snoozedUntil > 0) {
    const snoozeMs = reminder.snoozedUntil;
    const snoozeDateKey = toLocalDateKey(new Date(snoozeMs));
    if (!isCompletedOnDate(snoozeDateKey) && snoozeMs >= nowMs - graceMs) {
      const dedupeKey = `${kind}:${entityId}|snooze:${snoozeMs}`;
      if (!firedSet.has(dedupeKey) && reminder.lastTriggeredKey !== dedupeKey) {
        return {
          kind,
          entityId,
          title,
          description,
          timeLabel: reminder.time,
          triggerAtMs: snoozeMs,
          dateKey: snoozeDateKey,
          dedupeKey,
          isSnooze: true,
        };
      }
    }
  }

  // 2. Scan today up to +8 days for next matching uncompleted reminder occurrence
  for (let offset = 0; offset < 9; offset += 1) {
    const dateKey = addDaysToDateKey(todayKey, offset);
    if (kind === 'task') {
      if (!matchesReminderDate(reminder, dateKey, anchorDateKey)) continue;
      if (isCompletedOnDate(dateKey)) continue;
    } else {
      if (!isHabitEligibleOnDate(dateKey)) continue;
      if (isCompletedOnDate(dateKey)) continue;
      if (reminder.repeat === 'weekdays') {
        const wd = getMondayWeekdayIndex(dateKey);
        if (!reminder.weekdays.includes(wd)) continue;
      }
    }

    const triggerMs = buildLocalDateTimeMs(dateKey, reminder.time);
    const dedupeKey = `${kind}:${entityId}|${dateKey}|${reminder.time}`;
    if (firedSet.has(dedupeKey) || reminder.lastTriggeredKey === dedupeKey) {
      continue;
    }

    if (triggerMs >= nowMs - graceMs) {
      return {
        kind,
        entityId,
        title,
        description,
        timeLabel: reminder.time,
        triggerAtMs: triggerMs,
        dateKey,
        dedupeKey,
        isSnooze: false,
      };
    }
  }

  return null;
}

export function findDueAndNextRoutineReminders(
  state: RoutineState,
  nowMs: number = Date.now(),
  graceMs = 60_000
): {
  dueNow: UpcomingReminderCandidate[];
  earliestNext: UpcomingReminderCandidate | null;
} {
  if (!state.notificationSettings.enabled) {
    return { dueNow: [], earliestNext: null };
  }

  const firedSet = getFiredRoutineReminders();
  const dueNow: UpcomingReminderCandidate[] = [];
  let earliestNext: UpcomingReminderCandidate | null = null;

  const inspectCandidate = (c: UpcomingReminderCandidate | null) => {
    if (!c) return;
    if (c.triggerAtMs <= nowMs && nowMs - c.triggerAtMs <= graceMs) {
      dueNow.push(c);
    } else if (c.triggerAtMs > nowMs) {
      if (!earliestNext || c.triggerAtMs < earliestNext.triggerAtMs) {
        earliestNext = c;
      }
    }
  };

  for (const task of state.tasks) {
    if (task.completed) continue;
    const candidate = resolveCandidateForEntity(
      'task',
      task.id,
      task.title,
      task.description,
      task.reminder,
      task.scheduledDate,
      () => task.completed,
      () => true,
      nowMs,
      firedSet,
      graceMs
    );
    inspectCandidate(candidate);
  }

  for (const habit of state.habits) {
    if (habit.paused) continue;
    const candidate = resolveCandidateForEntity(
      'habit',
      habit.id,
      habit.title,
      habit.description,
      habit.reminder,
      toLocalDateKey(new Date(habit.createdAt)),
      (dKey) => habit.completionDates.includes(dKey),
      (dKey) => isHabitScheduledOnDate(habit, dKey),
      nowMs,
      firedSet,
      graceMs
    );
    inspectCandidate(candidate);
  }

  dueNow.sort((a, b) => a.triggerAtMs - b.triggerAtMs);
  return { dueNow, earliestNext };
}

export async function dispatchRoutineWebNotification(
  title: string,
  body: string,
  tag: string
): Promise<boolean> {
  return dispatchJamaatNotification(title, body, tag);
}

let chimeCtx: AudioContext | null = null;

export function playGentleReminderTone(): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    if (!chimeCtx || chimeCtx.state === 'closed') {
      chimeCtx = new AudioCtx();
    }
    if (chimeCtx.state === 'suspended') {
      void chimeCtx.resume().catch(() => void 0);
    }
    const now = chimeCtx.currentTime;
    const freqs = [523.25, 659.25];
    freqs.forEach((f, idx) => {
      if (!chimeCtx) return;
      const osc = chimeCtx.createOscillator();
      const gain = chimeCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(chimeCtx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.38);
    });
  } catch {
    // Ignore Web Audio gesture restriction
  }
}

export function buildTaskSnoozeReminder(
  task: RoutineTask,
  minutes: number,
  nowMs: number = Date.now()
): RoutineTask {
  const snoozedUntil = nowMs + minutes * 60_000;
  return {
    ...task,
    reminder: task.reminder
      ? {
          ...task.reminder,
          enabled: true,
          snoozedUntil,
        }
      : {
          enabled: true,
          time: '09:00',
          repeat: 'once',
          weekdays: [getMondayWeekdayIndex(task.scheduledDate)],
          snoozedUntil,
        },
    updatedAt: nowMs,
  };
}

export function buildHabitSnoozeReminder(
  habit: RoutineHabit,
  minutes: number,
  nowMs: number = Date.now()
): RoutineHabit {
  const snoozedUntil = nowMs + minutes * 60_000;
  return {
    ...habit,
    reminder: habit.reminder
      ? {
          ...habit.reminder,
          enabled: true,
          snoozedUntil,
        }
      : {
          enabled: true,
          time: '09:00',
          repeat: habit.scheduleType === 'daily' ? 'daily' : 'weekdays',
          weekdays: habit.weekdays,
          snoozedUntil,
        },
    updatedAt: nowMs,
  };
}
