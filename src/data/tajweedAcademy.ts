export * from './tajweedAcademyTypes';
export * from './tajweedLetters';
export { TAJWEED_LEVELS, TAJWEED_MODULES_PART1 } from './tajweedAcademyPart1';
export {
  TAJWEED_MODULES_PART2,
  FINAL_TAJWEED_EXAM,
  PRACTICAL_EVALUATION_TARGETS,
  type PracticalEvalTarget,
} from './tajweedAcademyPart2';
export {
  TAJWEED_FOUNDATIONS_MODULES,
  TAJWEED_INTERMEDIATE_BRIDGE_MODULES,
} from './tajweedFoundations';

import { TAJWEED_LEVELS, TAJWEED_MODULES_PART1 } from './tajweedAcademyPart1';
import { TAJWEED_MODULES_PART2 } from './tajweedAcademyPart2';
import type { TajweedLesson, TajweedLevelId, TajweedModule } from './tajweedAcademyTypes';
import {
  TAJWEED_FOUNDATIONS_MODULES,
  TAJWEED_INTERMEDIATE_BRIDGE_MODULES,
} from './tajweedFoundations';

const NOON_SAKINAH_INTRO: TajweedLesson = {
  id: 'm5-l0',
  moduleId: 'mod-5',
  lessonNumber: 0,
  stageId: 'stage-c',
  title: 'Introduction: What Are Noon Sakinah & Tanween?',
  titleUr: 'تعارف: نون ساکن اور تنوین کیا ہیں؟',
  titleAr: 'تمهيد: تعريف النون الساكنة والتنوين والفرق بينهما',
  durationMin: 4,
  objectives: [
    'Recognize Noon Sakinah (نْ / نۡ) vs. Tanween (ـً ـٍ ـٌ) inside and across words.',
    'Preview the 4 rule pathways (Izhar, Idgham, Iqlab, Ikhfa) triggered by whichever letter follows.',
  ],
  objectivesUr: [
    'نون ساکن (نْ) اور تنوین (ـً ـٍ ـٌ) کی شکل اور آواز کی پہچان۔',
    'بعد میں آنے والے حرف کی بنیاد پر ۴ قواعد (اظہار، ادغام، اقلاب، اخفاء) کا خلاصہ سمجھنا۔',
  ],
  objectivesAr: [
    'معرفة النون الساكنة والتنوين والفرق بينهما لفظاً وخطاً.',
    'التعرف الإجمالي على الأحكام الأربعة: الإظهار والإدغام والإقلاب والإخفاء.',
  ],
  explanation:
    'Noon Sakinah is a permanent letter ن carrying Sukoon (نْ / نۡ) that appears inside one word or at the end of a word. Tanween (ـً ـٍ ـٌ) is a double short vowel at the end of a noun that SOUNDS identically like a Noon Sakinah when continuing, even though no ن is written. Whenever either one meets the next Arabic letter, it follows exactly one of 4 rules: (1) Izhar (6 throat letters: clear, no Ghunnah), (2) Idgham (ي ر م ل و ن: merge), (3) Iqlab (ب: flip to soft Meem), or (4) Ikhfa (remaining 15 letters: conceal with 2-count Ghunnah).',
  explanationUr:
    'نون ساکن وہ نون ہے جس پر جزم/سکون ہو (نْ) اور یہ کلمے کے درمیان یا آخر میں آتا ہے۔ تنوین (دو زبر، دو زیر، دو پیش) اسم کے آخر میں آتی ہے اور پڑھنے میں اس کے آخر سے بھی نون ساکن ہی کی آواز نکلتی ہے۔ ان دونوں کے بعد آنے والے ۲۸ حروف کے لحاظ سے ۴ قواعد بنتے ہیں: (۱) اظہار (۶ حروفِ حلقی)، (۲) ادغام (ی ر م ل و ن)، (۳) اقلاب (ب)، اور (۴) اخفاء (باقی ۱۵ حروف)۔',
  mouthTongueGuidance:
    'Look at the letter immediately AFTER the Noon Sakinah or Tanween — that next letter tells you which of the 4 rules applies.',
  mouthTongueGuidanceUr:
    'ہمیشہ نون ساکن یا تنوین کے فوراً بعد والا حرف دیکھیں، وہی حرف بتائے گا کہ کون سا قاعدہ لگے گا۔',
  examples: [
    {
      arabic: 'مِنْ خَوْفٍ · مِن مَّالٍ · مِنۢ بَعْدِ · مِّن سِجِّيلٍ',
      translit: 'Izhar · Idgham · Iqlab · Ikhfa',
      meaning: 'All 4 Noon Sakinah pathways triggered by the letter immediately following مِنْ.',
      meaningUr: 'مِنْ کے بعد آنے والے حروف کے مطابق چاروں قواعد کی مثالیں۔',
      ruleTag: '4-Rule Map',
      ruleTagUr: 'چار قواعد کا نقشہ',
      surahRef: 'Overview',
    },
  ],
  diagramType: 'none',
  commonMistakes: [
    'Forgetting that Tanween (ـً ـٍ ـٌ) obeys the exact same 4 rules as Noon Sakinah.',
  ],
  commonMistakesUr: [
    'یہ بھول جانا کہ تنوین پر بھی بالکل وہی ۴ قواعد لاگو ہوتے ہیں جو نون ساکن پر لگتے ہیں۔',
  ],
  exercise: {
    title: 'Rule Trigger Check',
    titleUr: 'قاعدہ پہچاننے کی بنیادی مشق',
    instruction: 'Identify what decides which Noon Sakinah rule applies.',
    instructionUr: 'نون ساکن اور تنوین کا قاعدہ کس چیز سے طے ہوتا ہے؟',
    items: [
      {
        id: 'm5l0-ex1',
        arabic: 'مِنْ + ؟',
        prompt: 'How do you know whether to apply Izhar, Idgham, Iqlab, or Ikhfa?',
        promptUr: 'کیسے پتا چلتا ہے کہ اظہار ہوگا، ادغام، اقلاب یا اخفاء؟',
        options: [
          'By checking the very next Arabic letter after Noon Sakinah / Tanween',
          'By guessing randomly',
          'Only by the first letter of the Surah',
        ],
        optionsUr: [
          'نون ساکن یا تنوین کے فوراً بعد آنے والے حرف کو دیکھ کر',
          'اندازے سے',
          'سورت کے نام سے',
        ],
        correctIndex: 0,
        explanation: 'All 28 Arabic letters split cleanly into 6 Izhar, 6 Idgham, 1 Iqlab, and 15 Ikhfa letters.',
        explanationUr: '۲۸ عربی حروف چار گروپوں میں تقسیم ہیں: ۶ اظہار، ۶ ادغام، ۱ اقلاب اور ۱۵ اخفاء۔',
      },
    ],
  },
  quiz: [
    {
      id: 'm5l0-q1',
      type: 'mcq',
      prompt: 'Why are Noon Sakinah and Tanween grouped into one chapter?',
      promptUr: 'نون ساکن اور تنوین کو ایک ہی باب میں کیوں پڑھایا جاتا ہے؟',
      options: [
        'Because both produce an identical resting "n" sound in continuous recitation',
        'Because they never appear in the Quran',
        'Because Tanween has no sound',
      ],
      optionsUr: [
        'کیونکہ ملا کر پڑھنے میں دونوں کے آخر سے ایک جیسی نون ساکن کی آواز نکلتی ہے',
        'کیونکہ دونوں قرآن میں نہیں آتے',
        'کیونکہ تنوین کی کوئی آواز نہیں ہوتی',
      ],
      correctIndex: 0,
      explanation: 'Tanween ends acoustically in Noon Sakinah during continuous speech.',
      explanationUr: 'تنوین پڑھنے میں نون ساکن ہی کی طرح ادا ہوتی ہے۔',
    },
  ],
};

