import {
  getAllPermissionStatuses,
  requestAppPermission,
  type AppPermissionState,
} from '@/src/lib/androidPermissions';
import { assetUrl, getAlNoorNativeBridge } from '@/src/lib/runtime';
import type { PrayerAlarmRule, SalahKey } from '@/src/lib/prayerMath';
import { getWallClockParts } from '@/src/lib/prayerMath';

export interface ActiveJamaatAlarm {
  prayerKey: SalahKey;
  prayerLabel: string;
  prayerLabelUr: string;
  jamaatTime: string;
  azanTime: string;
  firedKey: string;
  triggeredAt: number;
}

export interface AlarmRuntimeCapabilities {
  isNativeAndroid: boolean;
  supportsWebNotifications: boolean;
  notificationPermission: NotificationPermission | 'unsupported';
  notificationStatus: AppPermissionState;
  exactAlarmAllowed: boolean;
  serviceWorkerSupported: boolean;
}

export interface AlarmSaveOutcome {
  ok: boolean;
  status: 'enabled_notified' | 'enabled_inapp_only' | 'disabled' | 'removed' | 'invalid';
  message: string;
  messageUr: string;
}

export const SALAH_KEYS: SalahKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

const SALAH_LABELS: Record<SalahKey, { en: string; ur: string }> = {
  fajr: { en: 'Fajr', ur: 'فجر' },
  dhuhr: { en: 'Dhuhr', ur: 'ظہر' },
  asr: { en: 'Asr', ur: 'عصر' },
  maghrib: { en: 'Maghrib', ur: 'مغرب' },
  isha: { en: 'Isha', ur: 'عشاء' },
};

const FIRED_ALARMS_STORAGE_KEY = 'alnoor:jamaat-fired-v1';

export function isValidHHMM(value: string | undefined | null): value is string {
  if (typeof value !== 'string') return false;
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value.trim());
}

export function addMinutesToHHMM(hhmm: string, deltaMinutes: number): string {
  if (!isValidHHMM(hhmm)) return '05:30';
  const [h, m] = hhmm.split(':').map(Number);
  const total = ((h * 60 + m + deltaMinutes) % 1440 + 1440) % 1440;
  const outH = Math.floor(total / 60);
  const outM = total % 60;
  return `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`;
}

