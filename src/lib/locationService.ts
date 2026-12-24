import {
  ALL_CITIES,
  getDeviceTimezoneName,
  haversineKm,
  type CityEntry,
} from '@/src/lib/prayerMath';
import { requestAppPermission } from '@/src/lib/androidPermissions';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';
import { readStoredJson, writeStoredJson } from '@/src/lib/storage';

export type LocationAccuracyQuality = 'high' | 'medium' | 'low' | 'unknown';

export interface LocationHierarchy {
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  town?: string;
  locality?: string;
}

export interface SearchedLocation {
  id: string;
  coords: { lat: number; lng: number };
  labelEn: string;
  labelUr: string;
  locality: string;
  hierarchy: LocationHierarchy;
  source: 'local' | 'nominatim';
  tzName?: string;
}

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
      hierarchy?: LocationHierarchy;
      detectedAt: number;
      isOfflineFallback?: boolean;
    }
  | {
      ok: false;
      reason:
        | 'denied'
        | 'permanently_denied'
        | 'gps_disabled'
        | 'unavailable'
        | 'timeout'
        | 'offline'
        | 'unsupported';
      messageEn: string;
      messageUr: string;
    };

const REVGEO_CACHE_KEY = 'alnoor:revgeo-cache';
const REVGEO_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface CachedRevGeoEntry {
  savedAt: number;
  labelEn: string;
  labelUr: string;
  locality: string;
  hierarchy: LocationHierarchy;
}

function readRevGeoCache(key: string): CachedRevGeoEntry | null {
  try {
    const all = readStoredJson<Record<string, CachedRevGeoEntry>>(REVGEO_CACHE_KEY, {});
    const hit = all?.[key];
    if (!hit || typeof hit.savedAt !== 'number') return null;
    if (Date.now() - hit.savedAt > REVGEO_TTL_MS) return null;
    return hit;
  } catch {
    return null;
  }
}

function writeRevGeoCache(key: string, entry: CachedRevGeoEntry): void {
  try {
    const all = readStoredJson<Record<string, CachedRevGeoEntry>>(REVGEO_CACHE_KEY, {});
    const keys = Object.keys(all);
    if (keys.length > 40) {
      keys
        .sort((a, b) => (all[a]?.savedAt ?? 0) - (all[b]?.savedAt ?? 0))
        .slice(0, keys.length - 35)
        .forEach((k) => delete all[k]);
    }
    all[key] = entry;
    writeStoredJson(REVGEO_CACHE_KEY, all);
  } catch {
    // ignore storage quota errors
  }
}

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

function dedupeParts(rawParts: Array<string | undefined>): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of rawParts) {
    const cleaned = (raw ?? '').trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
  }
  return out;
}

/**
 * Formats a clean geographical hierarchy:
 * Country → Province/State → District → City → Town → Locality (or local→broad).
 */
export function formatHierarchyDisplay(
  hierarchy?: LocationHierarchy | null,
  order: 'broad-to-local' | 'local-to-broad' = 'local-to-broad'
): string {
  if (!hierarchy) return '';
  const ordered =
    order === 'broad-to-local'
      ? [
          hierarchy.country,
          hierarchy.state,
          hierarchy.district,
          hierarchy.city,
          hierarchy.town,
          hierarchy.locality,
        ]
      : [
          hierarchy.locality,
          hierarchy.town,
          hierarchy.city,
          hierarchy.district,
          hierarchy.state,
          hierarchy.country,
        ];
  return dedupeParts(ordered).join(', ');
}

function buildShortPlaceLabel(hierarchy: LocationHierarchy): string {
  const specific =
    hierarchy.locality ||
    hierarchy.town ||
    hierarchy.city ||
    hierarchy.district ||
    hierarchy.state ||
    hierarchy.country ||
    '';
  const parent = [hierarchy.city, hierarchy.district, hierarchy.state, hierarchy.country]
    .map((p) => (p ?? '').trim())
    .find((p) => p && p.toLowerCase() !== specific.toLowerCase());
  return [specific, parent].filter(Boolean).join(', ');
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

  const deg = initialBearingDeg(nearest.lat, nearest.lng, lat, lng);
  const idx = Math.round(deg / 45) % 8;
  return {
    city: nearest,
    distanceKm: minDist,
    labelEn: `${roundedDist} km ${CARDINALS_EN[idx]} of ${nearest.name}`,
    labelUr: `${nearest.nameUr} سے ${roundedDist} کلومیٹر ${CARDINALS_UR[idx]}`,
  };
}

