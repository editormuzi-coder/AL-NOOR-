import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { CALC_METHODS, PRAYER_LABELS } from '@/src/data/coreMeta';
import {
  ALL_CITIES,
  computeNextPrayer,
  DEFAULT_PRAYER_ADJUSTMENTS,
  formatTimezoneSummary,
  getWallClockParts,
  METHOD_METADATA,
  resolveEffectiveMadhab,
  resolveTomorrowFajr,
  type AsrMadhab,
  type CityEntry,
  type HighLatRuleSetting,
  type PrayerKey,
  type SalahKey,
} from '@/src/lib/prayerMath';
import {
  openAppPermissionSettings,
  openDeviceLocationSettings,
} from '@/src/lib/androidPermissions';
import {
  addMinutesToHHMM,
  formatHHMMDisplay,
  getAlarmRuntimeCapabilities,
  isValidHHMM,
  normalizeJamaatAlarmRule,
  primeAlarmAudio,
  requestAlarmNotificationPermission,
  requestNativeAlarmPrerequisites,
  subscribeAdhanPlayback,
  toggleAdhanPreviewAudio,
  type AdhanPlaybackSnapshot,
} from '@/src/lib/prayerAlarms';
import {
  detectCurrentLocation,
  formatHierarchyDisplay,
  getAccuracyQuality,
  searchLocationsOnline,
  type SearchedLocation,
} from '@/src/lib/locationService';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';
import { useBackHandler } from '@/src/lib/backNavigation';

interface EditingAlarmState {
  key: SalahKey;
  labelEn: string;
  labelUr: string;
  azanTime: string;
  jamaatTime: string;
  enabled: boolean;
  wasConfigured: boolean;
}

const HIGH_LAT_OPTIONS: Array<{
  id: HighLatRuleSetting;
  en: string;
  ur: string;
}> = [
  { id: 'auto', en: 'Automatic (Latitude-based)', ur: 'خودکار (عرضِ بلد کے مطابق)' },
  { id: 'middleofthenight', en: 'Middle of the Night', ur: 'نصف اللیل' },
  { id: 'seventhofthenight', en: 'One-Seventh of Night', ur: 'رات کا ساتواں حصہ' },
  { id: 'twilightangle', en: 'Angle-Based', ur: 'زاویہ کی بنیاد پر' },
];

