import type { Lang } from '@/src/data/coreMeta';
import {
  clampNonNegative,
  clampPercent,
  formatZakatAmount,
  makeDefaultPropertyItem,
  makeDefaultReceivableItem,
  type AgriIrrigationType,
  type LivestockType,
  type MutualFundZakatType,
  type PropertyPurpose,
  type ProvidentFundStatus,
  type ReceivableStatus,
  type StocksZakatMethod,
  type ZakatCalculationBreakdown,
  type ZakatFormState,
} from '@/src/lib/zakatEngine';
import { zt } from './zakatI18n';
import { AmountInput, StepHeader, YesNoPrompt } from './ZakatShared';

export function ZakatInvestmentsStep({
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
    en: 'Do you have shares, mutual funds, or provident fund?',
    ur: 'کیا آپ کے پاس شیئرز، میوچل فنڈز یا پراویڈنٹ فنڈ ہے؟',
    roman: 'Kya aap ke paas shares, mutual funds ya provident fund hai?',
  });
  const description = zt(lang, {
    en: 'Different investments follow different rules based on whether they are actively traded, long-term dividends, or locked until retirement.',
    ur: 'شیئرز، میوچل فنڈز اور پراویڈنٹ فنڈ کی نوعیت اور رسائی کے مطابق زکوۃ کا طریقہ مختلف ہوتا ہے۔',
    roman: 'Shares, mutual funds aur provident fund ki qisam ke mutabiq Zakat ka hisab mukhtalif hota hai.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={7}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasInvestments}
        onChange={(next) => onChange({ hasInvestments: next })}
        icon="ri-line-chart-line"
        yesLabel={{
          en: 'Yes, I have investments',
          ur: 'جی ہاں، میری سرمایہ کاری ہے',
          roman: 'Ji haan, meri sarmayakari hai',
        }}
        noLabel={{
          en: "I don't have investments",
          ur: 'میرے پاس سرمایہ کاری نہیں ہے',
          roman: 'Mere paas investments nahi hain',
        }}
      />

      {form.hasInvestments === 'yes' && (
        <div className="space-y-4 pt-1">
          {/* Stocks / Shares */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/70 p-3.5">
            <p className="text-xs font-bold text-primary">
              {zt(lang, { en: '1. Shares / Stocks', ur: '۱۔ اسٹاکس / شیئرز', roman: '1. Shares / Stocks' })}
            </p>
            <AmountInput
              label={zt(lang, {
                en: `Total Market Value of Shares (${form.currency})`,
                ur: `شیئرز کی کل مارکیٹ ویلیو (${form.currency})`,
                roman: `Shares ki Kul Market Qeemat (${form.currency})`,
              })}
              value={form.stocksMarketValue}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ stocksMarketValue: val })}
            />
            <div>
              <label className="noor-label text-[11px] font-bold">
                {zt(lang, {
                  en: 'How are these shares held?',
                  ur: 'یہ شیئرز کس نیت سے رکھے ہیں؟',
                  roman: 'Yeh shares kis niyat se rakhe hain?',
                })}
              </label>
              <select
                value={form.stocksMethod}
                onChange={(e) => onChange({ stocksMethod: e.target.value as StocksZakatMethod })}
                className="noor-select min-h-[46px] text-xs font-semibold"
              >
                <option value="trading-full">
                  {zt(lang, {
                    en: 'Active buying & selling (Trading) — Full market value Zakatable',
                    ur: 'خرید و فروخت (ٹریڈنگ) — پوری مارکیٹ قیمت پر زکوۃ',
                    roman: 'Kharid-o-farokht (Trading) — Poori qeemat par Zakat',
                  })}
                </option>
                <option value="longterm-ratio">
                  {zt(lang, {
                    en: 'Long-term dividend holding — Calculate on Zakatable asset %',
                    ur: 'طویل مدتی منافع (ڈیویڈنڈ) — کمپنی کے قابلِ زکوۃ اثاثوں کے فیصد پر',
                    roman: 'Long-term dividend — Company ke Zakatable assets % par',
                  })}
                </option>
                <option value="longterm-full-proxy">
                  {zt(lang, {
                    en: 'Long-term (ratio unknown — pay conservatively on full market value)',
                    ur: 'طویل مدتی (تناسب معلوم نہیں — احتیاطاً پوری قیمت پر حساب)',
                    roman: 'Long-term (ratio maloom nahi — ehtiyatan poori qeemat par)',
                  })}
                </option>
              </select>
            </div>
            {form.stocksMethod === 'longterm-ratio' && (
              <div className="rounded-lg border border-border bg-background/60 p-3">
                <label className="noor-label text-[11px] font-bold">
                  {zt(lang, {
                    en: 'Company Zakatable Assets Ratio (%) — e.g. from balance sheet / scholar',
                    ur: 'کمپنی کے قابلِ زکوۃ اثاثوں کا تناسب (٪) — بیلنس شیٹ یا مفتی سے تصدیق شدہ',
                    roman: 'Company ke Zakatable assets ka ratio (%) — balance sheet ya aalim se tasdeeq shuda',
                  })}
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  value={form.stocksZakatableRatioPercent > 0 ? form.stocksZakatableRatioPercent : ''}
                  placeholder="0"
                  onChange={(e) =>
                    onChange({ stocksZakatableRatioPercent: clampPercent(e.target.value, 0) })
                  }
                  className="noor-input min-h-[42px] text-sm font-bold tabular-nums"
                  dir="ltr"
                />
              </div>
            )}
          </div>

          {/* Mutual Funds */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/70 p-3.5">
            <p className="text-xs font-bold text-primary">
              {zt(lang, {
                en: '2. Mutual Funds / Islamic Funds',
                ur: '۲۔ میوچل فنڈز / اسلامی فنڈز',
                roman: '2. Mutual Funds / Islamic Funds',
              })}
            </p>
            <AmountInput
              label={zt(lang, {
                en: `Current Mutual Fund Value (${form.currency})`,
                ur: `میوچل فنڈ کی موجودہ مالیت (${form.currency})`,
                roman: `Mutual Fund ki Mojooda Qeemat (${form.currency})`,
              })}
              value={form.mutualFundsValue}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ mutualFundsValue: val })}
            />
            <select
              value={form.mutualFundsType}
              onChange={(e) => onChange({ mutualFundsType: e.target.value as MutualFundZakatType })}
              className="noor-select min-h-[46px] text-xs font-semibold"
            >
              <option value="trading-full">
                {zt(lang, {
                  en: 'Trading / Growth units — Full market value',
                  ur: 'ٹریڈنگ / گروتھ یونٹس — پوری مالیت پر زکوۃ',
                  roman: 'Trading / Growth units — Poori qeemat par',
                })}
              </option>
              <option value="liquid-income-full">
                {zt(lang, {
                  en: 'Islamic Cash / Money Market Fund — Full market value',
                  ur: 'کیش / منی مارکیٹ فنڈ — پوری مالیت پر زکوۃ',
                  roman: 'Cash / Money Market Fund — Poori qeemat par',
                })}
              </option>
              <option value="equity-longterm-ratio">
                {zt(lang, {
                  en: 'Long-term Equity Fund — Enter Zakatable % ratio',
                  ur: 'طویل مدتی ایکویٹی فنڈ — قابلِ زکوۃ فیصد درج کریں',
                  roman: 'Long-term Equity Fund — Zakatable % likhein',
                })}
              </option>
            </select>
            {form.mutualFundsType === 'equity-longterm-ratio' && (
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                value={form.mutualFundsRatioPercent > 0 ? form.mutualFundsRatioPercent : ''}
                placeholder={zt(lang, {
                  en: 'Zakatable % (consult fund / scholar)',
                  ur: 'قابلِ زکوۃ فیصد (فنڈ یا عالم سے معلوم کریں)',
                  roman: 'Zakatable % (fund ya aalim se poochhein)',
                })}
                onChange={(e) =>
                  onChange({ mutualFundsRatioPercent: clampPercent(e.target.value, 0) })
                }
                className="noor-input min-h-[42px] text-xs font-bold tabular-nums"
                dir="ltr"
              />
            )}
          </div>

          {/* Provident / Pension Fund */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/70 p-3.5">
            <p className="text-xs font-bold text-primary">
              {zt(lang, {
                en: '3. Provident Fund / Gratuity / Pension Savings',
                ur: '۳۔ پراویڈنٹ فنڈ / پنشن بچت',
                roman: '3. Provident Fund / Pension Bachat',
              })}
            </p>
            <AmountInput
              label={zt(lang, {
                en: `Fund Balance (${form.currency})`,
                ur: `فنڈ بیلنس (${form.currency})`,
                roman: `Fund Balance (${form.currency})`,
              })}
              value={form.providentFundAmount}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ providentFundAmount: val })}
            />
            <select
              value={form.providentFundStatus}
              onChange={(e) =>
                onChange({ providentFundStatus: e.target.value as ProvidentFundStatus })
              }
              className="noor-select min-h-[46px] text-xs font-semibold"
            >
              <option value="accessible-voluntary">
                {zt(lang, {
                  en: 'Voluntary / Withdrawable now (Included in Zakatable assets)',
                  ur: 'اختیاری یا قابلِ واپسی رقم (ابھی شامل ہو گی)',
                  roman: 'Ikhtiyari / Nikal sakte hain (Abhi shamil hogi)',
                })}
              </option>
              <option value="locked-compulsory">
                {zt(lang, {
                  en: 'Compulsory & locked until retirement (Deferred — consult scholar on payout)',
                  ur: 'لازمی اور ریٹائرمنٹ تک منجمد (وصولی پر زکوۃ کا حکم لاگو ہو گا)',
                  roman: 'Lazmi aur locked hai (Milne par Zakat hogi — abhi shamil nahi)',
                })}
              </option>
            </select>
          </div>

          <AmountInput
            id="other-investments"
            label={zt(lang, {
              en: '4. Other Zakatable Investments',
              ur: '۴۔ دیگر قابلِ زکوۃ سرمایہ کاری',
              roman: '4. Deegar Zakatable Investments',
            })}
            value={form.otherInvestmentsValue}
            currencyPrefix={prefix}
            onChange={(val) => onChange({ otherInvestmentsValue: val })}
          />

          <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: 'Total Zakatable Investments',
                ur: 'کل قابلِ زکوۃ سرمایہ کاری',
                roman: 'Kul Zakatable Investments',
              })}
            </span>
            <span className="text-primary" dir="ltr">{fmt(calc.totalInvestmentsValue)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatReceivablesStep({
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
    en: 'Is anyone holding money owed to you?',
    ur: 'کیا کسی کے ذمے آپ کا قرض یا رقم واجب ہے؟',
    roman: 'Kya kisi ne aap se qarz liya hai ya raqam leni hai?',
  });
  const description = zt(lang, {
    en: 'Include personal loans you gave or money others owe you (if not already entered in Business). Doubtful or hopeless debts are not taxed until recovered.',
    ur: 'لوگوں کو دیا ہوا قرض یا واجب الوصول رقم لکھیں۔ مشکوک یا ڈوبی ہوئی رقم پر وصولی سے پہلے زکوۃ شامل نہیں کی جاتی۔',
    roman: 'Logon ko diya hua qarz likhein. Mashkook ya doobi hui raqam par wusooli se pehle Zakat nahi lagti.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={8}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasReceivables}
        onChange={(next) => onChange({ hasReceivables: next })}
        icon="ri-hand-heart-line"
        yesLabel={{
          en: 'Yes, money is owed to me',
          ur: 'جی ہاں، مجھے رقم لینی ہے',
          roman: 'Ji haan, mujhe raqam leni hai',
        }}
        noLabel={{
          en: 'No one owes me money',
          ur: 'کسی کے ذمے رقم نہیں ہے',
          roman: 'Kisi ke zimmay raqam nahi hai',
        }}
      />

      {form.hasReceivables === 'yes' && (
        <div className="space-y-3 pt-1">
          {form.receivableItems.map((item, idx) => (
            <div key={item.id} className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  {zt(lang, {
                    en: `Receivable ${idx + 1}`,
                    ur: `واجب الوصول رقم ${idx + 1}`,
                    roman: `Milne Wali Raqam ${idx + 1}`,
                  })}
                </span>
                {form.receivableItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        receivableItems: form.receivableItems.filter((it) => it.id !== item.id),
                      })
                    }
                    className="min-h-[32px] cursor-pointer rounded-lg border border-border px-2 text-xs text-muted-foreground hover:text-destructive"
                  >
                    <i className="ri-delete-bin-line" />
                  </button>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="noor-label text-[11px]">
                    {zt(lang, { en: 'Label (optional)', ur: 'تفصیل (اختیاری)', roman: 'Naam / Tafseel (ikhtiyari)' })}
                  </label>
                  <input
                    type="text"
                    value={item.label}
                    placeholder={zt(lang, {
                      en: 'e.g. Loan to friend',
                      ur: 'مثلاً دوست کو قرض',
                      roman: 'e.g. Dost ko qarz',
                    })}
                    onChange={(e) =>
                      onChange({
                        receivableItems: form.receivableItems.map((it) =>
                          it.id === item.id ? { ...it, label: e.target.value } : it
                        ),
                      })
                    }
                    className="noor-input min-h-[44px] text-xs"
                  />
                </div>
                <AmountInput
                  label={zt(lang, { en: 'Amount', ur: 'رقم', roman: 'Raqam' })}
                  value={item.amount}
                  currencyPrefix={prefix}
                  onChange={(val) =>
                    onChange({
                      receivableItems: form.receivableItems.map((it) =>
                        it.id === item.id ? { ...it, amount: val } : it
                      ),
                    })
                  }
                />
              </div>

              <div>
                <label className="noor-label text-[11px] font-bold">
                  {zt(lang, {
                    en: 'Do you expect to receive this back?',
                    ur: 'کیا اس رقم کی واپسی کی امید ہے؟',
                    roman: 'Kya yeh raqam wapas milne ki umeed hai?',
                  })}
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {(
                    [
                      {
                        value: 'expected' as const,
                        en: 'Yes, I expect to receive it',
                        ur: 'ہاں، واپسی کی امید ہے',
                        roman: 'Haan, milne ki umeed hai',
                      },
                      {
                        value: 'doubtful' as const,
                        en: 'It is doubtful',
                        ur: 'مشکوک ہے',
                        roman: 'Mashkook hai',
                      },
                      {
                        value: 'hopeless' as const,
                        en: 'Do not expect to receive it',
                        ur: 'واپسی کی امید نہیں',
                        roman: 'Milne ki umeed nahi',
                      },
                    ] satisfies Array<{ value: ReceivableStatus; en: string; ur: string; roman: string }>
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onChange({
                          receivableItems: form.receivableItems.map((it) =>
                            it.id === item.id ? { ...it, status: opt.value } : it
                          ),
                        })
                      }
                      className={`min-h-[44px] cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                        item.status === opt.value
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-background text-muted-foreground'
                      }`}
                    >
                      {zt(lang, opt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              onChange({
                receivableItems: [
                  ...form.receivableItems,
                  makeDefaultReceivableItem(`rec-${Date.now()}`),
                ],
              })
            }
            className="noor-btn-ghost min-h-[44px] w-full justify-center border border-dashed border-primary/50 text-xs font-bold text-primary"
          >
            <i className="ri-add-circle-line" />
            <span>
              {zt(lang, {
                en: 'Add Another Receivable',
                ur: 'ایک اور رقم شامل کریں',
                roman: 'Aik aur raqam shamil karein',
              })}
            </span>
          </button>

          <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: 'Expected Receivables Included',
                ur: 'قابلِ زکوۃ واجب الوصول رقم',
                roman: 'Shamil Shuda Milne Wali Raqam',
              })}
            </span>
            <span className="text-primary" dir="ltr">{fmt(calc.expectedReceivables)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatPropertyStep({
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
    en: 'Do you own property other than your home?',
    ur: 'کیا آپ کے پاس اپنے رہائشی گھر کے علاوہ کوئی جائیداد یا پلاٹ ہے؟',
    roman: 'Kya aap ke paas apne ghar ke ilawa koi plot, makan ya dukaan hai?',
  });
  const description = zt(lang, {
    en: 'Your own home is always exempt. For other properties, Zakat depends on why you own it (rental, personal use, or bought to resell).',
    ur: 'ذاتی رہائشی مکان پر کوئی زکوۃ نہیں۔ دوسری جائیداد پر زکوۃ کا انحصار آپ کی نیت (کرایہ، ذاتی استعمال یا تجارت/فروخت) پر ہوتا ہے۔',
    roman: 'Apne rehne ke ghar par Zakat nahi hai. Doosri property par Zakat us ki niyat (kiraya, zaati istemal ya farokht) par hoti hai.',
  });

  const purposes: Array<{ value: PropertyPurpose; en: string; ur: string; roman: string }> = [
    {
      value: 'rental',
      en: 'Rental property (only saved rent counts)',
      ur: 'کرایہ کی جائیداد (صرف بچا ہوا کرایہ شامل ہو گا)',
      roman: 'Kiraye ki property (sirf bacha hua kiraya shamil hoga)',
    },
    {
      value: 'resale',
      en: 'Purchased to resell (full market value counts)',
      ur: 'فروخت/تجارت کے لیے خریدا (پوری قیمت شامل)',
      roman: 'Bechne ki niyat se liya (poori qeemat shamil)',
    },
    {
      value: 'personal-use',
      en: 'Personal or family use (exempt)',
      ur: 'ذاتی یا خاندانی استعمال (مستثنیٰ)',
      roman: 'Zaati ya ghar walon ke istemal ke liye (maaf)',
    },
    {
      value: 'investment-uncertain',
      en: 'Long-term savings / unsure of resale intent',
      ur: 'طویل مدتی بچت / فروخت کی نیت غیر یقینی',
      roman: 'Long-term rakha hai / bechne ki pakki niyat nahi',
    },
  ];

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={9}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasProperty}
        onChange={(next) => onChange({ hasProperty: next })}
        icon="ri-building-4-line"
        yesLabel={{
          en: 'Yes, I own additional property',
          ur: 'جی ہاں، اضافی جائیداد ہے',
          roman: 'Ji haan, mazeed property hai',
        }}
        noLabel={{
          en: 'No additional property',
          ur: 'اضافی جائیداد نہیں ہے',
          roman: 'Koi aur property nahi hai',
        }}
      />

      {form.hasProperty === 'yes' && (
        <div className="space-y-3 pt-1">
          {form.propertyItems.map((prop, idx) => (
            <div key={prop.id} className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  {zt(lang, {
                    en: `Property ${idx + 1}`,
                    ur: `جائیداد ${idx + 1}`,
                    roman: `Property ${idx + 1}`,
                  })}
                </span>
                {form.propertyItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        propertyItems: form.propertyItems.filter((it) => it.id !== prop.id),
                      })
                    }
                    className="min-h-[32px] cursor-pointer rounded-lg border border-border px-2 text-xs text-muted-foreground hover:text-destructive"
                  >
                    <i className="ri-delete-bin-line" />
                  </button>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="noor-label text-[11px]">
                    {zt(lang, { en: 'Property Name (optional)', ur: 'نام (اختیاری)', roman: 'Property ka Naam (ikhtiyari)' })}
                  </label>
                  <input
                    type="text"
                    value={prop.label}
                    placeholder={zt(lang, {
                      en: 'e.g. Rental Flat / Plot',
                      ur: 'مثلاً کرایہ والا فلیٹ یا پلاٹ',
                      roman: 'e.g. Kiraye wala Flat ya Plot',
                    })}
                    onChange={(e) =>
                      onChange({
                        propertyItems: form.propertyItems.map((it) =>
                          it.id === prop.id ? { ...it, label: e.target.value } : it
                        ),
                      })
                    }
                    className="noor-input min-h-[44px] text-xs"
                  />
                </div>
                <div>
                  <label className="noor-label text-[11px]">
                    {zt(lang, { en: 'Purpose of Property', ur: 'جائیداد کا مقصد', roman: 'Property ka Maqsad' })}
                  </label>
                  <select
                    value={prop.purpose}
                    onChange={(e) =>
                      onChange({
                        propertyItems: form.propertyItems.map((it) =>
                          it.id === prop.id
                            ? { ...it, purpose: e.target.value as PropertyPurpose }
                            : it
                        ),
                      })
                    }
                    className="noor-select min-h-[44px] text-xs font-semibold"
                  >
                    {purposes.map((p) => (
                      <option key={p.value} value={p.value}>
                        {zt(lang, p)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {prop.purpose === 'resale' && (
                <AmountInput
                  label={zt(lang, {
                    en: `Current Market Resale Value (${form.currency})`,
                    ur: `موجودہ مارکیٹ قیمت (${form.currency})`,
                    roman: `Mojooda Market Qeemat (${form.currency})`,
                  })}
                  value={prop.marketValue}
                  currencyPrefix={prefix}
                  onChange={(val) =>
                    onChange({
                      propertyItems: form.propertyItems.map((it) =>
                        it.id === prop.id ? { ...it, marketValue: val } : it
                      ),
                    })
                  }
                />
              )}

              {prop.purpose === 'rental' && (
                <AmountInput
                  label={zt(lang, {
                    en: `Net Saved Rental Income Still Held (${form.currency})`,
                    ur: `کرایہ کی بچت جو ابھی تک موجود ہے (${form.currency})`,
                    roman: `Bacha hua Kiraya jo abhi mojood hai (${form.currency})`,
                  })}
                  helper={zt(lang, {
                    en: 'The building price itself is exempt. Only enter saved rent if you did NOT already add it to Bank Balance in Step 5.',
                    ur: 'عمارت کی قیمت پر زکوۃ نہیں؛ صرف بچا ہوا کرایہ لکھیں اگر وہ مرحلہ ۵ کے بینک بیلنس میں شامل نہ کیا گیا ہو۔',
                    roman: 'Building ki qeemat par Zakat nahi; sirf bacha hua kiraya likhein agar Step 5 bank mein shamil na kiya ho.',
                  })}
                  value={prop.netSavedRent}
                  currencyPrefix={prefix}
                  onChange={(val) =>
                    onChange({
                      propertyItems: form.propertyItems.map((it) =>
                        it.id === prop.id ? { ...it, netSavedRent: val } : it
                      ),
                    })
                  }
                />
              )}

              {prop.purpose === 'personal-use' && (
                <p className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                  {zt(lang, {
                    en: 'Personal or family residence property is exempt from Zakat.',
                    ur: 'ذاتی یا خاندانی رہائش کی جائیداد زکوۃ سے مستثنیٰ ہے۔',
                    roman: 'Zaati ya family ke rehne wali property par Zakat nahi hai.',
                  })}
                </p>
              )}

              {prop.purpose === 'investment-uncertain' && (
                <div className="space-y-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                  <AmountInput
                    label={zt(lang, {
                      en: `Estimated Value (kept for reference only — consult a scholar)`,
                      ur: `تخمینی قیمت (صرف معلومات کے لیے — عالمِ دین سے پوچھیں)`,
                      roman: `Andazan Qeemat (sirf maloomat ke liye — aalim se poochhein)`,
                    })}
                    value={prop.marketValue}
                    currencyPrefix={prefix}
                    onChange={(val) =>
                      onChange({
                        propertyItems: form.propertyItems.map((it) =>
                          it.id === prop.id ? { ...it, marketValue: val } : it
                        ),
                      })
                    }
                  />
                  <p className="text-[11px] text-muted-foreground">
                    {zt(lang, {
                      en: 'Held without clear trading/resale intent — excluded from automatic 2.5% total unless marked "Purchased to resell".',
                      ur: 'فروخت کی واضح نیت نہ ہونے کی وجہ سے خودکار ۲.۵٪ میں شامل نہیں کی گئی؛ حتمی فتویٰ عالم سے لیں۔',
                      roman: 'Bechne ki pakki niyat na hone par 2.5% mein shamil nahi ki gayi; aalim se mashwara karein.',
                    })}
                  </p>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              onChange({
                propertyItems: [...form.propertyItems, makeDefaultPropertyItem(`prop-${Date.now()}`)],
              })
            }
            className="noor-btn-ghost min-h-[44px] w-full justify-center border border-dashed border-primary/50 text-xs font-bold text-primary"
          >
            <i className="ri-add-circle-line" />
            <span>
              {zt(lang, {
                en: 'Add Another Property',
                ur: 'ایک اور جائیداد شامل کریں',
                roman: 'Aik aur Property Shamil Karein',
              })}
            </span>
          </button>

          <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
            <span>
              {zt(lang, {
                en: 'Zakatable Property / Saved Rent',
                ur: 'قابلِ زکوۃ جائیداد / محفوظ کرایہ',
                roman: 'Zakatable Property / Bacha Kiraya',
              })}
            </span>
            <span className="text-primary" dir="ltr">{fmt(calc.totalPropertyZakatableValue)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZakatSpecialAssetsStep({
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
    en: 'Do you have crops or grazing livestock? (Optional)',
    ur: 'کیا آپ کی زرعی پیداوار یا چرائی والے مویشی ہیں؟ (اختیاری)',
    roman: 'Kya aap ki fasal ya charai wale maweshi hain? (Ikhtiyari)',
  });
  const description = zt(lang, {
    en: 'Farming produce (Ushr 5% or 10%) and grazing animals have their own Islamic rules and are NOT added into the 2.5% cash Zakat.',
    ur: 'فصلوں کا عشر (۵٪ یا ۱۰٪) اور چرائی والے جانوروں کا نصاب الگ ہے اور انہیں ۲.۵٪ نقد زکوۃ میں نہیں ملایا جاتا۔',
    roman: 'Faslon ka Ushr (5% ya 10%) aur maweshiyon ka hisab alag hota hai, unhein 2.5% naqd Zakat mein nahi joda jata.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={10}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasSpecialAssets}
        onChange={(next) => onChange({ hasSpecialAssets: next })}
        icon="ri-seedling-line"
        yesLabel={{
          en: 'Yes, I have crops or livestock',
          ur: 'جی ہاں، فصل یا مویشی ہیں',
          roman: 'Ji haan, fasal ya maweshi hain',
        }}
        noLabel={{
          en: "I don't have these (Skip)",
          ur: 'نہیں ہیں (آگے بڑھیں)',
          roman: 'Nahi hain (Aage barhein)',
        }}
      />

      {form.hasSpecialAssets === 'yes' && (
        <div className="space-y-4 pt-1">
          {/* Agriculture Ushr */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
            <p className="text-xs font-bold text-primary">
              {zt(lang, {
                en: '1. Agricultural Produce (Ushr — 10% Rain / 5% Irrigated)',
                ur: '۱۔ زرعی پیداوار / فصل (عشر — بارانی ۱۰٪ / مصنوعی آبپاشی ۵٪)',
                roman: '1. Zarai Fasal (Ushr — Barani 10% / Tubewell-Nehri 5%)',
              })}
            </p>
            <AmountInput
              label={zt(lang, {
                en: `Harvest Value (${form.currency})`,
                ur: `فصل کی مالیت (${form.currency})`,
                roman: `Fasal ki Qeemat (${form.currency})`,
              })}
              value={form.agriHarvestValue}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ agriHarvestValue: val })}
            />
            <select
              value={form.agriIrrigation}
              onChange={(e) => onChange({ agriIrrigation: e.target.value as AgriIrrigationType })}
              className="noor-select min-h-[46px] text-xs font-semibold"
            >
              <option value="irrigated">
                {zt(lang, {
                  en: 'Irrigated by tubewell / canal / pumps (5% Nisf Ushr)',
                  ur: 'ٹیوب ویل / نہری / مشینی آبپاشی (۵٪ نصف عشر)',
                  roman: 'Tubewell / Nehri pani (5% Nisf Ushr)',
                })}
              </option>
              <option value="rain-fed">
                {zt(lang, {
                  en: 'Naturally watered by rain / natural springs (10% Ushr)',
                  ur: 'قدرتی بارش یا چشموں کا پانی (۱۰٪ عشر)',
                  roman: 'Qudrati barish ya chashmay (10% Ushr)',
                })}
              </option>
              <option value="mixed">
                {zt(lang, {
                  en: 'Mixed natural + irrigated (7.5%)',
                  ur: 'مخلوط بارانی و مصنوعی آبپاشی (۷.۵٪)',
                  roman: 'Barani aur mashini mix (7.5%)',
                })}
              </option>
            </select>

            <label className="flex min-h-[38px] cursor-pointer items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={form.agriMeetsNisab}
                onChange={(e) => onChange({ agriMeetsNisab: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              <span>
                {zt(lang, {
                  en: 'Harvest reaches Ushr Nisab (~653 kg / 5 Wasqs — Hanafi levies Ushr on any quantity)',
                  ur: 'پیداوار نصاب (تقریباً ۶۵۳ کلو) تک پہنچتی ہے (فقہ حنفی میں ہر مقدار پر عشر ہے)',
                  roman: 'Paidawar Nisab (~653 kg) tak pohanchti hai (Hanafi mein har miqdar par Ushr hai)',
                })}
              </span>
            </label>

            {calc.ushrPayable > 0 && (
              <div className="flex items-center justify-between rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
                <span>
                  {zt(lang, {
                    en: `Separate Ushr Due (${(calc.ushrRate * 100).toFixed(1)}%)`,
                    ur: `علیحدہ عشر واجب (${(calc.ushrRate * 100).toFixed(1)}٪)`,
                    roman: `Alag Ushr Wajib (${(calc.ushrRate * 100).toFixed(1)}%)`,
                  })}
                </span>
                <span dir="ltr">{fmt(calc.ushrPayable)}</span>
              </div>
            )}
          </div>

          {/* Grazing Livestock */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
            <p className="text-xs font-bold text-primary">
              {zt(lang, {
                en: '2. Grazing Livestock (Sa’imah — animals raised in pasture, not for trade)',
                ur: '۲۔ چرائی والے مویشی (تجارت کے نہیں بلکہ سال کا اکثر حصہ چرنے والے)',
                roman: '2. Charai wale Maweshi (tijarat ke nahi balkay charne wale)',
              })}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {zt(lang, {
                en: 'Note: Livestock bought to trade/resell belongs in Step 6 (Business Stock), not here.',
                ur: 'نوٹ: تجارت کے لیے رکھے جانور مرحلہ ۶ (تجارتی مال) میں شمار ہوں گے۔',
                roman: 'Note: Bechne ke liye rakhe janwar Step 6 (Business) mein shamil honge.',
              })}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <select
                value={form.livestockType}
                onChange={(e) => onChange({ livestockType: e.target.value as LivestockType })}
                className="noor-select min-h-[46px] text-xs font-semibold"
              >
                <option value="none">
                  {zt(lang, { en: 'None', ur: 'کوئی نہیں', roman: 'Koi nahi' })}
                </option>
                <option value="sheep-goats">
                  {zt(lang, { en: 'Sheep / Goats', ur: 'بھیڑ / بکریاں', roman: 'Bhed / Bakriyan' })}
                </option>
                <option value="cattle">
                  {zt(lang, { en: 'Cattle / Buffaloes', ur: 'گائے / بھینس', roman: 'Gaye / Bhains' })}
                </option>
                <option value="camels">
                  {zt(lang, { en: 'Camels', ur: 'اونٹ', roman: 'Oont' })}
                </option>
              </select>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                disabled={form.livestockType === 'none'}
                value={form.livestockCount > 0 ? form.livestockCount : ''}
                placeholder={zt(lang, { en: 'Number of animals', ur: 'جانوروں کی تعداد', roman: 'Janwaron ki tadad' })}
                onChange={(e) =>
                  onChange({ livestockCount: Math.floor(clampNonNegative(e.target.value)) })
                }
                className="noor-input min-h-[46px] font-display text-sm font-bold tabular-nums disabled:opacity-45"
                dir="ltr"
              />
            </div>
            {form.livestockType !== 'none' && form.livestockCount > 0 && (
              <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
                {lang === 'ur'
                  ? calc.livestockObligation.summaryUr
                  : lang === 'roman'
                    ? calc.livestockObligation.summaryRoman
                    : calc.livestockObligation.summaryEn}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
