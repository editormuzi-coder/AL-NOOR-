import {
  getAssessmentCategoriesForLevel,
  type SelfAssessmentPassage,
} from '@/src/data/tajweedTranslations';
import {
  apiUrl,
  getAlNoorNativeBridge,
  getConfiguredRemoteApiBaseUrl,
  isNativeOrFileShell,
} from './runtime';
import {
  getAllPermissionStatuses,
  requestAppPermission,
  type AppPermissionState,
} from './androidPermissions';
import {
  evaluateTajweedFromTranscriptAndPcm,
  splitQuranWords,
  type AudioMetrics,
  type CategoryBreakdownItem,
  type PassageResultItem,
  type PracticeAssessmentResult,
  type SelfAssessmentReport,
  type TajweedAnalysisResult,
  type VerseStudyRule,
} from './tajweedAcousticEngine';

export * from './tajweedAcousticEngine';

export interface MicEnvironmentDiagnostics {
  isSecureContext: boolean;
  isInIframe: boolean;
  hasMediaDevices: boolean;
  hasMediaRecorder: boolean;
  permissionsPolicyAllowsMic: boolean | null;
  permissionState: PermissionState | 'unsupported';
  permissionStatus: AppPermissionState;
}

export type MicFailureReason =
  | 'insecure_context'
  | 'unsupported_browser'
  | 'iframe_policy_blocked'
  | 'permission_denied'
  | 'no_device'
  | 'device_in_use'
  | 'unknown';

export type TajweedProgressStage =
  | 'preparing'
  | 'loading_model'
  | 'transcribing'
  | 'evaluating'
  | 'fallback';

export type TajweedProgressCallback = (
  stage: TajweedProgressStage,
  percent?: number,
  detail?: string
) => void;

export interface QariVerseWord {
  position: number;
  text: string;
  audioUrl: string | null;
}

export async function inspectMicrophoneEnvironment(): Promise<MicEnvironmentDiagnostics> {
  const isSecureContext =
    typeof window !== 'undefined' ? Boolean(window.isSecureContext) : true;
  const isInIframe =
    typeof window !== 'undefined' ? window.self !== window.top : false;
  const hasMediaDevices =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function');
  const hasMediaRecorder = typeof MediaRecorder !== 'undefined';

  let permissionsPolicyAllowsMic: boolean | null = null;
  if (typeof document !== 'undefined') {
    const docAny = document as unknown as {
      permissionsPolicy?: { allowsFeature?: (name: string) => boolean };
      featurePolicy?: { allowsFeature?: (name: string) => boolean };
    };
    const policy = docAny.permissionsPolicy ?? docAny.featurePolicy;
    if (policy && typeof policy.allowsFeature === 'function') {
      try {
        permissionsPolicyAllowsMic = policy.allowsFeature('microphone');
      } catch {
        permissionsPolicyAllowsMic = null;
      }
    }
  }

  let permissionState: PermissionState | 'unsupported' = 'unsupported';
  let permissionStatus: AppPermissionState = 'unsupported';

  try {
    const snapshot = await getAllPermissionStatuses();
    permissionStatus = snapshot.microphone;
    if (snapshot.microphone === 'granted') {
      permissionState = 'granted';
    } else if (
      snapshot.microphone === 'permanently_denied' ||
      (!snapshot.isNativeAndroid && snapshot.microphone === 'denied')
    ) {
      permissionState = 'denied';
    } else if (snapshot.microphone === 'denied' || snapshot.microphone === 'prompt') {
      permissionState = 'prompt';
    }
  } catch {
    const nativeBridge = getAlNoorNativeBridge();
    if (nativeBridge?.hasRecordAudioPermission) {
      permissionState = nativeBridge.hasRecordAudioPermission() ? 'granted' : 'prompt';
      permissionStatus = permissionState === 'granted' ? 'granted' : 'denied';
    }
  }

  return {
    isSecureContext,
    isInIframe: isNativeOrFileShell() ? false : isInIframe,
    hasMediaDevices,
    hasMediaRecorder,
    permissionsPolicyAllowsMic,
    permissionState,
    permissionStatus,
  };
}

async function ensureNativeRecordAudioPermission(): Promise<void> {
  if (!isNativeOrFileShell()) return;
  const nativeBridge = getAlNoorNativeBridge();
  if (!nativeBridge?.isAndroidNative?.()) {
    return;
  }
  if (nativeBridge.hasRecordAudioPermission?.()) {
    return;
  }

  const nextStatus = await requestAppPermission('microphone');
  if (nextStatus !== 'granted') {
    throw new DOMException(
      nextStatus === 'permanently_denied'
        ? 'Android microphone permission permanently denied'
        : 'Android microphone permission denied',
      'NotAllowedError'
    );
  }
}

export async function acquireMicrophoneStream(): Promise<MediaStream> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    typeof navigator.mediaDevices.getUserMedia !== 'function'
  ) {
    throw new Error('Microphone capture API (getUserMedia) is not supported on this device.');
  }

  await ensureNativeRecordAudioPermission();

  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
  } catch (err) {
    const errName = err instanceof DOMException ? err.name : err instanceof Error ? err.name : '';
    if (
      errName === 'OverconstrainedError' ||
      errName === 'ConstraintNotSatisfiedError' ||
      errName === 'NotSupportedError'
    ) {
      return navigator.mediaDevices.getUserMedia({ audio: true });
    }
    throw err;
  }
}

export function classifyMicrophoneError(
  err: unknown,
  diag: MicEnvironmentDiagnostics
): { reason: MicFailureReason; detail: string } {
  const errName = err instanceof DOMException ? err.name : err instanceof Error ? err.name : '';
  const errMsg = err instanceof Error ? err.message : String(err ?? '');

  if (!diag.isSecureContext) {
    return { reason: 'insecure_context', detail: errMsg || 'Non-HTTPS context' };
  }
  if (!diag.hasMediaDevices || !diag.hasMediaRecorder) {
    return { reason: 'unsupported_browser', detail: errMsg || 'MediaDevices unsupported' };
  }
  if (
    !isNativeOrFileShell() &&
    diag.isInIframe &&
    (diag.permissionsPolicyAllowsMic === false ||
      /permissions policy|feature policy|not allowed in this document/i.test(errMsg) ||
      ((errName === 'NotAllowedError' || errName === 'SecurityError') &&
        diag.permissionState !== 'denied'))
  ) {
    return {
      reason: 'iframe_policy_blocked',
      detail: errMsg || 'Embedded preview frame blocked microphone permission',
    };
  }
  if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
    return { reason: 'permission_denied', detail: errMsg || 'Permission denied' };
  }
  if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
    return { reason: 'no_device', detail: errMsg || 'No microphone input found' };
  }
  if (errName === 'NotReadableError' || errName === 'TrackStartError') {
    return { reason: 'device_in_use', detail: errMsg || 'Microphone busy or unreadable' };
  }
  return { reason: 'unknown', detail: errMsg || errName || 'Microphone error' };
}

