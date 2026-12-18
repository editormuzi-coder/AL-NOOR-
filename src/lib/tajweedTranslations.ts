import type {
  TajweedAnalysisResult,
  TajweedProgressStage,
  TajweedWordAssessment,
  TajweedWordStatus,
  VerseStudyRule,
} from './tajweedEngine';

export type AssessmentLang = 'ur' | 'roman' | 'en';

export function isAssessmentRtl(lang: AssessmentLang): boolean {
  return lang === 'ur';
}

export interface TajweedPanelCopy {
  switcherLabel: string;
  sectionWordByWord: string;
  countCorrect: string;
  countTiming: string;
  countMistakes: string;
  countVerify: string;
  countInconclusive: string;
  correctWordMsg: string;
  seeBelowMsg: string;
  correctionPrefix: string;
  correctPronunciationPrefix: string;
  practiceGuidancePrefix: string;
  whyInconclusivePrefix: string;
  verifyCuePrefix: string;
  observedPrefix: string;
  affectedLetterTitle: string;
  heardPrefix: string;
  playWordSegment: string;
  replayMyClip: string;
  stopReferenceQari: string;
  listenVerifiedQari: string;
  alertMismatchTitle: string;
  alertUnclearTitle: string;
  overallAssessmentHeading: string;
  pronunciationHeading: string;
  makharijHeading: string;
  tajweedRulesHeading: string;
  passageHeardHeading: string;
  wordAlignmentLabel: string;
  comparedPreviousPrefix: string;
  pronunciationMistakesHeading: string;
  tajweedViolationsHeading: string;
  timingRefinementsHeading: string;
  possibleMistakesHeading: string;
  correctWordsHeading: string;
  inconclusiveHeading: string;
  inconclusiveDesc: string;
  recommendedPracticeHeading: string;
  verifiedQariLabel: string;
  stopReferenceBtn: string;
  playVerifiedBtn: string;
  recordNewAttemptBtn: string;
  studyRulesHeading: string;
  studyRulesFallback: string;
  footerDisclaimer: string;
  loadingModelNote: string;
  analyzingNote: string;
}

export function getTajweedPanelCopy(lang: AssessmentLang): TajweedPanelCopy {
  if (lang === 'ur') {
    return {
      switcherLabel: 'تجزیہ کی زبان',
      sectionWordByWord: 'لفظ بہ لفظ تجوید و تلفظ جائزہ',
      countCorrect: 'درست',
      countTiming: 'اصلاح طلب',
      countMistakes: 'غلطیاں',
      countVerify: 'ممکنہ',
      countInconclusive: 'غیر واضح',
      correctWordMsg: 'اس کلمے کے مخارج اور قابلِ اطلاق قواعدِ تجوید درست ادا کیے گئے ہیں۔',
      seeBelowMsg: 'تفصیلات نیچے متعلقہ سیکشن میں ملاحظہ کریں۔',
      correctionPrefix: 'درست ادائیگی: ',
      correctPronunciationPrefix: 'درست تلفظ: ',
      practiceGuidancePrefix: 'مشق کا طریقہ: ',
      whyInconclusivePrefix: 'وجہ: ',
      verifyCuePrefix: 'ممکنہ فرق: ',
      observedPrefix: 'مشاہدہ: ',
      affectedLetterTitle: 'متعلقہ حرف',
      heardPrefix: 'سنا گیا: ',
      playWordSegment: 'اس کلمے کی آواز سنیں',
      replayMyClip: 'میرا کلپ سنیں',
      stopReferenceQari: 'حوالہ قراءت روکیں',
      listenVerifiedQari: 'مستند قاری سے سنیں',
      alertMismatchTitle: 'آڈیو منتخب آیت سے مطابقت نہیں رکھتی',
      alertUnclearTitle: 'آڈیو واضح نہیں تھی — بہتر ریکارڈنگ درکار ہے',
      overallAssessmentHeading: 'مجموعی جائزہ',
      pronunciationHeading: 'تلفظ و کلمات',
      makharijHeading: 'مخارج الحروف',
      tajweedRulesHeading: 'قواعدِ تجوید',
      passageHeardHeading: 'آڈیو میں سنی گئی قراءت',
      wordAlignmentLabel: 'کلمات کی مطابقت',
      comparedPreviousPrefix: 'پچھلی کوشش سے موازنہ: ',
      pronunciationMistakesHeading: 'تلفظ و مخارج کی غلطیاں',
      tajweedViolationsHeading: 'قواعدِ تجوید کی غلطیاں',
      timingRefinementsHeading: 'مد و غنہ و رفتار کی بہتری',
      possibleMistakesHeading: 'ممکنہ غلطیاں — براہ کرم تصدیق کریں',
      correctWordsHeading: 'درست پڑھے گئے کلمات',
      inconclusiveHeading: 'غیر واضح / ناقابلِ تصدیق کلمات',
      inconclusiveDesc:
        'ان کلمات پر آڈیو میں شور، کم آواز یا کٹ جانے کی وجہ سے یقینی فیصلہ نہیں ہو سکا۔ غلط نتیجہ ظاہر کرنے کے بجائے انہیں غیر واضح رکھا گیا ہے۔',
      recommendedPracticeHeading: 'تجویز کردہ مشق اور حوالہ قراءت',
      verifiedQariLabel: 'مستند قاری:',
      stopReferenceBtn: 'قراءت روکیں',
      playVerifiedBtn: 'مستند قراءت سنیں',
      recordNewAttemptBtn: 'نئی تلاوت ریکارڈ کریں',
      studyRulesHeading: 'اس آیت میں موجود اہم قواعدِ تجوید (مشق کے لیے)',
      studyRulesFallback: 'حروف کے مخارج، حرکات کی درست مقدار اور صاف تلفظ پر توجہ دیں۔',
      footerDisclaimer:
        'نوٹ: یہ بلٹ ان قرآن تجزیہ انجن آپ کی اصل آڈیو ریکارڈنگ کو پرکھتا ہے اور کسی بیرونی اے آئی کوٹہ کا محتاج نہیں۔ مکمل سند کے لیے مستند قاری سے مشق ضرور کریں۔',
      loadingModelNote: 'پہلی مرتبہ ماڈل ڈیوائس میں محفوظ ہو رہا ہے — آئندہ تجزیے فوری ہوں گے',
      analyzingNote: 'براہ کرم چند لمحے انتظار کریں',
    };
  }

  if (lang === 'roman') {
    return {
      switcherLabel: 'Tajziya ki Zaban',
      sectionWordByWord: 'Lafz-ba-Lafz Tajweed aur Talaffuz Jaiza',
      countCorrect: 'Durust',
      countTiming: 'Islaah Talab',
      countMistakes: 'Ghaltiyan',
      countVerify: 'Mumkina',
      countInconclusive: 'Ghair Wazeh',
      correctWordMsg:
        'Is kalime ke makharij aur laagu qawaid-e-Tajweed aapki recording mein durust ada hue hain.',
      seeBelowMsg: 'Tafseel neeche mutalliqa section mein dekhein.',
      correctionPrefix: 'Durust adaigi: ',
      correctPronunciationPrefix: 'Durust talaffuz: ',
      practiceGuidancePrefix: 'Mashq ka tareeqa: ',
      whyInconclusivePrefix: 'Wajah: ',
      verifyCuePrefix: 'Tasdeeq talab ishara: ',
      observedPrefix: 'Mushahida: ',
      affectedLetterTitle: 'Mutalliqa harf',
      heardPrefix: 'suna gaya: ',
      playWordSegment: 'Is Kalime ki Aawaz Sunein',
      replayMyClip: 'Mera Clip Sunein',
      stopReferenceQari: 'Qari ki Tilawat Rokein',
      listenVerifiedQari: 'Mustanad Qari se Sunein',
      alertMismatchTitle: 'Aapki tilawat muntakhib Aayat se mutabiqat nahi rakhti',
      alertUnclearTitle: 'Audio wazeh nahi thi — behtar recording darkaar hai',
      overallAssessmentHeading: 'Majmooi Jaiza',
      pronunciationHeading: 'Talaffuz o Kalimaat',
      makharijHeading: 'Makharij al-Huruf',
      tajweedRulesHeading: 'Qawaid-e-Tajweed',
      passageHeardHeading: 'Recording mein Suni Gayi Tilawat',
      wordAlignmentLabel: 'Kalimaat ki mutabiqat',
      comparedPreviousPrefix: 'Pichli koshish se muwazna: ',
      pronunciationMistakesHeading: 'Talaffuz aur Makharij ki Ghaltiyan',
      tajweedViolationsHeading: 'Qawaid-e-Tajweed ki Ghaltiyan',
      timingRefinementsHeading: 'Madd, Ghunnah aur Raftar ki Behtari',
      possibleMistakesHeading: 'Mumkina Ghaltiyan — Tasdeeq Karein',
      correctWordsHeading: 'Durust Parhe Gaye Kalimaat',
      inconclusiveHeading: 'Ghair Wazeh / Na-Qabil-e-Tasdeeq Kalimaat',
      inconclusiveDesc:
        'In kalimaat par shor, kam aawaz ya recording katne ki wajah se yaqeeni faisla nahi ho saka. Ghalat nateeja dikhane ke bajaye inhein ghair wazeh rakha gaya hai.',
      recommendedPracticeHeading: 'Tajweez Karda Mashq aur Hawala Tilawat',
      verifiedQariLabel: 'Mustanad Qari:',
      stopReferenceBtn: 'Tilawat Rokein',
      playVerifiedBtn: 'Mustanad Tilawat Sunein',
      recordNewAttemptBtn: 'Nayi Tilawat Record Karein',
      studyRulesHeading: 'Is Aayat ke Aham Qawaid-e-Tajweed (Mashq ke liye)',
      studyRulesFallback: 'Huruf ke makharij, harakat ki sahi miqdar aur saaf talaffuz par tawajjuh dein.',
      footerDisclaimer:
        'Note: Al-Noor ka built-in Quran tajziya engine aapki asal audio recording ko Hafs Tajweed usoolon par parakhta hai — kisi external AI credit ki zaroorat nahi. Mukammal sanad ke liye mustanad ustad se zaroor mashq karein.',
      loadingModelNote:
        'Pehli martaba built-in model device mein mehfooz ho raha hai — aainda tajziye foran honge',
      analyzingNote: 'Mustaqil built-in tajziya jari hai — barah-e-karam chand lamhe intezar karein',
    };
  }

  return {
    switcherLabel: 'Assessment Language',
    sectionWordByWord: 'Word-by-Word Tajweed Assessment',
    countCorrect: 'Correct',
    countTiming: 'Timing',
    countMistakes: 'Mistakes',
    countVerify: 'Verify',
    countInconclusive: 'Inconclusive',
    correctWordMsg: 'Articulation and applicable Tajweed rules on this word aligned cleanly in your audio.',
    seeBelowMsg: 'See detailed feedback in the sections below.',
    correctionPrefix: 'Correction: ',
    correctPronunciationPrefix: 'Correct pronunciation: ',
    practiceGuidancePrefix: 'Practice guidance: ',
    whyInconclusivePrefix: 'Why inconclusive: ',
    verifyCuePrefix: 'Acoustic cue to verify: ',
    observedPrefix: 'Observed in audio: ',
    affectedLetterTitle: 'Affected letter',
    heardPrefix: 'heard: ',
    playWordSegment: 'Play This Word Segment',
    replayMyClip: 'Replay My Clip',
    stopReferenceQari: 'Stop Reference Qari',
    listenVerifiedQari: 'Listen to Verified Qari',
    alertMismatchTitle: 'Recited passage did not match the selected verse',
    alertUnclearTitle: 'Recording clarity was insufficient for full Tajweed evaluation',
    overallAssessmentHeading: 'Overall Assessment',
    pronunciationHeading: 'Pronunciation',
    makharijHeading: 'Makharij',
    tajweedRulesHeading: 'Tajweed Rules',
    passageHeardHeading: 'Passage Heard in Recording',
    wordAlignmentLabel: 'Word alignment',
    comparedPreviousPrefix: 'Compared with previous attempt: ',
    pronunciationMistakesHeading: 'Pronunciation & Makharij Mistakes',
    tajweedViolationsHeading: 'Tajweed Rule Violations',
    timingRefinementsHeading: 'Timing & Tajweed Refinements',
    possibleMistakesHeading: 'Possible Mistakes — Further Verification',
    correctWordsHeading: 'Correctly Recited Words',
    inconclusiveHeading: 'Unclear / Unverified Assessments',
    inconclusiveDesc:
      'Audio here was quiet, cut short, or unclear. Rather than guessing, these words are marked for clearer re-recording or human verification.',
    recommendedPracticeHeading: 'Recommended Practice & Reference Audio',
    verifiedQariLabel: 'Verified Qari:',
    stopReferenceBtn: 'Stop Reference',
    playVerifiedBtn: 'Play Verified Recitation',
    recordNewAttemptBtn: 'Record New Attempt',
    studyRulesHeading: 'Applicable Tajweed Rules in This Passage',
    studyRulesFallback: 'Focus on clean Makharij articulation, accurate vowel lengths, and steady pace.',
    footerDisclaimer:
      'Powered independently by Al-Noor’s built-in Quran recitation analyzer against Hafs Tajweed principles — works repeatedly without external AI credits. For formal certification, practice with a qualified Quran teacher.',
    loadingModelNote: 'Caching built-in model on your device once — future analyses run instantly offline',
    analyzingNote: 'Independent built-in analysis — no external AI quota required',
  };
}

