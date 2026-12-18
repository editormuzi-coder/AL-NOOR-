import { Link } from 'react-router-dom';
import type { Lang } from '@/src/data/coreMeta';
import type { YesNoUnset } from '@/src/lib/zakatEngine';
import { zt, type TrilingualText, useZakatSpeech } from './zakatI18n';

export function StepHeader({
  lang,
  stepNumber,
  totalSteps,
  title,
  description,
  listenText,
}: {
  lang: Lang;
  stepNumber: number;
  totalSteps: number;
  title: string;
  description?: string;
  listenText?: string;
}) {
  const speech = useZakatSpeech(lang);

  return (
    <div className="space-y-2 border-b border-border/60 pb-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
          {lang === 'ur'
            ? `مرحلہ ${stepNumber} از ${totalSteps}`
            : lang === 'roman'
              ? `Marhala ${stepNumber} az ${totalSteps}`
              : `Step ${stepNumber} of ${totalSteps}`}
        </span>
        <div className="flex items-center gap-2">
          {speech.isSupported && listenText && (
            <button
              type="button"
              onClick={() => (speech.speaking ? speech.stop() : speech.speak(listenText))}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              aria-label={zt(lang, {
                en: 'Listen to this step',
                ur: 'اس مرحلے کی وضاحت سنیں',
                roman: 'Is marhalay ki wazahat sunein',
              })}
            >
              <i className={speech.speaking ? 'ri-stop-circle-line text-primary' : 'ri-volume-up-line text-primary'} />
              <span>
                {speech.speaking
                  ? zt(lang, { en: 'Stop', ur: 'بند کریں', roman: 'Rokein' })
                  : zt(lang, { en: 'Listen', ur: 'سنیں', roman: 'Sunein' })}
              </span>
            </button>
          )}
          <Link
            to="/library/fiqh/zakat"
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            <i className="ri-book-open-line" />
            <span>
              {zt(lang, {
                en: 'Learn more',
                ur: 'مزید جانیں',
                roman: 'Mazeed janein',
              })}
            </span>
          </Link>
        </div>
      </div>

      <h2 className="noor-title text-lg font-bold leading-snug text-foreground sm:text-xl">
        {title}
      </h2>
      {description && (
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {description}
        </p>
      )}
    </div>
  );
}

export function YesNoPrompt({
  lang,
  value,
  onChange,
  yesLabel,
  noLabel,
  icon,
}: {
  lang: Lang;
  value: YesNoUnset;
  onChange: (next: 'yes' | 'no') => void;
  yesLabel: TrilingualText;
  noLabel: TrilingualText;
  icon: string;
}) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      <button
        type="button"
        onClick={() => onChange('yes')}
        className={`flex min-h-[54px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors rtl:text-right ${
          value === 'yes'
            ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary/40'
            : 'border-border bg-surface text-foreground hover:bg-muted/60'
        }`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${
            value === 'yes' ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
          }`}
        >
          <i className={icon} />
        </span>
        <span className="text-sm font-bold leading-snug">{zt(lang, yesLabel)}</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('no')}
        className={`flex min-h-[54px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors rtl:text-right ${
          value === 'no'
            ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary/40'
            : 'border-border bg-surface text-foreground hover:bg-muted/60'
        }`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${
            value === 'no' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          <i className="ri-skip-forward-line" />
        </span>
        <span className="text-sm font-semibold leading-snug">{zt(lang, noLabel)}</span>
      </button>
    </div>
  );
}

export function AmountInput({
  id,
  label,
  helper,
  value,
  currencyPrefix,
  onChange,
  placeholder = '0',
}: {
  id?: string;
  label: string;
  helper?: string;
  value: number;
  currencyPrefix?: string;
  onChange: (next: number) => void;
  placeholder?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface/65 p-3.5">
      <label htmlFor={id} className="noor-label mb-1 block text-xs font-bold text-foreground">
        {label}
      </label>
      {helper && (
        <p className="mb-2 text-[11px] leading-relaxed text-muted-foreground">{helper}</p>
      )}
      <div className="relative flex items-center">
        {currencyPrefix && (
          <span
            className="pointer-events-none absolute left-3 text-xs font-bold text-muted-foreground"
            dir="ltr"
          >
            {currencyPrefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={value > 0 ? value : ''}
          placeholder={placeholder}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            onChange(Number.isFinite(parsed) && parsed > 0 ? parsed : 0);
          }}
          className={`noor-input min-h-[46px] font-display text-base font-bold tabular-nums ${
            currencyPrefix ? 'pl-12' : ''
          }`}
          dir="ltr"
        />
      </div>
    </div>
  );
}
