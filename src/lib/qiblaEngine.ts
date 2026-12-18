import { useCallback, useEffect, useRef, useState } from 'react';
import * as geomagnetism from 'geomagnetism';
import {
  getCompassCardinal,
  getQiblaBearing,
  haversineKm,
  KAABA_COORDS,
} from '@/src/lib/prayerMath';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';

export interface MagneticFieldInfo {
  declinationDeg: number; // +East, -West (Magnetic North + decl = True North)
  inclinationDeg: number;
  expectedIntensityUt: number; // Microtesla (µT)
  modelEpoch: number;
}

export interface QiblaCalculationSummary {
  bearingDeg: number;
  cardinal: string;
  distanceKm: number;
  nearKaaba: boolean;
  magnetic: MagneticFieldInfo;
}

export type CompassSensorSource =
  | 'native-android-sensor'
  | 'absolute-sensor'
  | 'webkit-compass'
  | 'deviceorientation-absolute'
  | 'deviceorientation-relative'
  | 'none';

export type CompassAccuracyLevel = 'high' | 'medium' | 'low' | 'unavailable';

export type CompassPhase =
  | 'idle'
  | 'initializing'
  | 'live'
  | 'calibration_needed'
  | 'permission_required'
  | 'unavailable';

export interface CompassCapabilities {
  hasRotationVector: boolean;
  hasGeomagneticRotationVector: boolean;
  hasMagnetometer: boolean;
  hasAccelerometer: boolean;
  hasGyroscope: boolean;
  hasCompassHardware: boolean;
}

export interface NativeCompassEventDetail {
  headingMagneticDeg?: number;
  headingTrueDeg?: number;
  azimuth?: number;
  declinationDeg?: number;
  hasDeclination?: boolean;
  pitch?: number;
  roll?: number;
  fieldUt?: number;
  fieldStrength?: number;
  accuracy?: number;
  sensorMode?: string;
  timestamp?: number;
}

export interface CompassSensorState {
  supported: boolean;
  initializing: boolean;
  active: boolean;
  phase: CompassPhase;
  permissionNeeded: boolean;
  headingTrueDeg: number;
  unwrappedHeadingDeg: number;
  sensorSource: CompassSensorSource;
  nativeSensorMode: string | null;
  accuracyLevel: CompassAccuracyLevel;
  interferenceDetected: boolean;
  fieldStrengthUt: number | null;
  stabilityStdDeg: number | null;
  needsCalibration: boolean;
  statusReason:
    | 'ok'
    | 'initializing'
    | 'magnetic-interference'
    | 'high-jitter'
    | 'relative-only'
    | 'low-compass-accuracy'
    | 'permission-required'
    | 'sensor-unavailable'
    | 'manual';
}

const deg2rad = (d: number) => (d * Math.PI) / 180;
const rad2deg = (r: number) => (r * 180) / Math.PI;
export const normalizeCompassDeg = (d: number) => ((d % 360) + 360) % 360;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function getMagneticFieldAt(
  lat: number,
  lng: number,
  date: Date = new Date()
): MagneticFieldInfo {
  try {
    const safeDate = Number.isFinite(date.getTime()) ? date : new Date();
    const geoMod = geomagnetism as unknown as {
      model?: typeof geomagnetism.model;
      default?: { model?: typeof geomagnetism.model };
    };
    const modelFn = geoMod.model ?? geoMod.default?.model;
    if (typeof modelFn !== 'function') {
      throw new Error('geomagnetism.model unavailable');
    }
    const wmm = modelFn(safeDate, { allowOutOfBoundsModel: true });
    const pt = wmm.point([lat, lng, 0]);
    return {
      declinationDeg: Number.isFinite(pt.decl) ? pt.decl : 0,
      inclinationDeg: Number.isFinite(pt.incl) ? pt.incl : 0,
      // geomagnetism returns total intensity `f` in nanotesla (nT); 1 µT = 1000 nT
      expectedIntensityUt: Number.isFinite(pt.f) ? pt.f / 1000 : 45,
      modelEpoch: wmm.epoch ?? 2025,
    };
  } catch {
    return {
      declinationDeg: 0,
      inclinationDeg: 0,
      expectedIntensityUt: 45,
      modelEpoch: 2025,
    };
  }
}

export function getQiblaSummary(
  lat: number,
  lng: number,
  date: Date = new Date()
): QiblaCalculationSummary {
  const distanceKm = haversineKm(lat, lng, KAABA_COORDS.lat, KAABA_COORDS.lng);
  const nearKaaba = distanceKm < 0.2;
  const bearingDeg = nearKaaba ? 0 : getQiblaBearing(lat, lng);
  const magnetic = getMagneticFieldAt(lat, lng, date);
  return {
    bearingDeg,
    cardinal: getCompassCardinal(bearingDeg),
    distanceKm,
    nearKaaba,
    magnetic,
  };
}

