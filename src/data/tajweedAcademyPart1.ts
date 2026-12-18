import type { TajweedCourseLevel, TajweedModule } from './tajweedAcademyTypes';

export const TAJWEED_LEVELS: TajweedCourseLevel[] = [
  {
    id: 'beginner',
    order: 1,
    title: 'Beginner / Basic',
    titleUr: 'ابتدائی درجہ (Beginner / Basic)',
    titleAr: 'المستوى المبتدئ (الأساسي)',
    subtitle: 'Stage A & B: 28 Arabic letters, Makharij, Harakat, Tanween, Standing Vowels, Madd/Leen, Sukoon, Shaddah & joined words',
    subtitleUr: 'مرحلہ الف و ب: ۲۸ حروفِ تہجی، مخارج، حرکات، تنوین، کھڑی حرکات، مد و لین، سکون، تشدید اور جڑے ہوئے الفاظ',
    subtitleAr: 'المرحلتان أ وب: الحروف الهجائية، المخارج، الحركات، التنوين، الحركات القائمة، المد واللين، السكون والشدة',
  },
  {
    id: 'intermediate',
    order: 2,
    title: 'Intermediate',
    titleUr: 'درمیانی درجہ (Intermediate)',
    titleAr: 'المستوى المتوسط',
    subtitle: 'Stage C (Core Tajweed): Sifaat, Noon Sakinah & Tanween, Meem Sakinah, Ghunnah & Qalqalah',
    subtitleUr: 'مرحلہ ج (بنیادی تجوید): صفاتِ حروف، نون و میم ساکن، غنہ اور قلقلہ',
    subtitleAr: 'المرحلة ج (أساسيات التجويد): الصفات، أحكام النون والميم الساكنتين، الغنة والقلقلة',
  },
  {
    id: 'advanced',
    order: 3,
    title: 'Advanced',
    titleUr: 'اعلیٰ درجہ (Advanced)',
    titleAr: 'المستوى المتقدم',
    subtitle: 'Stage C & D (Mastery): All Madd types, Tafkheem/Tarqeeq, Laam & Raa, Waqf/Ibtida & Practical Quran Recitation',
    subtitleUr: 'مرحلہ ج و د (تکمیل و عملی تلاوت): مد کی اقسام، تفخیم و ترقیق، لام و را، وقف و ابتدا اور عملی مشقِ قرآن',
    subtitleAr: 'المرحلتان ج ود (الإتقان والتطبيق): أنواع المدود، التفخيم والترقيق، الوقف والابتداء والتلاوة التطبيقية',
  },
];