interface NominatimAddress {
  country?: string;
  state?: string;
  province?: string;
  region?: string;
  state_district?: string;
  county?: string;
  district?: string;
  city?: string;
  municipality?: string;
  town?: string;
  village?: string;
  suburb?: string;
  neighbourhood?: string;
  neighborhood?: string;
  quarter?: string;
  residential?: string;
  hamlet?: string;
  city_district?: string;
}

interface NominatimResponse {
  display_name?: string;
  lat?: string;
  lon?: string;
  name?: string;
  address?: NominatimAddress;
}

function parseNominatimAddress(addr?: NominatimAddress): LocationHierarchy {
  if (!addr) return {};
  const country = addr.country?.trim() || undefined;
  const state = (addr.state || addr.province || addr.region)?.trim() || undefined;
  const district = (addr.state_district || addr.district || addr.county)?.trim() || undefined;
  const city = (addr.city || addr.municipality)?.trim() || undefined;
  const town = (addr.town || addr.village || addr.hamlet)?.trim() || undefined;
  const locality =
    (
      addr.neighbourhood ||
      addr.neighborhood ||
      addr.quarter ||
      addr.suburb ||
      addr.city_district ||
      addr.residential
    )?.trim() || undefined;

  return {
    country,
    state,
    district,
    city,
    town,
    locality,
  };
}

interface BigDataCloudAdmin {
  name?: string;
  adminLevel?: number;
}

interface BigDataCloudPayload {
  locality?: string;
  city?: string;
  principalSubdivision?: string;
  countryName?: string;
  localityInfo?: {
    administrative?: BigDataCloudAdmin[];
    informative?: Array<{ name?: string }>;
  };
}

function parseBigDataCloudPayload(data: BigDataCloudPayload): LocationHierarchy {
  const admins = Array.isArray(data.localityInfo?.administrative)
    ? data.localityInfo!.administrative!
    : [];
  const districtAdmin = admins.find((a) => a.adminLevel === 5 || a.adminLevel === 6);
  const city = (data.city || '').trim() || undefined;
  const rawLoc = (data.locality || '').trim() || undefined;
  const locality =
    rawLoc && (!city || rawLoc.toLowerCase() !== city.toLowerCase()) ? rawLoc : undefined;
  const district =
    districtAdmin?.name?.trim() &&
    districtAdmin.name.trim().toLowerCase() !== (data.principalSubdivision || '').toLowerCase()
      ? districtAdmin.name.trim()
      : undefined;

  return {
    country: (data.countryName || '').trim() || undefined,
    state: (data.principalSubdivision || '').trim() || undefined,
    district,
    city,
    locality,
  };
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs: number): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function reverseGeocodeOnline(
  lat: number,
  lng: number
): Promise<{
  labelEn: string;
  labelUr: string;
  locality: string;
  hierarchy: LocationHierarchy;
} | null> {
  const cacheKey = `${lat.toFixed(3)},${lng.toFixed(3)}`;
  const cached = readRevGeoCache(cacheKey);
  if (cached) {
    return {
      labelEn: cached.labelEn,
      labelUr: cached.labelUr,
      locality: cached.locality,
      hierarchy: cached.hierarchy,
    };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }

  // Primary provider: OpenStreetMap Nominatim (full locality/town/city/district/province/country detail)
  const nomUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(
    5
  )}&lon=${lng.toFixed(5)}&zoom=18&addressdetails=1&accept-language=en`;
  const nomData = await fetchJsonWithTimeout<NominatimResponse>(nomUrl, 4500);
  if (nomData?.address) {
    const hierarchy = parseNominatimAddress(nomData.address);
    const full = formatHierarchyDisplay(hierarchy, 'local-to-broad');
    const shortEn = buildShortPlaceLabel(hierarchy);
    if (full || shortEn) {
      const result: CachedRevGeoEntry = {
        savedAt: Date.now(),
        labelEn: shortEn || full,
        labelUr: shortEn || full,
        locality: full || shortEn,
        hierarchy,
      };
      writeRevGeoCache(cacheKey, result);
      return {
        labelEn: result.labelEn,
        labelUr: result.labelUr,
        locality: result.locality,
        hierarchy: result.hierarchy,
      };
    }
  }

  // Fallback provider: BigDataCloud (fast client-side reverse geocode)
  const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat.toFixed(
    5
  )}&longitude=${lng.toFixed(5)}&localityLanguage=en`;
  const bdcData = await fetchJsonWithTimeout<BigDataCloudPayload>(bdcUrl, 3800);
  if (bdcData) {
    const hierarchy = parseBigDataCloudPayload(bdcData);
    const full = formatHierarchyDisplay(hierarchy, 'local-to-broad');
    const shortEn = buildShortPlaceLabel(hierarchy);
    if (full || shortEn) {
      const result: CachedRevGeoEntry = {
        savedAt: Date.now(),
        labelEn: shortEn || full,
        labelUr: shortEn || full,
        locality: full || shortEn,
        hierarchy,
      };
      writeRevGeoCache(cacheKey, result);
      return {
        labelEn: result.labelEn,
        labelUr: result.labelUr,
        locality: result.locality,
        hierarchy: result.hierarchy,
      };
    }
  }

  return null;
}