export function translateProgressHeading(
  stage: TajweedProgressStage | null | undefined,
  percent: number | undefined,
  lang: AssessmentLang
): string {
  const pctText = typeof percent === 'number' && percent > 0 ? ` (${percent}%)` : '';
  if (stage === 'loading_model') {
    if (lang === 'ur') return `بلٹ ان آن ڈیوائس قرآن ماڈل تیار ہو رہا ہے${pctText}…`;
    if (lang === 'roman') return `Built-in on-device Quran model tayyar ho raha hai${pctText}…`;
    return `Preparing built-in on-device Quran model${pctText}…`;
  }
  if (stage === 'transcribing') {
    if (lang === 'ur') return 'تلاوت کی آواز کو قرآنی حروف میں پرکھا جا رہا ہے…';
    if (lang === 'roman') return 'Tilawat ki aawaz ko Qurani huruf mein parakha ja raha hai…';
    return 'Listening to your recitation with the built-in Quran model…';
  }
  if (stage === 'evaluating') {
    if (lang === 'ur') return 'مخارج، مد، غنہ، قلقلہ اور تجوید کے قواعد جانچے جا رہے ہیں…';
    if (lang === 'roman') return 'Makharij, Madd, Ghunnah, Qalqalah aur Tajweed ke qawaid jaanche ja rahe hain…';
    return 'Checking Makharij, Madd lengths, Ghunnah, Qalqalah, and Tajweed timing…';
  }
  if (stage === 'fallback') {
    if (lang === 'ur') return 'مقامی بلٹ ان انجن پر تجزیہ منتقل کیا جا رہا ہے…';
    if (lang === 'roman') return 'Maqami built-in engine par tajziya muntaqil kiya ja raha hai…';
    return 'Running analysis through built-in local Quran engine…';
  }
  if (lang === 'ur') return 'آپ کی تلاوت کی آڈیو کا تجزیہ جاری ہے…';
  if (lang === 'roman') return 'Aapki tilawat ki audio ka tajziya jari hai…';
  return 'Analyzing your recitation audio…';
}

export function translateWordStatus(status: TajweedWordStatus, lang: AssessmentLang): string {
  const map: Record<TajweedWordStatus, Record<AssessmentLang, string>> = {
    correct: {
      en: 'Correct',
      ur: 'درست',
      roman: 'Durust',
    },
    incorrect: {
      en: 'Mistake',
      ur: 'غلطی',
      roman: 'Ghalti',
    },
    needs_improvement: {
      en: 'Tajweed Timing',
      ur: 'تجوید اصلاح',
      roman: 'Tajweed Timing',
    },
    possible_mistake: {
      en: 'Possible Mistake — Verify',
      ur: 'ممکنہ غلطی — تصدیق کریں',
      roman: 'Mumkina Ghalti — Tasdeeq Karein',
    },
    unable_to_assess: {
      en: 'Unclear / Unverified',
      ur: 'غیر واضح',
      roman: 'Ghair Wazeh',
    },
  };
  return map[status][lang];
}

export function translateAlignment(
  val: TajweedAnalysisResult['verseAlignment'],
  lang: AssessmentLang
): string {
  const map: Record<TajweedAnalysisResult['verseAlignment'], Record<AssessmentLang, string>> = {
    matched: {
      en: 'Matched passage',
      ur: 'آیت مکمل مطابقت رکھتی ہے',
      roman: 'Aayat mukammal mutabiqat rakhti hai',
    },
    partial: {
      en: 'Partial recitation',
      ur: 'جزوی آیت پڑھی گئی',
      roman: 'Juzwi Aayat parhi gayi',
    },
    mismatch: {
      en: 'Passage mismatch',
      ur: 'مختلف آیت یا کلام',
      roman: 'Mukhtalif Aayat ya kalam',
    },
    unclear: {
      en: 'Unclear passage',
      ur: 'غیر واضح آڈیو',
      roman: 'Ghair wazeh audio',
    },
  };
  return map[val][lang];
}

export function translateAudioQuality(
  val: TajweedAnalysisResult['audioQuality'],
  lang: AssessmentLang
): string {
  const map: Record<TajweedAnalysisResult['audioQuality'], Record<AssessmentLang, string>> = {
    good: {
      en: 'Clear audio',
      ur: 'صاف آڈیو',
      roman: 'Saaf audio',
    },
    noisy: {
      en: 'Background noise',
      ur: 'پس منظر شور',
      roman: 'Pas-manzar shor',
    },
    too_quiet: {
      en: 'Too quiet',
      ur: 'آواز بہت کم',
      roman: 'Aawaz bohat kam',
    },
    unclear: {
      en: 'Unclear audio',
      ur: 'غیر واضح',
      roman: 'Ghair wazeh',
    },
  };
  return map[val][lang];
}

export function translateRecitationStyle(
  val: TajweedAnalysisResult['recitationStyleDetected'] | undefined,
  lang: AssessmentLang
): string | null {
  if (!val || val === 'unclear') return null;
  if (val === 'tahqiq') {
    if (lang === 'ur') return 'تحقیق (ٹھہری ہوئی تلاوت)';
    if (lang === 'roman') return 'Tahqiq (thehri hui tilawat)';
    return 'Tahqiq (measured)';
  }
  if (val === 'hadr') {
    if (lang === 'ur') return 'حدر (تیز روانی)';
    if (lang === 'roman') return 'Hadr (tez rawani)';
    return 'Hadr (brisk)';
  }
  if (lang === 'ur') return 'تدویر (درمیانی رفتار)';
  if (lang === 'roman') return 'Tadwir (darmiyani raftar)';
  return 'Tadwir (moderate)';
}

