import assert from 'node:assert/strict';
import {
  calculateZakatBreakdown,
  computeLivestockObligation,
  createInitialZakatState,
  formatZakatAmount,
  GOLD_NISAB_GRAMS,
  normalizeStoredZakatState,
  SILVER_NISAB_GRAMS,
  TOLA_TO_GRAMS,
  ZAKAT_RATE,
  type ZakatFormState,
} from '../src/lib/zakatEngine';

const BASE_GOLD_PER_GRAM = 25000; // PKR
const BASE_SILVER_PER_GRAM = 300; // PKR

function baseState(patch: Partial<ZakatFormState> = {}): ZakatFormState {
  return {
    ...createInitialZakatState(),
    goldRatePerGram: BASE_GOLD_PER_GRAM,
    silverRatePerGram: BASE_SILVER_PER_GRAM,
    ...patch,
  };
}

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS [${passed}]: ${name}`);
}

// 1. All-zero & empty input handling
test('All zero assets yield below-nisab and 0 payable', () => {
  const res = calculateZakatBreakdown(baseState());
  assert.equal(res.outcome, 'below-nisab');
  assert.equal(res.netZakatableWealth, 0);
  assert.equal(res.zakatPayable, 0);
});

// 2. Negative and NaN / malformed input sanitization
test('Negative and NaN inputs are clamped safely to zero', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasCash: 'yes',
      cashAtHome: -50000,
      cashInBank: Number.NaN,
      otherSavings: 300000,
      hasDebts: 'yes',
      debtShortTermPersonal: -10000,
    })
  );
  assert.equal(res.totalAssets, 300000);
  assert.equal(res.eligibleDeductions, 0);
  assert.equal(res.netZakatableWealth, 300000);
});

// 3. Missing market rates does not fake Nisab or Zakat
test('Missing rates returns rates-missing outcome and 0 Zakat', () => {
  const res = calculateZakatBreakdown(
    baseState({
      goldRatePerGram: 0,
      silverRatePerGram: 0,
      hasCash: 'yes',
      cashInBank: 1000000,
    })
  );
  assert.equal(res.outcome, 'rates-missing');
  assert.equal(res.zakatPayable, 0);
});

// 4. Exact Nisab boundary (Silver 612.36g) & 1 Rupee below boundary
test('Exact Silver Nisab triggers due Zakat while 1 PKR below triggers below-nisab', () => {
  const exactSilverThreshold = SILVER_NISAB_GRAMS * BASE_SILVER_PER_GRAM;
  const atNisab = calculateZakatBreakdown(
    baseState({
      nisabBasis: 'silver',
      hasCash: 'yes',
      cashInBank: exactSilverThreshold,
    })
  );
  assert.equal(atNisab.reachesNisab, true);
  assert.equal(atNisab.outcome, 'due');
  assert.ok(Math.abs(atNisab.zakatPayable - exactSilverThreshold * ZAKAT_RATE) < 0.01);

  const justBelow = calculateZakatBreakdown(
    baseState({
      nisabBasis: 'silver',
      hasCash: 'yes',
      cashInBank: exactSilverThreshold - 1,
    })
  );
  assert.equal(justBelow.reachesNisab, false);
  assert.equal(justBelow.outcome, 'below-nisab');
  assert.equal(justBelow.zakatPayable, 0);
});

// 5. Silver vs Gold Nisab divergence (wealth between Silver and Gold Nisab)
test('Wealth between Silver Nisab and Gold Nisab differs cleanly by chosen Nisab standard', () => {
  const midWealth = 500000; // Between ~183,708 (Silver) and ~2,187,000 (Gold)
  const silverChoice = calculateZakatBreakdown(
    baseState({ nisabBasis: 'silver', hasCash: 'yes', cashInBank: midWealth })
  );
  const goldChoice = calculateZakatBreakdown(
    baseState({ nisabBasis: 'gold', hasCash: 'yes', cashInBank: midWealth })
  );
  assert.equal(silverChoice.outcome, 'due');
  assert.equal(silverChoice.zakatPayable, 12500);
  assert.equal(goldChoice.outcome, 'below-nisab');
  assert.equal(goldChoice.zakatPayable, 0);
});

// 6. Multiple gold items with mixed Tola/Gram units & mixed purities (24K + 22K + 18K)
test('Multiple gold items accurately compute pure 24K equivalent across karats', () => {
  const res = calculateZakatBreakdown(
    baseState({
      nisabBasis: 'gold',
      hasGold: 'yes',
      goldPersonalJewelleryRuling: 'include-hanafi',
      goldItems: [
        {
          id: 'g1',
          label: '24K Biscuit',
          category: 'investment-hoarded',
          inputMode: 'weight',
          weight: 5,
          unit: 'tola',
          purity: '24K',
          customPurityPercent: null,
          directValue: 0,
        },
        {
          id: 'g2',
          label: '22K Bangles',
          category: 'jewellery-personal',
          inputMode: 'weight',
          weight: 24,
          unit: 'grams',
          purity: '22K',
          customPurityPercent: null,
          directValue: 0,
        },
        {
          id: 'g3',
          label: '18K Ring',
          category: 'jewellery-personal',
          inputMode: 'weight',
          weight: 16,
          unit: 'grams',
          purity: '18K',
          customPurityPercent: null,
          directValue: 0,
        },
      ],
    })
  );
  const expectedPure = 5 * TOLA_TO_GRAMS + 22 + 12; // 58.32 + 34 = 92.32g >= 87.48g
  assert.ok(Math.abs(res.goldZakatablePureGrams - expectedPure) < 0.001);
  assert.ok(res.goldZakatablePureGrams > GOLD_NISAB_GRAMS);
  assert.equal(res.outcome, 'due');
});

// 7. Personal-use jewellery ruling toggle (Hanafi include vs Majority exclude)
test('Personal jewellery excluded under Majority excludes bangles while keeping gold bars', () => {
  const res = calculateZakatBreakdown(
    baseState({
      nisabBasis: 'silver',
      hasGold: 'yes',
      goldPersonalJewelleryRuling: 'exclude-majority',
      goldItems: [
        {
          id: 'g1',
          label: 'Worn Bangles',
          category: 'jewellery-personal',
          inputMode: 'weight',
          weight: 5,
          unit: 'tola',
          purity: '22K',
          customPurityPercent: null,
          directValue: 0,
        },
        {
          id: 'g2',
          label: '24K Coin',
          category: 'investment-hoarded',
          inputMode: 'weight',
          weight: 10,
          unit: 'grams',
          purity: '24K',
          customPurityPercent: null,
          directValue: 0,
        },
      ],
    })
  );
  assert.equal(res.goldZakatablePureGrams, 10);
  assert.equal(res.goldZakatableValue, 250000);
  assert.ok(res.goldPersonalExemptValue > 0);
  assert.ok(res.flags.some((f) => f.code === 'jewellery-majority-exempt'));
});

// 8. Unknown gold purity flags instead of silently inventing purity %
test('Unknown gold purity flags advisory warning without guessing value', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasGold: 'yes',
      goldItems: [
        {
          id: 'g1',
          label: 'Antique Piece',
          category: 'investment-hoarded',
          inputMode: 'weight',
          weight: 20,
          unit: 'grams',
          purity: 'other',
          customPurityPercent: null,
          directValue: 0,
        },
      ],
    })
  );
  assert.equal(res.goldZakatableValue, 0);
  assert.ok(res.flags.some((f) => f.code === 'unknown-gold-purity'));
});

// 9. Foreign currency FX conversion & Bank Interest strictly excluded
test('Foreign currency converts via FX rates and conventional bank interest is excluded', () => {
  const res = calculateZakatBreakdown(
    baseState({
      currency: 'PKR',
      hasCash: 'yes',
      cashAtHome: 100000,
      bankInterestExcluded: 45000,
      fxRatesPerUsd: { USD: 1, PKR: 280, SAR: 3.75 },
      foreignCashItems: [
        { id: 'fx1', currency: 'USD', amount: 1000, manualRateToPrimary: null }, // 280,000
        { id: 'fx2', currency: 'SAR', amount: 375, manualRateToPrimary: null }, // 100 USD = 28,000
      ],
    })
  );
  assert.ok(Math.abs(res.foreignCashConvertedTotal - 308000) < 0.01);
  assert.ok(Math.abs(res.totalCashValue - 408000) < 0.01);
  assert.equal(res.bankInterestExcluded, 45000);
  assert.ok(res.flags.some((f) => f.code === 'haram-interest-excluded'));
});

// 10. Business partnership % share & single deduction of business payables
test('Business partnership 50% ownership applies to assets and payables without double-counting', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasBusiness: 'yes',
      businessOwnershipPercent: 50,
      businessGoodsForSale: 1000000,
      businessCash: 200000,
      businessReceivables: 200000, // total gross 1,400,000 -> 50% = 700,000
      businessPayables: 200000, // 50% = 100,000
      hasDebts: 'yes',
      debtShortTermPersonal: 50000,
    })
  );
  assert.equal(res.businessZakatableAssets, 700000);
  assert.equal(res.businessShareOfPayables, 100000);
  assert.equal(res.personalEligibleDeductions, 50000);
  assert.equal(res.eligibleDeductions, 150000);
  assert.equal(res.netZakatableWealth, 550000);
  assert.equal(res.zakatPayable, 13750);
});

// 11. Investments: Trading stocks vs Long-term ratio stocks vs Locked Compulsory Provident Fund
test('Investments differentiate trading stocks, ratio-based shares, and locked provident fund', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasInvestments: 'yes',
      stocksMarketValue: 1000000,
      stocksMethod: 'longterm-ratio',
      stocksZakatableRatioPercent: 25, // 250,000
      mutualFundsValue: 200000,
      mutualFundsType: 'liquid-income-full', // 200,000
      providentFundAmount: 800000,
      providentFundStatus: 'locked-compulsory', // 0 today, flagged
    })
  );
  assert.equal(res.stocksZakatableValue, 250000);
  assert.equal(res.mutualFundsZakatableValue, 200000);
  assert.equal(res.providentZakatableValue, 0);
  assert.equal(res.providentLockedExcluded, 800000);
  assert.equal(res.totalInvestmentsValue, 450000);
  assert.ok(res.flags.some((f) => f.code === 'provident-locked-deferred'));
});

// 12. Receivables: Expected included, Doubtful/Hopeless excluded
test('Expected receivables are included while doubtful and hopeless debts are excluded', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasReceivables: 'yes',
      receivableItems: [
        { id: 'r1', label: 'Good loan', amount: 300000, status: 'expected' },
        { id: 'r2', label: 'Uncertain loan', amount: 500000, status: 'doubtful' },
        { id: 'r3', label: 'Bad debt', amount: 400000, status: 'hopeless' },
      ],
    })
  );
  assert.equal(res.expectedReceivables, 300000);
  assert.equal(res.doubtfulReceivablesExcluded, 500000);
  assert.equal(res.hopelessReceivablesExcluded, 400000);
  assert.equal(res.totalAssets, 300000);
  assert.ok(res.flags.some((f) => f.code === 'doubtful-receivables'));
});

// 13. Property purposes: Personal exempt, Rental only net saved rent, Resale full market value
test('Property applies purpose-specific Zakat rules accurately', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasProperty: 'yes',
      propertyItems: [
        { id: 'p1', label: 'Family Home', purpose: 'personal-use', marketValue: 20000000, netSavedRent: 0 },
        { id: 'p2', label: 'Rental Flat', purpose: 'rental', marketValue: 10000000, netSavedRent: 150000 },
        { id: 'p3', label: 'Trading Plot', purpose: 'resale', marketValue: 2000000, netSavedRent: 0 },
      ],
    })
  );
  assert.equal(res.rentalNetSavedValue, 150000);
  assert.equal(res.resalePropertyValue, 2000000);
  assert.equal(res.totalPropertyZakatableValue, 2150000);
  assert.equal(res.zakatPayable, 2150000 * 0.025);
});

// 14. Special Assets: Agriculture Ushr (10% rain-fed / 5% irrigated) & Grazing Livestock kept separate from 2.5%
test('Agricultural Ushr and grazing livestock calculate separately from 2.5% cash Zakat', () => {
  const res = calculateZakatBreakdown(
    baseState({
      hasCash: 'yes',
      cashInBank: 400000, // 2.5% = 10,000
      hasSpecialAssets: 'yes',
      agriHarvestValue: 500000,
      agriIrrigation: 'rain-fed', // 10% = 50,000 Ushr
      agriMeetsNisab: true,
      livestockType: 'sheep-goats',
      livestockCount: 45, // 1 sheep/goat due
    })
  );
  assert.equal(res.zakatPayable, 10000);
  assert.equal(res.ushrPayable, 50000);
  assert.equal(res.livestockObligation.meetsNisab, true);
  assert.ok(res.livestockObligation.summaryEn.includes('1 sheep/goat'));
  assert.ok(res.flags.some((f) => f.code === 'special-assets-separate'));
});

// 15. Long-term debt options + Cattle/Camels livestock thresholds
test('Long-term debt mode respects due-now vs 12-months and cattle/camels Nisab works', () => {
  const dueNowRes = calculateZakatBreakdown(
    baseState({
      hasCash: 'yes',
      cashInBank: 1000000,
      hasDebts: 'yes',
      debtLongTermMethod: 'due-now-only',
      debtLongTermDueNow: 50000,
      debtLongTerm12Months: 600000,
    })
  );
  assert.equal(dueNowRes.eligibleDeductions, 50000);
  assert.equal(dueNowRes.netZakatableWealth, 950000);

  const twelveMonthRes = calculateZakatBreakdown(
    baseState({
      hasCash: 'yes',
      cashInBank: 1000000,
      hasDebts: 'yes',
      debtLongTermMethod: 'upcoming-12-months',
      debtLongTermDueNow: 50000,
      debtLongTerm12Months: 600000,
    })
  );
  assert.equal(twelveMonthRes.eligibleDeductions, 600000);
  assert.equal(twelveMonthRes.netZakatableWealth, 400000);

  assert.equal(computeLivestockObligation('cattle', 29).meetsNisab, false);
  assert.equal(computeLivestockObligation('cattle', 40).meetsNisab, true);
  assert.equal(computeLivestockObligation('camels', 4).meetsNisab, false);
  assert.equal(computeLivestockObligation('camels', 25).meetsNisab, true);
});

// 16. Legacy v2 migration & PKR formatting check (`Rs. 25,000`)
test('Legacy v2 state migrates cleanly and PKR formats with Rs. and commas', () => {
  const migrated = normalizeStoredZakatState({
    currency: 'PKR',
    goldRatePerGram: 25000,
    silverRatePerGram: 300,
    goldWeight: 2,
    goldUnit: 'tola',
    goldPurity: '22K',
    cashAndBank: 100000,
    shortTermLiabilities: 20000,
  });
  assert.equal(migrated.hasGold, 'yes');
  assert.equal(migrated.hasCash, 'yes');
  assert.equal(migrated.hasDebts, 'yes');
  assert.equal(formatZakatAmount(25000, 'PKR'), 'Rs. 25,000');
});

console.log(`\nALL ${passed} ZAKAT VERIFICATION SCENARIOS PASSED!`);
