import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CELEBRATION_MESSAGES } from '@/src/lib/deenJourneyData';
import type { CelebrationEvent } from '@/src/lib/deenJourneyStore';
import type { Lang } from '@/src/data/coreMeta';

export type CelebrationMode = 'full' | 'reduced' | 'off';

interface CelebrationOverlayProps {
  event: CelebrationEvent | null;
  mode: CelebrationMode;
  lang: Lang;
  onDismiss: () => void;
  onOpenAfterSalah?: () => void;
}

const PARTICLE_OFFSETS = [
  { x: -120, y: -96, r: -30, s: 0.95, c: 'primary' },
  { x: -72, y: -132, r: 22, s: 0.85, c: 'accent' },
  { x: -24, y: -145, r: -14, s: 1.0, c: 'primary' },
  { x: 26, y: -142, r: 18, s: 0.9, c: 'accent' },
  { x: 78, y: -126, r: -24, s: 0.95, c: 'primary' },
  { x: 122, y: -92, r: 28, s: 0.8, c: 'accent' },
  { x: -135, y: -18, r: 36, s: 0.75, c: 'accent' },
  { x: 135, y: -16, r: -34, s: 0.75, c: 'primary' },
  { x: -96, y: 66, r: -18, s: 0.8, c: 'primary' },
  { x: 96, y: 68, r: 20, s: 0.8, c: 'accent' },
] as const;

