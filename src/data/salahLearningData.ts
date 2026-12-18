export type SalahAnimationId =
  | 'stand_calm'
  | 'stand_qibla_align'
  | 'stand_feet_shoulder'
  | 'stand_niyyah'
  | 'takbeer_tahreema'
  | 'qiyam_hands_chest'
  | 'qiyam_recite'
  | 'ruku_transition_raf'
  | 'ruku_hold'
  | 'qawmah_rise_raf'
  | 'sajdah_descent'
  | 'sajdah_hold'
  | 'jalsah_sit'
  | 'sajdah_second'
  | 'jalsah_istirahat'
  | 'rise_from_sajdah'
  | 'qiyam_recite_2'
  | 'tashahhud_iftirash'
  | 'tashahhud_finger_move'
  | 'rise_tashahhud_raf'
  | 'rakat_variations'
  | 'tawarruk_sit'
  | 'tawarruk_finger_move'
  | 'tawarruk_dua'
  | 'salam_right'
  | 'salam_left'
  | 'post_salah_calm';

export type HadithGradeTag = 'Sahih' | 'Hasan Sahih' | 'Hasan' | 'Daif' | 'Quran' | 'Scholarly Note';

export interface AuthenticReference {
  book: string;
  reference: string;
  grade: HadithGradeTag;
  noteEn?: string;
  noteUr?: string;
}

export interface SupplicationCard {
  id: string;
  labelEn: string;
  labelUr: string;
  arabic: string;
  transliteration: string;
  translationEn: string;
  translationUr: string;
  reference: AuthenticReference;
}

export interface SalahChecklistItem {
  en: string;
  ur: string;
}

export interface AzkarScholarGrading {
  scholar: string;
  grade: HadithGradeTag;
  noteEn?: string;
  noteUr?: string;
}

export interface PostSalahAzkarItem {
  number: number;
  id: string;
  titleEn: string;
  titleUr: string;
  countEn: string;
  countUr: string;
  timingTagsEn?: string[];
  timingTagsUr?: string[];
  arabic: string;
  transliteration: string;
  translationEn: string;
  translationUr: string;
  references: AuthenticReference[];
  scholarGradings?: AzkarScholarGrading[];
  noteEn?: string;
  noteUr?: string;
}

export interface PostSalahAzkarSection {
  id: string;
  badgeEn: string;
  badgeUr: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  items: PostSalahAzkarItem[];
}

export interface SalahStep {
  id: string;
  stepNumber: number;
  sectionKey: string;
  sectionEn: string;
  sectionUr: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  whatToDoEn: string[];
  whatToDoUr: string[];
  postureChecklist: SalahChecklistItem[];
  animationId: SalahAnimationId;
  animationLabelEn: string;
  animationLabelUr: string;
  supplicationCards?: SupplicationCard[];
  azkarSections?: PostSalahAzkarSection[];
  references: AuthenticReference[];
  scholarlyNoteEn?: string;
  scholarlyNoteUr?: string;
  cautionEn?: string;
  cautionUr?: string;
  isPostSalah?: boolean;
}

export interface NamazCategoryCard {
  id: 'namaz-ka-tareeqa' | 'witr' | 'janaza' | 'eid';
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  badgeEn: string;
  badgeUr: string;
  icon: string;
  available: boolean;
  stepCount?: number;
}

export const NAMAZ_CATEGORIES: NamazCategoryCard[] = [
  {
    id: 'namaz-ka-tareeqa',
    titleEn: 'Namaz ka Tareeqa',
    titleUr: 'نماز کا طریقہ',
    subtitleEn: 'Complete step-by-step daily Salah guide with 3D posture demonstrations & authentic Hadith',
    subtitleUr: 'روزانہ کی نماز کا مکمل مرحلہ وار طریقہ، تھری ڈی حرکات اور مستند احادیث کے ساتھ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-user-heart-line',
    available: true,
    stepCount: 32,
  },
  {
    id: 'witr',
    titleEn: 'Witr ki Namaz ka Tareeqa',
    titleUr: 'وتر کی نماز کا طریقہ',
    subtitleEn: 'Dedicated step-by-step Witr prayer module coming in a future update',
    subtitleUr: 'نمازِ وتر کا مکمل مرحلہ وار سبق آئندہ اپ ڈیٹ میں شامل کیا جائے گا',
    badgeEn: 'Coming Soon',
    badgeUr: 'جلد آرہا ہے',
    icon: 'ri-moon-line',
    available: false,
  },
  {
    id: 'janaza',
    titleEn: 'Namaz-e-Janaza ka Tareeqa',
    titleUr: 'نمازِ جنازہ کا طریقہ',
    subtitleEn: 'Dedicated funeral prayer guide with four Takbeers coming in a future update',
    subtitleUr: 'چار تکبیروں کے ساتھ نمازِ جنازہ کا مکمل طریقہ آئندہ اپ ڈیٹ میں آئے گا',
    badgeEn: 'Coming Soon',
    badgeUr: 'جلد آرہا ہے',
    icon: 'ri-hand-heart-line',
    available: false,
  },
  {
    id: 'eid',
    titleEn: 'Eid ki Namaz ka Tareeqa',
    titleUr: 'عید کی نماز کا طریقہ',
    subtitleEn: 'Eid-ul-Fitr & Eid-ul-Adha prayer guide with extra Takbeers coming soon',
    subtitleUr: 'عیدالفطر اور عیدالاضحیٰ کی نماز کا طریقہ آئندہ اپ ڈیٹ میں شامل ہوگا',
    badgeEn: 'Coming Soon',
    badgeUr: 'جلد آرہا ہے',
    icon: 'ri-sun-line',
    available: false,
  },
];

