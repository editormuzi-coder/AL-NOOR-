import { apiUrl } from './runtime';

export type ZakatCurrency = 'PKR' | 'INR' | 'USD' | 'AED' | 'GBP' | 'SAR';
export type ZakatWeightUnit = 'grams' | 'tola';
export type ZakatGoldPurity = '24K' | '22K' | '21K' | '18K' | 'other';
export type ZakatNisabBasis = 'silver' | 'gold';
export type ZakatRateMode = 'live' | 'cached' | 'manual';
export type YesNoUnset = 'unset' | 'yes' | 'no';

export const TOLA_TO_GRAMS = 11.664;
export const TROY_OZ_TO_GRAMS = 31.1034768;
export const SILVER_NISAB_TOLA = 52.5;
export const SILVER_NISAB_GRAMS = 612.36; // 52.5 * 11.664
export const GOLD_NISAB_TOLA = 7.5;
export const GOLD_NISAB_GRAMS = 87.48; // 7.5 * 11.664
export const ZAKAT_RATE = 0.025;
export const USHR_RAIN_FED_RATE = 0.10;
export const USHR_IRRIGATED_RATE = 0.05;
export const USHR_MIXED_RATE = 0.075;

export const ZAKAT_CURRENCIES: Array<{
  code: ZakatCurrency;
  symbol: string;
  displayPrefix: string;
  nameEn: string;
  nameUr: string;
  nameRoman: string;
}> = [
  {
    code: 'PKR',
    symbol: 'Rs.',
    displayPrefix: 'Rs.',
    nameEn: 'Pakistani Rupee (PKR)',
    nameUr: 'پاکستانی روپیہ (PKR)',
    nameRoman: 'Pakistani Rupee (PKR)',
  },
  {
    code: 'SAR',
    symbol: 'SAR',
    displayPrefix: 'SAR',
    nameEn: 'Saudi Riyal (SAR)',
    nameUr: 'سعودی ریال (SAR)',
    nameRoman: 'Saudi Riyal (SAR)',
  },
  {
    code: 'AED',
    symbol: 'AED',
    displayPrefix: 'AED',
    nameEn: 'UAE Dirham (AED)',
    nameUr: 'اماراتی درہم (AED)',
    nameRoman: 'UAE Dirham (AED)',
  },
  {
    code: 'USD',
    symbol: '$',
    displayPrefix: 'USD',
    nameEn: 'US Dollar (USD)',
    nameUr: 'امریکی ڈالر (USD)',
    nameRoman: 'US Dollar (USD)',
  },
  {
    code: 'GBP',
    symbol: '£',
    displayPrefix: 'GBP',
    nameEn: 'British Pound (GBP)',
    nameUr: 'برطانوی پاؤنڈ (GBP)',
    nameRoman: 'British Pound (GBP)',
  },
  {
    code: 'INR',
    symbol: '₹',
    displayPrefix: 'INR',
    nameEn: 'Indian Rupee (INR)',
    nameUr: 'بھارتی روپیہ (INR)',
    nameRoman: 'Indian Rupee (INR)',
  },
];

export const FOREIGN_CASH_CURRENCIES = [
  'USD',
  'SAR',
  'AED',
  'GBP',
  'EUR',
  'CAD',
  'AUD',
  'PKR',
  'INR',
  'QAR',
  'KWD',
  'OMR',
  'BHD',
  'MYR',
  'TRY',
] as const;

export const GOLD_PURITY_FACTORS: Record<Exclude<ZakatGoldPurity, 'other'>, number> = {
  '24K': 1,
  '22K': 22 / 24,
  '21K': 21 / 24,
  '18K': 18 / 24,
};

export interface ZakatGoldItem {
  id: string;
  label: string;
  category: 'jewellery-personal' | 'investment-hoarded';
  inputMode: 'weight' | 'value';
  weight: number;
  unit: ZakatWeightUnit;
  purity: ZakatGoldPurity;
  customPurityPercent: number | null; // null if user checks "Not sure"
  directValue: number;
}

export interface ZakatForeignCashItem {
  id: string;
  currency: string;
  amount: number;
  manualRateToPrimary: number | null; // 1 unit of foreign currency -> selected primary currency
}

export type ReceivableStatus = 'expected' | 'doubtful' | 'hopeless';

export interface ZakatReceivableItem {
  id: string;
  label: string;
  amount: number;
  status: ReceivableStatus;
}

export type PropertyPurpose = 'personal-use' | 'rental' | 'resale' | 'investment-uncertain';

export interface ZakatPropertyItem {
  id: string;
  label: string;
  purpose: PropertyPurpose;
  marketValue: number;
  netSavedRent: number;
}

export type JewelleryRuling = 'include-hanafi' | 'exclude-majority';
export type BusinessValuationMethod = 'selling-price' | 'wholesale-cost';
export type StocksZakatMethod = 'trading-full' | 'longterm-ratio' | 'longterm-full-proxy';
export type MutualFundZakatType = 'trading-full' | 'liquid-income-full' | 'equity-longterm-ratio';
export type ProvidentFundStatus = 'accessible-voluntary' | 'locked-compulsory';
export type LongTermDebtMethod = 'due-now-only' | 'upcoming-12-months';
export type AgriIrrigationType = 'rain-fed' | 'irrigated' | 'mixed';
export type LivestockType = 'none' | 'sheep-goats' | 'cattle' | 'camels';

export interface ZakatFormState {
  // Journey / Date
  hasStarted: boolean;
  zakatDateGregorian: string; // YYYY-MM-DD local date
  zakatDateConfirmed: boolean;

  // Step 2: Nisab & Market Rates
  currency: ZakatCurrency;
  nisabBasis: ZakatNisabBasis;
  rateMode: ZakatRateMode;
  rateInputUnit: 'gram' | 'tola';
  goldRatePerGram: number;
  silverRatePerGram: number;
  rateFetchedAt: string | null;
  rateSource: string | null;

  // Step 3: Gold (multi-item + scholarly jewellery position)
  hasGold: YesNoUnset;
  goldPersonalJewelleryRuling: JewelleryRuling;
  goldItems: ZakatGoldItem[];

  // Step 4: Silver
  hasSilver: YesNoUnset;
  silverInputMode: 'weight' | 'value';
  silverWeight: number;
  silverUnit: ZakatWeightUnit;
  silverDirectValue: number;
  silverIsPersonalJewellery: boolean;

  // Step 5: Cash & Bank Savings + FX + Interest separation
  hasCash: YesNoUnset;
  cashAtHome: number;
  cashInBank: number;
  otherSavings: number;
  foreignCashItems: ZakatForeignCashItem[];
  fxRatesPerUsd: Record<string, number>;
  fxFetchedAt: string | null;
  fxSource: string | null;
  bankInterestExcluded: number;

  // Step 6: Business Assets
  hasBusiness: YesNoUnset;
  businessOwnershipPercent: number; // 1..100
  businessValuationMethod: BusinessValuationMethod;
  businessGoodsForSale: number;
  businessCash: number;
  businessReceivables: number;
  businessPayables: number;

  // Step 7: Investments
  hasInvestments: YesNoUnset;
  stocksMarketValue: number;
  stocksMethod: StocksZakatMethod;
  stocksZakatableRatioPercent: number;
  mutualFundsValue: number;
  mutualFundsType: MutualFundZakatType;
  mutualFundsRatioPercent: number;
  providentFundAmount: number;
  providentFundStatus: ProvidentFundStatus;
  otherInvestmentsValue: number;

  // Step 8: Money Owed to You (Receivables)
  hasReceivables: YesNoUnset;
  receivableItems: ZakatReceivableItem[];

  // Step 9: Property (Other than personal home)
  hasProperty: YesNoUnset;
  propertyItems: ZakatPropertyItem[];

  // Step 10: Special Assets (Agriculture Ushr & Grazing Livestock — separate from 2.5%)
  hasSpecialAssets: YesNoUnset;
  agriHarvestValue: number;
  agriIrrigation: AgriIrrigationType;
  agriMeetsNisab: boolean;
  livestockType: LivestockType;
  livestockCount: number;
  otherSpecialAssetsValue: number;