export function translateEngineMode(
  mode: TajweedAnalysisResult['engineMode'] | undefined,
  lang: AssessmentLang
): string {
  if (mode === 'on-device-onnx') {
    if (lang === 'ur') return 'آن ڈیوائس قرآن ماڈل';
    if (lang === 'roman') return 'On-Device Quran Model';
    return 'Built-in On-Device Quran Model';
  }
  if (mode === 'local-server-onnx') {
    if (lang === 'ur') return 'مقامی بلٹ ان قرآن انجن';
    if (lang === 'roman') return 'Maqami Built-in Quran Engine';
    return 'Built-in Local Quran Engine';
  }
  if (lang === 'ur') return 'آواز کا صوتی تجزیہ';
  if (lang === 'roman') return 'Aawaz ka Sauti Tajziya';
  return 'Acoustic Signal Analyzer';
}

const CATEGORY_MAP: Record<string, Record<AssessmentLang, string>> = {
  Ghunnah: { en: 'Ghunnah', ur: 'غنہ', roman: 'Ghunnah' },
  'Noon Sakinah & Tanween': {
    en: 'Noon Sakinah & Tanween',
    ur: 'نون ساکن و تنوین',
    roman: 'Noon Sakinah aur Tanween',
  },
  Iqlab: { en: 'Iqlab', ur: 'اقلاب', roman: 'Iqlab' },
  Idgham: { en: 'Idgham', ur: 'ادغام', roman: 'Idgham' },
  Ikhfa: { en: 'Ikhfa', ur: 'اخفاء', roman: 'Ikhfa' },
  'Meem Sakinah': { en: 'Meem Sakinah', ur: 'میم ساکن', roman: 'Meem Sakinah' },
  Qalqalah: { en: 'Qalqalah', ur: 'قلقلہ', roman: 'Qalqalah' },
  Madd: { en: 'Madd', ur: 'مد', roman: 'Madd' },
  'Laam & Raa': { en: 'Laam & Raa', ur: 'لام و را', roman: 'Laam aur Raa' },
  'Tafkheem & Tarqeeq': {
    en: 'Tafkheem & Tarqeeq',
    ur: 'تفخیم و ترقیق',
    roman: 'Tafkheem aur Tarqeeq',
  },
  'Waqf & Ibtida': { en: 'Waqf & Ibtida', ur: 'وقف و ابتدا', roman: 'Waqf aur Ibtida' },
  'Audio Quality': { en: 'Audio Quality', ur: 'آڈیو معیار', roman: 'Audio Quality' },
  'Harakat & Articulation': {
    en: 'Harakat & Articulation',
    ur: 'حرکات و تلفظ',
    roman: 'Harakat aur Talaffuz',
  },
  'Makharij al-Huruf': {
    en: 'Makharij al-Huruf',
    ur: 'مخارج الحروف',
    roman: 'Makharij al-Huruf',
  },
  'Makharij & Sifaat': {
    en: 'Makharij & Sifaat',
    ur: 'مخارج و صفات',
    roman: 'Makharij aur Sifaat',
  },
};

function translateCategoryList(cats: string[], lang: AssessmentLang): string {
  return cats
    .map((c) => CATEGORY_MAP[c]?.[lang] ?? c)
    .join(lang === 'ur' ? '، ' : ', ');
}

interface RuleCopy {
  ur: string;
  roman: string;
  en: string;
  tipUr: string;
  tipRoman: string;
  tipEn: string;
}

