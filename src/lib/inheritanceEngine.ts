export type DeceasedGender = 'male' | 'female';
export type LegalFramework = 'classical' | 'mflo1961';
export type InheritanceCurrency = 'PKR' | 'INR' | 'USD' | 'SAR' | 'AED' | 'GBP' | 'EUR';

export interface PredeceasedChildGroup {
  id: string;
  relation: 'predeceased_son' | 'predeceased_daughter';
  label?: string;
  survivingSons: number;
  survivingDaughters: number;
}

export interface InheritanceAssets {
  cashAndBank: number;
  goldAndSilver: number;
  propertyAndLand: number;
  businessAndInvestments: number;
  vehiclesAndOther: number;
  receivables: number;
}

export interface InheritanceDeductions {
  funeralExpenses: number;
  debtsAndLoans: number;
  unpaidMehr: number;
  wasiyyatAmount: number;
  heirsConsentForExtraWasiyyat: boolean;
}

export interface InheritanceHeirsInput {
  spouseCount: number; // 0..1 for husband, 0..4 for wives
  father: boolean;
  mother: boolean;
  paternalGrandfather: boolean;
  paternalGrandmother: boolean;
  maternalGrandmother: boolean;
  sons: number;
  daughters: number;
  sonsSons: number;
  sonsDaughters: number;
  fullBrothers: number;
  fullSisters: number;
  consanguineBrothers: number;
  consanguineSisters: number;
  uterineBrothers: number;
  uterineSisters: number;
  fullBrothersSons: number;
  fullPaternalUncles: number;
  predeceasedChildren: PredeceasedChildGroup[];
}

export interface InheritanceInput {
  deceasedName: string;
  gender: DeceasedGender;
  currency: InheritanceCurrency;
  framework: LegalFramework;
  assets: InheritanceAssets;
  deductions: InheritanceDeductions;
  heirs: InheritanceHeirsInput;
}

export interface TrilingualText {
  en: string;
  ur: string;
  roman: string;
}

export interface Rational {
  num: bigint;
  den: bigint;
}

export interface SerializedRational {
  num: string;
  den: string;
}

export interface HeirShareRow {
  id: string;
  key: string;
  label: TrilingualText;
  count: number;
  category: 'fard' | 'asabah' | 'both' | 'radd' | 'mflo1961' | 'bayt_al_mal';
  categoryLabel: TrilingualText;
  share: SerializedRational;
  fractionStr: string;
  perPersonFractionStr: string;
  percentage: number;
  perPersonPercentage: number;
  amount: number;
  perPersonAmount: number;
  unitsInAsl: string;
  explanation: TrilingualText;
  reference: string;
  isSubHeir?: boolean;
  parentGroupLabel?: TrilingualText;
}

export interface BlockedHeirRow {
  key: string;
  label: TrilingualText;
  count: number;
  blockedBy: TrilingualText;
}

export interface EstateSummary {
  grossEstate: number;
  funeralExpenses: number;
  debtsAndLoans: number;
  unpaidMehr: number;
  afterMandatoryObligations: number;
  wasiyyatRequested: number;
  wasiyyatMaxAllowed: number; // 1/3 of afterMandatoryObligations
  wasiyyatApplied: number;
  wasiyyatCapped: boolean;
  wasiyyatExcessNeedsConsent: boolean;
  netDistributableEstate: number;
}

export interface ExpertReviewFlag {
  code:
    | 'sole_spouse_radd'
    | 'grandfather_with_siblings'
    | 'mflo1961_active'
    | 'wasiyyat_over_third'
    | 'dhawil_arham_or_bayt_al_mal'
    | 'no_heirs'
    | 'umariyyatain';
  severity: 'info' | 'warning';
  title: TrilingualText;
  detail: TrilingualText;
}

export interface InheritanceResult {
  estateSummary: EstateSummary;
  caseTags: Array<{
    code: 'umariyyatain' | 'awl' | 'radd' | 'mflo1961' | 'standard' | 'bayt_al_mal';
    label: TrilingualText;
  }>;
  baseAslAlMasalah: string;
  finalAslAlMasalah: string;
  totalDistributedFraction: SerializedRational;
  rows: HeirShareRow[];
  blockedHeirs: BlockedHeirRow[];
  expertReviewFlags: ExpertReviewFlag[];
  quranReferences: Array<{ ref: string; note: TrilingualText }>;
  calculatedAt: number;
}

// ===========================================================================
// Exact BigInt Rational Arithmetic
// ===========================================================================
function absBigInt(x: bigint): bigint {
  return x < 0n ? -x : x;
}

function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = absBigInt(a);
  let y = absBigInt(b);
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

function lcmBigInt(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 1n;
  return (absBigInt(a) / gcdBigInt(a, b)) * absBigInt(b);
}

export function rat(num: bigint | number, den: bigint | number = 1n): Rational {
  let n = typeof num === 'bigint' ? num : BigInt(Math.trunc(num));
  let d = typeof den === 'bigint' ? den : BigInt(Math.trunc(den));
  if (d === 0n) throw new Error('Division by zero in inheritance rational arithmetic');
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  if (n === 0n) return { num: 0n, den: 1n };
  const g = gcdBigInt(n, d);
  return { num: n / g, den: d / g };
}

const ZERO: Rational = { num: 0n, den: 1n };
const ONE: Rational = { num: 1n, den: 1n };