export function PrayerToolPage() {
  const {
    t,
    lang,
    dir,
    prefs,
    setPrefs,
    showToast,
    times,
    place,
    prayerSourceMeta,
    refreshPrayerTimes,
    islamicDate,
    gregorianDate,
    refreshIslamicDate,
  } = useApp();

  const [now, setNow] = useState(() => new Date());
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState('');
  const [locationNoticeReason, setLocationNoticeReason] = useState<string | null>(null);
  const [setupSearchMode, setSetupSearchMode] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [onlinePlaces, setOnlinePlaces] = useState<SearchedLocation[]>([]);
  const [searchingOnline, setSearchingOnline] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showAdvancedInSettings, setShowAdvancedInSettings] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<EditingAlarmState | null>(null);
  const [alarmError, setAlarmError] = useState('');
  const [savingAlarm, setSavingAlarm] = useState(false);
  const [, setPermTick] = useState(0);
  const [adhanPlayback, setAdhanPlayback] = useState<AdhanPlaybackSnapshot>({
    state: 'idle',
    mode: 'alarm',
  });

  useEffect(() => subscribeAdhanPlayback(setAdhanPlayback), []);

  useEffect(() => {
    const bump = () => setPermTick((n) => n + 1);
    const onVis = () => {
      if (document.visibilityState === 'visible') bump();
    };
    window.addEventListener('focus', bump);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('focus', bump);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Register Android/WebView hardware back handlers cleanly
  useBackHandler(Boolean(editingAlarm), () => setEditingAlarm(null));
  useBackHandler(settingsOpen && !editingAlarm, () => setSettingsOpen(false));

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (now.getTime() >= islamicDate.nextTransitionAt.getTime()) {
      refreshIslamicDate();
    }
  }, [now, islamicDate.nextTransitionAt, refreshIslamicDate]);

  useEffect(() => {
    if (!editingAlarm && !settingsOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (editingAlarm) setEditingAlarm(null);
        else if (settingsOpen) setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [editingAlarm, settingsOpen]);

  const localDateKey = useMemo(
    () => getWallClockParts(now, place.tz, place.tzName).dateKey,
    [now, place.tz, place.tzName]
  );

  const tomorrowFajr = useMemo(
    () =>
      resolveTomorrowFajr(times, now, place, prefs.method, {
        madhab: prefs.madhab,
        highLatitudeRule: prefs.highLatitudeRule,
        adjustments: prefs.adjustments,
        customFajrAngle: prefs.customFajrAngle,
        customIshaAngle: prefs.customIshaAngle,
        tzName: place.tzName,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      localDateKey,
      times,
      place.lat,
      place.lng,
      place.tz,
      place.tzName,
      prefs.method,
      prefs.madhab,
      prefs.highLatitudeRule,
      prefs.adjustments,
      prefs.customFajrAngle,
      prefs.customIshaAngle,
    ]
  );

  const next = useMemo(
    () => computeNextPrayer(times, now, place.tz, tomorrowFajr, place.tzName),
    [times, now, place.tz, tomorrowFajr, place.tzName]
  );

  const matchingCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return q
      ? ALL_CITIES.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.nameUr.includes(cityQuery.trim()) ||
            (c.region ?? '').toLowerCase().includes(q) ||
            c.country.toLowerCase().includes(q)
        ).slice(0, 10)
      : ALL_CITIES.slice(0, 8);
  }, [cityQuery]);

  // Debounced worldwide locality/town/district search via OpenStreetMap Nominatim
  useEffect(() => {
    const q = cityQuery.trim();
    if (q.length < 3 || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setOnlinePlaces([]);
      setSearchingOnline(false);
      return;
    }
    let cancelled = false;
    setSearchingOnline(true);
    const timer = window.setTimeout(() => {
      void searchLocationsOnline(q, 6).then((rows) => {
        if (cancelled) return;
        setSearchingOnline(false);
        setOnlinePlaces(rows);
      });
    }, 380);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [cityQuery]);

  const effectiveMadhab = resolveEffectiveMadhab(prefs.method, prefs.madhab);
  const activeMethodMeta = METHOD_METADATA[prefs.method] ?? METHOD_METADATA.karachi;
  const adjustments = { ...DEFAULT_PRAYER_ADJUSTMENTS, ...(prefs.adjustments ?? {}) };
  const hasCustomOffsets = Object.values(adjustments).some((v) => v !== 0);
  const accuracyQuality = prefs.coords ? getAccuracyQuality(prefs.accuracyMeters) : 'unknown';

  const handleSelectCity = (c: CityEntry) => {
    setLocationNotice('');
    setLocationNoticeReason(null);
    setCityQuery('');
    setOnlinePlaces([]);
    setSetupSearchMode(false);
    setPrefs((prev) => ({
      ...prev,
      city: c.id,
      coords: null,
      placeLabel: c.name,
      placeLabelUr: c.nameUr,
      placeLocality: [c.region, c.country].filter(Boolean).join(', ') || undefined,
      locationHierarchy: {
        city: c.name,
        state: c.region || undefined,
        country: c.country || undefined,
      },
      tzName: c.tzName,
      tzOffsetMinutes: undefined,
      accuracyMeters: undefined,
      detectedAt: undefined,
      locationMode: 'manual',
      locationSetupDone: true,
    }));
    showToast(`${lang === 'ur' ? c.nameUr : c.name}`);
  };

  const handleSelectOnlinePlace = (loc: SearchedLocation) => {
    setLocationNotice('');
    setLocationNoticeReason(null);
    setCityQuery('');
    setOnlinePlaces([]);
    setSetupSearchMode(false);
    setPrefs((prev) => ({
      ...prev,
      coords: loc.coords,
      placeLabel: loc.labelEn,
      placeLabelUr: loc.labelUr,
      placeLocality: loc.locality,
      locationHierarchy: loc.hierarchy,
      tzName: undefined,
      tzOffsetMinutes: undefined,
      accuracyMeters: undefined,
      detectedAt: Date.now(),
      locationMode: 'manual',
      locationSetupDone: true,
    }));
    showToast(
      lang === 'ur'
        ? `مقام منتخب ہو گیا: ${loc.labelUr}`
        : `Location set: ${loc.labelEn}`
    );
  };

  const handleDetectLocation = async () => {
    setLocating(true);
    setLocationNotice('');
    setLocationNoticeReason(null);
    const result = await detectCurrentLocation();
    setLocating(false);

    if (result.ok) {
      setPrefs((prev) => ({
        ...prev,
        coords: result.coords,
        placeLabel: result.placeLabel,
        placeLabelUr: result.placeLabelUr,
        placeLocality: result.placeLocality,
        locationHierarchy: result.hierarchy,
        tzName: result.tzName,
        tzOffsetMinutes: result.tzOffsetMinutes,
        accuracyMeters: result.accuracyMeters,
        detectedAt: result.detectedAt,
        locationMode: 'gps',
        locationSetupDone: true,
      }));
      showToast(
        lang === 'ur'
          ? `مقام اپڈیٹ ہو گیا: ${result.placeLabelUr}`
          : `Location updated: ${result.placeLabel}`
      );
    } else {
      const msg = lang === 'ur' ? result.messageUr : result.messageEn;
      setLocationNotice(msg);
      setLocationNoticeReason(result.reason);
      showToast(msg);
    }
  };

  const hierarchySubtitle = useMemo(() => {
    const formatted = formatHierarchyDisplay(prefs.locationHierarchy, 'local-to-broad');
    if (formatted) return formatted;
    if (prefs.placeLocality && prefs.placeLocality.trim() !== place.name.trim()) {
      return prefs.placeLocality.trim();
    }
    return [place.region, place.country].filter(Boolean).join(', ');
  }, [prefs.locationHierarchy, prefs.placeLocality, place.name, place.region, place.country]);

  const handleManualRefresh = () => {
    refreshPrayerTimes();
    refreshIslamicDate();
    showToast(
      lang === 'ur' ? 'نماز کے اوقات اپ ڈیٹ ہو رہے ہیں...' : 'Refreshing prayer timings...'
    );
  };

  const openAlarmModal = (item: (typeof PRAYER_LABELS)[number]) => {
    if (item.key === 'sunrise') return;
    const key = item.key as SalahKey;
    const rawRule = prefs.alarms?.[key];
    const normalized = normalizeJamaatAlarmRule(rawRule);
    const azanTime = times[key];
    const suggestedTime = isValidHHMM(normalized.jamaatTime)
      ? normalized.jamaatTime
      : addMinutesToHHMM(azanTime, typeof rawRule?.offset === 'number' ? rawRule.offset : 15);

    setAlarmError('');
    setEditingAlarm({
      key,
      labelEn: item.en,
      labelUr: item.ur,
      azanTime,
      jamaatTime: suggestedTime,
      enabled: normalized.configured ? normalized.enabled : true,
      wasConfigured: normalized.configured,
    });
  };

  const handleSaveAlarm = async () => {
    if (!editingAlarm) return;
    if (!isValidHHMM(editingAlarm.jamaatTime)) {
      setAlarmError(
        lang === 'ur'
          ? 'براہ کرم جماعت کا درست وقت (HH:MM) منتخب کریں۔'
          : 'Please enter a valid 24-hour Jamaat time (HH:MM).'
      );
      return;
    }

    setSavingAlarm(true);
    try {
      primeAlarmAudio();
      let permDenied = false;
      let exactRestricted = false;
      if (editingAlarm.enabled) {
        const prereq = await requestNativeAlarmPrerequisites();
        permDenied =
          prereq.notificationStatus === 'denied' ||
          prereq.notificationStatus === 'permanently_denied';
        exactRestricted = prereq.isNativeAndroid && !prereq.exactAlarmAllowed;
      }

      setPrefs((prev) => ({
        ...prev,
        alarms: {
          ...prev.alarms,
          [editingAlarm.key]: {
            ...prev.alarms?.[editingAlarm.key],
            jamaat: editingAlarm.enabled,
            enabled: editingAlarm.enabled,
            jamaatTime: editingAlarm.jamaatTime,
            updatedAt: Date.now(),
          },
        },
      }));

      const formattedTime = formatHHMMDisplay(editingAlarm.jamaatTime, lang);
      const prayerTitle = lang === 'ur' ? editingAlarm.labelUr : editingAlarm.labelEn;
      showToast(
        permDenied
          ? lang === 'ur'
            ? `${prayerTitle} جماعت الارم محفوظ ہوگیا (نوٹیفکیشن اجازت بند ہے)`
            : `${prayerTitle} alarm saved (notification permission disabled)`
          : exactRestricted
            ? lang === 'ur'
              ? `${prayerTitle} الارم محفوظ — درست وقت کے لیے سیٹنگز سے Exact Alarm آن کریں`
              : `${prayerTitle} alarm saved — allow Exact Alarms in Settings for instant wake-up`
            : editingAlarm.enabled
              ? lang === 'ur'
                ? `${prayerTitle} جماعت الارم ${formattedTime} پر سیٹ ہو گیا`
                : `${prayerTitle} Jamaat alarm set for ${formattedTime}`
              : lang === 'ur'
                ? `${prayerTitle} جماعت کا وقت محفوظ ہو گیا (الارم بند)`
                : `${prayerTitle} Jamaat time saved (alarm off)`
      );
      setEditingAlarm(null);
    } finally {
      setSavingAlarm(false);
    }
  };

  const handleRemoveAlarm = () => {
    if (!editingAlarm) return;
    setPrefs((prev) => ({
      ...prev,
      alarms: {
        ...prev.alarms,
        [editingAlarm.key]: {
          ...prev.alarms?.[editingAlarm.key],
          jamaat: false,
          enabled: false,
          jamaatTime: '',
          updatedAt: Date.now(),
        },
      },
    }));
    showToast(lang === 'ur' ? 'جماعت کا الارم ہٹا دیا گیا۔' : 'Jamaat alarm removed');
    setEditingAlarm(null);
  };

  const updateMethod = (nextMethod: string) => {
    setPrefs((prev) => ({
      ...prev,
      method: nextMethod,
      madhab: resolveEffectiveMadhab(nextMethod),
    }));
  };

  const updateMadhab = (madhab: AsrMadhab) => {
    setPrefs((prev) => ({ ...prev, madhab }));
  };

  const updateHighLatRule = (highLatitudeRule: HighLatRuleSetting) => {
    setPrefs((prev) => ({ ...prev, highLatitudeRule }));
  };

  const updateAdjustment = (key: PrayerKey, minutes: number) => {
    const clamped = Math.max(-60, Math.min(60, Math.round(minutes)));
    setPrefs((prev) => ({
      ...prev,
      adjustments: {
        ...DEFAULT_PRAYER_ADJUSTMENTS,
        ...(prev.adjustments ?? {}),
        [key]: clamped,
      },
    }));
  };

  const runtimeCaps = getAlarmRuntimeCapabilities();
  const activeMethodObj = CALC_METHODS.find((m) => m.id === prefs.method);
  const gregorianSummary = [
    gregorianDate.weekday,
    [gregorianDate.day, gregorianDate.month, gregorianDate.year].filter(Boolean).join(' '),
  ]
    .filter(Boolean)
    .join(', ');

  // ---------------------------------------------------------------------------
  // FIRST-TIME LOCATION SETUP GATE
  // Requests device GPS permission ONLY when user taps "Detect My Location".
  // ---------------------------------------------------------------------------
  if (!prefs.locationSetupDone) {
    return (
      <div>
        <PageHeader backTo="/tools" />

        <div className="mx-auto max-w-lg py-2">
          <div className="noor-card p-5 sm:p-6">
            <div className="mb-5 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                <i className="ri-map-pin-time-line text-2xl" />
              </span>
              <h1 className="noor-title mt-3 text-xl font-bold text-foreground sm:text-2xl">
                {lang === 'ur' ? 'نماز کے اوقات' : 'Smart Prayer Timings'}
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {lang === 'ur'
                  ? 'درست اوقاتِ نماز کے لیے اپنا موجودہ مقام منتخب کریں یا شہر تلاش کریں۔'
                  : 'Choose how to set your location for accurate offline prayer timings.'}
              </p>
            </div>

            {locationNotice && (
              <div className="mb-4 space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs leading-relaxed text-foreground">
                <div>
                  <i className="ri-error-warning-line mr-1.5 text-amber-500" />
                  {locationNotice}
                </div>
                {(locationNoticeReason === 'permanently_denied' ||
                  locationNoticeReason === 'gps_disabled') && (
                  <div className="flex flex-wrap gap-2">
                    {locationNoticeReason === 'gps_disabled' && (
                      <button
                        type="button"
                        onClick={() => openDeviceLocationSettings()}
                        className="noor-btn-primary !px-3 !py-1 !text-[11px]"
                      >
                        {lang === 'ur' ? 'لوکیشن آن کریں' : 'Location Settings'}
                      </button>
                    )}
                    {locationNoticeReason === 'permanently_denied' && (
                      <button
                        type="button"
                        onClick={() => openAppPermissionSettings()}
                        className="noor-btn-primary !px-3 !py-1 !text-[11px]"
                      >
                        {lang === 'ur' ? 'ایپ سیٹنگز کھولیں' : 'Open App Settings'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={locating}
                className="noor-btn-primary w-full justify-center !py-3 !text-sm"
              >
                <i
                  className={
                    locating ? 'ri-loader-4-line animate-spin text-base' : 'ri-crosshair-2-line text-base'
                  }
                />
                <span>
                  {locating
                    ? lang === 'ur'
                      ? 'مقام حاصل کیا جا رہا ہے...'
                      : 'Detecting location...'
                    : lang === 'ur'
                      ? 'میرا موجودہ مقام معلوم کریں'
                      : 'Detect My Location'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSetupSearchMode((v) => !v)}
                className="noor-btn-ghost w-full justify-center border border-border !py-3 !text-sm"
              >
                <i className="ri-search-line text-base text-primary" />
                <span>
                  {lang === 'ur' ? 'شہر دستی طور پر تلاش کریں' : 'Search Location Manually'}
                </span>
              </button>
            </div>

            {setupSearchMode && (
              <div className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
                <div className="relative">
                  <i className="ri-search-line pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3" />
                  <input
                    type="search"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder={
                      lang === 'ur'
                        ? 'شہر یا ملک تلاش کریں (مثلاً لاہور، لندن)...'
                        : 'Search city or country (e.g. Lahore, London)...'
                    }
                    className="noor-input pl-9 pr-3 rtl:pl-3 rtl:pr-9"
                  />
                </div>

                <div className="max-h-64 divide-y divide-border/50 overflow-y-auto rounded-xl border border-border bg-surface/60">
                  {searchingOnline && (
                    <p className="flex items-center gap-2 px-3 py-2 text-[11px] text-muted-foreground">
                      <i className="ri-loader-4-line animate-spin text-primary" />
                      {lang === 'ur' ? 'مقامات تلاش کیے جا رہے ہیں...' : 'Searching localities worldwide...'}
                    </p>
                  )}
                  {onlinePlaces.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => handleSelectOnlinePlace(loc)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-muted/70 rtl:text-right"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-foreground">
                          {loc.labelEn}
                        </p>
                        <p className="truncate text-[10px] text-muted-foreground">
                          {loc.locality}
                        </p>
                      </div>
                      <i className="ri-map-pin-line shrink-0 text-sm text-primary" />
                    </button>
                  ))}
                  {matchingCities.length > 0 ? (
                    matchingCities.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectCity(c)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-muted/70 rtl:text-right"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {lang === 'ur' ? c.nameUr : c.name}
                          </p>
                          <p className="truncate text-[10px] text-muted-foreground">
                            {c.region ? `${c.region}, ` : ''}
                            {c.country}
                          </p>
                        </div>
                        <i className="ri-arrow-right-s-line shrink-0 text-base text-muted-foreground rtl:rotate-180" />
                      </button>
                    ))
                  ) : !searchingOnline && onlinePlaces.length === 0 ? (
                    <p className="p-4 text-center text-xs text-muted-foreground">
                      {lang === 'ur' ? 'کوئی مقام نہیں ملا' : 'No matching location found'}
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // CLEAN MAIN PRAYER TIMINGS SCREEN
  // ---------------------------------------------------------------------------
  return (
    <div>
      <PageHeader
        backTo="/tools"
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleManualRefresh}
              aria-label={lang === 'ur' ? 'اوقات تازہ کریں' : 'Refresh prayer times'}
              title={lang === 'ur' ? 'تازہ کریں' : 'Refresh'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary/45 hover:text-primary active:scale-[0.97]"
            >
              <i
                className={`ri-refresh-line text-lg leading-none ${
                  prayerSourceMeta.status === 'loading' ? 'animate-spin text-primary' : ''
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={lang === 'ur' ? 'نماز کے اوقات کی ترتیبات' : 'Prayer Settings'}
              title={lang === 'ur' ? 'ترتیبات' : 'Prayer Settings'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-primary/40 bg-primary text-primary-foreground shadow-soft transition-colors hover:brightness-110 active:scale-[0.97]"
            >
              <i className="ri-settings-3-line text-lg leading-none" />
            </button>
          </div>
        }
      />

      {/* Location + Hierarchy + Date Header */}
      <div className="mb-4 px-0.5">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h1 className="noor-title flex min-w-0 items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
            <i className="ri-map-pin-line shrink-0 text-primary" />
            <span className="truncate">{lang === 'ur' ? place.nameUr : place.name}</span>
          </h1>
          <span className="text-xs font-medium text-muted-foreground">
            {effectiveMadhab === 'hanafi'
              ? lang === 'ur'
                ? 'حنفی'
                : 'Hanafi'
              : lang === 'ur'
                ? 'شافعی'
                : "Shafi'i"}
          </span>
        </div>
        {hierarchySubtitle && (
          <p className="mt-0.5 text-xs text-muted-foreground/95" dir="ltr">
            {hierarchySubtitle}
          </p>
        )}
        <p className="mt-1 text-xs text-muted-foreground">
          {islamicDate.formatted}
          {gregorianSummary ? ` · ${gregorianSummary}` : ''}
          {place.tzName ? ` · ${formatTimezoneSummary(place.tzName, place.tz)}` : ''}
        </p>
      </div>

      {/* Prominent Next Event Countdown Card */}
      <div className="noor-card mb-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">
              {next.isPrayer
                ? t('nextPrayer')
                : lang === 'ur'
                  ? 'اگلا وقت · طلوعِ شمس'
                  : 'Next Event · Sunrise'}
            </p>
            <p className="mt-1 text-base font-bold text-foreground sm:text-lg">
              {lang === 'ur' ? next.labelUr : next.label} ·{' '}
              <span className="font-display tabular-nums" dir="ltr">
                {next.time}
              </span>
              {next.isTomorrow ? (lang === 'ur' ? ' (کل)' : ' (Tomorrow)') : ''}
            </p>
          </div>
          <p
            className="font-display text-2xl font-bold tabular-nums text-primary sm:text-3xl"
            dir="ltr"
          >
            {next.clock}
          </p>
        </div>
      </div>

      {/* Clean 6-Row Daily Prayer Timetable */}
      <div className="noor-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-4 py-3">
          <div>
            <h2 className="text-sm font-bold text-foreground">{t('prayerTimes')}</h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {prayerSourceMeta.provider === 'aladhan'
                ? lang === 'ur'
                  ? `AlAdhan API · تصدیق شدہ (${prayerSourceMeta.verifiedDateKey})`
                  : `Verified via AlAdhan API · ${prayerSourceMeta.verifiedDateKey}`
                : prayerSourceMeta.status === 'loading'
                  ? lang === 'ur'
                    ? 'اوقات کی تصدیق ہو رہی ہے...'
                    : 'Syncing verified timings...'
                  : lang === 'ur'
                    ? 'آف لائن فلکیاتی حساب (Adhan انجن)'
                    : 'Offline astronomical calculation (Adhan)'}
            </p>
          </div>
          <span className="text-[11px] text-muted-foreground">
            {lang === 'ur' ? activeMethodObj?.nameUr : activeMethodObj?.name}
          </span>
        </div>

        <div className="divide-y divide-border/60">
          {PRAYER_LABELS.map((item) => {
            const isSunrise = item.key === 'sunrise';
            const salahKey = !isSunrise ? (item.key as SalahKey) : null;
            const normalizedAlarm = salahKey
              ? normalizeJamaatAlarmRule(prefs.alarms?.[salahKey])
              : null;
            const isNext = next.key === item.key;

            return (
              <div
                key={item.key}
                className={`flex flex-wrap items-center gap-2.5 px-3 py-3 sm:gap-3 sm:px-4 ${
                  isNext ? 'bg-primary/5' : isSunrise ? 'bg-accent/5' : ''
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isNext
                      ? 'bg-primary/15 text-primary'
                      : isSunrise
                        ? 'bg-accent/15 text-accent'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <i className={`${item.icon} text-sm`} />
                </span>

                <div className="min-w-[88px] flex-1 sm:flex-none">
                  <span className="block text-xs font-semibold text-foreground">
                    {lang === 'ur' ? item.ur : item.en}
                    {adjustments[item.key] !== 0 && (
                      <span className="ml-1 text-[10px] font-normal text-primary" dir="ltr">
                        ({adjustments[item.key] > 0 ? `+${adjustments[item.key]}` : adjustments[item.key]}m)
                      </span>
                    )}
                  </span>
                  <span
                    className="block font-display text-xs font-bold tabular-nums text-muted-foreground"
                    dir="ltr"
                  >
                    {times[item.key]}
                  </span>
                </div>

                {normalizedAlarm ? (
                  <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:ml-auto sm:w-auto">
                    {normalizedAlarm.configured && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                          normalizedAlarm.enabled
                            ? 'border-primary/40 bg-primary/10 text-primary'
                            : 'border-border bg-muted/60 text-muted-foreground'
                        }`}
                        dir="ltr"
                      >
                        <i className={normalizedAlarm.enabled ? 'ri-alarm-fill' : 'ri-alarm-line'} />
                        {formatHHMMDisplay(normalizedAlarm.jamaatTime, lang)}
                        {!normalizedAlarm.enabled && (
                          <span>{lang === 'ur' ? ' · بند' : ' · Off'}</span>
                        )}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openAlarmModal(item)}
                      className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-btn border px-3 py-1.5 text-[11px] font-semibold transition-colors sm:flex-none ${
                        normalizedAlarm.enabled
                          ? 'border-primary/50 bg-primary/10 text-primary hover:bg-primary/15'
                          : 'border-border bg-surface text-foreground hover:border-primary/40 hover:bg-muted'
                      }`}
                    >
                      <i className="ri-alarm-line shrink-0 text-xs" />
                      <span>
                        {lang === 'ur'
                          ? 'وقتِ جماعت الارم سیٹ کریں'
                          : 'Set Alarm for the Jamaat Time'}
                      </span>
                    </button>
                  </div>
                ) : (
                  <span className="ml-auto inline-flex max-w-full items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium text-accent">
                    <i className="ri-sun-line shrink-0 text-xs" />
                    {lang === 'ur' ? 'طلوعِ شمس · فرض نماز نہیں' : 'Astronomical · Not a Salah'}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* PRAYER SETTINGS MODAL (Opened via compact green gear icon)          */}
      {/* =================================================================== */}
      {settingsOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setSettingsOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="prayer-settings-title"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[90dvh] w-full max-w-lg animate-pop overflow-y-auto rounded-b-none p-4 shadow-lift sm:rounded-b-card sm:p-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {t('prayerTimes')}
                  </p>
                  <h3
                    id="prayer-settings-title"
                    className="noor-title mt-0.5 text-lg font-bold text-foreground"
                  >
                    {lang === 'ur' ? 'نماز کے اوقات کی ترتیبات' : 'Prayer Settings'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                  aria-label={lang === 'ur' ? 'بند کریں' : 'Close'}
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="mt-4 space-y-5">
                {/* 1. Location Management */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="noor-label !mb-0">{t('location')}</span>
                    <span className="text-[11px] font-medium text-primary">
                      {lang === 'ur' ? place.nameUr : place.name} ·{' '}
                      {formatTimezoneSummary(place.tzName, place.tz)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={locating}
                    className="noor-btn-primary w-full justify-center !py-2.5 !text-xs"
                  >
                    <i
                      className={
                        locating
                          ? 'ri-loader-4-line animate-spin text-sm'
                          : 'ri-crosshair-2-line text-sm'
                      }
                    />
                    {locating
                      ? lang === 'ur'
                        ? 'مقام حاصل کیا جا رہا ہے...'
                        : 'Detecting Current Location...'
                      : lang === 'ur'
                        ? 'موجودہ GPS مقام استعمال کریں'
                        : 'Detect Current Location'}
                  </button>

                  {prefs.locationMode === 'gps' && prefs.coords && (
                    <p className="text-[11px] text-muted-foreground" dir="ltr">
                      GPS: {prefs.coords.lat.toFixed(4)}, {prefs.coords.lng.toFixed(4)}
                      {typeof prefs.accuracyMeters === 'number'
                        ? ` (±${prefs.accuracyMeters}m · ${accuracyQuality})`
                        : ''}
                    </p>
                  )}

                  {locationNotice && (
                    <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-foreground">
                      <p>{locationNotice}</p>
                      {(locationNoticeReason === 'permanently_denied' ||
                        locationNoticeReason === 'gps_disabled') && (
                        <div className="flex flex-wrap gap-2">
                          {locationNoticeReason === 'gps_disabled' && (
                            <button
                              type="button"
                              onClick={() => openDeviceLocationSettings()}
                              className="noor-btn-primary !px-2.5 !py-1 !text-[11px]"
                            >
                              {lang === 'ur' ? 'لوکیشن سیٹنگز' : 'Location Settings'}
                            </button>
                          )}
                          {locationNoticeReason === 'permanently_denied' && (
                            <button
                              type="button"
                              onClick={() => openAppPermissionSettings()}
                              className="noor-btn-primary !px-2.5 !py-1 !text-[11px]"
                            >
                              {lang === 'ur' ? 'ایپ سیٹنگز کھولیں' : 'Open App Settings'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <div className="relative">
                      <i className="ri-search-line pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3" />
                      <input
                        type="search"
                        value={cityQuery}
                        onChange={(e) => setCityQuery(e.target.value)}
                        placeholder={
                          lang === 'ur' ? 'شہر تبدیل کرنے کے لیے تلاش کریں...' : 'Search another city...'
                        }
                        className="noor-input pl-9 pr-3 !text-xs rtl:pl-3 rtl:pr-9"
                      />
                    </div>
                    {cityQuery.trim().length > 0 && (
                      <div className="mt-2 max-h-52 divide-y divide-border/50 overflow-y-auto rounded-xl border border-border bg-surface">
                        {searchingOnline && (
                          <p className="flex items-center gap-2 px-3 py-2 text-[11px] text-muted-foreground">
                            <i className="ri-loader-4-line animate-spin text-primary" />
                            {lang === 'ur'
                              ? 'مقامات تلاش کیے جا رہے ہیں...'
                              : 'Searching towns & localities...'}
                          </p>
                        )}
                        {onlinePlaces.map((loc) => (
                          <button
                            key={loc.id}
                            type="button"
                            onClick={() => handleSelectOnlinePlace(loc)}
                            className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs hover:bg-muted rtl:text-right"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium text-foreground">{loc.labelEn}</p>
                              <p className="truncate text-[10px] text-muted-foreground">
                                {loc.locality}
                              </p>
                            </div>
                            <i className="ri-map-pin-line shrink-0 text-sm text-primary" />
                          </button>
                        ))}
                        {matchingCities.length > 0 ? (
                          matchingCities.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => handleSelectCity(c)}
                              className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs hover:bg-muted rtl:text-right"
                            >
                              <span className="font-medium text-foreground">
                                {lang === 'ur' ? c.nameUr : c.name}
                              </span>
                              <span className="text-[10px] text-muted-foreground">{c.country}</span>
                            </button>
                          ))
                        ) : !searchingOnline && onlinePlaces.length === 0 ? (
                          <p className="p-3 text-center text-xs text-muted-foreground">
                            {lang === 'ur' ? 'کوئی مقام نہیں ملا' : 'No matching location'}
                          </p>
                        ) : null}
                      </div>
                    )}
                  </div>
                </section>

                {/* 2. Calculation Method */}
                <section className="space-y-2 border-t border-border/60 pt-4">
                  <label htmlFor="prayer-method-select" className="noor-label">
                    {t('method')}
                  </label>
                  <select
                    id="prayer-method-select"
                    value={prefs.method}
                    onChange={(e) => updateMethod(e.target.value)}
                    className="noor-select !text-xs"
                  >
                    {CALC_METHODS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {lang === 'ur' ? m.nameUr : m.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-muted-foreground">
                    {lang === 'ur' ? activeMethodMeta.regionHintUr : activeMethodMeta.regionHintEn}
                  </p>

                  {prefs.method === 'custom' && (
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <div>
                        <label className="noor-label text-[10px]">
                          {lang === 'ur' ? 'فجر کا زاویہ (°)' : 'Fajr Angle (°)'}
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          min={10}
                          max={24}
                          value={prefs.customFajrAngle ?? 18}
                          onChange={(e) =>
                            setPrefs((prev) => ({
                              ...prev,
                              customFajrAngle: Math.max(10, Math.min(24, Number(e.target.value) || 18)),
                            }))
                          }
                          className="noor-input !py-1.5 !text-xs"
                          dir="ltr"
                        />
                      </div>
                      <div>
                        <label className="noor-label text-[10px]">
                          {lang === 'ur' ? 'عشاء کا زاویہ (°)' : 'Isha Angle (°)'}
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          min={10}
                          max={24}
                          value={prefs.customIshaAngle ?? 18}
                          onChange={(e) =>
                            setPrefs((prev) => ({
                              ...prev,
                              customIshaAngle: Math.max(10, Math.min(24, Number(e.target.value) || 18)),
                            }))
                          }
                          className="noor-input !py-1.5 !text-xs"
                          dir="ltr"
                        />
                      </div>
                    </div>
                  )}
                </section>

                {/* 3. Asr Juristic School */}
                <section className="space-y-2 border-t border-border/60 pt-4">
                  <span className="noor-label">{lang === 'ur' ? 'فقہی مسلک (عصر)' : 'Asr Calculation (Madhab)'}</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateMadhab('hanafi')}
                      className={`min-h-[40px] cursor-pointer rounded-btn border px-3 py-2 text-xs font-semibold transition-colors ${
                        effectiveMadhab === 'hanafi'
                          ? 'noor-btn-selected'
                          : 'border-border bg-surface text-foreground hover:bg-muted'
                      }`}
                    >
                      {lang === 'ur' ? 'حنفی (مثلِ ثانی)' : 'Hanafi'}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateMadhab('shafi')}
                      className={`min-h-[40px] cursor-pointer rounded-btn border px-3 py-2 text-xs font-semibold transition-colors ${
                        effectiveMadhab === 'shafi'
                          ? 'noor-btn-selected'
                          : 'border-border bg-surface text-foreground hover:bg-muted'
                      }`}
                    >
                      {lang === 'ur' ? 'شافعی / جمہور' : "Shafi'i / Standard"}
                    </button>
                  </div>
                </section>

                {/* 4. Notifications & Alarm Status */}
                <section className="space-y-2 border-t border-border/60 pt-4">
                  <span className="noor-label">
                    {lang === 'ur' ? 'نوٹیفکیشن اور الارم' : 'Notification & Alarms'}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2.5 text-xs">
                    <span className="min-w-0 flex-1 text-muted-foreground">
                      {runtimeCaps.notificationStatus === 'granted'
                        ? runtimeCaps.isNativeAndroid && !runtimeCaps.exactAlarmAllowed
                          ? lang === 'ur'
                            ? 'نوٹیفکیشن فعال · Exact Alarm کی اجازت درکار ہے'
                            : 'Notifications enabled · Exact Alarm permission needed'
                          : lang === 'ur'
                            ? 'نوٹیفکیشن اور الارم اجازت فعال ہے'
                            : 'Notifications and alarms are allowed'
                        : runtimeCaps.notificationStatus === 'permanently_denied'
                          ? lang === 'ur'
                            ? 'نوٹیفکیشن مستقل بند ہیں — ایپ سیٹنگز سے فعال کریں'
                            : 'Notifications permanently denied — enable in App Settings'
                          : lang === 'ur'
                            ? 'نوٹیفکیشن اجازت درکار ہے'
                            : 'Notifications not enabled yet'}
                    </span>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      {runtimeCaps.notificationStatus !== 'granted' && (
                        <button
                          type="button"
                          onClick={async () => {
                            if (runtimeCaps.notificationStatus === 'permanently_denied') {
                              openAppPermissionSettings();
                              return;
                            }
                            const res = await requestAlarmNotificationPermission();
                            setPermTick((n) => n + 1);
                            showToast(
                              res === 'granted'
                                ? lang === 'ur'
                                  ? 'نوٹیفکیشن فعال ہو گئے'
                                  : 'Notifications enabled'
                                : lang === 'ur'
                                  ? 'اجازت دستیاب نہیں یا بلاک ہے'
                                  : 'Notification permission unavailable or blocked'
                            );
                          }}
                          className="noor-btn-ghost border border-primary/40 !px-3 !py-1.5 !text-[11px] font-semibold text-primary"
                        >
                          {runtimeCaps.notificationStatus === 'permanently_denied'
                            ? lang === 'ur'
                              ? 'سیٹنگز کھولیں'
                              : 'Open Settings'
                            : lang === 'ur'
                              ? 'اجازت دیں'
                              : 'Enable'}
                        </button>
                      )}
                      {runtimeCaps.isNativeAndroid && !runtimeCaps.exactAlarmAllowed && (
                        <button
                          type="button"
                          onClick={() => getAlNoorNativeBridge()?.openExactAlarmSettings?.()}
                          className="noor-btn-ghost border border-amber-500/40 !px-2.5 !py-1.5 !text-[11px] font-semibold text-amber-600 dark:text-amber-400"
                        >
                          {lang === 'ur' ? 'الارم سیٹنگز' : 'Exact Alarm'}
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2.5 text-xs">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">
                        {lang === 'ur' ? 'مکمل آف لائن اذان آڈیو' : 'Complete Offline Adhan Audio'}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {lang === 'ur'
                          ? 'الارم بجنے پر مکمل اذان ایک بار چلتی ہے (کوئی اسنوز نہیں)'
                          : 'Plays complete Adhan once when alarm triggers (no snooze)'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const started = toggleAdhanPreviewAudio();
                        showToast(
                          started
                            ? lang === 'ur'
                              ? 'مکمل اذان چلائی جا رہی ہے'
                              : 'Playing complete offline Adhan'
                            : lang === 'ur'
                              ? 'اذان بند کر دی گئی'
                              : 'Stopped Adhan preview'
                        );
                      }}
                      className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-btn border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        adhanPlayback.state === 'playing' && adhanPlayback.mode === 'preview'
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-primary/40 bg-primary/10 text-primary hover:bg-primary/15'
                      }`}
                    >
                      <i
                        className={
                          adhanPlayback.state === 'playing' && adhanPlayback.mode === 'preview'
                            ? 'ri-stop-circle-line text-sm'
                            : 'ri-volume-up-line text-sm'
                        }
                      />
                      <span>
                        {adhanPlayback.state === 'playing' && adhanPlayback.mode === 'preview'
                          ? lang === 'ur'
                            ? 'اذان بند کریں'
                            : 'Stop Adhan'
                          : lang === 'ur'
                            ? 'اذان سنیں'
                            : 'Test Adhan'}
                      </span>
                    </button>
                  </div>

                  {runtimeCaps.isNativeAndroid ? (
                    <p className="text-[10px] leading-relaxed text-muted-foreground">
                      {lang === 'ur'
                        ? 'فون آن رہتے ہوئے جماعت کا الارم پسِ منظر اور لاک اسکرین پر مکمل اذان کے ساتھ بجتا ہے (Do Not Disturb یا بیٹری پابندی مستثنیٰ رکھیں)۔'
                        : 'While your device is powered on, Jamaat alarms trigger full Adhan in the background & lock screen (allow Exact Alarms and exempt from strict battery optimization).'}
                    </p>
                  ) : (
                    <p className="text-[10px] leading-relaxed text-muted-foreground">
                      {lang === 'ur'
                        ? 'براؤزر / PWA میں الارم کھلے ٹیب میں مکمل اذان چلاتا ہے۔ پسِ منظر کے مستقل الارم کے لیے Android APK انسٹال کریں۔'
                        : 'Web/PWA plays full offline Adhan while the app tab is open; for OS background & lock-screen alarms use the Android APK.'}
                    </p>
                  )}
                </section>

                {/* 5. High-Latitude & Minute Offsets */}
                <section className="border-t border-border/60 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAdvancedInSettings((v) => !v)}
                    className="flex w-full cursor-pointer items-center justify-between text-xs font-semibold text-foreground"
                  >
                    <span className="flex items-center gap-1.5">
                      <i className="ri-equalizer-line text-primary" />
                      {lang === 'ur'
                        ? 'اعلیٰ عرضِ بلد اور منٹ کی درستی'
                        : 'High-Latitude & Minute Offsets'}
                      {hasCustomOffsets && (
                        <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">
                          *
                        </span>
                      )}
                    </span>
                    <i
                      className={
                        showAdvancedInSettings ? 'ri-arrow-up-s-line text-base' : 'ri-arrow-down-s-line text-base'
                      }
                    />
                  </button>

                  {showAdvancedInSettings && (
                    <div className="mt-3 space-y-3 rounded-xl border border-border/70 bg-surface/50 p-3">
                      <div>
                        <label className="noor-label text-[11px]">
                          {lang === 'ur' ? 'بلند عرضِ بلد قانون' : 'High-Latitude Rule'}
                        </label>
                        <select
                          value={prefs.highLatitudeRule ?? 'auto'}
                          onChange={(e) => updateHighLatRule(e.target.value as HighLatRuleSetting)}
                          className="noor-select !py-2 !text-xs"
                        >
                          {HIGH_LAT_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {lang === 'ur' ? opt.ur : opt.en}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="noor-label !mb-0 text-[11px]">
                            {lang === 'ur' ? 'دقیقہ درستی (±60 منٹ)' : 'Manual Offsets (±60 min)'}
                          </span>
                          {hasCustomOffsets && (
                            <button
                              type="button"
                              onClick={() =>
                                setPrefs((prev) => ({
                                  ...prev,
                                  adjustments: { ...DEFAULT_PRAYER_ADJUSTMENTS },
                                }))
                              }
                              className="cursor-pointer text-[11px] font-semibold text-primary hover:underline"
                            >
                              {lang === 'ur' ? 'ری سیٹ' : 'Reset'}
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {PRAYER_LABELS.map((item) => (
                            <div
                              key={item.key}
                              className="flex items-center justify-between rounded-lg border border-border bg-surface px-2 py-1.5"
                            >
                              <span className="text-[11px] font-medium text-foreground">
                                {lang === 'ur' ? item.ur : item.en}
                              </span>
                              <input
                                type="number"
                                min={-60}
                                max={60}
                                value={adjustments[item.key]}
                                onChange={(e) => updateAdjustment(item.key, Number(e.target.value) || 0)}
                                className="w-12 rounded border border-border/70 bg-background px-1 py-0.5 text-center text-xs tabular-nums"
                                dir="ltr"
                                aria-label={`${item.en} offset minutes`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              </div>

              <div className="mt-5 flex justify-end border-t border-border/60 pt-3">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="noor-btn-primary !px-5 !py-2 !text-xs"
                >
                  {lang === 'ur' ? 'مکمل' : 'Done'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* =================================================================== */}
      {/* JAMAAT ALARM SETUP MODAL                                            */}
      {/* =================================================================== */}
      {editingAlarm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setEditingAlarm(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="jamaat-config-title"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[90dvh] w-full max-w-md animate-pop overflow-y-auto p-4 shadow-lift sm:p-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {lang === 'ur' ? 'وقتِ جماعت کا الارم' : 'Jamaat Alarm Setup'}
                  </p>
                  <h3
                    id="jamaat-config-title"
                    className="noor-title mt-0.5 text-xl font-bold text-foreground"
                  >
                    {lang === 'ur' ? editingAlarm.labelUr : editingAlarm.labelEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingAlarm(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                  aria-label={lang === 'ur' ? 'بند کریں' : 'Close'}
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div className="noor-inset flex items-center justify-between px-3 py-2.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {lang === 'ur' ? 'اذان / آغازِ وقت (حوالہ)' : 'Azan / Start Time (Reference)'}
                  </span>
                  <span className="font-display text-sm font-bold tabular-nums text-foreground" dir="ltr">
                    {editingAlarm.azanTime}
                  </span>
                </div>

                <div>
                  <label htmlFor="jamaat-time-input" className="noor-label">
                    {lang === 'ur' ? 'جماعت کا وقت منتخب کریں' : 'Jamaat Time'}
                  </label>
                  <input
                    id="jamaat-time-input"
                    type="time"
                    value={editingAlarm.jamaatTime}
                    onChange={(e) => {
                      setAlarmError('');
                      setEditingAlarm({ ...editingAlarm, jamaatTime: e.target.value });
                    }}
                    className="noor-input font-display text-base font-bold tabular-nums"
                    dir="ltr"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/75 px-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-foreground">
                      {lang === 'ur' ? 'الارم فعال رکھیں' : 'Enable Jamaat Alarm'}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {editingAlarm.enabled
                        ? runtimeCaps.isNativeAndroid
                          ? lang === 'ur'
                            ? 'فون آن رہتے ہوئے لاک اسکرین اور پسِ منظر میں بھی روزانہ بجے گا'
                            : 'Triggers daily while phone is powered on, even locked or closed'
                          : lang === 'ur'
                            ? 'مقررہ وقت پر روزانہ الارم بجے گا'
                            : 'Triggers daily at your selected Jamaat time'
                        : lang === 'ur'
                          ? 'وقت محفوظ رہے گا لیکن الارم بند رہے گا'
                          : 'Time stays saved while alarm notifications are paused'}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={editingAlarm.enabled}
                    onClick={() =>
                      setEditingAlarm({ ...editingAlarm, enabled: !editingAlarm.enabled })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      editingAlarm.enabled ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        editingAlarm.enabled
                          ? 'translate-x-6 rtl:-translate-x-6'
                          : 'translate-x-1 rtl:-translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {alarmError && (
                  <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-foreground">
                    {alarmError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveAlarm}
                    disabled={savingAlarm}
                    className="noor-btn-primary flex-1 !py-2.5 !text-xs"
                  >
                    <i className="ri-save-line" />
                    {lang === 'ur' ? 'الارم محفوظ کریں' : 'Save Alarm'}
                  </button>
                  {editingAlarm.wasConfigured && (
                    <button
                      type="button"
                      onClick={handleRemoveAlarm}
                      className="noor-btn-ghost !border-rose-500/40 !py-2.5 !text-xs !text-rose-500 hover:!bg-rose-500/10"
                    >
                      <i className="ri-delete-bin-line" />
                      {lang === 'ur' ? 'ہٹائیں' : 'Remove'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingAlarm(null)}
                    className="noor-btn-ghost !py-2.5 !text-xs"
                  >
                    {lang === 'ur' ? 'منسوخ' : 'Cancel'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