const RULE_TABLE: Record<string, RuleCopy> = {
  'Ghunnah (Noon/Meem Mushaddadah)': {
    en: 'Ghunnah (Noon/Meem Mushaddadah)',
    ur: 'غنہ (مشدد نون/میم)',
    roman: 'Ghunnah (Mushaddad Noon/Meem)',
    tipEn: 'Hold nasal resonance (Ghunnah) on Noon/Meem Mushaddadah for 2 harakat.',
    tipUr: 'نون یا میم مشدد پر ناک میں آواز (غنہ) دو حرکات تک برقرار رکھیں۔',
    tipRoman: 'Mushaddad Noon ya Meem par naak mein aawaz (Ghunnah) 2 harakat tak barqarar rakhein.',
  },
  'Izhar Halqi': {
    en: 'Izhar Halqi',
    ur: 'اظہارِ حلقی',
    roman: 'Izhar-e-Halqi',
    tipEn:
      'Pronounce Noon Sakinah / Tanween clearly from its Makhraj without nasal stretching before throat letters.',
    tipUr: 'حروفِ حلقی سے پہلے نون ساکن یا تنوین کو بغیر غنہ کے واضح ادا کریں۔',
    tipRoman: 'Huruf-e-Halqi se pehle Noon Sakinah ya Tanween ko baghair Ghunnah ke wazeh ada karein.',
  },
  Iqlab: {
    en: 'Iqlab',
    ur: 'اقلاب',
    roman: 'Iqlab',
    tipEn: 'Convert Noon Sakinah / Tanween into a light hidden Meem with 2-count Ghunnah before Baa.',
    tipUr: 'ب سے پہلے نون ساکن یا تنوین کو میم میں بدل کر دو حرکات غنہ کے ساتھ ادا کریں۔',
    tipRoman: 'Baa se pehle Noon Sakinah ya Tanween ko Meem mein badal kar 2 harakat Ghunnah ke saath ada karein.',
  },
  'Idgham with Ghunnah': {
    en: 'Idgham with Ghunnah',
    ur: 'ادغام مع الغنہ',
    roman: 'Idgham ma’al Ghunnah',
    tipEn: 'Merge Noon Sakinah / Tanween into the next letter with a 2-count nasal Ghunnah.',
    tipUr: 'نون ساکن یا تنوین کو اگلے حرف میں دو حرکات غنہ کے ساتھ ملائیں۔',
    tipRoman: 'Noon Sakinah ya Tanween ko agle harf mein 2 harakat Ghunnah ke saath milayein.',
  },
  'Idgham without Ghunnah': {
    en: 'Idgham without Ghunnah',
    ur: 'ادغام بلا غنہ',
    roman: 'Idgham bila Ghunnah',
    tipEn: 'Merge completely into Lam/Raa cleanly without nasalization.',
    tipUr: 'لام یا را میں بغیر غنہ کے مکمل ادغام کریں۔',
    tipRoman: 'Lam ya Raa mein baghair Ghunnah ke mukammal idgham karein.',
  },
  'Ikhfa Haqiqi': {
    en: 'Ikhfa Haqiqi',
    ur: 'اخفائے حقیقی',
    roman: 'Ikhfa-e-Haqiqi',
    tipEn: 'Conceal Noon Sakinah / Tanween softly near the Makhraj of the next letter with 2-count Ghunnah.',
    tipUr: 'نون ساکن یا تنوین کو اگلے حرف کے مخرج کے قریب دو حرکات غنہ کے ساتھ چھپا کر پڑھیں۔',
    tipRoman:
      'Noon Sakinah ya Tanween ko agle harf ke makhraj ke qareeb 2 harakat Ghunnah ke saath chhupa kar parhein.',
  },
  'Ikhfa Shafawi': {
    en: 'Ikhfa Shafawi',
    ur: 'اخفائے شفوی',
    roman: 'Ikhfa-e-Shafawi',
    tipEn: 'Conceal Meem Sakinah softly with 2-count Ghunnah before Baa without clamping lips tightly.',
    tipUr: 'ب سے پہلے میم ساکن کو ہونٹ ہلکے ملا کر دو حرکات غنہ کے ساتھ ادا کریں۔',
    tipRoman: 'Baa se pehle Meem Sakinah ko hont halke mila kar 2 harakat Ghunnah ke saath ada karein.',
  },
  'Idgham Shafawi': {
    en: 'Idgham Shafawi',
    ur: 'ادغامِ شفوی',
    roman: 'Idgham-e-Shafawi',
    tipEn: 'Merge the two Meems smoothly with a 2-count Ghunnah.',
    tipUr: 'دونوں میم کو دو حرکات غنہ کے ساتھ ملا کر پڑھیں۔',
    tipRoman: 'Dono Meem ko 2 harakat Ghunnah ke saath mila kar parhein.',
  },
  'Izhar Shafawi': {
    en: 'Izhar Shafawi',
    ur: 'اظہارِ شفوی',
    roman: 'Izhar-e-Shafawi',
    tipEn: 'Close lips cleanly for Meem Sakinah and pronounce it clearly without nasal stretching.',
    tipUr: 'میم ساکن کو ہونٹ ملا کر واضح ادا کریں اور غنہ نہ کھینچیں۔',
    tipRoman: 'Meem Sakinah ko hont mila kar wazeh ada karein aur Ghunnah na kheinchein.',
  },
  'Qalqalah Kubra (At Stop)': {
    en: 'Qalqalah Kubra (At Stop)',
    ur: 'قلقلہ کبریٰ (وقف پر)',
    roman: 'Qalqalah Kubra (Waqf par)',
    tipEn: 'Release the Qalqalah letter (ق ط ب ج د) with a clean echoing bounce without adding a vowel.',
    tipUr: 'حرفِ قلقلہ (ق ط ب ج د) پر حرکت دیے بغیر واضح گونج/اچھال ادا کریں۔',
    tipRoman: 'Harf-e-Qalqalah (ق ط ب ج د) par harakat diye baghair wazeh goonj/uchhal ada karein.',
  },
  'Qalqalah Sughra': {
    en: 'Qalqalah Sughra',
    ur: 'قلقلہ صغریٰ',
    roman: 'Qalqalah Sughra',
    tipEn: 'Release the Qalqalah letter (ق ط ب ج د) with a clean echoing bounce without adding a vowel.',
    tipUr: 'حرفِ قلقلہ (ق ط ب ج د) پر حرکت دیے بغیر واضح گونج/اچھال ادا کریں۔',
    tipRoman: 'Harf-e-Qalqalah (ق ط ب ج د) par harakat diye baghair wazeh goonj/uchhal ada karein.',
  },
  'Madd Lazim (6 counts)': {
    en: 'Madd Lazim (6 counts)',
    ur: 'مدِ لازم (۶ حرکات)',
    roman: 'Madd-e-Lazim (6 harakat)',
    tipEn: 'Sustain the Madd elongation steadily for its required harakat count without pitch drop.',
    tipUr: 'مد کو اس کی مقررہ حرکات تک یکساں آواز کے ساتھ کھینچیں۔',
    tipRoman: 'Madd ko uski muqarrar 6 harakat tak yaksaan aawaz ke saath kheinchein.',
  },
  'Madd Wajib Muttasil (4–5 counts)': {
    en: 'Madd Wajib Muttasil (4–5 counts)',
    ur: 'مدِ واجب متصل (۴ تا ۵ حرکات)',
    roman: 'Madd-e-Wajib Muttasil (4–5 harakat)',
    tipEn: 'Sustain the Madd elongation steadily for its required harakat count without pitch drop.',
    tipUr: 'مد کو اس کی مقررہ حرکات تک یکساں آواز کے ساتھ کھینچیں۔',
    tipRoman: 'Madd ko uski muqarrar 4–5 harakat tak yaksaan aawaz ke saath kheinchein.',
  },
  'Madd Jaiz Munfasil (4–5 counts)': {
    en: 'Madd Jaiz Munfasil (4–5 counts)',
    ur: 'مدِ منفصل (۴ تا ۵ حرکات)',
    roman: 'Madd-e-Jaiz Munfasil (4–5 harakat)',
    tipEn: 'Sustain the Madd elongation steadily for its required harakat count without pitch drop.',
    tipUr: 'مد کو اس کی مقررہ حرکات تک یکساں آواز کے ساتھ کھینچیں۔',
    tipRoman: 'Madd ko uski muqarrar 4–5 harakat tak yaksaan aawaz ke saath kheinchein.',
  },
  'Madd Far’i (4–5 counts)': {
    en: 'Madd Far’i (4–5 counts)',
    ur: 'مدِ فرعی (۴ تا ۵ حرکات)',
    roman: 'Madd-e-Far’i (4–5 harakat)',
    tipEn: 'Sustain the Madd elongation steadily for its required harakat count without pitch drop.',
    tipUr: 'مد کو اس کی مقررہ حرکات تک یکساں آواز کے ساتھ کھینچیں۔',
    tipRoman: 'Madd ko uski muqarrar 4–5 harakat tak yaksaan aawaz ke saath kheinchein.',
  },
  'Madd Tabee’i (2 counts)': {
    en: 'Madd Tabee’i (2 counts)',
    ur: 'مدِ طبیعی (۲ حرکات)',
    roman: 'Madd-e-Tabee’i (2 harakat)',
    tipEn: 'Maintain the natural 2-count elongation evenly—neither rushed nor over-stretched.',
    tipUr: 'مدِ اصلی/طبیعی کو دو حرکات کے برابر متوازن رکھیں۔',
    tipRoman: 'Madd-e-Asli / Tabee’i ko 2 harakat ke barabar mutawazin rakhein — na jaldi karein na zyada kheinchein.',
  },
  'Tarqeeq of Lafz al-Jalalah (Light Lam)': {
    en: 'Tarqeeq of Lafz al-Jalalah (Light Lam)',
    ur: 'لفظِ اللہ کا باریک لام (ترقیق)',
    roman: 'Lafz-e-Allah ka Bareek Lam (Tarqeeq)',
    tipEn: 'Pronounce Lam in Allah lightly (Tarqeeq) because it is preceded by a Kasra.',
    tipUr: 'ماقبل زیر کی وجہ سے لفظِ اللہ کا لام باریک ادا کریں۔',
    tipRoman: 'Ma-qabl Zer (Kasra) ki wajah se Lafz-e-Allah ka Lam bareek ada karein.',
  },
  'Tafkheem of Lafz al-Jalalah (Heavy Lam)': {
    en: 'Tafkheem of Lafz al-Jalalah (Heavy Lam)',
    ur: 'لفظِ اللہ کا پُر لام (تفخیم)',
    roman: 'Lafz-e-Allah ka Pur Lam (Tafkheem)',
    tipEn: 'Pronounce Lam in Allah with a full, heavy tongue elevation (Tafkheem).',
    tipUr: 'لفظِ اللہ کا لام زبان کی جڑ اٹھا کر پُر (موٹا) ادا کریں۔',
    tipRoman: 'Lafz-e-Allah ka Lam zaban ki jarh utha kar pur (mota) ada karein.',
  },
  'Isti’la / Tafkheem': {
    en: 'Isti’la / Tafkheem',
    ur: 'تفخیم (حروفِ مستعلیہ)',
    roman: 'Tafkheem (Huruf-e-Musta’liyah)',
    tipEn: 'Elevate the back of the tongue for full-mouth heaviness on Isti‘la letters (خ ص ض غ ط ظ ق).',
    tipUr: 'حروفِ مستعلیہ (خ ص ض غ ط ظ ق) کو پُر اور موٹا ادا کریں۔',
    tipRoman: 'Huruf-e-Musta’liyah (خ ص ض غ ط ظ ق) ko zaban ka pichla hissa utha kar pur aur mota ada karein.',
  },
  'Raa Mufakhamah (Heavy Raa)': {
    en: 'Raa Mufakhamah (Heavy Raa)',
    ur: 'رائے مفخمہ (پُر را)',
    roman: 'Raa Mufakhamah (Pur Raa)',
    tipEn: 'Articulate Raa with Tafkheem (full mouth) on Fatha/Damma.',
    tipUr: 'زبر یا پیش کی وجہ سے را کو پُر ادا کریں۔',
    tipRoman: 'Zabar ya Pesh ki wajah se Raa ko pur (mota) ada karein.',
  },
  'Raa Muraqqaqah (Light Raa)': {
    en: 'Raa Muraqqaqah (Light Raa)',
    ur: 'رائے مرققہ (باریک را)',
    roman: 'Raa Muraqqaqah (Bareek Raa)',
    tipEn: 'Keep Raa light and flat on Kasra without heaviness.',
    tipUr: 'زیر کی وجہ سے را کو باریک ادا کریں۔',
    tipRoman: 'Zer (Kasra) ki wajah se Raa ko bareek ada karein.',
  },
  'Waqf (Stop Sign)': {
    en: 'Waqf (Stop Sign)',
    ur: 'وقف کی علامت',
    roman: 'Waqf ki Alamat',
    tipEn: 'Observe the Mushaf stop mark cleanly, applying sukoon/Qalqalah/Madd Arid if stopping.',
    tipUr: 'وقف کی علامت کے مطابق ٹھہراؤ، سکون یا مدِ عارض کا خیال رکھیں۔',
    tipRoman: 'Waqf ki alamat ke mutabiq thehrao, sukoon, Qalqalah ya Madd-e-Aarid ka khayal rakhein.',
  },
  'Audio Too Quiet / Silent': {
    en: 'Audio Too Quiet / Silent',
    ur: 'آواز بہت مدہم یا خاموش',
    roman: 'Aawaz Bohat Kam ya Khamosh',
    tipEn: 'Record again in a quiet room speaking clearly 10–15 cm from your microphone.',
    tipUr: 'پرسکون ماحول میں مائیکروفون کے قریب واضح آواز میں دوبارہ ریکارڈ کریں۔',
    tipRoman: 'Pursukoon mahol mein microphone ke qareeb wazeh aawaz mein dobara record karein.',
  },
  'Unclear Audio': {
    en: 'Unclear Audio',
    ur: 'غیر واضح آڈیو',
    roman: 'Ghair Wazeh Audio',
    tipEn: 'Record again in a quiet room speaking clearly 10–15 cm from your microphone.',
    tipUr: 'پرسکون ماحول میں مائیکروفون کے قریب واضح آواز میں دوبارہ ریکارڈ کریں۔',
    tipRoman: 'Pursukoon mahol mein microphone ke qareeb wazeh aawaz mein dobara record karein.',
  },
  'Passage Mismatch': {
    en: 'Passage Mismatch',
    ur: 'آیت میں عدم مطابقت',
    roman: 'Aayat mein Adam-e-Mutabiqat',
    tipEn: 'Ensure you selected the matching Surah & Ayah, then recite the displayed Arabic text clearly.',
    tipUr: 'یقینی بنائیں کہ درست سورت اور آیت منتخب ہے اور لکھی ہوئی آیت واضح تلاوت کریں۔',
    tipRoman: 'Yaqeeni banayein ke durust Surah aur Aayat muntakhib hai aur likhi hui Aayat wazeh tilawat karein.',
  },
  'Partial / Cut-off Audio': {
    en: 'Partial / Cut-off Audio',
    ur: 'نامکمل آڈیو / کٹا ہوا حصہ',
    roman: 'Namukammal Audio / Kata Hua Hissa',
    tipEn: 'Recording ended before this final word was clearly captured.',
    tipUr: 'یہ آخری کلمہ ریکارڈنگ ختم ہونے سے پہلے واضح ریکارڈ نہیں ہو سکا۔',
    tipRoman: 'Yeh aakhri kalima recording khatam hone se pehle wazeh record nahi ho saka.',
  },
  'Skipped or Unrecognized Word': {
    en: 'Skipped or Unrecognized Word',
    ur: 'کلمہ چھوٹ گیا یا غیر واضح',
    roman: 'Kalima Chhoot Gaya ya Ghair Wazeh',
    tipEn: 'Articulate this word clearly in sequence.',
    tipUr: 'کلمے کو ترتیب کے ساتھ واضح ادا کریں۔',
    tipRoman: 'Is kalime ko tarteeb ke saath wazeh ada karein.',
  },
  'Word Pronunciation Mismatch': {
    en: 'Word Pronunciation Mismatch',
    ur: 'تلفظ میں فرق',
    roman: 'Talaffuz mein Farq',
    tipEn: 'Check each root letter and vowel carefully.',
    tipUr: 'ہر حرف اور حرکت کو درست مخرج سے پڑھیں۔',
    tipRoman: 'Har harf aur harakat ko durust makhraj se parhein.',
  },
  'Possible Letter / Harakat Slip (Verify)': {
    en: 'Possible Letter / Harakat Slip (Verify)',
    ur: 'ممکنہ مخرج یا حرکت کا فرق (تصدیق کریں)',
    roman: 'Mumkina Makhraj ya Harakat ka Farq (Tasdeeq Karein)',
    tipEn: 'Verify clear articulation of all letters and vowels.',
    tipUr: 'تمام حروف و حرکات کی ادائیگی واضح رکھیں۔',
    tipRoman: 'Tamam huruf o harakat ki adaigi wazeh rakhein.',
  },
  'Shaddah Emphasis Check': {
    en: 'Shaddah Emphasis Check',
    ur: 'تشدید کی ادائیگی کی جانچ',
    roman: 'Tashdeed ki Adaigi ki Jaanch',
    tipEn: 'Hold the doubled letter slightly before releasing the vowel.',
    tipUr: 'مشدد حرف پر واضح دباؤ دے کر پڑھیں۔',
    tipRoman: 'Mushaddad harf par wazeh dabao de kar parhein.',
  },
};

