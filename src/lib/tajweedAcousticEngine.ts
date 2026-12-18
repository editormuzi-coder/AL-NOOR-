export type TajweedWordStatus =
  | 'correct'
  | 'needs_improvement'
  | 'incorrect'
  | 'possible_mistake'
  | 'unable_to_assess';

export type TajweedIssueType =
  | 'none'
  | 'pronunciation_makhraj'
  | 'tajweed_rule'
  | 'duration_timing'
  | 'audio_quality';

export type TajweedRuleCategory =
  | 'Makharij al-Huruf'
  | 'Sifaat al-Huruf'
  | 'Noon Sakinah & Tanween'
  | 'Meem Sakinah'
  | 'Madd'
  | 'Ghunnah'
  | 'Ikhfa'
  | 'Idgham'
  | 'Iqlab'
  | 'Qalqalah'
  | 'Tafkheem & Tarqeeq'
  | 'Laam & Raa'
  | 'Waqf & Ibtida'
  | 'Harakat & Articulation'
  | 'Audio Quality';

export interface TajweedWordAssessment {
  index: number;
  word: string;
  heardWord?: string;
  startSec?: number;
  endSec?: number;
  timestampLabel?: string;
  confidence?: number;
  status: TajweedWordStatus;
  issueType: TajweedIssueType;
  ruleCategory?: string;
  ruleName?: string;
  ruleNameUr?: string;
  affectedLetter?: string;
  mistake?: string;
  mistakeUr?: string;
  correction?: string;
  correctionUr?: string;
  practiceGuidance?: string;
  practiceGuidanceUr?: string;
}

export interface TajweedAnalysisResult {
  verseAlignment: 'matched' | 'partial' | 'mismatch' | 'unclear';
  audioQuality: 'good' | 'noisy' | 'too_quiet' | 'unclear';
  transcribedArabicHeard?: string;
  recitationPace?: 'measured' | 'rushed' | 'slow' | 'unclear';
  recitationStyleDetected?: 'tahqiq' | 'tadwir' | 'hadr' | 'unclear';
  estimatedHarakahMs?: number;
  overallAssessment: string;
  overallAssessmentUr: string;
  summaryNote: string;
  summaryNoteUr: string;
  pronunciationSummary?: string;
  pronunciationSummaryUr?: string;
  makharijSummary?: string;
  makharijSummaryUr?: string;
  tajweedSummary?: string;
  tajweedSummaryUr?: string;
  matchedWordsRatio?: number;
  correctCount: number;
  needsImprovementCount: number;
  incorrectCount: number;
  possibleMistakeCount: number;
  unableToAssessCount: number;
  needsTeacherReview?: boolean;
  engineMode?: 'on-device-onnx' | 'local-server-onnx' | 'acoustic-dsp-fallback';
  modelName?: string;
  inferenceDurationMs?: number;
  words: TajweedWordAssessment[];
  rulesEvaluated: string[];
  recommendedPractice: string[];
  recommendedPracticeUr: string[];
  analyzedAt: number;
}

export interface VerseStudyRule {
  word: string;
  category: TajweedRuleCategory;
  rule: string;
  ruleUr: string;
  ruleAr?: string;
  tip: string;
  tipUr: string;
  tipAr?: string;
}

export interface AudioMetrics {
  durationSec: number;
  peakAmplitude: number;
  rmsLevel: number;
  noiseFloorRms: number;
  estimatedSnrDb: number;
  speechRatio: number;
  activeSegmentCount: number;
  sampleRateHz: number;
  clipped: boolean;
  preprocessedToWav: boolean;
  decodedSuccessfully?: boolean;
}

// Compatibility types referenced by IndexedDB storage / academy helpers
export type PracticeAssessmentStatus =
  | 'correct'
  | 'needs_practice'
  | 'possible_issue'
  | 'unable_to_assess';

export interface PracticeAssessmentResult {
  status: PracticeAssessmentStatus;
  confidence: number;
  audioQuality?: TajweedAnalysisResult['audioQuality'];
  needsTeacherReview: boolean;
  observedSoundEn: string;
  observedSoundUr: string;
  observedSoundAr?: string;
  feedbackEn: string;
  feedbackUr: string;
  feedbackAr?: string;
  howToFixEn: string;
  howToFixUr: string;
  howToFixAr?: string;
}

export interface CategoryBreakdownItem {
  categoryId: string;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  status: 'strong' | 'needs_practice' | 'uncertain' | 'not_tested';
  correctHits: number;
  mistakeHits: number;
  exerciseSuggestionEn: string;
  exerciseSuggestionUr: string;
  exerciseSuggestionAr: string;
}

export interface PassageResultItem {
  passageId: string;
  surahId: number;
  surahName: string;
  surahNameUr: string;
  surahNameAr: string;
  ayahNum: number;
  recordingId: string;
  analysis: TajweedAnalysisResult;
}

export interface SelfAssessmentReport {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  createdAt: number;
  totalPassages: number;
  passagesAttempted: number;
  scorePendingReview: boolean;
  scorePercent: number;
  totalWords: number;
  correctWords: number;
  correctCount: number;
  mistakeWords: number;
  errorCount: number;
  uncertainWords: number;
  uncertainCount: number;
  unassessableCount: number;
  overallSummaryEn: string;
  overallSummaryUr: string;
  overallSummaryAr?: string;
  weakCategories: string[];
  recommendedLessons: string[];
  recommendedLessonIds: string[];
  needsTeacherReviewPassages: string[];
  categoryBreakdown: CategoryBreakdownItem[];
  passageResults: PassageResultItem[];
  passages: Array<{
    passageId: string;
    surahId: number;
    surahName: string;
    ayahNum: number;
    recordingId: string;
    analysis: TajweedAnalysisResult;
  }>;
}

const STANDALONE_MUSHAF_MARK_TOKEN_RE =
  /^[\s\u0610-\u0615\u066D\u06D6-\u06ED\u08D5-\u08E2\uE01A-\uE022\uFEFF\u200B-\u200F]+$/;

export function splitQuranWords(verseAr: string): string[] {
  const rawTokens = (verseAr ?? '').trim().split(/\s+/).filter(Boolean);
  const words: string[] = [];
  for (const token of rawTokens) {
    if (STANDALONE_MUSHAF_MARK_TOKEN_RE.test(token)) {
      if (words.length > 0) {
        words[words.length - 1] = `${words[words.length - 1]} ${token}`;
      }
      continue;
    }
    words.push(token);
  }
  return words;
}

export const stripArabicDiacritics = (text: string): string =>
  (text || '').replace(
    /[\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\uE01A-\uE022\uFEFF\u200B-\u200F]/g,
    ''
  );

export function normalizeArabicWordSkeleton(raw: string): string {
  return stripArabicDiacritics(raw)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/ی/g, 'ي')
    .replace(/[^ابتثجحخدذرزسشصضطظعغفقكلمنهويء]/g, '');
}

/**
 * Normalizes Arabic text retaining IndoPak dagger-alif expansion where Whisper writes full Alif.
 */
export function normalizeQuranScriptForComparison(raw: string): string {
  const expanded = (raw || '')
    .replace(/\u0670/g, 'ا')
    .replace(/\u0671/g, 'ا');
  return normalizeArabicWordSkeleton(expanded);
}

function normalizeHarakatForComparison(raw: string): string {
  return (raw || '')
    .replace(/[\u0610-\u061A\u0640\u06D6-\u06ED\u08D3-\u08FF\uE01A-\uE022\uFEFF\u200B-\u200F]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/\u0670/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\u06E1/g, '\u0652');
}

