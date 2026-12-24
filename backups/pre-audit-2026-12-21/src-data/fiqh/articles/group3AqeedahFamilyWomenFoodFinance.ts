import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';
import { GROUP_3_MORE_ARTICLES } from './group3MoreArticles';

export const GROUP_3_ARTICLES: FiqhArticle[] = [
  // 15. TAWHEED & SHIRK
  {
    id: 'tawheed-aur-shirk-ki-haqeeqat',
    categoryId: 'aqeedah-islamic-beliefs',
    subcategoryId: 'iman-tawheed',
    title: {
      ur: 'توحید، ارکانِ ایمان اور شرک کی تمام صورتوں کی پہچان',
      en: 'Understanding Tawheed, Articles of Faith & Forms of Shirk',
    },
    shortSubtitle: {
      ur: 'اسلام کی اولین اساس، اللہ کی ذات و صفات، چھ ارکانِ ایمان اور شرک سے حفاظت',
      en: 'The foundation of Islam: Oneness of Allah, six articles of faith & recognizing Shirk clearly',
    },
    briefIntro: {
      ur: 'توحید یعنی اللہ تعالیٰ کو اس کی ذات، صفات، ربوبیت اور عبادت و دعا میں تنہا ماننا پورے دینِ اسلام کی بنیاد ہے۔ ہر نبی کی دعوت کا پہلا کلمہ یہی تھا کہ صرف اللہ کی عبادت کی جائے اور اس کے ساتھ کسی کو شریک نہ ٹھہرایا جائے۔ اس مضمون میں توحید کی حقیقت، ایمان کے چھ ارکان، اور شرک کی ظاہری و خفیہ صورتوں کی قرآن و صحیح احادیث کی روشنی میں سادہ اور واضح وضاحت پیش کی گئی ہے۔',
      en: 'Tawheed—affirming the absolute Oneness of Allah in His Lordship, Worship, and Names & Attributes—is the bedrock of Islam. Every prophet began with the call to worship Allah alone without any partner. This guide explains the core pillars of faith and clearly identifies major and subtle forms of Shirk in light of the Qur’an and authenticated Hadith.',
    },
    explanationSections: [
      {
        id: 'tawheed-meaning-pillars',
        heading: {
          ur: 'توحید کے تین بنیادی پہلو اور ارکانِ ایمان',
          en: 'Core Aspects of Tawheed & the Six Articles of Faith',
        },
        body: {
          ur: 'قرآنِ مجید اور صحیح حدیثِ جبریل کی روشنی میں توحید صرف زبان سے اقرار کا نام نہیں بلکہ دل کے یقین اور عملی اطاعت کا مجموعہ ہے۔ علمائے اہلِ سنت نے قرآن کے اسلوب سے توحید کے تین اہم پہلو بیان کیے ہیں تاکہ ہر مسلمان اللہ اور مخلوق کے درمیان حد کو واضح طور پر سمجھ سکے۔',
          en: 'In the Qur’an and authentic Hadith, Tawheed encompasses firm belief in the heart and sincere devotion in action. Classical scholars outline three interconnected dimensions of Tawheed alongside the six Articles of Faith mentioned in Hadith Jibril.',
        },
        bullets: [
          {
            ur: 'توحیدِ ربوبیت: آسمان و زمین کا خالق، مالک، رازق، زندگی و موت دینے والا اور پوری کائنات کا نظام چلانے والا صرف اللہ ہے۔',
            en: 'Tawheed ar-Rububiyyah: Allah alone is Creator, Sustainer, Owner, Giver of life and death, and Disposer of all affairs.',
          },
          {
            ur: 'توحیدِ الوہیت (عبادت): نماز، دعا، سجدہ، نذر و نیاز، ذبح اور مشکل کشائی کی پکار صرف اللہ کے لیے خاص ہے۔',
            en: 'Tawheed al-Uluhiyyah: Directing every act of worship—prayer, supplication (Dua), prostration, vows, and sacrifice—exclusively to Allah.',
          },
          {
            ur: 'توحیدِ اسماء و صفات: اللہ کے تمام خوبصورت ناموں اور صفات (علم، قدرت، رحمت، سننا، دیکھنا) کو بغیر تشبیہ و تاویل کے ماننا۔',
            en: 'Tawheed al-Asma was-Sifat: Affirming Allah’s revealed Names and Attributes without likening Him to creation or denying their reality.',
          },
          {
            ur: 'ایمان کے چھ ارکان: اللہ، فرشتوں، آسمانی کتابوں، تمام رسولوں، یومِ آخرت اور اچھی بری تقدیر پر یقین رکھنا۔',
            en: 'Six Articles of Iman: Belief in Allah, His Angels, Revealed Books, Messengers, the Last Day, and Divine Decree (Qadr).',
          },
        ],
      },
      {
        id: 'shirk-forms-warnings',
        heading: {
          ur: 'شرکِ اکبر، شرکِ اصغر اور عملی احتیاطیں',
          en: 'Major Shirk, Minor Shirk & Practical Safeguards',
        },
        body: {
          ur: 'قرآنِ کریم میں شرک کو سب سے بڑا ظلم اور ناقابلِ معافی جرم (اگر توبہ کے بغیر موت آئے) قرار دیا گیا ہے۔ شرک صرف بتوں کے سامنے جھکنے کا نام نہیں بلکہ کسی بھی مخلوق—چاہے وہ فرشتہ ہو، نبی یا ولی—کو اللہ جیسی غیبی طاقت یا حاجت روائی کا مالک سمجھنا یا غیر اللہ سے ماورائے اسباب دعا کرنا بھی شرکِ اکبر ہے۔ اسی طرح ریاکاری (دکھلاوا) اور غیر اللہ کی قسم اٹھانا شرکِ اصغر کے زمرے میں آتا ہے۔',
          en: 'Surah An-Nisa warns that Allah does not forgive associating partners with Him if a person dies without repentance, though He forgives lesser sins for whom He wills. Shirk is not restricted to carved idols; calling upon any deceased saint, angel, or creation for unseen help, or believing charms protect independently of Allah, compromises pure Tawheed.',
        },
        bullets: [
          {
            ur: 'قبروں یا مزاروں پر سجدہ کرنا، طواف کرنا یا صاحبِ قبر سے اولاد، رزق یا شفا مانگنا صریح شرکِ اکبر ہے۔',
            en: 'Prostrating at graves, circumambulating shrines, or praying to the deceased for children, sustenance, or healing constitutes major Shirk.',
          },
          {
            ur: 'جادو، کہانت (غیب دانی کے دعوے)، ستاروں سے قسمت جوڑنا اور بدشگونی توحید کے منافی اعمال ہیں۔',
            en: 'Magic, fortune-telling, astrology claims of unseen knowledge, and evil omens contradict genuine trust in Allah.',
          },
          {
            ur: 'ریاکاری یعنی لوگوں کو دکھانے کے لیے نماز یا صدقہ کرنا شرکِ اصغر ہے جس سے نیت کو پاک رکھنا ضروری ہے۔',
            en: 'Showing off in worship (Riya) is subtle minor Shirk; believers constantly renew sincerity solely for Allah.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'دعا و پکار صرف اللہ سے', en: 'Direct All Supplications Exclusively to Allah' },
        detail: {
          ur: 'ہر خوشی اور مصیبت میں براہِ راست اللہ تعالیٰ کو پکاریں۔ اللہ اپنے بندے کی شہ رگ سے بھی زیادہ قریب ہے اور واسطوں کا محتاج نہیں۔',
          en: 'In both ease and distress, raise your hands directly to Allah without seeking intermediaries among deceased creation.',
        },
        arabicDuaOrPhrase: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      },
      {
        stepNumber: 2,
        title: { ur: 'کفر و شرک والے تعویذ و عملیات ترک کریں', en: 'Abandon Superstitious Charms & Horoscopes' },
        detail: {
          ur: 'کالے دھاگے، ہندسوں والے تعویذ، ہاتھ کی لکیریں اور توہم پرستی چھوڑ کر قرآن و سنت کے مسنون اذکار (معوذتین اور آیۃ الکرسی) اختیار کریں۔',
          en: 'Avoid amulets, lucky numbers, palm reading, and superstitions; rely instead on authentic Quranic protection (Ayat al-Kursi & Qul Surahs).',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'سچی توبہ اور تجدیدِ ایمان', en: 'Renew Sincere Repentance & Iman' },
        detail: {
          ur: 'اگر ماضی میں لاعلمی سے کوئی شرکیہ عمل یا رسم سرزد ہو گئی ہو تو ندامت کے ساتھ کلمہِ توحید کی تجدید اور سچی توبہ کریں۔',
          en: 'If any superstitious or polytheistic act occurred in ignorance, repent sincerely to Allah and reaffirm pure testimony of faith.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        112,
        1,
        'کہہ دیجیے کہ وہ اللہ یکتا ہے۔',
        'Say, “He is Allah, [who is] One.”',
        {
          ur: 'سورۃ الاخلاص توحیدِ خالص کا جامع ترین اعلان ہے جو ہر شریک، اولاد اور ہم پلہ ہونے کی نفی کرتا ہے۔',
          en: 'Surah Al-Ikhlas declares absolute divine Oneness and negates every partner or equal.',
        }
      ),
      quranRef(
        4,
        48,
        'بے شک اللہ اس بات کو نہیں بخشتا کہ اس کے ساتھ کسی کو شریک ٹھہرایا جائے، اور اس کے سوا جو گناہ ہیں جس کے لیے چاہتا ہے بخش دیتا ہے۔',
        'Indeed, Allah does not forgive association with Him, but He forgives what is less than that for whom He wills.',
        {
          ur: 'قرآنِ کریم میں شرک سے بچنے کی سب سے سخت وعید اور توحید کی قدر و قیمت بیان ہوئی ہے۔',
          en: 'This decisive verse underscores why safeguarding Aqeedah from Shirk is the highest priority in a Muslim’s life.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-8', {
        ur: 'اس حدیث میں ایمان کی اساس یعنی اللہ کی وحدانیت اور نبی ﷺ کی رسالت کی گواہی کو اسلام کا اولین رکن قرار دیا گیا ہے۔',
        en: 'Establishes the testimony of pure Oneness (Tawheed) and Prophethood as the foundational pillar of Islam.',
      }),
      hadithRef('bukhari-2856', {
        ur: 'نبی ﷺ نے سیدنا معاذؓ کو تعلیم دی کہ بندوں پر اللہ کا حق یہی ہے کہ وہ صرف اسی کی عبادت کریں اور کسی کو شریک نہ بنائیں۔',
        en: 'Defines Allah’s primary right over humanity: worshiping Him alone without associating any partner.',
      }),
    ],
    faqs: [
      {
        id: 'tawheed-q1',
        question: {
          ur: 'کیا زندہ نیک انسان سے کسی جائز دنیاوی مدد یا دعا کی درخواست کرنا بھی شرک ہے؟',
          en: 'Is asking a living person for lawful worldly help or to pray for you considered Shirk?',
        },
        answer: {
          ur: 'نہیں۔ جو انسان زندہ اور موجود ہو اس سے اللہ کے عطا کردہ ظاہری اسباب کے تحت مدد مانگنا یا دعا کے لیے کہنا جائز ہے۔ شرک یہ ہے کہ کسی فوت شدہ یا غائب ہستی کو حاجت روا سمجھ کر پکارا جائے یا اسباب سے ماورا اختیارات کا مالک مانا جائے۔',
          en: 'No. Asking a living, present person for help within natural human capacity—or asking them to make Dua for you—is completely permissible. Shirk occurs when calling upon the absent or deceased as unseen helpers.',
        },
        reference: 'Qur’an 5:2 & 46:5',
      },
      {
        id: 'tawheed-q2',
        question: {
          ur: 'توحید اور رسالت کے درمیان صحیح توازن کیا ہے؟',
          en: 'What is the balanced relationship between Tawheed and honoring Prophet Muhammad ﷺ?',
        },
        answer: {
          ur: 'نبی کریم ﷺ سے بے پناہ محبت، آپ پر درود بھیجنا اور ہر معاملے میں آپ کی اطاعت ایمان کا لازمی حصہ ہے، مگر عبادت، سجدہ، مشکل کشائی اور غیب دانی صرف اللہ تعالیٰ کا حق ہے۔ آپ ﷺ نے خود فرمایا کہ میری حد سے زیادہ تعریف نہ کرو جیسے نصاریٰ نے عیسیٰؑ کے ساتھ کی (بخاری 3445)۔',
          en: 'Deep love, sending Salawat, and obeying the Prophet ﷺ are essential to faith, while worship, prostration, and answering prayers belong strictly to Allah. The Prophet ﷺ instructed believers not to exaggerate his status beyond servant and Messenger.',
        },
        reference: 'Sahih al-Bukhari 3445 / 2856',
      },
      {
        id: 'tawheed-q3',
        question: {
          ur: 'کیا کسی کو “یا رسول اللہ” یا “یا غوث” کہہ کر مصیبت میں پکارنا جائز ہے؟',
          en: 'Is it permissible to call out “Ya RasulAllah” or call upon saints in distress?',
        },
        answer: {
          ur: 'مصیبت دور کرنے، رزق دینے یا دعا سننے کے لیے غیر اللہ کو پکارنا قرآن کی صریح آیات (مثلاً سورۃ النمل 62، سورۃ الاحقاف 5، سورۃ یونس 106) کے خلاف ہے۔ مشکل میں صرف “یا اللہ” یا “یا حی یا قیوم برحمتک استغیث” پکارا جائے۔',
          en: 'Invoking anyone besides Allah for relief, sustenance, or unseen rescue contradicts explicit Quranic commands that Dua belongs exclusively to Allah. In distress, call only upon Allah.',
        },
        reference: 'Qur’an 10:106; 27:62; 46:5',
      },
      {
        id: 'tawheed-q4',
        question: {
          ur: 'کیا ستاروں، بلی کے راستہ کاٹنے یا کسی دن/مہینے کو منحوس سمجھنا درست ہے؟',
          en: 'Are horoscopes, black cats crossing paths, or unlucky days recognized in Islam?',
        },
        answer: {
          ur: 'ہرگز نہیں۔ صحیح بخاری و مسلم کے مطابق اسلام میں نحوست یا بدشگونی (طیرہ) کی کوئی اصل نہیں۔ تمام دن، مہینے اور حالات اللہ کے حکم کے تابع ہیں؛ بدشگونی لینا توکل کے خلاف اور شرکیہ وہم ہے۔',
          en: 'No. Authentic Hadith abolish evil omens (Tiyarah). All days and events operate solely by Allah’s will, so treating dates, birds, or astrological signs as causes of luck contradicts faith.',
        },
        reference: 'Sahih al-Bukhari 5754',
      },
      {
        id: 'tawheed-q5',
        question: {
          ur: 'اگر کسی سے ماضی میں شرک ہو گیا ہو اور اب وہ سچی توبہ کر لے تو کیا معافی ممکن ہے؟',
          en: 'Can a person who committed Shirk in the past be forgiven if they repent before death?',
        },
        answer: {
          ur: 'جی ہاں! موت سے پہلے اگر بندہ خالص دل سے شرک چھوڑ کر توحید پر آ جائے اور توبہ کر لے تو اللہ تمام پچھلے گناہ بخش دیتا ہے، جیسا کہ سورۃ الزمر 53 میں بیان ہے۔ آیت 4:48 میں عدمِ معافی کی وعید اس شخص کے لیے ہے جو شرک کی حالت میں بغیر توبہ مر جائے۔',
          en: 'Yes! Sincere repentance before death erases every prior sin, including past Shirk, as affirmed in Qur’an 39:53. The warning in 4:48 applies to dying upon Shirk unrepentant.',
        },
        reference: 'Qur’an 39:53 & 25:70',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'یہ سمجھنا کہ صرف کلمہ پڑھ لینا کافی ہے چاہے دعائیں اور نذر و نیاز قبروں پر جاری رہیں۔',
          en: 'Assuming merely reciting the Shahadah is enough while continuing vows or prayers at shrines.',
        },
        correction: {
          ur: 'کلمہ “لا الٰہ الا اللہ” کی پہلی شرط ہی تمام معبودانِ باطلہ اور غیر اللہ کی پکار سے براءت اور صرف اللہ پر بھروسہ ہے۔',
          en: 'The Shahadah demands active rejection of directing worship or unseen supplications to anyone besides Allah.',
        },
        reference: 'Qur’an 2:256',
      },
      {
        mistake: {
          ur: 'مذہبی معاملات میں غیر اللہ کی قسم کھانا (مثلاً اولاد، ماں باپ یا سر کی قسم)۔',
          en: 'Swearing oaths by parents, children, saints, or one’s head.',
        },
        correction: {
          ur: 'حدیث میں غیر اللہ کی قسم کو شرک سے تعبیر کیا گیا ہے؛ مسلمان صرف اللہ کی قسم کھائے یا خاموش رہے۔',
          en: 'Authentic Hadith forbid swearing by anyone other than Allah; swear only by Allah or remain silent.',
        },
        reference: 'Sahih al-Bukhari 6646',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'تکفیر سے اجتناب', en: 'Caution Against Takfir of Individuals' },
        body: {
          ur: 'کسی عمل کے شرکیہ یا غلط ہونے کو دلائل سے بیان کرنا علم کا تقاضا ہے، لیکن کسی معین فرد یا کلمہ گو مسلمان پر کفر یا مشرک کا فتویٰ لگانا عام لوگوں کا کام نہیں۔ اصلاح محبت، حکمت اور قرآن و سنت کی دلیل سے کی جانی چاہیے۔',
          en: 'While explaining that an act contradicts Tawheed is essential education, pronouncing Takfir (declaring specific individuals disbelievers) is strictly restricted to qualified judicial scholarship after removing ignorance.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Tawheed aur Shirk ki haqeeqat',
      'Tawheed, Shirk & Core Islamic Beliefs — Research Lectures',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 16. SUNNAT & BIDAT
  {
    id: 'sunnat-aur-bidat-ka-farq',
    categoryId: 'aqeedah-islamic-beliefs',
    subcategoryId: 'shirk-tawakkul-clarifications',
    title: {
      ur: 'توکل، رزق و تقدیر، اتباعِ سنت اور عقائد کی عام غلط فہمیاں',
      en: 'Tawakkul, Rizq, Following Sunnah & Clarifying Common Belief Misconceptions',
    },
    shortSubtitle: {
      ur: 'نبی ﷺ کی سنت کی پیروی، دین میں نئے اضافوں (بدعت) کی پہچان اور صحیح توکل',
      en: 'Adhering to prophetic Sunnah, understanding religious innovations (Bid’ah) & true reliance on Allah',
    },
    briefIntro: {
      ur: 'دینِ اسلام کی تکمیل قرآنِ مجید میں حجۃ الوداع کے موقع پر ہو چکی ہے اور اللہ کی محبت پانے کا واحد راستہ نبی کریم ﷺ کی سنت کی پیروی ہے۔ اسی طرح دنیوی اسباب اختیار کرنے کے ساتھ نتیجہ اللہ پر چھوڑنا صحیح توکل کہلاتا ہے۔ اس مضمون میں سنت اور بدعت کا اصولی فرق، دنیاوی ایجادات اور دینی بدعات کی تمیز، اور رزق و تقدیر کے متعلق عام غلط فہمیوں کا ازالہ کیا گیا ہے۔',
      en: 'Islam was perfected during the Prophet’s ﷺ lifetime, making faithful adherence to his Sunnah the sole path to Allah’s love. Simultaneously, Tawakkul balances practical human effort with deep reliance on Allah’s decree. This article clarifies Sunnah versus religious innovation (Bid’ah), distinguishes worldly inventions from religious additions, and corrects misconceptions about Rizq and Qadr.',
    },
    explanationSections: [
      {
        id: 'sunnah-vs-bidah-principle',
        heading: {
          ur: 'سنتِ نبوی ﷺ اور بدعت (دینی اضافے) کا اصولی فرق',
          en: 'Prophetic Sunnah vs Religious Innovation (Bid’ah)',
        },
        body: {
          ur: 'سنت سے مراد وہ عقائد، عبادات اور طریقے ہیں جو نبی کریم ﷺ سے قول، فعل یا تقریر (موافقت) کے ذریعے ثابت ہوں۔ اس کے برعکس “بدعت” سے مراد ہر وہ نیا عمل یا رسم ہے جسے ثواب یا دین کا حصہ سمجھ کر ایجاد کیا جائے جبکہ عہدِ نبوی اور صحابہ کرامؓ کے دور میں اس کی کوئی شرعی اصل موجود نہ تھی۔',
          en: 'Sunnah comprises beliefs and acts of worship authentically established from Prophet Muhammad ﷺ. By contrast, Bid’ah in religion refers to newly invented rituals, fixed dates, or beliefs introduced as acts of worship without proof in the Qur’an or authentic Sunnah—despite the Prophet’s warning that every religious innovation is misguidance.',
        },
        bullets: [
          {
            ur: 'دنیاوی ترقی اور سہولیات (مثلاً لاؤڈ اسپیکر، ہوائی جہاز، موبائل ایپس، قرآن کی پرنٹنگ) بدعت نہیں بلکہ مباح ذرائع ہیں، کیونکہ انہیں عبادت کی شکل نہیں بلکہ خدمت و تبلیغ کا ذریعہ بنایا جاتا ہے۔',
            en: 'Worldly technology and administrative tools (printing presses, loudspeakers, digital Quran apps, classrooms) are NOT Bid’ah; they are permissible tools serving established worship, not new rituals.',
          },
          {
            ur: 'کسی بھی عبادت کے مقبول ہونے کی دو شرائط ہیں: (۱) اخلاص یعنی صرف اللہ کے لیے ہو، اور (۲) سنتِ رسول ﷺ کے مطابق ہو۔',
            en: 'Worship requires two conditions for acceptance: sincere intention for Allah alone (Ikhlas) and conformity to the prophetic Sunnah (Mutaba’ah).',
          },
        ],
      },
      {
        id: 'tawakkul-rizq-qadr',
        heading: {
          ur: 'توکل، رزق اور تقدیر کی درست تفہیم',
          en: 'Balanced Understanding of Tawakkul, Rizq & Qadr',
        },
        body: {
          ur: 'بعض لوگ تقدیر یا توکل کا یہ غلط مطلب لیتے ہیں کہ محنت، علاج یا احتیاط چھوڑ کر بیٹھ جائیں۔ حالانکہ نبی کریم ﷺ نے سائل کو فرمایا: “پہلے اونٹ باندھو پھر اللہ پر توکل کرو”۔ اسباب اختیار کرنا سنت ہے اور اسباب پر بھروسے کے بجائے نتیجے کی امید اللہ سے لگانا توکل ہے۔',
          en: 'True Tawakkul never means abandoning effort, planning, or medical treatment. The Prophet ﷺ instructed a Bedouin to tie his camel first and then rely upon Allah. Taking lawful means is part of obedience, while trusting Allah alone with the outcome is Tawakkul.',
        },
        bullets: [
          {
            ur: 'تقدیر کا مطلب یہ نہیں کہ انسان مجبورِ محض ہے؛ اللہ نے انسان کو ارادہ اور اختیار دیا ہے جس کی بنیاد پر نیکی یا برائی کی جزا و سزا ہوگی۔',
            en: 'Belief in Qadr does not strip away human free will or moral responsibility; Allah holds us accountable for our deliberate choices.',
          },
          {
            ur: 'حلال رزق کی تلاش عبادت ہے اور برکت رزق کی کثرت سے زیادہ حلال کمائی اور قناعت میں ہوتی ہے۔',
            en: 'Seeking lawful sustenance is praised in Islam; true blessing (Barakah) lies in purity of income and contentment.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'ہر دینی عمل سے پہلے دلیل پوچھنے کی عادت', en: 'Verify Worship Practices Before Adopting Them' },
        detail: {
          ur: 'کسی بھی نئی رسم یا عبادت کو اپنانے سے پہلے اطمینان کریں کہ آیا قرآن یا صحیح حدیث میں اس کی سند موجود ہے یا نہیں۔',
          en: 'Before treating any newly heard ritual as virtuous worship, verify whether it has clear basis in the Qur’an or authentic Hadith.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'مسنون اعمال کو زندہ کریں', en: 'Revive Clear, Authentic Sunnah Acts' },
        detail: {
          ur: 'پانچوں نمازوں کی سنن، صبح و شام کے مسنون اذکار، سلام میں پہل اور والدین کی خدمت جیسی واضح سنتوں پر استقامت اختیار کریں۔',
          en: 'Focus energy on undisputed, abundantly rewarded Sunnahs—regular prayers, daily Adhkar, honesty, and honoring parents.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'اسباب کے ساتھ توکل', en: 'Combine Effort With Reliance on Allah' },
        detail: {
          ur: 'رزق، صحت اور امتحان کے لیے پوری محنت کریں، اور پھر نتیجہ اللہ کی رضا اور تقدیر کے سپرد کر کے مطمئن رہیں۔',
          en: 'Exert your best lawful effort in work, health, and studies, then entrust the final outcome peacefully to Allah.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        3,
        31,
        'کہہ دیجیے: اگر تم اللہ سے محبت کرتے ہو تو میری پیروی کرو، اللہ تم سے محبت کرے گا اور تمہارے گناہ بخش دے گا۔',
        'Say, “If you should love Allah, then follow me, [so] Allah will love you and forgive you your sins.”',
        {
          ur: 'اللہ کی محبت اور مغفرت کا معیار رسول اللہ ﷺ کی خالص اتباع قرار دیا گیا ہے۔',
          en: 'Demonstrates that loving Allah is proven specifically through following the example of Prophet Muhammad ﷺ.',
        }
      ),
      quranRef(
        59,
        7,
        'اور رسول جو کچھ تمہیں دیں وہ لے لو اور جس سے تمہیں روکیں اس سے رک جاؤ۔',
        'And whatever the Messenger has given you - take; and what he has forbidden you - refrain from.',
        {
          ur: 'نبی ﷺ کی سنت کو تشریعی حجت تسلیم کرنے کا صریح قرآنی اصول۔',
          en: 'Establishes the binding legislative authority of prophetic instruction and prohibition.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-2697', {
        ur: 'اصولِ ردِ بدعت کی بنیادی حدیث: دین میں جو نیا کام ایجاد کیا جائے جس کی شرعی بنیاد نہ ہو وہ مردود ہے۔',
        en: 'Foundational principle rejecting religious innovations lacking authentic scriptural basis.',
      }),
      hadithRef('bukhari-5066', {
        ur: 'نبی ﷺ نے فرمایا: جس نے میری سنت سے بے رغبتی کی اس کا مجھ سے کوئی تعلق نہیں—یعنی دین میں اعتدال اور سنت کی پیروی ضروری ہے۔',
        en: 'Warns against turning away from the balanced prophetic way, highlighting moderation in worship.',
      }),
    ],
    faqs: [
      {
        id: 'sunnah-q1',
        question: {
          ur: 'کیا ہر نیا کام بدعت ہے، جیسے موبائل پر قرآن پڑھنا یا مسجد میں اے سی لگانا؟',
          en: 'Is every modern invention like reading Qur’an on a phone or mosque AC a Bid’ah?',
        },
        answer: {
          ur: 'ہرگز نہیں۔ لغوی معنی میں ہر نئی چیز کو جدید کہا جاتا ہے، مگر شرعی اصطلاح میں مذموم بدعت صرف وہ ہے جسے بطورِ ثواب یا دینی عبادت نیا ایجاد کیا جائے۔ ٹیکنالوجی، کتابوں کی اشاعت، مدارس کا نصاب اور سفری سہولیات دنیاوی انتظامات (مصلحتِ مرسلہ) ہیں، عبادت کی ایجاد نہیں۔',
          en: 'No. In Sharia terminology, blameworthy Bid’ah only applies to newly invented beliefs or rituals presented as acts of worship without proof. Modern tools, apps, schools, and conveniences are worldly facilitators, not invented worship.',
        },
        reference: 'Sahih al-Bukhari 2697 (Principles of Bid’ah)',
      },
      {
        id: 'sunnah-q2',
        question: {
          ur: 'کیا ثواب کی نیت سے کوئی نیا وظیفہ یا خاص دن کی رسم منانا جائز ہے؟',
          en: 'Is it permissible to invent a new group ritual or special day with good intentions?',
        },
        answer: {
          ur: 'نیک نیت کسی غیر مسنون عمل کو سنت یا عبادت نہیں بنا سکتی۔ صحابہ کرامؓ نے فرمایا کہ ہر بدعت گمراہی ہے چاہے لوگ اسے اچھا سمجھیں۔ ہمیں ان اذکار و عبادات پر اکتفا کرنا چاہیے جو اللہ اور اس کے رسول ﷺ نے مقرر فرما دی ہیں۔',
          en: 'Sincere intention cannot validate an unprescribed ritual. Authentic narrations from the Companions stress following existing prophetic practices rather than adding new ceremonies.',
        },
        reference: 'Sahih Muslim / Sahih al-Bukhari 2697',
      },
      {
        id: 'sunnah-q3',
        question: {
          ur: 'اگر تقدیر پہلے سے لکھی جا چکی ہے تو انسان کے عمل اور دعا کا کیا فائدہ؟',
          en: 'If Qadr is already written, what is the role of human action and Dua?',
        },
        answer: {
          ur: 'اللہ کے علم میں پہلے سے سب کچھ محفوظ ہے مگر اللہ نے ہر انسان کو ارادہ و اختیار عطا کیا ہے اور دعا و محنت کو تقدیر کے اچھے فیصلوں کا سبب بنایا ہے۔ کوئی شخص تقدیر کا بہانہ بنا کر نماز یا محنت نہیں چھوڑتا، بلکہ کامیابی کے اسباب اپناتا ہے۔',
          en: 'Allah’s foreknowledge does not compel human sin; Allah also decreed that Dua, effort, and repentance serve as effective causes for blessing and protection.',
        },
        reference: 'Qur’an 76:3 & Sahih Bukhari',
      },
      {
        id: 'sunnah-q4',
        question: {
          ur: 'کیا بیماری کا علاج کرانا توکل کے خلاف ہے؟',
          en: 'Does seeking medical treatment contradict Tawakkul (reliance on Allah)?',
        },
        answer: {
          ur: 'بالکل نہیں! نبی کریم ﷺ نے خود فرمایا: “اللہ کے بندو! علاج کراؤ، کیونکہ اللہ نے کوئی ایسی بیماری نہیں اتاری جس کی دوا نہ بنائی ہو۔” شفا اللہ سے مانگتے ہوئے دوا لینا عین سنت ہے۔',
          en: 'Not at all. The Prophet ﷺ explicitly encouraged seeking medical treatment while remembering that ultimate healing comes from Allah alone.',
        },
        reference: 'Sunan Abi Dawud 3855 (Sahih)',
      },
      {
        id: 'sunnah-q5',
        question: {
          ur: 'سنتِ موکدہ، سنتِ غیر موکدہ اور مستحب میں کیا فرق ہے؟',
          en: 'What is the difference between Sunnah Mu’akkadah, Ghair Mu’akkadah, and Mustahab?',
        },
        answer: {
          ur: 'سنتِ موکدہ وہ ہے جس پر نبی ﷺ نے ہمیشگی فرمائی (جیسے فجر کی دو سنتیں یا جماعت کی نماز) اور بلا عذر ترک کرنا ناپسندیدہ ہے۔ سنتِ غیر موکدہ یا مستحب وہ ہے جو آپ ﷺ نے کبھی کی اور کبھی ترک فرمائی، اس پر عمل کرنے میں بڑا اجر ہے اور چھوڑنے پر گناہ نہیں۔',
          en: 'Sunnah Mu’akkadah refers to emphasized regular practices of the Prophet ﷺ whose habitual neglect is blameworthy, while Ghair Mu’akkadah/Mustahab are recommended virtuous acts rewarded when done without sin if omitted.',
        },
        reference: 'Classical Usul al-Fiqh',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'اختلافی فقہی اجتہادات (مثلاً آمین یا رفع الیدین) کو فوراً “بدعت” یا “گمراہی” قرار دے دینا۔',
          en: 'Labeling legitimate classical juristic differences (like Amin or Raf al-Yadayn) as Bid’ah.',
        },
        correction: {
          ur: 'جو مسائل صحابہؓ اور ائمہ اربعہؒ کے ہاں حدیث کی تشریح کے اختلاف پر مبنی ہوں وہ فقہی اجتہادات ہیں، بدعت نہیں۔',
          en: 'Issues rooted in differing interpretations of authentic narrations among classical jurists are valid Ikhtilaf, not Bid’ah.',
        },
        reference: 'Scholarly Consensus on Fiqh Ikhtilaf',
      },
      {
        mistake: {
          ur: 'کمزور یا من گھڑت روایات کی بنیاد پر فضائل اور عبادات گھڑ لینا۔',
          en: 'Adopting special worship nights or formulas based on fabricated narrations.',
        },
        correction: {
          ur: 'فضائل اور احکام صرف قرآن اور صحیح/حسن درجہ کی احادیث سے ثابت ہونے چاہئیں۔',
          en: 'Rulings and worship routines should rest solely on verified Qur’an and authenticated Hadith.',
        },
        reference: 'Sahih Muslim Introduction',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'محبتِ رسول ﷺ اور ادب کا تقاضا', en: 'Wisdom in Calling Towards the Sunnah' },
        body: {
          ur: 'اصلاحِ عقیدہ و سنت کا کام تضحیک یا جھگڑے سے نہیں بلکہ قرآن کے اصولِ حکمت و موعظتِ حسنہ (16:125) کے ساتھ انجام دینا چاہیے تاکہ دل جڑیں اور حق واضح ہو۔',
          en: 'Encouraging pure Sunnah must always follow Qur’an 16:125—wisdom, gentle preaching, and mutual respect without harshness or division.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Sunnat aur Bidat ka farq',
      'Sunnah vs Bid’ah, Tawakkul & Destiny — Lecture Series',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 17. NIKAH
  {
    id: 'nikah-ke-arkan-haq-mehr',
    categoryId: 'nikah-talaq-khandan',
    subcategoryId: 'nikah',
    title: {
      ur: 'نکاح کی شرائط، مسنون طریقہ، ولی، گواہ، حق مہر اور ولیمہ',
      en: 'Conditions of Nikah, Sunnah Method, Wali, Witnesses, Mahr & Walimah',
    },
    shortSubtitle: {
      ur: 'اسلام میں نکاح کی اہمیت، ایجاب و قبول، ولی کی رضامندی، حق مہر کا حق اور غیر شرعی رسوم کا خاتمہ',
      en: 'Prophetic marriage contract: consent, Wali, witnesses, obligatory Mahr, Walimah & simplifying weddings',
    },
    briefIntro: {
      ur: 'نکاح اسلام میں ایک مقدس معاہدہ (میثاقِ غلیظ)، سنتِ نبوی اور پاکیزہ خاندانی نظام کی بنیاد ہے۔ اسلام نے نکاح کو انتہائی آسان اور سادہ رکھا ہے تاکہ معاشرہ حرام اور بے راہ روی سے محفوظ رہے۔ اس مضمون میں نکاح کے ارکان و شرائط، دلہا دلہن کی رضامندی، ولی اور دو گواہوں کی حیثیت، حق مہر کی فرضیت اور ولیمہ کے مسنون احکام بیان کیے گئے ہیں۔',
      en: 'Nikah in Islam is a sacred covenant, prophetic Sunnah, and the cornerstone of a peaceful family life. Islam intentionally kept marriage simple and accessible so society remains protected from sin and hardship. This guide covers the essential conditions, mutual consent, roles of the Wali and witnesses, the woman’s obligatory Mahr, and the Sunnah Walimah.',
    },
    explanationSections: [
      {
        id: 'nikah-arkan-conditions',
        heading: {
          ur: 'نکاح کے ارکان اور صحیح ہونے کی بنیادی شرائط',
          en: 'Essential Pillars & Validity Conditions of Nikah',
        },
        body: {
          ur: 'نکاح محض ایک سماجی تقریب نہیں بلکہ باہمی ایجاب و قبول پر مبنی شرعی عقد ہے۔ نکاح کے صحیح ہونے کے لیے ضروری ہے کہ فریقین کے درمیان شرعی رکاوٹ (جیسے محرم رشتہ یا عدت کا باقی رہنا) نہ ہو اور شرعی شرائط پوری کی جائیں۔',
          en: 'Nikah is a binding religious and legal contract founded on clear offer and acceptance (Ijab & Qabul). No impediment—such as prohibited blood/foster kinship or an ongoing Iddat period—may exist between the bride and groom.',
        },
        bullets: [
          {
            ur: 'لڑکی اور لڑکے کی آزادانہ رضامندی: زبردستی یا دباؤ سے نکاح جائز نہیں؛ کنواری لڑکی سے بھی اجازت لینا واجب ہے (صحیح بخاری)۔',
            en: 'Free Mutual Consent: Forced marriage is strictly invalid/prohibited; the bride’s genuine consent must be obtained.',
          },
          {
            ur: 'ایجاب و قبول: ایک ہی مجلس میں واضح الفاظ میں نکاح کی پیشکش اور قبولیت۔',
            en: 'Offer & Acceptance: Clear spoken offer and acceptance during the same gathering.',
          },
          {
            ur: 'دو عاقل و بالغ گواہ: کم از کم دو معتبر گواہوں کی موجودگی تاکہ نکاح کا اعلان اور ثبوت رہے۔',
            en: 'Two Competent Witnesses: At least two trustworthy witnesses attending the contract.',
          },
          {
            ur: 'ولی کی اجازت: جمہور فقہاء (مالکی، شافعی، حنبلی و اہلِ حدیث) کے نزدیک صحیح حدیث (لا نکاح الا بولی) کی روشنی میں ولی کی اجازت شرط ہے؛ جبکہ فقہِ حنفی میں عاقل بالغ عورت کا نکاح اگر کفو سے باہر یا کم مہر پر ہو تو ولی کو اعتراض کا حق حاصل ہوتا ہے۔ عملی طور پر خاندان اور ولی کی شمولیت و رضامندی کے ساتھ نکاح سب کے اتفاق سے محفوظ تر ہے۔',
            en: 'Role of the Wali: Based on the Hadith “There is no marriage except with a Wali,” the majority require the guardian’s consent (while Hanafi fiqh permits an adult woman to contract though granting the Wali legal objection rights in incompatible matches). Involving the Wali ensures consensus.',
          },
        ],
      },
      {
        id: 'mahr-walimah-simplicity',
        heading: {
          ur: 'حق مہر کی ادائیگی، ولیمہ اور غیر شرعی رسوم سے بچاؤ',
          en: 'Obligatory Mahr, Walimah & Simplicity in Weddings',
        },
        body: {
          ur: 'حق مہر اللہ تعالیٰ کی طرف سے مقرر کردہ دلہن کا خالص مالی حق ہے جو نکاح کے نتیجے میں شوہر پر واجب ہوتا ہے۔ اسی طرح نکاح کے بعد حسبِ استطاعت ولیمہ کی دعوت مسنون ہے، جبکہ جہیز کا مطالبہ، بھاری قرض لے کر نمود و نمائش اور اختلاط پر مبنی فضول رسوم اسلام کی روح کے خلاف ہیں۔',
          en: 'Mahr is a mandatory gift solely owned by the bride—neither her parents nor groom may seize it unfairly. Following consummation, hosting a modest Walimah according to one’s means is Sunnah, whereas demanding dowry from the bride’s family or taking interest-bearing loans for lavish display contradicts Islamic simplicity.',
        },
        bullets: [
          {
            ur: 'مہرِ معجل (فوری ادا کردہ) یا مہرِ مؤجل (متعین وقت پر واجب الادا) دونوں جائز ہیں، مگر مہر کو محض کاغذی کارروائی نہ بنایا جائے بلکہ دل سے ادا کرنے کی نیت اور استطاعت کے مطابق رکھا جائے۔',
            en: 'Mahr can be prompt or deferred by agreement, provided the husband genuinely intends to fulfill it—never treating it as an empty paper formality.',
          },
          {
            ur: 'ولیّمہ میں غریبوں کو خاص طور پر مدعو کرنا چاہیے؛ نبی ﷺ نے فرمایا کہ بدترین ولیمہ وہ ہے جس میں صرف امیروں کو بلایا جائے اور مسکینوں کو نظرانداز کیا جائے۔',
            en: 'Invite the needy alongside relatives to the Walimah; authentic Hadith censure wedding feasts that exclude the poor.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'شریکِ حیات کا انتخاب اور استخارہ', en: 'Choose With Character & Seek Allah’s Guidance' },
        detail: {
          ur: 'رشتہ طے کرتے وقت دین داری، اخلاق اور کردار کو مال و جمال پر ترجیح دیں اور دونوں فریقین کی واضح رضامندی یقینی بنائیں۔',
          en: 'Prioritize faith and moral character when evaluating proposals, ensure transparent truthfulness, and pray Istikhara.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'نکاح کا مسنون عقد اور خطبہ', en: 'Conduct Simple Contract With Sermons & Consent' },
        detail: {
          ur: 'حق مہر متعین کر کے ولی اور دو گواہوں کی موجودگی میں خطبہِ مسنونہ کے بعد ایجاب و قبول کریں اور حکومتِ وقت کے قوانین کے مطابق نکاح نامہ رجسٹر کروائیں۔',
          en: 'Fix a fair Mahr, complete the offer/acceptance before the Wali and two witnesses with the Sunnah sermon, and officially register the marriage.',
        },
        arabicDuaOrPhrase: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      },
      {
        stepNumber: 3,
        title: { ur: 'سادہ ولیمہ اور رخصتی', en: 'Host a Modest Sunnah Walimah' },
        detail: {
          ur: 'اسراف، میوزک، آتش بازی اور غیر محرم اختلاط سے بچتے ہوئے استطاعت کے مطابق ولیمہ کریں اور غریبوں کا حصہ رکھیں۔',
          en: 'Celebrate within your means without extravagance or immodesty, inviting neighbors, family, and the poor.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        30,
        21,
        'اور اس کی نشانیوں میں سے یہ ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت پیدا کر دی۔',
        'And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.',
        {
          ur: 'نکاح کا بنیادی مقصد میاں بیوی کے درمیان سکون، مودت (محبت) اور رحمت کا قیام ہے۔',
          en: 'Captures the divine purpose of marriage: tranquility, mutual affection, and lasting mercy.',
        }
      ),
      quranRef(
        4,
        4,
        'اور عورتوں کو ان کے مہر خوش دلی سے ادا کر دو، ہاں اگر وہ خود اپنی خوشی سے اس میں سے کچھ معاف کر دیں تو اسے خوشگواری سے کھا لو۔',
        'And give the women [upon marriage] their [bridal] gifts graciously. But if they give up willingly to you anything of it, then take it in satisfaction and ease.',
        {
          ur: 'حق مہر کو عورت کا لازمی اور ذاتی مالی حق قرار دینے کی واضح قرآنی دلیل۔',
          en: 'Commands husbands to give Mahr willingly as the wife’s personal financial right.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5066', {
        ur: 'نبی کریم ﷺ نے نوجوانوں کو ترغیب دی کہ جو استطاعت رکھتے ہوں وہ نکاح کریں کیونکہ یہ نگاہ اور شرمگاہ کی حفاظت کا بہترین ذریعہ ہے۔',
        en: 'Prophetic encouragement for capable youth to marry for chastity and moral protection.',
      }),
      hadithRef('tirmidhi-1101', {
        ur: 'ولی کی موجودگی اور سرپرستی کی اہمیت بیان کرنے والی صحیح حدیث: “ولی کے بغیر نکاح نہیں۔”',
        en: 'Highlights the vital protective role of the bride’s guardian (Wali) in contracting marriage.',
      }),
    ],
    faqs: [
      {
        id: 'nikah-q1',
        question: {
          ur: 'کیا والدین کی مرضی کے بغیر خفیہ یا کورٹ میرج شرعاً درست ہے؟',
          en: 'Is a secret marriage or court marriage without the Wali valid in Islam?',
        },
        answer: {
          ur: 'جمہور ائمہ (شافعی، مالکی، حنبلی و اہلِ حدیث) کے نزدیک صحیح حدیث (لا نکاح الا بولی — ترمذی 1101) کی بنیاد پر ولی کی اجازت کے بغیر نکاح باطل ہے۔ فقہِ حنفی میں بالغہ کے نکاح کی گنجائش کے باوجود خفیہ نکاح کو سخت ناپسند کیا گیا اور غیر کفو پر ولی کو فسخ کا حق دیا گیا۔ اس لیے والدین کو راضی کر کے اعلانیہ نکاح کرنا ہی محفوظ اور سنت ہے۔',
          en: 'According to the majority of scholars citing “There is no marriage except with a Wali” (Tirmidhi 1101), a marriage contracted without the guardian’s consent is invalid. Even where permitted technically in Hanafi law, secret marriage harms families and carries serious risks.',
        },
        reference: 'Jami at-Tirmidhi 1101',
      },
      {
        id: 'nikah-q2',
        question: {
          ur: 'حق مہر کی کم سے کم یا زیادہ سے زیادہ مقدار کیا ہے؟',
          en: 'Is there a fixed minimum or maximum amount for Mahr?',
        },
        answer: {
          ur: 'قرآنِ مجید میں کوئی زیادہ سے زیادہ حد مقرر نہیں (البتہ اعتدال اور آسانی افضل ہے)۔ کم سے کم مقدار کے بارے میں حنفی فقہاء دس درہم (تقریباً 30.6 گرام چاندی) جبکہ دیگر فقہاء ہر مالدار قیمت رکھنے والی چیز (حتیٰ کہ لوہے کی انگوٹھی یا تعلیمِ قرآن) کو جائز قرار دیتے ہیں۔',
          en: 'No maximum limit exists in the Qur’an, though modest, payable Mahr is best. Hanafis set a minimum around 10 dirhams (~30.6g silver), whereas other jurists allow any agreed item or service of real value.',
        },
        reference: 'Qur’an 4:4 & Sahih Bukhari 5121',
      },
      {
        id: 'nikah-q3',
        question: {
          ur: 'کیا آن لائن (ویڈیو کال یا فون پر) نکاح جائز ہو سکتا ہے؟',
          en: 'Can an online Nikah via video call be valid?',
        },
        answer: {
          ur: 'اس میں اہلِ علم کے درمیان احتیاط پائی جاتی ہے۔ اگر ایک فریق دور ہو تو بہتر اور متفقہ طریقہ یہ ہے کہ وہ تحریری یا مصدقہ وکیل مقرر کرے جو گواہوں اور ولی کی موجودگی میں مجلسِ نکاح میں اس کی طرف سے ایجاب یا قبول کرے، تاکہ آواز، شناخت یا دھوکے کا کوئی شبہ باقی نہ رہے۔',
          en: 'Scholars advise caution with pure video links due to identity and witness verification concerns. The safest, universally accepted approach is appointing an authorized proxy (Wakil) present physically with the witnesses and Wali.',
        },
        reference: 'Contemporary Fiqh Assemblies',
      },
      {
        id: 'nikah-q4',
        question: {
          ur: 'لڑکی کے والدین پر جہیز دینا شرعاً فرض ہے یا رسم؟',
          en: 'Is giving a dowry (Jahez) from the bride’s parents required in Islam?',
        },
        answer: {
          ur: 'جہیز کا مطالبہ یا دباؤ اسلام میں بالکل ثابت نہیں بلکہ ایک ظالمانہ سماجی رسم ہے جس سے غریب والدین مقروض ہو جاتے ہیں۔ شریعت نے مالی ذمہ داری (مہر اور نان نفقہ) مرد پر رکھی ہے، عورت کے گھر والوں پر نہیں۔',
          en: 'Demanding dowry has zero Islamic basis and violates dignity. Financial responsibility in marriage (Mahr and housing/maintenance) rests solely on the husband, not the bride’s family.',
        },
        reference: 'Qur’an 4:34 & 4:4',
      },
      {
        id: 'nikah-q5',
        question: {
          ur: 'کیا نکاح پڑھوانے کے لیے مولوی یا امامِ مسجد کا ہونا شرط ہے؟',
          en: 'Does an Imam or Qazi have to officiate the Nikah?',
        },
        answer: {
          ur: 'شرعی طور پر نکاح دو گواہوں اور ولی کی موجودگی میں ایجاب و قبول سے منعقد ہو جاتا ہے، تاہم کسی عالم یا رجسٹرڈ نکاح خواں کی موجودگی خطبہِ مسنونہ پڑھنے، شرائطِ شرعیہ کی جانچ اور قانونی دستاویزات مکمل کرنے کے لیے بہتر ہوتی ہے۔',
          en: 'Religiously, any qualified person—even the Wali himself—can lead the Nikah sermon and contract, though an authorized marriage registrar helps fulfill legal documentation properly.',
        },
        reference: 'Fiqh al-Sunnah / Nikah Contract Rules',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'بیٹی سے پوچھے بغیر بچپن یا زبردستی نکاح طے کر دینا اور انکار پر اسے نافرمانی سمجھنا۔',
          en: 'Forcing a daughter into marriage without consent and calling refusal disobedience.',
        },
        correction: {
          ur: 'نبی ﷺ نے بغیر اجازت کیا گیا نکاح متاثرہ عورت کے کہنے پر فسخ فرمایا۔ والدین مشورہ دیں مگر جبر نہ کریں۔',
          en: 'The Prophet ﷺ annulled marriages contracted without the woman’s consent. Parents advise lovingly without coercion.',
        },
        reference: 'Sahih al-Bukhari 5138',
      },
      {
        mistake: {
          ur: 'حق مہر محض نمائشی لاکھوں روپے لکھنا مگر کبھی ادا کرنے کا ارادہ نہ رکھنا۔',
          en: 'Writing huge symbolic Mahr figures with no real intention of ever paying.',
        },
        correction: {
          ur: 'نیت نہ ہونے سے بندہ گنہگار اور حق تلفی کا مرتکب ہوتا ہے؛ مہر استطاعت کے مطابق اور سچی نیت سے مقرر کریں۔',
          en: 'Intending never to pay Mahr violates a Quranic obligation; agree on an honest amount you intend to pay.',
        },
        reference: 'Qur’an 4:4',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'ولی اور کفو کے معاملے میں مشاورت', en: 'Parental Guidance vs Individual Choice' },
        body: {
          ur: 'نکاح دو خاندانوں کا رشتہ ہوتا ہے۔ جہاں ولی کو بیٹی پر زبردستی کا حق نہیں وہیں اولاد کو بھی والدین کے تجربے اور عزت کا پورا خیال رکھتے ہوئے باہمی مشورے سے فیصلہ کرنا چاہیے۔',
          en: 'Because marriage joins families, guardians must never coerce daughters, and children should earnestly seek parental blessing and counsel.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Nikah ke ahkam haq mehr wali',
      'Nikah Rules, Wali, Witnesses & Mahr — Verified Discussions',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 18. TALAQ, KHULA & IDDAT
  {
    id: 'talaq-khula-aur-iddat-ke-ahkam',
    categoryId: 'nikah-talaq-khandan',
    subcategoryId: 'talaq-khula',
    title: {
      ur: 'طلاق کا قرآنی تصور، ایک و تین طلاق، رجوع، خلع اور عدت کے احکام',
      en: 'Quranic Divorce (Talaq), Triple Talaq, Ruju, Khula, Iddat & Child Rights',
    },
    shortSubtitle: {
      ur: 'صلح کی کوششیں، طلاقِ مسنون، عدت میں رجوع کا حق، خلع کا طریقہ اور بچوں کا نفقہ',
      en: 'Reconciliation first, Sunnah divorce timing, revoking during Iddat, wife-initiated Khula & child maintenance',
    },
    briefIntro: {
      ur: 'اسلام نے خاندان کے تحفظ کو غیر معمولی اہمیت دی ہے اور اختلافات کی صورت میں پہلے افہام و تفہیم اور خاندانی ثالثی (حکم) کا حکم دیا ہے۔ جب نباہ بالکل ناممکن ہو جائے تو طلاق یا خلع کو ایک منظم اور باوقار قرآنی ضابطے کے تحت رکھا گیا ہے تاکہ ظلم و جلد بازی سے بچا جا سکے۔ اس مضمون میں طلاقِ مسنون، ایک مجلس میں تین طلاق کے فقہی موقف، رجوع، خلع، عدت اور بچوں کے حقوق بیان کیے گئے ہیں۔',
      en: 'Islam strongly safeguards marital stability through dialogue and family arbitration before separation is ever considered. When reconciliation genuinely fails, Talaq and Khula are governed by structured Quranic regulations that discourage impulsive anger and protect both spouses and children. This guide covers Sunnah divorce, scholarly views on triple Talaq, Ruju, Khula, waiting periods (Iddat), and children’s rights.',
    },
    explanationSections: [
      {
        id: 'quranic-talaq-process',
        heading: {
          ur: 'طلاق کا مسنون و قرآنی طریقہ اور جلد بازی سے بچاؤ',
          en: 'The Sunnah Divorce Procedure & Avoiding Impulsive Harm',
        },
        body: {
          ur: 'قرآنِ مجید (سورۃ الطلاق ۱ اور سورۃ البقرہ ۲۲۹) کے مطابق طلاق کا صحیح طریقہ یہ ہے کہ شوہر پاکی کے ان ایام (طہر) میں جن میں مباشرت نہ کی ہو، صرف ایک صریح طلاق دے اور عدت گزرنے دے۔ اس دوران بیوی اپنے شوہر کے گھر ہی میں رہتی ہے (سوائے کھلی بے حیائی کے) تاکہ تین حیض کی عدت کے دوران صلح اور رجوع کا دروازہ کھلا رہے۔',
          en: 'According to Qur’an 2:229 and 65:1, the proper divorce procedure is pronouncing one single clear divorce during a period of purity without prior intimacy, then observing the three-cycle Iddat period while staying in the marital home so hearts may soften and reconcile.',
        },
        bullets: [
          {
            ur: 'ایک یا دو طلاق کے بعد عدت (تقریباً تین ماہواری) کے اندر شوہر کو بیوی سے صلح کر کے رجوع کرنے کا حق حاصل رہتا ہے (بغیر نئے نکاح کے)۔',
            en: 'After a first or second divorce, the husband may revoke it (Ruju) during Iddat without a new marriage contract.',
          },
          {
            ur: 'اگر عدت پوری ہو جائے اور رجوع نہ ہو تو نکاح ختم ہو جاتا ہے، تاہم وہی دونوں چاہیں تو نئے نکاح اور نئے مہر کے ساتھ دوبارہ گھر بسا سکتے ہیں۔',
            en: 'Once Iddat ends without revocation, the divorce becomes final-minor, yet the couple may remarry freely with a fresh Nikah and Mahr.',
          },
          {
            ur: 'تیسری طلاق (دو الگ مرحلوں اور ادوار کے بعد تیسری بار) کے بعد اب بغیر کسی دوسرے شرعی و حقیقی نکاح (نہ کہ طے شدہ حلالہ) کے باہم رجوع ممکن نہیں رہتا۔',
            en: 'Only after a third separate Talaq does the divorce become irrevocable, forbidding remarriage unless the wife sincerely marries another man and that marriage later ends naturally—never via pre-arranged Tahleel.',
          },
        ],
      },
      {
        id: 'triple-talaq-khula-iddat',
        heading: {
          ur: 'ایک مجلس کی تین طلاق، خلع اور عدت کے احکام',
          en: 'Single-Sitting Triple Talaq, Khula & Waiting Periods (Iddat)',
        },
        body: {
          ur: 'ایک ہی مجلس میں اکٹھی تین طلاقیں دینا نبی ﷺ کے طریقے کے خلاف، گناہ اور امت کے لیے فتنہ ہے؛ صحیح بخاری میں سیدنا ابنِ عمرؓ کا واقعہ اور صحیح مسلم کی حدیث اس معاملے میں بنیادی حیثیت رکھتی ہے۔ اسی طرح اگر بیوی شوہر کے ساتھ نباہ نہ کر سکے تو اسلام نے اسے خلع (یا فسخِ نکاح) کا باعزت حق دیا ہے۔',
          en: 'Pronouncing three divorces in one breath violates the Sunnah and causes immense family distress. Likewise, Islam grants wives an honorable exit through Khula or judicial annulment when marital life becomes unbearable.',
        },
        bullets: [
          {
            ur: 'فقہی اختلافِ ثلاثہ (اہم وضاحت): ائمہ اربعہؒ (حنفی، شافعی، مالکی، حنبلی) کا مشہور موقف یہ ہے کہ ایک مجلس کی تین طلاق تین ہی واقع ہو جاتی ہیں (اگرچہ دینے والا گنہگار ہے)؛ جبکہ صحیح مسلم کی حدیث (3673) کی بنیاد پر متعدد محققین، اہلِ حدیث اور عائلی قوانین (جیسے پاکستان و مصر کے عائلی قوانین) اسے ایک رجعی طلاق شمار کرتے ہیں۔ چونکہ یہ حساس معاملہ ہے، عملی صورت میں مفتی یا شرعی عدالت سے رجوع لازم ہے۔',
            en: 'Scholarly Differences on Triple Talaq: The four classical Sunni schools rule that three simultaneous pronouncements count as three (though sinful), whereas scholars citing Sahih Muslim 3673 (including Ibn Taymiyyah and several modern Islamic family codes) count them as one revocable divorce. Never decide personally without consulting qualified scholars.',
          },
          {
            ur: 'خلع: ثابت بن قیسؓ کی زوجہ کے واقعے (صحیح بخاری ۵۲۷۳) کی روشنی میں عورت مہر واپس کر کے (یا باہمی معاہدے / عدالتی فیصلے سے) علیحدگی حاصل کر سکتی ہے، اور خلع کی عدت ایک حیض (یا جمہور کے نزدیک تین حیض احتیاطاً) ہے۔',
            en: 'Khula: Based on Sahih al-Bukhari 5273, a wife seeking release returns her Mahr (unless the husband oppressed her into relinquishing rights) via mutual agreement or court decree.',
          },
          {
            ur: 'عدت کی مدتیں: حیض والی مطلقہ کے لیے ۳ حیض، جسے حیض نہ آتا ہو اس کے لیے ۳ قمری ماہ، حاملہ کے لیے وضعِ حمل (بچے کی پیدائش تک)، اور بیوہ کی عدت ۴ ماہ ۱۰ دن (یا حمل کی صورت میں پیدائش تک) ہے۔ رخصتی سے پہلے طلاق پر کوئی عدت نہیں (33:49)۔',
            en: 'Iddat durations: 3 menstrual cycles for a menstruating divorcee; 3 lunar months if cycles have ceased; until childbirth if pregnant; 4 months 10 days for a widow (or until birth if pregnant); zero Iddat if divorced prior to consummation.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'غصے اور اختلاف میں فوری طلاق سے رکیں', en: 'Seek Arbitration Before Uttering Divorce' },
        detail: {
          ur: 'سورۃ النساء (۴:۳۵) کے مطابق میاں بیوی کے درمیان اختلاف بڑھے تو دونوں خاندانوں سے سمجھدار ثالث مقرر کر کے صلح کی کوشش کریں۔',
          en: 'Appoint wise mediators from both families per Qur’an 4:35 instead of speaking divorce words in emotional anger.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'مقامی مفتی یا دارالافتاء سے مکمل صورتِ حال بیان کریں', en: 'Obtain Qualified Scholarly Verification for Pronounced Words' },
        detail: {
          ur: 'اگر طلاق کے الفاظ ادا ہو چکے ہوں تو الفاظ، نیت، حالتِ غصہ اور طہر یا حیض کی تمام تفصیل سچائی سے مستند عالم یا قاضی کے سامنے پیش کریں۔',
          en: 'If divorce words were spoken, honestly present exact wording, emotional state, and menstrual status to a qualified Mufti or Sharia panel.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'بچوں کے حقوق اور نفقہ پورا کریں', en: 'Uphold Children’s Maintenance & Kindness' },
        detail: {
          ur: 'طلاق کے بعد بھی اولاد کا نفقہ (خرچہ) باپ کے ذمہ فرض ہے اور بچوں کو دوسرے والدین سے ملنے سے روکنا سخت ظلم ہے۔',
          en: 'Even after divorce, the father remains financially responsible for the children’s maintenance, and both parents must allow visitation gently.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        229,
        'طلاق دو بار (رجعی) ہے، پھر یا تو بھلائی کے ساتھ روک لینا ہے یا احسان کے ساتھ رخصت کر دینا ہے۔',
        'Divorce is twice. Then, either keep [her] in an acceptable manner or release [her] with good treatment.',
        {
          ur: 'قرآنِ کریم میں طلاق کو مرحلہ وار رکھا گیا تاکہ صلح اور مراجعت کے مواقع میسر رہیں۔',
          en: 'Sets the two-stage revocable limit preserving reconciliation opportunities and dignity.',
        }
      ),
      quranRef(
        65,
        1,
        'اے نبی! جب تم عورتوں کو طلاق دو تو ان کی عدت کے آغاز پر طلاق دو، اور عدت کا حساب رکھو، اور اللہ سے ڈرو جو تمہارا رب ہے؛ انہیں ان کے گھروں سے نہ نکالو۔',
        'O Prophet, when you [Muslims] divorce women, divorce them for [the commencement of] their waiting period and keep count of the waiting period, and fear Allah, your Lord. Do not turn them out of their [husbands’] houses.',
        {
          ur: 'عدت کے دوران بیوی کا گھر میں رہنا اور عدت کا صحیح حساب رکھنا قرآنی حکم ہے۔',
          en: 'Commands respecting the waiting period calculation and keeping the wife in the marital home during revocable Iddat.',
        }
      ),
      quranRef(
        65,
        4,
        'اور تمہاری عورتوں میں جو حیض سے مایوس ہو چکی ہوں۔۔۔ تو ان کی عدت تین مہینے ہے، اور جنہیں ابھی حیض نہیں آیا (ان کی بھی یہی ہے)، اور حمل والیوں کی عدت یہ ہے کہ وہ اپنا حمل جن لیں۔',
        'And those who no longer expect menstruation among your women - if you doubt, then their period is three months... And for those who are pregnant, their term is until they give birth.',
        {
          ur: 'مختلف حالتوں میں عدت کی واضح قرآنی مدتوں کا بیان۔',
          en: 'Defines the waiting period for non-menstruating and pregnant women clearly.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-talaq-three', {
        ur: 'اس حدیث میں عہدِ نبوی ﷺ اور خلافتِ صدیقیؓ کے دوران ایک مجلس کی تین طلاق کو ایک شمار کیے جانے کا تاریخی و فقہی بیان ہے جس کی روشنی میں اہلِ علم اس مسئلے کی تحقیق کرتے ہیں۔',
        en: 'Key Hadith documenting how three simultaneous pronouncements were treated in early Islam—crucial background to juristic discussions.',
      }),
      hadithRef('bukhari-5273', {
        ur: 'سیدہ جمیلہ بنت ابی سلولؓ کے واقعے سے عورت کے خلع حاصل کرنے کا نبوی طریقہ ثابت ہوتا ہے۔',
        en: 'Establishes the prophetic precedent permitting a wife to seek Khula by returning the garden (Mahr).',
      }),
    ],
    faqs: [
      {
        id: 'talaq-q1',
        question: {
          ur: 'کیا انتہائی غصے میں دی گئی طلاق واقع ہو جاتی ہے؟',
          en: 'Is a divorce pronounced in severe anger valid?',
        },
        answer: {
          ur: 'علماء نے غصے کے تین درجات بیان کیے ہیں: (۱) معمولی یا درمیانہ غصہ جس میں انسان ہوش و حواس میں ہو—اس میں طلاق واقع ہو جاتی ہے؛ (۲) انتہائی جنونی غصہ (اغلاق) جس میں عقل ماؤف ہو جائے اور بندے کو پتہ ہی نہ چلے کہ اس نے کیا کہا—اس پر متعدد محققین کے نزدیک طلاق واقع نہیں ہوتی۔ اس کا فیصلہ عالم/مفتی تفصیل سن کر کرتے ہیں۔',
          en: 'Scholars distinguish ordinary anger (where awareness remains, making divorce valid) from extreme blinding rage where rationality collapses completely (in which many scholars hold divorce invalid). Each case requires scholarly review.',
        },
        reference: 'Sunan Abi Dawud 2193 (La Talaq fi Ighlaq)',
      },
      {
        id: 'talaq-q2',
        question: {
          ur: 'کیا حالتِ حیض میں دی گئی طلاق واقع ہو جاتی ہے؟',
          en: 'Does a divorce given during menstruation take effect?',
        },
        answer: {
          ur: 'حالتِ حیض میں طلاق دینا حرام اور بدعتی طریقہ ہے۔ ائمہ اربعہؒ کے نزدیک گناہ کے ساتھ طلاق شمار ہو جاتی ہے جبکہ نبی ﷺ نے ابنِ عمرؓ کو رجوع کا حکم دیا (بخاری 5251)؛ بعض فقہاء کے نزدیک حیض کی طلاق شمار ہی نہیں ہوتی۔ فوری رجوع کر کے عالم سے رجوع کرنا چاہیے۔',
          en: 'Divorcing during menstruation is strictly sinful. While the four classical schools count it alongside ordering immediate revocation (Bukhari 5251), some scholars rule it invalid. Immediate consultation with a Mufti is vital.',
        },
        reference: 'Sahih al-Bukhari 5251',
      },
      {
        id: 'talaq-q3',
        question: {
          ur: 'مروجہ “حلالہ سینٹر” یا طے شدہ حلالہ کا شرعی حکم کیا ہے؟',
          en: 'What is the Islamic ruling on pre-arranged Halalah (Tahleel)?',
        },
        answer: {
          ur: 'طے شدہ یا شرط کے ساتھ حلالہ کرنا سخت حرام اور لعنتی فعل ہے۔ صحیح احادیث میں نبی کریم ﷺ نے حلالہ کرنے والے اور کروانے والے دونوں پر لعنت فرمائی ہے اور حضرت عمرؓ نے اسے زنا کے مشابہ قرار دیا۔',
          en: 'Pre-arranged or paid Halalah (marrying solely to divorce again) is strictly forbidden and cursed in authentic Hadith; the second marriage must be genuine and permanent in intent.',
        },
        reference: 'Jami at-Tirmidhi 1120 / Sahih al-Bukhari 5317',
      },
      {
        id: 'talaq-q4',
        question: {
          ur: 'رخصتی سے پہلے طلاق ہو جائے تو مہر اور عدت کا کیا حکم ہے؟',
          en: 'What are the rules for Mahr and Iddat if divorce happens before consummation?',
        },
        answer: {
          ur: 'اگر خلوتِ صحیحہ اور رخصتی سے پہلے طلاق ہو جائے تو عورت پر کوئی عدت نہیں (سورۃ الاحزاب 49)۔ اور اگر مہر مقرر تھا تو اس کا آدھا (50%) ادا کرنا شوہر پر لازم ہے، سوائے اس کے کہ عورت معاف کر دے (سورۃ البقرہ 237)۔',
          en: 'If divorce occurs before consummation or valid seclusion, there is no Iddat (Qur’an 33:49), and half of the agreed Mahr is due to the wife unless she waives it (Qur’an 2:237).',
        },
        reference: 'Qur’an 33:49 & 2:237',
      },
      {
        id: 'talaq-q5',
        question: {
          ur: 'بیوہ کی عدت کے دوران گھر سے نکلنے اور لباس کے کیا احکام ہیں؟',
          en: 'What rules apply to a widow during her 4-month 10-day Iddat?',
        },
        answer: {
          ur: 'بیوہ اپنی مرحوم شوہر کے گھر میں چار ماہ دس دن (حاملہ ہو تو پیدائش تک) عدت گزارے، زیب و زینت (سنگھار، خوشبو، بھڑکیلے کپڑے) سے اجتناب کرے۔ علاج، نوکری کی ناگزیر مجبوری یا ضروری سودا سلف کے لیے دن میں پردے کے ساتھ باہر جانا بوقتِ ضرورت جائز ہے (تاہم بلا ضرورت رات گھر سے باہر نہ گزارے)۔',
          en: 'A widow observes Iddat in her marital home for 4 months and 10 days (or until delivery if pregnant), avoiding adornment and perfume, though she may go out for genuine needs like medical care or essential livelihood.',
        },
        reference: 'Qur’an 2:234 & Sahih Bukhari 5334',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'طلاق کا لفظ غصے یا مذاق میں بطورِ دھمکی بار بار استعمال کرنا۔',
          en: 'Using divorce words casually as a threat or joke during arguments.',
        },
        correction: {
          ur: 'نکاح و طلاق ان معاملات میں سے ہیں جن میں سنجیدگی اور مذاق دونوں کا حکم حقیقت والا ہوتا ہے؛ زبان کو قابو میں رکھیں۔',
          en: 'Authentic Hadith warn that Talaq spoken seriously or jokingly takes real effect; never utter it lightly.',
        },
        reference: 'Sunan Abi Dawud 2194 (Hasan)',
      },
      {
        mistake: {
          ur: 'بھائیوں یا ماں باپ کا طلاق یافتہ یا بیوہ بیٹی کی دوسری شادی میں سماجی عار محسوس کر کے رکاوٹ بننا۔',
          en: 'Preventing divorced or widowed women from remarrying due to social stigma.',
        },
        correction: {
          ur: 'قرآنِ مجید (2:232) میں عدت پوری ہونے کے بعد عورت کے باعزت نکاح ثانی میں رکاوٹ ڈالنے سے سختی سے منع کیا گیا ہے۔',
          en: 'Qur’an 2:232 explicitly forbids guardians from obstructing divorced women from honorable remarriage.',
        },
        reference: 'Qur’an 2:232',
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'انتہائی ضروری عائلی تنبیہ', en: 'Mandatory Scholarly Consultation Notice' },
        body: {
          ur: 'طلاق، خلع اور رجوع کے احکام الفاظ کی ساخت، نیت، طہر/حیض کی حالت اور تعداد کے حساب سے بدل جاتے ہیں۔ صرف مضمون پڑھ کر اپنی شادی کے حلال یا حرام ہونے کا حتمی فیصلہ ہرگز نہ کریں بلکہ کسی مستند مفتی، دارالافتاء یا شرعی عدالت سے بالمشافہ رہنمائی لیں۔',
          en: 'Because divorce rulings depend critically on exact words, number of utterances, state of purity, and context, NEVER rely solely on a general guide to determine marital validity—consult a qualified local Mufti or family Sharia panel immediately.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Talaq khula aur iddat ke ahkam',
      'Talaq, Triple Divorce, Khula & Iddat — Research Series',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 19. PARENTS, SPOUSES & FAMILY RIGHTS
  {
    id: 'walidain-aur-aulad-ke-huqooq',
    categoryId: 'nikah-talaq-khandan',
    subcategoryId: 'khandani-masail',
    title: {
      ur: 'میاں بیوی، والدین، اولاد کی تربیت، نفقہ، رشتہ دار اور یتیم کے حقوق',
      en: 'Spousal Rights, Parents, Parenting, Nafaqah, Neighbors & Orphan Care',
    },
    shortSubtitle: {
      ur: 'اسلامی خاندانی نظام میں باہمی محبت و عدل، والدین سے حسنِ سلوک، صلہ رحمی اور کمزوروں کا تحفظ',
      en: 'Balancing spousal kindness, honoring parents, raising children justly, maintaining kinship & protecting orphans',
    },
    briefIntro: {
      ur: 'اسلام صرف عبادات کے طریقے نہیں سکھاتا بلکہ ایک محبت بھرا، ذمہ دار اور بااخلاق خاندان تعمیر کرتا ہے۔ قرآنِ مجید میں توحید کے فوراً بعد والدین کے ساتھ حسنِ سلوک، قرابت داروں کی مدد، یتیموں کی حفاظت اور میاں بیوی کے عدل و احسان کو سب سے بڑی نیکی قرار دیا گیا ہے۔ اس مضمون میں گھریلو زندگی کے تمام بنیادی حقوق اور ذمہ داریوں کا جامع تعارف پیش کیا گیا ہے۔',
      en: 'Islam builds not only individual devotion, but compassionate and just households. Immediately after commanding exclusive worship of Allah, the Qur’an mandates utmost kindness to parents, support for relatives, care for orphans, and mutual goodness between spouses. This guide outlines every key family duty in clear practical terms.',
    },
    explanationSections: [
      {
        id: 'spousal-parental-duties',
        heading: {
          ur: 'میاں بیوی کے باہمی حقوق اور والدین کا مقام',
          en: 'Mutual Duties of Spouses & Honoring Parents',
        },
        body: {
          ur: 'خوشگوار گھرانہ عدل، عزت اور ایک دوسرے کی ذمہ داریاں سمجھنے سے بنتا ہے۔ اللہ تعالیٰ نے مرد کو خاندان کا نگہبان (قوّام) اور نان نفقہ کا ذمہ دار بنایا جبکہ بیوی کو گھر کے سکون، عزت و ناموس اور اعتماد کی امین قرار دیا۔ اسی طرح والدین—چاہے وہ بوڑھے یا کمزور ہو جائیں—کے سامنے ادب سے بولنا اور ان کی خدمت کرنا جنت کی کنجی ہے۔',
          en: 'A harmonious household thrives on fairness, mercy, and honoring roles. Allah made husbands responsible for maintenance and protective leadership, while both spouses owe one another kindness and fidelity. Similarly, serving parents—especially in old age—carries unmatched spiritual rank next to Tawheed.',
        },
        bullets: [
          {
            ur: 'شوہر کے فرائض: بیوی اور بچوں کا حلال رزق، رہائش، علاج اور عزت و احترام کے ساتھ معاشرت (عاشروہن بالمعروف)۔',
            en: 'Husband’s Duties: Lawful food, clothing, safe housing, medical care, emotional kindness, and consultation without harshness.',
          },
          {
            ur: 'بیوی کے فرائض: جائز امور میں تعاون، شوہر کے مال اور راز کی حفاظت، اور باہمی محبت و وفاداری۔',
            en: 'Wife’s Duties: Cooperation in lawful goodness, safeguarding household honor and wealth, and nurturing mutual affection.',
          },
          {
            ur: 'والدین کا حق: دنیاوی امور میں خدمت اور احترام لازم ہے (حَتّٰی کہ اُف تک نہ کہا جائے)؛ البتہ اگر والدین کسی شرک یا حرام کام کا حکم دیں تو ادب سے معذرت کی جائے (31:15)۔',
            en: 'Parents’ Rights: Humble service and gentle speech (not even saying “Uff”), while politely declining if ever asked to commit Shirk or sin.',
          },
        ],
      },
      {
        id: 'parenting-kinship-orphans',
        heading: {
          ur: 'اولاد کی تربیت، صلہ رحمی، پڑوسی اور یتیم کے حقوق',
          en: 'Parenting Justice, Kinship Ties, Neighbors & Orphans',
        },
        body: {
          ur: 'بچے اللہ کی امانت ہیں؛ ان کی دینی و اخلاقی تربیت، تحفوں و محبت میں برابری (بیٹے اور بیٹی میں تفریق نہ کرنا) اور حلال رزق فراہم کرنا والدین کا فرض ہے۔ اسی طرح رشتہ داروں (صلہ رحمی) سے تعلق توڑنا جنت سے محرومی کا سبب اور یتیم کا مال کھانا آگ کھانے کے مترادف قرار دیا گیا ہے۔',
          en: 'Children are a trust requiring moral and spiritual education, strict fairness between sons and daughters in gifts and affection, and lawful sustenance. Severing kinship ties is severely condemned, while caring for orphans brings closeness to the Prophet ﷺ in Paradise.',
        },
        bullets: [
          {
            ur: 'بہو اور ساس کے مسائل: بیوی پر سسرال کی خدمت قانونی/شرعی فرض نہیں بلکہ احسان و اخلاق ہے؛ شوہر پر لازم ہے کہ والدین کی خدمت اور بیوی کے حقوق میں عدل و توازن رکھے۔',
            en: 'In-Laws Balance: Serving in-laws is a noble kindness rather than a forced obligation on the wife; husbands must protect both parents’ honor and their wife’s privacy and rights.',
          },
          {
            ur: 'صلہ رحمی: اصل صلہ رحمی وہ ہے کہ جب رشتہ دار تعلق توڑیں تب بھی آپ احسان اور جوڑنے کی کوشش کریں۔',
            en: 'True Silat ar-Rahim means maintaining kindness and ties even with relatives who turn away.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'والدین کے لیے روزانہ دعا اور وقت نکالیں', en: 'Dedicate Daily Care & Dua for Parents' },
        detail: {
          ur: 'ہر روز والدین کی خیریت دریافت کریں، ان کی ضروریات پوری کریں اور قرآن کی مسنون دعا کثرت سے پڑھیں۔',
          en: 'Check on your parents’ comfort daily, serve their needs cheerfully, and recite the Quranic prayer for their mercy.',
        },
        arabicDuaOrPhrase: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
      },
      {
        stepNumber: 2,
        title: { ur: 'اولاد کے درمیان تحائف و محبت میں عدل', en: 'Treat Sons & Daughters Equally' },
        detail: {
          ur: 'بچوں کو دینی تعلیم، نماز کی عادت (سات سال کی عمر سے) اور پیار دیں، اور ہدیہ یا جائیداد کے معاملے میں کسی ایک کو ناحق ترجیح نہ دیں۔',
          en: 'Teach children Salah kindly from age seven, show balanced affection, and never favor one child unfairly in gifts.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'پڑوسیوں اور یتیموں کی خبرگیری', en: 'Check on Neighbors & Support Orphans' },
        detail: {
          ur: 'پڑوسیوں کو تکلیف نہ پہنچائیں، کبھی کھانا بانٹیں اور کسی قریبی یتیم بچے کی تعلیم و کفالت میں حصہ لیں۔',
          en: 'Ensure neighbors are safe from harm, share meals periodically, and contribute toward an orphan’s education or care.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        17,
        23,
        'اور آپ کے رب نے فیصلہ فرما دیا ہے کہ تم اس کے سوا کسی کی عبادت نہ کرو اور والدین کے ساتھ حسنِ سلوک کرو؛ اگر ان میں سے ایک یا دونوں تمہارے سامنے بڑھاپے کو پہنچ جائیں تو انہیں اُف تک نہ کہو اور نہ انہیں جھڑکو، اور ان سے عزت و ادب سے بات کرو۔',
        'And your Lord has decreed that you not worship except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], “uff,” and do not repel them but speak to them a noble word.',
        {
          ur: 'توحید کے فوراً بعد والدین کے ادب اور بڑھاپے میں خاص خیال کا قرآنی حکم۔',
          en: 'Links honoring and caring gently for aging parents directly next to worshiping Allah alone.',
        }
      ),
      quranRef(
        31,
        14,
        'اور ہم نے انسان کو اس کے والدین کے بارے میں تاکیدی حکم دیا—اس کی ماں نے کمزوری پر کمزوری سہہ کر اسے پیٹ میں رکھا اور دو سال میں اس کا دودھ چھڑایا—کہ میرا شکر ادا کر اور اپنے والدین کا بھی؛ میری ہی طرف لوٹ کر آنا ہے۔',
        'And We have enjoined upon man [care] for his parents. His mother carried him, [increasing her] in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents; to Me is the [final] destination.',
        {
          ur: 'ماں باپ کی قربانیوں اور ان کی شکر گزاری کی اہمیت کا بیان۔',
          en: 'Highlights the sacrifices of mothers and parents and commands lasting gratitude.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5971', {
        ur: 'نبی ﷺ نے ماں کے حسنِ سلوک کے حق کو باپ سے تین درجے زیادہ قرار دیا جو ماں کی خدمت کی فضیلت کو واضح کرتا ہے۔',
        en: 'Emphasizes the mother’s three-fold priority in kind companionship followed by the father.',
      }),
      hadithRef('bukhari-5976', {
        ur: 'والدین کی نافرمانی کو شرک کے بعد کبیرہ ترین گناہوں میں شمار کیا گیا ہے۔',
        en: 'Places disobedience to parents among the gravest major sins right after Shirk.',
      }),
    ],
    faqs: [
      {
        id: 'fam-q1',
        question: {
          ur: 'کیا شادی کے بعد بیوی کے ذمے ساس سسر کی خدمت شرعاً فرض ہے؟',
          en: 'Is serving her in-laws a mandatory religious obligation upon a wife?',
        },
        answer: {
          ur: 'شرعی فقہ کے مطابق ساس سسر کی خدمت بیوی پر قانونی فرض نہیں بلکہ اس کے اپنے بیٹے (شوہر) کی ذمہ داری ہے۔ البتہ اگر بیوی اخلاق و محبت سے تعاون کرے تو یہ بڑا اجر اور احسان ہے، لیکن اس پر جبر یا ظلم جائز نہیں۔',
          en: 'Legally in Islamic jurisprudence, caring for parents is the son’s duty, not the daughter-in-law’s obligation. Her willing kindness earns great reward, yet no one may oppress or force her.',
        },
        reference: 'Classical Fiqh Consensus (Nafaqah)',
      },
      {
        id: 'fam-q2',
        question: {
          ur: 'اگر والدین کسی حرام کام یا ناجائز ظلم (مثلاً بلا وجہ بیوی کو طلاق دینے) کا حکم دیں تو کیا ان کی بات مانی جائے؟',
          en: 'Should parents be obeyed if they order something sinful or unjust, such as divorcing an innocent spouse?',
        },
        answer: {
          ur: 'صحیح حدیث کا اصول ہے: “خالق کی نافرمانی میں مخلوق کی اطاعت نہیں” (مسلم)۔ والدین اگر کسی گناہ یا کسی کی حق تلفی کا کہیں تو انتہائی ادب اور نرمی کے ساتھ انکار کیا جائے، مگر ان کا احترام و خدمت پھر بھی جاری رکھی جائے۔',
          en: 'Authentic Hadith state: “There is no obedience to creation in disobedience to the Creator.” Politely and respectfully decline unjust demands while continuing to honor and serve them.',
        },
        reference: 'Sahih Muslim 1840 / Qur’an 31:15',
      },
      {
        id: 'fam-q3',
        question: {
          ur: 'بیٹی کی ولادت پر ناخوش ہونے یا بیٹوں کو زیادہ توجہ دینے کا شرعی حکم کیا ہے؟',
          en: 'What does Islam say about favoring sons over daughters or resenting a daughter’s birth?',
        },
        answer: {
          ur: 'بیٹیوں کی پیدائش پر ناخوش ہونا جاہلیت کی صفت ہے جس کی قرآن (16:58) میں مذمت کی گئی ہے۔ نبی ﷺ نے فرمایا کہ جس نے بیٹیوں کی اچھی پرورش کی وہ قیامت کے دن میرے ساتھ یوں قریب ہوگا (صحیح مسلم 2631)۔ تحفوں میں تمام بچوں کے درمیان برابری واجب ہے۔',
          en: 'Resenting daughters is a pre-Islamic ignorance condemned in Qur’an 16:58. The Prophet ﷺ promised closeness to him in Paradise for parents who raise daughters with kindness and fairness.',
        },
        reference: 'Sahih Muslim 2631 / Sahih Bukhari 2587',
      },
      {
        id: 'fam-q4',
        question: {
          ur: 'رشتہ دار اگر بدسلوکی کریں تو کیا تعلق توڑ دینا جائز ہے؟',
          en: 'Can we cut off relatives if they treat us badly?',
        },
        answer: {
          ur: 'اسلام نے کسی مسلمان سے تین دن سے زیادہ بول چال بند کرنے اور رشتہ داری توڑنے سے منع کیا ہے۔ اگر کوئی نقصان پہنچاتا ہو تو فتنہ سے بچنے کے لیے فاصلہ کم رکھیں لیکن سلام، خیر خواہی اور بنیادی حق (بیماری یا غمی میں شرکت) نہ توڑیں۔',
          en: 'Severing blood ties is strictly forbidden. While wise boundaries may be kept to avoid harm, maintain greetings, goodwill, and kindness during major needs.',
        },
        reference: 'Sahih al-Bukhari 5991 / 6077',
      },
      {
        id: 'fam-q5',
        question: {
          ur: 'یتیم بچے کو گود لینے اور پالنے کا اسلامی طریقہ کیا ہے؟',
          en: 'What are the Islamic rules for adopting or sponsoring an orphan?',
        },
        answer: {
          ur: 'یتیم کی کفالت اور محبت بہت بڑی سعادت ہے، مگر اسلام میں اس کے حقیقی باپ کا نام بدل کر اپنا نام لگانا جائز نہیں (سورۃ الاحزاب 33:5)۔ اس کا نسب محفوظ رکھا جائے، اس کے مال کی حفاظت کی جائے اور وہ بالغ ہو کر غیر محرم ہو تو پردے کے احکام کا خیال رکھا جائے (سوائے رضاعت کی صورت کے)۔',
          en: 'Caring for an orphan brings immense reward, yet legal adoption in Islam preserves the child’s biological lineage (Qur’an 33:5) and financial rights rather than erasing their birth family.',
        },
        reference: 'Qur’an 33:5 & Sahih Bukhari 5304',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'بیوی کو خوش کرنے کے لیے بوڑھے والدین کو نظرانداز کرنا، یا والدین کے کہنے پر بیوی کے جائز حقوق پامال کرنا۔',
          en: 'Neglecting elderly parents to appease a spouse, or oppressing a wife to please parents.',
        },
        correction: {
          ur: 'مرد دونوں حقوق کے درمیان عدل کرنے کا پابند ہے؛ ہر حقدار کو اس کا حق دیجیے (بخاری)۔',
          en: 'Islam requires giving every stakeholder their rightful due with wisdom and fairness (Bukhari 1968).',
        },
        reference: 'Sahih al-Bukhari 1968',
      },
      {
        mistake: {
          ur: 'بچوں کی پٹائی یا سخت گالی گلوچ کو “تربیت” سمجھنا۔',
          en: 'Equating harsh physical beating or verbal abuse with Islamic upbringing.',
        },
        correction: {
          ur: 'نبی کریم ﷺ نے زندگی بھر کبھی کسی بچے یا خادم کو ہاتھ نہیں لگایا؛ تربیت محبت، صبر، عملی نمونے اور حکمت سے ہوتی ہے۔',
          en: 'The Prophet ﷺ never struck a child or servant; effective upbringing relies on patience, gentleness, and living example.',
        },
        reference: 'Sahih Muslim 2328',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'مسلسل ایصالِ ثواب والدین کے بعد', en: 'Serving Parents After Their Passing' },
        body: {
          ur: 'والدین کی وفات کے بعد بھی ان کے لیے دعاِ مغفرت، ان کے قرض و وعدے پورے کرنا، ان کے دوستوں اور رشتہ داروں سے حسنِ سلوک، اور صدقہ جاریہ ان کے حقوق میں شامل ہے۔',
          en: 'Duties to parents continue after their death through regular Dua, fulfilling their debts/promises, honoring their friends/relatives, and ongoing charity (Sadaqah Jariyah).',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Walidain aur aulad ke huqooq',
      'Rights of Parents, Spouses & Children — Islamic Family Series',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 20. WOMEN: HAIZ, NIFAS & ISTIHAZA
  {
    id: 'haiz-nifas-istihaza-ahkam',
    categoryId: 'aurton-ke-khas-masail',
    subcategoryId: 'haiz-nifas-istihaza',
    title: {
      ur: 'حیض، نفاس، استحاضہ، غسل، قضا روزے اور عدت کے مکمل احکام',
      en: 'Rulings of Haiz (Menstruation), Nifas, Istihaza, Ghusl & Missed Fasts',
    },
    shortSubtitle: {
      ur: 'خواتین کے لیے حیض و نفاس اور استحاضہ کی واضح پہچان، عبادات کے احکام، تلاوتِ قرآن اور غسل کا طریقہ',
      en: 'Clear distinction between menstrual, postpartum & irregular bleeding, worship exemptions, Quran & Ghusl',
    },
    briefIntro: {
      ur: 'حیض، نفاس اور استحاضہ کے مسائل کا صحیح علم ہر مسلمان خاتون کے لیے انتہائی ضروری ہے کیونکہ ان کا براہِ راست تعلق نماز، روزے، طواف اور ازدواجی احکام کی صحت سے ہے۔ اسلام نے ان ایام میں عورت پر نماز اور روزے کی مشقت سے نرمی فرمائی ہے۔ اس مضمون میں ان تینوں حالتوں کا بنیادی فرق، نماز کی معافی، روزوں کی قضا، قرآن چھونے/پڑھنے کے فقہی احکام اور پاک ہونے کے بعد غسل کا مکمل طریقہ بیان کیا گیا ہے۔',
      en: 'Every Muslim woman needs clear, stigma-free knowledge of Haiz (menstruation), Nifas (postpartum bleeding), and Istihaza (non-menstrual bleeding), as worship validity depends on them. Allah graciously lifts prayer and fasting duties during Haiz and Nifas. This guide clearly distinguishes all three conditions, explains missed fasts versus forgiven prayers, Quran reading rules, and post-cycle Ghusl.',
    },
    explanationSections: [
      {
        id: 'three-bleeding-types',
        heading: {
          ur: 'حیض، نفاس اور استحاضہ کی پہچان اور بنیادی فرق',
          en: 'Distinguishing Haiz, Nifas & Istihaza',
        },
        body: {
          ur: 'شریعت میں خواتین کے خون کی تین الگ اقسام ہیں جن کے احکام مختلف ہیں؛ انہیں آپس میں خلط ملط کر دینے سے عبادات میں حرج پیدا ہوتا ہے۔',
          en: 'Islamic law distinguishes three distinct states of bleeding, each carrying its own worship rulings. Knowing which applies prevents unnecessary guilt or missed prayers.',
        },
        bullets: [
          {
            ur: 'حیض (ماہواری): صحت مند بالغ عورت کو ماہانہ آنے والا قدرتی خون (حنفی فقہ میں کم از کم ۳ اور زیادہ سے زیادہ ۱۰ دن؛ جبکہ جمہور کے نزدیک ۱ تا ۱۵ دن اور عموماً عادت ۶ یا ۷ دن ہوتی ہے)۔ اس میں نماز معاف ہے اور روزہ بعد میں قضا کرنا لازم ہے۔',
            en: 'Haiz: Monthly natural cycle (typically 6–7 days; Hanafi bounds 3–10 days, majority up to 15 days). Prayers are forgiven permanently without Qaza; missed fasts are made up later.',
          },
          {
            ur: 'نفاس (ولادت کے بعد کا خون): بچے کی ولادت کے بعد آنے والا خون، جس کی زیادہ سے زیادہ مدت ۴۰ دن ہے۔ اگر ۴۰ دن سے پہلے خون بالکل رک جائے اور پاکی کی علامت آ جائے تو غسل کر کے نماز و روزہ فوراً شروع کیا جائے۔',
            en: 'Nifas: Bleeding following childbirth, lasting up to a maximum of 40 days. If bleeding stops completely earlier, perform Ghusl and resume worship immediately.',
          },
          {
            ur: 'استحاضہ (بیماری کا غیر معمول خون): عادت کے مقررہ دنوں سے ہٹ کر بیماری یا رگ ٹوٹنے کی وجہ سے آنے والا خون۔ استحاضہ والی عورت پاک شمار ہوتی ہے؛ اس پر نماز اور روزہ معاف نہیں بلکہ ہر نماز کے وقت پر صفائی و تازہ وضو کر کے نماز پڑھے۔',
            en: 'Istihaza: Non-menstrual bleeding caused by illness or hormonal imbalance beyond normal cycle limits. It does NOT suspend prayer or fasting; cleanse, use protection, make fresh Wudu at each prayer time, and pray normally.',
          },
        ],
      },
      {
        id: 'worship-quran-ghusl',
        heading: {
          ur: 'حیض میں عبادات، قرآن کی تلاوت اور پاکی کا غسل',
          en: 'Worship, Quran Recitation & Post-Cycle Ghusl',
        },
        body: {
          ur: 'حالتِ حیض و نفاس میں نماز پڑھنا، روزہ رکھنا، بیت اللہ کا طواف کرنا، مسجد میں اعتکاف بیٹھنا اور ازدواجی تعلق رکھنا منع ہے۔ البتہ اللہ کا ذکر، استغفار، درود شریف، مسنون دعائیں اور دینی تعلیم حاصل کرنا بالکل جائز ہے۔',
          en: 'During Haiz and Nifas, Salah, fasting, Tawaf, Mosque stay (Itikaf), and marital intimacy are prohibited, while Dhikr, Dua, Istighfar, listening to Qur’an, and learning remain fully open and rewarded.',
        },
        bullets: [
          {
            ur: 'قرآنِ مجید پڑھنے کا فقہی اختلاف: ائمہ اربعہؒ کے نزدیک مصحفِ قرآن کو براہِ راست ہاتھ سے چھونا اور زبانی تلاوت کرنا منع ہے، جبکہ امام مالکؒ (مذہبِ مالکی) اور امام بخاریؒ/ابنِ تیمیہؒ کے نزدیک ضرورت، تعلیم یا بھولنے کے اندیشے سے بغیر مصحف چھوئے (یا موبائل اسکرین/دستانے سے) تلاوت اور معلمات/طالبات کے لیے پڑھنا پڑھانا جائز ہے۔',
            en: 'Quran Recitation Ikhtilaf: The four classical schools forbid touching the physical Mushaf, and most forbid recitation; however, Maliki scholars and Ibn Taymiyyah permit reciting without touching the Mushaf directly (or from a screen/with barrier) especially for teachers, students, or remembrance.',
          },
          {
            ur: 'نماز اور روزے کا فرق: ام المؤمنین عائشہؓ کی صحیح حدیث (بخاری 321 / مسلم) کے مطابق حیض کے دنوں کی چھوٹی ہوئی نمازوں کی قضا نہیں، صرف فرض روزوں کی قضا واجب ہے۔',
            en: 'Aisha (RA) narrated in Sahih Bukhari & Muslim: “We were commanded to make up missed fasts, and not commanded to make up missed prayers.”',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'طہارت کی علامت کی تصدیق کریں', en: 'Confirm End of Cycle Cleanly' },
        detail: {
          ur: 'جب خون مکمل بند ہو جائے اور سفید پانی (قصة بیضاء) یا مکمل خشکی ظاہر ہو جائے تو مزید انتظار کیے بغیر فوراً غسل کریں۔',
          en: 'Once bleeding ceases completely and clear white discharge or total dryness appears, perform Ghusl promptly without delay.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'حیض و نفاس سے پاکی کا مسنون غسل', en: 'Perform Complete Ghusl After Haiz/Nifas' },
        detail: {
          ur: 'بسم اللہ پڑھ کر ہاتھ اور شرمگاہ دھوئیں، وضو کریں، بالوں کی جڑوں تک اچھی طرح پانی پہنچائیں (چوٹی اگر کھل سکے یا پانی جڑوں تک پہنچ جائے تو کافی ہے؛ صحیح مسلم 330) اور پورے جسم پر پانی بہا کر غسل مکمل کریں۔',
          en: 'Wash hands and private area, perform Wudu, ensure water thoroughly reaches hair roots (Muslim 330 notes unbraiding isn’t required if water reaches the scalp), and wash the entire body.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'استحاضہ میں ہر نماز کے لیے نیا وضو', en: 'For Istihaza: Fresh Wudu at Each Prayer Time' },
        detail: {
          ur: 'اگر استحاضہ ہو تو ہر فرض نماز کا وقت شروع ہونے پر صفائی کر کے نیا وضو کریں اور اگر نماز کے دوران قطرہ آ بھی جائے تو نماز ٹوٹتی نہیں۔',
          en: 'If experiencing Istihaza, cleanse before each prayer time, make fresh Wudu, and complete your prayer—any leakage during that prayer does not invalidate it.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        222,
        'اور وہ آپ سے حیض کے بارے میں پوچھتے ہیں؛ کہہ دیجیے: یہ ایک تکلیف (ناپاکی کی حالت) ہے، سو حیض کی حالت میں عورتوں (کے ساتھ ازدواجی تعلق) سے الگ رہو اور جب تک وہ پاک نہ ہو جائیں ان کے قریب نہ جاؤ؛ پھر جب وہ خوب پاک ہو جائیں تو ان کے پاس اس طریقے سے آؤ جس کا اللہ نے تمہیں حکم دیا ہے۔',
        'And they ask you about menstruation. Say, “It is harm, so keep away from wives during menstruation. And do not approach them until they are pure. And when they have purified themselves, then come to them from where Allah has ordained for you.”',
        {
          ur: 'حیض کی حالت میں ازدواجی قربت کی ممانعت اور غسلِ طہارت تک انتظار کا قرآنی حکم۔',
          en: 'Establishes abstaining from marital intimacy during menstruation until bleeding ends and Ghusl is performed.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-304', {
        ur: 'حالتِ حیض میں عورت کے لیے نماز و روزہ نہ رکھنے کی شرعی رخصت کی بنیادی نص۔',
        en: 'Authenticates the exemption of prayers and fasting during menstruation.',
      }),
      hadithRef('bukhari-248', {
        ur: 'غسلِ طہارت کا مکمل مسنون طریقہ جس میں پورے بدن اور بالوں کی جڑوں تک پانی پہنچانے کی تعلیم ہے۔',
        en: 'Demonstrates the thorough prophetic Ghusl ensuring water reaches every part of the body and scalp.',
      }),
    ],
    faqs: [
      {
        id: 'haiz-q1',
        question: {
          ur: 'اگر فجر سے چند منٹ پہلے یا عصر کے وقت حیض ختم ہو جائے تو کون سی نمازیں پڑھنی ہوں گی؟',
          en: 'If menstruation ends shortly before Fajr or during Asr time, which prayers become obligatory?',
        },
        answer: {
          ur: 'جس نماز کا وقت باقی ہو اور اتنا وقت ہو کہ غسل کر کے کم از کم تکبیرِ تحریمہ یا ایک رکعت مل سکے، وہ نماز فرض ہو جاتی ہے۔ مثلا عصر کے وقت پاک ہوئی تو عصر پڑھے گی (بعض فقہاء ظہر کی بھی احتیاط بتاتے ہیں)، اور اگر فجر سے پہلے پاک ہوئی تو فجر کے ساتھ عشاء کا حساب نماز کے وقت کی وسعت کے مطابق ہوتا ہے۔',
          en: 'Whichever prayer time is active when she becomes pure (with enough time to make Ghusl and begin prayer) becomes obligatory; scholars differ on whether the paired prayer (Zuhr with Asr, Maghrib with Isha) is also prayed.',
        },
        reference: 'Fiqh of Prayer Timings After Haiz',
      },
      {
        id: 'haiz-q2',
        question: {
          ur: 'کیا حیض کے دوران مسنون دعائیں، درود شریف، تسبیحات اور ذکرِ الٰہی کیا جا سکتا ہے؟',
          en: 'Can a menstruating woman recite Dhikr, Durood, morning/evening Adhkar, and Duas?',
        },
        answer: {
          ur: 'جی ہاں! تمام فقہاء کے اتفاق سے اللہ کا ذکر، استغفار، درود شریف، دعائے قنوت یا صبح شام کے اذکار پڑھنا بالکل جائز اور باعثِ اجر ہے۔ دعا کی نیت سے قرآنی دعائیں (جیسے ربنا آتنا) پڑھنا بھی سب کے نزدیک جائز ہے۔',
          en: 'Yes, by unanimous consensus! Dhikr, Istighfar, Salawat, morning/evening Adhkar, and Quranic phrases recited purely as supplication are completely permissible and rewarding.',
        },
        reference: 'Scholarly Consensus',
      },
      {
        id: 'haiz-q3',
        question: {
          ur: 'رمضان کے دوران گولیاں کھا کر حیض کو روکنا تاکہ روزے پورے ہوں، کیسا ہے؟',
          en: 'Is it permissible to take pills in Ramadan or Hajj to delay menstruation?',
        },
        answer: {
          ur: 'اگر کسی ماہر ڈاکٹر کے مشورے سے صحت کو نقصان نہ ہو تو رمضان کے روزوں یا حج کے طوافِ افاضہ کے لیے وقتی طور پر دوا لینے کی گنجائش اہلِ علم نے دی ہے، البتہ فطری نظام پر رہتے ہوئے بعد میں قضا کر لینا زیادہ آسان اور صحت بخش ہے۔',
          en: 'Permissible for Hajj or Ramadan if medically safe and advised by a physician, though allowing the natural cycle Allah decreed and making up fasts later is healthier and simpler.',
        },
        reference: 'Contemporary Fiqh Rulings',
      },
      {
        id: 'haiz-q4',
        question: {
          ur: 'عادت کے بعد آنے والا ہلکا پیلا یا مٹیالا پانی (کُدرت / صفرت) کیا حیض شمار ہوتا ہے؟',
          en: 'Does yellowish or brownish discharge after the period ends count as Haiz?',
        },
        answer: {
          ur: 'ام عطیہؓ کی صحیح بخاری (326) کی حدیث کے مطابق پاکی (غسل) کے بعد آنے والے پیلے یا مٹیالے پانی کی کوئی حیثیت نہیں؛ وہ طہارت میں خلل نہیں ڈالتا (البتہ وضو ٹوٹ جائے گا)۔ جبکہ عادت کے دنوں کے اندر خون کے ساتھ یا درمیانی مدت میں ہو تو وہ حیض کا حصہ ہے۔',
          en: 'Per Umm Atiyyah (Sahih Bukhari 326): “After we became pure, we used not to consider yellowish or brownish discharge as anything (i.e., not Haiz).” Only during expected cycle days is it counted as menstruation.',
        },
        reference: 'Sahih al-Bukhari 326',
      },
      {
        id: 'haiz-q5',
        question: {
          ur: 'نفاس 40 دن سے آگے بڑھ جائے تو نماز کا کیا حکم ہے؟',
          en: 'What if postpartum bleeding continues past 40 days?',
        },
        answer: {
          ur: 'نفاس کی انتہائی مدت ۴۰ دن ہے۔ چالیس دن مکمل ہوتے ہی عورت غسل کر کے نماز و روزہ شروع کر دے؛ اگر اس کے بعد بھی خون جاری رہے اور اس کی ماہواری کی عادت کے دن نہ ہوں تو وہ استحاضہ (بیماری کا خون) شمار ہوگا جس میں ہر نماز کے لیے تازہ وضو کر کے نماز ادا کی جائے گی۔',
          en: 'The maximum duration of Nifas is 40 days. On completing day 40, she performs Ghusl and resumes prayer; further bleeding beyond her usual monthly habit counts as Istihaza.',
        },
        reference: 'Jami at-Tirmidhi 139 / Fiqh Consensus',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'حیض کے دنوں میں ناپاکی سمجھ کر ہر قسم کا ذکر، تسبیح، دعا اور درود بھی چھوڑ دینا۔',
          en: 'Abandoning all Dhikr, Tasbih, Dua, and spiritual routine during menstruation.',
        },
        correction: {
          ur: 'نماز کے اوقات میں جائے نماز یا ذکرِ الٰہی کے لیے بیٹھنا روحانی تعلق کو زندہ رکھتا ہے اور مکمل جائز ہے۔',
          en: 'Maintaining daily Adhkar and Dua during prayer times keeps the heart spiritually connected and is fully permissible.',
        },
        reference: 'Sahih Muslim 302',
      },
      {
        mistake: {
          ur: 'رمضان کے قضا روزے اگلا رمضان آنے تک بغیر عذر ٹالتے رہنا۔',
          en: 'Delaying make-up Ramadan fasts past the following Ramadan without excuse.',
        },
        correction: {
          ur: 'قضا روزے اگلے رمضان سے پہلے پہلے رکھ لینا واجب ہے، جیسا کہ سیدہ عائشہؓ شعبان میں مکمل کر لیا کرتی تھیں۔',
          en: 'Missed fasts must be completed before the next Ramadan arrives, as Aisha (RA) diligently did by Shaban.',
        },
        reference: 'Sahih al-Bukhari 1950',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'طویل بیماری یا غیر یقینی خون میں مشورہ', en: 'Irregular Bleeding Cases' },
        body: {
          ur: 'اگر ہارمونل تبدیلی، دوائوں یا بیماری کی وجہ سے خون آنے کی ترتیب بالکل بگڑ جائے تو اپنی پرانی عادت کے دن یاد رکھتے ہوئے کسی ماہر عالم یا مستند عالمہ سے ذاتی صورتِ حال پوچھ کر عمل کریں۔',
          en: 'If medical issues or medications heavily disrupt monthly bleeding patterns, track your exact calendar dates and consult a knowledgeable scholar or female scholar on your cycle baseline.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Haiz nifas istihaza ke ahkam',
      'Haiz, Nifas & Istihaza — Women Fiqh Verification',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 21. WOMEN: HIJAB, TRAVEL & PUBLIC LIFE
  {
    id: 'aurton-ka-parda-safar-ibadat',
    categoryId: 'aurton-ke-khas-masail',
    subcategoryId: 'women-modesty-worship',
    title: {
      ur: 'خواتین کا حجاب و حیا، محرم کے ساتھ سفر، حمل میں عبادت اور ملازمت کے مسائل',
      en: 'Hijab, Niqab, Modesty, Mahram Travel, Pregnancy & Women at Home/Work',
    },
    shortSubtitle: {
      ur: 'شرعی پردے کے حدود، محرم رشتوں کی فہرست، سفرِ حج و عام سفر، حمل و رضاعت میں روزہ اور باعزت روزگار',
      en: 'Quranic Hijab guidelines, list of Mahrams, travel companionship, pregnancy exemptions & dignified employment',
    },
    briefIntro: {
      ur: 'اسلام نے عورت کو وقار، عزت، تعلیم اور معاشرے میں تعمیری کردار عطا کیا ہے اور ساتھ ہی حیا و پردے کا خوبصورت تحفظ مقرر فرمایا ہے۔ اس مضمون میں قرآنِ مجید کی روشنی میں حجاب اور چہرے کے پردے کا فقہی دائرہ، محرم رشتوں کی فہرست، سفر کے احکام، حمل اور دودھ پلانے کی حالت میں روزے کی رخصت، اور خواتین کی تعلیم و ملازمت کے شرعی اصول بیان کیے گئے ہیں۔',
      en: 'Islam honors women with dignity, spiritual equality, education, and social agency alongside protective guidelines of modesty (Hijab). This guide explains the Quranic rules of dress and face covering across classical scholarship, lists who counts as a Mahram, details travel provisions, outlines fasting exemptions during pregnancy and breastfeeding, and covers modest workplace etiquette.',
    },
    explanationSections: [
      {
        id: 'hijab-modesty-mahram',
        heading: {
          ur: 'شرعی پردہ، محرم رشتوں کی پہچان اور فقہی آراء',
          en: 'Modesty (Hijab), Face Veil Differences & List of Mahrams',
        },
        body: {
          ur: 'قرآنِ مجید میں سورۃ النور (۲۴:۳۱) اور سورۃ الاحزاب (۳۳:۵۹) میں مومن عورتوں کو اپنی اوڑھنیاں (خمار) سینے پر ڈالنے اور باہر نکلتے وقت چادر/جلباب اوڑھنے کا حکم دیا گیا ہے۔ لباس ایسا ہو جو پورے جسم کو ڈھانپے، تنگ، باریک یا جاذبِ نظر نہ ہو اور نامحرم سے گفتگو میں وقار و سنجیدگی رہے۔',
          en: 'Qur’an 24:31 and 33:59 instruct believing women to draw head-coverings over their chests and wear an outer cloak (Jilbab) in public. Clothing must cover the body modestly without being sheer or tightly form-fitting, accompanied by dignified speech and lowered gaze.',
        },
        bullets: [
          {
            ur: 'چہرے کے پردے (نقاب) پر فقہی اختلاف: حنفی اور حنبلی مکاتبِ فکر اور متعدد مفسرین چہرے کے پردے کو نامحرم کے سامنے واجب/اہم احتیاط قرار دیتے ہیں (فتنہ کے زمانے میں وجوب کی رائے)، جبکہ مالکی، شافعی اور بعض معاصر محققین سورۃ النور کی آیت “إلا ما ظهر منها” سے چہرے اور ہاتھوں کو مستثنیٰ رکھتے ہوئے نقاب کو افضل و مستحب قرار دیتے ہیں۔ دونوں آراء دلائل پر مبنی ہیں۔',
            en: 'Scholarly View on Niqab: Hanbali and later Hanafi jurists obligate covering the face before non-Mahram men (especially to prevent fitnah), while Shafi’i, Maliki, and other jurists view Hijab (excluding face and hands) as obligatory and Niqab as highly virtuous. Both are recognized scholarly views.',
          },
          {
            ur: 'ابدی محرم رشتے (جن کے سامنے دوپٹہ/حجاب میں آسانی ہے): شوہر، باپ، دادا/نانا، بیٹا، پوتا/نواسا، حقیقی/سوتیلا بھائی، چچا، ماموں، بھتیجا، بھانجا، سسر، داماد اور رضاعی محرم رشتے۔ کزن (چچا زاد، ماموں زاد، خالہ زاد، پھوپھی زاد) اور دیور/جیٹھ نامحرم ہیں! ان سے پردے کا اہتمام ضروری ہے۔',
            en: 'Permanent Mahrams include father, grandfathers, sons, grandsons, brothers, paternal/maternal uncles, nephews, father-in-law, son-in-law, and foster equivalents. Cousins and brothers-in-law (husband’s brothers) are NON-Mahram!',
          },
        ],
      },
      {
        id: 'travel-pregnancy-workplace',
        heading: {
          ur: 'خواتین کا سفر، حمل و رضاعت میں عبادات اور باوقار ملازمت',
          en: 'Women’s Travel, Worship in Pregnancy & Dignified Employment',
        },
        body: {
          ur: 'صحیح احادیث میں خاتون کے لیے طویل سفر بغیر محرم کے کرنے سے منع کیا گیا ہے تاکہ اس کی جان، عزت اور حفاظت یقینی رہے۔ اسی طرح حمل یا دودھ پلانے کی حالت میں اگر ماں یا بچے کی صحت کو نقصان کا اندیشہ ہو تو روزہ چھوڑنے کی شرعی رخصت موجود ہے۔',
          en: 'Prophetic guidance restricting solitary long-distance travel aims to protect a woman’s safety and honor. During pregnancy or nursing, Allah grants clear concession to defer fasting if either the mother or infant faces harm.',
        },
        bullets: [
          {
            ur: 'بغیر محرم سفر کا دائرہ: جمہور فقہاء سفرِ شرعی (تقریباً 78 کلومیٹر یا دو تین دن کے سفر) پر محرم کو لازم قرار دیتے ہیں؛ جبکہ شافعی و مالکی فقہ میں حج یا محفوظ قافلے/گروپ کے ساتھ امان کی صورت میں گنجائش بھی منقول ہے، اور معاصر علماء محفوظ فلائٹس میں انتہائی ضرورت پر بھی امان کی شرط پر غور کرتے ہیں—تاہم محرم کا ساتھ ہونا ہر لحاظ سے افضل اور محفوظ تر ہے۔',
            en: 'Mahram Travel: Classical majority require a Mahram for distances around ~78km+, whereas Shafi’i/Maliki rulings permit obligatory Hajj—and some contemporary councils extend cautious allowance—for safe group travel or secure direct flights if no Mahram is available.',
          },
          {
            ur: 'خواتین کی ملازمت و تعلیم: اگر شرعی پردے، محفوظ ماحول اور حلال پیشے کا خیال رکھا جائے تو خواتین کا تعلیم حاصل کرنا (خاص طور پر طب، تدریس و سماجی خدمت) اور حلال کمائی کرنا بالکل جائز ہے؛ ان کا کمایا ہوا مال ان کی ذاتی ملکیت ہے۔',
            en: 'Education & Work: Seeking beneficial knowledge and working in Halal, safe, modest professions—especially teaching, healthcare, or home/remote enterprise—is completely lawful, and a woman retains full ownership of her earnings.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'لباس و حیا میں قرآنی معیار اپنائیں', en: 'Choose Modest, Non-Transparent Clothing' },
        detail: {
          ur: 'ایسی چادر، عبایا یا ساتر لباس پہنیں جو بال، گردن، سینے اور جسم کی ساخت کو وقار کے ساتھ چھپائے۔',
          en: 'Select loose, opaque garments with a proper head-covering that covers hair, neck, and chest gracefully.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'گھر کے اندر نامحرم رشتہ داروں سے احتیاط', en: 'Maintain Respectful Boundaries With Cousins & In-Laws' },
        detail: {
          ur: 'جوائنٹ فیملی میں دیور، جیٹھ اور کزنز کے ساتھ بے تکلفی یا خلوت (تنہائی میں ساتھ بیٹھنے) سے بچیں اور وقار والا لباس رکھیں۔',
          en: 'Avoid seclusion (Khalwah) or overly casual mixing with cousins and brothers-in-law even in extended households.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'حمل و رضاعت میں ڈاکٹر اور صحت کی حفاظت', en: 'Consult Physician on Fasting During Pregnancy' },
        detail: {
          ur: 'اگر ڈاکٹر روزہ رکھنے کو ماں یا بچے کے لیے نقصان دہ بتائے تو رخصت قبول کرتے ہوئے روزہ موخر کریں اور بعد میں قضا کریں۔',
          en: 'If a trusted physician advises against fasting while pregnant or breastfeeding, accept Allah’s concession and make up fasts later.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        24,
        31,
        'اور مومن عورتوں سے کہہ دیجیے کہ وہ اپنی نگاہیں نیچی رکھیں اور اپنی شرمگاہوں کی حفاظت کریں، اور اپنی زینت ظاہر نہ کریں سوائے اس کے جو خود ظاہر ہو جائے، اور اپنی اوڑھنیاں اپنے گریبانوں پر ڈالے رکھیں۔',
        'And tell the believing women to reduce [some] of their vision and guard their private parts and not expose their adornment except that which [necessarily] appears thereof and to wrap [a portion of] their headcovers over their chests.',
        {
          ur: 'حیا، نگاہ کی حفاظت اور سینے پر اوڑھنی ڈالنے کا بنیادی قرآنی حکم۔',
          en: 'Primary Quranic mandate establishing lowering the gaze, modesty, and proper Hijab.',
        }
      ),
      quranRef(
        33,
        59,
        'اے نبی! اپنی بیویوں، اپنی بیٹیوں اور مومنوں کی عورتوں سے فرما دیجیے کہ وہ اپنے اوپر اپنی چادروں کے پلّو لٹکا لیا کریں؛ یہ اس کے زیادہ قریب ہے کہ وہ پہچان لی جائیں تو انہیں ایذا نہ دی جائے۔',
        'O Prophet, tell your wives and your daughters and the women of the believers to bring down over themselves [part] of their outer garments. That is more suitable that they will be known and not be abused.',
        {
          ur: 'خواتین کے باہر نکلتے وقت باوقار چادر/جلباب اور تحفظ کی حکمت کا بیان۔',
          en: 'Explains the outer garment (Jilbab) and its purpose: honorable recognition and protection from harassment.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1080', {
        ur: 'خاتون کی حفاظت کی خاطر محرم کے بغیر طویل سفر کی ممانعت اور سفرِ عبادت و عام سفر کا شرعی اصول۔',
        en: 'Establishes the protective guideline against a woman traveling long distances alone without a Mahram.',
      }),
      hadithRef('bukhari-5273', {
        ur: 'اسلام میں عورت کو اپنے جذبات اور حقوق نبی کریم ﷺ کے سامنے آزادانہ پیش کرنے اور قانونی حق لینے کی عزت ملی۔',
        en: 'Illustrates the agency and voice Muslim women exercised directly with the Prophet ﷺ.',
      }),
    ],
    faqs: [
      {
        id: 'women-q1',
        question: {
          ur: 'کیا حاملہ یا دودھ پلانے والی عورت روزہ چھوڑنے پر صرف قضا کرے گی یا فدیہ بھی دے گی؟',
          en: 'Must a pregnant or breastfeeding woman who skips fasting make up fasts (Qaza), pay Fidyah, or both?',
        },
        answer: {
          ur: 'ائمہِ اربعہ میں سے امام ابو حنیفہؒ کے نزدیک صرف قضا لازم ہے (جب طاقت آئے)، امام شافعیؒ و امام احمدؒ کے نزدیک اگر صرف بچے کے خوف سے چھوڑا تو قضا کے ساتھ فدیہ بھی ہے، جبکہ ابن عباسؓ کا قول فدیہ کا بھی منقول ہے۔ آسان اور جمہور کے نزدیک معتبر عمل بعد میں قضا کر لینا ہے (اور استطاعت ہو تو احتیاطاً فدیہ بھی دیا جا سکتا ہے)۔',
          en: 'According to Hanafi and several scholars, only Qaza (making up missed fasts later) is required; Shafi’i/Hanbali jurists add Fidyah if skipped solely out of fear for the child. Making up the fasts when able is the standard practice.',
        },
        reference: 'Qur’an 2:184–185 & Classical Fiqh',
      },
      {
        id: 'women-q2',
        question: {
          ur: 'کیا مسجدوں میں خواتین کو نماز پڑھنے جانے کی اجازت ہے؟',
          en: 'Are Muslim women permitted to attend prayers in the mosque?',
        },
        answer: {
          ur: 'جی ہاں! صحیح بخاری و مسلم میں نبی ﷺ کا واضح حکم ہے: “اللہ کی بندیوں کو اللہ کی مسجدوں سے مت روکو۔” اگر مسجد میں باپردہ و محفوظ انتظام ہو تو عورتیں جماعت یا جمعہ کے لیے جا سکتی ہیں، تاہم گھر میں ان کی نماز پڑھنا بھی اتنا ہی بااجر اور افضل قرار دیا گیا ہے (سوائے مسجد کے باعلم خطبے و عبادت کے شوق کے)۔',
          en: 'Yes! Sahih Bukhari & Muslim state: “Do not prevent the female servants of Allah from Allah’s mosques.” While praying at home carries great merit, attending well-arranged mosques for Salah and Jumuah is authentically permitted.',
        },
        reference: 'Sahih al-Bukhari 900 / Sahih Muslim 442',
      },
      {
        id: 'women-q3',
        question: {
          ur: 'کیا دیور یا جیٹھ کے سامنے گھر میں بغیر دوپٹے یا حجاب کے رہنا جائز ہے؟',
          en: 'Is it permissible for a woman to be uncovered before her brother-in-law (husband’s brother)?',
        },
        answer: {
          ur: 'نہیں۔ دیور اور جیٹھ شرعی محرم نہیں ہیں؛ صحیح بخاری (5232) میں نبی ﷺ نے دیور کے ساتھ تنہائی یا بے تکلفی کو سخت خطرے (الحمو الموت) سے تعبیر فرمایا۔ گھر میں باحیا اوڑھنی اور خلوت سے اجتناب ضروری ہے۔',
          en: 'No. Brothers-in-law are non-Mahrams; Sahih Bukhari 5232 specifically warns against free mixing or seclusion with in-laws. Modest covering and proper boundaries must be kept.',
        },
        reference: 'Sahih al-Bukhari 5232',
      },
      {
        id: 'women-q4',
        question: {
          ur: 'کیا عورت اپنی کمائی اپنے والدین یا ذاتی ضروریات پر شوہر کی اجازت کے بغیر خرچ کر سکتی ہے؟',
          en: 'May a working woman spend her own earnings on her parents or personal needs without her husband’s permission?',
        },
        answer: {
          ur: 'جی ہاں! اسلام میں عورت اپنی ذاتی کمائی، مہر اور وراثت کی مکمل مالک ہے۔ وہ شوہر کے بجائے اپنے حلال مال سے والدین، صدقہ یا ذاتی ضروریات میں خرچ کرنے میں آزاد ہے، البتہ باہمی مشورہ گھر کے سکون کے لیے بہتر ہے۔',
          en: 'Yes. A woman has full independent ownership of her earned income, Mahr, and inheritance, and may spend it lawfully on her parents or personal needs without coercion.',
        },
        reference: 'Qur’an 4:32',
      },
      {
        id: 'women-q5',
        question: {
          ur: 'کیا عورت بغیر سر ڈھانپے یا تنگ لباس میں نماز پڑھ سکتی ہے؟',
          en: 'Can a woman pray Salah without a head-covering or in form-fitting clothes?',
        },
        answer: {
          ur: 'چہرے اور ہتھیلیوں (اور حنفیہ کے ہاں قدموں) کے سوا عورت کا پورا جسم—بشمول بال، گردن اور بازو—نماز میں ڈھانپنا فرض ہے، چاہے گھر میں اکیلے پڑھ رہی ہو۔ باریک یا انتہائی چست لباس میں نماز مکروہ/ناقص ہوتی ہے۔',
          en: 'Even when praying completely alone at home, a woman must cover her hair, neck, arms, and body down to the ankles in loose, opaque garments (leaving only face and hands uncovered).',
        },
        reference: 'Sunan Abi Dawud 641 (Sahih)',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'سسرال میں رشتے داری کی وجہ سے کزنز، دیور یا بہنوئی سے پردے کو غیر ضروری سمجھنا۔',
          en: 'Ignoring modesty rules before cousins, brothers-in-law, or sisters’ husbands.',
        },
        correction: {
          ur: 'جن مردوں سے شرعاً نکاح ممکن ہو سکتا ہے وہ سب نامحرم ہیں؛ باوقار پردہ اور نگاہ کی حفاظت لازم ہے۔',
          en: 'Any male outside the permanent Mahram list (parents, brothers, sons, uncles, nephews, father-in-law) requires modest Hijab and respectful boundaries.',
        },
        reference: 'Qur’an 24:31',
      },
      {
        mistake: {
          ur: 'عورتوں کو مسجد یا دینی دروس سے روکنا جبکہ بازاروں میں جانے کی مکمل اجازت ہو۔',
          en: 'Forbidding women from attending mosques or religious classes while shopping markets remain unrestricted.',
        },
        correction: {
          ur: 'اسلامی حدود و پردے کے ساتھ مسجد اور دینی علم کی مجالس میں شرکت خواتین کا شرعی حق ہے۔',
          en: 'Attending mosques and authentic Islamic classes modestly is an established right affirmed by the Prophet ﷺ.',
        },
        reference: 'Sahih al-Bukhari 900',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'محرم کے بغیر حج و سفر پر فقہی تنوع', en: 'Traveling Without a Mahram for Hajj/Necessity' },
        body: {
          ur: 'حنفی و حنبلی فقہ میں سفرِ حج کے لیے بھی محرم شرط ہے، جبکہ شافعی و مالکی فقہ میں محفوظ بااعتماد خواتین کے قافلے میں فرضی حج کی اجازت موجود ہے۔ اپنی ضرورت اور مسلکی رہنمائی کے مطابق مفتی سے مشورہ کریں۔',
          en: 'Hanafi and Hanbali jurists require a Mahram even for Hajj, whereas Shafi’i and Maliki jurists permit obligatory Hajj with trustworthy female companions. Consult a scholar for exceptional necessity cases.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Aurton ka parda hijab mahram',
      'Women Fiqh: Hijab, Mahram Travel & Rights — Lectures',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 22. HALAL, HARAM & ZABIHA
  {
    id: 'zabiha-halal-haram-ghiza',
    categoryId: 'halal-haram-khana',
    subcategoryId: 'halal-zabiha',
    title: {
      ur: 'حلال و حرام کی پہچان، ذبیحہ، مشکوک اجزاء، اسراف اور کھانے پینے کے آداب',
      en: 'Halal & Haram Recognition, Zabiha, Ingredients, Eating Manners & No Fraud',
    },
    shortSubtitle: {
      ur: 'طیب و حلال غذا کے اصول، شرعی ذبیحہ، شراب و خنزیر کی حرمت، ای-کوڈز/جیلیٹن اور کھانے پینے کی سنتیں',
      en: 'Wholesome Halal food rules, proper Islamic slaughter, avoiding intoxicants/hidden derivatives, no waste & table etiquette',
    },
    briefIntro: {
      ur: 'حلال اور پاک (طیب) غذا کھانا قبولیتِ دعا، عبادت میں خشوع اور روحانی پاکیزگی کی بنیادی شرط ہے۔ قرآنِ کریم نے اللہ کے نام پر ذبح کیے گئے حلال جانوروں، پاک مشروبات اور اعتدال سے کھانے کا حکم دیا جبکہ مردار، بہتا ہوا خون، خنزیر، شراب/نشہ آور اشیاء اور غیر اللہ کے نام کے ذبیحے کو حرام قرار دیا ہے۔ اس مضمون میں ذبیحہ کے اصول، جدید غذائی اجزاء کی تحقیق اور کھانے پینے کے مسنون آداب پیش کیے گئے ہیں۔',
      en: 'Consuming pure and lawful (Halal & Tayyib) sustenance directly impacts spiritual wellbeing and answered prayers. The Qur’an commands eating pure food while prohibiting carrion, flowing blood, pork, intoxicants, and animals slaughtered in other than Allah’s name. This guide outlines Zabiha conditions, inspecting modern food additives, avoiding waste (Israf), and prophetic dining etiquette.',
    },
    explanationSections: [
      {
        id: 'halal-haram-zabiha-rules',
        heading: {
          ur: 'حلال و حرام کے قرآنی اصول اور شرعی ذبیحہ کی شرائط',
          en: 'Quranic Principles of Halal/Haram & Zabiha Requirements',
        },
        body: {
          ur: 'اسلام میں عمومی اصول یہ ہے کہ کھانے پینے کی تمام پاک چیزیں حلال ہیں جب تک نص سے کسی چیز کی حرمت ثابت نہ ہو۔ البتہ گوشت کے حلال ہونے کے لیے ضروری ہے کہ جانور خود حلال ہو (مثلاً گائے، بکری، اونٹ، مرغی، مچھلی) اور مچھلی/ٹڈی کے علاوہ باقی حلال جانوروں کو شرعی طریقے سے ذبح کیا جائے۔',
          en: 'In Islamic jurisprudence, all pure plant and permitted food items are lawful unless explicitly prohibited. For land animals and poultry, however, both the species must be Halal and it must undergo proper Islamic slaughter (Zabiha)—except seafood/fish, which are lawful without slaughter.',
        },
        bullets: [
          {
            ur: 'ذبح کرنے والا مسلمان (یا اصل اہلِ کتاب جو اللہ کے نام پر ذبح کرے) عاقل ہو اور ذبح کے وقت بسم اللہ اللہ اکبر کہہ کر تیز چھری سے گلے کی چار رگوں (سانس و خوراک کی نالی اور دو بڑی شہ رگیں) کو کاٹے۔',
            en: 'Slaughterer Requirements: A sane Muslim (or true Ahl al-Kitab invoking Allah’s name) swiftly severs the trachea, esophagus, and jugular veins with a sharp blade while pronouncing Bismillah.',
          },
          {
            ur: 'جھٹکا (بغیر اللہ کے نام یا سر الگ کرنے والا غیر مسلم طریقہ)، بجلی/بے ہوشی سے ذبح سے پہلے جانور کا مر جانا، یا غیر اللہ (مزار/دیوی) کے نام پر ذبح شدہ گوشت قطعاً حرام ہے۔',
            en: 'Prohibited Meat: Animals killed by stunning before slaughter, strangulation, blunt blow, Jhatka, or slaughtered in the name of saints, idols, or anyone besides Allah are strictly Haram.',
          },
          {
            ur: 'دریائی جانور (مچھلی) بغیر ذبح کے بھی حلال ہیں؛ جبکہ درندے (کچلی والے جانور جیسے شیر، کتا، بلی) اور پنجوں سے شکار کرنے والے پرندے (عقاب، گدھ) صحیح حدیث کے مطابق حرام ہیں۔',
            en: 'Seafood like fish is Halal without slaughter, whereas carnivorous beasts with fangs and birds of prey with talons are prohibited in Sahih Hadith.',
          },
        ],
      },
      {
        id: 'modern-additives-adab-honesty',
        heading: {
          ur: 'مشکوک اجزاء (جیلیٹن/الکوہل)، اسراف اور تجارتی دیانت',
          en: 'Food Ingredients, Etiquette, Avoiding Israf & Commercial Honesty',
        },
        body: {
          ur: 'جدید پیکٹ بند غذاؤں اور ادویات میں بعض اوقات خنزیر یا حرام ذبیحے سے حاصل کردہ جیلیٹن، جانور کی چربی یا نشہ آور الکوہل شامل ہوتا ہے۔ مسلمان کی ذمہ داری ہے کہ مشکوک اشیاء سے اجتناب کرے اور مصدقہ حلال لیبل یا اجزاء کی جانچ کرے۔',
          en: 'Processed foods and capsules sometimes contain pork- or non-Zabiha-derived gelatin, animal shortenings (E471/Lard), or intoxicant alcohol. Checking ingredients and opting for verified Halal-certified or plant-based alternatives reflects prophetic caution against doubtful things.',
        },
        bullets: [
          {
            ur: 'حلال و حرام میں مشکوک چیز سے بچنا دین و عزت کی حفاظت ہے (صحیح بخاری 52: ان الحلال بین وان الحرام بین)۔',
            en: 'Sahih al-Bukhari 52 teaches: avoiding doubtful matters safeguards both one’s religion and honor.',
          },
          {
            ur: 'اسراف اور ملاوٹ: کھانا ضائع کرنا شیطانی فضول خرچی ہے؛ اسی طرح دودھ، مصالحوں یا کھانے میں ملاوٹ اور وزن کم کرنا سخت حرام اور دھوکہ ہے۔',
            en: 'Wasting edible food (Israf) and adulterating food or tampering with weights violate explicit Quranic prohibitions.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'بسم اللہ پڑھ کر دائیں ہاتھ سے کھائیں', en: 'Say Bismillah & Eat With the Right Hand' },
        detail: {
          ur: 'کھانے سے پہلے ہاتھ دھوئیں، بسم اللہ پڑھیں، دائیں ہاتھ سے اپنے سامنے سے کھائیں اور برتن صاف کریں تاکہ برکت رہے۔',
          en: 'Wash hands, say Bismillah (or Bismillahi awwalahu wa akhirahu if forgotten at start), eat with your right hand from in front of you.',
        },
        arabicDuaOrPhrase: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
      },
      {
        stepNumber: 2,
        title: { ur: 'پیکٹ والی اشیاء کے اجزاء غور سے پڑھیں', en: 'Verify Ingredients & Zabiha Sources' },
        detail: {
          ur: 'غیر مسلم ممالک میں گوشت صرف مصدقہ حلال ذبیحہ اسٹور سے لیں اور بسکٹ، کیک یا جیلی میں جیلیٹن، چربی اور الکوہل کی جانچ کریں۔',
          en: 'Ensure meat comes from verified Muslim Zabiha suppliers and check labels for animal gelatin, lard, rennet, or alcohol.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'جانور پر رحم اور کھانے کے بعد شکر', en: 'Show Mercy to Animals & Thank Allah' },
        detail: {
          ur: 'جانور ذبح کرتے وقت چھری تیز رکھیں اور دوسرے جانوروں کے سامنے ذبح نہ کریں؛ کھانے سے فارغ ہو کر الحمدللہ پڑھیں۔',
          en: 'Sharpen the blade well away from the animal’s sight per Sahih Muslim 5055, and praise Allah upon finishing every meal.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        168,
        'اے لوگو! زمین میں جو کچھ حلال اور پاکیزہ ہے وہ کھاؤ، اور شیطان کے قدموں کے پیچھے نہ چلو؛ بے شک وہ تمہارا کھلا دشمن ہے۔',
        'O mankind, eat from whatever is on earth [that is] lawful and good and do not follow the footsteps of Satan. Indeed, he is to you a clear enemy.',
        {
          ur: 'انسانیت کے لیے حلال اور طیب (صحت بخش و پاک) غذا اختیار کرنے کا عمومی قرآنی حکم۔',
          en: 'Commands humanity to consume what is both religiously lawful (Halal) and wholesome/pure (Tayyib).',
        }
      ),
      quranRef(
        5,
        3,
        'تم پر حرام کیا گیا ہے مردار، اور (بہتا ہوا) خون، اور خنزیر کا گوشت، اور وہ جانور جس پر اللہ کے سوا کسی اور کا نام پکارا گیا ہو۔۔۔ سوائے اس کے جسے تم نے (مرنے سے پہلے) شرعی طریقے سے ذبح کر لیا۔',
        'Prohibited to you are dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah... except what you [are able to] slaughter [before its death].',
        {
          ur: 'گوشت کی حرمت و حلت کی تمام بنیادی اقسام کو بیان کرنے والی جامع ترین آیت۔',
          en: 'Lists core meat prohibitions—carrion, poured blood, pork, and animals not slaughtered in Allah’s name.',
        }
      ),
      quranRef(
        7,
        31,
        'اور کھاؤ اور پیو مگر اسراف (حد سے تجاوز) نہ کرو، بے شک اللہ اسراف کرنے والوں کو پسند نہیں کرتا۔',
        'And eat and drink, but be not excessive. Indeed, He likes not those who commit excess.',
        {
          ur: 'کھانے پینے میں اعتدال اور فضول خرچی و ضیاع سے بچنے کی صریح قرآنی تعلیم۔',
          en: 'Forbids wastefulness and excess in food and drink.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-zabiha-ihsan', {
        ur: 'نبی کریم ﷺ کا حکم کہ ذبح کرتے وقت بھی جانور کے ساتھ احسان کیا جائے اور تیز چھری سے تکلیف کم کی جائے۔',
        en: 'Commands excellence and mercy even during slaughter by sharpening the blade and relieving the animal quickly.',
      }),
      hadithRef('bukhari-52', {
        ur: 'حلال و حرام کے درمیان مشتبہ چیزوں سے بچنے کا اصول جو جدید غذائی اجزاء میں رہنمائی کرتا ہے۔',
        en: 'The golden rule for avoiding doubtful ingredients and protecting spiritual integrity.',
      }),
    ],
    faqs: [
      {
        id: 'food-q1',
        question: {
          ur: 'غیر مسلم ممالک میں مکینیکل (مشینی) ذبیحہ یا اہلِ کتاب کا گوشت کھانے کا کیا حکم ہے؟',
          en: 'What is the ruling on machine-slaughtered meat or supermarket meat in non-Muslim countries?',
        },
        answer: {
          ur: 'قرآن (5:5) میں حقیقی اہلِ کتاب کا ذبیحہ اس شرط پر حلال کہا گیا ہے کہ وہ اللہ کے نام پر صحیح ذبح ہو، نہ کہ جھٹکے، دم گھونٹنے یا پہلے کرنٹ سے مرنے کے بعد؛ آج کے اکثر مغربی سپر مارکیٹوں میں ذبح سے پہلے شدید الیکٹرک یا مشینی جھٹکے سے جانور مر جاتا ہے یا اللہ کا نام نہیں لیا جاتا، اس لیے مسلمانوں کے مصدقہ دستی ذبیحہ کا ہی اہتمام کیا جائے۔ مشینی ذبیحہ کے بارے میں اکثر محققین نے عدمِ جواز یا سخت احتیاط کا فتویٰ دیا ہے۔',
          en: 'While Qur’an 5:5 allows true Ahl al-Kitab slaughter if done validly without prior lethal stunning or invoking other names, most commercial non-Halal slaughterhouses today use lethal stunning or omit Allah’s name. Most scholars strictly prefer verified Muslim hand-slaughtered Zabiha over mechanical blades.',
        },
        reference: 'Qur’an 5:3–5 & Islamic Fiqh Academy',
      },
      {
        id: 'food-q2',
        question: {
          ur: 'کیا جیلیٹن والی کینڈی، کیپسول یا بسکٹ کھانا جائز ہے؟',
          en: 'Are candies, jellies, or capsules containing gelatin Halal?',
        },
        answer: {
          ur: 'جیلیٹن اگر حلال ذبح شدہ جانور یا پودوں اور مچھلی سے حاصل کی گئی ہو تو حلال ہے۔ اگر خنزیر یا غیر شرعی ذبیحے سے بنی ہو تو حرام ہے۔ جب تک پیکٹ پر حلال تصدیق یا نباتاتی ہونے کی وضاحت نہ ہو، مشکوک جیلیٹن سے پرہیز کریں۔',
          en: 'Gelatin is Halal only when sourced from Halal-slaughtered animals, fish, or plants; gelatin from pork or non-Zabiha cattle is unlawful unless clearly certified Halal or plant-based.',
        },
        reference: 'Sahih al-Bukhari 52',
      },
      {
        id: 'food-q3',
        question: {
          ur: 'سونا یا چاندی کے برتنوں میں کھانا پینا جائز ہے یا منع؟',
          en: 'Can Muslims eat or drink from gold or silver utensils?',
        },
        answer: {
          ur: 'نہیں۔ صحیح بخاری و مسلم میں نبی کریم ﷺ نے سونے اور چاندی کے برتنوں میں کھانے پینے سے سختی سے منع فرمایا ہے، خواہ مرد ہوں یا خواتین۔ عام اسٹیل، مٹی، شیشے یا سیرامک کے برتن استعمال کریں۔',
          en: 'No. Authentic Hadith in Bukhari and Muslim strictly prohibit eating or drinking from gold or silver vessels for both men and women.',
        },
        reference: 'Sahih al-Bukhari 5426',
      },
      {
        id: 'food-q4',
        question: {
          ur: 'کھانے پینے میں عیب نکالنے یا ضائع کرنے کے بارے میں سنت کیا ہے؟',
          en: 'What is the Sunnah regarding criticizing food or throwing leftovers?',
        },
        answer: {
          ur: 'صحیح بخاری (5409) کے مطابق نبی اکرم ﷺ نے کبھی کھانے میں عیب نہیں نکالا؛ اچھا لگتا تو کھا لیتے اور نہ پسند ہوتا تو خاموشی سے چھوڑ دیتے۔ اسی طرح گرے ہوئے لقمے کو صاف کر کے کھانا اور بچا ہوا کھانا ضائع کرنے کے بجائے کسی ضرورت مند یا جانور تک پہنچانا سنت ہے۔',
          en: 'The Prophet ﷺ never criticized food: if he liked it he ate it, and otherwise left it silently (Bukhari 5409). Clean and store leftovers responsibly instead of discarding edible food.',
        },
        reference: 'Sahih al-Bukhari 5409',
      },
      {
        id: 'food-q5',
        question: {
          ur: 'کیا ہنگامی بیماری کی دوا میں معمولی الکوہل کی اجازت ہوتی ہے؟',
          en: 'What if an essential medicine contains small medicinal alcohol?',
        },
        answer: {
          ur: 'سب سے پہلے بغیر الکوہل والا متبادل شربت یا گولی تلاش کرنا لازم ہے۔ اگر کوئی جان بچانے والی یا ناگزیر دوا بغیر الکوہل کے بالکل دستیاب نہ ہو اور اس میں انتہائی قلیل مقدار بطورِ محلل ہو جس سے نشہ نہ آئے، تو اکثر معاصر فقہاء بوقتِ اضطرار ڈاکٹر کے مشورے سے اجازت دیتے ہیں۔',
          en: 'Always choose an alcohol-free medical alternative first. Only when no lawful alternative exists for serious illness and the non-intoxicating trace acts purely as a solvent do contemporary jurists permit use by necessity under medical advice.',
        },
        reference: 'Qur’an 2:173 (Principle of Necessity)',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'شادی بیاہ یا دعوتوں میں پلیٹیں بھر کر آدھا کھانا کوڑے دان میں پھینک دینا۔',
          en: 'Piling plates high at weddings/buffets and discarding half the food.',
        },
        correction: {
          ur: 'صرف اتنا لیں جتنا کھا سکیں؛ رزق کی ناقدری اور اسراف اللہ کی ناراضی اور نعمت کے زوال کا سبب ہے۔',
          en: 'Take only small portions you will genuinely finish; wasting food violates gratitude and Qur’an 7:31.',
        },
        reference: 'Qur’an 7:31',
      },
      {
        mistake: {
          ur: 'گوشت کی حلت پر توجہ دینا مگر کمائی کے حلال یا حرام ہونے کی پرواہ نہ کرنا۔',
          en: 'Checking meat labels carefully while neglecting whether one’s income is Halal.',
        },
        correction: {
          ur: 'چوری، رشوت، سود یا دھوکے کے پیسے سے خریدا گیا ذبیحہ بھی روحانی طور پر برکت سے محروم کر دیتا ہے؛ حلال لقمہ کمائی اور جنس دونوں سے حلال ہونا چاہیے۔',
          en: 'True Halal food requires both a permissible item and lawful, honest earnings.',
        },
        reference: 'Sahih Muslim 1015',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'پراونز (جھینگا) اور سمندری اشیاء میں اختلاف', en: 'Seafood & Prawns/Shrimp Juristic View' },
        body: {
          ur: 'جمہور ائمہ (شافعی، مالکی، حنبلی) قرآن (5:96) کی عمومیت سے جھینگے اور کیکڑے وغیرہ کو سمندری شکار مان کر حلال کہتے ہیں، جبکہ فقہِ حنفی میں صرف مچھلی (بغیر دیگر سمندری کیڑوں کے) حلال اور جھینگے میں اختلافِ رائے پایا جاتا ہے۔',
          en: 'Shafi’i, Maliki, and Hanbali jurists deem all sea creatures Halal under Qur’an 5:96, whereas Hanafi fiqh restricts seafood to fish (with differing Hanafi opinions on whether shrimp/prawns qualify as fish).',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Zabiha halal haram ghiza ke masail',
      'Halal, Haram Food & Zabiha — Educational Guide',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 23. BUSINESS, RIBA & FINANCE
  {
    id: 'sood-riba-aur-jaiz-karobar',
    categoryId: 'tijarat-business-maali',
    subcategoryId: 'trade-riba-loans',
    title: {
      ur: 'حلال کمائی، سود (ربا) کی حرمت، بینک انٹرسٹ، قرض، شراکت اور دیانتداری',
      en: 'Halal Earnings, Prohibition of Riba, Bank Interest, Loans & Trade Ethics',
    },
    shortSubtitle: {
      ur: 'سود کے خلاف قرآنی اعلانِ جنگ، قرض و ادھار کے آداب، شراکتِ کاروبار، آن لائن فری لانسنگ اور مزدور کے حقوق',
      en: 'Quranic warning against Riba, bank interest, ethical trade, contracts, online freelancing & fair wages',
    },
    briefIntro: {
      ur: 'اسلامی معاشی نظام کی بنیاد عدل، باہمی رضامندی، محنت و شراکت اور دھوکہ دہی و استحصال کے خاتمے پر قائم ہے۔ قرآنِ کریم میں سود (ربا) کو اللہ اور اس کے رسول ﷺ کے خلاف کھلی جنگ قرار دیا گیا ہے۔ اس مضمون میں سود اور حلال منافع کا فرق، بینک انٹرسٹ و فنانسنگ، تحریری قرض کے احکام، کاروباری دیانت، آن لائن کمائی (فری لانسنگ/ای کامرس) اور مزدور کی اجرت کے شرعی اصول بیان کیے گئے ہیں۔',
      en: 'Islamic finance rests upon justice, mutual consent, honest risk-sharing, and preventing exploitation. The Qur’an issues its sternest warning against Riba (usury/interest), equating persistence in it to war against Allah and His Messenger ﷺ. This guide explains the crucial difference between trade profit and Riba, bank interest, written loan contracts, business partnerships, digital freelancing ethics, and workers’ wage rights.',
    },
    explanationSections: [
      {
        id: 'riba-vs-halal-trade',
        heading: {
          ur: 'سود (ربا) کی حرمت اور حلال تجارت سے اس کا فرق',
          en: 'Absolute Prohibition of Riba vs Permissible Trade Profit',
        },
        body: {
          ur: 'سورۃ البقرہ (۲:۲۷۵) میں کفار کے اس اعتراض کا رد کیا گیا کہ تجارت بھی تو سود ہی کی طرح ہے۔ اللہ تعالیٰ نے واضح فرمایا کہ اس نے بیع (تجارت) کو حلال اور ربا (سود) کو حرام قرار دیا ہے۔ تجارت میں حقیقی اثاثہ، محنت، نقصان کا رسک اور خرید و فروخت شامل ہوتی ہے، جبکہ سود میں صرف وقت گزرنے یا رقم ادھار دینے پر بغیر کسی رسک یا شریکِ نقصان بنے مقررہ اضافہ وصول کیا جاتا ہے۔',
          en: 'Qur’an 2:275 refutes equating commerce with interest: Allah permitted trade and forbade Riba. Legitimate commerce exchanges real goods/services and shares genuine business risk, whereas Riba charges guaranteed excess purely on loaned money without sharing ownership risk.',
        },
        bullets: [
          {
            ur: 'قرضِ حسنہ پر کسی بھی قسم کا متعین مالی فائدہ یا سالانہ شرحِ سود (چاہے کنزیومر لون ہو، کریڈٹ کارڈ سود ہو یا سودی سیونگ اکاؤنٹ) ربا اور حرام ہے۔',
            en: 'Any pre-stipulated interest on loans—including bank interest accounts, credit card late interest, or conventional loans—falls under prohibited Riba.',
          },
          {
            ur: 'قرض لکھنے کا قرآنی حکم (2:282): جب مقررہ مدت تک ادھار لین دین ہو تو اسے تحریر میں لانا اور دو گواہ بنانا بہترین شرعی حفاظت ہے تاکہ بعد میں جھگڑا نہ ہو۔',
            en: 'Written Contracts (Qur’an 2:282): Documenting deferred debts clearly with witnesses protects brotherhood and prevents financial disputes.',
          },
          {
            ur: 'ناپ تول میں کمی، عیب چھپانا اور جھوٹی قسم کھا کر مال بیچنا حرام اور مال کی برکت ختم کرنے کا سبب ہے۔',
            en: 'Shortchanging weights/measures, concealing product defects, and false oaths strip all spiritual blessing from commerce.',
          },
        ],
      },
      {
        id: 'partnerships-digital-labor',
        heading: {
          ur: 'شراکت، آن لائن کاروبار، پرائز بانڈ اور مزدور کے حقوق',
          en: 'Partnerships, Digital Work, Prize Bonds & Labor Justice',
        },
        body: {
          ur: 'شراکت (مشارکہ/مضاربہ) میں منافع کا فیصد (مثلاً 60/40 یا 50/50) شروع میں طے ہونا ضروری ہے، جبکہ نقصان سرمائے کے تناسب سے برداشت ہوتا ہے؛ نفع کی متعین رقم مقرر کر دینا شراکت کو سودی بنا دیتا ہے۔ اسی طرح انعامی پرائز بانڈ یا لاٹری جوئے/سود کے مشابہ ہونے کی وجہ سے ناجائز ہے۔',
          en: 'In valid Islamic partnerships (Musharakah/Mudarabah), profit is shared by an agreed percentage ratio of actual profit—never a guaranteed fixed dollar amount—while financial losses are borne proportionally to capital. Gambling-style lotteries and conventional prize bonds are forbidden.',
        },
        bullets: [
          {
            ur: 'آن لائن بزنس، ای کامرس اور فری لانسنگ: اگر کام خود حلال ہو (مثلاً ویب ڈیزائن، کوڈنگ، حلال پروڈکٹس کی فروخت، تدریس) اور سودی/فحش/جوا پلیٹ فارمز کی پروموشن نہ ہو تو یہ مکمل حلال کمائی ہے۔ ڈراپ شپنگ میں بائع کے قبضے/اجازت اور صحیح تفصیل کی شرط پوری کرنا ضروری ہے۔',
            en: 'Digital Commerce & Freelancing: Lawful when providing real permissible services/products honestly without supporting gambling, Riba, or unethical content. In e-commerce/dropshipping, avoid selling unowned items misleadingly without authorized supply or clear agency.',
          },
          {
            ur: 'مزدور اور ملازم کا حق: کام شروع ہونے سے پہلے اجرت طے کرنا اور کام مکمل ہوتے ہی پسینہ خشک ہونے سے پہلے مزدوری ادا کرنا مسنون اور واجب ہے۔',
            en: 'Worker Justice: Clearly agree on wages before work begins and pay employees promptly without unjust delay.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سودی بینک اکاؤنٹس اور لون بند کریں', en: 'Avoid Interest-Bearing Accounts & Loans' },
        detail: {
          ur: 'عام کرنٹ اکاؤنٹ یا مستند شرعی اصولوں پر مبنی اسلامی بینکاری (جہاں باقاعدہ شریعہ آڈٹ ہو) استعمال کریں؛ ماضی میں اگر سودی رقم اکاؤنٹ میں آ چکی ہو تو خود کھانے کے بجائے بغیر ثواب کی نیت سے غریبوں پر صدقہ کر کے جان چھڑائیں۔',
          en: 'Keep money in zero-interest current accounts or strictly vetted Islamic instruments; any unintentional interest received must never be used personally, rather purged to charity without expecting reward.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'خرید و فروخت میں ہر عیب صاف بتائیں', en: 'Disclose Defects & Write Every Debt Down' },
        detail: {
          ur: 'سامان یا گاڑی بیچتے وقت اگر کوئی نقص معلوم ہو تو گاہک کو صاف بتا دیں اور ہر ادھار و شراکت کی واضح تحریر بنائیں۔',
          en: 'Honesty requires disclosing known flaws in goods before closing sales, and documenting all partnerships and loans in writing.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'کاروبار کا وقت پورا اور مزدوری وقت پر', en: 'Honor Work Hours & Pay Workers Promptly' },
        detail: {
          ur: 'ملازمت میں دفتر کے اوقاتِ کار میں ایمانداری سے کام کریں اور ماتحتوں کو پورا معاوضہ بروقت ادا کریں۔',
          en: 'Fulfill contracted work hours diligently as an employee, and pay subordinates fairly on schedule as an employer.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        275,
        'اللہ نے تجارت کو حلال کیا ہے اور سود کو حرام قرار دیا ہے۔',
        'Allah has permitted trade and has forbidden interest (Riba).',
        {
          ur: 'تجارت کے جواز اور سود کی قطعی حرمت کا بنیادی ترین قرآنی اصول۔',
          en: 'Draws the sharpest legal line between permissible trade and prohibited interest.',
        }
      ),
      quranRef(
        2,
        278,
        'اے ایمان والو! اللہ سے ڈرو اور جو سود باقی رہ گیا ہے اسے چھوڑ دو، اگر تم واقعی مومن ہو۔',
        'O you who have believed, fear Allah and give up what remains [due to you] of interest, if you should be believers.',
        {
          ur: 'باقی ماندہ تمام سودی مطالبات فوری ختم کرنے کا صریح حکم۔',
          en: 'Commands believers to relinquish all outstanding interest balances.',
        }
      ),
      quranRef(
        2,
        282,
        'اے ایمان والو! جب تم آپس میں کسی مقررہ مدت کے لیے قرض کا لین دین کرو تو اسے لکھ لیا کرو۔',
        'O you who have believed, when you contract a debt for a specified term, write it down.',
        {
          ur: 'قرض اور کاروباری معاہدوں کو تحریری دستاویز کی شکل دینے کی قرآنی ہدایت۔',
          en: 'Mandates writing down deferred financial obligations clearly to safeguard justice.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-riba-curse', {
        ur: 'سود کھانے، کھلانے، لکھنے اور اس پر گواہ بننے والوں پر نبی کریم ﷺ کی لعنت—جس سے سودی معاہدوں سے مکمل دوری ثابت ہوتی ہے۔',
        en: 'Warns that taking, paying, recording, or witnessing Riba are all equally condemned.',
      }),
      hadithRef('bukhari-2085', {
        ur: 'مسلم معاشرے میں سودی کمائی کے سنگین آخرت کے انجام کی تنبیہ۔',
        en: 'Highlights the grave spiritual consequences of consuming Riba.',
      }),
    ],
    faqs: [
      {
        id: 'fin-q1',
        question: {
          ur: 'کیا عام بینک میں کرنٹ اکاؤنٹ (بغیر سود کے) کھولنا اور اے ٹی ایم کارڈ استعمال کرنا جائز ہے؟',
          en: 'Is opening a non-interest current account for safekeeping money and transactions permissible?',
        },
        answer: {
          ur: 'جی ہاں! رقم کی حفاظت، تنخواہ منگوانے اور کاروباری ادائیگیوں کے لیے بغیر سود والا کرنٹ اکاؤنٹ استعمال کرنا جائز ہے، البتہ سود والا سیونگ یا فکسڈ ڈپازٹ اکاؤنٹ جائز نہیں۔',
          en: 'Yes. Using a zero-interest checking/current account for safekeeping salaries and payments is permissible; interest-bearing savings/fixed deposit accounts must be avoided.',
        },
        reference: 'Contemporary Fiqh Assemblies',
      },
      {
        id: 'fin-q2',
        question: {
          ur: 'کیا بینک سے سود پر گھر یا گاڑی لینا ضرورت یا مہنگائی کی وجہ سے جائز ہو سکتا ہے؟',
          en: 'Are conventional bank mortgages or car loans permissible due to inflation or renting costs?',
        },
        answer: {
          ur: 'سودی قرض پر گھر یا گاڑی لینا شدید سودی معاہدہ ہے جس کی محض کرایہ بچانے یا آسائش کے لیے اجازت نہیں۔ بعض مغربی ممالک کے فقہی اداروں میں غیر معمولی شدید اضطرار کے تحت اختلافی آراء ہیں، لیکن جمہور اہلِ علم اس سے اجتناب، کرایہ داری پر اکتفا اور غیر سودی ذرائع تلاش کرنے کا حکم دیتے ہیں۔',
          en: 'Conventional interest mortgages remain strictly prohibited for mere convenience or rent savings. While minor differing views exist among some Western councils for extreme dire housing necessity, the vast majority advise avoiding Riba completely.',
        },
        reference: 'Qur’an 2:278–279 & Muslim 4093',
      },
      {
        id: 'fin-q3',
        question: {
          ur: 'کیا قسطوں پر چیز مہنگی بیچنا بھی سود ہے؟',
          en: 'Is selling goods at a higher price for deferred installments considered Riba?',
        },
        answer: {
          ur: 'نہیں۔ اگر خرید و فروخت کے وقت قسطوں کی حتمی کل قیمت طے کر دی جائے اور قسط لیٹ ہونے پر اضافی جرمانہ (سود) عائد نہ کیا جائے تو نقد سے زائد قیمت پر قسطوں کی بیع جمہور فقہاء کے نزدیک جائز ہے—کیونکہ یہ سامان کی تجارت ہے، پیسے پر قرض نہیں۔',
          en: 'No. Selling a physical item on installments at an agreed fixed total price is permissible commerce—provided the price is fixed upfront at contract signing and no interest penalty increases upon late payment.',
        },
        reference: 'Four Sunni Schools Consensus on Murabaha/Installment Sale',
      },
      {
        id: 'fin-q4',
        question: {
          ur: 'شیئر مارکیٹ یا انعامی پرائز بانڈ میں سرمایہ کاری کا حکم کیا ہے؟',
          en: 'What is the ruling on stock market investing and government prize bonds?',
        },
        answer: {
          ur: 'پرائز بانڈ میں قرعہ اندازی سود اور جوئے سے مشابہ ہونے کے باعث جمہور علماء کے نزدیک حرام ہے۔ جبکہ شیئر مارکیٹ میں صرف حلال کاروبار کرنے والی کمپنیوں (جن کا بنیادی کام سود، شراب، جوا یا حرام اشیاء نہ ہو اور سودی قرض کم ترین حد میں ہو) کے طویل مدتی شیئرز میں شریعت کے سخت اصولوں کے مطابق سرمایہ کاری کے لیے ماہر مفتی/اسلامی فنانس ایڈوائزر سے رہنمائی لی جا سکتی ہے۔',
          en: 'Prize bonds are broadly prohibited as akin to Riba and Maysir (gambling). Stock ownership is lawful only in genuinely Halal-sector businesses meeting strict Islamic financial screening criteria, avoiding speculative gambling.',
        },
        reference: 'AAOIFI / Islamic Fiqh Academy Standards',
      },
      {
        id: 'fin-q5',
        question: {
          ur: 'مقروض اگر تنگدست ہو تو قرض خواہ کو کیا کرنا چاہیے؟',
          en: 'How should a lender treat a borrower experiencing genuine financial hardship?',
        },
        answer: {
          ur: 'قرآنِ کریم (2:280) میں حکم ہے کہ اگر مقروض تنگدست ہو تو اسے آسانی تک مہلت دو، اور اگر معاف کر دو تو یہ تمہارے لیے زیادہ بہتر ہے۔ قرض پر تاخیر کی وجہ سے رقم بڑھانا زمانہِ جاہلیت کا سود ہے۔',
          en: 'Qur’an 2:280 commands granting respite until ease returns—and remitting the debt in charity is even greater. Increasing the debt owed due to late repayment is the exact Riba of pre-Islamic times.',
        },
        reference: 'Qur’an 2:280',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'کاروبار میں سرمایہ لگاتے وقت ہر ماہ متعین منافع (مثلاً ہر لاکھ پر 5 ہزار روپے فکس) طے کرنا۔',
          en: 'Investing in a friend’s business for a fixed monthly payout regardless of actual profit or loss.',
        },
        correction: {
          ur: 'متعین فائدہ شرعی شراکت نہیں بلکہ سودی قرض ہے؛ شراکت میں اصل منافع کا فیصد (جیسے منافع کا 30%) طے ہوتا ہے۔',
          en: 'Guaranteed fixed returns turn investment into Riba; valid partnerships share an agreed percentage of realized profit only.',
        },
        reference: 'Fiqh of Mudarabah',
      },
      {
        mistake: {
          ur: 'دفتر کے وقت میں ذاتی کام کرنا یا جعلی میڈیکل/ٹیکس بل جمع کرانا۔',
          en: 'Doing private work on employer hours or submitting inflated reimbursement bills.',
        },
        correction: {
          ur: 'یہ خیانت اور حرام کمائی میں شامل ہے؛ جس وقت کی تنخواہ طے ہے اس میں پوری امانتداری ضروری ہے۔',
          en: 'Both misusing paid hours and faking invoices breach trust (Amanah) and taint earnings.',
        },
        reference: 'Qur’an 4:58 & 83:1–3',
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'نئے کاروباری معاہدوں کی تصدیق', en: 'Verify Complex Financial Contracts' },
        body: {
          ur: 'اسلامی بینک پروڈکٹس، کرپٹو، ای کامرس ماڈلز یا بڑی کاروباری شراکت کے معاہدوں میں دستخط کرنے سے پہلے معاہدے کی مکمل شرائط کسی ماہرِ فقہ المعاملات یا مستند مفتی کو ضرور دکھائیں۔',
          en: 'Before signing complex Islamic banking products, partnerships, investment funds, or digital finance contracts, have the specific terms reviewed by a qualified scholar of Islamic finance.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Sood riba aur jaiz karobar',
      'Prohibition of Riba & Islamic Trade Ethics — Research',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 24. WIRASAT (INHERITANCE)
  {
    id: 'wirasat-ki-taqseem-ahkam',
    categoryId: 'wirasat-aur-jaidad',
    subcategoryId: 'wirasat-shares',
    title: {
      ur: 'وراثت کی تقسیم، ورثاء کے قرآنی حصے، قرض، وصیت اور حق تلفی کی وعید',
      en: 'Islamic Inheritance Distribution, Quranic Shares, Debts, Wills & Rights of Heirs',
    },
    shortSubtitle: {
      ur: 'سورۃ النساء کے مقررہ حصے، تقسیمِ ترکہ کی چار ترتیبیں، بیٹا و بیٹی کا حصہ اور بہنوں/بیٹیوں کو محروم کرنے کا عذاب',
      en: 'Fixed shares of Surah An-Nisa, order of estate settlement, 2:1 ratio explained & sin of depriving female heirs',
    },
    briefIntro: {
      ur: 'وراثت کے احکام اسلام کے ان قطعی قوانین میں سے ہیں جن کے حصے اللہ تعالیٰ نے خود قرآنِ مجید (سورۃ النساء 11، 12 اور 176) میں مقرر فرمائے ہیں اور انہیں “حدود اللہ” قرار دیا ہے۔ میت کے ترکے میں ہر حقدار وارث—چاہے بیٹا ہو یا بیٹی، بیوی ہو یا شوہر، ماں ہو یا باپ—کا مقررہ حصہ فوراً منتقل ہو جاتا ہے۔ اس مضمون میں تقسیمِ وراثت کی ترتیب، ورثاء کے حصے، وصیت و ہبہ کے حدود اور حق تلفی سے بچنے کی سخت تنبیہ بیان کی گئی ہے۔',
      en: 'Islamic inheritance law (Ilm al-Faraid) consists of explicit proportions ordained directly by Allah in Surah An-Nisa and termed “the limits of Allah.” Immediately upon a person’s death, every rightful heir—including daughters, sons, spouses, and parents—becomes entitled to their prescribed share. This guide explains the four-step settlement sequence, fixed Quranic shares, rules of wills (Wasiyyat) and lifetime gifts (Hibah), and the severe sin of disinheriting heirs.',
    },
    explanationSections: [
      {
        id: 'estate-settlement-order',
        heading: {
          ur: 'ترکہ کی تقسیم کے چار لازمی مراحل',
          en: 'The Mandatory 4-Step Sequence of Estate Settlement',
        },
        body: {
          ur: 'کسی شخص کے انتقال کے بعد اس کی چھوڑی ہوئی تمام منقولہ و غیر منقولہ جائیداد، نقدی، سونا اور کاروبار اس کا “ترکہ” ہے۔ ورثاء میں تقسیم سے پہلے تین حقوق کی ادائیگی ترتیب وار لازم ہے:',
          en: 'Everything a deceased person leaves behind—property, cash, gold, bank balances, and shares—forms the estate. Before distributing to heirs, the estate must follow this strict four-step sequence:',
        },
        bullets: [
          {
            ur: '۱۔ تجہیز و تکفین: میت کے غسل، کفن اور تدفین کے اعتدال کے اخراجات (اگر کوئی اپنی خوشی سے نہ اٹھائے)۔',
            en: 'Step 1 — Modest Funeral Expenses: Reasonable costs of washing, shrouding, and burial.',
          },
          {
            ur: '۲۔ قرض کی ادائیگی: میت کے ذمے جتنے قرض (حقوق العباد، بیوی کا بقایا مہر، کاروباری ادھار) ہوں، پورے ترکے میں سے سب سے پہلے ادا کیے جائیں۔',
            en: 'Step 2 — Settling All Debts: Every financial debt owed to individuals or institutions (including unpaid Mahr to the wife) must be cleared before any inheritance or will.',
          },
          {
            ur: '۳۔ جائز وصیت (زیادہ سے زیادہ ایک تہائی): اگر مرحوم نے کسی غیر وارث (مثلاً غریب یا مسجد/یتیم) کے لیے وصیت کی ہو تو باقی مال کے زیادہ سے زیادہ ۱/۳ حصے سے پوری کی جائے؛ وارث کے حق میں اضافی وصیت باقی ورثاء کی رضامندی کے بغیر نافذ نہیں ہوتی۔',
            en: 'Step 3 — Valid Will (Max 1/3): Executed solely for non-heirs up to one-third of the remaining estate; a will favoring one heir over others is invalid unless all adult heirs freely consent after death.',
          },
          {
            ur: '۴۔ باقی ماندہ تمام ترکہ کی تقسیم: اب پورا بچا ہوا ترکہ قرآن و سنت کے مقررہ حصوں (ذوی الفروض و عصبات) کے مطابق تمام شرعی ورثاء میں تقسیم ہوگا۔',
            en: 'Step 4 — Dividing the Residue Among Heirs: Distributed strictly according to Quranic shares.',
          },
        ],
      },
      {
        id: 'quranic-shares-justice',
        heading: {
          ur: 'ورثاء کے بنیادی قرآنی حصے اور خواتین کی وراثت کا تحفظ',
          en: 'Key Quranic Shares & Protecting Women’s Inheritance Rights',
        },
        body: {
          ur: 'بیٹوں، بیٹیوں، شوہر، بیوی اور والدین کے حصے حالات کی تبدیلی (اولاد کی موجودگی یا عدم موجودگی) کے مطابق بدلتے ہیں۔ بیٹی کو بیٹے سے آدھا ملنے کی حکمت ظلم نہیں بلکہ اسلام کا معاشی نظام ہے جس میں مہر اور تمام گھریلو نفقہ صرف مرد پر فرض ہے جبکہ عورت کا مال اس کی ذاتی ملکیت رہتا ہے۔',
          en: 'Quranic shares adapt sensitively to family structure. Where a son receives twice a daughter’s share, it reflects the symmetric Islamic obligation where men pay Mahr and fund the entire household, while women keep every coin of their inheritance intact.',
        },
        bullets: [
          {
            ur: 'شوہر کا حصہ: اگر بیوی کی کوئی اولاد نہ ہو تو نصف (۱/۲)، اور اگر اولاد ہو تو چوتھائی (۱/۴)۔',
            en: 'Husband’s Share: 1/2 if wife left no children; 1/4 if she left children.',
          },
          {
            ur: 'بیوی کا حصہ: اگر شوہر کی کوئی اولاد نہ ہو تو چوتھائی (۱/۴)، اور اولاد ہو تو آٹھواں حصہ (۱/۸) — ایک سے زائد بیویاں اسی حصے میں برابر شریک ہوں گی۔',
            en: 'Wife’s Share: 1/4 if husband left no children; 1/8 if he left children (shared equally if multiple wives).',
          },
          {
            ur: 'والدین کا حصہ: میت کی اولاد کی موجودگی میں ماں کو ۱/۶ اور باپ کو ۱/۶ ملتا ہے؛ اولاد نہ ہو اور بہن بھائی بھی نہ ہوں تو ماں کو ۱/۳ اور باپ کو باقی ۲/۳ ملتا ہے۔',
            en: 'Parents’ Shares: With children present, mother and father each receive 1/6 (father may also take residue if no sons exist). Without children or multiple siblings, mother receives 1/3.',
          },
          {
            ur: 'اولاد کا حصہ: اگر صرف ایک بیٹی ہو (بیٹا نہ ہو) تو ۱/۲؛ دو یا زیادہ بیٹیاں ہوں (بیٹا نہ ہو) تو کل ترکے کا ۲/۳؛ اور اگر بیٹے اور بیٹیاں دونوں ہوں تو “لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ” (ہر بیٹے کو بیٹی سے دوگنا)۔',
            en: 'Children: One daughter alone takes 1/2; two+ daughters alone share 2/3; sons and daughters together share the residue with a 2:1 male-to-female ratio.',
          },
          {
            ur: 'سخت وعید: بیٹیوں، بہنوں یا یتیموں کو جذباتی دباؤ یا “پگڑی/معافی” کے نام پر وراثت سے محروم کرنا کبیرہ گناہ اور آگ کھانے کے برابر ہے۔',
            en: 'Grave Warning: Pressuring sisters or daughters to “forgive” their inheritance or delaying division for decades is blatant usurpation.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'انتقال کے فوراً بعد قرض اور ترکہ کی فہرست بنائیں', en: 'Inventory Assets & Pay Deceased Debts Promptly' },
        detail: {
          ur: 'میّت کے تمام قرضوں اور بقایا حق مہر کو جلد ادا کریں اور جائیداد کو غیر ضروری سالوں تک لٹکانے کے بجائے ورثاء کی فہرست تیار کریں۔',
          en: 'Avoid freezing estates for generations; promptly list all assets/debts and identify every living heir at the time of death.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'النور وراثت کیلکولیٹر اور مفتی سے حصے چیک کریں', en: 'Verify Shares Using Inheritance Calculator & Scholar' },
        detail: {
          ur: 'النور کے وراثت کیلکولیٹر سے ابتدائی حصوں کا اندازہ لگائیں، پھر مشترکہ یا پیچیدہ خاندانی صورت میں مستند مفتی سے شرعی وراثت نامہ جاری کروائیں۔',
          en: 'Use Al Noor’s Inheritance Calculator to preview standard shares, then obtain a verified juristic breakdown for real estate distribution.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'بہنوں و بیٹیوں کا حق مکمل حوالے کریں', en: 'Deliver Female Heirs’ Shares Fully' },
        detail: {
          ur: 'شادی پر خرچ کیے گئے جہیز یا تحائف کو بہنوں/بیٹیوں کے شرعی حصے میں سے کبھی نہ کاٹیں؛ انہیں ان کا مکمل حق خوش دلی سے دیں۔',
          en: 'Never deduct past wedding expenses or gifts from daughters’/sisters’ rightful inheritance; deliver their full legal portion.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        11,
        'اللہ تمہیں تمہاری اولاد (کی وراثت) کے بارے میں حکم دیتا ہے کہ لڑکے کا حصہ دو لڑکیوں کے حصے کے برابر ہے؛ پھر اگر (صرف) لڑکیاں دو سے زیادہ ہوں تو ان کے لیے اس (ترکہ) کا دو تہائی ہے جو میت نے چھوڑا، اور اگر ایک ہی لڑکی ہو تو اس کے لیے آدھا ہے؛ اور میت کے والدین میں سے ہر ایک کے لیے چھوڑے ہوئے مال کا چھٹا حصہ ہے اگر اس کی کوئی اولاد ہو۔',
        'Allah instructs you concerning your children: for the male, what is equal to the share of two females. But if there are [only] daughters, two or more, for them is two thirds of one’s estate. And if there is only one, for her is half. And for one’s parents, to each one of them is a sixth of his estate if he left children.',
        {
          ur: 'اولاد اور والدین کے قطعی قرآنی حصوں کا بنیادی قانون۔',
          en: 'The foundational verse establishing exact shares for sons, daughters, and parents.',
        }
      ),
      quranRef(
        4,
        12,
        'اور تمہارے لیے آدھا ہے اس مال کا جو تمہاری بیویاں چھوڑ جائیں اگر ان کی کوئی اولاد نہ ہو۔۔۔ اور ان (بیویوں) کے لیے تمہارے چھوڑے ہوئے مال میں چوتھائی ہے اگر تمہاری اولاد نہ ہو، اور اگر تمہاری اولاد ہو تو ان کے لیے تمہارے ترکے کا آٹھواں حصہ ہے اس وصیت کے بعد جو تم کرو یا قرض کی ادائیگی کے بعد۔',
        'And for you is half of what your wives leave if they have no child... And for the wives is one fourth if you leave no child. But if you leave a child, then for them is an eighth of what you leave, after any bequest you [may have] made or debt.',
        {
          ur: 'میاں بیوی کے حصوں، اور قرض و وصیت کو تقسیم سے پہلے ادا کرنے کی قرآنی دلیل۔',
          en: 'Prescribes spousal shares and affirms that debts and valid wills precede distribution.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-6732', {
        ur: 'نبی کریم ﷺ کا حکم کہ پہلے قرآن کے مقررہ حصے (فرائض) حقداروں کو دیے جائیں، پھر بچا ہوا مال قریب ترین مرد عصبہ وارث کو ملے۔',
        en: 'Commands distributing fixed Quranic shares first and giving the remainder to the nearest male agnate heir.',
      }),
      hadithRef('bukhari-2742', {
        ur: 'سیدنا سعد بن ابی وقاصؓ کو نبی ﷺ نے وصیت کی حد ایک تہائی (1/3) مقرر فرمائی تاکہ ورثاء کا حق محفوظ رہے۔',
        en: 'Establishes the one-third cap on charitable wills to protect rightful heirs.',
      }),
    ],
    faqs: [
      {
        id: 'wir-q1',
        question: {
          ur: 'کیا والد اپنی زندگی میں اپنی ساری جائیداد صرف بیٹوں میں تقسیم کر کے بیٹیوں کو محروم کر سکتا ہے؟',
          en: 'Can a father gift all his property to his sons during his lifetime to exclude daughters?',
        },
        answer: {
          ur: 'اگرچہ زندگی میں انسان اپنے مال کا مالک ہوتا ہے، مگر صحیح بخاری (2587) میں نبی ﷺ نے اولاد میں سے بعض کو تحفہ (ہبہ) دے کر باقیوں کو محروم کرنے کو “ظلم” قرار دیا اور گواہ بننے سے انکار فرمایا۔ خاص طور پر بیٹیوں کو وراثت سے محروم کرنے کی نیت سے زندگی میں بیٹوں کے نام جائیداد کر دینا سخت گناہ اور ظلم ہے۔',
          en: 'While lifetime gifts (Hibah) to children are permitted, favoring some children—especially transferring property to sons specifically to disinherit daughters—is explicitly condemned as injustice (Zulm) in Sahih Bukhari 2587.',
        },
        reference: 'Sahih al-Bukhari 2587',
      },
      {
        id: 'wir-q2',
        question: {
          ur: 'اگر بہنیں یا بیٹیاں سماجی لحاظ یا شرم سے کہہ دیں کہ ہم نے اپنا حصہ بھائیوں کو معاف کیا، تو کیا حصہ معاف ہو جاتا ہے؟',
          en: 'If sisters verbally say they waive their share due to family pressure, is that valid?',
        },
        answer: {
          ur: 'اگر معافی دلی رضامندی کے بجائے ماحول کے دباؤ، طعنوں یا تعلق ٹوٹنے کے خوف سے ہو تو شرعاً وہ حق ہرگز معاف نہیں ہوتا! صحیح طریقہ یہ ہے کہ پہلے ان کا مکمل حصہ ان کے قبضے میں منتقل کیا جائے اور قیمت واضح بتائی جائے، پھر اگر وہ مکمل آزاد دلی سے کوئی ہدیہ دیں تو وہ ان کا اختیار ہے۔',
          en: 'Verbal waivers extracted through guilt, fear of estrangement, or ignorance of the property’s actual value are invalid. Transfer full ownership to them cleanly first so any later gift is truly informed and voluntary.',
        },
        reference: 'Fiqh Consensus on Free Consent',
      },
      {
        id: 'wir-q3',
        question: {
          ur: 'کیا والد کے انتقال کے وقت موجود یتیم پوتے کو دادا کی وراثت سے حصہ ملتا ہے؟',
          en: 'Does an orphaned grandchild inherit from their grandfather if the father passed away earlier?',
        },
        answer: {
          ur: 'جمہور ائمہ (چاروں فقہی مکاتبِ فکر) کے نزدیک اگر دادا کا کوئی اور بیٹا (یعنی پوتے کا چچا) زندہ ہو تو یتیم پوتا براہِ راست محجوب ہو جاتا ہے—اس صورت میں اسلام نے دادا کو حکم دیا کہ وہ اپنی زندگی میں ۱/۳ وصیت یا ہبہ کے ذریعے یتیم پوتے کی کفالت کا بندوبست کرے؛ البتہ بعض اسلامی ممالک کے عائلی قوانین میں لازمی وصیت کا قانون نافذ کیا گیا ہے۔ اس مسئلے میں مقامی عالم سے رجوع لازم ہے۔',
          en: 'Under classical jurisprudence, a surviving uncle blocks an orphaned grandchild from automatic inheritance—making it strongly recommended for grandparents to provide via a 1/3 Wasiyyat (or lifetime gift), while some modern statutes apply mandatory bequests. Consult a Mufti on local law.',
        },
        reference: 'Classical Faraid & Wasiyyat Rules',
      },
      {
        id: 'wir-q4',
        question: {
          ur: 'بیوہ کا حق مہر اگر ابھی ادا نہ ہوا ہو تو کیا وہ بھی ترکے میں سے نکلے گا؟',
          en: 'Should an unpaid Mahr owed to the wife be paid out before dividing inheritance?',
        },
        answer: {
          ur: 'جی ہاں! بیوی کا بقایا حق مہر شوہر کے ذمے قرض ہے جو دیگر قرضوں کی طرح وراثت تقسیم ہونے سے پہلے پورے ترکے سے ادا کیا جائے گا، اور اس کے بعد بیوی کو اپنا مقررہ وراثتی حصہ (۱/۴ یا ۱/۸) الگ ملے گا۔',
          en: 'Yes. Unpaid Mahr is a debt against the estate that must be paid to the widow first alongside other debts—separate from and prior to her 1/4 or 1/8 inheritance share.',
        },
        reference: 'Qur’an 4:12',
      },
      {
        id: 'wir-q5',
        question: {
          ur: 'مشترکہ خاندانی گھر یا کاروبار میں بیٹوں میں سے ایک نے زیادہ محنت کی ہو تو تقسیم کیسے ہوگی؟',
          en: 'How is an estate divided if one son worked in the family business or spent on building the house?',
        },
        answer: {
          ur: 'اگر مکان یا کاروبار خالص والد کی ملکیت تھا تو سارا ترکہ تمام ورثاء میں شرعی حصوں کے مطابق بٹے گا۔ البتہ اگر کسی بیٹے نے واضح قرض یا ذاتی شراکت کے طور پر پیسہ لگایا تھا اور اس کے ثبوت موجود ہوں (نہ کہ محض والدین کی خدمت کے طور پر)، تو عالم اور خاندانی پنچایت کے ذریعے اس کی تصدیق کر کے حق الگ کیا جائے گا۔',
          en: 'Assets fully owned by the deceased belong to all heirs proportionally. If a son contributed documented personal capital as a verifiable loan or equity partnership rather than voluntary service, a scholar or mediator verifies his personal stake first.',
        },
        reference: 'Fiqh of Joint Estates',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'بیوہ اور بیٹیوں کو صرف گزارہ خرچ دے کر اصل زمین اور مکان صرف بھائیوں کے نام کر لینا۔',
          en: 'Giving widows or sisters a small allowance while brothers keep all land and houses.',
        },
        correction: {
          ur: 'ہر وارث ہر قسم کے ترکے (زمین، گھر، دکان، زیور، بینک رقم) میں اپنے شرعی تناسب کے مطابق مالک ہوتا ہے۔',
          en: 'Every heir holds direct ownership in every estate asset—land, house, business, gold, and cash—at their prescribed percentage.',
        },
        reference: 'Qur’an 4:7',
      },
      {
        mistake: {
          ur: 'کسی ایک پسندیدہ بیٹے یا بیٹی کے حق میں تمام جائیداد کی وصیت لکھ جانا۔',
          en: 'Writing a will leaving everything or extra share to one favored heir.',
        },
        correction: {
          ur: 'حدیث کا واضح قانون ہے: “وارث کے لیے کوئی وصیت نہیں” (ابو داؤد 2870)—مگر باقی تمام ورثاء خود خوشی سے اجازت دیں تو الگ بات ہے۔',
          en: 'Authentic Hadith state: “There is no bequest for an heir” unless every other adult heir voluntarily consents after death.',
        },
        reference: 'Sunan Abi Dawud 2870 (Sahih)',
      },
    ],
    importantNotes: [
      {
        type: 'consultation',
        title: { ur: 'ترکہ تقسیم کرنے سے پہلے شرعی تصدیق', en: 'Official Faraid Verification Advisable' },
        body: {
          ur: 'وراثت کے مسائل میں معمولی رشتے کی تبدیلی (جیسے دادا، نانی، سوتیلے یا اخیافی بہن بھائیوں کی موجودگی) سے حصے بدل جاتے ہیں؛ عملی تقسیم سے پہلے تمام زندہ ورثاء کی مکمل فہرست کسی مفتی کے سامنے پیش کر کے شرعی فتویٰ/شجرہ بنوا لیں۔',
          en: 'Because the presence of grandmothers, half-siblings, or distant residuary heirs alters distribution ratios, submit a complete list of all living relatives at the time of death to a Mufti before final legal transfer.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Wirasat ki taqseem ke ahkam',
      'Islamic Inheritance Law (Wirasat) — Complete Guide',
      'verified'
    ),
    relatedTools: [
      {
        to: '/tools/inheritance',
        icon: 'ri-pie-chart-2-line',
        label: { ur: 'وراثت کیلکولیٹر کھولیں', en: 'Open Inheritance Calculator' },
      },
      {
        to: '/tools/zakat',
        icon: 'ri-hand-coin-line',
        label: { ur: 'زکوٰۃ کیلکولیٹر دیکھیں', en: 'Open Zakat Calculator' },
      },
    ],
    lastVerified: '2026-12-15',
  },
  ...GROUP_3_MORE_ARTICLES,
];