export function translateStudyRule(
  item: VerseStudyRule,
  lang: AssessmentLang
): { rule: string; tip: string } {
  const entry = RULE_TABLE[item.rule];
  if (entry) {
    return {
      rule: entry[lang],
      tip: lang === 'ur' ? entry.tipUr : lang === 'roman' ? entry.tipRoman : entry.tipEn,
    };
  }
  // Exact tip matcher fallback
  const byTip = Object.values(RULE_TABLE).find((r) => r.tipEn === item.tip);
  return {
    rule: lang === 'ur' ? item.ruleUr || item.rule : item.rule,
    tip: byTip
      ? lang === 'ur'
        ? byTip.tipUr
        : lang === 'roman'
          ? byTip.tipRoman
          : byTip.tipEn
      : lang === 'ur'
        ? item.tipUr || item.tip
        : item.tip,
  };
}

interface MakhrajPairTranslations {
  noteEn: string;
  noteUr: string;
  noteRoman: string;
  fixEn: string;
  fixUr: string;
  fixRoman: string;
}

const MAKHRAJ_PAIR_TRANSLATIONS: MakhrajPairTranslations[] = [
  {
    noteEn: 'Heavy ط (Taa) drifted toward light ت (Taa) — lacked Isti‘la tongue-root elevation.',
    noteUr: 'پُر حرف ط کی آواز باریک ت کی طرف مائل سنی گئی (تفخیم کم رہی)۔',
    noteRoman: 'Pur harf ط ki aawaz bareek ت ki taraf mael suni gayi (Tafkheem kam rahi).',
    fixEn: 'Press the tongue tip behind upper teeth while raising the back of the tongue.',
    fixUr: 'زبان کی نوک اوپر کے دانتوں کی جڑ پر رکھیں اور پچھلا حصہ اوپر اٹھا کر ط کو موٹا پڑھیں۔',
    fixRoman: 'Zaban ki nok oopar ke danton ki jarh par rakhein aur pichla hissa utha kar ط ko mota parhein.',
  },
  {
    noteEn: 'Heavy ص (Saad) sounded thin like light س (Seen).',
    noteUr: 'موٹا حرف ص باریک س جیسا سنائی دیا۔',
    noteRoman: 'Mota harf ص bareek س jaisa sunai diya.',
    fixEn: 'Elevate the back tongue and round cavity slightly for full-mouth Safir on ص.',
    fixUr: 'زبان کی جڑ اٹھا کر ص کو پُر آواز اور سیٹی (صفیر) کے ساتھ ادا کریں۔',
    fixRoman: 'Zaban ki jarh utha kar ص ko pur aawaz aur halka Safir (seeti) ke saath ada karein.',
  },
  {
    noteEn: 'Emphatic ض (Daad) sounded close to د (Daal) or ذ.',
    noteUr: 'حرف ض کی ادائیگی د یا ذ کی طرح سنائی دی۔',
    noteRoman: 'Harf ض ki adaigi د ya ذ ki tarah sunai di.',
    fixEn: 'Press the lateral edge of the tongue against upper molars with Istitalah fullness.',
    fixUr: 'زبان کی کروٹ اوپر کی داڑھوں سے لگا کر پُر آواز کے ساتھ ض ادا کریں۔',
    fixRoman: 'Zaban ki karwat oopar ki daarhon se laga kar pur aawaz ke saath ض ada karein.',
  },
  {
    noteEn: 'Heavy ظ (Zaa) sounded thin like ذ (Dhaal) or ز.',
    noteUr: 'پُر حرف ظ باریک ذ یا ز جیسا سنائی دیا۔',
    noteRoman: 'Pur harf ظ bareek ذ ya ز jaisa sunai diya.',
    fixEn: 'Keep tongue tip between teeth with elevated back tongue for Tafkheem on ظ.',
    fixUr: 'زبان کی نوک سامنے کے دانتوں پر رکھتے ہوئے پچھلا حصہ اٹھا کر ظ کو پُر پڑھیں۔',
    fixRoman: 'Zaban ki nok samne ke danton par rakhte hue pichla hissa utha kar ظ ko pur parhein.',
  },
  {
    noteEn: 'Heavy interdental ظ sounded like buzzing ز.',
    noteUr: 'حرف ظ کی جگہ ز کی آواز سنائی دی۔',
    noteRoman: 'Harf ظ ki jagah ز ki aawaz sunai di.',
    fixEn: 'Place the tongue tip gently under the edge of top incisors and keep it heavy.',
    fixUr: 'زبان کی نوک اوپر کے سامنے والے دانتوں کے کنارے سے لگا کر ظ کو موٹا ادا کریں۔',
    fixRoman: 'Zaban ki nok oopar ke samne wale danton ke kinare se laga kar ظ ko mota ada karein.',
  },
  {
    noteEn: 'Deep uvular ق (Qaaf) drifted forward toward ك (Kaaf).',
    noteUr: 'حرف ق کو حلق کے قریب سے پُر پڑھنے کے بجائے باریک ک جیسا پڑھا گیا۔',
    noteRoman: 'Harf ق ko halq ke qareeb se pur parhne ke bajaye bareek ك jaisa parha gaya.',
    fixEn: 'Articulate ق from the deepest tongue root against the soft palate with fullness.',
    fixUr: 'زبان کی جڑ کو نرم تالو سے لگا کر ق کو گہرائی اور پُر آواز کے ساتھ ادا کریں۔',
    fixRoman: 'Zaban ki jarh ko narm talu se laga kar ق ko gehrai aur pur aawaz ke saath ada karein.',
  },
  {
    noteEn: 'Middle-throat ح (Haa) drifted toward chest-throat ه (Haa).',
    noteUr: 'درمیانی حلق سے نکلنے والی ح باریک ہ کی طرف چلی گئی۔',
    noteRoman: 'Darmiyani halq se nikalne wali ح bareek ه ki taraf chali gayi.',
    fixEn: 'Constrict the middle pharynx softly for a clear, breathy ح without harshness.',
    fixUr: 'درمیانی حلق سے صاف اور واضح آواز کے ساتھ ح ادا کریں۔',
    fixRoman: 'Darmiyani halq se saaf aur wazeh aawaz ke saath ح ada karein.',
  },
  {
    noteEn: 'Middle-throat ع (‘Ayn) weakened toward Hamza (ء/ا).',
    noteUr: 'حرف ع کی مخرجی آواز کمزور ہو کر ہمزہ یا الف جیسی لگی۔',
    noteRoman: 'Harf ع ki makhraji aawaz kamzor ho kar Hamza (ء/ا) jaisi lagi.',
    fixEn: 'Engage the middle throat gently with sustained voiced resonance for ع.',
    fixUr: 'درمیانی حلق کو ہلکا سا دبا کر ع کی مخصوص گہری آواز نکالیں۔',
    fixRoman: 'Darmiyani halq ko halka sa daba kar ع ki makhsoos gehri aawaz nikalein.',
  },
  {
    noteEn: 'Middle-throat ع (‘Ayn) sounded clipped like Hamza.',
    noteUr: 'ع کو ہمزہ کی طرح مختصر کر دیا گیا۔',
    noteRoman: 'Harf ع ko Hamza ki tarah mukhtasar kar diya gaya.',
    fixEn: 'Hold smooth voiced vibration from the middle throat rather than snapping shut.',
    fixUr: 'حلق کے درمیان سے ع کو روانی کے ساتھ ادا کریں۔',
    fixRoman: 'Halq ke darmiyan se ع ko rawani ke saath ada karein.',
  },
  {
    noteEn: 'Interdental ث (Thaa) drifted toward sibilant س.',
    noteUr: 'حرف ث کو زبان دانتوں سے لگائے بغیر س جیسا پڑھا گیا۔',
    noteRoman: 'Harf ث ko zaban danton se lagaye baghair س jaisa parha gaya.',
    fixEn: 'Place tongue tip softly against the upper incisor edge without whistling.',
    fixUr: 'زبان کی نوک اوپر کے ثنایا دانتوں کے کنارے پر رکھ کر بغیر سیٹی ث پڑھیں۔',
    fixRoman: 'Zaban ki nok oopar ke samne wale danton ke kinare par rakh kar baghair seeti ث parhein.',
  },
  {
    noteEn: 'Interdental ذ (Dhaal) sounded like buzzing ز.',
    noteUr: 'حرف ذ کو ز کی طرح سیٹی کے ساتھ پڑھا گیا۔',
    noteRoman: 'Harf ذ ko ز ki tarah seeti ke saath parha gaya.',
    fixEn: 'Touch tongue tip to the edge of upper front teeth smoothly without buzzing.',
    fixUr: 'زبان کی نوک اوپر کے دانتوں کے سرے سے لگا کر نرمی سے ذ ادا کریں۔',
    fixRoman: 'Zaban ki nok oopar ke danton ke sire se laga kar narmi se ذ ada karein.',
  },
  {
    noteEn: 'Voiced غ (Ghayn) devoiced toward خ (Khaa).',
    noteUr: 'حرف غ میں آواز خ کی طرف مائل سنائی دی۔',
    noteRoman: 'Harf غ mein aawaz خ ki taraf mael sunai di.',
    fixEn: 'Keep vocal cord vibration active in the upper throat for voiced غ.',
    fixUr: 'اوپری حلق میں صوتی لرزش برقرار رکھ کر غ کو واضح ادا کریں۔',
    fixRoman: 'Oopari halq mein sauti larzish barqarar rakh kar غ ko wazeh ada karein.',
  },
];