export function detectExpectedVerseRules(verseAr: string): VerseStudyRule[] {
  const words = splitQuranWords(verseAr);
  const rules: VerseStudyRule[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: VerseStudyRule) => {
    const key = `${item.word}|${item.rule}`;
    if (seen.has(key)) return;
    seen.add(key);
    rules.push(item);
  };

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const nextWord = words[i + 1] ?? '';
    const nextBare = stripArabicDiacritics(nextWord);
    const bare = stripArabicDiacritics(word);

    // 1. Ghunnah on Noon / Meem Mushaddadah
    if (/[نم]ّ/.test(word)) {
      pushUnique({
        word,
        category: 'Ghunnah',
        rule: 'Ghunnah (Noon/Meem Mushaddadah)',
        ruleUr: 'غنہ (مشدد نون/میم)',
        tip: 'Hold nasal resonance (Ghunnah) on Noon/Meem Mushaddadah for 2 harakat.',
        tipUr: 'نون یا میم مشدد پر ناک میں آواز (غنہ) دو حرکات تک برقرار رکھیں۔',
      });
    }

    // 2. Noon Sakinah / Tanween across word boundary or inside word
    const hasTanween = /[\u064B\u064C\u064D]/.test(word);
    const wordWithoutStops = word.replace(/[\u06D6-\u06ED\s]+$/g, '');
    const endsWithNoonSakin = /ن[\u0652\u06E1]$/.test(wordWithoutStops);
    if (hasTanween || endsWithNoonSakin) {
      const nextFirst = nextBare.charAt(0);
      if (nextFirst && /^[ءأإآهعحغخ]$/.test(nextFirst)) {
        pushUnique({
          word: nextWord ? `${word} ${nextWord}` : word,
          category: 'Noon Sakinah & Tanween',
          rule: 'Izhar Halqi',
          ruleUr: 'اظہارِ حلقی',
          tip: 'Pronounce Noon Sakinah / Tanween clearly from its Makhraj without nasal stretching before throat letters.',
          tipUr: 'حروفِ حلقی سے پہلے نون ساکن یا تنوین کو بغیر غنہ کے واضح ادا کریں۔',
        });
      } else if (nextFirst === 'ب') {
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Iqlab',
          rule: 'Iqlab',
          ruleUr: 'اقلاب',
          tip: 'Convert Noon Sakinah / Tanween into a light hidden Meem with 2-count Ghunnah before Baa.',
          tipUr: 'ب سے پہلے نون ساکن یا تنوین کو میم میں بدل کر دو حرکات غنہ کے ساتھ ادا کریں۔',
        });
      } else if (nextFirst && /^[يرملون]$/.test(nextFirst)) {
        const withGhunnah = /^[ينمو]$/.test(nextFirst);
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Idgham',
          rule: withGhunnah ? 'Idgham with Ghunnah' : 'Idgham without Ghunnah',
          ruleUr: withGhunnah ? 'ادغام مع الغنہ' : 'ادغام بلا غنہ',
          tip: withGhunnah
            ? 'Merge Noon Sakinah / Tanween into the next letter with a 2-count nasal Ghunnah.'
            : 'Merge completely into Lam/Raa cleanly without nasalization.',
          tipUr: withGhunnah
            ? 'نون ساکن یا تنوین کو اگلے حرف میں دو حرکات غنہ کے ساتھ ملائیں۔'
            : 'لام یا را میں بغیر غنہ کے مکمل ادغام کریں۔',
        });
      } else if (nextFirst) {
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Ikhfa',
          rule: 'Ikhfa Haqiqi',
          ruleUr: 'اخفائے حقیقی',
          tip: 'Conceal Noon Sakinah / Tanween softly near the Makhraj of the next letter with 2-count Ghunnah.',
          tipUr: 'نون ساکن یا تنوین کو اگلے حرف کے مخرج کے قریب دو حرکات غنہ کے ساتھ چھپا کر پڑھیں۔',
        });
      }
    } else if (/ن[\u0652\u06E1][تثججدذزسشصضطظفقكک]/.test(word)) {
      pushUnique({
        word,
        category: 'Ikhfa',
        rule: 'Ikhfa Haqiqi',
        ruleUr: 'اخفائے حقیقی',
        tip: 'Maintain soft concealment and 2-count Ghunnah on Noon Sakinah before the Ikhfa letter.',
        tipUr: 'حرفِ اخفاء سے پہلے نون ساکن میں دو حرکات غنہ کے ساتھ اخفاء کریں۔',
      });
    }

    // 3. Meem Sakinah rules
    if (/م[\u0652\u06E1]$/.test(wordWithoutStops) && nextBare) {
      const nextFirst = nextBare.charAt(0);
      if (nextFirst === 'ب') {
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Meem Sakinah',
          rule: 'Ikhfa Shafawi',
          ruleUr: 'اخفائے شفوی',
          tip: 'Conceal Meem Sakinah softly with 2-count Ghunnah before Baa without clamping lips tightly.',
          tipUr: 'ب سے پہلے میم ساکن کو ہونٹ ہلکے ملا کر دو حرکات غنہ کے ساتھ ادا کریں۔',
        });
      } else if (nextFirst === 'م') {
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Meem Sakinah',
          rule: 'Idgham Shafawi',
          ruleUr: 'ادغامِ شفوی',
          tip: 'Merge the two Meems smoothly with a 2-count Ghunnah.',
          tipUr: 'دونوں میم کو دو حرکات غنہ کے ساتھ ملا کر پڑھیں۔',
        });
      } else {
        pushUnique({
          word: `${word} ${nextWord}`,
          category: 'Meem Sakinah',
          rule: 'Izhar Shafawi',
          ruleUr: 'اظہارِ شفوی',
          tip: 'Close lips cleanly for Meem Sakinah and pronounce it clearly without nasal stretching.',
          tipUr: 'میم ساکن کو ہونٹ ملا کر واضح ادا کریں اور غنہ نہ کھینچیں۔',
        });
      }
    }

    // 4. Qalqalah
    if (/[قطبجد][\u0652\u06E1]/.test(word) || (i === words.length - 1 && /[قطبجد]$/.test(bare))) {
      pushUnique({
        word,
        category: 'Qalqalah',
        rule: i === words.length - 1 ? 'Qalqalah Kubra (At Stop)' : 'Qalqalah Sughra',
        ruleUr: i === words.length - 1 ? 'قلقلہ کبریٰ (وقف پر)' : 'قلقلہ صغریٰ',
        tip: 'Release the Qalqalah letter (ق ط ب ج د) with a clean echoing bounce without adding a vowel.',
        tipUr: 'حرفِ قلقلہ (ق ط ب ج د) پر حرکت دیے بغیر واضح گونج/اچھال ادا کریں۔',
      });
    }

    // 5. Madd rules
    if (/\u0653/.test(word)) {
      const hasInternalHamza = /[ءأإؤئ]/.test(word);
      const nextStartsHamza = /^[ءأإآ]/.test(nextBare);
      const hasShaddahAfter = /\u0653[^\s]*\u0651/.test(word);
      pushUnique({
        word,
        category: 'Madd',
        rule: hasShaddahAfter
          ? 'Madd Lazim (6 counts)'
          : hasInternalHamza
            ? 'Madd Wajib Muttasil (4–5 counts)'
            : nextStartsHamza
              ? 'Madd Jaiz Munfasil (4–5 counts)'
              : 'Madd Far’i (4–5 counts)',
        ruleUr: hasShaddahAfter
          ? 'مدِ لازم (۶ حرکات)'
          : hasInternalHamza
            ? 'مدِ واجب متصل (۴ تا ۵ حرکات)'
            : nextStartsHamza
              ? 'مدِ منفصل (۴ تا ۵ حرکات)'
              : 'مدِ فرعی (۴ تا ۵ حرکات)',
        tip: 'Sustain the Madd elongation steadily for its required harakat count without pitch drop.',
        tipUr: 'مد کو اس کی مقررہ حرکات تک یکساں آواز کے ساتھ کھینچیں۔',
      });
    } else if (/[\u0670]|[\u064E]ا|[\u064F]و[\u0652\u06E1]?|[\u0650][يی][\u0652\u06E1]?/.test(word)) {
      pushUnique({
        word,
        category: 'Madd',
        rule: 'Madd Tabee’i (2 counts)',
        ruleUr: 'مدِ طبیعی (۲ حرکات)',
        tip: 'Maintain the natural 2-count elongation evenly—neither rushed nor over-stretched.',
        tipUr: 'مدِ اصلی/طبیعی کو دو حرکات کے برابر متوازن رکھیں۔',
      });
    }

    // 6. Lafz al-Jalalah & Tafkheem / Raa
    if (/[اٱ]?لل[\u064E-\u0652\u0670\u0651]+ه/.test(word)) {
      const prevEndsKasra = i > 0 && /[\u0650]$/.test(words[i - 1]);
      pushUnique({
        word,
        category: 'Laam & Raa',
        rule: prevEndsKasra
          ? 'Tarqeeq of Lafz al-Jalalah (Light Lam)'
          : 'Tafkheem of Lafz al-Jalalah (Heavy Lam)',
        ruleUr: prevEndsKasra
          ? 'لفظِ اللہ کا باریک لام (ترقیق)'
          : 'لفظِ اللہ کا پُر لام (تفخیم)',
        tip: prevEndsKasra
          ? 'Pronounce Lam in Allah lightly (Tarqeeq) because it is preceded by a Kasra.'
          : 'Pronounce Lam in Allah with a full, heavy tongue elevation (Tafkheem).',
        tipUr: prevEndsKasra
          ? 'ماقبل زیر کی وجہ سے لفظِ اللہ کا لام باریک ادا کریں۔'
          : 'لفظِ اللہ کا لام زبان کی جڑ اٹھا کر پُر (موٹا) ادا کریں۔',
      });
    } else if (/[خصضغطظق]/.test(bare)) {
      pushUnique({
        word,
        category: 'Tafkheem & Tarqeeq',
        rule: 'Isti’la / Tafkheem',
        ruleUr: 'تفخیم (حروفِ مستعلیہ)',
        tip: 'Elevate the back of the tongue for full-mouth heaviness on Isti‘la letters (خ ص ض غ ط ظ ق).',
        tipUr: 'حروفِ مستعلیہ (خ ص ض غ ط ظ ق) کو پُر اور موٹا ادا کریں۔',
      });
    }

    if (/ر/.test(bare)) {
      const heavyRaa = /ر[\u064E\u064F]/.test(word);
      const lightRaa = /ر[\u0650]/.test(word);
      if (heavyRaa || lightRaa) {
        pushUnique({
          word,
          category: 'Laam & Raa',
          rule: heavyRaa ? 'Raa Mufakhamah (Heavy Raa)' : 'Raa Muraqqaqah (Light Raa)',
          ruleUr: heavyRaa ? 'رائے مفخمہ (پُر را)' : 'رائے مرققہ (باریک را)',
          tip: heavyRaa
            ? 'Articulate Raa with Tafkheem (full mouth) on Fatha/Damma.'
            : 'Keep Raa light and flat on Kasra without heaviness.',
          tipUr: heavyRaa
            ? 'زبر یا پیش کی وجہ سے را کو پُر ادا کریں۔'
            : 'زیر کی وجہ سے را کو باریک ادا کریں۔',
        });
      }
    }

    // 7. Waqf markers
    if (/[\u06D6-\u06DC\u06EA-\u06EC]/.test(word)) {
      pushUnique({
        word,
        category: 'Waqf & Ibtida',
        rule: 'Waqf (Stop Sign)',
        ruleUr: 'وقف کی علامت',
        tip: 'Observe the Mushaf stop mark cleanly, applying sukoon/Qalqalah/Madd Arid if stopping.',
        tipUr: 'وقف کی علامت کے مطابق ٹھہراؤ، سکون یا مدِ عارض کا خیال رکھیں۔',
      });
    }
  }

  return rules;
}

// ---------------------------------------------------------------------------
// Acoustic Signal Analysis (16 kHz PCM DSP)
// ---------------------------------------------------------------------------
export interface PcmFrameFeature {
  timeSec: number;
  rms: number;
  zcr: number;
  lowRatio: number; // ~240-380 Hz (nasal Ghunnah & fundamental voicing resonance)
  midLowRatio: number; // ~850-1200 Hz (Tafkheem / pharyngealized warmth)
  midHighRatio: number; // ~1700-2300 Hz (Tarqeeq / fronted clarity)
  highRatio: number; // ~3600-6000 Hz (Safir & Hams frication)
  harmonicity: number; // 0..1 normalized pitch periodicity
  active: boolean;
}

