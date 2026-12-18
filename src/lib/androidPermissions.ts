import {
  getAlNoorNativeBridge,
  isNativeOrFileShell,
  type NativePermissionStatus,
} from '@/src/lib/runtime';

export type AppPermissionKey = 'location' | 'microphone' | 'notifications' | 'storage';

export type AppPermissionState =
  | 'granted'
  | 'denied'
  | 'permanently_denied'
  | 'prompt'
  | 'unsupported';

export interface AppPermissionSnapshot {
  isNativeAndroid: boolean;
  location: AppPermissionState;
  microphone: AppPermissionState;
  notifications: AppPermissionState;
  exactAlarmsAllowed: boolean;
  gpsEnabled: boolean;
}

function normalizeNativeStatus(raw?: string | null, grantedFallback?: boolean): AppPermissionState {
  if (grantedFallback) return 'granted';
  if (raw === 'granted' || raw === 'denied' || raw === 'permanently_denied') {
    return raw;
  }
  return 'denied';
}

async function queryWebPermission(name: string): Promise<AppPermissionState> {
  if (typeof navigator === 'undefined' || !navigator.permissions?.query) {
    return 'unsupported';
  }
  try {
    const res = await navigator.permissions.query({ name: name as PermissionName });
    if (res.state === 'granted') return 'granted';
    if (res.state === 'denied') return 'denied';
    return 'prompt';
  } catch {
    return 'unsupported';
  }
}

export async function getAllPermissionStatuses(): Promise<AppPermissionSnapshot> {
  const bridge = getAlNoorNativeBridge();
  const isNativeAndroid = Boolean(bridge?.isAndroidNative?.());

  if (isNativeAndroid && bridge) {
    const locStatus = bridge.getLocationPermissionStatus
      ? normalizeNativeStatus(bridge.getLocationPermissionStatus(), bridge.hasLocationPermission?.())
      : bridge.hasLocationPermission?.()
        ? 'granted'
        : 'denied';
    const micStatus = bridge.getRecordAudioPermissionStatus
      ? normalizeNativeStatus(
          bridge.getRecordAudioPermissionStatus(),
          bridge.hasRecordAudioPermission?.()
        )
      : bridge.hasRecordAudioPermission?.()
        ? 'granted'
        : 'denied';
    const notifStatus = bridge.getNotificationPermissionStatus
      ? normalizeNativeStatus(
          bridge.getNotificationPermissionStatus(),
          bridge.hasNotificationPermission?.()
        )
      : bridge.hasNotificationPermission?.()
        ? 'granted'
        : 'granted';

    return {
      isNativeAndroid: true,
      location: locStatus,
      microphone: micStatus,
      notifications: notifStatus,
      exactAlarmsAllowed: bridge.canScheduleExactAlarms ? bridge.canScheduleExactAlarms() : true,
      gpsEnabled: bridge.isDeviceLocationEnabled ? bridge.isDeviceLocationEnabled() : true,
    };
  }

  const [locWeb, micWeb] = await Promise.all([
    queryWebPermission('geolocation'),
    queryWebPermission('microphone'),
  ]);

  let notifWeb: AppPermissionState = 'unsupported';
  if (typeof window !== 'undefined' && typeof Notification !== 'undefined') {
    notifWeb =
      Notification.permission === 'granted'
        ? 'granted'
        : Notification.permission === 'denied'
          ? 'denied'
          : 'prompt';
  }

  return {
    isNativeAndroid: isNativeOrFileShell() && Boolean(bridge?.isAndroidNative?.()),
    location: locWeb,
    microphone: micWeb,
    notifications: notifWeb,
    exactAlarmsAllowed: false,
    gpsEnabled: true,
  };
}

function awaitNativeBridgePermissionEvent(params: {
  eventName: string;
  checkGranted: () => boolean;
  getStatus?: () => NativePermissionStatus;
  trigger: () => void;
}): Promise<AppPermissionState> {
  return new Promise((resolve) => {
    if (params.checkGranted()) {
      resolve('granted');
      return;
    }
    let settled = false;
    const finish = (state: AppPermissionState) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(pollId);
      window.removeEventListener(params.eventName, onEvent as EventListener);
      resolve(state);
    };

    const onEvent = (ev: CustomEvent<{ granted?: boolean; status?: string }>) => {
      if (ev.detail?.granted || params.checkGranted()) {
        finish('granted');
        return;
      }
      const nextStatus = ev.detail?.status || params.getStatus?.();
      finish(normalizeNativeStatus(nextStatus, false));
    };

    window.addEventListener(params.eventName, onEvent as EventListener);
    const pollId = window.setInterval(() => {
      if (params.checkGranted()) {
        finish('granted');
      }
    }, 350);
    const timeoutId = window.setTimeout(() => {
      if (params.checkGranted()) {
        finish('granted');
      } else {
        finish(normalizeNativeStatus(params.getStatus?.(), false));
      }
    }, 25000);

    try {
      params.trigger();
    } catch {
      finish(normalizeNativeStatus(params.getStatus?.(), params.checkGranted()));
    }
  });
}

