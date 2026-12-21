import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import {
  calculateEstateSummary,
  calculateInheritance,
  createDefaultInheritanceInput,
  type InheritanceCurrency,
  type InheritanceInput,
  type InheritanceResult,
  type PredeceasedChildGroup,
} from '@/src/lib/inheritanceEngine';
import { exportInheritanceReportPdf } from '@/src/lib/inheritancePdf';
import { CURRENCY_META, formatMoney, formatPct, it } from './inheritanceI18n';

const DRAFT_KEY = 'alnoor:inheritance:draft:v2';
const HISTORY_KEY = 'alnoor:inheritance:history:v2';

interface SavedInheritanceRecord {
  id: string;
  title: string;
  savedAt: number;
  input: InheritanceInput;
  result: InheritanceResult;
}

const STEPS = [
  { id: 1, icon: 'ri-user-heart-line', en: 'Deceased', ur: 'میت کی تفصیل', roman: 'Mayyit' },
  { id: 2, icon: 'ri-wallet-3-line', en: 'Estate', ur: 'اثاثے / ترکہ', roman: 'Jaidad' },
  { id: 3, icon: 'ri-file-list-3-line', en: 'Deductions', ur: 'واجبات و وصیت', roman: 'Qarz / Wasiyyat' },
  { id: 4, icon: 'ri-group-line', en: 'Heirs', ur: 'ورثاء', roman: 'Waris' },
  { id: 5, icon: 'ri-pie-chart-2-line', en: 'Result', ur: 'تقسیم', roman: 'Nateeja' },
] as const;

function loadDraft(): InheritanceInput {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<InheritanceInput>;
      const base = createDefaultInheritanceInput();
      return {
        ...base,
        ...parsed,
        assets: { ...base.assets, ...(parsed.assets ?? {}) },
        deductions: { ...base.deductions, ...(parsed.deductions ?? {}) },
        heirs: {
          ...base.heirs,
          ...(parsed.heirs ?? {}),
          predeceasedChildren: Array.isArray(parsed.heirs?.predeceasedChildren)
            ? parsed.heirs.predeceasedChildren
            : [],
        },
      };
    }
  } catch {
    // ignore storage errors
  }
  return createDefaultInheritanceInput();
}

function loadHistory(): SavedInheritanceRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
  } catch {
    return [];
  }
}