export function openNativeAppPermissionSettings(): boolean {
  const bridge = getAlNoorNativeBridge();
  if (bridge?.openAppSettings) {
    bridge.openAppSettings();
    return true;
  }
  return false;
}

export function formatMicrophoneErrorMessage(
  reason: MicFailureReason,
  detail: string,
  lang: 'en' | 'ur' | 'roman' | 'ar'
): string {
  const native = isNativeOrFileShell();
  if (reason === 'iframe_policy_blocked') {
    if (lang === 'ur') {
      return 'پیش نظارہ فریم (iframe) مائیکروفون کو بلاک کر رہا ہے — آپ کا مائیک خراب نہیں ہے۔ الگ براؤزر ٹیب میں کھول کر ریکارڈ کریں یا آڈیو فائل اپلوڈ کریں۔';
    }
    if (lang === 'ar') {
      return 'إطار المعاينة يمنع الميكروفون. افتح التطبيق في تبويب مستقل أو ارفع ملفاً صوتياً.';
    }
    return 'This embedded preview iframe restricts microphone capture. Open Al-Noor in a standalone tab below or upload an audio recording.';
  }
  if (reason === 'permission_denied') {
    if (native) {
      if (lang === 'ur') {
        return 'مائیکروفون کی اجازت بند ہے۔ نیچے "App Settings کھولیں" دبائیں (یا Android Settings > Apps > Al Noor > Permissions > Microphone کھول کر Allow کریں) اور پھر دوبارہ کوشش کریں۔';
      }
      if (lang === 'ar') {
        return 'تم رفض إذن الميكروفون. افتح إعدادات التطبيق (App Settings) واسمح بالوصول للميكروفون ثم أعد المحاولة.';
      }
      if (lang === 'roman') {
        return 'Microphone ki ijazat band hai. Neeche Open App Settings dabayein (Settings > Apps > Al Noor > Permissions > Microphone), Allow karein aur Retry dabayein.';
      }
      return 'Microphone permission is blocked or denied. Tap Open App Settings below (Android Settings > Apps > Al Noor > Permissions > Microphone), set Microphone to Allow, then tap Retry.';
    }
    if (lang === 'ur') {
      return 'مائیکروفون کی اجازت مسترد ہے۔ براؤزر کے ایڈریس بار میں لاک/سیٹنگ آئیکن پر کلک کر کے Microphone کو Allow کریں اور دوبارہ کوشش کریں۔';
    }
    if (lang === 'ar') {
      return 'تم رفض إذن الميكروفون. اسمح بالوصول من إعدادات المتصفح ثم أعد المحاولة.';
    }
    return 'Microphone permission is blocked or denied. Click the lock/settings icon in your browser address bar, set Microphone to Allow, then click Retry.';
  }
  if (reason === 'no_device') {
    if (lang === 'ur') {
      return 'کوئی مائیکروفون ڈیوائس نہیں ملی۔ براہ کرم مائیکروفون منسلک کریں اور دوبارہ کوشش کریں۔';
    }
    if (lang === 'ar') return 'لم يتم العثور على ميكروفون.';
    return 'No microphone input device was detected. Please connect a microphone and try again.';
  }
  if (reason === 'device_in_use') {
    if (lang === 'ur') {
      return 'مائیکروفون کسی اور ایپ میں مصروف ہے۔ براہ کرم اسے بند کر کے دوبارہ کوشش کریں۔';
    }
    if (lang === 'ar') return 'الميكروفون قيد الاستخدام من تطبيق آخر.';
    return 'Microphone is busy or locked by another application. Close other audio apps and try again.';
  }
  if (reason === 'insecure_context') {
    return lang === 'ur'
      ? 'مائیکروفون کے لیے محفوظ HTTPS کنکشن ضروری ہے۔'
      : 'Microphone access requires HTTPS or localhost.';
  }
  if (reason === 'unsupported_browser') {
    return lang === 'ur'
      ? 'اس ڈیوائس پر مائیکروفون ریکارڈنگ دستیاب نہیں ہے؛ آڈیو فائل اپلوڈ کریں۔'
      : 'Audio recording is unavailable here. You can still upload an audio file.';
  }
  return lang === 'ur'
    ? `مائیکروفون شروع نہ ہو سکا: ${detail}`
    : `Unable to activate microphone: ${detail}`;
}

export function selectSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg',
    'audio/3gpp',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore Android WebView exceptions on unsupported probes
    }
  }
  return '';
}

export function createSafeMediaRecorder(stream: MediaStream, preferredMime?: string): MediaRecorder {
  if (preferredMime) {
    try {
      return new MediaRecorder(stream, { mimeType: preferredMime });
    } catch {
      // Fallback when Android WebView rejects options despite isTypeSupported
    }
  }
  return new MediaRecorder(stream);
}

export function startSafeMediaRecorder(rec: MediaRecorder, timesliceMs = 250): void {
  const mime = (rec.mimeType || '').toLowerCase();
  if (mime.includes('mp4')) {
    rec.start();
    return;
  }
  try {
    rec.start(timesliceMs);
  } catch {
    rec.start();
  }
}

