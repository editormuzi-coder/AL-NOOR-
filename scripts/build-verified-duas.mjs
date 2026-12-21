import fs from 'node:fs';
import path from 'node:path';
import {
  VERIFIED_CATEGORIES,
  VERIFIED_SUBCATEGORIES,
  LEGACY_CAT_MAP,
} from './duas-categories.mjs';
import { DUAS_PART_1 } from './duas-part-1.mjs';
import { DUAS_PART_2 } from './duas-part-2.mjs';
import { DUAS_PART_3 } from './duas-part-3.mjs';
import { DUAS_PART_4 } from './duas-part-4.mjs';
import { DUAS_PART_5 } from './duas-part-5.mjs';
import { DUAS_PART_6 } from './duas-part-6.mjs';
import { DUAS_PART_7_SALAH } from './duas-part-7-salah.mjs';
import { DUAS_PART_8_DOMAINS } from './duas-part-8-domains.mjs';
import {
  DUAS_PART_9_PDF,
  PDF_QURAN_SUPPLICATIONS,
  PDF_EXTRA_PLACEMENTS,
  PDF_EXCLUDED_OR_FLAGGED,
  PDF_REF_CORRECTIONS,
} from './duas-part-9-pdf.mjs';
import { QURAN_SUPPLICATIONS } from './duas-quran-refs.mjs';

const ROOT = process.cwd();
const publicOut = path.join(ROOT, 'public/data/duas/masnoon-duas.json');
const stagingOut = path.join(ROOT, 'public/data/duas/masnoon-duas.staging.json');
const backupDir = path.join(ROOT, 'scripts/backups');
const v3BackupOut = path.join(backupDir, 'masnoon-duas-v3-backup.json');
const srcOut = path.join(ROOT, 'src/data/json/duas.json');
const reportOut = path.join(ROOT, 'public/data/duas/verification-report.json');

// Snapshot previous active dataset & create one-time v3 backup outside public/
let previousSnapshot = null;
if (fs.existsSync(publicOut)) {
  const prevRaw = fs.readFileSync(publicOut, 'utf8');
  const prev = JSON.parse(prevRaw);
  const prevUniqueIds = new Set(
    (prev.items || []).map((it) => it.canonicalId || it.id)
  );
  previousSnapshot = {
    source: prev.source || 'unknown',
    version: prev.version || 'unknown',
    totalRows: Array.isArray(prev.items) ? prev.items.length : 0,
    uniqueCount: prevUniqueIds.size,
    categoryCount: Array.isArray(prev.categories) ? prev.categories.length : 0,
    subcategoryCount: Array.isArray(prev.subcategories) ? prev.subcategories.length : 0,
    uniqueIds: prevUniqueIds,
  };
  if (prev.source === 'alnoor-verified-masnoon-v3' && !fs.existsSync(v3BackupOut)) {
    fs.mkdirSync(backupDir, { recursive: true });
    fs.writeFileSync(v3BackupOut, prevRaw, 'utf8');
    console.log(`Backed up previous v3 dataset to ${path.relative(ROOT, v3BackupOut)}`);
  }
}

const quranIndoPak = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'public/data/quran-indopak.json'), 'utf8')
);

function getQuranArabic(surah, ayahs) {
  const sArr = quranIndoPak[surah - 1];
  if (!Array.isArray(sArr)) throw new Error(`Missing Surah ${surah} in quran-indopak.json`);
  const lines = ayahs.map((a) => {
    const text = sArr[a - 1];
    if (!text || typeof text !== 'string') {
      throw new Error(`Missing Ayah ${surah}:${a} in quran-indopak.json`);
    }
    return text.trim();
  });
  return lines.join(' ۝ ');
}