function NumField({
  label,
  hint,
  value,
  currencySymbol,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  currencySymbol: string;
  onChange: (n: number) => void;
}) {
  return (
    <div className="min-w-0">
      <label className="noor-label !mb-1 !normal-case !tracking-normal text-foreground">{label}</label>
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 text-xs font-semibold text-muted-foreground">
          {currencySymbol}
        </span>
        <input
          type="number"
          min={0}
          step="any"
          inputMode="decimal"
          value={value === 0 ? '' : value}
          placeholder="0"
          onChange={(e) => {
            const parsed = Number(e.target.value);
            onChange(Number.isFinite(parsed) && parsed >= 0 ? parsed : 0);
          }}
          dir="ltr"
          className="noor-input pl-12 text-right font-display tabular-nums"
        />
      </div>
      {hint && <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
}

function CounterRow({
  icon,
  label,
  hint,
  value,
  max = 30,
  onChange,
}: {
  icon: string;
  label: string;
  hint?: string;
  value: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/65 px-3 py-2.5">
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <i className={`${icon} shrink-0 text-base text-primary`} />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-foreground sm:text-sm">{label}</p>
          {hint && <p className="text-[10px] leading-snug text-muted-foreground">{hint}</p>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5" dir="ltr">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          aria-label={`Decrease ${label}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-sm font-bold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-35"
        >
          −
        </button>
        <span className="min-w-[28px] text-center font-display text-sm font-bold tabular-nums text-foreground">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-sm font-bold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-35"
        >
          +
        </button>
      </div>
    </div>
  );
}

export function InheritanceWizard() {
  const { lang, showToast } = useApp();
  const { openSaveModal } = useCollection();

  const [input, setInput] = useState<InheritanceInput>(() => loadDraft());
  const [step, setStep] = useState<number>(1);
  const [history, setHistory] = useState<SavedInheritanceRecord[]>(() => loadHistory());
  const [showHistory, setShowHistory] = useState(false);
  const [showExtendedHeirs, setShowExtendedHeirs] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);

  const isUr = lang === 'ur';
  const dir = isUr ? 'rtl' : 'ltr';
  const currencyMeta = CURRENCY_META[input.currency] ?? CURRENCY_META.PKR;

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(input));
    } catch {
      // ignore quota errors
    }
  }, [input]);

  const estateSummary = useMemo(
    () => calculateEstateSummary(input.assets, input.deductions),
    [input.assets, input.deductions]
  );

  const result = useMemo(() => calculateInheritance(input), [input]);

  const goToStep = (next: number) => {
    setStep(Math.max(1, Math.min(5, next)));
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateAssets = (patch: Partial<InheritanceInput['assets']>) =>
    setInput((prev) => ({ ...prev, assets: { ...prev.assets, ...patch } }));

  const updateDeductions = (patch: Partial<InheritanceInput['deductions']>) =>
    setInput((prev) => ({ ...prev, deductions: { ...prev.deductions, ...patch } }));

  const updateHeirs = (patch: Partial<InheritanceInput['heirs']>) =>
    setInput((prev) => ({ ...prev, heirs: { ...prev.heirs, ...patch } }));

  const addPredeceasedBranch = (relation: 'predeceased_son' | 'predeceased_daughter') => {
    const id = `pd-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const nextGroup: PredeceasedChildGroup = {
      id,
      relation,
      label:
        relation === 'predeceased_son'
          ? it(lang, { en: 'Predeceased Son', ur: 'متوفی بیٹا', roman: 'Faut Shuda Beta' })
          : it(lang, { en: 'Predeceased Daughter', ur: 'متوفی بیٹی', roman: 'Faut Shuda Beti' }),
      survivingSons: 1,
      survivingDaughters: 0,
    };
    updateHeirs({ predeceasedChildren: [...input.heirs.predeceasedChildren, nextGroup] });
  };

  const updatePredeceasedBranch = (id: string, patch: Partial<PredeceasedChildGroup>) => {
    updateHeirs({
      predeceasedChildren: input.heirs.predeceasedChildren.map((g) =>
        g.id === id ? { ...g, ...patch } : g
      ),
    });
  };

  const removePredeceasedBranch = (id: string) => {
    updateHeirs({
      predeceasedChildren: input.heirs.predeceasedChildren.filter((g) => g.id !== id),
    });
  };

  const handleSaveLocally = () => {
    const title =
      input.deceasedName.trim() ||
      it(lang, {
        en: `${input.gender === 'male' ? 'Estate of Late (Male)' : 'Estate of Late (Female)'} · ${formatMoney(estateSummary.netDistributableEstate, input.currency)}`,
        ur: `${input.gender === 'male' ? 'مرحوم کا ترکہ' : 'مرحومہ کا ترکہ'} · ${formatMoney(estateSummary.netDistributableEstate, input.currency)}`,
        roman: `Tarka · ${formatMoney(estateSummary.netDistributableEstate, input.currency)}`,
      });
    const rec: SavedInheritanceRecord = {
      id: `inh-${Date.now()}`,
      title,
      savedAt: Date.now(),
      input,
      result,
    };
    const next = [rec, ...history].slice(0, 20);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
    showToast(
      it(lang, {
        en: 'Calculation saved to device history',
        ur: 'حساب محفوظ ہو گیا ہے',
        roman: 'Hisab save ho gaya hai',
      })
    );
  };

  const handleSaveToCollection = () => {
    const summaryLinesEn = result.rows
      .map((r) => `• ${r.label.en}: ${r.fractionStr} (${formatPct(r.percentage)}) = ${formatMoney(r.amount, input.currency)}`)
      .join('\n');
    const summaryLinesUr = result.rows
      .map((r) => `• ${r.label.ur}: ${r.fractionStr} (${formatPct(r.percentage)}) = ${formatMoney(r.amount, input.currency)}`)
      .join('\n');
    const title = input.deceasedName.trim()
      ? `Inheritance: ${input.deceasedName.trim()}`
      : `Islamic Inheritance (${formatMoney(estateSummary.netDistributableEstate, input.currency)})`;

    openSaveModal({
      canonicalKey: `inheritance:${result.calculatedAt}:${estateSummary.netDistributableEstate}`,
      kind: 'note',
      title,
      titleUr: input.deceasedName.trim() ? `وراثت: ${input.deceasedName.trim()}` : 'اسلامی وراثت کا حساب',
      subtitle: `${input.framework === 'mflo1961' ? 'MFLO 1961 Sec. 4' : 'Classical Sunni Fiqh'} · Asl ${result.finalAslAlMasalah}`,
      englishText: `Net Distributable Estate: ${formatMoney(estateSummary.netDistributableEstate, input.currency)}\n\n${summaryLinesEn}`,
      urduText: `قابلِ تقسیم خالص ترکہ: ${formatMoney(estateSummary.netDistributableEstate, input.currency)}\n\n${summaryLinesUr}`,
      reference: result.quranReferences.map((q) => q.ref).join(', '),
      href: '/tools/inheritance',
    });
  };

  const handleExportPdf = async () => {
    setExportingPdf(true);
    try {
      await exportInheritanceReportPdf(input, result, lang);
      showToast(
        it(lang, {
          en: 'PDF report exported',
          ur: 'پی ڈی ایف رپورٹ تیار ہو گئی',
          roman: 'PDF report export ho gayi',
        })
      );
    } catch {
      showToast(
        it(lang, {
          en: 'Could not generate PDF on this device',
          ur: 'پی ڈی ایف تیار کرنے میں مسئلہ پیش آیا',
          roman: 'PDF banane mein masla aaya',
        })
      );
    } finally {
      setExportingPdf(false);
    }
  };

  const handleResetAll = () => {
    const fresh = createDefaultInheritanceInput();
    setInput(fresh);
    setStep(1);
    showToast(
      it(lang, {
        en: 'Calculator reset',
        ur: 'کیلکولیٹر دوبارہ شروع کیا گیا',
        roman: 'Calculator reset ho gaya',
      })
    );
  };

  const handleDeleteHistory = (id: string) => {
    const next = history.filter((h) => h.id !== id);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4 pb-6" dir={dir}>
      <PageHeader
        eyebrow={it(lang, { en: 'Islamic Finance & Fiqh', ur: 'اسلامی فرائض و وراثت', roman: 'Islami Faraid' })}
        title={it(lang, { en: 'Inheritance Calculator', ur: 'وراثت کیلکولیٹر (میراث)', roman: 'Wirasat Calculator' })}
        subtitle={it(lang, {
          en: 'Step-by-step exact Faraid calculation with deductions, Awl, Radd, Hajb, Umariyyatain & MFLO 1961 option.',
          ur: 'ترکہ، قرض، وصیت (1/3 حد)، عول، رد، حجب، عمریتین اور پاکستان آرڈیننس 1961 کی مکمل سہولت کے ساتھ۔',
          roman: 'Tarka, qarz, wasiyyat (1/3 limit), Awl, Radd, Hajb aur MFLO 1961 ke saath mukammal hisab.',
        })}
        backTo="/tools"
        icon="ri-scales-3-line"
        actions={
          history.length > 0 ? (
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="noor-btn-ghost !px-3 !py-1.5 !text-xs"
            >
              <i className="ri-history-line" />
              <span>
                {it(lang, { en: `Saved (${history.length})`, ur: `محفوظ (${history.length})`, roman: `Saved (${history.length})` })}
              </span>
            </button>
          ) : undefined
        }
      />

      {/* Saved History Drawer */}
      {showHistory && history.length > 0 && (
        <section className="noor-card space-y-2 p-3.5 sm:p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {it(lang, { en: 'Saved Calculations', ur: 'محفوظ شدہ حسابات', roman: 'Saved Hisab' })}
            </h2>
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
              aria-label="Close history"
            >
              <i className="ri-close-line" />
            </button>
          </div>
          <div className="divide-y divide-border/60 rounded-xl border border-border bg-surface/60">
            {history.map((rec) => (
              <div key={rec.id} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setInput(rec.input);
                    setShowHistory(false);
                    goToStep(5);
                  }}
                  className="min-w-0 flex-1 cursor-pointer text-left rtl:text-right"
                >
                  <p className="truncate text-xs font-bold text-foreground">{rec.title}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(rec.savedAt).toLocaleDateString()} ·{' '}
                    {rec.input.framework === 'mflo1961' ? 'MFLO 1961' : 'Classical'} ·{' '}
                    {rec.result.rows.length} {it(lang, { en: 'heirs', ur: 'ورثاء', roman: 'waris' })}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteHistory(rec.id)}
                  aria-label="Delete saved calculation"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                >
                  <i className="ri-delete-bin-line text-sm" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4-Step + Result Progress Bar */}
      <nav aria-label="Inheritance calculator steps" className="noor-card p-2 sm:p-2.5">
        <div className="grid grid-cols-5 gap-1">
          {STEPS.map((s) => {
            const active = step === s.id;
            const completed = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToStep(s.id)}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-center transition-colors ${
                  active
                    ? 'noor-btn-selected shadow-soft'
                    : completed
                      ? 'bg-primary/10 text-primary hover:bg-primary/15'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <i className={`${completed && !active ? 'ri-check-line' : s.icon} text-sm sm:text-base`} />
                <span className="truncate max-w-full text-[10px] font-semibold leading-tight sm:text-[11px]">
                  {it(lang, s)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* STEP 1: DECEASED INFORMATION */}
      {step === 1 && (
        <section className="noor-card space-y-5 p-4 sm:p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {it(lang, { en: 'Step 1 of 4', ur: 'مرحلہ ۱ از ۴', roman: 'Step 1 / 4' })}
            </p>
            <h2 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
              {it(lang, {
                en: 'Deceased Person Information',
                ur: 'مرحوم / مرحومہ کی معلومات',
                roman: 'Mayyit ki Maloomat',
              })}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {it(lang, {
                en: 'Choose the deceased person’s gender, currency, and calculation framework.',
                ur: 'مرحوم/مرحومہ کی جنس، کرنسی اور شرعی/قانونی طریقہ کار منتخب کریں۔',
                roman: 'Gender, currency aur tariqa-e-hisab chunein.',
              })}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="noor-label">
                {it(lang, { en: 'Deceased Name (Optional)', ur: 'نام (اختیاری)', roman: 'Naam (Optional)' })}
              </label>
              <input
                type="text"
                value={input.deceasedName}
                onChange={(e) => setInput((prev) => ({ ...prev, deceasedName: e.target.value }))}
                placeholder={it(lang, {
                  en: 'e.g. Estate of Late Muhammad',
                  ur: 'مثلاً: مرحوم محمد صاحب',
                  roman: 'Maslan: Marhoom Muhammad',
                })}
                className="noor-input"
              />
            </div>

            <div>
              <label className="noor-label">
                {it(lang, { en: 'Currency', ur: 'کرنسی', roman: 'Currency' })}
              </label>
              <select
                value={input.currency}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, currency: e.target.value as InheritanceCurrency }))
                }
                className="noor-input cursor-pointer"
              >
                {(Object.keys(CURRENCY_META) as InheritanceCurrency[]).map((code) => (
                  <option key={code} value={code} className="bg-background">
                    {it(lang, CURRENCY_META[code].name)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="noor-label">
              {it(lang, { en: 'Deceased Gender', ur: 'میت کی جنس', roman: 'Mayyit ki Jins' })}
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  { id: 'male', icon: 'ri-men-line', en: 'Male', ur: 'مرد', roman: 'Mard' },
                  { id: 'female', icon: 'ri-women-line', en: 'Female', ur: 'خاتون', roman: 'Aurat' },
                ] as const
              ).map((g) => {
                const active = input.gender === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        gender: g.id,
                        heirs: {
                          ...prev.heirs,
                          spouseCount:
                            g.id === 'female'
                              ? Math.min(1, prev.heirs.spouseCount)
                              : prev.heirs.spouseCount,
                        },
                      }))
                    }
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
                      active
                        ? 'noor-btn-selected shadow-soft'
                        : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                    }`}
                  >
                    <i className={`${g.icon} text-lg`} />
                    <span>{it(lang, g)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="noor-label">
              {it(lang, {
                en: 'Legal / Fiqh Framework',
                ur: 'فقہی و قانونی طریقہ کار',
                roman: 'Fiqhi o Qanooni Tariqa',
              })}
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setInput((prev) => ({ ...prev, framework: 'classical' }))}
                className={`cursor-pointer rounded-xl border p-3.5 text-left transition-colors rtl:text-right ${
                  input.framework === 'classical'
                    ? 'border-primary bg-primary/10 ring-1 ring-primary/35'
                    : 'border-border bg-surface/65 hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground sm:text-sm">
                    {it(lang, {
                      en: 'Classical Sunni Fiqh',
                      ur: 'کلاسیکل سنی فقہ (جمہور / حنفی)',
                      roman: 'Classical Sunni Fiqh',
                    })}
                  </span>
                  {input.framework === 'classical' && (
                    <i className="ri-checkbox-circle-fill text-primary" />
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {it(lang, {
                    en: 'Standard Quranic shares (Ashab al-Furud), Asabah, Hajb, Umariyyatain, Awl & Radd.',
                    ur: 'مستند قرآنی حصے، عصبہ، حجب، عمریتین، عول اور رد کے بنیادی اصول۔',
                    roman: 'Standard Qurani hissay, Asabah, Hajb, Umariyyatain, Awl aur Radd.',
                  })}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setInput((prev) => ({ ...prev, framework: 'mflo1961' }))}
                className={`cursor-pointer rounded-xl border p-3.5 text-left transition-colors rtl:text-right ${
                  input.framework === 'mflo1961'
                    ? 'border-primary bg-primary/10 ring-1 ring-primary/35'
                    : 'border-border bg-surface/65 hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground sm:text-sm">
                    {it(lang, {
                      en: 'Pakistan MFLO 1961 Sec. 4',
                      ur: 'پاکستان آرڈیننس 1961 دفعہ 4',
                      roman: 'Pakistan MFLO 1961 Sec. 4',
                    })}
                  </span>
                  {input.framework === 'mflo1961' && (
                    <i className="ri-checkbox-circle-fill text-primary" />
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {it(lang, {
                    en: 'Includes per-stirpes representation for orphaned grandchildren of predeceased children (with scholarly note).',
                    ur: 'متوفی بیٹے/بیٹی کی اولاد کو قائم مقام وارث شامل کرتا ہے (فقہی وضاحت کے ساتھ)۔',
                    roman: 'Faut shuda aulaad ke bachon ko qayam-maqam waris shamil karta hai.',
                  })}
                </p>
              </button>
            </div>
          </div>

          <div className="flex justify-end border-t border-border/70 pt-4">
            <button type="button" onClick={() => goToStep(2)} className="noor-btn-primary">
              <span>{it(lang, { en: 'Next: Estate & Assets', ur: 'اگلا: اثاثے و ترکہ', roman: 'Agla: Jaidad' })}</span>
              <i className="ri-arrow-right-line rtl:rotate-180" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: ESTATE & ASSETS */}
      {step === 2 && (
        <section className="noor-card space-y-5 p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {it(lang, { en: 'Step 2 of 4', ur: 'مرحلہ ۲ از ۴', roman: 'Step 2 / 4' })}
              </p>
              <h2 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                {it(lang, { en: 'Estate & Assets', ur: 'ترکہ اور تمام اثاثے', roman: 'Tarka aur Asasay' })}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {it(lang, {
                  en: 'Enter market value of all wealth owned solely by the deceased.',
                  ur: 'مرحوم/مرحومہ کی ذاتی ملکیت کے تمام اثاثوں کی موجودہ بازاری قیمت درج کریں۔',
                  roman: 'Mayyit ki malkiyat ke tamam asasay ki market value likhein.',
                })}
              </p>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                {it(lang, { en: 'Gross Estate', ur: 'کل ترکہ', roman: 'Kul Tarka' })}
              </p>
              <p className="font-display text-base font-bold tabular-nums text-foreground">
                {formatMoney(estateSummary.grossEstate, input.currency)}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumField
              label={it(lang, { en: 'Cash & Bank Balances', ur: 'نقد رقم اور بینک بیلنس', roman: 'Cash & Bank Balance' })}
              value={input.assets.cashAndBank}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ cashAndBank: n })}
            />
            <NumField
              label={it(lang, { en: 'Gold & Silver (Market Value)', ur: 'سونا اور چاندی (موجودہ قیمت)', roman: 'Sona aur Chandi' })}
              value={input.assets.goldAndSilver}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ goldAndSilver: n })}
            />
            <NumField
              label={it(lang, { en: 'Real Estate, Houses & Plots', ur: 'جائیداد، مکانات، زمینیں و پلاٹس', roman: 'Property / Plots / Ghar' })}
              value={input.assets.propertyAndLand}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ propertyAndLand: n })}
            />
            <NumField
              label={it(lang, { en: 'Business, Shares & Investments', ur: 'کاروبار، شیئرز اور سرمایہ کاری', roman: 'Business & Investments' })}
              value={input.assets.businessAndInvestments}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ businessAndInvestments: n })}
            />
            <NumField
              label={it(lang, { en: 'Vehicles & Other Assets', ur: 'گاڑیاں اور دیگر اثاثے', roman: 'Gaariyan aur Deegar Asasay' })}
              value={input.assets.vehiclesAndOther}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ vehiclesAndOther: n })}
            />
            <NumField
              label={it(lang, { en: 'Receivables (Money Owed to Deceased)', ur: 'وصول طلب قرضے / بقایاجات', roman: 'Wasool Talab Raqam' })}
              value={input.assets.receivables}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateAssets({ receivables: n })}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
            <button type="button" onClick={() => goToStep(1)} className="noor-btn-ghost">
              <i className="ri-arrow-left-line rtl:rotate-180" />
              <span>{it(lang, { en: 'Previous', ur: 'پچھلا', roman: 'Pichla' })}</span>
            </button>
            <button type="button" onClick={() => goToStep(3)} className="noor-btn-primary">
              <span>{it(lang, { en: 'Next: Deductions & Wasiyyat', ur: 'اگلا: واجبات اور وصیت', roman: 'Agla: Qarz & Wasiyyat' })}</span>
              <i className="ri-arrow-right-line rtl:rotate-180" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: DEDUCTIONS, DEBTS & WASIYYAT */}
      {step === 3 && (
        <section className="noor-card space-y-5 p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {it(lang, { en: 'Step 3 of 4', ur: 'مرحلہ ۳ از ۴', roman: 'Step 3 / 4' })}
              </p>
              <h2 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                {it(lang, {
                  en: 'Deductions, Debts & Wasiyyat',
                  ur: 'تکفین، قرضے، مہر اور وصیت',
                  roman: 'Kafan-Dafan, Qarz, Mehr aur Wasiyyat',
                })}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {it(lang, {
                  en: 'Mandatory obligations are deducted BEFORE inheritance shares (Quran 4:11–12).',
                  ur: 'وراثت کی تقسیم سے پہلے کفن دفن، قرضے، واجب مہر اور جائز وصیت ادا کی جاتی ہے۔',
                  roman: 'Taqseem se pehle kafan-dafan, qarz, mehr aur jaiz wasiyyat ada hoti hai.',
                })}
              </p>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                {it(lang, { en: 'Net Distributable', ur: 'قابلِ تقسیم ترکہ', roman: 'Khalis Tarka' })}
              </p>
              <p className="font-display text-base font-bold tabular-nums text-foreground">
                {formatMoney(estateSummary.netDistributableEstate, input.currency)}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumField
              label={it(lang, { en: '1. Funeral & Burial Expenses', ur: '۱۔ تجہیز و تکفین کے اخراجات', roman: '1. Kafan-Dafan ke Akhrajat' })}
              hint={it(lang, { en: 'Reasonable customary burial costs.', ur: 'مناسب و شرعی کفن دفن کا خرچہ۔', roman: 'Munasib kafan-dafan kharch.' })}
              value={input.deductions.funeralExpenses}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateDeductions({ funeralExpenses: n })}
            />
            <NumField
              label={it(lang, { en: '2. Debts & Liabilities', ur: '۲۔ قرضے اور واجب الادا رقم', roman: '2. Qarzay aur Wajibat' })}
              hint={it(lang, { en: 'Personal loans, unpaid bills, unpaid Zakat/obligations.', ur: 'ذاتی قرضے، بینک لون، واجب الادا بلز وغیرہ۔', roman: 'Zaati qarzay, bank loan waghera.' })}
              value={input.deductions.debtsAndLoans}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateDeductions({ debtsAndLoans: n })}
            />
            <NumField
              label={it(lang, { en: '3. Unpaid Mehr (Dower)', ur: '۳۔ غیر ادا شدہ حق مہر', roman: '3. Ghair Ada Shuda Mehr' })}
              hint={it(lang, { en: 'If deceased was a husband and Mehr remains unpaid.', ur: 'اگر شوہر فوت ہوا اور مہر ادا نہ ہوا ہو۔', roman: 'Agar shohar ka mehr baaqi ho.' })}
              value={input.deductions.unpaidMehr}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateDeductions({ unpaidMehr: n })}
            />
            <NumField
              label={it(lang, { en: '4. Valid Wasiyyat (Will)', ur: '۴۔ وصیت (غیر وارث کے لیے)', roman: '4. Wasiyyat (Will)' })}
              hint={it(lang, {
                en: `Max 1/3 limit without heirs’ consent: ${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}`,
                ur: `ورثاء کی رضامندی کے بغیر زیادہ سے زیادہ 1/3 حد: ${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}`,
                roman: `Max 1/3 limit: ${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}`,
              })}
              value={input.deductions.wasiyyatAmount}
              currencySymbol={currencyMeta.symbol}
              onChange={(n) => updateDeductions({ wasiyyatAmount: n })}
            />
          </div>

          {input.deductions.wasiyyatAmount > estateSummary.wasiyyatMaxAllowed + 0.005 && (
            <div className="space-y-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs">
              <div className="flex items-start gap-2">
                <i className="ri-error-warning-line mt-0.5 shrink-0 text-base text-amber-600 dark:text-amber-400" />
                <p className="leading-relaxed text-foreground">
                  {it(lang, {
                    en: `Entered Wasiyyat exceeds 1/3 (${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}). Per Sahih Bukhari 2742, it is capped at 1/3 unless all adult legal heirs unanimously consent after death.`,
                    ur: `درج کردہ وصیت ایک تہائی (${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}) سے زیادہ ہے۔ صحیح بخاری 2742 کے مطابق تمام بالغ ورثاء کی اجازت کے بغیر صرف 1/3 نافذ ہوگی۔`,
                    roman: `Wasiyyat 1/3 (${formatMoney(estateSummary.wasiyyatMaxAllowed, input.currency)}) se zyada hai. Tamaam baligh warison ki ijazat ke baghair 1/3 limit lagay gi.`,
                  })}
                </p>
              </div>
              <label className="flex cursor-pointer items-center gap-2 pt-1 font-semibold text-foreground">
                <input
                  type="checkbox"
                  checked={input.deductions.heirsConsentForExtraWasiyyat}
                  onChange={(e) =>
                    updateDeductions({ heirsConsentForExtraWasiyyat: e.target.checked })
                  }
                  className="h-4 w-4 cursor-pointer accent-[rgb(var(--n-primary))]"
                />
                <span>
                  {it(lang, {
                    en: 'All adult heirs unanimously consent to Wasiyyat exceeding 1/3',
                    ur: 'تمام بالغ ورثاء نے 1/3 سے زائد وصیت پر اتفاق کر لیا ہے',
                    roman: 'Tamam baligh waris 1/3 se zyada wasiyyat par razi hain',
                  })}
                </span>
              </label>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-surface/65 p-3 text-xs sm:grid-cols-4">
            <div>
              <p className="text-[10px] text-muted-foreground">{it(lang, { en: 'Gross Estate', ur: 'کل ترکہ', roman: 'Gross' })}</p>
              <p className="font-display font-bold text-foreground">{formatMoney(estateSummary.grossEstate, input.currency)}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">{it(lang, { en: 'After Debts/Mehr', ur: 'قرض کے بعد', roman: 'After Debts' })}</p>
              <p className="font-display font-bold text-foreground">{formatMoney(estateSummary.afterMandatoryObligations, input.currency)}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">{it(lang, { en: 'Applied Wasiyyat', ur: 'نافذ وصیت', roman: 'Wasiyyat' })}</p>
              <p className="font-display font-bold text-primary">{formatMoney(estateSummary.wasiyyatApplied, input.currency)}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">{it(lang, { en: 'Net Estate', ur: 'خالص ترکہ', roman: 'Net Estate' })}</p>
              <p className="font-display font-bold text-primary">{formatMoney(estateSummary.netDistributableEstate, input.currency)}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
            <button type="button" onClick={() => goToStep(2)} className="noor-btn-ghost">
              <i className="ri-arrow-left-line rtl:rotate-180" />
              <span>{it(lang, { en: 'Previous', ur: 'پچھلا', roman: 'Pichla' })}</span>
            </button>
            <button type="button" onClick={() => goToStep(4)} className="noor-btn-primary">
              <span>{it(lang, { en: 'Next: Family & Heirs', ur: 'اگلا: ورثاء کی تفصیل', roman: 'Agla: Waris' })}</span>
              <i className="ri-arrow-right-line rtl:rotate-180" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 4: FAMILY MEMBERS & ELIGIBLE HEIRS */}
      {step === 4 && (
        <section className="noor-card space-y-5 p-4 sm:p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {it(lang, { en: 'Step 4 of 4', ur: 'مرحلہ ۴ از ۴', roman: 'Step 4 / 4' })}
            </p>
            <h2 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
              {it(lang, {
                en: 'Surviving Family Members & Heirs',
                ur: 'زندہ خاندان کے افراد اور ورثاء',
                roman: 'Zinda Khandan ke Afrad aur Waris',
              })}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {it(lang, {
                en: 'Select every living relative at the time of death. Blocking (Hajb) rules are applied automatically.',
                ur: 'وفات کے وقت زندہ رشتہ داروں کی تعداد درج کریں۔ حجب (محرومی) کے اصول خودکار طریقے سے لاگو ہوں گے۔',
                roman: 'Wafat ke waqt zinda rishtedaron ki tadaad likhein. Hajb ke usool khudkar laagu honge.',
              })}
            </p>
          </div>

          {/* Primary Family */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {it(lang, { en: 'Spouse, Parents & Children', ur: 'شریکِ حیات، والدین اور اولاد', roman: 'Spouse, Walidain aur Aulaad' })}
            </h3>

            {input.gender === 'male' ? (
              <CounterRow
                icon="ri-heart-line"
                label={it(lang, { en: 'Surviving Wife / Wives', ur: 'زندہ بیوی / بیویاں', roman: 'Zinda Biwi / Biwiyan' })}
                hint={it(lang, { en: 'Maximum 4 in Islamic law', ur: 'زیادہ سے زیادہ ۴', roman: 'Zyada se zyada 4' })}
                value={input.heirs.spouseCount}
                max={4}
                onChange={(n) => updateHeirs({ spouseCount: n })}
              />
            ) : (
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-surface/65 px-3 py-3">
                <span className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                  <i className="ri-heart-line text-primary" />
                  {it(lang, { en: 'Surviving Husband', ur: 'زندہ شوہر', roman: 'Zinda Shohar' })}
                </span>
                <input
                  type="checkbox"
                  checked={input.heirs.spouseCount > 0}
                  onChange={(e) => updateHeirs({ spouseCount: e.target.checked ? 1 : 0 })}
                  className="h-4 w-4 cursor-pointer accent-[rgb(var(--n-primary))]"
                />
              </label>
            )}

            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-surface/65 px-3 py-3">
                <span className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                  <i className="ri-user-line text-primary" />
                  {it(lang, { en: 'Father (Alive)', ur: 'والد (زندہ)', roman: 'Walid (Zinda)' })}
                </span>
                <input
                  type="checkbox"
                  checked={input.heirs.father}
                  onChange={(e) => updateHeirs({ father: e.target.checked })}
                  className="h-4 w-4 cursor-pointer accent-[rgb(var(--n-primary))]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-surface/65 px-3 py-3">
                <span className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                  <i className="ri-user-heart-line text-primary" />
                  {it(lang, { en: 'Mother (Alive)', ur: 'والدہ (زندہ)', roman: 'Walida (Zinda)' })}
                </span>
                <input
                  type="checkbox"
                  checked={input.heirs.mother}
                  onChange={(e) => updateHeirs({ mother: e.target.checked })}
                  className="h-4 w-4 cursor-pointer accent-[rgb(var(--n-primary))]"
                />
              </label>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <CounterRow
                icon="ri-user-smile-line"
                label={it(lang, { en: 'Living Sons', ur: 'زندہ بیٹے', roman: 'Zinda Bete' })}
                value={input.heirs.sons}
                onChange={(n) => updateHeirs({ sons: n })}
              />
              <CounterRow
                icon="ri-user-smile-line"
                label={it(lang, { en: 'Living Daughters', ur: 'زندہ بیٹیاں', roman: 'Zinda Betiyan' })}
                value={input.heirs.daughters}
                onChange={(n) => updateHeirs({ daughters: n })}
              />
            </div>
          </div>

          {/* MFLO 1961 Section 4 Predeceased Children */}
          {input.framework === 'mflo1961' && (
            <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold text-primary">
                    {it(lang, {
                      en: 'MFLO 1961 Sec. 4 — Predeceased Children',
                      ur: 'آرڈیننس 1961 دفعہ 4 — متوفی اولاد کی شاخیں',
                      roman: 'MFLO 1961 — Faut Shuda Aulaad',
                    })}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    {it(lang, {
                      en: 'Add a predeceased son/daughter only if they left surviving children.',
                      ur: 'صرف اس متوفی بیٹے یا بیٹی کو شامل کریں جن کی اولاد زندہ ہے۔',
                      roman: 'Sirf woh faut shuda bacha shamil karein jiske bachay zinda hain.',
                    })}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => addPredeceasedBranch('predeceased_son')}
                    className="noor-btn-ghost !px-2.5 !py-1 !text-[11px]"
                  >
                    + {it(lang, { en: 'Predeceased Son', ur: 'متوفی بیٹا', roman: 'Beta' })}
                  </button>
                  <button
                    type="button"
                    onClick={() => addPredeceasedBranch('predeceased_daughter')}
                    className="noor-btn-ghost !px-2.5 !py-1 !text-[11px]"
                  >
                    + {it(lang, { en: 'Predeceased Daughter', ur: 'متوفی بیٹی', roman: 'Beti' })}
                  </button>
                </div>
              </div>

              {input.heirs.predeceasedChildren.map((g, idx) => (
                <div key={g.id} className="space-y-2 rounded-xl border border-border bg-card p-3">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={g.label ?? ''}
                      onChange={(e) => updatePredeceasedBranch(g.id, { label: e.target.value })}
                      placeholder={
                        g.relation === 'predeceased_son'
                          ? `Predeceased Son #${idx + 1}`
                          : `Predeceased Daughter #${idx + 1}`
                      }
                      className="noor-input !py-1.5 !text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => removePredeceasedBranch(g.id)}
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                      aria-label="Remove branch"
                    >
                      <i className="ri-close-line" />
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <CounterRow
                      icon="ri-user-line"
                      label={it(lang, { en: 'Surviving Sons', ur: 'زندہ بیٹے (پوتے/نواسے)', roman: 'Zinda Bete' })}
                      value={g.survivingSons}
                      onChange={(n) => updatePredeceasedBranch(g.id, { survivingSons: n })}
                    />
                    <CounterRow
                      icon="ri-user-line"
                      label={it(lang, { en: 'Surviving Daughters', ur: 'زندہ بیٹیاں (پوتیاں/نواسیاں)', roman: 'Zinda Betiyan' })}
                      value={g.survivingDaughters}
                      onChange={(n) => updatePredeceasedBranch(g.id, { survivingDaughters: n })}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Toggle Extended Heirs */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setShowExtendedHeirs((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-border bg-surface/70 px-4 py-3 text-xs font-bold text-foreground transition-colors hover:border-primary/40"
            >
              <span className="flex items-center gap-2">
                <i className="ri-node-tree text-primary" />
                {it(lang, {
                  en: 'Grandparents, Grandchildren, Siblings & Extended Relatives',
                  ur: 'دادا/دادی/نانی، پوتے/پوتیاں، بہن بھائی، بھتیجے اور چچا',
                  roman: 'Dada/Dadi/Nani, Pote/Potiyan, Behan-Bhai & Deegar Rishtedar',
                })}
              </span>
              <i className={showExtendedHeirs ? 'ri-arrow-up-s-line text-lg' : 'ri-arrow-down-s-line text-lg'} />
            </button>

            {showExtendedHeirs && (
              <div className="space-y-4 rounded-xl border border-border bg-surface/40 p-3.5">
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {it(lang, { en: 'Grandparents & Grandchildren', ur: 'اجداد اور پوتے پوتیاں', roman: 'Grandparents & Grandchildren' })}
                  </h4>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {(
                      [
                        { key: 'paternalGrandfather', en: 'Paternal Grandfather', ur: 'دادا', roman: 'Dada' },
                        { key: 'paternalGrandmother', en: 'Paternal Grandmother', ur: 'دادی', roman: 'Dadi' },
                        { key: 'maternalGrandmother', en: 'Maternal Grandmother', ur: 'نانی', roman: 'Nani' },
                      ] as const
                    ).map((gp) => (
                      <label
                        key={gp.key}
                        className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-semibold text-foreground"
                      >
                        <span>{it(lang, gp)}</span>
                        <input
                          type="checkbox"
                          checked={input.heirs[gp.key]}
                          onChange={(e) => updateHeirs({ [gp.key]: e.target.checked })}
                          className="h-4 w-4 cursor-pointer accent-[rgb(var(--n-primary))]"
                        />
                      </label>
                    ))}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <CounterRow
                      icon="ri-user-line"
                      label={it(lang, { en: "Son's Sons (Grandsons)", ur: 'پوتے', roman: 'Pote' })}
                      value={input.heirs.sonsSons}
                      onChange={(n) => updateHeirs({ sonsSons: n })}
                    />
                    <CounterRow
                      icon="ri-user-line"
                      label={it(lang, { en: "Son's Daughters (Granddaughters)", ur: 'پوتیاں', roman: 'Potiyan' })}
                      value={input.heirs.sonsDaughters}
                      onChange={(n) => updateHeirs({ sonsDaughters: n })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {it(lang, { en: 'Siblings (Full, Paternal Half & Maternal Half)', ur: 'سگے، علاتی اور اخیافی بہن بھائی', roman: 'Behan aur Bhai' })}
                  </h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <CounterRow
                      icon="ri-team-line"
                      label={it(lang, { en: 'Full Brothers', ur: 'سگے بھائی', roman: 'Sage Bhai' })}
                      value={input.heirs.fullBrothers}
                      onChange={(n) => updateHeirs({ fullBrothers: n })}
                    />
                    <CounterRow
                      icon="ri-team-line"
                      label={it(lang, { en: 'Full Sisters', ur: 'سگی بہنیں', roman: 'Sagi Behnein' })}
                      value={input.heirs.fullSisters}
                      onChange={(n) => updateHeirs({ fullSisters: n })}
                    />
                    <CounterRow
                      icon="ri-user-follow-line"
                      label={it(lang, { en: 'Paternal Half-Brothers', ur: 'علاتی بھائی (باپ سے)', roman: 'Allati Bhai' })}
                      value={input.heirs.consanguineBrothers}
                      onChange={(n) => updateHeirs({ consanguineBrothers: n })}
                    />
                    <CounterRow
                      icon="ri-user-follow-line"
                      label={it(lang, { en: 'Paternal Half-Sisters', ur: 'علاتی بہنیں (باپ سے)', roman: 'Allati Behnein' })}
                      value={input.heirs.consanguineSisters}
                      onChange={(n) => updateHeirs({ consanguineSisters: n })}
                    />
                    <CounterRow
                      icon="ri-user-star-line"
                      label={it(lang, { en: 'Maternal Half-Brothers', ur: 'اخیافی بھائی (ماں سے)', roman: 'Akhyafi Bhai' })}
                      hint={it(lang, { en: 'Share equally with maternal sisters', ur: 'مرد و عورت برابر حصہ', roman: 'Barabar hissa' })}
                      value={input.heirs.uterineBrothers}
                      onChange={(n) => updateHeirs({ uterineBrothers: n })}
                    />
                    <CounterRow
                      icon="ri-user-star-line"
                      label={it(lang, { en: 'Maternal Half-Sisters', ur: 'اخیافی بہنیں (ماں سے)', roman: 'Akhyafi Behnein' })}
                      value={input.heirs.uterineSisters}
                      onChange={(n) => updateHeirs({ uterineSisters: n })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {it(lang, { en: 'Remote Male Residuaries (Asabah)', ur: 'دور کے عصبہ رشتہ دار', roman: 'Deegar Asabah' })}
                  </h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <CounterRow
                      icon="ri-user-add-line"
                      label={it(lang, { en: "Full Brother's Sons", ur: 'بھتیجے (سگے بھائی کے بیٹے)', roman: 'Bhatije' })}
                      value={input.heirs.fullBrothersSons}
                      onChange={(n) => updateHeirs({ fullBrothersSons: n })}
                    />
                    <CounterRow
                      icon="ri-user-add-line"
                      label={it(lang, { en: 'Full Paternal Uncles', ur: 'چچا (سگے)', roman: 'Chacha (Sage)' })}
                      value={input.heirs.fullPaternalUncles}
                      onChange={(n) => updateHeirs({ fullPaternalUncles: n })}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
            <button type="button" onClick={() => goToStep(3)} className="noor-btn-ghost">
              <i className="ri-arrow-left-line rtl:rotate-180" />
              <span>{it(lang, { en: 'Previous', ur: 'پچھلا', roman: 'Pichla' })}</span>
            </button>
            <button type="button" onClick={() => goToStep(5)} className="noor-btn-primary">
              <i className="ri-calculator-line" />
              <span>{it(lang, { en: 'Calculate Inheritance', ur: 'وراثت تقسیم کریں', roman: 'Hisab Dekhein' })}</span>
            </button>
          </div>
        </section>
      )}

      {/* STEP 5: RESULTS */}
      {step === 5 && (
        <div className="space-y-4">
          {/* Result Summary Hero */}
          <section className="noor-card space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {result.caseTags.map((tag) => (
                    <span
                      key={tag.code}
                      className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary"
                    >
                      {it(lang, tag.label)}
                    </span>
                  ))}
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    Asl al-Mas&apos;alah: {result.finalAslAlMasalah}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-foreground sm:text-2xl">
                  {input.deceasedName.trim()
                    ? input.deceasedName.trim()
                    : it(lang, {
                        en: 'Inheritance Distribution Result',
                        ur: 'وراثت کی شرعی تقسیم کا نتیجہ',
                        roman: 'Wirasat ki Taqseem ka Nateeja',
                      })}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {it(lang, {
                    en: input.framework === 'mflo1961' ? 'Pakistan MFLO 1961 Sec. 4 Framework' : 'Classical Sunni Fiqh',
                    ur: input.framework === 'mflo1961' ? 'پاکستان آرڈیننس 1961 دفعہ 4' : 'کلاسیکل سنی فقہ',
                    roman: input.framework === 'mflo1961' ? 'MFLO 1961 Sec. 4' : 'Classical Sunni Fiqh',
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-primary/35 bg-primary/10 px-4 py-2.5 text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {it(lang, { en: 'Net Distributable Estate', ur: 'قابلِ تقسیم خالص ترکہ', roman: 'Khalis Tarka' })}
                </p>
                <p className="font-display text-lg font-bold tabular-nums text-foreground sm:text-xl">
                  {formatMoney(estateSummary.netDistributableEstate, input.currency)}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={exportingPdf || result.rows.length === 0}
                className="noor-btn-primary !px-3.5 !py-2 !text-xs disabled:opacity-50"
              >
                <i className={exportingPdf ? 'ri-loader-4-line animate-spin' : 'ri-file-pdf-2-line'} />
                <span>
                  {exportingPdf
                    ? it(lang, { en: 'Generating PDF…', ur: 'تیاری جاری…', roman: 'Ban raha hai…' })
                    : it(lang, { en: 'Export PDF', ur: 'PDF ڈاؤن لوڈ', roman: 'PDF Export' })}
                </span>
              </button>
              <button
                type="button"
                onClick={handleSaveLocally}
                disabled={result.rows.length === 0}
                className="noor-btn-ghost !px-3.5 !py-2 !text-xs disabled:opacity-50"
              >
                <i className="ri-save-3-line text-primary" />
                <span>{it(lang, { en: 'Save Calculation', ur: 'حساب محفوظ کریں', roman: 'Save Karein' })}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveToCollection}
                disabled={result.rows.length === 0}
                className="noor-btn-ghost !px-3.5 !py-2 !text-xs disabled:opacity-50"
              >
                <i className="ri-bookmark-3-line text-primary" />
                <span>{it(lang, { en: 'Save to Collection', ur: 'کلیکشن میں محفوظ کریں', roman: 'Collection mein Save' })}</span>
              </button>
              <button
                type="button"
                onClick={() => goToStep(4)}
                className="noor-btn-ghost !px-3.5 !py-2 !text-xs"
              >
                <i className="ri-edit-line" />
                <span>{it(lang, { en: 'Edit Heirs', ur: 'ورثاء تبدیل کریں', roman: 'Edit Waris' })}</span>
              </button>
              <button
                type="button"
                onClick={handleResetAll}
                className="noor-btn-ghost !px-3.5 !py-2 !text-xs"
              >
                <i className="ri-restart-line" />
                <span>{it(lang, { en: 'New Calculation', ur: 'نیا حساب', roman: 'Naya Hisab' })}</span>
              </button>
            </div>
          </section>

          {/* Estate Waterfall */}
          <section className="noor-card p-4">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {it(lang, { en: 'Estate Waterfall', ur: 'ترکہ و کٹوتیوں کی تفصیل', roman: 'Tarka ki Tafseel' })}
            </h3>
            <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-3 lg:grid-cols-6">
              {[
                { l: { en: 'Gross Estate', ur: 'کل اثاثے', roman: 'Gross' }, v: estateSummary.grossEstate },
                { l: { en: 'Funeral', ur: 'تکفین', roman: 'Kafan-Dafan' }, v: -estateSummary.funeralExpenses },
                { l: { en: 'Debts', ur: 'قرضے', roman: 'Qarz' }, v: -estateSummary.debtsAndLoans },
                { l: { en: 'Unpaid Mehr', ur: 'مہر', roman: 'Mehr' }, v: -estateSummary.unpaidMehr },
                { l: { en: 'Wasiyyat', ur: 'وصیت', roman: 'Wasiyyat' }, v: -estateSummary.wasiyyatApplied },
                { l: { en: 'Net Estate', ur: 'خالص ترکہ', roman: 'Net Estate' }, v: estateSummary.netDistributableEstate, accent: true },
              ].map((cell) => (
                <div
                  key={cell.l.en}
                  className={`rounded-xl border p-2.5 ${
                    cell.accent
                      ? 'border-primary/40 bg-primary/10'
                      : 'border-border bg-surface/65'
                  }`}
                >
                  <p className="text-[10px] font-medium text-muted-foreground">{it(lang, cell.l)}</p>
                  <p
                    dir="ltr"
                    className={`mt-0.5 font-display text-xs font-bold tabular-nums sm:text-sm ${
                      cell.accent ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {cell.v < 0 ? `−${formatMoney(Math.abs(cell.v), input.currency)}` : formatMoney(cell.v, input.currency)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Scholarly / Legal Flags */}
          {result.expertReviewFlags.length > 0 && (
            <div className="space-y-2">
              {result.expertReviewFlags.map((flag) => (
                <div
                  key={flag.code}
                  className={`rounded-xl border p-3.5 text-xs ${
                    flag.severity === 'warning'
                      ? 'border-amber-500/40 bg-amber-500/10'
                      : 'border-primary/30 bg-primary/8'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <i
                      className={`mt-0.5 shrink-0 text-base ${
                        flag.severity === 'warning'
                          ? 'ri-alert-line text-amber-600 dark:text-amber-400'
                          : 'ri-information-line text-primary'
                      }`}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-bold text-foreground">{it(lang, flag.title)}</p>
                      <p className="leading-relaxed text-muted-foreground">{it(lang, flag.detail)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Heir Share Cards */}
          <section className="noor-card space-y-3 p-4 sm:p-5">
            <h3 className="text-sm font-bold text-foreground">
              {it(lang, { en: 'Eligible Heirs & Shares', ur: 'مستحق ورثاء اور درست حصے', roman: 'Mustahiq Waris aur Hissay' })}
            </h3>

            {result.rows.length === 0 ? (
              <p className="rounded-xl border border-border bg-surface/65 p-4 text-xs text-muted-foreground">
                {it(lang, {
                  en: 'No eligible heirs selected. Go back to Step 4 to add surviving relatives.',
                  ur: 'کوئی مستحق وارث منتخب نہیں۔ مرحلہ ۴ میں زندہ رشتہ دار درج کریں۔',
                  roman: 'Koi waris nahi chuna gaya. Step 4 par wapas jayein.',
                })}
              </p>
            ) : (
              <div className="space-y-2.5">
                {result.rows.map((row) => (
                  <div
                    key={row.id}
                    className={`rounded-xl border p-3.5 ${
                      row.isSubHeir
                        ? 'border-primary/30 bg-primary/5'
                        : row.category === 'bayt_al_mal'
                          ? 'border-amber-500/35 bg-amber-500/5'
                          : 'border-border bg-surface/65'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-foreground">
                            {it(lang, row.label)}
                          </span>
                          <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                            {it(lang, row.categoryLabel)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          {it(lang, row.explanation)}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p dir="ltr" className="font-display text-base font-bold tabular-nums text-foreground">
                          {formatMoney(row.amount, input.currency)}
                        </p>
                        <p dir="ltr" className="text-xs font-semibold text-primary">
                          {row.fractionStr} · {formatPct(row.percentage)} · {row.unitsInAsl}/{result.finalAslAlMasalah}
                        </p>
                      </div>
                    </div>

                    {row.count > 1 && (
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                        <span>
                          {it(lang, { en: 'Share per person', ur: 'فی کس حصہ', roman: 'Fi kas hissa' })}
                        </span>
                        <span dir="ltr" className="font-semibold text-foreground">
                          {row.perPersonFractionStr} ({formatPct(row.perPersonPercentage)}) ={' '}
                          {formatMoney(row.perPersonAmount, input.currency)}
                        </span>
                      </div>
                    )}

                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
                      <span>{row.reference}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Blocked Heirs */}
          {result.blockedHeirs.length > 0 && (
            <section className="noor-card space-y-2.5 p-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                <i className="ri-forbid-line text-amber-600 dark:text-amber-400" />
                {it(lang, { en: 'Blocked / Excluded Heirs (Hajb)', ur: 'محجوب ورثاء (حجب)', roman: 'Mehjoob Waris (Hajb)' })}
              </h3>
              <div className="divide-y divide-border/60 rounded-xl border border-border bg-surface/55">
                {result.blockedHeirs.map((b) => (
                  <div key={b.key} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs">
                    <span className="font-semibold text-foreground">{it(lang, b.label)}</span>
                    <span className="text-muted-foreground">
                      {it(lang, { en: 'Blocked by', ur: 'محجوب بسبب', roman: 'Blocked by' })}:{' '}
                      <b className="text-foreground">{it(lang, b.blockedBy)}</b>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Quran & Hadith References */}
          <section className="noor-card space-y-2.5 p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <i className="ri-book-open-line text-primary" />
              {it(lang, { en: 'Quranic & Hadith References', ur: 'قرآن و حدیث کے حوالہ جات', roman: 'Quran o Hadith ke Hawalay' })}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.quranReferences.map((ref) => (
                <div key={ref.ref} className="rounded-xl border border-border bg-surface/60 p-3 text-xs">
                  <p className="font-bold text-primary">{ref.ref}</p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{it(lang, ref.note)}</p>
                </div>
              ))}
            </div>
            <p className="pt-1 text-[10px] leading-relaxed text-muted-foreground">
              {it(lang, {
                en: 'Advisory: This calculator implements authentic Faraid rules for planning and learning. For contested estates, unborn children (Haml), missing persons (Mafqud), simultaneous deaths, or official court succession certificates, please consult a qualified Mufti and legal counsel.',
                ur: 'انتباہ: یہ کیلکولیٹر مستند فقہی اصولوں پر مبنی ہے۔ حمل، مفقود الخبر، متنازع جائیداد یا عدالتی جانشینی سرٹیفکیٹ کے لیے مستند مفتی اور ماہر قانون سے ضرور مشورہ کریں۔',
                roman: 'Note: Complex ya mutanaza masail (haml, mafqud, court succession) ke liye mustanad mufti aur wakeel se zaroor mashwara karein.',
              })}
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
