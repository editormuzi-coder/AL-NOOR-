import {
  ALL_CITIES,
  getDeviceTimezoneName,
  haversineKm,
  type CityEntry,
} from '@/src/lib/prayerMath';

import { requestAppPermission } from '@/src/lib/androidPermissions';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';

export type LocationAccuracyQuality = 'high' | 'medium' | 'low' | 'unknown';

export type LocationDetectResult =
  | {
      ok: true;
      coords: { lat: number; lng: number };
      accuracyMeters?: number;
      accuracyQuality: LocationAccuracyQuality;
      isLowAccuracy: boolean;
      tzName?: string;
      tzOffsetMinutes: number;
      placeLabel: string;
      placeLabelUr: string;
      placeLocality: string;
      detectedAt: number;
    }
  | {
      ok: false;
      reason:
        | 'denied'
        | 'permanently_denied'
        | 'gps_disabled'
        | 'unavailable'
        | 'timeout'
        | 'unsupported';
      messageEn: string;
      messageUr: string;
    };

export function formatCoordinates(lat: number, lng: number, precision = 4): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(precision)}° ${latDir}, ${Math.abs(lng).toFixed(precision)}° ${lngDir}`;
}

export function getAccuracyQuality(accuracyMeters?: number): LocationAccuracyQuality {
  if (typeof accuracyMeters !== 'number' || !Number.isFinite(accuracyMeters)) return 'unknown';
  if (accuracyMeters <= 120) return 'high';
  if (accuracyMeters <= 1200) return 'medium';
  return 'low';
}

function initialBearingDeg(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const f1 = toRad(lat1);
  const f2 = toRad(lat2);
  const dl = toRad(lng2 - lng1);
  const y = Math.sin(dl) * Math.cos(f2);
  const x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const CARDINALS_EN = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const CARDINALS_UR = ['شمال', 'شمال مشرق', 'مشرق', 'جنوب مشرق', 'جنوب', 'جنوب مغرب', 'مغرب', 'شمال مغرب'];

export function findNearestCityReference(
  lat: number,
  lng: number
): {
  city: CityEntry;
  distanceKm: number;
  labelEn: string;
  labelUr: string;
} {
  let nearest = ALL_CITIES[0];
  let minDist = haversineKm(lat, lng, nearest.lat, nearest.lng);
  for (let i = 1; i < ALL_CITIES.length; i += 1) {
    const candidate = ALL_CITIES[i];
    const dist = haversineKm(lat, lng, candidate.lat, candidate.lng);
    if (dist < minDist) {
      minDist = dist;
      nearest = candidate;
    }
  }

  const roundedDist = Math.round(minDist);
  if (roundedDist <= 8) {
    return {
      city: nearest,
      distanceKm: minDist,
      labelEn: nearest.name,
      labelUr: nearest.nameUr,
    };
  }

  // Direction from nearest city toward user's actual coordinates
  const deg = initialBearingDeg(nearest.lat, nearest.lng, lat, lng);
  const idx = Math.round(deg / 45) % 8;
  return {
    city: nearest,
    distanceKm: minDist,
    labelEn: `${roundedDist} km ${CARDINALS_EN[idx]} of ${nearest.name}`,
    labelUr: `${nearest.nameUr} سے ${roundedDist} کلومیٹر ${CARDINALS_UR[idx]}`,
  };
}

interface ReverseGeoPayload {
  locality?: string;
  city?: string;
  principalSubdivision?: string;
  countryName?: string;
}

export async function reverseGeocodeOnline(
  lat: number,
  lng: number
): Promise<{ labelEn: string; labelUr: string; locality: string } | null> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 3500);
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat.toFixed(
      5
    )}&longitude=${lng.toFixed(5)}&localityLanguage=en`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as ReverseGeoPayload;
    const primary = (data.locality || data.city || '').trim();
    const region = (data.city && data.city !== primary ? data.city : data.principalSubdivision || '').trim();
    const parts = [primary, region, (data.countryName || '').trim()].filter(Boolean);
    if (parts.length === 0) return null;
    const shortEn = [primary || region, region && primary !== region ? region : data.countryName]
      .filter(Boolean)
      .slice(0, 2)
      .join(', ');
    return {
      labelEn: shortEn || parts[0],
      labelUr: shortEn || parts[0],
      locality: parts.join(', '),
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function requestSinglePosition(options: PositionOptions): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}

function requestNativeLocationOnce(): Promise<{
  lat: number;
  lng: number;
  accuracyMeters?: number;
} | null> {
  const bridge = getAlNoorNativeBridge();
  if (!bridge?.isAndroidNative?.() || !bridge.getDeviceLocationOnce) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (
      val: { lat: number; lng: number; accuracyMeters?: number } | null
    ) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener('alnoor-native-location', onEvent as EventListener);
      resolve(val);
    };

    const onEvent = (
      ev: CustomEvent<{ ok?: boolean; lat?: number; lng?: number; accuracy?: number }>
    ) => {
      const d = ev.detail;
      if (
        d?.ok &&
        typeof d.lat === 'number' &&
        Number.isFinite(d.lat) &&
        typeof d.lng === 'number' &&
        Number.isFinite(d.lng)
      ) {
        finish({
          lat: d.lat,
          lng: d.lng,
          accuracyMeters:
            typeof d.accuracy === 'number' && Number.isFinite(d.accuracy)
              ? Math.round(d.accuracy)
              : undefined,
        });
      } else {
        finish(null);
      }
    };

    window.addEventListener('alnoor-native-location', onEvent as EventListener);
    const timer = window.setTimeout(() => finish(null), 9500);
    try {
      bridge.getDeviceLocationOnce?.();
    } catch {
      finish(null);
    }
  });
}

