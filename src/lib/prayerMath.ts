import { useCallback, useMemo, useState, useEffect } from 'react';
import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
  Qibla,
} from 'adhan';
import { GLOBAL_CITIES, PK_CITIES, PRAYER_LABELS } from '@/src/data/coreMeta';

export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type PrayerTimesMap = Record<PrayerKey, string>;
export type AsrMadhab = 'hanafi' | 'shafi';
export type HighLatRuleSetting =
  | 'auto'
  | 'middleofthenight'
  | 'seventhofthenight'
  | 'twilightangle';

export interface CityEntry {
  id: string;
  name: string;
  nameUr: string;
  country: string;
  region?: string;
  lat: number;
  lng: number;
  tz: number;
  tzName?: string;
  times?: PrayerTimesMap;
}

export type SalahKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type AlarmSoundId = 'azan_takbir_chime' | 'azan_makkah_call' | 'gentle_chime';

export interface PrayerAlarmRule {
  azan?: boolean;
  jamaat?: boolean;
  offset?: number;
  enabled?: boolean;
  jamaatTime?: string;
  sound?: AlarmSoundId;
  updatedAt?: number;
}

export type PrayerAdjustmentsMap = Record<PrayerKey, number>;

export interface StoredLocationHierarchy {
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  town?: string;
  locality?: string;
}

export interface PrayerPrefs {
  city: string;
  method: string;
  madhab?: AsrMadhab;
  highLatitudeRule?: HighLatRuleSetting;
  adjustments?: Partial<PrayerAdjustmentsMap>;
  customFajrAngle?: number;
  customIshaAngle?: number;
  coords: { lat: number; lng: number } | null;
  placeLabel: string;
  placeLabelUr: string;
  placeLocality?: string;
  locationHierarchy?: StoredLocationHierarchy;
  tzName?: string;
  tzOffsetMinutes?: number;
  accuracyMeters?: number;
  detectedAt?: number;
  locationMode?: 'auto' | 'gps' | 'manual';
  locationSetupDone?: boolean;
  alarms: Record<SalahKey, PrayerAlarmRule>;
}

export interface PrayerCalculationOptions {
  madhab?: AsrMadhab;
  highLatitudeRule?: HighLatRuleSetting;
  adjustments?: Partial<PrayerAdjustmentsMap>;
  customFajrAngle?: number;
  customIshaAngle?: number;
  tzName?: string;
}

export type HijriCalendarMethod = 'umalqura' | 'tabular' | 'local';

export interface WallClockParts {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  weekdayIndex: number; // 0 = Sunday .. 6 = Saturday
  dateKey: string; // YYYY-MM-DD
}

export interface IslamicDateOptions {
  adjustmentDays?: number;
  locale?: string;
  location?: {
    lat: number;
    lng: number;
    tz?: number;
    tzName?: string;
    id?: string;
    name?: string;
    nameUr?: string;
  };
  prayerMethod?: string;
  madhab?: AsrMadhab;
  highLatitudeRule?: HighLatRuleSetting;
  adjustments?: Partial<PrayerAdjustmentsMap>;
  customFajrAngle?: number;
  customIshaAngle?: number;
  tzOffsetHours?: number;
}

export interface IslamicDateResult {
  day: string;
  dayNumber: number;
  month: string;
  monthNumber: number;
  year: string;
  yearNumber: number;
  weekday: string;
  era: string;
  formatted: string;
  calendarMethod: HijriCalendarMethod;
  resolvedCalendarName: string;
  adjustmentDays: number;
  maghribTime: string;
  hasMaghribOccurred: boolean;
  nextTransitionAt: Date;
  localDateKey: string;
  effectiveGregorianKey: string;
}

export const DEFAULT_PRAYER_ADJUSTMENTS: PrayerAdjustmentsMap = {
  fajr: 0,
  sunrise: 0,
  dhuhr: 0,
  asr: 0,
  maghrib: 0,
  isha: 0,
};

export interface MethodMetadata {
  id: string;
  fajrAngle: number;
  ishaAngle: number;
  ishaInterval?: number;
  maghribAngle?: number;
  regionHintEn: string;
  regionHintUr: string;
}

export const METHOD_METADATA: Record<string, MethodMetadata> = {
  karachi: {
    id: 'karachi',
    fajrAngle: 18,
    ishaAngle: 18,
    regionHintEn: 'Pakistan, India, Bangladesh & South Asia',
    regionHintUr: 'پاکستان، بھارت، بنگلہ دیش اور جنوبی ایشیا',
  },
  mwl: {
    id: 'mwl',
    fajrAngle: 18,
    ishaAngle: 17,
    regionHintEn: 'Europe, Far East & parts of the Americas',
    regionHintUr: 'یورپ، مشرقِ بعید اور عمومی عالمی معیار',
  },
  isna: {
    id: 'isna',
    fajrAngle: 15,
    ishaAngle: 15,
    regionHintEn: 'North America (USA & Canada)',
    regionHintUr: 'شمالی امریکہ (امریکہ و کینیڈا)',
  },
  umm: {
    id: 'umm',
    fajrAngle: 18.5,
    ishaAngle: 0,
    ishaInterval: 90,
    regionHintEn: 'Arabian Peninsula & Saudi Arabia',
    regionHintUr: 'جزیرۃ العرب اور سعودی عرب',
  },
  egypt: {
    id: 'egypt',
    fajrAngle: 19.5,
    ishaAngle: 17.5,
    regionHintEn: 'Africa, Egypt, Syria & parts of Asia',
    regionHintUr: 'مصر، افریقہ اور مشرقِ وسطیٰ',
  },
  moonsighting: {
    id: 'moonsighting',
    fajrAngle: 18,
    ishaAngle: 18,
    regionHintEn: 'High-latitude & Shafaq seasonal adjustment',
    regionHintUr: 'بلند عرضِ بلد اور موسمی شفق معیار',
  },
  dubai: {
    id: 'dubai',
    fajrAngle: 18.2,
    ishaAngle: 18.2,
    regionHintEn: 'United Arab Emirates',
    regionHintUr: 'متحدہ عرب امارات',
  },
  kuwait: {
    id: 'kuwait',
    fajrAngle: 18,
    ishaAngle: 17.5,
    regionHintEn: 'Kuwait',
    regionHintUr: 'کویت',
  },
  qatar: {
    id: 'qatar',
    fajrAngle: 18,
    ishaAngle: 0,
    ishaInterval: 90,
    regionHintEn: 'Qatar',
    regionHintUr: 'قطر',
  },
  singapore: {
    id: 'singapore',
    fajrAngle: 20,
    ishaAngle: 18,
    regionHintEn: 'Singapore, Malaysia & Indonesia',
    regionHintUr: 'سنگاپور، ملائیشیا اور انڈونیشیا',
  },
  turkey: {
    id: 'turkey',
    fajrAngle: 18,
    ishaAngle: 17,
    regionHintEn: 'Türkiye & European Diyanet',
    regionHintUr: 'ترکیہ (دیانت)',
  },
  tehran: {
    id: 'tehran',
    fajrAngle: 17.7,
    ishaAngle: 14,
    maghribAngle: 4.5,
    regionHintEn: 'Tehran Institute of Geophysics',
    regionHintUr: 'تہران یونیورسٹی',
  },
  custom: {
    id: 'custom',
    fajrAngle: 18,
    ishaAngle: 18,
    regionHintEn: 'User-defined Fajr & Isha twilight angles',
    regionHintUr: 'صارف کے مقرر کردہ فجر و عشاء زاویے',
  },
};