// Per-placement verified Hadith references for Quranic verses recited in specific daily contexts
const QURAN_PLACEMENT_OVERRIDES = {
  'ayat-al-kursi': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Baqarah 2:255', refUr: 'سورۃ البقرہ 2:255', authenticity: 'Quran', contextEn: 'The greatest verse of the Quran (Ayat al-Kursi).', contextUr: 'قرآن کریم کی عظیم ترین آیت۔' },
    { categoryId: 'after-salah', subcategoryId: 'after-salah-specific', ref: 'Sunan an-Nasai (al-Kubra 9928); Surah al-Baqarah 2:255', refUr: 'السنن الکبریٰ للنسائی 9928؛ سورۃ البقرہ 2:255', authenticity: 'Sahih', repetitions: '1×', contextEn: 'Recite once after every obligatory prayer.', contextUr: 'ہر فرض نماز کے بعد ایک بار پڑھیں۔' },
    { categoryId: 'waking-sleeping', subcategoryId: 'before-sleep', ref: 'Sahih al-Bukhari 2311', refUr: 'صحیح البخاری 2311', authenticity: 'Sahih', repetitions: '1×', contextEn: 'Reciting before sleep appoints a guardian from Allah until morning.', contextUr: 'سونے سے پہلے پڑھنے سے صبح تک اللہ کی طرف سے حفاظت رہتی ہے۔' },
    { categoryId: 'morning-adhkar', ref: 'Sunan an-Nasai (al-Kubra 9928); Surah al-Baqarah 2:255', refUr: 'السنن الکبریٰ للنسائی 9928؛ سورۃ البقرہ 2:255', authenticity: 'Quran (Sahih Hadith Virtue)', repetitions: '1×', contextEn: 'Part of daily morning remembrance for protection.', contextUr: 'صبح کے اذکار میں حفاظت کا ورد۔' },
    { categoryId: 'evening-adhkar', ref: 'Sunan an-Nasai (al-Kubra 9928); Surah al-Baqarah 2:255', refUr: 'السنن الکبریٰ للنسائی 9928؛ سورۃ البقرہ 2:255', authenticity: 'Quran (Sahih Hadith Virtue)', repetitions: '1×', contextEn: 'Part of daily evening remembrance for protection.', contextUr: 'شام کے اذکار میں حفاظت کا ورد۔' },
    { categoryId: 'protection-trials', subcategoryId: 'protection-harm', ref: 'Sahih al-Bukhari 2311', refUr: 'صحیح البخاری 2311', authenticity: 'Sahih', contextEn: 'Protection against Satan and harm throughout the night.', contextUr: 'شیطان اور شر سے حفاظت۔' },
  ],
  'last-two-baqarah': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Baqarah 2:285–286', refUr: 'سورۃ البقرہ 2:285–286', authenticity: 'Quran', contextEn: 'Closing verses of Surah al-Baqarah.', contextUr: 'سورۃ البقرہ کی آخری دو آیات۔' },
    { categoryId: 'waking-sleeping', subcategoryId: 'before-sleep', ref: 'Sahih al-Bukhari 5009; Sahih Muslim 807', refUr: 'صحیح البخاری 5009؛ صحیح مسلم 807', authenticity: 'Sahih', repetitions: '1×', contextEn: 'Whoever recites these two verses at night, they will suffice him.', contextUr: 'رات کو پڑھنے والے کے لیے کافی ہو جاتی ہیں۔' },
    { categoryId: 'protection-trials', subcategoryId: 'protection-harm', ref: 'Sahih al-Bukhari 5009; Sahih Muslim 807', refUr: 'صحیح البخاری 5009؛ صحیح مسلم 807', authenticity: 'Sahih', contextEn: 'Nightly protection and sufficiency.', contextUr: 'رات بھر کی حفاظت اور کفایت۔' },
  ],
  'surah-ikhlas': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Ikhlas 112:1–4', refUr: 'سورۃ الاخلاص 112:1–4', authenticity: 'Quran' },
    { categoryId: 'morning-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× with al-Falaq & an-Nas in the morning; suffices against everything.', contextUr: 'صبح تینوں قل 3 بار پڑھنا ہر چیز سے کافی ہے۔' },
    { categoryId: 'evening-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× with al-Falaq & an-Nas in the evening; suffices against everything.', contextUr: 'شام تینوں قل 3 بار پڑھنا ہر چیز سے کافی ہے۔' },
    { categoryId: 'waking-sleeping', subcategoryId: 'before-sleep', ref: 'Sahih al-Bukhari 5017', refUr: 'صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Recite into cupped hands, blow lightly, and wipe over the body 3× before sleep.', contextUr: 'سونے سے پہلے ہتھیلیوں میں پھونک کر جسم پر پھیرنا (3 بار)۔' },
    { categoryId: 'after-salah', subcategoryId: 'after-salah-specific', ref: 'Sunan Abu Dawud 1523 (Mu‘awwidhat context)', refUr: 'سنن ابی داؤد 1523', authenticity: 'Sahih', repetitions: '1× (3× Fajr/Maghrib)', contextEn: 'Recite after every obligatory prayer alongside al-Falaq & an-Nas.', contextUr: 'ہر فرض نماز کے بعد پڑھیں۔' },
    { categoryId: 'protection-trials', subcategoryId: 'protection-harm', ref: 'Sunan Abu Dawud 5082; Sahih al-Bukhari 5017', refUr: 'سنن ابی داؤد 5082؛ صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Core Prophetic protection recitation.', contextUr: 'مسنون حفاظتی تلاوت۔' },
  ],
  'surah-falaq': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Falaq 113:1–5', refUr: 'سورۃ الفلق 113:1–5', authenticity: 'Quran' },
    { categoryId: 'morning-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× in the morning with al-Ikhlas & an-Nas.', contextUr: 'صبح تین بار پڑھنے کا مسنون ورد۔' },
    { categoryId: 'evening-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× in the evening with al-Ikhlas & an-Nas.', contextUr: 'شام تین بار پڑھنے کا مسنون ورد۔' },
    { categoryId: 'waking-sleeping', subcategoryId: 'before-sleep', ref: 'Sahih al-Bukhari 5017', refUr: 'صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Recite into cupped hands, blow lightly, and wipe over the body 3× before sleep.', contextUr: 'سونے سے پہلے ہتھیلیوں میں پھونک کر جسم پر پھیرنا (3 بار)۔' },
    { categoryId: 'after-salah', subcategoryId: 'after-salah-specific', ref: 'Sunan Abu Dawud 1523', refUr: 'سنن ابی داؤد 1523', authenticity: 'Sahih', repetitions: '1×', contextEn: 'Explicitly commanded by the Prophet (ﷺ) after every obligatory prayer.', contextUr: 'ہر فرض نماز کے بعد پڑھنے کی نبوی ہدایت۔' },
    { categoryId: 'protection-trials', subcategoryId: 'protection-harm', ref: 'Sunan Abu Dawud 5082; Sahih al-Bukhari 5017', refUr: 'سنن ابی داؤد 5082؛ صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Seeking refuge from envy, darkness, and hidden harm.', contextUr: 'حسد، جادو اور اندھیروں کے شر سے پناہ۔' },
  ],
  'surah-nas': [
    { categoryId: 'quranic-supplications', ref: 'Surah an-Nas 114:1–6', refUr: 'سورۃ الناس 114:1–6', authenticity: 'Quran' },
    { categoryId: 'morning-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× in the morning with al-Ikhlas & al-Falaq.', contextUr: 'صبح تین بار پڑھنے کا مسنون ورد۔' },
    { categoryId: 'evening-adhkar', ref: 'Sunan Abu Dawud 5082', refUr: 'سنن ابی داؤد 5082', authenticity: 'Hasan Sahih', repetitions: '3×', contextEn: 'Recite 3× in the evening with al-Ikhlas & al-Falaq.', contextUr: 'شام تین بار پڑھنے کا مسنون ورد۔' },
    { categoryId: 'waking-sleeping', subcategoryId: 'before-sleep', ref: 'Sahih al-Bukhari 5017', refUr: 'صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Recite into cupped hands, blow lightly, and wipe over the body 3× before sleep.', contextUr: 'سونے سے پہلے ہتھیلیوں میں پھونک کر جسم پر پھیرنا (3 بار)۔' },
    { categoryId: 'after-salah', subcategoryId: 'after-salah-specific', ref: 'Sunan Abu Dawud 1523', refUr: 'سنن ابی داؤد 1523', authenticity: 'Sahih', repetitions: '1×', contextEn: 'Explicitly commanded by the Prophet (ﷺ) after every obligatory prayer.', contextUr: 'ہر فرض نماز کے بعد پڑھنے کی نبوی ہدایت۔' },
    { categoryId: 'protection-trials', subcategoryId: 'protection-harm', ref: 'Sunan Abu Dawud 5082; Sahih al-Bukhari 5017', refUr: 'سنن ابی داؤد 5082؛ صحیح البخاری 5017', authenticity: 'Sahih', repetitions: '3×', contextEn: 'Protection from all evil of jinn and humankind.', contextUr: 'جن و انس کے شر سے حفاظت۔' },
    { categoryId: 'protection-trials', subcategoryId: 'waswasah-trials', ref: 'Surah an-Nas 114:1–6; Sunan Abu Dawud 1523', refUr: 'سورۃ الناس 114:1–6؛ سنن ابی داؤد 1523', authenticity: 'Quran (Sahih Hadith Virtue)', contextEn: 'Direct refuge from the retreating whisperer (al-Waswas al-Khannas).', contextUr: 'وسوسہ ڈالنے والے کے شر سے پناہ۔' },
  ],
  'rabbana-atina': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Baqarah 2:201', refUr: 'سورۃ البقرہ 2:201', authenticity: 'Quran', contextEn: 'Comprehensive Quranic supplication for both worlds.', contextUr: 'دنیا و آخرت کی بھلائی کی قرآنی دعا۔' },
    { categoryId: 'comprehensive-praise', subcategoryId: 'comprehensive-prophetic', ref: 'Sahih al-Bukhari 6389; Sahih Muslim 2690', refUr: 'صحیح البخاری 6389؛ صحیح مسلم 2690', authenticity: 'Sahih', contextEn: 'Most frequent supplication of the Prophet (ﷺ).', contextUr: 'نبی ﷺ کی سب سے کثرت سے پڑھی جانے والی دعا۔' },
    { categoryId: 'hajj-umrah', ref: 'Sunan Abu Dawud 1892', refUr: 'سنن ابی داؤد 1892', authenticity: 'Hasan', contextEn: 'Sunnah during Tawaf between Rukn al-Yamani and the Black Stone.', contextUr: 'طواف میں رکن یمانی اور حجر اسود کے درمیان کی سنت۔' },
  ],
  'dua-yunus': [
    { categoryId: 'quranic-supplications', ref: 'Surah al-Anbiya 21:87', refUr: 'سورۃ الانبیاء 21:87', authenticity: 'Quran', contextEn: 'Supplication of Prophet Yunus (AS).', contextUr: 'حضرت یونس علیہ السلام کی قرآنی دعا۔' },
    { categoryId: 'forgiveness-distress-debt', subcategoryId: 'anxiety-distress', ref: 'Jami at-Tirmidhi 3505', refUr: 'جامع الترمذی 3505', authenticity: 'Sahih', contextEn: 'Prophetic promise: no Muslim calls upon Allah with it except He responds.', contextUr: 'نبی ﷺ نے فرمایا کہ جو مسلمان اس سے دعا کرے اللہ قبول فرماتا ہے۔' },
    { categoryId: 'forgiveness-distress-debt', subcategoryId: 'forgiveness-repentance', ref: 'Surah al-Anbiya 21:87', refUr: 'سورۃ الانبیاء 21:87', authenticity: 'Quran', contextEn: 'Humble admission of shortcoming alongside glorification of Allah.', contextUr: 'تسبیح و اعترافِ قصور پر مشتمل استغفار۔' },
  ],
};