export function getExtensionForMime(mimeType: string, fallbackName?: string): string {
  const base = (mimeType || '').split(';')[0].trim().toLowerCase();
  if (base === 'audio/webm' || base === 'video/webm') return 'webm';
  if (base === 'audio/mp4' || base === 'video/mp4' || base === 'audio/x-m4a' || base === 'audio/m4a') {
    return 'm4a';
  }
  if (base === 'audio/mpeg' || base === 'audio/mp3') return 'mp3';
  if (base === 'audio/opus') return 'opus';
  if (base === 'audio/ogg') return 'ogg';
  if (base === 'audio/wav' || base === 'audio/x-wav' || base === 'audio/wave') return 'wav';
  if (base === 'audio/aac' || base === 'audio/x-aac') return 'aac';
  if (base === 'audio/flac' || base === 'audio/x-flac') return 'flac';
  if (base === 'audio/3gpp' || base === 'audio/3gp') return '3gp';
  if (base === 'audio/amr') return 'amr';
  if (fallbackName && fallbackName.includes('.')) {
    return fallbackName.split('.').pop()?.toLowerCase() || 'webm';
  }
  return 'webm';
}

const SUPPORTED_UPLOAD_EXTENSIONS = new Set([
  'mp3',
  'wav',
  'webm',
  'ogg',
  'opus',
  'm4a',
  'mp4',
  'aac',
  'flac',
  '3gp',
  'amr',
]);

const SUPPORTED_UPLOAD_MIMES = new Set([
  'audio/webm',
  'video/webm',
  'audio/mp4',
  'video/mp4',
  'audio/mpeg',
  'audio/mp3',
  'audio/ogg',
  'audio/opus',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
  'audio/x-m4a',
  'audio/m4a',
  'audio/mp4a-latm',
  'audio/aac',
  'audio/x-aac',
  'audio/flac',
  'audio/x-flac',
  'audio/3gpp',
  'audio/3gp',
  'audio/amr',
]);

export const MAX_AUDIO_FILE_BYTES = 10 * 1024 * 1024;
export const MIN_AUDIO_FILE_BYTES = 512;

export function validateAudioFile(
  file: File,
  lang: 'en' | 'ur' | 'roman' | 'ar'
): { valid: boolean; normalizedMime: string; error?: string } {
  const ext = file.name.includes('.') ? file.name.split('.').pop()?.toLowerCase() || '' : '';
  const rawMime = (file.type || '').split(';')[0].trim().toLowerCase();

  const mimeOk = rawMime ? SUPPORTED_UPLOAD_MIMES.has(rawMime) : false;
  const extOk = ext ? SUPPORTED_UPLOAD_EXTENSIONS.has(ext) : false;

  if (!mimeOk && !extOk) {
    return {
      valid: false,
      normalizedMime: rawMime || 'application/octet-stream',
      error:
        lang === 'ur'
          ? `یہ فائل فارمیٹ (${ext || rawMime || 'نامعلوم'}) سپورٹ نہیں ہے۔ براہ کرم MP3، WAV، M4A، OGG، AAC، FLAC، 3GP یا WEBM آڈیو منتخب کریں۔`
          : `Unsupported audio format (${ext || rawMime || 'unknown'}). Please upload MP3, WAV, M4A, OGG, AAC, FLAC, 3GP, or WEBM audio.`,
    };
  }

  if (file.size < MIN_AUDIO_FILE_BYTES) {
    return {
      valid: false,
      normalizedMime: rawMime,
      error:
        lang === 'ur'
          ? 'منتخب آڈیو فائل خالی یا بہت چھوٹی ہے۔ براہ کرم درست تلاوت کی آڈیو منتخب کریں۔'
          : 'Selected audio file is empty or corrupted. Please choose a valid recitation recording.',
    };
  }

  if (file.size > MAX_AUDIO_FILE_BYTES) {
    return {
      valid: false,
      normalizedMime: rawMime,
      error:
        lang === 'ur'
          ? 'آڈیو فائل 10 MB سے بڑی ہے۔ براہ کرم مختصر یا کمپریسڈ آڈیو منتخب کریں۔'
          : 'Selected audio file exceeds the 10 MB limit. Please select a shorter recording.',
    };
  }

  const extToMime: Record<string, string> = {
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    webm: 'audio/webm',
    ogg: 'audio/ogg',
    opus: 'audio/opus',
    m4a: 'audio/mp4',
    mp4: 'audio/mp4',
    aac: 'audio/aac',
    flac: 'audio/flac',
    '3gp': 'audio/3gpp',
    amr: 'audio/amr',
  };

  let normalizedMime = rawMime;
  if (normalizedMime === 'audio/x-wav' || normalizedMime === 'audio/wave') {
    normalizedMime = 'audio/wav';
  } else if (
    normalizedMime === 'audio/x-m4a' ||
    normalizedMime === 'audio/m4a' ||
    normalizedMime === 'video/mp4' ||
    normalizedMime === 'audio/mp4a-latm'
  ) {
    normalizedMime = 'audio/mp4';
  } else if (normalizedMime === 'video/webm') {
    normalizedMime = 'audio/webm';
  } else if (normalizedMime === 'audio/x-aac') {
    normalizedMime = 'audio/aac';
  } else if (normalizedMime === 'audio/3gp') {
    normalizedMime = 'audio/3gpp';
  } else if (normalizedMime === 'audio/x-flac') {
    normalizedMime = 'audio/flac';
  } else if (!normalizedMime || !SUPPORTED_UPLOAD_MIMES.has(normalizedMime)) {
    normalizedMime = extToMime[ext] || 'audio/mpeg';
  }

  return { valid: true, normalizedMime };
}

function encodeMonoWav16Bit(samples: Float32Array, sampleRate: number): Blob {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function resampleLinear(samples: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate) return samples;
  const ratio = fromRate / toRate;
  const outLen = Math.max(1, Math.floor(samples.length / ratio));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i += 1) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const a = samples[idx] ?? 0;
    const b = samples[Math.min(samples.length - 1, idx + 1)] ?? a;
    out[i] = a + (b - a) * frac;
  }
  return out;
}

function probeHtmlAudioDuration(blob: Blob): Promise<number> {
  return new Promise((resolve) => {
    if (typeof Audio === 'undefined') {
      resolve(0);
      return;
    }
    const url = URL.createObjectURL(blob);
    const el = new Audio();
    let settled = false;
    const finish = (sec: number) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(url);
      resolve(Number.isFinite(sec) && sec > 0 ? Number(sec.toFixed(2)) : 0);
    };
    const timer = window.setTimeout(() => finish(0), 2500);
    el.preload = 'metadata';
    el.onloadedmetadata = () => {
      window.clearTimeout(timer);
      finish(el.duration);
    };
    el.onerror = () => {
      window.clearTimeout(timer);
      finish(0);
    };
    el.src = url;
  });
}

