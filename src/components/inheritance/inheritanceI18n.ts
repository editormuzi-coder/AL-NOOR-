import type { Lang } from '@/src/data/coreMeta';
import type { InheritanceCurrency, TrilingualText } from '@/src/lib/inheritanceEngine';

export function it(lang: Lang, text: TrilingualText): string {
  if (lang === 'ur') return text.ur;
  if (lang === 'roman') return text.roman;
  return text.en;
}

export const CURRENCY_META: Record<
  InheritanceCurrency,
  { code: InheritanceCurrency; symbol: string; name: TrilingualText }
> = {
  PKR: { code: 'PKR', symbol: 'Rs.', name: { en: 'Pakistani Rupee (PKR)', ur: 'پاکستانی روپیہ (PKR)', roman: 'Pakistani Rupee (PKR)' } },
  INR: { code: 'INR', symbol: '₹', name: { en: 'Indian Rupee (INR)', ur: 'بھارتی روپیہ (INR)', roman: 'Indian Rupee (INR)' } },
  USD: { code: 'USD', symbol: '$', name: { en: 'US Dollar (USD)', ur: 'امریکی ڈالر (USD)', roman: 'US Dollar (USD)' } },
  SAR: { code: 'SAR', symbol: 'SAR', name: { en: 'Saudi Riyal (SAR)', ur: 'سعودی ریال (SAR)', roman: 'Saudi Riyal (SAR)' } },
  AED: { code: 'AED', symbol: 'AED', name: { en: 'UAE Dirham (AED)', ur: 'اماراتی درہم (AED)', roman: 'UAE Dirham (AED)' } },
  GBP: { code: 'GBP', symbol: '£', name: { en: 'British Pound (GBP)', ur: 'برطانوی پاؤنڈ (GBP)', roman: 'British Pound (GBP)' } },
  EUR: { code: 'EUR', symbol: '€', name: { en: 'Euro (EUR)', ur: 'یورو (EUR)', roman: 'Euro (EUR)' } },
};

export function formatMoney(amount: number, currency: InheritanceCurrency): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const rounded = Math.round(safe * 100) / 100;
  const hasDecimals = Math.abs(rounded - Math.round(rounded)) > 0.004;
  try {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency,
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(rounded);
  } catch {
    return `${currency} ${rounded.toLocaleString('en-US', {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    })}`;
  }
}

export function formatPct(pct: number): string {
  if (!Number.isFinite(pct)) return '0%';
  return `${pct.toFixed(pct % 1 === 0 ? 0 : 2)}%`;
}