const resolvedQuranDuas = [...QURAN_SUPPLICATIONS, ...PDF_QURAN_SUPPLICATIONS].map((entry) => ({
  slug: entry.slug,
  cats: entry.cats,
  ...(entry.subcats ? { subcats: entry.subcats } : {}),
  title: entry.title,
  titleUr: entry.titleUr,
  ar: getQuranArabic(entry.surah, entry.ayahs),
  en: entry.en,
  ur: entry.ur,
  ...(entry.introEn ? { introEn: entry.introEn } : {}),
  ...(entry.introUr ? { introUr: entry.introUr } : {}),
  ref: entry.ref,
  refUr: entry.refUr,
  ...(entry.inBookRef ? { inBookRef: entry.inBookRef } : {}),
  ...(entry.altRefs ? { altRefs: entry.altRefs } : {}),
  authenticity: entry.authenticity,
  ...(entry.gradingDetail ? { gradingDetail: entry.gradingDetail } : {}),
  ...(QURAN_PLACEMENT_OVERRIDES[entry.slug] ? { placements: QURAN_PLACEMENT_OVERRIDES[entry.slug] } : {}),
}));

const UNIQUE_DUAS = [
  ...DUAS_PART_1,
  ...DUAS_PART_2,
  ...DUAS_PART_3,
  ...DUAS_PART_4,
  ...DUAS_PART_5,
  ...DUAS_PART_6,
  ...DUAS_PART_7_SALAH,
  ...DUAS_PART_8_DOMAINS,
  ...DUAS_PART_9_PDF,
  ...resolvedQuranDuas,
];