const MEEM_SAKINAH_INTRO: TajweedLesson = {
  id: 'm6-l0',
  moduleId: 'mod-6',
  lessonNumber: 0,
  stageId: 'stage-c',
  title: 'Introduction: Meem Sakinah & Its 3 Lip Rules',
  titleUr: 'تعارف: میم ساکن (مْ) اور اس کے تین شفوی قواعد',
  titleAr: 'تمهيد: الميم الساكنة وأحكامها الثلاثة',
  durationMin: 4,
  objectives: [
    'Recognize Meem Sakinah (مْ / مۡ) as a lip consonant with 3 clean rules.',
    'Map the 3 outcomes by the next letter: ب = Ikhfa Shafawi, م = Idgham Shafawi, all other 26 = Izhar Shafawi.',
  ],
  objectivesUr: [
    'میم ساکن (مْ) کی پہچان اور اس کے ہونٹوں سے متعلق ۳ قواعد یاد کرنا۔',
    'ب پر اخفاء، م پر ادغام، اور باقی ۲۶ حروف پر اظہارِ شفوی کا نقشہ سمجھنا۔',
  ],
  objectivesAr: [
    'التعرف على الميم الساكنة ومخرجها الشفوي.',
    'حصر أحكامها الثلاثة: الإخفاء عند الباء، والإدغام عند الميم، والإظهار عند البقية.',
  ],
  explanation:
    'Meem Sakinah is a vowel-less Meem (مْ) articulated by gently closing both lips. Unlike Noon Sakinah (which has 4 rules), Meem Sakinah has only 3 rules depending on the letter right after it: (1) Followed by ب -> Ikhfa Shafawi (2-count soft lip Ghunnah), (2) Followed by م -> Idgham Shafawi (merge into one doubled Meem with 2-count Ghunnah), (3) Followed by any of the remaining 26 letters -> Izhar Shafawi (close lips clearly, ZERO extra Ghunnah, especially careful before و and ف).',
  explanationUr:
    'میم ساکن وہ میم ہے جس پر سکون/جزم ہو (مْ) اور یہ دونوں ہونٹ ملا کر ادا ہوتی ہے۔ اس کے بعد آنے والے حروف کی بنا پر صرف ۳ قواعد ہیں: (۱) اگر ب آئے تو اخفائے شفوی (۲ حرکات غنہ)، (۲) اگر م آئے تو ادغامِ شفوی (۲ حرکات غنہ)، اور (۳) اگر باقی ۲۶ حروف میں سے کوئی آئے تو اظہارِ شفوی (بغیر غنہ کے واضح ادائیگی، خاص طور پر و اور ف سے پہلے)۔',
  mouthTongueGuidance:
    'Notice that م, ب, و, and ف all happen on the lips — that is why all Meem Sakinah rules are called "Shafawi" (labial)!',
  mouthTongueGuidanceUr:
    'چونکہ م، ب، و اور ف سب ہونٹوں (شفہ) سے ادا ہوتے ہیں، اسی لیے ان تینوں قواعد کو شفوی کہا جاتا ہے۔',
  examples: [
    {
      arabic: 'تَرْمِيهِم بِحِجَارَةٍ · لَهُم مَّغْفِرَةٌ · عَلَيْهِمْ وَلَا',
      translit: 'Ikhfa (ب) · Idgham (م) · Izhar (و)',
      meaning: 'All three Meem Sakinah rules shown side by side.',
      meaningUr: 'ب پر اخفاء، م پر ادغام اور و پر اظہارِ شفوی کی مثالیں۔',
      ruleTag: '3 Labial Rules',
      ruleTagUr: '۳ شفوی قواعد',
      surahRef: 'Overview',
    },
  ],
  diagramType: 'makharij',
  diagramFocusRegion: 'Ash-Shafatan',
  commonMistakes: [
    'Holding a 2-count Ghunnah on Meem Sakinah before و or ف.',
  ],
  commonMistakesUr: [
    'واؤ یا فاء سے پہلے میم ساکن پر غلطی سے غنہ کر دینا۔',
  ],
  exercise: {
    title: 'Quick Meem Sakinah Map',
    titleUr: 'میم ساکن کے قواعد کا خلاصہ',
    instruction: 'Match each next letter to the Meem Sakinah rule.',
    instructionUr: 'درج ذیل صورت کے لیے میم ساکن کا درست قاعدہ منتخب کریں:',
    items: [
      {
        id: 'm6l0-ex1',
        arabic: 'مْ + و / ف',
        prompt: 'When Meem Sakinah comes before و or ف, which rule applies?',
        promptUr: 'میم ساکن کے بعد و یا ف آئے تو کیا حکم ہے؟',
        options: [
          'Izhar Shafawi (pronounce Meem crisply with NO extended Ghunnah)',
          'Ikhfa Shafawi',
          'Idgham Shafawi',
        ],
        optionsUr: [
          'اظہارِ شفوی (بغیر غنہ لمبا کیے صاف ادا کریں)',
          'اخفائے شفوی',
          'ادغامِ شفوی',
        ],
        correctIndex: 0,
        explanation: 'Any letter other than ب and م triggers Izhar Shafawi.',
        explanationUr: 'ب اور م کے علاوہ باقی تمام ۲۶ حروف پر اظہارِ شفوی ہوتا ہے۔',
      },
    ],
  },
  quiz: [
    {
      id: 'm6l0-q1',
      type: 'mcq',
      prompt: 'How many total Tajweed rules govern Meem Sakinah (مْ)?',
      promptUr: 'میم ساکن (مْ) کے کل کتنے قواعد ہیں؟',
      options: [
        '3 (Ikhfa Shafawi before ب, Idgham Shafawi before م, Izhar Shafawi before the other 26)',
        '5 rules',
        '1 rule',
      ],
      optionsUr: [
        '۳ قواعد (ب پر اخفاء، م پر ادغام، باقی ۲۶ پر اظہار)',
        '۵ قواعد',
        '۱ قاعدہ',
      ],
      correctIndex: 0,
      explanation: 'Meem Sakinah cleanly divides into 3 labial rules.',
      explanationUr: 'میم ساکن کے کل ۳ شفوی قواعد ہیں۔',
    },
  ],
};

