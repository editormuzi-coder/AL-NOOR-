import type { TajweedModule, TajweedQuizQuestion } from './tajweedAcademyTypes';

export const TAJWEED_MODULES_PART2: TajweedModule[] = [
  // =========================================================================
  // MODULE 9: RULES OF MADD (5 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-9',
    moduleNumber: 9,
    levelId: 'advanced',
    title: 'Rules of Madd (Prolongation)',
    titleUr: 'ماڈیول ۹: مد کے قواعد (طولِ آواز)',
    summary:
      'Madd Tabee’i, Madd Badal, Madd Wajib Muttasil, Madd Jaiz Munfasil (with Shatibiyyah vs Tayyibah note), Madd Lazim, Madd ‘Arid lis-Sukoon, Madd Leen, ‘Iwad & Silah.',
    summaryUr:
      'مدِ طبیعی، مدِ بدل، مدِ واجب متصل، مدِ جائز منفصل، مدِ لازم، مدِ عارض للسکون، مدِ لین، مدِ عوض اور مدِ صلہ کے تمام احکام و حرکات۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm9-l1',
        moduleId: 'mod-9',
        lessonNumber: 1,
        title: 'Madd Tabee’i (Natural Prolongation) & Madd Badal',
        titleUr: 'مدِ طبیعی (اصلی) اور مدِ بدل',
        durationMin: 6,
        objectives: [
          'Identify the 3 Madd letters (ا after Fathah, و Sakinah after Dammah, ي Sakinah after Kasrah) with no Hamza or Sukoon after them.',
          'Hold Madd Tabee’i cleanly for exactly 2 Harakat and recognize Madd Badal (ءَامَنُواْ).',
        ],
        objectivesUr: [
          'مد کے تین حروف (الف ماقبل زبر، واؤ ساکن ماقبل پیش، یائے ساکن ماقبل زیر) کی پہچان۔',
          'مدِ طبیعی کو دو حرکات تک متوازن رکھنا اور مدِ بدل کی پہچان۔',
        ],
        explanation:
          'Madd (مَدّ) means lengthening the vocal sound through one of the three Al-Jawf letters: Alif Sakinah preceded by Fathah (قَالَ), Waw Sakinah preceded by Dammah (يَقُولُ), or Yaa Sakinah preceded by Kasrah (قِيلَ). When neither a Hamza (ء) nor a Sukoon follows the Madd letter, it is Madd Tabee’i (Natural Madd) and MUST be held for exactly 2 Harakat — cutting it to 1 count alters Arabic word structure, while stretching it to 4 counts violates natural rhythm. Madd Badal occurs when a Hamza precedes a Madd letter (ءَامَنُوا۟, أُوتُوا۟, إِيمَانًا); in Hafs ‘an ‘Asim, Madd Badal is also 2 Harakat.',
        explanationUr:
          'مد کے معنی آواز کو لمبا کرنے کے ہیں۔ حروفِ مدّہ تین ہیں: (۱) الف ساکن ماقبل زبر جیسے قَالَ، (۲) واؤ ساکن ماقبل پیش جیسے يَقُولُ، (۳) یائے ساکن ماقبل زیر جیسے قِيلَ۔ جب حرفِ مدّہ کے بعد نہ ہمزہ ہو اور نہ سکون، تو اسے مدِ طبیعی (اصلی) کہتے ہیں جسے ۲ حرکات (تقریباً دو انگلیاں کھولنے یا بند کرنے کے برابر) کھینچا جاتا ہے۔ اگر حرفِ مدّہ سے پہلے ہمزہ آ جائے جیسے ءَامَنُوا تو اسے مدِ بدل کہتے ہیں اور روایتِ حفص میں اس کی مقدار بھی ۲ حرکات ہے۔',
        mouthTongueGuidance:
          'Keep the jaw relaxed and voice steady from the chest/throat cavity (Al-Jawf). Do not allow your voice to wobble, pulse, or pinch through the nose (Ghunnah) during a Madd.',
        mouthTongueGuidanceUr:
          'آواز جوفِ دہن سے بالکل سیدھی اور یکساں نکالیں؛ مد کھینچتے وقت آواز میں جھٹکا یا ناک کا غنہ شامل نہ ہونے دیں۔',
        examples: [
          {
            arabic: 'نُوحِيهَآ',
            translit: 'Nūḥīhā (contains all three: و، ي، ا)',
            meaning: 'We reveal it — classic word containing all three Madd letters in sequence.',
            meaningUr: 'ہم اس کی وحی کرتے ہیں — ایک ہی کلمے میں تینوں حروفِ مدّہ جمع ہیں۔',
            ruleTag: 'All 3 Madd Tabee’i (2 beats)',
            ruleTagUr: 'تینوں مدِ طبیعی (۲ حرکات)',
            surahRef: 'Hud 11:49',
            surahId: 11,
            ayahNum: 49,
            highlightColor: 'madd',
          },
          {
            arabic: 'ءَامَنُوا۟ وَعَمِلُوا۟',
            translit: 'Āmanū wa ‘amilū (Madd Badal 2 + Madd Tabee’i 2)',
            meaning: 'Those who believed and did righteous deeds.',
            meaningUr: 'جو ایمان لائے اور نیک عمل کیے۔',
            ruleTag: 'Madd Badal (2 beats)',
            ruleTagUr: 'مدِ بدل (۲ حرکات)',
            surahRef: 'Al-Asr 103:3',
            surahId: 103,
            ayahNum: 3,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 11,
          ayahNum: 49,
          label: 'Listen: Hud 11:49 (نُوحِيهَآ — 3 Madd Letters)',
          labelUr: 'سنیں: سورۃ ہود ۱۱:۴۹ (نُوحِيهَآ)',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Shortening Madd Tabee’i at the end of a verse or word (e.g. reading قَالُ instead of قَالُوا).',
          'Adding nasal Ghunnah sound while prolonging Alif/Waw/Yaa.',
        ],
        commonMistakesUr: [
          'مدِ طبیعی کو دو حرکات سے کم کر کے صرف ایک حرکت پڑھ دینا۔',
          'مد کھینچتے وقت آواز کو ناک میں لے جا کر غنہ ملا دینا۔',
        ],
        exercise: {
          title: 'Identify Madd Tabee’i Counts',
          titleUr: 'مدِ طبیعی کی پہچان',
          instruction: 'Choose the accurate rule and beat count for each snippet.',
          instructionUr: 'درج ذیل الفاظ کے لیے مد کا درست حکم منتخب کریں:',
          items: [
            {
              id: 'm9l1-ex1',
              arabic: 'قَالُوا۟',
              prompt: 'In قَالُوا۟ (stopping or before a non-Hamza word), how many Harakat is each Madd?',
              promptUr: 'قَالُوا۟ میں الف اور واؤ دونوں کی مقدار کتنی حرکات ہوگی؟',
              options: [
                '2 Harakat each (Madd Tabee’i)',
                '6 Harakat compulsory',
                '0 Harakat (dropped completely)',
              ],
              optionsUr: [
                'دونوں ۲، ۲ حرکات (مدِ طبیعی)',
                '۶ حرکات لازم',
                'کوئی مد نہیں',
              ],
              correctIndex: 0,
              explanation: 'No Hamza or Sukoon follows either Madd letter, so each is 2 Harakat.',
              explanationUr: 'نہ الف کے بعد ہمزہ/سکون ہے نہ واؤ کے بعد، اس لیے دونوں ۲ حرکات ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm9l1-q1',
            type: 'madd_id',
            prompt: 'Which famous Quranic word contains Waw, Yaa, and Alif Madd Tabee’i back to back?',
            promptUr: 'قرآنِ پاک کے کس مشہور کلمے میں تینوں حروفِ مدّہ (واؤ، یاء، الف) ایک ساتھ آتے ہیں؟',
            arabicSnippet: 'نُوحِيهَا',
            options: ['نُوحِيهَا', 'ٱلْحَمْدُ', 'قُلْ'],
            optionsUr: ['نُوحِيهَا', 'ٱلْحَمْدُ', 'قُلْ'],
            correctIndex: 0,
            explanation: 'نُو (Dammah+Waw), حِي (Kasrah+Yaa), هَا (Fathah+Alif).',
            explanationUr: 'نُو (پیش+واؤ)، حِي (زیر+یاء)، هَا (زبر+الف)۔',
          },
        ],
      },
      {
        id: 'm9-l2',
        moduleId: 'mod-9',
        lessonNumber: 2,
        title: 'Madd Wajib Muttasil & Madd Jaiz Munfasil',
        titleUr: 'مدِ واجب متصل اور مدِ جائز منفصل',
        durationMin: 7,
        objectives: [
          'Distinguish when Hamza is in the SAME word (Muttasil) vs. the NEXT word (Munfasil).',
          'Understand Tariq ash-Shatibiyyah (4–5 Harakat) vs. Tariq at-Tayyibah (2 Harakat for Munfasil) in Hafs.',
        ],
        objectivesUr: [
          'ایک ہی کلمے میں ہمزہ (متصل) اور دو الگ کلمات میں ہمزہ (منفصل) کا فرق جاننا۔',
          'طریقِ شاطبیہ (۴ تا ۵ حرکات) اور طریقِ طیبہ (منفصل میں ۲ حرکات) کا فرق سمجھنا۔',
        ],
        explanation:
          'When a Madd letter is followed by a Hamza (ء), the prolongation lengthens into Secondary Madd (Madd Far’i). (1) Madd Wajib Muttasil (Connected Obligatory Madd): the Madd letter and the Hamza occur inside the SAME word (e.g., جَآءَ, ٱلسَّمَآءِ, سُوٓءَ). By scholarly consensus in Hafs ‘an ‘Asim, you MUST stretch it 4 or 5 Harakat (and 6 if stopping on a final Hamza like ٱلسَّمَآءْ). (2) Madd Jaiz Munfasil (Separated Permissible Madd): the Madd letter is at the END of one word and the Hamza starts the NEXT word (e.g., إِنَّآ أَعْطَيْنَٰكَ, يَٰٓأَيُّهَا). Under standard Tariq ash-Shatibiyyah (used in most Mashaf prints and Al-Noor), Munfasil is held 4–5 Harakat. Under Tariq at-Tayyibat an-Nashr, Hafs also permits 2 Harakat for Munfasil — provided the reciter stays consistent throughout the session and obeys its connected rules (like no Sakt errors).',
        explanationUr:
          'جب حرفِ مدّہ کے بعد ہمزہ آ جائے تو مد لمبا ہو جاتا ہے: (۱) مدِ واجب متصل: حرفِ مدّہ اور ہمزہ ایک ہی کلمے میں ہوں جیسے جَآءَ، ٱلسَّمَآءِ۔ اس کا کھینچنا واجب ہے (۴ تا ۵ حرکات، اور آخری ہمزہ پر وقف ہو تو ۶ تک)۔ (۲) مدِ جائز منفصل: حرفِ مدّہ پہلے کلمے کے آخر میں اور ہمزہ دوسرے کلمے کے شروع میں ہو جیسے إِنَّآ أَعْطَيْنَٰكَ، قُوٓا۟ أَنفُسَكُمْ۔ طریقِ شاطبیہ (عام مروج طریقہ) میں اسے ۴ یا ۵ حرکات کھینچتے ہیں، جبکہ طریقِ طیبۃ النشر میں ۲ حرکات بھی جائز ہے بشرطیکہ پوری تلاوت میں یکسانیت برقرار رہے۔',
        mouthTongueGuidance:
          'Measure 4–5 beats mentally at an even tempo matching your recitation speed (Tahqeeq, Tadweer, or Hadr). Keep the vowel pure without squeezing the throat until the Hamza cleanly snaps at the end.',
        mouthTongueGuidanceUr:
          '۴ تا ۵ حرکات برابر رفتار سے کھینچیں اور آخر میں ہمزہ کو صاف جھٹکے کے ساتھ ادا کریں۔',
        examples: [
          {
            arabic: 'إِذَا جَآءَ نَصْرُ ٱللَّهِ',
            translit: 'Idhā jāāā’a naṣru-llāh',
            meaning: 'When the victory of Allah comes.',
            meaningUr: 'جب اللہ کی مدد آ جائے۔',
            ruleTag: 'Muttasil (4–5 beats)',
            ruleTagUr: 'مدِ واجب متصل (۴-۵ حرکات)',
            surahRef: 'An-Nasr 110:1',
            surahId: 110,
            ayahNum: 1,
            highlightColor: 'madd',
          },
          {
            arabic: 'إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ',
            translit: 'Innāāā a‘ṭaynāka l-Kawthar',
            meaning: 'Indeed, We have granted you Al-Kawthar.',
            meaningUr: 'بے شک ہم نے آپ کو کوثر عطا فرمائی۔',
            ruleTag: 'Munfasil (4–5 beats Shatibiyyah)',
            ruleTagUr: 'مدِ جائز منفصل (۴-۵ حرکات)',
            surahRef: 'Al-Kawthar 108:1',
            surahId: 108,
            ayahNum: 1,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 108,
          ayahNum: 1,
          label: 'Listen: Al-Kawthar 108:1 (Madd Jaiz Munfasil)',
          labelUr: 'سنیں: سورۃ الکوثر ۱۰۸:۱ (مدِ منفصل)',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Mixing 2 beats on Munfasil in one verse and 5 beats in the next verse within the same sitting.',
          'Compressing Madd Wajib Muttasil down to 2 counts like natural Madd.',
        ],
        commonMistakesUr: [
          'ایک ہی تلاوت میں کبھی منفصل کو ۲ اور کبھی ۵ حرکات کھینچ کر بے قاعدگی کرنا۔',
          'مدِ واجب متصل کو ۲ حرکات تک مختصر کر دینا۔',
        ],
        exercise: {
          title: 'Muttasil vs. Munfasil Classification',
          titleUr: 'متصل اور منفصل کا فرق',
          instruction: 'Inspect whether the Madd letter and Hamza share one word or cross two words.',
          instructionUr: 'دیکھیں کہ حرفِ مدّہ اور ہمزہ ایک کلمے میں ہیں یا الگ الگ:',
          items: [
            {
              id: 'm9l2-ex1',
              arabic: 'وَٱلسَّمَآءِ وَٱلطَّارِقِ',
              prompt: 'In وَٱلسَّمَآءِ, where is the Hamza relative to the Alif Madd?',
              promptUr: 'وَٱلسَّمَآءِ میں الفِ مدّہ اور ہمزہ کس حالت میں ہیں؟',
              options: [
                'Same word -> Madd Wajib Muttasil (4–5 beats)',
                'Two separate words -> Madd Jaiz Munfasil',
                'No Madd rule applies',
              ],
              optionsUr: [
                'ایک ہی کلمے میں -> مدِ واجب متصل (۴ تا ۵ حرکات)',
                'دو الگ کلمات میں -> مدِ جائز منفصل',
                'کوئی مد نہیں',
              ],
              correctIndex: 0,
              explanation: 'Both the Alif and ء are inside the single word السَّمَاءِ.',
              explanationUr: 'الف اور ہمزہ دونوں ایک ہی لفظ السَّمَاءِ کا حصہ ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm9l2-q1',
            type: 'madd_id',
            prompt: 'Why is يَٰٓأَيُّهَا classified as Madd Jaiz Munfasil even though it looks written together?',
            promptUr: 'يَٰٓأَيُّهَا لکھنے میں جڑا ہونے کے باوجود مدِ جائز منفصل کیوں کہلاتا ہے؟',
            arabicSnippet: 'يَٰٓأَيُّهَا',
            options: [
              'Because يَا (O) and أَيُّهَا are two separate grammatical words in Arabic',
              'Because it has a Shaddah on the Alif',
              'Because it precedes a Sukoon',
            ],
            optionsUr: [
              'کیونکہ عربی میں يَا (حرفِ ندا) اور أَيُّهَا دو الگ کلمات ہیں',
              'کیونکہ الف پر تشدید ہے',
              'کیونکہ اس کے بعد سکون ہے',
            ],
            correctIndex: 0,
            explanation: 'In Uthmani script يَا is joined visually, yet يَا + أَيُّهَا remain two distinct words (Munfasil Hukmi).',
            explanationUr: 'رسمِ عثمانی میں ملا کر لکھا گیا ہے مگر يَا اور أَيُّهَا دو مستقل کلمات ہیں۔',
          },
        ],
      },
      {
        id: 'm9-l3',
        moduleId: 'mod-9',
        lessonNumber: 3,
        title: 'Madd Lazim (6 Counts) — Kalimi & Harfi',
        titleUr: 'مدِ لازم (۶ حرکات) — کلمی اور حرفی',
        durationMin: 7,
        objectives: [
          'Recognize permanent Sukoon or Shaddah after a Madd letter forcing a mandatory 6-beat stretch.',
          'Differentiate Kalimi Muthaqqal/Mukhaffaf and Harfi Muthaqqal/Mukhaffaf (Huruf Muqatta’at).',
        ],
        objectivesUr: [
          'حرفِ مدّہ کے بعد اصلی سکون یا تشدید آنے پر لازمی ۶ حرکات کی پہچان۔',
          'مدِ لازم کلمی مثقل و مخفف اور حرفی مثقل و مخفف (حروفِ مقطعات) میں امتیاز۔',
        ],
        explanation:
          'Madd Lazim (Compulsory 6-count Madd) happens whenever an original, permanent Sukoon (whether written with Sukoon or fused inside a Shaddah) comes immediately after a Madd letter. All Qaris unanimously hold Madd Lazim for 6 Harakat! It divides into 4 types: (1) Kalimi Muthaqqal (in a word + Shaddah, e.g. وَلَا ٱلضَّآلِّينَ — stretch 6 beats then stress the doubled ل), (2) Kalimi Mukhaffaf (in a word + Sukoon without Shaddah — only one word in the Quran: ءَآلْـَٰٔنَ in Yunus 10:51 & 10:91), (3) Harfi Muthaqqal (in Surah opening letters where the 3-letter name merges via Idgham, e.g. الٓمٓ where the final م of لَامْ merges into مِيمْ), and (4) Harfi Mukhaffaf (opening letters with permanent Sukoon without merging, e.g. صٓ, قٓ, نٓ).',
        explanationUr:
          'جب حرفِ مدّہ کے بعد اصلی سکون یا تشدید آئے تو اسے مدِ لازم کہتے ہیں اور تمام قراء کے نزدیک اس کی مقدار ۶ حرکات ہے۔ اس کی ۴ اقسام ہیں: (۱) کلمی مثقل: لفظ میں حرفِ مدّہ کے بعد تشدید ہو جیسے وَلَا ٱلضَّآلِّينَ۔ (۲) کلمی مخفف: لفظ میں حرفِ مدّہ کے بعد تشدید کے بغیر اصلی سکون ہو (قرآن میں صرف ءَآلْـَٰٔنَ)۔ (۳) حرفی مثقل: حروفِ مقطعات میں مد کے بعد ادغام ہو جیسے الٓمٓ میں لام کا میم اگلے میم میں مدغم ہوتا ہے۔ (۴) حرفی مخفف: حروفِ مقطعات میں مد کے بعد سکون ہو مگر ادغام نہ ہو جیسے قٓ، صٓ، نٓ۔',
        mouthTongueGuidance:
          'Count 6 steady beats before dropping onto the Shaddah in الضَّالِّينَ; avoid bouncing or swallowing the 6th beat before the double Laam locks in.',
        mouthTongueGuidanceUr:
          'ٱلضَّآلِّينَ میں پورے ۶ حرکات مد کھینچ کر پھر تشدید والی لام پر وزن کے ساتھ اتریں۔',
        examples: [
          {
            arabic: 'وَلَا ٱلضَّآلِّينَ',
            translit: 'Wa laḍ-ḍāāāāāāllīn (6 beats into doubled ل)',
            meaning: 'And not of those who went astray.',
            meaningUr: 'اور نہ گمراہوں کے راستے پر۔',
            ruleTag: 'Madd Lazim Kalimi Muthaqqal (6)',
            ruleTagUr: 'مدِ لازم کلمی مثقل (۶ حرکات)',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
            highlightColor: 'madd',
          },
          {
            arabic: 'الٓمٓ',
            translit: 'Alif · Lāāāāāāmmmīīīīīīm (6 + 2 Ghunnah + 6)',
            meaning: 'Alif-Lam-Meem (Huruf Muqatta’at).',
            meaningUr: 'الم (حروفِ مقطعات)۔',
            ruleTag: 'Harfi Muthaqqal + Mukhaffaf',
            ruleTagUr: 'مدِ لازم حرفی (۶ حرکات)',
            surahRef: 'Al-Baqarah 2:1',
            surahId: 2,
            ayahNum: 1,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 7,
          label: 'Listen: Al-Fatihah 1:7 (وَلَا ٱلضَّآلِّينَ — 6 Counts)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۷ (وَلَا ٱلضَّآلِّينَ)',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Cutting Madd Lazim to 3–4 beats or skipping the Shaddah hold after الضَّآلِّينَ.',
          'Stretching Alif in الٓمٓ (Alif has no Madd letter in its middle!).',
        ],
        commonMistakesUr: [
          'ٱلضَّآلِّينَ کو ۶ حرکات پورا نہ کھینچنا یا لام کی تشدید کمزور کر دینا۔',
          'الٓمٓ میں پہلے حرف الف کو کھینچ دینا حالانکہ الف میں کوئی مد نہیں۔',
        ],
        exercise: {
          title: 'Decode the Opening Letters (كم عسل نقص)',
          titleUr: 'حروفِ مقطعات کی مقدار پہچانیں',
          instruction: '8 opening letters take 6 counts (كم عسل نقص), 5 take 2 counts (حي طهر), and Alif takes 0.',
          instructionUr: 'كم عسل نقص کے ۸ حروف ۶ حرکات اور حي طهر کے ۵ حروف ۲ حرکات کھینچے جاتے ہیں:',
          items: [
            {
              id: 'm9l3-ex1',
              arabic: 'طٰهٰ',
              prompt: 'In طٰهٰ (Surah Ta-Ha 20:1), both letters belong to حَيٌّ طَهُرَ. How long is each?',
              promptUr: 'طٰهٰ میں طا اور ہا دونوں حَيٌّ طَهُرَ میں سے ہیں، کتنی حرکات کھینچیں گے؟',
              options: [
                '2 Harakat each (Taa-Haa, natural Madd)',
                '6 Harakat each',
                '0 Harakat',
              ],
              optionsUr: [
                '۲، ۲ حرکات (طا ہا)',
                '۶، ۶ حرکات',
                'کوئی مد نہیں',
              ],
              correctIndex: 0,
              explanation: 'Letters of حَيٌّ طَهُرَ spell out as 2-letter sounds ending in Alif Madd, so they take 2 Harakat.',
              explanationUr: 'حَيٌّ طَهُرَ کے پانچوں حروف ۲ حرکات ہی کھینچے جاتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm9l3-q1',
            type: 'madd_id',
            prompt: 'How many Harakat is Madd Lazim across all types (Kalimi & Harfi)?',
            promptUr: 'مدِ لازم کی تمام اقسام میں کتنی حرکات کھینچنا ضروری ہے؟',
            options: ['6 Harakat', '2 Harakat', '3 Harakat'],
            optionsUr: ['۶ حرکات', '۲ حرکات', '۳ حرکات'],
            correctIndex: 0,
            explanation: 'Every Madd Lazim requires 6 full Harakat.',
            explanationUr: 'مدِ لازم کی ہر قسم میں ۶ حرکات کھینچنا متفقہ قاعدہ ہے۔',
          },
        ],
      },
      {
        id: 'm9-l4',
        moduleId: 'mod-9',
        lessonNumber: 4,
        title: 'Madd ‘Arid lis-Sukoon & Madd Leen',
        titleUr: 'مدِ عارض للسکون اور مدِ لین',
        durationMin: 6,
        objectives: [
          'Apply 2, 4, or 6 Harakat when stopping right after a Madd letter (Madd ‘Arid lis-Sukoon).',
          'Distinguish Madd Leen (وْ or يْ after Fathah before a temporary stop) from Madd Tabee’i.',
        ],
        objectivesUr: [
          'آیت یا لفظ کے آخر میں عارضی سکون کی وجہ سے ۲، ۴ یا ۶ حرکات مدِ عارض للسکون ادا کرنا۔',
          'واؤ اور یائے لین (ماقبل زبر) پر وقف کے وقت مدِ لین اور مدِ طبیعی کا فرق سمجھنا۔',
        ],
        explanation:
          'Madd ‘Arid lis-Sukoon (Presented Madd due to Temporary Stop) occurs when a Madd letter is the second-to-last letter of a word and you stop on the final letter (turning that final letter Sakin): e.g., ٱلْعَٰلَمِينَ -> ‘Ālamīīīīn. If you do not stop, it stays 2 counts; if you stop, you may choose 2, 4, or 6 counts (4 is balanced and standard; keep your chosen length consistent across verses). Madd Leen works identically when the second-to-last letter is a Sakin Waw or Yaa preceded by a Fathah (خَوْفٍ, بَيْتٍ, قُرَيْشٍ) and you stop on the final letter: you may stretch the Leen glide 2, 4, or 6 counts upon stopping (0 extra stretch when continuing).',
        explanationUr:
          'جب حرفِ مدّہ کے بعد آخری حرف پر وقف کی وجہ سے عارضی سکون آ جائے جیسے ٱلْعَٰلَمِينَ، رَحِيمٌ، نَسْتَعِينُ، تو اسے مدِ عارض للسکون کہتے ہیں۔ وقف کرنے پر اسے ۲، ۴ یا ۶ حرکات کھینچا جا سکتا ہے (۴ حرکات معتدل اور بہتر ہے)۔ اگر حروفِ لین (واؤ ساکن یا یائے ساکن ماقبل زبر) کے بعد آخری حرف پر وقف ہو جیسے قُرَيْشٍ، خَوْفٍ، ٱلْبَيْتِ تو اسے مدِ لین کہتے ہیں اور اس میں بھی وقف پر ۲، ۴ یا ۶ حرکات جائز ہیں (ملا کر پڑھنے میں لین صرف نرم ادا ہوتا ہے، لمبا نہیں)۔',
        mouthTongueGuidance:
          'For Madd Leen (e.g. خَوْف), hold the “a” vowel briefly and glide smoothly toward “w/y” without closing the lips too early on خَوْ—until the end of the hold.',
        mouthTongueGuidanceUr:
          'مدِ لین (جیسے خَوْف) میں زبر اور واؤ/یاء کی درمیانی نرمی کو لمبا کریں، ہونٹ آخری لمحے میں بند کریں۔',
        examples: [
          {
            arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
            translit: '...nasta‘īīīn (2, 4, or 6 beats at stop)',
            meaning: 'You alone we worship and You alone we ask for help.',
            meaningUr: 'ہم تیری ہی عبادت کرتے ہیں اور تجھی سے مدد مانگتے ہیں۔',
            ruleTag: 'Madd ‘Arid lis-Sukoon',
            ruleTagUr: 'مدِ عارض للسکون',
            surahRef: 'Al-Fatihah 1:5',
            surahId: 1,
            ayahNum: 5,
            highlightColor: 'madd',
          },
          {
            arabic: 'وَعَامَنَهُم مِّنْ خَوْفٍۭ',
            translit: 'Wa āmanahum min khawf (Madd Leen on stop)',
            meaning: 'And made them safe from fear.',
            meaningUr: 'اور انہیں خوف سے امن دیا۔',
            ruleTag: 'Madd Leen (2/4/6 at stop)',
            ruleTagUr: 'مدِ لین (وقف پر ۲/۴/۶)',
            surahRef: 'Quraysh 106:4',
            surahId: 106,
            ayahNum: 4,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 106,
          ayahNum: 4,
          label: 'Listen: Quraysh 106:4 (Madd Leen at End of Ayah)',
          labelUr: 'سنیں: سورۃ قریش ۱۰۶:۴ (مدِ لین)',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Pronouncing خَوْفٍ as “khōf” (a modern colloquial vowel) instead of crisp Arabic Fathah + Waw glide “khawf”.',
          'Turning Madd ‘Arid into 6 counts on one verse and abruptly 1 count on the next.',
        ],
        commonMistakesUr: [
          'خَوْف کو اردو/بولی کی طرح “خوف (khof)” پڑھ دینا بجائے زبر + واؤ (khawf) کے۔',
          'ایک سورت کے آخر میں عارض کی مقدار بے ترتیب کر دینا۔',
        ],
        exercise: {
          title: 'Choose the Matching Stop Rule',
          titleUr: 'وقف کے وقت درست مد چنیں',
          instruction: 'Identify whether the stopping word uses Madd ‘Arid or Madd Leen.',
          instructionUr: 'آیت کے آخری لفظ پر وقف کا درست قاعدہ منتخب کریں:',
          items: [
            {
              id: 'm9l4-ex1',
              arabic: 'فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ',
              prompt: 'Stopping on ٱلْبَيْتِ (Fathah on ب + يْ + ت) triggers which Madd?',
              promptUr: 'ٱلْبَيْتِ پر وقف کرنے سے کون سا مد ہوگا؟',
              options: [
                'Madd Leen (2, 4, or 6 counts)',
                'Madd Wajib Muttasil',
                'Madd Lazim Kalimi',
              ],
              optionsUr: [
                'مدِ لین (۲، ۴ یا ۶ حرکات)',
                'مدِ واجب متصل',
                'مدِ لازم کلمی',
              ],
              correctIndex: 0,
              explanation: 'Yaa Sakinah preceded by Fathah followed by a stop on ت is Madd Leen.',
              explanationUr: 'یائے ساکن ماقبل زبر کے بعد وقف ہونے کی وجہ سے مدِ لین ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm9l4-q1',
            type: 'madd_id',
            prompt: 'Which beat lengths are permitted on Madd ‘Arid lis-Sukoon when stopping?',
            promptUr: 'مدِ عارض للسکون پر وقف کرتے وقت کون سی حرکات جائز ہیں؟',
            options: ['2, 4, or 6 Harakat', 'Strictly 1 Harakah', 'Strictly 5 Harakat only'],
            optionsUr: ['۲، ۴ یا ۶ حرکات', 'صرف ۱ حرکت', 'صرف ۵ حرکات'],
            correctIndex: 0,
            explanation: 'Upon stopping, 2 (Qasr), 4 (Tawassut), or 6 (Tool) counts are all valid.',
            explanationUr: 'عارض للسکون میں ۲ (قصر)، ۴ (توسط) یا ۶ (طول) حرکات تینوں جائز ہیں۔',
          },
        ],
      },
      {
        id: 'm9-l5',
        moduleId: 'mod-9',
        lessonNumber: 5,
        title: 'Madd ‘Iwad & Madd Silah (Sughra & Kubra)',
        titleUr: 'مدِ عوض اور مدِ صلہ (صغریٰ و کبریٰ)',
        durationMin: 6,
        objectives: [
          'Substitute Fathatayn (ً) with a 2-count Alif when stopping (Madd ‘Iwad), except on Taa Marbutah (ة).',
          'Apply Madd Silah Sughra (2 counts) and Madd Silah Kubra (4–5 counts) on the masculine pronoun Ha (ـهُ / ـهِ).',
        ],
        objectivesUr: [
          'وقف کے وقت دو زبر (تنوین) کو الفِ مدّہ (۲ حرکات) میں بدلنا (مدِ عوض) اور گول تاء (ة) کا استثناء جاننا۔',
          'ہائے ضمیر پر مدِ صلہ صغریٰ (۲ حرکات) اور صلہ کبریٰ (۴ تا ۵ حرکات) کا نفاذ۔',
        ],
        explanation:
          '(1) Madd ‘Iwad (Compensation Madd): Whenever you STOP on a word ending in Fathatayn (two Fathahs, e.g., عَلِيمًا حَكِيمًا), the Noon sound of Tanween drops and is replaced by a 2-count Alif -> Ḥakīmā (NOT Ḥakīman). Important exception: Taa Marbutah with Fathatayn (رَحْمَةً) stops as a light Haa Sakinah (Raḥmah), NOT with an Alif! (2) Madd Silah (Connecting Pronoun Madd): When the singular masculine pronoun Haa (هُ / هِ) sits between TWO voweled letters, a tiny Waw/Yaa appears in the Mushaf: (a) Silah Sughra (next word does NOT start with Hamza -> 2 counts, e.g. إِنَّهُۥ كَانَ), (b) Silah Kubra (next word starts with Hamza -> 4–5 counts like Munfasil, e.g. مَالَهُۥٓ أَخْلَدَهُ). Note two famous Hafs exceptions: يَرْضَهُ لَكُمْ (Az-Zumar 39:7 has NO Silah) and فِيهِۦ مُهَانًا (Al-Furqan 25:69 HAS Silah despite Yaa before Haa).',
        explanationUr:
          '(۱) مدِ عوض: دو زبر (ـًا) والی تنوین پر وقف کرتے وقت نون کی آواز ہٹا کر ۲ حرکات الفِ مدّہ پڑھا جاتا ہے جیسے حَكِيمًا -> حَكِيمَا۔ استثناء: اگر گول تاء (ةً) پر دو زبر ہوں جیسے رَحْمَةً تو وقف میں ہائے ساکنہ (رَحْمَہْ) پڑھیں گے، الف نہیں لگائیں گے۔ (۲) مدِ صلہ: واحد مذکر غائب کی ہائے ضمیر (ہُ/ہِ) جب دو متحرک حروف کے درمیان ہو تو اگر اگلے لفظ کے شروع میں ہمزہ نہ ہو تو مدِ صلہ صغریٰ (۲ حرکات، جیسے إِنَّهُۥ كَانَ) اور اگر ہمزہ ہو تو مدِ صلہ کبریٰ (۴ تا ۵ حرکات، جیسے مَالَهُۥٓ أَخْلَدَهُ) ہوتا ہے۔',
        mouthTongueGuidance:
          'On Madd ‘Iwad (حَكِيمًا at stop), end cleanly with open Alif air and no nasal buzz. On Silah, treat the small trailing و/ي exactly like normal 2-count or 4–5 count Madd.',
        mouthTongueGuidanceUr:
          'مدِ عوض میں دو زبر کے وقف پر ناک کی آواز بالکل نہ آنے دیں بلکہ صاف ۲ حرکات الف ادا کریں۔',
        examples: [
          {
            arabic: 'عَلِيمًا حَكِيمًا',
            translit: 'Stop on last word: ‘Alīman Ḥakīmā (2 beats)',
            meaning: 'All-Knowing, All-Wise.',
            meaningUr: 'سب کچھ جاننے والا، کمال حکمت والا۔',
            ruleTag: 'Madd ‘Iwad (2 counts)',
            ruleTagUr: 'مدِ عوض (۲ حرکات)',
            surahRef: 'An-Nisa 4:11',
            surahId: 4,
            ayahNum: 11,
            highlightColor: 'madd',
          },
          {
            arabic: 'مَالَهُۥٓ أَخْلَدَهُۥ',
            translit: 'Mālahūūū akhladah',
            meaning: 'Thinking his wealth will make him immortal.',
            meaningUr: 'سمجھتا ہے کہ اس کا مال اسے ہمیشہ زندہ رکھے گا۔',
            ruleTag: 'Silah Kubra (4–5 beats)',
            ruleTagUr: 'مدِ صلہ کبریٰ (۴-۵ حرکات)',
            surahRef: 'Al-Humazah 104:3',
            surahId: 104,
            ayahNum: 3,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 104,
          ayahNum: 3,
          label: 'Listen: Al-Humazah 104:3 (Madd Silah Kubra)',
          labelUr: 'سنیں: سورۃ الہمزہ ۱۰۴:۳ (مدِ صلہ کبریٰ)',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Stopping on حَكِيمًا with the “n” sound instead of replacing Tanween with Alif.',
          'Adding an Alif when stopping on Taa Marbutah (saying “Raḥmatā” instead of “Raḥmah”).',
        ],
        commonMistakesUr: [
          'حَكِيمًا پر وقف میں بھی تنوین کا نون پڑھ دینا۔',
          'رَحْمَةً پر وقف کرتے وقت گول تاء کو الف لگا کر رَحْمَتَا پڑھ دینا۔',
        ],
        exercise: {
          title: 'Stop & Silah Check',
          titleUr: 'عوض اور صلہ کی مشق',
          instruction: 'Choose the correct recitation when stopping or continuing.',
          instructionUr: 'وقف اور صلہ کا درست طریقہ منتخب کریں:',
          items: [
            {
              id: 'm9l5-ex1',
              arabic: 'كَانَ تَوَّابًۢا',
              prompt: 'How do you pronounce تَوَّابًا when stopping at the end of An-Nasr 110:3?',
              promptUr: 'سورۃ النصر ۱۱۰:۳ کے آخر میں تَوَّابًا پر وقف کیسے کریں گے؟',
              options: [
                'Tawwābā (2-count Alif — Madd ‘Iwad)',
                'Tawwāban (with n sound)',
                'Tawwāb (with Qalqalah)',
              ],
              optionsUr: [
                'تَوَّابَا (دو حرکات الف — مدِ عوض)',
                'تَوَّابَنْ (تنوین باقی رکھ کر)',
                'تَوَّابْ (قلقلہ کے ساتھ)',
              ],
              correctIndex: 0,
              explanation: 'Stopping on Fathatayn (non-Taa Marbutah) produces 2-count Madd ‘Iwad.',
              explanationUr: 'دو زبر پر وقف کی وجہ سے تنوین الفِ مدّہ میں بدل کر مدِ عوض بن جاتی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm9l5-q1',
            type: 'mcq',
            prompt: 'How do you stop on a word ending with Taa Marbutah and Fathatayn, like جَنَّةً?',
            promptUr: 'گول تاء (ة) پر دو زبر ہوں جیسے جَنَّةً، تو وقف کیسے ہوگا؟',
            arabicSnippet: 'جَنَّةً',
            options: [
              'Drop Tanween and turn Taa Marbutah into a light Haa Sakinah (Jannah)',
              'Apply Madd ‘Iwad (Jannatā)',
              'Keep the n sound (Jannatan)',
            ],
            optionsUr: [
              'تنوین گرا کر گول تاء کو ہائے ساکنہ (جَنَّہْ) پڑھیں گے',
              'مدِ عوض لگا کر جَنَّتَا پڑھیں گے',
              'جَنَّتَنْ پڑھیں گے',
            ],
            correctIndex: 0,
            explanation: 'Taa Marbutah is exempt from Madd ‘Iwad and stops as Haa Sakinah.',
            explanationUr: 'گول تاء پر مدِ عوض نہیں ہوتا بلکہ وہ وقف میں ہائے ساکنہ بن جاتی ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm9-t1',
        type: 'madd_id',
        prompt: 'Which beat length applies to Madd Wajib Muttasil (e.g., ٱلسَّمَآءِ) in Hafs ‘an ‘Asim?',
        promptUr: 'روایتِ حفص میں مدِ واجب متصل (جیسے ٱلسَّمَآءِ) کی مقدار کتنی ہے؟',
        arabicSnippet: 'ٱلسَّمَآءِ',
        options: ['4–5 Harakat', '2 Harakat only', '1 Harakah'],
        optionsUr: ['۴ تا ۵ حرکات', 'صرف ۲ حرکات', '۱ حرکت'],
        correctIndex: 0,
        explanation: 'Madd Wajib Muttasil must be elongated for 4 to 5 Harakat.',
        explanationUr: 'مدِ واجب متصل کو ۴ تا ۵ حرکات کھینچنا واجب ہے۔',
      },
      {
        id: 'm9-t2',
        type: 'madd_id',
        prompt: 'What happens in ٱلْحَآقَّةُ (Madd letter followed directly by Shaddah inside one word)?',
        promptUr: 'ٱلْحَآقَّةُ میں حرفِ مدّہ کے بعد تشدید آنے پر کون سا مد ہوگا؟',
        arabicSnippet: 'ٱلْحَآقَّةُ',
        options: [
          'Madd Lazim Kalimi Muthaqqal (6 Harakat)',
          'Madd Jaiz Munfasil (4–5 Harakat)',
          'Madd Badal (2 Harakat)',
        ],
        optionsUr: [
          'مدِ لازم کلمی مثقل (۶ حرکات)',
          'مدِ جائز منفصل (۴ تا ۵ حرکات)',
          'مدِ بدل (۲ حرکات)',
        ],
        correctIndex: 0,
        explanation: 'A Madd letter immediately preceding a Shaddah inside a single word is Madd Lazim Kalimi Muthaqqal (6 beats).',
        explanationUr: 'ایک ہی کلمے میں حرفِ مدّہ کے بعد تشدید آئے تو مدِ لازم کلمی مثقل (۶ حرکات) ہوتا ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 10: TAFKHEEM & TARQEEQ (3 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-10',
    moduleNumber: 10,
    levelId: 'advanced',
    title: 'Tafkheem & Tarqeeq (Heaviness & Lightness)',
    titleUr: 'ماڈیول ۱۰: تفخیم و ترقیق (پُر اور باریک پڑھنا)',
    summary:
      'Always-heavy Isti’la letters (خ ص ض غ ط ظ ق), conditional letters (Alif, Laam of Allah, Raa), and always-light Istifal letters.',
    summaryUr:
      'ہمیشہ پُر پڑھے جانے والے حروفِ مستعلیہ (خُصَّ ضَغْطٍ قِظْ)، الف، لفظِ اللہ کے لام اور را کے تفخیم و ترقیق کے مکمل قواعد۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm10-l1',
        moduleId: 'mod-10',
        lessonNumber: 1,
        title: 'The 7 Isti’la Letters vs. Istifal (Always Heavy vs. Always Light)',
        titleUr: 'حروفِ مستعلیہ (ہمیشہ پُر) اور حروفِ مستفلہ (ہمیشہ باریک)',
        durationMin: 6,
        objectives: [
          'Memorize the 7 Isti’la letters gathered in خُصَّ ضَغْطٍ قِظْ.',
          'Prevent rounding lips forward when producing heavy letters (heaviness comes from raising the back tongue, NOT pouting lips!).',
        ],
        objectivesUr: [
          'ساتوں حروفِ مستعلیہ (خ ص ض غ ط ظ ق) کو یاد کرنا۔',
          'ہونٹ گول کیے بغیر زبان کی جڑ اٹھا کر پُر آواز پیدا کرنے کی مشق۔',
        ],
        explanation:
          'Tafkheem (تَفْخِيم) is fullness/resonance inside the mouth caused by raising the posterior root of the tongue toward the soft palate (Isti’la), echoing sound cleanly inside the oral cavity. Tarqeeq (تَرْقِيق) is keeping the back of the tongue low (Istifal) for a slender, bright sound. Seven letters are ALWAYS heavy: خ ص ض غ ط ظ ق (memorized as خُصَّ ضَغْطٍ قِظْ), ranked across 5 strength levels: highest when Fathah+Alif (قَالَ), then Fathah (صَبَرَ), then Dammah (يَقُولُ), then Sukoon (أَخْرَجَ), and mildest relative Tafkheem when Kasrah (قِيلَ). All remaining letters are ALWAYS light EXCEPT three conditional letters: Alif Madd, Laam in الله, and Raa.',
        explanationUr:
          'تفخیم کا مطلب زبان کی جڑ (پچھلا حصہ) تالو کی طرف اٹھا کر منہ کے اندر پُر اور گونج دار آواز پیدا کرنا ہے، جبکہ ترقیق میں زبان نیچے رہتی ہے اور آواز باریک نکلتی ہے۔ سات حروف ہمیشہ پُر ہوتے ہیں جن کا مجموعہ خُصَّ ضَغْطٍ قِظْ ہے (خ ص ض غ ط ظ ق)۔ ان میں زبر+الف سب سے زیادہ پُر (قَالَ)، پھر زبر، پھر پیش، پھر سکون اور زیر کے ساتھ سب سے ہلکی تفخیم ہوتی ہے (لیکن پھر بھی باریک حروف سے پُر رہتے ہیں)۔ باقی تمام حروف ہمیشہ باریک ہیں سوائے تین کے جن کی حالت بدلتی ہے: الفِ مدّہ، لفظِ اللہ کا لام، اور را۔',
        mouthTongueGuidance:
          'Watch yourself in a mirror: on طَا or خَا, keep your lips relaxed and natural — only use lip rounding for Dammah! All Tafkheem happens inside the mouth.',
        mouthTongueGuidanceUr:
          'آئینے میں دیکھیں: زبر والے حروفِ مستعلیہ (طَا، خَا) میں ہونٹ آگے کو گول نہ کریں؛ پُر آواز صرف زبان کا پچھلا حصہ اٹھانے سے آتی ہے۔',
        examples: [
          {
            arabic: 'صِرَٰطَ ٱلَّذِينَ',
            translit: 'Ṣirāṭa-lladhīna (heavy ص and ط; light ذ and ل)',
            meaning: 'The path of those…',
            meaningUr: 'ان لوگوں کا راستہ…',
            ruleTag: 'Isti’la vs Istifal Balance',
            ruleTagUr: 'تفخیم و ترقیق کا توازن',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'فَٱنْصَبْ',
            translit: 'Fanṣab (keep ن/ف light before heavy ص)',
            meaning: 'Then stand up for worship.',
            meaningUr: 'تو عبادت میں محنت کریں۔',
            ruleTag: 'Protecting Light Neighbor',
            ruleTagUr: 'باریک حرف کی حفاظت',
            surahRef: 'Ash-Sharh 94:7',
            surahId: 94,
            ayahNum: 7,
            highlightColor: 'tafkheem',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 6,
          label: 'Listen: Al-Fatihah 1:6 (ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۶',
        },
        diagramType: 'pairs',
        commonMistakes: [
          'Making a light neighbor heavy because an Isti’la letter is nearby (e.g. saying مَخْمَصَة with heavy م, or وَالْأَرْضِ with heavy ء).',
          'Rounding lips during Fathah on ص/ض/ط/ظ/ق/خ/غ.',
        ],
        commonMistakesUr: [
          'پُر حرف کے پڑوس میں موجود باریک حرف کو بھی پُر کر دینا (مثلاً أَرْض میں ہمزہ یا خَلَقَ میں لام کو موٹا پڑھ دینا)۔',
          'زبر والے پُر حروف میں ہونٹ گول کر دینا۔',
        ],
        exercise: {
          title: 'Heavy vs. Light Separation',
          titleUr: 'پُر اور باریک کی علیحدگی',
          instruction: 'Identify which letters remain heavy and which stay light inside one word.',
          instructionUr: 'ایک ہی لفظ کے اندر پُر اور باریک حروف کی شناخت کریں:',
          items: [
            {
              id: 'm10l1-ex1',
              arabic: 'خَلَقَ',
              prompt: 'In خَلَقَ (He created), which letter in the middle MUST remain light?',
              promptUr: 'لفظ خَلَقَ میں درمیان والا کون سا حرف لازماً باریک رہنا چاہیے؟',
              options: [
                'ل (Laam) — keep “L” light between heavy خ and heavy ق',
                'خ (Khaa)',
                'ق (Qaaf)',
              ],
              optionsUr: [
                'ل (لام) — دو پُر حروف خ اور ق کے درمیان لام کو باریک رکھیں',
                'خ',
                'ق',
              ],
              correctIndex: 0,
              explanation: 'خ and ق are Isti’la (heavy), while ل is Istifal (always light outside Allah).',
              explanationUr: 'خ اور ق مستعلیہ ہیں مگر درمیان میں ل مستفلہ ہے جسے باریک رکھنا لازم ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm10l1-q1',
            type: 'mcq',
            prompt: 'Which formula contains all 7 permanently heavy Arabic letters?',
            promptUr: 'تمام ۷ ہمیشہ پُر پڑھے جانے والے حروف کس جملے میں جمع ہیں؟',
            options: ['خُصَّ ضَغْطٍ قِظْ', 'قُطْبُ جَدٍّ', 'يَرْمَلُونَ'],
            optionsUr: ['خُصَّ ضَغْطٍ قِظْ', 'قُطْبُ جَدٍّ', 'يَرْمَلُونَ'],
            correctIndex: 0,
            explanation: 'خ ص ض غ ط ظ ق form the 7 letters of Isti’la.',
            explanationUr: 'خ، ص، ض، غ، ط، ظ، ق ساتوں حروفِ مستعلیہ خُصَّ ضَغْطٍ قِظْ میں ہیں۔',
          },
        ],
      },
      {
        id: 'm10-l2',
        moduleId: 'mod-10',
        lessonNumber: 2,
        title: 'Rules of Raa (ر) — Heavy, Light & Conditional',
        titleUr: 'را (ر) کے تفخیم و ترقیق کے مکمل قواعد',
        durationMin: 7,
        objectives: [
          'Recite Raa heavy on Fathah/Dammah and light on Kasrah.',
          'Handle Raa Sakinah using the preceding vowel and special exception cases (فِرْقٍ, مِصْرَ, بِقِطْرٍ).',
        ],
        objectivesUr: [
          'زبر اور پیش پر را کو پُر، جبکہ زیر پر را کو باریک پڑھنا۔',
          'رائے ساکنہ کے لیے ماقبل کی حرکت اور استثنائی الفاظ (جیسے فِرْقٍ، مِصْرَ) کو سمجھنا۔',
        ],
        explanation:
          'Raa (ر) shifts between Tafkheem (heavy) and Tarqeeq (light) based on vowels: (A) HEAVY Raa: (1) Raa with Fathah or Dammah (رَبِّ, رُزِقْنَا), (2) Raa Sakinah preceded by Fathah or Dammah (مَرْيَمَ, قُرْءَان), (3) Raa Sakinah preceded by Kasrah followed by an un-kasra’d Isti’la letter in the SAME word (قِرْطَاسٍ, مِرْصَادًا), or (4) Raa Sakinah preceded by Hamzatul Wasl (ٱرْجِعِي). (B) LIGHT Raa: (1) Raa with Kasrah (رِزْقًا, كَرِيمٍ), (2) Raa Sakinah preceded by an original Kasrah with no Isti’la letter after it (فِرْعَوْنَ), (3) Raa made Sakin by stopping after Yaa Sakinah (خَيْرٌ, قَدِيرٌ -> stop light). (C) BOTH PERMITTED (with slight preference): فِرْقٍ (Ash-Shu’ara 26:63 — Raa light or heavy when continuing), مِصْرَ (heavy preferred at stop), and أَسْرِ / يَسْرِ (light preferred at stop).',
        explanationUr:
          'حرف را (ر) حالات کے مطابق پُر یا باریک پڑھا جاتا ہے: (الف) را کب پُر ہوگی: (۱) را پر زبر یا پیش ہو جیسے رَبِّ، رُزِقْنَا، (۲) را ساکن ہو اور ماقبل زبر یا پیش ہو جیسے قُرْءَان، مَرْيَم، (۳) را ساکن کے ماقبل ہمزۃ الوصل ہو جیسے ٱرْجِعِي، یا ماقبل عارضی زیر ہو، (۴) را ساکن کے ماقبل اصلی زیر ہو مگر اسی کلمے میں فوراً بعد غیر مکسور حرفِ مستعلیہ آ جائے جیسے مِرْصَاد، قِرْطَاس۔ (ب) را کب باریک ہوگی: (۱) را کے نیچے زیر ہو جیسے كَرِيم، رِزْقًا، (۲) را ساکن کے ماقبل اصلی زیر ہو اور بعد میں مستعلیہ نہ ہو جیسے فِرْعَوْن، (۳) وقف کی وجہ سے ساکن ہو اور اس سے پہلے یائے ساکن ہو جیسے خَيْرٌ، قَدِيرٌ۔',
        mouthTongueGuidance:
          'For heavy Raa, lift the back of the tongue slightly while keeping a gentle single tap (avoid aggressive rolling/trilling like multiple rrr’s!). For light Raa, flatten the back tongue completely.',
        mouthTongueGuidanceUr:
          'پُر را میں زبان کی نوک پر ہلکی سی لرزش کافی ہے (زور زور سے “ررر” تکراری آواز نہ بنائیں)؛ باریک را میں زبان کا پچھلا حصہ نیچے رکھیں۔',
        examples: [
          {
            arabic: 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
            translit: 'Ar-Raḥmāni r-Raḥīm (both ر are heavy)',
            meaning: 'The Most Gracious, the Most Merciful.',
            meaningUr: 'نہایت مہربان، بے حد رحم والا۔',
            ruleTag: 'Heavy Raa (Fathah)',
            ruleTagUr: 'رائے مفخمہ (زبر)',
            surahRef: 'Al-Fatihah 1:3',
            surahId: 1,
            ayahNum: 3,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'إِنَّهُۥ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ',
            translit: '...Qadīīīr (stop on ر after يْ -> Light Raa!)',
            meaning: 'Indeed He is over all things competent.',
            meaningUr: 'بے شک وہ ہر چیز پر قادر ہے۔',
            ruleTag: 'Light Raa (Stop after يْ)',
            ruleTagUr: 'رائے مرققہ (وقف بعد یْ)',
            surahRef: 'Al-Baqarah 2:20',
            surahId: 2,
            ayahNum: 20,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 2,
          ayahNum: 20,
          label: 'Listen: Al-Baqarah 2:20 (Light Raa on قَدِيرٌ)',
          labelUr: 'سنیں: سورۃ البقرہ ۲:۲۰ (قَدِيرٌ)',
        },
        diagramType: 'pairs',
        commonMistakes: [
          'Pronouncing قَدِيرٌ or بَصِيرٌ with a heavy Raa at stop instead of light Raa after Yaa Sakinah.',
          'Over-trilling (Takreer) Shaddah on الرَّحْمَٰنِ instead of a clean single doubled tap.',
        ],
        commonMistakesUr: [
          'قَدِيرٌ یا بَصِيرٌ پر وقف کرتے وقت یائے ساکن کے باوجود را کو پُر پڑھ دینا۔',
          'ٱلرَّحْمَٰنِ میں تشدید پر را کو بار بار جھٹکا دے کر تکراری آواز نکالنا۔',
        ],
        exercise: {
          title: 'Heavy or Light Raa Decision',
          titleUr: 'را کے پُر یا باریک ہونے کا فیصلہ',
          instruction: 'Examine the vowel on Raa (or before it at stop).',
          instructionUr: 'را کی حرکت اور ماقبل کو دیکھ کر درست جواب چنیں:',
          items: [
            {
              id: 'm10l2-ex1',
              arabic: 'فَبَشِّرْهُم',
              prompt: 'How is the Raa in فَبَشِّرْهُم pronounced?',
              promptUr: 'فَبَشِّرْهُم میں را ساکن کیسے پڑھی جائے گی؟',
              options: [
                'Light (Tarqeeq) — Raa Sakinah preceded by Kasrah on ش and followed by ه (not Isti’la)',
                'Heavy (Tafkheem)',
                'Silent',
              ],
              optionsUr: [
                'باریک (ترقیق) — را ساکن سے پہلے زیر ہے اور بعد میں مستعلیہ نہیں',
                'پُر (تفخیم)',
                'خاموش',
              ],
              correctIndex: 0,
              explanation: 'Preceding letter has Kasrah and ه is light, so Raa is Muraqqaqah.',
              explanationUr: 'ش کے نیچے زیر ہے اور بعد والا حرف ہ باریک ہے، اس لیے را باریک ہوگی۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm10l2-q1',
            type: 'mcq',
            prompt: 'Why is Raa Sakinah heavy in مِرْصَادًا despite having a Kasrah before it?',
            promptUr: 'مِرْصَادًا میں را ساکن سے پہلے زیر ہونے کے باوجود را پُر کیوں ہے؟',
            arabicSnippet: 'مِرْصَادًا',
            options: [
              'Because an un-kasra’d Isti’la letter (ص) immediately follows Raa in the same word',
              'Because م is always heavy',
              'Because it occurs at the end of an ayah',
            ],
            optionsUr: [
              'کیونکہ اسی کلمے میں را کے فوراً بعد حرفِ مستعلیہ (ص) موجود ہے',
              'کیونکہ میم ہمیشہ پُر ہوتا ہے',
              'کیونکہ یہ آیت کے آخر میں ہے',
            ],
            correctIndex: 0,
            explanation: 'An Isti’la letter (ص ط ق) immediately following Raa Sakinah pulls the tongue root up.',
            explanationUr: 'قرآن کے پانچ مخصوص الفاظ (جیسے مِرْصَادًا، قِرْطَاسٍ) میں را کے بعد مستعلیہ آنے سے را پُر ہو جاتی ہے۔',
          },
        ],
      },
      {
        id: 'm10-l3',
        moduleId: 'mod-10',
        lessonNumber: 3,
        title: 'Rules of Laam & Alif (Lafz al-Jalalah الله)',
        titleUr: 'لفظِ اللہ کے لام اور الف کے تفخیم و ترقیق کے قواعد',
        durationMin: 5,
        objectives: [
          'Pronounce Laam in الله heavy after Fathah or Dammah and light after Kasrah.',
          'Follow the rule of Alif Madd: heavy after a heavy letter, light after a light letter.',
        ],
        objectivesUr: [
          'لفظِ اللہ کے لام کو زبر یا پیش کے بعد پُر اور زیر کے بعد باریک پڑھنا۔',
          'الفِ مدّہ کے اپنے ماقبل حرف کے تابع ہونے (پُر کے بعد پُر، باریک کے بعد باریک) کا اصول۔',
        ],
        explanation:
          'Alif Madd has NO independent heaviness or lightness of its own — it simply mirrors the letter immediately preceding it! After a heavy letter (خَالِدِينَ, ظَالِمِينَ) Alif sounds full; after a light letter (كَانَ, مَالِكِ) Alif must remain thin and bright. As for the majestic name الله (Lafz al-Jalalah) or اللَّهُمَّ: its Laam is ALWAYS heavy if preceded by Fathah (هُوَ ٱللَّهُ, قَالَ ٱللَّهُ) or Dammah (عَبْدُ ٱللَّهِ, نَصْرُ ٱللَّهِ), and ALWAYS light (Tarqeeq) if preceded by Kasrah (بِسْمِ ٱللَّهِ, قُلِ ٱللَّهُمَّ). Every other Laam in the Quran is ALWAYS light in Hafs ‘an ‘Asim.',
        explanationUr:
          'الفِ مدّہ کی اپنی کوئی الگ کیفیت نہیں بلکہ یہ ماقبل حرف کے تابع ہوتا ہے: اگر اس سے پہلے پُر حرف ہو جیسے خَالِدِينَ تو الف پُر ہوگا، اور اگر باریک حرف ہو جیسے كَانَ تو الف باریک ہوگا۔ لفظِ اللہ (اور اللَّهُمَّ) کا لام اگر ماقبل زبر یا پیش ہو (جیسے قَالَ ٱللَّهُ، عَبْدُ ٱللَّهِ) تو پُر پڑھا جائے گا، اور اگر ماقبل زیر ہو (جیسے بِسْمِ ٱللَّهِ، لِلَّهِ) تو باریک پڑھا جائے گا۔ اس کے علاوہ قرآنِ مجید میں باقی تمام لام روایتِ حفص میں ہمیشہ باریک رہتے ہیں۔',
        mouthTongueGuidance:
          'In بِسْمِ ٱللَّهِ, do not elevate the back of the tongue — let “Bismillāh” sound clean and slender; in قُلْ هُوَ ٱللَّهُ أَحَدٌ, raise the back tongue cleanly on Laam because هُوَ ends in Fathah.',
        mouthTongueGuidanceUr:
          'بِسْمِ ٱللَّهِ میں ماقبل زیر کی وجہ سے لام بالکل باریک رکھیں، جبکہ قُلْ هُوَ ٱللَّهُ میں و کی زبر کی وجہ سے لام پُر ادا کریں۔',
        examples: [
          {
            arabic: 'بِسْمِ ٱللَّهِ',
            translit: 'Bismillāh (Kasrah on م -> Light Laam)',
            meaning: 'In the name of Allah.',
            meaningUr: 'اللہ کے نام سے۔',
            ruleTag: 'Light Lafz al-Jalalah',
            ruleTagUr: 'لفظِ اللہ کا باریک لام',
            surahRef: 'Al-Fatihah 1:1',
            surahId: 1,
            ayahNum: 1,
            highlightColor: 'izhar',
          },
          {
            arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
            translit: 'Qul huwAllāhu aḥad (Fathah on و -> Heavy Laam)',
            meaning: 'Say, He is Allah, the One.',
            meaningUr: 'کہہ دو وہ اللہ ایک ہے۔',
            ruleTag: 'Heavy Lafz al-Jalalah',
            ruleTagUr: 'لفظِ اللہ کا پُر لام',
            surahRef: 'Al-Ikhlas 112:1',
            surahId: 112,
            ayahNum: 1,
            highlightColor: 'tafkheem',
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 1,
          label: 'Listen: Al-Ikhlas 112:1 (Heavy Laam in الله)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۱',
        },
        diagramType: 'pairs',
        commonMistakes: [
          'Making the Laam in بِسْمِ ٱللَّهِ heavy out of habit.',
          'Making the Laam in وَعَلَى ٱللَّهِ light instead of heavy (it is preceded by Fathah).',
        ],
        commonMistakesUr: [
          'بِسْمِ ٱللَّهِ یا لِلَّهِ میں زیر کے باوجود لام کو موٹا پڑھ دینا۔',
          'عَلَى ٱللَّهِ میں زبر کے بعد لام کو باریک کر دینا۔',
        ],
        exercise: {
          title: 'Lafz al-Jalalah Heavy vs. Light',
          titleUr: 'لفظِ اللہ کے لام کی مشق',
          instruction: 'Check the vowel immediately preceding الله.',
          instructionUr: 'لفظِ اللہ سے فوراً پہلے کی حرکت دیکھیں:',
          items: [
            {
              id: 'm10l3-ex1',
              arabic: 'إِنَّ دِينَ ٱللَّهِ',
              prompt: 'How is the Laam of الله read in إِنَّ دِينَ ٱللَّهِ?',
              promptUr: 'إِنَّ دِينَ ٱللَّهِ میں لفظِ اللہ کا لام کیسا پڑھا جائے گا؟',
              options: [
                'Heavy (Tafkheem) — preceded by Fathah on نَ',
                'Light (Tarqeeq)',
                'Skipped completely',
              ],
              optionsUr: [
                'پُر (تفخیم) — نون پر زبر ہونے کی وجہ سے',
                'باریک (ترقیق)',
                'گرا دیا جائے گا',
              ],
              correctIndex: 0,
              explanation: 'The vowel immediately before الله is Fathah on دِينَ, making the Laam heavy.',
              explanationUr: 'دِينَ کے نون پر زبر ہے، اس لیے لفظِ اللہ کا لام پُر پڑھا جائے گا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm10l3-q1',
            type: 'mcq',
            prompt: 'Which statement accurately describes Alif Madd (ا) with respect to Tafkheem & Tarqeeq?',
            promptUr: 'تفخیم و ترقیق کے اعتبار سے الفِ مدّہ کا صحیح اصول کیا ہے؟',
            options: [
              'Alif follows the letter before it: heavy after heavy letters, light after light letters',
              'Alif is always heavy everywhere',
              'Alif is always light even after ط or ص',
            ],
            optionsUr: [
              'الف اپنے ماقبل کے تابع ہوتا ہے: پُر حرف کے بعد پُر اور باریک کے بعد باریک',
              'الف ہمیشہ پُر ہوتا ہے',
              'الف ہمیشہ باریک ہوتا ہے',
            ],
            correctIndex: 0,
            explanation: 'Unlike Laam, Alif depends strictly on the letter immediately before it.',
            explanationUr: 'الف خود سے پُر یا باریک نہیں ہوتا بلکہ اپنے ماقبل حرف کے مطابق ادا ہوتا ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm10-t1',
        type: 'word_spot',
        prompt: 'In أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ, how is the Raa in ٱلْقُرْءَانَ pronounced?',
        promptUr: 'ٱلْقُرْءَانَ میں رائے ساکنہ کس طرح ادا ہوگی؟',
        arabicSnippet: 'ٱلْقُرْءَانَ',
        options: [
          'Heavy (Tafkheem) — Raa Sakinah preceded by Dammah on ق',
          'Light (Tarqeeq)',
          'Qalqalah',
        ],
        optionsUr: [
          'پُر (تفخیم) — را ساکن سے پہلے ق پر پیش ہونے کی وجہ سے',
          'باریک (ترقیق)',
          'قلقلہ',
        ],
        correctIndex: 0,
        explanation: 'Dammah before Raa Sakinah triggers Tafkheem.',
        explanationUr: 'را ساکن سے پہلے پیش ہو تو را پُر پڑھی جاتی ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 11: SPECIAL PRONUNCIATION RULES (3 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-11',
    moduleNumber: 11,
    levelId: 'advanced',
    title: 'Special Pronunciation Rules (Wasl, Qat’, Sun/Moon & Hafs Exceptions)',
    titleUr: 'ماڈیول ۱۱: خاص قواعدِ قراءت (ہمزۃ الوصل، حروفِ شمسی و قمری اور روایتِ حفص کے خاص نکات)',
    summary:
      'Hamzatul Wasl vs Hamzatul Qat’, Rules of Alif, Laam Shamsiyyah vs Qamariyyah, Noon/Meem Mushaddadah, Sakt, Tasheel, and Imalah.',
    summaryUr:
      'ہمزۃ الوصل اور ہمزۃ القطع، الف کے قواعد، لامِ شمسی و قمری، مشدد حروف اور روایتِ حفص کے خاص الفاظ (سکتہ، تسہیل، امالہ)۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm11-l1',
        moduleId: 'mod-11',
        lessonNumber: 1,
        title: 'Hamzatul Wasl (ٱ) vs. Hamzatul Qat’ (أ إ ء)',
        titleUr: 'ہمزۃ الوصل (ٱ) اور ہمزۃ القطع (أ إ ء)',
        durationMin: 6,
        objectives: [
          'Drop Hamzatul Wasl smoothly when joining from the previous word; pronounce it only when starting on that word.',
          'Know the vowel rule for starting on Hamzatul Wasl in verbs (3rd-letter Dammah vs. Fathah/Kasrah) and nouns (ٱل = Fathah).',
        ],
        objectivesUr: [
          'ملا کر پڑھنے کی صورت میں ہمزۃ الوصل کو گرا دینا اور ابتدا کے وقت درست حرکت لگانا۔',
          'فعل میں تیسرے حرف کی حرکت کے مطابق پیش یا زیر سے ابتدا کرنے کا قاعدہ۔',
        ],
        explanation:
          'Hamzatul Qat’ (أ إ ؤ ئ ء) is a true consonant that is ALWAYS pronounced whether you start on it or continue past it (e.g., إِنَّ, أَنزَلْنَا). Hamzatul Wasl (marked in Uthmani Mashaf with a small Saad head ٱ) is a temporary “connecting” Alif: when you join from a previous word, ٱ drops completely (وَٱلْعَصْرِ = Wal-‘Asr, NOT Wa-al-‘Asr). When STARTING directly on a word with ٱ: (1) With ٱلـ (definite article, e.g., ٱلْحَمْدُ), always start with Fathah (Al-). (2) In verbs, count to the 3rd root letter: if the 3rd letter has an original Dammah (ٱدْعُ, ٱسْجُدُوا), start with Dammah (Ud‘u); if the 3rd letter has Fathah or Kasrah (ٱهْدِنَا, ٱقْرَأْ, ٱسْتَغْفِرْ), start with Kasrah (Ihdinā). Watch out for the 5 tricky verbs whose 3rd letter has a temporary Dammah (ٱمْشُوا۟, ٱقْضُوا۟, ٱبْنُوا۟, ٱئْتُوا۟, ٱمْرُؤٌ) — those start with Kasrah!',
        explanationUr:
          'ہمزۃ القطع (أ إ ء) ہر حال میں پڑھا جاتا ہے خواہ ابتدا ہو یا وصل۔ جبکہ ہمزۃ الوصل (مصحف میں اس کے اوپر چھوٹی سی صاد ٱ بنی ہوتی ہے) صرف ابتدا میں پڑھا جاتا ہے اور پچھلے لفظ سے ملا کر پڑھنے پر گر جاتا ہے (جیسے وَٱلْعَصْرِ میں وصل پر الف نہیں پڑھیں گے)۔ اگر ٱ سے ابتدا کرنی ہو تو: (۱) الف لام (ٱلـ) پر ہمیشہ زبر لگائیں (ٱلْحَمْدُ = اَلْحَمْدُ)۔ (۲) فعل میں تیسرے حرف کو دیکھیں: اگر تیسرے حرف پر اصلی پیش ہو تو پیش سے شروع کریں (ٱدْعُ = اُدْعُ)، اور اگر زبر یا زیر ہو تو زیر سے شروع کریں (ٱهْدِنَا = اِهْدِنَا، ٱقْرَأْ = اِقْرَأْ)۔ (۳) پانچ خاص افعال (ٱمْشُوا، ٱقْضُوا، ٱبْنُوا، ٱئْتُوا) میں پیش عارضی ہے اس لیے زیر سے ابتدا ہوگی۔',
        mouthTongueGuidance:
          'In ٱهْدِنَا ٱلصِّرَٰطَ, start ٱهْدِنَا with crisp Kasrah “Ihdinaṣ-ṣirāṭa” — do NOT re-pronounce a glottal stop before ص.',
        mouthTongueGuidanceUr:
          'ٱهْدِنَا ٱلصِّرَٰطَ میں ابتدا میں زیر کے ساتھ “اِھْدِنَا” کہیں اور پھر ص پر ملا دیں، بیچ میں دوبارہ الف نہ نکالیں۔',
        examples: [
          {
            arabic: 'ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ',
            translit: 'Start: Ud‘u (3rd letter ع has Dammah -> Dammah)',
            meaning: 'Invite to the way of your Lord.',
            meaningUr: 'اپنے رب کے راستے کی طرف دعوت دو۔',
            ruleTag: 'Verb Wasl (Dammah)',
            ruleTagUr: 'ہمزۃ الوصل پیش کے ساتھ',
            surahRef: 'An-Nahl 16:125',
            surahId: 16,
            ayahNum: 125,
            highlightColor: 'izhar',
          },
          {
            arabic: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ',
            translit: 'Start: Ihdinā (3rd letter د has Kasrah) -> join directly to ṣ-ṣirāṭ',
            meaning: 'Guide us to the straight path.',
            meaningUr: 'ہمیں سیدھے راستے کی ہدایت دے۔',
            ruleTag: 'Verb Wasl (Kasrah) + Connected ٱ',
            ruleTagUr: 'ہمزۃ الوصل زیر کے ساتھ',
            surahRef: 'Al-Fatihah 1:6',
            surahId: 1,
            ayahNum: 6,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 6,
          label: 'Listen: Al-Fatihah 1:6 (Hamzatul Wasl Start & Join)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۶',
        },
        diagramType: 'none',
        commonMistakes: [
          'Inserting a pause and glottal stop “A” on ٱلْـ in the middle of a phrase instead of connecting smoothly.',
          'Starting ٱقْضُوا with “Uqḍū” instead of “Iqḍū” (the Dammah on ض is temporary).',
        ],
        commonMistakesUr: [
          'دو الفاظ کے درمیان ٱلـ پر ہمزہ الگ سے بول کر ربط توڑ دینا۔',
          'ٱبْنُوا یا ٱمْشُوا کو پیش سے شروع کر دینا حالانکہ وہاں زیر سے ابتدا واجب ہے۔',
        ],
        exercise: {
          title: 'Start on Hamzatul Wasl',
          titleUr: 'ہمزۃ الوصل سے ابتدا کی مشق',
          instruction: 'Choose the right opening vowel if you begin reading directly at this word.',
          instructionUr: 'اگر ان الفاظ سے تلاوت شروع کریں تو پہلی حرکت کیا ہوگی؟',
          items: [
            {
              id: 'm11l1-ex1',
              arabic: 'ٱقْرَأْ بِٱسْمِ رَبِّكَ',
              prompt: 'How do you pronounce ٱقْرَأْ at the start of Surah Al-‘Alaq 96:1?',
              promptUr: 'سورۃ العلق ۹۶:۱ کے شروع میں ٱقْرَأْ کیسے پڑھا جائے گا؟',
              options: [
                'Iqra’ (with Kasrah, because the 3rd letter ر has Fathah)',
                'Uqra’ (with Dammah)',
                'Aqra’ (with Fathah)',
              ],
              optionsUr: [
                'اِقْرَأْ (زیر کے ساتھ، کیونکہ تیسرے حرف را پر زبر ہے)',
                'اُقْرَأْ (پیش کے ساتھ)',
                'اَقْرَأْ (زبر کے ساتھ)',
              ],
              correctIndex: 0,
              explanation: 'For verbs whose 3rd letter carries Fathah or Kasrah, Hamzatul Wasl begins with Kasrah.',
              explanationUr: 'فعل کے تیسرے حرف پر زبر یا زیر ہو تو ہمزۃ الوصل پر زیر لگاتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm11l1-q1',
            type: 'mcq',
            prompt: 'When you join قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ continuously, what happens to ٱ before النَّاسِ?',
            promptUr: 'بِرَبِّ ٱلنَّاسِ کو ملا کر پڑھنے پر ٱ کا کیا ہوتا ہے؟',
            arabicSnippet: 'بِرَبِّ ٱلنَّاسِ',
            options: [
              'It drops silently — read Birabbin-nās',
              'It is pronounced as a sharp “A” — Birabbi al-nās',
              'It receives Ghunnah',
            ],
            optionsUr: [
              'وہ گر جاتا ہے اور براہِ راست ب کو نون میں ملا کر بِرَبِّنَّاس پڑھتے ہیں',
              'الگ سے اَل پڑھا جاتا ہے',
              'اس پر غنہ ہوتا ہے',
            ],
            correctIndex: 0,
            explanation: 'Hamzatul Wasl is only pronounced when beginning directly on that word; when connected, it drops.',
            explanationUr: 'ہمزۃ الوصل صرف ابتدا میں پڑھا جاتا ہے، وصل (ملانے) میں گر جاتا ہے۔',
          },
        ],
      },
      {
        id: 'm11-l2',
        moduleId: 'mod-11',
        lessonNumber: 2,
        title: 'Laam Shamsiyyah vs. Laam Qamariyyah & Rules of Alif',
        titleUr: 'لامِ شمسی و قمری اور الف کے خاص قواعد (صفر مستدیر و مستطیل)',
        durationMin: 6,
        objectives: [
          'Differentiate Moon Letters (إِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ — Laam is pronounced clearly) from Sun Letters (Laam merges via Shaddah).',
          'Read the two Uthmani Alif circles correctly: round zero (ا۟ = never pronounced) vs. oval zero (أَنَا۠ = drop in join, keep in stop).',
        ],
        objectivesUr: [
          'قمری حروف (لامِ تعریف واضح پڑھا جاتا ہے) اور شمسی حروف (لام مدغم ہو کر اگلے حرف پر تشدید آتی ہے) کا فرق۔',
          'رسمِ عثمانی میں الف پر گول دائرہ (ا۟ = کبھی نہیں پڑھا جاتا) اور لمبوترا دائرہ (أَنَا۠ = وقف میں پڑھا جائے گا، وصل میں نہیں)۔',
        ],
        explanation:
          'When definite article ال (Al-) precedes a noun, one of two things happens across the 28 letters: (1) Laam Qamariyyah (14 Moon Letters gathered in إِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ): Laam carries Sukoon and is pronounced clearly (ٱلْقَمَرُ, ٱلْحَمْدُ). (2) Laam Shamsiyyah (remaining 14 Sun Letters, e.g. ت ث د ذ ر ز س ش ص ض ط ظ ل ن): Laam drops completely via Idgham and the next letter takes Shaddah (ٱلشَّمْسُ -> Ash-Shamsu). Also master two Uthmani silent-Alif signs: (a) Small round circle (ا۟) in قَالُوا۟, أُو۟لَٰٓئِكَ -> NEVER pronounced in stopping OR continuing! (b) Oval oblong zero (ا۠) in أَنَا۠, لَٰكِنَّا۠ -> DROPPED when continuing (Ana khayrun), PRONOUNCED 2 beats when stopping (Anā).',
        explanationUr:
          'اسم کے شروع میں آنے والا لامِ تعریف (ٱلـ) دو قسم کا ہوتا ہے: (۱) لامِ قمری: جب ۱۴ قمری حروف (ا ب غ ح ج ك و خ ف ع ق ي م ه — مجموعہ إِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ) آئیں تو لام پر سکون ہوتا ہے اور لام صاف پڑھا جاتا ہے جیسے ٱلْقَمَرُ۔ (۲) لامِ شمسی: باقی ۱۴ شمسی حروف (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) آئیں تو لام بالکل نہیں پڑھا جاتا بلکہ اگلے حرف پر تشدید لگتی ہے جیسے ٱلشَّمْسُ۔ نیز رسمِ عثمانی میں دو علامتیں اہم ہیں: گول دائرہ (ا۟) جیسے قَالُوا۟ میں الف کبھی نہیں پڑھا جاتا، جبکہ لمبوترا دائرہ (ا۠) جیسے أَنَا۠ میں ملا کر پڑھنے پر الف گر جاتا ہے اور وقف پر ۲ حرکات پڑھا جاتا ہے۔',
        mouthTongueGuidance:
          'In ٱلْحَمْدُ (Moon), touch the gum ridge cleanly for L without bouncing; in ٱلشَّمْسُ (Sun), go straight from Fathah to doubled Sh without touching L at all.',
        mouthTongueGuidanceUr:
          'ٱلْحَمْدُ میں لام کو بغیر قلقلہ کے صاف پڑھیں، اور ٱلشَّمْسُ میں لام بالکل نہ پڑھیں بلکہ سیدھا مشدد ش پر اتریں۔',
        examples: [
          {
            arabic: 'وَٱلشَّمْسِ وَضُحَىٰهَا',
            translit: 'Wash-shamsi (Sun Laam drops -> doubled ش)',
            meaning: 'By the sun and its brightness.',
            meaningUr: 'قسم ہے سورج کی اور اس کی دھوپ کی۔',
            ruleTag: 'Laam Shamsiyyah',
            ruleTagUr: 'لامِ شمسی',
            surahRef: 'Ash-Shams 91:1',
            surahId: 91,
            ayahNum: 1,
            highlightColor: 'idgham',
          },
          {
            arabic: 'وَٱلْقَمَرِ إِذَا تَلَىٰهَا',
            translit: 'Wal-qamari (Moon Laam clearly pronounced)',
            meaning: 'And by the moon when it follows it.',
            meaningUr: 'اور چاند کی جب اس کے پیچھے آئے۔',
            ruleTag: 'Laam Qamariyyah',
            ruleTagUr: 'لامِ قمری',
            surahRef: 'Ash-Shams 91:2',
            surahId: 91,
            ayahNum: 2,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 91,
          ayahNum: 1,
          label: 'Listen: Ash-Shams 91:1–2 (Shamsiyyah & Qamariyyah)',
          labelUr: 'سنیں: سورۃ الشمس ۹۱:۱',
        },
        diagramType: 'none',
        commonMistakes: [
          'Pronouncing أَنَا۠ with a 2-count Alif in the middle of a sentence when joining (must be short “Ana”, not “Anā”).',
          'Bouncing Laam Qamariyyah like Qalqalah (saying “Al-e-hamdu”).',
        ],
        commonMistakesUr: [
          'أَنَا۠ کو ملا کر پڑھتے وقت بھی لمبا الف “اَنَا” پڑھ دینا (وصل میں صرف اَنَ پڑھنا ہے)۔',
          'لامِ قمری پر قلقلہ کر دینا۔',
        ],
        exercise: {
          title: 'Sun vs. Moon Letter Drill',
          titleUr: 'شمسی و قمری کی پہچان',
          instruction: 'Decide whether the Laam in الـ is pronounced or assimilated.',
          instructionUr: 'بتائیں کہ درج ذیل کلمے میں لامِ تعریف پڑھا جائے گا یا مدغم ہوگا:',
          items: [
            {
              id: 'm11l2-ex1',
              arabic: 'ٱلرَّحِيمِ',
              prompt: 'What happens to Laam before ر in ٱلرَّحِيمِ?',
              promptUr: 'ٱلرَّحِيمِ میں را سے پہلے لام کا کیا حکم ہے؟',
              options: [
                'Laam Shamsiyyah — Laam merges completely into doubled Raa',
                'Laam Qamariyyah — pronounce L clearly before R',
                'Ikhfa',
              ],
              optionsUr: [
                'لامِ شمسی — لام مکمل طور پر مشدد را میں مدغم ہوگا',
                'لامِ قمری — لام الگ پڑھا جائے گا',
                'اخفاء',
              ],
              correctIndex: 0,
              explanation: 'ر is a Sun Letter, so Laam assimilates silently into رّ.',
              explanationUr: 'را حروفِ شمسی میں سے ہے، اس لیے لام نہیں پڑھا جاتا بلکہ را مشدد پڑھی جاتی ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm11l2-q1',
            type: 'mcq',
            prompt: 'When continuing directly through قُلْ أَنَا۠ بِهِۦ زَعِيمٌ, how is the oval-zero Alif in أَنَا۠ read?',
            promptUr: 'أَنَا۠ کو ملا کر پڑھنے کی صورت میں اس کے آخر میں موجود لمبوترے دائرے (۠) والے الف کا کیا حکم ہے؟',
            arabicSnippet: 'أَنَا۠',
            options: [
              'Dropped in continuous reading (read short “Ana”); only kept as 2 counts if stopping on أَنَا۠',
              'Always stretched 4 counts',
              'Never pronounced even when stopping',
            ],
            optionsUr: [
              'ملا کر پڑھنے میں گر جاتا ہے (صرف اَنَ پڑھیں گے)، جبکہ وقف پر ۲ حرکات الف پڑھیں گے',
              'ہمیشہ ۴ حرکات کھینچا جاتا ہے',
              'وقف میں بھی نہیں پڑھا جاتا',
            ],
            correctIndex: 0,
            explanation: 'The Uthmani oblong zero on 7 pronouns/words drops in Wasl (connection) and sounds in Waqf (stop).',
            explanationUr: 'قرآن کے ۷ مخصوص الفاظ (جیسے أَنَا۠، لَٰكِنَّا۠) میں لمبوترا صفر وصل میں ساقط اور وقف میں برقرار رہتا ہے۔',
          },
        ],
      },
      {
        id: 'm11-l3',
        moduleId: 'mod-11',
        lessonNumber: 3,
        title: 'Special Hafs Cases: Mushaddad Letters, Sakt, Tasheel & Imalah',
        titleUr: 'مشدد حروف اور روایتِ حفص کے خاص نکات (سکتہ، تسہیل، امالہ)',
        durationMin: 6,
        objectives: [
          'Hold Shaddah cleanly for two letter timings (Sakin + Voweled) without dropping the first half.',
          'Know the 4 obligatory Sakt pauses in Hafs (Shatibiyyah), plus the unique Tasheel (ءَا۬عْجَمِىٌّ) and Imalah (مَجْر۪ىٰهَا).',
        ],
        objectivesUr: [
          'مشدد حرف کے دو حصوں (ساکن + متحرک) کو واضح وزن کے ساتھ ادا کرنا۔',
          'روایتِ حفص (طریقِ شاطبیہ) کے ۴ واجب سکتات، ایک تسہیل (ءَا۬عْجَمِىٌّ) اور ایک امالہ (مَجْر۪ىٰهَا) سے واقفیت۔',
        ],
        explanation:
          'A Shaddah (ـّ) represents TWO identical letters merged into one: the first Sakin, the second voweled. Always stress its hold clearly (especially at the end of an ayah like وَتَبَّ or مُسْتَمِرٌّ — Nabrah!). In Hafs ‘an ‘Asim (Shatibiyyah), there are four mandatory Sakt (brief breathless pause ~2 counts without taking a new breath): (1) عِوَجَا ۜ ۝ قَيِّمًا (Al-Kahf 18:1–2), (2) مَّرْقَدِنَا ۜ ۗ هَٰذَا (Ya-Sin 36:52), (3) مَنْ ۜ رَاقٍ (Al-Qiyamah 75:27 — prevents Idgham!), and (4) بَلْ ۜ رَانَ (Al-Mutaffifin 83:14 — prevents Idgham!). Also learn Hafs’s two singular phonetic gems: (a) ONLY Imalah in the Quran: مَجْر۪ىٰهَا (Hud 11:41 — tilt Fathah halfway toward Kasrah/Alif halfway toward Yaa), and (b) ONLY obligatory Tasheel: ءَا۬عْجَمِىٌّ (Fussilat 41:44 — pronounce the 2nd Hamza softly between Hamza and Alif without a glottal snap).',
        explanationUr:
          'تشدید (ـّ) دو یکساں حروف (پہلا ساکن + دوسرا متحرک) کا مجموعہ ہے؛ اسے پورا وزن اور دباؤ دے کر پڑھیں (خصوصاً آیت کے آخر میں تشدید پر ٹھہرنے کے لیے ہلکا دباؤ/نبرہ ضروری ہے جیسے وَتَبَّ)۔ روایتِ حفص (طریقِ شاطبیہ) میں ۴ مقامات پر سکتہ واجب ہے (یعنی سانس توڑے بغیر معمولی سا ٹھہرنا): (۱) سورۃ الکہف ۱۸:۱ (عِوَجَا ۜ قَيِّمًا)، (۲) سورۃ یٰسین ۳۶:۵۲ (مَّرْقَدِنَا ۜ هَٰذَا)، (۳) سورۃ القیامہ ۷۵:۲۷ (مَنْ ۜ رَاقٍ)، (۴) سورۃ المطففین ۸۳:۱۴ (بَلْ ۜ رَانَ)۔ نیز پورے قرآن میں صرف ایک جگہ امالہ کبریٰ ہے: مَجْر۪ىٰهَا (ہود ۱۱:۴۱)، اور صرف ایک جگہ وجوبی تسہیل ہے: ءَا۬عْجَمِىٌّ (حم السجدہ ۴۱:۴۴)۔',
        mouthTongueGuidance:
          'Practice Sakt on بَلْ ۜ رَانَ: stop your vocal cords on L for ~1 second WITHOUT inhaling any air, then pronounce Raa cleanly without merging L into R.',
        mouthTongueGuidanceUr:
          'بَلْ ۜ رَانَ پر سکتہ کی مشق کریں: لام پر آواز روکیں مگر سانس بالکل نہ لیں، پھر فوراً را الگ ادا کریں۔',
        examples: [
          {
            arabic: 'كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم',
            translit: 'Kallā bal [brief breathless pause] rāna ‘alā qulūbihim',
            meaning: 'No! Rather, the stain has covered their hearts.',
            meaningUr: 'ہرگز نہیں! بلکہ ان کے دلوں پر زنگ لگ گیا ہے۔',
            ruleTag: 'Sakt (Breathless Pause)',
            ruleTagUr: 'سکتہ (بغیر سانس توڑے وقف)',
            surahRef: 'Al-Mutaffifin 83:14',
            surahId: 83,
            ayahNum: 14,
            highlightColor: 'waqf',
          },
          {
            arabic: 'تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ',
            translit: 'Tabbat yadā Abī Lahabiw wa tabb (Nabrah on final بّ)',
            meaning: 'May the hands of Abu Lahab be ruined, and ruined is he.',
            meaningUr: 'ابو لہب کے دونوں ہاتھ ٹوٹ گئے اور وہ خود بھی ہلاک ہو گیا۔',
            ruleTag: 'Mushaddad End + Qalqalah',
            ruleTagUr: 'مشدد حرف پر وقف',
            surahRef: 'Al-Masad 111:1',
            surahId: 111,
            ayahNum: 1,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 83,
          ayahNum: 14,
          label: 'Listen: Al-Mutaffifin 83:14 (Obligatory Sakt on بَلْ ۜ رَانَ)',
          labelUr: 'سنیں: سورۃ المطففین ۸۳:۱۴ (سکتہ)',
        },
        diagramType: 'none',
        commonMistakes: [
          'Inhaling breath during Sakt (turning Sakt into a full Waqf stop) or skipping Sakt and merging بَلْ into رَانَ.',
          'Pronouncing only a single consonant when stopping on a Shaddah word like وَتَبَّ.',
        ],
        commonMistakesUr: [
          'سکتہ کے دوران سانس لے لینا یا سکتہ نہ کر کے بَلْ کو رَانَ میں مدغم کر دینا۔',
          'آیت کے آخر میں مشدد حرف (جیسے وَتَبَّ) پر دباؤ نہ دینا۔',
        ],
        exercise: {
          title: 'Recognize Unique Hafs Rules',
          titleUr: 'روایتِ حفص کے خاص الفاظ',
          instruction: 'Match the special rule to its unique location.',
          instructionUr: 'قرآن کے خاص مقام کو اس کے درست قاعدے سے ملائیں:',
          items: [
            {
              id: 'm11l3-ex1',
              arabic: 'بِسْمِ ٱللَّهِ مَجْر۪ىٰهَا وَمُرْسَىٰهَا',
              prompt: 'What unique Hafs rule applies to مَجْر۪ىٰهَا in Surah Hud 11:41?',
              promptUr: 'سورۃ ہود ۱۱:۴۱ میں مَجْر۪ىٰهَا پر روایتِ حفص کا کون سا خاص قاعدہ ہے؟',
              options: [
                'Imalah Kubra (tilting the Fathah & Alif halfway toward Kasrah & Yaa)',
                'Iqlab',
                'Sakt',
              ],
              optionsUr: [
                'امالہ کبریٰ (زبر کو زیر اور الف کو یاء کی طرف مائل کر کے پڑھنا)',
                'اقلاب',
                'سکتہ',
              ],
              correctIndex: 0,
              explanation: 'مَجْر۪ىٰهَا is the single place of Imalah Kubra in Riwayah Hafs ‘an ‘Asim.',
              explanationUr: 'روایتِ حفص میں پورے قرآن میں امالہ کبریٰ صرف مَجْر۪ىٰهَا میں ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm11l3-q1',
            type: 'mcq',
            prompt: 'What defines a Sakt (سَكْتَة) in Tajweed?',
            promptUr: 'تجوید میں سکتہ کی صحیح تعریف کیا ہے؟',
            options: [
              'Pausing the voice briefly (~2 counts) WITHOUT taking a new breath, then continuing',
              'Stopping completely and inhaling a deep breath',
              'Adding a 4-count nasal Ghunnah',
            ],
            optionsUr: [
              'سانس توڑے اور نیا سانس لیے بغیر تقریباً دو حرکات آواز روک کر آگے بڑھنا',
              'پورا وقف کر کے لمبا سانس لینا',
              'چار حرکات غنہ کرنا',
            ],
            correctIndex: 0,
            explanation: 'Sakt suspends sound momentarily with NO inhalation, unlike Waqf.',
            explanationUr: 'سکتہ میں آواز رکتی ہے مگر سانس نہیں ٹوٹتا، برخلافِ وقف کے جس میں سانس لیا جاتا ہے۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm11-t1',
        type: 'rule_id',
        prompt: 'In مَنْ ۜ رَاقٍ (Al-Qiyamah 75:27), why does Noon Sakinah NOT merge into Raa?',
        promptUr: 'مَنْ ۜ رَاقٍ میں نون ساکن کا را میں ادغام کیوں نہیں ہوتا؟',
        arabicSnippet: 'وَقِيلَ مَنْ ۜ رَاقٍ',
        options: [
          'Because of obligatory Sakt separating Noon from Raa',
          'Because Noon has a Kasrah',
          'Because it is Iqlab',
        ],
        optionsUr: [
          'واجب سکتہ کی وجہ سے، جو نون اور را کے درمیان ادغام کو روک دیتا ہے',
          'کیونکہ نون کے نیچے زیر ہے',
          'کیونکہ یہ اقلاب ہے',
        ],
        correctIndex: 0,
        explanation: 'Obligatory Sakt breaks continuous contact, preventing Idgham bila Ghunnah.',
        explanationUr: 'واجب سکتہ کی وجہ سے تسلسل ٹوٹ جاتا ہے اس لیے ادغام بلا غنہ نہیں ہوتا۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 12: WAQF & IBTIDA (3 Detailed Lessons)
  // =========================================================================
  {
    id: 'mod-12',
    moduleNumber: 12,
    levelId: 'advanced',
    title: 'Waqf & Ibtida (Stopping & Resuming Safely)',
    titleUr: 'ماڈیول ۱۲: وقف و ابتدا کے قواعد اور رموزِ اوقاف',
    summary:
      'Types of Waqf (Tamm, Kafi, Hasan, Qabih), authentic Mushaf stop symbols (مـ ط ج صلى قلى لا ∴), and vowel/ending changes on stopping.',
    summaryUr:
      'وقف کی اقسام، مصحف کی مستند علاماتِ وقف (مـ، ط، ج، قلی، صلی، لا، ۛ...ۛ) اور وقف پر کلمے کے آخری حرف میں ہونے والی تبدیلیاں۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm12-l1',
        moduleId: 'mod-12',
        lessonNumber: 1,
        title: 'Principles of Waqf & Ibtida (Where Meaning Stays Sound)',
        titleUr: 'وقف و ابتدا کے بنیادی اصول (معنی کی حفاظت)',
        durationMin: 6,
        objectives: [
          'Distinguish acceptable stops (Tamm, Kafi, Hasan) from prohibited/distorting stops (Waqf Qabih).',
          'Know when you may continue directly after a pause vs. step back 1–2 words to keep grammatical meaning intact.',
        ],
        objectivesUr: [
          'درست وقف (تام، کافی، حسن) اور قبیح وقف (معنی بگڑنے والا وقف) کی پہچان۔',
          'سانس ٹوٹنے کی صورت میں پیچھے ایک دو الفاظ دہرا کر درست ابتدا کرنا۔',
        ],
        explanation:
          'Waqf (وَقْف) means stopping the voice at the end of a Quranic word with enough time to inhale before resuming recitation. Ibtida (اِبْتِدَاء) is resuming recitation cleanly. Good stopping preserves Allah’s intended meaning: (1) Waqf Tamm (Complete Stop): meaning & grammar are complete — resume on the next word. (2) Waqf Kafi (Sufficient Stop): grammatically complete though connected in topic — resume on the next word. (3) Waqf Hasan (Good Stop): gives a valid meaning so far, though tied grammatically to what follows — if it is an Ayah end, move forward; if mid-ayah, step back slightly when resuming. (4) Waqf Qabih (Reprehensible Stop): splits a phrase into false or absurd meaning (e.g., stopping at لَا تَقْرَبُوا ٱلصَّلَوٰةَ “Do not approach prayer” without completing وَأَنتُمْ سُكَٰرَىٰ, or stopping on بِسْمِ without ٱللَّهِ). Never break meaning intentionally; if you run out of breath mid-phrase, stop cleanly and back up 1–2 words!',
        explanationUr:
          'وقف کے معنی تلاوت کے دوران سانس لینے کے لیے آواز روکنا اور ابتدا کے معنی دوبارہ شروع کرنا ہے۔ معنی کے اعتبار سے وقف کی ۴ بڑی اقسام ہیں: (۱) وقفِ تام: جہاں بات اور گرامر دونوں مکمل ہو جائیں؛ آگے سے شروع کر سکتے ہیں۔ (۲) وقفِ کافی: عبارت مکمل ہو مگر مضمون اگلی بات سے جڑا ہو؛ آگے سے شروع کرنا جائز ہے۔ (۳) وقفِ حسن: معنی سمجھ آ جائے مگر اگلے لفظ سے نحوی تعلق ہو؛ اگر آیت کا اختتام نہ ہو تو ایک دو الفاظ پیچھے سے دہرا کر آگے بڑھیں۔ (۴) وقفِ قبیح: جہاں ٹھہرنے سے معنی خراب یا الٹ ہو جائیں (مثلاً لَا تَقْرَبُوا ٱلصَّلَوٰةَ پر رک جانا) — اس سے بچنا لازم ہے؛ سانس ٹوٹے تو پیچھے سے ملا کر پڑھیں۔',
        mouthTongueGuidance:
          'Never stop in the middle of a single word or take a breath mid-phrase without stepping back to restore the sentence structure.',
        mouthTongueGuidanceUr:
          'کبھی ایک لفظ کے بیچ میں سانس نہ توڑیں، اور اگر مجبوراً سانس ٹوٹے تو پچھلے مناسب لفظ سے دوبارہ ملا کر پڑھیں۔',
        examples: [
          {
            arabic: 'وَمَا مِنۡ إِلَٰهٍ إِلَّا ٱللَّهُ',
            translit: 'Never stop on وَمَا مِنۡ إِلَٰهٍ ("There is no god") — finish إِلَّا ٱللَّهُ!',
            meaning: 'And there is no deity except Allah.',
            meaningUr: 'اور اللہ کے سوا کوئی معبود نہیں۔',
            ruleTag: 'Avoid Waqf Qabih',
            ruleTagUr: 'وقفِ قبیح سے پرہیز',
            surahRef: 'Aal-Imran 3:62',
            surahId: 3,
            ayahNum: 62,
            highlightColor: 'waqf',
          },
        ],
        qariDemo: {
          surahId: 3,
          ayahNum: 62,
          label: 'Listen: Aal-Imran 3:62 (Complete Phrase Without Breaking Meaning)',
          labelUr: 'سنیں: سورۃ آل عمران ۳:۶۲',
        },
        diagramType: 'waqf',
        commonMistakes: [
          'Running out of breath mid-ayah, inhaling, and starting straight from an awkward fragment without backing up.',
        ],
        commonMistakesUr: [
          'درمیانِ آیت میں سانس ٹوٹنے پر پیچھے سے ملائے بغیر ادھورے جملے سے آگے شروع کر دینا۔',
        ],
        exercise: {
          title: 'Meaning-Preserving Stop Check',
          titleUr: 'صحیح وقف کا انتخاب',
          instruction: 'Evaluate whether a pause preserves or distorts the Quranic sentence.',
          instructionUr: 'دیکھیں کہ کہاں رکنا معنی کے اعتبار سے درست یا غلط ہوگا:',
          items: [
            {
              id: 'm12l1-ex1',
              arabic: 'لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ وَأَنتُمْ سُكَٰرَىٰ',
              prompt: 'Why would stopping at ٱلصَّلَوٰةَ and leaving out وَأَنتُمْ سُكَٰرَىٰ be Waqf Qabih?',
              promptUr: 'ٱلصَّلَوٰةَ پر رک جانا وقفِ قبیح کیوں کہلائے گا؟',
              options: [
                'It flips the meaning to "Do not approach prayer" — always connect through وَأَنتُمْ سُكَٰرَىٰ',
                'Because ٱلصَّلَوٰةَ ends in Taa Marbutah',
                'Because it is a Qalqalah letter',
              ],
              optionsUr: [
                'کیونکہ اس سے معنی “نماز کے قریب مت جاؤ” بن جاتا ہے، لہٰذا وَأَنتُمْ سُكَٰرَىٰ تک ملا کر پڑھنا ضروری ہے',
                'کیونکہ گول تاء ہے',
                'کیونکہ قلقلہ ہے',
              ],
              correctIndex: 0,
              explanation: 'Cutting off the condition distorts the Qur’anic command; if breath ends, back up to لَا تَقْرَبُوا.',
              explanationUr: 'شرط کٹ جانے سے جملے کا مفہوم بدل جاتا ہے، اس لیے پورا جملہ ملا کر پڑھیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm12l1-q1',
            type: 'mcq',
            prompt: 'If you unexpectedly run out of breath during a long verse at an unsuitable spot, what should you do?',
            promptUr: 'اگر لمبی آیت کے بیچ میں غیر مناسب جگہ سانس ٹوٹ جائے تو کیا کرنا چاہیے؟',
            options: [
              'Stop cleanly, breathe, then step back 1–2 words to a meaningful starting point',
              'Keep reciting without stopping to breathe',
              'Skip to the next Surah',
            ],
            optionsUr: [
              'رک کر سانس لیں اور پیچھے ایک دو مناسب الفاظ سے دوبارہ ملا کر پڑھیں',
              'بغیر سانس کے کھینچتے رہیں',
              'آیت چھوڑ دیں',
            ],
            correctIndex: 0,
            explanation: 'Stepping back restores grammatical flow and prevents Waqf Qabih.',
            explanationUr: 'پیچھے سے ملا کر پڑھنے سے معنی اور نحوی ربط محفوظ رہتا ہے۔',
          },
        ],
      },
      {
        id: 'm12-l2',
        moduleId: 'mod-12',
        lessonNumber: 2,
        title: 'Authentic Mushaf Stop Symbols (مـ ط ج صلى قلى لا ∴)',
        titleUr: 'قرآنِ پاک کی مستند علاماتِ وقف (رموزِ اوقاف)',
        durationMin: 6,
        objectives: [
          'Read every standard Mushaf stop sign accurately (مـ, ط, ج, قلى, صلى, لا, ۛ...ۛ).',
          'Never confuse the Indo-Pak ط / مدنی قلى / صلى signs inside Al-Noor’s Mushaf.',
        ],
        objectivesUr: [
          'مصحف میں موجود تمام علاماتِ وقف (مـ، ط، ج، قلی، صلی، لا، ۛ...ۛ) کا مطلب اور حکم جاننا۔',
          'مـ (وقفِ لازم) اور لا (وقف نہ کریں) کے فرق کی درست رعایت کرنا۔',
        ],
        explanation:
          'Mushaf scholars placed small superscript marks above words to guide readers who do not know advanced Arabic syntax: (1) مـ (Waqf Lazim — Necessary Stop): You MUST stop here so meaning does not corrupt. (2) ط (Waqf Mutlaq): Complete stop, better to pause. (3) ج (Waqf Jaiz): Equal permission — you may stop or continue. (4) قلى (Al-Waqf Awla): Stopping is better, though continuing is allowed. (5) صلى (Al-Wasl Awla): Continuing is better, though stopping for breath is allowed. (6) لا (Laa Taqif — Do NOT Stop): Stopping here breaks the grammatical link; if out of breath at لا, back up 1–2 words (unless لا sits atop an Ayah circle where some Mashaf traditions permit stopping). (7) ۛ ... ۛ (Mu’anaqah — Twin Three Dots): You may stop at ONE of the two marked spots, NOT both (e.g., ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ).',
        explanationUr:
          'رموزِ اوقاف تلاوت کو آسان بناتے ہیں: (۱) مـ (وقفِ لازم): یہاں رکنا ضروری ہے ورنہ معنی بدلنے کا اندیشہ ہے۔ (۲) ط (وقفِ مطلق): بات مکمل ہے، ٹھہرنا بہتر ہے۔ (۳) ج (وقفِ جائز): ٹھہرنا اور ملا کر پڑھنا دونوں برابر ہیں۔ (۴) قلى (الوقف اولیٰ): رکنا بہتر ہے، ملانا بھی جائز ہے۔ (۵) صلى (الوصل اولیٰ): ملا کر پڑھنا بہتر ہے، سانس کے لیے رکنا بھی جائز ہے۔ (۶) لا: یہاں نہ رکیں (اگر سانس ٹوٹے تو پیچھے سے ملائیں)۔ (۷) ۛ ... ۛ (معانقہ / تین نقطے دو جگہ): دونوں میں سے صرف ایک جگہ ٹھہریں، دونوں پر نہ رکیں (جیسے سورۃ البقرہ کی دوسری آیت لَا رَيْبَ ۛ فِيهِ ۛ)۔',
        mouthTongueGuidance:
          'In Surah Al-Baqarah 2:2, try reading both valid Mu’anaqah options once: Option A pause after رَيْبَ (then read فِيهِ هُدًى), OR Option B pause after فِيهِ (then read هُدًى لِّلْمُتَّقِينَ). Never stop at both.',
        mouthTongueGuidanceUr:
          'سورۃ البقرہ ۲:۲ میں تین نقطوں (معانقہ) پر یا تو رَيْبَ پر رکیں اور فِيهِ هُدًى ملائیں، یا فِيهِ پر رکیں۔ دونوں پر اکٹھا نہ رکیں۔',
        examples: [
          {
            arabic: 'ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
            translit: 'Stop either after رَيْبَ OR after فِيهِ (never both)',
            meaning: 'This is the Book about which there is no doubt, a guidance for the mindful.',
            meaningUr: 'یہ وہ کتاب ہے جس میں کوئی شک نہیں، متقیوں کے لیے ہدایت ہے۔',
            ruleTag: 'Waqf Mu’anaqah (ۛ ۛ)',
            ruleTagUr: 'وقفِ معانقہ (تین نقطے)',
            surahRef: 'Al-Baqarah 2:2',
            surahId: 2,
            ayahNum: 2,
            highlightColor: 'waqf',
          },
          {
            arabic: 'إِنَّمَا يَسْتَجِيبُ ٱلَّذِينَ يَسْمَعُونَ ۘ وَٱلْمَوْتَىٰ يَبْعَثُهُمُ ٱللَّهُ',
            translit: 'Must pause after يَسْمَعُونَ (مـ)',
            meaning: 'Only those who hear will respond. As for the dead, Allah will resurrect them.',
            meaningUr: 'صرف وہی قبول کرتے ہیں جو سنتے ہیں (مـ)؛ اور مردوں کو اللہ اٹھائے گا۔',
            ruleTag: 'Waqf Lazim (مـ)',
            ruleTagUr: 'وقفِ لازم (مـ)',
            surahRef: 'Al-An’am 6:36',
            surahId: 6,
            ayahNum: 36,
            highlightColor: 'waqf',
          },
        ],
        qariDemo: {
          surahId: 2,
          ayahNum: 2,
          label: 'Listen: Al-Baqarah 2:2 (Waqf Mu’anaqah ۛ ۛ)',
          labelUr: 'سنیں: سورۃ البقرہ ۲:۲ (وقفِ معانقہ)',
        },
        diagramType: 'waqf',
        commonMistakes: [
          'Stopping at BOTH places in Al-Baqarah 2:2 (lā rayb [stop] fīh [stop]).',
          'Ignoring مـ (Waqf Lazim) and joining two sentences that invert the intended contrast.',
        ],
        commonMistakesUr: [
          'سورۃ البقرہ ۲:۲ میں رَيْبَ اور فِيهِ دونوں جگہ رک جانا۔',
          'مـ (وقفِ لازم) پر بغیر رکے آگے ملا کر دو الگ جملوں کو گڈمڈ کر دینا۔',
        ],
        exercise: {
          title: 'Decode Mushaf Stop Marks',
          titleUr: 'علاماتِ وقف کی پہچان',
          instruction: 'Match each authentic Mushaf symbol to its exact meaning.',
          instructionUr: 'درست علامتِ وقف کا مطلب منتخب کریں:',
          items: [
            {
              id: 'm12l2-ex1',
              arabic: 'قلى · صلى · مـ · لا',
              prompt: 'Which pair means "Stopping is better (قلى)" vs. "Continuing is better (صلى)"?',
              promptUr: 'قلى اور صلى علامات کا درست مفہوم کیا ہے؟',
              options: [
                'قلى = Stopping preferred; صلى = Continuing preferred',
                'قلى = Never stop; صلى = Must stop',
                'Both forbid stopping',
              ],
              optionsUr: [
                'قلى = رکنا بہتر ہے، صلى = ملا کر پڑھنا بہتر ہے',
                'قلى = مت رکیں، صلى = ضرور رکیں',
                'دونوں میں رکنا منع ہے',
              ],
              correctIndex: 0,
              explanation: 'قلى comes from الوَقْفُ أَوْلَى (Stop preferred), while صلى comes from الوَصْلُ أَوْلَى (Join preferred).',
              explanationUr: 'قلى (الوقف اولیٰ) رکنا بہتر، اور صلى (الوصل اولیٰ) ملانا بہتر ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm12l2-q1',
            type: 'mcq',
            prompt: 'What does the mandatory Waqf sign (مـ) signify in the Quran?',
            promptUr: 'قرآنِ پاک میں (مـ) کی علامت کس بات کی نشاندہی کرتی ہے؟',
            options: [
              'Waqf Lazim — Necessary stop to avoid altering meaning',
              'Do not stop under any circumstance',
              'Prolong for 6 beats',
            ],
            optionsUr: [
              'وقفِ لازم — معنی بگڑنے سے بچانے کے لیے یہاں رکنا ضروری ہے',
              'بالکل نہ رکیں',
              '۶ حرکات مد کریں',
            ],
            correctIndex: 0,
            explanation: 'مـ marks Waqf Lazim where continuing would link clauses incorrectly.',
            explanationUr: 'مـ وقفِ لازم کی علامت ہے تاکہ دو جملے مل کر غلط مفہوم نہ دیں۔',
          },
        ],
      },
      {
        id: 'm12-l3',
        moduleId: 'mod-12',
        lessonNumber: 3,
        title: 'How Final Letters & Vowels Change Upon Stopping',
        titleUr: 'وقف کے وقت آخری حرف، حرکت اور گول تاء (ة) کی تبدیلیاں',
        durationMin: 6,
        objectives: [
          'Replace final short vowels (Fathah, Kasrah, Dammah) and Kasratayn/Dammatayn with pure Sukoon (Iskaan).',
          'Convert Taa Marbutah (ة) to Haa Sakinah (هْ) and Fathatayn (ـًا) to Madd ‘Iwad (ـَا).',
        ],
        objectivesUr: [
          'وقف کرتے وقت آخری حرف کی زبر، زیر، پیش اور دو زیر/دو پیش کو سکون میں بدلنا۔',
          'گول تاء (ة) کو ہائے ساکنہ اور دو زبر (ـًا) کو مدِ عوض (ـَا) میں تبدیل کرنا۔',
        ],
        explanation:
          'In Classical Arabic recitation, you NEVER end a stop with a short vowel sound (do not say “Al-ḥamdu lillāhi rabbi l-‘ālamīna” when stopping!). Instead, apply these 4 crisp transformations on the final letter when stopping: (1) Single vowel (Fathah, Kasrah, Dammah) or Dammatayn/Kasratayn (ـٌ / ـٍ): drop the vowel/Tanween completely and stop with pure Sukoon (ٱلْحَمْدُ -> Al-ḥamd, نَسْتَعِينُ -> Nasta‘īn, أَحَدٌ -> Aḥad with Qalqalah!). (2) Fathatayn (ـًا): turns into 2-count Alif Madd ‘Iwad (حَكِيمًا -> Ḥakīmā). (3) Taa Marbutah (ة) with ANY vowel or Tanween: transforms into a soft Haa Sakinah (ٱلْقَارِعَةُ -> Al-Qāri‘ah, رَحْمَةً -> Raḥmah). (4) Permanent Madd letter at the end (يُحْيِى, قَالُوا۟): stays 2 Harakat!',
        explanationUr:
          'عربی تلاوت کا قاعدہ ہے کہ وقف کرتے وقت لفظ کے آخری حرف پر زیر، زبر، پیش باقی نہیں رہتا بلکہ درج ذیل تبدیلیاں آتی ہیں: (۱) زبر، زیر، پیش یا دو زیر/دو پیش ہو تو اسے گرا کر ساکن کر دیتے ہیں (نَسْتَعِينُ -> نَسْتَعِينْ، أَحَدٌ -> أَحَدْ قلقلہ کے ساتھ)۔ (۲) دو زبر (ـًا) ہو تو الفِ مدّہ ۲ حرکات یعنی مدِ عوض بن جاتا ہے (حَكِيمًا -> حَكِيمَا)۔ (۳) گول تاء (ة) پر کوئی بھی حرکت یا تنوین ہو تو وہ وقف میں ہائے ساکنہ بن جاتی ہے (ٱلْقَارِعَةُ -> اَلْقَارِعَہْ)۔ (۴) آخر میں حرفِ مدّہ ہو تو ۲ حرکات برقرار رہتا ہے۔',
        mouthTongueGuidance:
          'Check ٱلْقَارِعَةُ: release clean Haa breath from the bottom throat (Al-Qāri‘ah) — never swallow the final H or leave an “uh/tu” vowel at the end.',
        mouthTongueGuidanceUr:
          'ٱلْقَارِعَةُ پر وقف کرتے وقت آخر میں حلق کے نچلے حصے سے ہائے ساکنہ صاف ادا کریں، آخری پیش ہرگز نہ پڑھیں۔',
        examples: [
          {
            arabic: 'ٱلْقَارِعَةُ ۝ مَا ٱلْقَارِعَةُ',
            translit: 'Al-Qāri‘ah (ة turns into هْ on stop)',
            meaning: 'The Striking Calamity — what is the Striking Calamity?',
            meaningUr: 'کھڑکھڑا دینے والی — کیا ہے وہ کھڑکھڑا دینے والی؟',
            ruleTag: 'ة -> هْ at Stop',
            ruleTagUr: 'گول تاء پر وقف (ہائے ساکنہ)',
            surahRef: 'Al-Qari’ah 101:1–2',
            surahId: 101,
            ayahNum: 1,
            highlightColor: 'waqf',
          },
        ],
        qariDemo: {
          surahId: 101,
          ayahNum: 1,
          label: 'Listen: Al-Qari’ah 101:1 (Clean Haa Stop on ٱلْقَارِعَةُ)',
          labelUr: 'سنیں: سورۃ القارعہ ۱۰۱:۱',
        },
        diagramType: 'waqf',
        commonMistakes: [
          'Reading final short vowels when stopping at the end of an Ayah (e.g. saying “Aḥadun” or “Al-Qāri‘atu” before pausing).',
          'Forgetting the final Haa breath on Taa Marbutah stops (turning جَنَّةٌ into “Janna” instead of “Jannah”).',
        ],
        commonMistakesUr: [
          'آیت کے آخر میں وقف کرتے وقت بھی آخری حرکت (پیش یا تنوین) پڑھ دینا۔',
          'گول تاء پر وقف کرتے وقت آخری “ہ” کی آواز غائب کر دینا۔',
        ],
        exercise: {
          title: 'Final Letter Stop Transformation',
          titleUr: 'وقف میں آخری حرف کی تبدیلی',
          instruction: 'Choose the authentic pronunciation when pausing on each word.',
          instructionUr: 'درج ذیل الفاظ پر وقف کرنے کی صحیح صورت چنیں:',
          items: [
            {
              id: 'm12l3-ex1',
              arabic: 'فِى جِيدِهَا حَبْلٌ مِّن مَّسَدٍۭ',
              prompt: 'How do you stop on مَّسَدٍۭ at the end of Al-Masad 111:5?',
              promptUr: 'سورۃ المسد ۱۱۱:۵ کے آخر میں مَّسَدٍۭ پر وقف کیسے ہوگا؟',
              options: [
                'Masad (drop Kasratayn to Sukoon + Qalqalah Kubra on د)',
                'Masadin (keep Kasratayn)',
                'Masadā (add Alif)',
              ],
              optionsUr: [
                'مَسَدْ (تنوین گرا کر دال کو ساکن اور قلقلہ کبریٰ کے ساتھ)',
                'مَسَدِنْ',
                'مَسَدَا',
              ],
              correctIndex: 0,
              explanation: 'Kasratayn drops to pure Sukoon at a stop, triggering Qalqalah Kubra on final د.',
              explanationUr: 'دو زیر وقف میں سکون بن جاتے ہیں اور دال پر قلقلہ کبریٰ ہوتا ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm12l3-q1',
            type: 'mcq',
            prompt: 'Which ending keeps a 2-count Alif when you stop on it?',
            promptUr: 'کس علامت پر وقف کرنے سے ۲ حرکات الفِ مدّہ برقرار رہتا ہے؟',
            options: [
              'Fathatayn (ـًا) on a non-Taa-Marbutah letter (e.g., حَكِيمًا -> Ḥakīmā)',
              'Dammatayn (ـٌ) like أَحَدٌ',
              'Taa Marbutah with Fathatayn (ـةً)',
            ],
            optionsUr: [
              'غیرِ گول تاء پر دو زبر (ـًا) جیسے حَكِيمًا -> حَكِيمَا',
              'دو پیش (ـٌ) جیسے أَحَدٌ',
              'گول تاء پر دو زبر (ـةً)',
            ],
            correctIndex: 0,
            explanation: 'Only Fathatayn on regular letters becomes Madd ‘Iwad (2 counts) at a stop.',
            explanationUr: 'صرف عام حرف پر دو زبر وقف میں ۲ حرکات مدِ عوض بنتے ہیں۔',
          },
        ],
      },
    ],
    moduleTest: [
      {
        id: 'm12-t1',
        type: 'mcq',
        prompt: 'What is the stopping pronunciation of ٱلْحَآقَّةُ (101/69)?',
        promptUr: 'لفظ ٱلْحَآقَّةُ پر وقف کرنے کی صحیح صورت کیا ہے؟',
        arabicSnippet: 'ٱلْحَآقَّةُ',
        options: [
          '6-count Madd Lazim -> heavy doubled ق -> clean Haa Sakinah (Al-Ḥāāāāāāqqah)',
          '2-count Madd -> Al-Ḥāqqatu',
          'Drop Taa Marbutah completely (Al-Ḥāqqa)',
        ],
        optionsUr: [
          '۶ حرکات مدِ لازم، مشدد قاف اور آخر میں ہائے ساکنہ (اَلْحَآقَّہْ)',
          '۲ حرکات مد اور آخر میں تُ',
          'آخری ہ کی آواز غائب کر دینا',
        ],
        correctIndex: 0,
        explanation: 'Combines Madd Lazim Kalimi Muthaqqal (6) + final Taa Marbutah stopping as Haa Sakinah.',
        explanationUr: 'اس میں ۶ حرکات مدِ لازم کلمی مثقل اور گول تاء کے ہائے ساکنہ بننے کا قاعدہ یکجا ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 13: PRACTICAL QURAN RECITATION (5 Selected Surahs)
  // =========================================================================
  {
    id: 'mod-13',
    moduleNumber: 13,
    levelId: 'practical',
    title: 'Practical Quran Recitation (Guided Surah Mastery)',
    titleUr: 'ماڈیول ۱۳: عملی مشقِ قرآن (منتخب سورتوں پر قواعد کا نفاذ)',
    summary:
      'Apply Makharij, Sifaat, Noon/Meem Sakinah, Ghunnah, Madd, Qalqalah, Tafkheem/Tarqeeq, and Waqf directly across Al-Fatihah, Al-Ikhlas, Al-Asr, Al-Falaq & An-Nas.',
    summaryUr:
      'سورۃ الفاتحہ، الاخلاص، العصر، الفلق اور الناس میں تمام تجویدی قواعد کا عملی نفاذ، قاری کی تلاوت اور براہِ راست ریکارڈنگ مشق۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm13-l1',
        moduleId: 'mod-13',
        lessonNumber: 1,
        title: 'Surah Al-Fatihah (1:1–7) — Complete Rule Walkthrough',
        titleUr: 'سورۃ الفاتحہ (۱:۱ تا ۷) — مکمل تجویدی تجزیہ و مشق',
        durationMin: 8,
        objectives: [
          'Keep light Lafz al-Jalalah in بِسْمِ ٱللَّهِ and full heavy Isti’la on صِرَٰطَ and ٱلضَّآلِّينَ.',
          'Hold the full 6-count Madd Lazim into doubled Laam on وَلَا ٱلضَّآلِّينَ without nasalizing.',
        ],
        objectivesUr: [
          'بِسْمِ ٱللَّهِ میں باریک لام اور صِرَٰطَ و ضَالِّينَ میں پُر تفخیم کی درست ادائیگی۔',
          'وَلَا ٱلضَّآلِّينَ میں ۶ حرکات مدِ لازم اور لام پر تشدید کی کامل مشق۔',
        ],
        explanation:
          'Al-Fatihah appears in every unit of daily Salah, making its accuracy vital. Key checkpoints: (1) بِسْمِ ٱللَّهِ: light Laam after Kasrah; clean Haa from the bottom throat on الرَّحْمَٰنِ الرَّحِيمِ (never confuse ح and ه). (2) ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ: keep ع clear from the mid-throat, stop on ن with 4-count Madd ‘Arid. (3) إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ: emphasize the Shaddah on يَّ without slipping into a glide. (4) ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ: crisp heavy ص and ط while keeping س and ت strictly light in الْمُسْتَقِيمَ. (5) غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ: light Izhar Shafawi on عَلَيْهِمْ, pure edge-of-tongue ض on الضَّآلِّينَ (NOT د or ظ!), 6 full counts on الآل, then clear doubled ل.',
        explanationUr:
          'سورۃ الفاتحہ ہر نماز کی رکعت کا رکن ہے، اس لیے اس کے تجویدی نکات کی درستی نہایت اہم ہے: (۱) بِسْمِ ٱللَّهِ میں زیر کے بعد لفظِ اللہ کا لام باریک اور الرَّحْمَٰنِ میں ح حلق کے درمیان سے صاف نکالیں۔ (۲) ٱلْعَٰلَمِينَ میں عین حلق کے درمیان سے واضح ہو اور آخر میں ۴ حرکات مدِ عارض۔ (۳) إِيَّاكَ میں یا کی تشدید دبا کر پڑھیں۔ (۴) ٱهْدِنَا ٱلصِّرَٰطَ میں ص اور ط پُر جبکہ ٱلْمُسْتَقِيمَ میں س اور ت بالکل باریک رہیں (ش یا ط نہ بنیں)۔ (۵) وَلَا ٱلضَّآلِّينَ میں ض زبان کی کروٹ سے نکلے، دال یا ظا نہ بنے، اور ۶ حرکات مدِ لازم کے بعد لام مشدد ادا ہو۔',
        mouthTongueGuidance:
          'Watch your tongue on الْمُسْتَقِيمَ — learners often accidentally turn ت into heavy ط because of neighboring ق. Keep ت strictly behind upper front teeth!',
        mouthTongueGuidanceUr:
          'ٱلْمُسْتَقِيمَ میں ق کے اثر سے ت کو ط نہ بنائیں؛ ت کی نوک اوپر والے دانتوں کی جڑ پر ہلکی رکھیں۔',
        examples: [
          {
            arabic: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ',
            translit: 'Ihdinā ṣ-ṣirāṭa l-mustaqīm',
            meaning: 'Guide us to the straight path.',
            meaningUr: 'ہمیں سیدھے راستے کی ہدایت دے۔',
            ruleTag: 'Light ت vs Heavy ق & ص',
            ruleTagUr: 'ت کی ترقیق اور ص/ق کی تفخیم',
            surahRef: 'Al-Fatihah 1:6',
            surahId: 1,
            ayahNum: 6,
            highlightColor: 'tafkheem',
          },
          {
            arabic: 'وَلَا ٱلضَّآلِّينَ',
            translit: 'Wa laḍ-ḍāāāāāāllīīīn (6 counts + doubled ل)',
            meaning: 'And not of those who went astray.',
            meaningUr: 'اور نہ گمراہوں کے راستے پر۔',
            ruleTag: 'Madd Lazim (6) + Makhraj ض',
            ruleTagUr: 'مدِ لازم ۶ حرکات + مخرج ض',
            surahRef: 'Al-Fatihah 1:7',
            surahId: 1,
            ayahNum: 7,
            highlightColor: 'madd',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 7,
          label: 'Listen: Al-Fatihah 1:7 (Qari Model)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۷',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Saying “Al-hamdu” with heavy ح instead of middle-throat ح, or missing Shaddah on إِيَّاكَ.',
          'Turning ض in الضَّآلِّينَ into a hard د or buzzed ظ, or cutting the 6-count Madd short.',
        ],
        commonMistakesUr: [
          'اَلْحَمْدُ میں ح کو خلط کرنا یا إِيَّاكَ کی تشدید ڈھیلی چھوڑ دینا۔',
          'الضَّآلِّينَ میں ض کو دال یا ظا بنا دینا یا ۶ حرکات پورے نہ کھینچنا۔',
        ],
        exercise: {
          title: 'Al-Fatihah Accuracy Spotter',
          titleUr: 'سورۃ الفاتحہ کی مشق',
          instruction: 'Select the right Tajweed correction for Al-Fatihah.',
          instructionUr: 'سورۃ الفاتحہ کی درست ادائیگی منتخب کریں:',
          items: [
            {
              id: 'm13l1-ex1',
              arabic: 'ٱلْمُسْتَقِيمَ',
              prompt: 'In ٱلْمُسْتَقِيمَ, which letter is heavy while س and ت must stay strictly light?',
              promptUr: 'ٱلْمُسْتَقِيمَ میں کون سا حرف پُر ہے جبکہ س اور ت کو باریک رکھنا لازم ہے؟',
              options: [
                'ق (Qaaf) is heavy; س and ت are light Istifal letters',
                'س and ت become heavy before ق',
                'م is heavy',
              ],
              optionsUr: [
                'ق پُر ہے جبکہ س اور ت بالکل باریک رہیں گے',
                'س اور ت بھی پُر ہو جائیں گے',
                'میم پُر ہوگا',
              ],
              correctIndex: 0,
              explanation: 'Only ق carries Isti’la; keep س and ت clean and thin.',
              explanationUr: 'صرف ق حروفِ مستعلیہ میں سے ہے، اس لیے س اور ت کو باریک رکھنا واجب ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm13l1-q1',
            type: 'word_spot',
            prompt: 'Which two major Tajweed points combine inside ٱلضَّآلِّينَ?',
            promptUr: 'کلمہ ٱلضَّآلِّينَ میں کون سے دو بڑے تجویدی قواعد جمع ہیں؟',
            arabicSnippet: 'ٱلضَّآلِّينَ',
            options: [
              'Heavy edge-tongue ض + 6-count Madd Lazim Kalimi Muthaqqal into doubled ل',
              'Ikhfa Haqiqi + Qalqalah',
              'Madd Munfasil + Iqlab',
            ],
            optionsUr: [
              'ض کا مخرج و تفخیم + ۶ حرکات مدِ لازم کلمی مثقل + مشدد لام',
              'اخفاء + قلقلہ',
              'مدِ منفصل + اقلاب',
            ],
            correctIndex: 0,
            explanation: 'It tests edge-tongue ض, 6-count Madd Lazim, and the final Madd ‘Arid at stop.',
            explanationUr: 'اس ایک لفظ میں ض کی تفخیم، ۶ حرکات مدِ لازم اور آخر میں مدِ عارض جمع ہیں۔',
          },
        ],
        practicalPracticeTarget: { surahId: 1, ayahNum: 7, surahName: 'Al-Fatihah' },
      },
      {
        id: 'm13-l2',
        moduleId: 'mod-13',
        lessonNumber: 2,
        title: 'Surah Al-Ikhlas (112:1–4) — Qalqalah, Lafz al-Jalalah & Madd',
        titleUr: 'سورۃ الاخلاص (۱۱۲:۱ تا ۴) — قلقلہ اور لفظِ اللہ کی مشق',
        durationMin: 6,
        objectives: [
          'Execute crisp Qalqalah Kubra when stopping at the end of every Ayah (أَحَدْ, ٱلصَّمَدْ, يَلِدْ, يُولَدْ, أَحَدْ).',
          'Balance heavy Laam in ٱللَّهُ against light Waqf stops and crisp throat letters ح، ه، خ.',
        ],
        objectivesUr: [
          'سورۃ الاخلاص کی ہر آیت کے آخر میں قلقلہ کبریٰ کی صاف ادائیگی (أَحَدْ، ٱلصَّمَدْ، يَلِدْ، يُولَدْ)۔',
          'لفظِ اللہ کا پُر لام اور ح، ہ، ق کی درست ادائیگی۔',
        ],
        explanation:
          'Surah Al-Ikhlas packs multiple core rules into 4 short verses: (1) Ayah 1 (قُلْ هُوَ ٱللَّهُ أَحَدٌ): start on deep-uvular heavy قُ, keep هُوَ light, heavy Laam in ٱللَّهُ (preceded by Fathah), clear middle-throat حَ, and stop on د with clean Qalqalah Kubra (without echoing “Aḥada”). (2) Ayah 2 (ٱللَّهُ ٱلصَّمَدُ): heavy صَ followed by light مَ, then Qalqalah Kubra on دْ. (3) Ayah 3 (لَمْ يَلِدْ وَلَمْ يُولَدْ): notice Qalqalah Sughra on يَلِدْ in the middle, light Izhar Shafawi on both مْ, and Qalqalah Kubra at the end of يُولَدْ. (4) Ayah 4 (وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ): Idgham bila Ghunnah in يَكُن لَّهُۥ (Noon disappears completely into لّ), 2-count Madd Silah Sughra on لَهُۥ, Izhar Halqi in كُفُوًا أَحَدٌ (Tanween clear before ء), and final Qalqalah Kubra!',
        explanationUr:
          'سورۃ الاخلاص کی ۴ مختصر آیات میں اہم قواعد جمع ہیں: (۱) قُلْ هُوَ ٱللَّهُ أَحَدٌ: پُر قاف، باریک ہ، پُر لفظِ اللہ اور آخر میں دال پر قلقلہ کبریٰ (دال پر زبر یا زیر لگائے بغیر)۔ (۲) ٱللَّهُ ٱلصَّمَدُ: ص پُر اور م باریک، آخر میں دال پر قلقلہ کبریٰ۔ (۳) لَمْ يَلِدْ وَلَمْ يُولَدْ: میم ساکن کا اظہارِ شفوی، درمیان میں يَلِدْ پر قلقلہ صغریٰ اور آخر میں يُولَدْ پر قلقلہ کبریٰ۔ (۴) وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ: يَكُن لَّهُۥ میں نون ساکن کا لام میں ادغام بلا غنہ، لَهُۥ پر ۲ حرکات مدِ صلہ صغریٰ، كُفُوًا أَحَدٌ میں اظہارِ حلقی اور آخر میں قلقلہ کبریٰ۔',
        mouthTongueGuidance:
          'In يَكُن لَّهُۥ, ensure there is ZERO nasal Ghunnah when merging Noon into Laam — go cleanly from Dammah on كُ directly into doubled L.',
        mouthTongueGuidanceUr:
          'يَكُن لَّهُۥ میں نون کو لام میں ملاتے وقت ناک میں آواز بالکل نہ لے جائیں کیونکہ لام ادغامِ بلا غنہ کا حرف ہے۔',
        examples: [
          {
            arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
            translit: 'Wa lam yakul-lahū kufuwan aḥad',
            meaning: 'Nor is there to Him any equivalent.',
            meaningUr: 'اور اس کا کوئی ہمسر نہیں۔',
            ruleTag: 'Idgham bila Ghunnah + Izhar + Qalqalah',
            ruleTagUr: 'ادغام بلا غنہ + اظہار + قلقلہ',
            surahRef: 'Al-Ikhlas 112:4',
            surahId: 112,
            ayahNum: 4,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 112,
          ayahNum: 4,
          label: 'Listen: Al-Ikhlas 112:4 (Combined Rules)',
          labelUr: 'سنیں: سورۃ الاخلاص ۱۱۲:۴',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Adding Ghunnah on يَكُن لَّهُۥ (Idgham into Laam has NO Ghunnah).',
          'Joining ٱللَّهُ ٱلصَّمَدُ directly from Ayah 1 (أَحَدٌ ٱللَّهُ = Aḥadun-illāhu) WITHOUT knowing the silent joining Kasrah rule (Nun Qutni)! Best practice for learners: stop cleanly on each ayah.',
        ],
        commonMistakesUr: [
          'يَكُن لَّهُۥ میں غنہ کر دینا۔',
          'پہلی اور دوسری آیت ملاتے وقت تنوین کے نیچے زیرِ التقاءِ ساکنین (أَحَدُنِ ٱللَّهُ) بھول جانا؛ اس لیے ہر آیت پر وقف کرنا بہتر ہے۔',
        ],
        exercise: {
          title: 'Al-Ikhlas Rule Check',
          titleUr: 'سورۃ الاخلاص کی مشق',
          instruction: 'Identify each rule inside Al-Ikhlas 112:4.',
          instructionUr: 'سورۃ الاخلاص کی چوتھی آیت کے قواعد پہچانیں:',
          items: [
            {
              id: 'm13l2-ex1',
              arabic: 'كُفُوًا أَحَدٌۢ',
              prompt: 'In كُفُوًا أَحَدٌ, Fathatayn on و precedes Hamza (أ). Which rule applies?',
              promptUr: 'كُفُوًا أَحَدٌ میں تنوین کے بعد ہمزہ آنے پر کون سا قاعدہ ہے؟',
              options: [
                'Izhar Halqi — pronounce Tanween clearly with no extra Ghunnah',
                'Ikhfa Haqiqi',
                'Idgham with Ghunnah',
              ],
              optionsUr: [
                'اظہارِ حلقی — تنوین کو بغیر غنہ کے واضح ادا کریں',
                'اخفائے حقیقی',
                'ادغام مع الغنہ',
              ],
              correctIndex: 0,
              explanation: 'Hamza (أ) is the very first throat letter of Izhar Halqi.',
              explanationUr: 'ہمزہ حروفِ حلقی میں سے ہے اس لیے تنوین کا اظہارِ حلقی ہوگا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm13l2-q1',
            type: 'word_spot',
            prompt: 'Which kind of Qalqalah occurs when stopping on ٱلصَّمَدُ at the end of Al-Ikhlas 112:2?',
            promptUr: 'ٱلصَّمَدُ کے آخر میں وقف کرنے پر کون سا قلقلہ ہوتا ہے؟',
            arabicSnippet: 'ٱللَّهُ ٱلصَّمَدُ',
            options: [
              'Qalqalah Kubra (Large/Clear echo at stop)',
              'Qalqalah Sughra (Mid-word)',
              'No Qalqalah',
            ],
            optionsUr: [
              'قلقلہ کبریٰ (وقف کی وجہ سے واضح اچھال)',
              'قلقلہ صغریٰ',
              'کوئی قلقلہ نہیں',
            ],
            correctIndex: 0,
            explanation: 'Stopping on final د makes it Sakin at word-end, yielding Qalqalah Kubra.',
            explanationUr: 'آخری حرفِ قلقلہ پر وقف ہونے کی وجہ سے قلقلہ کبریٰ ادا ہوتا ہے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 112, ayahNum: 1, surahName: 'Al-Ikhlas' },
      },
      {
        id: 'm13-l3',
        moduleId: 'mod-13',
        lessonNumber: 3,
        title: 'Surah Al-Asr (103:1–3) — Heavy Raa, Ikhfa, Madd & Qalqalah',
        titleUr: 'سورۃ العصر (۱۰۳:۱ تا ۳) — را، اخفاء، مد اور قلقلہ کی مشق',
        durationMin: 6,
        objectives: [
          'Stop cleanly on وَٱلْعَصْرِ and خُسْرٍ with heavy Raa without adding a trailing vowel.',
          'Recite ٱلْإِنسَٰنَ with smooth 2-count Ikhfa Haqiqi and ٱلصَّٰلِحَٰتِ with light Laam after heavy ص.',
        ],
        objectivesUr: [
          'وَٱلْعَصْرِ اور خُسْرٍ پر وقف کرتے وقت ماقبل ساکن و زبر/پیش کے سبب پُر را کی درست ادائیگی۔',
          'ٱلْإِنسَٰنَ میں اخفاء اور وَتَوَاصَوْا۟ میں واؤِ لین کی مشق۔',
        ],
        explanation:
          'Surah Al-Asr highlights subtle consonant transitions: (1) وَٱلْعَصْرِ: keep ع clear, heavy صْ with Safir whistle without bouncing (no Qalqalah on ص!), and stop on heavy Raa (because Raa Sakinah jumps back past Sakin ص to Fathah on ع). (2) إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ: 2-count Ghunnah on نَّ, 2-count Ikhfa on نس (tongue near dental ridge without touching), and heavy Raa stop on خُسْرٍ (jumps back past سْ to Dammah on خُ). (3) إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ: notice Nabrah emphasis on doubled قِّ in بِٱلْحَقِّ (followed by crisp Qalqalah Akbar), and heavy Raa after Qalqalah بْ in بِٱلصَّبْرِ.',
        explanationUr:
          'سورۃ العصر میں باریک تجویدی نکات کا خوبصورت امتزاج ہے: (۱) وَٱلْعَصْرِ: ص ساکن کو قلقلہ سے بچاتے ہوئے صفیر کے ساتھ پڑھیں، اور وقف پر را پُر ہوگی (کیونکہ ص ساکن کے ماقبل ع پر زبر ہے)۔ (۲) إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ: نون مشدد پر ۲ حرکات غنہ، نس میں اخفائے حقیقی اور خُسْرٍ پر وقف میں را پُر ہوگی۔ (۳) وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ: بِٱلْحَقِّ پر وقف میں مشدد قاف پر دباؤ دے کر پھر واضح قلقلہ اکبر کریں، اور بِٱلصَّبْرِ میں ب پر قلقلہ صغریٰ کے بعد را پُر ادا ہو۔',
        mouthTongueGuidance:
          'In بِٱلْحَقِّ, hold the doubled Qaf for a split second before popping the Qalqalah release; in بِٱلصَّبْرِ, keep Raa heavy right after Baa’s light Qalqalah.',
        mouthTongueGuidanceUr:
          'بِٱلْحَقِّ پر وقف کرتے وقت قاف مشدد کو ایک لمحہ روک کر پھر قلقلہ کریں، اور بِٱلصَّبْرِ میں ب کے قلقلہ کے فوراً بعد را پُر رکھیں۔',
        examples: [
          {
            arabic: 'إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ',
            translit: 'Inna l-insāna lafī khusr',
            meaning: 'Indeed, mankind is in loss.',
            meaningUr: 'بے شک انسان گھاٹے میں ہے۔',
            ruleTag: 'Ghunnah + Ikhfa + Heavy Raa Stop',
            ruleTagUr: 'غنہ + اخفاء + رائے مفخمہ',
            surahRef: 'Al-Asr 103:2',
            surahId: 103,
            ayahNum: 2,
            highlightColor: 'ikhfa',
          },
        ],
        qariDemo: {
          surahId: 103,
          ayahNum: 3,
          label: 'Listen: Al-Asr 103:3 (Qari Recitation)',
          labelUr: 'سنیں: سورۃ العصر ۱۰۳:۳',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Adding a vowel after صْ in وَٱلْعَصْرِ (“Wa l-‘aṣari” instead of “Wa l-‘aṣr”).',
          'Touching the gum ridge in ٱلْإِنسَٰنَ (turning Ikhfa into Izhar).',
        ],
        commonMistakesUr: [
          'وَٱلْعَصْرِ میں ص ساکن پر زبر یا جھٹکا لگا کر “وَالْعَصَرِ” پڑھ دینا۔',
          'ٱلْإِنسَٰنَ میں نون کو تالو سے لگا کر اخفاء ختم کر دینا۔',
        ],
        exercise: {
          title: 'Al-Asr Checkpoint',
          titleUr: 'سورۃ العصر کی مشق',
          instruction: 'Select the right Tajweed analysis.',
          instructionUr: 'درج ذیل لفظ کا صحیح تجویدی حکم چنیں:',
          items: [
            {
              id: 'm13l3-ex1',
              arabic: 'إِنَّ ٱلْإِنسَٰنَ',
              prompt: 'What are the two Ghunnah moments inside إِنَّ ٱلْإِنسَٰنَ?',
              promptUr: 'إِنَّ ٱلْإِنسَٰنَ میں دو جگہ کن قواعد کے تحت غنہ ہوگا؟',
              options: [
                'Noon Mushaddadah in إِنَّ (2 beats) + Ikhfa Haqiqi on نْس in ٱلْإِنسَٰنَ (2 beats)',
                'Iqlab + Izhar Halqi',
                'Idgham Shafawi',
              ],
              optionsUr: [
                'إِنَّ میں نون مشدد پر غنہ + ٱلْإِنسَٰنَ میں نون ساکن کا اخفائے حقیقی',
                'اقلاب + اظہار',
                'ادغام شفوی',
              ],
              correctIndex: 0,
              explanation: 'Both Noon Mushaddadah and Noon Sakinah before س require 2-count nasal Ghunnah.',
              explanationUr: 'نون مشدد اور س سے پہلے نون ساکن دونوں پر ۲ حرکات غنہ ہوگا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm13l3-q1',
            type: 'mcq',
            prompt: 'Why is Raa heavy when stopping on وَٱلْعَصْرِ even though ص before it carries Sukoon?',
            promptUr: 'وَٱلْعَصْرِ میں ص ساکن کے باوجود وقف پر را پُر کیوں پڑھی جاتی ہے؟',
            arabicSnippet: 'وَٱلْعَصْرِ',
            options: [
              'Because the preceding letter ص is Sakin, so we check the vowel before it — عَ has Fathah!',
              'Because every final Raa is always heavy',
              'Because of Qalqalah',
            ],
            optionsUr: [
              'کیونکہ ص ساکن ہے اس لیے اس سے پہلے ع کی زبر دیکھی جائے گی (اور ص خود بھی مستعلیہ ہے)',
              'کیونکہ ہر آخری را پُر ہوتی ہے',
              'قلقلہ کی وجہ سے',
            ],
            correctIndex: 0,
            explanation: 'When stopping on Raa after a Sakin consonant (non-Yaa), look one letter further back: عَ has Fathah -> Heavy Raa.',
            explanationUr: 'یا کے علاوہ کسی ساکن کے بعد را پر وقف ہو تو ماقبل کی حرکت (ع پر زبر) کے مطابق را پُر ہوتی ہے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 103, ayahNum: 3, surahName: 'Al-Asr' },
      },
      {
        id: 'm13-l4',
        moduleId: 'mod-13',
        lessonNumber: 4,
        title: 'Surah Al-Falaq (113:1–5) — Throat Letters, Qalqalah & Ikhfa',
        titleUr: 'سورۃ الفلق (۱۱۳:۱ تا ۵) — قلقلہ، اخفاء اور حروفِ حلقی کی مشق',
        durationMin: 6,
        objectives: [
          'Distinguish خ، ق، غ cleanly without turning خ into ك or ق into light ك.',
          'Hold smooth 2-count Ikhfa in مِنْ شَرِّ and ٱلنَّفَّٰثَٰتِ without dropping Ghunnah.',
        ],
        objectivesUr: [
          'حروفِ حلقی خ اور غ کی صحیح ادائیگی اور ق پر قلقلہ کبریٰ۔',
          'مِن شَرِّ میں اخفائے حقیقی اور فِى ٱلْعُقَدِ میں قلقلہ کبریٰ کی مشق۔',
        ],
        explanation:
          'Al-Falaq is a protective Surah filled with deep throat/uvular letters and Qalqalah: (1) قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ: crisp heavy ق, light ذ with tongue tip gently between front teeth, heavy Qalqalah Kubra on فَلَقْ. (2) مِن شَرِّ مَا خَلَقَ: 2-count Ikhfa in مِن شَرِّ (hover tongue near palate for ش), heavy خ followed by light ل then heavy ق with Qalqalah Kubra! (3) وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ: heavy غَ (top throat), Izhar Halqi in غَاسِقٍ إِذَا (Tanween clearly pronounced before إِ), and Qalqalah Kubra on وَقَبْ. (4) وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ: 2-count Ghunnah on نَّ, gentle breath on ث (NOT س!), and crisp Qalqalah Kubra on دْ. (5) وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ: Izhar Halqi on حَاسِدٍ إِذَا and clean middle-throat ح.',
        explanationUr:
          'سورۃ الفلق میں مخرج اور تجوید کی شاندار مشق ہے: (۱) بِرَبِّ ٱلْفَلَقِ: ع حلق کے درمیان سے، ذ زبان کی نوک سے اور ق پر پُر قلقلہ کبریٰ۔ (۲) مِن شَرِّ مَا خَلَقَ: مِن شَرِّ میں اخفاء، خ اور ق پُر جبکہ درمیان میں ل باریک، آخر میں ق پر قلقلہ کبریٰ۔ (۳) غَاسِقٍ إِذَا وَقَبَ: غ اوپری حلق سے پُر، قٍ کے بعد ہمزہ پر اظہارِ حلقی، اور وَقَبْ پر قلقلہ کبریٰ۔ (۴) ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ: ن مشدد پر غنہ، ث زبان کی نوک سے (س نہ بنے)۔ (۵) حَاسِدٍ إِذَا حَسَدَ: اظہارِ حلقی اور دال پر قلقلہ۔',
        mouthTongueGuidance:
          'Keep ث in ٱلنَّفَّٰثَٰتِ strictly interdental (tip of tongue lightly touching upper front teeth edge) so it never turns into “Naffāsāti”!',
        mouthTongueGuidanceUr:
          'ٱلنَّفَّٰثَٰتِ میں ث زبان کی نوک اوپر والے سامنے کے دانتوں کے سرے پر رکھ کر نرمی سے ادا کریں تاکہ س کی آواز نہ آئے۔',
        examples: [
          {
            arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
            translit: 'Wa min sharri ghāsiqin idhā waqab',
            meaning: 'And from the evil of darkness when it settles.',
            meaningUr: 'اور اندھیری رات کے شر سے جب وہ چھا جائے۔',
            ruleTag: 'Ikhfa + Izhar Halqi + Qalqalah Kubra',
            ruleTagUr: 'اخفاء + اظہار + قلقلہ کبریٰ',
            surahRef: 'Al-Falaq 113:3',
            surahId: 113,
            ayahNum: 3,
            highlightColor: 'qalqalah',
          },
        ],
        qariDemo: {
          surahId: 113,
          ayahNum: 3,
          label: 'Listen: Al-Falaq 113:3',
          labelUr: 'سنیں: سورۃ الفلق ۱۱۳:۳',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Substituting ث in النَّفَّٰثَٰتِ with س, or dropping Izhar on حَاسِدٍ إِذَا.',
        ],
        commonMistakesUr: [
          'ٱلنَّفَّٰثَٰتِ میں ث کو س پڑھ دینا یا حَاسِدٍ إِذَا میں غنہ کھینچ دینا۔',
        ],
        exercise: {
          title: 'Al-Falaq Makhraj & Noon Check',
          titleUr: 'سورۃ الفلق کی مشق',
          instruction: 'Select the accurate rule for each spot.',
          instructionUr: 'درست قاعدہ منتخب کریں:',
          items: [
            {
              id: 'm13l4-ex1',
              arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
              prompt: 'In this single ayah, which two Noon/Tanween rules appear?',
              promptUr: 'اس ایک آیت میں نون ساکن اور تنوین کے کون سے دو مختلف قواعد موجود ہیں؟',
              options: [
                'Ikhfa Haqiqi on مِن شَرِّ (2 beats) + Izhar Halqi on حَاسِدٍ إِذَا (no extra Ghunnah)',
                'Both are Iqlab',
                'Idgham with Ghunnah',
              ],
              optionsUr: [
                'مِن شَرِّ میں اخفائے حقیقی (۲ حرکات غنہ) + حَاسِدٍ إِذَا میں اظہارِ حلقی (بغیر غنہ)',
                'دونوں اقلاب ہیں',
                'ادغام مع الغنہ ہے',
              ],
              correctIndex: 0,
              explanation: 'ش triggers Ikhfa, whereas إ (Hamza) triggers crisp Izhar Halqi.',
              explanationUr: 'ش حرفِ اخفاء ہے اور ہمزہ حرفِ حلقی (اظہار) ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm13l4-q1',
            type: 'word_spot',
            prompt: 'Which letter pair inside ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ requires a 2-count Ghunnah?',
            promptUr: 'ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ میں کس حرف پر ۲ حرکات غنہ واجب ہے؟',
            arabicSnippet: 'ٱلنَّفَّٰثَٰتِ',
            options: [
              'نَّ (Noon Mushaddadah)',
              'فَّ (Faa Mushaddadah)',
              'دِ (Daal at stop)',
            ],
            optionsUr: [
              'نَّ (نون مشدد)',
              'فَّ (فاء مشدد)',
              'دِ (آخری دال)',
            ],
            correctIndex: 0,
            explanation: 'Only Noon and Meem Mushaddadah take mandatory 2-count Ghunnah (not فَّ!).',
            explanationUr: 'صرف نون اور میم مشدد پر غنہ ہوتا ہے، فاء مشدد پر نہیں۔',
          },
        ],
        practicalPracticeTarget: { surahId: 113, ayahNum: 1, surahName: 'Al-Falaq' },
      },
      {
        id: 'm13-l5',
        moduleId: 'mod-13',
        lessonNumber: 5,
        title: 'Surah An-Nas (114:1–6) — Ghunnah, Madd ‘Arid & Breath Control',
        titleUr: 'سورۃ الناس (۱۱۴:۱ تا ۶) — غنہ، مدِ عارض اور سانس پر قابو',
        durationMin: 6,
        objectives: [
          'Maintain consistent 2-count Ghunnah on every ٱلنَّاسِ followed by consistent 4-count Madd ‘Arid at stops.',
          'Recite ٱلْوَسْوَاسِ ٱلْخَنَّاسِ and مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ with crisp distinction between س, خ, ج and ه.',
        ],
        objectivesUr: [
          'ہر آیت کے آخر میں ٱلنَّاسِ کے نون مشدد پر ۲ حرکات غنہ اور مدِ عارض پر ۴ حرکات کا متوازن امتزاج۔',
          'ٱلْوَسْوَاسِ ٱلْخَنَّاسِ میں و، س، خ اور جِنَّةِ کی درست ادائیگی۔',
        ],
        explanation:
          'Surah An-Nas trains rhythm between Ghunnah (2 beats) and Madd ‘Arid lis-Sukoon (2/4/6 beats) across six verses: Notice that 5 out of 6 verses end in ٱلنَّاسِ! In every occurrence: (1) Laam Shamsiyyah drops silently into نَّ, (2) hold Noon Mushaddadah cleanly in the nose for 2 counts, (3) drop cleanly from nasal Ghunnah into clear oral Madd ‘Arid (do NOT carry nasal resonance onto the Alif of نَّاس!). In Ayah 4 (مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ), keep Ikhfa on مِن شَرِّ, crisp whistle on س, and heavy upper-throat خَ in ٱلْخَنَّاسِ. In Ayah 6 (مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ), give نَّ in جِنَّةِ its 2-count Ghunnah as well.',
        explanationUr:
          'سورۃ الناس میں غنہ (۲ حرکات) اور مدِ عارض (۴ حرکات) کے درمیان خوبصورت توازن کی مشق ہوتی ہے کیونکہ چھ میں سے پانچ آیات ٱلنَّاسِ پر ختم ہوتی ہیں۔ ہر بار: (۱) لامِ شمسی گر جائے گا، (۲) نون مشدد پر ناک میں ۲ حرکات غنہ ہو، (۳) غنہ ختم کر کے الفِ مدّہ کو منہ سے صاف ادا کریں (آخری س تک ناک میں آواز نہ لے جائیں)۔ چوتھی آیت میں مِن شَرِّ پر اخفاء اور خَنَّاسِ کا خ پُر ہو۔ چھٹی آیت مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ میں جِنَّةِ کے نون مشدد پر بھی ۲ حرکات غنہ ادا کریں۔',
        mouthTongueGuidance:
          'Hold the 2-count Ghunnah on نَّ while tongue seals the gum ridge, then open the jaw cleanly to release Alif strictly through the mouth.',
        mouthTongueGuidanceUr:
          'نون مشدد پر ۲ حرکات غنہ مکمل کر کے جب منہ کھولیں تو الف کی آواز صرف منہ سے نکالیں، ناک سے نہیں۔',
        examples: [
          {
            arabic: 'مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ',
            translit: 'Min sharri l-waswāsi l-khannās',
            meaning: 'From the evil of the retreating whisperer.',
            meaningUr: 'وسوسہ ڈال کر پیچھے ہٹ جانے والے کے شر سے۔',
            ruleTag: 'Ikhfa + Heavy خ + Ghunnah + Madd ‘Arid',
            ruleTagUr: 'اخفاء + خ کی تفخیم + غنہ + مدِ عارض',
            surahRef: 'An-Nas 114:4',
            surahId: 114,
            ayahNum: 4,
            highlightColor: 'ghunnah',
          },
        ],
        qariDemo: {
          surahId: 114,
          ayahNum: 6,
          label: 'Listen: An-Nas 114:6 (مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ)',
          labelUr: 'سنیں: سورۃ الناس ۱۱۴:۶',
        },
        diagramType: 'practical',
        commonMistakes: [
          'Nasalizing the Alif vowel of ٱلنَّاسِ by forgetting to close off Al-Khayshum after the 2-count Ghunnah.',
        ],
        commonMistakesUr: [
          'ٱلنَّاسِ کے نون مشدد کا غنہ الف میں بھی جاری رکھنا۔',
        ],
        exercise: {
          title: 'An-Nas Rhythm Verification',
          titleUr: 'سورۃ الناس کی مشق',
          instruction: 'Identify how Ghunnah and Madd work together in ٱلنَّاسِ.',
          instructionUr: 'لفظ ٱلنَّاسِ میں غنہ اور مد کی ترتیب پہچانیں:',
          items: [
            {
              id: 'm13l5-ex1',
              arabic: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ',
              prompt: 'How many words in An-Nas 114:6 contain Noon Mushaddadah (2-count Ghunnah)?',
              promptUr: 'سورۃ الناس ۱۱۴:۶ میں کتنے الفاظ میں نون مشدد (۲ حرکات غنہ) موجود ہے؟',
              options: [
                'Both words: ٱلْجِنَّةِ AND وَٱلنَّاسِ',
                'Only وَٱلنَّاسِ',
                'Neither word',
              ],
              optionsUr: [
                'دونوں الفاظ میں: ٱلْجِنَّةِ اور وَٱلنَّاسِ',
                'صرف وَٱلنَّاسِ میں',
                'کسی میں نہیں',
              ],
              correctIndex: 0,
              explanation: 'Both ٱلْجِنَّةِ and وَٱلنَّاسِ carry نَّ requiring 2 counts of nasal Ghunnah.',
              explanationUr: 'جِنَّةِ اور وَٱلنَّاسِ دونوں میں نون مشدد ہے اس لیے دونوں پر ۲ حرکات غنہ ہوگا۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm13l5-q1',
            type: 'ghunnah_id',
            prompt: 'When reciting ٱلنَّاسِ at a verse ending, where must the nasal resonance stop?',
            promptUr: 'ٱلنَّاسِ پڑھتے وقت ناک کی آواز (غنہ) کہاں ختم ہو جانی چاہیے؟',
            arabicSnippet: 'ٱلنَّاسِ',
            options: [
              'Right after the 2-count Ghunnah on نَّ, so the Alif vowel sounds clean from the mouth',
              'Hold the nasal tone all the way into س',
              'Do not apply any Ghunnah on نَّ',
            ],
            optionsUr: [
              'نون مشدد کے ۲ حرکات غنہ کے فوراً بعد، تاکہ الف منہ سے صاف ادا ہو',
              'آخری س تک ناک میں رکھیں',
              'ن پر غنہ نہ کریں',
            ],
            correctIndex: 0,
            explanation: 'Ghunnah belongs to Noon/Meem — oral Madd vowels must always be free of nasal distortion.',
            explanationUr: 'غنہ صرف نون و میم سے خاص ہے، الفِ مدّہ صاف منہ سے ادا ہونا چاہیے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 114, ayahNum: 6, surahName: 'An-Nas' },
      },
    ],
    moduleTest: [
      {
        id: 'm13-t1',
        type: 'word_spot',
        prompt: 'Which set of rules correctly summarizes Surah Al-Ikhlas 112:1 (قُلْ هُوَ ٱللَّهُ أَحَدٌ)?',
        promptUr: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ میں کون سے اہم قواعد جمع ہیں؟',
        arabicSnippet: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
        options: [
          'Heavy ق + Light Laam in قُلْ + Heavy Lafz al-Jalalah + Clear mid-throat ح + Qalqalah Kubra on د',
          'Ikhfa + Madd Lazim + Ghunnah',
          'Light Lafz al-Jalalah + Madd Munfasil',
        ],
        optionsUr: [
          'ق پُر + قُلْ کا لام باریک + لفظِ اللہ کا پُر لام + ح وسطِ حلق + دال پر قلقلہ کبریٰ',
          'اخفاء + مدِ لازم + غنہ',
          'باریک لفظِ اللہ + مدِ منفصل',
        ],
        correctIndex: 0,
        explanation: 'Every single element in Ayah 1 teaches precision across throat, tongue, and stop bounce.',
        explanationUr: 'اس ایک آیت میں قاف، لام، لفظِ اللہ، ح اور قلقلہ کبریٰ کی کامل مشق موجود ہے۔',
      },
    ],
  },

  // =========================================================================
  // MODULE 14: ADVANCED REVISION & FINAL ASSESSMENT (3 Lessons)
  // =========================================================================
  {
    id: 'mod-14',
    moduleNumber: 14,
    levelId: 'final',
    title: 'Revision & Final Comprehensive Assessment',
    titleUr: 'ماڈیول ۱۴: جامع دہرائی اور حتمی امتحان',
    summary:
      'High-yield revision of Makharij, Sifaat, Noon/Meem Sakinah, Madd & Waqf, followed by the Comprehensive Theory Exam & Practical Recitation Evaluation.',
    summaryUr:
      'مخارج، صفات، نون و میم ساکن، مد و وقف کی جامع دہرائی، نظریاتی امتحان اور عملی تلاوت کا جائزہ (واضح رہے کہ یہ ایپ رسمی اجازہ جاری نہیں کرتی)۔',
    riwayah: "Hafs 'an 'Asim",
    lessons: [
      {
        id: 'm14-l1',
        moduleId: 'mod-14',
        lessonNumber: 1,
        title: 'Part A Revision: Makharij, Sifaat & Confusing Letter Pairs',
        titleUr: 'دہرائی (حصہ الف): مخارج، صفات اور ملتے جلتے حروف',
        durationMin: 6,
        objectives: [
          'Rapidly verify all 5 macro articulation regions (Al-Jawf, Al-Halq, Al-Lisan, Ash-Shafatan, Al-Khayshum) and 17 Makharij.',
          'Check mastery of the 7 confusing pairs (س/ص, ت/ط, ذ/ز, ح/ه, ع/ء, ق/ك, ض/ظ) and Qalqalah letters.',
        ],
        objectivesUr: [
          'پانچ بڑے مخارج (جوف، حلق، لسان، شفتان، خیشوم) اور ۱۷ نقاط کی تیز دہرائی۔',
          '۷ ملتے جلتے حروف کے جوڑوں (س/ص، ت/ط، ذ/ز، ح/ہ، ع/ء، ق/ک، ض/ظ) اور صفات کی یاددہانی۔',
        ],
        explanation:
          'Before sitting the Final Assessment, review the core phonetic foundation: (1) 5 Regions -> 17 Makharij: Al-Jawf (3 Madd vowels), Al-Halq (3 tiers: ء ه / ع ح / غ خ), Al-Lisan (10 points including deep ق/ك, mid ج ش ي, edges ض/ل, tip ن ر ط د ت ص ز س ظ ذ ث), Ash-Shafatan (2 points: ف and ب م و), Al-Khayshum (Ghunnah). (2) Confusing pairs: contrast light vs. heavy (س vs ص, ت vs ط, ك vs ق) and sibilant vs. interdental (ز vs ذ, س vs ث) and throat vs. chest/glottal (ح vs ه, ع vs ء). Remember Sifaat: Hams (فَحَثَّهُ شَخْصٌ سَكَتَ), Shiddah (أَجِدْ قَطٍ بَكَتْ), Isti’la (خُصَّ ضَغْطٍ قِظْ), Qalqalah (قُطْبُ جَدٍّ).',
        explanationUr:
          'حتمی امتحان سے پہلے بنیادی مخارج و صفات تازہ کریں: (۱) ۵ بڑے مخارج: جوفِ دہن (تینوں مد)، حلق (ء ہ / ع ح / غ خ)، زبان (۱۰ نکات: ق، ک، ج ش ی، ض، ل، ن، ر، ط د ت، ص ز س، ظ ذ ث)، ہونٹ (ف، ب م و)، خیشوم (غنہ)۔ (۲) ملتے جلتے حروف: ہلکے اور بھاری حروف کا فرق (س/ص، ت/ط، ک/ق) اور حلق کے فرق (ح/ہ، ع/ء) یاد رکھیں۔ (۳) مشہور مجموعے: ہمْس (فحثہ شخص سکت)، شدّت (أجد قط بکت)، استعلاء (خص ضغط قظ)، قلقلہ (قطب جد)۔',
        mouthTongueGuidance:
          'Whisper test for Hams vs. Jahr: put two fingers on your Adam’s apple — Jahr letters (ع، ذ، ز، ب، د، م) vibrate the vocal cords strongly; Hams letters (ف، ح، ث، ه، ش، خ، ص، س، ك، ت) release clean breath.',
        mouthTongueGuidanceUr:
          'گلے پر ہاتھ رکھ کر فرق محسوس کریں: جہر والے حروف میں گلے میں ارتعاش ہوتا ہے جبکہ ہمس والے حروف میں سانس کی آواز نکلتی ہے۔',
        examples: [
          {
            arabic: 'فَتَبَيَّنُوا۟ · ٱلْمُسْتَقِيمَ · عَسَىٰ',
            translit: 'Contrast ت vs ط, ق vs ك, ع vs ء, س vs ص',
            meaning: 'Cleanly distinguish every sibling letter in continuous Quranic recitation.',
            meaningUr: 'تلاوت میں ہر ملتے جلتے حرف کا الگ مخرج برقرار رکھیں۔',
            ruleTag: 'Core Makharij Check',
            ruleTagUr: 'بنیادی مخارج کا جائزہ',
            surahRef: 'Al-Hujurat 49:6',
            surahId: 49,
            ayahNum: 6,
            highlightColor: 'izhar',
          },
        ],
        qariDemo: {
          surahId: 49,
          ayahNum: 6,
          label: 'Listen: Al-Hujurat 49:6',
          labelUr: 'سنیں: سورۃ الحجرات ۴۹:۶',
        },
        diagramType: 'makharij',
        commonMistakes: [
          'Confusing edge-tongue ض with dental-edge ظ or heavy ذ.',
          'Saying deep uvular ق without throat depth, sounding like light ك.',
        ],
        commonMistakesUr: [
          'ض کو ظ یا دال کے مخرج سے نکال دینا۔',
          'قاف کو گہرائی کے بجائے کاف کے مخرج سے پڑھ دینا۔',
        ],
        exercise: {
          title: 'Rapid Makharij & Sifaat Warmup',
          titleUr: 'مخارج و صفات کی تیز مشق',
          instruction: 'Pick the correct anatomical origin.',
          instructionUr: 'درست مخرج منتخب کریں:',
          items: [
            {
              id: 'm14l1-ex1',
              arabic: 'ع ح · غ خ · ء ه',
              prompt: 'Which pair comes from the MIDDLE of the throat (Wasat al-Halq)?',
              promptUr: 'درج ذیل میں سے کون سا جوڑا حلق کے درمیانی حصے (وسطِ حلق) سے ادا ہوتا ہے؟',
              options: ['ع and ح', 'ء and ه', 'غ and خ'],
              optionsUr: ['ع اور ح', 'ء اور ہ', 'غ اور خ'],
              correctIndex: 0,
              explanation: 'ع and ح exit from Wasat al-Halq; ء/ه are deep throat; غ/خ are top throat.',
              explanationUr: 'ع اور ح وسطِ حلق سے، ء اور ہ اقصیٰ حلق سے جبکہ غ اور خ ادنیٰ حلق سے نکلتے ہیں۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm14l1-q1',
            type: 'sifah_match',
            prompt: 'Which letter combines Jahr (vocal vibration), Isti’la, Itbaq, AND Istitalah (lengthening along tongue edges)?',
            promptUr: 'وہ کون سا منفرد حرف ہے جس میں جہر، استعلاء، اطباق کے ساتھ صفتِ استطالت (زبان کی کروٹ کا پھیلاؤ) بھی پائی جاتی ہے؟',
            options: ['ض (Daad)', 'ص (Saad)', 'ق (Qaaf)'],
            optionsUr: ['ض (ضاد)', 'ص (صاد)', 'ق (قاف)'],
            correctIndex: 0,
            explanation: 'Istitalah (اِسْتِطَالَة) is unique exclusively to letter ض.',
            explanationUr: 'صفتِ استطالت صرف حرفِ ضاد (ض) سے خاص ہے۔',
          },
        ],
      },
      {
        id: 'm14-l2',
        moduleId: 'mod-14',
        lessonNumber: 2,
        title: 'Part B Revision: Noon/Meem Sakinah, Madd, Tafkheem & Waqf',
        titleUr: 'دہرائی (حصہ ب): نون و میم ساکن، مد، تفخیم اور وقف',
        durationMin: 6,
        objectives: [
          'Summarize the 4 Noon Sakinah rules, 3 Meem Sakinah rules, and all 2/4–5/6-beat Madd categories.',
          'Review stopping transformations (Sukoon, Madd ‘Iwad, Taa Marbutah -> Haa, Qalqalah Kubra).',
        ],
        objectivesUr: [
          'نون ساکن کے ۴ قواعد، میم ساکن کے ۳ قواعد اور مد کی تمام مقداروں (۲، ۴-۵، ۶ حرکات) کا خلاصہ۔',
          'وقف کے وقت آخری حرف اور علاماتِ وقف کی یاددہانی۔',
        ],
        explanation:
          'Quick Reference Sheet before your Final Exam: (1) Noon Sakinah / Tanween: Izhar (ء ه ع ح غ خ, no Ghunnah), Idgham with Ghunnah (ي ن م و, 2 beats; EXCEPT single-word دُنْيَا/قِنْوَانٌ/صِنْوَانٌ/بُنْيَانٌ which stay Izhar Mutlaq!), Idgham without Ghunnah (ل ر), Iqlab (ب -> hidden Meem, 2 beats), Ikhfa Haqiqi (remaining 15 letters, 2 beats). (2) Meem Sakinah: Ikhfa Shafawi (ب, 2 beats), Idgham Shafawi (م, 2 beats), Izhar Shafawi (remaining 26 letters, watch و & ف!). (3) Madd Counts in Hafs (Shatibiyyah): 2 beats (Tabee’i, Badal, ‘Iwad, Silah Sughra); 2/4/6 on stop (‘Arid lis-Sukoon, Leen); 4–5 beats (Wajib Muttasil, Jaiz Munfasil, Silah Kubra); 6 beats (Lazim Kalimi & Harfi). (4) Stopping: Vowels/Dammatayn/Kasratayn -> Sukoon; Fathatayn -> 2-count Alif; ة -> Haa Sakinah; end ق ط ب ج د -> Qalqalah Kubra.',
        explanationUr:
          'حتمی امتحان سے پہلے قواعد کا خلاصہ: (۱) نون ساکن و تنوین: اظہار (۶ حروف حلقی)، ادغام مع الغنہ (ي ن م و — مگر ایک کلمے دُنْيَا، بُنْيَانٌ میں اظہارِ مطلق)، ادغام بلا غنہ (ل ر)، اقلاب (ب)، اخفاء (باقی ۱۵ حروف)۔ (۲) میم ساکن: اخفائے شفوی (ب)، ادغامِ شفوی (م)، اظہارِ شفوی (باقی ۲۶ حروف، خصوصاً و اور ف پر غنہ نہ ہو)۔ (۳) مد کی مقداریں: ۲ حرکات (طبیعی، بدل، عوض، صلہ صغریٰ)؛ ۲/۴/۶ وقف پر (عارض للسکون، لین)؛ ۴ تا ۵ (متصل، منفصل، صلہ کبریٰ)؛ ۶ حرکات (لازم کلمی و حرفی)۔ (۴) وقف: حرکات ساکن ہوں گی، دو زبر مدِ عوض بنیں گے، گول تاء ہ بنے گی، اور قطب جد پر قلقلہ کبریٰ ہوگا۔',
        mouthTongueGuidance:
          'Keep every 2-count Ghunnah identical in timing whether it comes from نَّ, مَّ, Iqlab, Idgham, or Ikhfa.',
        mouthTongueGuidanceUr:
          'ہر مقام پر (چاہے غنہ مشدد ہو، اقلاب ہو، ادغام ہو یا اخفاء) ۲ حرکات کی مقدار یکساں رکھیں۔',
        examples: [
          {
            arabic: 'يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ',
            translit: 'Idgham with Ghunnah (وُجُوهٌ وَ) + Heavy ضُّ + Waqf Madd ‘Arid',
            meaning: 'On the Day some faces turn bright and some faces darken.',
            meaningUr: 'جس دن کچھ چہرے روشن ہوں گے اور کچھ چہرے سیاہ۔',
            ruleTag: 'Combined Rules Summary',
            ruleTagUr: 'متعدد قواعد کا مجموعہ',
            surahRef: 'Aal-Imran 3:106',
            surahId: 3,
            ayahNum: 106,
            highlightColor: 'idgham',
          },
        ],
        qariDemo: {
          surahId: 3,
          ayahNum: 106,
          label: 'Listen: Aal-Imran 3:106',
          labelUr: 'سنیں: سورۃ آل عمران ۳:۱۰۶',
        },
        diagramType: 'madd',
        commonMistakes: [
          'Applying Idgham inside single words like دُنْيَا or بُنْيَانٌ instead of Izhar Mutlaq.',
        ],
        commonMistakesUr: [
          'ایک ہی کلمے دُنْيَا یا صِنْوَانٌ میں نون ساکن کا ادغام کر دینا حالانکہ وہاں اظہارِ مطلق واجب ہے۔',
        ],
        exercise: {
          title: 'Exception Rule Check',
          titleUr: 'استثنائی قواعد کا جائزہ',
          instruction: 'Recall the Izhar Mutlaq exception in Noon Sakinah.',
          instructionUr: 'نون ساکن کا استثنائی قاعدہ یاد کریں:',
          items: [
            {
              id: 'm14l2-ex1',
              arabic: 'فِى ٱلدُّنْيَا حَسَنَةً',
              prompt: 'Why does Noon Sakinah before Yaa inside ٱلدُّنْيَا NOT undergo Idgham?',
              promptUr: 'ٱلدُّنْيَا میں نون ساکن کے بعد یا آنے کے باوجود ادغام کیوں نہیں ہوتا؟',
              options: [
                'Because both letters are inside ONE word -> Izhar Mutlaq (pronounce Noon clearly without merging)',
                'Because it is Iqlab',
                'Because it is Meem Sakinah',
              ],
              optionsUr: [
                'کیونکہ دونوں ایک ہی کلمے میں ہیں -> اظہارِ مطلق (نون واضح پڑھا جائے گا)',
                'کیونکہ اقلاب ہے',
                'کیونکہ میم ساکن ہے',
              ],
              correctIndex: 0,
              explanation: 'Idgham of Noon Sakinah happens only across two separate words; inside 4 words (دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ) it stays Izhar Mutlaq.',
              explanationUr: 'نون ساکن کا ادغام صرف دو الگ کلمات میں ہوتا ہے؛ ایک کلمے میں اظہارِ مطلق واجب ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm14l2-q1',
            type: 'rule_id',
            prompt: 'Which two letters after Meem Sakinah carry a special scholarly warning against accidental Ikhfa (hiding)?',
            promptUr: 'میم ساکن کے بعد کن دو حروف کے وقت خاص احتیاط لازم ہے کہ غلطی سے اخفاء نہ ہو جائے؟',
            options: ['و (Waw) and ف (Faa)', 'ب (Baa) and م (Meem)', 'ق (Qaaf) and ط (Taa)'],
            optionsUr: ['و (واؤ) اور ف (فاء)', 'ب اور م', 'ق اور ط'],
            correctIndex: 0,
            explanation: 'Because م shares the lips with و and sits near ف, pronounce Meem Sakinah clearly (Izhar Shafawi)!',
            explanationUr: 'م، و اور ف تینوں ہونٹوں سے نکلتے ہیں اس لیے و اور ف سے پہلے میم ساکن کے اظہارِ شفوی میں خاص احتیاط ضروری ہے۔',
          },
        ],
      },
      {
        id: 'm14-l3',
        moduleId: 'mod-14',
        lessonNumber: 3,
        title: 'Final Comprehensive Theory Exam & Practical Recitation Rubric',
        titleUr: 'حتمی نظریاتی امتحان اور عملی تلاوت کا جائزہ',
        durationMin: 12,
        objectives: [
          'Complete the cross-syllabus Final Theory Exam covering Makharij, Sifaat, Noon/Meem Sakinah, Madd, Tafkheem & Waqf.',
          'Submit a real recorded recitation in Self Test / Recitation Assessment to verify practical application.',
        ],
        objectivesUr: [
          'پوری تجوید کا جامع نظریاتی امتحان مکمل کرنا۔',
          'عملی تلاوت ریکارڈ کر کے اے آئی تجزیہ اور استاد کی تصدیق کے اصول کے مطابق اپنی کارکردگی جانچنا۔',
        ],
        explanation:
          'Congratulations on reaching the final stage of Al-Noor’s Learn Tajweed Academy! Real Tajweed proficiency combines two pillars: (1) Sound Theoretical Mastery (tested in the Final Comprehensive Exam below across all 13 syllabus modules), and (2) Verified Practical Recitation evaluated through real audio recitation in the Self Test / Recitation Assessment tab. IMPORTANT SCHOLARLY NOTICE: Automated AI recitation assessment and academy completion badges are study aids for self-improvement and do NOT grant an official religious Ijazah or traditional certification. Always confirm mastery of Quranic recitation in person with a qualified, certified Quran teacher (Qari/Qariah with connected Sanad).',
        explanationUr:
          'النور تجوید اکیڈمی کے آخری مرحلے تک پہنچنے پر مبارکباد! تجوید میں مہارت دو ستونوں پر قائم ہے: (۱) قواعد کی مکمل نظریاتی سمجھ (نیچے جامع امتحان میں جانچیں)، اور (۲) عملی تلاوت میں درست ادائیگی (جسے آپ Self Test / Recitation Assessment سیکشن میں اپنی آواز ریکارڈ کر کے جانچ سکتے ہیں)۔ اہم شرعی وضاحت: یہ اے آئی تجزیہ اور اکیڈمی کے اسکور صرف تعلیمی مشق اور اصلاح کے لیے ہیں، یہ کسی رسمی "اجازہ" یا سند کی جگہ نہیں لے سکتے۔ حتمی تصدیق کسی مستند قاری یا استادِ قرآن کے روبرو پڑھ کر ضرور کروائیں۔',
        mouthTongueGuidance:
          'When sitting the Final Practical Evaluation in Self Test, recite at a calm, unhurried pace (Tahqeeq or steady Tadweer) in a quiet room so every Makhraj, Ghunnah, Madd, and Qalqalah registers cleanly.',
        mouthTongueGuidanceUr:
          'عملی امتحان کی تلاوت پرسکون ماحول میں معتدل رفتار سے کریں تاکہ مخارج، غنہ، مد اور قلقلہ بالکل واضح ریکارڈ ہوں۔',
        examples: [
          {
            arabic: 'وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا',
            translit: 'Wa rattili l-Qur’āna tartīlā',
            meaning: 'Measure every letter, pause, and rule faithfully.',
            meaningUr: 'ہر حرف، وقف اور قاعدے کو ٹھہر کر درست ادا کریں۔',
            ruleTag: 'Final Mastery Standard',
            ruleTagUr: 'عملی معیارِ تلاوت',
            surahRef: 'Al-Muzzammil 73:4',
            surahId: 73,
            ayahNum: 4,
            highlightColor: 'tafkheem',
          },
        ],
        qariDemo: {
          surahId: 1,
          ayahNum: 1,
          label: 'Listen: Al-Fatihah 1:1 (Tarteel Standard)',
          labelUr: 'سنیں: سورۃ الفاتحہ ۱:۱',
        },
        diagramType: 'none',
        commonMistakes: [
          'Relying only on silent theory memorization without listening to your own recorded recitation.',
          'Treating an automated AI check as a substitute for live Mushafahah with a qualified human teacher.',
        ],
        commonMistakesUr: [
          'صرف قواعد زبانی یاد کر کے عملی تلاوت کی مشق نہ کرنا۔',
          'اے آئی جائزے کو مستند استاد کے روبرو پڑھنے (مشافہہ) کا نعم البدل سمجھ لینا۔',
        ],
        exercise: {
          title: 'Scholarly Ethics Check',
          titleUr: 'علمی و شرعی اصول',
          instruction: 'Confirm the proper role of automated AI feedback in Quranic learning.',
          instructionUr: 'قرآنِ پاک سیکھنے میں اے آئی کی مدد کے درست دائرہ کار کی تصدیق کریں:',
          items: [
            {
              id: 'm14l3-ex1',
              arabic: 'مُشَافَهَة (Oral Transmission)',
              prompt: 'Does passing an app quiz or AI audio assessment confer an official Quranic Ijazah?',
              promptUr: 'کیا ایپ کا امتحان پاس کرنے یا اے آئی چیکر سے رسمی "اجازہ" حاصل ہو جاتا ہے؟',
              options: [
                'No — official Ijazah requires direct oral transmission (Mushafahah) with a qualified, certified human teacher',
                'Yes — software automatically issues an Ijazah',
                'Only if you score 80%',
              ],
              optionsUr: [
                'نہیں — رسمی اجازہ صرف مستند انسانی استاد سے بالمشافہ پڑھ کر اور ان کی تصدیق سے ملتا ہے',
                'جی ہاں — ایپ اجازہ جاری کرتی ہے',
                '۸۰ فیصد نمبر آنے پر مل جاتا ہے',
              ],
              correctIndex: 0,
              explanation: 'AI provides honest practice assistance; authentic Quranic Ijazah rests strictly with living scholars.',
              explanationUr: 'اے آئی صرف اصلاح اور مشق کی معاونت کرتا ہے؛ سند و اجازہ کا نظام صرف مستند اساتذہ کے ذریعے قائم ہے۔',
            },
          ],
        },
        quiz: [
          {
            id: 'm14l3-q1',
            type: 'mcq',
            prompt: 'Which combination best leads to lifelong Tajweed accuracy?',
            promptUr: 'زندگی بھر تجوید درست رکھنے کا بہترین طریقہ کیا ہے؟',
            options: [
              'Daily measured recitation + checking rules + feedback from a qualified Quran teacher',
              'Speed-reading without rules',
              'Memorizing rule names without ever practicing aloud',
            ],
            optionsUr: [
              'روزانہ ٹھہر کر تلاوت، قواعد کی پابندی اور کسی مستند قاری کی رہنمائی',
              'تیز رفتاری سے بغیر قواعد پڑھنا',
              'صرف نام یاد کر لینا اور تلاوت نہ کرنا',
            ],
            correctIndex: 0,
            explanation: 'Consistent daily practice paired with human mentorship cements authentic Tajweed.',
            explanationUr: 'باقاعدہ مشق اور استاد کی رہنمائی تجوید کو پختہ بناتی ہے۔',
          },
        ],
        practicalPracticeTarget: { surahId: 1, ayahNum: 6, surahName: 'Al-Fatihah' },
      },
    ],
    moduleTest: [
      {
        id: 'm14-t1',
        type: 'mcq',
        prompt: 'Ready for the Comprehensive Final Assessment below? Confirm what Riwayah Al-Noor teaches and evaluates.',
        promptUr: 'النور اکیڈمی کس مستند روایتِ قراءت کے مطابق قواعد سکھاتی اور جانچتی ہے؟',
        options: [
          "Hafs 'an 'Asim (matching Al-Noor's Quran library)",
          'Unspecified mixed dialects',
          'Modern spoken Arabic',
        ],
        optionsUr: [
          'روایتِ حفص عن عاصم (مصحف کے عین مطابق)',
          'مختلف بولیاں',
          'جدید عربی',
        ],
        correctIndex: 0,
        explanation: "Al-Noor teaches strictly according to Riwayah Hafs 'an 'Asim.",
        explanationUr: 'النور اکیڈمی مستند روایتِ حفص عن عاصم کے مطابق تعلیم دیتی ہے۔',
      },
    ],
  },
];

// =========================================================================
// COMPREHENSIVE FINAL THEORY EXAM (15 Cross-Module Questions)
// =========================================================================
export const FINAL_TAJWEED_EXAM: TajweedQuizQuestion[] = [
  {
    id: 'final-q1',
    type: 'mcq',
    prompt: 'Lahn Jali (Clear Major Mistake) includes which of the following?',
    promptUr: 'لحنِ جلی (واضح بڑی غلطی) کسے کہتے ہیں؟',
    options: [
      'Changing a letter or vowel (e.g. ص into س, or Fathah into Kasrah), which can alter meaning',
      'Holding Ghunnah 1.8 beats instead of 2 beats',
      'Choosing 4 counts instead of 6 on Madd ‘Arid',
    ],
    optionsUr: [
      'حرف یا حرکت کو بدل دینا (جیسے ص کو س یا زبر کو زیر پڑھنا) جس سے معنی بدلنے کا خطرہ ہو',
      'غنہ میں ہلکی سی کمی',
      'مدِ عارض میں ۴ کی بجائے ۶ حرکات کھینچنا',
    ],
    correctIndex: 0,
    explanation: 'Changing letters or harakat is Lahn Jali and must be corrected immediately.',
    explanationUr: 'حروف یا حرکات کی تبدیلی لحنِ جلی ہے جس سے بچنا واجب ہے۔',
    lessonRefId: 'm1-l4',
  },
  {
    id: 'final-q2',
    type: 'makhraj_id',
    prompt: 'Where do the two pure throat letters ع and ح exit from?',
    promptUr: 'حروفِ ع اور ح حلق کے کس حصے سے ادا ہوتے ہیں؟',
    options: [
      'Wasat al-Halq (Middle of the throat)',
      'Aqsa al-Halq (Bottom/deepest throat)',
      'Adna al-Halq (Top throat)',
    ],
    optionsUr: [
      'وسطِ حلق (حلق کا درمیانی حصہ)',
      'اقصیٰ حلق (حلق کا نچلا حصہ)',
      'ادنیٰ حلق (حلق کا اوپری حصہ)',
    ],
    correctIndex: 0,
    explanation: 'ع and ح articulate cleanly from the middle throat.',
    explanationUr: 'ع اور ح حلق کے درمیانی حصے (وسطِ حلق) سے نکلتے ہیں۔',
    lessonRefId: 'm3-l2',
  },
  {
    id: 'final-q3',
    type: 'pronunciation_select',
    prompt: 'How do you correctly distinguish ق from ك?',
    promptUr: 'حرفِ ق اور ک میں درست تلفظ کا فرق کیسے کیا جاتا ہے؟',
    arabicSnippet: 'قُلْ · كُلْ',
    options: [
      'ق exits deeper at the back tongue touching the soft uvular palate (heavy, no breath rush); ك is further forward on the hard palate (light with Hams)',
      'Both share the exact same tongue spot',
      'ك is heavy and ق is light',
    ],
    optionsUr: [
      'ق زبان کی جڑ اور نرم تالو سے پُر نکلتا ہے، جبکہ ک تھوڑا آگے سخت تالو سے باریک اور ہلکے سانس کے ساتھ',
      'دونوں کا مخرج ایک ہی ہے',
      'ک پُر ہے اور ق باریک',
    ],
    correctIndex: 0,
    explanation: 'ق is heavy (Isti’la) & Jahr; ك is light (Istifal) & Hams.',
    explanationUr: 'ق مستعلیہ اور جہر والا ہے جبکہ ک مستفلہ اور ہمس والا ہے۔',
    lessonRefId: 'm3-l6',
  },
  {
    id: 'final-q4',
    type: 'sifah_match',
    prompt: 'Which 3 letters carry the Sifah of Safir (a crisp natural whistling resonance)?',
    promptUr: 'صفتِ صفیر (سیٹی جیسی تیز آواز) کن تین حروف میں پائی جاتی ہے؟',
    options: ['ص، ز، س', 'ث، ذ، ظ', 'ق، ط، ب'],
    optionsUr: ['ص، ز، س', 'ث، ذ، ظ', 'ق، ط، ب'],
    correctIndex: 0,
    explanation: 'Saad, Zay, and Seen are the three Huruf as-Safir.',
    explanationUr: 'ص، ز اور س حروفِ صفیر کہلاتے ہیں۔',
    lessonRefId: 'm4-l3',
  },
  {
    id: 'final-q5',
    type: 'rule_id',
    prompt: 'Identify the Noon Sakinah rule in مِنْ بَعْدِ (or سَمِيعٌۢ بَصِيرٌ).',
    promptUr: 'مِن بَعْدِ میں نون ساکن کا کون سا قاعدہ لاگو ہوتا ہے؟',
    arabicSnippet: 'مِنۢ بَعْدِ',
    options: [
      'Iqlab — change Noon into a hidden Meem with 2-count Ghunnah before ب',
      'Izhar Halqi',
      'Idgham without Ghunnah',
    ],
    optionsUr: [
      'اقلاب — ب سے پہلے نون ساکن کو میم میں بدل کر ۲ حرکات غنہ کے ساتھ پڑھنا',
      'اظہارِ حلقی',
      'ادغام بلا غنہ',
    ],
    correctIndex: 0,
    explanation: 'Whenever ب follows Noon Sakinah or Tanween, Iqlab applies.',
    explanationUr: 'نون ساکن یا تنوین کے بعد ب آئے تو اقلاب ہوتا ہے۔',
    lessonRefId: 'm5-l4',
  },
  {
    id: 'final-q6',
    type: 'rule_id',
    prompt: 'Which 2 letters cause Idgham WITHOUT Ghunnah after Noon Sakinah or Tanween?',
    promptUr: 'نون ساکن یا تنوین کے بعد کن دو حروف پر ادغامِ بلا غنہ ہوتا ہے؟',
    options: ['ل and ر', 'ي and ن', 'م and و'],
    optionsUr: ['ل اور ر', 'ی اور ن', 'م اور و'],
    correctIndex: 0,
    explanation: 'Within يَرْمَلُونَ, the letters ل and ر take complete Idgham without Ghunnah.',
    explanationUr: 'يَرْمَلُونَ میں سے ل اور ر پر ادغام بلا غنہ ہوتا ہے۔',
    lessonRefId: 'm5-l3',
  },
  {
    id: 'final-q7',
    type: 'rule_id',
    prompt: 'Identify the Meem Sakinah rule in لَهُم مَّغْفِرَةٌ.',
    promptUr: 'لَهُم مَّغْفِرَةٌ میں میم ساکن پر کون سا قاعدہ ہے؟',
    arabicSnippet: 'لَهُم مَّغْفِرَةٌ',
    options: [
      'Idgham Shafawi (Idgham Mithlayn Sagheer) with 2-count Ghunnah',
      'Ikhfa Shafawi',
      'Izhar Shafawi',
    ],
    optionsUr: [
      'ادغامِ شفوی (۲ حرکات غنہ کے ساتھ)',
      'اخفائے شفوی',
      'اظہارِ شفوی',
    ],
    correctIndex: 0,
    explanation: 'Meem Sakinah followed by another Meem merges with 2 counts of Ghunnah.',
    explanationUr: 'میم ساکن کے بعد میم آئے تو ادغامِ شفوی (مع الغنہ) ہوتا ہے۔',
    lessonRefId: 'm6-l2',
  },
  {
    id: 'final-q8',
    type: 'ghunnah_id',
    prompt: 'Which two Mushaddad letters ALWAYS mandate a 2-count nasal Ghunnah?',
    promptUr: 'کن دو مشدد حروف پر ہمیشہ ۲ حرکات غنہ واجب ہوتا ہے؟',
    options: [
      'نّ (Noon Mushaddadah) and مّ (Meem Mushaddadah)',
      'لّ and رّ',
      'قّ and دّ',
    ],
    optionsUr: [
      'نّ (نون مشدد) اور مّ (میم مشدد)',
      'لّ اور رّ',
      'قّ اور دّ',
    ],
    correctIndex: 0,
    explanation: 'Only نّ and مّ possess intrinsic nasal resonance from Al-Khayshum.',
    explanationUr: 'صرف نون مشدد اور میم مشدد پر غنہ واجب ہے۔',
    lessonRefId: 'm7-l1',
  },
  {
    id: 'final-q9',
    type: 'word_spot',
    prompt: 'In لَمْ يَلِدْ وَلَمْ يُولَدْ, classify the two Qalqalah letters in order.',
    promptUr: 'لَمْ يَلِدْ وَلَمْ يُولَدْ میں دونوں قلقلہ کی ترتیب کیا ہے؟',
    arabicSnippet: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
    options: [
      'يَلِدْ = Qalqalah Sughra (mid-phrase) · يُولَدْ = Qalqalah Kubra (at stop)',
      'Both are Qalqalah Akbar',
      'Neither has Qalqalah',
    ],
    optionsUr: [
      'يَلِدْ پر قلقلہ صغریٰ (درمیان میں) اور يُولَدْ پر قلقلہ کبریٰ (وقف پر)',
      'دونوں قلقلہ اکبر ہیں',
      'کوئی قلقلہ نہیں',
    ],
    correctIndex: 0,
    explanation: 'يَلِدْ continues while يُولَدْ stops at the verse end.',
    explanationUr: 'يَلِدْ درمیان میں ہے اس لیے صغریٰ، اور يُولَدْ وقف کی جگہ ہے اس لیے کبریٰ۔',
    lessonRefId: 'm8-l2',
  },
  {
    id: 'final-q10',
    type: 'madd_id',
    prompt: 'Compare Madd Wajib Muttasil (سُوٓءَ) and Madd Jaiz Munfasil (قُوٓا۟ أَنفُسَكُمْ) under Hafs Shatibiyyah.',
    promptUr: 'طریقِ شاطبیہ میں مدِ واجب متصل اور مدِ جائز منفصل کی مقدار کیا ہے؟',
    options: [
      'Both are held 4–5 Harakat (Muttasil is unanimously obligatory; Munfasil is 4–5 in Shatibiyyah)',
      'Both are 1 Harakah',
      'Munfasil is 6 counts and Muttasil is 2 counts',
    ],
    optionsUr: [
      'دونوں ۴ تا ۵ حرکات کھینچے جاتے ہیں (متصل واجب ہے اور شاطبیہ میں منفصل بھی ۴-۵)',
      'دونوں ۱ حرکت ہیں',
      'منفصل ۶ اور متصل ۲ حرکات ہے',
    ],
    correctIndex: 0,
    explanation: 'Standard Hafs ‘an ‘Asim via Shatibiyyah maintains 4–5 Harakat for both Muttasil and Munfasil.',
    explanationUr: 'طریقِ شاطبیہ میں متصل اور منفصل دونوں ۴ تا ۵ حرکات پڑھے جاتے ہیں۔',
    lessonRefId: 'm9-l2',
  },
  {
    id: 'final-q11',
    type: 'madd_id',
    prompt: 'How many Harakat is Madd Lazim in وَلَا ٱلضَّآلِّينَ and المٓ?',
    promptUr: 'وَلَا ٱلضَّآلِّينَ اور الٓمٓ میں مدِ لازم کی مقدار کتنی ہے؟',
    arabicSnippet: 'وَلَا ٱلضَّآلِّينَ',
    options: ['6 Harakat', '2 Harakat', '3 Harakat'],
    optionsUr: ['۶ حرکات', '۲ حرکات', '۳ حرکات'],
    correctIndex: 0,
    explanation: 'Madd Lazim is strictly 6 Harakat across all authentic traditions.',
    explanationUr: 'مدِ لازم ہر حالت میں ۶ حرکات کھینچا جاتا ہے۔',
    lessonRefId: 'm9-l3',
  },
  {
    id: 'final-q12',
    type: 'mcq',
    prompt: 'When is the Laam of Lafz al-Jalalah (الله) pronounced LIGHT (Tarqeeq)?',
    promptUr: 'لفظِ اللہ کا لام کب باریک (ترقیق) پڑھا جاتا ہے؟',
    options: [
      'When preceded immediately by a Kasrah (e.g., بِسْمِ ٱللَّهِ, فِى دِينِ ٱللَّهِ)',
      'When preceded by Fathah',
      'When preceded by Dammah',
    ],
    optionsUr: [
      'جب اس سے فوراً پہلے زیر ہو جیسے بِسْمِ ٱللَّهِ',
      'جب ماقبل زبر ہو',
      'جب ماقبل پیش ہو',
    ],
    correctIndex: 0,
    explanation: 'Kasrah before الله triggers light Tarqeeq; Fathah or Dammah triggers heavy Tafkheem.',
    explanationUr: 'ماقبل زیر ہو تو لفظِ اللہ کا لام باریک، ورنہ زبر یا پیش کی صورت میں پُر پڑھا جاتا ہے۔',
    lessonRefId: 'm10-l3',
  },
  {
    id: 'final-q13',
    type: 'mcq',
    prompt: 'When joining past a word starting with Hamzatul Wasl (e.g. وَٱلْعَصْرِ), how is ٱ treated?',
    promptUr: 'پچھلے لفظ سے ملا کر پڑھتے وقت ہمزۃ الوصل (جیسے وَٱلْعَصْرِ) کا کیا حکم ہے؟',
    arabicSnippet: 'وَٱلْعَصْرِ',
    options: [
      'It drops silently in pronunciation; join directly from وَ to لْ',
      'Pronounce a sharp glottal stop “Wa-al-‘aṣr”',
      'Hold it for 2 beats',
    ],
    optionsUr: [
      'ملا کر پڑھنے میں گر جاتا ہے؛ براہِ راست و کو لام سے ملاتے ہیں',
      'الگ سے ہمزہ پڑھتے ہیں',
      '۲ حرکات کھینچتے ہیں',
    ],
    correctIndex: 0,
    explanation: 'Hamzatul Wasl only activates at the beginning of speech, never mid-phrase.',
    explanationUr: 'ہمزۃ الوصل صرف ابتدا میں پڑھا جاتا ہے، وصل میں ساقط ہو جاتا ہے۔',
    lessonRefId: 'm11-l1',
  },
  {
    id: 'final-q14',
    type: 'mcq',
    prompt: 'In Al-Baqarah 2:2 (لَا رَيْبَ ۛ فِيهِ ۛ), what does the twin-dot Mu’anaqah symbol (ۛ ... ۛ) permit?',
    promptUr: 'سورۃ البقرہ ۲:۲ میں معانقہ (ۛ ... ۛ) کی علامت کا کیا مطلب ہے؟',
    arabicSnippet: 'لَا رَيْبَ ۛ فِيهِ ۛ',
    options: [
      'Stop at EITHER the first dot OR the second dot, but NEVER at both',
      'Must stop at both places',
      'Forbidden to stop at either spot',
    ],
    optionsUr: [
      'دونوں میں سے کسی ایک جگہ ٹھہر سکتے ہیں، دونوں پر رکنا منع ہے',
      'دونوں جگہ رکنا واجب ہے',
      'دونوں جگہ رکنا منع ہے',
    ],
    correctIndex: 0,
    explanation: 'Stopping on one of the two sites completes the sense; stopping on both cuts فِيهِ off.',
    explanationUr: 'ایک جگہ ٹھہرنے سے معنی مکمل رہتا ہے، دونوں پر رکنے سے فِيهِ کٹ جاتا ہے۔',
    lessonRefId: 'm12-l2',
  },
  {
    id: 'final-q15',
    type: 'audio_listen',
    prompt: 'Select the accurate transformation when stopping at the end of an ayah on رَحْمَةً (Taa Marbutah + Fathatayn).',
    promptUr: 'آیت کے آخر میں گول تاء دو زبر (رَحْمَةً) پر وقف کرنے کا درست طریقہ کیا ہے؟',
    arabicSnippet: 'رَحْمَةً',
    options: [
      'Drop Tanween and turn Taa Marbutah into a clean Haa Sakinah (Raḥmah)',
      'Turn it into 2-count Alif (Raḥmatā)',
      'Keep the Tanween “n” sound (Raḥmatan)',
    ],
    optionsUr: [
      'تنوین گرا کر گول تاء کو ہائے ساکنہ (رَحْمَہْ) پڑھیں گے',
      '۲ حرکات الف لگا کر رَحْمَتَا پڑھیں گے',
      'تنوین باقی رکھیں گے',
    ],
    correctIndex: 0,
    explanation: 'Taa Marbutah ALWAYS turns to Haa Sakinah when stopping, overriding Madd ‘Iwad.',
    explanationUr: 'گول تاء پر مدِ عوض نہیں ہوتا بلکہ وہ وقف میں ہمیشہ ہائے ساکنہ بن جاتی ہے۔',
    lessonRefId: 'm12-l3',
  },
];

export interface PracticalEvalTarget {
  id: string;
  surahId: number;
  ayahNum: number;
  surahName: string;
  surahNameUr: string;
  arabic: string;
  urdu: string;
  focusRules: string;
  focusRulesUr: string;
}

export const PRACTICAL_EVALUATION_TARGETS: PracticalEvalTarget[] = [
  {
    id: 'prac-fatihah-7',
    surahId: 1,
    ayahNum: 7,
    surahName: 'Al-Fatihah',
    surahNameUr: 'سورۃ الفاتحہ',
    arabic: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ',
    urdu: 'ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ کہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔',
    focusRules: 'Heavy ص/ط/غ/ض · Izhar Halqi أَنْعَمْتَ · 6-count Madd Lazim ٱلضَّآلِّينَ · Madd ‘Arid stop',
    focusRulesUr: 'تفخیم (ص/ط/غ/ض) · اظہار · ۶ حرکات مدِ لازم · مدِ عارض',
  },
  {
    id: 'prac-ikhlas-1',
    surahId: 112,
    ayahNum: 1,
    surahName: 'Al-Ikhlas',
    surahNameUr: 'سورۃ الاخلاص',
    arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
    urdu: 'کہہ دو وہ اللہ ایک ہے۔',
    focusRules: 'Heavy ق · Light ل · Heavy Lafz al-Jalalah · Throat ح · Qalqalah Kubra on د',
    focusRulesUr: 'پُر قاف · باریک لام · لفظِ اللہ · مخرج ح · دال پر قلقلہ کبریٰ',
  },
  {
    id: 'prac-ikhlas-4',
    surahId: 112,
    ayahNum: 4,
    surahName: 'Al-Ikhlas',
    surahNameUr: 'سورۃ الاخلاص',
    arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
    urdu: 'اور اس کا کوئی ہمسر نہیں۔',
    focusRules: 'Izhar Shafawi مْ · Idgham bila Ghunnah ن لّ · Silah Sughra · Izhar Halqi · Qalqalah Kubra',
    focusRulesUr: 'اظہارِ شفوی · ادغام بلا غنہ · مدِ صلہ صغریٰ · اظہارِ حلقی · قلقلہ کبریٰ',
  },
  {
    id: 'prac-asr-3',
    surahId: 103,
    ayahNum: 3,
    surahName: 'Al-Asr',
    surahNameUr: 'سورۃ العصر',
    arabic: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ',
    urdu: 'سوائے ان کے جو ایمان لائے اور نیک عمل کیے اور حق و صبر کی نصیحت کی۔',
    focusRules: 'Madd Badal & Tabee’i · Heavy ص/ق · Waw Leen · Qalqalah Akbar بِٱلْحَقِّ · Heavy Raa بِٱلصَّبْرِ',
    focusRulesUr: 'مدِ بدل و طبیعی · تفخیم ص/ق · واؤ لین · قلقلہ اکبر · رائے مفخمہ',
  },
  {
    id: 'prac-nas-6',
    surahId: 114,
    ayahNum: 6,
    surahName: 'An-Nas',
    surahNameUr: 'سورۃ الناس',
    arabic: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ',
    urdu: 'جنوں میں سے ہوں یا انسانوں میں سے۔',
    focusRules: 'Sun Laam drop · Double 2-count Ghunnah (نَّ in جِنَّةِ & نَّاسِ) · Clean 4-count Madd ‘Arid',
    focusRulesUr: 'لامِ شمسی · دو جگہ ۲ حرکات غنہ (جِنَّةِ اور نَّاسِ) · صاف مدِ عارض',
  },
];