const deg2rad = (deg: number) => (deg * Math.PI) / 180;
const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');
const clampNumber = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

export const getLocalTimezoneHours = (date: Date = new Date()): number =>
  -date.getTimezoneOffset() / 60;

export function getDeviceTimezoneName(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

export function getUtcOffsetHoursForZone(
  date: Date = new Date(),
  tzName?: string,
  fallbackHours?: number
): number {
  const safeDate = Number.isFinite(date.getTime()) ? date : new Date();
  if (tzName && tzName.trim()) {
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: tzName.trim(),
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      });
      const parts = fmt.formatToParts(safeDate);
      const getNum = (t: string) => Number(parts.find((p) => p.type === t)?.value);
      const y = getNum('year');
      const m = getNum('month');
      const d = getNum('day');
      const hh = getNum('hour');
      const mm = getNum('minute');
      const ss = getNum('second');
      if ([y, m, d, hh, mm, ss].every(Number.isFinite)) {
        const asUtcMs = Date.UTC(y, m - 1, d, hh % 24, mm, ss);
        const diffMinutes = Math.round((asUtcMs - safeDate.getTime()) / 60000);
        return diffMinutes / 60;
      }
    } catch {
      // Invalid IANA zone string: fall through cleanly
    }
  }
  if (typeof fallbackHours === 'number' && Number.isFinite(fallbackHours)) {
    return fallbackHours;
  }
  return getLocalTimezoneHours(safeDate);
}

export function formatUtcOffset(offsetHours: number): string {
  const totalMins = Math.round(offsetHours * 60);
  const sign = totalMins >= 0 ? '+' : '-';
  const absMins = Math.abs(totalMins);
  const hh = Math.floor(absMins / 60);
  const mm = absMins % 60;
  return mm === 0 ? `UTC${sign}${hh}` : `UTC${sign}${hh}:${pad2(mm)}`;
}

export function formatTimezoneSummary(tzName?: string, offsetHours?: number): string {
  const offset =
    typeof offsetHours === 'number' && Number.isFinite(offsetHours)
      ? formatUtcOffset(offsetHours)
      : formatUtcOffset(getUtcOffsetHoursForZone(new Date(), tzName));
  return tzName ? `${tzName} (${offset})` : offset;
}

export function getWallClockParts(
  date: Date = new Date(),
  tzOffsetHours?: number,
  tzName?: string
): WallClockParts {
  const safeDate = Number.isFinite(date.getTime()) ? date : new Date();
  const effectiveOffset =
    tzName && tzName.trim()
      ? getUtcOffsetHoursForZone(safeDate, tzName, tzOffsetHours)
      : tzOffsetHours;
  const deviceTzHours = getLocalTimezoneHours(safeDate);

  if (
    typeof effectiveOffset === 'number' &&
    Number.isFinite(effectiveOffset) &&
    Math.abs(effectiveOffset - deviceTzHours) > 1e-6
  ) {
    const shifted = new Date(safeDate.getTime() + effectiveOffset * 3600000);
    const year = shifted.getUTCFullYear();
    const month = shifted.getUTCMonth() + 1;
    const day = shifted.getUTCDate();
    return {
      year,
      month,
      day,
      hours: shifted.getUTCHours(),
      minutes: shifted.getUTCMinutes(),
      seconds: shifted.getUTCSeconds(),
      weekdayIndex: shifted.getUTCDay(),
      dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
    };
  }

  const year = safeDate.getFullYear();
  const month = safeDate.getMonth() + 1;
  const day = safeDate.getDate();
  return {
    year,
    month,
    day,
    hours: safeDate.getHours(),
    minutes: safeDate.getMinutes(),
    seconds: safeDate.getSeconds(),
    weekdayIndex: safeDate.getDay(),
    dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
  };
}