/**
 * Searches any locality, town, district, city, province, or country worldwide
 * using OpenStreetMap Nominatim. Safe to call when online; returns [] offline.
 */
export async function searchLocationsOnline(
  query: string,
  limit = 6
): Promise<SearchedLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 3) return [];
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return [];

  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
    trimmed
  )}&addressdetails=1&limit=${limit}&accept-language=en`;

  const rows = await fetchJsonWithTimeout<NominatimResponse[]>(url, 4800);
  if (!Array.isArray(rows)) return [];

  const results: SearchedLocation[] = [];
  for (const row of rows) {
    const lat = Number(row.lat);
    const lng = Number(row.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    const hierarchy = parseNominatimAddress(row.address);
    const full = formatHierarchyDisplay(hierarchy, 'local-to-broad') || row.display_name || trimmed;
    const shortEn = buildShortPlaceLabel(hierarchy) || row.name || trimmed;
    results.push({
      id: `nom:${lat.toFixed(4)},${lng.toFixed(4)}`,
      coords: { lat, lng },
      labelEn: shortEn,
      labelUr: shortEn,
      locality: full,
      hierarchy,
      source: 'nominatim',
    });
  }
  return results;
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
          'Location permission is permanently denied. Open App Settings to allow Location, or search your location manually.',
        messageUr:
          'لوکیشن کی اجازت مستقل بند ہے — ایپ سیٹنگز سے اجازت دیں یا دستی مقام تلاش کریں۔',
      };
    }
    if (perm !== 'granted') {
      return {
        ok: false,
        reason: 'denied',
        messageEn:
          'Location permission denied. Enable location access to detect your exact Prayer and Qibla location.',
        messageUr: 'مقام کی اجازت نہیں ملی — اجازت دیں یا دستی مقام تلاش کریں۔',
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
        messageEn: 'Geolocation is not supported on this device or browser.',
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
            'Location permission denied. Enable location access or search your location manually.',
          messageUr:
            'مقام کی اجازت نہیں ملی — سیٹنگز سے اجازت دیں یا دستی مقام تلاش کریں۔',
        };
      }
      // Retry once with standard/network-assisted accuracy if high-accuracy GPS times out indoors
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
              'Location permission denied. Enable location access or search your location manually.',
            messageUr:
              'مقام کی اجازت نہیں ملی — سیٹنگز سے اجازت دیں یا دستی مقام تلاش کریں۔',
          };
        }
        if (geoErr2?.code === 3) {
          return {
            ok: false,
            reason: 'timeout',
            messageEn:
              'Location request timed out. Move near a window or search your location manually.',
            messageUr:
              'لوکیشن حاصل کرنے میں وقت زیادہ لگ گیا — دوبارہ کوشش کریں یا مقام تلاش کریں۔',
          };
        }
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          return {
            ok: false,
            reason: 'offline',
            messageEn:
              'No internet or GPS fix available right now. Enable GPS outdoors or select a saved city.',
            messageUr: 'اس وقت انٹرنیٹ یا GPS سگنل دستیاب نہیں — باہر GPS آن کریں یا شہر منتخب کریں۔',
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
  let hierarchy: LocationHierarchy | undefined;
  let isOfflineFallback = true;

  // Resolve full Country -> Province -> District -> City -> Town -> Locality hierarchy when online
  const reverse = await reverseGeocodeOnline(lat, lng);
  if (reverse) {
    placeLabel = reverse.labelEn;
    placeLabelUr = reverse.labelUr;
    placeLocality = reverse.locality;
    hierarchy = reverse.hierarchy;
    isOfflineFallback = false;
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
    hierarchy,
    detectedAt: Date.now(),
    isOfflineFallback,
  };
}