export async function requestAppPermission(
  key: AppPermissionKey
): Promise<AppPermissionState> {
  const bridge = getAlNoorNativeBridge();
  const isNative = Boolean(bridge?.isAndroidNative?.());

  if (isNative && bridge) {
    if (key === 'microphone' && bridge.requestRecordAudioPermission) {
      return awaitNativeBridgePermissionEvent({
        eventName: 'alnoor-mic-permission',
        checkGranted: () => Boolean(bridge.hasRecordAudioPermission?.()),
        getStatus: () => bridge.getRecordAudioPermissionStatus?.() ?? 'denied',
        trigger: () => bridge.requestRecordAudioPermission?.(),
      });
    }
    if (key === 'location' && bridge.requestLocationPermission) {
      return awaitNativeBridgePermissionEvent({
        eventName: 'alnoor-location-permission',
        checkGranted: () => Boolean(bridge.hasLocationPermission?.()),
        getStatus: () => bridge.getLocationPermissionStatus?.() ?? 'denied',
        trigger: () => bridge.requestLocationPermission?.(),
      });
    }
    if (key === 'notifications' && bridge.requestNotificationPermission) {
      return awaitNativeBridgePermissionEvent({
        eventName: 'alnoor-notification-permission',
        checkGranted: () => Boolean(bridge.hasNotificationPermission?.()),
        getStatus: () => bridge.getNotificationPermissionStatus?.() ?? 'denied',
        trigger: () => bridge.requestNotificationPermission?.(),
      });
    }
    if (key === 'storage' && bridge.requestStoragePermission) {
      return awaitNativeBridgePermissionEvent({
        eventName: 'alnoor-storage-permission',
        checkGranted: () => Boolean(bridge.hasStoragePermission?.()),
        getStatus: () => bridge.getStoragePermissionStatus?.() ?? 'denied',
        trigger: () => bridge.requestStoragePermission?.(),
      });
    }
  }

  // Web browser fallbacks
  if (key === 'notifications') {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      return 'unsupported';
    }
    if (Notification.permission === 'granted') return 'granted';
    if (Notification.permission === 'denied') return 'denied';
    try {
      const res = await Notification.requestPermission();
      return res === 'granted' ? 'granted' : res === 'denied' ? 'denied' : 'prompt';
    } catch {
      return 'denied';
    }
  }

  if (key === 'microphone') {
    if (!navigator.mediaDevices?.getUserMedia) return 'unsupported';
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((tr) => tr.stop());
      return 'granted';
    } catch {
      return await queryWebPermission('microphone');
    }
  }

  if (key === 'location') {
    if (!navigator.geolocation) return 'unsupported';
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        () => resolve('granted'),
        async () => resolve(await queryWebPermission('geolocation')),
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
      );
    });
  }

  return 'unsupported';
}

export function openAppPermissionSettings(): boolean {
  const bridge = getAlNoorNativeBridge();
  if (bridge?.openAppSettings) {
    bridge.openAppSettings();
    return true;
  }
  return false;
}

export function openDeviceLocationSettings(): boolean {
  const bridge = getAlNoorNativeBridge();
  if (bridge?.openLocationSettings) {
    bridge.openLocationSettings();
    return true;
  }
  return false;
}

export async function ensureAndroidGalleryWritePermission(): Promise<AppPermissionState> {
  const bridge = getAlNoorNativeBridge();
  if (!bridge?.isAndroidNative?.()) {
    return 'granted';
  }
  const sdkInt = bridge.getAndroidSdkInt?.() ?? 29;
  // Android 10+ (API 29+) writes directly to Scoped MediaStore Pictures/ without WRITE_EXTERNAL_STORAGE
  if (sdkInt >= 29) {
    return 'granted';
  }
  if (bridge.hasStoragePermission?.()) {
    return 'granted';
  }
  if (bridge.requestStoragePermission) {
    return requestAppPermission('storage');
  }
  return 'denied';
}
