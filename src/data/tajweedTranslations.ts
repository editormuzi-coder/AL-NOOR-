import type {
  TajweedLearningLanguage,
  TajweedLesson,
  TajweedModule,
  TajweedPronunciationComparison,
  TajweedStageId,
} from './tajweedAcademyTypes';

export function pickT(
  lang: TajweedLearningLanguage,
  en: string,
  ur: string,
  ar?: string
): string {
  if (lang === 'ur') return ur || en;
  if (lang === 'ar') return ar || en;
  return en;
}

export const TAJWEED_STAGE_META: Record<
  TajweedStageId,
  {
    badgeEn: string;
    badgeUr: string;
    badgeAr: string;
    titleEn: string;
    titleUr: string;
    titleAr: string;
  }
> = {
  'stage-a': {
    badgeEn: 'Stage A',
    badgeUr: 'مرحلہ الف',
    badgeAr: 'المرحلة أ',
    titleEn: 'Arabic Letters & Articulation Points',
    titleUr: 'عربی حروفِ تہجی اور مخارج',
    titleAr: 'الحروف العربية ومخارجها',
  },
  'stage-b': {
    badgeEn: 'Stage B',
    badgeUr: 'مرحلہ ب',
    badgeAr: 'المرحلة ب',
    titleEn: 'Basic Reading (Noorani Foundations)',
    titleUr: 'بنیادی قرآنی خواندگی (نورانی قاعدہ)',
    titleAr: 'القراءة الأساسية (القاعدة النورانية)',
  },
  'stage-c': {
    badgeEn: 'Stage C',
    badgeUr: 'مرحلہ ج',
    badgeAr: 'المرحلة ج',
    titleEn: 'Essential Tajweed Rules',
    titleUr: 'بنیادی اور لازمی قواعدِ تجوید',
    titleAr: 'أحكام التجويد الأساسية',
  },
  'stage-d': {
    badgeEn: 'Stage D',
    badgeUr: 'مرحلہ د',
    badgeAr: 'المرحلة د',
    titleEn: 'Practical Quran Recitation',
    titleUr: 'عملی تلاوتِ قرآن اور مشق',
    titleAr: 'التلاوة التطبيقية للقرآن الكريم',
  },
};

export function getLessonStage(lesson: TajweedLesson, mod: TajweedModule): TajweedStageId {
  if (lesson.stageId) return lesson.stageId;
  if (mod.stageId) return mod.stageId;
  if (mod.id === 'mod-1' || mod.id === 'mod-3') return 'stage-a';
  if (mod.id === 'mod-2') {
    return lesson.id === 'm2-l1' ? 'stage-a' : 'stage-b';
  }
  if (mod.id === 'mod-13' || mod.id === 'mod-14') return 'stage-d';
  return 'stage-c';
}

export const MODULE_ARABIC_META: Record<string, { titleAr: string; summaryAr: string }> = {
  'mod-letters': {
    titleAr: 'الوحدة ١: الحروف الهجائية الثمانية والعشرون',
    summaryAr: 'ابدأ من الصفر: استماع وتدريب وتسجيل صوتي لكل حرف عربي من الألف إلى الياء.',
  },
  'mod-forms': {
    titleAr: 'الوحدة ٢: أشكال الحروف ووصلها في الكلمات',
    summaryAr: 'التعرف على شكل الحرف في أول ووسط وآخر الكلمة والحروف الستة المنفصلة.',
  },
  'mod-harakat': {
    titleAr: 'الوحدة ٣: الحركات القصيرة (الفتحة والكسرة والضمة)',
    summaryAr: 'إتقان كل حركة قصيرة في درس مستقل: الفتحة ثم الكسرة ثم الضمة.',
  },
  'mod-tanween': {
    titleAr: 'الوحدة ٤: التنوين (الفتحتان والكسرتان والضمتان)',
    summaryAr: 'إدراك نون التنوين الساكنة المنطوقة غير المكتوبة في الأسماء.',
  },
  'mod-sukoon': {
    titleAr: 'الوحدة ٥: السكون (الجزم)',
    summaryAr: 'وصل الحرف المتحرك بالساكن بوضوح دون تحريك زائد.',
  },
  'mod-shaddah': {
    titleAr: 'الوحدة ٦: الشدّة (الحرف المشدد)',
    summaryAr: 'فهم الحرف المشدد المكون من ساكن ثم متحرك وأثر إهماله في المعنى.',
  },
  'mod-madd-basic': {
    titleAr: 'الوحدة ٧: المد الطبيعي والحركات القائمة واللين',
    summaryAr: 'المد الطبيعي حركتان والألف الصغيرة وحرفا اللين.',
  },
  'mod-reading-basic': {
    titleAr: 'الوحدة ٨: القراءة القرآنية الميسرة للمبتدئين',
    summaryAr: 'تطبيق جميع المهارات السابقة في قراءة كلمات قرآنية وآيات قصيرة.',
  },
  'mod-inter-madd-taf': {
    titleAr: 'الوحدة ١٤: أساسيات المد وأحكام اللام والراء ومدخل التفخيم',
    summaryAr: 'المد الأصلي والفرعي، لام لفظ الجلالة، أساسيات الراء ومدخل التفخيم والترقيق.',
  },
  'mod-inter-prac': {
    titleAr: 'الوحدة ١٥: التطبيق العملي لأحكام المستوى المتوسط',
    summaryAr: 'جمع أحكام النون والميم الساكنتين والغنة والقلقلة والمد واللام والراء في آيات متكاملة.',
  },
  'mod-1': {
    titleAr: 'الوحدة ٩: مدخل إلى علم التجويد واللحن الجلي والخفي',
    summaryAr: 'تعريف التجويد لغةً واصطلاحاً، فضله، اللحن الجلي والخفي، ورواية حفص عن عاصم.',
  },
  'mod-2': {
    titleAr: 'الوحدة ٢: الحروف الهجائية والحركات والقراءة الأساسية',
    summaryAr: 'الحروف الـ ٢٨، الحركات القصيرة، التنوين، الحركات القائمة، حروف المد واللين، السكون والشدة.',
  },
  'mod-3': {
    titleAr: 'الوحدة ١٦: مخارج الحروف التفصيلية (١٧ مخرجاً)',
    summaryAr: 'المخارج العامة الخمسة والمخارج السبعة عشر والتمييز بين الحروف المتقاربة.',
  },
  'mod-4': {
    titleAr: 'الوحدة ١٧: صفات الحروف اللازمة التفصيلية',
    summaryAr: 'الصفات المتضادة (الجهر والهمس، الشدة والرخاوة، الاستعلاء والاستفال) والصفات التي لا ضد لها.',
  },
  'mod-5': {
    titleAr: 'الوحدة ١٠: أحكام النون الساكنة والتنوين',
    summaryAr: 'الإظهار الحلقي، الإدغام بغنة وبغير غنة، الإقلاب، والإخفاء الحقيقي.',
  },
  'mod-6': {
    titleAr: 'الوحدة ١١: أحكام الميم الساكنة',
    summaryAr: 'الإخفاء الشفوي، الإدغام الشفوي، والإظهار الشفوي وتنبيهاته.',
  },
  'mod-7': {
    titleAr: 'الوحدة ١٢: إتقان الغنة وأزمنتها',
    summaryAr: 'مخرج الخيشوم، النون والميم المشددتان، ومراتب الغنة ومواضعها.',
  },
  'mod-8': {
    titleAr: 'الوحدة ١٣: القلقلة (ق ط ب ج د)',
    summaryAr: 'آلية القلقلة ومراتبها الصغرى والكبرى والأكبر عند الوقف والوصل.',
  },
  'mod-9': {
    titleAr: 'الوحدة ١٨: أحكام المدود ومقاديرها التفصيلية',
    summaryAr: 'المد الطبيعي، البدل، الواجب المتصل، الجائز المنفصل، المد اللازم، والعارض للسكون.',
  },
  'mod-10': {
    titleAr: 'الوحدة ١٩: التفخيم والترقيق وأحكام الراء واللام',
    summaryAr: 'حروف الاستعلاء، أحكام الراء تفخيماً وترقيقاً، ولام لفظ الجلالة.',
  },
  'mod-11': {
    titleAr: 'الوحدة ٢٠: همزة الوصل والقطع واللام الشمسية والقمرية',
    summaryAr: 'البدء بهمزة الوصل، اللام الشمسية والقمرية، وتنبيهات خاصة برواية حفص.',
  },
  'mod-12': {
    titleAr: 'الوحدة ٢١: الوقف والابتداء وعلامات المصحف',
    summaryAr: 'أقسام الوقف، رموز المصحف الشريف، وكيفية الوقف على أواخر الكلم.',
  },
  'mod-13': {
    titleAr: 'الوحدة ٢٢: التطبيق العملي على سور القرآن الكريم',
    summaryAr: 'تطبيق أحكام التجويد مجتمعةً على سورة الفاتحة وقصار السور.',
  },
  'mod-14': {
    titleAr: 'الوحدة ٢٣: المراجعة الشاملة والاستعداد للتقييم',
    summaryAr: 'مراجعة مركزة لجميع الأبواب مع الاختبار النظري والتطبيقي.',
  },
};