function findPart1(id: string): TajweedModule | undefined {
  return TAJWEED_MODULES_PART1.find((m) => m.id === id);
}
function findPart2(id: string): TajweedModule | undefined {
  return TAJWEED_MODULES_PART2.find((m) => m.id === id);
}

const rawMod1 = findPart1('mod-1');
const rawMod2 = findPart1('mod-2');
const rawMod3 = findPart1('mod-3');
const rawMod4 = findPart1('mod-4');
const rawMod5 = findPart1('mod-5');
const rawMod6 = findPart1('mod-6');
const rawMod7 = findPart1('mod-7');
const rawMod8 = findPart1('mod-8');
const rawMod9 = findPart2('mod-9');
const rawMod10 = findPart2('mod-10');
const rawMod11 = findPart2('mod-11');
const rawMod12 = findPart2('mod-12');
const rawMod13 = findPart2('mod-13');
const rawMod14 = findPart2('mod-14');

/**
 * Curated 3-Level Tajweed Curriculum (Beginner → Intermediate → Advanced):
 * - Beginner: Noorani Qaida true-zero progression (28 Letters Studio -> Forms -> Harakat -> Tanween -> Sukoon -> Shaddah -> Simple Madd/Leen -> Reading -> Gentle Tajweed/Lahn Intro)
 * - Intermediate: Noon Sakinah (Intro + 5 rules), Meem Sakinah (Intro + 3 rules), Ghunnah, Qalqalah, Basic Madd + Laam/Raa + Tafkheem Intro, Practical Combined Rules
 * - Advanced: Detailed Makharij Revision, Detailed Sifaat, Advanced Madd, Detailed Tafkheem/Laam/Raa, Special Hafs Rules, Advanced Waqf & Ibtida, Longer Passages, Comprehensive Revision
 */
