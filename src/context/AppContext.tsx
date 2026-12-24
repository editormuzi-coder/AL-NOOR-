import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  CORE_STRINGS,
  PAGE_STRINGS,
  PRAYER_LABELS,
  type Lang,
  type LastReadItem,
} from '@/src/data/coreMeta';
import {
  createDefaultPrayerPrefs,
  getDeviceTimezoneName,
  getGregorianParts,
  getIslamicDate,
  normalizePrayerPrefs,
  type HijriCalendarMethod,
  type IslamicDateResult,
  type PrayerPrefs,
  type PrayerTimesMap,
  type CityEntry,
  useResolvedPrayerTimes,
  type PrayerSourceMeta,
} from '@/src/lib/prayerMath';
import { findNearestCityReference } from '@/src/lib/locationService';
import {
  buildAlarmDedupeKey,
  computeNextAlarmTrigger,
  computeRecentCatchupDateKey,
  dismissNativeJamaatAlarm,
  dispatchJamaatNotification,
  formatHHMMDisplay,
  getFiredAlarmsSet,
  markAlarmFired,
  normalizeJamaatAlarmRule,
  SALAH_KEYS,
  startAlarmChime,
  stopAlarmChime,
  syncNativeJamaatAlarms,
  type ActiveJamaatAlarm,
} from '@/src/lib/prayerAlarms';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';
import { readStoredJson, readStoredObject, writeStoredJson } from '@/src/lib/storage';
import type {
  TafseerCollectionId,
  TafseerLanguage,
  UrduTranslationId,
} from '@/src/lib/quranCommentary';

export type QuranTranslationMode = 'auto' | 'ur' | 'en';
export type QuranTranslationLanguage = 'ur' | 'en';
export type HadithTranslationLanguage = 'ur' | 'en';
export type CelebrationAnimationMode = 'full' | 'reduced' | 'off';

export interface AppSettings {
  theme: string;
  lang: Lang;
  arabicSize: number;
  urduSize: number;
  translationSize: number;
  reciter: string;
  hijriAdjustment: number;
  hijriCalendarMethod: HijriCalendarMethod;
  quranTranslation: QuranTranslationMode;
  quranSelectedTranslations: QuranTranslationLanguage[] | null;
  translationEnabled: boolean;
  urduTranslationEdition: UrduTranslationId;
  tafseerEnabled: boolean;
  tafseerCollection: TafseerCollectionId;
  tafseerLanguage: TafseerLanguage;
  hadithTranslationLanguage: HadithTranslationLanguage;
  hadithArabicEnabled: boolean;
  celebrationAnimations: CelebrationAnimationMode;
}

export interface CustomThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  secondaryBackground: string;
  surface: string;
  card: string;
  textHeading: string;
  textPrimary: string;
  textSecondary: string;
  icon: string;
  border: string;
  navBar: string;
  selectedButton: string;
}

export const DEFAULT_CUSTOM_THEME: CustomThemeColors = {
  primary: '#145C48',
  secondary: '#5E756B',
  accent: '#BE9137',
  background: '#F4F2EC',
  secondaryBackground: '#E8E5DC',
  surface: '#FFFFFF',
  card: '#FFFEFA',
  textHeading: '#14261E',
  textPrimary: '#1E2A24',
  textSecondary: '#64726A',
  icon: '#145C48',
  border: '#D6D3C7',
  navBar: '#1B3B31',
  selectedButton: '#145C48',
};

const LEGACY_DARK_THEMES = new Set([
  'noor',
  'zamzam',
  'andalus',
  'graphite',
  'copper',
  'midnight',
  'forest',
  'dark',
  'premium-dark',
]);

export type ThemePreference = 'mushaf' | 'premium-dark' | 'system';