const LESSON_COMPARISONS: Record<string, TajweedPronunciationComparison> = {
  'm1-l1': {
    arabicExample: 'وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا',
    correctEn: 'Recite slowly and clearly, giving every letter its full articulation and vowel beat.',
    correctUr: 'ٹھہر ٹھہر کر صاف تلاوت کریں، ہر حرف کو اس کے مخرج اور پوری حرکت کے ساتھ ادا کریں۔',
    correctAr: 'اقرأ بتؤدة ووضوح، وأعطِ كل حرف مخرجه وحقه ومستحقه دون عجلة.',
    incorrectEn: 'Rushing rapidly through words so letters blend together and Shaddah/Madd counts drop.',
    incorrectUr: 'تیزی سے پڑھ کر حروف آپس میں ملا دینا اور تشدید یا مد کی مقدار کم کر دینا۔',
    incorrectAr: 'الإسراع المخل الذي يدمج الحروف ويسقط الشدات ومقادير المدود.',
  },
  'm2-l1': {
    arabicExample: 'قَ / كَ · طَ / تَ · صَ / سَ',
    correctEn: 'Keep heavy letters (خص ضغط قظ) resonant from the back tongue and light letters crisp and flat.',
    correctUr: 'پُر حروف (خص ضغط قظ) کو زبان کی جڑ اٹھا کر موٹا اور باقی حروف کو باریک ادا کریں۔',
    correctAr: 'فخّم حروف الاستعلاء (خص ضغط قظ) بارتفاع أقصى اللسان، ورقّق حروف الاستفال بوضوح.',
    incorrectEn: 'Reading ط like Urdu/English "t", ق like ك ("k"), or ص like thin س ("s").',
    incorrectUr: 'ط کو اردو "ٹ" یا باریک ت، ق کو ک، یا ص کو س کی طرح پڑھ دینا۔',
    incorrectAr: 'ترقيق القاف لتصبح كافاً، أو إبدال الصاد سيناً، أو خلط الطاء بالتاء.',
  },
  'm2-l2': {
    arabicExample: 'بِسْمِ · قُلْ · كُفُوًا',
    correctEn: 'Drop the jaw for pure Kasrah ("bi"), round both lips fully for Dammah ("qul"), hold 1 beat.',
    correctUr: 'کسرہ میں جبڑا نیچے گرا کر صاف "بِ" اور ضمہ میں ہونٹ مکمل گول کر کے "قُلْ" پڑھیں۔',
    correctAr: 'أتمّ الكسر بخفض الفك السفلي (بِ)، والضم بضم الشفتين تماماً (قُلْ)، دون إطالة.',
    incorrectEn: 'Slurring Kasrah into "beh/be" or Dammah into flat "qol", or stretching short vowels into Madd.',
    incorrectUr: 'زیر کو مجہول "بے" یا پیش کو "قول" پڑھنا، یا مختصر حرکت کو لمبا کھینچ دینا۔',
    incorrectAr: 'إمالة الكسرة نحو الياء أو نطق الضمة باسترخاء، أو تمطيط الحركة فتتولد مدّاً.',
  },
  'm2-l3': {
    arabicExample: 'إِيَّاكَ · لَمْ يَلِدْ',
    correctEn: 'Rest cleanly on Sukoon without extra vowels; hold firm two-part weight on Shaddah (إِيْ + يَاكَ).',
    correctUr: 'ساکن حرف پر بغیر زائد حرکت کے ٹھہریں اور مشدد حرف کو مضبوط دباؤ کے ساتھ دو بار ادا کریں۔',
    correctAr: 'اسكن على الحرف الساكن بلا تحريك، واضغط على المشدد كنطق حرفين متماثلين.',
    incorrectEn: 'Dropping Shaddah in إِيَّاكَ (reading "Iyāka") or adding a small "uh" vowel after Sukoon.',
    incorrectUr: 'إِيَّاكَ میں تشدید چھوڑ دینا یا ساکن حرف کے بعد ہلکی سی زبر کی آواز لگا دینا۔',
    incorrectAr: 'تخفيف الشدة في (إِيَّاكَ) فينقص حرف، أو قلقلة وتحريك الحرف الساكن غير المقلقل.',
  },
  'm5-l1': {
    arabicExample: 'أَنْعَمْتَ · مِنْ خَوْفٍ',
    correctEn: 'Articulate Noon Sakinah clearly from the gum ridge with zero extra nasal hold before throat letters.',
    correctUr: 'حروفِ حلقی سے پہلے نون ساکن کو بغیر غنہ کھینچے صاف اور واضح ادا کریں۔',
    correctAr: 'أخرج النون الساكنة من مخرجها بوضوح تام قبل حروف الحلق دون زيادة غنة.',
    incorrectEn: 'Holding a 2-count Ghunnah or concealing Noon before ع، ح، خ، غ، ه، ء.',
    incorrectUr: 'حروفِ حلقی (ع، ح، خ، غ، ہ، ء) سے پہلے نون ساکن میں غنہ یا اخفاء کر دینا۔',
    incorrectAr: 'تطويل الغنة أو إخفاء النون الساكنة عند حروف الحلق الستة.',
  },
  'm5-l4': {
    arabicExample: 'مِنۢ بَعْدِ · سَمِيعٌۢ بَصِيرٌ',
    correctEn: 'Convert Noon/Tanween into a light closed-lip Meem sound with 2 counts of nasal Ghunnah before ب.',
    correctUr: 'باء سے پہلے نون ساکن کو ہونٹ ہلکا بند کر کے میم میں بدلیں اور ۲ حرکات غنہ کریں۔',
    correctAr: 'اقلب النون الساكنة أو التنوين ميماً مخفاة عند الباء مع غنة بمقدار حركتين.',
    incorrectEn: 'Reading a hard "N" sound before ب or clamping both lips tightly so airflow chokes.',
    incorrectUr: 'باء سے پہلے واضح "ن" پڑھ دینا یا ہونٹوں کو بہت سختی سے دبا دینا۔',
    incorrectAr: 'إظهار النون الساكنة قبل الباء، أو كز الشفتين بقوة عند الإقلاب.',
  },
  'm5-l5': {
    arabicExample: 'كُنتُمْ · مِّن سِجِّيلٍ',
    correctEn: 'Hover the tongue near the next letter’s Makhraj with a clear 2-count nasal Ghunnah (heavy before خص ضغط قظ).',
    correctUr: 'زبان کو اگلے حرف کے مخرج کے قریب رکھ کر ۲ حرکات غنہ کے ساتھ اخفاء کریں (موٹے حروف سے پہلے پُر غنہ)۔',
    correctAr: 'أخفِ النون الساكنة مع غنة بمقدار حركتين، مفخمةً قبل حروف الاستعلاء ومرققةً قبل غيرها.',
    incorrectEn: 'Touching the tongue tip firmly against the palate (turning Ikhfa into Izhar) or dropping Ghunnah.',
    incorrectUr: 'زبان کی نوک تالو سے لگا کر اظہار کر دینا یا ۲ حرکات غنہ چھوڑ دینا۔',
    incorrectAr: 'لصق اللسان باللثة فيتحول الإخفاء إلى إظهار، أو حذف الغنة.',
  },
  'm7-l1': {
    arabicExample: 'إِنَّ · عَمَّ · ٱلنَّاسِ',
    correctEn: 'Sustain pure nasal resonance in Al-Khayshum for 2 steady counts on نّ and مّ.',
    correctUr: 'نون اور میم مشدد پر ناک کے بانسے (خیشوم) میں ۲ حرکات تک مکمل غنہ جاری رکھیں۔',
    correctAr: 'أتمّ الغنة الظاهرة من الخيشوم بمقدار حركتين كاملتين في النون والميم المشددتين.',
    incorrectEn: 'Rushing past نّ/مّ in 1 beat or leaking nasal hum into adjacent vowels.',
    incorrectUr: 'نّ یا مّ پر ۲ حرکات غنہ نہ کرنا یا آگے کے مد میں ناک کی آواز شامل کر دینا۔',
    incorrectAr: 'المرور السريع على النون والميم المشددتين دون إتمام زمن الغنة.',
  },
  'm8-l1': {
    arabicExample: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
    correctEn: 'Bounce ق ط ب ج د cleanly without adding Fathah/Kasrah/Dammah; stronger Kubra bounce at stop.',
    correctUr: 'حروفِ قلقلہ (ق ط ب ج د) پر حرکت دیے بغیر صاف گونج کے ساتھ اچھال پیدا کریں۔',
    correctAr: 'أدِّ القلقلة باهتزاز واضح عند سكون (ق ط ب ج د) دون شائبة فتحة أو كسرة أو ضمة.',
    incorrectEn: 'Turning أَحَدْ into "Aḥada" (adding a vowel) or swallowing the final دْ completely silent.',
    incorrectUr: 'أَحَدْ کو "اَحَدَ" بنا دینا یا دال کو بالکل خاموش کر کے قلقلہ چھوڑ دینا۔',
    incorrectAr: 'إتباع حرف القلقلة بحركة قصيرة أو كتمه تماماً بلا قلقلة.',
  },
  'm9-l2': {
    arabicExample: 'جَآءَ · إِنَّآ أَعْطَيْنَٰكَ',
    correctEn: 'Hold Madd Muttasil & Munfasil evenly for 4–5 beats (Shatibiyyah) before releasing Hamza cleanly.',
    correctUr: 'مدِ متصل و منفصل کو ۴ تا ۵ حرکات برابر کھینچ کر پھر ہمزہ صاف ادا کریں۔',
    correctAr: 'مدَّ المتصل والمنفصل ٤–٥ حركات باستواء قبل نطق الهمزة بوضوح.',
    incorrectEn: 'Cutting Madd Muttasil short to 2 counts or wobbling pitch up and down while holding.',
    incorrectUr: 'مدِ واجب کو صرف ۲ حرکات پڑھ دینا یا کھینچتے وقت آواز میں لرزش پیدا کرنا۔',
    incorrectAr: 'قصر المد الواجب المتصل إلى حركتين أو تمويج الصوت أثناء المد.',
  },
  'm9-l3': {
    arabicExample: 'وَلَا ٱلضَّآلِّينَ',
    correctEn: 'Stretch full 6 counts cleanly, then press onto the doubled Laam (لِّ) without skipping a beat.',
    correctUr: 'پورے ۶ حرکات مدِ لازم کھینچ کر پھر مشدد لام پر دباؤ کے ساتھ ادا کریں۔',
    correctAr: 'استوفِ ست حركات كاملة ثم انتقل إلى اللام المشددة بإحكام.',
    incorrectEn: 'Stopping at 3–4 beats or weakening the Shaddah on Laam in ٱلضَّآلِّينَ.',
    incorrectUr: '۳ یا ۴ حرکات کھینچ کر جلدی آگے بڑھ جانا یا لام کی تشدید گرا دینا۔',
    incorrectAr: 'الانتقاص من الحركات الست أو تخفيف اللام المشددة بعدها.',
  },
};

