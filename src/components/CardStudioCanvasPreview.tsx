import { useEffect, useRef } from 'react';
import {
  ensureCardFontsLoaded,
  renderCardToCanvas,
} from '@/src/lib/cardStudioRenderer';
import type { CardAspectRatio, CardStudioPayload } from '@/src/lib/cardStudioTypes';

interface CardStudioCanvasPreviewProps {
  payload: CardStudioPayload;
  aspectRatio: CardAspectRatio;
}

export function CardStudioCanvasPreview({
  payload,
  aspectRatio,
}: CardStudioCanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Immediate synchronous draw first so preview responds instantaneously
    renderCardToCanvas(canvas, payload, aspectRatio);

    // Re-render once local Arabic/Urdu/Display fonts finish loading
    void ensureCardFontsLoaded().then(() => {
      if (!active || !canvasRef.current) return;
      renderCardToCanvas(canvasRef.current, payload, aspectRatio);
    });

    return () => {
      active = false;
    };
  }, [payload, aspectRatio]);

  return (
    <div className="mx-auto w-full max-w-[460px]">
      <div className="overflow-hidden rounded-[22px] border border-border/80 bg-[#FAF7EE] shadow-lift">
        <canvas
          ref={canvasRef}
          aria-label="Islamic Card Live Preview"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
