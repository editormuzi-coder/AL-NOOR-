import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ROTATING_MOTIVATION_ITEMS } from '@/src/lib/deenJourneyGuides';
import { pickNextMotivationIndex } from '@/src/lib/deenJourneyMotivation';

interface RotatingMotivationCardProps {
  isUr: boolean;
}

const ROTATE_INTERVAL_MS = 18_000;

/**
 * Periodically auto-rotating authentic Quran & Hadith motivation card
 * with smooth compositor-only transitions, practical takeaway, and manual controls.
 */
export function RotatingMotivationCard({ isUr }: RotatingMotivationCardProps) {
  const items = ROTATING_MOTIVATION_ITEMS;
  const [index, setIndex] = useState<number>(() => pickNextMotivationIndex(items.length));
  const [paused, setPaused] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => pickNextMotivationIndex(items.length, prev));
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion, items.length]);

  const active = items[index] ?? items[0];
  const isWarning = active.tone === 'warning';
  const toneColor = isWarning ? 'text-amber-700 dark:text-amber-300' : 'text-accent';

  const handleStep = (delta: number) => {
    setIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const handleRefresh = () => {
    setIndex((prev) => pickNextMotivationIndex(items.length, prev));
  };

  return (
    <section
      className="noor-card overflow-hidden p-4 sm:p-5"
      aria-label={isUr ? 'اپنے دین کو تازہ کریں' : 'Refresh Your Deen'}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h2
              className={
                isUr
                  ? 'font-urdu text-base font-bold text-foreground'
                  : 'font-display text-base font-bold text-foreground'
              }
            >
              {isUr ? 'اپنے دین کو تازہ کریں' : 'Refresh Your Deen'}
            </h2>
            <span className={`text-[11px] font-semibold ${toneColor}`}>
              {isUr ? active.theme.ur : active.theme.en}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {active.sourceLabel}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">
              {index + 1}/{items.length}
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleRefresh}
            aria-label={isUr ? 'نئی یاد دہانی حاصل کریں' : 'Refresh reminder'}
            className="noor-btn-ghost min-h-[40px] cursor-pointer whitespace-nowrap !px-3 !py-1.5 !text-xs"
          >
            <i className="ri-refresh-line text-sm text-primary" />
            {isUr ? 'تازہ کریں' : 'Refresh'}
          </button>
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={isUr ? 'پچھلی یاد دہانی' : 'Previous reminder'}
            className="flex h-10 w-9 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={
              paused
                ? isUr
                  ? 'خودکار تبدیلی شروع کریں'
                  : 'Resume auto rotation'
                : isUr
                  ? 'خودکار تبدیلی روکیں'
                  : 'Pause auto rotation'
            }
            aria-pressed={paused}
            className="flex h-10 w-9 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <i className={paused ? 'ri-play-line text-base' : 'ri-pause-line text-base'} />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={isUr ? 'اگلی یاد دہانی' : 'Next reminder'}
            className="flex h-10 w-9 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3"
        >
          <p className="font-arabic text-right text-lg leading-[2.05] text-foreground sm:text-xl" dir="rtl">
            {active.arabic}
          </p>

          <p
            className={
              isUr
                ? 'font-urdu mt-2 text-sm leading-[1.95] text-foreground/90'
                : 'mt-2 text-sm leading-relaxed text-foreground/90'
            }
            dir={isUr ? 'rtl' : 'ltr'}
          >
            {isUr ? active.translation.ur : active.translation.en}
          </p>

          <div className="mt-3 flex flex-col gap-1.5 border-t border-border/60 pt-2.5">
            <p
              className={
                isUr
                  ? 'font-urdu text-xs leading-[1.85] text-primary'
                  : 'text-xs leading-relaxed text-primary'
              }
              dir={isUr ? 'rtl' : 'ltr'}
            >
              <span className="font-bold">{isUr ? 'عملی سبق: ' : 'Reflection: '}</span>
              {isUr ? active.takeaway.ur : active.takeaway.en}
            </p>
            {active.gradingNote && (
              <p
                className="text-[11px] leading-relaxed text-muted-foreground"
                dir={isUr ? 'rtl' : 'ltr'}
              >
                {isUr ? active.gradingNote.ur : active.gradingNote.en}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
