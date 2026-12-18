import type { TajweedModule } from './tajweedAcademyTypes';

/**
 * True-Zero Beginner Noorani Foundations + Intermediate Bridge Modules.
 * Covers:
 *  - Unit 1 (Beginner): 28 Arabic Letters Studio + Letter Families
 *  - Unit 2 (Beginner): Letter Shapes & Joining (Initial / Medial / Final)
 *  - Unit 3 (Beginner): Harakat — Separate Lessons for Fatha, Kasra, Damma
 *  - Unit 4 (Beginner): Tanween (Double Vowels)
 *  - Unit 5 (Beginner): Sukoon (Resting Consonants)
 *  - Unit 6 (Beginner): Shaddah (Doubled Consonants)
 *  - Unit 7 (Beginner): Simple Madd, Standing Harakat & Leen
 *  - Unit 8 (Beginner): Practical Quranic Word & Starter Verse Reading
 *  - Intermediate Bridge Units:
 *    - Noon Sakinah & Meem Sakinah Intro Supplements
 *    - Basic Madd Categories, Laam, Raa & Intro to Tafkheem/Tarqeeq
 *    - Practical Application of Combined Intermediate Rules
 */
export const TAJWEED_FOUNDATIONS_MODULES: TajweedModule[] = [
  // =========================================================================
  // BEGINNER UNIT 1: THE 28 ARABIC LETTERS STUDIO
  // =========================================================================
  {
    id: 'mod-letters',
    moduleNumber: 1,
    levelId: 'beginner',
    stageId: 'stage-a',
    isLetterStudioModule: true,
    title: 'Arabic Alphabet Studio (28 Letters)',
    titleUr: 'باب ۱: عربی حروفِ تہجی (۲۸ حروف کی انفرادی مشق)',
    titleAr: 'الوحدة ١: الحروف الهجائية الثمانية والعشرون',
    summary:
      'Start from zero: dedicated audio, mouth guide, common mistakes & voice check for every single Arabic letter (ا to ي), plus tricky-letter contrasts.',
    summaryUr:
      'بالکل صفر سے آغاز: ہر عربی حرف (ا سے ی تک) کے لیے علیحدہ آواز، مخرج، عام غلطیاں اور مائیکروفون کے ساتھ تلفظ کی مشق۔',
    summaryAr:
      'ابدأ من الصفر: استماع وتدريب وتسجيل صوتي لكل حرف عربي من الألف إلى الياء مع التنبيه على الحروف المتقاربة.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-let-1',
        moduleId: 'mod-letters',
        lessonNumber: 1,
        stageId: 'stage-a',
        letterId: 'alif',
        practiceKind: 'letter',
        practiceTargets: [
          {
            arabic: 'أَ',
            translit: 'A (Alif / Hamza)',
            labelEn: 'Alif / Hamza',
            labelUr: 'الف / ہمزہ',
            labelAr: 'ألف / همزة',
          },
          {
            arabic: 'بَ',
            translit: 'Ba',
            labelEn: 'Baa',
            labelUr: 'باء',
            labelAr: 'باء',
          },
          {
            arabic: 'تَ',
            translit: 'Ta',
            labelEn: 'Taa',
            labelUr: 'تاء',
            labelAr: 'تاء',
          },
          {
            arabic: 'ثَ',
            translit: 'Tha (tongue tip)',
            labelEn: 'Thaa',
            labelUr: 'ثاء',
            labelAr: 'ثاء',
          },
        ],
        title: 'First Letters & Tongue-Tip Group (ا ب ت ث ج ح خ)',
        titleUr: 'پہلے حروف اور ثاء/حاء کا تعارف (ا ب ت ث ج ح خ)',
        titleAr: 'المجموعة الأولى: ا ب ت ث ج ح خ',
        durationMin: 6,
        objectives: [
          'Recognize and pronounce Alif, Baa, Taa, Thaa, Jeem, Haa, and Khaa cleanly.',
          'Keep Thaa (ث) soft between the front teeth instead of reading it like Seen (س).',
          'Keep sharp middle-throat Haa (ح) distinct from airy throat Khaa (خ).',
        ],
        objectivesUr: [
          'ا، ب، ت، ث، ج، ح، خ کو صحیح مخارج کے ساتھ پہچاننا اور پڑھنا۔',
          'ثاء (ث) کو زبان کی نوک اور اوپر کے دانتوں سے نرم نکالنا (س سے الگ رکھنا)۔',
          'حلق کے درمیانی حرف حاء (ح) کو خاء (خ) اور ہاء (ہ) سے صاف الگ رکھنا۔',
        ],
        objectivesAr: [
          'تمييز الحروف السبعة الأولى ونطقها بوضوح من مخارجها.',
          'إخراج الثاء من طرف اللسان وأطراف الثنايا العليا بلا صفير.',
          'التفريق بين الحاء الوسطية الخالصة والخاء الحلقية.',
        ],
        explanation:
          'Every Arabic letter has its own exact exit point (Makhraj). Begin with the first seven letters of Noorani Qaida: Alif (open vocal air / Hamza glottal release), Baa (clean lip closure), Taa (soft tip behind upper front teeth, light), Thaa (tongue tip gently touching upper front teeth edge, zero whistle), Jeem (mid-tongue firm), Haa (clean warm breath squeezed gently in middle throat), and Khaa (top throat with gentle rasp, always full-mouth). Use the 28-Letter Studio button above to practice every single letter one by one!',
        explanationUr:
          'عربی کے ہر حرف کا اپنا خاص مخرج ہے۔ نورانی قاعدہ کے پہلے سات حروف سے آغاز کریں: الف (منہ کے خلا سے صاف آواز)، باء (دونوں ہونٹوں سے)، تاء (باریک ت، اردو کی ٹ نہیں)، ثاء (زبان کی نوک اوپر والے دانتوں کے کنارے سے، سیٹی کے بغیر)، جیم (زبان کے درمیان سے)، حاء (حلق کے درمیان سے صاف گرم سانس) اور خاء (حلق کے اوپری حصے سے پُر آواز)۔ اوپر موجود ۲۸ حروف کے اسٹوڈیو میں ہر حرف کی الگ مشق کریں۔',
        mouthTongueGuidance:
          'Watch your tongue tip on ث (touch the edge of the upper front teeth lightly) and listen for pure middle-throat friction on ح without scraping like خ.',
        mouthTongueGuidanceUr:
          'ثاء میں زبان کی نوک ہلکی سی اوپر کے دانتوں کے کنارے سے لگائیں، اور حاء کو خاء کی طرح خرخراہٹ دیے بغیر صاف حلق کے درمیان سے نکالیں۔',
        mouthTongueGuidanceAr:
          'أخرج طرف اللسان قليلاً مع أطراف الثنايا في الثاء، وصفِّ الحاء من وسط الحلق بلا شخير كالخاء.',
        examples: [
          {
            arabic: 'ثَ · حَ · خَ',
            translit: 'Tha · Ha (sharp) · Kha (heavy)',
            meaning: 'Distinct exits: teeth edge (ث), middle throat (ح), upper throat (خ).',
            meaningUr: 'تین اہم مخارج: ث (دانت کا کنارہ)، ح (وسطِ حلق)، خ (اوپری حلق)۔',
            meaningAr: 'مخارج متباينة: الثاء اللثوية، الحاء الوسطية، الخاء.',
            ruleTag: 'Letter Clarity',
            ruleTagUr: 'حروف کی صفائی',
            ruleTagAr: 'وضوح الحروف',
            surahRef: 'Noorani Lesson 1',
          },
          {
            arabic: 'بِسْمِ · أَحَدٌ',
            translit: 'Bismi · Aḥadun',
            meaning: 'Clean Baa closure and middle-throat Haa in short Quran words.',
            meaningUr: 'قرآنی الفاظ میں صاف باء اور واضح حاء کی مثال۔',
            meaningAr: 'وضوح الباء والحاء في كلمات قرآنية قصيرة.',
            ruleTag: 'Surah Al-Ikhlas 112:1',
            ruleTagUr: 'سورۃ الاخلاص ۱۱۲:۱',
            surahRef: 'Al-Ikhlas 112:1',
            surahId: 112,
            ayahNum: 1,
          },
        ],
        diagramType: 'alphabet',
        commonMistakes: [
          'Pronouncing ث (Thaa) like Urdu/English "s" (س).',
          'Replacing sharp middle-throat ح with soft chest هـ.',
        ],
        commonMistakesUr: [
          'ثاء (ث) کو سین (س) کی طرح سیٹی کے ساتھ پڑھ دینا۔',
          'حاء (ح) کو ہاء (ہ) بنا دینا۔',
        ],
        commonMistakesAr: [
          'نطق الثاء سيناً مهموسة بصفير.',
          'تخفيف الحاء لتنقلب هاءً من أقصى الحلق.',
        ],
        exercise: {
          title: 'Spot the Soft Interdental Letter',
          titleUr: 'زبان کی نوک والے حرف کی پہچان',
          instruction: 'Choose the letter pronounced with the tongue tip gently touching the upper front teeth.',
          instructionUr: 'وہ حرف منتخب کریں جو زبان کی نوک اوپر کے دانتوں کے سرے سے لگانے پر ادا ہوتا ہے:',
          items: [
            {
              id: 'fnd-l1-ex1',
              arabic: 'ثَ / سَ',
              prompt: 'Which letter is soft with ZERO whistling sound?',
              promptUr: 'کون سا حرف بغیر سیٹی کے نرم ادا ہوتا ہے؟',
              options: ['ث (Thaa)', 'س (Seen)', 'خ (Khaa)'],
              optionsUr: ['ث (ثاء)', 'س (سین)', 'خ (خاء)'],
              correctIndex: 0,
              explanation: 'Thaa (ث) comes from the tongue tip and upper front teeth with zero whistle.',
              explanationUr: 'ثاء زبان کی نوک اور اوپر کے دانتوں کے کنارے سے بغیر سیٹی کے نکلتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-l1-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully and select the matching letter sound.',
            promptUr: 'آڈیو غور سے سنیں اور درست حرف منتخب کریں۔',
            promptAr: 'استمع جيداً واختر الحرف المطابق للصوت.',
            listeningAudioText: 'حَا',
            options: ['ح (Haa — middle throat)', 'خ (Khaa — heavy rasp)', 'ج (Jeem)'],
            optionsUr: ['ح (وسطِ حلق کی صاف حاء)', 'خ (موٹی خاء)', 'ج (جیم)'],
            optionsAr: ['ح (من وسط الحلق)', 'خ (مفخمة)', 'ج (جيم)'],
            correctIndex: 0,
            explanation: 'Middle-throat Haa (ح) is smooth, warm, and free of rasp.',
            explanationUr: 'حلق کے درمیان سے صاف اور بغیر خرخراہٹ نکلنے والا حرف حاء (ح) ہے۔',
          },
        ],
      },
      {
        id: 'fnd-let-2',
        moduleId: 'mod-letters',
        lessonNumber: 2,
        stageId: 'stage-a',
        letterId: 'saad',
        practiceKind: 'letter',
        practiceTargets: [
          {
            arabic: 'ذَ',
            translit: 'Dha (soft teeth edge)',
            labelEn: 'Dhaal',
            labelUr: 'ذال',
            labelAr: 'ذال',
          },
          {
            arabic: 'صَ',
            translit: 'Sa (heavy whistle)',
            labelEn: 'Saad',
            labelUr: 'صاد',
            labelAr: 'صاد',
          },
          {
            arabic: 'ضَ',
            translit: 'Da (side tongue)',
            labelEn: 'Daad',
            labelUr: 'ضاد',
            labelAr: 'ضاد',
          },
          {
            arabic: 'طَ',
            translit: 'Ta (heavy)',
            labelEn: 'Taa Heavy',
            labelUr: 'طاء',
            labelAr: 'طاء',
          },
          {
            arabic: 'ظَ',
            translit: 'Dha (heavy teeth edge)',
            labelEn: 'Dhaa Heavy',
            labelUr: 'ظاء',
            labelAr: 'ظاء',
          },
        ],
        title: 'Heavy & Interdental Letters (د ذ ر ز س ش ص ض ط ظ)',
        titleUr: 'موٹے اور باریک حروف کا فرق (د ذ ر ز س ش ص ض ط ظ)',
        titleAr: 'تمييز الحروف اللثوية والمفخمة (د – ظ)',
        durationMin: 7,
        objectives: [
          'Distinguish soft ذ and heavy ظ from buzzing ز (never mix them into Urdu "z").',
          'Separate heavy ص and ط from light س and ت.',
          'Practice the unique side-tongue pressure of ض (Daad).',
        ],
        objectivesUr: [
          'ذال (ذ) اور ظاء (ظ) کو زاء (ز) سے بالکل الگ ادا کرنا۔',
          'موٹے حروف ص اور ط کو باریک س اور ت سے الگ رکھنا۔',
          'ضاد (ض) کو زبان کے کنارے اور داڑھوں کے دباؤ سے نکالنا۔',
        ],
        explanation:
          'This middle group contains the pairs most often mixed up by Urdu, English, and South Asian readers: ذ (soft, teeth-edge, no buzz) vs. ز (sharp teeth buzz) vs. ظ (heavy teeth-edge, back tongue raised); س (thin whistle) vs. ص (heavy full-mouth whistle); ت (light) vs. ط (heavy full-mouth); and د (light tip) vs. ض (side of the tongue pressing against upper molars).',
        explanationUr:
          'اس حصے میں وہ حروف شامل ہیں جن میں سب سے زیادہ الجھن ہوتی ہے: ذال (نرم، بغیر گونج) اور ظاء (موٹی، دانتوں کے کنارے سے) کو زاء (ز، سیٹی والی) سے الگ رکھیں۔ اسی طرح س کو ص سے، ت کو ط سے، اور د کو ض سے ممتاز کریں۔ ضاد زبان کے ایک یا دونوں کناروں کو اوپر کی داڑھوں سے لگانے سے ادا ہوتا ہے۔',
        mouthTongueGuidance:
          'For every heavy letter (ص ض ط ظ), raise the back of your tongue toward the soft roof while rounding space inside the mouth — do NOT pucker your lips forward.',
        mouthTongueGuidanceUr:
          'ص، ض، ط، ظ پڑھتے وقت زبان کا پچھلا حصہ تالو کی طرف اٹھائیں اور منہ اندر سے پُر رکھیں، ہونٹ آگے نہ نکالیں۔',
        examples: [
          {
            arabic: 'صِرَٰطَ · ٱلضَّآلِّينَ',
            translit: 'Ṣirāṭa · aḍ-Ḍāllīn',
            meaning: 'Heavy ص, heavy ط, and side-tongue heavy ض in Surah Al-Fatihah.',
            meaningUr: 'سورۃ الفاتحہ میں ص، ط اور ض کی عملی مثالیں۔',
            ruleTag: 'Al-Fatihah 1:6-7',
            ruleTagUr: 'سورۃ الفاتحہ ۱:۶-۷',
            surahRef: 'Al-Fatihah 1:6',
            surahId: 1,
            ayahNum: 6,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'ذَٰلِكَ · زَيْتُونِ · ظَلَمُوا',
            translit: 'Dhālika · Zaytūn · Ẓalamū',
            meaning: 'Compare soft ذ, buzzing ز, and heavy ظ clearly.',
            meaningUr: 'ذ (نرم)، ز (تیز) اور ظ (موٹا) کا واضح فرق۔',
            ruleTag: '3-Way Contrast',
            ruleTagUr: 'تین حروف کا فرق',
            surahRef: 'Noorani Practice',
          },
        ],
        diagramType: 'pairs',
        commonMistakes: [
          'Reading ذ، ض، ظ all with an identical buzzing "z" sound.',
          'Flattening ص and ط into س and ت.',
        ],
        commonMistakesUr: [
          'ذ، ض اور ظ تینوں کو اردو "ز" کی طرح پڑھ دینا۔',
          'ص اور ط کو باریک س اور ت بنا دینا۔',
        ],
        exercise: {
          title: 'Choose the Heavy Counterpart',
          titleUr: 'موٹے حرف کا انتخاب کریں',
          instruction: 'Match the light letter to its heavy full-mouth counterpart.',
          instructionUr: 'درج ذیل باریک حرف کا ہم مخرج یا قریبی موٹا حرف منتخب کریں:',
          items: [
            {
              id: 'fnd-l2-ex1',
              arabic: 'سَ / صَ',
              prompt: 'Which letter must be pronounced heavy with the back of the tongue raised?',
              promptUr: 'کون سا حرف زبان کی جڑ اٹھا کر پُر اور موٹا پڑھا جاتا ہے؟',
              options: ['ص (Saad)', 'س (Seen)', 'ث (Thaa)'],
              optionsUr: ['ص (صاد)', 'س (سین)', 'ث (ثاء)'],
              correctIndex: 0,
              explanation: 'Saad (ص) carries Isti‘la and Itbaq, giving it a deep heavy resonance.',
              explanationUr: 'صاد میں استعلاء اور اطباق دونوں پائے جاتے ہیں اس لیے یہ موٹا پڑھا جاتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-l2-q1',
            type: 'audio_listen',
            prompt: 'Listen to the Arabic sound and identify whether it is heavy Saad or light Seen.',
            promptUr: 'آڈیو سن کر بتائیں کہ یہ موٹا صاد (ص) ہے یا باریک سین (س)۔',
            listeningAudioText: 'صَا',
            options: ['ص (Heavy Saad)', 'س (Light Seen)', 'ش (Sheen)'],
            optionsUr: ['ص (موٹا صاد)', 'س (باریک سین)', 'ش (شین)'],
            correctIndex: 0,
            explanation: 'The deep back-tongue resonance marks Saad (ص).',
            explanationUr: 'بھاری اور پُر آواز صاد (ص) کی علامت ہے۔',
          },
        ],
      },
      {
        id: 'fnd-let-3',
        moduleId: 'mod-letters',
        lessonNumber: 3,
        stageId: 'stage-a',
        letterId: 'ayn',
        practiceKind: 'letter',
        practiceTargets: [
          {
            arabic: 'عَ',
            translit: '‘A (deep middle throat)',
            labelEn: 'Ayn',
            labelUr: 'عین',
            labelAr: 'عين',
          },
          {
            arabic: 'غَ',
            translit: 'Gha (heavy upper throat)',
            labelEn: 'Ghayn',
            labelUr: 'غین',
            labelAr: 'غين',
          },
          {
            arabic: 'قَ',
            translit: 'Qa (deep uvular)',
            labelEn: 'Qaaf',
            labelUr: 'قاف',
            labelAr: 'قاف',
          },
          {
            arabic: 'كَ',
            translit: 'Ka (light palate)',
            labelEn: 'Kaaf',
            labelUr: 'کاف',
            labelAr: 'كاف',
          },
          {
            arabic: 'هَ',
            translit: 'Ha (chest/bottom throat)',
            labelEn: 'Haa Soft',
            labelUr: 'ہاء',
            labelAr: 'هاء',
          },
        ],
        title: 'Throat, Uvula & Lip Letters (ع غ ف ق ك ل م ن و ه ء ي)',
        titleUr: 'حلق، قاف/کاف اور ہونٹوں کے حروف (ع سے ی تک)',
        titleAr: 'بقية الحروف: ع غ ف ق ك ل م ن و هـ ي',
        durationMin: 7,
        objectives: [
          'Distinguish middle-throat ع from open Hamza/Alif.',
          'Contrast deep heavy ق (Qaaf) cleanly against forward light ك (Kaaf).',
          'Round both lips smoothly for و and touch upper teeth to lower inner lip for ف.',
        ],
        objectivesUr: [
          'حلق کے درمیانی حرف عین (ع) کو الف/ہمزہ (ا/ء) سے واضح الگ کرنا۔',
          'موٹے قاف (ق) اور باریک کاف (ک) کا فرق پہچاننا۔',
          'فاء (ف) اور واؤ (و) کو ان کے درست لبوں کے مخارج سے ادا کرنا۔',
        ],
        explanation:
          'Complete the 28-letter Noorani foundation! Focus especially on ع (middle throat squeeze—never just "a"), غ (upper throat heavy resonance), ق (deep uvula, heavy, crisp) vs. ك (hard palate, light with soft breath), ف (upper front teeth gently touching inner lower lip—never clamp both lips), و (both lips circled forward cleanly without touching), and chest-deep ه (bottom of throat).',
        explanationUr:
          'عربی حروف کا آخری حصہ نہایت اہم ہے: عین (ع) کو حلق کے درمیان سے صاف نکالیں (صرف "ا" نہ پڑھیں)، غین (غ) کو اوپری حلق سے پُر پڑھیں، قاف (ق) زبان کی جڑ اور نرم تالو سے موٹا نکالیں جبکہ کاف (ک) تھوڑا آگے سے باریک اور ہلکے سانس کے ساتھ۔ فاء (ف) اوپر کے دانت نیچے کے ہونٹ کے اندرونی حصے پر رکھ کر نکالیں اور واؤ (و) دونوں ہونٹ گول کر کے پڑھیں۔',
        mouthTongueGuidance:
          'Practice عَ – أَ and قَ – كَ side by side in front of a mirror. Notice how ق engages the very back throat-palate without forward breath puff.',
        mouthTongueGuidanceUr:
          'عَ اور أَ، اور قَ اور كَ کو بار بار ساتھ ساتھ دہرائیں۔ قاف میں زبان کا بالکل پچھلا حصہ تالو سے لگتا ہے۔',
        examples: [
          {
            arabic: 'نَعْبُدُ · قُلْ · كُفُوًا',
            translit: 'Na‘budu · Qul · Kufuwan',
            meaning: 'Clear ع in نَعْبُدُ, heavy ق in قُلْ, light ك & clean ف in كُفُوًا.',
            meaningUr: 'نَعْبُدُ میں ع، قُلْ میں موٹا ق اور كُفُوًا میں ک و ف کی مشق۔',
            ruleTag: 'Al-Fatihah & Al-Ikhlas',
            ruleTagUr: 'قرآنی مشق',
            surahRef: 'Al-Fatihah 1:5',
            surahId: 1,
            ayahNum: 5,
          },
        ],
        diagramType: 'makharij',
        commonMistakes: [
          'Dropping ع into a plain vowel (saying "Nābudu" instead of "Na‘budu").',
          'Mixing deep ق and light ك.',
        ],
        commonMistakesUr: [
          'عین کو الف/ہمزہ بنا دینا (مثلاً اَلیہِمْ یا نَابُدُ پڑھنا)۔',
          'قاف کو باریک کاف کی طرح پڑھ دینا۔',
        ],
        exercise: {
          title: 'Deep Qaaf vs. Light Kaaf',
          titleUr: 'قاف اور کاف کا فرق',
          instruction: 'Pick the word starting with heavy uvular Qaaf.',
          instructionUr: 'موٹے قاف (ق) سے شروع ہونے والا لفظ منتخب کریں:',
          items: [
            {
              id: 'fnd-l3-ex1',
              arabic: 'قُلْ / كُلْ',
              prompt: 'Which word starts with deep heavy Qaaf (meaning "Say")?',
              promptUr: 'کون سا لفظ موٹے قاف سے شروع ہوتا ہے؟',
              options: ['قُلْ (Qul)', 'كُلْ (Kul)', 'فُلْ (Ful)'],
              optionsUr: ['قُلْ (موٹا قاف)', 'كُلْ (باریک کاف)', 'فُلْ'],
              correctIndex: 0,
              explanation: 'قُلْ means "Say"; confusing ق with ك turns it into كُلْ ("Eat") — a meaning-changing mistake!',
              explanationUr: 'قُلْ کے معنی "کہہ دو" ہیں، جبکہ کُلْ کے معنی "کھاؤ" ہیں۔ فرق نہ کرنے سے معنی بدل جاتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-l3-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully: is the sound middle-throat Ayn (ع) or deep Hamza (أ)?',
            promptUr: 'آڈیو سن کر پہچانیں کہ یہ عین (ع) کی آواز ہے یا ہمزہ (أ) کی۔',
            listeningAudioText: 'عَا',
            options: ['ع (Ayn — middle throat)', 'أ (Hamza — bottom throat)', 'غ (Ghayn)'],
            optionsUr: ['ع (عین — وسطِ حلق)', 'أ (ہمزہ)', 'غ (غین)'],
            correctIndex: 0,
            explanation: 'Ayn (ع) has a rich, warm middle-throat resonance.',
            explanationUr: 'حلق کے درمیان سے نکلنے والی گہری آواز عین (ع) ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'fnd-let-t1',
        type: 'mcq',
        prompt: 'Which set of 7 letters is ALWAYS heavy (Isti‘la) in Arabic?',
        promptUr: 'کون سے ۷ حروفِ مستعلیہ ہمیشہ موٹے (پُر) پڑھے جاتے ہیں؟',
        options: ['خ ص ض غ ط ق ظ', 'ت ث ج د ز س ش', 'ب م ن ل ر و ي'],
        optionsUr: ['خ ص ض غ ط ق ظ', 'ت ث ج د ز س ش', 'ب م ن ل ر و ی'],
        correctIndex: 0,
        explanation: 'The 7 letters خ ص ض غ ط ق ظ are summarized in خُصَّ ضَغْطٍ قِظْ.',
        explanationUr: 'حروفِ مستعلیہ ۷ ہیں: خ ص ض غ ط ق ظ۔',
      },
    ],
  },

  // =========================================================================
  // BEGINNER UNIT 2: LETTER FORMS & JOINING
  // =========================================================================
  {
    id: 'mod-forms',
    moduleNumber: 2,
    levelId: 'beginner',
    stageId: 'stage-a',
    title: 'Letter Forms & Joining in Quran Words',
    titleUr: 'باب ۲: حروف کی شکلیں اور جوڑنا (مرکبات)',
    titleAr: 'الوحدة ٢: أشكال الحروف ووصلها في الكلمات',
    summary:
      'Recognize how each letter looks at the beginning, middle, and end of a word, plus the 6 non-connecting letters (ا د ذ ر ز و).',
    summaryUr:
      'حروف کی ابتدائی، درمیانی اور آخری شکلوں کی پہچان، اور ۶ غیر متصل حروف (ا د ذ ر ز و) کا اصول۔',
    summaryAr:
      'التعرف على شكل الحرف في أول الكلمة ووسطها وآخرها والحروف الستة التي لا تتصل بما بعدها.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-frm-1',
        moduleId: 'mod-forms',
        lessonNumber: 1,
        stageId: 'stage-a',
        practiceKind: 'word',
        practiceTargets: [
          {
            arabic: 'بَسَطَ',
            translit: 'Ba-sa-ṭa',
            labelEn: 'Connected letters',
            labelUr: 'جڑے حروف',
            labelAr: 'حروف متصلة',
          },
          {
            arabic: 'يَكْتُبُ',
            translit: 'Yak-tu-bu',
            labelEn: 'Initial/Medial/Final forms',
            labelUr: 'ابتدائی، درمیانی، آخری شکل',
            labelAr: 'أول ووسط وآخر الكلمة',
          },
        ],
        title: 'Beginning, Middle, End & Non-Connecting Letters',
        titleUr: 'ابتدائی، درمیانی، آخری شکلیں اور نہ جڑنے والے ۶ حروف',
        titleAr: 'أشكال الحرف والستة حروف المنفصلة',
        durationMin: 6,
        objectives: [
          'Identify letters by their dot counts and base shapes inside connected Arabic words.',
          'Remember the 6 letters that NEVER join the letter after them: ا د ذ ر ز و.',
        ],
        objectivesUr: [
          'جڑے ہوئے الفاظ میں نقطوں اور بنیادی شکل سے حروف پہچاننا۔',
          'ان ۶ حروف کو یاد رکھنا جو اپنے بعد والے حرف سے نہیں جڑتے: ا د ذ ر ز و۔',
        ],
        explanation:
          'When Arabic letters join to form Quranic words, most letters keep their signature dots while trimming their tails: 1 dot below = ب, 2 dots above = ت, 3 dots above = ث, 1 dot below = ج, 1 dot above = ن, 2 dots below = ي. Six special letters NEVER connect to the letter coming AFTER them (on the left): ا، د، ذ، ر، ز، و (plus Hamza ء). Knowing this stops beginners from confusing د with ل or ر with ن.',
        explanationUr:
          'عربی الفاظ بناتے وقت اکثر حروف کا دُم نما حصہ ہٹ جاتا ہے لیکن ان کے نقطے وہی رہتے ہیں: ایک نقطہ نیچے (ب)، دو نقطے اوپر (ت)، تین نقطے اوپر (ث)، ایک نقطہ اوپر (ن)، دو نقطے نیچے (ی)۔ چھ حروف اپنے بعد (بائیں طرف) آنے والے حرف سے کبھی نہیں جڑتے: ا، د، ذ، ر، ز، و۔ اس سے د/ل اور ر/ن کے درمیان غلطی نہیں ہوتی۔',
        mouthTongueGuidance:
          'Look first at the dots (above vs. below, 1 vs. 2 vs. 3) and notice where a word breaks cleanly after ا د ذ ر ز و.',
        mouthTongueGuidanceUr:
          'پہلے نقطوں کی تعداد اور جگہ (اوپر یا نیچے) دیکھیں، اور جہاں ا د ذ ر ز و آئیں وہاں لفظ کا ٹوٹنا پہچانیں۔',
        examples: [
          {
            arabic: 'كُتِبَ · بَيْتِ · رَسُولُ',
            translit: 'Kutiba · Bayti · Rasūlu',
            meaning: 'Notice how ك changes shape when joined, and how ر/و break on the left.',
            meaningUr: 'دیکھیں ک کی شکل کیسے بدلتی ہے اور ر/و اپنے بعد والے حرف سے نہیں جڑتے۔',
            ruleTag: 'Joined Shapes',
            ruleTagUr: 'جڑی شکلیں',
            surahRef: 'Noorani Lesson 2',
          },
        ],
        diagramType: 'alphabet',
        commonMistakes: [
          'Confusing medial ن (1 dot above) with ب (1 dot below) or ت (2 dots above) with ي (2 dots below).',
          'Misreading non-connected ر or د as connected ل.',
        ],
        commonMistakesUr: [
          'درمیانی ن، ب، ت اور ی کے نقطوں میں الجھ جانا۔',
          'ر یا د کو لام سمجھ کر ملا دینا۔',
        ],
        exercise: {
          title: 'Decode the Joined Word',
          titleUr: 'مرکب لفظ کے حروف الگ کریں',
          instruction: 'Identify the exact sequence of letters inside the joined Quran word.',
          instructionUr: 'جڑے ہوئے لفظ میں حروف کی درست ترتیب منتخب کریں:',
          items: [
            {
              id: 'fnd-frm-ex1',
              arabic: 'نَعْبُدُ',
              prompt: 'Which letters make up نَعْبُدُ in order from right to left?',
              promptUr: 'لفظ نَعْبُدُ میں دائیں سے بائیں کون سے حروف شامل ہیں؟',
              options: ['ن + ع + ب + د', 'ب + غ + ن + ر', 'ت + ع + ي + د'],
              optionsUr: ['ن + ع + ب + د', 'ب + غ + ن + ر', 'ت + ع + ي + د'],
              correctIndex: 0,
              explanation: '1 dot above = ن, middle loop = ع, 1 dot below = ب, non-connecting end = د.',
              explanationUr: 'اوپر ایک نقطہ (ن)، درمیان میں ع، نیچے ایک نقطہ (ب)، آخر میں دال (د)۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-frm-q1',
            type: 'letter_select',
            prompt: 'Which set of 6 letters NEVER connects to the letter that follows it?',
            promptUr: 'کون سے ۶ حروف اپنے بعد آنے والے حرف سے کبھی نہیں جڑتے؟',
            options: ['ا د ذ ر ز و', 'ب ت ث ج ح خ', 'س ش ص ض ط ظ'],
            optionsUr: ['ا د ذ ر ز و', 'ب ت ث ج ح خ', 'س ش ص ض ط ظ'],
            correctIndex: 0,
            explanation: 'Only Alif, Daal, Dhaal, Raa, Zaay, and Waaw stay disconnected on their left side.',
            explanationUr: 'صرف ا، د، ذ، ر، ز، و اپنے بائیں طرف نہیں جڑتے۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },

  // =========================================================================
  // BEGINNER UNIT 3: HARAKAT — SEPARATE INTERACTIVE LESSONS FOR EACH VOWEL
  // =========================================================================
  {
    id: 'mod-harakat',
    moduleNumber: 3,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Short Vowels: Fatha, Kasra & Damma',
    titleUr: 'باب ۳: حرکات (زبر، زیر، پیش کے الگ الگ اسباق)',
    titleAr: 'الوحدة ٣: الحركات القصيرة (الفتحة والكسرة والضمة)',
    summary:
      'Master each short vowel individually (1-beat crisp sound without dragging): dedicated lessons for Fatha (Zabar), Kasra (Zer), and Damma (Pesh).',
    summaryUr:
      'ہر حرکت کو الگ الگ سبق میں سیکھیں (بغیر کھینچے ۱ حرکت کی صاف ادائیگی): زبر، زیر اور پیش۔',
    summaryAr:
      'إتقان كل حركة قصيرة في درس مستقل بزمن حركة واحدة دون تمطيط: الفتحة ثم الكسرة ثم الضمة.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-har-1',
        moduleId: 'mod-harakat',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'harakah',
        practiceTargets: [
          { arabic: 'بَ', translit: 'Ba', labelEn: 'Baa Fatha', labelUr: 'ب زبر بَ', labelAr: 'باء مفتوحة' },
          { arabic: 'تَ', translit: 'Ta', labelEn: 'Taa Fatha', labelUr: 'ت زبر تَ', labelAr: 'تاء مفتوحة' },
          { arabic: 'قَ', translit: 'Qa (heavy)', labelEn: 'Qaaf Fatha', labelUr: 'ق زبر قَ', labelAr: 'قاف مفتوحة' },
          { arabic: 'كَتَبَ', translit: 'Ka-ta-ba', labelEn: '3-Fatha word', labelUr: 'كَتَبَ (تین زبر)', labelAr: 'كلمة بالفتح' },
        ],
        title: 'Fatha / Zabar (ـَ) — Clear Open Short Vowel',
        titleUr: 'سبق ۱: فتحہ / زبر (ـَ) کی درست ادائیگی',
        titleAr: 'الدرس ١: الفتحة (ـَ)',
        durationMin: 5,
        objectives: [
          'Open the mouth naturally upward for 1 crisp beat on Fatha (ـَ).',
          'Never stretch Fatha into a 2-count Alif (reading كَتَبَ as كَاتَبَا).',
        ],
        objectivesUr: [
          'زبر (ـَ) کو بغیر کھینچے ۱ حرکت میں صاف ادا کرنا۔',
          'زبر کو لمبا کر کے الفِ مدّہ نہ بنانا۔',
        ],
        explanation:
          'Fatha (Zabar ـَ) is a small slanted line placed ABOVE a letter. Open your mouth vertically at a relaxed natural width for exactly 1 short beat: بَ (Ba), تَ (Ta), سَ (Sa), خَلَقَ (Kha-la-qa). Avoid tilting the sound into "eh" or "uh", and stop promptly after 1 count so it never turns into an extra Alif!',
        explanationUr:
          'فتحہ (زبر ـَ) حرف کے اوپر ترچھی لکیر ہوتی ہے۔ اسے پڑھتے وقت منہ کو سیدھا اوپر کھولیں اور بالکل ۱ مختصر حرکت میں بغیر جھٹکے یا کھینچے پڑھیں: بَ، تَ، خَلَقَ۔ زبر کو اتنا لمبا نہ کریں کہ الف بن جائے۔',
        mouthTongueGuidance:
          'Keep the mouth open comfortably vertically (not sideways smile, not rounded lips) and snap cleanly after 1 beat.',
        mouthTongueGuidanceUr:
          'ہونٹ گول یا لمبے کیے بغیر منہ سیدھا کھول کر ۱ حرکت میں صاف زبر ادا کریں۔',
        examples: [
          {
            arabic: 'خَلَقَ · ذَكَرَ · وَجَدَ',
            translit: 'Kha-la-qa · Dha-ka-ra · Wa-ja-da',
            meaning: 'Three-letter Quranic verbs where every letter carries a crisp 1-beat Fatha.',
            meaningUr: 'تین زبر والے قرآنی الفاظ جن میں ہر حرف ۱ حرکت پر ہے:',
            ruleTag: 'Fatha (1 Beat)',
            ruleTagUr: 'زبر (۱ حرکت)',
            surahRef: 'Noorani Lesson 4A',
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Dragging a short Fatha into 2 beats ("Kaa-taa-baa" instead of "Ka-ta-ba").',
          'Adding a nasal hum or heavy "o" tilt on light Fatha letters.',
        ],
        commonMistakesUr: [
          'زبر کو کھینچ کر الف بنا دینا (كَتَبَ کو کاتابا پڑھنا)۔',
          'باریک حروف کے زبر کو موٹا یا آواز کو ناک میں لے جانا۔',
        ],
        exercise: {
          title: 'Fatha Timing Check',
          titleUr: 'زبر کی مقدار کی مشق',
          instruction: 'Select the correct rule for reading خَلَقَ.',
          instructionUr: 'خَلَقَ پڑھنے کا درست طریقہ منتخب کریں:',
          items: [
            {
              id: 'fnd-har1-ex1',
              arabic: 'خَلَقَ',
              prompt: 'How long should each Fatha in خَلَقَ be held?',
              promptUr: 'خَلَقَ میں ہر زبر کو کتنا کھینچا جائے گا؟',
              options: ['Exactly 1 crisp short beat each', '2–3 beats each', 'Pause after the first letter'],
              optionsUr: ['ہر زبر بالکل ۱ مختصر حرکت (بغیر کھینچے)', '۲ سے ۳ حرکات', 'پہلے حرف پر رک جائیں'],
              correctIndex: 0,
              explanation: 'Every Fatha is strictly 1 short beat; খ (heavy), ل (light), ق (heavy).',
              explanationUr: 'ہر زبر ۱ حرکت ہے؛ خ اور ق موٹے جبکہ درمیان میں ل باریک رہے گا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-har1-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully: is the recorded word short Fatha كَتَبَ or long Alif كَاتَبَ?',
            promptUr: 'آڈیو سن کر بتائیں کہ یہ مختصر زبر (كَتَبَ) ہے یا لمبا الف (كَاتَبَ)؟',
            listeningAudioText: 'كَتَبَ',
            options: ['كَتَبَ (Short Fatha — 1 beat)', 'كَاتَبَ (Long Alif Madd)', 'كُتِبَ (Damma + Kasra)'],
            optionsUr: ['كَتَبَ (مختصر زبر)', 'كَاتَبَ (لمبا الف)', 'كُتِبَ (پیش اور زیر)'],
            correctIndex: 0,
            explanation: 'All three syllables are brisk and equal (1 beat each): Ka-ta-ba.',
            explanationUr: 'تینوں حروف کی حرکات مختصر اور برابر ہیں: کَ تَ بَ۔',
          },
        ],
      },
      {
        id: 'fnd-har-2',
        moduleId: 'mod-harakat',
        lessonNumber: 2,
        stageId: 'stage-b',
        practiceKind: 'harakah',
        practiceTargets: [
          { arabic: 'بِ', translit: 'Bi', labelEn: 'Baa Kasra', labelUr: 'ب زیر بِ', labelAr: 'باء مكسورة' },
          { arabic: 'بِسْمِ', translit: 'Bis-mi', labelEn: 'Bismi', labelUr: 'بِسْمِ', labelAr: 'بِسْمِ' },
          { arabic: 'إِبِلِ', translit: 'I-bi-li', labelEn: '3-Kasra practice', labelUr: 'تین زیر کی مشق', labelAr: 'كلمات بالكسر' },
        ],
        title: 'Kasra / Zer (ـِ) — Pure Lower-Jaw Vowel',
        titleUr: 'سبق ۲: کسرہ / زیر (ـِ) کی خالص ادائیگی',
        titleAr: 'الدرس ٢: الكسرة (ـِ)',
        durationMin: 5,
        objectives: [
          'Drop the lower jaw cleanly to produce a pure crisp "i" sound (never flat Urdu "e").',
          'Avoid dragging Kasra into Yaa Madd ("bi" vs "bee").',
        ],
        objectivesUr: [
          'نچلا جبڑا تھوڑا نیچے کر کے خالص زیر "بِ" نکالنا (مجہول "بے" نہ پڑھنا)۔',
          'زیر کو کھینچ کر یائے مدّہ نہ بنانا۔',
        ],
        explanation:
          'Kasra (Zer ـِ) is a small slanted line BELOW a letter. Drop your lower jaw slightly to create a crisp 1-beat "i" vowel: بِ (Bi, like "bit"), سِ (Si), رِ (Ri). Never flatten Kasra into "be/se" (Majhool), and never stretch it into "bee" (2 counts).',
        explanationUr:
          'کسرہ (زیر ـِ) حرف کے نیچے ترچھی لکیر ہوتی ہے۔ اسے ادا کرتے وقت نچلا جبڑا ہلکا سا نیچے کریں اور خالص "بِ" پڑھیں — اردو کی "بے" یا "بِی" کی طرح لمبا نہ کریں۔ ہر زیر کی مقدار ۱ حرکت ہے۔',
        mouthTongueGuidance:
          'Think of crisp "Bi-smi" — lower jaw relaxes downward slightly with zero sideways cheek pull.',
        mouthTongueGuidanceUr:
          'بِسْمِ کی طرح نچلے جبڑے کو ہلکا سا نیچے رکھ کر ۱ حرکت میں صاف زیر نکالیں۔',
        examples: [
          {
            arabic: 'بِسْمِ · حَمِدَ · شَرِبَ',
            translit: 'Bismi · Ḥa-mi-da · Sha-ri-ba',
            meaning: 'Clean 1-beat Kasra in familiar Quranic words.',
            meaningUr: 'قرآنی الفاظ میں خالص ۱ حرکت زیر کی مثالیں۔',
            ruleTag: 'Kasra (1 Beat)',
            ruleTagUr: 'زیر (۱ حرکت)',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Pronouncing بِسْمِ like "Besm" (Majhool flat vowel).',
          'Stretching بِ into "Bee" (adding Yaa Madd).',
        ],
        commonMistakesUr: [
          'بِسْمِ کو "بیسم" یا مجہول "بے" پڑھ دینا۔',
          'زیر کو لمبا کر کے یائے مدہ بنا دینا۔',
        ],
        exercise: {
          title: 'Pure Kasra Check',
          titleUr: 'خالص زیر کی پہچان',
          instruction: 'Choose the mistake to avoid when reading بِسْمِ.',
          instructionUr: 'بِسْمِ پڑھتے وقت کس غلطی سے بچنا ضروری ہے؟',
          items: [
            {
              id: 'fnd-har2-ex1',
              arabic: 'بِسْمِ',
              prompt: 'How should the Kasra on ب and م in بِسْمِ sound?',
              promptUr: 'بِسْمِ میں باء اور میم کا زیر کیسا ہونا چاہیے؟',
              options: [
                'Crisp, lowered-jaw 1-beat "Bi" and "mi" — never "Be/me" or "Bee"',
                'Stretched 2 beats',
                'Rounded with both lips',
              ],
              optionsUr: [
                'خالص اور مختصر "بِ" اور "مِ" — نہ لمبا اور نہ مجہول "بے"',
                '۲ حرکات کھینچ کر',
                'ہونٹ گول کر کے',
              ],
              correctIndex: 0,
              explanation: 'Both Kasras are clean 1-beat vowels.',
              explanationUr: 'دونوں زیر بالکل خالص اور ۱ حرکت کے برابر ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-har2-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully and identify the middle vowel in حَمِدَ.',
            promptUr: 'آڈیو سن کر پہچانیں کہ درمیان والے حرف (م) پر کون سی حرکت ہے؟',
            listeningAudioText: 'حَمِدَ',
            options: ['Kasra (حَمِدَ — Ha-mi-da)', 'Fatha (حَمَدَ)', 'Damma (حَمُدَ)'],
            optionsUr: ['زیر (حَمِدَ)', 'زبر (حَمَدَ)', 'پیش (حَمُدَ)'],
            correctIndex: 0,
            explanation: 'Meem carries a clean 1-beat Kasra: Ha-mi-da.',
            explanationUr: 'میم کے نیچے خالص زیر ہے: حَ مِ دَ۔',
          },
        ],
      },
      {
        id: 'fnd-har-3',
        moduleId: 'mod-harakat',
        lessonNumber: 3,
        stageId: 'stage-b',
        practiceKind: 'harakah',
        practiceTargets: [
          { arabic: 'بُ', translit: 'Bu', labelEn: 'Baa Damma', labelUr: 'ب پیش بُ', labelAr: 'باء مضمومة' },
          { arabic: 'قُلْ', translit: 'Qul', labelEn: 'Qul', labelUr: 'قُلْ', labelAr: 'قُلْ' },
          { arabic: 'كُتُبُ', translit: 'Ku-tu-bu', labelEn: '3-Damma word', labelUr: 'کُتُبُ (تین پیش)', labelAr: 'كلمة بالضم' },
        ],
        title: 'Damma / Pesh (ـُ) — Complete Lip Rounding',
        titleUr: 'سبق ۳: ضمہ / پیش (ـُ) — مکمل ہونٹ گول کرنا',
        titleAr: 'الدرس ٣: الضمة (ـُ)',
        durationMin: 5,
        objectives: [
          'Circle both lips completely forward for a pure 1-beat "u" sound (never flat "o").',
          'Return lips smoothly if the next letter has Fatha or Kasra.',
        ],
        objectivesUr: [
          'ہونٹوں کو مکمل گول کر کے خالص ۱ حرکت پیش "بُ" ادا کرنا (مجہول "بو" یا "قُل" کو "قول" نہ بنانا)۔',
          'اگلے حرف کے زبر یا زیر کے لیے ہونٹ فوراً معمول پر لانا۔',
        ],
        explanation:
          'Damma (Pesh ـُ) is a small loop-like curl placed ABOVE a letter. Bring both lips into a complete circle (without squeezing shut) to produce a pure 1-beat "u" sound (as in "put"): بُ (Bu), قُلْ (Qul), هُوَ (Huwa), كُفُوًا (Ku-fu-wan). Never flatten the lips into "ko/qo" (Majhool), and do not stretch 1 beat into 2.',
        explanationUr:
          'ضمہ (پیش ـُ) حرف کے اوپر چھوٹی واؤ کی شکل کی علامت ہے۔ اسے پڑھنے کے لیے دونوں ہونٹ مکمل گول کریں تاکہ خالص "بُ" یا "قُلْ" کی آواز نکلے۔ اگر ہونٹ گول نہ ہوں تو اردو کی مجہول "قول" یا "کو" جیسی آواز بن جاتی ہے جو غلط ہے۔ پیش کو بھی صرف ۱ حرکت پڑھیں۔',
        mouthTongueGuidance:
          'Round both lips fully like blowing a tiny bubble for every Damma, then relax right away on the next Fatha/Kasra.',
        mouthTongueGuidanceUr:
          'ہر پیش پر ہونٹ مکمل گول کریں اور اگر اگلے حرف پر زبر یا زیر ہو تو فوراً ہونٹ کھول لیں۔',
        examples: [
          {
            arabic: 'قُلْ هُوَ · كُفُوًا · خُلِقَ',
            translit: 'Qul huwa · Kufuwan · Khuliqa',
            meaning: 'Pure rounded Damma followed by crisp Fatha or Kasra.',
            meaningUr: 'صاف گول پیش کے ساتھ زبر اور زیر کا توازن۔',
            ruleTag: 'Damma (1 Beat)',
            ruleTagUr: 'پیش (۱ حرکت)',
            surahRef: 'Al-Ikhlas 112:1,4',
            surahId: 112,
            ayahNum: 1,
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Leaving lips flat so قُلْ sounds like "Qol" or كُفُوًا sounds like "Kofo".',
          'Keeping lips rounded during the next Fatha letter (e.g. وَ).',
        ],
        commonMistakesUr: [
          'ہونٹ گول نہ کرنے کی وجہ سے قُلْ کو "قول" یا ہُوَ کو "ہو" پڑھ دینا۔',
          'پیش کے بعد آنے والے زبر پر بھی ہونٹ گول رکھنا۔',
        ],
        exercise: {
          title: 'Lip Position for Damma',
          titleUr: 'پیش میں ہونٹوں کی حالت',
          instruction: 'Choose the right mouth posture for Damma (ـُ).',
          instructionUr: 'ضمہ (پیش) ادا کرنے کا درست طریقہ منتخب کریں:',
          items: [
            {
              id: 'fnd-har3-ex1',
              arabic: 'قُلْ هُوَ',
              prompt: 'How must the lips be shaped on قُ and هُ?',
              promptUr: 'قُ اور هُ پر ہونٹ کیسے ہونے چاہئیں؟',
              options: [
                'Clearly rounded into a small circle for 1 short beat each',
                'Wide open flat smile',
                'Stretched for 2 beats',
              ],
              optionsUr: [
                'ہر پیش پر ۱ حرکت کے لیے مکمل گول',
                'چپٹے اور پھیلے ہوئے',
                '۲ حرکات تک کھینچ کر',
              ],
              correctIndex: 0,
              explanation: 'Full lip rounding creates authentic Arabic Damma.',
              explanationUr: 'مکمل ہونٹ گول کرنے سے ہی خالص عربی پیش ادا ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-har3-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully: which vowel pattern do you hear?',
            promptUr: 'آڈیو غور سے سنیں اور درست حرکات والا لفظ منتخب کریں:',
            listeningAudioText: 'خُلِقَ',
            options: ['خُلِقَ (Damma + Kasra + Fatha)', 'خَلَقَ (Three Fathas)', 'خِلْقَ'],
            optionsUr: ['خُلِقَ (پیش + زیر + زبر)', 'خَلَقَ (تین زبر)', 'خِلْقَ'],
            correctIndex: 0,
            explanation: 'Notice rounded Khu, crisp li, open qa: خُلِقَ.',
            explanationUr: 'پہلے خ پر گول پیش، پھر ل کے نیچے زیر اور ق پر زبر: خُلِقَ۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'fnd-har-t1',
        type: 'mcq',
        prompt: 'What is the golden rule shared by Fatha, Kasra, and Damma?',
        promptUr: 'زبر، زیر اور پیش تینوں کا مشترکہ بنیادی اصول کیا ہے؟',
        options: [
          'Hold each cleanly for 1 brisk beat without stretching into a Madd letter',
          'Stretch every vowel for 2–4 beats',
          'Only pronounce the last vowel of a word',
        ],
        optionsUr: [
          'ہر حرکت کو بغیر کھینچے صاف ۱ حرکت میں ادا کرنا',
          'ہر حرکت کو ۲ تا ۴ حرکات کھینچنا',
          'صرف آخری حرف کی حرکت پڑھنا',
        ],
        correctIndex: 0,
        explanation: 'All three short vowels take 1 beat and differ purely in jaw/lip posture.',
        explanationUr: 'تینوں حرکات ۱ حرکت کی ہیں اور کھینچے بغیر ادا ہوتی ہیں۔',
      },
    ],
  },

  // =========================================================================
  // BEGINNER UNIT 4: TANWEEN
  // =========================================================================
  {
    id: 'mod-tanween',
    moduleNumber: 4,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Tanween (Double Vowels: ـً ـٍ ـٌ)',
    titleUr: 'باب ۴: تنوین (دو زبر، دو زیر، دو پیش)',
    titleAr: 'الوحدة ٤: التنوين (الفتحتان والكسرتان والضمتان)',
    summary:
      'Learn how doubling Fatha, Kasra, or Damma adds a clean hidden Noon Sakinah sound at the end of nouns.',
    summaryUr:
      'دو زبر، دو زیر اور دو پیش کی پہچان اور ان کے آخر میں آنے والی نون ساکن کی آواز کی مشق۔',
    summaryAr:
      'إدراك نون التنوين الساكنة المنطوقة غير المكتوبة في الفتحتين والكسرتين والضمتين.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-tan-1',
        moduleId: 'mod-tanween',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'tanween',
        practiceTargets: [
          { arabic: 'بً', translit: 'Ban', labelEn: 'Fathatayn', labelUr: 'دو زبر (بً)', labelAr: 'فتحتان' },
          { arabic: 'بٍ', translit: 'Bin', labelEn: 'Kasratayn', labelUr: 'دو زیر (بٍ)', labelAr: 'كسرتان' },
          { arabic: 'بٌ', translit: 'Bun', labelEn: 'Dammatayn', labelUr: 'دو پیش (بٌ)', labelAr: 'ضمتان' },
          { arabic: 'أَحَدٌ', translit: 'A-ḥa-dun', labelEn: 'Ahadun', labelUr: 'أَحَدٌ', labelAr: 'أَحَدٌ' },
        ],
        title: 'Double Fatha, Double Kasra & Double Damma',
        titleUr: 'دو زبر (ـً)، دو زیر (ـٍ) اور دو پیش (ـٌ) کی پہچان و مشق',
        titleAr: 'الفتحتان والكسرتان والضمتان',
        durationMin: 6,
        objectives: [
          'Read Fathatayn (-an), Kasratayn (-in), and Dammatayn (-un) cleanly.',
          'Understand that Tanween sounds like ending the vowel with a crisp Noon Sakinah (نْ).',
        ],
        objectivesUr: [
          'دو زبر (-ان)، دو زیر (-اِن) اور دو پیش (-اُن) کو صاف پڑھنا۔',
          'سمجھنا کہ تنوین دراصل حرکت کے آخر میں نون ساکن (نْ) کی آواز دیتی ہے۔',
        ],
        explanation:
          'When any short vowel sign is doubled at the end of a noun, it is called Tanween: Double Fatha (ـً) sounds like "-an" (بً = ban), Double Kasra (ـٍ) sounds like "-in" (بٍ = bin), and Double Damma (ـٌ) sounds like "-un" (بٌ = bun). You hear a Noon Sakinah (نْ) sound even though no letter ن is written!',
        explanationUr:
          'جب کسی اسم کے آخر میں حرکت دوہری ہو جائے تو اسے تنوین کہتے ہیں: دو زبر (بً = بَنْ)، دو زیر (بٍ = بِنْ)، دو پیش (بٌ = بُنْ)۔ تنوین میں بولنے میں آخر میں نون ساکن (نْ) کی آواز آتی ہے اگرچہ لکھنے میں نون نہیں ہوتا۔',
        mouthTongueGuidance:
          'Finish each short vowel cleanly by tapping the tongue tip to the upper gum ridge for the "-n" sound—do not stretch a long nasal hum unless a rule ahead requires it.',
        mouthTongueGuidanceUr:
          'پہلے زبر/زیر/پیش صاف ادا کریں پھر آخر میں زبان کی نوک اوپر کے مسوڑھوں سے لگا کر صاف "نْ" نکالیں۔',
        examples: [
          {
            arabic: 'أَحَدٌ · سَمِيعًا · لَهَبٍ',
            translit: 'Aḥadun · Samī‘an · Lahabin',
            meaning: 'Double Damma (-un), Double Fatha (-an), Double Kasra (-in).',
            meaningUr: 'دو پیش (أَحَدٌ)، دو زبر (سَمِيعًا)، دو زیر (لَهَبٍ) کی قرآنی مثالیں۔',
            ruleTag: 'Tanween Basics',
            ruleTagUr: 'تنوین کی مثالیں',
            surahRef: 'Noorani Lesson 5',
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Mixing up Fathatayn (-an) with plain Fatha (-a) or stretching it into "-aan".',
          'Forgetting to round the lips on Dammatayn (-un) before pronouncing the "n".',
        ],
        commonMistakesUr: [
          'دو زبر (ـً) کو لمبا الف سمجھ کر پڑھ دینا یا نون کی آواز کھا جانا۔',
          'دو پیش میں ہونٹ گول کیے بغیر مجہول "اُون/اون" پڑھ دینا۔',
        ],
        exercise: {
          title: 'Match the Tanween Ending',
          titleUr: 'تنوین کی درست آواز پہچانیں',
          instruction: 'Choose the accurate pronunciation for كِتَابٍ.',
          instructionUr: 'لفظ كِتَابٍ کا درست تلفظ منتخب کریں:',
          items: [
            {
              id: 'fnd-tan-ex1',
              arabic: 'كِتَابٍ',
              prompt: 'How does كِتَابٍ end when read continuously?',
              promptUr: 'ملا کر پڑھنے میں كِتَابٍ کی آخری آواز کیا ہوگی؟',
              options: ['Ki-tā-bin (Kasratayn "-in")', 'Ki-tā-ban', 'Ki-tā-bun'],
              optionsUr: ['کِ تَا بِنْ (دو زیر)', 'کِ تَا بَنْ', 'کِ تَا بُنْ'],
              correctIndex: 0,
              explanation: 'Two lines underneath Baa indicate Kasratayn (-in).',
              explanationUr: 'باء کے نیچے دو لکیریں دو زیر (بِنْ) کی علامت ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-tan-q1',
            type: 'audio_listen',
            prompt: 'Listen carefully: which Tanween do you hear at the end?',
            promptUr: 'آڈیو سنیں اور بتائیں آخر میں کون سی تنوین ہے؟',
            listeningAudioText: 'عَلِيمٌ',
            options: ['عَلِيمٌ (Dammatayn -un)', 'عَلِيمًا (Fathatayn -an)', 'عَلِيمٍ (Kasratayn -in)'],
            optionsUr: ['عَلِيمٌ (دو پیش)', 'عَلِيمًا (دو زبر)', 'عَلِيمٍ (دو زیر)'],
            correctIndex: 0,
            explanation: 'Rounded "-mun" at the end signals Dammatayn.',
            explanationUr: 'آخر میں پیش اور نون کی آواز (مُنْ) دو پیش کی نشانی ہے۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },

  // =========================================================================
  // BEGINNER UNIT 5: SUKOON (JAZM)
  // =========================================================================
  {
    id: 'mod-sukoon',
    moduleNumber: 5,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Sukoon / Jazm (ـْ Resting Consonants)',
    titleUr: 'باب ۵: سکون / جزم (ـْ ساکن حرف پڑھنے کا طریقہ)',
    titleAr: 'الوحدة ٥: السكون (الجزم)',
    summary:
      'Learn how to join a vowelized letter smoothly onto a resting consonant (Sukoon) without bouncing or adding phantom vowels.',
    summaryUr:
      'متحرک حرف کو ساکن حرف (جزم) سے ملا کر بغیر کسی اضافی حرکت یا جھٹکے کے درست پڑھنا سیکھیں۔',
    summaryAr:
      'وصل الحرف المتحرك بالساكن بوضوح دون إضافة حركة زائدة أو قلقلة في غير حروفها.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-suk-1',
        moduleId: 'mod-sukoon',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'sukoon',
        practiceTargets: [
          { arabic: 'أَبْ', translit: 'Ab', labelEn: 'Fatha + Baa Sakinah', labelUr: 'أَبْ', labelAr: 'أَبْ' },
          { arabic: 'مِنْ', translit: 'Min', labelEn: 'Min', labelUr: 'مِنْ', labelAr: 'مِنْ' },
          { arabic: 'قُلْ', translit: 'Qul', labelEn: 'Qul', labelUr: 'قُلْ', labelAr: 'قُلْ' },
          { arabic: 'لَمْ يَلِدْ', translit: 'Lam yalid', labelEn: 'Lam yalid', labelUr: 'لَمْ يَلِدْ', labelAr: 'لَمْ يَلِدْ' },
        ],
        title: 'Reading Sukoon Cleanly Without Phantom Vowels',
        titleUr: 'ساکن حرف کو اضافی حرکت اور بے جا جھٹکے کے بغیر پڑھنا',
        titleAr: 'نطق الحرف الساكن بلا تحريك زائد',
        durationMin: 6,
        objectives: [
          'Connect a moving letter directly onto a resting Sukoon consonant (م + نْ = مِنْ).',
          'Avoid adding a mini "-uh" vowel after non-Qalqalah Sukoon letters like لْ، مْ، نْ، سْ.',
        ],
        objectivesUr: [
          'زبر/زیر/پیش والے حرف کو ساکن حرف سے صاف ملانا (جیسے قُ + لْ = قُلْ)۔',
          'غیر قلقلہ حروفِ ساکنہ (جیسے لْ، مْ، نْ) کے بعد ہلکی سی زبر کی آواز ("اَلْـحَمْدُ") پیدا کرنے سے بچنا۔',
        ],
        explanation:
          'A Sukoon / Jazm mark (ـْ / ۡ) shows a consonant has NO vowel. It cannot be spoken alone—join it smoothly from the previous vowelized letter: قُ + لْ = قُلْ (Qul), بِ + سْ = بِسْ (Bis), لَ + مْ = لَمْ (Lam). Only the 5 Qalqalah letters (ق ط ب ج د) naturally bounce when Sakinah; all other resting letters stay calm and still!',
        explanationUr:
          'سکون یا جزم (ـْ / ۡ) کی علامت بتاتی ہے کہ اس حرف پر کوئی حرکت نہیں، اس لیے اسے پچھلے متحرک حرف سے ملا کر پڑھا جاتا ہے جیسے بِسْ، لَمْ، قُلْ۔ صرف ۵ حروفِ قلقلہ (ق ط ب ج د) پر سکون میں گونج/اچھال ہوتا ہے، باقی تمام ساکن حروف بالکل پرسکون اور بغیر اضافی آواز کے پڑھے جاتے ہیں۔',
        mouthTongueGuidance:
          'Keep your tongue or lips briefly steady on resting لْ، مْ، نْ، عْ without jerking off them into an extra "a" sound.',
        mouthTongueGuidanceUr:
          'لْ، مْ، نْ، عْ پر زبان یا ہونٹ تھوڑا ٹھہرا کر بند کریں تاکہ بعد میں ہلکی سی "اَ" کی آواز نہ نکلے۔',
        examples: [
          {
            arabic: 'بِسْمِ · ٱلْحَمْدُ · لَمْ يَلِدْ',
            translit: 'Bis-mi · Al-ḥam-du · Lam ya-lid',
            meaning: 'Clean Sukoon on سْ, لْ, مْ and gentle Qalqalah on دْ.',
            meaningUr: 'بِسْمِ اور اَلْحَمْدُ میں ساکن حروف کی صاف ادائیگی، اور یَلِدْ کی دال پر قلقلہ۔',
            ruleTag: 'Sukoon Mastery',
            ruleTagUr: 'سکون کی مشق',
            surahRef: 'Al-Fatihah 1:1–2',
            surahId: 1,
            ayahNum: 2,
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Reading ٱلْحَمْدُ as "Al-a-ham-a-du" (adding small vowels after لْ or مْ).',
          'Swallowing the final resting consonant silently.',
        ],
        commonMistakesUr: [
          'اَلْحَمْدُ کو جھٹکے سے "اَلَ حَمَ دُ" جیسی اضافی حرکت کے ساتھ پڑھنا۔',
          'آخری ساکن حرف (مثلاً مْ یا دْ) کو بالکل گرا دینا۔',
        ],
        exercise: {
          title: 'Spot the Clean Sukoon Rule',
          titleUr: 'درست سکون کی پہچان',
          instruction: 'Select the accurate way to pronounce ٱلْحَمْدُ.',
          instructionUr: 'اَلْحَمْدُ پڑھتے وقت لْ اور مْ پر درست عمل کیا ہے؟',
          items: [
            {
              id: 'fnd-suk-ex1',
              arabic: 'ٱلْحَمْدُ',
              prompt: 'What must NOT happen on the resting لْ and مْ in ٱلْحَمْدُ?',
              promptUr: 'اَلْحَمْدُ میں ساکن لْ اور مْ پر کس چیز سے بچنا ہے؟',
              options: [
                'Do NOT bounce them or add a tiny vowel after them',
                'Skip the Laam completely',
                'Hold a 6-beat stretch on Meem',
              ],
              optionsUr: [
                'ان پر قلقلہ یا اضافی زبر کی آواز بالکل نہ نکالیں',
                'لام کو بالکل چھوڑ دیں',
                'میم پر ۶ حرکات مد کریں',
              ],
              correctIndex: 0,
              explanation: 'Neither ل nor م is a Qalqalah letter, so both rest smoothly without bouncing.',
              explanationUr: 'لام اور میم حروفِ قلقلہ نہیں ہیں، اس لیے بغیر جھٹکے صاف ساکن رہیں گے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-suk-q1',
            type: 'mcq',
            prompt: 'Why does دْ in يَلِدْ bounce slightly while مْ in لَمْ stays completely still?',
            promptUr: 'لَمْ يَلِدْ میں دْ پر ہلکا اچھال (قلقلہ) کیوں آتا ہے جبکہ مْ ساکن رہتا ہے؟',
            arabicSnippet: 'لَمْ يَلِدْ',
            options: [
              'د is one of the 5 Qalqalah letters (ق ط ب ج د), while م is not',
              'م has a hidden Fatha',
              'Both should bounce identically',
            ],
            optionsUr: [
              'د حروفِ قلقلہ (ق ط ب ج د) میں سے ہے جبکہ م نہیں ہے',
              'میم پر چھپا ہوا زبر ہے',
              'دونوں کو اچھال کر پڑھنا چاہیے',
            ],
            correctIndex: 0,
            explanation: 'Only ق ط ب ج د take Qalqalah when Sakinah; all other Sakinah letters rest calmly.',
            explanationUr: 'صرف ق ط ب ج د پر سکون کی حالت میں قلقلہ ہوتا ہے۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },

  // =========================================================================
  // BEGINNER UNIT 6: SHADDAH (TASHDEED)
  // =========================================================================
  {
    id: 'mod-shaddah',
    moduleNumber: 6,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Shaddah / Tashdeed (ـّ Doubled Letters)',
    titleUr: 'باب ۶: تشدید / شدّہ (ـّ دوہرے حرف کی ادائیگی)',
    titleAr: 'الوحدة ٦: الشدّة (الحرف المشدد)',
    summary:
      'Understand how Shaddah doubles a consonant (resting + vowelized), and why holding Shaddah changes meaning cleanly.',
    summaryUr:
      'تشدید کا اصول سمجھیں (ایک ساکن + ایک متحرک حرف) اور جانیں کہ تشدید چھوڑ دینے سے معنی کیسے بدل جاتا ہے۔',
    summaryAr:
      'فهم الحرف المشدد المكون من حرفين (ساكن ثم متحرك) وأثر إهمال الشدة في تغيير المعنى.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-shd-1',
        moduleId: 'mod-shaddah',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'shaddah',
        practiceTargets: [
          { arabic: 'رَبِّ', translit: 'Rab-bi', labelEn: 'Rabbi', labelUr: 'رَبِّ', labelAr: 'رَبِّ' },
          { arabic: 'إِيَّاكَ', translit: 'Iy-yāka', labelEn: 'Iyyaka', labelUr: 'إِيَّاكَ', labelAr: 'إِيَّاكَ' },
          { arabic: 'إِنَّ', translit: 'In-na (2-beat nasal)', labelEn: 'Inna', labelUr: 'إِنَّ', labelAr: 'إِنَّ' },
          { arabic: 'تَبَّتْ', translit: 'Tab-bat', labelEn: 'Tabbat', labelUr: 'تَبَّتْ', labelAr: 'تَبَّتْ' },
        ],
        title: 'Doubled Consonants & Avoiding Dropped Shaddah',
        titleUr: 'مشدد حرف کو مضبوط دباؤ سے پڑھنا (تشدید نہ گرانا)',
        titleAr: 'نطق الحرف المشدد بإحكام دون تخفيف',
        durationMin: 6,
        objectives: [
          'Split every Shaddah mentally into two parts: first Sakinah, second with Fatha/Kasra/Damma (رَبِّ = رَبْ + بِ).',
          'Hold extra emphasis on Shaddah, and add a 2-beat nasal Ghunnah specifically on نّ and مّ.',
        ],
        objectivesUr: [
          'ہر مشدد حرف کو دو بار سمجھنا: پہلا ساکن اور دوسرا متحرک (رَبِّ = رَبْ + بِ)۔',
          'إِيَّاكَ اور رَبِّ میں تشدید کا وزن برقرار رکھنا اور نّ/مّ پر ۲ حرکات غنہ کرنا۔',
        ],
        explanation:
          'Shaddah (ـّ) looks like a tiny "w" above a letter and means the letter appears TWICE in a row: first Sakinah (resting), then moving with a vowel. For example, رَبِّ = رَبْ + بِ (Rab-bi), and إِيَّاكَ = إِيْ + يَاكَ (Iy-yāka). Dropping the Shaddah in إِيَّاكَ turns "You alone we worship" into a completely different word ("sunlight/heat")! On نّ and مّ specifically, hold a warm nasal hum (Ghunnah) for 2 steady beats.',
        explanationUr:
          'تشدید (ـّ) چھوٹے "w" کی علامت ہے جس کا مطلب ہے کہ وہ حرف دراصل دو بار ہے: پہلا ساکن اور دوسرا حرکت والا۔ مثلاً رَبِّ = رَبْ + بِ اور إِيَّاكَ = إِيْ + يَاكَ۔ اگر إِيَّاكَ کی تشدید گرا دی جائے تو معنی بالکل بدل جاتا ہے (شدید غلطی/لحنِ جلی)۔ اگر تشدید ن یا م پر ہو (نّ / مّ) تو ناک میں ۲ حرکات غنہ بھی کریں۔',
        mouthTongueGuidance:
          'Pause a split second cleanly on the first half of the doubled letter before releasing the vowel—firm pressure, zero extra breath rush.',
        mouthTongueGuidanceUr:
          'مشدد حرف پر ذرا سا مضبوط ٹھہراؤ کر کے پھر حرکت کے ساتھ آگے بڑھیں تاکہ دونوں حصے واضح محسوس ہوں۔',
        examples: [
          {
            arabic: 'رَبِّ ٱلْعَٰلَمِينَ · إِيَّاكَ نَعْبُدُ',
            translit: 'Rab-bi l-‘ālamīn · Iy-yāka na‘budu',
            meaning: 'Double Baa and double Yaa must be pressed firmly in Surah Al-Fatihah.',
            meaningUr: 'سورۃ الفاتحہ میں رَبِّ اور إِيَّاكَ کی تشدید کا مضبوط وزن۔',
            ruleTag: 'Shaddah Weight',
            ruleTagUr: 'تشدید کا وزن',
            surahRef: 'Al-Fatihah 1:2,5',
            surahId: 1,
            ayahNum: 5,
          },
        ],
        diagramType: 'harakat',
        commonMistakes: [
          'Reading إِيَّاكَ as light "Iyāka" with only one Yaa.',
          'Rushing past نّ or مّ without holding 2 counts of nasal Ghunnah.',
        ],
        commonMistakesUr: [
          'إِيَّاكَ کو بغیر دباؤ "اِیاک" پڑھ دینا۔',
          'إِنَّ یا عَمَّ میں نّ/مّ پر ۲ حرکات غنہ کیے بغیر گزر جانا۔',
        ],
        exercise: {
          title: 'Break Down the Shaddah',
          titleUr: 'تشدید کو دو حروف میں توڑیں',
          instruction: 'Choose what رَبِّ represents phonetically.',
          instructionUr: 'رَبِّ دراصل کن دو حصوں کا مجموعہ ہے؟',
          items: [
            {
              id: 'fnd-shd-ex1',
              arabic: 'رَبِّ',
              prompt: 'How do you pronounce رَبِّ accurately?',
              promptUr: 'رَبِّ کی درست ادائیگی کس طرح ہے؟',
              options: ['رَبْ + بِ (First Baa resting, second with Kasra)', 'Single quick Baa (رَبِ)', 'Add nasal Ghunnah on Baa'],
              optionsUr: ['رَبْ + بِ (پہلی باء ساکن، دوسری کے نیچے زیر)', 'صرف ایک ہلکی باء', 'باء پر ناک میں غنہ'],
              correctIndex: 0,
              explanation: 'Every Shaddah joins a Sakinah letter with its vowelized twin.',
              explanationUr: 'ہر مشدد حرف پہلے ساکن اور پھر متحرک حرف سے مل کر بنتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-shd-q1',
            type: 'mcq',
            prompt: 'Which Shaddah pair requires an automatic 2-count nasal Ghunnah?',
            promptUr: 'کون سے دو مشدد حروف پر ۲ حرکات ناک میں غنہ کرنا لازم ہے؟',
            options: ['نّ and مّ', 'بّ and تّ', 'قّ and دّ'],
            optionsUr: ['نّ اور مّ', 'بّ اور تّ', 'قّ اور دّ'],
            correctIndex: 0,
            explanation: 'Noon Mushaddadah (نّ) and Meem Mushaddadah (مّ) always carry 2-count Ghunnah.',
            explanationUr: 'صرف نون مشدد اور میم مشدد پر ۲ حرکات غنہ لازم ہے۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },

  // =========================================================================
  // BEGINNER UNIT 7: SIMPLE MADD, STANDING VOWELS & LEEN
  // =========================================================================
  {
    id: 'mod-madd-basic',
    moduleNumber: 7,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Simple Madd, Standing Vowels & Leen',
    titleUr: 'باب ۷: آسان مد، کھڑی حرکات اور حروفِ لین',
    titleAr: 'الوحدة ٧: المد الطبيعي والحركات القائمة واللين',
    summary:
      'Learn the 2-count elongation letters (ا و ي), Standing Fatha/Kasra/Damma (ـٰ ـٖ ـٗ), and soft Leen vowels (وْ يْ after Fatha).',
    summaryUr:
      'حروفِ مدّہ (ا، و، ی) کو ۲ حرکات کھینچنا، کھڑا زبر/زیر/الٹا پیش، اور حروفِ لین کی آسان مشق۔',
    summaryAr:
      'المد الطبيعي بمقدار حركتين، الألف والياء والواو الصغيرة، وحرفا اللين الواو والياء الساكنتان بعد فتح.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-mad-1',
        moduleId: 'mod-madd-basic',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'word',
        practiceTargets: [
          { arabic: 'قَالَ', translit: 'Qā-la (2 beats)', labelEn: 'Alif Madd', labelUr: 'الفِ مدّہ', labelAr: 'ألف مدية' },
          { arabic: 'يَقُولُ', translit: 'Ya-qū-lu (2 beats)', labelEn: 'Waaw Madd', labelUr: 'واؤ مدّہ', labelAr: 'واو مدية' },
          { arabic: 'قِيلَ', translit: 'Qī-la (2 beats)', labelEn: 'Yaa Madd', labelUr: 'یائے مدّہ', labelAr: 'ياء مدية' },
          { arabic: 'خَوْفٍ', translit: 'Khaw-fin', labelEn: 'Waaw Leen', labelUr: 'واؤ لین', labelAr: 'واو لين' },
        ],
        title: '2-Beat Natural Madd (ا و ي), Standing Harakat & Leen',
        titleUr: '۲ حرکات مدِ اصلی، کھڑی حرکات اور نرم حروفِ لین',
        titleAr: 'المد الطبيعي حركتان والحركات القائمة واللين',
        durationMin: 6,
        objectives: [
          'Stretch ا after Fatha (بَا), وْ after Damma (بُو), and يْ after Kasra (بِي) for 2 even beats.',
          'Read Standing Fatha (ـٰ), Standing Kasra (ـٖ), and Inverted Damma (ـٗ) equal to 2 beats.',
          'Glide softly over Leen pairs (وْ / يْ after Fatha, e.g. بَوْ / بَيْ) with zero harshness.',
        ],
        objectivesUr: [
          'حروفِ مدّہ (بَا، بُو، بِی) کو برابر ۲ حرکات لمبا کرنا۔',
          'کھڑا زبر (ـٰ)، کھڑی زیر (ـٖ) اور الٹا پیش (ـٗ) کو بھی حروفِ مدہ کی طرح ۲ حرکات پڑھنا۔',
          'حروفِ لین (بَوْ، بَیْ) کو نرمی سے ادا کرنا (اردو "باو/بے" کی طرح سخت نہ کرنا)۔',
        ],
        explanation:
          'After mastering 1-beat short vowels, you are ready for 2-beat Natural Madd! Whenever Alif follows Fatha (قَالَ), Waw Sakinah follows Damma (يَقُولُ), or Yaa Sakinah follows Kasra (قِيلَ), stretch smoothly for 2 steady counts. Small Standing Fatha (ـٰ as in الرَّحْمَٰنِ), Standing Kasra (بِهِۦ), and Inverted Damma (لَهُۥ) also equal 2 beats. Finally, when Waw Sakinah or Yaa Sakinah comes AFTER a Fatha (خَوْفٍ, بَيْتِ), it is a Leen letter—glide softly and naturally!',
        explanationUr:
          'ایک حرکت کی سادہ حرکات کے بعد اب ۲ حرکات کی لمبائی سیکھیں: زبر کے بعد الف (قَالَ)، پیش کے بعد واؤ ساکن (يَقُولُ)، زیر کے بعد یائے ساکن (قِيلَ) — ان تینوں کو برابر ۲ حرکات کھینچیں۔ اسی طرح کھڑا زبر (ٱلرَّحْمَٰنِ)، کھڑی زیر اور الٹا پیش بھی ۲ حرکات کھینچے جاتے ہیں۔ اور اگر واؤ یا یائے ساکن سے پہلے زبر ہو (خَوْفٍ، بَيْتِ) تو اسے حرفِ لین کہتے ہیں جسے بغیر جھٹکے نرمی سے پڑھتے ہیں۔',
        mouthTongueGuidance:
          'Count 2 calm beats on your fingers (1-2) while holding قَا / قُو / قِي steady without voice wobble or nasal sound.',
        mouthTongueGuidanceUr:
          'آواز کو سیدھی اور یکساں رکھ کر ۲ حرکات گنیں؛ آواز میں لرزش یا ناک کی آواز نہ آنے دیں۔',
        examples: [
          {
            arabic: 'ٱلرَّحْمَٰنِ · ٱلرَّحِيمِ · لَهُۥ',
            translit: 'Ar-Raḥmāni (2) · Ar-Raḥīm · Lahū (2)',
            meaning: 'Standing Fatha on مَٰ, Yaa Madd on حِي, and Silah Waaw on هُۥ.',
            meaningUr: 'کھڑا زبر، یائے مدّہ اور الٹا پیش سب ۲ حرکات ہیں۔',
            ruleTag: '2-Beat Prolongation',
            ruleTagUr: '۲ حرکات مد',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
            highlightColor: 'madd',
          },
          {
            arabic: 'مِنْ خَوْفٍ · هَٰذَا ٱلْبَيْتِ',
            translit: 'Min khawfin · Hādha l-bayt',
            meaning: 'Soft Waaw Leen (خَوْ) and soft Yaa Leen (بَيْ).',
            meaningUr: 'واؤ لین (خَوْ) اور یائے لین (بَیْ) کی نرم ادائیگی۔',
            ruleTag: 'Leen Letters',
            ruleTagUr: 'حروفِ لین',
            surahRef: 'Quraysh 106:3–4',
            surahId: 106,
            ayahNum: 4,
          },
        ],
        diagramType: 'madd',
        commonMistakes: [
          'Cutting a 2-beat Madd short to 1 beat so it merges into a plain Fatha/Kasra/Damma.',
          'Breaking Leen (بَيْتِ) into harsh flat Urdu "bet".',
        ],
        commonMistakesUr: [
          'مدِ طبیعی کو ۲ حرکات سے کم کر کے صرف ۱ حرکت پڑھ دینا۔',
          'بَیْتِ کو اردو کے لفظ "بیٹ" کی طرح مجہول پڑھ دینا۔',
        ],
        exercise: {
          title: '2-Beat Madd vs. 1-Beat Harakah',
          titleUr: 'مد اور مختصر حرکت کا فرق',
          instruction: 'Choose the words holding a 2-count Natural Madd or Standing Fatha.',
          instructionUr: '۲ حرکات والی لمبی آواز والا لفظ منتخب کریں:',
          items: [
            {
              id: 'fnd-mad-ex1',
              arabic: 'قَالَ / قَلَ',
              prompt: 'Which word stretches the vowel for 2 counts?',
              promptUr: 'کس لفظ میں آواز کو ۲ حرکات کھینچا جائے گا؟',
              options: ['قَالَ (Alif after Fatha — 2 beats)', 'قُلْ (1 beat)', 'رَبِّ (Shaddah, 1 beat)'],
              optionsUr: ['قَالَ (زبر کے بعد الف — ۲ حرکات)', 'قُلْ (۱ حرکت)', 'رَبِّ (۱ حرکت)'],
              correctIndex: 0,
              explanation: 'Alif Sakinah preceded by Fatha creates a 2-beat Madd.',
              explanationUr: 'زبر کے بعد الفِ مدّہ ہونے کی وجہ سے ۲ حرکات کھینچا جائے گا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-mad-q1',
            type: 'mcq',
            prompt: 'When is Waw Sakinah (وْ) a LEEN letter rather than a Madd letter?',
            promptUr: 'واؤ ساکن (وْ) کب حرفِ مدّہ کی بجائے حرفِ لین کہلاتی ہے؟',
            options: [
              'When preceded by Fatha (e.g. خَوْفٍ)',
              'When preceded by Damma (e.g. يَقُولُ)',
              'When it has a Shaddah',
            ],
            optionsUr: [
              'جب اس سے پہلے زبر ہو جیسے خَوْفٍ',
              'جب اس سے پہلے پیش ہو جیسے يَقُولُ',
              'جب اس پر تشدید ہو',
            ],
            correctIndex: 0,
            explanation: 'Fatha + Waw Sakinah / Yaa Sakinah forms a soft Leen diphthong.',
            explanationUr: 'زبر کے بعد واؤ ساکن یا یائے ساکن آئے تو حروفِ لین ہوتے ہیں۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },

  // =========================================================================
  // BEGINNER UNIT 8: PRACTICAL QURAN WORD READING & STARTER RECITATION
  // =========================================================================
  {
    id: 'mod-reading-basic',
    moduleNumber: 8,
    levelId: 'beginner',
    stageId: 'stage-b',
    title: 'Beginner Quranic Word & Verse Reading',
    titleUr: 'باب ۸: بنیادی قرآنی الفاظ اور مختصر سورتوں کی خواندگی',
    titleAr: 'الوحدة ٨: القراءة القرآنية الميسرة للمبتدئين',
    summary:
      'Put letters, Harakat, Tanween, Sukoon, Shaddah & 2-beat Madd together in real Quranic words and gentle short verses.',
    summaryUr:
      'حروف، حرکات، تنوین، سکون، تشدید اور سادہ مد کو ملا کر حقیقی قرآنی الفاظ اور مختصر آیات کی روانی سے مشق۔',
    summaryAr:
      'تطبيق جميع المهارات السابقة في قراءة كلمات قرآنية وآيات قصيرة بسلاسة وثقة.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'fnd-read-1',
        moduleId: 'mod-reading-basic',
        lessonNumber: 1,
        stageId: 'stage-b',
        practiceKind: 'reading',
        practiceTargets: [
          {
            arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
            translit: 'Qul huwa-llāhu aḥad',
            labelEn: 'Al-Ikhlas 112:1',
            labelUr: 'سورۃ الاخلاص ۱۱۲:۱',
            labelAr: 'الإخلاص ١١٢:١',
          },
          {
            arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
            translit: 'Bismi-llāhi r-Raḥmāni r-Raḥīm',
            labelEn: 'Bismillah (1:1)',
            labelUr: 'بسم اللہ (۱:۱)',
            labelAr: 'البسملة (١:١)',
          },
        ],
        title: 'Putting Foundations Together: Real Quranic Words',
        titleUr: 'تمام بنیادی اصول ملا کر قرآنی آیات پڑھنے کی عملی مشق',
        titleAr: 'دمج المهارات في قراءة آيات قصيرة من القرآن',
        durationMin: 7,
        objectives: [
          'Read complete short verses smoothly by linking Harakat, Sukoon, Shaddah, and 2-beat Madd.',
          'Practice slowly with verified Qari audio and verify your voice with AI coaching.',
        ],
        objectivesUr: [
          'حرکات، سکون، تشدید اور مد کو ملا کر مختصر قرآنی آیات روانی سے پڑھنا۔',
          'قاری کی آڈیو کے ساتھ دہرا کر اپنی تلاوت AI کے ذریعے چیک کرنا۔',
        ],
        explanation:
          'You now have every foundation needed to read the Mushaf! Read syllable by syllable without rushing: in بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ, join بِسْ + مِ + لْ + لَا + هِ + رْ + رَحْ + مَا + نِ + رْ + رَ + حِيمْ. Notice how Hamzatul Wasl (ٱ) drops silently in continuous speech while Shaddah connects straight onto the next letter. Once comfortable reading words cleanly, the next module gently introduces what Tajweed and major mistakes (Lahn) mean before you enter Intermediate rules.',
        explanationUr:
          'مبارک ہو! اب آپ قرآن پڑھنے کے تمام بنیادی اجزا سیکھ چکے ہیں۔ الفاظ کو جوڑ کر ٹھہرے ہوئے انداز میں پڑھیں: مثلاً بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ میں حرکات، سکون، تشدید اور کھڑے زبر سب جمع ہیں۔ ملا کر پڑھنے میں ہمزۃ الوصل (ٱ) گر جاتا ہے۔ اس باب کے بعد ابتدائی درجے کے آخری باب میں آپ کو علمِ تجوید اور بڑی/چھوٹی غلطیوں (لحن) کا آسان تعارف ملے گا۔',
        mouthTongueGuidance:
          'Read slowly syllable by syllable first, check every Sukoon and Shaddah, then smoothly connect the whole Ayah in one calm breath.',
        mouthTongueGuidanceUr:
          'پہلے ہر لفظ کے ٹکڑے (ہجے) دھیان سے ادا کریں، پھر ایک پرسکون سانس میں پوری آیت ملا کر پڑھیں۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
            translit: 'Bismi-llāhi r-Raḥmāni r-Raḥīm',
            meaning: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
            meaningUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
            ruleTag: 'Complete Foundation Verse',
            ruleTagUr: 'بنیادی مشقِ آیت',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
          },
          {
            arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
            translit: 'Qul huwa-llāhu aḥad',
            meaning: 'Say, "He is Allah, [who is] One."',
            meaningUr: 'کہہ دو وہ اللہ ایک ہے۔',
            ruleTag: 'Short Surah Practice',
            ruleTagUr: 'مختصر سورت مشق',
            surahRef: 'Al-Ikhlas 112:1',
            surahId: 112,
            ayahNum: 1,
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 1,
          label: 'Listen & Follow: Surah Al-Ikhlas 112:1',
          labelUr: 'سنیں اور دہرائیں: سورۃ الاخلاص ۱۱۲:۱',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Pronouncing silent Hamzatul Wasl when joining past it (e.g. saying "Bismi-Al-lah" instead of "Bismi-llah").',
          'Forgetting to pause cleanly on the final letter of an Ayah with Sukoon.',
        ],
        commonMistakesUr: [
          'ملا کر پڑھتے وقت ہمزۃ الوصل کو الگ سے پڑھ دینا (مثلاً بِسْمِ اَللّٰہ)۔',
          'آیت کے آخری حرف پر وقف میں سکون نہ کرنا۔',
        ],
        exercise: {
          title: 'Foundation Reading Check',
          titleUr: 'بنیادی خواندگی کا جائزہ',
          instruction: 'Pick the correct continuous reading of بِسْمِ ٱللَّهِ.',
          instructionUr: 'بِسْمِ ٱللَّهِ کو ملا کر پڑھنے کا درست طریقہ منتخب کریں:',
          items: [
            {
              id: 'fnd-read-ex1',
              arabic: 'بِسْمِ ٱللَّهِ',
              prompt: 'How do مِ and اللَّهِ connect?',
              promptUr: 'بِسْمِ کا م اور اللّٰہ کیسے آپس میں ملتے ہیں؟',
              options: [
                'Silent ٱ drops; مِ connects straight onto doubled Laam (Bismi-llāhi)',
                'Stop after Bismi and pronounce a separate Alif',
                'Skip the Meem entirely',
              ],
              optionsUr: [
                'ہمزۃ الوصل گر جاتا ہے اور مِ براہِ راست مشدد لام سے ملتی ہے (بِسْمِ للّٰہِ)',
                'بِسْمِ پر رک کر الگ الف پڑھتے ہیں',
                'میم چھوڑ دیتے ہیں',
              ],
              correctIndex: 0,
              explanation: 'Hamzatul Wasl drops in continuous reading.',
              explanationUr: 'ملا کر پڑھنے میں ہمزۃ الوصل ساقط ہو جاتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'fnd-read-q1',
            type: 'mcq',
            prompt: 'When stopping at the end of قُلْ هُوَ ٱللَّهُ أَحَدٌ, what happens to the Tanween on دٌ?',
            promptUr: 'آیت کے آخر میں أَحَدٌ پر وقف کرتے وقت تنوین کا کیا ہوتا ہے؟',
            arabicSnippet: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
            options: [
              'Drop Tanween and stop on resting دْ with a crisp Qalqalah bounce (Aḥad)',
              'Pronounce "-un" fully while stopping',
              'Stretch دٌ for 6 beats',
            ],
            optionsUr: [
              'تنوین گرا کر دال کو ساکن (اور قلقلہ کے ساتھ اَحَدْ) پڑھتے ہیں',
              'وقف میں بھی پورا اَحَدُنْ پڑھتے ہیں',
              '۶ حرکات کھینچتے ہیں',
            ],
            correctIndex: 0,
            explanation: 'At Waqf (stop), Dammatayn drops and the final د turns Sakinah with Qalqalah.',
            explanationUr: 'وقف میں دو پیش گر جاتے ہیں اور آخری دال ساکن مع قلقلہ پڑھی جاتی ہے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 112, ayahNum: 1, surahName: 'Al-Ikhlas' },
      },
    ],
    moduleTest: [],
  },
];

/**
 * Intermediate Bridge Modules ensuring all 16 Intermediate topics are explicitly covered:
 *  - Intro to Noon Sakinah & Tanween + Intro to Meem Sakinah (supplemented cleanly)
 *  - Basic Madd Categories, Rules of Laam, Rules of Raa, Intro to Tafkheem & Tarqeeq
 *  - Practical Application of Combined Intermediate Rules
 */
export const TAJWEED_INTERMEDIATE_BRIDGE_MODULES: TajweedModule[] = [
  {
    id: 'mod-inter-madd-taf',
    moduleNumber: 15,
    levelId: 'intermediate',
    stageId: 'stage-c',
    title: 'Basic Madd Categories, Laam, Raa & Tafkheem Intro',
    titleUr: 'باب ۱۵: مد کی بنیادی اقسام، لام و را اور تفخیم و ترقیق کا تعارف',
    titleAr: 'الوحدة ١٥: أساسيات المد وأحكام اللام والراء ومدخل التفخيم والترقيق',
    summary:
      'Bridge from Noon/Meem Sakinah, Ghunnah & Qalqalah into core Madd categories, light/heavy Laam & Raa basics, and Tafkheem vs. Tarqeeq.',
    summaryUr:
      'مدِ اصلی و فرعی کا تعارف، لفظِ اللہ کا لام، را کے بنیادی احکام اور تفخیم و ترقیق کی شروعات۔',
    summaryAr:
      'المد الأصلي والفرعي، أحكام لام لفظ الجلالة، أساسيات تفخيم الراء وترقيقها، ومدخل التفخيم والترقيق.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'int-mt-1',
        moduleId: 'mod-inter-madd-taf',
        lessonNumber: 1,
        stageId: 'stage-c',
        practiceKind: 'reading',
        title: 'Basic Madd Categories (Original 2 vs. Secondary 4–6 Beats)',
        titleUr: 'مد کی بنیادی اقسام (مدِ اصلی ۲ حرکات بمقابلہ مدِ فرعی)',
        titleAr: 'المد الأصلي والمد الفرعي (مدخل متوسط)',
        durationMin: 6,
        objectives: [
          'Distinguish Original Madd (Tabee’i — 2 beats) from Secondary Madd caused by Hamza or Sukoon (4–6 beats).',
          'Recognize the curved Madd tilde sign (ـٓ) in the Mushaf.',
        ],
        objectivesUr: [
          'مدِ اصلی (۲ حرکات) اور ہمزہ یا سکون کی وجہ سے بننے والے مدِ فرعی (۴ تا ۶ حرکات) کا فرق سمجھنا۔',
          'مصحف میں مد کی لہردار علامت (ـٓ) پہچاننا۔',
        ],
        explanation:
          'Madd divides into two big families: (1) Original / Natural Madd (Tabee’i) — always 2 beats whenever no Hamza (ء) or Sukoon follows the Madd letter (قَالَ، يَقُولُ، قِيلَ). (2) Secondary Madd (Far’i) — lengthened to 4–5 beats when followed by Hamza (جَآءَ، إِنَّآ أَعْطَيْنَٰكَ), or 2/4/6 beats when stopping at the end of an Ayah (ٱلْعَٰلَمِينَ), or mandatory 6 beats before a permanent Sukoon/Shaddah (وَلَا ٱلضَّآلِّينَ).',
        explanationUr:
          'مد بنیادی طور پر دو حصوں میں تقسیم ہوتا ہے: (۱) مدِ اصلی یا طبیعی: جس کے بعد نہ ہمزہ ہو اور نہ سکون، اس کی مقدار ہمیشہ ۲ حرکات ہے۔ (۲) مدِ فرعی: جب حرفِ مدّہ کے بعد ہمزہ (جَآءَ) یا سکون/تشدید (ٱلضَّآلِّينَ) آ جائے تو مد ۴، ۵ یا ۶ حرکات تک لمبا ہو جاتا ہے۔ مصحف میں لمبے مد پر عموماً (ـٓ) کی علامت ہوتی ہے۔',
        mouthTongueGuidance:
          'Listen to your steady inner beat: keep 2-beat natural Madds distinct from 4–5 beat Hamza Madds in the same verse.',
        mouthTongueGuidanceUr:
          'ایک ہی آیت میں ۲ حرکات اور ۴-۵ حرکات والے مد کے درمیان واضح فرق محسوس کرائیں۔',
        examples: [
          {
            arabic: 'إِذَا جَآءَ نَصْرُ ٱللَّهِ',
            translit: 'Idhā (2) jāāā’a (4–5) naṣru-llāh',
            meaning: 'إِذَا holds 2-beat Natural Madd; جَآءَ stretches 4–5 beats before Hamza.',
            meaningUr: 'إِذَا میں ۲ حرکات مدِ طبیعی، اور جَآءَ میں ۴ تا ۵ حرکات مدِ واجب متصل ہے۔',
            ruleTag: 'Tabee’i vs. Muttasil',
            ruleTagUr: 'مدِ طبیعی بمقابلہ متصل',
            surahRef: 'An-Nasr 110:1',
            surahId: 110,
            ayahNum: 1,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 110,
          ayahNum: 1,
          label: 'Listen: An-Nasr 110:1 (2 vs. 4–5 Counts)',
          labelUr: 'سنیں: سورۃ النصر ۱۱۰:۱',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Giving every Madd the same short 2 beats regardless of the curved Madd sign.',
          'Stretching 2-beat Natural Madd too long like 4 beats.',
        ],
        commonMistakesUr: [
          'علامتِ مد (ـٓ) دیکھ کر بھی صرف ۲ حرکات پڑھ جانا۔',
          'مدِ طبیعی کو ۴ حرکات تک بلاوجہ لمبا کر دینا۔',
        ],
        exercise: {
          title: '2 Beats vs. 4–5 Beats',
          titleUr: '۲ حرکات بمقابلہ ۴-۵ حرکات',
          instruction: 'Choose the reason جَآءَ stretches longer than قَالَ.',
          instructionUr: 'جَآءَ میں قَالَ کے مقابلے میں مد زیادہ لمبا کیوں ہوتا ہے؟',
          items: [
            {
              id: 'int-mt1-ex1',
              arabic: 'جَآءَ',
              prompt: 'Why is جَآءَ stretched 4–5 beats?',
              promptUr: 'جَآءَ کو ۴ تا ۵ حرکات کیوں کھینچتے ہیں؟',
              options: [
                'Hamza (ء) immediately follows the Madd Alif in the same word',
                'Because ج is a Qalqalah letter',
                'It has a Tanween',
              ],
              optionsUr: [
                'کیونکہ اسی کلمے میں الفِ مدّہ کے فوراً بعد ہمزہ (ء) آیا ہے',
                'کیونکہ ج حرفِ قلقلہ ہے',
                'کیونکہ اس پر تنوین ہے',
              ],
              correctIndex: 0,
              explanation: 'Hamza after a Madd letter inside the same word triggers Madd Wajib Muttasil (4–5 beats).',
              explanationUr: 'ایک ہی کلمے میں حرفِ مدّہ کے بعد ہمزہ مدِ واجب متصل بناتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'int-mt1-q1',
            type: 'madd_id',
            prompt: 'Which two triggers convert Original Madd (2 beats) into Secondary Madd (4–6 beats)?',
            promptUr: 'کون سی دو چیزیں مدِ اصلی کو مدِ فرعی (طویل مد) میں بدلتی ہیں؟',
            options: [
              'Hamza (ء) or Sukoon/Shaddah following the Madd letter',
              'Fatha or Kasra',
              'Qalqalah alone',
            ],
            optionsUr: [
              'حرفِ مدّہ کے بعد ہمزہ (ء) یا سکون/تشدید آ جانا',
              'صرف زبر یا زیر',
              'صرف قلقلہ',
            ],
            correctIndex: 0,
            explanation: 'Hamza and Sukoon are the two causes of Secondary Madd (Madd Far’i).',
            explanationUr: 'ہمزہ اور سکون مدِ فرعی کے دو بنیادی اسباب ہیں۔',
          },
        ],
      },
      {
        id: 'int-mt-2',
        moduleId: 'mod-inter-madd-taf',
        lessonNumber: 2,
        stageId: 'stage-c',
        practiceKind: 'reading',
        title: 'Rules of Laam (الله), Raa (ر) & Intro to Tafkheem/Tarqeeq',
        titleUr: 'لفظِ اللہ کا لام، را کے بنیادی اصول اور تفخیم و ترقیق کا تعارف',
        titleAr: 'أحكام لام لفظ الجلالة والراء ومدخل التفخيم والترقيق',
        durationMin: 7,
        objectives: [
          'Pronounce Laam in Allah (ٱللَّه) HEAVY after Fatha/Damma (قُلْ هُوَ ٱللَّهُ) and LIGHT after Kasra (بِسْمِ ٱللَّهِ).',
          'Apply core Raa rule: HEAVY on Fatha/Damma (رَبِّ، رُزِقُوا) and LIGHT on Kasra (رِزْقًا، غَيْرِ).',
          'Separate the 7 always-heavy Isti‘la letters (خص ضغط قظ) from always-light letters.',
        ],
        objectivesUr: [
          'لفظِ اللہ کا لام زبر یا پیش کے بعد موٹا (قُلْ هُوَ اللّٰہُ) اور زیر کے بعد باریک (بِسْمِ اللّٰہِ) پڑھنا۔',
          'رائے زبر/پیش پر موٹی اور زیر پر باریک ادا کرنا۔',
          'حروفِ مستعلیہ (خص ضغط قظ) کو باریک حروف سے الگ رکھنا۔',
        ],
        explanation:
          'Every Arabic letter falls into one of three weight groups: (1) Always Heavy (Tafkheem): خ ص ض غ ط ق ظ. (2) Conditional Heavy or Light: Alif (follows the letter before it), Laam in the Name of Allah (heavy after Fatha/Damma like هُوَ ٱللَّهُ / نَصْرُ ٱللَّهِ, light after Kasra like بِسْمِ ٱللَّهِ / قُلِ ٱللَّهُمَّ), and Raa (heavy when it has Fatha or Damma like رَبِّ, light when it has Kasra like رِجَالٌ). (3) Always Light (Tarqeeq): the remaining 19 letters.',
        explanationUr:
          'عربی حروف تفخیم و ترقیق کے لحاظ سے تین قسم کے ہیں: (۱) ہمیشہ موٹے (مستعلیہ): خ ص ض غ ط ق ظ۔ (۲) کبھی موٹے اور کبھی باریک: الف (ماقبل کے تابع)، لفظِ اللہ کا لام (زبر یا پیش کے بعد موٹا جیسے هُوَ اللّٰہُ، اور زیر کے بعد باریک جیسے بِسْمِ اللّٰہِ)، اور حرفِ را (زبر یا پیش پر موٹی جیسے رَبِّ، اور زیر پر باریک جیسے رِزْقًا)۔ (۳) باقی ۱۹ حروف ہمیشہ باریک رہتے ہیں۔',
        mouthTongueGuidance:
          'Check بِسْمِ ٱللَّهِ carefully: keep the mouth flat and light on بِسْمِ and continue that lightness onto the Laam of Allah!',
        mouthTongueGuidanceUr:
          'بِسْمِ اللّٰہِ میں میم کے زیر کے بعد لفظِ اللہ کے لام کو ہلکا اور باریک رکھنے پر خاص توجہ دیں۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ · قُلْ هُوَ ٱللَّهُ',
            translit: 'Bismi-llāhi (Light Laam) · Huwa-llāhu (Heavy Laam)',
            meaning: 'Same word الله changes Laam weight based strictly on the vowel right before it.',
            meaningUr: 'بِسْمِ اللّٰہِ میں باریک لام اور قُلْ هُوَ اللّٰہُ میں پُر (موٹا) لام۔',
            ruleTag: 'Lafz al-Jalalah',
            ruleTagUr: 'لامِ لفظِ جلالہ',
            surahRef: '1:1 & 112:1',
            surahId: 1,
            ayahNum: 1,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'رَبِّ ٱلْعَٰلَمِينَ · غَيْرِ ٱلْمَغْضُوبِ',
            translit: 'Rabbi (Heavy Raa) · Ghayri (Light Raa)',
            meaning: 'Fatha makes Raa heavy in رَبِّ; Kasra makes Raa light in غَيْرِ.',
            meaningUr: 'زبر سے رَبِّ کی را موٹی اور زیر سے غَيْرِ کی را باریک ہے۔',
            ruleTag: 'Raa Heavy vs. Light',
            ruleTagUr: 'را کی تفخیم و ترقیق',
            surahRef: 'Al-Fatihah 1:2,7',
            surahId: 1,
            ayahNum: 2,
          },
        ],
        diagramType: 'pairs',
        commonMistakes: [
          'Making Laam in بِسْمِ ٱللَّهِ heavy out of habit.',
          'Over-darkening light letters next to heavy ones (reading صِرَٰطَ or رَبِّ with darkened Baa).',
        ],
        commonMistakesUr: [
          'بِسْمِ اللّٰہِ کے لام کو بھی موٹا پڑھ دینا۔',
          'موٹے حرف کے ساتھ والے باریک حرف کو بھی موٹا کر دینا۔',
        ],
        exercise: {
          title: 'Light or Heavy Laam & Raa',
          titleUr: 'لام اور را کی تفخیم و ترقیق',
          instruction: 'Choose the correct rule for فِى دِينِ ٱللَّهِ.',
          instructionUr: 'فِي دِينِ اللّٰهِ میں لفظِ اللہ کے لام کا حکم منتخب کریں:',
          items: [
            {
              id: 'int-mt2-ex1',
              arabic: 'فِى دِينِ ٱللَّهِ',
              prompt: 'Because دِينِ ends with Kasra, how is the Laam in ٱللَّهِ pronounced?',
              promptUr: 'دِينِ کے آخر میں زیر ہونے کی وجہ سے لفظِ اللہ کا لام کیسا ہوگا؟',
              options: [
                'Light (Tarqeeq)',
                'Heavy (Tafkheem)',
                'Silent completely',
              ],
              optionsUr: [
                'باریک (ترقیق)',
                'موٹا (تفخیم)',
                'مکمل خاموش',
              ],
              correctIndex: 0,
              explanation: 'Kasrah immediately before الله makes its Laam light (Tarqeeq).',
              explanationUr: 'ماقبل زیر ہو تو لفظِ اللہ کا لام باریک ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'int-mt2-q1',
            type: 'mcq',
            prompt: 'Which Raa is pronounced LIGHT (Tarqeeq)?',
            promptUr: 'درج ذیل میں سے کس مثال میں حرفِ را باریک پڑھا جائے گا؟',
            options: ['رِزْقًا (Raa with Kasra)', 'رَبِّ (Raa with Fatha)', 'رُزِقُوا (Raa with Damma)'],
            optionsUr: ['رِزْقًا (زیر والی را)', 'رَبِّ (زبر والی را)', 'رُزِقُوا (پیش والی را)'],
            correctIndex: 0,
            explanation: 'Kasra directly on Raa gives it clean lightness (Tarqeeq).',
            explanationUr: 'جس را کے نیچے زیر ہو وہ باریک (مرقق) پڑھی جاتی ہے۔',
          },
        ],
      },
    ],
    moduleTest: [],
  },
  {
    id: 'mod-inter-prac',
    moduleNumber: 16,
    levelId: 'intermediate',
    stageId: 'stage-d',
    title: 'Practical Application of Intermediate Rules',
    titleUr: 'باب ۱۶: درمیانی قواعد کا عملی قرآنی اطلاق',
    titleAr: 'الوحدة ١٦: التطبيق العملي لأحكام المستوى المتوسط',
    summary:
      'Combine Noon Sakinah, Meem Sakinah, Ghunnah, Qalqalah, Madd, and Laam/Raa together inside complete short Quranic verses.',
    summaryUr:
      'نون و میم ساکن، غنہ، قلقلہ، مد اور لام و را کے قواعد کو ایک ساتھ مختصر قرآنی آیات میں لاگو کرنے کی عملی مشق۔',
    summaryAr:
      'جمع أحكام النون والميم الساكنتين والغنة والقلقلة والمد واللام والراء في تلاوة آيات متكاملة.',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'int-pr-1',
        moduleId: 'mod-inter-prac',
        lessonNumber: 1,
        stageId: 'stage-d',
        practiceKind: 'reading',
        practiceTargets: [
          {
            arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ',
            translit: 'Tarmīhim biḥijāratim-min sijjīl',
            labelEn: 'Al-Fil 105:4',
            labelUr: 'سورۃ الفیل ۱۰۵:۴',
            labelAr: 'الفيل ١٠٥:٤',
          },
          {
            arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
            translit: 'Wa lam yakul-lahū kufuwan aḥad',
            labelEn: 'Al-Ikhlas 112:4',
            labelUr: 'سورۃ الاخلاص ۱۱۲:۴',
            labelAr: 'الإخلاص ١١٢:٤',
          },
        ],
        title: 'Combining Rules in Short Verses (Al-Fil, Al-Ikhlas & Al-Masad)',
        titleUr: 'ایک ہی آیت میں متعدد قواعد کا یکجا اطلاق (عملی مشق)',
        titleAr: 'تطبيق الأحكام مجتمعة في آيات قصيرة',
        durationMin: 8,
        objectives: [
          'Shift smoothly between Ikhfa Shafawi, Idgham with Ghunnah, Ikhfa Haqiqi, Izhar, and Qalqalah inside one verse.',
          'Record and inspect AI word-by-word feedback on multi-rule verses.',
        ],
        objectivesUr: [
          'ایک ہی آیت میں اخفائے شفوی، ادغام مع الغنہ، اخفائے حقیقی، اظہار اور قلقلہ کے درمیان روانی سے منتقل ہونا۔',
          'آڈیو ریکارڈنگ اور AI تجزیہ کے ذریعے اپنی کارکردگی جانچنا۔',
        ],
        explanation:
          'Real Quranic recitation weaves multiple rules inside a single verse. Look at Al-Fil 105:4 (تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ): (1) تَرْ has heavy Raa Sakinah after Fatha; (2) مِيهِم بِ has Ikhfa Shafawi (2-beat soft lip Ghunnah); (3) جَارَةٍ مِّنْ has Idgham with Ghunnah (2 beats); (4) مِّن سِجِّيلٍ has light Ikhfa Haqiqi (2 beats) followed by Madd ‘Arid at the stop. Practice shifting smoothly without cutting breath!',
        explanationUr:
          'قرآنِ پاک کی ایک ہی آیت میں کئی قواعد اکٹھے آتے ہیں۔ سورۃ الفیل کی آیت ۴ (تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ) دیکھیں: (۱) تَرْ میں رائے مفخمہ، (۲) هِمْ بِ میں اخفائے شفوی (۲ حرکات غنہ)، (۳) جَارَةٍ مِّنْ میں ادغام مع الغنہ، (۴) مِّن سِجِّيلٍ میں اخفائے حقیقی اور آخر میں مدِ عارض للسکون۔ ایک ہی سانس میں ہر قاعدے کو اس کی صحیح مقدار دیں۔',
        mouthTongueGuidance:
          'Keep a calm, consistent tempo (Tadweer or Tahqeeq) so every 2-beat Ghunnah has equal rhythm.',
        mouthTongueGuidanceUr:
          'پرسکون اور متوازن رفتار برقرار رکھیں تاکہ ہر ۲ حرکات کا غنہ برابر وقت لے۔',
        examples: [
          {
            arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ',
            translit: 'Tarmīhim bi-ḥijāratim-min sijjīl',
            meaning: 'Contains Ikhfa Shafawi + Idgham w/ Ghunnah + Ikhfa Haqiqi + Heavy Raa.',
            meaningUr: 'اس ایک آیت میں اخفائے شفوی، ادغام مع الغنہ اور اخفائے حقیقی تینوں موجود ہیں۔',
            ruleTag: 'Combined Rules',
            ruleTagUr: 'مشترکہ قواعد',
            surahRef: 'Al-Fil 105:4',
            surahId: 105,
            ayahNum: 4,
            highlightColor: 'ikhfa',
          },
          {
            arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
            translit: 'Wa lam yakul-lahū kufuwan aḥad',
            meaning: 'Izhar Shafawi (لَمْ) + Idgham bila Ghunnah (يَكُن لَّ) + Izhar Halqi + Qalqalah Kubra.',
            meaningUr: 'اظہار شفوی + ادغام بلا غنہ + اظہار حلقی + قلقلہ کبریٰ۔',
            ruleTag: 'Al-Ikhlas 112:4',
            ruleTagUr: 'سورۃ الاخلاص ۱۱۲:۴',
            surahRef: 'Al-Ikhlas 112:4',
            surahId: 112,
            ayahNum: 4,
          },
        ],
        qariDemo: {
          surahId: 105,
          ayahNum: 4,
          label: 'Listen & Match: Al-Fil 105:4',
          labelUr: 'سنیں اور مشق کریں: سورۃ الفیل ۱۰۵:۴',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Adding Ghunnah in يَكُن لَّهُۥ (Idgham without Ghunnah).',
          'Forgetting the final Qalqalah bounce on أَحَدٌ when stopping.',
        ],
        commonMistakesUr: [
          'يَكُن لَّهُۥ میں بلا غنہ کی بجائے غنہ کر دینا۔',
          'أَحَدٌ پر وقف کرتے وقت دال کا قلقلہ چھوڑ دینا۔',
        ],
        exercise: {
          title: 'Multi-Rule Verse Analysis',
          titleUr: 'آیت میں قواعد کی ترتیب',
          instruction: 'Identify the rule connecting تَرْمِيهِم and بِحِجَارَةٍ.',
          instructionUr: 'تَرْمِيهِم بِحِجَارَةٍ میں کون سا قاعدہ لاگو ہوتا ہے؟',
          items: [
            {
              id: 'int-pr1-ex1',
              arabic: 'تَرْمِيهِم بِحِجَارَةٍ',
              prompt: 'Meem Sakinah followed by Baa (ب) triggers:',
              promptUr: 'میم ساکن کے بعد ب آنے سے کیا ہوتا ہے؟',
              options: [
                'Ikhfa Shafawi with 2-count soft lip Ghunnah',
                'Idgham without Ghunnah',
                'Qalqalah',
              ],
              optionsUr: [
                'اخفائے شفوی (ہلکے ہونٹ ملا کر ۲ حرکات غنہ)',
                'ادغام بلا غنہ',
                'قلقلہ',
              ],
              correctIndex: 0,
              explanation: 'Meem Sakinah + Baa = Ikhfa Shafawi (2 counts).',
              explanationUr: 'میم ساکن کے بعد ب آئے تو اخفائے شفوی ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'int-pr1-q1',
            type: 'rule_id',
            prompt: 'In Al-Ikhlas 112:4 (وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ), why is there NO nasal Ghunnah between كُفُوًا and أَحَدٌ?',
            promptUr: 'كُفُوًا أَحَدٌ میں تنوین پر غنہ کیوں نہیں ہوتا؟',
            arabicSnippet: 'كُفُوًا أَحَدٌ',
            options: [
              'Hamza (أ) is a throat letter, triggering clear Izhar Halqi',
              'It is an Ikhfa site',
              'Tanween disappears before Alif',
            ],
            optionsUr: [
              'ہمزہ (أ) حروفِ حلقی میں سے ہے اس لیے اظہارِ حلقی ہوگا',
              'یہ اخفاء کی جگہ ہے',
              'الف سے پہلے تنوین گر جاتی ہے',
            ],
            correctIndex: 0,
            explanation: 'Whenever Tanween or Noon Sakinah precedes ء ه ع ح غ خ, Izhar Halqi applies cleanly.',
            explanationUr: 'حروفِ حلقی سے پہلے تنوین پر بغیر غنہ کے اظہارِ حلقی ہوتا ہے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 105, ayahNum: 4, surahName: 'Al-Fil' },
      },
    ],
    moduleTest: [],
  },
];
