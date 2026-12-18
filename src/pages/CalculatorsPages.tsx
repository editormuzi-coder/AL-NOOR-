import { useMemo, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { ZakatWizard } from '@/src/components/zakat/ZakatWizard';
import { useApp } from '@/src/context/AppContext';

export function ZakatPage() {
  return <ZakatWizard />;
}


const DEFAULT_INHERITANCE = {
  estate: 5000000,
  gender: 'male' as 'male' | 'female',
  spouse: true,
  wives: 1,
  sons: 1,
  daughters: 1,
  father: false,
  mother: true,
  brothers: 0,
  sisters: 0,
};

export function InheritancePage() {
  const { t, lang } = useApp();
  const [form, setForm] = useState(DEFAULT_INHERITANCE);
  const [currency, setCurrency] = useState('PKR');

  const update = <K extends keyof typeof DEFAULT_INHERITANCE>(
    key: K,
    value: (typeof DEFAULT_INHERITANCE)[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const breakdown = useMemo(() => {
    const isUr = lang === 'ur';
    const rows: Array<{ label: string; frac: string; value: number }> = [];
    let assigned = 0;
    const hasChildren = form.sons + form.daughters > 0;
    const eachSuffix = isUr ? 'فی کس' : 'each';
    const residueLabel = isUr ? 'باقی حصہ' : 'Residue';
    const pushShare = (label: string, frac: string, val: number) => {
      rows.push({ label, frac, value: val });
      assigned += val;
    };

    if (form.spouse) {
      if (form.gender === 'male') {
        const share = hasChildren ? 1 / 8 : 1 / 4;
        pushShare(
          form.wives > 1
            ? `${isUr ? 'بیویاں' : 'Wives'} (×${form.wives})`
            : isUr
              ? 'بیوی'
              : 'Wife',
          hasChildren ? '1/8' : '1/4',
          share
        );
      } else {
        const share = hasChildren ? 1 / 4 : 1 / 2;
        pushShare(isUr ? 'شوہر' : 'Husband', hasChildren ? '1/4' : '1/2', share);
      }
    }

    if (form.father && hasChildren) {
      pushShare(isUr ? 'والد' : 'Father', '1/6', 1 / 6);
    }

    if (form.mother) {
      const mShare = hasChildren || form.brothers + form.sisters > 0 ? 1 / 6 : 1 / 3;
      pushShare(isUr ? 'والدہ' : 'Mother', mShare === 1 / 6 ? '1/6' : '1/3', mShare);
    }

    let residue = Math.max(0, 1 - assigned);

    if (form.sons > 0) {
      const parts = form.sons * 2 + form.daughters;
      const unit = residue / parts;
      pushShare(
        `${isUr ? 'بیٹے' : 'Sons'} (×${form.sons})`,
        `2/${parts} ${eachSuffix}`,
        unit * 2 * form.sons
      );
      if (form.daughters > 0) {
        pushShare(
          `${isUr ? 'بیٹیاں' : 'Daughters'} (×${form.daughters})`,
          `1/${parts} ${eachSuffix}`,
          unit * form.daughters
        );
      }
      residue = 0;
    } else if (form.daughters > 0) {
      const dShare = form.daughters === 1 ? 1 / 2 : 2 / 3;
      pushShare(
        `${isUr ? 'بیٹیاں' : 'Daughters'} (×${form.daughters})`,
        form.daughters === 1 ? '1/2' : '2/3',
        dShare
      );
      residue = Math.max(0, 1 - assigned);
    }

    if (residue > 1e-4) {
      if (form.father && !hasChildren) {
        pushShare(
          isUr ? 'والد (عصبہ / باقی حصہ)' : 'Father (Asabah / residuary)',
          residueLabel,
          residue
        );
        residue = 0;
      } else if (form.brothers > 0) {
        const parts = form.brothers * 2 + form.sisters;
        const unit = residue / parts;
        pushShare(
          `${isUr ? 'بھائی' : 'Brothers'} (×${form.brothers})`,
          `2/${parts} ${eachSuffix}`,
          unit * 2 * form.brothers
        );
        if (form.sisters > 0) {
          pushShare(
            `${isUr ? 'بہنیں' : 'Sisters'} (×${form.sisters})`,
            `1/${parts} ${eachSuffix}`,
            unit * form.sisters
          );
        }
        residue = 0;
      } else if (form.sisters > 0) {
        pushShare(`${isUr ? 'بہنیں' : 'Sisters'} (×${form.sisters})`, residueLabel, residue);
        residue = 0;
      }
    }

    const totalPct = rows.reduce((acc, r) => acc + r.value * 100, 0);
    return {
      rows,
      unassigned: Math.max(0, 100 - totalPct),
    };
  }, [form, lang]);

  const noHeirs =
    !form.spouse &&
    form.sons + form.daughters === 0 &&
    !form.father &&
    !form.mother &&
    form.brothers + form.sisters === 0;

  const fmt = (val: number) => `${currency} ${Math.round(val).toLocaleString()}`;

  const numericRelatives: Array<{
    key: 'sons' | 'daughters' | 'brothers' | 'sisters';
    label: string;
    icon: string;
  }> = [
    { key: 'sons', label: t('sons'), icon: 'ri-user-line' },
    { key: 'daughters', label: t('daughters'), icon: 'ri-user-heart-line' },
    { key: 'brothers', label: lang === 'ur' ? 'بھائی' : 'Brothers', icon: 'ri-user-3-line' },
    { key: 'sisters', label: lang === 'ur' ? 'بہنیں' : 'Sisters', icon: 'ri-user-2-line' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={lang === 'ur' ? 'ٹول ۴ · علم الفرائض' : 'Tool 4 · Ilm al-Faraid'}
        title={lang === 'ur' ? 'وراثت کیلکولیٹر' : 'Islamic Inheritance Calculator'}
        subtitle={
          lang === 'ur'
            ? 'قرآن کے مقرر کردہ حصوں کے مطابق تقسیم'
            : 'Distribution according to the Quranic fixed shares'
        }
        backTo="/tools"
        icon="ri-scales-3-line"
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="noor-card min-w-0 p-3.5 sm:p-4">
          <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
            <div>
              <label className="noor-label">{t('estate')}</label>
              <input
                type="number"
                value={form.estate}
                onChange={(e) => update('estate', Number(e.target.value) || 0)}
                className="noor-input"
              />
            </div>
            <div>
              <label className="noor-label">{t('currency')}</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="noor-input cursor-pointer"
              >
                {['PKR', 'INR', 'USD', 'AED', 'GBP'].map((c) => (
                  <option key={c} value={c} className="bg-background">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-[360px]:col-span-2">
              <label className="noor-label">
                {lang === 'ur' ? 'میت کی جنس' : 'Deceased gender'}
              </label>
              <div className="flex rounded-full border border-border bg-surface p-1">
                {(['male', 'female'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => update('gender', g)}
                    className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      form.gender === g
                        ? 'noor-btn-selected'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {t(g)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <h3 className="noor-label mt-4">{t('livingRelatives')}</h3>
          <div className="space-y-1.5">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2">
              <input
                type="checkbox"
                checked={form.spouse}
                onChange={(e) => update('spouse', e.target.checked)}
                className="h-3.5 w-3.5 cursor-pointer accent-[rgb(var(--n-primary))]"
              />
              <span className="flex-1 text-xs text-foreground">
                {form.gender === 'male'
                  ? `${t('spouse')} (${lang === 'ur' ? 'بیوی' : 'Wife'})`
                  : `${t('spouse')} (${lang === 'ur' ? 'شوہر' : 'Husband'})`}
              </span>
              {form.gender === 'male' && form.spouse && (
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={form.wives}
                  onChange={(e) => update('wives', Math.max(1, Number(e.target.value) || 1))}
                  className="w-14 rounded-md border border-border bg-background/60 px-2 py-1 text-center text-xs text-foreground"
                  aria-label="Wives"
                />
              )}
            </label>

            {(['father', 'mother'] as const).map((parent) => (
              <label
                key={parent}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2"
              >
                <input
                  type="checkbox"
                  checked={form[parent]}
                  onChange={(e) => update(parent, e.target.checked)}
                  className="h-3.5 w-3.5 cursor-pointer accent-[rgb(var(--n-primary))]"
                />
                <span className="flex-1 text-xs text-foreground">{t(parent)}</span>
              </label>
            ))}

            {numericRelatives.map((rel) => (
              <div
                key={rel.key}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2"
              >
                <i className={`${rel.icon} text-sm text-primary`} />
                <span className="flex-1 text-xs text-foreground">{rel.label}</span>
                <input
                  type="number"
                  min={0}
                  value={form[rel.key]}
                  onChange={(e) => update(rel.key, Number(e.target.value) || 0)}
                  className="w-16 rounded-md border border-border bg-background/60 px-2 py-1 text-center text-xs text-foreground outline-none focus:border-primary"
                  aria-label={rel.label}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="noor-card h-fit min-w-0 p-3.5 sm:p-4">
          <h3 className="noor-title text-base font-bold">{t('distribution')}</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {t('estate')}: <b className="text-foreground">{fmt(form.estate)}</b>
          </p>

          {noHeirs ? (
            <div className="mt-4 rounded-xl border border-accent/30 bg-accent/10 p-4 text-xs text-foreground">
              {t('noHeirs')}
            </div>
          ) : (
            <>
              <div className="mt-3 space-y-2 min-[440px]:hidden">
                {breakdown.rows.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-xl border border-border bg-surface/60 px-3 py-2 text-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="min-w-0 flex-1 break-words font-semibold text-foreground">{r.label}</span>
                      <span className="shrink-0 break-words font-bold text-foreground">
                        {fmt(form.estate * r.value)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-medium text-primary">
                        {t('share')}: {r.frac}
                      </span>
                      <span>{(r.value * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 hidden overflow-hidden rounded-xl border border-border min-[440px]:block">
                <div className="grid grid-cols-[1.4fr_0.8fr_0.6fr_1fr] gap-1 bg-muted/60 px-2.5 py-2 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
                  <span>{t('heir')}</span>
                  <span>{t('share')}</span>
                  <span>{t('percent')}</span>
                  <span className="text-right">{t('amount')}</span>
                </div>
                {breakdown.rows.map((r) => (
                  <div
                    key={r.label}
                    className="grid grid-cols-[1.4fr_0.8fr_0.6fr_1fr] items-center gap-1 border-t border-border/60 px-2.5 py-2 text-[11px]"
                  >
                    <span className="truncate font-medium text-foreground">{r.label}</span>
                    <span className="text-primary">{r.frac}</span>
                    <span className="text-muted-foreground">{(r.value * 100).toFixed(1)}%</span>
                    <span className="text-right font-semibold text-foreground">
                      {fmt(form.estate * r.value)}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {breakdown.unassigned > 0.1 && !noHeirs && (
            <p className="mt-2 text-[10px] text-muted-foreground">
              {lang === 'ur'
                ? `باقی ${breakdown.unassigned.toFixed(1)}% دیگر ورثاء یا بیت المال کا حصہ ہے۔`
                : `${breakdown.unassigned.toFixed(1)}% residue goes to other heirs or the public treasury.`}
            </p>
          )}

          <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
            {lang === 'ur'
              ? 'یہ حساب بنیادی قرآنی حصوں پر مبنی ہے۔ پیچیدہ مسائل کے لیے مستند مفتی سے رجوع کریں۔'
              : 'This follows the basic Quranic fixed shares. For complex cases, consult a qualified mufti.'}
          </p>
        </div>
      </div>
    </div>
  );
}