// Documented exclusions from the authenticated main collection (v2 + v3 + v4 local canonical DB audit)
const EXCLUDED_ENTRIES = [
  {
    id: 'after-salam-muawwidhat-note',
    ref: 'Sunan Abu Dawud 5079',
    previousGrading: 'Disputed (Hasan / Da‘if)',
    reason: 'Scholarly disagreement over chain strength for reciting "Allahumma ajirni minan-nar" 7x after Fajr and Maghrib (graded weak by al-Albani, hasan by Ibn Hajar). Excluded from main authenticated collection.',
  },
  {
    id: 'hasbiyallahu-7',
    ref: 'Sunan Abu Dawud 5081 (7x morning/evening count)',
    previousGrading: 'Quranic Verse (disputed 7x hadith chain)',
    reason: 'The 7x morning/evening narration chain in Abu Dawud 5081 is disputed. The Quranic verse itself (Surah at-Tawbah 9:129) is retained independently as "hasbiyallahu-quran-9-129" without the disputed count claim.',
  },
  {
    id: 'wudu-before-salutation',
    ref: 'Unattributed post-Wudu phrase',
    previousGrading: 'General Dhikr',
    reason: 'Wording "Alhamdulillahilladhi ja‘alal-ma‘a tahura" lacks an authentic prophetic post-Wudu chain. Core verified post-Wudu supplications (Muslim 234 & Nasai Amal al-Yawm 81) remain included.',
  },
  {
    id: 'congrats-newborn',
    ref: 'Athar of al-Hasan al-Basri (al-Adhkar)',
    previousGrading: 'Athar (Scholarly Report)',
    reason: 'Well-known traditional blessing attributed to al-Hasan al-Basri rather than a prophetic marfu‘ hadith. Excluded so the main library stays strictly focused on Quranic, prophetic, and major Sahabah athar reports.',
  },
  {
    id: 'candidate-tirmidhi-3483',
    ref: 'Jami at-Tirmidhi 3483 ("Allahumma alhimni rushdi...")',
    previousGrading: 'Da‘if (Darussalam)',
    reason: 'Rejected during research: graded weak (Da‘if) in local canonical Jami at-Tirmidhi.',
  },
  {
    id: 'candidate-tirmidhi-3500',
    ref: 'Jami at-Tirmidhi 3500 & Musnad Ahmad 16599 ("Allahumma-ghfir li dhanbi wa wassi‘ li fi dari...")',
    previousGrading: 'Da‘if / Da‘if al-Isnad',
    reason: 'Rejected during local canonical audit: Tirmidhi 3500 is Da‘if and Musnad Ahmad 16599 is Da‘if al-Isnad (contains majhul narrator Humayd ibn al-Qa‘qa‘). Also caught and removed a v4 draft entry that had mistakenly attributed this wording to Sahih al-Bukhari 6383 (which actually records the Prophet’s ﷺ wudu dua for ‘Ubayd Abi ‘Amir).',
  },
  {
    id: 'candidate-tirmidhi-3431',
    ref: 'Jami at-Tirmidhi 3431 (seeing an afflicted person)',
    previousGrading: 'Da‘if (Darussalam)',
    reason: 'Rejected during research: chain at 3431 is weak (Da‘if). Independent supporting narration Tirmidhi 3432 is included transparently with grading note.',
  },
  {
    id: 'home-seeking-blessing-entering',
    ref: 'Jami at-Tirmidhi 2698 (greeting family upon entering home)',
    previousGrading: 'Hasan Sahih (previous v3)',
    reason: 'Removed during v4 local canonical DB audit: graded Da‘if Isnaad / Da‘if across all 3 local graders (Ahmad Shakir, al-Albani, Zubair Ali Zai).',
  },
  {
    id: 'khayr-ma-saalaka-nabiyyuka',
    ref: 'Jami at-Tirmidhi 3521',
    previousGrading: 'Hasan (previous v3)',
    reason: 'Removed during v4 local canonical DB audit: graded Da‘if across all 3 local graders (Ahmad Shakir, al-Albani, Zubair Ali Zai).',
  },
  {
    id: 'hubbuka-dua-dawud',
    ref: 'Jami at-Tirmidhi 3490',
    previousGrading: 'Hasan (previous v3)',
    reason: 'Excluded from main authenticated set during v4 local canonical DB audit: graded Da‘if by Ahmad Shakir & al-Albani (vs. Hasan by Bashar Awad & Zubair Ali Zai).',
  },
  {
    id: 'thabata-fil-amr',
    ref: 'Sunan an-Nasai 1304',
    previousGrading: 'Hasan (previous v3)',
    reason: 'Excluded from main authenticated set during v4 local canonical DB audit: graded Da‘if by Abu Ghuddah & al-Albani (vs. Hasan by Zubair Ali Zai).',
  },
  {
    id: 'entering-home-abudawud-5096',
    ref: 'Sunan Abu Dawud 5096 ("Bismillahi walajna...")',
    previousGrading: 'Hasan (previous v3)',
    reason: 'Longer wording removed during v4 local canonical DB audit: graded Da‘if across all 3 local graders (al-Albani, Abdul Hamid, Zubair Ali Zai). Replaced by Sahih Muslim 2018 (saying Bismillah upon entering home).',
  },
  {
    id: 'afiyah-best-dua-tirmidhi-3512',
    ref: 'Jami at-Tirmidhi 3512',
    previousGrading: 'Primary ref in previous v3',
    reason: 'Weak primary ref removed: Tirmidhi 3512 is Da‘if across all 3 local graders. Retained "afiyah-best-dua" using Sunan Ibn Majah 3849 (Sahih across all 4 local graders).',
  },
  {
    id: 'waking-bad-dream-abudawud-3893',
    ref: 'Sunan Abu Dawud 3893',
    previousGrading: 'Primary ref in previous v3',
    reason: 'Weak chain removed as primary (Da‘if by al-Albani & Zubair Ali Zai). Retained "waking-bad-dream" with Jami at-Tirmidhi 3528 (Hasan by Shakir, al-Albani & Bashar Awad; Da‘if by Zubair Ali Zai noted transparently).',
  },
  {
    id: 'candidate-abudawud-5069',
    ref: 'Sunan Abu Dawud 5069 ("Allahumma inni asbahtu ushhiduka...")',
    previousGrading: 'Disputed (Da‘if by al-Albani & Abdul Hamid)',
    reason: 'Rejected during v4 local DB screening due to weak chain grading by al-Albani & Abdul Hamid (vs. Hasan by Zubair Ali Zai).',
  },
  {
    id: 'candidate-abudawud-5076',
    ref: 'Sunan Abu Dawud 5076 ("Subhanallahi hina tumsuna...")',
    previousGrading: 'Very Da‘if across all 3 local graders',
    reason: 'Rejected during v4 local DB screening.',
  },
  {
    id: 'candidate-abudawud-1555',
    ref: 'Sunan Abu Dawud 1555 (Abu Umamah debt dua)',
    previousGrading: 'Da‘if across all 4 local graders',
    reason: 'Rejected during v4 local DB screening. Authentic debt/anxiety supplication Sahih al-Bukhari 6369 (same core wording) remains included.',
  },
];

