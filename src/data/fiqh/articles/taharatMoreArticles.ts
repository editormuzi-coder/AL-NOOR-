import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const TAHARAT_MORE_ARTICLES: FiqhArticle[] = [
  // 1. WUZU KI SHARAAIT
  {
    id: 'wuzu-ki-sharaait',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو کی بنیادی شرائط (نیت، پاک پانی اور رکاوٹوں کا ازالہ)',
      en: 'Conditions of Wudu: Intention, Pure Water & Removing Barriers',
    },
    shortSubtitle: {
      ur: 'وہ ضروری شرائط جن کے بغیر وضو شرعاً درست اور مکمل شمار نہیں ہوتا',
      en: 'Essential prerequisites that make ablution valid in Islamic jurisprudence',
    },
    briefIntro: {
      ur: 'نماز کی قبولیت کے لیے جس طرح وضو شرط ہے، اسی طرح وضو کے صحیح ہونے کے لیے چند بنیادی شرائط کا پایا جانا لازم ہے۔ اگر ان شرائط میں سے کوئی شرط مفقود ہو—مثلاً ناخن یا جلد پر پانی روکنے والی تہہ ہو یا پانی نجس ہو—تو اعضا دھونے کے باوجود وضو معتبر نہیں ہوتا۔',
      en: 'Just as Wudu is a prerequisite for Salah, valid Wudu itself depends on fulfilling foundational conditions. If water is prevented from reaching the skin or is impure, washing the limbs will not establish ritual purity.',
    },
    explanationSections: [
      {
        id: 'wudu-cond-water-niyyah',
        heading: { ur: 'نیت اور پانی کی طہارت کا اصول', en: 'Intention (Niyyah) and Purity of Water' },
        body: {
          ur: 'ہر عبادت کی بنیاد نیت پر ہے؛ وضو کرتے وقت دل میں طہارت یا نماز کی تیاری کا ارادہ ہونا چاہیے، زبان سے مخصوص الفاظ ادا کرنا مسنون یا لازم نہیں۔ اسی طرح وضو کے لیے مطلق اور پاک پانی (بارش، کنویں، ندی، سمندر یا صاف نل کا پانی) شرط ہے۔ اگر پانی میں کسی نجاست کے گرنے سے اس کا رنگ، بو یا ذائقہ بدل جائے تو اس سے وضو جائز نہیں رہتا۔',
          en: 'All worship rests upon sincerity of intention in the heart; uttering spoken formulas is unnecessary. Second, the water must be pure natural water whose color, odor, and taste have not been altered by physical impurity (Najasah). Pure water mixed slightly with harmless soap foam remains usable only so long as it retains the clear nature of water.',
        },
        bullets: [
          {
            ur: 'ناپاک پانی: جس پانی میں نجاست گر کر رنگ، بو یا ذائقے کو متاثر کر دے وہ طہارت کے قابل نہیں رہتا۔',
            en: 'Impure Water: Any impurity altering the color, smell, or taste of water disqualifies it for Wudu.',
          },
          {
            ur: 'استنجاء کی شرط: قضائے حاجت کے بعد اگر جسم پر نجاست لگی ہو تو وضو سے پہلے استنجاء کرنا ضروری ہے۔',
            en: 'Pre-Cleansing: Physical impurities left after using the restroom must be washed off before starting Wudu.',
          },
        ],
      },
      {
        id: 'wudu-cond-barriers',
        heading: { ur: 'جلد اور ناخنوں تک پانی پہنچنے کی رکاوٹیں', en: 'Physical Barriers That Block Water' },
        body: {
          ur: 'وضو کی قبولیت کے لیے فرض اعضا کی پوری جلد تک پانی پہنچنا اور ان کا تر ہونا ضروری ہے۔ نیل پالش، گاڑھا پینٹ، موم، فیوی کَوِک (سپر گلو)، یا سخت گوند کی تہہ جو جلد یا ناخن پر جم جائے، پانی کو اندر پہنچنے سے روکتی ہے؛ لہٰذا وضو سے پہلے انہیں ہٹانا لازم ہے۔ البتہ مہندی (حنا) کا رنگ، عام سیاہی کا داغ یا ہلکا لوشن/کریم جو تہہ نہ جمائے بلکہ جلد میں جذب ہو جائے، وضو میں رکاوٹ نہیں بنتا۔',
          en: 'Water must physically reach every millimeter of the skin and nails of the obligatory limbs. Impermeable layers such as conventional nail polish, thick acrylic paint, dried wax, or superglue block water and invalidate Wudu until removed. By contrast, absorbed henna stain, ordinary ink discoloration, or absorbed moisturizing lotion that forms no waterproof film does not block Wudu.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اے ایمان والو! جب تم نماز کے لیے کھڑے ہو تو اپنے چہرے اور کہنیوں تک ہاتھ دھو لو، اور اپنے سروں کا مسح کرو اور ٹخنوں تک پاؤں دھو لو۔',
        'O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
        {
          ur: 'جب اللہ تعالیٰ نے اعضا کو دھونے کا حکم دیا تو اس کا تقاضا یہی ہے کہ پانی براہِ راست جلد تک پہنچے اور درمیان میں کوئی حائل رکاوٹ نہ ہو۔',
          en: 'Commanding the washing of specific limbs requires clean water directly reaching the skin without barriers.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1', {
        ur: 'نیت کی بنیاد: اعمال کا دارومدار نیت پر ہے، اس لیے وضو میں بھی دل کی نیت اصل ہے۔',
        en: 'Confirms intention (Niyyah) in the heart is the foundation of valid worship.',
      }),
      hadithRef('tirmidhi-3', {
        ur: 'نماز کی کنجی طہارت (وضو) ہے—طہارت کے بغیر نماز درست نہیں ہوتی۔',
        en: 'Establishes ritual purification as the indispensable key unlocking valid Salah.',
      }),
    ],
    faqs: [
      {
        id: 'sharaait-q1',
        question: { ur: 'کیا میک اپ یا واٹر پروف کاجل و مسکارا لگے ہونے سے وضو ہو جاتا ہے؟', en: 'Does makeup or waterproof mascara affect the validity of Wudu?' },
        answer: {
          ur: 'اگر میک اپ، واٹر پروف فاؤنڈیشن یا مسکارا جلد یا پلکوں پر ایسی تہہ جما دے جس سے پانی نیچے نہ اتر سکے تو پہلے اسے صاف کرنا ضروری ہے۔ ہلکی کریم یا سادہ سرمہ جو پانی کو روکے نہیں، وضو کے مانع نہیں۔',
          en: 'If waterproof makeup or thick foundation forms an occlusive layer that causes water to bead off without touching the skin or eyelashes, remove it before Wudu.',
        },
        reference: 'Quran 5:6 principle of full limb washing',
      },
      {
        id: 'sharaait-q2',
        question: { ur: 'اگر وضو شروع کرتے وقت بسم اللہ کہنا بھول جائیں تو کیا وضو ہو جائے گا؟', en: 'Is Wudu valid if I forget to say Bismillah at the start?' },
        answer: {
          ur: 'جمہور ائمہ (حنفی، مالکی، شافعی) کے نزدیک بسم اللہ پڑھنا سنت ہے، بھول جانے سے وضو صحیح رہتا ہے۔ امام احمدؒ کے ہاں جان بوجھ کر چھوڑنے میں سختی ہے مگر بھولنے کی صورت میں معذور شمار ہوتا ہے۔',
          en: 'Saying Bismillah is Sunnah according to Hanafi, Maliki, and Shafi’i scholars, so forgetting it still yields a valid Wudu.',
        },
        reference: 'Comparative Sunni fiqh on Tasmiyah in Wudu',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ناخن پالش اتارے بغیر وضو کر کے نماز پڑھ لینا۔', en: 'Performing Wudu over impermeable nail polish without removing it.' },
        correction: {
          ur: 'روایتی نیل پالش ناخن پر پلاسٹک کی تہہ بنا دیتی ہے جس سے پانی ناخن تک نہیں پہنچتا؛ وضو سے پہلے اسے صاف کرنا ضروری ہے۔',
          en: 'Standard nail polish seals the nail plate from water; clean it off completely before ablution.',
        },
      },
      {
        mistake: { ur: 'زبان سے عربی یا اردو نیت پڑھنے کو فرض سمجھنا، ورنہ وضو نہ ہونے کا وہم کرنا۔', en: 'Thinking Wudu fails unless a verbal formula is spoken aloud.' },
        correction: {
          ur: 'نیت دل کے ارادے کا نام ہے؛ نل پر وضو کی نیت سے جانا ہی مکمل نیت ہے۔',
          en: 'Intention resides in the heart—going intentionally to make Wudu fulfills the condition completely.',
        },
        reference: 'Sahih al-Bukhari 1',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'بغیر نیت کے صرف صفائی کے لیے منہ ہاتھ دھونا', en: 'Intention Difference Across Schools' },
        body: {
          ur: 'جمہور علماء (مالکی، شافعی، حنبلی) نیت کو وضو کی شرط/فرض قرار دیتے ہیں، جبکہ فقہِ حنفی میں نیت سنتِ مؤکدہ ہے مگر اجر و کمالِ عبادت کے لیے نیت کرنا نہایت ضروری ہے۔ دل میں وضو کا قصد کرنا سب سے آسان اور متفقہ عمل ہے۔',
          en: 'Maliki, Shafi’i, and Hanbali scholars treat intention as obligatory for Wudu, while Hanafi scholars classify it as an emphasized Sunnah. Always intend Wudu in the heart to unite both positions.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu ki sharaait', 'Conditions of Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 2. WUZU FARAIZ AUR SUNNAT
  {
    id: 'wuzu-faraiz-aur-sunnat',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو کے فرائض، سنتیں اور مسنون ترتیب (قرآن و حدیث کی روشنی میں)',
      en: 'Obligatory Pillars & Sunnah Acts of Wudu',
    },
    shortSubtitle: {
      ur: 'فرض اور سنت کا واضح فرق، ہر عضو کی حد اور کامل مسنون ترتیب',
      en: 'Clear distinction between Quranic Faraid, exact anatomical boundaries & Prophetic Sunnahs',
    },
    briefIntro: {
      ur: 'مسلمان کے لیے یہ جاننا نہایت اہم ہے کہ وضو میں کن چیزوں کا پورا ہونا فرض ہے—جن کے بغیر وضو سرے سے ہوتا ہی نہیں—اور کون سے اعمال سنت ہیں جو وضو کے ثواب اور کمال کو بڑھاتے ہیں۔',
      en: 'Knowing which parts of Wudu are obligatory pillars (Faraid) versus recommended Prophetic Sunnahs prevents invalid ablution on one hand and needless anxiety on the other.',
    },
    explanationSections: [
      {
        id: 'wudu-four-faraiz-boundaries',
        heading: { ur: 'وضو کے چار قرآنی فرائض اور ان کی حدود', en: 'The Four Quranic Faraid and Their Exact Boundaries' },
        body: {
          ur: 'سورۃ المائدہ (۵:۶) میں وضو کے چار لازمی فرائض بیان ہوئے ہیں۔ ان میں سے ہر ایک کو کم از کم ایک بار مکمل دھو لینا فرض ہے (تین بار دھونا سنت اور افضل ہے):',
          en: 'Surah Al-Ma’idah (5:6) mandates four non-negotiable pillars. Washing each area thoroughly once fulfills the obligation, while doing so three times is Sunnah:',
        },
        bullets: [
          {
            ur: '۱۔ پورا چہرہ دھونا: پیشانی کے بالوں کی جڑ سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک۔ گھنی داڑھی کا اوپری حصہ دھونا فرض اور اندر انگلیوں سے خلال کرنا سنت ہے۔',
            en: '1. Face: Forehead hairline to beneath the chin, and earlobe to earlobe (washing outer beard hair and running wet fingers through thick beards as Sunnah).',
          },
          {
            ur: '۲۔ کہنیوں سمیت دونوں بازو دھونا: انگلیوں کے پوروں سے لے کر کہنیوں کی ہڈی کے اوپر تک پورا دھویا جائے۔',
            en: '2. Arms: From fingertips fully up to and including both elbows.',
          },
          {
            ur: '۳۔ سر کا مسح کرنا: گیلے ہاتھ سر پر پھیرنا؛ سنتِ کاملہ یہ ہے کہ پیشانی سے گدی تک ہاتھ لے جا کر واپس لائیں (بخاری ۱۸۵)، جبکہ بقدرِ ضرورت سر کے حصے پر مسح کی مختلف فقہی وسعتیں موجود ہیں۔',
            en: '3. Wiping the Head (Masah): Wiping wet hands over the head (full front-to-back-to-front sweep is Prophetic Sunnah; schools note minimal thresholds for hardship).',
          },
          {
            ur: '۴۔ ٹخنوں سمیت دونوں پاؤں دھونا: انگلیوں کے درمیان خلال کرتے ہوئے ٹخنوں کی ابھری ہوئی ہڈیوں تک اچھی طرح دھویا جائے۔',
            en: '4. Feet: Entire foot including toes, heels, and both ankle bones (never merely wipe bare skin!).',
          },
        ],
      },
      {
        id: 'wudu-sunnah-list',
        heading: { ur: 'وضو کی مسنون اور مستحب باتیں', en: 'Emphasized Sunnahs of Wudu' },
        body: {
          ur: 'نبی اکرم ﷺ نے وضو کو خوبصورت اور گناہوں کی معافی کا ذریعہ بنانے کے لیے درج ذیل سنتیں سکھائیں: بسم اللہ سے آغاز، گٹوں تک دونوں ہاتھ تین بار دھونا، مسواک کرنا، تین بار کلی کرنا اور ناک میں پانی چڑھا کر بائیں ہاتھ سے جھاڑنا، کانوں کا مسح، دائیں عضو سے شروعات، ترتیب اور تسلسل (موالات) قائم رکھنا، اور وضو کے بعد کلمہ شہادت پڑھنا۔',
          en: 'Prophetic Sunnahs include beginning with Bismillah, washing both hands to the wrists thrice, using Miswak, rinsing the mouth and nose thoroughly thrice, wiping the ears, beginning on the right limb, preserving sequence and continuity without long pauses, and reciting the Shahadah afterward.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اے ایمان والو! جب تم نماز کے لیے کھڑے ہو تو اپنے چہرے اور کہنیوں تک ہاتھ دھو لو، اور اپنے سروں کا مسح کرو اور ٹخنوں تک پاؤں دھو لو۔',
        'O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
        {
          ur: 'وضو کے تمام چار فرائض اور ان کی قرآنی حدود کی واحد اصل بنیاد۔',
          en: 'The foundational Quranic verse defining all four obligatory acts of Wudu.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-159', {
        ur: 'حضرت عثمانؓ نے تین تین بار اعضا دھو کر نبی ﷺ کا کامل وضو عملاً کر کے دکھایا اور فرمایا کہ اس کے بعد دو رکعت نماز پڑھنے سے پچھلے گناہ معاف ہوتے ہیں۔',
        en: 'Uthman ibn Affan (RA) physically demonstrated the complete Prophetic Wudu of washing each limb three times.',
      }),
      hadithRef('muslim-534', {
        ur: 'طہارت آدھا ایمان ہے—وضو کی روحانی عظمت اور فضیلت کا بیان۔',
        en: 'Highlights the high spiritual stature of purification in Islam.',
      }),
    ],
    faqs: [
      {
        id: 'faraiz-q1',
        question: { ur: 'کیا سر کا مسح ایک چوتھائی کرنا فرض ہے یا پورے سر کا؟', en: 'Must we wipe the whole head or is part of the head enough?' },
        answer: {
          ur: 'صحیح بخاری (۱۸۵) سے نبی ﷺ کا معمول پورے سر (آگے سے پیچھے اور واپس آگے) کا مسح کرنا ثابت ہے اور حنابلہ و مالکیہ اسے فرض مانتے ہیں۔ فقہِ حنفی میں کم از کم چوتھائی سر اور شافعیہ کے نزدیک چند بالوں کا مسح فرض کفایت ہے۔ سب سے بہتر پورے سر کا مسح کرنا ہے تاکہ ہر امام کے نزدیک وضو مکمل ہو۔',
          en: 'The Prophet ﷺ consistently wiped the entire head front-to-back and back-to-front (Bukhari 185), which Maliki and Hanbali schools require. Hanafi fiqh requires at least a quarter of the head; wiping the whole head satisfies every school.',
        },
        reference: 'Quran 5:6; Sahih al-Bukhari 185',
      },
      {
        id: 'faraiz-q2',
        question: { ur: 'کیا وضو میں گردن کا مسح کرنا سنت ہے؟', en: 'Is wiping the back of the neck part of Wudu Sunnah?' },
        answer: {
          ur: 'نہیں! وضو کے بیان کی کسی بھی صحیح حدیث میں گردن کا مسح ثابت نہیں ہے۔ بعض علماء اسے غیر مسنون سمجھ کر ترک کرنے کا مشورہ دیتے ہیں اور بعض حنفی فقہاء نے مستحب لکھا ہے، مگر رسول اللہ ﷺ سے یہ عمل منقول نہیں۔',
          en: 'No authentic Hadith describing the Prophet’s ﷺ Wudu mentions wiping the neck; most Hadith scholars therefore omit it rather than treating it as Sunnah.',
        },
        reference: 'Primary Wudu narrations in Bukhari & Muslim',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ہاتھ دھوتے وقت صرف کلائی سے کہنی تک دھونا کیونکہ شروع میں ہاتھ دھو چکے تھے۔', en: 'Washing only from wrist to elbow later in Wudu because hands were washed at the start.' },
        correction: {
          ur: 'شروع میں گٹوں تک ہاتھ دھونا سنت ہے، جبکہ فرض میں انگلیوں کی نوکوں سے لے کر پوری کہنیوں سمیت دھونا لازم ہے۔',
          en: 'Always wash the arms all the way from the fingertips past the elbows—skipping the hands during the arm-washing step invalidates the pillar.',
        },
      },
      {
        mistake: { ur: 'جلدی میں پاؤں کی ایڑیاں خشک چھوڑ دینا۔', en: 'Rushing foot-washing and leaving dry spots on the heels.' },
        correction: {
          ur: 'صحیح بخاری (۱۶۵) میں خشک ایڑیوں کے لیے سخت وعید وارد ہوئی ہے؛ ایڑیوں اور انگلیوں کے درمیان خوب اچھی طرح پانی بہائیں۔',
          en: 'Authentic Hadith warn gravely against leaving heels dry; rub heels and between toes with water.',
        },
        reference: 'Sahih al-Bukhari 165',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'کلی اور ناک میں پانی ڈالنے کا حکم', en: 'Rinsing Mouth & Nose: Sunnah vs Obligation' },
        body: {
          ur: 'حنفی، مالکی اور شافعی فقہاء وضو میں کلی اور ناک میں پانی ڈالنے کو سنتِ مؤکدہ مانتے ہیں، جبکہ حنبلی فقہاء انہیں چہرے کا حصہ سمجھتے ہوئے فرض قرار دیتے ہیں۔ ہر مسلمان کو چاہیے کہ کبھی کلی اور ناک صاف کرنا نہ چھوڑے۔',
          en: 'Hanafi, Maliki, and Shafi’i scholars deem rinsing the mouth and nose emphasized Sunnahs, whereas Hanbali jurists regard them as obligatory parts of washing the face.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu ke faraiz aur sunnat', 'Pillars and Sunnahs of Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 3. WUZU TOOTNE KI SOORATEIN
  {
    id: 'wuzu-tootne-ki-sooratein',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو ٹوٹنے کی صورتیں (نواقضِ وضو) اور غیر ناقض امور',
      en: 'Nullifiers of Wudu (Nawaqiz): What Breaks Ablution vs What Does Not',
    },
    shortSubtitle: {
      ur: 'پیشاب، پاخانہ، ہوا خارج ہونا، گہری نیند، قے، خون، قہقہہ اور اونٹ کا گوشت',
      en: 'Clear Hadith-based answers on discharges, sleep, bleeding, laughing, vomiting & camel meat',
    },
    briefIntro: {
      ur: 'اکثر لوگ اس الجھن کا شکار رہتے ہیں کہ کن چیزوں سے وضو ٹوٹتا ہے اور کن سے نہیں۔ صحیح احادیث نے اصل نواقض کو بالکل واضح بیان کر دیا ہے تاکہ انسان بلا وجہ وہم میں نہ پڑے اور حقیقی ناقض کی صورت میں فوراً نیا وضو کر لے۔',
      en: 'Confusion over what breaks Wudu causes either accidental praying without purity or exhausting repeated ablutions. Grounding rulings in authenticated Hadith removes guesswork.',
    },
    explanationSections: [
      {
        id: 'confirmed-nullifiers',
        heading: { ur: 'متفقہ اور مصدقہ نواقضِ وضو', en: 'Unanimously Agreed & Authenticated Nullifiers' },
        body: {
          ur: 'درج ذیل امور سے وضو بالاتفاق ٹوٹ جاتا ہے:',
          en: 'The following unquestionably nullify Wudu across authentic textual evidence:',
        },
        bullets: [
          {
            ur: '۱۔ اگلی یا پچھلی شرمگاہ سے کچھ نکلنا: پیشاب، پاخانہ، ہوا (آواز کے ساتھ یا بغیر آواز کے)، مذی یا ودی۔ منی نکلنے سے تو غسل ہی واجب ہوتا ہے۔',
            en: '1. Any Discharge From Private Parts: Urine, stool, passing wind (Bukhari 135), Mazi, or Wadi. Semen requires full Ghusl.',
          },
          {
            ur: '۲۔ گہری نیند یا بے ہوشی: ایسی نیند جس میں انسان کا شعور جاتا رہے (بشمول نشہ یا بے ہوشی)؛ البتہ بیٹھے بیٹھے ہلکی اونگھ جس میں جسم پر قابو رہے وضو نہیں توڑتی (ترمذی ۹۶، ابو داؤد ۲۰۰)۔',
            en: '2. Deep Sleep or Loss of Consciousness: Sleep deep enough that awareness disappears breaks Wudu, whereas brief light dozing while seated firmly does not.',
          },
          {
            ur: '۳۔ اونٹ کا گوشت کھانا: صحیح مسلم (۳۶۰ / ۵۵۳) میں نبی ﷺ سے صاف سوال ہوا کہ کیا اونٹ کے گوشت سے وضو کریں؟ آپ ﷺ نے فرمایا: جی ہاں! (حنابلہ اسے فرض مانتے ہیں، جبکہ جمہور علماء احتیاطاً وضو کو بہتر مگر لازم نہیں قرار دیتے)۔',
            en: '3. Eating Camel Meat: Explicitly commanded in Sahih Muslim (553); Hanbali fiqh rules it obligatory to renew Wudu, while majority schools treat renewal as recommended.',
          },
        ],
      },
      {
        id: 'disputed-cases-bleeding-laugh',
        heading: { ur: 'خون نکلنا، قے، قہقہہ اور بیوی کو چھونا (فقہی تحقیق)', en: 'Bleeding, Vomiting, Laughing & Touching One’s Spouse' },
        body: {
          ur: 'اس باب میں امت کے فقہاء کے درمیان اہم علمی نکات ہیں جنہیں بلا تعصب سمجھنا ضروری ہے: (۱) زخم سے تھوڑا یا زیادہ خون نکلنے پر وضو ٹوٹنے کی کوئی صحیح مرفوع حدیث موجود نہیں، صحابہؓ زخموں کی حالت میں نماز پڑھتے رہے (صحیح بخاری)، تاہم فقہِ حنفی میں بہتا ہوا خون اور منہ بھر قے ناقضِ وضو شمار کیے جاتے ہیں۔ (۲) نماز میں قہقہہ لگانے سے نماز تو یقیناً ٹوٹ جاتی ہے، مگر وضو ٹوٹنے والی روایت مرسل/ضعیف ہے—اسی لیے جمہور اسے ناقضِ وضو نہیں مانتے جبکہ احناف احتیاطاً وضو بھی دہرانے کا کہتے ہیں۔ (۳) بیوی کو محض ہاتھ لگانے یا بوسہ دینے سے وضو نہیں ٹوٹتا جب تک مذی یا شہوت کی رطوبت خارج نہ ہو (صحیح احادیث میں نبی ﷺ کا نماز کے دوران عائشہؓ کے پاؤں کو چھونا ثابت ہے)۔',
          en: 'Several matters involve genuine scholarly discussion: (1) Non-private-part bleeding or vomiting has no explicit Sahih Prophetic nullification text—Companions prayed with bleeding wounds (Bukhari)—though Hanafi jurists classify flowing blood and mouthful vomit as nullifiers. (2) Laughing aloud inside Salah voids the prayer itself, while Hanafi scholars additionally require renewing Wudu based on a Mursal report. (3) Merely touching one’s wife or child without discharge or intimacy does not break Wudu per authentic Sunnah practice.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        43,
        'یا تم میں سے کوئی قضائے حاجت سے آیا ہو یا تم نے عورتوں سے ہم بستری کی ہو اور پانی نہ پاؤ تو پاک مٹی سے تیمم کرو۔',
        'Or one of you comes from the place of relieving himself or you have contacted women and find no water, then seek clean earth...',
        {
          ur: 'آیتِ کریمہ میں قضائے حاجت (پیشاب و پاخانہ) کے بعد طہارت کی تجدید کی صراحت۔',
          en: 'Indicates relieving oneself necessitates renewing purification before Salah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-135', {
        ur: 'جو شخص حدث (ہوا، پیشاب، پاخانہ) کرے اس کی نماز اس وقت تک قبول نہیں ہوتی جب تک وہ دوبارہ وضو نہ کرے۔',
        en: 'Definitive ruling that passing wind or waste breaks Wudu.',
      }),
      hadithRef('muslim-553', {
        ur: 'صحیح مسلم میں اونٹ کے گوشت پر وضو کا واضح حکم اور بکری کے گوشت پر اختیار کا بیان۔',
        en: 'Explicitly differentiates camel meat from sheep/goat meat regarding ablution.',
      }),
      hadithRef('tirmidhi-96', {
        ur: 'سفر اور حالتِ حضر میں وضو توڑنے والی بنیادی چیزیں: پاخانہ، پیشاب اور گہری نیند۔',
        en: 'Clarifies stool, urine, and deep sleep as core nullifiers.',
      }),
    ],
    faqs: [
      {
        id: 'toot-q1',
        question: { ur: 'اگر ٹیکا (انجیکشن) لگے یا خون کا ٹیسٹ کروایا جائے تو کیا وضو ٹوٹ جائے گا؟', en: 'Does an injection or drawing blood for a lab test break Wudu?' },
        answer: {
          ur: 'صحیح احادیث کے دلائل کے مطابق خون نکلنے یا ٹیکا لگنے سے وضو نہیں ٹوٹتا (اور شافعی و مالکی فقہ میں بھی نہیں ٹوٹتا)۔ البتہ فقہِ حنفی کے نزدیک اگر خون نکل کر اپنی جگہ سے بہہ جائے تو وضو ٹوٹ جاتا ہے۔',
          en: 'Under Maliki, Shafi’i, and evidence-based Hadith analysis, blood draws and injections do not break Wudu. Under Hanafi fiqh, flowing blood out of a wound or draw nullifies Wudu.',
        },
        reference: 'Sahih al-Bukhari (chapter on companions praying with wounds)',
      },
      {
        id: 'toot-q2',
        question: { ur: 'کیا برہنہ ہونے یا اپنے بچے کے کپڑے بدلنے سے وضو ٹوٹ جاتا ہے؟', en: 'Does changing clothes or changing a child’s diaper break Wudu?' },
        answer: {
          ur: 'نہیں! محض کپڑے بدلنے، گھٹنے کھلنے یا بچے کا ڈائپر بدلنے سے وضو نہیں ٹوٹتا۔ اگر ہاتھ پر نجاست لگ جائے تو صرف ہاتھ اچھی طرح دھو لینا کافی ہے؛ دوبارہ وضو کی ضرورت نہیں۔',
          en: 'No. Simply changing clothes, uncovering the knee, or cleaning a baby does not break Wudu; wash any impurity off your hands.',
        },
        reference: 'Principles of Nawaqiz al-Wudu',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بچے کا پیمپر بدلنے یا ناپاک چیز ہاتھ کو لگ جانے پر وضو ٹوٹا ہوا سمجھ لینا۔', en: 'Assuming touching an impurity with one’s hand automatically breaks Wudu.' },
        correction: {
          ur: 'جسم کے کسی حصے پر نجاست لگنے سے صرف اس حصے کو دھونا لازم ہے، وضو نہیں ٹوٹتا۔',
          en: 'Physical impurity only requires washing the affected area; it does not invalidate existing ablution.',
        },
      },
      {
        mistake: { ur: 'غصہ آنے، گالی منہ سے نکلنے یا جھوٹ بولنے پر شرعی وضو ٹوٹا سمجھنا۔', en: 'Believing anger or a verbal sin breaks physical Wudu.' },
        correction: {
          ur: 'گناہ سے توبہ و استغفار واجب ہے، مگر اس سے وضو نہیں ٹوٹتا البتہ غصہ ٹھنڈا کرنے کے لیے وضو کرنا مستحب عمل ہے۔',
          en: 'Sins require sincere Tawbah, not repeating ablution as a nullifier.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'بہتے خون اور نیند کے بارے میں ائمہ کا اختلاف', en: 'Differences on Bleeding and Touching' },
        body: {
          ur: 'احناف کے نزدیک جسم سے بہنے والا خون اور منہ بھر قے ناقضِ وضو ہیں، شوافع بیوی کو بغیر حائل چھونے پر وضو ٹوٹنے کے قائل ہیں، جبکہ مالکیہ و حنابلہ شہوت سے چھونے یا شرمگاہ چھونے پر تفصیل کرتے ہیں۔ اپنے معتبر فقہی طریقے پر عمل کریں اور دوسروں پر طعن نہ کریں۔',
          en: 'Respect classical differences on bleeding (Hanafi) and skin contact (Shafi’i) while keeping unanimously agreed nullifiers strictly observed.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu kin cheezon se toot jata hai', 'Nullifiers of Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 4. WUZU MEIN AAM GHALTIYAN
  {
    id: 'wuzu-mein-aam-ghaltiyan',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو میں عام غلطیاں اور ان کی شرعی اصلاح',
      en: 'Common Mistakes in Wudu & How to Correct Them',
    },
    shortSubtitle: {
      ur: 'خشک ایڑیاں، کہنیاں نہ دھونا، ہر عضو کی مسنون دعاؤں کا رواج اور پانی بہانا',
      en: 'Fixing missed spots, rushed washing, unauthenticated limb duas & splashing mistakes',
    },
    briefIntro: {
      ur: 'وضو روزانہ کئی مرتبہ کیا جانے والا عمل ہے، مگر عادت اور جلد بازی کی وجہ سے اس میں کئی عملی و اعتقادی غلطیاں در آتی ہیں۔ کچھ غلطیاں تو ایسی ہیں جن سے وضو سرے سے مکمل نہیں ہوتا، اور کچھ غلطیاں بے بنیاد رسوم پر مبنی ہیں۔',
      en: 'Because Wudu is performed multiple times daily, haste often breeds careless omissions or invented rituals. Correcting these protects the validity of every subsequent prayer.',
    },
    explanationSections: [
      {
        id: 'wudu-physical-mistakes',
        heading: { ur: 'اعضا دھونے میں ہونے والی بڑی عملی غلطیاں', en: 'Critical Physical Omissions While Washing' },
        body: {
          ur: 'مساجد اور گھروں میں وضو کرتے وقت عام مشاہدے میں آنے والی بنیادی غلطیاں یہ ہیں:',
          en: 'Frequent physical errors seen at ablution stations include:',
        },
        bullets: [
          {
            ur: 'ایڑیاں اور ٹخنے خشک رہ جانا: سردی یا جلدی میں لوگ پاؤں پر صرف اوپر سے چھینٹے مارتے ہیں اور ایڑیاں خشک رہ جاتی ہیں؛ یہ وضو کو باطل کر دیتا ہے۔',
            en: 'Dry Heels and Ankles: Briefly splashing the top of the foot leaves heels dry—invalidating Wudu completely.',
          },
          {
            ur: 'کہنیوں کی نوک چھوڑ دینا: آستین پوری نہ چڑھانے کی وجہ سے کہنیاں خشک رہ جاتی ہیں۔',
            en: 'Leaving Elbows Dry: Rolled sleeves that sit too low often block water from covering the elbow joint.',
          },
          {
            ur: 'پہلے سے گیلے بازو پر دوبارہ ہاتھ نہ دھونا: بازو دھوتے وقت کلائی سے کہنی تک تو دھو لیتے ہیں مگر ہاتھ دوبارہ نہیں دھوتے۔',
            en: 'Skipping Hands During the Arm Step: Remembering to wash from fingertips past the elbows is mandatory.',
          },
        ],
      },
      {
        id: 'wudu-ritual-mistakes',
        heading: { ur: 'وضو کے دوران غیر ثابت دعائیں اور تیز پانی بہانا', en: 'Invented Limb-by-Limb Duas & Excessive Splashing' },
        body: {
          ur: 'بعض کتابوں میں وضو کے ہر عضو دھوتے وقت الگ الگ دعائیں لکھی ہیں (مثلاً چہرہ دھونے کی دعا، ہاتھ دھونے کی دعا) جن کا رسول اللہ ﷺ اور صحابہؓ سے کوئی صحیح ثبوت نہیں۔ مسنون دعائیں صرف دو ہیں: شروع میں "بسم اللہ" اور آخر میں کلمہ شہادت و توبہ کی دعا۔ اسی طرح نل پورا کھول کر بہت زیادہ پانی ضائع کرنا بھی خلافِ سنت ہے۔',
          en: 'Specific prayers assigned to every individual limb (face dua, nose dua, arm dua) have no authentic basis from the Prophet ﷺ or his Companions. Only two expressions belong here: Bismillah before starting and the Shahadah/Tawbah dua upon finishing. Leaving taps roaring full-blast violates prophetic moderation.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        31,
        'کھاؤ اور پیو اور اسراف (فضول خرچی) مت کرو، بیشک وہ اسراف کرنے والوں کو پسند نہیں فرماتا۔',
        'Eat and drink, but be not excessive. Indeed, He likes not those who commit excess.',
        {
          ur: 'پانی جیسی نعمت میں بھی اسراف سے بچنے کا عمومی قرآنی اصول۔',
          en: 'Establishes the universal Quranic prohibition against wastefulness (Israf), including ablution water.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-160', {
        ur: 'نبی ﷺ نے خشک رہ جانے والی ایڑیوں کو دیکھ کر فرمایا: آگ سے ہلاکت ہے ان خشک ایڑیوں کے لیے—مکمل وضو کرو۔',
        en: 'Strong prophetic warning against carelessly leaving spots dry on the heels during Wudu.',
      }),
      hadithRef('bukhari-201', {
        ur: 'نبی ﷺ صرف ایک مد (تقریباً دو چلو) پانی سے وضو فرمایا کرتے تھے، جو پانی کی بچت کا عملی نمونہ ہے۔',
        en: 'Demonstrates prophetic economy: performing complete Wudu with just one Mudd (~600–750 ml) of water.',
      }),
    ],
    faqs: [
      {
        id: 'aam-q1',
        question: { ur: 'اگر وضو کے بعد کوئی خشک جگہ نظر آ جائے تو کیا پورا وضو دوبارہ کرنا ہوگا؟', en: 'If I notice a small dry patch right after finishing Wudu, must I redo everything?' },
        answer: {
          ur: 'اگر فوراً اسی وقت خشک جگہ دکھائی دے جائے تو صرف اس عضو کو (یا خشک حصے کو) دھو لینا کافی ہے۔ اگر کافی دیر گزر چکی ہو (اعضا سوکھ چکے ہوں) تو احتیاطاً نیا وضو کرنا بہتر ہے، خصوصاً موالات فرض ماننے والے ائمہ کے نزدیک۔',
          en: 'If noticed right away before the limbs dry, simply wash that missed spot (and subsequent limbs to keep sequence). If significant time passed and limbs dried, redoing Wudu ensures full consensus.',
        },
        reference: 'Sahih Muslim (case of dry spot on a foot)',
      },
      {
        id: 'aam-q2',
        question: { ur: 'کیا چہرے پر زور سے پانی مارنا ضروری ہے؟', en: 'Should water be slapped forcefully onto the face?' },
        answer: {
          ur: 'نہیں! یہ سخت غلطی اور تکلف ہے؛ چہرے پر نرمی سے پانی لے کر بہانا سنت ہے تاکہ آنکھوں یا کپڑوں کو تکلیف نہ ہو۔',
          en: 'No. Splashing forcefully is a mistake; gently cup water in the hands and wash the face smoothly.',
        },
        reference: 'Prophetic ease in Taharah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'منہ دھوتے وقت آنکھیں اتنی زور سے میچنا یا چہرے پر پانی مارنا کہ آنکھوں کے کنارے یا کنپٹیاں خشک رہ جائیں۔', en: 'Slapping water on the face with tightly clenched eyes, leaving temples or inner eye corners dry.' },
        correction: {
          ur: 'نرمی سے پانی چہرے پر بہا کر ہر کونے، کان کی لو اور پیشانی کے کنارے تک ہاتھ پھیریں۔',
          en: 'Allow water to flow softly over every edge of the face from ear to ear.',
        },
      },
      {
        mistake: { ur: 'بغیر استنجاء اور کپڑوں کی تسلی کے جلدی میں وضو شروع کر دینا۔', en: 'Rushing Wudu while wearing sleeves too tight to reach the elbows properly.' },
        correction: {
          ur: 'آستین کہنیوں سے اوپر چڑھائیں یا اتاریں تاکہ کہنیاں مکمل طور پر دھل سکیں۔',
          en: 'Push sleeves cleanly above the elbows before turning on the faucet.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'گنگنانے یا غیر ثابت تسبیحات کے بجائے سنت پر اکتفا', en: 'Stick to Authentic Prophetic Adhkar' },
        body: {
          ur: 'وضو میں اصل توجہ اعضا کے مکمل دھلنے، کم پانی خرچ کرنے اور قلبی خشوع پر ہونی چاہیے۔ وضو کے بعد آسمان کی طرف نگاہ اٹھا کر کلمہ شہادت پڑھنا صحیح مسلم (۲۳۴) سے ثابت ہے۔',
          en: 'Focus on thorough coverage, conserving water, and finishing with the authentic Shahadah after Wudu.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu mein aam ghaltiyan', 'Common Mistakes in Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 5. WUZU MEIN SHAK AUR WASWASE
  {
    id: 'wuzu-mein-shak-aur-waswase',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو میں شک، ہوا نکلنے کا وہم اور وسوسوں کا نبوی علاج',
      en: 'Doubts in Wudu, Passing Wind Suspicions & Overcoming Waswasah',
    },
    shortSubtitle: {
      ur: 'وضو ٹوٹنے کا وہم ہو تو یقین پر قائم رہنے کا واضح اصول',
      en: 'The Prophetic rule of certainty versus baseless whispering during ablution and Salah',
    },
    briefIntro: {
      ur: 'بہت سے مخلص نمازی اس تکلیف دہ آزمائش میں مبتلا ہوتے ہیں کہ وضو یا نماز کے دوران انہیں لگتا ہے شاید ہوا نکل گئی یا کوئی عضو خشک رہ گیا، اور وہ بار بار وضو توڑتے رہتے ہیں۔ شریعت نے اس شیطانی وسوسے کا نہایت دوٹوک اور آسان علاج عطا فرمایا ہے۔',
      en: 'Many sincere worshippers suffer from persistent doubts—suspecting they broke Wudu or missed a spot—leading them to repeat ablution endlessly. Prophetic Hadith gives a decisive cure.',
    },
    explanationSections: [
      {
        id: 'certainty-over-doubt',
        heading: { ur: 'بنیادی فقہی قاعدہ: یقین شک سے زائل نہیں ہوتا', en: 'Golden Juristic Maxim: Certainty Is Never Broken by Doubt' },
        body: {
          ur: 'جب آپ نے یقینی طور پر وضو کر لیا تو آپ حالتِ طہارت میں ہیں۔ اس کے بعد اگر محض شک یا وہم ہو کہ شاید ہوا خارج ہوئی ہے یا وضو ٹوٹ گیا ہے، تو اس شک کی شرعاً کوئی حیثیت نہیں۔ صحیح مسلم اور بخاری میں نبی ﷺ نے حکم دیا کہ جب تک آواز یا بو (یعنی پختہ یقین) نہ پائے، نماز اور وضو سے ہرگز نہ پلٹے۔',
          en: 'Once you know with certainty that you performed Wudu, you remain in a state of purity. Merely suspecting a discharge or passing wind does not break Wudu. The Prophet ﷺ commanded worshippers not to leave their prayer until they perceive clear sound or odor—meaning undeniable certainty.',
        },
        bullets: [
          {
            ur: 'کثرتِ وسوسہ کا شکار شخص: اگر کسی کو روزانہ بار بار وضو کا شک پڑتا ہو تو وہ اپنے شک کی پروا کیے بغیر وضو جاری رکھے اور ایک ہی بار ہر عضو کو دھوئے۔',
            en: 'For Chronic Waswasah: Completely ignore recurring suspicions, wash each limb thoroughly once (not 4–5 times), and do not turn back.',
          },
          {
            ur: 'وضو کی حالت میں بھول جانا: اگر یاد ہو کہ وضو کیا تھا مگر ٹوٹنا یاد نہیں تو آپ باوضو ہیں؛ اگر یاد ہو کہ وضو ٹوٹا تھا مگر نیا وضو یاد نہیں تو آپ بے وضو ہیں—نیا وضو کریں۔',
            en: 'Opposite Case: If you are certain Wudu broke earlier and merely doubt whether you renewed it, assume you do NOT have Wudu and make fresh ablution.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        114,
        4,
        'وسوسہ ڈالنے والے (شیطان) کے شر سے جو (اللہ کے ذکر سے) پیچھے ہٹ جاتا ہے۔',
        'From the evil of the retreating whisperer [Shaytan].',
        {
          ur: 'وسوسے شیطان کی طرف سے دل میں ڈالے جاتے ہیں جن کا علاج اللہ کی پناہ اور اعراض کرنا ہے۔',
          en: 'Identifies compulsive whispering as Shaytanic interference resisted through seeking refuge in Allah and ignoring it.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-wudu-doubt', {
        ur: 'نبی ﷺ نے فرمایا: اگر کسی کو پیٹ میں گڑبڑ محسوس ہو اور شک ہو کہ کچھ نکلا یا نہیں، تو مسجد سے نہ نکلے جب تک آواز نہ سنے یا بو نہ محسوس کرے۔',
        en: 'Conclusive ruling: never break Wudu or Salah due to abdominal movement unless certain of an emission.',
      }),
      hadithRef('bukhari-135', {
        ur: 'حقیقی حدث ہونے کی صورت میں وضو لازم ہے، محض گمان پر نہیں۔',
        en: 'Clarifies that genuine Hadath is what invalidates prayer, not idle speculation.',
      }),
    ],
    faqs: [
      {
        id: 'waswasa-q1',
        question: { ur: 'نبی ﷺ نے آواز یا بو کی شرط کیوں بیان فرمائی؟ کیا اگر بغیر آواز کے یقینی طور پر ہوا نکلے تو وضو نہیں ٹوٹے گا؟', en: 'Does passing wind silently without smell or sound break Wudu?' },
        answer: {
          ur: 'اگر آپ کو سو فیصد یقین ہو کہ ہوا خارج ہوئی ہے (خواہ آواز یا بو نہ ہو) تو یقیناً وضو ٹوٹ گیا۔ حدیث میں "آواز یا بو" بطور مثال یقین حاصل کرنے کے لیے ذکر ہوا ہے تاکہ محض وہم اور شیطانی دھڑکن پر انسان وضو نہ توڑے۔',
          en: 'If you are 100% certain gas passed silently, Wudu breaks. The Hadith uses sound or odor as decisive signs to stop people acting on vague abdominal sensations or Shaytanic illusions.',
        },
        reference: 'Sharh Sahih Muslim (Imam an-Nawawi)',
      },
      {
        id: 'waswasa-q2',
        question: { ur: 'وضو میں بار بار وہم ہوتا ہے کہ شاید فلاں حصہ خشک رہ گیا؛ اس کا کیا کروں؟', en: 'What should I do if I always think a spot stayed dry after finishing Wudu?' },
        answer: {
          ur: 'وضو مکمل کر لینے کے بعد اٹھنے والے محض وہم کی طرف ہرگز توجہ نہ دیں۔ صرف اسی وقت دھوئیں جب آنکھ سے صاف خشک جگہ نظر آئے یا یقینی علم ہو۔',
          en: 'Once Wudu is complete, pay zero attention to imagined dry spots unless you clearly see dry skin.',
        },
        reference: 'Legal maxim: Al-Yaqin la yazulu bish-shakk',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ہر عضو کو ۳ کی بجائے ۵ یا ۷ مرتبہ دھونا تاکہ وہم دور ہو۔', en: 'Washing limbs 5 or 7 times out of fear that 3 times was incomplete.' },
        correction: {
          ur: 'نبی ﷺ نے ۳ سے زیادہ دھونے کو زیادتی اور حد سے بڑھنا قرار دیا ہے (نسائی ۱۴۰)؛ زیادہ دھونے سے وسوسہ بڑھتا ہے، ختم نہیں ہوتا۔',
          en: 'Going beyond 3 washes is forbidden excess that feeds OCD-like Waswasah rather than curing it.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'اعوذ باللہ پڑھ کر نظرانداز کرنا ہی شفاء ہے', en: 'Ignoring Waswasah Breaks the Cycle' },
        body: {
          ur: 'علماء فرماتے ہیں کہ وسوسے کا واحد کامیاب علاج اس پر عمل نہ کرنا ہے۔ جب آپ شک کے باوجود نماز جاری رکھیں گے تو چند دنوں میں شیطانی وسوسہ خود دم توڑ دے گا۔',
          en: 'Jurists unanimously advise ignoring whispers firmly; acting on them strengthens them, whereas proceeding with Salah Starves the habit.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu mein shak aur waswase', 'Doubts & Waswasah in Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 6. WUZU MEIN PANI KA ISTEMAL
  {
    id: 'wuzu-mein-pani-ka-istemal',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو میں پانی کے استعمال کے احکام اور اسراف سے بچاؤ',
      en: 'Water Usage in Wudu & Avoiding Waste (Israf)',
    },
    shortSubtitle: {
      ur: 'کتنے پانی سے مسنون وضو ہوتا ہے اور اس باب کی روایات کی تحقیقی حیثیت',
      en: 'Prophetic water measurement (1 Mudd), saving water & verifying narration gradings',
    },
    briefIntro: {
      ur: 'اسلام صفائی کے ساتھ ماحولیات اور نعمتوں کی قدر سکھاتا ہے۔ آج کل مساجد اور گھروں میں نل پورا کھول کر وضو کرنے میں کئی لیٹر پانی ضائع ہو جاتا ہے، حالانکہ رسول اللہ ﷺ نہایت تھوڑے پانی سے کامل وضو فرماتے تھے۔',
      en: 'Islam combines thorough cleanliness with conservation. Today people waste liters of water under open faucets, whereas the Prophet ﷺ completed ablution cleanly with minimal water.',
    },
    explanationSections: [
      {
        id: 'water-economy-sunnah',
        heading: { ur: 'نبی کریم ﷺ کی پانی میں کفایت شعاری', en: 'Prophetic Moderation in Using Water' },
        body: {
          ur: 'صحیح بخاری (۲۰۱) میں حضرت انسؓ بیان کرتے ہیں کہ نبی ﷺ ایک مُدّ (دو ہاتھوں کے برابر، تقریباً ۶۰۰ سے ۷۵۰ ملی لیٹر) پانی سے وضو فرمایا کرتے تھے اور ایک صاع (چار مُدّ، تقریباً ڈھائی تا تین لیٹر) پانی سے غسل فرماتے تھے۔ نل کو ہلکا کھولنا اور کلی یا مسواک کے وقت نل بند رکھنا سنت سے محبت کی عملی علامت ہے۔',
          en: 'Anas (RA) narrated in Sahih al-Bukhari (201) that the Prophet ﷺ made Wudu with one Mudd (~600–750 ml) and bathed with one Sa’ (four Mudds). Turning faucets down low and shutting the tap while scrubbing hands or brushing teeth honors this Sunnah.',
        },
      },
      {
        id: 'hadith-verification-water-waste',
        heading: { ur: 'نہتے دریا والی مشہور روایت کی تحقیقی حیثیت', en: 'Hadith Grading Note: "Even on a Flowing River"' },
        body: {
          ur: 'اس باب میں سنن ابن ماجہ (۴۲۵) کی روایت اکثر بیان کی جاتی ہے کہ حضرت سعدؓ کو وضو میں زیادہ پانی بہانے پر آپ ﷺ نے فرمایا: اگرچہ تم بہتے دریا پر ہی کیوں نہ ہو اسراف مت کرو۔ اسناد کی تحقیق کے مطابق ابن ماجہ (۴۲۵) میں راوی کی کمزوری کی وجہ سے محدثین (مثلاً البانی وغیرہ) نے اسے ضعیف قرار دیا ہے؛ تاہم قرآنِ مجید (۷:۳۱) میں اسراف کی ممانعت اور صحیح بخاری (۲۰۱) کا عملی نبوی نمونہ پانی کی بچت کو قطعی ثابت کرتا ہے۔',
          en: 'People often cite Ibn Majah 425 ("Is there waste in ablution? Yes, even at a flowing river"). Independent isnad verification classifies Ibn Majah 425 as Da’eef (weak), so it must not be labeled Sahih. However, the ruling against wasting water stands firmly on Qur’an 7:31 (prohibiting Israf) and Sahih al-Bukhari 201 (the Prophet’s ﷺ actual moderation).',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        31,
        'کھاؤ اور پیو اور حد سے تجاوز (اسراف) نہ کرو، بیشک اللہ اسراف کرنے والوں کو پسند نہیں کرتا۔',
        'Eat and drink, but do not waste by excess; indeed, He likes not the wasteful.',
        {
          ur: 'ہر جائز نعمت—بشمول وضو کے پانی—میں فضول خرچی سے بچنے کا واضح قرآنی حکم۔',
          en: 'Direct Quranic prohibition of excess (Israf), encompassing water usage during worship.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-201', {
        ur: 'صحیح بخاری میں عملی ثبوت کہ نبی ﷺ صرف ایک مُدّ پانی سے مکمل وضو فرماتے تھے۔',
        en: 'Sahih primary proof showing how little water suffices for a complete Prophetic Wudu.',
      }),
      hadithRef('ibnmajah-425', {
        ur: 'تنبیہِ تحقیق: یہ روایت بہتے دریا پر بھی اسراف سے بچنے کے مضمون میں مشہور ہے مگر سنداً ضعیف ہے—وضو میں پانی بچانے کی اصل دلیل قرآن ۷:۳۱ اور بخاری ۲۰۱ ہے۔',
        en: 'Transparency note: Widely cited on avoiding waste even beside a flowing river; authentically graded Da’eef in isnad, while moderation rests firmly on Qur’an 7:31 and Bukhari 201.',
      }),
    ],
    faqs: [
      {
        id: 'water-q1',
        question: { ur: 'اگر ٹونٹی کم کھولنے میں ہر عضو پر پانی بہے نہیں بلکہ محض تر ہو جائے تو کیا وضو ہو جائے گا؟', en: 'Is merely wiping wet hands over arms and face enough to save water?' },
        answer: {
          ur: 'وضو میں چار فرائض میں سے سر کا مسح ہے، جبکہ چہرہ، بازو اور پاؤں کو "دھونا" فرض ہے—دھونے کا مطلب یہ ہے کہ کم از کم پانی کے قطرے عضو پر بہہ کر گزریں، صرف گیلا ہاتھ پھیر دینا کافی نہیں۔ نل ہلکا کھول کر ہاتھ سے پانی ملا کر بہانا کافی کفایت ہے۔',
          en: 'The face, arms, and feet must be washed (water flowing cleanly over them), not merely wiped like the head. Using a gentle trickle from the tap accomplishes both complete washing and minimal waste.',
        },
        reference: 'Linguistic and juristic meaning of Ghasl in Quran 5:6',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'مسواک یا اعضا ملتے وقت نل کھلا چھوڑ دینا جس سے کئی لیٹر پانی نالی میں بہہ جائے۔', en: 'Leaving the faucet running continuously while rubbing limbs or rinsing.' },
        correction: {
          ur: 'ہاتھ دھوتے یا خلال کرتے وقت نل ہلکا کر دیں یا بند کر کے صرف بوقتِ ضرورت کھولیں۔',
          en: 'Shut or lower the tap between steps so clean water is not wasted down the drain.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'ضعیف حدیث کو صحیح کہہ کر بیان نہ کرنا', en: 'Distinguishing Weak Narrations From Sahih Evidence' },
        body: {
          ur: 'احادیث بیان کرتے وقت صحیح، حسن اور ضعیف کا فرق واضح رکھنا علمی امانت ہے۔ پانی بچانا بے شک عظیم نیکی اور سنتِ نبوی (بخاری ۲۰۱) ہے، مگر سنن ابن ماجہ ۴۲۵ کو اس کے اصل درجے (ضعیف) کے ساتھ ہی بیان کیا جائے۔',
          en: 'Good Islamic pedagogy clearly distinguishes Sahih evidence (Bukhari 201) from weak reports (Ibn Majah 425) while upholding the clear Quranic rule against excess.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu mein pani ka istemal israf', 'Water Usage in Wudu', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 7. GHUSL FARAIZ AUR SUNNAT
  {
    id: 'ghusl-faraiz-aur-sunnat',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'ghusl',
    title: {
      ur: 'غسل کے فرائض، سنتیں اور مسنون طریقہ (جنابت سے پاکی)',
      en: 'Pillars & Sunnah Method of Ghusl (Ritual Purification Bath)',
    },
    shortSubtitle: {
      ur: 'کلی، ناک، پورے جسم پر پانی بہانا اور نبی ﷺ کا کامل غسلِ جنابت',
      en: 'Three core obligations and the exact step-by-step prophetic ritual bath',
    },
    briefIntro: {
      ur: 'حدثِ اکبر یعنی جنابت، حیض یا نفاس کے بعد نماز اور عبادت کے لیے غسل فرض ہوتا ہے۔ قرآن و سنت نے غسل کو انتہائی سادہ اور آسان رکھا ہے—نہ کہ وہم پر مبنی پیچیدہ رسم۔',
      en: 'Following major ritual impurity (Janabat, Haiz, or Nifas), Ghusl restores purity for prayer and worship. The Sunnah method is straightforward, thorough, and free from unnecessary complication.',
    },
    explanationSections: [
      {
        id: 'ghusl-pillars-faraiz',
        heading: { ur: 'غسل کے فرض ارکان', en: 'Obligatory Acts of Ghusl' },
        body: {
          ur: 'جسم کے ہر ظاہری بال اور جلد کے ہر حصے تک پانی پہنچانا اور غسل کی نیت کرنا اصل فرض ہے۔ فقہِ حنفی و حنبلی میں کلی کرنا اور ناک میں پانی ڈالنا بھی غسل میں فرض شمار ہوتا ہے کیونکہ منہ اور ناک کا اندرونی حصہ جسم کے ظاہری منافذ ہیں (جبکہ شوافع و مالکیہ کے ہاں کلی و استنشاق سنت ہیں؛ لہٰذا ہمیشہ کلی اور ناک صاف کرنا لازمی اپنائیں تاکہ تمام مکاتب کے مطابق غسل مکمل ہو):',
          en: 'Reaching water over every external hair and area of skin—alongside rinsing the mouth and nose (obligatory in Hanafi/Hanbali fiqh; emphasized Sunnah in Shafi’i/Maliki)—completes the essentials of Ghusl:',
        },
        bullets: [
          {
            ur: '۱۔ منہ بھر کر اچھی طرح کلی کرنا (روزہ نہ ہو تو غرارہ کرنا)۔',
            en: '1. Thoroughly rinse the inside of the mouth.',
          },
          {
            ur: '۲۔ ناک کے نرم حصے تک پانی چڑھا کر صاف کرنا۔',
            en: '2. Rinse the nostrils with water and clean gently.',
          },
          {
            ur: '۳۔ سر کے بالوں کی جڑوں سے لے کر پاؤں کے تلووں تک پورے جسم پر پانی بہانا (بغل، ناف، کانوں کے سوراخ و پشت اور انگوٹھی کے نیچے تک کوئی جگہ خشک نہ رہے)۔',
            en: '3. Wash the entire body from crown to soles so not a single dry spot remains (navel, underarms, behind ears, beneath rings, heels).',
          },
        ],
      },
      {
        id: 'ghusl-sunnah-order',
        heading: { ur: 'نبی اکرم ﷺ کا مسنون طریقہ غسل (بخاری ۲۴۸)', en: 'The Prophetic Sequence of Ghusl (Bukhari 248)' },
        body: {
          ur: 'ام المؤمنین عائشہؓ اور میمونہؓ کی روایات کے مطابق نبی ﷺ پہلے گٹوں تک دونوں ہاتھ دھوتے، پھر بائیں ہاتھ سے شرمگاہ اور جسم پر لگی نجاست صاف کرتے، پھر کامل وضو فرماتے (بعض اوقات پاؤں آخر میں دھوتے اگر پانی جمع ہونے کی جگہ ہو)، پھر بالوں کی جڑوں میں انگلیوں سے پانی کا خلال کر کے سر پر تین بار پانی ڈالتے، اور پھر پورے جسم پر—پہلے دائیں جانب پھر بائیں جانب—پانی بہاتے۔',
          en: 'According to Aisha and Maymunah (RA), the Prophet ﷺ washed his hands thrice, cleansed private parts and impurities with the left hand, performed complete Wudu (delaying feet until the end if water pooled), soaked the hair roots thoroughly before pouring three handfuls over the head, and then washed the right side followed by the left side of the body.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نیت اور ہاتھ و شرمگاہ کی صفائی', en: 'Intend Ghusl, Wash Hands & Cleanse Impurities' },
        detail: {
          ur: 'دل میں طہارت کی نیت کر کے بسم اللہ کہیں، ہاتھ تین بار دھوئیں اور شرمگاہ و جسم پر موجود ناپاکی دھو لیں۔',
          en: 'Make sincere intention, say Bismillah, wash both hands thrice, and thoroughly wash private parts and any dried residue.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'کمل وضو (کلی و ناک سمیت)', en: 'Perform Complete Wudu' },
        detail: {
          ur: 'نماز جیسا پورا وضو کریں، خاص کر اچھی طرح کلی کریں اور ناک میں پانی ڈالیں۔',
          en: 'Perform a full Wudu just as before prayer, rinsing the mouth and nostrils carefully.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'سر کی جڑیں اور پورا بدن دھونا', en: 'Drench Hair Roots & Wash Entire Body' },
        detail: {
          ur: 'انگلیوں سے بالوں کی جڑوں تک پانی پہنچا کر سر پر تین مرتبہ پانی ڈالیں، پھر دائیں کندھے سے شروع کر کے پورے جسم (اور پاؤں) پر اچھی طرح پانی بہائیں۔',
          en: 'Massage water to the scalp, pour water thrice over the head, then wash the right side, left side, and feet completely.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم جنابت کی حالت میں ہو تو خوب اچھی طرح پاکی (غسل) حاصل کرو۔',
        'And if you are in a state of janabah, then purify yourselves.',
        {
          ur: 'جنابت سے طہارت کے لیے پورے جسم کو دھونے (غسل) کی قطعی قرآنی فرضیت۔',
          en: 'Explicit Quranic obligation to bathe thoroughly after major impurity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-248', {
        ur: 'حضرت عائشہؓ کی تفصیلی روایت جس میں نبی ﷺ کے غسلِ جنابت کا مکمل قدم بہ قدم طریقہ منقول ہے۔',
        en: 'Core authentic Hadith outlining the complete Prophetic sequence for Ghusl.',
      }),
    ],
    faqs: [
      {
        id: 'ghusl-f-q1',
        question: { ur: 'کیا خواتین کے لیے جنابت کے غسل میں گندھے ہوئے بال کھولنا ضروری ہے؟', en: 'Must women undo braided hair for Ghusl of Janabat?' },
        answer: {
          ur: 'صحیح مسلم (۳۳۰) میں حضرت ام سلمہؓ کے سوال پر نبی ﷺ نے فرمایا کہ جنابت کے غسل میں چوٹی کھولنا ضروری نہیں بلکہ سر پر تین چلو پانی ڈال کر بالوں کی جڑیں تر کر لینا کافی ہے؛ البتہ حیض کے غسل میں بال کھول کر جڑیں دھونا زیادہ احتیاط و مسنون ہے۔',
          en: 'Sahih Muslim 330 explicitly permits leaving braids tied during Ghusl of Janabat so long as water reaches the scalp/roots; for post-menstruation Ghusl, loosening braids is recommended.',
        },
        reference: 'Sahih Muslim 330',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'غسل میں صرف شاور کے نیچے کھڑے ہو کر نکل آنا، کلی یا ناک صاف کرنا بھول جانا۔', en: 'Stepping quickly under a shower without rinsing the mouth and nostrils.' },
        correction: {
          ur: 'شاور یا ٹب میں غسل کرتے ہوئے کلی اور ناک میں پانی ڈالنا کبھی نہ بھولیں۔',
          en: 'Always rinse your mouth and nostrils intentionally inside every obligatory Ghusl.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'نل یا شاور کے نیچے غسل', en: 'Fard Validity Without Specific Order Under a Shower' },
        body: {
          ur: 'اگر کوئی کلی اور ناک میں پانی ڈال کر پورے جسم پر ہر بال اور جلد تک پانی بہا دے (مثلاً شاور یا دریا میں غوطہ) تو فرض غسل ادا ہو جاتا ہے، البتہ مسنون ترتیب (ہاتھ، شرمگاہ، وضو، سر، بدن) پر عمل کرنے سے سنت کا مکمل ثواب حاصل ہوتا ہے۔',
          en: 'If all skin, hair, mouth, and nostrils are thoroughly wetted, the minimum Fard obligation is met, while following the sequence earns full Prophetic Sunnah reward.',
        },
      },
    ],
    researchSources: makeResearchSources('ghusl ke faraiz aur sunnat', 'Pillars and Sunnah of Ghusl', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 8. GHUSL MEIN AAM GHALTIYAN
  {
    id: 'ghusl-mein-aam-ghaltiyan',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'ghusl',
    title: {
      ur: 'غسل میں عام غلطیاں اور بے بنیاد وہم',
      en: 'Common Mistakes in Ghusl & Unfounded Misconceptions',
    },
    shortSubtitle: {
      ur: 'غسل سے پہلے بدن پر صابن و تیل، ناف/کان کا خشک رہنا، اور فجر میں تاخیر',
      en: 'Clarifying soap usage, overlooked spots, delaying Ghusl past prayer & cultural myths',
    },
    briefIntro: {
      ur: 'غسلِ جنابت کے بارے میں عام لوگوں میں دو انتہائیں پائی جاتی ہیں: بعض لوگ جلد بازی میں ضروری حصے خشک چھوڑ دیتے ہیں یا نماز قضا کر دیتے ہیں، اور بعض بے جا وہموں میں مبتلا ہو کر بالٹیوں کی بالٹیاں ضائع کرتے ہیں۔',
      en: 'Muslims often swing between two extremes in Ghusl: rushing so spots remain dry or delaying Fajr out of reluctance, versus obsessing over non-existent rules and wasting gallons of water.',
    },
    explanationSections: [
      {
        id: 'ghusl-common-errors',
        heading: { ur: 'غسلِ فرض میں ہونے والی عام عملی و فکری غلطیاں', en: 'Frequent Practical and Conceptual Mistakes in Ghusl' },
        body: {
          ur: 'درج ذیل غلطیوں کی اصلاح ہر بالغ مسلمان کے لیے ضروری ہے:',
          en: 'Avoid these common pitfalls when taking a ritual bath:',
        },
        bullets: [
          {
            ur: 'غسل میں سستی کی وجہ سے فجر کی نماز قضا کر دینا: سردی یا شرم کی وجہ سے غسل مؤخر کر کے نماز کا وقت گزار دینا بہت بڑا گناہ ہے؛ گرم پانی یا انتہائی عذر (شدید بیماری) کی صورت میں تیمم کی رخصت موجود ہے مگر نماز قضا نہیں کی جا سکتی۔',
            en: 'Missing Fajr Out of Reluctance to Bathe: Never let laziness or embarrassment delay Ghusl until prayer time expires.',
          },
          {
            ur: 'کلی، ناک، ناف اور کانوں کے سوراخ بھول جانا: شاور کے نیچے ناف، بغلوں، ٹخنوں کے پچھلے حصے اور بالوں کی جڑوں تک ہاتھ پھیرنا ضروری ہے۔',
            en: 'Missing Hidden Areas: Always clean inside the navel, behind the ears, under jewelry/rings, between toes, and rinse mouth/nose.',
          },
          {
            ur: 'جنابت کی حالت میں کھانا، پینا یا بچے کو دودھ پلانا حرام سمجھنا: یہ غلط فہمی ہے! صحیح مسلم و بخاری کے مطابق حالتِ جنابت میں انسان کا بدن پاک ہے؛ وضو یا ہاتھ دھو کر کھانا پینا، کام کرنا اور سونا سب جائز ہے، صرف نماز، طواف اور مصحف چھونے کے لیے غسل ضروری ہے۔',
            en: 'Thinking a Junub Person Is Untouchable: Completely false! A person needing Ghusl is not physically contagious/unclean; they may eat, drink, sleep (preferably after Wudu), and nurse a child normally.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        185,
        'اللہ تمہارے ساتھ آسانی چاہتا ہے اور تمہارے ساتھ سختی نہیں چاہتا۔',
        'Allah intends for you ease and does not intend for you hardship.',
        {
          ur: 'دینِ اسلام کی آسانی اور بے جا وہموں و تکلفات کی نفی۔',
          en: 'Quranic axiom against turning purification into distressing hardship.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-201', {
        ur: 'نبی ﷺ صرف ایک صاع (تقریباً ڈھائی تین لیٹر) پانی سے پورا غسل فرما لیتے تھے—ہمارے غسل میں درجنوں لیٹر پانی بہانا خلافِ سنت ہے۔',
        en: 'Shows the Prophet ﷺ completed Ghusl cleanly with one Sa’ of water.',
      }),
      hadithRef('bukhari-248', {
        ur: 'واضح نبوی طریقہ جو ہر قسم کی الجھن اور تکلف سے پاک ہے۔',
        en: 'Clear canonical pattern eliminating guesswork in Ghusl.',
      }),
    ],
    faqs: [
      {
        id: 'ghusl-m-q1',
        question: { ur: 'کیا جنابت کے غسل میں صابن یا شیمپو لگانا جائز ہے؟', en: 'Can we use soap and shampoo during an obligatory Ghusl?' },
        answer: {
          ur: 'جی ہاں! صابن یا شیمپو استعمال کرنا بالکل جائز ہے، بشرطیکہ صابن لگانے کے بعد صاف پانی سے پورا جسم اس طرح دھو لیں کہ صابن صاف ہو جائے اور پاک پانی پورے جسم پر بہہ جائے۔',
          en: 'Yes. Using soap and shampoo is completely permissible so long as you thoroughly rinse all lather off with clean water afterwards.',
        },
        reference: 'Condition of Taharat: final rinse with pure water',
      },
      {
        id: 'ghusl-m-q2',
        question: { ur: 'اگر رات کو غسل فرض ہو جائے اور فوراً نہانا ممکن نہ ہو تو کیا کریں؟', en: 'If Ghusl becomes obligatory at night, must I bathe before going to sleep?' },
        answer: {
          ur: 'فوراً نہانا ضروری نہیں؛ شرمگاہ دھو کر وضو کر کے سو جانا صحیح بخاری (۲۸۸) سے ثابت ہے—البتہ صبح فجر کی نماز سے پہلے غسل کر کے نماز وقت پر ادا کرنا فرض ہے۔',
          en: 'You may wash private parts, perform Wudu, and sleep, then bathe before offering Fajr prayer.',
        },
        reference: 'Sahih al-Bukhari 288',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سمجھنا کہ غسل کے دوران کسی سے سلام یا بات نہیں کر سکتے، یا چمڑا کٹنے سے غسل ٹوٹ جاتا ہے۔', en: 'Thinking one cannot speak during Ghusl or that a minor cut invalidates a completed bath.' },
        correction: {
          ur: 'غسل کے دوران ضرورتاً بات کرنے میں کوئی حرج نہیں، اور غسل کے بعد زخم لگنے سے غسل نہیں ٹوٹتا (جنابت صرف دوبارہ ہم بستری یا احتلام/شہوت سے منی نکلنے پر لازم ہوتی ہے)۔',
          en: 'Speaking when needed is permissible, and only major Janabat (intercourse or sexual discharge of semen) requires repeating Ghusl.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'کانوں کی بالی اور انگوٹھی حرکت دینا', en: 'Moving Rings and Earrings' },
        body: {
          ur: 'اگر انگوٹھی یا کانوں کی بالی تنگ ہو اور نیچے پانی نہ پہنچے تو غسل کے دوران اسے تھوڑا گھما دیں تاکہ سوراخ اور اندرونی جلد تر ہو جائے۔',
          en: 'Wiggle tight rings or earrings slightly under running water to ensure complete skin contact.',
        },
      },
    ],
    researchSources: makeResearchSources('ghusl mein aam ghaltiyan', 'Common Mistakes in Ghusl', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 9. GHUSL KE BAAD WUZU
  {
    id: 'ghusl-ke-baad-wuzu',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'ghusl',
    title: {
      ur: 'کیا غسلِ فرض یا نفلی غسل کے بعد الگ سے وضو ضروری ہے؟',
      en: 'Is Separate Wudu Required After Performing Ghusl?',
    },
    shortSubtitle: {
      ur: 'صحیح احادیث اور ائمہ کرام کا متفقہ و تحقیقی فیصلہ',
      en: 'What Sahih Hadith teaches about praying immediately after an obligatory or Sunnah bath',
    },
    briefIntro: {
      ur: 'یہ بہت عام سوال ہے کہ جب انسان غسلِ جنابت (یا جمعہ کا غسل) کر لے تو کیا نماز پڑھنے سے پہلے دوبارہ وضو کرنا لازم ہے؟ رسول اللہ ﷺ کے عمل نے اس سوال کا بالکل واضح جواب دے دیا ہے۔',
      en: 'Many Muslims wonder whether they must perform a fresh Wudu after finishing Ghusl before praying. Authentic Prophetic narrations answer this clearly.',
    },
    explanationSections: [
      {
        id: 'ghusl-includes-wudu',
        heading: { ur: 'غسلِ فرض میں وضو خودبخود شامل ہے', en: 'Obligatory Ghusl Encompasses Wudu' },
        body: {
          ur: 'جامع الترمذی (۱۰۷) اور سنن ابی داؤد میں حضرت عائشہؓ بیان فرماتی ہیں کہ نبی اکرم ﷺ غسل کرنے کے بعد الگ سے وضو نہیں فرماتے تھے (اس کی حکمت یہ ہے کہ غسلِ جنابت میں تمام چاروں اعضائے وضو—چہرہ، بازو، سر اور پاؤں—پوری طرح دھل جاتے ہیں، اور مسنون غسل کے شروع میں تو ویسے ہی پورا وضو کیا جاتا ہے)۔ البتہ اگر غسل کے دوران یا بعد میں کوئی ناقضِ وضو (مثلاً ہوا خارج ہونا یا شرمگاہ کو بغیر حائل چھونا، جمہور کے نزدیک) پیش آ جائے تو پھر وضو کرنا ہوگا۔',
          en: 'Aisha (RA) narrated in Jami at-Tirmidhi (107, Sahih): "The Prophet ﷺ did not perform Wudu after Ghusl." Because complete Ghusl washes every obligatory limb of Wudu—and Sunnah Ghusl already includes full Wudu at the start—no second ablution is needed unless an actual nullifier (like passing wind) happens after finishing.',
        },
        bullets: [
          {
            ur: 'غسلِ جنابت/حیض: اگر غسل میں کلی، ناک اور پورا جسم دھویا اور درمیان میں وضو نہیں ٹوٹا تو اسی غسل سے بلا مزید وضو نماز پڑھ سکتے ہیں۔',
            en: 'Major Ghusl (Janabat/Haiz): Fully suffices for Salah without repeating Wudu, unless a nullifier occurs during/after the bath.',
          },
          {
            ur: 'سادہ ٹھنڈک یا جمعہ کا غسل: اگر جمعہ یا گرمی سے نہانے میں بھی وضو کے تمام اعضا (چہرہ، بازو، سر اور پاؤں) دھونے کی نیت/طہارت حاصل ہو جائے تو جمہور و احناف کے نزدیک نماز جائز ہے، تاہم مسنون غسل کے آغاز میں وضو کر لینا سب سے بہتر ہے۔',
            en: 'Friday / Cooling Bath: Performing Wudu at the beginning of a Friday bath or intending purification while washing all four Wudu areas allows praying directly—though a dedicated Wudu removes any scholarly caution if bathing purely to cool down without intention (for non-Hanafis).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم جنابت کی حالت میں ہو تو خوب اچھی طرح پاکی حاصل کرو۔',
        'And if you are in a state of janabah, then purify yourselves.',
        {
          ur: 'جب بڑا غسل طہارتِ اکبر کو دور کر دیتا ہے تو چھوٹی طہارت (وضو) اس کے اندر داخل ہو جاتی ہے۔',
          en: 'Major purification encompasses minor purification when the whole body is washed.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('tirmidhi-107', {
        ur: 'حضرت عائشہؓ کا صریح بیان: رسول اللہ ﷺ غسل کے بعد الگ سے وضو نہیں کرتے تھے۔',
        en: 'Explicit Sahih Hadith establishing no extra Wudu is required after Ghusl.',
      }),
      hadithRef('bukhari-248', {
        ur: 'نبی ﷺ غسلِ جنابت کے آغاز ہی میں وضو کر لیتے تھے، اس لیے بعد میں دوبارہ وضو کی حاجت نہ رہتی۔',
        en: 'Shows the Prophet ﷺ performed Wudu within the sequence of Ghusl itself.',
      }),
    ],
    faqs: [
      {
        id: 'after-ghusl-q1',
        question: { ur: 'اگر کوئی عام گرمی کی وجہ سے صابن لگا کر نہا لے، اس نے وضو نہ کیا ہو تو کیا وہ نماز پڑھ سکتا ہے؟', en: 'Can I pray after taking a regular non-Janabat shower with soap if I did not do Wudu separately?' },
        answer: {
          ur: 'فقہِ حنفی کے نزدیک اگر نہاتے وقت چہرہ، بازو، سر اور پاؤں سب اچھی طرح دھل گئے ہوں تو نماز جائز ہے؛ البتہ مالکی، شافعی و حنبلی علماء چونکہ وضو میں نیتِ طہارت فرض مانتے ہیں، اس لیے بہتر اور احتیاط یہی ہے کہ عام نہانے میں کم از کم طہارت کی نیت سے مسنون وضو شامل کر لیں۔',
          en: 'Hanafi fiqh considers the prayer valid since all limbs were washed; Maliki, Shafi’i, and Hanbali jurists require an intention of Wudu/Taharah, so starting your shower with a quick Wudu covers all opinions.',
        },
        reference: 'Comparative Sunni fiqh on Tadaakhul al-Taharah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'مکمل مسنون غسل کرنے کے بعد بھی فرض سمجھ کر دوبارہ نل پر وضو کرنا۔', en: 'Thinking a complete Sunnah Ghusl fails unless another full Wudu is done right after.' },
        correction: {
          ur: 'یہ خلافِ سنت تکلف ہے؛ حضرت عائشہؓ کی صحیح روایت کے مطابق دوبارہ وضو کی ضرورت نہیں جب تک کوئی ناقضِ وضو نہ ہوا ہو۔',
          en: 'Repeating Wudu unnecessarily contradicts Aisha’s (RA) clear report unless you broke Wudu at the end.',
        },
        reference: 'Jami at-Tirmidhi 107',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'غسل کے دوران شرمگاہ کو ہاتھ لگنا', en: 'Touching Private Parts During Ghusl' },
        body: {
          ur: 'اگر غسل کے آخر میں صفائی کرتے ہوئے شرمگاہ کو بغیر حائل ہاتھ لگ جائے تو شافعی و حنبلی فقہ میں احتیاطاً دوبارہ وضو کا مشورہ دیا جاتا ہے، جبکہ حنفی و مالکی میں نہیں ٹوٹتا۔ ابتدا میں صفائی کر کے پھر وضو و غسل کرنے سے یہ اختلاف بھی حل ہو جاتا ہے۔',
          en: 'Cleansing private parts FIRST and then performing Wudu and washing the body (the exact Prophetic order in Bukhari 248) avoids any scholarly difference regarding touch.',
        },
      },
    ],
    researchSources: makeResearchSources('ghusl ke baad wuzu', 'Wudu After Ghusl', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 10. TAYAMMUM PANI NA MILNA
  {
    id: 'tayammum-pani-na-milna',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'tayammum',
    title: {
      ur: 'پانی نہ ملنے کی صورت میں تیمم کا مسنون طریقہ اور احکام',
      en: 'Tayammum When Water Is Unavailable: Conditions & Sunnah Method',
    },
    shortSubtitle: {
      ur: 'تیمم کی نیت، ایک ضرب بمقابلہ دو ضرب، اور کن چیزوں سے تیمم جائز ہے',
      en: 'Allowable earth materials, searching for water & Prophetic one-strike method',
    },
    briefIntro: {
      ur: 'اسلامی شریعت میں نماز کسی حال میں معاف نہیں، مگر اللہ تعالیٰ نے پانی دستیاب نہ ہونے یا شدید عذر کی صورت میں پاک مٹی یا زمین کے ذریعے تیمم کی عظیم رخصت عطا فرمائی ہے۔',
      en: 'Prayer is never suspended in Islam; whenever water is genuinely unavailable or inaccessible within reasonable distance, Allah grants the concession of dry purification (Tayammum).',
    },
    explanationSections: [
      {
        id: 'when-water-unavailable',
        heading: { ur: 'پانی نہ ملنے کی شرعی شرائط', en: 'When Water Unavailability Justifies Tayammum' },
        body: {
          ur: 'محض کاہلی یا ٹھنڈے پانی سے بچنے کے لیے تیمم جائز نہیں۔ پانی نہ ملنے کی درست صورتیں یہ ہیں: (۱) سفر یا جنگل/شہر میں پانی بالکل موجود نہ ہو، تلاش کے باوجود نہ ملے۔ (۲) پانی اتنی قلیل مقدار میں ہو کہ پینے کے کام آئے اور وضو سے جان خطرے میں پڑے۔ (۳) کنویں یا ٹینک کے قریب جانا کسی دشمن، درندے یا شدید خطرے کی وجہ سے ممکن نہ ہو۔ (۴) پانی خریدنا استطاعت سے باہر مہنگا ہو یا وقتِ نماز اتنا تنگ ہو کہ پانی لانے تک نماز قضا ہو جائے (کچھ علماء وقت کی تنگی میں بھی رخصت دیتے ہیں، جبکہ جمہور میں تلاش کے بعد رخصت ہے)۔',
          en: 'Mere laziness does not permit Tayammum. Legitimate absence of water occurs when: no usable water exists after a reasonable search; limited water is needed strictly to survive thirst; accessing water poses danger to life or property; or water is completely cut off across travel/hospital facilities.',
        },
      },
      {
        id: 'tayammum-method-earth',
        heading: { ur: 'تیمم کرنے کا صحیح نبوی طریقہ (صحیح بخاری ۳۴۶)', en: 'The Prophetic Method of Tayammum (Bukhari 346)' },
        body: {
          ur: 'حضرت عمار بن یاسرؓ کی صحیح حدیث کے مطابق تیمم کا نہایت سادہ طریقہ یہ ہے: دل میں نیت کر کے بسم اللہ پڑھیں، پاک مٹی، ریت، گرد یا زمین کی جنس (پتھر، کچی اینٹ، گرد آلود دیوار) پر دونوں ہتھیلیاں ایک مرتبہ ماریں، ہتھیلیوں پر پھونک مار کر زائد مٹی جھاڑ دیں، پھر چہرے پر مسح کریں اور دونوں ہاتھوں کی ہتھیلیوں سے کلائیوں تک مسح کریں۔ (نوٹ: فقہِ حنفی و شافعی میں دو ضرب—ایک چہرے کے لیے اور دوسری کہنیوں سمیت بازوؤں کے لیے—معمول ہے، جبکہ حدیثِ عمارؓ سے ایک ضرب اور کلائی تک مسح واضح ثابت ہے)۔',
          en: 'Per the Sahih narration of Ammar ibn Yasir (Bukhari 346): say Bismillah with intention, strike both palms once upon clean earth/dust/stone, lightly blow off excess dust, wipe the face once, and wipe the backs of both hands up to the wrists. (Note: Hanafi and Shafi’i schools prescribe two strikes wiping up to the elbows, whereas Hanbali and Ahl al-Hadith follow the one-strike-to-wrists wording of Bukhari 346).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'تلاشِ آب اور نیتِ تیمم', en: 'Verify Water Unavailability & Make Intention' },
        detail: {
          ur: 'قریبی جگہ پانی تلاش کر لیں، پھر طہارت کی نیت کر کے بسم اللہ کہیں۔',
          en: 'Check reasonably nearby for water; once confirmed unavailable, intend Tayammum and say Bismillah.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'پاک مٹی یا زمین پر ہاتھ مارنا اور جھاڑنا', en: 'Strike Clean Earth & Lightly Blow Dust' },
        detail: {
          ur: 'دونوں ہتھیلیاں پاک مٹی، ریت یا پتھر پر ماریں اور ہلکی سی پھونک سے فالتو گرد جھاڑ دیں۔',
          en: 'Press both palms onto pure soil, sand, or stone surface, then blow lightly so mud does not cake the face.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'چہرے اور ہاتھوں کا مسح', en: 'Wipe Face and Hands' },
        detail: {
          ur: 'دونوں ہتھیلیوں سے پورا چہرہ مسح کریں، پھر بائیں ہتھیلی سے دائیں ہاتھ کی پشت اور دائیں سے بائیں کی پشت کلائیوں تک مسح کریں۔',
          en: 'Wipe across the entire face once, then wipe the back of the right hand with the left palm and vice versa.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم پانی نہ پاؤ تو پاک مٹی سے تیمم کر لو، پس اپنے چہروں اور ہاتھوں کا اس سے مسح کر لو۔',
        'And find no water, then seek clean earth and wipe over your faces and hands with it.',
        {
          ur: 'پانی نہ ملنے پر تیمم کی قرآنی مشروعیت اور حدود (چہرہ اور ہاتھ) کا بیان۔',
          en: 'Establishes Tayammum directly when water is absent and defines wiping face and hands.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-346', {
        ur: 'حضرت عمارؓ کو نبی ﷺ نے عملی طور پر ایک مرتبہ زمین پر ہاتھ مار کر پھونک مارنا، پھر چہرہ اور کلائیوں تک ہاتھ مسح کرنا سکھایا۔',
        en: 'Explicitly demonstrates the single-strike Prophetic method for Tayammum.',
      }),
      hadithRef('bukhari-337', {
        ur: 'نبی ﷺ نے فرمایا: میرے لیے ساری زمین مسجد اور پاک (تیمم کا ذریعہ) بنا دی گئی ہے۔',
        en: 'Proves the universality of pure earth for Tayammum when water is missing.',
      }),
    ],
    faqs: [
      {
        id: 'tayam-water-q1',
        question: { ur: 'کیا ہوائی جہاز یا ٹرین میں سیٹ یا پلاسٹک کی دیوار پر ہاتھ مار کر تیمم ہو سکتا ہے؟', en: 'Can we make Tayammum on an airplane seat or painted wall?' },
        answer: {
          ur: 'صرف صاف لکڑی، پلاسٹک یا ریشمی کپڑے پر تیمم نہیں ہوتا کیونکہ وہ زمین (صعید) کی جنس سے نہیں؛ البتہ اگر کسی پتھر (ماربل/سیمنٹ/کچی اینٹ) یا اس پر جمی قدرتی گرد پر ہاتھ ماریں تو جائز ہے۔ ہوائی جہاز میں وضو خانہ موجود ہوتا ہے اس لیے پانی کے ہوتے ہوئے تیمم جائز نہیں، جب تک پانی بالکل ختم نہ ہو۔',
          en: 'Tayammum requires earth-derived material (soil, stone, unglazed clay, brick, cement, natural dust)—not plain plastic or cloth. Also remember airplanes and trains almost always have washroom water available for Wudu.',
        },
        reference: 'Quran 5:6 (Sa’eedan Tayyiba)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'گاڑی یا ٹرین کے سفر میں پانی دستیاب ہونے کے باوجود محض سستی کی وجہ سے تیمم کر لینا۔', en: 'Doing Tayammum on a train or highway trip merely out of convenience despite available taps.' },
        correction: {
          ur: 'مسافر ہونے کا مطلب تیمم کی عام اجازت نہیں؛ جب تک پانی نہ ملے یا شدید نقصان کا اندیشہ نہ ہو، وضو ہی فرض ہے۔',
          en: 'Travel alone does not allow Tayammum when washrooms and bottled water are accessible.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'ایک ضرب بمقابلہ دو ضرب اور کلائی بمقابلہ کہنی', en: 'One Strike vs Two Strikes Method' },
        body: {
          ur: 'صحیح بخاری (۳۴۶) میں عمارؓ کی حدیث میں ایک ضرب اور کلائی تک مسح ہے (جو حنبلی و محدثین کا مسلک ہے)، جبکہ حنفی و شافعی فقہاء دو ضرب (دوسری بار کہنیوں سمیت بازو مسح) اختیار کرتے ہیں۔ ہر دو صورتوں میں شریعت کے دلائل کا احترام کریں۔',
          en: 'Both methods—one strike to the wrists (Bukhari 346) and two strikes including elbows (Hanafi/Shafi’i)—are well-known recognized Sunni positions.',
        },
      },
    ],
    researchSources: makeResearchSources('tayammum ka tariqa pani na milna', 'Tayammum Without Water', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 11. TAYAMMUM BIMARI MEIN
  {
    id: 'tayammum-bimari-mein',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'tayammum',
    title: {
      ur: 'بیماری، شدید سردی اور پانی سے نقصان کی صورت میں تیمم کے مسائل',
      en: 'Tayammum During Illness, Extreme Cold & Medical Harm',
    },
    shortSubtitle: {
      ur: 'کب بیمار یا زخمی شخص وضو و غسل کی بجائے تیمم کر سکتا ہے؟',
      en: 'When illness, infection risk, or fatal cold justifies substituting dry purification',
    },
    briefIntro: {
      ur: 'اگر پانی موجود تو ہو لیکن اس کے استعمال سے بیماری بڑھنے، جان جانے یا زخم خراب ہونے کا واقعی طبی خطرہ ہو، تو شریعت جان بچانے کے لیے پانی ترک کر کے تیمم کرنے کی اجازت دیتی ہے۔',
      en: 'Even when water is physically present, Islam authorizes Tayammum whenever using water threatens serious medical harm, worsens illness, or exposes someone to dangerous cold without heating.',
    },
    explanationSections: [
      {
        id: 'tayammum-medical-cold',
        heading: { ur: 'بیماری اور سخت سردی کی شرعی رخصت', en: 'Shariah Concession for Sickness and Extreme Cold' },
        body: {
          ur: 'سنن ابی داؤد (۳۳۴، صحیح) میں حضرت عمرو بن العاصؓ کا مشہور واقعہ ہے کہ غزوۂ ذات السلاسل کی سخت سرد رات میں ان پر غسل واجب ہو گیا؛ انہوں نے جان کے خوف سے غسل کے بجائے تیمم کر کے فجر کی نماز پڑھا دی۔ جب نبی ﷺ سے اس کی خبر پہنچی تو آپ ﷺ مسکرائے اور کوئی انکار نہیں فرمایا۔ اسی طرح اگر ڈاکٹر کہے کہ پانی لگنے سے بخار، چوٹ یا بیماری بگڑے گی، اور گرم پانی میسر نہ ہو یا وضو بھی نقصان دہ ہو، تو تیمم بالکل جائز ہے۔',
          en: 'In Sunan Abu Dawood (334, Sahih), Amr ibn al-As (RA) needed Ghusl on an intensely cold military night; fearing death from freezing water, he performed Tayammum and led Fajr, and the Prophet ﷺ smiled in approval upon hearing of it. Whenever reliable medical advice or clear experience warns that water will worsen illness or delay healing—and safe warm water cannot be used—Tayammum is valid.',
        },
        bullets: [
          {
            ur: 'کامل عذر بمقابلہ جزوی زخم: اگر صرف ایک بازو یا پاؤں زخمی ہے اور باقی اعضا دھوئے جا سکتے ہیں تو باقی اعضا دھو کر زخمی جگہ پر مسح (یا پٹی پر مسح) کریں؛ تیمم صرف تب ہے جب اکثر بدن پر پانی نقصان دہ ہو یا کوئی عضو بالکل دھونے و مسح کے قابل نہ ہو۔',
            en: 'Partial vs Total Excuse: If only one hand or foot is injured, wash healthy limbs normally and wipe over the bandage—only switch completely to Tayammum when most parts cannot touch water or warming/washing is impossible.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        4,
        43,
        'اور اگر تم بیمار ہو یا سفر پر ہو۔۔۔ اور پانی نہ پاؤ تو پاک مٹی سے تیمم کر لو۔',
        'And if you are ill or on a journey... and find no water, then seek clean earth...',
        {
          ur: 'آیتِ تیمم میں بیماری کو مستقل طور پر رخصت کا سبب قرار دیا گیا ہے۔',
          en: 'Explicitly pairs sickness alongside travel/water absence as grounds for Tayammum.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-334', {
        ur: 'سخت سردی اور جان کے خطرے پر حضرت عمرو بن العاصؓ کے تیمم کو نبی ﷺ نے برقرار رکھا۔',
        en: 'Validates substituting Tayammum for Ghusl when freezing water poses serious physical danger.',
      }),
      hadithRef('abudawud-336', {
        ur: 'سر کے زخم والے صحابی کے واقعے میں نبی ﷺ نے فرمایا کہ ان کے لیے زخم پر پٹی باندھ کر مسح کرنا اور باقی جسم دھونا کافی تھا (حسن حدیث)۔',
        en: 'Establishes the mercy principle in Shariah: wounded limbs should be bandaged and wiped, not forced into harmful washing.',
      }),
    ],
    faqs: [
      {
        id: 'tayam-sick-q1',
        question: { ur: 'اگر ہسپتال میں مریض بستر سے نہ اٹھ سکے اور ہاتھ میں ڈرپ (کینولا) لگی ہو تو وہ نماز کیسے پڑھے؟', en: 'How should a bedridden hospital patient with an IV cannula purify themselves?' },
        answer: {
          ur: 'اگر ممکن ہو تو کوئی گھر والا گیلے کپڑے یا اسپرے سے وضو کے اعضا دھو/پونچھ دے اور کینولا والی پٹی پر مسح کر لے۔ اگر پانی نقصان دہ ہو یا کوئی مددگار نہ ہو تو کمرے میں رکھی پاک مٹی، پتھر یا ٹائل/دیوار کی مٹی سے تیمم کر کے وقت پر نماز پڑھیں؛ نماز ہرگز نہ چھوڑیں۔',
          en: 'If safe, an attendant can help wash healthy areas while wiping over the IV dressing. If water is medically harmful or unreachable, keep a clean stone or soil tray beside the bed for Tayammum.',
        },
        reference: 'Quran 64:16 (Fear Allah as much as you are able)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ہلکی سی سردی میں گیزر یا پانی گرم کرنے کی سہولت ہوتے ہوئے بھی محض سستی سے تیمم کر لینا۔', en: 'Performing Tayammum due to cold weather when warm/heated water is readily available at home.' },
        correction: {
          ur: 'جب گھر میں پانی گرم کرنا ممکن ہو اور جان یا صحت کا خطرہ نہ ہو تو تیمم جائز نہیں؛ حضرت عمروؓ کے واقعے میں پانی گرم کرنے کا کوئی انتظام نہ تھا۔',
          en: 'When you have a hot shower or stove at home, Tayammum for cold weather is invalid.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'طبی مشورے کی اہمیت', en: 'Medical Judgment Matters' },
        body: {
          ur: 'جلدی امراض، سرجری کے ٹانکوں یا فریکچر میں ڈاکٹر کی ہدایت پر عمل کریں کہ پانی نقصان دہ ہے یا نہیں؛ شریعت نے جان اور صحت کی حفاظت کو اولین ترجیح دی ہے۔',
          en: 'Follow a trustworthy physician’s guidance regarding stitches, casts, or surgical sites—Islamic law prioritizes preserving health.',
        },
      },
    ],
    researchSources: makeResearchSources('bimari mein tayammum', 'Tayammum in Illness', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 12. TAYAMMUM TOOTNE KE MASAIL
  {
    id: 'tayammum-tootne-ke-masail',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'tayammum',
    title: {
      ur: 'تیمم ٹوٹنے کے مسائل، پانی مل جانا اور تیمم سے متعدد نمازیں',
      en: 'What Breaks Tayammum, Finding Water & Praying Multiple Prayers',
    },
    shortSubtitle: {
      ur: 'جن صورتوں سے تیمم باطل ہوتا ہے اور پانی ملنے پر نماز کے دوران کا حکم',
      en: 'Nullifiers of Tayammum, recovering water mid-prayer & Hanafi vs Jumhur rulings',
    },
    briefIntro: {
      ur: 'تیمم پانی کا عارضی بدل ہے۔ اس لیے یہ جاننا ضروری ہے کہ تیمم کن چیزوں سے ٹوٹتا ہے، کیا ایک تیمم سے کئی نمازیں پڑھی جا سکتی ہیں، اور اگر نماز پڑھتے ہوئے یا نماز کے بعد پانی مل جائے تو کیا حکم ہوگا۔',
      en: 'Tayammum is a substitute for water. Understanding what cancels it, how many prayers a single Tayammum covers, and what happens if water arrives mid-prayer resolves common uncertainties.',
    },
    explanationSections: [
      {
        id: 'tayammum-nullifiers',
        heading: { ur: 'تیمم توڑنے والی تین بنیادی صورتیں', en: 'Three Things That Invalidate Tayammum' },
        body: {
          ur: 'درج ذیل تین صورتوں میں تیمم ختم ہو جاتا ہے:',
          en: 'Tayammum remains valid until one of three events occurs:',
        },
        bullets: [
          {
            ur: '۱۔ ہر وہ چیز جو وضو توڑتی ہے: مثلاً ہوا نکلنا، پیشاب، پاخانہ، گہری نیند—اور اگر تیمم غسل کے بدل میں تھا تو دوبارہ جنابت لاحق ہونے سے۔',
            en: '1. Any Nullifier of Wudu (passing wind, urine, deep sleep)—or any cause of Ghusl if it substituted for a ritual bath.',
          },
          {
            ur: '۲۔ پانی کا دستیاب و قابلِ استعمال ہو جانا: جیسے ہی پاک پانی مل جائے اور بیماری/سردی کا عذر ختم ہو جائے، تیمم خودبخود ختم ہو جاتا ہے۔',
            en: '2. Water Availability / Recovery: The moment usable water is found or illness heals, the substitute expires.',
          },
          {
            ur: '۳۔ کیا وقت نکلنے سے تیمم ٹوٹ جاتا ہے؟ جمہور (حنفیہ کے نزدیک) ایک تیمم سے جب تک پانی نہ ملے یا حدث نہ ہو کئی نمازیں پڑھ سکتے ہیں (کیونکہ تیمم پانی کا قائم مقام ہے)؛ جبکہ شافعی و مالکیہ ہر فرض نماز کے وقت نیا تیمم لازم قرار دیتے ہیں تاکہ ہر وقت پانی دوبارہ تلاش کیا جائے۔',
            en: '3. Expiry of Prayer Time (Scholarly View): Hanafi jurists allow praying multiple Fard and Nafl prayers on one Tayammum until water appears or Wudu breaks; Shafi’i and Maliki jurists require renewing Tayammum for each Fard prayer after re-checking for water.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم پانی نہ پاؤ تو پاک مٹی سے تیمم کر لو۔۔۔ اللہ تم پر تنگی نہیں ڈالنا چاہتا بلکہ تمہیں پاک کرنا چاہتا ہے۔',
        '...and find no water, then seek clean earth... Allah does not intend to make difficulty for you, but He intends to purify you.',
        {
          ur: 'تیمم پانی نہ ملنے سے مشروط ہے، لہٰذا پانی ملتے ہی اصل طہارت (وضو/غسل) لوٹ آتی ہے۔',
          en: 'Conditioning Tayammum upon absence of water means finding water restores the original duty.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-337', {
        ur: 'پاک مٹی کو اس امت کے لیے حقیقی مطہر (پاک کرنے والا) قرار دیا گیا ہے، جب تک پانی نہ ملے۔',
        en: 'Pure earth serves as genuine purification until usable water becomes available.',
      }),
      hadithRef('abudawud-334', {
        ur: 'جب تک عذر برقرار رہے، تیمم پر پڑھی گئی نماز مکمل اور معتبر رہتی ہے۔',
        en: 'Confirms prayers offered via valid Tayammum remain completely accepted.',
      }),
    ],
    faqs: [
      {
        id: 'tayam-b-q1',
        question: { ur: 'اگر تیمم کر کے نماز پڑھ لی اور کچھ دیر بعد پانی مل گیا تو کیا وہ نماز لوٹانی ہوگی؟', en: 'If water becomes available after completing prayer with Tayammum, must the prayer be repeated?' },
        answer: {
          ur: 'نہیں! متفقہ طور پر وہ نماز بالکل درست ادا ہو چکی، اس کے لوٹانے کی قطعاً ضرورت نہیں (سنن ابی داؤد ۳۳۸، صحابہؓ کے واقعے میں نبی ﷺ نے دو مرتبہ نہ لوٹانے کا حکم دیا)۔',
          en: 'No. Your completed prayer is completely valid and accepted; never repeat it (Sunan Abi Dawood 338).',
        },
        reference: 'Sunan Abi Dawood 338',
      },
      {
        id: 'tayam-b-q2',
        question: { ur: 'اگر عین نماز کے اندر ہی پانی آ جائے تو کیا کریں؟', en: 'What if water arrives while I am already in the middle of praying with Tayammum?' },
        answer: {
          ur: 'فقہِ حنفی و حنبلی میں پانی میسر آتے ہی تیمم ٹوٹ جاتا ہے، اس لیے نماز توڑ کر وضو کر کے دوبارہ پڑھیں؛ جبکہ مالکی و شافعی فقہاء کہتے ہیں کہ شروع کی ہوئی نماز مکمل کر لے اور اگلی نماز کے لیے وضو کرے۔',
          en: 'Hanafi and Hanbali scholars say finding water mid-prayer ends Tayammum, so leave and make Wudu; Shafi’i and Maliki scholars allow finishing the current prayer.',
        },
        reference: 'Comparative Sunni fiqh on discovering water during Salah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سمجھنا کہ تیمم سے پڑھی ہوئی نماز عارضی ہے اور بعد میں پانی ملنے پر تمام نمازیں قضا کرنی پڑیں گی۔', en: 'Assuming prayers prayed with valid Tayammum are incomplete and must be repeated once water returns.' },
        correction: {
          ur: 'ایسا ہرگز نہیں! تیمم مکمل طہارت ہے؛ عذر کے تحت پڑھی گئی نماز اللہ کے ہاں مکمل قبول ہے اور اسے لوٹایا نہیں جاتا۔',
          en: 'Tayammum is complete legal purification in that circumstance; do not repeat previously offered prayers.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'ہر نماز کے لیے نیا تیمم کرنا بہتر احتیاط', en: 'Renewing Search for Water Before Each Prayer' },
        body: {
          ur: 'اگرچہ فقہِ حنفی میں ایک تیمم کئی نمازوں کے لیے کافی ہے جب تک ناقض نہ ہو، مگر ہر نماز کا وقت داخل ہونے پر پانی کی موجودگی دوبارہ چیک کر لینا تمام ائمہ کے نزدیک نہایت احتیاط کا عمل ہے۔',
          en: 'Even if your school permits praying multiple prayers on one Tayammum, re-checking whether water is newly available when each prayer time enters honors every methodology.',
        },
      },
    ],
    researchSources: makeResearchSources('tayammum tootne ke masail', 'Nullifiers of Tayammum', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 13. ISTINJA NAJASAT AUR TAHARAT MASAIL
  {
    id: 'istinja-najasat-aur-taharat-masail',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'استنجاء کے مسائل، نجاست کی اقسام اور طہارت کا اصول',
      en: 'Istinja, Types of Impurities (Najasat) & Purification Principles',
    },
    shortSubtitle: {
      ur: 'پانی اور ٹشو (استجمار) سے صفائی، حقیقی و حکمی نجاست اور بائیں ہاتھ کا استعمال',
      en: 'Using water vs tissue/stones (Istijmar), visible vs invisible impurity & left-hand rule',
    },
    briefIntro: {
      ur: 'طہارت کی بنیاد نجاستوں سے صحیح طریقے پر پاک ہونا ہے۔ پیشاب و پاخانہ کے بعد استنجاء میں معمولی سی لاپرواہی قبر کے عذاب اور نماز کی خرابی کا سبب بن سکتی ہے، جبکہ شریعت نے صفائی کے لیے پانی اور خشک چیزوں (ٹشو/ڈھیلے) دونوں کے احکام واضح فرمائے ہیں۔',
      en: 'Cleanliness begins with properly removing physical impurity (Najasah). Carelessness regarding urine droplets is warned against gravely in Sahih Hadith, while Shariah regulates both water (Istinja) and dry tissue/stones (Istijmar).',
    },
    explanationSections: [
      {
        id: 'istinja-water-dry',
        heading: { ur: 'پانی اور خشک چیز (ٹشو/ڈھیلے) سے استنجاء کے اصول', en: 'Rules for Cleaning With Water (Istinja) vs Tissue (Istijmar)' },
        body: {
          ur: 'پانی سے استنجاء کرنا سب سے افضل اور مکمل صفائی کا ذریعہ ہے۔ البتہ اگر پانی نہ ہو یا ضرورت پڑے تو کم از کم تین بار صاف ٹشو پیپر یا پاک ڈھیلے سے اس طرح صفائی کرنا کہ نجاست کا اثر ختم ہو جائے (استجمار) بھی شرعاً جائز ہے—البتہ ہڈی، گوبر، کھانے کی چیزوں اور دائیں ہاتھ سے استنجاء کرنا ممنوع ہے (صحیح مسلم ۶۰۶)۔',
          en: 'Water (Istinja) is the superior cleaner. When clean water is unavailable, using pure tissue, dry cloth, or three clean stones (Istijmar) until the surface is clean is also valid—strictly avoiding bones, dung, food items, or using the right hand.',
        },
        bullets: [
          {
            ur: 'پیشاب کی چھینٹوں سے حفاظت: صحیح بخاری (۲۱۶) کے مطابق قبر کے عذاب کا ایک بڑا سبب پیشاب کے چھینٹوں سے نہ بچنا ہے، لہٰذا بیٹھ کر اور احتیاط سے پیشاب کریں تاکہ کپڑوں یا بدن پر چھینٹے نہ پڑیں۔',
            en: 'Guarding Against Urine Splashes: Sahih al-Bukhari (216) warns of severe torment for negligence regarding urine—squat/sit calmly to prevent splatter.',
          },
          {
            ur: 'گھبراہٹ میں ہر نمی کو نجاست نہ سمجھیں: بعض لوگ صرف استنجاء کر کے پانی کا چھینٹا لگاتے ہیں اور وہم کرتے ہیں—اگر وضو یا کپڑے پر صاف پانی لگا ہو تو وہ پاک ہے۔',
            en: 'Pure Water Splashes: Clean tap splashes from washing do not turn clothes impure.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        9,
        108,
        'اس میں ایسے لوگ ہیں جو خوب پاک صاف رہنا پسند کرتے ہیں، اور اللہ خوب پاکیزگی اختیار کرنے والوں کو پسند فرماتا ہے۔',
        'Within it are men who love to purify themselves; and Allah loves those who purify themselves.',
        {
          ur: 'اہلِ قبا کی تعریف کیونکہ وہ پانی سے کامل استنجاء کر کے پاکیزگی کا اہتمام کرتے تھے۔',
          en: 'Praises the companions of Quba for meticulous cleanliness using water.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-216', {
        ur: 'دو قبروں میں عذاب کی خبر دی گئی جن میں سے ایک پیشاب کی چھینٹوں سے احتیاط نہیں کرتا تھا۔',
        en: 'Grave Prophetic warning to guard body and clothing carefully from urine.',
      }),
      hadithRef('muslim-606', {
        ur: 'تین پاک چیزوں سے استنجاء، دائیں ہاتھ سے استنجاء کی ممانعت، اور ہڈی و گوبر استعمال نہ کرنے کا نبوی قانون۔',
        en: 'Details minimum 3 wipes in Istijmar, left-hand etiquette, and forbidden materials.',
      }),
    ],
    faqs: [
      {
        id: 'ist-q1',
        question: { ur: 'کیا صرف ٹشو پیپر استعمال کرنے کے بعد پانی سے نہ دھویا جائے تو نماز ہو جائے گی؟', en: 'Is prayer valid if someone cleans with dry toilet paper without water when traveling or abroad?' },
        answer: {
          ur: 'اگر نجاست صرف خروج کے مقام تک محدود رہی (اردگرد نہیں پھیلی) اور کم از کم تین بار صاف ٹشو سے اچھی طرح خشک صفائی کر لی گئی تو جمہور فقہاء کے نزدیک وہ جگہ حکماً پاک شمار ہوتی ہے اور نماز ہو جاتی ہے، اگرچہ پانی اور ٹشو دونوں جمع کرنا سب سے کامل طریقہ ہے۔',
          en: 'Yes, if the discharge did not spread extensively beyond the exit and is thoroughly wiped clean with at least three sheets until clean, Istijmar is valid across the majority of jurists—though using water afterward is best.',
        },
        reference: 'Sahih Muslim 606; Fiqh of Istijmar',
      },
      {
        id: 'ist-q2',
        question: { ur: 'کیا ہر بار استنجاء کرنے سے وضو ٹوٹ جاتا ہے یا استنجاء الگ سے وضو کی طرح ہے؟', en: 'Must we perform Istinja before every single Wudu even if we did not use the restroom?' },
        answer: {
          ur: 'نہیں! استنجاء صرف قضائے حاجت (پیشاب/پاخانہ) کے بعد ہوتا ہے۔ اگر آپ کو صرف ہوا خارج ہوئی یا نیند آ گئی تو استنجاء کی بالکل ضرورت نہیں—صرف وضو کریں۔',
          en: 'No! Istinja is ONLY for removing urine or stool. If Wudu broke solely by passing wind or sleeping, you do NOT need to wash private parts—simply make Wudu.',
        },
        reference: 'Authentic Sunnah separation between Istinja and Wudu',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ہوا خارج ہونے پر بھی بار بار باتھ روم جا کر استنجاء کرنا ضروری سمجھنا۔', en: 'Going to the restroom to wash private parts every time one passes wind before Wudu.' },
        correction: {
          ur: 'ہوا خارج ہونے سے کوئی نجاست نہیں نکلتی، اس لیے استنجاء واجب یا سنت نہیں بلکہ بدعت/تکلف ہے؛ صرف نیا وضو کریں۔',
          en: 'Passing wind leaves no physical impurity; never do Istinja for wind—just make Wudu.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'صفائی کے بعد تھوڑا پانی کپڑوں پر چھڑک لینے کا نبوی طریقہ', en: 'Sprinkling Water to Defeat Doubts' },
        body: {
          ur: 'اگر کسی کو استنجاء کے بعد کپڑوں پر نمی کا وہم رہتا ہو تو شرمگاہ اور انڈرویئر کے اوپر تھوڑا سا پاک پانی چھڑک لینے کا عمل مسند احمد و ابو داؤد میں منقول ہے تاکہ دل مطمئن رہے کہ یہ گیلا پن پانی کا ہے، پیشاب کا نہیں۔',
          en: 'Sprinkling a drop of clean water over undergarments after Istinja helps those prone to doubt know any moisture felt afterward is clean water.',
        },
      },
    ],
    researchSources: makeResearchSources('istinja aur najasat ke masail', 'Istinja and Purity', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 14. PESHAB KE QATRE
  {
    id: 'peshab-ke-qatre',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'پیشاب کے قطرے (سلس البول) کے مریض کے لیے وضو و نماز کے احکام',
      en: 'Urine Drops & Incontinence (Ma’zur / Chronic Excuse) Rulings',
    },
    shortSubtitle: {
      ur: 'کب مستقل قطروں والا شخص "معذور" شمار ہوتا ہے اور کپڑوں کی پاکی کیسے رکھے',
      en: 'Legal threshold for permanent excuse (Ma’zur), pads/tissues & praying on time',
    },
    briefIntro: {
      ur: 'بڑھاپے، پروسٹیٹ یا بعض طبی مسائل کی وجہ سے کئی افراد کو پیشاب کے قطرے مسلسل یا بے قابو ٹپکتے رہتے ہیں۔ شریعتِ مطہرہ نے ایسے معذور مریض کو نماز چھوڑنے نہیں دیا بلکہ غیر معمولی آسانی عطا فرمائی ہے۔',
      en: 'Medical conditions, prostate issues, or aging cause involuntary urine dripping for many believers. Islamic jurisprudence provides clear, compassionate relief so they never despair of Salah.',
    },
    explanationSections: [
      {
        id: 'salis-bawl-mazur',
        heading: { ur: 'مسلسل قطروں کی دو عملی صورتیں (عام بمقابلہ معذور)', en: 'Two Clear Scenarios: Temporary Dripping vs Permanent Excuse' },
        body: {
          ur: 'ہر شخص کا حکم اس کی کیفیت کے مطابق الگ ہے:',
          en: 'Rulings depend on whether the drops stop after a few minutes or continue uncontrollably:',
        },
        bullets: [
          {
            ur: '۱۔ اگر قطرے صرف قضائے حاجت کے بعد چند منٹ آ کر بند ہو جاتے ہیں: تو آپ "معذور" نہیں؛ نماز سے دس پندرہ منٹ پہلے باتھ روم جائیں، استنجاء کر کے ٹشو رکھ لیں، اور جب یقین ہو جائے کہ قطرے رک گئے تو وضو کر کے نماز پڑھیں۔',
            en: '1. Temporary Post-Void Dripping: If drops stop within 5–10 minutes, use the restroom earlier before prayer time, place clean tissue inside to protect clothing, then perform Wudu once dripping halts.',
          },
          {
            ur: '۲۔ اگر مرض اتنا شدید ہو کہ ایک پورا نماز کا وقت (مثلاً ظہر سے عصر تک) قطرے اتنی دیر بھی نہ رکیں کہ وضو کر کے فرض نماز پڑھی جا سکے: تو آپ شرعی "معذور" (صاحبِ عذر) ہیں! معذور کا حکم یہ ہے کہ صفائی کر کے پیڈ یا کپڑا رکھ لے، ہر نماز کا وقت شروع ہونے پر نیا وضو کرے، پھر اس پورے وقت کے اندر چاہے قطرے نکلتے رہیں اس کا وضو برقرار رہے گا (مستحاضہ کی حدیث کی بنیاد پر—بخاری ۳۰۶)۔',
            en: '2. Continuous Incontinence (Ma’zur): If leakage persists so you cannot remain dry long enough to make Wudu and pray an entire prayer window, you qualify as legally excused (Ma’zur). Use a pad/liner to keep outer clothes clean, make a fresh Wudu once each prayer time enters, and pray both Fard and Nafl calmly even if drops occur mid-prayer.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        64,
        16,
        'پس جہاں تک تم سے ہو سکے اللہ سے ڈرو (طاقت بھر حکم پر عمل کرو)۔',
        'So fear Allah as much as you are able.',
        {
          ur: 'شرعی تکلیف طاقت کے مطابق ہے؛ بیماری پر انسان کا بس نہیں، اس لیے اللہ تعالیٰ نے معذور پر غیر ممکن شرط نہیں رکھی۔',
          en: 'Establishes that Allah never obligates beyond one’s physical capacity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-305', {
        ur: 'استحاضہ (مسلسل بیماری کے خون) والی صحابیہ کو ہر نماز کے لیے وضو کر کے نماز ادا کرنے کا نبوی حکم—یہی تمام دائمی رطوبت کے مریضوں کی شرعی بنیاد ہے۔',
        en: 'Prophetic precedent for chronic medical discharges (Istihaza): clean, guard clothing, do Wudu per prayer time, and pray normally.',
      }),
    ],
    faqs: [
      {
        id: 'qatre-q1',
        question: { ur: 'معذور شخص اگر ظہر کے وضو سے عصر کی نماز پڑھنا چاہے تو کیا جائز ہے؟', en: 'Can an excused (Ma’zur) person pray Asr using the Wudu made for Zuhr?' },
        answer: {
          ur: 'حنفی و حنبلی فقہاء کے نزدیک نماز کا وقت ختم ہوتے ہی معذور کا وضو ٹوٹ جاتا ہے، اس لیے ہر فرض نماز کے وقت نیا وضو کرنا ضروری ہے؛ جبکہ مالکیہ وقت کے نکلنے سے نہیں بلکہ صرف دوسرے عام ناقض سے توڑتے ہیں۔ ہر نماز کے لیے نیا وضو کرنا حدیث کے مطابق سب سے محفوظ ہے۔',
          en: 'Hanafi, Shafi’i, and Hanbali schools require making a fresh Wudu once the next prayer time enters (following the Istihaza Hadith).',
        },
        reference: 'Sahih al-Bukhari (Kitab al-Wudu / Istihaza)',
      },
      {
        id: 'qatre-q2',
        question: { ur: 'اگر ٹشو پر قطرہ لگ جائے تو کیا ہر بار کپڑے یا انڈرویئر بدلنے ہوں گے؟', en: 'If a urine drop hits a protective liner or pad, must outer trousers be washed?' },
        answer: {
          ur: 'اگر آپ نے اندر ٹشو یا پیڈ رکھا ہوا ہے تو وہ نجاست کو کپڑوں تک پہنچنے سے روک لے گا۔ نماز سے پہلے صرف ناپاک ٹشو نکال کر نیا پاک ٹشو رکھ لیں، اوپری کپڑے پاک ہی رہیں گے۔',
          en: 'No! Wearing a disposable tissue or medical liner keeps undergarments and trousers completely pure; simply swap the liner before Wudu.',
        },
        reference: 'Ease of removing localized Najasah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'قطروں کے ڈر یا کپڑے ناپاک ہونے کے خوف سے ہفتوں نماز ہی چھوڑ دینا۔', en: 'Abandoning daily prayers altogether because of involuntary urinary dripping.' },
        correction: {
          ur: 'کسی حال میں نماز معاف نہیں؛ شریعت نے معذور کا آسان قانون دیا ہے، فوراً اس پر عمل کرتے ہوئے پانچوں نمازیں قائم کریں۔',
          en: 'Never drop Salah; utilize the Prophetic Ma’zur concession with pads and per-prayer Wudu.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'محض ٹھنڈک کے احساس کو قطرہ نہ سمجھیں', en: 'Do Not Confuse Normal Coolness With a Drop' },
        body: {
          ur: 'بعض اوقات استنجاء کے بعد محض ہوا یا ٹھنڈک سے ایسا لگتا ہے کہ قطرہ آیا ہے حالانکہ حقیقت میں کچھ نہیں ہوتا۔ جب تک یقین نہ ہو، صرف وہم پر بار بار چیک نہ کریں۔',
          en: 'Ignore faint illusions of moisture after Wudu unless you experience clear, certain leakage.',
        },
      },
    ],
    researchSources: makeResearchSources('peshab ke qatre aur wuzu', 'Urine Drops Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 15. MANI MAZI WADI
  {
    id: 'mani-mazi-wadi',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'منی، مذی اور ودی کا فرق اور ہر ایک کا شرعی حکم (وضو یا غسل)',
      en: 'Difference Between Mani, Mazi & Wadi — Purity, Wudu & Ghusl Rulings',
    },
    shortSubtitle: {
      ur: 'تینوں رطوبتوں کی پہچان، کپڑوں پر لگنے کا حکم اور غسل بمقابلہ وضو',
      en: 'Identifying semen vs pre-ejaculate vs post-urine fluid and their exact rulings',
    },
    briefIntro: {
      ur: 'نوجوانوں اور عام مسلمانوں میں سب سے زیادہ الجھن اس بات پر ہوتی ہے کہ شرمگاہ سے نکلنے والی سفید یا لیس دار رطوبت سے غسل فرض ہوتا ہے یا صرف وضو کافی ہے؟ منی، مذی اور ودی کا فرق جاننے سے بے شمار لوگ بلا وجہ بار بار غسل کرنے کی مشقت سے بچ جاتے ہیں۔',
      en: 'Confusion between three distinct bodily fluids causes thousands of Muslims either to take unnecessary Ghusl every day or accidentally pray without Ghusl when required. Clarifying Mani, Mazi, and Wadi brings immediate peace of mind.',
    },
    explanationSections: [
      {
        id: 'three-fluids-comparison',
        heading: { ur: 'تینوں رطوبتوں کی واضح پہچان اور حکم', en: 'Clear Comparison of the Three Discharges' },
        body: {
          ur: 'فقہ و حدیث میں تینوں الگ الگ رطوبتیں ہیں جن کے احکام بالکل جدا ہیں:',
          en: 'Hadith and Islamic jurisprudence clearly distinguish three different fluids:',
        },
        bullets: [
          {
            ur: '۱۔ منی (Semen): یہ گاڑھی، سفید (خواتین میں زردی مائل پتلی) رطوبت ہے جو بھرپور شہوت و لذت کے ساتھ اچھل کر (یا خواب میں احتلام کی صورت میں) نکلتی ہے اور اس کے بعد شہوت ٹھنڈی پڑ جاتی ہے۔ حکم: منی نکلنے سے غسل فرض ہو جاتا ہے (اور کپڑے پر لگے تو اسے دھو لینا چاہیے، خشک ہونے پر کھرچنے کی اجازت بھی حدیث میں ہے مگر دھونا افضل ہے)۔',
            en: '1. Mani (Semen): Thick whitish discharge expelled with climax/orgasm followed by physical relaxation (or noticed upon waking from a wet dream). Ruling: Mandatory GHUSL.',
          },
          {
            ur: '۲۔ مذی (Pre-ejaculate / Prostatic Fluid): یہ پتلی، شفاف اور لیس دار رطوبت ہے جو شہوانی خیالات، بیوی سے بوس و کنار یا معمولی تحریک کے وقت بغیر جھٹکے کے نکلتی ہے اور انسان کو اکثر اس کے نکلنے کا احساس بھی نہیں ہوتا۔ حکم: مذی سے غسل فرض نہیں ہوتا! البتہ مذی ناپاک ہے اور وضو توڑ دیتی ہے—اس لیے شرمگاہ دھو کر وضو کر لینا کافی ہے (بخاری ۲۶۹)، اور کپڑے پر لگے تو اس حصے پر پانی چھڑک/دھو لیں۔',
            en: '2. Mazi (Pre-ejaculate): Thin, clear, sticky fluid released during arousal, romantic thoughts, or foreplay without climax. Ruling: Does NOT require Ghusl! It is impure and breaks Wudu—simply wash the private area, sprinkle/wash the spot on clothes, and make Wudu (Bukhari 269).',
          },
          {
            ur: '۳۔ ودی (Wadi): یہ سفید گاڑھی رطوبت ہے جو کبھی پیشاب کے فوراً بعد، یا بھاری وزن اٹھانے یا کمزوری کی وجہ سے بغیر کسی شہوت کے نکلتی ہے۔ حکم: ودی پیشاب کی طرح ناپاک ہے، اس سے غسل واجب نہیں ہوتا—صرف استنجاء کر کے وضو کرنا کافی ہے۔',
            en: '3. Wadi: Thick white non-sexual discharge occasionally passing right after urination or heavy lifting. Ruling: No Ghusl; treated like urine—wash cleanly and perform Wudu.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم جنابت کی حالت میں ہو تو خوب اچھی طرح پاکی (غسل) حاصل کرو۔',
        'And if you are in a state of janabah, then purify yourselves.',
        {
          ur: 'جنابت (جو منی یا جماع سے ہوتی ہے) پر غسل کا حکم، جبکہ دیگر چھوٹے احداث پر صرف وضو ہے۔',
          en: 'Ghusl applies specifically to Janabat (intercourse or emission of Mani).',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-269', {
        ur: 'حضرت علیؓ کو کثرت سے مذی آتی تھی؛ نبی ﷺ نے انہیں واضح فرمایا کہ اس پر اپنی شرمگاہ دھوئیں اور صرف وضو کریں (غسل کی ضرورت نہیں)۔',
        en: 'Explicitly distinguishes Mazi from Mani: Ali (RA) was commanded simply to wash his private part and make Wudu, not Ghusl.',
      }),
    ],
    faqs: [
      {
        id: 'mmw-q1',
        question: { ur: 'اگر نیند سے جاگنے پر کپڑوں میں تری محسوس ہو مگر خواب یاد نہ ہو تو کیا غسل ہوگا؟', en: 'If I wake up and find wetness on clothes without remembering a dream, is Ghusl obligatory?' },
        answer: {
          ur: 'اگر یقین ہو کہ وہ منی کی علامت (گاڑھاپن، بو یا خشک ہونے پر سفید نشانات) رکھتی ہے تو احتیاطاً و وجوباً غسل کرے؛ اور اگر پتلی لیس دار مذی ہو تو صرف دھونا اور وضو کافی ہے؛ شک کی صورت میں غسل کر لینا احتیاط ہے (سنن ابی داؤد ۲۳۶)۔',
          en: 'If the moisture shows clear signs of semen (Mani), perform Ghusl even if the dream isn’t remembered. If clearly thin Mazi or mere sweat, no Ghusl is needed. When genuinely uncertain between Mani and Mazi, performing Ghusl is safe caution (Abu Dawood 236).',
        },
        reference: 'Sunan Abi Dawood 236',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'معمولی شہوانی خیال یا بیوی سے گفتگو پر نکلنے والی مذی پر ہر بار غسل واجب سمجھ کر نہانا۔', en: 'Taking full Ghusl multiple times a week due to Mazi (pre-ejaculate).' },
        correction: {
          ur: 'صحیح بخاری (۲۶۹) کے مطابق مذی سے کبھی غسل فرض نہیں ہوتا، صرف شرمگاہ دھو کر وضو کرنا کافی ہے۔',
          en: 'Remember Bukhari 269: Mazi ONLY requires washing the area and making Wudu.',
        },
        reference: 'Sahih al-Bukhari 269',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'کپڑوں پر مذی لگنے میں آسانی', en: 'Ease Regarding Mazi on Garments' },
        body: {
          ur: 'سنن ابی داؤد (۲۱۰، حسن) میں نبی ﷺ نے کپڑے پر مذی لگنے پر فرمایا کہ بس چلو بھر پانی لے کر اس جگہ پر چھڑک دو جہاں مذی لگی ہو—کیونکہ یہ اکثر پیش آنے والی رطوبت ہے اور شریعت نے اس میں آسانی رکھی ہے۔',
          en: 'Hadith reports in Abu Dawood and Tirmidhi indicate sprinkling a handful of water over the spot where Mazi touched the garment is sufficient.',
        },
      },
    ],
    researchSources: makeResearchSources('mani mazi wadi ka farq', 'Mani, Mazi & Wadi Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 16. KAPRON BADAN KI NAPAKI
  {
    id: 'kapron-badan-ki-napaki',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'کپڑوں، بستر اور بدن کی ناپاکی پاک کرنے کا صحیح طریقہ',
      en: 'How to Purify Impure Clothes, Bedding & Body Surfaces',
    },
    shortSubtitle: {
      ur: 'حقیقی نجاست دھونا، واشنگ مشین کا حکم، اور بستر و گدے پاک کرنے کا آسان طریقہ',
      en: 'Removing visible vs dried impurity, modern washing machines & purifying mattresses',
    },
    briefIntro: {
      ur: 'نماز کے لیے جس طرح جسم کا وضو ضروری ہے، اسی طرح پہنے ہوئے کپڑوں اور نماز کی جگہ کا ظاہری نجاست سے پاک ہونا بھی شرط ہے۔ ہر کپڑے کو تین تین مرتبہ نچوڑ کر وہم میں پڑنے کے بجائے مسنون اصول جاننا بے حد سہولت پیدا کرتا ہے۔',
      en: 'Valid Salah requires clean garments and a pure praying spot alongside ritual ablution. Knowing authentic guidelines for washing fabrics, mattresses, and using modern washing machines eliminates needless superstition.',
    },
    explanationSections: [
      {
        id: 'cleaning-fabrics-principle',
        heading: { ur: 'ناپاکی دور کرنے کا اصل قرآنی و نبوی اصول', en: 'Core Principle for Cleansing Physical Impurities' },
        body: {
          ur: 'جس کپڑے یا بدن پر ناپاکی (پیشاب، پاخانہ، خونِ حیض، شراب، کتے کا لعاب وغیرہ) لگ جائے، اسے پاک کرنے کا معیار نجاست کی اصل عین، اس کا رنگ اور بو ختم کرنا ہے:',
          en: 'Purity returns as soon as the physical substance, smell, and color of the impurity are washed away with pure water:',
        },
        bullets: [
          {
            ur: 'مرئی نجاست (جو نظر آئے، جیسے خون یا گندگی): اسے صاف پانی سے مل کر دھوئیں یہاں تک کہ نجاست اور اس کی بدبو زائل ہو جائے (اگر دھونے کے بعد محض ہلکا سا داغ رہ جائے جو صاف کرنے سے نہ جائے تو وہ معاف ہے—سنن ابی داؤد ۳۶۵، بخاری ۳۰۷ کے مضمون کے مطابق)۔',
            en: 'Visible Impurity: Scrub and rinse until the substance and odor disappear; faint stubborn discoloration left after thorough washing (like period stain) is excused.',
          },
          {
            ur: 'شیرخوار بچے کا پیشاب: دودھ پیتے (غیر ٹھوس غذا کھانے والے) لڑکے کا پیشاب کپڑے پر لگے تو اس پر محض پانی چھڑک دینا کافی ہے، جبکہ بچی کے پیشاب کو دھونا سنت ہے (صحیح بخاری ۲۲۳)۔',
            en: 'Nursing Baby Urine: For a baby boy eating only milk, sprinkling water over the area suffices; for a baby girl, wash the area (Bukhari 223).',
          },
          {
            ur: 'آٹومیٹک واشنگ مشین: جب مشین میں کپڑے ڈیٹرجنٹ کے ساتھ دھل کر دو یا تین سائیکل میں صاف پانی سے کھنگالے (Rinse & Spin) جاتے ہیں تو تمام کپڑے مکمل طور پر پاک ہو جاتے ہیں۔ احتیاط صرف یہ ہے کہ اگر کسی کپڑے پر بہت زیادہ پاخانہ وغیرہ لگا ہو تو مشین میں ڈالنے سے پہلے اسے نل پر دھو لیں۔',
            en: 'Automatic Washing Machines: Rinsing clean items through fill-and-drain spin cycles with pure water thoroughly purifies them; just pre-rinse heavy solid filth before tossing into the drum.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        74,
        4,
        'اور اپنے کپڑوں کو پاک رکھیے۔',
        'And your clothing purify.',
        {
          ur: 'نبوت کے ابتدائی احکام میں ہی لباس کی طہارت کا واضح قرآنی حکم نازل ہوا۔',
          en: 'One of the earliest Quranic directives commanding garments be kept pure.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-223', {
        ur: 'حضرت ام قیسؓ کا دودھ پیتا بیٹا نبی ﷺ کی گود میں پیشاب کر دیتا ہے تو آپ ﷺ پانی منگوا کر صرف اس جگہ چھڑک دیتے ہیں، اسے رگڑ کر دھونے کی تکلیف نہیں اٹھاتے۔',
        en: 'Demonstrates prophetic ease with infant boys’ urine compared to older children.',
      }),
    ],
    faqs: [
      {
        id: 'kapra-q1',
        question: { ur: 'اگر بھاری گدے (میٹرس) یا صوفے پر بچہ پیشاب کر دے تو اسے کیسے پاک کریں؟', en: 'How do we purify a heavy mattress or sofa that cannot fit in a washing machine?' },
        answer: {
          ur: 'متاثرہ حصے کو صاف کپڑے یا اسفنج سے دبا کر جذب کریں، پھر تھوڑا صاف پانی ڈال کر دوبارہ خشک صاف تولیے سے خوب جذب کریں اور اس عمل کو ۲ سے ۳ بار دہرائیں یہاں تک کہ بو اور اثر ختم ہو جائے؛ اس کے بعد وہ حصہ پاک ہے۔ مزید تسلی کے لیے خشک ہونے پر اوپر پاک چادر یا جاے نماز بچھا کر نماز پڑھی جا سکتی ہے۔',
          en: 'Blot the area dry, apply clean water and blot repeatedly with clean towels 2–3 times until odor and urine residue are removed, then let it air dry. Placing a clean sheet or prayer mat on top afterward ensures complete peace.',
        },
        reference: 'Fiqh al-Taharah on non-immersible furnishings',
      },
      {
        id: 'kapra-q2',
        question: { ur: 'کیا عام پسینہ، تھوک، بلی کا جھوٹا یا معمولی گرد و غبار کپڑے ناپاک کرتے ہیں؟', en: 'Do sweat, saliva, street dust, or a pet cat touching clothes make them impure?' },
        answer: {
          ur: 'نہیں! پسینہ، انسان کا تھوک، بلی (سنن ابی داؤد ۷۵، طوافیہ ہیں) اور عام مٹی سب پاک ہیں۔ بلا وجہ کپڑے بدلنے کے وہم میں نہ پڑیں۔',
          en: 'No! Human sweat, saliva, ordinary street dust, and contact with a house cat are all ritually pure (Abu Dawood 75).',
        },
        reference: 'Sunan Abi Dawood 75 (Cats are among those who go around you)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'گمان کرنا کہ اگر ایک قطرہ ناپاکی کپڑے کو لگ جائے تو پورا سوٹ یا گھر کا سارا فرش ناپاک ہو جاتا ہے۔', en: 'Thinking a tiny drop of urine makes the entire outfit, washing basket, or whole carpet impure.' },
        correction: {
          ur: 'نجاست صرف اسی مخصوص حصے پر ہوتی ہے جہاں لگی ہو؛ صرف اتنا حصہ دھو لینے سے پورا کپڑا پاک رہتا ہے۔',
          en: 'Impurity stays localized only on the exact spot it touched; wash that spot rather than discarding or rewashing whole wardrobes.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'معاف شدہ معمولی مقدار (فقہِ حنفی بمقابلہ جمہور)', en: 'Trace Excused Amounts' },
        body: {
          ur: 'فقہِ حنفی میں سخت احتیاط کے ساتھ ایک درہم (ہتھیلی کے گڑھے) سے کم پھیلی ہوئی نجاست سے نماز اگرچہ مکروہِ تحریمی یا تنزیہی ہوتی ہے مگر ٹوٹتی نہیں، جبکہ جمہور علماء ہر معلوم مقدار کو دھونا ضروری سمجھتے ہیں۔ اصول سب کے نزدیک یہی ہے کہ جب بھی ناپاکی معلوم ہو جائے تو فوراً دھو کر پاک کپڑوں میں نماز ادا کریں۔',
          en: 'All schools emphasize removing any known impurity before praying; whenever noticed, rinse the spot cleanly.',
        },
      },
    ],
    researchSources: makeResearchSources('kapron ki napaki pak karne ka tariqa', 'Purifying Clothes & Surfaces', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 17. TAHARAT HAIZ NIFAS BRIEF
  {
    id: 'taharat-haiz-nifas-brief',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'طہارت میں حیض، نفاس اور استحاضہ کے بنیادی مسائل (مختصر تعارف)',
      en: 'Purity Essentials of Haiz, Nifas & Istihaza (Brief Taharat Overview)',
    },
    shortSubtitle: {
      ur: 'خون بند ہونے کی پہچان، غسلِ طہارت اور تلاوت و دعا کی اجازت',
      en: 'Recognizing end of menstruation, purifying Ghusl & permissible acts of remembrance',
    },
    briefIntro: {
      ur: 'طہارت کے عمومی باب میں خواتین کے لیے ماہواری (حیض)، ولادت کے بعد کے خون (نفاس) اور بیماری کے خون (استحاضہ) کے بنیادی فرق اور پاکی کی علامت جاننا ضروری ہے تاکہ وہ عبادات اور گھریلو معاملات اعتماد سے ادا کر سکیں۔ (تفصیلی احکام کیٹیگری ۰۹ میں الگ موجود ہیں)۔',
      en: 'Within purification rules, knowing the key distinction between menstrual bleeding (Haiz), postpartum bleeding (Nifas), and irregular bleeding (Istihaza)—alongside how purity is confirmed—prevents needless skipping or doubting of worship.',
    },
    explanationSections: [
      {
        id: 'taharat-women-bleed-diff',
        heading: { ur: 'طہارت کی علامت اور تینوں حالتوں کا بنیادی فرق', en: 'Confirming Purity & Core Difference Among the Three States' },
        body: {
          ur: 'حیض ماہانہ فطری خون ہے اور نفاس بچے کی پیدائش کے بعد آنے والا خون ہے (اس کی زیادہ سے زیادہ عام حد چالیس دن ہے)۔ ان دونوں حالتوں میں نماز معاف ہے اور روزہ بعد میں قضا ہوگا۔ جب خون مکمل بند ہو جائے یا سفید رطوبت (القصة البيضاء) ظاہر ہو جائے یا خشک صاف روئی نظر آئے، تو فوراً غسل کر کے نماز شروع کی جاتی ہے۔ اس کے برعکس استحاضہ بیماری کا مسلسل خون ہے جو مقررہ عادت یا حد سے بڑھ کر آتا رہے؛ اس میں نماز ترک نہیں کی جاتی بلکہ ہر نماز کے وقت صفائی کر کے وضو کر کے نماز پڑھی جاتی ہے۔',
          en: 'Haiz (regular menstruation) and Nifas (postpartum bleeding, typically up to 40 days maximum) pause Salah (no makeup) and Ramadan fasts (made up later). Once bleeding fully stops—signaled by total dryness or clean white discharge—the woman takes Ghusl immediately and resumes prayer. Istihaza (irregular medical bleeding) does NOT stop Salah or fasting: she wears protection and performs Wudu for each prayer time.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        222,
        'وہ آپ سے حیض کے بارے میں پوچھتے ہیں، کہہ دیجیے وہ گندگی (تکلیف) کی حالت ہے، پس حیض کی حالت میں عورتوں سے الگ رہو اور ان کے قریب نہ جاؤ یہاں تک کہ وہ پاک ہو جائیں۔',
        'And they ask you about menstruation. Say, "It is harm, so keep away from wives during menstruation. And do not approach them until they are pure."',
        {
          ur: 'قرآنِ مجید نے حیض سے مکمل طہارت (خون رکنے اور غسل) کو ازدواجی تعلق اور کامل پاکی کا معیار قرار دیا۔',
          en: 'Quranic standard connecting the end of menstruation and ritual bathing to full purity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-304', {
        ur: 'نبی ﷺ نے فرمایا: جب حیض آئے تو نماز چھوڑ دو، اور جب اس کی مدت گزر جائے تو خون دھو کر (غسل کر کے) نماز پڑھو۔',
        en: 'Clear prophetic rule: pause prayer during Haiz, then bathe and resume once the cycle ends.',
      }),
      hadithRef('bukhari-321', {
        ur: 'حضرت عائشہؓ کا بیان کہ ہمیں حیض میں چھوٹے ہوئے روزوں کی قضا کا حکم دیا جاتا تھا، نماز کی قضا کا حکم نہیں دیا جاتا تھا۔',
        en: 'Clarifies why missed Ramadan fasts are made up while prayers missed during Haiz are forgiven.',
      }),
    ],
    faqs: [
      {
        id: 't-haiz-q1',
        question: { ur: 'اگر حیض کا خون دن ڈوبنے سے کچھ دیر پہلے یا عشاء کے آخر میں بند ہو تو کون سی نمازیں پڑھنی ہوں گی؟', en: 'If menstruation ends shortly before Maghrib or Fajr, which prayer must be offered?' },
        answer: {
          ur: 'جس نماز کا وقت ابھی باقی ہو—اور کم از کم ایک تکبیرِ تحریمہ یا ایک رکعت جتنا وقت غسل سمیت مل جائے—وہ نماز پڑھنا لازم ہو جاتی ہے۔ اکثر علماء عصر سے پہلے پاک ہونے پر ظہر اور عصر، اور فجر سے پہلے پاک ہونے پر مغرب و عشاء پڑھنے کی نصیحت کرتے ہیں، جبکہ فقہِ حنفی میں صرف اسی موجودہ وقت کی نماز لازم ہے۔',
          en: 'Once purified before a prayer window expires, immediately perform Ghusl and offer the current prayer (Hanafi); Maliki, Shafi’i, and Hanbali scholars also include the paired earlier prayer (Zuhr with Asr, or Maghrib with Isha) based on Companion verdicts.',
        },
        reference: 'Sahih athar of Ibn Abbas & Abdur-Rahman ibn Awf; Hanafi fiqh',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'نفاس میں خون بیس یا پچیس دن میں بند ہو جانے کے باوجود ۴۰ دن پورے ہونے کے انتظار میں نماز چھوڑے رکھنا۔', en: 'Waiting a fixed 40 days after childbirth to resume Salah even if Nifas bleeding stopped completely on day 20.' },
        correction: {
          ur: 'چالیس دن زیادہ سے زیادہ حد ہے، کم سے کم کی کوئی حد نہیں! جس دن بھی خون رک جائے اسی دن غسل کر کے نماز شروع کر دیں۔',
          en: '40 days is the maximum limit, not a minimum; the day bleeding stops permanently, bathe and pray.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'مکمل تفصیلی گائیڈ', en: 'Full Guide Available in Women’s Fiqh' },
        body: {
          ur: 'حیض و نفاس میں قرآنِ مجید پڑھنے، مسجد میں داخلے اور عدت کی تمام تفصیلات کیٹیگری ۰۹ (خواتین کے خاص مسائل) کے مکمل مضمون میں ملاحظہ فرمائیں۔',
          en: 'See Category 09 ("Women’s Specific Rulings") for complete coverage of Quran recitation, mosque entry, and Iddat.',
        },
      },
    ],
    researchSources: makeResearchSources('taharat haiz nifas istihaza', 'Brief Purity Overview of Haiz & Nifas', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 18. ZAKHM PLASTER BANDAGE
  {
    id: 'zakhm-plaster-bandage',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'زخم، پٹی (جبیرہ)، پلاسٹر اور ٹانکوں پر مسح کے احکام',
      en: 'Wiping Over Wounds, Bandages (Jabirah), Casts & Stitches',
    },
    shortSubtitle: {
      ur: 'اگر چوٹ پر پانی لگانا نقصان دہ ہو تو وضو و غسل کیسے مکمل کیا جائے؟',
      en: 'How to complete Wudu and Ghusl safely over medical casts, dressings, and healing stitches',
    },
    briefIntro: {
      ur: 'ہڈی ٹوٹنے پر پلاسٹر چڑھا ہو، سرجری کے ٹانکے ہوں یا ہاتھ پاؤں کے زخم پر بینڈیج بندھی ہو تو نمازی پریشان ہو جاتا ہے کہ وضو کیسے کرے؟ اسلام نے زخم اور پٹی پر مسح (مسح علی الجبیرہ) کی بے حد آسان رخصت رکھی ہے۔',
      en: 'When a limb is wrapped in a cast, surgical dressing, or adhesive bandage that cannot safely be submerged, Shariah authorizes gently wiping over the covering instead of washing the injured skin.',
    },
    explanationSections: [
      {
        id: 'jabirah-how-to-wipe',
        heading: { ur: 'پٹی اور پلاسٹر پر مسح کرنے کا طریقہ', en: 'Rules for Wiping Over Bandages and Casts' },
        body: {
          ur: 'جب کسی فرض عضو (چہرہ، بازو، پاؤں یا سر) پر پٹی، پلاسٹر یا بینڈ ایڈ لگی ہو اور اسے کھولنا یا اس پر پانی ڈالنا نقصان دہ ہو، تو پٹی کے اردگرد کا تمام صحیح و تندرست حصہ عام طریقے سے دھوئیں اور صرف پٹی/پلاسٹر کے اوپری حصے پر گیلا ہاتھ پھیر لیں (مسح کر لیں)۔',
          en: 'Wash all healthy exposed skin surrounding the injury normally, then pass a damp hand over the surface of the bandage or cast. You do not remove healing stitches or risk ruining a cast.',
        },
        bullets: [
          {
            ur: 'وضو کا پہلے ہونا شرط نہیں: موزوں کے برعکس، زخم اچانک لگتا ہے اس لیے پٹی باندھتے وقت باوضو ہونا شرط نہیں ہے۔',
            en: 'No Prior Wudu Needed: Unlike leather socks, injuries happen unexpectedly—you do NOT need to have had Wudu when the bandage or cast was applied.',
          },
          {
            ur: 'مدت کی کوئی قید نہیں: جب تک زخم یا پلاسٹر کی ضرورت باقی رہے (چند دن یا کئی ہفتے)، پٹی پر مسح جائز رہتا ہے، وضو و غسل دونوں میں۔',
            en: 'No 24-Hour / 3-Day Time Limit: Wiping over a medical bandage remains permissible in both Wudu and Ghusl for as long as the injury requires protection.',
          },
          {
            ur: 'اگر کھلا زخم ہو اور پٹی نہ ہو: اگر کھلے زخم پر مسح کرنا بھی نقصان دہ ہو تو اس کے پاس کی جلد دھو لیں اور زخم کو چھوڑ دیں (یا بعض علماء زخم کی جگہ کے بدلے تیمم کی اضافی احتیاط بتاتے ہیں، مگر حنفی و مالکی میں صرف باقی اعضا دھونا کافی ہے)۔',
            en: 'If an uncovered wound cannot even tolerate light wiping, wash around it and skip touching the wound itself (Shafi’i/Hanbali jurists add a dry Tayammum alongside washing healthy parts).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        195,
        'اور اپنے ہاتھوں سے اپنے آپ کو ہلاکت میں نہ ڈالو۔',
        'And do not throw [yourselves] with your [own] hands into destruction.',
        {
          ur: 'خود کو طبی نقصان پہنچانے کی ممانعت؛ چنانچہ زخم پر نقصان دہ پانی نہ ڈالا جائے۔',
          en: 'Prohibits inflicting medical harm upon oneself.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-336', {
        ur: 'زخمی صحابی کے غسل سے وفات پر نبی ﷺ نے فرمایا کہ ان کے لیے زخم پر پٹی باندھ کر اس پر مسح کرنا اور باقی جسم دھو لینا کافی تھا (حسن حدیث)۔',
        en: 'Hasan Hadith illustrating the prophetic mercy of binding and wiping over a wound instead of forcing harmful washing.',
      }),
    ],
    faqs: [
      {
        id: 'zakhm-q1',
        question: { ur: 'پلاسٹر یا پٹی اتر جائے تو کیا دوبارہ وضو یا غسل لازم ہوگا؟', en: 'If a bandage or cast is removed after healing, does previous Wudu break?' },
        answer: {
          ur: 'اگر زخم ٹھیک ہو کر پٹی اتار دی گئی تو اس عضو پر پانی بہانا واجب ہو جاتا ہے (فقہِ حنفی میں صرف وہ عضو دھو لیں تو کافی ہے)۔ اگر پٹی صرف ڈریسنگ بدلنے کے لیے اتاری اور نئی پٹی باندھی تو مسح بدستور برقرار رہتا ہے۔',
          en: 'Once healed and permanently removed, simply wash that exposed spot (or renew Wudu if your school requires); swapping an old bandage for a fresh dressing while still injured does not require redoing Wudu.',
        },
        reference: 'Fiqh of Masah ala al-Jabirah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'انگلی پر چھوٹی سی سنی پلاسٹ (Band-Aid) لگنے پر پورا وضو چھوڑ کر صرف تیمم شروع کر دینا۔', en: 'Switching entirely to Tayammum and skipping Wudu because of a small Band-Aid on one finger.' },
        correction: {
          ur: 'سارا ہاتھ اور باقی سب اعضا عام وضو کی طرح دھوئیں اور صرف پٹی پر گیلا ہاتھ پھیر لیں۔',
          en: 'Wash the entire hand and body normally and simply wipe a damp hand over the small adhesive strip.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'پٹی پر مسح کے ساتھ تیمم', en: 'Combining Washing + Tayammum' },
        body: {
          ur: 'حنفی و مالکی فقہاء صرف باقی اعضا دھونے اور پٹی پر مسح کرنے کو کافی سمجھتے ہیں، جبکہ شافعی و حنبلی فقہاء پٹی پر مسح کے ساتھ اس عضو کے بدلے تیمم کرنے کا بھی کہتے ہیں؛ اگر کھلا زخم مسح کے قابل بھی نہ ہو تو تیمم جمع کر لینا بہترین احتیاط ہے۔',
          en: 'Hanafi and Maliki jurists consider wiping the bandage sufficient without Tayammum; Shafi’i and Hanbali scholars add Tayammum only when the unwashed skin exceeds what can be wiped safely.',
        },
      },
    ],
    researchSources: makeResearchSources('zakhm patti par masah', 'Wiping Over Wounds & Casts', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 19. SOCKS PAR MASAH
  {
    id: 'socks-par-masah',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'موزوں اور جرابوں پر مسح کے احکام (مدت، شرائط اور فقہی وضاحت)',
      en: 'Wiping Over Socks (Masah ala al-Khuffain & Jawrabain)',
    },
    shortSubtitle: {
      ur: 'مقیم اور مسافر کی مدت، باوضو ہو کر پہننے کی شرط اور سوتی/نایلون جرابوں کی فقہی تحقیق',
      en: '24h vs 72h duration, wearing after Wudu & scholarly views on modern cotton socks',
    },
    briefIntro: {
      ur: 'سردیوں، سفر اور دفتری اوقات میں جرابوں یا موزوں پر مسح کرنا رسول اللہ ﷺ کی ایک متواتر اور محبوب سنت ہے—جس کے انکار کو اہلِ سنت کے عقیدے و فقہ میں غلط قرار دیا گیا ہے۔ تاہم اس کی مدت، شرائط اور جدید سوتی جرابوں کی حیثیت کو سمجھنا بے حد ضروری ہے۔',
      en: 'Wiping over footwear (Khuffain) during Wudu is a universally established Prophetic Sunnah. Understanding its prerequisite of wearing after full Wudu, the 24-hour/72-hour window, and juristic conditions for modern socks prevents invalid ablutions.',
    },
    explanationSections: [
      {
        id: 'socks-duration-conditions',
        heading: { ur: 'مسح کی لازمی شرائط اور مدت (صحیح مسلم)', en: 'Mandatory Conditions and Time Limits' },
        body: {
          ur: 'موزوں یا جرابوں پر مسح درست ہونے کے لیے تین بنیادی شرائط ہیں: (۱) انہیں مکمل وضو (پاؤں دھونے سمیت) کی حالت میں پہنا گیا ہو (صحیح بخاری ۲۰۶)۔ (۲) وہ پاؤں کے ٹخنوں کو مکمل طور پر ڈھانپتی ہوں (ٹخنوں سے نیچے والی چھوٹی بوٹ سوکس پر مسح جائز نہیں)۔ (۳) صرف وضو (حدثِ اصغر) میں مسح جائز ہے؛ غسلِ جنابت لازم ہونے پر موزے/جرابیں اتار کر پاؤں دھونا فرض ہے۔',
          en: 'Valid Masah requires: (1) Putting the socks on while in a state of complete Wudu including washed feet (Bukhari 206); (2) Socks must cover above both ankles (no ankle-cut/no-show socks); (3) Masah applies to Wudu only—obligatory Ghusl requires removing socks and washing the feet.',
        },
        bullets: [
          {
            ur: 'مدت: مقیم کے لیے ایک دن اور ایک رات (۲۴ گھنٹے) اور مسافر کے لیے تین دن اور تین راتیں (۷۲ گھنٹے)—مدت کی گنتی پہلی بار وضو ٹوٹنے کے بعد پہلا مسح کرنے سے شروع ہوتی ہے، نہ کہ جرابیں پہننے کے وقت سے۔',
            en: 'Duration: 24 hours for a resident and 72 hours for a traveler (Tirmidhi 96, Muslim), counted starting from the FIRST wipe after Wudu breaks—not from when the socks were put on.',
          },
          {
            ur: 'مسح کا طریقہ: صرف دونوں پاؤں کے اوپری حصے (پشت) پر گیلے ہاتھ کی انگلیاں ایک بار پھیر دیں؛ تلووں یا ایڑیوں کے نیچے مسح کرنا مسنون نہیں۔',
            en: 'How to Wipe: Pass damp fingers once across the top surface of the foot; wiping the soles underneath is not Sunnah.',
          },
        ],
      },
      {
        id: 'socks-modern-cotton-debate',
        heading: { ur: 'سوتی و اونی جرابوں (Jawrabain) کے بارے میں فقہی آراء', en: 'Scholarly Positions on Modern Fabric / Cotton Socks' },
        body: {
          ur: 'اس مسئلے میں امت کے علماء کے دو معروف موقف ہیں: (۱) جمہور متقدمین (حنفی، مالکی، شافعی) کے نزدیک صرف چمڑے کے موزوں (خفین) یا اتنی موٹی جرابوں (ثخین) پر مسح جائز ہے جو بغیر جوتوں کے چلنے میں نہ پھٹیں، شفاف نہ ہوں اور پاؤں پر بغیر باندھے کھڑی رہیں—عام باریک سوتی جرابوں پر یہ فقہاء مسح درست نہیں مانتے۔ (۲) حنبلی فقہاء (ابن تیمیہؒ) اور دیگر محدثین و سلف علماء (جیسے علامہ البانیؒ، اور متاخرین احناف میں جب جرابیں موٹی اور پانی روکنے والی ہوں) عام موٹی جرابوں پر مسح کی اجازت دیتے ہیں جو ٹخنے ڈھانپتی ہوں اور جلد نظر نہ آئے (سنن ابی داؤد ۱۵۹، ترمذی ۹۹ کی حدیثِ مغیرہؓ "مسح علی الجوربین والنعلین" سے استدلال کرتے ہوئے)۔ احتیاط کا بہترین راستہ یہ ہے کہ باریک، جالی دار یا پھٹی ہوئی جرابوں پر مسح سے گریز کریں اور موٹے اونی/تھرمل موزے یا واٹر پروف موزے استعمال کریں۔',
          en: 'Classical Sunni jurists hold two recognized positions: (1) Traditional Hanafi, Maliki, and Shafi’i criteria allow wiping on leather Khuffain or thick opaque socks able to hold shape and endure walking without tearing—disallowing thin everyday dress socks. (2) Hanbali scholars and several Hadith authorities cite narrations of wiping over Jawrabain (thick socks) to allow thick, non-transparent socks covering the ankles. Avoiding sheer/thin or ankle-cut socks and choosing thick socks or waterproof membrane socks respects caution cleanly.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اپنے پاؤں ٹخنوں تک دھو لو۔',
        'And wash your feet to the ankles.',
        {
          ur: 'اصل حکم پاؤں دھونا ہے جس سے مخصوص شرائط کے تحت سنت نے مسح کی رخصت عطا کی۔',
          en: 'Baseline Quranic rule of washing feet from which Prophetic Sunnah grants conditional wiping.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-203', {
        ur: 'نبی ﷺ نے سفر میں مغیرہؓ سے فرمایا: موزے نہ اتارو، میں نے انہیں طہارت کی حالت میں پہنا تھا، پھر ان پر مسح فرمایا۔',
        en: 'Core prerequisite: socks must have been put on after full Wudu.',
      }),
      hadithRef('muslim-khuffain', {
        ur: 'مقیم کے لیے ۲۴ گھنٹے اور مسافر کے لیے ۷۲ گھنٹے کی صحیح حد کا ثبوت۔',
        en: 'Establishes the 1-day/1-night resident and 3-day/3-night traveler wiping limits.',
      }),
    ],
    faqs: [
      {
        id: 'socks-q1',
        question: { ur: 'اگر ۲۴ گھنٹے کا وقت پورا ہو جائے یا وضو کے بعد جراب اتار دی جائے تو کیا پورا وضو ٹوٹ جاتا ہے؟', en: 'If the 24-hour time limit ends while I still have Wudu, do I redo the whole Wudu?' },
        answer: {
          ur: 'جب مدت ختم ہو جائے یا جراب اتاری جائے، تو فقہِ حنفی و شافعی کے نزدیک اگر وضو باقی ہو تو صرف جرابیں اتار کر پاؤں دھو لینا کافی ہے؛ جبکہ حنابلہ کے نزدیک وضو سرے سے نیا کرنا ہوگا، اور بعض محدثین کے نزدیک جب تک حدث نہ ہو وضو نہیں ٹوٹتا۔ پاؤں دھو لینا نہایت آسان اور محفوظ عمل ہے۔',
          en: 'If time expires or socks are removed while Wudu is still intact, Hanafi/Shafi’i scholars permit simply washing both feet without restarting the whole Wudu; redoing full Wudu (Hanbali view) is also easy and safe.',
        },
        reference: 'Comparative Sunni fiqh on expiry of Masah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صبح گھر سے پاؤں دھوئے بغیر باریک جرابیں پہن لینا اور دوپہر کو ان پر مسح کر لینا۔', en: 'Putting on socks before making Wudu and later wiping over them.' },
        correction: {
          ur: 'پہلے مکمل وضو (پاؤں دھو کر) کریں اور پھر جرابیں پہنیں، ورنہ مسح سرے سے درست ہی نہیں ہوتا (صحیح بخاری ۲۰۳)۔',
          en: 'You MUST perform full Wudu with washed feet before putting on the socks (Bukhari 203).',
        },
        reference: 'Sahih al-Bukhari 203',
      },
      {
        mistake: { ur: 'ٹخنے سے نیچے والی چھوٹی بوٹ سوکس (Ankle Socks) پر مسح کرنا۔', en: 'Wiping over low-cut ankle socks that expose the ankle bone.' },
        correction: {
          ur: 'بالاتفاق مسح صرف انہی موزوں/جرابوں پر درست ہے جو پورے ٹخنوں سمیت پاؤں کو ڈھانپ لیں۔',
          en: 'Socks MUST cover the entire ankle joint completely; low-cut ankle socks cannot be wiped over.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'پانی جذب کرنے والی باریک سوتی جرابیں', en: 'Be Cautious With Thin Dress Socks' },
        body: {
          ur: 'عام روزمرہ کی پتلی جرابیں جن میں جلد جھلکتی ہو یا فوراً پانی جذب ہو جائے، جمہور مکاتب کے نزدیک مسح کے قابل نہیں ہوتیں۔ دفتر یا سفر میں مسح کی آسانی چاہتے ہوں تو موٹے چمڑے یا واٹر پروف موزے (SealSkinz/Khuff) استعمال کریں تاکہ ہر مسلک کے نزدیک نماز یقینی طور پر درست ہو۔',
          en: 'Using leather Khuffain or thick waterproof socks satisfies all four Sunni schools simultaneously without controversy.',
        },
      },
    ],
    researchSources: makeResearchSources('jurab aur mozon par masah', 'Wiping Over Socks Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 20. BATHROOM TOILET ADAAB
  {
    id: 'bathroom-toilet-adaab',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'بیت الخلا (ٹوائلٹ) میں جانے آنے اور قضائے حاجت کے مسنون آداب',
      en: 'Prophetic Etiquette for Entering & Using the Restroom',
    },
    shortSubtitle: {
      ur: 'دعا، بائیں پاؤں سے داخلہ، قبلہ رخ سے اجتناب اور نجاست سے مکمل بچاؤ',
      en: 'Entrance/exit Duas, Qiblah orientation outdoors vs indoors & hygiene Sunnahs',
    },
    briefIntro: {
      ur: 'اسلام مکمل ضابطۂ حیات ہے جس نے زندگی کے انتہائی نجی لمحات یعنی قضائے حاجت کے لیے بھی حفظانِ صحت، حیا اور شیطانی شر سے حفاظت کے بہترین آداب سکھائے ہیں۔',
      en: 'Islam teaches comprehensive etiquette covering even private restroom habits—protecting physical hygiene, modesty, and spiritual safeguarding through simple Sunnah practices.',
    },
    explanationSections: [
      {
        id: 'toilet-sunnah-rules',
        heading: { ur: 'قضائے حاجت کے مسنون اور ضروری آداب', en: 'Key Prophetic Manners for the Restroom' },
        body: {
          ur: 'صحیح احادیث سے بیت الخلا کے درج ذیل آداب ثابت ہیں:',
          en: 'Authentic Sunnah teaches the following steps:',
        },
        bullets: [
          {
            ur: '۱۔ داخل ہونے کی دعا اور بایاں پاؤں: اندر قدم رکھنے سے پہلے "بِسْمِ اللّٰہِ، اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ" پڑھیں اور بایاں پاؤں اندر رکھیں۔',
            en: '1. Before Entering: Say Bismillah and the protective Dua against harmful devils, stepping in with the left foot.',
          },
          {
            ur: '۲۔ قرآن یا اللہ کے نام والی چیز باہر رکھنا: مصحفِ قرآن، اللہ کے نام یا کلمے والی انگوٹھی باہر محفوظ رکھنا ادب کا تقاضا ہے (بند جیب یا موبائل اسکرین آف ہونے میں کوئی حرج نہیں، بس موبائل پر قرآن کھول کر تلاوت نہ کریں)۔',
            en: '2. Sacred Texts: Do not carry an open Mushaf or visible ring inscribed with Allah’s name inside (a closed pocket or turned-off phone screen is completely permissible).',
          },
          {
            ur: '۳۔ کھلی جگہ قبلہ رخ یا پیٹھ نہ کرنا: کھلے میدان میں قبلہ کی طرف منہ یا پیٹھ کر کے بیٹھنا منع ہے (بخاری ۱۴۴)؛ البتہ بند عمارت/گھر کے ٹوائلٹ میں اگر کوموڈ غلط رخ پر نصب ہو تو بعض صحابہؓ و علماء رخصت دیتے ہیں، لیکن نئی تعمیر میں رخ درست رکھنا بہتر ہے۔',
            en: '3. Qiblah Orientation: Never face or turn your back toward the Qiblah while relieving yourself outdoors (Bukhari 144). Indoors, avoid that orientation when designing toilets.',
          },
          {
            ur: '۴۔ مکمل خاموشی اور بائیں ہاتھ سے صفائی: اندر گفتگو نہ کریں، سلام کا جواب نہ دیں، بائیں ہاتھ سے استنجاء کریں، اور نکلتے وقت دایاں پاؤں باہر نکال کر "غُفْرَانَكَ" پڑھیں۔',
            en: '4. Silence & Exit: Refrain from unnecessary talking/phone calls inside, wash cleanly with the left hand, step out right foot first, and say "Ghufranaka" (I seek Your forgiveness).',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'بیت الخلا میں داخل ہونے کی دعا', en: 'Dua Upon Entering' },
        detail: {
          ur: 'دروازے سے باہر ہی پڑھیں اور بایاں پاؤں اندر رکھیں۔',
          en: 'Recite before stepping through the threshold with the left foot.',
        },
        arabicDuaOrPhrase: 'بِسْمِ اللّٰهِ، اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
        referenceNote: 'Sahih al-Bukhari 142',
      },
      {
        stepNumber: 2,
        title: { ur: 'بیت الخلا سے باہر نکلنے کی دعا', en: 'Dua Upon Exiting' },
        detail: {
          ur: 'دایاں پاؤں باہر نکال کر پڑھیں۔',
          en: 'Step out with the right foot first and recite:',
        },
        arabicDuaOrPhrase: 'غُفْرَانَكَ',
        referenceNote: 'Sunan Abi Dawood 30 / Tirmidhi 7',
      },
    ],
    quranRefs: [
      quranRef(
        2,
        222,
        'بیشک اللہ توبہ کرنے والوں اور پاک صاف رہنے والوں سے محبت فرماتا ہے۔',
        'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
        {
          ur: 'طہارت و صفائی کا ہر عمل اللہ کی محبت کے حصول کا ذریعہ ہے۔',
          en: 'Connects physical hygiene and modesty directly to Allah’s love.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-142', {
        ur: 'نبی ﷺ بیت الخلا میں داخل ہوتے وقت جنات و شیاطین کے شر سے پناہ مانگنے کی یہ دعا پڑھتے تھے۔',
        en: 'Establishes the authentic protective Dua before entering the restroom.',
      }),
      hadithRef('muslim-606', {
        ur: 'قضائے حاجت میں قبلہ کی طرف منہ نہ کرنے اور دائیں ہاتھ سے استنجاء نہ کرنے کی مکمل تعلیم۔',
        en: 'Covers Qiblah etiquette and using the left hand.',
      }),
    ],
    faqs: [
      {
        id: 'toilet-q1',
        question: { ur: 'جدید اٹیچ باتھ روم میں بسم اللہ اور دعا کہاں پڑھی جائے جب وضو وہیں کرنا ہو؟', en: 'How should we say Bismillah for Wudu inside a modern combined bathroom?' },
        answer: {
          ur: 'ٹوائلٹ کے کوموڈ والے حصے کے باہر کھڑے ہو کر پہلے "اللہم انی اعوذ بک۔۔۔" پڑھ لیں، اور اندر بیسن پر وضو شروع کرتے وقت کم از کم دل میں یا آہستہ سے "بسم اللہ" کہہ لیں، خاص کر جب صاف ستھرا جدید واش روم ہو اور گندگی پھیلی نہ ہو۔',
          en: 'Recite the entrance Dua outside the door; when starting Wudu at a clean sink, recite Bismillah silently in your heart or very softly if the toilet area is cleanly separated.',
        },
        reference: 'Contemporary Fatawa on attached bathrooms',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کموڈ والے باتھ روم میں کھڑے ہو کر پیشاب کرنا جس سے کپڑوں اور ٹانگوں پر چھینٹے پڑیں۔', en: 'Standing while urinating when splashes rebound onto trousers and skin.' },
        correction: {
          ur: 'بغیر کسی شدید مجبوری (معذوری یا گندے کھلے مقام) کے ہمیشہ بیٹھ کر پیشاب کرنا سنت اور چھینٹوں سے بچاؤ کی ضمانت ہے۔',
          en: 'Always sit cleanly whenever possible to guarantee zero urine splatters.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'جیب میں قرآن ایپ والا موبائل', en: 'Mobile Phones With Quran Apps' },
        body: {
          ur: 'موبائل فون میں قرآنِ مجید کی ایپ انسٹال ہونے سے فون مصحف نہیں بن جاتا کیونکہ اس کی اسکرین بند ہونے پر حروف غائب ہوتے ہیں؛ البتہ ٹوائلٹ کے اندر موبائل استعمال کرنا، ویڈیوز دیکھنا یا سکرین پر قرآن کھولنا سخت بے ادبی ہے، اس سے اجتناب کریں۔',
          en: 'A locked phone with a Quran app in your pocket is permissible, as text is hidden internally, though never view Quran or waste time scrolling inside the restroom.',
        },
      },
    ],
    researchSources: makeResearchSources('baitul khala ke adaab', 'Restroom Etiquette', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 21. JOOTAY ZAMEEN KI TAHARAT
  {
    id: 'jootay-zameen-ki-taharat',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'taharat-additional',
    title: {
      ur: 'جوتوں اور زمین کی طہارت اور جوتے پہن کر نماز کا حکم',
      en: 'Purity of Shoes, Ground & Praying With Footwear',
    },
    shortSubtitle: {
      ur: 'جوتے پر نجاست لگنے کا حل، فرش کی خشک صفائی، اور جوتے پہن کر نماز کب جائز ہے',
      en: 'Wiping soiled soles on earth, purifying floors after drying & Prophetic shoe prayer rules',
    },
    briefIntro: {
      ur: 'اکثر مسافر حضرات، پارک یا دفتر میں کام کرنے والے افراد پوچھتے ہیں کہ اگر جوتے کے نیچے گلی کی نجاست لگ جائے تو وہ پاک کیسے ہوں گے؟ اور زمین پر نجاست گر کر سوکھ جائے تو اس کا کیا حکم ہے؟',
      en: 'Travelers and outdoor workers often wonder how to purify soiled shoes or whether dried stains on the ground render a spot permanently unusable for prayer. Hadith offers crystal-clear, practical rulings.',
    },
    explanationSections: [
      {
        id: 'shoes-purification-salah',
        heading: { ur: 'جوتوں کی طہارت اور جوتوں میں نماز', en: 'Purifying Footwear & Praying With Shoes' },
        body: {
          ur: 'سنن ابی داؤد (۳۸۵، صحیح) میں نبی ﷺ نے فرمایا کہ جب تم میں سے کوئی مسجد آئے تو اپنے جوتے الٹ کر دیکھ لے؛ اگر ان کے نیچے کوئی گندگی یا نجاست لگی ہو تو اسے پاک زمین/مٹی پر رگڑ کر صاف کر لے اور پھر ان میں نماز پڑھ لے۔ اسی طرح اگر جوتے پاک ہوں تو کھلے میدان، گھر یا صحن میں جوتے پہن کر نماز پڑھنا بالکل جائز و ثابت ہے (مسجد کے قالین کی صفائی کے پیشِ نظر مسجد میں جوتے اتار کر اندر جانا تنظیمی و اجتماعی ادب ہے)۔',
          en: 'In Sunan Abu Dawood (385, Sahih), the Prophet ﷺ taught inspecting the soles of footwear before praying; if any impurity is spotted, rubbing them cleanly against dry earth purifies them cleanly for prayer. Praying while wearing clean shoes outdoors or on hard floors is authentic Sunnah—while removing shoes before stepping onto carpeted mosques protects shared cleanliness.',
        },
        bullets: [
          {
            ur: 'زمین کی طہارت: کچی زمین یا مٹی پر اگر پیشاب یا نجاست گر جائے، اور سورج یا ہوا سے اس قدر خشک ہو جائے کہ نجاست کا رنگ، اثر اور بو بالکل باقی نہ رہے، تو فقہِ حنفی و متعدد محدثین کے نزدیک وہ زمین پاک ہو جاتی ہے (یا اس پر ایک بالٹی پانی بہا دینے سے، جیسا کہ دیہاتی کے مسجد میں پیشاب کرنے پر نبی ﷺ نے حکم فرمایا—بخاری ۲۲۰)۔',
            en: 'Ground Purification: Liquid impurity poured onto soil can be cleaned immediately by pouring a bucket of water (Bukhari 220), or becomes pure under classical Hanafi/scholarly rules once sun and wind dry all trace, color, and odor completely.',
          },
          {
            ur: 'ماربل یا پکا فرش: پکے فرش کو گیلے صاف کپڑے سے پونچھ کر یا پانی بہا کر نجاست کا اثر ختم کر دینے سے فرش پاک ہو جاتا ہے۔',
            en: 'Tile & Marble Floors: Wiping away liquid completely and rinsing with a clean damp mop restores purity once no trace remains.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        22,
        78,
        'اور اس نے تم پر دین میں کوئی تنگی نہیں رکھی۔',
        'And He has not placed upon you in the religion any difficulty.',
        {
          ur: 'زمین اور جوتوں کی صفائی میں آسانی اللہ کی رحمت اور دینِ فطرت کی علامت ہے۔',
          en: 'Illustrates Shariah’s practical ease regarding earth and footwear purity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-385', {
        ur: 'جوتوں کے نیچے نجاست لگ جائے تو انہیں مٹی پر رگڑ لینا طہارت کے لیے کافی قرار دیا گیا (صحیح)۔',
        en: 'Explicit Sahih instruction to rub soiled shoe soles on pure earth to purify them.',
      }),
      hadithRef('bukhari-337', {
        ur: 'پوری روئے زمین کو اللہ نے پاک اور سجدہ گاہ قرار دیا ہے۔',
        en: 'Declares the natural earth pure and fit for prostration.',
      }),
    ],
    faqs: [
      {
        id: 'shoe-q1',
        question: { ur: 'اگر دفتر میں جوتوں کے اندر نماز پڑھنا ہو تو کیا موزوں کی طرح جوتوں میں مسح بھی جائز ہے؟', en: 'Can I wipe over ordinary leather dress shoes during Wudu instead of washing feet?' },
        answer: {
          ur: 'عام جوتے جو ٹخنوں سے نیچے ہوں (بوٹ نہ ہوں) ان پر مسح جائز نہیں کیونکہ ٹخنے دھونا فرض ہے۔ البتہ اگر جوتے یا فوجی بوٹ ٹخنوں کو مکمل ڈھانپتے ہوں اور انہیں باوضو ہو کر پہنا ہو، تو ان پر مسح کی اجازت ہے۔ یا ٹخنوں کے اوپر جرابیں پہن کر جوتے اتار کر جرابوں پر مسح کر لیں۔',
          en: 'Low-cut dress shoes expose the ankle and cannot be wiped over during Wudu. High ankle-covering boots put on after complete Wudu—or thick socks worn inside—can be wiped over under the Masah rules.',
        },
        reference: 'Condition of ankle coverage in Khuffain',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سمجھنا کہ جوتوں یا چپل میں نماز پڑھنا سرے سے گناہ یا بے ادبی ہے (مثلاً جنازہ یا کھلے میدان میں)۔', en: 'Believing praying in clean shoes outdoors or during Janazah is forbidden or disrespectful.' },
        correction: {
          ur: 'صاف جوتوں کے ساتھ کھلی زمین یا جنازہ میں نماز پڑھنا صحیح احادیث سے ثابت اور سنت ہے۔ صرف مسجد کے قالین خراب ہونے سے بچنے کے لیے مسجد کے اندر جوتے اتارے جاتے ہیں۔',
          en: 'Praying in clean shoes on natural ground or paved areas (such as funeral prayer outdoors) is an established Sunnah; we remove shoes inside mosques only to keep carpets pristine.',
        },
        reference: 'Sunan Abi Dawood 385, 652',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'مساجد و گھروں کے قالین کا احترام', en: 'Carpeted Spaces Etiquette' },
        body: {
          ur: 'جب باہر بارش یا کیچڑ ہو تو جوتوں کی تلی کو زمین یا دری پر صاف کر کے ہی گھر میں داخل ہوں؛ پاک و صاف ماحول رکھنا نصف ایمان ہے۔',
          en: 'Keep outdoor shoes off prayer rugs and carpeted areas so shared worship spaces stay spotless.',
        },
      },
    ],
    researchSources: makeResearchSources('jooton aur zameen ki taharat', 'Purity of Shoes & Ground', 'verified'),
    lastVerified: '2026-12-16',
  },
];