export const QIBLA_ALIGNMENT_TOLERANCE_DEG = 2.0;
export const QIBLA_ALIGNMENT_RELEASE_TOLERANCE_DEG = 3.2;

export function getShortestAngleDiff(targetDeg: number, currentDeg: number): number {
  return ((targetDeg - currentDeg + 540) % 360) - 180;
}

export function evaluateQiblaAlignment(params: {
  sensorLive: boolean;
  nearKaaba: boolean;
  qiblaBearingDeg: number;
  headingDeg: number;
  previouslyAligned: boolean;
  enterToleranceDeg?: number;
  exitToleranceDeg?: number;
}): { aligned: boolean; diffDeg: number } {
  const {
    sensorLive,
    nearKaaba,
    qiblaBearingDeg,
    headingDeg,
    previouslyAligned,
    enterToleranceDeg = QIBLA_ALIGNMENT_TOLERANCE_DEG,
    exitToleranceDeg = QIBLA_ALIGNMENT_RELEASE_TOLERANCE_DEG,
  } = params;

  if (
    !sensorLive ||
    nearKaaba ||
    !Number.isFinite(qiblaBearingDeg) ||
    !Number.isFinite(headingDeg)
  ) {
    return { aligned: false, diffDeg: 0 };
  }

  const diffDeg = getShortestAngleDiff(qiblaBearingDeg, headingDeg);
  const absDiff = Math.abs(diffDeg);
  const threshold = previouslyAligned
    ? Math.max(enterToleranceDeg, exitToleranceDeg)
    : enterToleranceDeg;

  return {
    aligned: absDiff <= threshold,
    diffDeg,
  };
}

export function getTurnDirection(
  qiblaBearingDeg: number,
  headingDeg: number,
  toleranceDeg: number = QIBLA_ALIGNMENT_TOLERANCE_DEG
): 'aligned' | 'right' | 'left' {
  const diff = getShortestAngleDiff(qiblaBearingDeg, headingDeg);
  if (Math.abs(diff) <= toleranceDeg) return 'aligned';
  return diff > 0 ? 'right' : 'left';
}

function getScreenOrientationAngle(): number {
  if (typeof window === 'undefined') return 0;
  const angle =
    window.screen?.orientation?.angle ??
    (window as unknown as { orientation?: number }).orientation ??
    0;
  return Number.isFinite(angle) ? Number(angle) : 0;
}

/**
 * Continuous 3D tilt-compensated azimuth from a rotation matrix in Earth ENU.
 * Smoothly crossfades unit screen-top direction and camera (-Z) horizontal projection
 * so tilting from flat to upright has zero discontinuities across arbitrary tilt and screen angles.
 */
function azimuthFromEnuBasis(
  r00: number,
  r01: number,
  r02: number,
  r10: number,
  r11: number,
  r12: number,
  r20: number,
  r21: number
): number {
  const screenRad = deg2rad(getScreenOrientationAngle());
  const sinS = Math.sin(screenRad);
  const cosS = Math.cos(screenRad);

  const eScreen = r00 * sinS + r01 * cosS;
  const nScreen = r10 * sinS + r11 * cosS;
  const uScreen = r20 * sinS + r21 * cosS;

  const camSign = uScreen >= 0 ? -1 : 1;
  const eCam = camSign * r02;
  const nCam = camSign * r12;

  const lenScreen = Math.hypot(eScreen, nScreen);
  const lenCam = Math.hypot(eCam, nCam);

  const esUnit = lenScreen > 1e-4 ? eScreen / lenScreen : 0;
  const nsUnit = lenScreen > 1e-4 ? nScreen / lenScreen : 0;
  const ecUnit = lenCam > 1e-4 ? eCam / lenCam : esUnit;
  const ncUnit = lenCam > 1e-4 ? nCam / lenCam : nsUnit;

  const wCam = lenCam > 1e-4 ? smoothstep(0.55, 0.2, lenScreen) : 0;
  const eFinal = (1 - wCam) * esUnit + wCam * ecUnit;
  const nFinal = (1 - wCam) * nsUnit + wCam * ncUnit;

  return normalizeCompassDeg(rad2deg(Math.atan2(eFinal, nFinal)));
}

export function computeTiltCompensatedHeading(
  alpha: number,
  beta: number,
  gamma: number
): number {
  const a = deg2rad(alpha);
  const b = deg2rad(beta);
  const g = deg2rad(gamma);

  const cA = Math.cos(a);
  const sA = Math.sin(a);
  const cB = Math.cos(b);
  const sB = Math.sin(b);
  const cG = Math.cos(g);
  const sG = Math.sin(g);

  const r00 = cA * cG - sA * sB * sG;
  const r01 = -sA * cB;
  const r02 = cA * sG + sA * sB * cG;

  const r10 = sA * cG + cA * sB * sG;
  const r11 = cA * cB;
  const r12 = sA * sG - cA * sB * cG;

  const r20 = -cB * sG;
  const r21 = sB;

  return azimuthFromEnuBasis(r00, r01, r02, r10, r11, r12, r20, r21);
}