export async function detectCurrentLocation(): Promise<LocationDetectResult> {
  const bridge = getAlNoorNativeBridge();
  const isNativeAndroid = Boolean(bridge?.isAndroidNative?.());

  let lat = 0;
  let lng = 0;
  let accuracyMeters: number | undefined;
  let resolvedFromNative = false;

  if (isNativeAndroid && bridge) {
    const perm = await requestAppPermission('location');
    if (perm === 'permanently_denied') {
      return {
        ok: false,
        reason: 'permanently_denied',
        messageEn:
          'Location permission is permanently denied. Open App Settings to allow Location, or select a city manually.',
        messageUr:
          'لوکیشن کی اجازت مستقل بند ہے — ایپ سیٹنگز سے اجازت دیں یا دستی شہر منتخب کریں۔',
      };
    }
    if (perm !== 'granted') {
      return {
        ok: false,
        reason: 'denied',
        messageEn:
          'Location permission denied. Enable location access to detect your Qibla and Prayer location.',
        messageUr: 'مقام کی اجازت نہیں ملی — اجازت دیں یا دستی شہر منتخب کریں۔',
      };
    }

    if (bridge.isDeviceLocationEnabled && !bridge.isDeviceLocationEnabled()) {
      return {
        ok: false,
        reason: 'gps_disabled',
        messageEn: 'Device GPS / Location is turned off. Turn on Location services and tap retry.',
        messageUr: 'موبائل کی لوکیشن / GPS بند ہے — لوکیشن آن کر کے دوبارہ کوشش کریں۔',
      };
    }

    const nativeFix = await requestNativeLocationOnce();
    if (nativeFix) {
      lat = nativeFix.lat;
      lng = nativeFix.lng;
      accuracyMeters = nativeFix.accuracyMeters;
      resolvedFromNative = true;
    }
  }

  if (!resolvedFromNative) {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      return {
        ok: false,
        reason: 'unsupported',
        messageEn: 'Geolocation is not supported on this device/browser.',
        messageUr: 'اس ڈیوائس یا براؤزر پر لوکیشن کی سہولت دستیاب نہیں ہے۔',
      };
    }

    let pos: GeolocationPosition;
    try {
      pos = await requestSinglePosition({
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      });
    } catch (err) {
      const geoErr = err as GeolocationPositionError | undefined;
      if (geoErr?.code === 1) {
        return {
          ok: false,
          reason: 'denied',
          messageEn:
            'Location permission denied. Enable location access or select a city manually.',
          messageUr:
            'مقام کی اجازت نہیں ملی — سیٹنگز سے اجازت دیں یا دستی شہر منتخب کریں۔',
        };
      }
      // Retry once with standard/network accuracy in case GPS fix indoors timed out
      try {
        pos = await requestSinglePosition({
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 60000,
        });
      } catch (err2) {
        const geoErr2 = err2 as GeolocationPositionError | undefined;
        if (geoErr2?.code === 1) {
          return {
            ok: false,
            reason: 'denied',
            messageEn:
              'Location permission denied. Enable location access or select a city manually.',
            messageUr:
              'مقام کی اجازت نہیں ملی — سیٹنگز سے اجازت دیں یا دستی شہر منتخب کریں۔',
          };
        }
        if (geoErr2?.code === 3) {
          return {
            ok: false,
            reason: 'timeout',
            messageEn:
              'Location request timed out. Try moving near a window or select your city manually.',
            messageUr:
              'لوکیشن حاصل کرنے میں وقت زیادہ لگ گیا — دوبارہ کوشش کریں یا شہر منتخب کریں۔',
          };
        }
        return {
          ok: false,
          reason: 'unavailable',
          messageEn:
            'Location signal is currently unavailable. Turn on device GPS/Location and retry.',
          messageUr: 'مقام دستیاب نہیں — موبائل لوکیشن/GPS آن کر کے دوبارہ کوشش کریں۔',
        };
      }
    }

    lat = pos.coords.latitude;
    lng = pos.coords.longitude;
    accuracyMeters =
      typeof pos.coords.accuracy === 'number' && Number.isFinite(pos.coords.accuracy)
        ? Math.round(pos.coords.accuracy)
        : undefined;
  }
  const accuracyQuality = getAccuracyQuality(accuracyMeters);
  const isLowAccuracy = accuracyQuality === 'low';
  const tzName = getDeviceTimezoneName() || undefined;
  const tzOffsetMinutes = -new Date().getTimezoneOffset();

  const nearest = findNearestCityReference(lat, lng);
  let placeLabel = nearest.labelEn;
  let placeLabelUr = nearest.labelUr;
  let placeLocality = formatCoordinates(lat, lng);

  // Best-effort reverse geocode when online so exact town/village appears
  const reverse = await reverseGeocodeOnline(lat, lng);
  if (reverse) {
    placeLabel = reverse.labelEn;
    placeLabelUr = reverse.labelUr;
    placeLocality = reverse.locality;
  }

  return {
    ok: true,
    coords: { lat, lng },
    accuracyMeters,
    accuracyQuality,
    isLowAccuracy,
    tzName,
    tzOffsetMinutes,
    placeLabel,
    placeLabelUr,
    placeLocality,
    detectedAt: Date.now(),
  };
}