export function getLessonComparison(lesson: TajweedLesson): TajweedPronunciationComparison {
  if (lesson.comparison) return lesson.comparison;
  if (LESSON_COMPARISONS[lesson.id]) return LESSON_COMPARISONS[lesson.id];

  const ex = lesson.examples[0];
  const errEn =
    lesson.commonMistakes[0] ||
    'Rushing articulation, dropping vowel counts, or applying the wrong rule.';
  const errUr =
    lesson.commonMistakesUr[0] ||
    'جلدی میں حرف یا حرکت کی مقدار کم کر دینا یا غلط قاعدہ لگانا۔';
  const errAr =
    lesson.commonMistakesAr?.[0] ||
    'العجلة في النطق أو الإخلال بمقدار الحركة أو الغنة أو المخرج.';

  return {
    arabicExample: ex?.arabic || 'ٱلْقُرْءَانُ',
    correctEn:
      lesson.mouthTongueGuidance ||
      `Apply "${lesson.title}" cleanly from the exact Makhraj with proper timing.`,
    correctUr:
      lesson.mouthTongueGuidanceUr ||
      `اس سبق کے قاعدے کے مطابق درست مخرج اور متوازن حرکات کے ساتھ ادا کریں۔`,
    correctAr:
      lesson.mouthTongueGuidanceAr ||
      'أدِّ المثال من مخرجه الصحيح مع مراعاة الزمن والصفة المطلوبة.',
    incorrectEn: errEn,
    incorrectUr: errUr,
    incorrectAr: errAr,
  };
}