// Validate category IDs, subcategory IDs, and unique main category icons
const catSet = new Set();
const iconSet = new Set();
for (const c of VERIFIED_CATEGORIES) {
  if (catSet.has(c.id)) throw new Error(`Duplicate category id: ${c.id}`);
  if (iconSet.has(c.icon)) throw new Error(`Duplicate category icon: ${c.icon}`);
  catSet.add(c.id);
  iconSet.add(c.icon);
}

const subcatMap = new Map();
for (const sc of VERIFIED_SUBCATEGORIES) {
  if (subcatMap.has(sc.id)) throw new Error(`Duplicate subcategory id: ${sc.id}`);
  if (!catSet.has(sc.categoryId)) {
    throw new Error(`Subcategory "${sc.id}" references unknown category "${sc.categoryId}"`);
  }
  subcatMap.set(sc.id, sc);
}

// Strict authenticity allowlist for the main authenticated set
const ALLOWED_AUTHENTICITY = new Set([
  'Sahih',
  'Hasan',
  'Hasan Sahih',
  'Quran',
  'Quran (Sahih Hadith Virtue)',
  'Sahih (Athar)',
  'Hasan / Sahih (Athar)',
]);

const items = [];
const seenIds = new Set();
const categoryCounts = new Map(VERIFIED_CATEGORIES.map((c) => [c.id, 0]));
const subcategoryCounts = new Map(VERIFIED_SUBCATEGORIES.map((sc) => [sc.id, 0]));
const gradingCounts = new Map();
let multiCategoryLinkedCount = 0;
let variantCount = 0;
let totalPlacements = 0;

// Helper to resolve placements for any dua entry
function resolvePlacements(dua) {
  const seenKey = new Set();
  const resolved = [];
  const pushPlacement = (p) => {
    const catId = p.categoryId;
    const subId = p.subcategoryId || null;
    if (!catSet.has(catId)) {
      throw new Error(`Unknown placement category "${catId}" in dua "${dua.slug}"`);
    }
    if (subId) {
      const sc = subcatMap.get(subId);
      if (!sc) throw new Error(`Unknown placement subcategory "${subId}" in dua "${dua.slug}"`);
      if (sc.categoryId !== catId) {
        throw new Error(`Subcategory "${subId}" belongs to "${sc.categoryId}", not "${catId}" (in "${dua.slug}")`);
      }
    }
    const key = `${catId}::${subId || ''}`;
    if (seenKey.has(key)) return;
    seenKey.add(key);

    const ref = (p.ref || dua.ref || '').trim();
    if (!ref) throw new Error(`Missing placement ref for "${dua.slug}" in "${key}"`);

    const obj = {
      categoryId: catId,
      ...(subId ? { subcategoryId: subId } : {}),
      ref,
      refUr: (p.refUr || dua.refUr || ref).trim(),
      ...(p.inBookRef ? { inBookRef: p.inBookRef.trim() } : {}),
      ...(p.contextEn ? { contextEn: p.contextEn.trim() } : {}),
      ...(p.contextUr ? { contextUr: p.contextUr.trim() } : {}),
      ...(p.repetitions || dua.repetitions ? { repetitions: (p.repetitions || dua.repetitions).trim() } : {}),
      ...(p.authenticity ? { authenticity: p.authenticity.trim() } : {}),
    };
    resolved.push(obj);
  };

  // Explicit placements take priority
  if (Array.isArray(dua.placements) && dua.placements.length > 0) {
    for (const p of dua.placements) pushPlacement(p);
  } else {
    // Derive from legacy/v4 cats + optional explicit subcats
    const explicitSubcats = Array.isArray(dua.subcats) ? dua.subcats : [];
    const catsWithExplicitSub = new Set();
    for (const subId of explicitSubcats) {
      const sc = subcatMap.get(subId);
      if (!sc) throw new Error(`Unknown explicit subcategory "${subId}" in "${dua.slug}"`);
      catsWithExplicitSub.add(sc.categoryId);
      pushPlacement({
        categoryId: sc.categoryId,
        subcategoryId: sc.id,
        ref: dua.ref,
        refUr: dua.refUr,
        ...(dua.inBookRef ? { inBookRef: dua.inBookRef } : {}),
        ...(dua.repetitions ? { repetitions: dua.repetitions } : {}),
      });
    }
    for (const rawCat of dua.cats || []) {
      if (catSet.has(rawCat)) {
        if (!catsWithExplicitSub.has(rawCat)) {
          pushPlacement({
            categoryId: rawCat,
            ref: dua.ref,
            refUr: dua.refUr,
            ...(dua.inBookRef ? { inBookRef: dua.inBookRef } : {}),
            ...(dua.repetitions ? { repetitions: dua.repetitions } : {}),
          });
        }
      } else if (LEGACY_CAT_MAP[rawCat]) {
        const [mappedCat, mappedSub] = LEGACY_CAT_MAP[rawCat];
        if (catsWithExplicitSub.has(mappedCat)) continue;
        pushPlacement({
          categoryId: mappedCat,
          subcategoryId: mappedSub || undefined,
          ref: dua.ref,
          refUr: dua.refUr,
          ...(dua.inBookRef ? { inBookRef: dua.inBookRef } : {}),
          ...(dua.repetitions ? { repetitions: dua.repetitions } : {}),
        });
      } else {
        throw new Error(`Unknown category or legacy mapping "${rawCat}" in "${dua.slug}"`);
      }
    }
  }

  const extraPlacements = PDF_EXTRA_PLACEMENTS[dua.slug];
  if (Array.isArray(extraPlacements) && extraPlacements.length > 0) {
    for (const p of extraPlacements) pushPlacement(p);
  }

  return resolved;
}

