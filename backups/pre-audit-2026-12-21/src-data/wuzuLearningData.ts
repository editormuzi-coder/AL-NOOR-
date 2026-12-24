import type { ExtendedSalahStep } from './extraNamazTypes';

export const WUZU_STEPS: ExtendedSalahStep[] = [
  {
    id: 'wuzu-step-1-niyyah-bismillah',
    stepNumber: 1,
    sectionKey: 'wuzu-prep',
    sectionEn: 'Wuzu · Preparation',
    sectionUr: 'وضو · تیاری',
    titleEn: 'Heart Intention (Niyyah) & Saying Bismillah',
    titleUr: 'دل کی نیت اور بسم اللہ پڑھنا',
    summaryEn:
      'Form the sincere intention (Niyyah) in your heart to purify yourself for Allah, and begin by saying "Bismillah" before washing your limbs.',
    summaryUr:
      'اللہ کی رضا اور نماز کی پاکی کے لیے دل میں وضو کی نیت کریں اور اعضاء دھونے سے پہلے "بِسْمِ اللّٰهِ" پڑھ کر آغاز کریں۔',
    whatToDoEn: [
      'Ensure clean, pure water (Mutlaq water — unaffected in color, taste, or smell by impurity) is ready.',
      'Make the intention silently in your heart for Wuzu — there is no prescribed verbal Niyyah formula from the Prophet (ﷺ).',
      'Say "Bismillah" (In the name of Allah) softly before washing your hands.',
      'Use water moderately without waste (Israf), even beside flowing water.',
    ],
    whatToDoUr: [
      'صاف اور پاک پانی (مطلق پانی جس کا رنگ، بو یا ذائقہ ناپاکی سے نہ بدلا ہو) تیار رکھیں۔',
      'دل میں وضو کی خالص نیت کریں — زبان سے نیت کے مخصوص الفاظ دہرانا سنت سے ثابت نہیں۔',
      'ہاتھ دھونے سے پہلے نرمی سے "بِسْمِ اللّٰهِ" کہیں۔',
      'پانی اعتدال سے استعمال کریں اور بلاوجہ اسراف سے بچیں۔',
    ],
    postureChecklist: [
      { en: 'Heart intention formed silently', ur: 'دل میں خالص نیت کر لی' },
      { en: 'Bismillah recited before starting', ur: 'شروع میں بسم اللہ پڑھ لی' },
    ],
    animationId: 'wuzu_niyyah_bismillah',
    animationLabelEn: 'Calm upright posture preparing for Wuzu with heart Niyyah & Bismillah',
    animationLabelUr: 'دل کی نیت اور بسم اللہ کے ساتھ وضو کے آغاز کی پُرسکون کیفیت',
    supplicationCards: [
      {
        id: 'wuzu-bismillah',
        labelEn: 'Opening Bismillah (Recommended Sunnah / Obligatory per some Hadith)',
        labelUr: 'وضو کے آغاز کی بسم اللہ',
        arabic: 'بِسْمِ اللّٰهِ',
        transliteration: 'Bismillah',
        translationEn: 'In the name of Allah.',
        translationUr: 'اللہ کے نام سے (آغاز کرتا ہوں)۔',
        reference: {
          book: 'Sunan Abi Dawud',
          reference: '101 (also Ibn Majah 398–399)',
          grade: 'Sahih',
          noteEn: 'If forgotten at the start and remembered mid-Wuzu, recite it immediately.',
          noteUr: 'اگر شروع میں بھول جائیں اور درمیان میں یاد آ جائے تو فوراً پڑھ لیں۔',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1', grade: 'Sahih', noteEn: 'Actions are judged by intentions', noteUr: 'اعمال کا دارومدار نیتوں پر ہے' },
      { book: 'Sunan Abi Dawud', reference: '101', grade: 'Sahih', noteEn: 'No Wuzu without mentioning Allah’s Name', noteUr: 'اللہ کا نام لیے بغیر وضو مکمل نہیں ہوتا' },
      { book: 'Sunan Ibn Majah', reference: '399', grade: 'Sahih', noteEn: 'Supporting narration on Bismillah', noteUr: 'وضو کے آغاز میں بسم اللہ پڑھنے کی تائیدی حدیث' },
    ],
    scholarlyNoteEn:
      'Engineer Muhammad Ali Mirza & Hadith scholars highlight Abu Dawud 101 & Ibn Majah 398–399 regarding saying Bismillah at the start of Wuzu; classical Hanafi/Shafi‘i/Maliki manuals treat it as Sunnah Mu’akkadah while Hanbali scholars regard it as obligatory when remembered.',
    scholarlyNoteUr:
      'انجینئر محمد علی مرزا اور محدثین سنن ابی داود (۱۰۱) اور ابن ماجہ (۳۹۸–۳۹۹) کے تحت وضو سے پہلے بسم اللہ کی اہمیت بیان کرتے ہیں؛ حنفی و شافعی فقہ میں یہ سنتِ مؤکدہ جبکہ حنبلی موقف میں یاد رہنے پر واجب ہے۔',
    cautionEn: 'Avoid pronouncing a fixed Arabic/Urdu Niyyah formula aloud; Niyyah resides purely in the heart.',
    cautionUr: 'زبان سے مخصوص نیت کے الفاظ بول کر پڑھنے سے گریز کریں؛ نیت دل کے ارادے کا نام ہے۔',
  },
  {
    id: 'wuzu-step-2-wash-hands',
    stepNumber: 2,
    sectionKey: 'wuzu-hands',
    sectionEn: 'Wuzu · Hands',
    sectionUr: 'وضو · ہاتھ دھونا',
    titleEn: 'Wash Both Hands up to the Wrists (3 Times)',
    titleUr: 'کلائیوں تک دونوں ہاتھ تین بار دھونا',
    summaryEn:
      'Pour water over both hands and wash them thoroughly up to and including the wrists three times, interlacing the fingers (Khilal).',
    summaryUr:
      'دونوں ہاتھوں کو کلائیوں سمیت تین مرتبہ اچھی طرح دھوئیں اور انگلیوں کے درمیان خلال کریں۔',
    whatToDoEn: [
      'Wash both palms, backs of hands, and wrist joints three times (Sunnah before touching the water container if using a vessel).',
      'If waking from sleep, washing both hands three times before dipping them into any shared vessel is explicitly required.',
      'Interlace the fingers of one hand with the other (Khilal) so water reaches between every finger and under rings.',
    ],
    whatToDoUr: [
      'دونوں ہاتھ ہتھیلیوں، پشت اور کلائیوں سمیت تین بار دھوئیں (خاص طور پر برتن میں ہاتھ ڈالنے سے پہلے)۔',
      'نیند سے جاگنے کے بعد کسی برتن میں ہاتھ ڈالنے سے پہلے تین بار ہاتھ دھونا لازمی حکم ہے۔',
      'ایک ہاتھ کی انگلیاں دوسرے ہاتھ کی انگلیوں میں ڈال کر خلال کریں اور انگوٹھی یا گھڑی کے نیچے پانی پہنچائیں۔',
    ],
    postureChecklist: [
      { en: 'Both palms & wrists washed 3 times', ur: 'ہتھیلیاں اور کلائیاں ۳ بار دھوئیں' },
      { en: 'Water reached between fingers', ur: 'انگلیوں کے درمیان خلال کیا' },
    ],
    animationId: 'wuzu_wash_hands',
    animationLabelEn: 'Both hands brought over basin, washing palms, wrists & interlacing fingers 3x',
    animationLabelUr: 'بیسن کے اوپر دونوں ہاتھ، کلائیاں اور انگلیوں کا خلال دھونے کا عمل',
    references: [
      { book: 'Sahih al-Bukhari', reference: '159', grade: 'Sahih', noteEn: 'Uthman (RA) demonstrated washing hands thrice first', noteUr: 'حضرت عثمانؓ نے وضو کی ابتدا میں تین بار ہاتھ دھو کر دکھائے' },
      { book: 'Sahih al-Bukhari', reference: '162', grade: 'Sahih', noteEn: 'When waking from sleep wash hands thrice before dipping in utensil', noteUr: 'نیند سے جاگنے پر برتن میں ہاتھ ڈالنے سے پہلے تین بار دھونے کا حکم' },
      { book: 'Sahih Muslim', reference: '643', grade: 'Sahih', noteEn: 'Washing hands thrice upon waking', noteUr: 'نیند سے بیدار ہونے پر تین مرتبہ ہاتھ دھونا' },
    ],
    cautionEn: 'Do not neglect the wrist bone or leave water-tight rings/watches dry underneath.',
    cautionUr: 'کلائی کے جوڑ یا انگوٹھی/گھڑی کے نیچے کی جگہ خشک نہ چھوڑیں۔',
  },
  {
    id: 'wuzu-step-3-rinse-mouth',
    stepNumber: 3,
    sectionKey: 'wuzu-mouth',
    sectionEn: 'Wuzu · Mouth',
    sectionUr: 'وضو · کلی کرنا',
    titleEn: 'Rinse the Mouth Thoroughly — Madmadah (3 Times)',
    titleUr: 'تین بار اچھی طرح کلی کرنا (مضمضہ)',
    summaryEn:
      'Take clean water with your right hand, swirl it thoroughly inside your mouth to clean teeth and gums, and spit it out — three times.',
    summaryUr:
      'دائیں ہاتھ سے منہ میں پانی لے کر اچھی طرح گھمائیں تاکہ دانت اور پورا منہ صاف ہو جائے، پھر کلی باہر ڈال دیں — تین مرتبہ۔',
    whatToDoEn: [
      'Use your right palm to scoop water to your mouth.',
      'Swish the water firmly across cheeks, gums, and teeth (gargling/deep rinsing when NOT fasting).',
      'Repeat 3 times. Using a Miswak beforehand is strongly recommended when feasible.',
      'You may use one handful for both mouth and nose together (as in Bukhari 186) OR rinse mouth 3x and nose 3x separately — both are proven Sunnah.',
    ],
    whatToDoUr: [
      'دائیں ہاتھ کی چلو سے منہ میں پانی لیں۔',
      'منہ کے اندر پانی اچھی طرح گھمائیں (اور اگر روزہ نہ ہو تو غرغرہ بھی کریں)۔',
      'یہ عمل ۳ مرتبہ دہرائیں؛ اس سے پہلے مسواک کرنا مسنون و مستحب ہے۔',
      'ایک ہی چلو سے منہ اور ناک دونوں میں پانی ڈالنا (بخاری ۱۸۶) یا الگ الگ تین بار کلی اور تین بار ناک صاف کرنا — دونوں طریقے سنت سے ثابت ہیں۔',
    ],
    postureChecklist: [
      { en: 'Right hand brought water to mouth 3x', ur: 'دائیں ہاتھ سے ۳ بار کلی کی' },
      { en: 'Gentle rinsing if fasting', ur: 'روزے کی حالت میں غرغرہ نہیں کیا' },
    ],
    animationId: 'wuzu_rinse_mouth',
    animationLabelEn: 'Right palm lifting water to rinse the mouth gently 3 times',
    animationLabelUr: 'دائیں ہاتھ سے منہ میں پانی لے کر تین بار کلی کرنے کا عمل',
    references: [
      { book: 'Sahih al-Bukhari', reference: '159', grade: 'Sahih', noteEn: 'Rinsing mouth & nose in Prophetic Wuzu', noteUr: 'مسنون وضو میں کلی کرنا اور ناک میں پانی ڈالنا' },
      { book: 'Sahih al-Bukhari', reference: '186', grade: 'Sahih', noteEn: 'Mouth & nose rinsed with three handfuls together', noteUr: 'تین چلو پانی سے ایک ساتھ کلی اور ناک صاف کرنے کا بیان' },
    ],
    cautionEn: 'If fasting, avoid deep gargling so water does not slip down the throat.',
    cautionUr: 'روزے کی حالت میں غرغرہ کرنے سے گریز کریں تاکہ پانی حلق میں نہ چلا جائے۔',
  },
  {
    id: 'wuzu-step-4-rinse-nose',
    stepNumber: 4,
    sectionKey: 'wuzu-nose',
    sectionEn: 'Wuzu · Nose',
    sectionUr: 'وضو · ناک میں پانی ڈالنا',
    titleEn: 'Sniff Water into Nose & Blow Out with Left Hand (3 Times)',
    titleUr: 'ناک میں پانی چڑھانا اور بائیں ہاتھ سے صاف کرنا (۳ بار)',
    summaryEn:
      'Gently draw water into the soft lower nostrils with the right hand (Istinshaq) and blow it clean using the left hand (Istinthar) three times.',
    summaryUr:
      'دائیں ہاتھ سے ناک کے نرم بانسے تک پانی چڑھائیں (استنشاق) اور بائیں ہاتھ سے ناک صاف کریں (استنثار) — تین مرتبہ۔',
    whatToDoEn: [
      'Cup water in your right palm and gently inhale it into the front soft area of the nostrils.',
      'Place your left hand over your nostrils and blow out the water cleanly three times.',
      'If fasting, only moisten the outer entrance gently rather than inhaling deeply.',
    ],
    whatToDoUr: [
      'دائیں ہاتھ میں پانی لے کر نرمی سے ناک کے نرم حصے تک سانس کے ساتھ کھینچیں۔',
      'بائیں ہاتھ سے ناک پکڑ کر پانی اور میل باہر نکال کر صاف کریں — تین مرتبہ۔',
      'روزے کی حالت میں اوپر زور سے پانی کھینچنے کے بجائے نرمی سے تر کریں۔',
    ],
    postureChecklist: [
      { en: 'Right hand brings water to nostrils', ur: 'دائیں ہاتھ سے ناک میں پانی چڑھایا' },
      { en: 'Left hand clears nose gently 3x', ur: 'بائیں ہاتھ سے ۳ بار ناک جھاڑی' },
    ],
    animationId: 'wuzu_rinse_nose',
    animationLabelEn: 'Right palm gently bringing water to nostrils followed by left hand clearing',
    animationLabelUr: 'دائیں ہاتھ سے ناک میں پانی ڈالنے اور بائیں ہاتھ سے صاف کرنے کی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '162', grade: 'Sahih', noteEn: 'Whoever performs ablution should put water in his nose and blow it out', noteUr: 'جو شخص وضو کرے وہ ناک میں پانی چڑھا کر صاف کرے' },
      { book: 'Sunan an-Nasa\'i', reference: '102', grade: 'Hasan Sahih', noteEn: 'Rinsing mouth & nose in Prophetic Wuzu', noteUr: 'نبوی وضو میں مضمضہ اور استنشاق کا طریقہ' },
    ],
  },
  {
    id: 'wuzu-step-5-wash-face',
    stepNumber: 5,
    sectionKey: 'wuzu-face',
    sectionEn: 'Wuzu · Face',
    sectionUr: 'وضو · چہرہ دھونا (فرض)',
    titleEn: 'Wash the Entire Face Three Times (Fard Boundary)',
    titleUr: 'پورا چہرہ تین بار دھونا (فرض رکن)',
    summaryEn:
      'Wash the entire face from the hairline at the forehead down to the bottom of the chin, and horizontally from ear to ear (Fard once, Sunnah three times).',
    summaryUr:
      'پیشانی کے بال اگنے کی جگہ سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک پورا چہرہ دھوئیں (۱ بار فرض، ۳ بار سنت)۔',
    whatToDoEn: [
      'Cup water in both hands and splash/rub water evenly across the entire face 3 times.',
      'Ensure corners of the eyes (near nose bridge), under the eyebrows, sides of nose, and upper lip are reached without slapping forcefully.',
      'If you have a thick beard, scoop a small handful of water under the chin and run wet fingers through it (Khilal of the beard — Sunan Abi Dawud 145).',
    ],
    whatToDoUr: [
      'دونوں ہاتھوں میں پانی لے کر پورے چہرے پر نرمی سے بہائیں اور پھیریں (تین مرتبہ)۔',
      'آنکھوں کے کونے، بھنوؤں کے نیچے، ناک کے اطراف اور ہونٹوں تک پانی پہنچائیں، منہ پر زور سے پانی نہ ماریں۔',
      'اگر گھنی داڑھی ہو تو ایک چلو پانی ٹھوڑی کے نیچے سے لے کر انگلیوں سے داڑھی کا خلال کریں (ابو داود ۱۴۵)۔',
    ],
    postureChecklist: [
      { en: 'Hairline to chin & ear-to-ear covered', ur: 'پیشانی سے ٹھوڑی اور کان سے کان تک دھویا' },
      { en: 'Eye corners & beard wet cleanly', ur: 'آنکھوں کے کونے اور داڑھی کا خلال کیا' },
    ],
    animationId: 'wuzu_wash_face',
    animationLabelEn: 'Both cupped palms lifting water and washing evenly across entire face 3x',
    animationLabelUr: 'دونوں ہاتھوں سے پورا چہرہ پیشانی سے ٹھوڑی اور کانوں تک دھونے کا مظاہرہ',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Fagh-siloo wujoohakum — wash your faces', noteUr: 'فَاغْسِلُوا وُجُوهَكُمْ — پس اپنے چہرے دھو لو' },
      { book: 'Sahih al-Bukhari', reference: '159', grade: 'Sahih', noteEn: 'Washed his face three times', noteUr: 'آپ ﷺ نے اپنا چہرہ مبارک تین مرتبہ دھویا' },
      { book: 'Sunan Abi Dawud', reference: '145', grade: 'Sahih', noteEn: 'Running wet fingers upward under the beard (Khilal)', noteUr: 'ٹھوڑی کے نیچے سے گیلی انگلیوں کے ساتھ داڑھی کا خلال کرنا' },
    ],
    cautionEn: 'A single dry patch beside the earlobe or eye corner invalidates Wuzu.',
    cautionUr: 'کان کے قریب یا آنکھ کے کونے میں ذرا سی بھی خشک جگہ رہ جائے تو وضو مکمل نہیں ہوتا۔',
  },
  {
    id: 'wuzu-step-6-wash-arms',
    stepNumber: 6,
    sectionKey: 'wuzu-arms',
    sectionEn: 'Wuzu · Arms',
    sectionUr: 'وضو · کہنیوں سمیت بازو دھونا (فرض)',
    titleEn: 'Wash Right Arm then Left Arm Including Elbows (3 Times)',
    titleUr: 'دایاں پھر بایاں بازو کہنیوں سمیت تین بار دھونا (فرض)',
    summaryEn:
      'Start with the right arm, washing completely from the fingertips up to and well beyond the elbow joint three times; then repeat identically on the left arm.',
    summaryUr:
      'پہلے دایاں بازو انگلیوں کے پوروں سے لے کر کہنیوں سمیت اوپر تک تین مرتبہ دھوئیں، پھر اسی طرح بایاں بازو تین بار دھوئیں۔',
    whatToDoEn: [
      'Always begin with the right limb, as the Prophet (ﷺ) loved starting with the right in purification.',
      'Roll sleeves comfortably above the elbows so water washes the elbow bone and hollow completely (do not skip fingertips — wash from fingertips up past the elbow).',
      'Repeat 3 times on the right forearm + elbow, then 3 times on the left forearm + elbow.',
    ],
    whatToDoUr: [
      'ہمیشہ دائیں بازو سے ابتداء کریں، نبی کریم ﷺ طہارت میں دائیں جانب سے شروع کرنا پسند فرماتے تھے۔',
      'آستینیں کہنیوں سے اوپر چڑھائیں اور انگلیوں کے سِروں سے لے کر کہنی کے پچھلے حصے سمیت پورا بازو دھوئیں۔',
      'پہلے دایاں بازو ۳ بار دھوئیں، پھر بایاں بازو کہنی سمیت ۳ بار دھوئیں۔',
    ],
    postureChecklist: [
      { en: 'Right arm washed first (3x)', ur: 'پہلے دایاں بازو ۳ بار دھویا' },
      { en: 'Left arm washed next (3x)', ur: 'پھر بایاں بازو ۳ بار دھویا' },
      { en: 'Both elbows fully included', ur: 'دونوں کہنیاں پوری طرح دھولی گئیں' },
    ],
    animationId: 'wuzu_wash_arms',
    animationLabelEn: 'Right forearm then left forearm washed smoothly from fingertips past the elbows',
    animationLabelUr: 'پہلے دایاں پھر بایاں بازو انگلیوں سے کہنی سمیت دھونے کا عمل',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Wa aydiyakum ilal-marafiq — your hands and arms up to/including the elbows', noteUr: 'وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ — اور اپنے ہاتھ کہنیوں سمیت دھو لو' },
      { book: 'Sahih al-Bukhari', reference: '164', grade: 'Sahih', noteEn: 'Washed right then left forearm up to elbows 3x', noteUr: 'پہلے دایاں اور پھر بایاں بازو کہنیوں تک تین بار دھویا' },
      { book: 'Sahih al-Bukhari', reference: '186', grade: 'Sahih', noteEn: 'Sunnah allows 2x or 3x, 1x fulfills Fard', noteUr: 'سنت میں دو یا تین بار دھونا ثابت ہے، اور ایک بار سے فرض ادا ہو جاتا ہے' },
    ],
    cautionEn: 'Watch out for dry patches underneath the bent elbow point or tight shirt cuffs.',
    cautionUr: 'تنگ آستین یا مڑی ہوئی کہنی کے نیچے خشک جگہ رہ جانے سے بچیں۔',
  },
  {
    id: 'wuzu-step-7-masah-head-ears',
    stepNumber: 7,
    sectionKey: 'wuzu-head',
    sectionEn: 'Wuzu · Head & Ears',
    sectionUr: 'وضو · سر اور کانوں کا مسح (فرض)',
    titleEn: 'Wipe (Masah) the Entire Head & Ears Once',
    titleUr: 'پورے سر اور کانوں کا ایک بار مسح کرنا',
    summaryEn:
      'Lightly wet your hands (without dripping streams), wipe smoothly over the entire head from front hairline back to the nape and return forward to the hairline ONCE, then wipe inside and behind both ears.',
    summaryUr:
      'گیلے ہاتھوں سے ایک مرتبہ پیشانی کے بالوں سے گُدی (گردن کی جڑ) تک ہاتھ لے جا کر واپس پیشانی تک لائیں، پھر اسی تری سے شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے پیچھے مسح کریں۔',
    whatToDoEn: [
      'Wet both palms cleanly with water (do NOT pour water over the head).',
      'Place fingertips at the front hairline, glide smoothly backward to the nape of the neck, and slide forward back to where you began — ALL as ONE wipe (Bukhari 185–186).',
      'Without taking fresh water, insert index fingers gently into ear folds/concha and sweep thumbs behind both ears (Abu Dawud 135).',
    ],
    whatToDoUr: [
      'ہاتھوں کو ہلکا گیلا کریں (سر پر پانی بہانا نہیں ہے)۔',
      'دونوں ہاتھ پیشانی کے بالوں کی ابتدا پر رکھ کر پیچھے گُدی تک لے جائیں اور وہیں سے واپس آگے تک لے آئیں — یہ پورا عمل ایک بار ہے (بخاری ۱۸۵–۱۸۶)۔',
      'اسی نمی سے دونوں شہادت کی انگلیاں کانوں کے اندرونی حصوں میں اور انگوٹھے کانوں کے بیرونی پچھلے حصے پر پھیر لیں (ابو داود ۱۳۵)۔',
    ],
    postureChecklist: [
      { en: 'Head wiped front → nape → front (1x)', ur: 'سر کا مسح آگے سے پیچھے اور واپس آگے (۱ بار)' },
      { en: 'Inside & back of ears wiped with fingers & thumbs', ur: 'شہادت کی انگلیوں سے اندر اور انگوٹھوں سے کانوں کے پیچھے مسح' },
    ],
    animationId: 'wuzu_masah_head_ears',
    animationLabelEn: 'Wet palms gliding forehead → nape → forehead once, followed by ear wiping',
    animationLabelUr: 'پیشانی سے گُدی تک اور واپس پیشانی تک ایک بار سر کا مسح اور کانوں کا مسح',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Wamsahoo bi-ru’oosikum — and wipe over your heads', noteUr: 'وَامْسَحُوا بِرُءُوسِكُمْ — اور اپنے سروں کا مسح کرو' },
      { book: 'Sahih al-Bukhari', reference: '185', grade: 'Sahih', noteEn: 'Passed wet hands front to nape and returned once', noteUr: 'گیلے ہاتھ پیشانی سے گُدی تک لے جا کر واپس لائے (ایک بار)' },
      { book: 'Sunan Abi Dawud', reference: '135', grade: 'Hasan Sahih', noteEn: 'Index fingers inside ears, thumbs behind ears', noteUr: 'شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے پیچھے مسح کیا' },
    ],
    scholarlyNoteEn:
      'Honest Scholarly Note: Authentic Bukhari/Muslim descriptions & Engineer Muhammad Ali Mirza emphasize wiping the FULL head front-to-back-to-front once (plus ears per Sunan). Hanafi fiqh regards wiping at least 1/4 of the head as the minimum Fard validity while still treating full-head wiping as Sunnah. Note: Wiping the neck itself (gardana ka masah) has no verified Sahih Sunnah basis.',
    scholarlyNoteUr:
      'علمی وضاحت: صحیح بخاری و مسلم اور انجینئر محمد علی مرزا کے مطابق پورے سر کا ایک بار مسح (آگے سے گُدی اور واپس) اور کانوں کا مسح مسنون ہے؛ فقہ حنفی میں کم از کم چوتھائی سر فرض جبکہ پورے سر کا مسح سنت ہے۔ یاد رہے کہ گردن کے الگ مسح کی کوئی صحیح مرفوع حدیث ثابت نہیں۔',
    cautionEn: 'Masah of the head & ears is performed ONCE — not 3 times.',
    cautionUr: 'سر اور کانوں کا مسح صرف ایک بار کیا جاتا ہے، تین بار نہیں۔',
  },
  {
    id: 'wuzu-step-8-wash-feet',
    stepNumber: 8,
    sectionKey: 'wuzu-feet',
    sectionEn: 'Wuzu · Feet',
    sectionUr: 'وضو · پاؤں دھونا (فرض)',
    titleEn: 'Wash Right Foot then Left Foot Including Ankles (3 Times)',
    titleUr: 'دایاں پھر بایاں پاؤں ٹخنوں سمیت تین بار دھونا (فرض)',
    summaryEn:
      'Wash the right foot completely up to and above both ankle bones three times, running your left little finger between the toes (Khilal), then wash the left foot three times.',
    summaryUr:
      'پہلے دایاں پاؤں ٹخنوں سمیت تین بار دھوئیں اور بائیں ہاتھ کی چھوٹی انگلی سے پاؤں کی انگلیوں کے درمیان خلال کریں، پھر بایاں پاؤں ٹخنوں سمیت تین بار دھوئیں۔',
    whatToDoEn: [
      'Wash the right foot first, ensuring water covers toes, soles, back of foot, heels, and both ankle bones (3 times).',
      'Pass your little finger thoroughly between all toes (Sunan Abi Dawud 148).',
      'Repeat thoroughly on the left foot 3 times, checking the back of the heel carefully ("Woe to the heels from the Fire" — Bukhari 165).',
    ],
    whatToDoUr: [
      'پہلے دایاں پاؤں انگلیوں، تلووں، ایڑی اور دونوں ٹخنوں کے اوپر تک تین بار اچھی طرح دھوئیں۔',
      'بائیں ہاتھ کی چھنگلی (چھوٹی انگلی) سے پاؤں کی انگلیوں کے درمیان خلال کریں (ابو داود ۱۴۸)۔',
      'پھر بایاں پاؤں ٹخنوں سمیت ۳ بار دھوئیں، اور خاص طور پر ایڑیوں کو خشک نہ رہنے دیں (بخاری ۱۶۵)۔',
    ],
    postureChecklist: [
      { en: 'Right foot & ankle washed 3x + toe Khilal', ur: 'دایاں پاؤں ٹخنے سمیت ۳ بار + انگلیوں کا خلال' },
      { en: 'Left foot, ankle & heel washed cleanly 3x', ur: 'بایاں پاؤں، ٹخنہ اور ایڑی اچھی طرح ۳ بار دھوئی' },
    ],
    animationId: 'wuzu_wash_feet',
    animationLabelEn: 'Washing right foot then left foot up to the ankles with little-finger toe Khilal',
    animationLabelUr: 'پہلے دایاں پھر بایاں پاؤں ٹخنوں سمیت دھونے اور انگلیوں کے خلال کا عمل',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Wa arjulakum ilal-ka‘bayn — and your feet up to/including the ankles', noteUr: 'وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ — اور اپنے پاؤں ٹخنوں سمیت دھو لو' },
      { book: 'Sahih al-Bukhari', reference: '165', grade: 'Sahih', noteEn: 'Strict warning against leaving heels dry', noteUr: 'ایڑیوں کو خشک چھوڑ دینے پر سخت وعید کا بیان' },
      { book: 'Sunan Abi Dawud', reference: '148', grade: 'Sahih', noteEn: 'Passing little finger between toes (Khilal)', noteUr: 'چھوٹی انگلی سے پاؤں کی انگلیوں کے درمیان خلال کرنا' },
    ],
    cautionEn: 'Never quickly kick/wet the front of your foot leaving the heel or outer ankle dry.',
    cautionUr: 'جلدی میں صرف پنجوں پر پانی ڈال کر ایڑی یا ٹخنے خشک ہرگز نہ چھوڑیں۔',
  },
  {
    id: 'wuzu-step-9-post-dua',
    stepNumber: 9,
    sectionKey: 'wuzu-adhkar',
    sectionEn: 'Wuzu · Completion Dua',
    sectionUr: 'وضو · بعد کی مسنون دعا',
    titleEn: 'Recite the Shahadah & Supplication After Wuzu',
    titleUr: 'وضو کے بعد کلمہ شہادت اور مسنون دعا پڑھنا',
    summaryEn:
      'Immediately upon finishing Wuzu, face comfortably and recite the verified Shahadah from Sahih Muslim (and optionally add the Tirmidhi supplication), then offer 2 Rak‘ahs Tahiyyat-ul-Wuzu when able.',
    summaryUr:
      'وضو مکمل کرنے کے فوراً بعد صحیح مسلم کی مستند شہادت پڑھیں (اور سنن ترمذی کی دعا بھی شامل کی جا سکتی ہے)؛ موقع ہو تو دو رکعت تحیۃ الوضو پڑھنا عظیم فضیلت ہے۔',
    whatToDoEn: [
      'Recite the verified Shahadah from Sahih Muslim 554.',
      'You may add the supplementary phrase in Jami‘ at-Tirmidhi 55 (note Tirmidhi himself discussed its chain nuances while other scholars authenticated it).',
      'Offering two quiet Rak‘ahs with full focus right after Wuzu brings immense forgiveness (Bukhari 159).',
    ],
    whatToDoUr: [
      'صحیح مسلم (۵۵۴) میں وارد کلمہ شہادت پڑھیں۔',
      'چاہیں تو ترمذی (۵۵) کے اضافی کلمات بھی پڑھیں (علمی امانت کے تحت واضح رہے کہ امام ترمذی نے اس اضافے کی سند پر کلام بھی ذکر کیا ہے)۔',
      'مکمل خشوع کے ساتھ دو رکعت تحیۃ الوضو ادا کرنا گناہوں کی مغفرت کا سبب ہے (بخاری ۱۵۹)۔',
    ],
    postureChecklist: [
      { en: 'Sahih Muslim Shahadah recited after Wuzu', ur: 'وضو کے بعد کلمہ شہادت پڑھ لیا' },
    ],
    animationId: 'wuzu_post_dua',
    animationLabelEn: 'Calm upright posture reciting the Shahadah upon completing Wuzu',
    animationLabelUr: 'وضو مکمل ہونے پر پُرسکون انداز میں کلمہ شہادت اور دعا پڑھنے کی کیفیت',
    supplicationCards: [
      {
        id: 'wuzu-shahadah-muslim',
        labelEn: 'Primary Verified Post-Wuzu Dua (Sahih Muslim)',
        labelUr: 'وضو کے بعد کی مستند شہادت (صحیح مسلم)',
        arabic: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration:
          "Ash-hadu an la ilaha illallahu wahdahu la shareeka lahu, wa ash-hadu anna Muhammadan 'abduhu wa rasooluh.",
        translationEn:
          'I bear witness that there is none worthy of worship except Allah alone, without any partner, and I bear witness that Muhammad is His servant and Messenger.',
        translationUr:
          'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔',
        reference: {
          book: 'Sahih Muslim',
          reference: '554',
          grade: 'Sahih',
          noteEn: 'The eight gates of Paradise are opened for whoever says this after perfecting Wuzu.',
          noteUr: 'اچھی طرح وضو کر کے یہ کلمات کہنے والے کے لیے جنت کے آٹھوں دروازے کھول دیے جاتے ہیں۔',
        },
      },
      {
        id: 'wuzu-dua-tirmidhi',
        labelEn: 'Supplementary Phrase (Jami‘ at-Tirmidhi)',
        labelUr: 'اضافی مسنون کلمات (جامع ترمذی)',
        arabic: 'اَللّٰهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
        transliteration: "Allahummaj-'alni minat-tawwabeena waj-'alni minal-mutatahhireen.",
        translationEn: 'O Allah, make me among those who frequently repent and among those who purify themselves.',
        translationUr: 'اے اللہ! مجھے کثرت سے توبہ کرنے والوں اور پاک صاف رہنے والوں میں شامل فرما۔',
        reference: {
          book: 'Jami‘ at-Tirmidhi',
          reference: '55',
          grade: 'Sahih',
          noteEn: 'Verified by Al-Albani / Darussalam; Imam at-Tirmidhi noted narrator Idtirab in the addition while Sahih Muslim 554 contains the undisputed core Shahadah.',
          noteUr: 'دارالسلام کے مطابق صحیح؛ البتہ امام ترمذی نے اس اضافے کی سند میں اضطراب کا ذکر کیا ہے جبکہ صحیح مسلم (۵۵۴) کا متن متفقہ طور پر صحیح ہے۔',
        },
      },
    ],
    references: [
      { book: 'Sahih Muslim', reference: '554', grade: 'Sahih', noteEn: 'Eight gates of Paradise opened after Shahadah', noteUr: 'کلمہ شہادت پڑھنے پر جنت کے آٹھوں دروازے کھلنے کی بشارت' },
      { book: 'Jami‘ at-Tirmidhi', reference: '55', grade: 'Sahih', noteEn: 'Supplementary Tawwabeen/Mutatahhireen addition', noteUr: 'توبہ کرنے والوں اور پاک رہنے والوں میں شامل کرنے کی اضافی دعا' },
      { book: 'Sahih al-Bukhari', reference: '159', grade: 'Sahih', noteEn: 'Two attentive Rak‘ahs after Wuzu forgive past minor sins', noteUr: 'وضو کے بعد توجہ سے دو رکعت پڑھنے پر پچھلے گناہوں کی معافی' },
    ],
  },
  {
    id: 'wuzu-step-10-fard-nullifiers',
    stepNumber: 10,
    sectionKey: 'wuzu-rulings',
    sectionEn: 'Wuzu · Fard & Nullifiers',
    sectionUr: 'وضو · فرائض اور توڑنے والی چیزیں',
    titleEn: 'The 4 Fard Acts, Sequence (Tartib) & What Breaks Wuzu',
    titleUr: 'وضو کے چار فرائض، ترتیب اور نواقضِ وضو',
    summaryEn:
      'Review the four obligatory Quranic pillars of Wuzu (Al-Ma’idah 5:6), continuous order (Muwalat & Tartib), and verified things that nullify Wuzu vs things that do NOT break Wuzu.',
    summaryUr:
      'قرآنِ مجید (المائدہ ۵:۶) میں مقرر وضو کے چار فرائض، ترتیب و تسلسل (موالات) اور وضو توڑنے والی ثابت شدہ چیزوں کا خلاصہ سمجھیں۔',
    whatToDoEn: [
      '4 Quranic Fard Acts: (1) Wash whole face, (2) Wash arms including elbows, (3) Wipe head (Masah), (4) Wash feet including ankles.',
      'Maintain proper sequence (Tartib) and continuity without long dry pauses (Muwalat).',
      'What definitively breaks Wuzu: Any discharge from front or back passages (urine, stool, wind), deep sleep losing awareness, unconsciousness/intoxication, or major impurity requiring Ghusl (Bukhari 135, 137).',
      'Mere doubt (imagining wind without sound or smell) does NOT break Wuzu — ignore whispers of Waswasah (Sahih al-Bukhari 137).',
    ],
    whatToDoUr: [
      'وضو کے ۴ قرآنی فرائض: (۱) چہرہ دھونا، (۲) کہنیوں سمیت بازو دھونا، (۳) سر کا مسح، (۴) ٹخنوں سمیت پاؤں دھونا۔',
      'اعضاء کو مقررہ ترتیب سے اور لگاتار (موالات) دھوئیں تاکہ ایک عضو سوکھنے سے پہلے دوسرا دھویا جائے۔',
      'وضو توڑنے والی قطعی چیزیں: پیشاب، پاخانہ، ہوا کا خارج ہونا، گہری نیند، بے ہوشی یا غسلِ جنابت واجب ہونا (بخاری ۱۳۵، ۱۳۷)۔',
      'صرف شک یا وہم سے (بغیر آواز یا بو کے یقین کے) وضو نہیں ٹوٹتا؛ وسوسوں کی پرواہ نہ کریں (صحیح بخاری ۱۳۷)۔',
    ],
    postureChecklist: [
      { en: 'All 4 Quranic Fard acts fulfilled in order', ur: 'وضو کے چاروں قرآنی فرائض ترتیب سے پورے کیے' },
      { en: 'Zero Waswasah — doubt never cancels certainty', ur: 'وسوسے سے پاک — شک یقین کو زائل نہیں کرتا' },
    ],
    animationId: 'wuzu_fard_summary',
    animationLabelEn: 'Clean poised stance summarizing completed Wuzu in readiness for Salah',
    animationLabelUr: 'مکمل وضو کے بعد نماز کی تیاری کی پاکیزہ کیفیت',
    references: [
      { book: 'Al-Quran (Al-Ma’idah)', reference: '5:6', grade: 'Quran', noteEn: 'Explicit four Fard acts of Wuzu', noteUr: 'وضو کے چار واضح قرآنی فرائض کا بیان' },
      { book: 'Sahih al-Bukhari', reference: '135', grade: 'Sahih', noteEn: 'Prayer is invalid after Hadath until performing Wuzu', noteUr: 'بے وضو ہونے کے بعد دوبارہ وضو کیے بغیر نماز قبول نہیں ہوتی' },
      { book: 'Sahih al-Bukhari', reference: '137', grade: 'Sahih', noteEn: 'Do not leave prayer from mere doubt unless hearing sound or perceiving smell', noteUr: 'آواز یا بو کے یقین کے بغیر محض شک پر نماز نہ توڑیں' },
    ],
    scholarlyNoteEn:
      'Honest Scholarly Note: Schools differ on bleeding or vomiting. Based on Sahih al-Bukhari/Muslim, only excretions from the two passages, deep sleep, unconsciousness, and camel meat are clearly established in Sahih Hadith, while the Hanafi school also views flowing blood or mouthful vomiting as nullifiers. Keep peace & respect valid fiqh traditions.',
    scholarlyNoteUr:
      'علمی وضاحت: زخم سے خون بہنے یا قے سے وضو ٹوٹنے میں فقہی اختلاف ہے۔ صحیح بخاری و مسلم اور محققین (بشمول انجینئر محمد علی مرزا) کے مطابق نواقضِ وضو میں دو راستوں کا خروج، گہری نیند، بے ہوشی اور اونٹ کا گوشت احادیثِ صحیحہ سے صراحتاً ثابت ہیں، جبکہ فقہ حنفی میں بہتا خون اور منہ بھر قے بھی ناقضِ وضو شمار ہوتے ہیں۔',
  },
];
