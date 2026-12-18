import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const GROUP_3_MORE_ARTICLES: FiqhArticle[] = [
  // =========================================================================
  // 07. AQEEDAH & ISLAMIC BELIEFS — 2 Remaining Topics
  // =========================================================================
  {
    id: 'iman-malaika-kutub-akhirat',
    categoryId: 'aqeedah-islamic-beliefs',
    subcategoryId: 'iman-tawheed',
    title: {
      ur: 'فرشتوں، آسمانی کتابوں، رسولوں اور یومِ آخرت پر ایمان کی حقیقت',
      en: 'Belief in Angels, Revealed Scriptures, Messengers & the Hereafter',
    },
    shortSubtitle: {
      ur: 'ایمانِ مفصل کے بنیادی ارکان، ملائکہ کی ذمہ داریاں، قرآنِ کریم کی محافظت، ختمِ نبوت اور آخرت پر یقین',
      en: 'Core articles of faith from Hadith Jibril: roles of Angels, preserved Qur’an, Finality of Prophethood & Accountability',
    },
    briefIntro: {
      ur: 'اسلام کی بنیاد عقیدۂ توحید کے ساتھ ساتھ اللہ کے فرشتوں، اس کی نازل کردہ کتابوں، اس کے تمام رسولوں اور یومِ آخرت پر غیر متزلزل ایمان ہے۔ صحیح مسلم کی معروف "حدیثِ جبریل" میں نبی اکرم ﷺ نے ایمان کے ان ہی ارکان کو دین کی اصل قرار دیا ہے۔ اس مضمون میں ان چاروں ایمانی عقائد کی قرآنی وضاحت اور عملی زندگی پر ان کے اثرات پیش کیے گئے ہیں۔',
      en: 'Alongside Tawheed, Islamic faith rests upon firm conviction in Allah’s Angels, His revealed Scriptures, His Messengers, and the Last Day—the exact pillars enumerated by the Prophet ﷺ in the famous Hadith of Jibril. This guide explains these foundational beliefs from the Qur’an and authentic Sunnah and shows how they shape daily integrity.',
    },
    explanationSections: [
      {
        id: 'angels-and-scriptures',
        heading: { ur: 'فرشتوں اور آسمانی کتابوں پر ایمان', en: 'Belief in Angels & Previously Revealed Scriptures' },
        body: {
          ur: 'فرشتے اللہ کی نورانی مخلوق ہیں جو کبھی اس کی نافرمانی نہیں کرتے اور کائنات میں اس کے احکام بجا لاتے ہیں—جیسے وحی لانے والے جبریلؑ، رزق و بارش کے میکائیلؑ، صور پھونکنے والے اسرافیلؑ، موت کے فرشتے اور انسان کے اعمال لکھنے والے کراماً کاتبین۔ اسی طرح ہم اس بات پر ایمان رکھتے ہیں کہ تورات، زبور اور انجیل اپنی اصل نازل شدہ حالت میں اللہ کی کتابیں تھیں، مگر ان میں تحریف ہو جانے کے بعد اب قرآنِ مجید آخری، محفوظ اور تمام انسانوں کے لیے ناسخ کتاب ہے جس کی حفاظت کا ذمہ خود اللہ نے لیا ہے۔',
          en: 'Angels are honored servants created from light who obey Allah flawlessly: Jibril (revelation), Mika’il (sustenance/rain), Israfil (the Trumpet), Malak al-Mawt, and Kiraman Katibin (recording deeds). Similarly, Muslims believe the original Torah, Psalms, and Gospel were true revelations from Allah, later altered by human hands—culminating in the Noble Qur’an, divinely preserved verbatim until the Last Day.',
        },
      },
      {
        id: 'messengers-and-hereafter',
        heading: { ur: 'انبیاء و رسولوں (ختمِ نبوت) اور آخرت پر ایمان', en: 'Messengers, Finality of Prophethood & the Hereafter' },
        body: {
          ur: 'ہم آدم علیہ السلام سے لے کر عیسیٰ علیہ السلام تک اللہ کے تمام سچے نبیوں پر بلا تفریق ایمان رکھتے ہیں اور یہ پختہ عقیدہ رکھتے ہیں کہ حضرت محمد ﷺ اللہ کے آخری نبی اور خاتم النبیین ہیں—آپ کے بعد کوئی نیا نبی نہیں آ سکتا۔ نیز مرنے کے بعد قبر کی زندگی، حشر، میزان، نامۂ اعمال، جنت اور جہنم پر یقین ہی انسان کو دنیا میں عدل، حلال رزق اور اخلاق کا پابند بناتا ہے۔',
          en: 'Muslims honor all Prophets from Adam through Jesus (peace be upon them) without discrimination, and hold as a non-negotiable pillar that Prophet Muhammad ﷺ is the Final Messenger (Khatam an-Nabiyyin) after whom no prophet will ever come. Certainty in resurrection, the Scales, Paradise, and Hellfire anchors moral responsibility in every private and public action.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'فرشتوں کی حاضری کا احساس رکھ کر تنہائی میں گناہ سے بچیں', en: 'Guard Private Conduct Knowing Deeds Are Recorded' },
        detail: {
          ur: 'کراماً کاتبین ہر لفظ اور عمل لکھ رہے ہیں؛ خلوت کی پاکیزگی ہی حقیقی ایمان کا امتحان ہے۔',
          en: 'Remembering the recording angels inspires honesty even when nobody else watches.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'قرآنِ مجید کو سمجھ کر روزانہ پڑھنے کا معمول بنائیں', en: 'Connect Daily With the Preserved Qur’an' },
        detail: {
          ur: 'صرف تبرک کے لیے نہیں بلکہ ہدایت و عمل کے لیے روزانہ ترجمے سمیت چند آیات ضرور پڑھیں۔',
          en: 'Read a daily portion of the Qur’an with reflection and meaning to live by final revelation.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        285,
        'رسول اس پر ایمان لائے جو ان کے رب کی طرف سے ان پر نازل کیا گیا اور مومن بھی؛ سب اللہ پر، اس کے فرشتوں پر، اس کی کتابوں پر اور اس کے رسولوں پر ایمان لائے۔',
        'The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers.',
        {
          ur: 'اسلام کے بنیادی ایمانی عقائد کو جمع کرنے والی جامع قرآنی آیت۔',
          en: 'Unites belief in Allah, Angels, Scriptures, and Messengers in one foundational verse.',
        }
      ),
      quranRef(
        4,
        136,
        'اے ایمان والو! اللہ پر، اس کے رسول پر، اس کتاب پر جو اس نے اپنے رسول پر نازل کی اور ان کتابوں پر جو اس سے پہلے نازل کیں ایمان لاؤ؛ اور جو اللہ، اس کے فرشتوں، کتابوں، رسولوں اور یومِ آخرت کا انکار کرے وہ دور کی گمراہی میں جا پڑا۔',
        'O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before. And whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray.',
        {
          ur: 'تمام ایمانی ارکان کی لازمی شمولیت اور ان میں سے کسی ایک کے انکار پر سخت تنبیہ۔',
          en: 'Declares all articles of faith inseparable; rejecting any single pillar leads astray.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-97', {
        ur: 'جبریل علیہ السلام کے سوال پر نبی ﷺ کا ایمان کے چھ ارکان بیان فرمانا—جو عقیدے کا مستند ترین خلاصہ ہے۔',
        en: 'Defines the canonical pillars of Iman directly in response to Angel Jibril.',
      }),
    ],
    faqs: [
      {
        id: 'im-q1',
        question: { ur: 'کیا سابقہ آسمانی کتابوں (تورات یا انجیل) سے دین کے احکام لیے جا سکتے ہیں؟', en: 'Should Muslims derive religious laws from current versions of earlier scriptures?' },
        answer: {
          ur: 'قرآنِ مجید کے نازل ہونے اور سابقہ کتب میں انسانی تحریف ہو جانے کے بعد شریعت اور عقیدے کا حتمی معیار صرف قرآن اور صحیح سنتِ رسول ﷺ ہے؛ موجودہ بائبل یا کسی بھی سابقہ کتاب کی کوئی بات صرف اتنی ہی قابلِ قبول ہے جتنی قرآن و صحیح حدیث سے مطابقت رکھتی ہو۔',
          en: 'No. Because earlier texts suffered human alteration and the Qur’an serves as the final guardian (Muhaymin), Muslims take beliefs and rulings strictly from Qur’an and authentic Sunnah.',
        },
        reference: 'Qur’an 5:48 & Sahih al-Bukhari 4485',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'قبروں یا غیب کے معاملات میں من گھڑت کہانیوں پر یقین کر لینا جن کا قرآن و صحیح حدیث میں ذکر نہیں۔', en: 'Accepting folklore myths about the unseen world or afterlife not backed by authentic texts.' },
        correction: {
          ur: 'غیب کی ہر بات (ملائکہ، برزخ، جنت، جہنم) میں صرف قرآن اور صحیح ثابت احادیث پر اکتفا کریں۔',
          en: 'Beliefs about the unseen must come exclusively from authentic revelation.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'ختمِ نبوت قطعی ایمانی اساس ہے', en: 'Finality of Prophethood Is Absolute' },
        body: {
          ur: 'سورۃ الاحزاب (۳۳:۴۰) اور متواتر احادیث کی رو سے حضرت محمد ﷺ کے بعد کسی بھی قسم کے نئے نبی کا دعویٰ صریح کفر اور اسلام سے خروج ہے۔',
          en: 'Belief that Prophet Muhammad ﷺ is the final Prophet admits no ambiguity or exception in Islam.',
        },
      },
    ],
    researchSources: makeResearchSources('iman malaika kutub aur akhirat', 'Pillars of Iman — Qur’an 2:285 & Muslim 97', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'qadr-taqdeer-rizq',
    categoryId: 'aqeedah-islamic-beliefs',
    subcategoryId: 'shirk-tawakkul-clarifications',
    title: {
      ur: 'تقدیر (قدر)، رزق اور جنت و جہنم پر ایمان: تدبیر اور توکل کا توازن',
      en: 'Divine Decree (Qadr), Sustenance (Rizq) & Paradise/Hell: Balancing Effort & Trust',
    },
    shortSubtitle: {
      ur: 'تقدیر کا صحیح مفہوم (اللہ کا علم و ارادہ بمقابلہ انسان کا اختیار)، رزقِ حلال کی کوشش اور مایوسی سے بچاؤ',
      en: 'Understanding Qadr without fatalism, striving for Halal Rizq & certainty in eternal Paradise and Hell',
    },
    briefIntro: {
      ur: 'ایمان بالقدر یعنی تقدیر پر ایمان اسلام کے چھ بنیادی ارکان میں سے ایک ہے، مگر تاریخِ انسانی میں بہت سے لوگ تقدیر کا مطلب "ہاتھ پر ہاتھ رکھ کر بیٹھ جانا" یا "گناہ کا ذمہ دار تقدیر کو ٹھہرانا" سمجھ بیٹھے۔ اس مضمون میں قرآن و صحیح مسلم کی روشنی میں تقدیر کے چار درجات، انسانی اختیار، رزقِ حلال کی جدوجہد اور جنت و جہنم کے عقیدے کی سادہ اور علمی وضاحت پیش کی گئی ہے۔',
      en: 'Belief in Divine Decree (Al-Qadr) is a core pillar of Iman, yet frequently misunderstood as helpless fatalism or an excuse for sin. Authentic Islamic theology harmonizes Allah’s all-encompassing knowledge and will with genuine human moral choice and responsibility. This guide explains Qadr, striving for Halal sustenance, and eternal accountability.',
    },
    explanationSections: [
      {
        id: 'understanding-qadr-balanced',
        heading: { ur: 'تقدیر کے چار درجات اور انسانی اختیار کا توازن', en: 'Four Levels of Qadr & Human Moral Responsibility' },
        body: {
          ur: 'اہلِ سنت کا متفقہ عقیدہ تقدیر کے چار ارکان پر قائم ہے: (۱) اللہ کا ازلی و ابدی علم کہ کیا ہونے والا ہے، (۲) لوحِ محفوظ میں اس کا لکھا جانا، (۳) اللہ کی مشیت (کوئی کام اس کی اجازت کے بغیر نہیں ہوتا)، اور (۴) اللہ کا ہر شے کا خالق ہونا۔ اس کے ساتھ ہی اللہ نے انسان کو عقل، ارادہ اور صحیح و غلط کے انتخاب کا حقیقی اختیار دیا ہے—جیسے انسان خود اپنی مرضی سے کھانے یا محنت کرنے کے اسباب اختیار کرتا ہے۔',
          en: 'Orthodox belief affirms four pillars of Qadr: Allah’s eternal foreknowledge, His preserving it in the Preserved Tablet, His comprehensive will, and His creation of all things. Simultaneously, Allah endowed humans with genuine free choice and accountability—you freely choose obedience or sin, effort or laziness, knowing no one forces you.',
        },
        bullets: [
          {
            ur: 'گناہ پر تقدیر کا بہانہ باطل ہے: آدمی چوری، ظلم یا نماز چھوڑنے پر "تقدیر میں یہی لکھا تھا" نہیں کہہ سکتا، کیونکہ اختیار خود اس نے استعمال کیا؛ ہاں مصیبت، بیماری یا نقصان آنے پر "قَدَّرَ اللّٰهُ وَمَا شَاءَ فَعَلَ" کہہ کر صبر کرنا ایمان کی علامت ہے۔',
            en: 'Never blame sin on Qadr (you chose the sin freely); invoke Qadr to find peace when unavoidable trials or losses strike ("QaddarAllahu wa ma sha’a fa’al").',
          },
          {
            ur: 'دعا تقدیر کو بدل سکتی ہے؟ جی ہاں، جامع ترمذی میں ہے کہ دعا بعض اوقات لکھی ہوئی معلق بلا کو ٹال دیتی ہے—دعا خود اسبابِ تقدیر میں سے ایک طاقتور سبب ہے۔',
            en: 'Dua itself is part of Allah’s decreed causes through which relief and protection descend.',
          },
        ],
      },
      {
        id: 'rizq-and-eternal-abodes',
        heading: { ur: 'رزق کا وعدہ اور جنت و جہنم کا اٹل عقیدہ', en: 'Sustenance Promise & Eternal Reality of Jannah & Jahannam' },
        body: {
          ur: 'ہر جاندار کا رزق اللہ کے ذمے ہے (۱۱:۶)، مگر اللہ نے حصولِ رزق کے لیے حلال محنت، ہنر اور جائز تدبیر کا حکم دیا ہے۔ رزق کی فکر انسان کو حرام کمائی یا مایوسی میں مبتلا نہ کرے۔ نیز جنت اللہ کی رحمت اور اعمالِ صالحہ کا ابدی انعام ہے اور جہنم کفر و سرکشی کی حقیقی سزا—دونوں ابھی سے موجود ہیں اور ہمیشہ رہنے والے ٹھکانے ہیں۔',
          en: 'Allah guarantees every creature’s provision (11:6), yet commands lawful effort and honesty—meaning delayed sustenance should never push anyone into Riba or fraud. Likewise, Paradise and Hellfire are real, existing eternal abodes urging us to race toward forgiveness while humbly relying on Allah’s mercy.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نتائج اللہ پر چھوڑ کر پوری دیانت سے اسباب اختیار کریں', en: 'Exert Full Effort While Trusting Allah With Outcomes' },
        detail: {
          ur: 'صحیح مسلم میں ہے: جس چیز میں تمہیں نفع ہو اس کی حرص کرو، اللہ سے مدد مانگو اور ہمت نہ ہارو؛ اور نقصان ہو جائے تو "کاش" کہنے کے بجائے اللہ کے فیصلے پر راضی ہو جاؤ۔',
          en: 'Follow Muslim 2664: strive diligently for what benefits you, seek Allah’s help, never lose heart, and avoid torturing yourself with "if only."',
        },
      },
    ],
    quranRefs: [
      quranRef(
        54,
        49,
        'بے شک ہم نے ہر چیز ایک مقررہ اندازے (تقدیر) کے مطابق پیدا کی ہے۔',
        'Indeed, all things We created with predestination.',
        {
          ur: 'کائنات کی ہر شے کے اللہ کے علم و تقدیر کے تحت ہونے کی واضح آیت۔',
          en: 'Affirms all creation operates under Allah’s wise measure and decree.',
        }
      ),
      quranRef(
        57,
        22,
        'کوئی مصیبت نہ زمین میں پہنچتی ہے اور نہ تمہاری جانوں میں مگر وہ اس سے پہلے ایک کتاب میں لکھی ہوئی ہے اس سے قبل کہ ہم اسے پیدا کریں۔',
        'No disaster strikes upon the earth or among yourselves except that it is in a register before We bring it into being.',
        {
          ur: 'مصائب و تکالیف میں قلبی اطمینان اور صبر سکھانے والی عظیم آیت۔',
          en: 'Instills deep resilience during hardship knowing everything unfolds within Allah’s knowledge.',
        }
      ),
      quranRef(
        11,
        6,
        'اور زمین میں چلنے والا کوئی جاندار ایسا نہیں جس کا رزق اللہ کے ذمے نہ ہو۔',
        'And there is no creature on earth but that upon Allah is its provision.',
        {
          ur: 'رزق کی ضمانت پر یقین رکھتے ہوئے حلال کمائی پر قناعت کی بنیاد۔',
          en: 'Removes despair over provision while encouraging honest toil.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-93', {
        ur: 'قدریہ گمراہی کے رد میں صحابہؓ کا تقدیر پر ایمان کا متفقہ موقف—صحیح مسلم کی کتاب الایمان کی پہلی حدیث۔',
        en: 'Preserves the Companions’ firm defense of Divine Decree against early distortions.',
      }),
    ],
    faqs: [
      {
        id: 'qd-q1',
        question: { ur: 'اگر جنت یا جہنم پہلے سے تقدیر میں لکھی ہے تو پھر عمل کرنے کی کیا ضرورت ہے؟', en: 'If destiny is already known to Allah, why do our actions matter?' },
        answer: {
          ur: 'صحیح بخاری میں جب صحابہ نے یہی سوال پوچھا تو نبی ﷺ نے فرمایا: "عمل کرتے رہو، ہر شخص کے لیے وہی راستہ آسان کیا جاتا ہے جس کے لیے وہ پیدا ہوا ہے۔" اللہ کا علم مجبور کرنے والا نہیں بلکہ وہ جانتا ہے کہ آپ اپنی مرضی سے کیا راستہ چنیں گے—جیسے ایک ماہر استاد جانتا ہے کہ محنتی طالب علم پاس ہوگا اور نالائق فیل، استاد کے علم سے طالب علم فیل نہیں ہوتا بلکہ اپنی سستی سے ہوتا ہے۔',
          en: 'When Companions asked this exact question, the Prophet ﷺ replied: "Keep acting, for everyone is facilitated toward what they were created for" (Bukhari 4949). Allah’s knowledge observes your free choice; it never forces you into sin.',
        },
        reference: 'Sahih al-Bukhari 4949',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کاروباری سستی یا علاج نہ کرانے کو "توکل اور تقدیر" کا نام دے دینا۔', en: 'Calling laziness, reckless driving, or skipping medical care "trusting Qadr."' },
        correction: {
          ur: 'پہلے اونٹ باندھو پھر اللہ پر توکل کرو (ترمذی ۲۵۱۷)؛ اسباب اپنانا عین سنتِ نبوی ہے۔',
          en: 'Tie your camel first, then trust Allah—taking precautions honors Allah’s laws.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'تقدیر کی غیر ضروری فلسفیانہ بحث سے پرہیز', en: 'Avoid Fruitless Fatalistic Speculation' },
        body: {
          ur: 'سلف صالحین کا اصول ہے کہ تقدیر پر بے جا جھگڑے کرنے کے بجائے اللہ کے اوامر بجا لانے، دعا کرنے اور مصیبت میں صبر کرنے پر توجہ دی جائے۔',
          en: 'Focus on fulfilling Allah’s clear commands, praying sincerely, and leaving hidden decrees in Allah’s wisdom.',
        },
      },
    ],
    researchSources: makeResearchSources('taqdeer qadr rizq aur jannat jahannam', 'Divine Decree & Rizq — Muslim 93', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 08. NIKAH, TALAQ & FAMILY — 2 Remaining Topics
  // =========================================================================
  {
    id: 'zabardasti-aur-online-nikah',
    categoryId: 'nikah-talaq-khandan',
    subcategoryId: 'nikah',
    title: {
      ur: 'زبردستی کا نکاح، آن لائن نکاح اور نکاح میں پائی جانے والی عام غلطیاں',
      en: 'Forced Marriage, Online Nikah & Common Marriage Mistakes',
    },
    shortSubtitle: {
      ur: 'لڑکی اور لڑکے کی آزاد رضامندی کی شرط، ویڈیو/فون نکاح کی شرائط (گواہان و مجلسِ واحد) اور جہیز و رسموں کی اصلاح',
      en: 'Free consent vs forced marriage (haram), validity of video/phone Nikah & ending dowry/extravagance',
    },
    briefIntro: {
      ur: 'اسلام نے نکاح کو پاکیزہ میثاق، باہمی محبت اور رضامندی کا معاہدہ قرار دیا ہے۔ افسوسناک طور پر ہمارے معاشرے میں بعض والدین بیٹی یا بیٹے کی مرضی کے بغیر زبردستی شادی کر دیتے ہیں جو صحیح احادیث کے خلاف ہے۔ دوسری طرف جدید دور میں بیرونِ ملک مقیم افراد کے لیے آن لائن یا فون پر نکاح کے شرعی تقاضے جاننا ضروری ہیں۔ اس مضمون میں دونوں اہم مسائل اور نکاح کی عام معاشرتی غلطیوں کی اصلاح بیان کی گئی ہے۔',
      en: 'Islam frames marriage as a sacred bond of mutual consent, compassion, and responsibility. Yet cultural coercion forces young men and women into unwanted marriages—contradicting explicit Hadith—while modern global living raises urgent questions about phone or video-call Nikah. This guide addresses consent, online Nikah conditions, and cultural wedding errors.',
    },
    explanationSections: [
      {
        id: 'forced-marriage-prohibition',
        heading: { ur: 'زبردستی کے نکاح کی ممانعت اور لڑکی کی رضامندی', en: 'Prohibition of Forced Marriage & Mandatory Consent' },
        body: {
          ur: 'صحیح بخاری (۵۱۳۶) میں نبی کریم ﷺ نے صریح حکم دیا کہ کنواری لڑکی کا نکاح اس کی اجازت و رضامندی کے بغیر نہ کیا جائے اور بیوہ یا مطلقہ کا نکاح اس کے واضح مشورے کے بغیر نہ کیا جائے۔ یہاں تک کہ ایک صحابیہؓ کے والد نے ان کی مرضی کے بغیر شادی کر دی تو نبی ﷺ نے اس لڑکی کو نکاح برقرار رکھنے یا فسخ کرنے کا پورا اختیار عطا فرمایا (صحیح بخاری ۵۱۳۸)۔',
          en: 'In Sahih al-Bukhari 5136, the Prophet ﷺ forbade marrying off either a previously married woman without her explicit consultation or a virgin without her permission. When a woman complained that her father forced her into marriage, the Prophet ﷺ gave her the choice to annul it (Bukhari 5138).',
        },
        bullets: [
          {
            ur: 'والدین و اولاد میں توازن: والدین کو تجربے کے تحت نیک مشورہ دینا چاہیے، جبکہ لڑکی و لڑکے دونوں کی باقاعدہ رضامندی کے بغیر جذباتی بلیک میلنگ کر کے زبردستی شادی کرنا ظلم اور نکاح کے مقاصد کی تباہی ہے۔',
            en: 'Balanced Harmony: Parents should guide wisely and never coerce through threats or guilt; mutual consent protects lifelong marital peace.',
          },
        ],
      },
      {
        id: 'online-nikah-conditions',
        heading: { ur: 'آن لائن / ویڈیو کال پر نکاح کے شرعی شرائط', en: 'Conditions for Valid Online or Video-Call Nikah' },
        body: {
          ur: 'نکاح منعقد ہونے کے لیے بنیادی شرط یہ ہے کہ "ایک ہی مجلس (ایک ہی وقت میں بلا وقفہ)" میں دولہا اور دلہن (یا ان کا وکیل) ایجاب و قبول کریں اور دو عاقل بالغ مسلمان مرد گواہ (یا فقہ حنفی میں ایک مرد و دو عورتیں) دونوں طرف کا ایجاب و قبول بیک وقت سنیں۔ چونکہ انٹرنیٹ پر آواز کٹ جانے یا شناخت کے دھوکے کا اندیشہ رہتا ہے، اس لیے زیادہ تر مستند علماء و دارالافتاء کا مشورہ یہ ہے کہ براہِ راست آن لائن نکاح کے بجائے تحریری یا فون پر "تزویج کا وکیل" مقرر کر دیا جائے جو دولہا یا دلہن کی جگہ حقیقی مجلس میں گواہوں کے سامنے ایجاب و قبول کرے—تاہم اگر لائیو ویڈیو پر دونوں فریق، ولی اور دو گواہ شناخت کی یقین دہانی کے ساتھ بیک وقت سنیں اور ایجاب و قبول ہو تو متعدد معاصر فقہاء کے نزدیک وہ بھی منعقد ہو جاتا ہے۔',
          en: 'Nikah requires Offer and Acceptance (Ijab-o-Qabul) in one unified session witnessed simultaneously by two qualified Muslim witnesses plus the Wali. To eliminate video glitches or impersonation risks, major Fatwa bodies strongly prefer appointing an authorized proxy (Wakeel) physically present at the ceremony—though live video where identities, Wali, and two present witnesses hear everything simultaneously is accepted by several contemporary scholars.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'رشتے میں لڑکے اور لڑکی دونوں کی آزاد رضامندی یقینی بنائیں', en: 'Secure Genuine Consent From Both Bride and Groom' },
        detail: {
          ur: 'دباؤ، دھمکی یا ذات برادری کی ضد چھوڑ کر دین و اخلاق اور دلی پسند کو ترجیح دیں۔',
          en: 'Prioritize character, faith, and willing agreement over tribal pride or emotional pressure.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'دور دراز نکاح میں وکیل (Proxy) مقرر کر کے دستاویز رجسٹر کرائیں', en: 'Use Physical Proxy (Wakalah) & Official Registration for Remote Nikah' },
        detail: {
          ur: 'لڑکا اپنے والد یا بھائی کو گواہوں کے سامنے نکاح کا وکیل بنا دے اور مہر لکھ کر قانونی نکاح نامہ رجسٹر کروائیں۔',
          en: 'Appoint a trusted representative physically before witnesses, record Mahr cleanly, and complete official marriage registration.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        19,
        'اے ایمان والو! تمہارے لیے حلال نہیں کہ تم زبردستی عورتوں کے وارث بن جاؤ۔',
        'O you who have believed, it is not lawful for you to inherit women by compulsion.',
        {
          ur: 'خواتین پر ازدواجی معاملات میں کسی بھی قسم کے جبر و اکراہ کی قرآنی ممانعت۔',
          en: 'Outlaws coercing women in marriage decisions.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5136', {
        ur: 'نکاح سے پہلے کنواری اور ثیبہ عورت کی اجازت و مشورہ لینے کی واضح نبوی شرط۔',
        en: 'Commands obtaining explicit consent and permission from the bride prior to marriage.',
      }),
      hadithRef('tirmidhi-1101', {
        ur: 'خاندانی تحفظ کے لیے ولی کی موجودگی اور رضامندی کے شرعی ضابطے کا حوالہ۔',
        en: 'Highlights the protective role of the Wali alongside the bride’s consent.',
      }),
    ],
    faqs: [
      {
        id: 'znk-q1',
        question: { ur: 'لڑکا اور لڑکی اکیلے کمرے میں یا چیٹ پر "میں نے قبول کیا" کہہ کر نکاح کر لیں تو کیا نکاح ہو جاتا ہے؟', en: 'Is a secret marriage over chat or alone without witnesses and Wali valid?' },
        answer: {
          ur: 'ہرگز نہیں! دو عاقل بالغ گواہوں اور جمہور کے نزدیک ولی کے بغیر خفیہ طور پر کیا گیا نکاح باطل اور حرام تعلق ہے، اسلام میں نکاح اعلان و گواہوں کے ساتھ ہوتا ہے۔',
          en: 'Absolutely invalid! A marriage without two qualified witnesses and (per majority) the Wali is void; Islam forbids secret relationships disguised as Nikah.',
        },
        reference: 'Jami at-Tirmidhi 1101 & Abu Dawud 2085',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جہیز کی بھاری فہرستیں مانگنا، ولیمے پر سودی قرض اٹھانا اور رسم و رواج میں نکاح کو مشکل ترین بنا دینا۔', en: 'Demanding heavy dowries, taking loans for extravagant weddings, and rejecting pious matches over minor customs.' },
        correction: {
          ur: 'سب سے بابرکت نکاح وہ ہے جو کم خرچ اور آسان ہو؛ ولیمہ اپنی استطاعت کے مطابق سادہ کریں اور مہر عزت سے ادا کریں۔',
          en: 'The most blessed marriage carries the lightest financial burden—keep weddings modest and deliver Mahr honorably.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'نکاح نامے کی شرائط پڑھ کر دستخط کریں', en: 'Review the Marriage Contract Carefully' },
        body: {
          ur: 'حق مہر کی مقدار، ادائیگی کی نوعیت (معجل یا مؤجل) اور جائز شرائط نکاح نامے میں واضح لکھیں اور گواہوں کے دستخط کرائیں۔',
          en: 'Verify exact Mahr details and legal clauses in writing before signing.',
        },
      },
    ],
    researchSources: makeResearchSources('zabardasti aur online nikah ki ghaltiyan', 'Consent & Online Nikah — Bukhari 5136', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'rukhsati-se-pehle-talaq-aur-bachon-ke-huqooq',
    categoryId: 'nikah-talaq-khandan',
    subcategoryId: 'talaq-khula',
    title: {
      ur: 'رخصتی سے پہلے طلاق، عدت و مہر اور طلاق کے بعد بچوں کے حقوق',
      en: 'Divorce Before Consummation, Post-Divorce Child Rights & Custody (Hizanat)',
    },
    shortSubtitle: {
      ur: 'نکاح کے بعد مگر خلوتِ صحیحہ سے قبل طلاق پر آدھا مہر اور عدت کی معافی، بچوں کا نفقہ اور ماں کے پاس پرورش کے احکام',
      en: 'Half Mahr & zero Iddah when divorced before consummation (Qur’an 2:236–237), child support & custody dignity',
    },
    briefIntro: {
      ur: 'اگرچہ طلاق حلال چیزوں میں ناپسندیدہ ہے، مگر جب علیحدگی ناگزیر ہو جائے تو قرآن و سنت نے فریقین اور معصوم بچوں کے حقوق کو مکمل تحفظ دیا ہے۔ اگر طلاق رخصتی اور خلوتِ صحیحہ سے پہلے ہو جائے تو اس کے عدت اور مہر کے احکام الگ ہیں؛ اور اگر اولاد ہو تو والدین کی علیحدگی کی سزا بچوں کو ہرگز نہیں ملنی چاہیے۔ اس مضمون میں دونوں پہلوؤں کے مستند شرعی قوانین بیان کیے گئے ہیں۔',
      en: 'When marital breakdown becomes unavoidable, Islamic law protects both spouses and especially innocent children with crystalline clarity. Divorce prior to consummation carries distinct Mahr and Iddah rulings in Surah Al-Baqarah, while post-divorce child support and custody prioritize children’s emotional and financial security. This guide explains both clearly.',
    },
    explanationSections: [
      {
        id: 'divorce-before-rukhsati',
        heading: { ur: 'رخصتی (خلوتِ صحیحہ) سے پہلے طلاق: عدت اور مہر کا حکم', en: 'Divorce Prior to Consummation: Zero Iddah & Half Mahr' },
        body: {
          ur: 'سورۃ الاحزاب (۳۳:۴۹) میں اللہ تعالیٰ نے صریح حکم فرمایا کہ اگر تم مومن عورتوں سے نکاح کر کے انہیں ہاتھ لگانے (خلوتِ صحیحہ/ازدواجی تعلق) سے پہلے طلاق دے دو تو ان پر کوئی عدت واجب نہیں! البتہ مہر کے دو احکام ہیں:',
          en: 'Qur’an 33:49 explicitly declares that divorcing a wife before consummation or valid seclusion imposes ZERO waiting period (Iddah)—she is immediately free to remarry. Regarding Mahr:',
        },
        bullets: [
          {
            ur: 'اگر نکاح میں مہر مقرر ہو چکا تھا: تو شوہر پر مقررہ مہر کا نصف (آدھا) ادا کرنا واجب ہے، الا یہ کہ بیوی یا شوہر احسان کرتے ہوئے پورا یا معاف کر دیں (۲:۲۳۷)۔',
            en: 'If Mahr was named in the contract: half of the agreed Mahr is owed to the wife unless gracefully waived or paid in full by generosity (Qur’an 2:237).',
          },
          {
            ur: 'اگر مہر مقرر نہیں ہوا تھا (۲:۲۳۶): تو شوہر اپنی حیثیت کے مطابق عزت کا تحفہ (متعہ: لباس یا رقم) دے کر احسان کے ساتھ رخصت کرے۔ نیز اگر رخصتی سے پہلے باقاعدہ خلوتِ صحیحہ (دونوں تنہائی میں بغیر رکاوٹ کے اکٹھے رہے ہوں) ہو چکی تھی تو پھر عدت اور پورا مہر واجب ہو جاتا ہے۔',
            en: 'If no Mahr had been set yet: give a dignified parting gift (Mut’ah) matching one’s means (2:236). Note: if genuine private seclusion (Khalwah Sahihah) occurred where intimacy was possible, full Mahr and Iddah apply in most schools.',
          },
        ],
      },
      {
        id: 'children-rights-custody-nafaqah',
        heading: { ur: 'طلاق کے بعد بچوں کی پرورش (حضانۃ) اور خرچ کی ذمہ داری', en: 'Child Custody, Visitation & Financial Maintenance After Divorce' },
        body: {
          ur: 'طلاق شوہر اور بیوی کے درمیان ہوتی ہے، والدین اور بچوں کے رشتے کبھی ختم نہیں ہوتے! شریعت میں بچوں کے تین بنیادی حقوق طلاق کے بعد بھی برقرار رہتے ہیں:',
          en: 'Divorce ends marriage between spouses, never parenthood. Islam upholds three non-negotiable child rights after divorce:',
        },
        bullets: [
          {
            ur: '۱۔ پورا مالی خرچ (نفقہ) صرف باپ پر فرض ہے: بچوں کی رہائش، خوراک، کپڑے، تعلیم اور علاج کی تمام ذمہ داری ان کے والد پر ہے (۶۵:۶-۷)، چاہے بچے ماں کی پرورش میں رہ رہے ہوں—اور دودھ پلانے یا دیکھ بھال پر ماں کو مناسب معاونت دینا بھی لازم ہے۔',
            en: 'Financial Support: Exclusively the father’s obligatory duty (food, housing, clothing, schooling, medical care) regardless of who holds physical custody (Qur’an 65:6–7).',
          },
          {
            ur: '۲۔ ابتدائی عمر میں پرورش کا حق (حضانۃ) ماں کا ہے: چھوٹے بچے کی دیکھ بھال اور مامتا کے لیے ماں سب سے زیادہ حقدار ہے (سنن ابی داؤد ۲۲۷۶) جب تک وہ کسی دوسرے شخص سے نکاح نہ کر لے یا کوئی شرعی مانع نہ ہو، بعد میں عمر اور مصلحتِ طفل کے مطابق فقہی و عدالتی اصولوں سے فیصلہ ہوتا ہے۔',
            en: 'Custody: Young children belong primarily in their mother’s tender care (Abu Dawud 2276) while always preserving the child’s best wellbeing.',
          },
          {
            ur: '۳۔ ملاقات اور باپ/ماں سے تعلق نہ توڑنا: بچوں کو دوسرے والدین کے خلاف زہر آلود کرنا یا ملنے سے روکنا بدترین ظلم اور قطع رحمی ہے۔',
            en: 'Visitation & Love: Weaponizing children or blocking visitation with either parent is cruel oppression.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'علیحدگی میں بھی احسان اور تہذیب کو نہ بھولیں', en: 'Uphold Dignity & Generosity During Separation' },
        detail: {
          ur: 'قرآن (۲:۲۳۷) کہتا ہے: "اپنے درمیان احسان کو نہ بھولو"؛ جہیز یا تحائف کی واپسی اور مہر کی ادائیگی شریفانہ طریقے سے حل کریں۔',
          en: 'Remember Qur’an 2:237—"Do not forget graciousness between you"; settle Mahr and belongings fairly without vindictiveness.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'بچوں کے خرچ اور ملاقات کا تحریری و مہذب شیڈول بنائیں', en: 'Establish Clear Child Support & Respectful Visitation Schedules' },
        detail: {
          ur: 'والد باقاعدگی سے ماہانہ خرچ بھیجے اور دونوں فریق بچوں کے سامنے ایک دوسرے کی برائی کرنے سے مکمل پرہیز کریں۔',
          en: 'Ensure uninterrupted monthly maintenance from the father and shield children from adult resentment.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        236,
        'تم پر کوئی گناہ نہیں اگر تم عورتوں کو ہاتھ لگانے یا ان کا مہر مقرر کرنے سے پہلے طلاق دے دو؛ اور انہیں استطاعت کے مطابق کچھ فائدہ (تحفہ) دو۔',
        'There is no blame upon you if you divorce women you have not touched nor specified for them an obligation. But give them [a gift of] compensation - the wealthy according to his capability and the poor according to his capability.',
        {
          ur: 'رخصتی سے پہلے طلاق کی صورت میں احسان اور معزز تحفے (متعہ) کا قرآنی قانون۔',
          en: 'Regulates honorable parting gifts when divorcing before consummation without a fixed Mahr.',
        }
      ),
      quranRef(
        65,
        6,
        'پھر اگر وہ تمہارے لیے (بچوں کو) دودھ پلائیں تو انہیں ان کی اجرت دو اور آپس میں بھلائی کے ساتھ مشورہ کر لو۔',
        'And if they breastfeed for you, then give them their payment and confer among yourselves in the acceptable way.',
        {
          ur: 'طلاق کے بعد بچوں کی پرورش میں ماں کے مالی حق اور باہمی مشورے کی قرآنی ہدایت۔',
          en: 'Safeguards maternal compensation and mutual civility in child-rearing after divorce.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5251', {
        ur: 'نکاح اور طلاق کے معاملات میں حدودِ الٰہی کی پاسداری اور خواتین و بچوں کے حقوق کے تحفظ کا نبوی اصول۔',
        en: 'Reinforces faithful adherence to Prophetic limits in marriage and divorce matters.',
      }),
    ],
    faqs: [
      {
        id: 'rt-q1',
        question: { ur: 'اگر نکاح کے بعد رخصتی نہ ہوئی ہو اور لڑکا طلاق دے دے تو کیا واپسی (رجوع) کا حق ہے؟', en: 'Can a husband take back (Ruju) a wife divorced before consummation?' },
        answer: {
          ur: 'نہیں! چونکہ رخصتی سے پہلے طلاق پر کوئی عدت نہیں ہوتی اس لیے طلاق واقع ہوتے ہی وہ فوراً "بائن" ہو جاتی ہے؛ اگر دونوں دوبارہ ساتھ رہنا چاہیں تو نئے نکاح و مہر کے ساتھ ہی ممکن ہے۔',
          en: 'No. Because there is no waiting period (Iddah) prior to consummation, the divorce takes immediate irrevocable (Bain) effect—reconciling requires a brand-new Nikah.',
        },
        reference: 'Qur’an 33:49',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'طلاق کے بعد بچوں کی کفالت چھوڑ دینا یا ماں کے خرچ کے بہانے بچے چھین کر ماں کو ملنے نہ دینا۔', en: 'Cutting off child support out of spite against the ex-wife, or denying the other parent access.' },
        correction: {
          ur: 'بچے کا نفقہ باپ پر قرض ہے اور ماں و باپ دونوں کا پیار بچے کا پیدائشی حق ہے۔',
          en: 'Child support is an unconditional obligation on the father, and access to both parents is the child’s birthright.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'خلوت اور حضانت کے معاملات میں شرعی رہنمائی', en: 'Consult Qualified Scholars on Specific Custody Cases' },
        body: {
          ur: 'رخصتی سے پہلے خلوت ہوئی تھی یا نہیں، اور بچوں کی عمر کے مطابق حضانت کی تبدیلی میں حالات کے فرق سے حکم بدلتا ہے—اس لیے مقامی مفتی یا فیملی کورٹ سے مشورہ ضرور کریں۔',
          en: 'Whether private seclusion occurred or how custody transitions by child age varies with individual circumstances—seek qualified juristic advice.',
        },
      },
    ],
    researchSources: makeResearchSources('rukhsati se pehle talaq aur bachon ke huqooq', 'Pre-Consummation Divorce & Child Rights — Qur’an 2:236, 65:6', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 10. HALAL FOOD & MANNERS — 1 Remaining Topic
  // =========================================================================
  {
    id: 'khane-mein-milawat-aur-israf',
    categoryId: 'halal-haram-khana',
    subcategoryId: 'food-manners-halal-income',
    title: {
      ur: 'کھانے میں اسراف، ملاوٹ، دھوکہ اور مہمان نوازی کے شرعی آداب',
      en: 'Avoiding Food Waste & Adulteration, Plus Islamic Hospitality Etiquette',
    },
    shortSubtitle: {
      ur: 'شادی بیاہ و بوفے میں رزق کی بے حرمتی سے بچاؤ، دودھ و خوراک میں ملاوٹ پر نبوی وعید اور مہمان و میزبان کے آداب',
      en: 'Banquet/buffet waste, grave sin of adulterating food/milk, and mutual duties of host & guest',
    },
    briefIntro: {
      ur: 'اللہ کی عطا کردہ نعمتِ رزق کا شکر یہ ہے کہ اسے حلال و خالص رکھا جائے، نہ خود ضائع کیا جائے اور نہ ملاوٹ کر کے دوسروں کی صحت تباہ کی جائے۔ آج شادیوں کے بوفے میں ٹنوں کھانا کوڑے میں پھینکا جاتا ہے اور منافع کے لالچ میں کھانے پینے کی چیزوں میں ملاوٹ عام ہو گئی ہے۔ اس مضمون میں کھانے کے اسراف، تجارتی ملاوٹ اور مہمان نوازی کے مسنون آداب کی وضاحت کی گئی ہے۔',
      en: 'Gratitude for food means keeping it pure, wholesome, and free from waste or toxic adulteration. While lavish wedding buffets discard mountains of food nightly, unscrupulous sellers mix impurities into milk, spices, and oil for extra profit. This guide presents the Islamic verdicts on food waste, adulteration, and genuine hospitality.',
    },
    explanationSections: [
      {
        id: 'israf-and-adulteration',
        heading: { ur: 'کھانے میں اسراف (ضیاع) اور ملاوٹ پر سخت وعید', en: 'Grave Sin of Food Waste (Israf) & Food Adulteration' },
        body: {
          ur: 'قرآنِ مجید (۷:۳۱ اور ۱۷:۲۷) میں کھانے پینے میں فضول خرچی (اسراف) کو حرام اور فضول خرچ لوگوں کو شیطان کے بھائی قرار دیا گیا ہے۔ صحیح مسلم (۲۸۴) میں نبی ﷺ گندم کے ڈھیر کے پاس سے گزرے، ہاتھ اندر ڈالا تو نیچے سے بھیگی نکلی؛ آپ نے فرمایا: "جس نے ملاوٹ و دھوکہ کیا وہ ہم میں سے نہیں!" دودھ میں پانی یا کیمیکل ملانا، باسی گوشت یا جعلی مصالحے بیچنا نہ صرف حرام کمائی ہے بلکہ لوگوں کی جانوں کے خلاف ظلم ہے۔',
          en: 'Qur’an 7:31 and 17:27 strictly forbid wastefulness, labeling squanderers "brothers of the devils." When the Prophet ﷺ uncovered hidden wet grain beneath dry grain in the market, he declared: "Whoever deceives us is not one of us!" (Sahih Muslim 284). Watering down milk, selling expired goods, or using toxic dyes is doubly sinful: fraud and physical harm.',
        },
      },
      {
        id: 'hospitality-etiquettes',
        heading: { ur: 'مہمان نوازی اور میزبان کے مسنون آداب', en: 'Etiquette of Hospitality for Host & Guest' },
        body: {
          ur: 'صحیح بخاری (۶۰۱۸) میں مہمان کا اکرام ایمان کی علامت قرار دیا گیا ہے۔ میزبان کو چاہیے کہ جو میسر ہو خندہ پیشانی سے پیش کرے اور خود کو قرضوں کے بوجھ میں نہ ڈالے۔ اور مہمان کے لیے سنت یہ ہے کہ عیب جوئی نہ کرے، وقت کی پابندی کرے اور تین دن سے زیادہ قیام کر کے میزبان پر بوجھ نہ بنے۔',
          en: 'Honoring guests is tied directly to faith in Allah and the Last Day (Bukhari 6018). A host should offer clean, sincere food warmly without borrowing into debt to show off, while a guest never criticizes food, respects host privacy, and avoids overstaying.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'پلیٹ میں اتنا ہی نکالیں جتنا آرام سے کھا سکیں', en: 'Serve Only What You Will Finish Cleanly' },
        detail: {
          ur: 'بوفے یا گھر میں زیادہ نکال کر پلیٹ میں چھوڑ دینا رزق کی ناشکری ہے؛ بچ جانے والا صاف کھانا فوراً مستحقین تک پہنچائیں۔',
          en: 'Take modest portions first; promptly distribute untouched surplus banquet food to needy workers or shelters.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'کھانے کے کاروبار میں خالص پن اور صفائی کو عبادت سمجھیں', en: 'Maintain Pure Quality Standards in Any Food Business' },
        detail: {
          ur: 'جو چیز آپ خود اپنے بچوں کو کھلانا پسند نہیں کرتے وہ گاہک کو ہرگز نہ بیچیں۔',
          en: 'Never serve or sell customers any ingredient you would refuse to feed your own family.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        31,
        'اور کھاؤ اور پیو مگر اسراف (حد سے تجاوز اور ضیاع) نہ کرو؛ بے شک اللہ اسراف کرنے والوں کو پسند نہیں فرماتا۔',
        'And eat and drink, but be not excessive. Indeed, He likes not those who commit excess.',
        {
          ur: 'خوراک میں اعتدال اور ضیاع سے بچاؤ کا بنیادی قرآنی قانون۔',
          en: 'The supreme Quranic standard balancing enjoyment with strict prohibition of waste.',
        }
      ),
      quranRef(
        17,
        27,
        'بے شک فضول خرچی کرنے والے شیطانوں کے بھائی ہیں اور شیطان اپنے رب کا بڑا ناشکرا ہے۔',
        'Indeed, the wasteful are brothers of the devils, and ever has Satan been to his Lord ungrateful.',
        {
          ur: 'اسراف و تبذیر کی سنگین اخلاقی قباحت کی قرآنی تنبیہ۔',
          en: 'Warns strongly against squandering blessings.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-284', {
        ur: 'غلے میں چھپی ہوئی ملاوٹ یا نمی پکڑنے پر نبی ﷺ کا مشہور فرمان: "جس نے دھوکہ دیا وہ ہم میں سے نہیں"۔',
        en: 'Establishes the absolute Islamic condemnation of food deception and hidden defects.',
      }),
      hadithRef('bukhari-6018', {
        ur: 'اللہ اور آخرت پر ایمان کا تقاضا کہ اپنے مہمان کی عزت و اکرام کیا جائے۔',
        en: 'Links generous hospitality directly to faith in Allah and the Last Day.',
      }),
    ],
    faqs: [
      {
        id: 'km-q1',
        question: { ur: 'اگر کسی تقریب یا گھر میں کھانا بچ جائے تو اسے ضائع ہونے سے بچانے کا کیا طریقہ ہے؟', en: 'What is the best Islamic way to handle leftover banquet or household food?' },
        answer: {
          ur: 'صاف اور قابلِ استعمال بچا ہوا کھانا فریج میں رکھ کر خود اگلے وقت استعمال کریں یا عزت کے ساتھ صفائی والے، مزدوروں یا فوڈ بینک کو دے دیں—ہرگز کوڑے دان میں نہ پھینکیں۔',
          en: 'Store cleanly for the next meal or pack hygienically for workers, shelters, or neighbors—never dump edible food into trash.',
        },
        reference: 'Qur’an 7:31 & Sahih Muslim 2033',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'شادیوں میں دکھاوے کے لیے ۱۰ پکوان بنوانا اور آدھا کھانا ضائع کر دینا۔', en: 'Ordering oversized 10-dish wedding spreads for social prestige while half goes to waste.' },
        correction: {
          ur: 'کم اور معیاری ڈشز رکھیں؛ مہمانوں کے تعداد کا درست اندازہ لگائیں اور برکت کا کھانا بچائیں۔',
          en: 'Offer 2–3 wholesome dishes in realistic portions to prevent massive waste.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'تجارتی منافع کے لیے صحتِ عامہ سے کھیلنا حرام ہے', en: 'Harmful Chemical Adulteration Is Doubly Unlawful' },
        body: {
          ur: 'کھانے پینے کی چیزوں میں مضرِ صحت رنگ، کیمیکل یا مصنوعی دودھ شامل کرنا دھوکے کے ساتھ ساتھ لوگوں کو بیمار کرنے کا جرم بھی ہے۔',
          en: 'Harming public health through synthetic milk or toxic additives brings sin for both fraud and physical harm.',
        },
      },
    ],
    researchSources: makeResearchSources('khane mein milawat israf aur mehman nawazi', 'Food Ethics & Hospitality — Muslim 284, Bukhari 6018', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 11. TIJARAT, BUSINESS & FINANCE — 2 Remaining Topics
  // =========================================================================
  {
    id: 'online-business-freelancing-shares',
    categoryId: 'tijarat-business-maali',
    subcategoryId: 'employment-investments',
    title: {
      ur: 'آن لائن بزنس، فری لانسنگ، شیئرز، پرائز بانڈ، ڈیجیٹل کرنسی اور کرایہ داری کے مسائل',
      en: 'Online Business, Freelancing, Shares, Prize Bonds, Digital Currency & Rent Rules',
    },
    shortSubtitle: {
      ur: 'ڈیجیٹل خدمات کا حلال و حرام، ڈراپ شپنگ و ای-کامرس کی شرائط، پرائز بانڈ/فاریکس/کرپٹو کا فقہی جائزہ اور کرایہ داری کے اصول',
      en: 'Lawful freelancing vs forbidden projects, e-commerce delivery rules, screened stocks vs prize bonds/speculative trading & fair rent contracts',
    },
    briefIntro: {
      ur: 'جديد معاشی دنیا میں گھر بیٹھے فری لانسنگ، ای-کامرس، اسٹاک مارکیٹ، کرپٹو کرنسی اور کرایہ داری روزمرہ کے اہم مسائل بن چکے ہیں۔ اسلام جدید ٹیکنالوجی کے خلاف نہیں بلکہ حلال و حرام کے ابدی اصولوں—یعنی سود، جوا، غیر یقینی دھوکے (غرر) اور ناجائز مواد سے پاک ہونے—کو ہر جدید کاروبار پر لاگو کرتا ہے۔ اس مضمون میں تمام جدید ذرائعِ آمدنی اور کرایہ داری کا متوازن شرعی جائزہ پیش کیا گیا ہے۔',
      en: 'Modern livelihoods span remote freelancing, e-commerce, equities, digital assets, and real-estate leasing. Islam welcomes technological innovation while upholding timeless boundaries: zero Riba (interest), zero Maysir (gambling), zero Gharar (excessive deceptive uncertainty), and lawful subject matter. This guide evaluates each modern income avenue and leasing ethics clearly.',
    },
    explanationSections: [
      {
        id: 'freelancing-and-ecommerce',
        heading: { ur: 'فری لانسنگ، سافٹ ویئر ڈویلپمنٹ اور ای-کامرس / ڈراپ شپنگ', en: 'Freelancing, Software Work & E-Commerce / Dropshipping' },
        body: {
          ur: 'فری لانسنگ (پروگرامنگ، گرافک ڈیزائن، ویڈیو ایڈیٹنگ، رائٹنگ، ڈیجیٹل مارکیٹنگ، ورچوئل اسسٹنٹ) بنیادی طور پر "اجارہ" یعنی محنت و ہنر کا معاوضہ ہے جو مکمل حلال ہے۔ تاہم اہم شرط یہ ہے کہ آپ کسی حرام کام میں معاون نہ بنیں: مثلاً جوئے کی ایپ، سودی بینک کا نظام، فحش ویب سائٹ یا دھوکہ دہی والے جعلی ریویوز کا کام قبول نہ کریں (۵:۲)۔',
          en: 'Freelancing in tech, design, editing, writing, or consulting is fully Halal as hired labor (Ijarah)—provided the client project itself is lawful (refuse gambling apps, interest-lending platforms, adult content, or fake-review scams, per Qur’an 5:2).',
        },
        bullets: [
          {
            ur: 'ای-کامرس اور ڈراپ شپنگ: اصل حدیث ہے کہ "ایسی چیز مت بیچو جو تمہارے پاس موجود نہ ہو"۔ اس لیے ڈراپ شپنگ میں گاہک کو دھوکہ دینے کے بجائے یا تو سپلائر کے ساتھ باقاعدہ ایجنسی/وکالت کا معاہدہ کریں (اور متعین کمیشن لیں)، یا آرڈر آنے پر "سَلَم / آرڈر پر تیاری و فراہمی" کی صاف وضاحت کے ساتھ درست وصف اور واپسی کی گارنٹی دیں۔',
            en: 'E-Commerce & Dropshipping: Avoid selling unowned items misleadingly; operate either with pre-stocked inventory, transparent brokerage/agency (Wakalah) terms, or clear order-to-fulfill specifications with reliable returns.',
          },
        ],
      },
      {
        id: 'shares-prize-bonds-crypto-rent',
        heading: { ur: 'شیئرز، پرائز بانڈ، کرپٹو کرنسی اور کرایہ داری کے اصول', en: 'Stocks, Prize Bonds, Digital Assets & Leasing Ethics' },
        body: {
          ur: '۱۔ پرائز بانڈ اور لاٹری: انعامی بانڈ یا لاٹری میں اصل رقم کے بدلے قرعہ اندازی سے انعام سود اور جوئے کے زمرے میں آنے کی وجہ سے ناجائز ہے۔ ۲۔ شیئر مارکیٹ: صرف حقیقی حلال کاروبار کرنے والی کمپنیوں کے شریعہ کمپلائنٹ حصص میں طویل مدتی سرمایہ کاری جائز ہے، جبکہ فیوچرز، مارجن ٹریڈنگ (سودی لیوریج) اور محض قمار بازی ممنوع ہے۔ ۳۔ کرپٹو کرنسی اور فاریکس: فاریکس میں سودی رول اوور (Swap) اور لیوریج قرض حرام ہے؛ کرپٹو میں مختلف معاصر علماء و دارالافتاء میں شدید اختلاف پایا جاتا ہے (کچھ اسے غیر مستحکم سٹہ/مضاربت اور دھوکے کے خطرے کی وجہ سے ناجائز یا مکروہ کہتے ہیں اور کچھ صرف اسپاٹ خرید و فروخت کو بطورِ ڈیجیٹل اثاثہ شرائط کے ساتھ مباح مانتے ہیں—اس لیے بغیر گہری سمجھ اور مستند عالم سے تصدیق کے سرمایہ نہ لگائیں)۔ ۴۔ کرایہ داری: کرایہ، مدت اور مرمت کی شرائط شروع میں تحریری طے کریں؛ سیکیورٹی ڈپازٹ امانت ہے جسے مالکِ مکان ذاتی کاروبار میں یا کرایہ دار کو تنگ کرنے کے لیے نہیں روک سکتا۔',
          en: '1) Prize Bonds/Lotteries: Prohibited due to Riba and Maysir elements. 2) Equities: Shariah-screened shares of Halal companies held without margin interest or speculative futures are permissible. 3) Forex & Crypto: Margin leverage and swap interest in Forex are forbidden; contemporary Fatwa boards differ sharply on crypto (some prohibit it over extreme volatility/speculation risks, while others permit strictly spot-held utility assets without futures/leverage)—consult qualified specialists before investing. 4) Renting: Put rent amount, lease duration, and maintenance duties in writing; tenant security deposits are trusts (Amanah) to be returned cleanly minus documented damages.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'اپنے کلائنٹس اور انڈسٹری کی حلال اسکریننگ کریں', en: 'Screen Freelance Clients & Projects First' },
        detail: {
          ur: 'حرام پروجیکٹ چھوڑ دینے سے اللہ اس سے بہتر حلال متبادل عطا فرماتا ہے۔',
          en: 'Turning down unethical gigs out of fear of Allah opens far cleaner, blessed opportunities.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'کرایہ نامہ اور آن لائن پروڈکٹ کی شرائط شفاف تحریر کریں', en: 'Document Leases & Online Refund Terms Transparently' },
        detail: {
          ur: 'خریدار یا کرایہ دار کے لیے ہر قیمت، فیس اور عیب پہلے دن واضح رکھیں۔',
          en: 'Eliminate hidden fees, misleading photos, or ambiguous lease clauses upfront.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        29,
        'اے ایمان والو! آپس میں ایک دوسرے کا مال باطل (ناجائز) طریقوں سے نہ کھاؤ، سوائے اس کے کہ باہمی رضامندی سے تجارت ہو۔',
        'O you who have believed, do not consume one another’s wealth unjustly but only [in lawful] business by mutual consent.',
        {
          ur: 'ہر جدید آن لائن و آفلائن کاروبار کا بنیادی اصول: باہمی رضامندی اور ناجائز ذرائع سے بچاؤ۔',
          en: 'Establishes mutual transparent consent and lawful trade as the bedrock of commerce.',
        }
      ),
      quranRef(
        5,
        2,
        'نیکی اور تقویٰ کے کاموں میں ایک دوسرے کی مدد کرو اور گناہ اور زیادتی کے کاموں میں تعاون نہ کرو۔',
        'And cooperate in righteousness and piety, but do not cooperate in sin and aggression.',
        {
          ur: 'فری لانسرز اور سافٹ ویئر ڈویلپرز کے لیے اصول کہ گناہ و حرام منصوبوں میں معاون نہ بنیں۔',
          en: 'Guides digital professionals to refuse projects facilitating sin or injustice.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-riba-curse', {
        ur: 'سودی لین دین اور اس کی دستاویزات/معاونت کی حرمت کا واضح نبوی اصول۔',
        en: 'Forbids facilitating interest-bearing financial agreements.',
      }),
    ],
    faqs: [
      {
        id: 'ob-q1',
        question: { ur: 'فری لانس پلیٹ فارم پر کلائنٹ کے لیے غیر حلال پروجیکٹ کی کمائی آ جائے تو کیا کریں؟', en: 'What if a freelancer previously earned income from a questionable project?' },
        answer: {
          ur: 'توبہ استغفار کریں، آئندہ صاف پروجیکٹس منتخب کریں، اور اگر یقینی طور پر کوئی حصہ خالص حرام کام کا ہو تو اسے ذاتی استعمال کے بجائے بغیر ثواب کی نیت کے فلاحی/غریبوں کے کام میں نکال دیں۔',
          en: 'Repent, filter future gigs strictly, and donate any clearly unlawful portion to charity without expecting spiritual reward.',
        },
        reference: 'Qur’an 5:2 & purging unlawful earnings principle',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'فاسٹ منی کے چکر میں فاریکس مارجن، کرپٹو فیوچرز یا جعلی انویسٹمنٹ اسکیموں (Ponzi) میں پیسہ لگانا۔', en: 'Chasing fast wealth via leveraged futures, Forex swaps, or guaranteed-ROI Ponzi schemes.' },
        correction: {
          ur: 'مارجن لیوریج اور جوا نما فیوچرز سے بچیں اور بغیر مکمل شرعی و مالی تحقیق کے سرمایہ کاری نہ کریں۔',
          en: 'Avoid leveraged speculation and guaranteed-profit scams completely.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'کرپٹو کرنسی میں علمی احتیاط', en: 'Divergent Scholarly Verdicts on Cryptocurrency' },
        body: {
          ur: 'چونکہ ڈیجیٹل کرنسیز کے حوالے سے مختلف ممالک کے دارالافتاء میں جواز اور عدمِ جواز کی سنجیدہ آراء پائی جاتی ہیں، اس لیے کم از کم فیوچرز، سٹہ بازی اور بغیر تحقیق سرمایہ کاری سے مکمل پرہیز کریں۔',
          en: 'Because recognized fatwa bodies differ on cryptocurrencies, avoid all leverage/futures entirely and verify specific spot rulings with qualified Islamic finance scholars.',
        },
      },
    ],
    researchSources: makeResearchSources('online business freelancing shares prize bond', 'Digital Economy, Shares & Rent — Qur’an 4:29, 5:2', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'employee-employer-huqooq',
    categoryId: 'tijarat-business-maali',
    subcategoryId: 'employment-investments',
    title: {
      ur: 'ملازم اور آجر (مالک) کے شرعی حقوق، ناپ تول اور دھوکہ دہی سے بچاؤ',
      en: 'Employee & Employer Rights, Honest Weights & Avoiding Business Fraud',
    },
    shortSubtitle: {
      ur: 'مزدور کا پسینہ خشک ہونے سے پہلے اجرت کی ادائیگی، آفس ٹائم کی امانتداری، کم تولنے کی تباہی اور جعلی ریویوز سے پرہیز',
      en: 'Prompt wage payment, honoring contracted work hours, Surah Mutaffifin warnings on shortchanging & workplace fairness',
    },
    briefIntro: {
      ur: 'اسلامی معاشرے میں رزقِ حلال کا دارومدار صرف کاروبار کی نوعیت پر نہیں بلکہ مالک اور ملازم کے باہمی عدل اور خرید و فروخت کی دیانتداری پر بھی ہے۔ قرآنِ مجید میں پورا ایک باب (سورۃ المطففین) ناپ تول میں کمی کرنے والوں کی ہلاکت کے بیان سے شروع ہوتا ہے۔ اس مضمون میں آجر و اجیر کے متقابل حقوق اور پیشہ ورانہ دیانت کے شرعی تقاضے بیان کیے گئے ہیں۔',
      en: 'Halal livelihood depends not only on what you sell, but on workplace justice between employer and employee and absolute commercial honesty. Surah Al-Mutaffifin opens with a stern woe to those who demand full measure while shortchanging others. This guide outlines mutual rights at work and Islamic safeguards against fraud.',
    },
    explanationSections: [
      {
        id: 'employer-and-employee-duties',
        heading: { ur: 'مالک (آجر) اور ملازم (اجیر) کے باہمی شرعی حقوق', en: 'Mutual Rights & Duties of Employers & Employees' },
        body: {
          ur: 'ملازمت ایک مقدس معاہدہ ہے جس کی پاسداری دونوں طرف لازم ہے:',
          en: 'Employment is a binding covenant requiring fairness from both sides:',
        },
        bullets: [
          {
            ur: 'آجر (مالک) پر واجبات: (۱) کام شروع کرنے سے پہلے واضح اجرت اور اوقاتِ کار طے کرنا، (۲) کام مکمل ہوتے ہی یا مقررہ تاریخ پر فوراً تنخواہ ادا کرنا—بلا عذر تنخواہ لٹکانا ظلم ہے (ابن ماجہ ۲۴۴۳)، (۳) طاقت سے زیادہ کام نہ لینا اور عزتِ نفس کا احترام کرنا۔',
            en: 'Employer Duties: Define clear salary and hours upfront, never withhold or delay earned wages unjustly (Ibn Majah 2443), assign reasonable workloads, and uphold human dignity.',
          },
          {
            ur: 'ملازم پر واجبات: (۱) طے شدہ دفتری اوقات پوری دیانت اور توجہ سے کام میں صرف کرنا؛ وقت کی چوری یا ذاتی کام کرنا امانت میں خیانت ہے، (۲) کمپنی کے راز اور وسائل (گاڑی، لیپ ٹاپ، اسٹیشنری) کو امانت سمجھنا، اور (۳) رشوت یا کمیشن کھا کر نااہل سپلائر منتخب نہ کرنا۔',
            en: 'Employee Duties: Deliver diligent work during contracted hours without time theft, protect company assets and confidential data as Amanah (4:58), and refuse kickbacks or bribery.',
          },
        ],
      },
      {
        id: 'honest-weights-anti-fraud',
        heading: { ur: 'ناپ تول میں انصاف اور ہر قسم کے دھوکے سے اجتناب', en: 'Fair Measure & Prohibiting All Forms of Fraud' },
        body: {
          ur: 'کم تولنا صرف ترازو تک محدود نہیں، بلکہ وقت پورا نہ دینا، معاہدے سے کم تر معیار کا مٹیریل لگانا، کلائنٹ سے زائد بل بنانا اور پرانی چیز کو نیا بتا کر بیچنا سب "تطفیف" (کمی بیشی) اور دھوکے میں شامل ہیں۔ نبی ﷺ نے جھوٹی قسم سے مال بیچنے پر برکت ختم ہونے کی وعید سنائی۔',
          en: 'Shortchanging extends beyond physical scales: cutting corners in construction material, inflating client invoices, selling refurbished goods as brand new, or misrepresenting product specs are all prohibited fraud.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'ملازمت کا واضح تحریری معاہدہ اور بروقت تنخواہ کا نظام رکھیں', en: 'Put Job Contracts in Writing & Pay Strictly on Time' },
        detail: {
          ur: 'مشاہدہ اور اوورٹائم کے اصول پہلے دن واضح لکھ لیں تاکہ بعد میں کوئی ناانصافی نہ ہو۔',
          en: 'Clarify scope, overtime compensation, and payment schedule clearly in writing from day one.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'اپنی سروس میں مکمل ناپ، پورا وقت اور خالص معیار دیں', en: 'Give Full Measure, Full Time & Uncompromised Quality' },
        detail: {
          ur: 'مختصر فائدے کے لیے عیب نہ چھپائیں؛ سچائی ہی مستقل اعتماد اور برکت کا سبب ہے۔',
          en: 'Disclose flaws openly; integrity builds lasting trust and divine barakah.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        83,
        1,
        'ہلاکت و خرابی ہے ناپ تول میں کمی کرنے والوں کے لیے۔',
        'Woe to those who give less [than due].',
        {
          ur: 'تجارت، ناپ تول اور خدمات میں کسی بھی حق تلفی پر شدید قرآنی وعید۔',
          en: 'Issues Allah’s direct warning against every form of shortchanging others.',
        }
      ),
      quranRef(
        4,
        58,
        'بے شک اللہ تمہیں حکم دیتا ہے کہ امانتیں ان کے حقداروں کو پہنچاؤ۔',
        'Indeed, Allah commands you to render trusts to whom they are due.',
        {
          ur: 'ملازمت کے وقت، وسائل اور تنخواہ کی امانتداری کا بنیادی قرآنی حکم۔',
          en: 'Commands absolute trustworthiness regarding duties, assets, and owed wages.',
        }
      ),
      quranRef(
        28,
        26,
        'بے شک بہترین ملازم جسے آپ رکھیں وہی ہے جو طاقتور (باصلاحیت) اور امانتدار ہو۔',
        'Indeed, the best one you can hire is the strong and the trustworthy.',
        {
          ur: 'اہلیت اور دیانتداری کو ملازمت کے انتخاب کا قرآنی معیار قرار دینا۔',
          en: 'Defines the twin Quranic pillars of ideal employment: competence and integrity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('ibnmajah-2443', {
        ur: 'مزدور کا پسینہ خشک ہونے سے پہلے اس کی اجرت ادا کرنے کا واضح نبوی حکم۔',
        en: 'Mandates prompt, fair wage payment without delay.',
      }),
    ],
    faqs: [
      {
        id: 'ee-q1',
        question: { ur: 'اگر دفتر میں کام ختم ہو جائے تو کیا باقی وقت میں ذاتی مطالعہ یا موبائل دیکھنا جائز ہے؟', en: 'If assigned tasks finish early at work, may an employee browse personal content?' },
        answer: {
          ur: 'اگر معاہدے یا باس کی طرف سے اس کی صریح یا عرفی اجازت ہو (مثلاً آرام یا لرننگ کی) تو حرج نہیں، ورنہ مقررہ اوقات میں دفتر کا کوئی اور مفید کام پوچھ لینا یا اجازت لینا امانتداری کا تقاضا ہے۔',
          en: 'Permissible if company policy or management permits downtime/learning; otherwise check with your supervisor or handle productive work duties.',
        },
        reference: 'Qur’an 4:58 & workplace contract integrity',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ملازم کی تنخواہ مہینوں روک کر اسی پیسے سے اپنا کاروبار گھماتے رہنا، یا سرکاری دفتر میں کام کے لیے "چائے پانی" (رشوت) لینا۔', en: 'Withholding staff pay to boost business cash flow, or accepting "gifts/tea money" to process work.' },
        correction: {
          ur: 'دونوں سخت ظلم اور حرام خوری ہیں؛ تنخواہ کا مقررہ وقت پر ادا کرنا واجب اور رشوت کا لینا دینا لعنت کا سبب ہے۔',
          en: 'Pay workers strictly on schedule and reject every form of bribery or kickback.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'سفارش میں نااہل کا انتخاب امانت میں خیانت ہے', en: 'Nepotism Over Merit' },
        body: {
          ur: 'اہل شخص کو چھوڑ کر محض رشتہ داری پر کسی نااہل کو ملازمت یا ٹھیکہ دینا قرآن ۴:۵۸ کی رو سے خیانت ہے۔',
          en: 'Awarding jobs or contracts based on favoritism over capability violates Islamic Amanah.',
        },
      },
    ],
    researchSources: makeResearchSources('employee employer huqooq aur naap tol', 'Labor Justice & Commercial Integrity — Ibn Majah 2443', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 12. WIRASAT & PROPERTY — 1 Remaining Topic
  // =========================================================================
  {
    id: 'wirasat-hibah-yateem-maal',
    categoryId: 'wirasat-aur-jaidad',
    subcategoryId: 'debts-wasiyyat-property',
    title: {
      ur: 'زندگی میں جائیداد ہبہ کرنا، وصیت کی حدود اور یتیم کے مال کی حفاظت',
      en: 'Lifetime Property Gifts (Hibah), Wills (Wasiyyat) & Protecting Orphan Wealth',
    },
    shortSubtitle: {
      ur: 'والد کا زندگی میں اولاد کو تحفہ دینے میں عدل، قبضہ دینے کی شرط، ۱/۳ وصیت اور یتیم کا مال کھانے کی ہولناک وعید',
      en: 'Equal justice in lifetime Hibah, delivery/possession condition, 1/3 cap on wills & protecting orphan property',
    },
    briefIntro: {
      ur: 'وراثت کے علاوہ خاندانوں میں سب سے زیادہ تنازعات اس وقت پیدا ہوتے ہیں جب والدین اپنی زندگی میں جائیداد بچوں کے نام کرتے (ہبہ/گفٹ) ہیں یا وفات سے قبل وصیت لکھتے ہیں۔ نیز انتقال کے بعد نابالغ یتیم بچوں کی جائیداد پر چچا، تایا یا سرپرست کی امانتداری کا امتحان ہوتا ہے۔ اس مضمون میں ہبہ، وصیت اور یتیم کے مال کے تمام قطعی شرعی اصول بیان کیے گئے ہیں۔',
      en: 'Outside post-mortem inheritance, major family disputes arise from unequal lifetime property gifts (Hibah), invalid wills favoring one child, or mismanagement of minor orphans’ inheritance. Islamic jurisprudence sets razor-sharp standards ensuring fairness among children, capping charitable wills at one-third, and issuing severe warnings against consuming orphan wealth.',
    },
    explanationSections: [
      {
        id: 'hibah-rules-justice',
        heading: { ur: 'زندگی میں ہبہ (Gift) کرنے میں عدل اور قبضہ کی شرط', en: 'Justice in Lifetime Gifts & Requirement of Possession' },
        body: {
          ur: 'صحیح بخاری (۲۵۸۷) میں نعمان بن بشیرؓ کے والد نے صرف انہیں ایک تحفہ دے کر نبی ﷺ کو گواہ بنانا چاہا تو آپ نے پوچھا: "کیا تم نے اپنی تمام اولاد کو ایسا ہی تحفہ دیا ہے؟" جب انہوں نے نفی کی تو آپ نے فرمایا: "اللہ سے ڈرو اور اپنی اولاد کے درمیان عدل کرو، میں ظلم پر گواہ نہیں بنتا!"',
          en: 'In Sahih al-Bukhari 2587, when a father sought the Prophet ﷺ to witness a gift given solely to one son, the Prophet asked whether all children received the same; upon hearing "no," he refused: "Fear Allah and treat your children fairly—I will not bear witness to injustice!"',
        },
        bullets: [
          {
            ur: 'ہبہ مکمل ہونے کی شرط (قبضہ): محض کاغذ پر لکھ دینا یا زبانی کہہ دینا کافی نہیں بلکہ زندگی ہی میں اصل قبضہ و اختیار دے دینا ضروری ہے؛ اگر والد وفات تک خود قابض و متصرف رہے تو وہ ہبہ نافذ نہیں ہوتا بلکہ وراثت بن کر تمام ورثاء میں بٹتا ہے۔',
            en: 'Transfer of Possession: A lifetime gift only completes if full control/possession transfers during the donor’s healthy lifetime; merely writing names on paper while retaining control leaves the asset in the estate at death.',
          },
          {
            ur: 'ہبہ میں بیٹے اور بیٹی کا برابر یا ۲:۱ کا تناسب؟ امام ابو حنیفہؒ، شافعیؒ و دیگر جمہور کے نزدیک زندگی کے عطیات میں بیٹا اور بیٹی برابر دینا افضل ہے، جبکہ امام احمدؒ و کچھ علماء وراثت کی طرح ۲:۱ کی بھی اجازت دیتے ہیں—البتہ کسی بیٹے یا بیٹی کو محروم کرنا بالاتفاق ظلم ہے۔',
            en: 'Ratio in Lifetime Gifts: Most jurists favor equal gifts to sons and daughters during life, while Hanbali jurists permit the 2:1 inheritance ratio; completely excluding daughters is unanimously unjust.',
          },
        ],
      },
      {
        id: 'wasiyyat-and-orphan-wealth',
        heading: { ur: 'وصیت کی حد (۱/۳) اور یتیم کے مال کی سخت حفاظت', en: 'The One-Third Limit on Wills & Safeguarding Orphan Wealth' },
        body: {
          ur: 'کوئی شخص اپنی وفات کے بعد نفاذ کے لیے زیادہ سے زیادہ ایک تہائی (۱/۳) مال کی وصیت صرف کسی غیر وارث (جیسے مسجد، غریب رشتہ دار، یتیم پوتا یا فلاحی کام) کے حق میں کر سکتا ہے۔ کسی وارث (مثلاً ایک بیٹے یا بیوی) کے حق میں زائد وصیت کرنا باقی ورثاء کی آزاد اجازت کے بغیر باطل ہے۔ اور اگر میت کے چھوٹے بچے ہوں تو ان کے حصے کی حفاظت سرپرست پر فرض ہے—سورۃ النساء (۴:۱۰) میں یتیم کا مال ناجائز کھانے کو اپنے پیٹوں میں آگ بھرنے کے برابر قرار دیا گیا ہے۔',
          en: 'Bequests (Wasiyyat) cannot exceed one-third of the net estate and cannot favor an existing heir unless every other adult heir freely consents after death. Meanwhile, guardians of orphaned children must invest or safeguard their exact share scrupulously—Qur’an 4:6 & 4:10 compare consuming orphan property to swallowing fire into one’s belly.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'کسی بچے کی جائز ضرورت پر اضافی مدد کا فرق واضح رکھیں', en: 'Distinguish Ongoing Need-Based Support From Permanent Asset Gifts' },
        detail: {
          ur: 'بیمار یا پڑھنے والے بچے پر خرچ کرنا نفقہ ہے، مگر مستقل جائیداد یا پلاٹ تقسیم کرتے وقت سب بچوں میں عدل کریں۔',
          en: 'Paying a child’s tuition or medical bills is parental care; when gifting permanent property or cash endowments, uphold fairness.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'یتیم بچے کے حصے کا الگ بینک اکاؤنٹ یا حساب رکھیں', en: 'Keep Orphan Inheritance Strictly Separate & Documented' },
        detail: {
          ur: 'چچا یا سرپرست یتیموں کا مال اپنے ذاتی کاروبار یا گھر کے خرچ میں کبھی نہ ملائے۔',
          en: 'Never mix an orphan’s funds into personal accounts; audit every expense transparently until they reach maturity.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        2,
        'اور یتیموں کو ان کے مال دے دو اور پاک چیز کے بدلے ناپاک چیز نہ بدلو، اور ان کے مال اپنے مالوں کے ساتھ ملا کر نہ کھا جاؤ؛ بے شک یہ بہت بڑا گناہ ہے۔',
        'And give to the orphans their properties and do not substitute the defective [of your own] for the good [of theirs]. And do not consume their properties into your own. Indeed, that is ever a great sin.',
        {
          ur: 'یتیم کی جائیداد اور مال کو اپنے ذاتی اثاثوں میں ضم کر لینے کی سخت قرآنی ممانعت۔',
          en: 'Forbids mixing or misappropriating orphan property in any form.',
        }
      ),
      quranRef(
        4,
        6,
        'اور یتیموں کو آزماتے رہو یہاں تک کہ وہ نکاح کی عمر کو پہنچ جائیں، پھر اگر تم ان میں سمجھداری دیکھو تو ان کے مال ان کے حوالے کر دو۔',
        'And test the orphans [in their abilities] until they reach marriageable age. Then if you perceive in them sound judgement, release their property to them.',
        {
          ur: 'نابالغ یتیم کے بالغ و سمجھدار ہونے پر گواہوں کے سامنے اس کا پورا مال حوالے کرنے کا حکم۔',
          en: 'Commands returning orphan wealth intact with witnesses upon sound maturity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-2587', {
        ur: 'اولاد میں سے ایک کو تحفہ دے کر دوسروں کو نظر انداز کرنے کو ظلم قرار دینے والی صحیح بخاری کی حدیث۔',
        en: 'Commands strict parental justice in gifting among children.',
      }),
      hadithRef('bukhari-6005', {
        ur: 'یتیم کی دیانتدارانہ کفالت کرنے والے کو جنت میں نبی ﷺ کی رفاقت کی عظیم بشارت۔',
        en: 'Promises closeness to the Prophet ﷺ in Paradise for one who sincerely cares for an orphan.',
      }),
    ],
    faqs: [
      {
        id: 'why-q1',
        question: { ur: 'اگر والد شدید بیماری (مرض الموت) کی حالت میں اپنی جائیداد کسی کے نام کر جائے تو کیا وہ ہبہ نافذ ہوگا؟', en: 'Is a gift made during a person’s final terminal illness valid?' },
        answer: {
          ur: 'مرض الموت میں کیا گیا ہبہ وصیت کے حکم میں آ جاتا ہے؛ یعنی کسی وارث کے حق میں نافذ نہیں ہوگا اور غیر وارث کے لیے بھی صرف کل ترکہ کے ایک تہائی تک معتبر ہوگا تاکہ ورثاء کا حق ضائع نہ ہو۔',
          en: 'Transfers made during terminal illness (Marad al-Mawt) are legally treated like a bequest—invalid for an existing heir and capped at 1/3 for non-heirs.',
        },
        reference: 'Classical Fiqh rules on Marad al-Mawt transfers',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بیماری یا آخری عمر میں بیٹوں کے کہنے پر بیٹیوں کا حق مارنے کے لیے کاغذات پر جائیداد بیٹوں کے نام کر جانا۔', en: 'Signing over assets to sons at the end of life to keep property away from married daughters.' },
        correction: {
          ur: 'وراثت کے حصے اللہ نے طے کیے ہیں؛ حیلہ کر کے بیٹیوں کا حصہ روکنا آخرت کی ہلاکت مول لینا ہے۔',
          en: 'Allah Himself assigned daughters’ inheritance—blocking it ruins one’s Hereafter.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'ہبہ و وصیت کی دستاویز عالم سے چیک کروائیں', en: 'Verify Hibah or Will Drafts With a Scholar' },
        body: {
          ur: 'کاغذی ہبہ اور حقیقی قبضے میں قانونی و شرعی باریکیاں ہوتی ہیں؛ کسی بھی ٹرانسفر سے پہلے مستند مفتی سے مشورہ ضرور کریں۔',
          en: 'Consult a qualified scholar and legal counsel when executing property transfers or charitable wills.',
        },
      },
    ],
    researchSources: makeResearchSources('wirasat hibah wasiyyat aur yateem ka maal', 'Gifts, Wills & Orphan Protection — Bukhari 2587, 6005', 'verified'),
    relatedTools: [
      { to: '/tools/inheritance', icon: 'ri-pie-chart-2-line', label: { ur: 'وراثت کیلکولیٹر کھولیں', en: 'Open Inheritance Calculator' } },
    ],
    lastVerified: '2026-12-16',
  },
];