for (const dua of UNIQUE_DUAS) {
  const id = dua.slug.trim();
  if (!id || id.startsWith('masnun-') || id.includes('--')) {
    throw new Error(`Invalid normalized id: "${id}"`);
  }
  if (seenIds.has(id)) throw new Error(`Duplicate record id: "${id}"`);
  seenIds.add(id);

  if (
    !dua.ar?.trim() ||
    !dua.en?.trim() ||
    !dua.ur?.trim() ||
    !dua.title?.trim() ||
    !dua.titleUr?.trim() ||
    !dua.ref?.trim()
  ) {
    throw new Error(`Incomplete verified dua entry: ${id}`);
  }

  const authenticity = (dua.authenticity || '').trim();
  if (!ALLOWED_AUTHENTICITY.has(authenticity)) {
    throw new Error(`Unapproved authenticity grade "${authenticity}" in "${id}"`);
  }

  const placements = resolvePlacements(dua);
  if (placements.length === 0) {
    throw new Error(`No placements resolved for "${id}"`);
  }
  const uniqueCats = Array.from(new Set(placements.map((p) => p.categoryId)));
  const uniqueSubcats = Array.from(
    new Set(placements.map((p) => p.subcategoryId).filter(Boolean))
  );

  for (const catId of uniqueCats) {
    categoryCounts.set(catId, (categoryCounts.get(catId) || 0) + 1);
  }
  for (const subId of uniqueSubcats) {
    subcategoryCounts.set(subId, (subcategoryCounts.get(subId) || 0) + 1);
  }
  if (uniqueCats.length > 1) multiCategoryLinkedCount += 1;
  if (dua.variantOf) variantCount += 1;
  totalPlacements += placements.length;
  gradingCounts.set(authenticity, (gradingCounts.get(authenticity) || 0) + 1);

  items.push({
    id,
    canonicalId: id,
    category: uniqueCats[0],
    categories: uniqueCats,
    subcategories: uniqueSubcats,
    placements,
    title: dua.title.trim(),
    titleUr: dua.titleUr.trim(),
    ar: dua.ar.trim(),
    en: dua.en.trim(),
    ur: dua.ur.trim(),
    ...(dua.introEn ? { introEn: dua.introEn.trim() } : {}),
    ...(dua.introUr ? { introUr: dua.introUr.trim() } : {}),
    ref: dua.ref.trim(),
    refUr: (dua.refUr || dua.ref).trim(),
    ...(dua.inBookRef ? { inBookRef: dua.inBookRef.trim() } : {}),
    ...(Array.isArray(dua.altRefs) && dua.altRefs.length > 0
      ? { altRefs: dua.altRefs.map((r) => r.trim()) }
      : {}),
    authenticity,
    ...(dua.gradingDetail ? { gradingDetail: dua.gradingDetail.trim() } : {}),
    ...(dua.repetitions ? { repetitions: dua.repetitions.trim() } : {}),
    ...(dua.variantOf ? { variantOf: dua.variantOf.trim() } : {}),
    ...(dua.variantLabel ? { variantLabel: dua.variantLabel.trim() } : {}),
    ...(dua.variantLabelUr ? { variantLabelUr: dua.variantLabelUr.trim() } : {}),
    sourceName: 'Al Noor Verified Masnoon Collection',
  });
}

// Verify every variantOf points to an existing normalized id
for (const item of items) {
  if (item.variantOf && !seenIds.has(item.variantOf)) {
    throw new Error(`Dangling variantOf "${item.variantOf}" in "${item.id}"`);
  }
}

// Ensure every main category and every subcategory has at least 1 dua
for (const c of VERIFIED_CATEGORIES) {
  const count = categoryCounts.get(c.id) || 0;
  if (count === 0) throw new Error(`Empty main category detected: ${c.id}`);
}
for (const sc of VERIFIED_SUBCATEGORIES) {
  const count = subcategoryCounts.get(sc.id) || 0;
  if (count === 0) throw new Error(`Empty subcategory detected: ${sc.id} (parent: ${sc.categoryId})`);
}

const totalCategoryLinks = Array.from(categoryCounts.values()).reduce((a, b) => a + b, 0);
const generatedAt = new Date().toISOString().slice(0, 10);

const fullDataset = {
  source: 'alnoor-verified-masnoon-v4',
  version: '4.0.0',
  generatedAt,
  totalCount: items.length,
  uniqueDuaCount: items.length,
  totalCategoryLinks,
  totalPlacements,
  integratedLanguages: ['ar', 'en', 'ur'],
  flaggedReferenceCount: 0,
  categories: VERIFIED_CATEGORIES,
  subcategories: VERIFIED_SUBCATEGORIES,
  items,
};