export const ALL_TAJWEED_MODULES: TajweedModule[] = [
  // BEGINNER (Modules 1–9)
  ...TAJWEED_FOUNDATIONS_MODULES,
  ...(rawMod1
    ? [
        {
          ...rawMod1,
          moduleNumber: 9,
          levelId: 'beginner' as const,
          stageId: 'stage-b' as const,
          title: 'Gentle Introduction to Tajweed & Avoiding Major Mistakes',
          titleUr: 'باب ۹: علمِ تجوید اور بڑی غلطیوں (لحنِ جلی) سے بچاؤ کا آسان تعارف',
          titleAr: 'الوحدة ٩: مدخل لطيف إلى علم التجويد واللحن الجلي والخفي',
        },
      ]
    : []),

  // INTERMEDIATE (Modules 10–15)
  ...(rawMod5
    ? [
        {
          ...rawMod5,
          moduleNumber: 10,
          levelId: 'intermediate' as const,
          lessons: [NOON_SAKINAH_INTRO, ...rawMod5.lessons],
        },
      ]
    : []),
  ...(rawMod6
    ? [
        {
          ...rawMod6,
          moduleNumber: 11,
          levelId: 'intermediate' as const,
          lessons: [MEEM_SAKINAH_INTRO, ...rawMod6.lessons],
        },
      ]
    : []),
  ...(rawMod7 ? [{ ...rawMod7, moduleNumber: 12, levelId: 'intermediate' as const }] : []),
  ...(rawMod8 ? [{ ...rawMod8, moduleNumber: 13, levelId: 'intermediate' as const }] : []),
  ...TAJWEED_INTERMEDIATE_BRIDGE_MODULES.map((m, idx) => ({
    ...m,
    moduleNumber: 14 + idx,
    levelId: 'intermediate' as const,
  })),

  // ADVANCED (Modules 16–23)
  ...(rawMod3
    ? [
        {
          ...rawMod3,
          moduleNumber: 16,
          levelId: 'advanced' as const,
          title: 'Detailed Makharij Revision (17 Exact Exit Points)',
          titleUr: 'باب ۱۶: مخارج الحروف کی تفصیلی دہرائی (۱۷ مخارج)',
        },
      ]
    : []),
  ...(rawMod4
    ? [
        {
          ...rawMod4,
          moduleNumber: 17,
          levelId: 'advanced' as const,
          title: 'Detailed Sifaat al-Huruf (Permanent & Non-Paired Qualities)',
          titleUr: 'باب ۱۷: صفاتِ حروف کی تفصیل (متضادہ و غیر متضادہ)',
        },
      ]
    : []),
  ...(rawMod9 ? [{ ...rawMod9, moduleNumber: 18, levelId: 'advanced' as const }] : []),
  ...(rawMod10 ? [{ ...rawMod10, moduleNumber: 19, levelId: 'advanced' as const }] : []),
  ...(rawMod11 ? [{ ...rawMod11, moduleNumber: 20, levelId: 'advanced' as const }] : []),
  ...(rawMod12 ? [{ ...rawMod12, moduleNumber: 21, levelId: 'advanced' as const }] : []),
  ...(rawMod13 ? [{ ...rawMod13, moduleNumber: 22, levelId: 'advanced' as const }] : []),
  ...(rawMod14 ? [{ ...rawMod14, moduleNumber: 23, levelId: 'advanced' as const }] : []),
];