export function computeHeadingFromQuaternion(q: [number, number, number, number]): number {
  const [x, y, z, w] = q;
  const xx = x * x;
  const yy = y * y;
  const zz = z * z;
  const xy = x * y;
  const xz = x * z;
  const yz = y * z;
  const wx = w * x;
  const wy = w * y;
  const wz = w * z;

  const r00 = 1 - 2 * (yy + zz);
  const r01 = 2 * (xy - wz);
  const r02 = 2 * (xz + wy);

  const r10 = 2 * (xy + wz);
  const r11 = 1 - 2 * (xx + zz);
  const r12 = 2 * (yz - wx);

  const r20 = 2 * (xz - wy);
  const r21 = 2 * (yz + wx);

  return azimuthFromEnuBasis(r00, r01, r02, r10, r11, r12, r20, r21);
}

export function isMagneticFieldInterference(
  measuredUt: number | null,
  expectedUt: number
): boolean {
  if (measuredUt === null || !Number.isFinite(measuredUt) || !Number.isFinite(expectedUt)) {
    return false;
  }
  if (expectedUt <= 5 || measuredUt <= 0) return false;
  return measuredUt < expectedUt * 0.6 || measuredUt > expectedUt * 1.5;
}

export function computeCircularStdDevDeg(samplesDeg: number[]): number {
  if (samplesDeg.length < 3) return 0;
  let sumSin = 0;
  let sumCos = 0;
  for (const d of samplesDeg) {
    const r = deg2rad(d);
    sumSin += Math.sin(r);
    sumCos += Math.cos(r);
  }
  const n = samplesDeg.length;
  const rLen = Math.min(1, Math.hypot(sumSin / n, sumCos / n));
  if (rLen >= 0.99999) return 0;
  return rad2deg(Math.sqrt(-2 * Math.log(Math.max(1e-6, rLen))));
}

/**
 * Normalizes event payloads from Android MainActivity (`AlNoorNative`) across versions
 * supporting both `headingMagneticDeg` and `azimuth`, `fieldUt` and `fieldStrength`.
 */
export function extractNativeCompassSample(
  detail: NativeCompassEventDetail | null | undefined,
  fallbackDeclinationDeg: number
): {
  headingTrueDeg: number;
  headingMagneticDeg: number;
  fieldStrengthUt: number | null;
  lowAccuracy: boolean;
  sensorMode: string | null;
  timestamp: number;
} | null {
  if (!detail) return null;
  const rawMag =
    typeof detail.headingMagneticDeg === 'number' && Number.isFinite(detail.headingMagneticDeg)
      ? detail.headingMagneticDeg
      : typeof detail.azimuth === 'number' && Number.isFinite(detail.azimuth)
        ? detail.azimuth
        : null;

  let headingTrueDeg: number;
  let headingMagneticDeg: number;
  if (rawMag !== null) {
    headingMagneticDeg = normalizeCompassDeg(rawMag);
    const decl = Number.isFinite(fallbackDeclinationDeg)
      ? fallbackDeclinationDeg
      : detail.hasDeclination && typeof detail.declinationDeg === 'number' && Number.isFinite(detail.declinationDeg)
        ? detail.declinationDeg
        : 0;
    headingTrueDeg = normalizeCompassDeg(headingMagneticDeg + decl);
  } else if (typeof detail.headingTrueDeg === 'number' && Number.isFinite(detail.headingTrueDeg)) {
    headingTrueDeg = normalizeCompassDeg(detail.headingTrueDeg);
    headingMagneticDeg = headingTrueDeg;
  } else {
    return null;
  }

  const rawField =
    typeof detail.fieldUt === 'number' && Number.isFinite(detail.fieldUt)
      ? detail.fieldUt
      : typeof detail.fieldStrength === 'number' && Number.isFinite(detail.fieldStrength)
        ? detail.fieldStrength
        : null;

  const fieldStrengthUt =
    rawField !== null && rawField > 0 ? Number(rawField.toFixed(1)) : null;

  // Android SensorManager accuracy: -1 NO_CONTACT, 0 UNRELIABLE, 1 LOW, 2 MEDIUM, 3 HIGH
  const lowAccuracy = typeof detail.accuracy === 'number' && detail.accuracy <= 1;
  const sensorMode =
    typeof detail.sensorMode === 'string' && detail.sensorMode.trim()
      ? detail.sensorMode.trim()
      : null;
  const timestamp =
    typeof detail.timestamp === 'number' && Number.isFinite(detail.timestamp)
      ? detail.timestamp
      : Date.now();

  return {
    headingTrueDeg,
    headingMagneticDeg,
    fieldStrengthUt,
    lowAccuracy,
    sensorMode,
    timestamp,
  };
}

/**
 * Pure circular heading filter with spike rejection, adaptive EMA responsiveness,
 * stationary deadband hysteresis, and continuous unwrapping across 359° <-> 0°.
 */