function translateMistakeText(item: TajweedWordAssessment, lang: AssessmentLang): string | undefined {
  if (!item.mistake && !item.mistakeUr) return undefined;
  if (lang === 'en') return item.mistake || item.mistakeUr;
  if (lang === 'ur' && item.mistakeUr) return item.mistakeUr;

  const src = item.mistake || '';

  // Early-exit: audio quality
  if (src.startsWith('Microphone captured very low or silent signal')) {
    return lang === 'ur'
      ? item.mistakeUr || 'آواز بہت کم یا خاموش تھی، اس لیے اس کلمے کا یقینی تجزیہ ممکن نہیں ہو سکا۔'
      : 'Microphone par aawaz bohat kam ya khamosh thi; is kalime ka yaqeeni tajziya nahi ho saka.';
  }
  if (src.startsWith('Heavy clipping or background noise prevented')) {
    return lang === 'ur'
      ? item.mistakeUr || 'شور یا آواز کی خرابی کی وجہ سے اس کلمے کی جانچ یقینی نہیں ہو سکی۔'
      : 'Zyada shor ya aawaz ki kharabi ki wajah se is kalime ki yaqeeni jaanch nahi ho saki.';
  }

  // Early-exit: passage mismatch
  const mismatchHeard = src.match(/^The audio did not match this target Ayah \(model heard: "(.+)"\)\.$/);
  if (mismatchHeard) {
    return lang === 'ur'
      ? item.mistakeUr || `ریکارڈ شدہ آواز منتخب آیت سے مطابقت نہیں رکھتی (سنا گیا کلام: "${mismatchHeard[1]}")۔`
      : `Record shuda aawaz is muntakhib Aayat se mutabiqat nahi rakhti (suna gaya kalam: "${mismatchHeard[1]}").`;
  }
  if (src === 'Recorded speech could not be matched to the selected Quranic passage.') {
    return lang === 'ur'
      ? item.mistakeUr || 'آواز منتخب قرآنی آیت سے مطابقت نہیں رکھ سکی۔'
      : 'Record shuda aawaz muntakhib Qurani Aayat se mutabiqat nahi rakh saki.';
  }

  // Tail cut-off
  if (src === 'Recording ended before this final word was clearly captured.') {
    return lang === 'ur'
      ? item.mistakeUr || 'یہ آخری کلمہ ریکارڈنگ ختم ہونے سے پہلے واضح ریکارڈ نہیں ہو سکا۔'
      : 'Yeh aakhri kalima recording khatam hone se pehle wazeh record nahi ho saka.';
  }

  // Omitted / Skipped word
  if (/was omitted or sounded substantially different/.test(src)) {
    return lang === 'ur'
      ? item.mistakeUr || `کلمہ "${item.word}" تلاوت میں چھوٹ گیا یا کافی مختلف سنائی دیا۔`
      : `Kalima "${item.word}" tilawat mein chhoot gaya ya bilkul mukhtalif sunai diya.`;
  }

  // Makhraj substitution direct & reversed
  const makhrajDirect = MAKHRAJ_PAIR_TRANSLATIONS.find((m) => m.noteEn === src);
  if (makhrajDirect) {
    return lang === 'ur' ? makhrajDirect.noteUr : makhrajDirect.noteRoman;
  }
  const reversedMakhraj = src.match(/^Light letter (.) drifted toward heavy\/adjacent (.)\.$/);
  if (reversedMakhraj) {
    return lang === 'ur'
      ? item.mistakeUr || `حرف ${reversedMakhraj[1]} کی آواز ${reversedMakhraj[2]} کی طرف مائل سنائی دی۔`
      : `Halka harf ${reversedMakhraj[1]} ki aawaz ${reversedMakhraj[2]} ki taraf mael sunai di.`;
  }

  // Substitution mismatch
  const heardInstead = src.match(/^Heard "(.+?)" instead of "(.+?)"\.$/);
  if (heardInstead) {
    return lang === 'ur'
      ? item.mistakeUr || `"${heardInstead[2]}" کی جگہ "${heardInstead[1]}" جیسی آواز سنائی دی۔`
      : `"${heardInstead[2]}" ki jagah "${heardInstead[1]}" jaisi aawaz sunai di.`;
  }

  // Possible slip
  const driftMatch = src.match(
    /^Slight phonetic drift detected \(model heard "(.+?)"\)\. Please replay this timestamp to verify\.$/
  );
  if (driftMatch) {
    return lang === 'ur'
      ? item.mistakeUr ||
          `اس کلمے کے تلفظ میں ہلکا سا فرق محسوس ہوا ("${driftMatch[1]}") — براہ کرم اپنا کلپ دوبارہ سن کر تصدیق کریں۔`
      : `Is kalime ke talaffuz mein halka sa farq mehsoos hua ("${driftMatch[1]}") — barah-e-karam apna clip dobara sun kar tasdeeq karein.`;
  }

  // Madd timing
  const maddMatch = src.match(
    /^Sustained vowel segment measured ~(\d+)ms, shorter than expected (.+?) relative to your tempo \(~(\d+)ms\/harakah\)\.$/
  );
  if (maddMatch) {
    const [, ms, ruleStr, tempo] = maddMatch;
    const romanRule = RULE_TABLE[ruleStr]?.roman ?? ruleStr;
    return lang === 'ur'
      ? item.mistakeUr || `اس مد کی مقدار تقریباً ${ms}ms سنی گئی جو آپ کی رفتار کے حساب سے کم ہے۔`
      : `Is Madd ki miqdar taqreeban ${ms}ms suni gayi, jo aapki raftar (~${tempo}ms/harakah) ke mutabiq ${romanRule} se kam hai.`;
  }

  // Ghunnah timing
  const nasalMatch = src.match(/^Low nasal resonance hold detected \(~(\d+)ms\)/);
  if (nasalMatch) {
    const [, ms] = nasalMatch;
    return lang === 'ur'
      ? item.mistakeUr || 'اس کلمے میں غنہ کی گونج مختصر سنی گئی — براہ کرم دو حرکات غنہ واضح برقرار رکھیں۔'
      : `Is kalime mein Ghunnah ki goonj kam (~${ms}ms) suni gayi — barah-e-karam 2 harakat Ghunnah wazeh barqarar rakhein.`;
  }

  // Qalqalah bounce
  if (src.startsWith('Echoing Qalqalah release bounce at the final stop was subtle')) {
    return lang === 'ur'
      ? item.mistakeUr || 'آخری حرفِ قلقلہ پر اچھال/گونج ہلکی محسوس ہوئی — واضح قلقلہ کی تصدیق کریں۔'
      : 'Aakhri harf-e-Qalqalah par uchhal/goonj halki mehsoos hui — wazeh Qalqalah ki tasdeeq karein.';
  }

  // Shaddah emphasis
  if (src.startsWith('Double-consonant Shaddah emphasis sounded light')) {
    return lang === 'ur'
      ? item.mistakeUr || 'اس کلمے میں تشدید کا دباؤ کچھ ہلکا محسوس ہوا۔'
      : 'Is kalime mein Tashdeed ka dabao kuch halka mehsoos hua.';
  }

  return lang === 'ur' ? item.mistakeUr || src : src;
}