const LEGACY_FALLBACK_MODULES: TajweedModule[] = rawMod2 ? [rawMod2] : [];

export const ALL_TAJWEED_LESSONS: TajweedLesson[] = ALL_TAJWEED_MODULES.flatMap(
  (m) => m.lessons
);

export function getModulesByLevel(levelId: TajweedLevelId): TajweedModule[] {
  if (levelId === 'advanced' || levelId === 'practical' || levelId === 'final') {
    return ALL_TAJWEED_MODULES.filter(
      (m) => m.levelId === 'advanced' || m.levelId === 'practical' || m.levelId === 'final'
    );
  }
  return ALL_TAJWEED_MODULES.filter((m) => m.levelId === levelId);
}

export function normalizeToThreeLevelId(
  levelId: TajweedLevelId
): 'beginner' | 'intermediate' | 'advanced' {
  if (levelId === 'beginner') return 'beginner';
  if (levelId === 'intermediate') return 'intermediate';
  return 'advanced';
}

export function findTajweedModule(moduleId: string): TajweedModule | undefined {
  return (
    ALL_TAJWEED_MODULES.find((m) => m.id === moduleId) ??
    LEGACY_FALLBACK_MODULES.find((m) => m.id === moduleId)
  );
}

export function findTajweedLesson(
  lessonId: string
): { module: TajweedModule; lesson: TajweedLesson; globalIndex: number } | undefined {
  for (const mod of ALL_TAJWEED_MODULES) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      const globalIndex = ALL_TAJWEED_LESSONS.findIndex((l) => l.id === lessonId);
      return { module: mod, lesson, globalIndex };
    }
  }
  for (const mod of LEGACY_FALLBACK_MODULES) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { module: mod, lesson, globalIndex: 0 };
    }
  }
  return undefined;
}

export function getAdjacentLessons(lessonId: string): {
  prev: TajweedLesson | null;
  next: TajweedLesson | null;
} {
  const idx = ALL_TAJWEED_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_TAJWEED_LESSONS[idx - 1] : null,
    next: idx < ALL_TAJWEED_LESSONS.length - 1 ? ALL_TAJWEED_LESSONS[idx + 1] : null,
  };
}

export function getLevelTitle(
  levelId: TajweedLevelId,
  lang: 'en' | 'ur' | 'ar' | 'roman'
): string {
  const normalized = normalizeToThreeLevelId(levelId);
  const level = TAJWEED_LEVELS.find((l) => l.id === normalized) ?? TAJWEED_LEVELS[0];
  if (!level) return levelId;
  if (lang === 'ur') return level.titleUr;
  if (lang === 'ar') return level.titleAr || level.title;
  return level.title;
}
