import type { ExtendedSalahStep } from './extraNamazTypes';

export const JANAZA_STEPS: ExtendedSalahStep[] = [
  {
    id: 'janaza-step-1-overview',
    stepNumber: 1,
    sectionKey: 'janaza-intro',
    sectionEn: 'Overview & Core Rule',
    sectionUr: 'تعارف اور بنیادی اصول',
    titleEn: 'What Is Namaz-e-Janaza (Standing Only — No Ruku or Sajdah)',
    titleUr: 'نمازِ جنازہ کی حقیقت (صرف قیام — رکوع و سجدہ نہیں)',
    summaryEn:
      'Namaz-e-Janaza is a solemn, collective funeral supplication (Fard Kifayah) offered standing upright for our departed Muslim brother, sister, or child. It consists exclusively of 4 Takbeers while standing — there is ZERO Ruku and ZERO Sajdah.',
    summaryUr:
      'نمازِ جنازہ ہمارے مرحوم مسلمان بھائی، بہن یا بچے کے لیے مغفرت کی اجتماعی دعا (فرضِ کفایہ) ہے۔ یہ پوری نماز صرف کھڑے ہو کر 4 تکبیروں کے ساتھ ادا کی جاتی ہے — اس میں نہ رکوع ہوتا ہے اور نہ ہی سجدہ۔',
    whatToDoEn: [
      'Remember its great reward: praying Janazah with sincere faith earns one Qirat (a reward like Mount Uhud), and following to burial earns two Qirats.',
      'Know the non-negotiable structure: 4 standing Takbeers, Al-Fatihah, Durood upon the Prophet ﷺ, sincere Dua for the deceased, and standing Salam.',
      'Ensure you have valid Wudu (or Tayammum only when Wudu is impossible and fear missing the prayer — scholarly precaution prefers Wudu), clean clothes, and face the Qiblah.',
    ],
    whatToDoUr: [
      'اس کی عظیم فضیلت یاد رکھیں: ایمان و اخلاص سے جنازہ پڑھنے پر ایک قیراط (احد پہاڑ برابر) اور تدفین تک ساتھ جانے پر دو قیراط ثواب ملتا ہے۔',
      'بنیادی ڈھانچہ ذہن میں رکھیں: کھڑے ہو کر 4 تکبیریں، سورۃ الفاتحہ، درود ابراہیمی، میت کے لیے خالص دعا اور کھڑے ہی کھڑے سلام۔',
      'باوضو ہوں، پاک لباس پہنیں اور قبلہ رُخ کھڑے ہوں۔',
    ],
    postureChecklist: [
      {
        en: '100% Standing prayer: NEVER bow for Ruku or kneel for Sajdah',
        ur: 'یہ نماز سو فیصد کھڑے ہو کر ہے: اس میں ہرگز رکوع یا سجدہ نہیں ہوتا',
      },
      {
        en: 'Fard Kifayah: if some Muslims pray it, the communal duty is fulfilled for the community',
        ur: 'فرضِ کفایہ: اگر کچھ مسلمان پڑھ لیں تو سب کی طرف سے ذمہ داری ادا ہو جاتی ہے',
      },
    ],
    animationId: 'janaza_prep_rows',
    animationLabelEn: 'Respectful Covered Janazah Bier in Front · Worshipper Standing Ready',
    animationLabelUr: 'آگے باادب ڈھکی ہوئی میت (جنازہ) · نمازی کا کھڑے ہو کر تیار ہونا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1325',
        grade: 'Sahih',
        noteEn: 'Reward of one Qirat (like Mount Uhud) for attending Janazah prayer.',
        noteUr: 'نمازِ جنازہ پڑھنے پر ایک قیراط (احد پہاڑ برابر) ثواب۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1334',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ prayed Janazah with 4 Takbeers (standing throughout).',
        noteUr: 'نبی ﷺ نے چار تکبیروں کے ساتھ نمازِ جنازہ ادا فرمائی۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '951',
        grade: 'Sahih',
        noteEn: 'Clear Sunnah establishing four standing Takbeers.',
        noteUr: 'چار تکبیروں پر مشتمل مسنون نمازِ جنازہ کا بیان۔',
      },
    ],
  },
  {
    id: 'janaza-step-2-positioning-rows',
    stepNumber: 2,
    sectionKey: 'janaza-intro',
    sectionEn: 'Placement & Rows',
    sectionUr: 'میت کی سمت اور صف بندی',
    titleEn: 'Bier Alignment, Imam Position & Forming 3 Rows',
    titleUr: 'میت کا رکھنا، امام کے کھڑے ہونے کی جگہ اور تین صفیں',
    summaryEn:
      'The respectfully shrouded deceased is placed horizontally in front of the Imam facing Qiblah. Where male and female bier alignment differs, the Sunnah specifies exact Imam positioning; the congregation forms straight rows behind (aiming for at least 3 rows).',
    summaryUr:
      'کفن میں ملبوس میت کو قبلے کے سامنے رکھا جاتا ہے۔ مرد و عورت میت کے لحاظ سے امام کے کھڑے ہونے کی جگہ سنت میں متعین ہے، اور مقتدی پیچھے سیدھی صفیں (کم از کم تین صفیں بنانا مسنون) بناتے ہیں۔',
    whatToDoEn: [
      'Place the covered Janazah bier in front of the Imam perpendicular to the Qiblah direction.',
      'Imam positioning for a male deceased: stand aligned opposite his head (or upper chest/head side).',
      'Imam positioning for a female deceased: stand aligned opposite the middle/waist of her bier.',
      'Straighten the congregation rows behind the Imam — if attendance is modest, deliberately divide into at least 3 rows.',
    ],
    whatToDoUr: [
      'ڈھکی ہوئی میت کو امام کے سامنے اس طرح رکھیں کہ نمازی قبلہ رُخ ہوں۔',
      'اگر میت مرد کی ہو: امام اس کے سر (یا سر/سینے کی جانب) کے مقابل کھڑا ہو۔',
      'اگر میت عورت کی ہو: امام اس کے درمیانی حصے (کمر کے مقابل) کھڑا ہو۔',
      'امام کے پیچھے صفیں سیدھی کریں — اگر تعداد کم ہو تب بھی کوشش کر کے کم از کم 3 صفیں بنائیں۔',
    ],
    postureChecklist: [
      {
        en: 'Male bier: Imam opposite the head · Female bier: Imam opposite the middle',
        ur: 'مرد میت: امام سر کے مقابل · عورت میت: امام درمیان (کمر) کے مقابل کھڑا ہو',
      },
      {
        en: 'Try to arrange the congregation into 3 or more straight rows',
        ur: 'کم از کم تین سیدھی صفیں بنانا مستحب و مسنون ہے',
      },
    ],
    animationId: 'janaza_imam_align',
    animationLabelEn: 'Imam Aligning Opposite the Bier · Congregation Rows Behind',
    animationLabelUr: 'امام کا میت کے مقابل صحیح جگہ کھڑا ہونا اور صف بندی',
    references: [
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '1034',
        grade: 'Hasan',
        noteEn: 'Standing opposite the head of a man and middle of a woman (Anasؓ).',
        noteUr: 'مرد کے سر اور عورت کے درمیان کھڑے ہونے کا بیان۔',
      },
      {
        book: 'Sunan Ibn Majah',
        reference: '1493',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ stood opposite the head of a man and center of a woman.',
        noteUr: 'نبی ﷺ مرد کے سر اور عورت کے درمیانی حصے کے مقابل کھڑے ہوئے۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '3166',
        grade: 'Hasan',
        noteEn: 'Virtue of forming 3 rows behind the Imam in Janazah prayer.',
        noteUr: 'نمازِ جنازہ میں تین صفیں بنانے کی فضیلت۔',
      },
    ],
  },
  {
    id: 'janaza-step-3-niyyah',
    stepNumber: 3,
    sectionKey: 'janaza-intro',
    sectionEn: 'Heart Intention',
    sectionUr: 'دل کی نیت',
    titleEn: 'Make Sincere Intention (Niyyah) in the Heart',
    titleUr: 'دل میں نمازِ جنازہ کی سچی نیت کرنا',
    summaryEn:
      'Stand straight facing Qiblah behind the Imam and intend silently in your heart to perform Namaz-e-Janaza for Allah as intercession for the deceased before you.',
    summaryUr:
      'امام کے پیچھے قبلہ رُخ سیدھے کھڑے ہو کر زبان سے الفاظ کہے بغیر دل میں نیت کریں کہ آپ اللہ کی رضا کے لیے اس حاضر میت کی نمازِ جنازہ پڑھ رہے ہیں۔',
    whatToDoEn: [
      'Do not worry if you are unsure of the deceased’s name, age, or gender when arriving at a large funeral; your silent heart intention for "the deceased being prayed over right now" suffices completely.',
      'Stand shoulder-to-shoulder calmly with both arms relaxed at your sides before the first Takbeer.',
      'Keep your focus humble and prayerful — avoid talking or looking around.',
    ],
    whatToDoUr: [
      'اگر بڑے جنازے میں میت کا نام، عمر یا جنس معلوم نہ ہو تب بھی پریشان نہ ہوں؛ دل میں اتنا ارادہ کافی ہے کہ "جو میت سامنے ہے، اللہ کے لیے اس کا جنازہ پڑھ رہا ہوں"۔',
      'پہلی تکبیر سے پہلے کندھے سے کندھا ملا کر پُرسکون کھڑے ہوں اور ہاتھ پہلو میں رکھیں۔',
      'خشوع و خضوع برقرار رکھیں اور ادھر اُدھر نہ دیکھیں۔',
    ],
    postureChecklist: [
      {
        en: 'Intention belongs strictly in the heart — no fixed spoken Niyyah formula required',
        ur: 'نیت خالصتاً دل کا عمل ہے، زبان سے مقررہ الفاظ پڑھنا ضروری نہیں',
      },
      {
        en: 'Keep gaze lowered respectfully toward the spot in front of your feet',
        ur: 'نگاہ احترام سے نیچے سامنے کی طرف رکھیں',
      },
    ],
    animationId: 'janaza_niyyah_stand',
    animationLabelEn: 'Calm Standing Qiblah Alignment & Heart Intention Before 1st Takbeer',
    animationLabelUr: 'پہلی تکبیر سے قبل قبلہ رُخ پُرسکون قیام اور دل کی نیت',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1',
        grade: 'Sahih',
        noteEn: 'All worship depends on sincere intention of the heart.',
        noteUr: 'تمام اعمال کا دارومدار دل کی نیت پر ہے۔',
      },
    ],
  },
  {
    id: 'janaza-step-4-takbeer-1-fatihah',
    stepNumber: 4,
    sectionKey: 'janaza-takbeers',
    sectionEn: 'Takbeer 1 of 4',
    sectionUr: 'پہلی تکبیر (1 از 4)',
    titleEn: '1st Takbeer: Raise Hands & Recite Surah Al-Fatihah',
    titleUr: 'پہلی تکبیر: ہاتھ اٹھا کر باندھنا اور سورۃ الفاتحہ پڑھنا',
    summaryEn:
      'Raise both hands to shoulder/ear level when saying "Allāhu Akbar", fold right hand over left on your chest, seek refuge (A‘ūdhu billāh) quietly, and recite Surah Al-Fatihah silently.',
    summaryUr:
      '«اللہ اکبر» کہتے ہوئے دونوں ہاتھ کندھوں/کانوں تک اٹھائیں، دایاں ہاتھ بائیں پر سینے پر باندھیں، آہستہ تعوذ و تسمیہ کے بعد سورۃ الفاتحہ خاموشی سے پڑھیں۔',
    whatToDoEn: [
      'Say "Allāhu Akbar" (following the Imam if in congregation) while raising both open palms to shoulder/ear level.',
      'Place right hand over left hand comfortably on the chest (Qiyam posture).',
      'Recite silently: A‘ūdhu billāhi minash-shayṭānir-rajīm, Bismillāhir-Raḥmānir-Raḥīm, and complete Surah Al-Fatihah.',
      'Optionally add one short Surah (such as Surah Al-Ikhlas) afterward, as reported in Sahih chains from Ibn ‘Abbasؓ.',
    ],
    whatToDoUr: [
      'امام کی تکبیر کے بعد «اللہ اکبر» کہتے ہوئے دونوں ہاتھ کندھوں یا کانوں تک اٹھائیں۔',
      'پھر دایاں ہاتھ بائیں پر سینے پر باندھ لیں۔',
      'آہستہ «أعوذ بالله من الشيطان الرجيم» اور «بسم الله الرحمن الرحيم» پڑھ کر پوری سورۃ الفاتحہ خاموشی سے پڑھیں۔',
      'بعض صحیح روایات (ابن عباسؓ) کے مطابق الفاتحہ کے بعد ایک مختصر سورت (مثلاً سورۃ الاخلاص) ملانا بھی مسنون ہے۔',
    ],
    postureChecklist: [
      {
        en: 'Keep standing straight after 1st Takbeer; recite silently',
        ur: 'پہلی تکبیر کے بعد سیدھے کھڑے رہیں اور تلاوت آہستہ کریں',
      },
      {
        en: 'Both Al-Fatihah alone and Al-Fatihah + short Surah are authentically valid',
        ur: 'صرف الفاتحہ یا الفاتحہ کے ساتھ مختصر سورت دونوں درست ہیں',
      },
    ],
    animationId: 'janaza_takbeer_1_qiyam',
    animationLabelEn: '1st Takbeer (Raf‘ al-Yadayn) -> Folding Hands for Al-Fatihah',
    animationLabelUr: 'پہلی تکبیر (رفع الیدین) -> ہاتھ باندھ کر سورۃ الفاتحہ پڑھنا',
    supplicationCards: [
      {
        id: 'janaza-fatihah',
        labelEn: 'Recite Silently After 1st Takbeer: Surah Al-Fatihah',
        labelUr: 'پہلی تکبیر کے بعد آہستہ تلاوت: سورۃ الفاتحہ',
        arabic:
          'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ ۝ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ ۝ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ ۝ مَـٰلِكِ يَوْمِ ٱلدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ۝ صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ ۝',
        transliteration:
          'Bismillāhir-Raḥmānir-Raḥīm, Al-ḥamdu lillāhi Rabbil-‘ālamīn, Ar-Raḥmānir-Raḥīm, Māliki yawmid-dīn, Iyyāka na‘budu wa iyyāka nasta‘īn, Ihdinaṣ-ṣirāṭal-mustaqīm, Ṣirāṭalladhīna an‘amta ‘alayhim ghayril-maghḍūbi ‘alayhim wa laḍ-ḍāllīn.',
        translationEn:
          'In the name of Allah, the Entirely Merciful, the Especially Merciful. All praise is due to Allah, Lord of the worlds... Guide us to the straight path...',
        translationUr:
          'اللہ کے نام سے شروع جو نہایت مہربان رحم والا ہے۔ سب تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا رب ہے... ہمیں سیدھے راستے کی ہدایت عطا فرما...',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '1335',
          grade: 'Sahih',
          noteEn: 'Ibn ‘Abbasؓ prayed Janazah with Al-Fatihah and stated: "Know that it is Sunnah."',
          noteUr: 'حضرت ابن عباسؓ نے جنازے میں الفاتحہ پڑھی اور فرمایا: جان لو کہ یہ سنت ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1335',
        grade: 'Sahih',
        noteEn: 'Reciting Surah Al-Fatihah in Namaz-e-Janaza is explicitly confirmed as Sunnah.',
        noteUr: 'نمازِ جنازہ میں سورۃ الفاتحہ پڑھنا صراحتاً سنت ہے۔',
      },
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1987',
        grade: 'Sahih',
        noteEn: 'Narrates reciting Al-Fatihah and a short Surah after 1st Takbeer.',
        noteUr: 'پہلی تکبیر کے بعد الفاتحہ اور ایک سورت کا بیان۔',
      },
    ],
    scholarlyNoteEn:
      'Two polite scholarly details exist here: (1) Hand-raising: Ibn ‘Umarؓ, Shafi‘i, Hanbali, and Ahl al-Hadith raise their hands on ALL 4 Takbeers; Hanafi and Maliki schools raise hands ONLY on the 1st Takbeer and keep hands folded on Takbeers 2–4. (2) Recitation after 1st Takbeer: Sahih al-Bukhari 1335 explicitly confirms Al-Fatihah (Shafi‘i/Hanbali/Ahl al-Hadith consider it mandatory/Sunnah), whereas Hanafi practice recites Thana (Subhanaka Allahumma with "wa jalla thana’uka") and treats Al-Fatihah as praise only if intended as Dua. Knowing both helps every Muslim pray smoothly.',
    scholarlyNoteUr:
      'یہاں دو فقہی اختلافات کی وضاحت ضروری ہے: (1) رفع الیدین: ابن عمرؓ اور شافعی/حنبلی/اہلِ حدیث تمام 4 تکبیروں میں ہاتھ اٹھاتے ہیں، جبکہ احناف و مالکیہ صرف پہلی تکبیر میں ہاتھ اٹھا کر باقی تکبیروں پر ہاتھ باندھے رکھتے ہیں۔ (2) پہلی تکبیر کے بعد: صحیح بخاری 1335 سے سورۃ الفاتحہ کا سنت ہونا صراحتاً ثابت ہے؛ جبکہ احناف ثنا (سبحانک اللہم...) پڑھتے ہیں اور الفاتحہ صرف دعا کی نیت سے جائز سمجھتے ہیں۔',
  },
  {
    id: 'janaza-step-5-takbeer-2-durood',
    stepNumber: 5,
    sectionKey: 'janaza-takbeers',
    sectionEn: 'Takbeer 2 of 4',
    sectionUr: 'دوسری تکبیر (2 از 4)',
    titleEn: '2nd Takbeer: Send Blessings (Durood-e-Ibrahimi)',
    titleUr: 'دوسری تکبیر: درودِ ابراہیمی پڑھنا',
    summaryEn:
      'Say the 2nd "Allāhu Akbar" while remaining standing (raising hands if following Raf‘ al-Yadayn across Takbeers, or keeping hands folded), then silently recite Durood-e-Ibrahimi upon the Prophet ﷺ.',
    summaryUr:
      'کھڑے ہی کھڑے دوسری بار «اللہ اکبر» کہیں (چاروں تکبیروں پر رفع الیدین کرنے والے ہاتھ اٹھائیں، ورنہ بندھے رہنے دیں) اور خاموشی سے نبی ﷺ پر درودِ ابراہیمی پڑھیں۔',
    whatToDoEn: [
      'After the Imam says the 2nd "Allāhu Akbar" (or when you say it), raise your hands cleanly to shoulder/ear height and re-fold them (or remain folded if following the 1st-only view).',
      'Remain upright and silent outward; silently recite the complete Durood-e-Ibrahimi just as in daily Tashahhud.',
      'Do NOT bow or look at your phone or surroundings.',
    ],
    whatToDoUr: [
      'امام کی دوسری تکبیر پر «اللہ اکبر» کہیں (مسنون عمل کے مطابق ہاتھ اٹھائیں یا بندھے رہنے دیں)۔',
      'بالکل سیدھے کھڑے رہ کر دل و زبان سے آہستہ مکمل درودِ ابراہیمی پڑھیں۔',
      'نہ جھکیں اور نہ ادھر اُدھر دیکھیں۔',
    ],
    postureChecklist: [
      {
        en: 'Stay standing throughout — hands folded right over left',
        ur: 'پوری طرح کھڑے رہیں اور ہاتھ سینے پر بندھے رہیں',
      },
      {
        en: 'Recite the exact authentic Durood-e-Ibrahimi silently',
        ur: 'درودِ ابراہیمی خاموشی اور عقیدت کے ساتھ پڑھیں',
      },
    ],
    animationId: 'janaza_takbeer_2_durood',
    animationLabelEn: '2nd Takbeer -> Remaining Upright for Durood-e-Ibrahimi',
    animationLabelUr: 'دوسری تکبیر -> کھڑے ہو کر درودِ ابراہیمی پڑھنا',
    supplicationCards: [
      {
        id: 'janaza-durood',
        labelEn: 'Recite Silently After 2nd Takbeer: Durood-e-Ibrahimi',
        labelUr: 'دوسری تکبیر کے بعد: درودِ ابراہیمی',
        arabic:
          'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        transliteration:
          'Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallayta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm innaka Ḥamīdum-Majīd. Allāhumma bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm innaka Ḥamīdum-Majīd.',
        translationEn:
          'O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; verily You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; verily You are Praiseworthy, Glorious.',
        translationUr:
          'اے اللہ! رحمت نازل فرما محمد ﷺ پر اور آلِ محمد پر، جیسا کہ تو نے رحمت نازل فرمائی ابراہیمؑ پر اور آلِ ابراہیمؑ پر، بے شک تو قابلِ تعریف و بزرگی والا ہے۔ اے اللہ! برکت عطا فرما محمد ﷺ پر اور آلِ محمد پر، جیسا کہ تو نے برکت عطا فرمائی ابراہیمؑ پر اور آلِ ابراہیمؑ پر، بے شک تو قابلِ تعریف و بزرگی والا ہے۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '3370',
          grade: 'Sahih',
          noteEn: 'Authentic Prophetic Durood; Sunnah placement after 2nd Takbeer recorded via Abu Umamahؓ in Sunan al-Bayhaqi (Sahih chain).',
          noteUr: 'صحیح بخاری 3370 میں درود کے الفاظ اور بیہقی میں دوسری تکبیر کے بعد پڑھنے کا صحیح ثبوت۔',
        },
      },
    ],
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '3370',
        grade: 'Sahih',
        noteEn: 'Complete wording of Durood-e-Ibrahimi taught by the Prophet ﷺ.',
        noteUr: 'نبی ﷺ کا سکھایا ہوا مکمل درودِ ابراہیمی۔',
      },
      {
        book: 'Sunan al-Bayhaqi (as-Sunan al-Kubra)',
        reference: '4:39 (Abu Umamahؓ)',
        grade: 'Sahih',
        noteEn: 'Confirms reciting Durood after the 2nd Takbeer as established Sunnah.',
        noteUr: 'دوسری تکبیر کے بعد درود پڑھنے کی صحیح روایت۔',
      },
    ],
  },
  {
    id: 'janaza-step-6-takbeer-3-adult-dua',
    stepNumber: 6,
    sectionKey: 'janaza-takbeers',
    sectionEn: 'Takbeer 3 of 4 · Adult',
    sectionUr: 'تیسری تکبیر · بالغ میت',
    titleEn: '3rd Takbeer: Sincere Dua for the Deceased (Adult Male & Female)',
    titleUr: 'تیسری تکبیر: میت (بالغ مرد یا عورت) کے لیے مغفرت کی دعا',
    summaryEn:
      'Say the 3rd "Allāhu Akbar" while standing and dedicate heartfelt Prophetic Dua for the deceased’s forgiveness, mercy, spacious grave, and protection from the Fire.',
    summaryUr:
      'کھڑے ہو کر تیسری بار «اللہ اکبر» کہیں اور دل کی گہرائیوں سے میت کی مغفرت، رحمت، قبر کی کشادگی اور عذاب سے نجات کی مسنون دعائیں پڑھیں۔',
    whatToDoEn: [
      'Say the 3rd "Allāhu Akbar" while standing straight (raising hands cleanly if practicing all-4-Takbeer Raf‘ al-Yadayn).',
      'Recite silently the comprehensive Prophetic Dua below ("Allāhummagh-fir liḥayyinā wa mayyitinā..." and/or "Allāhummagh-fir lahu warḥamhu...").',
      'For a female deceased: change masculine pronouns "lahu / warḥamhu / ‘anhu" to feminine **"lahā / warḥamhā / ‘anhā"**, and for multiple bodies use **"lahum / lahumā"**.',
      'Speak from the heart with sincerity — the Prophet ﷺ instructed: "When you pray over the deceased, make your supplication purely sincere for them."',
    ],
    whatToDoUr: [
      'کھڑے ہی کھڑے تیسری بار «اللہ اکبر» کہیں (چاروں تکبیروں پر ہاتھ اٹھانے والے رفع الیدین کریں)۔',
      'نیچے دی گئی مسنون دعائیں آہستہ اور خلوصِ دل سے پڑھیں۔',
      'اگر میت عورت ہو تو «لهُ / وارحمهُ / عنهُ» کی جگہ مؤنث صیغہ **«لها / وارحمها / عنها»** پڑھیں، اور زیادہ میتوں کے لیے **«لهم»** استعمال کریں۔',
      'انتہائی خلوص سے دعا کریں؛ نبی ﷺ نے فرمایا: جب میت کا جنازہ پڑھو تو اس کے لیے خالص دل سے دعا کرو۔',
    ],
    postureChecklist: [
      {
        en: 'Keep standing calmly; do not lift separate hands outward in Dua unless briefly folding or holding softly',
        ur: 'قیام کی حالت برقرار رکھیں اور خاموشی سے دل لگا کر دعا پڑھیں',
      },
      {
        en: 'Adjust male (-hu) / female (-ha) pronouns when reciting the specific Dua in Sahih Muslim 963a',
        ur: 'صحیح مسلم کی دعا میں مرد (-ہُ) اور عورت (-ہا) کے صیغے کا خیال رکھیں',
      },
    ],
    animationId: 'janaza_takbeer_3_dua',
    animationLabelEn: '3rd Takbeer -> Humble Standing Supplication for the Deceased',
    animationLabelUr: 'تیسری تکبیر -> کھڑے ہو کر میت کے لیے عاجزانہ دعا',
    supplicationCards: [
      {
        id: 'janaza-dua-comprehensive',
        labelEn: 'Universal Janazah Dua (Covers Men, Women & Children)',
        labelUr: 'جامع جنازہ دعا (مرد، عورت اور بچوں سب کے لیے)',
        arabic:
          'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ، اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ وَلَا تُضِلَّنَا بَعْدَهُ',
        transliteration:
          'Allāhummagh-fir liḥayyinā wa mayyitinā, wa shāhidinā wa ghā’ibinā, wa ṣaghīrinā wa kabīrinā, wa dhakarinā wa unthānā. Allāhumma man aḥyaytahu minnā fa-aḥyihi ‘alal-Islām, wa man tawaffaytahu minnā fa-tawaffahu ‘alal-īmān. Allāhumma lā taḥrimnā ajrahu wa lā tuḍillanā ba‘dah.',
        translationEn:
          'O Allah, forgive our living and our dead, those present and those absent, our young and our old, our males and our females. O Allah, whomever among us You keep alive, let him live upon Islam, and whomever among us You take in death, take him upon faith. O Allah, do not deprive us of his reward and do not let us go astray after him.',
        translationUr:
          'اے اللہ! ہمارے زندہ اور فوت شدگان، حاضر اور غائب، چھوٹے اور بڑے، اور مرد اور عورت سب کی مغفرت فرما۔ اے اللہ! ہم میں سے جسے تو زندہ رکھے اسے اسلام پر زندہ رکھ، اور جسے تو وفات دے اسے ایمان پر وفات دے۔ اے اللہ! ہمیں اس کے اجر سے محروم نہ فرما اور اس کے بعد ہمیں گمراہ نہ ہونے دے۔',
        reference: {
          book: 'Sunan Abi Dawud',
          reference: '3201',
          grade: 'Sahih',
          noteEn: 'Also recorded in Jami‘ at-Tirmidhi 1024 & Sunan Ibn Majah 1498 (change ajrahu/ba‘dah to ajrahā/ba‘dahā for a female).',
          noteUr: 'سنن ابی داؤد 3201، ترمذی 1024 اور ابن ماجہ 1498 میں صحیح؛ عورت کے لیے اجرھا/بعدھا کہیں۔',
        },
      },
      {
        id: 'janaza-dua-muslim-963',
        labelEn: 'Prophetic Dua for the Deceased (Adjust -hu to -ha for Female)',
        labelUr: 'میت کے لیے مسنون نبوی دعا (عورت کے لیے «لهُ» کو «لها» پڑھیں)',
        arabic:
          'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ، وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ، وَأَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ',
        transliteration:
          'Allāhummagh-fir lahu warḥamhu wa ‘āfihi wa‘fu ‘anhu, wa akrim nuzulahu, wa wassi‘ mudkhalahu, waghsilhu bil-mā’i wath-thalji wal-barad, wa naqqihi minal-khaṭāyā kamā naqqaytath-thawbal-abyaḍa minad-danas, wa abdilhu dāran khayran min dārih, wa ahlan khayran min ahlih, wa zawjan khayran min zawjih, wa adkhilhul-Jannah, wa a‘idh-hu min ‘adhābil-qabri wa ‘adhābin-Nār.',
        translationEn:
          'O Allah, forgive him, have mercy on him, grant him well-being and pardon him; make his reception honorable and widen his entrance (grave); wash him with water, snow, and hail; cleanse him of sins as a white garment is cleansed from filth; grant him an abode better than his abode, family better than his family, and spouse better than his spouse; admit him into Paradise and protect him from the punishment of the grave and the Fire.',
        translationUr:
          'اے اللہ! اسے بخش دے اور اس پر رحم فرما، اسے عافیت دے اور اس سے درگزر فرما، اس کی مہمانی عزت والی فرما اور اس کی قبر کشادہ کر دے، اسے پانی، برف اور اولوں سے دھو دے اور خطاؤں سے یوں صاف کر دے جیسے سفید کپڑا میل کچیل سے صاف کیا جاتا ہے۔ اسے اس کے گھر سے بہتر گھر، گھر والوں سے بہتر ساتھی اور جنت میں داخل فرما، اور اسے قبر و جہنم کے عذاب سے بچا۔',
        reference: {
          book: 'Sahih Muslim',
          reference: '963a',
          grade: 'Sahih',
          noteEn: '‘Awf ibn Malikؓ said: I wished I had been that deceased person because of how sincerely the Prophet ﷺ prayed for him.',
          noteUr: 'عوف بن مالکؓ فرماتے ہیں کہ نبی ﷺ کی اتنی پیاری دعا سن کر میرا دل چاہا کہ کاش یہ میت میں ہوتا۔',
        },
      },
    ],
    references: [
      {
        book: 'Sahih Muslim',
        reference: '963a',
        grade: 'Sahih',
        noteEn: 'Authentic Prophetic supplication over the deceased.',
        noteUr: 'میت کے لیے نبی ﷺ کی مشہور صحیح دعا۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '3201',
        grade: 'Sahih',
        noteEn: 'Comprehensive funeral Dua (for living, deceased, young, old, male, female).',
        noteUr: 'تمام مسلمانوں اور میت کے لیے جامع دعا۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '3199',
        grade: 'Hasan',
        noteEn: 'Command to supplicate with pure sincerity for the deceased.',
        noteUr: 'میت کے لیے خلوصِ نیت سے دعا کرنے کا حکم۔',
      },
    ],
  },
  {
    id: 'janaza-step-7-child-dua',
    stepNumber: 7,
    sectionKey: 'janaza-takbeers',
    sectionEn: 'Takbeer 3 · Child Deceased',
    sectionUr: 'تیسری تکبیر · بچے کا جنازہ',
    titleEn: 'Special Case: Dua When Praying Over a Child',
    titleUr: 'خصوصی صورت: نابالغ بچے یا بچی کے جنازے کی دعا',
    summaryEn:
      'Children who pass away before puberty are sinless; therefore, instead of asking forgiveness for their sins, we pray for the parents’ forgiveness and mercy, and ask Allah to make the child a forerunner of reward for them.',
    summaryUr:
      'نابالغ بچے گناہوں سے معصوم ہوتے ہیں؛ اس لیے ان کے جنازے میں ان کے گناہوں کی معافی کے بجائے والدین کی بخشش و رحمت کی دعا کی جاتی ہے اور دعا کی جاتی ہے کہ اللہ بچے کو والدین کے لیے پیش رو اور باعثِ اجر بنائے۔',
    whatToDoEn: [
      'Recite the universal opening ("Allāhummagh-fir liḥayyinā wa mayyitinā... wa ṣaghīrinā..." from Sunan Abi Dawud 3201), which explicitly asks blessing for our young.',
      'For the child specifically, pray for the **parents** as taught in Sunan Abi Dawud 3180 ("make him/her a forerunner and reward for his parents, and forgive & have mercy on them").',
      'You may also recite the well-known Companion supplication recorded in Sahih al-Bukhari’s chapter heading ("Allāhummaj-‘alhu lanā faraṭan wa salafan wa ajrā") — changing "-hu" to "-hā" for a baby girl.',
    ],
    whatToDoUr: [
      'جامع دعا «اللهم اغفر لحينا وميتنا... وصغيرنا وكبيرنا...» پڑھیں جو بچوں کو بھی شامل کرتی ہے۔',
      'بچے کے لیے خصوصاً اس کے **والدین** کی مغفرت و رحمت اور اجر کی دعا کریں (سنن ابی داؤد 3180 کے مطابق)۔',
      'صحیح بخاری میں صحابہ و تابعین سے مروی مشہور دعا «اللهم اجعله لنا فرطاً وسلفاً وأجراً» پڑھیں (بچی کے لیے «اجعلها» کہیں)۔',
    ],
    postureChecklist: [
      {
        en: 'Do NOT ask Allah to forgive sins of a sinless pre-pubescent child; pray for the parents and for the child’s intercession/reward',
        ur: 'معصوم بچے کے لیے گناہوں کی معافی کے الفاظ کے بجائے والدین کی مغفرت، صبر اور اجر کی دعا کریں',
      },
      {
        en: 'Pray over any baby who cried/breathed at birth; miscarried fetuses beyond 4 months (120 days) are also prayed over per Sunan Abi Dawud 3180',
        ur: 'پیدائش کے بعد سانس لینے والے بچے اور 4 ماہ (روح پھونکے جانے) کے بعد سقط شدہ بچے کا جنازہ بھی پڑھا جاتا ہے',
      },
    ],
    animationId: 'janaza_child_dua_stand',
    animationLabelEn: 'Standing Humble Dua for a Departed Child & Mercy for Parents',
    animationLabelUr: 'نابالغ بچے کے لیے اجر اور والدین کے لیے رحمت کی دعا',
    supplicationCards: [
      {
        id: 'janaza-dua-child-bukhari',
        labelEn: 'Child Janazah Dua Recorded in Sahih al-Bukhari & Sunan Abi Dawud 3180',
        labelUr: 'بچے کے جنازے کی مسنون دعا (صحیح بخاری / ابی داؤد 3180)',
        arabic:
          'اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا وَسَلَفًا وَأَجْرًا، اللَّهُمَّ ثَقِّلْ بِهِ مَوَازِينَهُمَا، وَأَعْظِمْ بِهِ أُجُورَهُمَا، وَأَلْحِقْهُ بِصَالِحِ الْمُؤْمِنِينَ',
        transliteration:
          'Allāhummaj-‘alhu lanā faraṭan wa salafan wa ajrā. Allāhumma thaqqil bihi mawāzīnahumā, wa a‘ẓim bihi ujūrahumā, wa alḥiq-hu bi-ṣāliḥil-mu’minīn. (Use -hā instead of -hu for a baby girl.)',
        translationEn:
          'O Allah, make him a forerunner, an advance provision, and a source of reward for us. O Allah, make the scales of both parents heavy through him, magnify their rewards, and join him with the righteous believers.',
        translationUr:
          'اے اللہ! اس بچے کو ہمارے لیے پیش رو، ذخیرۂ آخرت اور باعثِ اجر بنا۔ اے اللہ! اس کے ذریعے اس کے والدین کے نیکیوں کے ترازو وزنی فرما، ان کا اجر عظیم کر دے، اور اسے صالح مومنین کے ساتھ ملا دے۔',
        reference: {
          book: 'Sahih al-Bukhari / Sunan Abi Dawud',
          reference: 'Bab Qira\'at Fatiha (al-Hasan) · Abi Dawud 3180',
          grade: 'Hasan Sahih',
          noteEn: 'Short phrase "Allāhummaj-‘alhu lanā faraṭan wa salafan wa ajrā" cited in Bukhari chapter heading; prayer for parents’ forgiveness & mercy in Abi Dawud 3180.',
          noteUr: '«اللهم اجعله لنا فرطاً...» بخاری میں مروی اور والدین کے لیے مغفرت و رحمت کی دعا ابی داؤد 3180 میں صحیح ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sunan Abi Dawud',
        reference: '3180',
        grade: 'Sahih',
        noteEn: '"The miscarried fetus should be prayed over, and supplication should be made for its parents for forgiveness and mercy."',
        noteUr: 'سقط شدہ بچے کا بھی جنازہ پڑھا جائے اور اس کے والدین کے لیے مغفرت و رحمت کی دعا کی جائے۔',
      },
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '1024',
        grade: 'Sahih',
        noteEn: 'Comprehensive funeral Dua includes "wa ṣaghīrinā" (our young ones).',
        noteUr: 'جامع جنازہ دعا میں «وصغيرنا» (ہمارے بچوں) کی دعا شامل ہے۔',
      },
    ],
  },
  {
    id: 'janaza-step-8-takbeer-4-pause',
    stepNumber: 8,
    sectionKey: 'janaza-takbeers',
    sectionEn: 'Takbeer 4 of 4',
    sectionUr: 'چوتھی تکبیر (4 از 4)',
    titleEn: '4th Takbeer: Brief Standing Pause Before Salam',
    titleUr: 'چوتھی تکبیر: سلام سے پہلے مختصر خاموش توقف یا دعا',
    summaryEn:
      'Say the 4th and final "Allāhu Akbar" while remaining upright, pause calmly for a brief moment (or recite a concise Quranic/Prophetic Dua like "Rabbanā ātinā fid-dunyā ḥasanah..."), then prepare for Salam.',
    summaryUr:
      'کھڑے ہی کھڑے چوتھی اور آخری بار «اللہ اکبر» کہیں، مختصر پُرسکون توقف کریں (یا مختصر دعا مثلاً «ربنا آتنا فی الدنیا حسنۃ...» یا «اللهم لا تحرمنا اجره...» پڑھیں) اور سلام کے لیے تیار ہوں۔',
    whatToDoEn: [
      'Say the 4th "Allāhu Akbar" following the Imam (raising hands gently if practicing all-4-Takbeer Raf‘ al-Yadayn, or remaining calm).',
      'Lower arms smoothly alongside your torso (or remain folded calmly until Salam — both are practiced by scholars).',
      'Wait briefly in peaceful silence — no extra Al-Fatihah, no Ruku, and no Sajdah.',
    ],
    whatToDoUr: [
      'امام کی چوتھی تکبیر پر «اللہ اکبر» کہیں (چاروں تکبیروں پر ہاتھ اٹھانے والے رفع الیدین کریں)۔',
      'اب ہاتھ پہلو میں چھوڑ دیں (یا سلام تک بندھے رہنے دیں، دونوں فقہاء کے ہاں درست ہیں)۔',
      'مختصر لمحہ خاموش دعا یا توقف کے ساتھ انتظار کریں — نہ کوئی رکوع ہے اور نہ سجدہ۔',
    ],
    postureChecklist: [
      {
        en: 'Stay standing after 4th Takbeer — never turn Salam immediately mid-Takbeer without a brief pause',
        ur: 'چوتھی تکبیر کے فوراً بعد مختصر توقف کریں، پھر سلام پھیریں',
      },
      {
        en: 'Keep gaze lowered calmly until the Imam initiates Salam',
        ur: 'امام کے سلام شروع کرنے تک نگاہ نیچے اور جسم پرسکون رکھیں',
      },
    ],
    animationId: 'janaza_takbeer_4_pause',
    animationLabelEn: '4th Takbeer -> Brief Standing Silent Pause Before Salam',
    animationLabelUr: 'چوتھی تکبیر -> سلام سے قبل کھڑے کھڑے مختصر توقف',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1334',
        grade: 'Sahih',
        noteEn: 'Prayer concludes after the 4th Takbeer.',
        noteUr: 'چوتھی تکبیر کے بعد نماز اختتام پذیر ہوتی ہے۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '3199',
        grade: 'Hasan',
        noteEn: 'Calmly brief pause / concise Dua after 4th Takbeer before Salam (Ibn Abi Awfa & companions).',
        noteUr: 'چوتھی تکبیر کے بعد مختصر دعا یا توقف اور پھر سلام۔',
      },
    ],
  },
  {
    id: 'janaza-step-9-standing-salam',
    stepNumber: 9,
    sectionKey: 'janaza-close',
    sectionEn: 'Standing Salam',
    sectionUr: 'کھڑے کھڑے سلام',
    titleEn: 'Conclude Standing With Salam (One Right vs Both Sides)',
    titleUr: 'کھڑے ہو کر سلام پھیرنا (صرف دائیں یا دونوں طرف)',
    summaryEn:
      'End Namaz-e-Janaza while STILL STANDING upright — never sit down for Salam. Authentic reports preserve two valid closing styles: one single Salam to the right (commonly practiced in Hadith demonstrations) OR two Salams to right and left.',
    summaryUr:
      'نمازِ جنازہ کھڑے کھڑے ہی سلام پھیر کر ختم کی جاتی ہے — سلام کے لیے بیٹھنا نہیں ہوتا۔ احادیث و آثار میں دونوں طرح سے سلام ثابت ہے: صرف دائیں جانب ایک سلام، یا دائیں و بائیں دونوں جانب سلام۔',
    whatToDoEn: [
      'Remain standing upright with arms relaxed at your sides (do NOT kneel or sit on the floor).',
      'If your Imam gives ONE Salam (widely demonstrated in Sunnah): turn your head calmly to the right saying "As-Salāmu ‘alaykum wa raḥmatullāh".',
      'If your Imam gives TWO Salams (right and left): follow the Imam by turning right saying "As-Salāmu ‘alaykum wa raḥmatullāh", then turning left saying "As-Salāmu ‘alaykum wa raḥmatullāh".',
      'Once Salam finishes, Namaz-e-Janaza is complete; observe respectful quiet until instructed regarding burial or collective movement.',
    ],
    whatToDoUr: [
      'بالکل سیدھے کھڑے رہیں، ہاتھ پہلو میں رہیں (سلام کے لیے زمین پر نہ بیٹھیں)۔',
      'اگر امام ایک سلام پھیرے: تو صرف دائیں جانب چہرہ پھیر کر «السلام عليكم ورحمة الله» کہیں۔',
      'اگر امام دونوں طرف سلام پھیرے: تو امام کی پیروی میں پہلے دائیں اور پھر بائیں «السلام عليكم ورحمة الله» کہیں۔',
      'سلام کے ساتھ نمازِ جنازہ مکمل ہو گئی؛ میت اٹھائے جانے تک وقار اور خاموشی برقرار رکھیں۔',
    ],
    postureChecklist: [
      {
        en: 'Always keep BOTH feet planted standing during Salam — never sit down',
        ur: 'سلام کے دوران ہمیشہ کھڑے رہیں، ہرگز بیٹھیں نہیں',
      },
      {
        en: 'Follow your local congregational Imam smoothly whether he ends with 1 Salam or 2 Salams',
        ur: 'باجماعت جنازے میں امام کے مطابق ایک یا دو سلام پھیریں',
      },
    ],
    animationId: 'janaza_standing_salam_both',
    animationLabelEn: 'Concluding Namaz-e-Janaza Standing · Turning Head for Salam',
    animationLabelUr: 'کھڑے کھڑے نمازِ جنازہ کا سلام پھیرنا',
    methodVariants: {
      headingEn: 'Verified Ways of Concluding Janazah Salam (While Standing)',
      headingUr: 'جنازے میں کھڑے سلام پھیرنے کے مستند طریقے',
      items: [
        {
          badge: '1 Salam (Right)',
          titleEn: 'Single Standing Salam to the Right',
          titleUr: 'صرف دائیں جانب ایک سلام',
          detailEn:
            'Turn once to the right saying "As-Salāmu ‘alaykum wa raḥmatullāh". Practiced by Companions including ‘Ali, Ibn ‘Umar, Ibn ‘Abbas, and Abu Hurayrahؓ.',
          detailUr:
            'دائیں طرف چہرہ پھیر کر ایک سلام کہنا — حضرت علی، ابن عمر، ابن عباس اور ابوہریرہؓ سے ثابت ہے۔',
          referenceEn: 'Sunan al-Bayhaqi (4:43) · Mustadrak al-Hakim (Sahih via Companions)',
          grade: 'Sahih',
        },
        {
          badge: '2 Salams (Right & Left)',
          titleEn: 'Standing Salam Right & Then Left',
          titleUr: 'دائیں اور بائیں دونوں طرف سلام',
          detailEn:
            'Turn right saying Salam, then turn left saying Salam, matching regular prayer closure (practiced by Hanafi, Shafi‘i & narrated via Ibn Mas‘udؓ).',
          detailUr:
            'عام نمازوں کی طرح پہلے دائیں اور پھر بائیں طرف سلام پھیرنا (حنفی، شافعی اور ابن مسعودؓ سے مروی)۔',
          referenceEn: 'Sunan Abi Dawud (via Ibn Mas‘udؓ, Hasan/Sahih scholarly grading)',
          grade: 'Hasan',
        },
      ],
    },
    references: [
      {
        book: 'Sunan al-Bayhaqi (as-Sunan al-Kubra)',
        reference: '4:43 (Ibn ‘Umar / Abu Hurayrahؓ)',
        grade: 'Sahih',
        noteEn: 'Establishes one standing Salam to the right in Janazah.',
        noteUr: 'جنازے میں دائیں طرف ایک سلام کا صحیح ثبوت۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '3199',
        grade: 'Hasan',
        noteEn: 'Standing conclusion following the 4th Takbeer.',
        noteUr: 'چوتھی تکبیر کے بعد کھڑے رہ کر اختتام۔',
      },
    ],
  },
  {
    id: 'janaza-step-10-masbooq-etiquette',
    stepNumber: 10,
    sectionKey: 'janaza-close',
    sectionEn: 'Latecomers & Etiquette',
    sectionUr: 'مسبوق اور آدابِ جنازہ',
    titleEn: 'If You Join Late (Masbooq) & Respectful Burial Etiquette',
    titleUr: 'دیر سے شامل ہونے والے (مسبوق) کا حکم اور آدابِ جنازہ',
    summaryEn:
      'If you arrive after the Imam has already started Takbeers, join immediately on your first Takbeer and follow the Imam. When the Imam finishes with Salam, quickly complete your missed Takbeers with brief Duas before the bier is lifted.',
    summaryUr:
      'اگر آپ اس وقت پہنچیں جب امام کچھ تکبیریں کہہ چکا ہو، تو فوراً «اللہ اکبر» کہہ کر شریک ہو جائیں اور امام کے ساتھ چلیں۔ امام کے سلام پھیرنے کے بعد میت اٹھائے جانے سے پہلے جلدی اپنی رہ جانے والی تکبیریں مختصر دعا کے ساتھ مکمل کر لیں۔',
    whatToDoEn: [
      'Join right away: say "Allāhu Akbar" to enter the prayer as soon as you reach the row — do not wait around idle.',
      'Recite Al-Fatihah / Durood / Dua corresponding smoothly to whichever Takbeer the Imam is currently in.',
      'After the Imam says Salam: if you missed 1 or 2 Takbeers and the bier is still in front of you, stand and say your missed Takbeer(s) swiftly with brief Dua, then end with Salam.',
      'If bearers begin lifting the bier immediately, end quietly with Salam right away so you do not pray toward an empty space.',
      'Avoid raising voices, taking photos/videos of the deceased or grieving family, or lingering needlessly; hasten respectfully to burial.',
    ],
    whatToDoUr: [
      'صف میں پہنچتے ہی انتظار کیے بغیر فوراً «اللہ اکبر» کہہ کر نماز میں شامل ہو جائیں۔',
      'امام جس تکبیر پر ہو اس کے مطابق تلاوت یا دعا میں شریک ہو جائیں۔',
      'امام کے سلام پھیرنے کے بعد اگر جنازہ ابھی رکھا ہو تو اپنی رہ جانے والی تکبیریں مختصر دعا کے ساتھ جلدی پوری کر کے سلام پھیر لیں۔',
      'اگر میت فوراً اٹھا لی جائے تو ساتھ ہی سلام پھیر کر نماز ختم کر لیں۔',
      'شور و غل، میت یا غمزدہ خاندان کی تصاویر/ویڈیوز بنانے سے گریز کریں اور احترام کے ساتھ تدفین کی طرف چلیں۔',
    ],
    postureChecklist: [
      {
        en: 'Enter immediately with Takbeer-e-Tahreema; make up missed Takbeers only before bier is lifted',
        ur: 'فوراً تکبیر کہہ کر شریک ہوں؛ رہ جانے والی تکبیریں میت اٹھنے سے پہلے مکمل کریں',
      },
      {
        en: 'Maintain solemn dignity — zero Ruku/Sajdah at any stage',
        ur: 'مکمل وقار برقرار رکھیں — کسی مرحلے پر رکوع یا سجدہ نہیں',
      },
    ],
    animationId: 'janaza_etiquette_stand',
    animationLabelEn: 'Latecomer Takbeer Entry & Calm Respectful Standing Conclusion',
    animationLabelUr: 'مسبوق کی تکبیر کے ساتھ شمولیت اور باادب اختتام',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1315',
        grade: 'Sahih',
        noteEn: '"Hasten with the funeral bier; if it is righteous you send it forward to good..."',
        noteUr: '«جنازہ لے جانے میں جلدی کرو؛ اگر وہ نیک ہے تو تم اسے بھلائی کی طرف آگے بڑھاتے ہو۔»',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '636',
        grade: 'Sahih',
        noteEn: 'General Sunnah principle: pray whatever portion you catch with the Imam and complete what you missed.',
        noteUr: 'عمومی نبوی اصول: امام کے ساتھ جو حصہ پا لو وہ پڑھو اور جو رہ جائے اسے پورا کرو۔',
      },
    ],
  },
];