  // Step 11: Debts & Liabilities
  hasDebts: YesNoUnset;
  debtShortTermPersonal: number;
  debtBillsAndTaxesDue: number;
  debtOtherImmediate: number;
  debtLongTermMethod: LongTermDebtMethod;
  debtLongTermDueNow: number;
  debtLongTerm12Months: number;
}

export function getTodayLocalDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function makeDefaultGoldItem(id = 'gold-1'): ZakatGoldItem {
  return {
    id,
    label: '',
    category: 'jewellery-personal',
    inputMode: 'weight',
    weight: 0,
    unit: 'tola',
    purity: '22K',
    customPurityPercent: null,
    directValue: 0,
  };
}

export function makeDefaultForeignCashItem(id = 'fx-1'): ZakatForeignCashItem {
  return {
    id,
    currency: 'USD',
    amount: 0,
    manualRateToPrimary: null,
  };
}

export function makeDefaultReceivableItem(id = 'rec-1'): ZakatReceivableItem {
  return {
    id,
    label: '',
    amount: 0,
    status: 'expected',
  };
}

export function makeDefaultPropertyItem(id = 'prop-1'): ZakatPropertyItem {
  return {
    id,
    label: '',
    purpose: 'rental',
    marketValue: 0,
    netSavedRent: 0,
  };
}

export function createInitialZakatState(): ZakatFormState {
  return {
    hasStarted: false,
    zakatDateGregorian: getTodayLocalDateKey(),
    zakatDateConfirmed: false,
    currency: 'PKR',
    nisabBasis: 'silver',
    rateMode: 'manual',
    rateInputUnit: 'tola',
    goldRatePerGram: 0,
    silverRatePerGram: 0,
    rateFetchedAt: null,
    rateSource: null,
    hasGold: 'unset',
    goldPersonalJewelleryRuling: 'include-hanafi',
    goldItems: [makeDefaultGoldItem('gold-1')],
    hasSilver: 'unset',
    silverInputMode: 'weight',
    silverWeight: 0,
    silverUnit: 'tola',
    silverDirectValue: 0,
    silverIsPersonalJewellery: false,
    hasCash: 'unset',
    cashAtHome: 0,
    cashInBank: 0,
    otherSavings: 0,
    foreignCashItems: [],
    fxRatesPerUsd: {},
    fxFetchedAt: null,
    fxSource: null,
    bankInterestExcluded: 0,
    hasBusiness: 'unset',
    businessOwnershipPercent: 100,
    businessValuationMethod: 'selling-price',
    businessGoodsForSale: 0,
    businessCash: 0,
    businessReceivables: 0,
    businessPayables: 0,
    hasInvestments: 'unset',
    stocksMarketValue: 0,
    stocksMethod: 'trading-full',
    stocksZakatableRatioPercent: 0,
    mutualFundsValue: 0,
    mutualFundsType: 'trading-full',
    mutualFundsRatioPercent: 0,
    providentFundAmount: 0,
    providentFundStatus: 'accessible-voluntary',
    otherInvestmentsValue: 0,
    hasReceivables: 'unset',
    receivableItems: [makeDefaultReceivableItem('rec-1')],
    hasProperty: 'unset',
    propertyItems: [makeDefaultPropertyItem('prop-1')],
    hasSpecialAssets: 'unset',
    agriHarvestValue: 0,
    agriIrrigation: 'irrigated',
    agriMeetsNisab: true,
    livestockType: 'none',
    livestockCount: 0,
    otherSpecialAssetsValue: 0,
    hasDebts: 'unset',
    debtShortTermPersonal: 0,
    debtBillsAndTaxesDue: 0,
    debtOtherImmediate: 0,
    debtLongTermMethod: 'upcoming-12-months',
    debtLongTermDueNow: 0,
    debtLongTerm12Months: 0,
  };
}

export const INITIAL_ZAKAT_STATE: ZakatFormState = createInitialZakatState();

export function clampNonNegative(value: unknown): number {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : 0;
}

export function clampPercent(value: unknown, fallback = 0): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, num));
}

export function toGrams(weight: number, unit: ZakatWeightUnit): number {
  const safe = clampNonNegative(weight);
  return unit === 'tola' ? safe * TOLA_TO_GRAMS : safe;
}

export function computeLivestockObligation(
  type: LivestockType,
  rawCount: number
): {
  count: number;
  meetsNisab: boolean;
  summaryEn: string;
  summaryUr: string;
  summaryRoman: string;
} {
  const count = Math.floor(clampNonNegative(rawCount));
  if (type === 'none' || count <= 0) {
    return {
      count: 0,
      meetsNisab: false,
      summaryEn: 'None',
      summaryUr: 'کوئی نہیں',
      summaryRoman: 'Koi nahi',
    };
  }

  if (type === 'sheep-goats') {
    if (count < 40) {
      return {
        count,
        meetsNisab: false,
        summaryEn: 'Below Nisab (< 40 grazing sheep/goats): No Zakat due',
        summaryUr: 'نصاب سے کم (۴۰ سے کم چرائی والی بھیڑ بکریاں): زکوۃ واجب نہیں',
        summaryRoman: 'Nisab se kam (40 se kam charai wali bhed/bakriyan): Zakat wajib nahi',
      };
    }
    let dueCount = 1;
    if (count <= 120) dueCount = 1;
    else if (count <= 200) dueCount = 2;
    else if (count <= 399) dueCount = 3;
    else dueCount = Math.floor(count / 100);
    return {
      count,
      meetsNisab: true,
      summaryEn: `${dueCount} sheep/goat${dueCount > 1 ? 's' : ''} (due separately from 2.5% cash Zakat)`,
      summaryUr: `${dueCount} بھیڑ یا بکری (نقد ۲.۵٪ زکوۃ سے علیحدہ)`,
      summaryRoman: `${dueCount} bhed ya bakri (naqd 2.5% Zakat se alag)`,
    };
  }

  if (type === 'cattle') {
    if (count < 30) {
      return {
        count,
        meetsNisab: false,
        summaryEn: 'Below Nisab (< 30 grazing cattle): No Zakat due',
        summaryUr: 'نصاب سے کم (۳۰ سے کم چرائی والے گائے بھینس): زکوۃ واجب نہیں',
        summaryRoman: 'Nisab se kam (30 se kam charai wale gaye/bhains): Zakat wajib nahi',
      };
    }
    // Standard decomposition: Maximize 40s (Musinnah) + remainder 30s (Tabi') when divisible, or clean standard guidance
    let best40 = -1;
    let best30 = -1;
    for (let c40 = Math.floor(count / 40); c40 >= 0; c40--) {
      const rem = count - c40 * 40;
      if (rem % 30 <= 29 && Math.floor(rem / 30) * 30 + c40 * 40 >= count - 29) {
        best40 = c40;
        best30 = Math.floor(rem / 30);
        if (rem % 30 === 0 || (rem % 30 < 10 && rem >= 30)) break;
        if (rem === 0) break;
      }
    }
    if (best40 < 0) {
      best40 = Math.floor(count / 40);
      best30 = Math.floor((count - best40 * 40) / 30);
    }
    const partsEn: string[] = [];
    const partsUr: string[] = [];
    const partsRoman: string[] = [];
    if (best30 > 0) {
      partsEn.push(`${best30} Tabi' (1-year-old)`);
      partsUr.push(`${best30} تبیع (یک سالہ)`);
      partsRoman.push(`${best30} Tabi' (1 saal ka)`);
    }
    if (best40 > 0) {
      partsEn.push(`${best40} Musinnah (2-year-old)`);
      partsUr.push(`${best40} مسنہ (دو سالہ)`);
      partsRoman.push(`${best40} Musinnah (2 saal ka)`);
    }
    return {
      count,
      meetsNisab: true,
      summaryEn: `${partsEn.join(' + ')} (verify exact age/bracket with a scholar)`,
      summaryUr: `${partsUr.join(' + ')} (تفصیل کے لیے عالمِ دین سے تصدیق کریں)`,
      summaryRoman: `${partsRoman.join(' + ')} (tafseel ke liye aalim se tasdeeq karein)`,
    };
  }

  // Camels
  if (count < 5) {
    return {
      count,
      meetsNisab: false,
      summaryEn: 'Below Nisab (< 5 grazing camels): No Zakat due',
      summaryUr: 'نصاب سے کم (۵ سے کم اونٹ): زکوۃ واجب نہیں',
      summaryRoman: 'Nisab se kam (5 se kam oont): Zakat wajib nahi',
    };
  }
  let camelsDescEn = '';
  let camelsDescUr = '';
  let camelsDescRoman = '';
  if (count <= 9) {
    camelsDescEn = '1 sheep/goat';
    camelsDescUr = '۱ بکری/بھیڑ';
    camelsDescRoman = '1 bakri/bhed';
  } else if (count <= 14) {
    camelsDescEn = '2 sheep/goats';
    camelsDescUr = '۲ بکریاں/بھیڑیں';
    camelsDescRoman = '2 bakriyan/bhedein';
  } else if (count <= 19) {
    camelsDescEn = '3 sheep/goats';
    camelsDescUr = '۳ بکریاں/بھیڑیں';
    camelsDescRoman = '3 bakriyan/bhedein';
  } else if (count <= 24) {
    camelsDescEn = '4 sheep/goats';
    camelsDescUr = '۴ بکریاں/بھیڑیں';
    camelsDescRoman = '4 bakriyan/bhedein';
  } else if (count <= 35) {
    camelsDescEn = "1 Bint Makhad (1-year she-camel)";
    camelsDescUr = '۱ بنتِ مخاض (یک سالہ اونٹنی)';
    camelsDescRoman = '1 Bint Makhad (1 saal ki oontni)';
  } else if (count <= 45) {
    camelsDescEn = "1 Bint Labun (2-year she-camel)";
    camelsDescUr = '۱ بنتِ لبون (دو سالہ اونٹنی)';
    camelsDescRoman = '1 Bint Labun (2 saal ki oontni)';
  } else if (count <= 60) {
    camelsDescEn = "1 Hiqqah (3-year she-camel)";
    camelsDescUr = '۱ حقہ (تین سالہ اونٹنی)';
    camelsDescRoman = '1 Hiqqah (3 saal ki oontni)';
  } else if (count <= 75) {
    camelsDescEn = "1 Jadha'ah (4-year she-camel)";
    camelsDescUr = '۱ جذعہ (چار سالہ اونٹنی)';
    camelsDescRoman = "1 Jadha'ah (4 saal ki oontni)";
  } else if (count <= 90) {
    camelsDescEn = '2 Bint Labun';
    camelsDescUr = '۲ بنتِ لبون';
    camelsDescRoman = '2 Bint Labun';
  } else if (count <= 120) {
    camelsDescEn = '2 Hiqqah';
    camelsDescUr = '۲ حقہ';
    camelsDescRoman = '2 Hiqqah';
  } else {
    camelsDescEn = 'Consult scholar for 121+ camels (1 Bint Labun per 40 / 1 Hiqqah per 50)';
    camelsDescUr = '۱۲۱ سے زائد اونٹوں کا نصاب عالمِ دین سے معلوم کریں (ہر ۴۰ پر بنتِ لبون / ہر ۵۰ پر حقہ)';
    camelsDescRoman = '121+ oonton ka hisab aalim se maloom karein (har 40 par Bint Labun / 50 par Hiqqah)';
  }
  return {
    count,
    meetsNisab: true,
    summaryEn: camelsDescEn,
    summaryUr: camelsDescUr,
    summaryRoman: camelsDescRoman,
  };
}

