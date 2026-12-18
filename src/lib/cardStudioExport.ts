import { ensureAndroidGalleryWritePermission } from './androidPermissions';
import { ensureCardFontsLoaded, renderCardToCanvas } from './cardStudioRenderer';
import {
  CARD_DIMENSIONS,
  type CardAspectRatio,
  type CardExportFormat,
  type CardStudioPayload,
} from './cardStudioTypes';
import {
  getAlNoorNativeBridge,
  saveOrShareBlobFile,
  type AlNoorNativeBridge,
} from './runtime';

export class CardExportError extends Error {
  code:
    | 'permission_denied'
    | 'permanently_denied'
    | 'gallery_failed'
    | 'encode_failed';

  constructor(
    message: string,
    code:
      | 'permission_denied'
      | 'permanently_denied'
      | 'gallery_failed'
      | 'encode_failed'
  ) {
    super(message);
    this.name = 'CardExportError';
    this.code = code;
  }
}

export interface CardExportResult {
  status: 'gallery' | 'downloaded' | 'shared';
  format: CardExportFormat;
  fileName: string;
  folder?: string;
}

export function buildCardFileName(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio,
  format: CardExportFormat = 'png'
): string {
  const ratioSlug = aspectRatio.replace(':', 'x');
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  if (payload.category === 'quran') {
    return `alnoor-quran-${payload.surahId}-${payload.ayahNumber}-${ratioSlug}.${ext}`;
  }
  if (payload.category === 'hadith') {
    const col =
      payload.collectionId.replace(/[^a-z0-9_-]/gi, '').toLowerCase() ||
      'hadith';
    const num =
      String(payload.hadithNumber).replace(/[^a-z0-9_-]/gi, '') || '1';
    return `alnoor-hadith-${col}-${num}-${ratioSlug}.${ext}`;
  }
  const duaSlug =
    payload.duaId.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'dua';
  return `alnoor-dua-${duaSlug}-${ratioSlug}.${ext}`;
}

export function buildCardTitle(payload: CardStudioPayload): string {
  if (payload.category === 'quran') {
    return `Al Noor · ${payload.surahName} ${payload.surahId}:${payload.ayahNumber}`;
  }
  if (payload.category === 'hadith') {
    return `Al Noor · ${payload.bookName} #${payload.hadithNumber}`;
  }
  return `Al Noor · ${payload.title || payload.titleUr || 'Masnoon Dua'}`;
}

function encodeCanvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/png' | 'image/jpeg',
  quality: number
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    try {
      canvas.toBlob(
        (b) => {
          if (b && b.size > 0) {
            resolve(b);
          } else {
            reject(new Error('Canvas encoding returned empty blob'));
          }
        },
        mimeType,
        quality
      );
    } catch (err) {
      reject(err instanceof Error ? err : new Error('Canvas encoding threw'));
    }
  });
}

function releaseCanvasMemory(canvas: HTMLCanvasElement): void {
  try {
    canvas.width = 0;
    canvas.height = 0;
  } catch {
    // ignore cleanup errors
  }
}

export async function generateHighResCardImage(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio,
  format: CardExportFormat = 'png'
): Promise<{
  blob: Blob;
  width: number;
  height: number;
  fileName: string;
  title: string;
  mimeType: 'image/png' | 'image/jpeg';
  format: CardExportFormat;
}> {
  await ensureCardFontsLoaded();

  const spec = CARD_DIMENSIONS[aspectRatio];
  const mimeType: 'image/png' | 'image/jpeg' =
    format === 'jpeg' ? 'image/jpeg' : 'image/png';
  // Lossless PNG (1.0), highest practical JPEG (0.98) to eliminate artifacts
  const quality = format === 'jpeg' ? 0.98 : 1.0;

  // Render independently at Ultra-HD 4K target first, with safe scale fallback for constrained devices
  const scaleTiers = [1.0, 0.78, 0.56];
  let lastErr: unknown = null;

  for (const tier of scaleTiers) {
    const targetWidth = Math.round(spec.exportWidth * tier);
    const targetHeight = Math.round(spec.exportHeight * tier);
    const canvas = document.createElement('canvas');
    try {
      renderCardToCanvas(canvas, payload, aspectRatio, {
        targetWidth,
        targetHeight,
      });
      const blob = await encodeCanvasToBlob(canvas, mimeType, quality);
      return {
        blob,
        width: targetWidth,
        height: targetHeight,
        fileName: buildCardFileName(payload, aspectRatio, format),
        title: buildCardTitle(payload),
        mimeType,
        format,
      };
    } catch (err) {
      lastErr = err;
    } finally {
      releaseCanvasMemory(canvas);
    }
  }

  throw new CardExportError(
    lastErr instanceof Error && lastErr.message
      ? lastErr.message
      : `Failed to encode ${format.toUpperCase()} image`,
    'encode_failed'
  );
}