export interface PcmSignalProfile {
  metrics: AudioMetrics;
  frames: PcmFrameFeature[];
  frameStepSec: number;
  firstActiveFrame: number;
  lastActiveFrame: number;
}

function goertzelMagnitudeSq(
  samples: Float32Array,
  start: number,
  len: number,
  targetHz: number,
  sampleRate: number
): number {
  const k = Math.round((len * targetHz) / sampleRate);
  const w = (2 * Math.PI * k) / len;
  const coeff = 2 * Math.cos(w);
  let s1 = 0;
  let s2 = 0;
  const end = start + len;
  for (let i = start; i < end; i += 1) {
    const s0 = samples[i] + coeff * s1 - s2;
    s2 = s1;
    s1 = s0;
  }
  return Math.max(0, s1 * s1 + s2 * s2 - coeff * s1 * s2);
}

function estimateHarmonicity(samples: Float32Array, start: number, len: number, sampleRate: number): number {
  const minLag = Math.max(20, Math.floor(sampleRate / 340)); // ~340 Hz
  const maxLag = Math.min(len - 4, Math.floor(sampleRate / 75)); // ~75 Hz
  if (maxLag <= minLag) return 0;

  let energy0 = 0;
  for (let i = start; i < start + len; i += 1) {
    energy0 += samples[i] * samples[i];
  }
  if (energy0 < 1e-8) return 0;

  let bestCorr = 0;
  for (let lag = minLag; lag <= maxLag; lag += 2) {
    let cross = 0;
    let energyLag = 0;
    const limit = start + len - lag;
    for (let i = start; i < limit; i += 1) {
      const a = samples[i];
      const b = samples[i + lag];
      cross += a * b;
      energyLag += b * b;
    }
    const denom = Math.sqrt(energy0 * Math.max(1e-9, energyLag));
    const norm = cross / denom;
    if (norm > bestCorr) bestCorr = norm;
  }
  return Math.max(0, Math.min(1, bestCorr));
}

export function extractPcmSignalProfile(
  samples16k: Float32Array,
  sampleRate = 16000
): PcmSignalProfile {
  const frameLen = Math.max(160, Math.floor(sampleRate * 0.02)); // 20ms
  const frameStepSec = frameLen / sampleRate;
  const durationSec = Number((samples16k.length / sampleRate).toFixed(2));

  let globalPeak = 0;
  let totalSq = 0;
  let saturatedCount = 0;
  for (let i = 0; i < samples16k.length; i += 1) {
    const abs = Math.abs(samples16k[i]);
    if (abs > globalPeak) globalPeak = abs;
    if (abs >= 0.996) saturatedCount += 1;
    totalSq += samples16k[i] * samples16k[i];
  }
  const globalRms = Math.sqrt(totalSq / Math.max(1, samples16k.length));
  const clipped = saturatedCount / Math.max(1, samples16k.length) >= 0.008;

  const rawRms: number[] = [];
  for (let start = 0; start + frameLen <= samples16k.length; start += frameLen) {
    let sq = 0;
    for (let i = start; i < start + frameLen; i += 1) {
      sq += samples16k[i] * samples16k[i];
    }
    rawRms.push(Math.sqrt(sq / frameLen));
  }

  const sortedRms = [...rawRms].sort((a, b) => a - b);
  const lowPctRms = sortedRms[Math.floor(sortedRms.length * 0.05)] ?? 0.001;
  const p10Rms = sortedRms[Math.floor(sortedRms.length * 0.1)] ?? 0.001;
  // Uninterrupted short utterances have high p10 RMS because there are few breath pauses;
  // anchor noiseFloorRms to the quietest 5% capped gently when global signal is clean speech.
  const noiseFloorRms = Math.min(lowPctRms, p10Rms);
  const estimatedSnrDb =
    noiseFloorRms > 1e-6
      ? Math.max(0, Math.round(20 * Math.log10(Math.max(globalRms, 1e-6) / noiseFloorRms)))
      : globalRms > 0.01
        ? 30
        : 0;
  const activeThresh = Math.max(0.0085, Math.min(noiseFloorRms * 2.25, 0.035));

  const frames: PcmFrameFeature[] = [];
  let activeFrames = 0;
  let activeSegmentCount = 0;
  let inSpeech = false;
  let firstActiveFrame = -1;
  let lastActiveFrame = -1;

  for (let fIdx = 0; fIdx < rawRms.length; fIdx += 1) {
    const start = fIdx * frameLen;
    const rms = rawRms[fIdx];
    const active = rms >= activeThresh;
    if (active) {
      activeFrames += 1;
      if (firstActiveFrame === -1) firstActiveFrame = fIdx;
      lastActiveFrame = fIdx;
    }
    if (active && !inSpeech) {
      activeSegmentCount += 1;
      inSpeech = true;
    } else if (!active && inSpeech) {
      inSpeech = false;
    }

    let zc = 0;
    for (let i = start + 1; i < start + frameLen; i += 1) {
      if ((samples16k[i] >= 0) !== (samples16k[i - 1] >= 0)) zc += 1;
    }
    const zcr = zc / frameLen;

    let lowRatio = 0;
    let midLowRatio = 0;
    let midHighRatio = 0;
    let highRatio = 0;
    let harmonicity = 0;

    if (active) {
      const e260 = goertzelMagnitudeSq(samples16k, start, frameLen, 260, sampleRate);
      const e360 = goertzelMagnitudeSq(samples16k, start, frameLen, 360, sampleRate);
      const e950 = goertzelMagnitudeSq(samples16k, start, frameLen, 950, sampleRate);
      const e1150 = goertzelMagnitudeSq(samples16k, start, frameLen, 1150, sampleRate);
      const e1850 = goertzelMagnitudeSq(samples16k, start, frameLen, 1850, sampleRate);
      const e2200 = goertzelMagnitudeSq(samples16k, start, frameLen, 2200, sampleRate);
      const e3800 = goertzelMagnitudeSq(samples16k, start, frameLen, 3800, sampleRate);
      const e5200 = goertzelMagnitudeSq(samples16k, start, frameLen, 5200, sampleRate);

      const lowE = e260 + e360;
      const midLowE = e950 + e1150;
      const midHighE = e1850 + e2200;
      const highE = e3800 + e5200;
      const bandSum = Math.max(1e-9, lowE + midLowE + midHighE + highE);

      lowRatio = lowE / bandSum;
      midLowRatio = midLowE / bandSum;
      midHighRatio = midHighE / bandSum;
      highRatio = highE / bandSum;
      harmonicity = estimateHarmonicity(samples16k, start, frameLen, sampleRate);
    }

    frames.push({
      timeSec: Number((fIdx * frameStepSec).toFixed(2)),
      rms,
      zcr,
      lowRatio,
      midLowRatio,
      midHighRatio,
      highRatio,
      harmonicity,
      active,
    });
  }

  return {
    metrics: {
      durationSec,
      peakAmplitude: Number(globalPeak.toFixed(4)),
      rmsLevel: Number(globalRms.toFixed(4)),
      noiseFloorRms: Number(noiseFloorRms.toFixed(4)),
      estimatedSnrDb,
      speechRatio: Number((activeFrames / Math.max(1, frames.length)).toFixed(2)),
      activeSegmentCount,
      sampleRateHz: sampleRate,
      clipped,
      preprocessedToWav: true,
      decodedSuccessfully: samples16k.length > 0,
    },
    frames,
    frameStepSec,
    firstActiveFrame: Math.max(0, firstActiveFrame),
    lastActiveFrame: lastActiveFrame >= 0 ? lastActiveFrame : Math.max(0, frames.length - 1),
  };
}

// ---------------------------------------------------------------------------
// Arabic Phonetic Confusion Matrix & Needleman-Wunsch Word Alignment
// ---------------------------------------------------------------------------
interface MakhrajPairInfo {
  pair: [string, string];
  noteEn: string;
  noteUr: string;
  fixEn: string;
  fixUr: string;
}

