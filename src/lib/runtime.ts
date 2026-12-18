export type NativePermissionStatus = 'granted' | 'denied' | 'permanently_denied';

export interface AlNoorNativeBridge {
  isAndroidNative?: () => boolean;
  getAndroidSdkInt?: () => number;

  // Microphone
  hasRecordAudioPermission?: () => boolean;
  getRecordAudioPermissionStatus?: () => NativePermissionStatus;
  requestRecordAudioPermission?: () => void;

  // Location & GPS
  hasLocationPermission?: () => boolean;
  getLocationPermissionStatus?: () => NativePermissionStatus;
  requestLocationPermission?: () => void;
  isDeviceLocationEnabled?: () => boolean;
  openLocationSettings?: () => void;
  getDeviceLocationOnce?: () => void;

  // Notifications & Exact Alarms
  hasNotificationPermission?: () => boolean;
  getNotificationPermissionStatus?: () => NativePermissionStatus;
  requestNotificationPermission?: () => void;
  canScheduleExactAlarms?: () => boolean;
  openExactAlarmSettings?: () => void;

  // Native Jamaat AlarmManager
  scheduleJamaatAlarmsJson?: (json: string) => void;
  cancelAllJamaatAlarms?: () => void;
  dismissActiveNativeAlarm?: () => void;
  getPendingTriggeredAlarmJson?: () => string;

  // Native Compass SensorManager
  startCompassSensors?: () => boolean;
  stopCompassSensors?: () => void;
  getCompassCapabilities?: () => string;
  setCompassLocation?: (lat: number, lng: number) => void;

  // Native Card Studio Gallery Export, Storage Permissions & Independent Share
  hasStoragePermission?: () => boolean;
  getStoragePermissionStatus?: () => NativePermissionStatus;
  requestStoragePermission?: () => void;
  beginTempImageUpload?: () => string;
  appendTempImageChunk?: (uploadId: string, base64Chunk: string) => boolean;
  commitTempImageToGallery?: (
    uploadId: string,
    fileName: string,
    mimeType: string
  ) => string;
  commitTempImageToShare?: (
    uploadId: string,
    fileName: string,
    mimeType: string,
    title: string
  ) => boolean;
  discardTempImageUpload?: (uploadId: string) => void;
  saveImageToGalleryWithResult?: (
    base64DataUrl: string,
    fileName: string,
    mimeType: string
  ) => string;
  saveImageToGallery?: (
    base64DataUrl: string,
    fileName: string,
    mimeType: string
  ) => boolean;
  savePngToGallery?: (base64DataUrl: string, fileName: string) => boolean;
  shareImageToChooser?: (
    base64DataUrl: string,
    fileName: string,
    mimeType: string,
    title: string
  ) => boolean;

  // System App Settings
  openAppSettings?: () => void;
}

export function getAlNoorNativeBridge(): AlNoorNativeBridge | null {
  if (typeof window === 'undefined') return null;
  const winAny = window as unknown as { AlNoorNative?: AlNoorNativeBridge };
  return winAny.AlNoorNative ?? null;
}

export function isNativeOrFileShell(): boolean {
  if (typeof window === 'undefined') return false;
  if (getAlNoorNativeBridge()?.isAndroidNative?.()) {
    return true;
  }
  const proto = window.location.protocol;
  if (proto === 'file:' || proto === 'capacitor:' || proto === 'ionic:' || proto === 'app:') {
    return true;
  }
  const winAny = window as unknown as {
    Capacitor?: { isNativePlatform?: () => boolean };
    cordova?: unknown;
    AndroidInterface?: unknown;
  };
  if (winAny.Capacitor?.isNativePlatform?.() || winAny.Capacitor || winAny.cordova || winAny.AndroidInterface) {
    return true;
  }
  // Android WebView / Capacitor HTTP server often serves bundled APK at http(s)://localhost without dev server ports
  if (
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
    window.location.port !== '3000' &&
    window.location.port !== '5173' &&
    window.location.port !== '4173'
  ) {
    return true;
  }
  return false;
}

export function getConfiguredRemoteApiBaseUrl(): string {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
      ? String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '')
      : '';
  // Guard against accidental cookie-gated Google AI Studio preview origins inside packaged APK builds
  if (configured && !/ais-(dev|pre)-[^/]+\.run\.app/i.test(configured)) {
    return configured;
  }
  return '';
}

export function getApiBaseUrl(): string {
  return getConfiguredRemoteApiBaseUrl();
}

export function apiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  return base ? `${base}${normalized}` : normalized;
}

export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    try {
      return new URL(clean, document.baseURI || window.location.href).toString();
    } catch {
      return `./${clean}`;
    }
  }
  const baseEnv =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? String(import.meta.env.BASE_URL)
      : '/';
  const baseNormalized = baseEnv.endsWith('/') ? baseEnv : `${baseEnv}/`;
  return `${baseNormalized}${clean}`;
}

export async function saveOrShareBlobFile(
  blob: Blob,
  fileName: string,
  title?: string
): Promise<'shared' | 'downloaded'> {
  if (
    isNativeOrFileShell() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof File !== 'undefined'
  ) {
    try {
      const file = new File([blob], fileName, {
        type: blob.type || 'application/octet-stream',
      });
      const canShare =
        typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : false;
      if (canShare) {
        await navigator.share({
          files: [file],
          title: title || fileName,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'shared';
      }
      // Fall through to standard download link
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return 'downloaded';
}