/**
 * Decodes, trims, normalizes, and extracts both 24kHz WAV (for faithful archive/playback)
 * and 16kHz mono Float32Array PCM (for fast, clean server Tajweed analysis).
 */
export async function preprocessRecordedAudio(
  rawBlob: Blob,
  fallbackDurationSec = 0
): Promise<{
  blob: Blob;
  pcm16k?: Float32Array;
  metrics: AudioMetrics;
  decodedSuccessfully: boolean;
}> {
  const fallbackMetrics: AudioMetrics = {
    durationSec: fallbackDurationSec,
    peakAmplitude: 0.1,
    rmsLevel: 0.05,
    noiseFloorRms: 0.005,
    estimatedSnrDb: 20,
    speechRatio: 0.7,
    activeSegmentCount: 1,
    sampleRateHz: 24000,
    clipped: false,
    preprocessedToWav: false,
    decodedSuccessfully: false,
  };

  if (typeof window === 'undefined') {
    return { blob: rawBlob, metrics: fallbackMetrics, decodedSuccessfully: false };
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    const probed = await probeHtmlAudioDuration(rawBlob);
    return {
      blob: rawBlob,
      metrics: {
        ...fallbackMetrics,
        durationSec: probed || fallbackDurationSec,
        decodedSuccessfully: probed > 0,
      },
      decodedSuccessfully: probed > 0,
    };
  }

  let ctx: AudioContext | null = null;
  try {
    ctx = new AudioCtx();
    const arrayBuf = await rawBlob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const targetRate = 24000;
    const targetLength = Math.max(1, Math.ceil(decoded.duration * targetRate));

    let monoSamples: Float32Array;
    if (typeof OfflineAudioContext !== 'undefined') {
      const offline = new OfflineAudioContext(1, targetLength, targetRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.connect(offline.destination);
      src.start(0);
      const rendered = await offline.startRendering();
      monoSamples = rendered.getChannelData(0);
    } else {
      monoSamples = decoded.getChannelData(0);
    }

    const usedRate = typeof OfflineAudioContext !== 'undefined' ? targetRate : decoded.sampleRate;

    const winSize = Math.max(160, Math.floor(usedRate * 0.02));
    const frameRms: number[] = [];
    let globalPeak = 0;
    let totalSq = 0;

    for (let i = 0; i < monoSamples.length; i += winSize) {
      const end = Math.min(monoSamples.length, i + winSize);
      let sq = 0;
      for (let j = i; j < end; j += 1) {
        const s = monoSamples[j];
        const abs = Math.abs(s);
        if (abs > globalPeak) globalPeak = abs;
        sq += s * s;
        totalSq += s * s;
      }
      frameRms.push(Math.sqrt(sq / Math.max(1, end - i)));
    }

    const sortedRms = [...frameRms].sort((a, b) => a - b);
    const noiseFloorRms = sortedRms[Math.floor(sortedRms.length * 0.1)] ?? 0.001;
    const globalRms = Math.sqrt(totalSq / Math.max(1, monoSamples.length));
    const estimatedSnrDb =
      noiseFloorRms > 1e-6
        ? Math.max(0, Math.round(20 * Math.log10(Math.max(globalRms, 1e-6) / noiseFloorRms)))
        : 30;
    const clipped = globalPeak >= 0.985;

    const activeThresh = Math.max(0.009, noiseFloorRms * 2.3);
    let activeFrames = 0;
    let activeSegmentCount = 0;
    let inSpeech = false;
    for (const r of frameRms) {
      const active = r >= activeThresh;
      if (active) activeFrames += 1;
      if (active && !inSpeech) {
        activeSegmentCount += 1;
        inSpeech = true;
      } else if (!active && inSpeech) {
        inSpeech = false;
      }
    }
    const speechRatio = Number((activeFrames / Math.max(1, frameRms.length)).toFixed(2));

    let firstActiveFrame = 0;
    while (firstActiveFrame < frameRms.length && frameRms[firstActiveFrame] < activeThresh) {
      firstActiveFrame += 1;
    }
    let lastActiveFrame = frameRms.length - 1;
    while (lastActiveFrame > firstActiveFrame && frameRms[lastActiveFrame] < activeThresh) {
      lastActiveFrame -= 1;
    }

    const padFrames = Math.ceil(0.18 / 0.02);
    const startFrame =
      firstActiveFrame < frameRms.length ? Math.max(0, firstActiveFrame - padFrames) : 0;
    const endFrame =
      firstActiveFrame < frameRms.length
        ? Math.min(frameRms.length - 1, lastActiveFrame + padFrames)
        : frameRms.length - 1;

    const startSample = startFrame * winSize;
    const endSample = Math.min(monoSamples.length, (endFrame + 1) * winSize);
    const trimmed =
      endSample - startSample >= usedRate * 0.4
        ? monoSamples.slice(startSample, endSample)
        : monoSamples;

    let trimmedPeak = 0;
    for (let i = 0; i < trimmed.length; i += 1) {
      const a = Math.abs(trimmed[i]);
      if (a > trimmedPeak) trimmedPeak = a;
    }
    const outputSamples = new Float32Array(trimmed.length);
    const gain = trimmedPeak > 0.015 && trimmedPeak < 0.55 ? Math.min(5.0, 0.82 / trimmedPeak) : 1;
    for (let i = 0; i < trimmed.length; i += 1) {
      outputSamples[i] = Math.max(-0.99, Math.min(0.99, trimmed[i] * gain));
    }

    const wavBlob = encodeMonoWav16Bit(outputSamples, usedRate);
    const analysisBlob = wavBlob.size <= 9.2 * 1024 * 1024 ? wavBlob : rawBlob;
    const pcm16k = resampleLinear(outputSamples, usedRate, 16000);

    return {
      blob: analysisBlob,
      pcm16k,
      decodedSuccessfully: true,
      metrics: {
        durationSec: Number(decoded.duration.toFixed(2)),
        peakAmplitude: Number(globalPeak.toFixed(4)),
        rmsLevel: Number(globalRms.toFixed(4)),
        noiseFloorRms: Number(noiseFloorRms.toFixed(4)),
        estimatedSnrDb,
        speechRatio,
        activeSegmentCount,
        sampleRateHz: usedRate,
        clipped,
        preprocessedToWav: analysisBlob === wavBlob,
        decodedSuccessfully: true,
      },
    };
  } catch {
    const probed = await probeHtmlAudioDuration(rawBlob);
    return {
      blob: rawBlob,
      decodedSuccessfully: probed > 0,
      metrics: {
        ...fallbackMetrics,
        durationSec: probed || fallbackDurationSec,
        decodedSuccessfully: probed > 0,
      },
    };
  } finally {
    await ctx?.close().catch(() => void 0);
  }
}

export async function extractPcm16kFromBlob(blob: Blob): Promise<Float32Array | null> {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  let ctx: AudioContext | null = null;
  try {
    ctx = new AudioCtx();
    const buf = await blob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(buf.slice(0));
    const targetRate = 16000;
    const len = Math.max(1, Math.ceil(decoded.duration * targetRate));
    if (typeof OfflineAudioContext !== 'undefined') {
      const offline = new OfflineAudioContext(1, len, targetRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.connect(offline.destination);
      src.start(0);
      const rendered = await offline.startRendering();
      return rendered.getChannelData(0);
    }
    return resampleLinear(decoded.getChannelData(0), decoded.sampleRate, targetRate);
  } catch {
    return null;
  } finally {
    await ctx?.close().catch(() => void 0);
  }
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Unable to encode audio recording.'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
    reader.readAsDataURL(blob);
  });
}