const CONFUSABLE_MAKHARIJ: MakhrajPairInfo[] = [
  {
    pair: ['ط', 'ت'],
    noteEn: 'Heavy ط (Taa) drifted toward light ت (Taa) — lacked Isti‘la tongue-root elevation.',
    noteUr: 'پُر حرف ط کی آواز باریک ت کی طرف مائل سنی گئی (تفخیم کم رہی)۔',
    fixEn: 'Press the tongue tip behind upper teeth while raising the back of the tongue.',
    fixUr: 'زبان کی نوک اوپر کے دانتوں کی جڑ پر رکھیں اور پچھلا حصہ اوپر اٹھا کر ط کو موٹا پڑھیں۔',
  },
  {
    pair: ['ص', 'س'],
    noteEn: 'Heavy ص (Saad) sounded thin like light س (Seen).',
    noteUr: 'موٹا حرف ص باریک س جیسا سنائی دیا۔',
    fixEn: 'Elevate the back tongue and round cavity slightly for full-mouth Safir on ص.',
    fixUr: 'زبان کی جڑ اٹھا کر ص کو پُر آواز اور سیٹی (صفیر) کے ساتھ ادا کریں۔',
  },
  {
    pair: ['ض', 'د'],
    noteEn: 'Emphatic ض (Daad) sounded close to د (Daal) or ذ.',
    noteUr: 'حرف ض کی ادائیگی د یا ذ کی طرح سنائی دی۔',
    fixEn: 'Press the lateral edge of the tongue against upper molars with Istitalah fullness.',
    fixUr: 'زبان کی کروٹ اوپر کی داڑھوں سے لگا کر پُر آواز کے ساتھ ض ادا کریں۔',
  },
  {
    pair: ['ظ', 'ذ'],
    noteEn: 'Heavy ظ (Zaa) sounded thin like ذ (Dhaal) or ز.',
    noteUr: 'پُر حرف ظ باریک ذ یا ز جیسا سنائی دیا۔',
    fixEn: 'Keep tongue tip between teeth with elevated back tongue for Tafkheem on ظ.',
    fixUr: 'زبان کی نوک سامنے کے دانتوں پر رکھتے ہوئے پچھلا حصہ اٹھا کر ظ کو پُر پڑھیں۔',
  },
  {
    pair: ['ظ', 'ز'],
    noteEn: 'Heavy interdental ظ sounded like buzzing ز.',
    noteUr: 'حرف ظ کی جگہ ز کی آواز سنائی دی۔',
    fixEn: 'Place the tongue tip gently under the edge of top incisors and keep it heavy.',
    fixUr: 'زبان کی نوک اوپر کے سامنے والے دانتوں کے کنارے سے لگا کر ظ کو موٹا ادا کریں۔',
  },
  {
    pair: ['ق', 'ك'],
    noteEn: 'Deep uvular ق (Qaaf) drifted forward toward ك (Kaaf).',
    noteUr: 'حرف ق کو حلق کے قریب سے پُر پڑھنے کے بجائے باریک ک جیسا پڑھا گیا۔',
    fixEn: 'Articulate ق from the deepest tongue root against the soft palate with fullness.',
    fixUr: 'زبان کی جڑ کو نرم تالو سے لگا کر ق کو گہرائی اور پُر آواز کے ساتھ ادا کریں۔',
  },
  {
    pair: ['ح', 'ه'],
    noteEn: 'Middle-throat ح (Haa) drifted toward chest-throat ه (Haa).',
    noteUr: 'درمیانی حلق سے نکلنے والی ح باریک ہ کی طرف چلی گئی۔',
    fixEn: 'Constrict the middle pharynx softly for a clear, breathy ح without harshness.',
    fixUr: 'درمیانی حلق سے صاف اور واضح آواز کے ساتھ ح ادا کریں۔',
  },
  {
    pair: ['ع', 'ا'],
    noteEn: 'Middle-throat ع (‘Ayn) weakened toward Hamza (ء/ا).',
    noteUr: 'حرف ع کی مخرجی آواز کمزور ہو کر ہمزہ یا الف جیسی لگی۔',
    fixEn: 'Engage the middle throat gently with sustained voiced resonance for ع.',
    fixUr: 'درمیانی حلق کو ہلکا سا دبا کر ع کی مخصوص گہری آواز نکالیں۔',
  },
  {
    pair: ['ع', 'ء'],
    noteEn: 'Middle-throat ع (‘Ayn) sounded clipped like Hamza.',
    noteUr: 'ع کو ہمزہ کی طرح مختصر کر دیا گیا۔',
    fixEn: 'Hold smooth voiced vibration from the middle throat rather than snapping shut.',
    fixUr: 'حلق کے درمیان سے ع کو روانی کے ساتھ ادا کریں۔',
  },
  {
    pair: ['ث', 'س'],
    noteEn: 'Interdental ث (Thaa) drifted toward sibilant س.',
    noteUr: 'حرف ث کو زبان دانتوں سے لگائے بغیر س جیسا پڑھا گیا۔',
    fixEn: 'Place tongue tip softly against the upper incisor edge without whistling.',
    fixUr: 'زبان کی نوک اوپر کے ثنایا دانتوں کے کنارے پر رکھ کر بغیر سیٹی ث پڑھیں۔',
  },
  {
    pair: ['ذ', 'ز'],
    noteEn: 'Interdental ذ (Dhaal) sounded like buzzing ز.',
    noteUr: 'حرف ذ کو ز کی طرح سیٹی کے ساتھ پڑھا گیا۔',
    fixEn: 'Touch tongue tip to the edge of upper front teeth smoothly without buzzing.',
    fixUr: 'زبان کی نوک اوپر کے دانتوں کے سرے سے لگا کر نرمی سے ذ ادا کریں۔',
  },
  {
    pair: ['غ', 'خ'],
    noteEn: 'Voiced غ (Ghayn) devoiced toward خ (Khaa).',
    noteUr: 'حرف غ میں آواز خ کی طرف مائل سنائی دی۔',
    fixEn: 'Keep vocal cord vibration active in the upper throat for voiced غ.',
    fixUr: 'اوپری حلق میں صوتی لرزش برقرار رکھ کر غ کو واضح ادا کریں۔',
  },
];

function charSimilarityScore(a: string, b: string): number {
  if (a === b) return 1.0;
  for (const m of CONFUSABLE_MAKHARIJ) {
    if ((m.pair[0] === a && m.pair[1] === b) || (m.pair[1] === a && m.pair[0] === b)) {
      return 0.55;
    }
  }
  return 0.0;
}

export function wordPhoneticSimilarity(targetSkel: string, heardSkel: string): number {
  if (!targetSkel && !heardSkel) return 1;
  if (!targetSkel || !heardSkel) return 0;
  if (targetSkel === heardSkel) return 1;

  const n = targetSkel.length;
  const m = heardSkel.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      const match = dp[i - 1][j - 1] + charSimilarityScore(targetSkel[i - 1], heardSkel[j - 1]);
      const del = dp[i - 1][j];
      const ins = dp[i][j - 1];
      dp[i][j] = Math.max(match, del, ins);
    }
  }

  return Math.max(0, Math.min(1, dp[n][m] / Math.max(n, m)));
}

function detectMakhrajSubstitution(
  targetSkel: string,
  heardSkel: string
): { letter: string; info: MakhrajPairInfo } | null {
  if (!targetSkel || !heardSkel) return null;
  for (const m of CONFUSABLE_MAKHARIJ) {
    const [expected, confused] = m.pair;
    if (targetSkel.includes(expected) && heardSkel.includes(confused) && !heardSkel.includes(expected)) {
      return { letter: expected, info: m };
    }
    if (targetSkel.includes(confused) && heardSkel.includes(expected) && !heardSkel.includes(confused)) {
      return {
        letter: confused,
        info: {
          pair: [confused, expected],
          noteEn: `Light letter ${confused} drifted toward heavy/adjacent ${expected}.`,
          noteUr: `حرف ${confused} کی آواز ${expected} کی طرف مائل سنائی دی۔`,
          fixEn: m.fixEn,
          fixUr: m.fixUr,
        },
      };
    }
  }
  return null;
}

interface AlignedWordPair {
  targetIdx: number;
  heardIdx: number | null;
  similarity: number;
}

function alignTargetToHeardWords(
  targetWords: string[],
  heardWords: string[]
): AlignedWordPair[] {
  const N = targetWords.length;
  const M = heardWords.length;
  if (N === 0) return [];
  if (M === 0) {
    return targetWords.map((_, idx) => ({ targetIdx: idx, heardIdx: null, similarity: 0 }));
  }

  const targetSkels = targetWords.map(normalizeQuranScriptForComparison);
  const heardSkels = heardWords.map(normalizeQuranScriptForComparison);

  const GAP_PENALTY = -0.35;
  const dp: number[][] = Array.from({ length: N + 1 }, () => Array(M + 1).fill(-Infinity));
  const trace: Array<Array<'diag' | 'up' | 'left'>> = Array.from({ length: N + 1 }, () =>
    Array(M + 1).fill('up')
  );

  dp[0][0] = 0;
  for (let i = 1; i <= N; i += 1) {
    dp[i][0] = dp[i - 1][0] + GAP_PENALTY;
    trace[i][0] = 'up';
  }
  for (let j = 1; j <= M; j += 1) {
    dp[0][j] = dp[0][j - 1] + GAP_PENALTY;
    trace[0][j] = 'left';
  }

  for (let i = 1; i <= N; i += 1) {
    for (let j = 1; j <= M; j += 1) {
      const sim = wordPhoneticSimilarity(targetSkels[i - 1], heardSkels[j - 1]);
      const pairScore = sim >= 0.45 ? sim * 1.4 - 0.1 : -0.65;
      const dScore = dp[i - 1][j - 1] + pairScore;
      const uScore = dp[i - 1][j] + GAP_PENALTY;
      const lScore = dp[i][j - 1] + GAP_PENALTY;

      if (dScore >= uScore && dScore >= lScore) {
        dp[i][j] = dScore;
        trace[i][j] = 'diag';
      } else if (uScore >= lScore) {
        dp[i][j] = uScore;
        trace[i][j] = 'up';
      } else {
        dp[i][j] = lScore;
        trace[i][j] = 'left';
      }
    }
  }

  const pairs: AlignedWordPair[] = [];
  let i = N;
  let j = M;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && trace[i][j] === 'diag') {
      const sim = wordPhoneticSimilarity(targetSkels[i - 1], heardSkels[j - 1]);
      pairs.push({
        targetIdx: i - 1,
        heardIdx: sim >= 0.32 ? j - 1 : null,
        similarity: sim,
      });
      i -= 1;
      j -= 1;
    } else if (i > 0 && (j === 0 || trace[i][j] === 'up')) {
      pairs.push({ targetIdx: i - 1, heardIdx: null, similarity: 0 });
      i -= 1;
    } else {
      j -= 1;
    }
  }

  pairs.reverse();
  return pairs;
}

function detectTranscriptHallucination(
  transcript: string,
  targetWords: string[],
  speechRatio: number
): boolean {
  const cleaned = transcript.trim();
  if (!cleaned) return false;
  if (speechRatio < 0.05) return true;

  // Check if output is mostly non-Arabic Latin/garbage
  const arabicChars = (cleaned.match(/[\u0600-\u06FF]/g) || []).length;
  const letterChars = (cleaned.match(/[\p{L}]/gu) || []).length;
  if (letterChars > 3 && arabicChars / letterChars < 0.5) {
    return true;
  }

  const heardTokens = cleaned.split(/\s+/).filter(Boolean).map(normalizeQuranScriptForComparison).filter(Boolean);
  if (heardTokens.length >= 6 && targetWords.length <= heardTokens.length * 0.8) {
    const freq = new Map<string, number>();
    for (const tok of heardTokens) {
      freq.set(tok, (freq.get(tok) || 0) + 1);
    }
    const maxFreq = Math.max(...freq.values());
    if (maxFreq >= 4 && maxFreq / heardTokens.length > 0.55) {
      return true;
    }
  }
  return false;
}