export function parseTimeToSeconds(timeStr: string): number | null {
  const match = String(timeStr ?? '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  const s = Number(match[3] ?? 0);
  if (!Number.isFinite(h) || !Number.isFinite(m) || !Number.isFinite(s)) return null;
  if (h < 0 || h > 23 || m < 0 || m > 59 || s < 0 || s > 59) return null;
  return h * 3600 + m * 60 + s;
}

export function resolveEffectiveMadhab(
  method: string,
  madhab?: AsrMadhab | null
): AsrMadhab {
  if (madhab === 'hanafi' || madhab === 'shafi') return madhab;
  return method === 'karachi' ? 'hanafi' : 'shafi';
}

export function buildAdhanParameters(
  method: string,
  coordinates: Coordinates,
  options: PrayerCalculationOptions = {}
): CalculationParameters {
  let params: CalculationParameters;
  switch (method) {
    case 'karachi':
      params = CalculationMethod.Karachi();
      break;
    case 'mwl':
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case 'isna':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'umm':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'egypt':
      params = CalculationMethod.Egyptian();
      break;
    case 'moonsighting':
      params = CalculationMethod.MoonsightingCommittee();
      break;
    case 'dubai':
      params = CalculationMethod.Dubai();
      break;
    case 'kuwait':
      params = CalculationMethod.Kuwait();
      break;
    case 'qatar':
      params = CalculationMethod.Qatar();
      break;
    case 'singapore':
      params = CalculationMethod.Singapore();
      break;
    case 'turkey':
      params = CalculationMethod.Turkey();
      break;
    case 'tehran':
      params = CalculationMethod.Tehran();
      break;
    case 'custom': {
      params = CalculationMethod.Other();
      const fajrAngle = Number(options.customFajrAngle);
      const ishaAngle = Number(options.customIshaAngle);
      params.fajrAngle = Number.isFinite(fajrAngle) ? clampNumber(fajrAngle, 9, 25) : 18;
      params.ishaAngle = Number.isFinite(ishaAngle) ? clampNumber(ishaAngle, 9, 25) : 18;
      break;
    }
    default:
      params = CalculationMethod.Karachi();
      break;
  }

  const resolvedMadhab = resolveEffectiveMadhab(method, options.madhab);
  params.madhab = resolvedMadhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;

  switch (options.highLatitudeRule) {
    case 'middleofthenight':
      params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;
      break;
    case 'seventhofthenight':
      params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
      break;
    case 'twilightangle':
      params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
      break;
    default:
      params.highLatitudeRule = HighLatitudeRule.recommended(coordinates);
      break;
  }

  const adj = options.adjustments;
  if (adj) {
    const cleanAdj = (v?: number) =>
      typeof v === 'number' && Number.isFinite(v) ? clampNumber(Math.trunc(v), -60, 60) : 0;
    params.adjustments.fajr = cleanAdj(adj.fajr);
    params.adjustments.sunrise = cleanAdj(adj.sunrise);
    params.adjustments.dhuhr = cleanAdj(adj.dhuhr);
    params.adjustments.asr = cleanAdj(adj.asr);
    params.adjustments.maghrib = cleanAdj(adj.maghrib);
    params.adjustments.isha = cleanAdj(adj.isha);
  }

  return params;
}

function formatInstantInZone(instant: Date, tzOffsetHours: number, tzName?: string): string {
  if (!Number.isFinite(instant.getTime())) return '00:00';
  if (tzName && tzName.trim()) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: tzName.trim(),
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(instant);
      const hh = Number(parts.find((p) => p.type === 'hour')?.value);
      const mm = Number(parts.find((p) => p.type === 'minute')?.value);
      if (Number.isFinite(hh) && Number.isFinite(mm)) {
        return `${pad2(hh % 24)}:${pad2(mm)}`;
      }
    } catch {
      // fallback to fixed offset below
    }
  }
  const shifted = new Date(instant.getTime() + tzOffsetHours * 3600000);
  return `${pad2(shifted.getUTCHours())}:${pad2(shifted.getUTCMinutes())}`;
}

export function calculatePrayerTimes(
  lat: number,
  lng: number,
  tz: number,
  date: Date = new Date(),
  method: string = 'karachi',
  options: PrayerCalculationOptions = {}
): PrayerTimesMap {
  const safeDate = Number.isFinite(date.getTime()) ? date : new Date();
  const effectiveTz = getUtcOffsetHoursForZone(safeDate, options.tzName, tz);
  const clock = getWallClockParts(safeDate, effectiveTz, options.tzName);
  // adhan reads local getFullYear/getMonth/getDate from the Date instance
  const civilDate = new Date(clock.year, clock.month - 1, clock.day, 12, 0, 0);
  const coordinates = new Coordinates(lat, lng);
  const params = buildAdhanParameters(method, coordinates, options);
  const pt = new PrayerTimes(coordinates, civilDate, params);

  return {
    fajr: formatInstantInZone(pt.fajr, effectiveTz, options.tzName),
    sunrise: formatInstantInZone(pt.sunrise, effectiveTz, options.tzName),
    dhuhr: formatInstantInZone(pt.dhuhr, effectiveTz, options.tzName),
    asr: formatInstantInZone(pt.asr, effectiveTz, options.tzName),
    maghrib: formatInstantInZone(pt.maghrib, effectiveTz, options.tzName),
    isha: formatInstantInZone(pt.isha, effectiveTz, options.tzName),
  };
}

const INIT_DATE = new Date();

function attachLazyCityTimes(
  entry: Omit<CityEntry, 'times'>,
  compute: () => PrayerTimesMap
): CityEntry {
  let cached: PrayerTimesMap | undefined;
  Object.defineProperty(entry, 'times', {
    enumerable: false,
    configurable: true,
    get() {
      if (!cached) {
        cached = compute();
      }
      return cached;
    },
  });
  return entry as CityEntry;
}

export const ALL_CITIES: CityEntry[] = [
  ...PK_CITIES.map((c) =>
    attachLazyCityTimes(
      {
        id: c.id,
        name: c.name,
        nameUr: c.nameUr,
        country: 'Pakistan',
        region: c.region,
        lat: c.lat,
        lng: c.lng,
        tz: 5,
        tzName: 'Asia/Karachi',
      },
      () =>
        calculatePrayerTimes(c.lat, c.lng, 5, INIT_DATE, 'karachi', {
          madhab: 'hanafi',
          tzName: 'Asia/Karachi',
        })
    )
  ),
  ...GLOBAL_CITIES.map((c) => {
    const tzHours = getUtcOffsetHoursForZone(INIT_DATE, c.tzName, c.tz);
    return attachLazyCityTimes(
      {
        ...c,
        tz: tzHours,
      },
      () =>
        calculatePrayerTimes(c.lat, c.lng, tzHours, INIT_DATE, 'mwl', {
          tzName: c.tzName,
        })
    );
  }),
];

export const getCityById = (id: string): CityEntry =>
  ALL_CITIES.find((c) => c.id === id) ?? ALL_CITIES[0];

export function detectDefaultCityForTimezone(
  tzHours: number = getLocalTimezoneHours(),
  tzName: string = getDeviceTimezoneName()
): string {
  if (tzName) {
    const byZone = ALL_CITIES.find((c) => c.tzName === tzName);
    if (byZone) return byZone.id;
  }
  const exact = ALL_CITIES.find((c) => Math.abs(c.tz - tzHours) < 0.25);
  if (exact) return exact.id;
  let closest = ALL_CITIES[0];
  let bestDiff = Math.abs(closest.tz - tzHours);
  for (const city of ALL_CITIES) {
    const diff = Math.abs(city.tz - tzHours);
    if (diff < bestDiff) {
      bestDiff = diff;
      closest = city;
    }
  }
  return closest.id;
}

export function resolvePlace(
  cityId: string,
  coords: { lat: number; lng: number } | null,
  placeLabel: string,
  placeLabelUr: string,
  now: Date = new Date(),
  tzNameOverride?: string,
  tzOffsetMinutesOverride?: number
): CityEntry {
  if (coords) {
    const activeTzName = tzNameOverride || getDeviceTimezoneName() || undefined;
    const fallbackHours =
      typeof tzOffsetMinutesOverride === 'number' && Number.isFinite(tzOffsetMinutesOverride)
        ? tzOffsetMinutesOverride / 60
        : getLocalTimezoneHours(now);
    const tz = getUtcOffsetHoursForZone(now, activeTzName, fallbackHours);
    return {
      id: 'gps',
      name: placeLabel || 'My location',
      nameUr: placeLabelUr || placeLabel || 'میرا مقام',
      country: '',
      lat: coords.lat,
      lng: coords.lng,
      tz,
      tzName: activeTzName,
    };
  }
  const city = getCityById(cityId);
  const dynamicTz = getUtcOffsetHoursForZone(now, city.tzName, city.tz);
  return {
    ...city,
    tz: dynamicTz,
  };
}