function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x2000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

const ON_DEVICE_QURAN_MODEL_ID = 'omartariq612/tarteel-ai-whisper-tiny-ar-quran-onnx';
let onDeviceModelWarmed = false;
let asrWorkerInstance: Worker | null = null;

export function isOnDeviceModelWarmed(): boolean {
  return onDeviceModelWarmed;
}

const MAX_PCM_16K_SAMPLES = 16000 * 30;

function getOnlineRequiredMessage(lang: 'en' | 'ur' | 'roman' | 'ar'): string {
  if (lang === 'ur') {
    return 'AI تجوید چیکر کو درست تجزیے کے لیے انٹرنیٹ کنکشن درکار ہے۔ براہ کرم اپنا انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔';
  }
  if (lang === 'ar') {
    return 'يتطلب فحص التجويد بالذكاء الاصطناعي اتصالاً بالإنترنت. يرجى التحقق من الشبكة والمحاولة مرة أخرى.';
  }
  if (lang === 'roman') {
    return 'AI Tajweed Checker ke liye internet connection zaroori hai. Please online ho kar dobara try karein.';
  }
  return 'AI Tajweed Checker requires an active internet connection for analysis. Connect to the internet and try again.';
}

async function isOnDeviceModelCached(): Promise<boolean> {
  if (onDeviceModelWarmed) return true;
  if (typeof caches === 'undefined') return false;
  try {
    const cacheNames = await caches.keys();
    for (const name of cacheNames) {
      const cache = await caches.open(name);
      const reqs = await cache.keys();
      if (reqs.some((r) => r.url.includes('tarteel-ai-whisper-tiny-ar-quran-onnx'))) {
        return true;
      }
    }
  } catch {
    // Ignore restricted Cache Storage access
  }
  return false;
}

function getOrCreateAsrWorker(): Worker {
  if (!asrWorkerInstance) {
    asrWorkerInstance = new Worker(
      new URL('../workers/tajweedAsrWorker.ts', import.meta.url),
      { type: 'module' }
    );
  }
  return asrWorkerInstance;
}

