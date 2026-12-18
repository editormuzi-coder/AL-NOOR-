import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const NAMAZ_TYPES_AND_ADDITIONAL_ARTICLES: FiqhArticle[] = [
  // 1. NAMAZ FAJR
  {
    id: 'namaz-fajr',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ فجر کا طریقہ، سنتِ فجر کی فضیلت اور سورج نکلنے پر قضا',
      en: 'Fajr Prayer: Rakats, Virtue of 2 Sunnah & Oversleeping Rulings',
    },
    shortSubtitle: {
      ur: '۲ سنتِ مؤکدہ + ۲ فرض (جہر سے قراءت)، فرشتوں کی حاضری اور طلوعِ آفتاب کے مسائل',
      en: 'Two emphasized Sunnah + Two Fard (audible Qira’at), angelic witness & sunrise qaza',
    },
    briefIntro: {
      ur: 'نمازِ فجر دن کا روحانی آغاز ہے جس کی قراءت پر رات اور دن کے فرشتے گواہ بنتے ہیں (قرآن ۱۷:۷۸)۔ نبی ﷺ نے فجر کی دو سنتوں کو دنیا و ما فیہا سے بہتر قرار دیا۔',
      en: 'Fajr opens the believer’s day with the angels of night and day bearing witness to its recitation (Qur’an 17:78), preceded by two Sunnah rakats described as better than the entire world.',
    },
    explanationSections: [
      {
        id: 'fajr-rakats-structure',
        heading: { ur: 'فجر کی رکعتیں، قراءت اور قضا کا حکم', en: 'Fajr Structure, Qira’at & Oversleeping Cases' },
        body: {
          ur: 'فجر میں کل ۴ رکعتیں ہیں: پہلے ۲ رکعت سنتِ مؤکدہ (جنہیں نبی ﷺ سفر و حضر میں کبھی نہ چھوڑتے تھے، اور انہیں مختصر پڑھنا سنت ہے)، پھر ۲ رکعت فرض (جن میں قراءت قدرے طویل و بلند آواز سے کی جاتی ہے، جیسے سورۃ الکافرون و الاخلاص یا طوالِ مفصل)۔',
          en: 'Fajr consists of 2 highly emphasized Sunnah rakats (briefly recited, never left by the Prophet ﷺ even in travel) followed by 2 Fard rakats with audible, measured Quranic recitation.',
        },
        bullets: [
          {
            ur: 'جماعت کھڑی ہو چکی ہو تو کیا کریں؟ صحیح مسلم (۷۱۰) کے مطابق اقامت کے بعد سنتیں شروع نہ کریں بلکہ فرض میں شامل ہو جائیں؛ بعد میں فجر کے فرائض کے فوراً بعد یا طلوعِ آفتاب کے ۱۵–۲۰ منٹ بعد وہ دو سنتیں قضا پڑھ سکتے ہیں (ترمذی ۴۲۲)۔',
            en: 'If Iqamah Already Started: Join the congregation immediately (Muslim 710). Afterward you may pray the 2 missed Sunnah right after Fard (per Shafi’i/Hanbali/Tirmidhi 422) or preferably 15–20 minutes after sunrise.',
          },
          {
            ur: 'آنکھ طلوعِ آفتاب کے قریب یا بعد کھلے: فوراً وضو کر کے سنتیں اور ۲ فرض قضا پڑھیں؛ اگر سورج طلوع ہو رہا ہو تو بعض فقہاء (احناف) ۱۵ منٹ صبر کر کے زوالِ مکروہ وقت کے بعد پڑھنے کا کہتے ہیں، جبکہ حدیثِ مسلم (من نام عن صلاۃ) کے ظاہر پر یاد آتے ہی پڑھ لینا بھی ثابت ہے۔',
            en: 'Waking Late After Sunrise: Perform Wudu promptly and pray the missed Fajr Fard (+ Sunnah); Hanafi caution waits ~15 minutes if the sun is actively rising above the horizon.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        17,
        78,
        'اور فجر کا قرآن (نماز) پڑھنا بھی قائم کیجیے، بیشک فجر کا قرآن فرشتوں کی حاضری کا وقت ہے۔',
        'And [establish] the Qur’an of dawn. Indeed, the recitation of dawn is ever witnessed.',
        {
          ur: 'فجر کی فرض نماز میں لمبی و پرسکون تلاوت اور فرشتوں کے اجتماع کی قرآنی فضیلت۔',
          en: 'Highlights the unique witness of angels during dawn prayer recitation.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-1688', {
        ur: 'فجر کی دو سنتیں دنیا اور جو کچھ اس میں ہے سب سے بہتر ہیں۔',
        en: 'Establishes the immense value of the 2 Sunnah rakats before Fajr.',
      }),
      hadithRef('bukhari-597', {
        ur: 'جو شخص سویا رہ جائے یا بھول جائے تو یاد آتے ہی وہ نماز ادا کرے۔',
        en: 'Direct Prophetic command for making up a missed prayer immediately upon waking.',
      }),
    ],
    faqs: [
      {
        id: 'fajr-q1',
        question: { ur: 'فجر کی نماز میں دعائے قنوتِ نازلہ روزانہ پڑھنے کا کیا حکم ہے؟', en: 'Is Qunoot recited daily in the second rakat of Fajr?' },
        answer: {
          ur: 'قنوتِ نازلہ کسی خاص مصیبت یا امت پر افتاد کے وقت عارضی طور پر تمام نمازوں خصوصاً فجر میں پڑھنا ثابت ہے (بخاری ۱۰۰۲)؛ مگر عام حالات میں روزانہ دوام کے ساتھ فجر میں قنوتِ شافعیہ کا معمول ہے جبکہ احناف و حنابلہ عام حالات میں فجر میں قنوت نہیں پڑھتے۔ اپنے مسجد و مسلک کے احترام کے ساتھ عمل کریں۔',
          en: 'Hanafi, Maliki, and Hanbali scholars reserve Fajr Qunoot for severe Muslim calamities (Qunoot al-Nazilah), whereas the Shafi’i school recites daily Qunoot in Fajr’s 2nd Ruku rise. Respect local congregation norms.',
        },
        reference: 'Sahih al-Bukhari 1002; Sunni scholarly practice',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سنتیں پڑھنے کے چکر میں امام کے ساتھ فرض کی تکبیرِ اولیٰ یا جماعت کھو دینا۔', en: 'Starting 2 Sunnah rakats inside the prayer hall while the Fard Iqamah is running.' },
        correction: {
          ur: 'صحیح مسلم ۷۱۰ کے مطابق اقامت کے بعد نئی نفل/سنت شروع نہ کریں، فوراً صف میں شامل ہو جائیں۔',
          en: 'Never start Sunnah once Iqamah starts; join Fard right away.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'فجر اور عشاء کی جماعت کا خاص اجر', en: 'Special Reward for Fajr and Isha in Congregation' },
        body: {
          ur: 'صحیح مسلم (۶۵۶) میں آیا کہ جو عشاء اور فجر باجماعت پڑھ لے وہ گویا پوری رات عبادت میں رہا—خاص طور پر مرد مساجد میں جماعت کا اہتمام کریں۔',
          en: 'Praying Isha and Fajr in congregation carries the reward of standing the entire night in worship (Sahih Muslim 656).',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e fajr ke masail', 'Fajr Prayer Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 2. NAMAZ ZUHR
  {
    id: 'namaz-zuhr',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ ظہر کے احکام، سننِ مؤکدہ اور شدید گرمی میں تاخیر کی سنت',
      en: 'Zuhr Prayer: Rakats, Sunnah Before/After & Cooling Delay (Ibrad)',
    },
    shortSubtitle: {
      ur: '۴ سنتِ مؤکدہ + ۴ فرض (سری) + ۲ یا ۴ سنت بعد، اور جمعہ سے ظہر کا تعلق',
      en: '4 Sunnah before + 4 silent Fard + 2 (or 4) after, plus extreme midday heat rule',
    },
    briefIntro: {
      ur: 'دوپہر کو سورج ڈھلنے کے بعد ظہر کی نماز کاروباری و تعلیمی مصروفیات کے درمیان اللہ کی یاد کا اہم وقفہ ہے۔ اس میں کل ۱۰ یا ۱۲ رکعتیں (۴ سنت + ۴ فرض + ۲/۴ سنت) مسنون ہیں۔',
      en: 'Arriving midway through the workday, Zuhr centers the believer back on Allah. Its silent four obligatory rakats are framed by authentic Sunnah prayers before and after.',
    },
    explanationSections: [
      {
        id: 'zuhr-rakats-heat',
        heading: { ur: 'ظہر کی رکعتیں اور قراءت کا طریقہ', en: 'Structure of Zuhr Prayer and Silent Recitation' },
        body: {
          ur: 'ظہر سے پہلے ۴ رکعت سنتِ مؤکدہ (بعض احادیث کے مطابق ۲+۲ یا ۴ ایک سلام سے)، پھر ۴ رکعت فرض آہستہ آواز (سری قراءت) سے، اور فرض کے بعد ۲ رکعت سنتِ مؤکدہ ہیں (اور ترمذی ۴۲۸، ابو داؤد ۱۲۶۹ میں فرض کے بعد کل ۴ رکعت پڑھنے کی فضیلت بھی منقول ہے)۔ شدید گرمی کے دنوں میں ظہر کو ذرا ٹھنڈا کر کے پڑھنا سنتِ نبوی ہے (بخاری ۵۳۵)۔',
          en: 'Before Zuhr Fard, 4 emphasized Sunnah rakats are prayed (either 2+2 or a continuous 4-rakat set with middle Tashahhud). Then 4 Fard rakats with silent recitation (longest in the 1st/2nd rakats, Al-Fatihah alone in 3rd/4th), followed by 2 emphasized Sunnah (with extra reward noted for adding another 2 optional rakats). During scorching summer heat, delaying Zuhr slightly until shadows lengthen (Ibrad) is Sunnah (Bukhari 535).',
        },
      },
    ],
    quranRefs: [
      quranRef(
        17,
        78,
        'آفتاب کے ڈھلنے سے رات کی تاریکی تک نماز قائم کیجیے۔',
        'Establish prayer at the decline of the sun [from its meridian] until the darkness of the night.',
        {
          ur: 'آفتابِ نصف النہار ڈھلنے (زوال) کے فوراً بعد ظہر کے آغاز کی قرآنی دلیل۔',
          en: 'Direct Quranic cue marking solar meridian decline as the start of Zuhr.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-535', {
        ur: 'شدید گرمی میں ظہر کی نماز کو قدرے ٹھنڈے وقت تک مؤخر کرنے کا نبوی حکم تاکہ نمازیوں کو مشقت نہ ہو۔',
        en: 'Authentic Sunnah concession to pray Zuhr slightly cooler during intense heat.',
      }),
      hadithRef('muslim-1388', {
        ur: 'ظہر کا وقت سورج ڈھلنے سے لے کر ہر چیز کا سایہ اس کے برابر ہونے تک ہے۔',
        en: 'Defines exact opening and closing window for Zuhr.',
      }),
    ],
    faqs: [
      {
        id: 'zuhr-q1',
        question: { ur: 'جمعہ کے دن بھی کیا ظہر پڑھنا ضروری ہے یا صرف جمعہ کافی ہے؟', en: 'On Friday, should anyone who prays Jumu’ah also pray "Ihtiyati Zuhr"?' },
        answer: {
          ur: 'ہرگز نہیں! جن پر جمعہ صحیح ہو گیا ان کا فرض نمازِ جمعہ ہی ہے—اس کے بعد مزید احتیاطی ظہر پڑھنے کا قرآن و سنت اور صحابہ میں کوئی ثبوت نہیں۔ ہاں جس کا جمعہ نکل جائے یا خواتین/مسافر جمعہ میں شریک نہ ہوں تو وہ ۴ رکعت ظہر پڑھیں۔',
          en: 'No! Whoever validly offers Jumu’ah has fulfilled the midday obligation; there is zero Sunnah basis for praying Zuhr as backup after Jumu’ah. Only those who missed Jumu’ah or stayed home pray Zuhr.',
        },
        reference: 'Quran 62:9; Sunnah of Madinah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جمعہ کے بعد بھی "احتیاطی ظہر" پڑھنا۔', en: 'Adding four extra Zuhr rakats after already praying Friday Jumu’ah.' },
        correction: {
          ur: 'جمعہ خود مستقل فرض نماز ہے؛ جمعہ ادا ہونے کے بعد صرف جمعہ کے بعد کی ۲ یا ۴ سنتیں پڑھیں۔',
          en: 'Jumu’ah stands fully as Friday’s obligatory midday prayer; offer Jumu’ah Sunnahs afterward, not another Zuhr.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'زوالِ شمس کے چند منٹ قبل کا مکروہ وقت', en: 'Avoid the Brief Zenith Moment Before Zuhr Enters' },
        body: {
          ur: 'عین دوپہر جب سورج سر کے بالکل اوپر ہو (ظہر سے تقریباً ۵ تا ۱۰ منٹ قبل)، اس مختصر وقفے میں نفل یا کوئی نماز شروع نہ کریں جب تک سورج ڈھل نہ جائے (صحیح مسلم ۸۳۱)۔',
          en: 'Wait 5–10 minutes past solar zenith until Zuhr time officially begins before praying.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e zuhr ke masail', 'Zuhr Prayer Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 3. NAMAZ ASR
  {
    id: 'namaz-asr',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ عصر کی اہمیت (صلوٰۃِ وسطیٰ)، وقت اور غروب سے قبل تاخیر کی ممانعت',
      en: 'Asr Prayer (Al-Salat al-Wusta): Virtues, Timings & Warning Against Late Delay',
    },
    shortSubtitle: {
      ur: '۴ فرض، سورج زرد ہونے سے پہلے ادائیگی کی تاکید اور مثلِ اول و ثانی کا فرق',
      en: '4 Fard, the warning of Bukhari 553/Muslim on delaying until dusk & shadow criteria',
    },
    briefIntro: {
      ur: 'قرآنِ مجید (۲:۲۳۸) میں نمازِ عصر کو بالخصوص "درمیانی نماز" (صلوٰۃِ وسطیٰ) قرار دے کر اس کی حفاظت کا تاکیدی حکم دیا گیا ہے، اور صحیح بخاری میں عصر کی نماز قضا کرنے کو اہل و مال کے ضائع ہو جانے کے مترادف بتایا گیا ہے۔',
      en: 'Special Quranic emphasis guards Asr as the "Middle Prayer" (2:238), and Sahih Hadith liken missing Asr to losing one’s entire family and wealth.',
    },
    explanationSections: [
      {
        id: 'asr-virtue-timing',
        heading: { ur: 'عصر کی رکعتیں، مستحب وقت اور زردی کا حکم', en: 'Asr Structure & Avoiding Dusk Delay' },
        body: {
          ur: 'عصر میں صرف ۴ فرض ہیں (اس سے پہلے ۲ یا ۴ غیر مؤکدہ نوافل پڑھنا جائز و باعثِ برکت ہے: "رحم اللہ امرءاً صلّى قبل العصر أربعاً" — ابو داؤد ۱۲۷۱، حسن، جبکہ فرض کے بعد مغرب تک کوئی نفل نماز نہیں پڑھی جاتی)۔ صحیح مسلم (۶۲۲) میں نبی ﷺ نے فرمایا کہ جب سورج پیلا (زرد) پڑ کر غروب کے قریب آ جائے اس وقت اٹھ کر جلدی جلدی چار ٹھونگیں مارنا منافق کی نماز ہے؛ لہٰذا وقت کے اندر اور سورج پیلا ہونے سے پہلے ہی عصر ادا کرنی چاہیے۔',
          en: 'Asr consists of 4 silent Fard rakats. Before Asr Fard, praying 4 optional Sunnah/Nafl rakats carries Prophetic supplication for mercy (Abu Dawood 1271, Hasan), whereas NO voluntary prayers are offered AFTER Asr until Maghrib. Never delay Asr without valid excuse until the sun loses brightness and turns pale orange shortly before sunset.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        238,
        'تمام نمازوں کی حفاظت کرو اور خاص طور پر درمیانی نماز (عصر) کی۔',
        'Maintain with care the [obligatory] prayers and [in particular] the middle prayer.',
        {
          ur: 'سہ پہر کی مصروفیت میں عصر کی حفاظت پر خصوصی قرآنی تاکید۔',
          en: 'Calls particular care toward guarding the afternoon prayer.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-586', {
        ur: 'نبی ﷺ نے عصر کے بعد سورج ڈوبنے تک کوئی نفلی نماز پڑھنے سے منع فرمایا۔',
        en: 'Establishes the prohibition on Nafl prayer after Asr until sunset.',
      }),
      hadithRef('muslim-1388', {
        ur: 'عصر کا وقت ظہر کے بعد شروع ہو کر سورج کے زرد ہونے (افضل وقت) اور غروب (آخری حد) تک بیان ہوا۔',
        en: 'Clarifies elective and urgent boundaries of Asr.',
      }),
    ],
    faqs: [
      {
        id: 'asr-q1',
        question: { ur: 'اگر کسی وجہ سے سورج ڈوبنے میں صرف ۵ منٹ باقی رہ جائیں اور عصر رہتی ہو تو کیا نماز مکروہ وقت کی وجہ سے چھوڑ کر قضا کر دی جائے؟', en: 'If only 5 minutes remain before sunset, should I still pray Asr now or let it become Qaza?' },
        answer: {
          ur: 'فوراً اسی وقت وضو کر کے عصر پڑھ لیں! صحیح بخاری (۵۷۹) کے مطابق اگر کوئی شخص سورج غروب ہونے سے پہلے عصر کی ایک رکعت بھی پا لے تو اس نے وقت پر عصر پا لی۔ فرض نماز کو کبھی قصداً مکروہ وقت کے نام پر قضا نہ کریں۔',
          en: 'Pray Asr IMMEDIATELY! Sahih al-Bukhari 579 teaches that whoever catches even one full rakat of Asr before sunset has caught Asr on time—never delay an obligatory prayer past sunset intentionally.',
        },
        reference: 'Sahih al-Bukhari 579',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عصر کے فرض کے بعد مسجد یا گھر میں ۲ یا ۴ نفل پڑھنا یا تحیۃ المسجد شروع کرنا۔', en: 'Offering voluntary Nafl prayers after finishing Asr Fard while waiting for Maghrib.' },
        correction: {
          ur: 'عصر پڑھنے کے بعد غروبِ آفتاب تک صرف ذکر و تلاوت و دعا کریں؛ نفلی نماز اس وقت میں ممنوع ہے (بخاری ۵۸۶)۔',
          en: 'After completing Asr Fard, focus on Adhkar, Quran, and Dua—leave Nafl prayers until Maghrib (Bukhari 586).',
        },
        reference: 'Sahih al-Bukhari 586',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'عصر اور فجر میں ملائکہ کا تبادلہ', en: 'Angelic Witness at Asr and Fajr' },
        body: {
          ur: 'صحیح بخاری (۵۵۵) کے مطابق دن اور رات کے فرشتے فجر اور عصر کی نماز میں جمع ہوتے اور اللہ کے حضور بندوں کو نماز پڑھتے چھوڑ کر رخصت ہوتے ہیں—اس لیے عصر کا وقت باجماعت پانا بہت بڑی سعادت ہے۔',
          en: 'Day and night angels gather specifically at Fajr and Asr (Bukhari 555), making punctuality deeply blessed.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e asr ke masail', 'Asr Prayer Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 4. NAMAZ MAGHRIB
  {
    id: 'namaz-maghrib',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ مغرب کے احکام، جلدی ادائیگی کی سنت اور اذان و اقامت کے درمیان دو رکعت',
      en: 'Maghrib Prayer: Hastening Prayer, Rakats & Pre-Maghrib Sunnah',
    },
    shortSubtitle: {
      ur: '۳ فرض (پہلی دو میں جہر) + ۲ سنتِ مؤکدہ، اور ستارے گتھ جانے تک تاخیر کی ممانعت',
      en: '3 Fard (first 2 audible) + 2 emphasized Sunnah & why Maghrib should never be delayed',
    },
    briefIntro: {
      ur: 'مغرب دن کی آخری اور رات کی پہلی نماز ہے، جس کا وقت مختصر ہونے کی وجہ سے نبی ﷺ نے اسے سورج غروب ہوتے ہی فوراً ادا کرنے کی خاص تاکید فرمائی ہے۔',
      en: 'Marking nightfall, Maghrib has the shortest window among the five prayers; the Prophet ﷺ emphasized praying it promptly right after sunset.',
    },
    explanationSections: [
      {
        id: 'maghrib-promptness-sunnah',
        heading: { ur: 'مغرب میں جلدی کرنے کا حکم اور رکعتوں کی ترتیب', en: 'Promptness & Rakat Sequence of Maghrib' },
        body: {
          ur: 'مغرب میں ۳ فرض (پہلی دو رکعتوں میں بلند آواز سے قراءت اور تیسری میں صرف آہستہ فاتحہ)، اس کے بعد ۲ رکعت سنتِ مؤکدہ (جنہیں گھر میں پڑھنا افضل ہے)۔ سنن ابی داؤد (۴۱۸، حسن صحیح) میں ہے کہ میری امت اس وقت تک خیر پر رہے گی جب تک مغرب کو ستارے خوب نکل آنے تک مؤخر نہ کرے۔ البتہ صحیح بخاری (۶۲۵) میں اذان اور فرض کی اقامت کے درمیان مختصر ۲ رکعت نفل پڑھنے کی اجازت اور صحابہ کا معمول بھی ثابت ہے (اگرچہ فقہِ حنفی وقت کی تنگی کے پیشِ نظر جلدی اقامت کو ترجیح دیتا ہے)۔',
          en: 'Maghrib features 3 Fard rakats (audible Qira’at in the first two; silent Al-Fatihah in the third), followed by 2 emphasized Sunnah rakats. Delaying Maghrib needlessly until deep twilight when thick stars appear contradicts Sunnah (Abu Dawood 418, Hasan Sahih). Sahih al-Bukhari (625) records Companions praying 2 brief voluntary rakats between Adhan and Iqamah, while Hanafi practice calls Iqamah promptly after a brief pause so Maghrib is not delayed.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        20,
        130,
        'اور اپنے رب کی تسبیح و حمد بیان کیجیے سورج نکلنے سے پہلے اور اس کے غروب ہونے سے پہلے اور رات کے اوقات میں۔',
        'And exalt [Allah] with praise of your Lord before the rising of the sun and before its setting and during periods of the night.',
        {
          ur: 'غروب کے بعد رات کی ابتداء میں اللہ کی حمد و نماز کا قرآنی ذکر۔',
          en: 'Frames evening and nightfall remembrance anchored at sunset.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-418', {
        ur: 'امت کے خیر پر رہنے کو مغرب میں جلدی کرنے (تاروں کے جال بچھنے تک دیر نہ کرنے) سے جوڑا گیا (حسن صحیح)۔',
        en: 'Hasan Sahih Hadith linking goodness in the Ummah to praying Maghrib promptly.',
      }),
      hadithRef('muslim-1388', {
        ur: 'مغرب کا وقت غروبِ آفتاب سے لے کر شفق (آسمان کی سرخی) غائب ہونے تک رہتا ہے۔',
        en: 'Fixes the exact duration of Maghrib until red twilight fades.',
      }),
    ],
    faqs: [
      {
        id: 'maghrib-q1',
        question: { ur: 'مغرب کی نماز کا وقت کتنی دیر رہتا ہے؟', en: 'Roughly how long does the Maghrib prayer window last?' },
        answer: {
          ur: 'غروبِ آفتاب سے لے کر مغربی افق کی سرخی (شفقِ احمر) غائب ہونے تک تقریباً ۱ گھنٹہ ۱۰ منٹ سے ۱ گھنٹہ ۲۵ منٹ (موسم کے حساب سے) وقت رہتا ہے۔ تاہم اول وقت میں پڑھ لینا ہی مسنون ہے۔',
          en: 'Depending on season and latitude, twilight lasts roughly 65–85 minutes after sunset, though praying promptly near the start is Sunnah.',
        },
        reference: 'Sahih Muslim 1388',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رمضان میں افطار کے بعد کھانے میں اس قدر لگ جانا کہ مغرب کا وقت ہی نکل جائے یا کافی تاخیر ہو جائے۔', en: 'Turning Iftar dinner into a long feast and delaying Maghrib near Isha time.' },
        correction: {
          ur: 'کھجور اور پانی سے افطار کر کے پہلے مغرب کی باجماعت نماز ادا کریں، پھر اطمینان سے کھانا کھائیں۔',
          en: 'Break fast with dates/water, pray Maghrib promptly, then enjoy dinner calmly.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'مغرب کی اذان و اقامت کے درمیان ۲ رکعت نفل', en: 'Two Voluntary Rakats Before Maghrib Fard' },
        body: {
          ur: 'صحیح بخاری (۱۱۸۳) میں نبی ﷺ نے دو بار فرمایا کہ مغرب سے پہلے دو رکعت پڑھو، پھر تیسری بار فرمایا: جو چاہے (تاکہ لوگ اسے فرض نہ سمجھ لیں)۔ چنانچہ اگر جماعت میں چند منٹ وقفہ ہو تو دو مختصر رکعت پڑھنا درست ہے، اور اگر فوراً اقامت ہو رہی ہو تو جماعت کا انتظار کریں۔',
          en: 'Praying 2 brief rakats between Maghrib Adhan and Iqamah is permitted ("for whoever wishes," Bukhari 1183) so long as it never delays Jamaat.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e maghrib ke masail', 'Maghrib Prayer Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 5. NAMAZ ISHA
  {
    id: 'namaz-isha',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ عشاء کا وقت، رکعتیں اور تاخیرِ مستحب کا حکم',
      en: 'Isha Prayer: Structure, Optimal Timing & Midnight Limit',
    },
    shortSubtitle: {
      ur: '۴ فرض + ۲ سنتِ مؤکدہ + وتر، عشاء آدھی رات تک پڑھنا اور اس کے بعد غیر ضروری جاگنا',
      en: '4 Fard + 2 Sunnah, virtue of first third of night & avoiding idle talk after Isha',
    },
    briefIntro: {
      ur: 'عشاء دن کی پانچویں اور آخری فرض نماز ہے جس کا باجماعت اہتمام منافقین پر سب سے بھاری مگر مومن کے لیے آدھی رات کی عبادت کے برابر ثواب رکھتا ہے۔',
      en: 'Isha closes the daily prayer cycle, carrying the reward of half a night in worship when prayed in congregation and anchoring early, disciplined sleep.',
    },
    explanationSections: [
      {
        id: 'isha-timing-adab',
        heading: { ur: 'عشاء کی رکعتیں، مستحب وقت اور سونے کے آداب', en: 'Structure, Preferred Window & Post-Isha Etiquette' },
        body: {
          ur: 'عشاء میں ۴ فرض (پہلی دو میں بلند قراءت)، پھر ۲ رکعت سنتِ مؤکدہ، اور آخر میں وتر پڑھے جاتے ہیں (عشاء کے فرض سے پہلے ۴ غیر مؤکدہ نوافل پڑھنا جائز ہے مگر سنتِ مؤکدہ نہیں)۔ صحیح بخاری (۵۷۲) کے مطابق نبی ﷺ رات کے ایک تہائی یا آدھی رات تک عشاء مؤخر کرنے کو پسند فرماتے تھے مگر امت کی مشقت کے خوف سے اول وقت میں جماعت قائم فرماتے، اور عشاء سے پہلے سونا اور عشاء کے بعد فضول باتیں کرنا ناپسند فرماتے تھے (بخاری ۵۶۸)۔',
          en: 'Isha comprises 4 Fard (first 2 audible), 2 emphasized Sunnah, and Witr prayer. Prophet Muhammad ﷺ disliked sleeping before Isha (lest one miss it) and disliked idle socializing after Isha (Bukhari 568). While delaying Isha to the first third or half of night is virtuous when alone (so long as jamaat is not missed), obligatory timing must not be delayed unnecessarily past Islamic midnight (halfway between Maghrib and Fajr).',
        },
      },
    ],
    quranRefs: [
      quranRef(
        17,
        78,
        'آفتاب کے ڈھلنے سے رات کی تاریکی (غسق اللیل) تک نماز قائم کیجیے۔',
        'Establish prayer at the decline of the sun until the darkness of the night.',
        {
          ur: 'غسقِ لیل (رات کی گہری تاریکی) میں مغرب اور عشاء دونوں شامل ہیں۔',
          en: 'Points to nightfall prayers culminating in Isha.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-1388', {
        ur: 'عشاء کے وقت کی تفصیل کہ عام اختیار رات کے نصف تک ہے۔',
        en: 'Establishes the prime time of Isha up to the middle of the night.',
      }),
      hadithRef('bukhari-858', {
        ur: 'فجر اور عشاء کی باجماعت فضیلت و طہارت کا پس منظر۔',
        en: 'Connects congregational worship discipline with purity and light.',
      }),
    ],
    faqs: [
      {
        id: 'isha-q1',
        question: { ur: 'اگر رات کو دیر سے جاگتے رہیں تو کیا عشاء فجر سے دس منٹ پہلے پڑھ سکتے ہیں؟', en: 'If staying awake late, can I routinely pray Isha just before Fajr?' },
        answer: {
          ur: 'اختیاری و افضل وقت آدھی رات (نصف اللیل شرعی) تک ختم ہو جاتا ہے (صحیح مسلم ۶۱۲)۔ بلا شدید شرعی عذر کے عشاء کو آدھی رات سے فجر کے قریب تک مؤخر کرنا مکروہ و ناپسندیدہ ہے۔ ہاں اگر کوئی سوتا رہ گیا یا بھول گیا تو فجر سے پہلے جب بھی یاد آئے فوراً عشاء اور وتر ادا کر لے۔',
          en: 'Routine deliberate delay past Islamic midnight without hardship is disliked (Muslim 612); always pray Isha before Islamic midnight—and if accidentally delayed or overslept, pray immediately upon waking before Fajr enters.',
        },
        reference: 'Sahih Muslim 612 (1388)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عشاء کی فرض نماز کے فوراً بعد بلا حاجت رات بھر سوشل میڈیا یا فضول گپ شپ میں جاگنا اور نتیجتاً فجر قضا کر دینا۔', en: 'Staying up late after Isha scrolling social media or chatting, then missing Fajr.' },
        correction: {
          ur: 'صحیح بخاری (۵۶۸) کے نبوی ادب پر عمل کرتے ہوئے عشاء کے بعد جلد آرام کریں تاکہ فجر و تہجد کے لیے تازہ دم اٹھ سکیں۔',
          en: 'Follow Bukhari 568 by wrapping up cleanly after Isha to wake refreshed for Fajr.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'سونے سے پہلے عشاء لازم پڑھیں', en: 'Never Sleep Before Offering Isha' },
        body: {
          ur: 'کتنے ہی تھکے ہوئے ہوں، عشاء پڑھے بغیر کبھی بستر پر نہ جائیں کہ نیند گہری ہو جانے سے عشاء قضا ہو جائے—البتہ اگر وتر رات کے آخری حصے میں تہجد کے ساتھ پڑھنے کی پختہ امید نہ ہو تو سونے سے پہلے وتر بھی پڑھ لیں۔',
          en: 'No matter how exhausted, pray Isha (and Witr if unsure about waking for Tahajjud) before sleeping.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e isha ke masail', 'Isha Prayer Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 6. NAMAZ WITR
  {
    id: 'namaz-witr',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ وتر کا شرعی حکم، رکعتیں (۱ یا ۳) اور دعائے قنوت کے مسائل',
      en: 'Witr Prayer: Ruling, 1 vs 3 Rakats & Dua al-Qunoot Differences',
    },
    shortSubtitle: {
      ur: 'وتر واجب بمقابلہ سنتِ مؤکدہ، قنوت رکوع سے پہلے یا بعد، اور قضا وتر کا طریقہ',
      en: 'Wajib vs emphasized Sunnah, 3 continuous vs 2+1 rakats & Qunoot placement',
    },
    briefIntro: {
      ur: 'وتر رات کی آخری نماز ہے جس کی نبی ﷺ نے سفر و حضر میں ہمیشہ پابندی فرمائی۔ چونکہ اس کی رکعتوں کی ادائیگی اور دعائے قنوت کے طریقے میں امت کے معتبر مکاتبِ فکر میں خوبصورت فقہی وسعت پائی جاتی ہے، اس لیے ہر صحیح مسنون صورت کا جاننا اتحاد اور بصیرت دیتا ہے۔',
      en: 'Witr seals the night prayers and was never abandoned by the Prophet ﷺ at home or on journeys. Knowing both its elevated stature and its recognized Sunni variations fosters harmony.',
    },
    explanationSections: [
      {
        id: 'witr-status-variants',
        heading: { ur: 'وتر کی شرعی حیثیت اور رکعتوں کی صحیح صورتیں', en: 'Legal Status & Valid Numbers of Witr Rakats' },
        body: {
          ur: 'امام ابوحنیفہؒ کے نزدیک وتر واجب ہے (تاکیدی احادیث کے پیشِ نظر)، جبکہ امام مالک، شافعی اور احمدؒ کے نزدیک وتر نہایت تاکید والی سنتِ مؤکدہ ہے۔ دونوں کے نزدیک اسے جان بوجھ کر چھوڑنا سخت محرومی ہے۔ صحیح احادیث میں وتر کے درج ذیل طریقے منقول ہیں:',
          en: 'Hanafi scholars classify Witr as Wajib while Maliki, Shafi’i, and Hanbali schools deem it Sunnah Mu’akkadah (the strongest non-obligatory prayer). Authentic Hadith permit:',
        },
        bullets: [
          {
            ur: '۱۔ ایک رکعت یا ۲+۱ (شفع و وتر): دو رکعت پڑھ کر سلام پھیرنا اور پھر ۱ رکعت وتر الگ پڑھنا (صحیح بخاری ۹۹۰، ۹۹۸)۔',
            en: '1. 2 + 1 (or single 1 rakat): Praying two rakats with Tasleem, then one standalone final rakat (Bukhari 990, 998).',
          },
          {
            ur: '۲۔ تین رکعت ایک سلام کے ساتھ (بغیر درمیانی تشہد یا دو پر تشہد کے ساتھ): فقہِ حنفی میں مغرب سے مشابہت نہ ہو اس لیے دو پر التحیات پڑھ کر تیسری میں رکوع سے پہلے ہاتھ اٹھا کر "اللہ اکبر" کہہ کر دعائے قنوت پڑھی جاتی ہے؛ جبکہ دیگر فقہاء ایک سلام والے ۳ وتر میں دو پر بیٹھنے کے بجائے صرف تیسری پر بیٹھنے یا ۲+۱ پڑھنے کو ترجیح دیتے ہیں (مسلم/نسائی ۱۷۰۰)۔',
            en: '2. 3 Rakats Continuous: Praying 3 rakats with one Tasleem—either sitting after the 2nd for Tashahhud then reciting Qunoot before Ruku of the 3rd (Hanafi), or sitting ONLY in the 3rd rakat (to differ visually from Maghrib, per Maliki/Shafi’i/Hanbali options).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        89,
        3,
        'اور قسم ہے جفت (شفع) اور طاق (وتر) کی۔',
        'And [by] the even and the odd.',
        {
          ur: 'جفت و طاق کی قسم کے عموم میں رات کے شفع و وتر کی عبادت کی روحانی نسبت بھی علماء نے ذکر کی ہے۔',
          en: 'Highlights the sacred symbolism of odd-numbered completion.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-998', {
        ur: 'نبی ﷺ نے فرمایا: رات کی اپنی آخری نماز وتر کو بناؤ۔',
        en: 'Command to seal night worship with odd-numbered Witr.',
      }),
      hadithRef('abudawud-1521', {
        ur: 'سنت و دعا کی اہمیت اور شب کی عبادات میں اخلاص و استغفار کی ترغیب۔',
        en: 'Supports sincere devotion and repentance in voluntary night prayers.',
      }),
    ],
    faqs: [
      {
        id: 'witr-q1',
        question: { ur: 'اگر رات کو سونے سے پہلے وتر پڑھ لیے اور تہجد میں آنکھ کھل گئی تو کیا دوبارہ وتر پڑھنے ہوں گے؟', en: 'If I pray Witr before sleeping and then wake up for Tahajjud, do I pray Witr a second time?' },
        answer: {
          ur: 'نہیں! ترمذی (۴۷۰) اور ابو داؤد (۱۴۳۹) میں صریح حدیث ہے: "ایک رات میں دو وتر نہیں ہوتے۔" لہٰذا رات کو جفت (۲، ۴، ۶...) نوافل تہجد پڑھ لیں، دوبارہ وتر نہ پڑھیں۔',
          en: 'No! "There are no two Witrs in one night" (Abu Dawood 1439, Sahih). Simply pray Tahajjud in pairs of 2 rakats without repeating Witr.',
        },
        reference: 'Sunan Abi Dawood 1439',
      },
      {
        id: 'witr-q2',
        question: { ur: 'دعائے قنوت رکوع سے پہلے پڑھیں یا رکوع کے بعد؟ اور قنوت یاد نہ ہو تو کیا کریں؟', en: 'Is Qunoot read before or after Ruku, and what if someone has not memorized it yet?' },
        answer: {
          ur: 'دونوں صورتیں صحیح بخاری و مسلم سے ثابت ہیں (احناف و اکثر صحابہ سے قبلِ رکوع اور شوافع/حنابلہ میں بعدِ رکوع بھی معروف ہے)۔ اگر مسنون دعا "اللہم انا نستعینک۔۔۔" یا "اللہم اھدنی فیمن ھدیت۔۔۔" یاد نہ ہو تو جب تک یاد کریں اس وقت تک "ربنا آتنا فی الدنیا حسنۃ۔۔۔" پڑھ لینے سے بھی نماز ہو جاتی ہے۔',
          en: 'Both before Ruku (Bukhari 1002; Hanafi) and after rising from Ruku (Shafi’i/Hanbali) are authentically recorded. While memorizing the Prophetic Qunoot ("Allahumma ihdini..." or "Allahumma inna nasta’inuka..."), reciting "Rabbana atina fid-dunya hasanah..." suffices.',
        },
        reference: 'Sahih al-Bukhari 1002; Abu Dawood 1425',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رمضان کے علاوہ بقیہ سال وتروں کو ترک کر دینا۔', en: 'Only praying Witr during Ramadan and abandoning it the rest of the year.' },
        correction: {
          ur: 'وتر سال کی ہر رات کا اہم عمل ہے؛ فجر کی دو سنتوں اور وتر کو نبی ﷺ کبھی نہیں چھوڑتے تھے۔',
          en: 'Witr is an every-night Sunnah/Wajib year-round—never restrict it only to Ramadan.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'وتروں کی امامت میں مقتدی کا عمل', en: 'Following Your Local Imam in Witr' },
        body: {
          ur: 'تراویح میں اگر امام ۳ وتر ۲+۱ سے پڑھائے تو ۲ پر اس کے ساتھ سلام پھیریں اور ۱ اس کے پیچھے پڑھیں؛ اگر امام ۳ وتر ایک سلام سے (بغیر دو پر سلام پھیرے) پڑھائے تو اس کے ساتھ مکمل شریک رہیں—مقتدی امام کی پیروی کرے گا۔',
          en: 'In Ramadan Taraweeh congregations, follow the Imam smoothly whether he prays 2+1 or 3 continuous rakats.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz e witr ke masail', 'Witr Prayer & Qunoot', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 7. NAMAZ EID TYPE
  {
    id: 'namaz-eid-type',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'عیدین (عید الفطر و عید الاضحیٰ) کی نماز کا طریقہ اور زائد تکبیرات',
      en: 'Eid Prayer Method, Extra Takbeers & Sunnah Etiquette',
    },
    shortSubtitle: {
      ur: '۲ رکعت عید کا مکمل طریقہ، ۶ بمقابلہ ۱۲ تکبیرات اور عید گاہ کے آداب',
      en: 'Step-by-step 2-rakat Eid prayer, 6 vs 12 Takbeers, no Adhan/Iqamah & Khutbah',
    },
    briefIntro: {
      ur: 'عید الفطر اور عید الاضحیٰ اسلام کی دو اجتماعی خوشیاں ہیں جن کا آغاز ۲ رکعت نمازِ عید سے ہوتا ہے۔ یہ نماز خطبے سے پہلے بغیر اذان و اقامت کے کھلے میدان (عید گاہ) یا مسجد میں ادا کی جاتی ہے۔',
      en: 'Islam’s two festivals open with a joyful, unified two-rakat Eid prayer offered without Adhan or Iqamah, followed by the Khutbah.',
    },
    explanationSections: [
      {
        id: 'eid-salah-method',
        heading: { ur: 'نمازِ عید کی رکعتیں اور تکبیرات کی تفصیل', en: 'Step-by-Step Eid Prayer & Takbeer Variations' },
        body: {
          ur: 'عید کی نماز ۲ رکعتیں ہیں (حنفی فقہ میں واجب، دیگر ائمہ کے نزدیک سنتِ مؤکدہ یا فرضِ کفایہ)۔ تکبیرِ تحریمہ کے علاوہ ان میں زائد تکبیرات کہی جاتی ہیں:',
          en: 'Eid prayer is 2 rakats (Wajib in Hanafi; Sunnah Mu’akkadah / Fard Kifayah in other schools) featuring additional Takbeers beyond normal opening Takbeer:',
        },
        bullets: [
          {
            ur: 'طریقہ ۱ (۱۲ زائد تکبیرات — ابو داؤد ۱۱۴۹، ترمذی ۵۳۶): پہلی رکعت میں تکبیرِ تحریمہ و ثناء کے بعد قراءت سے پہلے ۷ زائد تکبیرات، اور دوسری رکعت میں اٹھ کر قراءت سے پہلے ۵ زائد تکبیرات (رفع الیدین کے ساتھ/بغیر دونوں روایات میں ہیں)۔',
            en: 'Method A (7 + 5 Extra Takbeers): In the 1st rakat after opening Takbeer & Thana, say 7 extra Takbeers before Al-Fatihah; in the 2nd rakat upon standing, say 5 extra Takbeers before Al-Fatihah (Abu Dawood 1149).',
          },
          {
            ur: 'طریقہ ۲ (۶ زائد تکبیرات — فقہِ حنفی، حضرت ابن مسعودؓ کی روایت): پہلی رکعت میں ثناء کے بعد قراءت سے پہلے ۳ تکبیرات، اور دوسری رکعت میں قراءت کے بعد رکوع میں جانے سے پہلے ۳ تکبیرات (اور چوتھی تکبیر سے رکوع)۔ دونوں طریقے صحابہ کرامؓ سے منقول ہیں، جس مسجد میں جائیں امام کی پیروی کریں۔',
            en: 'Method B (3 + 3 Extra Takbeers — Hanafi / Ibn Mas’ud RA): 3 extra Takbeers before Qira’at in the 1st rakat, and 3 extra Takbeers after Qira’at before bowing into Ruku in the 2nd rakat. Both are well-attested; smoothly follow the Imam.',
          },
          {
            ur: 'اذان و اقامت نہیں اور خطبہ بعد میں: عید کی نماز میں نہ اذان ہے نہ اقامت، اور جمعہ کے برعکس خطبہ نماز کے بعد دیا جاتا ہے—جسے سننا مستحب و ادب ہے۔',
            en: 'No Adhan or Iqamah; the Khutbah follows AFTER the prayer (opposite of Jumu’ah).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        108,
        2,
        'پس اپنے رب کے لیے نماز پڑھیے اور قربانی کیجیے۔',
        'So pray to your Lord and sacrifice [to Him alone].',
        {
          ur: 'نمازِ عید اور اس کے فوراً بعد قربانی کی قرآنی ترغیب و ترتیب۔',
          en: 'Connects festival prayer directly with thanksgiving and sacrifice.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-971', {
        ur: 'حضرت ام عطیہؓ بیان کرتی ہیں کہ ہمیں حکم دیا جاتا تھا کہ عید کے دن پردہ نشین خواتین و کنواری لڑکیوں تک کو عیدگاہ لے کر جائیں تاکہ وہ مسلمانوں کی دعا و اجتماع میں شریک ہوں (اور حیض والی خواتین نماز کی جگہ سے ذرا الگ رہیں)۔',
        en: 'Encourages inclusive community participation—men, women, and children—at the Eid prayer gathering.',
      }),
      hadithRef('bukhari-954', {
        ur: 'عید الاضحیٰ کے دن سب سے پہلا عمل نمازِ عید اور پھر قربانی ہے؛ عید سے پہلے ذبح عام گوشت شمار ہوگا۔',
        en: 'Requires completing Eid prayer before animal sacrifice on Eid al-Adha.',
      }),
    ],
    faqs: [
      {
        id: 'eid-t-q1',
        question: { ur: 'اگر کسی کی عید کی نماز چھوٹ جائے تو کیا وہ گھر یا بعد میں پڑھ سکتا ہے؟', en: 'If someone misses the Eid congregation, can they pray Eid alone at home?' },
        answer: {
          ur: 'صحیح بخاری میں حضرت انسؓ کا عمل منقول ہے کہ جب ان سے عید کی نماز رہ گئی تو انہوں نے اپنے گھر والوں کو جمع کر کے امام کی طرح دو رکعت عید پڑھ لی۔ شافعی و حنبلی علماء اکیلے یا گھر میں پڑھنے کی اجازت دیتے ہیں، جبکہ فقہِ حنفی میں عید چونکہ جماعت سے مشروط ہے اس لیے انفرادی عید کی بجائے ۲ یا ۴ رکعت چاشت (نفل) پڑھنے کی ترغیب دی جاتی ہے۔',
          en: 'Anas (RA) gathered his family at home and prayed 2 rakats with extra Takbeers (reported in Bukhari); Shafi’i/Maliki/Hanbali permit making it up similarly. Under Hanafi fiqh, offer 2 or 4 Duha (Chasht) rakats instead.',
        },
        reference: 'Sahih al-Bukhari (chapter on missing Eid prayer)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عید الفطر سے پہلے فطرانہ ادا کیے بغیر عیدگاہ جانا یا عید کی نماز سے پہلے ہی عیدگاہ میں نفل پڑھنا شروع کر دینا۔', en: 'Praying Nafl prayers on the Eid ground right before Eid Salah, or paying Fitrana after Eid prayer.' },
        correction: {
          ur: 'صحیح بخاری (۹۶۴) کے مطابق نبی ﷺ عید گاہ میں عید کی نماز سے پہلے یا بعد کوئی نفل نہیں پڑھتے تھے؛ اور صدقۃ الفطر عید کی نماز سے پہلے ادا کرنا واجب ہے۔',
          en: 'Do not offer Nafl at the Eid ground before Eid prayer (Bukhari 964), and always distribute Sadaqat al-Fitr beforehand.',
        },
        reference: 'Sahih al-Bukhari 964',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'عید الفطر اور عید الاضحیٰ کی دو خوبصورت سنتیں', en: 'Eating Before Eid al-Fitr vs Fasting Until After Eid al-Adha' },
        body: {
          ur: 'عید الفطر کی نماز پر جانے سے پہلے طاق عدد کھجوریں (یا کوئی میٹھی چیز) کھا کر جانا سنت ہے، جبکہ عید الاضحیٰ پر نمازِ عید پڑھنے تک کچھ نہ کھانا اور قربانی کا گوشت یا بعد میں کھانا مسنون ہے (بخاری ۹۵۳، ترمذی ۵۴۲)۔',
          en: 'Eat an odd number of dates before heading to Eid al-Fitr prayer, and delay eating on Eid al-Adha until returning from prayer (Bukhari 953).',
        },
      },
    ],
    researchSources: makeResearchSources('eid ki namaz ka tariqa', 'Eid Prayer Method', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 8. NAMAZ NAFL AUR SUNNAT
  {
    id: 'namaz-nafl-aur-sunnat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'سنتِ مؤکدہ (۱۲ سننِ رواتب)، غیر مؤکدہ اور نفل نمازوں کے احکام',
      en: 'Emphasized Sunnah (12 Rawatib), Non-Emphasized Sunnah & Nafl Prayers',
    },
    shortSubtitle: {
      ur: 'جنت میں گھر کی بشارت والی ۱۲ سنتیں، چاشت (اشراق/ضحیٰ) اور بیٹھ کر نفل کا حکم',
      en: 'The 12 daily Rawatib guaranteeing a house in Jannah, Duha & sitting during Nafl',
    },
    briefIntro: {
      ur: 'پنجگانہ فرض نمازوں کے ساتھ جڑی ہوئی مسنون نمازیں (سننِ رواتب) فرائض کی کمی کو پورا کرتی اور بندے کو اللہ کا محبوب بناتی ہیں۔ سنتِ مؤکدہ، غیر مؤکدہ اور نفل میں فرق جاننا عبادت میں توازن سکھاتا ہے۔',
      en: 'Regular Sunnah prayers (Al-Sunan al-Rawatib) shield daily obligatory prayers and earn immense closeness to Allah. Distinguishing emphasized Sunnah from voluntary Nafl gives clarity.',
    },
    explanationSections: [
      {
        id: 'twelve-rawatib-system',
        heading: { ur: 'دن رات کی ۱۲ سنتِ مؤکدہ (صحیح مسلم ۷۲۸)', en: 'The Twelve Daily Rawatib (Sahih Muslim 728)' },
        body: {
          ur: 'ام المؤمنین ام حبیبہؓ سے صحیح مسلم میں روایت ہے کہ جو مسلمان روزانہ فرضوں کے علاوہ ۱۲ رکعت سنتِ مؤکدہ ادا کرے گا اللہ اس کے لیے جنت میں گھر بنا دے گا: (۱) فجر سے پہلے ۲ رکعتیں، (۲) ظہر سے پہلے ۴ رکعتیں اور بعد میں ۲ رکعتیں، (۳) مغرب کے بعد ۲ رکعتیں، (۴) عشاء کے بعد ۲ رکعتیں۔',
          en: 'Narrated by Umm Habibah (RA) in Sahih Muslim (728): praying 12 daily Sunnah rakats builds a home in Paradise—2 before Fajr, 4 before Zuhr and 2 after, 2 after Maghrib, and 2 after Isha.',
        },
        bullets: [
          {
            ur: 'دیگر مسنون و نفلی نمازیں: عصر سے پہلے ۴ (یا ۲)، عشاء سے پہلے ۲، اور صبح سورج بلند ہونے کے بعد صلوٰۃ الضحیٰ (اشراق و چاشت، ۲ سے ۸ رکعت تک) عظیم صدقے کا ثواب رکھتی ہے (مسلم ۷۲۰)۔',
            en: 'Additional Voluntary Prayers: 4 optional before Asr, 2–8 rakats of Duha/Ishraq after sunrise settles well, and Tahiyyatul Masjid upon entering.',
          },
          {
            ur: 'سنتیں اور نوافل گھر میں پڑھنا افضل: صحیح بخاری (۷۳۱) کے مطابق فرض نماز مسجد میں اور سنتیں و نوافل اپنے گھر میں پڑھنا گھروں کو نور اور برکت سے بھر دیتا ہے (البتہ مسجد میں پڑھ لینا بھی بالکل جائز ہے)۔',
            en: 'Praying Sunnah at Home: Bukhari 731 praises praying voluntary/Sunnah units at home to fill homes with light—though praying them inside the mosque is also valid.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        51,
        56,
        'اور میں نے جنوں اور انسانوں کو صرف اپنی عبادت کے لیے پیدا کیا ہے۔',
        'And I did not create the jinn and mankind except to worship Me.',
        {
          ur: 'نفلی عبادات بندے کی عبدیت اور رب سے محبت کا اختیاری اظہار ہیں۔',
          en: 'Frames voluntary worship as heartfelt devotion to our Creator.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-1688', {
        ur: 'فجر کی ۲ سنتوں کی خصوصی عظمت—جو ۱۲ سننِ رواتب کا نقطۂ آغاز ہیں۔',
        en: 'Highlights the unmatched virtue of regular Sunnah devotion.',
      }),
      hadithRef('bukhari-444', {
        ur: 'مسجد میں داخل ہونے پر بیٹھنے سے پہلے ۲ رکعت تحیۃ المسجد کی تاکید۔',
        en: 'Teaches greeting Allah’s house with two voluntary rakats.',
      }),
    ],
    faqs: [
      {
        id: 'nafl-q1',
        question: { ur: 'کیا بلا بیماری کے بھی نفل نماز بیٹھ کر پڑھی جا سکتی ہے؟', en: 'May a healthy person pray optional Nafl prayers while sitting?' },
        answer: {
          ur: 'جی ہاں! صحیح بخاری (۱۱۱۵) کے مطابق صحت مند شخص بھی نفل نماز بیٹھ کر پڑھ سکتا ہے، البتہ بلا عذر بیٹھ کر نفل پڑھنے میں کھڑے ہو کر پڑھنے سے آدھا ثواب ملتا ہے (اور بیمار/معذور کو بیٹھ کر بھی پورا ثواب ملتا ہے)۔ فرض نماز میں صحت مند کا کھڑے ہونا فرض رکن ہے۔',
          en: 'Yes! Healthy people may pray optional Nafl while seated and receive half the reward of standing (Bukhari 1115)—whereas sick/disabled worshippers receive full reward. For Fard prayers, standing is obligatory if able.',
        },
        reference: 'Sahih al-Bukhari 1115',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'فرض سے پہلے کی سنتوں کے وقت (مثلاً فجر کی ۲ یا ظہر کی ۴ سنت) میں غیر ثابت نیت کے پیچیدہ الفاظ پڑھنا یا ظہر کی ۴ سنت میں دوسرے قعدے کے بعد بالکل فرض کی طرح بغیر سورت پڑھے کھڑا رہنا۔', en: 'Reciting only Al-Fatihah without a Surah in the 3rd and 4th rakats of Sunnah/Nafl.' },
        correction: {
          ur: 'یاد رکھیں: سنت اور نفل کی ہر رکعت میں سورۃ الفاتحہ کے ساتھ سورت ملانا سنت ہے (صرف فرض کی تیسری چوتھی میں سورت نہیں ملائی جاتی)۔',
          en: 'Unlike Fard prayers, recite both Al-Fatihah AND an added Surah in every single rakat of Sunnah and Nafl (1st, 2nd, 3rd, and 4th).',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'دو دو رکعت کر کے نوافل پڑھنا افضل', en: 'Praying Nafl Two by Two' },
        body: {
          ur: 'رات دن کے عام نوافل دو دو رکعت کر کے پڑھنا زیادہ مسنون اور آسان ہے؛ البتہ ظہر سے پہلے کی ۴ سنتیں ۴ ایک ساتھ یا ۲+۲ دونوں طریقوں سے پڑھنا ثابت ہے (ترمذی ۴۲۴)۔',
          en: 'Offering voluntary prayers in units of two is easiest and closest to general Prophetic Sunnah, while 4 continuous rakats before Zuhr is also valid.',
        },
      },
    ],
    researchSources: makeResearchSources('sunnat aur nafl namaz ke masail', 'Sunnah & Nafl Prayers', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 9. NAMAZ TAHAJJUD
  {
    id: 'namaz-tahajjud',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'نمازِ تہجد (قیام اللیل) کا وقت، رکعتیں اور فضیلت',
      en: 'Tahajjud (Night Prayer): Timing, Number of Rakats & Virtues',
    },
    shortSubtitle: {
      ur: 'رات کے آخری تہائی حصے میں نزولِ رحمت، ۲+۲ رکعتیں اور تراویح و تہجد کی حقیقت',
      en: 'Last third of the night, praying 2 by 2, connection to Witr/Taraweeh & virtues',
    },
    briefIntro: {
      ur: 'فرض نمازوں کے بعد سب سے افضل نماز رات کی تہجد ہے (صحیح مسلم ۲۷۵۵)۔ جب دنیا نیند کے مزے لوٹ رہی ہو تو تنہائی میں رب کے سامنے کھڑا ہونا ایمان، سکون اور قبولیتِ دعا کی سب سے بڑی کلید ہے۔',
      en: 'Next to the five obligatory prayers, praying in the quiet depths of the night is the most virtuous prayer in Islam (Sahih Muslim 2755) and a golden hour for answered supplications.',
    },
    explanationSections: [
      {
        id: 'tahajjud-rules-rakats',
        heading: { ur: 'تہجد کا صحیح وقت اور رکعتوں کی تعداد', en: 'Timing, Rakat Count & Practical Advice' },
        body: {
          ur: 'تہجد کا وقت عشاء کے بعد سے فجرِ صادق تک ہے، تاہم سب سے افضل وقت رات کا آخری تہائی حصہ (سحری کا وقت، فجر سے پہلے) ہے جہاں صحیح بخاری (۱۱۴۵) کے مطابق اللہ تعالیٰ کی رحمت بندوں کو پکارتی ہے کہ کون مانگنے والا ہے جسے عطا کروں! تہجد دو دو رکعت کر کے پڑھیں؛ نبی ﷺ کا اکثر معمول وتر سمیت ۸ تا ۱۱ (یا ۱۳) رکعت پڑھنے کا تھا (بخاری ۱۱۴۷)، البتہ ۲، ۴، ۶ جتنی میسر ہوں پڑھ سکتے ہیں—اور اگر وتر باقی رکھے تھے تو آخر میں وتر پڑھ لیں۔',
          en: 'Tahajjud can be prayed anytime after Isha until true dawn (Fajr), though the final third of the night is supreme (Bukhari 1145). Pray in sets of 2 rakats: "Night prayer is two by two" (Bukhari 990). While the Prophet ﷺ habitually offered 8 rakats plus 3 Witr (11 total, Bukhari 1147), even 2 or 4 rakats sincerely offers tremendous reward.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        17,
        79,
        'اور رات کے ایک حصے میں تہجد (بیداری کی نماز) پڑھا کیجیے، یہ آپ کے لیے زائد نفل ہے، امید ہے آپ کا رب آپ کو مقامِ محمود پر فائز فرمائے گا۔',
        'And from [part of] the night, pray with it as additional [worship] for you; it is expected that your Lord will resurrect you to a praised station.',
        {
          ur: 'قرآنِ مجید میں تہجد کا صریح ذکر اور بلند روحانی مقام کا وعدہ۔',
          en: 'Explicitly names Tahajjud and links it to elevated spiritual honor.',
        }
      ),
      quranRef(
        32,
        16,
        'ان کے پہلو بستروں سے جدا رہتے ہیں، وہ اپنے رب کو خوف اور امید سے پکارتے ہیں۔',
        'Their sides part [i.e., rise] from [their] beds; they supplicate their Lord in fear and aspiration.',
        {
          ur: 'سچے مومنین کی شان کہ آرام دہ بستر چھوڑ کر رات کی دعا و عبادت میں لگتے ہیں۔',
          en: 'Describes true believers sacrificing sleep for humble night worship.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-2755', {
        ur: 'رمضان کے بعد سب سے افضل روزے محرم کے اور فرض نمازوں کے بعد سب سے افضل نماز رات کی نماز (تہجد) ہے۔',
        en: 'Ranks night prayer highest among all voluntary prayers.',
      }),
      hadithRef('bukhari-1117', {
        ur: 'نبی ﷺ رات کو عبادت میں اتنا کھڑے رہتے تھے کہ قدم مبارک پر ورم آ جاتا؛ شکر گزاری کے جذبے کی اعلیٰ مثال۔',
        en: 'Demonstrates prophetic gratitude through long, loving night standing.',
      }),
    ],
    faqs: [
      {
        id: 'tahajjud-q1',
        question: { ur: 'کیا تہجد کے لیے سو کر اٹھنا ضروری ہے؟ اگر رات کو نہ سوئے ہوں اور فجر سے پہلے پڑھ لیں تو کیا تہجد ہوگا؟', en: 'Must one sleep first before praying Tahajjud, or does staying awake until the last third count?' },
        answer: {
          ur: 'تہجد کے لغوی معنی نیند توڑ کر اٹھنے کے ہیں اس لیے تھوڑی دیر سو کر اٹھنا افضل و تہجدِ کامل ہے؛ تاہم اگر کسی نے سوئے بغیر رات کے آخری حصے یا عشاء کے بعد قیام اللیل (نفل) پڑھا تو وہ بھی قیام اللیل اور رات کی بہترین نماز میں شمار ہوگا اور پورا ثواب ملے گا۔',
          en: 'Sleeping first and waking up embodies the literal Sunnah of Tahajjud; however, praying late at night before sleeping also earns the full reward of Qiyam al-Layl (night prayer).',
        },
        reference: 'Fiqh of Qiyam al-Layl vs Tahajjud',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'تہجد کا شوق مگر رات بھر جاگ کر تہجد کے بعد فجر پڑھے بغیر سو جانا۔', en: 'Praying optional Tahajjud at 3 AM then falling asleep and missing obligatory Fajr.' },
        correction: {
          ur: 'فجر کی فرض نماز تہجد سے لاکھوں گنا مقدم ہے! اگر تہجد پڑھ کر سونے سے فجر نکل جانے کا خطرہ ہو تو تہجد فجر کے بالکل قریب پڑھ کر فجر پڑھ کے ہی سوئیں۔',
          en: 'Obligatory Fajr takes absolute priority over voluntary Tahajjud; schedule Tahajjud shortly before Fajr so you never miss Fard.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'ہمیشگی تھوڑے مگر مستقل عمل میں ہے', en: 'Consistency Over Occasional Exhaustion' },
        body: {
          ur: 'صحیح بخاری (۶۴۶۴) میں فرمایا گیا کہ اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشہ کیا جائے خواہ تھوڑا ہی ہو—روزانہ صرف ۲ رکعت تہجد اور مختصر دعا کی عادت بنا لینا سال بھر کے لیے کافی ہے، بمقابلہ ایک رات ۲۰ پڑھ کر مہینوں چھوڑ دینے کے۔',
          en: '2 steady rakats every night are more beloved to Allah than exhausting yourself once a month (Bukhari 6464).',
        },
      },
    ],
    researchSources: makeResearchSources('tahajjud ki namaz ka tariqa', 'Tahajjud Night Prayer', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 10. SALAT UL ISTIKHARA
  {
    id: 'salat-ul-istikhara',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'صلوٰۃ الاستخارہ کا مسنون طریقہ، صحیح دعا اور غلط فہمیوں کا ازالہ',
      en: 'Salat al-Istikhara: Prophetic Prayer & Supplication for Guidance',
    },
    shortSubtitle: {
      ur: '۲ رکعت نفل اور بخاری ۱۱۶۶ کی دعا—اور کیا استخارہ میں خواب آنا ضروری ہے؟',
      en: '2 voluntary rakats + Bukhari 1166 Dua, dispelling dream myths & consulting experts',
    },
    briefIntro: {
      ur: 'جب مسلمان کسی جائز و اہم معاملے (شادی، کاروبار، ملازمت، سفر) میں دو راستوں کے درمیان فیصلہ کرنا چاہے تو نبی ﷺ نے صحابہ کو قرآن کی سورتوں کی طرح استخارہ سکھایا تاکہ بندہ اللہ کے علم و قدرت سے خیر طلب کر لے۔',
      en: 'Whenever facing an important permissible life choice (marriage, career, education, move), the Prophet ﷺ taught Istikhara as urgently as a Surah of the Qur’an, entrusting the outcome to Allah’s wisdom.',
    },
    explanationSections: [
      {
        id: 'istikhara-steps-truth',
        heading: { ur: 'استخارہ کا صحیح نبوی طریقہ (صحیح بخاری ۱۱۶۶)', en: 'Exact Prophetic Method (Sahih al-Bukhari 1166)' },
        body: {
          ur: 'جب کوئی کام درپیش ہو تو دو رکعت نفل (فرض کے علاوہ کسی بھی غیر مکروہ وقت میں) ادا کریں، سلام پھیرنے کے بعد اللہ کی حمد و درود کے ساتھ صحیح بخاری (۱۱۶۶) کی مسنون دعائے استخارہ پڑھیں اور دعا میں اپنی مخصوص حاجت (یا دل میں اس کام کا تصور) پیش کریں۔ اس کے بعد اچھی طرح سوچ بچار اور سمجھدار لوگوں سے مشورہ (استشارہ) کر کے جو فیصلہ معقول و دل کو مطمئن لگے اس پر اللہ کا نام لے کر قدم بڑھا دیں۔',
          en: 'Offer 2 voluntary rakats at any non-prohibited time, then recite the authentic Bukhari 1166 supplication mentioning your specific decision at the designated line. Afterward, consult trustworthy, knowledgeable people (Istisharah), evaluate practical facts calmly, and proceed with the soundest option trusting Allah to facilitate good or divert harm.',
        },
        bullets: [
          {
            ur: 'کب استخارہ جائز نہیں؟ فرض، واجب یا واضح حرام کام کے لیے استخارہ نہیں ہوتا (مثلاً کوئی حج یا شادی پر نہیں بلکہ حرام کاروبار یا قطع رحمی کے لیے استخارہ کرے تو جائز نہیں)۔',
            en: 'When NOT to Do Istikhara: Never make Istikhara over clearly obligatory duties or clearly forbidden sins—only over permissible choices.',
          },
          {
            ur: 'خود اپنا استخارہ کرنا: ہر مسلمان مرد و عورت اپنا استخارہ خود کرے؛ دوسروں کو پیسے دے کر "استخارہ کروانا" یا تسبیح کے دانے گننا سنتِ نبوی نہیں ہے۔',
            en: 'Do It Yourself: Istikhara is personal worship between you and Allah—paying someone else for an "online/phone Istikhara" or counting beads/letters has no Sunnah basis.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: '۲ رکعت نفل نماز پڑھنا', en: 'Pray Two Voluntary Rakats' },
        detail: {
          ur: 'وضو کر کے کسی بھی جائز وقت (ممنوع اوقات کے علاوہ) دو رکعت نفل عام نماز کی طرح ادا کریں۔',
          en: 'Offer two voluntary rakats with any Surahs you wish after Al-Fatihah.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'دعائے استخارہ پڑھنا (سلام کے بعد)', en: 'Recite the Prophetic Istikhara Dua' },
        detail: {
          ur: 'سلام کے بعد قبلہ رخ بیٹھ کر حمد و صلوٰۃ کے بعد پوری دعا پڑھیں اور "ہٰذَا الْأَمْرَ" پر اپنے معاملے کا ذکر/خیال کریں۔',
          en: 'After Tasleem, praise Allah, send blessings on the Prophet ﷺ, and recite the Bukhari 1166 supplication.',
        },
        arabicDuaOrPhrase:
          'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ',
        referenceNote: 'Sahih al-Bukhari 1166 / 6382 (full dua in hadith record)',
      },
    ],
    quranRefs: [
      quranRef(
        42,
        38,
        'اور ان کا معاملہ آپس کے مشورے سے طے ہوتا ہے۔',
        'And whose affair is [determined by] consultation among themselves.',
        {
          ur: 'استخارہ کے ساتھ اہلِ تجربہ و ایماندار لوگوں سے مشورہ (استشارہ) کرنے کی قرآنی تعلیم۔',
          en: 'Pairs prayer for guidance with wise human consultation.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1166', {
        ur: 'حضرت جابرؓ کی کامل حدیث جس میں استخارہ کی دو رکعت اور مکمل دعا کے الفاظ محفوظ ہیں۔',
        en: 'Complete canonical narration teaching Salat al-Istikhara.',
      }),
    ],
    faqs: [
      {
        id: 'istikhara-q1',
        question: { ur: 'کیا استخارہ کے بعد سبز/سفید خواب آنا یا دل میں الہام ہونا ضروری ہے؟', en: 'Must you see a dream or green/white colors after Istikhara?' },
        answer: {
          ur: 'نہیں! استخارہ کی کسی صحیح حدیث میں خواب دیکھنے یا رنگ نظر آنے کی کوئی شرط نہیں ہے۔ استخارہ کا اصل ثمر یہ ہے کہ اللہ تعالیٰ اس کام کے اسباب آسان فرما دیتا ہے یا اس میں کوئی رکاوٹ ڈال کر اس سے بہتر طرف موڑ دیتا ہے اور دل کو شرحِ صدر عطا فرماتا ہے۔',
          en: 'No! Seeing dreams, white/green colors, or waiting passively for mystical signs is a cultural myth not found in Bukhari 1166. Istikhara works by Allah smoothly facilitating what is good for you—or blocking/turning you away from hidden harm—while you move forward responsibly after consulting wise people.',
        },
        reference: 'Sharh Sahih al-Bukhari (Fath al-Bari, Ibn Hajar)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کسی عامل یا "استخارہ سنٹر" سے پیسے دے کر استخارہ کروانا، یا قرآن کھول کر بے ترتیب آیت سے فال نکالنا۔', en: 'Paying spiritual callers/agents to do Istikhara for you, or opening the Qur’an randomly as fortune-telling.' },
        correction: {
          ur: 'قرآن فال نکالنے کی کتاب نہیں اور نہ استخارہ ٹھیکے پر کروایا جاتا ہے؛ جس شخص کا اپنا معاملہ ہو وہ خود ۲ رکعت پڑھ کر دعا کرے۔',
          en: 'Always perform Istikhara yourself through the direct two rakats and Bukhari 1166 dua.',
        },
        reference: 'Sahih al-Bukhari 1166',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'بار بار استخارہ کرنے کی اجازت', en: 'Repeating Istikhara Until Clear' },
        body: {
          ur: 'اگر معاملہ اہم ہو یا دل ابھی کشمکش میں ہو تو کئی دن (تین یا سات بار) استخارہ دہرانے میں کوئی حرج نہیں۔',
          en: 'Repeating Istikhara over a few days when still weighing options is completely permissible.',
        },
      },
    ],
    researchSources: makeResearchSources('istikhara karne ka sahih tariqa', 'Salat al-Istikhara Method', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 11. SALAT UL TAWBAH
  {
    id: 'salat-ul-tawbah',
    categoryId: 'namaz',
    subcategoryId: 'namaz-types',
    title: {
      ur: 'صلوٰۃ التوبہ کا طریقہ، صحیح حدیث اور معافی کی شرائط',
      en: 'Salat al-Tawbah: Prayer of Repentance & True Forgiveness',
    },
    shortSubtitle: {
      ur: 'گناہ سرزد ہونے پر کامل وضو، ۲ رکعت نفل اور ندامت بھرا استغفار (ابو داؤد ۱۵۲۱)',
      en: 'Abu Dawood 1521 (Sahih): ablution, two humble rakats, istighfar & restoring rights',
    },
    briefIntro: {
      ur: 'انسان خطا کا پتلا ہے؛ مگر بہترین خطاکار وہ ہیں جو توبہ کریں۔ جب کسی مسلمان سے کوئی گناہ سرزد ہو جائے تو نبی اکرم ﷺ نے مایوس ہونے کے بجائے فوراً وضو کر کے دو رکعت صلوٰۃ التوبہ ادا کرنے کی بشارت دی ہے۔',
      en: 'Human beings slip into sin, yet Allah loves those who turn back quickly. Prophet Muhammad ﷺ taught Salat al-Tawbah so a remorseful believer can wash up, offer two sincere rakats, and seek complete forgiveness.',
    },
    explanationSections: [
      {
        id: 'tawbah-salah-how',
        heading: { ur: 'صلوٰۃ التوبہ کا مسنون طریقہ اور سچی توبہ کے ارکان', en: 'Method of Salat al-Tawbah & Conditions of Accepted Repentance' },
        body: {
          ur: 'سنن ابی داؤد (۱۵۲۱، صحیح) میں حضرت ابوبکر صدیقؓ نے رسول اللہ ﷺ سے روایت کیا: جس بندے سے کوئی گناہ ہو جائے، پھر وہ اچھی طرح وضو کرے، اٹھ کر دو رکعت نماز پڑھے اور اللہ سے معافی مانگے تو اللہ تعالیٰ اسے ضرور بخش دیتا ہے۔ اس کے ساتھ دل سے سچی توبہ کی چار شرائط مکمل کریں: (۱) گناہ کو فوراً چھوڑنا، (۲) اس پر سچی ندامت، (۳) آئندہ نہ کرنے کا پختہ عزم، اور (۴) اگر کسی انسان کا حق مارا ہو تو وہ حق واپس کرنا یا معافی مانگنا۔',
          en: 'In Sunan Abi Dawood (1521, Sahih), Abu Bakr as-Siddiq (RA) transmitted the Prophet’s ﷺ promise: whenever someone sins, performs thorough Wudu, stands to pray two rakats, and seeks Allah’s forgiveness, Allah forgives them. Complete sincere Tawbah by: stopping the sin immediately, feeling genuine remorse, resolving never to return, and restoring any violated human rights.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        3,
        135,
        'اور وہ لوگ کہ جب ان سے کوئی بے حیائی کا کام ہو جائے یا اپنی جانوں پر ظلم کر بیٹھیں تو فوراً اللہ کو یاد کرتے ہیں اور اپنے گناہوں کی بخشش مانگتے ہیں۔',
        'And those who, when they commit an immorality or wrong themselves [by transgression], remember Allah and seek forgiveness for their sins.',
        {
          ur: 'آیتِ توبہ جس کی تلاوت نبی ﷺ نے صلوٰۃ التوبہ کی حدیث سنانے کے بعد فرمائی۔',
          en: 'The very Quranic verse the Prophet ﷺ recited alongside Salat al-Tawbah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-1521', {
        ur: 'وضو کر کے دو رکعت پڑھنے اور استغفار کرنے پر مغفرت کا قطعی نبوی وعدہ (صحیح حدیث)۔',
        en: 'Core Sahih Hadith establishing the two-rakat Prayer of Repentance.',
      }),
    ],
    faqs: [
      {
        id: 'tawbah-s-q1',
        question: { ur: 'اگر کسی سے بار بار ایک ہی گناہ ہو جائے اور پھر ندامت پر صلوٰۃ التوبہ پڑھے تو کیا قبول ہوگی؟', en: 'If someone falls back into a sin later despite sincere repentance, can they pray Salat al-Tawbah again?' },
        answer: {
          ur: 'جی ہاں! اللہ کی رحمت سے کبھی مایوس نہ ہوں (۳۹:۵۳)۔ جب بھی خطا ہو، ہر بار سچے دل اور ندامت کے ساتھ وضو کر کے صلوٰۃ التوبہ پڑھیں اور پختہ ارادہ کریں؛ شیطان انسان کو مایوس کر کے گناہ میں پھنسانا چاہتا ہے۔',
          en: 'Yes! Never despair of Allah’s mercy (Qur’an 39:53). Renew sincerity, Wudu, two rakats, and firm resolve every time you stumble.',
        },
        reference: 'Quran 39:53; Sahih Muslim (hadith of recurring sin & repentance)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سمجھنا کہ صلوٰۃ التوبہ صرف رمضان یا شبِ برات کی خاص رات ہی پڑھی جاتی ہے، یا اس میں خاص سورتوں کی شرط ہے۔', en: 'Restricting Salat al-Tawbah to specific nights of the year or thinking fixed Surahs are required.' },
        correction: {
          ur: 'جب بھی گناہ سرزد ہو، فوراً—دن ہو یا رات—کسی بھی سورت کے ساتھ ۲ رکعت پڑھ کر سچے دل سے رو کر معافی مانگیں۔',
          en: 'Pray it immediately any day or night after slipping, reciting whatever easy Surahs you know.',
        },
        reference: 'Sunan Abi Dawood 1521',
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'بندوں کے حقوق صرف نماز سے معاف نہیں ہوتے', en: 'Human Rights Must Be Restored Separately' },
        body: {
          ur: 'اگر کسی کا قرض دبایا، چوری کی یا عزت کو نقصان پہنچایا تو صلوٰۃ التوبہ کے ساتھ اس شخص کا حق لوٹانا یا معاف کروانا بھی توبہ کی لازمی شرط ہے۔',
          en: 'Alongside praying for Allah’s pardon, settle debts, return stolen items, or seek forgiveness from wronged individuals.',
        },
      },
    ],
    researchSources: makeResearchSources('salat ul tawbah ka tariqa', 'Salat al-Tawbah Method', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 12. QAZA NAMAZ MASAIL
  {
    id: 'qaza-namaz-masail',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'قضا نمازوں کے مسائل، نیند یا بھول پر فوراً ادائیگی اور قضا عمری کی حقیقت',
      en: 'Missed Prayers (Qaza): Genuine Oversleeping vs Intentional Neglect',
    },
    shortSubtitle: {
      ur: 'ترتیبِ قضا، سفر کی چھوٹی نمازیں قصر ہوں گی یا پوری، اور بدعتِ قضا عمری کی وضاحت',
      en: 'Order of making up prayers, travel Qaza counts & clarifying "Qaza-e-Umri" customs',
    },
    briefIntro: {
      ur: 'شرعی اصول کے مطابق کسی مسلمان کے لیے جان بوجھ کر نماز قضا کرنا حرام ہے۔ البتہ نیند یا بھول جانے کی صورت میں یا گزشتہ غفلت کے سالوں کی تلافی کے لیے شریعت نے واضح اصول بیان فرمائے ہیں۔',
      en: 'Deliberately delaying Salah past its window is forbidden; yet when someone oversleeps, forgets, or returns to consistent practice after past neglect, clear Prophetic and juristic rules govern makeup prayers (Qaza).',
    },
    explanationSections: [
      {
        id: 'qaza-rules-genuine-neglect',
        heading: { ur: 'قضا نمازوں کے بنیادی احکام', en: 'Core Rules for Making Up Missed Prayers' },
        body: {
          ur: 'صحیح بخاری (۵۹۷) میں نبی ﷺ نے فرمایا: جو شخص سو جائے یا نماز پڑھنا بھول جائے تو اس کا کفارہ یہی ہے کہ جب یاد آئے فوراً پڑھ لے۔ اس حوالے سے اہم مسائل درج ذیل ہیں:',
          en: 'Bukhari 597 states: "Whoever sleeps past a prayer or forgets it, its expiation is to pray it as soon as he remembers." Key clarifications:',
        },
        bullets: [
          {
            ur: 'صرف فرائض (اور وتر) کی قضا: گزشتہ چھوٹی ہوئی نمازوں میں صرف پانچوں وقت کے فرض (اور وتر—فقہِ حنفی کے نزدیک) قضا کیے جاتے ہیں؛ سنتوں اور نوافل کی قضا نہیں (سوائے فجر کی ۲ سنت اگر طلوع کے بعد فوری قضا کر رہے ہوں)۔',
            en: 'Only Fard (+ Witr in Hanafi fiqh): Make up missed Fard rakats (never regular Sunnahs, except Fajr Sunnah if praying shortly after sunrise).',
          },
          {
            ur: 'سفر میں چھوٹی ہوئی نماز کی قضا: اگر سفر میں ظہر، عصر یا عشاء چھوٹی اور گھر آ کر قضا کر رہے ہیں تو ۲ رکعت (قصر) ہی قضا ہوگی؛ اور اگر مقیم حالت کی ۴ رکعت قضا سفر میں پڑھ رہے ہیں تو ۴ ہی پڑھنی ہوگی (کیونکہ قضا اسی حالت کی مثل ادا ہوتی ہے جس میں واجب ہوئی تھی)۔',
            en: 'Travel vs Resident Makeup: A 4-rakat prayer missed during travel is made up as 2 rakats (Qasr) even at home; one missed at home is made up as 4 rakats.',
          },
          {
            ur: 'گزشتہ سالوں کی ترک شدہ نمازیں اور "قضا عمری" کا رواج: جمہور ائمہ (حنفی، مالکی، شافعی، حنبلی) کی اکثریت پرانے سالوں کی جان بوجھ کر چھوڑی نمازوں کا اندازہ لگا کر ہر وقت کی قضا ادا کرنے کا حکم دیتی ہے (تاکہ ذمہ بری ہو)، جبکہ بعض سلف علماء (جیسے ابن تیمیہؒ، ابن حزمؒ) کا قول ہے کہ جان بوجھ کر چھوڑی نماز کا کفارہ سچی توبہ، استغفار اور کثرتِ نوافل ہے۔ نیز رمضان کے آخری جمعہ (جمعۃ الوداع) کو محض ایک ۴ رکعت "قضا عمری" پڑھ کر ساری زندگی کی نمازیں معاف سمجھ لینا بالکل جھوٹی اور بے بنیاد رسم ہے—اس سے پچھلی نمازیں ہرگز ادا نہیں ہوتیں!',
            en: 'Years of Past Neglect & "Qaza-e-Umri" Myth: The four Sunni schools require sincerely estimating and gradually praying missed Fard prayers alongside current prayers (while a few classical jurists like Ibn Taymiyyah prescribed sincere Tawbah + abundant Nafl for deliberate abandonment). Importantly, the popular custom of offering a special 4-rakat "Qaza-e-Umri" on the last Friday of Ramadan thinking it wipes out decades of missed prayers is completely baseless and fabricated.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        20,
        14,
        'اور میری یاد کے لیے نماز قائم کیجیے۔',
        'And establish prayer for My remembrance.',
        {
          ur: 'اس آیت کی تلاوت نبی ﷺ نے سونے یا بھول جانے پر یاد آتے ہی قضا پڑھنے کی دلیل کے طور پر فرمائی (صحیح مسلم ۶۸۴)۔',
          en: 'Verse cited by the Prophet ﷺ when teaching immediate makeup upon remembering.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-597', {
        ur: 'نیند یا نسیان کی وجہ سے رہ جانے والی نماز کا وقت یاد آتے ہی شروع ہو جاتا ہے، کوئی اور کفارہ نہیں۔',
        en: 'Unconditional Prophetic rule to pray missed Salah the instant one remembers or wakes up.',
      }),
    ],
    faqs: [
      {
        id: 'qaza-q1',
        question: { ur: 'اگر کسی کی سالوں کی قضا نمازیں باقی ہوں تو وہ روزانہ کس طرح ادا کرے؟', en: 'What is a practical schedule to gradually clear months or years of missed prayers?' },
        answer: {
          ur: 'سب سے آسان اور حوصلہ افزا طریقہ یہ ہے کہ ہر وقت کی فرض نماز کے ساتھ ایک یا دو قضا نمازیں (مثلاً آج کے ظہر کے ساتھ ایک قضا ظہر کے ۴ فرض) ادا کرتے جائیں۔ نہایت سہولت سے چند مہینوں یا سال میں پورا حساب پورا ہوتا چلا جاتا ہے، اور ساتھ توبہ و نوافل بھی جاری رکھیں۔',
          en: 'Pair one missed prayer of each kind alongside every daily prayer you offer today (e.g., 1 makeup Fajr after Fajr, 1 makeup Zuhr after Zuhr) steadily until your estimate is cleared.',
        },
        reference: 'Gradual scheduling recommended by classical jurists',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جمعۃ الوداع کے دن ایک مخصوص نفل پڑھ کر زندگی بھر کی قضا نمازیں معاف سمجھ لینا۔', en: 'Believing a fabricated "Qaza-e-Umri" prayer on the last Friday of Ramadan erases years of skipped prayers.' },
        correction: {
          ur: 'یہ بالکل جھوٹی اور من گھڑت روایت ہے؛ ہر وقت کی فرض نماز کا حساب الگ ہے اور سچی توبہ و حقیقی قضا کے سوا کوئی شارٹ کٹ نہیں۔',
          en: 'No single prayer wipes out decades of missed Fard prayers; repent sincerely and follow a steady, honest makeup plan.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'مکروہ اوقات میں قضا نہ پڑھیں', en: 'Avoid the Three Prohibited Solar Moments for Qaza' },
        body: {
          ur: 'عصر کے بعد یا فجر کے بعد عام اوقات میں قضا نماز پڑھنے میں کوئی حرج نہیں (جب تک سورج ٹھیک طلوع یا عین غروب نہ ہو رہا ہو)۔ عین طلوع، عین زوال اور عین غروب کے مختصر لمحات سے بچ کر قضا ادا کریں۔',
          en: 'You may pray Qaza after Fajr or Asr (outside the few exact minutes of sunrise, zenith, and sunset).',
        },
      },
    ],
    researchSources: makeResearchSources('qaza namaz padhne ka tariqa', 'Missed Prayers (Qaza)', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 13. NAMAZ SAFAR QASR JAMA
  {
    id: 'namaz-safar-qasr-jama',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'سفر میں قصر نماز اور دو نمازوں کو جمع کرنے (جمع بین الصلاتین) کے احکام',
      en: 'Travel Prayer: Shortening (Qasr) & Combining Two Prayers (Jama’)',
    },
    shortSubtitle: {
      ur: 'مسافتِ سفر، کتنے دن قیام پر قصر ختم ہوگا، اور کن نمازوں میں قصر و جمع ہوتا ہے',
      en: 'Travel distance (~78–80 km), stay limits, 2 rakats for Zuhr/Asr/Isha & combining rules',
    },
    briefIntro: {
      ur: 'سفر مشقت کی حالت ہے جس میں اللہ تعالیٰ نے چار رکعت والی نمازوں کو دو رکعت (قصر) کرنے کا عظیم صدقہ و رخصت عطا فرمائی ہے (مسلم ۶۸۶)۔ کن نمازوں میں قصر ہوتا ہے، کب سے شروع ہوتا ہے اور دو نمازیں کب جمع کی جا سکتی ہیں—یہ سب سمجھنا ہر مسافر کے لیے نہایت اہم ہے۔',
      en: 'Travel hardship brings Allah’s cherished gift of shortening four-rakat prayers to two (Qasr) and permissibly combining paired prayers when moving.',
    },
    explanationSections: [
      {
        id: 'qasr-distance-duration',
        heading: { ur: 'قصر کے بنیادی اصول اور مسافت', en: 'Which Prayers Shorten, Distance & Duration' },
        body: {
          ur: 'جب آپ اپنے شہر یا گاؤں کی آبادی سے نکل کر تقریباً ۷۸ تا ۸۸ کلومیٹر (۴۸ شرعی میل / ۱۶ فرسخ) یا اس سے زیادہ کے سفر کا ارادہ کریں تو قصر شروع ہو جاتا ہے:',
          en: 'Once stepping outside your home city limits on a journey of roughly ~78–85 km (48 miles) or more:',
        },
        bullets: [
          {
            ur: 'کون سی نمازیں قصر ہوں گی؟ صرف چار رکعت والی فرض نمازیں—ظہر، عصر اور عشاء—دو دو رکعت پڑھی جائیں گی۔ فجر (۲ فرض) اور مغرب (۳ فرض) اور وتر پورے پڑھے جائیں گے، قصر نہیں ہوتے۔',
            en: 'Which Shorten? ONLY 4-rakat Fard prayers (Zuhr, Asr, Isha -> 2 each). Fajr (2), Maghrib (3), and Witr stay unchanged.',
          },
          {
            ur: 'قصر کی مدت (قیام کی نیت): اگر کسی دوسرے شہر میں مستقل ۴ دن (جمہور مالکی، شافعی، حنبلی) یا ۱۵ دن (فقہِ حنفی) سے کم ٹھہرنے کا ارادہ ہو تو آپ مسافر رہیں گے اور قصر کریں گے؛ اگر اس سے زیادہ قیام کی قطعی نیت ہو تو وہاں پہنچتے ہی مقیم شمار ہو کر پوری نماز پڑھیں گے۔',
            en: 'Length of Stay: If intending to stay fewer than 15 days (Hanafi) or fewer than 4 full days (Jumhur), keep shortening; if intending longer, pray full 4 rakats upon arrival. If stay length is uncertain ("maybe today or tomorrow"), keep praying Qasr even longer (Bukhari 1081).',
          },
          {
            ur: 'مقیم امام کے پیچھے مسافر: اگر مسافر مقیم امام کے پیچھے شامل ہو جائے (چاہے آخری رکعت میں) تو مقیم امام کی پیروی میں ۴ رکعت پوری پڑھنا لازم ہے (مسلم ۶۸۸)۔',
            en: 'Praying Behind a Resident Imam: A traveler joining a local mosque Imam MUST complete all 4 rakats with the Imam (Muslim 688).',
          },
        ],
      },
      {
        id: 'jama-combining-prayers',
        heading: { ur: 'دو نمازوں کو جمع کرنا (ظہر+عصر اور مغرب+عشاء)', en: 'Combining Paired Prayers During Travel (Jama’)' },
        body: {
          ur: 'سفر کے دوران (خصوصاً جب گاڑی، بس، ٹرین یا فلائٹ جاری ہو) ظہر اور عصر کو اکٹھا (خواہ ظہر کے وقت میں جمعِ تقدیم یا عصر کے وقت میں جمعِ تاخیر) اور مغرب و عشاء کو اکٹھا پڑھنا صحیح بخاری (۱۱۰۸) و مسلم سے ثابت ہے۔ البتہ فجر کو کبھی کسی نماز کے ساتھ اور عصر کو مغرب کے ساتھ جمع نہیں کیا جاتا۔ (فقہِ حنفی میں عام سفر کے دوران جمعِ صوری کی گنجائش لی جاتی ہے جبکہ حقیقی جمع صرف عرفات و مزدلفہ میں مانا جاتا ہے—تاہم فلائٹ یا مسلسل سفر میں صحیح احادیثِ جمع پر عمل کی واضح رخصت جمہور کے نزدیک موجود ہے)۔',
          en: 'During active transit, combining Zuhr + Asr (either at Zuhr time or Asr time) and Maghrib + Isha (at either window) is authentically established in Bukhari 1108 and Muslim. Fajr is never combined with anything, nor Asr with Maghrib.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        101,
        'اور جب تم زمین میں سفر کرو تو تم پر کوئی گناہ نہیں کہ نماز میں سے قصر (کمی) کر لو۔',
        'And when you travel throughout the land, there is no blame upon you for shortening the prayer.',
        {
          ur: 'سفر میں نماز قصر کرنے کی قرآنی دلیل—جسے حدیث نے ہر پُر امن و خوف والے سفر کے لیے صدقہ قرار دیا۔',
          en: 'Quranic basis for shortening 4-rakat prayers while traveling.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1108', {
        ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی ﷺ سفر میں جب روانہ ہوتے تو ظہر و عصر اور مغرب و عشاء کو جمع فرما لیا کرتے تھے۔',
        en: 'Clear authentic evidence of combining paired prayers during active travel.',
      }),
      hadithRef('muslim-qasr-safar', {
        ur: 'حضرت عمرؓ کے سوال پر نبی ﷺ نے فرمایا: قصر نماز اللہ کا تم پر صدقہ ہے، پس اس کے صدقے کو قبول کرو۔',
        en: 'Encourages gratefully accepting Allah’s concession of Qasr even in peaceful modern travel.',
      }),
    ],
    faqs: [
      {
        id: 'safar-q1',
        question: { ur: 'سفر میں فرضوں کے ساتھ سنتِ مؤکدہ کا کیا حکم ہے؟', en: 'Are regular Sunnah prayers prayed during travel Qasr?' },
        answer: {
          ur: 'سفر کے دوران (چلتے سفر میں) ظہر، مغرب اور عشاء کی سنتِ مؤکدہ چھوڑ دینا سنت سے ثابت ہے (بخاری ۱۱۰۱)؛ صرف فجر کی ۲ سنتیں اور وتر نبی ﷺ سفر میں بھی پڑھتے تھے۔ البتہ اگر منزل پر آرام سے ٹھہرے ہوں تو سنتیں و نوافل پڑھنا جائز ہے، حرج نہیں۔',
          en: 'While actively traveling, skipping Zuhr/Maghrib/Isha Sunnahs is Sunnah (Ibn Umar in Bukhari 1101)—keeping only Fajr 2 Sunnah and Witr. If relaxed at your hotel, optional prayers are completely fine.',
        },
        reference: 'Sahih al-Bukhari 1101',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'محض "اجازت" سمجھ کر قصر نہ کرنا بلکہ سفر میں جان بوجھ کر ۴ رکعت فرض پڑھ کر زیادہ ثواب سمجھنا۔', en: 'Intentionally praying full 4 rakats alone during travel thinking it earns double reward.' },
        correction: {
          ur: 'مسافر کی اصل نماز قصر (۲ رکعت) ہے؛ فقہِ حنفی میں تو تنہا مسافر پر قصر لازم (واجب) ہے اور جمہور کے ہاں سنتِ مؤکدہ و صدقۂ الٰہی ہے، اسے قبول کرنا افضل ہے۔',
          en: 'Accept Allah’s gift gratefully and pray 2 rakats (required in Hanafi fiqh and strongly emphasized Sunnah in Jumhur) whenever praying as a traveler.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سفر کی مدتِ قیام (۴ دن بمقابلہ ۱۵ دن)', en: '4 Days vs 15 Days Threshold' },
        body: {
          ur: 'متعین سفر کی مدت میں صحابہ و فقہاء کے اقوال میں لچک ہے: جمہور (مالکی، شافعی، حنبلی) ۴ دن سے کم اور احناف ۱۵ دن سے کم قیام پر قصر کے قائل ہیں؛ دونوں معتبر اجتہادات ہیں، اپنے معتمد فقہی اصول کی پابندی کریں۔',
          en: 'Stay thresholds (4 full days in Jumhur vs 15 days in Hanafi) reflect classical ijtihad; apply one consistently.',
        },
      },
    ],
    researchSources: makeResearchSources('safar mein qasr aur jama namaz', 'Qasr & Combining Prayers', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 14. BIMARI MEIN NAMAZ
  {
    id: 'bimari-mein-namaz',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'بیماری میں نماز کے احکام (کھڑے ہو کر، بیٹھ کر، کرسی پر یا اشارے سے)',
      en: 'Praying While Sick: Standing, Sitting, Chair & Bedridden Rulings',
    },
    shortSubtitle: {
      ur: 'صحیح بخاری ۱۱۱۶ کی ترتیب، کرسی پر نماز کا صحیح طریقہ اور آئی سی یو مریض کی رخصت',
      en: 'Bukhari 1116 progression, proper use of mosque chairs & praying with eye/head gestures',
    },
    briefIntro: {
      ur: 'جب تک عقل و ہوش قائم ہے نماز کسی مرض یا کمزوری میں معاف نہیں، لیکن اللہ تعالیٰ نے بیمار کے لیے اتنی آسانی رکھ دی کہ اگر وہ کھڑا نہ ہو سکے تو بیٹھ کر، اور بیٹھ نہ سکے تو کروٹ یا اشارے سے نماز پڑھ لے۔',
      en: 'As long as consciousness remains, Salah is never dropped—instead, Islam scales posture gracefully from standing, to sitting, to lying down.',
    },
    explanationSections: [
      {
        id: 'sick-prayer-ladder',
        heading: { ur: 'عمران بن حصینؓ کی صحیح حدیث میں بیان کردہ درجات (بخاری ۱۱۱۶)', en: 'The Three Postures Taught in Bukhari 1116' },
        body: {
          ur: 'نبی اکرم ﷺ نے حضرت عمران بن حصینؓ (جو بواسیر کے شدید مریض تھے) کو فرمایا: "کھڑے ہو کر نماز پڑھو؛ اگر طاقت نہ ہو تو بیٹھ کر پڑھو؛ اگر اس کی بھی طاقت نہ ہو تو پہلو کے بل لیٹ کر پڑھو۔" آج کے دور میں اس کے عملی اصول یہ ہیں:',
          en: 'Prophet Muhammad ﷺ instructed Imran ibn Husayn (RA): "Pray standing; if you are not able, pray sitting; if you are not able, pray on your side" (Bukhari 1116). Modern practical application:',
        },
        bullets: [
          {
            ur: '۱۔ کرسی پر نماز کا اہم قاعدہ: جو شخص تکبیرِ تحریمہ اور قیام کے وقت کھڑا ہو سکتا ہو (مثلاً صرف گھٹنوں کی وجہ سے زمین پر سجدہ نہیں کر سکتا)، اسے چاہیے کہ قیام اور رکوع کھڑے ہو کر کرے اور صرف تشہد و سجدے کے لیے کرسی پر بیٹھے! شروع ہی سے ساری نماز کرسی پر بیٹھ کر پڑھنا صرف اسی کے لیے جائز ہے جو کھڑا بھی نہ ہو سکے یا کھڑے ہونے سے مرض بڑھے۔',
            en: '1. Using a Chair Correctly: If your knees prevent sitting/prostrating on the floor yet you CAN stand comfortably, stand for Takbeer, Qira’at, and Ruku—sitting down onto the chair ONLY for Sajdah and Tashahhud! Remaining seated the whole time when able to stand voids an obligatory pillar (Qiyam).',
          },
          {
            ur: '۲۔ زمین پر بیٹھ کر یا کرسی پر جھکنا: بیٹھ کر رکوع میں تھوڑا جھکیں اور سجدے میں رکوع سے زیادہ نیچے جھکیں (ہوا میں تکیہ اٹھا کر پیشانی لگانا ہرگز ضروری یا مسنون نہیں بلکہ صرف اشارے سے سر جھکانا کافی ہے)۔',
            en: '2. Bowing From a Chair: Lean forward slightly for Ruku and lean noticeably deeper for Sajdah; you do NOT need to lift a pillow or table up to your forehead.',
          },
          {
            ur: '۳۔ بے ہوشی یا کوما: اگر مریض کئی دن مکمل بے ہوش (کوما) رہے تو ہوش میں آنے کے بعد جمہور (مالکی، شافعی، حنبلی اور اکثر احناف جب ۶ نمازوں سے زائد گزریں) کے نزدیک ان بے ہوشی کے دنوں کی قضا واجب نہیں رہتی؛ البتہ جب ہوش ہو تو آنکھ یا سر کے اشارے سے نماز پڑھے۔',
            en: '3. Coma / Unconsciousness: Prayers missed during sustained medical unconsciousness/anesthesia beyond a day are generally excused (except simple brief sedation after waking promptly).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        64,
        16,
        'پس جہاں تک تم سے ہو سکے اللہ سے ڈرو (استطاعت کے مطابق عمل کرو)۔',
        'So fear Allah as much as you are able.',
        {
          ur: 'ہر جسمانی عذر میں استطاعت کے بقدر ادائیگی کا جامع قرآنی قانون۔',
          en: 'Establishes capability as the threshold for physical posture.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1116', {
        ur: 'بیمار شخص کے لیے کھڑے ہو کر، عجز پر بیٹھ کر اور اس سے عجز پر پہلو کے بل نماز پڑھنے کی صریح نبوی ترتیب۔',
        en: 'Definitive prophetic hierarchy for prayer during illness.',
      }),
    ],
    faqs: [
      {
        id: 'bimari-q1',
        question: { ur: 'مسجد میں کرسی صف میں کس جگہ رکھی جائے تاکہ دوسرے نمازیوں کو تکلیف نہ ہو؟', en: 'Where should a prayer chair be aligned inside a congregational mosque row?' },
        answer: {
          ur: 'اگر پوری نماز کرسی پر بیٹھ کر پڑھ رہے ہیں تو کرسی کی پچھلی ٹانگیں صف کی لکیر پر رکھیں تاکہ پیچھے والوں کو سجدے کی جگہ ملے؛ اور اگر کھڑے ہو کر پڑھتے ہیں تو پاؤں صف کے ساتھ ملائیں۔ سب سے بہتر ہے کہ کرسی صف کے بالکل کنارے پر رکھی جائے تاکہ صف کا تسلسل نہ ٹوٹے۔',
          en: 'Place chairs cleanly at the edge/end of the row so continuity isn’t broken, aligning the chair so it neither pushes into the person behind when they prostrate nor blocks the row.',
        },
        reference: 'Fiqh of straightening congregational rows',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جو لوگ چل پھر کر خود مسجد تک آ سکتے ہیں اور قیام پر قادر ہیں، محض گھٹنے موڑنے میں تکلیف کی وجہ سے تکبیرِ تحریمہ سے سلام تک کرسی پر بیٹھے رہنا۔', en: 'Staying seated on a chair from Takbeer to Tasleem despite being fully able to stand for Qira’at.' },
        correction: {
          ur: 'جب تک کھڑا ہونا ممکن ہو فرض نماز میں قیام فرض ہے؛ قیام اور رکوع کھڑے ہو کر کریں اور صرف سجدے و جلسے کے لیے کرسی پر بیٹھیں۔',
          en: 'Standing is a pillar whenever physically possible; stand for Qira’at/Ruku and use the chair for Sajdah/sitting.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'ہسپتال میں بیماری کے وقت دو نمازیں جمع کرنے کی اجازت', en: 'Combining Paired Prayers During Severe Illness' },
        body: {
          ur: 'اگر شدید بیماری، ڈائیلاسز، طویل سرجری یا سخت کمزوری میں ہر وقت الگ وضو و تیاری ممکن نہ ہو تو اکثر علماء (حنابلہ، مالکیہ و متعدد محققین) مریض کے لیے ظہر+عصر یا مغرب+عشاء کو جمع کر لینے کی رخصت دیتے ہیں تاکہ کوئی نماز ترک نہ ہو۔',
          en: 'Severely ill or hospitalized patients undergoing long procedures may combine Zuhr/Asr or Maghrib/Isha to avoid missing prayers.',
        },
      },
    ],
    researchSources: makeResearchSources('bimari mein namaz kursi par', 'Praying While Sick', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 15. JAMAAT IMAM MUQTADI
  {
    id: 'jamaat-imam-muqtadi',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'باجماعت نماز میں امام اور مقتدی کے تفصیلی مسائل',
      en: 'Detailed Imam & Muqtadi (Follower) Rulings in Congregational Salah',
    },
    shortSubtitle: {
      ur: 'امامت کا سب سے زیادہ حقدار کون، دو افراد کی جماعت کی ترتیب اور امام سے سبقت کی ممانعت',
      en: 'Criteria for leading prayer, 2-person row alignment, Masbooq completion & never preceding the Imam',
    },
    briefIntro: {
      ur: 'اسلام کی اجتماعی روح باجماعت نماز میں نظر آتی ہے۔ امام اور مقتدی کے حقوق و فرائض، اکیلا مقتدی کہاں کھڑا ہو، اور دیر سے آنے والا اپنی باقی رکعتیں کیسے پوری کرے—یہ تمام مسائل ہر نمازی کی روزمرہ ضرورت ہیں۔',
      en: 'Congregational prayer shines when both Imam and followers know their roles: who deserves to lead, how 2 people form a row, and why never moving ahead of the Imam matters.',
    },
    explanationSections: [
      {
        id: 'imam-follower-rules',
        heading: { ur: 'امامت کا حق، صف کی ترتیب اور مقتدی کے آداب', en: 'Leadership Qualifications, Row Positions & Following Rules' },
        body: {
          ur: 'صحیح احادیث سے جماعت کے درج ذیل قوانین ثابت ہیں:',
          en: 'Authentic Sunnah governs Jamaat etiquette cleanly:',
        },
        bullets: [
          {
            ur: 'امامت کا زیادہ حقدار (مسلم ۶۷۳): لوگوں کی امامت وہ کرائے جو کتاب اللہ (قرآن) کا سب سے زیادہ پڑھنے والا/عالم ہو، پھر سنت کا عالم ہو—اور کسی کے گھر یا مقررہ مسجد کے امام کے ہوتے ہوئے اس کی اجازت کے بغیر کوئی آگے نہ بڑھے۔',
            en: 'Who Should Lead (Muslim 673): The best versed in Qur’an recitation, then knowledge of Sunnah; always respect a mosque’s appointed Imam or host in their home.',
          },
          {
            ur: 'صرف دو افراد ہوں (امام + ۱ مقتدی): مقتدی امام کے بالکل دائیں جانب تھوڑا سا پیچھے (یعنی برابر یا ایڑی ہلکی سی پیچھے) کھڑا ہو (بخاری ۶۹۷)۔ اگر کوئی تیسرا آ جائے تو مقتدی پیچھے ہٹ جائے یا امام آگے بڑھ جائے تاکہ دونوں پیچھے صف بنائیں۔ اکیلے صف کے پیچھے کھڑا ہونے سے بچیں (جب تک جگہ نہ ملے)۔',
            en: '2-Person Jamaat: One male follower stands directly to the right of the Imam (Bukhari 697). If a 3rd arrives, the follower steps back politely to form a back row.',
          },
          {
            ur: 'امام سے آگے نہ بڑھیں: تکبیر، رکوع، سجدہ یا سلام میں امام سے پہلے حرکت کرنا سخت منع ہے (بخاری ۶۸۹، مسلم ۴۲۷)؛ ہمیشہ امام کے مکمل حرکت کر لینے اور اللہ اکبر کہنے کے فوراً بعد عمل کریں۔',
            en: 'Never Precede the Imam: Move only right AFTER the Imam finishes his Takbeer and posture transition—never race ahead into Ruku or Sajdah before him.',
          },
          {
            ur: 'مسبوق کی بقیہ نماز: امام دونوں طرف سلام پھیر لے تو کھڑے ہو کر اپنی چھوٹی ہوئی رکعتیں مکمل کریں؛ جو رکعتیں امام کے ساتھ مل گئیں وہ آپ کی پہلی شمار ہو چکی ہیں اس لیے باقی رکعتوں کی قراءت و تشہد اسی حساب سے پوری کریں (البتہ فقہِ حنفی میں مسبوق اپنی چھوٹی رکعتوں کو قراءت کے اعتبار سے شروع کی رکعتیں مان کر سورت ملائے، اور نشست کے اعتبار سے آخر شمار کرے—مثلاً مغرب کی آخری رکعت میں شامل ہونے والا کھڑے ہو کر ۱ رکعت فاتحہ مع سورت پڑھ کر تشہد بیٹھے گا اور پھر تیسری میں بھی فاتحہ مع سورت پڑھ کر سلام پھیرے گا)۔',
            en: 'Completing Missed Rakats (Masbooq): Wait until the Imam completes both Tasleems, stand up without saying Tasleem, and finish the missing rakats ("What you caught, pray; what you missed, complete," Bukhari 635).',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        2,
        43,
        'اور رکوع کرنے والوں کے ساتھ (باجماعت) رکوع کرو۔',
        'And bow with those who bow.',
        {
          ur: 'باجماعت نماز میں شامل ہو کر مل کر عبادت کرنے کی قرآنی ترغیب۔',
          en: 'Direct Quranic command encouraging collective prayer.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-635', {
        ur: 'نبی ﷺ نے فرمایا: نماز کے لیے وقار و سکون سے آؤ؛ امام کے ساتھ جو حصہ پا لو وہ پڑھ لو اور جو رہ جائے اسے بعد میں پورا کر لو۔',
        en: 'Universal rule for latecomers finishing missed rakats calmly.',
      }),
      hadithRef('bukhari-688', {
        ur: 'امام پیروی کے لیے بنایا گیا ہے—جب وہ تکبیر کہے تو کہو، جب رکوع کرے تو رکوع کرو۔',
        en: 'Mandates disciplined synchronization behind the Imam.',
      }),
    ],
    faqs: [
      {
        id: 'jamaat-d-q1',
        question: { ur: 'اگر پچھلی صف میں کوئی جگہ نہ ملے اور کوئی اکیلا کھڑا ہو تو کیا وہ اگلی صف سے کسی کو کھینچ لے؟', en: 'If the front row is completely full, should a lone latecomer pull someone backward out of it?' },
        answer: {
          ur: 'صف سے کسی کو پیچھے کھینچنے والی روایت ضعیف ہے اور اس سے نمازی کی توجہ و اگلی صف میں خلل پڑتا ہے! صحیح فقہ و تحقیق (اور شیخ ابن بازؒ و ابن عثیمینؒ) کے مطابق پہلے صف کے دائیں بائیں کہیں گنجائش دیکھیں یا کرسیوں کے پاس جگہ بنائیں؛ اگر بالکل کوئی جگہ نہ ملے تو مجبوری میں صف کے پیچھے اکیلے کھڑے ہو کر نماز پڑھ لینے سے نماز درست ہو جاتی ہے (قرآن ۶۴:۱۶)۔',
          en: 'Reports about pulling a person backward from the front row are weak and disrupt that person’s row. Always look carefully for any gap first; if the row is genuinely wall-to-wall packed, praying directly behind the row out of necessity is valid (Qur’an 64:16).',
        },
        reference: 'Quran 64:16; scholarly verification on Weak pulling hadith',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'امام کے "السلام علیکم ورحمۃ اللہ" پہلی طرف کہتے ہی مسبوق کا فوری کھڑے ہو جانا۔', en: 'Jumping straight up the moment the Imam says the first Tasleem to the right.' },
        correction: {
          ur: 'انتظار کریں کہ امام دونوں طرف سلام پھیر کر نماز سے باہر نکل آئے (اور اطمینان ہو کہ سجدہ سہو نہیں)، پھر اپنی چھوٹی رکعتوں کے لیے اٹھیں۔',
          en: 'Wait until the Imam turns left for the second Tasleem before standing up to complete your remaining rakats.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'ہاتھوں سے "صف برابر کرو" کے بجائے عملاً قدم و کندھے ملانا', en: 'Alignment Point: Heels & Shoulders Together' },
        body: {
          ur: 'جماعت میں صف سیدھی کرنے کا معیار ٹخنوں (یا ایڑیوں) اور کندھوں کو ایک سیدھ میں لانا ہے، نہ کہ صرف جوتوں یا قالین کی لکیر سے پنجے باہر نکالنا یا قدم پر قدم چڑھانا۔',
          en: 'Align shoulders and heels softly side-by-side without painfully stomping neighbors’ feet.',
        },
      },
    ],
    researchSources: makeResearchSources('imam aur muqtadi ke masail', 'Imam & Muqtadi Rulings', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 16. MASJID MEIN NAMAZ (SUTRAH)
  {
    id: 'masjid-mein-namaz',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'مسجد میں نماز، سترہ (Sutrah) کے احکام اور نمازی کے آگے سے گزرنے کی وعید',
      en: 'Praying in the Mosque & Rules of the Sutrah (Prayer Barrier)',
    },
    shortSubtitle: {
      ur: 'نماز کے سامنے رکاوٹ (سترہ) رکھنا، آگے سے گزرنے کا گناہ اور مقتدی کے لیے امام کا سترہ',
      en: 'Setting a Sutrah, Imam’s Sutrah covering all followers & preventing passersby',
    },
    briefIntro: {
      ur: 'جب مسلمان مسجد یا کھلی جگہ اکیلا نماز پڑھے تو اس کے آگے کوئی ستون، دیوار یا سترہ ہونا نہایت اہم سنت ہے تاکہ اس کی توجہ محفوظ رہے اور گزرنے والے لوگ سخت گناہ سے بچ سکیں۔',
      en: 'When praying individually or leading prayer, placing a Sutrah (pillar, wall, chair back) directly in front protects one’s focus and shields others from the grave sin of walking across an active prayer space.',
    },
    explanationSections: [
      {
        id: 'sutrah-mosque-rulings',
        heading: { ur: 'سترہ کی سنت، مقدار اور مقتدی کا حکم', en: 'Rules of Placing a Sutrah & Passing Across' },
        body: {
          ur: 'صحیح بخاری و مسلم سے سترہ کے درج ذیل قوانین واضح ہوتے ہیں:',
          en: 'Authentic narrations set clear, considerate guidelines:',
        },
        bullets: [
          {
            ur: '۱۔ سترہ کیا ہو سکتا ہے؟ مسجد کا ستون، دیوار، کرسی، یا زمین پر کھڑا بیگ جو کم از کم ایک ہاتھ (تقریباً ایک بالشت/کجاوے کی لکڑی) کے برابر اونچا ہو؛ نمازی اس کے اتنا قریب کھڑا ہو کہ سجدے کی جگہ اور سترہ کے درمیان صرف ایک بکری کے گزرنے جتنا (تقریباً تین ہاتھ) فاصلہ رہے (مسلم ۵۰۸)۔',
            en: '1. What Forms a Sutrah: A mosque pillar, wall, chair, or backpack roughly a forearm’s height placed close enough to your prostration spot that only minimal space separates them.',
          },
          {
            ur: '۲۔ امام کا سترہ مقتدیوں کے لیے کافی ہے: جماعت کی نماز میں صرف امام کا سترہ کافی ہوتا ہے؛ اس لیے اگر صفوں کے درمیان سے کسی کی وضو ٹوٹنے یا مجبوری کی وجہ سے نکلنا ہو تو مقتدیوں کے آگے سے گزرنا جائز ہے (بخاری ۴۹۳، ابن عباسؓ کی روایت)۔',
            en: '2. The Imam’s Sutrah Covers Everyone: In congregation, the Imam’s Sutrah covers all rows behind him; passing calmly between rows when necessary (e.g., if Wudu breaks) is permissible (Bukhari 493).',
          },
          {
            ur: '۳۔ سجدے کی جگہ اور قدموں کے درمیان سے گزرنے کا گناہ (بخاری ۵۱۰): تنہا نمازی (یا امام) کے سامنے سجدے کی جگہ تک اگر کوئی عمداً گزرے تو اس پر سخت گناہ ہے—اگر وہ جانتا کہ اس کا کتنا گناہ ہے تو ۴۰ (دن/مہینے/سال) کھڑا رہنا گوارا کر لیتا! البتہ نمازی بھی ایسی جگہ یا راستے کے بیچ کھڑا نہ ہو جہاں لوگوں کے نکلنے کا دروازہ بند ہو جائے۔',
            en: '3. Sin of Walking Directly Across: Bukhari 510 warns severely against walking in front of an individual worshipper (within their prostration zone). Equally, worshippers should avoid praying directly across busy doorways without placing a Sutrah.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        24,
        36,
        'ان گھروں (مساجد) میں جنہیں بلند رکھنے اور جن میں اپنا نام یاد کیے جانے کا اللہ نے حکم دیا ہے۔',
        '[Such niches are] in houses [i.e., mosques] which Allah has ordered to be raised and that His name be mentioned therein.',
        {
          ur: 'مساجد کی عظمت و تعظیم اور ان میں سکون و ادب قائم رکھنے کا قرآنی حکم۔',
          en: 'Elevates the reverence and orderly calm expected inside mosques.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-510', {
        ur: 'نمازی کے آگے سے گزرنے والے پر سخت نبوی وعید کہ اگر اسے گناہ کا اندازہ ہوتا تو چالیس تک انتظار کر لیتا۔',
        en: 'Warns strongly against walking directly in front of someone praying.',
      }),
      hadithRef('bukhari-444', {
        ur: 'مسجد میں داخل ہو کر دو رکعت تحیۃ المسجد ستون یا دیوار کے سامنے ادا کرنا۔',
        en: 'Links entering the mosque cleanly with respectful two-rakat greeting.',
      }),
    ],
    faqs: [
      {
        id: 'sutrah-q1',
        question: { ur: 'اگر مسجد میں بہت سے نمازی سنتیں پڑھ رہے ہوں اور آپ کے نکلنے کا راستہ بند ہو تو کیسے گزریں؟', en: 'What if a worshipper has no Sutrah and blocks an exit while praying Sunnah?' },
        answer: {
          ur: 'ان کی سجدہ گاہ سے آگے کی طرف سے گھوم کر نکلیں، یا اگر سامنے کوئی چیز (چادر، ٹوپی یا تپائی) رکھ کر ہٹ سکتے ہیں تو سترہ رکھ کر نکل جائیں—تاہم تنہا نمازی کی سجدہ گاہ (جہاں اس کی نظر پڑتی ہے) کے اندر سے نہ گزریں، خصوصاً حرمِ مکی کی شدید بھیڑ کے استثناء کے علاوہ۔',
          en: 'Walk calmly well beyond their prostration spot (outside the prayer mat boundary), or avoid stepping across their prostration space. Praying worshippers should deliberately stand behind a pillar or chair so people aren’t trapped!',
        },
        reference: 'Fiqh of Masjid crowd accommodation & Sutrah',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'خالی مسجد میں ستون یا دیوار موجود ہونے کے باوجود عین دروازے کے راستے کے درمیان کھڑے ہو کر سنتیں شروع کر دینا۔', en: 'Standing in the middle of a main aisle or doorway to pray Sunnah despite open walls and pillars nearby.' },
        correction: {
          ur: 'ہمیشہ دیوار، ستون یا کرسی کو اپنے آگے (سترہ) رکھ کر سنتیں پڑھیں تاکہ کوئی آپ کے آگے سے گزر کر گناہ میں نہ پڑے۔',
          en: 'Always step behind a pillar, wall, or chair before starting Sunnah prayers inside a mosque.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'سجدے کی جگہ سے گزرنے پر کسی کے پیچھے نماز نہیں ٹوٹتی', en: 'Does Someone Walking Past Break Your Prayer?' },
        body: {
          ur: 'اگر آپ نماز پڑھ رہے ہوں اور کوئی لاپرواہی سے آگے سے گزر جائے تو ہاتھ سے ہلکا سا روک دیں—تاہم اس کے گزرنے سے نمازی کی اپنی نماز نہیں ٹوٹتی، گناہ گزرنے والے پر ہوتا ہے (مگر جہاں تک ہو سکے سترہ رکھ کر خود اس کی حفاظت کریں)۔',
          en: 'Gently signal a passerby to stop if reachable; even if someone slips through, your prayer remains valid.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein sutrah ke masail', 'Mosque & Sutrah Rules', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 17. AURTON KI NAMAZ
  {
    id: 'aurton-ki-namaz',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'خواتین کی نماز سے متعلق مسائل (مسنون طریقہ، ستر، مسجد اور فقہی وضاحت)',
      en: 'Women’s Prayer Guidelines: Modesty, Posture, Mosque Attendance & Rulings',
    },
    shortSubtitle: {
      ur: 'کیا مرد و عورت کی نماز کا بنیادی طریقہ ایک ہے؟ حیا کا لباس، مسجد میں حاضری اور حیض کی رخصت',
      en: 'Prophetic universality of Salah steps, Awrah in prayer, attending the mosque & Fiqh notes',
    },
    briefIntro: {
      ur: 'نماز کے بنیادی ارکان، تکبیر، قراءت، رکوع، سجدے اور تشہد میں مرد اور عورت دونوں کے لیے نبی اکرم ﷺ نے ایک ہی کامل نمونہ فرمایا ہے ("صلوا کما رأیتمونی اصلی")۔ ساتھ ہی خواتین کے ستر، گھر بمقابلہ مسجد اور حیض کے خصوصی مسائل جاننا ضروری ہے۔',
      en: 'The core pillars, recitations, and Sunnah movements of Salah apply equally to men and women under the universal command "Pray as you have seen me praying." Meanwhile, women’s dress boundaries and mosque rulings carry clear prophetic guidance.',
    },
    explanationSections: [
      {
        id: 'women-salah-core-unity',
        heading: { ur: 'نماز کا بنیادی طریقہ اور فقہاء کی آراء', en: 'Core Method of Salah & Juristic Perspectives on Posture' },
        body: {
          ur: 'امام بخاریؒ اور محدثین (نیز حضرت ام درداءؓ کا عمل) فرماتے ہیں کہ نماز کے بنیادی طریقے (ہاتھ باندھنا، رکوع، سجدہ، تشہد) میں مرد اور عورت یکساں ہیں کیونکہ صحیح حدیث میں الگ طریقہ وارد نہیں ہوا۔ البتہ چاروں فقہی مذاہب (حنفی، شافعی، مالکی، حنبلی) کی کتب میں اس بات کا استحباب لکھا ہے کہ عورت کے لیے زیادہ ستر و سمٹاؤ بہتر ہے (مثلاً کہنیاں پہلو سے ملا کر رکھنا، اور حنفی فقہ میں پاؤں دائیں طرف نکال کر بیٹھنا)؛ تاہم اصل بات یہ ہے کہ رکوع میں کمر سیدھی ہو اور سجدہ سات اعضاء پر اطمینان سے ہو۔',
          en: 'All Hadith scholars (including Imam al-Bukhari quoting Umm al-Darda RA) affirm that men and women share the same Prophetic actions in Salah—from Takbeer and standing to Ruku, Sajdah, and Tashahhud. Classical Hanafi, Shafi’i, and Hanbali manuals also permit or encourage slightly tucked postures (keeping arms closer to sides) solely out of modesty when praying near others, while keeping Ruku level and Sajdah resting properly on the seven contact points.',
        },
        bullets: [
          {
            ur: 'نماز میں عورت کا ستر: چہرہ اور کلائیوں تک ہتھیلیوں کے علاوہ پورا جسم (بشمول بال، کان، گردن اور پنڈلیاں) ڈھکا ہونا فرض ہے (ابو داؤد ۶۴۱، صحیح)۔ فقہِ حنفی میں پاؤں کھلے رہنے کی اجازت ہے، جبکہ جمہور پاؤں بھی ڈھانپنے کا کہتے ہیں—جرابیں پہننا سب سے بہتر ہے۔',
            en: 'Awrah in Prayer: Every part except the face and hands up to wrists must be covered decently with loose, opaque clothing—no exposed hair strands, neck, or ankles (wear socks or a long skirt to fulfill all schools).',
          },
          {
            ur: 'مسجد میں حاضری (بخاری ۹۰۰): نبی ﷺ نے فرمایا: اللہ کی بندیوں کو اللہ کی مساجد سے مت روکو (جب وہ باپردہ اور خوشبو سے پاک ہو کر آئیں)، البتہ گھر کے اندرونی حصے میں عورت کی انفرادی نماز مسجد سے بھی زیادہ افضل ہے (ابو داؤد ۵۷۰)۔',
            en: 'Mosques vs Home: Bukhari 900 forbids barring women from mosques when modest and unperfumed, while Abu Dawood 570 notes a woman’s private home prayer carries even greater personal reward.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        33,
        35,
        'بیشک مسلمان مرد اور مسلمان عورتیں، مومن مرد اور مومن عورتیں، عبادت گزار مرد اور عبادت گزار عورتیں۔۔۔ اللہ نے ان کے لیے مغفرت اور بڑا اجر تیار کر رکھا ہے۔',
        'Indeed, the Muslim men and Muslim women, the believing men and believing women, the obedient men and obedient women... Allah has prepared for them forgiveness and a great reward.',
        {
          ur: 'عبادات اور اجر و تقویٰ میں مرد اور عورت کے مساوی شرعی مقام کا قرآنی اعلان۔',
          en: 'Establishes complete spiritual equality of men and women in obedience and prayer.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-631', {
        ur: 'نبی ﷺ کا عام حکم: اسی طرح نماز پڑھو جس طرح تم نے مجھے پڑھتے دیکھا—جو مرد و زن دونوں کے لیے اصل دلیل ہے۔',
        en: 'Universal prophetic standard governing every believer’s prayer.',
      }),
      hadithRef('bukhari-900', {
        ur: 'مساجد سے خواتین کو نہ روکنے کا نبوی حکم اور صحابیات کا مساجد میں حاضری کا ثبوت۔',
        en: 'Protects women’s right to attend congregational prayers respectfully.',
      }),
    ],
    faqs: [
      {
        id: 'women-s-q1',
        question: { ur: 'اگر گھر میں صرف چند خواتین جمع ہو کر نماز پڑھیں تو کیا ان میں سے ایک عورت امامت کروا سکتی ہے؟', en: 'Can a woman lead an all-female congregation in prayer at home?' },
        answer: {
          ur: 'جی ہاں! حضرت عائشہؓ اور ام سلمہؓ سے ثابت ہے کہ وہ خواتین کی جماعت کراتیں تو الگ آگے بڑھنے کے بجائے پہلی صف کے بالکل درمیان میں کھڑی ہو کر قراءت کرتی تھیں (شافعی، حنبلی اور متعدد علماء اس کی اجازت و فضیلت بیان کرتے ہیں)۔ فقہِ حنفی میں خواتین کی الگ جماعت مکروہِ تنزیہی سمجھی جاتی ہے مگر نماز درست ہو جاتی ہے۔',
          en: 'Yes, Aisha and Umm Salamah (RA) led women in prayer by standing cleanly in the middle of the first row rather than out front (permitted across Shafi’i, Hanbali, and Hadith traditions; valid though unpreferred in Hanafi fiqh).',
        },
        reference: 'Sunan ad-Daraqutni; Baihaqi (practice of Aisha & Umm Salamah RA)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'خواتین کا باریک یا شفاف دوپٹہ اوڑھ کر نماز پڑھنا جس سے بال اور کان جھلکتے رہیں۔', en: 'Praying in sheer chiffon scarves or short sleeves that reveal hair, neck, or forearms.' },
        correction: {
          ur: 'ایسا موٹا و غیر شفاف دوپٹہ یا چادر اوڑھیں کہ بال، گردن، کان اور کلائیوں سے اوپر کا بازو مکمل چھپا رہے۔',
          en: 'Wear an opaque scarf pinned securely around the neck and loose sleeves reaching past the wrists.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سجدے میں پیٹ رانوں سے ملانے کا مسئلہ', en: 'Respecting Posture Differences Calmly' },
        body: {
          ur: 'کئی گھروں میں خواتین حنفی طریقے کے مطابق سمٹ کر سجدہ کرتی ہیں اور کئی خواتین صحیح بخاری (۸۲۲، ام درداءؓ) کے مطابق بازو کشادہ رکھتی ہیں۔ دونوں احادیث و فقہی احترام کے دائرے میں ہیں؛ ان کی وجہ سے گھر میں بحث و نزاع نہ کریں بلکہ توجہ خشوع پر رکھیں۔',
          en: 'Whether following traditional tucked Hanafi posture or the shared Bukhari posture, keep family unity intact and focus on Khushu.',
        },
      },
    ],
    researchSources: makeResearchSources('aurton ki namaz ka tariqa', 'Women’s Prayer Guidelines', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 18. NAMAZ MOBILE QURAN DEKHNA
  {
    id: 'namaz-mobile-quran-dekhna',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'نماز میں مصحف (قرآن) یا موبائل اسکرین سے دیکھ کر تلاوت کرنے کا حکم',
      en: 'Reading From a Physical Mushaf or Mobile App During Salah',
    },
    shortSubtitle: {
      ur: 'نفل و تراویح میں دیکھ کر پڑھنے کی گنجائش، فرض نماز میں احتیاط اور کثرتِ حرکت سے بچاؤ',
      en: 'Permissibility in Nafl/Tahajjud vs Fard, Companion precedent (Dhakwan) & avoiding excess movement',
    },
    briefIntro: {
      ur: 'رمضان کی تراویح، قیام اللیل یا عام نوافل میں اکثر لوگ لمبی قراءت کے لیے ہاتھ میں قرآنِ مجید یا اسمارٹ فون پکڑ کر دیکھ کر تلاوت کرنا چاہتے ہیں۔ اس مسئلے میں صحابہؓ کے عمل اور فقہائے امت کے اقوال جاننا نہایت مفید ہے۔',
      en: 'Many worshippers want to recite longer Surahs during Tahajjud or Ramadan using a physical Mushaf or smartphone screen. Classical and contemporary scholars weigh Companion practice alongside rules on excessive movement.',
    },
    explanationSections: [
      {
        id: 'mushaf-mobile-salah-rulings',
        heading: { ur: 'فقہاء و صحابہؓ کی روشنی میں دیکھ کر پڑھنے کا حکم', en: 'Scholarly Rulings on Reading From a Text During Salah' },
        body: {
          ur: 'امام بخاریؒ نے اپنی صحیح میں حضرت عائشہؓ کے آزاد کردہ غلام ذکوانؓ کا اثر تعلیقاً نقل کیا ہے کہ وہ رمضان میں مصحف سے دیکھ کر حضرت عائشہؓ کی امامت کراتے تھے۔ اس باب میں ائمہ کی تین آراء ہیں:',
          en: 'Imam al-Bukhari cites Aisha’s (RA) freed slave Dhakwan leading Ramadan night prayers while reading from a Mushaf. Three recognized juristic views exist:',
        },
        bullets: [
          {
            ur: '۱۔ جمہور (مالکیہ، شافعیہ، حنابلہ اور معاصر علماء): نفل، تہجد اور تراویح (جب حافظ نہ ہو) میں قرآن یا موبائل دیکھ کر پڑھنا بالکل جائز ہے؛ البتہ فرض نماز میں بلا ضرورت ایسا کرنا مکروہ یا ناپسندیدہ ہے کیونکہ فرض میں یاد کردہ مختصر سورتیں پڑھنا سنت سے قریب تر ہے۔',
            en: '1. Majority (Maliki, Shafi’i, Hanbali & Contemporary Councils): Permissible in Nafl, Tahajjud, and Taraweeh when memorized portions are limited—avoiding needless Fard usage where brief memorized Surahs suffice.',
          },
          {
            ur: '۲۔ فقہِ حنفی: متقدمین احناف (امام ابوحنیفہؒ) کے نزدیک مصحف اٹھا کر دیکھ کر پڑھنا نماز کو فاسد کر دیتا ہے (کیونکہ اسے عملِ کثیر اور باہر سے سیکھنا شمار کیا جاتا ہے)، جبکہ امام ابویوسفؒ و امام محمدؒ کے ہاں مکروہِ تحریمی ہے۔',
            en: '2. Hanafi Position: Classic Hanafi texts disallow holding and reading from a Mushaf during Salah, considering turning pages and reading text an external distracting action (Amal Kathir)—so Hanafi worshippers memorize key Surahs or recite what they know.',
          },
          {
            ur: '۳۔ موبائل اسکرولنگ کی احتیاط: اگر جمہور کے قول پر تہجد میں موبائل استعمال کریں تو فون کو ایئرپلین/Do Not Disturb موڈ پر رکھیں، اسٹینڈ پر رکھ لیں یا کم سے کم اسکرول کریں تاکہ بار بار ہاتھ چلانا اور نوٹیفکیشن پڑھنا نماز کے خشوع کو تباہ نہ کر دے۔',
            en: '3. Practical Smartphone Safeguard: If following the majority permission in Tahajjud, turn ON Do-Not-Disturb mode and rest the phone on a stand or minimal tap so constant swiping and pop-up notifications never wreck focus.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        73,
        20,
        'پس جتنا قرآن آسانی سے ممکن ہو وہی پڑھ لیا کرو۔',
        'So recite what is easy [for you] of the Qur’an.',
        {
          ur: 'فرض اور نفل میں اپنے حفظ کے مطابق جتنا آسان ہو وہی پڑھنا سب سے بے تکلف نبوی راہ ہے۔',
          en: 'Encourages reciting naturally whatever one remembers with ease.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-774', {
        ur: 'نماز میں قراءت کے احکام اور نبی ﷺ کا فرضوں میں مختصر و واضح تلاوت فرمانا۔',
        en: 'Illustrates prophetic recitation clarity and balance.',
      }),
    ],
    faqs: [
      {
        id: 'mobile-q1',
        question: { ur: 'اگر کسی نو مسلم یا کم حافظے والے شخص کو ابھی سورۃ الفاتحہ یا اخلاص بھی مکمل یاد نہ ہوئی ہو تو کیا وہ نماز میں دیکھ کر پڑھ سکتا ہے؟', en: 'Can a new Muslim still memorizing Al-Fatihah read it from a card or phone during Fard Salah?' },
        answer: {
          ur: 'جی ہاں! عذر اور سیکھنے کی حالت میں جب تک حفظ نہ ہو جائے کاغذ یا فون سے دیکھ کر سورۃ الفاتحہ پڑھ لینا بالاتفاق رخصت و اجازت میں شامل ہے—اور ساتھ روزانہ حفظ کی کوشش جاری رکھے۔',
          en: 'Yes! During the learning phase before a new Muslim memorizes Al-Fatihah, reading from a note card or phone screen is unanimously permitted out of necessity.',
        },
        reference: 'Quran 64:16 (Fear Allah as much as you are able)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'تلاوت کے لیے فون ہاتھ میں پکڑ کر میسج چیک کرنا، ایپ بدلنا یا دو ہاتھوں سے فون ٹائپنگ جیسی حرکت کرنا۔', en: 'Checking notifications or using heavy multi-finger scrolling on a phone mid-prayer.' },
        correction: {
          ur: 'فرض نماز میں تو اپنے یاد کیے ہوئے قرآن پر اکتفا کریں؛ نفل میں استعمال کریں تو فون سائلنٹ/آف لائن رکھ کر بار بار ہلنے سے بچیں۔',
          en: 'Use memorized passages in daily Fard prayers; in Nafl, keep phones offline on Do-Not-Disturb with minimal hand movement.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سادہ تلاوت کی خوبصورتی', en: 'Reciting From Memory Cultivates Deeper Khushu' },
        body: {
          ur: 'اگرچہ تہجد میں دیکھ کر پڑھنے کی اجازت جمہور دیتے ہیں، مگر دل میں محفوظ سورتوں کو تدبر و آہستگی سے پڑھنے میں جو آنکھوں اور دل کی یکسوئی نصیب ہوتی ہے وہ اسکرین دیکھنے میں کم ملتی ہے۔',
          en: 'Memorizing a few extra short/medium Surahs gives complete freedom from phone screens and maximizes heart focus.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein mobile ya quran dekh kar padhna', 'Reading From Mushaf/Mobile in Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 19. NAMAZ MAMNOO AUQAT
  {
    id: 'namaz-mamnoo-auqat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'نماز کے ممنوع (مکروہ) اوقات اور ان میں تحیۃ المسجد و قضا کا حکم',
      en: 'Prohibited Times for Voluntary Prayer & Allowed Exceptions',
    },
    shortSubtitle: {
      ur: 'تین شدید ممنوع اوقات (طلوع، زوال، غروب)، فجر و عصر کے بعد نفل، اور ذو اسباب نمازیں',
      en: '3 strict solar moments vs after Fajr/Asr, plus Qaza, Janazah & greeting-mosque rulings',
    },
    briefIntro: {
      ur: 'اسلام نے سورج پرست مشرکین کی مشابہت سے بچانے کے لیے دن کے چند مخصوص اوقات میں نفل نمازیں پڑھنے سے منع فرمایا ہے۔ ان اوقات کا فرق اور مستثنیٰ نمازوں (جیسے قضا یا جنازہ) کا علم بہت ضروری ہے۔',
      en: 'To distinguish Muslim prayer completely from ancient sun-worship, Prophet Muhammad ﷺ restricted optional prayers at specific solar times while permitting essential prayers like Qaza.',
    },
    explanationSections: [
      {
        id: 'three-strict-and-two-extended',
        heading: { ur: 'ممنوع اوقات کی دو اقسام', en: 'The Three Strict Times vs Two Extended Post-Prayer Windows' },
        body: {
          ur: 'صحیح بخاری (۵۸۶) اور صحیح مسلم (۸۳۱) کی روایات کے مطابق ممانعت دو درجوں میں ہے:',
          en: 'Sahih Bukhari 586 and Sahih Muslim 831 divide restricted hours into two distinct tiers:',
        },
        bullets: [
          {
            ur: '۱۔ تین انتہائی سخت ممنوع اوقات (ان میں فرض و نفل و جنازہ سب سے احتیاط، مسلم ۸۳۱): (الف) عین سورج نکلتے وقت سے اس کے ایک نیزے (تقریباً ۱۵ منٹ) بلند ہونے تک، (ب) عین دوپہر جب سورج سر پر کھڑا ہو زوال سے تقریباً ۵–۱۰ منٹ پہلے، (ج) سورج پیلا پڑ کر غروب ہونے کے عمل سے مکمل ڈوبنے تک (تقریباً ۱۰–۱۵ منٹ)۔',
            en: '1. Three Strictly Forbidden Moments (~10–15 min each): (a) As the sun rises until clearly elevated (~15 mins post-sunrise); (b) Solar zenith directly overhead until decline; (c) As the sun sinks pale-yellow until fully set.',
          },
          {
            ur: '۲۔ دو طویل اوقات (ان میں صرف عام نفلی نمازیں منع ہیں): (الف) فجر پڑھنے کے بعد سے طلوعِ آفتاب تک، اور (ب) عصر پڑھنے کے بعد سے غروبِ آفتاب تک (بخاری ۵۸۶)۔',
            en: '2. Two Extended Windows (General Nafl only): After finishing Fajr until sunrise, and after finishing Asr until sunset (Bukhari 586).',
          },
          {
            ur: 'مستثنیٰ اور سبب والی نمازیں: قضا نمازیں (جو سو کر یا بھول کر رہ گئیں، بخاری ۵۹۷)، طواف کی دو رکعتیں مسجدِ حرام میں (ترمذی ۸۶۸)، اور بعض فقہاء (شافعیہ و حنابلہ) کے ہاں تحیۃ المسجد یا وضو کے نفل، عصر یا فجر کے بعد جائز ہیں (البتہ حنفی فقہ میں عصر/فجر کے بعد صرف قضا و جنازہ پڑھی جاتی ہے، تحیۃ المسجد نہیں)۔',
            en: 'Allowed Exceptions: Genuine missed Qaza prayers (Bukhari 597), Janazah funeral prayer (avoiding only the 3 strict 10-minute moments), Tawaf’s 2 rakats in Makkah, and under Shafi’i/Hanbali fiqh, cause-based prayers like Tahiyyatul Masjid when entering after Asr.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        41,
        37,
        'سورج اور چاند کو سجدہ نہ کرو بلکہ اس اللہ کو سجدہ کرو جس نے انہیں پیدا کیا۔',
        'Do not prostrate to the sun or to the moon, but prostrate to Allah, who created them.',
        {
          ur: 'طلوع و غروب کے وقت نماز روکنے کی توحیدی حکمت کہ سورج پرستی کی ادنیٰ مشابہت بھی نہ رہے۔',
          en: 'Underscores pure Tawheed—the exact reason sunrise/sunset prayer was prohibited.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-586', {
        ur: 'فجر کے بعد طلوع تک اور عصر کے بعد غروب تک نفلی نماز کی ممانعت کا صریح حکم۔',
        en: 'Explicit Sahih prohibition on Nafl after Fajr and Asr.',
      }),
      hadithRef('bukhari-597', {
        ur: 'سونے یا بھولنے والی قضا نماز کے لیے کسی وقت کی قید نہیں—یاد آتے ہی ادا کرے۔',
        en: 'Confirms Qaza prayers are valid whenever remembered.',
      }),
    ],
    faqs: [
      {
        id: 'mamnoo-q1',
        question: { ur: 'اگر کوئی جمعہ کے دن ٹھیک دوپہر زوال کے قریب مسجد پہنچے تو کیا تحیۃ المسجد پڑھ سکتا ہے؟', en: 'Can I pray two greeting rakats (Tahiyyatul Masjid) on Friday right near solar zenith?' },
        answer: {
          ur: 'عام دنوں میں زوالِ شمس کے ۱۰ منٹ کے مختصر وقت میں نفل مکروہ ہے؛ جمعہ کے دن امام شافعیؒ و امام احمدؒ کی روایت (سنن ابی داؤد ۱۰۸۳ کی بنیاد پر) جمعہ کی خاص فضیلت کی وجہ سے زوال کی نرمی کا ذکر ہے، تاہم اس مختصر ۵–۱۰ منٹ سے پہلے یا خطبے سے ذرا پہلے پڑھ لینا تمام مکاتب کے نزدیک محفوظ ہے۔',
          en: 'Outside the tiny 5–10 minute exact solar zenith (and in the Shafi’i view even at zenith on Friday specifically), entering and greeting the mosque is encouraged—arriving a bit earlier avoids the brief restricted window altogether.',
        },
        reference: 'Comparative Sunni fiqh on Friday noon prayer',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عصر کے بعد اور مغرب سے عین پہلے نفل نماز شروع کر دینا یا مکروہ وقت سمجھ کر آج کی فرض نمازِ عصر ہی چھوڑ دینا۔', en: 'Letting the Asr prayer expire unprayed out of fear of "the yellow sunset period."' },
        correction: {
          ur: 'یاد رکھیں: آج کی موجودہ فرض نماز (یا فجر) کبھی مکروہ وقت کے نام پر نہ چھوڑیں! ممانعت نوافل کے لیے ہے، موجودہ وقت کے فرض فوراً ادا کرنا لازم ہے۔',
          en: 'NEVER hold back an unprayed obligatory prayer during the pale sunset window—you must pray Asr before sunset occurs!',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'اسباب والی نمازوں (تحیۃ المسجد، کسوف، تحیۃ الوضو) کا اختلاف', en: 'Prayers With a Specific Cause After Asr & Fajr' },
        body: {
          ur: 'احناف فجر و عصر کے بعد ہر نفل (بشمول تحیۃ المسجد) روکتے ہیں اور ذکر و تسبیح کی تلقین کرتے ہیں، جبکہ شوافع اور حنابلہ کے نزدیک تحیۃ المسجد اور صلوٰۃ کسوف جیسی اسباب والی نمازیں جائز ہیں (سوائے طلوع، زوال اور غروب کے تین مختصر اوقات کے)۔ دونوں مسلک احادیث سے استدلال کرتے ہیں، اس پر مسجد میں اختلاف نہ کریں۔',
          en: 'Respect both Hanafi caution (abstaining from Tahiyyatul Masjid after Fajr/Asr) and Shafi’i/Hanbali permission for cause-based prayers.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz ke mamnoo auqat', 'Prohibited Times for Salah', 'verified'),
    lastVerified: '2026-12-16',
  },

  // 20. NAMAZ LIBAS JAGAH TAHARAT
  {
    id: 'namaz-libas-jagah-taharat',
    categoryId: 'namaz',
    subcategoryId: 'namaz-additional',
    title: {
      ur: 'نماز میں لباس کی شرائط، تصویر/ننگے سر کا حکم اور جگہ کی طہارت',
      en: 'Purity of Clothing, Modest Dress, Headwear & Prayer Place in Salah',
    },
    shortSubtitle: {
      ur: 'لباس کا پاک و باوقار ہونا، ٹخنوں سے نیچے شلوار کا مسئلہ، ٹوپی اور جاندار تصویر والے کپڑے',
      en: 'Pure prayer spots, wearing caps/covering awrah, trousers below ankles & shirts with faces',
    },
    briefIntro: {
      ur: 'نماز اللہ رب العزت کے دربار میں حاضری ہے۔ قرآنِ مجید (۷:۳۱) نے ہر نماز اور مسجد میں بہترین و پاکیزہ زینت اختیار کرنے کا حکم دیا ہے۔ لباس اور جائے نماز کی پاکیزگی و ادب جاننا نماز کے کمال کا حصہ ہے۔',
      en: 'Prayer is an audience with the Almighty. Qur’an 7:31 commands taking clean, dignified adornment at every place of worship. Knowing what makes clothing and the prayer spot valid removes needless anxiety.',
    },
    explanationSections: [
      {
        id: 'dress-and-place-standards',
        heading: { ur: 'لباس اور جائے نماز کی شرعی حدود', en: 'Rules for Clothing, Headcoverings & Surfaces' },
        body: {
          ur: 'درج ذیل اصول ہر نمازی کے لیے رہنما ہیں:',
          en: 'Observe these clean, balanced principles:',
        },
        bullets: [
          {
            ur: '۱۔ کپڑوں اور جائے نماز کا نجاست سے پاک ہونا: اگر جائے نماز یا کمرے کا قالین پاک ہے تو علیحدہ مصلے (Prayer Mat) کی کوئی شرط نہیں؛ پوری پاک زمین مسجد ہے۔ اگر کسی چھوٹی سی جگہ نجاست ہو تو اس پر موٹا پاک کپڑا یا جائے نماز بچھا لینے سے نماز ہو جاتی ہے۔',
            en: '1. Pure Surface: A clean carpet, hardwood, or bare soil needs no prayer mat—you can pray directly upon any clean surface (Bukhari 337).',
          },
          {
            ur: '۲۔ باریک یا تنگ لباس اور کندھے ڈھانپنا: ایسا باریک کپڑا جس سے ستر کی جلد جھلکے نماز کے لیے ناجائز ہے۔ نیز مرد کندھوں سمیت پورا سینہ اور ناف سے گھٹنے تک ڈھانپیں، اور ٹخنوں سے اوپر پاجامہ/شلوار رکھیں (کیونکہ تکبر کے ساتھ کپڑا لٹکانا سخت گناہ ہے، بخاری ۵۷۸۷—البتہ نماز ہو جاتی ہے اگرچہ سنت کے مطابق موڑ کر یا ٹخنوں سے اوپر پہننا بہتر ہے؛ تکبر کے بغیر معمولی نیچے جانے میں بعض علماء نرمی کرتے ہیں مگر اوپر رکھنا افضل ہے)۔',
            en: '2. Modest & Un-tight Attire: Garments must cover Awrah opaquely (plus men’s shoulders, Bukhari 359). Keep trousers cleanly above the ankle in accordance with Prophetic humility.',
          },
          {
            ur: '۳۔ ننگے سر نماز کا حکم: مردوں کے لیے ٹوپی یا عمامہ پہن کر نماز پڑھنا زینت اور مسلمانوں کا خوبصورت شعار ہے، لیکن اگر کسی کے پاس ٹوپی نہ ہو تو ننگے سر نماز بالاتفاق بالکل درست ہو جاتی ہے، مکروہِ تحریمی یا باطل نہیں (جبکہ خواتین کا سر ڈھانپنا فرض ہے)۔',
            en: '3. Men Praying Bareheaded: Wearing a cap or turban is dignified Sunnah etiquette, NOT a condition of validity; praying bareheaded if no cap is available is completely valid for men (while women MUST cover all hair).',
          },
          {
            ur: '۴۔ تصویر والے کپڑے یا سامنے تصاویر: جاندار کی واضح تصویر والی ٹی شرٹ پہن کر یا کمرے میں سامنے لٹکی ہوئی جاندار کی تصویر کے عین رخ پر نماز پڑھنے سے پرہیز کریں کیونکہ اس سے توجہ بٹتی ہے اور فرشتوں کی رحمت متاثر ہوتی ہے۔',
            en: '4. Shirts With Prominent Faces/Images: Avoid wearing shirts printed with large human/animal faces or praying directly facing hanging portraits.',
          },
        ],
      },
    ],
    quranRefs: [
      quranRef(
        7,
        31,
        'اے آدم کی اولاد! ہر نماز (مسجد) کے وقت اپنی خوبصورت و پاکیزہ زینت اختیار کیا کرو۔',
        'O children of Adam, take your adornment [i.e., wear your clean clothing] at every masjid.',
        {
          ur: 'ہر نماز کے وقت صاف ستھرا اور باوقار لباس پہننے کی قرآنی تعلیم۔',
          en: 'Direct Quranic command calling for clean, dignified attire during worship.',
        }
      ),
      quranRef(
        74,
        4,
        'اور اپنے کپڑوں کو پاک رکھیے۔',
        'And your clothing purify.',
        {
          ur: 'ظاہری لباس کی نجاست سے پاکیزگی کی بنیادی شرط۔',
          en: 'Establishes garment cleanliness as a baseline Islamic duty.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-337', {
        ur: 'پوری زمین میرے لیے مسجد اور پاک بنا دی گئی ہے، لہٰذا جہاں نماز کا وقت ہو پاک جگہ پر پڑھ لو۔',
        en: 'Validates praying on any clean natural or indoor surface without needing a special rug.',
      }),
      hadithRef('bukhari-5787', {
        ur: 'ازار/شلوار کا ٹخنوں سے نیچے لٹکانا آگ کا موجب بیان ہوا—خاص کر تکبر و غرور سے۔',
        en: 'Strong warning inspiring keeping garments neatly above the ankle.',
      }),
    ],
    faqs: [
      {
        id: 'libas-p-q1',
        question: { ur: 'کیا نصف آستین (Half-Sleeve) قمیص یا ٹی شرٹ میں مردوں کی نماز ہو جاتی ہے؟', en: 'Is prayer valid for men wearing a short-sleeve shirt?' },
        answer: {
          ur: 'جی ہاں! نماز بالکل درست ہو جاتی ہے کیونکہ مرد کے لیے دونوں کندھوں اور ناف سے گھٹنے تک کا ستر ڈھکا ہوا ہے (آستین چڑھا کر رکھنا یا پوری آستین نہ ہونا نماز کو باطل نہیں کرتا؛ البتہ کاندھے بالکل ننگے رکھنے والی سلیو لیس بنیان مکروہ ہے—بخاری ۳۵۹)۔',
          en: 'Yes! Short sleeves leave both shoulders covered and never invalidate prayer. Only sleeveless undershirts that expose shoulders during prayer should be avoided (Bukhari 359).',
        },
        reference: 'Sahih al-Bukhari 359',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'جائے نماز کے بغیر صرف صاف قالین یا فرش پر نماز پڑھنے کو ناجائز سمجھ لینا، یا ٹوپی نہ ہونے پر باجماعت نماز ہی چھوڑ دینا۔', en: 'Skipping a congregation prayer simply because you forgot a skullcap or prayer rug.' },
        correction: {
          ur: 'نہ جائے نماز فرض ہے اور نہ مرد کے لیے ٹوپی شرط ہے؛ صاف لباس میں فوراً باجماعت نماز ادا کریں۔',
          en: 'Neither a prayer rug nor a cap for men is a prerequisite—join Jamaat right away!',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'جائے نماز پر بیت اللہ کی تصویر پر پاؤں رکھنا', en: 'Respecting Prayer Mat Imagery' },
        body: {
          ur: 'اگر مصلے پر کعبہ یا مسجد نبوی کا نقش بنا ہو تو سادہ جائے نماز استعمال کرنا بہتر ہے تاکہ شعائر اللہ کی بے احترامی کا شائبہ بھی نہ ہو۔',
          en: 'Choosing plain, distraction-free prayer mats avoids stepping near depictions of the Ka’bah or breaking eye focus.',
        },
      },
    ],
    researchSources: makeResearchSources('namaz mein libas aur jagah ki taharat', 'Prayer Dress & Place Purity', 'verified'),
    lastVerified: '2026-12-16',
  },
];