export interface SelfAssessmentPassage {
  id: string;
  surahId: number;
  ayahNum: number;
  surahName: string;
  surahNameUr: string;
  surahNameAr: string;
  arabic: string;
  urdu: string;
  english: string;
  focusCategories: string[];
  focusSummaryEn: string;
  focusSummaryUr: string;
  focusSummaryAr: string;
}

export interface FinalAssessmentLevelMeta {
  level: 'beginner' | 'intermediate' | 'advanced';
  titleEn: string;
  titleUr: string;
  titleAr: string;
  badgeEn: string;
  badgeUr: string;
  badgeAr: string;
  descriptionEn: string;
  descriptionUr: string;
  descriptionAr: string;
  includedCategoryIds: string[];
}

export const FINAL_ASSESSMENT_LEVELS: FinalAssessmentLevelMeta[] = [
  {
    level: 'beginner',
    titleEn: 'Test 1: Beginner Assessment',
    titleUr: 'امتحان ۱: ابتدائی درجہ (Beginner)',
    titleAr: 'الاختبار ١: المستوى المبتدئ',
    badgeEn: 'Foundations',
    badgeUr: 'بنیادی مشق',
    badgeAr: 'الأساسيات',
    descriptionEn:
      'Tests Arabic letter clarity (heavy vs. light, throat letters), short vowels (Harakat), Tanween, Sukoon, Shaddah & foundational Quran reading.',
    descriptionUr:
      'عربی حروف کی واضح ادائیگی، زبر/زیر/پیش (حرکات)، تنوین، سکون، تشدید اور بنیادی قرآنی خواندگی کا عملی امتحان۔',
    descriptionAr:
      'يقيس مخارج الحروف الأساسية، والحركات القصيرة، والتنوين، والسكون، والشدة، والقراءة القرآنية الميسرة.',
    includedCategoryIds: ['Makharij al-Huruf', 'Sifaat al-Huruf', 'Madd'],
  },
  {
    level: 'intermediate',
    titleEn: 'Test 2: Intermediate Assessment',
    titleUr: 'امتحان ۲: درمیانی درجہ (Intermediate)',
    titleAr: 'الاختبار ٢: المستوى المتوسط',
    badgeEn: 'Core Tajweed',
    badgeUr: 'بنیادی قواعد',
    badgeAr: 'أحكام التجويد',
    descriptionEn:
      'Tests Noon Sakinah & Tanween (Izhar, Idgham, Iqlab, Ikhfa), Meem Sakinah, Ghunnah, Qalqalah, Madd foundations, Laam & Raa.',
    descriptionUr:
      'نون ساکن و تنوین (اظہار، ادغام، اقلاب، اخفاء)، میم ساکن، غنہ، قلقلہ، ابتدائی مد، لام و را اور عملی تلاوت کا امتحان۔',
    descriptionAr:
      'يقيس أحكام النون الساكنة والتنوين، والميم الساكنة، والغنة، والقلقلة، وأساسيات المد، واللام والراء.',
    includedCategoryIds: [
      'Makharij al-Huruf',
      'Ghunnah',
      'Noon Sakinah & Tanween',
      'Meem Sakinah',
      'Madd',
      'Qalqalah',
      'Tafkheem & Tarqeeq',
    ],
  },
  {
    level: 'advanced',
    titleEn: 'Test 3: Advanced Assessment',
    titleUr: 'امتحان ۳: اعلیٰ درجہ (Advanced)',
    titleAr: 'الاختبار ٣: المستوى المتقدم',
    badgeEn: 'Mastery',
    badgeUr: 'مکمل مہارت',
    badgeAr: 'الإتقان الشامل',
    descriptionEn:
      'Comprehensive evaluation covering detailed Makharij & Sifaat, Madd Lazim & Far’i counts, Tafkheem/Tarqeeq, Laam & Raa, Waqf & Ibtida, and longer passages.',
    descriptionUr:
      'مخارج و صفات کی تفصیل، مدِ لازم و فرعی کی مقداریں، تفخیم و ترقیق، لام و را، وقف و ابتدا اور طویل آیات کا جامع امتحان۔',
    descriptionAr:
      'تقييم شامل لدقائق المخارج والصفات، والمدود الفرعية واللازمة، والتفخيم والترقيق، والوقف والابتداء، والآيات الطويلة.',
    includedCategoryIds: [
      'Makharij al-Huruf',
      'Sifaat al-Huruf',
      'Ghunnah',
      'Noon Sakinah & Tanween',
      'Meem Sakinah',
      'Madd',
      'Qalqalah',
      'Tafkheem & Tarqeeq',
      'Waqf & Ibtida',
    ],
  },
];