// ---------------------------------------------------------------------------
// Acoustic Word Window Segmentation & Per-Word Tajweed Feature Measurement
// ---------------------------------------------------------------------------
function computeWordSyllableWeight(word: string): number {
  const skelLen = Math.max(1, normalizeArabicWordSkeleton(word).length);
  let weight = skelLen * 0.9;
  if (/\u0653/.test(word)) weight += 3.2; // Madd Far'i / Lazim
  else if (/[\u0670]|[\u064E]ا|[\u064F]و|[\u0650][يی]/.test(word)) weight += 1.2; // Madd Tabee'i
  if (/[نم]\u0651/.test(word)) weight += 1.3; // Ghunnah Shaddah
  return weight;
}

interface WordTimeWindow {
  startFrame: number;
  endFrame: number;
  startSec: number;
  endSec: number;
  timestampLabel: string;
}

function segmentWordTimings(
  targetWords: string[],
  profile: PcmSignalProfile
): WordTimeWindow[] {
  const { frames, frameStepSec, firstActiveFrame, lastActiveFrame } = profile;
  const n = targetWords.length;
  if (n === 0 || frames.length === 0) return [];

  const totalSpan = Math.max(n, lastActiveFrame - firstActiveFrame + 1);
  const weights = targetWords.map(computeWordSyllableWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0) || n;

  const boundaries: number[] = [firstActiveFrame];
  let cumWeight = 0;
  for (let i = 0; i < n - 1; i += 1) {
    cumWeight += weights[i];
    const nominal = Math.round(firstActiveFrame + (cumWeight / totalWeight) * totalSpan);
    // Search +/- 6 frames (~120ms) for lowest RMS energy valley for crisp word split
    const searchLo = Math.max(boundaries[i] + 2, nominal - 6);
    const searchHi = Math.min(lastActiveFrame - (n - 1 - i) * 2, nominal + 6);
    let bestFrame = Math.min(Math.max(nominal, boundaries[i] + 1), lastActiveFrame - 1);
    let lowestRms = Infinity;
    for (let f = searchLo; f <= searchHi; f += 1) {
      if (frames[f] && frames[f].rms < lowestRms) {
        lowestRms = frames[f].rms;
        bestFrame = f;
      }
    }
    boundaries.push(bestFrame);
  }
  boundaries.push(lastActiveFrame);

  return targetWords.map((_, i) => {
    const sf = boundaries[i];
    const ef = Math.max(sf, boundaries[i + 1]);
    const startSec = Number((sf * frameStepSec).toFixed(1));
    const endSec = Number(Math.max(startSec + 0.2, (ef + 1) * frameStepSec).toFixed(1));
    return {
      startFrame: sf,
      endFrame: ef,
      startSec,
      endSec,
      timestampLabel: `${startSec.toFixed(1)}s – ${endSec.toFixed(1)}s`,
    };
  });
}

function estimateBaseHarakahMs(
  targetWords: string[],
  windows: WordTimeWindow[],
  profile: PcmSignalProfile
): number {
  const estimates: number[] = [];
  for (let i = 0; i < targetWords.length; i += 1) {
    const w = targetWords[i];
    const win = windows[i];
    if (!win) continue;
    let activeCount = 0;
    for (let f = win.startFrame; f <= win.endFrame; f += 1) {
      if (profile.frames[f]?.active) activeCount += 1;
    }
    const voicedMs = activeCount * profile.frameStepSec * 1000;
    const harakatCount = Math.max(
      2,
      (w.match(/[\u064E\u064F\u0650\u064B\u064C\u064D]/g) || []).length +
        (/\u0653/.test(w) ? 4 : 0) +
        (/[نم]\u0651/.test(w) ? 2 : 0)
    );
    estimates.push(voicedMs / harakatCount);
  }
  if (estimates.length === 0) return 135;
  estimates.sort((a, b) => a - b);
  const median = estimates[Math.floor(estimates.length / 2)];
  return Math.round(Math.max(85, Math.min(210, median)));
}

function measureWordAcoustics(win: WordTimeWindow, profile: PcmSignalProfile) {
  let maxSustainedHarmonicFrames = 0;
  let curHarmonicRun = 0;
  let nasalFrames = 0;
  let heavyF2Sum = 0;
  let lightF2Sum = 0;
  let voicedCount = 0;
  let peakRms = 0;

  for (let f = win.startFrame; f <= win.endFrame; f += 1) {
    const fr = profile.frames[f];
    if (!fr || !fr.active) {
      curHarmonicRun = 0;
      continue;
    }
    if (fr.rms > peakRms) peakRms = fr.rms;

    if (fr.harmonicity >= 0.5) {
      curHarmonicRun += 1;
      if (curHarmonicRun > maxSustainedHarmonicFrames) {
        maxSustainedHarmonicFrames = curHarmonicRun;
      }
      voicedCount += 1;
      heavyF2Sum += fr.midLowRatio;
      lightF2Sum += fr.midHighRatio;
    } else {
      curHarmonicRun = 0;
    }

    if (fr.lowRatio >= 0.32 && fr.harmonicity >= 0.42) {
      nasalFrames += 1;
    }
  }

  // Detect tail burst (closure dip followed by crisp release inside final 58% of window)
  const tailStart = Math.floor(win.startFrame + (win.endFrame - win.startFrame) * 0.42);
  let hasDipAndBurst = false;
  let localMin = Infinity;
  for (let f = tailStart; f <= win.endFrame; f += 1) {
    const r = profile.frames[f]?.rms ?? 0;
    if (r < localMin) localMin = r;
    if (localMin > 0 && r > localMin * 1.28 && r > peakRms * 0.08) {
      hasDipAndBurst = true;
      break;
    }
  }

  const msPerFrame = profile.frameStepSec * 1000;
  return {
    sustainedVowelMs: Math.round(maxSustainedHarmonicFrames * msPerFrame),
    nasalMs: Math.round(nasalFrames * msPerFrame),
    avgHeavyF2: voicedCount > 0 ? heavyF2Sum / voicedCount : 0,
    avgLightF2: voicedCount > 0 ? lightF2Sum / voicedCount : 0,
    hasDipAndBurst,
    voicedCount,
  };
}

// ---------------------------------------------------------------------------
// Complete Deterministic Tajweed Evaluation Pipeline
// ---------------------------------------------------------------------------
export interface EvaluateTajweedInput {
  verseAr: string;
  targetWords?: string[];
  samples16k: Float32Array;
  sampleRate?: number;
  transcript: string;
  engineMode: 'on-device-onnx' | 'local-server-onnx' | 'acoustic-dsp-fallback';
  modelName: string;
  inferenceDurationMs: number;
  lang?: 'en' | 'ur' | 'roman' | 'ar';
  asrAvailable?: boolean;
}

