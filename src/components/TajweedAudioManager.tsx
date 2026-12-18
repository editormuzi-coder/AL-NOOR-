import { useEffect, useRef, useState } from 'react';
import { saveOrShareBlobFile } from '@/src/lib/runtime';
import { getExtensionForMime, type AudioMetrics } from '@/src/lib/tajweedEngine';

export interface PlaySegmentRequest {
  startSec: number;
  endSec: number;
  nonce: number;
}

interface TajweedAudioManagerProps {
  lang: 'en' | 'ur' | 'roman';
  recordingUrl: string;
  originalBlob: Blob;
  audioSource: 'mic' | 'upload';
  uploadedFileName?: string;
  surahId: number;
  ayahLabel: string;
  durationSec: number;
  audioMetrics: AudioMetrics | null;
  isAnalyzing: boolean;
  hasAnalysis: boolean;
  isSaved?: boolean;
  isSaving?: boolean;
  playSegmentRequest?: PlaySegmentRequest | null;
  onSaveAttempt?: () => void;
  onAnalyze: () => void;
  onDeleteConfirm: () => void;
}

function formatAudioClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function TajweedAudioManager({
  lang,
  recordingUrl,
  originalBlob,
  audioSource,
  uploadedFileName,
  surahId,
  ayahLabel,
  durationSec,
  audioMetrics,
  isAnalyzing,
  hasAnalysis,
  isSaved = false,
  isSaving = false,
  playSegmentRequest,
  onSaveAttempt,
  onAnalyze,
  onDeleteConfirm,
}: TajweedAudioManagerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const segmentEndRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(durationSec);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    segmentEndRef.current = null;
    setIsPlaying(false);
    setCurrentTime(0);
    setTotalDuration(durationSec > 0 ? durationSec : audioMetrics?.durationSec || 0);
    setConfirmingDelete(false);
  }, [recordingUrl, durationSec, audioMetrics?.durationSec]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onLoadedMeta = () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        setTotalDuration(el.duration);
      }
    };
    const onTimeUpdate = () => {
      const now = el.currentTime || 0;
      setCurrentTime(now);
      if (Number.isFinite(el.duration) && el.duration > 0 && el.duration !== Infinity) {
        setTotalDuration(el.duration);
      }
      if (segmentEndRef.current !== null && now >= segmentEndRef.current) {
        segmentEndRef.current = null;
        el.pause();
      }
    };
    const onEnded = () => {
      segmentEndRef.current = null;
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);

    el.addEventListener('loadedmetadata', onLoadedMeta);
    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('ended', onEnded);
    el.addEventListener('pause', onPause);
    el.addEventListener('play', onPlay);

    return () => {
      el.removeEventListener('loadedmetadata', onLoadedMeta);
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('play', onPlay);
    };
  }, [recordingUrl]);

  useEffect(() => {
    if (!playSegmentRequest || !audioRef.current) return;
    const el = audioRef.current;
    const start = Math.max(0, playSegmentRequest.startSec - 0.08);
    const end = Math.max(start + 0.35, playSegmentRequest.endSec + 0.14);
    segmentEndRef.current = end;
    try {
      el.currentTime = start;
      setCurrentTime(start);
      void el.play().catch(() => {
        segmentEndRef.current = null;
        setIsPlaying(false);
      });
    } catch {
      segmentEndRef.current = null;
    }
  }, [playSegmentRequest]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    segmentEndRef.current = null;
    if (isPlaying) {
      el.pause();
    } else {
      try {
        await el.play();
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    const val = Number(e.target.value);
    if (!el || !Number.isFinite(val)) return;
    segmentEndRef.current = null;
    el.currentTime = val;
    setCurrentTime(val);
  };

  const handleDownloadOriginal = () => {
    const ext = getExtensionForMime(originalBlob.type, uploadedFileName);
    const safeAyahSlug = ayahLabel.replace(/[^0-9-]+/g, '') || '1';
    const fileName =
      audioSource === 'upload' && uploadedFileName
        ? uploadedFileName
        : `AlNoor-Tajweed-Surah${surahId}-Ayah${safeAyahSlug}.${ext}`;

    void saveOrShareBlobFile(originalBlob, fileName, fileName);
  };

  const handleConfirmDelete = () => {
    const el = audioRef.current;
    if (el) {
      segmentEndRef.current = null;
      el.pause();
      el.currentTime = 0;
    }
    setConfirmingDelete(false);
    onDeleteConfirm();
  };

  const extLabel = getExtensionForMime(originalBlob.type, uploadedFileName).toUpperCase();
  const displayTotal = totalDuration > 0 ? totalDuration : audioMetrics?.durationSec || 0;
  const isQuietWarning =
    audioMetrics && audioMetrics.decodedSuccessfully !== false && audioMetrics.peakAmplitude < 0.015;

  return (
    <div className="mt-4 overflow-hidden rounded-panel border border-primary/30 bg-gradient-to-br from-primary/12 via-card to-card p-4 shadow-soft">
      <audio ref={audioRef} src={recordingUrl} preload="metadata" className="hidden">
        <track kind="captions" />
      </audio>

      {/* Header row: source + format + duration */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
            <i className={audioSource === 'upload' ? 'ri-file-music-line' : 'ri-mic-2-line'} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-foreground">
              {audioSource === 'upload'
                ? uploadedFileName || (lang === 'ur' ? 'اپلوڈ شدہ تلاوت' : 'Uploaded Recitation')
                : lang === 'ur'
                  ? 'آپ کی ریکارڈ شدہ تلاوت'
                  : 'Your Recorded Recitation'}
            </p>
            <p className="text-[10px] text-muted-foreground" dir="ltr">
              {extLabel} · {formatFileSize(originalBlob.size)}
              {displayTotal > 0 ? ` · ${formatAudioClock(displayTotal)}` : ''}
              {audioMetrics && audioMetrics.estimatedSnrDb > 0
                ? ` · SNR ${audioMetrics.estimatedSnrDb}dB`
                : ''}
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold tabular-nums text-primary" dir="ltr">
          {formatAudioClock(currentTime)} / {formatAudioClock(displayTotal)}
        </span>
      </div>

      {/* Playback controls */}
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-primary/20 bg-card/85 px-3 py-2.5">
        <button
          type="button"
          onClick={togglePlay}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:brightness-110 active:scale-95"
          aria-label={
            isPlaying
              ? lang === 'ur'
                ? 'پلے بیک روکیں'
                : 'Pause recording'
              : lang === 'ur'
                ? 'ریکارڈنگ سنیں'
                : 'Play recording'
          }
        >
          <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-xl`} />
        </button>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <input
            type="range"
            min={0}
            max={Math.max(displayTotal, 0.1)}
            step={0.05}
            value={Math.min(currentTime, Math.max(displayTotal, 0.1))}
            onChange={handleSeek}
            aria-label={lang === 'ur' ? 'آڈیو ٹائم سلائیڈر' : 'Seek audio playback'}
            className="h-2 w-full cursor-pointer accent-primary"
          />
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>{isPlaying ? (lang === 'ur' ? 'چل رہا ہے' : 'Playing') : lang === 'ur' ? 'سننے کے لیے تیار' : 'Ready to play'}</span>
            {audioMetrics?.clipped && (
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                {lang === 'ur' ? 'آواز زیادہ تیز ہے' : 'Clipping detected'}
              </span>
            )}
          </div>
        </div>
      </div>

      {isQuietWarning && (
        <p className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-foreground">
          <i className="ri-volume-down-line mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            {lang === 'ur'
              ? 'آواز کافی مدہم سنائی دی ہے — آپ سن کر تصدیق کر سکتے ہیں یا مائیک کے قریب دوبارہ ریکارڈ کر سکتے ہیں۔'
              : 'Audio input level was quite low. You can listen above to verify clarity or re-record closer to your microphone.'}
          </span>
        </p>
      )}

      {/* Management & Analyze actions */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className="noor-btn-primary min-h-[44px] flex-1 !px-4 !py-2.5 !text-xs disabled:cursor-not-allowed disabled:opacity-75"
        >
          <i className={isAnalyzing ? 'ri-loader-4-line animate-spin text-base' : 'ri-sound-module-line text-base'} />
          {isAnalyzing
            ? lang === 'ur'
              ? 'تجوید کا تجزیہ جاری ہے…'
              : 'Analyzing Recitation Audio…'
            : hasAnalysis
              ? lang === 'ur'
                ? 'دوبارہ تجزیہ کریں'
                : 'Re-analyze Recitation'
              : lang === 'ur'
                ? 'تلاوت کا تجزیہ کریں'
                : 'Analyze Recitation'}
        </button>

        {onSaveAttempt && (
          <button
            type="button"
            onClick={onSaveAttempt}
            disabled={isAnalyzing || isSaving || isSaved}
            className="noor-btn-ghost min-h-[44px] !px-3.5 !py-2 !text-xs disabled:opacity-60"
            title={lang === 'ur' ? 'یہ کوشش محفوظ کریں' : 'Save recording & feedback locally'}
          >
            <i className={isSaved ? 'ri-bookmark-fill text-primary' : 'ri-bookmark-line text-primary'} />
            <span>
              {isSaved
                ? lang === 'ur'
                  ? 'محفوظ'
                  : 'Saved'
                : lang === 'ur'
                  ? 'محفوظ کریں'
                  : 'Save'}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={handleDownloadOriginal}
          disabled={isAnalyzing}
          className="noor-btn-ghost min-h-[44px] !px-3.5 !py-2 !text-xs disabled:opacity-50"
          title={lang === 'ur' ? 'اصل آڈیو ڈاؤن لوڈ کریں' : 'Download original audio recording'}
        >
          <i className="ri-download-2-line text-sm text-primary" />
          <span>{lang === 'ur' ? 'ڈاؤن لوڈ' : 'Download'}</span>
        </button>

        {!confirmingDelete && (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            disabled={isAnalyzing}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-btn border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400"
            title={lang === 'ur' ? 'ریکارڈنگ حذف کریں' : 'Delete recording'}
          >
            <i className="ri-delete-bin-line text-sm" />
            <span>{lang === 'ur' ? 'حذف' : 'Delete'}</span>
          </button>
        )}
      </div>

      {/* Confirmation prompt before permanent deletion */}
      {confirmingDelete && (
        <div
          role="alertdialog"
          aria-label={lang === 'ur' ? 'ریکارڈنگ حذف کرنے کی تصدیق' : 'Confirm recording deletion'}
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/45 bg-rose-500/10 p-3 text-xs"
        >
          <span className="font-semibold text-foreground">
            {lang === 'ur'
              ? 'کیا آپ واقعی یہ آڈیو ریکارڈنگ مستقل طور پر حذف کرنا چاہتے ہیں؟'
              : 'Permanently delete this recording and clear its analysis?'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="noor-btn-ghost min-h-[40px] !px-3 !py-1.5 !text-xs"
            >
              {lang === 'ur' ? 'منسوخ' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-btn bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700"
            >
              <i className="ri-delete-bin-line" />
              {lang === 'ur' ? 'ہاں، حذف کریں' : 'Confirm Delete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
