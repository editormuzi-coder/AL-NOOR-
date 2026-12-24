import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '@/src/context/AppContext';
import { useBackHandler } from '@/src/lib/backNavigation';

interface TajweedComingSoonModalProps {
  open: boolean;
  onClose: () => void;
}

export function TajweedComingSoonModal({ open, onClose }: TajweedComingSoonModalProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';

  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tajweed-coming-soon-title"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-panel relative z-10 w-full max-w-md overflow-hidden rounded-[26px] border border-border/90 bg-card shadow-lift">
        {/* Top subtle accent band */}
        <div
          className="h-1.5 w-full bg-gradient-to-r from-primary/60 via-accent to-primary/60"
          aria-hidden="true"
        />

        {/* Visible X Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isUr ? 'بند کریں' : 'Close'}
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface/95 text-foreground shadow-sm transition-all hover:scale-105 hover:border-primary/45 hover:bg-muted active:scale-95 rtl:left-3.5 rtl:right-auto"
        >
          <i className="ri-close-line text-xl" />
        </button>

        <div className="px-5 pb-6 pt-6 text-center sm:px-7">
          {/* Greeting */}
          <p className="font-arabic text-xl font-bold leading-relaxed text-primary" dir="rtl">
            السَّلَامُ عَلَيْكُمْ
          </p>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Assalamu Alaikum
          </p>

          {/* Animated coding / building illustration */}
          <div className="relative mx-auto mt-4 flex h-36 w-52 items-center justify-center">
            <div className="absolute inset-3 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
            <div className="animate-float relative w-full max-w-[196px] rounded-2xl border border-primary/25 bg-surface p-3 shadow-soft">
              {/* Editor header dots */}
              <div className="mb-2.5 flex items-center justify-between border-b border-border/60 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent/80" />
                  <span className="h-2 w-2 rounded-full bg-primary/70" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/45" />
                </div>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/12 text-primary">
                  <i className="ri-mic-ai-line text-xs" />
                </span>
              </div>

              {/* Animated code lines */}
              <div className="space-y-1.5 text-left" dir="ltr">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-8 rounded-full bg-primary/70" />
                  <span className="h-1.5 w-16 animate-pulse rounded-full bg-accent/65" />
                </div>
                <div className="flex items-center gap-1.5 pl-3">
                  <span className="h-1.5 w-12 rounded-full bg-muted-foreground/35" />
                  <span className="h-1.5 w-10 animate-pulse rounded-full bg-primary/55 [animation-delay:220ms]" />
                </div>
                <div className="flex items-center gap-1.5 pl-3">
                  <span className="h-1.5 w-20 animate-pulse rounded-full bg-accent/55 [animation-delay:420ms]" />
                  <span className="animate-cursor inline-block h-3 w-1 rounded-sm bg-primary" />
                </div>
              </div>

              {/* Subtle progress track */}
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-primary to-accent" />
                </div>
                <i className="ri-tools-line text-xs text-primary" />
              </div>
            </div>
          </div>

          <h2
            id="tajweed-coming-soon-title"
            className={
              isUr
                ? 'font-urdu mt-3 text-lg font-bold leading-relaxed text-foreground sm:text-xl'
                : 'mt-3 font-display text-lg font-bold leading-snug text-foreground sm:text-xl'
            }
            dir={isUr ? 'rtl' : undefined}
          >
            {isUr ? 'آپ کے لیے کچھ خوبصورت تیار کیا جا رہا ہے!' : 'Something Beautiful Is Being Built for You!'}
          </h2>

          <p
            className={
              isUr
                ? 'font-urdu mt-2.5 text-sm leading-loose text-muted-foreground'
                : 'mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]'
            }
            dir={isUr ? 'rtl' : undefined}
          >
            {isUr
              ? 'اے آئی تجوید لرننگ فیچر فی الحال زیرِ تعمیر ہے۔ ہم اسے قرآنِ مجید کی درست تلاوت، مخارج اور تجوید کے قواعد کی بہترین رہنمائی کے ساتھ تیار کر رہے ہیں۔ ان شاء اللہ جلد دستیاب ہوگا۔'
              : 'Our AI Tajweed Learning experience is currently under active development. We are crafting it thoughtfully to support accurate Quran recitation, makharij, and interactive Tajweed guidance. InshaAllah, it will be ready for you soon.'}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-btn bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-sm transition-all hover:opacity-95 active:scale-[0.98]"
          >
            <i className="ri-arrow-go-back-line text-sm" />
            <span>{isUr ? 'واپس جائیں' : 'Back to Features'}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