export function ratAdd(a: Rational, b: Rational): Rational {
  return rat(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function ratSub(a: Rational, b: Rational): Rational {
  return rat(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function ratMul(a: Rational, b: Rational): Rational {
  return rat(a.num * b.num, a.den * b.den);
}

export function ratDiv(a: Rational, b: Rational): Rational {
  return rat(a.num * b.den, a.den * b.num);
}

export function ratCmp(a: Rational, b: Rational): number {
  const lhs = a.num * b.den;
  const rhs = b.num * a.den;
  return lhs < rhs ? -1 : lhs > rhs ? 1 : 0;
}

export function ratToNumber(a: Rational): number {
  if (a.num === 0n) return 0;
  // Scale to avoid BigInt overflow on large denominators
  const scale = 1_000_000_000n;
  const scaled = (a.num * scale) / a.den;
  return Number(scaled) / 1_000_000_000;
}

export function formatRat(a: Rational): string {
  const r = rat(a.num, a.den);
  if (r.num === 0n) return '0';
  if (r.den === 1n) return r.num.toString();
  return `${r.num.toString()}/${r.den.toString()}`;
}

function serializeRat(a: Rational): SerializedRational {
  const r = rat(a.num, a.den);
  return { num: r.num.toString(), den: r.den.toString() };
}

function clampNonNeg(val: number): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return val;
}

function clampInt(val: number, max = 99): number {
  if (!Number.isFinite(val) || val <= 0) return 0;
  return Math.min(max, Math.trunc(val));
}

export function createDefaultInheritanceInput(): InheritanceInput {
  return {
    deceasedName: '',
    gender: 'male',
    currency: 'PKR',
    framework: 'classical',
    assets: {
      cashAndBank: 2000000,
      goldAndSilver: 500000,
      propertyAndLand: 5000000,
      businessAndInvestments: 0,
      vehiclesAndOther: 0,
      receivables: 0,
    },
    deductions: {
      funeralExpenses: 50000,
      debtsAndLoans: 0,
      unpaidMehr: 0,
      wasiyyatAmount: 0,
      heirsConsentForExtraWasiyyat: false,
    },
    heirs: {
      spouseCount: 1,
      father: true,
      mother: true,
      paternalGrandfather: false,
      paternalGrandmother: false,
      maternalGrandmother: false,
      sons: 1,
      daughters: 1,
      sonsSons: 0,
      sonsDaughters: 0,
      fullBrothers: 0,
      fullSisters: 0,
      consanguineBrothers: 0,
      consanguineSisters: 0,
      uterineBrothers: 0,
      uterineSisters: 0,
      fullBrothersSons: 0,
      fullPaternalUncles: 0,
      predeceasedChildren: [],
    },
  };
}

interface InternalHeirSlot {
  id: string;
  key: string;
  label: TrilingualText;
  count: number;
  category: 'fard' | 'asabah' | 'both' | 'radd' | 'bayt_al_mal';
  categoryLabel: TrilingualText;
  isSpouse?: boolean;
  fixedShare: Rational;
  finalShare: Rational;
  explanation: TrilingualText;
  reference: string;
  predeceasedGroup?: PredeceasedChildGroup;
}

const CAT_LABELS: Record<'fard' | 'asabah' | 'both' | 'radd' | 'mflo1961' | 'bayt_al_mal', TrilingualText> = {
  fard: { en: 'Fixed Share (Fard)', ur: 'مقررہ حصہ (فرض)', roman: 'Muqarrar Hissa (Fard)' },
  asabah: { en: 'Residuary (Asabah)', ur: 'عصبہ (باقی حصہ)', roman: 'Asabah (Baaqi Hissa)' },
  both: { en: 'Fixed + Residue', ur: 'فرض اور باقی حصہ', roman: 'Fard aur Baaqi' },
  radd: { en: 'Fixed + Return (Radd)', ur: 'فرض + رد', roman: 'Fard + Radd' },
  mflo1961: {
    en: 'Per-Stirpes (MFLO 1961 Sec. 4)',
    ur: 'قائم مقام وارث (آرڈیننس 1961 دفعہ 4)',
    roman: 'MFLO 1961 Sec. 4',
  },
  bayt_al_mal: { en: 'Treasury / Dhawil Arham', ur: 'بیت المال / ذوی الارحام', roman: 'Bayt al-Mal / Dhawil Arham' },
};

const HEIR_NAMES = {
  husband: { en: 'Husband', ur: 'شوہر', roman: 'Shohar' },
  wife: { en: 'Wife', ur: 'بیوی', roman: 'Biwi' },
  wives: { en: 'Wives', ur: 'بیویاں', roman: 'Biwiyan' },
  father: { en: 'Father', ur: 'والد', roman: 'Walid' },
  mother: { en: 'Mother', ur: 'والدہ', roman: 'Walida' },
  paternalGrandfather: { en: 'Paternal Grandfather', ur: 'دادا', roman: 'Dada' },
  paternalGrandmother: { en: 'Paternal Grandmother', ur: 'دادی', roman: 'Dadi' },
  maternalGrandmother: { en: 'Maternal Grandmother', ur: 'نانی', roman: 'Nani' },
  son: { en: 'Son', ur: 'بیٹا', roman: 'Beta' },
  sons: { en: 'Sons', ur: 'بیٹے', roman: 'Bete' },
  daughter: { en: 'Daughter', ur: 'بیٹی', roman: 'Beti' },
  daughters: { en: 'Daughters', ur: 'بیٹیاں', roman: 'Betiyan' },
  sonsSon: { en: "Son's Son (Grandson)", ur: 'پوتا', roman: 'Pota' },
  sonsSons: { en: "Son's Sons (Grandsons)", ur: 'پوتے', roman: 'Pote' },
  sonsDaughter: { en: "Son's Daughter (Granddaughter)", ur: 'پوتی', roman: 'Poti' },
  sonsDaughters: { en: "Son's Daughters (Granddaughters)", ur: 'پوتیاں', roman: 'Potiyan' },
  fullBrother: { en: 'Full Brother', ur: 'سگا بھائی', roman: 'Saga Bhai' },
  fullBrothers: { en: 'Full Brothers', ur: 'سگے بھائی', roman: 'Sage Bhai' },
  fullSister: { en: 'Full Sister', ur: 'سگی بہن', roman: 'Sagi Behan' },
  fullSisters: { en: 'Full Sisters', ur: 'سگی بہنیں', roman: 'Sagi Behnein' },
  consanguineBrother: { en: 'Paternal Half-Brother', ur: 'علاتی بھائی (سوتیلا باپ کی طرف سے)', roman: 'Allati Bhai (Baap ki taraf se)' },
  consanguineBrothers: { en: 'Paternal Half-Brothers', ur: 'علاتی بھائی', roman: 'Allati Bhai' },
  consanguineSister: { en: 'Paternal Half-Sister', ur: 'علاتی بہن', roman: 'Allati Behan' },
  consanguineSisters: { en: 'Paternal Half-Sisters', ur: 'علاتی بہنیں', roman: 'Allati Behnein' },
  uterineBrother: { en: 'Maternal Half-Brother', ur: 'اخیافی بھائی (ماں کی طرف سے)', roman: 'Akhyafi Bhai (Maan ki taraf se)' },
  uterineBrothers: { en: 'Maternal Half-Brothers', ur: 'اخیافی بھائی', roman: 'Akhyafi Bhai' },
  uterineSister: { en: 'Maternal Half-Sister', ur: 'اخیافی بہن', roman: 'Akhyafi Behan' },
  uterineSisters: { en: 'Maternal Half-Sisters', ur: 'اخیافی بہنیں', roman: 'Akhyafi Behnein' },
  fullBrothersSon: { en: "Full Brother's Son (Nephew)", ur: 'بھتیجا (سگے بھائی کا بیٹا)', roman: 'Bhatija (Sage Bhai ka Beta)' },
  fullPaternalUncle: { en: 'Full Paternal Uncle', ur: 'چچا (سگا)', roman: 'Chacha (Saga)' },
};

function labelForCount(singular: TrilingualText, plural: TrilingualText, count: number): TrilingualText {
  if (count <= 1) return singular;
  return {
    en: `${plural.en} (×${count})`,
    ur: `${plural.ur} (×${count})`,
    roman: `${plural.roman} (×${count})`,
  };
}

export function calculateEstateSummary(
  assets: InheritanceAssets,
  deductions: InheritanceDeductions
): EstateSummary {
  const grossEstate =
    clampNonNeg(assets.cashAndBank) +
    clampNonNeg(assets.goldAndSilver) +
    clampNonNeg(assets.propertyAndLand) +
    clampNonNeg(assets.businessAndInvestments) +
    clampNonNeg(assets.vehiclesAndOther) +
    clampNonNeg(assets.receivables);

  const funeralExpenses = clampNonNeg(deductions.funeralExpenses);
  const debtsAndLoans = clampNonNeg(deductions.debtsAndLoans);
  const unpaidMehr = clampNonNeg(deductions.unpaidMehr);

  const mandatoryTotal = funeralExpenses + debtsAndLoans + unpaidMehr;
  const afterMandatoryObligations = Math.max(0, grossEstate - mandatoryTotal);

  const wasiyyatRequested = clampNonNeg(deductions.wasiyyatAmount);
  const wasiyyatMaxAllowed = afterMandatoryObligations / 3;
  const wasiyyatExceedsThird = wasiyyatRequested > wasiyyatMaxAllowed + 0.005;

  let wasiyyatApplied = Math.min(wasiyyatRequested, afterMandatoryObligations);
  let wasiyyatCapped = false;
  if (wasiyyatExceedsThird && !deductions.heirsConsentForExtraWasiyyat) {
    wasiyyatApplied = wasiyyatMaxAllowed;
    wasiyyatCapped = true;
  }

  const netDistributableEstate = Math.max(0, afterMandatoryObligations - wasiyyatApplied);

  return {
    grossEstate,
    funeralExpenses,
    debtsAndLoans,
    unpaidMehr,
    afterMandatoryObligations,
    wasiyyatRequested,
    wasiyyatMaxAllowed,
    wasiyyatApplied,
    wasiyyatCapped,
    wasiyyatExcessNeedsConsent: wasiyyatExceedsThird && !deductions.heirsConsentForExtraWasiyyat,
    netDistributableEstate,
  };
}

export function calculateInheritance(input: InheritanceInput): InheritanceResult {
  const estateSummary = calculateEstateSummary(input.assets, input.deductions);
  const netEstate = estateSummary.netDistributableEstate;
  const expertReviewFlags: ExpertReviewFlag[] = [];
  const blockedHeirs: BlockedHeirRow[] = [];
  const caseTags: InheritanceResult['caseTags'] = [];

  if (estateSummary.wasiyyatExcessNeedsConsent) {
    expertReviewFlags.push({
      code: 'wasiyyat_over_third',
      severity: 'warning',
      title: {
        en: 'Wasiyyat capped at one-third (1/3)',
        ur: 'وصیت ایک تہائی (1/3) تک محدود کر دی گئی',
        roman: 'Wasiyyat 1/3 tak mehdood kar di gayi',
      },
      detail: {
        en: 'By authentic Hadith (Sahih Bukhari 2742), a will (Wasiyyat) cannot exceed 1/3 of the estate after debts & funeral unless all adult heirs consent after death. Wasiyyat to an existing legal heir also requires heirs’ consent.',
        ur: 'صحیح بخاری (2742) کے مطابق قرض اور تجہیز و تکفین کے بعد وصیت ایک تہائی سے زیادہ نہیں ہو سکتی جب تک تمام بالغ ورثاء اجازت نہ دیں۔ نیز کسی شرعی وارث کے حق میں وصیت بھی ورثاء کی رضامندی پر موقوف ہے۔',
        roman: 'Sahih Bukhari (2742) ke mutabiq qarz aur kafan-dafan ke baad wasiyyat 1/3 se zyada nahi ho sakti jab tak tamam baligh waris ijazat na dein.',
      },
    });
  }

  // Sanitize heir counts
  const spouseCount =
    input.gender === 'male'
      ? clampInt(input.heirs.spouseCount, 4)
      : clampInt(input.heirs.spouseCount, 1);

  const hasFather = Boolean(input.heirs.father);
  const hasMother = Boolean(input.heirs.mother);
  const hasPatGF = Boolean(input.heirs.paternalGrandfather);
  const hasPatGM = Boolean(input.heirs.paternalGrandmother);
  const hasMatGM = Boolean(input.heirs.maternalGrandmother);

  const realSons = clampInt(input.heirs.sons);
  const realDaughters = clampInt(input.heirs.daughters);
  const rawSonsSons = clampInt(input.heirs.sonsSons);
  const rawSonsDaughters = clampInt(input.heirs.sonsDaughters);
  const rawFullBro = clampInt(input.heirs.fullBrothers);
  const rawFullSis = clampInt(input.heirs.fullSisters);
  const rawConsBro = clampInt(input.heirs.consanguineBrothers);
  const rawConsSis = clampInt(input.heirs.consanguineSisters);
  const rawUtBro = clampInt(input.heirs.uterineBrothers);
  const rawUtSis = clampInt(input.heirs.uterineSisters);
  const rawBroSons = clampInt(input.heirs.fullBrothersSons);
  const rawUncles = clampInt(input.heirs.fullPaternalUncles);

  // MFLO 1961 Section 4: active predeceased child groups with surviving grandchildren
  const activeMfloGroups =
    input.framework === 'mflo1961'
      ? (input.heirs.predeceasedChildren || []).filter(
          (g) => clampInt(g.survivingSons) + clampInt(g.survivingDaughters) > 0
        )
      : [];
  const mfloSonGroups = activeMfloGroups.filter((g) => g.relation === 'predeceased_son');
  const mfloDaughterGroups = activeMfloGroups.filter((g) => g.relation === 'predeceased_daughter');

  if (activeMfloGroups.length > 0) {
    caseTags.push({
      code: 'mflo1961',
      label: {
        en: 'MFLO 1961 Sec. 4 Applied',
        ur: 'پاکستان آرڈیننس 1961 دفعہ 4 لاگو',
        roman: 'MFLO 1961 Sec. 4 Laagu',
      },
    });
    expertReviewFlags.push({
      code: 'mflo1961_active',
      severity: 'warning',
      title: {
        en: 'Pakistan Statutory Representation (MFLO 1961 Sec. 4)',
        ur: 'پاکستانی قانونی قائم مقامی (مسلم فیملی لاز آرڈیننس 1961 دفعہ 4)',
        roman: 'Pakistan Statutory Rule (MFLO 1961 Sec. 4)',
      },
      detail: {
        en: 'Predeceased children are represented per stirpes by their surviving children as enacted under Pakistan’s MFLO 1961 Section 4. Note: Classical Sunni fiqh (and the Federal Shariat Court judgment in Allah Rakha v. Federation, PLD 2000 FSC 1) considers predeceased children excluded while permitting an optional Wasiyyat (up to 1/3) for orphaned grandchildren. Consult a mufti and family lawyer for final legal execution.',
        ur: 'پاکستان مسلم فیملی لاز آرڈیننس 1961 دفعہ 4 کے تحت متوفی بیٹے یا بیٹی کی اولاد کو ان کے والد/والدہ کا حصہ دیا گیا ہے۔ واضح رہے کہ جمہور فقہاء اور وفاقی شرعی عدالت کے فیصلے (PLD 2000 FSC 1) کے مطابق کلاسیکل فقہی اصول میں یتیم پوتے پوتیوں کا حصہ الگ وصیت (زیادہ سے زیادہ 1/3) یا خاص حالات میں ہوتا ہے۔ حتمی عملدرآمد کے لیے مفتی اور وکیل سے مشورہ کریں۔',
        roman: 'MFLO 1961 Sec. 4 ke mutabiq faut shuda aulaad ka hissa unke bachon ko diya gaya hai. Classical fiqh aur FSC (2000) is par mukhtalif rai rakhti hain; hatmi faislay ke liye mufti aur wakeel se mashwara karein.',
      },
    });
  }

  // Effective child counts (include MFLO representational slots)
  const sons = realSons + mfloSonGroups.length;
  const daughters = realDaughters + mfloDaughterGroups.length;

  const totalDirectChildren = sons + daughters;
  const hasRealMaleDescendant = realSons > 0 || rawSonsSons > 0;
  const hasEffectiveMaleDescendant = sons > 0 || rawSonsSons > 0;
  const hasAnyDescendant = totalDirectChildren > 0 || rawSonsSons > 0 || rawSonsDaughters > 0;
  const hasDirectMaleChild = sons > 0;
  const hasMaleAscendant = hasFather || hasPatGF;

  // Record Hajb / Blocking deterministically
  const addBlocked = (key: string, label: TrilingualText, count: number, blockedBy: TrilingualText) => {
    if (count > 0) blockedHeirs.push({ key, label, count, blockedBy });
  };

  // Father blocks Paternal Grandfather
  const patGFActive = hasPatGF && !hasFather;
  if (hasPatGF && hasFather) {
    addBlocked('paternalGrandfather', HEIR_NAMES.paternalGrandfather, 1, {
      en: 'Father',
      ur: 'والد کی موجودگی',
      roman: 'Walid ki maujoodgi',
    });
  }

  // Mother blocks both grandmothers; Father blocks paternal grandmother (Hanafi/majority)
  const patGMActive = hasPatGM && !hasMother && !hasFather;
  const matGMActive = hasMatGM && !hasMother;
  if (hasPatGM && (hasMother || hasFather)) {
    addBlocked('paternalGrandmother', HEIR_NAMES.paternalGrandmother, 1, {
      en: hasMother ? 'Mother' : 'Father',
      ur: hasMother ? 'والدہ کی موجودگی' : 'والد کی موجودگی',
      roman: hasMother ? 'Walida ki maujoodgi' : 'Walid ki maujoodgi',
    });
  }
  if (hasMatGM && hasMother) {
    addBlocked('maternalGrandmother', HEIR_NAMES.maternalGrandmother, 1, {
      en: 'Mother',
      ur: 'والدہ کی موجودگی',
      roman: 'Walida ki maujoodgi',
    });
  }

  // Son blocks Son's son and Son's daughter (note: if MFLO represents a predeceased son, real sons block other son's children inputted separately)
  const sonsSonsActive = realSons > 0 ? 0 : rawSonsSons;
  if (rawSonsSons > 0 && realSons > 0) {
    addBlocked(
      'sonsSons',
      labelForCount(HEIR_NAMES.sonsSon, HEIR_NAMES.sonsSons, rawSonsSons),
      rawSonsSons,
      { en: 'Living Son', ur: 'زندہ بیٹا', roman: 'Zinda Beta' }
    );
  }

  // Son's daughter blocked by Living Son, or by >=2 daughters unless sonsSonsActive > 0 (al-Qareeb al-Mubarak)
  let sonsDaughtersActive = rawSonsDaughters;
  if (rawSonsDaughters > 0 && realSons > 0) {
    sonsDaughtersActive = 0;
    addBlocked(
      'sonsDaughters',
      labelForCount(HEIR_NAMES.sonsDaughter, HEIR_NAMES.sonsDaughters, rawSonsDaughters),
      rawSonsDaughters,
      { en: 'Living Son', ur: 'زندہ بیٹا', roman: 'Zinda Beta' }
    );
  } else if (rawSonsDaughters > 0 && daughters >= 2 && sonsSonsActive === 0) {
    sonsDaughtersActive = 0;
    addBlocked(
      'sonsDaughters',
      labelForCount(HEIR_NAMES.sonsDaughter, HEIR_NAMES.sonsDaughters, rawSonsDaughters),
      rawSonsDaughters,
      {
        en: 'Two or more Daughters (fixed 2/3 exhausted, no Son’s Son)',
        ur: 'دو یا زیادہ بیٹیاں (2/3 مکمل ہو گیا، پوتا موجود نہیں)',
        roman: 'Do ya zyada betiyan (2/3 poora ho gaya, pota nahi hai)',
      }
    );
  }

  // Sibling blocking under Hanafi / classical rules:
  // Father, Paternal Grandfather (Hanafi), Son, or Son's Son block ALL siblings.
  const hasAnyBrotherOrSisterInput =
    rawFullBro + rawFullSis + rawConsBro + rawConsSis + rawUtBro + rawUtSis;

  if (hasPatGF && !hasFather && hasAnyBrotherOrSisterInput > 0 && !hasEffectiveMaleDescendant) {
    expertReviewFlags.push({
      code: 'grandfather_with_siblings',
      severity: 'warning',
      title: {
        en: 'Paternal Grandfather with Siblings (Scholarly Difference)',
        ur: 'دادا اور بہن بھائیوں کی ایک ساتھ موجودگی (اختلافی مسئلہ)',
        roman: 'Dada aur Behan-Bhai aik saath (Ikhtilafi Masla)',
      },
      detail: {
        en: 'This calculation follows the Hanafi position where the Paternal Grandfather blocks all siblings. Under Shafi’i, Maliki, and Hanbali fiqh, full and consanguine siblings share with the grandfather (Muqasamah / 1/3 / 1/6 rule). Consult a qualified mufti of your school of thought.',
        ur: 'اس حساب میں حنفی مسلک کے مطابق دادا کی موجودگی میں بہن بھائی محجوب ہیں۔ شافعی، مالکی اور حنبلی فقہ میں سگے اور علاتی بہن بھائی دادا کے ساتھ مقاسمہ میں شریک ہوتے ہیں۔ اپنے مسلک کے مستند مفتی سے رجوع کریں۔',
        roman: 'Is hisab mein Hanafi maslak ke mutabiq Dada behan-bhaiyon ko mehjoob karta hai. Shafi’i/Maliki/Hanbali fiqh mein woh sharik hote hain.',
      },
    });
  }

  const maleBlockerOfFullSibs = hasFather
    ? { en: 'Father', ur: 'والد', roman: 'Walid' }
    : patGFActive
      ? { en: 'Paternal Grandfather (Hanafi)', ur: 'دادا (حنفی مسلک)', roman: 'Dada (Hanafi)' }
      : realSons > 0 || (mfloSonGroups.length > 0)
        ? { en: 'Son', ur: 'بیٹا', roman: 'Beta' }
        : sonsSonsActive > 0
          ? { en: "Son's Son", ur: 'پوتا', roman: 'Pota' }
          : null;

  let fullBroActive = rawFullBro;
  let fullSisActive = rawFullSis;
  if (maleBlockerOfFullSibs) {
    if (rawFullBro > 0) {
      addBlocked('fullBrothers', labelForCount(HEIR_NAMES.fullBrother, HEIR_NAMES.fullBrothers, rawFullBro), rawFullBro, maleBlockerOfFullSibs);
      fullBroActive = 0;
    }
    if (rawFullSis > 0) {
      addBlocked('fullSisters', labelForCount(HEIR_NAMES.fullSister, HEIR_NAMES.fullSisters, rawFullSis), rawFullSis, maleBlockerOfFullSibs);
      fullSisActive = 0;
    }
  }

  // Uterine siblings blocked by ANY descendant or ANY male ascendant (Father or Paternal Grandfather)
  const uterineBlocker = hasAnyDescendant
    ? { en: 'Children / Grandchildren', ur: 'اولاد / پوتے پوتیاں', roman: 'Aulaad / Pote Potiyan' }
    : hasFather
      ? { en: 'Father', ur: 'والد', roman: 'Walid' }
      : patGFActive
        ? { en: 'Paternal Grandfather', ur: 'دادا', roman: 'Dada' }
        : null;

  let utBroActive = rawUtBro;
  let utSisActive = rawUtSis;
  if (uterineBlocker) {
    if (rawUtBro > 0) {
      addBlocked('uterineBrothers', labelForCount(HEIR_NAMES.uterineBrother, HEIR_NAMES.uterineBrothers, rawUtBro), rawUtBro, uterineBlocker);
      utBroActive = 0;
    }
    if (rawUtSis > 0) {
      addBlocked('uterineSisters', labelForCount(HEIR_NAMES.uterineSister, HEIR_NAMES.uterineSisters, rawUtSis), rawUtSis, uterineBlocker);
      utSisActive = 0;
    }
  }

  // Full Sisters become Asabah ma'a ghayriha when female descendants exist & no male desc/asc/full brother
  const hasFemaleDescendantOnly = (daughters > 0 || sonsDaughtersActive > 0) && !hasEffectiveMaleDescendant;
  const fullSistersAsabahWithDaughters = fullSisActive > 0 && fullBroActive === 0 && hasFemaleDescendantOnly && !hasMaleAscendant;

  // Consanguine siblings blocked by maleBlockerOfFullSibs, OR Full Brother, OR Full Sisters as Asabah ma'a ghayriha
  let consBroActive = rawConsBro;
  let consSisActive = rawConsSis;
  const consBlocker = maleBlockerOfFullSibs
    ? maleBlockerOfFullSibs
    : fullBroActive > 0
      ? { en: 'Full Brother', ur: 'سگا بھائی', roman: 'Saga Bhai' }
      : fullSistersAsabahWithDaughters
        ? { en: 'Full Sister (Asabah ma‘a ghayriha)', ur: 'سگی بہن (عصبہ مع الغیر)', roman: 'Sagi Behan (Asabah ma‘a ghayriha)' }
        : null;

  if (consBlocker) {
    if (rawConsBro > 0) {
      addBlocked('consanguineBrothers', labelForCount(HEIR_NAMES.consanguineBrother, HEIR_NAMES.consanguineBrothers, rawConsBro), rawConsBro, consBlocker);
      consBroActive = 0;
    }
    if (rawConsSis > 0) {
      addBlocked('consanguineSisters', labelForCount(HEIR_NAMES.consanguineSister, HEIR_NAMES.consanguineSisters, rawConsSis), rawConsSis, consBlocker);
      consSisActive = 0;
    }
  } else if (fullSisActive >= 2 && consBroActive === 0 && consSisActive > 0) {
    // >=2 Full sisters exhaust the 2/3 share unless a consanguine brother elevates consanguine sister
    addBlocked('consanguineSisters', labelForCount(HEIR_NAMES.consanguineSister, HEIR_NAMES.consanguineSisters, consSisActive), consSisActive, {
      en: 'Two or more Full Sisters (2/3 exhausted, no Paternal Half-Brother)',
      ur: 'دو یا زیادہ سگی بہنیں (2/3 مکمل، علاتی بھائی نہیں)',
      roman: 'Do ya zyada sagi behnein (2/3 poora, allati bhai nahi)',
    });
    consSisActive = 0;
  }

  // Consanguine sisters become Asabah ma'a ghayriha if no full sisters & female descendant exists
  const consSistersAsabahWithDaughters =
    consSisActive > 0 && consBroActive === 0 && fullSisActive === 0 && fullBroActive === 0 && hasFemaleDescendantOnly && !hasMaleAscendant;

  // Full brother's son (Nephew) blocked by male asc, male desc, full bro, cons bro, or full/cons sister as Asabah ma'a ghayriha
  const nephewBlocker = maleBlockerOfFullSibs
    ? maleBlockerOfFullSibs
    : fullBroActive > 0
      ? { en: 'Full Brother', ur: 'سگا بھائی', roman: 'Saga Bhai' }
      : fullSistersAsabahWithDaughters
        ? { en: 'Full Sister (Asabah ma‘a ghayriha)', ur: 'سگی بہن (عصبہ مع الغیر)', roman: 'Sagi Behan (Asabah ma‘a ghayriha)' }
        : consBroActive > 0
          ? { en: 'Paternal Half-Brother', ur: 'علاتی بھائی', roman: 'Allati Bhai' }
          : consSistersAsabahWithDaughters
            ? { en: 'Paternal Half-Sister (Asabah ma‘a ghayriha)', ur: 'علاتی بہن (عصبہ مع الغیر)', roman: 'Allati Behan (Asabah ma‘a ghayriha)' }
            : null;
  let broSonsActive = rawBroSons;
  if (nephewBlocker && rawBroSons > 0) {
    addBlocked('fullBrothersSons', labelForCount(HEIR_NAMES.fullBrothersSon, { en: "Full Brother's Sons", ur: 'بھتیجے', roman: 'Bhatije' }, rawBroSons), rawBroSons, nephewBlocker);
    broSonsActive = 0;
  }

  // Full paternal uncle blocked by nephewBlocker or full brother's son
  const uncleBlocker = nephewBlocker
    ? nephewBlocker
    : broSonsActive > 0
      ? { en: "Full Brother's Son", ur: 'بھتیجا', roman: 'Bhatija' }
      : null;
  let unclesActive = rawUncles;
  if (uncleBlocker && rawUncles > 0) {
    addBlocked('fullPaternalUncles', labelForCount(HEIR_NAMES.fullPaternalUncle, { en: 'Full Paternal Uncles', ur: 'چچا', roman: 'Chacha' }, rawUncles), rawUncles, uncleBlocker);
    unclesActive = 0;
  }

  // =========================================================================
  // Check Total Siblings for Mother's Share (2 or more of ANY kind reduce Mother to 1/6)
  // =========================================================================
  const totalSiblingsCount = rawFullBro + rawFullSis + rawConsBro + rawConsSis + rawUtBro + rawUtSis;

  // =========================================================================
  // Check Special Case: Umariyyatain (Gharrawatain)
  // Strictly: ONLY Spouse + Father + Mother (no children, no grandchildren, <2 siblings)
  // =========================================================================
  const isUmariyyatain =
    spouseCount > 0 &&
    hasFather &&
    hasMother &&
    !hasAnyDescendant &&
    totalSiblingsCount < 2;

  const slots: InternalHeirSlot[] = [];

  // 1. Spouse
  if (spouseCount > 0) {
    if (input.gender === 'female') {
      const share = hasAnyDescendant ? rat(1, 4) : rat(1, 2);
      slots.push({
        id: 'husband',
        key: 'husband',
        label: HEIR_NAMES.husband,
        count: 1,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        isSpouse: true,
        fixedShare: share,
        finalShare: share,
        explanation: hasAnyDescendant
          ? {
              en: 'Receives 1/4 because the deceased left children or grandchildren.',
              ur: 'اولاد یا پوتے پوتیوں کی موجودگی میں شوہر کا مقررہ حصہ 1/4 ہے۔',
              roman: 'Aulaad ki maujoodgi mein shohar ka muqarrar hissa 1/4 hai.',
            }
          : {
              en: 'Receives 1/2 because the deceased left no children or grandchildren.',
              ur: 'اولاد نہ ہونے کی صورت میں شوہر کا مقررہ حصہ 1/2 ہے۔',
              roman: 'Aulaad na hone par shohar ka muqarrar hissa 1/2 hai.',
            },
        reference: 'Quran 4:12',
      });
    } else {
      const share = hasAnyDescendant ? rat(1, 8) : rat(1, 4);
      slots.push({
        id: 'wives',
        key: 'wives',
        label: labelForCount(HEIR_NAMES.wife, HEIR_NAMES.wives, spouseCount),
        count: spouseCount,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        isSpouse: true,
        fixedShare: share,
        finalShare: share,
        explanation: hasAnyDescendant
          ? {
              en:
                spouseCount > 1
                  ? `Share 1/8 equally among ${spouseCount} wives because the deceased left children/grandchildren.`
                  : 'Receives 1/8 because the deceased left children or grandchildren.',
              ur:
                spouseCount > 1
                  ? `اولاد کی موجودگی میں ${spouseCount} بیویاں 1/8 حصہ برابر تقسیم کریں گی۔`
                  : 'اولاد یا پوتے پوتیوں کی موجودگی میں بیوی کا مقررہ حصہ 1/8 ہے۔',
              roman:
                spouseCount > 1
                  ? `Aulaad hone par ${spouseCount} biwiyan 1/8 barabar baantein gi.`
                  : 'Aulaad ki maujoodgi mein biwi ka muqarrar hissa 1/8 hai.',
            }
          : {
              en:
                spouseCount > 1
                  ? `Share 1/4 equally among ${spouseCount} wives because the deceased left no children/grandchildren.`
                  : 'Receives 1/4 because the deceased left no children or grandchildren.',
              ur:
                spouseCount > 1
                  ? `اولاد نہ ہونے کی صورت میں ${spouseCount} بیویاں 1/4 حصہ برابر تقسیم کریں گی۔`
                  : 'اولاد نہ ہونے کی صورت میں بیوی کا مقررہ حصہ 1/4 ہے۔',
              roman:
                spouseCount > 1
                  ? `Aulaad na hone par ${spouseCount} biwiyan 1/4 barabar baantein gi.`
                  : 'Aulaad na hone par biwi ka muqarrar hissa 1/4 hai.',
            },
        reference: 'Quran 4:12',
      });
    }
  }

  // 2. Mother & Father (handle Umariyyatain explicitly)
  if (isUmariyyatain) {
    caseTags.push({
      code: 'umariyyatain',
      label: {
        en: 'Umariyyatain (Gharrawatain)',
        ur: 'عمریتین (غراوتین)',
        roman: 'Umariyyatain',
      },
    });
    expertReviewFlags.push({
      code: 'umariyyatain',
      severity: 'info',
      title: {
        en: 'Special Classical Ruling: Umariyyatain',
        ur: 'خاص فقہی مسئلہ: عمریتین',
        roman: 'Khaas Fiqhi Masla: Umariyyatain',
      },
      detail: {
        en: 'When only Spouse, Father, and Mother survive, the Mother receives 1/3 of the remainder after the spouse’s share (preserving the 2:1 Father-to-Mother ratio per Caliph Umar’s ruling accepted by the four Sunni schools).',
        ur: 'جب ورثاء میں صرف شوہر یا بیوی، والد اور والدہ ہوں تو زوج کے حصے کے بعد باقی مال کا ایک تہائی والدہ کو اور دو تہائی والد کو ملتا ہے (حضرت عمر رضی اللہ عنہ کے فیصلہ کے مطابق)۔',
        roman: 'Jab sirf shohar/biwi, walid aur walida hon to spouse ke baad baaqi maal ka 1/3 walida aur 2/3 walid ko milta hai.',
      },
    });

    const spouseShare = input.gender === 'female' ? rat(1, 2) : rat(1, 4);
    const remAfterSpouse = ratSub(ONE, spouseShare);
    const motherShare = ratMul(remAfterSpouse, rat(1, 3));
    const fatherShare = ratMul(remAfterSpouse, rat(2, 3));

    slots.push({
      id: 'mother',
      key: 'mother',
      label: HEIR_NAMES.mother,
      count: 1,
      category: 'fard',
      categoryLabel: CAT_LABELS.fard,
      fixedShare: motherShare,
      finalShare: motherShare,
      explanation: {
        en: 'Umariyyatain ruling: 1/3 of the remainder after the spouse’s fixed share.',
        ur: 'عمریتین کا قاعدہ: شوہر/بیوی کے حصے کے بعد باقی مال کا 1/3 حصہ۔',
        roman: 'Umariyyatain rule: spouse ke hissay ke baad baaqi ka 1/3.',
      },
      reference: 'Quran 4:11 · Umariyyatain',
    });

    slots.push({
      id: 'father',
      key: 'father',
      label: HEIR_NAMES.father,
      count: 1,
      category: 'asabah',
      categoryLabel: CAT_LABELS.asabah,
      fixedShare: ZERO,
      finalShare: fatherShare,
      explanation: {
        en: 'Umariyyatain ruling: takes the remaining 2/3 after spouse and mother.',
        ur: 'عمریتین کا قاعدہ: زوج اور والدہ کے بعد باقی 2/3 حصہ بطور عصبہ۔',
        roman: 'Umariyyatain rule: spouse aur walida ke baad baaqi 2/3.',
      },
      reference: 'Quran 4:11 · Umariyyatain',
    });
  } else {
    // Standard Mother rule
    if (hasMother) {
      const reduced = hasAnyDescendant || totalSiblingsCount >= 2;
      const motherShare = reduced ? rat(1, 6) : rat(1, 3);
      slots.push({
        id: 'mother',
        key: 'mother',
        label: HEIR_NAMES.mother,
        count: 1,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: motherShare,
        finalShare: motherShare,
        explanation: reduced
          ? {
              en: 'Receives 1/6 due to the presence of children/grandchildren or two or more siblings.',
              ur: 'اولاد یا دو یا زیادہ بہن بھائیوں کی موجودگی میں والدہ کا حصہ 1/6 ہے۔',
              roman: 'Aulaad ya do ya zyada behan-bhaiyon ki wajah se walida ka hissa 1/6 hai.',
            }
          : {
              en: 'Receives 1/3 because there are no children/grandchildren and fewer than two siblings.',
              ur: 'اولاد نہ ہونے اور دو سے کم بہن بھائی ہونے پر والدہ کا حصہ 1/3 ہے۔',
              roman: 'Aulaad na hone aur do se kam behan-bhai hone par walida ka hissa 1/3 hai.',
            },
        reference: 'Quran 4:11',
      });
    }

    // Standard Father rule (1/6 fixed when male desc exists; 1/6 + residue when only female desc exists; pure Asabah if no desc)
    if (hasFather) {
      const fard = hasAnyDescendant ? rat(1, 6) : ZERO;
      slots.push({
        id: 'father',
        key: 'father',
        label: HEIR_NAMES.father,
        count: 1,
        category: hasEffectiveMaleDescendant ? 'fard' : hasAnyDescendant ? 'both' : 'asabah',
        categoryLabel: hasEffectiveMaleDescendant
          ? CAT_LABELS.fard
          : hasAnyDescendant
            ? CAT_LABELS.both
            : CAT_LABELS.asabah,
        fixedShare: fard,
        finalShare: fard,
        explanation: hasEffectiveMaleDescendant
          ? {
              en: 'Receives fixed 1/6 because a son or son’s son inherits.',
              ur: 'بیٹے یا پوتے کی موجودگی میں والد کا مقررہ حصہ 1/6 ہے۔',
              roman: 'Bete ya pote ki maujoodgi mein walid ka muqarrar hissa 1/6 hai.',
            }
          : hasAnyDescendant
            ? {
                en: 'Receives fixed 1/6 plus any remaining residue (Asabah) because only female descendants survive.',
                ur: 'صرف بیٹیوں یا پوتیوں کی موجودگی میں والد کو 1/6 فرض اور باقی عصبہ حصہ ملتا ہے۔',
                roman: 'Sirf betiyon ki maujoodgi mein walid ko 1/6 fard aur baaqi asabah milta hai.',
              }
            : {
                en: 'Inherits as primary residuary (Asabah) taking the remainder after fixed-share heirs.',
                ur: 'اولاد نہ ہونے کی صورت میں والد عصبہ کے طور پر باقی تمام ترکہ کے وارث ہیں۔',
                roman: 'Aulaad na hone par walid asabah ke taur par baaqi maal lete hain.',
              },
        reference: 'Quran 4:11 · Bukhari 6732',
      });
    }
  }

  // 3. Paternal Grandfather (if Father absent)
  if (patGFActive) {
    const fard = hasAnyDescendant ? rat(1, 6) : ZERO;
    slots.push({
      id: 'paternalGrandfather',
      key: 'paternalGrandfather',
      label: HEIR_NAMES.paternalGrandfather,
      count: 1,
      category: hasEffectiveMaleDescendant ? 'fard' : hasAnyDescendant ? 'both' : 'asabah',
      categoryLabel: hasEffectiveMaleDescendant
        ? CAT_LABELS.fard
        : hasAnyDescendant
          ? CAT_LABELS.both
          : CAT_LABELS.asabah,
      fixedShare: fard,
      finalShare: fard,
      explanation: {
        en: hasAnyDescendant
          ? 'Takes father’s position (1/6 fixed, plus residue if no male descendant).'
          : 'Takes father’s position as residuary (Asabah) because father is not living.',
        ur: 'والد کی عدم موجودگی میں دادا قائم مقام ہو کر والد کی طرح وارث ہوتے ہیں۔',
        roman: 'Walid ki ghair-maujoodgi mein dada unki jagah waris hote hain.',
      },
      reference: 'Quran 4:11 · Fiqh al-Mawarith',
    });
  }

  // 4. Grandmothers (share 1/6 equally if both unblocked)
  const gmCount = (patGMActive ? 1 : 0) + (matGMActive ? 1 : 0);
  if (gmCount > 0) {
    const gmShare = gmCount === 2 ? rat(1, 12) : rat(1, 6);
    if (patGMActive) {
      slots.push({
        id: 'paternalGrandmother',
        key: 'paternalGrandmother',
        label: HEIR_NAMES.paternalGrandmother,
        count: 1,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: gmShare,
        finalShare: gmShare,
        explanation: {
          en: gmCount === 2 ? 'Shares 1/6 equally with maternal grandmother (1/12 each).' : 'Receives fixed 1/6 in absence of mother.',
          ur: gmCount === 2 ? 'نانی کے ساتھ 1/6 حصہ برابر تقسیم (فی کس 1/12)۔' : 'والدہ کی عدم موجودگی میں 1/6 مقررہ حصہ۔',
          roman: gmCount === 2 ? 'Nani ke saath 1/6 barabar (1/12 each).' : 'Walida ki ghair-maujoodgi mein 1/6 hissa.',
        },
        reference: 'Sunan Abu Dawud 2894',
      });
    }
    if (matGMActive) {
      slots.push({
        id: 'maternalGrandmother',
        key: 'maternalGrandmother',
        label: HEIR_NAMES.maternalGrandmother,
        count: 1,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: gmShare,
        finalShare: gmShare,
        explanation: {
          en: gmCount === 2 ? 'Shares 1/6 equally with paternal grandmother (1/12 each).' : 'Receives fixed 1/6 in absence of mother.',
          ur: gmCount === 2 ? 'دادی کے ساتھ 1/6 حصہ برابر تقسیم (فی کس 1/12)۔' : 'والدہ کی عدم موجودگی میں 1/6 مقررہ حصہ۔',
          roman: gmCount === 2 ? 'Dadi ke saath 1/6 barabar (1/12 each).' : 'Walida ki ghair-maujoodgi mein 1/6 hissa.',
        },
        reference: 'Sunan Abu Dawud 2894',
      });
    }
  }

  // 5. Direct Daughters (fixed share if NO sons at all)
  if (sons === 0 && daughters > 0) {
    const totalDaughtersShare = daughters === 1 ? rat(1, 2) : rat(2, 3);
    if (realDaughters > 0) {
      const share = ratMul(totalDaughtersShare, rat(realDaughters, daughters));
      slots.push({
        id: 'daughters',
        key: 'daughters',
        label: labelForCount(HEIR_NAMES.daughter, HEIR_NAMES.daughters, realDaughters),
        count: realDaughters,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: share,
        finalShare: share,
        explanation: {
          en:
            daughters === 1
              ? 'Single daughter receives fixed 1/2 in the absence of sons.'
              : `Two or more daughters share 2/3 equally in the absence of sons.`,
          ur:
            daughters === 1
              ? 'بیٹے کی عدم موجودگی میں اکیلی بیٹی کا مقررہ حصہ 1/2 ہے۔'
              : 'بیٹے کی عدم موجودگی میں دو یا زیادہ بیٹیاں 2/3 برابر تقسیم کرتی ہیں۔',
          roman:
            daughters === 1
              ? 'Bete ki ghair-maujoodgi mein akeli beti ka hissa 1/2 hai.'
              : 'Bete ki ghair-maujoodgi mein do ya zyada betiyan 2/3 barabar leti hain.',
        },
        reference: 'Quran 4:11',
      });
    }
    for (const g of mfloDaughterGroups) {
      const share = ratMul(totalDaughtersShare, rat(1, daughters));
      slots.push({
        id: `mflo-d-${g.id}`,
        key: `mflo-d-${g.id}`,
        label: {
          en: g.label?.trim() || 'Predeceased Daughter (Family Branch)',
          ur: g.label?.trim() || 'متوفی بیٹی (قائم مقام شاخ)',
          roman: g.label?.trim() || 'Faut Shuda Beti (Family Branch)',
        },
        count: 1,
        category: 'fard',
        categoryLabel: CAT_LABELS.mflo1961,
        fixedShare: share,
        finalShare: share,
        explanation: {
          en: 'MFLO 1961 Sec. 4: represents predeceased daughter’s share for her surviving children.',
          ur: 'پاکستان آرڈیننس 1961 دفعہ 4: متوفی بیٹی کی اولاد کو ان کی والدہ کا حصہ۔',
          roman: 'MFLO 1961 Sec. 4: faut shuda beti ka hissa uske bachon ko.',
        },
        reference: 'MFLO 1961 Sec. 4',
        predeceasedGroup: g,
      });
    }
  }

  // 6. Son's Daughters (fixed share if NO real sons AND NO son's sons)
  if (realSons === 0 && sonsSonsActive === 0 && sonsDaughtersActive > 0 && mfloSonGroups.length === 0) {
    let sdShare = ZERO;
    let sdExp: TrilingualText;
    if (daughters === 0) {
      sdShare = sonsDaughtersActive === 1 ? rat(1, 2) : rat(2, 3);
      sdExp =
        sonsDaughtersActive === 1
          ? {
              en: "Single son's daughter takes 1/2 in absence of children and grandsons.",
              ur: 'اولاد اور پوتے کی عدم موجودگی میں اکیلی پوتی کا حصہ 1/2 ہے۔',
              roman: 'Aulaad aur pote ki ghair-maujoodgi mein akeli poti ka hissa 1/2 hai.',
            }
          : {
              en: "Two or more son's daughters share 2/3 equally in absence of children and grandsons.",
              ur: 'اولاد اور پوتے کی عدم موجودگی میں دو یا زیادہ پوتیاں 2/3 برابر تقسیم کرتی ہیں۔',
              roman: 'Do ya zyada potiyan 2/3 barabar leti hain.',
            };
    } else if (daughters === 1) {
      sdShare = rat(1, 6);
      sdExp = {
        en: "Takes 1/6 to complete the 2/3 female descendants' share alongside one daughter.",
        ur: 'ایک بیٹی کے ساتھ 2/3 پورا کرنے کے لیے پوتی کو 1/6 تکملۃ الثلثین ملتا ہے۔',
        roman: 'Aik beti ke saath 2/3 poora karne ke liye poti ko 1/6 milta hai.',
      };
    } else {
      sdExp = { en: '', ur: '', roman: '' };
    }
    if (sdShare.num > 0n) {
      slots.push({
        id: 'sonsDaughters',
        key: 'sonsDaughters',
        label: labelForCount(HEIR_NAMES.sonsDaughter, HEIR_NAMES.sonsDaughters, sonsDaughtersActive),
        count: sonsDaughtersActive,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: sdShare,
        finalShare: sdShare,
        explanation: sdExp,
        reference: 'Sahih Bukhari 6736',
      });
    }
  }

  // 7. Uterine Siblings (equal sharing, male = female!)
  const totalUterine = utBroActive + utSisActive;
  if (totalUterine > 0) {
    const pool = totalUterine === 1 ? rat(1, 6) : rat(1, 3);
    if (utBroActive > 0) {
      const share = ratMul(pool, rat(utBroActive, totalUterine));
      slots.push({
        id: 'uterineBrothers',
        key: 'uterineBrothers',
        label: labelForCount(HEIR_NAMES.uterineBrother, HEIR_NAMES.uterineBrothers, utBroActive),
        count: utBroActive,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: share,
        finalShare: share,
        explanation: {
          en:
            totalUterine === 1
              ? 'Single maternal sibling receives fixed 1/6.'
              : 'Maternal brothers and sisters share 1/3 equally (male = female).',
          ur:
            totalUterine === 1
              ? 'اکیلے اخیافی بھائی کا مقررہ حصہ 1/6 ہے۔'
              : 'اخیافی بہن بھائی 1/3 حصہ برابر تقسیم کرتے ہیں (مرد و عورت برابر)۔',
          roman:
            totalUterine === 1
              ? 'Akela akhyafi bhai 1/6 leta hai.'
              : 'Akhyafi behan bhai 1/3 barabar baantte hain.',
        },
        reference: 'Quran 4:12',
      });
    }
    if (utSisActive > 0) {
      const share = ratMul(pool, rat(utSisActive, totalUterine));
      slots.push({
        id: 'uterineSisters',
        key: 'uterineSisters',
        label: labelForCount(HEIR_NAMES.uterineSister, HEIR_NAMES.uterineSisters, utSisActive),
        count: utSisActive,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: share,
        finalShare: share,
        explanation: {
          en:
            totalUterine === 1
              ? 'Single maternal sibling receives fixed 1/6.'
              : 'Maternal brothers and sisters share 1/3 equally (male = female).',
          ur:
            totalUterine === 1
              ? 'اکیلی اخیافی بہن کا مقررہ حصہ 1/6 ہے۔'
              : 'اخیافی بہن بھائی 1/3 حصہ برابر تقسیم کرتے ہیں (مرد و عورت برابر)۔',
          roman:
            totalUterine === 1
              ? 'Akeli akhyafi behan 1/6 leti hai.'
              : 'Akhyafi behan bhai 1/3 barabar baantte hain.',
        },
        reference: 'Quran 4:12',
      });
    }
  }

  // 8. Full Sisters (fixed share ONLY when no full bro & NOT Asabah ma'a ghayriha)
  if (fullSisActive > 0 && fullBroActive === 0 && !fullSistersAsabahWithDaughters) {
    const share = fullSisActive === 1 ? rat(1, 2) : rat(2, 3);
    slots.push({
      id: 'fullSisters',
      key: 'fullSisters',
      label: labelForCount(HEIR_NAMES.fullSister, HEIR_NAMES.fullSisters, fullSisActive),
      count: fullSisActive,
      category: 'fard',
      categoryLabel: CAT_LABELS.fard,
      fixedShare: share,
      finalShare: share,
      explanation: {
        en:
          fullSisActive === 1
            ? 'Single full sister receives 1/2 (Kalalah: no father, grandfather, children, or full brother).'
            : 'Two or more full sisters share 2/3 equally (Kalalah).',
        ur:
          fullSisActive === 1
            ? 'کلالہ کی صورت میں اکیلی سگی بہن کا مقررہ حصہ 1/2 ہے۔'
            : 'کلالہ کی صورت میں دو یا زیادہ سگی بہنیں 2/3 برابر تقسیم کرتی ہیں۔',
        roman:
          fullSisActive === 1
            ? 'Kalalah ki soorat mein akeli sagi behan 1/2 leti hai.'
            : 'Do ya zyada sagi behnein 2/3 barabar leti hain.',
      },
      reference: 'Quran 4:176',
    });
  }

  // 9. Consanguine Sisters (fixed share when no cons bro, no full bro, NOT Asabah ma'a ghayriha)
  if (consSisActive > 0 && consBroActive === 0 && fullBroActive === 0 && !consSistersAsabahWithDaughters) {
    let share = ZERO;
    let exp: TrilingualText;
    if (fullSisActive === 0) {
      share = consSisActive === 1 ? rat(1, 2) : rat(2, 3);
      exp = {
        en:
          consSisActive === 1
            ? 'Single paternal half-sister receives 1/2 in absence of full siblings.'
            : 'Two or more paternal half-sisters share 2/3 equally in absence of full siblings.',
        ur:
          consSisActive === 1
            ? 'سگے بہن بھائیوں کی عدم موجودگی میں اکیلی علاتی بہن کا حصہ 1/2 ہے۔'
            : 'سگے بہن بھائیوں کی عدم موجودگی میں علاتی بہنیں 2/3 برابر تقسیم کرتی ہیں۔',
        roman:
          consSisActive === 1
            ? 'Akeli allati behan 1/2 leti hai.'
            : 'Allati behnein 2/3 barabar leti hain.',
      };
    } else if (fullSisActive === 1) {
      share = rat(1, 6);
      exp = {
        en: 'Receives 1/6 to complete the 2/3 sister share alongside one full sister.',
        ur: 'ایک سگی بہن کے ساتھ 2/3 پورا کرنے کے لیے علاتی بہن کو 1/6 حصہ ملتا ہے۔',
        roman: 'Aik sagi behan ke saath 2/3 poora karne ke liye allati behan ko 1/6 milta hai.',
      };
    } else {
      exp = { en: '', ur: '', roman: '' };
    }
    if (share.num > 0n) {
      slots.push({
        id: 'consanguineSisters',
        key: 'consanguineSisters',
        label: labelForCount(HEIR_NAMES.consanguineSister, HEIR_NAMES.consanguineSisters, consSisActive),
        count: consSisActive,
        category: 'fard',
        categoryLabel: CAT_LABELS.fard,
        fixedShare: share,
        finalShare: share,
        explanation: exp,
        reference: 'Quran 4:176 · Fiqh al-Mawarith',
      });
    }
  }

  // =========================================================================
  // Compute Base Asl al-Mas'alah & Sum of Fixed Shares (before residue/Awl/Radd)
  // =========================================================================
  let baseAsl = 1n;
  for (const s of slots) {
    if (s.fixedShare.num > 0n) {
      baseAsl = lcmBigInt(baseAsl, s.fixedShare.den);
    }
  }

  let fixedSum = ZERO;
  if (!isUmariyyatain) {
    for (const s of slots) {
      fixedSum = ratAdd(fixedSum, s.fixedShare);
      s.finalShare = s.fixedShare;
    }
  } else {
    fixedSum = ONE;
  }

  // =========================================================================
  // Determine Asabah (Residuary) allocation
  // =========================================================================
  let hasAsabahAssigned = isUmariyyatain;
  const residue = isUmariyyatain ? ZERO : ratCmp(fixedSum, ONE) < 0 ? ratSub(ONE, fixedSum) : ZERO;

  if (!isUmariyyatain) {
    if (sons > 0) {
      // Sons + Daughters (2:1) — includes MFLO representation branches
      const totalUnits = BigInt(sons * 2 + daughters);
      hasAsabahAssigned = true;

      if (realSons > 0) {
        const share = ratMul(residue, rat(BigInt(realSons * 2), totalUnits));
        slots.push({
          id: 'sons',
          key: 'sons',
          label: labelForCount(HEIR_NAMES.son, HEIR_NAMES.sons, realSons),
          count: realSons,
          category: 'asabah',
          categoryLabel: CAT_LABELS.asabah,
          fixedShare: ZERO,
          finalShare: share,
          explanation: {
            en:
              daughters > 0
                ? 'Sons and daughters share the residue in a 2:1 ratio (male receives twice the female share).'
                : 'Sons share the entire remaining residue equally as primary residuaries (Asabah).',
            ur:
              daughters > 0
                ? 'بیٹے اور بیٹیاں باقی ترکہ 2:1 کے تناسب سے تقسیم کرتے ہیں (بیٹے کو بیٹی سے دوگنا)۔'
                : 'بیٹے عصبہ کے طور پر باقی تمام ترکہ برابر تقسیم کرتے ہیں۔',
            roman:
              daughters > 0
                ? 'Bete aur betiyan baaqi maal 2:1 mein baantte hain.'
                : 'Bete asabah ke taur par baaqi maal barabar lete hain.',
          },
          reference: 'Quran 4:11',
        });
      }

      if (realDaughters > 0) {
        const share = ratMul(residue, rat(BigInt(realDaughters), totalUnits));
        slots.push({
          id: 'daughters',
          key: 'daughters',
          label: labelForCount(HEIR_NAMES.daughter, HEIR_NAMES.daughters, realDaughters),
          count: realDaughters,
          category: 'asabah',
          categoryLabel: CAT_LABELS.asabah,
          fixedShare: ZERO,
          finalShare: share,
          explanation: {
            en: 'Asabah bi-ghayriha: inherits residue alongside son(s) in a 2:1 male-to-female ratio.',
            ur: 'عصبہ بالغیر: بیٹے کی موجودگی میں بیٹے کے مقابلے میں آدھا حصہ۔',
            roman: 'Asabah bi-ghayriha: bete ke saath 2:1 ratio se hissa.',
          },
          reference: 'Quran 4:11',
        });
      }

      for (const g of mfloSonGroups) {
        const share = ratMul(residue, rat(2n, totalUnits));
        slots.push({
          id: `mflo-s-${g.id}`,
          key: `mflo-s-${g.id}`,
          label: {
            en: g.label?.trim() || 'Predeceased Son (Family Branch)',
            ur: g.label?.trim() || 'متوفی بیٹا (قائم مقام شاخ)',
            roman: g.label?.trim() || 'Faut Shuda Beta (Family Branch)',
          },
          count: 1,
          category: 'asabah',
          categoryLabel: CAT_LABELS.mflo1961,
          fixedShare: ZERO,
          finalShare: share,
          explanation: {
            en: 'MFLO 1961 Sec. 4: represents predeceased son’s share for his surviving children.',
            ur: 'پاکستان آرڈیننس 1961 دفعہ 4: متوفی بیٹے کی اولاد کو ان کے والد کا حصہ۔',
            roman: 'MFLO 1961 Sec. 4: faut shuda bete ka hissa uske bachon ko.',
          },
          reference: 'MFLO 1961 Sec. 4',
          predeceasedGroup: g,
        });
      }

      for (const g of mfloDaughterGroups) {
        const share = ratMul(residue, rat(1n, totalUnits));
        slots.push({
          id: `mflo-d-${g.id}`,
          key: `mflo-d-${g.id}`,
          label: {
            en: g.label?.trim() || 'Predeceased Daughter (Family Branch)',
            ur: g.label?.trim() || 'متوفی بیٹی (قائم مقام شاخ)',
            roman: g.label?.trim() || 'Faut Shuda Beti (Family Branch)',
          },
          count: 1,
          category: 'asabah',
          categoryLabel: CAT_LABELS.mflo1961,
          fixedShare: ZERO,
          finalShare: share,
          explanation: {
            en: 'MFLO 1961 Sec. 4: represents predeceased daughter’s share for her surviving children.',
            ur: 'پاکستان آرڈیننس 1961 دفعہ 4: متوفی بیٹی کی اولاد کو ان کی والدہ کا حصہ۔',
            roman: 'MFLO 1961 Sec. 4: faut shuda beti ka hissa uske bachon ko.',
          },
          reference: 'MFLO 1961 Sec. 4',
          predeceasedGroup: g,
        });
      }
    } else if (sonsSonsActive > 0) {
      const totalUnits = BigInt(sonsSonsActive * 2 + sonsDaughtersActive);
      hasAsabahAssigned = true;
      slots.push({
        id: 'sonsSons',
        key: 'sonsSons',
        label: labelForCount(HEIR_NAMES.sonsSon, HEIR_NAMES.sonsSons, sonsSonsActive),
        count: sonsSonsActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: ratMul(residue, rat(BigInt(sonsSonsActive * 2), totalUnits)),
        explanation: {
          en:
            sonsDaughtersActive > 0
              ? "Grandchildren share the residue in a 2:1 ratio (son's son gets twice son's daughter)."
              : "Son's sons inherit the entire residue equally as residuaries (Asabah).",
          ur:
            sonsDaughtersActive > 0
              ? 'پوتے اور پوتیاں باقی ترکہ 2:1 کے تناسب سے تقسیم کرتے ہیں۔'
              : 'پوتے عصبہ کے طور پر باقی ترکہ برابر تقسیم کرتے ہیں۔',
          roman:
            sonsDaughtersActive > 0
              ? 'Pote aur potiyan baaqi maal 2:1 mein baantte hain.'
              : 'Pote baaqi maal barabar lete hain.',
        },
        reference: 'Quran 4:11 · Fiqh al-Mawarith',
      });
      if (sonsDaughtersActive > 0) {
        slots.push({
          id: 'sonsDaughters',
          key: 'sonsDaughters',
          label: labelForCount(HEIR_NAMES.sonsDaughter, HEIR_NAMES.sonsDaughters, sonsDaughtersActive),
          count: sonsDaughtersActive,
          category: 'asabah',
          categoryLabel: CAT_LABELS.asabah,
          fixedShare: ZERO,
          finalShare: ratMul(residue, rat(BigInt(sonsDaughtersActive), totalUnits)),
          explanation: {
            en: "Al-Qareeb al-Mubarak: elevated to residuary (2:1) by the presence of son's son(s).",
            ur: 'قریب مبارک: پوتے کی موجودگی میں پوتی عصبہ بالغیر بن کر 2:1 کے تناسب سے وارث ہوتی ہے۔',
            roman: 'Pote ki maujoodgi mein poti 2:1 ratio se waris hoti hai.',
          },
          reference: 'Quran 4:11 · Fiqh al-Mawarith',
        });
      }
    } else if (hasFather) {
      const fSlot = slots.find((s) => s.id === 'father');
      if (fSlot && !hasRealMaleDescendant) {
        fSlot.finalShare = ratAdd(fSlot.finalShare, residue);
        hasAsabahAssigned = true;
      }
    } else if (patGFActive) {
      const gSlot = slots.find((s) => s.id === 'paternalGrandfather');
      if (gSlot && !hasRealMaleDescendant) {
        gSlot.finalShare = ratAdd(gSlot.finalShare, residue);
        hasAsabahAssigned = true;
      }
    } else if (fullBroActive > 0) {
      const totalUnits = BigInt(fullBroActive * 2 + fullSisActive);
      hasAsabahAssigned = true;
      slots.push({
        id: 'fullBrothers',
        key: 'fullBrothers',
        label: labelForCount(HEIR_NAMES.fullBrother, HEIR_NAMES.fullBrothers, fullBroActive),
        count: fullBroActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: ratMul(residue, rat(BigInt(fullBroActive * 2), totalUnits)),
        explanation: {
          en:
            fullSisActive > 0
              ? 'Full brothers and full sisters share the residue in a 2:1 ratio.'
              : 'Full brothers inherit the remaining residue equally as Asabah.',
          ur:
            fullSisActive > 0
              ? 'سگے بھائی اور بہنیں باقی ترکہ 2:1 کے تناسب سے تقسیم کرتے ہیں۔'
              : 'سگے بھائی عصبہ کے طور پر باقی ترکہ برابر لیتے ہیں۔',
          roman:
            fullSisActive > 0
              ? 'Sage bhai aur behnein baaqi 2:1 mein baantte hain.'
              : 'Sage bhai baaqi barabar lete hain.',
        },
        reference: 'Quran 4:176',
      });
      if (fullSisActive > 0) {
        slots.push({
          id: 'fullSisters',
          key: 'fullSisters',
          label: labelForCount(HEIR_NAMES.fullSister, HEIR_NAMES.fullSisters, fullSisActive),
          count: fullSisActive,
          category: 'asabah',
          categoryLabel: CAT_LABELS.asabah,
          fixedShare: ZERO,
          finalShare: ratMul(residue, rat(BigInt(fullSisActive), totalUnits)),
          explanation: {
            en: 'Asabah bi-ghayriha: shares residue with full brother(s) in a 2:1 male-to-female ratio.',
            ur: 'عصبہ بالغیر: سگے بھائی کی موجودگی میں 2:1 کے تناسب سے حصہ۔',
            roman: 'Sage bhai ke saath 2:1 ratio se hissa.',
          },
          reference: 'Quran 4:176',
        });
      }
    } else if (fullSistersAsabahWithDaughters) {
      hasAsabahAssigned = true;
      slots.push({
        id: 'fullSisters',
        key: 'fullSisters',
        label: labelForCount(HEIR_NAMES.fullSister, HEIR_NAMES.fullSisters, fullSisActive),
        count: fullSisActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: residue,
        explanation: {
          en: 'Asabah ma‘a ghayriha: takes the remainder alongside surviving daughter(s)/granddaughter(s) (Sahih Bukhari 6736).',
          ur: 'عصبہ مع الغیر: بیٹیوں/پوتیوں کے ساتھ سگی بہنیں باقی مال کی وارث ہوتی ہیں (صحیح بخاری 6736)۔',
          roman: 'Asabah ma‘a ghayriha: betiyon ke saath sagi behnein baaqi maal leti hain (Bukhari 6736).',
        },
        reference: 'Sahih Bukhari 6736',
      });
    } else if (consBroActive > 0) {
      const totalUnits = BigInt(consBroActive * 2 + consSisActive);
      hasAsabahAssigned = true;
      slots.push({
        id: 'consanguineBrothers',
        key: 'consanguineBrothers',
        label: labelForCount(HEIR_NAMES.consanguineBrother, HEIR_NAMES.consanguineBrothers, consBroActive),
        count: consBroActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: ratMul(residue, rat(BigInt(consBroActive * 2), totalUnits)),
        explanation: {
          en:
            consSisActive > 0
              ? 'Paternal half-brothers and half-sisters share the residue in a 2:1 ratio.'
              : 'Paternal half-brothers inherit the remaining residue equally.',
          ur:
            consSisActive > 0
              ? 'علاتی بھائی اور بہنیں باقی ترکہ 2:1 کے تناسب سے تقسیم کرتے ہیں۔'
              : 'علاتی بھائی باقی ترکہ برابر لیتے ہیں۔',
          roman:
            consSisActive > 0
              ? 'Allati bhai aur behnein baaqi 2:1 mein baantte hain.'
              : 'Allati bhai baaqi barabar lete hain.',
        },
        reference: 'Quran 4:176',
      });
      if (consSisActive > 0) {
        slots.push({
          id: 'consanguineSisters',
          key: 'consanguineSisters',
          label: labelForCount(HEIR_NAMES.consanguineSister, HEIR_NAMES.consanguineSisters, consSisActive),
          count: consSisActive,
          category: 'asabah',
          categoryLabel: CAT_LABELS.asabah,
          fixedShare: ZERO,
          finalShare: ratMul(residue, rat(BigInt(consSisActive), totalUnits)),
          explanation: {
            en: 'Asabah bi-ghayriha: shares residue with paternal half-brother(s) in a 2:1 ratio.',
            ur: 'عصبہ بالغیر: علاتی بھائی کے ساتھ 2:1 کے تناسب سے حصہ۔',
            roman: 'Allati bhai ke saath 2:1 ratio se hissa.',
          },
          reference: 'Quran 4:176',
        });
      }
    } else if (consSistersAsabahWithDaughters) {
      hasAsabahAssigned = true;
      slots.push({
        id: 'consanguineSisters',
        key: 'consanguineSisters',
        label: labelForCount(HEIR_NAMES.consanguineSister, HEIR_NAMES.consanguineSisters, consSisActive),
        count: consSisActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: residue,
        explanation: {
          en: 'Asabah ma‘a ghayriha: paternal half-sister(s) take the remainder alongside daughter(s)/granddaughter(s).',
          ur: 'عصبہ مع الغیر: بیٹیوں/پوتیوں کے ساتھ علاتی بہنیں باقی مال کی وارث ہوتی ہیں۔',
          roman: 'Betiyon ke saath allati behnein baaqi maal leti hain.',
        },
        reference: 'Fiqh al-Mawarith',
      });
    } else if (broSonsActive > 0) {
      hasAsabahAssigned = true;
      slots.push({
        id: 'fullBrothersSons',
        key: 'fullBrothersSons',
        label: labelForCount(HEIR_NAMES.fullBrothersSon, { en: "Full Brother's Sons", ur: 'بھتیجے', roman: 'Bhatije' }, broSonsActive),
        count: broSonsActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: residue,
        explanation: {
          en: 'Nearest male agnate (Asabah): inherits remaining residue equally.',
          ur: 'قریب ترین عصبہ: باقی ترکہ بھتیجوں میں برابر تقسیم ہوتا ہے۔',
          roman: 'Qareeb tareen asabah: baaqi maal bhatijon mein barabar.',
        },
        reference: 'Sahih Bukhari 6732',
      });
    } else if (unclesActive > 0) {
      hasAsabahAssigned = true;
      slots.push({
        id: 'fullPaternalUncles',
        key: 'fullPaternalUncles',
        label: labelForCount(HEIR_NAMES.fullPaternalUncle, { en: 'Full Paternal Uncles', ur: 'چچا', roman: 'Chacha' }, unclesActive),
        count: unclesActive,
        category: 'asabah',
        categoryLabel: CAT_LABELS.asabah,
        fixedShare: ZERO,
        finalShare: residue,
        explanation: {
          en: 'Nearest male agnate (Asabah): inherits remaining residue equally.',
          ur: 'قریب ترین عصبہ: باقی ترکہ سگے چچا میں برابر تقسیم ہوتا ہے۔',
          roman: 'Qareeb tareen asabah: baaqi maal chacha mein barabar.',
        },
        reference: 'Sahih Bukhari 6732',
      });
    }
  }

  // =========================================================================
  // Check Empty Heirs
  // =========================================================================
  if (slots.length === 0) {
    expertReviewFlags.push({
      code: 'no_heirs',
      severity: 'info',
      title: { en: 'No eligible primary heirs entered', ur: 'کوئی شرعی وارث منتخب نہیں', roman: 'Koi sharai waris nahi chuna gaya' },
      detail: {
        en: 'Please select at least one surviving relative. If no primary heir exists, distant kindred (Dhawil Arham) or the public treasury (Bayt al-Mal) inherit.',
        ur: 'براہِ کرم کم از کم ایک زندہ وارث منتخب کریں۔ اگر کوئی قریبی وارث نہ ہو تو ذوی الارحام یا بیت المال وارث ہوتا ہے۔',
        roman: 'Kam az kam aik zinda waris chunein. Warna Dhawil Arham ya Bayt al-Mal waris hota hai.',
      },
    });

    return {
      estateSummary,
      caseTags: [{ code: 'standard', label: { en: 'No Heirs', ur: 'وارث موجود نہیں', roman: 'Waris nahi' } }],
      baseAslAlMasalah: '1',
      finalAslAlMasalah: '1',
      totalDistributedFraction: serializeRat(ZERO),
      rows: [],
      blockedHeirs,
      expertReviewFlags,
      quranReferences: [
        { ref: 'Quran 4:11', note: { en: 'Shares of children and parents', ur: 'اولاد اور والدین کے حصے', roman: 'Aulaad aur walidain ke hissay' } },
        { ref: 'Quran 4:12', note: { en: 'Shares of spouses and maternal siblings', ur: 'شوہر، بیوی اور اخیافی بہن بھائیوں کے حصے', roman: 'Shohar, biwi aur akhyafi behan bhaiyon ke hissay' } },
      ],
      calculatedAt: Date.now(),
    };
  }

  // =========================================================================
  // Apply Awl (Proportional Reduction) or Radd (Proportional Return)
  // =========================================================================
  if (!isUmariyyatain && ratCmp(fixedSum, ONE) > 0) {
    caseTags.push({
      code: 'awl',
      label: {
        en: 'Awl Applied (Proportional Reduction)',
        ur: 'عول لاگو (تناسبی کمی)',
        roman: 'Awl Laagu (Tanasubi Kami)',
      },
    });
    for (const s of slots) {
      if (s.fixedShare.num > 0n) {
        s.finalShare = ratDiv(s.fixedShare, fixedSum);
      } else {
        s.finalShare = ZERO;
      }
    }
  } else if (!isUmariyyatain && !hasAsabahAssigned && ratCmp(fixedSum, ONE) < 0) {
    const nonSpouseFixed = slots.filter((s) => !s.isSpouse && s.fixedShare.num > 0n);
    const spouseSlots = slots.filter((s) => s.isSpouse);
    const spouseSum = spouseSlots.reduce((acc, s) => ratAdd(acc, s.fixedShare), ZERO);
    const remainderForRadd = ratSub(ONE, spouseSum);

    if (nonSpouseFixed.length > 0) {
      caseTags.push({
        code: 'radd',
        label: {
          en: 'Radd Applied (Surplus Returned)',
          ur: 'رد لاگو (باقی مال واپس تقسیم)',
          roman: 'Radd Laagu (Baaqi Maal Wapas)',
        },
      });
      const nonSpouseSum = nonSpouseFixed.reduce((acc, s) => ratAdd(acc, s.fixedShare), ZERO);
      for (const s of nonSpouseFixed) {
        s.finalShare = ratMul(remainderForRadd, ratDiv(s.fixedShare, nonSpouseSum));
        s.category = 'radd';
        s.categoryLabel = CAT_LABELS.radd;
      }
    } else {
      // Only spouse survives — scholarly difference on Radd to spouse
      caseTags.push({
        code: 'bayt_al_mal',
        label: {
          en: 'Sole Spouse (Remaining to Dhawil Arham / Bayt al-Mal)',
          ur: 'صرف شوہر/بیوی (باقی ذوی الارحام / بیت المال)',
          roman: 'Sirf Shohar/Biwi (Baaqi Dhawil Arham / Bayt al-Mal)',
        },
      });
      expertReviewFlags.push({
        code: 'sole_spouse_radd',
        severity: 'warning',
        title: {
          en: 'Sole Surviving Spouse — Consult a Mufti',
          ur: 'صرف شوہر یا بیوی باقی — مفتی سے رجوع کریں',
          roman: 'Sirf Shohar ya Biwi Baaqi — Mufti se Ruju Karein',
        },
        detail: {
          en: 'Under classical jurisprudence, spouses do not receive Radd when other fixed-share heirs exist. When a spouse is the sole heir with no blood relatives, distant kindred (Dhawil Arham) inherit the remainder; if none exist, later Hanafi and majority opinions allow returning the remainder to the spouse (or public treasury).',
          ur: 'دوسرے ورثاء کی موجودگی میں شوہر یا بیوی کو رد نہیں ملتا۔ تاہم جب کوئی قریبی یا دور کا رشتہ دار (ذوی الارحام) نہ ہو تو باقی حصہ بیت المال یا متاخرین فقہاء کے قول کے مطابق زوج کو دیا جاتا ہے۔',
          roman: 'Doosray warison ke saath spouse ko Radd nahi milta. Jab koi rishtedar na ho to baaqi hissa Dhawil Arham ya Bayt al-Mal ko jata hai.',
        },
      });
      slots.push({
        id: 'bayt_al_mal',
        key: 'bayt_al_mal',
        label: {
          en: 'Distant Kindred (Dhawil Arham) / Bayt al-Mal',
          ur: 'ذوی الارحام / بیت المال',
          roman: 'Dhawil Arham / Bayt al-Mal',
        },
        count: 1,
        category: 'bayt_al_mal',
        categoryLabel: CAT_LABELS.bayt_al_mal,
        fixedShare: ZERO,
        finalShare: remainderForRadd,
        explanation: {
          en: 'Remaining share after sole spouse’s fixed portion goes to distant relatives (if any) or public treasury.',
          ur: 'شوہر یا بیوی کے مقررہ حصے کے بعد باقی مال ذوی الارحام یا بیت المال کا ہے۔',
          roman: 'Spouse ke muqarrar hissay ke baad baaqi maal Dhawil Arham ya Bayt al-Mal ka hai.',
        },
        reference: 'Fiqh al-Mawarith (Radd)',
      });
    }
  }

  if (caseTags.length === 0) {
    caseTags.push({
      code: 'standard',
      label: {
        en: 'Standard Quranic Distribution',
        ur: 'معیاری قرآنی تقسیم',
        roman: 'Standard Qurani Taqseem',
      },
    });
  }

  // =========================================================================
  // Expand MFLO 1961 Sec. 4 Predeceased Branches into Grandchildren Sub-Rows
  // =========================================================================
  interface ExpandedSlot {
    id: string;
    key: string;
    label: TrilingualText;
    count: number;
    category: HeirShareRow['category'];
    categoryLabel: TrilingualText;
    finalShare: Rational;
    explanation: TrilingualText;
    reference: string;
    isSubHeir?: boolean;
    parentGroupLabel?: TrilingualText;
  }

  const expanded: ExpandedSlot[] = [];
  for (const s of slots) {
    if (s.finalShare.num === 0n) continue;
    if (s.predeceasedGroup) {
      const g = s.predeceasedGroup;
      const gSons = clampInt(g.survivingSons);
      const gDaughters = clampInt(g.survivingDaughters);
      const gUnits = BigInt(gSons * 2 + gDaughters);
      const parentTitle = s.label;

      if (gSons > 0) {
        expanded.push({
          id: `${s.id}-sons`,
          key: `${s.id}-sons`,
          label: {
            en: `${gSons > 1 ? `Grandsons (×${gSons})` : 'Grandson'} via ${parentTitle.en}`,
            ur: `${parentTitle.ur} کے ${gSons > 1 ? `بیٹے (×${gSons})` : 'بیٹا'}`,
            roman: `${parentTitle.roman} ke ${gSons > 1 ? `bete (×${gSons})` : 'beta'}`,
          },
          count: gSons,
          category: 'mflo1961',
          categoryLabel: CAT_LABELS.mflo1961,
          finalShare: ratMul(s.finalShare, rat(BigInt(gSons * 2), gUnits)),
          explanation: {
            en: `Per-stirpes share from branch ${formatRat(s.finalShare)} divided 2:1 among branch's children.`,
            ur: `شاخ کے ${formatRat(s.finalShare)} حصے سے 2:1 کے تناسب سے تقسیم۔`,
            roman: `Branch ke ${formatRat(s.finalShare)} hissay se 2:1 ratio mein.`,
          },
          reference: 'MFLO 1961 Sec. 4',
          isSubHeir: true,
          parentGroupLabel: parentTitle,
        });
      }
      if (gDaughters > 0) {
        expanded.push({
          id: `${s.id}-daughters`,
          key: `${s.id}-daughters`,
          label: {
            en: `${gDaughters > 1 ? `Granddaughters (×${gDaughters})` : 'Granddaughter'} via ${parentTitle.en}`,
            ur: `${parentTitle.ur} کی ${gDaughters > 1 ? `بیٹیاں (×${gDaughters})` : 'بیٹی'}`,
            roman: `${parentTitle.roman} ki ${gDaughters > 1 ? `betiyan (×${gDaughters})` : 'beti'}`,
          },
          count: gDaughters,
          category: 'mflo1961',
          categoryLabel: CAT_LABELS.mflo1961,
          finalShare: ratMul(s.finalShare, rat(BigInt(gDaughters), gUnits)),
          explanation: {
            en: `Per-stirpes share from branch ${formatRat(s.finalShare)} divided 2:1 among branch's children.`,
            ur: `شاخ کے ${formatRat(s.finalShare)} حصے سے 2:1 کے تناسب سے تقسیم۔`,
            roman: `Branch ke ${formatRat(s.finalShare)} hissay se 2:1 ratio mein.`,
          },
          reference: 'MFLO 1961 Sec. 4',
          isSubHeir: true,
          parentGroupLabel: parentTitle,
        });
      }
    } else {
      expanded.push({
        id: s.id,
        key: s.key,
        label: s.label,
        count: s.count,
        category: s.category,
        categoryLabel: s.categoryLabel,
        finalShare: s.finalShare,
        explanation: s.explanation,
        reference: s.reference,
      });
    }
  }

  // Final Asl al-Mas'alah (LCM of all final reduced denominators)
  let finalAsl = 1n;
  let totalDist = ZERO;
  for (const s of expanded) {
    finalAsl = lcmBigInt(finalAsl, s.finalShare.den);
    totalDist = ratAdd(totalDist, s.finalShare);
  }

  const rows: HeirShareRow[] = expanded.map((s) => {
    const sharePct = ratToNumber(s.finalShare) * 100;
    const perPerson = ratDiv(s.finalShare, rat(s.count, 1));
    const perPersonPct = ratToNumber(perPerson) * 100;
    const amount = netEstate * ratToNumber(s.finalShare);
    const perPersonAmount = s.count > 0 ? amount / s.count : amount;
    const units = ((s.finalShare.num * finalAsl) / s.finalShare.den).toString();

    return {
      id: s.id,
      key: s.key,
      label: s.label,
      count: s.count,
      category: s.category,
      categoryLabel: s.categoryLabel,
      share: serializeRat(s.finalShare),
      fractionStr: formatRat(s.finalShare),
      perPersonFractionStr: formatRat(perPerson),
      percentage: sharePct,
      perPersonPercentage: perPersonPct,
      amount,
      perPersonAmount,
      unitsInAsl: units,
      explanation: s.explanation,
      reference: s.reference,
      isSubHeir: s.isSubHeir,
      parentGroupLabel: s.parentGroupLabel,
    };
  });

  // Collect relevant Quran/Hadith references
  const quranReferences: InheritanceResult['quranReferences'] = [
    {
      ref: 'Quran 4:11',
      note: {
        en: 'Establishes the shares of sons, daughters (2:1), mother (1/3 or 1/6), and father (1/6 / residue).',
        ur: 'اولاد (2:1)، والدہ (1/3 یا 1/6) اور والد (1/6 یا باقی) کے قرآنی حصے۔',
        roman: 'Aulaad (2:1), walida aur walid ke Qurani hissay.',
      },
    },
    {
      ref: 'Quran 4:12',
      note: {
        en: 'Establishes the shares of husband (1/2 or 1/4), wife (1/4 or 1/8), and maternal siblings (1/6 or 1/3 equal).',
        ur: 'شوہر، بیوی اور اخیافی بہن بھائیوں (1/6 یا 1/3 برابر) کے حصے۔',
        roman: 'Shohar, biwi aur akhyafi behan bhaiyon ke hissay.',
      },
    },
  ];

  if (rawFullBro + rawFullSis + rawConsBro + rawConsSis > 0) {
    quranReferences.push({
      ref: 'Quran 4:176',
      note: {
        en: 'Establishes the shares of full and paternal siblings (Kalalah ruling).',
        ur: 'سگے اور علاتی بہن بھائیوں (کلالہ) کی وراثت کا حکم۔',
        roman: 'Sage aur allati behan bhaiyon (Kalalah) ki wirasat ka hukm.',
      },
    });
  }

  quranReferences.push({
    ref: 'Sahih Bukhari 6732',
    note: {
      en: '“Give the fixed shares (Faraid) to those entitled to them; whatever remains goes to the nearest male relative (Asabah).”',
      ur: '’’مقررہ حصے حق داروں کو دے دو، پھر جو بچ جائے وہ سب سے قریبی مرد رشتہ دار (عصبہ) کا ہے۔‘‘',
      roman: '“Muqarrar hissay haqdaroon ko de do; jo bache woh sab se qareebi mard rishtedar (asabah) ka hai.”',
    },
  });

  if (estateSummary.wasiyyatRequested > 0) {
    quranReferences.push({
      ref: 'Sahih Bukhari 2742',
      note: {
        en: 'Sa‘d ibn Abi Waqqas hadith limiting a bequest (Wasiyyat) to one-third (1/3) of the estate.',
        ur: 'سعد بن ابی وقاصؓ کی حدیث: وصیت زیادہ سے زیادہ ایک تہائی (1/3) مال میں جائز ہے۔',
        roman: 'Wasiyyat zyada se zyada 1/3 maal mein jaiz hai.',
      },
    });
  }

  return {
    estateSummary,
    caseTags,
    baseAslAlMasalah: baseAsl.toString(),
    finalAslAlMasalah: finalAsl.toString(),
    totalDistributedFraction: serializeRat(totalDist),
    rows,
    blockedHeirs,
    expertReviewFlags,
    quranReferences,
    calculatedAt: Date.now(),
  };
}
