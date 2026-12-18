import { execFile } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { promisify } from 'util';
import {
  evaluateTajweedFromTranscriptAndPcm,
  type TajweedAnalysisResult,
} from '../src/lib/tajweedAcousticEngine.ts';

const execFileAsync = promisify(execFile);

export const BUILTIN_QURAN_ASR_MODEL = 'omartariq612/tarteel-ai-whisper-tiny-ar-quran-onnx';

type AsrPipeline = (
  audio: Float32Array,
  options?: Record<string, unknown>
) => Promise<{ text?: string; chunks?: Array<{ timestamp?: [number | null, number | null]; text?: string }> }>;

let pipelinePromise: Promise<AsrPipeline> | null = null;
let loadedPipeline: AsrPipeline | null = null;

async function getTajweedAsrPipeline(): Promise<AsrPipeline> {
  if (loadedPipeline) return loadedPipeline;
  if (!pipelinePromise) {
    pipelinePromise = (async () => {
      const { pipeline, env } = await import('@huggingface/transformers');
      env.cacheDir = path.resolve(process.cwd(), '.cache', 'hf');
      const instance = (await pipeline(
        'automatic-speech-recognition',
        BUILTIN_QURAN_ASR_MODEL,
        { dtype: 'q4' }
      )) as unknown as AsrPipeline;
      loadedPipeline = instance;
      return instance;
    })().catch((err) => {
      pipelinePromise = null;
      throw err;
    });
  }
  return pipelinePromise;
}

export async function warmUpTajweedModel(): Promise<void> {
  try {
    await getTajweedAsrPipeline();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`[Al-Noor Tajweed] Deferred model warmup note: ${msg}`);
  }
}

export function isTajweedModelCachedOnDisk(): boolean {
  const modelDir = path.resolve(process.cwd(), '.cache', 'hf', 'omartariq612');
  return fs.existsSync(modelDir);
}

function tryParsePcm16Wav(buf: Buffer): { samples: Float32Array; sampleRate: number } | null {
  if (buf.length < 44) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    return null;
  }

  let audioFormat = 0;
  let channels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let offset = 12;

  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const dataStart = offset + 8;
    if (chunkId === 'fmt ' && chunkSize >= 16 && dataStart + 16 <= buf.length) {
      audioFormat = buf.readUInt16LE(dataStart);
      channels = buf.readUInt16LE(dataStart + 2);
      sampleRate = buf.readUInt32LE(dataStart + 4);
      bitsPerSample = buf.readUInt16LE(dataStart + 14);
    } else if (chunkId === 'data' && audioFormat === 1 && bitsPerSample === 16 && channels >= 1 && sampleRate >= 8000) {
      const totalSamplesPerCh = Math.floor(Math.min(chunkSize, buf.length - dataStart) / (2 * channels));
      if (totalSamplesPerCh <= 0) return null;
      const mono = new Float32Array(totalSamplesPerCh);
      for (let i = 0; i < totalSamplesPerCh; i += 1) {
        let sum = 0;
        for (let ch = 0; ch < channels; ch += 1) {
          sum += buf.readInt16LE(dataStart + (i * channels + ch) * 2) / 32768;
        }
        mono[i] = sum / channels;
      }
      return { samples: mono, sampleRate };
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }
  return null;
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

function extFromMime(mime: string): string {
  const b = mime.toLowerCase();
  if (b.includes('mp3') || b.includes('mpeg')) return 'mp3';
  if (b.includes('opus')) return 'opus';
  if (b.includes('ogg')) return 'ogg';
  if (b.includes('3gp')) return '3gp';
  if (b.includes('amr')) return 'amr';
  if (b.includes('mp4') || b.includes('m4a')) return 'm4a';
  if (b.includes('flac')) return 'flac';
  if (b.includes('aac')) return 'aac';
  if (b.includes('wav')) return 'wav';
  return 'webm';
}

async function decodeBufferTo16kMonoPcm(audioBytes: Buffer, mimeType: string): Promise<Float32Array> {
  // Fast zero-spawn path when client already sent clean PCM16 WAV
  const directWav = tryParsePcm16Wav(audioBytes);
  if (directWav && directWav.samples.length > 0) {
    return resampleLinear(directWav.samples, directWav.sampleRate, 16000);
  }

  const unique = `alnoor-tj-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const inPath = path.join(os.tmpdir(), `${unique}.${extFromMime(mimeType)}`);
  const outPath = path.join(os.tmpdir(), `${unique}.wav`);

  try {
    await fs.promises.writeFile(inPath, audioBytes);
    await execFileAsync(
      'ffmpeg',
      ['-y', '-i', inPath, '-vn', '-ar', '16000', '-ac', '1', '-sample_fmt', 's16', '-f', 'wav', outPath],
      { timeout: 15000 }
    );
    const wavBuf = await fs.promises.readFile(outPath);
    const parsed = tryParsePcm16Wav(wavBuf);
    if (!parsed || parsed.samples.length === 0) {
      throw new Error('Decoded audio contained no valid PCM frames.');
    }
    return parsed.samples;
  } finally {
    await fs.promises.unlink(inPath).catch(() => void 0);
    await fs.promises.unlink(outPath).catch(() => void 0);
  }
}

export async function analyzeTajweedOnServer(params: {
  audioBytes: Buffer;
  mimeType: string;
  verseAr: string;
  targetWords: string[];
  lang: 'en' | 'ur' | 'roman' | 'ar';
  prebuiltPcm16k?: Float32Array;
}): Promise<TajweedAnalysisResult> {
  const tStart = Date.now();
  let samples16k: Float32Array;

  if (params.prebuiltPcm16k && params.prebuiltPcm16k.length > 0) {
    samples16k = params.prebuiltPcm16k;
  } else {
    samples16k = await decodeBufferTo16kMonoPcm(params.audioBytes, params.mimeType);
  }

  // Cap at 30 seconds for Whisper tiny window while keeping acoustic metrics honest
  const inferenceSamples =
    samples16k.length > 16000 * 30 ? samples16k.slice(0, 16000 * 30) : samples16k;

  let transcript = '';
  let asrAvailable = true;

  try {
    const asr = await getTajweedAsrPipeline();
    const out = await asr(inferenceSamples, {
      language: 'ar',
      task: 'transcribe',
      return_timestamps: true,
    });
    transcript = typeof out?.text === 'string' ? out.text.trim() : '';
  } catch (err) {
    asrAvailable = false;
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`[Al-Noor Tajweed] Local ONNX ASR fallback note: ${msg}`);
  }

  return evaluateTajweedFromTranscriptAndPcm({
    verseAr: params.verseAr,
    targetWords: params.targetWords,
    samples16k: inferenceSamples,
    sampleRate: 16000,
    transcript,
    engineMode: asrAvailable ? 'local-server-onnx' : 'acoustic-dsp-fallback',
    modelName: BUILTIN_QURAN_ASR_MODEL,
    inferenceDurationMs: Date.now() - tStart,
    lang: params.lang,
    asrAvailable,
  });
}