export function formatHHMMDisplay(hhmm: string, lang: 'en' | 'ur' | 'roman' = 'en'): string {
  if (!isValidHHMM(hhmm)) return hhmm;
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? (lang === 'ur' ? 'شام/رات' : 'PM') : (lang === 'ur' ? 'صبح' : 'AM');
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function normalizeJamaatAlarmRule(rule?: PrayerAlarmRule | null): {
  enabled: boolean;
  jamaatTime: string;
  configured: boolean;
} {
  if (!rule) {
    return { enabled: false, jamaatTime: '', configured: false };
  }
  const jamaatTime = isValidHHMM(rule.jamaatTime) ? rule.jamaatTime.trim() : '';
  const enabled = Boolean(rule.enabled ?? (jamaatTime ? rule.jamaat : false)) && Boolean(jamaatTime);
  return {
    enabled,
    jamaatTime,
    configured: Boolean(jamaatTime),
  };
}

export function computeNextAlarmTrigger(
  jamaatTime: string,
  now: Date = new Date(),
  tzOffsetHours?: number
): {
  triggerAt: Date;
  dateKey: string;
  delayMs: number;
  isTomorrow: boolean;
} | null {
  if (!isValidHHMM(jamaatTime)) return null;
  const [hh, mm] = jamaatTime.trim().split(':').map(Number);
  const targetSec = hh * 3600 + mm * 60;
  const wall = getWallClockParts(now, tzOffsetHours);
  const currentSec = wall.hours * 3600 + wall.minutes * 60 + wall.seconds;

  if (targetSec > currentSec) {
    const delayMs = (targetSec - currentSec) * 1000;
    return {
      triggerAt: new Date(now.getTime() + delayMs),
      dateKey: wall.dateKey,
      delayMs,
      isTomorrow: false,
    };
  }

  const tomorrowUtc = new Date(Date.UTC(wall.year, wall.month - 1, wall.day + 1, 12, 0, 0));
  const tY = tomorrowUtc.getUTCFullYear();
  const tM = String(tomorrowUtc.getUTCMonth() + 1).padStart(2, '0');
  const tD = String(tomorrowUtc.getUTCDate()).padStart(2, '0');
  const delayMs = (86400 - currentSec + targetSec) * 1000;
  return {
    triggerAt: new Date(now.getTime() + delayMs),
    dateKey: `${tY}-${tM}-${tD}`,
    delayMs,
    isTomorrow: true,
  };
}

export function computeRecentCatchupDateKey(
  jamaatTime: string,
  now: Date = new Date(),
  tzOffsetHours?: number,
  graceSeconds = 45
): { dateKey: string; ageSeconds: number } | null {
  if (!isValidHHMM(jamaatTime)) return null;
  const [hh, mm] = jamaatTime.trim().split(':').map(Number);
  const targetSec = hh * 3600 + mm * 60;
  const wall = getWallClockParts(now, tzOffsetHours);
  const currentSec = wall.hours * 3600 + wall.minutes * 60 + wall.seconds;
  const diff = currentSec - targetSec;
  if (diff >= 0 && diff <= graceSeconds) {
    return { dateKey: wall.dateKey, ageSeconds: diff };
  }
  return null;
}

export function buildAlarmDedupeKey(
  prayerKey: SalahKey,
  dateKey: string,
  jamaatTime: string
): string {
  return `${prayerKey}|${dateKey}|${jamaatTime.trim()}`;
}

export function getFiredAlarmsSet(): Set<string> {
  try {
    const raw = localStorage.getItem(FIRED_ALARMS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((x): x is string => typeof x === 'string').slice(-120));
  } catch {
    return new Set();
  }
}

export function markAlarmFired(firedKey: string): void {
  const set = getFiredAlarmsSet();
  set.add(firedKey);
  const list = Array.from(set).slice(-120);
  try {
    localStorage.setItem(FIRED_ALARMS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export function getAlarmRuntimeCapabilities(): AlarmRuntimeCapabilities {
  const bridge = getAlNoorNativeBridge();
  const isNativeAndroid = Boolean(bridge?.isAndroidNative?.());
  const supportsWebNotifications =
    typeof window !== 'undefined' && typeof Notification !== 'undefined';

  if (isNativeAndroid && bridge) {
    const rawStatus = bridge.getNotificationPermissionStatus?.();
    const granted = bridge.hasNotificationPermission ? bridge.hasNotificationPermission() : true;
    const notificationStatus: AppPermissionState = granted
      ? 'granted'
      : rawStatus === 'permanently_denied'
        ? 'permanently_denied'
        : 'denied';
    return {
      isNativeAndroid: true,
      supportsWebNotifications,
      notificationPermission: granted ? 'granted' : 'denied',
      notificationStatus,
      exactAlarmAllowed: bridge.canScheduleExactAlarms ? bridge.canScheduleExactAlarms() : true,
      serviceWorkerSupported:
        typeof navigator !== 'undefined' && 'serviceWorker' in navigator,
    };
  }

  const webPerm = supportsWebNotifications ? Notification.permission : 'unsupported';
  return {
    isNativeAndroid: false,
    supportsWebNotifications,
    notificationPermission: webPerm,
    notificationStatus:
      webPerm === 'granted'
        ? 'granted'
        : webPerm === 'denied'
          ? 'denied'
          : webPerm === 'default'
            ? 'prompt'
            : 'unsupported',
    exactAlarmAllowed: false,
    serviceWorkerSupported:
      typeof navigator !== 'undefined' && 'serviceWorker' in navigator,
  };
}

export async function requestAlarmNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  const res = await requestNativeAlarmPrerequisites();
  if (res.notificationStatus === 'granted') return 'granted';
  if (res.notificationStatus === 'denied' || res.notificationStatus === 'permanently_denied') {
    return 'denied';
  }
  if (res.notificationStatus === 'prompt') return 'default';
  return 'unsupported';
}

export async function requestNativeAlarmPrerequisites(): Promise<{
  notificationStatus: AppPermissionState;
  exactAlarmAllowed: boolean;
  isNativeAndroid: boolean;
}> {
  const notificationStatus = await requestAppPermission('notifications');
  const snapshot = await getAllPermissionStatuses();
  return {
    notificationStatus,
    exactAlarmAllowed: snapshot.exactAlarmsAllowed,
    isNativeAndroid: snapshot.isNativeAndroid,
  };
}

let lastSyncedNativeAlarmJson = '';

export function syncNativeJamaatAlarms(
  alarms: Partial<Record<SalahKey, PrayerAlarmRule>> | undefined,
  azanTimes: Record<string, string>,
  lang: 'en' | 'ur' | 'roman'
): void {
  const bridge = getAlNoorNativeBridge();
  if (!bridge?.isAndroidNative?.() || !bridge.scheduleJamaatAlarmsJson) {
    return;
  }

  const payload = SALAH_KEYS.map((prayerKey) => {
    const normalized = normalizeJamaatAlarmRule(alarms?.[prayerKey]);
    const labels = SALAH_LABELS[prayerKey];
    return {
      key: prayerKey,
      labelEn: labels.en,
      labelUr: labels.ur,
      enabled: normalized.enabled,
      jamaatTime: normalized.jamaatTime,
      azanTime: azanTimes[prayerKey] ?? '',
      lang,
    };
  });

  const json = JSON.stringify(payload);
  if (json === lastSyncedNativeAlarmJson) {
    return;
  }
  lastSyncedNativeAlarmJson = json;
  try {
    bridge.scheduleJamaatAlarmsJson(json);
  } catch {
    // ignore bridge invocation error outside Android runtime
  }
}

export function dismissNativeJamaatAlarm(): void {
  const bridge = getAlNoorNativeBridge();
  try {
    bridge?.dismissActiveNativeAlarm?.();
  } catch {
    // ignore
  }
}

export async function dispatchJamaatNotification(
  title: string,
  body: string,
  tag: string
): Promise<boolean> {
  if (getAlNoorNativeBridge()?.isAndroidNative?.()) {
    return true;
  }
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg?.showNotification) {
        await reg.showNotification(title, {
          body,
          tag,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          requireInteraction: true,
        });
        return true;
      }
    }
    new Notification(title, {
      body,
      tag,
      icon: '/pwa-192x192.png',
      requireInteraction: true,
    });
    return true;
  } catch {
    return false;
  }
}

