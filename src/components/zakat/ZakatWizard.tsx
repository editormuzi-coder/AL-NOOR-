import { useCallback, useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import {
  calculateZakatBreakdown,
  createInitialZakatState,
  fetchLiveMetalRates,
  formatZakatAmount,
  normalizeStoredZakatState,
  type ZakatCurrency,
  type ZakatFormState,
} from '@/src/lib/zakatEngine';
import { ZakatCashStep, ZakatGoldStep, ZakatSilverStep, ZakatBusinessStep } from './ZakatAssetsSteps';
import {
  ZakatInvestmentsStep,
  ZakatPropertyStep,
  ZakatReceivablesStep,
  ZakatSpecialAssetsStep,
} from './ZakatAssetsSteps2';
import { ZakatDebtsStep, ZakatResultsScreen } from './ZakatDebtsAndResults';
import { ZakatNisabStep } from './ZakatNisabStep';
import { ZakatDateStep, ZakatStartScreen } from './ZakatStartAndDate';
import { convertGregorianKeyToHijriDisplay, zt } from './zakatI18n';

const ZAKAT_STORAGE_V3 = 'alnoor:zakat:v3';
const ZAKAT_STORAGE_V2 = 'alnoor:zakat:v2';
const TOTAL_INPUT_STEPS = 11;
const RESULTS_STEP = 12;

const STEP_META = [
  { id: 1, en: 'Date', ur: 'تاریخ', roman: 'Tareekh' },
  { id: 2, en: 'Nisab', ur: 'نصاب', roman: 'Nisab' },
  { id: 3, en: 'Gold', ur: 'سونا', roman: 'Sona' },
  { id: 4, en: 'Silver', ur: 'چاندی', roman: 'Chandi' },
  { id: 5, en: 'Cash', ur: 'نقدی', roman: 'Cash' },
  { id: 6, en: 'Business', ur: 'کاروبار', roman: 'Karobar' },
  { id: 7, en: 'Investments', ur: 'سرمایہ', roman: 'Investments' },
  { id: 8, en: 'Receivables', ur: 'وصولی', roman: 'Milna' },
  { id: 9, en: 'Property', ur: 'جائیداد', roman: 'Property' },
  { id: 10, en: 'Special', ur: 'عشر/مویشی', roman: 'Fasal/Maweshi' },
  { id: 11, en: 'Debts', ur: 'قرض', roman: 'Qarz' },
  { id: 12, en: 'Result', ur: 'نتیجہ', roman: 'Nateeja' },
] as const;

function loadStoredZakatForm(): { form: ZakatFormState; hasDraft: boolean } {
  try {
    const rawV3 = localStorage.getItem(ZAKAT_STORAGE_V3);
    if (rawV3) {
      const parsed = normalizeStoredZakatState(JSON.parse(rawV3));
      const hasAnyValue =
        parsed.hasStarted ||
        parsed.hasGold === 'yes' ||
        parsed.hasSilver === 'yes' ||
        parsed.hasCash === 'yes' ||
        parsed.hasBusiness === 'yes' ||
        parsed.hasInvestments === 'yes' ||
        parsed.hasReceivables === 'yes' ||
        parsed.hasProperty === 'yes' ||
        parsed.hasSpecialAssets === 'yes' ||
        parsed.hasDebts === 'yes';
      return { form: parsed, hasDraft: hasAnyValue };
    }
    const rawV2 = localStorage.getItem(ZAKAT_STORAGE_V2);
    if (rawV2) {
      const migrated = normalizeStoredZakatState(JSON.parse(rawV2));
      return { form: migrated, hasDraft: true };
    }
  } catch {
    // ignore invalid/blocked storage
  }
  return { form: createInitialZakatState(), hasDraft: false };
}

export function ZakatWizard() {
  const { lang, settings, showToast } = useApp();
  const initialLoaded = useMemo(() => loadStoredZakatForm(), []);
  const [form, setForm] = useState<ZakatFormState>(initialLoaded.form);
  const [step, setStep] = useState<number>(0); // 0 = Start screen, 1..11 = Guided questions, 12 = Results
  const [fetchingRates, setFetchingRates] = useState(false);
  const [rateError, setRateError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(ZAKAT_STORAGE_V3, JSON.stringify(form));
    } catch {
      // ignore quota errors
    }
  }, [form]);

  const updateForm = useCallback((patch: Partial<ZakatFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleFetchRates = useCallback(
    async (targetCurrency: ZakatCurrency, silentOnError = false) => {
      setFetchingRates(true);
      setRateError('');
      const result = await fetchLiveMetalRates(targetCurrency);
      setFetchingRates(false);

      if (result.ok) {
        setForm((prev) => ({
          ...prev,
          currency: targetCurrency,
          rateMode: 'live',
          goldRatePerGram: result.goldPerGram,
          silverRatePerGram: result.silverPerGram,
          fxRatesPerUsd: result.fxRatesPerUsd
            ? { ...prev.fxRatesPerUsd, ...result.fxRatesPerUsd }
            : prev.fxRatesPerUsd,
          fxFetchedAt: result.fxRatesPerUsd ? result.fetchedAt : prev.fxFetchedAt,
          fxSource: result.fxRatesPerUsd ? result.source : prev.fxSource,
          rateFetchedAt: result.fetchedAt,
          rateSource: result.source,
        }));
        if (!silentOnError) {
          showToast(
            zt(lang, {
              en: `Live ${targetCurrency} gold & silver rates updated`,
              ur: `${targetCurrency} کے لائیو نرخ اپڈیٹ ہو گئے`,
              roman: `${targetCurrency} ke live rate update ho gaye`,
            })
          );
        }
      } else {
        setForm((prev) => ({
          ...prev,
          currency: targetCurrency,
          rateMode: prev.rateFetchedAt ? 'cached' : 'manual',
        }));
        const msg =
          lang === 'ur'
            ? result.messageUr
            : lang === 'roman'
              ? result.messageRoman
              : result.messageEn;
        setRateError(msg);
        if (!silentOnError) showToast(msg);
      }
    },
    [lang, showToast]
  );

  // Silent initial market rate fetch only when empty and online
  useEffect(() => {
    if (
      form.goldRatePerGram === 0 &&
      form.silverRatePerGram === 0 &&
      typeof navigator !== 'undefined' &&
      navigator.onLine !== false
    ) {
      void handleFetchRates(form.currency, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const calc = useMemo(() => calculateZakatBreakdown(form), [form]);

  const handleCurrencyChange = (nextCurrency: ZakatCurrency) => {
    setForm((prev) => ({ ...prev, currency: nextCurrency }));
    if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
      void handleFetchRates(nextCurrency, true);
    } else {
      setForm((prev) => ({ ...prev, currency: nextCurrency, rateMode: 'manual' }));
      setRateError(
        zt(lang, {
          en: 'Offline — enter local gold and silver rates in the selected currency.',
          ur: 'آف لائن حالت — منتخب کرنسی کے مقامی نرخ درج کریں۔',
          roman: 'Offline hai — chuni hui currency ke local rate likhein.',
        })
      );
    }
  };

  const handleResetKeepRates = () => {
    const fresh = createInitialZakatState();
    setForm({
      ...fresh,
      hasStarted: true,
      currency: form.currency,
      rateMode: form.rateMode,
      rateInputUnit: form.rateInputUnit,
      goldRatePerGram: form.goldRatePerGram,
      silverRatePerGram: form.silverRatePerGram,
      rateFetchedAt: form.rateFetchedAt,
      rateSource: form.rateSource,
      fxRatesPerUsd: form.fxRatesPerUsd,
      fxFetchedAt: form.fxFetchedAt,
      fxSource: form.fxSource,
    });
    setStep(1);
    showToast(
      zt(lang, {
        en: 'Started a fresh calculation',
        ur: 'نیا حساب شروع کر دیا گیا',
        roman: 'Naya hisab shuru kar diya gaya',
      })
    );
  };

  const handleClearAllSaved = () => {
    try {
      localStorage.removeItem(ZAKAT_STORAGE_V3);
      localStorage.removeItem(ZAKAT_STORAGE_V2);
    } catch {
      // ignore storage errors
    }
    const fresh = createInitialZakatState();
    setForm(fresh);
    setStep(0);
    setRateError('');
    showToast(
      zt(lang, {
        en: 'Saved Zakat calculation cleared from device',
        ur: 'محفوظ شدہ زکوۃ ڈیٹا حذف کر دیا گیا',
        roman: 'Mehfooz Zakat data delete kar diya gaya',
      })
    );
  };

  const handleShareSummary = async () => {
    const fmt = (val: number) => formatZakatAmount(val, form.currency);
    const { hijriFormatted, gregorianFormatted } = convertGregorianKeyToHijriDisplay(
      form.zakatDateGregorian,
      settings.hijriCalendarMethod,
      settings.hijriAdjustment,
      lang
    );

    const lines = [
      `Al Noor — Zakat Summary`,
      `Date: ${hijriFormatted} (${gregorianFormatted})`,
      `Nisab Basis: ${form.nisabBasis === 'silver' ? 'Silver (52.5 Tola / 612.36g)' : 'Gold (7.5 Tola / 87.48g)'} (${fmt(calc.appliedNisabThreshold)})`,
      `Total Zakatable Assets: ${fmt(calc.totalAssets)}`,
      `Eligible Deductions: ${fmt(calc.eligibleDeductions)}`,
      `Net Zakatable Wealth: ${fmt(calc.netZakatableWealth)}`,
      calc.outcome === 'due'
        ? `Estimated Zakat Payable (2.5%): ${fmt(calc.zakatPayable)}`
        : calc.outcome === 'below-nisab'
          ? `Result: Net wealth is below the selected Nisab (Zakat not due).`
          : `Result: Market rate missing for selected Nisab.`,
    ];
    if (calc.ushrPayable > 0) {
      lines.push(`Separate Agricultural Ushr (${(calc.ushrRate * 100).toFixed(1)}%): ${fmt(calc.ushrPayable)}`);
    }
    const summaryText = lines.join('\n');

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: 'Zakat Summary', text: summaryText });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        showToast(
          zt(lang, {
            en: 'Zakat summary copied to clipboard',
            ur: 'زکوۃ کا خلاصہ کاپی ہو گیا',
            roman: 'Zakat summary copy ho gayi',
          })
        );
      }
    } catch {
      // User dismissed share sheet or clipboard denied
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToStep = (nextStep: number) => {
    setStep(Math.max(0, Math.min(RESULTS_STEP, nextStep)));
    scrollToTop();
  };

  return (
    <div>
      <PageHeader
        eyebrow={zt(lang, { en: 'Tool 3 · Zakat', ur: 'ٹول ۳ · زکوۃ', roman: 'Tool 3 · Zakat' })}
        title={zt(lang, {
          en: 'Zakat Calculator',
          ur: 'زکوۃ کیلکولیٹر',
          roman: 'Zakat Calculator',
        })}
        subtitle={zt(lang, {
          en: 'Simple, guided step-by-step Zakat estimation',
          ur: 'آسان مرحلہ وار طریقے سے مستند زکوۃ کا حساب',
          roman: 'Asan marhala-war tariqe se mustanad Zakat ka hisab',
        })}
        backTo="/tools"
        icon="ri-hand-coin-line"
      />

      <div className="mx-auto max-w-2xl space-y-4">
        {/* Progress Indicator for Steps 1..12 */}
        {step > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span>
                {step <= TOTAL_INPUT_STEPS
                  ? zt(lang, {
                      en: `Progress: Step ${step} of ${TOTAL_INPUT_STEPS}`,
                      ur: `پیش رفت: مرحلہ ${step} از ${TOTAL_INPUT_STEPS}`,
                      roman: `Marhala ${step} / ${TOTAL_INPUT_STEPS}`,
                    })
                  : zt(lang, {
                      en: 'Final Calculation Summary',
                      ur: 'حتمی نتیجہ',
                      roman: 'Aakhri Nateeja',
                    })}
              </span>
              <button
                type="button"
                onClick={() => goToStep(0)}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline"
              >
                {zt(lang, { en: 'Start Screen', ur: 'ابتدائی صفحہ', roman: 'Start Screen' })}
              </button>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${Math.round((step / RESULTS_STEP) * 100)}%` }}
              />
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="flex min-w-max items-center gap-1.5">
                {STEP_META.map((s) => {
                  const active = step === s.id;
                  const passed = step > s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToStep(s.id)}
                      className={`min-h-[34px] cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        active
                          ? 'noor-btn-selected'
                          : passed
                            ? 'border-primary/35 bg-primary/10 text-primary'
                            : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {s.id}. {zt(lang, s)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Active Screen */}
        {step === 0 && (
          <ZakatStartScreen
            lang={lang}
            hasSavedDraft={initialLoaded.hasDraft}
            onStart={() => {
              updateForm({ hasStarted: true });
              goToStep(1);
            }}
            onResetAndStart={handleResetKeepRates}
          />
        )}

        {step === 1 && (
          <ZakatDateStep
            lang={lang}
            form={form}
            onChange={updateForm}
            hijriMethod={settings.hijriCalendarMethod}
            hijriAdjustment={settings.hijriAdjustment}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 2 && (
          <ZakatNisabStep
            lang={lang}
            form={form}
            calc={calc}
            fetchingRates={fetchingRates}
            rateError={rateError}
            onChange={updateForm}
            onCurrencyChange={handleCurrencyChange}
            onFetchRates={() => void handleFetchRates(form.currency)}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 3 && (
          <ZakatGoldStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 4 && (
          <ZakatSilverStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 5 && (
          <ZakatCashStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 6 && (
          <ZakatBusinessStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 7 && (
          <ZakatInvestmentsStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 8 && (
          <ZakatReceivablesStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 9 && (
          <ZakatPropertyStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 10 && (
          <ZakatSpecialAssetsStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 11 && (
          <ZakatDebtsStep
            lang={lang}
            form={form}
            calc={calc}
            onChange={updateForm}
            totalSteps={TOTAL_INPUT_STEPS}
          />
        )}

        {step === 12 && (
          <ZakatResultsScreen
            lang={lang}
            form={form}
            calc={calc}
            hijriMethod={settings.hijriCalendarMethod}
            hijriAdjustment={settings.hijriAdjustment}
            onGoToStep={goToStep}
            onResetForm={handleResetKeepRates}
            onClearAllSaved={handleClearAllSaved}
            onShareSummary={() => void handleShareSummary()}
          />
        )}

        {/* Step Navigation Footer for Steps 1..11 */}
        {step >= 1 && step <= TOTAL_INPUT_STEPS && (
          <div className="flex items-center justify-between gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => goToStep(step - 1)}
              className="noor-btn-ghost min-h-[48px] border border-border px-4 text-xs font-bold"
            >
              <i className="ri-arrow-left-line rtl:rotate-180" />
              <span>{zt(lang, { en: 'Previous', ur: 'پچھلا مرحلہ', roman: 'Pichla' })}</span>
            </button>

            <div className="flex items-center gap-2">
              {step > 2 && step < TOTAL_INPUT_STEPS && (
                <button
                  type="button"
                  onClick={() => goToStep(RESULTS_STEP)}
                  className="noor-btn-ghost min-h-[48px] border border-border px-3 text-xs font-semibold text-muted-foreground"
                >
                  {zt(lang, { en: 'View Result', ur: 'نتیجہ دیکھیں', roman: 'Result Dekhein' })}
                </button>
              )}

              <button
                type="button"
                onClick={() => goToStep(step + 1)}
                className="noor-btn-primary min-h-[48px] px-5 text-xs font-bold"
              >
                <span>
                  {step === TOTAL_INPUT_STEPS
                    ? zt(lang, {
                        en: 'Calculate Zakat',
                        ur: 'زکوۃ کا نتیجہ دیکھیں',
                        roman: 'Zakat Nateeja Dekhein',
                      })
                    : zt(lang, { en: 'Next', ur: 'اگلا مرحلہ', roman: 'Agla Marhala' })}
                </span>
                <i className="ri-arrow-right-line rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