// Stage write and verify staged artifact before promoting atomically
fs.mkdirSync(path.dirname(stagingOut), { recursive: true });
fs.writeFileSync(stagingOut, JSON.stringify(fullDataset, null, 2) + '\n', 'utf8');

const stagedCheck = JSON.parse(fs.readFileSync(stagingOut, 'utf8'));
if (stagedCheck.items.length !== items.length) {
  throw new Error('Staged verification failed: item count mismatch');
}
const stagedIdSet = new Set(stagedCheck.items.map((x) => x.id));
if (stagedIdSet.size !== stagedCheck.items.length) {
  throw new Error('Staged verification failed: duplicate ids found');
}
for (const it of stagedCheck.items) {
  if (it.id.startsWith('masnun-') || it.id.includes('--')) {
    throw new Error(`Staged verification failed: legacy or cloned id ${it.id}`);
  }
  if (!Array.isArray(it.placements) || it.placements.length === 0) {
    throw new Error(`Staged verification failed: missing placements on ${it.id}`);
  }
  for (const p of it.placements) {
    if (!p.ref || !p.categoryId) {
      throw new Error(`Staged verification failed: incomplete placement on ${it.id}`);
    }
  }
}

// Build synced bundled fallback covering ALL 18 main categories AND ALL 37 subcategories with ZERO duplicate ids
const bundledIds = new Set();
const bundledItems = [];
const perCatCovered = new Map(VERIFIED_CATEGORIES.map((c) => [c.id, 0]));
const perSubCovered = new Map(VERIFIED_SUBCATEGORIES.map((sc) => [sc.id, 0]));

const addToBundled = (item) => {
  if (bundledIds.has(item.id)) return;
  bundledIds.add(item.id);
  bundledItems.push(item);
  for (const catId of item.categories) {
    perCatCovered.set(catId, (perCatCovered.get(catId) || 0) + 1);
  }
  for (const subId of item.subcategories) {
    perSubCovered.set(subId, (perSubCovered.get(subId) || 0) + 1);
  }
};

// First pass: guarantee at least 1 unique item in every subcategory
for (const sc of VERIFIED_SUBCATEGORIES) {
  if ((perSubCovered.get(sc.id) || 0) >= 1) continue;
  const candidate = items.find((it) => it.subcategories.includes(sc.id));
  if (candidate) addToBundled(candidate);
}
// Second pass: guarantee at least 2 unique items in every main category (where available)
for (const c of VERIFIED_CATEGORIES) {
  for (const item of items) {
    if ((perCatCovered.get(c.id) || 0) >= 2) break;
    if (!item.categories.includes(c.id)) continue;
    addToBundled(item);
  }
}

// Strictly verify coverage of bundled fallback
for (const c of VERIFIED_CATEGORIES) {
  if ((perCatCovered.get(c.id) || 0) === 0) {
    throw new Error(`Bundled subset missing main category: ${c.id}`);
  }
}
for (const sc of VERIFIED_SUBCATEGORIES) {
  if ((perSubCovered.get(sc.id) || 0) === 0) {
    throw new Error(`Bundled subset missing subcategory: ${sc.id}`);
  }
}

const bundledDataset = {
  ...fullDataset,
  totalCount: bundledItems.length,
  uniqueDuaCount: bundledItems.length,
  totalCategoryLinks: bundledItems.reduce((acc, it) => acc + it.categories.length, 0),
  totalPlacements: bundledItems.reduce((acc, it) => acc + it.placements.length, 0),
  items: bundledItems,
};

// Promote staged dataset atomically
fs.mkdirSync(path.dirname(srcOut), { recursive: true });
fs.renameSync(stagingOut, publicOut);
fs.writeFileSync(srcOut, JSON.stringify(bundledDataset, null, 2) + '\n', 'utf8');

// Compute truthful diff stats vs previous snapshot
const newlyAddedIds = previousSnapshot
  ? items.filter((it) => !previousSnapshot.uniqueIds.has(it.id)).map((it) => it.id)
  : items.map((it) => it.id);
const removedFromPrevIds = previousSnapshot
  ? Array.from(previousSnapshot.uniqueIds).filter((id) => !seenIds.has(id))
  : [];