// Offline Complete Adhan MP3 Playback Engine (single-instance, no loop, auto-stops on end, no snooze)
export type AdhanPlaybackState = 'idle' | 'playing' | 'blocked';
export type AdhanPlaybackMode = 'alarm' | 'preview';

export interface AdhanPlaybackSnapshot {
  state: AdhanPlaybackState;
  mode: AdhanPlaybackMode;
}

const OFFLINE_ADHAN_AUDIO_PATH = '/audio/adhan.mp3';

let activeAdhanAudio: HTMLAudioElement | null = null;
let adhanAutoStopTimer: number | null = null;
let adhanPlaybackSnapshot: AdhanPlaybackSnapshot = { state: 'idle', mode: 'alarm' };
let activeOnEndedCallback: (() => void) | null = null;
const playbackListeners = new Set<(snapshot: AdhanPlaybackSnapshot) => void>();

function notifyPlaybackListeners(): void {
  for (const fn of playbackListeners) {
    try {
      fn(adhanPlaybackSnapshot);
    } catch {
      // ignore subscriber error
    }
  }
}

export function getAdhanPlaybackSnapshot(): AdhanPlaybackSnapshot {
  return adhanPlaybackSnapshot;
}

export function subscribeAdhanPlayback(
  listener: (snapshot: AdhanPlaybackSnapshot) => void
): () => void {
  playbackListeners.add(listener);
  listener(adhanPlaybackSnapshot);
  return () => {
    playbackListeners.delete(listener);
  };
}