export interface CompassFilterResult {
  wrappedDeg: number;
  unwrappedDeg: number;
  stdDevDeg: number | null;
  changed: boolean;
}

export class CompassHeadingFilter {
  private vecInitialized = false;
  private vecSin = 0;
  private vecCos = 1;
  private dispInitialized = false;
  private dispWrapped = 0;
  private dispUnwrapped = 0;
  private pendingSpikeDeg = 0;
  private pendingSpikeCount = 0;
  private recentWindow: number[] = [];

  reset(): void {
    this.vecInitialized = false;
    this.vecSin = 0;
    this.vecCos = 1;
    this.dispInitialized = false;
    this.dispWrapped = 0;
    this.dispUnwrapped = 0;
    this.pendingSpikeDeg = 0;
    this.pendingSpikeCount = 0;
    this.recentWindow = [];
  }

  push(rawTrueDeg: number): CompassFilterResult | null {
    if (!Number.isFinite(rawTrueDeg)) return null;
    const trueDeg = normalizeCompassDeg(rawTrueDeg);

    this.recentWindow.push(trueDeg);
    if (this.recentWindow.length > 16) this.recentWindow.shift();
    const stdDevDeg =
      this.recentWindow.length >= 6
        ? Number(computeCircularStdDevDeg(this.recentWindow).toFixed(1))
        : null;

    const rad = deg2rad(trueDeg);
    const s = Math.sin(rad);
    const c = Math.cos(rad);

    if (!this.vecInitialized) {
      this.vecSin = s;
      this.vecCos = c;
      this.vecInitialized = true;
      this.pendingSpikeDeg = trueDeg;
      this.pendingSpikeCount = 0;
    } else {
      const currentSmooth = normalizeCompassDeg(rad2deg(Math.atan2(this.vecSin, this.vecCos)));
      const stepDiff = Math.abs(getShortestAngleDiff(trueDeg, currentSmooth));

      // Reject single-frame magnetic glitch spikes (>55°) unless confirmed on consecutive sample
      if (stepDiff > 55) {
        if (
          this.pendingSpikeCount > 0 &&
          Math.abs(getShortestAngleDiff(trueDeg, this.pendingSpikeDeg)) < 28
        ) {
          this.pendingSpikeCount = 0;
        } else {
          this.pendingSpikeDeg = trueDeg;
          this.pendingSpikeCount = 1;
          return {
            wrappedDeg: this.dispWrapped,
            unwrappedDeg: this.dispUnwrapped,
            stdDevDeg,
            changed: false,
          };
        }
      } else {
        this.pendingSpikeCount = 0;
      }

      // Adaptive circular EMA: suppress micro-jitter when still, settle crisply on >2° turns
      const alpha = stepDiff > 10 ? 0.45 : stepDiff > 2 ? 0.32 : 0.16;
      this.vecSin = this.vecSin * (1 - alpha) + s * alpha;
      this.vecCos = this.vecCos * (1 - alpha) + c * alpha;
    }

    const smoothed = normalizeCompassDeg(rad2deg(Math.atan2(this.vecSin, this.vecCos)));

    if (!this.dispInitialized) {
      this.dispWrapped = smoothed;
      this.dispUnwrapped = smoothed;
      this.dispInitialized = true;
      return {
        wrappedDeg: smoothed,
        unwrappedDeg: smoothed,
        stdDevDeg,
        changed: true,
      };
    }

    const delta = getShortestAngleDiff(smoothed, this.dispWrapped);
    if (Math.abs(delta) >= 0.45) {
      this.dispWrapped = smoothed;
      this.dispUnwrapped += delta;
      return {
        wrappedDeg: this.dispWrapped,
        unwrappedDeg: this.dispUnwrapped,
        stdDevDeg,
        changed: true,
      };
    }

    return {
      wrappedDeg: this.dispWrapped,
      unwrappedDeg: this.dispUnwrapped,
      stdDevDeg,
      changed: false,
    };
  }
}

interface AbsoluteOrientationSensorLike {
  quaternion?: [number, number, number, number];
  start: () => void;
  stop: () => void;
  addEventListener: (type: string, cb: () => void) => void;
  removeEventListener: (type: string, cb: () => void) => void;
}

interface MagnetometerSensorLike {
  x?: number;
  y?: number;
  z?: number;
  start: () => void;
  stop: () => void;
  addEventListener: (type: string, cb: () => void) => void;
  removeEventListener: (type: string, cb: () => void) => void;
}

export interface DeviceOrientationEventWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function needsIosCompassPermission(): boolean {
  if (typeof window === 'undefined') return false;
  if (getAlNoorNativeBridge()?.isAndroidNative?.()) return false;
  const doe = window.DeviceOrientationEvent as unknown as
    | DeviceOrientationEventWithPermission
    | undefined;
  return typeof doe?.requestPermission === 'function';
}