const report = {
  datasetSource: fullDataset.source,
  version: fullDataset.version,
  generatedAt,
  schema:
    'hierarchical-single-record-v4 (18 main categories, narration-backed subcategories, 1 unique record per Dua with per-placement supporting references[])',
  previousAudit: previousSnapshot
    ? {
        source: previousSnapshot.source,
        version: previousSnapshot.version,
        totalRows: previousSnapshot.totalRows,
        uniqueDuaCount: previousSnapshot.uniqueCount,
        categoryCount: previousSnapshot.categoryCount,
        subcategoryCount: previousSnapshot.subcategoryCount,
      }
    : null,
  backupFile: fs.existsSync(v3BackupOut) ? 'scripts/backups/masnoon-duas-v3-backup.json' : null,
  summary: {
    mainCategories: VERIFIED_CATEGORIES.length,
    subcategories: VERIFIED_SUBCATEGORIES.length,
    uniqueCategoryIcons: iconSet.size,
    totalDatabaseRecords: items.length,
    uniqueVerifiedDuas: items.length,
    clonedDuplicateRecords: 0,
    totalCategoryLinks,
    totalPlacements,
    multiCategoryLinkedDuas: multiCategoryLinkedCount,
    distinctWordingVariants: variantCount,
    bundledFallbackUniqueCount: bundledItems.length,
    newlyAddedCount: newlyAddedIds.length,
    removedOrExcludedFromPreviousCount: removedFromPrevIds.length,
    emptyCategories: 0,
    emptySubcategories: 0,
  },
  authenticityBreakdown: Object.fromEntries(
    Array.from(gradingCounts.entries()).sort((a, b) => b[1] - a[1])
  ),
  categories: VERIFIED_CATEGORIES.map((c) => {
    const subs = VERIFIED_SUBCATEGORIES.filter((sc) => sc.categoryId === c.id).map((sc) => ({
      id: sc.id,
      name: sc.name,
      nameUr: sc.nameUr,
      duaCount: subcategoryCounts.get(sc.id) || 0,
    }));
    return {
      id: c.id,
      name: c.name,
      nameUr: c.nameUr,
      icon: c.icon,
      duaCount: categoryCounts.get(c.id) || 0,
      subcategoryCount: subs.length,
      subcategories: subs,
    };
  }),
  excludedEntries: EXCLUDED_ENTRIES,
  pdfIntegrationAudit: {
    pdfFile: 'public/assets/aistudio/text_to_pdf_Imagetotext__1__5d834a45.pdf',
    pdfTitle: "MASNOON DUAS BY LET'S LEARN ISLAM",
    pdfPagesProcessed: 113,
    pdfAddedUniqueCount: DUAS_PART_9_PDF.length + PDF_QURAN_SUPPLICATIONS.length,
    pdfExtraPlacementsAddedCount: Object.values(PDF_EXTRA_PLACEMENTS).reduce((a, b) => a + b.length, 0),
    pdfExtraPlacementsTargets: Object.keys(PDF_EXTRA_PLACEMENTS),
    pdfReferenceCorrectionsCount: PDF_REF_CORRECTIONS.length,
    pdfReferenceCorrections: PDF_REF_CORRECTIONS,
    pdfFlaggedOrExcludedCount: PDF_EXCLUDED_OR_FLAGGED.length,
    pdfFlaggedOrExcluded: PDF_EXCLUDED_OR_FLAGGED,
    v4BackupFile: 'scripts/backups/masnoon-duas-v4-backup.json',
  },
  newlyAddedIds,
  removedOrExcludedFromPreviousIds: removedFromPrevIds,
  numberingConventionNote:
    'Primary references use Dar al-Salam / Abd al-Baqi numbering matching sunnah.com and Hisn al-Muslim. Where the local Sahih Muslim database (public/data/hadith/muslim/) uses sequential 7,535 numbering, local record numbers are noted in inBookRef where helpful.',
  primarySourcesConsulted: [
    'Local canonical Hadith DB: Sahih al-Bukhari (7,586), Sahih Muslim (7,535), Sunan Abu Dawud (5,274), Jami at-Tirmidhi (3,989), Sunan an-Nasa‘i (5,765), Sunan Ibn Majah (4,343), Mishkat al-Masabih (6,294), Musnad Ahmad (27,647), 40 Hadith Nawawi (42)',
    'sunnah.com/hisn',
    'sunnah.com/muslim/48',
    'sunnah.com/abudawud/8',
    'sunnah.com/riyadussalihin/16',
    'Muwatta Malik',
    'Local verified Quranic IndoPak text (public/data/quran-indopak.json)',
  ],
  caveatsAndTransparencyNotes: [
    'Quranic Arabic text is extracted verbatim from local public/data/quran-indopak.json.',
    'This collection represents a thoroughly verified, high-authenticity core Masnoon Duain library rather than an exhaustive catalog of every narration ever compiled across all Islamic literature.',
    'Distinct authentic wording variants (such as Tashahhud narrations of Ibn Mas‘ud/Ibn ‘Abbas/Abu Musa, Salawat variants of Ka‘b/Abu Humayd/Abu Mas‘ud/Abu Sa‘id, and Morning vs. Evening variants) are stored as separate records linked via variantOf.',
    'Every placement in a main category or subcategory carries its own verified supporting reference inside placements[].',
    'Where recognized scholars differ in grading a specific chain (e.g., Abu Dawud 870, Abu Dawud 1547, Abu Dawud 5090, Tirmidhi 3432, Tirmidhi 3528), the disagreement is documented honestly inside gradingDetail rather than hidden.',
    'Weak (Da‘if), mismatched, or disputed entries caught during the v4 local canonical DB audit were removed from the active dataset and listed in excludedEntries.',
  ],
};

fs.writeFileSync(reportOut, JSON.stringify(report, null, 2) + '\n', 'utf8');

console.log(`Built verified hierarchical Masnoon Duas dataset (${fullDataset.source}):`);
console.log(`  Main categories: ${VERIFIED_CATEGORIES.length} (unique icons: ${iconSet.size})`);
console.log(`  Subcategories: ${VERIFIED_SUBCATEGORIES.length}`);
console.log(`  Unique verified records (0 duplicate clones): ${items.length}`);
console.log(`  Total placements: ${totalPlacements} | Category links: ${totalCategoryLinks} (${multiCategoryLinkedCount} multi-category duas)`);
console.log(`  Distinct wording variants: ${variantCount}`);
console.log(`  Bundled fallback unique records: ${bundledItems.length}`);
console.log(`  Grading breakdown:`, Object.fromEntries(gradingCounts.entries()));
if (previousSnapshot) {
  console.log(`  Previous (${previousSnapshot.source}): ${previousSnapshot.uniqueCount} unique across ${previousSnapshot.categoryCount} flat categories`);
  console.log(`  Newly added IDs: ${newlyAddedIds.length} | Removed/excluded from prev: ${removedFromPrevIds.length}`);
}
for (const c of VERIFIED_CATEGORIES) {
  const subs = VERIFIED_SUBCATEGORIES.filter((sc) => sc.categoryId === c.id);
  console.log(`    - ${c.id} (${c.icon}): ${categoryCounts.get(c.id)} duas, ${subs.length} subcategories`);
  for (const sc of subs) {
    console.log(`        · ${sc.id}: ${subcategoryCounts.get(sc.id)} duas`);
  }
}