export function primeAlarmAudio(): void {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
  try {
    const preloader = new Audio(assetUrl(OFFLINE_ADHAN_AUDIO_PATH));
    preloader.preload = 'auto';
    preloader.load();
  } catch {
    // ignore preload restriction
  }
}

export function stopAdhanAlarmAudio(): void {
  if (adhanAutoStopTimer !== null) {
    window.clearTimeout(adhanAutoStopTimer);
    adhanAutoStopTimer = null;
  }
  activeOnEndedCallback = null;
  if (activeAdhanAudio) {
    try {
      activeAdhanAudio.onended = null;
      activeAdhanAudio.onerror = null;
      activeAdhanAudio.pause();
      activeAdhanAudio.currentTime = 0;
      activeAdhanAudio.removeAttribute('src');
      activeAdhanAudio.load();
    } catch {
      // ignore media teardown error
    }
    activeAdhanAudio = null;
  }
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(0);
    } catch {
      // ignore
    }
  }
  if (adhanPlaybackSnapshot.state !== 'idle') {
    adhanPlaybackSnapshot = { state: 'idle', mode: adhanPlaybackSnapshot.mode };
    notifyPlaybackListeners();
  }
}

export function startAdhanAlarmAudio(opts?: {
  mode?: AdhanPlaybackMode;
  onEnded?: () => void;
}): void {
  stopAdhanAlarmAudio();
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return;

  const mode: AdhanPlaybackMode = opts?.mode ?? 'alarm';
  activeOnEndedCallback = opts?.onEnded ?? null;

  try {
    const audio = new Audio(assetUrl(OFFLINE_ADHAN_AUDIO_PATH));
    audio.preload = 'auto';
    audio.loop = false;
    activeAdhanAudio = audio;

    audio.onended = () => {
      const done = activeOnEndedCallback;
      stopAdhanAlarmAudio();
      done?.();
    };

    audio.onerror = () => {
      const done = activeOnEndedCallback;
      stopAdhanAlarmAudio();
      done?.();
    };

    // Safety fallback ceiling (> 3m39s Adhan duration) so resources never linger indefinitely
    adhanAutoStopTimer = window.setTimeout(() => {
      const done = activeOnEndedCallback;
      stopAdhanAlarmAudio();
      done?.();
    }, 300000);

    if (mode === 'alarm' && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([400, 220, 400]);
      } catch {
        // ignore vibrate restriction
      }
    }

    const playPromise = audio.play();
    adhanPlaybackSnapshot = { state: 'playing', mode };
    notifyPlaybackListeners();

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay blocked before user gesture — expose interactive "Play Adhan Now" control
        if (activeAdhanAudio === audio) {
          adhanPlaybackSnapshot = { state: 'blocked', mode };
          notifyPlaybackListeners();
        }
      });
    }
  } catch {
    adhanPlaybackSnapshot = { state: 'blocked', mode };
    notifyPlaybackListeners();
  }
}

export function retryBlockedAdhanAudio(): void {
  if (activeAdhanAudio) {
    const mode = adhanPlaybackSnapshot.mode;
    const playPromise = activeAdhanAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          adhanPlaybackSnapshot = { state: 'playing', mode };
          notifyPlaybackListeners();
        })
        .catch(() => {
          adhanPlaybackSnapshot = { state: 'blocked', mode };
          notifyPlaybackListeners();
        });
    }
    return;
  }
  startAdhanAlarmAudio({ mode: 'alarm', onEnded: activeOnEndedCallback ?? undefined });
}

export function toggleAdhanPreviewAudio(): boolean {
  if (adhanPlaybackSnapshot.state === 'playing' && adhanPlaybackSnapshot.mode === 'preview') {
    stopAdhanAlarmAudio();
    return false;
  }
  startAdhanAlarmAudio({ mode: 'preview' });
  return true;
}

export function startAlarmChime(onEnded?: () => void): void {
  startAdhanAlarmAudio({ mode: 'alarm', onEnded });
}

export function stopAlarmChime(): void {
  stopAdhanAlarmAudio();
}

