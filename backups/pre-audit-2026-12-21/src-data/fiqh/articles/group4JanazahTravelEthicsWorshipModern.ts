import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';
import { GROUP_4_MORE_ARTICLES } from './group4MoreArticles';

export const GROUP_4_ARTICLES: FiqhArticle[] = [
  // 25. JANAZAH, BURIAL & GRAVE ETIQUETTE
  {
    id: 'janazah-tadfeen-aur-qabristan',
    categoryId: 'janazah-aur-wafat',
    subcategoryId: 'janazah-burial',
    title: {
      ur: 'وفات کے آداب، میت کا غسل، کفن، نمازِ جنازہ، تدفین اور تعزیت',
      en: 'Death Etiquette, Ghusl of Deceased, Kafan, Janazah Prayer, Burial & Condolence',
    },
    shortSubtitle: {
      ur: 'تجہیز و تکفین، میت کا مسنون غسل و کفن، چار تکبیروں والی نمازِ جنازہ، تدفین اور قرض و تعزیت کے احکام',
      en: 'Complete funeral rites: washing and shrouding the deceased, 4-Takbir Janazah, dignified burial & condolence manners',
    },
    briefIntro: {
      ur: 'موت ہر ذی روح کا یقینی انجام اور آخرت کا پہلا مرحلہ ہے۔ اسلام نے وفات کے بعد میت کے ساتھ انتہائی عزت و احترام کے ساتھ پیش آنے، جلد تجہیز و تکفین کرنے، نمازِ جنازہ میں خالص دعاِ مغفرت کرنے، قرضوں کی ادائیگی اور سوگوار خاندان سے تعزیت و غمگساری کرنے کا خوبصورت اور سادہ مسنون نظام عطا فرمایا ہے۔ اس مضمون میں وفات سے لے کر تدفین اور تعزیت تک تمام اہم مسائل شامل ہیں۔',
      en: 'Death is a certainty for every soul and the doorway to the Hereafter. Islam honors the deceased with swift, dignified preparation, a serene prayer of supplication, responsible burial, prompt settlement of debts, and genuine comfort for grieving families. This guide covers every stage from final moments through Ghusl, Kafan, Janazah Salah, burial, and condolences.',
    },
    explanationSections: [
      {
        id: 'janazah-ghusl-kafan',
        heading: {
          ur: 'وفات کے فوراً بعد، میت کا غسل اور کفن کے احکام',
          en: 'Immediate Steps After Death, Ghusl & Shrouding (Kafan)',
        },
        body: {
          ur: 'قریب المرگ شخص کے پاس نرمی سے کلمہ طیبہ کی تلقین کی جائے اور وفات کے بعد آنکھیں بند کر کے جبڑا باندھ دیں اور پورے جسم کو پاک چادر سے ڈھانپ دیں۔ مرد کو بااعتماد نیک مرد اور عورت کو نیک خواتین (یا شوہر/بیوی آپس میں) غسل دیں۔',
          en: 'When death approaches, gently encourage reciting the Shahadah. Once death occurs, close the eyes peacefully, cover the body with a clean sheet, and arrange preparation without unnecessary delay. Men wash male deceased and women wash females (spouses may also wash each other).',
        },
        bullets: [
          {
            ur: 'غسل کا طریقہ: میت کے ستر کو کپڑے سے ڈھانپ کر رکھیں، استنجا کرائیں، وضو کرائیں اور بیری کے پتوں یا صابن ملے پانی سے طاق عدد (۳، ۵ یا ۷ بار) غسل دے کر خوشبو/کافور لگائیں اور خشک کریں۔',
            en: 'Ghusl Method: Keep the Awrah covered throughout, gently cleanse the body, perform Wudu, wash with mild soap/lotus-leaf water an odd number of times (3, 5, or 7), apply light camphor/perfume, and dry gently.',
          },
          {
            ur: 'کفن کی مقدار: مسنون سادہ سفید کپڑا۔ مرد کے لیے تین چادریں (یا لفافہ، قمیص اور ازار) اور عورت کے لیے پانچ کپڑے (اضافی اوڑھنی اور سینہ بند سمیت) کافی اور افضل ہیں۔ قیمتی اور فضول خرچ کفن سے منع کیا گیا ہے۔',
            en: 'Kafan: Clean white modest cloth—typically 3 sheets for men and 5 pieces for women—avoiding expensive extravagance.',
          },
        ],
      },
      {
        id: 'janazah-burial-condolence',
        heading: {
          ur: 'نمازِ جنازہ کا طریقہ، تدفین، قبر اور تعزیت کے آداب',
          en: 'Janazah Prayer Structure, Burial, Graves & Condolences',
        },
        body: {
          ur: 'نمازِ جنازہ فرضِ کفایہ ہے اور اس میں نہ رکوع ہوتا ہے اور نہ سجدہ؛ یہ کھڑے ہو کر چار تکبیروں کے ساتھ ادا کی جاتی ہے۔ تدفین کے بعد سوگوار گھر والوں کے لیے ہمسائے اور رشتہ دار کھانا تیار کر کے بھیجیں، نہ کہ میت والے گھر پر دعوت کا بوجھ ڈالا جائے۔',
          en: 'Salat al-Janazah is a communal obligation (Fard Kifayah) offered standing with four Takbeers, without Ruku or Sajdah. Following burial, neighbors and relatives should send meals to the grieving household rather than expecting the bereaved family to host feasts.',
        },
        bullets: [
          {
            ur: 'جنازے کی ۴ تکبیریں: (۱) پہلی تکبیر کے بعد ثنا و سورۃ الفاتحہ؛ (۲) دوسری کے بعد درودِ ابراہیمی؛ (۳) تیسری کے بعد میت کے لیے مسنون دعاِ مغفرت (بالغ/بچے کے حساب سے)؛ (۴) چوتھی تکبیر کے بعد مختصر دعا اور سلام (ایک طرف یا دونوں طرف، فقہی روایات کے مطابق دونوں جائز)۔',
            en: 'Four Takbeers: (1) Al-Fatihah (with optional opening Thana); (2) Salawat on the Prophet ﷺ; (3) Sincere Dua for forgiveness of the deceased; (4) Brief final Dua and Tasleem.',
          },
          {
            ur: 'قبر کے آداب: میت کو قبلہ رخ لٹایا جائے، لحد یا شق بنائی جائے، اور قبر کو صرف ایک بالشت اونچا رکھا جائے۔ قبر کو پختہ بنانا، اس پر قبہ یا گنبد تعمیر کرنا اور قبروں پر چراغاں یا سجدہ کرنا صحیح احادیث میں منع ہے۔',
            en: 'Grave Standards: Lay the body facing Qibla; raise the earth mound modestly by a handspan. Authentic Hadith forbid plastering, building tombs over graves, or lighting shrines upon them.',
          },
          {
            ur: 'تعزیت کی مدت: تین دن تک تعزیت کرنا مسنون ہے (سوائے مسافر یا دور رہنے والوں کے جو بعد میں ملیں)؛ میت پر بلند آواز سے بین، نوحہ کرنا، گریبان چاک کرنا اور رسومات (قل، دسواں، چالیسواں میں قرض لے کر دعوتیں) سنت سے ثابت نہیں۔',
            en: 'Condolences last up to three days (or upon a traveler’s later arrival). Wailing loudly, tearing clothes, or burdening bereaved families with unprescribed ritual feasts should be avoided.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'قرض کی ادائیگی اور انا للہ پڑھنا', en: 'Say Inna Lillahi & Settle Deceased Debts Immediately' },
        detail: {
          ur: 'وفات کی خبر پر صبر کریں، “إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ” پڑھیں اور میت کے تمام مالی قرض ادا کرنے کا فوری انتظام کریں۔',
          en: 'Respond with patience and Inna lillahi wa inna ilayhi raji’un, and prioritize clearing any financial debts left by the deceased.',
        },
        arabicDuaOrPhrase: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'نمازِ جنازہ میں خلوص سے دعا', en: 'Stand Quietly & Supplicate Sincerely in Janazah' },
        detail: {
          ur: 'جنازے میں طاق صفیں (تین یا زیادہ) بنا کر خلوصِ دل سے میت کے لیے بخشش و رحمت کی دعا مانگیں۔',
          en: 'Form straight odd-numbered rows where possible and supplicate earnestly for Allah’s mercy upon the deceased.',
        },
        arabicDuaOrPhrase: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا',
      },
      {
        stepNumber: 3,
        title: { ur: 'تدفین کے بعد قبر پر استغفار اور تعزیت', en: 'Seek Forgiveness at Burial & Comfort the Family' },
        detail: {
          ur: 'تدفین مکمل ہونے پر نبی ﷺ کی سنت کے مطابق کچھ دیر رک کر میت کے لیے استغفار اور منکر نکیر کے سوالات پر ثابت قدمی کی دعا کریں۔',
          en: 'Upon completing burial, pause briefly per Sunnah to ask Allah to forgive and make the deceased firm, and support the family practically.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        3,
        185,
        'ہر جان کو موت کا ذائقہ چکھنا ہے؛ اور تمہیں تمہارے پورے پورے بدلے قیامت کے دن ہی دیے جائیں گے۔',
        'Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection.',
        {
          ur: 'موت کی حقیقت اور آخرت کی تیاری کا بنیادی قرآنی پیغام۔',
          en: 'Reminds believers of mortality and ultimate accountability.',
        }
      ),
      quranRef(
        21,
        35,
        'ہر نفس کو موت کا مزہ چکھنا ہے اور ہم تمہیں شر اور خیر دونوں کے ذریعے آزمائش میں ڈالتے ہیں اور ہماری ہی طرف تم لوٹائے جاؤ گے۔',
        'Every soul will taste death. And We test you with evil and with good as trial; and to Us you will be returned.',
        {
          ur: 'صبر و شکر کی آزمائش اور اللہ کی طرف واپسی کی یاددہانی۔',
          en: 'Frames both grief and ease as temporary trials before returning to Allah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1253', {
        ur: 'نبی کریم ﷺ کی صاحبزادی سیدہ زینبؓ کی وفات پر خود آپ ﷺ نے غسلِ میت کا مسنون و عملی طریقہ سکھایا۔',
        en: 'Provides the direct prophetic instruction for washing the deceased with gentle care and odd-numbered washes.',
      }),
      hadithRef('bukhari-1325', {
        ur: 'نمازِ جنازہ پڑھنے پر ایک قیراط اور تدفین تک ساتھ رہنے پر دو قیراط (جبلِ احد کے برابر) اجر کی بشارت۔',
        en: 'Highlights the immense reward of attending Janazah prayer and accompanying burial.',
      }),
    ],
    faqs: [
      {
        id: 'jan-q1',
        question: {
          ur: 'کیا قبرستان جا کر فوت شدہ والدین یا مسلمانوں کے لیے دعا اور ایصالِ ثواب کرنا جائز ہے؟',
          en: 'Is visiting graves to make Dua for deceased parents and Muslims permissible?',
        },
        answer: {
          ur: 'جی ہاں! نبی کریم ﷺ نے قبرستان جانے کی اجازت و ترغیب دی کیونکہ اس سے موت یاد آتی ہے۔ قبرستان میں داخل ہوتے وقت مسنون سلام پڑھیں، میت کے لیے دعاِ مغفرت کریں اور ان کے نام پر صدقہ جاریہ یا غریبوں کی مدد کریں (یہ متفقہ ایصالِ ثواب ہے)۔',
          en: 'Yes! Visiting graves reminds us of the Hereafter. Greet the inhabitants of the graves with the prophetic Dua, pray sincerely for their forgiveness, and give ongoing charity on their behalf.',
        },
        reference: 'Sahih Muslim 976',
      },
      {
        id: 'jan-q2',
        question: {
          ur: 'کیا مرحوم کے نام پر چالیسواں، برسی یا ختم کے دن مقرر کر کے دعوت کرنا سنت ہے؟',
          en: 'Are fixed third-day, tenth-day, fortieth-day (Chehlum) or annual death feasts part of the Sunnah?',
        },
        answer: {
          ur: 'تیجا، دسواں، چالیسواں یا برسی کی متعین تاریخوں اور خاص طور پر سوگوار گھرانے پر دعوت کے کھانے کا کوئی ثبوت نبی ﷺ یا صحابہ کرامؓ سے نہیں ملتا۔ ہاں! کسی بھی دن بغیر تاریخ کی قید کے غریبوں کو کھانا کھلا دینا یا صدقہ جاریہ (پانی، مسجد، علم) کا اہتمام کرنا عظیم ایصالِ ثواب ہے۔',
          en: 'Fixing specific days like the 3rd, 10th, or 40th for ceremonial gatherings and burdening the grieving household has no basis in the Sunnah. Giving unscheduled ongoing charity to the poor anytime for their reward is far better.',
        },
        reference: 'Sunan Ibn Majah 1612 / Sahih Consensus',
      },
      {
        id: 'jan-q3',
        question: {
          ur: 'کیا خواتین قبرستان جا سکتی ہیں یا نمازِ جنازہ پڑھ سکتی ہیں؟',
          en: 'Can women pray the Janazah prayer or visit graves?',
        },
        answer: {
          ur: 'خواتین کا گھر یا مسجد میں نمازِ جنازہ پڑھنا بالکل جائز ہے (سیدہ عائشہؓ نے صحابہ کے جنازے میں شرکت فرمائی تھی)۔ قبرستان جانے کے بارے میں اکثر فقہاء نے کبھی کبھار باپردہ جانے اور موت کی یاد کی نیت سے اجازت دی (مگر رونے پیٹنے یا فتنے سے بچتے ہوئے)، جبکہ کچھ فقہاء نے جنازے کے پیچھے قبرستان تک جانے کو خواتین کے لیے مکروہ قرار دیا ہے۔',
          en: 'Women may certainly pray the Janazah prayer (Aisha (RA) prayed Janazah in the Prophet’s Mosque). Regarding visiting graves, scholars differ: many permit occasional, calm, modest visits for reflection while discouraging loud wailing or following the active procession.',
        },
        reference: 'Sahih Muslim 973 / Fiqh Differences',
      },
      {
        id: 'jan-q4',
        question: {
          ur: 'کیا غائبانہ نمازِ جنازہ (جب میت دوسرے ملک یا شہر میں دفن ہو) پڑھی جا سکتی ہے؟',
          en: 'When is Salat al-Janazah in absentia (Ghaibana) valid?',
        },
        answer: {
          ur: 'نبی کریم ﷺ نے شاہِ حبشہ نجاشیؓ کا غائبانہ جنازہ مدینہ میں پڑھایا (بخاری 1333)۔ شافعی و حنبلی علماء عمومی اجازت دیتے ہیں، جبکہ بعض فقہاء صرف اس صورت میں مشروع کہتے ہیں جب وہاں میت کا جنازہ نہ پڑھا گیا ہو یا کوئی خاص علمی/ملی شخصیت ہو۔ ہر حال میں میت کے لیے دعاِ مغفرت ہمیشہ نفع بخش ہے۔',
          en: 'Based on the Prophet ﷺ praying in absentia for An-Najashi (Bukhari 1333), Shafi’i and Hanbali scholars permit it broadly when someone dies afar, while Hanafi jurists restrict it; making abundant Dua anywhere always benefits the deceased.',
        },
        reference: 'Sahih al-Bukhari 1333',
      },
      {
        id: 'jan-q5',
        question: {
          ur: 'پیدائش کے فوراً بعد فوت ہونے والے یا مردہ پیدا ہونے والے بچے کا جنازہ ہوگا؟',
          en: 'Is Janazah prayed for a newborn who dies shortly after birth or a stillborn child?',
        },
        answer: {
          ur: 'اگر بچہ زندہ پیدا ہو (سانس لے یا آواز نکلے) اور پھر فوت ہو تو بالاتفاق اس کا غسل، کفن، نام رکھنا اور نمازِ جنازہ فرض ہے۔ اگر چار ماہ (روح پھونکے جانے) کے بعد مردہ پیدا ہو تو اسے بھی غسل، کفن دے کر عزت سے دفن کیا جائے (بعض فقہاء اس کا جنازہ پڑھنے کو مستحب قرار دیتے ہیں اور اکثر صرف غسل و کفن کے بعد دفن بتاتے ہیں)۔',
          en: 'If a baby shows any sign of life at birth and then passes away, full Ghusl, Kafan, naming, and Janazah prayer are unanimously obligatory. If stillborn after 120 days (when soul is breathed in), wash, shroud, and bury respectfully (with differing views on praying Janazah).',
        },
        reference: 'Sunan at-Tirmidhi 1031 / Classical Fiqh',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'میت کے گھر پر تعزیت کے نام پر جمع ہو کر سوگوار خاندان سے چائے اور کھانوں کا انتظار کرنا۔',
          en: 'Gathering at the bereaved family’s home expecting tea and meals to be served.',
        },
        correction: {
          ur: 'نبی ﷺ کی سنت ہے کہ پڑوسی اور قریبی لوگ تین دن تک میت کے گھر والوں کے لیے کھانا بھیجیں۔',
          en: 'Prophetic Sunnah directs neighbors and relatives to prepare and send food to the grieving family instead.',
        },
        reference: 'Sunan Abi Dawud 3132 (Hasan)',
      },
      {
        mistake: {
          ur: 'قبر پر سنگِ مرمر کے بڑے مینار بنانا، چراغ جلانا یا وہاں جا کر صاحبِ قبر سے مرادیں مانگنا۔',
          en: 'Building ornate marble monuments over graves or praying to the buried person.',
        },
        correction: {
          ur: 'قبر کی سادگی کا تحفظ کریں اور ہر حاجت و دعا صرف اللہ تعالیٰ سے مانگیں۔',
          en: 'Keep graves humble and simple, and ask only Allah for all help and blessings.',
        },
        reference: 'Sahih Muslim 970',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'جنازہ کی عملی تربیت', en: 'Step-by-Step Janazah Guide' },
        body: {
          ur: 'نمازِ جنازہ کی تمام دعائیں عربی متن، ترجمے اور ترتیب کے ساتھ دیکھنے کے لیے آپ النور کے سیکھنے والے حصے سے بھی مدد لے سکتے ہیں۔',
          en: 'You can review the step-by-step Janazah prayer supplications and posture flow inside Al Noor’s Visual Learn Guide.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Janazah ke masail qabristan tadfeen',
      'Janazah Prayer, Burial & Grave Etiquette — Research Lectures',
      'verified'
    ),
    relatedTools: [
      {
        to: '/features/learn',
        icon: 'ri-book-2-line',
        label: { ur: 'نماز و جنازہ گائیڈ کھولیں', en: 'Open Salah & Janazah Guide' },
      },
    ],
    lastVerified: '2026-12-15',
  },

  // 26. SAFAR & TRAVELER RULINGS
  {
    id: 'safar-qasr-aur-beemar-ki-namaz',
    categoryId: 'safar-aur-musafir',
    subcategoryId: 'travel-prayer-fasting',
    title: {
      ur: 'سفر میں قصر و جمع نماز، روزہ، ٹرین و ہوائی جہاز میں نماز اور قبلہ',
      en: 'Travel Prayer (Qasr & Combining), Travel Fasting, Transport Salah & Qibla',
    },
    shortSubtitle: {
      ur: 'سفر کی مسافت، چار رکعت والی نماز دو پڑھنا، دو نمازیں اکٹھی کرنا، دورانِ سفر روزہ اور سواری پر نماز',
      en: 'Travel distance threshold, shortening 4-rakat prayers, combining prayers, travel fasting & praying on planes/trains',
    },
    briefIntro: {
      ur: 'دینِ اسلام آسانی اور رحمت کا دین ہے۔ سفر اور بیماری کے ایام میں اللہ تعالیٰ نے عبادات میں خصوصی رخصتیں عطا فرمائی ہیں، جنہیں رسول اللہ ﷺ نے “اللہ کا صدقہ” قرار دیا۔ اس مضمون میں مسافر کے لیے قصر نماز، جمع بین الصلاتین، سفر میں روزہ رکھنے یا چھوڑنے کی رخصت، اور ٹرین، بس یا ہوائی جہاز میں قبلہ رخ ہو کر نماز پڑھنے کے واضح عملی احکام بیان کیے گئے ہیں۔',
      en: 'Islam is built on ease and mercy. During travel and illness, Allah grants precious concessions in prayer and fasting that the Prophet ﷺ described as “charity from Allah—so accept His charity.” This guide explains travel distance thresholds, Qasr (shortening prayers), combining prayers (Jam’u), travel fasting options, and praying accurately aboard cars, trains, or airplanes.',
    },
    explanationSections: [
      {
        id: 'qasr-and-combining',
        heading: {
          ur: 'سفر میں قصر نماز اور دو نمازیں جمع کرنے کے احکام',
          en: 'Shortening Prayers (Qasr) & Combining Prayers in Travel',
        },
        body: {
          ur: 'جب کوئی مسلمان اپنے شہر کی آبادی کی حدود سے شرعی سفر (جمہور فقہاء کے نزدیک تقریباً 78 تا 85 کلومیٹر) کی نیت سے نکلے تو وہ چار رکعت والی فرض نمازیں (ظہر، عصر اور عشاء) دو دو رکعت (قصر) ادا کرے گا۔ فجر (۲ رکعت) اور مغرب (۳ رکعت) پوری ہی رہتی ہیں۔',
          en: 'Once leaving your city limits on a journey exceeding roughly 78–85 km (classical 4-burud distance), 4-rakat obligatory prayers (Zuhr, Asr, Isha) are shortened to 2 rakats (Qasr). Fajr remains 2 rakats and Maghrib remains 3 rakats.',
        },
        bullets: [
          {
            ur: 'قصر کی مدت (کتنے دن قیام پر قصر جاری رہے؟): فقہِ حنفی میں اگر ۱۵ دن یا اس سے زائد ایک جگہ ٹھہرنے کی پختہ نیت ہو تو مقیم بن کر پوری نماز پڑھے گا، اور ۱۵ دن سے کم میں قصر؛ شافعی/حنبلی میں ۴ دن سے زیادہ ٹھہرنے پر پوری نماز؛ جبکہ صحیح بخاری (1080) میں نبی ﷺ کا ۱۹ دن تک تذبذب یا مختصر قیام میں قصر کرنا منقول ہے۔',
            en: 'Duration Thresholds (Ikhtilaf): Hanafi fiqh treats a firm intention to stay 15+ days as resident; Shafi’i/Hanbali treat 4+ full days as resident (excluding arrival/departure days). If staying less or unsure when departing, continue Qasr (Bukhari 1080).',
          },
          {
            ur: 'دو نمازیں جمع کرنا (جمع تقدیم یا تاخیر): جمہور ائمہ (شافعی، مالکی، حنبلی) کے نزدیک دورانِ سفر ظہر و عصر کو کسی ایک کے وقت میں اور مغرب و عشاء کو کسی ایک کے وقت میں جمع کرنا سنت سے ثابت ہے۔ فقہِ حنفی میں جمعِ صوری (پہلی نماز آخری وقت میں اور دوسری اس کے اول وقت میں) کی ترغیب دی جاتی ہے، تاہم شدید مشقت میں جمہور کی رخصت معروف ہے۔',
            en: 'Combining Prayers (Jam’u): Majority jurists permit joining Zuhr+Asr or Maghrib+Isha together during active travel (either at the earlier or later time). Hanafis prefer “apparent joining” (end of first time, start of second) unless real hardship arises.',
          },
          {
            ur: 'مقیم امام کے پیچھے مسافر کی نماز: اگر مسافر کسی مقامی مسجد میں مقیم امام کے پیچھے اقتداء کرے تو وہ امام کی پیروی میں پوری چار رکعت پڑھے گا (صحیح مسلم 688)۔',
            en: 'Praying Behind a Resident Imam: A traveler praying behind a local resident Imam completes all 4 rakats following the Imam.',
          },
        ],
      },
      {
        id: 'transport-illness-prayer-fasting',
        heading: {
          ur: 'ہوائی جہاز، ٹرین اور بیماری میں نماز، اور سفر کا روزہ',
          en: 'Praying on Airplanes/Trains, During Illness & Travel Fasting',
        },
        body: {
          ur: 'کوئی بھی مسلمان—چاہے سفر میں ہو یا شدید بیمار—ہوش و حواس باقی رہنے تک نماز معاف نہیں ہوتی؛ البتہ اللہ نے کیفیت میں انتہائی آسانی عطا فرمائی ہے۔ اگر جہاز یا ٹرین میں کھڑے ہو کر قبلہ رخ نماز کی جگہ میسر ہو تو فرض نماز کھڑے ہو کر پڑھیں؛ اگر نشست سے اٹھنا ممکن نہ ہو تو بیٹھ کر اشارے سے پڑھیں۔',
          en: 'Prayer is never suspended while conscious, regardless of travel or sickness, because Islam adapts posture to ability. Whenever safe standing space facing Qibla exists (on a train or large aircraft), stand for Fard Salah; if impossible due to turbulence or narrow seats, pray seated with head gestures.',
        },
        bullets: [
          {
            ur: 'ہوائی جہاز میں قبلہ رخ: فلائٹ کے وقت النور قبلہ کمپاس یا فلائٹ اسکرین کے مطابق مکہ مکرمہ کی سمت متعین کر کے نماز شروع کریں، اور دورانِ پرواز سمت بدل جائے تو ممکن ہو تو رخ موڑ لیں۔',
            en: 'Qibla on Flights: Check the heading to Makkah via flight map or compass before starting and face roughly toward Qibla as closely as space permits.',
          },
          {
            ur: 'بیمار کی نماز (صحیح بخاری 1117): کھڑے ہو کر پڑھیں؛ طاقت نہ ہو تو بیٹھ کر؛ اس کی بھی طاقت نہ ہو تو کروٹ پر لیٹ کر اشارے سے ادا کریں۔',
            en: 'Illness Prayer (Bukhari 1117): Pray standing; if unable, seated; if unable, lying on your side using nods/gestures for Ruku and Sajdah.',
          },
          {
            ur: 'سفر میں روزہ: اگر روزہ رکھنے سے غیر معمولی مشقت نہ ہو تو رکھنا بہتر ہے؛ اگر تکلیف یا کمزوری ہو تو روزہ چھوڑ کر بعد میں قضا کر لینا مسنون رخصت ہے (صحیح بخاری 1943)۔',
            en: 'Travel Fasting: Fasting is good if comfortable; breaking the fast during travel and making it up later is fully permitted without guilt when challenging.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سفر کی دعا پڑھ کر روانہ ہوں', en: 'Recite the Prophetic Travel Dua' },
        detail: {
          ur: 'سواری پر بیٹھ کر تین بار اللہ اکبر اور قرآن کی مسنون دعائے سفر پڑھیں۔',
          en: 'Say Allahu Akbar three times upon boarding transport and recite the Quranic travel supplication.',
        },
        arabicDuaOrPhrase: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'سننِ موکدہ اور قصر کی ترتیب سمجھیں', en: 'Focus on Obligatory Qasr & Witr' },
        detail: {
          ur: 'سفر میں فرض نمازیں قصر (۲ رکعت) اور وتر و فجر کی دو سنتیں ادا کی جاتی ہیں؛ عام نوافل سواری پر بیٹھے بیٹھے قبلہ رخ کی قید کے بغیر بھی پڑھے جا سکتے ہیں۔',
          en: 'Shorten 4-rakat Fard prayers to 2; keep Fajr Sunnah and Witr. Voluntary Nafl prayers may be prayed seated in a car or plane.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'ایئرپورٹ/فلائٹ میں وقت سے پہلے تیاری', en: 'Plan Prayer Times Around Flight Schedules' },
        detail: {
          ur: 'طویل پرواز سے پہلے ایئرپورٹ پر ممکن ہو تو ظہر/عصر یا مغرب/عشاء کی نماز پڑھ کر سوار ہوں یا طیارے میں صحیح وقت چیک کر کے ادا کریں۔',
          en: 'When possible before boarding long flights, pray at the airport prayer room or track destination/solar twilight timings carefully in flight.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        101,
        'اور جب تم زمین میں سفر کرو تو تم پر کوئی گناہ نہیں کہ تم نماز میں قصر کر لو۔',
        'And when you travel throughout the land, there is no blame upon you for shortening the prayer.',
        {
          ur: 'سفر میں نماز قصر کرنے کی واضح قرآنی اجازت و رخصت۔',
          en: 'Direct Quranic foundation for shortening prayers during travel.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-qasr-safar', {
        ur: 'امن کے زمانے میں بھی سفر کی قصر نماز اللہ کا خاص صدقہ اور مستقل سنت قرار دی گئی ہے۔',
        en: 'Clarifies that Qasr in travel applies even during safe journeys as an enduring gift of mercy from Allah.',
      }),
      hadithRef('bukhari-1080', {
        ur: 'مکہ مکرمہ میں ۱۹ دن قیام کے دوران نبی کریم ﷺ کا قصر نماز پڑھنا—جو عارضی قیام کی حدود کو واضح کرتا ہے۔',
        en: 'Documents the Prophet ﷺ shortening prayers during a temporary 19-day stay.',
      }),
      hadithRef('bukhari-1117', {
        ur: 'بیماری کی حالت میں کھڑے ہونے، بیٹھنے یا لیٹ کر نماز ادا کرنے کا جامع نبوی ضابطہ۔',
        en: 'Establishes the flexible hierarchy of standing, sitting, or lying down for ill worshippers.',
      }),
    ],
    faqs: [
      {
        id: 'safar-q1',
        question: {
          ur: 'آج کل ہوائی جہاز یا موٹروے پر ایک گھنٹے میں 100 کلومیٹر سفر طے ہو جاتا ہے؛ کیا پھر بھی قصر ہوگا؟',
          en: 'Modern cars and planes cover 85+ km comfortably in an hour—does Qasr still apply?',
        },
        answer: {
          ur: 'جی ہاں! جمہور فقہاء کے نزدیک شریعت نے سفر کی رخصت مسافتِ سفر (تقریباً 78–85 کلومیٹر اپنے شہر کی آبادی سے باہر) کے ساتھ جوڑی ہے، آرام یا سواری کی نوعیت کے ساتھ نہیں؛ لہٰذا تیز رفتار گاڑی یا جہاز میں بھی شرعی مسافت کا مسافر قصر کرے گا۔',
          en: 'Yes. The Sharia links travel concessions to the journey itself (leaving your city toward a destination ~80+ km away), not physical exhaustion, so Qasr applies equally in modern cars and jets.',
        },
        reference: 'Sahih Muslim 686 / Fiqh Consensus',
      },
      {
        id: 'safar-q2',
        question: {
          ur: 'اگر میں اپنے گھر سے روزانہ ملازمت کے لیے دوسرے شہر (80 کلومیٹر دور) جاؤں اور شام کو واپس آؤں تو کیا قصر کروں گا؟',
          en: 'If I commute 80 km daily to work and return home every evening, should I pray Qasr?',
        },
        answer: {
          ur: 'جب آپ اپنے شہر کی آبادی کی حدود سے نکل کر ۸۰ کلومیٹر دور جائیں تو راستے اور جائے ملازمت (جب تک وہاں ۴/۱۵ دن مستقل قیام نہ ہو) میں آپ مسافر شمار ہو کر قصر پڑھ سکتے ہیں، اور اپنے گھر لوٹتے ہی مقیم بن کر پوری نماز پڑھیں گے۔',
          en: 'Once crossing outside your home city boundaries toward a 80+ km workplace (without intending multi-day residence there), you count as a traveler until returning within your home city borders.',
        },
        reference: 'Fiqh of Commuting Travel',
      },
      {
        id: 'safar-q3',
        question: {
          ur: 'سفر میں جمع بین الصلاتین (ظہر عصر یا مغرب عشاء اکٹھی پڑھنا) کیسے کیا جاتا ہے؟',
          en: 'How exactly are two prayers combined during travel?',
        },
        answer: {
          ur: 'یا تو ظہر کے وقت میں دو رکعت فرض ظہر پڑھ کر فوراً اقامت/نیت سے دو رکعت فرض عصر پڑھ لیں (جمع تقدیم)، یا ظہر کو عصر کے وقت تک مؤخر کر کے دونوں دو دو رکعت اکٹھی پڑھ لیں (جمع تاخیر)۔ اسی طرح مغرب (۳ رکعت) اور عشاء (۲ رکعت) کو اکٹھا ادا کیا جا سکتا ہے۔ فجر کسی نماز کے ساتھ جمع نہیں ہوتی۔',
          en: 'Pray 2 rakats Zuhr followed immediately by 2 rakats Asr either during Zuhr time (Jam Taqdim) or during Asr time (Jam Ta’khir). Similarly join 3 rakats Maghrib + 2 rakats Isha. Fajr is never combined with another prayer.',
        },
        reference: 'Sahih al-Bukhari 1107 / Sahih Muslim 704',
      },
      {
        id: 'safar-q4',
        question: {
          ur: 'اگر جہاز میں وضو یا کھڑے ہونے کی گنجائش نہ ہو اور فلائٹ 12 گھنٹے کی ہو تو نماز کیسے پڑھیں؟',
          en: 'What if standing or making Wudu is impossible during a 12-hour flight?',
        },
        answer: {
          ur: 'اگر مسح والی جرابیں وضو کے ساتھ پہنی ہوں تو صرف پانی کے گیلے ہاتھ سے مسح کافی ہے یا ٹشو سے صفائی و واش روم میں مختصر وضو ہو سکتا ہے؛ بالکل پانی نہ ملے یا شدید خطرہ ہو تو تیمم کریں۔ اگر سیٹ بیلٹ علامت آن ہو یا راستہ بالکل بند ہو تو سیٹ پر بیٹھے بیٹھے قبلہ رخ کی ممکنہ کوشش کے ساتھ وقت کے اندر نماز ضرور ادا کریں، نماز ہرگز قضا نہ کریں۔',
          en: 'Wear thick socks over Wudu beforehand so you can easily wipe over them, or use minimal water carefully in the lavatory. If standing space is unavailable or seatbelts are locked, pray seated inside the prayer time rather than delaying past the time.',
        },
        reference: 'Qur’an 2:286 & 64:16',
      },
      {
        id: 'safar-q5',
        question: {
          ur: 'سفر کی قضا نماز گھر آ کر دو رکعت پڑھی جائے گی یا چار؟',
          en: 'If a travel prayer was missed during a journey, is it made up at home as 2 rakats or 4?',
        },
        answer: {
          ur: 'اس میں فقہی اختلاف ہے: حنفی اور مالکی فقہاء کے نزدیک سفر میں فرض ہونے والی نماز گھر آ کر بھی قصر (۲ رکعت) ہی قضا کی جائے گی کیونکہ وقت کے اندر آپ پر ۲ ہی فرض ہوئی تھیں؛ جبکہ شافعی و حنبلی فقہاء کے نزدیک چونکہ اب آپ مقیم ہیں اس لیے قضا ۴ رکعت پڑھی جائے گی۔',
          en: 'Hanafi and Maliki jurists rule it is made up as 2 rakats (matching the obligation when it became due), whereas Shafi’i and Hanbali jurists require making it up as 4 rakats once back home as a resident.',
        },
        reference: 'Classical Fiqh Ikhtilaf on Qaza',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'سفر میں نماز قصر کے بجائے پورا سفر نکلنے تک تمام نمازیں جان بوجھ کر چھوڑ دینا۔',
          en: 'Deliberately skipping prayers altogether during flights or road trips.',
        },
        correction: {
          ur: 'سفر یا ٹریفک میں نماز قضا کرنے کی کوئی اجازت نہیں؛ وقت کے اندر رک کر یا سواری میں اشارے/ممکنہ ہیئت سے ادا کریں۔',
          en: 'Never let a prayer window expire on a trip—pull over safely or pray seated/shortened within its time.',
        },
        reference: 'Qur’an 4:103',
      },
      {
        mistake: {
          ur: 'مقیم امام کے پیچھے سفر کی نیت سے دو رکعت پر سلام پھیر کر الگ ہو جانا۔',
          en: 'Ending prayer after 2 rakats when praying behind a resident Imam.',
        },
        correction: {
          ur: 'جب مقیم امام کے پیچھے جماعت میں شامل ہوں تو چار رکعت مکمل کرنا فرض ہے (صحیح مسلم)۔',
          en: 'A traveler joining a resident congregation must complete all 4 rakats following the Imam.',
        },
        reference: 'Sahih Muslim 688',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'مدتِ قیامِ سفر میں فقہی تنوع', en: 'Stay Duration Variations Across Schools' },
        body: {
          ur: 'حنفی فقہ ۱۵ دن، جبکہ جمہور (مالکی، شافعی، حنبلی) ۴ دن کے قیام کی نیت کو مقیم ہونے کی حد قرار دیتے ہیں۔ اپنے متبع فقہی مسلک کے مطابق عمل کریں اور الجھن سے بچیں۔',
          en: 'Because stay limits vary (15 days Hanafi vs 4 days Shafi’i/Maliki/Hanbali), apply one recognized methodology consistently during your trip.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Safar mein qasr namaz ke masail',
      'Traveler Prayer (Qasr & Combining) — Verified Fiqh',
      'verified'
    ),
    relatedTools: [
      {
        to: '/tools/qibla',
        icon: 'ri-compass-3-line',
        label: { ur: 'لائیو قبلہ کمپاس کھولیں', en: 'Open Live Qibla Compass' },
      },
      {
        to: '/tools/prayer',
        icon: 'ri-time-line',
        label: { ur: 'اوقاتِ نماز چیک کریں', en: 'Check Prayer Timings' },
      },
    ],
    lastVerified: '2026-12-15',
  },

  // 27. ETHICS & SOCIAL RIGHTS
  {
    id: 'gheebat-bohtan-aur-huqooq-ul-ibad',
    categoryId: 'akhlaq-muashrati-masail',
    subcategoryId: 'tongue-heart-ethics',
    title: {
      ur: 'جھوٹ، غیبت، بہتان، چغلی، حسد، غصہ، امانت اور حقوق العباد کے مسائل',
      en: 'Truthfulness, Avoiding Gheebat, Slander, Envy, Anger & Fulfilling Human Rights',
    },
    shortSubtitle: {
      ur: 'زبان کی حفاظت، مذاق میں جھوٹ سے بچاؤ، تکبر و حسد کا علاج، معافی، ایفائے عہد اور پڑوسیوں کے حقوق',
      en: 'Protecting speech from backbiting and false rumors, purifying envy/pride, keeping trusts & honoring neighbors',
    },
    briefIntro: {
      ur: 'اسلام میں نماز اور روزے کے ساتھ ساتھ حسنِ اخلاق اور حقوق العباد کی ادائیگی ایمان کے کامل ہونے کا معیار ہے۔ نبی اکرم ﷺ نے “مفلس” اس شخص کو قرار دیا جو عبادات کا پہاڑ لے کر آئے مگر اس نے کسی کو گالی دی، کسی پر بہتان لگایا یا کسی کا مال کھایا ہو۔ اس مضمون میں زبان و دل کی تمام بڑی آفات (جھوٹ، غیبت، چغلی، بہتان، حسد، تکبر، غصہ) اور معاشرتی ذمہ داریوں کی مفصل اصلاح پیش کی گئی ہے۔',
      en: 'In Islam, worship is inseparable from ethical character and fulfilling people’s rights (Huquq al-Ibad). The Prophet ﷺ warned of the “spiritually bankrupt” person who arrives on Judgment Day with prayers and fasts yet loses them due to slander, backbiting, or harming others. This guide addresses guarding the tongue, curing diseases of the heart, and upholding community trusts.',
    },
    explanationSections: [
      {
        id: 'backbiting-slander-lies',
        heading: {
          ur: 'غیبت، بہتان، چغلی اور جھوٹ کا فرق اور ان کے نقصانات',
          en: 'Distinguishing Gheebat, Slander, Tale-Bearing & Lying',
        },
        body: {
          ur: 'لوگ اکثر غیبت کو ہلکا سمجھ کر یہ عذر پیش کرتے ہیں کہ “ہم جو کہہ رہے ہیں وہ تو سچ ہے!” حالانکہ صحیح مسلم کی حدیث کے مطابق سچ مگر پیٹھ پیچھے کسی کی ایسی برائی بیان کرنا جسے وہ ناپسند کرے، یہی “غیبت” ہے، جسے قرآن نے اپنے مردہ بھائی کا گوشت کھانے کے برابر قرار دیا۔ اور اگر وہ بات جھوٹی ہو تو وہ اس سے بھی بڑا گناہ یعنی “بہتان” ہے۔',
          en: 'Many justify backbiting by saying, “I am only speaking the truth!” Yet Sahih Muslim 6593 clarifies that mentioning something true about an absent brother that he dislikes IS backbiting—likened by Qur’an 49:12 to eating the flesh of one’s dead brother. If it is false, it becomes the even graver crime of slander (Buhtan).',
        },
        bullets: [
          {
            ur: 'چغلی (نميمه): دو لوگوں، میاں بیوی یا رشتہ داروں کے درمیان لڑائی کرانے کے لیے ادھر کی بات ادھر لگانا؛ حدیث میں چغل خور کو جنت سے محرومی کی سخت وعید سنائی گئی ہے۔',
            en: 'Tale-Bearing (Namimah): Carrying remarks between people to stir hostility; authentic Hadith warn the tale-bearer will not enter Paradise.',
          },
          {
            ur: 'مذاق میں جھوٹ یا افواہ پھیلانا: محض لوگوں کو ہنسانے کے لیے جھوٹ بولنا اور سوشل میڈیا پر بغیر تصدیق کوئی الزام آگے بڑھانا سخت حرام ہے۔',
            en: 'Joking Lies & Rumors: Fabricating falsehoods even to make others laugh, or forwarding unverified accusations, is strictly prohibited.',
          },
          {
            ur: 'جائز استثناء (جب ذکر ضروری ہو): صرف چند شرعی ضرورتوں میں برائی بیان کرنا غیبت نہیں ہوتا: (۱) مظلوم کا قاضی یا ذمہ دار کے سامنے شکایت کرنا، (۲) اصلاح یا فتویٰ پوچھنے کے لیے صورتِ حال بتانا، (۳) دھوکے یا نکاح/شراکت کے مشورے میں امانتداری سے عیب بتانا، یا (۴) کھلے عام فاسق شخص کے شر سے لوگوں کو خبردار کرنا۔',
            en: 'Permitted Exceptions (Not Backbiting): Reporting injustice to an authority for relief, seeking legal advice/fatwa truthfully, warning a sincere inquirer about harm in marriage/business contracts, and alerting people against open deceit.',
          },
        ],
      },
      {
        id: 'heart-diseases-social-rights',
        heading: {
          ur: 'حسد، تکبر، غصہ کا علاج اور امانت و پڑوسیوں کے حقوق',
          en: 'Curing Envy, Pride & Anger; Trusts & Neighbor Rights',
        },
        body: {
          ur: 'تکبر یعنی حق کا انکار کرنا اور دوسروں کو حقیر جاننا انسان کو جنت سے محروم کر دیتا ہے۔ اسی طرح حسد نیکیوں کو کھا جاتا ہے اور بے قابو غصہ گھر و معاشرہ اجاڑ دیتا ہے۔ اسلام امانت کی حفاظت، وعدہ پورا کرنے، پڑوسی کی خبرگیری اور معاف کر دینے والے دل کی تربیت کرتا ہے۔',
          en: 'Arrogance—defined by the Prophet ﷺ as rejecting truth and looking down on people—bars a soul from Paradise. Envy consumes good deeds and uncontrollable rage ruins homes. Islam nurtures humility, fulfilling trusts, keeping promises, caring for neighbors, and pardoning generously.',
        },
        bullets: [
          {
            ur: 'غصہ پر قابو کا نبوی علاج: اعوذ باللہ من الشیطان الرجیم پڑھیں، خاموش ہو جائیں، کھڑے ہوں تو بیٹھ جائیں یا لیٹ جائیں اور ٹھنڈے پانی سے وضو کر لیں۔',
            en: 'Prophetic Cure for Anger: Seek refuge in Allah, stay silent, sit down (or lie down if already seated), and perform cool Wudu.',
          },
          {
            ur: 'راستے اور پڑوسی کے حقوق: کچرا نہ پھینکنا، اونچی آواز یا پارکنگ سے ہمسائے کو تکلیف نہ دینا اور ان کے دکھ سکھ میں شریک رہنا ایمان کی علامت ہے۔',
            en: 'Neighbor & Public Rights: Ensuring safety from noise, trash, blocked access, or harm is a direct test of genuine faith.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'مجلس میں غیبت روکیں یا موضوع بدلیں', en: 'Stop Backbiting Politely in Conversations' },
        detail: {
          ur: 'جب کہیں کسی غیر موجود شخص کی برائی شروع ہو تو اپنے مسلمان بھائی کی عزت کا دفاع کریں یا عزت سے گفتگو کا رخ خیر کی طرف موڑ دیں۔',
          en: 'When someone begins speaking ill of an absent person, gently defend their honor or redirect the conversation constructively.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'دوسروں کی نعمت پر ماشاء اللہ کہیں', en: 'Say MashaAllah to Guard Against Envy' },
        detail: {
          ur: 'کسی کی کامیابی یا خوشحالی دیکھ کر حسد کے بجائے “بَارَكَ اللَّهُ لَهُ” (برکت کی دعا) دیں؛ اس سے دل حسد سے پاک رہتا ہے۔',
          en: 'Whenever seeing another’s blessing, pray “BarakAllahu lahu” sincerely; wishing good for others cures hidden envy.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'غیبت و حق تلفی کی تلافی', en: 'Make Amends for Past Wrongs' },
        detail: {
          ur: 'اگر کسی کا مال یا عزت خراب کی ہو تو اس سے معافی مانگیں؛ اور اگر غیبت کی خبر اسے نہ ہو تو اس کے لیے کثرت سے دعاِ مغفرت اور لوگوں کے سامنے اس کی تعریف کر کے تلافی کریں۔',
          en: 'Restore usurped property and seek pardon; for unnoticed backbiting, pray abundantly for the person and speak well of them where you previously spoke ill.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        49,
        11,
        'اے ایمان والو! نہ مرد دوسرے مردوں کا مذاق اڑائیں۔۔۔ اور نہ عورتیں دوسری عورتوں کا، اور نہ آپس میں طعنہ زنی کرو اور نہ ایک دوسرے کو برے القاب سے پکارو۔',
        'O you who have believed, let not a people ridicule [another] people... And do not insult one another and do not call each other by [offensive] nicknames.',
        {
          ur: 'تمسخر، طعنہ زنی اور برے ناموں سے پکارنے کی صریح قرآنی ممانعت۔',
          en: 'Prohibits mocking, insulting, and derogatory name-calling in Muslim society.',
        }
      ),
      quranRef(
        49,
        12,
        'اے ایمان والو! بہت گمان کرنے سے بچو کیونکہ بعض گمان گناہ ہوتے ہیں، اور تجسس نہ کرو اور نہ تم میں سے کوئی کسی کی غیبت کرے؛ کیا تم میں سے کوئی پسند کرے گا کہ اپنے مردہ بھائی کا گوشت کھائے؟',
        'O you who have believed, avoid much [negative] assumption. Indeed, some assumption is sin. And do not spy or backbite each other. Would one of you like to eat the flesh of his brother when dead?',
        {
          ur: 'بدگمانی، ٹوہ لگانے اور غیبت کی قباحت کو بیان کرنے والی مشہور آیت۔',
          en: 'Forbids unfounded suspicion, spying, and backbiting with a vivid spiritual warning.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-gheebat', {
        ur: 'غیبت اور بہتان کی رسول اللہ ﷺ کی عطا کردہ سب سے واضح اور فیصلہ کن تعریف۔',
        en: 'Defines backbiting versus slander clearly so no Muslim minimizes speaking behind others’ backs.',
      }),
      hadithRef('muslim-muslim-rights', {
        ur: 'حسد، بغض، دھوکہ دہی اور رشتہ توڑنے سے ممانعت اور آپس میں بھائی چارے کا نبوی منشور۔',
        en: 'Forbids envy, hatred, deceit, and turning away from one another while affirming brotherhood.',
      }),
      hadithRef('bukhari-6056', {
        ur: 'چغل خور (قتات) کے جنت میں داخل نہ ہونے کی سخت تنبیہ تاکہ لوگ فساد پھیلانے سے باز رہیں۔',
        en: 'Warns strongly against spreading divisive remarks (Qattat/Namimah) among people.',
      }),
    ],
    faqs: [
      {
        id: 'eth-q1',
        question: {
          ur: 'اگر میں اپنے دل میں کسی کی برائی کا خیال محسوس کروں تو کیا اس پر بھی گناہ ہوگا؟',
          en: 'Is a fleeting negative thought or involuntary envy inside the heart sinful?',
        },
        answer: {
          ur: 'صحیح بخاری و مسلم کے مطابق جب تک وسوسہ یا برا خیال صرف دل میں آئے اور بندہ اس پر زبان یا عمل سے کوئی قدم نہ اٹھائے یا اس پر جم نہ جائے، اللہ تعالیٰ اسے معاف فرماتے ہیں۔ البتہ اس کے لیے دعا کر کے اسے دل سے نکال دینا ایمان کی علامت ہے۔',
          en: 'Authentic Hadith reassure us that passing involuntary thoughts are forgiven as long as we neither indulge them willingly nor act/speak upon them; counter them with good Dua.',
        },
        reference: 'Sahih al-Bukhari 5269 / Muslim 127',
      },
      {
        id: 'eth-q2',
        question: {
          ur: 'اگر کسی کی غیبت کی ہو تو کیا جا کر اسے بتانا ضروری ہے کہ میں نے تمہاری غیبت کی تھی؟',
          en: 'If I backbited someone unaware of it, must I tell them directly to seek forgiveness?',
        },
        answer: {
          ur: 'اگر اسے علم ہو چکا ہو تو سیدھا معافی مانگنا ضروری ہے۔ لیکن اگر اسے خبر نہ ہو اور بتانے سے الٹا دل رنجیدہ ہونے یا نیا فساد کھڑا ہونے کا خطرہ ہو تو محققین علماء (مثلاً امام نوویؒ و ابن القیمؒ) کے نزدیک بتانے کے بجائے اس کے حق میں کثرت سے دعاِ مغفرت کریں اور انہی مجالس میں اس کی خوبیاں بیان کریں جہاں برائی کی تھی۔',
          en: 'If they know of your insult, apologize directly. If they are completely unaware and confessing might ignite fresh anger or hurt, several major scholars recommend sincerely repenting, praying repeatedly for their forgiveness, and praising them well before those listeners.',
        },
        reference: 'Al-Adhkar / Zad al-Ma’ad',
      },
      {
        id: 'eth-q3',
        question: {
          ur: 'کیا کسی ظالم یا دھوکہ باز تاجر کے بارے میں لوگوں کو خبردار کرنا بھی غیبت ہے؟',
          en: 'Is warning someone about a dishonest vendor or abusive person considered backbiting?',
        },
        answer: {
          ur: 'نہیں! جب کوئی رشتہ طے کرنے یا کاروباری شراکت کے لیے آپ سے مخلصانہ مشورہ مانگے، یا کوئی عام لوگوں کے ساتھ کھلا دھوکہ کر رہا ہو، تو صرف سچی اور ضرورت بھر بات بتانا امانت اور خیر خواہی ہے، غیبت نہیں (صحیح مسلم 2180 — فاطمہ بنت قیسؓ کا مشورہ)۔',
          en: 'No. Offering honest, objective warning when consulted for marriage, business partnership, or protecting people from genuine harm is sincere counsel (Nasihah), not backbiting.',
        },
        reference: 'Sahih Muslim 1480',
      },
      {
        id: 'eth-q4',
        question: {
          ur: 'گالی دینے یا غصے میں بددعا دینے کا کیا کفارہ ہے؟',
          en: 'What should a Muslim do after losing their temper and cursing or insulting someone?',
        },
        answer: {
          ur: 'فوراً استغفار کریں اور جس کی دل آزاری ہوئی ہو اس سے عاجزی کے ساتھ معذرت کر لیں؛ کیونکہ غصے میں مومن کو گالی دینا فسق ہے اور مومن طعنہ زن یا لعنت کرنے والا نہیں ہوتا۔',
          en: 'Immediately ask Allah’s forgiveness and humbly apologize to the person you hurt; insulting a believer is grave wrongdoing.',
        },
        reference: 'Sahih al-Bukhari 48',
      },
      {
        id: 'eth-q5',
        question: {
          ur: 'وعدہ خلافی کے بارے میں شرعی حکم کیا ہے؟',
          en: 'How serious is breaking promises or being late without valid excuse?',
        },
        answer: {
          ur: 'صحیح بخاری (33) میں وعدہ خلافی، بات میں جھوٹ اور امانت میں خیانت کو نفاق کی علامت قرار دیا گیا ہے۔ اگر واقعی کوئی مجبوری آ جائے تو وقت سے پہلے عذر پیش کر کے اطلاع دینا ضروری ہے۔',
          en: 'Sahih al-Bukhari 33 lists breaking promises, lying, and betraying trust among traits of hypocrisy. If an unavoidable emergency occurs, inform the other party honestly beforehand.',
        },
        reference: 'Sahih al-Bukhari 33',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'کسی کی برائی بیان کرتے وقت “اللہ معاف کرے، میں غیبت نہیں کر رہا مگر فلاں ایسا ہے” کہہ کر غیبت کرتے رہنا۔',
          en: 'Prefacing backbiting with “I don’t mean to backbite, Allah forgive me, but…” and continuing.',
        },
        correction: {
          ur: 'زبان سے معذرت کہنے سے غیبت حلال نہیں ہو جاتی؛ جملہ روک لینا ہی اصل تقویٰ ہے۔',
          en: 'Disclaimers never make backbiting permissible; stop speaking the remark immediately.',
        },
        reference: 'Qur’an 49:12',
      },
      {
        mistake: {
          ur: 'صرف مسجد کی نمازوں اور تسبیح پر بھروسہ کر کے ملازمین، بہن بھائیوں یا پڑوسیوں کے حقوق دبا لینا۔',
          en: 'Relying on extra prayers and rituals while neglecting family, worker, or neighbor rights.',
        },
        correction: {
          ur: 'قیامت کے دن حقوق العباد بغیر معافی یا بدلے کے معاف نہیں ہوتے؛ عبادت کے ساتھ اخلاق کی درستی لازم ہے۔',
          en: 'Human rights usurped remain unsettled until forgiven by the wronged party or compensated in the Hereafter.',
        },
        reference: 'Sahih Muslim 2581 (Hadith al-Muflis)',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'نبی ﷺ کی زبان و شرمگاہ کی ضمانت', en: 'Prophetic Guarantee of Paradise' },
        body: {
          ur: 'صحیح بخاری (6474) میں رسول اللہ ﷺ نے فرمایا: جو شخص مجھے اپنی دو چیزوں—زبان (جبڑوں کے درمیان) اور شرمگاہ (ٹانگوں کے درمیان)—کی حفاظت کی ضمانت دے دے، میں اسے جنت کی ضمانت دیتا ہوں۔',
          en: 'In Sahih al-Bukhari 6474, the Prophet ﷺ promised Paradise to whoever guarantees guarding what lies between their jaws (the tongue) and between their legs (chastity).',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Gheebat bohtan huqooq ul ibad akhlaq',
      'Islamic Ethics: Gheebat, Slander & Huqooq al-Ibad — Lectures',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 28. OATHS, VOWS & TAWBAH
  {
    id: 'qasam-kaffara-aur-tawbah',
    categoryId: 'qasam-mannat-tawbah',
    subcategoryId: 'qasam-mannat',
    title: {
      ur: 'قسم کے احکام و کفارہ، منت (نذر)، سچی توبہ اور حقوق العباد کی تلافی',
      en: 'Oaths & Kaffarah, Vows (Nadhr), Sincere Tawbah & Returning Usurped Rights',
    },
    shortSubtitle: {
      ur: 'ارادی و غیر ارادی قسم، قسم توڑنے کا قرآنی کفارہ، جائز و ناجائز منت اور توبہ النصوح کی شرائط',
      en: 'Binding vs unintentional oaths, Quranic Kaffarah (feeding 10 needy / fasting 3 days), vows & sincere Tawbah',
    },
    briefIntro: {
      ur: 'عام زندگی میں لوگ بات بات پر اللہ کی قسم کھا لیتے ہیں یا مشکل میں منت (نذر) مان لیتے ہیں اور پھر اسے پورا نہیں کرتے یا شریعت کے برخلاف طریقے اپناتے ہیں۔ اسی طرح گناہ سرزد ہو جانے پر مایوسی کے بجائے اللہ کی رحمت سے سچی توبہ کا دروازہ موت تک کھلا ہے۔ اس مضمون میں قسم و منت کے واضح احکام، قرآن میں بیان کردہ قسم کا کفارہ اور سچی توبہ کی چار شرائط بیان کی گئی ہیں۔',
      en: 'Everyday speech frequently involves casual oaths or heartfelt vows made during hardship—yet people often neglect the Quranic expiation (Kaffarah) when an oath is broken, or mistakenly make vows to saints rather than Allah. Meanwhile, sincere repentance (Tawbah) remains open until death. This guide explains binding oaths, exact Quranic Kaffarah, valid vows, and the conditions of accepted Tawbah.',
    },
    explanationSections: [
      {
        id: 'oaths-kaffarah-vows',
        heading: {
          ur: 'قسم کی اقسام، قسم توڑنے کا کفارہ اور منت (نذر) کے مسائل',
          en: 'Types of Oaths, Quranic Kaffarah & Valid Vows (Nadhr)',
        },
        body: {
          ur: 'شریعت میں قسم صرف اللہ تعالیٰ کے نام یا اس کی کسی صفت پر ہی معتبر ہوتی ہے۔ ماں باپ، اولاد، کعبہ یا قرآن (اگر محض غیر اللہ کی تعظیم کی نیت سے ہو) کی قسم کھانا منع ہے۔ مستقبل کے کسی کام کے پختہ ارادے سے اللہ کی قسم کھائی جائے اور بعد میں کسی بہتر کام کی خاطر یا مجبوری سے توڑنی پڑے، تو سورۃ المائدہ (۵:۸۹) کے مطابق کفارہ ادا کرنا فرض ہے۔',
          en: 'An Islamic oath is sworn strictly by Allah’s Name or Attributes—never by parents, children, or saints. When a deliberate future oath (Yamin Mun’aqidah) is broken, Qur’an 5:89 mandates paying Kaffarah (expiation).',
        },
        bullets: [
          {
            ur: 'تکیہ کلام والی غیر ارادی قسم (یمینِ لغو): اگر زبان سے عادتاً “واللہ” نکل جائے جبکہ دل میں قسم کی نیت نہ ہو تو اس پر کوئی گناہ یا کفارہ نہیں (سورۃ المائدہ 5:89)۔',
            en: 'Unintentional Habitual Oath (Yamin Laghw): Saying “Wallahi” automatically out of habit without intending an oath requires no expiation.',
          },
          {
            ur: 'قسم توڑنے کا قرآنی کفارہ (5:89): پہلے ان تین میں سے کسی ایک کو اختیار کریں: (۱) ۱۰ مسکینوں کو اوسط درجے کا دو وقت کا کھانا کھلانا (یا اس کی قیمت/راشن دینا)، یا (۲) ۱۰ مسکینوں کو کپڑے پہنانا، یا (۳) ایک غلام آزاد کرنا۔ اور اگر ان میں سے کسی کی مالی استطاعت نہ ہو تو پھر (۴) لگاتار (حنفیہ کے نزدیک مسلسل) ۳ دن کے روزے رکھنا۔',
            en: 'Quranic Kaffarah (5:89): Choose one of three options first: (1) feed 10 needy people average meals, OR (2) clothe 10 needy people, OR (3) free a slave. Only if genuinely unable to afford those three, fast 3 days.',
          },
          {
            ur: 'منت (نذر) کے احکام: منت صرف اللہ کے نام پر اور کسی جائز/طاعت کے کام (مثلاً نفل روزہ، صدقہ، نفل نماز) کی ہو تو پوری کرنا واجب ہے۔ کسی گناہ کی منت، یا غیر اللہ/قبر کے نام کی نذر حرام اور باطل ہے، جسے پورا کرنا جائز نہیں۔',
            en: 'Vows (Nadhr): A vow made exclusively to Allah to perform a virtuous act becomes binding once promised. Vows involving sin or made at graves/to saints are strictly invalid and must never be fulfilled.',
          },
        ],
      },
      {
        id: 'tawbah-huqooq-restitution',
        heading: {
          ur: 'سچی توبہ (توبہ النصوح) کی شرائط اور حقوق العباد کی تلافی',
          en: 'Conditions of Sincere Tawbah & Restoring Human Rights',
        },
        body: {
          ur: 'قرآن و صحیح احادیث کے مطابق اللہ تعالیٰ ہر گناہ معاف فرمانے والا ہے بشرطیکہ توبہ خالص دل سے موت کے غرغرہ شروع ہونے سے پہلے کر لی جائے۔ علماء نے سچی توبہ کے لیے تین شرائط (اور حقوق العباد میں چوتھی شرط) مقرر فرمائی ہیں۔',
          en: 'Allah warmly welcomes every repentant believer before the moment of death. Scholars synthesize four core conditions for complete, accepted Tawbah:',
        },
        bullets: [
          {
            ur: '۱۔ گناہ کو فی الفور چھوڑ دینا؛ ۲۔ ماضی کے گناہ پر دل سے ندامت و شرمندگی محسوس کرنا؛ ۳۔ آئندہ اس گناہ کی طرف نہ لوٹنے کا پختہ عزم کرنا۔',
            en: '(1) Stop the sin immediately; (2) Feel genuine remorse before Allah; (3) Firmly resolve not to repeat it.',
          },
          {
            ur: '۴۔ حقوق العباد کی تلافی (لازمی چوتھی شرط): اگر گناہ کا تعلق کسی بندے کے حق (چوری، قرض نہ دینا، وراثت روکنا، جھوٹا الزام، ظلم) سے ہو تو توبہ کے ساتھ اس کا مال واپس کرنا یا اس سے معافی لینا ضروری ہے۔',
            en: '(4) Restitution of Human Rights: If the sin wronged another person (stolen money, unpaid debt, slander, withheld inheritance), you must return their property or seek their forgiveness.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'بلا ضرورت قسمیں کھانے سے زبان روکیں', en: 'Refrain From Habitual Swearing' },
        detail: {
          ur: 'ہر چھوٹی بات پر قسم نہ کھائیں؛ اگر کوئی قسم بہتر کام کی خاطر توڑنی پڑے (مثلاً غصے میں رشتہ داری توڑنے کی قسم کھا لی ہو) تو فوراً وہ بہتر کام کریں اور کفارہ ادا کر دیں۔',
          en: 'Avoid swearing casually. If you swore to do something harmful (like cutting off family), break the oath to do what is righteous and pay Kaffarah (Bukhari 6718).',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'پہلے ۱۰ مسکینوں کو کھانا، ورنہ ۳ روزے', en: 'Pay Kaffarah Correctly in Quranic Order' },
        detail: {
          ur: 'کئی لوگ استطاعت کے باوجود فوراً ۳ روزے رکھ لیتے ہیں، حالانکہ روزے کی اجازت صرف مالی عجز کی صورت میں ہے۔ پہلے ۱۰ مسکینوں کو کھانا کھلائیں۔',
          en: 'Do not jump to 3 days of fasting if you can afford feeding 10 poor individuals—fasting is only permitted when financially unable.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'توبہ و استغفار کا روزانہ معمول', en: 'Keep Daily Tawbah & Sayyidul Istighfar' },
        detail: {
          ur: 'دو رکعت صلوٰۃ التوبہ ادا کر کے ندامت سے استغفار کریں اور گناہ کے ماحول یا برے دوستوں سے دوری اختیار کریں۔',
          en: 'Pray two rakats with humility, seek Allah’s forgiveness daily, and replace harmful habits or company with righteous ones.',
        },
        arabicDuaOrPhrase: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
      },
    ],
    quranRefs: [
      quranRef(
        5,
        89,
        'اللہ تمہیں تمہاری بے ارادہ قسموں پر نہیں پکڑتا، لیکن ان پختہ قسموں پر گرفت فرماتا ہے جو تم نے دل سے باندھیں؛ سو اس کا کفارہ دس مسکینوں کو درمیانے درجے کا کھانا کھلانا ہے جیسا تم اپنے گھر والوں کو کھلاتے ہو، یا انہیں کپڑے پہنانا، یا ایک گردن (غلام) آزاد کرنا؛ پس جو نہ پائے تو تین دن کے روزے ہیں۔',
        'Allah will not impose blame upon you for what is meaningless in your oaths, but He will impose blame upon you for [breaking] what you intended of oaths. So its expiation is the feeding of ten needy people from the average of that which you feed your [own] families or clothing them or the freeing of a slave. But whoever cannot find [or afford it] - then a fast of three days [is required].',
        {
          ur: 'قسم کی اقسام اور قسم توڑنے کے کفارے کا مکمل قرآنی حکم۔',
          en: 'Defines binding vs unintentional oaths and prescribes exact expiation steps.',
        }
      ),
      quranRef(
        39,
        53,
        'کہہ دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی، اللہ کی رحمت سے مایوس نہ ہو؛ بے شک اللہ تمام گناہ بخش دیتا ہے، وہی بہت بخشنے والا، نہایت رحم والا ہے۔',
        'Say, “O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.”',
        {
          ur: 'توبہ کرنے والوں کے لیے اللہ کی لامحدود رحمت اور امید کی سب سے بڑی قرآنی بشارت۔',
          en: 'Calls all believers never to despair and always return in sincere repentance.',
        }
      ),
      quranRef(
        66,
        8,
        'اے ایمان والو! اللہ کے حضور سچی (پکی) توبہ کرو۔',
        'O you who have believed, repent to Allah with sincere repentance.',
        {
          ur: 'توبہ النصوح یعنی خالص اور پائیدار توبہ کا براہِ راست حکم۔',
          en: 'Commands sincere, lasting repentance (Tawbah Nasuh).',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-6307', {
        ur: 'معصوم نبی ﷺ کا خود روزانہ ستر سے زائد مرتبہ استغفار و توبہ فرمانا امت کے لیے عملی نمونہ ہے۔',
        en: 'The Prophet ﷺ himself turned to Allah in Istighfar and Tawbah over 70 times daily as an example.',
      }),
      hadithRef('tirmidhi-2499', {
        ur: 'ہر انسان سے خطا ہو جاتی ہے مگر بہترین خطاکار وہ ہیں جو فوراً توبہ کر لیں۔',
        en: 'Reassures believers that every human errs, and the finest among them continually repent.',
      }),
    ],
    faqs: [
      {
        id: 'qas-q1',
        question: {
          ur: 'اگر کسی نے غصے میں جھوٹی قسم (یمینِ غموس) کھائی ہو تو کیا صرف کفارہ دینے سے کام بن جائے گا؟',
          en: 'Does paying Kaffarah clear a deliberate false oath about a past event (Yamin Ghamus)?',
        },
        answer: {
          ur: 'کسی ماضی کے واقعے کے بارے میں جان بوجھ کر جھوٹی قسم کھانا کبیرہ گناہ ہے (جمہور و حنفیہ کے نزدیک اس میں کفارہ کافی نہیں بلکہ سخت سچی توبہ، استغفار اور اگر کسی کا حق ضائع ہوا ہو تو اس کی واپسی واجب ہے؛ جبکہ شافعی فقہ میں کفارہ بھی شامل کیا گیا ہے)۔',
          en: 'Swearing falsely about a past fact is a grave sin (Yamin Ghamus) requiring deep sincere repentance and restoring any wronged person’s rights (Hanafis hold no mere Kaffarah suffices for it, while Shafi’is add Kaffarah too).',
        },
        reference: 'Sahih al-Bukhari 6675',
      },
      {
        id: 'qas-q2',
        question: {
          ur: 'کیا قرآنِ مجید سر پر رکھ کر یا ہاتھ رکھ کر کھائی گئی قسم معتبر ہوتی ہے؟',
          en: 'Is swearing by placing a hand on the Qur’an an official oath in Islam?',
        },
        answer: {
          ur: 'عام زندگی میں قرآن سر پر رکھ کر قسمیں اٹھانا سلفِ صالحین کا طریقہ نہیں، البتہ چونکہ قرآن اللہ کا کلام ہے اس لیے اکثر فقہاء کے نزدیک اگر اللہ کے کلام کی قسم کی نیت ہو تو قسم منعقد ہو جاتی ہے؛ لیکن بہتر ہے کہ صرف اللہ کا نام لے کر سچ بولا جائے۔',
          en: 'Placing the Mushaf on one’s head is not Sunnah, though swearing by Allah’s Word counts as a binding oath according to most jurists if intended; speak truthfully simply by Allah’s Name when needed.',
        },
        reference: 'Fiqh of Oaths',
      },
      {
        id: 'qas-q3',
        question: {
          ur: 'اگر کسی نے جھوٹی یا غلط چیز کی منت مان لی مثلاً “اگر میرا فلاں کام نہ ہوا تو میں عمر بھر کسی رشتہ دار سے نہیں بولوں گا”؟',
          en: 'What if someone made a sinful vow, like vowing never to speak to a relative?',
        },
        answer: {
          ur: 'گناہ یا قطع رحمی کی منت پورا کرنا حرام ہے؛ صحیح بخاری و مسلم کے مطابق ایسی ناجائز منت ہرگز پوری نہ کی جائے بلکہ قسم والا کفارہ (۱۰ مسکینوں کو کھانا وغیرہ) ادا کر کے صلہ رحمی کی جائے۔',
          en: 'You are forbidden from fulfilling a sinful vow. Break it, restore kindness, and offer the Kaffarah of an oath.',
        },
        reference: 'Sahih Muslim 1641',
      },
      {
        id: 'qas-q4',
        question: {
          ur: 'اگر کوئی شخص بار بار توبہ توڑ بیٹھے اور پھر شرمندہ ہو تو کیا اس کی توبہ قبول ہوگی؟',
          en: 'If someone genuinely repents, slips back into the sin later, and repents again, does Allah forgive them?',
        },
        answer: {
          ur: 'جی ہاں! صحیح بخاری و مسلم کی حدیثِ قدسی میں ہے کہ جب بندہ گناہ کر کے سچے دل سے توبہ کرتا ہے تو اللہ فرماتا ہے: میرے بندے نے جانا کہ اس کا رب گناہ بخشتا بھی ہے اور پکڑتا بھی ہے، پس میں نے اسے بخش دیا۔ شرط یہ ہے کہ توبہ کرتے وقت دل میں سچائی ہو اور گناہ پر اصرار نہ ہو۔',
          en: 'Yes! An authentic Hadith Qudsi affirms that whenever a servant sincerely repents after slipping, Allah forgives them as long as the repentance was honest and not mocking.',
        },
        reference: 'Sahih al-Bukhari 7507 / Muslim 2758',
      },
      {
        id: 'qas-q5',
        question: {
          ur: 'اگر کسی کا مال چوری کیا یا قرض کھایا تھا اور اب اس بندے کا انتقال ہو گیا یا اتا پتہ نہ ملے تو تلافی کیسے ہو؟',
          en: 'How do I restore a stolen debt if the owner has passed away or cannot be found?',
        },
        answer: {
          ur: 'اگر اس کا انتقال ہو گیا ہو تو اس کے ورثاء (بیوی، بچوں وغیرہ) تک وہ رقم پہنچائیں—چاہے “ہدیہ” یا کسی نامعلوم ذمہ داری کے طور پر اگر نام بتانے سے بڑا فساد ہو۔ اور اگر ہزار کوشش کے باوجود کوئی پتہ و وارث نہ ملے تو اتنی رقم اصل مالک کی طرف سے صدقہ کر دیں اور اللہ سے معافی مانگیں۔',
          en: 'Return the exact amount to the deceased owner’s rightful heirs (discreetly as an anonymous payment if naming yourself would spark hostility). If every search for heirs genuinely fails, donate that sum in charity on the owner’s behalf.',
        },
        reference: 'Majmu’ al-Fatawa / Fiqh Consensus',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'ہر روز “میں تم سے قسم کھاتا ہوں” یا “ان شاء اللہ” کہہ کر قسم توڑ دینا اور کفارہ نہ دینا۔',
          en: 'Breaking intentional oaths casually without ever feeding 10 needy people.',
        },
        correction: {
          ur: 'اگر جان بوجھ کر پختہ قسم توڑی ہو (بغیر “ان شاء اللہ” کہے) تو ۱۰ مسکینوں کا کفارہ ذمے پر قرض رہتا ہے۔',
          en: 'An unfulfilled deliberate oath remains a religious debt until Quranic Kaffarah is discharged.',
        },
        reference: 'Qur’an 5:89',
      },
      {
        mistake: {
          ur: 'حاجت پوری ہونے کے لیے قبروں یا غیر اللہ کے نام پر بکرے، دیگیں یا چڑھاوے کی منت ماننا۔',
          en: 'Making vows of food, goats, or offerings at shrines or to saints.',
        },
        correction: {
          ur: 'نذر (منت) خالص عبادت ہے جو صرف اللہ کے لیے جائز ہے؛ غیر اللہ کی منت شرکیہ عمل ہے۔',
          en: 'Nadhr is an act of worship strictly reserved for Allah alone.',
        },
        reference: 'Qur’an 2:270 & 76:7',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'تین روزے مسلسل یا متفرق؟', en: 'Consecutive vs Separate Days for Fasting Kaffarah' },
        body: {
          ur: 'اگر مالی استطاعت نہ ہونے پر ۳ دن کے روزے رکھے جائیں تو حنفی و حنبلی فقہ میں مسلسل ۳ روزے رکھنا شرط ہے، جبکہ شافعی و مالکی فقہ میں متفرق رکھنے کی بھی گنجائش ہے۔ مسلسل رکھنا تمام مکاتبِ فکر کے اتفاق سے محفوظ ہے۔',
          en: 'When fasting 3 days due to financial inability, Hanafi and Hanbali jurists require consecutive days, while Shafi’i/Maliki allow separate days. Fasting 3 consecutive days satisfies all schools.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Qasam ka kaffara mannat aur tawbah',
      'Oaths, Kaffarah, Vows & Sincere Tawbah — Research',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 29. MOSQUE ETIQUETTE & QURAN RECITATION
  {
    id: 'masjid-adaab-aur-tilawat-quran',
    categoryId: 'masjid-ibadat-additional',
    subcategoryId: 'masjid-congregation',
    title: {
      ur: 'مسجد کے آداب، تحیۃ المسجد، اذان و اقامت، صف بندی، تلاوت و سجدہ تلاوت',
      en: 'Mosque Etiquette, Tahiyyatul Masjid, Adhan/Iqamah, Rows, Quran Recitation & Sajda Tilawat',
    },
    shortSubtitle: {
      ur: 'بیت اللہ کے گھر کا احترام، مسجد کی دعائیں، صفیں سیدھی رکھنا، خطبہ سننے کا ادب، اعتکاف اور سجدہ تلاوت',
      en: 'Mosque entry etiquette, Adhan response, straight rows, Jumuah silence, Itikaf, Quran care & Sajda Tilawat',
    },
    briefIntro: {
      ur: 'مساجد زمین پر اللہ تعالیٰ کے محبوب ترین گھر اور عبادت، علم اور اخوت کے مراکز ہیں۔ مسجد میں داخل ہونے سے لے کر اذان کا جواب دینے، صفیں سیدھی کرنے، خطبہ جمعہ غور سے سننے، تلاوتِ قرآن کے دوران خاموشی و تدبر اور سجدہ تلاوت ادا کرنے تک اسلام نے انتہائی خوبصورت آداب سکھائے ہیں۔ اس مضمون میں مسجد اور تلاوتِ قرآن سے جڑے تمام اہم مسائل بیان کیے گئے ہیں۔',
      en: 'Mosques are Allah’s most beloved places on earth—centers of tranquility, worship, and brotherhood. Islam teaches clear manners from stepping inside with the right foot, answering Adhan, straightening prayer rows, listening attentively to the Jumuah sermon, and reciting the Qur’an respectfully including Sajda Tilawat. This guide explains these essential practices cleanly.',
    },
    explanationSections: [
      {
        id: 'mosque-adhan-rows',
        heading: {
          ur: 'مسجد کے آداب، تحیۃ المسجد، اذان کا جواب اور صف بندی',
          en: 'Mosque Entry, Tahiyyatul Masjid, Adhan & Straightening Rows',
        },
        body: {
          ur: 'مسجد میں پاک صاف لباس پہن کر، کچا لہسن یا پیاز جیسی بدبو دار چیز کھائے بغیر (تاکہ نمازیوں اور فرشتوں کو تکلیف نہ ہو) باوقار طریقے سے آئیں۔ اقامت ہو چکی ہو تو بھاگ کر صف میں آنے کے بجائے سکون و وقار سے چل کر شامل ہوں۔',
          en: 'Approach the mosque cleanly and respectfully—avoiding strong odors like raw garlic/onion or cigarette smoke that disturb worshippers. Even when Iqamah has begun, walk calmly with dignity rather than running.',
        },
        bullets: [
          {
            ur: 'مسجد میں داخلہ و تحیۃ المسجد: دایاں پاؤں رکھ کر دخول کی دعا پڑھیں، اور بیٹھنے سے پہلے دو رکعت تحیۃ المسجد ادا کریں (صحیح بخاری 444)۔ البتہ حنفیہ کے نزدیک مکروہ وقت یا خطبہ کے دوران بیٹھ جانے کی رائے ملتی ہے جبکہ جمہور خطبہ کے دوران بھی دو ہلکی رکعت تحیۃ المسجد پڑھنے کا حکم دیتے ہیں (بخاری 930)۔',
            en: 'Entry & Tahiyyatul Masjid: Enter with the right foot reciting the Sunnah Dua and pray 2 quick rakats before sitting (Bukhari 444)—even if the Khutbah is underway according to Bukhari 930 and majority jurists (Hanafis advise listening quietly once Khutbah begins).',
          },
          {
            ur: 'اذان و اقامت کا جواب: مؤذن جو کلمات کہے وہی دہرائیں، سوائے “حی علی الصلاۃ / حی علی الفلاح” کے جواب میں “لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ” کہیں، پھر درود و دعائے وسیلہ پڑھیں۔',
            en: 'Answering Adhan: Repeat the caller’s words except at “Hayya alas-Salah / al-Falah,” where you say “La hawla wa la quwwata illa billah,” followed by Salawat and Dua al-Wasilah.',
          },
          {
            ur: 'صفوں کی درستی: کندھے سے کندھا اور ٹخنے/پاؤں سیدھ میں رکھ کر صفیں ملا کر سیدھی بنائیں تاکہ درمیان میں خلاء نہ رہے؛ صف سیدھی کرنا اقامتِ صلاۃ کا لازمی حصہ ہے (بخاری 723)۔',
            en: 'Straight Rows: Align heels and shoulders closely without gaps; Sahih al-Bukhari 723 affirms straightening rows is essential for perfecting prayer.',
          },
        ],
      },
      {
        id: 'quran-tilawat-sajda-itikaf',
        heading: {
          ur: 'تلاوتِ قرآن کے آداب، سجدہ تلاوت اور اعتکاف',
          en: 'Quran Etiquette, Sajda Tilawat & Mosque Itikaf',
        },
        body: {
          ur: 'قرآن اللہ کا کلام ہے؛ جب قرآن پڑھا جائے تو غور سے سننا اور خاموش رہنا قرآنی حکم ہے (۷:۲۰۴)۔ تلاوت ٹھہر ٹھہر کر ترتیل اور تجوید کے ساتھ کی جائے، اور سجدہ والی آیات پر مسنون سجدہ تلاوت ادا کیا جائے۔',
          en: 'When the Qur’an is recited, believers are commanded by Qur’an 7:204 to listen silently with attentiveness. Recite calmly with measured Tartil, honoring verses of prostration with Sajda Tilawat.',
        },
        bullets: [
          {
            ur: 'سجدہ تلاوت کا طریقہ: قرآن پڑھنے یا سننے والے پر سجدے کی آیت (کل 14 یا 15 آیاتِ سجدہ، جن میں سورۃ الحج کے دوسرے سجدے پر اختلاف ہے) گزرے تو قبلہ رخ ہو کر “اللہ اکبر” کہے (بغیر ہاتھ اٹھائے)، ایک سجدہ کر کے مسنون دعا (“سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ...”) یا “سُبْحَانَ رَبِّيَ الْأَعْلَى” پڑھے اور “اللہ اکبر” کہہ کر سر اٹھائے۔ اس میں تشہد اور سلام نہیں۔',
            en: 'Sajda Tilawat: Upon reciting or hearing a Sajdah verse (14–15 verses across the Qur’an), face Qibla, say Allahu Akbar without raising hands, make one prostration praising Allah, and rise saying Allahu Akbar (no Tashahhud or Tasleem).',
          },
          {
            ur: 'اعتکاف: رمضان کے آخری عشرے میں مسجد میں اللہ کی عبادت و ذکر کے لیے دنیاوی مصروفیات سے الگ ٹھہرنا سنتِ موکدہ علی الکفایہ ہے۔ اعتکاف میں مسجد کی صفائی، خاموشی اور ذکر و تلاوت کا خاص اہتمام کیا جاتا ہے۔',
            en: 'Itikaf: Secluding oneself in a congregational mosque during the last ten days of Ramadan for worship is a cherished Sunnah; leave the mosque only for natural or essential needs.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'مسجد میں داخلے اور باہر نکلنے کی مسنون دعا', en: 'Recite Mosque Entry & Exit Duas' },
        detail: {
          ur: 'داخل ہوتے وقت دایاں پاؤں رکھ کر اور نکلتے وقت بایاں پاؤں رکھ کر نبی ﷺ کی تعلیم کردہ دعائیں پڑھیں۔',
          en: 'Step in with the right foot praying for Allah’s mercy, and exit with the left foot seeking His bounty.',
        },
        arabicDuaOrPhrase: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'موبائل سائلنٹ اور گفتگو سے گریز', en: 'Silence Phones & Keep Voices Low Inside' },
        detail: {
          ur: 'مسجد میں داخل ہونے سے پہلے فون سائلنٹ کر دیں، گمشدہ چیزوں کے اعلانات یا خرید و فروخت اور بلند آواز دنیاوی باتوں سے پرہیز کریں۔',
          en: 'Switch phones to silent at the door, avoid worldly commerce or loud chatter, and protect fellow worshippers’ focus.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'باوضو مصحف کا ادب اور روزانہ تلاوت', en: 'Read Qur’an Daily With Measured Tartil' },
        detail: {
          ur: 'مصحف کو پاک اور بلند جگہ پر رکھیں اور روزانہ کچھ آیات معنی و تدبر کے ساتھ تلاوت کریں۔',
          en: 'Keep the Mushaf cleanly elevated and maintain a consistent daily portion of recitation with reflection.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        204,
        'اور جب قرآن پڑھا جائے تو اسے غور سے سنو اور خاموش رہو تاکہ تم پر رحم کیا جائے۔',
        'So when the Qur’an is recited, then listen to it and pay attention that you may receive mercy.',
        {
          ur: 'نماز اور مجالس میں تلاوتِ قرآن کے وقت خاموشی و توجہ کا لازمی قرآنی حکم۔',
          en: 'Establishes the obligation of attentive silence whenever the Qur’an is being recited.',
        }
      ),
      quranRef(
        73,
        4,
        'اور قرآن کو خوب ٹھہر ٹھہر کر (ترتیل سے) پڑھو۔',
        'And recite the Qur’an with measured recitation.',
        {
          ur: 'جلد بازی کے بجائے واضح مخارج، سکون اور تدبر سے تلاوت کرنے کی تعلیم۔',
          en: 'Commands clear, calm, measured recitation rather than rushing words.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-444', {
        ur: 'مسجد میں داخل ہو کر بیٹھنے سے پہلے دو رکعت تحیۃ المسجد پڑھنے کا صریح نبوی حکم۔',
        en: 'Commands praying two rakats of greeting the mosque before sitting down.',
      }),
      hadithRef('bukhari-636', {
        ur: 'اقامت ہو جانے کے بعد بھی دوڑنے کے بجائے وقار اور اطمینان سے چل کر صف میں شامل ہونے کی تعلیم۔',
        en: 'Instructs walking calmly with serenity to join the congregation even when Iqamah starts.',
      }),
      hadithRef('bukhari-723', {
        ur: 'صفیں سیدھی رکھنے کی تاکید اور اسے اقامتِ نماز کا بنیادی تقاضا قرار دینا۔',
        en: 'Highlights that straightening congregation rows is integral to establishing prayer properly.',
      }),
      hadithRef('bukhari-5027', {
        ur: 'امت میں سب سے بہترین لوگ وہ ہیں جو قرآن خود سیکھیں اور دوسروں کو سکھائیں۔',
        en: 'Declares those who learn and teach the Qur’an as the best among the Muslim community.',
      }),
    ],
    faqs: [
      {
        id: 'mas-q1',
        question: {
          ur: 'سجدہ تلاوت کے لیے کیا وضو اور قبلہ رخ ہونا شرط ہے؟',
          en: 'Are Wudu and facing Qibla required for Sajda Tilawat?',
        },
        answer: {
          ur: 'ائمہ اربعہ (جمہور فقہاء) کے نزدیک سجدہ تلاوت چونکہ نماز کی جنس سے ہے اس لیے اس میں طہارت (وضو)، سترِ عورۃ اور قبلہ رخ ہونا شرط ہے۔ اگر اس وقت وضو نہ ہو تو جب وضو کریں اس وقت سجدہ ادا کر لیں (صحیح بخاری میں ابنِ عمرؓ سے بغیر وضو کی رخصت کا ایک قول بھی منقول ہے مگر جمہور کے نزدیک باوضو کرنا ہی احتیاط و سنت ہے)۔',
          en: 'All four Sunni schools generally require Wudu, modest dress, and facing Qibla for Sajda Tilawat (since it is an act of prostration akin to prayer). If without Wudu while reading from memory or phone, perform it later once you make Wudu.',
        },
        reference: 'Four Sunni Schools Consensus / Bukhari Bab Sujud al-Quran',
      },
      {
        id: 'mas-q2',
        question: {
          ur: 'کیا جمعہ کے خطبے کے دوران سلام کا جواب یا کسی سے گفتگو کرنا جائز ہے؟',
          en: 'Can you talk, answer phones, or even tell someone “be quiet” during the Jumuah Khutbah?',
        },
        answer: {
          ur: 'ہرگز نہیں! صحیح بخاری و مسلم کے مطابق دورانِ خطبہ اپنے پاس والے کو “چپ ہو جاؤ” کہنا بھی لغو ہے جو جمعہ کا اجر ضائع کر دیتا ہے۔ موبائل بند رکھیں اور پوری توجہ سے خطبہ سنیں۔',
          en: 'No! Authentic Hadith state that even saying “Shh/be quiet” to someone talking during the Friday sermon invalidates one’s Friday reward. Listen quietly and attentively.',
        },
        reference: 'Sahih al-Bukhari 934',
      },
      {
        id: 'mas-q3',
        question: {
          ur: 'مسجد میں بچوں کو لانے کا شرعی حکم کیا ہے؟',
          en: 'Should young children be brought to the mosque?',
        },
        answer: {
          ur: 'سات سال کے سمجھدار بچوں کو نماز سکھانے کے لیے مسجد لانا مستحب ہے؛ البتہ اتنے چھوٹے بچے جو مسلسل شور مچائیں یا صف خراب کریں اور نمازیوں کا خشوع متاثر ہو تو والدین انہیں اپنے ساتھ سنبھال کر پچھلی یا کنارے کی صف میں رکھیں یا نمازِ باجماعت کے احترام کا خیال رکھیں۔ نبی ﷺ نے بچوں کے ساتھ انتہائی شفقت کا برتاؤ فرمایا۔',
          en: 'Bringing well-behaved children (around age 7+) nurtures love for the mosque, and the Prophet ﷺ showed immense gentleness toward kids in mosques. Toddlers who disrupt concentration should be closely supervised by parents toward the side/rear.',
        },
        reference: 'Sahih al-Bukhari 516 / Prophetic Compassion',
      },
      {
        id: 'mas-q4',
        question: {
          ur: 'اگر نماز میں امام سے سجدہ تلاوت کی آیت پڑھی جائے اور وہ بھول جائے تو مقتدی کیا کریں؟',
          en: 'In congregational prayer, must followers make Sajda Tilawat independently or follow the Imam?',
        },
        answer: {
          ur: 'مقتدی ہمیشہ امام کا پابند ہوتا ہے۔ اگر امام سجدہ تلاوت کرے تو سب ساتھ سجدہ کریں؛ اگر امام سجدہ نہ کرے تو مقتدی اکیلے سجدہ ہرگز نہ کریں بلکہ امام کی اتباع میں نماز جاری رکھیں۔',
          en: 'The congregation strictly follows the Imam: prostrate if the Imam prostrates for Tilawat, and do not prostrate independently if the Imam does not.',
        },
        reference: 'Sahih al-Bukhari 689 (Follow the Imam)',
      },
      {
        id: 'mas-q5',
        question: {
          ur: 'کیا قرآنِ مجید کو بغیر وضو موبائل ایپ سے پڑھا جا سکتا ہے؟',
          en: 'May I read the Qur’an from a smartphone screen without Wudu?',
        },
        answer: {
          ur: 'جی ہاں! معاصر فقہاء کی واضح اکثریت کے نزدیک موبائل اسکرین پر ظاہر ہونے والا ڈیجیٹل نقش حقیقی مصحف کے حکم میں نہیں ہے، لہٰذا بے وضو شخص بھی فون سے تلاوت کر سکتا ہے (بشرطیکہ حالتِ جنابت/حیض نہ ہو)، البتہ باوضو تلاوت کرنا ہمیشہ زیادہ بابرکت اور باادب ہے۔',
          en: 'Yes. Contemporary scholars clarify that illuminated pixels on a smartphone are not treated identically to a physical bound Mushaf, making reading without Wudu permissible (though Wudu remains virtuous and respectful).',
        },
        reference: 'Contemporary Islamic Fiqh Rulings',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'مسجد میں آگے صف میں جگہ ہونے کے باوجود پیچھے کونے میں الگ تھلگ کھڑے ہو جانا۔',
          en: 'Standing alone in the back row or side corner while empty gaps exist ahead.',
        },
        correction: {
          ur: 'پہلی صف کو مکمل کریں اور درمیان کا خلا پر کریں؛ اکیلے صف سے پیچھے کھڑے ہونے سے نماز میں کمی آتی ہے۔',
          en: 'Fill the front rows and close gaps cleanly before forming subsequent rows.',
        },
        reference: 'Sunan Abi Dawud 682 / Sahih Bukhari 723',
      },
      {
        mistake: {
          ur: 'مسجد میں نماز پڑھنے والوں کے سامنے سے بغیر سترہ یا لحاظ کے گزر جانا۔',
          en: 'Walking directly in front of someone praying inside the mosque.',
        },
        correction: {
          ur: 'نمازی کے سجدے کی جگہ اور سترہ کے درمیان سے گزرنے پر سخت وعید ہے؛ سائیڈ سے یا انتظار کر کے گزریں۔',
          en: 'Wait or walk around a praying person’s prostration zone/Sutrah rather than passing right across.',
        },
        reference: 'Sahih al-Bukhari 510',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'امام و مؤذن کا احترام اور مسجد کا نظم', en: 'Respecting Mosque Leadership & Unity' },
        body: {
          ur: 'مسجد اتحاد کی علامت ہے۔ معمولی فروعی مسائل (مثلاً مائیک، صف یا امام کی قراءت کے لہجے) پر مسجد کے اندر شور و ہنگامہ نہ کریں بلکہ محبت اور ادب سے انتظامیہ سے بات کریں۔',
          en: 'Preserve dignity inside mosques: address administrative questions calmly and privately with mosque leadership rather than arguing loudly in the prayer hall.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Masjid ke adaab sajda tilawat tahiyyatul masjid',
      'Mosque Etiquette, Adhan, Rows & Quran Tilawat — Research',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 30. DRESS, HYGIENE & DAILY SUNNAH ETIQUETTE
  {
    id: 'libas-safai-aur-fitrat-adaab',
    categoryId: 'libas-safai-personal',
    subcategoryId: 'dress-hygiene',
    title: {
      ur: 'ستر و لباس، کپڑوں کی طہارت، جسمانی صفائی (فطرت) اور روزمرہ کے مسنون آداب',
      en: 'Awrah, Islamic Dress Code, Clothing Purity, Fitrah Hygiene & Daily Sunnah Manners',
    },
    shortSubtitle: {
      ur: 'شرم و حیا کا لباس، مردوں کے ٹخنوں اور ریشم و سونے کے احکام، سنتِ فطرت، بال و ناخن، سلام اور سونے جاگنے کے آداب',
      en: 'Covering Awrah cleanly, silk/gold limits for men, 5 practices of Fitrah hygiene, greeting Salam & daily manners',
    },
    briefIntro: {
      ur: 'صفائی، وقار، حیا اور پاکیزہ معاشرتی آداب اسلام کے حسن کا آئینہ ہیں۔ اللہ تعالیٰ خود خوبصورت اور پاک ہے اور صفائی و پاکیزگی کو پسند فرماتا ہے۔ اس مضمون میں مردوں اور عورتوں کے ستر و لباس کے حدود، مردوں کے لیے خالص ریشم و سونے اور ٹخنوں سے نیچے کپڑا لٹکانے کے احکام، جسمانی صفائی (سننِ فطرت) اور گھر، سلام، مہمان نوازی اور سونے جاگنے کے مسنون آداب بیان کیے گئے ہیں۔',
      en: 'Cleanliness, modesty, and refined social etiquette reflect the living beauty of Islam. Allah loves purity and dignity in how believers dress, maintain personal hygiene, greet one another, and manage daily routines. This guide covers Awrah guidelines, clothing modesty, the five practices of natural hygiene (Fitrah), and daily prophetic manners for sleeping, entering homes, and hospitality.',
    },
    explanationSections: [
      {
        id: 'dress-awrah-purity',
        heading: {
          ur: 'ستر و لباس کے احکام، وقار اور کپڑوں کی طہارت',
          en: 'Covering Awrah, Modest Clothing & Clothing Purity',
        },
        body: {
          ur: 'لباس کا بنیادی مقصد جسم کے ستر کو چھپانا اور زینت و وقار حاصل کرنا ہے۔ کپڑوں کا قیمتی ہونا ضروری نہیں مگر پاک، صاف اور ساتر ہونا مطلوب ہے۔',
          en: 'Clothing serves to cover private parts cleanly and adorn believers modestly. Expensive brands matter nothing; cleanliness, modesty, and humility are what Islam values.',
        },
        bullets: [
          {
            ur: 'سترِ عورۃ کے حدود: مرد کا ستر ناف سے گھٹنوں تک (اور جمہور کے نزدیک نماز میں کندھے بھی ڈھانپنا سنتِ مؤکدہ/ضروری) ہے۔ عورت کا ستر نامحرم کے سامنے چہرے و ہتھیلیوں (اور نقاب کے اختلاف) کے علاوہ پورا جسم ہے۔',
            en: 'Awrah Limits: For men, minimum Awrah is navel to knees (plus covering shoulders during Salah). For women outside private spousal life, all the body except face and hands (subject to scholarly Niqab views).',
          },
          {
            ur: 'مردوں کے لیے سونا اور خالص ریشم: صحیح بخاری و مسلم کے مطابق مردوں کے لیے سونے کے زیور (انگوٹھی/چین) اور خالص ریشم کا لباس پہننا حرام ہے؛ جبکہ خواتین کے لیے دونوں حلال ہیں۔',
            en: 'Gold & Pure Silk: Authentic Hadith strictly forbid men from wearing gold jewelry or pure silk garments, while both remain fully permissible for women.',
          },
          {
            ur: 'مردوں کے ٹخنے (اسبال): صحیح بخاری (5787) میں مرد کے پاجامے یا تہبند کو ٹخنوں سے نیچے لٹکانے پر سخت وعید آئی ہے۔ تکبر سے لٹکانا کبیرہ گناہ ہے اور بلا تکبر بھی ٹخنوں سے اوپر رکھنا ہی عین سنت و احتیاط ہے (جیسا کہ سیدنا ابو بکرؓ کے واقعے میں تکبر کے فرق کی صراحت ملتی ہے)۔',
            en: 'Garments Below Ankles (Men): Bukhari 5787 sternly warns men against trailing lower garments below the ankles. Doing so out of pride is a major sin, and keeping trousers above the ankles at all times is the clearest Sunnah.',
          },
        ],
      },
      {
        id: 'fitrah-hygiene-daily-adab',
        heading: {
          ur: 'جسمانی صفائی (سننِ فطرت) اور روزمرہ کے مسنون آداب',
          en: 'Personal Hygiene (Fitrah) & Daily Prophetic Etiquette',
        },
        body: {
          ur: 'اسلام نے بدن کی صفائی کو ایمان کی علامت قرار دیا۔ صحیح بخاری و مسلم میں پانچ فطری صفائی کے اعمال (سننِ فطرت) بیان کیے گئے ہیں جن کا ہر ہفتے (بالخصوص جمعہ کے روز) اور زیادہ سے زیادہ چالیس دن کے اندر اہتمام واجب/سنت ہے۔',
          en: 'Islam places physical grooming at the heart of faith. Sahih al-Bukhari 5889 highlights five timeless practices of Fitrah hygiene—recommended weekly (especially before Jumuah) and never left beyond 40 days.',
        },
        bullets: [
          {
            ur: 'پانچ سننِ فطرت (بخاری 5889): (۱) ختنہ کرانا (لڑکوں کا)، (۲) زیرِ ناف بال صاف کرنا، (۳) بغلوں کے بال صاف کرنا، (۴) ناخن تراشنا، (۵) مونچھیں پست (کم) کرنا (اور داڑھی بڑھانا)۔',
            en: 'Five Practices of Fitrah: Male circumcision, shaving pubic hair, removing underarm hair, clipping nails regularly, and trimming the mustache neatly (while honoring the beard).',
          },
          {
            ur: 'روزمرہ آداب: کسی کے گھر میں بغیر اجازت و سلام داخل نہ ہونا (قرآن 24:27)، ملاقات پر “السلام علیکم” کہنا، مہمان کی عزت کرنا، باوضو دائیں کروٹ پر سونا اور معوذتین پڑھ کر دم کرنا۔',
            en: 'Daily Manners: Seek permission before entering rooms/homes (Qur’an 24:27), initiate warm Salam, honor guests, sleep on the right side with Wudu, and recite Qul Surahs before rest.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'جمعہ کے روز ہفتہ وار صفائی کا معمول', en: 'Keep a Weekly Friday Grooming Routine' },
        detail: {
          ur: 'ہر جمعہ کو غسل کریں، ناخن تراشیں، مسواک/برش کریں، صاف کپڑے پہنیں اور ہلکی خوشبو لگائیں۔',
          en: 'Every Friday, bathe cleanly, clip nails, brush teeth/use Miswak, wear clean modest attire, and apply light fragrance (men in public).',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'نیا لباس پہننے اور گھر میں داخلے کی دعا', en: 'Recite Greeting & Permission Duas at Home' },
        detail: {
          ur: 'گھر آتے ہی گھر والوں کو سلام کریں اور کسی کے کمرے میں داخل ہونے سے پہلے دستک دے کر اجازت لیں (بچوں کو بھی سکھائیں)۔',
          en: 'Greet family warmly with Salam upon returning home, knock before entering private rooms, and model respect for children.',
        },
        arabicDuaOrPhrase: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
      },
      {
        stepNumber: 3,
        title: { ur: 'سونے سے پہلے سنتِ نبوی ﷺ', en: 'Follow the Prophetic Bedtime Routine' },
        detail: {
          ur: 'بستر جھاڑ لیں، باوضو دائیں کروٹ لیٹیں، آیۃ الکرسی اور تینوں قل پڑھ کر ہاتھوں پر دم کر کے جسم پر پھیر لیں۔',
          en: 'Dust off the bedding, lie on your right side in Wudu, and recite Ayat al-Kursi plus the last three Surahs into your palms.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        31,
        'اے بنی آدم! ہر عبادت (مسجد کی حاضری) کے وقت اپنا خوبصورت لباس (زینت) پہن لیا کرو۔',
        'O children of Adam, take your adornment [i.e., wear your clothing] at every masjid.',
        {
          ur: 'نماز اور مسجد میں صاف ستھرے اور باوقار لباس کے ساتھ حاضر ہونے کا قرآنی حکم۔',
          en: 'Commands clean, dignified clothing whenever attending prayer.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-5889', {
        ur: 'جسم کی بنیادی صفائی کے پانچ فطری اعمال (سننِ فطرت) کا مستند نبوی بیان۔',
        en: 'Authenticates the five core hygiene habits of Fitrah.',
      }),
      hadithRef('bukhari-5787', {
        ur: 'مردوں کے لیے تکبر اور ٹخنوں سے نیچے کپڑا لٹکانے کی ممانعت و احتیاط۔',
        en: 'Warns men against trailing garments below the ankles.',
      }),
      hadithRef('bukhari-5748', {
        ur: 'رات سونے سے پہلے معوذتین پڑھ کر ہاتھوں پر پھونک مارنے اور جسم پر پھیرنے کا مسنون عمل۔',
        en: 'Establishes the prophetic bedtime protective recitation routine.',
      }),
    ],
    faqs: [
      {
        id: 'lib-q1',
        question: {
          ur: 'کیا لمبے ناخن رکھنا یا ناخن پالش لگانے سے وضو و غسل ہو جاتا ہے؟',
          en: 'Does keeping long nails or wearing regular nail polish affect Wudu and Ghusl?',
        },
        answer: {
          ur: 'ناخن چالیس دن سے زیادہ بڑھانا سنتِ فطرت کے خلاف اور ناپسندیدہ ہے۔ جہاں تک عام نیل پالش کا تعلق ہے تو وہ ناخن پر پانی روکنے والی تہہ بنا دیتی ہے، اس لیے اگر وضو یا غسل کے وقت وہ لگی ہو تو وضو/غسل درست نہیں ہوگا؛ نماز کے لیے اسے صاف کرنا لازم ہے (یا صرف حیض کے دنوں میں لگائی جائے)۔',
          en: 'Leaving nails untrimmed past 40 days violates Fitrah hygiene. Regular impermeable nail polish blocks water from reaching the nail surface, invalidating Wudu/Ghusl until removed (hence commonly worn only during menstruation or wiped clean before Wudu).',
        },
        reference: 'Sahih Muslim 258 / Fiqh Consensus',
      },
      {
        id: 'lib-q2',
        question: {
          ur: 'مردوں کے لیے داڑھی رکھنے اور مونچھوں کا شرعی حکم کیا ہے؟',
          en: 'What is the ruling on men growing a beard and trimming the mustache?',
        },
        answer: {
          ur: 'صحیح بخاری و مسلم کی متعدد احادیث میں نبی ﷺ نے مونچھیں پست کرنے اور داڑھی بڑھانے کا واضح حکم دیا ہے (بخاری 5892: احفوا الشوارب واعفوا اللحی)۔ چاروں فقہی مکاتبِ فکر اور اہلِ علم داڑھی کو مرد کی فطری سنت و واجب شعار قرار دیتے ہیں (قبضہ بھر یا اس سے زائد کی مقدار پر صحابہؓ کا عمل منقول ہے)۔',
          en: 'Authentic Hadith in Bukhari and Muslim explicitly command trimming the mustache and letting the beard grow (Bukhari 5892). Classical schools affirm upholding the beard as an honored prophetic injunction.',
        },
        reference: 'Sahih al-Bukhari 5892',
      },
      {
        id: 'lib-q3',
        question: {
          ur: 'کیا مرد چاندی کی انگوٹھی یا گھڑی پہن سکتے ہیں؟',
          en: 'Can Muslim men wear a silver ring or metal wristwatch?',
        },
        answer: {
          ur: 'جی ہاں! نبی کریم ﷺ نے چاندی کی ایک چھوٹی انگوٹھی (تقریباً 4.3 گرام سے کم وزن) خود پہنی تھی، لہٰذا چاندی کی سادہ انگوٹھی اور عام اسٹیل/چمڑے کی گھڑی پہننا مردوں کے لیے جائز ہے۔ صرف سونے کی انگوٹھی، چین یا بریسلٹ پہننا مردوں کے لیے حرام ہے۔',
          en: 'Yes. The Prophet ﷺ wore a modest silver signet ring, making a plain silver ring and non-gold watches permissible for men, while gold jewelry remains forbidden for men.',
        },
        reference: 'Sahih al-Bukhari 5866',
      },
      {
        id: 'lib-q4',
        question: {
          ur: 'جوتوں کے ساتھ نماز پڑھنا جائز ہے یا نہیں؟',
          en: 'Can prayer ever be performed wearing shoes if outdoors?',
        },
        answer: {
          ur: 'اگر کھلے میدان یا سفر میں ہوں اور یقین ہو کہ جوتوں کے نیچے کوئی نجاست نہیں لگی تو جوتے پہن کر نماز پڑھنا صحیح حدیث سے ثابت ہے؛ البتہ مسجد کے قالین پر گندگی سے بچنے کے لیے جوتے باہر اتار کر ہی نماز پڑھی جاتی ہے۔',
          en: 'If outdoors and certain the soles are completely free of physical impurity, praying in clean shoes is authentically permitted—though inside carpeted mosques shoes are naturally removed at the entrance.',
        },
        reference: 'Sahih al-Bukhari 386',
      },
      {
        id: 'lib-q5',
        question: {
          ur: 'گھر یا دفتر میں داخل ہوتے وقت “السلام علیکم” کہنا کیسا ہے؟',
          en: 'Should we say Salam even when entering an empty room or our own family home?',
        },
        answer: {
          ur: 'قرآنِ مجید (24:61) کے مطابق اپنے گھر میں داخل ہوتے وقت گھر والوں کو سلام کرنا برکت و خیر کا سبب ہے، اور نبی ﷺ نے فرمایا کہ سلام کو عام کرو تاکہ آپس میں محبت بڑھے (مسلم 54)۔',
          en: 'Qur’an 24:61 directly commands greeting your household warmly with Salam as a blessed salutation from Allah.',
        },
        reference: 'Qur’an 24:61 / Sahih Muslim 54',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'صاف ستھرے کپڑوں اور خوشبو کو دینداری کے خلاف سمجھ کر میلے کچیلے حلیے میں رہنا۔',
          en: 'Thinking shabby, unkempt, or smelly appearance is a sign of piety.',
        },
        correction: {
          ur: 'نبی ﷺ نے فرمایا: اللہ جمیل ہے اور جمال (صفائی و سلیقہ) کو پسند فرماتا ہے؛ صرف غرور و نمائش حرام ہے۔',
          en: 'The Prophet ﷺ said: “Allah is Beautiful and loves beauty” (Muslim 91); pride is forbidden, not cleanliness.',
        },
        reference: 'Sahih Muslim 91',
      },
      {
        mistake: {
          ur: 'نماز میں مرد کا تنگ یا اتنی چھوٹی شرٹ پہننا کہ سجدے میں کمر کا نچلا حصہ کھل جائے۔',
          en: 'Men wearing short or low shirts that expose the lower back during Ruku and Sajdah.',
        },
        correction: {
          ur: 'ناف کے نیچے کا حصہ ستر میں شامل ہے؛ نماز میں ڈھیلا اور مکمل ساتر لباس پہنیں۔',
          en: 'Because covering the Awrah continuously during Salah is a prerequisite, always wear shirts long enough to cover completely in prostration.',
        },
        reference: 'Fiqh of Salah Prerequisites',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'مرد کے ٹخنوں کا حکم (اسبال)', en: 'Scholarly Nuance on Trousers Below Ankles' },
        body: {
          ur: 'بعض علماء تکبر کے بغیر ٹخنوں سے نیچے کپڑا رکھنے کو مکروہ جبکہ بعض اسے بھی ممانعت میں شمار کرتے ہیں؛ لہٰذا پینٹ یا شلوار کو ٹخنوں سے اوپر رکھنا بالاتفاق سنت اور بے خطر عمل ہے۔',
          en: 'While scholars discuss whether trailing garments without arrogance is Makruh or Haram, wearing trousers above the ankles completely avoids the warning across all schools.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Libas safai fitrat aur rozmarra ke adaab',
      'Islamic Dress Code, Hygiene & Daily Etiquette — Lectures',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },

  // 31. DUA, DHIKR & MASNOON RUQYAH
  {
    id: 'dua-azkar-aur-masnoon-ruqyah',
    categoryId: 'dua-zikr-ruqyah',
    subcategoryId: 'dua-adhkar',
    title: {
      ur: 'دعا کا مسنون طریقہ، قبولیت، صبح و شام کے اذکار، استغفار اور مسنون رقیہ (دم)',
      en: 'Sunnah Method of Dua, Acceptance, Morning/Evening Adhkar, Istighfar & Masnoon Ruqyah',
    },
    shortSubtitle: {
      ur: 'قبولیتِ دعا کے آداب و شرائط، دل کا سکون، سید الاستغفار اور قرآن و سنت سے شرعی دم (نظرِ بد و جادو کا علاج)',
      en: 'Conditions for answered prayers, daily Dhikr, Sayyidul Istighfar & Quranic healing Ruqyah against illness/evil eye',
    },
    briefIntro: {
      ur: 'دعا مومن کا ہتھیار، بندے کی عاجزی کا اظہار اور خود عبادت کی روح ہے۔ اللہ تعالیٰ نے قرآنِ مجید میں اپنے بندوں کو یقین دلایا کہ وہ ان کے بالکل قریب ہے اور ہر پکارنے والے کی دعا سنتا ہے۔ اسی طرح صبح و شام کے مسنون اذکار اور قرآن و صحیح حدیث سے دم (رقیہ) انسان کو پریشانیوں، نظرِ بد، حسد اور روحانی و جسمانی بیماریوں سے محفوظ رکھتے ہیں۔ اس مضمون میں دعا، ذکر اور رقیہ کے تمام مستند اصول بیان کیے گئے ہیں۔',
      en: 'Dua is the very essence of worship and the believer’s direct conversation with the Creator. Allah reassures us in the Qur’an that He is near and responds when called sincerely. Alongside daily prophetic Adhkar, Masnoon Ruqyah (healing recitation from the Qur’an and Sunnah) protects body and soul cleanly from anxiety, the evil eye, and spiritual harm without superstition. This guide details every authentic principle.',
    },
    explanationSections: [
      {
        id: 'dua-adab-acceptance',
        heading: {
          ur: 'دعا کی اہمیت، مسنون طریقہ اور قبولیت کی شرائط',
          en: 'Etiquette & Conditions for Answered Supplication',
        },
        body: {
          ur: 'دعا مانگنے کا مسنون طریقہ یہ ہے کہ قبلہ رخ ہو کر (اگر ممکن ہو) ہتھیلیاں پھیلا کر پہلے اللہ کی حمد و ثنا کی جائے (مثلاً الحمدللہ رب العالمین)، پھر نبی کریم ﷺ پر درود شریف بھیجا جائے، پھر انتہائی عاجزی و یقین سے صرف اللہ کے سامنے اپنی دینی و دنیاوی حاجات رکھی جائیں، اور آخر میں دوبارہ درود و آمین پر ختم کیا جائے۔',
          en: 'Prophetic Dua begins by praising Allah sincerely and sending Salawat upon the Prophet ﷺ, continues by humbly asking with full conviction while lifting the palms, and closes with Salawat and Amin.',
        },
        bullets: [
          {
            ur: 'قبولیت کی تین شکلیں (مسند احمد): ہر سچی دعا جو گناہ یا قطع رحمی کی نہ ہو، اللہ تین میں سے ایک صورت میں ضرور قبول فرماتا ہے: (۱) یا وہی مانگی ہوئی چیز عطا فرما دیتا ہے، (۲) یا اس کے بدلے کوئی آنے والی مصیبت ٹال دیتا ہے، یا (۳) آخرت کے لیے ذخیرہ اجر بنا دیتا ہے۔',
            en: 'Three Forms of Acceptance: Every sincere lawful Dua receives one of three outcomes: (1) direct fulfillment in this life, (2) averting an equivalent harm, or (3) storing immense reward for the Hereafter.',
          },
          {
            ur: 'دعا قبول نہ ہونے کی رکاوٹیں: حرام کمائی و غذا (مسلم 1015)، دعا میں جلد بازی (“میں نے دعا مانگی مگر قبول نہ ہوئی” کہہ کر دعا چھوڑ دینا — بخاری 6340)، اور گناہ و دل کی غفلت۔',
            en: 'Barriers to Acceptance: Unlawful earnings/food (Muslim 1015), giving up impatiently (“I prayed and wasn’t answered” — Bukhari 6340), and praying for sin or severing family ties.',
          },
          {
            ur: 'قبولیت کے خاص اوقات: تہجد کا آخری پہر، سجدے کی حالت، اذان و اقامت کے درمیان، جمعہ کی آخری گھڑی (عصر تا مغرب)، بارش کے وقت، افطار کے وقت اور سفر میں۔',
            en: 'Special Windows: Last third of the night (Tahajjud), during Sajdah, between Adhan and Iqamah, Friday afternoon before Maghrib, while raining, and while fasting/traveling.',
          },
        ],
      },
      {
        id: 'adhkar-ruqyah-authentic',
        heading: {
          ur: 'صبح و شام کے اذکار اور قرآن و حدیث سے مسنون رقیہ (شرعی دم)',
          en: 'Daily Adhkar & Authentic Quranic Ruqyah vs Prohibited Charms',
        },
        body: {
          ur: 'شیاطین، وساوس، حسد اور نظرِ بد سے بچاؤ کے لیے کسی نامعلوم عامل یا تعویذ گنڈے کے پیچھے بھاگنے کی کوئی ضرورت نہیں۔ نبی اکرم ﷺ نے خود سورۃ الفاتحہ، آیۃ الکرسی، آخری دو آیاتِ بقرہ اور معوذتین (قل اعوذ برب الفلق اور قل اعوذ برب الناس) کے ذریعے دم کرنے کا آسان ترین طریقہ سکھایا ہے۔',
          en: 'Protection against spiritual harm, the evil eye, and anxiety requires zero mysterious amulets or paid occult healers. The Prophet ﷺ gave every believer complete, free, direct protection using Surah Al-Fatihah, Ayat al-Kursi, and the three Qul Surahs.',
        },
        bullets: [
          {
            ur: 'شرعی رقیہ (دم) کے تین اجماعی شرائط: (۱) صرف اللہ کے کلام (قرآن) یا اسماء و صفات اور صحیح نبوی دعاؤں سے ہو، (۲) صاف عربی یا مفہوم واضح زبان میں ہو (پراسرار الفاظ و ہندسے نہ ہوں)، (۳) یہ عقیدہ رکھا جائے کہ اصل شفا و اثر اللہ کے حکم سے ہے، الفاظ بذاتِ خود مؤثر نہیں۔',
            en: 'Three Rules for Valid Ruqyah: (1) Uses solely Allah’s Speech (Qur’an), His Names, or verified prophetic prayers; (2) Spoken clearly without gibberish or symbols; (3) Believing Allah alone grants healing.',
          },
          {
            ur: 'شرکیہ تعویذ اور جعلی پیروں سے بچاؤ: گلے یا بازو میں غیر شرعی ہندسوں، جادوئی نقشوں یا جنات سے مدد مانگنے والے تعویذ لٹکانا سخت منع اور شرکیہ وہم ہے۔',
            en: 'Avoid Illegal Amulets: Numbered talismans, occult seals, and invoking Jinn are strictly forbidden and spiritually dangerous.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'فجر اور عصر کے بعد صبح و شام کے اذکار', en: 'Maintain Brief Morning & Evening Adhkar' },
        detail: {
          ur: 'صرف پانچ منٹ نکال کر آیۃ الکرسی، تینوں قل (تین تین بار)، اور سید الاستغفار پڑھیں—یہ دن بھر کی روحانی ڈھال ہے۔',
          en: 'Spend five minutes after Fajr and Asr reciting Ayat al-Kursi, the three Qul Surahs thrice each, and Sayyidul Istighfar.',
        },
        arabicDuaOrPhrase: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      },
      {
        stepNumber: 2,
        title: { ur: 'بیماری یا نظرِ بد پر خود دم کریں', en: 'Perform Self-Ruqyah With Al-Fatihah & Quls' },
        detail: {
          ur: 'درد یا تکلیف کی جگہ دایاں ہاتھ رکھ کر تین بار بسم اللہ اور سات بار “أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ” پڑھیں، اور سورۃ الفاتحہ و معوذتین پڑھ کر دم کریں (مسلم 2202 / بخاری 5736)۔',
          en: 'Place your right hand over pain saying Bismillah thrice and “A’udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir” seven times, and recite Al-Fatihah and Al-Falaq/An-Nas.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'سید الاستغفار کا روزانہ اہتمام', en: 'Recite Sayyidul Istighfar With Conviction' },
        detail: {
          ur: 'صبح اور شام یقین کے ساتھ سید الاستغفار پڑھیں؛ صحیح بخاری (6306) میں اس پر جنت کی عظیم بشارت دی گئی ہے۔',
          en: 'Recite the Master Supplication for Forgiveness (Bukhari 6306) each morning and evening with heartfelt faith.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        2,
        186,
        'اور جب میرے بندے آپ سے میرے متعلق پوچھیں تو بے شک میں قریب ہوں؛ میں پکارنے والے کی دعا قبول کرتا ہوں جب وہ مجھے پکارتا ہے۔',
        'And when My servants ask you, [O Muhammad], concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
        {
          ur: 'اللہ تعالیٰ اور بندے کے درمیان براہِ راست اور بلاواسطہ قربت کا قرآنی اعلان۔',
          en: 'Affirms direct, immediate closeness between Allah and every supplicating believer.',
        }
      ),
      quranRef(
        40,
        60,
        'اور تمہارے رب نے فرمایا: مجھ سے دعا کرو میں تمہاری دعا قبول کروں گا۔',
        'And your Lord says, “Call upon Me; I will respond to you.”',
        {
          ur: 'دعا کو اللہ کا براہِ راست حکم اور قبولیت کا وعدہ قرار دینا۔',
          en: 'Commands calling upon Allah directly with His promise of response.',
        }
      ),
      quranRef(
        17,
        82,
        'اور ہم قرآن میں سے وہ چیز نازل فرماتے ہیں جو مومنوں کے لیے شفا اور رحمت ہے۔',
        'And We send down of the Qur’an that which is healing and mercy for the believers.',
        {
          ur: 'قرآنِ مجید کے روحانی و جسمانی شفا (رقیہ) ہونے کی واضح دلیل۔',
          en: 'Establishes the Qur’an itself as healing and mercy for believers.',
        }
      ),
      quranRef(
        33,
        41,
        'اے ایمان والو! اللہ کا بہت زیادہ ذکر کیا کرو۔',
        'O you who have believed, remember Allah with much remembrance.',
        {
          ur: 'کثرتِ ذکرِ الٰہی کا قرآنی حکم۔',
          en: 'Direct command for abundant remembrance of Allah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-1479', {
        ur: 'دعا کو خود عبادت کا مغز قرار دینے والی صحیح حدیث۔',
        en: 'Clarifies that Dua itself is the essence of worship.',
      }),
      hadithRef('bukhari-6340', {
        ur: 'دعا میں جلد بازی نہ کرنے کی تعلیم تاکہ مایوسی دعا کو نہ روک دے۔',
        en: 'Teaches patience and persistence in Dua without hasty frustration.',
      }),
      hadithRef('bukhari-6306', {
        ur: 'صبح و شام بخشش مانگنے کی سب سے عظیم دعا (سید الاستغفار) کی تعلیم اور فضیلت۔',
        en: 'Preserves the text and immense virtue of Sayyidul Istighfar.',
      }),
      hadithRef('bukhari-5736', {
        ur: 'سورۃ الفاتحہ کے ذریعے صحیح شرعی رقیہ (دم) کرنے کا مسنون ثبوت۔',
        en: 'Authenticates treating illness with Surah Al-Fatihah as lawful Ruqyah.',
      }),
      hadithRef('muslim-6864', {
        ur: 'ذکر و دعا میں چیخ و پکار کے بجائے نرمی، وقار اور اعتدال کی نبوی تعلیم۔',
        en: 'Guides believers to call upon Allah humbly and calmly rather than shouting.',
      }),
    ],
    faqs: [
      {
        id: 'dua-q1',
        question: {
          ur: 'کیا ہر نماز کے بعد اجتماعی طور پر امام کے ساتھ بلند آواز سے دعا مانگنا سنت ہے یا انفرادی دعا؟',
          en: 'Is group loud Dua led by the Imam after every Fard Salah mandatory Sunnah or is individual Dua preferred?',
        },
        answer: {
          ur: 'صحیح احادیث سے ثابت نبی ﷺ کا مستقل طریقہ یہ تھا کہ فرض نماز کے بعد آپ سلام پھیر کر تین بار استغفراللہ، اللھم انت السلام، آیۃ الکرسی اور تسبیح فاطمی پڑھتے اور انفرادی طور پر اپنی حاجات اللہ سے مانگتے؛ ہر فرض نماز کے بعد لازمی اجتماعی دعا کا التزام عہدِ نبوی سے ثابت نہیں (سوائے تعلیمِ دعا یا کبھی کسی خاص موقع کے)۔ اس لیے انفرادی اذکار اور خشوع سے ذاتی دعا کو معمول بنانا سنتِ نبوی کے عین مطابق ہے۔',
          en: 'Prophetic Sunnah after Fard Salah consists of saying Astaghfirullah thrice, Allahumma antas-Salam, Ayat al-Kursi, Tasbih Fatimi, and personal silent Dua. Treating loud Imam-led group Dua after every obligatory prayer as a fixed Sunnah lacks explicit prophetic evidence, so personal remembrance and quiet individual Dua follow the clearest Sunnah.',
        },
        reference: 'Sahih Muslim 591–595',
      },
      {
        id: 'dua-q2',
        question: {
          ur: 'کیا اپنی مادری زبان (اردو/انگریزی) میں دعا مانگنا جائز ہے یا صرف عربی میں؟',
          en: 'Can I make Dua in Urdu or English outside the formal prayer?',
        },
        answer: {
          ur: 'بالکل! نماز سے باہر اپنی مادری زبان میں دل کے پورے جذبات کے ساتھ اللہ سے بات کرنا اور دعا مانگنا انتہائی عمدہ اور جائز ہے۔ عربی کی مسنون دعائیں حفظ کر کے مانگنا سب سے جامع و بابرکت ہے، اور ساتھ اپنی زبان میں بھی مانگنا بہت اچھا ہے۔',
          en: 'Completely permissible! Outside formal Salah, speaking to Allah intimately from your heart in Urdu, English, or any language you understand best is deeply rewarding alongside memorized prophetic Arabic Duas.',
        },
        reference: 'Fiqh Consensus',
      },
      {
        id: 'dua-q3',
        question: {
          ur: 'کیا قرآنِ مجید سے دم (رقیہ) کرنے کا معاوضہ یا فیس لینا جائز ہے؟',
          en: 'Is charging modest compensation for legitimate Quranic Ruqyah ever mentioned in Hadith?',
        },
        answer: {
          ur: 'صحیح بخاری (5736) کے واقعے میں بوقتِ علاج و خدمت ہدیہ لینے کی گنجائش نکلی ہے، تاہم آج کل پیشہ ور عاملوں نے اسے کاروبار اور لوٹ مار کا ذریعہ بنا لیا ہے۔ ہر مسلمان کے لیے خود اپنے اوپر اور اپنے اہلِ خانہ پر قرآن پڑھ کر دم کرنا سب سے زیادہ مؤثر، سنت اور مفت طریقہ ہے۔',
          en: 'While Bukhari 5736 notes a historic case of a gift after healing, commercializing Ruqyah has led to widespread exploitation today. Reciting Qur’an directly over yourself and your family is the purest, most effective, and free prophetic remedy.',
        },
        reference: 'Sahih al-Bukhari 5736',
      },
      {
        id: 'dua-q4',
        question: {
          ur: 'کسی خاص وظیفے کو مخصوص تعداد (مثلاً 1100 یا سوا لاکھ بار) پڑھنے کی شرعی حیثیت کیا ہے؟',
          en: 'What is the ruling on inventing unverified fixed-count Wazifas like 1,100 or 125,000 repetitions?',
        },
        answer: {
          ur: 'ذکر کی جو تعدادیں احادیث میں مقرر ہیں (جیسے 33 بار سبحان اللہ، 100 بار استغفار یا 3 بار معوذتین) وہی افضل اور کافی ہیں۔ اپنے پاس سے غیر ثابت اعداد، مخصوص راتوں یا سخت شرائط کو لازم قرار دینا سنت کا طریقہ نہیں؛ دل کی حاضری کے ساتھ مسنون اذکار پڑھیں۔',
          en: 'Stick to the blessed counts taught in authentic Hadith (such as 33x Tasbih, 100x Istighfar, 3x Quls). Assigning invented mystical counts or rigid conditions is unnecessary; presence of heart matters most.',
        },
        reference: 'Sunnah Methodology',
      },
      {
        id: 'dua-q5',
        question: {
          ur: 'نظرِ بد لگنے پر کیا عمل کیا جائے؟',
          en: 'What is the prophetic remedy if someone is affected by the evil eye (Nazar)?',
        },
        answer: {
          ur: 'نظرِ بد حق ہے (بخاری 5740)۔ اس سے بچاؤ کے لیے دوسروں کی اچھی چیز دیکھ کر “مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ / بَارَكَ اللَّهُ” کہیں، اور متاثرہ شخص پر معوذتین، سورۃ الفاتحہ اور نبی ﷺ کی دعا (“أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ”) پڑھ کر دم کریں۔',
          en: 'The evil eye is real (Bukhari 5740). Prevent harming others by saying “Allāhumma bārik” upon seeing blessings, and treat affected people with Al-Fatihah, Al-Falaq, An-Nas, and the authentic Dua of protection (Bukhari 3371).',
        },
        reference: 'Sahih al-Bukhari 5740 & 3371',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'دعا میں “اے اللہ! اگر تیرا دل چاہے تو بخش دے” جیسے مشروط جملے کہنا۔',
          en: 'Saying in Dua, “O Allah, forgive me if You will.”',
        },
        correction: {
          ur: 'نبی ﷺ نے فرمایا کہ عزم اور پختہ یقین کے ساتھ مانگو (یوں نہ کہو کہ اگر چاہے تو دے)، کیونکہ اللہ پر کوئی دباؤ ڈالنے والا نہیں (بخاری 6339)۔',
          en: 'The Prophet ﷺ instructed asking firmly with conviction and never adding “if You wish,” for nothing compels Allah.',
        },
        reference: 'Sahih al-Bukhari 6339',
      },
      {
        mistake: {
          ur: 'بیماری یا پریشانی میں غیر شرعی عاملوں، باباؤں اور کالے جادو یا تعویذوں کے چکر میں پڑنا۔',
          en: 'Visiting fortune-tellers, magicians, or dubious spiritualists when distressed.',
        },
        correction: {
          ur: 'جادوگر یا کاہن کے پاس جا کر اس کی تصدیق کرنا ایمان کے منافی ہے؛ صرف اللہ سے دعا، مسنون رقیہ اور مستند طبی علاج اختیار کریں۔',
          en: 'Consulting occult practitioners is strictly forbidden; seek Allah’s help through valid Ruqyah and proper medical care.',
        },
        reference: 'Sahih Muslim 2230',
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'النور مسنون دعائیں', en: 'Verified Masnoon Duas Collection' },
        body: {
          ur: 'صبح و شام، سفر، نیند، کھانے اور پریشانی کی تمام مستند عربی دعائیں ترجمے کے ساتھ النور کے “مسنون دعائیں” سیکشن میں پڑھ سکتے ہیں۔',
          en: 'Explore Al Noor’s verified Masnoon Duas library for ready-to-read morning, evening, travel, and healing supplications with translation.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Dua ke adaab masnoon ruqyah dam azkar',
      'Dua, Daily Adhkar & Masnoon Ruqyah — Verified Teachings',
      'verified'
    ),
    relatedTools: [
      {
        to: '/library/duas',
        icon: 'ri-hand-heart-line',
        label: { ur: 'مسنون دعائیں کھولیں', en: 'Open Masnoon Duas' },
      },
    ],
    lastVerified: '2026-12-15',
  },

  // 32. EDUCATION, WORKPLACE & SOCIAL MEDIA ETHICS
  {
    id: 'social-media-tasweer-aur-digital-ikhlaqiyat',
    categoryId: 'taleem-rozgar-social-media',
    subcategoryId: 'social-media-digital',
    title: {
      ur: 'تعلیم، روزگار، امتحان میں نقل، کاپی رائٹ، آن لائن کمائی اور سوشل میڈیا اخلاقیات',
      en: 'Education, Employment, Exam Honesty, Copyright, Online Earning & Social Media Ethics',
    },
    shortSubtitle: {
      ur: 'دینی معلومات کی تصدیق (تبین)، امتحانی دیانت، سافٹ ویئر کاپی رائٹ، ڈیجیٹل حیا، تصاویر اور سوشل میڈیا کے آداب',
      en: 'Verifying forwarded religious posts (Qur’an 49:6), anti-cheating, IP/copyright respect, Halal online income & digital modesty',
    },
    briefIntro: {
      ur: 'آج کے جدید ڈیجیٹل دور میں ہماری زندگی کا بڑا حصہ تعلیمی اداروں، دفتروں اور سوشل میڈیا پلیٹ فارمز پر گزرتا ہے۔ شریعت کے ابدی اصول—جیسے سچائی، امانتداری، بے حیائی سے اجتناب، کاپی رائٹ اور علم و خبر کی تحقیق—آن لائن دنیا میں بھی اتنے ہی لاگو ہوتے ہیں جتنے حقیقی دنیا میں۔ اس مضمون میں طلباء، ملازمین اور سوشل میڈیا صارفین کے لیے واضح فقہی و اخلاقی رہنمائی پیش کی گئی ہے۔',
      en: 'Modern believers spend significant time studying, working remotely, and engaging on digital platforms. Islam’s timeless ethics—honesty, verifying news, modesty, and respecting others’ property—apply just as strictly online as offline. This guide covers student integrity against exam cheating, intellectual property rights, verifying viral religious posts, digital imagery considerations, and ethical social media conduct.',
    },
    explanationSections: [
      {
        id: 'student-work-ip-honesty',
        heading: {
          ur: 'طلباء و ملازمین کی دیانت، امتحان میں نقل اور کاپی رائٹ کے حقوق',
          en: 'Student & Workplace Integrity, Anti-Cheating & Copyright Respect',
        },
        body: {
          ur: 'صحیح مسلم کی مشہور حدیث “مَنْ غَشَّ فَلَيْسَ مِنَّا” (جس نے دھوکہ دیا وہ ہم میں سے نہیں) ہر قسم کے دھوکے—خواہ امتحان میں نقل ہو، جعلی ڈگری یا تجربہ سرٹیفکیٹ ہو، یا دفتر کے کام میں خیانت—کو حرام قرار دیتی ہے۔ اسی طرح کسی مصنف، سافٹ ویئر ڈویلپر یا کمپنی کی محنت (کاپی رائٹ) کو ان کی اجازت کے بغیر چوری کر کے کمرشل فائدے یا تقسیم کے لیے استعمال کرنا حق تلفی ہے۔',
          en: 'The prophetic principle “Whoever cheats is not one of us” (Sahih Muslim 101) covers exam cheating, plagiarizing assignments, forging CVs, and falsifying work logs equally. Likewise, contemporary Fiqh councils recognize intellectual property (books, software, creative works) as protected legal property whose paid rights must not be pirated.',
        },
        bullets: [
          {
            ur: 'امتحان میں نقل: نقل کے ذریعے حاصل کی گئی ڈگری اور اس سے ملنے والی ملازمت کی کمائی پر بھی حلال و حرام کا سنجیدہ سوال اٹھتا ہے؛ محنت اور سچائی ہی برکت کی ضامن ہے۔',
            en: 'Exam Dishonesty: Cheating deceives employers and society about genuine competence—putting future work integrity at risk.',
          },
          {
            ur: 'کاپی رائٹ اور پائریٹڈ سافٹ ویئر: مصنف یا ڈویلپر کی صریح اجازت کے بغیر پائریٹڈ کورسز، کتابیں یا پیڈ سافٹ ویئر بیچنا یا چوری کرنا شرعی حقوقِ ملکیت کے خلاف ہے۔ مفت/اوپن سورس یا جائز لائسنس یافتہ وسائل استعمال کریں۔',
            en: 'Intellectual Property: Pirating paid software, courses, or books violates legitimate ownership rights; prefer licensed tools or open-source alternatives.',
          },
          {
            ur: 'آن لائن کمائی و تعامل: فری لانسنگ، ای-کامرس اور ایجوکیشنل کونٹینٹ مکمل جائز ہے بشرطیکہ کام خود حلال ہو اور جوا، سود، فحاشی یا جعلی ریویوز شامل نہ ہوں۔',
            en: 'Online Income: Freelancing, tutoring, software engineering, and e-commerce are fully Halal when avoiding prohibited niches, fake reviews, or deceptive clicks.',
          },
        ],
      },
      {
        id: 'social-media-verify-digital-ethics',
        heading: {
          ur: 'سوشل میڈیا پر دینی پوسٹ کی تصدیق (تبین) اور ڈیجیٹل اخلاقیات',
          en: 'Verifying Religious Posts (49:6), Digital Modesty & Privacy',
        },
        body: {
          ur: 'سوشل میڈیا پر سب سے بڑا فتنہ “کاپی پیسٹ” اور بغیر تحقیق کے من گھڑت حدیثیں، جعلی وظائف یا کسی مسلمان پر تہمتیں “ثواب سمجھ کر” آگے فارورڈ کر دینا ہے۔ قرآن (۴۹:۶) ہمیں ہر خبر کی تحقیق (تبین) کا حکم دیتا ہے اور صحیح حدیث خبردار کرتی ہے کہ آدمی کے جھوٹا ہونے کے لیے اتنا ہی کافی ہے کہ وہ ہر سنی سنائی بات بغیر تحقیق آگے بیان کر دے (ابو داؤد 4992)۔',
          en: 'A widespread digital pitfall is blindly forwarding fabricated Hadith, dubious viral chains, or unverified gossip. Qur’an 49:6 mandates careful verification (Tabayyun), and authentic Hadith warn that repeating everything heard without checking suffices for falsehood.',
        },
        bullets: [
          {
            ur: 'دینی پوسٹ شیئر کرنے کا اصول: جب تک صحیح حوالہ (مثلاً قرآن کی سورۃ و آیت نمبر، یا بخاری/مسلم کا تصدیق شدہ نمبر) معلوم نہ ہو، نبی ﷺ کی طرف منسوب کوئی جملہ ہرگز شیئر نہ کریں۔',
            en: 'Verify Before Sharing: Never attribute unverified quotes to the Prophet ﷺ until confirming an authentic reference—false attribution carries grave warning.',
          },
          {
            ur: 'ڈیجیٹل حیا و پرائیویسی: کسی کی نجی تصاویر، چیٹ یا ویڈیو اس کی اجازت کے بغیر لیک کرنا یا میمز بنا کر تضحیک کرنا سخت حرام، غیبت اور تجسس ہے۔',
            en: 'Privacy & Modesty: Leaking private messages/photos or creating humiliating memes breaks Qur’anic bans on spying and mockery.',
          },
          {
            ur: 'ڈیجیٹل فوٹوگرافی پر علماء کا موقف: مجسمہ سازی اور جاندار کی ہاتھ سے بنی عبادتی یا تعظیمی تصویریں احادیث (بخاری 5950) میں سخت ممنوع ہیں؛ جبکہ کیمرہ/اسکرین کی ڈیجیٹل تصویر کو کئی معاصر فقہاء آئینے کے عکس کے مشابہ قرار دے کر تعلیمی، شناختی اور جائز مقاصد میں مباح مانتے ہیں—بشرطیکہ اس میں بے حیائی، فحاشی یا شرک و تعظیم نہ ہو۔',
            en: 'Digital Imagery Note: While sculpting and idolatrous/hand-drawn portraits of animate beings face strict prohibition in Hadith (Bukhari 5950), many contemporary scholars permit non-immodest digital photography/video (likened to mirror reflections) for ID, education, and lawful communication—never for immodesty or reverence.',
          },
        ],
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'کوئی بھی دینی پوسٹ فارورڈ کرنے سے پہلے چیک کریں', en: 'Apply the 10-Second Verification Check' },
        detail: {
          ur: '“10 لوگوں کو شیئر کریں ورنہ نقصان ہوگا” جیسے تمام جعلی میسجز کو فوراً ڈیلیٹ کر دیں اور النور کی قرآن و حدیث لائبریری سے اصل حوالہ چیک کریں۔',
          en: 'Delete superstitious “forward to 10 people” chain messages immediately, and verify Quran/Hadith texts inside Al Noor before sharing.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'نظر اور اسکرین ٹائم کی حفاظت', en: 'Guard Your Gaze & Filter Feeds Responsibly' },
        detail: {
          ur: 'سوشل میڈیا الگورتھم سے بچنے کے لیے غیر اخلاقی پیجز ان فالو کریں اور وقتِ قیمتی کو علم، ہنر اور خاندان پر صرف کریں۔',
          en: 'Actively mute/unfollow immodest or toxic accounts, protecting your eyes, heart, and precious hours.',
        },
      },
      {
        stepNumber: 3,
        title: { ur: 'پیشہ ورانہ اور تعلیمی دیانتداری', en: 'Submit Honest Work & Respect Licenses' },
        detail: {
          ur: 'امتحان، اسائنمنٹ اور کلائنٹ پروجیکٹس میں نقل یا چوری کے بجائے اپنی سچی محنت پیش کریں۔',
          en: 'Refuse academic plagiarism, exam cheating, or pirated software, trusting Allah to bless honest effort.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        49,
        6,
        'اے ایمان والو! اگر تمہارے پاس کوئی فاسق کوئی خبر لے کر آئے تو خوب تحقیق کر لیا کرو، کہیں ایسا نہ ہو کہ تم نادانی میں کسی قوم کو نقصان پہنچا بیٹھو اور پھر اپنے کیے پر پشیمان ہو۔',
        'O you who have believed, if there comes to you a disobedient one with information, investigate, lest you harm a people out of ignorance and become, over what you have done, regretful.',
        {
          ur: 'سوشل میڈیا کے دور میں خبر اور پوسٹ شیئر کرنے سے پہلے تحقیق (تبین) کا بنیادی قرآنی قانون۔',
          en: 'The supreme Quranic rule of fact-checking and verification before spreading any report.',
        }
      ),
      quranRef(
        17,
        36,
        'اور جس بات کا تمہیں علم نہ ہو اس کے پیچھے نہ پڑو؛ بے شک کان، آنکھ اور دل ان سب کے بارے میں بازپرس ہوگی۔',
        'And do not pursue that of which you have no knowledge. Indeed, the hearing, the sight and the heart - about all those [one] will be questioned.',
        {
          ur: 'انسان کی آنکھ، کان اور ڈیجیٹل استعمال پر اللہ کے حضور جواب دہی کا شعور۔',
          en: 'Reminds believers of accountability for everything watched, heard, typed, and shared.',
        }
      ),
      quranRef(
        24,
        19,
        'بے شک جو لوگ یہ چاہتے ہیں کہ ایمان والوں میں بے حیائی پھیلے ان کے لیے دنیا و آخرت میں دردناک عذاب ہے۔',
        'Indeed, those who like that immorality should be spread [or publicized] among those who have believed will have a painful punishment in this world and the Hereafter.',
        {
          ur: 'انٹرنیٹ پر فحاشی، اسکینڈلز اور بے حیائی پھیلانے یا فارورڈ کرنے کی سنگین وعید۔',
          en: 'Severely warns against circulating scandals, gossip, or immodest content among believers.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('abudawud-4992', {
        ur: 'بغیر تحقیق کے ہر سنی سنائی بات آگے پھیلا دینے کو جھوٹ میں شمار کرنے والی صحیح حدیث۔',
        en: 'Warns directly that passing along everything heard without verification makes a person guilty of falsehood.',
      }),
      hadithRef('bukhari-5950', {
        ur: 'تصویر کشی کی حدود و احتیاط پر کلاسیکی حدیثی بنیاد جس کی روشنی میں علماء بت پرستی و بے حیائی سے بچاؤ کی تعلیم دیتے ہیں۔',
        en: 'Classical narration framing scholarly caution regarding prohibited image-making versus permissible digital media.',
      }),
    ],
    faqs: [
      {
        id: 'dig-q1',
        question: {
          ur: 'کیا واٹس ایپ پر “اس پوسٹ کو آگے نہ بھیجا تو نقصان ہوگا” والے میسجز سچ ہوتے ہیں؟',
          en: 'Are messages threatening misfortune if not forwarded to 10 contacts true?',
        },
        answer: {
          ur: 'یہ سو فیصد جھوٹ اور ذہنی بلیک میلنگ ہے! نفع اور نقصان صرف اللہ کے اختیار میں ہے؛ ایسے جھوٹے زنجیری پیغامات پر یقین رکھنا توہم پرستی اور توکل کے خلاف ہے، انہیں فوراً روک دیں۔',
          en: '100% false superstition! Benefit and harm rest exclusively with Allah; never forward manipulative chain messages.',
        },
        reference: 'Qur’an 10:107 & Abu Dawud 4992',
      },
      {
        id: 'dig-q2',
        question: {
          ur: 'کیا موبائل پر آن لائن کمائی میں یوٹیوب یا ویب سائٹ کے اشتہارات سے پیسے کمانا جائز ہے؟',
          en: 'Is earning revenue from YouTube or website ads Halal?',
        },
        answer: {
          ur: 'اگر آپ کا اپنا مواد مفید اور حلال ہو (تعلیم، ٹیک، جائز معلومات) اور ایڈز کنٹرول سیٹنگز کے ذریعے سودی بینکوں، جوئے، شراب اور بے حیائی کے اشتہارات بلاک کر دیے جائیں تو اس کی کمائی جائز ہے؛ البتہ ناجائز یا فحش اشتہارات کی کمائی سے پرہیز و صدقہ تطہیر ضروری ہے۔',
          en: 'Permissible when your own content is ethical/beneficial AND you actively filter/block prohibited ad categories (gambling, interest, alcohol, immodesty) as far as platform controls permit.',
        },
        reference: 'Contemporary Islamic Finance Rulings',
      },
      {
        id: 'dig-q3',
        question: {
          ur: 'کیا بغیر لائسنس کے چوری شدہ (کریک) سافٹ ویئر یا پیڈ ایپس استعمال کرنا جائز ہے؟',
          en: 'Is downloading cracked paid software or pirated paid courses allowed?',
        },
        answer: {
          ur: 'جس سافٹ ویئر یا کورس کے حقوق اس کے مالک نے محفوظ رکھے ہوں اور وہ اسے فروخت کرتا ہو، اسے کریک یا چوری سے حاصل کرنا حقِ ملکیت کی خلاف ورزی ہے۔ متبادل کے طور پر ہمیشہ قانونی مفت یا اوپن سورس سافٹ ویئر استعمال کریں۔',
          en: 'Bypassing paid software licenses or sharing pirated commercial courses infringes the creator’s rightful intellectual property; rely on legitimate free or open-source software.',
        },
        reference: 'OIC Islamic Fiqh Academy Resolution on IP',
      },
      {
        id: 'dig-q4',
        question: {
          ur: 'دوسرے مذہبی فرقوں یا مخالفین پر سوشل میڈیا کمنٹس میں گالی گلوچ اور طنز کرنے کا حکم کیا ہے؟',
          en: 'How should a Muslim handle religious disagreements in social media comments?',
        },
        answer: {
          ur: 'قرآن (16:125 اور 6:108) ہمیں حکمت، عمدہ نصیحت اور بااخلاق دلائل کے ساتھ بات کرنے کا حکم دیتا ہے اور گالی گلوچ سے سختی سے منع کرتا ہے۔ حق بات ہمیشہ ادب، دلیل اور وقار سے کہی جائے تاکہ فتنہ نہیں بلکہ اصلاح ہو۔',
          en: 'Qur’an 16:125 and 6:108 forbid insults and command reasoning with wisdom, good character, and evidence—harshness repels hearts.',
        },
        reference: 'Qur’an 16:125 & 6:108',
      },
      {
        id: 'dig-q5',
        question: {
          ur: 'کیا مخلوط یونیورسٹی یا دفتر میں کام/پڑھائی کرنا جائز ہے؟',
          en: 'What guidelines apply to studying or working in co-educational universities or offices?',
        },
        answer: {
          ur: 'اگر حلال تعلیم یا رزق کی حقیقی ضرورت ہو تو شرعی حیا و پردے، نگاہ کی حفاظت اور وقار کے حدود (بلا ضرورت بے تکلف گپ شپ یا خلوت سے اجتناب) کی مکمل پابندی کے ساتھ تعلیم و روزگار حاصل کرنا جائز ہے۔',
          en: 'When necessary for beneficial education or lawful livelihood, remain strictly professional, uphold modest attire, guard the gaze, and avoid unnecessary casual mixing or seclusion.',
        },
        reference: 'Qur’an 24:30–31',
      },
    ],
    commonMistakes: [
      {
        mistake: {
          ur: 'فیک آئی ڈی بنا کر دوسروں کی پوسٹس پر گالیاں دینا یا کردار کشی کرنا یہ سمجھ کر کہ کوئی نہیں دیکھ رہا۔',
          en: 'Using anonymous or fake accounts to abuse or slander people online.',
        },
        correction: {
          ur: 'نام چھپانے سے فرشتے لکھنا بند نہیں کرتے اور اللہ سب دیکھ رہا ہے؛ آن لائن گالی اور بہتان بھی وہی کبیرہ گناہ ہیں۔',
          en: 'Anonymity never hides deeds from Allah or His recording angels; online slander carries full accountability.',
        },
        reference: 'Qur’an 50:18',
      },
      {
        mistake: {
          ur: 'بغیر حوالہ پڑھے جذباتی ویڈیوز یا اقوال کو “حدیثِ رسول ﷺ” لکھ کر شیئر کر دینا۔',
          en: 'Sharing inspirational quotes or emotional stories labeled as “Hadith” without checking.',
        },
        correction: {
          ur: 'نبی ﷺ پر جھوٹی بات منسوب کرنے کی وعید انتہائی سخت ہے (بخاری 107)؛ ہمیشہ مستند کتاب سے تصدیق کریں۔',
          en: 'Falsely attributing unverified statements to the Prophet ﷺ incurs grave warning (Bukhari 107); verify authentic sources first.',
        },
        reference: 'Sahih al-Bukhari 107',
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'ڈیجیٹل تصاویر اور ویڈیوز میں احتیاط', en: 'Balanced Approach to Digital Photos & Videos' },
        body: {
          ur: 'جہاں ایک طرف اکثر معاصر علماء تعلیمی و مباح ڈیجیٹل تصاویر کو جائز کہتے ہیں وہیں کچھ اہلِ علم تقویٰ کے پیشِ نظر بلا ضرورت جاندار کی تصاویر شائع کرنے سے احتیاط کا مشورہ دیتے ہیں—دونوں صورتوں میں فحاشی اور نمود و نمائش سے بچنا متفقہ طور پر لازم ہے۔',
          en: 'While contemporary scholars generally allow beneficial/educational digital photography and video, maintaining modesty and avoiding vanity/excess remains essential across all opinions.',
        },
      },
    ],
    researchSources: makeResearchSources(
      'Social media tasweer verification cheating copyright',
      'Social Media Ethics, Verification & Education — Lectures',
      'verified'
    ),
    lastVerified: '2026-12-15',
  },
  ...GROUP_4_MORE_ARTICLES,
];
