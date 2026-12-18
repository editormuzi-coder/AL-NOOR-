import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUIZ_PART_1 } from './quiz-sources/part1.mjs';
import { QUIZ_PART_2 } from './quiz-sources/part2.mjs';
import { QUIZ_PART_3 } from './quiz-sources/part3.mjs';
import { QUIZ_PART_4 } from './quiz-sources/part4.mjs';
import { QUIZ_PART_5A } from './quiz-sources/part5a.mjs';
import { QUIZ_PART_5B } from './quiz-sources/part5b.mjs';
import { QUIZ_PART_6A } from './quiz-sources/part6a.mjs';
import { QUIZ_PART_6B } from './quiz-sources/part6b.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed) {
  let s = seed >>> 0 || 1337;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(arr, seedKey) {
  const rng = createRng(hashString(seedKey));
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const VALID_CATEGORIES = [
  'quran',
  'hadith',
  'seerah',
  'history',
  'beliefs',
  'worship',
  'islamic_gk',
  'personalities',
  'months_events',
  'general_islamic',
];
const VALID_SET = new Set(VALID_CATEGORIES);

function makeQuestionObj(tuple, indexHint) {
  const [category, difficulty, question, correct, w1, w2, w3, explanation, reference] = tuple;
  if (!VALID_SET.has(category)) {
    throw new Error(`Invalid category "${category}" on "${question}"`);
  }
  if (difficulty !== 'easy' && difficulty !== 'medium') {
    throw new Error(`Invalid difficulty "${difficulty}" on "${question}"`);
  }
  const rawOptions = [correct, w1, w2, w3].map((s) => String(s).trim());
  const normOptSet = new Set(rawOptions.map((o) => o.toLowerCase()));
  if (normOptSet.size !== 4) {
    throw new Error(`Duplicate option detected in question: "${question}" -> ${JSON.stringify(rawOptions)}`);
  }

  const shuffled = deterministicShuffle(rawOptions, `${category}:${question}`);
  const correctIndex = shuffled.indexOf(rawOptions[0]);
  if (correctIndex < 0 || correctIndex > 3) {
    throw new Error(`Failed to track correctIndex for "${question}"`);
  }

  return {
    id: `q-${category}-${String(indexHint).padStart(4, '0')}`,
    question: String(question).trim(),
    options: shuffled,
    correctIndex,
    category,
    difficulty,
    explanation: String(explanation).trim(),
    reference: String(reference).trim(),
  };
}

const quranData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/json/quran.json'), 'utf8'));
const quranStructure = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/json/quranStructure.json'), 'utf8')
);
const duasData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/json/duas.json'), 'utf8'));
const asmaTsSource = fs.readFileSync(path.join(ROOT, 'src/data/asmaUlHusna.ts'), 'utf8');

function extractAsmaFromTs(source) {
  const items = [];
  const blockRe =
    /\{\s*number:\s*(\d+),\s*arabic:\s*'([^']+)',\s*transliteration:\s*(?:'([^']+)'|"([^"]+)"),\s*enMeaning:\s*(?:'([^']+)'|"([^"]+)"),\s*enExplanation:\s*(?:'([^']+)'|"([^"]+)"),[\s\S]*?reference:\s*(?:'([^']+)'|"([^"]+)"),\s*\}/g;
  let m;
  while ((m = blockRe.exec(source)) !== null) {
    items.push({
      number: Number(m[1]),
      arabic: m[2],
      transliteration: m[3] || m[4],
      enMeaning: m[5] || m[6],
      enExplanation: m[7] || m[8],
      reference: m[9] || m[10],
    });
  }
  return items;
}

const curatedTuples = [
  ...QUIZ_PART_1,
  ...QUIZ_PART_2,
  ...QUIZ_PART_3,
  ...QUIZ_PART_4,
  ...QUIZ_PART_5A,
  ...QUIZ_PART_5B,
  ...QUIZ_PART_6A,
  ...QUIZ_PART_6B,
];

// 1. Quran knowledge from 114 verified Surahs & Sajdah points
const quranGenerated = [];
const surahs = quranData.surahs;
const uniqueMeaningSurahs = [];
const seenMeanings = new Set();
for (const s of surahs) {
  const mk = s.meaning.trim().toLowerCase();
  if (!seenMeanings.has(mk)) {
    seenMeanings.add(mk);
    uniqueMeaningSurahs.push(s);
  }
}

for (let i = 0; i < uniqueMeaningSurahs.length; i += 1) {
  const s = uniqueMeaningSurahs[i];
  const distractors = deterministicShuffle(
    uniqueMeaningSurahs.filter((other) => other.id !== s.id).map((other) => other.meaning),
    `surah-meaning:${s.id}`
  ).slice(0, 3);
  const diff = s.id <= 10 || s.id >= 78 ? 'easy' : 'medium';
  quranGenerated.push([
    'quran',
    diff,
    `What is the English meaning of Surah ${s.name} (${s.arabic}), Chapter ${s.id} of the Holy Quran?`,
    s.meaning,
    ...distractors,
    `Surah ${s.name} is Chapter ${s.id} (${s.type}, ${s.ayahs} verses, Juz ${s.juz}), and its title means "${s.meaning}".`,
    `Quran Chapter ${s.id}`,
  ]);
}