export function evaluateTajweedFromTranscriptAndPcm(
  input: EvaluateTajweedInput
): TajweedAnalysisResult {
  const words =
    input.targetWords && input.targetWords.length > 0
      ? input.targetWords
      : splitQuranWords(input.verseAr);
  const profile = extractPcmSignalProfile(input.samples16k, input.sampleRate || 16000);
  const { metrics } = profile;
  const rules = detectExpectedVerseRules(input.verseAr);
  const windows = segmentWordTimings(words, profile);

  const rawTranscript = (input.transcript || '').trim();
  const isHallucinated = detectTranscriptHallucination(rawTranscript, words, metrics.speechRatio);
  const heardText = isHallucinated ? '' : rawTranscript;

  // 1. Acoustic Quality Assessment
  const hasRecognizedArabicSpeech = heardText.split(/\s+/).filter(Boolean).length >= 2;
  let audioQuality: TajweedAnalysisResult['audioQuality'] = 'good';
  if (
    metrics.durationSec < 0.45 ||
    metrics.rmsLevel < 0.0025 ||
    metrics.peakAmplitude < 0.012 ||
    metrics.speechRatio < 0.05
  ) {
    audioQuality = 'too_quiet';
  } else if (
    metrics.clipped ||
    (metrics.estimatedSnrDb < 7 && metrics.noiseFloorRms > 0.045 && !hasRecognizedArabicSpeech)
  ) {
    audioQuality = 'unclear';
  } else if (metrics.estimatedSnrDb < 12 && !hasRecognizedArabicSpeech) {
    audioQuality = 'noisy';
  }

  // Gate: Too quiet or unclear audio -> NEVER fabricate errors or fake correctness
  if (audioQuality === 'too_quiet' || audioQuality === 'unclear') {
    const assessedWords: TajweedWordAssessment[] = words.map((word, index) => ({
      index,
      word,
      startSec: windows[index]?.startSec,
      endSec: windows[index]?.endSec,
      timestampLabel: windows[index]?.timestampLabel,
      confidence: 0,
      status: 'unable_to_assess',
      issueType: 'audio_quality',
      ruleCategory: 'Audio Quality',
      ruleName: audioQuality === 'too_quiet' ? 'Audio Too Quiet / Silent' : 'Unclear Audio',
      ruleNameUr: audioQuality === 'too_quiet' ? 'آواز بہت مدہم یا خاموش' : 'غیر واضح آڈیو',
      mistake:
        audioQuality === 'too_quiet'
          ? 'Microphone captured very low or silent signal; word could not be verified reliably.'
          : 'Heavy clipping or background noise prevented reliable verification of this word.',
      mistakeUr:
        audioQuality === 'too_quiet'
          ? 'آواز بہت کم یا خاموش تھی، اس لیے اس کلمے کا یقینی تجزیہ ممکن نہیں ہو سکا۔'
          : 'شور یا آواز کی خرابی کی وجہ سے اس کلمے کی جانچ یقینی نہیں ہو سکی۔',
      correction: 'Record again in a quiet room speaking clearly 10–15 cm from your microphone.',
      correctionUr: 'پرسکون ماحول میں مائیکروفون کے قریب واضح آواز میں دوبارہ ریکارڈ کریں۔',
    }));

    return {
      verseAlignment: 'unclear',
      audioQuality,
      transcribedArabicHeard: heardText || undefined,
      recitationPace: 'unclear',
      recitationStyleDetected: 'unclear',
      overallAssessment:
        audioQuality === 'too_quiet'
          ? 'Recording signal was too quiet or short for reliable Tajweed verification. Please keep your audio clear and record again.'
          : 'Background noise or audio distortion limited verification accuracy. Please re-record in a quieter spot.',
      overallAssessmentUr:
        audioQuality === 'too_quiet'
          ? 'ریکارڈنگ میں آواز بہت کم یا مختصر تھی، اس لیے تجوید کا یقینی تجزیہ ممکن نہیں۔ براہ کرم واضح آواز میں دوبارہ ریکارڈ کریں۔'
          : 'پس منظر کے شور یا آڈیو خلل کی وجہ سے تجزیہ یقینی نہیں ہو سکا۔ براہ کرم پرسکون جگہ پر دوبارہ ریکارڈ کریں۔',
      summaryNote: `Measured SNR: ${metrics.estimatedSnrDb} dB · Duration: ${metrics.durationSec}s · Active speech: ${Math.round(metrics.speechRatio * 100)}%.`,
      summaryNoteUr: `آواز کا معیار: SNR ${metrics.estimatedSnrDb} dB · دورانیہ ${metrics.durationSec} سیکنڈ۔`,
      pronunciationSummary: 'Inconclusive due to insufficient audio clarity.',
      pronunciationSummaryUr: 'آڈیو غیر واضح ہونے کی وجہ سے تلفظ کا حتمی فیصلہ نہیں ہو سکا۔',
      makharijSummary: 'Inconclusive — re-record closer to the microphone.',
      makharijSummaryUr: 'مخارج کی جانچ کے لیے دوبارہ واضح آڈیو ریکارڈ کریں۔',
      tajweedSummary: 'Inconclusive — rules were not fabricated on unclear audio.',
      tajweedSummaryUr: 'غیر واضح آڈیو پر قواعدِ تجوید کا اندازہ نہیں لگایا گیا۔',
      correctCount: 0,
      needsImprovementCount: 0,
      incorrectCount: 0,
      possibleMistakeCount: 0,
      unableToAssessCount: assessedWords.length,
      needsTeacherReview: true,
      engineMode: input.engineMode,
      modelName: input.modelName,
      inferenceDurationMs: input.inferenceDurationMs,
      words: assessedWords,
      rulesEvaluated: Array.from(new Set(rules.map((r) => r.category))),
      recommendedPractice: [
        'Move to a quiet room and speak naturally 10–15 cm away from your device microphone.',
        'Listen to the Reference Qari audio once before recording your next attempt.',
      ],
      recommendedPracticeUr: [
        'پرسکون کمرے میں مائیکروفون کے قریب واضح آواز کے ساتھ دوبارہ ریکارڈ کریں۔',
        'اگلی کوشش سے پہلے مستند قاری کی تلاوت ضرور سنیں۔',
      ],
      analyzedAt: Date.now(),
    };
  }

  // 2. Neural Transcript Word Alignment
  const heardWords = heardText.split(/\s+/).filter(Boolean);
  const alignments = alignTargetToHeardWords(words, heardWords);
  const matchedPairCount = alignments.filter((a) => a.heardIdx !== null && a.similarity >= 0.55).length;
  const alignmentRatio = words.length > 0 ? matchedPairCount / words.length : 0;
  const heardOverlapRatio = heardWords.length > 0 ? matchedPairCount / heardWords.length : 0;

  let verseAlignment: TajweedAnalysisResult['verseAlignment'] = 'unclear';
  if (!heardWords.length) {
    verseAlignment = input.asrAvailable === false ? 'unclear' : 'mismatch';
  } else if (alignmentRatio >= (words.length <= 4 ? 0.72 : 0.78)) {
    verseAlignment = 'matched';
  } else if (
    alignmentRatio >= 0.35 ||
    (matchedPairCount >= 2 && heardOverlapRatio >= 0.65)
  ) {
    verseAlignment = 'partial';
  } else {
    verseAlignment = 'mismatch';
  }

  // Handle Passage Mismatch honestly
  if (verseAlignment === 'mismatch') {
    const assessedWords: TajweedWordAssessment[] = words.map((word, index) => ({
      index,
      word,
      startSec: windows[index]?.startSec,
      endSec: windows[index]?.endSec,
      timestampLabel: windows[index]?.timestampLabel,
      confidence: 10,
      status: 'unable_to_assess',
      issueType: 'audio_quality',
      ruleCategory: 'Audio Quality',
      ruleName: 'Passage Mismatch',
      ruleNameUr: 'آیت میں عدم مطابقت',
      mistake: heardText
        ? `The audio did not match this target Ayah (model heard: "${heardText.slice(0, 80)}").`
        : 'Recorded speech could not be matched to the selected Quranic passage.',
      mistakeUr: heardText
        ? `ریکارڈ شدہ آواز منتخب آیت سے مطابقت نہیں رکھتی (سنا گیا کلام: "${heardText.slice(0, 80)}")۔`
        : 'آواز منتخب قرآنی آیت سے مطابقت نہیں رکھ سکی۔',
      correction: 'Ensure you selected the matching Surah & Ayah, then recite the displayed Arabic text clearly.',
      correctionUr: 'یقینی بنائیں کہ درست سورت اور آیت منتخب ہے اور لکھی ہوئی آیت واضح تلاوت کریں۔',
    }));

    return {
      verseAlignment: 'mismatch',
      audioQuality,
      transcribedArabicHeard: heardText || undefined,
      recitationPace: 'unclear',
      recitationStyleDetected: 'unclear',
      overallAssessment:
        heardText
          ? 'The recorded audio does not appear to match the selected Quranic verse. Check the Surah/Ayah selection or recite the displayed verse clearly.'
          : 'The analyzer could not align clear Quranic speech to this verse. Please record clearly in a quiet environment.',
      overallAssessmentUr:
        heardText
          ? 'ریکارڈ شدہ تلاوت منتخب قرآنی آیت سے مطابقت نہیں رکھتی۔ براہ کرم درست آیت منتخب کریں یا دکھائی گئی آیت تلاوت کریں۔'
          : 'ریکارڈنگ میں منتخب آیت کی واضح شناخت نہیں ہو سکی۔ براہ کرم صاف آواز میں دوبارہ ریکارڈ کریں۔',
      summaryNote: heardText
        ? `Transcript detected (${heardWords.length} words) matched fewer than 35% of target verse words.`
        : 'Speech alignment fell below verification threshold.',
      summaryNoteUr: 'سنا گیا کلام منتخب آیت کے الفاظ سے مطابقت نہیں رکھتا۔',
      pronunciationSummary: 'Could not evaluate because the audio did not match the selected verse.',
      pronunciationSummaryUr: 'آیت سے مطابقت نہ ہونے کی وجہ سے تلفظ کا جائزہ نہیں ہو سکا۔',
      makharijSummary: 'Inconclusive due to verse mismatch.',
      makharijSummaryUr: 'آیت مختلف ہونے کی وجہ سے مخارج کی جانچ نہیں ہو سکی۔',
      tajweedSummary: 'Inconclusive due to verse mismatch.',
      tajweedSummaryUr: 'آیت مختلف ہونے کی وجہ سے تجوید کی جانچ نہیں ہو سکی۔',
      correctCount: 0,
      needsImprovementCount: 0,
      incorrectCount: 0,
      possibleMistakeCount: 0,
      unableToAssessCount: assessedWords.length,
      needsTeacherReview: true,
      engineMode: input.engineMode,
      modelName: input.modelName,
      inferenceDurationMs: input.inferenceDurationMs,
      words: assessedWords,
      rulesEvaluated: Array.from(new Set(rules.map((r) => r.category))),
      recommendedPractice: [
        'Verify the selected Surah and Ayah match your recording before analyzing.',
        'Recite smoothly at a steady pace from beginning to end of the displayed Ayah.',
      ],
      recommendedPracticeUr: [
        'تجزیہ سے پہلے یقینی بنائیں کہ منتخب سورت اور آیت آپ کی ریکارڈنگ کے مطابق ہے۔',
        'دکھائی گئی آیت کو شروع سے آخر تک ٹھہر ٹھہر کر تلاوت کریں۔',
      ],
      analyzedAt: Date.now(),
    };
  }

  // 3. Measure Baseline Harakah & Recitation Style
  const baseHarakahMs = estimateBaseHarakahMs(words, windows, profile);
  const recitationStyleDetected: TajweedAnalysisResult['recitationStyleDetected'] =
    baseHarakahMs >= 150 ? 'tahqiq' : baseHarakahMs >= 105 ? 'tadwir' : 'hadr';
  const recitationPace: TajweedAnalysisResult['recitationPace'] =
    baseHarakahMs >= 165 ? 'slow' : baseHarakahMs < 95 ? 'rushed' : 'measured';

  // 4. Evaluate Each Word Combines ASR Phonetics + DSP Acoustics
  const assessedWords: TajweedWordAssessment[] = words.map((word, idx) => {
    const win = windows[idx];
    const align = alignments[idx];
    const heardToken =
      align && align.heardIdx !== null && heardWords[align.heardIdx]
        ? heardWords[align.heardIdx]
        : undefined;

    const targetSkel = normalizeQuranScriptForComparison(word);
    const heardSkel = heardToken ? normalizeQuranScriptForComparison(heardToken) : '';
    const wordRules = rules.filter((r) => r.word.startsWith(word) || r.word === word);
    const primaryRule = wordRules[0];

    // Missing / Skipped Word Case
    if (!heardToken || (align?.similarity ?? 0) < 0.35) {
      const isTailCutOff = verseAlignment === 'partial' && idx >= Math.floor(words.length * 0.65) && win.endFrame - win.startFrame <= 4;
      if (isTailCutOff) {
        return {
          index: idx,
          word,
          startSec: win?.startSec,
          endSec: win?.endSec,
          timestampLabel: win?.timestampLabel,
          confidence: 30,
          status: 'unable_to_assess',
          issueType: 'audio_quality',
          ruleCategory: 'Audio Quality',
          ruleName: 'Partial / Cut-off Audio',
          ruleNameUr: 'نامکمل آڈیو / کٹا ہوا حصہ',
          mistake: 'Recording ended before this final word was clearly captured.',
          mistakeUr: 'یہ آخری کلمہ ریکارڈنگ ختم ہونے سے پہلے واضح ریکارڈ نہیں ہو سکا۔',
          correction: `Recite all words through the end including "${word}".`,
          correctionUr: `آیت کو آخر تک مکمل پڑھیں بشمول "${word}"۔`,
        };
      }

      return {
        index: idx,
        word,
        heardWord: heardToken,
        startSec: win?.startSec,
        endSec: win?.endSec,
        timestampLabel: win?.timestampLabel,
        confidence: 78,
        status: 'incorrect',
        issueType: 'pronunciation_makhraj',
        ruleCategory: 'Harakat & Articulation',
        ruleName: 'Skipped or Unrecognized Word',
        ruleNameUr: 'کلمہ چھوٹ گیا یا غیر واضح',
        mistake: `Word "${word}" was omitted or sounded substantially different from the verse text.`,
        mistakeUr: `کلمہ "${word}" تلاوت میں چھوٹ گیا یا کافی مختلف سنائی دیا۔`,
        correction: `Articulate "${word}" clearly in sequence.`,
        correctionUr: `کلمہ "${word}" کو ترتیب کے ساتھ واضح ادا کریں۔`,
        practiceGuidance: 'Play the Reference Qari audio for this Ayah and repeat this word slowly.',
        practiceGuidanceUr: 'قاری کی تلاوت سن کر اس کلمے کو الگ سے دہرائیں۔',
      };
    }

    // Phonetic Makhraj Confusion Detection (e.g. ط vs ت, ص vs س, ق vs ك)
    const makhrajSub = detectMakhrajSubstitution(targetSkel, heardSkel);
    if (makhrajSub && align.similarity < 0.95) {
      return {
        index: idx,
        word,
        heardWord: heardToken,
        startSec: win?.startSec,
        endSec: win?.endSec,
        timestampLabel: win?.timestampLabel,
        confidence: 82,
        status: 'incorrect',
        issueType: 'pronunciation_makhraj',
        ruleCategory: 'Makharij al-Huruf',
        ruleName: `Makhraj / Letter Substitution (${makhrajSub.info.pair[0]} / ${makhrajSub.info.pair[1]})`,
        ruleNameUr: `مخرج کی تبدیلی (${makhrajSub.letter})`,
        affectedLetter: makhrajSub.letter,
        mistake: makhrajSub.info.noteEn,
        mistakeUr: makhrajSub.info.noteUr,
        correction: makhrajSub.info.fixEn,
        correctionUr: makhrajSub.info.fixUr,
        practiceGuidance: 'Practice alternating between the correct and confused letter slowly.',
        practiceGuidanceUr: 'درست حرف اور ملتے جلتے حرف کے فرق کے ساتھ بار بار مشق کریں۔',
      };
    }

    // Other clear consonant/word substitution
    if (align.similarity < 0.68) {
      return {
        index: idx,
        word,
        heardWord: heardToken,
        startSec: win?.startSec,
        endSec: win?.endSec,
        timestampLabel: win?.timestampLabel,
        confidence: 74,
        status: 'incorrect',
        issueType: 'pronunciation_makhraj',
        ruleCategory: 'Makharij al-Huruf',
        ruleName: 'Word Pronunciation Mismatch',
        ruleNameUr: 'تلفظ میں فرق',
        mistake: `Heard "${heardToken}" instead of "${word}".`,
        mistakeUr: `"${word}" کی جگہ "${heardToken}" جیسی آواز سنائی دی۔`,
        correction: `Check each root letter and vowel in "${word}".`,
        correctionUr: `"${word}" کے ہر حرف اور حرکت کو درست مخرج سے پڑھیں۔`,
        practiceGuidance: 'Listen to the Reference Qari clip around this timestamp.',
        practiceGuidanceUr: 'اس حصے پر قاری کی تلاوت سن کر اپنا تلفظ درست کریں۔',
      };
    }

    // Moderate ASR ambiguity (0.68..0.88) -> Possible mistake needing verification (never pretend 100%)
    if (align.similarity < 0.88 && targetSkel !== heardSkel) {
      return {
        index: idx,
        word,
        heardWord: heardToken,
        startSec: win?.startSec,
        endSec: win?.endSec,
        timestampLabel: win?.timestampLabel,
        confidence: 58,
        status: 'possible_mistake',
        issueType: 'pronunciation_makhraj',
        ruleCategory: primaryRule?.category || 'Harakat & Articulation',
        ruleName: 'Possible Letter / Harakat Slip (Verify)',
        ruleNameUr: 'ممکنہ مخرج یا حرکت کا فرق (تصدیق کریں)',
        mistake: `Slight phonetic drift detected (model heard "${heardToken}"). Please replay this timestamp to verify.`,
        mistakeUr: `اس کلمے کے تلفظ میں ہلکا سا فرق محسوس ہوا ("${heardToken}") — براہ کرم اپنا کلپ دوبارہ سن کر تصدیق کریں۔`,
        correction: `Verify clear articulation of all letters and vowels in "${word}".`,
        correctionUr: `"${word}" کے تمام حروف و حرکات کی ادائیگی واضح رکھیں۔`,
        practiceGuidance: 'Replay your clip segment alongside the verified Qari recitation.',
        practiceGuidanceUr: 'اپنی ریکارڈنگ کا یہ حصہ قاری کی تلاوت کے ساتھ ملا کر سنیں۔',
      };
    }

    // Harakat vowel comparison when skeleton matches
    const targetHarNorm = normalizeHarakatForComparison(word);
    const heardHarNorm = normalizeHarakatForComparison(heardToken);
    const hasDiacriticsInHeard = /[\u064E\u064F\u0650\u0651\u0652\u064B\u064C\u064D]/.test(heardToken);

    // Acoustic DSP Tajweed timing/Ghunnah/Qalqalah/Tafkheem checks (only when SNR is clear >= 11 dB)
    const ac = measureWordAcoustics(win, profile);
    const clearAudioForDsp = metrics.estimatedSnrDb >= 11 && ac.voicedCount >= 3;

    if (clearAudioForDsp) {
      // A. Madd Far'i / Lazim duration check
      const fariRule = wordRules.find(
        (r) =>
          r.category === 'Madd' &&
          (r.rule.includes('Muttasil') || r.rule.includes('Munfasil') || r.rule.includes('Lazim') || r.rule.includes("Far’i"))
      );
      if (fariRule) {
        const expectedMinMs = fariRule.rule.includes('Lazim')
          ? baseHarakahMs * 3.1
          : baseHarakahMs * 2.15;
        if (ac.sustainedVowelMs > 0 && ac.sustainedVowelMs < expectedMinMs) {
          return {
            index: idx,
            word,
            heardWord: heardToken,
            startSec: win.startSec,
            endSec: win.endSec,
            timestampLabel: win.timestampLabel,
            confidence: 76,
            status: 'needs_improvement',
            issueType: 'duration_timing',
            ruleCategory: 'Madd',
            ruleName: fariRule.rule,
            ruleNameUr: fariRule.ruleUr,
            affectedLetter: 'ا / و / ي',
            mistake: `Sustained vowel segment measured ~${ac.sustainedVowelMs}ms, shorter than expected ${fariRule.rule} relative to your tempo (~${baseHarakahMs}ms/harakah).`,
            mistakeUr: `اس مد کی مقدار تقریباً ${ac.sustainedVowelMs}ms سنی گئی جو آپ کی رفتار کے حساب سے کم ہے۔`,
            correction: fariRule.tip,
            correctionUr: fariRule.tipUr,
            practiceGuidance: 'Count steady vowel beats mentally while keeping pitch steady.',
            practiceGuidanceUr: 'اپنی رفتار کے مطابق مد کی حرکات پوری گن کر ادا کریں۔',
          };
        }
      }

      // B. Ghunnah / Idgham / Ikhfa nasal resonance check
      const ghunnahRule = wordRules.find(
        (r) =>
          r.category === 'Ghunnah' ||
          r.category === 'Ikhfa' ||
          r.category === 'Iqlab' ||
          (r.category === 'Idgham' && r.rule.includes('with Ghunnah')) ||
          (r.category === 'Meem Sakinah' && !r.rule.includes('Izhar'))
      );
      if (ghunnahRule && ac.nasalMs < Math.min(115, baseHarakahMs * 0.72)) {
        return {
          index: idx,
          word,
          heardWord: heardToken,
          startSec: win.startSec,
          endSec: win.endSec,
          timestampLabel: win.timestampLabel,
          confidence: 62,
          status: 'possible_mistake',
          issueType: 'tajweed_rule',
          ruleCategory: ghunnahRule.category,
          ruleName: ghunnahRule.rule,
          ruleNameUr: ghunnahRule.ruleUr,
          affectedLetter: /[نم]/.test(word) ? 'ن / م' : undefined,
          mistake: `Low nasal resonance hold detected (~${ac.nasalMs}ms) — check that the 2-count Ghunnah is held clearly.`,
          mistakeUr: `اس کلمے میں غنہ کی گونج مختصر سنی گئی — براہ کرم دو حرکات غنہ واضح برقرار رکھیں۔`,
          correction: ghunnahRule.tip,
          correctionUr: ghunnahRule.tipUr,
          practiceGuidance: 'Pause gently on the nasal sound in the nose for 2 counts before releasing.',
          practiceGuidanceUr: 'ناک میں آواز دو حرکات تک ٹھہرا کر آگے بڑھیں۔',
        };
      }

      // C. Qalqalah check on final/sukoon Qalqalah letters
      const qalqalahRule = wordRules.find((r) => r.category === 'Qalqalah');
      if (qalqalahRule && !ac.hasDipAndBurst && metrics.estimatedSnrDb >= 14 && idx === words.length - 1) {
        return {
          index: idx,
          word,
          heardWord: heardToken,
          startSec: win.startSec,
          endSec: win.endSec,
          timestampLabel: win.timestampLabel,
          confidence: 55,
          status: 'possible_mistake',
          issueType: 'tajweed_rule',
          ruleCategory: 'Qalqalah',
          ruleName: qalqalahRule.rule,
          ruleNameUr: qalqalahRule.ruleUr,
          affectedLetter: word.match(/[قطبجد]/)?.[0],
          mistake: 'Echoing Qalqalah release bounce at the final stop was subtle — verify clear bounce.',
          mistakeUr: 'آخری حرفِ قلقلہ پر اچھال/گونج ہلکی محسوس ہوئی — واضح قلقلہ کی تصدیق کریں۔',
          correction: qalqalahRule.tip,
          correctionUr: qalqalahRule.tipUr,
          practiceGuidance: 'Close the Makhraj briefly and release without adding a vowel sound.',
          practiceGuidanceUr: 'مخرج بند کر کے بغیر حرکت دیے واضح گونج کے ساتھ چھوڑیں۔',
        };
      }
    }

    // Gentle harakat check when Whisper clearly disagrees on Shaddah or ending vowel
    if (hasDiacriticsInHeard && targetHarNorm.includes('ّ') && !heardHarNorm.includes('ّ') && align.similarity < 0.99) {
      return {
        index: idx,
        word,
        heardWord: heardToken,
        startSec: win?.startSec,
        endSec: win?.endSec,
        timestampLabel: win?.timestampLabel,
        confidence: 60,
        status: 'possible_mistake',
        issueType: 'pronunciation_makhraj',
        ruleCategory: 'Harakat & Articulation',
        ruleName: 'Shaddah Emphasis Check',
        ruleNameUr: 'تشدید کی ادائیگی کی جانچ',
        mistake: 'Double-consonant Shaddah emphasis sounded light in the recognized recitation.',
        mistakeUr: 'اس کلمے میں تشدید کا دباؤ کچھ ہلکا محسوس ہوا۔',
        correction: `Hold the doubled letter slightly before releasing the vowel in "${word}".`,
        correctionUr: `"${word}" میں مشدد حرف پر واضح دباؤ دے کر پڑھیں۔`,
      };
    }

    // Verified Correct
    return {
      index: idx,
      word,
      heardWord: heardToken,
      startSec: win?.startSec,
      endSec: win?.endSec,
      timestampLabel: win?.timestampLabel,
      confidence: audioQuality === 'noisy' ? 76 : 90,
      status: 'correct',
      issueType: 'none',
      ruleCategory: primaryRule?.category || 'Makharij & Sifaat',
      ruleName: primaryRule?.rule,
      ruleNameUr: primaryRule?.ruleUr,
    };
  });

  const correctCount = assessedWords.filter((w) => w.status === 'correct').length;
  const needsImprovementCount = assessedWords.filter((w) => w.status === 'needs_improvement').length;
  const incorrectCount = assessedWords.filter((w) => w.status === 'incorrect').length;
  const possibleMistakeCount = assessedWords.filter((w) => w.status === 'possible_mistake').length;
  const unableToAssessCount = assessedWords.filter((w) => w.status === 'unable_to_assess').length;

  const assessedCleanCount = correctCount + needsImprovementCount + incorrectCount + possibleMistakeCount;
  const matchedWordsRatio =
    assessedCleanCount > 0 ? Math.round((correctCount / words.length) * 100) : undefined;
  const needsTeacherReview =
    audioQuality === 'noisy' ||
    verseAlignment !== 'matched' ||
    possibleMistakeCount > 0 ||
    unableToAssessCount > 0;

  const hasPronunciationErr = assessedWords.some(
    (w) => (w.status === 'incorrect' || w.status === 'possible_mistake') && w.issueType === 'pronunciation_makhraj'
  );
  const hasMakhrajErr = assessedWords.some(
    (w) => w.ruleCategory === 'Makharij al-Huruf' && w.status !== 'correct'
  );
  const hasTajweedErr = assessedWords.some(
    (w) => (w.status === 'needs_improvement' || w.status === 'incorrect' || w.status === 'possible_mistake') &&
      (w.issueType === 'tajweed_rule' || w.issueType === 'duration_timing')
  );

  const overallAssessment =
    incorrectCount === 0 && needsImprovementCount === 0 && possibleMistakeCount === 0 && verseAlignment === 'matched'
      ? `Clean recitation aligned with the target Ayah (${correctCount}/${words.length} words verified in ${recitationStyleDetected} tempo). Always confirm advanced subtle Makharij with a qualified teacher.`
      : `${correctCount}/${words.length} words aligned cleanly${incorrectCount > 0 ? `, ${incorrectCount} clear mistake(s)` : ''}${needsImprovementCount > 0 ? `, ${needsImprovementCount} Tajweed refinement(s)` : ''}${possibleMistakeCount > 0 ? `, ${possibleMistakeCount} possible slip(s) to verify` : ''}.`;

  const overallAssessmentUr =
    incorrectCount === 0 && needsImprovementCount === 0 && possibleMistakeCount === 0 && verseAlignment === 'matched'
      ? `تلاوت منتخب آیت کے مطابق صاف سنی گئی (${correctCount}/${words.length} کلمات درست)۔ مزید پختگی کے لیے مستند استاد سے مشافہہ بھی کریں۔`
      : `${words.length} میں سے ${correctCount} کلمات درست سنے گئے${incorrectCount > 0 ? `، ${incorrectCount} واضح غلطی` : ''}${needsImprovementCount > 0 ? `، ${needsImprovementCount} تجویدی اصلاح طلب` : ''}${possibleMistakeCount > 0 ? `، ${possibleMistakeCount} ممکنہ فرق قابلِ تصدیق` : ''}۔`;

  const recommendedPractice: string[] = [];
  const recommendedPracticeUr: string[] = [];

  for (const w of assessedWords) {
    if (w.status !== 'correct' && w.correction && recommendedPractice.length < 4) {
      recommendedPractice.push(`${w.word} (${w.timestampLabel || ''}): ${w.correction}`);
      recommendedPracticeUr.push(`${w.word} (${w.timestampLabel || ''}): ${w.correctionUr || w.correction}`);
    }
  }
  if (recommendedPractice.length === 0) {
    recommendedPractice.push('Listen to the verified Reference Qari recitation and compare Madd and stop timing side-by-side.');
    recommendedPracticeUr.push('مستند قاری کی تلاوت سن کر مد اور وقف کے انداز کا موازنہ کریں۔');
  }

  return {
    verseAlignment,
    audioQuality,
    transcribedArabicHeard: heardText || undefined,
    recitationPace,
    recitationStyleDetected,
    estimatedHarakahMs: baseHarakahMs,
    overallAssessment,
    overallAssessmentUr,
    summaryNote: `Engine: ${input.engineMode} · Tempo ~${baseHarakahMs}ms/harakah (${recitationStyleDetected}) · SNR ${metrics.estimatedSnrDb} dB · ${metrics.durationSec}s.`,
    summaryNoteUr: `رفتار: ~${baseHarakahMs}ms/حرکت (${recitationStyleDetected}) · آڈیو معیار: SNR ${metrics.estimatedSnrDb} dB · دورانیہ ${metrics.durationSec}s۔`,
    pronunciationSummary: hasPronunciationErr
      ? 'Pronunciation/letter differences were spotted — inspect highlighted words below.'
      : 'Recognized word pronunciation aligned with target verse.',
    pronunciationSummaryUr: hasPronunciationErr
      ? 'کچھ کلمات کے تلفظ میں فرق دیکھا گیا — نیچے تفصیل دیکھیں۔'
      : 'کلمات کا عمومی تلفظ منتخب آیت کے مطابق سنا گیا۔',
    makharijSummary: hasMakhrajErr
      ? 'Makhraj articulation drift noticed on specific Arabic letters.'
      : 'No major consonant Makhraj substitution detected.',
    makharijSummaryUr: hasMakhrajErr
      ? 'بعض حروف کے مخرج میں تبدیلی نوٹ کی گئی۔'
      : 'حروف کے مخارج میں کوئی نمایاں تبدیلی نہیں ملی۔',
    tajweedSummary: hasTajweedErr
      ? 'Review highlighted Madd elongation, Ghunnah resonance, or Qalqalah timing.'
      : rules.length > 0
        ? `Evaluated ${Array.from(new Set(rules.map((r) => r.category))).slice(0, 4).join(', ')} consistently.`
        : 'Timing and articulation remained balanced across this passage.',
    tajweedSummaryUr: hasTajweedErr
      ? 'نشان زدہ مد، غنہ یا قلقلہ کے قواعد پر توجہ دیں۔'
      : 'تلاوت کی رفتار اور تجویدی توازن مناسب رہا۔',
    matchedWordsRatio,
    correctCount,
    needsImprovementCount,
    incorrectCount,
    possibleMistakeCount,
    unableToAssessCount,
    needsTeacherReview,
    engineMode: input.engineMode,
    modelName: input.modelName,
    inferenceDurationMs: input.inferenceDurationMs,
    words: assessedWords,
    rulesEvaluated: Array.from(new Set(rules.map((r) => r.category))),
    recommendedPractice,
    recommendedPracticeUr,
    analyzedAt: Date.now(),
  };
}