function translateCorrectionText(item: TajweedWordAssessment, lang: AssessmentLang): string | undefined {
  if (!item.correction && !item.correctionUr) return undefined;
  if (lang === 'en') return item.correction || item.correctionUr;
  if (lang === 'ur' && item.correctionUr) return item.correctionUr;

  const src = item.correction || '';

  if (src === 'Record again in a quiet room speaking clearly 10–15 cm from your microphone.') {
    return lang === 'ur'
      ? item.correctionUr || 'پرسکون ماحول میں مائیکروفون کے قریب واضح آواز میں دوبارہ ریکارڈ کریں۔'
      : 'Pursukoon kamre mein microphone se 10–15 cm door reh kar wazeh aawaz mein dobara record karein.';
  }
  if (src === 'Ensure you selected the matching Surah & Ayah, then recite the displayed Arabic text clearly.') {
    return lang === 'ur'
      ? item.correctionUr || 'یقینی بنائیں کہ درست سورت اور آیت منتخب ہے اور لکھی ہوئی آیت واضح تلاوت کریں۔'
      : 'Yaqeeni banayein ke durust Surah aur Aayat muntakhib hai, phir likhi hui Aayat wazeh tilawat karein.';
  }
  if (/^Recite all words through the end including /.test(src)) {
    return lang === 'ur'
      ? item.correctionUr || `آیت کو آخر تک مکمل پڑھیں بشمول "${item.word}"۔`
      : `Aayat ko aakhir tak mukammal parhein bashamool "${item.word}".`;
  }
  if (/^Articulate ".+?" clearly in sequence\.$/.test(src)) {
    return lang === 'ur'
      ? item.correctionUr || `کلمہ "${item.word}" کو ترتیب کے ساتھ واضح ادا کریں۔`
      : `Kalima "${item.word}" ko tarteeb ke saath wazeh ada karein.`;
  }
  if (/^Check each root letter and vowel in ".+?"\.$/.test(src)) {
    return lang === 'ur'
      ? item.correctionUr || `"${item.word}" کے ہر حرف اور حرکت کو درست مخرج سے پڑھیں۔`
      : `"${item.word}" ke har harf aur harakat ko durust makhraj se parhein.`;
  }
  if (/^Verify clear articulation of all letters and vowels in ".+?"\.$/.test(src)) {
    return lang === 'ur'
      ? item.correctionUr || `"${item.word}" کے تمام حروف و حرکات کی ادائیگی واضح رکھیں۔`
      : `"${item.word}" ke tamam huruf o harakat ki wazeh adaigi ki tasdeeq karein.`;
  }
  if (/^Hold the doubled letter slightly before releasing the vowel in ".+?"\.$/.test(src)) {
    return lang === 'ur'
      ? item.correctionUr || `"${item.word}" میں مشدد حرف پر واضح دباؤ دے کر پڑھیں۔`
      : `"${item.word}" mein mushaddad harf par thora wazeh dabao de kar parhein.`;
  }

  const makhrajFix = MAKHRAJ_PAIR_TRANSLATIONS.find((m) => m.fixEn === src);
  if (makhrajFix) {
    return lang === 'ur' ? makhrajFix.fixUr : makhrajFix.fixRoman;
  }

  const ruleByTip = Object.values(RULE_TABLE).find((r) => r.tipEn === src);
  if (ruleByTip) {
    return lang === 'ur' ? ruleByTip.tipUr : ruleByTip.tipRoman;
  }

  return lang === 'ur' ? item.correctionUr || src : src;
}

function translatePracticeGuidance(item: TajweedWordAssessment, lang: AssessmentLang): string | undefined {
  if (!item.practiceGuidance && !item.practiceGuidanceUr) return undefined;
  if (lang === 'en') return item.practiceGuidance || item.practiceGuidanceUr;
  if (lang === 'ur' && item.practiceGuidanceUr) return item.practiceGuidanceUr;

  const src = item.practiceGuidance || '';
  if (src === 'Play the Reference Qari audio for this Ayah and repeat this word slowly.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'قاری کی تلاوت سن کر اس کلمے کو الگ سے دہرائیں۔'
      : 'Is Aayat ki Qari tilawat sunein aur is kalime ko aahista alag se dohrayein.';
  }
  if (src === 'Practice alternating between the correct and confused letter slowly.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'درست حرف اور ملتے جلتے حرف کے فرق کے ساتھ بار بار مشق کریں۔'
      : 'Durust harf aur milte julte harf ke farq ke saath aahista baar baar mashq karein.';
  }
  if (src === 'Listen to the Reference Qari clip around this timestamp.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'اس حصے پر قاری کی تلاوت سن کر اپنا تلفظ درست کریں۔'
      : 'Is hisse par mustanad Qari ki tilawat sun kar apna talaffuz durust karein.';
  }
  if (src === 'Replay your clip segment alongside the verified Qari recitation.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'اپنی ریکارڈنگ کا یہ حصہ قاری کی تلاوت کے ساتھ ملا کر سنیں۔'
      : 'Apni recording ka yeh hissa Qari ki tilawat ke saath mila kar sunein.';
  }
  if (src === 'Count steady vowel beats mentally while keeping pitch steady.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'اپنی رفتار کے مطابق مد کی حرکات پوری گن کر ادا کریں۔'
      : 'Aawaz ko yaksaan rakhte hue Madd ki harakat zehen mein poori gin kar ada karein.';
  }
  if (src === 'Pause gently on the nasal sound in the nose for 2 counts before releasing.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'ناک میں آواز دو حرکات تک ٹھہرا کر آگے بڑھیں۔'
      : 'Naak ki aawaz (Ghunnah) par narmi se 2 harakat thehar kar aage barhein.';
  }
  if (src === 'Close the Makhraj briefly and release without adding a vowel sound.') {
    return lang === 'ur'
      ? item.practiceGuidanceUr || 'مخرج بند کر کے بغیر حرکت دیے واضح گونج کے ساتھ چھوڑیں۔'
      : 'Makhraj ko lamhe bhar band kar ke baghair kisi zabar/zer ke wazeh goonj ke saath chhorein.';
  }

  return lang === 'ur' ? item.practiceGuidanceUr || src : src;
}

export function translateWordRuleName(
  item: Pick<TajweedWordAssessment, 'ruleName' | 'ruleNameUr' | 'ruleCategory' | 'affectedLetter'>,
  lang: AssessmentLang
): string | undefined {
  const raw = item.ruleName;
  if (!raw && !item.ruleCategory) return undefined;
  if (lang === 'en') return raw || item.ruleCategory;
  if (lang === 'ur' && item.ruleNameUr) return item.ruleNameUr;

  if (raw) {
    const makhrajMatch = raw.match(/^Makhraj \/ Letter Substitution \((.+) \/ (.+)\)$/);
    if (makhrajMatch) {
      if (lang === 'ur') return item.ruleNameUr || `مخرج کی تبدیلی (${item.affectedLetter || makhrajMatch[1]})`;
      return `Makhraj ki Tabdeeli (${makhrajMatch[1]} / ${makhrajMatch[2]})`;
    }
    const found = RULE_TABLE[raw];
    if (found) return found[lang];
  }

  if (item.ruleCategory) {
    return CATEGORY_MAP[item.ruleCategory]?.[lang] ?? item.ruleCategory;
  }

  return lang === 'ur' ? item.ruleNameUr || raw : raw;
}

export interface TranslatedWordAssessment {
  statusLabel: string;
  ruleName?: string;
  mistake?: string;
  correction?: string;
  practiceGuidance?: string;
}

export function translateWordAssessment(
  item: TajweedWordAssessment,
  lang: AssessmentLang
): TranslatedWordAssessment {
  return {
    statusLabel: translateWordStatus(item.status, lang),
    ruleName: translateWordRuleName(item, lang),
    mistake: translateMistakeText(item, lang),
    correction: translateCorrectionText(item, lang),
    practiceGuidance: translatePracticeGuidance(item, lang),
  };
}

export interface TranslatedAnalysisOverview {
  overallAssessment: string;
  summaryNote?: string;
  pronunciationSummary?: string;
  makharijSummary?: string;
  tajweedSummary?: string;
  recommendedPractice: string[];
  comparisonText?: string;
}