export const timeToMinutes = (hhmm: string): number => {
  const [h, m] = String(hhmm ?? '')
    .split(':')
    .map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
};

export const KAABA_COORDS = { lat: 21.4225, lng: 39.8262 };

export function getQiblaBearing(lat: number, lng: number): number {
  const bearing = Qibla(new Coordinates(lat, lng));
  if (!Number.isFinite(bearing)) return 0;
  return ((bearing % 360) + 360) % 360;
}

export function getCompassCardinal(deg: number): string {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = deg2rad(lat2 - lat1);
  const dLng = deg2rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(Math.max(0, a))));
}

export const distanceKm = haversineKm;

export const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhul Qa'dah",
  'Dhul Hijjah',
] as const;

export const HIJRI_MONTHS_UR = [
  'محرم',
  'صفر',
  'ربیع الاول',
  'ربیع الثانی',
  'جمادی الاول',
  'جمادی الثانی',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذوالقعدہ',
  'ذوالحجہ',
] as const;

export const HIJRI_CALENDAR_METHODS: Array<{
  id: HijriCalendarMethod;
  name: string;
  nameUr: string;
}> = [
  { id: 'umalqura', name: 'Umm al-Qura', nameUr: 'ام القریٰ' },
  { id: 'tabular', name: 'Calculated (Tabular)', nameUr: 'حسابی / فلکی' },
  { id: 'local', name: 'Local Moon Sighting', nameUr: 'مقامی رویتِ ہلال' },
];

function gregorianCivilToHijriTabular(
  year: number,
  month: number,
  day: number
): { day: number; month: number; year: number } {
  const mAdj = month > 2 ? month : month + 12;
  const yAdj = month > 2 ? year : year - 1;
  const a = Math.floor(yAdj / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (yAdj + 4716)) + Math.floor(30.6001 * (mAdj + 1)) + day + b - 1524;

  const iyear = 10631 / 30;
  const epochAstro = 1948084;
  const shift1 = 8.01 / 60;

  let z = jd - epochAstro;
  const cyc = Math.floor(z / 10631);
  z -= 10631 * cyc;
  const j = Math.floor((z - shift1) / iyear);
  const iy = 30 * cyc + j;
  z -= Math.floor(j * iyear + shift1);

  let im = Math.floor((z + 28.5001) / 29.5);
  if (im === 13) im = 12;
  const id = Math.floor(z - Math.floor(29.5001 * im - 29));

  return {
    day: Math.max(1, Math.min(30, id)),
    month: Math.max(1, Math.min(12, im)),
    year: iy,
  };
}

