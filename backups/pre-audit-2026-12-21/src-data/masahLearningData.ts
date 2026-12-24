import type { ExtendedSalahStep } from './extraNamazTypes';

export const MASAH_STEPS: ExtendedSalahStep[] = [
  {
    id: 'masah-step-1-prerequisite-wuzu',
    stepNumber: 1,
    sectionKey: 'masah-prereq',
    sectionEn: 'Masah · Prerequisite',
    sectionUr: 'مسح · بنیادی شرط',
    titleEn: 'Mandatory Prerequisite: Put Socks on While in Complete Wuzu',
    titleUr: 'لازمی شرط: مکمل باوضو حالت میں موزے یا جرابیں پہننا',
    summaryEn:
      'Masah (wiping over Khuffs or socks instead of washing feet in subsequent Wuzus) is ONLY valid if the footwear/socks were put on AFTER completing a full Wuzu including washing both feet.',
    summaryUr:
      'بعد کے وضو میں پاؤں دھونے کے بجائے موزوں یا جرابوں پر مسح صرف اسی صورت میں جائز ہے جب وہ مکمل باوضو ہو کر (دونوں پاؤں دھونے کے بعد) پہنے گئے ہوں۔',
    whatToDoEn: [
      'Perform a complete initial Wuzu at home or before travelling — washing BOTH bare feet completely up to the ankles.',
      'Dry your feet comfortably if desired, then put on clean Khuffs (leather socks) or sturdy wearable socks covering both ankles cleanly.',
      'Only AFTER doing this may you wipe (Masah) over them in later Wuzus for minor Hadath (never for major Ghusl!).',
    ],
    whatToDoUr: [
      'پہلے دونوں پاؤں ٹخنوں سمیت دھو کر مکمل وضو کریں۔',
      'اس کامل باوضو حالت میں صاف موزے (خفین) یا ٹخنوں کو ڈھانپنے والی جرابیں پہن لیں۔',
      'اب جب اگلی بار وضو ٹوٹے تو نئے وضو میں پاؤں دھونے کے بجائے ان پر مسح جائز ہوگا (البتہ غسل فرض ہونے پر مسح ختم ہو جائے گا)۔',
    ],
    postureChecklist: [
      { en: 'Full Wuzu with bare feet washed completed FIRST', ur: 'پہلے پاؤں دھو کر مکمل وضو کیا' },
      { en: 'Socks/Khuffs put on while in Wuzu', ur: 'باوضو حالت میں جرابیں یا موزے پہنے' },
    ],
    animationId: 'masah_prerequisite',
    animationLabelEn: 'Worshipper standing in Wuzu readiness having put clean socks on cleanly',
    animationLabelUr: 'مکمل وضو کے بعد جرابیں/موزے پہنے ہوئے تیاری کی کیفیت',
    references: [
      { book: 'Sahih Muslim', reference: '632 (Ref. 274c)', grade: 'Sahih', noteEn: 'Prophet (ﷺ) said to Mughirah: Leave them, for I put them on while pure', noteUr: 'نبی کریم ﷺ نے حضرت مغیرہؓ سے فرمایا: رہنے دو، میں نے یہ باوضو حالت میں پہنے تھے' },
      { book: 'Sahih al-Bukhari', reference: '202', grade: 'Sahih', noteEn: 'Sa‘d ibn Abi Waqqas & Umar (RA) confirmed wiping over Khuffs', noteUr: 'حضرت سعد بن ابی وقاصؓ اور حضرت عمرؓ سے موزوں پر مسح کی تصدیق' },
    ],
    cautionEn: 'If you put on socks BEFORE finishing Wuzu (or before washing both feet), Masah over them is NOT valid.',
    cautionUr: 'اگر وضو مکمل کرنے (یا پاؤں دھونے) سے پہلے موزے/جرابیں پہن لیں تو ان پر مسح جائز نہیں ہوگا۔',
  },
  {
    id: 'masah-step-2-khuffs-fabric-socks',
    stepNumber: 2,
    sectionKey: 'masah-types',
    sectionEn: 'Masah · Khuffs vs Socks',
    sectionUr: 'مسح · چمڑے کے موزے بمقابلہ عام جرابیں',
    titleEn: 'Leather Khuffs vs Everyday Fabric Socks (Jawrabayn)',
    titleUr: 'چمڑے کے موزے (خفین) بمقابلہ عام سوتی/اونی جرابیں',
    summaryEn:
      'Review the Prophetic narrations on wiping over leather Khuffs AND thick/everyday socks (Jawrabayn), along with transparent explanation of Hadith vs Classical Hanafi jurisprudence.',
    summaryUr:
      'چمڑے کے موزوں اور عام سوتی یا اونی جرابوں (جوربین) پر مسح سے متعلق صحیح احادیث اور فقہ حنفی کے موقف کی دیانتدارانہ وضاحت جانیں۔',
    whatToDoEn: [
      'Wiping over leather Khuffs is agreed upon (Mutawatir / consensus across Sunni scholarship — Bukhari 202, Muslim 632).',
      'For cloth/wool/cotton socks (Jawrabayn), Sunan Abi Dawud (159), Tirmidhi (99), and Ibn Majah (559) narrate from Mughirah ibn Shu‘bah (RA) that the Prophet (ﷺ) wiped over socks & sandals.',
      'Read both authentic views calmly below so you understand both Hadith-based practice and Hanafi criteria clearly.',
    ],
    whatToDoUr: [
      'چمڑے کے موزوں (خفین) پر مسح تمام مکاتبِ فکر کے نزدیک اجماعی و متواتر سنت ہے (بخاری ۲۰۲، مسلم ۶۳۲)۔',
      'سوتی یا اونی جرابوں (جوربین) پر مسح سنن ابی داود (۱۵۹)، ترمذی (۹۹) اور ابن ماجہ (۵۵۹) میں حضرت مغیرہ بن شعبہؓ سے مروی ہے۔',
      'ذیل میں دونوں علمی و فقہی مواقف دیانتداری سے ملاحظہ فرمائیں۔',
    ],
    postureChecklist: [
      { en: 'Socks/Khuffs cover ankles completely without gaping holes', ur: 'جرابیں/موزے ٹخنوں سمیت پاؤں کو ڈھانپے ہوئے ہیں' },
    ],
    animationId: 'masah_socks_types',
    animationLabelEn: 'Showing dark socks (Jawrabayn/Khuffs) covering both ankles cleanly',
    animationLabelUr: 'دونوں ٹخنوں تک ڈھکی ہوئی جرابوں/موزوں کا واضح تھری ڈی مظاہرہ',
    methodVariants: {
      headingEn: 'Scholarly Research & Classical Fiqh Details on Socks',
      headingUr: 'جرابوں پر مسح: تحقیقی و فقہی وضاحت',
      items: [
        {
          badge: 'Hadith Research (Sunan & Companion Practice)',
          titleEn: 'Wiping Over Practical Cotton, Wool, or Thick Socks (Jawrabayn)',
          titleUr: 'مضبوط سوتی، اونی یا عام پہنی جانے والی جرابوں پر مسح',
          detailEn:
            'Based on Tirmidhi 99 / Ibn Majah 559 & verified Athar of Sahaba (including Ali, Ibn Mas‘ud, Anas RA), Engineer Muhammad Ali Mirza & Muhaddithin affirm wiping over sturdy, non-sheer everyday socks covering the ankles cleanly.',
          detailUr:
            'ترمذی (۹۹)، ابن ماجہ (۵۵۹) اور صحابہؓ کے آثار کی روشنی میں انجینئر محمد علی مرزا اور محدثین مضبوط عام جرابوں (جو ٹخنوں تک ہوں اور باریک جالی دار نہ ہوں) پر مسح کو جائز قرار دیتے ہیں۔',
          referenceEn: 'Jami‘ at-Tirmidhi 99; Sunan Ibn Majah 559 (Sahih)',
          grade: 'Sahih',
        },
        {
          badge: 'Hanafi Classical Fiqh Criteria',
          titleEn: 'Thick / Non-Porous Socks ("Thakhinayn") or Leather Khuffs',
          titleUr: 'موٹی، پانی نہ چوسنے والی جرابیں (ثخینین) یا چمڑے کے موزے',
          detailEn:
            'Traditional Hanafi fatwa restricts Masah on non-leather socks to thick/coated socks ("Jawrabayn Thakhinayn") that stay upright without tying, prevent water from seeping straight through, and allow walking a mile without tearing.',
          detailUr:
            'روایتی فقہ حنفی کے مطابق عام پتلی سوتی جرابوں پر مسح کافی نہیں بلکہ ایسی موٹی جرابیں یا واٹر پروف/چمڑے کے موزے ہونا ضروری ہیں جن میں پانی فوراً آر پار نہ ہو اور جو بغیر باندھے کھڑی رہ سکیں۔',
          referenceEn: 'Classical Hanafi Fiqh Tradition',
          grade: 'Scholarly Note',
        },
      ],
    },
    references: [
      { book: 'Jami‘ at-Tirmidhi', reference: '99', grade: 'Sahih', noteEn: 'Prophet (ﷺ) wiped over socks and sandals (Mughirah RA)', noteUr: 'نبی کریم ﷺ نے جرابوں اور جوتوں پر مسح فرمایا (مغیرہؓ)' },
      { book: 'Sunan Ibn Majah', reference: '559', grade: 'Sahih', noteEn: 'Confirming Masah over Jawrabayn (socks)', noteUr: 'جرابوں (جوربین) پر مسح کے ثبوت کی حدیث' },
      { book: 'Sahih al-Bukhari', reference: '204', grade: 'Sahih', noteEn: 'Consistent Sunnah practice of Masah on Khuffs', noteUr: 'موزوں پر مسح کی مسلسل مسنون روایت' },
    ],
  },
  {
    id: 'masah-step-3-wet-fingers',
    stepNumber: 3,
    sectionKey: 'masah-prep',
    sectionEn: 'Masah · Wet Hands',
    sectionUr: 'مسح · ہاتھ گیلے کرنا',
    titleEn: 'Perform Regular Wuzu Up to Head & Wet Fingers Lightly',
    titleUr: 'سر کے مسح تک وضو کر کے انگلیاں ہلکی گیلی کرنا',
    summaryEn:
      'When renewing Wuzu while wearing eligible socks/Khuffs, wash hands, mouth, nose, face, arms, and wipe head/ears as normal; then wet your fingers lightly to wipe the tops of the socks.',
    summaryUr:
      'وضو ٹوٹنے پر نیا وضو کرتے وقت چہرہ، بازو اور سر کے مسح تک معمول کے مطابق وضو کریں، پھر پاؤں دھونے کے بجائے موزوں پر مسح کے لیے انگلیاں ہلکی تر کریں۔',
    whatToDoEn: [
      'Complete Wuzu normally up to wiping the head & ears.',
      'Wet your right and left hands lightly (do not soak or pour water onto the socks).',
      'Seat comfortably or lift/extend your right foot forward to wipe cleanly.',
    ],
    whatToDoUr: [
      'سر اور کانوں کے مسح تک پورا وضو حسبِ معمول کریں۔',
      'دونوں ہاتھوں کی انگلیاں پانی سے تر کر لیں (جرابوں پر پانی بہانا نہیں ہے)۔',
      'آرام سے بیٹھ کر یا پاؤں آگے رکھ کر مسح کے لیے تیار ہوں۔',
    ],
    postureChecklist: [
      { en: 'Wuzu completed up to head/ears before wiping socks', ur: 'سر کے مسح تک وضو مکمل کر لیا' },
      { en: 'Fingers damp, not dripping heavy water', ur: 'انگلیاں صرف تر کی گئیں، پانی بہایا نہیں' },
    ],
    animationId: 'masah_wet_fingers',
    animationLabelEn: 'Wet fingertips ready over basin before bending down to wipe socks',
    animationLabelUr: 'موزوں پر مسح سے پہلے ہلکی گیلی انگلیاں تیار کرنے کا مظاہرہ',
    references: [
      { book: 'Sahih Muslim', reference: '632', grade: 'Sahih', noteEn: 'Prophet (ﷺ) performed Wuzu then wiped over Khuffs', noteUr: 'نبی کریم ﷺ نے وضو فرمایا اور پھر موزوں پر مسح کیا' },
    ],
  },
  {
    id: 'masah-step-4-wipe-right-sock',
    stepNumber: 4,
    sectionKey: 'masah-right',
    sectionEn: 'Masah · Right Foot',
    sectionUr: 'مسح · دائیں پاؤں کا مسح',
    titleEn: 'Wipe the TOP of the Right Sock/Khuff Once (Toes → Ankle)',
    titleUr: 'دائیں موزے/جراب کے اوپری حصے پر ایک بار مسح کرنا',
    summaryEn:
      'Using your wet right hand, spread the fingers slightly and pass them smoothly ONE time over the TOP (dorsal surface) of your right sock from the toes upward toward the shin/ankle.',
    summaryUr:
      'گیلی دائیں ہتھیلی کی انگلیاں ہلکی کھول کر دائیں پاؤں کے پنجوں سے اوپر پنڈلی/ٹخنے کی جانب ایک مرتبہ پھیریں (صرف اوپر کے حصے پر)۔',
    whatToDoEn: [
      'Wipe strictly over the TOP surface of the foot/sock — starting from the tips of the toes toward the lower shin.',
      'Wipe ONCE clearly ("I saw the Prophet (ﷺ) wiping over the tops of them" — Tirmidhi 98).',
      'NEVER wipe the underside/sole of the sock (`Sunan Abi Dawud 162`).',
    ],
    whatToDoUr: [
      'مسح صرف پاؤں کے اوپری حصے (پشت) پر انگلیوں کے سِروں سے ٹخنے/پنڈلی کی طرف کریں۔',
      'ایک مرتبہ صاف انداز میں ہاتھ پھیریں (ترمذی ۹۸)۔',
      'تلوے (نیچے کے حصے) یا ایڑی کے پچھلے حصے پر مسح نہیں کرنا (ابو داود ۱۶۲)۔',
    ],
    postureChecklist: [
      { en: 'Right hand wiped TOP of right sock (toes → ankle)', ur: 'دائیں ہاتھ سے دائیں پاؤں کے اوپر مسح کیا' },
      { en: 'Wiped ONCE only; underside untouched', ur: 'صرف ایک بار، نیچے تلوے پر مسح نہیں کیا' },
    ],
    animationId: 'masah_right_sock',
    animationLabelEn: 'Wet right fingers wiping cleanly over the TOP of right dark sock (toes toward ankle)',
    animationLabelUr: 'گیلے دائیں ہاتھ کا دائیں پاؤں کی جراب کے اوپری حصے پر انگلیوں سے ٹخنے تک مسح',
    references: [
      { book: 'Jami‘ at-Tirmidhi', reference: '98', grade: 'Hasan Sahih', noteEn: 'Saw the Prophet (ﷺ) wipe over the tops of the Khuffs', noteUr: 'نبی کریم ﷺ کو موزوں کے اوپری حصے پر مسح فرماتے دیکھا' },
      { book: 'Sunan Abi Dawud', reference: '162', grade: 'Sahih', noteEn: 'Ali (RA): Saw Messenger of Allah wipe ONLY the upper part, not the sole', noteUr: 'حضرت علیؓ: رسول اللہ ﷺ کو صرف اوپر کے حصے پر مسح کرتے دیکھا، تلوے پر نہیں' },
    ],
    cautionEn: 'Do not wipe underneath the sole — Ali (RA) explicitly noted the Prophet (ﷺ) wiped ONLY the upper surface.',
    cautionUr: 'موزے کے نیچے تلوے پر مسح نہ کریں — حضرت علیؓ نے واضح فرمایا کہ نبی ﷺ صرف اوپری حصے پر مسح فرماتے تھے۔',
  },
  {
    id: 'masah-step-5-wipe-left-sock',
    stepNumber: 5,
    sectionKey: 'masah-left',
    sectionEn: 'Masah · Left Foot',
    sectionUr: 'مسح · بائیں پاؤں کا مسح',
    titleEn: 'Wipe the TOP of the Left Sock/Khuff Once (Toes → Ankle)',
    titleUr: 'بائیں موزے/جراب کے اوپری حصے پر ایک بار مسح کرنا',
    summaryEn:
      'Next, pass your wet left hand/fingers once smoothly along the TOP of the left sock/Khuff from the toes up toward the ankle — completing Wuzu cleanly.',
    summaryUr:
      'اب گیلے بائیں ہاتھ کی انگلیوں کو بائیں پاؤں کے پنجوں سے اوپر ٹخنے کی جانب ایک مرتبہ پھیر لیں — اس کے ساتھ آپ کا وضو مکمل ہو گیا۔',
    whatToDoEn: [
      'Use your left hand to wipe the left sock/Khuff once from the toes upward toward the ankle.',
      'Ensure you wipe with light moisture only — do not soak the socks through.',
      'You are now purified and ready for prayer!',
    ],
    whatToDoUr: [
      'بائیں ہاتھ سے بائیں پاؤں کی جراب/موزے کے اوپری حصے پر پنجے سے ٹخنے تک ایک بار مسح کریں۔',
      'ہلکی نمی کافی ہے، جرابوں کو مکمل بھگونا مقصود نہیں۔',
      'آپ کا وضو مکمل ہو گیا، اب آپ نماز ادا کر سکتے ہیں۔',
    ],
    postureChecklist: [
      { en: 'Left hand wiped TOP of left sock once', ur: 'بائیں ہاتھ سے بائیں پاؤں کے اوپر ایک بار مسح کیا' },
      { en: 'Post-Wuzu Shahadah recited calmly', ur: 'وضو کے بعد شہادت پڑھ لی' },
    ],
    animationId: 'masah_left_sock',
    animationLabelEn: 'Wet left fingers wiping cleanly over the TOP of left dark sock (toes toward ankle)',
    animationLabelUr: 'گیلے بائیں ہاتھ کا بائیں پاؤں کی جراب کے اوپری حصے پر انگلیوں سے ٹخنے تک مسح',
    references: [
      { book: 'Jami‘ at-Tirmidhi', reference: '98', grade: 'Hasan Sahih', noteEn: 'Upper surface wiping practice', noteUr: 'موزوں کے اوپری حصے پر مسح کرنے کی سنت' },
      { book: 'Sunan Abi Dawud', reference: '162', grade: 'Sahih', noteEn: 'Upper side of footwear only', noteUr: 'صرف پاؤں کے اوپری حصے پر مسح' },
      { book: 'Sahih Muslim', reference: '642', grade: 'Sahih', noteEn: 'Offered prayers & wiped over Khuffs', noteUr: 'موزوں پر مسح کر کے نمازیں ادا کرنے کا بیان' },
    ],
  },
  {
    id: 'masah-step-6-duration-24h-72h',
    stepNumber: 6,
    sectionKey: 'masah-duration',
    sectionEn: 'Masah · Time Limits',
    sectionUr: 'مسح · مدت (۲۴ اور ۷۲ گھنٹے)',
    titleEn: 'Permitted Duration: 24 Hours (Resident) & 72 Hours (Traveller)',
    titleUr: 'مسح کی مقررہ مدت: مقیم ۲۴ گھنٹے اور مسافر ۷۲ گھنٹے',
    summaryEn:
      'Authentic Sahih Muslim, Abu Dawud & Tirmidhi Hadiths set exact time limits: 1 day & 1 night (24 hours) for a resident (Muqim), and 3 days & 3 nights (72 hours) for a traveller (Musafir).',
    summaryUr:
      'صحیح مسلم، ابو داود اور ترمذی کی صحیح احادیث کے مطابق مقیم کے لیے ایک دن ایک رات (۲۴ گھنٹے) اور مسافر کے لیے تین دن تین راتیں (۷۲ گھنٹے) مسح کی مدت مقرر ہے۔',
    whatToDoEn: [
      'Resident (Muqim): 1 day & 1 night = 24 hours.',
      'Traveller (Musafir): 3 days & 3 nights = 72 hours.',
      'When does the 24h/72h clock START? Most jurists & Hadith scholars state the timer starts from the **first Masah performed after your original Wuzu broke** (not from the moment you wore the socks!). Example: Wuzu at Fajr → put on socks → Wuzu breaks at 10 AM → first Masah at Zuhr (1:00 PM) → timer runs until 1:00 PM next day (or +3 days for traveller).',
      'If a traveller arrives home after >24h, switch immediately to resident status; once expired, take off socks and wash bare feet.',
    ],
    whatToDoUr: [
      'مقیم (اپنے شہر میں): ایک دن اور ایک رات یعنی ۲۴ گھنٹے۔',
      'مسافر (سفر کی حالت میں): تین دن اور تین راتیں یعنی ۷۲ گھنٹے۔',
      'مدت کا آغاز کب ہوتا ہے؟ جمہور فقہاء و محققین کے مطابق مدت **وضو ٹوٹنے کے بعد کیے جانے والے پہلے مسح** سے شروع ہوتی ہے، نہ کہ موزے پہننے کے وقت سے۔',
      'مدت ختم ہونے یا گھر واپسی پر (اگر ۲۴ گھنٹے گزر چکے ہوں) موزے اتار کر پاؤں دھونا ضروری ہے۔',
    ],
    postureChecklist: [
      { en: '24h Resident / 72h Traveller limit tracked cleanly', ur: '۲۴ گھنٹے مقیم / ۷۲ گھنٹے مسافر کی مدت یاد رکھی' },
    ],
    animationId: 'masah_duration_rules',
    animationLabelEn: 'Composed posture in socks explaining the 24h Resident & 72h Traveller window',
    animationLabelUr: 'مقیم و مسافر کے لیے ۲۴ اور ۷۲ گھنٹے کی مدت کی وضاحت کے ساتھ کیفیت',
    references: [
      { book: 'Sahih Muslim', reference: '639', grade: 'Sahih', noteEn: 'Ali (RA): Three days and nights for traveller, one day and night for resident', noteUr: 'حضرت علیؓ: مسافر کے لیے تین دن تین راتیں اور مقیم کے لیے ایک دن ایک رات' },
      { book: 'Sunan Abi Dawud', reference: '157', grade: 'Sahih', noteEn: 'Khuzaymah ibn Thabit confirming 3 days vs 1 day', noteUr: 'حضرت خزیمہ بن ثابتؓ سے تین دن اور ایک دن کی مدت کی تصدیق' },
      { book: 'Jami‘ at-Tirmidhi', reference: '95', grade: 'Sahih', noteEn: 'Confirmed authentic limit narration', noteUr: 'مسح کی مقررہ مدت کی صحیح حدیث' },
    ],
  },
  {
    id: 'masah-step-7-head-turban-bandage',
    stepNumber: 7,
    sectionKey: 'masah-other',
    sectionEn: 'Masah · Head, Turban & Bandage',
    sectionUr: 'مسح · سر، عمامہ اور پٹی پر مسح',
    titleEn: 'Masah of Head/Ears, Turban (Imamah) & Medical Bandage',
    titleUr: 'سر و کان، عمامہ (پگڑی) اور زخم کی پٹی (جبیرہ) پر مسح',
    summaryEn:
      'Review how Masah applies in Wuzu not only over socks, but also on the head & ears, over a tightly wrapped turban/head-covering where removing it is hard, and over medical bandages/casts.',
    summaryUr:
      'جرابوں کے علاوہ سر اور کانوں کے مسح، سختی سے بندھے عمامے/پگڑی (جو اتارنا مشکل ہو) اور زخم کی پٹی یا پلاسٹر (جبیرہ) پر مسح کے مستند اصول جانیں۔',
    whatToDoEn: [
      'Head & Ears in Wuzu (Bukhari 185–186, Abu Dawud 135): Always wipe wet hands once from front hairline to nape & back, then ears.',
      'Turban (‘Imamah) / Cap Context: Sahih Muslim (274/629) & Jami‘ at-Tirmidhi (102) show the Prophet (ﷺ) wiped his forelock and over his wrapped turban (‘Imamah) when wrapped tightly — many scholars advise wiping exposed forelock/scalp + continuing gently over the turban.',
      'Medical Bandage / Cast (Jabeerah): If washing an injured limb harms healing, gently pass a wet hand ONCE over the clean bandage/plaster covering that area; no strict 24h/72h limit applies until healed.',
    ],
    whatToDoUr: [
      'وضو میں سر و کان: پیشانی سے گُدی تک اور واپس پیشانی تک ایک بار مسح، پھر کانوں کے اندر و پیچھے مسح (بخاری ۱۸۵، ابو داود ۱۳۵)۔',
      'عمامہ (پگڑی): صحیح مسلم و ترمذی (۱۰۲) میں نبی ﷺ سے پیشانی کے بالوں سمیت بندھے ہوئے عمامے پر مسح ثابت ہے؛ عام ٹوپی/دوپٹہ آسانی سے اتر سکتا ہو تو براہِ راست سر پر مسح کریں۔',
      'پٹی یا پلاسٹر (جبیرہ): زخم پر پٹی بندھی ہو اور دھونا نقصان دہ ہو تو گرد و پیش کا حصہ دھو کر پٹی کے اوپر ایک بار گیلا ہاتھ پھیر لیں — شفا تک اس پر ۲۴/۷۲ گھنٹے کی قید نہیں۔',
    ],
    postureChecklist: [
      { en: 'Direct head wipe prioritized whenever easily uncovered', ur: 'عام حالت میں سر ہٹا کر براہِ راست سر کا مسح کیا' },
      { en: 'Gentle single wipe over medical dressing when washing harms', ur: 'زخم کی پٹی پر نرمی سے ایک بار مسح' },
    ],
    animationId: 'masah_head_turban_bandage',
    animationLabelEn: 'Wet hands gently demonstrating head wipe from forehead hairline back to nape',
    animationLabelUr: 'پیشانی سے پیچھے گُدی تک سر اور کانوں کے مسح کا عملی مظاہرہ',
    references: [
      { book: 'Sahih al-Bukhari', reference: '185', grade: 'Sahih', noteEn: 'Prophetic head wipe front-to-back-to-front once', noteUr: 'نبوی طریقے کے مطابق پیشانی سے گُدی تک اور واپس ایک بار سر کا مسح' },
      { book: 'Sahih Muslim', reference: '629', grade: 'Sahih', noteEn: 'Mughirah (RA): Prophet (ﷺ) wiped forelock, turban & Khuffs', noteUr: 'حضرت مغیرہؓ: نبی کریم ﷺ نے پیشانی، عمامہ اور موزوں پر مسح فرمایا' },
      { book: 'Jami‘ at-Tirmidhi', reference: '102', grade: 'Sahih', noteEn: 'Jabir (RA): Wiping over Khuffs and Imamah is Sunnah', noteUr: 'حضرت جابرؓ: موزوں اور عمامے پر مسح سنت ہے' },
    ],
  },
  {
    id: 'masah-step-8-invalidators-mistakes',
    stepNumber: 8,
    sectionKey: 'masah-invalidators',
    sectionEn: 'Masah · Invalidators',
    sectionUr: 'مسح · مسح ختم ہونے کی صورتیں',
    titleEn: 'What Cancels Masah & Common Mistakes to Avoid',
    titleUr: 'مسح ٹوٹنے کی صورتیں اور عام غلطیاں',
    summaryEn:
      'Know clearly what terminates Masah privilege over socks (requiring fresh bare-foot washing in Wuzu) and avoid frequent errors.',
    summaryUr:
      'جانیں کہ کن صورتوں میں موزوں/جرابوں پر مسح کی اجازت ختم ہو جاتی ہے اور کون سی غلطیوں سے بچنا لازم ہے۔',
    whatToDoEn: [
      '1. Expiry of Time (24h resident / 72h traveller): Note scholarly clarity — when time expires, remove socks and wash feet (strongest Hadith view: expiry ends Masah privilege itself, or take Wuzu before putting them back on cleanly).',
      '2. Removing One or Both Socks: Pulling off the sock past the heel breaks Masah on the feet (requiring washing feet cleanly before putting them back on).',
      '3. Major Impurity (Janabah): Whenever Ghusl becomes Fard, Masah over socks ends completely — remove socks and perform full Ghusl (`Tirmidhi 96`).',
      'Avoid Wiping Multiple Times (wipe ONCE), avoid wiping wet shoes if not worn with full Wuzu, and never wipe bare skin instead of washing.',
    ],
    whatToDoUr: [
      '۱۔ مدت کا پورا ہونا (مقیم ۲۴ یا مسافر ۷۲ گھنٹے): مدت پوری ہوتے ہی جرابیں اتار کر پاؤں دھوئیں اور نیا وضو کر کے دوبارہ پہنیں۔',
      '۲۔ موزہ یا جراب اتار دینا: ٹخنے/ایڑی سے جراب اتار دینے سے مسح ختم ہو جاتا ہے۔',
      '۳۔ غسلِ جنابت فرض ہونا: غسل فرض ہوتے ہی مسح ختم ہو جاتا ہے، جرابیں اتار کر مکمل غسل کرنا ضروری ہے (ترمذی ۹۶)۔',
      'عام غلطیوں سے بچیں: تین بار مسح نہ کریں (صرف ۱ بار ہے)، اور بغیر وضو پہنی ہوئی جرابوں پر ہرگز مسح نہ کریں۔',
    ],
    postureChecklist: [
      { en: 'Socks kept on continuously during valid window', ur: 'مقررہ مدت کے دوران جرابیں اتاری نہیں گئیں' },
      { en: 'Removed & bare feet washed whenever Ghusl/expiry occurs', ur: 'مدت ختم ہونے یا جنابت پر جرابیں اتار کر پاؤں دھوئے' },
    ],
    animationId: 'masah_invalidators',
    animationLabelEn: 'Summary stance in clean footwear reviewing when Masah must be renewed',
    animationLabelUr: 'مسح ٹوٹنے کی شرائط اور احتیاطوں کے ساتھ اختتامی کیفیت',
    references: [
      { book: 'Jami‘ at-Tirmidhi', reference: '96', grade: 'Hasan', noteEn: 'Do not remove Khuffs for 3 days/nights except for Janabah', noteUr: 'غسلِ جنابت کے سوا تین دن تین راتیں موزے نہ اتارنے کا بیان' },
      { book: 'Sunan an-Nasa\'i', reference: '127', grade: 'Hasan', noteEn: 'Safwan ibn Assal narration on Janabah ending Masah', noteUr: 'صفوان بن عسالؓ کی روایت: جنابت سے مسح کی مدت ختم ہو جاتی ہے' },
      { book: 'Sahih Muslim', reference: '639', grade: 'Sahih', noteEn: 'Strict 24h / 72h upper boundaries', noteUr: '۲۴ اور ۷۲ گھنٹے کی مقررہ حدیں' },
    ],
  },
];
