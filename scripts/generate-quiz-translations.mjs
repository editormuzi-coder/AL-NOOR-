import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const questions = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'public/data/quiz/questions.v1.json'), 'utf8')
);
const quranData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/json/quran.json'), 'utf8'));
const duasData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/json/duas.json'), 'utf8'));
const asmaTsSource = fs.readFileSync(path.join(ROOT, 'src/data/asmaUlHusna.ts'), 'utf8');

function extractAsmaFromTs(source) {
  const items = [];
  const blockRe =
    /\{\s*number:\s*(\d+),\s*arabic:\s*'([^']+)',\s*transliteration:\s*(?:'([^']+)'|"([^"]+)"),\s*enMeaning:\s*(?:'([^']+)'|"([^"]+)"),\s*enExplanation:\s*(?:'([^']+)'|"([^"]+)"),\s*urMeaning:\s*(?:'([^']+)'|"([^"]+)"),\s*urExplanation:\s*(?:'([^']+)'|"([^"]+)"),[\s\S]*?reference:\s*(?:'([^']+)'|"([^"]+)"),\s*\}/g;
  let m;
  while ((m = blockRe.exec(source)) !== null) {
    items.push({
      number: Number(m[1]),
      arabic: m[2],
      transliteration: m[3] || m[4],
      enMeaning: m[5] || m[6],
      enExplanation: m[7] || m[8],
      urMeaning: m[9] || m[10],
      urExplanation: m[11] || m[12],
      reference: m[13] || m[14],
    });
  }
  return items;
}

const asmaList = extractAsmaFromTs(asmaTsSource);
const asmaByTranslit = new Map(asmaList.map((a) => [a.transliteration, a]));
const asmaByEnMeaning = new Map(asmaList.map((a) => [a.enMeaning, a.urMeaning]));

const surahById = new Map(quranData.surahs.map((s) => [s.id, s]));
const duaByTitle = new Map();
for (const d of duasData.items) {
  const title = String(d.title || '').trim();
  if (title && d.titleUr && !duaByTitle.has(title)) {
    duaByTitle.set(title, d);
  }
}

const HIJRI_MAP = {
  Muharram: { ur: 'محرم الحرام', roman: 'Muharram' },
  Safar: { ur: 'صفر المظفر', roman: 'Safar' },
  'Rabi ul Awwal': { ur: 'ربیع الاول', roman: 'Rabi ul Awwal' },
  'Rabi ul Thani': { ur: 'ربیع الثانی', roman: 'Rabi ul Thani' },
  'Jumada al Awwal': { ur: 'جمادی الاولیٰ', roman: 'Jumada al Awwal' },
  'Jumada al Thani': { ur: 'جمادی الثانیہ', roman: 'Jumada al Thani' },
  Rajab: { ur: 'رجب المرجب', roman: 'Rajab' },
  Shaban: { ur: 'شعبان المعظم', roman: 'Shaban' },
  Ramadan: { ur: 'رمضان المبارک', roman: 'Ramadan' },
  Shawwal: { ur: 'شوال المکرم', roman: 'Shawwal' },
  'Dhul Qadah': { ur: 'ذوالقعدہ', roman: 'Dhul Qadah' },
  'Dhul Hijjah': { ur: 'ذوالحجہ', roman: 'Dhul Hijjah' },
};

const ORD_UR = {
  '1st': 'پہلا',
  '2nd': 'دوسرا',
  '3rd': 'تیسرا',
  '4th': 'چوتھا',
  '5th': 'پانچواں',
  '6th': 'چھٹا',
  '7th': 'ساتواں',
  '8th': 'آٹھواں',
  '9th': 'نواں',
  '10th': 'دسواں',
  '11th': 'گیارہواں',
  '12th': 'بارہواں',
};

const ORD_ROMAN = {
  '1st': 'pehla',
  '2nd': 'doosra',
  '3rd': 'teesra',
  '4th': 'chautha',
  '5th': 'paanchwaan',
  '6th': 'chhata',
  '7th': 'saatwaan',
  '8th': 'aathwaan',
  '9th': 'nawaan',
  '10th': 'daswaan',
  '11th': 'gyarahwaan',
  '12th': 'baarahwaan',
};

