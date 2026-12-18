/// <reference lib="webworker" />

const MODEL_ID = 'omartariq612/tarteel-ai-whisper-tiny-ar-quran-onnx';

type WorkerAsrResult = {
  text?: string;
  chunks?: Array<{ timestamp?: [number | null, number | null]; text?: string }>;
};

type WorkerAsrPipeline = (
  audio: Float32Array,
  options?: Record<string, unknown>
) => Promise<WorkerAsrResult>;

interface WorkerRequest {
  type: 'warmup' | 'transcribe';
  requestId: string;
  pcm16k?: Float32Array;
}

let pipelinePromise: Promise<WorkerAsrPipeline> | null = null;
let loadedPipeline: WorkerAsrPipeline | null = null;

async function getPipeline(requestId: string): Promise<WorkerAsrPipeline> {
  if (loadedPipeline) return loadedPipeline;
  if (!pipelinePromise) {
    pipelinePromise = (async () => {
      const { env, pipeline } = await import('@huggingface/transformers');
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      if (env.backends?.onnx?.wasm) {
        env.backends.onnx.wasm.proxy = false;
        env.backends.onnx.wasm.numThreads = 1;
      }

      const fileTotals = new Map<string, number>();
      const fileLoaded = new Map<string, number>();
      let lastPct = -1;

      const instance = (await pipeline('automatic-speech-recognition', MODEL_ID, {
        dtype: 'q4',
        device: 'wasm',
        progress_callback: (info: {
          status?: string;
          file?: string;
          progress?: number;
          loaded?: number;
          total?: number;
        }) => {
          if (!info) return;
          const fileKey = info.file || 'model';
          if (typeof info.total === 'number' && info.total > 0) {
            fileTotals.set(fileKey, info.total);
          }
          if (typeof info.loaded === 'number' && info.loaded >= 0) {
            fileLoaded.set(fileKey, info.loaded);
          }

          let pct: number | undefined;
          let totalBytes = 0;
          let loadedBytes = 0;
          for (const v of fileTotals.values()) totalBytes += v;
          for (const v of fileLoaded.values()) loadedBytes += v;

          if (totalBytes > 0) {
            pct = Math.min(99, Math.max(1, Math.round((loadedBytes / totalBytes) * 100)));
          } else if (typeof info.progress === 'number') {
            pct = Math.min(99, Math.max(1, Math.round(info.progress)));
          }

          if (info.status === 'ready') {
            pct = 100;
          }

          if (typeof pct === 'number' && pct !== lastPct) {
            lastPct = pct;
            self.postMessage({
              type: 'progress',
              requestId,
              stage: 'loading_model',
              percent: pct,
              detail: fileKey,
            });
          }
        },
      })) as unknown as WorkerAsrPipeline;

      loadedPipeline = instance;
      return instance;
    })().catch((err) => {
      pipelinePromise = null;
      throw err;
    });
  }
  return pipelinePromise;
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data;
  if (!msg || !msg.requestId) return;

  try {
    const asr = await getPipeline(msg.requestId);

    if (msg.type === 'warmup') {
      self.postMessage({ type: 'warmed', requestId: msg.requestId });
      return;
    }

    if (msg.type === 'transcribe') {
      if (!msg.pcm16k || msg.pcm16k.length === 0) {
        self.postMessage({
          type: 'result',
          requestId: msg.requestId,
          text: '',
          chunks: [],
        });
        return;
      }

      self.postMessage({
        type: 'progress',
        requestId: msg.requestId,
        stage: 'transcribing',
      });

      const out = await asr(msg.pcm16k, {
        language: 'ar',
        task: 'transcribe',
        return_timestamps: true,
        chunk_length_s: 28,
        stride_length_s: 4,
      });

      self.postMessage({
        type: 'result',
        requestId: msg.requestId,
        text: typeof out?.text === 'string' ? out.text.trim() : '',
        chunks: Array.isArray(out?.chunks) ? out.chunks : [],
      });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err ?? 'Worker ASR failed');
    self.postMessage({
      type: 'error',
      requestId: msg.requestId,
      message,
    });
  }
};