export function resolveFxRateToPrimary(
  foreignCurrency: string,
  primaryCurrency: ZakatCurrency,
  fxRatesPerUsd: Record<string, number>,
  manualRateToPrimary: number | null
): { rate: number | null; source: 'same-currency' | 'manual' | 'live' | 'missing' } {
  const code = foreignCurrency.toUpperCase();
  if (code === primaryCurrency) {
    return { rate: 1, source: 'same-currency' };
  }
  if (manualRateToPrimary !== null && Number.isFinite(manualRateToPrimary) && manualRateToPrimary > 0) {
    return { rate: manualRateToPrimary, source: 'manual' };
  }
  const primaryPerUsd = primaryCurrency === 'USD' ? 1 : Number(fxRatesPerUsd[primaryCurrency]);
  const foreignPerUsd = code === 'USD' ? 1 : Number(fxRatesPerUsd[code]);
  if (
    Number.isFinite(primaryPerUsd) &&
    primaryPerUsd > 0 &&
    Number.isFinite(foreignPerUsd) &&
    foreignPerUsd > 0
  ) {
    return { rate: primaryPerUsd / foreignPerUsd, source: 'live' };
  }
  return { rate: null, source: 'missing' };
}

export interface ZakatAdvisoryFlag {
  code:
    | 'rates-missing'
    | 'unknown-gold-purity'
    | 'missing-fx-rate'
    | 'longterm-ratio-missing'
    | 'provident-locked-deferred'
    | 'property-uncertain-investment'
    | 'doubtful-receivables'
    | 'haram-interest-excluded'
    | 'special-assets-separate'
    | 'jewellery-majority-exempt';
  messageEn: string;
  messageUr: string;
  messageRoman: string;
}

export interface ZakatCalculationBreakdown {
  // Gold
  goldTotalPureGrams: number;
  goldZakatablePureGrams: number;
  goldZakatableValue: number;
  goldPersonalExemptValue: number;

  // Silver
  silverGrams: number;
  silverZakatableValue: number;
  silverPersonalExemptValue: number;

  // Cash & Savings
  localCashAndBank: number;
  foreignCashConvertedTotal: number;
  foreignCashDetails: Array<{
    id: string;
    currency: string;
    amount: number;
    rateUsed: number | null;
    convertedValue: number;
    source: 'same-currency' | 'manual' | 'live' | 'missing';
  }>;
  bankInterestExcluded: number;
  totalCashValue: number;

  // Business
  businessGrossBeforeShare: number;
  businessOwnershipFactor: number;
  businessZakatableAssets: number;
  businessShareOfPayables: number;

  // Investments
  stocksZakatableValue: number;
  mutualFundsZakatableValue: number;
  providentZakatableValue: number;
  providentLockedExcluded: number;
  otherInvestmentsValue: number;
  totalInvestmentsValue: number;

  // Receivables
  expectedReceivables: number;
  doubtfulReceivablesExcluded: number;
  hopelessReceivablesExcluded: number;

  // Property
  resalePropertyValue: number;
  rentalNetSavedValue: number;
  propertyExcludedMarketValue: number;
  totalPropertyZakatableValue: number;

  // Other monetary special assets (excluding Ushr/livestock)
  otherSpecialAssetsValue: number;

  // Totals
  totalAssets: number;
  personalEligibleDeductions: number;
  businessEligibleDeductions: number;
  eligibleDeductions: number;
  netZakatableWealth: number;

  // Nisab & 2.5% Zakat
  goldNisabThreshold: number;
  silverNisabThreshold: number;
  appliedNisabThreshold: number;
  ratesMissing: boolean;
  reachesNisab: boolean;
  zakatPayable: number;
  outcome: 'rates-missing' | 'below-nisab' | 'due';

  // Separate Agricultural Ushr & Livestock obligations
  ushrRate: number;
  ushrPayable: number;
  livestockObligation: ReturnType<typeof computeLivestockObligation>;

  // Transparent warnings/flags
  flags: ZakatAdvisoryFlag[];
}

