import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const NAMAZ_BASICS_AND_MISTAKES_ARTICLES: FiqhArticle[] = [
  // 1. NAMAZ KI FARZIYAT AHMIYAT
  {
    id: 'namaz-ki-farziyat-ahmiyat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-basics',
    title: {
      ur: 'نماز کی فرضیت، روحانی اہمیت اور جان بوجھ کر ترکِ نماز کی وعید',
      en: 'Obligation & Importance of Salah and Warning Against Neglecting Prayer',
    },
    shortSubtitle: {
      ur: 'ایمان اور کفر کے درمیان حدِ فاصل، اخلاقی تربیت اور روزِ قیامت پہلا حساب',
      en: 'The dividing boundary between faith and disbelief, moral restraint & first reckoning',
    },
    briefIntro: {
      ur: 'شہادتِ توحید و رسالت کے بعد اسلام کا سب سے عظیم اور اولین عملی رکن نماز ہے۔ نماز واحد عبادت ہے جو معراج کی رات براہِ راست آسمانوں پر فرض کی گئی اور ہر حال—سفر، بیماری یا جنگ—میں فرض رہتی ہے۔',
      en: 'After the testimony of faith, Salah is Islam’s supreme practical pillar. Uniquely commanded directly above the heavens during the Night Journey, it remains binding through health, travel, illness, and hardship.',
    },
    explanationSections: [
      {
        id: 'salah-spiritual-weight',
        heading: { ur: 'قرآن و سنت میں نماز کا مقام', en: 'Station of Salah in the Qur’an and Sunnah' },
        body: {
          ur: 'قرآنِ مجید میں نماز قائم کرنے کا حکم بار بار آیا ہے اور اسے بے حیائی و برائی سے روکنے کا سب سے بڑا ذریعہ قرار دیا گیا۔ صحیح مسلم (۲۴۶ / ۸۲) میں رسول اللہ ﷺ نے فرمایا کہ بندے اور شرک و کفر کے درمیان فرق کرنے والی چیز نماز کا چھوڑ دینا ہے۔ روزِ قیامت بندے کے اعمال میں سب سے پہلے نماز کا حساب لیا جائے گا؛ اگر نماز درست نکلی تو باقی اعمال میں کامیابی آسان ہوگی۔',
          en: 'The Qur’an repeatedly pairs establishing Salah with spiritual purification and moral restraint from indecency and wrongdoing (29:45). Sahih Muslim (246) states directly: "Between a person and shirk/kufr stands abandoning Salah." It is also the first action questioned on the Day of Judgment.',
        },
        bullets: [
          {
            ur: 'کبھی معاف نہ ہونے والی عبادت: روزہ سفر یا بیماری میں مؤخر یا فدیہ ہو سکتا ہے، زکوٰۃ غریب پر فرض نہیں، حج صرف صاحبِ استطاعت پر ہے—مگر نماز کسی بالغ و ہوش و حواس والے مسلمان سے کسی حالت میں ساقط نہیں ہوتی۔',
            en: 'Never Excused While Conscious: Unlike fasting, Zakat, or Hajj, Salah never lapses for any sane adult Muslim—whether traveling, sick, or impoverished.',
          },
          {
            ur: 'بچوں کی تربیت: سات سال کی عمر سے بچوں کو محبت سے نماز کی ترغیب دینا اور دس سال کی عمر پر سنجیدہ پابندی کروانا والدین کی ذمہ داری ہے (ابو داؤد ۴۹۵، حسن صحیح)۔',
            en: 'Parental Duty: Encourage children affectionately at age seven and establish firm discipline by age ten.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        29,
        45,
        'اور نماز قائم کیجیے؛ یقیناً نماز بے حیائی اور برے کاموں سے روکتی ہے، اور اللہ کا ذکر سب سے بڑی چیز ہے۔',
        'And establish prayer. Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater.',
        {
          ur: 'نماز کی اخلاقی اور روحانی تاثیر کا قرآنی بیان کہ سچی نماز انسان کی پوری زندگی سنوار دیتی ہے۔',
          en: 'Highlights the moral and spiritual purpose of guarding daily prayers.',
        }
      ),
      quranRef(
        107,
        4,
        'پس ان نمازیوں کے لیے ہلاکت (ویل) ہے جو اپنی نمازوں سے غافل رہتے ہیں۔',
        'So woe to those who pray [but] who are heedless of their prayer.',
        {
          ur: 'نماز کو وقت سے مؤخر کرنے اور بے توجہی سے پڑھنے پر شدید قرآنی تنبیہ۔',
          en: 'Warns against carelessness, delaying prayer past its window, and mindless ritualism.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-246', {
        ur: 'بندے اور شرک و کفر کے درمیان اصل رکاوٹ نماز کی ادائیگی ہے؛ اسے جان بوجھ کر چھوڑنا انتہائی سنگین جرم ہے۔',
        en: 'Conclusive statement establishing Salah as the practical boundary of Islam.',
      }),
      hadithRef('bukhari-8', {
        ur: 'ارکانِ اسلام کی بنیاد میں شہادتین کے فورا بعد اقامتِ صلوٰۃ کا ذکر۔',
        en: 'Places establishing prayer second only to Shahadah among Islam’s five pillars.',
      }),
    ],
    faqs: [
      {
        id: 'farz-q1',
        question: { ur: 'جو شخص سستی کی وجہ سے کبھی نماز پڑھتا ہے اور کبھی چھوڑ دیتا ہے، اس کے لیے شرعی حکم اور نصیحت کیا ہے؟', en: 'What is the ruling on someone who prays irregularly out of laziness?' },
        answer: {
          ur: 'جان بوجھ کر ایک وقت کی فرض نماز بھی ترک کرنا کبیرہ گناہ اور سخت عذاب کا موجب ہے۔ تاہم فقہاء کی اکثریت (حنفی، مالکی، شافعی) کے نزدیک جو شخص نماز کی فرضیت کا منکر نہ ہو بلکہ سستی سے چھوڑے وہ فاسق و سخت گناہگار ہے، اسلام سے خارج نہیں؛ جبکہ حنابلہ کے ایک مشہور قول میں مکمل ترک پر کفرِ عملی کی سخت وعید ہے۔ ہر مسلمان کو چاہیے کہ پچھلی کوتاہی پر توبہ کر کے فوراً پانچوں نمازوں کی پابندی شروع کرے۔',
          en: 'Deliberately skipping even one daily prayer is a grave major sin. Hanafi, Maliki, and Shafi’i scholars do not excommunicate someone who neglects prayer out of laziness rather than denial, though they warn severely of major sin; Hanbali reports carry even harsher warnings. The immediate path is sincere Tawbah and faithfully establishing all five prayers today.',
        },
        reference: 'Sahih Muslim 246; consensus on obligation & gravity',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کاروبار یا ملازمت میں مصروفیت کو نماز چھوڑنے یا قضا کرنے کا جائز عذر سمجھ لینا۔', en: 'Treating office shifts, exams, or travel inconvenience as a valid excuse to skip Salah.' },
        correction: {
          ur: 'دفتری وقفہ چند منٹ کا کافی ہوتا ہے؛ وقت پر مختصر فرض نماز ادا کر لینا اللہ کے ہاں دنیا کی ہر مصروفیت سے مقدم ہے۔',
          en: 'Taking 5 minutes to pray on time preserves your religion without harming honest livelihood.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'تارکِ صلوٰۃ کے شرعی حکم میں مکاتبِ فکر کی تفصیل', en: 'Scholarly Nuance on Neglecting Prayer' },
        body: {
          ur: 'اگر کوئی نماز کی فرضیت کا ہی انکار کر دے تو وہ بالاتفاق دائرۂ اسلام سے خارج ہے۔ اگر اقرار کرے مگر کاہلی سے نہ پڑھے تو جمہور (احناف، مالکیہ، شافعیہ) اسے کبیرہ گناہ قرار دیتے ہیں اور امام احمدؒ کے ہاں حدیث کے ظاہر پر تکفیر کا سخت قول ہے—جو نماز کی غیر معمولی اہمیت واضح کرتا ہے۔',
          en: 'Denying prayer’s obligation constitutes disbelief across all scholars; neglect out of laziness is unanimously a grave sin.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz ki farziyat aur ahmiyat', 'Obligation & Importance of Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 2. NAMAZ KI SHARAAIT
  {
    id: 'namaz-ki-sharaait',
    categoryId: 'namaz',
    subcategoryId: 'namaz-basics',
    title: {
      ur: 'نماز کی لازمی شرائط (طہارت، ستر، وقت، قبلہ اور نیت)',
      en: 'Prerequisite Conditions (Shara’it) of Valid Prayer',
    },
    shortSubtitle: {
      ur: 'نماز شروع کرنے سے پہلے کی وہ چھ شرائط جن کے بغیر تکبیرِ تحریمہ منعقد نہیں ہوتی',
      en: 'The six outer prerequisites required before standing to offer Salah',
    },
    briefIntro: {
      ur: 'نماز کے اندر داخل ہونے سے پہلے چند ضروری شرائط کا پورا ہونا لازم ہے، جنہیں فقہاء "شرائطِ صلوٰۃ" کہتے ہیں۔ اگر ان میں سے کوئی شرط جان بوجھ کر یا بھول کر مفقود ہو تو نماز شرعاً درست شمار نہیں ہوتی۔',
      en: 'Before saying the opening Takbeer, specific external conditions (Shara’it) must be satisfied. Knowing these prevents praying prematurely or invalidly.',
    },
    explanationSections: [
      {
        id: 'six-conditions-salah',
        heading: { ur: 'نماز کی چھ بنیادی شرائط', en: 'Six Essential Prerequisites Before Salah' },
        body: {
          ur: 'درج ذیل شرائط کا نماز شروع کرنے سے پہلے اور پورے دورانِ نماز برقرار رہنا ضروری ہے:',
          en: 'All six prerequisites must be established before starting and preserved throughout prayer:',
        },
        bullets: [
          {
            ur: '۱۔ حدثِ اصغر و اکبر سے طہارت: وضو (یا غسل/تیمم بوقتِ عذر) مکمل ہونا۔',
            en: '1. Ritual Purity: Being in Wudu, free from Janabat/Haiz (or having valid Tayammum).',
          },
          {
            ur: '۲۔ بدن، لباس اور جگہ کا نجاست سے پاک ہونا: ناپاکی کپڑوں یا سجدے کی جگہ پر لگی نہ ہو۔',
            en: '2. Cleanliness of Body, Garments & Spot: Free from physical impurities (Qur’an 74:4).',
          },
          {
            ur: '۳۔ سترِ عورت ڈھانپنا: مرد کا ناف سے گھٹنے تک (اور نماز میں کم از کم ایک یا دونوں کندھوں پر کپڑا رکھنا—بخاری ۳۵۹)؛ اور بالغ خاتون کا چہرے اور ہتھیلیوں کے سوا پورا جسم ڈھانپنا۔',
            en: '3. Covering Awrah: Men must cover navel to knees (plus shoulders during prayer per Bukhari 359); women must cover the entire body except the face and hands (plus feet under Hanafi latitude).',
          },
          {
            ur: '۴۔ وقت کا داخل ہونا: وقت سے پہلے پڑھی گئی فرض نماز ادا نہیں ہوتی (قرآن ۴:۱۰۳)۔',
            en: '4. Entry of Prayer Time: Offering a prayer before its window starts does not count (Qur’an 4:103).',
          },
          {
            ur: '۵۔ استقبالِ قبلہ: بیت اللہ (کعبہ) کی طرف رخ کرنا، سوائے شدید مجبوری یا سواری پر نفل پڑھنے کے۔',
            en: '5. Facing the Qiblah: Directing oneself toward the Sacred Ka’bah (except extreme danger or voluntary prayers while mounted/traveling).',
          },
          {
            ur: '۶۔ نیت: دل میں مخصوص نماز (مثلاً آج کی ظہر فرض) کا ارادہ ہونا؛ زبان سے الفاظ دہرانا ضروری نہیں۔',
            en: '6. Intention (Niyyah): Sincere intention in the heart distinguishing which prayer is being performed.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        144,
        'اب آپ اپنا رخ مسجدِ حرام (کعبہ) کی طرف پھیر لیجیے، اور تم جہاں کہیں بھی ہو اپنے چہرے اسی کی طرف کرو۔',
        'So turn your face toward al-Masjid al-Haram. And wherever you [believers] are, turn your faces toward it [in prayer].',
        {
          ur: 'نماز میں قبلہ رخ ہونے کی قطعی قرآنی شرط—اس طرح دیگر آیات وقت و طہارت ثابت کرتی ہیں۔',
          en: 'Quranic mandate establishing facing the Qiblah as a condition of Salah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('tirmidhi-3', {
        ur: 'طہارت کے بغیر کوئی نماز قبول نہیں ہوتی، جو پہلی لازمی شرط ہے۔',
        en: 'Confirms ritual purification is the non-negotiable opening condition for Salah.',
      }),
      hadithRef('bukhari-757', {
        ur: 'اس صحابی کی تعلیم میں قبلہ رخ کھڑے ہو کر اللہ اکبر کہنے کا واضح حکم شامل ہے۔',
        en: 'Requires turning cleanly toward the Qiblah before opening Takbeer.',
      }),
    ],
    faqs: [
      {
        id: 'sharaait-s-q1',
        question: { ur: 'اگر اجنبی جگہ اندازہ لگا کر قبلہ رخ نماز پڑھ لی اور بعد میں معلوم ہوا کہ قبلہ دوسری طرف تھا تو کیا نماز لوٹانی ہوگی؟', en: 'What if I prayed after guessing the Qiblah in an unfamiliar place and later realized it was wrong?' },
        answer: {
          ur: 'اگر آپ نے کوشش و تحقیق (مثلاً سورج، کمپاس یا پوچھ گچھ) کے بعد رخ طے کیا اور نماز پڑھ لی، پھر بعد میں غلطی کھلی تو جمہور فقہاء (حنفی، مالکی، حنبلی) کے نزدیک نماز درست ہو گئی اور لوٹانے کی ضرورت نہیں؛ البتہ اگر عین نماز کے اندر صحیح سمت معلوم ہو جائے تو فوراً رخ گھما کر نماز جاری رکھیں (جیسا کہ مسجدِ قبا میں ہوا—بخاری ۴۰۳)۔ اگر بغیر کسی تحقیق کے خود سے کھڑے ہو گئے تھے تو لوٹائیں۔',
          en: 'If you made a sincere effort to locate the Qiblah (compass, sun, asking) and learned afterwards it was off, the prayer stands valid without repeating. If corrected mid-prayer, simply turn toward the true direction immediately while continuing Salah (as occurred at Masjid Quba, Bukhari 403).',
        },
        reference: 'Sahih al-Bukhari 403',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بغیر آستین یا کندھے ننگے رکھے بنیان میں نماز پڑھنا حالانکہ قمیص موجود ہو۔', en: 'Praying in a sleeveless undershirt with bare shoulders while proper shirts are available.' },
        correction: {
          ur: 'صحیح بخاری (۳۵۹) میں نبی ﷺ نے فرمایا: تم میں سے کوئی ایک کپڑے میں یوں نماز نہ پڑھے کہ اس کے کندھوں پر کچھ نہ ہو۔ باوقار لباس پہن کر نماز پڑھیں۔',
          en: 'Always cover both shoulders decently during Salah unless completely destitute of garments.',
        },
        reference: 'Sahih al-Bukhari 359',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'نماز میں عورت کے پاؤں ڈھانپنے کا مسئلہ', en: 'Covering Female Feet During Salah' },
        body: {
          ur: 'مالکی، شافعی و حنبلی فقہاء نماز میں خواتین کے پاؤں ڈھانپنا بھی ضروری سمجھتے ہیں، جبکہ فقہِ حنفی میں پاؤں ستر سے مستثنیٰ ہیں؛ احتیاطاً جرابیں پہن کر یا لمبا لباس پہن کر پاؤں ڈھانپ لینا تمام مکاتب کے نزدیک افضل ہے۔',
          en: 'While Hanafi fiqh exempts the female feet from Awrah in prayer, majority jurists require covering them—wearing socks or a long hem easily fulfills all views.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz ki sharaait', 'Prerequisites of Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 3. NAMAZ KE AUQAT
  {
    id: 'namaz-ke-auqat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-basics',
    title: {
      ur: 'پانچوں نمازوں کے شرعی اوقات (آغاز اور اختتام)',
      en: 'Exact Islamic Timings of the Five Daily Prayers',
    },
    shortSubtitle: {
      ur: 'فجر، ظہر، عصر، مغرب اور عشاء کے اوقات کی مکمل تحدید اور مستحب وقت',
      en: 'Start/end boundaries for Fajr, Zuhr, Asr (1x vs 2x shadow), Maghrib & Isha',
    },
    briefIntro: {
      ur: 'قرآنِ مجید نے فرمایا کہ نماز مؤمنوں پر مقررہ اوقات میں فرض کی گئی ہے (۴:۱۰۳)۔ صحیح مسلم (۶۱۲ / ۱۳۸۸) میں نبی اکرم ﷺ نے پانچوں نمازوں کا آغاز اور اختتام نہایت وضاحت سے بیان فرمایا ہے۔',
      en: 'Allah fixed distinct daily windows for prayer (Qur’an 4:103). Prophet Muhammad ﷺ explicitly defined the opening and closing horizon cues for all five prayers in Sahih Muslim.',
    },
    explanationSections: [
      {
        id: 'five-prayer-windows',
        heading: { ur: 'پنجگانہ نمازوں کے اوقات (صحیح مسلم ۱۳۸۸)', en: 'The Five Windows Defined in Sahih Muslim' },
        body: {
          ur: 'سورج اور صبح صادق کی روشنی کے مطابق پانچوں نمازوں کے اوقات درج ذیل ہیں:',
          en: 'Based on true dawn and solar movement:',
        },
        bullets: [
          {
            ur: '۱۔ فجر: صبحِ صادق (آسمان کے کنارے پر پھیلنے والی روشنی) سے لے کر سورج کے کنارے نکلنے (طلوعِ آفتاب) تک۔',
            en: '1. Fajr: From true dawn (Fajr Sadiq) until the upper edge of the sun rises.',
          },
          {
            ur: '۲۔ ظہر: سورج کے نصف آسمان سے مغرب کی طرف ڈھلنے (زوال ختم ہونے) سے لے کر ہر چیز کا سایہ اس کے برابر ہونے (یا فقہِ حنفی میں دو مثل ہونے) تک۔',
            en: '2. Zuhr: Begins once the sun passes zenith and ends when an object’s shadow equals its length (or twice its length per classical Hanafi view).',
          },
          {
            ur: '۳۔ عصر: ظہر کا وقت ختم ہوتے ہی شروع ہوتا ہے اور غروبِ آفتاب تک رہتا ہے—البتہ سورج پیلا پڑنے سے پہلے ادا کرنا مستحب اور زردی تک تاخیر بلاعذر مکروہ ہے (بخاری/مسلم)۔',
            en: '3. Asr: Begins when Zuhr closes and runs until sunset (though delaying without excuse until the sun turns pale yellow is strongly discouraged per Sahih Muslim).',
          },
          {
            ur: '۴۔ مغرب: مکمل غروبِ آفتاب سے لے کر آسمان کی سرخی/شفق غائب ہونے تک۔',
            en: '4. Maghrib: From full sunset until the red twilight glow fades from the horizon.',
          },
          {
            ur: '۵۔ عشاء: شفق غائب ہونے سے لے کر آدھی رات تک افضل وقت ہے، اور شدید مجبوری میں فجرِ صادق سے پہلے تک جوازِ وقت رہتا ہے۔',
            en: '5. Isha: Opens after twilight disappears; its best/elective end is Islamic midnight, with necessity extending permission until true dawn.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        4,
        103,
        'بیشک نماز مومنوں پر مقررہ اوقات میں فرض ہے۔',
        'Indeed, prayer has been decreed upon the believers a decree of specified times.',
        {
          ur: 'ہر نماز کے وقتِ مقررہ کی پابندی کی بنیادی قرآنی دلیل۔',
          en: 'Establishes fixed time-boundaries as an inherent obligation of Salah.',
        }
      ),
      quranRef(
        17,
        78,
        'آفتاب کے ڈھلنے سے رات کی تاریکی تک نماز قائم کیجیے اور فجر کا قرآن پڑھنا بھی (قائم کیجیے)، کیونکہ فجر کے وقت فرشتوں کی حاضری ہوتی ہے۔',
        'Establish prayer at the decline of the sun [from its meridian] until the darkness of the night and [also] the Qur’an of dawn. Indeed, the recitation of dawn is ever witnessed.',
        {
          ur: 'ایک ہی آیت میں تمام پانچ اوقات (ظہر، عصر، مغرب، عشاء اور فجر) کا حسین قرآنی اشارہ۔',
          en: 'Encapsulates the solar prayer cycle from noon decline through night and dawn.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-1388', {
        ur: 'نبی ﷺ کی جامع حدیث جس میں ظہر، عصر، مغرب، عشاء اور فجر میں سے ہر ایک کے شروع اور آخری وقت کی تفصیل ہے۔',
        en: 'Master narration in Sahih Muslim stating the start and end of every daily prayer.',
      }),
      hadithRef('bukhari-535', {
        ur: 'شدید گرمی میں ظہر کو ذرا ٹھنڈا کر کے پڑھنے کی رخصت و سنت کا بیان۔',
        en: 'Shows prophetic wisdom in delaying Zuhr briefly during extreme midday heat.',
      }),
    ],
    faqs: [
      {
        id: 'auqat-q1',
        question: { ur: 'عصر کا وقت مثلِ اول (۱ سایہ) میں شروع ہوتا ہے یا مثلِ ثانی (۲ سائے) میں؟', en: 'Which Asr time should we follow: the 1x shadow (Jumhur) or 2x shadow (Hanafi)?' },
        answer: {
          ur: 'مسلسل دو دنوں میں حضرت جبریلؑ کی امامت والی حدیث (ابو داؤد ۳۹۳، ترمذی ۱۴۹) میں مثلِ اول پر عصر شروع کرنے اور مثلِ ثانی تک گنجائش کا ذکر ہے؛ چنانچہ امام شافعی، مالک، احمد اور امام ابویوسف و محمدؒ مثلِ اول سے عصر کا وقت مانتے ہیں، جبکہ امام ابوحنیفہؒ احتیاطاً ظہر مثلِ ثانی تک رکھنے کے قائل ہیں۔ اگر آپ مثلِ اول سے پہلے ظہر اور مثلِ ثانی کے بعد عصر پڑھیں تو بالاتفاق وقتِ مشترک سے نکل کر دونوں کے نزدیک یقینی وقت میں نماز ادا ہو جاتی ہے۔',
          en: 'Majority jurists (Shafi’i, Maliki, Hanbali, plus Abu Yusuf & Muhammad) start Asr at 1x shadow based on the Hadith of Jibril (RA), while Imam Abu Hanifa places it at 2x shadow. Praying Zuhr before 1x and Asr after 2x unites both positions cleanly, while following your local masjid jamaat time preserves unity.',
        },
        reference: 'Sahih Muslim 1388; Abu Dawood 393',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صبحِ کاذب (آسمان پر لمبائی میں اٹھنے والی ہلکی روشنی) یا سحری بند ہونے سے پہلے ہی فجر سمجھ کر پڑھ لینا۔', en: 'Praying Fajr too early during false dawn before true dawn spreads across the horizon.' },
        correction: {
          ur: 'قابلِ اعتماد مقامی اوقاتِ نماز (۱۸ ڈگری یا ۱۵-۱۸ مستند تقویم) دیکھ کر صبحِ صادق داخل ہونے کی تصدیق کر کے فجر ادا کریں۔',
          en: 'Confirm the true Fajr time on a verified timetable before beginning Fajr prayer.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'اسلامی آدھی رات نکالنے کا صحیح طریقہ', en: 'How to Calculate Islamic Midnight for Isha' },
        body: {
          ur: 'اکثر لوگ رات ۱۲ بجے کو آدھی رات سمجھتے ہیں، حالانکہ شرعی نصف شب مغرب کے غروب سے فجرِ صادق کے درمیان کا بالکل وسطی نقطہ ہے (جو سردیوں میں تقریباً ساڑھے گیارہ اور گرمیوں میں بارہ/پونے ایک کے قریب ہوتا ہے)۔ عشاء اس سے پہلے پڑھ لینا افضل ہے۔',
          en: 'Islamic midnight is the midpoint between Maghrib and true Fajr—not always 12:00 AM on the clock.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz ke auqat', 'Prayer Timings in Islam', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 4. NAMAZ FARAIZ WAJIBAT WAZAHAT
  {
    id: 'namaz-faraiz-wajibat-wazahat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-basics',
    title: {
      ur: 'نماز کے ارکان (فرائض)، واجبات اور سنتوں کی واضح تفصیل',
      en: 'Pillars (Arkan), Obligatory Acts (Wajibat) & Sunnahs of Salah',
    },
    shortSubtitle: {
      ur: 'رکن، واجب اور سنت کے چھوٹنے پر نماز کے حکم میں کیا فرق پڑتا ہے؟',
      en: 'Distinguishing prayer pillars from Wajibat and Sunnahs when something is forgotten',
    },
    briefIntro: {
      ur: 'نماز کے اندر کیے جانے والے اعمال کی تین درجے ہیں: فرائض (ارکان)، واجبات اور سنن۔ ان کا فرق سمجھ لینے سے انسان فوراً جان لیتا ہے کہ کس غلطی سے نماز ٹوٹ جاتی ہے، کس سے سجدہ سہو لازم ہوتا ہے اور کس کے چھوٹنے پر سجدہ سہو کی بھی ضرورت نہیں۔',
      en: 'Actions inside Salah fall into tiers: essential Pillars (Arkan), Obligatory Wajibat, and Prophetic Sunnahs. Understanding the difference reveals immediately when prayer voids, when Sajda-e-Sahw fixes it, and when prayer stands intact.',
    },
    explanationSections: [
      {
        id: 'pillars-vs-wajibat-vs-sunnah',
        heading: { ur: 'تین درجات کی واضح تقسیم اور اثر', en: 'Three Categories of Actions Inside Salah' },
        body: {
          ur: 'متفقہ ارکانِ نماز جن کے بغیر نماز ادا ہی نہیں ہوتی (صحیح بخاری ۷۵۷، حدیثِ مسیء صلاتہ میں نبی ﷺ نے ان کی تعلیم دی):',
          en: 'Verified through the famous "Man Who Prayed Badly" Hadith (Bukhari 757) and authentic Sunnah:',
        },
        bullets: [
          {
            ur: '۱۔ ارکان / فرائض: تکبیرِ تحریمہ (اللہ اکبر)، فرض میں قیام (استطاعت پر)، سورۃ الفاتحہ پڑھنا، رکوع اور اس میں اطمینان (تعدیلِ ارکان)، رکوع سے سیدھا کھڑا ہونا (قومہ)، دونوں سجدے اور ان میں اطمینان، دو سجدوں کے درمیان بیٹھنا (جلسہ)، آخری قعدہ و تشہد اور سلام پھیرنا۔ اگر ان میں سے کوئی رکن چھوٹ جائے تو صرف سجدہ سہو کافی نہیں بلکہ وہ رکن/رکعت پوری کرنی لازم ہوتی ہے۔',
            en: '1. Arkan / Faraid (Pillars): Takbeer-e-Tahreemah, standing in Fard (if able), Surah Al-Fatihah, Ruku with tranquility, rising straight (Qawmah), two Sajdahs with tranquility, sitting between Sajdahs, final Tashahhud sitting, and closing Tasleem. Omitting any pillar requires performing it; Sajda-e-Sahw alone cannot replace a pillar.',
          },
          {
            ur: '۲۔ واجبات (فقہِ حنفی و حنبلی اصطلاح): جیسے درمیانی تشہد (قعدہ اولیٰ)، فرض کی پہلی دو رکعتوں میں فاتحہ کے ساتھ سورت ملانا (احناف)، رکوع/سجدہ کی کم از کم تسبیحات (حنابلہ)۔ اگر یہ بھولے سے چھوٹ جائیں تو آخر میں سجدہ سہو کرنے سے نماز مکمل ہو جاتی ہے۔',
            en: '2. Wajibat: Such as the first middle sitting (Tashahhud), adding a Surah in the first two Fard rakats (Hanafi), or saying Subhana Rabbiyal-Azim/A’la once (Hanbali). Forgetting these unintentionally is fixed cleanly by Sajda-e-Sahw.',
          },
          {
            ur: '۳۔ سنن اور مستحبات: جیسے ثناء، تعوذ، بسم اللہ، رفع الیدین، ہاتھ باندھنا، تین بار تسبیحات اور جلسہ استراحت۔ ان کے بھولنے سے نہ نماز ٹوٹتی ہے اور نہ سجدہ سہو واجب ہوتا ہے، اگرچہ سنت کے مطابق ادا کرنے سے ثواب و کمال بڑھتا ہے۔',
            en: '3. Sunnahs: Opening Thana, Ta’awwudh, Raf-ul-Yadayn, placing hands on chest/below navel, saying Tasbeeh thrice, and final Duas. Omitting a Sunnah leaves the prayer valid without needing Sajda-e-Sahw.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        238,
        'تمام نمازوں اور خصوصاً درمیانی نماز کی حفاظت کرو، اور اللہ کے سامنے ادب و سکون (قنوت) سے کھڑے رہا کرو۔',
        'Maintain with care the [obligatory] prayers and [in particular] the middle prayer and stand before Allah, devoutly obedient.',
        {
          ur: 'نماز میں قیام، خشوع اور تمام ارکان کی کامل حفاظت کا قرآنی حکم۔',
          en: 'Commands attentive, devout, dignified observance of prayer posture and timing.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-757', {
        ur: 'نبی ﷺ نے جلدی نماز پڑھنے والے صحابی کو تین مرتبہ لوٹایا اور تمام بنیادی ارکان (تکبیر، فاتحہ، اطمینان سے رکوع، قومہ، سجدہ، جلسہ) سکھائے۔',
        en: 'Foundational Prophetic definition distinguishing essential pillars and tranquility inside Salah.',
      }),
      hadithRef('bukhari-756', {
        ur: 'جس نے نماز میں سورۃ الفاتحہ نہ پڑھی اس کی نماز نہیں ہوئی—قیام میں قراءتِ فاتحہ کی اہمیت۔',
        en: 'Establishes Al-Fatihah as an essential pillar of prayer.',
      }),
    ],
    faqs: [
      {
        id: 'faraiz-w-q1',
        question: { ur: 'امام کے پیچھے جہر والی نماز (فجر، مغرب، عشاء) میں مقتدی فاتحہ پڑھے یا خاموش رہے؟', en: 'Behind an Imam reciting aloud, does the follower recite Al-Fatihah or stay silent?' },
        answer: {
          ur: 'اس میں امت کے علماء کے دو معروف دلائل پر مبنی موقف ہیں: امام شافعیؒ و امام بخاریؒ (اور متعدد محدثین) صحیح بخاری ۷۵۶ ("لا صلاۃ لمن لم یقرأ بفاتحۃ الکتاب") اور مسلم ۳۹۴ کی بنا پر ہر نمازی کے لیے—بشمول مقتدی—آہستہ فاتحہ پڑھنا ضروری سمجھتے ہیں؛ جبکہ امام ابوحنیفہؒ و امام مالکؒ و امام احمدؒ (جہر والی نماز میں) قرآن ۷:۲۰۴ ("وإذا قرئ القرآن فاستمعوا له وأنصتوا") اور صحیح مسلم ۴۰۴ ("وإذا قرأ فأنصتوا") کی بنا پر جہر کی نماز میں امام کی قراءت کو مقتدی کے لیے کافی سمجھتے ہیں، جبکہ سری نماز (ظہر و عصر) میں جمہور مقتدیوں کے فاتحہ پڑھنے کے قائل ہیں۔ دونوں معتبر علمی آراء ہیں، اختلاف کو تعصب نہ بنائیں۔',
          en: 'A well-known classical difference exists: Shafi’i and many Hadith scholars obligate every follower to recite Al-Fatihah quietly behind the Imam (citing Bukhari 756); Hanafi, Maliki, and Hanbali (for audible prayers) hold that listening silently to the Imam suffices in loud prayers (Qur’an 7:204; Muslim 404). In silent prayers (Zuhr/Asr), reciting Fatiha is encouraged across schools.',
        },
        reference: 'Sahih al-Bukhari 756; Qur’an 7:204; Sahih Muslim 404',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'تکبیرِ تحریمہ یا ثناء بھولنے کو برابر سمجھ کر سجدہ سہو میں الجھنا یا رکوع کا اطمینان چھوڑ کر سجدے کی طرف بھاگنا۔', en: 'Racing straight from Ruku down to Sajdah without standing completely upright first.' },
        correction: {
          ur: 'تکبیرِ تحریمہ اور قومہ/جلسہ میں ایک سانس جتنا سیدھا و مطمئن ہونا فرض رکن ہے؛ اطمینان کے بغیر نماز باطل ہو جاتی ہے (بخاری ۷۵۷)۔',
          en: 'Pause upright calmly in Qawmah and between Sajdahs until every bone settles into place (Bukhari 757).',
        },
        reference: 'Sahih al-Bukhari 757',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'رکوع و سجدہ میں تعدیلِ ارکان پر اتفاق', en: 'Unanimous Agreement on Tranquility (Tama’ninah)' },
        body: {
          ur: 'جتنی بھی فقہی تفصیلات ہوں، تمام ائمہ اس پر متفق ہیں کہ ٹھونگیں مارنے کی طرح تیز نماز پڑھنے سے نماز ادا نہیں ہوتی؛ ہر رکن میں سکون اور تسبیح کی گنجائش لازمی ہے۔',
          en: 'Regardless of juristic school, rushing through Ruku and Sajdah like a pecking bird invalidates prayer everywhere.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz ke faraiz aur wajibat', 'Pillars & Wajibat of Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 5. NAMAZ RAKAT BHOOL JANA
  {
    id: 'namaz-rakat-bhool-jana',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں رکعت بھول جانا یا رکعتوں کی گنتی میں گڑبڑ کا شرعی حل',
      en: 'Forgetting a Rakat or Losing Count of Rakats in Salah',
    },
    shortSubtitle: {
      ur: 'تین کی جگہ چار یا دو پر سلام پھیر دینا، پانچویں رکعت کا اضافہ اور یقینی حساب کا اصول',
      en: 'Ending prayer early (Dhu-l-Yadayn), standing for a 5th rakat & building on certainty',
    },
    briefIntro: {
      ur: 'نماز کے دوران ذہن بٹنے سے کبھی یہ الجھن ہو جاتی ہے کہ تیسری رکعت ہے یا چوتھی، یا کبھی دو یا تین رکعت پڑھ کر بھولے سے سلام پھیر دیا جاتا ہے۔ احادیثِ نبوی میں ان تمام صورتوں کا نہایت واضح عملی علاج موجود ہے۔',
      en: 'Losing track of which rakat you are in or concluding prayer a rakat too early happens even to focused believers. Authenticated Hadith record exactly how the Prophet ﷺ handled both cases.',
    },
    explanationSections: [
      {
        id: 'rakat-mistake-scenarios',
        heading: { ur: 'رکعت بھول جانے کی تین عملی صورتیں', en: 'Three Scenarios for Rakat Errors & How to Resolve Each' },
        body: {
          ur: 'ہر حالت کا حکم جدا ہے مگر سب میں سجدہ سہو سے نماز مکمل ہو جاتی ہے:',
          en: 'Depending on whether you omitted, added, or doubted a rakat:',
        },
        bullets: [
          {
            ur: '۱۔ کم رکعت پڑھ کر سلام پھیر دینا (حدیث ذو الیدین، بخاری ۴۸۲): اگر چار رکعت والی نماز میں دو یا تین رکعت پڑھ کر بھولے سے سلام پھیر دیا اور تھوڑی ہی دیر بعد یاد آ گیا (مسجد سے باہر نہیں گئے اور زیادہ دنیاوی بات چیت نہیں ہوئی) تو فوراً کھڑے ہو کر باقی رکعتیں مکمل کریں اور آخر میں سلام پھیر کر دو سجدہ سہو کریں۔ (اگر بہت دیر بعد اور وضو ٹوٹنے یا مسجد سے نکلنے کے بعد یاد آئے تو نئے سرے سے پوری نماز پڑھیں)۔',
            en: '1. Concluding Prayer Early (Dhu-l-Yadayn Hadith, Bukhari 482): If you finish Tasleem after 2 or 3 rakats and realize promptly without leaving or breaking Wudu, stand back up immediately, pray the remaining rakat(s), say Tasleem, then perform 2 prostrations of Sajda-e-Sahw after Tasleem.',
          },
          {
            ur: '۲۔ زائد رکعت (مثلاً پانچویں رکعت) کے لیے کھڑے ہو جانا: جیسے ہی یاد آئے فوراً بیٹھ جائیں، تشہد و درود پڑھیں، سلام پھیریں اور بعد میں سجدہ سہو کریں۔ اگر پانچویں رکعت کا سجدہ بھی کر چکے تو فقہِ حنفی میں شفع بنانے کے لیے چھٹی رکعت ملا کر نفل کرنے کا مشورہ بھی ہے اور سجدہ سہو کے ساتھ چار فرض شمار ہو جاتے ہیں (بشرطیکہ چوتھی کے بعد قعدہ کیا ہو)۔',
            en: '2. Standing for an Extra 5th Rakat: Sit down the very instant you realize, finish Tashahhud/Tasleem, and offer Sajda-e-Sahw afterwards. (Bukhari 1226 shows the Prophet ﷺ performed Sajda-e-Sahw after Tasleem when an accidental 5th occurred).',
          },
          {
            ur: '۳۔ شک ہونا کہ تیسری ہے یا چوتھی: صحیح مسلم (۵۷۱) کے مطابق شک چھوڑ کر کم اور یقینی عدد (تیسری) پر بنیاد رکھیں، ایک اور رکعت پڑھ کر آخر میں دو سجدہ سہو کر لیں۔',
            en: '3. Doubting 3 vs 4: Discard the uncertain 4th, assume 3, add 1 more rakat cleanly, then perform Sajda-e-Sahw before Tasleem.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        286,
        'اے ہمارے رب! اگر ہم بھول جائیں یا ہم سے چوک ہو جائے تو ہماری گرفت نہ فرمانا۔',
        'Our Lord, do not impose blame upon us if we have forgotten or erred.',
        {
          ur: 'انسان فطری طور پر بھولتا ہے، اس لیے اللہ نے بھول چوک پر آسانی و اصلاح کا راستہ رکھا۔',
          en: 'Grounds divine concession for unintentional mistakes during worship.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-482', {
        ur: 'حضرت ذو الیدینؓ کے متنبہ کرنے پر نبی ﷺ نے دو رکعت پر سلام پھیرنے کے بعد باقی دو رکعتیں پڑھیں اور آخر میں سجدہ سہو کیا۔',
        en: 'Core Sahih precedent showing how to finish an accidentally shortened prayer.',
      }),
      hadithRef('muslim-sujud-sahw', {
        ur: 'جب کسی کو شک ہو کہ ۳ پڑھیں یا ۴، تو کم عدد پر یقین کرے، چوتھی پوری کرے اور سلام سے پہلے دو سجدے کرے۔',
        en: 'Clear rule for resolving rakat count doubts by building on the lower certain number.',
      }),
    ],
    faqs: [
      {
        id: 'rakat-q1',
        question: { ur: 'اگر چوتھی رکعت کے بعد آخری قعدہ کیے بغیر پانچویں کے لیے کھڑے ہو کر سجدہ کر لیں تو کیا نماز بچ سکتی ہے؟', en: 'What if I skipped the final sitting after the 4th rakat and prostrated a 5th time?' },
        answer: {
          ur: 'اگر چوتھی کے بعد قعدہ نہیں کیا تھا مگر پانچویں کا سجدہ کر لیا تو فقہِ حنفی کے مطابق چوتھی رکعت کا قعدہ اخیرہ (جو فرض رکن ہے) چھوٹنے سے فرض باطل ہو جاتا ہے اور وہ نماز نفل بن جائے گی؛ چنانچہ دوبارہ فرض پڑھنے ہوں گے۔ اس کے برعکس جمہور کے نزدیک واپس بیٹھ کر تشہد و سجدہ سہو سے اصلاح کی کوشش کی جائے، مگر قعدہ رہ کر پانچواں سجدہ ہو جانے پر نماز دہرانا نہایت احتیاط ہے۔',
          en: 'Under Hanafi fiqh, skipping the final obligatory sitting after the 4th rakat and performing the 5th Sajdah invalidates that Fard sitting, converting the unit into Nafl—so repeat the Fard prayer calmly. Whenever you catch the mistake BEFORE doing the 5th Sajdah, drop down immediately to finish the 4th sitting.',
        },
        reference: 'Fiqh of Qada Akhirah as an obligatory pillar',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رکعتوں میں شک پڑتے ہی پوری نماز توڑ کر دوبارہ شروع کرنا۔', en: 'Canceling an entire prayer whenever you briefly lose track of rakats.' },
        correction: {
          ur: 'نماز ہرگز نہ توڑیں؛ کم عدد پر بنیاد رکھ کر ایک رکعت بڑھا لیں اور سلام سے پہلے دو سجدہ سہو کر لیں (مسلم ۵۷۱)۔',
          en: 'Never abort a valid Salah—assume the lesser certain number, add a rakat, and perform Sajda-e-Sahw.',
        },
        reference: 'Sahih Muslim 571',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'انفرادی اور جماعت کی نماز میں فرق', en: 'Congregational vs Solo Prayer' },
        body: {
          ur: 'جماعت کی نماز میں اگر مقتدی بھول جائے کہ کون سی رکعت ہے تو امام کی پیروی کرے؛ امام کے ساتھ شامل رکعتیں امام کی تعداد پر ہی محمول ہوں گی۔',
          en: 'In Jamaat, always follow the Imam’s count; do not act independently against the congregation.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein rakat bhool jana', 'Forgetting a Rakat in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 6. NAMAZ RUKU MEIN GHALTI
  {
    id: 'namaz-ruku-mein-ghalti',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں رکوع کی غلطیاں (رکوع بھول جانا، جلدی اٹھنا یا تسبیح بھولنا)',
      en: 'Mistakes in Ruku: Skipping, Rushing & Forgetting Tasbeeh',
    },
    shortSubtitle: {
      ur: 'رکوع رہ جانے پر واپسی کا حکم، سجدے سے اٹھ کر کیا کریں اور کمر سیدھی رکھنے کی تاکید',
      en: 'What to do if you skipped Ruku before Sajdah, posture errors & missing Tasbeeh',
    },
    briefIntro: {
      ur: 'رکوع نماز کے بنیادی فرض ارکان میں سے ایک ہے۔ بعض اوقات نمازی قراءت کے بعد سیدھا سجدے میں چلا جاتا ہے اور اسے رکوع کرنا یاد نہیں رہتا، یا رکوع میں کمر سیدھی کیے بغیر فوراً اٹھ جاتا ہے۔ ان تمام صورتوں کے واضح احکام جاننا ضروری ہے۔',
      en: 'Ruku is an obligatory pillar of every rakat. Whether you drop straight from standing into Sajdah forgetting Ruku, lift your head prematurely, or forget "Subhana Rabbiyal-Azim," clear solutions exist.',
    },
    explanationSections: [
      {
        id: 'ruku-missing-remedies',
        heading: { ur: 'رکوع سے متعلق چار اہم غلطیاں اور ان کا شرعی علاج', en: 'Four Ruku Scenarios & Exact Remedies' },
        body: {
          ur: 'درج ذیل صورتوں کے مطابق عمل کریں:',
          en: 'Handle each Ruku error precisely as follows:',
        },
        bullets: [
          {
            ur: '۱۔ رکوع کیے بغیر سجدے میں چلے جانا: اگر سجدے میں جاتے ہوئے یا سجدے کے اندر یاد آ جائے کہ میں نے رکوع نہیں کیا، تو فوراً سیدھے کھڑے ہوں، اطمینان سے رکوع اور قومہ کریں، پھر دونوں سجدے کریں اور آخر میں سجدہ سہو کر لیں۔',
            en: '1. Realizing Mid-Sajdah You Skipped Ruku: Immediately rise back up to standing, perform Ruku calmly, rise into Qawmah, perform the two Sajdahs, and add Sajda-e-Sahw at the end.',
          },
          {
            ur: '۲۔ اگلی رکعت میں جا کر پچھلی رکعت کا رکوع یاد آنا: چونکہ پچھلی رکعت رکوع کے بغیر ناقص رہی، اس لیے موجودہ رکعت پچھلی کی جگہ شمار ہو جائے گی؛ چنانچہ ایک مزید رکعت آخر میں پڑھ کر پورا کریں اور سجدہ سہو کریں (حنفیہ کے نزدیک اگر رکوع چھوٹ جائے تو پچھلی رکعت قضا کرنی لازم ہوتی ہے یعنی آخر میں ۱ رکعت مزید پڑھ کر سجدہ سہو کریں)۔',
            en: '2. Realizing in a Later Rakat That an Earlier Ruku Was Skipped: The earlier rakat without Ruku is nullified; your current rakat replaces it, so simply add one extra rakat at the end and conclude with Sajda-e-Sahw.',
          },
          {
            ur: '۳۔ رکوع میں تسبیح (سبحان ربی العظیم) بھول جانا: تسبیح بھولنے سے رکوع فرض ادا ہو جاتا ہے؛ حنابلہ کے ہاں سجدہ سہو کر لینا چاہیے جبکہ حنفی و شافعی فقہ میں سجدہ سہو لازم نہیں۔',
            en: '3. Forgetting "Subhana Rabbiyal-Azim" in Ruku: The Ruku pillar still counts; Hanbali fiqh prescribes Sajda-e-Sahw for omitting the Tasbeeh, while Hanafi/Shafi’i consider prayer valid without Sajda-e-Sahw.',
          },
          {
            ur: '۴۔ رکوع کے بعد سیدھا کھڑا ہوئے بغیر فوراً سجدے میں گر جانا: رکوع سے پورا سیدھا کھڑا ہونا (قومہ) واجب و رکن ہے؛ اگر کوئی بغیر سیدھا ہوئے سجدے میں گر جائے تو نماز ٹوٹ جاتی ہے (بخاری ۷۵۷)۔',
            en: '4. Skipping Rising Upright (Qawmah): Rising straight and pausing momentarily before dropping to Sajdah is mandatory (Bukhari 757); bending straight from Ruku to Sajdah invalidates prayer.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        43,
        'اور نماز قائم کرو اور زکوٰۃ ادا کرو اور رکوع کرنے والوں کے ساتھ رکوع کرو۔',
        'And establish prayer and give zakah and bow with those who bow [in worship and obedience].',
        {
          ur: 'رکوع نماز کی اس قدر بنیادی شناخت ہے کہ اللہ تعالیٰ نے پوری نماز کو بھی رکوع سے تعبیر فرمایا۔',
          en: 'Underscores Ruku as a signature pillar representing worship itself.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-757', {
        ur: 'نبی ﷺ نے فرمایا: پھر رکوع کرو یہاں تک کہ رکوع میں پورا اطمینان آ جائے، پھر سر اٹھاؤ یہاں تک کہ سیدھے کھڑے ہو جاؤ۔',
        en: 'Commands both full composure inside Ruku and standing upright afterward before prostrating.',
      }),
    ],
    faqs: [
      {
        id: 'ruku-q1',
        question: { ur: 'بجائے تسبیح کے اگر کوئی رکوع میں بھی "سبحان ربی الاعلیٰ" پڑھ لے تو کیا حکم ہے؟', en: 'What if I accidentally recite "Subhana Rabbiyal-A’la" in Ruku instead of "Al-Azim"?' },
        answer: {
          ur: 'نماز بالکل درست ہو جائے گی اور سجدہ سہو بھی لازم نہیں؛ کیونکہ رکوع میں ذکر کی تسبیح تبدیل ہونے سے رکن یا واجب ضائع نہیں ہوتا (خصوصاً جب اللہ کی تعظیم و تسبیح پڑھی گئی ہو)۔',
          en: 'Your prayer remains valid and does not require Sajda-e-Sahw, though try to distinguish Ruku (Al-Azim) and Sajdah (Al-A’la) attentively.',
        },
        reference: 'Principles of Dhikr placement in Salah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رکوع میں کمر ٹیڑھی رکھنا یا سر بہت اوپر اٹھا کر یا بہت نیچے لٹکا کر جلد بازی کرنا۔', en: 'Arching the back awkwardly or drooping the head below the spine in a hurried Ruku.' },
        correction: {
          ur: 'گھٹنوں کو مضبوطی سے ہاتھوں سے تھامیں، کمر بالکل سیدھی و ہموار رکھیں اور کم از کم ۳ بار تسبیح اطمینان سے پڑھیں (مسلم ۴۹۸)۔',
          en: 'Grasp your knees firmly with fingers spread, flatten the back horizontally, and pause calmly.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'مقتدی کی رکوع پکڑنے کی حد', en: 'Latecomer Catching Ruku With the Imam' },
        body: {
          ur: 'اگر دیر سے آنے والا شخص امام کے سیدھا کھڑا ہونے سے پہلے رکوع میں شریک ہو کر ذرا سا ٹھہر جائے تو اس کی وہ رکعت مکمل مانی جاتی ہے؛ اور اگر امام "سمع اللہ لمن حمدہ" کہہ کر اٹھ گیا ہو تو پھر وہ رکعت شمار نہیں ہوگی۔',
          en: 'Joining the Imam stably in Ruku before he rises upright catches the whole rakat.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein ruku ki ghaltiyan', 'Ruku Mistakes in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 7. NAMAZ SAJDAH MEIN GHALTI
  {
    id: 'namaz-sajdah-mein-ghalti',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں سجدے کی غلطیاں (ایک سجدہ بھولنا، پاؤں اٹھ جانا اور سات ہڈیاں)',
      en: 'Mistakes in Sajdah: Missing a Prostration, Lifted Feet & Seven Bones Rule',
    },
    shortSubtitle: {
      ur: 'سات اعضاء زمین پر ٹکانا، ایک سجدے کے بعد کھڑے ہو جانا اور کہنیاں زمین پر نہ بچھانا',
      en: 'Prostrating properly on seven bones, lifting toes off ground & fixing a forgotten Sajdah',
    },
    briefIntro: {
      ur: 'سجدہ بندے کے لیے اللہ کے سب سے زیادہ قریب ہونے کی حالت ہے (صحیح مسلم ۴۸۲)۔ ہر رکعت میں دو مکمل سجدے فرض ہیں۔ سجدے میں اعضاء کی درست وضع اور ایک سجدہ بھول جانے کا علاج جاننا ہر نمازی کے لیے ضروری ہے۔',
      en: 'Sajdah is when a servant is closest to Allah, and two full prostrations per rakat are obligatory pillars. Avoiding posture mistakes like lifted feet or collapsed elbows—and correcting a missed Sajdah—protects prayer validity.',
    },
    explanationSections: [
      {
        id: 'seven-bones-sajdah',
        heading: { ur: 'سجدے کے سات لازمی اعضاء (صحیح بخاری ۸۱۲)', en: 'The Seven Obligatory Bones of Prostration (Bukhari 812)' },
        body: {
          ur: 'نبی ﷺ نے فرمایا: مجھے سات ہڈیوں پر سجدہ کرنے کا حکم دیا گیا ہے: پیشانی (اور اسی کے ساتھ ناک کی نوک زمین پر لگے)، دونوں ہتھیلیاں، دونوں گھٹنے، اور دونوں پاؤں کی انگلیوں کے سرے۔ اگر پورے سجدے میں دونوں پاؤں زمین سے اوپر اٹھ جائیں یا پیشانی زمین پر نہ لگے تو سجدہ درست نہیں ہوتا۔',
          en: 'Prophet Muhammad ﷺ said: "I have been ordered to prostrate on seven bones: the forehead (alongside the nose touching down), two palms, two knees, and the tips of the toes of both feet" (Bukhari 812). Lifting both feet completely into the air throughout Sajdah violates this command.',
        },
      },
      {
        id: 'missing-one-sajdah',
        heading: { ur: 'ایک سجدہ بھول کر کھڑے ہو جانا یا تین سجدے کر لینا', en: 'Forgetting the Second Sajdah or Adding a Third' },
        body: {
          ur: 'اگر ایک سجدہ کرنے کے بعد بھولے سے اگلی رکعت کے لیے کھڑے ہو جائیں: (۱) اگلی رکعت کے رکوع سے پہلے یاد آ جائے تو فوراً بیٹھ کر دوسرا سجدہ کریں، پھر اگلی رکعت پڑھیں اور آخر میں سجدہ سہو کریں۔ (۲) اگر اگلی رکعت کا رکوع یا سجدہ بھی کر لیا، تو پچھلی نامکمل رکعت شمار نہیں ہوگی؛ چنانچہ آخر میں ایک مزید رکعت پڑھ کر پورا کریں اور سجدہ سہو کریں۔ (۳) اگر غلطی سے دو کی بجائے تین سجدے ہو جائیں تو نماز جاری رکھ کر آخر میں سجدہ سہو کر لیں۔',
          en: 'If you stand up after performing only 1 Sajdah: (1) If remembered before bowing into Ruku of the new rakat, drop straight back to sit briefly, complete the missed 2nd Sajdah, rise for the next rakat, and perform Sajda-e-Sahw at the end. (2) If you only realize after praying another Rakat/Ruku, discard the incomplete unit by adding an extra rakat at the end plus Sajda-e-Sahw. (3) If you accidentally make 3 Sajdahs, finish prayer and do Sajda-e-Sahw.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        96,
        19,
        'خبردار! اس کی اطاعت ہرگز نہ کریں اور سجدہ کیجیے اور (اپنے رب کا) قرب حاصل کیجیے۔',
        'No! Do not obey him. But prostrate and draw near [to Allah].',
        {
          ur: 'سجدہ اللہ کے قرب اور بندگی کی انتہا ہے، جس کا ادب اور صحت نہایت اہم ہے۔',
          en: 'Elevates prostration as the pinnacle of closeness to Allah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-812', {
        ur: 'سات ہڈیوں (پیشانی مع ناک، ہتھیلیاں، گھٹنے اور پاؤں کے پنجے) پر سجدہ کرنے کی صریح نبوی تعلیم۔',
        en: 'Definitive Hadith establishing the exact 7 contact points of valid Sajdah.',
      }),
      hadithRef('bukhari-757', {
        ur: 'سجدہ کر کے اطمینان، پھر دونوں سجدوں کے درمیان سیدھا بیٹھ کر اطمینان کا حکم۔',
        en: 'Mandates full tranquility during both prostrations and the sitting pause between them.',
      }),
    ],
    faqs: [
      {
        id: 'sajdah-q1',
        question: { ur: 'سجدے میں کہنیاں زمین پر بچھا دینا کیسا ہے؟', en: 'Is resting forearms and elbows flat on the floor during Sajdah permitted?' },
        answer: {
          ur: 'مردوں کے لیے صحیح بخاری (۸۲۲) میں اس کی سخت ممانعت آئی ہے کہ کتے کی طرح بازو زمین پر نہ بچھائیں بلکہ کہنیاں زمین اور پہلوؤں سے الگ/بلند رکھیں۔ خواتین کے بارے میں بعض فقہاء پردے و سمٹنے کی مصلحت سے سمیٹ کر رکھنے کو بہتر کہتے ہیں، مگر عام نبوی ادب سب کے لیے کہنیاں اٹھائے رکھنا ہے جب تک تنگی نہ ہو۔',
          en: 'Sahih al-Bukhari 822 explicitly forbids sprawling the forearms flat on the ground like a beast; keep elbows lifted away from the floor and clear of your sides.',
        },
        reference: 'Sahih al-Bukhari 822',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'پگڑی یا ٹوپی پیشانی پر اتنی نیچے باندھنا کہ چمڑا بالکل زمین سے نہ لگے، یا سجدے میں دونوں پاؤں ہوا میں اٹھا لینا۔', en: 'Keeping toes floating off the floor during Sajdah or blocking the entire forehead behind thick headwear.' },
        correction: {
          ur: 'ٹوپی/حجاب تھوڑا پیچھے رکھیں تاکہ پیشانی اور ناک صاف زمین پر ٹکیں، اور دونوں پاؤں کی انگلیاں قبلہ رخ موڑ کر زمین پر جمائے رکھیں۔',
          en: 'Push caps/scarves clear of the forehead so skin & nose press the ground, and keep toes curled firmly onto the mat facing Qiblah.',
        },
        reference: 'Sahih al-Bukhari 812',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'دونوں سجدوں کے درمیان کا جلسہ (درمیانی بیٹھک)', en: 'Do Not Rush the Sitting Between the Two Sajdahs' },
        body: {
          ur: 'کئی لوگ پہلے سجدے سے آدھا سر اٹھا کر فوراً دوسرے سجدے میں گر جاتے ہیں، حالانکہ دونوں سجدوں کے درمیان سیدھا بیٹھ کر "رب اغفر لی، رب اغفر لی" پڑھنا فرض رکن ہے۔',
          en: 'Sit completely upright and pause between the first and second Sajdah reciting "Rabbighfir li" before going down again.',
        },
      },
    ],
    researchSources: makeResearchSources('sajde ki ghaltiyan', 'Sajdah Mistakes in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 8. NAMAZ QIRAAT MEIN GHALTI
  {
    id: 'namaz-qiraat-mein-ghalti',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں قراءت کی غلطیاں (فاتحہ بھولنا، آیت غلط پڑھنا یا اٹک جانا)',
      en: 'Recitation Mistakes in Salah: Forgetting Al-Fatihah, Slips & Stuttering',
    },
    shortSubtitle: {
      ur: 'زیر زبر کی کون سی غلطی نماز فاسد کرتی ہے اور امام کو لقمہ دینے کے احکام',
      en: 'Meaning-changing errors vs minor slips, skipping Surah & prompting the Imam',
    },
    briefIntro: {
      ur: 'نماز میں قراءت قلب و روح کی غذا ہے۔ اگر نمازی سورۃ الفاتحہ یا دوسری سورت پڑھنا بھول جائے، یا عربی الفاظ و اعراب میں غلطی ہو جائے، تو کب نماز باقی رہتی ہے اور کب دہرانی ضروری ہوتی ہے؟',
      en: 'Every worshipper occasionally loses their place while reciting a Surah or mispronounces a vowel. Islamic scholars clearly distinguish minor unintentional slips from errors that distort Quranic meaning.',
    },
    explanationSections: [
      {
        id: 'qiraat-errors-ruling',
        heading: { ur: 'تلاوت کی غلطیوں کے شرعی احکام', en: 'Categories of Recitation Errors' },
        body: {
          ur: 'قراءت سے متعلق غلطیوں کی چار اہم صورتیں ہیں:',
          en: 'Distinguish carefully between forgetting Al-Fatihah, forgetting the added Surah, and pronunciation slips:',
        },
        bullets: [
          {
            ur: '۱۔ سورۃ الفاتحہ بھول جانا (سری یا منفرد نماز میں): چونکہ فاتحہ فرض/واجب رکن ہے، اگر رکوع سے پہلے یاد آئے تو فوراً فاتحہ پڑھ لیں۔ اگر تیسری یا چوتھی فرض رکعت میں سورت نہ پڑھی اور صرف فاتحہ پڑھی تو کوئی حرج نہیں بلکہ یہی سنت ہے۔ اگر پہلی دو رکعتوں میں فاتحہ چھوٹ گئی (بغیر امام کے پیچھے) تو جمہور کے ہاں وہ رکعت مکمل نہیں ہوئی اور ایک رکعت کا اضافہ و سجدہ سہو کیا جائے؛ جبکہ حنفی فقہ میں صرف قعدہ و سجدہ سہو کا تدارک ہے، مگر صحیح بخاری ۷۵۶ کے پیشِ نظر فاتحہ کی رکعت دہرانا سب سے محفوظ ہے۔',
            en: '1. Forgetting Al-Fatihah Alone: If remembered before Ruku, recite it before bowing. If praying solo or in the 1st/2nd rakats and Al-Fatihah was skipped completely, Majority scholars require making up that rakat (+ Sajda-e-Sahw) because Al-Fatihah is a pillar (Bukhari 756).',
          },
          {
            ur: '۲۔ فاتحہ کے بعد سورت بھول جانا: پہلی دو رکعتوں میں فاتحہ کے بعد سورت پڑھنا سنت (جمہور) یا واجب (احناف) ہے۔ بھول کر رکوع میں چلے گئے تو حنفی طریقے کے مطابق آخر میں سجدہ سہو کر لیں؛ سورت پڑھنے کے لیے رکوع سے کھڑے نہ ہوں۔',
            en: '2. Forgetting the Extra Surah After Al-Fatihah: In the Hanafi school, perform Sajda-e-Sahw at the end (never break Ruku once bowed); under Shafi’i/Hanbali, prayer is complete even without Sajda-e-Sahw.',
          },
          {
            ur: '۳۔ سورت میں اٹک جانا: اگر کوئی آیت بھول جائیں اور یاد نہ آئے تو اگلی یاد والی آیت پر چلے جائیں یا اللہ اکبر کہہ کر رکوع کر لیں؛ اگر آپ امام ہیں تو مقتدی صحیح آیت بتا کر لقمہ دے سکتے ہیں۔',
            en: '3. Getting Stuck Mid-Surah: Simply transition smoothly to another verse or Surah you remember, or bow into Ruku calmly if sufficient verses were read.',
          },
          {
            ur: '۴۔ تلفظ اور اعراب کی غلطی (زلت القاری): اگر بھول سے ایسا غلط لفظ یا اعراب پڑھا جائے جس سے معنیٰ بالکل فاسد یا کفریہ ہو جائیں، تو فوراً درست کر کے صحیح آیت دہرا لیں (ورنہ نماز دہرانی پڑ سکتی ہے، خاص کر اگر سورۃ الفاتحہ میں معنی بگڑ جائیں)۔ معمولی غنہ/مد یا تشدید کی بھول چوک سے نماز فاسد نہیں ہوتی۔',
            en: '4. Pronunciation/Vowel Slips: Minor Tajweed lapses (madd, ghunnah) never invalidate prayer. Only clear meaning-destroying distortion—especially within Al-Fatihah—should be corrected immediately by re-reciting the verse properly.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        73,
        4,
        'اور قرآن کو خوب ٹھہر ٹھہر کر صاف و واضح پڑھا کیجیے۔',
        'And recite the Qur’an with measured recitation.',
        {
          ur: 'ٹھہر کر ترتیل سے پڑھنے سے تلفظ کی غلطیاں خودبخود کم ہو جاتی ہیں۔',
          en: 'Calm, measured pacing eliminates hurried recitation blunders.',
        }
      ),
      quranRef(
        73,
        20,
        'پس جتنا قرآن آسانی سے ممکن ہو وہی پڑھ لیا کرو۔',
        'So recite what is easy [for you] of the Qur’an.',
        {
          ur: 'طویل سورت یاد نہ ہونے یا بیمار ہونے پر مختصر و آسان آیات پڑھنے کی قرآنی رخصت۔',
          en: 'Grants ease when only short passages are memorized or difficulty strikes.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-756', {
        ur: 'جو شخص نماز میں سورۃ الفاتحہ نہ پڑھے اس کی نماز مکمل نہیں ہوتی۔',
        en: 'Highlights Al-Fatihah as essential in prayer recitation.',
      }),
    ],
    faqs: [
      {
        id: 'qiraat-q1',
        question: { ur: 'اگر پہلی رکعت میں قل اعوذ برب الناس پڑھ لی اور دوسری میں قل ہو اللہ احد پڑھی (ترتیب الٹ گئی) تو کیا نماز ٹوٹ جاتی ہے؟', en: 'Does reciting Surahs out of Quranic order (e.g., Surah An-Nas then Al-Ikhlas) break Salah?' },
        answer: {
          ur: 'نہیں! نماز بالکل درست ہے اور سجدہ سہو کی بھی ضرورت نہیں۔ البتہ جان بوجھ کر مصحف کی ترتیب کے خلاف سورتیں نہ پڑھنا بہتر و ادب ہے۔ بھولے سے ہو جائے تو کوئی مضائقہ نہیں۔',
          en: 'No! The prayer is completely valid without needing Sajda-e-Sahw, though maintaining forward order intentionally is good etiquette.',
        },
        reference: 'Sahih Muslim 772 (Prophet ﷺ read Nisa then Aal-Imran)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'امام کے قراءت میں ذرا سی غلطی یا وقف پر پیچھے سے کئی مقتدیوں کا یکدم شور مچا دینا۔', en: 'Multiple followers shouting corrections simultaneously the split-second an Imam pauses.' },
        correction: {
          ur: 'پہلے دو تین سیکنڈ رک کر دیکھیں کہ امام خود یاد کر کے درست کر رہا ہے یا نہیں؛ اگر واقعی اٹک جائے تو امام کے پیچھے کھڑا صرف ایک حافظِ قرآن نرمی سے لقمہ دے۔',
          en: 'Give the Imam a couple seconds to self-correct; if stuck, only one knowledgeable follower directly behind should calmly prompt him.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'زبان کے ساتھ ہونٹ ہلنا ضروری ہے', en: 'Whispered Reading Still Requires Moving Lips & Tongue' },
        body: {
          ur: 'سری نمازوں (ظہر، عصر یا آخری رکعتوں) میں محض دل کے اندر سوچنا قراءت نہیں کہلاتا؛ ہونٹوں اور زبان کی ہلکی حرکت سے خود کو سنائی دینے والی آہستہ آواز ضروری ہے۔',
          en: 'In silent prayers, merely thinking verses mentally without moving lips and tongue does not count as recitation.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein qiraat ki ghaltiyan', 'Recitation Mistakes in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 9. NAMAZ TASHAHHUD BHOOL JANA
  {
    id: 'namaz-tashahhud-bhool-jana',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں تشہد (قعدہ) بھول جانا اور درود کی غلطیاں',
      en: 'Forgetting Tashahhud (First Sitting vs Final Sitting) in Salah',
    },
    shortSubtitle: {
      ur: 'قعدہ اولیٰ چھوڑ کر کھڑا ہو جانے کا نبوی قانون اور قعدہ اخیرہ کا فرق',
      en: 'Middle sitting rule (Bukhari 1224/1225), standing halfway vs fully upright & final sitting',
    },
    briefIntro: {
      ur: 'چار اور تین رکعت والی نمازوں میں دو رکعت کے بعد درمیانی تشہد (قعدہ اولیٰ) بھول جانا سب سے عام غلطیوں میں سے ہے۔ رسول اللہ ﷺ نے خود عملاً اس کی اصلاح سکھا کر امت کے لیے قانون واضح فرما دیا۔',
      en: 'Forgetting to pause for the middle Tashahhud after two rakats is one of the commonest slips in 3- or 4-rakat prayers. The Prophet’s ﷺ own practical precedent leaves zero ambiguity.',
    },
    explanationSections: [
      {
        id: 'first-sitting-vs-last',
        heading: { ur: 'درمیانی قعدہ (قعدہ اولیٰ) بھولنے کے تین مراحل', en: 'Three Stages When Standing Up From the First Sitting' },
        body: {
          ur: 'جب آپ دوسری رکعت کے سجدے سے اٹھ کر تیسری کے لیے کھڑے ہونے لگیں تو یاد آنے کے وقت کے حساب سے حکم بدلتا ہے:',
          en: 'Action depends on how upright you stood before realizing:',
        },
        bullets: [
          {
            ur: '۱۔ اگر ابھی گھٹنوں کے قریب ہی تھے اور سیدھے کھڑے نہیں ہوئے: تو فوراً بیٹھ جائیں، التحیات پڑھیں اور نماز مکمل کریں (اکثر علماء کے ہاں سجدہ سہو کی حاجت نہیں یا احتیاطاً کر سکتے ہیں اگر قریب القیام تھے)۔',
            en: '1. Realizing Halfway Before Standing Straight: Sit back down immediately, recite At-Tahiyyat, and finish normally.',
          },
          {
            ur: '۲۔ اگر پورے سیدھے کھڑے ہو چکے (اور تیسری کی قراءت شروع کر دی یا سیدھا قیام بن گیا): تو ہرگز واپس نہ بیٹھیں! تیسری رکعت جاری رکھیں، پوری نماز ختم کر کے سلام سے پہلے (یا فقہِ حنفی طریقے پر) دو سجدہ سہو کر لیں (صحیح بخاری ۱۲۲۵)۔',
            en: '2. Once Completely Standing Upright: Do NOT sit back down! Continue the 3rd rakat smoothly and remedy the missed sitting with Sajda-e-Sahw at the end (Bukhari 1225).',
          },
          {
            ur: '۳۔ اگر امام بھول کر سیدھا کھڑا ہو جائے: تو مقتدی بھی امام کی پیروی میں کھڑے ہو جائیں؛ اگر امام واپس بیٹھے بھی نہیں تو مقتدی اکیلا نہ بیٹھا رہے بلکہ امام کے ساتھ آخر میں سجدہ سہو کرے۔',
            en: '3. If the Imam Stands Straight: Followers stand with him rather than staying seated alone, then perform Sajda-e-Sahw alongside the Imam.',
          },
        ],
      },
      {
        id: 'last-sitting-and-durood',
        heading: { ur: 'آخری قعدہ (قعدہ اخیرہ) اور درود بھول جانے کا حکم', en: 'Final Sitting & Forgetting Durood Ibrahim' },
        body: {
          ur: 'آخری تشہد کی بیٹھک فرض رکن ہے؛ اسے چھوڑ کر کھڑے ہو جائیں تو (پانچویں کے سجدے سے پہلے) فوراً بیٹھ جائیں اور سجدہ سہو کریں۔ اگر التحیات کے بعد درودِ ابراہیمی یا دعا بھول کر سلام پھیر دیا تو جمہور کے نزدیک نماز صحیح ہے (شافعیہ میں آخری قعدے میں کم از کم "اللہم صل علی محمد" رکن ہے)۔ اور اگر درمیانی قعدے میں بھولے سے التحیات کے بعد درود شریف بھی شروع کر دیا تو فقہِ حنفی میں تاخیرِ قیام پر سجدہ سہو کیا جاتا ہے جبکہ محدثین و دیگر فقہاء کے نزدیک سجدہ سہو لازم نہیں۔',
          en: 'The final sitting itself is a mandatory pillar—always return to it immediately if stood accidentally before a 5th prostration. Forgetting Durood after Tashahhud leaves prayer valid under Hanafi/Maliki views (while Shafi’i jurists require at least brief Salawat in the final sitting). Starting Durood accidentally during the middle Tashahhud simply warrants continuing once noticed (Hanafi recommends Sajda-e-Sahw if prolonged).',
        },
      },
    ],
    quranRefs: [
      quranRef(
        33,
        56,
        'بیشک اللہ اور اس کے فرشتے نبی پر درود بھیجتے ہیں؛ اے ایمان والو! تم بھی ان پر درود و سلام بھیجو۔',
        'Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.',
        {
          ur: 'نماز کے تشہد میں درود و سلام پڑھنے کی فضیلت اور قرآنی بنیاد۔',
          en: 'Quranic foundation honoring blessings upon the Prophet ﷺ inside final Tashahhud.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1225', {
        ur: 'نبی ﷺ دو رکعت کے بعد سیدھے کھڑے ہو گئے، تشہد نہ پڑھا اور صحابہ کے سبحان اللہ کہنے پر بھی بیٹھے نہیں بلکہ نماز کے آخر میں سلام سے پہلے دو سجدہ سہو فرمائے۔',
        en: 'Exact Prophetic ruling: do not sit back down after standing upright; finish with Sajda-e-Sahw.',
      }),
    ],
    faqs: [
      {
        id: 'tashahhud-q1',
        question: { ur: 'اگر درمیانی تشہد میں التحیات آدھی بھول جائے تو کیا کریں؟', en: 'What if I forget a line in the middle of reciting At-Tahiyyat?' },
        answer: {
          ur: 'جتنی یاد آئے پڑھ کر کلمہ شہادت مکمل کریں اور تیسری رکعت کے لیے اٹھ جائیں، سجدہ سہو ضروری نہیں (البتہ صحیح الفاظ نماز سے باہر یاد کر لینا ضروری ہے)۔',
          en: 'Recite what you remember faithfully, conclude the Shahadah, and proceed—then review the accurate Arabic wording after prayer.',
        },
        reference: 'Fiqh of Tashahhud wording variants in Sahihain',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'پورا کھڑا ہو جانے کے بعد بھی پیچھے مقتدیوں کے لقمے پر ڈر کر واپس بیٹھ جانا۔', en: 'Dropping back into a sitting position after already standing tall just because followers shouted SubhanAllah.' },
        correction: {
          ur: 'صحیح بخاری (۱۲۲۵) میں نبی ﷺ سیدھے کھڑے رہنے کے بعد واپس نہیں بیٹھے؛ مقتدیوں کو بھی یہ حکم معلوم ہونا چاہیے کہ جب امام پورا کھڑا ہو جائے تو اسے واپس بٹھانے کی کوشش نہ کریں۔',
          en: 'Once standing upright, stay standing and fix it with Sajda-e-Sahw at the end—both Imams and followers should learn Bukhari 1225.',
        },
        reference: 'Sahih al-Bukhari 1225',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'درمیانی قعدے میں کتنی دیر بیٹھیں؟', en: 'Keep the Middle Tashahhud Concise' },
        body: {
          ur: 'حدیث کے مطابق نبی ﷺ دو رکعت کے بعد اتنی دیر بیٹھتے تھے گویا گرم پتھر پر بیٹھے ہوں (یعنی محض التحیات پڑھ کر فوراً تیسری کے لیے کھڑے ہو جاتے، لمبی دعائیں آخری قعدے کے لیے خاص تھیں)۔',
          en: 'Keep the middle sitting brief (At-Tahiyyat only), saving personal Duas for the final sitting.',
        },
      },
    ],
    researchSources: makeResearchSources('tashahhud bhool jana namaz', 'Forgetting Tashahhud in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 10. NAMAZ MEIN SHAK WASWASE
  {
    id: 'namaz-mein-shak-waswase',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'نماز میں شک و وسوسے، دھیان بٹ جانا اور خشوع حاصل کرنے کے طریقے',
      en: 'Doubts, Stray Thoughts & Overcoming Waswasah in Salah',
    },
    shortSubtitle: {
      ur: 'وسوسۂ شیطان کا نبوی علاج، یقینی عدد کا قانون اور نماز میں توجہ کیسے جمائیں',
      en: 'Dealing with Shaytanic distractions (Khinzab), repeated doubts & cultivating Khushu',
    },
    briefIntro: {
      ur: 'بے شمار نمازی شکایت کرتے ہیں کہ تکبیر کہتے ہی دنیا بھر کے خیالات آ جاتے ہیں یا ہر رکعت میں شک پڑتا ہے کہ سجدہ ایک ہوا یا دو۔ اسلام نے خشوع پیدا کرنے اور وسوسے توڑنے کے عملی نبوی طریقے بیان کیے ہیں۔',
      en: 'Many worshippers struggle with racing worldly thoughts or nagging doubts ("Did I do one prostration or two?") the moment prayer starts. Sunnah addresses both mental focus and obsessive Waswasah.',
    },
    explanationSections: [
      {
        id: 'handling-doubts-khushu',
        heading: { ur: 'نماز میں شک اور کثرتِ وسوسہ میں فرق', en: 'Distinguishing Occasional Doubt From Chronic Waswasah' },
        body: {
          ur: 'دونوں حالتوں کا شرعی علاج جدا ہے:',
          en: 'Islamic jurisprudence distinguishes rare confusion from daily compulsive anxiety:',
        },
        bullets: [
          {
            ur: 'کبھی کبھار حقیقی شک: اگر کبھی اتفاقاً شک ہو جائے کہ کتنی رکعتیں یا کتنے سجدے ہوئے، تو کم (یقینی) تعداد پر بنا رکھیں، بقیہ ادا کریں اور آخر میں سجدہ سہو کر لیں (صحیح مسلم ۵۷۱)۔',
            en: 'Occasional Genuine Doubt: Build upon certainty (the lesser number), complete the rest, and offer Sajda-e-Sahw before Tasleem.',
          },
          {
            ur: 'روزانہ کا مرض / کثرتِ وسوسہ: اگر ہر نماز میں بار بار شک آتا ہو کہ فاتحہ پڑھی یا نہیں، سجدہ ایک ہوا یا دو، تو علمائے امت متفق ہیں کہ وسوسے کا مریض سجدہ سہو نہ کرے اور نہ بار بار رکعتیں دہرائے؛ بلکہ غالب گمان یا زیادہ تعداد مان کر نماز ختم کرے اور اس وہم کو جھٹک دے۔',
            en: 'Chronic Compulsive Waswasah: Scholars unanimously instruct sufferers of chronic doubt to IGNORE the whisper completely—do NOT repeat pillars or repeat the prayer—to starve Shaytan’s trick.',
          },
        ],
      },
      {
        id: 'cultivating-khushu-quran',
        heading: { ur: 'نماز میں خشوع اور دل لگانے کے عملی اسباب', en: 'Practical Steps to Gain Focus (Khushu)' },
        body: {
          ur: 'تلاوت اور تسبیحات کے مختصر اردو/انگریزی معنیٰ یاد کریں، ہر رکن کو آہستگی سے ادا کریں، نگاہیں سجدے کی جگہ (اور تشہد میں شہادت کی انگلی پر) رکھیں، موبائل سائلنٹ کر کے دور رکھیں، اور سونے یا کھانے کی شدید حاجت سے پہلے نماز کے لیے سکون سے کھڑے ہوں۔',
          en: 'Learn the concise meanings of Al-Fatihah and Adhkar, slow your physical movements, keep eyes fixed on the prostration spot, silence mobile notifications, and avoid rushing into prayer while hungry or needing the restroom.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        23,
        1,
        'یقیناً کامیاب ہو گئے وہ ایمان والے۔',
        'Certainly will the believers have succeeded.',
        {
          ur: 'سورۃ المؤمنون کی ابتداء میں فلاح پانے والوں کی پہلی صفت خشوع والی نماز بتائی گئی۔',
          en: 'Introduces ultimate success by highlighting believers’ focus in Salah.',
        }
      ),
      quranRef(
        23,
        2,
        'جو اپنی نمازوں میں خشوع و خضوع اختیار کرنے والے ہیں۔',
        'They who are during their prayer humbly submissive.',
        {
          ur: 'خشوع قلبی توجہ اور سکونِ بدن کا نام ہے جو دعا اور تدبر سے پیدا ہوتا ہے۔',
          en: 'Defines Khushu as calm humility of heart and limb.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-sujud-sahw', {
        ur: 'جب کسی کو واقعی رکعتوں میں شک پڑے تو شیطان کو رسوا کرنے کے لیے یقین پر عمل کر کے آخر میں دو سجدہ سہو کرے۔',
        en: 'Commands relying on certainty over doubt to frustrate Shaytan.',
      }),
    ],
    faqs: [
      {
        id: 'shak-q1',
        question: { ur: 'اگر نماز میں غیر اختیاری بُرے یا دنیاوی خیالات آ جائیں تو کیا نماز قبول نہیں ہوتی؟', en: 'If worldly or unwanted thoughts wander through my mind, is my prayer rejected?' },
        answer: {
          ur: 'نہیں! غیر اختیاری خیالات آنے سے نماز ہرگز باطل نہیں ہوتی اور نہ اسے دہرانے کا حکم ہے؛ البتہ جتنا حصہ انسان دھیان اور خشوع سے پڑھتا ہے اتنا کامل ثواب لکھا جاتا ہے (ابو داؤد ۷۹۶)۔ بس جب بھی خیال بھٹکے فوراً نرمی سے توجہ واپس تلاوت کے معانی پر لے آئیں۔',
          en: 'No! Stray thoughts never invalidate prayer. Whenever you notice your mind drifting, gently pull your attention back to the words you are reciting.',
        },
        reference: 'Sunan Abi Dawood 796 (Hasan)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'زبان سے تکبیرِ تحریمہ یا الفاتحہ کو بار بار اس لیے دہرانا کہ شاید پہلی بار صحیح نیت نہ ہوئی ہو۔', en: 'Repeating "Allahu Akbar" three or four times at the start out of anxiety over intention.' },
        correction: {
          ur: 'صرف ایک مرتبہ "اللہ اکبر" کہہ کر ہاتھ باندھ لیں اور فوراً ثناء شروع کر دیں؛ تکبیر دہرانا شیطانی وسوسہ اور مکروہ ہے۔',
          en: 'Say "Allahu Akbar" calmly ONCE and begin immediately—repeating Takbeer feeds Waswasah.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'مکمل علاج: اللہ سے پناہ مانگنا (صحیح مسلم ۲۲۰۳)', en: 'Prophetic Remedy for Stray Whispers' },
        body: {
          ur: 'حضرت عثمان بن ابی العاصؓ نے نماز میں وسوسوں کی شکایت کی تو نبی ﷺ نے فرمایا: یہ "خنزب" نامی شیطان ہے؛ جب اس کا احساس ہو تو اللہ کی پناہ (اعوذ باللہ من الشیطان الرجیم) مانگ کر بائیں طرف ہلکا سا تھتکار دیں۔ انہوں نے عمل کیا تو وسوسہ دور ہو گیا۔',
          en: 'Sahih Muslim 2203 prescribes seeking refuge in Allah silently from Shaytan if severe whispers persist during Salah.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein shak aur waswase', 'Doubts & Waswasah in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 11. IMAM KI GHALTI MUQTADI
  {
    id: 'imam-ki-ghalti-muqtadi',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'امام کی غلطی پر مقتدی کا عمل، لقمہ دینا اور مسبوق کا سجدہ سہو',
      en: 'What Followers (Muqtadi) Do When the Imam Makes a Mistake',
    },
    shortSubtitle: {
      ur: 'سبحان اللہ کہنا، قراءت میں لقمہ دینے کا ادب، اور جماعت میں تاخیر سے شامل ہونے والے کا حکم',
      en: 'Alerting the Imam (SubhanAllah vs clapping), prompting verses & Masbooq Sajda-e-Sahw',
    },
    briefIntro: {
      ur: 'باجماعت نماز میں امام پوری جماعت کا ذمہ دار ہوتا ہے؛ تاہم انسان ہونے کے ناطے امام سے بھی رکعت کی گنتی، تشہد یا قراءت میں بھول ہو سکتی ہے۔ شریعت نے مقتدیوں کو سکھایا ہے کہ وہ بے ترتیبی مچائے بغیر امام کی اصلاح اور پیروی کیسے کریں۔',
      en: 'Even experienced Imams are human and may forget a rakat, sitting, or phrase of Surah. Sunnah gives followers exact, respectful manners to notify the Imam without disrupting Jamaat harmony.',
    },
    explanationSections: [
      {
        id: 'muqtadi-alerting-rules',
        heading: { ur: 'امام کو متنبہ کرنے اور پیروی کرنے کے اصول', en: 'Rules for Alerting & Following the Imam' },
        body: {
          ur: 'درج ذیل تین امور باجماعت نماز کے نظم کی بنیاد ہیں:',
          en: 'These guidelines keep every congregation peaceful and orderly:',
        },
        bullets: [
          {
            ur: '۱۔ عملی غلطی پر تنبیہ (بخاری ۱۲۰۳): اگر امام دو رکعت پر بیٹھنا بھول جائے، زائد پانچویں رکعت کے لیے اٹھ جائے یا کم رکعت پر سلام پھیر دے تو مرد معتدل آواز میں "سُبْحَانَ اللّٰہ" کہیں اور خواتین ایک ہاتھ دوسرے ہاتھ کی پشت پر ہلکا سا ماریں۔',
            en: '1. Alerting Practical Errors (Bukhari 1203): Men say "SubhanAllah" clearly while women tap the back of one hand softly.',
          },
          {
            ur: '۲۔ قراءت میں اٹکنے پر لقمہ دینا: اگر امام رکوع میں جانے سے پہلے قراءت میں اٹک جائے تو پیچھے کھڑا حافظ واضح آواز میں صحیح الفاظ یاد دلائے—اس سے دونوں کی نماز درست رہتی ہے۔ اگر امام فرض مقدار پڑھ کر غلطی سے رکا ہو تو خواہ مخواہ لقمہ نہ دیں۔',
            en: '2. Prompting Forgotten Verses: If the Imam pauses helplessly mid-verse, one memorizer behind calmly prompts the next words.',
          },
          {
            ur: '۳۔ مقتدی اور مسبوق کا سجدہ سہو: اگر امام سجدہ سہو کرے تو ہر مقتدی—بشمول جو بعد میں شامل ہوا ہو—امام کے ساتھ سجدہ سہو میں شریک ہوگا۔ البتہ مسبوق (جس کی شروع کی رکعتیں چھوٹی ہوں) اگر امام سلام کے بعد سجدہ سہو کر رہا ہو تو مسبوق امام کے ساتھ سجدہ سہو کر کے پھر اپنی باقی رکعتوں کے لیے کھڑا ہوگا، اور اگر خود اپنی باقی رکعتوں میں غلطی کرے تو آخر میں الگ سجدہ سہو کرے گا۔',
            en: '3. Latecomers (Masbooq) & Sajda-e-Sahw: Any follower joining while the Imam does Sajda-e-Sahw must follow him! Wait until the Imam finishes all prostrations of Sahw before standing up to complete your missed rakats.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        4,
        59,
        'اے ایمان والو! اللہ کی اطاعت کرو اور رسول کی اطاعت کرو اور اپنے میں سے اولی الامر (ذمہ داروں) کی۔',
        'O you who have believed, obey Allah and obey the Messenger and those in authority among you.',
        {
          ur: 'جماعت میں امام کے ساتھ نظم و اطاعت کا اصول حدیث میں اس کی عملی تصویر ہے۔',
          en: 'Establishes respectful collective leadership and coordination in Jamaat.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1203', {
        ur: 'نبی ﷺ نے فرمایا: نماز میں کوئی معاملہ پیش آئے تو مرد "سبحان اللہ" کہیں اور خواتین ہاتھ پر ہاتھ ماریں۔',
        en: 'Explicit Sunnah rule for alerting the Imam respectfully.',
      }),
      hadithRef('bukhari-688', {
        ur: 'امام اس لیے مقرر کیا جاتا ہے کہ اس کی مکمل پیروی کی جائے؛ پس جب وہ سجدہ کرے تو تم سجدہ کرو۔',
        en: 'Requires following the Imam harmoniously including his Sajda-e-Sahw.',
      }),
    ],
    faqs: [
      {
        id: 'imam-m-q1',
        question: { ur: 'اگر امام بھولے سے پانچویں رکعت کے لیے کھڑا ہو جائے اور "سبحان اللہ" سن کر بھی نہ بیٹھے (سمجھے کہ چوتھی ہے) تو مقتدی کیا کرے؟', en: 'What if the Imam rises for a definite 5th rakat and ignores "SubhanAllah"?' },
        answer: {
          ur: 'اگر مقتدی کو سو فیصد یقین ہو کہ یہ زائد پانچویں رکعت ہے تو مقتدی چوتھی کے بعد بیٹھا رہے اور امام کا انتظار کرے کہ شاید سجدہ سہو کر کے سلام پھیر دے تو اس کے ساتھ سلام پھیرے، یا اگر امام کھڑا رہے تو بعض علماء کے نزدیک چوتھی کے تشہد کے بعد الگ سلام پھیر کر نماز مکمل کر لے—پانچویں میں جان بوجھ کر امام کا ساتھ نہ دے جب یقین ہو۔',
          en: 'If followers are certain it is an extra 5th rakat and the Imam proceeds regardless, followers do NOT follow him into an invalid extra rakat; wait seated in final Tashahhud for him to say Tasleem (or finish cleanly with Tasleem).',
        },
        reference: 'Fiqh of Imamat when certainty of error occurs',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'امام اگر ذرا سا سانس لینے کو رکے یا دو سورتوں کے درمیان وقف کرے تو فوراً بے صبری سے لقمہ دے دینا۔', en: 'Interrupting the Imam eagerly the instant he pauses to breathe.' },
        correction: {
          ur: 'چند لمحے انتظار کریں کہ امام خود اگلی آیت پڑھ رہا ہے یا واقعی بھول گیا ہے۔',
          en: 'Pause a few seconds to confirm the Imam genuinely forgot before prompting.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'امام کے ساتھ سجدہ سہو کی تکمیل', en: 'Standing Up Too Early Before Imam Finishes Sahw' },
        body: {
          ur: 'جب امام سلام سے پہلے یا بعد سجدہ سہو کر رہا ہو تو مسبوق (دیر سے آنے والے) فوراً اپنی باقی رکعتوں کے لیے کھڑے نہ ہو جائیں، ورنہ امام کی مخالفت ہوگی۔ پہلے امام کے سجدہ سہو مکمل کرنے کا انتظار کریں۔',
          en: 'Latecomers often accidentally stand up during the Imam’s Tasleem—wait a couple seconds to verify whether the Imam is doing Sajda-e-Sahw after Tasleem before standing up!',
        },
      },
    ],
    researchSources: makeResearchSources('imam ki ghalti par muqtadi', 'Following Imam During Mistakes', 'verified'),
    lastVerified: '2026-12-16',
  },
];
