import { ensureCardFontsLoaded, renderCardToCanvas } from './cardStudioRenderer';
import type { CardAspectRatio, CardStudioPayload } from './cardStudioTypes';
import { getAlNoorNativeBridge, saveOrShareBlobFile } from './runtime';

export function buildCardFileName(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): string {
  const ratioSlug = aspectRatio.replace(':', 'x');
  if (payload.category === 'quran') {
    return `alnoor-quran-${payload.surahId}-${payload.ayahNumber}-${ratioSlug}.png`;
  }
  if (payload.category === 'hadith') {
    const col = payload.collectionId.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'hadith';
    const num = String(payload.hadithNumber).replace(/[^a-z0-9_-]/gi, '') || '1';
    return `alnoor-hadith-${col}-${num}-${ratioSlug}.png`;
  }
  const duaSlug = payload.duaId.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'dua';
  return `alnoor-dua-${duaSlug}-${ratioSlug}.png`;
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

export async function generateHighResCardPng(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<{ blob: Blob; dataUrl: string; fileName: string; title: string }> {
  await ensureCardFontsLoaded();

  const canvas = document.createElement('canvas');
  renderCardToCanvas(canvas, payload, aspectRatio);

  const dataUrl = canvas.toDataURL('image/png', 1.0);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to encode PNG image'));
      },
      'image/png',
      1.0
    );
  });

  return {
    blob,
    dataUrl,
    fileName: buildCardFileName(payload, aspectRatio),
    title: buildCardTitle(payload),
  };
}

export async function exportCardPng(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<'gallery' | 'downloaded' | 'shared'> {
  const { blob, dataUrl, fileName, title } = await generateHighResCardPng(payload, aspectRatio);

  const bridge = getAlNoorNativeBridge();
  if (bridge?.savePngToGallery) {
    try {
      const saved = bridge.savePngToGallery(dataUrl, fileName);
      if (saved) return 'gallery';
    } catch {
      // Fall back cleanly below
    }
  }

  return saveOrShareBlobFile(blob, fileName, title);
}

export async function shareCardPng(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<'shared' | 'downloaded'> {
  const { blob, fileName, title } = await generateHighResCardPng(payload, aspectRatio);

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof File !== 'undefined'
  ) {
    try {
      const file = new File([blob], fileName, { type: 'image/png' });
      const canShare =
        typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : true;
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
      // Fall through to standard save/download
    }
  }

  const res = await saveOrShareBlobFile(blob, fileName, title);
  return res === 'shared' ? 'shared' : 'downloaded';
}

export async function printCardPng(
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio
): Promise<'native' | 'browser'> {
  const { dataUrl, title } = await generateHighResCardPng(payload, aspectRatio);

  const bridge = getAlNoorNativeBridge();
  if (bridge?.printPngDataUrl) {
    try {
      const printed = bridge.printPngDataUrl(dataUrl, title);
      if (printed) return 'native';
    } catch {
      // Fall back to DOM print sheet
    }
  }

  if (typeof document === 'undefined' || typeof window === 'undefined') {
    throw new Error('Printing unavailable');
  }

  const existing = document.getElementById('alnoor-card-print-sheet');
  if (existing) existing.remove();

  const sheet = document.createElement('div');
  sheet.id = 'alnoor-card-print-sheet';
  sheet.className = 'alnoor-print-only-sheet';

  const img = document.createElement('img');
  img.src = dataUrl;
  img.alt = title;
  img.className = 'alnoor-print-only-image';
  sheet.appendChild(img);
  document.body.appendChild(sheet);

  const cleanup = () => {
    sheet.remove();
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  await new Promise<void>((resolve) => {
    if (img.complete) {
      resolve();
      return;
    }
    img.onload = () => resolve();
    img.onerror = () => resolve();
  });

  window.print();
  window.setTimeout(cleanup, 60000);
  return 'browser';
}