export function normalizeThemeId(themeId?: string | null): ThemePreference {
  if (themeId === 'system') return 'system';
  if (themeId && LEGACY_DARK_THEMES.has(themeId)) return 'premium-dark';
  return 'mushaf';
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function normalizeReciterId(_reciterId?: string | null): 'alafasy' {
  return 'alafasy';
}

export function normalizeCustomTheme(raw?: Partial<CustomThemeColors> | null): CustomThemeColors {
  const merged = { ...DEFAULT_CUSTOM_THEME, ...(raw ?? {}) };
  return {
    primary: normalizeHex(merged.primary, DEFAULT_CUSTOM_THEME.primary),
    secondary: normalizeHex(merged.secondary, DEFAULT_CUSTOM_THEME.secondary),
    accent: normalizeHex(merged.accent, DEFAULT_CUSTOM_THEME.accent),
    background: normalizeHex(merged.background, DEFAULT_CUSTOM_THEME.background),
    secondaryBackground: normalizeHex(
      raw?.secondaryBackground ?? merged.background,
      DEFAULT_CUSTOM_THEME.secondaryBackground
    ),
    surface: normalizeHex(merged.surface, DEFAULT_CUSTOM_THEME.surface),
    card: normalizeHex(raw?.card ?? merged.surface, DEFAULT_CUSTOM_THEME.card),
    textHeading: normalizeHex(
      raw?.textHeading ?? merged.textPrimary,
      DEFAULT_CUSTOM_THEME.textHeading
    ),
    textPrimary: normalizeHex(merged.textPrimary, DEFAULT_CUSTOM_THEME.textPrimary),
    textSecondary: normalizeHex(merged.textSecondary, DEFAULT_CUSTOM_THEME.textSecondary),
    icon: normalizeHex(raw?.icon ?? merged.primary, DEFAULT_CUSTOM_THEME.icon),
    border: normalizeHex(merged.border, DEFAULT_CUSTOM_THEME.border),
    navBar: normalizeHex(merged.navBar, DEFAULT_CUSTOM_THEME.navBar),
    selectedButton: normalizeHex(merged.selectedButton, DEFAULT_CUSTOM_THEME.selectedButton),
  };
}

const CUSTOM_CSS_KEYS = [
  '--n-bg',
  '--n-surface',
  '--n-card',
  '--n-muted',
  '--n-fg',
  '--n-heading',
  '--n-muted-fg',
  '--n-border',
  '--n-primary',
  '--n-primary-fg',
  '--n-accent',
  '--n-accent-fg',
  '--n-secondary',
  '--n-secondary-fg',
  '--n-icon',
  '--n-nav',
  '--n-nav-fg',
  '--n-nav-muted-fg',
  '--n-nav-active-fg',
  '--n-nav-btn',
  '--n-nav-border',
  '--n-selected',
  '--n-selected-fg',
  '--n-glow',
] as const;

export function normalizeHex(raw: string, fallback = '#145C48'): string {
  const cleaned = raw.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return fallback.toUpperCase();
}

function hexToRgbObj(hex: string, fallback = '#145C48'): { r: number; g: number; b: number } {
  const safe = normalizeHex(hex, fallback).slice(1);
  return {
    r: parseInt(safe.slice(0, 2), 16),
    g: parseInt(safe.slice(2, 4), 16),
    b: parseInt(safe.slice(4, 6), 16),
  };
}

function rgbTriplet(c: { r: number; g: number; b: number }): string {
  return `${c.r} ${c.g} ${c.b}`;
}

function relLuminance(c: { r: number; g: number; b: number }): number {
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(c.r) + 0.7152 * toLinear(c.g) + 0.0722 * toLinear(c.b);
}

function contrastRatio(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }): number {
  const l1 = relLuminance(a);
  const l2 = relLuminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function contrastFgTriplet(hex: string, fallback = '#145C48'): string {
  const rgb = hexToRgbObj(hex, fallback);
  return relLuminance(rgb) > 0.34 ? '18 26 22' : '250 253 251';
}

function mixRgb(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
  weightB: number
): { r: number; g: number; b: number } {
  const wA = 1 - weightB;
  return {
    r: Math.round(a.r * wA + b.r * weightB),
    g: Math.round(a.g * wA + b.g * weightB),
    b: Math.round(a.b * wA + b.b * weightB),
  };
}

function applyCustomThemeVars(rawColors: CustomThemeColors): void {
  const colors = normalizeCustomTheme(rawColors);
  const root = document.documentElement;
  const bg = hexToRgbObj(colors.background, DEFAULT_CUSTOM_THEME.background);
  const secondaryBg = hexToRgbObj(
    colors.secondaryBackground,
    DEFAULT_CUSTOM_THEME.secondaryBackground
  );
  const surface = hexToRgbObj(colors.surface, DEFAULT_CUSTOM_THEME.surface);
  const card = hexToRgbObj(colors.card, DEFAULT_CUSTOM_THEME.card);
  const border = hexToRgbObj(colors.border, DEFAULT_CUSTOM_THEME.border);
  const primary = hexToRgbObj(colors.primary, DEFAULT_CUSTOM_THEME.primary);
  const secondary = hexToRgbObj(colors.secondary, DEFAULT_CUSTOM_THEME.secondary);
  const accent = hexToRgbObj(colors.accent, DEFAULT_CUSTOM_THEME.accent);
  const heading = hexToRgbObj(colors.textHeading, DEFAULT_CUSTOM_THEME.textHeading);
  const fg = hexToRgbObj(colors.textPrimary, DEFAULT_CUSTOM_THEME.textPrimary);
  const mutedFg = hexToRgbObj(colors.textSecondary, DEFAULT_CUSTOM_THEME.textSecondary);
  const icon = hexToRgbObj(colors.icon, DEFAULT_CUSTOM_THEME.icon);
  const nav = hexToRgbObj(colors.navBar, DEFAULT_CUSTOM_THEME.navBar);
  const selected = hexToRgbObj(colors.selectedButton, DEFAULT_CUSTOM_THEME.selectedButton);

  const isNavDark = relLuminance(nav) <= 0.34;
  const navFg = isNavDark ? '240 247 244' : '22 32 28';
  const navMutedFg = isNavDark ? '176 194 186' : '90 104 97';
  const navActiveFg =
    contrastRatio(selected, nav) >= 3
      ? rgbTriplet(selected)
      : contrastRatio(primary, nav) >= 3
        ? rgbTriplet(primary)
        : navFg;

  const navBtn = isNavDark
    ? mixRgb(nav, { r: 255, g: 255, b: 255 }, 0.08)
    : mixRgb(nav, { r: 0, g: 0, b: 0 }, 0.05);
  const navBorder = isNavDark
    ? mixRgb(nav, { r: 255, g: 255, b: 255 }, 0.18)
    : mixRgb(nav, border, 0.45);

  root.style.setProperty('--n-bg', rgbTriplet(bg));
  root.style.setProperty('--n-muted', rgbTriplet(secondaryBg));
  root.style.setProperty('--n-surface', rgbTriplet(surface));
  root.style.setProperty('--n-card', rgbTriplet(card));
  root.style.setProperty('--n-fg', rgbTriplet(fg));
  root.style.setProperty('--n-heading', rgbTriplet(heading));
  root.style.setProperty('--n-muted-fg', rgbTriplet(mutedFg));
  root.style.setProperty('--n-border', rgbTriplet(border));
  root.style.setProperty('--n-primary', rgbTriplet(primary));
  root.style.setProperty('--n-primary-fg', contrastFgTriplet(colors.primary, DEFAULT_CUSTOM_THEME.primary));
  root.style.setProperty('--n-accent', rgbTriplet(accent));
  root.style.setProperty('--n-accent-fg', contrastFgTriplet(colors.accent, DEFAULT_CUSTOM_THEME.accent));
  root.style.setProperty('--n-secondary', rgbTriplet(secondary));
  root.style.setProperty('--n-secondary-fg', contrastFgTriplet(colors.secondary, DEFAULT_CUSTOM_THEME.secondary));
  root.style.setProperty('--n-icon', rgbTriplet(icon));
  root.style.setProperty('--n-nav', rgbTriplet(nav));
  root.style.setProperty('--n-nav-fg', navFg);
  root.style.setProperty('--n-nav-muted-fg', navMutedFg);
  root.style.setProperty('--n-nav-active-fg', navActiveFg);
  root.style.setProperty('--n-nav-btn', rgbTriplet(navBtn));
  root.style.setProperty('--n-nav-border', rgbTriplet(navBorder));
  root.style.setProperty('--n-selected', rgbTriplet(selected));
  root.style.setProperty('--n-selected-fg', contrastFgTriplet(colors.selectedButton, DEFAULT_CUSTOM_THEME.selectedButton));
  root.style.setProperty('--n-glow', rgbTriplet(primary));
}

function clearCustomThemeVars(): void {
  const root = document.documentElement;
  for (const key of CUSTOM_CSS_KEYS) {
    root.style.removeProperty(key);
  }
}

export const DEFAULT_QURAN_FONT_SETTINGS = {
  arabicSize: 30,
  urduSize: 20,
  translationSize: 16,
  quranTranslation: 'auto' as QuranTranslationMode,
  quranSelectedTranslations: null as QuranTranslationLanguage[] | null,
  translationEnabled: true,
  urduTranslationEdition: 'ur.jalandhry' as UrduTranslationId,
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'mushaf',
  lang: 'en',
  arabicSize: DEFAULT_QURAN_FONT_SETTINGS.arabicSize,
  urduSize: DEFAULT_QURAN_FONT_SETTINGS.urduSize,
  translationSize: DEFAULT_QURAN_FONT_SETTINGS.translationSize,
  reciter: 'alafasy',
  hijriAdjustment: 0,
  hijriCalendarMethod: 'umalqura',
  quranTranslation: DEFAULT_QURAN_FONT_SETTINGS.quranTranslation,
  quranSelectedTranslations: DEFAULT_QURAN_FONT_SETTINGS.quranSelectedTranslations,
  translationEnabled: DEFAULT_QURAN_FONT_SETTINGS.translationEnabled,
  urduTranslationEdition: DEFAULT_QURAN_FONT_SETTINGS.urduTranslationEdition,
  tafseerEnabled: false,
  tafseerCollection: 'tafheem-ul-quran',
  tafseerLanguage: 'ur',
  hadithTranslationLanguage: 'en',
  hadithArabicEnabled: true,
  celebrationAnimations: 'full',
};

interface GregorianDateSnapshot {
  day: string;
  month: string;
  year: string;
  weekday: string;
  dateKey: string;
}

interface AppContextValue {
  settings: AppSettings;
  setSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  resetQuranFontSettings: () => void;
  customTheme: CustomThemeColors;
  setCustomTheme: (next: CustomThemeColors | ((prev: CustomThemeColors) => CustomThemeColors)) => void;
  applyCustomTheme: (next?: CustomThemeColors) => void;
  resetCustomTheme: () => void;
  restoreDefaultTheme: () => void;
  t: (key: string) => string;
  lang: Lang;
  dir: 'rtl' | 'ltr';
  isUrdu: boolean;
  favouriteSurahs: number[];
  toggleFavouriteSurah: (surahId: number) => boolean;
  isFavouriteSurah: (surahId: number) => boolean;
  prefs: PrayerPrefs;
  setPrefs: (next: PrayerPrefs | ((prev: PrayerPrefs) => PrayerPrefs)) => void;
  times: PrayerTimesMap;
  place: CityEntry;
  prayerStatus: 'live' | 'loading' | 'offline';
  prayerSourceMeta: PrayerSourceMeta;
  refreshPrayerTimes: () => void;
  islamicDate: IslamicDateResult;
  gregorianDate: GregorianDateSnapshot;
  refreshIslamicDate: () => void;
  lastRead: LastReadItem | null;
  setLastRead: (item: LastReadItem) => void;
  clearLastRead: () => void;
  toast: string;
  showToast: (msg: string) => void;
  activeAlarm: ActiveJamaatAlarm | null;
  dismissActiveAlarm: () => void;
}

let currentToastMessage = '';
let toastClearTimer: number | null = null;
const toastListeners = new Set<() => void>();

function emitToast(msg: string): void {
  currentToastMessage = msg;
  if (toastClearTimer !== null) {
    window.clearTimeout(toastClearTimer);
    toastClearTimer = null;
  }
  if (msg) {
    toastClearTimer = window.setTimeout(() => {
      currentToastMessage = '';
      toastClearTimer = null;
      toastListeners.forEach((fn) => fn());
    }, 2200);
  }
  toastListeners.forEach((fn) => fn());
}

function subscribeToast(cb: () => void): () => void {
  toastListeners.add(cb);
  return () => {
    toastListeners.delete(cb);
  };
}

export function useToastMessage(): string {
  return useSyncExternalStore(
    subscribeToast,
    () => currentToastMessage,
    () => ''
  );
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const loaded = readStoredObject('alnoor:settings', DEFAULT_SETTINGS);
    const rawQTrans = loaded.quranTranslation as string | undefined;
    const normalizedQTrans: QuranTranslationMode =
      rawQTrans === 'ur' ? 'ur' : rawQTrans === 'en' || rawQTrans === 'roman' ? 'en' : 'auto';
    const rawSelected = Array.isArray(loaded.quranSelectedTranslations)
      ? (loaded.quranSelectedTranslations as string[]).filter(
          (code): code is QuranTranslationLanguage => code === 'ur' || code === 'en'
        )
      : null;
    const normalizedSelected =
      rawSelected && rawSelected.length === 1 ? rawSelected : null;
    const normalizedLang: Lang =
      loaded.lang === 'ur' || loaded.lang === 'en' || loaded.lang === 'roman'
        ? loaded.lang
        : 'en';
    const rawHadithLang = (loaded as Partial<AppSettings>).hadithTranslationLanguage;
    const normalizedHadithLang: HadithTranslationLanguage =
      rawHadithLang === 'en' || rawHadithLang === 'ur'
        ? rawHadithLang
        : normalizedLang === 'ur'
          ? 'ur'
          : 'en';

    return {
      ...loaded,
      lang: normalizedLang,
      theme: normalizeThemeId(loaded.theme),
      reciter: normalizeReciterId(loaded.reciter),
      quranTranslation: normalizedQTrans,
      quranSelectedTranslations: normalizedSelected,
      hadithTranslationLanguage: normalizedHadithLang,
      hadithArabicEnabled: (loaded as Partial<AppSettings>).hadithArabicEnabled !== false,
      celebrationAnimations:
        loaded.celebrationAnimations === 'reduced' || loaded.celebrationAnimations === 'off'
          ? loaded.celebrationAnimations
          : 'full',
    };
  });
  const [customTheme, setCustomThemeState] = useState<CustomThemeColors>(() =>
    normalizeCustomTheme(readStoredObject('alnoor:custom-theme', DEFAULT_CUSTOM_THEME))
  );
  const setCustomTheme = useCallback(
    (next: CustomThemeColors | ((prev: CustomThemeColors) => CustomThemeColors)) => {
      setCustomThemeState((prev) =>
        normalizeCustomTheme(typeof next === 'function' ? next(prev) : next)
      );
    },
    []
  );
  const [favouriteSurahs, setFavouriteSurahs] = useState<number[]>(() => {
    const raw = readStoredJson<number[]>('alnoor:quran-favourites', []);
    return Array.isArray(raw) ? raw.filter((n) => typeof n === 'number' && Number.isFinite(n)) : [];
  });
  const [prefs, setPrefs] = useState<PrayerPrefs>(() =>
    normalizePrayerPrefs(readStoredObject('alnoor:prayer', createDefaultPrayerPrefs()))
  );
  const [lastRead, setLastReadState] = useState<LastReadItem | null>(() =>
    readStoredJson<LastReadItem | null>('alnoor:last-read', null)
  );
  const [clockNow, setClockNow] = useState<Date>(() => new Date());
  const [activeAlarm, setActiveAlarm] = useState<ActiveJamaatAlarm | null>(null);
  const hydratedRef = useRef(false);

  const dismissActiveAlarm = useCallback(() => {
    stopAlarmChime();
    dismissNativeJamaatAlarm();
    setActiveAlarm(null);
  }, []);

  const refreshIslamicDate = useCallback(() => {
    setClockNow(new Date());
  }, []);

  const {
    times,
    place,
    status: prayerStatus,
    sourceMeta: prayerSourceMeta,
    refresh: refreshPrayerTimes,
  } = useResolvedPrayerTimes(prefs, clockNow);

  const locale = settings.lang === 'ur' ? 'ur' : 'en';

  const islamicDate = useMemo(
    () =>
      getIslamicDate(
        clockNow,
        times.maghrib,
        settings.hijriCalendarMethod,
        {
          adjustmentDays: settings.hijriAdjustment,
          locale,
          location: place,
          prayerMethod: prefs.method,
          madhab: prefs.madhab,
          highLatitudeRule: prefs.highLatitudeRule,
          adjustments: prefs.adjustments,
          customFajrAngle: prefs.customFajrAngle,
          customIshaAngle: prefs.customIshaAngle,
        }
      ),
    [
      clockNow,
      times.maghrib,
      settings.hijriCalendarMethod,
      settings.hijriAdjustment,
      locale,
      place,
      prefs.method,
      prefs.madhab,
      prefs.highLatitudeRule,
      prefs.adjustments,
      prefs.customFajrAngle,
      prefs.customIshaAngle,
    ]
  );

  const gregorianDate = useMemo(
    () => getGregorianParts(clockNow, locale, place.tz, place.tzName),
    [clockNow, locale, place.tz, place.tzName]
  );

  // Silent permitted geolocation refresh ONLY if user explicitly enabled GPS setup and permission is already granted
  useEffect(() => {
    if (!prefs.locationSetupDone || prefs.locationMode !== 'gps' || !navigator.geolocation) return;
    let cancelled = false;

    const tryReadGps = () => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          setPrefs((prev) => {
            if (prev.locationMode !== 'gps') return prev;
            const sameCoords =
              prev.coords &&
              Math.abs(prev.coords.lat - pos.coords.latitude) < 0.01 &&
              Math.abs(prev.coords.lng - pos.coords.longitude) < 0.01;
            if (sameCoords) return prev;
            const nearest = findNearestCityReference(pos.coords.latitude, pos.coords.longitude);
            const isGenericLabel =
              !prev.placeLabel ||
              prev.placeLabel === 'My location' ||
              prev.placeLabelUr === 'میرا مقام';
            return {
              ...prev,
              coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
              placeLabel: isGenericLabel ? nearest.labelEn : prev.placeLabel,
              placeLabelUr: isGenericLabel ? nearest.labelUr : prev.placeLabelUr,
              tzName: getDeviceTimezoneName() || prev.tzName,
              tzOffsetMinutes: -new Date().getTimezoneOffset(),
              accuracyMeters:
                typeof pos.coords.accuracy === 'number' && Number.isFinite(pos.coords.accuracy)
                  ? Math.round(pos.coords.accuracy)
                  : prev.accuracyMeters,
              detectedAt: Date.now(),
              locationMode: 'gps',
              locationSetupDone: true,
            };
          });
        },
        () => {
          // Permission unavailable/denied — keep last saved coordinates
        },
        { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
      );
    };

    if (navigator.permissions?.query) {
      let permStatus: PermissionStatus | null = null;
      const onPermChange = () => {
        if (permStatus?.state === 'granted') tryReadGps();
      };
      navigator.permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((status) => {
          if (cancelled) return;
          permStatus = status;
          if (status.state === 'granted') {
            tryReadGps();
          }
          status.addEventListener?.('change', onPermChange);
        })
        .catch(() => {
          // Permissions API unsupported — wait for explicit GPS button click
        });
      return () => {
        cancelled = true;
        permStatus?.removeEventListener?.('change', onPermChange);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [prefs.locationSetupDone, prefs.locationMode]);

  // Automatic scheduler: trigger cleanly at Maghrib sunset, at Gregorian midnight,
  // upon background resume (visibilitychange/focus/pageshow), and on OS timezone changes.
  useEffect(() => {
    const getTzSig = () => {
      let tzName = '';
      try {
        tzName = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
      } catch {
        tzName = '';
      }
      return `${new Date().getTimezoneOffset()}|${tzName}`;
    };

    let lastTzSig = getTzSig();
    const syncClock = () => setClockNow(new Date());

    const nowMs = Date.now();
    const maghribWaitMs = Math.max(250, islamicDate.nextTransitionAt.getTime() - nowMs + 80);

    const nextMidnight = new Date(nowMs);
    nextMidnight.setHours(24, 0, 0, 80);
    const midnightWaitMs = Math.max(250, nextMidnight.getTime() - nowMs);

    const wakeDelay = Math.min(maghribWaitMs, midnightWaitMs, 15 * 60 * 1000);
    const transitionTimer = window.setTimeout(syncClock, wakeDelay);

    const tzPollTimer = window.setInterval(() => {
      const nextSig = getTzSig();
      if (nextSig !== lastTzSig) {
        lastTzSig = nextSig;
        syncClock();
      }
    }, 5000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        lastTzSig = getTzSig();
        syncClock();
      }
    };
    const onFocusOrPageShow = () => {
      lastTzSig = getTzSig();
      syncClock();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onFocusOrPageShow);
    window.addEventListener('pageshow', onFocusOrPageShow);

    return () => {
      window.clearTimeout(transitionTimer);
      window.clearInterval(tzPollTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onFocusOrPageShow);
      window.removeEventListener('pageshow', onFocusOrPageShow);
    };
  }, [islamicDate.nextTransitionAt]);

  useEffect(() => {
    const applyThemeNow = (pref: ThemePreference) => {
      const resolvedTheme =
        pref === 'system'
          ? getSystemPrefersDark()
            ? 'premium-dark'
            : 'mushaf'
          : pref;
      const mode = resolvedTheme === 'premium-dark' ? 'dark' : 'light';

      clearCustomThemeVars();
      document.documentElement.dataset.theme = resolvedTheme;
      document.documentElement.dataset.themeMode = mode;
      document.documentElement.style.colorScheme = mode;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        const bgVal = getComputedStyle(document.documentElement).getPropertyValue('--n-bg').trim();
        const parts = bgVal.split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
          const hex =
            '#' +
            parts
              .map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0'))
              .join('');
          metaTheme.setAttribute('content', hex);
        }
      }
    };

    const normalizedPref = normalizeThemeId(settings.theme);
    applyThemeNow(normalizedPref);
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'ur' ? 'rtl' : 'ltr';

    if (
      normalizedPref !== 'system' ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = () => applyThemeNow('system');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
      return () => mq.removeEventListener('change', onSchemeChange);
    }
    mq.addListener(onSchemeChange);
    return () => mq.removeListener(onSchemeChange);
  }, [settings.theme, settings.lang]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStoredJson('alnoor:settings', settings);
  }, [settings]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStoredJson('alnoor:custom-theme', customTheme);
  }, [customTheme]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStoredJson('alnoor:quran-favourites', favouriteSurahs);
  }, [favouriteSurahs]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStoredJson('alnoor:prayer', prefs);
  }, [prefs]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    writeStoredJson('alnoor:last-read', lastRead);
  }, [lastRead]);

  useEffect(() => {
    hydratedRef.current = true;
  }, []);

  // Global Jamaat alarm scheduler (Salah prayers only; Sunrise never has an alarm)
  useEffect(() => {
    let timerId: number | null = null;
    let disposed = false;

    // Sync alarms natively onto Android AlarmManager when running inside the APK
    syncNativeJamaatAlarms(prefs.alarms, times, settings.lang);

    const hydrateNativeAlarmPayload = (rawPayload: string | null | undefined) => {
      if (!rawPayload || disposed) return;
      try {
        const parsed = JSON.parse(rawPayload) as Partial<ActiveJamaatAlarm>;
        if (!parsed.prayerKey || !parsed.firedKey) return;
        markAlarmFired(parsed.firedKey);
        const meta = PRAYER_LABELS.find((p) => p.key === parsed.prayerKey);
        setActiveAlarm({
          prayerKey: parsed.prayerKey,
          prayerLabel: parsed.prayerLabel || meta?.en || parsed.prayerKey,
          prayerLabelUr: parsed.prayerLabelUr || meta?.ur || parsed.prayerKey,
          jamaatTime: parsed.jamaatTime || '',
          azanTime: parsed.azanTime || times[parsed.prayerKey] || '',
          firedKey: parsed.firedKey,
          triggeredAt: parsed.triggeredAt || Date.now(),
        });
      } catch {
        // ignore invalid native payload
      }
    };

    const bridge = getAlNoorNativeBridge();
    if (bridge?.isAndroidNative?.() && bridge.getPendingTriggeredAlarmJson) {
      hydrateNativeAlarmPayload(bridge.getPendingTriggeredAlarmJson());
    }

    const onNativeAlarmTriggered = (ev: CustomEvent<ActiveJamaatAlarm>) => {
      const detail = ev.detail;
      if (!detail?.prayerKey || !detail?.firedKey || disposed) return;
      markAlarmFired(detail.firedKey);
      const meta = PRAYER_LABELS.find((p) => p.key === detail.prayerKey);
      setActiveAlarm({
        prayerKey: detail.prayerKey,
        prayerLabel: detail.prayerLabel || meta?.en || detail.prayerKey,
        prayerLabelUr: detail.prayerLabelUr || meta?.ur || detail.prayerKey,
        jamaatTime: detail.jamaatTime || '',
        azanTime: detail.azanTime || times[detail.prayerKey] || '',
        firedKey: detail.firedKey,
        triggeredAt: detail.triggeredAt || Date.now(),
      });
    };

    const onNativeAlarmDismissed = () => {
      stopAlarmChime();
      if (!disposed) {
        setActiveAlarm(null);
      }
    };

    const triggerAlarmFor = (
      prayerKey: (typeof SALAH_KEYS)[number],
      jamaatTime: string,
      dateKey: string
    ) => {
      const firedKey = buildAlarmDedupeKey(prayerKey, dateKey, jamaatTime);
      const fired = getFiredAlarmsSet();
      if (fired.has(firedKey)) return false;

      markAlarmFired(firedKey);
      const meta = PRAYER_LABELS.find((p) => p.key === prayerKey);
      const prayerLabel = meta?.en ?? prayerKey;
      const prayerLabelUr = meta?.ur ?? prayerKey;
      const azanTime = times[prayerKey] ?? '';

      setActiveAlarm({
        prayerKey,
        prayerLabel,
        prayerLabelUr,
        jamaatTime,
        azanTime,
        firedKey,
        triggeredAt: Date.now(),
      });
      if (!bridge?.isAndroidNative?.()) {
        startAlarmChime(() => {
          if (!disposed) {
            setActiveAlarm(null);
          }
        });
      }

      const notifTitle =
        settings.lang === 'ur'
          ? `جماعت کا وقت: ${prayerLabelUr}`
          : `Jamaat Time: ${prayerLabel}`;
      const formattedTime = formatHHMMDisplay(jamaatTime, settings.lang);
      const notifBody =
        settings.lang === 'ur'
          ? `${prayerLabelUr} کی جماعت کا وقت (${formattedTime}) ہو گیا ہے۔`
          : `${prayerLabel} Jamaat alarm (${formattedTime}).`;

      void dispatchJamaatNotification(notifTitle, notifBody, firedKey);
      return true;
    };

    const scheduleNext = () => {
      if (disposed) return;
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }

      const now = new Date();
      const fired = getFiredAlarmsSet();

      // 1. Check if any enabled Jamaat alarm falls inside the recent 45s grace window
      for (const prayerKey of SALAH_KEYS) {
        const normalized = normalizeJamaatAlarmRule(prefs.alarms?.[prayerKey]);
        if (!normalized.enabled) continue;
        const catchup = computeRecentCatchupDateKey(normalized.jamaatTime, now, place.tz, 45);
        if (catchup) {
          const firedKey = buildAlarmDedupeKey(prayerKey, catchup.dateKey, normalized.jamaatTime);
          if (!fired.has(firedKey)) {
            triggerAlarmFor(prayerKey, normalized.jamaatTime, catchup.dateKey);
          }
        }
      }

      // 2. Find earliest upcoming Jamaat alarm across the 5 Salah prayers
      let earliest: {
        prayerKey: (typeof SALAH_KEYS)[number];
        jamaatTime: string;
        dateKey: string;
        delayMs: number;
      } | null = null;

      for (const prayerKey of SALAH_KEYS) {
        const normalized = normalizeJamaatAlarmRule(prefs.alarms?.[prayerKey]);
        if (!normalized.enabled) continue;
        const nextTrigger = computeNextAlarmTrigger(normalized.jamaatTime, now, place.tz);
        if (!nextTrigger) continue;
        const dedupeKey = buildAlarmDedupeKey(prayerKey, nextTrigger.dateKey, normalized.jamaatTime);
        if (fired.has(dedupeKey)) continue;
        if (!earliest || nextTrigger.delayMs < earliest.delayMs) {
          earliest = {
            prayerKey,
            jamaatTime: normalized.jamaatTime,
            dateKey: nextTrigger.dateKey,
            delayMs: nextTrigger.delayMs,
          };
        }
      }

      if (!earliest) return;

      // Wake at exact target if within 5 minutes, otherwise re-sync periodically
      const waitMs = Math.max(200, Math.min(earliest.delayMs + 50, 5 * 60 * 1000));
      const target = earliest;
      timerId = window.setTimeout(() => {
        if (disposed) return;
        const currentNow = new Date();
        const check = computeRecentCatchupDateKey(target.jamaatTime, currentNow, place.tz, 45);
        if (check) {
          triggerAlarmFor(target.prayerKey, target.jamaatTime, check.dateKey);
        }
        scheduleNext();
      }, waitMs);
    };

    scheduleNext();

    const pollId = window.setInterval(scheduleNext, 15000);
    const onResume = () => {
      if (document.visibilityState === 'visible') {
        if (bridge?.isAndroidNative?.() && bridge.getPendingTriggeredAlarmJson) {
          hydrateNativeAlarmPayload(bridge.getPendingTriggeredAlarmJson());
        }
        scheduleNext();
      }
    };
    window.addEventListener('alnoor-alarm-triggered', onNativeAlarmTriggered as EventListener);
    window.addEventListener('alnoor-alarm-dismissed', onNativeAlarmDismissed);
    document.addEventListener('visibilitychange', onResume);
    window.addEventListener('focus', scheduleNext);
    window.addEventListener('pageshow', scheduleNext);

    return () => {
      disposed = true;
      if (timerId !== null) window.clearTimeout(timerId);
      window.clearInterval(pollId);
      window.removeEventListener('alnoor-alarm-triggered', onNativeAlarmTriggered as EventListener);
      window.removeEventListener('alnoor-alarm-dismissed', onNativeAlarmDismissed);
      document.removeEventListener('visibilitychange', onResume);
      window.removeEventListener('focus', scheduleNext);
      window.removeEventListener('pageshow', scheduleNext);
    };
  }, [prefs.alarms, place.tz, times, settings.lang]);

  const setSetting = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => {
      if (key === 'theme') {
        return { ...prev, theme: normalizeThemeId(String(value)) };
      }
      if (key === 'reciter') {
        return { ...prev, reciter: normalizeReciterId(String(value)) };
      }
      if (key === 'quranTranslation') {
        const raw = String(value);
        const safe: QuranTranslationMode = raw === 'ur' ? 'ur' : raw === 'en' || raw === 'roman' ? 'en' : 'auto';
        return { ...prev, quranTranslation: safe, quranSelectedTranslations: null };
      }
      if (key === 'hadithTranslationLanguage') {
        const safe: HadithTranslationLanguage = value === 'en' ? 'en' : 'ur';
        return { ...prev, hadithTranslationLanguage: safe };
      }
      return { ...prev, [key]: value };
    });
  }, []);

  const resetQuranFontSettings = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      ...DEFAULT_QURAN_FONT_SETTINGS,
    }));
  }, []);

  const applyCustomTheme = useCallback((next?: CustomThemeColors) => {
    if (next) {
      setCustomTheme(next);
    }
    setSettings((prev) => ({ ...prev, theme: 'mushaf' }));
  }, [setCustomTheme]);

  const resetCustomTheme = useCallback(() => {
    setCustomTheme(DEFAULT_CUSTOM_THEME);
  }, [setCustomTheme]);

  const restoreDefaultTheme = useCallback(() => {
    setSettings((prev) => ({ ...prev, theme: 'mushaf' }));
  }, []);

  const t = useCallback(
    (key: string) =>
      PAGE_STRINGS[settings.lang]?.[key] ??
      CORE_STRINGS[settings.lang]?.[key] ??
      PAGE_STRINGS.en?.[key] ??
      CORE_STRINGS.en?.[key] ??
      key,
    [settings.lang]
  );

  const toggleFavouriteSurah = useCallback((surahId: number) => {
    let added = false;
    setFavouriteSurahs((prev) => {
      const exists = prev.includes(surahId);
      added = !exists;
      return exists ? prev.filter((id) => id !== surahId) : [...prev, surahId].sort((a, b) => a - b);
    });
    return added;
  }, []);

  const isFavouriteSurah = useCallback(
    (surahId: number) => favouriteSurahs.includes(surahId),
    [favouriteSurahs]
  );

  const setLastRead = useCallback((item: LastReadItem) => {
    setLastReadState((prev) => {
      if (prev && prev.id === item.id && prev.at && Date.now() - prev.at < 4000) {
        return prev;
      }
      return { ...item, at: Date.now() };
    });
  }, []);

  const clearLastRead = useCallback(() => setLastReadState(null), []);

  const value = useMemo<AppContextValue>(
    () => ({
      settings,
      setSetting,
      resetQuranFontSettings,
      customTheme,
      setCustomTheme,
      applyCustomTheme,
      resetCustomTheme,
      restoreDefaultTheme,
      t,
      lang: settings.lang,
      dir: settings.lang === 'ur' ? 'rtl' : 'ltr',
      isUrdu: settings.lang === 'ur',
      favouriteSurahs,
      toggleFavouriteSurah,
      isFavouriteSurah,
      prefs,
      setPrefs,
      times,
      place,
      prayerStatus,
      prayerSourceMeta,
      refreshPrayerTimes,
      islamicDate,
      gregorianDate,
      refreshIslamicDate,
      lastRead,
      setLastRead,
      clearLastRead,
      toast: '',
      showToast: emitToast,
      activeAlarm,
      dismissActiveAlarm,
    }),
    [
      settings,
      setSetting,
      resetQuranFontSettings,
      customTheme,
      applyCustomTheme,
      resetCustomTheme,
      restoreDefaultTheme,
      t,
      favouriteSurahs,
      toggleFavouriteSurah,
      isFavouriteSurah,
      prefs,
      times,
      place,
      prayerStatus,
      prayerSourceMeta,
      refreshPrayerTimes,
      islamicDate,
      gregorianDate,
      refreshIslamicDate,
      lastRead,
      setLastRead,
      clearLastRead,
      activeAlarm,
      dismissActiveAlarm,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