export const TAJWEED_MODULES_PART1: TajweedModule[] = [
  // =========================================================================
  // MODULE 1: INTRODUCTION TO TAJWEED (8 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-1',
    moduleNumber: 1,
    levelId: 'beginner',
    title: 'Introduction to Tajweed',
    titleUr: 'ماڈیول ۱: علمِ تجوید کا تعارف',
    summary: 'Linguistic & technical meaning of Tajweed, purpose, Lahn Jali vs Lahn Khafi, terminology, and Riwayah Hafs \'an \'Asim.',
    summaryUr: 'تجوید کا لغوی و اصطلاحی مفہوم، مقصد، لحنِ جلی و خفی، بنیادی اصطلاحات اور روایتِ حفص کا تعارف۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm1-l1',
        moduleId: 'mod-1',
        lessonNumber: 1,
        title: 'What is Tajweed? (Definition & Linguistic Roots)',
        titleUr: 'تجوید کیا ہے؟ (لغوی و اصطلاحی تعریف)',
        durationMin: 5,
        objectives: [
          'Understand the Arabic root j-w-d and its linguistic meaning "to make better / beautify".',
          'Define Tajweed technically as giving every letter its right (Haqq) and due (Mustahaqq).',
        ],
        objectivesUr: [
          'تجوید کا لغوی معنی (عمدہ اور خوبصورت بنانا) سمجھنا۔',
          'اصطلاح میں ہر حرف کو اس کے حق اور مستحق کے ساتھ ادا کرنے کا مفہوم جاننا۔',
        ],
        explanation:
          'Linguistically, Tajweed (تَجْوِيد) comes from the Arabic root ج-و-د meaning "excellence, betterment, and precision". Technically in Quranic sciences, Tajweed means articulating every Arabic letter from its exact exit point (Makhraj) while giving it all its permanent characteristics (Haqq — such as Jahr, Hams, Isti\'la) and its conditional characteristics arising from neighboring letters (Mustahaqq — such as Izhar, Idgham, Ikhfa, Tafkheem, or Tarqeeq). Allah commands in Surah Al-Muzzammil (73:4): "And recite the Quran with measured recitation (Tarteel)."',
        explanationUr:
          'تجوید کا لغوی معنی کسی کام کو عمدہ، خوبصورت اور بہتر طریقے سے کرنا ہے۔ علمِ تجوید کی اصطلاح میں اس سے مراد ہر حرف کو اس کے اصل مخرج سے تمام صفاتِ لازمہ (حق) اور صفاتِ عارضہ (مستحق مثلاً اظہار، ادغام، اخفاء، تفخیم و ترقیق) کی مکمل رعایت کے ساتھ ادا کرنا ہے۔ قرآنِ کریم میں حکم ہے: وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا (المزمل: ۴) یعنی قرآن کو ٹھہر ٹھہر کر صاف اور واضح انداز میں پڑھو۔',
        mouthTongueGuidance:
          'Tarteel begins with unhurried breathing: pause cleanly between ayahs, avoid rushing consonants together, and listen carefully to how a verified reciter separates each syllable.',
        mouthTongueGuidanceUr:
          'ترتیل کی شروعات پرسکون سانس اور ٹھہراؤ سے ہوتی ہے؛ الفاظ کو جلدی میں آپس میں گڈمڈ کیے بغیر ہر حرکت اور حرف کو واضح ادا کریں۔',
        examples: [
          {
            arabic: 'وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا',
            translit: 'Wa rattili l-Qur\'āna tartīlā',
            meaning: 'And recite the Quran with measured, clear recitation.',
            meaningUr: 'اور قرآن کو ٹھہر ٹھہر کر صاف پڑھو۔',
            ruleTag: 'Tarteel Principle',
            ruleTagUr: 'اصولِ ترتیل',
            surahRef: 'Al-Muzzammil 73:4',
            surahId: 73,
            ayahNum: 4,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ',
            translit: 'Innā naḥnu nazzalna dh-dhikra',
            meaning: 'Indeed, it is We who sent down the Reminder.',
            meaningUr: 'بے شک ہم ہی نے اس ذکر (قرآن) کو نازل فرمایا۔',
            ruleTag: 'Preserved Recitation',
            ruleTagUr: 'محفوظ تلاوت',
            surahRef: 'Al-Hijr 15:9',
            surahId: 15,
            ayahNum: 9,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 73,
          ayahNum: 4,
          label: 'Listen: Al-Muzzammil 73:4 (Command of Tarteel)',
          labelUr: 'سنیں: سورۃ المزمل ۷۳:۴ (ترتیل کا حکم)',
        },
        diagramType: 'none',
        commonMistakes: [
          'Assuming Tajweed means singing melodies rather than exact phonetic articulation of Arabic letters.',
          'Speed-reading (Hadr) so fast that vowels, Shaddah, and stops collapse.',
        ],
        commonMistakesUr: [
          'تجوید کو صرف خوبصورت آواز یا سر لگانا سمجھ لینا، حالانکہ اصل چیز مخارج و صفات کی صحت ہے۔',
          'اتنی تیز تلاوت کرنا کہ حرکات اور تشدید ادھورے رہ جائیں۔',
        ],
        exercise: {
          title: 'Haqq vs. Mustahaqq Quick Check',
          titleUr: 'حرف کے حق اور مستحق کی مشق',
          instruction: 'Identify whether the feature is permanent (Haqq) or conditional (Mustahaqq).',
          instructionUr: 'بتائیں کہ درج ذیل صفت دائمی (حق) ہے یا عارضی (مستحق):',
          items: [
            {
              id: 'm1l1-ex1',
              arabic: 'قُلْ',
              prompt: 'The heavy Isti\'la quality inherent in the letter Qaaf (ق) belongs to its:',
              promptUr: 'حرف قاف (ق) کی لازمی صفت استعلاء اس کا کیا کہلاتی ہے؟',
              options: ['Permanent right (Haqq)', 'Conditional rule (Mustahaqq)', 'Stopping sign only'],
              optionsUr: ['حرف کا دائمی حق (صفاتِ لازمہ)', 'عارضی قاعدہ (صفاتِ عارضہ)', 'صرف علامتِ وقف'],
              correctIndex: 0,
              explanation: 'Isti\'la never leaves the letter Qaaf in any word; therefore it is part of its permanent right (Haqq).',
              explanationUr: 'استعلاء حرف قاف سے کبھی جدا نہیں ہوتا، اس لیے یہ اس کی صفتِ لازمہ (حق) ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l1-q1',
            type: 'mcq',
            prompt: 'What does Tajweed mean technically in Quranic recitation?',
            promptUr: 'علمِ تجوید کی اصطلاحی تعریف کیا ہے؟',
            options: [
              'Articulating every letter from its Makhraj with its permanent and conditional characteristics',
              'Reciting only with musical melodies regardless of letter exits',
              'Translating the Arabic text into local languages',
            ],
            optionsUr: [
              'ہر حرف کو اس کے مخرج سے تمام صفاتِ لازمہ و عارضہ کے ساتھ ادا کرنا',
              'صرف خوش الحانی سے پڑھنا چاہے مخارج بدل جائیں',
              'قرآن کا صرف ترجمہ پڑھنا',
            ],
            correctIndex: 0,
            explanation: 'Classical scholars (like Ibn al-Jazari) define Tajweed as giving each letter its Haqq (inherent Sifaat & Makhraj) and Mustahaqq (resulting rules).',
            explanationUr: 'امام ابن الجزریؒ کے مطابق تجوید ہر حرف کو اس کے مخرج، حق اور مستحق کے ساتھ ادا کرنے کا نام ہے۔',
          },
        ],
      },
      {
        id: 'm1-l2',
        moduleId: 'mod-1',
        lessonNumber: 2,
        title: 'Meaning & Importance of Tajweed in Daily Worship',
        titleUr: 'تجوید کی اہمیت اور عبادت میں اس کا مقام',
        durationMin: 4,
        objectives: [
          'Distinguish theoretical knowledge of Tajweed rules (Fard Kifayah) from practical accurate recitation (Fard \'Ayn).',
          'Appreciate why preserving exact Arabic sounds protects the revealed meaning.',
        ],
        objectivesUr: [
          'علمِ تجوید کے نظریاتی علم (فرضِ کفایہ) اور عملی صحیح تلاوت (فرضِ عین) کا فرق سمجھنا۔',
          'صلاحیت کے مطابق صحیح تلفظ کی اہمیت جاننا۔',
        ],
        explanation:
          'Islamic scholarship distinguishes two aspects of Tajweed: (1) Studying formal technical definitions and terminology is Fard Kifayah (communal obligation met when scholars preserve the science), whereas (2) applying accurate pronunciation to avoid changing letters or distorting meaning in Salah and daily recitation is Fard \'Ayn (individual duty according to one\'s capacity). The Quran reached us through an unbroken oral chain of transmission (Talaqqi) going back to the Prophet Muhammad ﷺ as taught by Jibreel (peace be upon him).',
        explanationUr:
          'علمائے تجوید کے نزدیک: (۱) تجوید کے فنی قواعد و اصطلاحات سیکھنا فرضِ کفایہ ہے، جبکہ (۲) نماز اور تلاوت میں حروف کو درست ادا کرنا تاکہ معنی نہ بدلیں ہر مسلمان پر اپنی استطاعت کے مطابق فرضِ عین ہے۔ قرآن کریم ہم تک نبی اکرم ﷺ سے مسلسل زبانی تلقین (تلقی و مشافہہ) کے ذریعے پہنچا ہے۔',
        mouthTongueGuidance:
          'Prioritize clear consonant precision (e.g., separating س and ص, ق and ك, ح and ه) even before memorizing advanced rules.',
        mouthTongueGuidanceUr:
          'بنیادی عبادت اور نماز کی درستی کے لیے سب سے پہلے حروف کے درمیان فرق (مثلاً س/ص، ق/ک، ح/ہ) صاف کرنا اولین ترجیح ہے۔',
        examples: [
          {
            arabic: 'فَٱقْرَءُوا۟ مَا تَيَسَّرَ مِنَ ٱلْقُرْءَانِ',
            translit: 'Faqra\'ū mā tayassara mina l-Qur\'ān',
            meaning: 'So recite what is easy [for you] of the Quran.',
            meaningUr: 'پس جتنا آسانی سے ہو سکے قرآن پڑھا کرو۔',
            ruleTag: 'Devoted Recitation',
            ruleTagUr: 'تلاوت کی ترغیب',
            surahRef: 'Al-Muzzammil 73:20',
            surahId: 73,
            ayahNum: 20,
          },
        ],
        qariDemo: {
          surahId: 73,
          ayahNum: 20,
          label: 'Listen: Al-Muzzammil 73:20',
          labelUr: 'سنیں: سورۃ المزمل ۷۳:۲۰',
        },
        diagramType: 'none',
        commonMistakes: [
          'Feeling discouraged and abandoning recitation because one has not mastered advanced rules yet.',
          'Reciting Surah Al-Fatihah in Salah rapidly while dropping letters or swapping sounds.',
        ],
        commonMistakesUr: [
          'مشکل اصطلاحات سے گھبرا کر تلاوت ترک کر دینا، حالانکہ سیکھنے کی کوشش بھی باعثِ اجر ہے۔',
          'نماز میں سورۃ الفاتحہ اتنی تیزی سے پڑھنا کہ حروف یا شد چھوٹ جائیں۔',
        ],
        exercise: {
          title: 'Practical vs. Theoretical Duty',
          titleUr: 'عملی بمقابلہ نظریاتی ذمہ داری',
          instruction: 'Select the accurate scholarly statement.',
          instructionUr: 'درست علمی بیان منتخب کریں:',
          items: [
            {
              id: 'm1l2-ex1',
              arabic: 'قُلْ / كُلْ',
              prompt: 'Pronouncing letters cleanly enough in Salah so words do not change into other words is:',
              promptUr: 'نماز میں حروف کو اتنا درست پڑھنا کہ معنی نہ بدلیں:',
              options: ['Practically obligatory upon every reciter to their ability', 'Optional only for Imams', 'Only for Arabic speakers'],
              optionsUr: ['ہر پڑھنے والے پر استطاعت کے مطابق عملی طور پر لازم ہے', 'صرف اماموں کے لیے ہے', 'صرف عربوں کے لیے ہے'],
              correctIndex: 0,
              explanation: 'Every Muslim must strive to recite Surah Al-Fatihah and short Surahs cleanly without distorting letters or vowels.',
              explanationUr: 'ہر مسلمان کو اپنی استطاعت کے مطابق نماز کی قرأت درست کرنے کی کوشش کرنی چاہیے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l2-q1',
            type: 'mcq',
            prompt: 'How was authentic Quranic pronunciation originally transmitted to the Ummah?',
            promptUr: 'قرآنِ کریم کا درست تلفظ امت تک کس ذریعے سے پہنچا؟',
            options: [
              'Direct oral transmission (Talaqqi) from teacher to student tracing back to the Prophet ﷺ',
              'Written vowel symbols invented centuries before Islam',
              'Silent reading without listening to teachers',
            ],
            optionsUr: [
              'استاد سے شاگرد تک مسلسل زبانی تلقین (تلقی) کے ذریعے نبی اکرم ﷺ تک',
              'بغیر زبانی روایت کے صرف کتابوں سے',
              'صرف خاموش مطالعے سے',
            ],
            correctIndex: 0,
            explanation: 'Oral transmission from a qualified teacher (Talaqqi wal-Mushafahah) is the bedrock of Quranic preservation.',
            explanationUr: 'تجوید کی اصل بنیاد استاد سے سن کر اور سنا کر سیکھنا (تلقی و مشافہہ) ہے۔',
          },
        ],
      },
      {
        id: 'm1-l3',
        moduleId: 'mod-1',
        lessonNumber: 3,
        title: 'Purpose of Learning Tajweed',
        titleUr: 'تجوید سیکھنے کا اصل مقصد',
        durationMin: 4,
        objectives: [
          'Connect phonetic accuracy directly to semantic preservation in Arabic.',
          'Understand how changing a single letter or vowel alters meaning.',
        ],
        objectivesUr: [
          'لفظ کی درستی اور معنی کے تحفظ کا گہرا تعلق سمجھنا۔',
          'مثالوں سے دیکھنا کہ ایک حرف یا حرکت بدلنے سے معنی کیسے بدلتے ہیں۔',
        ],
        explanation:
          'In Arabic, subtle contrasts carry completely different meanings. Look at three pairs: (1) قَلْب (qalb = heart) vs كَلْب (kalb = dog); (2) عَسَىٰ (\'asa = perhaps) vs عَصَىٰ (\'asa with ص = disobeyed); (3) أَنْعَمْتَ (an\'amta = You blessed) vs أَنْعَمْتُ (an\'amtu = I blessed). The purpose of Tajweed is to protect the tongue from distorting Allah\'s speech while cultivating reverence, clarity, and beauty.',
        explanationUr:
          'عربی زبان میں ایک حرف یا ایک زبر/پیش بدلنے سے پورا مفہوم بدل جاتا ہے۔ مثال کے طور پر: (۱) قَلْب (دل) بمقابلہ كَلْب (کتا)، (۲) عَسَىٰ (شاید) بمقابلہ عَصَىٰ (نافرمانی کی)، (۳) أَنْعَمْتَ (تُو نے انعام کیا) بمقابلہ أَنْعَمْتُ (میں نے انعام کیا)۔ تجوید سیکھنے کا مقصد زبان کو ایسی غلطیوں سے بچا کر کلامِ الٰہی کو اصل صورت میں ادا کرنا ہے۔',
        mouthTongueGuidance:
          'Always check ending Harakat on verbs and pronouns—especially Ta with Fathah (تَ) in صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ.',
        mouthTongueGuidanceUr:
          'افعال کے آخری اعراب پر خاص توجہ دیں، مثلاً سورۃ الفاتحہ میں أَنْعَمْتَ کی ت پر زبر واضح رکھیں۔',
        examples: [
          {
            arabic: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
            translit: 'Ṣirāṭa lladhīna anʿamta ʿalayhim',
            meaning: 'The path of those upon whom You (Allah) have bestowed favor.',
            meaningUr: 'ان لوگوں کا راستہ جن پر تُو نے انعام فرمایا۔',
            ruleTag: 'Meaning & Harakat',
            ruleTagUr: 'اعراب اور معنی کا تحفظ',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
          },
          {
            arabic: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ',
            translit: 'Qul aʿūdhu bi-rabbi l-falaq',
            meaning: 'Say, "I seek refuge in the Lord of daybreak." (Qul = Say; Kul = Eat!)',
            meaningUr: 'کہہ دیجیے میں صبح کے رب کی پناہ مانگتا ہوں۔ (قُلْ = کہو، كُلْ = کھاؤ)',
            ruleTag: 'ق vs ك Meaning Contrast',
            ruleTagUr: 'ق اور ک کا معنوی فرق',
            surahRef: 'Al-Falaq 113:1',
            surahId: 113,
            ayahNum: 1,
            highlightColor: 'tafkheem',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 7,
          label: 'Listen: Al-Fatihah 1:7 (Notice ع، ص، ط، ض and أَنْعَمْتَ)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۷',
        },
        diagramType: 'pairs',
        commonMistakes: [
          'Saying Kul instead of Qul in Qul Huwa Allahu Ahad.',
          'Mixing \'Ayn (ع) and Hamza (ء) in Al-\'Alameen or Na\'budu.',
        ],
        commonMistakesUr: [
          'قُلْ کو كُلْ (کھاؤ) پڑھ دینا۔',
          'الْعَالَمِينَ یا نَعْبُدُ میں ع کو ہمزہ بنا دینا۔',
        ],
        exercise: {
          title: 'Spot the Meaning Impact',
          titleUr: 'معنی پر اثر کی پہچان',
          instruction: 'Choose why careful letter contrast matters in this word.',
          instructionUr: 'اس لفظ میں درست مخرج کیوں ضروری ہے؟',
          items: [
            {
              id: 'm1l3-ex1',
              arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
              prompt: 'If a reciter pronounces قُلْ with a light Kaaf (كُلْ), what happens?',
              promptUr: 'اگر کوئی قُلْ کو باریک کاف (كُلْ) پڑھے تو کیا ہوتا ہے؟',
              options: [
                'The Arabic meaning changes from "Say" to "Eat"',
                'It is merely a decorative style difference',
                'Only Madd duration changes',
              ],
              optionsUr: [
                'معنی "کہہ دیجیے" سے بدل کر "کھاؤ" ہو جاتا ہے',
                'صرف لہجے کا معمولی فرق ہے',
                'صرف مد کی مقدار بدلتی ہے',
              ],
              correctIndex: 0,
              explanation: 'Swapping Qaaf (ق) for Kaaf (ك) transforms qul ("say") into kul ("eat"), a clear Lahn Jali.',
              explanationUr: 'ق کو ک سے بدلنے پر قُلْ (کہو) سے كُلْ (کھاؤ) بن جاتا ہے جو کھلی غلطی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l3-q1',
            type: 'mcq',
            prompt: 'Why is keeping Fathah on the Ta of أَنْعَمْتَ in Surah Al-Fatihah critical?',
            promptUr: 'أَنْعَمْتَ کی تاء پر زبر برقرار رکھنا کیوں ضروری ہے؟',
            arabicSnippet: 'أَنْعَمْتَ عَلَيْهِمْ',
            options: [
              'Fathah (تَ) addresses Allah ("You blessed"), whereas Dammah (تُ) means "I blessed"',
              'It creates a 6-count Madd Lazim',
              'It turns Noon into Iqlab',
            ],
            optionsUr: [
              'زبر (تَ) کا مطلب ہے "تُو نے انعام کیا" جبکہ پیش (تُ) سے مطلب "میں نے انعام کیا" ہو جاتا ہے',
              'اس سے مدِ لازم بنتی ہے',
              'اس سے اقلاب ہوتا ہے',
            ],
            correctIndex: 0,
            explanation: 'Changing ending vowel from Fathah to Dammah reverses the subject of the verb in Surah Al-Fatihah.',
            explanationUr: 'حرکت بدلنے سے فاعل بدل جاتا ہے اور دعا کا مفہوم خراب ہو جاتا ہے۔',
          },
        ],
      },
      {
        id: 'm1-l4',
        moduleId: 'mod-1',
        lessonNumber: 4,
        title: 'Importance of Correct Quranic Pronunciation & Levels of Pace',
        titleUr: 'درست تلفظ کی اہمیت اور تلاوت کے مراتب (رفتار)',
        durationMin: 4,
        objectives: [
          'Learn the three classical paces of recitation: Tahqeeq, Tadweer, and Hadr.',
          'Ensure Tajweed accuracy remains mandatory across every speed.',
        ],
        objectivesUr: [
          'تلاوت کی تین مستند رفتاریں (تحقیق، تدویر، حدر) جاننا۔',
          'یہ سمجھنا کہ تیز تلاوت میں بھی تجوید کے بنیادی قواعد برقرار رہتے ہیں۔',
        ],
        explanation:
          'Classical Tajweed masters recognize three valid paces (Maratib al-Qira\'ah): (1) Tahqeeq — slow, deliberate teaching pace used for learning and precision; (2) Tadweer — balanced medium pace commonly used in daily prayer and steady reading; (3) Hadr — brisk fluent pace used for revision/Hifz while still strictly honoring every Makhraj, Ghunnah, Qalqalah, and Madd proportion. Speed is NEVER an excuse to swallow letters.',
        explanationUr:
          'قراء کے ہاں تلاوت کے تین معتبر درجے ہیں: (۱) تحقیق: بہت ٹھہر کر سیکھنے سکھانے کے انداز میں پڑھنا؛ (۲) تدویر: درمیانی متوازن رفتار؛ (۳) حدر: تیز مگر مخارج، غنہ اور مد کی حدود کی مکمل رعایت کے ساتھ پڑھنا۔ تیز پڑھنے میں بھی حروف کھانے کی اجازت نہیں۔',
        mouthTongueGuidance:
          'When practising new rules in this academy, stay in Tahqeeq (slow deliberate pace) until every tongue movement feels natural.',
        mouthTongueGuidanceUr:
          'نئے قواعد سیکھتے وقت "تحقیق" یعنی دھیمی اور واضح رفتار اختیار کریں۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
            translit: 'Bismi llāhi r-Raḥmāni r-Raḥīm',
            meaning: 'In the Name of Allah, the Entirely Merciful, the Especially Merciful.',
            meaningUr: 'اللہ کے نام سے شروع جو نہایت مہربان رحم والا ہے۔',
            ruleTag: 'Tahqeeq Practice',
            ruleTagUr: 'تحقیق کی مشق',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 1,
          label: 'Listen: Bismillah (Measured Tahqeeq Model)',
          labelUr: 'سنیں: بسم اللہ (تحقیق کے ساتھ)',
        },
        diagramType: 'none',
        commonMistakes: [
          'Skipping short vowels or swallowing weak letters (like ه or ع) during brisk recitation.',
        ],
        commonMistakesUr: [
          'تیز تلاوت کے دوران ہائے ضمیر یا عین جیسی آوازوں کو غائب کر دینا۔',
        ],
        exercise: {
          title: 'Choose the Right Pace',
          titleUr: 'تلاوت کی رفتار کا انتخاب',
          instruction: 'Match each study goal with its recommended pace.',
          instructionUr: 'مقصد کے مطابق تلاوت کا درجہ منتخب کریں:',
          items: [
            {
              id: 'm1l4-ex1',
              arabic: 'تَحْقِيق',
              prompt: 'Which pace is best when practicing difficult Makharij for the first time?',
              promptUr: 'نئے اور مشکل مخارج کی مشق کے لیے کون سی رفتار بہترین ہے؟',
              options: ['Tahqeeq (slow & deliberate)', 'Hadr (brisk pace)', 'Whispering rapidly'],
              optionsUr: ['تحقیق (دھیمی اور واضح)', 'حدر (تیز)', 'جلدی میں سرگوشی'],
              correctIndex: 0,
              explanation: 'Tahqeeq gives your tongue, throat, and ear time to verify every Makhraj and vowel count.',
              explanationUr: 'تحقیق میں ہر حرف اور حرکت کو سن کر اور جانچ کر ادا کرنے کا پورا موقع ملتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l4-q1',
            type: 'mcq',
            prompt: 'During brisk recitation (Hadr), which statement is true?',
            promptUr: 'حدر (تیز تلاوت) میں کون سی بات درست ہے؟',
            options: [
              'All Makharij, Ghunnah, and Madd proportions must still be preserved faithfully',
              'Ghunnah and Madd rules are cancelled',
              'Letters may be merged arbitrarily to save breath',
            ],
            optionsUr: [
              'تمام مخارج، غنہ اور مد کی متناسب مقدار برقرار رکھنا لازم ہے',
              'غنہ اور مد ختم ہو جاتے ہیں',
              'سانس بچانے کے لیے حروف چھوڑے جا سکتے ہیں',
            ],
            correctIndex: 0,
            explanation: 'All three Maratib (Tahqeeq, Tadweer, Hadr) require complete adherence to Tajweed.',
            explanationUr: 'تینوں مراتب میں تجوید کے اصولوں کی پابندی ضروری ہے۔',
          },
        ],
      },
      {
        id: 'm1-l5',
        moduleId: 'mod-1',
        lessonNumber: 5,
        title: 'Common Mistakes in Quran Recitation',
        titleUr: 'تلاوتِ قرآن میں پائی جانے والی عام غلطیاں',
        durationMin: 5,
        objectives: [
          'Spot the top 6 everyday recitation habits across non-Arabic speakers.',
          'Learn practical drills to eliminate letter mixing, hidden nasalization, and vowel distortion.',
        ],
        objectivesUr: [
          'غیر عرب قارئین میں عام ۶ غلطیوں کی نشاندہی کرنا۔',
          'ان غلطیوں کی اصلاح کا عملی طریقہ سیکھنا۔',
        ],
        explanation:
          'Six widespread habits hurt accuracy: (1) Replacing Arabic interdentals ث ذ ظ with Urdu/English "s" and "z"; (2) Pronouncing ت/د with curled retroflex Urdu ٹ/ڈ; (3) Confusing throat letters ح/ه and ع/ء; (4) Nasalizing plain Madd vowels (ـَا ـِي ـُو) through the nose; (5) Making heavy letters thin (ص، ق، ض، ط) or light letters heavy near them; (6) Adding accidental echo (Qalqalah) to non-Qalqalah vowelless letters like لْ، مْ، نْ، سْ.',
        explanationUr:
          'تلاوت میں عام طور پر ۶ بڑی خامیاں دیکھی جاتی ہیں: (۱) ث، ذ، ظ کو س یا ز کی طرح پڑھنا؛ (۲) ت اور د کو اردو ٹ/ڈ جیسا موٹا کرنا؛ (۳) حلق کے حروف ح/ہ اور ع/ء میں فرق نہ کرنا؛ (۴) حروفِ مدہ کی آواز ناک میں لے جانا؛ (۵) پُر حروف (ص، ق، ض، ط) کو باریک پڑھنا یا ان کے ساتھ والے باریک حرف کو موٹا کر دینا؛ (۶) غیر قلقلہ ساکن حروف (مثلاً لْ، مْ، سْ) پر قلقلہ جیسا جھٹکا دینا۔',
        mouthTongueGuidance:
          'Pinch your nostrils gently while sustaining "أَعُوذُ بِاللَّهِ" — only Ghunnah should feel nasal, NEVER the Madd vowels ū or ī.',
        mouthTongueGuidanceUr:
          'أَعُوذُ بِاللَّهِ پڑھتے وقت ناک ہلکا سا پکڑ کر چیک کریں: واؤ مدہ اور یاء مدہ میں ناک میں آواز ہرگز نہیں گونجنی چاہیے۔',
        examples: [
          {
            arabic: 'أَعُوذُ بِٱللَّهِ مِنَ ٱلشَّيْطَٰنِ ٱلرَّجِيمِ',
            translit: 'Aʿūdhu billāhi mina sh-shayṭāni r-rajīm',
            meaning: 'Watch ع vs ء, clean interdental ذ, non-nasal ū/ī, and heavy ط.',
            meaningUr: 'ع اور ء کا فرق، ذ کی نرمی، غیر غنہ مد اور ط کی تفخیم پر توجہ دیں۔',
            ruleTag: 'Common Habit Audit',
            ruleTagUr: 'عام غلطیوں کا جائزہ',
            surahRef: 'Isti\'adhah (An-Nahl 16:98)',
          },
        ],
        diagramType: 'pairs',
        commonMistakes: [
          'Saying "Aoozu" with Zay instead of Dhaal (أَعُوذُ), or dropping the \'Ayn.',
          'Over-bouncing the Meem in الْحَمْدُ as if it had a vowel ("Al-Hama-du").',
        ],
        commonMistakesUr: [
          'أَعُوذُ میں ذال کو زاء کی طرح پڑھنا یا عین چھوڑ دینا۔',
          'الْحَمْدُ میں میم ساکن پر جھٹکا ("الحمَ دُ") دے دینا۔',
        ],
        exercise: {
          title: 'Spot the Common Habit',
          titleUr: 'غلط عادت کی نشاندہی',
          instruction: 'Identify what goes wrong in the example below.',
          instructionUr: 'درج ذیل غلطی کی اصل وجہ منتخب کریں:',
          items: [
            {
              id: 'm1l5-ex1',
              arabic: 'ٱلْحَمْدُ',
              prompt: 'Reading "Al-Hamadu" with a slight vowel sound after the Meem is an error in:',
              promptUr: 'الْحَمْدُ میں میم ساکن پر ہلکی سی حرکت لگا دینا کس چیز کی غلطی ہے؟',
              options: [
                'Disturbing Sukoon (breaking Tawassut with an added vowel)',
                'Madd Wajib Muttasil',
                'Iqlab',
              ],
              optionsUr: [
                'سکون کو توڑ کر غیر ضروری حرکت/جھٹکا پیدا کرنا',
                'مدِ واجب متصل',
                'اقلاب',
              ],
              correctIndex: 0,
              explanation: 'Meem Sakinah here has Izhar Shafawi and Tawassut; keep lips closed briefly without any vowel bounce.',
              explanationUr: 'میم ساکن پر اظہارِ شفوی ہے؛ بغیر حرکت دیے توسط کے ساتھ صاف پڑھیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l5-q1',
            type: 'mcq',
            prompt: 'Which set of letters should NEVER receive an echoing Qalqalah bounce?',
            promptUr: 'کن ساکن حروف پر کبھی قلقلہ نہیں کیا جاتا؟',
            options: [
              'لْ مْ نْ سْ ضْ',
              'قْ طْ بْ جْ دْ',
              'Both groups always have Qalqalah',
            ],
            optionsUr: [
              'لْ مْ نْ سْ ضْ',
              'قْ طْ بْ جْ دْ',
              'دونوں گروپوں پر قلقلہ ہوتا ہے',
            ],
            correctIndex: 0,
            explanation: 'Only ق ط ب ج د (Qutub Jad) take Qalqalah when Sakinah. Bouncing لْ مْ ضْ adds non-existent vowels.',
            explanationUr: 'قلقلہ صرف ۵ حروف (ق ط ب ج د) کے ساتھ خاص ہے؛ باقی ساکن حروف کو نہیں اچھالا جاتا۔',
          },
        ],
      },
      {
        id: 'm1-l6',
        moduleId: 'mod-1',
        lessonNumber: 6,
        title: 'Major vs. Minor Errors (Lahn Jali & Lahn Khafi)',
        titleUr: 'لحنِ جلی اور لحنِ خفی (بڑی اور پوشیدہ غلطیاں)',
        durationMin: 6,
        objectives: [
          'Define Lahn Jali (obvious grammatical/letter errors) and why it is prohibited.',
          'Define Lahn Khafi (hidden errors in Tajweed refinement) and how to correct them.',
        ],
        objectivesUr: [
          'لحنِ جلی (ظاہری و بڑی غلطی) کی تعریف اور مثالیں جاننا۔',
          'لحنِ خفی (باریک تجویدی غلطی) کی پہچان اور حکم سمجھنا۔',
        ],
        explanation:
          'Scholars divide recitation errors (Lahn) into two tiers:\n1. Lahn Jali (اللَّحْنُ الْجَلِيّ — Obvious/Major Error): Alters Arabic grammar, swaps one letter for another (e.g., ص→س or ط→ت), changes a vowel (Fathah→Dammah), or drops/adds a letter/Shaddah. It is obvious to general listeners and scholars alike and is strictly impermissible (Haram if done deliberately or out of negligence when able to learn).\n2. Lahn Khafi (اللَّحْنُ الْخَفِيّ — Hidden/Minor Error): Leaves letters and vowels intact so words stay recognizable, yet violates Tajweed refinements — such as skipping Ghunnah, shortening Madd Wajib, dropping Qalqalah, or omitting Tafkheem/Tarqeeq. Recognized by Tajweed students/teachers and must be diligently corrected.',
        explanationUr:
          'تلاوت کی غلطیوں (لحن) کی دو قسمیں ہیں:\n۱۔ لحنِ جلی (کھلی/بڑی غلطی): ایک حرف کو دوسرے سے بدل دینا، زبر/زیر/پیش بدل دینا، یا حرف/تشدید کم و بیش کر دینا۔ اس سے الفاظ و معنی بگڑ جاتے ہیں، جان بوجھ کر یا سیکھنے میں سستی سے کرنا ناجائز ہے۔\n۲۔ لحنِ خفی (پوشیدہ/باریک غلطی): حروف اور حرکات تو قائم رہیں مگر تجوید کے قواعد و صفات (مثلاً غنہ، مد، قلقلہ، تفخیم و ترقیق) میں کمی رہ جائے۔ اسے اہلِ علم پہچانتے ہیں اور اس کی اصلاح بھی ضروری ہے۔',
        mouthTongueGuidance:
          'Fix all Lahn Jali mistakes first (clean letters, exact Harakat, firm Shaddah), then polish every Lahn Khafi detail (Ghunnah counts, Madd length, Tafkheem balance).',
        mouthTongueGuidanceUr:
          'پہلے لحنِ جلی (حروف، حرکات اور تشدید) کی اصلاح کریں، پھر لحنِ خفی (غنہ، مد، قلقلہ، تفخیم) کو نکھاریں۔',
        examples: [
          {
            arabic: 'عَسَىٰ / عَصَىٰ · أَنْعَمْتَ / أَنْعَمْتُ',
            translit: 'Swapping letters or ending Harakat = Lahn Jali',
            meaning: 'Major error altering word identity or grammar.',
            meaningUr: 'حرف یا حرکت بدل جانا لحنِ جلی ہے۔',
            ruleTag: 'Lahn Jali',
            ruleTagUr: 'لحنِ جلی',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
          },
          {
            arabic: 'إِنَّا أَعْطَيْنَٰكَ',
            translit: 'Dropping 2-count Ghunnah on إِنَّا or shortening Madd = Lahn Khafi',
            meaning: 'Words stay intact, but required Tajweed perfection is missed.',
            meaningUr: 'لفظ باقی رہا مگر غنہ یا مد کی مقدار پوری نہ ہوئی — لحنِ خفی۔',
            ruleTag: 'Lahn Khafi',
            ruleTagUr: 'لحنِ خفی',
            surahRef: 'Al-Kawthar 108:1',
            surahId: 108,
            ayahNum: 1,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 108,
          ayahNum: 1,
          label: 'Listen: Al-Kawthar 108:1 (Notice Ghunnah + Madd Munfasil)',
          labelUr: 'سنیں: سورۃ الکوثر ۱۰۸:۱',
        },
        diagramType: 'none',
        commonMistakes: [
          'Treating letter substitutions like س for ص as "minor" — substituting letters is Lahn Jali!',
        ],
        commonMistakesUr: [
          'حروف کی تبدیلی (مثلاً ص کو س پڑھنا) کو معمولی غلطی سمجھ لینا، حالانکہ یہ لحنِ جلی ہے۔',
        ],
        exercise: {
          title: 'Classify Lahn Jali vs. Lahn Khafi',
          titleUr: 'لحنِ جلی اور لحنِ خفی کی پہچان',
          instruction: 'Classify each recitation mistake accurately.',
          instructionUr: 'درج ذیل غلطی کی قسم منتخب کریں:',
          items: [
            {
              id: 'm1l6-ex1',
              arabic: 'ٱلصِّرَٰطَ ← السِّرَاطَ',
              prompt: 'Pronouncing ص as س in Al-Fatihah 1:6 is:',
              promptUr: 'الصِّرَاطَ میں ص کو س پڑھ دینا کون سی غلطی ہے؟',
              options: ['Lahn Jali (Major Error)', 'Lahn Khafi (Minor Error)', 'Acceptable variation'],
              optionsUr: ['لحنِ جلی (بڑی غلطی)', 'لحنِ خفی (باریک غلطی)', 'جائز لہجہ'],
              correctIndex: 0,
              explanation: 'Swapping one Arabic letter (ص) for a completely different letter (س) is Lahn Jali.',
              explanationUr: 'ایک حرف کو دوسرے حرف سے بدل دینا لحنِ جلی ہے۔',
            },
            {
              id: 'm1l6-ex2',
              arabic: 'إِنَّ ٱلْإِنسَٰنَ',
              prompt: 'Skipping the 2-count nasal Ghunnah on إِنَّ while still reading the letter Noon:',
              promptUr: 'إِنَّ میں نون مشدد پر ۲ حرکات غنہ کم کر دینا (بغیر حرف بدلے):',
              options: ['Lahn Khafi (Minor Error)', 'Lahn Jali (Major Error)', 'No error at all'],
              optionsUr: ['لحنِ خفی (تجویدی خامی)', 'لحنِ جلی (بڑی غلطی)', 'کوئی غلطی نہیں'],
              correctIndex: 0,
              explanation: 'The letter and vowel remain intact, yet a core Tajweed rule (Ghunnah duration) was neglected.',
              explanationUr: 'لفظ اور حرکت برقرار رہی مگر غنہ کی تجویدی مقدار چھوٹ گئی، یہ لحنِ خفی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l6-q1',
            type: 'mcq',
            prompt: 'Which of the following is an example of Lahn Khafi?',
            promptUr: 'ان میں سے کون سی مثال لحنِ خفی کی ہے؟',
            options: [
              'Stretching Madd Muttasil only 2 counts instead of 4–5 counts in Hafs Shatibiyyah',
              'Replacing Fathah with Kasrah on a word ending',
              'Reading ذ as ز',
            ],
            optionsUr: [
              'مدِ واجب متصل کو ۴۔۵ کے بجائے صرف ۲ حرکات کھینچنا',
              'آخری زبر کو زیر بنا دینا',
              'ذ کو ز کی طرح پڑھنا',
            ],
            correctIndex: 0,
            explanation: 'Changing vowels or swapping letters is Lahn Jali; shortening an obligatory Tajweed Madd elongation is Lahn Khafi.',
            explanationUr: 'حرکت یا حرف بدلنا لحنِ جلی ہے، جبکہ مد کی مقدار کم کرنا لحنِ خفی ہے۔',
          },
        ],
      },
      {
        id: 'm1-l7',
        moduleId: 'mod-1',
        lessonNumber: 7,
        title: 'Essential Tajweed Terminology',
        titleUr: 'علمِ تجوید کی بنیادی اصطلاحات',
        durationMin: 4,
        objectives: [
          'Master key terms: Harakah, Sakin, Mutaharrik, Mushaddad, Makhraj, Sifah, Wasl, Waqf.',
        ],
        objectivesUr: [
          'حرکت، ساکن، متحرک، مشدد، مخرج، صفت، وصل اور وقف کی بنیادی اصطلاحات سمجھنا۔',
        ],
        explanation:
          'Every Tajweed module relies on eight foundational terms:\n• Harakah (حَرَكَة): Unit of timing equal to unfolding/folding one finger naturally at a steady pace (used for 1-count vowels, 2-count Ghunnah, 2–6 count Madd).\n• Mutaharrik (مُتَحَرِّك): A letter carrying Fathah, Kasrah, or Dammah.\n• Sakin (سَاكِن): A vowelless letter carrying Sukoon.\n• Mushaddad (مُشَدَّد): A doubled letter bearing Shaddah (ـّ).\n• Makhraj (مَخْرَج): Exact anatomical point where a letter\'s sound originates.\n• Sifah (صِفَة): Acoustic character distinguishing letters sharing a Makhraj.\n• Wasl (وَصْل): Continuing directly from one word/verse into the next.\n• Waqf (وَقْف): Stopping recitation cleanly to breathe, silencing the final vowel.',
        explanationUr:
          'تجوید کے ہر سبق میں یہ ۸ بنیادی اصطلاحات استعمال ہوتی ہیں:\n• حرکت: ایک انگلی کو نارمل رفتار سے کھولنے یا بند کرنے جتنا وقت (مد و غنہ کی پیمائش)۔\n• متحرک: وہ حرف جس پر زبر، زیر یا پیش ہو۔\n• ساکن: بغیر حرکت والا حرف (جزم کے ساتھ)۔\n• مشدد: تشدید (ـّ) والا دوہرا حرف۔\n• مخرج: منہ یا حلق کی وہ مخصوص جگہ جہاں سے حرف ادا ہوتا ہے۔\n• صفت: آواز کی وہ کیفیت جو ایک ہی مخرج کے حروف میں فرق کرتی ہے۔\n• وصل: ایک کلمے یا آیت کو اگلے سے ملا کر پڑھنا۔\n• وقف: سانس لینے کے لیے مقررہ اصولوں کے مطابق ٹھہرنا۔',
        mouthTongueGuidance:
          'Measure Harakah rhythm steadily using a calm mental beat ("1-2" for Tabee\'i, "1-2-3-4" for Muttasil) rather than erratic fast beats.',
        mouthTongueGuidanceUr:
          'حرکت کی پیمائش یکساں متوازن رفتار سے کریں تاکہ ہر مد اور غنہ کا تناسب برقرار رہے۔',
        examples: [
          {
            arabic: 'إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ',
            translit: 'Mushaddad (نّ) · Wasl between words · Waqf on مْ with Madd \'Arid',
            meaning: 'Demonstrates Mushaddad, Wasl, and Waqf in one short phrase.',
            meaningUr: 'اس جملے میں تشدید، وصل اور وقف تینوں کی مثال موجود ہے۔',
            ruleTag: 'Core Terminology',
            ruleTagUr: 'بنیادی اصطلاحات',
            surahRef: 'Al-Baqarah 2:181',
          },
        ],
        diagramType: 'none',
        commonMistakes: [
          'Treating 1 Harakah as 1 full second — a Harakah is roughly half a second in steady Tadweer recitation, proportional to reading pace.',
        ],
        commonMistakesUr: [
          'ایک حرکت کو پورے ایک گھڑی سیکنڈ کے برابر سمجھ لینا — حرکت کی رفتار قاری کی تلاوت کے توازن کے مطابق ہوتی ہے۔',
        ],
        exercise: {
          title: 'Term Match',
          titleUr: 'اصطلاح کی پہچان',
          instruction: 'Match each term to its meaning.',
          instructionUr: 'درست اصطلاح منتخب کریں:',
          items: [
            {
              id: 'm1l7-ex1',
              arabic: 'بِسْمِ ← مْ',
              prompt: 'What do we call the letter Meem when it carries a Sukoon and no vowel?',
              promptUr: 'جب میم پر کوئی حرکت نہ ہو بلکہ سکون ہو تو اسے کیا کہتے ہیں؟',
              options: ['Sakin (ساکن)', 'Mutaharrik (متحرک)', 'Mushaddad (مشدد)'],
              optionsUr: ['ساکن', 'متحرک', 'مشدد'],
              correctIndex: 0,
              explanation: 'A letter carrying Sukoon (no Fathah/Kasrah/Dammah) is called Sakin.',
              explanationUr: 'بغیر حرکت اور سکون والے حرف کو ساکن کہتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l7-q1',
            type: 'mcq',
            prompt: 'Which term describes continuing reading across words without stopping for breath?',
            promptUr: 'بغیر رکے الفاظ کو ملا کر آگے پڑھتے جانے کو کیا کہتے ہیں؟',
            options: ['Wasl (وصل)', 'Waqf (وقف)', 'Sifah (صفت)'],
            optionsUr: ['وصل', 'وقف', 'صفت'],
            correctIndex: 0,
            explanation: 'Wasl means joining/continuing recitation; Waqf means stopping cleanly.',
            explanationUr: 'ملا کر پڑھنے کو وصل اور ٹھہرنے کو وقف کہتے ہیں۔',
          },
        ],
      },
      {
        id: 'm1-l8',
        moduleId: 'mod-1',
        lessonNumber: 8,
        title: 'Quranic Riwayat & Focus on Hafs \'an \'Asim',
        titleUr: 'قرآنی روایات اور روایتِ حفص عن عاصم کا تعارف',
        durationMin: 5,
        objectives: [
          'Understand what Qira\'at and Riwayat are as authentic prophetic transmissions.',
          'Know why Al-Noor teaches & assesses according to Hafs \'an \'Asim (Tariq ash-Shatibiyyah).',
        ],
        objectivesUr: [
          'قراءات و روایات کی حقیقت اور ان کے متواتر ہونے کا مفہوم جاننا۔',
          'سمجھنا کہ النور کی قرآن لائبریری اور تجوید کورس روایتِ حفص عن عاصم پر مبنی ہے۔',
        ],
        explanation:
          'Allah preserved the Quran across ten authentic Qira\'at, each having two primary narrators (Riwayat), all tracing back with unbroken chains to the Prophet ﷺ. The overwhelming majority of the Muslim world—and Al-Noor\'s entire Quran library, Indo-Pak/Uthmani Mushaf text, and reference reciters (Alafasy, Husary, Sudais)—follows Riwayah Hafs \'an \'Asim via Tariq ash-Shatibiyyah. In this Riwayah: Madd Wajib Muttasil and Jaiz Munfasil are 4–5 counts, Madd Badal is 2 counts, Madd Lazim is 6 counts, and specific special spots (like Saktah in Al-Kahf/Yasin/Al-Qiyamah/Al-Mutaffifin and Imalah on مَجْر۪ىٰهَا in Hud 11:41) follow Hafs rules. We NEVER mix Warsh or Qalun rules randomly into a Hafs recitation.',
        explanationUr:
          'اللہ تعالیٰ نے قرآن کو دس متواتر قراءات میں محفوظ فرمایا جن میں سے ہر ایک کے دو مشہور راوی ہیں۔ عالمِ اسلام کی اکثریت—اور النور ایپ کا پورا قرآنی متن و قراء حضرات—روایتِ حفص عن عاصم (طریقِ شاطبیہ) کی پیروی کرتے ہیں۔ اس روایت میں مدِ متصل و منفصل ۴۔۵ حرکات، مدِ بدل ۲ حرکات، مدِ لازم ۶ حرکات اور مخصوص مقامات پر سکتہ، امالہ و تسہیل حفص کے اصولوں کے مطابق ہوتے ہیں۔ مختلف روایات کے قواعد کو آپس میں خلط ملط نہیں کرنا چاہیے۔',
        mouthTongueGuidance:
          'Stay consistent inside one Riwayah and Tariq from start to finish of your recitation session.',
        mouthTongueGuidanceUr:
          'تلاوت میں شروع سے آخر تک ایک ہی روایت اور طریق (مثلاً حفص طریقِ شاطبیہ) پر قائم رہیں۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ مَجْر۪ىٰهَا وَمُرْسَىٰهَا',
            translit: 'Majrēhā (Imalah Kubra unique to Hafs in Hud 11:41)',
            meaning: 'Notice the diamond symbol signaling Imalah on the Alif after Raa in Hafs.',
            meaningUr: 'سورہ ہود (۱۱:۴۱) میں مجر۪ىٰها پر روایتِ حفص کا منفرد امالہ۔',
            ruleTag: 'Hafs \'an \'Asim Feature',
            ruleTagUr: 'خصوصیتِ روایتِ حفص',
            surahRef: 'Hud 11:41',
            surahId: 11,
            ayahNum: 41,
          },
        ],
        qariDemo: {
          surahId: 11,
          ayahNum: 41,
          label: 'Listen: Hud 11:41 (Hear Imalah in Majreha)',
          labelUr: 'سنیں: سورہ ہود ۱۱:۴۱ (امالہ کی مثال)',
        },
        diagramType: 'none',
        commonMistakes: [
          'Mixing 2-count Munfasil from Tariq at-Tayyibah with Shatibiyyah rules without following Tayyibah\'s accompanying rules.',
        ],
        commonMistakesUr: [
          'طریقِ طیبہ اور طریقِ شاطبیہ کے قواعد کو بغیر علم کے آپس میں ملا دینا۔',
        ],
        exercise: {
          title: 'Riwayah Consistency Check',
          titleUr: 'روایت کی یکسانیت کا سوال',
          instruction: 'Verify the Riwayah rule below.',
          instructionUr: 'روایتِ حفص سے متعلق درست جواب منتخب کریں:',
          items: [
            {
              id: 'm1l8-ex1',
              arabic: 'ءَامَنُوا · مَجْر۪ىٰهَا',
              prompt: 'In Hafs \'an \'Asim (Tariq ash-Shatibiyyah), what is the duration of Madd Badal (ءَامَنُوا)?',
              promptUr: 'روایتِ حفص عن عاصم میں مدِ بدل (ءَامَنُوا) کی مقدار کتنی ہے؟',
              options: ['2 Harakat', 'Strictly 6 Harakat', '0 Harakat'],
              optionsUr: ['۲ حرکات', '۶ حرکات', 'صفر حرکات'],
              correctIndex: 0,
              explanation: 'Unlike Warsh (which allows 2/4/6 on Madd Badal), Hafs \'an \'Asim always holds Madd Badal for 2 counts.',
              explanationUr: 'روایتِ حفص میں مدِ بدل صرف ۲ حرکات ہوتا ہے (۴ یا ۶ روایتِ ورش کا خاصہ ہے)۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm1l8-q1',
            type: 'mcq',
            prompt: 'Which Riwayah does Al-Noor\'s Quran text and Tajweed Academy follow?',
            promptUr: 'النور ایپ کا قرآن اور تجوید کورس کس روایت پر مبنی ہے؟',
            options: [
              'Hafs \'an \'Asim (Tariq ash-Shatibiyyah)',
              'Warsh \'an Nafi\' exclusively',
              'Random mix of multiple Qira\'at',
            ],
            optionsUr: [
              'حفص عن عاصم (طریقِ شاطبیہ)',
              'صرف ورش عن نافع',
              'مختلف قراءات کا مجموعہ',
            ],
            correctIndex: 0,
            explanation: 'All rules, Mushaf examples, and Qari audio demonstrations follow Hafs \'an \'Asim.',
            explanationUr: 'اس پورے نظام میں روایتِ حفص عن عاصم کی پیروی کی گئی ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm1-t1',
        type: 'mcq',
        prompt: 'Giving every letter its permanent traits (Haqq) and conditional rules (Mustahaqq) defines:',
        promptUr: 'ہر حرف کو اس کے حق اور مستحق کے ساتھ ادا کرنا کس چیز کی تعریف ہے؟',
        options: ['Tajweed', 'Only Ibtida', 'Only Tafkheem'],
        optionsUr: ['تجوید', 'صرف ابتدا', 'صرف تفخیم'],
        correctIndex: 0,
        explanation: 'This is the universal classical definition of Tajweed.',
        explanationUr: 'یہ علمِ تجوید کی مستند جامع تعریف ہے۔',
      },
      {
        id: 'm1-t2',
        type: 'mcq',
        prompt: 'Swapping letters (e.g., ذ → ز) or changing final Harakat in Quran is:',
        promptUr: 'ایک حرف کو دوسرے سے بدلنا یا آخری اعراب بدلنا کیا کہلاتا ہے؟',
        options: ['Lahn Jali (Major Error)', 'Lahn Khafi (Minor Error)', 'Madd Tabee\'i'],
        optionsUr: ['لحنِ جلی', 'لحنِ خفی', 'مدِ طبیعی'],
        correctIndex: 0,
        explanation: 'Letter swaps and vowel-ending distortions break words/grammar and constitute Lahn Jali.',
        explanationUr: 'حروف یا حرکات کی تبدیلی لحنِ جلی ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 2: ARABIC LETTERS AND THEIR PRONUNCIATION (4 Structured Lessons + 28-Letter Trainer)
  // =========================================================================
  {
    id: 'mod-2',
    moduleNumber: 2,
    levelId: 'beginner',
    title: 'Arabic Letters & Their Pronunciation',
    titleUr: 'ماڈیول ۲: عربی حروفِ تہجی، حرکات اور تلفظ',
    summary: 'All 28 Arabic letters with large displays, audio demos, mouth/tongue guidance, Harakat, Tanween, Sukoon, Shaddah & connected forms.',
    summaryUr: 'تمام ۲۸ عربی حروف، مخارج کی رہنمائی، آڈیو مشق، حرکات، تنوین، سکون، تشدید اور جڑے ہوئے حروف۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm2-l1',
        moduleId: 'mod-2',
        lessonNumber: 1,
        title: 'All 28 Arabic Letters — Interactive Sound & Mouth Guide',
        titleUr: 'تمام ۲۸ عربی حروفِ تہجی: آڈیو اور تلفظ گائیڈ',
        durationMin: 10,
        objectives: [
          'Explore every one of the 28 Arabic letters with large script display and genuine Arabic audio.',
          'Learn exact tongue, lip, and throat posture plus connected forms (isolated, initial, medial, final).',
        ],
        objectivesUr: [
          'تمام ۲۸ حروف کو بڑے خط اور اصل عربی آواز کے ساتھ سیکھنا۔',
          'ہر حرف کے لیے زبان، ہونٹ اور حلق کی صحیح کیفیت اور متصل شکلیں سمجھنا۔',
        ],
        explanation:
          'Unlike English or Urdu transliterations, classical Quranic Arabic consists of 28 consonantal letters (plus Alif Maddiyah / Hamza = 29 in classical counting). Seven letters (خ ص ض غ ط ظ ق) are permanently heavy (Tafkheem); the rest are naturally light (Tarqeeq). Use the interactive 28-Letter Trainer below to inspect every single letter, hear its sound, study its mouth/tongue placement, and avoid common non-Arabic habits.',
        explanationUr:
          'قرآنی عربی کے ۲۸ بنیادی حروفِ تہجی ہیں (ہمزہ اور الفِ مدہ کو الگ شمار کرنے پر ۲۹)۔ ان میں سے ۷ حروف (خ ص ض غ ط ظ ق) ہمیشہ موٹے/پُر پڑھے جاتے ہیں اور باقی حروف فطری طور پر باریک ہیں۔ نیچے دیے گئے انٹرایکٹو بورڈ میں ہر حرف پر کلک کر کے اس کا تلفظ سنیں اور زبان و ہونٹ کی صحیح پوزیشن دیکھیں۔',
        mouthTongueGuidance:
          'Select any letter card in the interactive grid below to view its isolated/initial/medial/final shapes, mouth & tongue placement, Quranic word example, and audio demonstration.',
        mouthTongueGuidanceUr:
          'نیچے کسی بھی حرف پر ٹیپ کریں تاکہ اس کی جڑی ہوئی شکلیں، منہ/زبان کی رہنمائی، قرآنی مثال اور آواز سامنے آ جائے۔',
        examples: [
          {
            arabic: 'أَبَجَدْ هَوَّزْ حُطِّي كَلَمُنْ',
            translit: 'Classic letter mastery across Al-Halq, Al-Lisan & Ash-Shafatan',
            meaning: 'Tap each letter in the interactive 28-letter studio below to hear and practise.',
            meaningUr: 'نیچے دیے گئے حروف بورڈ سے ہر حرف کا تلفظ سن کر دہرائیں۔',
            ruleTag: '28 Letters',
            ruleTagUr: '۲۸ حروف',
            surahRef: 'Full Alphabet Studio',
          },
        ],
        diagramType: 'alphabet',
        commonMistakes: [
          'Reading Arabic letters through English/Urdu accents (turning ت into ٹ, د into ڈ, ذ into ز, or و into "v").',
        ],
        commonMistakesUr: [
          'عربی حروف کو اردو یا انگریزی لہجے میں پڑھنا (ت کو ٹ، د کو ڈ، ذ کو ز یا و کو V بنانا)۔',
        ],
        exercise: {
          title: 'Heavy vs. Light Alphabet Check',
          titleUr: 'پُر اور باریک حروف کی مشق',
          instruction: 'Identify the heavy (Isti\'la) letter from the choices.',
          instructionUr: 'درج ذیل میں سے پُر (موٹا) حرف منتخب کریں:',
          items: [
            {
              id: 'm2l1-ex1',
              arabic: 'ط / ت / س / ذ',
              prompt: 'Which of these four letters is permanently heavy (Tafkheem)?',
              promptUr: 'ان چار میں سے کون سا حرف ہمیشہ پُر (موٹا) پڑھا جاتا ہے؟',
              options: ['ط', 'ت', 'س', 'ذ'],
              correctIndex: 0,
              explanation: 'ط belongs to the 7 permanently heavy letters (خص ضغط قظ), whereas ت, س, and ذ are light.',
              explanationUr: 'ط حروفِ مستعلیہ (خص ضغط قظ) میں سے ہے جو ہمیشہ موٹا ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm2l1-q1',
            type: 'letter_select',
            prompt: 'Which group lists ONLY permanently heavy letters (Isti\'la)?',
            promptUr: 'کون سا مجموعہ صرف پُر حروف (مستعلیہ) پر مشتمل ہے؟',
            options: ['خ ص ض غ ط ظ ق', 'ت ث س ش ز', 'ب م و ف ن'],
            correctIndex: 0,
            explanation: 'خ ص ض غ ط ظ ق (memorized as خُصَّ ضَغْطٍ قِظْ) are always heavy.',
            explanationUr: 'خ ص ض غ ط ظ ق کا مجموعہ (خص ضغط قظ) ہمیشہ تفخیم کے ساتھ ادا ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm2-l2',
        moduleId: 'mod-2',
        lessonNumber: 2,
        title: 'Short Vowels (Harakat: Fathah, Kasrah, Dammah) & Tanween',
        titleUr: 'حرکات (زبر، زیر، پیش) اور تنوین کا درست تلفظ',
        durationMin: 6,
        objectives: [
          'Articulate Fathah (ـَ), Kasrah (ـِ), and Dammah (ـُ) for exactly 1 Harakah without vowel slurring.',
          'Understand Tanween (ـً ـٍ ـٌ) as a short vowel followed by a spoken Noon Sakinah.',
        ],
        objectivesUr: [
          'زبر، زیر اور پیش کو بغیر کھینچے اور بغیر مجہول آواز کے ٹھیک ۱ حرکت ادا کرنا۔',
          'تنوین (دو زبر، دو زیر، دو پیش) کی اصل آواز (حرکت + نون ساکن) سمجھنا۔',
        ],
        explanation:
          'Every short vowel equals 1 Harakah:\n• Fathah (ـَ): Open the mouth vertically cleanly ("a", not muffled "uh" or stretched "aa").\n• Kasrah (ـِ): Drop the lower jaw cleanly ("i", never English "e" / Urdu "ے").\n• Dammah (ـُ): Round BOTH lips forward cleanly ("u", never slack "o").\n• Tanween (ـً ـٍ ـٌ): Spoken at the end of nouns as Fathah/Kasrah/Dammah + an audible Noon Sakinah when continuing (e.g., كُفُوًا أَحَدٌ = kufuwan ahad). Notice: Fathatayn at Waqf drops the Noon and becomes a 2-count Alif (Madd \'Iwad).',
        explanationUr:
          'تینوں حرکات کی مقدار ٹھیک ایک حرکت ہوتی ہے:\n• فتحہ (زبر ـَ): منہ سیدھا کھول کر صاف ادا کریں۔\n• کسرہ (زیر ـِ): نچلا جبڑا گرا کر خالص "اِ" پڑھیں، مجہول ("اے") نہ بنے۔\n• ضمہ (پیش ـُ): دونوں ہونٹ مکمل گول کر کے "اُ" پڑھیں، مجہول ("او") نہ ہو۔\n• تنوین (ـً ـٍ ـٌ): وصل میں ان کے آخر میں نون ساکن کی آواز شامل ہوتی ہے اور نون ساکن کے قواعد لگتے ہیں۔ دو زبر پر وقف کی صورت میں نون ختم ہو کر ۲ حرکات الف (مدِ عوض) پڑھا جاتا ہے۔',
        mouthTongueGuidance:
          'Practise alternating بَ بِ بُ (ba - bi - bu) in front of a mirror: open jaw for ba, lower jaw for bi, full lip circle for bu, then relax.',
        mouthTongueGuidanceUr:
          'آئینے کے سامنے بَ بِ بُ کی مشق کریں: بَ میں منہ کھلا، بِ میں نچلا جبڑا نیچے، بُ میں ہونٹ مکمل گول۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ',
            translit: 'Bismi llāhi — crisp Kasrah on Baa and Meem',
            meaning: 'Do not turn "bi" into "be" or stretch "mi" into "mee".',
            meaningUr: 'بِ اور مِ کا زیر صاف اور مختصر رکھیں، اسے "بے" یا کھینچ کر "می" نہ بنائیں۔',
            ruleTag: 'Clean Kasrah',
            ruleTagUr: 'خالص کسرہ',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
          },
          {
            arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ',
            translit: 'Kufuwan aḥad — Tanween with Izhar before Hamza',
            meaning: 'Notice Tanween ending clearly before أَحَدٌ.',
            meaningUr: 'كُفُوًا پر تنوین کا اظہار اور پھر حروفِ مدہ سے بچتے ہوئے د پر قلقلہ۔',
            ruleTag: 'Tanween',
            ruleTagUr: 'تنوین',
            surahRef: 'Al-Ikhlas 112:4',
            surahId: 112,
            ayahNum: 4,
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 4,
          label: 'Listen: Al-Ikhlas 112:4 (Clean Dammah & Tanween)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۴',
        },
        diagramType: 'harakat',
        commonMistakes: [
          'Reading Kasrah like "eh" (e.g., "besm-el-lah") or Dammah like "oh" ("qol" instead of "qul").',
          'Forgetting to return lips to neutral after a Dammah when the next letter has Fathah/Kasrah.',
        ],
        commonMistakesUr: [
          'زیر کو "اے" (بسمے للہ) یا پیش کو "او" (قول) پڑھنا۔',
          'پیش کے بعد اگلے زبر والے حرف پر ہونٹ واپس سیدھے نہ کرنا۔',
        ],
        exercise: {
          title: 'Harakat Precision Drill',
          titleUr: 'حرکات کی درستی کی مشق',
          instruction: 'Choose the correct articulation guidance.',
          instructionUr: 'درست ادائیگی منتخب کریں:',
          items: [
            {
              id: 'm2l2-ex1',
              arabic: 'قُلْ',
              prompt: 'How must the lips be shaped when starting قُلْ (Dammah)?',
              promptUr: 'قُلْ پڑھتے وقت پیش کی وجہ سے ہونٹوں کی حالت کیسی ہونی چاہیے؟',
              options: ['Fully rounded forward for Dammah, then relaxed on Laam', 'Flat unrounded smile', 'Biting lower lip'],
              optionsUr: ['پیش پر دونوں ہونٹ مکمل گول، پھر لام پر نارمل', 'ہونٹ بالکل چپٹے رہیں', 'نچلا ہونٹ دبا ہوا'],
              correctIndex: 0,
              explanation: 'Dammah requires complete lip rounding so the "u" sound is pure, then immediately relax for Laam Sakinah.',
              explanationUr: 'پیش کی خالص آواز کے لیے ہونٹ مکمل گول کرنا ضروری ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm2l2-q1',
            type: 'mcq',
            prompt: 'What hidden consonant sound is pronounced at the end of Tanween (ـً ـٍ ـٌ) in continuous reading?',
            promptUr: 'وصل (ملا کر پڑھنے) میں تنوین کے آخر میں کس حرف کی آواز آتی ہے؟',
            options: ['Noon Sakinah (نْ)', 'Meem Sakinah (مْ)', 'Hamza (ء)'],
            optionsUr: ['نون ساکن (نْ)', 'میم ساکن (مْ)', 'ہمزہ (ء)'],
            correctIndex: 0,
            explanation: 'Tanween behaves phonetically like a short vowel followed by a spoken Noon Sakinah.',
            explanationUr: 'تنوین دراصل حرکت کے ساتھ نون ساکن کی آواز ہے۔',
          },
        ],
      },
      {
        id: 'm2-l3',
        moduleId: 'mod-2',
        lessonNumber: 3,
        title: 'Sukoon, Shaddah & Pronunciation of Connected Letters',
        titleUr: 'سکون، تشدید اور متصل حروف کی درست ادائیگی',
        durationMin: 6,
        objectives: [
          'Hold Sukoon cleanly without adding phantom vowels or accidental Qalqalah.',
          'Articulate Shaddah as a firm two-part gemination (first Sakin + second Mutaharrik).',
          'Read connected letter combinations cleanly without dropping middle letters.',
        ],
        objectivesUr: [
          'حرفِ ساکن کو بغیر کسی زائد حرکت کے ٹھہراؤ سے ادا کرنا۔',
          'تشدید کو دو حروف کے مجموعے (پہلا ساکن + دوسرا متحرک) کی طرح مضبوطی سے پڑھنا۔',
          'جڑے ہوئے حروف میں کسی درمیانی حرف کو غائب کیے بغیر صاف پڑھنا۔',
        ],
        explanation:
          'When Arabic letters join in Quranic words, two marks govern contact:\n1. Sukoon (ـْ or ◌ۡ in Uthmani Mushafs): Signals zero vowel. Let the letter stay at its Makhraj according to its Sifah (duration of Shiddah/Tawassut/Rikhwah) — never insert an extra vowel.\n2. Shaddah (ـّ): Equals TWO identical letters fused together — first Sakin, second Mutaharrik. Hold the contact firmly for the first half before releasing the second vowel (e.g. إِيَّاكَ = إِيْ + يَاكَ). If Shaddah sits on نّ or مّ, add 2 counts of Ghunnah.\n3. Connected letters: In stacked/joined calligraphy (such as نَسْتَعِينُ or يَسْتَخْلِفَنَّهُمْ), keep each tooth/dot distinct with its own clean Makhraj.',
        explanationUr:
          'عربی کے متصل الفاظ میں دو اہم علامتیں آتی ہیں:\n۱۔ سکون (ـْ): بغیر حرکت کے حرف پر اس کی صفت کے مطابق ٹھہرنا — نہ زائد زبر لگائیں نہ غیر قلقلہ حرف اچھالیں۔\n۲۔ تشدید (ـّ): درحقیقت دو ہم جنس حروف کا مجموعہ ہے (پہلا ساکن، دوسرا متحرک)، مثلاً إِيَّاكَ دراصل إِيْ + يَاكَ ہے۔ پہلے حصے پر دباؤ دے کر پھر حرکت نکالیں۔ نّ اور مّ پر ۲ حرکات غنہ ہو گا۔\n۳۔ متصل حروف: ایک کلمے میں جڑے ہوئے حروف مثلاً نَسْتَعِينُ میں ہر حرف کا اپنا مخرج اور حرکت برقرار رکھیں۔',
        mouthTongueGuidance:
          'For إِيَّاكَ, touch middle tongue firmly to palate for يْ then launch cleanly into يَا — skipping Shaddah changes the meaning!',
        mouthTongueGuidanceUr:
          'إِيَّاكَ میں تشدید پر ہلکا دباؤ اور ٹھہراؤ لازمی ہے؛ شد چھوڑ دینے سے معنی بدل جاتا ہے۔',
        examples: [
          {
            arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
            translit: 'Iyyāka naʿbudu wa iyyāka nastaʿīn',
            meaning: 'You alone we worship, and You alone we ask for help.',
            meaningUr: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔',
            ruleTag: 'Shaddah & Connected Letters',
            ruleTagUr: 'تشدید اور متصل حروف',
            surahRef: 'Al-Fatihah 1:5',
            surahId: 1,
            ayahNum: 5,
          },
          {
            arabic: 'تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ',
            translit: 'Tabbat yadā Abī Lahabin wa tabb',
            meaning: 'Firm Shaddah on بّ plus final pause bounce.',
            meaningUr: 'تَبَّتْ اور وَتَبَّ میں باء مشدد پر مکمل دباؤ۔',
            ruleTag: 'Shaddah on Baa',
            ruleTagUr: 'تشدید کی مشق',
            surahRef: 'Al-Masad 111:1',
            surahId: 111,
            ayahNum: 1,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 5,
          label: 'Listen: Al-Fatihah 1:5 (Notice Shaddah on إِيَّاكَ)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۵',
        },
        diagramType: 'harakat',
        commonMistakes: [
          'Dropping Shaddah in إِيَّاكَ (reading "Iyāka", which violates the meaning completely!).',
          'Adding a pause gap between the two halves of Shaddah.',
        ],
        commonMistakesUr: [
          'إِيَّاكَ میں تشدید چھوڑ دینا (جو کہ بڑی غلطی ہے اور معنی بدل دیتی ہے)۔',
          'تشدید والے دو حروف کے درمیان وقفہ کر دینا۔',
        ],
        exercise: {
          title: 'Break Down Shaddah',
          titleUr: 'تشدید کا تجزیہ',
          instruction: 'Analyze how a Mushaddad letter is composed.',
          instructionUr: 'مشدد حرف کی ساخت پہچانیں:',
          items: [
            {
              id: 'm2l3-ex1',
              arabic: 'رَبِّ',
              prompt: 'The doubled letter بّ in رَبِّ consists of:',
              promptUr: 'رَبِّ میں بّ کن دو حروف کا مجموعہ ہے؟',
              options: ['بْ (Sakin) + بِ (Kasrah)', 'بِ + بِ (two Kasrahs)', 'بْ + بْ (two Sukoons)'],
              optionsUr: ['بْ (ساکن) + بِ (زیر)', 'بِ + بِ (دو زیر)', 'بْ + بْ (دو ساکن)'],
              correctIndex: 0,
              explanation: 'Every Mushaddad letter is a Sakin letter followed immediately by a Mutaharrik identical letter.',
              explanationUr: 'ہر مشدد حرف میں پہلا حرف ساکن اور دوسرا متحرک ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm2l3-q1',
            type: 'mcq',
            prompt: 'What happens if someone omits the Shaddah on إِيَّاكَ?',
            promptUr: 'اگر کوئی إِيَّاكَ میں تشدید چھوڑ دے تو کیا ہوتا ہے؟',
            options: [
              'It drops a whole letter (Lahn Jali) and distorts the verse',
              'It makes no difference in Arabic',
              'It is recommended in Hadr pace',
            ],
            optionsUr: [
              'ایک حرف کم ہو جاتا ہے اور لحنِ جلی واقع ہوتا ہے',
              'عربی میں کوئی فرق نہیں پڑتا',
              'حدر میں جائز ہے',
            ],
            correctIndex: 0,
            explanation: 'Omitting a Shaddah removes a full consonantal letter from the Quranic word (Lahn Jali).',
            explanationUr: 'تشدید چھوڑنے سے ایک حرف حذف ہو جاتا ہے جو لحنِ جلی ہے۔',
          },
        ],
      },
      {
        id: 'm2-l4',
        moduleId: 'mod-2',
        lessonNumber: 4,
        title: 'Madd Letters (ا و ي) & Distinguishing Similar-Sounding Letters',
        titleUr: 'حروفِ مدہ (ا، و، ی) اور ملتے جلتے حروف کا فرق',
        durationMin: 6,
        objectives: [
          'Distinguish 1-count short vowels (بَ بِ بُ) from 2-count Madd vowels (بَا بِي بُو).',
          'Recognize Leen letters vs Madd letters and contrast similar letter groups.',
        ],
        objectivesUr: [
          'مختصر حرکات (۱ حرکت) اور حروفِ مدہ (۲ حرکات) کے دورانیے میں واضح فرق کرنا۔',
          'حروفِ مدہ اور حروفِ لین کا فرق اور ملتے جلتے حروف کی پہچان۔',
        ],
        explanation:
          'Long vowels (Madd letters) double the duration of short vowels (1 → 2 Harakat):\n• Alif after Fathah (قَالَ)\n• Yaa Sakinah after Kasrah (قِيلَ)\n• Waaw Sakinah after Dammah (يَقُولُ)\nCompare these carefully with Leen letters (Waaw/Yaa Sakinah after Fathah: خَوْف / بَيْت), which glide softly without pure Al-Jawf stretch during connected reading.\nMeanwhile, avoid merging similar-sounding Arabic letters: ق vs ك, س vs ص vs ث, ذ vs ز vs ظ, ح vs ه, ع vs ء.',
        explanationUr:
          'حروفِ مدہ تین ہیں جو مختصر حرکت کے دگنے (۲ حرکات) ہوتے ہیں:\n• زبر کے بعد الف (قَالَ)\n• زیر کے بعد یاء ساکن (قِيلَ)\n• پیش کے بعد واؤ ساکن (يَقُولُ)\nان کے برعکس زبر کے بعد واؤ/یاء ساکن کو حروفِ لین کہتے ہیں (جیسے خَوْف، بَيْت) جو نرمی سے ادا ہوتے ہیں۔ ساتھ ہی ہم آواز حروف (ق/ک، س/ص/ث، ذ/ز/ظ، ح/ہ، ع/ء) کو الگ مخرج سے ادا کرنا لازمی ہے۔',
        mouthTongueGuidance:
          'Listen closely in نُوحِيهَا (Hud 11:49): this single word contains all three Madd letters (ـُو، ـِي، ـَا) in clean 2-2-2 balance.',
        mouthTongueGuidanceUr:
          'نُوحِيهَا (ہود: ۴۹) میں تینوں حروفِ مدہ (وُ، حِی، ہَا) یکساں ۲۔۲۔۲ حرکات کے ساتھ جمع ہیں۔',
        examples: [
          {
            arabic: 'نُوحِيهَآ إِلَيْكَ',
            translit: 'Nū-ḥī-hā (2 + 2 + 4–5 counts into ilayk)',
            meaning: 'Contains all three Madd vowels: Waaw (ū), Yaa (ī), and Alif (ā).',
            meaningUr: 'اس ایک کلمے میں تینوں حروفِ مدہ موجود ہیں۔',
            ruleTag: 'All 3 Madd Letters',
            ruleTagUr: 'تینوں حروفِ مدہ',
            surahRef: 'Hud 11:49',
            surahId: 11,
            ayahNum: 49,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 11,
          ayahNum: 49,
          label: 'Listen: Hud 11:49 (All 3 Madd Letters)',
          labelUr: 'سنیں: سورہ ہود ۱۱:۴۹',
        },
        diagramType: 'pairs',
        commonMistakes: [
          'Cutting a 2-count Madd down to 1 count, or stretching a 1-count short vowel into a Madd (creating a new word!).',
        ],
        commonMistakesUr: [
          '۲ حرکات مد کو ۱ حرکت جتنا چھوٹا کر دینا یا ۱ حرکت زبر کو کھینچ کر الف بنا دینا۔',
        ],
        exercise: {
          title: 'Madd vs. Short Vowel Check',
          titleUr: 'مد اور مختصر حرکت کی پہچان',
          instruction: 'Identify which word contains a 2-count Madd letter.',
          instructionUr: 'کس لفظ میں مدِ طبیعی (۲ حرکات) ہے؟',
          items: [
            {
              id: 'm2l4-ex1',
              arabic: 'قَالَ  vs  قَلَ',
              prompt: 'Which syllable stretches cleanly for 2 counts from Al-Jawf?',
              promptUr: 'کس میں جوفِ دہن سے ۲ حرکات کھینچا جائے گا؟',
              options: ['قَا in قَالَ (Fathah + Alif)', 'قَ alone (short Fathah)', 'قْ (Sukoon)'],
              optionsUr: ['قَالَ میں قَا (زبر + الف)', 'صرف قَ (مختصر زبر)', 'قْ (سکون)'],
              correctIndex: 0,
              explanation: 'Alif preceded by Fathah forms Madd Tabee\'i (2 counts).',
              explanationUr: 'زبر کے بعد الف ہونے کی وجہ سے قَا میں مدِ طبیعی (۲ حرکات) ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm2l4-q1',
            type: 'mcq',
            prompt: 'Which combination is a Madd letter (not a Leen letter)?',
            promptUr: 'ان میں سے کون سی صورت حرفِ مدہ کی ہے (لین کی نہیں)؟',
            options: ['Yaa Sakinah preceded by Kasrah (ـِي)', 'Yaa Sakinah preceded by Fathah (ـَيْ)', 'Waaw Sakinah preceded by Fathah (ـَوْ)'],
            optionsUr: ['زیر کے بعد یاء ساکن (ـِي)', 'زبر کے بعد یاء ساکن (ـَيْ)', 'زبر کے بعد واؤ ساکن (ـَوْ)'],
            correctIndex: 0,
            explanation: 'Madd letters always match their preceding vowel (Fathah+Alif, Kasrah+Yaa, Dammah+Waaw); Yaa/Waaw after Fathah are Leen.',
            explanationUr: 'حرفِ مدہ ہمیشہ ہم جنس حرکت کے بعد آتا ہے، جبکہ زبر کے بعد واؤ یا یاء ساکن حرفِ لین ہوتے ہیں۔',
          },
        ],
      },
      {
        id: 'm2-l5',
        moduleId: 'mod-2',
        lessonNumber: 5,
        stageId: 'stage-b',
        title: 'Standing Vowels, Leen Letters, Joined Words & Huruf Muqatta’at',
        titleUr: 'کھڑی حرکات، حروفِ لین، مرکب الفاظ اور حروفِ مقطعات',
        titleAr: 'الحركات القائمة وحروف اللين والكلمات المركبة والحروف المقطعة',
        durationMin: 7,
        objectives: [
          'Read Standing Fathah (Khada Zabar ـٰ), Standing Kasrah (Khada Zer), and Inverted Dammah (Ulta Pesh) smoothly as 2 counts.',
          'Blend 2-letter and 3-letter joined Quranic words fluently and recognize Surah opening letters (Huruf Muqatta’at).',
        ],
        objectivesUr: [
          'کھڑا زبر، کھڑی زیر اور الٹا پیش کو ۲ حرکات کے برابر درست ادا کرنا۔',
          'دو اور تین حروف کے جڑے ہوئے قرآنی الفاظ اور حروفِ مقطعات کو روانی سے پڑھنا۔',
        ],
        objectivesAr: [
          'نطق الألف والياء والواو الصغيرة (الحركات القائمة) بمقدار حركتين.',
          'قراءة الكلمات الثنائية والثلاثية المتصلة بوضوح والتعرف على الحروف المقطعة في أوائل السور.',
        ],
        explanation:
          'In Noorani Qaida and Indo-Pak / Uthmani Mushafs, three small standing vowel marks carry the exact 2-Harakat weight of Madd Tabee’i:\n1. Standing Fathah (Khada Zabar ـٰ, e.g. مَٰلِكِ, هَٰذَا) = 2 counts like Fathah + Alif.\n2. Standing Kasrah (Khada Zer, e.g. بِهِۦ) = 2 counts like Kasrah + Yaa.\n3. Inverted Dammah (Ulta Pesh, e.g. لَهُۥ) = 2 counts like Dammah + Waaw.\nMeanwhile, Leen letters (Waaw Sakinah or Yaa Sakinah preceded by Fathah, e.g. خَوْفٍ, بَيْتِ) glide smoothly in 1 soft flow when continuing, or stretch 2/4/6 counts when stopping.\nWhen combining 2–3 letters into words (قَلَمَ، كَتَبَ، خَلَقَ), keep each letter’s Makhraj distinct without clipping short vowels. At Surah openings (الم، حم، يس، طه), pronounce each letter by its full classical letter name (e.g. صٓ = Ṣāād, 6 counts).',
        explanationUr:
          'نورانی قاعدہ اور مصحف میں تین کھڑی حرکات حروفِ مدّہ کے قائم مقام (۲ حرکات) ہوتی ہیں:\n۱۔ کھڑا زبر (ـٰ جیسے مَٰلِكِ) = ۲ حرکات الفِ مدّہ کی طرح۔\n۲۔ کھڑی زیر (جیسے بِهِۦ) = ۲ حرکات یائے مدّہ کی طرح۔\n۳۔ الٹا پیش (جیسے لَهُۥ) = ۲ حرکات واؤ مدّہ کی طرح۔\nحروفِ لین (زبر کے بعد واؤ ساکن یا یاء ساکن جیسے خَوْف، بَيْت) وصل میں نرمی سے بغیر کھینچے اور وقف میں ۲، ۴ یا ۶ حرکات کے ساتھ ادا ہوتے ہیں۔ دو اور تین حرفی جڑے ہوئے کلمات (کَتَبَ، خَلَقَ) میں ہر حرف کو الگ مخرج سے ادا کریں اور حروفِ مقطعات (الم، يس، حم) کو ان کے پورا نام لے کر پڑھیں۔',
        explanationAr:
          'في المصحف الشريف تعامل الحركات القائمة الثلاث معاملة المد الطبيعي بمقدار حركتين: الألف الخنجرية (مَٰلِكِ)، والياء المعقوفة الصغرى (بِهِۦ)، والواو الصغرى (لَهُۥ). أما حرفا اللين (الواو والياء الساكنتان المفتوح ما قبلهما مثل خَوْف وبَيْت) فيخرجان بلينٍ وسهولة دون مدٍّ زائد حال الوصل، ويمدان عند الوقف. وعند تهجّي الكلمات المركبة نحافظ على مخرج كل حرف دون تداخل، وننطق الحروف المقطعة بأسمائها الكاملة لا بأصوات حركاتها.',
        mouthTongueGuidance:
          'Hold standing vowels steadily for 2 finger-beats without nasal sound; keep Leen vowels smooth and relaxed without stiffening the lips on وْ or tongue on يْ.',
        mouthTongueGuidanceUr:
          'کھڑی حرکات کو ۲ حرکات تک بغیر غنہ کے صاف کھینچیں، اور حروفِ لین کو نرمی سے بغیر جھٹکے کے ادا کریں۔',
        mouthTongueGuidanceAr:
          'مدَّ الحركات القائمة حركتين باستقرار من الجوف دون غنة، وانطق حرفي اللين بمرونة ولطف دون تكلف.',
        comparison: {
          arabicExample: 'مَٰلِكِ · لَهُۥ · خَوْفٍ · الٓمٓ',
          correctEn: 'Hold مَٰلِكِ (2 beats) cleanly; glide خَوْف softly; read الٓمٓ by full letter names (Alif · Lāām · Mīīm).',
          correctUr: 'مَٰلِكِ میں کھڑا زبر ۲ حرکات کھینچیں؛ خَوْف کو نرمی سے پڑھیں؛ الٓمٓ کو الف۔لام۔میم پورا پڑھیں۔',
          correctAr: 'نمد (مَٰلِكِ) حركتين بصفاء، وننطق (خَوْف) بلين، ونقرأ (الٓمٓ) بأسماء الحروف: ألف لام ميم.',
          incorrectEn: 'Reading مَٰلِكِ as short 1-count مَلِكِ, jerking خَوْف as kha-wuf, or reading الٓمٓ as the word "Alam".',
          incorrectUr: 'مَٰلِكِ کو مختصر مَلِكِ پڑھ دینا، خَوْف پر جھٹکا دینا، یا الٓمٓ کو لفظ "اَلَم" پڑھ دینا۔',
          incorrectAr: 'اختصار (مَٰلِكِ) إلى حركة واحدة كـ(مَلِكِ)، أو قلقلة الواو في (خَوْف)، أو قراءة (الٓمٓ) ككلمة (أَلَم).',
        },
        examples: [
          {
            arabic: 'مَٰلِكِ يَوْمِ ٱلدِّينِ',
            translit: 'Mā-li-ki yawmi d-dīn (Standing Fathah 2 beats + Yaa Leen)',
            meaning: 'Master of the Day of Recompense.',
            meaningUr: 'بدلے کے دن کا مالک — کھڑا زبر اور یائے لین دونوں کی مشق۔',
            ruleTag: 'Standing Fathah + Leen',
            ruleTagUr: 'کھڑا زبر و حرفِ لین',
            surahRef: 'Al-Fatihah 1:4',
            surahId: 1,
            ayahNum: 4,
            highlightColor: 'madd',
          },
          {
            arabic: 'وَءَامَنَهُم مِّنْ خَوْفٍۭ',
            translit: 'Wa āmanahum min khawf (Leen Waaw at stop)',
            meaning: 'And made them safe from fear.',
            meaningUr: 'اور انہیں خوف سے امن بخشا — واؤ لین کی عمدہ مثال۔',
            ruleTag: 'Waaw Leen',
            ruleTagUr: 'واؤ لین',
            surahRef: 'Quraysh 106:4',
            surahId: 106,
            ayahNum: 4,
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 4,
          label: 'Listen: Al-Fatihah 1:4 (Standing Fathah مَٰلِكِ + Leen يَوْمِ)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۴ (مَٰلِكِ اور يَوْمِ)',
          labelAr: 'استمع: الفاتحة ١:٤ (مَٰلِكِ ويَوْمِ)',
        },
        diagramType: 'harakat',
        commonMistakes: [
          'Skipping Standing Fathah and reading it as a 1-count regular Fathah.',
          'Reading Huruf Muqatta’at (like الٓمٓ or طه) as ordinary vowelized words instead of letter names.',
        ],
        commonMistakesUr: [
          'کھڑا زبر/کھڑی زیر/الٹا پیش کو صرف ۱ حرکت پڑھ کر ۲ حرکات چھوڑ دینا۔',
          'حروفِ مقطعات کو ان کے ناموں (الف، لام، میم) کے بجائے عام لفظ کی طرح پڑھنا۔',
        ],
        commonMistakesAr: [
          'تقصير الحركات القائمة عن مقدار حركتين.',
          'نطق الحروف المقطعة ككلمات محركة بدل أسماء الحروف الهجائية.',
        ],
        exercise: {
          title: 'Standing Vowels & Muqatta’at Check',
          titleUr: 'کھڑی حرکات اور حروفِ مقطعات کی مشق',
          instruction: 'Choose the correct Noorani Qaida pronunciation rule.',
          instructionUr: 'درست قاعدہ منتخب کریں:',
          items: [
            {
              id: 'm2l5-ex1',
              arabic: 'مَٰلِكِ',
              prompt: 'How long is the Standing Fathah (ـٰ) on Meem in مَٰلِكِ held?',
              promptUr: 'مَٰلِكِ میں میم کے اوپر کھڑا زبر کتنی حرکات کھینچا جاتا ہے؟',
              options: ['2 Harakat (same as Alif Madd)', '1 Harakah only', '6 Harakat mandatory'],
              optionsUr: ['۲ حرکات (الفِ مدّہ کے برابر)', 'صرف ۱ حرکت', '۶ حرکات لازم'],
              optionsAr: ['حركتان (مثل الألف المدية)', 'حركة واحدة فقط', 'ست حركات وجوباً'],
              correctIndex: 0,
              explanation: 'Standing Fathah represents a natural 2-Harakat Alif prolongation.',
              explanationUr: 'کھڑا زبر ۲ حرکات مدِ طبیعی کی نمائندگی کرتا ہے۔',
              explanationAr: 'الألف الخنجرية القائمة تعادل مدّاً طبيعياً بمقدار حركتين.',
            },
          ],
        },
        quiz: [
          {
            id: 'm2l5-q1',
            type: 'mcq',
            prompt: 'How are the opening letters الٓمٓ at the start of Surah Al-Baqarah pronounced?',
            promptUr: 'سورۃ البقرہ کے شروع میں الٓمٓ کیسے پڑھا جاتا ہے؟',
            arabicSnippet: 'الٓمٓ',
            options: [
              'By letter names: Alif · Lāāāāāāmmmīīīīīīm',
              'As a single short word "Alam"',
              'Skipping the Meem silently',
            ],
            optionsUr: [
              'حروف کے ناموں سے: الف۔لام۔میم (۶ حرکات مد و غنہ کے ساتھ)',
              'عام لفظ "اَلَم" کی طرح',
              'میم کو چھوڑ کر',
            ],
            optionsAr: [
              'بأسماء الحروف: ألف لام ميم مع المد والإدغام',
              'ككلمة واحدة "أَلَم"',
              'بإسقاط حرف الميم',
            ],
            correctIndex: 0,
            explanation: 'All Huruf Muqatta’at are recited by their full classical Arabic letter names with required Madd and Idgham.',
            explanationUr: 'حروفِ مقطعات اپنے مکمل ناموں اور لازمی مد و ادغام کے ساتھ پڑھے جاتے ہیں۔',
            explanationAr: 'تُقرأ الحروف المقطعة بأسمائها الهجائية مع مراعاة المد اللازم والغنة.',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm2-t1',
        type: 'letter_select',
        prompt: 'Which Arabic letter originates from the upper teeth edges touching the inner lower lip?',
        promptUr: 'کون سا عربی حرف اوپر کے دانتوں کے سرے اور نچلے ہونٹ کے اندرونی حصے سے نکلتا ہے؟',
        options: ['ف', 'و', 'ب', 'م'],
        correctIndex: 0,
        explanation: 'Faa (ف) articulates between the edge of upper central incisors and inner lower lip.',
        explanationUr: 'فاء (ف) اوپری سامنے والے دانتوں اور نچلے ہونٹ کے پیٹ سے ادا ہوتا ہے۔',
      },
      {
        id: 'm2-t2',
        type: 'mcq',
        prompt: 'How many Harakat should a standard short vowel (Fathah, Kasrah, Dammah) be held?',
        promptUr: 'مختصر حرکات (زبر، زیر، پیش) کتنی دیر ادا کی جاتی ہیں؟',
        options: ['1 Harakah', '2 Harakat', '4 Harakat'],
        optionsUr: ['۱ حرکت', '۲ حرکات', '۴ حرکات'],
        correctIndex: 0,
        explanation: 'Short vowels are strictly 1 Harakah; 2 Harakat changes them into Madd letters.',
        explanationUr: 'مختصر حرکات صرف ۱ حرکت ہوتی ہیں؛ زیادہ کھینچنے سے حرفِ مدہ بن جاتا ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 3: MAKHARIJ AL-HUROOF (6 Comprehensive Lessons — 5 Regions + 17 Points + Confusing Pairs)
  // =========================================================================
  {
    id: 'mod-3',
    moduleNumber: 3,
    levelId: 'beginner',
    title: 'Makharij al-Huruf (Articulation Points)',
    titleUr: 'ماڈیول ۳: مخارج الحروف (۱۷ مخارج اور ۵ بنیادی حصے)',
    summary: 'Complete anatomical mastery of the 5 major regions (Al-Jawf, Al-Halq, Al-Lisan, Ash-Shafatan, Al-Khayshum), all 17 Makharij & confusing pairs.',
    summaryUr: 'پانچ بڑے حصے (جوف، حلق، لسان، شفتان، خیشوم)، سترہ مخارج، تصویری خاکہ اور ملتے جلتے حروف کا فرق۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm3-l1',
        moduleId: 'mod-3',
        lessonNumber: 1,
        title: 'The 5 Major Articulation Regions & Point 1: Al-Jawf',
        titleUr: 'مخارج کے ۵ بڑے حصے اور پہلا مخرج: الجوف',
        durationMin: 5,
        objectives: [
          'Name the 5 major Makhraj regions: Al-Jawf, Al-Halq, Al-Lisan, Ash-Shafatan, Al-Khayshum.',
          'Articulate Point 1 (Al-Jawf) purely without nasalization.',
        ],
        objectivesUr: [
          'مخارج کے ۵ بڑے حصے: الجوف، الحلق، اللسان، الشفتان اور الخیشوم یاد کرنا۔',
          'جوفِ دہن سے تینوں حروفِ مدہ کو بغیر غنہ کے ادا کرنا۔',
        ],
        explanation:
          'Following the classical framework of Imam al-Khalil & Imam Ibn al-Jazari, all Arabic letters originate from 5 Major Regions containing 17 specific Makharij:\n1. Al-Jawf (الجوف — Throat/mouth empty cavity): 1 Makhraj (3 Madd letters: ا، و، ي).\n2. Al-Halq (الحلق — Throat): 3 Makharij (6 throat letters).\n3. Al-Lisan (اللسان — Tongue): 10 Makharij (18 tongue letters).\n4. Ash-Shafatan (الشفتان — Both Lips): 2 Makharij (4 lip letters).\n5. Al-Khayshum (الخيشوم — Nasal Passage): 1 Makhraj (Ghunnah).\nTap "Al-Jawf" on the interactive vocal-tract diagram below to inspect its exact anatomy.',
        explanationUr:
          'امام خلیل بن احمد اور امام ابن الجزریؒ کے مسلک کے مطابق عربی حروف کے ۵ بڑے حصے اور کل ۱۷ مخارج ہیں:\n۱۔ الجوف (منہ و حلق کا خلا): ۱ مخرج (۳ حروفِ مدہ)۔\n۲۔ الحلق (حلق): ۳ مخارج (۶ حروف)۔\n۳۔ اللسان (زبان): ۱۰ مخارج (۱۸ حروف)۔\n۴۔ الشفتان (ہونٹ): ۲ مخارج (۴ حروف)۔\n۵۔ الخیشوم (ناک کا بانسہ): ۱ مخرج (غنہ)۔\nنیچے تصویری ڈایاگرام میں ہر مخرج پر کلک کر کے تفصیل دیکھیں۔',
        mouthTongueGuidance:
          'Test Al-Jawf purity: sustain "آ... أُو... إِي" and lightly pinch your nose mid-sound — the sound must remain crystal clear without dropping.',
        mouthTongueGuidanceUr:
          'آ، اُو، اِی کھینچتے ہوئے ناک ہلکی سی بند کریں — آواز میں کوئی تبدیلی نہیں آنی چاہیے ورنہ آواز ناک میں جا رہی ہے۔',
        examples: [
          {
            arabic: 'نُوحِيهَا',
            translit: 'Nū-ḥī-hā (Pure Al-Jawf Madd Trio)',
            meaning: 'Demonstrates Point 1 across Waaw, Yaa, and Alif.',
            meaningUr: 'تینوں حروفِ مدہ جوفِ دہن سے۔',
            ruleTag: 'Al-Jawf',
            ruleTagUr: 'الجوف',
            surahRef: 'Hud 11:49',
            surahId: 11,
            ayahNum: 49,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 11,
          ayahNum: 49,
          label: 'Listen: Hud 11:49 (Pure Al-Jawf Resonance)',
          labelUr: 'سنیں: سورہ ہود ۱۱:۴۹',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Jawf',
        commonMistakes: [
          'Allowing nasal Ghunnah into Alif/Waaw/Yaa Maddiyah.',
        ],
        commonMistakesUr: [
          'حروفِ مدہ کو ناک کی گونج کے ساتھ پڑھنا۔',
        ],
        exercise: {
          title: '5 Major Regions Count',
          titleUr: '۵ بنیادی حصوں کی مشق',
          instruction: 'Select the correct mapping.',
          instructionUr: 'درست جواب منتخب کریں:',
          items: [
            {
              id: 'm3l1-ex1',
              arabic: 'ا / و / ي (مدہ)',
              prompt: 'Which major region houses the three Madd letters?',
              promptUr: 'تینوں حروفِ مدہ کس بڑے حصے سے نکلتے ہیں؟',
              options: ['Al-Jawf (Oral & Pharyngeal Cavity)', 'Al-Khayshum (Nose)', 'Ash-Shafatan (Lips only)'],
              optionsUr: ['الجوف (منہ و حلق کا خلا)', 'الخیشوم (ناک)', 'صرف الشفتان (ہونٹ)'],
              correctIndex: 0,
              explanation: 'The three Madd letters vibrate freely through Al-Jawf without physical closure.',
              explanationUr: 'تینوں حروفِ مدہ جوفِ دہن کے خلا سے نکلتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l1-q1',
            type: 'makhraj_id',
            prompt: 'How many specific Makharij exist across the 5 major regions in Ibn al-Jazari\'s classical system?',
            promptUr: 'امام ابن الجزریؒ کے مطابق ۵ بنیادی حصوں میں کل کتنے مخارج ہیں؟',
            options: ['17 Makharij', '10 Makharij', '28 Makharij'],
            optionsUr: ['۱۷ مخارج', '۱۰ مخارج', '۲۸ مخارج'],
            correctIndex: 0,
            explanation: '1 (Al-Jawf) + 3 (Al-Halq) + 10 (Al-Lisan) + 2 (Ash-Shafatan) + 1 (Al-Khayshum) = 17 Makharij.',
            explanationUr: 'جوف ۱ + حلق ۳ + لسان ۱۰ + شفتان ۲ + خیشوم ۱ = کل ۱۷ مخارج۔',
          },
        ],
      },
      {
        id: 'm3-l2',
        moduleId: 'mod-3',
        lessonNumber: 2,
        title: 'Points 2–4: Al-Halq (The Three Throat Articulation Points)',
        titleUr: 'مخارج ۲ تا ۴: الحلق (حلق کے تین مخارج — ۶ حروف)',
        durationMin: 7,
        objectives: [
          'Locate Aqsa al-Halq (ء ه), Wasat al-Halq (ع ح), and Adna al-Halq (غ خ).',
          'Hear and pronounce the clear distinction between ه and ح, and between ء and ع.',
        ],
        objectivesUr: [
          'اقصیٰ حلق (ء ہ)، وسطِ حلق (ع ح) اور ادنیٰ حلق (غ خ) کی درست جگہ پہچاننا۔',
          'ہ/ح اور ء/ع کے درمیان واضح صوتی فرق ادا کرنا۔',
        ],
        explanation:
          'Al-Halq (حَلْق — the throat) houses 6 letters (called Huruf Halqiyyah — which also trigger Izhar Halqi!) distributed across 3 distinct depths:\n• Point 2 — Aqsa al-Halq (Deepest throat, vocal cords): ء and ه.\n• Point 3 — Wasat al-Halq (Middle throat, epiglottis): ع and ح.\n• Point 4 — Adna al-Halq (Uppermost throat near uvula/tongue root): غ and خ.\nNote: خ and غ are heavy (Isti\'la), while ء، ه، ع، ح are always light!',
        explanationUr:
          'حلق کے ۳ حصوں سے ۶ حروف نکلتے ہیں (جنہیں حروفِ حلقی کہتے ہیں):\n• مخرج ۲ — اقصیٰ حلق (سینے کے قریب نچلا حصہ): ء، ہ\n• مخرج ۳ — وسطِ حلق (درمیانی حصہ): ع، ح\n• مخرج ۴ — ادنیٰ حلق (منہ کے قریب بالائی حصہ): غ، خ\nان میں غ اور خ پُر (موٹے) ہیں جبکہ ء، ہ، ع، ح ہمیشہ باریک رہتے ہیں۔',
        mouthTongueGuidance:
          'To feel Wasat al-Halq for ح without dropping to ه, whisper gently as if misting eyeglasses with clean warm middle-throat breath.',
        mouthTongueGuidanceUr:
          'ح کی مشق کے لیے درمیانی حلق کو ہلکا سکیڑ کر صاف گرم سانس خارج کریں، جبکہ ہ سینے کے قریب نچلے حلق سے نرم نکلتی ہے۔',
        examples: [
          {
            arabic: 'ٱهْدِنَا · نَعْبُدُ · ٱلْحَمْدُ · غَيْرِ',
            translit: 'ه (deep) · ع (mid) · ح (mid) · غ (upper heavy)',
            meaning: 'Surah Al-Fatihah showcases all three Halq layers.',
            meaningUr: 'سورۃ الفاتحہ میں حلق کے تینوں حصوں کی بہترین مشق موجود ہے۔',
            ruleTag: 'Al-Halq Trio',
            ruleTagUr: 'حروفِ حلقی',
            surahRef: 'Al-Fatihah 1:2–7',
            surahId: 1,
            ayahNum: 6,
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 6,
          label: 'Listen: Al-Fatihah 1:6 (Compare ه in اهدنا with ص/ط)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۶',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Halq',
        commonMistakes: [
          'Replacing ع with Hamza (نَأْبُدُ instead of نَعْبُدُ).',
          'Over-scraping خ harshly or weakening ح into soft ه.',
        ],
        commonMistakesUr: [
          'عین کو ہمزہ بنا دینا (نَعْبُدُ کو نَأْبُدُ پڑھنا)۔',
          'خ کو سخت خراش سے نکالنا یا ح کو ہ بنا دینا۔',
        ],
        exercise: {
          title: 'Locate the Throat Depth',
          titleUr: 'حلق کے مقام کی پہچان',
          instruction: 'Match each letter pair to its throat zone.',
          instructionUr: 'حروف کے مطابق حلق کا حصہ منتخب کریں:',
          items: [
            {
              id: 'm3l2-ex1',
              arabic: 'ع · ح',
              prompt: 'From which part of the throat do ع and ح originate?',
              promptUr: 'ع اور ح حلق کے کس حصے سے نکلتے ہیں؟',
              options: ['Middle throat (Wasat al-Halq)', 'Deepest throat (Aqsa al-Halq)', 'Uppermost throat (Adna al-Halq)'],
              optionsUr: ['وسطِ حلق (درمیانی حصہ)', 'اقصیٰ حلق (نچلا حصہ)', 'ادنیٰ حلق (بالائی حصہ)'],
              correctIndex: 0,
              explanation: 'ع and ح come from Wasat al-Halq (middle pharynx).',
              explanationUr: 'ع اور ح وسطِ حلق سے ادا ہوتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l2-q1',
            type: 'makhraj_id',
            prompt: 'Which two throat letters are pronounced from Adna al-Halq (uppermost throat) and carry Tafkheem?',
            promptUr: 'ادنیٰ حلق (بالائی حلق) سے نکلنے والے پُر حروف کون سے ہیں؟',
            options: ['غ و خ', 'ء و ه', 'ع و ح'],
            correctIndex: 0,
            explanation: 'غ and خ emerge from Adna al-Halq and belong to Isti\'la (heavy letters).',
            explanationUr: 'غ اور خ ادنیٰ حلق سے نکلتے ہیں اور حروفِ مستعلیہ میں شامل ہیں۔',
          },
        ],
      },
      {
        id: 'm3-l3',
        moduleId: 'mod-3',
        lessonNumber: 3,
        title: 'Points 5–8: Al-Lisan Part 1 (Root, Middle & Lateral Edge ض)',
        titleUr: 'مخارج ۵ تا ۸: اللسان اول (ق، ك، ج ش ي، اور ضاد)',
        durationMin: 7,
        objectives: [
          'Separate deepest-root ق from slightly forward palate ك.',
          'Articulate middle-tongue ج، ش، ي cleanly.',
          'Understand the unique lateral tongue-to-molar Makhraj of ض (Point 8).',
        ],
        objectivesUr: [
          'زبان کی انتہائی جڑ سے ق اور آگے سے ک کا فرق ادا کرنا۔',
          'درمیانِ زبان سے ج، ش، ی کا مخرج سمجھنا۔',
          'ضاد کا منفرد مخرج (زبان کی کروٹ + اوپر کی داڑھیں) سیکھنا۔',
        ],
        explanation:
          'The tongue (Al-Lisan) holds 10 Makharij for 18 letters. Here are the rear & lateral four:\n• Point 5 — Deepest root of tongue + soft palate: ق (heavy, no breath puff).\n• Point 6 — Back tongue + hard/soft palate boundary: ك (light, gentle breath).\n• Point 7 — Middle tongue + hard palate: ج (closed), ش (spread air Tafashshi), ي (non-Madd glide).\n• Point 8 — Lateral edge of tongue (left, right, or both) pressed against inner upper molars: ض (heavy + Istitalah glide — NEVER touch front teeth like ظ or bounce with Qalqalah!).',
        explanationUr:
          'زبان کے ۱۰ مخارج میں سے پچھلے اور درمیانی ۴ مخارج یہ ہیں:\n• مخرج ۵ — زبان کی انتہائی جڑ + نرم تالو: ق (پُر، بغیر ہمس)\n• مخرج ۶ — زبان کی جڑ (ذرا آگے) + سخت/نرم تالو کا جوڑ: ک (باریک، ہلکا ہمس)\n• مخرج ۷ — درمیانِ زبان + تالو: ج، ش، ی (غیر مدہ)\n• مخرج ۸ — زبان کا کنارہ (دایاں، بایاں یا دونوں) + اوپر کی داڑھیں: ض (پُر اور استطالت — نہ زبان کی نوک دانتوں سے لگے اور نہ قلقلہ ہو)۔',
        mouthTongueGuidance:
          'Keep the tip of your tongue tucked inside behind lower teeth when saying ض (ٱلضَّالِّينَ) so only the side edge presses the upper molars.',
        mouthTongueGuidanceUr:
          'ض پڑھتے وقت زبان کی نوک اندر ہی رکھیں اور صرف زبان کی کروٹ اوپر کی داڑھوں سے ملائیں۔',
        examples: [
          {
            arabic: 'غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّالِّينَ',
            translit: 'Al-Maghḍūbi · Wa lā ḍ-ḍāllīn (Istitalah on ض + 6-count Madd Lazim)',
            meaning: 'Keep ض heavy from the molars, never turning it into "z" or "d".',
            meaningUr: 'مغضوب اور الضالین میں ضاد کو داڑھوں سے استطالت کے ساتھ پُر ادا کریں۔',
            ruleTag: 'Makhraj of ض',
            ruleTagUr: 'مخرجِ ضاد',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
            highlightColor: 'tafkheem',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 7,
          label: 'Listen: Al-Fatihah 1:7 (Hear ض in المغضوب & الضالين)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۷',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Lisan',
        commonMistakes: [
          'Pronouncing ض like د ("daal") or ظ ("z").',
          'Adding Qalqalah bounce to ضْ in أَرْضِ or فَضْلًا.',
        ],
        commonMistakesUr: [
          'ض کو د یا ظ کی طرح پڑھنا۔',
          'ضاد ساکن پر قلقلہ کا جھٹکا دینا۔',
        ],
        exercise: {
          title: 'Tongue Rear & Edge Check',
          titleUr: 'پچھلی زبان اور ضاد کی مشق',
          instruction: 'Identify the accurate Makhraj for ض.',
          instructionUr: 'ضاد کا درست مخرج منتخب کریں:',
          items: [
            {
              id: 'm3l3-ex1',
              arabic: 'وَلَا ٱلضَّالِّينَ',
              prompt: 'Which part of the mouth articulates ض?',
              promptUr: 'حرف ضاد کہاں سے ادا ہوتا ہے؟',
              options: [
                'Lateral edge(s) of the tongue against upper back molars',
                'Tongue tip against upper front incisors edge',
                'Both lips',
              ],
              optionsUr: [
                'زبان کی کروٹ اوپر کی داڑھوں کی جڑ سے',
                'زبان کی نوک اوپر کے سامنے والے دانتوں کے سرے سے',
                'دونوں ہونٹوں سے',
              ],
              correctIndex: 0,
              explanation: 'Point 8 is the lateral tongue edge(s) touching the inner upper molars; front-teeth edge is ظ.',
              explanationUr: 'ض زبان کی کروٹ اور داڑھوں سے نکلتا ہے، جبکہ دانتوں کے سرے سے ظ نکلتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l3-q1',
            type: 'makhraj_id',
            prompt: 'Which three letters share Point 7 (Middle of the Tongue + Hard Palate)?',
            promptUr: 'درمیانِ زبان اور اوپری تالو (مخرج ۷) سے کون سے تین حروف نکلتے ہیں؟',
            options: ['ج ش ي (non-Madd)', 'ط د ت', 'ص ز س'],
            correctIndex: 0,
            explanation: 'ج, ش, and consonantal/Leen ي all originate from Wasat al-Lisan.',
            explanationUr: 'ج، ش اور غیر مدہ ی وسطِ لسان سے ادا ہوتے ہیں۔',
          },
        ],
      },
      {
        id: 'm3-l4',
        moduleId: 'mod-3',
        lessonNumber: 4,
        title: 'Points 9–14: Al-Lisan Part 2 (Tongue Tip: ل ن ر · ط د ت · ص ز س · ظ ذ ث)',
        titleUr: 'مخارج ۹ تا ۱۴: اللسان دوم (زبان کی نوک کے ۶ مخارج)',
        durationMin: 8,
        objectives: [
          'Distinguish the 6 front-tongue articulation zones (Points 9 through 14).',
          'Avoid Urdu retroflex ٹ/ڈ on ت/د and avoid whistling on interdental ث/ذ/ظ.',
        ],
        objectivesUr: [
          'زبان کی نوک کے ۶ الگ مخارج (نقاط ۹ تا ۱۴) کی پہچان۔',
          'ت/د کو اردو ٹ/ڈ سے بچانا اور ث/ذ/ظ کو سیٹی کے بغیر ادا کرنا۔',
        ],
        explanation:
          'Moving toward the front tip of the tongue gives six exact points:\n• Point 9 — Front lateral edges to tip + upper gums: ل.\n• Point 10 — Tip + upper gum ridge beneath ل (+ Khayshum): ن.\n• Point 11 — Top surface of tip + gum ridge: ر (single clean tap, no rolling trill).\n• Point 12 — Top of tip + roots of upper incisors: ط (heavy), د (Qalqalah), ت (light + Hams).\n• Point 13 — Tip near lower incisors plates (Safir whistle): ص (heavy), ز (voiced), س (light).\n• Point 14 — Upper edge of tip + edges of upper front teeth (Interdental, NO whistle): ظ (heavy), ذ (voiced), ث (breath).',
        explanationUr:
          'زبان کے اگلے حصے اور نوک کے ۶ مخارج:\n• مخرج ۹ — زبان کا اگلا کنارہ و نوک + مسوڑھے: ل\n• مخرج ۱۰ — زبان کی نوک + مسوڑھے (ن، خیشوم سمیت)\n• مخرج ۱۱ — زبان کی نوک کی پشت + مسوڑھے: ر\n• مخرج ۱۲ — زبان کی نوک + اوپر کے دانتوں کی جڑ: ط (پُر)، د (قلقلہ)، ت (باریک و ہمس)\n• مخرج ۱۳ — زبان کی نوک + نچلے دانتوں کا اندرونی حصہ (صفیر): ص، ز، س\n• مخرج ۱۴ — زبان کی نوک + اوپر کے دانتوں کا سرا (بغیر سیٹی): ظ، ذ، ث',
        mouthTongueGuidance:
          'Put a finger gently in front of your teeth while testing ث ذ ظ vs س ز ص: for ث ذ ظ, you should feel the tip right at the upper front tooth edge with ZERO whistle.',
        mouthTongueGuidanceUr:
          'ث، ذ، ظ پڑھتے وقت زبان کی نوک اوپر کے سامنے والے دانتوں کے سرے پر ہونی چاہیے اور کوئی سیٹی نہیں آنی چاہیے۔',
        examples: [
          {
            arabic: 'ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ · صِرَٰطَ ٱلَّذِينَ',
            translit: 'Compare heavy ص/ط, light س/ت, and interdental ذ in Al-Fatihah',
            meaning: 'Three front-tongue families appear side-by-side in Verses 6–7.',
            meaningUr: 'سورۃ الفاتحہ کی آیات ۶۔۷ میں ص، ط، س، ت اور ذ کی عملی مشق۔',
            ruleTag: 'Front Tongue Precision',
            ruleTagUr: 'زبان کی نوک کے مخارج',
            surahRef: 'Al-Fatihah 1:6–7',
            surahId: 1,
            ayahNum: 6,
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 6,
          label: 'Listen: Al-Fatihah 1:6 (Notice ص vs س and ط vs ت)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۶',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Lisan',
        commonMistakes: [
          'Curling the tongue backward on ت or د.',
          'Whistling on ذال or ظاء like ز.',
        ],
        commonMistakesUr: [
          'ت یا د میں زبان پیچھے موڑ کر ٹ/ڈ کی آواز نکالنا۔',
          'ذ یا ظ میں ز کی طرح سیٹی بجانا۔',
        ],
        exercise: {
          title: 'Front Makhraj Sorting',
          titleUr: 'اگلے مخارج کی مشق',
          instruction: 'Pick the correct family.',
          instructionUr: 'درست مخرج منتخب کریں:',
          items: [
            {
              id: 'm3l4-ex1',
              arabic: 'ظ · ذ · ث',
              prompt: 'What physical contact produces ظ, ذ, and ث?',
              promptUr: 'ظ، ذ اور ث کس جگہ سے نکلتے ہیں؟',
              options: [
                'Tongue tip touching the biting edge of the upper front teeth',
                'Tongue tip behind lower teeth with whistling Safir',
                'Middle throat',
              ],
              optionsUr: [
                'زبان کی نوک اوپر کے سامنے والے دانتوں کے سرے سے',
                'نچلے دانتوں کے قریب سیٹی کے ساتھ',
                'درمیانی حلق سے',
              ],
              correctIndex: 0,
              explanation: 'Point 14 places the tongue tip gently under the upper incisor biting edges.',
              explanationUr: 'مخرج ۱۴ میں زبان کی نوک اوپر کے سامنے والے دانتوں کے کنارے سے لگتی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l4-q1',
            type: 'makhraj_id',
            prompt: 'Which trio shares Point 12 (Tongue Tip + Roots of Upper Central Incisors)?',
            promptUr: 'اوپر کے سامنے والے دانتوں کی جڑ (مخرج ۱۲) سے کون سے تین حروف نکلتے ہیں؟',
            options: ['ط د ت', 'ظ ذ ث', 'ص ز س'],
            correctIndex: 0,
            explanation: 'ط، د، ت share Point 12, distinguished by Tafkheem/Itbaq (ط), Jahr/Qalqalah (د), and Istifal/Hams (ت).',
            explanationUr: 'ط، د، ت کا مخرج ایک ہے، فرق صفاتِ تفخیم، قلقلہ اور ہمس سے ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm3-l5',
        moduleId: 'mod-3',
        lessonNumber: 5,
        title: 'Points 15–17: Ash-Shafatan (Lips) & Al-Khayshum (Nasal Passage)',
        titleUr: 'مخارج ۱۵ تا ۱۷: الشفتان (ہونٹ) اور الخیشوم (ناک کا بانسہ)',
        durationMin: 5,
        objectives: [
          'Distinguish Point 15 (ف), Point 16 (ب م و), and Point 17 (Al-Khayshum Ghunnah).',
          'Avoid English "v" for Arabic Waaw (و) and control nasal Ghunnah strictly to Point 17.',
        ],
        objectivesUr: [
          'مخرج ۱۵ (ف)، مخرج ۱۶ (ب، م، و) اور مخرج ۱۷ (خیشوم/غنہ) کی ادائیگی سیکھنا۔',
          'واؤ (و) کو انگریزی "V" بنانے سے بچنا اور غنہ کو صرف خیشوم کے مقامات تک محدود رکھنا۔',
        ],
        explanation:
          'Our final three Makharij complete the 17-point map:\n• Point 15 — Inner lower lip + upper front teeth edges: ف.\n• Point 16 — Both lips: ب (wet inner closure), م (dry outer closure), non-Madd و (full rounded open circle — NO upper teeth contact!).\n• Point 17 — Al-Khayshum (Upper nasal passage): The exit point of Ghunnah, heard cleanly in نّ، مّ، Idgham, Ikhfa, and Iqlab.',
        explanationUr:
          'آخری ۳ مخارج یہ ہیں:\n• مخرج ۱۵ — اوپری دانتوں کے سرے اور نچلے ہونٹ کا اندرونی حصہ: ف\n• مخرج ۱۶ — دونوں ہونٹ: ب (تر اندرونی حصہ)، م (خشک بیرونی حصہ)، غیر مدہ و (دونوں ہونٹ مکمل گول — دانت نہ لگیں!)\n• مخرج ۱۷ — الخیشوم (ناک کا اندرونی بانسہ): غنہ کا مخرج جو نّ، مّ، ادغام، اخفاء اور اقلاب میں سنائی دیتا ہے۔',
        mouthTongueGuidance:
          'Never touch your upper front teeth to your lower lip when reciting و (e.g., وَٱلْعَصْرِ); keep both lips rounded cleanly like blowing out a candle gently.',
        mouthTongueGuidanceUr:
          'واؤ پڑھتے وقت اوپری دانت نچلے ہونٹ سے نہ لگیں ورنہ "و" کی جگہ "V" نکلے گا؛ دونوں ہونٹ گول رکھیں۔',
        examples: [
          {
            arabic: 'وَبَشِّرِ · فَبِأَيِّ · عَمَّ يَتَسَآءَلُونَ',
            translit: 'و (rounded lips) · ف (teeth-to-lip) · مّ (lips + Al-Khayshum Ghunnah)',
            meaning: 'Ash-Shafatan & Al-Khayshum combined.',
            meaningUr: 'ہونٹوں اور خیشوم کی عملی مثالیں۔',
            ruleTag: 'Shafatan & Khayshum',
            ruleTagUr: 'شفتان اور خیشوم',
            surahRef: 'An-Naba 78:1',
            surahId: 78,
            ayahNum: 1,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 78,
          ayahNum: 1,
          label: 'Listen: An-Naba 78:1 (عَمَّ — Meem Mushaddadah from Lips + Khayshum)',
          labelUr: 'سنیں: سورۃ النباء ۷۸:۱',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Khayshum',
        commonMistakes: [
          'Saying "val-Asr" instead of rounded "wal-\'Asr".',
        ],
        commonMistakesUr: [
          'وَالْعَصْرِ میں و کو V جیسا پڑھنا۔',
        ],
        exercise: {
          title: 'Lip & Nasal Accuracy',
          titleUr: 'ہونٹ اور خیشوم کی مشق',
          instruction: 'Select the accurate articulation.',
          instructionUr: 'درست طریقہ منتخب کریں:',
          items: [
            {
              id: 'm3l5-ex1',
              arabic: 'وَٱلْعَصْرِ',
              prompt: 'How should the lips form consonant Waaw (وَ)?',
              promptUr: 'واؤ متحرک (وَ) کے لیے ہونٹ کیسے ہونے چاہئیں؟',
              options: [
                'Both lips rounded smoothly with an open center (no teeth touching lip)',
                'Upper teeth pressing lower lip like English "V"',
                'Lips pressed flat shut',
              ],
              optionsUr: [
                'دونوں ہونٹ گول اور درمیان سے کھلے (دانت نہ لگیں)',
                'اوپری دانت نچلے ہونٹ پر (انگریزی V کی طرح)',
                'ہونٹ بالکل بند',
              ],
              correctIndex: 0,
              explanation: 'Arabic Waaw is bilabial rounded, whereas upper teeth on lower lip produces Faa or English V.',
              explanationUr: 'واؤ دونوں ہونٹ گول کرنے سے ادا ہوتا ہے، دانت لگنے سے ف یا V بن جاتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l5-q1',
            type: 'makhraj_id',
            prompt: 'Which Makhraj produces the nasal hum of Ghunnah?',
            promptUr: 'غنہ کی آواز کس مخرج سے نکلتی ہے؟',
            options: ['Al-Khayshum (Nasal Passage)', 'Al-Jawf', 'Aqsa al-Halq'],
            optionsUr: ['الخیشوم (ناک کا بانسہ)', 'الجوف', 'اقصیٰ حلق'],
            correctIndex: 0,
            explanation: 'Al-Khayshum (Point 17) is the dedicated nasal cavity exit for Ghunnah.',
            explanationUr: 'خیشوم (مخرج ۱۷) غنہ کا مخصوص مخرج ہے۔',
          },
        ],
      },
      {
        id: 'm3-l6',
        moduleId: 'mod-3',
        lessonNumber: 6,
        title: 'Mastering Confusing Pairs (س/ص · ت/ط · ذ/ز · ح/ه · ع/ء · ق/ك · ض/ظ)',
        titleUr: 'ہم آواز حروف کا فرق: س/ص، ت/ط، ذ/ز، ح/ہ، ع/ء، ق/ک، ض/ظ',
        durationMin: 8,
        objectives: [
          'Distinguish all 7 high-frequency confusing Arabic letter pairs accurately.',
          'Listen to direct audio comparisons and practise minimal Quranic word pairs.',
        ],
        objectivesUr: [
          'تلاوت میں الجھن پیدا کرنے والے ساتوں جوڑوں میں واضح فرق ادا کرنا۔',
          'متشابہ حروف کی آڈیو مشق کرنا۔',
        ],
        explanation:
          'Many meaning-changing mistakes occur when neighboring letters collapse into one sound:\n1. س vs ص: Flat tongue (light) vs elevated/palate-hugging back tongue (heavy).\n2. ت vs ط: Light + breath (Hams) vs Heavy + no breath + Qalqalah.\n3. ذ vs ز: Interdental tooth-edge (no whistle) vs lower-teeth Safir (whistle).\n4. ح vs ه: Middle-throat crisp air vs deep vocal-cord soft breath.\n5. ع vs ء: Middle-throat voiced flow (Tawassut) vs deep vocal-cord stop (Shiddah).\n6. ق vs ك: Deep soft-palate heavy (Qalqalah) vs forward hard/soft-palate light (Hams).\n7. ض vs ظ: Side tongue edges against upper molars (Istitalah) vs tongue tip at upper front teeth edges.',
        explanationUr:
          'سات متشابہ جوڑوں کا درست فرق یہ ہے:\n۱۔ س بمقابلہ ص: باریک صفیر بمقابلہ پُر مطبق صفیر۔\n۲۔ ت بمقابلہ ط: باریک اور ہمس والا بمقابلہ پُر، بے ہمس اور قلقلہ والا۔\n۳۔ ذ بمقابلہ ز: دانتوں کے سرے سے بغیر سیٹی کے بمقابلہ نچلے دانتوں کے پاس سے تیز سیٹی کے ساتھ۔\n۴۔ ح بمقابلہ ہ: درمیانی حلق سے تیز صاف سانس بمقابلہ نچلے حلق سے نرم سانس۔\n۵۔ ع بمقابلہ ء: درمیانی حلق سے رواں آواز بمقابلہ نچلے حلق میں آواز کا جھٹکا۔\n۶۔ ق بمقابلہ ک: زبان کی انتہائی جڑ سے پُر اور قلقلہ والا بمقابلہ ذرا آگے سے باریک اور ہمس والا۔\n۷۔ ض بمقابلہ ظ: زبان کی کروٹ داڑھوں سے بمقابلہ زبان کی نوک سامنے کے دانتوں کے سرے سے۔',
        mouthTongueGuidance:
          'Use the interactive Pair Comparison Matrix below to play side-by-side audio for every one of these 7 pairs.',
        mouthTongueGuidanceUr:
          'نیچے دیے گئے تقابلی چارٹ میں ہر جوڑے کی آڈیو بجا کر دونوں کا واضح فرق سنیں۔',
        examples: [
          {
            arabic: 'عَسَىٰ / عَصَىٰ · قَلْبُ / كَلْبُ · ضَلَّ / ظَلَّ',
            translit: 'Side-by-side semantic & phonetic minimal pairs',
            meaning: 'Tiny shifts in Makhraj or Isti\'la produce completely different Quranic words.',
            meaningUr: 'مخرج یا صفت میں ذرا سے فرق سے لفظ اور معنی بالکل بدل جاتے ہیں۔',
            ruleTag: 'Minimal Pairs',
            ruleTagUr: 'تقابلی مشق',
            surahRef: 'Multiple Surahs',
          },
        ],
        diagramType: 'pairs',
        commonMistakes: [
          'Using lip rounding to fake ص/ط/ق instead of elevating the back of the tongue.',
          'Confusing ض (molars) and ظ (front teeth edges).',
        ],
        commonMistakesUr: [
          'ص، ط یا ق کو موٹا کرنے کے لیے ہونٹ گول کر لینا (جبکہ کام زبان کی جڑ کا ہے)۔',
          'ض اور ظ کو ایک ہی طرح پڑھنا۔',
        ],
        exercise: {
          title: '7-Pair Contrast Drill',
          titleUr: 'متشابہ حروف کی مشق',
          instruction: 'Select the accurate anatomical difference.',
          instructionUr: 'درست فرق منتخب کریں:',
          items: [
            {
              id: 'm3l6-ex1',
              arabic: 'ض  vs  ظ',
              prompt: 'How do you keep ض and ظ completely distinct?',
              promptUr: 'ض اور ظ میں فرق کیسے برقرار رکھا جائے؟',
              options: [
                'ض uses the side edge of the tongue against upper molars; ظ places the tongue tip at upper front teeth edges',
                'ض whistles like ز and ظ stops breath',
                'They have the exact same Makhraj',
              ],
              optionsUr: [
                'ض زبان کی کروٹ اور داڑھوں سے نکلتا ہے، جبکہ ظ زبان کی نوک سامنے کے دانتوں کے سرے سے',
                'ض میں سیٹی بجتی ہے',
                'دونوں کا مخرج بالکل ایک ہے',
              ],
              correctIndex: 0,
              explanation: 'Different Makharij (Point 8 molars vs Point 14 front teeth) separate ض from ظ cleanly.',
              explanationUr: 'مخرج ۸ (داڑھیں) اور مخرج ۱۴ (سامنے کے دانت) کی وجہ سے ض اور ظ بالکل الگ ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm3l6-q1',
            type: 'pronunciation_select',
            prompt: 'Which pair differs ONLY by back-tongue elevation (Isti\'la/Itbaq) while sharing the front tip Makhraj?',
            promptUr: 'کس جوڑے کا اگلا مخرج ایک ہے اور فرق صرف استعلاء و اطباق کی وجہ سے ہے؟',
            options: ['س اور ص', 'ق اور ك', 'ح اور ه'],
            correctIndex: 0,
            explanation: 'س and ص share Point 13 (front tip near lower incisors), whereas ص raises the back tongue (Isti\'la + Itbaq).',
            explanationUr: 'س اور ص دونوں مخرج ۱۳ سے ہیں، صرف ص میں استعلاء و اطباق زیادہ ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm3-t1',
        type: 'makhraj_id',
        prompt: 'Which letter uses Point 12 (tongue tip + roots of upper central incisors) WITHOUT breath flow and WITH Tafkheem?',
        promptUr: 'مخرج ۱۲ (دانتوں کی جڑ) سے نکلنے والا وہ حرف جو پُر اور بغیر ہمس کے ہو:',
        options: ['ط', 'ت', 'ث'],
        correctIndex: 0,
        explanation: 'ط shares Point 12 with د and ت, and is heavy with Jahr & Itbaq.',
        explanationUr: 'ط مخرج ۱۲ سے ہے اور پُر، مطبق و مجہور ہے۔',
      },
      {
        id: 'm3-t2',
        type: 'makhraj_id',
        prompt: 'Where does Hamza (ء) originate?',
        promptUr: 'ہمزہ (ء) کا مخرج کون سا ہے؟',
        options: ['Aqsa al-Halq (Deepest Throat)', 'Middle Tongue', 'Both Lips'],
        optionsUr: ['اقصیٰ حلق (حلق کا نچلا حصہ)', 'درمیانِ زبان', 'دونوں ہونٹ'],
        correctIndex: 0,
        explanation: 'ء and ه share Aqsa al-Halq (Point 2).',
        explanationUr: 'ہمزہ اور ہاء اقصیٰ حلق سے نکلتے ہیں۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 4: SIFAAT AL-HUROOF (4 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-4',
    moduleNumber: 4,
    levelId: 'intermediate',
    title: 'Sifaat al-Huruf (Characteristics of Letters)',
    titleUr: 'ماڈیول ۴: صفاتِ حروف (لازمہ متضادہ و غیر متضادہ)',
    summary: 'Complete mastery of all opposing pairs (Hams/Jahr, Shiddah/Tawassut/Rikhwah, Isti\'la/Istifal, Itbaq/Infitah, Idhlaq/Ismat) & non-opposing Sifaat.',
    summaryUr: 'صفاتِ متضادہ (ہمس/جہر، شدت/توسط/رخاوت، استعلاء/استفال، اطباق/انفتاح، اذلاق/اصمات) اور غیر متضادہ صفات۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 'mod-4',
        lessonNumber: 1,
        title: 'Opposing Sifaat Part 1: Hams vs. Jahr (Breath Flow vs. Vocal Strength)',
        titleUr: 'صفاتِ متضادہ ۱: ہمس اور جہر (سانس کا بہاؤ)',
        durationMin: 6,
        objectives: [
          'Distinguish the 10 Hams letters (فحثه شخص سكت) from the 19 Jahr letters.',
          'Control Hams breath cleanly on تْ and كْ without exaggerating.',
        ],
        objectivesUr: [
          'ہمس کے ۱۰ حروف (فحثہ شخص سكت) اور جہر کے ۱۹ حروف کی پہچان۔',
          'تْ اور کْ پر متوازن ہمس ادا کرنا۔',
        ],
        explanation:
          'Sifaat (characteristics) distinguish letters that share the exact same Makhraj. Every Arabic letter holds 5 opposing characteristics (one from each of 5 pairs).\nPair 1 — Breath Flow:\n• Hams (الهمس — 10 letters: ف ح ث ه ش خ ص س ك ت): Vocal cords remain slightly open, letting a clean puff or stream of breath pass.\n• Jahr (الجهر — remaining 19 letters): Vocal cords vibrate strongly, preventing air waste. Notice ت vs د and ك vs ق: Hams gives ت/ك a crisp light breath release when Sakinah, whereas د/ق hold Jahr without air leakage!',
        explanationUr:
          'ایک ہی مخرج سے نکلنے والے حروف میں فرق صفات سے ہوتا ہے۔ ہر حرف میں ۵ متضاد صفات میں سے ایک ایک صفت پائی جاتی ہے۔\nپہلا جوڑا (سانس کے لحاظ سے):\n• ہمس (۱۰ حروف — فَحَثَّهُ شَخْصٌ سَكَتْ): مخرج پر سانس جاری رہتا ہے، خصوصاً تْ اور کْ ساکن پر ہلکی ہوا واضح محسوس ہوتی ہے۔\n• جہر (۱۹ حروف): سانس بند رہتا ہے اور آواز قوت کے ساتھ نکلتی ہے (مثلاً د، ط، ق، ب، ج)۔',
        mouthTongueGuidance:
          'Hold your palm 2 inches from your mouth: say أَتْ / أَكْ (feel gentle warm air puff) vs أَدْ / أَقْ (feel clean Qalqalah sound without air blast).',
        mouthTongueGuidanceUr:
          'منہ کے سامنے ہتھیلی رکھ کر أَتْ / أَكْ کہیں تو ہلکی ہوا محسوس ہوگی، جبکہ أَدْ / أَقْ میں ہوا کا جھونکا نہیں آنا چاہیے۔',
        examples: [
          {
            arabic: 'يَكْتُبُونَ · أَسْتَغْفِرُ',
            translit: 'Gentle crisp Hams on كْ، تْ، سْ vs voiced Jahr on غْ',
            meaning: 'Clean breath control prevents كْ from turning into "g" or drowning out.',
            meaningUr: 'کْ، تْ اور سْ پر ہمس، جبکہ غْ پر جہر۔',
            ruleTag: 'Hams vs Jahr',
            ruleTagUr: 'ہمس و جہر',
            surahRef: 'Al-Baqarah 2:79',
            surahId: 2,
            ayahNum: 79,
          },
        ],
        diagramType: 'sifaat',
        commonMistakes: [
          'Spitting excessive "tsss" noise on تْ or blowing air on دْ/طْ.',
        ],
        commonMistakesUr: [
          'ت ساکن میں تْس جیسی سیٹی نکالنا یا ط/د میں ہوا خارج کرنا۔',
        ],
        exercise: {
          title: 'Hams vs. Jahr Drill',
          titleUr: 'ہمس اور جہر کی پہچان',
          instruction: 'Identify which letter belongs to Hams.',
          instructionUr: 'ہمس والا حرف منتخب کریں:',
          items: [
            {
              id: 'm4l1-ex1',
              arabic: 'تْ / دْ / طْ',
              prompt: 'Among Point 12 letters (ط د ت), which letter carries Hams (breath release)?',
              promptUr: 'مخرج ۱۲ کے حروف (ط د ت) میں سے کس میں ہمس ہے؟',
              options: ['ت (Taa)', 'ط (Heavy Taa)', 'د (Daal)'],
              optionsUr: ['ت (تاء)', 'ط (طاء)', 'د (دال)'],
              correctIndex: 0,
              explanation: 'Only ت belongs to فحثه شخص سكت (Hams); ط and د carry Jahr + Qalqalah.',
              explanationUr: 'فحثہ شخص سكت میں صرف ت شامل ہے؛ ط اور د مجہور و قلقلہ ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm4l1-q1',
            type: 'sifah_match',
            prompt: 'Which mnemonic collects all 10 Hams letters?',
            promptUr: 'ہمس کے ۱۰ حروف کس مجموعے میں جمع ہیں؟',
            options: ['فحثه شخص سكت', 'أجد قط بكت', 'خص ضغط قظ'],
            correctIndex: 0,
            explanation: 'فحثه شخص سكت = the 10 Hams letters.',
            explanationUr: 'فحثہ شخص سكت ہمس کے دس حروف کا مجموعہ ہے۔',
          },
        ],
      },
      {
        id: 'm4-l2',
        moduleId: 'mod-4',
        lessonNumber: 2,
        title: 'Opposing Sifaat Part 2: Shiddah, Tawassut & Rikhwah (Sound Timing)',
        titleUr: 'صفاتِ متضادہ ۲: شدت، توسط اور رخاوت (آواز کا دورانیہ)',
        durationMin: 6,
        objectives: [
          'Hear the natural Sukoon timing hierarchy: Rikhwah (longest) > Tawassut (medium) > Shiddah (instant stop).',
          'Avoid rushing Rikhwah letters or cutting off Tawassut letters.',
        ],
        objectivesUr: [
          'ساکن حروف کی قدرتی لمبائی کا فرق (رخاوت > توسط > شدت) سمجھنا۔',
          'رخاوت اور توسط کے حروف کو ادھورا نہ چھوڑنا۔',
        ],
        explanation:
          'Pair 2 — Sound Flow Duration when Sakinah:\n• Shiddah (الشدة — 8 letters: أ ج د ق ط ب ك ت): Sound stops completely at the Makhraj before release.\n• Tawassut / Bayniyyah (التوسط — 5 letters: ل ن ع م ر): Sound flows moderately — neither stopped dead nor running fully.\n• Rikhwah (الرخاوة — remaining 16 letters, e.g., س ش ف ذ ض ح غ خ): Sound runs smoothly and continuously.\nIn Hafs recitation, a Sakin Rikhwah letter naturally lasts slightly longer than a Sakin Tawassut letter, giving words rhythmic precision (compare شْ in اِشْتَرَوْا vs نْ in أَنْعَمْتَ).',
        explanationUr:
          'دوسرا جوڑا (آواز کے جاری رہنے یا رکنے کے لحاظ سے):\n• شدت (۸ حروف — أَجِدْ قَطٍ بَكَتْ): مخرج پر آواز مکمل رک جاتی ہے۔\n• توسط (۵ حروف — لِنْ عُمَرْ): آواز درمیانے انداز میں رہتی ہے، نہ مکمل بند ہو نہ پوری بہے۔\n• رخاوت (باقی ۱۶ حروف مثلاً س ش ف ذ ض ح غ خ): آواز مخرج میں آسانی سے جاری رہتی ہے۔\nساکن ہونے پر رخاوت کا دورانیہ توسط سے اور توسط کا شدت سے قدرے زیادہ ہوتا ہے۔',
        mouthTongueGuidance:
          'Practise أَنْعَمْتَ carefully: give نْ and مْ balanced Tawassut (never cut them abruptly or bounce them), and give تْ a light crisp release.',
        mouthTongueGuidanceUr:
          'أَنْعَمْتَ میں نْ اور مْ کو جھٹکا دیے بغیر معتدل توسط کے ساتھ ادا کریں۔',
        examples: [
          {
            arabic: 'أَنْعَمْتَ · ٱلْمُسْتَقِيمَ',
            translit: 'نْ/مْ (Tawassut) · سْ (Rikhwah continuous flow)',
            meaning: 'Notice how سْ flows smoothly before تَ closes briefly.',
            meaningUr: 'سْ میں رخاوت اور نْ/مْ میں توسط کی مثال۔',
            ruleTag: 'Sound Duration Balance',
            ruleTagUr: 'آواز کا تناسب',
            surahRef: 'Al-Fatihah 1:6–7',
            surahId: 1,
            ayahNum: 7,
          },
        ],
        diagramType: 'sifaat',
        commonMistakes: [
          'Turning Tawassut letter عْ (in نَعْبُدُ) into a sudden Shiddah click like Hamza.',
        ],
        commonMistakesUr: [
          'نَعْبُدُ میں عْ کو توسط کے بجائے شدت سے جھٹکا دے کر ہمزہ جیسا بنا دینا۔',
        ],
        exercise: {
          title: 'Timing Group Selection',
          titleUr: 'شدت، توسط اور رخاوت کی مشق',
          instruction: 'Select the Tawassut group.',
          instructionUr: 'توسط کے حروف کا درست مجموعہ منتخب کریں:',
          items: [
            {
              id: 'm4l2-ex1',
              arabic: 'ل ن ع م ر',
              prompt: 'The five Tawassut (moderate-flow) letters are:',
              promptUr: 'توسط (درمیانی بہاؤ) کے ۵ حروف کون سے ہیں؟',
              options: ['ل ن ع م ر (لن عمر)', 'ق ط ب ج د (قطب جد)', 'خ ص ض غ ط ظ ق'],
              correctIndex: 0,
              explanation: 'ل ن ع م ر (لن عمر) sit midway between Shiddah and Rikhwah.',
              explanationUr: 'لن عمر یعنی ل، ن، ع، م، ر حروفِ توسط ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm4l2-q1',
            type: 'sifah_match',
            prompt: 'Which Sifah allows smooth continuous sound flow when Sakinah (e.g., سْ, شْ, ضْ)?',
            promptUr: 'ساکن حالت میں آواز کے آسانی سے جاری رہنے کی صفت کیا کہلاتی ہے؟',
            options: ['Rikhwah', 'Shiddah', 'Qalqalah'],
            optionsUr: ['رخاوت', 'شدت', 'قلقلہ'],
            correctIndex: 0,
            explanation: 'Rikhwah lets sound continue cleanly without full blockage.',
            explanationUr: 'رخاوت میں مخرج بند نہ ہونے کی وجہ سے آواز جاری رہتی ہے۔',
          },
        ],
      },
      {
        id: 'm4-l3',
        moduleId: 'mod-4',
        lessonNumber: 3,
        title: 'Opposing Sifaat Part 3: Isti\'la/Istifal, Itbaq/Infitah & Idhlaq/Ismat',
        titleUr: 'صفاتِ متضادہ ۳: استعلاء/استفال، اطباق/انفتاح اور اذلاق/اصمات',
        durationMin: 6,
        objectives: [
          'Understand how Isti\'la (7 letters) & Itbaq (4 letters) create full-mouth heaviness.',
          'Define Idhlaq (فر من لب) and Ismat accurately.',
        ],
        objectivesUr: [
          'استعلاء (۷ حروف) اور اطباق (۴ حروف) کا تفخیم میں کردار سمجھنا۔',
          'اذلاق اور اصمات کی پہچان کرنا۔',
        ],
        explanation:
          'Pairs 3, 4 & 5 complete the 5 opposing qualities:\n• Pair 3 — Isti\'la (خ ص ض غ ط ظ ق) raises the back tongue for heaviness vs Istifal (all other 22 letters) keeps the back tongue low for lightness.\n• Pair 4 — Itbaq (ص ض ط ظ — a subset of Isti\'la!) raises BOTH back and mid tongue toward the palate, creating maximum enclosure/heaviness vs Infitah (25 letters) keeps middle tongue space open.\n• Pair 5 — Idhlaq (ف ر م ن ل ب — tip/lip swift letters) vs Ismat (remaining 23 letters articulated more deeply/steadily).',
        explanationUr:
          'باقی تین متضاد جوڑے:\n• تیسرا جوڑا: استعلاء (خ ص ض غ ط ظ ق — زبان کی جڑ بلند، پُر) بمقابلہ استفال (باقی ۲۲ حروف — باریک)۔\n• چوتھا جوڑا: اطباق (ص ض ط ظ — زبان اور تالو کا گہرا اتصال، انتہائی پُر) بمقابلہ انفتاح (۲۵ حروف — درمیانی حصہ کھلا)۔\n• پانچواں جوڑا: اذلاق (ف ر م ن ل ب — زبان کی نوک و ہونٹوں سے رواں ادا ہونے والے) بمقابلہ اصمات (باقی ۲۳ حروف)۔',
        mouthTongueGuidance:
          'Compare قِيلَ (Infitah heavy Qaf + Kasrah = gentler heaviness) vs صِرَاطَ (Itbaq Saad + Kasrah = stays decidedly thick and enclosed).',
        mouthTongueGuidanceUr:
          'قِيلَ (ق انفتاح والا زیر کے ساتھ نسبتاً ہلکا پُر) اور صِرَاطَ (ص اطباق والا زیر کے ساتھ بھی کافی پُر) کا فرق محسوس کریں۔',
        examples: [
          {
            arabic: 'ٱلصِّرَٰطَ · قِيلَ · يَغْفِرْ',
            translit: 'ص/ط (Itbaq) vs ق/غ (Isti\'la with Infitah)',
            meaning: 'Illustrates degrees of Tafkheem across Isti\'la vs Itbaq.',
            meaningUr: 'مطبق حروف (ص ط) اور غیر مطبق مستعلی حروف (ق غ) کا فرق۔',
            ruleTag: 'Isti\'la & Itbaq',
            ruleTagUr: 'استعلاء و اطباق',
            surahRef: 'Al-Fatihah 1:6',
            surahId: 1,
            ayahNum: 6,
            highlightColor: 'tafkheem',
          },
        ],
        diagramType: 'sifaat',
        commonMistakes: [
          'Assuming all heavy letters have Itbaq — only ص ض ط ظ have Itbaq.',
        ],
        commonMistakesUr: [
          'تمام پُر حروف کو مطبق سمجھ لینا — اطباق صرف ص ض ط ظ میں ہے، ق غ خ میں انفتاح ہے۔',
        ],
        exercise: {
          title: 'Itbaq Subset Check',
          titleUr: 'حروفِ اطباق کی مشق',
          instruction: 'Identify the 4 Itbaq letters.',
          instructionUr: 'اطباق کے ۴ حروف منتخب کریں:',
          items: [
            {
              id: 'm4l3-ex1',
              arabic: 'ص ض ط ظ',
              prompt: 'Which four letters carry Itbaq (strongest palatal enclosure)?',
              promptUr: 'کون سے ۴ حروف صفِ اطباق رکھتے ہیں؟',
              options: ['ص ض ط ظ', 'ق غ خ ك', 'ب م و ف'],
              correctIndex: 0,
              explanation: 'ص ض ط ظ are the 4 Mutbaqah letters.',
              explanationUr: 'ص، ض، ط اور ظ حروفِ مطبقہ ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm4l3-q1',
            type: 'sifah_match',
            prompt: 'Why does ص remain noticeably heavier on Kasrah (صِرَاط) than ق on Kasrah (قِيلَ)?',
            promptUr: 'زیر کی حالت میں صِرَاط کا ص، قِيلَ کے ق سے زیادہ پُر کیوں رہتا ہے؟',
            options: [
              'Because ص has both Isti\'la AND Itbaq, whereas ق has Isti\'la with Infitah',
              'Because ص is a Madd letter',
              'Because ق is actually a light Istifal letter',
            ],
            optionsUr: [
              'کیونکہ ص میں استعلاء کے ساتھ اطباق بھی ہے، جبکہ ق میں استعلاء کے ساتھ انفتاح ہے',
              'کیونکہ ص حرفِ مدہ ہے',
              'کیونکہ ق باریک حرف ہے',
            ],
            correctIndex: 0,
            explanation: 'Itbaq traps sound upward against the palate even when the jaw drops for Kasrah.',
            explanationUr: 'اطباق کی وجہ سے زیر کے باوجود ص کی آواز تالو کے ساتھ گونجتی اور پُر رہتی ہے۔',
          },
        ],
      },
      {
        id: 'm4-l4',
        moduleId: 'mod-4',
        lessonNumber: 4,
        title: 'Non-Opposing Sifaat: Qalqalah, Safir, Leen, Inhiraf, Takrir, Tafashshi, Istitalah & Ghunnah',
        titleUr: 'صفاتِ غیر متضادہ: قلقلہ، صفیر، لین، انحراف، تکرار، تفشی، استطالت اور غنہ',
        durationMin: 7,
        objectives: [
          'Master all 8 classical non-opposing Sifaat and match each to its exact letters.',
          'Practice distinguishing Safir (ص ز س) from interdentals and Tafashshi (ش) from Safir.',
        ],
        objectivesUr: [
          'تمام ۸ غیر متضادہ صفات اور ان کے حروف کی مکمل پہچان۔',
          'صفیر، تفشی اور استطالت کے صوتی اثرات کو عملی طور پر الگ پہچاننا۔',
        ],
        explanation:
          'Unlike the 5 opposing pairs, non-opposing Sifaat belong uniquely to specific letters:\n• Qalqalah (ق ط ب ج د): Echoing release when Sakin.\n• Safir (ص ز س): Sharp front-tooth whistle.\n• Leen (وْ يْ after Fathah): Effortless soft glide.\n• Inhiraf (ل ر): Sound gently deflects across tongue edges/tip.\n• Takrir (ر): Natural tip trill — learned specifically so we limit it to ONE clean tap!\n• Tafashshi (ش): Broad dispersion of breath across mouth interior.\n• Istitalah (ض): Smooth forward elongation along lateral tongue edge from back molars to Laam.\n• Ghunnah (ن م): Nasal resonance from Al-Khayshum.',
        explanationUr:
          'یہ صفات مخصوص حروف کے ساتھ خاص ہیں:\n• قلقلہ (ق ط ب ج د): سکون پر مخرج سے آواز کا اچھال۔\n• صفیر (ص ز س): دانتوں سے تیز سیٹی۔\n• لین (زبر کے بعد وْ/یْ): نرمی سے ادائیگی۔\n• انحراف (ل ر): آواز کا مخرج سے ہلکا مڑ جانا۔\n• تکرار (ر): زبان کی نوک کی لرزش (جسے کنٹرول کر کے ایک ہی بار لگانا ہے)۔\n• تفشی (ش): منہ میں ہوا کا پھیلنا۔\n• استطالت (ض): زبان کے کنارے پر آواز کا آگے پھیلنا۔\n• غنہ (ن م): خیشوم سے ناک کی گونج۔',
        mouthTongueGuidance:
          'Notice how each Sifah prevents an error: Takrir reminds us NOT to roll Raa; Istitalah keeps ض from bouncing like Qalqalah; Tafashshi keeps ش wide and unpuckered.',
        mouthTongueGuidanceUr:
          'ان صفات کو یاد رکھنے سے ہر حرف اپنی منفرد شان سے ادا ہوتا ہے: را میں تکرار سے بچاؤ، ض میں استطالت اور ش میں تفشی۔',
        examples: [
          {
            arabic: 'يُوَسْوِسُ · ٱلضَّالِّينَ · شَرِّ',
            translit: 'Safir (س) · Istitalah (ض) · Tafashshi (ش)',
            meaning: 'Distinct signature acoustics in short Juz \'Amma surahs.',
            meaningUr: 'س میں صفیر، ض میں استطالت اور ش میں تفشی کی مثالیں۔',
            ruleTag: 'Signature Sifaat',
            ruleTagUr: 'منفرد صفات',
            surahRef: 'An-Nas 114:5 / Al-Falaq 113:2',
            surahId: 114,
            ayahNum: 5,
          },
        ],
        qariDemo: {
          surahId: 114,
          ayahNum: 5,
          label: 'Listen: An-Nas 114:5 (Crisp Safir in يُوَسْوِسُ)',
          labelUr: 'سنیں: سورۃ الناس ۱۱۴:۵',
        },
        diagramType: 'sifaat',
        commonMistakes: [
          'Rolling Raa like "rrrr" because of misunderstanding Takrir.',
        ],
        commonMistakesUr: [
          'صفتِ تکرار کا غلط مطلب لے کر را کو بہت زیادہ لرزانا۔',
        ],
        exercise: {
          title: 'Match Letter to Unique Sifah',
          titleUr: 'حرف اور منفرد صفت کا ملاپ',
          instruction: 'Match each unique Sifah.',
          instructionUr: 'درست صفت منتخب کریں:',
          items: [
            {
              id: 'm4l4-ex1',
              arabic: 'ض',
              prompt: 'Which unique Sifah belongs EXCLUSIVELY to the letter Daad (ض)?',
              promptUr: 'کون سی منفرد صفت صرف حرف ضاد (ض) کے ساتھ خاص ہے؟',
              options: ['Istitalah (Elongation along tongue side)', 'Tafashshi', 'Safir'],
              optionsUr: ['استطالت (زبان کے کنارے پر پھیلاؤ)', 'تفشی', 'صفیر'],
              correctIndex: 0,
              explanation: 'Istitalah is exclusive to ض; Tafashshi is for ش; Safir is for ص ز س.',
              explanationUr: 'استطالت صرف ض کی، تفشی ش کی اور صفیر ص ز س کی صفت ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm4l4-q1',
            type: 'sifah_match',
            prompt: 'Why is Takrir (trilling) studied under the characteristics of Raa (ر)?',
            promptUr: 'راء کی صفتِ تکرار کو سیکھنے کا اصل مقصد کیا ہے؟',
            options: [
              'To recognize the tongue\'s tendency to vibrate and keep it to ONE controlled tap rather than multiple rolls',
              'To roll Raa at least 4 times in every word',
              'To replace Raa with Laam',
            ],
            optionsUr: [
              'زبان کی فطری لرزش کو پہچان کر اسے کنٹرول کرنا تاکہ زائد تکرار نہ ہو',
              'ہر را کو چار بار تھرتھرانا',
              'را کو لام سے بدل دینا',
            ],
            correctIndex: 0,
            explanation: 'Scholars state Takrir is mentioned so it is AVOIDED in excess — a single soft contact suffices.',
            explanationUr: 'علمائے تجوید فرماتے ہیں کہ تکرار کا ذکر اس سے بچنے کے لیے کیا جاتا ہے تاکہ را صرف ایک ہلکی ٹچ سے ادا ہو۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm4-t1',
        type: 'sifah_match',
        prompt: 'Which letter has Safir + Hams + Rikhwah + Isti\'la + Itbaq?',
        promptUr: 'صفیر، ہمس، رخاوت، استعلاء اور اطباق کس ایک حرف میں جمع ہیں؟',
        options: ['ص', 'س', 'ز'],
        correctIndex: 0,
        explanation: 'Only ص combines Safir with Isti\'la and Itbaq.',
        explanationUr: 'صاد (ص) وہ واحد حرفِ صفیر ہے جس میں استعلاء اور اطباق پائے جاتے ہیں۔',
      },
      {
        id: 'm4-t2',
        type: 'sifah_match',
        prompt: 'Tafashshi (broad dispersion of breath across the mouth) belongs solely to:',
        promptUr: 'صفتِ تفشی صرف کس حرف کے ساتھ خاص ہے؟',
        options: ['ش', 'س', 'ج'],
        correctIndex: 0,
        explanation: 'Sheen (ش) is the sole letter with Tafashshi.',
        explanationUr: 'تفشی صرف شین (ش) کی خاص صفت ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 5: NOON SAKINAH AND TANWEEN (5 Individual Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-5',
    moduleNumber: 5,
    levelId: 'intermediate',
    title: 'Noon Sakinah & Tanween',
    titleUr: 'ماڈیول ۵: نون ساکن اور تنوین کے قواعد',
    summary: 'All 4/5 core rules with interactive tap-to-hear Quranic words: Izhar Halqi, Idgham w/ Ghunnah, Idgham w/o Ghunnah, Iqlab & Ikhfa Haqiqi.',
    summaryUr: 'اظہارِ حلقی، ادغام مع الغنہ، ادغام بلا غنہ، اقلاب اور اخفائے حقیقی کی مکمل تفصیل و آڈیو مشق۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 'mod-5',
        lessonNumber: 1,
        title: 'Rule 1: Izhar Halqi (Clear Pronunciation Before Throat Letters)',
        titleUr: 'قاعدہ ۱: اظہارِ حلقی (حروفِ حلقی سے پہلے واضح نون)',
        durationMin: 5,
        objectives: [
          'Recognize all 6 throat letters triggering Izhar Halqi: ء ه ع ح غ خ.',
          'Pronounce Noon Sakinah or Tanween crisply WITHOUT lingering Ghunnah.',
        ],
        objectivesUr: [
          'اظہارِ حلقی کے ۶ حروف (ء ہ ع ح غ خ) یاد کرنا۔',
          'بغیر غنہ کھینچے نون ساکن و تنوین کو صاف ادا کرنا۔',
        ],
        explanation:
          'When Noon Sakinah (نْ) or Tanween (ـً ـٍ ـٌ) is immediately followed—inside the same word or across two words—by any of the 6 throat letters (ء ه ع ح غ خ), apply Izhar Halqi ("throat clarity"). Touch the tongue tip cleanly to the upper gum ridge for Noon, release cleanly without holding nasal Ghunnah or bouncing Qalqalah, and move straight to the throat letter.',
        explanationUr:
          'جب نون ساکن (نْ) یا تنوین کے بعد (ایک کلمے میں یا دو کلموں کے درمیان) ۶ حروفِ حلقی (ء ہ ع ح غ خ) میں سے کوئی حرف آئے تو نون کو اس کے مخرج سے صاف اور واضح پڑھا جاتا ہے، یعنی غنہ کو لمبا نہیں کیا جاتا اور نہ قلقلہ ہوتا ہے۔',
        mouthTongueGuidance:
          'Tap the tongue tip cleanly once to the upper gums behind front teeth — never hold a 2-count hum here!',
        mouthTongueGuidanceUr:
          'زبان کی نوک اوپر کے مسوڑھوں سے صاف ملا کر فوراً اگلے حرفِ حلقی پر چلے جائیں؛ یہاں ۲ حرکات غنہ نہیں ہوگا۔',
        examples: [
          {
            arabic: 'أَنْعَمْتَ',
            translit: 'Anʿamta (نْ before ع in one word)',
            meaning: 'Pronounce Noon clearly without stretching nasal hum or pausing.',
            meaningUr: 'ایک ہی کلمے میں نْ کے بعد ع کی وجہ سے اظہارِ حلقی۔',
            ruleTag: 'Izhar (Same Word)',
            ruleTagUr: 'اظہار (ایک کلمے میں)',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
            highlightColor: 'izhar',
          },
          {
            arabic: 'مِنْ خَوْفٍ',
            translit: 'Min khawfin (نْ before خ)',
            meaning: 'Clear Noon followed cleanly by heavy Khaa.',
            meaningUr: 'خ سے پہلے نْ کا صاف اظہار۔',
            ruleTag: 'Izhar (Two Words)',
            ruleTagUr: 'اظہار (دو کلموں میں)',
            surahRef: 'Quraysh 106:4',
            surahId: 106,
            ayahNum: 4,
            highlightColor: 'izhar',
          },
          {
            arabic: 'كُفُوًا أَحَدٌ',
            translit: 'Kufuwan aḥadun (Tanween before ء)',
            meaning: 'Tanween ends cleanly before Hamza.',
            meaningUr: 'ہمزہ سے پہلے تنوین کا اظہار۔',
            ruleTag: 'Izhar on Tanween',
            ruleTagUr: 'تنوین کا اظہار',
            surahRef: 'Al-Ikhlas 112:4',
            surahId: 112,
            ayahNum: 4,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 106,
          ayahNum: 4,
          label: 'Listen: Quraysh 106:4 (Clear مِنْ خَوْفٍ)',
          labelUr: 'سنیں: سورۃ قریش ۱۰۶:۴',
        },
        diagramType: 'none',
        commonMistakes: [
          'Stretching a 2-count nasal Ghunnah on مِنْ خَوْفٍ or أَنْعَمْتَ.',
          'Adding a slight break/vowel between Noon and the throat letter (Qalqalah-like bounce).',
        ],
        commonMistakesUr: [
          'مِنْ خَوْفٍ یا أَنْعَمْتَ میں نْ پر غنہ کھینچ دینا۔',
          'نون ساکن اور حرفِ حلقی کے درمیان سانس توڑنا یا جھٹکا دینا۔',
        ],
        exercise: {
          title: 'Tap-Word Izhar Spotter',
          titleUr: 'اظہارِ حلقی کی پہچان',
          instruction: 'Select the phrase where Izhar Halqi applies.',
          instructionUr: 'کس مثال میں اظہارِ حلقی ہو رہا ہے؟',
          items: [
            {
              id: 'm5l1-ex1',
              arabic: 'مِنْ خَوْفٍ  vs  مِن قَبْلِ',
              prompt: 'Where must Noon Sakinah be pronounced clearly WITHOUT nasal stretching?',
              promptUr: 'کس مثال میں نون ساکن بغیر غنہ کھینچے واضح ادا ہوگا؟',
              options: ['مِنْ خَوْفٍ (before خ)', 'مِن قَبْلِ (before ق)', 'مِن مَّسَدٍ (before م)'],
              correctIndex: 0,
              explanation: 'خ is a Halqi letter (ء ه ع ح غ خ) requiring crisp Izhar Halqi.',
              explanationUr: 'خ حروفِ حلقی میں سے ہے اس لیے مِنْ خَوْفٍ میں اظہارِ حلقی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm5l1-q1',
            type: 'rule_id',
            prompt: 'Which rule applies to كُفُوًا أَحَدٌ?',
            promptUr: 'كُفُوًا أَحَدٌ میں کون سا قاعدہ لاگو ہوتا ہے؟',
            arabicSnippet: 'كُفُوًا أَحَدٌ',
            options: ['Izhar Halqi', 'Ikhfa Haqiqi', 'Idgham without Ghunnah'],
            optionsUr: ['اظہارِ حلقی', 'اخفائے حقیقی', 'ادغام بلا غنہ'],
            correctIndex: 0,
            explanation: 'Tanween followed by Hamza (ء) requires clear Izhar Halqi without extra Ghunnah.',
            explanationUr: 'تنوین کے بعد ہمزہ حروفِ حلقی میں سے ہے اس لیے اظہارِ حلقی ہوگا۔',
          },
        ],
      },
      {
        id: 'm5-l2',
        moduleId: 'mod-5',
        lessonNumber: 2,
        title: 'Rule 2: Idgham with Ghunnah (Merging into ي ن م و)',
        titleUr: 'قاعدہ ۲: ادغام مع الغنہ (ی، ن، م، و میں ملانا)',
        durationMin: 6,
        objectives: [
          'Identify the 4 Idgham bi-Ghunnah letters: ي ن م و (يَنْمُو).',
          'Note the crucial exception: Idgham does NOT occur inside a single word (دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ)!',
        ],
        objectivesUr: [
          'ادغام مع الغنہ کے ۴ حروف (یَنْمُو) یاد کرنا۔',
          'اہم استثناء: ایک ہی کلمے میں ادغام نہیں ہوتا بلکہ اظہارِ مطلق ہوتا ہے (دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ)۔',
        ],
        explanation:
          'When Noon Sakinah or Tanween comes at the END of a word and the NEXT word starts with ي، ن، م، or و (يَنْمُو), merge the Noon into the next letter while holding a smooth 2-count nasal Ghunnah.\n• With ن and م: complete merger (Idgham Kamil).\n• With ي and و: partial merger (Idgham Naqis) where nasal hum flows simultaneously with the ي/و glide.\nIMPORTANT EXCEPTION: When نْ precedes ي/و inside the SAME word (only 4 words in the Quran: دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ), apply crisp Izhar Mutlaq — NEVER merge!',
        explanationUr:
          'جب پہلے کلمے کے آخر میں نون ساکن یا تنوین ہو اور اگلے کلمے کے شروع میں ی، ن، م، و (یَنْمُو) میں سے کوئی حرف آئے تو نون کو اگلے حرف میں ملا کر ۲ حرکات غنہ کے ساتھ پڑھتے ہیں۔\nاہم استثناء: اگر نون ساکن اور ی/و ایک ہی کلمے میں اکٹھے ہوں (قرآن میں صرف ۴ الفاظ: دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ) تو وہاں ادغام نہیں بلکہ "اظہارِ مطلق" ہوتا ہے۔',
        mouthTongueGuidance:
          'For مَن يَقُولُ, make sure the tongue tip drops away from Noon and nasal Ghunnah flows directly through the nose alongside the Yaa sound.',
        mouthTongueGuidanceUr:
          'مَن يَقُولُ میں زبان کی نوک نون کے مخرج سے ہٹا کر یاء کی آواز کے ساتھ ناک میں ۲ حرکات غنہ کریں۔',
        examples: [
          {
            arabic: 'لَهَبٍ وَتَبَّ · مَن يَقُولُ · مِن مَّسَدٍ',
            translit: 'Tanween+و · نْ+ي · نْ+م (each held 2 counts with Ghunnah)',
            meaning: 'Merged smoothly across word boundaries with 2-count nasal resonance.',
            meaningUr: 'دو کلموں کے درمیان ۲ حرکات غنہ کے ساتھ ادغام۔',
            ruleTag: 'Idgham bi-Ghunnah',
            ruleTagUr: 'ادغام مع الغنہ',
            surahRef: 'Al-Masad 111:1, 5',
            surahId: 111,
            ayahNum: 5,
            highlightColor: 'idgham',
          },
          {
            arabic: 'ٱلدُّنْيَا',
            translit: 'Ad-dunyā — Same-word Izhar Mutlaq (NO Idgham)',
            meaning: 'Exception: نْ and ي are inside one word, so pronounce Noon cleanly!',
            meaningUr: 'استثناء: ایک کلمے میں ہونے کی وجہ سے اظہارِ مطلق (بغیر ادغام)۔',
            ruleTag: 'Izhar Mutlaq Exception',
            ruleTagUr: 'اظہارِ مطلق کا استثناء',
            surahRef: 'Al-Baqarah 2:85',
          },
        ],
        qariDemo: {
          surahId: 111,
          ayahNum: 5,
          label: 'Listen: Al-Masad 111:5 (حَبْلٌ مِّن مَّسَدٍ)',
          labelUr: 'سنیں: سورۃ اللہب ۱۱۱:۵',
        },
        diagramType: 'none',
        commonMistakes: [
          'Reading مَن يَقُولُ without nasal Ghunnah (plain "may-yaqool").',
          'Merging دُنْيَا into "duy-ya".',
        ],
        commonMistakesUr: [
          'مَن يَقُولُ کو بغیر غنہ کے صرف "مَیّقول" پڑھ دینا۔',
          'دُنْيَا میں ادغام کر کے "دُیّا" پڑھ دینا۔',
        ],
        exercise: {
          title: 'Exception vs. Idgham Check',
          titleUr: 'ادغام مع الغنہ اور استثناء کی مشق',
          instruction: 'Choose the right ruling for دُنْيَا.',
          instructionUr: 'لفظ الدُّنْيَا کے متعلق درست حکم منتخب کریں:',
          items: [
            {
              id: 'm5l2-ex1',
              arabic: 'ٱلدُّنْيَا',
              prompt: 'Why is there NO Idgham in ٱلدُّنْيَا even though ي follows نْ?',
              promptUr: 'الدُّنْيَا میں نْ کے بعد ی ہونے کے باوجود ادغام کیوں نہیں ہوتا؟',
              options: [
                'Because both نْ and ي occur inside the SAME word (Izhar Mutlaq)',
                'Because ي is a throat letter',
                'Because د is heavy',
              ],
              optionsUr: [
                'کیونکہ نْ اور ی ایک ہی کلمے میں جمع ہیں (اظہارِ مطلق)',
                'کیونکہ ی حرفِ حلقی ہے',
                'کیونکہ د پُر ہے',
              ],
              correctIndex: 0,
              explanation: 'Idgham occurs ONLY between two separate words; inside a single word, apply clear Izhar Mutlaq.',
              explanationUr: 'ادغام صرف دو الگ کلموں کے درمیان ہوتا ہے، ایک کلمے میں اظہارِ مطلق لازم ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm5l2-q1',
            type: 'word_spot',
            prompt: 'Which rule applies across حَبْلٌ مِّن مَّسَدٍ?',
            promptUr: 'حَبْلٌ مِّن مَّسَدٍ میں کون سا قاعدہ لاگو ہوتا ہے؟',
            arabicSnippet: 'حَبْلٌ مِّن مَّسَدٍ',
            options: ['Idgham with Ghunnah (2 counts)', 'Izhar Halqi', 'Iqlab'],
            optionsUr: ['ادغام مع الغنہ (۲ حرکات)', 'اظہارِ حلقی', 'اقلاب'],
            correctIndex: 0,
            explanation: 'Both ٌ + م and نْ + م trigger Idgham with 2-count Ghunnah.',
            explanationUr: 'تنوین اور نْ دونوں کے بعد م آنے سے ۲ حرکات غنہ کے ساتھ ادغام مع الغنہ ہوگا۔',
          },
        ],
      },
      {
        id: 'm5-l3',
        moduleId: 'mod-5',
        lessonNumber: 3,
        title: 'Rule 3: Idgham without Ghunnah (Complete Merger into ل & ر)',
        titleUr: 'قاعدہ ۳: ادغام بلا غنہ (ل اور ر میں بغیر غنہ کے ملانا)',
        durationMin: 4,
        objectives: [
          'Recognize the 2 Idgham bila-Ghunnah letters: ل and ر.',
          'Merge completely without ANY lingering nasal hum.',
        ],
        objectivesUr: [
          'ادغام بلا غنہ کے دو حروف (ل اور ر) کی پہچان۔',
          'بغیر کسی ناک کی آواز (غنہ) کے مکمل ادغام کرنا۔',
        ],
        explanation:
          'When Noon Sakinah or Tanween at the end of a word is followed by Laam (ل) or Raa (ر), completely drop the Noon sound and its nasal Ghunnah, merging directly into a crisp doubled Laam or Raa (e.g., مِنْ رَّبِّهِمْ → mir-rabbihim; وَيْلٌ لِّكُلِّ → waylul-likulli). Note: In Surah Al-Qiyamah (75:27) مَنْ ۜ رَاقٍ, Hafs makes a brief Sakt (breathless pause), which prevents Idgham there.',
        explanationUr:
          'جب نون ساکن یا تنوین کے بعد دوسرے کلمے کے شروع میں ل یا ر آئے تو نون اور غنہ دونوں بالکل ختم ہو کر حرف مکمل طور پر ل یا ر میں ضم ہو جاتا ہے (مثلاً مِنْ رَّبِّهِمْ ← مِرَّبِّهِمْ، وَلَمْ يَكُن لَّهُ ← یکُلَّہُ)۔ البتہ سورۃ القیامہ (۷۵:۲۷) میں مَنْ ۜ رَاقٍ پر سکتہ کی وجہ سے ادغام نہیں ہوتا۔',
        mouthTongueGuidance:
          'Do NOT buzz the nose on مِّن رَّبِّهِمْ or يَكُن لَّهُ — go straight from the preceding vowel into a firm doubled لّ or رّ.',
        mouthTongueGuidanceUr:
          'مِن رَّبِّهِمْ یا يَكُن لَّهُ میں ناک میں آواز ہرگز نہ جائے؛ سیدھا لّ یا رّ پر تشدید ادا کریں۔',
        examples: [
          {
            arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ',
            translit: 'Wa lam yakul-lahū (complete clean merger into لّ)',
            meaning: 'Notice zero nasal Ghunnah on yakul-lahū.',
            meaningUr: 'يَكُن لَّهُ میں بغیر غنہ کے مکمل ادغامِ بلا غنہ۔',
            ruleTag: 'Idgham bila-Ghunnah',
            ruleTagUr: 'ادغام بلا غنہ',
            surahRef: 'Al-Ikhlas 112:4',
            surahId: 112,
            ayahNum: 4,
            highlightColor: 'idgham',
          },
          {
            arabic: 'مِّن رَّبِّهِمْ',
            translit: 'Mir-rabbihim (complete merger into heavy رّ)',
            meaning: 'Pronounced mir-rabbihim cleanly with no nasalization.',
            meaningUr: 'بغیر غنہ کے صاف مِرَّبِّهِمْ پڑھیں۔',
            ruleTag: 'Idgham into Raa',
            ruleTagUr: 'ادغامِ را بلا غنہ',
            surahRef: 'Al-Baqarah 2:5',
            surahId: 2,
            ayahNum: 5,
            highlightColor: 'idgham',
          },
        ],
        qariDemo: {
          surahId: 2,
          ayahNum: 5,
          label: 'Listen: Al-Baqarah 2:5 (مِّن رَّبِّهِمْ)',
          labelUr: 'سنیں: سورۃ البقرۃ ۲:۵',
        },
        diagramType: 'none',
        commonMistakes: [
          'Adding nasal Ghunnah before لّ or رّ.',
        ],
        commonMistakesUr: [
          'ل یا ر میں ادغام کرتے وقت ناک میں غنہ کی آواز برقرار رکھنا۔',
        ],
        exercise: {
          title: 'With vs. Without Ghunnah',
          titleUr: 'مع الغنہ اور بلا غنہ کا فرق',
          instruction: 'Choose whether Ghunnah applies here.',
          instructionUr: 'بتائیں غنہ ہوگا یا نہیں:',
          items: [
            {
              id: 'm5l3-ex1',
              arabic: 'غَفُورٌ رَّحِيمٌ',
              prompt: 'In غَفُورٌ رَّحِيمٌ (Tanween + Raa), how do we merge?',
              promptUr: 'غَفُورٌ رَّحِيمٌ میں تنوین کو ر میں کیسے ملائیں گے؟',
              options: [
                'Idgham WITHOUT Ghunnah (complete merger into Raa)',
                'Hold 2 counts of nasal Ghunnah',
                'Apply Qalqalah',
              ],
              optionsUr: [
                'بغیر غنہ کے مکمل ادغام (ادغام بلا غنہ)',
                '۲ حرکات غنہ کریں گے',
                'قلقلہ کریں گے',
              ],
              correctIndex: 0,
              explanation: 'ر and ل take complete Idgham without Ghunnah.',
              explanationUr: 'ر اور ل پر ادغام بلا غنہ ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm5l3-q1',
            type: 'rule_id',
            prompt: 'Which two letters trigger Idgham WITHOUT Ghunnah after Noon Sakinah or Tanween?',
            promptUr: 'نون ساکن یا تنوین کے بعد کن دو حروف پر ادغام بلا غنہ ہوتا ہے؟',
            options: ['ل اور ر', 'ي ن م و', 'ق ط ب ج د'],
            correctIndex: 0,
            explanation: 'Laam and Raa take Idgham Kamil without Ghunnah.',
            explanationUr: 'ل اور ر پر ادغام بلا غنہ ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm5-l4',
        moduleId: 'mod-5',
        lessonNumber: 4,
        title: 'Rule 4: Iqlab (Converting Noon Sakinah to Hidden Meem Before ب)',
        titleUr: 'قاعدہ ۴: اقلاب (ب سے پہلے نون ساکن کو میم میں بدلنا)',
        durationMin: 5,
        objectives: [
          'Recognize the sole Iqlab trigger letter: Baa (ب), marked in Mushafs with a small Meem (مـۢ).',
          'Hold a light soft hidden Meem with 2-count Ghunnah without clamping lips tightly.',
        ],
        objectivesUr: [
          'اقلاب کے واحد حرف (ب) اور مصحف میں چھوٹی میم (مـۢ) کی علامت کو پہچاننا۔',
          'ہونٹوں کو سخت دبائے بغیر ۲ حرکات غنہ کے ساتھ اقلاب ادا کرنا۔',
        ],
        explanation:
          'When Noon Sakinah or Tanween (in one word or across two words) is followed by Baa (ب), apply Iqlab ("conversion"). Three steps happen together: (1) Convert Noon into a Meem sound; (2) Gently conceal it before Baa (gentle lip contact, NOT tightly pressed or forced wide open); (3) Hold nasal Ghunnah for 2 Harakat before releasing Baa cleanly (e.g., مِن بَعْدِ → mim-ba\'di, أَنبِئْهُم → ambi\'hum).',
        explanationUr:
          'جب نون ساکن یا تنوین کے بعد (ایک کلمے میں یا دو کلموں میں) حرف "ب" آئے تو اقلاب ہوتا ہے۔ اس کے تین مراحل ہیں: (۱) نون کو خالص میم میں بدل دیں؛ (۲) ب سے پہلے ہونٹوں کو سخت دبائے بغیر نرمی سے ملا کر رکھیں؛ (۳) ۲ حرکات غنہ کے ساتھ ب ادا کریں۔ مصحف میں اس کی نشانی چھوٹی سی "م" (مـۢ) ہوتی ہے۔',
        mouthTongueGuidance:
          'Touch upper and lower lips together with feather-light softness during the 2-count Ghunnah (as if holding a thin piece of paper without crushing it), then press slightly firmer to release ب.',
        mouthTongueGuidanceUr:
          'اقلاب کے غنہ میں ہونٹوں کو زور سے بھینچیں نہیں بلکہ بالکل نرمی سے ملائیں اور ۲ حرکات غنہ کے بعد ب صاف نکالیں۔',
        examples: [
          {
            arabic: 'مِنۢ بَعْدِ · سَمِيعٌۢ بَصِيرٌ',
            translit: 'Mim-baʿdi · Samīʿum-baṣīr (2-count soft Meem Ghunnah)',
            meaning: 'Notice the tiny Meem printed above Noon/Tanween in Uthmani & Indo-Pak Mushafs.',
            meaningUr: 'مصحف میں نون یا تنوین کے اوپر چھوٹی میم اقلاب کی علامت ہے۔',
            ruleTag: 'Iqlab',
            ruleTagUr: 'اقلاب',
            surahRef: 'Al-Baqarah 2:27 / 4:58',
            highlightColor: 'ghunnah',
          },
          {
            arabic: 'لَيُنۢبَذَنَّ',
            translit: 'Layum-badhanna (One-word Iqlab)',
            meaning: 'Iqlab applies both inside a single word and across two words.',
            meaningUr: 'ایک کلمے کے اندر نْ کے بعد ب کی وجہ سے اقلاب۔',
            ruleTag: 'Iqlab (One Word)',
            ruleTagUr: 'اقلاب (ایک کلمہ)',
            surahRef: 'Al-Humazah 104:4',
            surahId: 104,
            ayahNum: 4,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 104,
          ayahNum: 4,
          label: 'Listen: Al-Humazah 104:4 (لَيُنۢبَذَنَّ)',
          labelUr: 'سنیں: سورۃ الہمزہ ۱۰۴:۴',
        },
        diagramType: 'none',
        commonMistakes: [
          'Pronouncing a pure Noon before Baa without converting to Meem.',
          'Clamping lips tightly with strain or dropping the 2-count Ghunnah.',
        ],
        commonMistakesUr: [
          'نون کو میم میں بدلے بغیر پڑھ دینا یا ہونٹوں کو سختی سے دبا کر ۲ حرکات غنہ چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Iqlab Cue Drill',
          titleUr: 'اقلاب کی مشق',
          instruction: 'Identify what triggers Iqlab.',
          instructionUr: 'اقلاب کا صحیح سبب منتخب کریں:',
          items: [
            {
              id: 'm5l4-ex1',
              arabic: 'لَيُنۢبَذَنَّ',
              prompt: 'What triggers Iqlab in لَيُنۢبَذَنَّ?',
              promptUr: 'لَيُنۢبَذَنَّ میں اقلاب کیوں ہو رہا ہے؟',
              options: ['Noon Sakinah is followed by Baa (ب)', 'Noon is followed by Meem', 'Tanween precedes Hamza'],
              optionsUr: ['نون ساکن کے بعد ب آیا ہے', 'نون کے بعد م آیا ہے', 'تنوین کے بعد ہمزہ آیا ہے'],
              correctIndex: 0,
              explanation: 'Whenever نْ or Tanween is followed by ب, convert Noon to a soft 2-count hidden Meem.',
              explanationUr: 'نْ یا تنوین کے بعد صرف ب آنے پر ہی اقلاب ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm5l4-q1',
            type: 'rule_id',
            prompt: 'Which single letter follows Noon Sakinah or Tanween to create Iqlab?',
            promptUr: 'نون ساکن یا تنوین کے بعد کس ایک حرف کے آنے پر اقلاب ہوتا ہے؟',
            options: ['ب', 'م', 'ف'],
            correctIndex: 0,
            explanation: 'Baa (ب) is the sole letter of Iqlab.',
            explanationUr: 'ب (باء) اقلاب کا واحد حرف ہے۔',
          },
        ],
      },
      {
        id: 'm5-l5',
        moduleId: 'mod-5',
        lessonNumber: 5,
        title: 'Rule 5: Ikhfa Haqiqi (Concealment Across the Remaining 15 Letters)',
        titleUr: 'قاعدہ ۵: اخفائے حقیقی (باقی ۱۵ حروف پر ۲ حرکات غنہ)',
        durationMin: 7,
        objectives: [
          'Master Ikhfa Haqiqi across the remaining 15 letters (ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ).',
          'Match Ghunnah quality during Ikhfa to whether the next letter is heavy (Tafkheem) or light (Tarqeeq)!',
        ],
        objectivesUr: [
          'اخفائے حقیقی کے ۱۵ حروف پہچاننا۔',
          'اگلا حرف پُر ہو (ص ض ط ظ ق) تو غنہ کو پُر اور باریک ہو تو غنہ کو باریک ادا کرنا۔',
        ],
        explanation:
          'Remove the 6 Izhar letters, 6 Idgham letters (ي ر م ل و ن), and 1 Iqlab letter (ب) from the 28-letter alphabet — the remaining 15 letters trigger Ikhfa Haqiqi ("true concealment"): ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ.\nHow to pronounce Ikhfa: Do NOT touch the tongue tip to the gum ridge for Noon! Instead, hover the tongue right near the Makhraj of the NEXT letter while sustaining a clean 2-count nasal Ghunnah.\nKey detail: The Ghunnah of Ikhfa takes Tafkheem (heavy tone) before heavy letters (ص ض ط ظ ق — e.g., مِن قَبْلِ) and Tarqeeq (light tone) before light letters (e.g., مِن شَرِّ).',
        explanationUr:
          'حروفِ حلقی (۶)، حروفِ یرملون (۶) اور ب (۱) کے بعد باقی بچنے والے ۱۵ حروف (ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ) پر اخفائے حقیقی ہوتا ہے۔\nادائیگی کا طریقہ: نون کے مخرج پر زبان کی نوک نہ لگائیں بلکہ زبان کو اگلے حرف کے مخرج کے قریب معلق رکھتے ہوئے ناک میں ۲ حرکات غنہ کریں۔\nاہم نکتہ: اگر اخفاء کے بعد پُر حرف (ص ض ط ظ ق) ہو تو غنہ بھی پُر ہوگا (جیسے مِن قَبْلِ)، اور اگر باریک حرف ہو تو غنہ بھی باریک ہوگا (جیسے مِن شَرِّ)۔',
        mouthTongueGuidance:
          'Before ك or ق (like مِن قَبْلِ or كُنتُمْ vs مِنكُمْ): for ك/ق, the tongue tip stays completely relaxed while the back tongue approaches ك/ق during the 2-count Ghunnah!',
        mouthTongueGuidanceUr:
          'مِن شَرِّ میں زبان شین کے قریب اور مِن قَبْلِ میں زبان کی جڑ قاف کے قریب پُر حالت میں رکھ کر ۲ حرکات غنہ کریں۔',
        examples: [
          {
            arabic: 'مِن شَرِّ مَا خَلَقَ',
            translit: 'Min sharri (Light Ikhfa before ش)',
            meaning: 'Hover middle tongue near ش during 2-count light Ghunnah.',
            meaningUr: 'ش کے قریب باریک اخفاء ۲ حرکات غنہ کے ساتھ۔',
            ruleTag: 'Light Ikhfa',
            ruleTagUr: 'باریک اخفاء',
            surahRef: 'Al-Falaq 113:2',
            surahId: 113,
            ayahNum: 2,
            highlightColor: 'ikhfa',
          },
          {
            arabic: 'إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ',
            translit: 'Al-insāna (Same-word light Ikhfa before س)',
            meaning: 'Tongue hovers near lower teeth for س while humming 2 counts.',
            meaningUr: 'ایک کلمے میں س سے پہلے اخفائے حقیقی۔',
            ruleTag: 'Ikhfa (Same Word)',
            ruleTagUr: 'اخفاء (ایک کلمہ)',
            surahRef: 'Al-\'Asr 103:2',
            surahId: 103,
            ayahNum: 2,
            highlightColor: 'ikhfa',
          },
          {
            arabic: 'مِن قَبْلِكَ',
            translit: 'Min qablika (Heavy Ikhfa before ق)',
            meaning: 'Back tongue rises for heavy Qaf during the 2-count Ghunnah!',
            meaningUr: 'ق کی وجہ سے پُر اخفاء۔',
            ruleTag: 'Heavy Ikhfa',
            ruleTagUr: 'پُر اخفاء',
            surahRef: 'Al-Baqarah 2:4',
            surahId: 2,
            ayahNum: 4,
            highlightColor: 'ikhfa',
          },
        ],
        qariDemo: {
          surahId: 113,
          ayahNum: 2,
          label: 'Listen: Al-Falaq 113:2 (مِن شَرِّ مَا خَلَقَ)',
          labelUr: 'سنیں: سورۃ الفلق ۱۱۳:۲',
        },
        diagramType: 'none',
        commonMistakes: [
          'Pressing the tongue tip against the gums during Ikhfa (which accidentally turns Ikhfa into Izhar!).',
          'Keeping Ikhfa light before ص ض ط ظ ق.',
        ],
        commonMistakesUr: [
          'اخفاء کرتے وقت زبان کی نوک مسوڑھوں سے لگا دینا (جس سے اخفاء اظہار بن جاتا ہے)۔',
          'ق یا ص سے پہلے غنہ کو باریک پڑھ دینا۔',
        ],
        exercise: {
          title: 'Heavy vs. Light Ikhfa',
          titleUr: 'پُر اور باریک اخفاء کی مشق',
          instruction: 'Choose the right Ghunnah tone for the Ikhfa.',
          instructionUr: 'اس اخفاء میں غنہ کی کیفیت منتخب کریں:',
          items: [
            {
              id: 'm5l5-ex1',
              arabic: 'مِن صَيَاصِيهِمْ',
              prompt: 'Because ص is heavy (Isti\'la), how should the 2-count Ikhfa Ghunnah sound in مِن صَيَاصِيهِمْ?',
              promptUr: 'ص کی وجہ سے مِن صَيَاصِيهِمْ میں اخفاء کا غنہ کیسا ہونا چاہیے؟',
              options: ['Heavy (Tafkheem) with back tongue raised', 'Light and thin', 'Zero Ghunnah'],
              optionsUr: ['پُر (تفخیم کے ساتھ، زبان کی جڑ اٹھی ہوئی)', 'باریک', 'بغیر غنہ'],
              correctIndex: 0,
              explanation: 'Ikhfa Ghunnah follows the heaviness of ص ض ط ظ ق and stays light before the other 10 Ikhfa letters.',
              explanationUr: 'حروفِ مستعلیہ (ص ض ط ظ ق) سے پہلے اخفاء کا غنہ پُر ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm5l5-q1',
            type: 'rule_id',
            prompt: 'Where should the tongue tip be during Ikhfa Haqiqi in مِن شَرِّ?',
            promptUr: 'مِن شَرِّ میں اخفاء کے دوران زبان کہاں ہونی چاہیے؟',
            options: [
              'Hovering near the Makhraj of ش without touching the Noon gum spot',
              'Pressed tightly onto the Noon gum spot behind upper front teeth',
              'Protruding outside the lips',
            ],
            optionsUr: [
              'نون کے مخرج سے ہٹ کر شین کے مخرج کے قریب معلق',
              'اوپر کے مسوڑھوں پر مضبوطی سے لگی ہوئی',
              'ہونٹوں سے باہر',
            ],
            correctIndex: 0,
            explanation: 'Touching the Noon gum spot produces Izhar, not Ikhfa; in Ikhfa the tongue prepares for the upcoming letter.',
            explanationUr: 'مسوڑھوں پر لگانے سے اظہار بن جاتا ہے، اخفاء میں زبان اگلے حرف کے مخرج کے قریب رہتی ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm5-t1',
        type: 'word_spot',
        prompt: 'Identify the rule in فَمَن يَعْمَلْ (Al-Zalzalah 99:7):',
        promptUr: 'فَمَن يَعْمَلْ میں کون سا قاعدہ ہے؟',
        arabicSnippet: 'فَمَن يَعْمَلْ',
        options: ['Idgham with Ghunnah', 'Izhar Halqi', 'Ikhfa Haqiqi'],
        optionsUr: ['ادغام مع الغنہ', 'اظہارِ حلقی', 'اخفائے حقیقی'],
        correctIndex: 0,
        explanation: 'Noon Sakinah followed by ي triggers Idgham bi-Ghunnah.',
        explanationUr: 'نْ کے بعد ی حروفِ یرملون میں سے ہے، اس لیے ادغام مع الغنہ ہے۔',
      },
      {
        id: 'm5-t2',
        type: 'word_spot',
        prompt: 'Identify the rule in كِتَٰبٍ مَّكْنُونٍ vs عَذَابٌ أَلِيمٌ:',
        promptUr: 'عَذَابٌ أَلِيمٌ میں کون سا قاعدہ ہے؟',
        arabicSnippet: 'عَذَابٌ أَلِيمٌ',
        options: ['Izhar Halqi', 'Idgham bila-Ghunnah', 'Iqlab'],
        optionsUr: ['اظہارِ حلقی', 'ادغام بلا غنہ', 'اقلاب'],
        correctIndex: 0,
        explanation: 'Tanween before Hamza (ء) requires clear Izhar Halqi.',
        explanationUr: 'تنوین کے بعد ہمزہ آنے سے اظہارِ حلقی ہوگا۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 6: MEEM SAKINAH (3 Individual Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-6',
    moduleNumber: 6,
    levelId: 'intermediate',
    title: 'Meem Sakinah Rules',
    titleUr: 'ماڈیول ۶: میم ساکن کے قواعد',
    summary: 'Complete mastery of the three labial Meem Sakinah rules: Ikhfa Shafawi, Idgham Shafawi, and Izhar Shafawi.',
    summaryUr: 'اخفائے شفوی، ادغامِ شفوی اور اظہارِ شفوی کی تفصیلی وضاحت، مثالیں اور مشق۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 'mod-6',
        lessonNumber: 1,
        title: 'Ikhfa Shafawi (Labial Concealment Before ب)',
        titleUr: 'قاعدہ ۱: اخفائے شفوی (ب سے پہلے میم ساکن کا اخفاء)',
        durationMin: 4,
        objectives: [
          'Spot Meem Sakinah followed by Baa (ب) across two words.',
          'Hold a gentle lip touch with 2-count Ghunnah before releasing ب.',
        ],
        objectivesUr: [
          'میم ساکن کے بعد ب آنے پر اخفائے شفوی کی پہچان۔',
          'ہونٹوں کو نرمی سے ملا کر ۲ حرکات غنہ کرنا۔',
        ],
        explanation:
          'When Meem Sakinah (مْ) at the end of a word is followed by Baa (ب) at the start of the next word, apply Ikhfa Shafawi ("labial concealment"). Since م and ب both share the lips, soften the lip contact gently without clamping hard and sustain a 2-count nasal Ghunnah before releasing ب.',
        explanationUr:
          'جب پہلے کلمے کے آخر میں میم ساکن (مْ) ہو اور اگلے کلمے کے شروع میں "ب" آئے تو اسے اخفائے شفوی کہتے ہیں۔ ہونٹوں کو سختی سے بھینچے بغیر نرمی سے ملا کر ۲ حرکات غنہ کے ساتھ ب ادا کی جاتی ہے۔',
        mouthTongueGuidance:
          'Same gentle lip touch as Iqlab — light contact, steady 2-count hum, clean release on ب.',
        mouthTongueGuidanceUr:
          'ہونٹوں کو ہلکے سے ملا کر ۲ حرکات غنہ کریں اور ب صاف نکالیں۔',
        examples: [
          {
            arabic: 'تَرْمِيهِم بِحِجَارَةٍ · رَبُّهُم بِذَنبِهِمْ',
            translit: 'Tarmīhim biḥijāratin (2-count soft lip Ghunnah)',
            meaning: 'Meem Sakinah concealed smoothly before Baa.',
            meaningUr: 'ب سے پہلے میم ساکن پر اخفائے شفوی۔',
            ruleTag: 'Ikhfa Shafawi',
            ruleTagUr: 'اخفائے شفوی',
            surahRef: 'Al-Fil 105:4',
            surahId: 105,
            ayahNum: 4,
            highlightColor: 'ikhfa',
          },
        ],
        qariDemo: {
          surahId: 105,
          ayahNum: 4,
          label: 'Listen: Al-Fil 105:4 (تَرْمِيهِم بِحِجَارَةٍ)',
          labelUr: 'سنیں: سورۃ الفیل ۱۰۵:۴',
        },
        diagramType: 'none',
        commonMistakes: [
          'Rushing past مْ + ب without holding 2 counts of Ghunnah.',
        ],
        commonMistakesUr: [
          'اخفائے شفوی میں ۲ حرکات غنہ چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Ikhfa Shafawi Spotter',
          titleUr: 'اخفائے شفوی کی مشق',
          instruction: 'Choose the right rule.',
          instructionUr: 'درست قاعدہ منتخب کریں:',
          items: [
            {
              id: 'm6l1-ex1',
              arabic: 'تَرْمِيهِم بِحِجَارَةٍ',
              prompt: 'Which rule applies between مْ and ب?',
              promptUr: 'تَرْمِيهِم بِحِجَارَةٍ میں کون سا قاعدہ ہے؟',
              options: ['Ikhfa Shafawi (2-count Ghunnah)', 'Idgham Shafawi', 'Izhar Halqi'],
              optionsUr: ['اخفائے شفوی (۲ حرکات غنہ)', 'ادغامِ شفوی', 'اظہارِ حلقی'],
              correctIndex: 0,
              explanation: 'Meem Sakinah before Baa always triggers Ikhfa Shafawi.',
              explanationUr: 'میم ساکن کے بعد ب آنے سے اخفائے شفوی ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm6l1-q1',
            type: 'rule_id',
            prompt: 'Which single letter follows Meem Sakinah to trigger Ikhfa Shafawi?',
            promptUr: 'میم ساکن کے بعد کس حرف پر اخفائے شفوی ہوتا ہے؟',
            options: ['ب', 'م', 'ف'],
            correctIndex: 0,
            explanation: 'Only Baa (ب) triggers Ikhfa Shafawi after Meem Sakinah.',
            explanationUr: 'میم ساکن کے بعد صرف ب پر اخفائے شفوی ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm6-l2',
        moduleId: 'mod-6',
        lessonNumber: 2,
        title: 'Idgham Shafawi (Labial Merger Before م)',
        titleUr: 'قاعدہ ۲: ادغامِ شفوی (میم میں میم کا ادغام)',
        durationMin: 4,
        objectives: [
          'Merge Meem Sakinah smoothly into a following voweled Meem (م) as one Mushaddad Meem with 2-count Ghunnah.',
        ],
        objectivesUr: [
          'میم ساکن کو اگلی متحرک میم میں ملا کر ۲ حرکات غنہ کے ساتھ میم مشدد پڑھنا۔',
        ],
        explanation:
          'When Meem Sakinah (مْ) is followed by another voweled Meem (م), the two identical letters merge completely into ONE emphasized Meem Mushaddadah held with a full 2-count nasal Ghunnah (also called Idgham Mithlayn Sagheer).',
        explanationUr:
          'جب میم ساکن کے بعد اگلا حرف بھی میم متحرک ہو تو دونوں میم آپس میں مکمل طور پر مل کر ایک میم مشدد بن جاتی ہیں اور ۲ حرکات غنہ کے ساتھ ادا ہوتی ہیں۔ اسے ادغامِ مثلین صغیر بھی کہتے ہیں۔',
        mouthTongueGuidance:
          'Close lips comfortably once (not twice!) and let the nasal hum resonate steadily for 2 Harakat before opening for the next vowel.',
        mouthTongueGuidanceUr:
          'ہونٹ ایک ہی بار ملا کر ۲ حرکات غنہ کریں اور پھر اگلی حرکت پر کھولیں۔',
        examples: [
          {
            arabic: 'عَلَيْهِم مُّؤْصَدَةٌ · لَهُم مَّغْفِرَةٌ',
            translit: 'ʿAlayhim-muʾṣadah (2-count merged Ghunnah)',
            meaning: 'Merged Meems pronounced as one doubled Meem with Ghunnah.',
            meaningUr: 'دو میم مل کر ۲ حرکات غنہ کے ساتھ۔',
            ruleTag: 'Idgham Shafawi',
            ruleTagUr: 'ادغامِ شفوی',
            surahRef: 'Al-Humazah 104:8',
            surahId: 104,
            ayahNum: 8,
            highlightColor: 'idgham',
          },
        ],
        qariDemo: {
          surahId: 104,
          ayahNum: 8,
          label: 'Listen: Al-Humazah 104:8 (عَلَيْهِم مُّؤْصَدَةٌ)',
          labelUr: 'سنیں: سورۃ الہمزہ ۱۰۴:۸',
        },
        diagramType: 'none',
        commonMistakes: [
          'Separating the two Meems or dropping the 2-count Ghunnah.',
        ],
        commonMistakesUr: [
          'دونوں میم کو الگ الگ پڑھنا یا ۲ حرکات غنہ چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Idgham Shafawi Spotter',
          titleUr: 'ادغامِ شفوی کی مشق',
          instruction: 'Identify the rule below.',
          instructionUr: 'درست قاعدہ بتائیں:',
          items: [
            {
              id: 'm6l2-ex1',
              arabic: 'وَلَكُم مَّا كَسَبْتُمْ',
              prompt: 'What happens when Meem Sakinah meets another Meem?',
              promptUr: 'میم ساکن کے بعد میم آئے تو کیا ہوتا ہے؟',
              options: ['Idgham Shafawi with 2-count Ghunnah', 'Izhar Shafawi without Ghunnah', 'Qalqalah'],
              optionsUr: ['ادغامِ شفوی مع ۲ حرکات غنہ', 'اظہارِ شفوی بلا غنہ', 'قلقلہ'],
              correctIndex: 0,
              explanation: 'Meem Sakinah + Meem merges with 2-count Ghunnah.',
              explanationUr: 'میم ساکن + میم پر ۲ حرکات غنہ کے ساتھ ادغامِ شفوی ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm6l2-q1',
            type: 'rule_id',
            prompt: 'Which rule applies in عَلَيْهِم مُّؤْصَدَةٌ?',
            promptUr: 'عَلَيْهِم مُّؤْصَدَةٌ میں کون سا قاعدہ ہے؟',
            arabicSnippet: 'عَلَيْهِم مُّؤْصَدَةٌ',
            options: ['Idgham Shafawi', 'Ikhfa Shafawi', 'Izhar Shafawi'],
            optionsUr: ['ادغامِ شفوی', 'اخفائے شفوی', 'اظہارِ شفوی'],
            correctIndex: 0,
            explanation: 'Meem Sakinah followed by Meem creates Idgham Shafawi.',
            explanationUr: 'میم ساکن کے بعد میم آنے سے ادغامِ شفوی ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm6-l3',
        moduleId: 'mod-6',
        lessonNumber: 3,
        title: 'Rule 3: Izhar Shafawi (Clear Meem Before the Remaining 26 Letters)',
        titleUr: 'قاعدہ ۳: اظہارِ شفوی (باقی ۲۶ حروف سے پہلے واضح میم)',
        durationMin: 5,
        objectives: [
          'Pronounce Meem Sakinah clearly without stretching Ghunnah before all 26 other letters.',
          'Pay extra vigilance when Meem Sakinah precedes و or ف (so it does NOT blend into Ikhfa!).',
        ],
        objectivesUr: [
          'ب اور م کے علاوہ باقی ۲۶ حروف سے پہلے میم ساکن کو بغیر غنہ کھینچے واضح پڑھنا۔',
          'و اور ف سے پہلے خاص احتیاط رکھنا کہ میم مخفی نہ ہو جائے۔',
        ],
        explanation:
          'When Meem Sakinah is followed by ANY of the remaining 26 letters (everything except ب and م), pronounce Meem cleanly from closed lips with zero extra Ghunnah or vowel bounce — this is Izhar Shafawi.\nSpecial caution from Ibn al-Jazari: Be extra careful NOT to hide or elongate Meem Sakinah before و and ف (e.g., عَلَيْهِمْ وَلَا and لَهُمْ فِيهَا), because و and ف share the lip neighborhood with م and tempt tongues into slipping!',
        explanationUr:
          'ب اور م کے علاوہ باقی تمام ۲۶ حروف سے پہلے میم ساکن کو ہونٹ ملا کر واضح اور بغیر غنہ کھینچے ادا کرنا اظہارِ شفوی ہے۔\nخاص احتیاط: جب میم ساکن کے بعد "و" یا "ف" آئے (مثلاً عَلَيْهِمْ وَلَا، لَهُمْ فِيهَا) تو مخرج قریب ہونے کی وجہ سے میم کو ہرگز غنہ یا اخفاء نہ کریں بلکہ ہونٹ اچھی طرح ملا کر واضح پڑھیں۔',
        mouthTongueGuidance:
          'In عَلَيْهِمْ وَلَا ٱلضَّالِّينَ, make sure your lips touch gently shut for مْ before rounding forward for وَ.',
        mouthTongueGuidanceUr:
          'عَلَيْهِمْ وَلَا میں میم ساکن کے لیے ہونٹ مکمل ملا کر پھر وَ کے لیے گول کریں۔',
        examples: [
          {
            arabic: 'عَلَيْهِمْ وَلَا ٱلضَّالِّينَ · لَمْ يَلِدْ',
            translit: 'ʿAlayhim walā · Lam yalid (Crisp Izhar Shafawi, no lingering hum)',
            meaning: 'Especially watch و after عَلَيْهِمْ!',
            meaningUr: 'و سے پہلے اظہارِ شفوی کی خاص احتیاط۔',
            ruleTag: 'Izhar Shafawi',
            ruleTagUr: 'اظہارِ شفوی',
            surahRef: 'Al-Fatihah 1:7 / Al-Ikhlas 112:3',
            surahId: 112,
            ayahNum: 3,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 3,
          label: 'Listen: Al-Ikhlas 112:3 (لَمْ يَلِدْ وَلَمْ يُولَدْ)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۳',
        },
        diagramType: 'none',
        commonMistakes: [
          'Concealing مْ before ف or و.',
          'Adding a tiny vowel bounce after مْ ("lam-a yalid").',
        ],
        commonMistakesUr: [
          'و یا ف سے پہلے میم ساکن کو چھپا دینا۔',
          'میم ساکن پر حرکت جیسا جھٹکا دینا۔',
        ],
        exercise: {
          title: 'Beware of Waaw & Faa',
          titleUr: 'و اور ف سے پہلے احتیاط',
          instruction: 'Choose the correct rule before و and ف.',
          instructionUr: 'درست حکم منتخب کریں:',
          items: [
            {
              id: 'm6l3-ex1',
              arabic: 'عَلَيْهِمْ وَلَا',
              prompt: 'In عَلَيْهِمْ وَلَا, what is the rule on مْ before و?',
              promptUr: 'عَلَيْهِمْ وَلَا میں مْ کے بعد و پر کون سا قاعدہ ہے؟',
              options: ['Clear Izhar Shafawi (no Ghunnah stretch)', 'Ikhfa Shafawi', 'Iqlab'],
              optionsUr: ['واضح اظہارِ شفوی (بغیر غنہ کھینچے)', 'اخفائے شفوی', 'اقلاب'],
              correctIndex: 0,
              explanation: 'Izhar Shafawi applies before all 26 letters including و and ف.',
              explanationUr: 'و اور ف سمیت باقی ۲۶ حروف سے پہلے اظہارِ شفوی ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm6l3-q1',
            type: 'mcq',
            prompt: 'Why did Imam al-Jazari warn students especially about Meem Sakinah before و and ف?',
            promptUr: 'امام ابن الجزریؒ نے و اور ف سے پہلے میم ساکن کے بارے میں خاص تنبیہ کیوں فرمائی؟',
            options: [
              'Because they share the lip area (Ash-Shafatan), making it easy to accidentally hide Meem instead of pronouncing Izhar clearly',
              'Because Meem turns into Hamza before و',
              'Because و requires 6 counts of Madd',
            ],
            optionsUr: [
              'کیونکہ تینوں ہونٹوں سے نکلتے ہیں، اس لیے جلدی میں میم کے اخفاء کا خطرہ رہتا ہے جبکہ یہاں واضح اظہار لازم ہے',
              'کیونکہ و سے پہلے میم ہمزہ بن جاتا ہے',
              'کیونکہ و پر ۶ حرکات مد ہے',
            ],
            correctIndex: 0,
            explanation: 'Proximity of Makhraj causes accidental concealment unless the reciter deliberately completes Izhar Shafawi.',
            explanationUr: 'قربِ مخرج کی وجہ سے میم کے دب جانے کا خطرہ ہوتا ہے اس لیے واضح اظہار کا حکم ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm6-t1',
        type: 'rule_id',
        prompt: 'Compare عَلَيْهِمْ وَلَا vs تَرْمِيهِم بِحِجَارَةٍ:',
        promptUr: 'تَرْمِيهِم بِحِجَارَةٍ بمقابلہ عَلَيْهِمْ وَلَا میں کون سے دو قواعد ہیں؟',
        options: [
          'تَرْمِيهِم بِـ is Ikhfa Shafawi; عَلَيْهِمْ وَلَا is Izhar Shafawi',
          'Both are Idgham Shafawi',
          'Both are Iqlab',
        ],
        optionsUr: [
          'تَرْمِيهِم بِـ اخفائے شفوی اور عَلَيْهِمْ وَلَا اظہارِ شفوی ہے',
          'دونوں ادغامِ شفوی ہیں',
          'دونوں اقلاب ہیں',
        ],
        correctIndex: 0,
        explanation: 'مْ + ب triggers Ikhfa Shafawi; مْ + و triggers Izhar Shafawi.',
        explanationUr: 'ب پر اخفائے شفوی اور و پر اظہارِ شفوی ہوتا ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 7: GHUNNAH (3 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-7',
    moduleNumber: 7,
    levelId: 'intermediate',
    title: 'Ghunnah Mastery',
    titleUr: 'ماڈیول ۷: غنہ کے قواعد اور مراتب',
    summary: 'Exact Al-Khayshum articulation, Noon & Meem Mushaddad, Ghunnah across Idgham/Ikhfa/Iqlab, and avoiding misplaced nasalization.',
    summaryUr: 'خیشوم سے غنہ کی ادائیگی، نون و میم مشدد، ادغام/اخفاء/اقلاب میں غنہ اور غیر ضروری غنہ سے بچاؤ۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm7-l1',
        moduleId: 'mod-7',
        lessonNumber: 1,
        title: 'What Ghunnah Is & Exact Al-Khayshum Articulation',
        titleUr: 'غنہ کیا ہے اور خیشوم سے کیسے ادا ہوتا ہے؟',
        durationMin: 4,
        objectives: [
          'Define Ghunnah as the pure nasal resonance originating from Al-Khayshum.',
          'Verify Ghunnah cleanly without throat straining or mouth-vowel distortion.',
        ],
        objectivesUr: [
          'غنہ کی تعریف (خیشوم سے نکلنے والی ناک کی آواز) سمجھنا۔',
          'گلے پر زور ڈالے بغیر متوازن ۲ حرکات غنہ ادا کرنا۔',
        ],
        explanation:
          'Ghunnah (الغُنَّة) is a pleasant, steady nasal resonance originating from Al-Khayshum (the upper nasal passage), inherently paired ONLY with Noon (ن) and Meem (م). It is held for 2 Harakat specifically in designated Tajweed positions (such as نّ، مّ، Idgham bi-Ghunnah, Iqlab, Ikhfa Haqiqi, and Ikhfa Shafawi). Do NOT drop pitch or pulse up and down like singing; hold a calm, even resonance.',
        explanationUr:
          'غنہ ناک کے بانسے (خیشوم) سے نکلنے والی ایک متوازن گونج ہے جو صرف نون (ن) اور میم (م) کے ساتھ خاص ہے۔ مقررہ تجویدی مقامات (نّ، مّ، ادغام مع الغنہ، اقلاب، اخفائے حقیقی و شفوی) پر اسے ٹھیک ۲ حرکات کے برابر یکساں آواز سے ادا کیا جاتا ہے۔',
        mouthTongueGuidance:
          'Hold 2 fingers calmly in the air as you recite إِنَّ ("in-na"): sustain a steady nasal hum for 2 beats with zero wobble.',
        mouthTongueGuidanceUr:
          'إِنَّ پڑھتے وقت آواز کو ہلائے بغیر سیدھی ۲ حرکات تک ناک میں گونج برقرار رکھیں۔',
        examples: [
          {
            arabic: 'إِنَّا أَعْطَيْنَٰكَ ٱلْكَوْثَرَ',
            translit: 'Innā (2-count full Ghunnah on Noon Mushaddadah)',
            meaning: 'Clean nasal hum before launching into Madd Munfasil.',
            meaningUr: 'نون مشدد پر مکمل ۲ حرکات غنہ۔',
            ruleTag: 'Al-Khayshum Ghunnah',
            ruleTagUr: 'خیشومی غنہ',
            surahRef: 'Al-Kawthar 108:1',
            surahId: 108,
            ayahNum: 1,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 108,
          ayahNum: 1,
          label: 'Listen: Al-Kawthar 108:1 (Steady Ghunnah in إِنَّآ)',
          labelUr: 'سنیں: سورۃ الکوثر ۱۰۸:۱',
        },
        diagramType: 'makharij',
        diagramFocusRegion: 'Al-Khayshum',
        commonMistakes: [
          'Adding a vowel wobble ("i-in-na") or cutting Ghunnah to half a beat.',
        ],
        commonMistakesUr: [
          'غنہ میں آواز کو لہرا کر پڑھنا یا ۱ حرکت سے بھی کم رکھنا۔',
        ],
        exercise: {
          title: 'Al-Khayshum Verification',
          titleUr: 'خیشوم کی تصدیق',
          instruction: 'Identify the two letters possessing Ghunnah.',
          instructionUr: 'کن دو حروف میں غنہ پایا جاتا ہے؟',
          items: [
            {
              id: 'm7l1-ex1',
              arabic: 'ن · م',
              prompt: 'Ghunnah is an inherent Sifah of which two Arabic letters ONLY?',
              promptUr: 'صفتِ غنہ صرف کن دو حروف کا خاصہ ہے؟',
              options: ['Noon (ن) and Meem (م)', 'Alif and Waaw', 'Baa and Faa'],
              optionsUr: ['نون (ن) اور میم (م)', 'الف اور واؤ', 'باء اور فاء'],
              correctIndex: 0,
              explanation: 'Only ن and م carry inherent Ghunnah from Al-Khayshum.',
              explanationUr: 'صرف ن اور م میں صفتِ غنہ پائی جاتی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm7l1-q1',
            type: 'ghunnah_id',
            prompt: 'How long is a full Tajweed Ghunnah (such as on نّ and مّ) held?',
            promptUr: 'مکمل غنہ (مثلاً نّ اور مّ پر) کتنی حرکات تک رکھا جاتا ہے؟',
            options: ['2 Harakat', '6 Harakat', '0.5 Harakah'],
            optionsUr: ['۲ حرکات', '۶ حرکات', 'آدھی حرکت'],
            correctIndex: 0,
            explanation: 'Full Ghunnah measures 2 steady Harakat.',
            explanationUr: 'مکمل غنہ کی مقدار ۲ حرکات ہے۔',
          },
        ],
      },
      {
        id: 'm7-l2',
        moduleId: 'mod-7',
        lessonNumber: 2,
        title: 'Noon Mushaddadah & Meem Mushaddadah + Ranks of Ghunnah',
        titleUr: 'نون و میم مشدد (نّ، مّ) اور غنہ کے مراتب',
        durationMin: 5,
        objectives: [
          'Apply complete Ghunnah whenever Noon or Meem carries Shaddah (even at word ends when stopping!).',
          'Understand the classical hierarchy of Ghunnah strength.',
        ],
        objectivesUr: [
          'نون و میم مشدد پر لازمی مکمل غنہ (۲ حرکات) ادا کرنا۔',
          'غنہ کے ۴ مراتب (اکمل، کامل، ناقص، انقص) سمجھنا۔',
        ],
        explanation:
          'Whenever نّ or مّ appears anywhere in the Quran—beginning, middle, or end of a word—2 counts of full Ghunnah are ALWAYS mandatory! Scholars classify Ghunnah in 4 proportional ranks:\n1. Akmal (Most Complete — 2 counts): نّ، مّ and Idgham Kamil with Ghunnah (مِن مَّسَدٍ).\n2. Kamil (Complete — 2 counts): Idgham Naqis (مَن يَقُولُ), Ikhfa Haqiqi, Ikhfa Shafawi, and Iqlab.\n3. Naqis (Incomplete — brief natural baseline, NO 2-count hold): Noon/Meem Sakinah in Izhar (أَنْعَمْتَ، عَلَيْهِمْ).\n4. Anqas (Minimal — passing baseline): Voweled Mutaharrik نَ/مَ.',
        explanationUr:
          'قرآنِ مجید میں جہاں کہیں نون مشدد (نّ) یا میم مشدد (مّ) آئے، وہاں ۲ حرکات غنہ ہمیشہ لازم ہے!\nعلمائے تجوید غنہ کے ۴ درجے بیان کرتے ہیں:\n۱۔ اکمل (سب سے کامل — ۲ حرکات): نّ، مّ اور ادغامِ کامل مع الغنہ۔\n۲۔ کامل (مکمل — ۲ حرکات): ادغامِ ناقص (ی/و)، اخفائے حقیقی، اخفائے شفوی اور اقلاب۔\n۳۔ ناقص (بغیر کھینچے صرف اصل مخرج): اظہارِ حلقی اور اظہارِ شفوی میں نْ و مْ۔\n۴۔ انقص (کم ترین): متحرک ن اور م۔',
        mouthTongueGuidance:
          'Notice that when you stop on ٱلْجَانِّ or وَأَمَّا or مِنَ ٱلْجِنَّةِ, hold the 2-count Ghunnah cleanly on the doubled nasal consonant.',
        mouthTongueGuidanceUr:
          'الْجِنَّةِ وَالنَّاسِ میں دونوں جگہ نون مشدد پر ۲ حرکات غنہ مکمل کریں۔',
        examples: [
          {
            arabic: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ',
            translit: 'Mina l-jinnati wa n-nās (Full Akmal Ghunnah on both نّ)',
            meaning: 'Double Noon Mushaddadah example in Surah An-Nas.',
            meaningUr: 'ایک ہی آیت میں نون مشدد کی دو مثالیں۔',
            ruleTag: 'Noon Mushaddadah',
            ruleTagUr: 'نون مشدد',
            surahRef: 'An-Nas 114:6',
            surahId: 114,
            ayahNum: 6,
            highlightColor: 'ghunnah',
          },
          {
            arabic: 'عَمَّ يَتَسَآءَلُونَ',
            translit: 'ʿAmma (Full Akmal Ghunnah on Meem Mushaddadah)',
            meaning: '2-count nasal hum on مّ with lips closed comfortably.',
            meaningUr: 'میم مشدد پر مکمل ۲ حرکات غنہ۔',
            ruleTag: 'Meem Mushaddadah',
            ruleTagUr: 'میم مشدد',
            surahRef: 'An-Naba 78:1',
            surahId: 78,
            ayahNum: 1,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 114,
          ayahNum: 6,
          label: 'Listen: An-Nas 114:6 (مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ)',
          labelUr: 'سنیں: سورۃ الناس ۱۱۴:۶',
        },
        diagramType: 'none',
        commonMistakes: [
          'Skipping Ghunnah on نّ / مّ when stopping or reading quickly.',
        ],
        commonMistakesUr: [
          'تیز پڑھتے ہوئے نون یا میم مشدد کا غنہ چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Find Both Ghunnah Spots',
          titleUr: 'غنہ کے مقامات تلاش کریں',
          instruction: 'Spot why Ghunnah holds 2 counts in ثُمَّ.',
          instructionUr: 'ثُمَّ میں غنہ کی وجہ منتخب کریں:',
          items: [
            {
              id: 'm7l2-ex1',
              arabic: 'ثُمَّ',
              prompt: 'Why must ثُمَّ hold a 2-count Ghunnah?',
              promptUr: 'ثُمَّ میں ۲ حرکات غنہ کیوں لازم ہے؟',
              options: ['Because Meem carries Shaddah (مّ)', 'Because ث is heavy', 'Because it is Qalqalah'],
              optionsUr: ['کیونکہ میم پر تشدید ہے (مّ)', 'کیونکہ ث پُر ہے', 'کیونکہ یہ قلقلہ ہے'],
              correctIndex: 0,
              explanation: 'Meem Mushaddadah always triggers full 2-count Ghunnah.',
              explanationUr: 'میم مشدد پر ۲ حرکات غنہ لازم ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm7l2-q1',
            type: 'ghunnah_id',
            prompt: 'Which word in Surah An-Nas 114:6 contains Noon Mushaddadah (نّ)?',
            promptUr: 'سورۃ الناس ۱۱۴:۶ میں کن کلمات میں نون مشدد پر ۲ حرکات غنہ ہوگا؟',
            arabicSnippet: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ',
            options: ['Both ٱلْجِنَّةِ and ٱلنَّاسِ', 'Only مِنَ', 'Neither word'],
            optionsUr: ['الْجِنَّةِ اور النَّاسِ دونوں میں', 'صرف مِنَ میں', 'کسی میں نہیں'],
            correctIndex: 0,
            explanation: 'Both ٱلْجِنَّةِ and ٱلنَّاسِ contain نّ requiring 2-count Ghunnah, whereas plain مِنَ does not.',
            explanationUr: 'الْجِنَّةِ اور النَّاسِ دونوں میں نّ ہے، جبکہ مِنَ میں نہیں۔',
          },
        ],
      },
      {
        id: 'm7-l3',
        moduleId: 'mod-7',
        lessonNumber: 3,
        title: 'Where Ghunnah Applies vs. Where NOT to Apply Ghunnah',
        titleUr: 'غنہ کہاں ہوتا ہے اور کہاں ہرگز نہیں کرنا چاہیے',
        durationMin: 5,
        objectives: [
          'Compare Ghunnah in Idgham, Ikhfa, and Iqlab cleanly.',
          'Stop applying indiscriminate nasalization to every Noon, Meem, or vowel!',
        ],
        objectivesUr: [
          'ادغام، اخفاء اور اقلاب میں غنہ کا فرق سمجھنا۔',
          'ہر نون، میم یا حرفِ مدہ پر بلاوجہ غنہ کرنے سے بچنا۔',
        ],
        explanation:
          'A crucial mark of trained recitation is knowing BOTH where Ghunnah applies and where it must NOT be added!\n• Apply 2-count Ghunnah ONLY in: (1) نّ and مّ; (2) Idgham with Ghunnah (ي ن م و); (3) Ikhfa Haqiqi (15 letters) & Ikhfa Shafawi (م + ب); (4) Iqlab (ن + ب); (5) Idgham Shafawi (م + م).\n• Do NOT stretch Ghunnah in: (a) Plain voweled نَ/مَ (e.g., مَالِكِ، نَعْبُدُ); (b) Izhar Halqi (أَنْعَمْتَ); (c) Izhar Shafawi (لَمْ يَلِدْ); (d) Idgham bila-Ghunnah (ل، ر); (e) Madd vowels (ا، و، ي)!',
        explanationUr:
          'اچھے قاری کی پہچان یہ ہے کہ وہ ہر جگہ غنہ نہیں کرتا!\n• ۲ حرکات غنہ صرف ۶ صورتوں میں ہوتا ہے: (۱) نّ و مّ، (۲) ادغام مع الغنہ، (۳) ادغامِ شفوی، (۴) اخفائے حقیقی، (۵) اخفائے شفوی، (۶) اقلاب۔\n• ان ۵ جگہوں پر غنہ ہرگز نہ کھینچیں: (الف) متحرک ن/م مثلاً مَالِكِ، (ب) اظہارِ حلقی، (ج) اظہارِ شفوی، (د) ادغام بلا غنہ (ل، ر)، (ہ) حروفِ مدہ (ا، و، ی)۔',
        mouthTongueGuidance:
          'Test بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ while pinching your nose lightly on الرَّحِيمِ: the "ī" sound must flow purely from the mouth with zero nasal buzz.',
        mouthTongueGuidanceUr:
          'الرَّحِيمِ کے یاءِ مدہ کو خالص منہ سے ادا کریں تاکہ ناک کی آواز شامل نہ ہو۔',
        examples: [
          {
            arabic: 'إِنَّ · مِن قَبْلِ · مِن مَّسَدٍ · مِنۢ بَعْدِ',
            translit: 'Hold 2-count Ghunnah here',
            meaning: 'Genuine Ghunnah triggers.',
            meaningUr: 'یہاں ۲ حرکات غنہ لازم ہے۔',
            ruleTag: '2-Count Ghunnah',
            ruleTagUr: '۲ حرکات غنہ',
            surahRef: 'Mandatory Ghunnah Cases',
            highlightColor: 'ghunnah',
          },
          {
            arabic: 'مَالِكِ · أَنْعَمْتَ · وَلَمْ يَكُن لَّهُ',
            translit: 'DO NOT hold 2-count Ghunnah here!',
            meaning: 'Mutaharrik مَ, Izhar نْ/مْ, and Idgham bila-Ghunnah لَّ must stay unstretched.',
            meaningUr: 'یہاں غنہ کھینچنا غلط ہے!',
            ruleTag: 'No Prolonged Ghunnah',
            ruleTagUr: 'بغیر طویل غنہ',
            surahRef: 'Al-Fatihah 1:4 / Al-Ikhlas 112:4',
            highlightColor: 'izhar',
          },
        ],
        diagramType: 'none',
        commonMistakes: [
          'Holding a nasal hum on every Meem or Noon out of habit, or nasalizing word endings before stopping.',
        ],
        commonMistakesUr: [
          'عادتاً ہر نون یا میم پر ناک کھینچ دینا یا آیت کے آخری مد پر غنہ کر دینا۔',
        ],
        exercise: {
          title: 'Ghunnah vs. No Prolonged Ghunnah',
          titleUr: 'غنہ اور عدمِ غنہ کی تمیز',
          instruction: 'Choose where Ghunnah must NOT be stretched.',
          instructionUr: 'کس مثال میں ۲ حرکات غنہ نہیں ہوگا؟',
          items: [
            {
              id: 'm7l3-ex1',
              arabic: 'إِنَّ  vs  مَالِكِ  vs  مِن رَّبِّهِمْ',
              prompt: 'In which word should you avoid holding a 2-count nasal Ghunnah?',
              promptUr: 'کس مثال میں ۲ حرکات غنہ نہیں کرنا چاہیے؟',
              options: ['Both مَالِكِ (voweled Meem) and مِن رَّبِّهِمْ (Idgham bila-Ghunnah)', 'Only إِنَّ', 'All three require 2-count Ghunnah'],
              optionsUr: ['مَالِكِ اور مِن رَّبِّهِمْ دونوں میں', 'صرف إِنَّ میں', 'تینوں میں غنہ لازم ہے'],
              correctIndex: 0,
              explanation: 'Only إِنَّ (Noon Mushaddadah) holds 2-count Ghunnah; plain voweled Meem and Idgham into Raa never stretch Ghunnah.',
              explanationUr: 'صرف إِنَّ میں نّ کی وجہ سے ۲ حرکات غنہ ہے، مَالِكِ اور مِن رَّبِّهِمْ میں غنہ نہیں ہوگا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm7l3-q1',
            type: 'ghunnah_id',
            prompt: 'True or False: Every time the letter Noon or Meem appears in the Quran, you must hold a 2-count Ghunnah.',
            promptUr: 'کیا قرآن میں جہاں بھی نون یا میم آئے وہاں ۲ حرکات غنہ کرنا ضروری ہے؟',
            options: [
              'False — 2-count Ghunnah applies only in specific rules (نّ/مّ, Idgham bi-Ghunnah, Ikhfa, Iqlab)',
              'True — always hold 2 counts on every Noon and Meem',
              'True — especially on Madd letters',
            ],
            optionsUr: [
              'غلط — ۲ حرکات غنہ صرف مقررہ قواعد (نّ، مّ، ادغام مع الغنہ، اخفاء، اقلاب) میں ہوتا ہے',
              'صحیح — ہر نون اور میم پر لازم ہے',
              'صحیح — خاص طور پر حروفِ مدہ پر',
            ],
            correctIndex: 0,
            explanation: 'Never apply Ghunnah indiscriminately; reserve 2-count Ghunnah strictly for its authentic Tajweed positions.',
            explanationUr: 'بلاوجہ ہر نون/میم پر غنہ کھینچنا غلط ہے، صرف مقررہ قواعد میں کیا جاتا ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm7-t1',
        type: 'ghunnah_id',
        prompt: 'Which combination shows TWO different valid 2-count Ghunnah rules in one phrase: حَبْلٌ مِّن مَّسَدٍ?',
        promptUr: 'حَبْلٌ مِّن مَّسَدٍ میں غنہ کے کون سے دو قواعد جمع ہیں؟',
        arabicSnippet: 'حَبْلٌ مِّن مَّسَدٍ',
        options: [
          'Tanween + م (Idgham bi-Ghunnah) and نْ + م (Idgham bi-Ghunnah)',
          'Izhar Halqi and Iqlab',
          'Idgham bila-Ghunnah',
        ],
        optionsUr: [
          'تنوین+م اور نْ+م دونوں میں ادغام مع الغنہ',
          'اظہارِ حلقی اور اقلاب',
          'ادغام بلا غنہ',
        ],
        correctIndex: 0,
        explanation: 'Both positions merge into Meem with 2-count Ghunnah.',
        explanationUr: 'دونوں مقامات پر ادغام مع الغنہ ہے اور مّ بننے سے مکمل ۲ حرکات غنہ ہوگا۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 8: QALQALAH (3 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-8',
    moduleNumber: 8,
    levelId: 'intermediate',
    title: 'Qalqalah (Echoing Articulation)',
    titleUr: 'ماڈیول ۸: قلقلہ کے قواعد اور مراتب',
    summary: 'The 5 Qalqalah letters (ق ط ب ج د), Qalqalah Sughra, Kubra & Akbar, clean acoustic bounce without adding vowels, and stopping vs continuing.',
    summaryUr: 'حروفِ قلقلہ (قطب جد)، قلقلہ صغریٰ، کبریٰ اور اکبر، حرکت کے بغیر گونج، اور وقف و وصل کا فرق۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm8-l1',
        moduleId: 'mod-8',
        lessonNumber: 1,
        title: 'The Five Qalqalah Letters (ق ط ب ج د) & True Echo Mechanism',
        titleUr: 'حروفِ قلقلہ (ق، ط، ب، ج، د) اور آواز کے اچھال کا طریقہ',
        durationMin: 5,
        objectives: [
          'Memorize the 5 Qalqalah letters: ق ط ب ج د (قُطْبُ جَدٍّ).',
          'Understand why Qalqalah exists phonetically (releasing Shiddah + Jahr blockage cleanly without adding a vowel).',
        ],
        objectivesUr: [
          'قلقلہ کے ۵ حروف (ق ط ب ج د) یاد کرنا۔',
          'قلقلہ کا صوتی سبب (شدت اور جہر کے بعد مخرج کھول کر بغیر حرکت کے گونج پیدا کرنا) سمجھنا۔',
        ],
        explanation:
          'Why do these 5 letters—ق ط ب ج د (قُطْبُ جَدٍّ)—echo when they carry Sukoon? Look at their Sifaat: every one of them has BOTH Shiddah (complete sound stoppage) AND Jahr (complete breath stoppage). When you stop on a Sakin letter whose sound AND breath are both locked shut, the sound would become inaudible unless released with a crisp, neutral separation bounce — Qalqalah! Crucially: NEVER attach an actual Fathah, Kasrah, or Dammah to the bounce (e.g., أَحَدْ, not "ahada"). Keep heavy letters (ق، ط) echoing heavily and light letters (ب، ج، د) echoing lightly.',
        explanationUr:
          'حروفِ قلقلہ ۵ ہیں: ق ط ب ج د (مجموعہ: قُطْبُ جَدٍّ)۔\nان حروف میں شدت (آواز رکنا) اور جہر (سانس رکنا) دونوں صفتیں جمع ہیں۔ سکون کی حالت میں آواز اور سانس دونوں بند ہونے کے باعث مخرج کو فوراً الگ کرنے سے ہلکی سی گونج یا اچھال پیدا ہوتا ہے جسے قلقلہ کہتے ہیں۔\nاہم اصول: قلقلہ میں کوئی زبر، زیر یا پیش ہرگز نہیں ملانا چاہیے۔ پُر حروف (ق، ط) کا قلقلہ پُر اور باریک حروف (ب، ج، د) کا قلقلہ باریک ہوگا۔',
        mouthTongueGuidance:
          'Bounce cleanly from rest to rest — do not shift your jaw toward Fathah ("a"), Kasrah ("i"), or Dammah ("u") during the release.',
        mouthTongueGuidanceUr:
          'مخرج کو صرف کھول دیں، جبڑے یا ہونٹ کو زبر، زیر یا پیش کی طرف نہ موڑیں۔',
        examples: [
          {
            arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
            translit: 'Lam yalid (Sughra/Mid) · wa lam yūlad (Kubra at stop)',
            meaning: 'Clear crisp bounce on Daal in both positions without adding any vowel.',
            meaningUr: 'دال ساکن پر بغیر کسی حرکت کے واضح قلقلہ۔',
            ruleTag: 'Qalqalah',
            ruleTagUr: 'قلقلہ',
            surahRef: 'Al-Ikhlas 112:3',
            surahId: 112,
            ayahNum: 3,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 3,
          label: 'Listen: Al-Ikhlas 112:3 (Clean Daal Qalqalah)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۳',
        },
        diagramType: 'none',
        commonMistakes: [
          'Adding a short Fathah after Qalqalah ("ahada" instead of "ahad").',
          'Forgetting Qalqalah in the middle of words like يَدْخُلُونَ or أَقْرَبُ.',
        ],
        commonMistakesUr: [
          'قلقلہ کے ساتھ ہلکا زبر ملا دینا (جیسے "احدَ")۔',
          'کلمے کے درمیان آنے والے قلقلہ (مثلاً يَدْخُلُونَ) کو چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Qalqalah Letter Check',
          titleUr: 'حروفِ قلقلہ کی پہچان',
          instruction: 'Identify which word contains a Qalqalah Sakinah letter.',
          instructionUr: 'کس لفظ میں قلقلہ ہوگا؟',
          items: [
            {
              id: 'm8l1-ex1',
              arabic: 'يَقْطَعُونَ  vs  يَعْلَمُونَ',
              prompt: 'Which word contains Sakin Qalqalah letter(s)?',
              promptUr: 'کس کلمے میں ساکن حرفِ قلقلہ موجود ہے؟',
              options: ['يَقْطَعُونَ (Qaaf Sakinah)', 'يَعْلَمُونَ (\'Ayn Sakinah)', 'Neither'],
              optionsUr: ['يَقْطَعُونَ (قاف ساکن)', 'يَعْلَمُونَ (عین ساکن)', 'کسی میں نہیں'],
              correctIndex: 0,
              explanation: 'ق in يَقْطَعُونَ is Sakin and part of قُطْبُ جَدٍّ.',
              explanationUr: 'ق حروفِ قلقلہ میں سے ہے اور یہاں ساکن ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm8l1-q1',
            type: 'letter_select',
            prompt: 'Which set contains all five Qalqalah letters?',
            promptUr: 'قلقلہ کے پانچوں حروف کون سے ہیں؟',
            options: ['ق ط ب ج د', 'خ ص ض غ ط', 'ل ن ع م ر'],
            correctIndex: 0,
            explanation: 'Memorized as قُطْبُ جَدٍّ (ق ط ب ج د).',
            explanationUr: 'قلقلہ کے ۵ حروف ق، ط، ب، ج، د ہیں۔',
          },
        ],
      },
      {
        id: 'm8-l2',
        moduleId: 'mod-8',
        lessonNumber: 2,
        title: 'Levels of Qalqalah: Sughra, Kubra & Akbar',
        titleUr: 'قلقلہ کے مراتب: صغریٰ، کبریٰ اور اکبر',
        durationMin: 5,
        objectives: [
          'Distinguish Qalqalah Sughra (middle of word/continuous reading), Kubra (at stop on single letter), and Akbar (at stop on Mushaddad letter).',
        ],
        objectivesUr: [
          'قلقلہ صغریٰ (درمیان)، کبریٰ (وقف پر) اور اکبر (تشدید والے حرف پر وقف) کا فرق سمجھنا۔',
        ],
        explanation:
          'Qalqalah strength grows across three positions:\n1. Qalqalah Sughra (Minor — Mild bounce): Letter is Sakin in the middle of a word or middle of continuous reading (e.g., يَدْخُلُونَ، لَمْ يَلِدْ وَلَمْ). Bounce lightly and move straight into the next letter.\n2. Qalqalah Kubra (Major — Clear strong bounce): Stopping on a single Qalqalah letter at the end of an ayah or Waqf (e.g., قُلْ هُوَ ٱللَّهُ أَحَدٌ → أَحَدْ).\n3. Qalqalah Akbar (Strongest — Firm pause + release on Mushaddad stop): Stopping on a Qalqalah letter carrying Shaddah (e.g., وَتَبَّ، بِٱلْحَقِّ، ٱلْحَجُّ). Hold the doubled letter firmly for a split moment, then release a crisp decisive bounce!',
        explanationUr:
          'مقام کے لحاظ سے قلقلہ کے تین درجے ہیں:\n۱۔ قلقلہ صغریٰ (ہلکا اچھال): جب حرفِ قلقلہ کلمے یا عبارت کے درمیان میں ساکن ہو (جیسے يَدْخُلُونَ، لَمْ يَلِدْ وَلَمْ)۔\n۲۔ قلقلہ کبریٰ (واضح اور مضبوط اچھال): جب کلمے کے آخری حرفِ قلقلہ پر وقف کیا جائے (جیسے قُلْ هُوَ اللَّهُ أَحَدْ)۔\n۳۔ قلقلہ اکبر (سب سے نمایاں اچھال): جب مشدد حرفِ قلقلہ پر وقف ہو (جیسے وَتَبَّ، بِالْحَقِّ)۔ اس میں پہلے تشدید پر ہلکا ٹھہراؤ کر کے پھر واضح اچھال دیا جاتا ہے۔',
        mouthTongueGuidance:
          'In Surah Al-Masad 111:1 (وَتَبَّ), do not bounce twice! Hold both lips shut for the doubled بّ, then release ONCE with firm Qalqalah Akbar.',
        mouthTongueGuidanceUr:
          'وَتَبَّ پر وقف کرتے وقت دو بار قلقلہ نہ کریں بلکہ ہونٹ ملا کر تشدید کا وزن دے کر ایک ہی بار مضبوط قلقلہ نکالیں۔',
        examples: [
          {
            arabic: 'يَدْخُلُونَ (صغریٰ) · أَحَدْ (كبریٰ) · وَتَبَّ (أكبر)',
            translit: 'Sughra (mid-word) · Kubra (single stop) · Akbar (Shaddah stop)',
            meaning: 'Three graded intensities of Qalqalah.',
            meaningUr: 'قلقلہ کے تینوں درجات کی مثالیں۔',
            ruleTag: '3 Qalqalah Tiers',
            ruleTagUr: 'قلقلہ کے ۳ درجات',
            surahRef: 'An-Nasr / Al-Ikhlas / Al-Masad',
            surahId: 111,
            ayahNum: 1,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 111,
          ayahNum: 1,
          label: 'Listen: Al-Masad 111:1 (Hear Qalqalah Akbar on وَتَبَّ)',
          labelUr: 'سنیں: سورۃ اللہب ۱۱۱:۱',
        },
        diagramType: 'none',
        commonMistakes: [
          'Bouncing twice on وَتَبَّ or ignoring the Shaddah hold before releasing Qalqalah Akbar.',
        ],
        commonMistakesUr: [
          'وَتَبَّ میں تشدید کا دباؤ چھوڑے بغیر جلدی اچھال دینا یا دو بار قلقلہ کرنا۔',
        ],
        exercise: {
          title: 'Grade the Qalqalah',
          titleUr: 'قلقلہ کے درجے کی پہچان',
          instruction: 'Classify the Qalqalah intensity when stopping.',
          instructionUr: 'وقف کی حالت میں قلقلہ کا درجہ منتخب کریں:',
          items: [
            {
              id: 'm8l2-ex1',
              arabic: 'بِٱلْحَقِّ (وقف)',
              prompt: 'Stopping on بِٱلْحَقِّ (Mushaddad Qaaf at Waqf) produces:',
              promptUr: 'بِالْحَقِّ پر وقف کرتے وقت کون سا قلقلہ ہوگا؟',
              options: ['Qalqalah Akbar (Strongest)', 'Qalqalah Sughra', 'No Qalqalah'],
              optionsUr: ['قلقلہ اکبر (سب سے مضبوط)', 'قلقلہ صغریٰ', 'کوئی قلقلہ نہیں'],
              correctIndex: 0,
              explanation: 'A Mushaddad Qalqalah letter at a stopping point yields Qalqalah Akbar.',
              explanationUr: 'تشدید والے حرفِ قلقلہ پر وقف قلقلہ اکبر کہلاتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm8l2-q1',
            type: 'rule_id',
            prompt: 'Which Qalqalah tier applies inside a single word such as خَلَقْنَا?',
            promptUr: 'کلمے کے درمیان (مثلاً خَلَقْنَا میں) کون سا قلقلہ ہوتا ہے؟',
            arabicSnippet: 'خَلَقْنَا',
            options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar'],
            optionsUr: ['قلقلہ صغریٰ', 'قلقلہ کبریٰ', 'قلقلہ اکبر'],
            correctIndex: 0,
            explanation: 'Mid-word Sakin Qalqalah is Qalqalah Sughra.',
            explanationUr: 'کلمے کے درمیان ساکن حرفِ قلقلہ پر قلقلہ صغریٰ ہوتا ہے۔',
          },
        ],
      },
      {
        id: 'm8-l3',
        moduleId: 'mod-8',
        lessonNumber: 3,
        title: 'Stopping vs. Continuing on Qalqalah Words',
        titleUr: 'وقف اور وصل میں قلقلہ کا فرق',
        durationMin: 4,
        objectives: [
          'Know when Qalqalah disappears upon Wasl (continuing) because the final letter keeps its vowel.',
          'Observe Qalqalah appearing upon Waqf (stopping) because the final vowel turns into Sukoon.',
        ],
        objectivesUr: [
          'وصل میں آخری حرف متحرک ہونے کی وجہ سے قلقلہ نہ ہونے کا اصول سمجھنا۔',
          'وقف میں آخری حرف ساکن ہونے پر قلقلہ ظاہر ہونے کی مشق کرنا۔',
        ],
        explanation:
          'Qalqalah ONLY happens when the letter is Sakin! Consider قُلْ هُوَ ٱللَّهُ أَحَدٌ followed by ٱللَّهُ ٱلصَّمَدُ:\n• If you STOP at أَحَدٌ: the Tanween drops, leaving دْ (Sakin) → crisp Qalqalah Kubra ("ahad").\n• If you CONTINUE (Wasl) directly into Verse 2: Tanween remains active ("ahadun-illahu" with Noon of joining), so د carries Dammah and has ZERO Qalqalah!\nSimilarly, if you stop on لَهَبٍ in Surah Al-Masad, ب becomes Sakin with Qalqalah Kubra ("lahab"); if you continue لَهَبٍ وَتَبَّ, Tanween merges with Idgham bi-Ghunnah ("lahabiw-watabb") with zero Qalqalah on ب.',
        explanationUr:
          'قلقلہ صرف اس وقت ہوتا ہے جب حرف ساکن ہو۔\nمثال: قُلْ هُوَ اللَّهُ أَحَدٌ:\n• اگر أَحَدٌ پر وقف کریں: آخری دال ساکن ہو جائے گی اور قلقلہ کبریٰ ادا ہوگا ("احدْ")۔\n• اگر آیت ۱ کو آیت ۲ (اللَّهُ الصَّمَدُ) سے ملا کر پڑھیں (وصل): دال پر تنوین باقی رہے گی (احدُ نِ اللّٰہُ) اور قلقلہ نہیں ہوگا۔\nاسی طرح اَبِي لَهَبٍ پر وقف کریں تو باء پر قلقلہ ہوگا، مگر وّتَبَّ سے ملائیں تو ادغام مع الغنہ ہوگا اور باء پر قلقلہ نہیں ہوگا۔',
        mouthTongueGuidance:
          'Remember: no Sukoon = no Qalqalah! Never bounce a voweled ق ط ب ج د.',
        mouthTongueGuidanceUr:
          'اصول یاد رکھیں: سکون ہے تو قلقلہ ہے، اگر حرف متحرک ہے تو قلقلہ ہرگز نہیں ہوگا۔',
        examples: [
          {
            arabic: 'أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ',
            translit: 'Stop = Aḥad (Qalqalah Kubra) · Join = Aḥadun-illāhu (No Qalqalah on د)',
            meaning: 'Illustrates stopping vs continuing cleanly.',
            meaningUr: 'وقف میں قلقلہ اور وصل میں عدمِ قلقلہ کی واضح مثال۔',
            ruleTag: 'Stop vs Continue',
            ruleTagUr: 'وقف بمقابلہ وصل',
            surahRef: 'Al-Ikhlas 112:1–2',
            surahId: 112,
            ayahNum: 1,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 1,
          label: 'Listen: Al-Ikhlas 112:1 (Stop with Qalqalah on أَحَدٌ)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۱',
        },
        diagramType: 'none',
        commonMistakes: [
          'Adding Qalqalah to voweled letters or forgetting Qalqalah at stops.',
        ],
        commonMistakesUr: [
          'متحرک حرف پر قلقلہ کر دینا یا وقف پر قلقلہ بھول جانا۔',
        ],
        exercise: {
          title: 'Stop vs. Continue Decision',
          titleUr: 'وقف اور وصل کا فیصلہ',
          instruction: 'Select what happens when joining two ayahs.',
          instructionUr: 'ملا کر پڑھنے کی صورت میں درست جواب چنیں:',
          items: [
            {
              id: 'm8l3-ex1',
              arabic: 'تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ',
              prompt: 'When continuing past لَهَبٍ straight into وَتَبَّ without stopping, does ب in لَهَبٍ take Qalqalah?',
              promptUr: 'لَهَبٍ کو وَتَبَّ سے ملا کر پڑھنے پر لَهَبٍ کی باء میں قلقلہ ہوگا؟',
              options: [
                'No — it keeps Kasratayn and merges into و via Idgham bi-Ghunnah',
                'Yes — Qalqalah always occurs on ب',
                'Yes — Qalqalah Akbar',
              ],
              optionsUr: [
                'نہیں — تنوین باقی رہے گی اور و میں ادغام مع الغنہ ہوگا',
                'جی ہاں — باء پر ہمیشہ قلقلہ ہوتا ہے',
                'قلقلہ اکبر ہوگا',
              ],
              correctIndex: 0,
              explanation: 'Only if you pause/stop on لَهَبٍ does ب become Sakin and take Qalqalah.',
              explanationUr: 'اگر لَهَبٍ پر وقف کریں تب باء ساکن ہو کر قلقلہ بنے گی، وصل میں نہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm8l3-q1',
            type: 'mcq',
            prompt: 'When does Qalqalah apply to one of the five letters ق ط ب ج د?',
            promptUr: 'حروفِ قلقلہ میں قلقلہ کب ادا کیا جاتا ہے؟',
            options: [
              'Only when the letter carries Sukoon (original or due to stopping)',
              'Even when carrying Fathah, Kasrah, or Dammah',
              'Only at the start of a Surah',
            ],
            optionsUr: [
              'صرف اس وقت جب وہ حرف ساکن ہو (اصلی سکون یا وقف کی وجہ سے عارضی سکون)',
              'چاہے زبر، زیر یا پیش ہی کیوں نہ ہو',
              'صرف سورت کے شروع میں',
            ],
            correctIndex: 0,
            explanation: 'Sukoon (either internal or created at Waqf) is the mandatory condition for Qalqalah.',
            explanationUr: 'قلقلہ کے لیے حرف کا ساکن ہونا (اصلی یا وقفی) ضروری ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm8-t1',
        type: 'word_spot',
        prompt: 'Stopping on مِنْ شَرِّ مَا خَلَقَ applies which rule on final ق?',
        promptUr: 'مِن شَرِّ مَا خَلَقَ پر وقف کرتے وقت آخری ق پر کون سا قاعدہ ہوگا؟',
        arabicSnippet: 'مِن شَرِّ مَا خَلَقَ',
        options: ['Qalqalah Kubra (Heavy bounce)', 'Ghunnah', 'Madd Tabee\'i'],
        optionsUr: ['قلقلہ کبریٰ (پُر اچھال)', 'غنہ', 'مدِ طبیعی'],
        correctIndex: 0,
        explanation: 'Stopping turns final ق into Sakinah, triggering Qalqalah Kubra with Tafkheem.',
        explanationUr: 'وقف پر ق ساکن ہو جاتی ہے جس سے پُر قلقلہ کبریٰ ادا ہوتا ہے۔',
      },
    ],
  },
];