function calculateHijriNumericForUtcNoon(
  utcNoonDate: Date,
  calendarMethod: HijriCalendarMethod = 'umalqura'
): { day: number; month: number; year: number; resolvedCalendarName: string } {
  const preferredCal =
    calendarMethod === 'tabular' ? 'islamic-civil' : 'islamic-umalqura';

  try {
    const fmt = new Intl.DateTimeFormat(`en-u-ca-${preferredCal}`, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const resolvedCal = fmt.resolvedOptions().calendar ?? '';
    if (resolvedCal.startsWith('islamic')) {
      const parts = fmt.formatToParts(utcNoonDate);
      const d = Number(parts.find((p) => p.type === 'day')?.value);
      const m = Number(parts.find((p) => p.type === 'month')?.value);
      const y = Number((parts.find((p) => p.type === 'year')?.value ?? '').replace(/\D+/g, ''));
      if (d >= 1 && d <= 30 && m >= 1 && m <= 12 && y >= 1300 && y <= 1650) {
        return { day: d, month: m, year: y, resolvedCalendarName: resolvedCal };
      }
    }
  } catch {
    // Fall back to deterministic tabular algorithmic conversion if Intl Islamic calendar is unavailable
  }

  const tabular = gregorianCivilToHijriTabular(
    utcNoonDate.getUTCFullYear(),
    utcNoonDate.getUTCMonth() + 1,
    utcNoonDate.getUTCDate()
  );
  return { ...tabular, resolvedCalendarName: 'tabular-algorithmic' };
}

export function getIslamicDate(
  currentDateTime: Date = new Date(),
  maghribTime?: string | Date | null,
  calendarMethod: HijriCalendarMethod = 'umalqura',
  options: IslamicDateOptions = {}
): IslamicDateResult {
  const safeNow = Number.isFinite(currentDateTime.getTime()) ? currentDateTime : new Date();
  const locale = options.locale === 'ur' ? 'ur' : 'en';
  const rawAdj = Number(options.adjustmentDays ?? 0);
  const safeAdjustment = Number.isFinite(rawAdj) ? Math.max(-2, Math.min(2, Math.trunc(rawAdj))) : 0;

  const fallbackCity = ALL_CITIES[0];
  const locLat = options.location?.lat ?? fallbackCity.lat;
  const locLng = options.location?.lng ?? fallbackCity.lng;
  const tzName = options.location?.tzName;
  const effectiveTz = getUtcOffsetHoursForZone(
    safeNow,
    tzName,
    typeof options.tzOffsetHours === 'number' && Number.isFinite(options.tzOffsetHours)
      ? options.tzOffsetHours
      : typeof options.location?.tz === 'number' && Number.isFinite(options.location.tz)
        ? options.location.tz
        : getLocalTimezoneHours(safeNow)
  );

  const wall = getWallClockParts(safeNow, effectiveTz, tzName);
  const currentSeconds = wall.hours * 3600 + wall.minutes * 60 + wall.seconds;
  const prayerMethod = options.prayerMethod ?? 'karachi';
  const calcOpts: PrayerCalculationOptions = {
    madhab: options.madhab,
    highLatitudeRule: options.highLatitudeRule,
    adjustments: options.adjustments,
    customFajrAngle: options.customFajrAngle,
    customIshaAngle: options.customIshaAngle,
    tzName,
  };

  let resolvedMaghribStr = '';
  let maghribSeconds: number | null = null;
  let explicitMaghribInstant: Date | null = null;

  if (maghribTime instanceof Date && Number.isFinite(maghribTime.getTime())) {
    explicitMaghribInstant = maghribTime;
    const mClock = getWallClockParts(maghribTime, effectiveTz, tzName);
    resolvedMaghribStr = `${pad2(mClock.hours)}:${pad2(mClock.minutes)}`;
    maghribSeconds = mClock.hours * 3600 + mClock.minutes * 60 + mClock.seconds;
  } else if (typeof maghribTime === 'string') {
    const parsed = parseTimeToSeconds(maghribTime);
    if (parsed !== null) {
      maghribSeconds = parsed;
      resolvedMaghribStr = maghribTime.trim().slice(0, 5);
    }
  }

  if (maghribSeconds === null) {
    const calculatedToday = calculatePrayerTimes(
      locLat,
      locLng,
      effectiveTz,
      safeNow,
      prayerMethod,
      calcOpts
    );
    resolvedMaghribStr = calculatedToday.maghrib;
    maghribSeconds = parseTimeToSeconds(calculatedToday.maghrib) ?? 18 * 3600;
  }

  const hasMaghribOccurred = explicitMaghribInstant
    ? safeNow.getTime() >= explicitMaghribInstant.getTime()
    : currentSeconds >= maghribSeconds;

  const totalDayShift = (hasMaghribOccurred ? 1 : 0) + safeAdjustment;
  const effectiveUtcNoon = new Date(Date.UTC(wall.year, wall.month - 1, wall.day + totalDayShift, 12, 0, 0));

  const { day, month, year, resolvedCalendarName } = calculateHijriNumericForUtcNoon(
    effectiveUtcNoon,
    calendarMethod
  );

  const monthNames = locale === 'ur' ? HIJRI_MONTHS_UR : HIJRI_MONTHS_EN;
  const monthName = monthNames[month - 1] ?? monthNames[0];

  let weekday = '';
  try {
    weekday = new Intl.DateTimeFormat(locale === 'ur' ? 'ur' : 'en', {
      timeZone: 'UTC',
      weekday: 'long',
    }).format(effectiveUtcNoon);
  } catch {
    weekday = '';
  }

  const era = locale === 'ur' ? 'ہجری' : 'AH';
  const formatted = `${day} ${monthName} ${year} ${era}`;

  let nextTransitionAt: Date;
  if (!hasMaghribOccurred) {
    nextTransitionAt = explicitMaghribInstant
      ? explicitMaghribInstant
      : new Date(safeNow.getTime() + Math.max(0, maghribSeconds - currentSeconds) * 1000);
  } else {
    const tomorrowProbe = new Date(safeNow.getTime() + 86400000);
    const tomorrowMaghrib = calculatePrayerTimes(
      locLat,
      locLng,
      effectiveTz,
      tomorrowProbe,
      prayerMethod,
      calcOpts
    ).maghrib;
    const tomorrowSec = parseTimeToSeconds(tomorrowMaghrib) ?? maghribSeconds;
    nextTransitionAt = new Date(safeNow.getTime() + (86400 - currentSeconds + tomorrowSec) * 1000);
  }

  const effY = effectiveUtcNoon.getUTCFullYear();
  const effM = effectiveUtcNoon.getUTCMonth() + 1;
  const effD = effectiveUtcNoon.getUTCDate();

  return {
    day: String(day),
    dayNumber: day,
    month: monthName,
    monthNumber: month,
    year: String(year),
    yearNumber: year,
    weekday,
    era,
    formatted,
    calendarMethod,
    resolvedCalendarName,
    adjustmentDays: safeAdjustment,
    maghribTime: resolvedMaghribStr,
    hasMaghribOccurred,
    nextTransitionAt,
    localDateKey: wall.dateKey,
    effectiveGregorianKey: `${effY}-${pad2(effM)}-${pad2(effD)}`,
  };
}

export function getHijriParts(
  date: Date = new Date(),
  locale: string = 'en',
  adjustmentDays: number = 0,
  options: Omit<IslamicDateOptions, 'adjustmentDays' | 'locale'> & {
    maghribTime?: string | Date | null;
    calendarMethod?: HijriCalendarMethod;
  } = {}
) {
  const res = getIslamicDate(
    date,
    options.maghribTime,
    options.calendarMethod ?? 'umalqura',
    {
      ...options,
      locale,
      adjustmentDays,
    }
  );

  return {
    day: res.day,
    month: res.month,
    monthNumber: res.monthNumber,
    year: res.year,
    weekday: res.weekday,
    maghribTime: res.maghribTime,
    hasMaghribOccurred: res.hasMaghribOccurred,
    formatted: res.formatted,
  };
}

export function formatHijriDate(
  date: Date = new Date(),
  locale: string = 'en',
  adjustmentDays: number = 0,
  options: Omit<IslamicDateOptions, 'adjustmentDays' | 'locale'> & {
    maghribTime?: string | Date | null;
    calendarMethod?: HijriCalendarMethod;
  } = {}
): string {
  return getHijriParts(date, locale, adjustmentDays, options).formatted;
}

export function getGregorianParts(
  date: Date = new Date(),
  locale: string = 'en',
  tzOffsetHours?: number,
  tzName?: string
) {
  const wall = getWallClockParts(date, tzOffsetHours, tzName);
  const utcNoon = new Date(Date.UTC(wall.year, wall.month - 1, wall.day, 12, 0, 0));
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    }).formatToParts(utcNoon);
    const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    return {
      day: pick('day') || String(wall.day),
      month: pick('month'),
      year: pick('year') || String(wall.year),
      weekday: pick('weekday'),
      dateKey: wall.dateKey,
    };
  } catch {
    return {
      day: String(wall.day),
      month: '',
      year: String(wall.year),
      weekday: '',
      dateKey: wall.dateKey,
    };
  }
}

export function createDefaultAlarms(): PrayerPrefs['alarms'] {
  return {
    fajr: { enabled: false, jamaat: false, jamaatTime: '', offset: 20 },
    dhuhr: { enabled: false, jamaat: false, jamaatTime: '', offset: 10 },
    asr: { enabled: false, jamaat: false, jamaatTime: '', offset: 15 },
    maghrib: { enabled: false, jamaat: false, jamaatTime: '', offset: 5 },
    isha: { enabled: false, jamaat: false, jamaatTime: '', offset: 15 },
  };
}

