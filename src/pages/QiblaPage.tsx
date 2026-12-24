import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import {
  openAppPermissionSettings,
  openDeviceLocationSettings,
} from '@/src/lib/androidPermissions';
import { detectCurrentLocation } from '@/src/lib/locationService';
import {
  evaluateQiblaAlignment,
  getQiblaSummary,
  getShortestAngleDiff,
  getTurnDirection,
  useQiblaCompassSensor,
} from '@/src/lib/qiblaEngine';
import { useBackHandler } from '@/src/lib/backNavigation';

export function QiblaPage() {
  const { t, lang, dir, prefs, setPrefs, place, showToast } = useApp();

  const qiblaSummary = useMemo(
    () => getQiblaSummary(place.lat, place.lng),
    [place.lat, place.lng]
  );

  const [sensorEnabled, setSensorEnabled] = useState(true);
  const [manualFallbackMode, setManualFallbackMode] = useState(false);
  const [manualHeading, setManualHeading] = useState(0);
  const [locating, setLocating] = useState(false);
  const [gpsError, setGpsError] = useState<{
    reason: string;
    message: string;
  } | null>(null);
  const [showCalibrateModal, setShowCalibrateModal] = useState(false);

  useBackHandler(showCalibrateModal, () => setShowCalibrateModal(false));

  const {
    state: sensorState,
    requestStart,
    resetCalibrationFilter,
  } = useQiblaCompassSensor(
    sensorEnabled && !manualFallbackMode,
    qiblaSummary.magnetic,
    { lat: place.lat, lng: place.lng }
  );

  const sensorBlockedOrUnavailable =
    sensorState.statusReason === 'sensor-unavailable' ||
    sensorState.statusReason === 'permission-required';

  const usingManualFallback = manualFallbackMode && sensorBlockedOrUnavailable;
  const activeHeading = usingManualFallback ? manualHeading : sensorState.headingTrueDeg;
  const activeDialHeading = usingManualFallback
    ? manualHeading
    : sensorState.unwrappedHeadingDeg;
  const bearingDiff = getShortestAngleDiff(qiblaSummary.bearingDeg, activeHeading);
  const turnDirection = getTurnDirection(qiblaSummary.bearingDeg, activeHeading);
  const sensorLive =
    !usingManualFallback && sensorState.active && sensorState.accuracyLevel !== 'unavailable';

  const [sensorAligned, setSensorAligned] = useState(false);
  useEffect(() => {
    setSensorAligned((prev) =>
      evaluateQiblaAlignment({
        sensorLive,
        nearKaaba: qiblaSummary.nearKaaba,
        qiblaBearingDeg: qiblaSummary.bearingDeg,
        headingDeg: sensorState.headingTrueDeg,
        previouslyAligned: prev,
      }).aligned
    );
  }, [
    sensorLive,
    qiblaSummary.nearKaaba,
    qiblaSummary.bearingDeg,
    sensorState.headingTrueDeg,
  ]);

  const isAligned =
    !qiblaSummary.nearKaaba &&
    sensorLive &&
    !usingManualFallback &&
    sensorAligned;

  const prevAlignedRef = useRef(false);
  useEffect(() => {
    if (isAligned && !prevAlignedRef.current && navigator.vibrate) {
      try {
        navigator.vibrate(40);
      } catch {
        // ignore vibrate restriction
      }
    }
    prevAlignedRef.current = isAligned;
  }, [isAligned]);

  useEffect(() => {
    if (!showCalibrateModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowCalibrateModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [showCalibrateModal]);

  const handleUseSensors = async () => {
    setManualFallbackMode(false);
    setSensorEnabled(true);
    const granted = await requestStart();
    if (!granted) {
      setManualFallbackMode(true);
      showToast(
        lang === 'ur'
          ? 'کمپاس سینسر دستیاب نہیں یا اجازت نہیں ملی — نیچے دستی جانچ استعمال کریں۔'
          : 'Compass sensor permission denied or unavailable — fallback dial enabled.'
      );
      return;
    }
    resetCalibrationFilter();
    showToast(
      lang === 'ur'
        ? 'کمپاس سینسر شروع کیا جا رہا ہے...'
        : 'Starting live compass sensors...'
    );
  };

  const handleRefreshGps = async () => {
    setLocating(true);
    setGpsError(null);
    const result = await detectCurrentLocation();
    setLocating(false);

    if (!result.ok) {
      const msg = lang === 'ur' ? result.messageUr : result.messageEn;
      setGpsError({ reason: result.reason, message: msg });
      showToast(msg);
      return;
    }

    setGpsError(null);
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
        ? `مقام اپڈیٹ: ${result.placeLabelUr}`
        : `Location updated: ${result.placeLabel}`
    );
  };

  const statusText = (() => {
    if (locating) {
      return lang === 'ur' ? 'مقام حاصل کیا جا رہا ہے...' : 'Updating GPS location...';
    }
    if (sensorState.phase === 'permission_required') {
      return lang === 'ur' ? 'کمپاس سینسر اجازت درکار ہے' : 'Sensor permission required';
    }
    if (sensorState.phase === 'unavailable') {
      return lang === 'ur' ? 'لائیو سینسر دستیاب نہیں' : 'Sensor unavailable on device';
    }
    if (sensorState.phase === 'initializing') {
      return lang === 'ur' ? 'کمپاس سینسر شروع ہو رہا ہے...' : 'Initializing compass sensors...';
    }
    if (sensorState.needsCalibration || sensorState.interferenceDetected) {
      return lang === 'ur' ? 'کیلیبریشن تجویز کردہ ہے' : 'Calibration recommended';
    }
    if (sensorLive) {
      return lang === 'ur' ? 'لائیو کمپاس فعال' : 'Live Compass Active';
    }
    return lang === 'ur' ? 'دستی قبلہ جانچ' : 'Manual Bearing Check';
  })();

  const guidanceText = (() => {
    if (qiblaSummary.nearKaaba) {
      return lang === 'ur'
        ? 'آپ کعبہ مشرفہ کے بالکل قریب ہیں'
        : 'You are right near the Sacred Kaaba';
    }
    if (isAligned) {
      return t('aligned');
    }
    if (sensorLive || usingManualFallback) {
      const degRounded = Math.round(Math.abs(bearingDiff));
      return turnDirection === 'right'
        ? lang === 'ur'
          ? `${degRounded}° دائیں گھمائیں`
          : `Turn Right ${degRounded}°`
        : lang === 'ur'
          ? `${degRounded}° بائیں گھمائیں`
          : `Turn Left ${degRounded}°`;
    }
    return lang === 'ur' ? 'قبلہ سمت (حقیقی شمال سے)' : 'Qibla Bearing from True North';
  })();

  return (
    <div>
      <PageHeader backTo="/tools" />

      <div className="mx-auto max-w-md space-y-4">
        {/* Heading & Clean Location/Status Indicator */}
        <div className="flex items-start justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <h1 className="noor-title text-2xl font-bold text-foreground">
              {lang === 'ur' ? 'لائیو قبلہ' : 'Live Qibla'}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-medium text-foreground">
                <i className="ri-map-pin-line text-primary" />
                {lang === 'ur' ? place.nameUr : place.name}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  sensorLive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : sensorState.needsCalibration
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-muted-foreground'
                }
              >
                {statusText}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefreshGps}
            disabled={locating}
            aria-label={lang === 'ur' ? 'GPS مقام تازہ کریں' : 'Update GPS Location'}
            title={lang === 'ur' ? 'GPS مقام تازہ کریں' : 'Update GPS Location'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:border-primary/40 hover:bg-muted"
          >
            <i className={locating ? 'ri-loader-4-line animate-spin text-lg' : 'ri-gps-line text-lg'} />
          </button>
        </div>

        {gpsError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs text-foreground"
          >
            <span className="min-w-0 flex-1 leading-relaxed">{gpsError.message}</span>
            <div className="flex shrink-0 items-center gap-1.5">
              {gpsError.reason === 'gps_disabled' && (
                <button
                  type="button"
                  onClick={() => openDeviceLocationSettings()}
                  className="noor-btn-primary !px-2.5 !py-1 !text-[11px]"
                >
                  {lang === 'ur' ? 'لوکیشن کھولیں' : 'Turn On GPS'}
                </button>
              )}
              {gpsError.reason === 'permanently_denied' && (
                <button
                  type="button"
                  onClick={() => openAppPermissionSettings()}
                  className="noor-btn-primary !px-2.5 !py-1 !text-[11px]"
                >
                  {lang === 'ur' ? 'ایپ سیٹنگز' : 'Open App Settings'}
                </button>
              )}
              <button
                type="button"
                onClick={handleRefreshGps}
                className="noor-btn-ghost !px-2.5 !py-1 !text-[11px]"
              >
                {lang === 'ur' ? 'دوبارہ کوشش' : 'Retry'}
              </button>
            </div>
          </div>
        )}

        {/* Clean Focused Compass Card */}
        <div className="noor-card flex flex-col items-center p-5 sm:p-6">
          <div
            dir="ltr"
            className={`relative flex h-[232px] w-[232px] items-center justify-center rounded-full border-4 transition-all duration-200 min-[380px]:h-[268px] min-[380px]:w-[268px] sm:h-[296px] sm:w-[296px] ${
              isAligned
                ? 'border-emerald-500 ring-4 ring-emerald-400/35 shadow-[0_0_26px_4px_rgba(16,185,129,0.55),0_0_52px_10px_rgba(16,185,129,0.26)]'
                : 'border-border'
            }`}
          >
            <div className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-border/80" />

            {/* Cardinal Directions Rotating with Device Heading */}
            {['N', 'E', 'S', 'W'].map((cDir, i) => (
              <div
                key={cDir}
                className="pointer-events-none absolute inset-0 flex items-start justify-center pt-2"
                style={{ transform: `rotate(${i * 90 - activeDialHeading}deg)` }}
              >
                <span
                  className={`text-xs font-bold ${
                    cDir === 'N' ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  style={{ transform: `rotate(-${i * 90 - activeDialHeading}deg)` }}
                >
                  {cDir}
                </span>
              </div>
            ))}

            {/* Forward Device Index Notch */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1">
              <span className="block h-3 w-1 rounded-full bg-foreground/75" />
            </div>

            {/* Qibla Pointer Needle */}
            <div
              className={`pointer-events-none absolute inset-0 ${
                isAligned ? 'text-emerald-500' : 'text-primary'
              }`}
              style={{ transform: `rotate(${qiblaSummary.bearingDeg - activeDialHeading}deg)` }}
            >
              <div
                className={`absolute bottom-1/2 left-1/2 top-9 w-0.5 -translate-x-1/2 rounded-full ${
                  isAligned ? 'bg-emerald-500' : 'bg-primary/75'
                }`}
              />
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="absolute left-1/2 top-5 h-7 w-7 -translate-x-1/2 drop-shadow-sm"
                fill="currentColor"
              >
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
              </svg>
            </div>

            {/* Center Kaaba Badge */}
            <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-primary/40 bg-background/90">
              <i className="ri-hotel-line text-2xl text-primary" />
              <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                {lang === 'ur' ? 'کعبہ' : 'Kaaba'}
              </span>
            </div>
          </div>

          {/* Primary Angle & Direction Readout */}
          <div className="mt-5 text-center">
            <p className="font-display text-2xl font-bold tabular-nums text-foreground" dir="ltr">
              {qiblaSummary.bearingDeg.toFixed(1)}° {qiblaSummary.cardinal}
            </p>
            <p
              className={`mt-1 text-sm font-semibold ${
                isAligned ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'
              }`}
            >
              {guidanceText}
            </p>
          </div>

          {/* Single Prominent CTA (+ subtle calibrate link if needed) */}
          <div className="mt-5 flex w-full flex-col gap-2">
            <button
              type="button"
              onClick={handleUseSensors}
              className="noor-btn-primary w-full justify-center !py-3 !text-sm"
            >
              <i className="ri-compass-3-line text-base" />
              <span>{lang === 'ur' ? 'سینسرز استعمال کریں' : 'Use Sensors'}</span>
            </button>

            {(sensorState.needsCalibration || sensorState.interferenceDetected) && (
              <button
                type="button"
                onClick={() => setShowCalibrateModal(true)}
                className="noor-btn-ghost w-full justify-center border border-amber-500/40 !py-2 !text-xs text-amber-600 dark:text-amber-400"
              >
                <i className="ri-refresh-line" />
                <span>{lang === 'ur' ? 'کمپاس کیلیبریٹ کریں' : 'Calibrate Compass'}</span>
              </button>
            )}
          </div>

          {/* Discreet Manual Dial ONLY when hardware orientation sensors are unavailable or denied */}
          {sensorBlockedOrUnavailable && (
            <div className="mt-4 w-full border-t border-border/60 pt-4">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>
                  {lang === 'ur' ? 'دستی آزمائش (سینسر غیر دستیاب)' : 'Manual Bearing Check (No Sensor)'}
                </span>
                <span className="font-semibold tabular-nums" dir="ltr">
                  {Math.round(activeHeading)}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={359}
                value={Math.round(activeHeading)}
                onChange={(e) => {
                  setManualFallbackMode(true);
                  setManualHeading(Number(e.target.value));
                }}
                aria-label={lang === 'ur' ? 'دستی کمپاس ڈائل' : 'Manual compass heading'}
                className="mt-2 w-full cursor-pointer accent-[rgb(var(--n-primary))]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Calibration Modal */}
      {showCalibrateModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setShowCalibrateModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card w-full max-w-md animate-pop p-5 shadow-lift"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                <h3 className="noor-title text-lg font-bold text-foreground">
                  {lang === 'ur' ? 'کمپاس کیلیبریشن' : 'Compass Calibration'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCalibrateModal(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                  aria-label={t('close')}
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-foreground">
                <div className="flex items-center gap-3 rounded-xl border border-primary/25 bg-primary/8 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <i className="ri-infinity-line text-2xl" />
                  </span>
                  <p>
                    {lang === 'ur'
                      ? 'فون کو ہاتھ میں پکڑ کر ہوا میں آٹھ (8) کی شکل میں ۳ سے ۴ مرتبہ گھمائیں تاکہ مقناطیسی سینسر درست ہو جائے۔'
                      : 'Move your phone slowly in a figure-8 motion 3–4 times away from metal objects or magnetic covers.'}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetCalibrationFilter();
                    setManualFallbackMode(false);
                    setShowCalibrateModal(false);
                    showToast(
                      lang === 'ur' ? 'کمپاس ری سیٹ ہو گیا' : 'Compass filter reset'
                    );
                  }}
                  className="noor-btn-primary flex-1 !py-2 !text-xs"
                >
                  {lang === 'ur' ? 'ری سیٹ اور جاری رکھیں' : 'Reset & Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCalibrateModal(false)}
                  className="noor-btn-ghost !py-2 !text-xs"
                >
                  {t('close')}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