export async function generateCardThumbnailBlob(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<Blob> {
  await ensureCardFontsLoaded();
  const spec = CARD_DIMENSIONS[aspectRatio];
  const thumbWidth = 540;
  const thumbHeight = Math.round((spec.height / spec.width) * thumbWidth);
  const canvas = document.createElement('canvas');
  try {
    renderCardToCanvas(canvas, payload, aspectRatio, {
      targetWidth: thumbWidth,
      targetHeight: thumbHeight,
    });
    return await encodeCanvasToBlob(canvas, 'image/jpeg', 0.88);
  } finally {
    releaseCanvasMemory(canvas);
  }
}

export async function convertImageBlobFormat(
  sourceBlob: Blob,
  targetFormat: CardExportFormat
): Promise<Blob> {
  const targetMime: 'image/png' | 'image/jpeg' =
    targetFormat === 'jpeg' ? 'image/jpeg' : 'image/png';
  if (sourceBlob.type === targetMime) {
    return sourceBlob;
  }

  const canvas = document.createElement('canvas');
  let bitmap: ImageBitmap | null = null;
  let objectUrl: string | null = null;

  try {
    let w = 0;
    let h = 0;
    let drawSource: CanvasImageSource;

    if (typeof createImageBitmap === 'function') {
      bitmap = await createImageBitmap(sourceBlob);
      w = bitmap.width;
      h = bitmap.height;
      drawSource = bitmap;
    } else {
      objectUrl = URL.createObjectURL(sourceBlob);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Failed to decode saved card image'));
        el.src = objectUrl as string;
      });
      w = img.naturalWidth;
      h = img.naturalHeight;
      drawSource = img;
    }

    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas context unavailable');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#FCF9F1';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(drawSource, 0, 0, w, h);

    const quality = targetFormat === 'jpeg' ? 0.98 : 1.0;
    return await encodeCanvasToBlob(canvas, targetMime, quality);
  } catch (err) {
    throw new CardExportError(
      err instanceof Error ? err.message : `Failed to convert card to ${targetFormat.toUpperCase()}`,
      'encode_failed'
    );
  } finally {
    if (bitmap) bitmap.close();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    releaseCanvasMemory(canvas);
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed reading image blob'));
    reader.readAsDataURL(blob);
  });
}

async function streamBlobToNativeTempFile(
  bridge: AlNoorNativeBridge,
  blob: Blob
): Promise<string | null> {
  if (!bridge.beginTempImageUpload || !bridge.appendTempImageChunk) {
    return null;
  }
  const uploadId = bridge.beginTempImageUpload();
  if (!uploadId) return null;

  // 240 KB raw bytes (divisible by 3 -> clean unpadded base64 chunks, minimal RAM)
  const RAW_CHUNK_BYTES = 245760;
  try {
    for (let offset = 0; offset < blob.size; offset += RAW_CHUNK_BYTES) {
      const slice = blob.slice(offset, Math.min(blob.size, offset + RAW_CHUNK_BYTES));
      const buf = await slice.arrayBuffer();
      const b64 = arrayBufferToBase64(buf);
      const ok = bridge.appendTempImageChunk(uploadId, b64);
      if (!ok) {
        bridge.discardTempImageUpload?.(uploadId);
        return null;
      }
    }
    return uploadId;
  } catch {
    bridge.discardTempImageUpload?.(uploadId);
    return null;
  }
}