export function detectDefaultMethodForTimezone(
  tzHours: number = getLocalTimezoneHours(),
  tzName: string = getDeviceTimezoneName()
): { method: string; madhab: AsrMadhab } {
  const zone = tzName.toLowerCase();
  const isPakistan = zone === 'asia/karachi' || Math.abs(tzHours - 5) < 0.25;
  if (isPakistan) return { method: 'karachi', madhab: 'hanafi' };
  if (zone.startsWith('asia/kolkata') || zone.startsWith('asia/dhaka')) {
    return { method: 'karachi', madhab: 'hanafi' };
  }
  if (zone === 'asia/riyadh') return { method: 'umm', madhab: 'shafi' };
  if (zone === 'asia/dubai') return { method: 'dubai', madhab: 'shafi' };
  if (zone === 'europe/istanbul') return { method: 'turkey', madhab: 'hanafi' };
  if (zone.startsWith('america/')) return { method: 'isna', madhab: 'shafi' };
  if (zone.startsWith('asia/singapore') || zone.startsWith('asia/kuala_lumpur')) {
    return { method: 'singapore', madhab: 'shafi' };
  }
  return { method: 'mwl', madhab: 'shafi' };
}

export function createDefaultPrayerPrefs(): PrayerPrefs {
  const tzHours = getLocalTimezoneHours();
  const tzName = getDeviceTimezoneName();
  const defaults = detectDefaultMethodForTimezone(tzHours, tzName);
  return {
    city: detectDefaultCityForTimezone(tzHours, tzName),
    method: defaults.method,
    madhab: defaults.madhab,
    highLatitudeRule: 'auto',
    adjustments: { ...DEFAULT_PRAYER_ADJUSTMENTS },
    customFajrAngle: 18,
    customIshaAngle: 18,
    coords: null,
    placeLabel: '',
    placeLabelUr: '',
    tzName: tzName || undefined,
    tzOffsetMinutes: -new Date().getTimezoneOffset(),
    locationMode: 'auto',
    locationSetupDone: false,
    alarms: createDefaultAlarms(),
  };
}

export function normalizePrayerPrefs(raw: Partial<PrayerPrefs> | null | undefined): PrayerPrefs {
  const base = createDefaultPrayerPrefs();
  if (!raw || typeof raw !== 'object') return base;
  const method = raw.method && METHOD_METADATA[raw.method] ? raw.method : base.method;
  const inferredSetupDone =
    typeof raw.locationSetupDone === 'boolean'
      ? raw.locationSetupDone
      : Boolean(
          raw.locationMode === 'gps' ||
            raw.locationMode === 'manual' ||
            raw.coords !== null && raw.coords !== undefined ||
            (raw.placeLabel && raw.placeLabel.trim().length > 0)
        );
  return {
    ...base,
    ...raw,
    method,
    locationSetupDone: inferredSetupDone,
    madhab: raw.madhab === 'hanafi' || raw.madhab === 'shafi' ? raw.madhab : resolveEffectiveMadhab(method),
    highLatitudeRule:
      raw.highLatitudeRule === 'middleofthenight' ||
      raw.highLatitudeRule === 'seventhofthenight' ||
      raw.highLatitudeRule === 'twilightangle' ||
      raw.highLatitudeRule === 'auto'
        ? raw.highLatitudeRule
        : 'auto',
    adjustments: {
      ...DEFAULT_PRAYER_ADJUSTMENTS,
      ...(raw.adjustments ?? {}),
    },
    customFajrAngle:
      typeof raw.customFajrAngle === 'number' && Number.isFinite(raw.customFajrAngle)
        ? raw.customFajrAngle
        : 18,
    customIshaAngle:
      typeof raw.customIshaAngle === 'number' && Number.isFinite(raw.customIshaAngle)
        ? raw.customIshaAngle
        : 18,
    alarms: {
      ...createDefaultAlarms(),
      ...(raw.alarms ?? {}),
    },
  };
}

const trimTime = (val: string): string => {
  const m = String(val ?? '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})/);
  if (!m) return '';
  return `${pad2(Number(m[1]))}:${pad2(Number(m[2]))}`;
};

const ALADHAN_METHOD_IDS: Record<string, number> = {
  karachi: 1,
  isna: 2,
  mwl: 3,
  umm: 4,
  egypt: 5,
  tehran: 7,
  kuwait: 9,
  qatar: 10,
  singapore: 11,
  turkey: 13,
  moonsighting: 15,
  dubai: 16,
  custom: 99,
};

const ALADHAN_CACHE_KEY = 'alnoor:prayer-api-cache';

interface CachedPrayerApiEntry {
  cacheKey: string;
  dateKey: string;
  times: PrayerTimesMap;
  tzName?: string;
  fetchedAt: number;
  source: 'aladhan';
}

function readPrayerApiCache(cacheKey: string): CachedPrayerApiEntry | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(ALADHAN_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, CachedPrayerApiEntry>;
    const hit = map?.[cacheKey];
    if (!hit || !hit.times || !hit.dateKey) return null;
    return hit;
  } catch {
    return null;
  }
}

