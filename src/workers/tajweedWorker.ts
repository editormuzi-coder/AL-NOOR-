import { pipeline, env } from '@huggingface/transformers';
import { evaluateTajweedFromTranscriptAndPcm } from '../lib/tajweedAcousticEngine';

export const BUILTIN_QURAN_ONNX_MODEL = 'omartariq612/tarteel-ai-whisper-tiny-ar-quran-onnx';

type AsrPipeline = (
  audio: Float32Array,
  options?: Record<string, unknown>
) => Promise<{ text?: string }>;

export interface WorkerAnalyzeRequest {
  type: 'analyze' | 'warmup';
  id: number;
  samples16k?: Float32Array;
  verseAr?: string;
  targetWords?: string[];
  lang?: 'en' | 'ur' | 'roman';
}

env.useBrowserCache = true;
env.allowLocalModels = false;

let pipelinePromise: Promise<AsrPipeline> | null = null;
let loadedPipeline: AsrPipeline | null = null;

async function pickComputeDevice(): Promise<'webgpu' | 'wasm'> {
  try {
    const nav = self.navigator as unknown as {
      gpu?: { requestAdapter: () => Promise<unknown | null> };
    };
    if (nav?.gpu) {
      const adapter = await nav.gpu.requestAdapter();
      if (adapter) return 'webgpu';
    }
  } catch {
    // WebGPU unavailable — fall back cleanly to WASM
  }
  return 'wasm';
}

async function getWorkerPipeline(onProgress?: (percent?: number, statusText?: string) => void): Promise<AsrPipeline> {
  if (loadedPipeline) return loadedPipeline;
  if (!pipelinePromise) {
    pipelinePromise = (async () => {
      const device = await pickComputeDevice();
      const progressTracker = new Map<string, { loaded: number; total: number }>();

      const instance = (await pipeline('automatic-speech-recognition', BUILTIN_QURAN_ONNX_MODEL, {
        dtype: 'q4',
        device,
        progress_callback: (info: {
          status?: string;
          file?: string;
          loaded?: number;
          total?: number;
          progress?: number;
        }) => {
          if (!onProgress) return;
          if (info.status === 'progress' && info.file) {
            progressTracker.set(info.file, {
              loaded: info.loaded ?? 0,
              total: info.total ?? 0,
            });
            let loadedSum = 0;
            let totalSum = 0;
            for (const item of progressTracker.values()) {
              loadedSum += item.loaded;
              totalSum += item.total;
            }
            const pct =
              totalSum > 0
                ? Math.min(99, Math.round((loadedSum / totalSum) * 100))
                : typeof info.progress === 'number'
                  ? Math.round(info.progress)
                  : undefined;
            onProgress(pct, info.file);
          } else if (info.status === 'ready') {
            onProgress(100, 'ready');
          }
        },
      })) as unknown as AsrPipeline;

      loadedPipeline = instance;
      return instance;
    })().catch((err) => {
      pipelinePromise = null;
      throw err;
    });
  }
  return pipelinePromise;
}

self.addEventListener('message', async (event: MessageEvent<WorkerAnalyzeRequest>) => {
  const msg = event.data;
  if (!msg) return;

  if (msg.type === 'warmup') {
    try {
      await getWorkerPipeline((percent, detail) => {
        self.postMessage({
          type: 'progress',
          id: msg.id,
          stage: 'loading_model',
          percent,
          detail,
        });
      });
      self.postMessage({ type: 'warmed', id: msg.id });
    } catch (err) {
      self.postMessage({
        type: 'error',
        id: msg.id,
        error: err instanceof Error ? err.message : 'Unable to initialize on-device model.',
      });
    }
    return;
  }

  if (msg.type === 'analyze') {
    const tStart = Date.now();
    try {
      const samples = msg.samples16k;
      const verseAr = msg.verseAr ?? '';
      const targetWords = msg.targetWords ?? [];
      const lang = msg.lang ?? 'en';

      if (!samples || samples.length === 0 || !verseAr) {
        self.postMessage({
          type: 'error',
          id: msg.id,
          error: 'Audio samples and target verse are required.',
        });
        return;
      }

      const inferenceSamples =
        samples.length > 16000 * 30 ? samples.slice(0, 16000 * 30) : samples;

      self.postMessage({
        type: 'progress',
        id: msg.id,
        stage: loadedPipeline ? 'transcribing' : 'loading_model',
        percent: loadedPipeline ? undefined : 5,
      });

      const asr = await getWorkerPipeline((percent, detail) => {
        self.postMessage({
          type: 'progress',
          id: msg.id,
          stage: 'loading_model',
          percent,
          detail,
        });
      });

      self.postMessage({
        type: 'progress',
        id: msg.id,
        stage: 'transcribing',
      });

      const out = await asr(inferenceSamples, {
        language: 'ar',
        task: 'transcribe',
        return_timestamps: true,
      });

      const transcript = typeof out?.text === 'string' ? out.text.trim() : '';

      self.postMessage({
        type: 'progress',
        id: msg.id,
        stage: 'evaluating',
      });

      const result = evaluateTajweedFromTranscriptAndPcm({
        verseAr,
        targetWords,
        samples16k: inferenceSamples,
        sampleRate: 16000,
        transcript,
        engineMode: 'on-device-onnx',
        modelName: BUILTIN_QURAN_ONNX_MODEL,
        inferenceDurationMs: Date.now() - tStart,
        lang,
        asrAvailable: true,
      });

      self.postMessage({
        type: 'result',
        id: msg.id,
        result,
      });
    } catch (err) {
      self.postMessage({
        type: 'error',
        id: msg.id,
        error: err instanceof Error ? err.message : 'On-device inference failed.',
      });
    }
  }
});
