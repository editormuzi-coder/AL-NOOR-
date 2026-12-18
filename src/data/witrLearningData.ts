import type { ExtendedSalahStep } from './extraNamazTypes';

export const WITR_STEPS: ExtendedSalahStep[] = [
  {
    id: 'witr-step-1-virtue-time',
    stepNumber: 1,
    sectionKey: 'witr-prep',
    sectionEn: 'Overview & Timing',
    sectionUr: 'تعارف اور وقت',
    titleEn: 'What Is Witr & When to Pray It',
    titleUr: 'نمازِ وتر کی اہمیت اور صحیح وقت',
    summaryEn:
      'Witr (meaning "odd number") is the strongly emphasized Sunnah Muakkadah night prayer that seals your nightly worship. It can be prayed any time after Isha until the true dawn (Fajr).',
    summaryUr:
      'وتر (جس کے معنی "طاق عدد" ہیں) ایک نہایت اہم مسنون نماز ہے جو رات کی عبادت کا اختتام طاق رکعت پر کرتی ہے۔ اس کا وقت نمازِ عشاء کے بعد سے فجر (صبح صادق) تک رہتا ہے۔',
    whatToDoEn: [
      'Understand that Witr completes your night prayers with an odd count (1, 3, 5, 7, or 9 Rak‘ahs).',
      'If you fear you will not wake up before Fajr, pray Witr right after Isha (before sleeping).',
      'If you reliably wake up for Tahajjud, delay Witr so it becomes the very last prayer of your night.',
      'Ensure you are in Wudu, wearing clean modest clothes, and standing on a clean place.',
    ],
    whatToDoUr: [
      'سمجھیں کہ وتر رات کی نمازوں کو طاق عدد (1، 3، 5، 7 یا 9 رکعت) پر مکمل کرنے والی نماز ہے۔',
      'اگر فجر سے پہلے جاگنے کا یقین نہ ہو تو سونے سے پہلے عشاء کے فوراً بعد وتر پڑھ لیں۔',
      'اگر تہجد کے لیے جاگنے کا معمول ہو تو وتر کو رات کے آخری حصے تک مؤخر کر کے سب سے آخر میں پڑھیں۔',
      'باوضو ہوں، پاک لباس پہنیں اور پاک جگہ پر کھڑے ہوں۔',
    ],
    postureChecklist: [
      {
        en: 'Valid only after praying Isha, before Fajr enters',
        ur: 'وتر کا وقت عشاء پڑھنے کے بعد شروع ہوتا ہے اور طلوعِ فجر سے پہلے تک رہتا ہے',
      },
      {
        en: 'Full Taharah (Wudu), clean attire, and Satr covered',
        ur: 'مکمل طہارت (وضو)، پاک لباس اور ستر کا ڈھکا ہونا ضروری ہے',
      },
    ],
    animationId: 'stand_calm',
    animationLabelEn: 'Calm Readiness · Standing Before Night Prayer',
    animationLabelUr: 'پُرسکون تیاری · رات کی نماز کے لیے کھڑا ہونا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '998',
        grade: 'Sahih',
        noteEn: '"Make Witr your last prayer at night."',
        noteUr: '«اپنی رات کی آخری نماز وتر کو بناؤ۔»',
      },
      {
        book: 'Sahih Muslim',
        reference: '754a',
        grade: 'Sahih',
        noteEn: 'Witr may be prayed at the start, middle, or end of the night.',
        noteUr: 'وتر رات کے شروع، درمیان یا آخر میں پڑھی جا سکتی ہے۔',
      },
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '452',
        grade: 'Sahih',
        noteEn: 'Allah is Witr (Odd/One) and loves Witr — emphasis on never leaving Witr.',
        noteUr: 'اللہ وتر (یکتا) ہے اور وتر کو پسند فرماتا ہے۔',
      },
    ],
    scholarlyNoteEn:
      'Hanafi jurists classify Witr as Wajib (obligatory), while the majority (Maliki, Shafi‘i, Hanbali, and Ahl al-Hadith) classify it as Sunnah Muakkadah (strongly emphasized Sunnah) based on authentic reports that the five daily prayers alone are Fard. In practice, every scholar agrees a Muslim should never neglect Witr regularly.',
    scholarlyNoteUr:
      'فقہ حنفی میں وتر کو واجب کہا جاتا ہے جبکہ جمہور علماء (مالکی، شافعی، حنبلی اور اہلِ حدیث) صحیح احادیث کی روشنی میں اسے سنتِ مؤکدہ قرار دیتے ہیں کیونکہ فرض نمازیں پانچ ہیں۔ عمل میں سب متفق ہیں کہ وتر کی پابندی کرنی چاہیے۔',
  },
  {
    id: 'witr-step-2-qiblah-niyyah',
    stepNumber: 2,
    sectionKey: 'witr-prep',
    sectionEn: 'Qiblah & Intention',
    sectionUr: 'قبلہ رُخ اور نیت',
    titleEn: 'Face Qiblah & Form Heart Intention (Niyyah)',
    titleUr: 'قبلہ رُخ ہونا اور دل میں نیت کرنا',
    summaryEn:
      'Stand calmly facing the Qiblah with feet comfortably shoulder-width apart and intend Witr sincerely in your heart without uttering any fixed verbal formula.',
    summaryUr:
      'قبلہ رُخ پُرسکون کھڑے ہوں، پاؤں مناسب فاصلے پر رکھیں اور زبان سے الفاظ ادا کیے بغیر صرف دل میں وتر پڑھنے کا پختہ ارادہ (نیت) کریں۔',
    whatToDoEn: [
      'Face the Qiblah direction calmly and fix your gaze on the spot of Sajdah.',
      'Intend in your heart: praying 1 Rak‘ah, 2+1 Rak‘ahs, or 3 continuous Rak‘ahs of Witr for Allah.',
      'Do not pronounce scripted Arabic/Urdu Niyyah formulas aloud, as intention is strictly a silent act of the heart.',
    ],
    whatToDoUr: [
      'قبلہ کی طرف رُخ کر کے پُرسکون کھڑے ہوں اور نظر سجدے کی جگہ پر رکھیں۔',
      'دل میں ارادہ کریں کہ آپ اللہ کے لیے وتر کی 1، یا 2+1، یا مسلسل 3 رکعت پڑھ رہے ہیں۔',
      'زبان سے مقررہ الفاظ ادا نہ کریں کیونکہ نیت خالصتاً دل کے ارادے کا نام ہے۔',
    ],
    postureChecklist: [
      {
        en: 'Direction aligned toward the Ka‘bah (Qiblah)',
        ur: 'رُخ بیت اللہ (قبلہ) کی جانب ہو',
      },
      {
        en: 'Silent heart intention choosing your Witr Rak‘ah count',
        ur: 'دل میں وتر کی رکعتوں کا خاموش ارادہ',
      },
    ],
    animationId: 'stand_niyyah',
    animationLabelEn: 'Facing Qiblah & Silent Heart Intention',
    animationLabelUr: 'قبلہ رُخ ہونا اور دل میں نیت کرنا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1',
        grade: 'Sahih',
        noteEn: '"Actions are judged strictly by intentions..."',
        noteUr: '«اعمال کا دارومدار نیتوں پر ہے۔»',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '391',
        grade: 'Sahih',
        noteEn: 'Facing the Qiblah is a foundational condition of valid prayer.',
        noteUr: 'نماز کی صحت کے لیے قبلہ رُخ ہونا بنیادی شرط ہے۔',
      },
    ],
  },
  {
    id: 'witr-step-3-methods-overview',
    stepNumber: 3,
    sectionKey: 'witr-methods',
    sectionEn: 'Authentic Rak‘ah Methods',
    sectionUr: 'وتر کے مسنون طریقے',
    titleEn: 'Choose Your Authentic Witr Method (1, 3, or 2+1)',
    titleUr: 'وتر پڑھنے کے مستند طریقے (1، 3، یا 2+1 رکعت)',
    summaryEn:
      'Authentic Prophetic narrations confirm multiple valid ways to pray Witr. Three core beginner-friendly methods are shown side by side below so you can follow any proven Sunnah method clearly.',
    summaryUr:
      'صحیح احادیث سے وتر پڑھنے کے متعدد مسنون طریقے ثابت ہیں۔ ذیل میں تینوں بنیادی اور مستند طریقے واضح طور پر بیان کیے گئے ہیں تاکہ آپ کسی بھی ثابت شدہ سنت طریقے پر آسانی سے عمل کر سکیں۔',
    whatToDoEn: [
      'Review the three authentic methods below (Method A: 1 Rak‘ah; Method B: 3 Continuous without middle sitting; Method C: 2 + 1 separated with Salam).',
      'Pick one method consistently for your prayer — all three are authentically recorded from the Sunnah.',
      'Follow the matching step instructions on the next two steps for your chosen method, then rejoin the shared Recitation & Qunoot steps.',
    ],
    whatToDoUr: [
      'ذیل میں دیے گئے تینوں مستند طریقے دیکھیں (طریقہ الف: 1 رکعت؛ طریقہ ب: درمیانے قعدے کے بغیر مسلسل 3 رکعت؛ طریقہ ج: سلام کے ساتھ 2+1 رکعت)۔',
      'اپنی نماز کے لیے ان میں سے کوئی ایک ثابت شدہ سنت طریقہ اختیار کریں۔',
      'اگلے دو مراحل میں اپنے منتخب کردہ طریقے کی عملی رہنمائی دیکھیں اور پھر مشترک قراءت و قنوت کے مراحل پر آئیں۔',
    ],
    postureChecklist: [
      {
        en: 'Never pray Witr in an even number (e.g., 2 or 4 alone)',
        ur: 'وتر ہمیشہ طاق عدد میں ہوتا ہے، جفت (2 یا 4) پر ختم نہ کریں',
      },
      {
        en: 'If praying 5, 7, or 9 continuous Rak‘ahs: sit only in the final Rak‘ah (except 9 where you may sit after 8th without Salam, make dua, then rise for 9th)',
        ur: 'اگر 5، 7 یا 9 مسلسل پڑھیں تو صرف آخری رکعت میں بیٹھیں (9 میں آٹھویں پر سلام کے بغیر تشہد کے بعد نویں کے لیے کھڑا ہونا بھی ثابت ہے)',
      },
    ],
    animationId: 'witr_two_plus_one_salam',
    animationLabelEn: 'Method C Preview · 2 Rak‘ahs + Salam, Then Rising for 1 Odd Rak‘ah',
    animationLabelUr: 'طریقہ ج · دو رکعت پر سلام پھیر کر تیسری منفرد رکعت کے لیے کھڑا ہونا',
    methodVariants: {
      headingEn: 'Authentic Witr Rak‘ah Options',
      headingUr: 'وتر کی رکعتوں کے مستند طریقے',
      items: [
        {
          badge: 'Method A · 1 Rak‘ah',
          titleEn: 'Single Independent 1 Rak‘ah Witr',
          titleUr: 'صرف 1 مستقل رکعت وتر',
          detailEn:
            'Prayed especially after finishing 2-by-2 Tahajjud/Nafl pairs (or independently when short on time). Complete 1 Rak‘ah with Qiyam, Ruku, two Sajdahs, Tashahhud, and Salam.',
          detailUr:
            'تہجد یا نوافل کی دو دو رکعتیں پڑھنے کے بعد (یا وقت کم ہونے پر) صرف ایک مستقل رکعت وتر: قیام، رکوع، دو سجدے، تشہد اور سلام۔',
          referenceEn: 'Sahih al-Bukhari 990 · Sahih Muslim 749 · Sunan an-Nasa\'i 1711',
          grade: 'Sahih',
        },
        {
          badge: 'Method B · 3 Continuous',
          titleEn: '3 Continuous Rak‘ahs (Sitting ONLY in the 3rd)',
          titleUr: 'مسلسل 3 رکعت (درمیانے قعدے کے بغیر، صرف تیسری میں بیٹھنا)',
          detailEn:
            'Pray 3 Rak‘ahs straight through and sit ONLY after the 2nd Sajdah of the 3rd Rak‘ah — avoiding middle sitting so it does not resemble Maghrib.',
          detailUr:
            'مسلسل تین رکعتیں پڑھیں اور دوسری رکعت کے بعد بیٹھے بغیر تیسری کے لیے کھڑے ہو جائیں؛ صرف تیسری رکعت کے آخر میں قعدہ کریں تاکہ مغرب سے مشابہت نہ ہو۔',
          referenceEn: 'Sunan an-Nasa\'i 1712 · Mustadrak al-Hakim (via Ibn ‘Abbas & ‘Aishah)',
          grade: 'Sahih',
        },
        {
          badge: 'Method C · 2 + 1 Split',
          titleEn: '2 Rak‘ahs + Salam, Then 1 Separate Rak‘ah',
          titleUr: '2 رکعت پر سلام، پھر 1 الگ رکعت وتر',
          detailEn:
            'Pray 2 normal Rak‘ahs, perform Tashahhud and turn Salam. Then stand up, say Takbeer-e-Tahreema again, and pray 1 separate Rak‘ah with Qunoot and Salam.',
          detailUr:
            'پہلے دو عام رکعتیں پڑھ کر تشہد اور سلام پھیر دیں، پھر کھڑے ہو کر تکبیرِ تحریمہ کہیں اور قنوت و سلام کے ساتھ 1 الگ رکعت پڑھیں۔',
          referenceEn: 'Sahih al-Bukhari 991 · Sahih Muslim 749',
          grade: 'Sahih',
        },
      ],
    },
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '990',
        grade: 'Sahih',
        noteEn: 'Night prayer two by two, then one odd Rak‘ah.',
        noteUr: 'رات کی نماز دو دو رکعت ہے، پھر ایک طاق رکعت پڑھ لیں۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '991',
        grade: 'Sahih',
        noteEn: 'Ibn ‘Umar separated the two Rak‘ahs from the single Rak‘ah with Salam.',
        noteUr: 'ابن عمرؓ دو رکعت کے بعد سلام پھیر کر ایک رکعت الگ پڑھتے تھے۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '738',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ prayed odd continuous Rak‘ahs without sitting except in the final Rak‘ah.',
        noteUr: 'نبی ﷺ مسلسل طاق رکعتوں میں صرف آخری رکعت میں بیٹھتے تھے۔',
      },
    ],
    scholarlyNoteEn:
      'In the Hanafi school, 3 Rak‘ahs Witr is prayed continuously WITH a middle sitting (Tashahhud only, without Durood/Salam) after the 2nd Rak‘ah, then standing for the 3rd. In contrast, the practical demonstration of Engineer Muhammad Ali Mirza and many Hadith scholars emphasize either 2+1 with Salam or 3 continuous sitting ONLY in the 3rd (explicitly avoiding sitting after 2 so Witr does not look like Maghrib, based on narrations reported in Ad-Daraqutni/Al-Bayhaqi/Al-Hakim). All recognize 3 Rak‘ahs as Sunnah; be respectful toward fellow Muslims praying either authentic tradition.',
    scholarlyNoteUr:
      'فقہ حنفی میں 3 رکعت وتر دوسری رکعت کے بعد درمیانے قعدے (صرف تشہد) کے ساتھ مسلسل پڑھی جاتی ہے۔ اس کے برعکس انجینئر محمد علی مرزا اور کئی محدثین 2+1 (سلام کے ساتھ) یا مسلسل 3 رکعت صرف تیسری میں بیٹھ کر پڑھنے کو ترجیح دیتے ہیں تاکہ مغرب کی نماز سے مشابہت نہ ہو۔ تمام طریقے مسلمانوں میں رائج ہیں؛ احترام اور بصیرت کے ساتھ عمل کریں۔',
  },
  {
    id: 'witr-step-4-method-ac',
    stepNumber: 4,
    sectionKey: 'witr-methods',
    sectionEn: 'Method A & C Path',
    sectionUr: 'طریقہ الف اور ج کا عمل',
    titleEn: 'Praying 1 Odd Rak‘ah (Or Final Rak‘ah After 2+1 Salam)',
    titleUr: 'ایک طاق رکعت (یا 2+1 سلام کے بعد تیسری رکعت) کا طریقہ',
    summaryEn:
      'Whether you chose Method A (1 independent Rak‘ah) or Method C (2 Rak‘ahs + Salam first, then 1 Rak‘ah), your final odd Rak‘ah begins cleanly from standing with Takbeer-e-Tahreema.',
    summaryUr:
      'چاہے آپ نے طریقہ الف (صرف 1 رکعت) منتخب کیا ہو یا طریقہ ج (پہلے 2 رکعت سلام کے ساتھ، پھر 1 رکعت)، آپ کی آخری طاق رکعت کھڑے ہو کر تکبیرِ تحریمہ سے شروع ہوتی ہے۔',
    whatToDoEn: [
      'If following Method C (2+1): first complete 2 normal Rak‘ahs cleanly and end them with Salam to the right and left.',
      'Stand back up calmly (or begin from standing for Method A), raise both hands to shoulder/ear level, and say "Allāhu Akbar" to start the 1 odd Rak‘ah.',
      'Fold your right hand over your left on your chest, recite Thana (opening supplication), Ta‘awwudh, Tasmiyah, Surah Al-Fatihah, and Surah Al-Ikhlas (or another Surah).',
      'Proceed next to Dua-e-Qunoot, Ruku, Sajdah, Tashahhud, and final Salam.',
    ],
    whatToDoUr: [
      'اگر طریقہ ج (2+1) پر عمل کر رہے ہیں: تو پہلے 2 عام رکعتیں پڑھ کر دائیں بائیں سلام پھیر دیں۔',
      'پھر دوبارہ کھڑے ہوں (یا طریقہ الف میں ابتدا ہی سے کھڑے ہو کر)، دونوں ہاتھ کندھوں/کانوں تک اٹھائیں اور «اللہ اکبر» کہہ کر 1 طاق رکعت شروع کریں۔',
      'دایاں ہاتھ بائیں پر سینے پر رکھیں، ثنا، تعوذ، تسمیہ، سورۃ الفاتحہ اور سورۃ الاخلاص (یا کوئی اور سورت) تلاوت کریں۔',
      'اس کے بعد دعائے قنوت، رکوع، سجدہ، تشہد اور آخری سلام پر جائیں۔',
    ],
    postureChecklist: [
      {
        en: 'Clear separation with Salam if using Method C (2 + 1)',
        ur: 'طریقہ ج (2+1) میں دو رکعت پر واضح سلام کے بعد تیسری شروع کریں',
      },
      {
        en: 'Full Takbeer-e-Tahreema begins the independent 1-Rak‘ah unit',
        ur: 'الگ 1 رکعت کا آغاز مکمل تکبیرِ تحریمہ سے کریں',
      },
    ],
    animationId: 'witr_one_rakat_stand',
    animationLabelEn: 'Single Odd Rak‘ah Flow · Qiyam, Ruku, Sajdah & Sitting',
    animationLabelUr: 'ایک طاق رکعت کا تسلسل · قیام، رکوع، سجدہ اور قعدہ',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '991',
        grade: 'Sahih',
        noteEn: 'Separated 2 Rak‘ahs by Salam, then stood for 1 Witr Rak‘ah.',
        noteUr: 'دو رکعت پر سلام پھیر کر ایک رکعت وتر الگ پڑھی۔',
      },
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1711',
        grade: 'Sahih',
        noteEn: 'Authentic confirmation of 1-Rak‘ah Witr.',
        noteUr: '1 رکعت وتر کا صحیح ثبوت۔',
      },
    ],
  },
  {
    id: 'witr-step-5-method-b',
    stepNumber: 5,
    sectionKey: 'witr-methods',
    sectionEn: 'Method B Path',
    sectionUr: 'طریقہ ب کا عمل',
    titleEn: 'Method B: 3 Continuous Rak‘ahs (Skip Middle Sitting)',
    titleUr: 'طریقہ ب: مسلسل 3 رکعت (دوسری کے بعد نہ بیٹھیں)',
    summaryEn:
      'If praying 3 continuous Rak‘ahs without middle Salam, rise straight into the 3rd Rak‘ah immediately after the 2nd Sajdah of the 2nd Rak‘ah — sitting ONLY once at the end of the 3rd Rak‘ah.',
    summaryUr:
      'اگر آپ درمیانے سلام کے بغیر مسلسل 3 رکعت پڑھ رہے ہیں تو دوسری رکعت کے دوسرے سجدے کے بعد تشہد کے لیے بیٹھے بغیر فوراً تیسری رکعت کے لیے کھڑے ہو جائیں اور صرف تیسری رکعت کے آخر میں بیٹھیں۔',
    whatToDoEn: [
      'Pray Rak‘ah 1 (Al-Fatihah + Surah Al-A‘la) -> Ruku -> two Sajdahs -> stand up for Rak‘ah 2.',
      'Pray Rak‘ah 2 (Al-Fatihah + Surah Al-Kafirun) -> Ruku -> first Sajdah -> brief sitting -> second Sajdah.',
      'Immediately say "Allāhu Akbar" and rise directly to standing for Rak‘ah 3 — do NOT sit for Tashahhud after Rak‘ah 2.',
      'You will perform only ONE Tashahhud sitting at the very end of the 3rd Rak‘ah, distinguishing 3-Rak‘ah Witr from 3-Rak‘ah Maghrib.',
    ],
    whatToDoUr: [
      'پہلی رکعت (الفاتحہ + سورۃ الاعلیٰ) -> رکوع -> دو سجدے -> دوسری رکعت کے لیے کھڑے ہوں۔',
      'دوسری رکعت (الفاتحہ + سورۃ الکافرون) -> رکوع -> پہلا سجدہ -> جلسہ -> دوسرا سجدہ ادا کریں۔',
      'دوسرے سجدے کے فوراً بعد «اللہ اکبر» کہہ کر تیسری رکعت کے لیے کھڑے ہو جائیں — دوسری کے بعد تشہد میں نہ بیٹھیں۔',
      'صرف تیسری رکعت کے آخر میں ایک ہی تشہد (قعدہ) کریں تاکہ تین رکعت وتر کی شکل مغرب جیسی نہ بنے۔',
    ],
    postureChecklist: [
      {
        en: 'No Tashahhud sitting after Rak‘ah 2 in Method B',
        ur: 'طریقہ ب میں دوسری رکعت کے بعد تشہد میں نہ بیٹھیں',
      },
      {
        en: 'Single final sitting only after Rak‘ah 3',
        ur: 'صرف تیسری رکعت مکمل ہونے پر آخری قعدہ کریں',
      },
    ],
    animationId: 'witr_three_no_mid_sit',
    animationLabelEn: 'Rising Directly From 2nd Rak‘ah Sajdah Into 3rd Standing (No Middle Sit)',
    animationLabelUr: 'دوسری رکعت کے سجدے سے تشہد کے بغیر سیدھا تیسری رکعت میں کھڑا ہونا',
    references: [
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1712',
        grade: 'Sahih',
        noteEn: 'Continuous 3 Rak‘ahs Witr without sitting except in the final Rak‘ah.',
        noteUr: 'مسلسل 3 رکعت وتر جس میں صرف آخری رکعت میں بیٹھا جائے۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '738',
        grade: 'Sahih',
        noteEn: 'No middle sitting in continuous odd Rak‘ahs.',
        noteUr: 'مسلسل طاق رکعتوں میں درمیانہ قعدہ نہ کرنا۔',
      },
    ],
    cautionEn:
      'If you follow the Hanafi school, you sit for Tashahhud after the 2nd Rak‘ah (reading only up to "‘abduhu wa rasuluhu") and then stand for the 3rd. Remember both are recognized scholarly positions; follow your chosen verified method calmly without mixing half of one with half of the other.',
    cautionUr:
      'اگر آپ فقہ حنفی کے مطابق پڑھتے ہیں تو دوسری رکعت پر صرف تشہد ("عبدہ و رسولہ" تک) پڑھ کر تیسری کے لیے کھڑے ہوتے ہیں۔ دونوں مستند طریقوں کا علم رکھیں اور کسی ایک مکمل طریقے پر اطمینان سے عمل کریں۔',
  },
  {
    id: 'witr-step-6-recitation',
    stepNumber: 6,
    sectionKey: 'witr-qiyam',
    sectionEn: 'Qiyam & Recitation',
    sectionUr: 'قیام اور قراءت',
    titleEn: 'Recite Al-Fatihah & Recommended Witr Surahs',
    titleUr: 'سورۃ الفاتحہ اور وتر کی مسنون سورتوں کی تلاوت',
    summaryEn:
      'In every Rak‘ah, recite Surah Al-Fatihah followed by a Surah. For a 3-Rak‘ah Witr, the Prophet ﷺ regularly recited Al-A‘la, Al-Kafirun, and Al-Ikhlas (or Al-Ikhlas in a single 1-Rak‘ah Witr).',
    summaryUr:
      'ہر رکعت میں سورۃ الفاتحہ کے بعد قرآن کی سورت پڑھیں۔ تین رکعت وتر میں نبی ﷺ بالترتیب سورۃ الاعلیٰ، سورۃ الکافرون اور سورۃ الاخلاص (یا 1 رکعت میں سورۃ الاخلاص) کی تلاوت فرماتے تھے۔',
    whatToDoEn: [
      'Recite Surah Al-Fatihah carefully in every Rak‘ah (pausing briefly at each ayah).',
      'In 3-Rak‘ah Witr: recite Surah Al-A‘la (87) in Rak‘ah 1, Surah Al-Kafirun (109) in Rak‘ah 2, and Surah Al-Ikhlas (112) in Rak‘ah 3.',
      'In 1-Rak‘ah Witr (Method A or the final 1 of Method C): recite Surah Al-Fatihah and Surah Al-Ikhlas (other authentic Quran portions are also valid).',
      'When you finish recitation in the final Witr Rak‘ah, pause silently upright before either making Qunoot before Ruku OR proceeding directly into Ruku.',
    ],
    whatToDoUr: [
      'ہر رکعت میں اطمینان سے سورۃ الفاتحہ کی تلاوت کریں۔',
      '3 رکعت وتر میں: پہلی رکعت میں سورۃ الاعلیٰ، دوسری میں سورۃ الکافرون اور تیسری میں سورۃ الاخلاص پڑھیں۔',
      '1 رکعت وتر (یا 2+1 کی آخری رکعت) میں: سورۃ الفاتحہ کے ساتھ سورۃ الاخلاص (یا کوئی دوسری سورت) پڑھیں۔',
      'آخری رکعت کی قراءت مکمل کر کے رکوع سے پہلے قنوت پڑھیں یا رکوع کے بعد قنوت کے لیے رکوع میں جائیں۔',
    ],
    postureChecklist: [
      {
        en: 'Right hand resting over left hand gently on the chest during Qiyam',
        ur: 'قیام میں دایاں ہاتھ بائیں پر سینے پر نرمی سے بندھا رہے',
      },
      {
        en: 'Any authentic Surahs are valid if you have not yet memorized Al-A‘la or Al-Kafirun',
        ur: 'اگر الاعلیٰ یا الکافرون یاد نہ ہوں تو کوئی بھی یاد شدہ سورتیں پڑھنا بالکل درست ہے',
      },
    ],
    animationId: 'qiyam_recite',
    animationLabelEn: 'Standing Qiyam Recitation · Al-Fatihah & Witr Surahs',
    animationLabelUr: 'قیام میں تلاوت · سورۃ الفاتحہ اور مسنون سورتیں',
    supplicationCards: [
      {
        id: 'witr-surah-ikhlas',
        labelEn: '3rd / Final Rak‘ah Sunnah Surah: Al-Ikhlas (112)',
        labelUr: 'تیسری / آخری رکعت کی مسنون سورت: سورۃ الاخلاص',
        arabic:
          'قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ ۝',
        transliteration:
          'Qul Huwa-llāhu Aḥad, Allāhuṣ-Ṣamad, lam yalid wa lam yūlad, wa lam yakun lahu kufuwan aḥad.',
        translationEn:
          'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."',
        translationUr:
          'کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس کی کوئی اولاد ہے اور نہ وہ کسی سے پیدا ہوا، اور کوئی اس کا ہمسر نہیں۔',
        reference: {
          book: 'Surah Al-Ikhlas',
          reference: '112:1-4',
          grade: 'Quran',
          noteEn: 'Recited in 3rd Rak‘ah per Sunan Abi Dawud 1423 & Jami‘ at-Tirmidhi 462.',
          noteUr: 'تیسری رکعت میں تلاوت سنن ابی داؤد 1423 اور ترمذی 462 سے ثابت ہے۔',
        },
      },
      {
        id: 'witr-surah-kafirun',
        labelEn: '2nd Rak‘ah Sunnah Surah: Al-Kafirun (109)',
        labelUr: 'دوسری رکعت کی مسنون سورت: سورۃ الکافرون',
        arabic:
          'قُلْ يَـٰٓأَيُّهَا ٱلْكَـٰفِرُونَ ۝ لَآ أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَآ أَنتُمْ عَـٰبِدُونَ مَآ أَعْبُدُ ۝ وَلَآ أَنَا۠ عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَآ أَنتُمْ عَـٰبِدُونَ مَآ أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِىَ دِينِ ۝',
        transliteration:
          'Qul yā ayyuhal-kāfirūn, lā a‘budu mā ta‘budūn, wa lā antum ‘ābidūna mā a‘bud, wa lā anā ‘ābidum-mā ‘abattum, wa lā antum ‘ābidūna mā a‘bud, lakum dīnukum wa liya dīn.',
        translationEn:
          'Say, "O disbelievers, I do not worship what you worship... For you is your religion, and for me is my religion."',
        translationUr:
          'کہہ دیجیے: اے کافرو! میں ان کی عبادت نہیں کرتا جن کی تم عبادت کرتے ہو... تمہارے لیے تمہارا دین اور میرے لیے میرا دین۔',
        reference: {
          book: 'Surah Al-Kafirun',
          reference: '109:1-6',
          grade: 'Quran',
          noteEn: 'Recited in 2nd Rak‘ah per Sunan Abi Dawud 1423.',
          noteUr: 'دوسری رکعت میں تلاوت سنن ابی داؤد 1423 میں مذکور ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sunan Abi Dawud',
        reference: '1423',
        grade: 'Sahih',
        noteEn: 'Al-A‘la in 1st, Al-Kafirun in 2nd, Al-Ikhlas in 3rd Rak‘ah.',
        noteUr: 'پہلی میں الاعلیٰ، دوسری میں الکافرون اور تیسری میں الاخلاص۔',
      },
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '462',
        grade: 'Hasan Sahih',
        noteEn: 'Confirmed prophetic pattern of Witr Surahs.',
        noteUr: 'وتر کی مسنون سورتوں کا بیان۔',
      },
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1699',
        grade: 'Sahih',
        noteEn: 'Matches 3-Rak‘ah Witr Surah recitation.',
        noteUr: 'تین رکعت وتر کی قراءت کی تصدیق۔',
      },
    ],
    scholarlyNoteEn:
      'Some narrations (e.g., Tirmidhi 463) also mention adding Al-Mu‘awwidhatayn (Surah Al-Falaq & An-Nas) with Al-Ikhlas in the 3rd Rak‘ah, though scholars note chains vary in strength compared to Al-Ikhlas alone; reciting Al-Ikhlas (or any short Surahs you know well) is completely sound.',
    scholarlyNoteUr:
      'بعض روایات (ترمذی 463 وغیرہ) میں تیسری رکعت میں الاخلاص کے ساتھ معوذتین (الفلق اور الناس) کا بھی ذکر ہے؛ تاہم سورۃ الاخلاص کا ثبوت زیادہ قوی ہے۔ آپ سورۃ الاخلاص یا کوئی بھی یاد شدہ سورت اطمینان سے پڑھ سکتے ہیں۔',
  },
  {
    id: 'witr-step-7-qunoot-dua',
    stepNumber: 7,
    sectionKey: 'witr-qunoot',
    sectionEn: 'Dua-e-Qunoot',
    sectionUr: 'دعائے قنوت',
    titleEn: 'Recite Authentic Dua-e-Qunoot & Cup Hands Softly',
    titleUr: 'مستند دعائے قنوت اور دعا کے لیے ہاتھ اٹھانا',
    summaryEn:
      'In the final Witr Rak‘ah, raise both hands calmly at chest/shoulder height (palms softly cupped upward) and recite the authentic Prophetic Dua-e-Qunoot taught to Al-Hasan ibn ‘Aliؓ.',
    summaryUr:
      'وتر کی آخری رکعت میں دعا کے لیے دونوں ہاتھ سینے یا کندھوں کے برابر نرمی سے پھیلا کر اٹھائیں اور حضرت حسن بن علیؓ کو سکھائی گئی مسنون دعائے قنوت پڑھیں۔',
    whatToDoEn: [
      'Raise both forearms lightly to chest height with palms open gently upward toward the face/sky (humble Dua posture).',
      'Recite the authentic Dua-e-Qunoot taught by the Prophet ﷺ ("Allāhummah-dinī fīman hadayt...").',
      'If praying behind an Imam, listen respectfully and say "Āmīn" softly when the Imam recites Qunoot.',
      'Beginners who have not yet memorized the Arabic Dua-e-Qunoot may recite short comprehensive Quranic Dua (like "Rabbanā ātinā fid-dunyā ḥasanah...") while memorizing Qunoot step by step.',
    ],
    whatToDoUr: [
      'دعا کے لیے دونوں ہاتھ سینے یا کندھے کے برابر اٹھائیں اور ہتھیلیاں نرمی سے کھلی رکھیں۔',
      'نبی ﷺ کی سکھائی ہوئی مستند دعائے قنوت («اللهم اهدني فيمن هديت...») اطمینان سے پڑھیں۔',
      'اگر امام کے پیچھے پڑھ رہے ہوں تو خاموشی سے سنیں اور دعا پر آہستہ «آمین» کہیں۔',
      'جو مبتدی ابھی دعائے قنوت یاد کر رہے ہیں وہ یاد ہونے تک جامع قرآنی دعا (جیسے رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً...) پڑھ سکتے ہیں۔',
    ],
    postureChecklist: [
      {
        en: 'Palms cupped gently without raising arms excessively above the head',
        ur: 'ہتھیلیاں نرمی سے کھلی رہیں، بازو سر سے زیادہ اوپر نہ اٹھائیں',
      },
      {
        en: 'Keep gaze lowered respectfully toward hands / Sajdah area',
        ur: 'نگاہ احترام کے ساتھ نیچے ہاتھوں یا سجدے کی جگہ کی طرف رکھیں',
      },
    ],
    animationId: 'witr_qunoot_hands_raised',
    animationLabelEn: 'Cupped Palms at Chest Height · Reciting Dua-e-Qunoot',
    animationLabelUr: 'سینے کے برابر ہاتھ اٹھا کر دعائے قنوت پڑھنا',
    supplicationCards: [
      {
        id: 'witr-qunoot-abu-dawud',
        labelEn: 'Authentic Prophetic Dua-e-Qunoot (Recommended)',
        labelUr: 'مستند نبوی ﷺ دعائے قنوت',
        arabic:
          'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',
        transliteration:
          'Allāhummah-dinī fīman hadayt, wa ‘āfinī fīman ‘āfayt, wa tawallanī fīman tawallayt, wa bārik lī fīmā a‘ṭayt, wa qinī sharra mā qaḍayt, fa-innaka taqḍī wa lā yuqḍā ‘alayk, wa innahu lā yadhillu man wālayt, wa lā ya‘izzu man ‘ādayt, tabārakta Rabbanā wa ta‘ālayt.',
        translationEn:
          'O Allah, guide me among those You have guided, pardon me among those You have pardoned, turn to me in friendship among those on whom You have turned in friendship, bless me in what You have bestowed, and save me from the evil of what You have decreed. For verily You decree and none can decree against You. He whom You befriend is never humiliated, and he whom You oppose is never honored. Blessed are You, our Lord, and Exalted.',
        translationUr:
          'اے اللہ! مجھے ان لوگوں میں شامل فرما کر ہدایت دے جنہیں تو نے ہدایت دی، مجھے ان لوگوں میں شامل کر کے عافیت دے جنہیں تو نے عافیت دی، میرا کارساز بن جا جن کا تو کارساز بنا، جو تو نے مجھے عطا فرمایا اس میں برکت عطا کر، اور جس چیز کا تو نے فیصلہ کیا اس کے شر سے مجھے بچا۔ یقیناً تو ہی فیصلہ فرماتا ہے اور تیرے خلاف کوئی فیصلہ نہیں کر سکتا۔ جس کا تو دوست بن جائے وہ ذلیل نہیں ہو سکتا اور جس سے تو دشمنی کرے وہ عزت نہیں پا سکتا۔ اے ہمارے رب! تو بڑی برکت والا اور نہایت بلند ہے۔',
        reference: {
          book: 'Sunan Abi Dawud',
          reference: '1425',
          grade: 'Sahih',
          noteEn: 'Also recorded in Jami‘ at-Tirmidhi 464, Sunan an-Nasa\'i 1745 & Sunan Ibn Majah 1178.',
          noteUr: 'ترمذی 464، نسائی 1745 اور ابن ماجہ 1178 میں بھی مروی ہے۔',
        },
      },
      {
        id: 'witr-qunoot-hanafi-note',
        labelEn: 'Well-Known Traditional Witr Dua (Allaahumma Innaa Nasta‘eenuka)',
        labelUr: 'معروف اضافی دعا (اللہم انا نستعینک — آثارِ صحابہ سے مروی)',
        arabic:
          'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ، نَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ، اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ، نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
        transliteration:
          'Allāhumma innā nasta‘īnuka wa nastaghfiruka wa nu’minu bika wa natawakkalu ‘alayka wa nuthnī ‘alaykal-khayr, nashkuruka wa lā nakfuruka wa nakhla‘u wa natruku man yafjuruk. Allāhumma iyyāka na‘budu wa laka nuṣallī wa nasjudu wa ilayka nas‘ā wa naḥfid, narjū raḥmataka wa nakhshā ‘adhābaka inna ‘adhābaka bil-kuffāri mulḥiq.',
        translationEn:
          'O Allah, we seek Your help, Your forgiveness, believe in You, rely on You, and praise You with all good. We thank You and are not ungrateful, and we forsake whoever disobeys You. O Allah, You alone we worship, to You we pray and prostrate, toward You we hasten; we hope for Your mercy and fear Your punishment — surely Your severe punishment overtakes the disbelievers.',
        translationUr:
          'اے اللہ! ہم تجھ سے مدد مانگتے ہیں، بخشش طلب کرتے ہیں، تجھ پر ایمان لاتے اور بھروسہ کرتے ہیں، تیری بہترین تعریف و شکر کرتے ہیں اور ناشکری نہیں کرتے، اور جو تیری نافرمانی کرے اس سے علیحدگی اختیار کرتے ہیں۔ اے اللہ! ہم تیری ہی عبادت کرتے ہیں، تیرے لیے نماز پڑھتے اور سجدہ کرتے ہیں، تیری طرف دوڑتے اور تیری رحمت کی امید رکھتے اور تیرے عذاب سے ڈرتے ہیں، بے شک تیرا عذاب کافروں کو پہنچنے والا ہے۔',
        reference: {
          book: 'Sunan al-Bayhaqi (as-Sunan al-Kubra)',
          reference: '2:211 (Athār of ‘Umar ibn al-Khattabؓ)',
          grade: 'Scholarly Note',
          noteEn: 'Authentic Companion report (Mawquf) practiced widely alongside the Marfu‘ Qunoot above.',
          noteUr: 'حضرت عمرؓ سے مروی صحیح اثر؛ مرفوع نبوی دعا «اللهم اهدني...» اولیٰ ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sunan Abi Dawud',
        reference: '1425',
        grade: 'Sahih',
        noteEn: 'Prophetic Dua-e-Qunoot taught to al-Hasan ibn ‘Aliؓ.',
        noteUr: 'حضرت حسن بن علیؓ کو سکھائی گئی نبوی دعائے قنوت۔',
      },
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '464',
        grade: 'Hasan Sahih',
        noteEn: 'Authentic chain confirming the wording of Dua-e-Qunoot.',
        noteUr: 'دعائے قنوت کے الفاظ کی تصدیق۔',
      },
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1745',
        grade: 'Sahih',
        noteEn: 'Clear text of Qunoot in Witr.',
        noteUr: 'وتر میں قنوت کی واضح روایت۔',
      },
    ],
    scholarlyNoteEn:
      'Scholars differ gently on hand posture during Qunoot: many Companions (such as ‘Umar and Ibn Mas‘udؓ in Musannaf Ibn Abi Shaybah & Al-Bayhaqi) and the Shafi‘i/Hanbali/Ahl al-Hadith consensus raise cupped palms for Dua; Hanafi practice says an extra "Allāhu Akbar" raising hands to ears before folding them again (without cupping during the Dua); Maliki practice keeps hands at the sides without extra Takbeer. Do not wipe the face after Qunoot in prayer.',
    scholarlyNoteUr:
      'قنوت میں ہاتھوں کی کیفیت پر فقہاء کا اجتہادی اختلاف ہے: متعدد صحابہؓ اور شافعی/حنبلی/اہلِ حدیث علماء دعا کے لیے ہتھیلیاں اٹھا کر پھیلاتے ہیں؛ احناف رکوع سے پہلے تکبیر کہہ کر کانوں تک ہاتھ اٹھا کر دوبارہ باندھ لیتے ہیں؛ اور مالکیہ ہاتھ چھوڑ کر پڑھتے ہیں۔ دعا کے بعد نماز کے اندر چہرے پر ہاتھ نہ پھیریں۔',
  },
  {
    id: 'witr-step-8-qunoot-before-ruku',
    stepNumber: 8,
    sectionKey: 'witr-qunoot',
    sectionEn: 'Qunoot Timing · Option 1',
    sectionUr: 'قنوت کا وقت · پہلی صورت',
    titleEn: 'Option 1: Qunoot BEFORE Ruku (Primary Practical Order)',
    titleUr: 'پہلی صورت: رکوع سے پہلے دعائے قنوت (معمولِ عملی)',
    summaryEn:
      'One major authentic way is reciting Dua-e-Qunoot right after finishing the Surah in the final Witr Rak‘ah, before saying Takbeer and bowing into Ruku.',
    summaryUr:
      'ایک مستند مسنون طریقہ یہ ہے کہ وتر کی آخری رکعت میں سورت مکمل کرنے کے بعد رکوع میں جانے سے پہلے دعائے قنوت پڑھی جائے، اور اس کے بعد تکبیر کہہ کر رکوع کیا جائے۔',
    whatToDoEn: [
      'Finish reciting Surah Al-Fatihah and your Surah (e.g., Al-Ikhlas) in the final Witr Rak‘ah.',
      'Before bowing into Ruku, raise both palms softly to chest height and recite Dua-e-Qunoot.',
      'When finished, lower your hands, raise hands to shoulders/ears (Raf‘ al-Yadayn as per daily Salah), say "Allāhu Akbar", and bow cleanly into Ruku.',
    ],
    whatToDoUr: [
      'وتر کی آخری رکعت میں سورۃ الفاتحہ اور سورت (مثلاً الاخلاص) مکمل کریں۔',
      'رکوع میں جھکنے سے پہلے دعا کے لیے ہاتھ اٹھائیں اور دعائے قنوت پڑھیں۔',
      'دعا مکمل کر کے رفع الیدین کرتے ہوئے «اللہ اکبر» کہیں اور رکوع میں جھک جائیں۔',
    ],
    postureChecklist: [
      {
        en: 'Back upright before bowing into Ruku after Qunoot finishes',
        ur: 'دعائے قنوت کے اختتام تک کمر سیدھی رکھیں، پھر رکوع میں جائیں',
      },
      {
        en: 'Smooth transition into Ruku with calm Tasbeeh ("Subhana Rabbiyal-‘Azim")',
        ur: 'رکوع میں جا کر اطمینان سے «سبحان ربي العظيم» پڑھیں',
      },
    ],
    animationId: 'witr_qunoot_before_ruku',
    animationLabelEn: 'Dua-e-Qunoot Standing -> Takbeer -> Ruku',
    animationLabelUr: 'قیام میں دعائے قنوت -> تکبیر -> رکوع میں جھکنا',
    references: [
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1699',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ made Qunoot in the 3rd Rak‘ah before Ruku (narrated by Ubayy ibn Ka‘bؓ).',
        noteUr: 'ابی بن کعبؓ کی روایت: نبی ﷺ نے تیسری رکعت میں رکوع سے پہلے قنوت فرمایا۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1427',
        grade: 'Sahih',
        noteEn: 'Qunoot before Ruku recorded from Ubayy ibn Ka‘bؓ.',
        noteUr: 'رکوع سے پہلے قنوت کا بیان۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1002',
        grade: 'Sahih',
        noteEn: 'Anasؓ confirmed both before Ruku and after Ruku were practiced by the Prophet ﷺ.',
        noteUr: 'حضرت انسؓ نے فرمایا کہ رکوع سے پہلے اور بعد دونوں طرح ثابت ہے۔',
      },
    ],
  },
  {
    id: 'witr-step-9-qunoot-after-ruku',
    stepNumber: 9,
    sectionKey: 'witr-qunoot',
    sectionEn: 'Qunoot Timing · Option 2',
    sectionUr: 'قنوت کا وقت · دوسری صورت',
    titleEn: 'Option 2: Qunoot AFTER Ruku (In Qawmah)',
    titleUr: 'دوسری صورت: رکوع کے بعد قومے میں دعائے قنوت',
    summaryEn:
      'Another well-verified Sunnah timing — highlighted frequently in Sahih Muslim and practical demonstrations — is performing Ruku first, rising straight into Qawmah, saying Rabbana wa lakal-hamd, and THEN making Qunoot before Sajdah.',
    summaryUr:
      'دوسرا نہایت مضبوط مسنون طریقہ — جو صحیح مسلم اور عملی بیانات میں نمایاں ہے — یہ ہے کہ پہلے رکوع کیا جائے، پھر قومے میں سیدھے کھڑے ہو کر "ربنا ولک الحمد" کے بعد سجدے سے پہلے دعائے قنوت پڑھی جائے۔',
    whatToDoEn: [
      'After finishing your Surah in the final Witr Rak‘ah, go directly into Ruku as usual.',
      'Rise smoothly from Ruku saying "Sami‘Allāhu liman ḥamidah — Rabbanā wa lakal-ḥamd".',
      'While standing upright in Qawmah (before dropping for Sajdah), cup both hands softly at chest height and recite Dua-e-Qunoot.',
      'Once done, say "Allāhu Akbar" without raising hands and descend smoothly into Sajdah.',
    ],
    whatToDoUr: [
      'آخری رکعت کی قراءت کے بعد معمول کے مطابق پہلے رکوع میں جائیں۔',
      'رکوع سے سیدھے کھڑے ہو کر «سمع الله لمن حمده» اور «ربنا ولك الحمد» کہیں۔',
      'سجدے میں جانے سے پہلے قومے کی حالت میں کھڑے ہو کر ہاتھ اٹھائیں اور دعائے قنوت پڑھیں۔',
      'دعا مکمل ہونے پر ہاتھ اٹھائے بغیر «اللہ اکبر» کہہ کر سجدے میں جائیں۔',
    ],
    postureChecklist: [
      {
        en: 'Do ONLY ONE Qunoot per Witr — either before Ruku (Step 8) OR after Ruku (Step 9), never both',
        ur: 'وتر میں قنوت صرف ایک بار پڑھیں: یا رکوع سے پہلے (مرحلہ 8) یا رکوع کے بعد (مرحلہ 9)، دونوں بار نہیں',
      },
      {
        en: 'Full calm upright Qawmah before starting Qunoot',
        ur: 'قومے میں کمر مکمل سیدھی ہونے کے بعد دعا شروع کریں',
      },
    ],
    animationId: 'witr_qunoot_after_ruku',
    animationLabelEn: 'Ruku -> Rise Upright (Qawmah) -> Recite Qunoot After Ruku',
    animationLabelUr: 'رکوع -> سیدھا قومہ -> رکوع کے بعد دعائے قنوت',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '677e',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ stood upright after saying Sami‘Allahu liman hamidah and made Qunoot after Ruku.',
        noteUr: 'نبی ﷺ سمع اللہ لمن حمدہ کہنے کے بعد رکوع کے بعد قنوت فرماتے۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1002',
        grade: 'Sahih',
        noteEn: 'Both before and after Ruku are authentically established from the Sunnah.',
        noteUr: 'رکوع سے پہلے اور بعد دونوں طریقے سنت سے ثابت ہیں۔',
      },
    ],
  },
  {
    id: 'witr-step-10-ruku-sajdah',
    stepNumber: 10,
    sectionKey: 'witr-close',
    sectionEn: 'Completing the Rak‘ah',
    sectionUr: 'رکعت کی تکمیل',
    titleEn: 'Complete Ruku & Both Sajdahs With Tranquility',
    titleUr: 'اطمینان کے ساتھ رکوع اور دونوں سجدے ادا کرنا',
    summaryEn:
      'Complete the Ruku (if you prayed Qunoot before Ruku) and both Sajdahs of the final Witr Rak‘ah slowly and calmly, matching the exact daily Salah postures.',
    summaryUr:
      'آخری رکعت کا رکوع (اگر قنوت پہلے پڑھی ہو) اور دونوں سجدے روزانہ کی نماز کے عین مطابق پورے اطمینان (تعدیلِ ارکان) سے ادا کریں۔',
    whatToDoEn: [
      'In Ruku: keep your back level, hands gripping your knees firmly, saying "Subḥāna Rabbiyal-‘Aẓīm" calmly three times.',
      'Rise to calm upright standing (Qawmah) saying "Sami‘Allāhu liman ḥamidah — Rabbanā wa lakal-ḥamd".',
      'Perform your first Sajdah resting all seven bones (forehead + nose, two palms, two knees, toes of both feet) on the floor saying "Subḥāna Rabbiyal-A‘lā" 3x.',
      'Sit upright calmly between Sajdahs saying "Rabbigh-fir lī", then perform the second Sajdah.',
    ],
    whatToDoUr: [
      'رکوع میں کمر سیدھی رکھیں، ہاتھ گھٹنوں پر جمائیں اور تین بار «سبحان ربي العظيم» کہیں۔',
      'پھر مکمل سیدھے کھڑے ہو کر «سمع الله لمن حمده» اور «ربنا ولك الحمد» کہیں۔',
      'سات ہڈیوں (پیشانی مع ناک، دونوں ہتھیلیاں، دونوں گھٹنے اور دونوں پاؤں کی انگلیاں) پر پہلا سجدہ کر کے تین بار «سبحان ربي الأعلى» پڑھیں۔',
      'دونوں سجدوں کے درمیان بیٹھ کر «رب اغفر لي» کہیں اور پھر دوسرا سجدہ ادا کریں۔',
    ],
    postureChecklist: [
      {
        en: 'Forearms lifted off the floor in Sajdah (elbows never flat on the mat)',
        ur: 'سجدے میں کہنیاں زمین سے اوپر اٹھائی ہوئی رہیں',
      },
      {
        en: 'Pause briefly and calmly in every posture',
        ur: 'ہر رکن میں ٹہراؤ اور اطمینان برقرار رکھیں',
      },
    ],
    animationId: 'sajdah_descent',
    animationLabelEn: 'Descending Smoothly Into Final Sajdah',
    animationLabelUr: 'آخری سجدے میں پُرسکون انداز سے جانا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '793',
        grade: 'Sahih',
        noteEn: 'Command to perform every Ruku and Sajdah until bones settle calmly.',
        noteUr: 'ہر رکن اور سجدے میں مکمل اطمینان و سکون کا حکم۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '812',
        grade: 'Sahih',
        noteEn: 'Commanded to prostrate on seven bones.',
        noteUr: 'سات ہڈیوں پر سجدہ کرنے کا حکم۔',
      },
    ],
  },
  {
    id: 'witr-step-11-tashahhud-salam',
    stepNumber: 11,
    sectionKey: 'witr-close',
    sectionEn: 'Final Sitting & Salam',
    sectionUr: 'آخری قعدہ اور سلام',
    titleEn: 'Final Tashahhud, Durood, Dua & Salam',
    titleUr: 'آخری تشہد، درود ابراہیمی، دعا اور سلام',
    summaryEn:
      'After rising from the final Sajdah of Witr, sit calmly for Tashahhud, recite At-Tahiyyat, Durood-e-Ibrahimi, and Dua before closing with Salam to the right and left.',
    summaryUr:
      'وتر کے آخری سجدے کے بعد قعدے میں بیٹھ کر التحیات، درود ابراہیمی اور دعا پڑھیں، اور دائیں بائیں سلام پھیر کر نمازِ وتر مکمل کریں۔',
    whatToDoEn: [
      'Sit calmly after the 2nd Sajdah (using Iftirash in 1-Rak‘ah Witr or Tawarruk in the last sitting of multi-Rak‘ah Witr per Sunnah).',
      'Recite At-Tahiyyat, Durood-e-Ibrahimi, and seeking refuge / Prophetic Dua before Salam while pointing softly with the right index finger.',
      'Turn your head completely to the right over your right shoulder saying: "As-Salāmu ‘alaykum wa raḥmatullāh".',
      'Turn your head completely to the left over your left shoulder saying: "As-Salāmu ‘alaykum wa raḥmatullāh".',
    ],
    whatToDoUr: [
      'دوسرے سجدے کے بعد قعدے میں بیٹھیں (1 رکعت میں افتراش اور ایک سے زیادہ رکعت والے آخری قعدے میں تورک سنت ہے)۔',
      'شہادت کی انگلی کے ہلکے اشارے کے ساتھ التحیات، درود ابراہیمی اور سلام سے پہلے کی مسنون دعا پڑھیں۔',
      'پہلے دائیں کندھے کی طرف چہرہ پھیر کر «السلام عليكم ورحمة الله» کہیں۔',
      'پھر بائیں کندھے کی طرف چہرہ پھیر کر «السلام عليكم ورحمة الله» کہیں۔',
    ],
    postureChecklist: [
      {
        en: 'Left hand resting flat near the left knee; right hand on the right thigh',
        ur: 'بایاں ہاتھ بائیں گھٹنے کے پاس اور دایاں ہاتھ دائیں ران پر ہو',
      },
      {
        en: 'Clear full head turn for both Salams without lifting shoulders or torso awkwardly',
        ur: 'دونوں طرف سلام پھیرتے وقت کندھوں کو جھکائے بغیر صرف چہرہ پورا پھیریں',
      },
    ],
    animationId: 'salam_right',
    animationLabelEn: 'Ending Witr · Turning Head Calmly for Final Salam',
    animationLabelUr: 'وتر کا اختتام · پُرسکون انداز میں سلام پھیرنا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '828',
        grade: 'Sahih',
        noteEn: 'Iftirash and Tawarruk sitting descriptions in final Tashahhud.',
        noteUr: 'آخری قعدے میں بیٹھنے کا مسنون طریقہ۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '582',
        grade: 'Sahih',
        noteEn: 'Salam turned right and left until cheek became visible.',
        noteUr: 'دائیں اور بائیں سلام پھیرنا۔',
      },
    ],
  },
  {
    id: 'witr-step-12-post-witr-dhikr',
    stepNumber: 12,
    sectionKey: 'witr-dhikr',
    sectionEn: 'Post-Witr Sunnah Dhikr',
    sectionUr: 'وتر کے بعد کا مسنون ذکر',
    titleEn: 'Say "Subhanal-Malikil-Quddus" 3 Times After Salam',
    titleUr: 'سلام کے بعد تین بار «سبحان الملك القدوس» پڑھنا',
    summaryEn:
      'Immediately after saying Salam to finish Witr, the Prophet ﷺ regularly recited "Subḥānal-Malikil-Quddūs" three times, gently elongating and raising his voice on the third repetition.',
    summaryUr:
      'نمازِ وتر کا سلام پھیرنے کے فوراً بعد نبی ﷺ تین مرتبہ «سبحان الملك القدوس» پڑھتے تھے اور تیسری بار آواز ذرا بلند کر کے اسے لمبا کھینچتے تھے۔',
    whatToDoEn: [
      'Remain seated calmly right after your Salam.',
      'Recite "Subḥānal-Malikil-Quddūs" once softly.',
      'Recite "Subḥānal-Malikil-Quddūs" a second time softly.',
      'Recite "Subḥānal-Malikil-Quddūs" a third time, gently elongating it with a slightly raised voice — your Witr prayer is now complete.',
    ],
    whatToDoUr: [
      'سلام پھیرنے کے فوراً بعد اپنی جگہ پر اطمینان سے بیٹھے رہیں۔',
      'پہلی مرتبہ آہستہ «سبحان الملك القدوس» پڑھیں۔',
      'دوسری مرتبہ بھی آہستہ «سبحان الملك القدوس» پڑھیں۔',
      'تیسری مرتبہ ذرا بلند آواز سے لمبا کھینچ کر «سبحان الملك القدوس» پڑھیں — آپ کی نمازِ وتر مکمل ہو گئی۔',
    ],
    postureChecklist: [
      {
        en: 'Clear separation: this Dhikr happens strictly AFTER Salam completes Witr',
        ur: 'واضح فرق: یہ ذکر سلام پھیر کر نماز مکمل ہونے کے بعد پڑھا جاتا ہے',
      },
      {
        en: 'Elongate slightly on the 3rd repetition per Sunan Abi Dawud 1430 & an-Nasa\'i 1699',
        ur: 'تیسری بار آواز تھوڑی بلند کر کے مد/طوالت کے ساتھ پڑھنا سنت ہے',
      },
    ],
    animationId: 'witr_post_dhikr',
    animationLabelEn: 'Post-Salam Seated Dhikr · Subhanal-Malikil-Quddus (3x)',
    animationLabelUr: 'سلام کے بعد کا ذکر · سبحان الملك القدوس (تین بار)',
    isPostSalah: true,
    supplicationCards: [
      {
        id: 'witr-post-dhikr-card',
        labelEn: 'Post-Witr Tasbeeh (Recite 3 Times After Salam)',
        labelUr: 'وتر کے بعد کی تسبیح (سلام کے بعد 3 مرتبہ)',
        arabic: 'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ',
        transliteration: 'Subḥānal-Malikil-Quddūs (3x — elongate & raise slightly on the 3rd).',
        translationEn: 'Glory be to the Sovereign, the Most Holy.',
        translationUr: 'پاک ہے وہ سچا بادشاہ جو نہایت مقدس ہے۔',
        reference: {
          book: 'Sunan an-Nasa\'i',
          reference: '1699',
          grade: 'Sahih',
          noteEn: 'Also in Sunan Abi Dawud 1430 & Sunan an-Nasa\'i 1732.',
          noteUr: 'سنن ابی داؤد 1430 اور سنن نسائی 1732 میں بھی مروی ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sunan an-Nasa\'i',
        reference: '1699',
        grade: 'Sahih',
        noteEn: 'When the Messenger of Allah ﷺ finished Witr with Salam, he said Subhanal-Malikil-Quddus 3 times.',
        noteUr: 'نبی ﷺ سلام پھیرنے کے بعد تین بار «سبحان الملك القدوس» فرماتے۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1430',
        grade: 'Sahih',
        noteEn: 'Raised his voice slightly and elongated on the third repetition.',
        noteUr: 'تیسری مرتبہ آواز ذرا بلند فرماتے اور کھینچ کر پڑھتے۔',
      },
    ],
    scholarlyNoteEn:
      'Some reports (e.g., Sunan ad-Daraqutni) add "Rabbil-malā’ikati war-Rūḥ" after the third repetition; scholars note its chain is weaker than the core 3x "Subḥānal-Malikil-Quddūs" in Abi Dawud & an-Nasa\'i, though mentioning it after the verified phrase is recorded among scholars.',
    scholarlyNoteUr:
      'دارقطنی وغیرہ کی بعض روایات میں تیسری مرتبہ کے بعد «رب الملائكة والروح» کا اضافہ بھی آتا ہے؛ تاہم ابی داؤد اور نسائی والی تین مرتبہ «سبحان الملك القدوس» کی روایت زیادہ مضبوط اور متفق علیہ ہے۔',
  },
];
