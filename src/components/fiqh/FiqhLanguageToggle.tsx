import type { FiqhLang } from '@/src/types/fiqh';

interface FiqhLanguageToggleProps {
  value: FiqhLang;
  onChange: (lang: FiqhLang) => void;
}

export function FiqhLanguageToggle({ value, onChange }: FiqhLanguageToggleProps) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-border bg-surface p-0.5 shadow-sm"
      role="group"
      aria-label="Fiqhi Masail language selector"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
          value === 'en'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => onChange('ur')}
        className={`font-urdu cursor-pointer rounded-full px-3 py-1 text-xs font-bold leading-none transition-colors ${
          value === 'ur'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        dir="rtl"
      >
        اردو
      </button>
    </div>
  );
}
