import type { ExtendedSalahStep } from './extraNamazTypes';

export const GHUSL_STEPS: ExtendedSalahStep[] = [
  {
    id: 'ghusl-step-1-niyyah-bismillah',
    stepNumber: 1,
    sectionKey: 'ghusl-prep',
    sectionEn: 'Ghusl · Preparation',
    sectionUr: 'غسل · تیاری',
    titleEn: 'When Ghusl is Obligatory/Sunnah & Heart Intention',
    titleUr: 'غسل کی فرضیت و سنت اور دل کی نیت',
    summaryEn:
      'Understand when Ghusl is mandatory (Fard) or recommended (Sunnah), form a silent intention in the heart for purification, and begin with Bismillah in a modest, private setting.',
    summaryUr:
      'جانیں کہ غسل کب فرض اور کب مسنون ہوتا ہے؛ دل میں طہارت کی نیت کریں اور پردے کی جگہ بسم اللہ پڑھ کر آغاز کریں۔',
    whatToDoEn: [
      'Ghusl becomes Fard upon Janabah (marital intimacy or emission), completion of menstruation (Hayd), post-natal bleeding (Nifas), or upon entering Islam.',
      'Ghusl is Sunnah/Mustahabb on Jumu‘ah (Friday), Eidain, wearing Ihram for Hajj/‘Umrah, and after washing a deceased body.',
      'Ensure privacy, make silent Niyyah in the heart, and recite "Bismillah" before stepping under water or beginning.',
    ],
    whatToDoUr: [
      'جنابت، حیض و نفاس سے فراغت اور اسلام قبول کرنے پر غسل فرض ہوتا ہے۔',
      'جمعۃ المبارک، عیدین، احرامِ حج و عمرہ اور میت کو غسل دینے کے بعد غسل کرنا مسنون/مستحب ہے۔',
      'پردے کا اہتمام کرتے ہوئے دل میں نیت کریں اور بسم اللہ پڑھ کر غسل کا آغاز کریں۔',
    ],
    postureChecklist: [
      { en: 'Silent intention made in the heart', ur: 'دل میں طہارت کی نیت کی' },
      { en: 'Bismillah recited before washing', ur: 'بسم اللہ پڑھ کر آغاز کیا' },
    ],
    animationId: 'ghusl_niyyah_bismillah',
    animationLabelEn: 'Modest upright stance beside water vessel forming Niyyah before Ghusl',
    animationLabelUr: 'مکمل باپردہ انداز میں پانی کے برتن کے پاس غسل کی نیت کا مظاہرہ',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Wa in kuntum junuban fattahharoo — if Junub purify yourselves', noteUr: 'وَإِن كُنتُمْ جُنُبًا فَاطَّهَّرُوا — اور اگر جنابت کی حالت میں ہو تو خوب پاک ہو جاؤ' },
      { book: 'Al-Quran (An-Nisa)', reference: '4:43', grade: 'Quran', noteEn: 'Do not approach prayer while Junub until taking Ghusl', noteUr: 'جنابت کی حالت میں غسل کیے بغیر نماز کے قریب نہ جاؤ' },
      { book: 'Sahih al-Bukhari', reference: '1', grade: 'Sahih', noteEn: 'Intention resides in the heart', noteUr: 'نیت دل کے ارادے کا نام ہے' },
    ],
  },
  {
    id: 'ghusl-step-2-hands-istinja',
    stepNumber: 2,
    sectionKey: 'ghusl-hands',
    sectionEn: 'Ghusl · Initial Cleanse',
    sectionUr: 'غسل · ابتدائی صفائی',
    titleEn: 'Wash Hands 3×, Clean Private Area (Istinja) & Wash Left Hand',
    titleUr: 'دونوں ہاتھ ۳ بار دھونا، استنجا کرنا اور دوبارہ ہاتھ صاف کرنا',
    summaryEn:
      'Following the Sunnah narrated by Aisha and Maymunah (RA), first wash both hands three times before dipping into water, remove any impurity discreetly with the left hand, and scrub/wash that hand clean.',
    summaryUr:
      'امہات المؤمنین عائشہ و میمونہ رضی اللہ عنہما کی روایت کے مطابق پہلے برتن میں ہاتھ ڈالنے سے قبل ۳ بار ہاتھ دھوئیں، پھر بائیں ہاتھ سے استنجا و صفائی کر کے ہاتھ اچھی طرح دھو لیں۔',
    whatToDoEn: [
      'Wash both palms/hands 2–3 times cleanly before dipping into a shared water vessel (Bukhari 248, 257).',
      'Pour water with the right hand onto the left and wash the private area thoroughly and discreetly.',
      'Scrub/wash the left hand cleanly using soap or earth/water to remove all traces (Bukhari 257).',
    ],
    whatToDoUr: [
      'برتن یا بالٹی میں ہاتھ ڈالنے سے پہلے دونوں ہاتھ ۲ یا ۳ بار دھوئیں (بخاری ۲۴۸، ۲۵۷)۔',
      'دائیں ہاتھ سے پانی ڈال کر بائیں ہاتھ سے شرمگاہ اور جسم پر لگی نجاست کو اچھی طرح صاف کریں۔',
      'پھر بائیں ہاتھ کو صابن یا مٹی و پانی سے مل کر اچھی طرح دھو لیں (بخاری ۲۵۷)۔',
    ],
    postureChecklist: [
      { en: 'Hands washed 3x before touching water container', ur: 'شروع میں دونوں ہاتھ ۳ بار دھوئے' },
      { en: 'Any physical impurity cleaned & hand washed', ur: 'طہارت کر کے ہاتھ صابن/پانی سے دھو لیا' },
    ],
    animationId: 'ghusl_wash_hands',
    animationLabelEn: 'Washing hands thrice over vessel followed by modest cleansing gesture',
    animationLabelUr: 'پہلے تین بار ہاتھ دھونے اور صفائی کے مسنون مرحلے کی علامتی تھری ڈی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '248', grade: 'Sahih', noteEn: 'Aisha (RA): Started Ghusl Janabah by washing hands first', noteUr: 'حضرت عائشہؓ: غسلِ جنابت کا آغاز پہلے ہاتھ دھونے سے فرمایا' },
      { book: 'Sahih al-Bukhari', reference: '257', grade: 'Sahih', noteEn: 'Maymunah (RA): Washed hands, cleaned private area, rubbed hand on earth', noteUr: 'حضرت میمونہؓ: ہاتھ دھوئے، استنجا کیا اور پھر ہاتھ زمین پر مل کر صاف کیا' },
      { book: 'Sahih Muslim', reference: '720', grade: 'Sahih', noteEn: 'Washing palms three times before Wuzu', noteUr: 'وضو سے پہلے تین بار ہتھیلیاں دھونا' },
    ],
  },
  {
    id: 'ghusl-step-3-wuzu-prep',
    stepNumber: 3,
    sectionKey: 'ghusl-wuzu',
    sectionEn: 'Ghusl · Wuzu Before Bath',
    sectionUr: 'غسل · غسل سے پہلے وضو',
    titleEn: 'Perform Complete Prayer Wuzu (Mouth & Nose Included)',
    titleUr: 'نماز کی طرح مکمل وضو کرنا (کلی اور ناک سمیت)',
    summaryEn:
      'Perform a full Wuzu just as for Salah — including thorough rinsing of the mouth and nose (which are Fard in Ghusl!). Feet may be washed now or at the end of Ghusl.',
    summaryUr:
      'نماز کے وضو کی طرح مکمل وضو کریں جس میں اچھی طرح کلی اور ناک میں پانی ڈالنا شامل ہے (غسل میں کلی و ناک فرض ہیں)؛ پاؤں ابھی یا غسل کے آخر میں دھو سکتے ہیں۔',
    whatToDoEn: [
      'Rinse the mouth thoroughly 3 times (Madmadah) and sniff water gently into the nostrils 3 times (Istinshaq) — both are Fard parts of full-body purification.',
      'Wash face 3x, wash right then left arms including elbows 3x, and wipe the head.',
      'In Maymunah’s (RA) narration (Bukhari 257), the Prophet (ﷺ) deferred washing his feet until stepping aside at the end; in Aisha’s (RA) narration (Muslim 720), full Wuzu was done at once — both are valid Sunnah.',
    ],
    whatToDoUr: [
      'تین بار اچھی طرح کلی کریں اور تین بار ناک کے نرم حصے تک پانی چڑھائیں — غسل میں کلی اور ناک میں پانی ڈالنا فرض ہے۔',
      'چہرہ اور کہنیوں سمیت بازو دھو کر سر کا مسح کریں۔',
      'حضرت میمونہؓ کی حدیث (بخاری ۲۵۷) کے مطابق پاؤں آخر میں الگ جگہ دھو سکتے ہیں جبکہ حضرت عائشہؓ کی روایت (مسلم ۷۲۰) میں پورا وضو ایک ساتھ بھی ثابت ہے۔',
    ],
    postureChecklist: [
      { en: 'Mouth rinsed & nose sniffed thoroughly', ur: 'کلی اور ناک میں پانی اچھی طرح ڈالا' },
      { en: 'Prayer Wuzu completed cleanly', ur: 'نماز جیسا مکمل وضو کیا' },
    ],
    animationId: 'ghusl_wuzu_prep',
    animationLabelEn: 'Performing complete Wuzu sequence discreetly before pouring water on head',
    animationLabelUr: 'سر پر پانی بہانے سے پہلے مکمل وضو کرنے کی علامتی تھری ڈی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '248', grade: 'Sahih', noteEn: 'Performed ablution like that for the prayer', noteUr: 'نماز کے وضو کی طرح مکمل وضو فرمایا' },
      { book: 'Sahih al-Bukhari', reference: '257', grade: 'Sahih', noteEn: 'Washed feet after completing pouring over body', noteUr: 'پورے جسم پر پانی بہانے کے بعد آخر میں پاؤں دھوئے' },
      { book: 'Sahih Muslim', reference: '720', grade: 'Sahih', noteEn: 'Complete Wuzu description before Ghusl', noteUr: 'غسل سے پہلے مکمل وضو کی تفصیلی حدیث' },
    ],
  },
  {
    id: 'ghusl-step-4-hair-roots-head',
    stepNumber: 4,
    sectionKey: 'ghusl-head',
    sectionEn: 'Ghusl · Head & Roots',
    sectionUr: 'غسل · بالوں کی جڑیں اور سر',
    titleEn: 'Moisten Scalp Roots (Khilal) & Pour Water Over Head (3×)',
    titleUr: 'بالوں کی جڑوں کا خلال اور سر پر ۳ بار پانی بہانا',
    summaryEn:
      'Dip your wet fingers gently through your hair to massage water right down to the scalp roots, then pour water cleanly over the head three times.',
    summaryUr:
      'گیلی انگلیوں سے بالوں کی جڑوں (کھال) تک پانی پہنچا کر خلال کریں، پھر سر پر تین مرتبہ پانی بہائیں تاکہ سر کے بال اور کھال مکمل تر ہو جائیں۔',
    whatToDoEn: [
      'Use both hands with water to part hair and run fingers through to the scalp skin so no patch of the scalp remains dry (Bukhari 248).',
      'Once assured the roots are thoroughly moistened, pour three handfuls (or shower flow three turns) over the entire head.',
      'Be especially careful with dense hair or braids so water reaches the root skin.',
    ],
    whatToDoUr: [
      'پانی لے کر دونوں ہاتھوں کی انگلیوں سے بالوں کی جڑوں کا خلال کریں یہاں تک کہ سر کی جلد تر ہو جائے (بخاری ۲۴۸)۔',
      'جب اطمینان ہو جائے کہ پانی جڑوں تک پہنچ گیا تو سر پر تین مرتبہ پانی بہائیں۔',
      'گھنے بالوں کی صورت میں خاص توجہ سے پانی جلد تک پہنچائیں۔',
    ],
    postureChecklist: [
      { en: 'Fingers massaged water to scalp roots', ur: 'انگلیوں سے بالوں کی جڑوں تک پانی پہنچایا' },
      { en: 'Water poured over head 3 times', ur: 'سر پر تین بار پانی بہایا' },
    ],
    animationId: 'ghusl_head_roots',
    animationLabelEn: 'Modest gloved-clarity gesture parting hair roots and pouring water over head 3x',
    animationLabelUr: 'انگلیوں سے سر کی جڑوں کا خلال اور تین بار سر پر پانی ڈالنے کی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '248', grade: 'Sahih', noteEn: 'Interlaced fingers into hair roots, then poured three handfuls over head', noteUr: 'بالوں کی جڑوں میں انگلیوں سے خلال کیا، پھر سر پر تین چلو پانی بہایا' },
      { book: 'Sahih al-Bukhari', reference: '272', grade: 'Sahih', noteEn: 'Confirmed watering scalp roots thoroughly', noteUr: 'سر کی جلد اور بالوں کی جڑوں تک اچھی طرح پانی پہنچانے کی تاکید' },
    ],
  },
  {
    id: 'ghusl-step-5-body-right-left',
    stepNumber: 5,
    sectionKey: 'ghusl-body',
    sectionEn: 'Ghusl · Entire Body',
    sectionUr: 'غسل · پورے جسم پر پانی بہانا',
    titleEn: 'Pour Water Over Entire Body — Right Side First, Then Left',
    titleUr: 'پورے جسم پر پہلے دائیں پھر بائیں جانب پانی بہانا',
    summaryEn:
      'Keeping completely modest in private or shower, pour water smoothly down the right side of the body first, then the left side, rubbing with hands so not even a tiny spot stays dry.',
    summaryUr:
      'پہلے جسم کی دائیں جانب اور پھر بائیں جانب پانی بہائیں اور ہاتھ پھیر کر تسلی کر لیں کہ ناخن یا بال برابر بھی کوئی حصہ خشک نہ رہے۔',
    whatToDoEn: [
      'Start pouring water over the right shoulder and entire right side of the body.',
      'Next pour water over the left shoulder and entire left side of the body.',
      'Gently rub skin creases, ears, armpits, navel, and under thighs/knees so zero hair-width spot remains dry (Muslim 720 / Abu Dawud / Bukhari 248).',
    ],
    whatToDoUr: [
      'پہلے دائیں کندھے سے پورے دائیں جسم پر پانی بہائیں۔',
      'پھر بائیں کندھے سے پورے بائیں جسم پر پانی بہائیں۔',
      'ہاتھ پھیر کر کانوں کے پیچھے، بغل، ناف اور جوڑوں تک پانی پہنچائیں تاکہ کوئی حصہ خشک نہ رہے۔',
    ],
    postureChecklist: [
      { en: 'Right side washed first, then left side', ur: 'پہلے دائیں پھر بائیں طرف پانی بہایا' },
      { en: 'All skin folds & body covered completely', ur: 'جسم کا کوئی حصہ خشک نہیں بچا' },
    ],
    animationId: 'ghusl_body_right_left',
    animationLabelEn: 'Fully clothed modest arm gesture demonstrating right-then-left water coverage',
    animationLabelUr: 'پہلے دائیں پھر بائیں جانب پانی بہانے کا باوقار اور باپردہ اشاراتی مظاہرہ',
    references: [
      { book: 'Sahih al-Bukhari', reference: '248', grade: 'Sahih', noteEn: 'Then poured water over the rest of his entire body', noteUr: 'پھر باقی پورے جسم مبارک پر پانی بہایا' },
      { book: 'Sahih al-Bukhari', reference: '276', grade: 'Sahih', noteEn: 'Covering every part cleanly with water', noteUr: 'جسم کے ہر حصے تک اچھی طرح پانی پہنچانے کا بیان' },
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Complete purification of the entire person', noteUr: 'پورے جسم کی مکمل پاکیزگی کا قرآنی حکم' },
    ],
  },
  {
    id: 'ghusl-step-6-wash-feet-check',
    stepNumber: 6,
    sectionKey: 'ghusl-feet',
    sectionEn: 'Ghusl · Completing Ghusl',
    sectionUr: 'غسل · پاؤں دھونا اور تکمیل',
    titleEn: 'Wash Both Feet Cleanly & Complete Purification',
    titleUr: 'آخر میں پاؤں دھونا اور غسل مکمل کرنا',
    summaryEn:
      'Step aside slightly from standing water if needed and wash both feet cleanly up to the ankles (if you deferred them during Wuzu), ensuring every area is pure. A separate Wuzu afterward is NOT needed unless Wuzu was broken.',
    summaryUr:
      'اگر وضو کے وقت پاؤں نہیں دھوئے تھے تو غسل کے آخر میں صاف جگہ کھڑے ہو کر ٹخنوں سمیت دونوں پاؤں دھو لیں؛ مکمل غسل کے بعد نماز کے لیے الگ وضو کی ضرورت نہیں جب تک وضو نہ ٹوٹے۔',
    whatToDoEn: [
      'Wash the right foot then the left foot cleanly including between toes and both heels (Bukhari 257).',
      'Check rings, watch, earrings, or plaster casts/dressings for valid coverage or wiping where medically protected.',
      'Once Ghusl is done, you are ready for Salah — no extra Wuzu is needed unless a nullifier occurred during or after Ghusl.',
    ],
    whatToDoUr: [
      'دایاں پھر بایاں پاؤں ٹخنوں اور ایڑی سمیت اچھی طرح دھوئیں (بخاری ۲۵۷)۔',
      'تنگ انگوٹھی یا زیورات کو ہلا کر نیچے پانی پہنچائیں۔',
      'سنت کے مطابق غسل مکمل کرنے کے بعد الگ سے نیا وضو ضروری نہیں، جب تک کوئی ناقضِ وضو پیش نہ آئے۔',
    ],
    postureChecklist: [
      { en: 'Both feet & ankles washed clean at the end', ur: 'آخر میں دونوں پاؤں ٹخنوں سمیت دھوئے' },
      { en: 'Zero water-blocking substances on skin/nails', ur: 'جلد یا ناخن پر پانی روکنے والی کوئی تہہ نہیں' },
    ],
    animationId: 'ghusl_wash_feet',
    animationLabelEn: 'Washing right foot then left foot cleanly to finalize complete Ghusl',
    animationLabelUr: 'غسل کے اختتام پر دایاں اور بایاں پاؤں دھونے کا عمل',
    references: [
      { book: 'Sahih al-Bukhari', reference: '257', grade: 'Sahih', noteEn: 'Stepped aside and washed both feet at the end', noteUr: 'جگہ سے ہٹ کر غسل کے آخر میں دونوں پاؤں دھوئے' },
      { book: 'Jami‘ at-Tirmidhi', reference: '107', grade: 'Sahih', noteEn: 'Prophet (ﷺ) did not perform another Wuzu after Ghusl (Abu Dawud 250)', noteUr: 'نبی کریم ﷺ غسل کے بعد الگ سے نیا وضو نہیں فرماتے تھے (ابو داود ۲۵۰)' },
    ],
  },
  {
    id: 'ghusl-step-7-fard-vs-sunnah',
    stepNumber: 7,
    sectionKey: 'ghusl-fard',
    sectionEn: 'Ghusl · Fard vs Sunnah',
    sectionUr: 'غسل · فرائض بمقابلہ سنت',
    titleEn: 'The 3 Obligatory (Fard) Acts vs Full Sunnah Method',
    titleUr: 'غسل کے تین فرائض بمقابلہ مکمل مسنون طریقہ',
    summaryEn:
      'Know the minimum obligatory pillars required for Ghusl validity versus the full Prophetic Sunnah sequence — so an urgent/shower Ghusl is never confusing.',
    summaryUr:
      'جانیں کہ غسل کی صحت کے لیے کم از کم تین فرائض کون سے ہیں اور مکمل مسنون طریقہ کیا ہے — تاکہ شاور یا عام غسل میں کوئی الجھن نہ رہے۔',
    whatToDoEn: [
      '3 Essential Fard Acts (widely taught in Hanafi & Pakistani scholarship incl. Engineer Mirza’s practical summary): (1) Rinsing the mouth thoroughly (Madmadah), (2) Sniffing water into the soft part of the nose (Istinshaq), (3) Pouring water over the entire body including hair roots with no dry spot.',
      'Even if someone stands directly under a shower, rinses mouth & nose, and wets every hair/skin surface cleanly, their Fard Ghusl is valid — though following the Sunnah sequence carries greatest reward.',
      'Scholarly Note: Shafi‘i/Hanbali/Maliki jurists count full-body washing + Niyyah as Fard and treat mouth/nose rinsing as strong Sunnah (or inside Wuzu), whereas Hanafi & several Ahl-e-Hadith scholars stress mouth & nose rinsing as integral to total purification.',
    ],
    whatToDoUr: [
      'غسل کے ۳ بنیادی فرائض: (۱) منہ بھر کر کلی کرنا، (۲) ناک کے نرم بانسے تک پانی چڑھانا، (۳) پورے جسم پر بال برابر بھی خشک چھوڑے بغیر پانی بہانا۔',
      'اگر کوئی شخص شاور کے نیچے کھڑے ہو کر نیت کے ساتھ کلی، ناک میں پانی اور پورے جسم کو تر کر لے تو فرض غسل ادا ہو جاتا ہے، تاہم مسنون ترتیب کی پیروی افضل ہے۔',
      'علمی وضاحت: شافعی، مالکی و حنبلی فقہاء نیت اور پورے جسم پر پانی بہانے کو فرض قرار دیتے ہوئے کلی و ناک کو سنت/وضو کا حصہ شمار کرتے ہیں، جبکہ فقہ حنفی و متعدد محققین کلی اور استنشاق کو بھی فرضِ غسل قرار دیتے ہیں۔',
    ],
    postureChecklist: [
      { en: 'Mouth rinsed cleanly (Madmadah)', ur: 'کلی اچھی طرح کی' },
      { en: 'Nose wetted gently (Istinshaq)', ur: 'ناک میں پانی چڑھایا' },
      { en: 'Zero dry patch anywhere on body', ur: 'جسم کا کوئی حصہ خشک نہ چھوڑا' },
    ],
    animationId: 'ghusl_fard_vs_sunnah',
    animationLabelEn: 'Serene composed posture reviewing the 3 Fard pillars vs full Sunnah sequence',
    animationLabelUr: 'غسل کے تین فرائض اور مسنون ترتیب کے خلاصے کی کیفیت',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Fattahharoo — complete thorough purification', noteUr: 'فَاطَّهَّرُوا — خوب اچھی طرح پاکیزگی حاصل کرو' },
      { book: 'Sahih al-Bukhari', reference: '248', grade: 'Sahih', noteEn: 'Complete Sunnah sequence narrated by Aisha (RA)', noteUr: 'حضرت عائشہؓ سے مروی غسل کا مکمل مسنون طریقہ' },
      { book: 'Sahih Muslim', reference: '720', grade: 'Sahih', noteEn: 'Complete Sunnah sequence & water reaching entire body', noteUr: 'مکمل مسنون ترتیب اور پورے جسم پر پانی پہنچانے کا بیان' },
    ],
  },
  {
    id: 'ghusl-step-8-women-mistakes',
    stepNumber: 8,
    sectionKey: 'ghusl-special',
    sectionEn: 'Ghusl · Women & Cautions',
    sectionUr: 'غسل · خواتین کے مسائل اور غلطیاں',
    titleEn: 'Rulings for Women’s Braids & Mistakes to Avoid',
    titleUr: 'خواتین کے بالوں کے مسائل اور عام غلطیوں سے بچاؤ',
    summaryEn:
      'Review authentic Hadith rulings on braided hair during Ghusl, post-menstruation cleanliness, and common errors like waterproof nail polish or skipping ear/navel folds.',
    summaryUr:
      'غسل میں خواتین کی چوٹی کھولنے سے متعلق صحیح مسلم کی روایت، حیض کے غسل کی سنت اور ناخن پالش یا جسم کے حصے خشک رہ جانے جیسی غلطیوں کی اصلاح جانیں۔',
    whatToDoEn: [
      'Braided Hair (Sahih Muslim 330 / 744): Umm Salamah (RA) asked if she must undo her tight braids for Ghusl Janabah; the Prophet (ﷺ) replied: "No, it suffices you to pour three handfuls of water over your head, then pour water over yourself, and you are purified."',
      'As long as water reaches the scalp roots cleanly, undoing braids is unnecessary for Janabah (many scholars still advise undoing braids for Ghusl after menstruation/Hayd if braids block scalp moisture, and using a lightly scented cloth/musk trace afterward per Bukhari 314).',
      'Avoid waterproof barrier layers on nails or skin (e.g., waterproof nail polish or thick wax/glue) before Fard Ghusl or Wuzu — they prevent water touching the nail.',
    ],
    whatToDoUr: [
      'چوٹی گندھے ہوئے بال (صحیح مسلم): ام سلمہؓ کے سوال پر نبی کریم ﷺ نے غسلِ جنابت میں چوٹی کھولنے کو ضروری قرار نہیں دیا بلکہ فرمایا: سر پر تین چلو پانی ڈال کر تمام جسم پر بہا لینا کافی ہے — بشرطیکہ پانی جڑوں تک پہنچ جائے۔',
      'حیض سے فراغت کے غسل میں اگر چوٹی پانی کو کھال تک جانے سے روکے تو کھول لینا بہتر ہے، اور صفائی کے بعد خوشبو دار روئی استعمال کرنا صحیح بخاری (۳۱۴) سے ثابت سنت ہے۔',
      'غسل یا وضو سے پہلے ناخنوں پر لگی واٹر پروف نیل پالش یا کوئی چپکنے والی تہہ صاف کرنا ضروری ہے جو پانی جلد یا ناخن تک نہ پہنچنے دے۔',
    ],
    postureChecklist: [
      { en: 'Scalp roots wet cleanly beneath hair', ur: 'پانی بالوں کی جڑوں تک پہنچا' },
      { en: 'All waterproof barriers removed first', ur: 'پانی روکنے والی اشیاء پہلے صاف کیں' },
    ],
    animationId: 'ghusl_women_mistakes',
    animationLabelEn: 'Composed upright stance concluding verified Ghusl rulings & common cautions',
    animationLabelUr: 'غسل کے خصوصی احکام اور احتیاطوں کے ساتھ باوقار اختتامی کیفیت',
    references: [
      { book: 'Sahih Muslim', reference: '744 (Ref. 330)', grade: 'Sahih', noteEn: 'Umm Salamah (RA) narration on not undoing braids for Ghusl Janabah', noteUr: 'غسلِ جنابت میں چوٹی نہ کھولنے سے متعلق حضرت ام سلمہؓ کی روایت' },
      { book: 'Sahih al-Bukhari', reference: '314', grade: 'Sahih', noteEn: 'Prophetic guidance on Hayd purification & fragrance trace', noteUr: 'حیض سے فراغت کے غسل اور خوشبو لگانے کی نبوی رہنمائی' },
      { book: 'Sahih al-Bukhari', reference: '250', grade: 'Sahih', noteEn: 'Moderation in water usage — a single Faraq vessel sufficed', noteUr: 'پانی کے استعمال میں میانہ روی — ایک برتن پانی کافی ہوتا تھا' },
    ],
    cautionEn: 'Avoid excessive water waste (Israf) and repetitive doubts (Waswasah) after verifying full coverage once.',
    cautionUr: 'ایک بار اطمینان سے پانی بہانے کے بعد بلاوجہ بار بار نہانے (وسوسہ) اور پانی ضائع کرنے سے بچیں۔',
  },
];