const makkiPool = deterministicShuffle(
  surahs.filter((s) => s.type === 'Makki'),
  'makki-pool'
);
const madaniPool = deterministicShuffle(
  surahs.filter((s) => s.type === 'Madani'),
  'madani-pool'
);

for (let i = 0; i < Math.min(20, madaniPool.length) && i * 3 + 2 < makkiPool.length; i += 1) {
  const target = madaniPool[i];
  const wrongs = [makkiPool[i * 3], makkiPool[i * 3 + 1], makkiPool[i * 3 + 2]];
  quranGenerated.push([
    'quran',
    target.id <= 10 || target.id >= 95 ? 'easy' : 'medium',
    `Which of the following chapters is classified as a Madani Surah (Set ${i + 1})?`,
    `Surah ${target.name} (Chapter ${target.id})`,
    `Surah ${wrongs[0].name} (Chapter ${wrongs[0].id})`,
    `Surah ${wrongs[1].name} (Chapter ${wrongs[1].id})`,
    `Surah ${wrongs[2].name} (Chapter ${wrongs[2].id})`,
    `Surah ${target.name} (${target.meaning}) was revealed primarily in Madinah, whereas the other three are Makki Surahs.`,
    `Quran Chapter ${target.id}`,
  ]);
}

const sajdaSurahs = quranStructure.sajdas;
const surahMap = new Map(surahs.map((s) => [s.id, s]));
const nonSajdaNames = surahs
  .filter((s) => !sajdaSurahs.some((sj) => sj.surah === s.id))
  .map((s) => `Surah ${s.name} (${s.id}:${Math.min(5, s.ayahs)})`);

for (let i = 0; i < sajdaSurahs.length; i += 1) {
  const sj = sajdaSurahs[i];
  const sm = surahMap.get(sj.surah);
  if (!sm) continue;
  const wrongs = deterministicShuffle(nonSajdaNames, `sajdah:${sj.surah}:${sj.ayah}`).slice(0, 3);
  quranGenerated.push([
    'quran',
    'medium',
    `Which verse location marks a Sajdah at-Tilawah (prostration of recitation) in Juz ${sm.juz} (Point ${i + 1})?`,
    `Surah ${sm.name} (${sj.surah}:${sj.ayah})`,
    ...wrongs,
    `Surah ${sm.name} verse ${sj.ayah} is an established location of Sajdah at-Tilawah.`,
    `Quran ${sj.surah}:${sj.ayah}`,
  ]);
}

// 2. Asma ul Husna verified questions -> beliefs + islamic_gk
const asmaItems = extractAsmaFromTs(asmaTsSource);
const uniqueAsmaMeanings = new Set();
const asmaClean = asmaItems.filter((a) => {
  const key = a.enMeaning.toLowerCase();
  if (uniqueAsmaMeanings.has(key)) return false;
  uniqueAsmaMeanings.add(key);
  return true;
});

const asmaGenerated = [];
for (let i = 0; i < asmaClean.length; i += 1) {
  const a = asmaClean[i];
  const wrongs = deterministicShuffle(
    asmaClean.filter((o) => o.number !== a.number).map((o) => o.enMeaning),
    `asma:${a.number}`
  ).slice(0, 3);
  const targetCategory = i < 58 ? 'beliefs' : 'islamic_gk';
  const diff = a.number <= 25 || a.number >= 90 ? 'easy' : 'medium';
  asmaGenerated.push([
    targetCategory,
    diff,
    `In Asma ul Husna, what does Allah's Name "${a.transliteration}" (${a.arabic}) signify?`,
    a.enMeaning,
    ...wrongs,
    a.enExplanation,
    a.reference,
  ]);
}

// 3. Verified Masnoon Duas from duas.json -> general_islamic + worship
const duaGenerated = [];
const cleanDuas = [];
const seenDuaTitles = new Set();
const seenDuaSnippets = new Set();
for (const d of duasData.items) {
  const title = String(d.title || '').trim();
  const norm = title.toLowerCase();
  const enText = String(d.en || '').trim();
  if (
    !title ||
    !d.ref ||
    !enText ||
    seenDuaTitles.has(norm) ||
    title.length < 5 ||
    title.length > 68
  ) {
    continue;
  }
  const snippet = enText.length > 92 ? `${enText.slice(0, 89).trim()}...` : enText;
  const snipNorm = snippet.toLowerCase();
  if (seenDuaSnippets.has(snipNorm)) continue;
  seenDuaTitles.add(norm);
  seenDuaSnippets.add(snipNorm);
  cleanDuas.push({ ...d, title, snippet });
}

