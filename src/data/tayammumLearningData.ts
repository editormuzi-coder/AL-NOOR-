import type { ExtendedSalahStep } from './extraNamazTypes';

export const TAYAMMUM_STEPS: ExtendedSalahStep[] = [
  {
    id: 'tayammum-step-1-conditions-niyyah',
    stepNumber: 1,
    sectionKey: 'tayammum-conditions',
    sectionEn: 'Tayammum · Conditions',
    sectionUr: 'تیمم · شرائط و نیت',
    titleEn: 'When Tayammum is Permitted & Silent Intention',
    titleUr: 'تیمم کی اجازت کی شرائط اور دل کی نیت',
    summaryEn:
      'Tayammum (dry purification with pure earth) replaces Wuzu or Ghusl ONLY when water is genuinely unavailable, unreachable in time, or clinically harmful to use for health/wounds.',
    summaryUr:
      'تیمم (پاک مٹی سے طہارت) صرف اس وقت وضو یا غسل کا متبادل ہے جب پانی میسر نہ ہو، یا بیماری/زخم یا شدید سردی کی وجہ سے پانی کے استعمال سے حقیقی نقصان کا اندیشہ ہو۔',
    whatToDoEn: [
      'Confirm valid reason first: (a) No water available after reasonable search, or (b) Injury/sickness where water would clearly worsen health (Ibn Majah 572), or (c) Fear prayer time will completely expire only in recognized urgent scenarios.',
      'Locate pure earthen surface (Sa‘id Tayyib): clean earth, soil, sand, natural stone, or dust settled cleanly on natural mineral surfaces (Quran 5:6, 4:43).',
      'Form a sincere intention in your heart whether you are substituting for Wuzu or Fard Ghusl, and say "Bismillah".',
    ],
    whatToDoUr: [
      'پہلے عذر کی تصدیق کریں: (الف) تلاش کے باوجود پانی نہ ملے، یا (ب) زخم/بیماری کی وجہ سے پانی نقصان دہ ہو (ابن ماجہ ۵۷۲)۔',
      'پاک مٹی، ریت، پتھر یا مٹی والی صاف سطح (صعید طیب) کا انتخاب کریں۔',
      'دل میں وضو یا غسل کے متبادل طہارت کی نیت کریں اور "بِسْمِ اللّٰهِ" کہیں۔',
    ],
    postureChecklist: [
      { en: 'Genuine inability or absence of water verified', ur: 'پانی کی عدم دستیابی یا حقیقی طبی عذر موجود ہے' },
      { en: 'Pure earth/dust surface & heart Niyyah ready', ur: 'پاک مٹی/پتھر اور دل کی نیت تیار ہے' },
    ],
    animationId: 'tayammum_conditions_niyyah',
    animationLabelEn: 'Standing beside clean earthen surface forming sincere intention & Bismillah',
    animationLabelUr: 'پاک مٹی کی سطح کے قریب نیت اور بسم اللہ کے ساتھ تیمم کی تیاری',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Fa-tayammamoo sa‘eedan tayyiban — seek clean earth when sick/travelling without water', noteUr: 'فَتَيَمَّمُوا صَعِيدًا طَيِّبًا — بیماری یا سفر میں پانی نہ ملنے پر پاک مٹی سے تیمم کرو' },
      { book: 'Al-Quran (An-Nisa)', reference: '4:43', grade: 'Quran', noteEn: 'Confirming Tayammum faces & hands', noteUr: 'چہرے اور ہاتھوں پر تیمم کے حکم کی تصدیق' },
      { book: 'Sahih al-Bukhari', reference: '335', grade: 'Sahih', noteEn: 'The earth has been made a place of prayer and purifier for this Ummah', noteUr: 'اس امت کے لیے پوری زمین کو سجدہ گاہ اور پاک کرنے والی بنایا گیا ہے' },
      { book: 'Sunan Ibn Majah', reference: '572', grade: 'Hasan', noteEn: 'Harmful cold bath replaced by Tayammum when medically dangerous', noteUr: 'شدید نقصان دہ سردی یا مرض کی حالت میں غسل کے بدلے تیمم کی رخصت' },
    ],
  },
  {
    id: 'tayammum-step-2-strike-earth',
    stepNumber: 2,
    sectionKey: 'tayammum-strike',
    sectionEn: 'Tayammum · Strike Earth',
    sectionUr: 'تیمم · زمین پر ہاتھ مارنا',
    titleEn: 'Gently Strike Pure Earth Once with Both Open Palms',
    titleUr: 'پاک مٹی یا پتھر پر دونوں ہتھیلیاں ایک بار مارنا',
    summaryEn:
      'Lower comfortably and press/strike both open palms flat onto the clean earthen surface or dusty stone ONCE as demonstrated by the Prophet (ﷺ) to ‘Ammar ibn Yasir (RA).',
    summaryUr:
      'نبی کریم ﷺ نے حضرت عمار بن یاسرؓ کو عملی طور پر سکھاتے ہوئے دونوں کھلی ہتھیلیاں ایک بار پاک مٹی پر ماریں (نہ کہ زمین پر لوٹ پوٹ ہونا)۔',
    whatToDoEn: [
      'Spread your fingers slightly and place/pat both clean palms gently onto clean dry soil, dust, or unglazed stone.',
      'A single light strike suffices according to Sahih al-Bukhari 338 & 343.',
      'Do NOT rub dirt onto clothes or roll on the ground.',
    ],
    whatToDoUr: [
      'دونوں ہاتھوں کی انگلیاں ذرا کھلی رکھ کر ہتھیلیاں نرمی سے پاک مٹی یا گرد آلود پتھر پر ماریں۔',
      'صحیح بخاری (۳۳۸، ۳۴۳) کے مطابق ایک ہی ضرب کافی ہے۔',
      'مٹی کو کپڑوں پر ملنے یا زمین پر لیٹنے سے پرہیز کریں۔',
    ],
    postureChecklist: [
      { en: 'Both open palms struck pure earth lightly once', ur: 'دونوں ہتھیلیاں ایک بار پاک مٹی پر ماریں' },
    ],
    animationId: 'tayammum_strike_earth',
    animationLabelEn: 'Lowering gently to pat pure clean earth once with both open palms',
    animationLabelUr: 'جھک کر دونوں کھلی ہتھیلیاں پاک مٹی پر ایک بار مارنے کا عمل',
    references: [
      { book: 'Sahih al-Bukhari', reference: '338', grade: 'Sahih', noteEn: 'Prophet (ﷺ) struck the earth lightly with both palms once', noteUr: 'نبی کریم ﷺ نے دونوں ہتھیلیاں نرمی سے ایک بار زمین پر ماریں' },
      { book: 'Sahih al-Bukhari', reference: '343', grade: 'Sahih', noteEn: 'Stroked the earth with his hands once to demonstrate Tayammum', noteUr: 'تیمم سکھانے کے لیے ایک مرتبہ زمین پر ہاتھ مارنے کا عملی مظاہرہ' },
    ],
  },
  {
    id: 'tayammum-step-3-blow-dust',
    stepNumber: 3,
    sectionKey: 'tayammum-blow',
    sectionEn: 'Tayammum · Blow Excess Dust',
    sectionUr: 'تیمم · زائد مٹی جھاڑنا',
    titleEn: 'Lift Palms & Blow Off Excess Dust Lightly',
    titleUr: 'ہتھیلیاں اٹھا کر زائد مٹی ہلکی پھونک سے جھاڑنا',
    summaryEn:
      'Lift both hands from the ground and blow gently across the palms (or lightly shake them) so heavy dirt falls away, leaving only a light trace.',
    summaryUr:
      'دونوں ہاتھ زمین سے اٹھا کر ہتھیلیوں پر ہلکی پھونک ماریں یا ہلکا جھاڑ دیں تاکہ فالتو مٹی جھڑ جائے اور چہرے پر کیچڑ یا گرد نہ لگے۔',
    whatToDoEn: [
      'Hold palms near your mouth facing forward/upward and blow once gently over them (Bukhari 338).',
      'Lightly tap hands together or shake off loose grains if dusty.',
    ],
    whatToDoUr: [
      'ہتھیلیاں سامنے اٹھا کر ان پر نرمی سے پھونک ماریں (بخاری ۳۳۸)۔',
      'اگر زیادہ گرد ہو تو ہاتھوں کو ہلکا سا جھاڑ دیں۔',
    ],
    postureChecklist: [
      { en: 'Excess soil blown lightly off palms', ur: 'زائد مٹی ہلکی پھونک سے جھاڑ دی' },
    ],
    animationId: 'tayammum_blow_dust',
    animationLabelEn: 'Lifting palms to gently blow excess dust off before wiping face',
    animationLabelUr: 'ہتھیلیاں اٹھا کر زائد مٹی پھونک سے جھاڑنے کی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '338', grade: 'Sahih', noteEn: 'Wa nafakha feehima — then blew dust off both palms', noteUr: 'وَنَفَخَ فِيهِمَا — پھر دونوں ہتھیلیوں پر پھونک مار کر زائد مٹی جھاڑی' },
      { book: 'Sahih al-Bukhari', reference: '340', grade: 'Sahih', noteEn: 'Confirming blowing off excess dust', noteUr: 'زائد مٹی پھونک سے جھاڑنے کا ثبوت' },
    ],
  },
  {
    id: 'tayammum-step-4-wipe-face',
    stepNumber: 4,
    sectionKey: 'tayammum-face',
    sectionEn: 'Tayammum · Wipe Face',
    sectionUr: 'تیمم · چہرے کا مسح',
    titleEn: 'Wipe Both Palms Gently Over the Entire Face Once',
    titleUr: 'دونوں ہتھیلیاں پورے چہرے پر ایک بار پھیرنا',
    summaryEn:
      'Pass both lightly dusted palms smoothly over the entire face (from forehead to chin and ear to ear) once cleanly — identical in boundary to washing the face in Wuzu.',
    summaryUr:
      'دونوں ہاتھوں کی ہتھیلیوں کو پورے چہرے (پیشانی سے ٹھوڑی اور کان سے کان تک) پر ایک مرتبہ نرمی سے پھیریں۔',
    whatToDoEn: [
      'Start at the top of the forehead and sweep gently across cheeks, nose, eyes, and beard down to the chin.',
      'Ensure you cover the sides up to the ears without scrubbing roughly.',
      'Perform this sweep ONCE cleanly.',
    ],
    whatToDoUr: [
      'پیشانی کے بالوں سے شروع کر کے پورے چہرے، رخسار، ناک اور ٹھوڑی تک ہاتھ پھیریں۔',
      'دونوں اطراف کانوں تک مسح کریں۔',
      'یہ عمل صرف ایک بار انجام دیں۔',
    ],
    postureChecklist: [
      { en: 'Entire face wiped gently once with both palms', ur: 'دونوں ہتھیلیوں سے پورا چہرہ ایک بار مسح کیا' },
    ],
    animationId: 'tayammum_wipe_face',
    animationLabelEn: 'Both palms gliding smoothly from forehead to chin wiping the face once',
    animationLabelUr: 'دونوں ہتھیلیوں کو پیشانی سے ٹھوڑی تک پھیر کر چہرے کے مسح کا عمل',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Famsahoo bi-wujoohikum — wipe over your faces', noteUr: 'فَامْسَحُوا بِوُجُوهِكُمْ — پس اپنے چہروں کا مسح کرو' },
      { book: 'Sahih al-Bukhari', reference: '338', grade: 'Sahih', noteEn: 'Then passed both hands over his face and wrists/hands', noteUr: 'پھر دونوں ہاتھ اپنے چہرے اور کلائیوں سمیت ہتھیلیوں پر پھیرے' },
    ],
  },
  {
    id: 'tayammum-step-5-wipe-hands',
    stepNumber: 5,
    sectionKey: 'tayammum-hands',
    sectionEn: 'Tayammum · Wipe Hands',
    sectionUr: 'تیمم · ہاتھوں کا مسح',
    titleEn: 'Wipe the Back of Each Hand & Wrists',
    titleUr: 'دونوں ہاتھوں (کلائیوں تک) کا مسح کرنا',
    summaryEn:
      'After wiping the face, wipe the back of the right hand with the left palm and the back of the left hand with the right palm including wrists (per Sahih Bukhari 343). Also review the Hanafi 2-strike elbow view below.',
    summaryUr:
      'چہرے کے بعد بائیں ہاتھ کی ہتھیلی سے دائیں ہاتھ کی پشت اور کلائی پر، پھر دائیں ہتھیلی سے بائیں ہاتھ کی پشت و کلائی پر مسح کریں (صحیح بخاری ۳۴۳)؛ نیچے حنفی فقہی طریقہ بھی واضح کیا گیا ہے۔',
    whatToDoEn: [
      'Pass the inside of your left palm across the back of your right hand and fingers up to the wrist bone.',
      'Pass the inside of your right palm across the back of your left hand and fingers up to the wrist bone.',
      'Rub thumbs lightly and interlace fingers once so both palms and backs are covered cleanly.',
    ],
    whatToDoUr: [
      'بائیں ہتھیلی سے دائیں ہاتھ کی پشت، انگلیوں اور کلائی پر مسح کریں۔',
      'پھر دائیں ہتھیلی سے بائیں ہاتھ کی پشت، انگلیوں اور کلائی پر مسح کریں۔',
      'انگلیوں کا ہلکا خلال کر کے دونوں ہاتھوں کو مکمل کریں۔',
    ],
    postureChecklist: [
      { en: 'Back of right hand wiped by left palm', ur: 'دائیں ہاتھ کی پشت پر بائیں ہاتھ سے مسح کیا' },
      { en: 'Back of left hand wiped by right palm', ur: 'بائیں ہاتھ کی پشت پر دائیں ہاتھ سے مسح کیا' },
    ],
    animationId: 'tayammum_wipe_hands',
    animationLabelEn: 'Left palm wiping back of right hand/wrist, then right palm wiping back of left hand',
    animationLabelUr: 'بائیں ہتھیلی سے دائیں ہاتھ اور دائیں ہتھیلی سے بائیں ہاتھ کی پشت کے مسح کا عمل',
    methodVariants: {
      headingEn: 'Verified Prophetic Method vs Classical Fiqh Method',
      headingUr: 'صحیح بخاری کا مسنون طریقہ بمقابلہ فقہ حنفی کی تفصیل',
      items: [
        {
          badge: 'Primary Sahih Hadith (1 Strike · Hands/Wrists)',
          titleEn: 'Single Strike — Face & Both Hands (Kaffayn) up to Wrists',
          titleUr: 'ایک ضرب — چہرہ اور کلائیوں تک دونوں ہاتھ (کفّین)',
          detailEn:
            'In Sahih al-Bukhari 338 & 343 (Ammar ibn Yasir), the Prophet (ﷺ) struck once, blew dust off, and wiped face + back of hands/wrists only. Highlighted by Engineer Muhammad Ali Mirza & Ahl-e-Hadith / Hanbali scholars.',
          detailUr:
            'صحیح بخاری (۳۳۸، ۳۴۳) کے مطابق نبی ﷺ نے ایک ضرب لگا کر چہرہ اور ہتھیلیوں/کلائیوں تک ہاتھوں کا مسح فرمایا۔ انجینئر محمد علی مرزا اور محدثین اسی کو صحیح مرفوع طریقہ قرار دیتے ہیں۔',
          referenceEn: 'Sahih al-Bukhari 338, 343; Sahih Muslim 821',
          grade: 'Sahih',
        },
        {
          badge: 'Hanafi / Shafi‘i Fiqh Practice (2 Strikes · To Elbows)',
          titleEn: 'Second Strike — Wiping Forearms Including Elbows',
          titleUr: 'دوسری ضرب — کہنیوں سمیت بازوؤں کا مسح',
          detailEn:
            'Following companion narrations (Ibn ‘Umar RA & Qiyas on Quranic "Aydiyakum"), Hanafi & Shafi‘i manuals prescribe striking earth a 1st time for the face and a 2nd time for arms up to elbows.',
          detailUr:
            'فقہ حنفی و شافعی میں آثارِ صحابہؓ اور قرآنی لفظ "ایدیکم" کی رو سے پہلی ضرب سے چہرے اور دوسری ضرب سے کہنیوں سمیت بازوؤں کے مسح کا حکم دیا جاتا ہے۔',
          referenceEn: 'Al-Quran 5:6; Classical Fiqh Tradition',
          grade: 'Scholarly Note',
        },
      ],
    },
    references: [
      { book: 'Sahih al-Bukhari', reference: '343', grade: 'Sahih', noteEn: 'Wiped face and backs of his hands (Kaffayn)', noteUr: 'چہرے اور دونوں ہاتھوں کی پشت (کفّین) کا مسح فرمایا' },
      { book: 'Sahih al-Bukhari', reference: '338', grade: 'Sahih', noteEn: 'Prophetic demonstration to Ammar ibn Yasir (RA)', noteUr: 'حضرت عمار بن یاسرؓ کو سکھایا گیا نبوی طریقہ' },
      { book: 'Sahih Muslim', reference: '822', grade: 'Sahih', noteEn: 'Prophet (ﷺ) wiped face and hands by touching a wall', noteUr: 'نبی کریم ﷺ نے دیوار پر ہاتھ مار کر چہرے اور ہاتھوں کا مسح فرمایا' },
    ],
  },
  {
    id: 'tayammum-step-6-complete-stand',
    stepNumber: 6,
    sectionKey: 'tayammum-ready',
    sectionEn: 'Tayammum · Readiness',
    sectionUr: 'تیمم · تکمیل و نماز',
    titleEn: 'Tayammum Complete — Ready for Salah',
    titleUr: 'تیمم مکمل — اب نماز ادا کر سکتے ہیں',
    summaryEn:
      'Once face and hands are wiped, you are purified and ready for Fard/Nafl prayer, Quran recitation, and Tawaf until either a nullifier occurs or safe water becomes available.',
    summaryUr:
      'چہرے اور ہاتھوں کے مسح کے بعد آپ نماز، تلاوت اور عبادات کے لیے پاک ہو گئے؛ جب تک وضو نہ ٹوٹے یا پانی محفوظ طریقے سے میسر نہ آئے، یہی تیمم برقرار رہتا ہے۔',
    whatToDoEn: [
      'Recite the same Shahadah/dua after purification if you wish.',
      'According to the strongest Sahih evidence (e.g., Abu Dharr’s Hadith / Bukhari 344–348), clean earth remains a purifier just like water until water is found — even across multiple prayers according to Hanafi & research scholars (while Shafi‘i jurists renew Tayammum per Fard prayer).',
      'If water is found BEFORE prayer starts, perform Wuzu; if found AFTER finishing prayer, you do NOT repeat the prayer.',
    ],
    whatToDoUr: [
      'تیمم کے بعد آپ نماز اور دیگر عبادات ادا کر سکتے ہیں۔',
      'تحقیقی و حنفی موقف کے مطابق جب تک پانی نہ ملے یا تیمم نہ ٹوٹے، ایک تیمم سے متعدد نمازیں پڑھی جا سکتی ہیں (جبکہ فقہ شافعی میں ہر فرض نماز کے لیے نیا تیمم کیا جاتا ہے)۔',
      'اگر نماز شروع کرنے سے پہلے پانی مل جائے تو وضو کریں؛ لیکن اگر نماز پڑھ لینے کے بعد پانی ملے تو نماز دہرانا ضروری نہیں۔',
    ],
    postureChecklist: [
      { en: 'Purification via Tayammum ready for Salah', ur: 'تیمم سے طہارت مکمل اور نماز کے لیے تیار' },
    ],
    animationId: 'tayammum_finish_stand',
    animationLabelEn: 'Rising cleanly to poised standing posture purified and ready for Salah',
    animationLabelUr: 'تیمم مکمل ہونے کے بعد نماز کے لیے پُرسکون کھڑے ہونے کی کیفیت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '344', grade: 'Sahih', noteEn: 'Prophet (ﷺ) gave water to a traveler to take Ghusl after prayer by Tayammum', noteUr: 'تیمم سے نماز پڑھنے کے بعد پانی ملنے پر مسافر کو غسل کی ہدایت' },
      { book: 'Sahih al-Bukhari', reference: '347', grade: 'Sahih', noteEn: 'Discussion on Tayammum sufficing in absence of water even in Janabah', noteUr: 'پانی نہ ملنے پر جنابت کی حالت میں بھی تیمم کافی ہونے کا بیان' },
    ],
  },
  {
    id: 'tayammum-step-7-nullifiers-mistakes',
    stepNumber: 7,
    sectionKey: 'tayammum-cautions',
    sectionEn: 'Tayammum · Nullifiers & Mistakes',
    sectionUr: 'تیمم · نواقض اور عام غلطیاں',
    titleEn: 'What Breaks Tayammum & Mistakes to Avoid',
    titleUr: 'تیمم توڑنے والی چیزیں اور عام غلطیاں',
    summaryEn:
      'Learn what nullifies Tayammum (everything that breaks Wuzu + water becoming available/safe) and avoid typical misconceptions.',
    summaryUr:
      'وہ تمام امور جو وضو توڑتے ہیں اور پانی کا دستیاب یا قابلِ استعمال ہو جانا تیمم کو ختم کر دیتا ہے؛ مزید عام غلطیوں سے بچیں۔',
    whatToDoEn: [
      'Everything that nullifies Wuzu nullifies Tayammum (and major Janabah breaks Tayammum for Ghusl).',
      'Whenever clean water becomes available and safe for use, Tayammum ends automatically — perform Wuzu or Ghusl before the next prayer.',
      'Common Mistake 1: Doing Tayammum merely out of laziness or mild cold weather when warm/safe water can easily be arranged.',
      'Common Mistake 2: Rubbing clean dust up onto the face violently, or striking non-earthen painted/plastic surfaces with zero dust.',
    ],
    whatToDoUr: [
      'ہر وہ چیز جو وضو کو توڑتی ہے وہ تیمم کو بھی توڑ دیتی ہے۔',
      'جیسے ہی پاک پانی میسر اور قابلِ استعمال ہو جائے، تیمم ٹوٹ جاتا ہے — اگلی نماز کے لیے وضو یا غسل ضروری ہوگا۔',
      'غلطی ۱: گرم پانی کا انتظام ممکن ہونے کے باوجود محض سستی یا معمولی سردی کی وجہ سے تیمم کر لینا درست نہیں۔',
      'غلطی ۲: مٹی کے بجائے پلاسٹک یا پینٹ کی بالکل صاف سطح پر بغیر گرد کے ہاتھ مارنا یا پورے جسم پر مٹی ملنا۔',
    ],
    postureChecklist: [
      { en: 'Used only for valid absence or harm of water', ur: 'صرف حقیقی عذر یا پانی نہ ہونے پر تیمم کیا' },
      { en: 'Renewed with Wuzu as soon as water is safe/available', ur: 'پانی ملتے ہی وضو یا غسل کا التزام' },
    ],
    animationId: 'tayammum_mistakes',
    animationLabelEn: 'Calm instructional pose reviewing Tayammum limits & nullifiers',
    animationLabelUr: 'تیمم کے نواقض اور احتیاطوں کے ساتھ اختتامی کیفیت',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Allah does not intend hardship for you, rather He intends to purify you', noteUr: 'اللہ تم پر تنگی نہیں چاہتا بلکہ تمہیں پاک کرنا چاہتا ہے' },
      { book: 'Sunan Ibn Majah', reference: '572', grade: 'Hasan', noteEn: 'Real risk of harm/illness permits Tayammum; laziness does not', noteUr: 'حقیقی مرض یا نقصان کے اندیشے میں تیمم جائز ہے، محض سستی میں نہیں' },
      { book: 'Sahih al-Bukhari', reference: '338', grade: 'Sahih', noteEn: 'Correct minimal Prophetic form vs rolling in dust', noteUr: 'مٹی میں لوٹ پوٹ ہونے کے بجائے مختصر مسنون طریقہ' },
    ],
  },
];