export async function requestCompassSensorPermission(): Promise<
  'granted' | 'denied' | 'unsupported'
> {
  if (typeof window === 'undefined') return 'unsupported';
  if (getAlNoorNativeBridge()?.isAndroidNative?.()) {
    // Android SensorManager compass sensors never use WebKit DeviceOrientation permission
    return 'granted';
  }
  const doe = window.DeviceOrientationEvent as unknown as
    | DeviceOrientationEventWithPermission
    | undefined;
  if (typeof doe?.requestPermission !== 'function') {
    return 'granted';
  }
  try {
    const result = await doe.requestPermission();
    return result === 'granted' ? 'granted' : 'denied';
  } catch {
    return 'denied';
  }
}

function readNativeCompassCapabilities(): CompassCapabilities | null {
  const bridge = getAlNoorNativeBridge();
  if (!bridge?.isAndroidNative?.() || !bridge.getCompassCapabilities) return null;
  try {
    const raw = bridge.getCompassCapabilities();
    const parsed = JSON.parse(raw) as Partial<CompassCapabilities>;
    return {
      hasRotationVector: Boolean(parsed.hasRotationVector),
      hasGeomagneticRotationVector: Boolean(parsed.hasGeomagneticRotationVector),
      hasMagnetometer: Boolean(parsed.hasMagnetometer),
      hasAccelerometer: Boolean(parsed.hasAccelerometer),
      hasGyroscope: Boolean(parsed.hasGyroscope),
      hasCompassHardware: Boolean(parsed.hasCompassHardware),
    };
  } catch {
    return null;
  }
}