for (let i = 0; i < cleanDuas.length; i += 1) {
  const d = cleanDuas[i];
  const wrongs = deterministicShuffle(
    cleanDuas.filter((x) => x.id !== d.id).map((x) => x.title),
    `dua:${d.id}`
  ).slice(0, 3);
  const cat =
    d.category === 'salah-wudu' || d.category === 'after-salah' || d.category === 'travel-hajj'
      ? 'worship'
      : 'general_islamic';
  duaGenerated.push([
    cat,
    i < 55 ? 'easy' : 'medium',
    `Which occasion corresponds to the authentic Dua translated as: "${d.snippet}"?`,
    d.title,
    ...wrongs,
    `Authentic Prophetic supplication (${d.ref}): ${d.ar.slice(0, 75)}${d.ar.length > 75 ? '...' : ''}`,
    d.ref,
  ]);
}

// 4. Hijri Months ordinal & sequence verified questions -> months_events
const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi ul Awwal',
  'Rabi ul Thani',
  'Jumada al Awwal',
  'Jumada al Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul Qadah',
  'Dhul Hijjah',
];
const HIJRI_AR = [
  'مُحَرَّم',
  'صَفَر',
  'رَبِيعُ الْأَوَّل',
  'رَبِيعُ الثَّانِي',
  'جُمَادَى الْأُولَى',
  'جُمَادَى الثَّانِيَة',
  'رَجَب',
  'شَعْبَان',
  'رَمَضَان',
  'شَوَّال',
  'ذُو الْقَعْدَة',
  'ذُو الْحِجَّة',
];

const monthsGenerated = [];
for (let i = 0; i < HIJRI_MONTHS.length; i += 1) {
  const mName = HIJRI_MONTHS[i];
  const ord = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'][i];
  const wrongs = deterministicShuffle(
    HIJRI_MONTHS.filter((x) => x !== mName),
    `hijri-ord:${i}`
  ).slice(0, 3);
  monthsGenerated.push([
    'months_events',
    i === 0 || i === 8 || i === 9 || i === 11 ? 'easy' : 'medium',
    `Which month holds the ${ord} position in the Islamic Hijri lunar calendar?`,
    mName,
    ...wrongs,
    `${mName} (${HIJRI_AR[i]}) is the ${ord} month of the twelve-month Hijri calendar.`,
    'Islamic Hijri Calendar Order',
  ]);

  const nextIdx = (i + 1) % 12;
  const nextName = HIJRI_MONTHS[nextIdx];
  const nextWrongs = deterministicShuffle(
    HIJRI_MONTHS.filter((x) => x !== nextName && x !== mName),
    `hijri-next:${i}`
  ).slice(0, 3);
  monthsGenerated.push([
    'months_events',
    'easy',
    `Which Hijri month comes directly AFTER ${mName} (${HIJRI_AR[i]})?`,
    nextName,
    ...nextWrongs,
    `In the Hijri year, ${nextName} immediately follows ${mName}.`,
    'Islamic Hijri Calendar',
  ]);
}

const allTuples = [
  ...curatedTuples,
  ...quranGenerated,
  ...asmaGenerated,
  ...duaGenerated,
  ...monthsGenerated,
];

const seenQuestions = new Set();
const catCounters = Object.fromEntries(VALID_CATEGORIES.map((c) => [c, 0]));
const compiled = [];

for (const tuple of allTuples) {
  const normStem = String(tuple[2]).trim().toLowerCase().replace(/\s+/g, ' ');
  if (seenQuestions.has(normStem)) {
    continue;
  }
  seenQuestions.add(normStem);
  catCounters[tuple[0]] += 1;
  compiled.push(makeQuestionObj(tuple, catCounters[tuple[0]]));
}

console.log('Compiled question counts per category:');
for (const c of VALID_CATEGORIES) {
  const easyCount = compiled.filter((q) => q.category === c && q.difficulty === 'easy').length;
  const medCount = compiled.filter((q) => q.category === c && q.difficulty === 'medium').length;
  console.log(`  ${c.padEnd(18)} total=${String(catCounters[c]).padStart(3)}  easy=${String(easyCount).padStart(3)}  medium=${String(medCount).padStart(3)}`);
}
console.log(`TOTAL COMPILED: ${compiled.length}`);

const outDir = path.join(ROOT, 'public/data/quiz');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'questions.v1.json'), JSON.stringify(compiled), 'utf8');
fs.writeFileSync(
  path.join(outDir, 'manifest.json'),
  JSON.stringify(
    {
      version: 1,
      totalQuestions: compiled.length,
      packs: [
        {
          id: 'v1',
          url: '/data/quiz/questions.v1.json',
          count: compiled.length,
        },
      ],
    },
    null,
    2
  ),
  'utf8'
);