export async function exportImageBlobToDevice(
  blob: Blob,
  fileName: string,
  format: CardExportFormat
): Promise<CardExportResult> {
  const mimeType: 'image/png' | 'image/jpeg' =
    format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const bridge = getAlNoorNativeBridge();
  const isNativeAndroid = Boolean(bridge?.isAndroidNative?.());

  if (isNativeAndroid && bridge) {
    const permState = await ensureAndroidGalleryWritePermission();
    if (permState === 'permanently_denied') {
      throw new CardExportError(
        'Storage permission is disabled. Allow Storage access in App Settings to save images to Gallery.',
        'permanently_denied'
      );
    }
    if (permState === 'denied') {
      throw new CardExportError(
        'Storage permission is required to save this card to your Gallery.',
        'permission_denied'
      );
    }

    // Prefer streaming chunked upload on Android so 4K PNGs consume minimal heap memory
    if (bridge.commitTempImageToGallery) {
      const uploadId = await streamBlobToNativeTempFile(bridge, blob);
      if (uploadId) {
        let parsed: {
          ok?: boolean;
          code?: string;
          error?: string;
          folder?: string;
          fileName?: string;
        } = {};
        try {
          parsed = JSON.parse(
            bridge.commitTempImageToGallery(uploadId, fileName, mimeType)
          ) as typeof parsed;
        } catch {
          parsed = { ok: false, error: 'Gallery export returned an invalid response' };
        }
        if (parsed.ok) {
          return {
            status: 'gallery',
            format,
            fileName: parsed.fileName || fileName,
            folder: parsed.folder || 'Pictures/Al-Noor Cards',
          };
        }
        if (parsed.code === 'permission_denied') {
          throw new CardExportError(
            parsed.error || 'Storage permission is required to save to Gallery.',
            'permission_denied'
          );
        }
        throw new CardExportError(
          parsed.error || `Failed to save ${format.toUpperCase()} image to Gallery.`,
          'gallery_failed'
        );
      }
    }

    // Fallback to single-call bridge if older MainActivity build
    const dataUrl = await blobToDataUrl(blob);
    if (bridge.saveImageToGalleryWithResult) {
      let parsed: { ok?: boolean; code?: string; error?: string; folder?: string; fileName?: string } = {};
      try {
        parsed = JSON.parse(
          bridge.saveImageToGalleryWithResult(dataUrl, fileName, mimeType)
        ) as typeof parsed;
      } catch {
        parsed = { ok: false, error: 'Gallery export returned an invalid response' };
      }

      if (parsed.ok) {
        return {
          status: 'gallery',
          format,
          fileName: parsed.fileName || fileName,
          folder: parsed.folder || 'Pictures/Al-Noor Cards',
        };
      }

      if (parsed.code === 'permission_denied') {
        throw new CardExportError(
          parsed.error || 'Storage permission is required to save to Gallery.',
          'permission_denied'
        );
      }

      throw new CardExportError(
        parsed.error || `Failed to save ${format.toUpperCase()} image to Gallery.`,
        'gallery_failed'
      );
    }

    if (bridge.saveImageToGallery) {
      const saved = bridge.saveImageToGallery(dataUrl, fileName, mimeType);
      if (saved) {
        return {
          status: 'gallery',
          format,
          fileName,
          folder: 'Pictures/Al-Noor Cards',
        };
      }
      throw new CardExportError(
        `Failed to save ${format.toUpperCase()} image to Gallery.`,
        'gallery_failed'
      );
    }

    if (format === 'png' && bridge.savePngToGallery) {
      const saved = bridge.savePngToGallery(dataUrl, fileName);
      if (saved) {
        return {
          status: 'gallery',
          format,
          fileName,
          folder: 'Pictures/Al-Noor Cards',
        };
      }
      throw new CardExportError(
        'Failed to save PNG image to Gallery.',
        'gallery_failed'
      );
    }

    throw new CardExportError(
      'Native Gallery export bridge is unavailable in this app build.',
      'gallery_failed'
    );
  }

  // Web / Desktop browser: direct file download (never confuses Export with Share)
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);

  return {
    status: 'downloaded',
    format,
    fileName,
  };
}

export async function exportCardImage(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio,
  format: CardExportFormat
): Promise<CardExportResult> {
  const { blob, fileName } = await generateHighResCardImage(
    payload,
    aspectRatio,
    format
  );
  return exportImageBlobToDevice(blob, fileName, format);
}

export async function shareImageBlobToDevice(
  blob: Blob,
  fileName: string,
  title: string
): Promise<'shared' | 'downloaded'> {
  const mimeType: 'image/png' | 'image/jpeg' =
    blob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  const bridge = getAlNoorNativeBridge();

  if (bridge?.isAndroidNative?.()) {
    if (bridge.commitTempImageToShare) {
      const uploadId = await streamBlobToNativeTempFile(bridge, blob);
      if (uploadId && bridge.commitTempImageToShare(uploadId, fileName, mimeType, title)) {
        return 'shared';
      }
    }
    if (bridge.shareImageToChooser) {
      const dataUrl = await blobToDataUrl(blob);
      const launched = bridge.shareImageToChooser(dataUrl, fileName, mimeType, title);
      if (launched) {
        return 'shared';
      }
    }
  }

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof File !== 'undefined'
  ) {
    try {
      const file = new File([blob], fileName, { type: mimeType });
      const canShare =
        typeof navigator.canShare === 'function'
          ? navigator.canShare({ files: [file] })
          : true;
      if (canShare) {
        await navigator.share({
          files: [file],
          title,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'shared';
      }
      // Fall through cleanly
    }
  }

  const res = await saveOrShareBlobFile(blob, fileName, title);
  return res === 'shared' ? 'shared' : 'downloaded';
}

export async function shareCardImage(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<'shared' | 'downloaded'> {
  const { blob, fileName, title } = await generateHighResCardImage(
    payload,
    aspectRatio,
    'png'
  );
  return shareImageBlobToDevice(blob, fileName, title);
}