export const BEGINNER_ASSESSMENT_PASSAGES: SelfAssessmentPassage[] = [
  {
    id: 'beg-fatihah-1',
    surahId: 1,
    ayahNum: 1,
    surahName: 'Al-Fatihah',
    surahNameUr: 'سورۃ الفاتحہ',
    surahNameAr: 'سورة الفاتحة',
    arabic: 'بِسۡمِ اللهِ الرَّحۡمٰنِ الرَّحِيۡمِ',
    urdu: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
    english: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
    focusCategories: ['Makharij al-Huruf', 'Sifaat al-Huruf', 'Madd'],
    focusSummaryEn: 'Clean Kasrah (بِسۡمِ), Sukoon on سۡ/مۡ, Shaddah on Raa (الرَّ), throat letter حۡ, standing Fathah',
    focusSummaryUr: 'خالص زیر (بِسۡمِ)، سکون، را پر تشدید، حلق کا حرف ح، کھڑا زبر',
    focusSummaryAr: 'إتمام الكسرات والسكون، تشديد الراء، حرف الحاء الوسطي، الألف الخنجرية',
  },
  {
    id: 'beg-fatihah-2',
    surahId: 1,
    ayahNum: 2,
    surahName: 'Al-Fatihah',
    surahNameUr: 'سورۃ الفاتحہ',
    surahNameAr: 'سورة الفاتحة',
    arabic: 'اَلۡحَمۡدُ لِلّٰهِ رَبِّ الۡعٰلَمِيۡنَۙ',
    urdu: 'سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے۔',
    english: 'All praise is due to Allah, Lord of the worlds.',
    focusCategories: ['Makharij al-Huruf', 'Sifaat al-Huruf'],
    focusSummaryEn: 'Throat letters ح & ع (الۡحَمۡدُ / الۡعٰلَمِيۡنَ), crisp Dammah, Shaddah on بِّ',
    focusSummaryUr: 'حلق کے حروف ح اور ع، صاف پیش، رَبِّ پر تشدید، سادہ قرآنی خواندگی',
    focusSummaryAr: 'تحقيق الحاء والعين، إتمام الضمة، تشديد الباء في (رَبِّ)',
  },
  {
    id: 'beg-ikhlas-1',
    surahId: 112,
    ayahNum: 1,
    surahName: 'Al-Ikhlas',
    surahNameUr: 'سورۃ الاخلاص',
    surahNameAr: 'سورة الإخلاص',
    arabic: 'قُلۡ هُوَ اللّٰهُ اَحَدٌ ۚ',
    urdu: 'کہہ دو وہ اللہ ایک ہے۔',
    english: 'Say, "He is Allah, the One."',
    focusCategories: ['Makharij al-Huruf', 'Sifaat al-Huruf'],
    focusSummaryEn: 'Heavy Qaaf (قُلۡ) vs light Kaaf, Dammah & Fathah clarity, Sukoon on لۡ, clear Tanween/stop on د',
    focusSummaryUr: 'موٹا قاف، پیش و زبر کا صاف تلفظ، ل پر سکون، تنوین/دال پر صاف وقف',
    focusSummaryAr: 'تفخيم القاف، وضوح الضمة والفتحة، سكون اللام، دال منونة',
  },
  {
    id: 'beg-ikhlas-3',
    surahId: 112,
    ayahNum: 3,
    surahName: 'Al-Ikhlas',
    surahNameUr: 'سورۃ الاخلاص',
    surahNameAr: 'سورة الإخلاص',
    arabic: 'لَمۡ يَلِدۡ۬ ۙ وَلَمۡ يُوۡلَدۡ ۙ',
    urdu: 'نہ اس نے کسی کو جنا اور نہ وہ کسی سے جنا گیا۔',
    english: 'He neither begets nor is born.',
    focusCategories: ['Makharij al-Huruf', 'Madd'],
    focusSummaryEn: 'Short vowels Fathah/Kasrah/Dammah, Sukoon on مۡ & دۡ, 2-count Madd Waaw (يُوۡلَدۡ)',
    focusSummaryUr: 'زبر/زیر/پیش، م اور د پر سکون، واؤ مدہ کی آسان ۲ حرکات ادائیگی',
    focusSummaryAr: 'سلامة الحركات القصيرة والسكون، ومقدار الواو المدية حركتين',
  },
  {
    id: 'beg-nas-1',
    surahId: 114,
    ayahNum: 1,
    surahName: 'An-Nas',
    surahNameUr: 'سورۃ الناس',
    surahNameAr: 'سورة الناس',
    arabic: 'قُلۡ اَعُوۡذُ بِرَبِّ النَّاسِۙ',
    urdu: 'کہہ دو میں لوگوں کے رب کی پناہ مانگتا ہوں۔',
    english: 'Say, "I seek refuge in the Lord of mankind."',
    focusCategories: ['Makharij al-Huruf', 'Sifaat al-Huruf', 'Madd'],
    focusSummaryEn: 'Heavy ق, middle-throat ع, interdental ذ (never ز), Shaddah on بِّ and نَّ',
    focusSummaryUr: 'قاف، عین، دانتوں کے سرے سے ذال (ز سے الگ)، ب اور ن پر تشدید',
    focusSummaryAr: 'القاف والعين والذال اللثوية وتشديد الباء والنون',
  },
];