function writePrayerApiCache(entry: CachedPrayerApiEntry): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const raw = window.localStorage.getItem(ALADHAN_CACHE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, CachedPrayerApiEntry>) : {};
    const keys = Object.keys(map);
    if (keys.length > 24) {
      keys
        .sort((a, b) => (map[a]?.fetchedAt ?? 0) - (map[b]?.fetchedAt ?? 0))
        .slice(0, keys.length - 18)
        .forEach((k) => delete map[k]);
    }
    map[entry.cacheKey] = entry;
    window.localStorage.setItem(ALADHAN_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function sanitizeApiTime(raw: unknown): string {
  const m = String(raw ?? '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})/);
  if (!m) return '';
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (!Number.isFinite(hh) || !Number.isFinite(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    return '';
  }
  return `${pad2(hh)}:${pad2(mm)}`;
}

function isValidTimeZoneName(tz?: string): tz is string {
  if (!tz || typeof tz !== 'string') return false;
  try {
    Intl.DateTimeFormat('en-US', { timeZone: tz.trim() });
    return true;
  } catch {
    return false;
  }
}

async function fetchAlAdhanTimings(params: {
  lat: number;
  lng: number;
  wall: WallClockParts;
  method: string;
  madhab: AsrMadhab;
  highLatitudeRule: HighLatRuleSetting;
  adjustments: PrayerAdjustmentsMap;
  customFajrAngle: number;
  customIshaAngle: number;
}): Promise<{ times: PrayerTimesMap; tzName?: string } | null> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  const methodId = ALADHAN_METHOD_IDS[params.method] ?? 1;
  const school = params.madhab === 'hanafi' ? 1 : 0;
  const dateSeg = `${pad2(params.wall.day)}-${pad2(params.wall.month)}-${params.wall.year}`;
  const query = new URLSearchParams({
    latitude: params.lat.toFixed(5),
    longitude: params.lng.toFixed(5),
    method: String(methodId),
    school: String(school),
  });

  if (params.method === 'custom') {
    query.set('methodSettings', `${params.customFajrAngle},null,${params.customIshaAngle}`);
  }

  if (params.highLatitudeRule === 'middleofthenight') {
    query.set('latitudeAdjustmentMethod', '1');
  } else if (params.highLatitudeRule === 'seventhofthenight') {
    query.set('latitudeAdjustmentMethod', '2');
  } else if (params.highLatitudeRule === 'twilightangle') {
    query.set('latitudeAdjustmentMethod', '3');
  }

  // AlAdhan tune order: Imsak,Fajr,Sunrise,Dhuhr,Asr,Maghrib,Sunset,Isha,Midnight
  const a = params.adjustments;
  if (Object.values(a).some((v) => v !== 0)) {
    query.set('tune', `0,${a.fajr},${a.sunrise},${a.dhuhr},${a.asr},${a.maghrib},0,${a.isha},0`);
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://api.aladhan.com/v1/timings/${dateSeg}?${query.toString()}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as {
      code?: number;
      data?: {
        timings?: Partial<Record<'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha', string>>;
        meta?: { timezone?: string };
      };
    };
    if (payload?.code !== 200 || !payload?.data?.timings) return null;
    const t = payload.data.timings;
    const fajr = sanitizeApiTime(t.Fajr);
    const sunrise = sanitizeApiTime(t.Sunrise);
    const dhuhr = sanitizeApiTime(t.Dhuhr);
    const asr = sanitizeApiTime(t.Asr);
    const maghrib = sanitizeApiTime(t.Maghrib);
    const isha = sanitizeApiTime(t.Isha);
    if (!fajr || !sunrise || !dhuhr || !asr || !maghrib || !isha) return null;
    const apiTz = payload.data.meta?.timezone?.trim();
    return {
      times: { fajr, sunrise, dhuhr, asr, maghrib, isha },
      tzName: isValidTimeZoneName(apiTz) ? apiTz : undefined,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export interface PrayerSourceMeta {
  provider: 'aladhan' | 'adhan';
  status: 'live' | 'loading' | 'offline';
  verifiedDateKey?: string;
  fetchedAt?: number;
  tzName?: string;
}

export function useResolvedPrayerTimes(prefs: PrayerPrefs, referenceDate?: Date) {
  const [liveDateTick, setLiveDateTick] = useState<number>(() => Date.now());
  const [refreshNonce, setRefreshNonce] = useState<number>(0);
  const [apiState, setApiState] = useState<{
    cacheKey: string;
    times: PrayerTimesMap;
    tzName?: string;
    dateKey: string;
    fetchedAt: number;
  } | null>(null);
  const [apiLoading, setApiLoading] = useState(false);

  const effectiveNow = useMemo(
    () => referenceDate ?? new Date(liveDateTick),
    [referenceDate, liveDateTick]
  );

  const basePlace = useMemo(
    () =>
      resolvePlace(
        prefs.city,
        prefs.coords,
        prefs.placeLabel,
        prefs.placeLabelUr,
        effectiveNow,
        prefs.tzName,
        prefs.tzOffsetMinutes
      ),
    [
      prefs.city,
      prefs.coords,
      prefs.placeLabel,
      prefs.placeLabelUr,
      prefs.tzName,
      prefs.tzOffsetMinutes,
      effectiveNow,
    ]
  );

  const resolvedTzName = useMemo(() => {
    if (
      apiState &&
      apiState.tzName &&
      apiState.cacheKey.startsWith(`${basePlace.lat.toFixed(2)},${basePlace.lng.toFixed(2)}|`)
    ) {
      return apiState.tzName;
    }
    return basePlace.tzName;
  }, [apiState, basePlace.lat, basePlace.lng, basePlace.tzName]);

  const place = useMemo<CityEntry>(() => {
    if (resolvedTzName && resolvedTzName !== basePlace.tzName) {
      return {
        ...basePlace,
        tzName: resolvedTzName,
        tz: getUtcOffsetHoursForZone(effectiveNow, resolvedTzName, basePlace.tz),
      };
    }
    return basePlace;
  }, [basePlace, resolvedTzName, effectiveNow]);

  const wall = useMemo(
    () => getWallClockParts(effectiveNow, place.tz, place.tzName),
    [effectiveNow, place.tz, place.tzName]
  );

  const stableDayDate = useMemo(
    () => new Date(wall.year, wall.month - 1, wall.day, 12, 0, 0),
    [wall.year, wall.month, wall.day]
  );

  const effectiveMadhab = resolveEffectiveMadhab(prefs.method, prefs.madhab);
  const fullAdj = useMemo<PrayerAdjustmentsMap>(
    () => ({ ...DEFAULT_PRAYER_ADJUSTMENTS, ...(prefs.adjustments ?? {}) }),
    [prefs.adjustments]
  );
  const highLatRule: HighLatRuleSetting = prefs.highLatitudeRule ?? 'auto';
  const customFajrAngle = prefs.customFajrAngle ?? 18;
  const customIshaAngle = prefs.customIshaAngle ?? 18;

  const cacheKey = useMemo(() => {
    const adjSig = `${fullAdj.fajr},${fullAdj.sunrise},${fullAdj.dhuhr},${fullAdj.asr},${fullAdj.maghrib},${fullAdj.isha}`;
    const customSig = prefs.method === 'custom' ? `:${customFajrAngle}:${customIshaAngle}` : '';
    return `${place.lat.toFixed(2)},${place.lng.toFixed(2)}|${wall.dateKey}|${prefs.method}${customSig}|${effectiveMadhab}|${highLatRule}|${adjSig}`;
  }, [
    place.lat,
    place.lng,
    wall.dateKey,
    prefs.method,
    effectiveMadhab,
    highLatRule,
    fullAdj,
    customFajrAngle,
    customIshaAngle,
  ]);

  // Immediate offline-first astronomical calculation using `adhan` library
  const calculatedTimes = useMemo(
    () =>
      calculatePrayerTimes(place.lat, place.lng, place.tz, stableDayDate, prefs.method, {
        madhab: prefs.madhab,
        highLatitudeRule: prefs.highLatitudeRule,
        adjustments: prefs.adjustments,
        customFajrAngle: prefs.customFajrAngle,
        customIshaAngle: prefs.customIshaAngle,
        tzName: place.tzName,
      }),
    [
      place.lat,
      place.lng,
      place.tz,
      place.tzName,
      wall.dateKey,
      stableDayDate,
      prefs.method,
      prefs.madhab,
      prefs.highLatitudeRule,
      prefs.adjustments,
      prefs.customFajrAngle,
      prefs.customIshaAngle,
    ]
  );

  // Sync with AlAdhan API for the current date & coordinates (cached locally per day; skips when offline)
  useEffect(() => {
    if (!prefs.locationSetupDone) return;
    let cancelled = false;

    const cached = readPrayerApiCache(cacheKey);
    if (cached && cached.dateKey === wall.dateKey && refreshNonce === 0) {
      setApiState({
        cacheKey: cached.cacheKey,
        times: cached.times,
        tzName: cached.tzName,
        dateKey: cached.dateKey,
        fetchedAt: cached.fetchedAt,
      });
      setApiLoading(false);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setApiLoading(false);
      return;
    }

    setApiLoading(true);
    void fetchAlAdhanTimings({
      lat: place.lat,
      lng: place.lng,
      wall,
      method: prefs.method,
      madhab: effectiveMadhab,
      highLatitudeRule: highLatRule,
      adjustments: fullAdj,
      customFajrAngle,
      customIshaAngle,
    }).then((res) => {
      if (cancelled) return;
      setApiLoading(false);
      if (!res) return;
      const entry: CachedPrayerApiEntry = {
        cacheKey,
        dateKey: wall.dateKey,
        times: res.times,
        tzName: res.tzName,
        fetchedAt: Date.now(),
        source: 'aladhan',
      };
      writePrayerApiCache(entry);
      setApiState({
        cacheKey: entry.cacheKey,
        times: entry.times,
        tzName: entry.tzName,
        dateKey: entry.dateKey,
        fetchedAt: entry.fetchedAt,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [
    prefs.locationSetupDone,
    cacheKey,
    refreshNonce,
    place.lat,
    place.lng,
    wall.year,
    wall.month,
    wall.day,
    wall.dateKey,
    prefs.method,
    effectiveMadhab,
    highLatRule,
    fullAdj,
    customFajrAngle,
    customIshaAngle,
  ]);

  const activeApiHit = apiState && apiState.cacheKey === cacheKey && apiState.dateKey === wall.dateKey
    ? apiState
    : null;

  const times = activeApiHit ? activeApiHit.times : calculatedTimes;
  const status: 'live' | 'loading' | 'offline' = activeApiHit
    ? 'live'
    : apiLoading
      ? 'loading'
      : 'offline';

  const sourceMeta = useMemo<PrayerSourceMeta>(
    () => ({
      provider: activeApiHit ? 'aladhan' : 'adhan',
      status,
      verifiedDateKey: activeApiHit?.dateKey ?? wall.dateKey,
      fetchedAt: activeApiHit?.fetchedAt,
      tzName: place.tzName,
    }),
    [activeApiHit, status, wall.dateKey, place.tzName]
  );

  useEffect(() => {
    if (referenceDate) return;
    const bump = () => setLiveDateTick(Date.now());
    const msInDay =
      (86400 - (wall.hours * 3600 + wall.minutes * 60 + wall.seconds)) * 1000 + 80;
    const midnightTimer = window.setTimeout(bump, Math.max(500, Math.min(msInDay, 3600 * 1000)));
    const onVisible = () => {
      if (document.visibilityState === 'visible') bump();
    };
    window.addEventListener('focus', bump);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', bump);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [referenceDate, wall.hours, wall.minutes, wall.seconds]);

  const refresh = useCallback(() => {
    setLiveDateTick(Date.now());
    setRefreshNonce((n) => n + 1);
  }, []);

  return {
    times,
    place,
    status,
    sourceMeta,
    refresh,
  };
}

export const CHRONOLOGICAL_EVENT_ORDER: PrayerKey[] = [
  'fajr',
  'sunrise',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export function resolveTomorrowFajr(
  times: PrayerTimesMap,
  now: Date,
  place: Pick<CityEntry, 'lat' | 'lng' | 'tz' | 'tzName'>,
  method: string,
  options: PrayerCalculationOptions = {}
): string {
  const tomorrow = new Date(now.getTime() + 86400000);
  const calc = calculatePrayerTimes(place.lat, place.lng, place.tz, tomorrow, method, {
    ...options,
    tzName: options.tzName ?? place.tzName,
  });
  return calc.fajr || times.fajr;
}

export interface NextPrayerResult {
  key: PrayerKey;
  label: string;
  labelUr: string;
  time: string;
  secondsLeft: number;
  clock: string;
  progress: number;
  isPrayer: boolean;
  isTomorrow: boolean;
  targetTimestampMs: number;
}

export function computeNextPrayer(
  times: PrayerTimesMap,
  now: Date,
  tzOffsetHours?: number,
  tomorrowFajr?: string,
  tzName?: string
): NextPrayerResult {
  const getMeta = (k: PrayerKey) => PRAYER_LABELS.find((p) => p.key === k)!;
  const wall = getWallClockParts(now, tzOffsetHours, tzName);
  const currentSec = wall.hours * 3600 + wall.minutes * 60 + wall.seconds;

  const events = CHRONOLOGICAL_EVENT_ORDER.map((key) => ({
    key,
    sec: timeToMinutes(times[key]) * 60,
  }));

  let nextIdx = -1;
  for (let i = 0; i < events.length; i += 1) {
    if (events[i].sec > currentSec) {
      nextIdx = i;
      break;
    }
  }

  let nextKey: PrayerKey;
  let targetSec: number;
  let prevRef: number;
  let isTomorrow = false;
  let displayTime: string;

  if (nextIdx !== -1) {
    nextKey = events[nextIdx].key;
    targetSec = events[nextIdx].sec;
    displayTime = times[nextKey];
    if (nextIdx === 0) {
      prevRef = events[events.length - 1].sec - 86400;
    } else {
      prevRef = events[nextIdx - 1].sec;
    }
  } else {
    isTomorrow = true;
    nextKey = 'fajr';
    const nextFajrStr = tomorrowFajr && trimTime(tomorrowFajr) ? trimTime(tomorrowFajr) : times.fajr;
    displayTime = nextFajrStr;
    targetSec = timeToMinutes(nextFajrStr) * 60 + 86400;
    prevRef = events[events.length - 1].sec;
  }

  const secondsLeft = Math.max(0, targetSec - currentSec);
  const span = Math.max(1, targetSec - prevRef);
  const progress = Math.min(1, Math.max(0, 1 - secondsLeft / span));
  const meta = getMeta(nextKey);

  const clock = [
    Math.floor(secondsLeft / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');

  return {
    key: nextKey,
    label: meta.en,
    labelUr: meta.ur,
    time: displayTime,
    secondsLeft,
    clock,
    progress,
    isPrayer: nextKey !== 'sunrise',
    isTomorrow,
    targetTimestampMs: now.getTime() + secondsLeft * 1000,
  };
}