const outPath = path.join(ROOT, 'public/data/quiz/questions.lang.v1.json');
let existing = {};
if (fs.existsSync(outPath)) {
  try {
    existing = JSON.parse(fs.readFileSync(outPath, 'utf8'));
  } catch {
    existing = {};
  }
}

const results = { ...existing };

function applyDeterministicIfPossible(q) {
  // 1. Hijri ordinal
  let m = q.question.match(/^Which month holds the (\d+\w+) position in the Islamic Hijri lunar calendar\?$/);
  if (m) {
    const ord = m[1];
    const urOpts = q.options.map((o) => HIJRI_MAP[o]?.ur || o);
    const roOpts = q.options.map((o) => HIJRI_MAP[o]?.roman || o);
    const ansName = q.options[q.correctIndex];
    const ansUr = HIJRI_MAP[ansName]?.ur || ansName;
    const ansRo = HIJRI_MAP[ansName]?.roman || ansName;
    return {
      ur: {
        question: `اسلامی ہجری قمری کیلنڈر میں ${ORD_UR[ord] || ord} مہینہ کون سا ہے؟`,
        options: urOpts,
        explanation: `ہجری سال کے بارہ مہینوں میں ${ansUr} ${ORD_UR[ord] || ord} مہینہ ہے۔`,
      },
      roman: {
        question: `Islami Hijri qamari calendar mein ${ORD_ROMAN[ord] || ord} mahina kaun sa hai?`,
        options: roOpts,
        explanation: `Hijri saal ke 12 mahino mein ${ansRo} ${ORD_ROMAN[ord] || ord} mahina hai.`,
      },
    };
  }

  // 2. Hijri next month
  m = q.question.match(/^Which Hijri month comes directly AFTER (.+?) \((.+?)\)\?$/);
  if (m) {
    const prevName = m[1];
    const ar = m[2];
    const prevUr = HIJRI_MAP[prevName]?.ur || prevName;
    const prevRo = HIJRI_MAP[prevName]?.roman || prevName;
    const urOpts = q.options.map((o) => HIJRI_MAP[o]?.ur || o);
    const roOpts = q.options.map((o) => HIJRI_MAP[o]?.roman || o);
    const ansName = q.options[q.correctIndex];
    const ansUr = HIJRI_MAP[ansName]?.ur || ansName;
    const ansRo = HIJRI_MAP[ansName]?.roman || ansName;
    return {
      ur: {
        question: `ہجری کیلنڈر میں ${prevUr} (${ar}) کے فوراً بعد کون سا مہینہ آتا ہے؟`,
        options: urOpts,
        explanation: `اسلامی ہجری سال میں ${prevUr} کے فوراً بعد ${ansUr} کا مہینہ آتا ہے۔`,
      },
      roman: {
        question: `Hijri calendar mein ${prevRo} (${ar}) ke foran baad kaun sa mahina aata hai?`,
        options: roOpts,
        explanation: `Islami Hijri saal mein ${prevRo} ke foran baad ${ansRo} aata hai.`,
      },
    };
  }

  // 3. Madani Surah selection
  m = q.question.match(/^Which of the following chapters is classified as a Madani Surah \(Set (\d+)\)\?$/);
  if (m) {
    const setNo = m[1];
    const urOpts = q.options.map((o) => {
      const om = o.match(/^Surah .+ \(Chapter (\d+)\)$/);
      const s = om ? surahById.get(Number(om[1])) : null;
      return s ? `سورہ ${s.urdu} (سورت نمبر ${s.id})` : o;
    });
    const roOpts = q.options.map((o) => {
      const om = o.match(/^Surah (.+) \(Chapter (\d+)\)$/);
      return om ? `Surah ${om[1]} (Surah ${om[2]})` : o;
    });
    const ansMatch = q.options[q.correctIndex].match(/^Surah (.+) \(Chapter (\d+)\)$/);
    const ansS = ansMatch ? surahById.get(Number(ansMatch[2])) : null;
    return {
      ur: {
        question: `درج ذیل میں سے کون سی سورت مدنی سورتوں میں شمار ہوتی ہے؟ (سیٹ ${setNo})`,
        options: urOpts,
        explanation: ansS
          ? `سورہ ${ansS.urdu} (سورت نمبر ${ansS.id}) کا نزول مدینہ منورہ میں ہوا، جبکہ باقی تین سورتیں مکی ہیں۔`
          : 'درست جواب مدنی سورت ہے جبکہ باقی تین مکی سورتیں ہیں۔',
      },
      roman: {
        question: `Neeche di gayi suraton mein se kaun si Surah Madani hai? (Set ${setNo})`,
        options: roOpts,
        explanation: ansMatch
          ? `Surah ${ansMatch[1]} (Surah ${ansMatch[2]}) Madinah Munawwarah mein nazil hui, jabke baqi teen Makki Suratein hain.`
          : 'Sahi jawab Madani Surah hai jabke baqi teen Makki Suratein hain.',
      },
    };
  }

  // 4. Sajdah at-Tilawah
  m = q.question.match(/^Which verse location marks a Sajdah at-Tilawah \(prostration of recitation\) in Juz (\d+) \(Point (\d+)\)\?$/);
  if (m) {
    const juz = m[1];
    const pt = m[2];
    const urOpts = q.options.map((o) => {
      const om = o.match(/^Surah .+ \((\d+):(\d+)\)$/);
      const s = om ? surahById.get(Number(om[1])) : null;
      return s && om ? `سورہ ${s.urdu} (${om[1]}:${om[2]})` : o;
    });
    const roOpts = q.options.map((o) => o);
    const ansMatch = q.options[q.correctIndex].match(/^Surah (.+) \((\d+):(\d+)\)$/);
    const ansS = ansMatch ? surahById.get(Number(ansMatch[2])) : null;
    return {
      ur: {
        question: `پارہ ${juz} میں سجدۂ تلاوت کا مقام کون سی آیت پر آتا ہے؟ (نقطہ ${pt})`,
        options: urOpts,
        explanation: ansS && ansMatch
          ? `سورہ ${ansS.urdu} کی آیت نمبر ${ansMatch[3]} سجدۂ تلاوت کا مستند مقام ہے۔`
          : 'یہ آیت سجدۂ تلاوت کا مستند مقام ہے۔',
      },
      roman: {
        question: `Para ${juz} mein Sajdah-e-Tilawat ki ayat kaun si hai? (Point ${pt})`,
        options: roOpts,
        explanation: ansMatch
          ? `Surah ${ansMatch[1]} ki ayat number ${ansMatch[3]} Sajdah-e-Tilawat ka muqam hai.`
          : 'Yeh ayat Sajdah-e-Tilawat ka muqam hai.',
      },
    };
  }

  // 5. Asma ul Husna (guaranteed Urdu from asmaUlHusna.ts; roman handled cleanly)
  m = q.question.match(/^In Asma ul Husna, what does Allah's Name "(.+?)" \((.+?)\) signify\?$/);
  if (m) {
    const translit = m[1];
    const arabic = m[2];
    const asma = asmaByTranslit.get(translit);
    if (asma) {
      const urOpts = q.options.map((o) => asmaByEnMeaning.get(o) || o);
      if (new Set(urOpts).size === 4) {
        return {
          _verifiedUr: {
            question: `اسماء الحسنیٰ میں اللہ تعالیٰ کے نام "${translit}" (${arabic}) کا کیا مفہوم ہے؟`,
            options: urOpts,
            explanation: asma.urExplanation,
          },
          _asmaMeta: asma,
        };
      }
    }
  }

  // 6. Dua questions (verified titleUr + ur snippet from duas.json)
  if (q.question.startsWith('Which occasion corresponds to the authentic Dua translated as:')) {
    const ansTitle = q.options[q.correctIndex];
    const d = duaByTitle.get(ansTitle);
    const urOpts = q.options.map((o) => duaByTitle.get(o)?.titleUr || '');
    if (d && urOpts.every(Boolean) && new Set(urOpts).size === 4) {
      const urFull = String(d.ur || '').trim();
      const urSnip = urFull.length > 135 ? `${urFull.slice(0, 132).trim()}...` : urFull;
      return {
        _verifiedUr: {
          question: `کس موقع پر یہ مستند مسنون دعا پڑھی جاتی ہے جس کا ترجمہ ہے: "${urSnip}"؟`,
          options: urOpts,
          explanation: `مستند مسنون دعا (${d.refUr || d.ref}): ${d.ar.slice(0, 80)}${d.ar.length > 80 ? '...' : ''}`,
        },
        _duaMeta: d,
      };
    }
  }

  return null;
}

const needLlm = [];
for (const q of questions) {
  const det = applyDeterministicIfPossible(q);
  if (det && det.ur && det.roman) {
    results[q.id] = det;
    continue;
  }
  const existingItem = results[q.id];
  if (
    existingItem &&
    existingItem.ur?.question &&
    Array.isArray(existingItem.ur?.options) &&
    existingItem.ur.options.length === 4 &&
    existingItem.roman?.question &&
    Array.isArray(existingItem.roman?.options) &&
    existingItem.roman.options.length === 4
  ) {
    if (det?._verifiedUr) {
      existingItem.ur = det._verifiedUr;
    }
    continue;
  }
  needLlm.push({ q, verifiedUr: det?._verifiedUr || null });
}

console.log(`Total questions: ${questions.length}`);
console.log(`Already deterministic/cached: ${questions.length - needLlm.length}`);
console.log(`Remaining for translation: ${needLlm.length}`);

if (needLlm.length > 0) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY missing for remaining quiz translations.');
  }
  const ai = new GoogleGenAI({ apiKey });

  const BATCH_SIZE = 48;
  const batches = [];
  for (let i = 0; i < needLlm.length; i += BATCH_SIZE) {
    batches.push(needLlm.slice(i, i + BATCH_SIZE));
  }

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        urQuestion: { type: Type.STRING },
        urOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
        urExplanation: { type: Type.STRING },
        romanQuestion: { type: Type.STRING },
        romanOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
        romanExplanation: { type: Type.STRING },
      },
      required: [
        'id',
        'urQuestion',
        'urOptions',
        'urExplanation',
        'romanQuestion',
        'romanOptions',
        'romanExplanation',
      ],
    },
  };

  async function translateBatch(batch, attempt = 1) {
    const payload = batch.map(({ q, verifiedUr }) => ({
      id: q.id,
      category: q.category,
      question: q.question,
      options: q.options,
      explanation: q.explanation,
      ...(verifiedUr ? { noteUrAlreadyProvided: true } : {}),
    }));

    const prompt = `You are a careful Islamic translator preparing verified quiz questions for Muslims in South Asia.
For each English MCQ object in the input JSON array:
1. Produce accurate, clear, idiomatic Urdu (urQuestion, urOptions[4], urExplanation).
   - Keep exact order of the 4 options! Option index 0..3 MUST correspond 1-to-1 with English options[0..3].
   - Use standard Islamic terms in Urdu: نماز، وضو، روزہ، زکوٰۃ، حج، قرآن، حدیث، صحابی، ﷺ، اللہ تعالیٰ.
   - Preserve any Arabic phrases/numbers/references cleanly.
2. Produce clear, natural South Asian Roman English / Roman Urdu (romanQuestion, romanOptions[4], romanExplanation) written in Latin letters — readable by ordinary Urdu/English speakers (example style: "Quran-e-Majeed ki sab se badi Surah kaun si hai?", "Sab se pehli Wahi kis ghaar mein nazil hui?", "Hira", "Thawr", "Safah", "Marwah").
   - Keep exact order of the 4 options! Option index 0..3 MUST correspond 1-to-1 with English options[0..3].
   - Never leave options empty, identical, or shifted.
   - Use ﷺ as "(SAW)" or "ﷺ".
3. Output a JSON array with an entry for every single input item preserving the exact "id".

Input:
${JSON.stringify(payload)}`;

    try {
      const resp = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          responseMimeType: 'application/json',
          responseSchema,
          temperature: 0.1,
        },
      });
      const parsed = JSON.parse(resp.text || '[]');
      if (!Array.isArray(parsed) || parsed.length !== batch.length) {
        throw new Error(`Count mismatch: expected ${batch.length}, got ${parsed?.length}`);
      }
      const byId = new Map(parsed.map((item) => [item.id, item]));
      for (const { q, verifiedUr } of batch) {
        const tr = byId.get(q.id);
        if (!tr) throw new Error(`Missing id ${q.id}`);
        const urOpts = verifiedUr ? verifiedUr.options : tr.urOptions.map((s) => String(s).trim());
        const roOpts = tr.romanOptions.map((s) => String(s).trim());
        if (urOpts.length !== 4 || urOpts.some((s) => !s)) {
          throw new Error(`Invalid urOptions for ${q.id}`);
        }
        if (roOpts.length !== 4 || roOpts.some((s) => !s)) {
          throw new Error(`Invalid romanOptions for ${q.id}`);
        }
        if (new Set(roOpts.map((o) => o.toLowerCase())).size !== 4) {
          throw new Error(`Duplicate roman option in ${q.id}: ${JSON.stringify(roOpts)}`);
        }
        results[q.id] = {
          ur: verifiedUr || {
            question: String(tr.urQuestion).trim(),
            options: urOpts,
            explanation: String(tr.urExplanation).trim(),
          },
          roman: {
            question: String(tr.romanQuestion).trim(),
            options: roOpts,
            explanation: String(tr.romanExplanation).trim(),
          },
        };
      }
    } catch (err) {
      if (attempt < 6) {
        const retryMatch = String(err.message || '').match(/retry in (\d+(?:\.\d+)?)s/i);
        const waitMs = retryMatch ? Math.ceil(Number(retryMatch[1]) * 1000) + 2500 : 5000 * attempt;
        console.warn(`Retry batch (attempt ${attempt + 1}) waiting ${Math.round(waitMs / 1000)}s`);
        await new Promise((r) => setTimeout(r, waitMs));
        return translateBatch(batch, attempt + 1);
      }
      throw err;
    }
  }

  for (let idx = 0; idx < batches.length; idx += 1) {
    await translateBatch(batches[idx]);
    fs.writeFileSync(outPath, JSON.stringify(results), 'utf8');
    console.log(`Batch ${idx + 1}/${batches.length} saved (${Object.keys(results).length}/${questions.length})`);
    if (idx + 1 < batches.length) {
      await new Promise((r) => setTimeout(r, 4400));
    }
  }
}

// Final strict audit across all 1098 questions
const finalMap = {};
let missing = 0;
let badOpts = 0;
for (const q of questions) {
  const entry = results[q.id];
  if (!entry || !entry.ur || !entry.roman) {
    missing += 1;
    continue;
  }
  if (
    !entry.ur.question ||
    !Array.isArray(entry.ur.options) ||
    entry.ur.options.length !== 4 ||
    entry.ur.options.some((o) => !o) ||
    !entry.ur.explanation ||
    !entry.roman.question ||
    !Array.isArray(entry.roman.options) ||
    entry.roman.options.length !== 4 ||
    entry.roman.options.some((o) => !o) ||
    !entry.roman.explanation
  ) {
    badOpts += 1;
    continue;
  }
  finalMap[q.id] = entry;
}

fs.writeFileSync(outPath, JSON.stringify(finalMap), 'utf8');
console.log(`DONE. Verified entries: ${Object.keys(finalMap).length}/${questions.length}. missing=${missing}, badOpts=${badOpts}`);
if (missing > 0 || badOpts > 0) {
  process.exit(1);
}
