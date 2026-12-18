import type { Lang } from '@/src/data/coreMeta';
import {
  formatZakatAmount,
  GOLD_NISAB_GRAMS,
  GOLD_NISAB_TOLA,
  SILVER_NISAB_GRAMS,
  SILVER_NISAB_TOLA,
  TOLA_TO_GRAMS,
  ZAKAT_CURRENCIES,
  type ZakatCalculationBreakdown,
  type ZakatCurrency,
  type ZakatFormState,
} from '@/src/lib/zakatEngine';
import { zt } from './zakatI18n';
import { StepHeader } from './ZakatShared';

export function ZakatNisabStep({
  lang,
  form,
  calc,
  fetchingRates,
  rateError,
  onChange,
  onCurrencyChange,
  onFetchRates,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  fetchingRates: boolean;
  rateError: string;
  onChange: (patch: Partial<ZakatFormState>) => void;
  onCurrencyChange: (nextCurrency: ZakatCurrency) => void;
  onFetchRates: () => void;
  totalSteps: number;
}) {
  const fmt = (val: number) => formatZakatAmount(val, form.currency);

  const goldDisplayValue =
    form.rateInputUnit === 'tola'
      ? Number((form.goldRatePerGram * TOLA_TO_GRAMS).toFixed(2))
      : Number(form.goldRatePerGram.toFixed(2));
  const silverDisplayValue =
    form.rateInputUnit === 'tola'
      ? Number((form.silverRatePerGram * TOLA_TO_GRAMS).toFixed(2))
      : Number(form.silverRatePerGram.toFixed(2));

  const handleRateEdit = (metal: 'gold' | 'silver', rawVal: string) => {
    const parsed = Number(rawVal);
    const safeVal = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    const perGram = form.rateInputUnit === 'tola' ? safeVal / TOLA_TO_GRAMS : safeVal;
    if (metal === 'gold') {
      onChange({ goldRatePerGram: perGram, rateMode: 'manual', rateSource: 'Manual local rate' });
    } else {
      onChange({ silverRatePerGram: perGram, rateMode: 'manual', rateSource: 'Manual local rate' });
    }
  };

  const title = zt(lang, {
    en: 'Choose Nisab & Market Rates',
    ur: 'نصاب اور سونے چاندی کے نرخ منتخب کریں',
    roman: 'Nisab aur sone chandi ke rate chunein',
  });
  const description = zt(lang, {
    en: 'Nisab is the minimum wealth threshold above which Zakat becomes due after one lunar year.',
    ur: 'نصاب وہ کم از کم حد ہے جس کے برابر یا زیادہ مال ایک قمری سال موجود رہنے پر زکوۃ فرض ہوتی ہے۔',
    roman: 'Nisab woh kam se kam had hai jis se zyada maal aik qamri saal rehne par Zakat farz hoti hai.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={2}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      {/* Currency Selector */}
      <div>
        <label htmlFor="zakat-currency-select" className="noor-label text-xs font-bold">
          {zt(lang, {
            en: 'Currency',
            ur: 'کرنسی منتخب کریں',
            roman: 'Currency chunein',
          })}
        </label>
        <select
          id="zakat-currency-select"
          value={form.currency}
          onChange={(e) => onCurrencyChange(e.target.value as ZakatCurrency)}
          className="noor-select min-h-[46px] text-sm font-semibold"
        >
          {ZAKAT_CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {lang === 'ur' ? c.nameUr : lang === 'roman' ? c.nameRoman : c.nameEn}
            </option>
          ))}
        </select>
      </div>

      {/* Nisab Choice Cards */}
      <div className="space-y-2.5">
        <p className="noor-label text-xs font-bold">
          {zt(lang, {
            en: 'Which Nisab standard do you want to follow?',
            ur: 'آپ کس نصاب کے مطابق حساب کرنا چاہتے ہیں؟',
            roman: 'Aap kis Nisab ke mutabiq hisab karna chahte hain?',
          })}
        </p>

        <button
          type="button"
          onClick={() => onChange({ nisabBasis: 'silver' })}
          className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors rtl:text-right ${
            form.nisabBasis === 'silver'
              ? 'border-primary bg-primary/10 ring-1 ring-primary/40'
              : 'border-border bg-surface hover:bg-muted/60'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-foreground">
              {zt(lang, {
                en: `Silver Nisab (${SILVER_NISAB_TOLA} Tola / ${SILVER_NISAB_GRAMS}g)`,
                ur: `چاندی کا نصاب (${SILVER_NISAB_TOLA} تولہ / ${SILVER_NISAB_GRAMS} گرام)`,
                roman: `Chandi ka Nisab (${SILVER_NISAB_TOLA} Tola / ${SILVER_NISAB_GRAMS}g)`,
              })}
            </span>
            <span className="font-display text-sm font-bold text-primary" dir="ltr">
              {calc.silverNisabThreshold > 0
                ? fmt(calc.silverNisabThreshold)
                : zt(lang, { en: 'Enter rate below', ur: 'نرخ نیچے درج کریں', roman: 'Rate neeche likhein' })}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            {zt(lang, {
              en: 'Widely followed in Hanafi jurisprudence for cash, savings, mixed assets, and trade inventory, as a lower threshold benefits more eligible recipients.',
              ur: 'نقدی، بینک بیلنس، کاروبار اور مخلوط اثاثوں کے لیے فقہِ حنفی میں چاندی کے نصاب کو ترجیح دی جاتی ہے تاکہ مستحقین کو زیادہ فائدہ پہنچے۔',
              roman: 'Naqdi, bank savings, karobar aur mixed maal ke liye Hanafi fiqah mein chandi ka Nisab tarjeeh pata hai.',
            })}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onChange({ nisabBasis: 'gold' })}
          className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors rtl:text-right ${
            form.nisabBasis === 'gold'
              ? 'border-primary bg-primary/10 ring-1 ring-primary/40'
              : 'border-border bg-surface hover:bg-muted/60'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-foreground">
              {zt(lang, {
                en: `Gold Nisab (${GOLD_NISAB_TOLA} Tola / ${GOLD_NISAB_GRAMS}g)`,
                ur: `سونے کا نصاب (${GOLD_NISAB_TOLA} تولہ / ${GOLD_NISAB_GRAMS} گرام)`,
                roman: `Sone ka Nisab (${GOLD_NISAB_TOLA} Tola / ${GOLD_NISAB_GRAMS}g)`,
              })}
            </span>
            <span className="font-display text-sm font-bold text-primary" dir="ltr">
              {calc.goldNisabThreshold > 0
                ? fmt(calc.goldNisabThreshold)
                : zt(lang, { en: 'Enter rate below', ur: 'نرخ نیچے درج کریں', roman: 'Rate neeche likhein' })}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            {zt(lang, {
              en: 'Followed by Shafi’i & many contemporary scholars (especially when holdings are primarily gold or benchmarked to gold purchasing power). Scholars differ between Gold and Silver Nisab.',
              ur: 'شافعی اور متعدد معاصر علماء سونے کے نصاب کو معیار بناتے ہیں (خصوصاً جب صرف سونا ہو)۔ علماء میں دونوں آراء موجود ہیں۔',
              roman: 'Shafi’i aur kai jadeed ulama sone ke Nisab ko mayar mante hain. Ulama mein dono rayein mojood hain.',
            })}
          </p>
        </button>
      </div>

      {/* Market Rate Block */}
      <div className="space-y-3 rounded-xl border border-border bg-surface/70 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-foreground">
            {zt(lang, {
              en: 'Gold & Silver Market Rates',
              ur: 'سونے اور چاندی کے موجودہ نرخ',
              roman: 'Sone aur chandi ke mojooda rate',
            })}
          </span>
          <span
            className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
              form.rateMode === 'live'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                : 'border-border bg-muted text-muted-foreground'
            }`}
          >
            {form.rateMode === 'live'
              ? zt(lang, { en: 'Live Spot Reference', ur: 'لائیو ریفرنس ریٹ', roman: 'Live Spot Rate' })
              : zt(lang, { en: 'Manual Local Rate', ur: 'دستی مقامی ریٹ', roman: 'Manual Local Rate' })}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onFetchRates}
            disabled={fetchingRates}
            className="noor-btn-primary min-h-[42px] px-3.5 py-2 text-xs font-semibold"
          >
            <i className={fetchingRates ? 'ri-loader-4-line animate-spin' : 'ri-refresh-line'} />
            <span>
              {fetchingRates
                ? zt(lang, { en: 'Checking live rate...', ur: 'ریٹ چیک ہو رہا ہے...', roman: 'Rate check ho raha hai...' })
                : zt(lang, { en: 'Fetch Live Spot Rate', ur: 'لائیو ریٹ حاصل کریں', roman: 'Live Rate Hasil Karein' })}
            </span>
          </button>

          <div className="flex rounded-lg border border-border bg-background p-0.5 text-xs">
            {(['tola', 'gram'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => onChange({ rateInputUnit: unit })}
                className={`min-h-[34px] cursor-pointer rounded-md px-3 font-semibold ${
                  form.rateInputUnit === unit
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {unit === 'tola'
                  ? zt(lang, { en: 'Per Tola', ur: 'فی تولہ', roman: 'Per Tola' })
                  : zt(lang, { en: 'Per Gram', ur: 'فی گرام', roman: 'Per Gram' })}
              </button>
            ))}
          </div>
        </div>

        {rateError && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-foreground">
            <i className="ri-alert-line mr-1.5 text-amber-500" />
            {rateError}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="rate-gold-input" className="noor-label text-[11px] font-semibold">
              {zt(lang, {
                en: `24K Gold Rate per ${form.rateInputUnit === 'tola' ? 'Tola' : 'Gram'} (${form.currency})`,
                ur: `۲۴ قیراط سونا فی ${form.rateInputUnit === 'tola' ? 'تولہ' : 'گرام'} (${form.currency})`,
                roman: `24K Sona per ${form.rateInputUnit === 'tola' ? 'Tola' : 'Gram'} (${form.currency})`,
              })}
            </label>
            <input
              id="rate-gold-input"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={goldDisplayValue > 0 ? goldDisplayValue : ''}
              placeholder="0"
              onChange={(e) => handleRateEdit('gold', e.target.value)}
              className="noor-input min-h-[46px] font-display text-base font-bold tabular-nums"
              dir="ltr"
            />
            {form.goldRatePerGram > 0 && (
              <p className="mt-1 text-[11px] text-muted-foreground" dir="ltr">
                {form.rateInputUnit === 'tola'
                  ? `${fmt(form.goldRatePerGram)} / gram`
                  : `${fmt(form.goldRatePerGram * TOLA_TO_GRAMS)} / tola (11.664g)`}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="rate-silver-input" className="noor-label text-[11px] font-semibold">
              {zt(lang, {
                en: `Silver Rate per ${form.rateInputUnit === 'tola' ? 'Tola' : 'Gram'} (${form.currency})`,
                ur: `چاندی فی ${form.rateInputUnit === 'tola' ? 'تولہ' : 'گرام'} (${form.currency})`,
                roman: `Chandi per ${form.rateInputUnit === 'tola' ? 'Tola' : 'Gram'} (${form.currency})`,
              })}
            </label>
            <input
              id="rate-silver-input"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={silverDisplayValue > 0 ? silverDisplayValue : ''}
              placeholder="0"
              onChange={(e) => handleRateEdit('silver', e.target.value)}
              className="noor-input min-h-[46px] font-display text-base font-bold tabular-nums"
              dir="ltr"
            />
            {form.silverRatePerGram > 0 && (
              <p className="mt-1 text-[11px] text-muted-foreground" dir="ltr">
                {form.rateInputUnit === 'tola'
                  ? `${fmt(form.silverRatePerGram)} / gram`
                  : `${fmt(form.silverRatePerGram * TOLA_TO_GRAMS)} / tola (11.664g)`}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
          {form.rateSource && (
            <p>
              <b>{zt(lang, { en: 'Source:', ur: 'ذریعہ:', roman: 'Zariya:' })}</b> {form.rateSource}
              {form.rateFetchedAt && form.rateMode !== 'manual'
                ? ` · ${new Date(form.rateFetchedAt).toLocaleString()}`
                : ''}
            </p>
          )}
          <p>
            {zt(lang, {
              en: 'Note: Local Sarafa / APGJSA retail rates in Pakistan can differ slightly from international spot prices. You can enter your city’s Sarafa rate anytime. Pakistan’s 1 Ramadan government bank-deduction Nisab applies specifically to statutory bank deductions.',
              ur: 'نوٹ: مقامی صرافہ بازار کے نرخ عالمی اسپاٹ ریٹ سے تھوڑے مختلف ہو سکتے ہیں، آپ اپنا مقامی ریٹ درج کر سکتے ہیں۔ نیز پاکستان کا سرکاری بینک نصاب صرف یکم رمضان کی سرکاری بینک کٹوتی کے لیے ہوتا ہے۔',
              roman: 'Note: Local Sarafa bazaar ke rate international rate se thode mukhtalif ho sakte hain, aap apna city rate bhi likh sakte hain. Pakistan ka 1 Ramadan bank Nisab sirf sarkari bank katoti ke liye hota hai.',
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
