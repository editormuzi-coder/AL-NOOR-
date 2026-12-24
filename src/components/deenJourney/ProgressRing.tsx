import { memo } from 'react';

interface ProgressRingProps {
  value: number; // 0..100
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  tone?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

export const ProgressRing = memo(function ProgressRing({
  value,
  size = 128,
  stroke = 10,
  label,
  sublabel,
  tone = 'primary',
  className = '',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;
  const strokeColor =
    tone === 'accent'
      ? 'rgb(var(--n-accent))'
      : tone === 'secondary'
        ? 'rgb(var(--n-secondary))'
        : 'rgb(var(--n-primary))';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--n-muted))"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: 'stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-bold leading-none text-foreground tabular-nums">
          {label ?? `${clamped}%`}
        </span>
        {sublabel && (
          <span className="mt-1 text-[10px] font-semibold tracking-wide text-muted-foreground tabular-nums">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
});