export function calculateZakatBreakdown(state: ZakatFormState): ZakatCalculationBreakdown {
  const goldRate = clampNonNegative(state.goldRatePerGram);
  const silverRate = clampNonNegative(state.silverRatePerGram);
  const flags: ZakatAdvisoryFlag[] = [];
  const pushFlag = (flag: ZakatAdvisoryFlag) => {
    if (!flags.some((f) => f.code === flag.code)) flags.push(flag);
  };

  // 1. Gold (multiple items + personal jewellery ruling)
  let goldTotalPureGrams = 0;
  let goldZakatablePureGrams = 0;
  let goldZakatableValue = 0;
  let goldPersonalExemptValue = 0;

  if (state.hasGold !== 'no') {
    for (const item of state.goldItems) {
      const isPersonalExempt =
        item.category === 'jewellery-personal' &&
        state.goldPersonalJewelleryRuling === 'exclude-majority';

      let itemPureGrams = 0;
      let itemValue = 0;

      if (item.inputMode === 'value') {
        itemValue = clampNonNegative(item.directValue);
        if (goldRate > 0 && itemValue > 0) {
          itemPureGrams = itemValue / goldRate;
        }
      } else {
        const rawGrams = toGrams(item.weight, item.unit);
        if (rawGrams > 0) {
          if (item.purity === 'other') {
            if (item.customPurityPercent !== null && item.customPurityPercent > 0) {
              const factor = clampPercent(item.customPurityPercent) / 100;
              itemPureGrams = rawGrams * factor;
              itemValue = itemPureGrams * goldRate;
            } else {
              // Unknown purity without custom % or market value: DO NOT invent purity
              pushFlag({
                code: 'unknown-gold-purity',
                messageEn:
                  'One gold item has unknown purity and no entered value. Ask a jeweller for its karat or enter its direct market value.',
                messageUr:
                  'سونے کے ایک آئٹم کا قیراط نامعلوم ہے اور قیمت درج نہیں کی گئی۔ سنار سے قیراط معلوم کریں یا اس کی براہِ راست قیمت درج کریں۔',
                messageRoman:
                  'Sone ke aik item ka karat maloom nahi aur qeemat bhi darj nahi hai. Sunar se karat maloom karein ya market qeemat likhein.',
              });
            }
          } else {
            const factor = GOLD_PURITY_FACTORS[item.purity] ?? 1;
            itemPureGrams = rawGrams * factor;
            itemValue = itemPureGrams * goldRate;
          }
        }
      }

      goldTotalPureGrams += itemPureGrams;
      if (isPersonalExempt) {
        goldPersonalExemptValue += itemValue;
        if (itemValue > 0 || itemPureGrams > 0) {
          pushFlag({
            code: 'jewellery-majority-exempt',
            messageEn:
              'Personal-use jewellery was excluded under the majority (Jumhur) option selected; Hanafi jurisprudence includes it.',
            messageUr:
              'آپ کے منتخب کردہ جمہور فقہاء کے قول کے مطابق ذاتی استعمال کے زیورات مستثنیٰ رکھے گئے؛ فقہِ حنفی میں ان پر زکوۃ واجب ہے۔',
            messageRoman:
              'Aap ke chune hue Jamhoor fiqah ke mutabiq zaati zewar shamil nahi kiye gaye; Hanafi fiqah mein un par Zakat wajib hai.',
          });
        }
      } else {
        goldZakatablePureGrams += itemPureGrams;
        goldZakatableValue += itemValue;
      }
    }
  }

  // 2. Silver
  let silverGrams = 0;
  let silverRawValue = 0;
  if (state.hasSilver !== 'no') {
    if (state.silverInputMode === 'value') {
      silverRawValue = clampNonNegative(state.silverDirectValue);
      if (silverRate > 0 && silverRawValue > 0) {
        silverGrams = silverRawValue / silverRate;
      }
    } else {
      silverGrams = toGrams(state.silverWeight, state.silverUnit);
      silverRawValue = silverGrams * silverRate;
    }
  }
  const silverExempt =
    state.silverIsPersonalJewellery && state.goldPersonalJewelleryRuling === 'exclude-majority';
  const silverZakatableValue = silverExempt ? 0 : silverRawValue;
  const silverPersonalExemptValue = silverExempt ? silverRawValue : 0;

  // 3. Cash & Bank + Foreign Currency + Bank Interest exclusion
  let cashAtHome = 0;
  let cashInBank = 0;
  let otherSavings = 0;
  let bankInterestExcluded = 0;
  let foreignCashConvertedTotal = 0;
  const foreignCashDetails: ZakatCalculationBreakdown['foreignCashDetails'] = [];

  if (state.hasCash !== 'no') {
    cashAtHome = clampNonNegative(state.cashAtHome);
    cashInBank = clampNonNegative(state.cashInBank);
    otherSavings = clampNonNegative(state.otherSavings);
    bankInterestExcluded = clampNonNegative(state.bankInterestExcluded);

    if (bankInterestExcluded > 0) {
      pushFlag({
        code: 'haram-interest-excluded',
        messageEn:
          'Interest/unlawful bank return entered is excluded from Zakatable wealth and should be given away entirely as purification charity (not counted as Zakat).',
        messageUr:
          'درج کردہ بینک سود قابلِ زکوۃ مالیت میں شامل نہیں کیا گیا؛ اسے بغیر ثواب کی نیت کے صدقہ کر دینا چاہیے، یہ زکوۃ میں شمار نہیں ہوتا۔',
        messageRoman:
          'Bank sood Zakat ke maal mein shamil nahi kiya gaya; isay baghair sawab ki niyat ke sadqa kar dena chahiye, yeh Zakat mein shumar nahi hota.',
      });
    }

    for (const fxItem of state.foreignCashItems) {
      const amount = clampNonNegative(fxItem.amount);
      if (amount <= 0) continue;
      const resolved = resolveFxRateToPrimary(
        fxItem.currency,
        state.currency,
        state.fxRatesPerUsd,
        fxItem.manualRateToPrimary
      );
      const converted = resolved.rate !== null ? amount * resolved.rate : 0;
      if (resolved.source === 'missing') {
        pushFlag({
          code: 'missing-fx-rate',
          messageEn: `Exchange rate for ${fxItem.currency} is missing. Fetch live FX rates or enter a manual rate for ${fxItem.currency}.`,
          messageUr: `${fxItem.currency} کا تبادلہ نرخ موجود نہیں۔ لائیو نرخ حاصل کریں یا ${fxItem.currency} کا دستی ریٹ درج کریں۔`,
          messageRoman: `${fxItem.currency} ka exchange rate mojood nahi. Live rate hasil karein ya ${fxItem.currency} ka manual rate darj karein.`,
        });
      }
      foreignCashConvertedTotal += converted;
      foreignCashDetails.push({
        id: fxItem.id,
        currency: fxItem.currency,
        amount,
        rateUsed: resolved.rate,
        convertedValue: converted,
        source: resolved.source,
      });
    }
  }

  const localCashAndBank = cashAtHome + cashInBank + otherSavings;
  const totalCashValue = localCashAndBank + foreignCashConvertedTotal;

  // 4. Business Assets (with ownership percentage, no double-counting of payables)
  let businessGrossBeforeShare = 0;
  let businessZakatableAssets = 0;
  let businessShareOfPayables = 0;
  const businessOwnershipFactor =
    state.hasBusiness === 'yes' ? clampPercent(state.businessOwnershipPercent, 100) / 100 : 1;

  if (state.hasBusiness === 'yes') {
    businessGrossBeforeShare =
      clampNonNegative(state.businessGoodsForSale) +
      clampNonNegative(state.businessCash) +
      clampNonNegative(state.businessReceivables);
    businessZakatableAssets = businessGrossBeforeShare * businessOwnershipFactor;
    businessShareOfPayables = clampNonNegative(state.businessPayables) * businessOwnershipFactor;
  }

  // 5. Investments (Stocks, Mutual Funds, Provident Fund, Other)
  let stocksZakatableValue = 0;
  let mutualFundsZakatableValue = 0;
  let providentZakatableValue = 0;
  let providentLockedExcluded = 0;
  let otherInvestmentsValue = 0;

  if (state.hasInvestments === 'yes') {
    const stocksVal = clampNonNegative(state.stocksMarketValue);
    if (stocksVal > 0) {
      if (state.stocksMethod === 'trading-full' || state.stocksMethod === 'longterm-full-proxy') {
        stocksZakatableValue = stocksVal;
      } else {
        const ratio = clampPercent(state.stocksZakatableRatioPercent, 0);
        if (ratio <= 0) {
          pushFlag({
            code: 'longterm-ratio-missing',
            messageEn:
              'Long-term shares are selected with 0% asset ratio entered. Enter the company’s Zakatable asset ratio (from financial statements/scholar) or choose full-value proxy.',
            messageUr:
              'طویل مدتی شیئرز کے لیے قابلِ زکوۃ اثاثوں کا تناسب (٪) درج نہیں کیا گیا۔ کمپنی کا تناسب درج کریں یا عالمِ دین سے رہنمائی لیں۔',
            messageRoman:
              'Long-term shares ke liye Zakatable assets ka % darj nahi kiya gaya. Company ka ratio likhein ya aalim se poochhein.',
          });
        }
        stocksZakatableValue = stocksVal * (ratio / 100);
      }
    }

    const mfVal = clampNonNegative(state.mutualFundsValue);
    if (mfVal > 0) {
      if (
        state.mutualFundsType === 'trading-full' ||
        state.mutualFundsType === 'liquid-income-full'
      ) {
        mutualFundsZakatableValue = mfVal;
      } else {
        const ratio = clampPercent(state.mutualFundsRatioPercent, 0);
        if (ratio <= 0) {
          pushFlag({
            code: 'longterm-ratio-missing',
            messageEn:
              'Long-term equity mutual fund requires the fund’s Zakatable asset percentage or scholar guidance.',
            messageUr:
              'طویل مدتی ایکویٹی میوچل فنڈ کے لیے قابلِ زکوۃ حصے کا فیصد یا عالمِ دین کی رہنمائی درکار ہے۔',
            messageRoman:
              'Long-term equity mutual fund ke liye Zakatable hissay ka % ya aalim ki rehnumai darkar hai.',
          });
        }
        mutualFundsZakatableValue = mfVal * (ratio / 100);
      }
    }

    const pfVal = clampNonNegative(state.providentFundAmount);
    if (pfVal > 0) {
      if (state.providentFundStatus === 'accessible-voluntary') {
        providentZakatableValue = pfVal;
      } else {
        providentLockedExcluded = pfVal;
        pushFlag({
          code: 'provident-locked-deferred',
          messageEn:
            'Locked/compulsory provident fund balance is excluded from today’s cash total; Zakat is settled upon withdrawal according to scholarly guidance.',
          messageUr:
            'لازمی یا منجمد پراویڈنٹ فنڈ ابھی کل مالیت میں شامل نہیں کیا گیا؛ رقم ملنے پر اس کی زکوۃ کا حکم لاگو ہوتا ہے۔',
          messageRoman:
            'Locked/compulsory provident fund abhi total mein shamil nahi kiya gaya; raqam milne par is ki Zakat ka hukum laagu hota hai.',
        });
      }
    }

    otherInvestmentsValue = clampNonNegative(state.otherInvestmentsValue);
  }

  const totalInvestmentsValue =
    stocksZakatableValue +
    mutualFundsZakatableValue +
    providentZakatableValue +
    otherInvestmentsValue;

  // 6. Receivables
  let expectedReceivables = 0;
  let doubtfulReceivablesExcluded = 0;
  let hopelessReceivablesExcluded = 0;

  if (state.hasReceivables === 'yes') {
    for (const r of state.receivableItems) {
      const amt = clampNonNegative(r.amount);
      if (amt <= 0) continue;
      if (r.status === 'expected') {
        expectedReceivables += amt;
      } else if (r.status === 'doubtful') {
        doubtfulReceivablesExcluded += amt;
      } else {
        hopelessReceivablesExcluded += amt;
      }
    }
    if (doubtfulReceivablesExcluded > 0 || hopelessReceivablesExcluded > 0) {
      pushFlag({
        code: 'doubtful-receivables',
        messageEn:
          'Doubtful or uncollectible money owed to you was not automatically taxed today; Zakat applies once you actually recover it.',
        messageUr:
          'مشکوک یا ڈوبی ہوئی واپسی کی امید سے خالی رقم پر ابھی زکوۃ نہیں لگائی گئی؛ وصولی کے بعد شرعی حکم کے مطابق زکوۃ ہو گی۔',
        messageRoman:
          'Mashkook ya na-umeed qarz par abhi Zakat nahi lagayi gayi; wusool hone par sharai hukum ke mutabiq Zakat hogi.',
      });
    }
  }

  // 7. Property (Other than personal residence)
  let resalePropertyValue = 0;
  let rentalNetSavedValue = 0;
  let propertyExcludedMarketValue = 0;

  if (state.hasProperty === 'yes') {
    for (const p of state.propertyItems) {
      if (p.purpose === 'resale') {
        resalePropertyValue += clampNonNegative(p.marketValue);
      } else if (p.purpose === 'rental') {
        rentalNetSavedValue += clampNonNegative(p.netSavedRent);
        propertyExcludedMarketValue += clampNonNegative(p.marketValue);
      } else if (p.purpose === 'personal-use') {
        propertyExcludedMarketValue += clampNonNegative(p.marketValue);
      } else {
        // investment-uncertain: property value not taxed automatically without resale trade intent; warn user
        const mv = clampNonNegative(p.marketValue);
        if (mv > 0) {
          propertyExcludedMarketValue += mv;
          pushFlag({
            code: 'property-uncertain-investment',
            messageEn:
              'Property held with unclear resale intention was excluded by default. If purchased with firm resale trade intent, change its purpose to "Purchased for resale" or consult a scholar.',
            messageUr:
              'جس جائیداد کی فروخت کی حتمی نیت واضح نہیں اسے ازخود شامل نہیں کیا گیا۔ اگر تجارت/فروخت کی نیت سے خریدی ہو تو "فروخت کے لیے" منتخب کریں۔',
            messageRoman:
              'Jis property ki farokht ki pakki niyat wazeh nahi usay shamil nahi kiya gaya. Agar tijarat/bechne ki niyat se li ho to "Bechne ke liye" chunein.',
          });
        }
      }
    }
  }
  const totalPropertyZakatableValue = resalePropertyValue + rentalNetSavedValue;

  // 8. Other Special Assets (Ushr & Livestock are kept separate from 2.5% cash Zakat)
  let agriHarvestValue = 0;
  let ushrRate = USHR_IRRIGATED_RATE;
  let ushrPayable = 0;
  let livestockObligation = computeLivestockObligation('none', 0);
  let otherSpecialAssetsValue = 0;

  if (state.hasSpecialAssets === 'yes') {
    agriHarvestValue = clampNonNegative(state.agriHarvestValue);
    ushrRate =
      state.agriIrrigation === 'rain-fed'
        ? USHR_RAIN_FED_RATE
        : state.agriIrrigation === 'mixed'
          ? USHR_MIXED_RATE
          : USHR_IRRIGATED_RATE;
    ushrPayable = state.agriMeetsNisab && agriHarvestValue > 0 ? agriHarvestValue * ushrRate : 0;

    livestockObligation = computeLivestockObligation(state.livestockType, state.livestockCount);
    otherSpecialAssetsValue = clampNonNegative(state.otherSpecialAssetsValue);

    if (agriHarvestValue > 0 || state.livestockCount > 0) {
      pushFlag({
        code: 'special-assets-separate',
        messageEn:
          'Agricultural produce (Ushr 5%/10%) and grazing livestock use separate Islamic Zakat rules and are NOT combined into the 2.5% cash Zakat calculation.',
        messageUr:
          'زرعی پیداوار (عشر ۵٪/۱۰٪) اور چرائی والے مویشیوں کے نصاب علیحدہ ہیں، اس لیے انہیں ۲.۵٪ نقد زکوۃ میں شامل نہیں کیا گیا۔',
        messageRoman:
          'Zarai paidawar (Ushr 5%/10%) aur charai wale maweshiyon ka hisab alag hota hai, is liye unhein 2.5% naqd Zakat mein nahi joda gaya.',
      });
    }
  }

  // 9. Debts & Liabilities (preventing double-deduction with business payables)
  let personalEligibleDeductions = 0;
  if (state.hasDebts === 'yes') {
    const shortTerm = clampNonNegative(state.debtShortTermPersonal);
    const bills = clampNonNegative(state.debtBillsAndTaxesDue);
    const otherImmediate = clampNonNegative(state.debtOtherImmediate);
    const longTermDeductible =
      state.debtLongTermMethod === 'upcoming-12-months'
        ? clampNonNegative(state.debtLongTerm12Months)
        : clampNonNegative(state.debtLongTermDueNow);

    personalEligibleDeductions = shortTerm + bills + otherImmediate + longTermDeductible;
  }

  const businessEligibleDeductions = businessShareOfPayables;
  const eligibleDeductions = personalEligibleDeductions + businessEligibleDeductions;

  const totalAssets =
    goldZakatableValue +
    silverZakatableValue +
    totalCashValue +
    businessZakatableAssets +
    totalInvestmentsValue +
    expectedReceivables +
    totalPropertyZakatableValue +
    otherSpecialAssetsValue;

  const netZakatableWealth = Math.max(0, totalAssets - eligibleDeductions);
  const goldNisabThreshold = GOLD_NISAB_GRAMS * goldRate;
  const silverNisabThreshold = SILVER_NISAB_GRAMS * silverRate;
  const appliedNisabThreshold =
    state.nisabBasis === 'gold' ? goldNisabThreshold : silverNisabThreshold;

  const ratesMissing = appliedNisabThreshold <= 0;
  if (ratesMissing) {
    pushFlag({
      code: 'rates-missing',
      messageEn:
        'Gold or silver market rate is missing for the selected Nisab threshold. Fetch live rates or enter your local market rate.',
      messageUr:
        'منتخب نصاب کے لیے سونے یا چاندی کا فی گرام یا فی تولہ نرخ موجود نہیں۔ لائیو نرخ حاصل کریں یا مقامی نرخ درج کریں۔',
      messageRoman:
        'Chune hue Nisab ke liye sone ya chandi ka rate darj nahi hai. Live rate hasil karein ya apna local rate likhein.',
    });
  }

  const reachesNisab = !ratesMissing && netZakatableWealth >= appliedNisabThreshold;
  const zakatPayable = reachesNisab ? netZakatableWealth * ZAKAT_RATE : 0;

  const outcome: ZakatCalculationBreakdown['outcome'] = ratesMissing
    ? 'rates-missing'
    : reachesNisab
      ? 'due'
      : 'below-nisab';

  return {
    goldTotalPureGrams,
    goldZakatablePureGrams,
    goldZakatableValue,
    goldPersonalExemptValue,
    silverGrams,
    silverZakatableValue,
    silverPersonalExemptValue,
    localCashAndBank,
    foreignCashConvertedTotal,
    foreignCashDetails,
    bankInterestExcluded,
    totalCashValue,
    businessGrossBeforeShare,
    businessOwnershipFactor,
    businessZakatableAssets,
    businessShareOfPayables,
    stocksZakatableValue,
    mutualFundsZakatableValue,
    providentZakatableValue,
    providentLockedExcluded,
    otherInvestmentsValue,
    totalInvestmentsValue,
    expectedReceivables,
    doubtfulReceivablesExcluded,
    hopelessReceivablesExcluded,
    resalePropertyValue,
    rentalNetSavedValue,
    propertyExcludedMarketValue,
    totalPropertyZakatableValue,
    otherSpecialAssetsValue,
    totalAssets,
    personalEligibleDeductions,
    businessEligibleDeductions,
    eligibleDeductions,
    netZakatableWealth,
    goldNisabThreshold,
    silverNisabThreshold,
    appliedNisabThreshold,
    ratesMissing,
    reachesNisab,
    zakatPayable,
    outcome,
    ushrRate,
    ushrPayable,
    livestockObligation,
    flags,
  };
}

