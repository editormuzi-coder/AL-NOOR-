import { useState } from 'react';
import type { Lang } from '@/src/data/coreMeta';
import {
  clampNonNegative,
  clampPercent,
  fetchLiveFxRates,
  FOREIGN_CASH_CURRENCIES,
  formatZakatAmount,
  GOLD_PURITY_FACTORS,
  makeDefaultForeignCashItem,
  makeDefaultGoldItem,
  resolveFxRateToPrimary,
  toGrams,
  type ZakatCalculationBreakdown,
  type ZakatFormState,
  type ZakatGoldItem,
  type ZakatGoldPurity,
  type ZakatWeightUnit,
} from '@/src/lib/zakatEngine';
import { zt } from './zakatI18n';
import { AmountInput, StepHeader, YesNoPrompt } from './ZakatShared';

export function ZakatGoldStep({
  lang,
  form,
  calc,
  onChange,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  onChange: (patch: Partial<ZakatFormState>) => void;
  totalSteps: number;
}) {
  const fmt = (val: number) => formatZakatAmount(val, form.currency);

  const updateItem = (id: string, patch: Partial<ZakatGoldItem>) => {
    onChange({
      goldItems: form.goldItems.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    });
  };

  const addItem = () => {
    const nextId = `gold-${Date.now()}`;
    onChange({
      hasGold: 'yes',
      goldItems: [...form.goldItems, makeDefaultGoldItem(nextId)],
    });
  };

  const removeItem = (id: string) => {
    if (form.goldItems.length <= 1) {
      onChange({ goldItems: [makeDefaultGoldItem('gold-1')] });
      return;
    }
    onChange({ goldItems: form.goldItems.filter((it) => it.id !== id) });
  };

  const title = zt(lang, {
    en: 'Do you own any gold?',
    ur: 'کیا آپ کے پاس سونا موجود ہے؟',
    roman: 'Kya aap ke paas sona mojood hai?',
  });
  const description = zt(lang, {
    en: 'Include bangles, rings, necklaces, gold coins, or biscuits. You can add items with different karats.',
    ur: 'چوڑیاں، انگوٹھی، ہار، سونے کے سکے یا بسکٹ شامل کریں۔ آپ مختلف قیراط والے آئٹم علیحدہ درج کر سکتے ہیں۔',
    roman: 'Chooriyan, anguthi, haar, sikke ya biscuit shamil karein. Mukhtalif karat ke items alag likh sakte hain.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={3}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasGold}
        onChange={(next) => onChange({ hasGold: next })}
        icon="ri-vip-diamond-line"
        yesLabel={{
          en: 'Yes, I own gold',
          ur: 'جی ہاں، میرے پاس سونا ہے',
          roman: 'Ji haan, mere paas sona hai',
        }}
        noLabel={{
          en: "I don't have gold",
          ur: 'میرے پاس سونا نہیں ہے',
          roman: 'Mere paas sona nahi hai',
        }}
      />

      {form.hasGold === 'yes' && (
        <div className="space-y-4 pt-1">
          {/* Personal-use jewellery ruling selector */}
          <div className="space-y-2 rounded-xl border border-border bg-surface/70 p-3.5">
            <p className="text-xs font-bold text-foreground">
              {zt(lang, {
                en: 'Personal-use Gold Jewellery Rule (Scholarly Position)',
                ur: 'ذاتی استعمال کے سونے کے زیورات کا شرعی حکم',
                roman: 'Zaati istemal ke sone ke zewar ka sharai hukum',
              })}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onChange({ goldPersonalJewelleryRuling: 'include-hanafi' })}
                className={`cursor-pointer rounded-lg border p-2.5 text-left text-xs transition-colors rtl:text-right ${
                  form.goldPersonalJewelleryRuling === 'include-hanafi'
                    ? 'border-primary bg-primary/10 font-bold text-foreground'
                    : 'border-border bg-background text-muted-foreground'
                }`}
              >
                <div>
                  {zt(lang, {
                    en: 'Include worn jewellery (Hanafi)',
                    ur: 'ذاتی زیورات پر زکوۃ شامل (حنفی)',
                    roman: 'Zaati zewar shamil karein (Hanafi)',
                  })}
                </div>
                <p className="mt-0.5 text-[11px] font-normal text-muted-foreground">
                  {zt(lang, {
                    en: 'All gold jewellery is Zakatable.',
                    ur: 'ہر قسم کے سونے کے زیورات پر زکوۃ واجب ہے۔',
                    roman: 'Har tarah ke sone ke zewar par Zakat wajib hai.',
                  })}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onChange({ goldPersonalJewelleryRuling: 'exclude-majority' })}
                className={`cursor-pointer rounded-lg border p-2.5 text-left text-xs transition-colors rtl:text-right ${
                  form.goldPersonalJewelleryRuling === 'exclude-majority'
                    ? 'border-primary bg-primary/10 font-bold text-foreground'
                    : 'border-border bg-background text-muted-foreground'
                }`}
              >
                <div>
                  {zt(lang, {
                    en: 'Exempt worn jewellery (Majority / Jumhur)',
                    ur: 'ذاتی استعمال کے زیورات مستثنیٰ (جمہور)',
                    roman: 'Rozmarra zewar maaf (Jamhoor)',
                  })}
                </div>
                <p className="mt-0.5 text-[11px] font-normal text-muted-foreground">
                  {zt(lang, {
                    en: 'Only bars/saved/hoarded gold is Zakatable.',
                    ur: 'صرف بسکٹ یا محفوظ سونے پر زکوۃ۔',
                    roman: 'Sirf biscuit ya rakha hua sona shamil.',
                  })}
                </p>
              </button>
            </div>
          </div>

          {/* Multiple Gold Items */}
          <div className="space-y-3">
            {form.goldItems.map((item, idx) => {
              const pureGrams =
                item.inputMode === 'value'
                  ? form.goldRatePerGram > 0
                    ? clampNonNegative(item.directValue) / form.goldRatePerGram
                    : 0
                  : item.purity === 'other'
                    ? item.customPurityPercent !== null
                      ? toGrams(item.weight, item.unit) * (clampPercent(item.customPurityPercent) / 100)
                      : 0
                    : toGrams(item.weight, item.unit) * (GOLD_PURITY_FACTORS[item.purity] ?? 1);
              const itemVal =
                item.inputMode === 'value'
                  ? clampNonNegative(item.directValue)
                  : pureGrams * form.goldRatePerGram;
              const isExemptItem =
                item.category === 'jewellery-personal' &&
                form.goldPersonalJewelleryRuling === 'exclude-majority';

              return (
                <div
                  key={item.id}
                  className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-primary">
                      {zt(lang, {
                        en: `Gold Item ${idx + 1}`,
                        ur: `سونے کا آئٹم ${idx + 1}`,
                        roman: `Sone ka Item ${idx + 1}`,
                      })}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="flex rounded-lg border border-border bg-background p-0.5 text-[11px]">
                        {(['weight', 'value'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => updateItem(item.id, { inputMode: m })}
                            className={`min-h-[30px] cursor-pointer rounded-md px-2.5 font-semibold ${
                              item.inputMode === m
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground'
                            }`}
                          >
                            {m === 'weight'
                              ? zt(lang, { en: 'Weight', ur: 'وزن', roman: 'Wazan' })
                              : zt(lang, { en: 'Value', ur: 'قیمت', roman: 'Qeemat' })}
                          </button>
                        ))}
                      </div>
                      {form.goldItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="min-h-[32px] cursor-pointer rounded-lg border border-border px-2 text-xs text-muted-foreground hover:text-destructive"
                          aria-label="Remove gold item"
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="noor-label text-[11px]">
                        {zt(lang, {
                          en: 'Item Name (optional)',
                          ur: 'نام (اختیاری مثلاً چوڑیاں)',
                          roman: 'Naam (ikhtiyari maslan chooriyan)',
                        })}
                      </label>
                      <input
                        type="text"
                        value={item.label}
                        placeholder={zt(lang, {
                          en: 'e.g. Necklace or Bangles',
                          ur: 'مثلاً ہار یا چوڑیاں',
                          roman: 'e.g. Haar ya Chooriyan',
                        })}
                        onChange={(e) => updateItem(item.id, { label: e.target.value })}
                        className="noor-input min-h-[44px] text-xs"
                      />
                    </div>
                    <div>
                      <label className="noor-label text-[11px]">
                        {zt(lang, {
                          en: 'Gold Type',
                          ur: 'سونے کی نوعیت',
                          roman: 'Sone ki Qisam',
                        })}
                      </label>
                      <select
                        value={item.category}
                        onChange={(e) =>
                          updateItem(item.id, {
                            category: e.target.value as ZakatGoldItem['category'],
                          })
                        }
                        className="noor-select min-h-[44px] text-xs font-semibold"
                      >
                        <option value="jewellery-personal">
                          {zt(lang, {
                            en: 'Personal-use jewellery',
                            ur: 'ذاتی استعمال کے زیورات',
                            roman: 'Zaati istemal ka zewar',
                          })}
                        </option>
                        <option value="investment-hoarded">
                          {zt(lang, {
                            en: 'Gold bar / coin / stored savings',
                            ur: 'سونے کا بسکٹ / سکہ / محفوظ ذخیرہ',
                            roman: 'Gold biscuit / sikka / bachat',
                          })}
                        </option>
                      </select>
                    </div>
                  </div>

                  {item.inputMode === 'weight' ? (
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div>
                        <label className="noor-label text-[11px]">
                          {zt(lang, { en: 'Weight', ur: 'وزن', roman: 'Wazan' })}
                        </label>
                        <input
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={item.weight > 0 ? item.weight : ''}
                          placeholder="0"
                          onChange={(e) =>
                            updateItem(item.id, {
                              weight: clampNonNegative(e.target.value),
                            })
                          }
                          className="noor-input min-h-[46px] font-display text-sm font-bold tabular-nums"
                          dir="ltr"
                        />
                      </div>

                      <div>
                        <label className="noor-label text-[11px]">
                          {zt(lang, { en: 'Unit', ur: 'اکائی', roman: 'Unit' })}
                        </label>
                        <select
                          value={item.unit}
                          onChange={(e) =>
                            updateItem(item.id, { unit: e.target.value as ZakatWeightUnit })
                          }
                          className="noor-select min-h-[46px] text-xs font-semibold"
                        >
                          <option value="tola">
                            {zt(lang, { en: 'Tola (11.664g)', ur: 'تولہ (11.664g)', roman: 'Tola (11.664g)' })}
                          </option>
                          <option value="grams">
                            {zt(lang, { en: 'Grams (g)', ur: 'گرام (g)', roman: 'Grams (g)' })}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="noor-label text-[11px]">
                          {zt(lang, { en: 'Purity (Karat)', ur: 'خالصیت (قیراط)', roman: 'Purity (Karat)' })}
                        </label>
                        <select
                          value={item.purity}
                          onChange={(e) => {
                            const nextPurity = e.target.value as ZakatGoldPurity;
                            updateItem(item.id, {
                              purity: nextPurity,
                              customPurityPercent: nextPurity === 'other' ? item.customPurityPercent : null,
                            });
                          }}
                          className="noor-select min-h-[46px] text-xs font-semibold"
                        >
                          <option value="24K">24K (100%)</option>
                          <option value="22K">22K (91.7%)</option>
                          <option value="21K">21K (87.5%)</option>
                          <option value="18K">18K (75.0%)</option>
                          <option value="other">
                            {zt(lang, {
                              en: 'Other / Not sure',
                              ur: 'دیگر / معلوم نہیں',
                              roman: 'Deegar / Maloom nahi',
                            })}
                          </option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <AmountInput
                      label={zt(lang, {
                        en: `Current Market Value (${form.currency})`,
                        ur: `موجودہ مارکیٹ قیمت (${form.currency})`,
                        roman: `Mojooda Market Qeemat (${form.currency})`,
                      })}
                      value={item.directValue}
                      currencyPrefix={form.currency === 'PKR' ? 'Rs.' : form.currency}
                      onChange={(val) => updateItem(item.id, { directValue: val })}
                    />
                  )}

                  {item.inputMode === 'weight' && item.purity === 'other' && (
                    <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                      <label className="noor-label text-[11px]">
                        {zt(lang, {
                          en: 'Purity % (if known — leave blank if unsure and switch to Value mode)',
                          ur: 'خالصیت فیصد (اگر معلوم ہو — بصورتِ دیگر قیمت درج کریں)',
                          roman: 'Purity % (agar maloom ho — warna Value mode par qeemat likhein)',
                        })}
                      </label>
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={100}
                        step="any"
                        value={item.customPurityPercent ?? ''}
                        placeholder={zt(lang, { en: 'Not sure', ur: 'معلوم نہیں', roman: 'Maloom nahi' })}
                        onChange={(e) => {
                          const v = e.target.value.trim();
                          updateItem(item.id, {
                            customPurityPercent: v === '' ? null : clampPercent(v),
                          });
                        }}
                        className="noor-input min-h-[42px] text-xs tabular-nums"
                        dir="ltr"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2 text-xs">
                    <span className="text-muted-foreground">
                      {zt(lang, {
                        en: `Pure 24K equivalent: ${pureGrams.toFixed(2)}g`,
                        ur: `خالص ۲۴ قیراط وزن: ${pureGrams.toFixed(2)} گرام`,
                        roman: `Khalis 24K wazan: ${pureGrams.toFixed(2)}g`,
                      })}
                    </span>
                    <span className="font-bold text-foreground" dir="ltr">
                      {isExemptItem
                        ? `${fmt(itemVal)} (${zt(lang, { en: 'Exempt', ur: 'مستثنیٰ', roman: 'Maaf' })})`
                        : fmt(itemVal)}
                    </span>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={addItem}
              className="noor-btn-ghost min-h-[46px] w-full justify-center border border-dashed border-primary/50 text-xs font-bold text-primary"
            >
              <i className="ri-add-circle-line text-base" />
              <span>
                {zt(lang, {
                  en: 'Add Another Gold Item (e.g., different karat)',
                  ur: 'ایک اور سونے کا آئٹم شامل کریں',
                  roman: 'Aik aur sone ka item shamil karein',
                })}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: 'Total Zakatable Gold',
                ur: 'کل قابلِ زکوۃ سونا',
                roman: 'Kul Zakatable Sona',
              })}
            </span>
            <span className="text-primary" dir="ltr">
              {calc.goldZakatablePureGrams.toFixed(2)}g · {fmt(calc.goldZakatableValue)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatSilverStep({
  lang,
  form,
  calc,
  onChange,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  onChange: (patch: Partial<ZakatFormState>) => void;
  totalSteps: number;
}) {
  const fmt = (val: number) => formatZakatAmount(val, form.currency);
  const title = zt(lang, {
    en: 'Do you own any silver?',
    ur: 'کیا آپ کے پاس چاندی موجود ہے؟',
    roman: 'Kya aap ke paas chandi mojood hai?',
  });
  const description = zt(lang, {
    en: 'Include silver jewellery, coins, bars, or utensils. Enter weight in grams/tola or total market value.',
    ur: 'چاندی کے زیورات، سکے، برتن یا بسکٹ شامل کریں۔ وزن یا براہِ راست قیمت درج کریں۔',
    roman: 'Chandi ke zewar, sikke, bartan ya biscuit shamil karein.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={4}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasSilver}
        onChange={(next) => onChange({ hasSilver: next })}
        icon="ri-coin-line"
        yesLabel={{
          en: 'Yes, I own silver',
          ur: 'جی ہاں، میرے پاس چاندی ہے',
          roman: 'Ji haan, mere paas chandi hai',
        }}
        noLabel={{
          en: "I don't have silver",
          ur: 'میرے پاس چاندی نہیں ہے',
          roman: 'Mere paas chandi nahi hai',
        }}
      />

      {form.hasSilver === 'yes' && (
        <div className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground">
              {zt(lang, { en: 'Silver Entry Mode', ur: 'اندراج کا طریقہ', roman: 'Entry ka Tariqa' })}
            </span>
            <div className="flex rounded-lg border border-border bg-background p-0.5 text-xs">
              {(['weight', 'value'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChange({ silverInputMode: m })}
                  className={`min-h-[34px] cursor-pointer rounded-md px-3 font-semibold ${
                    form.silverInputMode === m
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  {m === 'weight'
                    ? zt(lang, { en: 'By Weight', ur: 'وزن سے', roman: 'Wazan se' })
                    : zt(lang, { en: 'By Value', ur: 'قیمت سے', roman: 'Qeemat se' })}
                </button>
              ))}
            </div>
          </div>

          {form.silverInputMode === 'weight' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="noor-label text-[11px]">
                  {zt(lang, { en: 'Silver Weight', ur: 'چاندی کا وزن', roman: 'Chandi ka Wazan' })}
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={form.silverWeight > 0 ? form.silverWeight : ''}
                  placeholder="0"
                  onChange={(e) => onChange({ silverWeight: clampNonNegative(e.target.value) })}
                  className="noor-input min-h-[46px] font-display text-base font-bold tabular-nums"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="noor-label text-[11px]">
                  {zt(lang, { en: 'Unit', ur: 'اکائی', roman: 'Unit' })}
                </label>
                <select
                  value={form.silverUnit}
                  onChange={(e) => onChange({ silverUnit: e.target.value as ZakatWeightUnit })}
                  className="noor-select min-h-[46px] text-xs font-semibold"
                >
                  <option value="tola">
                    {zt(lang, { en: 'Tola (11.664g)', ur: 'تولہ (11.664g)', roman: 'Tola (11.664g)' })}
                  </option>
                  <option value="grams">
                    {zt(lang, { en: 'Grams (g)', ur: 'گرام (g)', roman: 'Grams (g)' })}
                  </option>
                </select>
              </div>
            </div>
          ) : (
            <AmountInput
              label={zt(lang, {
                en: `Total Silver Market Value (${form.currency})`,
                ur: `چاندی کی کل قیمت (${form.currency})`,
                roman: `Chandi ki Kul Qeemat (${form.currency})`,
              })}
              value={form.silverDirectValue}
              currencyPrefix={form.currency === 'PKR' ? 'Rs.' : form.currency}
              onChange={(val) => onChange({ silverDirectValue: val })}
            />
          )}

          {form.goldPersonalJewelleryRuling === 'exclude-majority' && (
            <label className="flex min-h-[40px] cursor-pointer items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={form.silverIsPersonalJewellery}
                onChange={(e) => onChange({ silverIsPersonalJewellery: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              <span>
                {zt(lang, {
                  en: 'This is everyday worn personal jewellery (exempt under selected Majority ruling)',
                  ur: 'یہ روزمرہ ذاتی استعمال کے زیورات ہیں (منتخب جمہور قول کے مطابق مستثنیٰ)',
                  roman: 'Yeh rozmarra zaati zewar hai (chune hue Jamhoor qaul ke mutabiq maaf)',
                })}
              </span>
            </label>
          )}

          <div className="flex items-center justify-between border-t border-border/50 pt-2 text-xs font-bold">
            <span className="text-muted-foreground">{calc.silverGrams.toFixed(2)} g</span>
            <span className="text-primary" dir="ltr">{fmt(calc.silverZakatableValue)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatCashStep({
  lang,
  form,
  calc,
  onChange,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  onChange: (patch: Partial<ZakatFormState>) => void;
  totalSteps: number;
}) {
  const [fetchingFx, setFetchingFx] = useState(false);
  const [fxMsg, setFxMsg] = useState('');
  const fmt = (val: number) => formatZakatAmount(val, form.currency);
  const prefix = form.currency === 'PKR' ? 'Rs.' : form.currency;

  const handleFetchFx = async () => {
    setFetchingFx(true);
    setFxMsg('');
    const res = await fetchLiveFxRates();
    setFetchingFx(false);
    if (res.ok) {
      onChange({
        fxRatesPerUsd: res.fxRatesPerUsd,
        fxFetchedAt: res.fetchedAt,
        fxSource: res.source,
      });
    } else {
      setFxMsg(lang === 'ur' ? res.messageUr : lang === 'roman' ? res.messageRoman : res.messageEn);
    }
  };

  const title = zt(lang, {
    en: 'Do you have cash or bank savings?',
    ur: 'کیا آپ کے پاس نقد رقم یا بینک بیلنس ہے؟',
    roman: 'Kya aap ke paas naqd raqam ya bank balance hai?',
  });
  const description = zt(lang, {
    en: 'Enter money kept at home, bank balances, mobile wallets, or foreign currency held on your Zakat date.',
    ur: 'گھر میں رکھی نقدی، بینک اکاؤنٹس، موبائل والٹ یا غیر ملکی کرنسی کی رقم درج کریں۔',
    roman: 'Ghar par rakha cash, bank account, mobile wallet ya foreign currency darj karein.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={5}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasCash}
        onChange={(next) => onChange({ hasCash: next })}
        icon="ri-wallet-3-line"
        yesLabel={{
          en: 'Yes, I have cash or savings',
          ur: 'جی ہاں، نقدی یا بینک بیلنس ہے',
          roman: 'Ji haan, cash ya savings hai',
        }}
        noLabel={{
          en: "I don't have cash/savings",
          ur: 'نقدی یا بچت نہیں ہے',
          roman: 'Cash ya savings nahi hai',
        }}
      />

      {form.hasCash === 'yes' && (
        <div className="space-y-3.5 pt-1">
          <div className="grid gap-3 sm:grid-cols-2">
            <AmountInput
              id="cash-home"
              label={zt(lang, { en: 'Cash at Home', ur: 'گھر میں نقد رقم', roman: 'Ghar mein Cash' })}
              value={form.cashAtHome}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ cashAtHome: val })}
            />
            <AmountInput
              id="cash-bank"
              label={zt(lang, {
                en: 'Bank Accounts (Principal)',
                ur: 'بینک اکاؤنٹس (اصل رقم)',
                roman: 'Bank Accounts (Asal Raqam)',
              })}
              value={form.cashInBank}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ cashInBank: val })}
            />
          </div>

          <AmountInput
            id="cash-other"
            label={zt(lang, {
              en: 'Other Savings / Digital Wallets / Prize Bonds / Received Committees',
              ur: 'دیگر بچت / موبائل والٹ / پرائز بانڈ / موصول شدہ کمیٹی',
              roman: 'Deegar bachat / Easypaisa-JazzCash / Prize Bonds / Committee',
            })}
            value={form.otherSavings}
            currencyPrefix={prefix}
            onChange={(val) => onChange({ otherSavings: val })}
          />

          {/* Foreign Currency Block */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-foreground">
                {zt(lang, {
                  en: 'Foreign Currency Held (USD, SAR, AED, GBP, etc.)',
                  ur: 'غیر ملکی کرنسی (ڈالر، ریال، درہم، پاؤنڈ وغیرہ)',
                  roman: 'Foreign Currency (USD, SAR, AED, GBP waghaira)',
                })}
              </span>
              <button
                type="button"
                onClick={handleFetchFx}
                disabled={fetchingFx}
                className="noor-btn-ghost min-h-[34px] border border-border px-2.5 text-[11px] font-semibold text-primary"
              >
                <i className={fetchingFx ? 'ri-loader-4-line animate-spin' : 'ri-exchange-dollar-line'} />
                <span>
                  {zt(lang, { en: 'Refresh FX Rates', ur: 'لائیو ریٹ اپڈیٹ', roman: 'Live FX Update' })}
                </span>
              </button>
            </div>

            {fxMsg && (
              <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-foreground">
                {fxMsg}
              </p>
            )}

            {form.foreignCashItems.map((fx) => {
              const resolved = resolveFxRateToPrimary(
                fx.currency,
                form.currency,
                form.fxRatesPerUsd,
                fx.manualRateToPrimary
              );
              const converted = resolved.rate !== null ? fx.amount * resolved.rate : 0;
              return (
                <div key={fx.id} className="space-y-2 rounded-lg border border-border bg-background/60 p-3">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div>
                      <label className="noor-label text-[10px]">
                        {zt(lang, { en: 'Currency', ur: 'کرنسی', roman: 'Currency' })}
                      </label>
                      <select
                        value={fx.currency}
                        onChange={(e) =>
                          onChange({
                            foreignCashItems: form.foreignCashItems.map((it) =>
                              it.id === fx.id ? { ...it, currency: e.target.value } : it
                            ),
                          })
                        }
                        className="noor-select min-h-[42px] text-xs font-semibold"
                      >
                        {FOREIGN_CASH_CURRENCIES.map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="noor-label text-[10px]">
                        {zt(lang, { en: 'Amount', ur: 'رقم', roman: 'Raqam' })}
                      </label>
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={fx.amount > 0 ? fx.amount : ''}
                        placeholder="0"
                        onChange={(e) =>
                          onChange({
                            foreignCashItems: form.foreignCashItems.map((it) =>
                              it.id === fx.id
                                ? { ...it, amount: clampNonNegative(e.target.value) }
                                : it
                            ),
                          })
                        }
                        className="noor-input min-h-[42px] font-display text-sm font-bold tabular-nums"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="noor-label text-[10px]">
                        {zt(lang, {
                          en: `Rate (1 ${fx.currency} = ? ${form.currency})`,
                          ur: `ریٹ (1 ${fx.currency} = ${form.currency})`,
                          roman: `Rate (1 ${fx.currency} = ${form.currency})`,
                        })}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={
                            fx.manualRateToPrimary !== null
                              ? fx.manualRateToPrimary
                              : resolved.rate !== null
                                ? Number(resolved.rate.toFixed(2))
                                : ''
                          }
                          placeholder={zt(lang, { en: 'Rate', ur: 'ریٹ', roman: 'Rate' })}
                          onChange={(e) => {
                            const raw = e.target.value.trim();
                            const num = Number(raw);
                            onChange({
                              foreignCashItems: form.foreignCashItems.map((it) =>
                                it.id === fx.id
                                  ? {
                                      ...it,
                                      manualRateToPrimary:
                                        raw === '' ? null : Number.isFinite(num) && num > 0 ? num : null,
                                    }
                                  : it
                              ),
                            });
                          }}
                          className="noor-input min-h-[42px] text-xs tabular-nums"
                          dir="ltr"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              foreignCashItems: form.foreignCashItems.filter((it) => it.id !== fx.id),
                            })
                          }
                          className="min-h-[42px] cursor-pointer rounded-lg border border-border px-2 text-muted-foreground hover:text-destructive"
                          aria-label="Remove currency row"
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>
                      {resolved.source === 'missing'
                        ? zt(lang, {
                            en: 'Rate needed to convert',
                            ur: 'تبدیل کرنے کے لیے ریٹ درج کریں',
                            roman: 'Convert karne ke liye rate likhein',
                          })
                        : `${resolved.source === 'live' ? 'Live FX' : 'Manual FX'}`}
                    </span>
                    <span className="font-bold text-foreground" dir="ltr">
                      {fmt(converted)}
                    </span>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() =>
                onChange({
                  foreignCashItems: [
                    ...form.foreignCashItems,
                    makeDefaultForeignCashItem(`fx-${Date.now()}`),
                  ],
                })
              }
              className="noor-btn-ghost min-h-[42px] w-full justify-center border border-dashed border-border text-xs font-semibold text-primary"
            >
              <i className="ri-add-line" />
              <span>
                {zt(lang, {
                  en: 'Add Foreign Currency',
                  ur: 'غیر ملکی کرنسی شامل کریں',
                  roman: 'Foreign Currency Shamil Karein',
                })}
              </span>
            </button>
          </div>

          {/* Bank Interest Kept Separate */}
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-3.5">
            <AmountInput
              id="bank-interest-excluded"
              label={zt(lang, {
                en: 'Conventional Bank Interest (Excluded from Zakat)',
                ur: 'بینک کا سود (زکوۃ سے علیحدہ — شامل نہیں کیا جائے گا)',
                roman: 'Bank ka Sood (Zakat se alag — shamil nahi hoga)',
              })}
              helper={zt(lang, {
                en: 'Islamic scholars instruct excluding conventional bank interest from Zakatable wealth; give all unlawful interest to charity without Zakat reward.',
                ur: 'شرعی اصول کے مطابق بینک کا سودی منافع قابلِ زکوۃ مالیت میں شامل نہیں کیا جاتا بلکہ بغیر ثواب کی نیت کے صدقہ کر دینا واجب ہے۔',
                roman: 'Sharai usool ke mutabiq bank sood Zakat ke maal mein shamil nahi hota balkay baghair sawab ki niyat ke sadqa kar dena wajib hai.',
              })}
              value={form.bankInterestExcluded}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ bankInterestExcluded: val })}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: 'Total Zakatable Cash & Savings',
                ur: 'کل قابلِ زکوۃ نقدی و بچت',
                roman: 'Kul Zakatable Cash & Savings',
              })}
            </span>
            <span className="text-primary" dir="ltr">{fmt(calc.totalCashValue)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatBusinessStep({
  lang,
  form,
  calc,
  onChange,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  onChange: (patch: Partial<ZakatFormState>) => void;
  totalSteps: number;
}) {
  const fmt = (val: number) => formatZakatAmount(val, form.currency);
  const prefix = form.currency === 'PKR' ? 'Rs.' : form.currency;

  const title = zt(lang, {
    en: 'Do you own a business or shop?',
    ur: 'کیا آپ کا کوئی کاروبار یا دکان ہے؟',
    roman: 'Kya aap ka koi karobar ya dukaan hai?',
  });
  const description = zt(lang, {
    en: 'Include only goods meant for sale, business cash, and expected payments owed to the business. Exclude shop furniture, buildings, and machinery.',
    ur: 'صرف فروخت کے لیے رکھا تجارتی مال، کاروباری نقدی اور ملنے والی رقم درج کریں۔ دکان کی عمارت، شیلف یا مشینری شامل نہ کریں۔',
    roman: 'Sirf bechne wala maal, karobari cash aur milne wali raqam likhein. Dukaan ki building ya machinery shamil na karein.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={6}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasBusiness}
        onChange={(next) => onChange({ hasBusiness: next })}
        icon="ri-store-2-line"
        yesLabel={{
          en: 'Yes, I own a business or partnership',
          ur: 'جی ہاں، میرا کاروبار یا شراکت ہے',
          roman: 'Ji haan, mera karobar ya hissadari hai',
        }}
        noLabel={{
          en: "I don't own a business",
          ur: 'میرا کوئی کاروبار نہیں ہے',
          roman: 'Mera koi karobar nahi hai',
        }}
      />

      {form.hasBusiness === 'yes' && (
        <div className="space-y-3.5 pt-1">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface/65 p-3.5">
              <label htmlFor="biz-share" className="noor-label text-xs font-bold">
                {zt(lang, {
                  en: 'Your Ownership Share (%)',
                  ur: 'کاروبار میں آپ کا حصہ (٪)',
                  roman: 'Karobar mein Aap ka Hissa (%)',
                })}
              </label>
              <p className="mb-2 text-[11px] text-muted-foreground">
                {zt(lang, {
                  en: 'Keep 100% if sole owner, or enter your % share in a partnership.',
                  ur: 'اکیلے مالک ہوں تو ۱۰۰٪ رہنے دیں، شراکت میں اپنا فیصد لکھیں۔',
                  roman: 'Akele malik hon to 100% rakhein, partnership mein apna % likhein.',
                })}
              </p>
              <input
                id="biz-share"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                value={form.businessOwnershipPercent}
                onChange={(e) =>
                  onChange({ businessOwnershipPercent: clampPercent(e.target.value, 100) })
                }
                className="noor-input min-h-[46px] font-display text-base font-bold tabular-nums"
                dir="ltr"
              />
            </div>

            <div className="rounded-xl border border-border bg-surface/65 p-3.5">
              <label htmlFor="biz-val-method" className="noor-label text-xs font-bold">
                {zt(lang, {
                  en: 'Stock Valuation Method',
                  ur: 'مالِ تجارت کی قیمت لگانے کا طریقہ',
                  roman: 'Maal-e-Tijarat ki Qeemat ka Tariqa',
                })}
              </label>
              <p className="mb-2 text-[11px] text-muted-foreground">
                {zt(lang, {
                  en: 'Most scholars value stock at current selling price on your Zakat date.',
                  ur: 'جمہور و احناف کے نزدیک زکوۃ کے دن کی موجودہ فروخت کی قیمت معتبر ہے۔',
                  roman: 'Zyadatar ulama ke nazdeek Zakat ke din ki market selling price li jati hai.',
                })}
              </p>
              <select
                id="biz-val-method"
                value={form.businessValuationMethod}
                onChange={(e) =>
                  onChange({
                    businessValuationMethod: e.target.value as ZakatFormState['businessValuationMethod'],
                  })
                }
                className="noor-select min-h-[46px] text-xs font-semibold"
              >
                <option value="selling-price">
                  {zt(lang, {
                    en: 'Current selling / market price (Standard)',
                    ur: 'موجودہ فروخت کی قیمت (معیاری)',
                    roman: 'Mojooda selling / market price (Standard)',
                  })}
                </option>
                <option value="wholesale-cost">
                  {zt(lang, {
                    en: 'Wholesale replacement cost',
                    ur: 'تھوک / خریداری کی موجودہ لاگت',
                    roman: 'Wholesale replacement cost',
                  })}
                </option>
              </select>
            </div>
          </div>

          <AmountInput
            id="biz-stock"
            label={zt(lang, {
              en: 'Products in your shop that you intend to sell',
              ur: 'دکان یا گودام میں فروخت کے لیے موجود سامان',
              roman: 'Dukaan mein bechne ke liye mojood saman',
            })}
            helper={zt(lang, {
              en: 'Do NOT include shop furniture, counters, freezers, AC, vehicles, or machinery.',
              ur: 'دکان کی عمارت، فرنیچر، فریزر، گاڑیاں یا مشینری شامل نہ کریں۔',
              roman: 'Dukaan ki building, furniture, freezer, gadiyan ya machinery shamil na karein.',
            })}
            value={form.businessGoodsForSale}
            currencyPrefix={prefix}
            onChange={(val) => onChange({ businessGoodsForSale: val })}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <AmountInput
              id="biz-cash"
              label={zt(lang, {
                en: 'Business Cash / Till / Business Bank',
                ur: 'کاروباری نقدی / گلہ / کاروباری بینک',
                roman: 'Karobari Cash / Galla / Bank',
              })}
              value={form.businessCash}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ businessCash: val })}
            />
            <AmountInput
              id="biz-recv"
              label={zt(lang, {
                en: 'Expected Customer Payments Owed',
                ur: 'گاہکوں کے ذمے واجب الوصول رقم',
                roman: 'Customers se Milne Wali Raqam',
              })}
              value={form.businessReceivables}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ businessReceivables: val })}
            />
          </div>

          <AmountInput
            id="biz-payables"
            label={zt(lang, {
              en: 'Business Debts / Supplier Bills Currently Due',
              ur: 'کاروباری واجبات / سپلائرز کا ادھار (منہا ہو گا)',
              roman: 'Karobari Qarz / Suppliers ke Bills (minus honge)',
            })}
            helper={zt(lang, {
              en: 'Automatically deducted once from your share — do not enter these again in the Debts step.',
              ur: 'یہ رقم خودکار آپ کے کاروباری حصے سے منہا ہو گی — قرض والے مرحلے میں دوبارہ نہ لکھیں۔',
              roman: 'Yeh khud-ba-khud minus hogi — Qarz wale marhalay mein dobara na likhein.',
            })}
            value={form.businessPayables}
            currencyPrefix={prefix}
            onChange={(val) => onChange({ businessPayables: val })}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: `Your ${form.businessOwnershipPercent}% Share (Assets − Payables)`,
                ur: `آپ کا ${form.businessOwnershipPercent}٪ کاروباری حصہ`,
                roman: `Aap ka ${form.businessOwnershipPercent}% Hissa`,
              })}
            </span>
            <span className="text-primary" dir="ltr">
              {fmt(Math.max(0, calc.businessZakatableAssets - calc.businessShareOfPayables))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