export const NAMAZ_TAREEQA_STEPS: SalahStep[] = [
  // =========================================================================
  // SECTION A: PREPARATION & ENTRY
  // =========================================================================
  {
    id: 'prep-taharah',
    stepNumber: 1,
    sectionKey: 'prep',
    sectionEn: 'Preparation',
    sectionUr: 'تیاری',
    titleEn: 'Purity (Taharah), Wudu & Clean Clothing',
    titleUr: 'طہارت، وضو اور پاک لباس',
    summaryEn: 'Ensure your body, clothes, and prayer mat are clean, cover your Satr properly, and complete Wudu before beginning Salah.',
    summaryUr: 'نماز شروع کرنے سے پہلے جسم، کپڑے اور جائے نماز پاک ہوں، ستر مناسب ڈھکا ہوا ہو، اور مکمل وضو کیا گیا ہو۔',
    whatToDoEn: [
      'Wash yourself properly and perform complete Wudu (face, arms to elbows, wiping head, feet to ankles).',
      'Wear clean, modest clothes covering your Satr (for men: at minimum navel to knees, plus covering shoulders cleanly).',
      'Stand on a clean mat or surface free from impurities.',
    ],
    whatToDoUr: [
      'مکمل وضو کریں: چہرہ دھوئیں، کہنیوں سمیت بازو دھوئیں، سر کا مسح کریں اور ٹخنوں سمیت پاؤں دھوئیں۔',
      'پاک اور باوقار لباس پہنیں جو ستر کو اچھی طرح ڈھانپ لے اور کندھے بھی ڈھکے ہوں۔',
      'پاک جائے نماز یا صاف جگہ پر کھڑے ہوں۔',
    ],
    postureChecklist: [
      { en: 'Complete Wudu performed', ur: 'مکمل وضو موجود ہو' },
      { en: 'Clean body, clothing & prayer space', ur: 'جسم، لباس اور جائے نماز پاک ہو' },
      { en: 'Shoulders & Satr modestly covered', ur: 'کندھے اور ستر مناسب ڈھکے ہوں' },
    ],
    animationId: 'stand_calm',
    animationLabelEn: 'Ready upright stance on prayer mat',
    animationLabelUr: 'جائے نماز پر باوقار سیدھا کھڑا ہونا',
    supplicationCards: [
      {
        id: 'taharah-key',
        labelEn: 'Purification is the Key to Salah',
        labelUr: 'طہارت نماز کی کنجی ہے',
        arabic: 'مِفْتَاحُ الصَّلَاةِ الطُّهُورُ، وَتَحْرِيمُهَا التَّكْبِيرُ، وَتَحْلِيلُهَا التَّسْلِيمُ',
        transliteration: 'Miftahus-salati at-tuhur, wa tahrimuha at-takbir, wa tahliluha at-taslim',
        translationEn: 'The key to prayer is purification; its opening restriction is Takbir (Allahu Akbar) and its closing is Taslim (Salam).',
        translationUr: 'نماز کی کنجی پاکیزگی (طہارت) ہے، اس میں داخلہ تکبیر (اللہ اکبر) سے اور فراغت سلام پھیرنے سے ہوتی ہے۔',
        reference: {
          book: 'Sunan Abu Dawood',
          reference: '61',
          grade: 'Hasan Sahih',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '5:6', grade: 'Quran', noteEn: 'Command of Wudu before standing for prayer', noteUr: 'نماز کے لیے کھڑے ہونے سے قبل وضو کا حکم' },
      { book: 'Quran', reference: '7:31', grade: 'Quran', noteEn: 'Wear clean, proper adornment at every place of prayer', noteUr: 'ہر نماز کے وقت پاک اور عمدہ لباس پہننے کا حکم' },
      { book: 'Sunan Abu Dawood', reference: '61', grade: 'Hasan Sahih' },
    ],
  },
  {
    id: 'prep-qibla-sutrah',
    stepNumber: 2,
    sectionKey: 'prep',
    sectionEn: 'Preparation',
    sectionUr: 'تیاری',
    titleEn: 'Facing the Qiblah & Placing a Sutrah',
    titleUr: 'قبلہ رخ ہونا اور سترہ رکھنا',
    summaryEn: 'Turn your entire body toward the Qiblah (direction of the Kaabah). If praying alone or leading as Imam, place a Sutrah in front.',
    summaryUr: 'اپنا پورا رخ قبلہ (کعبہ شریف) کی طرف کریں۔ اگر اکیلے یا امام کے طور پر نماز پڑھ رہے ہوں تو آگے سترہ رکھیں۔',
    whatToDoEn: [
      'Align your chest, head, and feet calmly toward the Qiblah.',
      'When praying alone or leading as Imam, stand close behind a wall, pillar, chair, or object (at least ~1 cubit high) as a Sutrah so passersby do not walk directly in front of your prostration spot.',
      'Leave just enough room ahead so your head touches the mat comfortably during Sajdah.',
    ],
    whatToDoUr: [
      'سینہ، چہرہ اور پاؤں سکون کے ساتھ قبلہ کی سمت میں سیدھے رکھیں۔',
      'تنہا یا امام کی حیثیت سے نماز پڑھتے ہوئے سامنے دیوار، ستون یا کوئی مناسب چیز (ستره) رکھیں تاکہ گزرنے والے آگے سے نہ گزریں۔',
      'آگے اتنا فاصلہ رکھیں کہ سجدہ آرام سے ادا ہو سکے۔',
    ],
    postureChecklist: [
      { en: 'Chest & toes aligned toward Qiblah', ur: 'سینہ اور پنجے قبلہ کی سمت' },
      { en: 'Sutrah placed ahead if praying alone/Imam', ur: 'تنہا یا امام ہوں تو سامنے سترہ' },
      { en: 'Comfortable prostration space in front', ur: 'سجدے کے لیے مناسب جگہ موجود' },
    ],
    animationId: 'stand_qibla_align',
    animationLabelEn: 'Turning & aligning squarely toward Qiblah',
    animationLabelUr: 'قبلہ کی سمت درست کرنا',
    references: [
      { book: 'Quran', reference: '2:144', grade: 'Quran', noteEn: 'Turn your face toward Al-Masjid al-Haram', noteUr: 'مسجد حرام کی طرف رخ کرنے کا حکم' },
      { book: 'Sahih al-Bukhari', reference: '495', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '496', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '509', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '698', grade: 'Hasan Sahih' },
    ],
  },
  {
    id: 'prep-standing-posture',
    stepNumber: 3,
    sectionKey: 'prep',
    sectionEn: 'Entry & Standing',
    sectionUr: 'قیام کی تیاری',
    titleEn: 'Balanced Standing, Feet Position & Gaze',
    titleUr: 'قیام کی درست حالت، پاؤں اور نگاہ',
    summaryEn: 'Stand naturally upright with your feet comfortably apart, toes pointing forward, and keep your gaze lowered toward your Sajdah spot.',
    summaryUr: 'سیدھے اور پرسکون کھڑے ہوں، پاؤں قدرتی فاصلے پر ہوں، پنجے قبلہ رخ ہوں اور نگاہ سجدے کی جگہ پر ہو۔',
    whatToDoEn: [
      'Keep your feet parallel at a natural, comfortable distance (neither pressed tightly together nor overly wide).',
      'In congregation, align heels straight with the row beside you without crowding.',
      'Stand upright with relaxed shoulders, hands naturally by your sides before Takbeer, and lower your eyes toward where your forehead will rest in Sajdah.',
    ],
    whatToDoUr: [
      'دونوں پاؤں فطری اور آرام دہ فاصلے پر سیدھے رکھیں (نہ بالکل ملائیں نہ بہت زیادہ کھولیں)۔',
      'باجماعت نماز میں صف کے ساتھ ایڑیاں برابر رکھیں۔',
      'کندھے ڈھیلے رکھ کر سیدھے کھڑے ہوں، تکبیر سے پہلے ہاتھ پہلوؤں میں ہوں اور نگاہ سجدے کی جگہ پر جمی رہے۔',
    ],
    postureChecklist: [
      { en: 'Feet natural shoulder-width apart', ur: 'پاؤں مناسب قدرتی فاصلے پر' },
      { en: 'Toes facing straight ahead', ur: 'انگلیاں قبلہ رخ سیدھی' },
      { en: 'Gaze lowered to Sajdah area', ur: 'نگاہ سجدے کی جگہ پر' },
    ],
    animationId: 'stand_feet_shoulder',
    animationLabelEn: 'Natural upright posture & feet spacing',
    animationLabelUr: 'متوازن قیام اور پاؤں کی درست پوزیشن',
    references: [
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1110', grade: 'Sahih' },
    ],
  },
  {
    id: 'prep-niyyah',
    stepNumber: 4,
    sectionKey: 'prep',
    sectionEn: 'Entry & Standing',
    sectionUr: 'نیت اور آغاز',
    titleEn: 'Sincere Intention (Niyyah) in the Heart',
    titleUr: 'دل میں خالص نیت کرنا',
    summaryEn: 'Be consciously aware in your heart which prayer (e.g., Fajr, Dhuhr) you are offering solely for Allah. Niyyah does not need to be spoken aloud.',
    summaryUr: 'دل میں پختہ ارادہ کریں کہ آپ کون سی نماز خالص اللہ تعالیٰ کی رضا کے لیے ادا کر رہے ہیں۔ زبان سے الفاظ دہرانا ضروری یا مسنون نہیں۔',
    whatToDoEn: [
      'Bring calm focus to your heart and intend the specific prayer and Rak’at you are about to perform for Allah alone.',
      'Avoid whispering formulaic Arabic or Urdu Niyyah sentences, as intention resides in the heart.',
    ],
    whatToDoUr: [
      'اپنے دل کو یکسو کریں اور یہ شعوری ارادہ رکھیں کہ آپ اللہ کے لیے کون سی نماز اور کتنی رکعتیں پڑھ رہے ہیں۔',
      'زبان سے مقررہ الفاظ ("نیت کی میں نے...") پڑھنے کی کوئی شرعی شرط نہیں؛ نیت دل کے ارادے کا نام ہے۔',
    ],
    postureChecklist: [
      { en: 'Calm, focused heart before Allah', ur: 'دل میں خشوع اور یکسوئی' },
      { en: 'Intention held silently in the heart', ur: 'نیت دل سے، زبان سے بلند الفاظ نہیں' },
    ],
    animationId: 'stand_niyyah',
    animationLabelEn: 'Calm heart-focused intention before Takbeer',
    animationLabelUr: 'تکبیر سے پہلے دل میں خالص نیت',
    supplicationCards: [
      {
        id: 'niyyah-bukhari-1',
        labelEn: 'Actions Depend on Intentions',
        labelUr: 'اعمال کا دارومدار نیتوں پر ہے',
        arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        transliteration: 'Innamal-a’malu bin-niyyat, wa innama likullim-ri’in ma nawa',
        translationEn: 'Actions are only according to intentions, and every person will have only what they intended.',
        translationUr: 'اعمال کا دارومدار نیتوں پر ہے اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '1',
          grade: 'Sahih',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1', grade: 'Sahih' },
    ],
  },
  {
    id: 'entry-takbeer-tahreema',
    stepNumber: 5,
    sectionKey: 'entry',
    sectionEn: 'Takbeer-e-Tahreema',
    sectionUr: 'تکبیرِ تحریمہ',
    titleEn: 'Takbeer-e-Tahreema & Raf-ul-Yadain',
    titleUr: 'تکبیرِ تحریمہ اور رفع الیدین',
    summaryEn: 'Raise both open hands with fingers naturally straight, palms facing Qiblah, up to shoulder or earlobe level while saying "Allahu Akbar".',
    summaryUr: 'دونوں ہاتھ کھلی ہتھیلیوں اور سیدھی انگلیوں کے ساتھ قبلہ رخ کرتے ہوئے کندھوں یا کانوں کی لو تک اٹھائیں اور "اللہ اکبر" کہیں۔',
    whatToDoEn: [
      'Keep your palms facing the Qiblah with fingers straight and relaxed (neither spread wide rigidly nor tightly clenched).',
      'Raise both hands either to shoulder level or up to your earlobes — both are authentically established from the Prophet (ﷺ).',
      'Pronounce "Allahu Akbar" clearly. From this moment, worldly talk, eating, and unnecessary movement are forbidden until Salam.',
    ],
    whatToDoUr: [
      'ہتھیلیوں کا رخ قبلہ کی طرف اور انگلیاں فطری طور پر سیدھی رکھیں۔',
      'دونوں ہاتھ کندھوں کے برابر یا کانوں کی لو تک اٹھائیں — دونوں طریقے صحیح احادیث سے ثابت ہیں۔',
      'صاف آواز میں "اللہ اکبر" کہیں۔ اس تکبیر کے ساتھ ہی نماز شروع ہو جاتی ہے۔',
    ],
    postureChecklist: [
      { en: 'Palms facing Qiblah', ur: 'ہتھیلیوں کا رخ قبلہ کی جانب' },
      { en: 'Hands raised to shoulders or earlobes', ur: 'ہاتھ کندھوں یا کانوں کے برابر' },
      { en: 'Say Allahu Akbar calmly', ur: 'اطمینان سے "اللہ اکبر" کہنا' },
    ],
    animationId: 'takbeer_tahreema',
    animationLabelEn: 'Raising both hands up to shoulder/ear level',
    animationLabelUr: 'تکبیرِ تحریمہ کے لیے دونوں ہاتھ اٹھانا',
    supplicationCards: [
      {
        id: 'takbeer-wording',
        labelEn: 'Opening Takbeer',
        labelUr: 'تکبیرِ تحریمہ',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        translationEn: 'Allah is the Greatest.',
        translationUr: 'اللہ سب سے بڑا ہے۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '735',
          grade: 'Sahih',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '735', grade: 'Sahih', noteEn: 'Raising hands to shoulder level', noteUr: 'کندھوں تک رفع الیدین' },
      { book: 'Sahih al-Bukhari', reference: '737', grade: 'Sahih', noteEn: 'Raising hands to earlobes', noteUr: 'کانوں کی لو تک رفع الیدین' },
      { book: 'Sahih Muslim', reference: '864', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '865', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '61', grade: 'Hasan Sahih' },
    ],
  },

  // =========================================================================
  // SECTION B: QIYAM & RECITATION
  // =========================================================================
  {
    id: 'qiyam-hand-placement',
    stepNumber: 6,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Placing the Hands in Qiyam',
    titleUr: 'قیام میں ہاتھ باندھنے کا طریقہ',
    summaryEn: 'Lower your hands after Takbeer and place your right hand over your left hand, wrist, and forearm in the chest/upper-torso region.',
    summaryUr: 'تکبیر کے بعد ہاتھ نیچے لائیں اور دایاں ہاتھ بائیں ہاتھ، کلائی اور ذراع (بازو) پر سینے کے مقام پر رکھیں۔',
    whatToDoEn: [
      'Place your left hand calmly over your upper torso/chest area.',
      'Lay the palm and fingers of your right hand over the back of your left hand, wrist, and forearm (or lightly grasp the wrist).',
      'Avoid hanging your arms rigidly or hunching forward; keep your chest upright and shoulders relaxed.',
    ],
    whatToDoUr: [
      'بایاں ہاتھ سینے کے مقام پر رکھیں اور دایاں ہاتھ بائیں ہاتھ کی پشت، کلائی اور کلائی سے اوپر بازو پر رکھیں (یا ہلکی گرفت کریں)۔',
      'سینہ سیدھا اور کندھے پُرسکون رکھیں، جھک کر کھڑے نہ ہوں۔',
    ],
    postureChecklist: [
      { en: 'Right hand over left hand/wrist/forearm', ur: 'دایاں ہاتھ بائیں کلائی اور ذراع پر' },
      { en: 'Placed calmly in chest region', ur: 'ہاتھ سینے کے مقام پر پُرسکون' },
      { en: 'Upright spine, relaxed shoulders', ur: 'کمر سیدھی اور کندھے آرام دہ' },
    ],
    animationId: 'qiyam_hands_chest',
    animationLabelEn: 'Placing right hand over left wrist & forearm',
    animationLabelUr: 'دایاں ہاتھ بائیں ہاتھ اور کلائی پر رکھنا',
    references: [
      { book: 'Sahih al-Bukhari', reference: '740', grade: 'Sahih', noteEn: 'Right hand placed on left forearm', noteUr: 'دایاں ہاتھ بائیں ذراع پر رکھنا' },
      { book: 'Sahih Muslim', reference: '896', grade: 'Sahih', noteEn: 'Right hand over back of left hand, wrist & forearm', noteUr: 'دایاں ہاتھ بائیں ہتھیلی، کلائی اور بازو پر' },
      { book: 'Sunan an-Nasa\'i', reference: '889', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '756', grade: 'Daif', noteEn: 'Report mentioning "under the navel" — graded Daif in the Hadith database', noteUr: '"ناف کے نیچے" والی روایت سند کے لحاظ سے ضعیف قرار دی گئی ہے' },
    ],
    scholarlyNoteEn: 'Honest Scholarly Note: Authentic Sahih narrations (Bukhari 740, Muslim 896) establish placing the right hand over the left hand/wrist/forearm, commonly practiced on the chest or above the navel. The narration "below the navel" (Abu Dawood 756) is graded Daif in our Hadith database, though some juristic schools still practice it or Maliki scholars practice leaving arms at the sides (Irsal-ul-Yadain). Respect fellow Muslims while following the strongest verified Sunnah.',
    scholarlyNoteUr: 'علمی وضاحت: صحیح احادیث (بخاری ۷۴۰، مسلم ۸۹۶) سے دایاں ہاتھ بائیں ہاتھ، کلائی اور ذراع پر رکھنا ثابت ہے۔ "ناف کے نیچے" کی روایت (ابوداؤد ۷۵۶) محدثین اور ایپ ڈیٹابیس میں ضعیف ہے، تاہم بعض فقہی مکاتبِ فکر میں اس پر یا ارسال الیدین (ہاتھ چھوڑنے) پر عمل کیا جاتا ہے۔ دلیل کی بنیاد پر مضبوط سنت اختیار کریں اور اختلاف میں ادب ملحوظ رکھیں۔',
  },
  {
    id: 'qiyam-thana',
    stepNumber: 7,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Reciting Thana (Opening Supplication)',
    titleUr: 'ثناء (ابتدائی دعا) پڑھنا',
    summaryEn: 'After Takbeer in the first Rak’ah, silently praise Allah using any of the authentic opening supplications taught by the Prophet (ﷺ). Swipe sideways to see all 5.',
    summaryUr: 'پہلی رکعت میں تکبیرِ تحریمہ کے بعد خاموشی سے نبی کریم ﷺ سے ثابت شدہ کوئی بھی ثناء پڑھیں۔ دیگر مستند دعائیں دیکھنے کے لیے کارڈ دائیں بائیں سوائپ کریں۔',
    whatToDoEn: [
      'Recite Thana silently right after placing your hands in the first Rak’ah.',
      'You only need to recite one of the authentic Thana supplications per prayer; beginners often learn Card 1 or Card 2 first.',
      'Swipe horizontally on the cards below to explore all 5 verified Prophetic opening supplications.',
    ],
    whatToDoUr: [
      'پہلی رکعت میں ہاتھ باندھنے کے فوراً بعد آہستہ آواز میں ثناء پڑھیں۔',
      'ایک نماز میں ان میں سے کوئی ایک مسنون ثناء پڑھنا کافی ہے۔ ابتدائی سیکھنے والے پہلا یا دوسرا کارڈ آسانی سے یاد کر سکتے ہیں۔',
      'تمام ۵ مستند نبوی دعائیں دیکھنے کے لیے کارڈ کو دائیں بائیں سوائپ کریں۔',
    ],
    postureChecklist: [
      { en: 'Hands stay calmly folded in Qiyam', ur: 'قیام میں ہاتھ بدستور بندھے رہیں' },
      { en: 'Recited silently after Takbeer', ur: 'تکبیر کے بعد آہستہ پڑھیں' },
      { en: 'One authentic Thana per prayer', ur: 'ہر نماز میں کوئی ایک مستند ثناء' },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Calm Qiyam stance while silently reciting Thana',
    animationLabelUr: 'قیام میں سکون کے ساتھ ثناء پڑھنا',
    supplicationCards: [
      {
        id: 'thana-baid',
        labelEn: 'Thana 1 · Allahumma Ba’id (Bukhari & Muslim)',
        labelUr: 'ثناء ۱ · اللَّهُمَّ بَاعِدْ بَيْنِي (بخاری و مسلم)',
        arabic: 'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ',
        transliteration: 'Allahumma ba’id bayni wa bayna khatayaya kama ba’adta baynal-mashriqi wal-maghrib. Allahumma naqqini min khatayaya kama yunaqqath-thawbul-abyadu minad-danas. Allahummaghsilni min khatayaya bith-thalji wal-ma’i wal-barad.',
        translationEn: 'O Allah, distance me from my sins just as You have distanced the East from the West. O Allah, purify me of my sins as a white garment is cleansed of dirt. O Allah, wash away my sins with snow, water, and hail.',
        translationUr: 'اے اللہ! میرے اور میرے گناہوں کے درمیان اتنی دوری کر دے جتنی تُو نے مشرق اور مغرب کے درمیان کی ہے۔ اے اللہ! مجھے گناہوں سے اس طرح پاک کر دے جیسے سفید کپڑا میل کچیل سے صاف کیا جاتا ہے۔ اے اللہ! میرے گناہوں کو برف، پانی اور اولوں سے دھو ڈال۔',
        reference: { book: 'Sahih al-Bukhari', reference: '744', grade: 'Sahih' },
      },
      {
        id: 'thana-subhanak',
        labelEn: 'Thana 2 · Subhanakallahumma',
        labelUr: 'ثناء ۲ · سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
        transliteration: 'Subhanakallahumma wa bihamdika wa tabarakasmuka wa ta’ala jadduka wa la ilaha ghayruk.',
        translationEn: 'Glory be to You, O Allah, and praise be to You. Blessed is Your name, exalted is Your majesty, and there is none worthy of worship besides You.',
        translationUr: 'اے اللہ! تو پاک ہے اپنی خوبیوں سمیت، تیرا نام بابرکت ہے، تیری شان بہت بلند ہے اور تیرے سوا کوئی معبود نہیں۔',
        reference: { book: 'Sahih Muslim', reference: '892', grade: 'Sahih' },
      },
      {
        id: 'thana-wajjahtu',
        labelEn: 'Thana 3 · Wajjahtu Wajhiya',
        labelUr: 'ثناء ۳ · وَجَّهْتُ وَجْهِيَ',
        arabic: 'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        transliteration: 'Wajjahtu wajhiya lilladhi fataras-samawati wal-arda hanifan wa ma ana minal-mushrikin. Inna salati wa nusuki wa mahyaya wa mamati lillahi Rabbil-‘alamin, la sharika lahu wa bidhalika umirtu wa ana minal-muslimin.',
        translationEn: 'I turn my face sincerely toward the One who created the heavens and the earth, and I am not among the polytheists. Truly my prayer, my sacrifice, my living, and my dying belong to Allah, Lord of the worlds. He has no partner; this I am commanded, and I am among the Muslims.',
        translationUr: 'میں نے یکسو ہو کر اپنا رخ اس ذات کی طرف کر لیا جس نے آسمانوں اور زمین کو پیدا کیا اور میں مشرکوں میں سے نہیں ہوں۔ بے شک میری نماز، میری قربانی، میرا جینا اور میرا مرنا اللہ رب العالمین کے لیے ہے، اس کا کوئی شریک نہیں، مجھے اسی کا حکم دیا گیا ہے اور میں فرمانبرداروں میں سے ہوں۔',
        reference: { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
      },
      {
        id: 'thana-kabira',
        labelEn: 'Thana 4 · Allahu Akbar Kabira',
        labelUr: 'ثناء ۴ · اللَّهُ أَكْبَرُ كَبِيرًا',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
        transliteration: 'Allahu Akbar kabira, wal-hamdulillahi kathira, wa subhanallahi bukratan wa asila.',
        translationEn: 'Allah is the Greatest in greatness, all praise is due to Allah abundantly, and glory be to Allah morning and evening.',
        translationUr: 'اللہ سب سے بڑا ہے بہت بڑی عظمت والا، اور اللہ ہی کے لیے کثرت سے تمام تعریفیں ہیں، اور صبح و شام اللہ کی پاکی بیان ہو۔',
        reference: { book: 'Sahih Muslim', reference: '1358', grade: 'Sahih' },
      },
      {
        id: 'thana-hamdan',
        labelEn: 'Thana 5 · Alhamdulillahi Hamdan Kathira',
        labelUr: 'ثناء ۵ · الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا',
        arabic: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
        transliteration: 'Alhamdulillahi hamdan kathiran tayyiban mubarakan fih.',
        translationEn: 'All praise is due to Allah — abundant, pure, and blessed praise.',
        translationUr: 'تمام تعریفیں اللہ کے لیے ہیں، کثیر، پاکیزہ اور برکت والی تعریف۔',
        reference: { book: 'Sahih Muslim', reference: '1357', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '744', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1354', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '892', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '775', grade: 'Sahih' },
      { book: 'Jami\' at-Tirmidhi', reference: '242', grade: 'Sahih' },
      { book: 'Sunan an-Nasa\'i', reference: '899', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
    ],
  },
  {
    id: 'qiyam-taawwuz-bismillah',
    stepNumber: 8,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Ta’awwuz & Bismillah Before Recitation',
    titleUr: 'تعوذ اور تسمیہ پڑھنا',
    summaryEn: 'Before reciting Surah Al-Fatihah, silently seek Allah’s refuge from Shaytan (Ta’awwuz) and begin with Bismillah.',
    summaryUr: 'سورۃ الفاتحہ کی تلاوت شروع کرنے سے پہلے آہستہ آواز میں تعوذ (أَعُوذُ بِاللَّهِ...) اور بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ پڑھیں۔',
    whatToDoEn: [
      'Recite Ta’awwuz silently before starting Quran recitation in the first Rak’ah.',
      'Then recite "Bismillahir-Rahmanir-Rahim" softly before Al-Fatihah.',
    ],
    whatToDoUr: [
      'پہلی رکعت میں تلاوت سے پہلے آہستہ تعوذ پڑھیں۔',
      'اس کے بعد آہستہ "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" پڑھ کر سورۃ الفاتحہ شروع کریں۔',
    ],
    postureChecklist: [
      { en: 'Eyes kept toward Sajdah place', ur: 'نگاہ سجدے کی جگہ پر' },
      { en: 'Recited softly before Al-Fatihah', ur: 'سورۃ الفاتحہ سے قبل آہستہ تلاوت' },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Steady Qiyam posture during quiet recitation',
    animationLabelUr: 'قیام میں آہستہ تعوذ و تسمیہ کی حالت',
    supplicationCards: [
      {
        id: 'taawwuz-standard',
        labelEn: 'Ta’awwuz · Seeking Refuge in Allah',
        labelUr: 'تعوذ · شیطان سے اللہ کی پناہ',
        arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
        transliteration: 'A’udhu billahi minash-shaytanir-rajim',
        translationEn: 'I seek refuge in Allah from the accursed Shaytan.',
        translationUr: 'میں شیطان مردود سے اللہ کی پناہ مانگتا ہوں۔',
        reference: { book: 'Quran', reference: '16:98', grade: 'Quran' },
      },
      {
        id: 'bismillah-card',
        labelEn: 'Bismillah · Opening Verse of Al-Fatihah',
        labelUr: 'تسمیہ · بسم اللہ الرحمٰن الرحیم',
        arabic: 'بِسۡمِ اللهِ الرَّحۡمٰنِ الرَّحِيۡمِ',
        transliteration: 'Bismillahir-Rahmanir-Rahim',
        translationEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
        translationUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
        reference: { book: 'Sunan Abu Dawood', reference: '788', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Quran', reference: '16:98', grade: 'Quran', noteEn: 'Seek refuge with Allah when reciting the Quran', noteUr: 'تلاوتِ قرآن سے قبل پناہ مانگنے کا حکم' },
      { book: 'Sunan Abu Dawood', reference: '775', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '788', grade: 'Sahih' },
    ],
  },
  {
    id: 'qiyam-fatihah',
    stepNumber: 9,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Reciting Surah Al-Fatihah',
    titleUr: 'سورۃ الفاتحہ کی تلاوت',
    summaryEn: 'Recite Surah Al-Fatihah cleanly and unhurriedly, pausing slightly at each verse. Without Al-Fatihah, prayer is incomplete.',
    summaryUr: 'سورۃ الفاتحہ ٹھہر ٹھہر کر اور صحیح تلفظ کے ساتھ پڑھیں۔ نبی کریم ﷺ کے فرمان کے مطابق سورۃ الفاتحہ کے بغیر نماز نہیں ہوتی۔',
    whatToDoEn: [
      'Recite each verse clearly with calm reflection in every Rak’ah when praying alone or as Imam.',
      'In audible prayers (Fajr, Maghrib & Isha first two Rak’at), listen attentively if following an Imam, or recite softly during silent pauses per authentic scholarly guidance.',
    ],
    whatToDoUr: [
      'تنہا نماز یا امامت کی صورت میں ہر رکعت میں سورۃ الفاتحہ ٹھہر کر پڑھیں۔',
      'جہری نمازوں (فجر، مغرب و عشاء کی پہلی دو رکعتوں) میں امام کے پیچھے غور سے سنیں یا امام کے سکتوں میں آہستہ پڑھ لیں۔',
    ],
    postureChecklist: [
      { en: 'Pause cleanly at each Ayah', ur: 'ہر آیت پر واضح وقف کریں' },
      { en: 'Recited in every Rak’ah when praying alone', ur: 'تنہا نماز میں ہر رکعت میں پڑھیں' },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Standing attentively in Qiyam during Surah Al-Fatihah',
    animationLabelUr: 'قیام میں سورۃ الفاتحہ کی تلاوت',
    supplicationCards: [
      {
        id: 'fatihah-full',
        labelEn: 'Surah Al-Fatihah (1:1–7)',
        labelUr: 'سورۃ الفاتحہ (مکمل ۷ آیات)',
        arabic: 'بِسۡمِ اللهِ الرَّحۡمٰنِ الرَّحِيۡمِ ۝١ اَلۡحَمۡدُ لِلّٰهِ رَبِّ الۡعٰلَمِيۡنَ ۝٢ الرَّحۡمٰنِ الرَّحِيۡمِ ۝٣ مٰلِكِ يَوۡمِ الدِّيۡنِ ۝٤ اِيَّاكَ نَعۡبُدُ وَاِيَّاكَ نَسۡتَعِيۡنُ ۝٥ اِهۡدِنَا الصِّرَاطَ الۡمُسۡتَقِيۡمَ ۝٦ صِرَاطَ الَّذِيۡنَ اَنۡعَمۡتَ عَلَيۡهِمۡ ۬ۙ غَيۡرِ الۡمَغۡضُوۡبِ عَلَيۡهِمۡ وَلَا الضَّآلِّيۡنَ ۝٧',
        transliteration: 'Bismillahir-Rahmanir-Rahim. Al-hamdu lillahi Rabbil-‘alamin. Ar-Rahmanir-Rahim. Maliki yawmid-din. Iyyaka na’budu wa iyyaka nasta’in. Ihdinas-siratal-mustaqim. Siratal-ladhina an’amta ‘alayhim ghayril-maghdubi ‘alayhim wa lad-dallin.',
        translationEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful. All praise is due to Allah, Lord of the worlds. The Entirely Merciful, the Especially Merciful. Sovereign of the Day of Recompense. It is You we worship and You we ask for help. Guide us to the straight path. The path of those upon whom You have bestowed favour, not of those who earned anger, nor of the astray.',
        translationUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔ سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے۔ بڑا مہربان نہایت رحم والا۔ انصاف کے دن کا مالک۔ ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔ ہمیں سیدھا راستہ دکھا۔ ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔',
        reference: { book: 'Sahih al-Bukhari', reference: '756', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '756', grade: 'Sahih', noteEn: 'No prayer for the one who does not recite Al-Fatihah', noteUr: 'سورۃ الفاتحہ کے بغیر نماز نہیں ہوتی' },
      { book: 'Sahih Muslim', reference: '876', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '883', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '905', grade: 'Sahih', noteEn: 'When the Imam recites, listen attentively', noteUr: 'جب امام قرأت کرے تو خاموش رہ کر سنو' },
    ],
  },
  {
    id: 'qiyam-ameen',
    stepNumber: 10,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Saying Ameen After Al-Fatihah',
    titleUr: 'سورۃ الفاتحہ کے بعد آمین کہنا',
    summaryEn: 'At the end of Al-Fatihah ("walad-dallin"), say "Ameen" — meaning "O Allah, accept this prayer."',
    summaryUr: 'سورۃ الفاتحہ کے اختتام ("وَلَا الضَّالِّينَ") پر "آمین" کہیں، یعنی اے اللہ ہماری دعا قبول فرما۔',
    whatToDoEn: [
      'When praying alone or silently (Dhuhr/Asr), say "Ameen" softly.',
      'In aloud congregational prayers (Fajr/Maghrib/Isha), synchronize your "Ameen" with the Imam.',
    ],
    whatToDoUr: [
      'تنہا یا سری نمازوں (ظہر و عصر) میں آہستہ آواز سے "آمین" کہیں۔',
      'جہری باجماعت نماز میں امام کے آمین کہنے کے ساتھ آمین کہیں۔',
    ],
    postureChecklist: [
      { en: 'Pause briefly after Al-Fatihah', ur: 'فاتحہ کے آخر میں مختصر توقف' },
      { en: 'Pronounce "Ameen" sincerely', ur: 'اخلاص سے آمین کہنا' },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Completing Al-Fatihah and saying Ameen',
    animationLabelUr: 'فاتحہ کے اختتام پر آمین کہنا',
    supplicationCards: [
      {
        id: 'ameen-card',
        labelEn: 'Ameen · Acceptance of Prayer',
        labelUr: 'آمین · دعا کی قبولیت کی التجا',
        arabic: 'آمِين',
        transliteration: 'Ameen',
        translationEn: 'O Allah, accept and answer.',
        translationUr: 'اے اللہ! قبول فرما۔',
        reference: { book: 'Sahih al-Bukhari', reference: '780', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '780', grade: 'Sahih' },
    ],
  },
  {
    id: 'qiyam-surah-recitation',
    stepNumber: 11,
    sectionKey: 'qiyam',
    sectionEn: 'Qiyam',
    sectionUr: 'قیام',
    titleEn: 'Reciting Another Surah or Verses of the Quran',
    titleUr: 'کوئی اور سورت یا قرآنی آیات پڑھنا',
    summaryEn: 'In the 1st and 2nd Rak’at, recite another short Surah or a few Quran verses after Al-Fatihah (for example, Surah Al-Ikhlas).',
    summaryUr: 'پہلی اور دوسری رکعت میں سورۃ الفاتحہ کے بعد قرآن کی کوئی سورت یا چند آیات تلاوت کریں (مثلاً سورۃ الاخلاص)۔',
    whatToDoEn: [
      'Begin with "Bismillahir-Rahmanir-Rahim" softly before the next Surah.',
      'Recite whatever you know easily with calm reflection (Surah Al-Ikhlas, Al-Kawthar, Al-Asr, or several verses).',
      'In 3rd and 4th Rak’at of Fard prayers, normally recite only Surah Al-Fatihah.',
    ],
    whatToDoUr: [
      'اگلی سورت سے پہلے آہستہ بسم اللہ پڑھیں اور جو قرآن آپ کو آسانی سے یاد ہو تلاوت کریں (مثلاً سورۃ الاخلاص یا سورۃ العصر)۔',
      'فرض نماز کی تیسری اور چوتھی رکعت میں عموماً صرف سورۃ الفاتحہ پڑھی جاتی ہے۔',
    ],
    postureChecklist: [
      { en: 'Calm Qiyam maintained', ur: 'قیام کی حالت پُرسکون رہے' },
      { en: 'Pause momentarily after reciting before Takbeer', ur: 'تلاوت مکمل کر کے لمحہ بھر توقف' },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Calm Qiyam while reciting an additional Surah',
    animationLabelUr: 'قیام میں اضافی سورت کی تلاوت',
    supplicationCards: [
      {
        id: 'surah-ikhlas',
        labelEn: 'Example · Surah Al-Ikhlas (112:1–4)',
        labelUr: 'مثال · سورۃ الاخلاص (۱۱۲:۱-۴)',
        arabic: 'بِسۡمِ اللهِ الرَّحۡمٰنِ الرَّحِيۡمِ ۝ قُلۡ هُوَ اللّٰهُ اَحَدٌ ۝١ اَللّٰهُ الصَّمَدُ ۝٢ لَمۡ يَلِدۡ۬ ۙ وَلَمۡ يُوۡلَدۡ ۙ ۝٣ وَلَمۡ يَكُنۡ لَّهٗ كُفُوًا اَحَدٌ ۝٤',
        transliteration: 'Bismillahir-Rahmanir-Rahim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.',
        translationEn: 'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."',
        translationUr: 'کہہ دیجیے وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس نے کسی کو جنا اور نہ وہ کسی سے جنا گیا۔ اور اس کا کوئی ہمسر نہیں۔',
        reference: { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih', noteEn: 'Recite Al-Fatihah and what is easy for you from the Quran', noteUr: 'سورۃ الفاتحہ اور جو قرآن میسر ہو پڑھو' },
      { book: 'Sahih Muslim', reference: '883', grade: 'Sahih' },
    ],
  },

  // =========================================================================
  // SECTION C: RUKU & RISING TO QAWMAH
  // =========================================================================
  {
    id: 'ruku-transition-raf',
    stepNumber: 12,
    sectionKey: 'ruku',
    sectionEn: 'Ruku',
    sectionUr: 'رکوع',
    titleEn: 'Raf-ul-Yadain & Entering Ruku',
    titleUr: 'رکوع کے لیے رفع الیدین اور تکبیر',
    summaryEn: 'Before bowing into Ruku, raise both hands to shoulder or ear level saying "Allahu Akbar", then bow forward smoothly.',
    summaryUr: 'رکوع میں جھکنے سے پہلے دونوں ہاتھ کندھوں یا کانوں تک اٹھا کر "اللہ اکبر" کہیں اور پھر پُرسکون انداز میں جھک جائیں۔',
    whatToDoEn: [
      'As you prepare to bow from Qiyam, raise both open hands to shoulder/ear level while saying "Allahu Akbar".',
      'Lower the hands directly down toward your knees as your torso bends forward smoothly into Ruku.',
    ],
    whatToDoUr: [
      'قیام سے رکوع میں جاتے ہوئے "اللہ اکبر" کہہ کر دونوں ہاتھ کندھوں یا کانوں تک اٹھائیں۔',
      'ہاتھ نیچے لاتے ہوئے کمر کو جھکائیں اور گھٹنوں پر لے آئیں۔',
    ],
    postureChecklist: [
      { en: 'Hands raised calmly to shoulders/ears', ur: 'ہاتھ کندھوں یا کانوں تک اٹھائیں' },
      { en: 'Say Allahu Akbar smoothly into bow', ur: 'جھکتے ہوئے "اللہ اکبر" کہنا' },
    ],
    animationId: 'ruku_transition_raf',
    animationLabelEn: 'Raf-ul-Yadain followed by smooth transition into Ruku',
    animationLabelUr: 'رفع الیدین کے ساتھ رکوع میں جانا',
    references: [
      { book: 'Sahih al-Bukhari', reference: '735', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '736', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '739', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '864', grade: 'Sahih' },
    ],
    scholarlyNoteEn: 'Honest Scholarly Note: Sahih al-Bukhari (735, 736, 739) and Sahih Muslim (864) explicitly record the Prophet (ﷺ) raising his hands before Ruku and upon rising from Ruku. Hanafi jurists generally do not practice Raf-ul-Yadain after Takbeer-e-Tahreema based on Ibn Mas’ud narrations.',
    scholarlyNoteUr: 'علمی وضاحت: صحیح بخاری (۷۳۵، ۷۳۶، ۷۳۹) اور صحیح مسلم (۸۶۴) میں رکوع میں جاتے اور رکوع سے اٹھتے وقت رفع الیدین کی صراحت موجود ہے۔ جبکہ فقہِ حنفی میں عبداللہ بن مسعودؓ کی روایات کی بنا پر تکبیرِ تحریمہ کے بعد رفع الیدین نہیں کیا جاتا۔',
  },
  {
    id: 'ruku-posture-tasbihat',
    stepNumber: 13,
    sectionKey: 'ruku',
    sectionEn: 'Ruku',
    sectionUr: 'رکوع',
    titleEn: 'Proper Ruku Posture & Tasbihat',
    titleUr: 'رکوع کی درست حالت اور تسبیحات',
    summaryEn: 'Hold your back completely level, keep your head aligned with your spine, grip your knees with spread fingers, and pause calmly while praising Allah.',
    summaryUr: 'کمر بالکل سیدھی اور ہموار رکھیں، سر کمر کی سیدھ میں ہو، کھلی انگلیوں سے گھٹنوں کو مضبوطی سے تھامیں اور اطمینان سے تسبیح پڑھیں۔',
    whatToDoEn: [
      'Bend at the waist until your back is flat and parallel with the ground.',
      'Grip both knees firmly with slightly spread fingers, keeping elbows gently away from your sides.',
      'Keep your neck aligned with your spine — do not tilt your head up or let it droop down — and stay calm until every bone settles.',
      'Recite Subhana Rabbiyal-‘Azim (commonly repeated 3 or more times) or swipe below for other verified Prophetic Ruku Tasbihat.',
    ],
    whatToDoUr: [
      'کمر کو اس قدر جھکائیں کہ پیٹھ بالکل ہموار ہو جائے۔',
      'انگلیوں کو ذرا کھول کر دونوں گھٹنوں کو مضبوطی سے پکڑیں اور بازو پہلوؤں سے قدرے الگ رکھیں۔',
      'سر کو نہ اوپر اٹھائیں اور نہ نیچے لٹکائیں بلکہ کمر کی سیدھ میں رکھیں، اور مکمل اطمینان تک ٹھہریں۔',
      'نیچے دی گئی مسنون تسبیحات میں سے "سُبْحَانَ رَبِّيَ الْعَظِيمِ" (عموماً تین یا زائد مرتبہ) یا کوئی اور ثابت شدہ ذکر پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'Back flat & parallel to floor', ur: 'کمر بالکل سیدھی اور ہموار' },
      { en: 'Head level with spine', ur: 'سر کمر کے برابر سیدھ میں' },
      { en: 'Hands gripping knees, elbows away from ribs', ur: 'ہاتھ گھٹنوں پر اور بازو پہلوؤں سے جدا' },
    ],
    animationId: 'ruku_hold',
    animationLabelEn: '90-degree flat-back Ruku posture with hands on knees',
    animationLabelUr: 'سیدھی کمر کے ساتھ رکوع کی مکمل حالت',
    supplicationCards: [
      {
        id: 'ruku-azim',
        labelEn: 'Tasbih 1 · Subhana Rabbiyal-‘Azim',
        labelUr: 'تسبیح ۱ · سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        transliteration: 'Subhana Rabbiyal-‘Azim',
        translationEn: 'Glory be to my Lord, the Most Great.',
        translationUr: 'پاک ہے میرا رب عظمت والا۔',
        reference: { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih', noteEn: 'Repeating 3x is established in practice; note Abu Dawood 870 specifying "3 times" is Daif while 871/874 & Ibn Majah 888 are Sahih', noteUr: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ پڑھنا صحیح سند سے ثابت ہے؛ ۳ بار کا ذکر ابوداؤد ۸۷۰ میں ضعیف جبکہ ذکرِ تسبیح ۸۷۱، ۸۷۴ اور ابن ماجہ ۸۸۸ میں صحیح ہے' },
      },
      {
        id: 'ruku-bukhari-794',
        labelEn: 'Tasbih 2 · Subhanakallahumma Rabbana',
        labelUr: 'تسبیح ۲ · سُبْحَانَكَ اللَّهُمَّ رَبَّنَا',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي',
        transliteration: 'Subhanakallahumma Rabbana wa bihamdika, Allahummaghfir li',
        translationEn: 'Glory be to You, O Allah, our Lord, and praise be to You. O Allah, forgive me.',
        translationUr: 'اے اللہ ہمارے رب! تو اپنی تمام خوبیوں سمیت پاک ہے، اے اللہ مجھے بخش دے۔',
        reference: { book: 'Sahih al-Bukhari', reference: '794', grade: 'Sahih' },
      },
      {
        id: 'ruku-subbuh',
        labelEn: 'Tasbih 3 · Subbuhun Quddus',
        labelUr: 'تسبیح ۳ · سُبُّوحٌ قُدُّوسٌ',
        arabic: 'سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ',
        transliteration: 'Subbuhun Quddusun Rabbul-mala’ikati war-ruh',
        translationEn: 'All-Glorious, All-Holy, Lord of the angels and the Spirit (Jibril).',
        translationUr: 'نہایت پاک اور مقدس، فرشتوں اور روح (جبریلؑ) کا رب۔',
        reference: { book: 'Sahih Muslim', reference: '1091', grade: 'Sahih' },
      },
      {
        id: 'ruku-jabarut',
        labelEn: 'Tasbih 4 · Subhana Dhil-Jabarut',
        labelUr: 'تسبیح ۴ · سُبْحَانَ ذِي الْجَبَرُوتِ',
        arabic: 'سُبْحَانَ ذِي الْجَبَرُوتِ وَالْمَلَكُوتِ وَالْكِبْرِيَاءِ وَالْعَظَمَةِ',
        transliteration: 'Subhana dhil-jabaruti wal-malakuti wal-kibriya’i wal-‘azamah',
        translationEn: 'Glory be to the Possessor of absolute power, sovereignty, majesty, and greatness.',
        translationUr: 'پاک ہے وہ ذات جو تمام غلبے، بادشاہت، بڑائی اور عظمت کی مالک ہے۔',
        reference: { book: 'Sunan Abu Dawood', reference: '873', grade: 'Sahih' },
      },
      {
        id: 'ruku-muslim-1812',
        labelEn: 'Tasbih 5 · Allahumma Laka Raka’tu',
        labelUr: 'تسبیح ۵ · اللَّهُمَّ لَكَ رَكَعْتُ',
        arabic: 'اللَّهُمَّ لَكَ رَكَعْتُ، وَبِكَ آمَنْتُ، وَلَكَ أَسْلَمْتُ، خَشَعَ لَكَ سَمْعِي وَبَصَرِي وَمُخِّي وَعَظْمِي وَعَصَبِي',
        transliteration: 'Allahumma laka raka’tu, wa bika amantu, wa laka aslamtu, khasha’a laka sam’i wa basari wa mukhkhi wa ‘azmi wa ‘asabi',
        translationEn: 'O Allah, to You I have bowed, in You I believe, and to You I submit. My hearing, my sight, my marrow, my bones, and my nerves submit humbly to You.',
        translationUr: 'اے اللہ! میں تیرے لیے جھکا، تجھ پر ایمان لایا اور تیرا فرمانبردار ہوا، میرے کان، میری آنکھیں، میرا دماغ، میری ہڈیاں اور میرے پٹھے تیرے آگے جھک گئے۔',
        reference: { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '789', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '828', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1110', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '794', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1091', grade: 'Sahih' },
      { book: 'Sunan an-Nasa\'i', reference: '1049', grade: 'Sahih' },
    ],
  },
  {
    id: 'qawmah-rising',
    stepNumber: 14,
    sectionKey: 'qawmah',
    sectionEn: 'Qawmah',
    sectionUr: 'قومہ',
    titleEn: 'Rising to Qawmah & Praises of Allah',
    titleUr: 'قومہ (رکوع سے سیدھا کھڑا ہونا)',
    summaryEn: 'Rise completely upright from Ruku saying "Sami’allahu liman hamidah" while performing Raf-ul-Yadain, settle calmly, and praise Allah.',
    summaryUr: 'رکوع سے بالکل سیدھے کھڑے ہوں، اٹھتے ہوئے رفع الیدین کے ساتھ "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ" کہیں، پُرسکون ٹھہریں اور رب کی حمد بیان کریں۔',
    whatToDoEn: [
      'Rise smoothly until your spine is completely straight again; do not rush into Sajdah before settling upright.',
      'As you rise, perform Raf-ul-Yadain (raising hands to shoulder/ear level) and say "Sami’allahu liman hamidah" (if praying alone or as Imam; followers say the praise only).',
      'Lower your arms gently to your sides (or rest calmly) and recite "Rabbana wa lakal-hamd" or any of the verified praises below.',
    ],
    whatToDoUr: [
      'رکوع سے پوری طرح سیدھے کھڑے ہو جائیں؛ بغیر ٹھہرے جلدی میں سجدے کی طرف نہ جائیں۔',
      'اٹھتے ہوئے رفع الیدین کریں اور "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ" کہیں (مقتدی صرف ربنا لک الحمد کہے)۔',
      'ہاتھ پہلوؤں میں چھوڑ کر اطمینان سے کھڑے ہوں اور نیچے دی گئی حمدِ الٰہی میں سے پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'Spine completely upright before Sajdah', ur: 'سجدے سے قبل کمر بالکل سیدھی' },
      { en: 'Raf-ul-Yadain when rising from Ruku', ur: 'رکوع سے اٹھتے ہوئے رفع الیدین' },
      { en: 'Calm pause during praise of Allah', ur: 'حمد پڑھتے ہوئے مکمل اطمینان' },
    ],
    animationId: 'qawmah_rise_raf',
    animationLabelEn: 'Rising from Ruku with Raf-ul-Yadain to upright Qawmah',
    animationLabelUr: 'رفع الیدین کرتے ہوئے قومہ میں سیدھا کھڑا ہونا',
    supplicationCards: [
      {
        id: 'qawmah-sami-rabbana',
        labelEn: 'Praise 1 · Sami’allahu & Rabbana wa Lakal-Hamd',
        labelUr: 'حمد ۱ · سَمِعَ اللَّهُ وَرَبَّنَا وَلَكَ الْحَمْدُ',
        arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ — رَبَّنَا وَلَكَ الْحَمْدُ',
        transliteration: 'Sami’allahu liman hamidah — Rabbana wa lakal-hamd',
        translationEn: 'Allah hears whoever praises Him — Our Lord, and to You belongs all praise.',
        translationUr: 'اللہ نے اس کی بات سن لی جس نے اس کی تعریف کی — اے ہمارے رب! تمام تعریفیں تیرے ہی لیے ہیں۔',
        reference: { book: 'Sahih al-Bukhari', reference: '796', grade: 'Sahih' },
      },
      {
        id: 'qawmah-hamdan-kathira',
        labelEn: 'Praise 2 · Hamdan Kathiran Tayyiban',
        labelUr: 'حمد ۲ · حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
        arabic: 'رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
        transliteration: 'Rabbana wa lakal-hamd hamdan kathiran tayyiban mubarakan fih',
        translationEn: 'Our Lord, to You belongs all praise — abundant, pure, and blessed praise.',
        translationUr: 'اے ہمارے رب! تیرے ہی لیے بہت زیادہ، پاکیزہ اور برکت والی تعریف ہے۔',
        reference: { book: 'Sahih al-Bukhari', reference: '799', grade: 'Sahih' },
      },
      {
        id: 'qawmah-milas-samawat',
        labelEn: 'Praise 3 · Mil’as-Samawati wal-Ard',
        labelUr: 'حمد ۳ · مِلْءَ السَّمَاوَاتِ وَالْأَرْضِ',
        arabic: 'رَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَالْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ، أَهْلَ الثَّنَاءِ وَالْمَجْدِ، أَحَقُّ مَا قَالَ الْعَبْدُ وَكُلُّنَا لَكَ عَبْدٌ',
        transliteration: 'Rabbana lakal-hamd mil’as-samawati wal-ardi wa mil’a ma shi’ta min shay’in ba’d. Ahlath-thana’i wal-majd, ahaqqu ma qalal-‘abdu wa kulluna laka ‘abd.',
        translationEn: 'Our Lord, to You belongs praise filling the heavens and the earth and filling whatever else You will. O Worthy of praise and glory — the truest thing a servant can say, and all of us are Your servants.',
        translationUr: 'اے ہمارے رب! تیرے لیے اتنی تعریف ہے جو آسمانوں اور زمین کو بھر دے اور ان کے بعد جو کچھ تو چاہے اسے بھر دے۔ اے ثناء اور بزرگی کے مالک! بندے کی سب سے سچی بات یہی ہے اور ہم سب تیرے ہی بندے ہیں۔',
        reference: { book: 'Sahih Muslim', reference: '1071', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '735', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '789', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '796', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '799', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '804', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1071', grade: 'Sahih' },
    ],
  },

  // =========================================================================
  // SECTION D: FIRST SAJDAH & JALSAH
  // =========================================================================
  {
    id: 'sajdah-1-descent',
    stepNumber: 15,
    sectionKey: 'sajdah',
    sectionEn: 'First Sajdah',
    sectionUr: 'پہلا سجدہ',
    titleEn: 'Going Down into Sajdah (Hands vs. Knees)',
    titleUr: 'سجدے میں جانے کا طریقہ (ہاتھ بمقابلہ گھٹنے)',
    summaryEn: 'Say "Allahu Akbar" without raising hands and lower smoothly to the mat — placing hands before knees per authentic Sahih narrations (while understanding both scholarly views).',
    summaryUr: 'رفع الیدین کیے بغیر "اللہ اکبر" کہہ کر پُرسکون انداز میں نیچے آئیں۔ صحیح احادیث کے مطابق پہلے ہاتھ اور پھر گھٹنے زمین پر رکھیں (جبکہ دوسرے فقہی قول کا بھی احترام ملحوظ رہے)۔',
    whatToDoEn: [
      'Say "Allahu Akbar" as you bend to prostrate — do NOT perform Raf-ul-Yadain when going into Sajdah (established in Sahih al-Bukhari 735, 738).',
      'Following the Sahih command of Abu Dawood 840 & Nasa’i 1091 (as demonstrated by Engineer Muhammad Ali Mirza), place your palms calmly on the mat before your knees touch down, avoiding dropping down heavily like a camel.',
      'Beginners or elderly worshippers who find knees-first gentler physically may follow the knees-first school comfortably without confusion.',
    ],
    whatToDoUr: [
      'سجدے میں جاتے ہوئے "اللہ اکبر" کہیں؛ سجدے میں رفع الیدین نہ کریں (صحیح بخاری ۷۳۵، ۷۳۸)۔',
      'ابوداؤد ۸۴۰ اور نسائی ۱۰۹۱ کی صحیح احادیث (اور انجینئر محمد علی مرزا کے عملی طریقے) کے مطابق پہلے ہتھیلیاں زمین پر رکھیں اور پھر گھٹنے ٹیکیں، اور اونٹ کی طرح دھم سے نہ گریں۔',
      'بزرگ یا گھٹنوں کی تکلیف والے افراد اگر سہولت کے لیے پہلے گھٹنے رکھ لیں تو اس کی بھی فقہی گنجائش موجود ہے۔',
    ],
    postureChecklist: [
      { en: 'Say Allahu Akbar without Raf-ul-Yadain', ur: 'بغیر رفع الیدین کے اللہ اکبر کہنا' },
      { en: 'Descend smoothly under control', ur: 'مکمل توازن اور سکون سے نیچے آنا' },
      { en: 'Palms placed gently before knees (or per physical ease)', ur: 'پہلے ہتھیلیاں یا سہولت کے مطابق نرمی سے اترنا' },
    ],
    animationId: 'sajdah_descent',
    animationLabelEn: 'Controlled descent into Sajdah placing hands before knees',
    animationLabelUr: 'پہلے ہاتھ اور پھر گھٹنے رکھتے ہوئے سجدے میں جانا',
    references: [
      { book: 'Sahih al-Bukhari', reference: '735', grade: 'Sahih', noteEn: 'Ibn Umar did not raise hands in Sajdah', noteUr: 'سجدوں میں رفع الیدین نہیں کرتے تھے' },
      { book: 'Sahih al-Bukhari', reference: '738', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '840', grade: 'Sahih', noteEn: 'Put hands before knees', noteUr: 'اپنے ہاتھ گھٹنوں سے پہلے رکھے' },
      { book: 'Sunan an-Nasa\'i', reference: '1091', grade: 'Sahih' },
      { book: 'Jami\' at-Tirmidhi', reference: '268', grade: 'Daif', noteEn: 'Wa’il ibn Hujr report "knees before hands" — graded Daif in Hadith DB', noteUr: '"پہلے گھٹنے" والی روایت سنداً ضعیف قرار دی گئی ہے' },
      { book: 'Sunan an-Nasa\'i', reference: '1089', grade: 'Daif' },
    ],
    scholarlyNoteEn: 'Honest Scholarly Note: Both Abu Dawood (840) and Nasa’i (1091) explicitly command placing hands before knees and are graded Sahih. The opposing report of Wa’il ibn Hujr (knees before hands: Tirmidhi 268, Nasa’i 1089) is graded Daif in our Hadith database, though many jurists (e.g. Hanafi/Shafi’i manuals) still follow knees-first. Both are well-known in the Ummah.',
    scholarlyNoteUr: 'علمی وضاحت: ابوداؤد (۸۴۰) اور نسائی (۱۰۹۱) میں "پہلے ہاتھ رکھنے" کا واضح حکم صحیح سند کے ساتھ موجود ہے۔ وائل بن حجرؓ کی "پہلے گھٹنے" والی روایت (ترمذی ۲۶۸، نسائی ۱۰۸۹) ضعیف ہے، تاہم متعدد فقہاء کے ہاں پہلے گھٹنے رکھنے کا طریقہ رائج ہے۔',
  },
  {
    id: 'sajdah-1-posture-tasbihat',
    stepNumber: 16,
    sectionKey: 'sajdah',
    sectionEn: 'First Sajdah',
    sectionUr: 'پہلا سجدہ',
    titleEn: 'Complete Sajdah on 7 Bones & Supplications',
    titleUr: 'سات ہڈیوں پر سجدہ اور مسنون تسبیحات',
    summaryEn: 'Rest firmly on all 7 bones with nose and forehead pressed down, palms near ears/shoulders, elbows lifted off the floor, toes flexed upright toward Qiblah.',
    summaryUr: 'ناک اور پیشانی سمیت سات ہڈیوں پر پُرسکون سجدہ کریں، ہتھیلیاں کانوں یا کندھوں کے قریب ہوں، کہنیاں زمین سے اٹھی رہیں اور پاؤں کی انگلیاں قبلہ رخ کھڑی ہوں۔',
    whatToDoEn: [
      'Prostrate on the 7 bones: (1) Forehead together with nose, (2–3) both palms, (4–5) both knees, (6–7) toes of both feet pressed against the mat facing Qiblah.',
      'Lift your elbows clearly off the ground (never lay forearms flat like a dog) and keep your upper arms slightly away from your ribs.',
      'Place palms flat near your shoulders or ears with fingers together facing Qiblah.',
      'Recite Subhana Rabbiyal-A’la and make sincere Dua — a servant is closest to Allah during Sajdah.',
    ],
    whatToDoUr: [
      'سات ہڈیوں پر سجدہ کریں: (۱) پیشانی مع ناک، (۲-۳) دونوں ہتھیلیاں، (۴-۵) دونوں گھٹنے، اور (۶-۷) دونوں پاؤں کی انگلیوں کے پیٹ قبلہ رخ مڑے ہوئے۔',
      'دونوں کہنیاں زمین سے اوپر اٹھائے رکھیں (کلائیوں کو زمین پر نہ بچھائیں) اور بازو پہلوؤں سے الگ رکھیں۔',
      'ہتھیلیاں کندھوں یا کانوں کے برابر زمین پر رکھیں اور انگلیاں قبلہ رخ ملی ہوئی ہوں۔',
      'سُبْحَانَ رَبِّيَ الْأَعْلَى اور دیگر مسنون دعائیں پڑھیں، کیونکہ بندہ سجدے میں اپنے رب کے سب سے زیادہ قریب ہوتا ہے۔',
    ],
    postureChecklist: [
      { en: 'Both forehead AND nose resting firmly on mat', ur: 'پیشانی اور ناک دونوں زمین پر جمے ہوں' },
      { en: 'All 7 bones grounded; toes bent upright toward Qiblah', ur: 'ساتوں ہڈیاں زمین پر؛ پاؤں کے پنجے قبلہ رخ کھڑے' },
      { en: 'Elbows lifted off the mat, away from sides', ur: 'کہنیاں زمین سے اٹھی اور پہلوؤں سے جدا' },
    ],
    animationId: 'sajdah_hold',
    animationLabelEn: 'Full 7-bone Sajdah with lifted elbows and upright toes',
    animationLabelUr: 'سات ہڈیوں پر مکمل سجدہ، اٹھی ہوئی کہنیاں اور کھڑے پنجے',
    supplicationCards: [
      {
        id: 'sajdah-ala',
        labelEn: 'Tasbih 1 · Subhana Rabbiyal-A’la',
        labelUr: 'تسبیح ۱ · سُبْحَانَ رَبِّيَ الْأَعْلَى',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
        transliteration: 'Subhana Rabbiyal-A’la',
        translationEn: 'Glory be to my Lord, the Most High.',
        translationUr: 'پاک ہے میرا رب جو سب سے بلند و بالا ہے۔',
        reference: { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih' },
      },
      {
        id: 'sajdah-bukhari-794',
        labelEn: 'Tasbih 2 · Subhanakallahumma Rabbana',
        labelUr: 'تسبیح ۲ · سُبْحَانَكَ اللَّهُمَّ رَبَّنَا',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي',
        transliteration: 'Subhanakallahumma Rabbana wa bihamdika, Allahummaghfir li',
        translationEn: 'Glory be to You, O Allah, our Lord, and praise be to You. O Allah, forgive me.',
        translationUr: 'اے اللہ ہمارے رب! تو اپنی تعریف سمیت پاک ہے، اے اللہ مجھے بخش دے۔',
        reference: { book: 'Sahih al-Bukhari', reference: '794', grade: 'Sahih' },
      },
      {
        id: 'sajdah-subbuh',
        labelEn: 'Tasbih 3 · Subbuhun Quddus',
        labelUr: 'تسبیح ۳ · سُبُّوحٌ قُدُّوسٌ',
        arabic: 'سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ',
        transliteration: 'Subbuhun Quddusun Rabbul-mala’ikati war-ruh',
        translationEn: 'All-Glorious, All-Holy, Lord of the angels and the Spirit.',
        translationUr: 'نہایت پاک و مقدس، فرشتوں اور جبریلؑ کا رب۔',
        reference: { book: 'Sahih Muslim', reference: '1091', grade: 'Sahih' },
      },
      {
        id: 'sajdah-dhanbi-kullahu',
        labelEn: 'Dua 4 · Complete Forgiveness of Sins',
        labelUr: 'دعا ۴ · تمام گناہوں کی بخشش',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ',
        transliteration: 'Allahummaghfir li dhanbi kullahu, diqqahu wa jillahu, wa awwalahu wa akhirahu, wa ‘alaniyatahu wa sirrahu',
        translationEn: 'O Allah, forgive all of my sins — the small and the great, the first and the last, the open and the secret.',
        translationUr: 'اے اللہ! میرے تمام گناہ بخش دے، چھوٹے اور بڑے، پہلے اور پچھلے، کھلے اور چھپے ہوئے۔',
        reference: { book: 'Sahih Muslim', reference: '1084', grade: 'Sahih' },
      },
      {
        id: 'sajdah-ridaka',
        labelEn: 'Dua 5 · A’udhu bi-Ridaka min Sakhatika',
        labelUr: 'دعا ۵ · أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ، لَا أُحْصِي ثَنَاءً عَلَيْكَ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ',
        transliteration: 'Allahumma inni a’udhu bi-ridaka min sakhatika, wa bi-mu’afatika min ‘uqubatika, wa a’udhu bika minka, la uhsi thana’an ‘alayka, Anta kama athnayta ‘ala nafsik',
        translationEn: 'O Allah, I seek refuge in Your pleasure from Your anger, in Your pardon from Your punishment, and I seek refuge in You from You. I cannot enumerate Your praise; You are as You have praised Yourself.',
        translationUr: 'اے اللہ! میں تیری ناراضی سے تیری رضا کی پناہ مانگتا ہوں، تیری سزا سے تیری معافی کی پناہ مانگتا ہوں، اور تجھ سے تیری ہی پناہ مانگتا ہوں۔ میں تیری تعریف شمار نہیں کر سکتا، تو ویسا ہی ہے جیسی تو نے خود اپنی تعریف کی۔',
        reference: { book: 'Sahih Muslim', reference: '1090', grade: 'Sahih' },
      },
      {
        id: 'sajdah-sajadtu',
        labelEn: 'Dua 6 · Allahumma Laka Sajadtu',
        labelUr: 'دعا ۶ · اللَّهُمَّ لَكَ سَجَدْتُ',
        arabic: 'اللَّهُمَّ لَكَ سَجَدْتُ، وَبِكَ آمَنْتُ، وَلَكَ أَسْلَمْتُ، سَجَدَ وَجْهِي لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ، تَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ',
        transliteration: 'Allahumma laka sajadtu, wa bika amantu, wa laka aslamtu, sajada wajhiya lilladhi khalaqahu wa sawwarahu wa shaqqa sam’ahu wa basarahu, tabarakallahu ahsanul-khaliqin',
        translationEn: 'O Allah, to You I have prostrated, in You I believe, and to You I submit. My face has prostrated to the One who created it, shaped it, and opened its hearing and sight. Blessed is Allah, the Best of creators.',
        translationUr: 'اے اللہ! میں نے تیرے لیے سجدہ کیا، تجھ پر ایمان لایا اور تیرا فرمانبردار ہوا۔ میرے چہرے نے اس ذات کو سجدہ کیا جس نے اسے پیدا کیا، صورت دی اور اس کے کان اور آنکھیں بنائیں۔ بابرکت ہے اللہ جو بہترین پیدا کرنے والا ہے۔',
        reference: { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '812', grade: 'Sahih', noteEn: 'Commanded to prostrate on seven bones', noteUr: 'سات ہڈیوں پر سجدہ کرنے کا حکم' },
      { book: 'Sahih Muslim', reference: '1096', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '822', grade: 'Sahih', noteEn: 'Keep forearms lifted off the ground', noteUr: 'کہنیاں زمین پر نہ بچھانے کا حکم' },
      { book: 'Sahih Muslim', reference: '1083', grade: 'Sahih', noteEn: 'Closest to Allah in prostration', noteUr: 'سجدے میں بندہ رب کے سب سے قریب ہوتا ہے' },
      { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1084', grade: 'Sahih' },
    ],
    cautionEn: 'Common Mistake: Never lift your feet off the ground or cross them during Sajdah, and do not rest your forearms flat on the mat.',
    cautionUr: 'اہم احتیاط: سجدے میں پاؤں زمین سے اوپر نہ اٹھائیں، نہ آپس میں چڑھائیں، اور نہ ہی کلائیاں زمین پر بچھائیں۔',
  },
  {
    id: 'jalsah-between-sajdahs',
    stepNumber: 17,
    sectionKey: 'jalsah',
    sectionEn: 'Jalsah',
    sectionUr: 'جلسہ',
    titleEn: 'Sitting Between the Two Sajdahs (Iftirash)',
    titleUr: 'دونوں سجدوں کے درمیان بیٹھنا (افتراش)',
    summaryEn: 'Say "Allahu Akbar", sit upright in Iftirash (resting on your flat left foot with right foot upright), place hands on thighs, and ask Allah for forgiveness.',
    summaryUr: '"اللہ اکبر" کہتے ہوئے اٹھ کر افتراش کی حالت میں سیدھے بیٹھیں (بایاں پاؤں بچھا کر اس پر بیٹھیں اور دایاں پاؤں کھڑا رکھیں)، ہاتھ رانوں پر رکھیں اور مغفرت کی دعا کریں۔',
    whatToDoEn: [
      'Spread your left foot flat under your body and sit comfortably upon it (Iftirash).',
      'Keep your right foot upright resting on the pads of its toes facing toward the Qiblah.',
      'Place both palms flat near the ends of your thighs / knees with fingers relaxed toward the Qiblah.',
      'Sit calmly with a straight back until settled, and recite one of the authentic forgiveness Duas below.',
    ],
    whatToDoUr: [
      'بایاں پاؤں زمین پر بچھا کر اس پر آرام سے بیٹھ جائیں (افتراش)۔',
      'دایاں پاؤں کھڑا رکھیں اور اس کی انگلیاں قبلہ کی جانب موڑی ہوئی ہوں۔',
      'دونوں ہتھیلیاں رانوں اور گھٹنوں پر نرمی سے رکھیں۔',
      'کمر سیدھی کر کے اطمینان سے ٹھہریں اور نیچے دی گئی مسنون دعا پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'Sitting on flat left foot (Iftirash)', ur: 'بائیں بچھے ہوئے پاؤں پر بیٹھنا' },
      { en: 'Right foot upright, toes toward Qiblah', ur: 'دایاں پاؤں کھڑا، انگلیاں قبلہ رخ' },
      { en: 'Palms resting near knees, spine upright', ur: 'ہتھیلیاں گھٹنوں کے قریب، کمر سیدھی' },
    ],
    animationId: 'jalsah_sit',
    animationLabelEn: 'Iftirash sitting posture between two Sajdahs',
    animationLabelUr: 'دو سجدوں کے درمیان افتراش کی حالت میں بیٹھنا',
    supplicationCards: [
      {
        id: 'jalsah-rabbighfir',
        labelEn: 'Dua 1 · Rabbighfir Li',
        labelUr: 'دعا ۱ · رَبِّ اغْفِرْ لِي',
        arabic: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
        transliteration: 'Rabbighfir li, Rabbighfir li',
        translationEn: 'My Lord, forgive me; my Lord, forgive me.',
        translationUr: 'اے میرے رب! مجھے بخش دے، اے میرے رب! مجھے بخش دے۔',
        reference: { book: 'Sunan Ibn Majah', reference: '897', grade: 'Sahih' },
      },
      {
        id: 'jalsah-ibn-abbas',
        labelEn: 'Dua 2 · Comprehensive Forgiveness & Guidance',
        labelUr: 'دعا ۲ · مغفرت، رحمت اور ہدایت کی دعا',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَعَافِنِي وَاهْدِنِي وَارْزُقْنِي',
        transliteration: 'Allahummaghfir li, warhamni, wa ‘afini, wahdini, warzuqni',
        translationEn: 'O Allah, forgive me, have mercy upon me, grant me well-being, guide me, and provide for me.',
        translationUr: 'اے اللہ! مجھے بخش دے، مجھ پر رحم فرما، مجھے عافیت عطا فرما، مجھے ہدایت دے اور مجھے رزق عطا فرما۔',
        reference: { book: 'Sunan Abu Dawood', reference: '850', grade: 'Hasan' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '828', grade: 'Sahih', noteEn: 'Sitting on left foot with right foot upright', noteUr: 'افتراش کی کیفیت' },
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '874', grade: 'Sahih' },
      { book: 'Sunan Ibn Majah', reference: '897', grade: 'Sahih' },
      { book: 'Sunan Ibn Majah', reference: '3845', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '850', grade: 'Hasan' },
    ],
  },

  // =========================================================================
  // SECTION E: SECOND SAJDAH & STANDING FOR 2ND RAK'AH
  // =========================================================================
  {
    id: 'sajdah-2',
    stepNumber: 18,
    sectionKey: 'sajdah2',
    sectionEn: 'Second Sajdah',
    sectionUr: 'دوسرا سجدہ',
    titleEn: 'Performing the Second Sajdah',
    titleUr: 'دوسرا سجدہ ادا کرنا',
    summaryEn: 'Say "Allahu Akbar" without raising hands and perform the second Sajdah on all 7 bones calmly, just like the first.',
    summaryUr: 'رفع الیدین کے بغیر "اللہ اکبر" کہہ کر پہلے سجدے کی طرح تمام ۷ ہڈیوں پر دوسرا سجدہ اطمینان سے ادا کریں۔',
    whatToDoEn: [
      'Say "Allahu Akbar" and descend into the second Sajdah smoothly.',
      'Ensure forehead, nose, palms, knees, and upright toes are all grounded with elbows raised.',
      'Recite Subhana Rabbiyal-A’la (or another authentic Sajdah Tasbih) calmly.',
    ],
    whatToDoUr: [
      '"اللہ اکبر" کہہ کر دوسرے سجدے میں جائیں۔',
      'پیشانی، ناک، دونوں ہتھیلیاں، گھٹنے اور کھڑے پنجے زمین پر ہوں اور کہنیاں اٹھی رہیں۔',
      'اطمینان کے ساتھ سُبْحَانَ رَبِّيَ الْأَعْلَى یا دیگر مسنون تسبیحات پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'All 7 bones grounded calmly', ur: 'ساتوں ہڈیاں زمین پر' },
      { en: 'Elbows lifted off ground', ur: 'کہنیاں زمین سے اوپر' },
      { en: 'Tasbih recited unhurriedly', ur: 'تسبیح اطمینان سے پڑھی' },
    ],
    animationId: 'sajdah_second',
    animationLabelEn: 'Returning from Jalsah into the second Sajdah',
    animationLabelUr: 'جلسہ سے دوسرے سجدے میں جانا',
    supplicationCards: [
      {
        id: 'sajdah2-ala',
        labelEn: 'Second Sajdah Tasbih',
        labelUr: 'دوسرے سجدے کی تسبیح',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
        transliteration: 'Subhana Rabbiyal-A’la',
        translationEn: 'Glory be to my Lord, the Most High.',
        translationUr: 'پاک ہے میرا رب جو سب سے بلند ہے۔',
        reference: { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '812', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '871', grade: 'Sahih' },
    ],
  },
  {
    id: 'jalsah-istirahat',
    stepNumber: 19,
    sectionKey: 'istirahat',
    sectionEn: 'Jalsah-e-Istirahat',
    sectionUr: 'جلسہ استراحت',
    titleEn: 'Jalsah-e-Istirahat (Brief Sitting Before Standing)',
    titleUr: 'جلسہ استراحت (دوسری رکعت کے لیے اٹھنے سے پہلے مختصر بیٹھنا)',
    summaryEn: 'After the second Sajdah of the 1st and 3rd Rak’at, sit upright briefly in Iftirash for a moment before standing up.',
    summaryUr: 'پہلی اور تیسری رکعت کے دوسرے سجدے کے بعد کھڑے ہونے سے پہلے لمحہ بھر کے لیے سیدھے بیٹھ جائیں (اسے جلسہ استراحت کہتے ہیں)۔',
    whatToDoEn: [
      'Say "Allahu Akbar" as you rise from the second Sajdah of an odd-numbered Rak’ah (1st or 3rd).',
      'Sit momentarily on your left foot until your back straightens smoothly, rather than springing straight up from prostration.',
      'There is no special Dua required here — it is a brief, dignified transitional pause established in Sahih al-Bukhari.',
    ],
    whatToDoUr: [
      'پہلی یا تیسری رکعت کے دوسرے سجدے سے "اللہ اکبر" کہتے ہوئے اٹھیں۔',
      'سجدے سے فوراً کھڑے ہونے کے بجائے لمحہ بھر کے لیے بائیں پاؤں پر اطمینان سے بیٹھ جائیں۔',
      'اس مختصر توقف میں کوئی خاص دعا نہیں پڑھنی، یہ صحیح بخاری سے ثابت وقار کی ایک سنت ہے۔',
    ],
    postureChecklist: [
      { en: 'Brief moment sitting upright in odd Rak’at', ur: 'طاق رکعت (۱ اور ۳) میں مختصر نشست' },
      { en: 'Smooth, unhurried transition to standing', ur: 'بغیر جھٹکے کے پُرسکون وقفہ' },
    ],
    animationId: 'jalsah_istirahat',
    animationLabelEn: 'Brief upright sitting pause after 2nd Sajdah',
    animationLabelUr: 'دوسرے سجدے کے بعد مختصر جلسہ استراحت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '823', grade: 'Sahih', noteEn: 'Prophet sat briefly in odd Rak’at before rising', noteUr: 'نبی کریم ﷺ طاق رکعتوں میں اٹھنے سے قبل مختصر بیٹھتے تھے' },
      { book: 'Sahih al-Bukhari', reference: '824', grade: 'Sahih' },
    ],
    scholarlyNoteEn: 'Honest Scholarly Note: Jalsah-e-Istirahat is clearly established in Sahih al-Bukhari (823, 824) and practiced by Shafi’is and Ahl-ul-Hadith scholars; some other jurists consider it optional or done due to age. Either way, pausing smoothly preserves dignity in Salah.',
    scholarlyNoteUr: 'علمی وضاحت: جلسہ استراحت صحیح بخاری (۸۲۳، ۸۲۴) سے ثابت سنت ہے اور شافعی و اہلِ حدیث علماء اس پر عمل کرتے ہیں، جبکہ بعض فقہاء اسے اختیاری قرار دیتے ہیں۔',
  },
  {
    id: 'rise-second-rakat',
    stepNumber: 20,
    sectionKey: 'rakat2',
    sectionEn: 'Second Rak’ah',
    sectionUr: 'دوسری رکعت',
    titleEn: 'Standing Up for the Second Rak’ah',
    titleUr: 'دوسری رکعت کے لیے کھڑے ہونا',
    summaryEn: 'Rise steadily onto your feet supporting lightly with your hands on the ground, then place your right hand over your left in Qiyam.',
    summaryUr: 'زمین پر ہاتھوں کا ہلکا سہارا لے کر سیدھے کھڑے ہو جائیں اور قیام میں دایاں ہاتھ بائیں ہاتھ پر رکھ کر دوسری رکعت شروع کریں۔',
    whatToDoEn: [
      'From Jalsah-e-Istirahat, place your hands lightly on the mat/knees for balance and stand straight.',
      'Place your right hand over your left hand/wrist/forearm without repeating Takbeer-e-Tahreema.',
      'Do NOT recite Thana again in the 2nd Rak’ah — begin directly with Bismillah and Surah Al-Fatihah.',
    ],
    whatToDoUr: [
      'جلسہ استراحت سے ہاتھوں کا ہلکا سہارا لیتے ہوئے سیدھے کھڑے ہو جائیں۔',
      'دوبارہ تکبیرِ تحریمہ کے بغیر دایاں ہاتھ بائیں ہاتھ و کلائی پر رکھیں۔',
      'دوسری رکعت میں ثناء دوبارہ نہیں پڑھنی؛ براہِ راست بسم اللہ اور سورۃ الفاتحہ شروع کریں۔',
    ],
    postureChecklist: [
      { en: 'Support calmly with hands while rising', ur: 'اٹھتے وقت ہاتھوں کا متوازن سہارا' },
      { en: 'No second Thana; start with Al-Fatihah', ur: 'ثناء نہیں؛ براہِ راست سورۃ الفاتحہ سے آغاز' },
    ],
    animationId: 'rise_from_sajdah',
    animationLabelEn: 'Rising smoothly to standing Qiyam for Rak’ah 2',
    animationLabelUr: 'دوسری رکعت کے قیام کے لیے سیدھا کھڑا ہونا',
    references: [
      { book: 'Sahih al-Bukhari', reference: '824', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1354', grade: 'Sahih', noteEn: 'Prophet opened Qiyam of subsequent Rak’at directly with Al-Fatihah', noteUr: 'دوسری رکعت میں براہِ راست سورۃ الفاتحہ سے آغاز' },
      { book: 'Sahih Muslim', reference: '883', grade: 'Sahih' },
    ],
  },

  // =========================================================================
  // SECTION F: SECOND RAK'AH & MIDDLE TASHAHHUD
  // =========================================================================
  {
    id: 'rakat-2-summary',
    stepNumber: 21,
    sectionKey: 'rakat2',
    sectionEn: 'Second Rak’ah',
    sectionUr: 'دوسری رکعت',
    titleEn: 'Completing the Second Rak’ah',
    titleUr: 'دوسری رکعت مکمل کرنا',
    summaryEn: 'Perform the second Rak’ah just like the first: Surah Al-Fatihah, another Surah, Ruku (with Raf-ul-Yadain), Qawmah, First Sajdah, Jalsah, and Second Sajdah.',
    summaryUr: 'دوسری رکعت بھی پہلی رکعت کی طرح ادا کریں: سورۃ الفاتحہ، ایک اضافی سورت، رفع الیدین کے ساتھ رکوع، قومہ، پہلا سجدہ، جلسہ اور دوسرا سجدہ۔',
    whatToDoEn: [
      'Recite Surah Al-Fatihah + Ameen + another Surah (e.g., Surah Al-Ikhlas or Al-Kawthar).',
      'Perform Raf-ul-Yadain + Ruku + Tasbihat, then rise to Qawmah with Raf-ul-Yadain.',
      'Perform First Sajdah -> sitting between Sajdahs -> Second Sajdah calmly.',
    ],
    whatToDoUr: [
      'سورۃ الفاتحہ، آمین اور ایک اور سورت تلاوت کریں۔',
      'رفع الیدین کے ساتھ رکوع و تسبیحات اور پھر رفع الیدین کے ساتھ قومہ ادا کریں۔',
      'پہلا سجدہ، درمیان کا جلسہ اور دوسرا سجدہ مکمل اطمینان سے ادا کریں۔',
    ],
    postureChecklist: [
      { en: 'Al-Fatihah + additional Surah recited', ur: 'سورۃ الفاتحہ اور اضافی سورت کی تلاوت' },
      { en: 'Full Ruku, Qawmah & both Sajdahs completed', ur: 'رکوع، قومہ اور دونوں سجدے مکمل' },
    ],
    animationId: 'qiyam_recite_2',
    animationLabelEn: 'Second Rak’ah Qiyam through Ruku & Sajdah sequence',
    animationLabelUr: 'دوسری رکعت کا مکمل قیام و ارکان',
    references: [
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '883', grade: 'Sahih' },
    ],
  },
  {
    id: 'tashahhud-middle-sitting',
    stepNumber: 22,
    sectionKey: 'tashahhud',
    sectionEn: 'Tashahhud',
    sectionUr: 'تشہد',
    titleEn: 'Sitting Posture (Iftirash) & Index Finger Signal',
    titleUr: 'تشہد کی نشست (افتراش) اور شہادت کی انگلی',
    summaryEn: 'After the 2nd Sajdah of Rak’ah 2, sit in Iftirash, place your left hand open on your left thigh/knee, and raise your right index finger facing Qiblah.',
    summaryUr: 'دوسری رکعت کے دوسرے سجدے کے بعد افتراش میں بیٹھیں، بایاں ہاتھ بائیں گھٹنے پر کھول کر رکھیں اور دائیں ہاتھ کی شہادت کی انگلی قبلہ کی طرف اٹھائیں۔',
    whatToDoEn: [
      'Sit on your left foot while keeping your right foot upright with toes toward the Qiblah (Iftirash).',
      'Rest your left palm naturally on your left thigh/knee.',
      'On your right hand: close the ring & pinky fingers and form a circle with the thumb and middle finger (or fold all three into the palm), then point your right index finger gently toward the Qiblah and look toward it.',
      'Move/wiggle or keep the index finger gently raised in supplication as authentically narrated in Sahih Muslim 1307 & Sunan an-Nasa’i 889.',
    ],
    whatToDoUr: [
      'بائیں بچھے ہوئے پاؤں پر بیٹھیں اور دایاں پاؤں انگلیوں سمیت قبلہ رخ کھڑا رکھیں (افتراش)۔',
      'بایاں ہاتھ بائیں ران اور گھٹنے پر کھول کر رکھیں۔',
      'دائیں ہاتھ کی چھنگلیا اور اس کے ساتھ والی انگلی بند کر کے انگوٹھے اور درمیانی انگلی سے حلقہ بنائیں اور شہادت کی انگلی اٹھا کر اس کی طرف نگاہ رکھیں۔',
      'صحیح مسلم (۱۳۰۷) اور سنن نسائی (۸۸۹) کے مطابق دعا کے دوران انگلی سے اشارہ اور ہلکی حرکت کریں۔',
    ],
    postureChecklist: [
      { en: 'Iftirash feet position maintained', ur: 'افتراش میں پاؤں کی درست پوزیشن' },
      { en: 'Left palm flat on left knee/thigh', ur: 'بایاں ہاتھ بائیں گھٹنے پر کھلا' },
      { en: 'Right thumb + middle ring, index finger pointing', ur: 'دائیں ہاتھ سے حلقہ اور شہادت کی انگلی بلند' },
    ],
    animationId: 'tashahhud_iftirash',
    animationLabelEn: 'Iftirash sitting with right hand ring & raised index finger',
    animationLabelUr: 'افتراش کی نشست اور شہادت کی انگلی کا اشارہ',
    references: [
      { book: 'Sahih al-Bukhari', reference: '828', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1307', grade: 'Sahih' },
      { book: 'Sunan an-Nasa\'i', reference: '889', grade: 'Sahih', noteEn: 'Moving index finger while making Dua with it', noteUr: 'دعا کرتے ہوئے انگلی کو حرکت دینے کی صراحت' },
    ],
    scholarlyNoteEn: 'Honest Scholarly Note: Pointing with the right index finger throughout Tashahhud is agreed upon in authentic Sunnah. Regarding gently moving the finger vs holding it still: Sunan an-Nasa’i 889 (graded Sahih) describes moving it in Dua, while another narration without movement is also followed by many scholars. Focus calmly on the meaning of Tashahhud.',
    scholarlyNoteUr: 'علمی وضاحت: تشہد میں شہادت کی انگلی سے اشارہ متفقہ سنت ہے۔ انگلی کو ہلکی حرکت دینے (نسائی ۸۸۹، صحیح) یا ساکت رکھنے میں محدثین و فقہاء کے ہاں دونوں تعبیرات پائی جاتی ہیں؛ اصل مقصد دعا اور توحید پر توجہ ہے۔',
  },
  {
    id: 'tashahhud-words',
    stepNumber: 23,
    sectionKey: 'tashahhud',
    sectionEn: 'Tashahhud',
    sectionUr: 'تشہد',
    titleEn: 'Reciting Tashahhud (At-Tahiyyat)',
    titleUr: 'تشہد (التحیات) پڑھنا',
    summaryEn: 'Recite Tashahhud silently while seated calmly. Swipe horizontally to see both authentic Prophetic wordings (Ibn Mas’ud and Ibn Abbas).',
    summaryUr: 'تشہد کی حالت میں بیٹھے ہوئے آہستہ التحیات پڑھیں۔ سیدنا ابن مسعودؓ اور سیدنا ابن عباسؓ سے مروی دونوں مستند الفاظ دیکھنے کے لیے کارڈ سوائپ کریں۔',
    whatToDoEn: [
      'Recite At-Tahiyyat calmly, reflecting on Allah’s sole right to all worship and sending peace upon the Prophet (ﷺ) and righteous servants.',
      'Swipe sideways to view both Ibn Mas’ud’s (Card 1) and Ibn Abbas’s (Card 2) authentic narrations.',
    ],
    whatToDoUr: [
      'اطمینان کے ساتھ التحیات پڑھیں اور اللہ کی عبادت، نبی کریم ﷺ پر سلام اور شہادتِ توحید پر دھیان رکھیں۔',
      'دونوں مستند روایات دیکھنے کے لیے کارڈ سوائپ کریں۔',
    ],
    postureChecklist: [
      { en: 'Right index finger raised calmly toward Qiblah', ur: 'شہادت کی انگلی قبلہ رخ بلند' },
      { en: 'Tashahhud recited silently', ur: 'التحیات آہستہ پڑھنا' },
    ],
    animationId: 'tashahhud_finger_move',
    animationLabelEn: 'Reciting Tashahhud with gentle index finger supplication movement',
    animationLabelUr: 'تشہد کے دوران شہادت کی انگلی کی ہلکی حرکت',
    supplicationCards: [
      {
        id: 'tashahhud-ibn-masud',
        labelEn: 'Tashahhud 1 · Narration of Ibn Mas’ud',
        labelUr: 'تشہد ۱ · روایتِ عبداللہ بن مسعودؓ',
        arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu ‘alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin. Ash-hadu an la ilaha illallahu wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh.',
        translationEn: 'All greetings, prayers, and pure praises belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is none worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger.',
        translationUr: 'تمام قولی، بدنی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام ہو اور اللہ کی رحمت اور اس کی برکتیں ہوں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔',
        reference: { book: 'Sahih al-Bukhari', reference: '831', grade: 'Sahih' },
      },
      {
        id: 'tashahhud-ibn-abbas',
        labelEn: 'Tashahhud 2 · Narration of Ibn Abbas',
        labelUr: 'تشہد ۲ · روایتِ عبداللہ بن عباسؓ',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
        transliteration: 'At-tahiyyatul-mubarakatus-salawatut-tayyibatu lillah. As-salamu ‘alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin. Ash-hadu an la ilaha illallahu wa ash-hadu anna Muhammadan rasulullah.',
        translationEn: 'All blessed greetings, prayers, and pure acts belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is none worthy of worship except Allah, and I bear witness that Muhammad is the Messenger of Allah.',
        translationUr: 'تمام بابرکت تحیے، نمازیں اور پاکیزہ کلمات اللہ کے لیے ہیں۔ اے نبی! آپ پر سلام ہو اور اللہ کی رحمت اور اس کی برکتیں ہوں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور میں گواہی دیتا ہوں کہ محمد ﷺ اللہ کے رسول ہیں۔',
        reference: { book: 'Sahih Muslim', reference: '902', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '831', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '6265', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '900', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '902', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '903', grade: 'Sahih' },
    ],
  },
  {
    id: 'rise-third-rakat',
    stepNumber: 24,
    sectionKey: 'rakat3',
    sectionEn: 'Third Rak’ah',
    sectionUr: 'تیسری رکعت',
    titleEn: 'Rising for 3rd Rak’ah & Raf-ul-Yadain',
    titleUr: 'تیسری رکعت کے لیے اٹھنا اور رفع الیدین',
    summaryEn: 'If praying a 3 or 4 Rak’ah Salah (Maghrib, Dhuhr, Asr, Isha), stand up after Middle Tashahhud saying "Allahu Akbar" and raise both hands (Raf-ul-Yadain).',
    summaryUr: 'اگر نماز ۳ یا ۴ رکعت کی ہو (مغرب، ظہر، عصر یا عشاء) تو درمیانے تشہد کے بعد "اللہ اکبر" کہتے ہوئے کھڑے ہوں اور دونوں ہاتھوں سے رفع الیدین کریں۔',
    whatToDoEn: [
      'After completing At-Tahiyyat in the middle sitting (skip Durood here in 3/4-Rak’ah Salah), push lightly with your hands to stand up.',
      'As you straighten upright into Qiyam, raise both hands to shoulder/ear level (Raf-ul-Yadain) saying "Allahu Akbar" — explicitly reported in Sahih al-Bukhari 739.',
      'Fold your hands on your chest and recite Surah Al-Fatihah silently.',
    ],
    whatToDoUr: [
      'درمیانے تشہد میں التحیات مکمل کر کے (یہاں درود نہیں پڑھنا) ہلکا سہارا لے کر سیدھے کھڑے ہو جائیں۔',
      'صحیح بخاری (۷۳۹) کی صراحت کے مطابق دو رکعتوں کے تشہد سے کھڑے ہو کر "اللہ اکبر" کے ساتھ رفع الیدین کریں۔',
      'پھر سینے پر ہاتھ باندھ کر آہستہ سورۃ الفاتحہ پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'In 2-Rak’ah Salah (Fajr/Sunnah), skip to Final Sitting', ur: '۲ رکعت والی نماز میں آخری قعدہ جاری رکھیں' },
      { en: 'In 3/4-Rak’ah Salah, stand & perform Raf-ul-Yadain', ur: '۳ یا ۴ رکعت میں کھڑے ہو کر رفع الیدین کریں' },
    ],
    animationId: 'rise_tashahhud_raf',
    animationLabelEn: 'Standing up from middle Tashahhud & performing Raf-ul-Yadain',
    animationLabelUr: 'تشہد سے کھڑے ہو کر تیسری رکعت میں رفع الیدین کرنا',
    references: [
      { book: 'Sahih al-Bukhari', reference: '739', grade: 'Sahih', noteEn: 'Prophet raised hands when standing from two Rak’at', noteUr: 'نبی کریم ﷺ دو رکعتوں سے اٹھتے وقت رفع الیدین فرماتے تھے' },
      { book: 'Sahih al-Bukhari', reference: '829', grade: 'Sahih' },
    ],
  },

  // =========================================================================
  // SECTION G: 2, 3 & 4 RAK'AH STRUCTURE & FINAL SITTING
  // =========================================================================
  {
    id: 'rakat-3-4-structure',
    stepNumber: 25,
    sectionKey: 'rakat34',
    sectionEn: 'Rak’at Guide',
    sectionUr: 'رکعات کی ترتیب',
    titleEn: '2, 3, and 4 Rak’ah Prayers Explained',
    titleUr: '۲، ۳ اور ۴ رکعت نمازوں کی مکمل ترتیب',
    summaryEn: 'Understand how daily prayers differ in length: Fajr has 2 Rak’at, Maghrib has 3, and Dhuhr, Asr, and Isha each have 4 Rak’at.',
    summaryUr: 'روزانہ کی فرض نمازوں کی رکعتوں کا فرق سمجھیں: فجر ۲ رکعت، مغرب ۳ رکعت، جبکہ ظہر، عصر اور عشاء ۴ رکعت ہوتی ہیں۔',
    whatToDoEn: [
      '2 Rak’ah (Fajr / 2-Rak’ah Sunnah): Perform Rak’ah 1 & 2, then sit directly in the Final Sitting (Iftirash posture) for Tashahhud, Durood, Dua, and Salam.',
      '3 Rak’ah (Maghrib): After Middle Tashahhud, pray Rak’ah 3 with Surah Al-Fatihah only (no extra Surah), Ruku, Qawmah, and two Sajdahs, then sit in Tawarruk for Final Sitting.',
      '4 Rak’ah (Dhuhr, Asr, Isha): Pray Rak’ah 3 & 4 silently with Surah Al-Fatihah only, completing each Ruku, Qawmah, Jalsah-e-Istirahat (after Rak’ah 3), and Sajdahs, then sit in Tawarruk.',
    ],
    whatToDoUr: [
      '۲ رکعت (فجر / دو رکعت سنت): پہلی اور دوسری رکعت کے بعد براہِ راست آخری قعدہ (افتراش) میں بیٹھ کر تشہد، درود، دعا اور سلام پھیر دیں۔',
      '۳ رکعت (مغرب): درمیانے تشہد کے بعد تیسری رکعت میں صرف سورۃ الفاتحہ، رکوع، قومہ اور دو سجدے کر کے تورک میں آخری قعدہ کریں۔',
      '۴ رکعت (ظہر، عصر، عشاء): تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ پڑھیں (تیسری کے بعد جلسہ استراحت کرتے ہوئے چوتھی پر اٹھیں) اور چوتھی کے بعد تورک میں بیٹھیں۔',
    ],
    postureChecklist: [
      { en: 'Fajr = 2 Rak’at · Maghrib = 3 · Dhuhr/Asr/Isha = 4', ur: 'فجر ۲، مغرب ۳، ظہر/عصر/عشاء ۴ رکعتیں' },
      { en: 'Al-Fatihah only in Rak’ah 3 & 4 of Fard', ur: 'فرض کی تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ' },
    ],
    animationId: 'rakat_variations',
    animationLabelEn: 'Complete flow across 2, 3, and 4 Rak’at cycles',
    animationLabelUr: '۲، ۳ اور ۴ رکعتوں کا مکمل تسلسل',
    references: [
      { book: 'Sahih al-Bukhari', reference: '757', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '883', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '828', grade: 'Sahih' },
    ],
  },
  {
    id: 'final-sitting-tawarruk',
    stepNumber: 26,
    sectionKey: 'final',
    sectionEn: 'Final Sitting',
    sectionUr: 'آخری قعدہ',
    titleEn: 'Final Sitting Posture: Tawarruk (3 & 4 Rak’at)',
    titleUr: 'آخری قعدہ: تورک کا طریقہ (۳ اور ۴ رکعت میں)',
    summaryEn: 'In the last sitting of a 3 or 4 Rak’ah Salah, sit in Tawarruk: slide your left foot out beneath your right shin so your hips rest directly on the mat while keeping your right foot upright.',
    summaryUr: '۳ یا ۴ رکعت والی نماز کے آخری قعدے میں تورک کریں: بایاں پاؤں دائیں پنڈلی کے نیچے سے باہر نکال کر سرین براہِ راست زمین پر ٹیک دیں اور دایاں پاؤں کھڑا رکھیں۔',
    whatToDoEn: [
      'Used specifically in the FINAL sitting of 3-Rak’ah (Maghrib) and 4-Rak’ah (Dhuhr, Asr, Isha) prayers; 2-Rak’ah prayers stay in Iftirash.',
      'Extend your left foot toward the right side underneath your right shin/thigh, resting your left hip comfortably on the prayer mat.',
      'Keep your right foot upright with toes pressed against the mat pointing toward the Qiblah.',
      'Keep your left hand on your left thigh/knee and raise your right index finger toward the Qiblah.',
    ],
    whatToDoUr: [
      'تورک صرف ۳ یا ۴ رکعت نماز کے آخری قعدے میں ہوتا ہے؛ ۲ رکعت والی نماز میں افتراش ہی کیا جاتا ہے۔',
      'بایاں پاؤں دائیں پنڈلی کے نیچے سے دائیں جانب نکال دیں اور کولہوں کو زمین پر آرام سے ٹیک دیں۔',
      'دایاں پاؤں کھڑا رہے اور اس کی انگلیاں قبلہ کی طرف مڑی رہیں۔',
      'بایاں ہاتھ بائیں گھٹنے پر اور دائیں ہاتھ کی شہادت کی انگلی قبلہ رخ بلند رکھیں۔',
    ],
    postureChecklist: [
      { en: 'Left foot tucked out under right shin (Tawarruk)', ur: 'بایاں پاؤں دائیں پنڈلی کے نیچے سے باہر' },
      { en: 'Left hip resting comfortably on the mat', ur: 'بایاں کولہا براہِ راست جائے نماز پر' },
      { en: 'Right foot upright with toes facing Qiblah', ur: 'دایاں پاؤں کھڑا، پنجے قبلہ رخ' },
    ],
    animationId: 'tawarruk_sit',
    animationLabelEn: 'Tawarruk final sitting posture (left foot out, hips grounded)',
    animationLabelUr: 'تورک کی آخری نشست (بایاں پاؤں باہر، دایاں کھڑا)',
    references: [
      { book: 'Sahih al-Bukhari', reference: '828', grade: 'Sahih', noteEn: 'Final sitting of 4-Rak’ah Salah in Tawarruk posture', noteUr: 'آخری رکعت میں تورک کا واضح بیان' },
      { book: 'Sahih Muslim', reference: '1307', grade: 'Sahih' },
    ],
  },
  {
    id: 'final-tashahhud',
    stepNumber: 27,
    sectionKey: 'final',
    sectionEn: 'Final Sitting',
    sectionUr: 'آخری قعدہ',
    titleEn: 'Reciting Final Tashahhud',
    titleUr: 'آخری تشہد پڑھنا',
    summaryEn: 'Seated calmly in Tawarruk (or Iftirash for 2 Rak’at), recite At-Tahiyyat completely with your right index finger raised in supplication.',
    summaryUr: 'آخری قعدے میں بیٹھ کر شہادت کی انگلی کے اشارے کے ساتھ مکمل التحیات پڑھیں۔',
    whatToDoEn: [
      'Keep your right index finger gently raised/moving toward the Qiblah throughout the final sitting.',
      'Recite At-Tahiyyat calmly before moving straight into Durood-e-Ibrahimi.',
    ],
    whatToDoUr: [
      'پورے آخری قعدے میں شہادت کی انگلی قبلہ رخ بلند رکھیں۔',
      'اطمینان کے ساتھ التحیات مکمل کریں اور اس کے بعد درودِ ابراہیمی پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'Calm Tawarruk (3/4 Rak’at) or Iftirash (2 Rak’at)', ur: 'آخری قعدے کی درست نشست' },
      { en: 'Tashahhud completed silently', ur: 'تشہد آہستہ مکمل کرنا' },
    ],
    animationId: 'tashahhud_finger_move',
    animationLabelEn: 'Reciting Final Tashahhud with index finger raised',
    animationLabelUr: 'آخری تشہد میں شہادت کی انگلی کا اشارہ',
    supplicationCards: [
      {
        id: 'final-tashahhud-card',
        labelEn: 'At-Tahiyyat · Final Tashahhud',
        labelUr: 'التحیات · آخری تشہد',
        arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu ‘alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin. Ash-hadu an la ilaha illallahu wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh.',
        translationEn: 'All greetings, prayers, and pure praises belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is none worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger.',
        translationUr: 'تمام قولی، بدنی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام ہو اور اللہ کی رحمت اور اس کی برکتیں ہوں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔',
        reference: { book: 'Sahih al-Bukhari', reference: '831', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '831', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '900', grade: 'Sahih' },
    ],
  },
  {
    id: 'durood-ibrahimi',
    stepNumber: 28,
    sectionKey: 'final',
    sectionEn: 'Final Sitting',
    sectionUr: 'آخری قعدہ',
    titleEn: 'Reciting Durood-e-Ibrahimi',
    titleUr: 'درودِ ابراہیمی پڑھنا',
    summaryEn: 'Right after Final Tashahhud, invoke Allah’s blessings upon Prophet Muhammad (ﷺ) and his family with authentic Durood-e-Ibrahimi. Swipe to view both verified narrations.',
    summaryUr: 'آخری تشہد کے فوراً بعد نبی کریم ﷺ اور آپ کی آل پر درودِ ابراہیمی پڑھیں۔ بخاری و مسلم دونوں کے مستند الفاظ دیکھنے کے لیے کارڈ سوائپ کریں۔',
    whatToDoEn: [
      'Remain seated calmly in Tawarruk (or Iftirash for 2 Rak’at) with your index finger raised.',
      'Recite Durood-e-Ibrahimi silently. Swipe horizontally below to see both Sahih al-Bukhari and Sahih Muslim versions.',
    ],
    whatToDoUr: [
      'آخری قعدے میں شہادت کی انگلی اٹھائے ہوئے خاموشی سے درودِ ابراہیمی پڑھیں۔',
      'بخاری اور مسلم کے دونوں مستند الفاظ دیکھنے کے لیے کارڈ دائیں بائیں سوائپ کریں۔',
    ],
    postureChecklist: [
      { en: 'Seated steadily in final sitting posture', ur: 'آخری قعدے کی نشست برقرار' },
      { en: 'Recited silently after Tashahhud', ur: 'تشہد کے بعد آہستہ درود پڑھنا' },
    ],
    animationId: 'tawarruk_finger_move',
    animationLabelEn: 'Reciting Durood-e-Ibrahimi in Tawarruk sitting',
    animationLabelUr: 'تورک کی حالت میں درودِ ابراہیمی پڑھنا',
    supplicationCards: [
      {
        id: 'durood-bukhari',
        labelEn: 'Durood 1 · Sahih al-Bukhari',
        labelUr: 'درود ۱ · صحیح بخاری کی روایت',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        transliteration: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad, kama sallayta ‘ala Ibrahima wa ‘ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik ‘ala Muhammadin wa ‘ala ali Muhammad, kama barakta ‘ala Ibrahima wa ‘ala ali Ibrahim, innaka Hamidun Majid.',
        translationEn: 'O Allah, send grace and honour upon Muhammad and upon the family of Muhammad, just as You sent grace and honour upon Ibrahim and upon the family of Ibrahim; indeed You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad, just as You blessed Ibrahim and the family of Ibrahim; indeed You are Praiseworthy, Glorious.',
        translationUr: 'اے اللہ! رحمت نازل فرما محمد ﷺ پر اور آلِ محمد پر جس طرح تو نے رحمت نازل فرمائی ابراہیمؑ اور آلِ ابراہیمؑ پر، بے شک تو تعریف والا اور بزرگی والا ہے۔ اے اللہ! برکت نازل فرما محمد ﷺ پر اور آلِ محمد پر جس طرح تو نے برکت نازل فرمائی ابراہیمؑ اور آلِ ابراہیمؑ پر، بے شک تو تعریف والا اور بزرگی والا ہے۔',
        reference: { book: 'Sahih al-Bukhari', reference: '3370', grade: 'Sahih' },
      },
      {
        id: 'durood-muslim',
        labelEn: 'Durood 2 · Sahih Muslim (Fil-‘Alamin)',
        labelUr: 'درود ۲ · صحیح مسلم کی روایت',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        transliteration: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad, kama sallayta ‘ala ali Ibrahim; wa barik ‘ala Muhammadin wa ‘ala ali Muhammad, kama barakta ‘ala ali Ibrahim fil-‘alamin, innaka Hamidun Majid.',
        translationEn: 'O Allah, send grace upon Muhammad and the family of Muhammad as You sent grace upon the family of Ibrahim, and bless Muhammad and the family of Muhammad as You blessed the family of Ibrahim throughout the worlds; indeed You are Praiseworthy, Glorious.',
        translationUr: 'اے اللہ! محمد ﷺ اور آلِ محمد پر رحمت نازل فرما جیسے تو نے آلِ ابراہیمؑ پر رحمت نازل فرمائی، اور محمد ﷺ اور آلِ محمد پر برکت نازل فرما جیسے تو نے تمام جہانوں میں آلِ ابراہیمؑ پر برکت نازل فرمائی؛ بے شک تو تعریف کے لائق اور بزرگی والا ہے۔',
        reference: { book: 'Sahih Muslim', reference: '907', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '3370', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '6357', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '907', grade: 'Sahih' },
    ],
  },
  {
    id: 'duas-before-salam',
    stepNumber: 29,
    sectionKey: 'final',
    sectionEn: 'Final Sitting',
    sectionUr: 'آخری قعدہ',
    titleEn: 'Prophetic Duas Before Ending Salah',
    titleUr: 'سلام پھیرنے سے پہلے مسنون دعائیں',
    summaryEn: 'After Durood and before Salam, seek refuge from the 4 great trials and ask Allah for forgiveness using verified Prophetic supplications. Swipe to browse all 3.',
    summaryUr: 'درود کے بعد اور سلام پھیرنے سے پہلے چار بڑے فتنوں سے پناہ مانگیں اور بخشش کی مسنون دعائیں پڑھیں۔ تمام ۳ دعائیں دیکھنے کے لیے سوائپ کریں۔',
    whatToDoEn: [
      'Recite Card 1 seeking refuge from Hellfire, punishment of the grave, trials of life/death, and Dajjal (strongly emphasized by the Prophet ﷺ in Sahih Muslim 1324).',
      'You may also add Card 2 (Abu Bakr’s Dua) or Card 3 before saying Salam.',
    ],
    whatToDoUr: [
      'پہلی دعا لازمی یاد کریں جس میں جہنم، عذابِ قبر، زندگی و موت کے فتنوں اور دجال کے شر سے پناہ مانگی گئی ہے (صحیح مسلم ۱۳۲۴)۔',
      'اس کے بعد دوسری (سیدنا ابوبکرؓ کی دعا) یا تیسری مسنون دعا بھی پڑھ سکتے ہیں۔',
    ],
    postureChecklist: [
      { en: 'Hands stay in Tashahhud posture (not raised like post-prayer Dua)', ur: 'تشہد کی نشست برقرار (ہاتھ نہیں اٹھانے)' },
      { en: 'Dua recited silently before turning for Salam', ur: 'سلام سے پہلے آہستہ دعا پڑھنا' },
    ],
    animationId: 'tawarruk_dua',
    animationLabelEn: 'Quiet supplication in final sitting prior to Salam',
    animationLabelUr: 'سلام سے قبل آخری قعدے میں دعا کی کیفیت',
    supplicationCards: [
      {
        id: 'final-dua-4-trials',
        labelEn: 'Dua 1 · Refuge from Four Trials',
        labelUr: 'دعا ۱ · چار فتنوں سے پناہ',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
        transliteration: 'Allahumma inni a’udhu bika min ‘adhabi jahannam, wa min ‘adhabil-qabr, wa min fitnatil-mahya wal-mamat, wa min sharri fitnatil-masihid-dajjal.',
        translationEn: 'O Allah, I seek refuge in You from the punishment of Hellfire, from the punishment of the grave, from the trials of life and death, and from the evil trial of the False Messiah (Dajjal).',
        translationUr: 'اے اللہ! میں تیری پناہ مانگتا ہوں جہنم کے عذاب سے، قبر کے عذاب سے، زندگی اور موت کے فتنے سے، اور مسیح دجال کے فتنے کے شر سے۔',
        reference: { book: 'Sahih Muslim', reference: '1324', grade: 'Sahih' },
      },
      {
        id: 'final-dua-abu-bakr',
        labelEn: 'Dua 2 · Supplication Taught to Abu Bakr',
        labelUr: 'دعا ۲ · سیدنا ابوبکر صدیقؓ کی سکھائی ہوئی دعا',
        arabic: 'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
        transliteration: 'Allahumma inni zalamtu nafsi zulman kathira, wa la yaghfirudh-dhunuba illa Anta, faghfir li maghfiratan min ‘indika, warhamni, innaka Antal-Ghafurur-Rahim.',
        translationEn: 'O Allah, I have greatly wronged myself, and none forgives sins except You. So grant me forgiveness from Yourself and have mercy upon me; indeed You are the Most Forgiving, Most Merciful.',
        translationUr: 'اے اللہ! میں نے اپنی جان پر بہت ظلم کیا اور تیرے سوا کوئی گناہ معاف نہیں کر سکتا، پس اپنی جناب سے مجھے بخش دے اور مجھ پر رحم فرما؛ بے شک تو بڑا بخشنے والا اور نہایت مہربان ہے۔',
        reference: { book: 'Sahih al-Bukhari', reference: '834', grade: 'Sahih' },
      },
      {
        id: 'final-dua-qaddamtu',
        labelEn: 'Dua 3 · Past & Future Sins',
        labelUr: 'دعا ۳ · اگلے پچھلے تمام گناہوں کی معافی',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَسْرَفْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ',
        transliteration: 'Allahummaghfir li ma qaddamtu wa ma akhkhartu, wa ma asrartu wa ma a’lantu, wa ma asraftu, wa ma Anta a’lamu bihi minni. Antal-Muqaddimu wa Antal-Mu’akhkhir, la ilaha illa Anta.',
        translationEn: 'O Allah, forgive me what I have sent ahead and what I have left behind, what I concealed and what I did openly, what I exceeded in, and what You know better than I. You are the Advancer and the Delayer; there is none worthy of worship except You.',
        translationUr: 'اے اللہ! میرے اگلے اور پچھلے، چھپے اور کھلے، حد سے بڑھے ہوئے اور وہ سب گناہ معاف فرما جنہیں تو مجھ سے بہتر جانتا ہے۔ تو ہی آگے کرنے والا اور پیچھے کرنے والا ہے، تیرے سوا کوئی معبود نہیں۔',
        reference: { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih Muslim', reference: '1324', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1326', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '832', grade: 'Sahih' },
      { book: 'Sahih al-Bukhari', reference: '834', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1812', grade: 'Sahih' },
    ],
  },

  // =========================================================================
  // SECTION H: ENDING SALAH & POST-SALAH ADHKAR
  // =========================================================================
  {
    id: 'salam-right',
    stepNumber: 30,
    sectionKey: 'salam',
    sectionEn: 'Ending Salah',
    sectionUr: 'اختتامِ نماز',
    titleEn: 'First Salam to the Right',
    titleUr: 'دائیں طرف پہلا سلام پھیرنا',
    summaryEn: 'Keeping both hands still on your thighs, turn your head fully to the right until your right cheek is visible from behind, and say "As-Salamu ‘Alaykum wa Rahmatullah".',
    summaryUr: 'دونوں ہاتھ رانوں پر ساکت رکھتے ہوئے چہرہ دائیں جانب اتنا پھیریں کہ پیچھے سے رخسار کی سفیدی دکھائی دے اور "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ" کہیں۔',
    whatToDoEn: [
      'Keep your shoulders facing the Qiblah and both hands still upon your thighs/knees (do not wave your hands outward while saying Salam).',
      'Turn your head calmly and clearly to the right.',
      'Say "As-Salamu ‘Alaykum wa Rahmatullah" aloud enough for yourself (and neighboring row) to hear.',
    ],
    whatToDoUr: [
      'کندھے قبلہ رخ اور دونوں ہاتھ رانوں/گھٹنوں پر جمی ہوئی حالت میں رکھیں (سلام پھیرتے ہوئے ہاتھ نہ ہلائیں)۔',
      'چہرے کو پُرسکون انداز میں دائیں جانب پورا گھمائیں۔',
      '"اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ" کہیں۔',
    ],
    postureChecklist: [
      { en: 'Shoulders steady, hands still on thighs', ur: 'کندھے سیدھے اور ہاتھ رانوں پر ساکت' },
      { en: 'Head turned clearly to right side', ur: 'چہرہ واضح طور پر دائیں جانب' },
    ],
    animationId: 'salam_right',
    animationLabelEn: 'Turning face clearly right for the first Salam',
    animationLabelUr: 'پہلے سلام کے لیے چہرہ دائیں طرف پھیرنا',
    supplicationCards: [
      {
        id: 'salam-right-card',
        labelEn: 'First Salam (Right)',
        labelUr: 'پہلا سلام (دائیں جانب)',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        transliteration: 'As-Salamu ‘Alaykum wa Rahmatullah',
        translationEn: 'May the peace and mercy of Allah be upon you.',
        translationUr: 'تم پر سلامتی ہو اور اللہ کی رحمت ہو۔',
        reference: { book: 'Sahih Muslim', reference: '1315', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih Muslim', reference: '1315', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '996', grade: 'Sahih' },
      { book: 'Sunan an-Nasa\'i', reference: '1142', grade: 'Sahih' },
    ],
  },
  {
    id: 'salam-left',
    stepNumber: 31,
    sectionKey: 'salam',
    sectionEn: 'Ending Salah',
    sectionUr: 'اختتامِ نماز',
    titleEn: 'Second Salam to the Left — Salah Complete',
    titleUr: 'بائیں طرف دوسرا سلام — نماز مکمل',
    summaryEn: 'Turn your head clearly to the left and repeat "As-Salamu ‘Alaykum wa Rahmatullah", then return your face forward. Your Salah is now complete.',
    summaryUr: 'اب چہرہ بائیں جانب گھما کر "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ" کہیں اور پھر سامنے آ جائیں۔ آپ کی نماز مکمل ہو گئی۔',
    whatToDoEn: [
      'Smoothly rotate your head from right across center to the left side.',
      'Say "As-Salamu ‘Alaykum wa Rahmatullah" clearly.',
      'Return your head to face forward calmly. With Taslim, the restrictions of Salah end.',
    ],
    whatToDoUr: [
      'چہرے کو دائیں سے پُرسکون انداز میں بائیں جانب گھمائیں۔',
      '"اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ" کہیں۔',
      'پھر چہرہ سامنے لے آئیں۔ سلام کے ساتھ ہی نماز مکمل ہو جاتی ہے۔',
    ],
    postureChecklist: [
      { en: 'Head turned clearly to left side', ur: 'چہرہ واضح طور پر بائیں جانب' },
      { en: 'Salah formally concluded with Taslim', ur: 'تسلیم کے ساتھ نماز کا مکمل اختتام' },
    ],
    animationId: 'salam_left',
    animationLabelEn: 'Turning face clearly left for the second Salam',
    animationLabelUr: 'دوسرے سلام کے لیے چہرہ بائیں طرف پھیرنا',
    supplicationCards: [
      {
        id: 'salam-left-card',
        labelEn: 'Second Salam (Left)',
        labelUr: 'دوسرا سلام (بائیں جانب)',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        transliteration: 'As-Salamu ‘Alaykum wa Rahmatullah',
        translationEn: 'May the peace and mercy of Allah be upon you.',
        translationUr: 'تم پر سلامتی ہو اور اللہ کی رحمت ہو۔',
        reference: { book: 'Sahih Muslim', reference: '1315', grade: 'Sahih' },
      },
    ],
    references: [
      { book: 'Sahih Muslim', reference: '1315', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '996', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '61', grade: 'Hasan Sahih' },
    ],
  },
  {
    id: 'post-salah-adhkar',
    stepNumber: 32,
    sectionKey: 'post',
    sectionEn: 'Post-Salah Adhkar',
    sectionUr: 'نماز کے بعد کے اذکار',
    titleEn: 'Recommended Adhkar After Salah (Optional Sunnah)',
    titleUr: 'نماز کے بعد کے مسنون اذکار (نماز سے باہر)',
    summaryEn: 'Note: These Adhkar happen AFTER your Salah has ended with Salam. Sit calmly to remember Allah through the 12 structured Adhkar below — divided clearly into After Every Farz Salah, After Fajr & Maghrib, and Only After Fajr.',
    summaryUr: 'وضاحت: یہ اذکار سلام پھیر کر نماز مکمل کرنے کے بعد کے مسنون اعمال ہیں، نماز کے اندر فرض حصہ نہیں۔ ذیل میں تمام ۱۲ اذکار تین واضح حصوں میں دیے گئے ہیں: ہر فرض نماز کے بعد، فجر و مغرب کے بعد، اور صرف فجر کے بعد۔',
    isPostSalah: true,
    whatToDoEn: [
      'After Every Farz Salah (Items 1–10): Begin with Allahu Akbar (1x), Astaghfirullah (3x), Allahumma Antas-Salam (1x), Allahumma a’inni (1x), Ayat-ul-Kursi (1x), Surah Al-Ikhlas, Al-Falaq & An-Nas (1x each), SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (33x), and La ilaha illallah... (1x).',
      'After Fajr and Maghrib (Item 11): Recite "Allahumma ajirni min an-nar" (7x) — note the transparent scholarly gradings included below.',
      'Only After Fajr (Item 12): Recite "Allahumma inni as’aluka ‘ilman nafi’an wa rizqan tayyiban wa ‘amalan mutaqabbalan" (1x).',
    ],
    whatToDoUr: [
      'ہر فرض نماز کے بعد (۱ تا ۱۰): اللہ اکبر (۱ بار)، استغفراللہ (۳ بار)، اللَّهُمَّ أَنْتَ السَّلَامُ (۱ بار)، اللَّهُمَّ أَعِنِّي (۱ بار)، آیت الکرسی (۱ بار)، تین قل (۱-۱ بار)، سبحان اللہ (۳۳ بار)، الحمدللہ (۳۳ بار)، اللہ اکبر (۳۳ بار) اور سوواں کلمہ (۱ بار) پڑھیں۔',
      'فجر اور مغرب کے بعد (نمبر ۱۱): "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ" (۷ بار) — محدثین کے مختلف درجات کی شفاف وضاحت نیچے درج ہے۔',
      'صرف فجر کے بعد (نمبر ۱۲): "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا" (۱ بار)۔',
    ],
    postureChecklist: [
      { en: 'Performed AFTER completing both Salams', ur: 'دونوں سلام پھیر کر نماز کے بعد ادا کریں' },
      { en: 'Clear distinction: Post-Salah Sunnah, not part of Salah itself', ur: 'واضح فرق: یہ بعد کے اذکار ہیں، نماز کا فرض رکن نہیں' },
    ],
    animationId: 'post_salah_calm',
    animationLabelEn: 'Calm seated remembrance after completing Salah',
    animationLabelUr: 'نماز کے بعد سکون سے ذکر و اذکار کی حالت',
    azkarSections: [
      {
        id: 'section-every-farz',
        badgeEn: 'Section A · Items 1–10',
        badgeUr: 'حصہ الف · اذکار ۱ تا ۱۰',
        titleEn: 'After Every Farz Salah',
        titleUr: 'ہر فرض نماز کے بعد',
        subtitleEn: 'Recited calmly after concluding each obligatory prayer (Fajr, Dhuhr, Asr, Maghrib, and Isha).',
        subtitleUr: 'ہر فرض نماز (فجر، ظہر، عصر، مغرب، عشاء) کے سلام کے بعد پڑھنے کے مسنون اذکار۔',
        items: [
          {
            number: 1,
            id: 'azkar-1-takbir-1x',
            titleEn: 'Opening Takbir Upon Ending Prayer',
            titleUr: 'سلام کے فوراً بعد تکبیر (۱ بار)',
            countEn: '1 time',
            countUr: '۱ بار',
            arabic: 'اللَّهُ أَكْبَرُ',
            transliteration: 'Allahu Akbar',
            translationEn: 'Allah is the Greatest. (Keep separate from the 33x Allahu Akbar in Tasbih later.)',
            translationUr: 'اللہ سب سے بڑا ہے۔ (نوٹ: یہ ۳۳ بار والی تسبیح کے اللہ اکبر سے الگ ہے)۔',
            references: [
              { book: 'Sahih al-Bukhari', reference: '841', grade: 'Sahih' },
              { book: 'Sahih al-Bukhari', reference: '842', grade: 'Sahih' },
              { book: 'Sahih Muslim', reference: '1316', grade: 'Sahih', noteEn: 'See also 1317–1318', noteUr: 'نیز ۱۳۱۷–۱۳۱۸' },
            ],
            noteEn: 'Ibn ‘Abbas (RA) reported that the completion of the Prophet’s (ﷺ) prayer was known by hearing the Takbir (Sahih al-Bukhari 841–842, Sahih Muslim 1316–1318).',
            noteUr: 'سیدنا ابن عباسؓ سے روایت ہے کہ نبی کریم ﷺ کی نماز کے اختتام کا علم تکبیر (اللہ اکبر) کی آواز سے ہو جاتا تھا۔',
          },
          {
            number: 2,
            id: 'azkar-2-istighfar-3x',
            titleEn: 'Seeking Allah’s Forgiveness (Istighfar)',
            titleUr: 'استغفار (۳ بار)',
            countEn: '3 times',
            countUr: '۳ بار',
            arabic: 'أَسْتَغْفِرُ اللَّهَ',
            transliteration: 'Astaghfirullah (3 times)',
            translationEn: 'I seek Allah’s forgiveness.',
            translationUr: 'میں اللہ سے معافی مانگتا ہوں (۳ بار)۔',
            references: [
              { book: 'Sahih Muslim', reference: '1334', grade: 'Sahih' },
            ],
          },
          {
            number: 3,
            id: 'azkar-3-antas-salam',
            titleEn: 'Invocation of Peace (Allahumma Antas-Salam)',
            titleUr: 'اللَّهُمَّ أَنْتَ السَّلَامُ',
            countEn: '1 time',
            countUr: '۱ بار',
            arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
            transliteration: 'Allahumma Antas-Salamu wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.',
            translationEn: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honour.',
            translationUr: 'اے اللہ! تو سلامتی والا ہے اور تجھ ہی سے سلامتی ہے، تو بہت بابرکت ہے اے بزرگی اور عزت والے۔',
            references: [
              { book: 'Sahih Muslim', reference: '1334', grade: 'Sahih' },
            ],
          },
          {
            number: 4,
            id: 'azkar-4-ainni',
            titleEn: 'Supplication for Help in Remembrance & Worship',
            titleUr: 'ذکر، شکر اور عمدہ عبادت کی توفیق کی دعا',
            countEn: '1 time',
            countUr: '۱ بار',
            arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
            transliteration: 'Allahumma a’inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik.',
            translationEn: 'O Allah, help me to remember You, to thank You, and to worship You in the best manner.',
            translationUr: 'اے اللہ! اپنے ذکر، اپنے شکر اور اپنی بہترین عبادت پر میری مدد فرما۔',
            references: [
              { book: 'Sunan Abu Dawood', reference: '1522', grade: 'Sahih', noteEn: 'Graded Sahih by Al-Albani, Shuaib Al Arnaut & Zubair Ali Zai', noteUr: 'البانی، شعیب الارناؤط اور زبیر علی زئی کے نزدیک صحیح' },
            ],
          },
          {
            number: 5,
            id: 'azkar-5-ayatul-kursi',
            titleEn: 'Ayat-ul-Kursi (Surah Al-Baqarah 2:255)',
            titleUr: 'آیت الکرسی (سورۃ البقرۃ ۲:۲۵۵)',
            countEn: '1 time',
            countUr: '۱ بار',
            arabic: 'اللّٰهُ لَاۤ اِلٰهَ اِلَّا هُوَ الۡحَـىُّ الۡقَيُّوۡمُ۬ۚ لَا تَاۡخُذُهٗ سِنَةٌ وَّلَا نَوۡمٌؕ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الۡاَرۡضِؕ مَنۡ ذَا الَّذِىۡ يَشۡفَعُ عِنۡدَهٗۤ اِلَّا بِاِذۡنِهٖؕ يَعۡلَمُ مَا بَيۡنَ اَيۡدِيۡهِمۡ وَمَا خَلْفَهُمۡۚ وَلَا يُحِيۡطُوۡنَ بِشَىۡءٍ مِّنْ عِلۡمِهٖۤ اِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرۡسِيُّهُ السَّمٰوٰتِ وَالۡاَرۡضَۚ وَلَا يَـــُٔوۡدُهٗ حِفۡظُهُمَا ۚ وَ هُوَ الۡعَلِىُّ الۡعَظِيۡمُ',
            transliteration: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta’khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa‘u ‘indahu illa bi-idhnih. Ya‘lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay’in min ‘ilmihi illa bi-ma sha’. Wasi‘a Kursiyyuhus-samawati wal-ard, wa la ya’uduhu hifzuhuma, wa Huwal-‘Aliyyul-‘Azim.',
            translationEn: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
            translationUr: 'اللہ! اس کے سوا کوئی معبود نہیں، وہ زندہ ہے اور سب کو تھامنے والا ہے۔ نہ اسے اونگھ آتی ہے اور نہ نیند۔ اسی کے لیے ہے جو کچھ آسمانوں میں ہے اور جو کچھ زمین میں ہے۔ کون ہے جو اس کے پاس اس کی اجازت کے بغیر سفارش کر سکے؟ وہ جانتا ہے جو ان کے سامنے ہے اور جو ان کے پیچھے ہے۔ اور وہ اس کے علم میں سے کسی چیز کا احاطہ نہیں کر سکتے سوائے جتنا وہ چاہے۔ اس کی کرسی آسمانوں اور زمین پر چھائی ہوئی ہے، اور اسے ان دونوں کی حفاظت تھکاتی نہیں ہے۔ اور وہی سب سے بلند، سب سے بڑا ہے۔',
            references: [
              { book: 'Quran', reference: '2:255', grade: 'Quran' },
              { book: 'An-Nasa\'i (al-Sunan al-Kubra)', reference: '9848', grade: 'Sahih', noteEn: 'Graded Sahih by Al-Albani (Sahih al-Jami‘ 6464 / Silsilah as-Sahihah 972)', noteUr: 'البانی کے نزدیک صحیح (سلسلہ صحیحہ ۹۷۲)' },
            ],
            noteEn: '“Whoever recites Ayat-ul-Kursi immediately after every prescribed prayer, nothing prevents him from entering Paradise except death.”',
            noteUr: 'نبی کریم ﷺ نے فرمایا: جو شخص ہر فرض نماز کے بعد آیت الکرسی پڑھے گا، اسے جنت میں داخل ہونے سے صرف موت روکے ہوئے ہے۔',
          },
          {
            number: 6,
            id: 'azkar-6-three-quls',
            titleEn: 'Surah Al-Ikhlas, Al-Falaq & An-Nas (3 Quls)',
            titleUr: 'تین قل: سورۃ الاخلاص، الفلق اور الناس',
            countEn: '1 time each',
            countUr: '۱-۱ بار',
            arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ ۝ قُلۡ هُوَ اللّٰهُ اَحَدٌ ۚ اَللّٰهُ الصَّمَدُ ۚ لَمۡ يَلِدۡ۬ ۙ وَلَمۡ يُوۡلَدۡ ۙ وَلَمۡ يَكُنۡ لَّهٗ كُفُوًا اَحَدٌ ۞ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ ۝ قُلۡ اَعُوۡذُ بِرَبِّ الۡفَلَقِۙ مِنۡ شَرِّ مَا خَلَقَۙ وَمِنۡ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ وَمِنۡ شَرِّ النَّفّٰثٰتِ فِى الۡعُقَدِۙ وَمِنۡ شَرِّ حَاسِدٍ اِذَا حَسَدَ ۞ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ ۝ قُلۡ اَعُوۡذُ بِرَبِّ النَّاسِۙ مَلِكِ النَّاسِۙ اِلٰهِ النَّاسِۙ مِنۡ شَرِّ الۡوَسۡوَاسِ۬ ۙ الۡخَـنَّاسِ۪ ۙ الَّذِىۡ يُوَسۡوِسُ فِىۡ صُدُوۡرِ النَّاسِۙ مِنَ الۡجِنَّةِ وَالنَّاسِ',
            transliteration: 'Qul Huwallahu Ahad, Allahus-Samad, lam yalid wa lam yulad, wa lam yakun lahu kufuwan ahad. · Qul a‘udhu bi-Rabbil-falaq, min sharri ma khalaq, wa min sharri ghasiqin idha waqab, wa min sharrin-naffathati fil-‘uqad, wa min sharri hasidin idha hasad. · Qul a‘udhu bi-Rabbin-nas, Malikin-nas, Ilahin-nas, min sharril-waswasil-khannas, alladhi yuwaswisu fi sudurin-nas, minal-jinnati wan-nas.',
            translationEn: 'Al-Ikhlas (112): Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.” · Al-Falaq (113): Say, “I seek refuge in the Lord of daybreak from the evil of what He created, from darkness when it settles, from blowers in knots, and from an envier when he envies.” · An-Nas (114): Say, “I seek refuge in the Lord of mankind, Sovereign of mankind, God of mankind, from the retreating whisperer who whispers into breasts of mankind — from among jinn and mankind.”',
            translationUr: 'سورۃ الاخلاص: کہہ دیجیے وہ اللہ ایک ہے، اللہ بے نیاز ہے، نہ اس نے کسی کو جنا اور نہ وہ جنا گیا، اور اس کا کوئی ہمسر نہیں۔ · سورۃ الفلق: کہہ دیجیے میں صبح کے رب کی پناہ مانگتا ہوں ہر مخلوق کے شر سے، اندھیری رات کے شر سے، گرہوں میں پھونکنے والیوں کے شر سے اور حسد کرنے والے کے شر سے۔ · سورۃ الناس: کہہ دیجیے میں لوگوں کے رب، لوگوں کے بادشاہ، لوگوں کے معبود کی پناہ مانگتا ہوں وسوسہ ڈالنے والے شیطان کے شر سے جو لوگوں کے سینوں میں وسوسہ ڈالتا ہے، خواہ جنوں میں سے ہو یا انسانوں میں سے۔',
            references: [
              { book: 'Quran', reference: '112:1-4, 113:1-5, 114:1-6', grade: 'Quran' },
              { book: 'Sunan Abu Dawood', reference: '1523', grade: 'Sahih', noteEn: 'Sahih (Al-Albani, Abdul Hamid); Hasan (Shuaib Al Arnaut, Zubair Ali Zai)', noteUr: 'البانی: صحیح، شعیب الارناؤط و زبیر علی زئی: حسن' },
            ],
            noteEn: 'Note: The Arabic Hadith uses the plural "al-Mu‘awwidhat", which scholars understand to encompass Surahs 112, 113, and 114 (some English prints translate it as "two").',
            noteUr: 'وضاحت: عربی حدیث میں "المعوذات" (جمع) کا لفظ آیا ہے جس سے مراد علماء کے نزدیک تینوں قل (اخلاص، فلق، ناس) ہیں۔',
          },
          {
            number: 7,
            id: 'azkar-7-subhanallah-33x',
            titleEn: 'Tasbih: SubhanAllah',
            titleUr: 'تسبیح: سبحان اللہ (۳۳ بار)',
            countEn: '33 times',
            countUr: '۳۳ بار',
            arabic: 'سُبْحَانَ اللَّهِ',
            transliteration: 'SubhanAllah',
            translationEn: 'Glory and perfection be to Allah.',
            translationUr: 'اللہ ہر عیب سے پاک ہے (۳۳ مرتبہ)۔',
            references: [
              { book: 'Sahih Muslim', reference: '1352', grade: 'Sahih' },
              { book: 'Sahih al-Bukhari', reference: '843', grade: 'Sahih' },
            ],
          },
          {
            number: 8,
            id: 'azkar-8-alhamdulillah-33x',
            titleEn: 'Tahmid: Alhamdulillah',
            titleUr: 'تحمید: الحمد للہ (۳۳ بار)',
            countEn: '33 times',
            countUr: '۳۳ بار',
            arabic: 'الْحَمْدُ لِلَّهِ',
            transliteration: 'Alhamdulillah',
            translationEn: 'All praise and gratitude belong to Allah.',
            translationUr: 'تمام تعریفیں اللہ ہی کے لیے ہیں (۳۳ مرتبہ)۔',
            references: [
              { book: 'Sahih Muslim', reference: '1352', grade: 'Sahih' },
            ],
          },
          {
            number: 9,
            id: 'azkar-9-takbir-33x',
            titleEn: 'Takbir in Tasbih: Allahu Akbar',
            titleUr: 'تکبیر (تسبیح فاطمی): اللہ اکبر (۳۳ بار)',
            countEn: '33 times',
            countUr: '۳۳ بار',
            arabic: 'اللَّهُ أَكْبَرُ',
            transliteration: 'Allahu Akbar',
            translationEn: 'Allah is the Greatest. (33x part of the Tasbih sequence after Alhamdulillah.)',
            translationUr: 'اللہ سب سے بڑا ہے (تسبیح کے تسلسل میں ۳۳ مرتبہ)۔',
            references: [
              { book: 'Sahih Muslim', reference: '1352', grade: 'Sahih' },
            ],
          },
          {
            number: 10,
            id: 'azkar-10-tahlil-1x',
            titleEn: 'Tahlil Completing the 100th Praise',
            titleUr: 'سوواں کلمہ (تکمیلِ تسبیح)',
            countEn: '1 time',
            countUr: '۱ بار',
            arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
            transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ‘ala kulli shay’in Qadir.',
            translationEn: 'There is none worthy of worship except Allah alone without any partner; to Him belongs dominion and all praise, and He is Able to do all things.',
            translationUr: 'اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہت اور اسی کی تعریف ہے اور وہ ہر چیز پر قادر ہے۔',
            references: [
              { book: 'Sahih Muslim', reference: '1352', grade: 'Sahih' },
            ],
          },
        ],
      },
      {
        id: 'section-fajr-maghrib',
        badgeEn: 'Section B · Item 11',
        badgeUr: 'حصہ ب · ذکر نمبر ۱۱',
        titleEn: 'After Fajr and Maghrib',
        titleUr: 'فجر اور مغرب کے بعد',
        subtitleEn: 'Displayed specifically for both Fajr and Maghrib prayers, with transparent scholar grading details.',
        subtitleUr: 'فجر اور مغرب دونوں نمازوں کے بعد پڑھنے کی دعا — محدثین کی تحقیق و درجات کی شفاف تفصیل کے ساتھ۔',
        items: [
          {
            number: 11,
            id: 'azkar-11-ajirni-minan-nar',
            titleEn: 'Seeking Protection from Hellfire',
            titleUr: 'جہنم سے پناہ کی دعا (فجر اور مغرب کے بعد)',
            countEn: '7 times',
            countUr: '۷ بار',
            timingTagsEn: ['After Fajr', 'After Maghrib'],
            timingTagsUr: ['فجر کے بعد', 'مغرب کے بعد'],
            arabic: 'اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ',
            transliteration: 'Allahumma ajirni min an-nar',
            translationEn: 'O Allah, protect me from the Hellfire.',
            translationUr: 'اے اللہ! مجھے جہنم کی آگ سے بچا لے۔',
            references: [
              { book: 'Sunan Abu Dawood', reference: '5079', grade: 'Scholarly Note', noteEn: 'Differing Hadith gradings among scholars — see breakdown below', noteUr: 'اسناد کے بارے میں محدثین کے مختلف درجات کی تفصیل نیچے ملاحظہ کریں' },
              { book: 'Jami\' at-Tirmidhi', reference: '2572', grade: 'Sahih', noteEn: 'General authentic narration encouraging seeking refuge from Fire (3x)', noteUr: 'جہنم سے پناہ مانگنے کی عمومی صحیح حدیث (۳ بار)' },
            ],
            scholarGradings: [
              { scholar: 'Shaykh Al-Albani (Da‘if Abi Dawud / Silsilah ad-Da‘ifah 1624)', grade: 'Daif', noteEn: 'Due to weakness in the chain of Al-Harith ibn Muslim', noteUr: 'سند میں انقطاع و ضعف کی بنا پر ضعیف' },
              { scholar: 'Shaykh Shuaib Al Arnaut & Abdul Hamid', grade: 'Daif', noteEn: 'Takhrij Sunan Abi Dawood 5079', noteUr: 'تخریج سنن ابی داؤد ۵۰۷۹' },
              { scholar: 'Hafiz Ibn Hajar al-Asqalani (Al-Futuhat ar-Rabbaniyyah 3/69)', grade: 'Hasan', noteEn: 'Graded Hasan', noteUr: 'حافظ ابن حجرؒ نے حسن قرار دیا' },
              { scholar: 'Shaykh Zubair Ali Zai (Takhrij Sunan Abi Dawood)', grade: 'Hasan', noteEn: 'Marked Hasan / Isnaad Hasan; also recorded by Ibn Hibban', noteUr: 'زبیر علی زئیؒ کے نزدیک حسن' },
            ],
            noteEn: 'Important Distinction: The differing scholar gradings apply specifically to attributing the 7x count and Fajr/Maghrib timing through Abu Dawood 5079. Making general personal Dua asking Allah for protection from Hellfire at any time (such as after prayers) is completely permissible and authentically encouraged (Jami‘ at-Tirmidhi 2572, Sahih).',
            noteUr: 'اہم وضاحت: محدثین کا اختلاف صرف سنن ابی داؤد ۵۰۷۹ کی سند سے ۷ مرتبہ اور فجر/مغرب کے وقت کی تخصیص میں ہے۔ بصورتِ دیگر اللہ سے جہنم کی آگ سے پناہ کی عمومی دعا ہر وقت مانگنا بالکل جائز اور صحیح احادیث (جامع ترمذی ۲۵۷۲) سے ثابت ہے۔',
          },
        ],
      },
      {
        id: 'section-only-fajr',
        badgeEn: 'Section C · Item 12',
        badgeUr: 'حصہ ج · ذکر نمبر ۱۲',
        titleEn: 'Only After Fajr',
        titleUr: 'صرف فجر کے بعد',
        subtitleEn: 'Specific Prophetic morning supplication recited exclusively after concluding the Fajr prayer.',
        subtitleUr: 'صرف فجر کی نماز کے سلام پھیرنے کے بعد پڑھنے کی مسنون دعا۔',
        items: [
          {
            number: 12,
            id: 'azkar-12-ilman-nafian',
            titleEn: 'Beneficial Knowledge, Pure Provision & Accepted Deeds',
            titleUr: 'علمِ نافع، رزقِ حلال اور مقبول عمل کی دعا',
            countEn: '1 time',
            countUr: '۱ بار',
            timingTagsEn: ['Only After Fajr'],
            timingTagsUr: ['صرف فجر کے بعد'],
            arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
            transliteration: 'Allahumma inni as’aluka ‘ilman nafi‘an, wa rizqan tayyiban, wa ‘amalan mutaqabbalan.',
            translationEn: 'O Allah, indeed I ask You for beneficial knowledge, pure (halal) provision, and accepted deeds.',
            translationUr: 'اے اللہ! میں تجھ سے فائدہ مند علم، پاکیزہ (حلال) رزق اور مقبول ہونے والے عمل کا سوال کرتا ہوں۔',
            references: [
              { book: 'Sunan Ibn Majah', reference: '925', grade: 'Sahih', noteEn: 'Graded Sahih by Al-Albani & Abd al-Baqi (Zubair Ali Zai noted chain as Daif)', noteUr: 'البانی و عبدالباقی کے نزدیک صحیح (زبیر علی زئی کے نزدیک سند ضعیف)' },
            ],
            noteEn: 'Narrated by Umm Salamah (RA) that the Prophet (ﷺ) would say these words after concluding the morning (Fajr) prayer.',
            noteUr: 'ام المؤمنین ام سلمہؓ سے روایت ہے کہ نبی کریم ﷺ فجر کی نماز کے سلام کے بعد یہ دعا پڑھا کرتے تھے۔',
          },
        ],
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '841–843', grade: 'Sahih' },
      { book: 'Sahih Muslim', reference: '1316–1318, 1334, 1352', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '1522–1523', grade: 'Sahih' },
      { book: 'An-Nasa\'i (al-Sunan al-Kubra)', reference: '9848', grade: 'Sahih' },
      { book: 'Sunan Ibn Majah', reference: '925', grade: 'Sahih' },
      { book: 'Sunan Abu Dawood', reference: '5079', grade: 'Scholarly Note', noteEn: 'Da‘if (Al-Albani, Shuaib) / Hasan (Ibn Hajar, Zubair Ali Zai)', noteUr: 'ضعیف (البانی، شعیب) / حسن (ابن حجر، زبیر علی زئی)' },
      { book: 'Jami\' at-Tirmidhi', reference: '2572', grade: 'Sahih' },
    ],
  },
];