export type MetalRateFetchResult =
  | {
      ok: true;
      currency: ZakatCurrency;
      goldPerGram: number;
      silverPerGram: number;
      fxRatesPerUsd?: Record<string, number>;
      fetchedAt: string;
      source: string;
    }
  | {
      ok: false;
      reason: 'offline' | 'error';
      messageEn: string;
      messageUr: string;
      messageRoman: string;
    };

export async function fetchLiveMetalRates(
  currency: ZakatCurrency
): Promise<MetalRateFetchResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      reason: 'offline',
      messageEn: 'Offline — please enter current local gold and silver rates manually.',
      messageUr: 'آف لائن حالت — براہ کرم مقامی سونے اور چاندی کا نرخ دستی درج کریں۔',
      messageRoman: 'Offline hai — barah-e-karam local sone aur chandi ka rate khud likhein.',
    };
  }

  // 1. Server proxy route first
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    try {
      const res = await fetch(apiUrl(`/api/zakat/metal-rates?currency=${currency}`), {
        signal: controller.signal,
      });
      if (res.ok) {
        const data = (await res.json()) as {
          goldPerGram?: number;
          silverPerGram?: number;
          fxRatesPerUsd?: Record<string, number>;
          fetchedAt?: string;
          source?: string;
        };
        if (
          typeof data.goldPerGram === 'number' &&
          data.goldPerGram > 0 &&
          typeof data.silverPerGram === 'number' &&
          data.silverPerGram > 0
        ) {
          return {
            ok: true,
            currency,
            goldPerGram: data.goldPerGram,
            silverPerGram: data.silverPerGram,
            fxRatesPerUsd: data.fxRatesPerUsd,
            fetchedAt: data.fetchedAt || new Date().toISOString(),
            source: data.source || 'Spot XAU/XAG + Open ER-API FX',
          };
        }
      }
    } finally {
      window.clearTimeout(timer);
    }
  } catch {
    // Fall through to direct public endpoints for standalone Capacitor/static deployments
  }

  // 2. Direct public spot & FX fallback
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    try {
      const [xauRes, xagRes, fxRes] = await Promise.all([
        fetch('https://api.gold-api.com/price/XAU', { signal: controller.signal }),
        fetch('https://api.gold-api.com/price/XAG', { signal: controller.signal }),
        fetch('https://open.er-api.com/v6/latest/USD', { signal: controller.signal }),
      ]);

      if (!xauRes.ok || !xagRes.ok) {
        throw new Error('Spot metal rate endpoints unavailable');
      }

      const xau = (await xauRes.json()) as { price?: number; updatedAt?: string };
      const xag = (await xagRes.json()) as { price?: number; updatedAt?: string };
      const xauOz = Number(xau.price);
      const xagOz = Number(xag.price);

      if (!Number.isFinite(xauOz) || xauOz <= 0 || !Number.isFinite(xagOz) || xagOz <= 0) {
        throw new Error('Invalid spot price response');
      }

      let fxRatesPerUsd: Record<string, number> = { USD: 1 };
      let fxRate = 1;
      if (fxRes.ok) {
        const fxJson = (await fxRes.json()) as { rates?: Record<string, number> };
        if (fxJson.rates && typeof fxJson.rates === 'object') {
          fxRatesPerUsd = fxJson.rates;
        }
      }

      if (currency !== 'USD') {
        const parsedFx = Number(fxRatesPerUsd[currency]);
        if (!Number.isFinite(parsedFx) || parsedFx <= 0) {
          throw new Error('Currency FX rate missing');
        }
        fxRate = parsedFx;
      }

      return {
        ok: true,
        currency,
        goldPerGram: Number(((xauOz / TROY_OZ_TO_GRAMS) * fxRate).toFixed(2)),
        silverPerGram: Number(((xagOz / TROY_OZ_TO_GRAMS) * fxRate).toFixed(2)),
        fxRatesPerUsd,
        fetchedAt: xau.updatedAt || new Date().toISOString(),
        source: 'International Spot XAU/XAG + Open ER-API FX',
      };
    } finally {
      window.clearTimeout(timer);
    }
  } catch {
    return {
      ok: false,
      reason: 'error',
      messageEn:
        'Could not reach live market rates right now. Enter local gold and silver rates manually.',
      messageUr:
        'لائیو مارکیٹ ریٹ اس وقت دستیاب نہیں — براہ کرم مقامی نرخ دستی درج کریں۔',
      messageRoman:
        'Live market rate abhi dastiyab nahi — barah-e-karam local sone/chandi ka rate khud likhein.',
    };
  }
}

