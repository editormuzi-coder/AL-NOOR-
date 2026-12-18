import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Lang } from '@/src/data/coreMeta';
import type { HijriCalendarMethod } from '@/src/lib/prayerMath';
import {
  formatZakatAmount,
  GOLD_NISAB_GRAMS,
  GOLD_NISAB_TOLA,
  SILVER_NISAB_GRAMS,
  SILVER_NISAB_TOLA,
  type LongTermDebtMethod,
  type ZakatCalculationBreakdown,
  type ZakatFormState,
} from '@/src/lib/zakatEngine';
import { convertGregorianKeyToHijriDisplay, zt } from './zakatI18n';
import { AmountInput, StepHeader, YesNoPrompt } from './ZakatShared';

export function ZakatDebtsStep({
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
    en: 'Do you have debts or bills currently due?',
    ur: 'کیا آپ کے ذمے قرض یا واجب الادا بل ہیں؟',
    roman: 'Kya aap ke zimmay koi qarz ya wajib bills hain?',
  });
  const description = zt(lang, {
    en: 'Enter personal loans owed to others and bills currently due. Full multi-year mortgage or car loan balances are not deducted all at once.',
    ur: 'فوری واجب الادا ذاتی قرض، بل، کرایہ یا ٹیکس درج کریں۔ طویل مدتی قرض کی پوری اصل رقم یکمشت منہا نہیں کی جاتی۔',
    roman: 'Foran wajib qarz, bills, kiraya ya tax likhein. Lambi muddat ke loan ki poori raqam aik saath minus nahi hoti.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={11}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <YesNoPrompt
        lang={lang}
        value={form.hasDebts}
        onChange={(next) => onChange({ hasDebts: next })}
        icon="ri-scales-3-line"
        yesLabel={{
          en: 'Yes, I have debts or dues',
          ur: 'جی ہاں، میرے ذمے قرض/واجبات ہیں',
          roman: 'Ji haan, mere zimmay qarz/bills hain',
        }}
        noLabel={{
          en: 'No debts to deduct',
          ur: 'کوئی قرض یا بل واجب نہیں',
          roman: 'Koi qarz ya bill nahi hai',
        }}
      />

      {calc.businessEligibleDeductions > 0 && (
        <div className="rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs text-foreground">
          <i className="ri-check-double-line mr-1.5 text-primary" />
          {zt(lang, {
            en: `Business payables already counted from Business step (${fmt(calc.businessEligibleDeductions)}) — do not enter them again below.`,
            ur: `کاروباری واجبات (${fmt(calc.businessEligibleDeductions)}) پہلے ہی منہا ہو چکے ہیں — نیچے دوبارہ نہ لکھیں۔`,
            roman: `Karobari bills (${fmt(calc.businessEligibleDeductions)}) pehle hi shamil ho chuke hain — neeche dobara na likhein.`,
          })}
        </div>
      )}

      {form.hasDebts === 'yes' && (
        <div className="space-y-3.5 pt-1">
          <AmountInput
            id="debt-personal"
            label={zt(lang, {
              en: 'Short-term Personal Loans Owed',
              ur: 'مختصر مدتی ذاتی قرض (جو ادا کرنا ہے)',
              roman: 'Zaati Qarz (jo wapas karna hai)',
            })}
            value={form.debtShortTermPersonal}
            currencyPrefix={prefix}
            onChange={(val) => onChange({ debtShortTermPersonal: val })}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <AmountInput
              id="debt-bills"
              label={zt(lang, {
                en: 'Utility Bills / Rent / Taxes Due Now',
                ur: 'بجلی گیس بل / کرایہ / ٹیکس واجب الادا',
                roman: 'Utility Bills / Kiraya / Tax Due',
              })}
              value={form.debtBillsAndTaxesDue}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ debtBillsAndTaxesDue: val })}
            />
            <AmountInput
              id="debt-other"
              label={zt(lang, {
                en: 'Other Immediate Dues / Credit Card',
                ur: 'دیگر فوری ادائیگیاں / کمیٹی یا کارڈ',
                roman: 'Deegar Fori Adayegiyan / Credit Card',
              })}
              value={form.debtOtherImmediate}
              currencyPrefix={prefix}
              onChange={(val) => onChange({ debtOtherImmediate: val })}
            />
          </div>

          {/* Long-term loan instalment ruling */}
          <div className="space-y-3 rounded-xl border border-border bg-surface/75 p-3.5">
            <p className="text-xs font-bold text-foreground">
              {zt(lang, {
                en: 'Long-term Loan / House / Car Financing Instalments',
                ur: 'طویل مدتی قرض کی اقساط (گھر / گاڑی / بینک)',
                roman: 'Long-term Loan ki Qistein (Ghar / Gadi)',
              })}
            </p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {zt(lang, {
                en: 'Scholars advise NOT subtracting a 10–20 year loan principal all at once against current savings. Choose whether to deduct only what is due right now or upcoming 12 months of instalments:',
                ur: 'علماء کے نزدیک طویل مدتی قرض کی پوری رقم یکمشت منہا نہیں کی جاتی؛ صرف فوری واجب قسط یا آئندہ ۱۲ ماہ کی اقساط منہا کرنے کا اختیار موجود ہے:',
                roman: 'Ulama ke mutabiq lambay qarz ki poori raqam aik saath minus nahi hoti; sirf abhi ki qist ya agle 12 mahine ki qistein minus karein:',
              })}
            </p>
            <select
              value={form.debtLongTermMethod}
              onChange={(e) =>
                onChange({ debtLongTermMethod: e.target.value as LongTermDebtMethod })
              }
              className="noor-select min-h-[46px] text-xs font-semibold"
            >
              <option value="upcoming-12-months">
                {zt(lang, {
                  en: 'Deduct upcoming 12 months’ instalments (Common contemporary Hanafi view)',
                  ur: 'آئندہ ۱۲ ماہ کی اقساط منہا کریں (معروف معاصر حنفی فتویٰ)',
                  roman: 'Agle 12 maah ki qistein minus karein (Maroof Hanafi fatwa)',
                })}
              </option>
              <option value="due-now-only">
                {zt(lang, {
                  en: 'Deduct current due instalment only (Strict immediate-due view)',
                  ur: 'صرف اس ماہ کی فوری واجب قسط منہا کریں',
                  roman: 'Sirf is maah ki wajib qist minus karein',
                })}
              </option>
            </select>

            {form.debtLongTermMethod === 'upcoming-12-months' ? (
              <AmountInput
                id="debt-lt-12m"
                label={zt(lang, {
                  en: 'Total of Next 12 Months’ Instalments',
                  ur: 'آئندہ ۱۲ ماہ کی کل اقساط کی رقم',
                  roman: 'Agle 12 Maah ki Kul Qistein',
                })}
                value={form.debtLongTerm12Months}
                currencyPrefix={prefix}
                onChange={(val) => onChange({ debtLongTerm12Months: val })}
              />
            ) : (
              <AmountInput
                id="debt-lt-now"
                label={zt(lang, {
                  en: 'Instalment Due Right Now',
                  ur: 'اس وقت واجب الادا قسط',
                  roman: 'Abhi Wajib Qist',
                })}
                value={form.debtLongTermDueNow}
                currencyPrefix={prefix}
                onChange={(val) => onChange({ debtLongTermDueNow: val })}
              />
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-bold">
        <span>
          {zt(lang, {
            en: 'Total Eligible Deductions',
            ur: 'کل قابلِ کٹوتی واجبات',
            roman: 'Kul Minus Hone Walay Qarz',
          })}
        </span>
        <span className="text-primary" dir="ltr">{fmt(calc.eligibleDeductions)}</span>
      </div>
    </div>
  );
}

export function ZakatResultsScreen({
  lang,
  form,
  calc,
  hijriMethod,
  hijriAdjustment,
  onGoToStep,
  onResetForm,
  onClearAllSaved,
  onShareSummary,
}: {
  lang: Lang;
  form: ZakatFormState;
  calc: ZakatCalculationBreakdown;
  hijriMethod: HijriCalendarMethod;
  hijriAdjustment: number;
  onGoToStep: (step: number) => void;
  onResetForm: () => void;
  onClearAllSaved: () => void;
  onShareSummary: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const fmt = (val: number) => formatZakatAmount(val, form.currency);
  const { hijriFormatted, gregorianFormatted } = convertGregorianKeyToHijriDisplay(
    form.zakatDateGregorian,
    hijriMethod,
    hijriAdjustment,
    lang
  );

  const nisabLabel =
    form.nisabBasis === 'silver'
      ? zt(lang, {
          en: `Silver (${SILVER_NISAB_TOLA} Tola / ${SILVER_NISAB_GRAMS}g)`,
          ur: `چاندی (${SILVER_NISAB_TOLA} تولہ / ${SILVER_NISAB_GRAMS} گرام)`,
          roman: `Chandi (${SILVER_NISAB_TOLA} Tola / ${SILVER_NISAB_GRAMS}g)`,
        })
      : zt(lang, {
          en: `Gold (${GOLD_NISAB_TOLA} Tola / ${GOLD_NISAB_GRAMS}g)`,
          ur: `سونا (${GOLD_NISAB_TOLA} تولہ / ${GOLD_NISAB_GRAMS} گرام)`,
          roman: `Sona (${GOLD_NISAB_TOLA} Tola / ${GOLD_NISAB_GRAMS}g)`,
        });

  return (
    <div className="space-y-4">
      {/* Primary Simple Result Card */}
      <div className="noor-card space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
              {zt(lang, {
                en: 'Zakat Result',
                ur: 'زکوۃ کا نتیجہ',
                roman: 'Zakat ka Nateeja',
              })}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {hijriFormatted} · {gregorianFormatted}
            </p>
          </div>
          <Link
            to="/library/fiqh/zakat"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/5"
          >
            <i className="ri-book-open-line" />
            <span>{zt(lang, { en: 'Learn more', ur: 'مزید جانیں', roman: 'Mazeed janein' })}</span>
          </Link>
        </div>

        {/* Missing Rates Outcome */}
        {calc.outcome === 'rates-missing' && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-center">
            <p className="text-sm font-bold text-foreground">
              {zt(lang, {
                en: 'Gold or silver rate needed to calculate Nisab',
                ur: 'نصاب معلوم کرنے کے لیے سونے یا چاندی کا نرخ درکار ہے',
                roman: 'Nisab maloom karne ke liye sone ya chandi ka rate darkar hai',
              })}
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {zt(lang, {
                en: 'Please go back to Step 2 and fetch live rates or enter your local market rate.',
                ur: 'براہ کرم مرحلہ ۲ میں جا کر لائیو نرخ حاصل کریں یا مقامی نرخ درج کریں۔',
                roman: 'Step 2 mein ja kar live rate hasil karein ya local rate likhein.',
              })}
            </p>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="noor-btn-primary mt-3 min-h-[44px] px-5 text-xs font-bold"
            >
              {zt(lang, {
                en: 'Go to Nisab & Rates (Step 2)',
                ur: 'مرحلہ ۲ پر جائیں',
                roman: 'Step 2 par Jayein',
              })}
            </button>
          </div>
        )}

        {/* Below Nisab Outcome */}
        {calc.outcome === 'below-nisab' && (
          <div className="rounded-xl border border-border bg-muted/45 p-5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
              {zt(lang, {
                en: 'Your Estimated Zakat Amount',
                ur: 'آپ کی تخمینی زکوۃ کی رقم',
                roman: 'Aap ki Andaazan Zakat Raqam',
              })}
            </p>
            <p className="font-display mt-1 text-3xl font-bold tabular-nums text-foreground" dir="ltr">
              {fmt(0)}
            </p>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-foreground">
              {zt(lang, {
                en: 'Based on the information provided and your selected calculation method, your net wealth is below the selected Nisab.',
                ur: 'آپ کی فراہم کردہ معلومات اور منتخب کردہ حسابی طریقے کے مطابق آپ کا خالص مال منتخب نصاب سے کم ہے، لہٰذا فی الحال زکوۃ واجب نہیں۔',
                roman: 'Di gayi maloomat aur chune hue tariqe ke mutabiq aap ka khalis maal chune hue Nisab se kam hai, is liye abhi Zakat wajib nahi.',
              })}
            </p>
          </div>
        )}

        {/* Due Outcome */}
        {calc.outcome === 'due' && (
          <div className="rounded-xl border border-primary/40 bg-primary/10 p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              {zt(lang, {
                en: 'Your Estimated Zakat Amount',
                ur: 'آپ کی تخمینی زکوۃ کی رقم',
                roman: 'Aap ki Andaazan Zakat Raqam',
              })}
            </p>
            <p
              className="font-display mt-1.5 text-4xl font-extrabold tabular-nums text-primary sm:text-5xl"
              dir="ltr"
            >
              {fmt(calc.zakatPayable)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {zt(lang, {
                en: 'Calculated at 2.5% for one complete lunar year (Hawl).',
                ur: 'ایک مکمل قمری سال (حول) پر ۲.۵٪ شرح کے مطابق حساب۔',
                roman: 'Aik mukammal qamri saal (Hawl) par 2.5% ke mutabiq hisab.',
              })}
            </p>
          </div>
        )}

        {/* Simple Key Summary Rows */}
        <div className="space-y-2 rounded-xl border border-border bg-surface/70 p-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {zt(lang, {
                en: 'Total Zakatable Assets',
                ur: 'کل قابلِ زکوۃ اثاثے',
                roman: 'Kul Zakatable Maal',
              })}
            </span>
            <b className="tabular-nums text-foreground" dir="ltr">{fmt(calc.totalAssets)}</b>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {zt(lang, {
                en: 'Eligible Deductions',
                ur: 'قابلِ کٹوتی واجبات',
                roman: 'Minus Hone Walay Qarz',
              })}
            </span>
            <b className="tabular-nums text-foreground" dir="ltr">− {fmt(calc.eligibleDeductions)}</b>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2 font-bold">
            <span className="text-foreground">
              {zt(lang, {
                en: 'Net Zakatable Wealth',
                ur: 'خالص قابلِ زکوۃ مالیت',
                roman: 'Khalis Zakatable Maal',
              })}
            </span>
            <b className="tabular-nums text-primary" dir="ltr">{fmt(calc.netZakatableWealth)}</b>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {zt(lang, { en: 'Selected Nisab', ur: 'منتخب نصاب', roman: 'Chuna Hua Nisab' })} ({nisabLabel})
            </span>
            <b className="tabular-nums text-foreground" dir="ltr">
              {calc.appliedNisabThreshold > 0 ? fmt(calc.appliedNisabThreshold) : '—'}
            </b>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {zt(lang, { en: 'Applicable Rate', ur: 'شرعی شرح', roman: 'Zakat ki Sharah' })}
            </span>
            <b className="tabular-nums text-foreground" dir="ltr">2.5%</b>
          </div>
        </div>

        {/* Separate Agricultural Ushr & Livestock Obligations (if applicable) */}
        {(calc.ushrPayable > 0 || calc.livestockObligation.count > 0) && (
          <div className="space-y-2 rounded-xl border border-primary/30 bg-primary/5 p-3.5 text-xs">
            <p className="font-bold text-primary">
              {zt(lang, {
                en: 'Separate Obligations (Not Included in 2.5% Cash Zakat)',
                ur: 'علیحدہ شرعی واجبات (۲.۵٪ نقد زکوۃ میں شامل نہیں)',
                roman: 'Alag Sharai Wajibat (2.5% cash mein shamil nahi)',
              })}
            </p>
            {calc.ushrPayable > 0 && (
              <div className="flex items-center justify-between font-semibold">
                <span>
                  {zt(lang, {
                    en: `Agricultural Ushr (${(calc.ushrRate * 100).toFixed(1)}%)`,
                    ur: `زرعی عشر (${(calc.ushrRate * 100).toFixed(1)}٪)`,
                    roman: `Zarai Ushr (${(calc.ushrRate * 100).toFixed(1)}%)`,
                  })}
                </span>
                <span className="text-primary" dir="ltr">{fmt(calc.ushrPayable)}</span>
              </div>
            )}
            {calc.livestockObligation.count > 0 && (
              <p className="font-semibold text-foreground">
                {zt(lang, { en: 'Livestock:', ur: 'مویشی:', roman: 'Maweshi:' })}{' '}
                {lang === 'ur'
                  ? calc.livestockObligation.summaryUr
                  : lang === 'roman'
                    ? calc.livestockObligation.summaryRoman
                    : calc.livestockObligation.summaryEn}
              </p>
            )}
          </div>
        )}

        {/* Transparent Advisory Flags (only shown when relevant) */}
        {calc.flags.length > 0 && (
          <div className="space-y-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs">
            <p className="font-bold text-foreground">
              {zt(lang, {
                en: 'Important Notes About Your Entries',
                ur: 'آپ کے اندراجات سے متعلق اہم نکات',
                roman: 'Aap ke Entries se Mutaliq Zaroori Baatein',
              })}
            </p>
            <ul className="space-y-1.5 text-[11px] leading-relaxed text-muted-foreground">
              {calc.flags.map((flag) => (
                <li key={flag.code} className="flex items-start gap-1.5">
                  <i className="ri-information-line mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    {lang === 'ur'
                      ? flag.messageUr
                      : lang === 'roman'
                        ? flag.messageRoman
                        : flag.messageEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Expandable View Calculation Details */}
        <div className="rounded-xl border border-border bg-surface/60">
          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            className="flex min-h-[46px] w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-bold text-foreground"
            aria-expanded={showDetails}
          >
            <span className="flex items-center gap-2">
              <i className="ri-file-list-3-line text-primary" />
              {zt(lang, {
                en: 'View Calculation Details',
                ur: 'حساب کی مکمل تفصیل دیکھیں',
                roman: 'Hisab ki Mukammal Tafseel Dekhein',
              })}
            </span>
            <i className={showDetails ? 'ri-arrow-up-s-line text-base' : 'ri-arrow-down-s-line text-base'} />
          </button>

          {showDetails && (
            <div className="space-y-2 border-t border-border/60 px-4 py-3 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, {
                    en: `Gold (${calc.goldZakatablePureGrams.toFixed(2)}g pure 24K)`,
                    ur: `سونا (${calc.goldZakatablePureGrams.toFixed(2)} گرام خالص)`,
                    roman: `Sona (${calc.goldZakatablePureGrams.toFixed(2)}g 24K)`,
                  })}
                </span>
                <b dir="ltr">{fmt(calc.goldZakatableValue)}</b>
              </div>
              {calc.goldPersonalExemptValue > 0 && (
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>
                    {zt(lang, {
                      en: 'Exempt personal jewellery (Majority)',
                      ur: 'مستثنیٰ ذاتی زیورات (جمہور)',
                      roman: 'Maaf shuda zaati zewar (Jamhoor)',
                    })}
                  </span>
                  <span dir="ltr">{fmt(calc.goldPersonalExemptValue)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, {
                    en: `Silver (${calc.silverGrams.toFixed(2)}g)`,
                    ur: `چاندی (${calc.silverGrams.toFixed(2)} گرام)`,
                    roman: `Chandi (${calc.silverGrams.toFixed(2)}g)`,
                  })}
                </span>
                <b dir="ltr">{fmt(calc.silverZakatableValue)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Cash, Bank & Foreign Currency', ur: 'نقدی، بینک و غیر ملکی کرنسی', roman: 'Cash, Bank & Foreign Currency' })}
                </span>
                <b dir="ltr">{fmt(calc.totalCashValue)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Business Assets (Your Share)', ur: 'کاروباری اثاثے (آپ کا حصہ)', roman: 'Karobari Maal (Aap ka Hissa)' })}
                </span>
                <b dir="ltr">{fmt(calc.businessZakatableAssets)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Investments & Accessible Funds', ur: 'سرمایہ کاری و قابلِ رسائی فنڈ', roman: 'Investments & Funds' })}
                </span>
                <b dir="ltr">{fmt(calc.totalInvestmentsValue)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Expected Receivables', ur: 'واجب الوصول رقم (متوقع)', roman: 'Milne Wali Raqam' })}
                </span>
                <b dir="ltr">{fmt(calc.expectedReceivables)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Resale Property / Saved Rent', ur: 'فروخت والی جائیداد / بچا کرایہ', roman: 'Resale Property / Bacha Kiraya' })}
                </span>
                <b dir="ltr">{fmt(calc.totalPropertyZakatableValue)}</b>
              </div>
              <div className="border-t border-border/60 pt-2 flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Personal Debts & Bills Deducted', ur: 'ذاتی قرض و بل کٹوتی', roman: 'Zaati Qarz & Bills' })}
                </span>
                <b dir="ltr">− {fmt(calc.personalEligibleDeductions)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {zt(lang, { en: 'Business Payables Deducted', ur: 'کاروباری واجبات کٹوتی', roman: 'Karobari Bills' })}
                </span>
                <b dir="ltr">− {fmt(calc.businessEligibleDeductions)}</b>
              </div>

              {form.rateSource && (
                <div className="border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                  <p>
                    {zt(lang, { en: 'Rate Source:', ur: 'نرخ کا ذریعہ:', roman: 'Rate Source:' })}{' '}
                    {form.rateSource}
                    {form.rateFetchedAt ? ` (${new Date(form.rateFetchedAt).toLocaleString()})` : ''}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={onShareSummary}
            className="noor-btn-primary min-h-[46px] justify-center text-xs font-bold"
          >
            <i className="ri-share-line text-base" />
            <span>
              {zt(lang, {
                en: 'Copy / Share Summary',
                ur: 'خلاصہ کاپی یا شیئر کریں',
                roman: 'Summary Copy / Share Karein',
              })}
            </span>
          </button>

          <button
            type="button"
            onClick={onResetForm}
            className="noor-btn-ghost min-h-[46px] justify-center border border-border text-xs font-bold"
          >
            <i className="ri-refresh-line text-base" />
            <span>
              {zt(lang, {
                en: 'Calculate Again',
                ur: 'دوبارہ حساب کریں',
                roman: 'Dobara Hisab Karein',
              })}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClearAllSaved}
          className="min-h-[42px] w-full cursor-pointer rounded-xl border border-border/80 bg-surface px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive"
        >
          <i className="ri-delete-bin-6-line mr-1.5" />
          {zt(lang, {
            en: 'Clear Saved Calculation Data from Device',
            ur: 'اس ڈیوائس سے تمام محفوظ حساب صاف کریں',
            roman: 'Is device se mehfooz hisab delete karein',
          })}
        </button>

        {/* Required Disclaimer */}
        <div className="rounded-xl border border-border/70 bg-surface/50 p-3.5 text-[11px] leading-relaxed text-muted-foreground">
          {zt(lang, {
            en: 'Disclaimer: This calculator provides an estimate based on the values you enter and the scholarly calculation option selected. Zakat rules can vary for complex business partnerships, mixed investments, agricultural produce, or locked funds. For unique or uncertain cases, please consult a qualified Islamic scholar or Darul Ifta. All numbers are stored locally on your device only.',
            ur: 'وضاحت: یہ کیلکولیٹر آپ کے درج کردہ اعداد و شمار اور منتخب کردہ فقہی طریقے کے مطابق تخمینی حساب پیش کرتا ہے۔ پیچیدہ کاروباری شراکت، منجمد فنڈز یا خاص زرعی مسائل میں کسی مستند عالمِ دین یا دارالافتاء سے رجوع کریں۔ آپ کا تمام مالی ڈیٹا صرف آپ کے اپنے فون میں محفوظ رہتا ہے۔',
            roman: 'Wazahat: Yeh calculator aap ki di gayi maloomat aur chune hue fiqhi tariqe ke mutabiq andazan hisab batata hai. Mushkil karobari masail ya locked funds mein kisi mustanad aalim ya Darul Ifta se ruju karein. Aap ka tamam data sirf aap ke phone mein mehfooz rehta hai.',
          })}
        </div>
      </div>
    </div>
  );
}
