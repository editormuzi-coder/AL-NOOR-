import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';
import { TAHARAT_MORE_ARTICLES } from './taharatMoreArticles';
import { NAMAZ_BASICS_AND_MISTAKES_ARTICLES } from './namazBasicsAndMistakesArticles';
import { NAMAZ_TYPES_AND_ADDITIONAL_ARTICLES } from './namazTypesAndAdditionalArticles';

export const GROUP_1_ARTICLES: FiqhArticle[] = [
  // 1. WUZU
  {
    id: 'wuzu-ka-tariqa-ahkam',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'wuzu',
    title: {
      ur: 'وضو کا مکمل سنت طریقہ، شرائط، فرائض اور نواقض',
      en: 'Complete Sunnah Method of Wudu, Conditions, Pillars & Nullifiers',
    },
    shortSubtitle: {
      ur: 'طہارت کی کنجی، قرآنی فرائض، نبی ﷺ کا مسنون طریقہ اور وضو ٹوٹنے کی صورتیں',
      en: 'The key to prayer: Quranic obligations, prophetic Sunnah sequence, nullifiers & handling doubts',
    },
    briefIntro: {
      ur: 'وضو اسلام میں عبادت کی بنیادی تیاری اور نماز کی قبولیت کی لازمی شرط ہے۔ نبی اکرم ﷺ نے وضو کو نصف ایمان اور گناہوں کے دھلنے کا ذریعہ قرار دیا۔ اس مضمون میں قرآنِ مجید کے بیان کردہ چار فرائض، صحیح احادیث سے ثابت مکمل مسنون طریقہ، وضو توڑنے والی مصدقہ صورتیں، عام غلطیاں اور شک و وسوسہ کا شرعی حل سادہ زبان میں بیان کیا گیا ہے۔',
      en: 'Wudu (ablution) is the essential spiritual and physical preparation before Salah and a prerequisite for prayer validity. The Qur’an specifies four obligatory pillars while authentic Hadith detail the complete prophetic sequence. This guide explains the conditions, pillars, Sunnah steps, verified nullifiers, common mistakes, and how to handle doubts in simple terms.',
    },
    explanationSections: [
      {
        id: 'wudu-importance-conditions',
        heading: { ur: 'وضو کی شرعی حیثیت اور بنیادی شرائط', en: 'Significance & Prerequisite Conditions of Wudu' },
        body: {
          ur: 'حدثِ اصغر (یعنی پیشاب، پاخانہ، ہوا خارج ہونے یا گہری نیند جیسی حالت) کے بعد نماز ادا کرنے، طوافِ کعبہ کرنے اور مصحفِ قرآن کو چھونے کے لیے وضو ضروری ہے۔ وضو شروع کرنے سے پہلے چند بنیادی شرائط کا پایا جانا ضروری ہے تاکہ وضو شرعاً درست شمار ہو۔',
          en: 'After minor ritual impurity (Hadath Asghar), a Muslim must perform Wudu before offering Salah, performing Tawaf around the Ka’bah, or handling the Mushaf according to the majority of scholars. Before washing, certain basic prerequisites make the ablution valid.',
        },
        bullets: [
          {
            ur: 'نیت: دل میں طہارت یا نماز کی تیاری کا ارادہ ہو؛ زبان سے الفاظ دہرانا ضروری یا مسنون نہیں۔',
            en: 'Intention (Niyyah): A sincere heart-level intention to purify oneself for worship; speaking specific formulas aloud is not required.',
          },
          {
            ur: 'پاک اور خالص پانی: پانی پاک اور مباح ہو (بارش، نل، چشمہ، کنویں یا دریا کا صاف پانی)۔',
            en: 'Pure Water: Natural clean water free from impurities that alter its color, taste, or smell.',
          },
          {
            ur: 'رکاوٹوں کا ازالہ: جلد یا ناخنوں پر ایسی تہہ نہ ہو جو پانی کو جلد تک پہنچنے سے روکے (مثلاً گاڑھا پینٹ، موم یا نیل پالش)۔',
            en: 'Removing Barriers: Nothing waterproof (such as thick paint, wax, or impermeable nail polish) should block water from touching skin or nails.',
          },
          {
            ur: 'استنجاء اور صفائی: اگر قضائے حاجت کی ہے تو پہلے استنجاء سے نجاست صاف کرنا ضروری ہے۔',
            en: 'Istinja First: Any physical impurity on the body from using the restroom must be cleansed beforehand.',
          },
        ],
      },
      {
        id: 'wudu-faraiz-vs-sunnah',
        heading: { ur: 'وضو کے قرآنی فرائض اور مسنون ترتیب', en: 'The Four Quranic Pillars vs Sunnah Acts' },
        body: {
          ur: 'سورۃ المائدہ کی آیت ۶ میں اللہ تعالیٰ نے وضو کے چار بنیادی فرائض مقرر فرمائے ہیں: (۱) پورا چہرہ دھونا، (۲) کہنیوں سمیت دونوں بازو دھونا، (۳) سر کا مسح کرنا، اور (۴) ٹخنوں سمیت دونوں پاؤں دھونا۔ اگر ان چاروں میں سے کوئی ایک عضو یا اس کا کوئی حصہ خشک رہ جائے تو وضو مکمل نہیں ہوتا۔ اس کے علاوہ بسم اللہ پڑھنا، تین بار ہاتھ دھونا، مسواک، کلی کرنا، ناک میں پانی ڈال کر صاف کرنا، کانوں کا مسح اور داہنی طرف سے آغاز کرنا نبی ﷺ کی سنتوں میں سے ہے۔',
          en: 'In Surah Al-Ma’idah (5:6), Allah prescribes four obligatory acts (Faraid): washing the entire face, washing both arms including the elbows, wiping (Masah) the head, and washing both feet including the ankles. Leaving even a small spot dry on these areas invalidates the ablution. Sunnah acts demonstrated by the Prophet ﷺ—such as saying Bismillah, washing hands, rinsing mouth and nose, wiping ears, starting from the right side, and washing thrice—complete the reward and beauty of Wudu.',
        },
        bullets: [
          {
            ur: 'تین بار دھونا افضل ہے، البتہ پانی کی کمی یا ضرورت پر ایک یا دو مرتبہ اچھی طرح دھونا بھی صحیح احادیث سے ثابت ہے۔',
            en: 'Washing each part three times is best, though washing once or twice thoroughly when needed is also authentically established from the Prophet ﷺ.',
          },
          {
            ur: 'داڑھی اگر گھنی ہو تو اوپر سے دھونا اور انگلیوں سے خلال کرنا سنت ہے؛ ہلکی داڑھی میں جلد تک پانی پہنچانا ضروری ہے۔',
            en: 'Water must reach the skin beneath a sparse beard, while running wet fingers (Khilal) through a thick beard is Sunnah.',
          },
        ],
      },
      {
        id: 'wudu-nullifiers-doubts',
        heading: { ur: 'وضو توڑنے والی صورتیں اور شک و وسوسے کا حل', en: 'Nullifiers of Wudu & Resolving Doubts' },
        body: {
          ur: 'وضو صرف یقینی سبب سے ٹوٹتا ہے۔ صحیح احادیث کے مطابق پیشاب، پاخانہ یا ہوا خارج ہونا، گہری نیند (جس میں شعور باقی نہ رہے)، بے ہوشی اور شرمگاہ کو بغیر حائل کے شہوت یا براہِ راست چھونے کے بارے میں فقہاء کے ہاں تفصیلات ملتی ہیں۔ تاہم محض شک یا وسوسے سے وضو نہیں ٹوٹتا؛ صحیح مسلم کی حدیث کے مطابق جب تک آواز یا بو کا یقین نہ ہو، نماز یا طہارت نہ توڑی جائے۔',
          en: 'Ablution is only broken by a confirmed nullifier—passing urine, stool, or wind, deep sleep that removes awareness, or loss of consciousness. Regarding flowing blood, vomiting, or touching private parts, classical Sunni schools hold differing textual interpretations. Crucially, Sahih Muslim establishes a universal safeguard against OCD/waswasah: do not leave prayer or assume your Wudu broke due to mere doubt unless you are certain.',
        },
        bullets: [
          {
            ur: 'فقہی اختلاف کی وضاحت: امام ابو حنیفہؒ کے نزدیک بہنے والا خون یا منہ بھر قے وضو توڑ دیتی ہے، جبکہ امام شافعیؒ و دیگر فقہاء کے نزدیک خون نکلنے سے وضو نہیں ٹوٹتا؛ اپنے معتمد فقہی منہج پر عمل کریں۔',
            en: 'Scholarly Note: Hanafi jurists hold that flowing blood or a mouthful of vomit breaks Wudu, whereas Shafi’i and Maliki jurists (citing the Companions) hold it does not. Respect both evidenced views.',
          },
          {
            ur: 'مسلسل عذر (سلسِ بول / ہوا کی بیماری): اگر کسی کو بیماری کی وجہ سے وضو برقرار نہ رہ سکے تو وہ ہر نماز کے وقت پر ایک تازہ وضو کرے اور اسی سے فرض و نفل ادا کرے۔',
            en: 'Chronic Excuse (Ma’zoor): A person with continuous urinary leakage or gas performs fresh Wudu once each prayer time enters and prays with it.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نیت اور بسم اللہ', en: 'Heartfelt Intention & Bismillah' },
        detail: {
          ur: 'دل میں وضو کی نیت کریں اور بسم اللہ پڑھ کر ابتدا کریں۔ پانی ضرورت کے مطابق کھولیں تاکہ اسراف نہ ہو۔',
          en: 'Make the intention in your heart, say Bismillah, and open the tap moderately without wasting water.',
        },
        arabicDuaOrPhrase: 'بِسْمِ اللَّهِ',
      },
      {
        stepNumber: 2,
        title: { ur: 'دونوں ہاتھ کلائیوں تک دھونا', en: 'Wash Both Hands to the Wrists' },
        detail: {
          ur: 'دونوں ہاتھ کلائیوں تک تین بار دھوئیں اور انگلیوں کے درمیان خلال کریں (انگوٹھی یا گھڑی کے نیچے پانی پہنچائیں)۔',
          en: 'Wash both hands up to the wrists three times, interlacing fingers and ensuring water reaches beneath rings.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'کلی اور ناک میں پانی ڈالنا', en: 'Rinse Mouth & Clean Nose' },
        detail: {
          ur: 'دائیں ہاتھ سے منہ میں پانی لے کر اچھی طرح کلی کریں اور اسی چلو یا الگ سے ناک کے نرم حصے تک پانی چڑھا کر بائیں ہاتھ سے ناک جھاڑیں (تین بار)۔ روزے میں مبالغہ نہ کریں۔',
          en: 'Rinse the mouth thoroughly and sniff water gently into the nostrils, blowing it out with the left hand three times (avoid deep sniffing while fasting).',
        },
      },
      {
        stepNumber: 4,
        title: { ur: 'پورا چہرہ دھونا (فرض)', en: 'Wash the Entire Face (Obligatory)' },
        detail: {
          ur: 'پیشانی کے بالوں کی جگہ سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک پورا چہرہ تین بار دھوئیں۔',
          en: 'Wash the face three times from the hairline to below the chin and from ear lobe to ear lobe.',
        },
      },
      {
        stepNumber: 5,
        title: { ur: 'کہنیوں سمیت بازو دھونا (فرض)', en: 'Wash Arms Including Elbows (Obligatory)' },
        detail: {
          ur: 'پہلے دایاں بازو انگلیوں کے سرے سے کہنی کے اوپر تک تین بار دھوئیں، پھر بایاں بازو اسی طرح تین بار دھوئیں۔',
          en: 'Wash the right arm from fingertips thoroughly over the elbow three times, followed by the left arm three times.',
        },
      },
      {
        stepNumber: 6,
        title: { ur: 'سر اور کانوں کا مسح', en: 'Wipe the Head (Obligatory) & Ears' },
        detail: {
          ur: 'دونوں گیلے ہاتھ پیشانی سے گدی تک لے جائیں اور واپس لائیں (ایک بار)، پھر شہادت کی انگلیوں سے کانوں کا اندرونی حصہ اور انگوٹھوں سے بیرونی حصہ صاف کریں۔',
          en: 'Wipe wet hands once over the entire head from front to back and return to the front, then wipe inner ears with index fingers and outer ears with thumbs.',
        },
      },
      {
        stepNumber: 7,
        title: { ur: 'ٹخنوں سمیت پاؤں دھونا (فرض) اور دعا', en: 'Wash Feet Including Ankles (Obligatory) & Dua' },
        detail: {
          ur: 'پہلے دایاں پھر بایاں پاؤں ٹخنوں سمیت تین بار دھوئیں، چھوٹی انگلی سے پاؤں کی انگلیوں کے درمیان خلال کریں اور ایڑی خشک نہ رہنے دیں۔ آخر میں کلمہ شہادت پڑھیں۔',
          en: 'Wash the right foot then the left foot over the ankles three times, cleaning between toes and heels carefully. Conclude with the Shahadah.',
        },
        arabicDuaOrPhrase: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        referenceNote: 'Sahih Muslim 234',
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اے ایمان والو! جب تم نماز کے لیے کھڑے ہو تو اپنے چہرے اور کہنیوں سمیت ہاتھ دھو لو، اور اپنے سروں کا مسح کرو اور ٹخنوں سمیت پاؤں دھو لو۔',
        'O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
        {
          ur: 'یہ آیتِ مبارکہ وضو کے چار بنیادی فرائض (چہرہ، کہنیوں سمیت بازو، سر کا مسح اور ٹخنوں سمیت پاؤں) کی قطعی بنیاد ہے۔',
          en: 'This verse establishes the four obligatory pillars of Wudu: face, arms to elbows, wiping the head, and washing feet to ankles.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-135', {
        ur: 'یہ صحیح بخاری کی حدیث واضح کرتی ہے کہ حدث (وضو ٹوٹنے) کے بعد بغیر وضو نماز قبول نہیں ہوتی۔',
        en: 'Confirms that prayer is invalid after Hadath (breaking Wudu) until ablution is renewed.',
      }),
      hadithRef('bukhari-160', {
        ur: 'عثمان بن عفان رضی اللہ عنہ کی روایت سے مسنون وضو کا کامل طریقہ اور دو نمازوں کے درمیان صغیرہ گناہوں کی معافی ثابت ہے۔',
        en: 'Demonstrates the virtue of performing Wudu thoroughly as taught by Uthman (RA) from the Prophet ﷺ.',
      }),
      hadithRef('muslim-wudu-doubt', {
        ur: 'محض وسوسے یا شک کی بنیاد پر وضو ٹوٹا ہوا نہ مانا جائے جب تک یقینی علامت (آواز یا بو) نہ ملے۔',
        en: 'Establishes that mere doubt never invalidates Wudu unless clear certainty exists.',
      }),
    ],
    faqs: [
      {
        id: 'wudu-q1',
        question: { ur: 'کیا وضو کے بغیر قرآنِ مجید زبانی پڑھا یا موبائل میں دیکھا جا سکتا ہے؟', en: 'Can I recite the Qur’an from memory or read it on a phone without Wudu?' },
        answer: {
          ur: 'جی ہاں! زبانی تلاوت اور موبائل اسکرین پر قرآن پڑھنا بغیر وضو بھی جائز ہے، البتہ کاغذی مصحفِ قرآن کو براہِ راست چھونے کے لیے جمہور فقہاء و ائمہ کے نزدیک باوضو ہونا ضروری یا کم از کم انتہائی مستحب ہے۔',
          en: 'Yes. Reciting from memory or reading on a smartphone screen is permissible without Wudu. However, directly touching a physical printed Mushaf requires Wudu according to the four Sunni schools.',
        },
        reference: 'Surah Al-Waqi’ah 56:79; classical juristic consensus on Mushaf etiquette',
      },
      {
        id: 'wudu-q2',
        question: { ur: 'وضو کی حالت میں ناخن کاٹنے یا بال کٹوانے سے وضو ٹوٹتا ہے؟', en: 'Does trimming nails or cutting hair break Wudu?' },
        answer: {
          ur: 'نہیں، ناخن کاٹنے، بال کٹوانے یا شیو کرنے سے وضو نہیں ٹوٹتا۔ البتہ بعد میں ہاتھ یا چہرہ دھو لینا صفائی کے لیے بہتر ہے۔',
          en: 'No. Trimming nails, cutting hair, or shaving does not invalidate Wudu; rinsing off cut hair is simply good hygiene.',
        },
        reference: 'No narration lists hair/nail trimming among Wudu nullifiers',
      },
      {
        id: 'wudu-q3',
        question: { ur: 'کیا ٹیک لگائے بغیر بیٹھ کر جھپکی آنے سے وضو ٹوٹ جاتا ہے؟', en: 'Does dozing off while seated without support break Wudu?' },
        answer: {
          ur: 'اگر ہلکی اونگھ آئے اور انسان اپنے ماحول سے باخبر رہے تو وضو نہیں ٹوٹتا (جیسا کہ صحابہ کرامؓ عشاء کے انتظار میں بیٹھے اونگھ جاتے تھے)۔ لیکن اگر نیند گہری ہو جائے یا لیٹ کر سو جائیں کہ شعور نہ رہے تو وضو ٹوٹ جاتا ہے۔',
          en: 'Light drowsiness while sitting firmly upright without losing awareness does not break Wudu, as Companions would doze slightly waiting for Isha. Deep sleep or lying down asleep breaks it.',
        },
        reference: 'Sahih Muslim 376; Sunan Abi Dawud 200',
      },
      {
        id: 'wudu-q4',
        question: { ur: 'کیا غسل خانے یا ٹوائلٹ اٹیچ باتھ میں وضو کرتے وقت بسم اللہ دل میں پڑھیں؟', en: 'How should I say Bismillah when doing Wudu inside a modern attached bathroom?' },
        answer: {
          ur: 'اگر واش بیسن اور کموڈ ایک ہی جگہ ہوں تو دل ہی میں بسم اللہ پڑھ لینا اور باہر نکل کر مسنون دعا پڑھنا ادب کے زیادہ قریب ہے۔',
          en: 'In a combined restroom/sink room, remembering Bismillah silently in the heart and reciting the closing Dua after stepping out upholds proper respect.',
        },
        reference: 'Etiquettes of remembering Allah away from impurities',
      },
      {
        id: 'wudu-q5',
        question: { ur: 'کیا کپڑے تبدیل کرنے یا جسم سے نجاست صاف کرنے سے وضو ٹوٹتا ہے؟', en: 'Does changing clothes or touching an impurity break Wudu?' },
        answer: {
          ur: 'نہیں! کپڑے بدلنے، گھٹنے کھل جانے یا ہاتھ پر کوئی نجاست لگ جانے سے وضو نہیں ٹوٹتا؛ صرف وہ ناپاک حصہ دھو لینا کافی ہے۔',
          en: 'No. Uncovering the knees, changing clothes, or getting an impurity on your hand does not break Wudu; simply wash the soiled spot cleanly.',
        },
        reference: 'Distinction between Hadath (ritual state) and Khabath (physical impurity)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'پاؤں کی ایڑیوں، ٹخنوں یا کہنیوں کا تھوڑا حصہ خشک چھوڑ دینا۔', en: 'Leaving small dry patches on heels, ankles, or the back of elbows.' },
        correction: {
          ur: 'صحیح بخاری میں ہے کہ نبی ﷺ نے خشک ایڑیوں والوں کو آگ کی سخت وعید سنائی، اس لیے کہنیوں اور ٹخنوں تک پورا پانی بہائیں۔',
          en: 'In Sahih al-Bukhari, the Prophet ﷺ warned against dry heels; ensure water washes completely over heels, ankles, and elbows.',
        },
        reference: 'Sahih al-Bukhari 163',
      },
      {
        mistake: { ur: 'وضو میں نل کھلا چھوڑ کر ضرورت سے زیادہ پانی ضائع کرنا۔', en: 'Leaving the tap running continuously and wasting excess water.' },
        correction: {
          ur: 'نبی ﷺ ایک مُد (تقریباً نصف لیٹر) پانی سے وضو فرمایا کرتے تھے؛ اسراف سے بچیں اور نل ہلکا رکھیں۔',
          en: 'The Prophet ﷺ used roughly one Mudd (around half a liter) for Wudu. Keep water flow gentle and avoid waste.',
        },
        reference: 'Sahih al-Bukhari 201',
      },
      {
        mistake: { ur: 'گردن کے مسح کو فرض سمجھنا یا ہر عضو پر مسح کی طرح گیلا ہاتھ پھیرنا۔', en: 'Thinking wiping the neck is obligatory or merely wetting skin instead of washing.' },
        correction: {
          ur: 'چہرہ، بازو اور پاؤں باقاعدہ دھونا (پانی بہانا) فرض ہے، جبکہ سر کے مسح کے لیے گیلا ہاتھ پھیرنا کافی ہے؛ گردن کے مسح کی کوئی صحیح روایت نہیں۔',
          en: 'Face, arms, and feet must be genuinely washed with flowing water; wiping the back of the neck has no authentic Prophetic basis.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سر کے مسح کی مقدار اور نواقض میں فقہی آراء', en: 'Scholarly Notes on Head Wiping & Certain Nullifiers' },
        body: {
          ur: 'سنتِ نبوی پورے سر کا ایک بار مسح کرنا ہے، اگرچہ فقہِ حنفی میں کم از کم چوتھائی سر پر مسح سے فرض ادا ہو جاتا ہے۔ اسی طرح خون نکلنے یا قے اور شرمگاہ چھونے کے مسائل میں ائمہ اربعہ کی مستند آراء موجود ہیں، لہٰذا کسی ایک مسلک پر سختی سے طعن و تشنیع سے بچیں۔',
          en: 'The Prophetic Sunnah is wiping the entire head once, though Hanafi scholars consider wiping one-quarter sufficient for validity. Similarly, schools differ respectfully on bleeding, vomiting, and touching private parts.',
        },
      },
    ],
    researchSources: makeResearchSources('wuzu ka sahih sunnat tareeqa', 'Wuzu ka Sahih Sunnat Tareeqa aur Masail (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'وضو و طہارت گائیڈ دیکھیں', en: 'Open Wudu & Taharat Step Guide' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 2. GHUSL
  {
    id: 'ghusl-farz-tariqa-ahkam',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'ghusl',
    title: {
      ur: 'غسلِ جنابت کب فرض ہوتا ہے؟ مکمل مسنون طریقہ اور فرائض',
      en: 'Ghusl (Ritual Bath): When Obligatory, Pillars & Complete Sunnah Method',
    },
    shortSubtitle: {
      ur: 'طہارتِ کبریٰ کے اسباب، فرائضِ غسل، شاور میں غسل اور بعد از غسل وضو کے احکام',
      en: 'Major impurity causes, obligatory requirements, shower Ghusl & post-Ghusl Wudu rulings',
    },
    briefIntro: {
      ur: 'جب انسان پر جنابت (بڑی ناپاکی) لاحق ہو جائے یا خواتین حیض و نفاس سے فارغ ہوں تو پورے جسم کو پاک کرنے کے لیے غسل فرض ہو جاتا ہے۔ اس مضمون میں غسل فرض ہونے کے اسباب، فرائضِ غسل، نبی اکرم ﷺ کا مسنون طریقہ غسل، شاور میں غسل کا حکم اور عام غلطیوں کی تفصیل مستند حوالوں کے ساتھ پیش کی گئی ہے۔',
      en: 'Major ritual impurity (Janabat, menstruation, or postpartum bleeding) requires a complete body bath (Ghusl) before resuming Salah or Tawaf. This guide clearly covers the causes that make Ghusl obligatory, its essential pillars, the Prophetic sequence from Sahih Bukhari & Muslim, shower rulings, and whether separate Wudu is needed afterward.',
    },
    explanationSections: [
      {
        id: 'ghusl-causes',
        heading: { ur: 'غسل کب فرض ہوتا ہے؟', en: 'When Does Ghusl Become Obligatory?' },
        body: {
          ur: 'شریعتِ اسلامیہ نے چند متعین اسباب پر غسل کو فرض قرار دیا ہے؛ ان کے علاوہ جمعہ کے دن، عیدین اور احرام باندھنے کے لیے غسل کرنا مسنون یا مستحب ہے۔',
          en: 'Islamic law makes Ghusl obligatory in specific circumstances of major impurity, while Ghusl for Jumu’ah, Eid, and Ihram is strongly recommended (Sunnah).',
        },
        bullets: [
          {
            ur: 'شہوت کے ساتھ منی کا نکلنا (خواہ بیداری میں ہو یا احتلام کی صورت میں)۔',
            en: 'Ejaculation of semen with desire, whether awake or during a wet dream (if wetness is found upon waking).',
          },
          {
            ur: 'میاں بیوی کا ازدواجی تعلق قائم کرنا (دخول ہو جانے سے غسل فرض ہو جاتا ہے، خواہ انزال ہو یا نہ ہو)۔',
            en: 'Marital intercourse (entry alone obligates Ghusl for both spouses even without climax, per Sahih Muslim 349).',
          },
          {
            ur: 'خواتین کا حیض (ماہواری) یا نفاس (ولادت کے بعد کا خون) ختم ہونا۔',
            en: 'Completion of menstruation (Haiz) or post-natal bleeding (Nifas).',
          },
          {
            ur: 'دائرہ اسلام میں داخل ہونے پر غسل کرنا سنتِ نبوی اور بہت سے فقہاء کے نزدیک واجب ہے۔',
            en: 'Accepting Islam (taking a purification bath upon conversion).',
          },
        ],
      },
      {
        id: 'ghusl-faraiz-shower',
        heading: { ur: 'غسل کے فرائض، شاور میں غسل اور بعد از غسل وضو', en: 'Obligatory Pillars, Shower Ghusl & Wudu Afterward' },
        body: {
          ur: 'غسل میں اصل فرض یہ ہے کہ دل میں پاکیزگی کی نیت کے ساتھ بالوں کی جڑوں سمیت پورے جسم پر پانی اس طرح بہایا جائے کہ سوئی کے ناکے برابر بھی کوئی جگہ خشک نہ رہے۔ فقہِ حنفی میں کلی کرنا اور ناک میں پانی چڑھانا بھی غسل کے فرائض میں شامل ہے کیونکہ منہ اور ناک کا اندرونی حصہ ظاہری جسم کے حکم میں شمار ہوتا ہے، جبکہ دیگر ائمہ کے نزدیک یہ سنتِ مؤکدہ ہیں—چنانچہ مسنون غسل میں شروع میں وضو کرنے سے یہ دونوں خود بخود ادا ہو جاتے ہیں۔',
          en: 'The core obligation in Ghusl is pouring water over the entire body—including hair roots and hidden folds—leaving no spot dry, combined with intention. Hanafi jurists also classify rinsing the mouth and nose as obligatory in Ghusl, whereas other schools treat them as confirmed Sunnah; following the Sunnah sequence of starting with Wudu fulfills all schools seamlessly.',
        },
        bullets: [
          {
            ur: 'شاور میں غسل: جی ہاں! اگر شاور کے نیچے کھڑے ہو کر نیت کے ساتھ کلی، ناک میں پانی اور پورے بدن پر پانی بہا لیا جائے تو غسل مکمل ہو جاتا ہے۔',
            en: 'Using a Shower: Completely valid as long as water reaches all hair roots and skin folds and mouth/nose are rinsed.',
          },
          {
            ur: 'کیا غسل کے بعد الگ وضو ضروری ہے؟ اگر غسل میں مکمل وضو کر لیا یا پورے جسم پر پانی بہایا اور کوئی نواقضِ وضو پیش نہیں آیا تو جمہور و صحیح حدیث کی روشنی میں اسی غسل سے نماز ادا ہو جاتی ہے (احتیاطاً شرمگاہ کو بغیر حائل نہ چھوئیں یا آخر میں پاؤں دھو لیں)۔',
            en: 'Is separate Wudu needed after Ghusl? No—if no nullifier occurs during the bath, a complete Ghusl covers the minor impurity as well.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نیت، بسم اللہ اور ہاتھ دھونا', en: 'Intention, Bismillah & Wash Hands' },
        detail: {
          ur: 'دل میں غسل کی نیت کریں، بسم اللہ پڑھیں اور دونوں ہاتھ کلائیوں تک تین بار دھوئیں۔',
          en: 'Make heartfelt intention, recite Bismillah silently (if in restroom), and wash both hands three times.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'شرمگاہ اور جسم کی نجاست دھونا', en: 'Clean Private Parts & Any Impurity' },
        detail: {
          ur: 'بائیں ہاتھ سے شرمگاہ اور بدن یا کپڑوں پر لگی ظاہری نجاست اچھی طرح دھو لیں، پھر ہاتھ صابن یا پانی سے صاف کریں۔',
          en: 'Wash the private area and any physical impurity thoroughly with the left hand, then clean the hand.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'مکمل وضو کرنا', en: 'Perform Complete Wudu' },
        detail: {
          ur: 'نماز کی طرح مکمل وضو کریں (کلی اور ناک میں پانی ضرور ڈالیں)؛ پاؤں چاہیں تو ابھی دھوئیں یا غسل کے آخر میں۔',
          en: 'Perform full ablution including mouth and nose rinsing; feet may be washed now or at the end.',
        },
      },
      {
        stepNumber: 4,
        title: { ur: 'سر پر تین بار پانی بہانا', en: 'Pour Water Over Head Three Times' },
        detail: {
          ur: 'انگلیاں بالوں کی جڑوں تک پہنچا کر سر پر تین مرتبہ پانی ڈالیں تاکہ کھال تر ہو جائے۔ خواتین کے لیے گندھی چوٹی کھولنا لازم نہیں اگر پانی جڑوں تک پہنچ جائے۔',
          en: 'Rub water into the scalp and pour over the head thrice so hair roots are saturated (braids need not be undone for Janabat if roots get wet, Sahih Muslim 330).',
        },
      },
      {
        stepNumber: 5,
        title: { ur: 'پہلے دائیں پھر بائیں پورے جسم پر پانی بہانا', en: 'Wash Right Side Then Left Side Thoroughly' },
        detail: {
          ur: 'پہلے دائیں کندھے سے نیچے تک اور پھر بائیں کندھے سے پورے جسم پر پانی بہائیں؛ ناف، بغل، کانوں کے پیچھے اور گھٹنوں کے پیچھے ہاتھ پھیر کر یقینی بنائیں کہ کوئی جگہ خشک نہ رہے۔',
          en: 'Pour water over the right side then the left side of the entire body, rubbing underarms, navel, behind ears and knees so no spot stays dry.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم جنابت کی حالت میں ہو تو خوب اچھی طرح پاک ہو جاؤ (غسل کرو)۔',
        'And if you are in a state of janabah, then purify yourselves [by taking a full bath].',
        {
          ur: 'جنابت کی حالت میں پورے جسم کو دھونے یعنی غسل کرنے کا واضح قرآنی حکم۔',
          en: 'Direct Quranic command requiring full-body purification (Ghusl) after major ritual impurity.',
        }
      ),
      quranRef(
        4,
        43,
        'اور نہ جنابت کی حالت میں نماز کے قریب جاؤ مگر مسافر گزرنے والا ہو، یہاں تک کہ تم غسل کر لو۔',
        'Nor [approach prayer] while you are in a state of janabah, except those passing through [a place of prayer], until you have washed [your whole body].',
        {
          ur: 'واضح کرتا ہے کہ جنابت کی حالت میں غسل سے پہلے نماز ادا کرنا جائز نہیں۔',
          en: 'Clarifies that Salah cannot be offered while in major impurity prior to performing Ghusl.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-248', {
        ur: 'ام المؤمنین عائشہ صدیقہ رضی اللہ عنہا کی یہ حدیث نبی ﷺ کے غسلِ جنابت کا عملی طریقہ قدم بہ قدم بیان کرتی ہے۔',
        en: 'Narrated by Aishah (RA), detailing step-by-step how the Prophet ﷺ performed Ghusl after Janabat.',
      }),
      hadithRef('muslim-taharah-faith', {
        ur: 'طہارت اور مکمل جسمانی و روحانی صفائی کو ایمان کا نصف قرار دینے والی صحیح مسلم کی جامع حدیث۔',
        en: 'Affirms that physical and spiritual purification stands at the heart of half of faith.',
      }),
    ],
    faqs: [
      {
        id: 'ghusl-q1',
        question: { ur: 'کیا حالتِ جنابت میں سونا، کھانا پینا یا روزے کی سحری کرنا جائز ہے؟', en: 'Is it permissible to eat, sleep, or wake up for Fajr fasting while in Janabat?' },
        answer: {
          ur: 'جی ہاں! نبی اکرم ﷺ سے ثابت ہے کہ آپ بعض اوقات جنابت کی حالت میں وضو فرما کر سو جاتے اور فجر کے وقت غسل فرماتے، اسی طرح سحری کر کے روزہ شروع کرنا بھی درست ہے، البتہ نمازِ فجر سے پہلے غسل ضروری ہے۔',
          en: 'Yes. Authentic Hadith confirm the Prophet ﷺ occasionally made Wudu before sleeping in Janabat and performed Ghusl before Fajr prayer; eating Suhoor is also valid as long as one bathes for Fajr Salah.',
        },
        reference: 'Sahih al-Bukhari 288, 1926',
      },
      {
        id: 'ghusl-q2',
        question: { ur: 'کیا مَردوں کی طرح خواتین کو بھی غسلِ جنابت میں بالوں کی چوٹی کھولنی ضروری ہے؟', en: 'Must women undo braided hair during Ghusl?' },
        answer: {
          ur: 'صحیح مسلم (۳۳۰) میں ام سلمہؓ کو نبی ﷺ نے بتایا کہ جنابت کے غسل میں گندھی ہوئی چوٹی کھولنا لازم نہیں، سر پر تین چلو پانی ڈال کر جڑوں تک پہنچانا کافی ہے۔ البتہ حیض کے غسل میں بال کھول کر اچھی طرح دھونا مستحب یا بعض روایات کی رو سے بہتر ہے۔',
          en: 'In Sahih Muslim 330, the Prophet ﷺ permitted keeping braids tied during Ghusl-e-Janabat provided water reaches the hair roots. After menstruation, loosening hair for thorough washing is recommended.',
        },
        reference: 'Sahih Muslim 330',
      },
      {
        id: 'ghusl-q3',
        question: { ur: 'غسل کے دوران اگر ہوا خارج ہو جائے تو کیا غسل دوبارہ کرنا ہو گا؟', en: 'If wind passes during Ghusl, must the entire Ghusl be repeated?' },
        answer: {
          ur: 'نہیں، ہوا خارج ہونے سے غسل نہیں ٹوٹتا بلکہ صرف وضو ٹوٹتا ہے۔ غسل مکمل کر لیں اور اگر نماز پڑھنی ہو تو نیا وضو کر لیں۔',
          en: 'No. Passing wind breaks Wudu, not Ghusl. Finish washing the body cleanly, then simply perform fresh Wudu before praying.',
        },
        reference: 'Distinction between major and minor impurity nullifiers',
      },
      {
        id: 'ghusl-q4',
        question: { ur: 'خواب میں احتلام محسوس ہو مگر بیدار ہونے پر کپڑے یا جسم پر کوئی تری نہ ہو تو؟', en: 'If someone experiences a dream without finding any physical discharge upon waking?' },
        answer: {
          ur: 'اگر یقینی طور پر کوئی تری (منی) موجود نہ ہو تو غسل فرض نہیں؛ اور اگر تری پائی جائے—چاہے خواب یاد ہو یا نہ ہو—تو غسل فرض ہو گا۔',
          en: 'No Ghusl is required if zero wetness is found. Conversely, if semen is found upon waking—even without remembering a dream—Ghusl is obligatory.',
        },
        reference: 'Sahih al-Bukhari 282; Sunan Abi Dawud 236',
      },
      {
        id: 'ghusl-q5',
        question: { ur: 'سردی کی وجہ سے پانی گرم نہ ہو اور سخت نقصان کا اندیشہ ہو تو کیا کریں؟', en: 'What if no warm water is available in extreme winter and bathing poses real harm?' },
        answer: {
          ur: 'اگر شدید بیماری یا سردی سے جان یا عضو کے نقصان کا حقیقی خطرہ ہو اور پانی گرم کرنے کا کوئی انتظام نہ ہو تو شریعت تیمم کی رخصت دیتی ہے (صحیح بخاری و ابو داؤد میں عمرو بن العاصؓ کا واقعہ)۔',
          en: 'If cold water poses genuine danger of severe illness or harm and cannot be heated, Shariah grants the concession of Tayammum, as recorded with Amr ibn al-As (RA).',
        },
        reference: 'Sunan Abi Dawud 334',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'غسل کے دوران کلی کرنا یا ناک میں پانی ڈالنا بھول جانا۔', en: 'Forgetting to rinse the mouth and nose inside the shower.' },
        correction: {
          ur: 'غسل میں منہ اور ناک دھونا سنت و احتیاط (اور فقہ حنفی میں فرض) ہے، لہٰذا ابتدا میں مکمل وضو ضرور کریں۔',
          en: 'Always include rinsing the mouth and nose (ideally via initial Wudu) so your Ghusl is valid under every recognized school.',
        },
      },
      {
        mistake: { ur: 'حالتِ جنابت میں انسان کو خود نجس سمجھ لینا کہ وہ کسی چیز کو چھو بھی نہیں سکتا۔', en: 'Thinking a person in Janabat defiles whatever they touch.' },
        correction: {
          ur: 'صحیح بخاری (۲۸۳) میں نبی ﷺ نے فرمایا: مومن کبھی نجس نہیں ہوتا؛ صرف نماز اور طواف سے پہلے غسل لازم ہے۔',
          en: 'The Prophet ﷺ told Abu Hurayrah (RA): "The believer does not become impure" (Bukhari 283). Physical interaction remains clean.',
        },
        reference: 'Sahih al-Bukhari 283',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'جسم پر لگی کوئی رکاوٹ (ٹیپ، نیل پالش، گاڑھا رنگ) اتار لیں', en: 'Remove Waterproof Layers Before Bathing' },
        body: {
          ur: 'اگر ناخنوں پر نیل پالش یا جلد پر پینٹ/گوند لگا ہو جو پانی روکتا ہو تو غسل سے پہلے اسے اتارنا لازم ہے، ورنہ وہ جگہ خشک رہے گی۔',
          en: 'Any waterproof substance blocking water from touching the skin or nails must be removed beforehand.',
        },
      },
    ],
    researchSources: makeResearchSources('ghusl e janabat ka sahih sunnat tareeqa', 'Ghusl ka Masnoon Tareeqa aur Faraiz (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'غسل کا مرحلہ وار گائیڈ دیکھیں', en: 'Open Step-by-Step Ghusl Guide' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 3. TAYAMMUM & MASAH ON SOCKS
  {
    id: 'tayammum-aur-mozon-par-masah',
    categoryId: 'taharat-aur-paki',
    subcategoryId: 'tayammum',
    title: {
      ur: 'تیمم کا طریقہ، بیماری یا پانی نہ ملنے کی صورت اور موزوں پر مسح',
      en: 'Tayammum (Dry Ablution), Illness Rules & Wiping Over Socks/Bandages',
    },
    shortSubtitle: {
      ur: 'پانی کی عدم دستیابی یا طبی مجبوری میں تیمم اور سفر و حضر میں جرابوں پر مسح کے احکام',
      en: 'When dry purification is permitted, how to perform it, and valid wiping over footwear or wounds',
    },
    briefIntro: {
      ur: 'اسلام دینِ فطرت اور آسانی کا دین ہے۔ جب پانی دستیاب نہ ہو یا بیماری کے باعث پانی کا استعمال نقصان دہ ہو تو اللہ تعالیٰ نے پاک مٹی سے تیمم کی رخصت عطا فرمائی۔ اسی طرح سردی یا سفر میں باوضو پہنے گئے موزوں (خفین یا موٹی جرابوں) اور زخم کی پٹی پر مسح کی سہولت بھی سنتِ نبوی سے ثابت ہے۔',
      en: 'Islam upholds ease and removes hardship. Whenever water is genuinely unavailable or harmful due to illness, Allah permits Tayammum (dry ablution). Likewise, authentic Sunnah establishes wiping (Masah) over leather socks (Khuffain) or thick socks worn in Wudu, as well as bandages covering wounds.',
    },
    explanationSections: [
      {
        id: 'tayammum-when-valid',
        heading: { ur: 'تیمم کب جائز ہوتا ہے؟', en: 'When Is Tayammum Permitted?' },
        body: {
          ur: 'تیمم صرف مجبوری کا متبادل ہے؛ پانی کی موجودگی اور قدرت کے ہوتے ہوئے تیمم درست نہیں۔ سورۃ النساء اور سورۃ المائدہ میں اس کی واضح صورتیں بیان ہوئی ہیں۔',
          en: 'Tayammum is a valid substitute only when water cannot be used safely or obtained with reasonable effort, as outlined in Qur’an 4:43 and 5:6.',
        },
        bullets: [
          {
            ur: 'تلاش کے باوجود وضو یا غسل کے لیے کافی پانی نہ ملنا، یا صرف پینے کی ضرورت بھر پانی ہونا۔',
            en: 'No water available after reasonable search, or existing water is needed strictly for drinking.',
          },
          {
            ur: 'مریض کے لیے پانی نقصان دہ ہونے کا طبی اندیشہ (زخم بگڑنے یا مرض بڑھنے کا خطرہ)۔',
            en: 'Illness or injury where using water is medically harmful or delays healing.',
          },
          {
            ur: 'انتہائی سردی میں پانی گرم کرنے کا انتظام نہ ہونا اور غسل سے نقصان کا یقینی اندیشہ۔',
            en: 'Severe cold with no means to heat water and genuine risk of physical harm.',
          },
        ],
      },
      {
        id: 'masah-socks-bandages',
        heading: { ur: 'موزوں (جرابوں) اور زخم کی پٹی پر مسح کے اصول', en: 'Rules for Wiping Over Socks & Wound Bandages' },
        body: {
          ur: 'صحیح مسلم اور سنن ابی داؤد کی مستند احادیث کے مطابق اگر کوئی شخص مکمل وضو کر کے موزے (خفین) یا پائیدار موٹی جرابیں پہن لے تو بعد کے وضو میں پاؤں دھونے کے بجائے ان کے اوپر مسح کیا جا سکتا ہے۔ اگر کسی عضو پر زخم یا پلاسٹر ہو جسے کھولنا نقصان دہ ہو تو اس پٹی پر مسح کرنا جائز ہے۔',
          en: 'Authentic narrations confirm that if one puts on leather socks (Khuffain) or thick durable socks while in full Wudu, one may wipe over the top of them during subsequent Wudu within the allowed time limit. If a limb has a bandage or cast that cannot safely be removed, wiping wet hands gently over the dressing is permitted.',
        },
        bullets: [
          {
            ur: 'مدتِ مسح: مقیم (شہر میں رہنے والے) کے لیے ۲۴ گھنٹے (۱ دن و رات) اور مسافر کے لیے ۷۲ گھنٹے (۳ دن و راتیں)۔ مدت پہلا وضو ٹوٹنے کے بعد پہلے مسح سے شمار ہوتی ہے۔',
            en: 'Duration: 24 hours (1 day/night) for a resident and 72 hours (3 days/nights) for a traveler, starting from the first wipe after Wudu breaks.',
          },
          {
            ur: 'مسح صرف وضو میں جائز ہے؛ اگر غسلِ جنابت فرض ہو جائے تو موزے اتار کر پورا جسم اور پاؤں دھونا لازم ہے۔',
            en: 'Masah on socks applies only to Wudu (minor impurity), never to Ghusl-e-Janabat.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'تیمم: نیت اور پاک مٹی پر ہاتھ مارنا', en: 'Tayammum: Intention & Strike Clean Earth' },
        detail: {
          ur: 'دل میں طہارت کی نیت کر کے پاک مٹی، ریت یا مٹی والی دیوار پر دونوں ہاتھوں کی ہتھیلیاں ایک بار ماریں اور زائد گرد جھاڑ لیں۔',
          en: 'Intend purification, gently strike both palms once upon clean earth, sand, dust, or natural stone, and lightly blow off excess dust.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'چہرے اور ہاتھوں کا مسح', en: 'Wipe the Face & Both Hands' },
        detail: {
          ur: 'دونوں ہاتھوں سے پورا چہرہ مسح کریں، پھر بائیں ہاتھ سے دائیں ہاتھ (پہنچے تک) اور دائیں ہاتھ سے بائیں ہاتھ کا مسح کریں (صحیح بخاری ۳۳۸ کے مطابق یہی ایک ضرب کافی ہے)۔',
          en: 'Wipe the entire face with both palms, then wipe the back of the right hand with the left and the left hand with the right up to the wrists (per Bukhari 338).',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'موزوں پر مسح کا طریقہ', en: 'Wiping Over Socks (Masah)' },
        detail: {
          ur: 'دونوں ہاتھ گیلے کر کے دایاں ہاتھ دائیں موزے کی انگلیوں سے پنڈلی کی طرف اوپر پھیر دیں اور بایاں ہاتھ بائیں موزے کے اوپر؛ نیچے تلوے یا ایڑی پر مسح مسنون نہیں۔',
          en: 'With wet hands, wipe once over the top surface of the right and left socks from toes upward toward the shin (do not wipe the soles).',
        },
      },
    ],
    quranRefs: [
      quranRef(
        5,
        6,
        'اور اگر تم بیمار ہو یا سفر میں ہو یا تم میں سے کوئی قضائے حاجت سے آیا ہو یا تم نے عورتوں سے قربت کی ہو اور تم پانی نہ پاؤ تو پاک مٹی سے تیمم کر لو، پس اس سے اپنے چہروں اور ہاتھوں کا مسح کرو۔',
        'And if you are ill or on a journey or one of you comes from the place of relieving himself or you have contacted women and do not find water, then seek clean earth and wipe over your faces and hands with it.',
        {
          ur: 'تیمم کی مشروعیت، اسباب اور اعضاء (چہرہ اور ہاتھ) کی قرآنی دلیل۔',
          en: 'Establishes the Quranic allowance and exact limbs (face and hands) of Tayammum.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-337', {
        ur: 'جابر بن عبداللہؓ کی حدیث واضح کرتی ہے کہ اللہ تعالیٰ نے اس امت کے لیے پوری زمین کو پاک اور مسجد بنا دیا۔',
        en: 'Shows that the entire clean earth was made a place of prayer and purification for this Ummah.',
      }),
      hadithRef('muslim-khuffain', {
        ur: 'صحیح مسلم کی حدیث سے مقیم کے لیے ایک دن رات اور مسافر کے لیے تین دن رات موزوں پر مسح کی مدت ثابت ہے۔',
        en: 'Establishes the exact 24-hour resident and 72-hour traveler duration for wiping over Khuffain.',
      }),
    ],
    faqs: [
      {
        id: 'tayammum-q1',
        question: { ur: 'تیمم کن چیزوں سے ٹوٹ جاتا ہے؟', en: 'What breaks Tayammum?' },
        answer: {
          ur: 'ہر وہ چیز جو وضو کو توڑتی ہے وہ تیمم کو بھی توڑ دیتی ہے، اور اس کے علاوہ جیسے ہی وضو/غسل کے لیے پاک پانی میسر آ جائے یا بیماری کا عذر ختم ہو جائے تو تیمم ختم ہو جاتا ہے۔',
          en: 'Everything that invalidates Wudu also breaks Tayammum; additionally, Tayammum ends as soon as usable water becomes available or the medical excuse lifts.',
        },
        reference: 'Quran 5:6; classical juristic principles',
      },
      {
        id: 'tayammum-q2',
        question: { ur: 'کیا عام روئی یا اونی جرابوں پر مسح جائز ہے یا صرف چمڑے کے موزوں پر؟', en: 'Can we wipe over regular cotton or wool socks, or only leather Khuffain?' },
        answer: {
          ur: 'اس مسئلے میں اہلِ علم کے دو معتبر موقف ہیں: بعض متقدمین و حنفی/شافعی متون کے مطابق موٹی، مضبوط جرابیں جن میں چلنا ممکن ہو اور پانی نہ رسے ان پر مسح جائز ہے (اور باریک شفاف جرابوں پر نہیں)، جبکہ کئی محدثین صحابہؓ کے عمل و مسند احادیث سے موٹی سوتی/اونی جرابوں پر بھی مسح کی رخصت دیتے ہیں۔ عام باریک نائلون کی جراب سے بچنا بہتر ہے۔',
          en: 'Scholars differ here: leather Khuffain are universally accepted, while thick, opaque, sturdy socks are permitted by Hanbali jurists, Sahabah precedent, and later Hanafi rulings (when waterproof/thick), whereas sheer thin socks should be avoided.',
        },
        reference: 'Sunan Abi Dawud 159; discussions of Jawrabayn',
      },
      {
        id: 'tayammum-q3',
        question: { ur: 'کیا جنابت (بڑی ناپاکی) میں بھی پانی نہ ہونے پر تیمم کیا جا سکتا ہے؟', en: 'Does Tayammum substitute for Ghusl-e-Janabat if water is unavailable?' },
        answer: {
          ur: 'جی ہاں! عمار بن یاسرؓ کی صحیح بخاری (۳۳۸) کی حدیث میں جنابت کی حالت میں تیمم کا صریح ذکر ہے، البتہ پانی ملتے ہی غسل کرنا واجب ہو گا۔',
          en: 'Yes. In Sahih al-Bukhari 338, the Prophet ﷺ taught Ammar ibn Yasir (RA) Tayammum when in Janabat; once water is available, Ghusl becomes mandatory.',
        },
        reference: 'Sahih al-Bukhari 338',
      },
      {
        id: 'tayammum-q4',
        question: { ur: 'ہسپتال یا سفر میں مٹی نہ ملے تو تیمم کیسے کیا جائے؟', en: 'How can a patient in a hospital or plane perform Tayammum without loose soil?' },
        answer: {
          ur: 'پاک مٹی، پتھر، مٹی کے بنے برتن یا جس پاک سطح پر مٹی کا عنصر یا غبار ہو اس پر ہاتھ مار کر تیمم کیا جا سکتا ہے (مریضوں کے لیے ایک صاف پاک مٹی کا ٹکڑا یا ٹائل رکھ لینا نہایت آسان حل ہے)۔',
          en: 'Clean dust, natural stone, unglazed clay, or any clean earthen surface suffices—keeping a small clean stone or earthen tile at the bedside is convenient for bedridden patients.',
        },
        reference: 'Quran 4:43 (Sa’eedan Tayyiban)',
      },
      {
        id: 'tayammum-q5',
        question: { ur: 'مسح کی مدت پوری ہونے کے بعد کیا صرف پاؤں دھونے ہوں گے یا پورا وضو؟', en: 'Once the Masah time limit expires, do I just wash feet or repeat Wudu?' },
        answer: {
          ur: 'اگر مدت ختم ہونے کے وقت آپ باوضو ہیں تو بعض فقہاء کے نزدیک صرف موزے اتار کر پاؤں دھو لینا کافی ہے اور احتیاط یہی ہے کہ نیا مکمل وضو کر لیا جائے، جبکہ اگر وضو ٹوٹ چکا ہو تو مکمل نیا وضو لازم ہے۔',
          en: 'If still in Wudu when the period expires, washing just the feet suffices according to several jurists (repeating full Wudu is cautious), while if Wudu is already broken, full Wudu is required.',
        },
        reference: 'Sahih Muslim 276; classical jurisprudence',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بغیر وضو کیے موزے یا جرابیں پہن کر ان پر مسح شروع کر دینا۔', en: 'Putting on socks without Wudu first and later wiping over them.' },
        correction: {
          ur: 'موزوں پر مسح کی اولین شرط یہ ہے کہ وہ مکمل وضو (پاؤں دھونے کے بعد) کی حالت میں پہنے گئے ہوں (صحیح بخاری ۲۰۶)۔',
          en: 'You must be in complete Wudu with washed feet when putting the socks on (Sahih al-Bukhari 206).',
        },
        reference: 'Sahih al-Bukhari 206',
      },
      {
        mistake: { ur: 'پانی موجود ہونے کے باوجود محض سستی کی وجہ سے تیمم کر لینا۔', en: 'Performing Tayammum out of laziness when water is accessible.' },
        correction: {
          ur: 'بغیر شرعی عذر کے تیمم باطل ہے اور اس سے نماز نہیں ہوتی۔',
          en: 'Without genuine absence of water or risk of harm, Tayammum does not validate Salah.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'تیمم میں ضربوں اور کہنیوں تک مسح کی رائے', en: 'One vs Two Strikes & Wrist vs Elbow in Tayammum' },
        body: {
          ur: 'صحیح بخاری (۳۳۸) میں عمارؓ کی حدیث میں ایک بار زمین پر ہاتھ مار کر چہرہ اور پہنچوں تک مسح ثابت ہے، جبکہ فقہِ حنفی میں احتیاطاً دو ضربوں اور کہنیوں تک مسح کی روایت پر عمل کیا جاتا ہے۔ دونوں میں بنیادی مقصد سنت کی پیروی ہے۔',
          en: 'Bukhari 338 records one strike wiping face and hands to wrists; Hanafi jurisprudence prefers two strikes up to the elbows. Both are respected traditional positions.',
        },
      },
    ],
    researchSources: makeResearchSources('tayammum aur mozon par masah ka tareeqa', 'Tayammum aur Mozon par Masah ke Ahkam (Verified Sources)'),
    lastVerified: '2026-12-15',
  },

  // 4. NAMAZ COMPLETE GUIDE
  {
    id: 'namaz-ka-mukammal-tariqa',
    categoryId: 'namaz',
    subcategoryId: 'namaz-basics',
    title: {
      ur: 'نماز کی فرضیت، شرائط، فرائض و واجبات اور مکمل مسنون طریقہ',
      en: 'Salah Guide: Obligation, Conditions, Pillars & Complete Sunnah Method',
    },
    shortSubtitle: {
      ur: 'دین کا ستون، نماز کی شرطیں و ارکان اور تکبیرِ تحریمہ سے سلام تک نبی ﷺ کا طریقہ',
      en: 'The pillar of faith: conditions, pillars, and every posture from Takbeer to Tasleem',
    },
    briefIntro: {
      ur: 'نماز کلمہ شہادت کے بعد اسلام کا سب سے اہم رکن اور مومن و کافر کے درمیان امتیاز کی علامت ہے۔ نبی کریم ﷺ نے فرمایا: "اسی طرح نماز پڑھو جس طرح تم نے مجھے نماز پڑھتے دیکھا ہے" (صحیح بخاری ۶۳۱)۔ اس مکمل گائیڈ میں نماز کی شرائط، ارکان، عملی طریقہ، دعائیں، رکعتوں کی تفصیل اور عام غلطیوں کی اصلاح شامل ہے۔',
      en: 'Salah is the foremost practical pillar of Islam after the testimony of faith, directly linking the believer with Allah five times daily. The Prophet ﷺ instructed: "Pray as you have seen me pray" (Sahih al-Bukhari 631). This complete guide covers prerequisites, obligatory pillars, each posture with verified recitations, and common errors to avoid.',
    },
    explanationSections: [
      {
        id: 'namaz-prerequisites',
        heading: { ur: 'نماز شروع کرنے کی بنیادی شرائط (شرائطِ نماز)', en: 'Prerequisites Before Beginning Prayer' },
        body: {
          ur: 'نماز میں داخل ہونے سے پہلے ان شرائط کا پورا ہونا لازم ہے، جن کے بغیر نماز درست نہیں ہوتی (مگر مجبوری میں شریعت آسانی دیتی ہے):',
          en: 'Six essential prerequisites must be fulfilled before starting Salah (with allowances made in cases of true inability):',
        },
        bullets: [
          { ur: 'بدن، کپڑوں اور نماز کی جگہ کی طہارت (پاکی) اور باوضو ہونا۔', en: 'Ritual purity (Wudu/Ghusl) plus cleanliness of body, attire, and prayer spot.' },
          { ur: 'سترِ عورت ڈھانپنا (مرد کے لیے ناف سے گھٹنوں سمیت اور کندھوں کا ڈھکنا؛ عورت کے لیے نماز میں چہرہ اور ہتھیلیوں کے سوا پورا بدن)۔', en: 'Covering Awrah properly (navel to knees plus shoulders for men; full body except face and hands for women during prayer).' },
          { ur: 'نماز کا صحیح وقت داخل ہو جانا۔', en: 'The prayer’s prescribed time window having entered.' },
          { ur: 'قبلہ رخ کھڑے ہونا (الا یہ کہ سفر یا شدید مرض میں ناممکن ہو)۔', en: 'Facing the Qibla (Ka’bah direction).' },
          { ur: 'دل میں اس متعین نماز کی نیت ہونا۔', en: 'Sincere heart-level intention for that specific prayer.' },
        ],
      },
      {
        id: 'namaz-pillars',
        heading: { ur: 'نماز کے بنیادی ارکان اور اطمینان (تعدیلِ ارکان)', en: 'Core Pillars (Arkan) & Calmness (Tumaninah)' },
        body: {
          ur: 'صحیح بخاری (۷۵۷) کی "المسیء صلاتہ" والی مشہور حدیث میں نبی ﷺ نے ایک صحابی کو بار بار سکھایا کہ جلدی بازی سے نماز باطل ہو جاتی ہے: تکبیر تحریمہ، قیام (اگر قدرت ہو)، سورۃ الفاتحہ پڑھنا، اطمینان سے رکوع کرنا، رکوع سے سیدھا کھڑا ہونا (قومہ)، اطمینان سے سجدہ کرنا، دو سجدوں کے درمیان سیدھا بیٹھنا (جلسہ)، آخری قعدہ میں تشہد و درود پڑھنا اور سلام پھیرنا نماز کے بنیادی ستون ہیں۔',
          en: 'In the famous Hadith of the man who prayed poorly (Sahih al-Bukhari 757), the Prophet ﷺ emphasized that rushing through movements invalidates prayer. Takbeer-e-Tahreemah, standing (Qiyam), reciting Surah Al-Fatihah, Ruku with stillness, standing fully straight afterward, Sajdah on seven bones with stillness, sitting calmly between two prostrations, the final sitting (Tashahhud & Durood), and Tasleem are the indispensable pillars of Salah.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'قیام، تکبیرِ تحریمہ اور ثناء', en: 'Standing, Takbeer-e-Tahreemah & Opening Dua' },
        detail: {
          ur: 'قبلہ رخ کھڑے ہو کر نیت کریں، کندھوں یا کانوں کی لو تک ہاتھ اٹھاتے ہوئے "اَللّٰہُ اَکْبَرُ" کہیں اور دایاں ہاتھ بائیں ہاتھ پر سینے یا ناف کے پاس باندھ لیں۔ ثناء اور تعوذ و تسمیہ پڑھیں۔',
          en: 'Face Qibla, raise hands to shoulders or earlobes saying "Allahu Akbar", fold right hand over left, and silently recite the opening supplication (Thana) followed by A’oodhu billah and Bismillah.',
        },
        arabicDuaOrPhrase: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'قراءت (سورۃ الفاتحہ اور سورت)', en: 'Reciting Surah Al-Fatihah & Another Passage' },
        detail: {
          ur: 'ہر رکعت میں سورۃ الفاتحہ ٹھہر ٹھہر کر پڑھیں (اور آمین کہیں)، پھر پہلی دو رکعتوں میں قرآن کی کوئی سورت یا چند آیات تلاوت کریں۔',
          en: 'Recite Surah Al-Fatihah calmly in every rakat (followed by Ameen), and add another Surah or portion of the Qur’an in the first two rakats.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'رکوع اور قومہ (سیدھا کھڑا ہونا)', en: 'Ruku (Bowing) & Standing Upright (Qawmah)' },
        detail: {
          ur: 'اللہ اکبر کہہ کر جھکیں، ہاتھ گھٹنوں پر جماتے ہوئے کمر و سر سیدھا رکھیں اور تین بار "سبحان ربی العظیم" کہیں۔ پھر "سمع اللہ لمن حمدہ" کہتے ہوئے بالکل سیدھے کھڑے ہوں اور "ربنا ولک الحمد" کہیں۔',
          en: 'Bow with back straight and hands gripping knees, saying "Subhana Rabbiyal-Azim" thrice. Rise completely upright saying "Sami’Allahu liman hamidah" and "Rabbana wa lakal-hamd".',
        },
        arabicDuaOrPhrase: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
      },
      {
        stepNumber: 4,
        title: { ur: 'دونوں سجدے اور درمیان کا جلسہ', en: 'Two Prostrations (Sajdah) & Sitting Between' },
        detail: {
          ur: 'اللہ اکبر کہہ کر سات اعضاء (پیشانی مع ناک، دونوں ہتھیلیاں، دونوں گھٹنے اور دونوں پاؤں کی انگلیاں) زمین پر ٹیک کر سجدہ کریں اور "سبحان ربی الاعلیٰ" پڑھیں۔ درمیان میں اطمینان سے بیٹھ کر "رب اغفر لی" پڑھیں، پھر دوسرا سجدہ کریں۔',
          en: 'Prostrate on seven points (forehead/nose, palms, knees, toes) reciting "Subhana Rabbiyal-A’la" thrice. Sit calmly briefly saying "Rabbighfir li", then perform the second Sajdah.',
        },
        arabicDuaOrPhrase: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
      },
      {
        stepNumber: 5,
        title: { ur: 'تشہد، درودِ ابراہیمی، دعا اور سلام', en: 'Tashahhud, Durood Ibrahim, Dua & Tasleem' },
        detail: {
          ur: 'آخری قعدہ میں التحیات، درودِ ابراہیمی اور مسنون دعا پڑھ کر دائیں اور بائیں جانب "اَلسَّلَامُ عَلَیْکُمْ وَرَحْمَۃُ اللّٰہِ" کہہ کر سلام پھیریں۔',
          en: 'In the final sitting, recite At-Tahiyyat, Durood Ibrahim, and a prophetic supplication, then conclude by turning right and left saying "As-Salamu alaykum wa rahmatullah".',
        },
        arabicDuaOrPhrase: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
      },
    ],
    quranRefs: [
      quranRef(
        2,
        43,
        'اور نماز قائم کرو اور زکوٰۃ ادا کرو اور رکوع کرنے والوں کے ساتھ رکوع کرو۔',
        'And establish prayer and give zakah and bow with those who bow [in worship and obedience].',
        {
          ur: 'نماز کی پابندی اور باجماعت رکوع (اجتماعی نماز) کا بنیادی قرآنی حکم۔',
          en: 'Commands establishing regular prayer and bowing in congregation.',
        }
      ),
      quranRef(
        4,
        103,
        'بیشک نماز مومنوں پر مقررہ وقت کے حساب سے فرض کی گئی ہے۔',
        'Indeed, prayer has been decreed upon the believers a decree of specified times.',
        {
          ur: 'واضح کرتا ہے کہ نماز کے اوقات متعین ہیں اور وقت پر ادائیگی فرض ہے۔',
          en: 'Proves that each daily prayer has a divinely fixed time window.',
        }
      ),
      quranRef(
        29,
        45,
        'اور نماز قائم کرو، بیشک نماز بے حیائی اور برے کاموں سے روکتی ہے۔',
        'And establish prayer. Indeed, prayer prohibits immorality and wrongdoing.',
        {
          ur: 'نماز کا اخلاقی اور روحانی مقصد بیان کرتی ہے۔',
          en: 'Highlights the moral and spiritual protection produced by sincere prayer.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-757', {
        ur: 'اس حدیث میں نبی ﷺ نے فرمایا کہ جب تک ہر رکن (قیام، رکوع، قومہ، سجدہ، جلسہ) میں پورا اطمینان نہ ہو، نماز ادا نہیں ہوتی۔',
        en: 'Teaches that serenity and stillness (Tumaninah) in every posture is indispensable for prayer validity.',
      }),
      hadithRef('bukhari-8', {
        ur: 'نبی ﷺ نے فرمایا کہ اسلام کی بنیاد پانچ چیزوں پر ہے جن میں کلمہ شہادت کے بعد سب سے پہلے اقامتِ صلوٰۃ ہے۔',
        en: 'Establishes Salah as the second foundational pillar of Islam immediately after the Shahadah.',
      }),
    ],
    faqs: [
      {
        id: 'namaz-q1',
        question: { ur: 'امام کے پیچھے مقتدی کو سورۃ الفاتحہ پڑھنی چاہیے یا خاموش رہنا چاہیے؟', en: 'Should a follower behind an Imam recite Surah Al-Fatihah?' },
        answer: {
          ur: 'یہ فقہِ اسلامی کا مشہور اور معتبر اختلافی مسئلہ ہے: امام شافعیؒ و دیگر محدثین صحیح بخاری (۷۵۶) "لا صلاۃ لمن لم یقرأ بفاتحۃ الکتاب" کی بنیاد پر ہر نماز میں فاتحہ ضروری قرار دیتے ہیں، جبکہ امام ابو حنیفہؒ سورۃ الاعراف (۷:۲۰۴) اور صحیح مسلم (۴۰۴) کی بنا پر امام کی قراءت کو مقتدی کے لیے کافی سمجھتے ہیں (اور امام مالکؒ و امام احمدؒ سری نمازوں میں پڑھنے اور جہری میں سننے کے قائل ہیں)۔ لہٰذا اپنے معتبر فقہی منہج پر عمل کریں اور کسی پر فتوے بازی نہ کریں۔',
          en: 'This is a classic, respected scholarly difference: Shafi’i jurists require Al-Fatihah in all prayers (Bukhari 756), Hanafi jurists hold that listening attentively to the Imam suffices (Quran 7:204, Muslim 404), and Maliki/Hanbali jurists distinguish silent vs audible prayers. Respect all recognized positions.',
        },
        reference: 'Sahih al-Bukhari 756; Sahih Muslim 404; Quran 7:204',
      },
      {
        id: 'namaz-q2',
        question: { ur: 'نماز میں ہاتھ ناف کے نیچے باندھیں یا سینے پر، اور آمین آہستہ کہیں یا بلند؟', en: 'Should hands be folded below the navel or on the chest, and Ameen said softly or aloud?' },
        answer: {
          ur: 'یہ تمام امور نماز کے مستحب اور سنت آداب میں سے ہیں جن میں صحابہ و ائمہ کے ہاں مختلف معتبر روایات پائی جاتی ہیں؛ ان کی وجہ سے کسی کی نماز فاسد نہیں ہوتی۔ اصل فرض خشوع و خضوع، اطمینان سے رکوع و سجود اور صحیح قراءت ہے۔',
          en: 'Hand placement, audible vs silent Ameen, and raising hands (Raf’ul Yadain) before/after Ruku are matters of legitimate scholarly variation in Sunnah form—none of them invalidate Salah. Prioritize calmness, focus, and valid pillars.',
        },
        reference: 'Recognized Sunni jurisprudential consensus on non-invalidating Sunnah variations',
      },
      {
        id: 'namaz-q3',
        question: { ur: 'پانچوں نمازوں کی فرض، سنتِ مؤکدہ اور وتر رکعتیں کتنی ہیں؟', en: 'What is the rakat count for each of the five daily prayers?' },
        answer: {
          ur: 'فجر: ۲ سنتِ مؤکدہ + ۲ فرض۔ ظہر: ۴ سنت + ۴ فرض + ۲ سنت۔ عصر: ۴ فرض (اور قبل از فرض ۴ سنتِ غیر مؤکدہ مستحب)۔ مغرب: ۳ فرض + ۲ سنت۔ عشاء: ۴ فرض + ۲ سنت + ۱ یا ۳ وتر (صحیح مسلم ۷۲۸ میں نبی ﷺ کی ۱۲ رکعت سننِ رواتب کا ذکر ہے)۔',
          en: 'Fajr: 2 Sunnah + 2 Fard. Zuhr: 4 Sunnah + 4 Fard + 2 Sunnah. Asr: 4 Fard. Maghrib: 3 Fard + 2 Sunnah. Isha: 4 Fard + 2 Sunnah + Witr (1 or 3 rakats). Twelve daily Sunnah Muakkadah rakats carry immense reward (Sahih Muslim 728).',
        },
        reference: 'Sahih Muslim 728',
      },
      {
        id: 'namaz-q4',
        question: { ur: 'نماز کے دوران آنکھیں بند کرنا کیسا ہے؟', en: 'Is closing the eyes during Salah permissible?' },
        answer: {
          ur: 'عام حالت میں آنکھیں کھلی رکھ کر سجدے کی جگہ دیکھنا مسنون ہے۔ البتہ اگر سامنے کوئی توجہ بٹانے والی چیز ہو اور آنکھیں بند کرنے سے خشوع بہتر ہوتا ہو تو بوقتِ ضرورت گنجائش ہے۔',
          en: 'Keeping the eyes open and looking toward the spot of Sajdah is Sunnah; closing them occasionally to block heavy distraction is tolerated without making it a habit.',
        },
        reference: 'Zad al-Ma’ad — Prophetic practice',
      },
      {
        id: 'namaz-q5',
        question: { ur: 'ممنوع اوقاتِ نماز کون سے ہیں؟', en: 'What are the prohibited times for offering voluntary prayers?' },
        answer: {
          ur: 'تین اوقات میں نفلی نماز منع ہے: (۱) عین طلوعِ آفتاب کے وقت جب تک سورج ایک نیزے کے برابر بلند نہ ہو جائے (تقریباً ۱۵ منٹ)، (۲) عین زوال یعنی ٹھیک دوپہر (تقریباً ۵ سے ۱۰ منٹ)، اور (۳) غروبِ آفتاب کے وقت جب سورج زرد ہو کر ڈوب رہا ہو۔ البتہ فرض نماز قضا ہو جائے یا فجر/عصر کی ادا نماز وقت میں یاد آئے تو وہ فوراً پڑھی جا سکتی ہے۔',
          en: 'Three times forbid general Nafl prayers (Sahih Muslim 831): during sunrise until the sun rises clearly (~15 min), at exact solar zenith (~5–10 min), and during sunset. Forgotten obligatory prayers or prayers with immediate causes (like greeting the mosque, per many scholars) remain exempt.',
        },
        reference: 'Sahih Muslim 831',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کوّے کے چونچ مارنے کی طرح تیز تیز رکوع اور سجدے کرنا۔', en: 'Rushing through Ruku and Sajdah like pecking without pausing.' },
        correction: {
          ur: 'ہر رکن میں اتنی دیر ٹھہرنا فرض ہے کہ جوڑ اپنی جگہ جم جائیں اور کم از کم ایک تسبیح اطمینان سے پڑھی جا سکے۔',
          en: 'Remain completely still at least long enough to calmly say one Tasbeeh in Ruku, Qawmah, Sajdah, and Jalsah.',
        },
        reference: 'Sahih al-Bukhari 757',
      },
      {
        mistake: { ur: 'سجدے میں کہنیوں کو کتے کی طرح زمین پر بچھا دینا یا ناک زمین سے اوپر رکھنا۔', en: 'Resting forearms flat on the floor during Sajdah or lifting the nose.' },
        correction: {
          ur: 'صحیح بخاری (۸۱۲، ۸۲۲) کے مطابق سجدے میں پیشانی اور ناک دونوں زمین پر رکھیں اور کہنیاں زمین و پہلو سے اٹھا کر رکھیں۔',
          en: 'Keep forearms lifted off the ground and ensure both forehead and nose firmly touch the floor (Bukhari 812, 822).',
        },
        reference: 'Sahih al-Bukhari 812, 822',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'مکمل تصویری و مرحلہ وار نماز گائیڈ دیکھیں', en: 'Explore the Interactive Visual Salah Guide' },
        body: {
          ur: 'تکبیر تحریمہ سے سلام تک مکمل عربی دعاؤں، اردو/انگریزی ترجمے اور وتر و جنازہ و عید کے طریقوں کے لیے النور کا "نماز سیکھیں" سیکشن بھی ضرور استعمال کریں۔',
          en: 'For interactive step navigation with verified Arabic recitations for Daily Salah, Witr, Janazah, and Eid prayers, open the Al Noor Namaz Learning Guide.',
        },
      },
    ],
    researchSources: makeResearchSources('complete practical of namaz e muhammadi', 'Complete Practical of Namaz-e-Muhammadi (Verified Sources)'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-user-heart-line', label: { ur: 'مکمل نماز گائیڈ کھولیں', en: 'Open Interactive Namaz Guide' } },
      { to: '/tools/prayer', icon: 'ri-time-line', label: { ur: 'نماز کے اوقات دیکھیں', en: 'View Prayer Timings' } },
    ],
    lastVerified: '2026-12-15',
  },

  // 5. SAJDA-E-SAHW
  {
    id: 'sajda-e-sahw-ke-masail',
    categoryId: 'namaz',
    subcategoryId: 'namaz-mistakes',
    title: {
      ur: 'سجدہ سہو کب اور کیسے کیا جائے؟ (نماز میں بھول چوک کے مکمل احکام)',
      en: 'Sajda-e-Sahw: Correcting Mistakes & Doubts in Prayer',
    },
    shortSubtitle: {
      ur: 'رکعت، رکوع، سجدہ، قراءت یا تشہد بھول جانا، شک و وسوسے اور سلام سے پہلے یا بعد سجدہ سہو',
      en: 'Forgetting a rakat, sitting or pillar, handling rakat doubts & Imam mistakes',
    },
    briefIntro: {
      ur: 'انسان بھول چوک کا پتلا ہے، اور نماز کے دوران کبھی رکعت کی تعداد میں شک ہو جاتا ہے یا کوئی واجب رہ جاتا ہے۔ اللہ تعالیٰ نے اپنے بندوں کی آسانی کے لیے دو سجدوں (سجدہ سہو) کے ذریعے نماز کی کمی بیشی پوری کرنے کا خوبصورت نظام مقرر فرمایا ہے۔ اس مضمون میں صحیح احادیث کی روشنی میں سجدہ سہو کی تمام عملی صورتیں سکھائی گئی ہیں۔',
      en: 'Human forgetfulness naturally occurs even in Salah. Through divine mercy, Allah prescribed Sajda-e-Sahw (two extra prostrations of forgetfulness) to repair unintentional additions, omissions, or doubts without restarting the entire prayer. This article details every common scenario from authentic Hadith.',
    },
    explanationSections: [
      {
        id: 'sahw-three-causes',
        heading: { ur: 'سجدہ سہو کن تین وجوہات سے لازم ہوتا ہے؟', en: 'The Three Causes of Sajda-e-Sahw' },
        body: {
          ur: 'سجدہ سہو صرف بھول چوک سے پیش آنے والی غلطی پر ہوتا ہے (جان بوجھ کر فرض چھوڑ دینے سے نماز ٹوٹ جاتی ہے اور سجدہ سہو سے پوری نہیں ہوتی)۔ تین بنیادی حالات درج ذیل ہیں:',
          en: 'Sajda-e-Sahw remedies unintentional errors only (deliberately skipping a pillar invalidates prayer). It applies across three broad categories:',
        },
        bullets: [
          {
            ur: '۱۔ زیادتی (اضافہ): بھول کر ایک رکوع، سجدہ یا پانچویں رکعت کے لیے کھڑے ہو جانا—یاد آتے ہی فوراً بیٹھ جائیں اور آخر میں سجدہ سہو کریں۔',
            en: '1. Addition: Unintentionally standing for a fifth rakat or adding an extra bow/prostration—return immediately upon realizing and perform Sajda-e-Sahw.',
          },
          {
            ur: '۲۔ کمی (رہ جانا): دو رکعت کے بعد درمیانی تشہد (قعدہ اولیٰ) بھول کر سیدھا کھڑے ہو جانا۔ اگر مکمل سیدھا کھڑے ہو گئے تو واپس نہ بیٹھیں بلکہ آخر میں سجدہ سہو کریں؛ اور اگر کوئی بنیادی رکن (مثلاً رکوع یا سجدہ) رہ گیا تو وہ رکعت پوری کر کے سجدہ سہو کریں۔',
            en: '2. Omission: Skipping the first sitting (Tashahhud) and standing upright—continue without sitting back down and do Sajda-e-Sahw. If a major pillar like Sajdah was missed, make up the rakat then do Sajda-e-Sahw.',
          },
          {
            ur: '۳۔ رکعتوں کی تعداد میں شک: اگر یقینی اندازہ نہ ہو کہ ۳ رکعتیں ہوئیں یا ۴، تو کم عدد (یعنی ۳) پر بنیاد رکھ کر ۱ مزید رکعت پڑھیں اور آخر میں سجدہ سہو کریں (صحیح مسلم ۵۷۱)۔',
            en: '3. Doubt: When truly unsure between 3 or 4 rakats, build upon the lesser (certain) number (3), complete the 4th, and offer Sajda-e-Sahw before Tasleem (Sahih Muslim 571).',
          },
        ],
      },
      {
        id: 'sahw-before-after-salam',
        heading: { ur: 'سجدہ سہو سلام سے پہلے یا بعد میں؟', en: 'Before or After the Final Tasleem?' },
        body: {
          ur: 'احادیثِ صحیحہ میں دونوں طریقے نبی اکرم ﷺ سے ثابت ہیں: عموماً کمی یا شک کی صورت میں آخری تشہد و درود کے بعد سلام پھیرنے سے پہلے دو سجدے کر کے سلام پھیریں (صحیح بخاری ۱۲۲۴)، اور زیادتی (یا بھول کر جلدی سلام پھیر دینے) کی صورت میں سلام پھیرنے کے بعد دو سجدے کر کے دوبارہ سلام پھیریں (صحیح بخاری ۱۲۲۹)۔ البتہ فقہِ حنفی میں عام طور پر تشہد کے بعد ایک طرف سلام پھیر کر دو سجدے، پھر دوبارہ تشہد و درود و سلام کا طریقہ رائج ہے—چونکہ احادیث میں وسعت موجود ہے، ہر مسنون طریقے سے سجدہ سہو ادا ہو جاتا ہے۔',
          en: 'Authentic Hadiths record both placements: generally before Tasleem when an act is omitted or doubted (Bukhari 1224), and after Tasleem when something was added or Tasleem was spoken prematurely (Bukhari 1229). Hanafi methodology performs one Tasleem to the right, two prostrations, then repeats Tashahhud, Durood, and full Tasleem. All recognized methods remain valid.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'غلطی یا شک پر فوراً صحیح عمل کی اصلاح', en: 'Determine & Correct the Error Immediately' },
        detail: {
          ur: 'اگر درمیانی تشہد بھول کر پورا کھڑے ہو جائیں تو واپس نہ بیٹھیں۔ اگر پانچویں رکعت کے لیے کھڑے ہوئے تو فوراً بیٹھ جائیں۔ اگر تعداد میں شک ہو اور دل کسی طرف مائل نہ ہو تو کم عدد یقینی مانیں۔',
          en: 'Do not sit back once fully upright if you skipped the middle Tashahhud; sit immediately if you stood for a fifth rakat; assume the lower count if unsure.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'آخری قعدہ میں تشہد و درود مکمل کرنا', en: 'Complete Final Sitting (Tashahhud & Durood)' },
        detail: {
          ur: 'آخری رکعت میں التحیات، درودِ ابراہیمی اور دعا معمول کے مطابق پڑھیں۔',
          en: 'Recite At-Tahiyyat, Durood Ibrahim, and closing Dua normally in the final sitting.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'دو سجدہ سہو اور سلام', en: 'Perform Two Prostrations & Final Tasleem' },
        detail: {
          ur: 'سنت کے مطابق سلام سے پہلے (یا زیادتی/فقہی طریقے کے مطابق سلام کے بعد) اللہ اکبر کہہ کر عام سجدوں کی طرح دو سجدے "سبحان ربی الاعلیٰ" کے ساتھ کریں اور پھر دائیں بائیں سلام پھیر دیں۔',
          en: 'Say Allahu Akbar, perform two prostrations calmly reciting "Subhana Rabbiyal-A’la", sit briefly between them, then conclude with Tasleem to the right and left.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        286,
        'اے ہمارے رب! اگر ہم بھول جائیں یا ہم سے غلطی ہو جائے تو ہماری پکڑ نہ فرمانا۔',
        'Our Lord, do not impose blame upon us if we have forgotten or erred.',
        {
          ur: 'قرآنِ مجید کا بنیادی اصول کہ اللہ تعالیٰ بھول چوک کو معاف فرماتا اور بندوں کو آسانی عطا فرماتا ہے۔',
          en: 'Quranic principle establishing Allah’s mercy regarding unintentional forgetfulness.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1224', {
        ur: 'عبداللہ بن بحینہؓ کی حدیث کہ نبی ﷺ دو رکعت کے بعد درمیانی تشہد بھول کر کھڑے ہو گئے تو واپس نہ بیٹھے اور سلام سے پہلے دو سجدے (سجدہ سہو) کیے۔',
        en: 'Demonstrates that when the Prophet ﷺ stood up forgetting the middle sitting, he did not return to sit and instead made two prostrations before Tasleem.',
      }),
      hadithRef('muslim-sujud-sahw', {
        ur: 'ابو سعید خدریؓ کی حدیث کہ رکعتوں میں شک ہو تو شک چھوڑ کر یقینی کم عدد پر بنا رکھیں اور سلام سے پہلے دو سجدے کر لیں۔',
        en: 'Prescribes building upon certainty (the lesser number) when doubting rakat counts, followed by two prostrations.',
      }),
    ],
    faqs: [
      {
        id: 'sahw-q1',
        question: { ur: 'اگر مقتدی امام کے پیچھے خود کوئی دعا یا تسبیح بھول جائے تو کیا سجدہ سہو کرے؟', en: 'Should a follower do Sajda-e-Sahw for a personal mistake behind the Imam?' },
        answer: {
          ur: 'نہیں! جماعت کی نماز میں اگر مقتدی کی اپنی کوئی غلطی ہو جائے (اور وہ پورا رکن نہ چھوڑے) تو مقتدی پر سجدہ سہو نہیں؛ امام کا عمل اس کی طرف سے کافی ہے۔ البتہ اگر امام سجدہ سہو کرے تو مقتدی کو امام کی پیروی میں سجدہ سہو کرنا لازم ہے، خواہ وہ بعد میں آیا ہو۔',
          en: 'No. Behind an Imam, an individual follower does not perform independent Sajda-e-Sahw; however, if the Imam performs Sajda-e-Sahw, every follower (even latecomers) must follow him.',
        },
        reference: 'Sahih al-Bukhari (Imam is appointed to be followed); classical consensus',
      },
      {
        id: 'sahw-q2',
        question: { ur: 'کیا امام کے غلطی کرنے پر مقتدی "سبحان اللہ" کہہ کر متنبہ کر سکتا ہے؟', en: 'How should followers alert the Imam if he makes a mistake?' },
        answer: {
          ur: 'جی ہاں! صحیح بخاری (۶۸۴) کے مطابق امام رکعت کی تعداد بھولے یا غلطی کرے تو مرد بلند آواز سے "سبحان اللہ" کہیں اور خواتین ایک ہاتھ دوسرے ہاتھ کی پشت پر مار کر متنبہ کریں؛ اگر امام قراءت میں اٹک جائے تو لقمہ دینا (صحیح آیت بتانا) بھی درست ہے۔',
          en: 'Yes. Men alert the Imam by saying "SubhanAllah" aloud, and women tap one hand gently (Bukhari 684). If the Imam forgets a verse during recitation, prompting the next words is permitted.',
        },
        reference: 'Sahih al-Bukhari 684',
      },
      {
        id: 'sahw-q3',
        question: { ur: 'اگر رکوع میں سورۃ الفاتحہ کے بعد سورت پڑھنا بھول جائیں تو کیا حکم ہے؟', en: 'What if I forget to recite an additional Surah after Al-Fatihah?' },
        answer: {
          ur: 'صحیح احادیث کے مطابق نماز کا فرض رکن سورۃ الفاتحہ ہے؛ اگر کسی نے پہلی دو رکعتوں میں صرف فاتحہ پڑھی تو جمہور کے نزدیک نماز درست ہے اور سجدہ سہو کی ضرورت نہیں، جبکہ فقہِ حنفی میں چونکہ فرض کی پہلی دو رکعتوں میں سورت ملانا واجب ہے، اس لیے اس کے ترک پر سجدہ سہو کیا جاتا ہے۔',
          en: 'Al-Fatihah is the obligatory pillar. Under majority Sunni rulings, forgetting the extra Surah requires no Sajda-e-Sahw, whereas Hanafi fiqh considers adding a Surah in the first two Fard rakats Wajib and prescribes Sajda-e-Sahw if omitted.',
        },
        reference: 'Comparative Sunni fiqh of Wajibat vs Arkan',
      },
      {
        id: 'sahw-q4',
        question: { ur: 'اگر کسی کو نماز میں مسلسل شک اور وسوسے کا مرض ہو تو کیا بار بار سجدہ سہو کرے؟', en: 'What if someone suffers from constant chronic doubt (Waswasah) every prayer?' },
        answer: {
          ur: 'جسے کثرتِ شک و وسوسہ کا عارضہ ہو اسے حکم ہے کہ وسوسے پر بالکل توجہ نہ دے، اپنی زیادہ غالب گمان والی تعداد پر نماز مکمل کرے اور ہر بار سجدہ سہو میں نہ الجھے تاکہ شیطانی وسوسے کا دروازہ بند ہو۔',
          en: 'A person plagued by frequent obsessive doubts must ignore them, lean on their most likely count or ignore unfounded whispers, and break the cycle rather than endlessly repeating or doing Sajda-e-Sahw.',
        },
        reference: 'Prophetic guidance on rejecting Waswasah',
      },
      {
        id: 'sahw-q5',
        question: { ur: 'سجدہ سہو میں کیا تسبیح پڑھی جائے؟', en: 'What is recited inside Sajda-e-Sahw itself?' },
        answer: {
          ur: 'سجدہ سہو میں بھی وہی عام سجدے کی تسبیح "سبحان ربی الاعلیٰ" پڑھی جاتی ہے۔ اس کے لیے کوئی الگ مخصوص دعا ثابت نہیں۔',
          en: 'Recite the same regular prostration Tasbeeh: "Subhana Rabbiyal-A’la." No distinct formula is established specifically for Sajda-e-Sahw.',
        },
        reference: 'Consistent Sunnah form of Sajdah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'درمیانی تشہد بھول کر پورا کھڑا ہو جانے کے بعد واپس بیٹھ جانا۔', en: 'Sitting back down after having stood completely upright in the third rakat.' },
        correction: {
          ur: 'جب پورا کھڑا ہو جائے تو ہرگز واپس نہ بیٹھے بلکہ نماز جاری رکھ کر آخر میں سجدہ سہو کرے (صحیح بخاری ۱۲۲۴)۔',
          en: 'Once fully standing upright, do not sit back down—finish the prayer and perform Sajda-e-Sahw at the end.',
        },
        reference: 'Sahih al-Bukhari 1224',
      },
      {
        mistake: { ur: 'ایک چھوٹی سی بھول پر پوری نماز توڑ کر نئے سرے سے پڑھنا۔', en: 'Breaking the whole prayer and starting over upon any minor error.' },
        correction: {
          ur: 'بلا وجہ نماز توڑنا جائز نہیں؛ سجدہ سہو اسی لیے رکھا گیا ہے تاکہ نماز مکمل ہو جائے۔',
          en: 'Do not terminate a valid prayer unnecessarily—use Sajda-e-Sahw as taught by the Prophet ﷺ.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سلام سے پہلے یا بعد کے طریقے میں وسعت', en: 'Flexibility Between Before-Tasleem and After-Tasleem Positions' },
        body: {
          ur: 'احادیث میں سلام سے پہلے اور بعد دونوں صورتیں وارد ہوئی ہیں؛ حنفی طریقے میں دائیں طرف ایک سلام پھیر کر سجدہ سہو اور پھر التحیات و درود پڑھا جاتا ہے، جبکہ دیگر ائمہ تشہد و درود کے بعد سلام سے پہلے یا بعد سجدے کرتے ہیں۔ دونوں میں سے کسی کو غلط نہ سمجھیں۔',
          en: 'Both before-Tasleem and after-Tasleem methods are authentically recorded in Hadith and practiced across Sunni schools.',
        },
      },
    ],
    researchSources: makeResearchSources('sajda e sahw ka sahih tareeqa', 'Sajda-e-Sahw ke Ahkam aur Tareeqa (Verified Sources)'),
    lastVerified: '2026-12-15',
  },

  // 6. JUMU'AH & JAMAAT
  {
    id: 'namaz-e-juma-aur-jamaat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'باجماعت نماز، جمعہ، امامت اور صف بندی کے مکمل احکام',
      en: 'Jumu’ah, Congregational Prayer, Imamat & Straightening Rows',
    },
    shortSubtitle: {
      ur: 'جماعت کی فضیلت، صفیں سیدھی کرنا، مسبوق کی نماز، جمعہ کی فرضیت اور خطبہ جمعہ کے آداب',
      en: 'Virtue of congregation, row alignment, catching up late (Masbooq) & Friday Khutbah etiquette',
    },
    briefIntro: {
      ur: 'باجماعت نماز مسلمانوں کے اتحاد، مساوات اور تقویٰ کا عملی مظہر ہے اور تنہا نماز سے ۲۷ درجے افضل ہے۔ ہفتے کا بہترین دن جمعہ ہے جس کی فرضیت قرآنِ مجید میں نازل ہوئی۔ اس مضمون میں جماعت کے قوانین، صف بندی، دیر سے شامل ہونے والے (مسبوق) کا طریقہ اور جمعہ کے فرائض و مسنون آداب بیان کیے گئے ہیں۔',
      en: 'Congregational prayer embodies Muslim unity and carries twenty-seven times the reward of praying alone, while Jumu’ah is the crown of the week mandated in Surah Al-Jumu’ah. This guide covers Jamaat rules, straightening rows, how latecomers (Masbooq) complete missed rakats, and Friday Khutbah etiquette.',
    },
    explanationSections: [
      {
        id: 'jamaat-rows-latecomer',
        heading: { ur: 'صف بندی کے آداب اور مسبوق (دیر سے آنے والے) کا طریقہ', en: 'Straightening Rows & How Latecomers (Masbooq) Complete Prayer' },
        body: {
          ur: 'نبی اکرم ﷺ ہر نماز سے پہلے صفیں سیدھی کرنے کا تاکیدی حکم دیتے تھے۔ اگر کوئی شخص جماعت میں تاخیر سے پہنچے تو وہ دوڑ کر نہ آئے بلکہ وقار و سکون کے ساتھ چل کر امام جس حالت میں بھی ہو (قیام، رکوع یا سجدہ) تکبیرِ تحریمہ کہہ کر شامل ہو جائے۔',
          en: 'The Prophet ﷺ emphasized straightening rows shoulder-to-shoulder as part of prayer perfection. Anyone arriving late should walk calmly (never running) and immediately join whatever posture the Imam is currently in after saying Takbeer-e-Tahreemah.',
        },
        bullets: [
          {
            ur: 'اگر مقتدی امام کو رکوع میں پا لے (رکوع کے اٹھنے سے پہلے رکوع میں شامل ہو جائے) تو جمہور و صحیح احادیث کے مطابق وہ پوری رکعت شمار ہو جاتی ہے۔',
            en: 'Catching the Imam calmly in Ruku before he rises counts as catching that full rakat according to the four Sunni schools.',
          },
          {
            ur: 'اگر مقتدی امام کے رکوع سے اٹھنے کے بعد یا سجدے میں شامل ہو تو ثوابِ جماعت میں شامل ہونے کے لیے بیٹھ جائے، مگر وہ رکعت گنی نہیں جائے گی؛ امام کے سلام پھیرنے کے بعد کھڑے ہو کر اپنی باقی رکعتیں مکمل کرے۔',
            en: 'If joining after Ruku (e.g., in Sajdah or sitting), wait for the Imam’s final Tasleem, then stand up calmly and complete the missed rakats.',
          },
        ],
      },
      {
        id: 'jumuah-etiquette',
        heading: { ur: 'نمازِ جمعہ کی فرضیت اور خطبہ جمعہ کے آداب', en: 'Obligation of Jumu’ah & Friday Khutbah Etiquette' },
        body: {
          ur: 'عاقل، بالغ، مقیم اور صحت مند مرد پر جمعہ فرض ہے، اور جمعہ کی اذان ہوتے ہی کاروبار و خرید و فروخت ترک کر کے مسجد کی طرف آنا لازم ہے۔ خواتین، مسافر اور بیمار پر جمعہ فرض نہیں، تاہم اگر وہ مسجد میں جمعہ پڑھ لیں تو ظہر ساقط ہو جاتی ہے۔',
          en: 'Jumu’ah is obligatory on free, sane, adult resident healthy men; once the Adhan is called, trade must stop and believers hasten to remembrance of Allah. Women, travelers, and the ill are exempt (praying Zuhr instead), though their Jumu’ah counts if they attend.',
        },
        bullets: [
          {
            ur: 'خطبہ جمعہ کے دوران بالکل خاموش رہ کر توجہ سے خطبہ سننا واجب ہے؛ اس دوران بات چیت کرنا یا کسی کو "چپ رہو" کہنا بھی لغو ہے (صحیح بخاری ۹۳۴)۔',
            en: 'Listen in complete silence during the Khutbah; even telling someone to "be quiet" forfeits the Jumu’ah reward (Bukhari 934).',
          },
          {
            ur: 'غسل، مسواک، صاف کپڑے، خوشبو اور اول وقت میں مسجد پہنچنا جمعہ کی خاص سنتیں ہیں۔',
            en: 'Taking a bath (Ghusl), using Miswak, wearing clean clothes, applying scent, and arriving early are emphasized Friday Sunnahs.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'جمعہ کے دن غسل اور وقت سے پہلے تیاری', en: 'Friday Bath & Early Departure' },
        detail: {
          ur: 'جمعہ کے دن غسل کریں، صاف لباس پہنیں، خوشبو لگائیں اور کاروباری مصروفیات سمیٹ کر خطبے سے پہلے مسجد پہنچیں۔',
          en: 'Bathe, put on clean attire and perfume, and head to the mosque calmly before the Khutbah begins.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'تحیۃ المسجد اور سنتیں', en: 'Two Rakats Greeting the Mosque' },
        detail: {
          ur: 'مسجد میں داخل ہو کر بیٹھنے سے پہلے ہلکی دو رکعتیں تحیۃ المسجد ادا کریں—حتیٰ کہ خطبہ جاری ہو تب بھی مختصر دو رکعت پڑھ کر بیٹھنے کا حکم صحیح مسلم (۸۷۵) میں آیا ہے۔',
          en: 'Pray two brief rakats of Tahiyyatul Masjid before sitting, even if the Khutbah has started (Sahih Muslim 875; Hanafi practice pauses if Imam is preaching—respect local mosque adab calmly).',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'خطبہ سننا اور دو رکعت فرض ادا کرنا', en: 'Listen Silently & Pray Two Fard Rakats' },
        detail: {
          ur: 'خطبہ توجہ سے سنیں، موبائل سائلنٹ رکھیں، پھر صفیں سیدھی کر کے امام کے ساتھ دو رکعت فرضِ جمعہ ادا کریں۔',
          en: 'Silence mobile phones, listen attentively to both Khutbahs, straighten rows, and offer two Fard rakats behind the Imam.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        62,
        9,
        'اے ایمان والو! جب جمعہ کے دن نماز کے لیے پکارا جائے تو اللہ کے ذکر کی طرف دوڑو اور خرید و فروخت چھوڑ دو؛ یہی تمہارے لیے بہتر ہے اگر تم جانتے ہو۔',
        'O you who have believed, when [the adhan] is called for the prayer on the day of Jumu’ah, then proceed to the remembrance of Allah and leave trade. That is better for you, if you only knew.',
        {
          ur: 'نمازِ جمعہ کی فرضیت اور خطبہ/اذان کے وقت کاروباری لین دین بند کرنے کا قطعی قرآنی حکم۔',
          en: 'Direct Quranic command establishing Friday prayer and halting commerce at the call.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-644', {
        ur: 'تنہا نماز کے مقابلے میں باجماعت نماز کے ۲۵ تا ۲۷ درجے زیادہ ثواب کی صریح دلیل۔',
        en: 'Demonstrates that prayer in congregation excels individual prayer by twenty-five to twenty-seven degrees.',
      }),
      hadithRef('bukhari-877', {
        ur: 'ہر بالغ مسلمان کے لیے جمعہ کے دن غسل کرنے کی تاکید اور اہمیت۔',
        en: 'Emphasizes taking a bath on Friday as a vital Sunnah for every Muslim attending Jumu’ah.',
      }),
      hadithRef('bukhari-723', {
        ur: 'نبی ﷺ نے فرمایا: صفیں سیدھی کرو، کیونکہ صفوں کو سیدھا کرنا نماز کے کامل و درست ہونے کا حصہ ہے۔',
        en: 'Commands straightening congregational rows as essential for prayer perfection.',
      }),
    ],
    faqs: [
      {
        id: 'juma-q1',
        question: { ur: 'اگر کسی کا جمعہ چھوٹ جائے یا جماعت نہ ملے تو کیا کرے؟', en: 'What if someone misses the Jumu’ah prayer?' },
        answer: {
          ur: 'اگر امام کے ساتھ دوسری رکعت کا رکوع بھی مل جائے تو جمعہ مل گیا، باقی ایک رکعت کھڑے ہو کر پوری کر لے۔ اگر اس کے بعد پہنچے یا جمعہ نکل جائے تو ظہر کی چار رکعتیں ادا کرے، کیونکہ جمعہ تنہا نہیں پڑھا جا سکتا۔',
          en: 'If you catch at least one full rakat (from Ruku of the second rakat) with the Imam, complete the second rakat for Jumu’ah. If completely missed, pray four rakats of Zuhr instead.',
        },
        reference: 'Sunan an-Nasa’i 1425; scholarly agreement',
      },
      {
        id: 'juma-q2',
        question: { ur: 'جمعہ کے فرض کے بعد کتنی سنتیں پڑھنا مسنون ہے؟', en: 'How many Sunnah rakats follow Jumu’ah prayer?' },
        answer: {
          ur: 'صحیح مسلم (۸۸۱) کے مطابق جمعہ کے بعد مسجد میں چار رکعتیں، اور گھر واپس آ کر دو رکعتیں سنت ثابت ہیں (بعض صحابہؓ و فقہاء ۴+۲ یعنی چھ رکعتیں پڑھتے تھے)۔',
          en: 'Sahih Muslim 881 reports the Prophet ﷺ encouraging 4 rakats after Jumu’ah (in the mosque) while praying 2 rakats when returning home; both 2 and 4 (or 4+2) are authentically practiced.',
        },
        reference: 'Sahih Muslim 881',
      },
      {
        id: 'juma-q3',
        question: { ur: 'اقامت ہو جانے کے بعد کیا سنتیں شروع کرنا جائز ہے؟', en: 'Can I start Sunnah prayers after the Iqamah is called?' },
        answer: {
          ur: 'نہیں! صحیح مسلم (۷۱۰) میں واضح حدیث ہے: "جب نماز کی اقامت کہی جائے تو فرض نماز کے سوا کوئی نماز نہیں۔" فوراً جماعت میں شامل ہو جائیں۔',
          en: 'No. Sahih Muslim 710 explicitly forbids beginning any Sunnah once Iqamah starts: "When the prayer commences, there is no prayer except the prescribed one."',
        },
        reference: 'Sahih Muslim 710',
      },
      {
        id: 'juma-q4',
        question: { ur: 'دوسرے شہر یا سفر میں مسافر پر جمعہ کا کیا حکم ہے؟', en: 'Must a traveler attend Jumu’ah?' },
        answer: {
          ur: 'مسافر پر جمعہ فرض نہیں؛ وہ چاہے تو قصر ظہر (دو رکعت) پڑھ لے یا مسجد جا کر جمعہ کی جماعت میں شامل ہو جائے (جس سے ظہر ادا ہو جائے گی)۔',
          en: 'Jumu’ah is not obligatory on a traveler; they may pray two-rakat Qasr Zuhr or attend Jumu’ah at a local mosque.',
        },
        reference: 'Concession of travel in Shariah',
      },
      {
        id: 'juma-q5',
        question: { ur: 'کمسن بچوں کو مسجد لے جانا اور ان کا صف میں کھڑا ہونا کیسا ہے؟', en: 'Should young children be brought to the mosque, and where do they stand?' },
        answer: {
          ur: 'سمجھدار بچوں کو ادب سکھا کر مسجد لانا نبی ﷺ کی سنت ہے، انہیں مسجد سے بھگانا نہیں چاہیے۔ البتہ بالکل چھوٹے روتے بچوں کی وجہ سے نمازیوں کا خشوع متاثر نہ ہو، اور بالغ افراد اگلی صفوں میں کھڑے ہوں۔',
          en: 'Bringing well-behaved children to foster love for the mosque is Prophetic; gently guide them without scolding or pushing them out.',
        },
        reference: 'Prophetic example with Hasan and Husayn (RA) and Umamah (RA)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جماعت پکڑنے کے لیے مسجد میں بھاگتے دوڑتے آنا۔', en: 'Running hurriedly inside the mosque to catch a Ruku.' },
        correction: {
          ur: 'صحیح بخاری (۶۳۶) میں نبی ﷺ نے فرمایا: اقامت سنو تو سکون و وقار سے چل کر آؤ اور دوڑو نہیں۔',
          en: 'Proceed calmly and respectfully when hearing Iqamah—never run inside the mosque (Bukhari 636).',
        },
        reference: 'Sahih al-Bukhari 636',
      },
      {
        mistake: { ur: 'مسجد میں پہنچ کر لوگوں کی گردنیں پھلانگ کر آگے جانا یا خطبہ میں فون استعمال کرنا۔', en: 'Stepping over seated people’s shoulders or checking phones during the Khutbah.' },
        correction: {
          ur: 'جہاں جگہ ملے وہیں بیٹھ جائیں اور خطبے میں فون، گفتگو اور فضول حرکات مکمل ترک کر دیں۔',
          en: 'Sit wherever space is open and silence all conversation and phone scrolling during the Khutbah.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'خطبہ جاری ہونے پر تحیۃ المسجد کا مسئلہ', en: 'Greeting Prayer While the Khutbah Is Ongoing' },
        body: {
          ur: 'صحیح بخاری و مسلم میں داخل ہونے والے کو مختصر دو رکعت پڑھنے کی اجازت ملتی ہے، جبکہ فقہِ حنفی میں خطبے کے احترام میں خاموش بیٹھ جانا راجح ہے۔ ہر مسجد میں اختلاف و تنازع کے بغیر باہمی احترام برقرار رکھیں۔',
          en: 'Shafi’i/Hanbali jurists advise two brief rakats even during the Khutbah (Muslim 875), whereas Hanafi jurists ask latecomers to sit immediately to listen. Avoid disputes inside the mosque.',
        },
      },
    ],
    researchSources: makeResearchSources('jumuah aur jamaat ke masail', 'Namaz-e-Jumuah aur Jamaat ke Ahkam (Verified Sources)'),
    lastVerified: '2026-12-15',
  },
  ...TAHARAT_MORE_ARTICLES,
  ...NAMAZ_BASICS_AND_MISTAKES_ARTICLES,
  ...NAMAZ_TYPES_AND_ADDITIONAL_ARTICLES,
];