export const INTERMEDIATE_ASSESSMENT_PASSAGES: SelfAssessmentPassage[] = [
  {
    id: 'int-fil-4',
    surahId: 105,
    ayahNum: 4,
    surahName: 'Al-Fil',
    surahNameUr: 'سورۃ الفیل',
    surahNameAr: 'سورة الفيل',
    arabic: 'تَرۡمِيۡهِمۡ بِحِجَارَةٍ مِّنۡ سِجِّيۡلٍ۪ۙ',
    urdu: 'جو انہیں پکی مٹی کے پتھر مارتے تھے۔',
    english: 'Striking them with stones of hard clay.',
    focusCategories: ['Meem Sakinah', 'Noon Sakinah & Tanween', 'Ghunnah', 'Tafkheem & Tarqeeq'],
    focusSummaryEn: 'Ikhfa Shafawi (تَرۡمِيۡهِمۡ بِحِجَارَةٍ) · Idgham with Ghunnah · Ikhfa Haqiqi (مِّنۡ سِجِّيۡلٍ) · Heavy Raa',
    focusSummaryUr: 'اخفائے شفوی · ادغام مع الغنہ · اخفائے حقیقی · موٹی را',
    focusSummaryAr: 'الإخفاء الشفوي · الإدغام بغنة · الإخفاء الحقيقي · تفخيم الراء',
  },
  {
    id: 'int-ikhlas-4',
    surahId: 112,
    ayahNum: 4,
    surahName: 'Al-Ikhlas',
    surahNameUr: 'سورۃ الاخلاص',
    surahNameAr: 'سورة الإخلاص',
    arabic: 'وَلَمۡ يَكُنۡ لَّهٗ كُفُوًا اَحَدٌ',
    urdu: 'اور اس کا کوئی ہمسر نہیں۔',
    english: 'Nor is there to Him any equivalent.',
    focusCategories: ['Qalqalah', 'Noon Sakinah & Tanween', 'Meem Sakinah'],
    focusSummaryEn: 'Izhar Shafawi (وَلَمۡ) · Idgham without Ghunnah (يَكُنۡ لَّهٗ) · Izhar Halqi · Qalqalah Kubra (اَحَدٌ)',
    focusSummaryUr: 'اظہار شفوی · ادغام بلا غنہ · اظہار حلقی · قلقلہ کبریٰ (د)',
    focusSummaryAr: 'الإظهار الشفوي · الإدغام بلا غنة · الإظهار الحلقي · القلقلة الكبرى',
  },
  {
    id: 'int-kawthar-1',
    surahId: 108,
    ayahNum: 1,
    surahName: 'Al-Kawthar',
    surahNameUr: 'سورۃ الکوثر',
    surahNameAr: 'سورة الكوثر',
    arabic: 'اِنَّاۤ اَعۡطَيۡنٰكَ الۡكَوۡثَرَؕ',
    urdu: 'بے شک ہم نے تجھے کوثر عطا کیا۔',
    english: 'Indeed, We have granted you al-Kawthar.',
    focusCategories: ['Ghunnah', 'Madd', 'Tafkheem & Tarqeeq', 'Makharij al-Huruf'],
    focusSummaryEn: 'Noon Mushaddadah Ghunnah (اِنَّاۤ) · Madd Munfasil · Heavy ط & Raa · Interdental ث',
    focusSummaryUr: 'نون مشدد پر غنہ · مدِ منفصل · پُر ط و را · مخرج ث',
    focusSummaryAr: 'غنة النون المشددة · المد المنفصل · تفخيم الطاء والراء · مخرج الثاء',
  },
  {
    id: 'int-bayyinah-4',
    surahId: 98,
    ayahNum: 4,
    surahName: 'Al-Bayyinah',
    surahNameUr: 'سورۃ البینہ',
    surahNameAr: 'سورة البينة',
    arabic: 'وَمَا تَفَرَّقَ الَّذِيۡنَ اُوۡتُوا الۡكِتٰبَ اِلَّا مِنۡۢ بَعۡدِ مَا جَآءَتۡهُمُ الۡبَيِّنَةُ ؕ',
    urdu: 'اور اہل کتاب اس کے بعد ہی فرقوں میں بٹے جب ان کے پاس روشن دلیل آ گئی۔',
    english: 'Nor did those who were given the Scripture become divided until after there had come to them clear evidence.',
    focusCategories: ['Noon Sakinah & Tanween', 'Madd', 'Makharij al-Huruf'],
    focusSummaryEn: 'Iqlab (مِنۡۢ بَعۡدِ) · Madd Wajib Muttasil (جَآءَتۡهُمُ) · Throat letter ع',
    focusSummaryUr: 'اقلاب (مِنۡۢ بَعۡدِ) · مدِ واجب متصل · حرفِ حلق ع',
    focusSummaryAr: 'الإقلاب (مِنۡۢ بَعۡدِ) · المد الواجب المتصل · حرف العين',
  },
  {
    id: 'int-masad-1',
    surahId: 111,
    ayahNum: 1,
    surahName: 'Al-Masad',
    surahNameUr: 'سورۃ المسد',
    surahNameAr: 'سورة المسد',
    arabic: 'تَبَّتۡ يَدَاۤ اَبِىۡ لَهَبٍ وَّتَبَّؕ',
    urdu: 'ابو لہب کے دونوں ہاتھ ٹوٹیں اور وہ خود بھی ہلاک ہوا۔',
    english: 'May the hands of Abu Lahab be ruined, and ruined is he.',
    focusCategories: ['Madd', 'Noon Sakinah & Tanween', 'Ghunnah', 'Qalqalah'],
    focusSummaryEn: 'Madd Munfasil (يَدَاۤ اَبِىۡ) · Idgham with Ghunnah (لَهَبٍ وَّ) · Mushaddad Qalqalah Kubra at stop (وَتَبَّ)',
    focusSummaryUr: 'مدِ منفصل · ادغام مع الغنہ · وقف پر مشدد باء کا قلقلہ اکبر',
    focusSummaryAr: 'المد المنفصل · الإدغام بغنة · قلقلة الباء المشددة الموقوف عليها',
  },
];