export function useQiblaCompassSensor(
  enabled: boolean,
  magneticInfo: MagneticFieldInfo,
  coords?: { lat: number; lng: number } | null
): {
  state: CompassSensorState;
  requestStart: () => Promise<boolean>;
  resetCalibrationFilter: () => void;
} {
  const [headingTrueDeg, setHeadingTrueDeg] = useState(0);
  const [unwrappedHeadingDeg, setUnwrappedHeadingDeg] = useState(0);
  const [sensorSource, setSensorSource] = useState<CompassSensorSource>('none');
  const [nativeSensorMode, setNativeSensorMode] = useState<string | null>(null);
  const [fieldStrengthUt, setFieldStrengthUt] = useState<number | null>(null);
  const [stabilityStdDeg, setStabilityStdDeg] = useState<number | null>(null);
  const [webkitAccuracyDeg, setWebkitAccuracyDeg] = useState<number | null>(null);
  const [nativeLowAccuracy, setNativeLowAccuracy] = useState(false);
  const [permissionNeeded, setPermissionNeeded] = useState<boolean>(() =>
    needsIosCompassPermission()
  );
  const [sensorTimedOut, setSensorTimedOut] = useState(false);
  const [hardwareMissing, setHardwareMissing] = useState(false);
  const [restartToken, setRestartToken] = useState(0);

  // Store changing location/declination in refs so location updates NEVER tear down compass listeners
  const declinationRef = useRef(magneticInfo.declinationDeg);
  declinationRef.current = magneticInfo.declinationDeg;

  const filterRef = useRef<CompassHeadingFilter>(new CompassHeadingFilter());
  const receivedSampleRef = useRef(false);
  const lastSampleAtRef = useRef(0);
  const resumeAtRef = useRef(Date.now());
  const autoRecoveredRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const pendingUiRef = useRef<{
    headingTrueDeg?: number;
    unwrappedHeadingDeg?: number;
    stdDevDeg?: number | null;
    sensorSource?: CompassSensorSource;
    nativeSensorMode?: string | null;
    fieldStrengthUt?: number | null;
    nativeLowAccuracy?: boolean;
    webkitAccuracyDeg?: number | null;
  }>({});

  // Sync coordinates to Android native GeomagneticField whenever place/GPS updates
  useEffect(() => {
    const bridge = getAlNoorNativeBridge();
    if (
      bridge?.isAndroidNative?.() &&
      bridge.setCompassLocation &&
      coords &&
      Number.isFinite(coords.lat) &&
      Number.isFinite(coords.lng)
    ) {
      try {
        bridge.setCompassLocation(coords.lat, coords.lng);
      } catch {
        // ignore
      }
    }
  }, [coords?.lat, coords?.lng]);

  const flushUiUpdates = useCallback(() => {
    rafIdRef.current = null;
    const p = pendingUiRef.current;
    pendingUiRef.current = {};

    if (typeof p.headingTrueDeg === 'number') setHeadingTrueDeg(p.headingTrueDeg);
    if (typeof p.unwrappedHeadingDeg === 'number') setUnwrappedHeadingDeg(p.unwrappedHeadingDeg);
    if (p.stdDevDeg !== undefined) setStabilityStdDeg(p.stdDevDeg);
    if (p.sensorSource !== undefined) setSensorSource(p.sensorSource);
    if (p.nativeSensorMode !== undefined) setNativeSensorMode(p.nativeSensorMode);
    if (p.fieldStrengthUt !== undefined) setFieldStrengthUt(p.fieldStrengthUt);
    if (p.nativeLowAccuracy !== undefined) setNativeLowAccuracy(p.nativeLowAccuracy);
    if (p.webkitAccuracyDeg !== undefined) setWebkitAccuracyDeg(p.webkitAccuracyDeg);
  }, []);

  const scheduleUiFlush = useCallback(() => {
    if (rafIdRef.current !== null || typeof window === 'undefined') return;
    rafIdRef.current = window.requestAnimationFrame(flushUiUpdates);
  }, [flushUiUpdates]);

  const resetCalibrationFilter = useCallback(() => {
    filterRef.current.reset();
    setStabilityStdDeg(null);
    setNativeLowAccuracy(false);
  }, []);

  const pushSample = useCallback(
    (
      rawDeg: number,
      applyDeclination: boolean,
      source: CompassSensorSource,
      extras?: {
        fieldStrengthUt?: number | null;
        nativeLowAccuracy?: boolean;
        nativeSensorMode?: string | null;
        webkitAccuracyDeg?: number | null;
        precomputedTrueDeg?: number;
      }
    ) => {
      if (!Number.isFinite(rawDeg) && typeof extras?.precomputedTrueDeg !== 'number') return;

      receivedSampleRef.current = true;
      lastSampleAtRef.current = Date.now();
      setSensorTimedOut(false);
      setHardwareMissing(false);

      const trueDeg =
        typeof extras?.precomputedTrueDeg === 'number'
          ? normalizeCompassDeg(extras.precomputedTrueDeg)
          : normalizeCompassDeg(
              rawDeg + (applyDeclination ? declinationRef.current : 0)
            );

      const res = filterRef.current.push(trueDeg);
      const p = pendingUiRef.current;
      p.sensorSource = source;
      if (extras?.fieldStrengthUt !== undefined) p.fieldStrengthUt = extras.fieldStrengthUt;
      if (extras?.nativeLowAccuracy !== undefined) p.nativeLowAccuracy = extras.nativeLowAccuracy;
      if (extras?.nativeSensorMode !== undefined) p.nativeSensorMode = extras.nativeSensorMode;
      if (extras?.webkitAccuracyDeg !== undefined) p.webkitAccuracyDeg = extras.webkitAccuracyDeg;
      if (res) {
        if (res.stdDevDeg !== null) p.stdDevDeg = res.stdDevDeg;
        if (res.changed) {
          p.headingTrueDeg = res.wrappedDeg;
          p.unwrappedHeadingDeg = res.unwrappedDeg;
        }
      }
      scheduleUiFlush();
    },
    [scheduleUiFlush]
  );

  const requestStart = useCallback(async () => {
    const res = await requestCompassSensorPermission();
    if (res === 'granted') {
      setPermissionNeeded(false);
      setSensorTimedOut(false);
      setHardwareMissing(false);
      setRestartToken((n) => n + 1);
      return true;
    }
    setPermissionNeeded(true);
    return false;
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    receivedSampleRef.current = false;
    lastSampleAtRef.current = 0;
    resumeAtRef.current = Date.now();
    autoRecoveredRef.current = false;
    filterRef.current.reset();
    pendingUiRef.current = {};
    setSensorTimedOut(false);
    setHardwareMissing(false);
    setSensorSource('none');
    setNativeSensorMode(null);
    setStabilityStdDeg(null);

    let disposed = false;
    let absSensor: AbsoluteOrientationSensorLike | null = null;
    let magSensor: MagnetometerSensorLike | null = null;
    let absHandler: (() => void) | null = null;
    let magHandler: (() => void) | null = null;
    let usingNativeAndroid = false;

    const bridge = getAlNoorNativeBridge();
    const isNativeAndroid = Boolean(bridge?.isAndroidNative?.());

    if (isNativeAndroid) {
      setPermissionNeeded(false);
      const caps = readNativeCompassCapabilities();
      if (caps && !caps.hasCompassHardware) {
        setHardwareMissing(true);
        setSensorTimedOut(true);
        return;
      }
    }

    const onNativeCompass = (ev: CustomEvent<NativeCompassEventDetail>) => {
      if (disposed) return;
      const parsed = extractNativeCompassSample(ev.detail, declinationRef.current);
      if (!parsed) return;
      pushSample(parsed.headingMagneticDeg, false, 'native-android-sensor', {
        precomputedTrueDeg: parsed.headingTrueDeg,
        fieldStrengthUt: parsed.fieldStrengthUt ?? undefined,
        nativeLowAccuracy: parsed.lowAccuracy,
        nativeSensorMode: parsed.sensorMode,
      });
    };

    if (isNativeAndroid && bridge?.startCompassSensors) {
      try {
        window.addEventListener('alnoor-compass-sensor', onNativeCompass as EventListener);
        usingNativeAndroid = Boolean(bridge.startCompassSensors());
        if (!usingNativeAndroid) {
          window.removeEventListener('alnoor-compass-sensor', onNativeCompass as EventListener);
          setHardwareMissing(true);
          setSensorTimedOut(true);
          return () => {
            disposed = true;
          };
        }
      } catch {
        usingNativeAndroid = false;
      }
    }

    // Browser Fallback 1: Magnetometer (µT diagnostics on supporting browsers)
    const MagCtor = (
      window as unknown as {
        Magnetometer?: new (opts: { frequency: number }) => MagnetometerSensorLike;
      }
    ).Magnetometer;
    if (!usingNativeAndroid && typeof MagCtor === 'function') {
      try {
        const m = new MagCtor({ frequency: 10 });
        magHandler = () => {
          if (disposed) return;
          if (typeof m.x === 'number' && typeof m.y === 'number' && typeof m.z === 'number') {
            const totalUt = Math.hypot(m.x, m.y, m.z);
            if (Number.isFinite(totalUt) && totalUt > 0) {
              pendingUiRef.current.fieldStrengthUt = Number(totalUt.toFixed(1));
              scheduleUiFlush();
            }
          }
        };
        m.addEventListener('reading', magHandler);
        m.start();
        magSensor = m;
      } catch {
        // unsupported in browser
      }
    }

    // Browser Fallback 2: Generic Sensor API AbsoluteOrientationSensor
    const AbsCtor = (
      window as unknown as {
        AbsoluteOrientationSensor?: new (opts: {
          frequency: number;
          referenceFrame?: string;
        }) => AbsoluteOrientationSensorLike;
      }
    ).AbsoluteOrientationSensor;

    let usingGenericAbs = false;
    if (!usingNativeAndroid && typeof AbsCtor === 'function' && !needsIosCompassPermission()) {
      try {
        const s = new AbsCtor({ frequency: 20, referenceFrame: 'device' });
        absHandler = () => {
          if (disposed || !s.quaternion) return;
          const deg = computeHeadingFromQuaternion(s.quaternion);
          pushSample(deg, true, 'absolute-sensor');
        };
        s.addEventListener('reading', absHandler);
        s.addEventListener('error', () => {
          if (!disposed) usingGenericAbs = false;
        });
        s.start();
        absSensor = s;
        usingGenericAbs = true;
      } catch {
        usingGenericAbs = false;
      }
    }

    // Browser Fallback 3: deviceorientationabsolute + deviceorientation
    const onOrientAbs = (ev: Event) => {
      if (disposed || usingNativeAndroid || usingGenericAbs) return;
      const doe = ev as DeviceOrientationEvent;
      if (doe.alpha === null || doe.alpha === undefined) return;
      const beta = typeof doe.beta === 'number' ? doe.beta : 0;
      const gamma = typeof doe.gamma === 'number' ? doe.gamma : 0;
      const deg = computeTiltCompensatedHeading(doe.alpha, beta, gamma);
      pushSample(deg, true, 'deviceorientation-absolute');
    };

    const onOrient = (ev: DeviceOrientationEvent) => {
      if (disposed || usingNativeAndroid || usingGenericAbs) return;
      const webkitEvt = ev as DeviceOrientationEvent & {
        webkitCompassHeading?: number;
        webkitCompassAccuracy?: number;
      };
      if (
        typeof webkitEvt.webkitCompassHeading === 'number' &&
        Number.isFinite(webkitEvt.webkitCompassHeading)
      ) {
        const acc =
          typeof webkitEvt.webkitCompassAccuracy === 'number' &&
          Number.isFinite(webkitEvt.webkitCompassAccuracy)
            ? webkitEvt.webkitCompassAccuracy
            : undefined;
        pushSample(webkitEvt.webkitCompassHeading, false, 'webkit-compass', {
          webkitAccuracyDeg: acc,
        });
        return;
      }
      if (ev.alpha === null || ev.alpha === undefined) return;
      const beta = typeof ev.beta === 'number' ? ev.beta : 0;
      const gamma = typeof ev.gamma === 'number' ? ev.gamma : 0;
      const deg = computeTiltCompensatedHeading(ev.alpha, beta, gamma);
      pushSample(
        deg,
        ev.absolute === true,
        ev.absolute === true ? 'deviceorientation-absolute' : 'deviceorientation-relative'
      );
    };

    if (!usingNativeAndroid) {
      window.addEventListener('deviceorientationabsolute', onOrientAbs);
      window.addEventListener('deviceorientation', onOrient);
    }

    const onVisibilityOrFocus = () => {
      if (disposed) return;
      if (document.visibilityState === 'visible') {
        const now = Date.now();
        resumeAtRef.current = now;
        lastSampleAtRef.current = receivedSampleRef.current ? now : 0;
        autoRecoveredRef.current = false;
      }
    };
    document.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    const noSensorTimer = window.setTimeout(() => {
      if (!disposed && !receivedSampleRef.current) {
        setSensorTimedOut(true);
      }
    }, 2800);

    // Watchdog: detect sensor stalls while active & visible, attempt one soft native restart before reporting unavailable
    const watchdogTimer = window.setInterval(() => {
      if (disposed || document.visibilityState === 'hidden') return;
      const now = Date.now();
      if (now - resumeAtRef.current < 2600) return;

      if (receivedSampleRef.current && lastSampleAtRef.current > 0) {
        if (now - lastSampleAtRef.current > 3600) {
          if (usingNativeAndroid && !autoRecoveredRef.current && bridge?.startCompassSensors) {
            autoRecoveredRef.current = true;
            lastSampleAtRef.current = now;
            try {
              bridge.stopCompassSensors?.();
              bridge.startCompassSensors();
            } catch {
              // handled by next check
            }
          } else {
            setSensorTimedOut(true);
          }
        }
      }
    }, 1000);

    return () => {
      disposed = true;
      window.clearTimeout(noSensorTimer);
      window.clearInterval(watchdogTimer);
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (usingNativeAndroid) {
        window.removeEventListener('alnoor-compass-sensor', onNativeCompass as EventListener);
        try {
          bridge?.stopCompassSensors?.();
        } catch {
          // ignore
        }
      }
      window.removeEventListener('deviceorientationabsolute', onOrientAbs);
      window.removeEventListener('deviceorientation', onOrient);
      if (absSensor) {
        try {
          if (absHandler) absSensor.removeEventListener('reading', absHandler);
          absSensor.stop();
        } catch {
          // ignore
        }
      }
      if (magSensor) {
        try {
          if (magHandler) magSensor.removeEventListener('reading', magHandler);
          magSensor.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [enabled, restartToken, pushSample, scheduleUiFlush]);

  const interferenceDetected = isMagneticFieldInterference(
    fieldStrengthUt,
    magneticInfo.expectedIntensityUt
  );
  const highJitter = stabilityStdDeg !== null && stabilityStdDeg > 18;
  const lowWebkitAcc =
    webkitAccuracyDeg !== null && (webkitAccuracyDeg < 0 || webkitAccuracyDeg > 25);
  const relativeOnly = sensorSource === 'deviceorientation-relative';
  const hasLiveSample = sensorSource !== 'none';
  const initializing =
    enabled && !permissionNeeded && !hardwareMissing && !sensorTimedOut && !hasLiveSample;

  let accuracyLevel: CompassAccuracyLevel = 'unavailable';
  let statusReason: CompassSensorState['statusReason'] = 'manual';
  let phase: CompassPhase = 'idle';

  if (!enabled) {
    statusReason = 'manual';
    accuracyLevel = 'unavailable';
    phase = 'idle';
  } else if (permissionNeeded) {
    statusReason = 'permission-required';
    accuracyLevel = 'unavailable';
    phase = 'permission_required';
  } else if (hardwareMissing || sensorTimedOut) {
    statusReason = 'sensor-unavailable';
    accuracyLevel = 'unavailable';
    phase = 'unavailable';
  } else if (!hasLiveSample) {
    statusReason = 'initializing';
    accuracyLevel = 'unavailable';
    phase = 'initializing';
  } else if (interferenceDetected) {
    statusReason = 'magnetic-interference';
    accuracyLevel = 'low';
    phase = 'calibration_needed';
  } else if (relativeOnly) {
    statusReason = 'relative-only';
    accuracyLevel = 'low';
    phase = 'calibration_needed';
  } else if (lowWebkitAcc || nativeLowAccuracy) {
    statusReason = 'low-compass-accuracy';
    accuracyLevel = 'low';
    phase = 'calibration_needed';
  } else if (highJitter) {
    statusReason = 'high-jitter';
    accuracyLevel = 'medium';
    phase = 'calibration_needed';
  } else {
    statusReason = 'ok';
    phase = 'live';
    accuracyLevel =
      sensorSource === 'native-android-sensor' ||
      sensorSource === 'absolute-sensor' ||
      sensorSource === 'webkit-compass' ||
      sensorSource === 'deviceorientation-absolute'
        ? 'high'
        : 'medium';
  }

  return {
    state: {
      supported: !hardwareMissing && !sensorTimedOut,
      initializing,
      active: enabled && !permissionNeeded && !hardwareMissing && !sensorTimedOut && hasLiveSample,
      phase,
      permissionNeeded,
      headingTrueDeg,
      unwrappedHeadingDeg,
      sensorSource,
      nativeSensorMode,
      accuracyLevel,
      interferenceDetected,
      fieldStrengthUt,
      stabilityStdDeg,
      needsCalibration:
        hasLiveSample &&
        (interferenceDetected || highJitter || lowWebkitAcc || nativeLowAccuracy || relativeOnly),
      statusReason,
    },
    requestStart,
    resetCalibrationFilter,
  };
}