export function translateAnalysisOverview(
  analysis: TajweedAnalysisResult,
  prevAnalysis: TajweedAnalysisResult | null,
  lang: AssessmentLang
): TranslatedAnalysisOverview {
  const isEarlyAudioQuality =
    analysis.audioQuality === 'too_quiet' || analysis.audioQuality === 'unclear';
  const isMismatch = !isEarlyAudioQuality && analysis.verseAlignment === 'mismatch';

  let comparisonText: string | undefined;
  if (prevAnalysis) {
    if (lang === 'ur') {
      comparisonText = `درست ${prevAnalysis.correctCount} ← ${analysis.correctCount} · غلطیاں ${prevAnalysis.incorrectCount} ← ${analysis.incorrectCount}`;
    } else if (lang === 'roman') {
      comparisonText = `Durust ${prevAnalysis.correctCount} → ${analysis.correctCount} · Ghaltiyan ${prevAnalysis.incorrectCount} → ${analysis.incorrectCount}`;
    } else {
      comparisonText = `Correct ${prevAnalysis.correctCount} → ${analysis.correctCount} · Mistakes ${prevAnalysis.incorrectCount} → ${analysis.incorrectCount}`;
    }
  }

  if (isEarlyAudioQuality) {
    const snrMatch = analysis.summaryNote?.match(/Measured SNR:\s*(\d+)\s*dB\s*·\s*Duration:\s*([\d.]+)s\s*·\s*Active speech:\s*(\d+)%/);
    const snr = snrMatch?.[1] ?? '0';
    const dur = snrMatch?.[2] ?? '0';
    const ratio = snrMatch?.[3] ?? '0';

    if (lang === 'ur') {
      return {
        overallAssessment: analysis.overallAssessmentUr || analysis.overallAssessment,
        summaryNote: analysis.summaryNoteUr || analysis.summaryNote,
        pronunciationSummary: analysis.pronunciationSummaryUr || analysis.pronunciationSummary,
        makharijSummary: analysis.makharijSummaryUr || analysis.makharijSummary,
        tajweedSummary: analysis.tajweedSummaryUr || analysis.tajweedSummary,
        recommendedPractice:
          analysis.recommendedPracticeUr?.length
            ? analysis.recommendedPracticeUr
            : analysis.recommendedPractice,
        comparisonText,
      };
    }

    if (lang === 'roman') {
      return {
        overallAssessment:
          analysis.audioQuality === 'too_quiet'
            ? 'Recording mein aawaz bohat kam ya mukhtasar thi, is liye Tajweed ka yaqeeni tajziya mumkin nahi. Barah-e-karam wazeh aawaz mein dobara record karein.'
            : 'Pas-manzar ke shor ya audio khalal ki wajah se tajziye ki durustagi mutasir hui. Barah-e-karam pursukoon jagah par dobara record karein.',
        summaryNote: snrMatch
          ? `Aawaz ka mayar: SNR ${snr} dB · Doraniya ${dur}s · Fa’al tilawat: ${ratio}%.`
          : analysis.summaryNote,
        pronunciationSummary: 'Audio ghair wazeh hone ki wajah se talaffuz ka hatmi faisla nahi ho saka.',
        makharijSummary: 'Ghair wazeh — microphone ke qareeb dobara record karein.',
        tajweedSummary: 'Ghair wazeh — saaf audio na hone par qawaid ka andaza nahi lagaya gaya.',
        recommendedPractice: [
          'Pursukoon kamre mein microphone se 10–15 cm door qudrati aur wazeh aawaz mein dobara record karein.',
          'Agli koshish se pehle mustanad Qari ki tilawat zaroor sunein.',
        ],
        comparisonText,
      };
    }

    return {
      overallAssessment: analysis.overallAssessment,
      summaryNote: analysis.summaryNote,
      pronunciationSummary: analysis.pronunciationSummary,
      makharijSummary: analysis.makharijSummary,
      tajweedSummary: analysis.tajweedSummary,
      recommendedPractice: analysis.recommendedPractice,
      comparisonText,
    };
  }

  if (isMismatch) {
    const heardWordMatch = analysis.summaryNote?.match(/Transcript detected \((\d+) words\)/);
    if (lang === 'ur') {
      return {
        overallAssessment: analysis.overallAssessmentUr || analysis.overallAssessment,
        summaryNote: analysis.summaryNoteUr || analysis.summaryNote,
        pronunciationSummary: analysis.pronunciationSummaryUr || analysis.pronunciationSummary,
        makharijSummary: analysis.makharijSummaryUr || analysis.makharijSummary,
        tajweedSummary: analysis.tajweedSummaryUr || analysis.tajweedSummary,
        recommendedPractice:
          analysis.recommendedPracticeUr?.length
            ? analysis.recommendedPracticeUr
            : analysis.recommendedPractice,
        comparisonText,
      };
    }
    if (lang === 'roman') {
      return {
        overallAssessment: analysis.transcribedArabicHeard
          ? 'Record shuda tilawat muntakhib Qurani Aayat se mutabiqat nahi rakhti. Surah aur Aayat ka intekhab check karein ya dikhayi gayi Aayat wazeh parhein.'
          : 'Recording mein is Aayat ke liye wazeh Qurani kalam pehchana nahi ja saka. Barah-e-karam pursukoon mahol mein dobara record karein.',
        summaryNote: heardWordMatch
          ? `Sune gaye kalam (${heardWordMatch[1]} alfaz) ki mutabiqat muntakhib Aayat ke 35% se kam rahi.`
          : 'Kalam ki mutabiqat tasdeeq ki had se kam rahi.',
        pronunciationSummary: 'Aayat se mutabiqat na hone ki wajah se talaffuz ka jaiza nahi ho saka.',
        makharijSummary: 'Aayat mukhtalif hone ki wajah se Makharij ka faisla nahi ho saka.',
        tajweedSummary: 'Aayat mukhtalif hone ki wajah se Tajweed ka faisla nahi ho saka.',
        recommendedPractice: [
          'Tajziye se pehle tasdeeq karein ke muntakhib Surah aur Aayat aapki recording ke mutabiq hai.',
          'Dikhayi gayi Aayat ko shuru se aakhir tak mutawazin raftar se tilawat karein.',
        ],
        comparisonText,
      };
    }
    return {
      overallAssessment: analysis.overallAssessment,
      summaryNote: analysis.summaryNote,
      pronunciationSummary: analysis.pronunciationSummary,
      makharijSummary: analysis.makharijSummary,
      tajweedSummary: analysis.tajweedSummary,
      recommendedPractice: analysis.recommendedPractice,
      comparisonText,
    };
  }

  // Normal evaluated recitation
  const totalWords = analysis.words.length;
  const { correctCount, incorrectCount, needsImprovementCount } = analysis;
  const possibleMistakeCount = analysis.possibleMistakeCount ?? 0;
  const allClean =
    incorrectCount === 0 &&
    needsImprovementCount === 0 &&
    possibleMistakeCount === 0 &&
    analysis.verseAlignment === 'matched';

  if (lang === 'en') {
    return {
      overallAssessment: analysis.overallAssessment,
      summaryNote: analysis.summaryNote,
      pronunciationSummary: analysis.pronunciationSummary,
      makharijSummary: analysis.makharijSummary,
      tajweedSummary: analysis.tajweedSummary,
      recommendedPractice: analysis.recommendedPractice,
      comparisonText,
    };
  }

  if (lang === 'ur') {
    const builtPractice: string[] = [];
    for (const w of analysis.words) {
      if (w.status !== 'correct' && (w.correctionUr || w.correction) && builtPractice.length < 4) {
        const corr = translateCorrectionText(w, 'ur') || w.correctionUr || w.correction;
        builtPractice.push(`${w.word} (${w.timestampLabel || ''}): ${corr}`);
      }
    }
    if (builtPractice.length === 0) {
      builtPractice.push('مستند قاری کی تلاوت سن کر مد اور وقف کے انداز کا موازنہ کریں۔');
    }

    return {
      overallAssessment: analysis.overallAssessmentUr || analysis.overallAssessment,
      summaryNote: analysis.summaryNoteUr || analysis.summaryNote,
      pronunciationSummary: analysis.pronunciationSummaryUr || analysis.pronunciationSummary,
      makharijSummary: analysis.makharijSummaryUr || analysis.makharijSummary,
      tajweedSummary: analysis.tajweedSummaryUr || analysis.tajweedSummary,
      recommendedPractice:
        analysis.recommendedPracticeUr?.length
          ? analysis.recommendedPracticeUr
          : builtPractice,
      comparisonText,
    };
  }

  // Roman Urdu
  const styleRoman = translateRecitationStyle(analysis.recitationStyleDetected, 'roman') ?? 'mutawazin';
  const overallRoman = allClean
    ? `Tilawat muntakhib Aayat ke mutabiq saaf suni gayi (${correctCount}/${totalWords} kalimaat ${styleRoman} raftar mein durust). Barik Makharij ki mazeed pukhtagi ke liye mustanad ustad se zaroor mashafaha karein.`
    : `${totalWords} mein se ${correctCount} kalimaat durust sunay gaye${
        incorrectCount > 0 ? `, ${incorrectCount} wazeh ghalti` : ''
      }${needsImprovementCount > 0 ? `, ${needsImprovementCount} Tajweed islaah talab` : ''}${
        possibleMistakeCount > 0 ? `, ${possibleMistakeCount} mumkina farq qabil-e-tasdeeq` : ''
      }.`;

  // Extract tempo/SNR/duration cleanly from summaryNote if present
  const tempoNoteMatch = analysis.summaryNote?.match(
    /Tempo ~(\d+)ms\/harakah \(([^)]+)\) · SNR (\d+) dB · ([\d.]+)s/
  );
  const summaryRoman = tempoNoteMatch
    ? `Engine: ${translateEngineMode(analysis.engineMode, 'roman')} · Raftar ~${tempoNoteMatch[1]}ms/harakah (${styleRoman}) · Audio SNR ${tempoNoteMatch[3]} dB · ${tempoNoteMatch[4]}s.`
    : analysis.summaryNote;

  const hasPronErr = analysis.pronunciationSummary?.startsWith('Pronunciation/letter differences');
  const pronunciationRoman = hasPronErr
    ? 'Kuch kalimaat ke talaffuz aur huruf mein farq dekha gaya — neeche numaya kalimaat dekhein.'
    : 'Kalimaat ka umumi talaffuz muntakhib Aayat ke mutabiq saaf raha.';

  const hasMakhrajErr = analysis.makharijSummary?.startsWith('Makhraj articulation drift');
  const makharijRoman = hasMakhrajErr
    ? 'Baaz Arabi huruf ke makhraj mein tabdeeli note ki gayi.'
    : 'Huruf ke makharij mein koi numaya tabdeeli nahi mili.';

  const evalCategoriesMatch = analysis.tajweedSummary?.match(/^Evaluated (.+?) consistently\.$/);
  const hasTajweedErr = analysis.tajweedSummary?.startsWith('Review highlighted Madd');
  const tajweedRoman = hasTajweedErr
    ? 'Numaya kiye gaye Madd ki lambai, Ghunnah ki goonj ya Qalqalah ke waqt par tawajjuh dein.'
    : evalCategoriesMatch
      ? `${translateCategoryList(
          evalCategoriesMatch[1].split(',').map((s) => s.trim()),
          'roman'
        )} ko musalsal parakha gaya.`
      : 'Poori Aayat mein tilawat ki raftar aur Tajweed ka tawazun behtar raha.';

  const romanPractice: string[] = [];
  for (const w of analysis.words) {
    if (w.status !== 'correct' && (w.correction || w.correctionUr) && romanPractice.length < 4) {
      const corr = translateCorrectionText(w, 'roman') || w.correction;
      romanPractice.push(`${w.word} (${w.timestampLabel || ''}): ${corr}`);
    }
  }
  if (romanPractice.length === 0) {
    romanPractice.push(
      'Mustanad Qari ki tilawat sun kar apni Madd aur Waqf (stop) ki timing ka muwazna karein.'
    );
  }

  return {
    overallAssessment: overallRoman,
    summaryNote: summaryRoman,
    pronunciationSummary: pronunciationRoman,
    makharijSummary: makharijRoman,
    tajweedSummary: tajweedRoman,
    recommendedPractice: romanPractice,
    comparisonText,
  };
}