export const ADVANCED_ASSESSMENT_PASSAGES: SelfAssessmentPassage[] = [
  {
    id: 'adv-fatihah-7',
    surahId: 1,
    ayahNum: 7,
    surahName: 'Al-Fatihah',
    surahNameUr: 'سورۃ الفاتحہ',
    surahNameAr: 'سورة الفاتحة',
    arabic: 'صِرَاطَ الَّذِيۡنَ اَنۡعَمۡتَ عَلَيۡهِمۡ ۬ۙ غَيۡرِ الۡمَغۡضُوۡبِ عَلَيۡهِمۡ وَلَا الضَّآلِّيۡنَ',
    urdu: 'ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔',
    english: 'The path of those upon whom You have bestowed favour, not of those who earned anger, nor of the astray.',
    focusCategories: ['Tafkheem & Tarqeeq', 'Noon Sakinah & Tanween', 'Meem Sakinah', 'Madd', 'Makharij al-Huruf'],
    focusSummaryEn: 'Heavy ص ط غ ض (Istitalah on ض) · Light Raa in غَيۡرِ · Izhar Halqi & Shafawi · 6-count Madd Lazim Kalimi Muthaqqal',
    focusSummaryUr: 'تفخیم (ص ط غ ض)، باریک را، اظہار حلقی و شفوی، ۶ حرکات مدِ لازم کلمی مثقل',
    focusSummaryAr: 'التفخيم والاستطالة في الضاد، ترقيق الراء، الإظهار، المد اللازم الكلمي المثقل ٦ حركات',
  },
  {
    id: 'adv-duha-7',
    surahId: 93,
    ayahNum: 7,
    surahName: 'Ad-Duha',
    surahNameUr: 'سورۃ الضحیٰ',
    surahNameAr: 'سورة الضحى',
    arabic: 'وَوَجَدَكَ ضَآ لًّا فَهَدٰى۪',
    urdu: 'اور تجھے راستہ بھولا پایا پھر راستہ دکھایا۔',
    english: 'And He found you lost and guided you.',
    focusCategories: ['Madd', 'Noon Sakinah & Tanween', 'Tafkheem & Tarqeeq', 'Makharij al-Huruf'],
    focusSummaryEn: '6-count Madd Lazim into Shaddah Laam (ضَآ لًّا) · Ikhfa before ف · Deep Haa & Standing Fathah',
    focusSummaryUr: '۶ حرکات مدِ لازم مع تشدید، تنوین کا اخفاء، ہاء اور کھڑا زبر',
    focusSummaryAr: 'المد اللازم ٦ حركات، الإخفاء عند الفاء، بيان الهاء والألف الخنجرية',
  },
  {
    id: 'adv-tin-4',
    surahId: 95,
    ayahNum: 4,
    surahName: 'At-Tin',
    surahNameUr: 'سورۃ التین',
    surahNameAr: 'سورة التين',
    arabic: 'لَقَدۡ خَلَقۡنَا الۡاِنۡسَانَ فِىۡۤ اَحۡسَنِ تَقۡوِيۡمٍ۫',
    urdu: 'بے شک ہم نے انسان کو بہترین شکل میں پیدا کیا۔',
    english: 'We have certainly created man in the best of moulds.',
    focusCategories: ['Qalqalah', 'Noon Sakinah & Tanween', 'Madd', 'Sifaat al-Huruf', 'Tafkheem & Tarqeeq'],
    focusSummaryEn: 'Qalqalah Sughra (دۡ / قۡ) · Ikhfa (اِنۡسَانَ) · Madd Munfasil · Hams on حۡ · Heavy خ/ق vs light ل/ن/س/ت',
    focusSummaryUr: 'قلقلہ صغریٰ، اخفاء، مدِ منفصل، ح پر ہمس، موٹے اور باریک حروف کا توازن',
    focusSummaryAr: 'القلقلة الصغرى، الإخفاء، المد المنفصل، همس الحاء، تمييز المفخم من المرقق',
  },
  {
    id: 'adv-qadr-4',
    surahId: 97,
    ayahNum: 4,
    surahName: 'Al-Qadr',
    surahNameUr: 'سورۃ القدر',
    surahNameAr: 'سورة القدر',
    arabic: 'تَنَزَّلُ الۡمَلٰٓىِٕكَةُ وَالرُّوۡحُ فِيۡهَا بِاِذۡنِ رَبِّهِمۡۚ مِّنۡ كُلِّ اَمۡرٍ ۛۙ',
    urdu: 'اس میں فرشتے اور روح اپنے رب کے حکم سے ہر کام پر اترتے ہیں۔',
    english: 'The angels and the Spirit descend therein by permission of their Lord for every matter.',
    focusCategories: ['Madd', 'Meem Sakinah', 'Noon Sakinah & Tanween', 'Ghunnah', 'Sifaat al-Huruf', 'Waqf & Ibtida'],
    focusSummaryEn: 'Madd Wajib Muttasil · Idgham Shafawi (رَبِّهِمۡ مِّنۡ) · Ikhfa Haqiqi · Heavy/light Raa · Taa Marbutah & Waqf',
    focusSummaryUr: 'مدِ واجب متصل، ادغام شفوی، اخفاء، را کے قواعد اور وقف و ابتدا',
    focusSummaryAr: 'المد الواجب المتصل، الإدغام الشفوي، الإخفاء الحقيقي، أحكام الراء والوقف',
  },
  {
    id: 'adv-kafirun-4',
    surahId: 109,
    ayahNum: 4,
    surahName: 'Al-Kafirun',
    surahNameUr: 'سورۃ الکافرون',
    surahNameAr: 'سورة الكافرون',
    arabic: 'وَلَاۤ اَنَا عَابِدٌ مَّا عَبَدۡتُّمۡۙ',
    urdu: 'اور نہ میں ان کی عبادت کرنے والا ہوں جن کی تم نے عبادت کی۔',
    english: 'Nor will I be a worshipper of what you worship.',
    focusCategories: ['Madd', 'Noon Sakinah & Tanween', 'Ghunnah', 'Meem Sakinah', 'Sifaat al-Huruf'],
    focusSummaryEn: 'Madd Munfasil · Silent Alif of اَنَا in continuity · Idgham with Ghunnah · Idgham Mutajanisayn (عَبَدۡتُّمۡ)',
    focusSummaryUr: 'مدِ منفصل، وصل میں اَنَا کا خاموش الف، ادغام مع الغنہ، ادغامِ متجانسین (دْ تّ)',
    focusSummaryAr: 'المد المنفصل، سقوط ألف (أنا) وصلاً، الإدغام بغنة، إدغام المتجانسين',
  },
  {
    id: 'adv-baqarah-2',
    surahId: 2,
    ayahNum: 2,
    surahName: 'Al-Baqarah',
    surahNameUr: 'سورۃ البقرہ',
    surahNameAr: 'سورة البقرة',
    arabic: 'ذٰلِكَ الۡكِتٰبُ لَا رَيۡبَۛۚۖ فِيۡهِۛۚ هُدًى لِّلۡمُتَّقِيۡنَۙ',
    urdu: 'یہ وہ کتاب ہے جس میں کوئی شک نہیں، پرہیزگاروں کے لیے ہدایت ہے۔',
    english: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.',
    focusCategories: ['Waqf & Ibtida', 'Makharij al-Huruf', 'Noon Sakinah & Tanween', 'Madd'],
    focusSummaryEn: 'Mu’anaqah Waqf sign (ۛ ... ۛ) · Interdental ذ · Standing Fathah · Idgham without Ghunnah · Madd ‘Arid',
    focusSummaryUr: 'معانقہ کی علامتِ وقف (ۛ ... ۛ) · مخرج ذ · کھڑا زبر · ادغام بلا غنہ · مدِ عارض',
    focusSummaryAr: 'وقف المعانقة (ۛ ... ۛ) · مخرج الذال · الألف الخنجرية · الإدغام بلا غنة · المد العارض',
  },
];

export const FINAL_ASSESSMENTS_BY_LEVEL: Record<
  'beginner' | 'intermediate' | 'advanced',
  SelfAssessmentPassage[]
> = {
  beginner: BEGINNER_ASSESSMENT_PASSAGES,
  intermediate: INTERMEDIATE_ASSESSMENT_PASSAGES,
  advanced: ADVANCED_ASSESSMENT_PASSAGES,
};

export function getAssessmentPassages(
  level: 'beginner' | 'intermediate' | 'advanced'
): SelfAssessmentPassage[] {
  return FINAL_ASSESSMENTS_BY_LEVEL[level] ?? BEGINNER_ASSESSMENT_PASSAGES;
}

export const SELF_ASSESSMENT_PASSAGES: SelfAssessmentPassage[] = ADVANCED_ASSESSMENT_PASSAGES;

export interface AssessmentCategoryMeta {
  id: string;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  recommendedLessonIds: string[];
  exerciseSuggestionEn: string;
  exerciseSuggestionUr: string;
  exerciseSuggestionAr: string;
}

export function getAssessmentCategoriesForLevel(
  level: 'beginner' | 'intermediate' | 'advanced'
): AssessmentCategoryMeta[] {
  const meta = FINAL_ASSESSMENT_LEVELS.find((l) => l.level === level);
  if (!meta) return ASSESSMENT_CATEGORIES;
  const allow = new Set(meta.includedCategoryIds);
  return ASSESSMENT_CATEGORIES.filter((c) => allow.has(c.id));
}

