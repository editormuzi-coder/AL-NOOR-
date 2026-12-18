import { Link } from 'react-router-dom';
import type { LastSeenMode } from '@/src/lib/readingProgress';

interface LastSeenBannerProps {
  to: string;
  lang: string;
  label: string;
  title: string;
  titleArabic?: string;
  subtitle?: string;
  mode: LastSeenMode;
  autoHint?: string | null;
  resumeLabel: string;
  icon: string;
  onUseAutomatic?: () => void;
  hideModeBadge?: boolean;
  className?: string;
}

export function LastSeenBanner({
  to,
  lang,
  label,
  title,
  titleArabic,
  subtitle,
  mode,
  autoHint,
  resumeLabel,
  icon,
  onUseAutomatic,
  hideModeBadge = false,
  className = '',
}: LastSeenBannerProps) {
  const isManual = mode === 'manual';

  return (
    <div
      className={`rounded-card border border-primary/35 bg-gradient-to-r from-primary/12 via-card to-card px-4 py-3 shadow-soft ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={to} className="group flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-primary/35 bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <i className={`${isManual && !hideModeBadge ? 'ri-pushpin-2-line' : icon} text-lg`} />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                {label}
              </p>
              {!hideModeBadge && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    isManual
                      ? 'border-accent/45 bg-accent/15 text-accent'
                      : 'border-primary/30 bg-primary/10 text-primary'
                  }`}
                >
                  <i className={isManual ? 'ri-pushpin-2-fill text-[10px]' : 'ri-compass-3-line text-[10px]'} />
                  {isManual
                    ? lang === 'ur'
                      ? 'دستی'
                      : 'Manual'
                    : lang === 'ur'
                      ? 'خودکار'
                      : 'Auto'}
                </span>
              )}
            </div>

            <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-xs font-bold text-foreground sm:text-sm">
              <span className="truncate">{title}</span>
              {titleArabic && (
                <span className="font-arabic text-sm text-primary" dir="rtl">
                  {titleArabic}
                </span>
              )}
            </p>

            {subtitle && (
              <p className="truncate text-[11px] text-muted-foreground" dir="auto">
                {subtitle}
              </p>
            )}

            {!hideModeBadge && isManual && autoHint && (
              <p className="mt-0.5 truncate text-[10px] text-muted-foreground/85">
                <i className="ri-history-line mr-1 text-primary/80" />
                {lang === 'ur' ? `خودکار مقام: ${autoHint}` : `Auto tracked: ${autoHint}`}
              </p>
            )}
          </div>
        </Link>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {!hideModeBadge && isManual && onUseAutomatic && (
            <button
              type="button"
              onClick={onUseAutomatic}
              className="noor-btn-ghost cursor-pointer !rounded-xl border-primary/30 !px-2.5 !py-1.5 !text-[11px] text-primary hover:bg-primary/10"
            >
              <i className="ri-refresh-line" />
              <span>
                {lang === 'ur' ? 'خودکار آخری مطالعہ استعمال کریں' : 'Use Automatic Last Seen'}
              </span>
            </button>
          )}
          <Link to={to} className="noor-btn-primary shrink-0 !rounded-xl !px-3 !py-1.5 !text-[11px]">
            <span>{resumeLabel}</span>
            <i className="ri-arrow-right-s-line rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
