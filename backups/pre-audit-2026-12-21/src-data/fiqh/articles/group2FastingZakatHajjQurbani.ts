import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';
import { GROUP_2_MORE_ARTICLES } from './group2MoreArticles';

export const GROUP_2_ARTICLES: FiqhArticle[] = [
  // 7. ROZA & RAMADAN
  {
    id: 'roze-ke-ahkam-aur-nawaqiz',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'روزے کی فرضیت، نیت، سحری و افطار اور روزہ توڑنے والی چیزیں',
      en: 'Fasting Rules: Obligation, Intention, Suhoor, Iftar & Invalidators',
    },
    shortSubtitle: {
      ur: 'ارکانِ صوم، بھول کر کھانا پینا، مسواک و ٹوتھ پیسٹ، انجیکشن و انہیلر اور عام غلطیاں',
      en: 'Pillars of fasting, forgetful eating, waking in Janabat, toothpaste, medical inhalers & mistakes',
    },
    briefIntro: {
      ur: 'رمضان المبارک کے روزے اسلام کے بنیادی پانچ ارکان میں سے ہیں اور تقویٰ کے حصول کا سب سے بڑا ذریعہ ہیں۔ شریعت نے فجرِ صادق سے غروبِ آفتاب تک کھانے پینے اور شہوات سے رکنے کا حکم دیا، ساتھ ہی بھول چوک، بیماری اور جدید طبی صورتوں کے لیے واضح اصول مقرر فرمائے ہیں۔',
      en: 'Fasting the month of Ramadan is one of the five pillars of Islam prescribed to cultivate God-consciousness (Taqwa). From true dawn until sunset, believers abstain from food, drink, and marital intimacy, while Islam lays down clear guidance for intention, Suhoor, Iftar, forgetfulness, and modern medical needs.',
    },
    explanationSections: [
      {
        id: 'roza-pillars-niyyat',
        heading: { ur: 'روزے کی فرضیت، نیت اور سحری و افطار کے اوقات', en: 'Obligation, Intention (Niyyah) & Suhoor/Iftar Timings' },
        body: {
          ur: 'ہر عاقل، بالغ، صحت مند اور مقیم مسلمان پر رمضان کے تمام روزے رکھنا فرض ہے۔ فرض روزے کی نیت رات ہی میں یا فجر سے پہلے دل میں کر لینا ضروری ہے (سحری کے لیے اٹھنا بذاتِ خود عملی نیت ہے؛ زبان سے مخصوص عربی الفاظ دہرانا ضروری نہیں)۔ سحری میں تاخیر اور افطار میں غروبِ آفتاب کا یقین ہوتے ہی جلدی کرنا سنتِ نبوی ہے۔',
          en: 'Every sane, adult, healthy, non-traveling Muslim must fast Ramadan. An intention (Niyyah) in the heart before true dawn suffices for obligatory fasts—waking up for Suhoor is itself an intention, and no verbal Arabic formula is mandated. Delaying Suhoor until shortly before Fajr and hastening Iftar immediately at sunset are prophetic Sunnahs.',
        },
      },
      {
        id: 'roza-invalidators-modern',
        heading: { ur: 'روزہ کن چیزوں سے ٹوٹتا ہے اور کن سے نہیں؟', en: 'What Breaks the Fast vs What Does Not' },
        body: {
          ur: 'روزہ جان بوجھ کر کھانے، پینے، جماع (ازدواجی تعلق) یا قصداً منہ بھر قے کرنے سے ٹوٹ جاتا ہے۔ تاہم چند اہم صورتوں کو سمجھنا بہت ضروری ہے تاکہ بلا وجہ وہم یا غلطی نہ ہو:',
          en: 'Intentional eating, drinking, marital intercourse, or deliberately induced vomiting breaks the fast. Equally vital is knowing what does NOT invalidate a fast so Muslims avoid needless anxiety:',
        },
        bullets: [
          { ur: 'بھول کر کھانا یا پینا: اگر روزے دار بھول کر کھا پی لے تو صحیح بخاری (۱۹۳۳) کے مطابق روزہ نہیں ٹوٹتا؛ یاد آتے ہی فوراً منہ صاف کر کے روزہ جاری رکھے۔', en: 'Forgetful Eating/Drinking: Does NOT break the fast—stop immediately upon remembering and continue fasting (Bukhari 1933).' },
          { ur: 'جنابت کی حالت میں سحری/فجر: اگر رات کو غسل فرض ہو گیا اور فجر سے پہلے غسل نہ ہو سکا تو روزہ شروع کرنا بالکل درست ہے؛ غسل کر کے نمازِ فجر ادا کریں۔', en: 'Waking in Janabat: Entering Fajr while needing Ghusl does not invalidate the fast; bathe promptly to offer Fajr prayer.' },
          { ur: 'مسواک، آنکھ یا کان کے قطرے، اور خون ٹیسٹ: مسواک جائز ہے؛ آنکھوں کے قطرے اور عام میڈیکل انجیکشن (جو غذائیت کے لیے نہ ہوں بلکہ دوا کے لیے ہوں) جمہور معاصر علماء کے نزدیک روزہ نہیں توڑتے، البتہ طاقت کی گلوکوز ڈرپ روزہ توڑ دیتی ہے۔', en: 'Miswak, non-nutritive injections, eye drops & blood tests do not invalidate the fast per contemporary councils, whereas IV nutritional drips break it.' },
          { ur: 'ٹوتھ پیسٹ اور استھما انہیلر: ٹوتھ پیسٹ کے حلق میں جانے کا اندیشہ ہے اس لیے دن میں مسواک کریں۔ دمے کے انہیلر میں علماء کے دو آراء ہیں (بعض ضرورت پر رخصت اور بعض قضا کا مشورہ دیتے ہیں؛ شدید مریض کے لیے رخصت موجود ہے)۔', en: 'Toothpaste carries risk of swallowing so prefer Miswak during the day; asthma inhalers have a genuine scholarly difference (many contemporary jurists permit them for breathing necessity, while cautious scholars advise makeup if possible).' },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سحری کھانا اور نیت کرنا', en: 'Eat Suhoor & Set Intention' },
        detail: {
          ur: 'فجر کے وقت سے پہلے سحری کھائیں کیونکہ سحری میں برکت ہے۔ فجر کی اذان شروع ہوتے ہی کھانا پینا بند کر دیں۔',
          en: 'Take Suhoor before true dawn for its Prophetic blessing, and stop eating/drinking promptly when Fajr begins.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'زبان اور اخلاق کی حفاظت', en: 'Guard Tongue & Character' },
        detail: {
          ur: 'صحیح بخاری (۱۹۰۳) کے مطابق جو شخص روزے میں جھوٹ اور برائی نہ چھوڑے تو اللہ کو اس کے بھوکا پیاسا رہنے کی کوئی حاجت نہیں۔',
          en: 'Avoid lying, backbiting, shouting, and sin; remember fasting trains both body and heart (Bukhari 1903).',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'غروبِ آفتاب پر افطار اور دعا', en: 'Break Fast Promptly at Sunset' },
        detail: {
          ur: 'سورج غروب ہوتے ہی کھجور یا پانی سے افطار کریں اور افطار کی مسنون دعا پڑھیں۔',
          en: 'Break the fast promptly at Maghrib with dates or water and recite the Prophetic Iftar dua.',
        },
        arabicDuaOrPhrase: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
        referenceNote: 'Sunan Abi Dawud 2357',
      },
    ],
    quranRefs: [
      quranRef(
        2,
        183,
        'اے ایمان والو! تم پر روزے فرض کیے گئے ہیں جس طرح تم سے پہلے لوگوں پر فرض کیے گئے تھے تاکہ تم متقی بن جاؤ۔',
        'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.',
        { ur: 'روزے کی فرضیت اور اس کے اصل روحانی مقصد (تقویٰ) کا بیان۔', en: 'Establishes the obligation of fasting and its ultimate spiritual goal: Taqwa.' }
      ),
      quranRef(
        2,
        187,
        'اور کھاؤ اور پیو یہاں تک کہ تمہارے لیے فجر کی سفید دھاری (رات کی) سیاہ دھاری سے ممتاز ہو جائے، پھر رات تک روزہ پورا کرو۔',
        'And eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the night.',
        { ur: 'سحری کی آخری حد (صبح صادق) اور افطار کے وقت (غروبِ آفتاب) کی قرآنی تعیین۔', en: 'Defines the exact daily window of fasting from Fajr to Maghrib.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1894', {
        ur: 'روزے کی عظمت و فضیلت کہ روزہ ڈھال ہے اور روزے کے دوران جھگڑے اور بدزبانی سے بچنا ضروری ہے۔',
        en: 'Explains that fasting is a spiritual shield requiring restraint from anger and foul speech.',
      }),
      hadithRef('bukhari-1903', {
        ur: 'اس حدیث میں خبردار کیا گیا کہ جھوٹ اور برے اعمال نہ چھوڑنے سے روزے کی روح ضائع ہو جاتی ہے۔',
        en: 'Warns that failing to abandon falsehood voids the spiritual essence of fasting.',
      }),
      hadithRef('bukhari-1933', {
        ur: 'بھول کر کھانے پینے والے کا روزہ نہیں ٹوٹتا؛ اللہ نے اسے کھلایا پلایا ہے۔',
        en: 'Establishes conclusively that eating or drinking out of forgetfulness does not break the fast.',
      }),
    ],
    faqs: [
      {
        id: 'roza-q1',
        question: { ur: 'سحری کے وقت اذانِ فجر کے دوران کھانا پینا جاری رکھنا کیسا ہے؟', en: 'Can one keep eating once the Fajr Adhan starts?' },
        answer: {
          ur: 'شرعی اصول کے مطابق روزہ صبح صادق طلوع ہوتے ہی شروع ہوتا ہے۔ اگر مسجد میں اذان صبح صادق کے عین وقت پر ہوتی ہے تو فوراً رک جائیں۔ احتیاطاً اذان سے چند منٹ پہلے سحری ختم کر لینا سب سے بہتر ہے۔',
          en: 'Fasting begins at true dawn (Fajr Sadiq). If the Adhan is called precisely at Fajr, stop eating immediately; finishing a few minutes earlier avoids doubt.',
        },
        reference: 'Quran 2:187',
      },
      {
        id: 'roza-q2',
        question: { ur: 'روزے کی حالت میں غیر ارادی قے (الٹی) آ جائے تو کیا روزہ ٹوٹ جائے گا؟', en: 'Does unintentional vomiting break the fast?' },
        answer: {
          ur: 'نہیں! سنن ابی داؤد (۲۳۸۰) کے مطابق اگر کسی کو خود بخود قے آ جائے تو اس کا روزہ نہیں ٹوٹتا اور نہ قضا ہے؛ البتہ اگر کوئی جان بوجھ کر قے کرے تو روزہ ٹوٹ جاتا ہے اور قضا لازم ہو گی۔',
          en: 'No. According to Sunan Abi Dawud 2380 (graded Sahih), involuntary vomiting neither breaks the fast nor requires makeup, whereas deliberately inducing vomiting invalidates it.',
        },
        reference: 'Sunan Abi Dawud 2380',
      },
      {
        id: 'roza-q3',
        question: { ur: 'کیا روزے میں نہانے یا کلّی کرنے سے کوئی حرج ہے؟', en: 'Is taking a cooling shower or rinsing the mouth permissible while fasting?' },
        answer: {
          ur: 'جی ہاں! گرمی کی شدت کم کرنے کے لیے غسل کرنا اور وضو کے لیے کلی کرنا جائز ہے، بس احتیاط رکھیں کہ پانی حلق کے اندر نہ جائے۔',
          en: 'Yes. Showering to cool down or rinsing during Wudu is permissible, provided one avoids exaggerating sniffing water or letting liquid go down the throat.',
        },
        reference: 'Sahih al-Bukhari (Actions of Companions in Ramadan)',
      },
      {
        id: 'roza-q4',
        question: { ur: 'کیا بغیر سحری کھائے روزہ رکھا جا سکتا ہے؟', en: 'Is a fast valid if someone oversleeps and misses Suhoor?' },
        answer: {
          ur: 'جی ہاں، سحری سنت اور باعثِ برکت ہے، شرط نہیں؛ اگر کسی کی آنکھ نہ کھلے اور رات سے روزے کی نیت تھی تو بغیر سحری بھی روزہ بالکل صحیح ہے۔',
          en: 'Yes. Suhoor is a blessed Sunnah, not an obligation; if you slept through it with intention from the night, the fast remains completely valid.',
        },
        reference: 'Sahih al-Bukhari 1923',
      },
      {
        id: 'roza-q5',
        question: { ur: 'خون نکلنے، حجامہ (پچھنا لگوانے) یا خون عطیہ کرنے سے روزہ ٹوٹتا ہے؟', en: 'Does bleeding, nosebleed, or donating blood break the fast?' },
        answer: {
          ur: 'زخم یا ناک سے خود بخود خون نکلنے یا تھوڑا خون ٹیسٹ کے لیے دینے سے روزہ نہیں ٹوٹتا۔ زیادہ مقدار میں خون دینے یا حجامہ کے بارے میں فقہاء میں اختلاف ہے (فقہ حنفی و شافعی میں نہیں ٹوٹتا جبکہ حنبلی فقہ میں حجامہ سے ٹوٹ جاتا ہے)؛ بہتر ہے زیادہ خون عطیہ افطار کے بعد دیا جائے۔',
          en: 'Accidental bleeding or lab blood draws do not break the fast. On cupping/large blood donation, schools differ (valid under Hanafi/Shafi’i, breaks under Hanbali); scheduling donations after Iftar avoids weakness and dispute.',
        },
        reference: 'Sahih al-Bukhari 1938–1940',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بھول کر کھانے کے بعد یہ سمجھ کر پورا دن کھانا پینا شروع کر دینا کہ روزہ ٹوٹ گیا۔', en: 'Eating for the rest of the day after mistakenly thinking forgetful eating broke the fast.' },
        correction: {
          ur: 'بھول کر کھانے سے روزہ ہرگز نہیں ٹوٹتا؛ یاد آتے ہی منہ میں جو نوالہ ہے وہ نکال دیں اور روزہ پورا کریں۔',
          en: 'Forgetful eating does not break the fast at all—simply stop upon remembering and complete the day normally.',
        },
        reference: 'Sahih al-Bukhari 1933',
      },
      {
        mistake: { ur: 'صبح سحری کے وقت زبان سے مخصوص دعا پڑھنے کو روزے کی نیت کے لیے فرض سمجھنا۔', en: 'Believing a specific Arabic sentence must be spoken aloud at Suhoor for the fast to count.' },
        correction: {
          ur: 'نیت دل کے ارادے کا نام ہے؛ کسی زبان میں الفاظ دہرانا سنت سے ثابت نہیں۔',
          en: 'Intention resides in the heart; reciting a verbal formula is not established in the Sunnah.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'طبی عوارض میں ڈاکٹر اور عالم سے مشورہ', en: 'Seek Medical & Scholarly Guidance for Chronic Illness' },
        body: {
          ur: 'شوگر، گردے یا شدید بیماری کی صورت میں مسلمان ماہر ڈاکٹر سے مشورہ کریں کہ روزہ نقصان دہ تو نہیں، کیونکہ اسلام میں جان کی حفاظت مقدم ہے۔',
          en: 'For diabetes, kidney disease, or serious conditions, consult a trustworthy physician regarding medical risk before fasting.',
        },
      },
    ],
    researchSources: makeResearchSources('roze ke masail aur nawaqiz', 'Roza ke Ahkam-o-Masail (Verified Sources)'),
    lastVerified: '2026-12-15',
  },

  // 8. QAZA, KAFFARA, FIDYA
  {
    id: 'qaza-kaffara-aur-fidya',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'روزے کی قضا، فدیہ، کفارہ اور مریض، مسافر و خواتین کی رخصتیں',
      en: 'Fasting Qaza, Fidyah, Kaffarah & Exemptions for Sick, Travelers & Women',
    },
    shortSubtitle: {
      ur: 'عذر سے چھوٹے روزوں کی قضا، دائمی مریض کا فدیہ، کفارہ کی ترتیب، اعتکاف اور شوال و عاشورہ',
      en: 'Makeup fasts, elderly Fidyah, Kaffarah rules, pregnant/nursing exemptions & Sunnah fasts',
    },
    briefIntro: {
      ur: 'قرآنِ مجید میں اللہ تعالیٰ نے روزوں کے احکام بیان کرتے ہی واضح فرمایا کہ "اللہ تمہارے لیے آسانی چاہتا ہے اور تنگی نہیں چاہتا"۔ مرض، سفر، حمل و رضاعت اور بڑھاپے میں شریعت نے کیا رخصتیں دی ہیں، قضا کب لازم ہے، فدیہ کون دے سکتا ہے اور کفارہ کب واجب ہوتا ہے—اس گائیڈ میں ہر پہلو کی واضح تفصیل دی گئی ہے۔',
      en: 'Immediately after prescribing fasting, Surah Al-Baqarah declares: "Allah intends for you ease and does not intend for you hardship." This article clearly distinguishes Qaza (making up missed days), Fidyah (feeding a needy person), Kaffarah (major expiation), and the rules of Itikaf and recommended Sunnah fasts.',
    },
    explanationSections: [
      {
        id: 'roza-qaza-vs-fidya',
        heading: { ur: 'قضا اور فدیہ میں بنیادی فرق', en: 'Key Difference Between Qaza and Fidyah' },
        body: {
          ur: 'بہت سے لوگ قضا اور فدیہ کو آپس میں خلط ملط کر دیتے ہیں۔ یاد رکھیں: جو شخص عارضی عذر (مثلاً بیماری جس سے شفا کی امید ہو، سفر، حیض یا نفاس) کی وجہ سے روزہ چھوڑے، اس پر صحت یاب ہونے یا گھر لوٹنے کے بعد چھوٹے ہوئے دنوں کی گنتی پوری کرنا یعنی "قضا" لازم ہے—صرف پیسے (فدیہ) دینے سے اس کا روزہ معاف نہیں ہوتا۔ اس کے برعکس جو انتہائی بوڑھا ہو یا ایسا دائمی مریض ہو جس کے صحت یاب ہو کر روزہ رکھنے کی امید نہ رہے، وہ ہر روزے کے بدلے ایک مسکین کو کھانا یعنی "فدیہ" ادا کرے۔',
          en: 'Many confuse Qaza with Fidyah. Anyone who misses Ramadan days due to a temporary excuse (recoverable illness, travel, Haiz, or Nifas) MUST fast the same number of days later (Qaza)—paying money instead does not discharge their obligation. Fidyah (feeding one poor person per missed day) applies ONLY to those permanently unable to fast, such as the frail elderly or patients with chronic non-recoverable illness.',
        },
        bullets: [
          { ur: 'فدیہ کی مقدار: ہر روزے کے بدلے ایک مسکین کو متوسط درجے کا دو وقت کا کھانا کھلانا یا اس کے برابر راشن/رقم صدقہ فطر کے مطابق دینا۔', en: 'Fidyah Amount: Feeding one needy person two average meals (approx. half a Sa’ of staple food) per missed day.' },
          { ur: 'حاملہ و دودھ پلانے والی خواتین: اگر اپنی یا بچے کی صحت کا اندیشہ ہو تو روزہ چھوڑنے کی رخصت ہے؛ جمہور فقہاء کے نزدیک بعد میں قضا واجب ہے (اور بعض صحابہؓ و علماء بچے کے خوف پر قضا کے ساتھ یا اس کی جگہ فدیہ کا قول بھی نقل کرتے ہیں)۔', en: 'Pregnant & Nursing Women: Permitted to break fast if fearing harm to self or baby; majority jurists require Qaza once able (some Companions also mentioned Fidyah when fearing strictly for the child).' },
        ],
      },
      {
        id: 'roza-kaffara-nafli',
        heading: { ur: 'کفارہ کب واجب ہوتا ہے؟ نیز اعتکاف اور نفلی روزے', en: 'When Does Kaffarah Apply? Plus Itikaf & Voluntary Fasts' },
        body: {
          ur: 'رمضان کے روزے میں عمداً (جان بوجھ کر) ازدواجی تعلق قائم کر لینے سے (اور فقہِ حنفی میں عمداً کھانے پینے سے بھی) صرف قضا کافی نہیں بلکہ سنگین کفارہ واجب ہوتا ہے: ایک غلام آزاد کرنا (اب غیر موجود)، یا مسلسل دو قمری ماہ (۶۰ دن) کے روزے بغیر کسی ناغے کے رکھنا، یا استطاعت نہ ہونے پر ساٹھ مسکینوں کو پیٹ بھر کھانا کھلانا۔ رمضان کے علاوہ اہم مسنون روزوں میں شوال کے چھ روزے، یومِ عرفہ (۹ ذوالحجہ) اور یومِ عاشورہ (۹-۱۰ یا ۱۰-۱۱ محرم) شامل ہیں۔',
          en: 'Deliberately breaking a Ramadan fast via marital intimacy (and in Hanafi fiqh via deliberate eating/drinking without excuse) incurs Kaffarah alongside Qaza: fasting 60 consecutive days without interruption, or—only if genuinely unable—feeding 60 poor people. Beyond Ramadan, recommended fasts include 6 days of Shawwal, the Day of Arafah (9th Dhul Hijjah), and Ashura (9th & 10th Muharram).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'اپنے چھوٹے ہوئے روزوں کی تعداد نوٹ کریں', en: 'Record Exact Number of Missed Days' },
        detail: {
          ur: 'رمضان کے بعد خواتین حیض کے چھوٹے روزے اور مسافر/مریض اپنے قضا روزے ڈائری میں نوٹ کر کے آئندہ رمضان سے پہلے ادا کر لیں۔',
          en: 'Keep an accurate tally of missed days and make them up before the next Ramadan arrives.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'مسنون شوال و نفلی روزوں کا اہتمام', en: 'Combine With Recommended Sunnah Fasts' },
        detail: {
          ur: 'پہلے فرض قضا روزے مکمل کر لیں، پھر شوال کے ۶ روزے اور سوموار، جمعرات یا ایامِ بیض (۱۳، ۱۴، ۱۵ قمری) کے روزوں سے روحانی تازگی برقرار رکھیں۔',
          en: 'Prioritize fulfilling obligatory Qaza fasts, then observe 6 days of Shawwal (Muslim 1164) and other Sunnah fasts.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        184,
        'گنتی کے چند دن ہیں؛ پس تم میں سے جو بیمار ہو یا سفر پر ہو تو دوسرے دنوں سے گنتی پوری کرے، اور جو لوگ اس کی طاقت نہیں رکھتے ان پر ایک مسکین کو کھانا کھلانا فدیہ ہے۔',
        '[Fasting for] a limited number of days. So whoever among you is ill or on a journey [during them] - then an equal number of days [are to be made up]. And upon those who are able [only with hardship] - a ransom [as substitute] of feeding a poor person.',
        { ur: 'بیمار و مسافر کے لیے قضا اور دائم عاجز افراد کے لیے فدیہ کا بنیادی قرآنی قانون۔', en: 'Directly establishes Qaza for temporary illness/travel and Fidyah for permanent inability.' }
      ),
      quranRef(
        2,
        185,
        'اللہ تمہارے ساتھ آسانی کا ارادہ رکھتا ہے اور تمہارے ساتھ سختی نہیں چاہتا، اور چاہتا ہے کہ تم گنتی پوری کرو اور اس کی ہدایت پر اللہ کی بڑائی بیان کرو۔',
        'Allah intends for you ease and does not intend for you hardship and [wants] for you to complete the period and to glorify Allah.',
        { ur: 'اسلامی شریعت میں رخصت اور آسانی کا جامع اصول بیان فرماتی ہے۔', en: 'Articulates the overarching principle of ease and mercy in Islamic rulings.' }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-2380', {
        ur: 'سنن ابی داؤد کی یہ صحیح حدیث واضح کرتی ہے کہ بلا اختیار قے آ جائے تو قضا نہیں، صرف جان بوجھ کر توڑنے پر قضا ہے۔',
        en: 'Clarifies when Qaza is required versus involuntary incidents that carry no makeup obligation.',
      }),
      hadithRef('bukhari-1933', {
        ur: 'بھول کر کھانے پینے والے پر نہ قضا ہے اور نہ کفارہ—جو اسلام کی رحمت اور انصاف کو نمایاں کرتا ہے۔',
        en: 'Confirms no Qaza or Kaffarah applies for genuine forgetfulness, underscoring Sharia fairness.',
      }),
    ],
    faqs: [
      {
        id: 'qaza-q1',
        question: { ur: 'کیا قضا روزے مسلسل رکھنا ضروری ہیں یا وقفے وقفے سے رکھ سکتے ہیں؟', en: 'Must Qaza fasts be kept consecutively?' },
        answer: {
          ur: 'قضا روزے لگاتار رکھنا ضروری نہیں؛ آپ اپنی سہولت کے مطابق الگ الگ دنوں میں رکھ سکتے ہیں، البتہ اگلے رمضان سے پہلے پورے کر لینا چاہیے۔',
          en: 'No. Qaza days may be spread out across the year at your convenience, ideally completed before the following Ramadan.',
        },
        reference: 'Quran 2:184 ("a number of other days")',
      },
      {
        id: 'qaza-q2',
        question: { ur: 'اگر کسی کا انتقال ہو جائے اور اس کے ذمے فرض روزوں کی قضا باقی ہو تو؟', en: 'What if someone passes away owing obligatory missed fasts?' },
        answer: {
          ur: 'اگر عذر کی وجہ سے قضا کا موقع نہ ملا تو کوئی گناہ نہیں۔ اور اگر شفا و موقع ملنے کے بعد سستی سے رہ گئے تو صحیح بخاری (۱۹۵۲) کے مطابق ان کے ولی (ورثاء) ان کی طرف سے روزے رکھ سکتے ہیں یا فقہِ حنفی کے مطابق ہر روزے کا فدیہ ادا کر دیں۔',
          en: 'No sin applies if death occurred before recovery; if days were neglected after regaining health, close heirs may fast on their behalf (Bukhari 1952) or pay Fidyah from the estate.',
        },
        reference: 'Sahih al-Bukhari 1952',
      },
      {
        id: 'qaza-q3',
        question: { ur: 'مسنون اعتکاف کی مدت اور شرائط کیا ہیں؟', en: 'What are the essential conditions for Ramadan Itikaf?' },
        answer: {
          ur: 'مسنون اعتکاف رمضان کی ۲۰ تاریخ کے غروبِ آفتاب سے پہلے مسجد میں داخل ہو کر عید کا چاند نظر آنے تک مسجد میں ٹھہرنا ہے۔ اس دوران صرف بشری ضرورت (وضو، قضا حاجت، غسل، یا کھانا لانے اگر کوئی نہ ہو) کے لیے باہر نکل سکتے ہیں، ورنہ مسجد ہی میں عبادت، تلاوت اور ذکر کیا جاتا ہے۔',
          en: 'Sunnah Itikaf begins before Maghrib on the 20th of Ramadan and lasts until the Eid crescent is confirmed, staying inside a congregational mosque solely for worship except essential human needs.',
        },
        reference: 'Sahih al-Bukhari 2026',
      },
      {
        id: 'qaza-q4',
        question: { ur: 'شوال کے ۶ روزوں سے پہلے رمضان کے قضا روزے رکھنا لازم ہے؟', en: 'Should Qaza fasts be completed before the 6 fasts of Shawwal?' },
        answer: {
          ur: 'جی ہاں! صحیح مسلم (۱۱۶۴) میں ہے: "جس نے رمضان کے روزے رکھے اور پھر شوال کے چھ روزے رکھے"؛ لہٰذا فرض قضا مکمل کر کے شوال کے ۶ روزے رکھنا زیادہ کامل اور محفوظ ہے۔ تاہم اگر قضا زیادہ ہوں اور وقت کم ہو تو فقہاء کے ایک قول کے مطابق شوال میں نفل رکھ کر بعد میں قضا پوری کرنے کی بھی گنجائش ہے۔',
          en: 'Completing missed Ramadan days first aligns directly with the wording of Sahih Muslim 1164 ("fasts Ramadan, then follows it with six of Shawwal"); if many Qaza days prevent finishing inside Shawwal, some jurists allow observing the 6 days first and completing Qaza later.',
        },
        reference: 'Sahih Muslim 1164',
      },
      {
        id: 'qaza-q5',
        question: { ur: 'عاشورہ کے روزے میں ۹ اور ۱۰ محرم دونوں رکھنے کا حکم کیوں دیا گیا؟', en: 'Why is fasting both the 9th and 10th of Muharram recommended for Ashura?' },
        answer: {
          ur: '۱۰ محرم کے ساتھ ۹ (یا ۱۱) محرم کا روزہ ملا کر رکھنے کا مقصد یہود کی مشابہت سے بچنا ہے جیسا کہ صحیح مسلم (۱۱۳۴) میں نبی ﷺ نے آئندہ سال ۹ تاریخ کو بھی روزہ رکھنے کا عزم فرمایا تھا۔',
          en: 'Combining the 9th (or 11th) with the 10th of Muharram distinguishes Muslim practice from earlier communities, as the Prophet ﷺ resolved in Sahih Muslim 1134.',
        },
        reference: 'Sahih Muslim 1134',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صحت مند نوجوان یا مسافر کا روزہ رکھنے کی طاقت ہونے کے باوجود صرف فدیہ دے کر قضا چھوڑ دینا۔', en: 'A healthy person paying Fidyah instead of making up missed days later.' },
        correction: {
          ur: 'فدیہ صرف اس دائمی معذور یا انتہائی عمر رسیدہ شخص کے لیے ہے جو دوبارہ کبھی روزہ رکھنے کے قابل نہ ہو؛ صحت مند کو قضا کرنا فرض ہے۔',
          en: 'Fidyah never replaces Qaza for anyone who is capable of fasting later in the year.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'کفارہ کی سنگین نوعیت', en: 'Gravity of Breaking a Ramadan Fast Intentionally' },
        body: {
          ur: 'بلا عذرِ شرعی رمضان کا فرض روزہ جان بوجھ کر توڑنا کبیرہ گناہوں میں سے ہے جس پر توبہ، قضا اور تفصیلی کفارہ عائد ہوتا ہے؛ ایسے معاملات میں مستند عالم سے رہنمائی حاصل کریں۔',
          en: 'Deliberately violating an active Ramadan fast without valid excuse is a grave sin carrying obligatory repentance and specific expiation.',
        },
      },
    ],
    researchSources: makeResearchSources('roze ki qaza fidya kaffara', 'Roza Qaza, Fidya aur Kaffara ke Masail (Verified Sources)'),
    lastVerified: '2026-12-15',
  },

  // 9. ZAKAT
  {
    id: 'zakat-farziyat-nisab-masarif',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-obligations',
    title: {
      ur: 'زکوٰۃ کی فرضیت، نصاب، قابلِ زکوٰۃ اموال، قرض اور ۸ قرآنی مصارف',
      en: 'Zakat Obligation, Nisab Thresholds, Assets, Debts & 8 Recipients',
    },
    shortSubtitle: {
      ur: 'ساڑھے ۷ تولہ سونا یا ساڑھے ۵۲ تولہ چاندی، قمری سال، نقدی، کاروبار، پلاٹس اور مصارف',
      en: 'Gold/Silver Nisab, Hawl lunar year, cash, jewelry, stock, real estate & Surah At-Tawbah recipients',
    },
    briefIntro: {
      ur: 'زکوٰۃ اسلام کا تیسرا بنیادی رکن ہے جسے قرآنِ مجید میں نماز کے ساتھ بار بار فرض قرار دیا گیا۔ یہ مال کو پاک کرتی، برکت بڑھاتی اور معاشرے سے غربت کم کرتی ہے۔ اس مکمل گائیڈ میں نصاب، قمری سال کی شرط، سونا چاندی، نقدی، کاروباری مال، پراپرٹی، قرض اور ۸ مصارفِ زکوٰۃ آسان فہم انداز میں بیان کیے گئے ہیں۔',
      en: 'Zakat is the third pillar of Islam, repeatedly paired with Salah in the Qur’an. Far from an ordinary tax, it purifies wealth and upholds social justice. This comprehensive guide covers Nisab values, the lunar year (Hawl), gold/silver, cash, investments, property/plots, debts, and the eight Quranic recipient categories.',
    },
    explanationSections: [
      {
        id: 'zakat-nisab-hawl',
        heading: { ur: 'زکوٰۃ کب فرض ہوتی ہے؟ نصاب اور قمری سال (حولانِ حول)', en: 'When Does Zakat Become Obligatory? Nisab & Hawl' },
        body: {
          ur: 'جب کسی عاقل بالغ مسلمان کے پاس بنیادی ضروریات (رہائشی مکان، گھریلو سامان، ذاتی سواری) اور فوری قرضوں کے بعد کم از کم ساڑھے ۷ تولہ (۸۷.۴۸ گرام) سونا یا ساڑھے ۵۲ تولہ (۶۱۲.۳۶ گرام) چاندی کی مالیت کے برابر قابلِ زکوٰۃ مال موجود ہو، اور اس پر ایک پورا قمری (اسلامی) سال گزر جائے تو کل بچت پر ۲.۵ فیصد (چالیسواں حصہ) زکوٰۃ فرض ہو جاتی ہے۔ اگر کسی کے پاس نقدی، شیئرز یا ملا جلا مال ہو تو مستحقین کی بہتری کی خاطر جمہور علماء چاندی کے نصاب کو معیار بناتے ہیں (اور بعض معاصر اہلِ علم صرف سونے کی صورت میں سونے اور نقدی/تجارت میں چاندی یا سونے کے فقہی دلائل بیان کرتے ہیں)۔',
          en: 'Zakat (2.5% annually) is obligatory upon any Muslim whose surplus zakatable wealth—beyond basic living needs and immediate due debts—meets or exceeds Nisab (87.48g gold or 612.36g silver) and completes one full Islamic lunar year (Hawl). When holding mixed wealth (cash + gold/stock), most scholars evaluate Nisab using silver so more needy recipients benefit.',
        },
        bullets: [
          { ur: 'سونا اور چاندی: خواہ بسکٹ/سکے ہوں یا استعمال کے زیورات، جمہور و فقہِ حنفی کے نزدیک ہر طرح کے خالص سونے چاندی پر زکوٰۃ واجب ہے (امام شافعیؒ و دیگر ائمہ کے ہاں ذاتی استعمال کے مباح زیور میں رخصت کا قول بھی ہے؛ احتیاط و راجح قول ادا کرنے میں ہے)۔', en: 'Gold & Silver: Applicable to bullion and jewelry alike under Hanafi & authentic Hadith verdicts (Shafi’i/Maliki/Hanbali schools allow exemption for personal everyday worn jewelry; paying on gold/silver jewelry is safer).' },
          { ur: 'پراپرٹی اور پلاٹس: ذاتی رہائشی مکان یا کرایہ پر دیے گئے مکان کی اصل قیمت پر زکوٰۃ نہیں بلکہ صرف جمع شدہ کرایہ اگر نصاب تک پہنچے تو اس پر ہے؛ البتہ جو پلاٹ یا مکان بیچ کر نفع کمانے (تجارت) کی نیت سے خریدا گیا ہو، اس کی موجودہ بازاری قیمت پر زکوٰۃ فرض ہے۔', en: 'Property & Plots: Personal homes and rental properties themselves are exempt (only saved rental cash is zakatable). Plots or properties bought specifically for resale/trading ARE zakatable at current market value.' },
          { ur: 'قرض: جو فوری قرض آپ نے ادا کرنا ہے وہ کل اثاثوں سے منہا ہو گا (طویل مدتی اقساط میں عموماً صرف رواں سال کی واجب قسط منہا کی جاتی ہے)۔ اور جو قرض آپ نے کسی کو دیا ہوا ہے اور واپسی کی امید ہے تو اس پر بھی زکوٰۃ ہے (وصول ہونے پر یا ہر سال)۔', en: 'Debts: Due short-term debts (or current year’s installment on long-term loans) are deducted from assets, while recoverable loans you gave out remain zakatable.' },
        ],
      },
      {
        id: 'zakat-eight-recipients',
        heading: { ur: 'زکوٰۃ کے ۸ قرآنی مصارف اور ممنوع رشتے', en: 'The Eight Quranic Recipients & Prohibited Relatives' },
        body: {
          ur: 'سورۃ التوبہ آیت ۶۰ میں اللہ تعالیٰ نے زکوٰۃ کے مصارف خود متعین کر دیے: (۱) فقراء (محتاج)، (۲) مساکین (نہایت تنگ دست)، (۳) عاملینِ زکوٰۃ، (۴) مؤلفۃ القلوب، (۵) گردنیں آزاد کرانے میں، (۶) مقروض (جو قرض اتارنے سے عاجز ہوں)، (۷) فی سبیل اللہ، اور (۸) مسافر جو راستے میں ضرورت مند ہو جائے۔',
          en: 'Surah At-Tawbah (9:60) strictly defines the eight valid categories: the poor (Fuqara), the needy (Masakin), authorized Zakat administrators, reconciling hearts, freeing captives, burdened debtors, in Allah’s cause (Fi Sabilillah), and stranded travelers.',
        },
        bullets: [
          { ur: 'مستحق رشتہ دار: بھائی، بہن، چچا، ماموں، خالہ اور دیگر مستحق رشتہ دار اگر صاحبِ نصاب نہ ہوں تو انہیں زکوٰۃ دینے پر دوہرا ثواب ملتا ہے۔', en: 'Eligible Relatives: Giving Zakat to needy siblings, aunts, uncles, or cousins carries double reward (charity + family ties).' },
          { ur: 'جن کو زکوٰۃ نہیں دی جا سکتی: اپنے اصول (والدین، دادا، دادی، نانا، نانی)، فروع (اولاد، پوتے، نواسے)، میاں یا بیوی کو زکوٰۃ دینا جائز نہیں، نہ ہی کسی غیر مسلم یا سید (بنو ہاشم) کو زکوٰۃ دی جا سکتی ہے۔', en: 'Ineligible Relatives: Never give Zakat to your parents, grandparents, children, grandchildren, spouse, affluent people, or Banu Hashim/Sayyid households (give voluntary Sadaqah instead).' },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'اپنی سالانہ زکوٰۃ کی قمری تاریخ مقرر کریں', en: 'Fix an Annual Islamic Calendar Date' },
        detail: {
          ur: 'اکثر مسلمان ۱ رمضان یا ۱۰ محرم جیسی کوئی ایک چاند کی تاریخ مقرر کر لیتے ہیں؛ ہر سال اسی دن کل سونا، چاندی، نقدی، بینک بیلنس، شیئرز اور تجارتی مال کا حساب کریں۔',
          en: 'Pick one consistent Hijri date every year (such as 1st Ramadan) to total all cash, gold/silver, receivables, investments, and trade stock.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'واجب قرض تفریق کر کے ۲.۵٪ نکالیں', en: 'Subtract Due Debts & Calculate 2.5%' },
        detail: {
          ur: 'مجموعی اثاثوں میں سے فوری ادا کرنے والے قرض نکال کر دیکھیں کہ خالص مالیت نصاب کے برابر یا زائد ہے؟ اگر ہاں تو النور زکوٰۃ کیلکولیٹر سے ۲.۵ فیصد حساب نکالیں۔',
          en: 'Deduct immediate liabilities, verify net wealth meets Nisab, and compute 2.5% using the Al Noor Zakat Calculator.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'تحقیق کے ساتھ مستحقین تک پہنچائیں', en: 'Verify & Distribute Directly to Eligible Recipients' },
        detail: {
          ur: 'پہلے مستحق رشتہ داروں اور محلے کے سفید پوش ضرورت مندوں کو ترجیح دیں، یا مستند غیر جانبدار فلاحی ادارے کو واضح نیت کے ساتھ دیں۔',
          en: 'Prioritize deserving relatives and local needy families—checking carefully that organizations deliver Zakat purely to verified eligible recipients.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        9,
        60,
        'بیشک صدقات (زکوٰۃ) تو صرف فقیروں، مسکینوں، اس پر مقرر عاملوں، دلجوئی کیے جانے والوں، گردنیں آزاد کرانے، مقروضوں، اللہ کی راہ اور مسافر کے لیے ہیں۔ یہ اللہ کی طرف سے مقرر کردہ فریضہ ہے۔',
        'Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together and for freeing captives and for those in debt and for the cause of Allah and for the [stranded] traveler - an obligation [imposed] by Allah.',
        { ur: 'زکوٰۃ کے آٹھوں مصارف کی قطعی قرآنی فہرست؛ اس کے باہر زکوٰۃ صرف نہیں کی جا سکتی۔', en: 'Establishes the definitive eight recipient categories for Zakat.' }
      ),
      quranRef(
        9,
        103,
        'ان کے مالوں میں سے صدقہ (زکوٰۃ) لے لیجیے جس کے ذریعے آپ انہیں پاک اور پاکیزہ کر دیں۔',
        'Take, [O Muhammad], from their wealth a charity by which you purify them and cause them increase.',
        { ur: 'زکوٰۃ کی روحانی و معاشی برکت اور تطہیرِ مال کا بیان۔', en: 'Explains how Zakat purifies both the heart and one’s remaining wealth.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1395', {
        ur: 'معاذ بن جبلؓ کو یمن بھیجتے وقت نبی ﷺ نے زکوٰۃ کو مالداروں سے لے کر فقیروں میں لوٹانے کا واضح نظام سکھایا۔',
        en: 'Command to Mu’adh ibn Jabal (RA) establishing Zakat collection from the wealthy and return to the local needy.',
      }),
      hadithRef('bukhari-1483', {
        ur: 'بنیادی ضرورت کے غلام اور گھوڑے (یعنی ذاتی استعمال کی سواری/گھر) پر زکوٰۃ معاف ہونے کی نص۔',
        en: 'Confirms personal residence and items of daily use are exempt from Zakat.',
      }),
    ],
    faqs: [
      {
        id: 'zakat-q1',
        question: { ur: 'کیا تنخواہ کی ہر ماہ کی کمائی پر الگ الگ سال گزرنا ضروری ہے؟', en: 'Must a separate year pass on every monthly paycheck?' },
        answer: {
          ur: 'اگر سال کے شروع میں آپ پہلے سے صاحبِ نصاب تھے، تو اپنی مقررہ سالانہ زکوٰۃ کی تاریخ پر جتنی کل نقدی اور بچت اس دن موجود ہو اس سب پر اکٹھے ۲.۵ فیصد زکوٰۃ نکال دینا آسان، رائج اور جمہور فقہاء کے ہاں معتبر طریقہ ہے (اس سے ہر مہینے کی الگ گنتی کی مشقت ختم ہو جاتی ہے)۔',
          en: 'Once you own Nisab, simply evaluate your total net balance on your fixed annual Zakat date and pay 2.5% on whatever is saved that day—this is standard practice in Hanafi fiqh and removes tracking every deposit.',
        },
        reference: 'Mal-e-Mustafad principle in Hanafi & practical Zakat accounting',
      },
      {
        id: 'zakat-q2',
        question: { ur: 'کیا زکوٰۃ کی رقم سے مسجد کی تعمیر، اسکول کی عمارت یا سڑک بنانا جائز ہے؟', en: 'Can Zakat be used to build mosques, roads, or hospital buildings?' },
        answer: {
          ur: 'جمہور فقہاء (اربعہ ائمہ) کے نزدیک زکوٰۃ میں "تملیک" (کسی مستحق فقیر/مسکین کو مالک بنانا) ضروری ہے؛ اس لیے زکوٰۃ کی رقم براہِ راست مسجد کی اینٹ گارے یا عمومی عمارت پر لگانا جائز نہیں (ان کاموں کے لیے نفلی صدقہ اور عطیات دیں)۔ البتہ غریب مریضوں کے علاج، غریب طلباء کی فیس یا مستحقین کو راشن دینے پر زکوٰۃ لگ سکتی ہے۔',
          en: 'Under classical Sunni fiqh, Zakat requires transferring ownership (Tamleek) to eligible needy individuals—it should not fund bricks/construction of mosques or general infrastructure (use voluntary Sadaqah for that), though direct aid to indigent patients or needy students is valid.',
        },
        reference: 'Quran 9:60; classical juristic rule of Tamleek',
      },
      {
        id: 'zakat-q3',
        question: { ur: 'شیئرز (حصص) اور میوچل فنڈز پر زکوٰۃ کیسے نکالی جائے؟', en: 'How is Zakat calculated on stocks and mutual funds?' },
        answer: {
          ur: 'اگر شیئرز خرید و فروخت (تجارت) کے لیے رکھے ہیں تو سال کے اختتام پر پوری بازاری قیمت کا ۲.۵٪ نکالیں۔ اگر طویل مدتی سرمایہ کاری (منافع) کی نیت ہے تو کمپنی کے قابلِ زکوٰۃ اثاثوں (نقدی، وصولیاں اور تجارتی مال) کے تناسب پر زکوٰۃ لگتی ہے یا احتیاطاً پوری قیمت پر نکالی جا سکتی ہے۔',
          en: 'Short-term trading shares are zakatable at 2.5% of total market value; for long-term dividend holdings, pay 2.5% on the underlying company’s zakatable assets ratio (or 2.5% of full value as a simple cautious default).',
        },
        reference: 'Contemporary Islamic Finance Councils (AAOIFI Standard 35)',
      },
      {
        id: 'zakat-q4',
        question: { ur: 'کیا زکوٰۃ قسطوں میں سال بھر تھوڑی تھوڑی کر کے ادا کی جا سکتی ہے؟', en: 'Can Zakat be paid gradually in monthly installments?' },
        answer: {
          ur: 'جی ہاں! اگر آپ اپنے سال کی متوقع زکوٰۃ پیشگی ہر ماہ ضرورت مندوں کو دیتے رہیں اور سال پورا ہونے پر حساب برابر کر لیں تو بالکل جائز ہے، البتہ سال مکمل ہونے کے بعد بلا عذر تاخیر کرنا درست نہیں۔',
          en: 'Yes—paying Zakat in advance across the year and reconciling the balance on your Zakat anniversary is fully allowed, whereas delaying past the due date without valid cause is discouraged.',
        },
        reference: 'Permissibility of Ta’jeel az-Zakat (advancing payment)',
      },
      {
        id: 'zakat-q5',
        question: { ur: 'میاں بیوی کا سونا اور نقدی علیحدہ گنی جائے گی یا اکٹھی؟', en: 'Are a husband and wife’s gold and savings combined for Nisab?' },
        answer: {
          ur: 'اسلام میں ہر فرد اپنی ذاتی ملکیت کا خود ذمہ دار ہے؛ شوہر اپنے مال کا حساب کرے اور بیوی اپنے ذاتی سونے چاندی اور بچت کی خود ذمہ دار ہے۔ دونوں کی ملکیت الگ الگ شمار ہو گی۔',
          en: 'No—ownership in Islam is individual. A husband calculates his own assets, and a wife calculates her personal gold, jewelry, and savings independently.',
        },
        reference: 'Individual financial accountability in Shariah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بنیادی ضروریات کے باوجود محض سونا نہ ہونے کی وجہ سے بینک بیلنس یا کاروباری مال پر زکوٰۃ نہ نکالنا۔', en: 'Thinking Zakat only applies to gold, ignoring savings or business stock.' },
        correction: {
          ur: 'نقدی، بینک اکاؤنٹ، بچت سرٹیفکیٹ، کاروباری سامان اور فروخت کے پلاٹس سب مل کر نصاب کو پہنچیں تو زکوٰۃ فرض ہے۔',
          en: 'All cash, bank balances, inventory, and resale plots combine toward Nisab and are zakatable at 2.5%.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'النور زکوٰۃ کیلکولیٹر سے فوری اور درست حساب لگائیں', en: 'Use Al Noor’s Verified Zakat Calculator' },
        body: {
          ur: 'سونے و چاندی کے موجودہ نرخ، قرض کی کٹوتی اور کاروباری اثاثوں کا آسان حساب لگانے کے لیے النور ایپ کے اندر موجود مکمل زکوٰۃ کیلکولیٹر استعمال کریں۔',
          en: 'For step-by-step calculation with gold/silver Nisab standards, debt deductions, and business inventory, use Al Noor’s built-in Zakat Calculator.',
        },
      },
    ],
    researchSources: makeResearchSources('zakat ke ahkam o masail nisab', 'Zakat ke Ahkam, Nisab aur Masarif (Verified Sources)'),
    relatedTools: [
      { to: '/tools/zakat', icon: 'ri-calculator-line', label: { ur: 'النور زکوٰۃ کیلکولیٹر کھولیں', en: 'Open Zakat Calculator' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 10. FITRANA & USHR
  {
    id: 'sadqa-e-fitr-ushr',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-recipients-charity',
    title: {
      ur: 'صدقہ فطر (فطرانہ)، عشر، صدقہ جاریہ اور مستحقینِ زکوٰۃ',
      en: 'Sadaqah al-Fitr (Fitrana), Agricultural Ushr & Voluntary Sadaqah',
    },
    shortSubtitle: {
      ur: 'فطرانے کی مقدار و وقت، زرعی زمین پر ۱۰٪ اور ۵٪ عشر، صدقہ جاریہ اور عام غلطیاں',
      en: 'Exact Fitrana measure & deadline before Eid prayer, 10% vs 5% Ushr on crops & ongoing charity',
    },
    briefIntro: {
      ur: 'صدقہ فطر ہر مسلمان (بچے اور بڑے، مرد اور عورت) کی طرف سے رمضان کے اختتام پر غریبوں کی عید میں خوشی شامل کرنے اور روزے کی لغویات کی پاکیزگی کے لیے فرض کیا گیا ہے۔ اس کے ساتھ زرعی پیداوار پر عُشر اور نفلی صدقہ جاریہ کے اہم شرعی مسائل بھی اس مضمون میں بیان کیے گئے ہیں۔',
      en: 'Sadaqah al-Fitr (Fitrana) is obligatory at the end of Ramadan on every Muslim household to purify fasts from idle speech and ensure the poor rejoice on Eid. Alongside it, this guide explains Ushr on agricultural harvests and the enduring rewards of Sadaqah Jariyah.',
    },
    explanationSections: [
      {
        id: 'fitrana-rules',
        heading: { ur: 'صدقہ فطر کس پر لازم ہے، مقدار کیا ہے اور کب ادا کریں؟', en: 'Who Pays Fitrana, Exact Amount & Deadline' },
        body: {
          ur: 'صحیح بخاری (۱۵۰۳) کے مطابق نبی ﷺ نے ایک صاع کھجور یا ایک صاع جَو (اور صحابہ کے دور میں گندم، کشمش یا پنیر) ہر آزاد، غلام، مرد، عورت، چھوٹے اور بڑے مسلمان پر صدقہ فطر فرض قرار دیا۔ ایک صاع جدید پیمانے میں تقریباً ۲.۵ سے ۳ کلوگرام اناج بنتا ہے (اور فقہ حنفی میں گندم کے لیے نصف صاع یعنی تقریباً پونے دو سے دو کلوگرام گندم یا اس کی قیمت مقرر ہے؛ احتیاطاً یا زیادہ غریب فائدے کے لیے پورا ایک صاع یا اعلیٰ قیمت دینا افضل ہے)۔',
          en: 'In Sahih al-Bukhari 1503, the Prophet ﷺ obligated one Sa’ (approx. 2.5–3 kg in modern weight) of staple grain/dates per household member—young or old, male or female. Hanafi jurists allow half a Sa’ (~1.75–2 kg) specifically for wheat or its cash equivalent; paying the fuller amount or higher staple price benefits the needy even more.',
        },
        bullets: [
          { ur: 'ادائیگی کا وقت: عید کی نماز سے پہلے پہلے ادا کرنا لازم ہے؛ عید سے ایک دو دن پہلے بھی دیا جا سکتا ہے (صحیح بخاری ۱۵۱۱)۔ اگر عید کی نماز کے بعد ادا کیا جائے تو عام صدقہ شمار ہو گا۔', en: 'Deadline: Must be distributed before the Eid prayer (giving 1–2 days early is established from Ibn Umar RA). Delaying past Eid prayer reduces it to ordinary charity.' },
          { ur: 'نقد قیمت بمقابلہ اناج: جمہور محدثین اصل غلہ دینے کو سنت قرار دیتے ہیں جبکہ فقہِ حنفی میں غریب کی ضرورت کی خاطر نقد رقم دینا بھی جائز ہے تاکہ وہ کپڑے یا ضروریات خرید سکے۔', en: 'Grain vs Cash: Majority Hadith scholars prefer staple food directly, while Hanafi jurists permit cash equivalent when more beneficial to poor families.' },
        ],
      },
      {
        id: 'ushr-rules',
        heading: { ur: 'زرعی پیداوار پر عشر (۱۰٪ بمقابلہ ۵٪)', en: 'Agricultural Zakat (Ushr: 10% vs 5%)' },
        body: {
          ur: 'زراعت و باغات کی پیداوار پر سال گزرنے کا انتظار نہیں کیا جاتا بلکہ کٹائی کے دن ہی حق نکالنا فرض ہے (سورۃ الانعام ۶:۱۴۱)۔ صحیح بخاری (۱۴۸۳) کے مطابق جو زمین بارش، چشمے یا نہر کے قدرتی بہاؤ سے سیراب ہو اس میں دسواں حصہ (۱۰٪ عُشر)، اور جو زمین ٹیوب ویل، ڈیزل، بجلی یا محنت کے ذریعے پانی کھینچ کر سیراب ہو اس میں بیسواں حصہ (۵٪ نصف عُشر) واجب ہے۔',
          en: 'Unlike monetary Zakat, agricultural produce does not wait for a year—it is due on harvest day (Qur’an 6:141). Under Sahih al-Bukhari 1483, land watered naturally by rain or rivers owes 10% (Ushr), whereas crops irrigated via mechanical pumping, tube-wells, or paid water owe 5% (half-Ushr).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'گھر کے تمام افراد کا شمار کریں', en: 'Count Every Household Member' },
        detail: {
          ur: 'گھر کے سربراہ کی ذمہ داری ہے کہ اپنی طرف سے، بیوی، بچوں اور زیرِ کفالت افراد کی طرف سے فطرانہ شمار کریں۔ (دورانِ رمضان وفات پا جانے والے پر نہیں؛ جو بچہ عید کی صبح سے پہلے پیدا ہو اس کا فطرانہ نکالیں)۔',
          en: 'Count yourself, spouse, and all dependents for Fitrana (including babies born before Eid dawn).',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'عید سے ایک دو دن قبل مستحقین تک پہنچائیں', en: 'Distribute Before Eid Morning' },
        detail: {
          ur: '۲۸ یا ۲۹ رمضان کو ہی مستحق غریب خاندانوں کو فطرانہ پہنچا دیں تاکہ وہ عید کی خریداری کر سکیں۔',
          en: 'Deliver Fitrana a day or two before Eid so poor families can prepare properly for Eid day.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        6,
        141,
        'ان کے پھل میں سے کھاؤ جب وہ پھل لائیں، اور اس کی کٹائی کے دن اس کا حق (عشر) ادا کرو، اور اسراف نہ کرو۔',
        'Eat of [each of] its fruit when it yields and give its due [zakah] on the day of its harvest. And be not excessive.',
        { ur: 'فصل کی کٹائی کے دن زرعی زکوٰۃ (عشر) ادا کرنے کا واضح قرآنی حکم۔', en: 'Mandates paying agricultural charity on harvest day without waiting for a full year.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1503', {
        ur: 'نبی ﷺ نے عید کی نماز کے لیے نکلنے سے پہلے ہر مسلمان (چھوٹے بڑے، مرد و عورت) پر ایک صاع صدقہ فطر فرض فرمایا۔',
        en: 'Establishes the obligation, measure (one Sa’), inclusivity, and pre-Eid-prayer timing of Fitrana.',
      }),
      hadithRef('bukhari-1483', {
        ur: 'اس حدیث میں بارانی و قدرتی آبپاشی پر ۱۰٪ اور مصنوعی آبپاشی (کنویں/ٹیوب ویل) پر ۵٪ عشر مقرر فرمایا گیا ہے۔',
        en: 'Fixes the exact agricultural Ushr rates of 10% for rain-fed vs 5% for mechanically irrigated crops.',
      }),
    ],
    faqs: [
      {
        id: 'fitr-q1',
        question: { ur: 'کیا بیرونِ ملک رہنے والے اپنے آبائی ملک میں غریبوں کو فطرانہ بھیج سکتے ہیں؟', en: 'Can expatriates send their Fitrana back to needy families in their home country?' },
        answer: {
          ur: 'افضل یہ ہے کہ جس جگہ انسان خود موجود ہے وہیں کے مستحقین کو دیا جائے، تاہم اگر آپ کے شہر میں شدید حاجت مند نہ ملیں یا آبائی وطن میں مستحق رشتہ دار سخت ضرورت میں ہوں تو وہاں بھیجنا بالکل جائز ہے—بس وقت کی پابندی (عید سے قبل ادائیگی) کا خیال رکھیں۔',
          en: 'Giving where you reside is preferred, yet sending Fitrana to truly impoverished relatives or communities back home is widely permitted provided it reaches them before Eid prayer.',
        },
        reference: 'Scholarly guidance on transferring Zakat/Fitrana for greater need',
      },
      {
        id: 'fitr-q2',
        question: { ur: 'کیا ایک ہی غریب کو پورے گھر کا فطرانہ یا کئی غریبوں کو تقسیم کر سکتے ہیں؟', en: 'Can one household’s entire Fitrana go to one poor family?' },
        answer: {
          ur: 'جی ہاں! ایک ہی مستحق خاندان کو پورے گھر کا فطرانہ دینا بھی درست ہے اور متعدد مستحقین میں تقسیم کرنا بھی جائز ہے۔',
          en: 'Yes. You may give your entire family’s Fitrana to one deserving household or divide it among multiple needy individuals.',
        },
        reference: 'Classical consensus',
      },
      {
        id: 'fitr-q3',
        question: { ur: 'کیا عشر نکالنے سے پہلے کھاد، بیج اور اسپرے کے اخراجات کاٹے جا سکتے ہیں؟', en: 'Are farming expenses (fertilizer, seeds, fuel) deducted before calculating Ushr?' },
        answer: {
          ur: 'یہ فقہی اختلافی مسئلہ ہے: امام ابو حنیفہؒ و اکثر متقدمین کل پیداوار سے ۱۰٪ یا ۵٪ نکالنے کے قائل ہیں (کیونکہ مصنوعی آبپاشی کی رعایت پہلے ہی شرح کو ۱۰٪ سے ۵٪ کر کے دی جا چکی ہے)۔ البتہ بعض فقہاء و معاصر علماء قرض کے طور پر لیے گئے کھیتی باڑی اخراجات منہا کرنے کی گنجائش بیان کرتے ہیں؛ احتیاط کل پیداوار پر ۵٪ (اگر مشین/ٹیوب ویل ہے) ادا کرنے میں ہے۔',
          en: 'Classical majority jurists calculate 10% or 5% on gross harvest (as the lower 5% rate already offsets irrigation costs), while some jurists allow deducting borrowed cultivation costs. Paying 5% of total crop when artificially irrigated is safest.',
        },
        reference: 'Comparative Fiqh on Ushr expenses',
      },
      {
        id: 'fitr-q4',
        question: { ur: 'صدقہ جاریہ کی بہترین صورتیں کون سی ہیں؟', en: 'What are the most rewarding forms of Sadaqah Jariyah?' },
        answer: {
          ur: 'صحیح مسلم (۱۶۳۱) میں تین چیزوں کا ثواب مرنے کے بعد بھی جاری رہنے کا ذکر ہے: (۱) صدقہ جاریہ (پانی کی سبیل/کنواں، مسجد، ہسپتال، تعلیمی ادارہ)، (۲) نفع بخش علم، اور (۳) نیک اولاد جو دعا کرے۔',
          en: 'Sahih Muslim 1631 highlights ongoing charity (wells, clean water, mosques, schools), beneficial knowledge, and righteous children praying for their parents.',
        },
        reference: 'Sahih Muslim 1631',
      },
      {
        id: 'fitr-q5',
        question: { ur: 'کیا قرض دار غریب پر بھی صدقہ فطر واجب ہے؟', en: 'Must a truly impoverished person pay Fitrana?' },
        answer: {
          ur: 'جمہور کے نزدیک جس کے پاس عید کے دن اور رات کی خوراک سے زائد کھانے یا غلے کی گنجائش ہو وہ فطرانہ دے، اور جو خود اتنا محتاج ہو کہ کھانے کا انتظام بھی نہ ہو اس پر واجب نہیں بلکہ وہ مستحق ہے کہ اسے فطرانہ دیا جائے۔',
          en: 'Anyone possessing surplus food/means beyond their family’s needs for Eid day and night pays Fitrana; the destitute without surplus are recipients, not payers.',
        },
        reference: 'Majority Sunni consensus',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'فطرانہ عید کی نماز کے بعد یا ہفتوں بعد ادا کرنا۔', en: 'Paying Fitrana after Eid prayer.' },
        correction: {
          ur: 'سنن ابی داؤد (۱۶۰۹) میں ہے کہ عید کی نماز سے پہلے ادا کیا جائے تو مقبول فطرانہ ہے، اور نماز کے بعد عام صدقہ ہے۔',
          en: 'Distribute before Eid prayer so it counts as accepted Zakat al-Fitr rather than ordinary charity (Abu Dawud 1609).',
        },
        reference: 'Sunan Abi Dawud 1609',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'فطرانہ اور زکوٰۃ کے مستحقین ایک ہی ہیں', en: 'Same Recipients as Zakat' },
        body: {
          ur: 'جس طرح زکوٰۃ والدین، اولاد، میاں بیوی یا غیر مسلم کو نہیں دی جا سکتی، اسی طرح صدقہ فطر بھی صرف مستحق غریب مسلمانوں کو دیا جاتا ہے۔',
          en: 'Like Zakat, Fitrana cannot be paid to one’s parents, children, or spouse, and should go to deserving poor Muslims.',
        },
      },
    ],
    researchSources: makeResearchSources('sadqa e fitr fitrana aur ushr ke masail', 'Sadqa-e-Fitr (Fitrana) aur Ushr ke Ahkam (Verified Sources)'),
    relatedTools: [
      { to: '/tools/zakat', icon: 'ri-calculator-line', label: { ur: 'زکوٰۃ و نصاب کیلکولیٹر', en: 'Open Zakat Calculator' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 11. UMRAH
  {
    id: 'umrah-ka-tariqa-ihram',
    categoryId: 'hajj-aur-umrah',
    subcategoryId: 'umrah-women-issues',
    title: {
      ur: 'احرام، میقات، پابندیاں اور عمرہ کا مکمل مسنون طریقہ',
      en: 'Ihram Prohibitions, Miqat & Complete Step-by-Step Umrah Guide',
    },
    shortSubtitle: {
      ur: 'میقات سے احرام باندھنا، تلبیہ، طواف، سعی، حلق یا قصر اور خواتین و عام غلطیوں کی اصلاح',
      en: 'Entering Ihram properly, prohibited acts, Tawaf, Safa-Marwah Sa’i, trimming & women’s issues',
    },
    briefIntro: {
      ur: 'عمرہ کو "حجِ اصغر" کہا گیا ہے جو سال کے کسی بھی وقت ادا کیا جا سکتا ہے اور گناہوں کے کفارے کا ذریعہ ہے۔ صحیح مسلم کے مطابق ایک عمرہ دوسرے عمرے تک کے گناہوں کو مٹا دیتا ہے۔ اس مضمون میں میقات سے احرام باندھنے سے لے کر طواف، سعی اور حلق یا قصر تک عمرہ کا پورا طریقہ مستند احادیث سے بیان کیا گیا ہے۔',
      en: 'Umrah is the lesser pilgrimage performed year-round that expiates sins between one Umrah and the next (Bukhari 1773). This comprehensive step-by-step guide walks beginners through Miqat boundaries, Ihram rules for men and women, Talbiyah, Tawaf of the Ka’bah, Sa’i between Safa and Marwah, and shaving or trimming hair.',
    },
    explanationSections: [
      {
        id: 'umrah-miqat-ihram',
        heading: { ur: 'میقات اور احرام کی پابندیاں', en: 'Miqat Boundaries & Prohibitions of Ihram' },
        body: {
          ur: 'میقات وہ متعین جغرافیائی حدود ہیں جن سے باہر سے آنے والا کوئی بھی حاجی یا معتمر بغیر احرام کے مکہ مکرمہ کی طرف نہیں گزر سکتا (مثلاً پاکستان/انڈیا سے آنے والوں کی میقات یلملم ہے، اور اگر مدینہ منورہ سے مکہ جائیں تو ذوالحلیفہ/ابیارِ علی میقات ہے)۔ ہوائی جہاز میں سفر کرنے والے پرواز سے پہلے یا میقات گزرنے سے قبل احرام کی چادریں باندھ کر نیت کر لیتے ہیں۔',
          en: 'Miqat are the designated entry boundaries around Makkah which pilgrims must not cross without entering Ihram (e.g., Yalamlam for South Asia flights; Dhul-Hulayfah/Abyar Ali when traveling from Madinah). Air travelers change into Ihram garments beforehand and make the intention prior to passing the Miqat boundary.',
        },
        bullets: [
          { ur: 'مردوں کا احرام: دو سفید ان سلی چادریں (ازار اور رداء)؛ سلا ہوا لباس (کرتا، پاجامہ، انڈرویئر)، موزے اور سر یا چہرہ ڈھانپنا ممنوع ہے۔', en: 'Men’s Ihram: Two unstitched sheets (wrap & upper shawl) with open footwear; stitched clothing, underwear, covering the head/face, and socks are prohibited.' },
          { ur: 'خواتین کا احرام: خواتین اپنا عام باوقار سلا ہوا شرعی لباس پہنیں، صرف چہرے پر براہِ راست چپکا ہوا نقاب اور ہاتھوں کے دستانے نہ پہنیں (غیر مردوں کے سامنے سر کے اوپر سے دوپٹہ/جھالر لٹکا سکتی ہیں)۔', en: 'Women’s Ihram: Wear regular modest stitched clothes, avoiding fitted face-veil (Niqab) and gloves—simply drape a loose cloth over the face if needed around non-Mahrams.' },
          { ur: 'مشترکہ پابندیاں: خوشبو لگانا، بال یا ناخن کاٹنا، شکار کرنا، ازدواجی تعلق یا شہوت کی باتیں، جھگڑا کرنا اور نکاح کرنا/کرانا۔', en: 'Prohibitions for Both: Applying fragrance, cutting hair or nails, hunting, marital intimacy, quarreling, and contracting marriage.' },
        ],
      },
      {
        id: 'umrah-tawaf-sai',
        heading: { ur: 'طواف اور سعی کے اہم مسائل', en: 'Essential Rules of Tawaf & Sa’i' },
        body: {
          ur: 'حجرِ اسود سے شروع کر کے کعبہ کے گرد سات چکر لگانا طواف ہے (باوضو ہونا، حطیم سے باہر گھومنا اور رمل یعنی پہلے تین چکروں میں مردوں کا تیز چلنا مسنون ہے)۔ طواف کے بعد مقامِ ابراہیم کے قریب دو رکعت نماز اور آبِ زمزم نوش کر کے صفا اور مروہ کے درمیان سات چکر (صفا سے مروہ پہلا، مروہ سے صفا دوسرا...) مکمل کیے جاتے ہیں۔',
          en: 'Tawaf consists of 7 counterclockwise circuits starting from the Black Stone (in Wudu, circling outside the Hijr Ismail wall, with men walking briskly in the first 3 circuits and uncovering the right shoulder—Idtiba). After 2 rakats near Maqam Ibrahim and Zamzam water, perform 7 laps between Safa and Marwah (Safa→Marwah = 1, Marwah→Safa = 2).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'صفائی، احرام، نیت اور تلبیہ', en: 'Purify, Put on Ihram & Recite Talbiyah' },
        detail: {
          ur: 'میقات یا اس سے پہلے غسل کر کے احرام پہنیں اور عمرے کی نیت کر کے تلبیہ بلند آواز سے (اور خواتین آہستہ) پڑھتی رہیں۔',
          en: 'Bathe, wear Ihram before crossing Miqat, make Umrah intention ("Labbayk Allahumma Umrah"), and recite Talbiyah regularly until Tawaf begins.',
        },
        arabicDuaOrPhrase: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'طواف کے ۷ چکر اور ۲ رکعت نماز', en: '7 Circuits of Tawaf & 2 Rakats' },
        detail: {
          ur: 'حجرِ اسود کی طرف اشارہ کر کے "بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ" کہیں اور سات چکر مکمل کریں۔ آخر میں کندھا ڈھانپ کر دو رکعت نفل پڑھیں اور زمزم پییں۔',
          en: 'Begin facing the Black Stone saying "Bismillahi Allahu Akbar", complete 7 circuits reciting Qur’an and personal duas (and "Rabbana atina..." between Yemeni Corner and Black Stone), then cover both shoulders and pray 2 rakats.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'صفا و مروہ کی سعی (۷ چکر)', en: '7 Laps of Sa’i Between Safa & Marwah' },
        detail: {
          ur: 'صفا پہاڑی پر چڑھ کر قبلہ رخ دعا کریں، پھر مروہ تک چلیں (سبز بتیوں کے درمیان صرف مرد دوڑیں)۔ مروہ پر ساتواں چکر مکمل ہو گا۔',
          en: 'Start at Safa facing Qibla with Dua, walk to Marwah (men jog lightly between green markers) and back until finishing lap 7 at Marwah.',
        },
      },
      {
        stepNumber: 4,
        title: { ur: 'حلق یا قصر (عمرہ مکمل)', en: 'Shaving (Halq) or Trimming Hair (Qasr)' },
        detail: {
          ur: 'مرد پورے سر کے بال منڈوائیں (حلق افضل ہے، تین بار دعا ملی) یا پورے سر سے برابر بال کتروائیں۔ خواتین صرف انگلی کے ایک پور کے برابر بالوں کے سرے کاٹیں۔ اس سے احرام ختم اور عمرہ مکمل ہو جاتا ہے۔',
          en: 'Men shave their entire head (best) or trim hair evenly all around; women trim only one fingertip-length from the tips of their hair. Ihram ends and Umrah is complete!',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        196,
        'اور اللہ کی رضا کے لیے حج اور عمرہ کو پورا کرو۔',
        'And complete the Hajj and Umrah for Allah.',
        { ur: 'عمرہ شروع کرنے کے بعد اسے کامل طریقے سے پورا کرنے کا قرآنی حکم۔', en: 'Mandates completing Hajj and Umrah devoutly once begun.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1521', {
        ur: 'میقات کے تعین کی حدیث کہ حدودِ میقات سے گزرنے والے پر احرام باندھنا لازم ہے۔',
        en: 'Defines the designated Miqat boundaries established by the Prophet ﷺ.',
      }),
      hadithRef('bukhari-1773', {
        ur: 'ایک عمرے سے دوسرے عمرے تک کے گناہ معاف ہونے کی عظیم بشارت۔',
        en: 'Establishes the immense virtue of Umrah as expiation for sins.',
      }),
    ],
    faqs: [
      {
        id: 'umrah-q1',
        question: { ur: 'اگر کسی خاتون کو احرام باندھنے یا مکہ پہنچنے پر حیض آ جائے تو وہ کیا کرے؟', en: 'What should a woman do if her menstrual period begins before or during Umrah?' },
        answer: {
          ur: 'حیض کی حالت میں وہ میقات سے غسل کر کے احرام اور تلبیہ پڑھ لے (حالتِ حیض میں احرام صحیح ہے)، صرف بیت اللہ کا طواف پاک ہونے اور غسل کرنے تک مؤخر کرے، پھر پاک ہو کر طواف، سعی اور بال کٹوا کر عمرہ پورا کرے۔',
          en: 'She still enters Ihram at Miqat normally and recites Talbiyah, simply waiting until her cycle finishes and she takes Ghusl before performing Tawaf around the Ka’bah.',
        },
        reference: 'Sahih al-Bukhari 305 (instruction to Aishah RA)',
      },
      {
        id: 'umrah-q2',
        question: { ur: 'کیا حجرِ اسود کو بوسہ دینا یا چھونا ضروری ہے اگر رش ہو؟', en: 'Must we push through heavy crowds to kiss the Black Stone?' },
        answer: {
          ur: 'ہرگز نہیں! رش میں دھکم پیل کر کے خود کو یا دوسروں کو تکلیف دینا گناہ ہے۔ دور ہی سے حجرِ اسود کی طرف ہاتھ اٹھا کر "اللہ اکبر" کہہ کر اشارہ کر دینا سنت سے ثابت اور بالکل کافی ہے۔',
          en: 'No! Pushing and harming people in crowds violates Islamic manners. Pointing toward the Black Stone from a distance and saying "Allahu Akbar" fulfills the Sunnah completely.',
        },
        reference: 'Sahih Muslim 1272',
      },
      {
        id: 'umrah-q3',
        question: { ur: 'اگر طواف کے دوران وضو ٹوٹ جائے تو کیا کریں؟', en: 'What happens if Wudu breaks during Tawaf?' },
        answer: {
          ur: 'جمہور ائمہ کے نزدیک طواف کے لیے باوضو ہونا شرط ہے؛ فوراً طواف روک کر وضو کریں، پھر جہاں سے چھوڑا تھا وہیں سے باقی چکر پورے کر لیں (بعض فقہاء نیا سرے سے آغاز بھی کہتے ہیں، تاہم وہیں سے مکمل کرنا راجح اور آسان ہے)۔ سعی میں وضو شرط نہیں بلکہ صرف مستحب ہے۔',
          en: 'Majority scholars require Wudu for Tawaf: pause, renew Wudu, and resume from the circuit where you stopped. Sa’i between Safa and Marwah does not strictly require Wudu.',
        },
        reference: 'Sahih al-Bukhari 1641',
      },
      {
        id: 'umrah-q4',
        question: { ur: 'عمرہ کے دوران سر کے صرف ایک دو حصوں سے کینچی سے تھوڑے بال کتر لینا کیسا ہے؟', en: 'Is snipping just a few strands on one side valid for men’s Qasr?' },
        answer: {
          ur: 'نہیں! یہ ایک سنگین عام غلطی ہے جس سے احرام نہیں کھلتا؛ مردوں کے لیے پورے سر سے برابر بال کٹوانا یا استرا پھروا کر حلق کرانا ضروری ہے۔',
          en: 'No! Snipping only a few hairs from one corner does not fulfill Qasr—men must either trim hair evenly over the entire head or shave completely.',
        },
        reference: 'Consensus of scholars on Halq/Qasr',
      },
      {
        id: 'umrah-q5',
        question: { ur: 'کیا مکہ میں رہتے ہوئے مسجدِ عائشہ (تنعیم) سے بار بار عمرہ کرنا افضل ہے یا کثرت سے نفلی طواف؟', en: 'Is repeating multiple Umrahs from Masjid Aishah better than doing extra Tawaf?' },
        answer: {
          ur: 'سلفِ صالحین اور اکابر محدثین کے نزدیک مکہ میں قیام کے دوران کثرت سے نفلی طواف اور عبادت کرنا افضل ہے؛ حضرت عائشہؓ کا تنعیم سے عمرہ صرف اس لیے تھا کہ ان کا پہلا عمرہ حیض کے باعث حج میں ضم ہو گیا تھا۔',
          en: 'Classical scholars note that abundant voluntary Tawaf in Masjid al-Haram is superior during one’s stay, whereas Aishah’s (RA) exit to Tan’eem was a specific exception.',
        },
        reference: 'Sahih al-Bukhari 1518 (context of Tan’eem)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'طواف کے ہر چکر کے لیے کسی کتاب سے رٹی رٹائی مخصوص دعاؤں کو لازم سمجھنا۔', en: 'Believing fixed scripted booklet duas for each circuit of Tawaf are required.' },
        correction: {
          ur: 'نبی ﷺ سے ہر چکر کی کوئی الگ مخصوص دعا ثابت نہیں؛ اپنی زبان یا مسنون دعاؤں میں دل سے مانگیں اور قرآن پڑھیں۔',
          en: 'No specific prayer per circuit exists in the Sunnah; make heartfelt supplications from the heart in any language alongside Qur’an and Sunnah adhkar.',
        },
      },
      {
        mistake: { ur: 'اضطباع (دایاں کندھا کھلا رکھنا) سعی اور نماز میں بھی برقرار رکھنا۔', en: 'Keeping the right shoulder uncovered (Idtiba) during the two rakats of prayer or Sa’i.' },
        correction: {
          ur: 'دایاں کندھا صرف سات چکروں والے طواف میں کھلا رکھا جاتا ہے؛ طواف مکمل ہوتے ہی دونوں کندھے ڈھانپ لیں (صحیح بخاری میں نماز میں کندھا کھلا رکھنے کی ممانعت ہے)۔',
          en: 'Cover both shoulders immediately once the 7 circuits of Tawaf finish—praying with a bare shoulder is prohibited.',
        },
        reference: 'Sahih al-Bukhari 359',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'عمرہ کا تصویری و مرحلہ وار گائیڈ', en: 'Open the Interactive Umrah Guide' },
        body: {
          ur: 'عمرہ کی تمام دعاؤں، تلبیہ اور مرحلہ وار رہنمائی کے لیے النور ایپ کے "سیکھیں" سیکشن میں عمرہ کا طریقہ بھی ملاحظہ کریں۔',
          en: 'Check Al Noor’s interactive Umrah guide inside the Learn section for step-by-step Arabic recitations.',
        },
      },
    ],
    researchSources: makeResearchSources('umrah ka sahih sunnat tareeqa', 'Umrah ka Mukammal Masnoon Tareeqa (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'عمرہ گائیڈ دیکھیں', en: 'Open Umrah Step Guide' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 12. HAJJ
  {
    id: 'hajj-ke-arkan-aur-faraiz',
    categoryId: 'hajj-aur-umrah',
    subcategoryId: 'hajj-rites',
    title: {
      ur: 'حج کی فرضیت، اقسام، ارکان اور ۸ تا ۱۳ ذوالحجہ کے مناسک',
      en: 'Hajj: Obligation, Three Types & Rituals (8th to 13th Dhul Hijjah)',
    },
    shortSubtitle: {
      ur: 'استطاعت کی شرائط، تمتع و قران و افراد، منیٰ، عرفات، مزدلفہ، رمی، قربانی اور طوافِ افاضہ',
      en: 'Eligibility, Tamattu/Qiran/Ifrad, Day of Arafah, Muzdalifah, stoning Jamarat & Tawaf al-Ifadah',
    },
    briefIntro: {
      ur: 'حج اسلام کا پانچواں عظیم رکن اور زندگی میں ایک بار ہر صاحبِ استطاعت مسلمان پر فرض ہے۔ حجِ مبرور کی جزا صرف جنت ہے، اور حاجی تمام گناہوں سے اس طرح پاک ہو کر لوٹتا ہے گویا آج ہی ماں کے پیٹ سے پیدا ہوا ہو۔ اس مضمون میں حج کی شرائط، تین اقسام اور پانچوں دنوں (۸ تا ۱۲/۱۳ ذوالحجہ) کے تمام مناسک آسان ترتیب سے سمجھائے گئے ہیں۔',
      en: 'Hajj is the fifth pillar of Islam, obligatory once in a lifetime upon every Muslim with financial and physical means. An accepted Hajj has no reward less than Paradise. This guide outlines eligibility conditions, the three forms of Hajj, and the day-by-day rituals from the 8th to 13th of Dhul Hijjah.',
    },
    explanationSections: [
      {
        id: 'hajj-types-conditions',
        heading: { ur: 'حج کی شرائط اور تین اقسام (تمتع، قران، افراد)', en: 'Prerequisites & The Three Types of Hajj' },
        body: {
          ur: 'حج اس عاقل، بالغ اور صحت مند مسلمان پر فرض ہے جس کے پاس اپنے گھر والوں کے واجب اخراجات کے بعد آنے جانے اور قیام کے سفر کا حلال خرچ میسر ہو (اور خاتون کے ساتھ شرعی محرم یا معتبر انتظام کی بحث علماء کے ہاں موجود ہے)۔ حج کی تین جائز اقسام ہیں:',
          en: 'Hajj is obligatory upon sane adult Muslims possessing halal travel/accommodation means beyond dependents’ needs. There are three valid types of Hajj:',
        },
        bullets: [
          { ur: '۱۔ حجِ تمتع (افضل اور پاکستان/اکثر ممالک کے لیے سب سے آسان): میقات سے صرف عمرے کا احرام باندھ کر مکہ آئیں، عمرہ کر کے احرام کھول دیں، پھر ۸ ذوالحجہ کو حج کا نیا احرام باندھیں۔ اس پر ہدی (قربانی) واجب ہوتی ہے۔', en: '1. Tamattu (Most Common & Recommended): Perform Umrah first, exit Ihram completely, then re-enter Ihram for Hajj on 8th Dhul Hijjah; requires an animal sacrifice (Hady).' },
          { ur: '۲۔ حجِ قران: میقات سے ایک ساتھ عمرہ و حج دونوں کا احرام باندھنا اور ۱۳ ذوالحجہ تک مسلسل احرام میں رہنا؛ اس پر بھی قربانی واجب ہے۔', en: '2. Qiran: Combine Umrah and Hajj in one single continuous Ihram through the 10th of Dhul Hijjah; also requires Hady.' },
          { ur: '۳۔ حجِ افراد: صرف حج کا احرام باندھنا (عمرہ شامل کیے بغیر)؛ اس پر قربانی واجب نہیں، البتہ نفلی قربانی کر سکتے ہیں۔', en: '3. Ifrad: Enter Ihram strictly for Hajj alone; Hady sacrifice is not obligatory.' },
        ],
      },
      {
        id: 'hajj-pillars',
        heading: { ur: 'حج کے چار بنیادی ارکان (فرائض)', en: 'Core Pillars of Hajj' },
        body: {
          ur: 'پوری امت کے اتفاق سے حج کے چار بنیادی ستون ہیں جن میں سے کسی کے چھوٹ جانے سے حج ادا نہیں ہوتا: (۱) احرام (نیتِ حج)، (۲) وقوفِ عرفات (۹ ذوالحجہ کی دوپہر سے ۱۰ ذوالحجہ کی فجر سے پہلے تک میدانِ عرفات میں ٹھہرنا—"الحج عرفہ")، (۳) طوافِ افاضہ / طوافِ زیارت، اور (۴) صفا مروہ کی سعی۔ مزدلفہ میں رات گزارنا، ۱۰ تا ۱۲ ذوالحجہ رمی جمار، قربانی (تمتع/قران میں)، حلق/قصر اور طوافِ وداع واجباتِ حج میں شامل ہیں۔',
          en: 'The pillars without which Hajj is invalid are: (1) Ihram intention, (2) Standing at Arafah on 9th Dhul Hijjah ("Hajj is Arafah"), (3) Tawaf al-Ifadah, and (4) Sa’i between Safa and Marwah. Spending night at Muzdalifah, stoning Jamarat, Hady sacrifice, shaving/trimming, and Farewell Tawaf are obligatory duties (Wajibat).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: '۸ ذوالحجہ (یوم الترویہ) — منیٰ روانگی', en: '8th Dhul Hijjah — Heading to Mina' },
        detail: {
          ur: 'متمتع حاجی مکہ سے حج کا احرام باندھیں اور منیٰ پہنچ کر ظہر، عصر، مغرب، عشاء اور ۹ کی فجر منیٰ میں قصر کر کے پڑھیں۔',
          en: 'Tamattu pilgrims enter Hajj Ihram and stay in Mina praying Zuhr, Asr, Maghrib, Isha, and Fajr shortened (Qasr).',
        },
      },
      {
        stepNumber: 2,
        title: { ur: '۹ ذوالحجہ (یومِ عرفہ) — عرفات اور مزدلفہ', en: '9th Dhul Hijjah — Arafah & Muzdalifah' },
        detail: {
          ur: 'طلوعِ آفتاب کے بعد عرفات جائیں، ظہر و عصر جمع کر کے پڑھیں اور غروبِ آفتاب تک خوب ذکر و دعا کریں۔ مغرب کے وقت عرفات سے مزدلفہ آ کر مغرب و عشاء اکٹھی پڑھیں اور کھلے آسمان تلے رات گزاریں۔',
          en: 'Proceed to Arafah after sunrise, combine Zuhr & Asr, spend the afternoon in intense Dua until sunset, then move to Muzdalifah to pray Maghrib & Isha combined and rest overnight.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: '۱۰ ذوالحجہ (یوم النحر) — بڑے جمرہ کی رمی، قربانی، حلق اور طواف', en: '10th Dhul Hijjah — Stoning, Sacrifice, Shaving & Tawaf' },
        detail: {
          ur: 'فجر کے بعد منیٰ آ کر صرف بڑے جمرہ (جمرۃ العقبة) کو ۷ کنکریاں ماریں، پھر قربانی کریں، سر منڈوائیں (اس سے پہلا تحلل ہو جاتا ہے، یعنی عام کپڑے پہن سکتے ہیں سوائے ازدواجی تعلق کے)، اور مکہ جا کر طوافِ افاضہ و سعی کریں (اس کے بعد پابندیاں مکمل ختم)۔',
          en: 'Return to Mina after Fajr, stone Jamrat al-Aqabah with 7 pebbles, offer Hady sacrifice, shave/trim head (entering partial release from Ihram), and perform Tawaf al-Ifadah + Sa’i.',
        },
      },
      {
        stepNumber: 4,
        title: { ur: '۱۱، ۱۲ اور ۱۳ ذوالحجہ — ایامِ تشریق اور طوافِ وداع', en: '11–13th Dhul Hijjah — Stoning All Three & Farewell Tawaf' },
        detail: {
          ur: 'منیٰ میں رات گزاریں اور زوال کے بعد روزانہ تینوں جمرات (صغریٰ، وسطیٰ، کبریٰ) کو ۷-۷ کنکریاں ماریں۔ ۱۲ تاریخ کی رمی کے بعد غروب سے پہلے نکلنا جائز ہے یا ۱۳ کو رمی کر کے مکہ لوٹیں اور واپسی سے پہلے طوافِ وداع ادا کریں۔',
          en: 'Camp in Mina and after solar zenith stone all three Jamarat (7 pebbles each) on the 11th and 12th (and 13th if staying). Complete Farewell Tawaf (Tawaf al-Wada) just before departing Makkah.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        3,
        97,
        'اور اللہ کے لیے لوگوں پر اس گھر (بیت اللہ) کا حج کرنا فرض ہے جو اس کی طرف جانے کی استطاعت رکھتا ہو۔',
        'And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way.',
        { ur: 'حج کی فرضیت اور استطاعت کی قرآنی شرط کا اعلان۔', en: 'Declares Hajj obligatory upon whoever possesses the means to travel.' }
      ),
      quranRef(
        2,
        197,
        'حج کے چند معروف مہینے ہیں، پس جو ان میں حج لازم کر لے تو حج میں نہ بے حیائی کی بات ہو، نہ گناہ اور نہ جھگڑا۔',
        'Hajj is [during] well-known months, so whoever has made Hajj obligatory upon himself therein [by entering the state of ihram], there is [to be for him] no sexual relations and no disobedience and no disputing during Hajj.',
        { ur: 'حج کے ایام میں تقویٰ، صبر اور بحث و جھگڑے سے بچاؤ کا حکم۔', en: 'Highlights discipline, purity of speech, and avoiding arguments during Hajj.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1521', {
        ur: 'حج و عمرہ کے تمام افعال میں میقات کے پابندی اور مسنون آغاز کی دلیل۔',
        en: 'Prescribes entering Ihram at the official Miqat stations.',
      }),
      hadithRef('bukhari-1773', {
        ur: 'حجِ مبرور کی عظیم بشارت کہ اس کا بدلہ صرف جنت ہے۔',
        en: 'Proclaims that an accepted, righteous Hajj carries no reward less than Paradise.',
      }),
    ],
    faqs: [
      {
        id: 'hajj-q1',
        question: { ur: 'اگر ۱۰ ذوالحجہ کو رمی، قربانی اور حلق کی ترتیب آگے پیچھے ہو جائے تو؟', en: 'What if a pilgrim switches the order of stoning, sacrifice, and shaving on the 10th?' },
        answer: {
          ur: 'صحیح بخاری (۱۷۳۶) کے مطابق حجۃ الوداع میں نبی ﷺ سے جب بھی ترتیب آگے پیچھے ہونے کا پوچھا گیا تو آپ ﷺ نے فرمایا: "کر لو، کوئی حرج نہیں" (لا حرج)۔ لہٰذا ۱۰ ذوالحجہ کے ان چار کاموں کی ترتیب میں تقدیم و تاخیر سے دم واجب نہیں ہوتا۔',
          en: 'In Sahih al-Bukhari 1736, whenever pilgrims told the Prophet ﷺ they changed the sequence on the 10th, he consistently replied: "Do it, there is no harm." No penalty (Damm) applies.',
        },
        reference: 'Sahih al-Bukhari 1736',
      },
      {
        id: 'hajj-q2',
        question: { ur: 'اگر طوافِ افاضہ کے وقت کسی خاتون کو حیض آ جائے تو کیا حکم ہے؟', en: 'What if menstruation occurs before Tawaf al-Ifadah?' },
        answer: {
          ur: 'طوافِ افاضہ حج کا فرض رکن ہے، اس لیے وہ عورت باقی تمام ارکان (عرفات، رمی، قربانی، بال کٹوانا) ادا کر لے اور پاک ہونے تک انتظار کر کے طوافِ افاضہ کرے۔ البتہ روانگی کے وقت حیض ہو تو طوافِ وداع اس سے معاف ہے (صحیح بخاری ۱۷۵۵)۔',
          en: 'Wait until pure to perform obligatory Tawaf al-Ifadah (never skip it); however, if menstruation prevents Farewell Tawaf right before travel departure, Tawaf al-Wada is waived (Bukhari 1755).',
        },
        reference: 'Sahih al-Bukhari 1755',
      },
      {
        id: 'hajj-q3',
        question: { ur: 'معذور، بزرگ یا شدید بیمار کے لیے رمی جمار میں کیا آسانی ہے؟', en: 'Can the elderly or weak appoint someone to throw pebbles on their behalf?' },
        answer: {
          ur: 'اگر کوئی واقعی شدید بیمار، معذور یا انتہائی کمزور ہو جو بھیڑ برداشت نہ کر سکے تو وہ اپنی طرف سے کسی قابلِ اعتماد حاجی کو وکیل (نائب) مقرر کر سکتا ہے، یا رات کے وقت جب رش کم ہو خود رمی کرے۔',
          en: 'Yes—those genuinely sick, disabled, or frail may deputize a trusted fellow pilgrim to stone on their behalf (or perform Rami at night when crowds thin).',
        },
        reference: 'Permitted by major Fiqh councils for hardship',
      },
      {
        id: 'hajj-q4',
        question: { ur: 'کیا کنکری مارتے وقت بڑے جوتے پھینکنا یا شیطان کو گالیاں دینا درست ہے؟', en: 'Is it permissible to throw shoes or shout curses at the pillars?' },
        answer: {
          ur: 'ہرگز نہیں! نبی ﷺ نے مٹر یا چنے کے دانے جتنی ۷ چھوٹی کنکریاں ہر جمرے پر "اللہ اکبر" کہہ کر مارنے کا حکم دیا۔ بڑے پتھر، جوتے یا گالیاں سخت خلافِ سنت ہیں۔',
          en: 'Strictly against the Sunnah! Throw only seven pea-sized pebbles calmly while saying "Allahu Akbar"—never shoes, large rocks, or abuse.',
        },
        reference: 'Sahih Muslim 1299',
      },
      {
        id: 'hajj-q5',
        question: { ur: 'حجِ بدل (کسی مرحوم یا دائمی بیمار کی طرف سے حج) کی شرائط کیا ہیں؟', en: 'What are the conditions for Hajj Badal (proxy pilgrimage)?' },
        answer: {
          ur: 'جو شخص خود مالی استطاعت رکھتے ہوئے دائمی مرض، شدید بڑھاپے یا وفات کی وجہ سے خود حج نہ کر سکے، اس کی طرف سے کوئی ایسا مسلمان حجِ بدل کر سکتا ہے جس نے پہلے اپنا فرض حج ادا کر لیا ہو (سنن ابی داؤد ۱۸۱۱)۔',
          en: 'A person physically unable permanently (or deceased) may have Hajj performed on their behalf by a Muslim who has already completed his own obligatory Hajj (Abu Dawud 1811).',
        },
        reference: 'Sahih al-Bukhari 1513; Sunan Abi Dawud 1811',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'مزدلفہ میں رات گزارنے کے بعد فجر سے پہلے ہی عورتوں کے علاوہ صحت مند مردوں کا جلد نکل جانا یا عرفات کی حدود (مسجدِ نمرہ کے باہر حصے) سے باہر کھڑے ہو کر وقوف سمجھ لینا۔', en: 'Standing outside Arafah boundaries or healthy men leaving Muzdalifah early without excuse.' },
        correction: {
          ur: 'عرفات کے سبز بورڈ دیکھ کر حدودِ عرفات کے اندر رہنا فرض ہے (مسجد نمرہ کا اگلا حصہ وادی عرنہ ہے جو عرفات سے باہر ہے)۔',
          en: 'Ensure you are strictly inside the marked boundaries of Arafah (the front section of Masjid Namirah lies in Wadi Uranah outside Arafah).',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'النور حج گائیڈ استعمال کریں', en: 'Explore the Interactive Hajj Guide' },
        body: {
          ur: 'النور ایپ میں "سیکھیں" سیکشن کے اندر حج کے تمام مناسک کی دعاؤں اور مراحل کی تفصیلی گائیڈ بھی دستیاب ہے۔',
          en: 'Refer to Al Noor’s interactive Hajj Learning section for every ritual step and verified Arabic supplication.',
        },
      },
    ],
    researchSources: makeResearchSources('hajj ka mukammal masnoon tareeqa', 'Hajj ke Arkan aur Masnoon Tareeqa (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'حج گائیڈ کھولیں', en: 'Open Interactive Hajj Guide' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 13. QURBANI
  {
    id: 'qurbani-ke-mukammal-ahkam',
    categoryId: 'qurbani-aqeeqah-eidain',
    subcategoryId: 'qurbani',
    title: {
      ur: 'قربانی کی فرضیت و اہمیت، جانور کی شرائط، حصے اور ذبح کا طریقہ',
      en: 'Complete Qurbani Guide: Ruling, Eligible Animals, 7 Shares & Slaughter',
    },
    shortSubtitle: {
      ur: 'استطاعت، قربانی کا وقت، عیوب سے پاک جانور، ۷ حصے، نیت، گوشت کی تقسیم اور کھال کا حکم',
      en: 'Eligibility, valid ages & defects, hair/nails rule, 7 shares, meat distribution, skin & mistakes',
    },
    briefIntro: {
      ur: 'عید الاضحیٰ کے ایام میں اللہ کی رضا کے لیے جانور ذبح کرنا سیدنا ابراہیم علیہ السلام اور نبی کریم ﷺ کی عظیم سنت اور شعائرِ اسلام میں سے ہے۔ قربانی کا مقصد محض گوشت کھانا نہیں بلکہ تقویٰ، ایثار اور اللہ کے حکم کے آگے سرِ تسلیم خم کرنا ہے۔ اس مضمون میں قربانی کا شرعی حکم، وقت، جانور کی عمر و عیوب، حصے، گوشت و کھال اور عام غلطیوں کی مکمل وضاحت کی گئی ہے۔',
      en: 'Sacrificing an animal during the days of Eid al-Adha is a cherished symbol of Islam honoring Prophet Ibrahim (AS) and the Sunnah of Prophet Muhammad ﷺ. True acceptance stems from Taqwa, not the meat or blood itself (Qur’an 22:37). This complete guide covers who should offer Qurbani, valid timings, animal ages and defects, 7-way sharing, meat distribution, and skin rules.',
    },
    explanationSections: [
      {
        id: 'qurbani-ruling-time',
        heading: { ur: 'قربانی کس پر لازم ہے، وقت اور ذوالحجہ کے پہلے ۱۰ دن', en: 'Who Should Offer Qurbani, Timing & Dhul Hijjah Rule' },
        body: {
          ur: 'فقہِ حنفی میں ہر عاقل، بالغ، مقیم اور صاحبِ نصاب مسلمان (جس کے پاس بنیادی ضرورت سے زائد ساڑھے ۵۲ تولہ چاندی کی مالیت ہو) پر ہر سال قربانی واجب ہے؛ جبکہ جمہور ائمہ (شافعی، مالکی، حنبلی) کے نزدیک قربانی انتہائی مؤکدہ سنت ہے جسے وسعت رکھنے والے کو ہرگز نہیں چھوڑنا چاہیے (دونوں کا عملی نتیجہ یہی ہے کہ صاحبِ استطاعت ضرور قربانی کرے)۔ قربانی کا وقت ۱۰ ذوالحجہ کو نمازِ عید الاضحیٰ ادا ہونے کے بعد سے لے کر ۱۲ ذوالحجہ کے غروبِ آفتاب تک (اور بعض احادیث کے مطابق ۱۳ ذوالحجہ کی عصر تک) رہتا ہے۔ عید کی نماز سے پہلے ذبح کیا گیا جانور قربانی شمار نہیں ہوتا (صحیح بخاری ۵۵۶۰)۔',
          en: 'Under Hanafi fiqh, Qurbani is Wajib upon every resident Muslim possessing Nisab wealth, while Shafi’i, Maliki, and Hanbali scholars classify it as an emphasized Sunnah Muakkadah for anyone financially able. Practically, all agree those of means should perform it. The time begins strictly AFTER the Eid prayer on 10th Dhul Hijjah and runs through sunset of 12th Dhul Hijjah (or 13th per Shafi’i/Hadith scholars).',
        },
        bullets: [
          { ur: 'بال و ناخن کا حکم (صحیح مسلم ۱۹۷۷): جو شخص قربانی کا ارادہ رکھتا ہو، یکم ذوالحجہ کا چاند نظر آنے کے بعد سے قربانی ذبح کرنے تک اپنے بال اور ناخن نہ کاٹے—یہ مستحب/واجب سنت ہے۔', en: 'Hair & Nails (Sahih Muslim 1977): Whoever intends to sacrifice should refrain from cutting hair or trimming nails from the sighting of Dhul Hijjah’s crescent until the sacrifice is completed.' },
        ],
      },
      {
        id: 'qurbani-animals-shares',
        heading: { ur: 'جانور کی عمر، عیوب اور حصوں کے احکام', en: 'Eligible Animals, Age, Disqualifying Defects & Shares' },
        body: {
          ur: 'قربانی صرف پالتو چوپایوں (بکرا/بھیڑ، گائے/بھینس، اونٹ) کی جائز ہے۔ بکرا/دنبہ ایک فرد کے لیے، جبکہ گائے، بیل یا اونٹ میں زیادہ سے زیادہ ۷ افراد حصہ ڈال سکتے ہیں، بشرطیکہ سب کی نیت اللہ کی رضا (قربانی یا عقیقہ) کی ہو، صرف سستے گوشت کی نیت نہ ہو۔ جانور ان چار بڑے عیوب سے پاک ہو: واضح کانا پن، شدید بیماری، واضح لنگڑا پن (جو چل نہ سکے)، اور انتہائی لاغر پن۔ اسی طرح دو دانتا ہونا (بکرا ۱ سال، گائے ۲ سال، اونٹ ۵ سال) ضروری ہے، سوائے ۶ ماہ کے فربہ دنبے کے جب ایک سال کا میسر نہ ہو۔',
          en: 'Only domestic livestock qualify: sheep/goats (1 share, age ≥ 1 lunar year, or plump 6-month lamb if yearling unavailable), cattle/buffalo (up to 7 shares, age ≥ 2 years), and camels (up to 7 shares, age ≥ 5 years). All partners in a 7-share animal must seek worship (Qurbani/Aqeeqah). Animals with obvious blindness, active severe sickness, visible lameness, or extreme emaciation are invalid.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'تندرست اور شرعاً درست جانور کا انتخاب', en: 'Select a Healthy, Qualifying Animal' },
        detail: {
          ur: 'جانور کی عمر (دانت) اور صحت چیک کریں، اس کے ساتھ نرمی اور رحم کا برتاؤ کریں اور چارہ پانی وقت پر دیں۔',
          en: 'Inspect teeth/age and health carefully, and treat the animal kindly with water and food before sacrifice.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'تکبیر و تسمیہ اور مسنون ذبح', en: 'Gentle Sunnah Slaughter with Bismillah' },
        detail: {
          ur: 'چھری تیز رکھیں، دوسرے جانوروں کے سامنے ذبح نہ کریں، قبلہ رخ لٹا کر "بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ" پڑھ کر چاروں رگیں تیزی سے کاٹ دیں، اور جان نکلنے کا پورا انتظار کریں۔',
          en: 'Use a razor-sharp blade away from other animals, face Qibla, pronounce "Bismillahi Allahu Akbar", cut swiftly without torture, and wait until movement fully ceases.',
        },
        arabicDuaOrPhrase: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ مِنْكَ وَلَكَ',
      },
      {
        stepNumber: 3,
        title: { ur: 'گوشت کی تقسیم اور کھال کا مصرف', en: 'Distribute Meat & Charitable Skin Usage' },
        detail: {
          ur: 'سنت و مستحب طریقہ تین حصے کرنا ہے: ایک خود و اہلِ خانہ کے لیے، ایک رشتہ داروں/دوستوں کے لیے، اور ایک غرباء و مساکین کے لیے۔ کھال خود استعمال کریں یا کسی غریب/دینی فلاحی ادارے کو صدقہ کر دیں—قصائی کو مزدوری میں کھال یا گوشت نہ دیں (صحیح بخاری ۱۷۱۶)۔',
          en: 'A commendable Sunnah is dividing meat into three: family, relatives/friends, and the poor. Never give the hide or meat to the butcher as wages—give the hide/its proceeds directly to charity.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        108,
        2,
        'پس اپنے رب کے لیے نماز پڑھیں اور قربانی کریں۔',
        'So pray to your Lord and sacrifice [to Him alone].',
        { ur: 'نماز اور قربانی کو خالص اللہ کے لیے مخصوص کرنے کا قرآنی حکم۔', en: 'Pairs prayer and ritual sacrifice exclusively for Allah.' }
      ),
      quranRef(
        22,
        36,
        'پھر جب ان کے پہلو زمین پر لگ جائیں (ذبح ہو جائیں) تو ان میں سے خود بھی کھاؤ اور صبر سے بیٹھے رہنے والے (غریب) اور سوال کرنے والے کو بھی کھلاؤ۔',
        'Then when they are [slaughtered and] lifeless on their sides, then eat from them and feed the needy who does not ask and the needy who asks.',
        { ur: 'قربانی کا گوشت خود کھانے اور محتاجوں کو کھلانے کی قرآنی تعلیم۔', en: 'Instructs both eating from the sacrifice and feeding those in need.' }
      ),
      quranRef(
        22,
        37,
        'اللہ کو نہ ان کا گوشت پہنچتا ہے اور نہ ان کا خون، بلکہ اسے تو تمہاری طرف سے تقویٰ پہنچتا ہے۔',
        'Their meat will not reach Allah, nor will their blood, but what reaches Him is piety from you.',
        { ur: 'واضح کرتا ہے کہ قربانی کی روح محض دکھاوا نہیں بلکہ دل کا تقویٰ ہے۔', en: 'Reminds believers that devotion and Taqwa—not showing off animal prices—is what Allah accepts.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5545', {
        ur: 'براء بن عازبؓ کی حدیث کہ عید کی نماز اور قربانی دونوں سنتِ ابراہیمی و نبوی ہیں، اور نماز کے بعد ہی ذبح کرنا درست ہے۔',
        en: 'Confirms Eid prayer precedes Qurbani slaughter on the Day of Sacrifice.',
      }),
      hadithRef('bukhari-5560', {
        ur: 'عید کی نماز سے پہلے ذبح کیا گیا جانور صرف گھر کا گوشت ہے، قربانی ادا نہ ہوئی۔',
        en: 'Clarifies that slaughtering before Eid prayer counts merely as meat, not valid Qurbani.',
      }),
      hadithRef('muslim-qurbani-hair', {
        ur: 'ذوالحجہ کا چاند دیکھنے کے بعد قربانی کرنے والے کے لیے بال اور ناخن نہ کاٹنے کا مسنون حکم۔',
        en: 'Instructs those offering Qurbani to refrain from cutting hair or nails during the first ten days of Dhul Hijjah.',
      }),
    ],
    faqs: [
      {
        id: 'qur-q1',
        question: { ur: 'اگر کسی گھر میں صرف ایک قربانی ہو یا گھر کے تمام بالغ صاحبِ نصاب ہوں تو؟', en: 'Does one goat suffice for an entire family or must every earning member sacrifice separately?' },
        answer: {
          ur: 'فقہِ حنفی میں ہر الگ صاحبِ نصاب بالغ شخص پر اپنی اپنی قربانی واجب ہے؛ جبکہ صحیح مسلم و ترمذی (ابو ایوب انصاریؓ) کی روایت کی بنا پر محدثین و جمہور اہلِ علم کے نزدیک ایک گھرانے کے سربراہ کی طرف سے ایک قربانی پورے گھر والوں کی جانب سے کافی ہو جاتی ہے۔ اگر وسعت ہو تو ہر صاحبِ نصاب الگ کرے یا گھر والوں کو ثواب میں شریک کر لے۔',
          en: 'Under Hanafi fiqh, each independent wealth-owning adult must offer their own Qurbani; under majority Hadith/Shafi’i/Maliki/Hanbali views, one animal sacrificed by the head of a single household covers the whole family (Abu Ayyub al-Ansari, Tirmidhi 1505).',
        },
        reference: 'Jami’ at-Tirmidhi 1505 (Sahih); comparative Sunni rulings',
      },
      {
        id: 'qur-q2',
        question: { ur: 'کیا خاندان کا ہر فرد اپنی طرف سے ۷ حصوں والی گائے میں ۱ حصہ ڈال سکتا ہے؟', en: 'Can multiple people share a cow, and can some shares be for Aqeeqah?' },
        answer: {
          ur: 'جی ہاں! صحیح مسلم (۱۳۱۸) کے مطابق گائے اور اونٹ میں سات افراد شریک ہو سکتے ہیں، اور بعض شرکاء کا حصہ عقیقہ کی نیت سے اور بعض کا قربانی کی نیت سے ہونا بھی جمہور فقہاء کے نزدیک درست ہے۔',
          en: 'Yes. Up to seven people can share a cow or camel (Sahih Muslim 1318), and combining Qurbani and Aqeeqah shares within the same cow is accepted by many jurists.',
        },
        reference: 'Sahih Muslim 1318',
      },
      {
        id: 'qur-q3',
        question: { ur: 'اگر خریدا ہوا جانور ذبح سے پہلے عیب دار ہو جائے یا مر جائے تو کیا حکم ہے؟', en: 'What if a purchased animal becomes injured or dies before sacrifice?' },
        answer: {
          ur: 'اگر خریدنے والے پر پہلے سے قربانی واجب ہے تو وہ دوسرا بے عیب جانور ذبح کرے؛ اور اگر وہ غریب تھا جس نے نفلی شوق سے خریدا تھا تو اس پر دوسرا خریدنا لازم نہیں، بلکہ اگر معمولی عیب ذبح کے وقت گرانے میں لگ جائے تو معاف ہے۔',
          en: 'If obligatory upon a wealthy buyer, replace an invalidated animal; if the buyer was poor (voluntary), they may sacrifice it as-is without replacing it, and minor injuries occurring while laying the animal down are excused.',
        },
        reference: 'Classical jurisprudence on Qurbani animals',
      },
      {
        id: 'qur-q4',
        question: { ur: 'کیا نبی ﷺ یا مرحوم والدین کے نام سے قربانی کی جا سکتی ہے؟', en: 'Can Qurbani be offered on behalf of deceased parents?' },
        answer: {
          ur: 'اپنی واجب قربانی پہلے اپنے نام سے کریں اور اہلِ خانہ و مرحومین کو اس کے ثواب میں شریک کر دیں—یہ بہترین طریقہ ہے۔ الگ سے مرحومین کی طرف سے نفلی صدقہ یا قربانی کرنا بھی فقہاء کے نزدیک باعثِ ثواب ہے۔',
          en: 'Fulfill your own Qurbani first and include your household and deceased parents in the intention; offering an extra voluntary sacrifice as charity for deceased loved ones is also widely accepted.',
        },
        reference: 'Sahih Muslim 1967',
      },
      {
        id: 'qur-q5',
        question: { ur: 'عید پر قربانی کے بجائے اتنی رقم غریبوں کو صدقہ کر دینا کیسا ہے؟', en: 'Can I give cash to charity instead of slaughtering a Qurbani animal?' },
        answer: {
          ur: 'نہیں! ۱۰ تا ۱۲ ذوالحجہ میں اصل مشروع عبادت خون بہانا (اراقۃ الدم) ہے جس کا متبادل نقد صدقہ نہیں بن سکتا؛ نفلی صدقہ الگ سے ضرور کریں مگر قربانی کی عبادت اپنی جگہ مستقل ہے۔',
          en: 'No. In the days of Eid al-Adha, the prescribed act of worship is the sacrifice itself—cash charity is rewarding year-round but never substitutes for Qurbani.',
        },
        reference: 'Surah Al-Kawthar 108:2; prophetic continuity',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'قربانی کی کھال یا گوشت کا کچھ حصہ قصائی کو اس کی مزدوری (اجرت) کے بدلے دے دینا۔', en: 'Giving the butcher meat or the animal hide in place of cash wages.' },
        correction: {
          ur: 'صحیح بخاری (۱۷۱۶) کے مطابق قصائی کو اس کی پوری مزدوری نقد الگ سے دیں اور گوشت و کھال مزدوری میں شمار نہ کریں (البتہ اجرت کے بعد بطور تحفہ/صدقہ گوشت دیا جا سکتا ہے)۔',
          en: 'Pay the butcher full cash wages separately; never deduct from wages using skin or meat (Sahih al-Bukhari 1716).',
        },
        reference: 'Sahih al-Bukhari 1716',
      },
      {
        mistake: { ur: 'جانور کی نمائش، مہنگے داموں پر فخر اور گوشت خود فریز کر کے غریبوں کو بھول جانا۔', en: 'Boasting over animal prices or hoarding all the meat in freezers.' },
        correction: {
          ur: 'تقویٰ، عاجزی اور غریبوں کا حصہ اولین ترجیح رکھیں۔',
          en: 'Maintain humility, keep prices private, and share generously with needy neighbors.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'جانور پر رحم اور صفائی کا خاص اہتمام', en: 'Animal Welfare & Civic Cleanliness' },
        body: {
          ur: 'ذبح سے پہلے تیز چھری تیار رکھیں، ایک جانور کے سامنے دوسرا ذبح نہ کریں، اور گلی محلوں میں آلائشیں پھیلا کر ہمسایوں کو اذیت نہ دیں۔',
          en: 'Avoid slaughtering one animal in sight of another, keep blades sharp, and dispose of remains hygienically so neighbors are never harmed.',
        },
      },
    ],
    researchSources: makeResearchSources('qurbani ke ahkam o masail', 'Qurbani ke Complete Ahkam-o-Masail (Verified Sources)'),
    lastVerified: '2026-12-15',
  },

  // 14. AQEEQAH & EID
  {
    id: 'aqeeqah-aur-eid-ki-namaz',
    categoryId: 'qurbani-aqeeqah-eidain',
    subcategoryId: 'aqeeqah',
    title: {
      ur: 'عقیقہ کے مکمل احکام اور عید الفطر و عید الاضحیٰ کی نماز و آداب',
      en: 'Aqeeqah Rulings & Eid-ul-Fitr / Eid-ul-Adha Prayer Guide',
    },
    shortSubtitle: {
      ur: 'بچے کی پیدائش پر ساتویں دن عقیقہ، جانور کی تعداد و تقسیم، عید کی تکبیرات اور سنت آداب',
      en: 'Seventh-day Aqeeqah for boy/girl, naming & hair, plus Eid prayer Takbeers & Sunnah manners',
    },
    briefIntro: {
      ur: 'بچے کی پیدائش اللہ کی عظیم نعمت ہے جس کے شکرانے میں نبی اکرم ﷺ نے ساتویں دن عقیقہ، سر منڈوانے اور اچھا نام رکھنے کی سنت عطا فرمائی۔ اسی طرح عید الفطر اور عید الاضحیٰ مسلمانوں کے اجتماعی شکر، خوشی اور نمازِ عید کی ادائیگی کے مبارک دن ہیں۔',
      en: 'Welcoming a newborn is a profound blessing marked by the Sunnah of Aqeeqah on the seventh day, choosing a good name, and shaving the baby’s head. Similarly, Eid-ul-Fitr and Eid-ul-Adha unite the community in gratitude, Takbeerat, and the two-rakat Eid congregation.',
    },
    explanationSections: [
      {
        id: 'aqeeqah-rules',
        heading: { ur: 'عقیقہ کا مسنون وقت، جانور اور گوشت کی تقسیم', en: 'Aqeeqah Timing, Animal Count & Distribution' },
        body: {
          ur: 'صحیح بخاری (۵۴۷۱) اور سنن ابی داؤد (۲۸۳۸) کی صحیح حدیث کے مطابق ہر بچہ اپنے عقیقہ کے بدلے گروی ہے؛ پیدائش کے ساتویں دن اس کی طرف سے جانور ذبح کیا جائے، سر کے بال منڈوا کر ان کے ہم وزن چاندی صدقہ کی جائے اور خوبصورت اسلامی نام رکھا جائے۔ لڑکے کی طرف سے دو بکرے (اگر وسعت نہ ہو تو ایک بھی جائز، کیونکہ نبی ﷺ نے حسنین کریمینؓ کا ایک ایک مینڈھا بھی ذبح فرمایا—ابو داؤد ۲۸۴۱) اور لڑکی کی طرف سے ایک بکرا یا بکری ذبح کرنا سنت ہے۔ اگر ساتویں دن نہ ہو سکے تو ۱۴ویں یا ۲۱ویں دن یا جب بھی استطاعت ہو ادا کیا جا سکتا ہے۔',
          en: 'According to Sahih al-Bukhari 5471 and Sunan Abi Dawud 2838 (graded Sahih), every newborn is pledged for its Aqeeqah, which is performed on the seventh day after birth alongside shaving the head (donating the hair’s weight in silver) and giving a noble name. Two goats/sheep are Sunnah for a boy (one suffices if means are tight, Abu Dawud 2841) and one for a girl. If missed on day 7, perform on day 14, 21, or whenever able.',
        },
      },
      {
        id: 'eid-prayer-rules',
        heading: { ur: 'عید الفطر و عید الاضحیٰ کی نماز، تکبیرات اور مسنون آداب', en: 'Eid Prayers, Takbeerat-e-Tashreeq & Sunnah Etiquette' },
        body: {
          ur: 'عید کی نماز دو رکعت ہے جو عیدگاہ یا جامع مسجد میں بغیر اذان و اقامت کے خطبے سے پہلے ادا کی جاتی ہے۔ عید کی نماز میں زائد تکبیرات کہی جاتی ہیں: جمہور و محدثین کے نزدیک پہلی رکعت میں قراءت سے پہلے ۷ (یا تکبیر تحریمہ کے بعد ۶) زائد تکبیریں اور دوسری رکعت میں قراءت سے پہلے ۵ زائد تکبیریں مسنون ہیں، جبکہ فقہِ حنفی میں پہلی رکعت میں قراءت سے پہلے ۳ زائد تکبیریں اور دوسری رکعت میں رکوع سے پہلے ۳ زائد تکبیریں کہی جاتی ہیں—دونوں طریقے اسلاف و ائمہ سے ثابت ہیں؛ امام کی پیروی کریں۔ عید الفطر کے لیے گھر سے طاق عدد کھجوریں کھا کر نکلنا، جبکہ عید الاضحیٰ میں نماز اور قربانی کے بعد کھانا سنت ہے۔ ۹ ذوالحجہ کی فجر سے ۱۳ ذوالحجہ کی عصر تک ہر فرض نماز کے بعد تکبیراتِ تشریق ("اَللّٰہُ اَکْبَرُ اَللّٰہُ اَکْبَرُ، لَا اِلٰہَ اِلَّا اللّٰہُ وَاللّٰہُ اَکْبَرُ، اَللّٰہُ اَکْبَرُ وَلِلّٰہِ الْحَمْدُ") کہنا مسنون/واجب ہے۔',
          en: 'Eid prayer consists of two rakats offered before the Khutbah without Adhan or Iqamah, featuring extra Takbeers (either 7 before recitation in 1st rakat & 5 in 2nd per Hadith/Shafi’i/Hanbali, or 3 before recitation in 1st & 3 before Ruku in 2nd per Hanafi fiqh—follow the Imam respectfully). Eat odd dates before Eid-ul-Fitr prayer, delay eating until after prayer/sacrifice on Eid-ul-Adha, walk one route and return by another, and recite Takbeerat-e-Tashreeq from 9th Dhul Hijjah Fajr until 13th Asr.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'عقیقہ: ساتویں دن ذبح، حلق اور صدقہ', en: 'Aqeeqah on Day 7: Sacrifice, Shave & Charity' },
        detail: {
          ur: 'ساتویں دن "بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ" کے ساتھ جانور ذبح کریں، بچے کے بال منڈوا کر چاندی کے برابر رقم غریبوں کو دیں اور گوشت کچا یا پکا کر تقسیم کریں۔',
          en: 'Slaughter with Bismillah Allahu Akbar, shave the baby’s scalp donating silver’s value in charity, name the child well, and share meat raw or cooked.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'عید کی صبح: غسل، عمدہ لباس اور تکبیرات', en: 'Eid Morning: Bath, Best Clothes & Takbeerat' },
        detail: {
          ur: 'غسل کریں، صاف یا نیا لباس پہنیں، عید الفطر میں فطرانہ نماز سے پہلے ادا کر کے طاق کھجوریں کھائیں، اور عیدگاہ جاتے ہوئے راستے میں تکبیرات پڑھتے جائیں۔',
          en: 'Take Ghusl, wear clean attire, deliver Fitrana before Eid-ul-Fitr prayer, eat odd dates (Fitr), and recite Takbeerat along the route.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        185,
        'اور تاکہ تم گنتی پوری کرو اور اس پر اللہ کی تکبیر (بڑائی) بیان کرو کہ اس نے تمہیں ہدایت دی اور تاکہ تم شکر گزار بنو۔',
        'And [wants] for you to complete the period and to glorify Allah for that [to] which He has guided you; and perhaps you will be grateful.',
        { ur: 'رمضان مکمل ہونے پر عید کی تکبیرات اور اللہ کا شکر بجا لانے کی قرآنی دلیل۔', en: 'Connects completing Ramadan directly to glorifying Allah with Takbeer in gratitude.' }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5471', {
        ur: 'بچے کے ساتھ عقیقہ ہے، پس اس کی طرف سے خون بہاؤ (جانور ذبح کرو) اور سر منڈوا کر تکلیف دور کرو۔',
        en: 'Explicit Prophetic instruction establishing Aqeeqah for newborn children.',
      }),
      hadithRef('abudawud-2838', {
        ur: 'ساتویں دن عقیقہ ذبح کرنے، نام رکھنے اور سر منڈوانے کی مصدقہ حدیث۔',
        en: 'Specifies the 7th day for Aqeeqah, naming, and shaving the infant’s head.',
      }),
      hadithRef('bukhari-956', {
        ur: 'عید الفطر کی صبح نمازِ عید کے لیے نکلنے سے پہلے طاق کھجوریں کھانے کی سنت۔',
        en: 'Establishes eating an odd number of dates prior to departing for Eid-ul-Fitr prayer.',
      }),
    ],
    faqs: [
      {
        id: 'aq-q1',
        question: { ur: 'اگر ساتویں دن عقیقہ نہ ہو سکا تو کیا بعد میں بڑے ہونے پر خود اپنا عقیقہ کیا جا سکتا ہے؟', en: 'If Aqeeqah was missed on Day 7, can it be done later?' },
        answer: {
          ur: 'جی ہاں! والدین بعد میں ۱۴ویں یا ۲۱ویں دن یا کسی بھی وقت کر سکتے ہیں؛ اگر والدین نے نہ کیا ہو تو بالغ ہونے پر خود اپنی طرف سے عقیقہ کرنا بھی بہت سے اہلِ علم کے نزدیک مستحب ہے۔',
          en: 'Yes. Parents may perform it later whenever able, and many scholars encourage an adult whose parents never did it to offer it for themselves.',
        },
        reference: 'Sunan al-Bayhaqi; Hanbali/Shafi’i guidance',
      },
      {
        id: 'aq-q2',
        question: { ur: 'کیا عقیقہ کی ہڈیاں نہ توڑنے کا کوئی شرعی حکم یا پابندی ہے؟', en: 'Is it forbidden to break the bones of the Aqeeqah animal?' },
        answer: {
          ur: 'بعض قدیم آثار میں نیک شگون کے طور پر جوڑ سے کاٹنے کا ذکر آیا ہے، مگر اسے کوئی واجب یا گناہ سمجھنا درست نہیں؛ گوشت کو حسبِ سہولت کاٹ کر پکانا یا بانٹنا بالکل جائز ہے۔',
          en: 'Cutting cleanly at the joints was liked by some early scholars as a good omen, yet breaking bones normally carries zero sin or invalidity.',
        },
        reference: 'Sharh al-Sunnah',
      },
      {
        id: 'aq-q3',
        question: { ur: 'کیا عید کی نماز کے لیے خواتین اور بچوں کو بھی جانا چاہیے؟', en: 'Should women and children attend the Eid congregation?' },
        answer: {
          ur: 'صحیح بخاری (۳۲۴، ۹۷۱) میں نبی ﷺ نے عیدگاہ میں باپردہ خواتین اور حائضہ خواتین کو بھی شریک ہونے کی ترغیب دی تاکہ وہ مسلمانوں کی دعا و برکت میں شامل ہوں (حائضہ خواتین نماز سے الگ بیٹھ کر دعا میں شریک ہوں)۔',
          en: 'Yes—in Sahih al-Bukhari 324 & 971, the Prophet ﷺ encouraged women (observing modesty) and even menstruating women to attend the Eid gathering and dua while staying aside from the prayer lines.',
        },
        reference: 'Sahih al-Bukhari 324, 971',
      },
      {
        id: 'aq-q4',
        question: { ur: 'اگر کسی کی عید کی نماز نکل جائے تو کیا قضا پڑھ سکتا ہے؟', en: 'What if someone misses the Eid congregation?' },
        answer: {
          ur: 'اگر عید کی جماعت چھوٹ جائے تو انس بن مالکؓ کے عمل (صحیح بخاری) کے مطابق گھر میں یا اکیلے دو (یا چار) رکعت نماز پڑھ لی جائے۔',
          en: 'Following Anas ibn Malik (RA) in Sahih al-Bukhari, one who misses the Eid congregation may pray two (or four) rakats at home.',
        },
        reference: 'Sahih al-Bukhari (Chapter on Missing Eid Prayer)',
      },
      {
        id: 'aq-q5',
        question: { ur: 'کیا عید الاضحیٰ کے علاوہ عید الفطر پر بھی عید کی نماز سے پہلے نفلیں پڑھنا منع ہے؟', en: 'Are voluntary Nafl prayers offered before Eid prayer at the Eidgah?' },
        answer: {
          ur: 'صحیح بخاری (۹۶۴) کے مطابق نبی ﷺ عیدگاہ میں نمازِ عید سے پہلے اور بعد میں کوئی نفل نہیں پڑھتے تھے، البتہ اگر عید کی نماز مسجد میں ہو تو بیٹھنے سے پہلے دو رکعت تحیۃ المسجد پڑھنا جائز ہے۔',
          en: 'In Sahih al-Bukhari 964, the Prophet ﷺ prayed no Nafl before or after Eid prayer at the open Eidgah; inside a mosque, two rakats of Tahiyyatul Masjid are offered upon entering.',
        },
        reference: 'Sahih al-Bukhari 964',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عید کے دنوں کو محض فیشن، ناچ گانے یا فضول خرچی میں گزارنا اور فجر کی نماز قضا کر دینا۔', en: 'Sleeping past Fajr prayer on Eid morning or indulging in wasteful extravagance.' },
        correction: {
          ur: 'عید شکرِ الٰہی کا دن ہے؛ فجر کی باجماعت نماز سے دن شروع کریں اور سادگی و صلہ رحمی اپنائیں۔',
          en: 'Begin Eid morning with Fajr prayer, gratitude, charity, and visiting family.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'عید کی نماز کا عملی طریقہ ایپ میں دیکھیں', en: 'Open the Eid Prayer Step Guide' },
        body: {
          ur: 'عید کی نماز کی مکمل تکبیرات اور دعاؤں کی تفصیل النور کے "نماز سیکھیں" سیکشن میں موجود ہے۔',
          en: 'Open the Interactive Eid Prayer Guide inside Al Noor’s Learn tab for exact postures and Takbeerat counts.',
        },
      },
    ],
    researchSources: makeResearchSources('aqeeqah aur eid ki namaz ka tareeqa', 'Aqeeqah aur Eidain ke Masnoon Ahkam (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'نمازِ عید گائیڈ کھولیں', en: 'Open Eid Prayer Guide' } },
    ],
    lastVerified: '2026-12-15',
  },
  ...GROUP_2_MORE_ARTICLES,
];