export type FxRateFetchResult =
  | {
      ok: true;
      fxRatesPerUsd: Record<string, number>;
      fetchedAt: string;
      source: string;
    }
  | {
      ok: false;
      messageEn: string;
      messageUr: string;
      messageRoman: string;
    };

export async function fetchLiveFxRates(): Promise<FxRateFetchResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      messageEn: 'Offline — please enter currency exchange rates manually.',
      messageUr: 'آف لائن حالت — کرنسی تبادلہ ریٹ دستی درج کریں۔',
      messageRoman: 'Offline hai — currency exchange rate khud darj karein.',
    };
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(apiUrl('/api/zakat/fx-rates'), { signal: controller.signal });
      if (res.ok) {
        const data = (await res.json()) as {
          ratesPerUsd?: Record<string, number>;
          fetchedAt?: string;
          source?: string;
        };
        if (data.ratesPerUsd && Object.keys(data.ratesPerUsd).length > 0) {
          return {
            ok: true,
            fxRatesPerUsd: data.ratesPerUsd,
            fetchedAt: data.fetchedAt || new Date().toISOString(),
            source: data.source || 'Open ER-API FX',
          };
        }
      }
    } finally {
      window.clearTimeout(timer);
    }
  } catch {
    // Fall through to direct Open ER-API
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD', { signal: controller.signal });
      if (!res.ok) throw new Error('FX unavailable');
      const json = (await res.json()) as {
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      if (!json.rates || typeof json.rates.PKR !== 'number') {
        throw new Error('Invalid FX payload');
      }
      return {
        ok: true,
        fxRatesPerUsd: json.rates,
        fetchedAt: json.time_last_update_utc || new Date().toISOString(),
        source: 'Open ER-API FX',
      };
    } finally {
      window.clearTimeout(timer);
    }
  } catch {
    return {
      ok: false,
      messageEn: 'Live exchange rates are currently unreachable. Enter manual FX rates below.',
      messageUr: 'لائیو ایکسچینج ریٹ دستیاب نہیں۔ نیچے دستی ریٹ درج کریں۔',
      messageRoman: 'Live exchange rate dastiyab nahi. Neeche manual rate darj karein.',
    };
  }
}