async function runOnDeviceWhisperWorker(
  pcm16k: Float32Array,
  signal?: AbortSignal,
  onProgress?: TajweedProgressCallback
): Promise<{ text: string }> {
  if (typeof Worker === 'undefined') {
    const { env, pipeline } = await import('@huggingface/transformers');
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    if (env.backends?.onnx?.wasm) {
      env.backends.onnx.wasm.proxy = false;
      env.backends.onnx.wasm.numThreads = 1;
    }
    onProgress?.('loading_model', 25);
    const asr = await pipeline('automatic-speech-recognition', ON_DEVICE_QURAN_MODEL_ID, {
      dtype: 'q4',
      device: 'wasm',
    });
    onDeviceModelWarmed = true;
    onProgress?.('transcribing', undefined);
    const out = (await asr(pcm16k, {
      language: 'ar',
      task: 'transcribe',
      return_timestamps: true,
      chunk_length_s: 28,
      stride_length_s: 4,
    })) as { text?: string };
    return { text: typeof out?.text === 'string' ? out.text.trim() : '' };
  }

  return new Promise<{ text: string }>((resolve, reject) => {
    let worker: Worker;
    try {
      worker = getOrCreateAsrWorker();
    } catch (err) {
      reject(err);
      return;
    }

    const requestId = `tj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    let settled = false;

    const cleanup = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
      signal?.removeEventListener('abort', onAbort);
    };

    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new DOMException('Analysis aborted', 'AbortError'));
    };

    const onError = (err: ErrorEvent) => {
      if (settled) return;
      settled = true;
      cleanup();
      asrWorkerInstance?.terminate();
      asrWorkerInstance = null;
      reject(new Error(err.message || 'On-device Quran model worker error.'));
    };

    const onMessage = (
      ev: MessageEvent<{
        type?: string;
        requestId?: string;
        stage?: TajweedProgressStage;
        percent?: number;
        detail?: string;
        text?: string;
        message?: string;
      }>
    ) => {
      const data = ev.data;
      if (!data || data.requestId !== requestId) return;

      if (data.type === 'progress' && data.stage) {
        onProgress?.(data.stage, data.percent, data.detail);
      } else if (data.type === 'result') {
        settled = true;
        onDeviceModelWarmed = true;
        cleanup();
        resolve({ text: typeof data.text === 'string' ? data.text.trim() : '' });
      } else if (data.type === 'error') {
        settled = true;
        cleanup();
        reject(new Error(data.message || 'On-device Whisper transcription failed.'));
      }
    };

    if (signal?.aborted) {
      onAbort();
      return;
    }

    signal?.addEventListener('abort', onAbort);
    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);

    // Clone buffer so main-thread caller keeps its samples intact
    const workerPcm = new Float32Array(pcm16k);
    worker.postMessage({ type: 'transcribe', requestId, pcm16k: workerPcm }, [workerPcm.buffer]);
  });
}

async function analyzeWithOnDeviceModel(params: {
  audioBlob: Blob;
  samples16k: Float32Array | null;
  verseAr: string;
  wordTokens: string[];
  lang: 'en' | 'ur' | 'roman' | 'ar';
  signal?: AbortSignal;
  onProgress?: TajweedProgressCallback;
}): Promise<TajweedAnalysisResult> {
  const { samples16k, verseAr, wordTokens, lang, signal, onProgress } = params;

  if (!samples16k || samples16k.length < 1600) {
    throw new Error(
      lang === 'ur'
        ? 'آڈیو فائل ڈیکوڈ نہیں ہو سکی یا بہت مختصر ہے۔ براہ کرم WAV، MP3 یا M4A میں دوبارہ ریکارڈ کریں۔'
        : 'Unable to decode audio waveform on this device. Please record clearly again or pick a valid audio clip.'
    );
  }

  const cached = await isOnDeviceModelCached();
  if (!cached && typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(getOnlineRequiredMessage(lang));
  }

  const inferenceSamples =
    samples16k.length > MAX_PCM_16K_SAMPLES
      ? samples16k.slice(0, MAX_PCM_16K_SAMPLES)
      : samples16k;

  const tStart = Date.now();
  let transcript = '';
  let asrAvailable = true;

  try {
    onProgress?.(cached ? 'transcribing' : 'loading_model', cached ? undefined : 10);
    const asrRes = await runOnDeviceWhisperWorker(inferenceSamples, signal, onProgress);
    transcript = asrRes.text;
  } catch (err) {
    if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      throw err;
    }
    if (!cached && typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new Error(getOnlineRequiredMessage(lang));
    }
    const detail = err instanceof Error ? err.message : String(err ?? '');
    if (!cached && /fetch|network|failed to load|import|404|timeout/i.test(detail)) {
      throw new Error(
        lang === 'ur'
          ? 'پہلی مرتبہ آن ڈیوائس قرآن ماڈل ڈاؤن لوڈ نہیں ہو سکا۔ براہ کرم انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔'
          : lang === 'roman'
            ? 'Pehli dafa on-device Quran model download nahi ho saka. Please internet check kar ke dobara try karein.'
            : 'Unable to download the built-in Quran speech model on first run. Please check your internet connection and retry.'
      );
    }
    asrAvailable = false;
  }

  onProgress?.('evaluating', undefined);
  const result = evaluateTajweedFromTranscriptAndPcm({
    verseAr,
    targetWords: wordTokens,
    samples16k: inferenceSamples,
    sampleRate: 16000,
    transcript,
    engineMode: asrAvailable ? 'on-device-onnx' : 'acoustic-dsp-fallback',
    modelName: ON_DEVICE_QURAN_MODEL_ID,
    inferenceDurationMs: Date.now() - tStart,
    lang,
    asrAvailable,
  });

  return result;
}

/**
 * Independent built-in Tajweed analyzer (zero Gemini API calls):
 * - Browser Preview / Web: calls same-origin /api/tajweed/analyze (server Whisper-tiny Quran ONNX + acoustic DSP).
 * - Installed Android APK (or file/Capacitor shell without a public custom API host):
 *   runs the exact same Whisper-tiny Quran ONNX model via WebView WASM Worker + acoustic DSP engine on-device.
 */
export async function analyzeTajweedRecording(params: {
  audioBlob: Blob;
  pcm16k?: Float32Array;
  mimeType?: string;
  verseAr: string;
  words?: string[];
  surahId: number;
  surahName: string;
  ayahNumber: number;
  lang: 'en' | 'ur' | 'roman' | 'ar';
  applicableRules?: VerseStudyRule[];
  audioMetrics?: AudioMetrics;
  signal?: AbortSignal;
  onProgress?: TajweedProgressCallback;
}): Promise<TajweedAnalysisResult> {
  if (params.signal?.aborted) {
    throw new DOMException('Analysis aborted', 'AbortError');
  }

  const runningNative = isNativeOrFileShell();
  const customRemoteApi = getConfiguredRemoteApiBaseUrl();

  if (!runningNative && typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(getOnlineRequiredMessage(params.lang));
  }

  params.onProgress?.('preparing', undefined);

  let samples16k = params.pcm16k ?? null;
  if (!samples16k) {
    samples16k = await extractPcm16kFromBlob(params.audioBlob);
  }

  if (params.signal?.aborted) {
    throw new DOMException('Analysis aborted', 'AbortError');
  }

  const wordTokens =
    params.words && params.words.length > 0 ? params.words : splitQuranWords(params.verseAr);

  // Packaged Android APK path: use explicit custom remote backend if set, else run on-device ONNX Worker directly
  if (runningNative && !customRemoteApi) {
    return analyzeWithOnDeviceModel({
      audioBlob: params.audioBlob,
      samples16k,
      verseAr: params.verseAr,
      wordTokens,
      lang: params.lang,
      signal: params.signal,
      onProgress: params.onProgress,
    });
  }

  params.onProgress?.('transcribing', undefined);

  const boundedPcm =
    samples16k && samples16k.length > MAX_PCM_16K_SAMPLES
      ? samples16k.slice(0, MAX_PCM_16K_SAMPLES)
      : samples16k;

  const hasPcm = Boolean(boundedPcm && boundedPcm.length >= 3200);
  const audioBase64 = hasPcm ? '' : await blobToBase64(params.audioBlob);
  const pcm16kBase64 =
    hasPcm && boundedPcm
      ? uint8ArrayToBase64(
          new Uint8Array(boundedPcm.buffer, boundedPcm.byteOffset, boundedPcm.byteLength)
        )
      : undefined;

  const timeoutController = new AbortController();
  const timer = globalThis.setTimeout(() => timeoutController.abort(), 45000);
  const onParentAbort = () => timeoutController.abort();
  params.signal?.addEventListener('abort', onParentAbort);

  try {
    const res = await fetch(apiUrl('/api/tajweed/analyze'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: timeoutController.signal,
      body: JSON.stringify({
        audioBase64,
        pcm16kBase64,
        mimeType: params.mimeType || params.audioBlob.type || 'audio/webm',
        verseAr: params.verseAr,
        words: wordTokens,
        lang: params.lang,
      }),
    });

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      throw new Error(`Unexpected non-JSON response (HTTP ${res.status}).`);
    }

    params.onProgress?.('evaluating', undefined);

    const payload = (await res.json().catch(() => ({}))) as Partial<TajweedAnalysisResult> & {
      error?: string;
    };
    if (!res.ok) {
      throw new Error(payload?.error || `Built-in Tajweed analysis failed (HTTP ${res.status}).`);
    }

    return payload as TajweedAnalysisResult;
  } catch (err) {
    if (params.signal?.aborted) {
      throw new DOMException('Analysis aborted', 'AbortError');
    }
    if (runningNative) {
      params.onProgress?.('fallback', undefined);
      return analyzeWithOnDeviceModel({
        audioBlob: params.audioBlob,
        samples16k,
        verseAr: params.verseAr,
        wordTokens,
        lang: params.lang,
        signal: params.signal,
        onProgress: params.onProgress,
      });
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(
        params.lang === 'ur'
          ? 'تجوید تجزیہ سرور سے وقت پر جواب نہیں ملا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔'
          : 'Tajweed analysis timed out. Please check your internet connection and retry.'
      );
    }
    throw err;
  } finally {
    globalThis.clearTimeout(timer);
    params.signal?.removeEventListener('abort', onParentAbort);
  }
}

/**
 * Fetches word-by-word Qari recitation audio clips from Quran.com API v4 (online only).
 * Falls back cleanly to [] on offline or request timeout without throwing.
 */
export async function fetchQariVerseWords(
  surahId: number,
  ayahNum: number
): Promise<QariVerseWord[]> {
  if (
    !surahId ||
    !ayahNum ||
    typeof fetch === 'undefined' ||
    (typeof navigator !== 'undefined' && navigator.onLine === false)
  ) {
    return [];
  }
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), 6000);
  try {
    const url = `https://api.quran.com/api/v4/verses/by_key/${surahId}:${ayahNum}?words=true&word_fields=text_uthmani,audio_url`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      verse?: {
        words?: Array<{
          position?: number;
          char_type_name?: string;
          text_uthmani?: string;
          text?: string;
          audio_url?: string | null;
        }>;
      };
    };
    const rawWords = json?.verse?.words ?? [];
    return rawWords
      .filter((w) => w.char_type_name !== 'end')
      .map((w, idx) => {
        const rawAudio = w.audio_url ? String(w.audio_url).trim() : '';
        const resolvedAudio = rawAudio
          ? rawAudio.startsWith('http')
            ? rawAudio
            : `https://audio.qurancdn.com/${rawAudio.replace(/^\/+/, '')}`
          : null;
        return {
          position: typeof w.position === 'number' ? w.position : idx + 1,
          text: w.text_uthmani || w.text || '',
          audioUrl: resolvedAudio,
        };
      })
      .filter((w) => Boolean(w.text));
  } catch {
    return [];
  } finally {
    globalThis.clearTimeout(timer);
  }
}

