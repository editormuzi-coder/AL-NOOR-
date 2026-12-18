import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const GROUP_2_MORE_ARTICLES: FiqhArticle[] = [
  // =========================================================================
  // 03. ROZA (FASTING) — 10 Remaining Topics
  // =========================================================================
  {
    id: 'roza-niyyat',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'روزے کی نیت کے مسائل: دل کا ارادہ، وقت کی حد اور زبانی الفاظ کی حقیقت',
      en: 'Intention (Niyyah) for Fasting: Timing, Heart Intent & Spoken Formulas',
    },
    shortSubtitle: {
      ur: 'فرض اور نفلی روزے کی نیت کا وقت، پورے رمضان کی ایک نیت یا روزانہ کی نیت اور عربی دعا کی حیثیت',
      en: 'Fajr cutoff for obligatory fasts vs daytime intention for Nafl, daily intent & spoken dua myths',
    },
    briefIntro: {
      ur: 'ہر عبادت کی قبولیت کا دارومدار نیت پر ہے، اور روزے میں نیت اس بات کو واضح کرتی ہے کہ انسان محض بھوک پیاس نہیں بلکہ اللہ کے حکم کی تعمیل میں روزہ رکھ رہا ہے۔ عوام میں نیت کے حوالے سے یہ غلط فہمی پائی جاتی ہے کہ اگر سحری کے وقت مخصوص عربی جملہ "وبصوم غد نویت" زبان سے نہ پڑھا جائے تو روزہ نہیں ہوتا۔ اس مضمون میں صحیح احادیث کی روشنی میں روزے کی نیت کا اصل وقت، فرض و نفلی روزے کا فرق اور فقہی آراء واضح کی گئی ہیں۔',
      en: 'Every act of worship rests upon sincerity and intention. In fasting, many people mistakenly believe that reciting a fixed Arabic sentence aloud is required or that missing Suhoor voids the fast. This guide clarifies from authentic Sunnah what Niyyah genuinely means, the time window for obligatory versus voluntary fasts, and classical juristic positions.',
    },
    explanationSections: [
      {
        id: 'niyyat-essence-and-timing',
        heading: { ur: 'نیت کا اصل مقام اور فرض روزے کے لیے وقت کی حد', en: 'Meaning of Niyyah & Time Window for Obligatory Fasts' },
        body: {
          ur: 'نیت دل کے پختہ ارادے کا نام ہے۔ جب کوئی شخص رات کو سوتے وقت یہ سوچتا ہے کہ کل رمضان کا روزہ رکھنا ہے یا سحری کے لیے اٹھتا ہے تو اس کی نیت خود بخود ہو جاتی ہے۔ سنن ابی داؤد (۲۴۵۴) میں ام المؤمنین حفصہؓ سے روایت ہے کہ جس نے فجر سے پہلے روزے کا ارادہ نہ کیا اس کا فرض روزہ درست نہیں ہوتا۔',
          en: 'Niyyah is strictly an act of the heart—waking up for Suhoor or going to sleep intending to fast tomorrow already fulfills it. In Sunan Abi Dawud 2454, Hafsah (RA) narrated that whoever does not resolve to observe an obligatory fast before dawn has no valid fast.',
        },
        bullets: [
          {
            ur: 'فرض و قضا روزہ: رمضان کا فرض، قضا یا کفارہ روزہ رکھنے کے لیے طلوعِ فجر (فجر کا وقت شروع ہونے) سے پہلے دل میں ارادہ ہونا ضروری ہے۔',
            en: 'Obligatory, Qaza & Expiation Fasts: Must be intended before true Fajr enters.',
          },
          {
            ur: 'نفلی روزہ: صحیح مسلم میں نبی ﷺ سے ثابت ہے کہ آپ بعض اوقات صبح گھر میں کھانا نہ ہونے پر ظہر سے پہلے ہی نفلی روزے کی نیت فرما لیتے تھے، بشرطیکہ فجر کے بعد کچھ کھایا پیا نہ ہو۔',
            en: 'Voluntary (Nafl) Fasts: Authentic narrations confirm the Prophet ﷺ occasionally initiated a voluntary fast after sunrise before Dhuhr if he had consumed nothing since dawn.',
          },
        ],
      },
      {
        id: 'spoken-dua-and-daily-renewal',
        heading: { ur: 'زبانی الفاظ کی حقیقت اور ہر روز نئی نیت', en: 'Spoken Formulas vs Daily Renewal of Intention' },
        body: {
          ur: 'قرآن و صحیح احادیث میں نیت کے لیے کسی مخصوص عربی یا اردو عبارت کے پڑھنے کا کوئی حکم موجود نہیں؛ "وَبِصَوْمِ غَدٍ نَّوَيْتُ" بعد کے لوگوں کی بنائی ہوئی عبارت ہے۔ جمہور فقہاء (حنفی، شافعی، حنبلی) کے نزدیک رمضان کا ہر روزہ ایک مستقل عبادت ہے اس لیے ہر رات (یا سحری میں) اگلے دن کے روزے کا دل میں ارادہ ہونا چاہیے، جبکہ امام مالکؒ پورے مہینے کی ایک ابتدائی نیت کو کافی سمجھتے ہیں۔',
          en: 'Neither the Qur’an nor authentic Hadith prescribe any verbal formula like “Wa bisawmi ghadin nawaytu.” Simply intending in the heart—such as eating Suhoor for Allah’s sake—is complete. Majority scholars advise renewing heart intention nightly since each day is an independent act of worship, while Imam Malik permitted one overarching intention for the whole month.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'رات سوتے وقت یا سحری میں دل سے ارادہ کریں', en: 'Resolve in Your Heart Before Fajr' },
        detail: {
          ur: 'سحری کے لیے اٹھنا یا رات کو کل کے روزے کا پختہ ارادہ کرنا ہی مکمل نیت ہے۔',
          en: 'Waking up for Suhoor or deciding before sleep to fast tomorrow fulfills the condition.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'سحری چھوٹ جائے تب بھی روزہ رکھیں', en: 'Still Fast If You Oversleep Suhoor' },
        detail: {
          ur: 'اگر رات کو روزہ رکھنے کا ارادہ تھا اور آنکھ سحری ختم ہونے پر (یا فجر کے بعد) کھلی تو روزہ پورا کریں—سحری کھانا فرض نہیں بلکہ مسنون ہے۔',
          en: 'If you already intended to fast at night but slept past Suhoor, continue the fast—Suhoor is a blessed Sunnah, not a prerequisite.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        185,
        'پس تم میں سے جو شخص اس مہینے کو پائے وہ اس کے روزے رکھے۔',
        'So whoever sights [the new moon of] the month, let him fast it.',
        {
          ur: 'رمضان کا مہینہ پانے پر روزہ فرض ہونے کی بنیادی قرآنی دلیل۔',
          en: 'Establishes the obligation of fasting upon witnessing the month of Ramadan.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1', {
        ur: 'تمام اعمال کا دارو مدار نیتوں پر ہے—روزہ بھی اللہ کی رضا کی نیت سے عبادت بنتا ہے۔',
        en: 'Deeds are judged strictly by their sincere intentions.',
      }),
      hadithRef('abudawud-2454', {
        ur: 'فرض روزے کے لیے طلوعِ فجر سے پہلے نیت کرنے کی صریح نبوی ہدایت۔',
        en: 'Direct Prophetic requirement to establish intention before dawn for obligatory fasts.',
      }),
    ],
    faqs: [
      {
        id: 'rn-q1',
        question: { ur: 'اگر کسی کو رمضان کا چاند نظر آنے کی خبر دن چڑھے ملے تو کیا کرے؟', en: 'What if Ramadan moon sighting is confirmed only after dawn?' },
        answer: {
          ur: 'فقہائے کرام کے مطابق جیسے ہی شرعی اعلان کی خبر ملے فوراً کھانا پینا روک کر روزے کی نیت کر لے؛ اور بعض علماء احتیاطاً بعد میں ایک قضا کی تلقین کرتے ہیں۔',
          en: 'Stop eating immediately upon verified announcement and complete the day in fasting; scholars discuss whether a makeup day is later needed.',
        },
        reference: 'Sahih al-Bukhari 1924 & classical Fiqh consensus',
      },
      {
        id: 'rn-q2',
        question: { ur: 'سحری کی دعا یاد نہ ہو یا اردو میں نیت کر لیں تو کیا روزہ ہو جائے گا؟', en: 'Is the fast valid without reciting any Arabic Suhoor dua?' },
        answer: {
          ur: 'جی ہاں، بالکل ہو جائے گا! نیت دل کے ارادے کا نام ہے، اس کے لیے کوئی مخصوص دعا پڑھنا لازم نہیں۔',
          en: 'Yes, completely valid. Niyyah resides in the heart and requires no spoken formula.',
        },
        reference: 'Sahih al-Bukhari 1; juristic consensus on heart intention',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'آنکھ سحری کے بعد کھلنے پر یہ سمجھ لینا کہ "سحری نہیں کھائی تو آج روزہ نہیں ہو سکتا"۔', en: 'Skipping the day’s fast after oversleeping Suhoor.' },
        correction: {
          ur: 'اگر رات میں روزے کا ارادہ تھا تو بغیر سحری بھی روزہ مکمل طور پر درست ہے۔',
          en: 'Eating Suhoor is Sunnah, not obligatory; continue fasting if you intended it beforehand.',
        },
      },
      {
        mistake: { ur: 'قضا روزے کے لیے دوپہر کے وقت نیت کر لینا۔', en: 'Intending a Qaza (makeup) fast at noon.' },
        correction: {
          ur: 'قضا روزہ بھی واجب کے حکم میں ہے، اس لیے اس کی نیت فجر سے پہلے ہونا ضروری ہے۔',
          en: 'Makeup fasts must be intended before Fajr just like Ramadan fasts.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'فقہی مکاتب میں نیتِ رمضان', en: 'School Positions on Nightly vs Monthly Intention' },
        body: {
          ur: 'امام شافعیؒ، ابو حنیفہؒ اور احمدؒ ہر رات کی نیت کو بہتر یا لازم قرار دیتے ہیں جبکہ امام مالکؒ کے نزدیک پورے مہینے کے آغاز میں ایک نیت بھی کافی ہے—مسلمان سحری کے لیے اٹھ کر خود بخود روزانہ کی نیت پر عمل کر لیتا ہے۔',
          en: 'Shafi’i, Hanafi, and Hanbali jurists advise nightly intention, whereas Maliki jurists accept one comprehensive intention at Ramadan’s start unless broken by travel/illness.',
        },
      },
    ],
    researchSources: makeResearchSources('roze ki niyat ka sahih tareeqa', 'Niyyah for Fasting — Verified Sources', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-sehri-iftar',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'سحری اور افطار کے احکام و اوقات: اذانِ فجر، تاخیرِ سحری اور تعجیلِ افطار',
      en: 'Suhoor & Iftar Rulings: Exact Timing, Azan-e-Fajr & Avoiding Unneeded Delays',
    },
    shortSubtitle: {
      ur: 'سحری کا آخری وقت صبح صادق یا 10 منٹ پہلے؟ اذان کے وقت کھانا اور افطار میں جلدی کی سنت',
      en: 'True Fajr cutoff vs cultural imsak, eating during Azan disputes & Sunnah of prompt Iftar',
    },
    briefIntro: {
      ur: 'سحری اور افطار روزے کی دو اہم سنتیں ہیں جن کے ذریعے اللہ تعالیٰ نے اس عبادت میں برکت اور آسانی رکھی ہے۔ تاہم گھڑیوں اور اذانوں کے فرق کی وجہ سے ہر سال یہ سوال سامنے آتا ہے کہ سحری کس لمحے تک جائز ہے اور افطار میں کس وقت جلدی کرنی چاہیے۔ اس مضمون میں قرآن و صحیح احادیث سے دونوں کے قطعی شرعی اوقات بیان کیے گئے ہیں۔',
      en: 'Suhoor and Iftar carry immense prophetic blessing. Yet differences in mosque sirens and timetables trigger yearly confusion over when Suhoor truly ends and when Iftar begins. This guide clarifies the exact Quranic and Hadith boundaries.',
    },
    explanationSections: [
      {
        id: 'sehri-exact-boundary',
        heading: { ur: 'سحری کا آخری شرعی وقت: صبحِ صادق (فجر)', en: 'True Cutoff for Suhoor: Dawn (Subh Sadiq)' },
        body: {
          ur: 'قرآنِ مجید (۲:۱۸۷) نے کھانے پینے کی اجازت کی انتہا فجر کی سفید دھاری (صبحِ صادق) کے ظاہر ہونے تک مقرر فرمائی ہے۔ چنانچہ فجر کا اصل وقت شروع ہونے تک سحری کرنا حلال ہے؛ البتہ احتیاط کے طور پر وقت ختم ہونے سے ایک دو منٹ پہلے کھانا پینا بند کر دینا بہتر ہے، مگر ۱۰ یا ۱۵ منٹ پہلے لازمی پابندی سمجھنا (امساک کا سخت تصور) شریعت کا حکم نہیں۔',
          en: 'Qur’an 2:187 explicitly permits eating and drinking until the white thread of dawn (true Fajr) becomes distinct. Leaving a 1–2 minute safety margin is prudent, whereas treating a 10–15 minute pre-dawn "Imsak" siren as legally binding has no Quranic basis.',
        },
        bullets: [
          {
            ur: 'تاخیرِ سحری سنت ہے: نبی ﷺ اور صحابہؓ سحری اور فجر کی اقامت کے درمیان تقریباً پچاس آیات پڑھنے جتنا (چند منٹ کا) وقفہ رکھتے تھے۔',
            en: 'Delaying Suhoor slightly before Fajr is Sunnah, leaving roughly the time of reciting 50 verses before prayer.',
          },
          {
            ur: 'اگر وقت ختم ہونے کے بعد جان بوجھ کر کھایا جائے تو روزہ فاسد ہو جاتا ہے اور قضا لازم آتی ہے۔',
            en: 'Knowingly continuing to eat after true Fajr time has already started invalidates that day’s fast.',
          },
        ],
      },
      {
        id: 'iftar-promptness-sunnah',
        heading: { ur: 'افطار میں جلدی کرنا اور افطار کے مسنون آداب', en: 'Sunnah of Prompt Iftar & Recommended Foods' },
        body: {
          ur: 'صحیح بخاری (۱۹۵۷) میں رسول اللہ ﷺ نے فرمایا: لوگ جب تک افطار میں جلدی کرتے رہیں گے خیر پر رہیں گے۔ چنانچہ جیسے ہی سورج مکمل غروب ہونے کا یقین ہو جائے—بلاوجہ مزید اندھیرا پھیلنے یا 5-10 منٹ "احتیاط" کے انتظار کے بغیر—فوراً افطار کرنا سنت ہے۔',
          en: 'In Sahih al-Bukhari 1957, the Prophet ﷺ taught that people remain upon goodness so long as they hasten to break the fast. Once sunset is verified, delaying needlessly for extra minutes out of false caution opposes the Sunnah.',
        },
        bullets: [
          {
            ur: 'افطار کھجور (رطب یا خشک تمر) سے، اور کھجور نہ ہو تو سادہ پانی سے کرنا مسنون ہے۔',
            en: 'Breaking the fast with fresh/dried dates, or plain water if unavailable, is Sunnah.',
          },
          {
            ur: 'افطار کے وقت کی دعا قبولیت کے قریب ہوتی ہے؛ کھانے کے بعد "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ" پڑھنا سنن ابی داؤد (۲۳۵۷) سے ثابت ہے۔',
            en: 'After quenching thirst, recite the authentic Dua from Abu Dawud 2357: "Dhahabaz-zama’u wabtallatil-‘uruqu wa thabatal-ajru in sha Allah."',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'مستند مقامی نقشۂ اوقاتِ نماز رکھیں', en: 'Follow a Reliable Astronomical Prayer Timetable' },
        detail: {
          ur: 'سحری فجر کے وقت سے ۱-۲ منٹ پہلے ختم کریں اور افطار غروبِ آفتاب کے فوراً بعد کریں۔',
          en: 'Finish eating a minute or two before verified Fajr and break fast promptly at sunset.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'افطار سے قبل کی چند منٹ دعا کے لیے خاص کریں', en: 'Reserve Minutes Before Sunset for Sincere Dua' },
        detail: {
          ur: 'تلی ہوئی اشیاء میں وقت ضائع کرنے کے بجائے افطار سے ۵ منٹ پہلے خاندان سمیت دعا مانگیں۔',
          en: 'Spend the final moments before sunset in quiet personal Dua rather than rushing purely over food prep.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        187,
        'اور کھاؤ اور پیو یہاں تک کہ فجر کی سفید دھاری (رات کی) سیاہ دھاری سے تمہارے لیے نمایاں ہو جائے، پھر رات تک روزہ پورا کرو۔',
        'And eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the sunset.',
        {
          ur: 'سحری کی انتہا اور افطار کی ابتدا کی حتمی قرآنی حد۔',
          en: 'Fixes the exact start (true dawn) and end (nightfall/sunset) of daily fasting.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1923', {
        ur: 'سحری کرنے کی ترغیب اور اس میں برکت کی نبوی ضمانت۔',
        en: 'Commanding Suhoor because immense blessing rests within it.',
      }),
      hadithRef('bukhari-1957', {
        ur: 'غروبِ آفتاب کے یقین کے بعد افطار میں جلدی کرنے پر خیر و بھلائی کا وعدہ۔',
        en: 'Links religious goodness to hastening Iftar immediately upon sunset.',
      }),
      hadithRef('abudawud-2357', {
        ur: 'افطار کے بعد پڑھی جانے والی مسنون نبوی دعا کا صحیح حوالہ۔',
        en: 'Preserves the authentic post-Iftar supplication of the Prophet ﷺ.',
      }),
    ],
    faqs: [
      {
        id: 'si-q1',
        question: { ur: 'اگر فجر کی اذان شروع ہو جائے اور ہاتھ میں پانی کا گلاس ہو تو کیا حکم ہے؟', en: 'What if the Fajr Azan starts while holding a glass of water?' },
        answer: {
          ur: 'اگر مؤذن عین صبح صادق کے وقت اذان دے رہا ہے تو فوراً کھانا پینا بند کر دینا ضروری ہے؛ سنن ابی داؤد کی روایت اس صورت پر محمول ہے جہاں اذان صبحِ صادق سے ذرا پہلے دی جاتی تھی یا مؤذن کے وقت میں چند لمحوں کا امکان تھا—لہٰذا احتیاطاً اذانِ فجر کے وقت سے پہلے ہی سحری مکمل کر لینی چاہیے۔',
          en: 'Once true Fajr time has entered, stop eating immediately. Rely on verified Fajr start times rather than gambling on finishing meals during the Adhan.',
        },
        reference: 'Sunan Abi Dawud 2350; Qur’an 2:187',
      },
      {
        id: 'si-q2',
        question: { ur: 'روزہ افطار کرتے وقت سائرن بجنے کا انتظار لازم ہے یا سورج ڈوبتے ہی افطار کر لیں؟', en: 'Must we wait for mosque sirens if sunset time has already entered?' },
        answer: {
          ur: 'اصل معیار سورج کا غروب ہونا ہے؛ جب مستند وقت کے مطابق غروبِ آفتاب ہو جائے تو افطار جائز اور مسنون ہے، چاہے کسی مسجد کا سائرن چند لمحے تاخیر سے بجے۔',
          en: 'Sunset itself determines Iftar time; once verified sunset arrives, breaking fast is valid and Sunnah even if a siren sounds late.',
        },
        reference: 'Qur’an 2:187 & Sahih al-Bukhari 1957',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'مغرب کے وقت میں خواہ مخواہ 5 سے 10 منٹ کی تاخیر کر کے افطار روکے رکھنا۔', en: 'Intentionally delaying Iftar 5–10 minutes past verified sunset out of false caution.' },
        correction: {
          ur: 'غروبِ آفتاب کا یقین ہوتے ہی فوراً افطار کرنا سنتِ نبوی ہے۔',
          en: 'Break fast immediately once sunset is certain.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'زیادہ بلندی پر رہنے والوں کا حساب', en: 'High-Rise Buildings & Airplanes' },
        body: {
          ur: 'بہت اونچی عمارتوں یا ہوائی جہاز میں مسافر کے لیے افطار اس وقت ہوگا جب اس کی اپنی آنکھوں کے سامنے افق سے سورج غروب ہو جائے، نہ کہ نیچے زمین کے وقت پر۔',
          en: 'Passengers in airplanes or tall towers follow the sunset visible from their own elevation.',
        },
      },
    ],
    researchSources: makeResearchSources('sehri aur iftar ke sahih auqat', 'Suhoor & Iftar Rulings — Verified', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-bhool-kar-khana',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'روزے میں بھول کر کھانا پینا: صحیح حدیث کا قطعی حکم اور وسوسوں کا علاج',
      en: 'Forgetful Eating & Drinking While Fasting: Authentic Hadith Ruling',
    },
    shortSubtitle: {
      ur: 'غلطی سے کھا لینے پر روزہ برقرار رہتا ہے یا ٹوٹتا ہے؟ یاد آتے ہی کیا کریں اور کسی دوسرے کو دیکھیں تو؟',
      en: 'Does eating forgetfully break a Ramadan or Nafl fast, what to do upon remembering & reminding others',
    },
    briefIntro: {
      ur: 'انسان کا بھول جانا فطری امر ہے، خصوصاً رمضان کے ابتدائی دنوں میں عادت کے مطابق کبھی پانی پی لینا یا کوئی لقمہ منہ میں چلا جانا پیش آ جاتا ہے۔ بعض لوگ بھول کر کچھ کھانے کے بعد روزہ ٹوٹا ہوا سمجھ کر پورا دن کھانا پینا شروع کر دیتے ہیں، جو سخت غلطی ہے۔ اس مضمون میں صحیحین کی صریح حدیث سے اس مسئلے کا دوٹوک شرعی حکم بیان کیا گیا ہے۔',
      en: 'Human forgetfulness is natural, especially during the early days of Ramadan. Many people mistakenly think taking a sip of water by mistake invalidates their fast and proceed to eat for the rest of the day—incurring a serious error. This guide explains the crystal-clear verdict of Sahih Bukhari & Muslim.',
    },
    explanationSections: [
      {
        id: 'forgetful-eating-ruling',
        heading: { ur: 'بھول کر کھانے پینے پر روزہ بالکل نہیں ٹوٹتا', en: 'Forgetful Eating or Drinking Never Breaks the Fast' },
        body: {
          ur: 'صحیح بخاری (۱۹۳۳) اور صحیح مسلم میں حضرت ابو ہریرہؓ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: "جو شخص روزے کی حالت میں بھول کر کھا یا پی لے تو وہ اپنا روزہ پورا کرے، کیونکہ اسے اللہ ہی نے کھلایا اور پلایا ہے۔" اس حدیث کی رو سے جمہور امت (حنفی، شافعی، حنبلی) کے نزدیک فرض اور نفل دونوں قسم کے روزے بھول کر کھانے سے ہرگز نہیں ٹوٹتے اور نہ کوئی قضا یا کفارہ لازم آتا ہے۔',
          en: 'In Sahih al-Bukhari 1933, Abu Hurayrah (RA) reported the Prophet ﷺ said: "Whoever forgets while fasting and eats or drinks, let him complete his fast, for it is Allah who fed him and gave him drink." The overwhelming majority apply this equally to Ramadan and voluntary fasts, requiring zero makeup or expiation.',
        },
        bullets: [
          {
            ur: 'یاد آتے ہی فوراً منہ سے لقمہ نکال دیں اور کلی کر لیں—اگر جان بوجھ کر یاد آنے کے بعد بھی نگل لیا تو روزہ ٹوٹ جائے گا۔',
            en: 'The instant you remember, stop swallowing, spit out whatever remains in your mouth, and continue fasting.',
          },
          {
            ur: 'وضو یا کلی میں خطا سے پانی حلق میں چلا جانا: اگر روزے کی نیت سے مبالغہ کیے بغیر کلی کرتے ہوئے غلطی سے پانی اندر چلا جائے تو روزہ یاد ہونے کے سبب اکثر فقہاء احتیاطاً قضا کا مشورہ دیتے ہیں جبکہ بعض معاصر علماء بھول/خطا میں رخصت دیتے ہیں۔',
            en: 'Accidental water swallowed while rinsing for Wudu: jurists advise gentle rinsing without deep gargling; classical schools differ slightly on whether accidental swallowing requires a makeup day.',
          },
        ],
      },
      {
        id: 'reminding-someone-else',
        heading: { ur: 'دوسرے روزہ دار کو بھول کر کھاتے دیکھیں تو کیا کریں؟', en: 'If You See Another Fasting Person Eating Forgetfully' },
        body: {
          ur: 'اگر آپ کسی ایسے شخص کو دیکھیں جو واقعی بھول کر کھا پی رہا ہے (مثلاً رمضان میں ضعیف یا نئے روزہ دار کو) تو نیکی اور بھلائی کے تعاون کے تحت اسے محبت سے یاد دلا دینا چاہیے، البتہ اگر وہ بہت کمزور یا نادان ہو تو نرمی برتیں۔',
          en: 'If you witness a fasting friend or family member eating purely out of forgetfulness, kindly and gently remind them as part of mutual care in good deeds.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'یاد آتے ہی رک جائیں اور کلی کریں', en: 'Stop Immediately & Rinse Upon Remembering' },
        detail: {
          ur: 'منہ میں موجود کھانا باہر نکال دیں، پانی سے کلی کریں اور باقی دن بدستور روزے سے رہیں۔',
          en: 'Spit out any food still inside the mouth, rinse without swallowing, and resume your fast.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'اسے اللہ کی ضیافت سمجھیں اور شیطانی مایوسی سے بچیں', en: 'Ignore Any Guilt & Refuse to Break the Fast' },
        detail: {
          ur: 'یہ نہ سوچیں کہ اب روزہ ٹوٹ گیا؛ اگر آپ نے بھول کے بعد باقی دن کھا لیا تو پھر عمداً روزہ توڑنے کی قضا لازم آئے گی۔',
          en: 'Never assume your fast is ruined—eating deliberately afterward would turn a valid fast into a broken one.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        286,
        'اے ہمارے رب! اگر ہم بھول جائیں یا ہم سے خطا ہو جائے تو ہماری پکڑ نہ فرما۔',
        'Our Lord, do not impose blame upon us if we have forgotten or erred.',
        {
          ur: 'بھول اور غیر ارادی خطا پر معافی کا جامع قرآنی اصول۔',
          en: 'Establishes divine mercy and non-accountability for genuine forgetfulness.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1933', {
        ur: 'بھول کر کھانے پینے والے کے لیے روزہ مکمل کرنے اور اسے اللہ کی طرف سے ضیافت قرار دینے کی قطعی صحیح حدیث۔',
        en: 'Explicitly affirms that eating or drinking forgetfully does not invalidate a fast.',
      }),
    ],
    faqs: [
      {
        id: 'rb-q1',
        question: { ur: 'اگر بھول کر کافی زیادہ کھانا کھا لیا یا دو گلاس پانی پی لیا تو کیا تب بھی روزہ برقرار رہے گا؟', en: 'What if someone forgets and eats a whole meal or drinks plenty of water?' },
        answer: {
          ur: 'جی ہاں! حدیث میں مقدار کی کوئی قید نہیں؛ خواہ ایک گھونٹ ہو یا پیٹ بھر کھانا، جب تک واقعی بھول طاری تھی اور یاد آتے ہی رک گئے تو روزہ صحیح ہے۔',
          en: 'Yes. The Hadith makes no distinction by quantity—as long as it happened purely out of forgetfulness and stopped upon remembering.',
        },
        reference: 'Sahih al-Bukhari 1933 & Sahih Muslim 1155',
      },
      {
        id: 'rb-q2',
        question: { ur: 'اگر رمضان میں قضا سمجھ کر غلطی سے افطار کے بعد کھا لیا—جبکہ ابھی سورج غروب نہ ہوا تھا؟', en: 'What if someone breaks fast early mistakenly thinking sunset occurred on a cloudy day?' },
        answer: {
          ur: 'چونکہ یہ غلط فہمی کی بنا پر ہوا (خالص بھول نہیں بلکہ وقت کا اندازہ غلط لگا)، جمہور فقہاء احتیاطاً صرف ایک دن کی قضا رکھنے کا حکم دیتے ہیں، کفارہ ہرگز نہیں۔',
          en: 'Majority jurists advise making up that one day later (Qaza only, zero Kaffarah/penalty) since eating occurred under an erroneous assumption of sunset.',
        },
        reference: 'Sahih al-Bukhari 1959 & classical Fiqh consensus',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'بھول کر پانی پینے کے بعد "اب تو روزہ ٹوٹ گیا" کہہ کر باقی دن کھانا کھا لینا۔', en: 'Thinking the fast is void after a forgetful sip and eating openly the rest of the day.' },
        correction: {
          ur: 'بھول کر کھانے سے روزہ نہیں ٹوٹتا؛ یاد آنے کے بعد جان بوجھ کر کھانے سے روزہ ٹوٹتا ہے۔',
          en: 'Forgetful eating leaves the fast intact; only deliberate eating after remembering breaks it.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'امام مالکؒ کی منفرد رائے', en: 'Maliki School Distinction Note' },
        body: {
          ur: 'واضح رہے کہ جمہور امت (حنفی، شافعی، حنبلی) صحیح بخاری ۱۹۳۳ پر عمل کرتے ہوئے قضا لازم نہیں کرتے، جبکہ فقہِ مالکی میں فرض روزے میں احتیاطاً ایک قضا کا قول ملتا ہے—تاہم حدیثِ صحیح کا ظاہر اور جمہور کا موقف انتہائی قوی اور آسانی پر مبنی ہے۔',
          en: 'While Maliki jurisprudence advises a precautionary makeup for an obligatory fast, the overwhelming majority follow the clear letter of Bukhari 1933 requiring no makeup.',
        },
      },
    ],
    researchSources: makeResearchSources('roze mein bhool kar khana peena', 'Forgetful Eating in Fasting — Bukhari 1933', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-janabat-mein',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'جنابت کی حالت میں روزہ، احتلام اور میاں بیوی کے رمضان مسائل',
      en: 'Fasting in State of Janabat, Wet Dreams & Marital Rulings in Ramadan',
    },
    shortSubtitle: {
      ur: 'غسلِ جنابت سے پہلے سحری اور فجر، دن میں احتلام ہو جانا اور رمضان کی راتوں میں ازدواجی تعلق',
      en: 'Starting fast before performing Ghusl, daytime wet dreams & intimacy permissions at night',
    },
    briefIntro: {
      ur: 'رمضان کے مہینے میں ازدواجی زندگی، احتلام اور غسلِ جنابت کے حوالے سے لوگوں میں کئی غلط فہمیاں اور بے جا شرم یا وسوسے پائے جاتے ہیں۔ مثلاً یہ گمان کہ اگر فجر سے پہلے غسل نہ ہو سکا تو اس دن کا روزہ نہیں ہوگا، یا دن میں احتلام ہو جائے تو روزہ ٹوٹ گیا۔ اس مضمون میں قرآن و صحیحین کی روشن تعلیمات سے تمام مسائل واضح کیے گئے ہیں۔',
      en: 'Questions frequently arise during Ramadan regarding intimacy at night, oversleeping Ghusl past Fajr, or experiencing a daytime wet dream. Many mistakenly believe an unbathed state at dawn or a wet dream ruins the fast. This guide presents the crystal-clear Sunnah rulings.',
    },
    explanationSections: [
      {
        id: 'janabat-at-fajr-and-wet-dream',
        heading: { ur: 'حالتِ جنابت میں سحری و فجر اور دن میں احتلام کا حکم', en: 'Starting Fast in Janabat & Daytime Wet Dreams' },
        body: {
          ur: 'صحیح بخاری (۱۹۳۰) میں امہات المؤمنین حضرت عائشہؓ اور ام سلمہؓ بیان فرماتی ہیں کہ بعض اوقات نبی اکرم ﷺ کو ازدواجی تعلق کی وجہ سے جنابت کی حالت میں فجر ہو جاتی، پھر آپ غسل فرماتے اور روزہ پورا فرماتے۔ چنانچہ رات کو تعلق یا احتلام کے بعد اگر سحری کے وقت غسل کا موقع نہ ملے تو وضو کر کے سحری کھانا اور روزہ شروع کرنا بالکل درست ہے؛ البتہ نمازِ فجر وقت کے اندر پڑھنے کے لیے طلوعِ آفتاب سے پہلے غسل کر لینا فرض ہے۔',
          en: 'In Sahih al-Bukhari 1930, Aishah and Umm Salamah (RA) report that dawn would sometimes break while the Prophet ﷺ was in Janabat from marital intimacy, and he would bathe and continue fasting. Thus, you may eat Suhoor (after washing hands/mouth) and begin fasting cleanly, then take Ghusl in time for Fajr prayer.',
        },
        bullets: [
          {
            ur: 'دن میں احتلام (Wet Dream): روزے کے دوران اگر نیند میں احتلام ہو جائے تو اس سے روزہ ہرگز نہیں ٹوٹتا کیونکہ یہ غیر اختیاری عمل ہے؛ بیدار ہو کر صرف غسلِ جنابت کر لیں۔',
            en: 'Daytime Wet Dream: Involuntary ejaculation during sleep never breaks the fast; simply perform Ghusl for prayer and continue fasting.',
          },
          {
            ur: 'انسان کا اپنا تھوک نگلنے یا نیند سے قبل میاں بیوی کے جائز بوس و کنار (بشرطِ ضبطِ نفس) کے احکام میں فرق: رمضان کے دن میں جان بوجھ کر ازدواجی تعلق یا شہوت سے انزال روزہ توڑ دیتا ہے۔',
            en: 'Deliberate daytime marital intercourse invalidates the fast and carries heavy expiation (Kaffarah), whereas affection must be avoided if there is any risk of losing self-control.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سحری میں وقت کم ہو تو پہلے سحری کھائیں پھر غسل کریں', en: 'Prioritize Suhoor First If Time Is Tight Before Fajr' },
        detail: {
          ur: 'وقت تنگ ہو تو ہاتھ منہ دھو کر سحری کر لیں اور فجر شروع ہونے کے بعد آرام سے غسل کر کے نمازِ فجر ادا کریں۔',
          en: 'If minutes remain before Fajr, eat Suhoor first, stop before dawn, then perform Ghusl calmly for Fajr prayer.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'غسلِ جنابت میں ناک اور منہ میں پانی احتیاط سے ڈالیں', en: 'Rinse Mouth & Nose Gently During Daytime Ghusl' },
        detail: {
          ur: 'اگر دن میں احتلام کی وجہ سے غسل کریں تو کلی اور ناک میں پانی ہلکا رکھیں تاکہ حلق میں نہ جائے۔',
          en: 'When bathing for Ghusl during a fast, rinse mouth and nose gently without deep sniffing or gargling.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        187,
        'روزوں کی راتوں میں تمہارے لیے اپنی بیویوں کے پاس جانا حلال کر دیا گیا ہے، وہ تمہارا لباس ہیں اور تم ان کا لباس ہو۔',
        'It has been made permissible for you the night preceding fasting to go to your wives [for sexual relations]. They are clothing for you and you are clothing for them.',
        {
          ur: 'رمضان کی راتوں میں غروب سے فجر تک میاں بیوی کے ازدواجی تعلق کی واضح قرآنی اجازت۔',
          en: 'Explicitly permits marital intimacy throughout the nights of Ramadan up until true dawn.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1930', {
        ur: 'حالتِ جنابت میں فجر طلوع ہونے کے باوجود غسل کر کے روزہ مکمل کرنے کا صحیح نبوی ثبوت۔',
        en: 'Confirms the Prophet ﷺ would wake in Janabat at dawn, perform Ghusl, and keep his fast.',
      }),
    ],
    faqs: [
      {
        id: 'rj-q1',
        question: { ur: 'اگر روزے کی حالت میں شہوت کے خیالات سے لیس دار پانی (مذی) نکل آئے تو کیا روزہ ٹوٹتا ہے؟', en: 'Does pre-seminal fluid (Mazi) break the fast?' },
        answer: {
          ur: 'جمہور فقہاء (حنفی، شافعی اور راجح قول) کے مطابق محض مذی نکلنے سے روزہ نہیں ٹوٹتا (اور غسل بھی فرض نہیں، صرف وضو ٹوٹتا ہے اور کپڑے کا داغ دھونا ہوتا ہے)، البتہ جان بوجھ کر شہوت انگیز چیزوں سے بچنا لازم ہے۔',
          en: 'According to Hanafi, Shafi’i, and major scholars, Mazi breaks Wudu (requiring washing the spot) without breaking the fast or requiring Ghusl—though intentionally provoking desire must be avoided.',
        },
        reference: 'Majority Sunni Fiqh distinction between Mani and Mazi',
      },
      {
        id: 'rj-q2',
        question: { ur: 'رمضان میں فجر کی نماز غسلِ جنابت میں تاخیر کی وجہ سے قضا ہو جائے تو روزہ ہوگا؟', en: 'If someone delays Ghusl past sunrise and misses Fajr prayer, is the fast still valid?' },
        answer: {
          ur: 'روزہ تو ادا ہو جائے گا مگر عمداً نمازِ فجر قضا کرنا کبیرہ گناہ ہے؛ فجر کی جماعت اور وقت کی حفاظت ہر حال میں ضروری ہے۔',
          en: 'The fast remains valid, yet missing Fajr prayer on purpose is a major sin—never delay Ghusl past sunrise.',
        },
        reference: 'Sahih al-Bukhari 1930; obligation of guarding Fajr time',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رات میں غسل نہ ہونے پر اگلے دن کا روزہ ہی چھوڑ دینا یا فاسد سمجھنا۔', en: 'Skipping the fast altogether simply because one woke up in Janabat.' },
        correction: {
          ur: 'صحیح بخاری و مسلم کے مطابق غسلِ جنابت فجر کے بعد کرنے سے روزے پر کوئی اثر نہیں پڑتا۔',
          en: 'Start fasting cleanly and perform Ghusl for Fajr prayer immediately.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'رمضان کے دن میں جماع کا سنگین کفارہ', en: 'Expiation for Intentional Intercourse During Fast' },
        body: {
          ur: 'رمضان کے روزے کی حالت میں دن کے وقت عمداً ازدواجی تعلق قائم کرنے سے دونوں پر قضا کے ساتھ سخت کفارہ (لگاتار دو ماہ کے روزے، اور عذر پر ساٹھ مسکینوں کو کھانا کھلانا) لازم آتا ہے۔',
          en: 'Deliberate daytime sexual intercourse in Ramadan invalidates the fast and requires Qaza plus strict Kaffarah (60 consecutive days of fasting, or feeding 60 needy people if genuinely unable).',
        },
      },
    ],
    researchSources: makeResearchSources('janabat mein roza aur ehtilam', 'Fasting in Janabat — Bukhari 1930', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roze-mein-aam-ghaltiyan',
    categoryId: 'roza',
    subcategoryId: 'roza-essentials',
    title: {
      ur: 'روزے میں عام غلطیاں: تھوک نگلنا، مسواک، ٹوتھ پیسٹ، بدخلقی اور فضول وقت گزاری',
      en: 'Common Mistakes During Fasting: Myths & Behavioral Pitfalls',
    },
    shortSubtitle: {
      ur: 'روزے میں تھوک نگلنے کے وسوسے، غیبت و غصہ سے روزے کا روحانی نقصان اور سحری و افطار کے بے جا تکلفات',
      en: 'False fears over swallowing saliva or using Miswak vs real spiritual harm through anger, gossip & waste',
    },
    briefIntro: {
      ur: 'اکثر روزہ دار ان بے بنیاد باتوں سے ڈرتے رہتے ہیں جو شریعت میں روزہ نہیں توڑتیں—جیسے اپنا تھوک نگلنا یا مسواک کرنا—جبکہ ان سنگین غلطیوں کی پرواہ نہیں کرتے جو روزے کی اصل روح اور اجر کو ختم کر دیتی ہیں، جیسے جھوٹ، غیبت، نمازیں چھوڑنا، سارا دن سو کر گزارنا یا رات بھر فضول اسکرین دیکھنا۔ یہ مضمون فقہی و اخلاقی دونوں پہلوؤں کی اصلاح کرتا ہے۔',
      en: 'Many fasting Muslims worry obsessively over harmless acts like swallowing saliva or brushing gently, yet neglect major pitfalls that strip the fast of its reward—such as gossip, anger, neglecting prayer, or spending all day sleeping and all night on entertainment. This guide addresses both jurisprudential myths and behavioral mistakes.',
    },
    explanationSections: [
      {
        id: 'fiqhi-myths-vs-reality',
        heading: { ur: 'بے بنیاد فقہی وہم بمقابلہ صحیح سنتِ نبوی', en: 'Unfounded Fiqh Myths vs Prophetic Guidance' },
        body: {
          ur: 'دین اسلام آسانی پر مبنی ہے۔ نبی اکرم ﷺ روزے کی حالت میں بھی مسواک فرماتے، گرمی کی شدت میں سر پر پانی ڈالتے اور عام زندگی کے معمولات جاری رکھتے تھے۔',
          en: 'The Prophet ﷺ used Miswak, poured water on his head to cool down in heat, and maintained normal calm routines while fasting.',
        },
        bullets: [
          {
            ur: 'اپنا تھوک (لعاب) نگلنا: قدرتی تھوک نگلنے سے روزہ بالکل نہیں ٹوٹتا؛ بار بار تھوکنے کا تکلف بیماری اور وسوسہ ہے۔',
            en: 'Swallowing Saliva: Completely natural and harmless; constantly spitting out saliva is an unnecessary burden.',
          },
          {
            ur: 'مسواک اور ٹوتھ پیسٹ: خشک یا تر مسواک ہر وقت جائز ہے؛ البتہ ذائقے دار ٹوتھ پیسٹ یا ماؤتھ واش سے پیٹ میں ذرات جانے کا خطرہ ہو تو اسے سحری میں فجر سے پہلے استعمال کرنا بہتر ہے۔',
            en: 'Miswak vs Toothpaste: Miswak is Sunnah anytime; save flavored toothpaste for pre-dawn or use minimal paste carefully without swallowing foam.',
          },
          {
            ur: 'خون ٹیسٹ یا غیر غذائی انجکشن: جمہور معاصر فقہاء کے نزدیک خون نکالنے (ٹیسٹ) اور عضلاتی/رگوں کے غیر غذائی انجکشن سے روزہ نہیں ٹوٹتا (البتہ طاقت کی گلوکوز ڈرپ کھانے کے متبادل ہونے کی وجہ سے روزہ توڑ دیتی ہے)۔',
            en: 'Blood Tests & Non-Nutritive Injections: Standard blood draws and non-nutritional medicinal injections do not break the fast, whereas nutritional IV drips (glucose/saline feeding) do.',
          },
        ],
      },
      {
        id: 'spiritual-mistakes-fasting',
        heading: { ur: 'وہ غلطیاں جو روزے کا اجر ضائع کر دیتی ہیں', en: 'Actions That Strip the Fast of Its Reward' },
        body: {
          ur: 'صحیح بخاری (۱۹۰۳) میں نبی ﷺ نے خبردار فرمایا کہ جو شخص روزہ رکھ کر بھی جھوٹ بولنا اور برے کام کرنا نہ چھوڑے تو اللہ کو اس کے بھوکا پیاسا رہنے کی کوئی حاجت نہیں۔ روزہ صرف پیٹ کا نہیں بلکہ آنکھ، کان، زبان اور اخلاق کا بھی روزہ ہے۔',
          en: 'In Sahih al-Bukhari 1903, the Prophet ﷺ warned that whoever does not abandon false speech and evil conduct, Allah has no need for him to leave food and drink. Fasting trains eyes, ears, tongue, and character alike.',
        },
        bullets: [
          {
            ur: 'روزہ رکھ کر پنجگانہ نماز ترک کر دینا یا فجر و ظہر قضا کر دینا سب سے بڑی محرومی ہے۔',
            en: 'Fasting while neglecting daily Salah—especially sleeping past Zuhr/Asr—contradicts the core purpose of Ramadan.',
          },
          {
            ur: 'افطار پارٹیز میں فضول خرچی، کھانا ضائع کرنا اور تراویح کے بعد رات بازاروں یا موبائل گیمز میں ضائع کر دینا۔',
            en: 'Extravagant buffets, food waste, and wasting nights on pointless media or shopping.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'غصہ اور بحث آنے پر فوراً "اِنِّیْ صَائِمٌ" یاد کریں', en: 'Respond to Provocation by Remembering Your Fast' },
        detail: {
          ur: 'اگر کوئی الجھے تو لڑائی کے بجائے دل یا زبان سے کہیں کہ "میں روزے سے ہوں" اور معاملہ معاف کر دیں۔',
          en: 'When provoked, say "Inni sa’im" (I am fasting) and walk away with dignity.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'سحری و افطار سادہ اور صحت بخش رکھیں', en: 'Keep Suhoor & Iftar Simple and Balanced' },
        detail: {
          ur: 'اسراف اور تلی ہوئی اشیاء کی زیادتی سے بچیں تاکہ تراویح اور تہجد میں چستی باقی رہے۔',
          en: 'Avoid overeating fried foods so energy remains high for Taraweeh and Qur’an reflection.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        183,
        'اے ایمان والو! تم پر روزے فرض کیے گئے ہیں جس طرح تم سے پہلے لوگوں پر فرض کیے گئے تھے تاکہ تم تقویٰ (پرہیزگاری) اختیار کرو۔',
        'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.',
        {
          ur: 'روزے کا اصل مقصد بھوک نہیں بلکہ تقویٰ اور گناہوں سے بچاؤ پیدا کرنا ہے۔',
          en: 'Defines the ultimate goal of fasting: cultivating Taqwa (God-consciousness).',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1903', {
        ur: 'جھوٹ، غیبت اور برے اعمال نہ چھوڑنے والے کے روزے کی بے قدری کی سخت نبوی تنبیہ۔',
        en: 'Warns plainly that Allah has no need of fasting devoid of truthfulness and moral restraint.',
      }),
    ],
    faqs: [
      {
        id: 'rg-q1',
        question: { ur: 'کیا روزے میں کھانا پکاتے وقت نمک مرچ چکھ کر فوراً تھوک دینا جائز ہے؟', en: 'Can a cook taste food on the tip of the tongue during Ramadan?' },
        answer: {
          ur: 'اگر واقعی ضرورت ہو (جیسے گھر یا مہمانوں کا کھانا چیک کرنا) تو زبان کی نوک سے ذائقہ چکھ کر فوراً تھوک دینا اور کلی کر لینا جائز ہے، بشرطیکہ کوئی ذرہ حلق سے نیچے نہ اترے۔',
          en: 'Permissible when genuinely needed, provided food touches only the tip of the tongue and is immediately spat out without swallowing anything.',
        },
        reference: 'Classical Fiqh ruling (Athar of Ibn Abbas RA in Bukhari)',
      },
      {
        id: 'rg-q2',
        question: { ur: 'کیا آنکھوں یا کان میں دوا کے قطرے ڈالنے سے روزہ ٹوٹ جاتا ہے؟', en: 'Do eye drops or ear drops break the fast?' },
        answer: {
          ur: 'معاصر فقہی مجامع اور بہت سے محقق علماء کے نزدیک آنکھ کے قطرے اور ناک کے علاوہ کان کے قطرے (اگر پردہ صحیح ہو) روزہ نہیں توڑتے، البتہ ناک میں دوا کے قطرے ڈالنے سے بچیں کیونکہ ناک کا راستہ سیدھا حلق سے ملا ہوتا ہے۔',
          en: 'Contemporary juristic councils permit eye drops and ear drops (with intact eardrums), while nasal sprays/drops reaching the throat are avoided during fasting.',
        },
        reference: 'OIC Islamic Fiqh Academy Resolution on medical routes',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'غصے اور جھگڑے کا ملبہ "روزہ لگنے" پر ڈال کر گھر والوں یا ماتحتوں پر چِلانا۔', en: 'Blaming bad temper or yelling at family/colleagues on "fasting hunger."' },
        correction: {
          ur: 'روزہ صبر و حلم کی تربیت ہے، بداخلاقی کا بہانہ نہیں۔',
          en: 'Fasting is training in patience and mercy, never an excuse for harshness.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'آنتوں، سانس کے انہیلر اور ہنگامی ادویات', en: 'Asthma Inhalers & Emergency Medication' },
        body: {
          ur: 'دمہ کے مریضوں کے سانس کے انہیلر پر علماء کی دو آراء ہیں (بعض معاصر مفتیان اسے ہنگامی سانس کا آلہ مان کر مباح قرار دیتے ہیں جبکہ احتیاط پسند قضا کا کہتے ہیں)؛ دائمی مریض اپنے مستند عالم اور ڈاکٹر سے مشورہ کریں۔',
          en: 'Contemporary councils differ respectfully on asthma inhalers (many permit them for breathing necessity; cautious opinions advise Qaza). Consult both physician and local scholar.',
        },
      },
    ],
    researchSources: makeResearchSources('roze mein aam ghaltiyan', 'Common Fasting Mistakes — Verified', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-bimari-mein',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'بیماری میں روزہ اور رخصت: وقتی مرض (قضا) بمقابلہ دائمی مرض (فدیہ)',
      en: 'Fasting During Illness: Temporary Sickness (Qaza) vs Chronic Illness (Fidyah)',
    },
    shortSubtitle: {
      ur: 'کب روزہ چھوڑنا جائز یا واجب ہے، شوگر/بلڈ پریشر کے مریضوں کا حکم اور صحت یابی کے بعد قضا و فدیہ کا فرق',
      en: 'When skipping fast is permitted or mandatory, diabetes/BP considerations, Qaza vs Fidyah rules',
    },
    briefIntro: {
      ur: 'اللہ تعالیٰ نے انسان کو اس کی استطاعت سے زیادہ مکلف نہیں فرمایا۔ قرآنِ مجید (۲:۱۸۴-۱۸۵) میں مریض کے لیے واضح رخصت بیان ہوئی ہے۔ بعض لوگ شدید بیماری اور ڈاکٹر کی سخت ممانعت کے باوجود جان کو خطرے میں ڈال کر روزہ رکھتے ہیں، اور بعض معمولی سر درد پر روزہ چھوڑ دیتے ہیں۔ اس مضمون میں عارضی بیماری اور دائمی لا علاج مرض کے درمیان شرعی فرق اور فدیہ و قضا کے صحیح احکام بیان کیے گئے ہیں۔',
      en: 'Allah never burdens a soul beyond its capacity and explicitly granted concessions for the sick in Qur’an 2:184–185. Some chronically ill patients harm their health by fasting against strict medical warnings, while others skip fasts for minor discomfort. This guide clarifies temporary versus chronic illness rules and Qaza vs Fidyah.',
    },
    explanationSections: [
      {
        id: 'temporary-vs-chronic-illness',
        heading: { ur: 'عارضی مرض (قضا) اور دائمی مرض (فدیہ) کا بنیادی فرق', en: 'Distinction Between Temporary Illness & Chronic Conditions' },
        body: {
          ur: 'بیماری کی دو قسمیں ہیں جن کے شرعی احکام بالکل الگ ہیں:',
          en: 'Islamic jurisprudence distinguishes clearly between curable temporary illness and permanent chronic inability:',
        },
        bullets: [
          {
            ur: 'عارضی یا قابلِ علاج بیماری: ایسا بخار، انفیکشن یا سرجری جس سے روزہ رکھنے پر مرض بڑھنے یا صحت یابی میں تاخیر کا قوی خطرہ ہو۔ ایسے شخص کو روزہ چھوڑنے کی اجازت ہے اور صحت یاب ہونے کے بعد اتنے دنوں کے روزے (قضا) رکھنا لازم ہیں—محض پیسے دے کر فدیہ ادا کرنا کافی نہیں۔',
            en: 'Recoverable Illness: Permitted to break/skip fasting when fasting harms recovery; must make up missed days (Qaza) once healthy—paying Fidyah cannot replace Qaza if you can fast later.',
          },
          {
            ur: 'دائمی مرض یا انتہائی بڑھاپا (جس میں شفا کی امید نہ ہو): مثلاً شدید کمزوری، ایڈوانس ذیابیطس/گردے کا مرض جہاں مستند طبیب روزے کو نقصان دہ قرار دے۔ ایسے شخص پر ہر روزے کے بدلے ایک مسکین کو درمیانے درجے کا دو وقت کا کھانا (یا اس کی قیمت) بطور فدیہ دینا واجب ہے۔',
            en: 'Permanent Chronic Illness or Frail Old Age: Exempt from fasting permanently and pays Fidyah (feeding one needy person per missed day).',
          },
        ],
      },
      {
        id: 'pregnancy-nursing-and-doctors',
        heading: { ur: 'حاملہ، دودھ پلانے والی ماں اور ڈاکٹر کے مشورے کا اعتبار', en: 'Pregnancy, Nursing Mothers & Relying on Qualified Doctors' },
        body: {
          ur: 'اگر حاملہ یا دودھ پلانے والی خاتون کو اپنی یا بچے کی صحت کا حقیقی اندیشہ ہو تو وہ روزہ چھوڑ سکتی ہے؛ جمہور علماء کے نزدیک بعد میں آسانی ہونے پر قضا رکھی جائے گی۔ بیماری میں فیصلہ کسی دیندار، مستند معالج کی رائے یا اپنے سابقہ یقینی تجربے کی بنیاد پر کیا جائے۔',
          en: 'Pregnant or breastfeeding women fearing harm to themselves or their baby may skip fasting and make up the days later when able (with scholars noting whether extra charity applies if fearing solely for the infant).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'رمضان سے پہلے اپنے معالج سے مشورہ کریں', en: 'Consult Your Physician Before Ramadan' },
        detail: {
          ur: 'ذیابیطس، دل یا گردے کے مریض ادویات کا شیڈول سحری و افطار کے مطابق ایڈجسٹ کرائیں یا خطرہ ہونے پر رخصت پر عمل کریں۔',
          en: 'Review medication timing with your doctor; never risk organ damage when Shariah grants clear relief.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'صحت یابی کے بعد قضا روزوں کا حساب رکھیں', en: 'Keep a Written Log of Missed Days for Qaza' },
        detail: {
          ur: 'رمضان کے بعد جتنے روزے چھوٹے ہوں انہیں لکھ لیں اور اگلے رمضان سے پہلے آسانی سے قضا پورے کر لیں۔',
          en: 'Record every skipped fast and complete them gradually before the next Ramadan arrives.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        185,
        'اور جو شخص بیمار ہو یا سفر پر ہو تو وہ دوسرے دنوں سے گنتی پوری کرے؛ اللہ تمہارے ساتھ آسانی چاہتا ہے اور تمہارے ساتھ تنگی نہیں چاہتا۔',
        'And whoever is ill or on a journey - then an equal number of other days. Allah intends for you ease and does not intend for you hardship.',
        {
          ur: 'بیماری میں رخصت اور بعد میں قضا کرنے کا واضح قرآنی اصول، اور دین میں آسانی کا بیان۔',
          en: 'Establishes both the concession for illness and Allah’s principle of ease.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1957', {
        ur: 'دینی احکام میں آسانی اور سنتِ رخصت کو قبول کرنے کی جامع تعلیم۔',
        en: 'Reflects prophetic adherence to divine mercy and prescribed ease.',
      }),
    ],
    faqs: [
      {
        id: 'rbm-q1',
        question: { ur: 'اگر کسی دن روزے کی حالت میں اچانک طبیعت زیادہ خراب ہو جائے تو کیا روزہ توڑ سکتے ہیں؟', en: 'Can an already started fast be broken if sudden severe illness strikes mid-day?' },
        answer: {
          ur: 'جی ہاں! اگر جان یا صحت کو شدید نقصان کا اندیشہ ہو تو فوراً روزہ کھول کر دوا یا پانی لینا نہ صرف جائز بلکہ واجب ہو جاتا ہے، بعد میں صرف اس ایک روزے کی قضا رکھی جائے گی۔',
          en: 'Yes. Breaking the fast immediately when health is seriously threatened is fully permitted (and obligatory if danger is severe); only one makeup day is owed later.',
        },
        reference: 'Qur’an 2:185 & preservation of life principle',
      },
      {
        id: 'rbm-q2',
        question: { ur: 'اگر کوئی فدیہ دینے کی بھی استطاعت نہ رکھتا ہو (انتہائی غریب مریض ہو) تو کیا حکم ہے؟', en: 'What if an elderly or permanently sick person is too poor to afford Fidyah?' },
        answer: {
          ur: 'قرآن (۲:۲۸۶) کے اصول کے مطابق اللہ کسی جان پر اس کی وسعت سے زیادہ بوجھ نہیں ڈالتا؛ اگر فدیہ دینے کی بالکل گنجائش نہ ہو تو استغفار کافی ہے اور اس پر کوئی گناہ نہیں۔',
          en: 'Allah never burdens a soul beyond its means; if genuinely impoverished and unable to afford Fidyah, the obligation drops completely.',
        },
        reference: 'Qur’an 2:286 (no burden beyond capacity)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صحت مند یا عارضی مریض کا صرف پیسے (فدیہ) دے کر روزوں کی قضا معاف سمجھ لینا۔', en: 'Paying Fidyah cash instead of fasting later when fully recovered.' },
        correction: {
          ur: 'جب تک مستقبل میں روزہ رکھنے کی طاقت لوٹنے کی امید ہو، فدیہ ادا نہیں کیا جا سکتا بلکہ قضا ہی واجب ہے۔',
          en: 'Fidyah only replaces fasting for those permanently unable to fast ever again.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'جان بوجھ کر صحت برباد کرنا تقویٰ نہیں', en: 'Harming Health Against Medical Advice Is Not Piety' },
        body: {
          ur: 'صحیح حدیث میں ہے کہ اللہ اپنی عطا کردہ رخصتوں پر عمل پسند فرماتا ہے جیسے اپنی نافرمانی سے بچنے کو پسند فرماتا ہے—اس لیے واقعی ضرر کی صورت میں رخصت قبول کریں۔',
          en: 'Allah loves that His concessions be accepted humbly just as He loves His commands obeyed.',
        },
      },
    ],
    researchSources: makeResearchSources('bimari mein roza aur fidya', 'Fasting During Illness — Verified', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-safar-mein',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'سفر میں روزے کے احکام: سفر میں روزہ رکھنا افضل یا چھوڑنا، اور قضا کا طریقہ',
      en: 'Fasting While Traveling: When Concession Applies & Which Option Is Best',
    },
    shortSubtitle: {
      ur: 'مسافتِ سفر، جدید آرام دہ سفر میں رخصت کا حکم، اگر روزے کی نیت کر کے سفر شروع کریں اور قضا روزے',
      en: 'Distance threshold, modern comfortable travel, starting journey while fasting & completing Qaza',
    },
    briefIntro: {
      ur: 'قرآن و سنت نے مسافر کو نماز میں قصر اور روزے میں تاخیر (بعد میں قضا) کی کھلی رخصت دی ہے۔ آج کل ہوائی جہاز اور ایئرکنڈیشنڈ گاڑیوں کے دور میں لوگ پوچھتے ہیں کہ کیا اب بھی سفر میں روزہ چھوڑنے کی رخصت ہے، یا اگر سفر آسان ہو تو روزہ رکھنا بہتر ہے؟ اس مضمون میں مستند احادیث اور فقہی اصولوں کی روشنی میں متوازن رہنمائی پیش کی گئی ہے۔',
      en: 'The Qur’an grants travelers clear concessions in both prayer (Qasr) and fasting (deferring to other days). With modern air travel and comfortable vehicles, many ask whether the concession still applies and whether keeping or breaking the fast is better. This guide provides the authentic answer.',
    },
    explanationSections: [
      {
        id: 'travel-concession-options',
        heading: { ur: 'سفر میں روزہ رکھنے اور چھوڑنے دونوں کا جواز', en: 'Permissibility of Either Fasting or Breaking Fast While Traveling' },
        body: {
          ur: 'جب کوئی شخص شرعی مسافتِ سفر (تقریباً ۷۸ تا ۸۸ کلومیٹر اپنے شہر کی حدود سے باہر) پر روانہ ہو اور وہاں پندرہ دن (یا جمہور کے نزدیک ۴ دن) سے کم قیام کا ارادہ ہو تو وہ مسافر شمار ہوتا ہے۔ صحیح مسلم اور صحیح بخاری میں صحابہ کرامؓ نبی ﷺ کے ساتھ سفر میں ہوتے تھے؛ بعض روزہ رکھتے اور بعض افطار کر لیتے اور کوئی کسی پر اعتراض نہ کرتا۔',
          en: 'Once leaving one’s city limits on a valid journey (~78–88 km+), the traveler concession applies regardless of transportation comfort. In Sahih Bukhari & Muslim, Companions traveled with the Prophet ﷺ—some fasted and some did not, and neither criticized the other.',
        },
        bullets: [
          {
            ur: 'کون سی صورت افضل ہے؟ اگر سفر آرام دہ ہو اور کوئی مشقت نہ ہو تو رمضان کے بابرکت ماحول میں روزہ رکھ لینا بعض فقہاء کے نزدیک افضل ہے تاکہ بعد میں قضا کا بوجھ نہ رہے؛ اور اگر سفر میں تھکن، گرمی یا کام کی مشقت ہو تو رخصت قبول کر کے روزہ چھوڑ دینا افضل ہے۔',
            en: 'Which is better? When travel is easy and trouble-free, fasting with everyone avoids later Qaza; when travel causes genuine fatigue, heat, or hardship, taking Allah’s concession is better—and insisting on fasting during severe harm is disliked ("Not righteousness to fast in severe travel hardship", Bukhari 1946).',
          },
          {
            ur: 'سفر کے دوران مشقت ہونے پر روزہ توڑنا: اگر کسی نے صبح روزہ رکھا اور دن میں سفر پر نکلنا پڑا جہاں سخت دقت پیش آئی تو سفر کی رخصت سے روزہ کھولنا جائز ہے، اور بعد میں صرف قضا ہوگی (کوئی کفارہ نہیں)۔',
            en: 'If you began fasting at home and then embarked on a journey where hardship occurred, breaking the fast is valid with Qaza only (no expiation).',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'اپنی توانائی اور سفر کی نوعیت دیکھ کر فیصلہ کریں', en: 'Evaluate Journey Comfort Honestly' },
        detail: {
          ur: 'مختصر آرام دہ فلائٹ یا ٹرین میں آسانی ہو تو روزہ رکھیں، ورنہ بلا تردد سفر کی رخصت اختیار کریں۔',
          en: 'Fast if comfortable without strain; accept the exemption gladly if facing long fatigue or dehydration.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'ہوائی جہاز میں افطار مقامی سورج غروب ہونے پر کریں', en: 'Follow Visible Horizon Sunset During Flights' },
        detail: {
          ur: 'اگر جہاز مغرب کی طرف جا رہا ہو تو دن طویل ہو سکتا ہے؛ جب تک جہاز کی کھڑکی سے سورج غروب نہ ہو افطار نہ کریں—یا اگر بہت لمبا ہو جائے تو سفر کی رخصت سے افطار کر کے بعد میں قضا کر لیں۔',
          en: 'On flights moving westward, daylight stretches longer; wait until the sun sets from your altitude, or use the travel exemption to break fast and make it up later.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        184,
        'پھر جو تم میں سے بیمار ہو یا سفر پر ہو تو وہ دوسرے دنوں سے گنتی پوری کرے۔',
        'So whoever among you is ill or on a journey [during them] - then an equal number of days [are to be made up].',
        {
          ur: 'مسافر کے لیے روزہ مؤخر کر کے بعد میں قضا کرنے کا قرآنی حکم۔',
          en: 'Grants explicit permission for travelers to defer fasts to later days.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-2635', {
        ur: 'سفر میں روزے کے معاملے میں صحابہ و نبی ﷺ کے تعامل اور رخصت کا صحیح حوالہ۔',
        en: 'Illustrates authentic prophetic practice regarding fasting versus breaking fast during travel.',
      }),
    ],
    faqs: [
      {
        id: 'rs-q1',
        question: { ur: 'کیا روزانہ 80 کلومیٹر دوسرے شہر ملازمت پر جانے والا بھی مسافر شمار ہوگا؟', en: 'Does a daily commuter traveling 80km to work count as a traveler every Ramadan day?' },
        answer: {
          ur: 'اصولِ فقہ کے مطابق جب وہ اپنے شہر کی آبادی سے سفر کی مسافت پر نکل جائے تو مسافر کی رخصت موجود ہے، تاہم چونکہ یہ اس کا مستقل روزگار ہے اس لیے اگر واقعی شدید مشقت نہ ہو تو روزہ رکھنا بہتر ہے تاکہ قضا جمع نہ ہو جائیں۔',
          en: 'Technically the travel concession triggers beyond city limits on qualifying distances, yet regular commuters are advised to fast whenever feasible so makeup days do not pile up unmanageably.',
        },
        reference: 'Classical travel Fiqh & regular commute guidance',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'ہوائی جہاز میں روانگی والے شہر کے وقتِ افطار پر ہی کھا لینا جبکہ باہر سورج چمک رہا ہو۔', en: 'Breaking fast on a plane based on departure city time while sunlight is still visible outside.' },
        correction: {
          ur: 'افطار کا تعلق اپنے مقام پر سورج کے واقعی غروب ہونے سے ہے، نہ کہ پچھلے شہر کی گھڑی سے۔',
          en: 'Iftar depends on actual sunset at your current airborne position.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سفر میں روزے کی ابتدا پر فقہی باریکی', en: 'Breaking a Fast Already Started on Travel Day' },
        body: {
          ur: 'فقہِ حنفی میں اگر کوئی مقیم ہو کر روزہ رکھے اور دن میں سفر شروع کرے تو بلا شدید عذر اسے پورا کرنا چاہیے جبکہ جمہور (حنبلی و دیگر) سفر شروع ہوتے ہی توڑنے کی اجازت دیتے ہیں—تاہم دونوں کے مطابق شدید مشقت میں کھولنے پر صرف قضا ہے۔',
          en: 'Hanafi scholars prefer completing a fast started at home unless hardship arises, whereas Hanbali jurists allow breaking once travel starts. In hardship, all permit breaking with Qaza only.',
        },
      },
    ],
    researchSources: makeResearchSources('safar mein roza rakhna ya chhodna', 'Travel Fasting Rulings — Verified', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'roza-haiz-nifas',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'حیض و نفاس کے چھوٹے ہوئے روزے: حرمتِ صوم، قضا کا واجب اور استحاضہ کا فرق',
      en: 'Menstruation (Haiz) & Post-Natal (Nifas) Fasting Rulings & Makeup Guide',
    },
    shortSubtitle: {
      ur: 'ایامِ ماہواری میں روزے کی ممانعت، نماز معاف مگر روزے کی قضا کیوں، اور رات کو پاک ہونے پر روزے کا حکم',
      en: 'Why prayer is excused while missed fasts are made up, Istihazah vs Haiz & pre-dawn purification',
    },
    briefIntro: {
      ur: 'خواتین کے لیے طہارت اور رمضان کے خصوصی احکام سمجھنا انتہائی ضروری ہے۔ ماہواری (حیض) اور ولادت کے بعد کے خون (نفاس) کے دوران اللہ تعالیٰ نے خواتین پر روزہ رکھنا حرام قرار دیا ہے، لیکن رمضان کے بعد ان چھوٹے ہوئے روزوں کی قضا واجب کی ہے۔ اس مضمون میں صحیحین کی احادیث سے حیض و نفاس، فجر سے قبل پاک ہونے اور غیر معمولی خون (استحاضہ) کے احکام وضاحت سے بیان کیے گئے ہیں۔',
      en: 'Understanding fasting rules during menstruation (Haiz) and postnatal bleeding (Nifas) prevents both unnecessary guilt and invalid worship. Islam strictly prohibits fasting during Haiz/Nifas while requiring makeup fasts later—never makeup prayers. This guide covers pre-dawn cessation, daytime onset, and irregular bleeding (Istihazah).',
    },
    explanationSections: [
      {
        id: 'haiz-nifas-rules',
        heading: { ur: 'حیض و نفاس میں روزے کا شرعی حکم اور قضا کا طریقہ', en: 'Prohibition During Bleeding & Obligation of Later Qaza' },
        body: {
          ur: 'صحیح بخاری (۳۰۴) اور صحیح مسلم میں حضرت عائشہؓ نے وضاحت فرمائی کہ ہمیں ایامِ حیض کے چھوٹے ہوئے روزوں کی قضا کا حکم دیا جاتا تھا اور نمازوں کی قضا کا حکم نہیں دیا جاتا تھا۔ یہ اللہ کی طرف سے خواتین پر بڑی رحمت و تخفیف ہے کہ پانچ وقت کی نمازوں کی کثیر تعداد معاف کر دی گئی، جبکہ سال میں صرف چند روزے آسانی سے بعد میں رکھ لیے جائیں۔',
          en: 'In Sahih Muslim and Sahih al-Bukhari (304), Aishah (RA) explained: "We were ordered to make up the missed fasts, and were not ordered to make up the missed prayers." This reflects immense divine ease so women do not suffer the burden of making up hundreds of prayers.',
        },
        bullets: [
          {
            ur: 'دن میں حیض آ جانا: اگر روزے کی حالت میں افطار سے ایک منٹ پہلے بھی ماہواری شروع ہو جائے تو اس دن کا روزہ ختم ہو جاتا ہے اور بعد میں اس کی قضا رکھی جائے گی۔',
            en: 'Onset During Day: Even if menstruation begins moments before sunset, that day’s fast ends and must be made up after Ramadan.',
          },
          {
            ur: 'فجر سے پہلے پاک ہونا: اگر رات کو طلوعِ فجر سے پہلے خون بند ہو جائے تو عورت سحری کر کے روزے کی نیت کر لے—غسل فجر کی نماز کے لیے طلوعِ فجر کے فوراً بعد بھی کیا جا سکتا ہے۔',
            en: 'Cessation Before Fajr: If bleeding stops cleanly before true Fajr, she may intend the fast and bathe shortly afterward for Fajr prayer.',
          },
          {
            ur: 'استحاضہ (بیماری کا خون): اگر حیض کی مقررہ مدت یا عام عادت (زیادہ سے زیادہ ۱۰ یا ۱۵ دن، فقہی ضابطے کے مطابق) کے بعد بیماری کی وجہ سے خون جاری رہے تو وہ استحاضہ ہے؛ اس میں ہر نماز کے لیے نیا وضو کر کے نماز بھی پڑھی جائے گی اور رمضان کے روزے بھی رکھے جائیں گے۔',
            en: 'Istihazah (Irregular Medical Bleeding): Beyond normal menstrual duration/maximum limits, irregular spotting does not stop Salah or Ramadan fasting—perform fresh Wudu for each prayer.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'ایام کے دوران اللہ کے حکم کی تعمیل میں کھائیں پئیں', en: 'Honor Allah’s Concession Without Guilt' },
        detail: {
          ur: 'حالتِ حیض میں روزے کی نیت سے بھوکا رہنا نیکی نہیں بلکہ حکمِ شریعت کی خلاف ورزی ہے؛ ذکر، دعا اور تلاوت (بغیر مصحف چھوئے) جاری رکھیں۔',
          en: 'Do not fast as a "show of piety" during menstruation; engage in Dhikr, Dua, and charity while eating normally.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'رمضان کے بعد شوال سے شعبان تک قضا مکمل کریں', en: 'Complete Missed Fasts Gradually Before Next Ramadan' },
        detail: {
          ur: 'شوال، ایامِ بیض یا سردیوں کے مختصر دنوں میں اپنے چھوٹے ہوئے روزوں کی گنتی پوری کر لیں۔',
          en: 'Complete your makeup count comfortably across the year, especially during shorter winter days.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        222,
        'اور وہ آپ سے حیض کے بارے میں پوچھتے ہیں؛ کہہ دیجیے وہ ایک تکلیف و گندگی کی حالت ہے۔',
        'And they ask you about menstruation. Say, "It is harm..."',
        {
          ur: 'ایامِ حیض کی شرعی نوعیت کا بنیادی قرآنی حوالہ۔',
          en: 'Addresses menstruation rulings in Islamic law.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-304', {
        ur: 'حیض کی حالت میں نماز اور روزہ ترک کرنے کی واضح نبوی صراحت۔',
        en: 'Explicit Prophetic confirmation that menstruating women abstain from Salah and fasting.',
      }),
      hadithRef('bukhari-321', {
        ur: 'حیض و طہارت اور قضا کے حوالے سے امہات المؤمنین کی تعلیم۔',
        en: 'Clarifies post-menstrual purification and resumption of worship.',
      }),
    ],
    faqs: [
      {
        id: 'rh-q1',
        question: { ur: 'کیا حیض روکنے کے لیے گولیاں کھا کر پورے رمضان کے روزے رکھنا جائز ہے؟', en: 'Is taking medication to delay menstruation so one can fast all of Ramadan permissible?' },
        answer: {
          ur: 'اگر مستند ڈاکٹر کی رائے میں صحت کو کوئی نقصان نہ ہو تو مباح ہے، البتہ بہتر اور فطری طریقہ یہی ہے کہ اللہ کی دی ہوئی رخصت قبول کی جائے اور بعد میں قضا رکھ لی جائے۔',
          en: 'Permissible if medically safe, though scholars recommend respecting natural cycles and making up missed fasts peacefully afterward.',
        },
        reference: 'Contemporary juristic consensus on medical safety',
      },
      {
        id: 'rh-q2',
        question: { ur: 'اگر کسی وجہ سے اگلے رمضان تک پچھلے قضا روزے نہ رکھ سکی تو کیا کرے؟', en: 'What if missed Ramadan fasts were delayed until the next Ramadan arrived?' },
        answer: {
          ur: 'نئے رمضان کے روزے وقت پر رکھے جائیں گے اور عید کے بعد فوراً پچھلی قضا پوری کی جائے۔ بلا عذر تاخیر پر توبہ استغفار کرے (جمہور شافعی و دیگر کے نزدیک بلا عذر تاخیر پر ساتھ فدیہ بھی ہے جبکہ حنفیہ کے نزدیک صرف قضا اور توبہ لازم ہے)۔',
          en: 'Observe the new Ramadan first, then complete the old makeup days immediately after Eid; scholars differ on whether an extra charity penalty applies if delayed without excuse.',
        },
        reference: 'Qur’an 2:184–185; classical schools on delayed Qaza',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'رات کو پاکی کا یقین ہونے کے باوجود غسل نہ کرنے کی وجہ سے سحری نہ کرنا اور روزہ چھوڑ دینا۔', en: 'Skipping Suhoor and the next day’s fast because bleeding stopped right before dawn leaving no time for Ghusl.' },
        correction: {
          ur: 'طلوعِ فجر سے پہلے خون بند ہو گیا ہو تو سحری کھا کر روزے کی نیت کر لیں اور فجر کے وقت غسل کر لیں۔',
          en: 'Begin the fast if clean before dawn and perform Ghusl immediately afterward for Fajr.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'ماہواری میں عبادات کے دیگر دروازے کھلے ہیں', en: 'Alternative Worship During Haiz' },
        body: {
          ur: 'نماز و روزے کی عارضی معافی کا مطلب اللہ سے دوری نہیں—آپ صبح و شام کے اذکار، استغفار، درود، صدقہ و افطار کی تیاری کے ثواب اور دعاؤں کے ذریعے بھرپور اجر کما سکتی ہیں۔',
          en: 'Dhikr, Istighfar, Duas, charity, and preparing Iftar for others earn vast reward even during excused days.',
        },
      },
    ],
    researchSources: makeResearchSources('haiz aur nifas mein roza qaza', 'Menstruation Fasting Rulings — Bukhari 304', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'ramadan-aakhri-ashra-itikaf',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'رمضان کا آخری عشرہ، شبِ قدر کی تلاش اور اعتکاف کے مسنون احکام',
      en: 'Last Ten Nights of Ramadan, Laylatul Qadr & Sunnah Rulings of Itikaf',
    },
    shortSubtitle: {
      ur: 'طاق راتوں میں عبادت، لیلۃ القدر کی مسنون دعا، اعتکاف کی شرائط اور معتکف کے لیے مسجد سے نکلنے کے حدود',
      en: 'Seeking Laylatul Qadr in odd nights, authentic Dua, mosque Itikaf rules & valid excuses to exit',
    },
    briefIntro: {
      ur: 'رمضان المبارک کے آخری دس دن پورے سال کا سب سے بابرکت وقت ہیں۔ ان ہی راتوں میں لیلۃ القدر آتی ہے جس کی ایک رات کی عبادت ہزار مہینوں (تقریباً ۸۳ سال) سے بہتر ہے۔ نبی اکرم ﷺ آخری عشرے میں کمر کس لیتے، راتوں کو جاگتے، گھر والوں کو جگاتے اور مسجد میں اعتکاف فرماتے تھے۔ اس مضمون میں شبِ قدر کی تلاش اور اعتکاف کے تمام عملی مسائل بیان کیے گئے ہیں۔',
      en: 'The final ten nights of Ramadan represent the spiritual peak of the Islamic year, containing Laylatul Qadr—better than a thousand months. The Prophet ﷺ tightened his waist belt, stayed up in worship, awakened his family, and observed Itikaf in the mosque. This guide details seeking Laylatul Qadr and practical rules of Itikaf.',
    },
    explanationSections: [
      {
        id: 'laylatul-qadr-search',
        heading: { ur: 'شبِ قدر کی تلاش اور ۲۷ویں شب پر انحصار کی اصلاح', en: 'Seeking Laylatul Qadr Across All Odd Nights' },
        body: {
          ur: 'صحیح بخاری (۲۰۱۷) میں رسول اللہ ﷺ نے فرمایا: لیلۃ القدر کو رمضان کے آخری عشرے کی طاق راتوں (۲۱، ۲۳، ۲۵، ۲۷، ۲۹) میں تلاش کرو۔ صرف ۲۷ویں شب کو حتمی سمجھ کر باقی راتیں سست ہو جانا یا بازاروں میں ضائع کرنا بڑی محرومی ہے۔',
          en: 'In Sahih al-Bukhari 2017, the Prophet ﷺ commanded seeking Laylatul Qadr throughout all odd nights of the last ten days (21st, 23rd, 25th, 27th, 29th). Treating only the 27th night as guaranteed causes many to miss the true night.',
        },
        bullets: [
          {
            ur: 'مسنون دعا: ام المؤمنین عائشہؓ کو نبی ﷺ نے سکھایا کہ شبِ قدر پانے پر یہ دعا کثرت سے پڑھیں: "اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّیْ"۔',
            en: 'Prophetic Dua: "Allahumma innaka ‘afuwwun tuhibbul-‘afwa fa‘fu ‘anni" (O Allah, You are Pardoning and love pardon, so pardon me).',
          },
          {
            ur: 'آخری عشرے میں عشاء اور فجر باجماعت پڑھنے، قیام اللیل، تلاوت اور صدقہ جاری رکھنے کا اہتمام کریں۔',
            en: 'Guard Isha and Fajr in congregation, offer sincere Qiyam, give modest nightly charity, and reflect on Qur’an.',
          },
        ],
      },
      {
        id: 'itikaf-essential-rulings',
        heading: { ur: 'اعتکاف کا طریقہ، مسجد کی شرط اور جائز ضروریات', en: 'Essential Rulings of Itikaf & Permitted Exits' },
        body: {
          ur: 'مسنون اعتکاف بیسویں رمضان کے غروبِ آفتاب سے پہلے مسجد میں داخل ہو کر عید کا چاند نظر آنے تک وہیں ٹھہرنے کا نام ہے (صحیح بخاری ۲۰۲۵)۔ اعتکاف کا اصل مقصد دنیاوی مشاغل سے کٹ کر خالص اللہ سے تعلق جوڑنا ہے۔',
          en: 'Sunnah Itikaf begins before sunset on the 20th of Ramadan and lasts until the Shawwal crescent is confirmed (Bukhari 2025). Its goal is stepping away from worldly distractions into serene devotion.',
        },
        bullets: [
          {
            ur: 'کب باہر نکل سکتے ہیں؟ بشری حاجات (پیشاب، پاخانہ، ضروری غسلِ جنابت/جمعہ) یا اگر کھانا پہنچانے والا نہ ہو تو کھانا لانے کے لیے مسجد سے نکلنا جائز ہے۔ بلا ضرورت گپ شپ یا بازار جانا اعتکاف فاسد کر دیتا ہے۔',
            en: 'Leaving the Masjid: Allowed strictly for restroom/hygiene necessities, obligatory Ghusl, or fetching food if no one delivers it—unnecessary outings or chatting voids Itikaf.',
          },
          {
            ur: 'خواتین کا اعتکاف: جمہور کے نزدیک مسجد میں محفوظ انتظام ہو تو مسجد میں، جبکہ فقہِ حنفی میں خواتین کے لیے گھر کی مخصوص جائے نماز (مسجدِ بیت) میں اعتکاف مشروع و بہتر ہے۔',
            en: 'Women’s Itikaf: Majority allow it in a secure mosque section, while Hanafi jurisprudence recommends observing Itikaf in a dedicated quiet prayer corner at home.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'آخری دس راتوں کا متوازن شیڈول بنائیں', en: 'Plan All Final Ten Nights Evenly' },
        detail: {
          ur: 'موبائل و خریداری رمضان کے آخری عشرے سے پہلے ہی مکمل کر لیں تاکہ آخری دس راتیں یکسوئی سے عبادت میں گزریں۔',
          en: 'Finish Eid shopping early before the 20th of Ramadan so the last ten nights stay peaceful and distraction-free.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'مسنون اعتکاف یا کم از کم نفلی اعتکاف کریں', en: 'Enter Full 10-Day or Short Voluntary Itikaf' },
        detail: {
          ur: 'اگر ۱۰ دن ممکن نہ ہوں تو رات یا چند گھنٹے مسجد میں گزارتے ہوئے نفلی اعتکاف کی نیت کر لیں۔',
          en: 'If full ten-day Itikaf is unfeasible due to work, observe shorter voluntary Itikaf on nights or weekends.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        97,
        1,
        'بے شک ہم نے اس (قرآن) کو شبِ قدر میں نازل فرمایا۔',
        'Indeed, We sent the Qur’an down during the Night of Decree.',
        {
          ur: 'شبِ قدر کی عظمت اور نزولِ قرآن سے اس کے تعلق کا بیان۔',
          en: 'Establishes Laylatul Qadr as the blessed night of the Qur’an’s revelation.',
        }
      ),
      quranRef(
        97,
        3,
        'شبِ قدر ہزار مہینوں سے بہتر ہے۔',
        'The Night of Decree is better than a thousand months.',
        {
          ur: 'ایک رات کی عبادت کے ۸۳ سال سے زائد عبادت کے برابر ہونے کی قرآنی بشارت۔',
          en: 'Highlights the unmatched reward of worship on Laylatul Qadr.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-2017', {
        ur: 'رمضان کے آخری عشرے کی طاق راتوں میں شبِ قدر تلاش کرنے کا واضح حکم۔',
        en: 'Commands searching for Laylatul Qadr in the odd nights of the last ten days.',
      }),
      hadithRef('bukhari-2025', {
        ur: 'نبی ﷺ کا ہر سال رمضان کے آخری عشرے میں اعتکاف فرمانے کی مستند سنت۔',
        en: 'Confirms the Prophet’s consistent practice of Itikaf during the last ten days until his passing.',
      }),
    ],
    faqs: [
      {
        id: 'ri-q1',
        question: { ur: 'کیا اعتکاف کے دوران موبائل فون استعمال کرنا اعتکاف توڑ دیتا ہے؟', en: 'Does using a smartphone during Itikaf break the Itikaf?' },
        answer: {
          ur: 'شرعاً موبائل سے اعتکاف ٹوٹتا نہیں، البتہ سوشل میڈیا، گپ شپ اور غیر ضروری باتوں میں لگے رہنا اعتکاف کی اصل روح (خلوت اور ذکر) کو ضائع کر دیتا ہے—صرف انتہائی ضروری کال تک محدود رکھیں۔',
          en: 'It does not technically void Itikaf, yet browsing social media defeats the purpose of spiritual seclusion; limit phone usage strictly to emergencies.',
        },
        reference: 'Sahih al-Bukhari 2025; etiquette of spiritual seclusion',
      },
      {
        id: 'ri-q2',
        question: { ur: 'کیا نفلی اعتکاف ایک رات یا چند گھنٹوں کا بھی ہو سکتا ہے؟', en: 'Can voluntary Itikaf be observed for a single night or few hours?' },
        answer: {
          ur: 'جی ہاں! جمہور فقہاء کے نزدیک نفلی اعتکاف چند گھنٹوں یا ایک رات کے لیے بھی مسجد میں نیت کے ساتھ کیا جا سکتا ہے، اس کے لیے روزہ یا دس دن کی شرط صرف سنتِ مؤکدہ اعتکاف میں ہے۔',
          en: 'Yes. Majority scholars allow voluntary Itikaf for a few hours or one night with sincere intention.',
        },
        reference: 'Classical Fiqh consensus on voluntary Itikaf',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'اعتکاف میں بیٹھ کر مسجد کے کونے میں دنیاوی سیاست، کاروباری گپ شپ اور ہنسی مذاق کی محفلیں جمانا۔', en: 'Turning the mosque Itikaf tent into a social lounge for loud gossip and idle talk.' },
        correction: {
          ur: 'معتکف کو اپنی زبان اور وقت کی حفاظت کرنی چاہیے اور تلاوت، ذکر، مطالعہ اور دعا میں مشغول رہنا چاہیے۔',
          en: 'Guard silence, privacy, and devotion during Itikaf.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: '۲۷ویں شب کی بجائے عید کی چاند راتوں سمیت طاق راتوں کی قدر', en: 'Do Not Neglect Nights 21, 23, 25 & 29' },
        body: {
          ur: 'عید کی تیاریوں کے باعث ۲۷ویں کے بعد آخری دو راتوں میں مساجد خالی ہو جاتی ہیں، حالانکہ ۲۹ویں شب بھی طاق رات ہے—آخر تک عبادت جاری رکھیں۔',
          en: 'Keep worship strong through the 29th night rather than abandoning the mosque right after the 27th.',
        },
      },
    ],
    researchSources: makeResearchSources('aakhri ashra shab e qadr aur itikaf', 'Last Ten Nights & Itikaf — Bukhari 2017, 2025', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'nafli-shawwal-ashura-arafah',
    categoryId: 'roza',
    subcategoryId: 'roza-exemptions-virtues',
    title: {
      ur: 'نفلی روزے: شوال کے ۶ روزے، یومِ عاشورہ، یومِ عرفہ اور ممنوعہ ایام',
      en: 'Voluntary Fasts: Six Days of Shawwal, Ashura, Arafah & Forbidden Days',
    },
    shortSubtitle: {
      ur: 'شوال کے روزوں کی فضیلت و ترتیب، عرفہ اور عاشورہ کے روزوں کے گناہ معاف کرنے کا اجر، اور کن دنوں میں روزہ حرام ہے',
      en: 'Virtues of 6 Shawwal fasts, Day of Arafah, 9–10 Muharram, Mondays/Thursdays & prohibited days',
    },
    briefIntro: {
      ur: 'رمضان کے بعد نفلی روزے اللہ کے قرب، شکر اور سال بھر کی معنوی تازگی کا بہترین ذریعہ ہیں۔ نبی اکرم ﷺ نے شوال کے چھ روزوں کو پورے سال کے روزوں کے برابر، یومِ عرفہ کے روزے کو دو سال کے گناہوں کا کفارہ اور یومِ عاشورہ کو ایک سال کے صغیرہ گناہوں کی معافی کا سبب بتایا۔ ساتھ ہی شریعت نے عیدین اور ایامِ تشریق میں روزہ رکھنے سے منع فرمایا ہے۔',
      en: 'Voluntary fasting keeps spiritual discipline alive year-round. The Prophet ﷺ linked six fasts in Shawwal to the reward of fasting an entire year, the Day of Arafah to expiating two years of minor sins, and Ashura to one year—while forbidding fasting on both Eid days and the Days of Tashreeq. This guide explains all rules cleanly.',
    },
    explanationSections: [
      {
        id: 'virtuous-voluntary-fasts',
        heading: { ur: 'اہم مسنون نفلی روزے اور ان کے فضائل', en: 'Key Recommended Voluntary Fasts & Rewards' },
        body: {
          ur: 'صحیح احادیث میں سال بھر کے مختلف اوقات میں جن نفلی روزوں کی خاص ترغیب آئی ہے ان میں نمایاں یہ ہیں:',
          en: 'Authentic Sunnah highlights several high-reward voluntary fasting occasions throughout the Hijri calendar:',
        },
        bullets: [
          {
            ur: 'شوال کے چھ روزے (صحیح مسلم ۲۷۵۸): جس نے رمضان کے روزے رکھے پھر اس کے بعد شوال کے ۶ روزے رکھے تو گویا اس نے ہمیشہ (پورا سال) روزے رکھے۔ یہ ۶ روزے لگاتار عید کے اگلے دن سے بھی رکھے جا سکتے ہیں اور پورے ماہِ شوال میں الگ الگ کر کے بھی۔',
            en: 'Six Days of Shawwal (Muslim 2758): Fasting Ramadan followed by six days of Shawwal equals fasting a full year. They may be observed consecutively or spaced throughout Shawwal.',
          },
          {
            ur: 'یومِ عرفہ (۹ ذوالحجہ) — غیر حاجی کے لیے (صحیح مسلم ۲۷۴۶): گزشتہ ایک سال اور آنے والے ایک سال کے صغیرہ گناہوں کا کفارہ بن جاتا ہے (حجاج کرام کے لیے میدانِ عرفات میں طاقت کے پیشِ نظر روزہ نہ رکھنا مسنون ہے)۔',
            en: 'Day of Arafah (9th Dhul Hijjah, Muslim 2746): Expiates two years of minor sins for non-pilgrims (pilgrims at Arafah abstain to stay strong for Dua).',
          },
          {
            ur: 'یومِ عاشورہ (۱۰ محرم، ساتھ ۹ یا ۱۱ محرم ملا کر): گزرے ہوئے ایک سال کے صغیرہ گناہوں کی بخشش کا سبب، اور یہود کی مشابہت سے بچنے کے لیے ۹ یا ۱۱ محرم کا روزہ ساتھ ملانا مستحب ہے۔',
            en: 'Day of Ashura (10th Muharram): Expiates one past year of minor sins; pairing it with the 9th (or 11th) distinguishes Muslim observance.',
          },
          {
            ur: 'پیر و جمعرات اور ایامِ بیض (ہر قمری ماہ کی ۱۳، ۱۴، ۱۵ تاریخ) کے روزے۔',
            en: 'Mondays & Thursdays, plus the White Days (13th, 14th, 15th of every lunar month).',
          },
        ],
      },
      {
        id: 'prohibited-fasting-days',
        heading: { ur: 'وہ دن جن میں روزہ رکھنا منع یا حرام ہے', en: 'Days on Which Fasting Is Prohibited' },
        body: {
          ur: 'سال میں پانچ دن ایسے ہیں جن میں روزہ رکھنا شرعاً حرام ہے: (۱) عید الفطر کا دن (یکم شوال)، (۲) عید الاضحیٰ کا دن (۱۰ ذوالحجہ)، اور (۳-۵) ایامِ تشریق (۱۱، ۱۲، ۱۳ ذوالحجہ—سوائے حجِ تمتع/قران میں ہدی نہ پانے والے حاجی کے)۔ نیز صرف جمعہ کے دن کو خاص کر کے نفلی روزہ رکھنے سے بھی منع فرمایا گیا ہے۔',
          en: 'Fasting is strictly forbidden on five days every year: Eid al-Fitr, Eid al-Adha, and the three Days of Tashreeq (11–13 Dhul Hijjah, except pilgrims lacking a sacrificial animal). Fasting Friday alone without Thursday or Saturday is also disliked.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'شوال میں پہلے رمضان کے قضا روزے یا ساتھ ترتیب بنائیں', en: 'Prioritize Ramadan Makeup Fasts Appropriately' },
        detail: {
          ur: 'اکثر فقہاء (بالخصوص حنابلہ) کے نزدیک رمضان کے چھوٹے ہوئے قضا روزے پہلے مکمل کر کے پھر شوال کے ۶ روزے رکھنا حدیث کے الفاظ ("رمضان کے بعد") کے زیادہ قریب ہے، جبکہ حنفی و شافعی علماء کے نزدیک قضا سال میں کبھی بھی ممکن ہونے کی وجہ سے شوال میں ۶ نفل پہلے رکھ لینا بھی درست ہے۔',
          en: 'Completing missed Ramadan Qaza fasts first before the six Shawwal fasts is ideal; scholars also allow observing Shawwal fasts first when time is short and completing Qaza afterward.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        184,
        'اور اگر تم روزہ رکھو تو تمہارے لیے زیادہ بہتر ہے اگر تم علم رکھتے ہو۔',
        'And to fast is best for you, if you only knew.',
        {
          ur: 'صحت و استطاعت کے ساتھ روزے کی فضیلت و برکت کا قرآنی بیان۔',
          en: 'Affirms the enduring spiritual excellence of fasting.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-2758', {
        ur: 'رمضان کے بعد شوال کے چھ روزے رکھنے پر پورے سال کے روزوں کے ثواب کی صحیح بشارت۔',
        en: 'Guarantees the reward of perpetual fasting for adding six fasts in Shawwal.',
      }),
      hadithRef('muslim-2746', {
        ur: 'یومِ عرفہ اور یومِ عاشورہ کے نفلی روزوں کی عظیم مغفرت کا صحیح مسلم کا مستند بیان۔',
        en: 'Records the Prophet’s teaching on the expiation of Arafah and Ashura fasts.',
      }),
      hadithRef('muslim-2652', {
        ur: 'یومِ عاشورہ کے روزے کی اہمیت اور امت کو اس کی ترغیب۔',
        en: 'Confirms early Prophetic encouragement toward observing Ashura.',
      }),
    ],
    faqs: [
      {
        id: 'ns-q1',
        question: { ur: 'کیا نفلی روزہ شروع کرنے کے بعد کسی دعوت یا مہمان نوازی کی وجہ سے توڑا جا سکتا ہے؟', en: 'Can a voluntary (Nafl) fast be broken due to a host’s invitation or hardship?' },
        answer: {
          ur: 'جی ہاں، نفلی روزے میں انسان خود اپنا امیر ہے (سوائے قضا و نذر کے)؛ مہمان نوازی یا عذر پر نفلی روزہ توڑنے میں حرج نہیں—البتہ فقہِ حنفی کے نزدیک شروع کردہ نفلی روزہ بلا عذر توڑنے پر احتیاطاً بعد میں ایک دن اس کی قضا رکھی جائے جبکہ شافعی و حنبلی علماء کے نزدیک نفلی توڑنے پر قضا بھی لازم نہیں۔',
          en: 'Yes, voluntary fasts may be broken for hospitality or difficulty; Shafi’i/Hanbali jurists require no makeup, while Hanafi jurists advise making up a voluntarily initiated fast.',
        },
        reference: 'Sahih Muslim 1154 & Sunan Abu Dawud 2456',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صرف جمعہ کے دن کو خاص کر کے نفلی روزہ رکھنا یا ۱۱-۱۳ ذوالحجہ (ایامِ تشریق) میں روزہ رکھ لینا۔', en: 'Singling out Fridays alone for Nafl fasts or fasting during the Days of Tashreeq (11–13 Dhul Hijjah).' },
        correction: {
          ur: 'جمعہ کے ساتھ جمعرات یا ہفتہ ملائیں، اور عیدین و ایامِ تشریق میں کھانے پینے کی شریعت کی دعوت قبول کریں۔',
          en: 'Pair Friday with Thursday or Saturday, and never fast during Eid or Tashreeq days.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'شوال کے ۶ روزوں اور قضا کی نیت ایک ساتھ؟', en: 'Can One Fast Combine Qaza & Shawwal Intention?' },
        body: {
          ur: 'محقق علماء کے نزدیک واجب قضا اور نفل شوال دو الگ عبادات ہیں—اگر کسی کے ذمے قضا ہو تو بہتر ہے کہ قضا الگ اور شوال کے ۶ روزے الگ رکھے تاکہ دونوں کا مکمل اور یقینی اجر حاصل ہو۔',
          en: 'Keeping Ramadan Qaza days separate from the six voluntary Shawwal fasts ensures fulfilling the full prophetic reward cleanly.',
        },
      },
    ],
    researchSources: makeResearchSources('nafli roze shawwal ashura arafah', 'Voluntary Fasts — Muslim 2746, 2758', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 04. ZAKAT & SADAQAT — 5 Remaining Topics
  // =========================================================================
  {
    id: 'zakat-nisab-gold-silver',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-obligations',
    title: {
      ur: 'زکوٰۃ کا نصاب، سونا، چاندی اور استعمال ہونے والے زیورات کے احکام',
      en: 'Nisab of Zakat: Gold, Silver & Everyday Personal Jewelry Rulings',
    },
    shortSubtitle: {
      ur: 'ساڑھے سات تولہ سونا بمقابلہ ساڑھے باون تولہ چاندی (نقدی میں کس کا نصاب؟) اور خواتین کے استعمال شدہ زیور پر زکوٰۃ',
      en: '7.5 Tola (87.48g) Gold vs 52.5 Tola (612.36g) Silver standards, mixed wealth & jewelry scholarly views',
    },
    briefIntro: {
      ur: 'زکوٰۃ صرف صاحبِ نصاب مسلمانوں پر سال گزرنے کے بعد ۲.۵ فیصد فرض ہے۔ لیکن سونے اور چاندی کی موجودہ عالمی قیمتوں میں شدید فرق کی وجہ سے ہر سال دو بڑے سوالات پوچھے جاتے ہیں: نقدی و کاروباری مال میں نصاب سونے کے مطابق لگایا جائے یا چاندی کے مطابق؟ اور خواتین کے زیرِ استعمال سونے کے زیور پر زکوٰۃ فرض ہے یا معاف؟ اس مضمون میں دونوں سوالات کا دلائل کی روشنی میں واضح جائزہ پیش کیا گیا ہے۔',
      en: 'Zakat becomes obligatory once personal net Zakatable wealth reaches the Nisab threshold and remains for one lunar year (Hawl). Because modern gold and silver prices diverge vastly, Muslims frequently ask which threshold applies to cash/savings and whether women’s worn gold jewelry is Zakatable. This guide explains both clearly and respectfully.',
    },
    explanationSections: [
      {
        id: 'gold-vs-silver-nisab',
        heading: { ur: 'سونے اور چاندی کا نصاب اور نقدی کے لیے معیار', en: 'Gold & Silver Thresholds for Cash & Savings' },
        body: {
          ur: 'احادیثِ صحیحہ کی رو سے سونے کا نصاب ۲۰ دینار (تقریباً ۸۷.۴۸ گرام یا ۷.۵ تولہ) اور چاندی کا نصاب ۲۰۰ درہم یا ۵ اوقیہ (تقریباً ۶۱۲.۳۶ گرام یا ۵۲.۵ تولہ) ہے۔ اگر کسی کے پاس خالص صرف سونا ہو تو اس کا نصاب ۷.۵ تولہ ہے؛ البتہ اگر کسی کے پاس صرف نقدی، بینک بیلنس، یا سونا اور نقدی ملے ہوئے ہوں تو فقہائے کرام کے ہاں دو مشہور موقف ہیں:',
          en: 'Authentic Hadith establish Nisab at 20 dinars of gold (~87.48g / 7.5 tolas) and 200 dirhams / 5 awaq of silver (~612.36g / 52.5 tolas). When someone owns mixed gold, cash, or savings, two respected scholarly positions exist:',
        },
        bullets: [
          {
            ur: 'چاندی کا نصاب (احتیاط اور غریبوں کی خیر خواہی): فقہِ حنفی اور بہت سے علماء کے نزدیک نقدی یا ملے جلے مال پر ۵۲.۵ تولہ چاندی کی قیمت کو معیار بنایا جائے کیونکہ یہ کم مقدار ہے اور اس سے فقراء و مساکین کو زیادہ فائدہ پہنچتا ہے۔',
            en: 'Silver Standard (Hanafi & precautionary view): Uses 612.36g silver value for cash/mixed assets as the lower threshold benefiting more poor recipients.',
          },
          {
            ur: 'سونے کا نصاب: متعدد معاصر فقہاء (جیسے ابن عثیمینؒ و دیگر) چونکہ آج کے دور میں کرنسی اور قوتِ خرید کا اصل معیار سونا ہے اور چاندی بہت سستی ہو چکی ہے، اس لیے ۷.۵ تولہ سونے کی قیمت کو نقدی کا نصاب قرار دیتے ہیں۔ اپنے معتمد عالم کے قول یا النور زکوٰۃ کیلکولیٹر میں چیک کر لیں۔',
            en: 'Gold Standard (several contemporary scholars): Applies 87.48g gold value to paper currency since silver has lost historical purchasing parity. Both views are well-grounded—choose consistently.',
          },
        ],
      },
      {
        id: 'jewelry-scholarly-views',
        heading: { ur: 'خواتین کے استعمال شدہ زیورات پر زکوٰۃ کا فقہی اختلاف', en: 'Scholarly Views on Personal Worn Gold Jewelry' },
        body: {
          ur: 'جس سونے یا چاندی کو صرف محفوظ سرمایہ کاری کے لیے رکھا گیا ہو اس پر بالاتفاق زکوٰۃ فرض ہے۔ البتہ خواتین کے پہننے کے ذاتی زیورات میں ائمہ اربعہ کی دو مستند آراء ہیں:',
          en: 'Stored gold bars or investment jewelry are Zakatable by unanimous consensus. For jewelry worn regularly by women, classical schools hold two well-evidenced opinions:',
        },
        bullets: [
          {
            ur: '۱۔ زکوٰۃ فرض ہے (فقہِ حنفی اور سنن ابی داؤد کی روایت): چونکہ سونا اور چاندی بذاتِ خود بڑھنے والے قیمتی اثاثے ہیں اس لیے اگر زیور نصاب تک پہنچے تو ہر سال ۲.۵٪ زکوٰۃ ادا کرنا واجب اور احتیاط کے زیادہ قریب ہے (یا عورت کے اپنے پیسے نہ ہوں تو شوہر خوشی سے ادا کر دے یا زیور میں سے حصہ نکال کر دے)۔',
            en: 'Obligatory (Hanafi school, citing Abu Dawud 1563): Worn gold/silver exceeding Nisab remains Zakatable annually at 2.5%.',
          },
          {
            ur: '۲۔ عام استعمال کے زیور پر زکوٰۃ معاف ہے (جمہور: مالکی، شافعی، حنبلی): ان کے نزدیک جو زیور اعتدال کے ساتھ صرف شخصی زینت کے لیے ہو (تجارت یا خزانہ نہ ہو) وہ عام استعمال کی اشیاء میں شامل ہو کر زکوٰۃ سے مستثنیٰ ہے۔',
            en: 'Exempt (Maliki, Shafi’i, Hanbali majority): Moderate jewelry intended strictly for personal adornment—not hoarding or trade—is exempt like personal clothing/assets.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'قمری سال کے مطابق زکوٰۃ کی ایک مستقل تاریخ مقرر کریں', en: 'Fix One Annual Hijri Zakat Date' },
        detail: {
          ur: 'جس دن آپ کا مال پہلی بار نصاب کو پہنچے اس کے ایک قمری سال بعد (مثلاً یکم رمضان) تمام سونا، چاندی اور نقدی کا حساب کریں۔',
          en: 'Pick a fixed lunar date (such as 1st Ramadan) to value all gold, silver, and cash holdings at current market rates.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'سونے کے اصل وزن (خالص قیراط) کی قیمت لگائیں', en: 'Value Gold by Net Weight & Karat Purity' },
        detail: {
          ur: 'زیور میں لگے موتی یا پتھر وزن سے منہا کر کے ۲۲ یا ۲۴ قیراط خالص سونے کی فروخت قیمت کا ۲.۵٪ نکالیں۔',
          en: 'Exclude non-gold stones/beads and calculate 2.5% of the resale value of actual gold weight.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        9,
        34,
        'اور جو لوگ سونا اور چاندی جمع کر کے رکھتے ہیں اور اسے اللہ کے راستے میں خرچ نہیں کرتے، انہیں دردناک عذاب کی خوشخبری سنا دیجیے۔',
        'And those who hoard gold and silver and spend it not in the way of Allah - give them tidings of a painful punishment.',
        {
          ur: 'سونا چاندی جمع کر کے ان کا حق (زکوٰۃ) ادا نہ کرنے پر سخت قرآنی وعید۔',
          en: 'Warns severely against hoarding gold and silver without discharging obligatory Zakat.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1484', {
        ur: 'پانچ اوقیہ (۲۰۰ درہم چاندی) سے کم پر زکوٰۃ نہ ہونے کا صحیح بخاری کا متفقہ نصاب۔',
        en: 'Establishes the canonical 5-awaq (200 dirham) silver Nisab threshold.',
      }),
      hadithRef('abudawud-1573', {
        ur: 'دو سو درہم اور اس پر ایک سال گزرنے پر ۲.۵ فیصد (پانچ درہم) زکوٰۃ اور سونے کے نصاب کا بیان۔',
        en: 'Details the 2.5% rate after one full year and gold/silver Nisab standards.',
      }),
    ],
    faqs: [
      {
        id: 'zn-q1',
        question: { ur: 'اگر شوہر نے بیوی کو زیور پہننے کے لیے دیا ہو مگر ملکیت اپنی رکھی ہو تو زکوٰۃ کس پر ہے؟', en: 'Who pays Zakat if gold jewelry belongs legally to the husband vs the wife?' },
        answer: {
          ur: 'زکوٰۃ ہمیشہ اصل مالک پر فرض ہوتی ہے؛ اگر بیوی اس کی مالک ہے تو وہ ادا کرے گی (اگر نقدی نہ ہو تو شوہر تعاون کر دے یا تھوڑا حصہ بیچ کر نکال دے)، اور اگر صرف عاریتاً پہننے کو دیا گیا ہے اور مالک شوہر ہے تو شوہر پر لازم ہوگی۔',
          en: 'Zakat rests upon the actual owner. If gifted to the wife, it is hers to discharge; if merely lent while owned by the husband, he accounts for it.',
        },
        reference: 'Zakat liability follows legal ownership (Tamleek)',
      },
      {
        id: 'zn-q2',
        question: { ur: 'ہیروں، پلاٹینم یا موتیوں کے ذاتی زیور پر بھی زکوٰۃ ہے؟', en: 'Is Zakat due on personal diamond or pearl jewelry?' },
        answer: {
          ur: 'نہیں! ذاتی استعمال کے ہیروں اور قیمتی پتھروں پر زکوٰۃ فرض نہیں—جب تک وہ تجارت (بیچنے) کے لیے نہ ہوں۔ زکوٰۃ صرف سونے، چاندی اور ان کی قیمت کے سونے چاندی والے حصے پر ہے۔',
          en: 'No Zakat applies to diamonds, pearls, or gemstones unless held as commercial inventory for sale.',
        },
        reference: 'Juristic consensus restricting Nisab to gold, silver & trade goods',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سونے کی اصل خرید قیمت (۱۰ سال پرانی قیمت) پر زکوٰۃ نکالنا۔', en: 'Calculating Zakat using the old purchase price from years ago.' },
        correction: {
          ur: 'زکوٰۃ ہمیشہ ادائیگی والے دن کی موجودہ مارکیٹ قیمت پر حساب کر کے ادا کی جاتی ہے۔',
          en: 'Always value assets at current market price on your annual Zakat date.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'زیورات کے نصاب میں تقویٰ و آسانی', en: 'Handling Jewelry Scholarly Differences' },
        body: {
          ur: 'چونکہ سونے کے زیورات میں زکوٰۃ واجب ہونے کی احادیث (سنن ابی داؤد و ترمذی، اگرچہ ان کی اسناد پر محدثین میں کلام ہے) اور فقہِ حنفی کا مضبوط موقف موجود ہے، اس لیے استطاعت کی صورت میں نکال دینا احتیاط اور غریبوں کے لیے خیر کا باعث ہے، جبکہ جمہور کے مسلک پر عمل کرنے والے پر ملامت نہیں کی جائے گی۔',
          en: 'Paying Zakat on worn gold jewelry is safer and benefits the needy, while respecting the classical majority view that exempts moderate personal adornment.',
        },
      },
    ],
    researchSources: makeResearchSources('zakat nisab gold silver jewelry', 'Gold & Silver Zakat Nisab — Verified', 'verified'),
    relatedTools: [
      { to: '/tools/zakat', icon: 'ri-hand-coin-line', label: { ur: 'زکوٰۃ کیلکولیٹر کھولیں', en: 'Open Zakat Calculator' } },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'zakat-cash-bank-business',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-obligations',
    title: {
      ur: 'نقدی، بینک بیلنس، کاروبار اور تجارتی اسٹاک پر زکوٰۃ کا حساب',
      en: 'Zakat on Cash, Bank Balances, Savings & Business Trade Inventory',
    },
    shortSubtitle: {
      ur: 'گھر اور بینک کی نقدی، ماہانہ تنخواہ سے بچت، دکان و گودام کا تجارتی مال اور کاروباری شیئرز پر زکوٰۃ',
      en: 'Valuing bank savings, salary deposits, shop/warehouse inventory & avoiding hidden miscalculations',
    },
    briefIntro: {
      ur: 'آج کے دور میں زیادہ تر لوگوں کی دولت سونے چاندی کے بجائے بینک اکاؤنٹس، نقدی، فاریکس، اسٹاک یا دکان و فیکٹری کے تجارتی سامان (Inventory) کی شکل میں ہوتی ہے۔ اکثر تاجر یہ سمجھتے ہیں کہ صرف بینک میں پڑے پیسوں پر زکوٰۃ ہے اور دکان میں لاکھوں کے مالِ تجارت پر زکوٰۃ نہیں—حالانکہ جمہور امتِ مسلمہ میں تجارتی سامان پر زکوٰۃ متفقہ طور پر فرض ہے۔ اس مضمون میں نقدی اور بزنس اسٹاک کا مکمل اور آسان طریقہ حساب بیان کیا گیا ہے۔',
      en: 'Modern wealth primarily sits in bank balances, cash, foreign currency, investments, and commercial inventory rather than coins. Many merchants mistakenly exclude shop stock while counting only bank cash. This guide explains accurately how to assess liquid money, monthly salary savings, and commercial inventory.',
    },
    explanationSections: [
      {
        id: 'cash-and-bank-balance',
        heading: { ur: 'نقدی، بینک بیلنس اور تنخواہ کی بچت کا اصول', en: 'Cash, Bank Balances & Salary Savings Rule' },
        body: {
          ur: 'سالِ زکوٰۃ پورا ہونے پر آپ کے ہاتھ میں، گھر میں، تمام بینک اکاؤنٹس، موبائل والٹس اور غیر ملکی کرنسی میں جتنی بھی کل نقدی موجود ہو سب کو جمع کر کے ۲.۵ فیصد زکوٰۃ نکالی جائے گی—ہر ماہ آنے والی تنخواہ پر الگ سال گزرنے کا انتظار کرنے کے بجائے متفقہ سالانہ تاریخ پر کل موجودہ بچت کا حساب کر لینا سب سے آسان اور جمہور فقہاء کے ہاں معتبر طریقہ ہے۔',
          en: 'On your annual Zakat date, add together all cash at home, checking/savings balances, mobile wallets, and foreign currencies, deduct immediate short-term due bills/debts, and pay 2.5% on the total. Counting total net balance on one annual date cleanly captures salary savings without tracking hundreds of sub-dates.',
        },
      },
      {
        id: 'business-inventory-ruling',
        heading: { ur: 'تجارتی مال (Inventory) بمقابلہ دکان کا فرنیچر و مشینری', en: 'Saleable Business Stock vs Fixed Shop Assets' },
        body: {
          ur: 'دکان، گودام یا آن لائن اسٹور میں جو سامان بیچنے (تجارتی نفع) کے لیے رکھا گیا ہے اس پر سالانہ تاریخ کے دن کی ہول سیل/مارکیٹ قیمت کے مطابق ۲.۵ فیصد زکوٰۃ فرض ہے۔ البتہ دکان کی عمارت، فرنیچر، کمپیوٹر، مشینیں اور ڈلیوری گاڑیاں جو صرف کاروبار چلانے کے آلات ہیں (بیچنے کے لیے نہیں) ان پر زکوٰۃ نہیں۔',
          en: 'Goods stocked for resale—wholesale, retail, or raw materials entering finished products—are Zakatable at 2.5% of current market value. Fixed business equipment (machinery, shop buildings, computers, shelving, delivery vans) is completely exempt.',
        },
        bullets: [
          {
            ur: 'تجارتی سامان کی دلیل کی علمی وضاحت: مالِ تجارت پر زکوٰۃ پر صحابہؓ اور امت کا مضبوط اجماع ہے اور قرآنِ مجید (۲:۲۶۷) میں "مَا کَسَبْتُمْ" (جو حلال کمائی تم نے کمائی) سے استدلال کیا جاتا ہے۔ سنن ابی داؤد (۱۵۶۲) کی روایت بطورِ تائید نقل ہوتی ہے لیکن محدثین نے اس کی سند کو ضعیف قرار دیا ہے—اسی لیے یہ حکم قرآن، آثارِ صحابہؓ اور اجماع سے ثابت ہے۔',
            en: 'Scholarly Proof Note: Zakat on trade inventory rests solidly on Qur’an 2:267, Companions’ practice, and juristic consensus (while Sunan Abi Dawud 1562 cited in some manuals is honestly graded Daif in its chain).',
          },
          {
            ur: 'بینک سے ملنے والا سودی منافع: سودی رقم نہ تو جائز ہے اور نہ اس پر زکوٰۃ کا حساب ہے—پوری سودی رقم بغیر ثواب کی نیت کے فوراً غریبوں میں نکال دینا واجب ہے، زکوٰۃ صرف آپ کے اصل حلال سرمائے پر ہوگی۔',
            en: 'Bank Interest Note: Conventional interest earned unintentionally is unlawful and must be disposed of completely to charity (without counting it toward Zakat).',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نقدی + سونا/چاندی + تجارتی مال + وصول طلب قرض جمع کریں', en: 'Sum Liquid Cash + Metals + Resale Stock + Receivables' },
        detail: {
          ur: 'جن گاہکوں یا دوستوں سے پیسے واپس ملنے کی پوری امید ہو وہ بھی شامل کریں، اور جو قرض آپ نے فوراً دینا ہے اسے منہا کریں۔',
          en: 'Include expected receivable invoices/loans and subtract immediate business payables due.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'کل خالص مالیت کا 2.5 فیصد (40واں حصہ) نکالیں', en: 'Multiply Net Zakatable Total by 0.025 (1/40th)' },
        detail: {
          ur: 'النور کے زکوٰۃ کیلکولیٹر میں تمام اندراجات ڈال کر سیکنڈوں میں درست رقم حاصل کریں۔',
          en: 'Divide total net Zakatable assets by 40 (or use Al Noor’s Zakat Calculator) to get exact Zakat.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        267,
        'اے ایمان والو! اپنی پاکیزہ کمائیوں میں سے اور جو کچھ ہم نے تمہارے لیے زمین سے نکالا ہے اس میں سے (اللہ کی راہ میں) خرچ کرو۔',
        'O you who have believed, spend from the good things which you have earned and from that which We have produced for you from the earth.',
        {
          ur: 'تجارت، ملازمت اور تمام حلال کمائی میں زکوٰۃ و انفاق کی بنیادی قرآنی دلیل۔',
          en: 'Encompasses lawful commercial earnings and trade profits within the duty of spending.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1395', {
        ur: 'مالداروں سے زکوٰۃ لے کر مستحقین تک پہنچانے کا واضح نبوی اصول۔',
        en: 'Command to collect obligatory Zakat from those with means and return it to the poor.',
      }),
      hadithRef('abudawud-1562', {
        ur: 'تجارتی مال پر زکوٰۃ کے باب میں روایت ہونے والی حدیث—جس کا ضعفِ سند دیانتداری سے واضح کیا گیا ہے؛ اصل دلیل قرآن ۲:۲۶۷ اور اجماعِ صحابہؓ ہے۔',
        en: 'Included transparently with its Daif grading disclosed; Zakat on trade inventory is established primarily by Qur’an 2:267, Companions’ rulings, and consensus.',
      }),
    ],
    faqs: [
      {
        id: 'zc-q1',
        question: { ur: 'اگر دکان میں کچھ مال بالکل خراب یا نہ بکنے والا (Dead Stock) پڑا ہو تو کیا کریں؟', en: 'How is slow-moving or dead business stock valued for Zakat?' },
        answer: {
          ur: 'جو مال موجودہ حالت میں جس کم قیمت (مثلاً لاٹ یا سکریپ ریٹ) پر بک سکتا ہو اسی تخمینہ قیمت پر حساب کریں۔',
          en: 'Value damaged or dead inventory at the realistic discounted liquidation price it would actually fetch today.',
        },
        reference: 'Classical Fiqh of commercial inventory valuation',
      },
      {
        id: 'zc-q2',
        question: { ur: 'کمپنی کے شیئرز یا میوچل فنڈز پر زکوٰۃ کیسے نکلے گی؟', en: 'How do I calculate Zakat on halal stocks or mutual funds?' },
        answer: {
          ur: 'اگر آپ ٹریڈنگ (خرید و فروخت کر کے منافع کمانے) کے لیے شیئرز رکھتے ہیں تو ان کی پوری موجودہ مارکیٹ قیمت کا ۲.۵٪ نکالیں؛ اور اگر طویل مدتی ڈیویڈنڈ آمدنی کے لیے حصص لیے ہیں تو کمپنی کے زکوٰۃ کے قابل اثاثوں (نقدی و انوینٹری) کے تناسب سے یا اسلامی فنڈ کی سالانہ رپورٹ کے مطابق زکوٰۃ ادا کریں۔',
          en: 'For active trading/resale shares, pay 2.5% on full market value; for long-term dividend investing, pay 2.5% on your proportional share of the company’s Zakatable liquid/inventory assets.',
        },
        reference: 'AAOIFI / Islamic Fiqh Academy Zakat standards on equities',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'اپنی فیکٹری کی مشینری یا ذاتی دکان کی عمارت کی قیمت پر بھی زکوٰۃ نکال لینا، یا دکان کے تجارتی اسٹاک کو بالکل چھوڑ دینا۔', en: 'Counting fixed factory machinery/buildings, or completely ignoring shop resale inventory.' },
        correction: {
          ur: 'تجارتی اسٹاک پر زکوٰۃ فرض ہے جبکہ مشینری، فرنیچر اور کاروباری عمارت (اگر بیچنے کے لیے نہ ہو) زکوٰۃ سے مستثنیٰ ہیں۔',
          en: 'Pay 2.5% on saleable stock only; exclude fixed machinery and premises.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'کچے مال (Raw Materials) کا حکم', en: 'Manufacturing Raw Materials' },
        body: {
          ur: 'فیکٹریوں میں وہ خام مال جو تیار پروڈکٹ کا حصہ بن کر فروخت ہوتا ہے (جیسے کپڑا، دھاگہ، پلاسٹک دانہ) اس پر زکوٰۃ واجب ہے، جبکہ ایندھن یا صفائی کا سامان جو صرف استعمال ہوتا ہے اس پر نہیں۔',
          en: 'Raw materials that become part of the final product sold are Zakatable, while consumables/fuel used in machinery are exempt.',
        },
      },
    ],
    researchSources: makeResearchSources('cash bank aur karobar par zakat', 'Cash & Business Inventory Zakat — Verified', 'verified'),
    relatedTools: [
      { to: '/tools/zakat', icon: 'ri-hand-coin-line', label: { ur: 'زکوٰۃ کیلکولیٹر کھولیں', en: 'Open Zakat Calculator' } },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'zakat-property-plots-debts',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-obligations',
    title: {
      ur: 'پراپرٹی، پلاٹس، قرضوں اور زکوٰۃ کے حساب کی عام غلطیاں',
      en: 'Zakat on Property, Plots, Debts & Common Calculation Mistakes',
    },
    shortSubtitle: {
      ur: 'رہائشی مکان، کرایہ پر دی گئی جائیداد، بیچنے کی نیت سے خریدا گیا پلاٹ اور قرض کی رقم منہا کرنے کے مسائل',
      en: 'Residence vs rental real estate vs resale plots, deducting short-term vs long-term debts & receivables',
    },
    briefIntro: {
      ur: 'ریئل اسٹیٹ اور قرض کے مسائل زکوٰۃ کے حساب میں سب سے زیادہ الجھن پیدا کرتے ہیں۔ بہت سے لوگ کرایہ کے مکان یا ذاتی پلاٹ کی پوری قیمت پر زکوٰۃ نکالنے یا چھوڑ دینے میں غلطی کر بیٹھتے ہیں، یا بیس سالہ ہاؤس لون کو منہا کر کے ہر سال اپنی زکوٰۃ صفر کر لیتے ہیں۔ اس مضمون میں پراپرٹی کی ہر قسم اور قرضوں کی منہائی کے مستند شرعی اصول پیش کیے گئے ہیں۔',
      en: 'Real estate and debt deductions generate constant confusion during annual Zakat calculations. Some pay Zakat on their personal home unnecessarily, others omit resale investment plots, and some wipe out their Zakat entirely using multi-decade loans. This guide clarifies property classifications and debt offsets accurately.',
    },
    explanationSections: [
      {
        id: 'real-estate-categories',
        heading: { ur: 'جائیداد اور پلاٹس کی تین شرعی قسمیں', en: 'Three Categories of Real Estate & Their Zakat Rulings' },
        body: {
          ur: 'پراپرٹی پر زکوٰۃ اس بات پر منحصر ہے کہ خریداری کے وقت آپ کی نیت کیا تھی:',
          en: 'Zakat on land or buildings depends squarely upon your intent at acquisition:',
        },
        bullets: [
          {
            ur: '۱۔ ذاتی رہائش یا استعمال کے لیے: خواہ ایک گھر ہو یا شہر سے باہر آرام کا فارم ہاؤس، یا بچوں کے رہنے کے لیے خریدا گیا پلاٹ—اگر بیچنے (تجارت) کی نیت نہیں تو اس کی مالیت پر کوئی زکوٰۃ نہیں۔',
            en: 'Personal Use / Future Family Home: Completely exempt from Zakat.',
          },
          {
            ur: '۲۔ کرایہ (Rental) آمدنی کے لیے: مکان یا دکان جو کرایے پر دی گئی ہو، اس کی اصل بلڈنگ یا زمین کی قیمت پر زکوٰۃ نہیں، بلکہ اس سے حاصل ہونے والا کرایہ اگر اخراجات کے بعد سالِ زکوٰۃ کی تاریخ پر نقدی کی صورت میں بچا ہوا ہو تو اس بچے ہوئے کرائے پر ۲.۵٪ زکوٰۃ ہے۔',
            en: 'Rental Properties: The building/land itself is exempt; only net saved rental income remaining on your annual Zakat date is Zakatable at 2.5%.',
          },
          {
            ur: '۳۔ بیچ کر نفع کمانے (تجارت/Re-sale) کے لیے: جو پلاٹ یا فلیٹ صرف قیمت بڑھنے پر بیچنے کی نیت سے خریدا گیا ہو، وہ مالِ تجارت ہے؛ ہر سال اس کی موجودہ مارکیٹ ویلیو کا ۲.۵٪ زکوٰۃ ادا کرنا لازم ہے۔',
            en: 'Resale Investment Plots (Real Estate Trading): Treated as trade inventory—2.5% is due annually on current market value.',
          },
        ],
      },
      {
        id: 'debts-receivables-rules',
        heading: { ur: 'قرض کی منہائی (Debts) اور پھنسے ہوئے پیسوں کا حکم', en: 'Deducting Debts & Counting Money Owed to You' },
        body: {
          ur: 'اپنے ذمے واجب الادا قرض منہا کرنے میں دو اہم امور مدنظر رکھیں: اول، موجودہ واجب الادا قرض (مثلاً اس سال ادا کی جانے والی اقساط یا قریبی ادھار) مال سے منہا کیے جا سکتے ہیں، لیکن دس یا بیس سالہ طویل قرض کی پوری رقم ایک ہی بار منہا کر کے ہر سال سونے و نقدی کی زکوٰۃ معاف کر دینا درست نہیں (صرف موجودہ سال کی قسط منہا کی جائے)۔ دوم، جو قرض آپ نے کسی کو دیا ہو، اگر واپسی کی قوی امید ہے تو ہر سال زکوٰۃ میں شامل کریں، اور اگر ڈوبا ہوا (Bad Debt) ہو تو ملنے کے بعد ایک سال کی زکوٰۃ نکالیں۔',
          en: 'Regarding debts you owe: deduct only short-term liabilities or the upcoming annual portion of long-term loans rather than offsetting a 20-year mortgage to erase Zakat on your liquid savings. Regarding money others owe you: include strong recoverable loans yearly, whereas doubtful bad debts are paid upon actual recovery.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'ہر پلاٹ یا فلیٹ کی خریداری کا مقصد الگ کریں', en: 'Classify Each Property by Original Purpose' },
        detail: {
          ur: 'رہائشی اور کرایے والی جائیدادوں کو الگ رکھیں اور صرف ری سیل پلاٹس کی موجودہ قیمت شامل کریں۔',
          en: 'Exclude homes and rental units; include market value only for properties held for resale.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'زیادہ سے زیادہ موجودہ سال کے واجب الادا قرض ہی منہا کریں', en: 'Offset Only Immediate / Current-Year Due Debts' },
        detail: {
          ur: 'اقساط کی صورت میں صرف اسی سال کی واجب قسط منہا کریں، پوری طویل مدتی رقم نہیں۔',
          en: 'Deduct immediate unpaid bills and current-year loan installments, not multi-year future balances.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        9,
        103,
        'ان کے مالوں میں سے صدقہ (زکوٰۃ) لیجیے جس کے ذریعے آپ انہیں پاک اور بابرکت کر دیں۔',
        'Take, [O Muhammad], from their wealth a charity by which you purify them and cause them increase.',
        {
          ur: 'زکوٰۃ کو مال کی پاکیزگی اور اضافے کا ذریعہ قرار دینے کی قرآنی دلیل۔',
          en: 'Affirms Zakat purifies wealth and brings blessing.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1466', {
        ur: 'مسلمان کے ذاتی استعمال کے گھوڑے اور روزمرہ کی سواری/اشیاء پر زکوٰۃ نہ ہونے کا بنیادی اصول۔',
        en: 'Establishes that personal-use items and non-commercial assets are free of Zakat.',
      }),
    ],
    faqs: [
      {
        id: 'zp-q1',
        question: { ur: 'اگر پلاٹ بیچنے کے لیے لیا تھا مگر سال بھر سے بکا نہیں اور پیسے بھی ہاتھ میں نہیں تو زکوٰۃ کیسے دیں؟', en: 'What if a resale plot has not sold yet and cash is tight?' },
        answer: {
          ur: 'جمہور فقہاء کے نزدیک ہر سال اس کی زکوٰۃ واجب ہوتی رہتی ہے؛ اگر نقدی بالکل نہ ہو تو اپنے حساب میں لکھتے جائیں اور پلاٹ بکتے ہی گزشتہ سالوں کی جمع شدہ زکوٰۃ ادا کر دیں (بعض مالکی فقہاء صرف بکنے پر ایک سال کی زکوٰۃ کا قول رکھتے ہیں لیکن جمہور کے نزدیک سالانہ حساب احتیاط و راجح ہے)۔',
          en: 'Majority jurists count it yearly (if liquidity is zero, record the due amount and settle once sold); Maliki jurisprudence taxes an illiquid waiting plot once upon final sale.',
        },
        reference: 'Majority Fiqh & Maliki illiquid asset opinion',
      },
      {
        id: 'zp-q2',
        question: { ur: 'کمیٹی (BC) میں جمع کرائی گئی رقم پر زکوٰۃ کا کیا حکم ہے؟', en: 'How is Zakat calculated on rotating savings committees (ROSCA/BC)?' },
        answer: {
          ur: 'اگر آپ کی کمیٹی ابھی نہیں نکلی تو جتنی رقم آپ اب تک جمع کرا چکے ہیں وہ آپ کا قابلِ وصول مال ہے، اسے کل مالیت میں شامل کریں؛ اور اگر کمیٹی پہلے نکل چکی ہے تو ہاتھ میں بچے پیسے نقدی میں آئیں گے اور باقی واجب الادا قسطیں قرض کے طور پر منہا ہو سکتی ہیں۔',
          en: 'If uncollected yet, count the total installments you already paid into the committee; if collected early, count remaining cash and offset upcoming required payments.',
        },
        reference: 'Contemporary Islamic Finance Fatwa consensus on ROSCA',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سال پورا ہونے سے دو چار دن پہلے رقم خرچ کر دینا یا کسی کے نام کر کے زکوٰۃ سے بچنے کا حیلہ کرنا۔', en: 'Gifting or hiding wealth right before the Zakat date to evade payment.' },
        correction: {
          ur: 'زکوٰۃ سے بچنے کے لیے شرعی حیلے کرنا حرام اور اللہ کی نعمت کی ناشکری ہے۔',
          en: 'Deceptive tricks to escape Zakat are strictly sinful and strip blessing from wealth.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'قرض کی منہائی میں فقہی نقطۂ نظر', en: 'Debt Deduction Nuances' },
        body: {
          ur: 'فقہِ حنفی و حنبلی میں قرض منہا کرنے کی گنجائش ہے (مگر معاصر اہلِ علم طویل المیعاد کاروباری قرضوں کو صرف سالانہ قسط تک محدود کرتے ہیں)، جبکہ فقہِ شافعی میں قرض کی وجہ سے ظاہری اموالِ زکوٰۃ ساقط نہیں ہوتے۔',
          en: 'Hanafi/Hanbali jurists offset immediate debts, whereas Shafi’i jurists do not reduce Zakat on existing liquid assets for unmatured debts.',
        },
      },
    ],
    researchSources: makeResearchSources('property plots aur qarz par zakat', 'Property & Debt Zakat — Verified', 'verified'),
    relatedTools: [
      { to: '/tools/zakat', icon: 'ri-hand-coin-line', label: { ur: 'زکوٰۃ کیلکولیٹر کھولیں', en: 'Open Zakat Calculator' } },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'zakat-mustahiq-rishtedar-organizations',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-recipients-charity',
    title: {
      ur: 'زکوٰۃ کے مستحق، قریبی رشتہ دار اور فلاحی ادارے: مصرف و تملیک کا اصول',
      en: 'Eligible Zakat Recipients, Poor Relatives & Charitable Organizations',
    },
    shortSubtitle: {
      ur: 'سورۃ التوبہ کے آٹھ مصارف، کن رشتہ داروں کو زکوٰۃ دی جا سکتی ہے کن کو نہیں، اور این جی اوز/مدارس کو زکوٰۃ دینے کے شرائط',
      en: 'The 8 Quranic categories (9:60), relatives allowed vs excluded (parents/children/spouses) & NGO transparency',
    },
    briefIntro: {
      ur: 'زکوٰۃ ادا تبھی ہوتی ہے جب وہ صحیح حقدار تک پہنچے۔ قرآنِ مجید (۹:۶۰) نے زکوٰۃ کے آٹھ متعین مصارف بیان فرما دیے ہیں، اس لیے زکوٰۃ کی رقم کو ہر نیکی کے کام یا مسجد کی تعمیر میں نہیں لگایا جا سکتا۔ اس مضمون میں مستحقین کی پہچان، بہن بھائی و دیگر رشتہ داروں کو زکوٰۃ دینے کا دوہرا اجر اور فلاحی اداروں یا مدارس کے حوالے سے شرعی احتیاطیں بیان کی گئی ہیں۔',
      en: 'Zakat is only fulfilled when delivered to the eight specific categories ordained by Allah in Surah At-Tawbah (9:60). Unlike general charity, Zakat cannot simply fund mosque buildings or public roads. This guide clarifies which needy relatives qualify, who is barred, and what verification is needed when giving through charity organizations.',
    },
    explanationSections: [
      {
        id: 'eight-categories-and-relatives',
        heading: { ur: 'زکوٰۃ کے آٹھ مصارف اور رشتہ داروں کے احکام', en: 'The Eight Recipients & Eligible vs Excluded Relatives' },
        body: {
          ur: 'سورۃ التوبہ (۹:۶۰) کے مطابق زکوٰۃ کے مستحق یہ آٹھ افراد ہیں: (۱) فقراء (بالکل محتاج)، (۲) مساکین (کم آمدنی والے ضرورت مند)، (۳) عاملینِ زکوٰۃ (سرکاری محصل)، (۴) مؤلفۃ القلوب، (۵) گردنیں چھڑانے (غلام/اسیر کی رہائی)، (۶) غارمین (بوجھ تلے دبے مقروض)، (۷) فی سبیل اللہ، اور (۸) ابن السبیل (مسافر جو راستے میں بے سروسامان ہو جائے)۔',
          en: 'Qur’an 9:60 restricts Zakat to eight categories: the destitute (Fuqara), the working poor (Masakin), authorized Zakat administrators, those whose hearts are reconciled, freeing captives, overwhelmed debtors, in Allah’s cause, and stranded travelers.',
        },
        bullets: [
          {
            ur: 'کن رشتہ داروں کو زکوٰۃ دینا جائز اور دگنا ثواب ہے؟ اپنے غریب بھائی، بہن، بھتیجے، بھانجے، چچا، ماموں، خالہ، پھوپھی اور سسرال کے مستحق افراد کو زکوٰۃ دینا نہ صرف جائز بلکہ دوہرا اجر (صدقہ + صلہ رحمی) رکھتا ہے۔',
            en: 'Eligible Relatives (Double Reward!): Poor siblings, aunts, uncles, nieces, nephews, cousins, and in-laws qualify for Zakat—earning reward for both Zakat and upholding kinship.',
          },
          {
            ur: 'کن رشتہ داروں کو زکوٰۃ ہرگز نہیں دی جا سکتی؟ اپنے اصول (والدین، دادا، دادی، نانا، نانی)، فروع (بیٹا، بیٹی، پوتا، نواسہ) اور میاں بیوی ایک دوسرے کو زکوٰۃ نہیں دے سکتے، کیونکہ ان کا نفقہ یا قریبی مالی تعلق پہلے ہی لازم ہے۔ نیز ساداتِ بنی ہاشم (سید خاندان) کو فرض زکوٰۃ نہیں دی جا سکتی، بلکہ ان کی خدمت نفلی صدقہ یا ہدیے سے کی جائے۔',
            en: 'Excluded Relatives: Never give your Zakat to parents/grandparents, children/grandchildren, your spouse, or Banu Hashim/Sayyid descendants (support them through generous gifts and Nafl charity instead).',
          },
        ],
      },
      {
        id: 'ngos-and-tamleek',
        heading: { ur: 'فلاحی اداروں، ہسپتالوں اور مساجد کا حکم', en: 'Giving Zakat to Charities, Hospitals & Mosques' },
        body: {
          ur: 'اکثر فقہاء (بالخصوص فقہِ حنفی) کے نزدیک زکوٰۃ میں "تملیک" یعنی کسی مستحق فقیر کو مالک بنانا شرط ہے، اس لیے مسجد کی تعمیر، سڑک، پانی کا پلانٹ یا ہسپتال کی بلڈنگ براہِ راست زکوٰۃ سے نہیں بن سکتی۔ البتہ ایسے معتبر فلاحی ادارے یا مدارس جو زکوٰۃ کی رقم کا الگ اکاؤنٹ رکھتے ہوں اور اسے صرف غریب مریضوں کے علاج، مستحق طلباء کے کھانے/فیس یا غریبوں کی مالی امداد پر خرچ کرتے ہوں، انہیں بطورِ وکیل زکوٰۃ دینا جائز ہے۔',
          en: 'Because Zakat transfers ownership directly to eligible needy individuals (Tamleek), it should not fund mosque bricks, roads, or general overhead. You may give Zakat through trusted charitable organizations or hospitals ONLY when they maintain segregated Zakat funds disbursed strictly to verified poor patients, orphans, or needy students—not administrative salaries or buildings.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سب سے پہلے اپنے خاندان کے خاموش مستحقین کی خبر لیں', en: 'Look First Within Your Extended Family' },
        detail: {
          ur: 'زکوٰۃ دیتے وقت "یہ زکوٰۃ ہے" کہہ کر کسی کی عزتِ نفس مجروح نہ کریں؛ خاموشی سے بطورِ ہدیہ یا امداد پیش کر دیں۔',
          en: 'Deliver Zakat discreetly to struggling relatives without announcing "this is Zakat" so their dignity stays protected.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'اداروں کو دینے سے پہلے ان کا زکوٰۃ آڈٹ چیک کریں', en: 'Verify NGO Zakat Segregation Policies' },
        detail: {
          ur: 'یقینی بنائیں کہ ادارہ زکوٰۃ کا پیسہ ایڈمن یا تعمیرات میں نہیں بلکہ ۱۰۰٪ مستحقین تک پہنچاتا ہے۔',
          en: 'Ensure any foundation you trust maintains separate 100% Zakat distribution for eligible beneficiaries.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        9,
        60,
        'زکوٰۃ تو صرف فقیروں، مسکینوں، اس پر مقرر عاملوں، تالیفِ قلب والوں، گردنیں چھڑانے، قرض داروں، اللہ کے راستے میں اور مسافروں کے لیے ہے؛ یہ اللہ کی طرف سے مقرر کردہ فریضہ ہے۔',
        'Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler - an obligation [imposed] by Allah.',
        {
          ur: 'زکوٰۃ کے مصارف کی حتمی اور ناقابلِ تبدیلی قرآنی فہرست۔',
          en: 'The definitive, closed Quranic list of legitimate Zakat recipients.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1466', {
        ur: 'حقیقی مستحق مسکین کی پہچان کہ جو سوال کرنے سے جھجکتا ہو، اور غریب رشتہ داروں پر صدقے کے دہرے ثواب کا نظام۔',
        en: 'Highlights identifying dignified quiet needy people rather than professional beggars.',
      }),
    ],
    faqs: [
      {
        id: 'zm-q1',
        question: { ur: 'کیا اپنے گھر کے ملازم (ڈرائیور، ماسی، چوکیدار) کو زکوٰۃ دے سکتے ہیں؟', en: 'Can Zakat be given to domestic staff such as drivers or housekeepers?' },
        answer: {
          ur: 'اگر وہ واقعی غریب و مستحق (غیر صاحبِ نصاب) ہوں تو ان کی مقررہ تنخواہ کے علاوہ الگ سے زکوٰۃ دینا بالکل جائز ہے؛ البتہ تنخواہ یا کام کے معاوضے کے بدلے زکوٰۃ کاٹنا یا ایڈجسٹ کرنا حرام ہے۔',
          en: 'Permissible if they genuinely fall below Nisab—strictly as extra assistance ABOVE their agreed wages, never as a substitute for salary or bonus.',
        },
        reference: 'Qur’an 9:60; prohibition of using Zakat as owed wages',
      },
      {
        id: 'zm-q2',
        question: { ur: 'اگر کسی ایسے شخص کو زکوٰۃ دے دی جو بعد میں امیر نکلا تو کیا زکوٰۃ ادا ہو گئی؟', en: 'If someone looked genuinely needy but turned out wealthy afterward, is Zakat valid?' },
        answer: {
          ur: 'اگر آپ نے اپنی طرف سے پوری تحقیق اور نیک نیتی سے دیا تھا تو جمہور کے نزدیک آپ کی زکوٰۃ ادا ہو گئی اور دوبارہ دینا لازم نہیں۔',
          en: 'Majority scholars affirm that if you exercised genuine reasonable inquiry beforehand, your obligation is fulfilled.',
        },
        reference: 'Sahih al-Bukhari 1421 (charity given after reasonable inquiry)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'تنخواہ بڑھانے کے بجائے ملازم کو عید پر "بونس" کے نام پر زکوٰۃ تھما دینا، یا غیر مستحق رشتہ داروں کو بطورِ تحفہ زکوٰۃ دینا۔', en: 'Giving Zakat in place of owed staff bonuses, or giving Zakat toward mosque construction.' },
        correction: {
          ur: 'زکوٰۃ کو کبھی اپنے کسی واجب معاوضے کا نعم البدل نہ بنائیں اور نہ عمارتوں میں لگائیں۔',
          en: 'Keep Zakat strictly separate from employee pay and infrastructure projects.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'بے شک سادات کا احترام و نفلی مدد', en: 'Respecting Sayyid/Hashimi Households' },
        body: {
          ur: 'سادات کرام پر فرض زکوٰۃ حرام ہونا ان کی عزت کی وجہ سے ہے (کیونکہ زکوٰۃ لوگوں کے مال کا میل کچیل ہے)، اس لیے ضرورت مند سید خاندان کی مدد ہمیشہ نفلی صدقہ اور ہدیہ سے کریں۔',
          en: 'Because Zakat purifies wealth, the Prophet’s family were honored above taking Zakat—assist needy Sayyid families generously via voluntary gifts and charity.',
        },
      },
    ],
    researchSources: makeResearchSources('zakat ke mustahiq rishtedar aur idare', 'Eligible Zakat Recipients — Qur’an 9:60', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'sadaqah-aur-sadaqah-jariyah',
    categoryId: 'zakat-aur-sadaqat',
    subcategoryId: 'zakat-recipients-charity',
    title: {
      ur: 'نفلی صدقہ اور صدقہ جاریہ کے فضائل، آداب اور دائمی ثواب کے ذرائع',
      en: 'Voluntary Sadaqah & Ongoing Charity (Sadaqah Jariyah): Virtues & Best Forms',
    },
    shortSubtitle: {
      ur: 'زکوٰۃ اور نفلی صدقہ میں فرق، چھپا کر صدقہ دینے کی برکت، اور وفات کے بعد بھی جاری رہنے والے اعمال',
      en: 'Sadaqah vs Zakat, secret charity, non-financial acts of charity & lasting Sadaqah Jariyah after death',
    },
    briefIntro: {
      ur: 'زکوٰۃ کم از کم فرض حق ہے، جبکہ اللہ کے راستے میں دل کی خوشی سے خرچ کرنے یعنی نفلی صدقہ اور صدقہ جاریہ کی کوئی حد نہیں۔ صحیح مسلم کی مشہور حدیث کے مطابق انسان کے مرنے کے بعد اس کے تمام اعمال منقطع ہو جاتے ہیں سوائے تین چیزوں کے: صدقہ جاریہ، نفع بخش علم، اور نیک اولاد جو اس کے لیے دعا کرے۔ اس مضمون میں صدقہ کی وسعت، آداب اور حقیقی صدقہ جاریہ کی بہترین صورتیں بیان کی گئی ہیں۔',
      en: 'While Zakat is the minimum obligatory threshold, voluntary Sadaqah knows no limits and shields believers from calamity and selfishness. Sahih Muslim teaches that after death all deeds stop except three: ongoing charity (Sadaqah Jariyah), beneficial knowledge, and righteous children praying for one. This guide explains the etiquette and enduring forms of Sadaqah.',
    },
    explanationSections: [
      {
        id: 'virtues-and-etiquettes-sadaqah',
        heading: { ur: 'صدقہ کی وسعت، خفیہ انفاق اور احسان نہ جتلانے کی شرط', en: 'Breadth of Sadaqah, Secrecy & Guarding Against Reminders' },
        body: {
          ur: 'زکوٰۃ کے برعکس نفلی صدقہ ہر حال میں جائز ہے—مسجد، اسکول، ہسپتال، سڑک، غریب والدین و اولاد، یا کسی غیر مسلم ہمسائے کی مدد میں بھی دیا جا سکتا ہے۔ قرآنِ کریم (۲:۲۷۱) خفیہ صدقے کو بہت افضل قرار دیتا ہے اور خبردار کرتا ہے کہ احسان جتلا کر یا دل دکھا کر اپنا صدقہ برباد نہ کرو (۲:۲۶۴)۔',
          en: 'Unlike Zakat, voluntary Sadaqah has zero recipient restrictions—it can build mosques, schools, wells, assist parents or children, and relieve distressed neighbors of any faith. Qur’an 2:271 praises discreet giving while warning against spoiling charity through boastful reminders or hurting feelings.',
        },
        bullets: [
          {
            ur: 'صرف پیسہ ہی صدقہ نہیں: اپنے مسلمان بھائی سے خندہ پیشانی سے ملنا، بھلائی کی بات کہنا، راستے سے تکلیف دہ چیز ہٹانا اور اہلِ خانہ پر خوش دلی سے خرچ کرنا بھی صدقہ ہے۔',
            en: 'Non-Financial Charity: A warm smile, kind word, removing hazards from the road, and spending happily on one’s family are all recorded as Sadaqah.',
          },
        ],
      },
      {
        id: 'sadaqah-jariyah-lasting-forms',
        heading: { ur: 'صدقہ جاریہ کی بہترین عملی صورتیں', en: 'High-Impact Forms of Sadaqah Jariyah' },
        body: {
          ur: 'ایسا ہر پائیدار فائدہ مند کام جس سے لوگ سالوں فائدہ اٹھاتے رہیں صدقہ جاریہ ہے: صاف پانی کا کنواں یا فلٹر پلانٹ لگانا، مسجد یا تعلیمی ادارے میں مستقل تعاون، مفید دینی/علمی کتب یا مفت تعلیمی ذرائع عام کرنا، سایہ دار یا پھلدار درخت لگانا، اور مرحوم والدین کے نام پر ہسپتال کا آلہ یا قرآن کا نسخہ رکھوانا۔',
          en: 'Sustainable public benefits keep generating reward long after death: clean water wells/filters, mosque or school endowments, funding beneficial medical equipment, printing or sharing authentic educational material, and planting shade/fruit trees.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'روزانہ یا ہفتہ وار چھوٹا مگر مستقل صدقہ نکالیں', en: 'Establish a Consistent Small Daily or Weekly Habit' },
        detail: {
          ur: 'صرف بڑی رقم کا انتظار نہ کریں؛ حلال کمائی سے روزانہ چند روپے بھی خلوص سے نکالنا مصیبتوں کو ٹالنے کا ذریعہ ہے۔',
          en: 'Give regularly from pure earnings—even small amounts offered consistently with sincerity carry immense weight.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'والدین کی حیات یا وفات کے بعد ان کے نام صدقہ جاریہ کریں', en: 'Invest in Lasting Water or Education Projects for Parents' },
        detail: {
          ur: 'سعد بن عبادہؓ کے سوال پر نبی ﷺ نے پانی پلانے کو بہترین صدقہ قرار دیا۔',
          en: 'Following the Prophet’s advice to Sa’d ibn Ubadah (RA), clean water access remains one of the noblest charities on behalf of deceased parents.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        261,
        'جو لوگ اپنے مال اللہ کی راہ میں خرچ کرتے ہیں ان کے خرچ کی مثال اس دانے کی سی ہے جس سے سات بالیاں اگیں، ہر بالی میں سو دانے ہوں۔',
        'The example of those who spend their wealth in the way of Allah is like a seed [of grain] which grows seven spikes; in each spike is a hundred grains.',
        {
          ur: 'اخلاص سے کیے گئے صدقے کے سات سو گنا تک بڑھنے کی قرآنی مثال۔',
          en: 'Illustrates Allah’s 700-fold multiplication of sincere charity.',
        }
      ),
      quranRef(
        2,
        271,
        'اور اگر تم اسے چھپا کر فقیروں کو دو تو یہ تمہارے لیے زیادہ بہتر ہے۔',
        'But if you conceal them and give them to the poor, it is better for you.',
        {
          ur: 'خفیہ صدقے کی برتری اور گناہوں کی معافی کا اعلان۔',
          en: 'Highlights the superior virtue of discreet charity.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-4223', {
        ur: 'وفات کے بعد باقی رہنے والے تین اعمال—صدقہ جاریہ، نفع بخش علم اور نیک اولاد کی دعا—کی صحیح حدیث۔',
        en: 'Establishes the three deeds whose reward keeps flowing after death.',
      }),
      hadithRef('bukhari-2766', {
        ur: 'مرحومہ والدہ کی طرف سے صدقہ کرنے پر اجر پہنچنے کا صحیح بخاری کا مستند ثبوت۔',
        en: 'Confirms charitable gifts offered on behalf of a deceased parent reach and benefit them.',
      }),
    ],
    faqs: [
      {
        id: 'sj-q1',
        question: { ur: 'اگر کوئی صدقہ حرام یا سودی کمائی سے کرے تو کیا ثواب ملے گا؟', en: 'Is charity accepted from unlawful earnings?' },
        answer: {
          ur: 'صحیح مسلم میں ہے کہ اللہ پاک ہے اور صرف پاک (حلال) مال ہی قبول فرماتا ہے؛ حرام یا سودی رقم سے صدقہ کرنے پر کوئی ثواب نہیں ملتا بلکہ اصل مالک کو لوٹانا یا گناہ سے جان چھڑانے کی نیت سے غریبوں کو دینا واجب ہوتا ہے۔',
          en: 'Allah is Pure and accepts only pure lawful wealth (Muslim 1015). Unlawful income carries zero charitable reward—return it to rightful owners or purge without expecting reward.',
        },
        reference: 'Sahih Muslim 1015 (Allah accepts only what is pure)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'صدقہ دے کر سوشل میڈیا پر فقیروں کی تصاویر لگانا یا احسان جتلانا۔', en: 'Posting photos of needy recipients on social media while handing out rations.' },
        correction: {
          ur: 'ضرورت مند کی عزتِ نفس کی حفاظت کریں؛ ریاکاری اور اذیت رسانی سے صدقہ برباد ہو جاتا ہے۔',
          en: 'Protect the dignity and privacy of recipients; vanity destroys reward.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'صدقہ مال کم نہیں کرتا', en: 'Charity Never Decreases Wealth' },
        body: {
          ur: 'صحیح مسلم کی حدیث کے مطابق صدقے سے مال کبھی کم نہیں ہوتا بلکہ اللہ اس میں برکت، سکون اور حفاظت شامل فرما دیتا ہے۔',
          en: 'Authentic Sunnah promises charity never diminishes true wealth—Allah replaces and blesses it.',
        },
      },
    ],
    researchSources: makeResearchSources('sadaqah aur sadaqah jariyah ke fazail', 'Voluntary Sadaqah & Sadaqah Jariyah — Muslim 4223', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 05. HAJJ & UMRAH — 2 Remaining Topics
  // =========================================================================
  {
    id: 'hajj-arafat-muzdalifah-rami',
    categoryId: 'hajj-aur-umrah',
    subcategoryId: 'hajj-rites',
    title: {
      ur: 'عرفات، مزدلفہ، رمی جمار، قربانی اور حج میں عام غلطیوں کی اصلاح',
      en: 'Arafah, Muzdalifah, Stoning Jamarat & Common Hajj Mistakes',
    },
    shortSubtitle: {
      ur: 'وقوفِ عرفہ (رکنِ اعظم)، مزدلفہ میں رات، کنکریاں مارنے کے صحیح آداب، طوافِ افاضہ اور بھیڑ میں احتیاط',
      en: 'Standing at Arafah, Muzdalifah night, Jamarat stoning order, Tawaf al-Ifadah & avoiding crowding',
    },
    briefIntro: {
      ur: 'حج کے پانچ بنیادی دن (۸ تا ۱۲/۱۳ ذوالحجہ) انتہائی اہم مناسک پر مشتمل ہیں۔ ان میں ۹ ذوالحجہ کا وقوفِ عرفات حج کا سب سے بڑا رکن ہے جس کے بغیر حج ہوتا ہی نہیں۔ مزدلفہ کا قیام، شیطان کو کنکریاں مارنا (رمی)، قربانی و حلق اور طوافِ افاضہ حج کی تکمیل ہیں۔ اس مضمون میں ان تمام مناسک کا مسنون طریقہ اور حجاج کی عام غلطیوں کی اصلاح بیان کی گئی ہے۔',
      en: 'The core days of Hajj (8–12/13 Dhul Hijjah) encompass the pinnacle rites of Islam. Standing at Arafah on the 9th is the single indispensable pillar without which Hajj is invalid, followed by Muzdalifah, stoning the Jamarat, sacrifice, shaving/trimming, and Tawaf al-Ifadah. This guide details the prophetic execution and prevents common mistakes.',
    },
    explanationSections: [
      {
        id: 'arafah-and-muzdalifah',
        heading: { ur: 'وقوفِ عرفہ (رکنِ اعظم) اور مزدلفہ کی رات', en: 'Standing at Arafah & Night in Muzdalifah' },
        body: {
          ur: 'سنن الترمذی (۸۸۹) اور دیگر کتب میں نبی ﷺ نے فرمایا: "اَلْحَجُّ عَرَفَةُ" (حج تو عرفات ہی کا نام ہے)۔ ۹ ذوالحجہ کو ظہر و عصر جمع کر کے قصر ادا کریں اور غروبِ آفتاب تک میدانِ عرفات کی حدود کے اندر قبلہ رخ دعا و تلبیہ و استغفار میں لگے رہیں (جبلِ رحمت پر چڑھنا ضروری نہیں)۔ غروبِ آفتاب کے بعد بغیر مغرب پڑھے وقار سے مزدلفہ روانہ ہوں، وہاں پہنچ کر مغرب و عشاء جمع کر کے پڑھیں اور فجر تک قیام کریں۔',
          en: 'The Prophet ﷺ declared: "Hajj is Arafah" (Tirmidhi 889). On 9th Dhul Hijjah inside Arafah’s clear boundary markers, combine/shorten Dhuhr and Asr, then devote the afternoon until sunset to heartfelt Dua and Talbiyah (climbing Mount Rahmah is unnecessary). Move calmly after sunset to Muzdalifah, combine Maghrib and Isha, rest overnight, and pray Fajr early.',
        },
        bullets: [
          {
            ur: 'کمزور و بیمار افراد کے لیے رخصت: خواتین، بزرگوں اور معذوروں کو آدھی رات گزرنے (چاند ڈوبنے) کے بعد مزدلفہ سے منیٰ روانہ ہونے کی مسنون رخصت حاصل ہے۔',
            en: 'Concession for Elderly & Women: Weak, elderly, or female pilgrims may depart Muzdalifah toward Mina after midnight/moonset to avoid crushing crowds.',
          },
          {
            ur: 'کنکریاں کہیں سے بھی: مزدلفہ یا منیٰ سے چنے کے دانے جتنی چھوٹی ۷ یا ۷۰ کنکریاں چن لیں؛ انہیں دھونے یا بڑے پتھر اٹھانے کی کوئی شرعی شرط نہیں۔',
            en: 'Collecting Pebbles: Chickpea-sized pebbles can be gathered in Muzdalifah or Mina; washing them has no Sunnah requirement.',
          },
        ],
      },
      {
        id: 'rami-qurbani-tawaf',
        heading: { ur: '۱۰ تا ۱۲ ذوالحجہ: رمی، قربانی، حلق اور طوافِ افاضہ', en: '10th–12th Dhul Hijjah: Stoning, Sacrifice, Shaving & Tawaf al-Ifadah' },
        body: {
          ur: '۱۰ ذوالحجہ کو صرف بڑے جمرہ (جمرۃ العقبة) کو ۷ کنکریاں باری باری اللہ اکبر کہتے ہوئے ماریں، پھر قربانی (دمِ شکر)، سر منڈوانا یا بال کٹوانا (مردوں کے لیے پورا سر منڈوانا تین گنا فضیلت رکھتا ہے؛ خواتین صرف ایک پور کے برابر چوٹی کے سرے کاٹیں)، اور پھر مکہ جا کر طوافِ افاضہ و سعی کریں۔ ۱۱ اور ۱۲ ذوالحجہ کو زوال کے بعد ترتیب سے تینوں جمرات (صغریٰ، وسطیٰ، کبریٰ) کو سات سات کنکریاں ماریں۔',
          en: 'On the 10th, stone only Jamrat al-Aqabah (the large pillar) with 7 pebbles one by one saying "Allahu Akbar," perform sacrifice (Hady), shave/trim head (women trim a fingertip-length from hair ends), and complete Tawaf al-Ifadah plus Sa’y. On the 11th and 12th after Dhuhr begins, stone Small, Middle, and Large pillars sequentially with 7 pebbles each.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'حدودِ عرفات سے باہر نکلنے سے سخت بچیں', en: 'Confirm You Stand Inside Arafah’s Boundaries' },
        detail: {
          ur: 'مسجدِ نمرہ کا اگلا حصہ حدودِ عرفات سے باہر ہے؛ خیموں یا سائن بورڈز سے یقینی بنائیں کہ آپ عرفات کے اندر ہیں۔',
          en: 'Check boundary signs carefully (especially near Masjid Namirah’s front portion) so your standing counts inside Arafah.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'رمی جمار میں جوتے یا بڑے پتھر ہرگز نہ پھینکیں', en: 'Throw Small Pebbles Calmly—Never Shoes or Large Stones' },
        detail: {
          ur: 'یہ شیطان کو گالیاں دینے کا نہیں بلکہ اللہ کے حکم کی اطاعت و ذکر کا مقام ہے؛ نرمی اور وقار برقرار رکھیں۔',
          en: 'Stoning is calm obedience and remembrance of Allah, never an occasion for shouting insults or throwing shoes.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        197,
        'حج کے چند معلوم مہینے ہیں، پس جو شخص ان میں حج کی نیت باندھ لے تو نہ بے حیائی کی بات کرے، نہ گناہ کرے اور نہ حج میں جھگڑا کرے۔',
        'Hajj is [during] well-known months, so whoever has made Hajj obligatory upon himself therein [by entering the state of ihram], there is [to be for him] no sexual relations and no disobedience and no disputing during Hajj.',
        {
          ur: 'حج کے ایام میں تقویٰ، صبر اور جھگڑوں سے بچنے کا قرآنی حکم۔',
          en: 'Mandates self-restraint, purity, and zero quarreling throughout Hajj.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('tirmidhi-889', {
        ur: 'حج کی اصل بنیاد وقوفِ عرفات قرار دینے والی مشہور صحیح حدیث۔',
        en: 'Establishes Arafah as the irreplaceable pillar of Hajj.',
      }),
      hadithRef('muslim-3180', {
        ur: 'حجۃ الوداع کے مکمل مناسکِ حج کا صحیح مسلم کی طویل و مستند روایت سے بیان۔',
        en: 'Records the Prophet’s complete Farewell Pilgrimage sequence step by step.',
      }),
    ],
    faqs: [
      {
        id: 'ha-q1',
        question: { ur: 'اگر بھیڑ یا کمزوری کی وجہ سے ۱۰-۱۲ ذوالحجہ کی ترتیب آگے پیچھے ہو جائے (مثلاً پہلے حلق کر لیا یا رمی رات کو کی) تو کیا دم لازم آئے گا؟', en: 'Is there any penalty if the 10th Dhul Hijjah sequence is done out of order due to crowds?' },
        answer: {
          ur: 'صحیح بخاری (۱۷۳۶) میں نبی ﷺ سے جب صحابہ نے آگے پیچھے ہونے کے بارے میں پوچھا تو ہر مرتبہ آپ نے فرمایا: "کرو، کوئی حرج نہیں۔" اسی طرح ۱۲ ذوالحجہ کو بیمار و ضعیف افراد رات کو یا نائب کے ذریعے رمی کر سکتے ہیں۔',
          en: 'In Sahih al-Bukhari, whenever pilgrims asked about sacrificing, shaving, or stoning out of order on the 10th, the Prophet ﷺ replied: "Do it, there is no harm."',
        },
        reference: 'Sahih al-Bukhari 83, 1736',
      },
      {
        id: 'ha-q2',
        question: { ur: 'طوافِ وداع کس پر واجب اور کس سے معاف ہے؟', en: 'Who must perform Farewell Tawaf (Tawaf al-Wada) and who is exempt?' },
        answer: {
          ur: 'آفاقی (باہر سے آنے والے) حجاج پر مکہ چھوڑتے وقت طوافِ وداع واجب ہے، البتہ حیض و نفاس والی خواتین سے بالاتفاق معاف ہے۔',
          en: 'Required of visiting Hajj pilgrims departing Makkah, and completely waived for menstruating or postnatal women (Bukhari 1755).',
        },
        reference: 'Sahih al-Bukhari 1755',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'عرفات کے دن ساری دوپہر تصویریں بنانے، بحث مباحثے یا فضول باتوں میں ضائع کر دینا۔', en: 'Spending Arafah afternoon taking selfies, arguing, or scrolling social media.' },
        correction: {
          ur: 'یہ زندگی کا سب سے قیمتی موقع ہے—تنہائی میں قبلہ رخ ہو کر آنسوؤں کے ساتھ دعا و توبہ کریں۔',
          en: 'Turn away from cameras and spend Arafah focused quietly on Dua and repentance.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'قربانی (ہدی) کا مستند انتظام', en: 'Using Official Adahi / Verified Hady Vouchers' },
        body: {
          ur: 'حجِ تمتع و قران کی قربانی سرکاری مستند نظام (Adahi) کے ذریعے کرانا سب سے محفوظ ہے تاکہ دھوکہ دہی سے بچا جا سکے۔',
          en: 'Purchase Hady vouchers through official authorized channels to ensure valid sacrifice.',
        },
      },
    ],
    researchSources: makeResearchSources('arafat muzdalifah rami aur hajj ki ghaltiyan', 'Arafah, Muzdalifah & Stoning — Muslim 3180', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'aurton-ke-hajj-umrah',
    categoryId: 'hajj-aur-umrah',
    subcategoryId: 'umrah-women-issues',
    title: {
      ur: 'خواتین کے حج و عمرہ کے مسائل اور عمرہ میں عام غلطیاں',
      en: 'Women’s Hajj & Umrah Rulings & Common Mistakes During Umrah',
    },
    shortSubtitle: {
      ur: 'خواتین کا احرام و لباس، ماہواری میں میقات سے احرام باندھنے کا حکم، سر کے بال کاٹنے کی مقدار اور عمرے کی غلطیاں',
      en: 'Women’s Ihram attire, crossing Miqat during menstruation, trimming hair properly & common Umrah errors',
    },
    briefIntro: {
      ur: 'خواتین کے حج و عمرہ کے احکام میں مردوں سے کچھ نمایاں فرق پائے جاتے ہیں، خصوصاً احرام کا لباس، ماہواری آنے کی صورت میں طوافِ کعبہ کا متبادل اور سر کے بال کٹوانے کا طریقہ۔ مزید یہ کہ مرد و خواتین دونوں عمرہ کرتے وقت میقات، رمل یا سعی میں بعض عام غلطیاں کر بیٹھتے ہیں۔ اس مضمون میں مستند احادیث سے ان سب کی رہنمائی پیش کی گئی ہے۔',
      en: 'Women pilgrims have distinct rulings in Ihram clothing, managing menstruation when crossing Miqat or performing Tawaf, and hair trimming at the conclusion of Umrah or Hajj. Meanwhile, both men and women often make avoidable errors during Umrah. This guide clarifies everything concisely from authentic Sunnah.',
    },
    explanationSections: [
      {
        id: 'womens-ihram-and-haiz',
        heading: { ur: 'خواتین کا احرام، چہرے کا پردہ اور ماہواری کا حکم', en: 'Women’s Ihram Clothing, Face Covering & Menstruation Rules' },
        body: {
          ur: 'خواتین کے لیے احرام میں کوئی خاص سفید رنگ یا مردوں جیسی چادریں نہیں بلکہ وہ اپنا عام سادہ اور باوقار پردے دار لباس پہنیں۔ صحیح بخاری کے مطابق احرام کی حالت میں عورت سلے ہوئے دستانے اور چہرے سے چپکا ہوا نقاب نہ باندھے، البتہ غیر محرموں کے سامنے سر کا دوپٹہ یا چادر چہرے کے آگے لٹکا لینا جائز و مسنون ہے۔',
          en: 'Women wear normal modest stitched attire in Ihram rather than two sheets. While in Ihram, they omit fitted face-veils (niqab tied directly onto the face) and gloves, draping a loose headscarf over the face when non-mahram men pass nearby.',
        },
        bullets: [
          {
            ur: 'حالتِ حیض میں میقات سے گزرنا: اگر میقات پر پہنچتے وقت عورت کو حیض آ رہا ہو تو وہ پاک عورت کی طرح غسل (صفائی) کر کے احرام کی نیت اور تلبیہ پڑھ لے—ہرگز بغیر احرام کے میقات عبور نہ کرے۔ مکہ پہنچ کر عمرے کے لیے طواف و نماز کے علاوہ ہر کام (دعا، تلبیہ، منیٰ/عرفات) جاری رکھے اور پاک ہونے پر غسل کر کے طواف و سعی مکمل کرے۔',
            en: 'Menstruating at Miqat: Never cross Miqat without Ihram! Bathe for cleanliness, enter Ihram with Talbiyah, perform all other Hajj rites (including Arafah), and wait until pure before performing Tawaf around the Ka’bah (Bukhari 305).',
          },
          {
            ur: 'بال کٹوانا (قصر): عمرہ یا حج کے بعد خواتین کے لیے سر منڈوانا حرام ہے؛ وہ صرف اپنی چوٹی یا تمام اطراف سے ایک انگلی کے پور (تقریباً آدھے سے ایک انچ) کے برابر بالوں کے سرے کاٹیں۔',
            en: 'Hair Trimming: Women never shave their heads; collect hair ends and trim roughly one fingertip length.',
          },
        ],
      },
      {
        id: 'common-umrah-mistakes',
        heading: { ur: 'عمرے میں پائی جانے والی عام غلطیاں', en: 'Common Umrah Mistakes to Avoid' },
        body: {
          ur: 'میقات سے احرام کے بغیر گزر جانا (خصوصاً جہاز میں)، طواف کے ہر چکر کی کتابچے دیکھ کر مخصوص خود ساختہ دعائیں رٹ کر پڑھنا، حجرِ اسود کو بوسہ دینے کے لیے بھیڑ میں دوسروں کو دھکے دینا، اور سعی میں پورے راستے دوڑنا (جبکہ ہلکی دوڑ صرف دو سبز لائٹوں کے درمیان اور صرف مردوں کے لیے ہے) عام غلطیاں ہیں۔',
          en: 'Avoid crossing Miqat on flights without wearing Ihram, treating fixed printed booklets per Tawaf round as mandatory, shoving crowds to kiss Hajar al-Aswad when pointing with "Allahu Akbar" suffices, and running outside the green lights (women never run in Sa’y or Raml).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'میقات پر پہنچنے سے ۳۰ منٹ پہلے جہاز میں احرام باندھ لیں', en: 'Enter Ihram Before Airplane Miqat Announcement' },
        detail: {
          ur: 'حالتِ حیض میں بھی نیت و تلبیہ میقات سے پہلے ضرور پڑھیں اور پاک ہونے پر طواف کریں۔',
          en: 'Put on Ihram early and recite Talbiyah before crossing the Miqat line, even if menstruating.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'طواف و سعی میں دل سے مسنون و قرآنی دعائیں مانگیں', en: 'Pray Sincerely From the Heart During Tawaf & Sa’y' },
        detail: {
          ur: 'رکنِ یمانی اور حجرِ اسود کے درمیان "رَبَّنَا آتِنَا فِی الدُّنْیَا حَسَنَةً" پڑھیں اور باقی چکروں میں اپنی زبان یا قرآن کی دعائیں مانگیں۔',
          en: 'Recite "Rabbana atina fid-dunya hasanah..." between the Yemeni Corner and Black Stone, and supplicate freely otherwise.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        196,
        'اور اللہ کی رضا کے لیے حج اور عمرہ پورا کرو۔',
        'And complete the Hajj and Umrah for Allah.',
        {
          ur: 'حج و عمرہ شروع کرنے کے بعد پورے احکام کے ساتھ تکمیل کا قرآنی حکم۔',
          en: 'Mandates completing Hajj and Umrah strictly according to prescribed rites.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-305', {
        ur: 'حالتِ حیض میں حج یا عمرہ شروع کرنے پر حضرت عائشہؓ کو نبی ﷺ کی واضح ہدایت کہ طواف کے علاوہ تمام مناسک ادا کرو۔',
        en: 'Preserves the Prophet’s clear rule to Aishah (RA): fulfill every rite except Tawaf until purified.',
      }),
      hadithRef('bukhari-1773', {
        ur: 'عمرہ کی فضیلت اور دونوں عمروں کے درمیان گناہوں کے مٹ جانے کی صحیح بشارت۔',
        en: 'Proclaims Umrah expiates sins between one pilgrimage and the next.',
      }),
    ],
    faqs: [
      {
        id: 'au-q1',
        question: { ur: 'کیا عمرے کی سعی کے لیے بھی باوضو ہونا ضروری ہے؟', en: 'Is Wudu mandatory during Sa’y between Safa and Marwah?' },
        answer: {
          ur: 'طوافِ کعبہ کے لیے وضو شرط/واجب ہے، جبکہ سعی (صفا و مروہ) کے لیے باوضو ہونا افضل و مستحب ہے—اگر سعی کے دوران وضو ٹوٹ جائے یا کسی خاتون کو طواف کے بعد سعی سے پہلے حیض آ جائے تو جمہور کے نزدیک سعی ادا ہو جاتی ہے۔',
          en: 'Wudu is required for Tawaf around the Ka’bah, whereas for Sa’y between Safa and Marwah, Wudu is recommended rather than strictly mandatory—if Wudu breaks during Sa’y, complete it calmly.',
        },
        reference: 'Sahih Muslim 1218 & majority jurists on Sa’y purity',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'طواف میں حطیم (کعبہ کی گول دیوار) کے اندر سے گزر کر چکر گن لینا۔', en: 'Walking inside the curved Hijr Ismail (Hateem) wall during Tawaf.' },
        correction: {
          ur: 'حطیم بیت اللہ ہی کا حصہ ہے؛ اگر کوئی اندر سے گزر جائے تو وہ چکر شمار ہی نہیں ہوگا—ہمیشہ باہر سے طواف کریں۔',
          en: 'Hijr Ismail lies inside the Ka’bah’s footprint; walk outside the curved wall for every round to count.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'محرم اور خواتین کے سفر کے قوانین', en: 'Mahram Rules & Updated Travel Context' },
        body: {
          ur: 'شرعی اصول کے مطابق عورت کے لیے محرم کے ساتھ سفر کرنا اصل حکم ہے (بخاری ۱۸۶۲)؛ البتہ حجِ فرض میں محفوظ خواتین قافلے کے حوالے سے شافعی و مالکی مکاتب میں رخصت ملتی ہے جس کی روشنی میں مقامی مستند مفتی سے مشورہ کیا جا سکتا ہے۔',
          en: 'Hadith prioritize traveling with a Mahram; classical Shafi’i/Maliki views allow trusted female group travel for obligatory Hajj when secure—seek local scholarly guidance.',
        },
      },
    ],
    researchSources: makeResearchSources('aurton ke hajj umrah aur ghaltiyan', 'Women’s Hajj & Umrah — Bukhari 305, 1773', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 06. QURBANI, AQEEQAH & EIDAIN — 3 Remaining Topics
  // =========================================================================
  {
    id: 'qurbani-waqt-aur-niyyat',
    categoryId: 'qurbani-aqeeqah-eidain',
    subcategoryId: 'qurbani',
    title: {
      ur: 'قربانی کا وقت، نیت اور ذوالحجہ کے بال و ناخن کاٹنے کا حکم',
      en: 'Qurbani Timing, Pure Intention & Dhul Hijjah Hair/Nail Ruling',
    },
    shortSubtitle: {
      ur: 'نمازِ عید سے پہلے ذبح کی ممانعت، قربانی کے ایام، نیت میں اخلاص اور یکم سے ۱۰ ذوالحجہ تک بال و ناخن کا مسئلہ',
      en: 'Prohibition of sacrificing before Eid Salah, 10–13 Dhul Hijjah window & Sunnah of refraining from haircuts',
    },
    briefIntro: {
      ur: 'قربانی محض گوشت کھانے یا سماجی دکھاوے کی رسم نہیں بلکہ سیدنا ابراہیم علیہ السلام کی تسلیم و رضا کی یادگار عبادت ہے۔ قربانی کی قبولیت کے لیے صحیح وقت، خالص نیت اور عشرۂ ذوالحجہ کے آداب کی پابندی ضروری ہے۔ اس مضمون میں عید کی نماز سے پہلے ذبح کا حکم، قربانی کے دنوں کی حد اور یکم ذوالحجہ سے بال و ناخن نہ کاٹنے کی صحیح مسلم کی حدیث کی وضاحت کی گئی ہے۔',
      en: 'Qurbani (Udhiyah) commemorates Prophet Ibrahim’s devotion rather than meat consumption or social pride. Validity hinges on slaughtering strictly within the prescribed Eid window with sincere intention. This guide covers timing limits, purifying intention, and the Sunnah ruling on hair and nails during the first ten days of Dhul Hijjah.',
    },
    explanationSections: [
      {
        id: 'qurbani-time-window',
        heading: { ur: 'قربانی کا متعین وقت اور نمازِ عید سے پہلے ذبح کی ممانعت', en: 'Sacrifice Window & Prohibition Before Eid Salah' },
        body: {
          ur: 'قربانی کا وقت ۱۰ ذوالحجہ کو نمازِ عید الاضحیٰ مکمل ہونے کے بعد شروع ہوتا ہے (جہاں شہر میں عید کی پہلی نماز ہو جائے)۔ صحیح بخاری (۹۵۴ اور ۵۵۰۰) میں نبی ﷺ نے دوٹوک فرمایا: جس نے نمازِ عید سے پہلے ذبح کر لیا تو اس کا وہ ذبح صرف گھر کا گوشت ہے، قربانی نہیں—وہ عید کے بعد دوسرا جانور ذبح کرے۔',
          en: 'Sacrifice begins strictly after the Eid al-Adha prayer concludes (Bukhari 954, 5500). Anyone who slaughters before Eid prayer has merely prepared regular household meat and must offer another valid sacrifice afterward.',
        },
        bullets: [
          {
            ur: 'قربانی کے آخری دن: فقہِ حنفی، مالکی و حنبلی کے نزدیک ۱۰، ۱۱ اور ۱۲ ذوالحجہ کی غروبِ آفتاب تک، جبکہ فقہِ شافعی و دیگر محققین کے نزدیک ۱۳ ذوالحجہ (ایامِ تشریق کے آخر) تک قربانی کا وقت رہتا ہے۔',
            en: 'End of Time: Hanafi, Maliki, and Hanbali schools allow sacrifice through sunset of the 12th of Dhul Hijjah; Shafi’i and other scholars extend it through sunset of the 13th.',
          },
          {
            ur: 'رات کو ذبح: دن میں ذبح کرنا افضل ہے، تاہم روشنی کے معقول انتظام کے ساتھ ۱۱ اور ۱۲ کی رات میں بھی قربانی جائز ہے۔',
            en: 'Nighttime Slaughter: Daylight is preferable, though slaughtering at night on the 11th/12th with proper light is valid.',
          },
        ],
      },
      {
        id: 'hair-nails-dhul-hijjah',
        heading: { ur: 'ذوالحجہ کے پہلے عشرے میں بال و ناخن کاٹنے کا حکم', en: 'Refraining From Cutting Hair & Nails Until Sacrifice' },
        body: {
          ur: 'صحیح مسلم کی حدیث میں نبی ﷺ نے فرمایا: جب ذوالحجہ کا چاند نظر آ جائے اور تم میں سے کوئی قربانی کرنے کا ارادہ رکھتا ہو تو وہ قربانی کرنے تک اپنے بال اور ناخن نہ کاٹے۔ فقہائے کرام کے ہاں اس کے دو درجات ہیں: امام احمدؒ و متعدد علماء کے نزدیک یہ وجوب یا مؤکد سنت ہے، جبکہ فقہِ حنفی و مالکی میں یہ مستحب ہے۔ بہرحال سنتِ صحیحہ پر عمل کرتے ہوئے بال و ناخن نہ کاٹنا بہت بابرکت ہے۔',
          en: 'In Sahih Muslim, the Prophet ﷺ taught that whoever intends to offer a sacrifice upon sighting the Dhul Hijjah crescent should refrain from cutting hair and nails until sacrificing. Hanbali scholars view this as obligatory/emphatic while Hanafi/Shafi’i/Maliki jurists classify it as Sunnah/recommended—practicing it honors the clear Hadith.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'نمازِ عید ادا کرنے کے بعد ہی ذبح شروع کرائیں', en: 'Wait Until Eid Prayer Finishes Before Slaughtering' },
        detail: {
          ur: 'آن لائن یا فلاحی ادارے کے ذریعے قربانی کرائیں تب بھی وقت کا تعین نمازِ عید کے بعد ہی ہو۔',
          en: 'Verify any charity or overseas sacrifice service slaughters strictly after local Eid Salah.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'نمائش، مہنگے جانور کے مقابلے اور تکبر سے دل صاف رکھیں', en: 'Purify Intention From Showmanship & Price Boasting' },
        detail: {
          ur: 'اللہ تک گوشت یا خون نہیں بلکہ تقویٰ پہنچتا ہے؛ اپنے جانور کی قیمت پر فخر یا تصویریں لگانے سے بچیں۔',
          en: 'Remember Allah receives Taqwa rather than meat size; avoid boasting about animal prices.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        22,
        37,
        'اللہ تک ان (قربانی کے جانوروں) کا گوشت پہنچتا ہے اور نہ ان کا خون، بلکہ اس تک تمہارا تقویٰ پہنچتا ہے۔',
        'Their meat will not reach Allah, nor will their blood, but what reaches Him is piety from you.',
        {
          ur: 'قربانی کی قبولیت کا اصل معیار اخلاص و تقویٰ قرار دینے والی بنیادی آیت۔',
          en: 'Establishes sincere devotion (Taqwa) as the true essence of sacrifice.',
        }
      ),
      quranRef(
        108,
        2,
        'پس آپ اپنے رب کے لیے نماز پڑھیں اور قربانی کریں۔',
        'So pray to your Lord and sacrifice [to Him alone].',
        {
          ur: 'نمازِ عید اور اس کے فوراً بعد قربانی کرنے کی قرآنی ترتیب۔',
          en: 'Links prayer first followed by sacrifice exclusively for Allah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-954', {
        ur: 'نمازِ عید سے پہلے ذبح کی گئی قربانی کو کالعدم اور عام گوشت قرار دینے کی قطعی صحیح حدیث۔',
        en: 'Commands repeating the sacrifice if slaughtered prior to the Eid prayer.',
      }),
      hadithRef('muslim-qurbani-hair', {
        ur: 'یکم ذوالحجہ سے قربانی کرنے تک بال اور ناخن نہ کاٹنے کی صحیح مسلم کی صریح سنت۔',
        en: 'Authentic instruction to withhold trimming hair/nails from 1st Dhul Hijjah until sacrificing.',
      }),
    ],
    faqs: [
      {
        id: 'qw-q1',
        question: { ur: 'اگر یکم ذوالحجہ کے بعد کسی نے بال یا ناخن کاٹ لیے تو کیا قربانی نہیں ہوگی؟', en: 'If someone forgets or cuts nails/hair during Dhul Hijjah, is their Qurbani still valid?' },
        answer: {
          ur: 'قربانی بالکل صحیح اور قبول ہوگی—بال و ناخن نہ کاٹنا قربانی کی صحت کی شرط نہیں، البتہ عمداً خلاف ورزی سے بچ کر استغفار کر لینا چاہیے۔',
          en: 'Yes, the sacrifice remains completely valid; refraining from cutting hair/nails is not a condition for Qurbani validity.',
        },
        reference: 'Majority Fiqh on validity of sacrifice',
      },
      {
        id: 'qw-q2',
        question: { ur: 'اگر کسی گھر میں صرف باپ قربانی کر رہا ہو تو کیا پورے گھر والوں کا بال و ناخن نہ کاٹنا لازم ہے؟', en: 'Does the hair/nail restriction apply to family members too, or only the one offering Qurbani?' },
        answer: {
          ur: 'صحیح حدیث کے الفاظ کے مطابق یہ حکم خاص طور پر اس شخص کے لیے ہے جو قربانی کر رہا ہو (یعنی جس کے مال سے قربانی ہو)، دیگر اہلِ خانہ پر لازم نہیں—تاہم چاہیں تو شوق سے پابندی کر لیں۔',
          en: 'The wording applies specifically to the person offering the sacrifice, not every household dependent.',
        },
        reference: 'Sahih Muslim 1977 (addressed specifically to the one offering Qurbani)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'قربانی کرنے سے پہلے ہی قصائی کو بولا کر عید کی نماز سے قبل جانور ذبح کروا دینا۔', en: 'Slaughtering early before Eid prayer to beat butcher rush.' },
        correction: {
          ur: 'عید کی نماز سے پہلے ذبح ہرگز قربانی شمار نہیں ہوتا، خواہ قصائی کو جلدی کیوں نہ ہو۔',
          en: 'Never sacrifice before Eid Salah completes—even to avoid butcher delays.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'اجتماعی قربانی کے ۷ حصوں میں ہر شریک کی نیت', en: 'Every Partner’s Intention in a Shared Cow/Camel' },
        body: {
          ur: 'گائے یا اونٹ کے سات حصوں میں اگر کسی ایک شریک کا مقصد بھی حرام مال یا محض گوشت کھانا ہو (عبادت کی نیت نہ ہو) تو دیگر شرکاء کی قربانی متاثر ہو سکتی ہے، اس لیے نیک و معتبر افراد کے ساتھ حصہ ملائیں۔',
          en: 'Ensure all participants in a seven-share large animal share lawful earnings and sincere religious intent.',
        },
      },
    ],
    researchSources: makeResearchSources('qurbani ka waqt aur baal nakhun', 'Qurbani Timing & Dhul Hijjah Sunnah — Verified', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'qurbani-gosht-taqseem-khaal',
    categoryId: 'qurbani-aqeeqah-eidain',
    subcategoryId: 'qurbani',
    title: {
      ur: 'قربانی کے گوشت کی تقسیم، کھال کے احکام اور عام غلطیاں',
      en: 'Distributing Qurbani Meat, Skin Rules & Avoiding Common Mistakes',
    },
    shortSubtitle: {
      ur: 'تین حصوں کا مسنون اصول، گوشت ذخیرہ کرنے کی اجازت، کھال یا گوشت قصائی کو بطورِ اجرت دینے کی حرمت',
      en: 'Recommended 1/3 sharing, storing meat past 3 days, skin disposal & banning payment to butchers from meat',
    },
    briefIntro: {
      ur: 'قربانی کا جانور ذبح کرنے کے بعد گوشت کی تقسیم اور کھال کا صحیح مصرف بھی شرعی احکام کا حصہ ہے۔ معاشرے میں بعض لوگ سارا گوشت فریزر میں بھر لیتے ہیں اور غریبوں کا حصہ بھول جاتے ہیں، یا قصائی کو اجرت کے طور پر گوشت یا کھال دے دیتے ہیں جو احادیثِ صحیحہ میں سختی سے منع ہے۔ اس مضمون میں تقسیمِ گوشت اور کھال کے تمام مستند مسائل بیان کیے گئے ہیں۔',
      en: 'Properly handling Qurbani meat and hides completes the sacrifice. Common errors include hoarding everything in freezers without remembering needy neighbors, paying the butcher with meat or hide, or selling the skin for personal use. This guide summarizes all authentic rules cleanly.',
    },
    explanationSections: [
      {
        id: 'meat-distribution-and-storing',
        heading: { ur: 'گوشت کی تقسیم کے تین حصے اور ذخیرہ کرنے کا حکم', en: 'Three-Way Meat Sharing & Permitted Storage' },
        body: {
          ur: 'قربانی کا گوشت خود کھانا، رشتہ داروں و دوستوں کو ہدیہ دینا اور فقراء و مساکین پر صدقہ کرنا سب مشروع ہے۔ سلف صالحین و صحابہؓ کا پسندیدہ اور مسنون طریقہ یہ رہا ہے کہ گوشت کے تین حصے کیے جائیں: ایک تہائی گھر والوں کے لیے، ایک تہائی رشتہ داروں و ہمسایوں کے لیے، اور ایک تہائی غریبوں و محتاجوں کے لیے—یہ ترتیب مستحب و افضل ہے، واجب حد نہیں۔',
          en: 'Eating, gifting, and giving Qurbani meat in charity are all encouraged. Following the Companions’ recommended practice, dividing into thirds—one-third for one’s household, one-third for relatives/friends, and one-third for the poor—is strongly recommended rather than a rigid mathematical barrier.',
        },
        bullets: [
          {
            ur: 'تین دن سے زیادہ گوشت رکھنا (فریز کرنا): ابتدائی زمانے میں قحط کے سبب نبی ﷺ نے تین دن سے زیادہ ذخیرہ کرنے سے منع فرمایا تھا، پھر صحیح بخاری (۵۴۲۳) و مسلم کے مطابق وہ ممانعت منسوخ کر کے فرمایا: "کھاؤ، جمع کرو اور صدقہ کرو۔"',
            en: 'Storing Meat Beyond 3 Days: The early famine-era ban was abrogated; the Prophet ﷺ explicitly allowed eating, storing, and giving charity freely (Bukhari 5423).',
          },
          {
            ur: 'کیا غیر مسلم ہمسائے کو قربانی کا گوشت دے سکتے ہیں؟ جی ہاں! حسنِ سلوک کے تحت غیر مسلم ہمسائے یا مزدور کو پکا ہوا یا کچا گوشت ہدیہ دینا بالکل جائز ہے۔',
            en: 'Gifting Meat to Non-Muslim Neighbors: Completely permissible as kindness and good neighborliness.',
          },
        ],
      },
      {
        id: 'skin-and-butcher-wages',
        heading: { ur: 'قربانی کی کھال اور قصائی کی مزدوری کا قطعی حکم', en: 'Rules for Qurbani Skin & Prohibiting Butcher Payment in Meat' },
        body: {
          ur: 'صحیح بخاری و مسلم میں حضرت علیؓ فرماتے ہیں کہ نبی ﷺ نے مجھے حکم دیا کہ میں اونٹوں کی قربانی پر نگرانی کروں، ان کا گوشت اور کھالیں تقسیم کر دوں اور قصائی کو اجرت میں ان میں سے کچھ نہ دوں (کہ آپ نے فرمایا: ہم اسے اپنی طرف سے اجرت دیں گے)۔',
          en: 'In Sahih Bukhari & Muslim, Ali (RA) reported the Prophet ﷺ instructed him to distribute all sacrificial meat and hides and give nothing from the sacrifice to the butcher as wages—paying the butcher separately from personal money.',
        },
        bullets: [
          {
            ur: 'کھال خود اپنے گھر کے کام (مثلاً جائے نماز/چمڑے کا سامان) میں تو استعمال ہو سکتی ہے مگر اسے بیچ کر پیسے خود کھانا جائز نہیں—اگر کھال بیچی جائے تو پوری رقم غریبوں میں صدقہ کرنا لازم ہے، یا کھال براہِ راست مستحق افراد، یتیم خانوں یا دینی مدارس میں مستحق طلباء کے مصرف میں دے دیں۔',
            en: 'The owner cannot sell the hide for personal profit; either donate the hide directly to charitable causes/needy individuals or give its full sale proceeds to the poor.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'قصائی کی پوری مزدوری صرف نقد پیسوں سے طے کر کے دیں', en: 'Pay Butcher Wages Strictly in Separate Cash' },
        detail: {
          ur: 'مزدوری کے ساتھ گوشت یا سری پائے کا مطالبہ طے نہ کریں؛ ہاں الگ پوری مزدوری دینے کے بعد بطورِ تحفہ غریب قصائی کو گوشت دینے میں حرج نہیں۔',
          en: 'Never deduct wages using meat or hides; gifting a portion voluntarily after paying full cash wages is acceptable.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'مستحق پڑوسیوں اور مزدوروں کا حصہ سب سے پہلے نکالیں', en: 'Set Aside the Needy Portion First' },
        detail: {
          ur: 'اچھے گوشت کے پیکٹ بنا کر ان سفید پوش خاندانوں تک پہنچائیں جو سال بھر گوشت نہیں خرید پاتے۔',
          en: 'Pack clean quality cuts for struggling families rather than handing out unwanted scraps.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        22,
        28,
        'پس اس میں سے خود بھی کھاؤ اور تنگدست محتاج کو بھی کھلاؤ۔',
        'Then eat from them and feed the miserable and poor.',
        {
          ur: 'قربانی کے گوشت میں خود کھانے اور فقراء کو کھلانے کی صریح قرآنی ہدایت۔',
          en: 'Direct Quranic instruction to eat from the sacrifice and feed the needy.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5423', {
        ur: 'تین دن سے زیادہ قربانی کا گوشت ذخیرہ کرنے کی رخصت اور صدقہ کی ترغیب۔',
        en: 'Confirms abrogating the three-day limit so meat can be eaten, stored, and shared.',
      }),
      hadithRef('bukhari-5560', {
        ur: 'قربانی کے جانور کے ساتھ احسان، ذبح کے آداب اور گوشت کے صحیح استعمال کا نبوی بیان۔',
        en: 'Reflects prophetic care and proper handling of the sacrificial offering.',
      }),
    ],
    faqs: [
      {
        id: 'qg-q1',
        question: { ur: 'اگر کسی گھر میں بہت بڑا خاندان ہو تو کیا پورا گوشت خود کھانا جائز ہے؟', en: 'Can a large needy family keep most or all of their Qurbani meat?' },
        answer: {
          ur: 'جی ہاں، خاص کر اگر اہلِ خانہ زیادہ ہوں یا خود ضرورت مند ہوں تو پورا یا زیادہ حصہ گھر میں رکھ لینے سے قربانی ادا ہو جاتی ہے، تاہم تھوڑا سا ہی سہی مگر کسی غریب کو ضرور کھلانا قرآنی حکم کی تکمیل کے لیے مستحب ہے۔',
          en: 'Yes, the sacrifice remains valid; yet giving at least a portion to the poor fulfills the spirit of Qur’an 22:28.',
        },
        reference: 'Qur’an 22:28 & 22:36',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'غریبوں کے لیے صرف چربی، ہڈیاں یا ردی حصے نکال کر اچھا گوشت اپنے لیے رکھ لینا۔', en: 'Giving away fat, bones, or scraps to the poor while hoarding prime cuts.' },
        correction: {
          ur: 'اللہ کو وہ چیز دو جو تمہیں خود پسند ہو؛ غریبوں کو بھی عمدہ اور صاف گوشت دیں۔',
          en: 'Share clean, quality cuts with the needy out of respect for Allah.',
        },
      },
      {
        mistake: { ur: 'عید کے دنوں میں جانور کی باقیات گلی محلے میں پھینک کر گندگی پھیلانا۔', en: 'Dumping animal offal on streets causing filth and odor.' },
        correction: {
          ur: 'صفائی نصف ایمان ہے؛ میونسپل ڈرم یا زمین میں دبانے کا انتظام کریں تاکہ پڑوسیوں کو تکلیف نہ ہو۔',
          en: 'Dispose of waste responsibly in designated bins or buried pits without harming neighbors.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'قربانی کے جانور کے سامنے چاقو تیز کرنا ممنوع', en: 'Mercy at the Time of Slaughter' },
        body: {
          ur: 'نبی ﷺ نے جانور کے سامنے چھری تیز کرنے اور ایک جانور کو دوسرے کے سامنے ذبح کرنے سے منع فرمایا—ہمیشہ تیز چھری پہلے تیار رکھیں اور پردے سے رحمدلی کے ساتھ ذبح کریں۔',
          en: 'Never sharpen blades in front of the animal or slaughter one animal in view of another.',
        },
      },
    ],
    researchSources: makeResearchSources('qurbani gosht taqseem aur khaal', 'Qurbani Meat & Hide Rulings — Bukhari 5423', 'verified'),
    lastVerified: '2026-12-16',
  },

  {
    id: 'eid-ul-fitr-adha-adaab',
    categoryId: 'qurbani-aqeeqah-eidain',
    subcategoryId: 'eid',
    title: {
      ur: 'عید الفطر، عید الاضحیٰ اور تکبیراتِ تشریق کے مسنون آداب',
      en: 'Eid-ul-Fitr, Eid-ul-Adha & Takbeerat-e-Tashreeq: Sunnah Etiquette',
    },
    shortSubtitle: {
      ur: 'عیدین کا فرق (ناشتہ بمقابلہ قربانی کے بعد کھانا)، عیدگاہ جانے کا طریقہ، راستہ بدلنا اور تکبیراتِ تشریق کے اوقات',
      en: 'Sunnah differences between both Eids, changing routes, women/children attending & 9–13 Dhul Hijjah Takbeerat',
    },
    briefIntro: {
      ur: 'اسلام نے خوشی اور شکر کے اظہار کے لیے سال میں دو عظیم تہوار عید الفطر اور عید الاضحیٰ عطا فرمائے ہیں۔ ان دنوں میں بھی نبی اکرم ﷺ نے خوبصورت آداب سکھائے ہیں—جیسے غسل کرنا، اچھا لباس پہننا، ایک راستے سے جا کر دوسرے سے واپس آنا اور تکبیرات کہنا۔ اس مضمون میں دونوں عیدوں کے خصوصی آداب اور تکبیراتِ تشریق کا مکمل شیڈول بیان کیا گیا ہے۔',
      en: 'Islam blessed the Ummah with two joyous annual festivals: Eid al-Fitr and Eid al-Adha. Far from empty partying, the Prophet ﷺ adorned Eid with graceful Sunnahs—bathing, wearing clean attire, changing walking routes, and filling the streets with Takbeer. This guide covers both Eids and Takbeerat-e-Tashreeq timings.',
    },
    explanationSections: [
      {
        id: 'sunnah-differences-both-eids',
        heading: { ur: 'عید الفطر اور عید الاضحیٰ کے مسنون آداب و فرق', en: 'Sunnah Etiquettes & Differences Between Both Eids' },
        body: {
          ur: 'دونوں عیدوں میں غسل کرنا، مسواک، خوشبو (مردوں کے لیے)، صاف عمدہ لباس پہننا اور کھلے میدان (عیدگاہ) میں باجماعت دو رکعت نماز اور خطبہ سننا مشترکہ سنتیں ہیں۔ البتہ کھانے میں دو خوبصورت فرق ہیں:',
          en: 'Bathing, wearing best clean clothes, attending open Eidgah prayer, and taking different routes to and from prayer are shared Sunnahs—with a distinct difference regarding breakfast:',
        },
        bullets: [
          {
            ur: 'عید الفطر میں نماز سے پہلے کھانا: طاق عدد میں کھجوریں (تین یا پانچ) کھا کر عیدگاہ جانا سنتِ نبوی ہے تاکہ معلوم ہو کہ آج روزہ حرام ہے۔ نیز عید الفطر کی نماز سے پہلے صدقۃ الفطر ادا کرنا لازم ہے۔',
            en: 'Eid al-Fitr: Eat an odd number of dates BEFORE leaving for Eid prayer (Bukhari 953) and ensure Zakat al-Fitr is paid beforehand.',
          },
          {
            ur: 'عید الاضحیٰ میں قربانی تک نہ کھانا: عید الاضحیٰ پر نبی ﷺ نمازِ عید سے پہلے کچھ نہ کھاتے اور واپس آ کر اپنی قربانی کے گوشت (جگر وغیرہ) سے کھانے کا آغاز فرماتے (اگر کسی نے قربانی نہ کرنی ہو تو نماز سے پہلے کھانے میں حرج نہیں)۔',
            en: 'Eid al-Adha: Those offering a sacrifice wait until returning from prayer to eat first from their own sacrifice (Tirmidhi 542).',
          },
          {
            ur: 'راستہ بدلنا اور تکبیرات: صحیح بخاری (۹۸۶) کے مطابق نبی ﷺ عید کے دن ایک راستے سے جاتے اور دوسرے راستے سے واپس آتے، اور بلند آواز سے تکبیرات کہتے جاتے۔',
            en: 'Change Routes: Go via one road and return via another (Bukhari 986) while reciting Takbeerat.',
          },
        ],
      },
      {
        id: 'takbeerat-e-tashreeq',
        heading: { ur: 'تکبیراتِ تشریق کا مسنون وقت اور الفاظ', en: 'Timing & Wording of Takbeerat-e-Tashreeq' },
        body: {
          ur: 'ذوالحجہ کی ۹ تاریخ (یومِ عرفہ) کی فجر سے لے کر ۱۳ ذوالحجہ کی عصر تک ہر فرض نماز کے بعد مردوں کے لیے درمیانی بلند آواز سے اور خواتین کے لیے آہستہ آواز میں ایک بار تکبیرِ تشریق پڑھنا واجب یا مؤکد سنت ہے: "اَللّٰهُ أَكْبَرُ اَللّٰهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، اَللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ"۔',
          en: 'From Fajr of 9th Dhul Hijjah (Day of Arafah) until Asr of 13th Dhul Hijjah, recite Takbeerat-e-Tashreeq aloud (for men) or softly (for women) immediately after every obligatory prayer: "Allahu Akbar, Allahu Akbar, La ilaha illallahu wallahu Akbar, Allahu Akbar wa lillahil-hamd."',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'عید پر اہلِ خانہ اور رشتہ داروں میں محبت بانٹیں', en: 'Share Warmth & Reconciliation on Eid' },
        detail: {
          ur: 'خوش دلی سے "تَقَبَّلَ اللّٰهُ مِنَّا وَمِنْكُمْ" کہہ کر مبارکباد دیں اور رنجشیں ختم کر کے صلہ رحمی کریں۔',
          en: 'Greet one another with "TaqabbalAllahu minna wa minkum," mend broken ties, and honor parents.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'خواتین اور بچوں کو بھی عید کے اجتماع میں شامل کریں', en: 'Include Women & Children in Eid Gatherings' },
        detail: {
          ur: 'صحیح بخاری (۹۷۱) میں نبی ﷺ نے خواتین کو بھی عیدگاہ حاضر ہو کر دعا و خطبے کی برکت حاصل کرنے کی تاکید فرمائی۔',
          en: 'Following Bukhari 971, arrange respectful Eidgah attendance so women and children share the blessing.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        185,
        'اور تاکہ تم گنتی پوری کرو اور اس پر اللہ کی بڑائی بیان کرو کہ اس نے تمہیں ہدایت دی اور تاکہ تم شکر ادا کرو۔',
        'And [wants] for you to complete the period and to glorify Allah for that [to] which He has guided you; and perhaps you will be grateful.',
        {
          ur: 'عید کے موقع پر تکبیر (اللہ کی بڑائی) اور شکرگزاری کا قرآنی مقصد۔',
          en: 'Connects completing Ramadan directly to glorifying Allah (Takbeer) with gratitude on Eid.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-956', {
        ur: 'خطبے سے پہلے عید کی دو رکعت نماز ادا کرنے کا مستند نبوی طریقہ۔',
        en: 'Establishes offering the two-rakat Eid prayer before the sermon.',
      }),
      hadithRef('bukhari-971', {
        ur: 'عید کے اجتماع میں تمام خواتین و بچوں کی شرکت کی ترغیب تاکہ سب خیر و دعا میں شریک ہوں۔',
        en: 'Records the Prophet’s directive enabling women and youths to attend Eid prayer.',
      }),
    ],
    faqs: [
      {
        id: 'ei-q1',
        question: { ur: 'عید کے دن تین بار گلے ملنا (معانقہ) ضروری سنت ہے؟', en: 'Is hugging three times after Eid prayer an obligatory Sunnah?' },
        answer: {
          ur: 'عید پر مصافحہ کرنا اور خوشی سے گلے ملنا جائز و مستحسن سماجی آداب ہیں مگر خاص طور پر تین بار گلے ملنے کو لازمی سنت سمجھنا ثابت نہیں۔',
          en: 'Warm handshakes and hugs as expressions of Eid joy are pleasant cultural courtesy, though fixing specifically "three hugs" is not an established Sunnah.',
        },
        reference: 'General Sunnah of cheerful greetings vs unprescribed counts',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'چاند رات کو ساری رات بازاروں میں بے پردگی و شور میں گزار کر عید کی فجر قضا کر دینا۔', en: 'Staying out late on Chand Raat and sleeping past Fajr on Eid morning.' },
        correction: {
          ur: 'عید کی صبح کا آغاز باجماعت نمازِ فجر اور اللہ کے ذکر سے کریں۔',
          en: 'Guard Fajr prayer on Eid morning before beginning celebrations.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'تکبیراتِ تشریق میں خواتین اور منفرد نمازی کا حکم', en: 'Takbeerat for Solo Worshipers & Women' },
        body: {
          ur: 'تنہا فرض نماز پڑھنے والا اور مسافر بھی فرض نماز کے بعد تکبیر کہے؛ خواتین اپنی جائے نماز پر آہستہ آواز سے پڑھیں۔',
          en: 'Solo worshipers and travelers also recite Takbeerat quietly or gently after obligatory prayers.',
        },
      },
    ],
    researchSources: makeResearchSources('eid ul fitr adha aur takbeerat e tashreeq', 'Eid & Takbeerat Etiquette — Bukhari 956, 971', 'verified'),
    relatedTools: [
      { to: '/features/learn', icon: 'ri-guide-line', label: { ur: 'نمازِ عید گائیڈ کھولیں', en: 'Open Eid Prayer Guide' } },
    ],
    lastVerified: '2026-12-16',
  },
];