export function CelebrationOverlay({
  event,
  mode,
  lang,
  onDismiss,
  onOpenAfterSalah,
}: CelebrationOverlayProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const effectiveMode: CelebrationMode =
    mode === 'off' ? 'off' : prefersReducedMotion ? 'reduced' : mode;

  useEffect(() => {
    setShowDetails(false);
    setCopied(false);
  }, [event?.id]);

  useEffect(() => {
    if (!event) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [event, onDismiss]);

  const isUr = lang === 'ur';
  const isVisible = Boolean(event) && effectiveMode !== 'off';
  const copy = event ? CELEBRATION_MESSAGES[event.level] : CELEBRATION_MESSAGES.item;
  const isMajor = event?.level === 'daily_goal';
  const isCategory = event?.level === 'category';
  const showParticles = effectiveMode === 'full';
  const hasFullDetails = Boolean(
    event?.arabic || event?.translationEn || event?.translationUr || event?.virtueEn || event?.virtueUr
  );
  const translationText = isUr ? event?.translationUr : event?.translationEn;
  const virtueText = isUr ? event?.virtueUr : event?.virtueEn;
  const showAfterSalahAction = event?.category === 'salah' && Boolean(onOpenAfterSalah);

  const handleCopy = async () => {
    if (!event) return;
    const parts = [
      event.arabic,
      event.translationEn,
      event.translationUr,
      event.reference ? `(${event.reference})` : '',
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(parts.join('\n\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable silently
    }
  };

  return (
    <AnimatePresence>
      {isVisible && event && (
      <div
        key={event.id}
        className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deen-celebration-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onDismiss}
          className="fixed inset-0 bg-black/45 backdrop-blur-[3px]"
        />

        {/* Tasteful particle burst */}
        {showParticles && (
          <div
            className="pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            {PARTICLE_OFFSETS.map((p, i) => {
              const scaleMult = isMajor ? 1.15 : isCategory ? 1.0 : 0.78;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.25, rotate: 0 }}
                  animate={{
                    x: p.x * scaleMult,
                    y: p.y * scaleMult,
                    opacity: [0, 1, 1, 0],
                    scale: [0.25, p.s * scaleMult, p.s * 0.85, 0.15],
                    rotate: p.r * 2,
                  }}
                  transition={{
                    duration: isMajor ? 1.1 : 0.85,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.02,
                  }}
                  className={`absolute block rounded-full ${
                    i % 3 === 0 ? 'h-2.5 w-2.5' : 'h-2 w-2'
                  } ${p.c === 'primary' ? 'bg-primary' : 'bg-accent'}`}
                />
              );
            })}
          </div>
        )}

        {/* Concise, refined completion modal */}
        <motion.div
          initial={
            effectiveMode === 'reduced'
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.92, y: 16 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            effectiveMode === 'reduced'
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.95, y: 10 }
          }
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-h-[86vh] w-full max-w-sm overflow-y-auto rounded-panel border border-primary/40 bg-card p-6 text-center shadow-lift"
        >
          <button
            type="button"
            onClick={onDismiss}
            aria-label={isUr ? 'بند کریں' : 'Close'}
            className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground rtl:left-3 rtl:right-auto"
          >
            <i className="ri-close-line text-xl" />
          </button>

          {/* Animated Islamic geometric-inspired emblem */}
          <motion.div
            initial={effectiveMode === 'reduced' ? false : { scale: 0.7, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex h-16 w-16 items-center justify-center"
          >
            <span
              className={`absolute inset-0 rotate-45 rounded-2xl ${
                isMajor || isCategory ? 'bg-primary/15' : 'bg-accent/15'
              }`}
              aria-hidden="true"
            />
            <span
              className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
                isMajor || isCategory
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-primary/15 text-primary'
              }`}
            >
              <i
                className={
                  isMajor
                    ? 'ri-sparkling-2-fill text-2xl'
                    : isCategory
                      ? 'ri-check-double-line text-2xl'
                      : 'ri-check-line text-2xl'
                }
              />
            </span>
          </motion.div>

          <h2
            id="deen-celebration-title"
            className={
              isUr
                ? 'font-urdu mt-4 text-2xl font-bold leading-snug text-foreground'
                : 'mt-4 font-display text-2xl font-bold leading-tight text-foreground'
            }
          >
            {isUr ? copy.title.ur : copy.title.en}
          </h2>

          <p
            className={
              isUr
                ? 'font-urdu mt-1.5 text-sm leading-relaxed text-muted-foreground'
                : 'mt-1.5 text-sm leading-relaxed text-muted-foreground'
            }
          >
            {isUr ? copy.subtitle.ur : copy.subtitle.en}
          </p>

          <p className="mt-2.5 text-xs font-semibold text-primary tabular-nums">
            {isUr ? event.labelUr : event.labelEn}
            {event.countLabel ? ` · ${event.countLabel}` : ''}
          </p>

          {event.reference && (
            <p className="mt-1 text-[11px] text-muted-foreground">
              {event.reference}
              {event.grading ? ` · ${event.grading}` : ''}
            </p>
          )}

          {/* Optional expandable full dua & reference */}
          {hasFullDetails && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                className="cursor-pointer inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <i className={`ri-arrow-${showDetails ? 'up' : 'down'}-s-line`} />
                {showDetails
                  ? isUr
                    ? 'حوالہ چھپائیں'
                    : 'Hide reference'
                  : isUr
                    ? 'مکمل دعا و حوالہ پڑھیں'
                    : 'Read full dua & reference'}
              </button>

              {showDetails && (
                <div className="mt-2.5 rounded-card border border-border bg-surface/80 p-3.5 text-start">
                  {event.arabic && (
                    <p
                      className="font-arabic max-h-40 overflow-y-auto whitespace-pre-line text-right text-base leading-[2.05] text-foreground"
                      dir="rtl"
                    >
                      {event.arabic}
                    </p>
                  )}
                  {translationText && (
                    <p
                      className={
                        isUr
                          ? 'font-urdu mt-2 text-xs leading-[1.9] text-foreground/90'
                          : 'mt-2 text-xs leading-relaxed text-foreground/90'
                      }
                      dir={isUr ? 'rtl' : 'ltr'}
                    >
                      {translationText}
                    </p>
                  )}
                  {virtueText && (
                    <p className="mt-2 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                      {virtueText}
                    </p>
                  )}
                  {event.arabic && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                    >
                      <i className={copied ? 'ri-check-line' : 'ri-file-copy-line'} />
                      {copied ? (isUr ? 'کاپی ہوگیا' : 'Copied') : isUr ? 'کاپی کریں' : 'Copy'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2">
            {showAfterSalahAction && (
              <button
                type="button"
                onClick={() => {
                  onDismiss();
                  onOpenAfterSalah?.();
                }}
                className="noor-btn-ghost min-h-[44px] w-full !text-xs"
              >
                <i className="ri-hand-heart-line text-primary" />
                {isUr ? 'نماز کے بعد اذکار پڑھیں' : 'Recite After-Salah Azkar'}
              </button>
            )}
            <button
              type="button"
              onClick={onDismiss}
              className="noor-btn-primary min-h-[44px] w-full !text-xs"
            >
              {isUr ? 'آمین' : 'Ameen'}
            </button>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
}