/**
 * Online-only practice evaluator for single letters / Noorani Kaida words / drills.
 * Uses the same independent server engine without ever synthesizing fake pass grades.
 */
export async function assessTajweedPracticeRecording(params: {
  audioBlob: Blob;
  targetText: string;
  targetLabel?: string;
  practiceKind?: string;
  lang: 'en' | 'ur' | 'roman' | 'ar';
  makhrajHint?: string;
  audioMetrics?: AudioMetrics;
}): Promise<PracticeAssessmentResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(getOnlineRequiredMessage(params.lang));
  }

  const processed =
    params.audioBlob.type === 'audio/wav'
      ? { blob: params.audioBlob, pcm16k: undefined, metrics: params.audioMetrics }
      : await preprocessRecordedAudio(params.audioBlob, params.audioMetrics?.durationSec || 0);

  const analysis = await analyzeTajweedRecording({
    audioBlob: processed.blob,
    pcm16k: processed.pcm16k,
    mimeType: processed.blob.type || params.audioBlob.type || 'audio/wav',
    verseAr: params.targetText,
    surahId: 0,
    surahName: params.targetLabel || 'Practice',
    ayahNumber: 1,
    lang: params.lang,
    audioMetrics: processed.metrics,
  });

  const firstWord = analysis.words[0];
  const uncertain =
    analysis.audioQuality === 'too_quiet' ||
    analysis.audioQuality === 'unclear' ||
    analysis.verseAlignment === 'unclear' ||
    analysis.unableToAssessCount > 0;

  let status: PracticeAssessmentResult['status'] = 'correct';
  if (uncertain) {
    status = 'unable_to_assess';
  } else if (analysis.incorrectCount > 0 || analysis.verseAlignment === 'mismatch') {
    status = 'needs_practice';
  } else if (analysis.needsImprovementCount > 0 || analysis.possibleMistakeCount > 0) {
    status = 'possible_issue';
  }

  const confidence =
    firstWord?.confidence ??
    (status === 'correct' ? 86 : status === 'unable_to_assess' ? 30 : 58);

  const heardDisplay =
    analysis.transcribedArabicHeard ||
    firstWord?.heardWord ||
    (params.lang === 'ur' ? 'واضح نہیں' : 'Unclear');

  return {
    status,
    confidence,
    audioQuality: analysis.audioQuality,
    needsTeacherReview: Boolean(analysis.needsTeacherReview || status === 'unable_to_assess'),
    observedSoundEn: `Recognized: ${heardDisplay}`,
    observedSoundUr: `سنی گئی آواز: ${heardDisplay}`,
    observedSoundAr: `المسموع: ${heardDisplay}`,
    feedbackEn: analysis.overallAssessment,
    feedbackUr: analysis.overallAssessmentUr,
    feedbackAr: analysis.overallAssessment,
    howToFixEn:
      firstWord?.correction ||
      params.makhrajHint ||
      analysis.recommendedPractice[0] ||
      'Listen to the reference sound and recite clearly.',
    howToFixUr:
      firstWord?.correctionUr ||
      analysis.recommendedPracticeUr[0] ||
      'حوالہ آواز سن کر واضح مخرج کے ساتھ دہرائیں۔',
    howToFixAr:
      firstWord?.correction ||
      analysis.recommendedPractice[0] ||
      'استمع للنطق الصحيح وكرر بوضوح من المخرج.',
  };
}