export function getCurrencySymbol(code: ZakatCurrency): string {
  return ZAKAT_CURRENCIES.find((c) => c.code === code)?.displayPrefix ?? code;
}

export function formatZakatAmount(val: number, currency: ZakatCurrency): string {
  const safe = Number.isFinite(val) ? Math.round(val) : 0;
  const formattedNum = safe.toLocaleString('en-US');
  if (currency === 'PKR') return `Rs. ${formattedNum}`;
  const prefix = getCurrencySymbol(currency);
  return `${prefix} ${formattedNum}`;
}

export function normalizeStoredZakatState(raw: unknown): ZakatFormState {
  const base = createInitialZakatState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  const validCurrency = ZAKAT_CURRENCIES.some((c) => c.code === obj.currency)
    ? (obj.currency as ZakatCurrency)
    : 'PKR';

  // Support migrating legacy v2 single-gold / cash fields cleanly if present
  const isV2Legacy =
    !Array.isArray(obj.goldItems) &&
    ('goldWeight' in obj || 'goldDirectValue' in obj || 'cashAndBank' in obj);

  let goldItems: ZakatGoldItem[] = base.goldItems;
  let hasGold: YesNoUnset =
    obj.hasGold === 'yes' || obj.hasGold === 'no' || obj.hasGold === 'unset'
      ? obj.hasGold
      : 'unset';

  if (Array.isArray(obj.goldItems) && obj.goldItems.length > 0) {
    goldItems = obj.goldItems
      .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
      .map((x, idx) => ({
        id: typeof x.id === 'string' && x.id ? x.id : `gold-${idx + 1}`,
        label: typeof x.label === 'string' ? x.label : '',
        category: x.category === 'investment-hoarded' ? 'investment-hoarded' : 'jewellery-personal',
        inputMode: x.inputMode === 'value' ? 'value' : 'weight',
        weight: clampNonNegative(x.weight),
        unit: x.unit === 'grams' ? 'grams' : 'tola',
        purity:
          x.purity === '24K' ||
          x.purity === '22K' ||
          x.purity === '21K' ||
          x.purity === '18K' ||
          x.purity === 'other'
            ? x.purity
            : '22K',
        customPurityPercent:
          typeof x.customPurityPercent === 'number' && Number.isFinite(x.customPurityPercent)
            ? clampPercent(x.customPurityPercent)
            : null,
        directValue: clampNonNegative(x.directValue),
      }));
  } else if (isV2Legacy) {
    const legacyWeight = clampNonNegative(obj.goldWeight);
    const legacyDirect = clampNonNegative(obj.goldDirectValue);
    if (legacyWeight > 0 || legacyDirect > 0) {
      hasGold = 'yes';
      goldItems = [
        {
          id: 'gold-1',
          label: '',
          category: 'jewellery-personal',
          inputMode: obj.goldInputMode === 'value' ? 'value' : 'weight',
          weight: legacyWeight,
          unit: obj.goldUnit === 'tola' ? 'tola' : 'grams',
          purity:
            obj.goldPurity === '24K' ||
            obj.goldPurity === '22K' ||
            obj.goldPurity === '21K' ||
            obj.goldPurity === '18K'
              ? obj.goldPurity
              : '24K',
          customPurityPercent: null,
          directValue: legacyDirect,
        },
      ];
    }
  }

  const foreignCashItems: ZakatForeignCashItem[] = Array.isArray(obj.foreignCashItems)
    ? obj.foreignCashItems
        .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
        .map((x, idx) => ({
          id: typeof x.id === 'string' && x.id ? x.id : `fx-${idx + 1}`,
          currency: typeof x.currency === 'string' && x.currency ? x.currency.toUpperCase() : 'USD',
          amount: clampNonNegative(x.amount),
          manualRateToPrimary:
            typeof x.manualRateToPrimary === 'number' &&
            Number.isFinite(x.manualRateToPrimary) &&
            x.manualRateToPrimary > 0
              ? x.manualRateToPrimary
              : null,
        }))
    : [];

  let receivableItems: ZakatReceivableItem[] = base.receivableItems;
  let hasReceivables: YesNoUnset =
    obj.hasReceivables === 'yes' || obj.hasReceivables === 'no' || obj.hasReceivables === 'unset'
      ? obj.hasReceivables
      : 'unset';

  if (Array.isArray(obj.receivableItems) && obj.receivableItems.length > 0) {
    receivableItems = obj.receivableItems
      .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
      .map((x, idx) => ({
        id: typeof x.id === 'string' && x.id ? x.id : `rec-${idx + 1}`,
        label: typeof x.label === 'string' ? x.label : '',
        amount: clampNonNegative(x.amount),
        status:
          x.status === 'doubtful' || x.status === 'hopeless' ? x.status : 'expected',
      }));
  } else if (isV2Legacy && clampNonNegative(obj.receivables) > 0) {
    hasReceivables = 'yes';
    receivableItems = [
      { id: 'rec-1', label: '', amount: clampNonNegative(obj.receivables), status: 'expected' },
    ];
  }

  const propertyItems: ZakatPropertyItem[] =
    Array.isArray(obj.propertyItems) && obj.propertyItems.length > 0
      ? obj.propertyItems
          .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
          .map((x, idx) => ({
            id: typeof x.id === 'string' && x.id ? x.id : `prop-${idx + 1}`,
            label: typeof x.label === 'string' ? x.label : '',
            purpose:
              x.purpose === 'personal-use' ||
              x.purpose === 'resale' ||
              x.purpose === 'investment-uncertain'
                ? x.purpose
                : 'rental',
            marketValue: clampNonNegative(x.marketValue),
            netSavedRent: clampNonNegative(x.netSavedRent),
          }))
      : base.propertyItems;

  const fxRatesPerUsd: Record<string, number> = {};
  if (obj.fxRatesPerUsd && typeof obj.fxRatesPerUsd === 'object') {
    for (const [k, v] of Object.entries(obj.fxRatesPerUsd as Record<string, unknown>)) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0) fxRatesPerUsd[k.toUpperCase()] = n;
    }
  }

  const legacyCash = isV2Legacy ? clampNonNegative(obj.cashAndBank) : 0;
  const legacyBiz = isV2Legacy ? clampNonNegative(obj.businessAssets) : 0;
  const legacyInv = isV2Legacy ? clampNonNegative(obj.investmentsAndShares) : 0;
  const legacyLiab = isV2Legacy ? clampNonNegative(obj.shortTermLiabilities) : 0;

  return {
    ...base,
    hasStarted: typeof obj.hasStarted === 'boolean' ? obj.hasStarted : false,
    zakatDateGregorian:
      typeof obj.zakatDateGregorian === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.zakatDateGregorian)
        ? obj.zakatDateGregorian
        : base.zakatDateGregorian,
    zakatDateConfirmed: Boolean(obj.zakatDateConfirmed),
    currency: validCurrency,
    nisabBasis: obj.nisabBasis === 'gold' ? 'gold' : 'silver',
    rateMode:
      obj.rateMode === 'live' || obj.rateMode === 'cached' || obj.rateMode === 'manual'
        ? obj.rateMode
        : 'manual',
    rateInputUnit: obj.rateInputUnit === 'gram' ? 'gram' : 'tola',
    goldRatePerGram: clampNonNegative(obj.goldRatePerGram),
    silverRatePerGram: clampNonNegative(obj.silverRatePerGram),
    rateFetchedAt: typeof obj.rateFetchedAt === 'string' ? obj.rateFetchedAt : null,
    rateSource: typeof obj.rateSource === 'string' ? obj.rateSource : null,
    hasGold,
    goldPersonalJewelleryRuling:
      obj.goldPersonalJewelleryRuling === 'exclude-majority'
        ? 'exclude-majority'
        : 'include-hanafi',
    goldItems,
    hasSilver:
      obj.hasSilver === 'yes' || obj.hasSilver === 'no' || obj.hasSilver === 'unset'
        ? obj.hasSilver
        : isV2Legacy && (clampNonNegative(obj.silverWeight) > 0 || clampNonNegative(obj.silverDirectValue) > 0)
          ? 'yes'
          : 'unset',
    silverInputMode: obj.silverInputMode === 'value' ? 'value' : 'weight',
    silverWeight: clampNonNegative(obj.silverWeight),
    silverUnit: obj.silverUnit === 'grams' ? 'grams' : 'tola',
    silverDirectValue: clampNonNegative(obj.silverDirectValue),
    silverIsPersonalJewellery: Boolean(obj.silverIsPersonalJewellery),
    hasCash:
      obj.hasCash === 'yes' || obj.hasCash === 'no' || obj.hasCash === 'unset'
        ? obj.hasCash
        : legacyCash > 0
          ? 'yes'
          : 'unset',
    cashAtHome: clampNonNegative(obj.cashAtHome),
    cashInBank: isV2Legacy ? legacyCash : clampNonNegative(obj.cashInBank),
    otherSavings: clampNonNegative(obj.otherSavings),
    foreignCashItems,
    fxRatesPerUsd,
    fxFetchedAt: typeof obj.fxFetchedAt === 'string' ? obj.fxFetchedAt : null,
    fxSource: typeof obj.fxSource === 'string' ? obj.fxSource : null,
    bankInterestExcluded: clampNonNegative(obj.bankInterestExcluded),
    hasBusiness:
      obj.hasBusiness === 'yes' || obj.hasBusiness === 'no' || obj.hasBusiness === 'unset'
        ? obj.hasBusiness
        : legacyBiz > 0
          ? 'yes'
          : 'unset',
    businessOwnershipPercent:
      typeof obj.businessOwnershipPercent === 'number'
        ? clampPercent(obj.businessOwnershipPercent, 100)
        : 100,
    businessValuationMethod:
      obj.businessValuationMethod === 'wholesale-cost' ? 'wholesale-cost' : 'selling-price',
    businessGoodsForSale: isV2Legacy ? legacyBiz : clampNonNegative(obj.businessGoodsForSale),
    businessCash: clampNonNegative(obj.businessCash),
    businessReceivables: clampNonNegative(obj.businessReceivables),
    businessPayables: clampNonNegative(obj.businessPayables),
    hasInvestments:
      obj.hasInvestments === 'yes' || obj.hasInvestments === 'no' || obj.hasInvestments === 'unset'
        ? obj.hasInvestments
        : legacyInv > 0
          ? 'yes'
          : 'unset',
    stocksMarketValue: isV2Legacy ? legacyInv : clampNonNegative(obj.stocksMarketValue),
    stocksMethod:
      obj.stocksMethod === 'longterm-ratio' || obj.stocksMethod === 'longterm-full-proxy'
        ? obj.stocksMethod
        : 'trading-full',
    stocksZakatableRatioPercent: clampPercent(obj.stocksZakatableRatioPercent, 0),
    mutualFundsValue: clampNonNegative(obj.mutualFundsValue),
    mutualFundsType:
      obj.mutualFundsType === 'liquid-income-full' ||
      obj.mutualFundsType === 'equity-longterm-ratio'
        ? obj.mutualFundsType
        : 'trading-full',
    mutualFundsRatioPercent: clampPercent(obj.mutualFundsRatioPercent, 0),
    providentFundAmount: clampNonNegative(obj.providentFundAmount),
    providentFundStatus:
      obj.providentFundStatus === 'locked-compulsory'
        ? 'locked-compulsory'
        : 'accessible-voluntary',
    otherInvestmentsValue: clampNonNegative(obj.otherInvestmentsValue),
    hasReceivables,
    receivableItems,
    hasProperty:
      obj.hasProperty === 'yes' || obj.hasProperty === 'no' || obj.hasProperty === 'unset'
        ? obj.hasProperty
        : 'unset',
    propertyItems,
    hasSpecialAssets:
      obj.hasSpecialAssets === 'yes' ||
      obj.hasSpecialAssets === 'no' ||
      obj.hasSpecialAssets === 'unset'
        ? obj.hasSpecialAssets
        : 'unset',
    agriHarvestValue: clampNonNegative(obj.agriHarvestValue),
    agriIrrigation:
      obj.agriIrrigation === 'rain-fed' || obj.agriIrrigation === 'mixed'
        ? obj.agriIrrigation
        : 'irrigated',
    agriMeetsNisab: typeof obj.agriMeetsNisab === 'boolean' ? obj.agriMeetsNisab : true,
    livestockType:
      obj.livestockType === 'sheep-goats' ||
      obj.livestockType === 'cattle' ||
      obj.livestockType === 'camels'
        ? obj.livestockType
        : 'none',
    livestockCount: Math.floor(clampNonNegative(obj.livestockCount)),
    otherSpecialAssetsValue: clampNonNegative(obj.otherSpecialAssetsValue),
    hasDebts:
      obj.hasDebts === 'yes' || obj.hasDebts === 'no' || obj.hasDebts === 'unset'
        ? obj.hasDebts
        : legacyLiab > 0
          ? 'yes'
          : 'unset',
    debtShortTermPersonal: isV2Legacy ? legacyLiab : clampNonNegative(obj.debtShortTermPersonal),
    debtBillsAndTaxesDue: clampNonNegative(obj.debtBillsAndTaxesDue),
    debtOtherImmediate: clampNonNegative(obj.debtOtherImmediate),
    debtLongTermMethod:
      obj.debtLongTermMethod === 'due-now-only' ? 'due-now-only' : 'upcoming-12-months',
    debtLongTermDueNow: clampNonNegative(obj.debtLongTermDueNow),
    debtLongTerm12Months: clampNonNegative(obj.debtLongTerm12Months),
  };
}