export const ASSESSMENT_CATEGORIES: AssessmentCategoryMeta[] = [
  {
    id: 'Makharij al-Huruf',
    labelEn: 'Makharij (Articulation Points)',
    labelUr: 'مخارج الحروف',
    labelAr: 'مخارج الحروف',
    recommendedLessonIds: ['m3-l1', 'm3-l2', 'm3-l6'],
    exerciseSuggestionEn: 'Drill throat pairs (ع/ء، ح/ه) and front-teeth letters (ث/ذ/ظ vs س/ز/ص) slowly in front of a mirror.',
    exerciseSuggestionUr: 'حلق کے حروف (ع/ء، ح/ہ) اور دانتوں کے کنارے والے حروف (ث/ذ/ظ بمقابلہ س/ز/ص) کی آئینے کے سامنے مشق کریں۔',
    exerciseSuggestionAr: 'تدرّب على حروف الحلق (ع/ء، ح/ه) والحروف اللثوية (ث/ذ/ظ) ببطء أمام المرآة.',
  },
  {
    id: 'Sifaat al-Huruf',
    labelEn: 'Sifaat (Letter Qualities)',
    labelUr: 'صفاتِ حروف',
    labelAr: 'صفات الحروف',
    recommendedLessonIds: ['m4-l1', 'm4-l2', 'm4-l3'],
    exerciseSuggestionEn: 'Contrast breath-flowing Hams letters (ف ح ث ه ش خ ص س ك ت) against voiced Jahr letters.',
    exerciseSuggestionUr: 'ہمس (سانس جاری) اور جہر (آواز مضبوط) والے حروف کا فرق واضح کرنے کی مشق کریں۔',
    exerciseSuggestionAr: 'ميّز في التمرين بين حروف الهمس وحروف الجهر وأزمنة الشدة والتوسط والرخاوة.',
  },
  {
    id: 'Ghunnah',
    labelEn: 'Ghunnah (Nasal Resonance)',
    labelUr: 'غنہ (خیشوم)',
    labelAr: 'الغنة',
    recommendedLessonIds: ['m7-l1', 'm7-l2', 'm7-l3'],
    exerciseSuggestionEn: 'Hold 2 steady finger-beats on نّ and مّ in Surah An-Nas and Al-Kawthar without dragging plain vowels.',
    exerciseSuggestionUr: 'نّ اور مّ پر پورے ۲ حرکات غنہ ٹھہرا کر سورۃ الناس اور الکوثر کی تلاوت کریں۔',
    exerciseSuggestionAr: 'أتمّ زمن الغنة بمقدار حركتين في النون والميم المشددتين في سورة الناس والكوثر.',
  },
  {
    id: 'Noon Sakinah & Tanween',
    labelEn: 'Noon Sakinah & Tanween',
    labelUr: 'نون ساکن و تنوین',
    labelAr: 'النون الساكنة والتنوين',
    recommendedLessonIds: ['m5-l1', 'm5-l2', 'm5-l4', 'm5-l5'],
    exerciseSuggestionEn: 'Practice switching cleanly between Izhar (no Ghunnah), Iqlab (light Meem), Idgham, and Ikhfa.',
    exerciseSuggestionUr: 'اظہار (بغیر غنہ)، اقلاب (میم مخفی)، ادغام اور اخفاء کے درمیان فرق کی مشق کریں۔',
    exerciseSuggestionAr: 'تدرّب على التمييز بين الإظهار الحلقي والإقلاب والإدغام والإخفاء الحقيقي.',
  },
  {
    id: 'Meem Sakinah',
    labelEn: 'Meem Sakinah',
    labelUr: 'میم ساکن',
    labelAr: 'الميم الساكنة',
    recommendedLessonIds: ['m6-l1', 'm6-l2', 'm6-l3'],
    exerciseSuggestionEn: 'Check that Meem Sakinah stays clear before و/ف (Izhar Shafawi) and holds 2 beats before ب/م.',
    exerciseSuggestionUr: 'واؤ اور فاء سے پہلے میم ساکن کو بغیر غنہ واضح پڑھیں اور ب/م سے پہلے ۲ حرکات غنہ کریں۔',
    exerciseSuggestionAr: 'احرص على إظهار الميم الساكنة عند الواو والفاء، والغنة حركتين عند الباء والميم.',
  },
  {
    id: 'Madd',
    labelEn: 'Madd (Prolongation)',
    labelUr: 'مد کے قواعد',
    labelAr: 'أحكام المد',
    recommendedLessonIds: ['m9-l1', 'm9-l2', 'm9-l3'],
    exerciseSuggestionEn: 'Count steady 2 beats for Natural Madd, 4–5 for Muttasil/Munfasil, and full 6 for Madd Lazim.',
    exerciseSuggestionUr: 'مدِ طبیعی میں ۲، متصل/منفصل میں ۴-۵، اور مدِ لازم میں پورے ۶ حرکات گن کر ادا کریں۔',
    exerciseSuggestionAr: 'اضبط أزمنة المد: حركتان للطبيعي، ٤–٥ للمتصل والمنفصل، و٦ حركات للازم.',
  },
  {
    id: 'Qalqalah',
    labelEn: 'Qalqalah (ق ط ب ج د)',
    labelUr: 'قلقلہ (ق ط ب ج د)',
    labelAr: 'القلقلة',
    recommendedLessonIds: ['m8-l1', 'm8-l2'],
    exerciseSuggestionEn: 'Recite Surah Al-Ikhlas slowly, releasing the final دْ with a crisp echo and zero extra vowel.',
    exerciseSuggestionUr: 'سورۃ الاخلاص آہستہ پڑھتے ہوئے آخر کے دال پر حرکت لگائے بغیر صاف قلقلہ نکالیں۔',
    exerciseSuggestionAr: 'رتّل سورة الإخلاص بتمهّل مع إخراج قلقلة كبرى واضحة على الدال دون تحريكها.',
  },
  {
    id: 'Tafkheem & Tarqeeq',
    labelEn: 'Tafkheem & Tarqeeq',
    labelUr: 'تفخیم و ترقیق',
    labelAr: 'التفخيم والترقيق',
    recommendedLessonIds: ['m10-l1', 'm10-l2', 'm10-l3'],
    exerciseSuggestionEn: 'Practice words mixing heavy and light letters (صِرَٰطَ، ٱلْكَوْثَرَ، بِسْمِ ٱللَّهِ) without darkening light neighbors.',
    exerciseSuggestionUr: 'موٹے اور باریک ملے جلے الفاظ (صِرَاطَ، بِسْمِ اللّٰہِ) میں باریک حروف کو پُر ہونے سے بچائیں۔',
    exerciseSuggestionAr: 'تدرّب على الكلمات التي تجتمع فيها حروف مفخمة ومرققة مثل (صِرَاطَ) دون تفخيم المرقق.',
  },
  {
    id: 'Waqf & Ibtida',
    labelEn: 'Waqf & Ibtida (Stopping)',
    labelUr: 'وقف و ابتدا',
    labelAr: 'الوقف والابتداء',
    recommendedLessonIds: ['m12-l1', 'm12-l2', 'm12-l3'],
    exerciseSuggestionEn: 'Practice turning final Taa Marbutah into Haa Sakinah and holding 2-count Madd ‘Iwad on Fathatayn stops.',
    exerciseSuggestionUr: 'گول تاء کو وقف میں ہائے ساکنہ اور دو زبر کو مدِ عوض پڑھنے کی مشق کریں۔',
    exerciseSuggestionAr: 'تدرّب على إبدال التاء المربوطة هاءً ساكنة عند الوقف، ومد العوض على تنوين الفتح.',
  },
];