export function buildSelfAssessmentReport(params: {
  passages: SelfAssessmentPassage[];
  passageAnalyses: Record<string, { recordingId: string; analysis: TajweedAnalysisResult }>;
  lang: 'en' | 'ur' | 'roman' | 'ar';
  level: 'beginner' | 'intermediate' | 'advanced';
}): SelfAssessmentReport {
  const { passages, passageAnalyses, level } = params;
  const passageResults: PassageResultItem[] = [];
  const needsTeacherReviewPassages: string[] = [];

  let totalWords = 0;
  let correctCount = 0;
  let errorCount = 0;
  let uncertainCount = 0;
  let unassessableCount = 0;

  const catStats = new Map<string, { correct: number; mistake: number; uncertain: number }>();

  for (const passage of passages) {
    const entry = passageAnalyses[passage.id];
    if (!entry) continue;
    const { analysis, recordingId } = entry;
    passageResults.push({
      passageId: passage.id,
      surahId: passage.surahId,
      surahName: passage.surahName,
      surahNameUr: passage.surahNameUr,
      surahNameAr: passage.surahNameAr,
      ayahNum: passage.ayahNum,
      recordingId,
      analysis,
    });

    if (
      analysis.needsTeacherReview ||
      analysis.audioQuality === 'too_quiet' ||
      analysis.audioQuality === 'unclear' ||
      analysis.verseAlignment === 'mismatch'
    ) {
      needsTeacherReviewPassages.push(passage.id);
    }

    totalWords += analysis.words.length;
    correctCount += analysis.correctCount;
    errorCount += analysis.incorrectCount + analysis.needsImprovementCount;
    uncertainCount += analysis.possibleMistakeCount + analysis.unableToAssessCount;
    unassessableCount += analysis.unableToAssessCount;

    for (const w of analysis.words) {
      const cat = w.ruleCategory || passage.focusCategories[0] || 'Makharij al-Huruf';
      const prev = catStats.get(cat) ?? { correct: 0, mistake: 0, uncertain: 0 };
      if (w.status === 'correct') prev.correct += 1;
      else if (w.status === 'incorrect' || w.status === 'needs_improvement') prev.mistake += 1;
      else prev.uncertain += 1;
      catStats.set(cat, prev);
    }
  }

  const levelCategories = getAssessmentCategoriesForLevel(level);
  const categoryBreakdown: CategoryBreakdownItem[] = levelCategories.map((cat) => {
    const st = catStats.get(cat.id) ?? { correct: 0, mistake: 0, uncertain: 0 };
    const total = st.correct + st.mistake + st.uncertain;
    let status: CategoryBreakdownItem['status'] = 'not_tested';
    if (total > 0) {
      if (st.mistake > 0) status = 'needs_practice';
      else if (st.uncertain > st.correct) status = 'uncertain';
      else status = 'strong';
    }
    return {
      categoryId: cat.id,
      labelEn: cat.labelEn,
      labelUr: cat.labelUr,
      labelAr: cat.labelAr,
      status,
      correctHits: st.correct,
      mistakeHits: st.mistake,
      exerciseSuggestionEn: cat.exerciseSuggestionEn,
      exerciseSuggestionUr: cat.exerciseSuggestionUr,
      exerciseSuggestionAr: cat.exerciseSuggestionAr,
    };
  });

  const weakCategories = categoryBreakdown
    .filter((c) => c.status === 'needs_practice' || c.status === 'uncertain')
    .map((c) => c.categoryId);

  const recSet = new Set<string>();
  for (const cat of levelCategories) {
    if (weakCategories.includes(cat.id)) {
      for (const lid of cat.recommendedLessonIds) recSet.add(lid);
    }
  }
  const recommendedLessonIds = Array.from(recSet).slice(0, 8);

  const assessableTotal = correctCount + errorCount;
  const scorePendingReview =
    passageResults.length === 0 ||
    assessableTotal === 0 ||
    needsTeacherReviewPassages.length > passageResults.length / 2;
  const scorePercent =
    assessableTotal > 0 ? Math.round((correctCount / assessableTotal) * 100) : 0;

  const overallSummaryEn = scorePendingReview
    ? `Recited ${passageResults.length}/${passages.length} passages (${correctCount} verified words). Teacher verification is recommended where audio clarity or alignment was uncertain.`
    : `Score ${scorePercent}% across ${passageResults.length}/${passages.length} passages (${correctCount} correct words, ${errorCount} areas to refine).`;
  const overallSummaryUr = scorePendingReview
    ? `${passages.length} میں سے ${passageResults.length} آیات کا جائزہ مکمل ہوا (${correctCount} کلمات درست)۔ غیر واضح حصوں کے لیے استاد سے تصدیق کروائیں۔`
    : `${passages.length} میں سے ${passageResults.length} آیات میں اسکور ${scorePercent}% رہا (${correctCount} کلمات درست، ${errorCount} اصلاح طلب)۔`;
  const overallSummaryAr = scorePendingReview
    ? `تم تقييم ${passageResults.length}/${passages.length} مقاطع (${correctCount} كلمة صحيحة). يُنصح بمراجعة المعلم للمقاطع غير الواضحة.`
    : `النتيجة ${scorePercent}% في ${passageResults.length}/${passages.length} مقاطع (${correctCount} كلمة صحيحة، ${errorCount} ملاحظات).`;

  return {
    id: `sa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    level,
    createdAt: Date.now(),
    totalPassages: passages.length,
    passagesAttempted: passageResults.length,
    scorePendingReview,
    scorePercent,
    totalWords,
    correctWords: correctCount,
    correctCount,
    mistakeWords: errorCount,
    errorCount,
    uncertainWords: uncertainCount,
    uncertainCount,
    unassessableCount,
    overallSummaryEn,
    overallSummaryUr,
    overallSummaryAr,
    weakCategories,
    recommendedLessons: recommendedLessonIds,
    recommendedLessonIds,
    needsTeacherReviewPassages,
    categoryBreakdown,
    passageResults,
    passages: passageResults.map((p) => ({
      passageId: p.passageId,
      surahId: p.surahId,
      surahName: p.surahName,
      ayahNum: p.ayahNum,
      recordingId: p.recordingId,
      analysis: p.analysis,
    })),
  };
}
