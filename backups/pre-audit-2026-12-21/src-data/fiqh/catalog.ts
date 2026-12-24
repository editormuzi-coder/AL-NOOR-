import type {
  BilingualText,
  FiqhMasterCategory,
  FiqhPublicationStatus,
  FiqhTopicCatalogItem,
  FiqhVideoResearchStatus,
} from '@/src/types/fiqh';

export const FIQH_MASTER_CATEGORIES: FiqhMasterCategory[] = [
  {
    id: 'taharat-aur-paki',
    order: 1,
    code: '01',
    icon: 'ri-drop-line',
    title: { ur: 'طہارت اور پاکی', en: 'Taharat (Purification)' },
    subtitle: {
      ur: 'وضو، غسل، تیمم، استنجاء، نجاستوں کی صفائی اور موزوں و پٹی پر مسح کے احکام',
      en: 'Wudu, Ghusl, Tayammum, Istinja, impurity removal & wiping over socks/bandages',
    },
    subcategories: [
      {
        id: 'wuzu',
        categoryId: 'taharat-aur-paki',
        order: 1,
        title: { ur: 'وضو کے مسائل', en: 'Wuzu (Ablution)' },
        description: {
          ur: 'وضو کا مسنون طریقہ، شرائط، فرائض، نواقض، وسوسے اور پانی کے استعمال کے احکام',
          en: 'Sunnah method, conditions, pillars, nullifiers, doubts & water usage',
        },
      },
      {
        id: 'ghusl',
        categoryId: 'taharat-aur-paki',
        order: 2,
        title: { ur: 'غسل کے احکام', en: 'Ghusl (Ritual Bath)' },
        description: {
          ur: 'غسلِ جنابت، فرائض و سنتیں، عام غلطیاں اور غسل کے بعد وضو کے مسائل',
          en: 'Full purification bath, obligatory pillars, Sunnah order & post-Ghusl Wudu',
        },
      },
      {
        id: 'tayammum',
        categoryId: 'taharat-aur-paki',
        order: 3,
        title: { ur: 'تیمم کے مسائل', en: 'Tayammum (Dry Purification)' },
        description: {
          ur: 'تیمم کا مسنون طریقہ، پانی نہ ملنے، بیماری کی صورت اور تیمم توڑنے والے امور',
          en: 'Method of Tayammum, water unavailability, illness & nullifiers',
        },
      },
      {
        id: 'taharat-additional',
        categoryId: 'taharat-aur-paki',
        order: 4,
        title: { ur: 'طہارت کے مزید مسائل', en: 'Additional Purification Rulings' },
        description: {
          ur: 'استنجاء، منی و مذی، کپڑوں کی پاکی، زخم و پٹی، موزوں پر مسح اور بیت الخلا کے آداب',
          en: 'Istinja, discharges, purifying clothes, wounds, socks Masah & toilet etiquette',
        },
      },
    ],
  },
  {
    id: 'namaz',
    order: 2,
    code: '02',
    icon: 'ri-moon-clear-line',
    title: { ur: 'نماز (صلوٰۃ)', en: 'Namaz (Salah / Prayer)' },
    subtitle: {
      ur: 'نماز کی فرضیت، مسنون طریقہ، غلطیوں کی اصلاح، سجدہ سہو، پنجگانہ و جمعہ و نوافل',
      en: 'Conditions, prophetic method, correcting mistakes, Sajda-e-Sahw, daily & voluntary prayers',
    },
    subcategories: [
      {
        id: 'namaz-basics',
        categoryId: 'namaz',
        order: 1,
        title: { ur: 'نماز کی بنیادی معلومات', en: 'Foundations of Salah' },
        description: {
          ur: 'فرضیت و اہمیت، شرائط، نبی ﷺ کا طریقہ نماز، اوقات اور فرائض و واجبات',
          en: 'Obligation, conditions, complete Sunnah method, timings & pillars',
        },
      },
      {
        id: 'namaz-mistakes',
        categoryId: 'namaz',
        order: 2,
        title: { ur: 'نماز میں غلطیاں اور سجدہ سہو', en: 'Mistakes in Salah & Sajda-e-Sahw' },
        description: {
          ur: 'رکعت، رکوع، سجدہ، قراءت یا تشہد کی غلطی، شک و وسوسے اور سجدہ سہو کا طریقہ',
          en: 'Handling forgotten rakats, Ruku/Sajdah errors, Imam mistakes & Sajda-e-Sahw',
        },
      },
      {
        id: 'namaz-types',
        categoryId: 'namaz',
        order: 3,
        title: { ur: 'نماز کی مختلف اقسام', en: 'Types of Prayers' },
        description: {
          ur: 'فجر تا عشاء، وتر، جمعہ، عیدین، سنن و نوافل، تہجد، استخارہ اور صلوٰۃ التوبہ',
          en: 'Five daily prayers, Witr, Jumuah, Eid, Sunnah, Tahajjud, Istikhara & Tawbah',
        },
      },
      {
        id: 'namaz-additional',
        categoryId: 'namaz',
        order: 4,
        title: { ur: 'نماز کے اضافی مسائل', en: 'Additional Prayer Topics' },
        description: {
          ur: 'قضا نماز، قصر و جمع، بیماری میں نماز، جماعت و امامت، خواتین و ممنوع اوقات',
          en: 'Missed prayers, travel Qasr, illness, Jamaat, Imamat, forbidden times & purity',
        },
      },
    ],
  },
  {
    id: 'roza',
    order: 3,
    code: '03',
    icon: 'ri-contrast-2-line',
    title: { ur: 'روزہ اور رمضان', en: 'Roza & Ramadan (Fasting)' },
    subtitle: {
      ur: 'روزے کی فرضیت، سحری و افطار، مفسداتِ روزہ، قضا، فدیہ، کفارہ، اعتکاف اور نفلی روزے',
      en: 'Obligation of fasting, Suhoor/Iftar, invalidators, Qaza, Fidyah, Kaffarah, Itikaf & Nafli fasts',
    },
    subcategories: [
      {
        id: 'roza-essentials',
        categoryId: 'roza',
        order: 1,
        title: { ur: 'روزے کے بنیادی احکام اور نواقض', en: 'Core Rules & What Breaks a Fast' },
        description: {
          ur: 'فرضیت، نیت، سحری و افطار، روزہ توڑنے والی چیزیں، بھول کر کھانا اور جنابت',
          en: 'Intention, Suhoor/Iftar, invalidators, forgetful eating, travel & illness rulings',
        },
      },
      {
        id: 'roza-exemptions-virtues',
        categoryId: 'roza',
        order: 2,
        title: { ur: 'قضا، فدیہ، کفارہ، اعتکاف اور نفلی روزے', en: 'Qaza, Fidyah, Kaffarah, Itikaf & Sunnah Fasts' },
        description: {
          ur: 'حیض و نفاس کے روزے، قضا و فدیہ و کفارہ، آخری عشرہ، شوال و عاشورہ و عرفہ',
          en: 'Make-up fasts, Fidyah, Kaffarah, last 10 nights retreat & recommended fasts',
        },
      },
    ],
  },
  {
    id: 'zakat-aur-sadaqat',
    order: 4,
    code: '04',
    icon: 'ri-hand-coin-line',
    title: { ur: 'زکوٰۃ اور صدقات', en: 'Zakat & Sadaqat (Charity)' },
    subtitle: {
      ur: 'نصاب، قمری سال، سونا چاندی، نقدی و کاروبار، قرض، 8 مصارف، فطرانہ اور صدقہ جاریہ',
      en: 'Nisab, lunar year, gold/silver, cash, business stock, property, 8 recipients & Fitrana',
    },
    subcategories: [
      {
        id: 'zakat-obligations',
        categoryId: 'zakat-aur-sadaqat',
        order: 1,
        title: { ur: 'زکوٰۃ کی فرضیت، نصاب اور قابلِ زکوٰۃ اموال', en: 'Obligation, Nisab & Zakatable Assets' },
        description: {
          ur: 'سونا، چاندی، نقدی، بینک بیلنس، تجارت، پلاٹس، قرض اور حساب کی عام غلطیاں',
          en: 'Gold/silver Nisab, Hawl year, cash, stock, property, debts & calculation mistakes',
        },
      },
      {
        id: 'zakat-recipients-charity',
        categoryId: 'zakat-aur-sadaqat',
        order: 2,
        title: { ur: 'مصارفِ زکوٰۃ، فطرانہ اور صدقات', en: 'Recipients, Fitrana & Voluntary Charity' },
        description: {
          ur: 'زکوٰۃ کے 8 قرآنی مصارف، رشتہ داروں و اداروں کو زکوٰۃ، صدقہ جاریہ اور فطرانہ',
          en: 'Eligible recipients, relatives, organizations, Sadaqah Jariyah & Sadaqah al-Fitr',
        },
      },
    ],
  },
  {
    id: 'hajj-aur-umrah',
    order: 5,
    code: '05',
    icon: 'ri-building-2-line',
    title: { ur: 'حج اور عمرہ', en: 'Hajj & Umrah' },
    subtitle: {
      ur: 'احرام، میقات، عمرہ کا مکمل طریقہ، حج کی اقسام، عرفات، مزدلفہ، رمی اور خواتین کے مسائل',
      en: 'Ihram, Miqat, Umrah guide, Hajj types, Tawaf, Sa’i, Arafah, Rami & women’s issues',
    },
    subcategories: [
      {
        id: 'hajj-rites',
        categoryId: 'hajj-aur-umrah',
        order: 1,
        title: { ur: 'حج کی فرضیت، اقسام اور مناسک', en: 'Hajj Obligation, Types & Rituals' },
        description: {
          ur: 'حج تمتع و قران و افراد، احرام، طواف، سعی، عرفات، مزدلفہ، رمی، قربانی اور حلق',
          en: 'Prerequisites, types, Miqat, Ihram limits, Tawaf, Sa’i, Arafah, Mina & shaving',
        },
      },
      {
        id: 'umrah-women-issues',
        categoryId: 'hajj-aur-umrah',
        order: 2,
        title: { ur: 'عمرہ کا طریقہ، عام غلطیاں اور خواتین کے مسائل', en: 'Umrah Guide, Mistakes & Women’s Rulings' },
        description: {
          ur: 'عمرہ کا مکمل مسنون طریقہ، عام غلطیاں اور خواتین کے حج و عمرہ کے احکام',
          en: 'Step-by-step Umrah, frequent mistakes in pilgrimage & women-specific rules',
        },
      },
    ],
  },
  {
    id: 'qurbani-aqeeqah-eidain',
    order: 6,
    code: '06',
    icon: 'ri-award-line',
    title: { ur: 'قربانی، عقیقہ اور عید', en: 'Qurbani, Aqeeqah & Eid' },
    subtitle: {
      ur: 'قربانی کے احکام، جانور کے عیوب و حصے، گوشت و کھال، عقیقہ اور عید الفطر و عید الاضحیٰ',
      en: 'Qurbani rulings, animal conditions, shares, distribution, Aqeeqah & Eid prayers',
    },
    subcategories: [
      {
        id: 'qurbani',
        categoryId: 'qurbani-aqeeqah-eidain',
        order: 1,
        title: { ur: 'قربانی کے مسائل', en: 'Qurbani' },
        description: {
          ur: 'فرضیت، قرآنی و حدیث دلائل، وقت، جانور کی شرائط و عیوب، حصے، ذبح اور گوشت و کھال',
          en: 'Importance, timings, eligible animals, defects, shares, Sunnah slaughter & meat',
        },
      },
      {
        id: 'aqeeqah',
        categoryId: 'qurbani-aqeeqah-eidain',
        order: 2,
        title: { ur: 'عقیقہ کے مسائل', en: 'Aqeeqah' },
        description: {
          ur: 'عقیقہ کی اہمیت، وقت، جانور، لڑکے اور لڑکی کے جانور کی تعداد اور گوشت کی تقسیم',
          en: 'Significance, 7th day timing, animals for boy/girl & meat distribution',
        },
      },
      {
        id: 'eid',
        categoryId: 'qurbani-aqeeqah-eidain',
        order: 3,
        title: { ur: 'عیدین اور تکبیراتِ تشریق', en: 'Eid Rulings & Etiquette' },
        description: {
          ur: 'عید الفطر و عید الاضحیٰ کے آداب، نمازِ عید، تکبیراتِ تشریق اور مسنون اعمال',
          en: 'Etiquette of both Eids, Eid prayer, Takbeerat-e-Tashreeq & Sunnah practices',
        },
      },
    ],
  },
  {
    id: 'aqeedah-islamic-beliefs',
    order: 7,
    code: '07',
    icon: 'ri-sparkling-2-line',
    title: { ur: 'عقیدہ (اسلامی عقائد)', en: 'Aqeedah (Islamic Beliefs)' },
    subtitle: {
      ur: 'توحید، صفاتِ الٰہی، رسالت، فرشتے، کتب، آخرت، تقدیر، شرک کی پہچان اور سنت و بدعت',
      en: 'Tawheed, Allah’s attributes, Prophethood, angels, Hereafter, Qadr, Shirk & clarifications',
    },
    subcategories: [
      {
        id: 'iman-tawheed',
        categoryId: 'aqeedah-islamic-beliefs',
        order: 1,
        title: { ur: 'توحید اور ارکانِ ایمان', en: 'Tawheed & Articles of Faith' },
        description: {
          ur: 'توحید کی سمجھ، اللہ کی صفات، رسالت، ملائکہ، آسمانی کتب، آخرت اور تقدیر',
          en: 'Tawheed, divine attributes, Messengers, Angels, Scriptures, Hereafter & Qadr',
        },
      },
      {
        id: 'shirk-tawakkul-clarifications',
        categoryId: 'aqeedah-islamic-beliefs',
        order: 2,
        title: { ur: 'شرک، توکل، سنت و بدعت اور غلط فہمیاں', en: 'Shirk, Tawakkul & Clarifying Misconceptions' },
        description: {
          ur: 'شرک کی سمجھ، دعا و عبادت کا تعلق، توکل، رزق، جنت و جہنم، قبر و سنت کی اتباع',
          en: 'Understanding Shirk, pure worship, Tawakkul, Rizq, Qabr & avoiding religious innovations',
        },
      },
    ],
  },
  {
    id: 'nikah-talaq-khandan',
    order: 8,
    code: '08',
    icon: 'ri-hearts-line',
    title: { ur: 'نکاح، طلاق اور خاندانی مسائل', en: 'Nikah, Talaq & Family Law' },
    subtitle: {
      ur: 'نکاح کی شرائط، مہر، ولی و ولیمہ، طلاق، رجوع، خلع، عدت اور خاندانی حقوق',
      en: 'Marriage conditions, Mahr, Wali, Talaq, Ruju, Khula, Iddat & family responsibilities',
    },
    subcategories: [
      {
        id: 'nikah',
        categoryId: 'nikah-talaq-khandan',
        order: 1,
        title: { ur: 'نکاح کے مسائل', en: 'Nikah (Marriage)' },
        description: {
          ur: 'شرائطِ نکاح، مسنون طریقہ، حق مہر، ولی و گواہ، ولیمہ، زبردستی و آن لائن نکاح',
          en: 'Conditions, Sunnah method, Mahr, Wali, witnesses, Walimah & forced marriage prohibition',
        },
      },
      {
        id: 'talaq-khula',
        categoryId: 'nikah-talaq-khandan',
        order: 2,
        title: { ur: 'طلاق اور خلع کے احکام', en: 'Talaq & Khula (Divorce)' },
        description: {
          ur: 'طلاق کا قرآنی تصور، الفاظ، غصہ، ایک و تین طلاق، رجوع، خلع، عدت اور بچوں کے حقوق',
          en: 'Quranic Talaq process, anger, multiple divorces, reconciliation, Khula & Iddat',
        },
      },
      {
        id: 'khandani-masail',
        categoryId: 'nikah-talaq-khandan',
        order: 3,
        title: { ur: 'خاندانی اور معاشرتی حقوق', en: 'Family & Kinship Duties' },
        description: {
          ur: 'شوہر و بیوی، والدین، اولاد کی تربیت، رشتہ داروں، پڑوسیوں، نفقہ اور یتیم کے حقوق',
          en: 'Spousal duties, honoring parents, parenting, relatives, neighbors, maintenance & orphans',
        },
      },
    ],
  },
  {
    id: 'aurton-ke-khas-masail',
    order: 9,
    code: '09',
    icon: 'ri-user-heart-line',
    title: { ur: 'عورتوں کے خاص مسائل', en: "Women's Specific Fiqh" },
    subtitle: {
      ur: 'حیض، نفاس، استحاضہ، قضا روزے، عدت، حجاب، محرم کے ساتھ سفر، حمل اور عبادات',
      en: 'Haiz, Nifas, Istihaza, Qaza fasts, Iddat, Hijab, Mahram travel, pregnancy & worship',
    },
    subcategories: [
      {
        id: 'haiz-nifas-istihaza',
        categoryId: 'aurton-ke-khas-masail',
        order: 1,
        title: { ur: 'حیض، نفاس، استحاضہ اور عدت', en: 'Haiz, Nifas, Istihaza & Iddat' },
        description: {
          ur: 'حیض و نفاس و استحاضہ کی پہچان، غسل، نماز و روزہ، قضا روزے اور عدت کے احکام',
          en: 'Menstruation, postpartum, irregular bleeding, post-cycle Ghusl & Qaza fasts',
        },
      },
      {
        id: 'women-modesty-worship',
        categoryId: 'aurton-ke-khas-masail',
        order: 2,
        title: { ur: 'پردہ، سفر، حمل اور گھریلو و ملازمت کے مسائل', en: 'Modesty, Travel & Daily Rulings' },
        description: {
          ur: 'حجاب و نقاب، لباس و حیا، محرم سفر، حمل میں عبادت، تربیت اور گھر و ملازمت',
          en: 'Hijab & Niqab guidelines, modesty, Mahram travel, pregnancy, parenting & work',
        },
      },
    ],
  },
  {
    id: 'halal-haram-khana',
    order: 10,
    code: '10',
    icon: 'ri-restaurant-line',
    title: { ur: 'حلال، حرام اور کھانا پینا', en: 'Halal, Haram & Food Rulings' },
    subtitle: {
      ur: 'حلال و حرام کی پہچان، ذبیحہ، اجزائے غذا، مشکوک اشیاء، آدابِ طعام، اسراف اور ملاوٹ',
      en: 'Identifying Halal/Haram, Zabiha, food ingredients, drinks, Israf, hospitality & honesty',
    },
    subcategories: [
      {
        id: 'halal-zabiha',
        categoryId: 'halal-haram-khana',
        order: 1,
        title: { ur: 'حلال، حرام اور ذبیحہ کے اصول', en: 'Halal, Haram & Zabiha Rules' },
        description: {
          ur: 'حلال و حرام کی پہچان، شرعی ذبیحہ، کھانے کے اجزاء اور مشکوک اشیاء سے اجتناب',
          en: 'Slaughter requirements, food ingredients, doubtful products & haram income avoidance',
        },
      },
      {
        id: 'food-manners-halal-income',
        categoryId: 'halal-haram-khana',
        order: 2,
        title: { ur: 'کھانے پینے کے آداب اور دیانت', en: 'Eating Etiquette, Israf & Honesty' },
        description: {
          ur: 'پانی و مشروبات، اسراف کی ممانعت، دعوت و مہمان نوازی، ملاوٹ و دھوکہ کی حرمت',
          en: 'Drinking manners, avoiding waste, hospitality & banning food adulteration',
        },
      },
    ],
  },
  {
    id: 'tijarat-business-maali',
    order: 11,
    code: '11',
    icon: 'ri-bank-line',
    title: { ur: 'تجارت، بزنس اور مالی مسائل', en: 'Business, Finance & Trade Rulings' },
    subtitle: {
      ur: 'حلال کمائی، سود و بینک انٹرسٹ، قرض، شراکت، آن لائن کاروبار، ناپ تول اور مزدور کے حقوق',
      en: 'Halal livelihood, Riba, bank interest, loans, trade, freelancing, shares & labor rights',
    },
    subcategories: [
      {
        id: 'trade-riba-loans',
        categoryId: 'tijarat-business-maali',
        order: 1,
        title: { ur: 'حلال کمائی، سود اور قرض کے احکام', en: 'Halal Income, Riba & Loans' },
        description: {
          ur: 'سود و ربا کی حرمت، بینک انٹرسٹ، قرض و فنانسنگ، خرید و فروخت، دھوکہ اور ناپ تول',
          en: 'Prohibition of interest, loans, financing, honest weights & preventing fraud',
        },
      },
      {
        id: 'employment-investments',
        categoryId: 'tijarat-business-maali',
        order: 2,
        title: { ur: 'شراکت، آن لائن کام، شیئرز اور ملازمت', en: 'Partnerships, Digital Work & Employment' },
        description: {
          ur: 'کاروباری شراکت، آن لائن بزنس و فری لانسنگ، کمیشن، شیئرز، پرائز بانڈ، کرایہ و اجرت',
          en: 'Partnerships, e-commerce, freelancing, dividends, prize bonds, property & worker rights',
        },
      },
    ],
  },
  {
    id: 'wirasat-aur-jaidad',
    order: 12,
    code: '12',
    icon: 'ri-pie-chart-2-line',
    title: { ur: 'وراثت اور جائیداد', en: 'Wirasat & Property (Inheritance)' },
    subtitle: {
      ur: 'وراثت کے اصول، ورثاء کے حصے، قرض کی ادائیگی، وصیت، ہبہ اور حق تلفی کی وعید',
      en: 'Quranic shares for sons, daughters, spouses & parents, debts, Wasiyyat & property justice',
    },
    subcategories: [
      {
        id: 'wirasat-shares',
        categoryId: 'wirasat-aur-jaidad',
        order: 1,
        title: { ur: 'وراثت کی بنیاد اور ورثاء کے حصے', en: 'Principles & Heirs’ Fixed Shares' },
        description: {
          ur: 'وارثوں کی پہچان، بیٹا و بیٹی، بیوی و شوہر، والدین اور بہن بھائیوں کے قرآنی حصے',
          en: 'Identifying rightful heirs and fixed Quranic shares from Surah An-Nisa',
        },
      },
      {
        id: 'debts-wasiyyat-property',
        categoryId: 'wirasat-aur-jaidad',
        order: 2,
        title: { ur: 'قرض، وصیت، ہبہ اور وراثت روکنا', en: 'Debts, Wills, Gifts & Denying Heirs' },
        description: {
          ur: 'قرض کی ادائیگی، ایک تہائی وصیت، جائیداد کی تقسیم، زندگی میں ہبہ اور یتیم کا مال',
          en: 'Paying debts first, 1/3 Wasiyyat, distribution, lifetime Hibah & protecting orphans',
        },
      },
    ],
  },
  {
    id: 'janazah-aur-wafat',
    order: 13,
    code: '13',
    icon: 'ri-community-line',
    title: { ur: 'جنازہ اور وفات', en: 'Janazah & Death Rulings' },
    subtitle: {
      ur: 'وفات کے آداب، میت کا غسل و کفن، نمازِ جنازہ، تدفین، قبر، تعزیت اور مرحوم والدین کے حقوق',
      en: 'End-of-life etiquette, washing/shrouding, Janazah prayer, burial, grave & wills/debts',
    },
    subcategories: [
      {
        id: 'janazah-burial',
        categoryId: 'janazah-aur-wafat',
        order: 1,
        title: { ur: 'غسل، کفن، نمازِ جنازہ اور تدفین', en: 'Ghusl, Kafan, Janazah & Burial' },
        description: {
          ur: 'وفات کے آداب، میت کا غسل، کفن، نمازِ جنازہ و دعائیں، دفن کا طریقہ اور قبر کے مسائل',
          en: 'Prophetic funeral rites, 4-Takbir Janazah, prayers, burial method & grave care',
        },
      },
      {
        id: 'condolences-deceased-rights',
        categoryId: 'janazah-aur-wafat',
        order: 2,
        title: { ur: 'تعزیت، قرض و وصیت اور مرحومین کے حقوق', en: 'Condolence, Debts & Deceased Rights' },
        description: {
          ur: 'تعزیت کا مسنون طریقہ، مرحوم کے لیے دعا، قرض و وصیت، فوت شدہ والدین کے حقوق و غلطیاں',
          en: 'Islamic condolences, supplication, settling deceased debts & avoiding funeral innovations',
        },
      },
    ],
  },
  {
    id: 'safar-aur-musafir',
    order: 14,
    code: '14',
    icon: 'ri-flight-takeoff-line',
    title: { ur: 'سفر اور مسافر کے مسائل', en: 'Travel & Traveler Rulings (Safar)' },
    subtitle: {
      ur: 'سفر میں قصر و جمع نماز، روزہ، ٹرین و ہوائی جہاز میں نماز، قبلہ، وضو، محرم اور دعائیں',
      en: 'Qasr & combining prayers, travel fasting, plane/train prayer, Qibla, Wudu & travel duas',
    },
    subcategories: [
      {
        id: 'travel-prayer-fasting',
        categoryId: 'safar-aur-musafir',
        order: 1,
        title: { ur: 'سفر میں نماز اور روزے کے احکام', en: 'Travel Salah & Fasting' },
        description: {
          ur: 'قصر نماز، دو نمازیں جمع کرنا، سفر میں روزہ اور ٹرین و جہاز میں نماز و قبلہ رخ',
          en: 'Shortening 4-rakat prayers, combining prayers, fasting on journeys & transport Salah',
        },
      },
      {
        id: 'travel-purification-etiquette',
        categoryId: 'safar-aur-musafir',
        order: 2,
        title: { ur: 'سفر میں طہارت، محرم اور مسنون آداب', en: 'Purification, Mahram & Travel Adab' },
        description: {
          ur: 'سفر میں وضو و تیمم، خواتین کے لیے محرم، سفر کی دعائیں اور مسافر کے اخلاقی آداب',
          en: 'Wudu/Tayammum on the road, Mahram rulings, authentic travel duas & etiquette',
        },
      },
    ],
  },
  {
    id: 'akhlaq-muashrati-masail',
    order: 15,
    code: '15',
    icon: 'ri-team-line',
    title: { ur: 'اخلاق اور معاشرتی مسائل', en: 'Islamic Ethics & Social Conduct' },
    subtitle: {
      ur: 'جھوٹ، غیبت، بہتان، چغلی، حسد، تکبر، غصہ، معافی، امانت، وعدہ خلافی اور حقوق العباد',
      en: 'Honesty, backbiting, slander, envy, arrogance, anger, forgiveness, trusts & social rights',
    },
    subcategories: [
      {
        id: 'tongue-heart-ethics',
        categoryId: 'akhlaq-muashrati-masail',
        order: 1,
        title: { ur: 'زبان اور دل کی اصلاح', en: 'Purifying Tongue & Character' },
        description: {
          ur: 'جھوٹ، غیبت، بہتان، چغلی، حسد، تکبر، غصہ، بدزبانی اور مذاق میں جھوٹ سے بچاؤ',
          en: 'Avoiding lies, backbiting, slander, tale-bearing, envy, pride & controlling anger',
        },
      },
      {
        id: 'social-rights-conduct',
        categoryId: 'akhlaq-muashrati-masail',
        order: 2,
        title: { ur: 'معاشرتی ذمہ داریاں اور حقوق العباد', en: 'Community Duties & Mutual Rights' },
        description: {
          ur: 'معافی، امانت، ایفائے عہد، حق تلفی سے بچاؤ، پڑوسیوں، مسلمانوں کے حقوق اور سچ کی تصدیق',
          en: 'Mercy, honoring trusts/promises, not usurping rights, neighbors & verifying shared info',
        },
      },
    ],
  },
  {
    id: 'qasam-mannat-tawbah',
    order: 16,
    code: '16',
    icon: 'ri-shield-check-line',
    title: { ur: 'قسم، منت اور توبہ', en: 'Oaths, Vows & Repentance' },
    subtitle: {
      ur: 'قسم کے احکام و کفارہ، منت (نذر) کی اقسام، سچی توبہ، استغفار اور حقوق العباد کی تلافی',
      en: 'Oaths & Kaffarah, valid vows (Nadhr), sincere Tawbah, Istighfar & restoring rights',
    },
    subcategories: [
      {
        id: 'qasam-mannat',
        categoryId: 'qasam-mannat-tawbah',
        order: 1,
        title: { ur: 'قسم اور منت (نذر) کے مسائل', en: 'Oaths & Vows (Nadhr)' },
        description: {
          ur: 'قسم کے مسائل، قسم توڑنے کا کفارہ، غیر ارادی قسم اور منت کی جائز و ناجائز اقسام',
          en: 'Oath conditions, Quranic Kaffarah, accidental oaths & Islamic rules for vows',
        },
      },
      {
        id: 'tawbah-huqooq-ul-ibad',
        categoryId: 'qasam-mannat-tawbah',
        order: 2,
        title: { ur: 'سچی توبہ، استغفار اور تلافی', en: 'Repentance, Istighfar & Restitution' },
        description: {
          ur: 'توبہ النصوح کی شرائط، حقوق العباد کی معافی، استغفار، گناہ کے بعد اصلاح اور حق کی واپسی',
          en: 'Conditions of sincere repentance, forgiving wrongs, returning usurped rights & reform',
        },
      },
    ],
  },
  {
    id: 'masjid-ibadat-additional',
    order: 17,
    code: '17',
    icon: 'ri-home-heart-line',
    title: { ur: 'مسجد اور عبادت کے اضافی مسائل', en: 'Mosque & Additional Worship Rulings' },
    subtitle: {
      ur: 'مسجد کے آداب، تحیۃ المسجد، اذان و اقامت، خطبہ جمعہ، اعتکاف، تلاوتِ قرآن اور سجدہ تلاوت',
      en: 'Mosque etiquette, Tahiyyatul Masjid, Adhan, Khutbah, Quran recitation, Sajda Tilawat & rows',
    },
    subcategories: [
      {
        id: 'masjid-congregation',
        categoryId: 'masjid-ibadat-additional',
        order: 1,
        title: { ur: 'مسجد اور باجماعت آداب', en: 'Mosque & Congregation Etiquette' },
        description: {
          ur: 'مسجد کے آداب، تحیۃ المسجد، اذان و اقامت، امام و مؤذن کے حقوق، صفائی اور صف بندی',
          en: 'Entering mosques cleanly, greeting prayer, Adhan/Iqamah, rows & Jumuah Khutbah adab',
        },
      },
      {
        id: 'quran-dua-itikaf',
        categoryId: 'masjid-ibadat-additional',
        order: 2,
        title: { ur: 'تلاوتِ قرآن، سجدہ تلاوت اور اعتکاف', en: 'Quran Recitation, Sajda Tilawat & Itikaf' },
        description: {
          ur: 'اعتکاف، تلاوتِ قرآن، سجدہ تلاوت کا طریقہ اور دعا کے مسنون آداب',
          en: 'Guidelines for Mosque Itikaf, respectful Quran reading, Sajda Tilawat & prayer etiquette',
        },
      },
    ],
  },
  {
    id: 'libas-safai-personal',
    order: 18,
    code: '18',
    icon: 'ri-shirt-line',
    title: { ur: 'لباس، صفائی اور ذاتی زندگی', en: 'Dress, Hygiene & Personal Life' },
    subtitle: {
      ur: 'ستر و لباس، کپڑوں کی پاکی، موزے و جوتے، جسمانی صفائی، بال و ناخن اور روزمرہ کے آداب',
      en: 'Modest dress & Awrah, clothing purity, personal hygiene, nails/hair, sleep & greeting',
    },
    subcategories: [
      {
        id: 'dress-hygiene',
        categoryId: 'libas-safai-personal',
        order: 1,
        title: { ur: 'ستر، لباس اور جسمانی صفائی', en: 'Modest Dress & Personal Hygiene' },
        description: {
          ur: 'ستر و لباس کے حدود، کپڑوں کی طہارت، جوتے و جرابیں، فطری صفائی اور بال و ناخن کے احکام',
          en: 'Awrah coverage, clean attire, shoes/socks, Sunnah Fitrah hygiene & hair/nail rules',
        },
      },
      {
        id: 'daily-sunnah-etiquette',
        categoryId: 'libas-safai-personal',
        order: 2,
        title: { ur: 'سونے، سلام، گھر اور مہمان نوازی کے آداب', en: 'Daily Sunnah Etiquette' },
        description: {
          ur: 'سونے و جاگنے، سلام و مصافحہ، گھر میں داخل ہونے، مہمان نوازی اور کھانے کے مسنون آداب',
          en: 'Sleep manners, Salam & shaking hands, entering homes with permission & table etiquette',
        },
      },
    ],
  },
  {
    id: 'dua-zikr-ruqyah',
    order: 19,
    code: '19',
    icon: 'ri-hand-heart-line',
    title: { ur: 'دعا، ذکر اور رقیہ (مسنون دم)', en: 'Dua, Dhikr & Masnoon Ruqyah' },
    subtitle: {
      ur: 'دعا کا مسنون طریقہ و قبولیت، صبح و شام کے اذکار، استغفار، مسنون دم اور عام غلطیاں',
      en: 'Prophetic supplication, morning/evening Adhkar, Istighfar, Quranic Ruqyah & healing duas',
    },
    subcategories: [
      {
        id: 'dua-adhkar',
        categoryId: 'dua-zikr-ruqyah',
        order: 1,
        title: { ur: 'دعا کے آداب اور مسنون اذکار', en: 'Dua Etiquette & Daily Adhkar' },
        description: {
          ur: 'دعا کا سنت طریقہ، قبولیت کی شرائط، صبح و شام، سونے و جاگنے، کھانے و سفر کی دعائیں',
          en: 'How to supplicate, acceptance conditions, daily remembrance & Istighfar',
        },
      },
      {
        id: 'masnoon-ruqyah-healing',
        categoryId: 'dua-zikr-ruqyah',
        order: 2,
        title: { ur: 'مسنون رقیہ، بیماری کی دعائیں اور غلطیاں', en: 'Masnoon Ruqyah & Common Errors' },
        description: {
          ur: 'قرآن و صحیح حدیث سے مسنون دم، بیماری کی دعائیں، شرکیہ تعویذ سے بچاؤ اور دعا کی غلطیاں',
          en: 'Quranic healing recitation, illness supplications & avoiding mistakes or un-Islamic charms',
        },
      },
    ],
  },
  {
    id: 'taleem-rozgar-social-media',
    order: 20,
    code: '20',
    icon: 'ri-smartphone-line',
    title: { ur: 'تعلیم، روزگار اور سوشل میڈیا', en: 'Education, Career & Social Media' },
    subtitle: {
      ur: 'ملازمت، طلباء کی ذمہ داریاں، نقل سے بچاؤ، کاپی رائٹ، آن لائن کمائی اور سوشل میڈیا اخلاقیات',
      en: 'Employment, student integrity, no exam cheating, copyright, online work & social media adab',
    },
    subcategories: [
      {
        id: 'education-career',
        categoryId: 'taleem-rozgar-social-media',
        order: 1,
        title: { ur: 'تعلیم، ملازمت اور پیشہ ورانہ دیانت', en: 'Education, Work & Integrity' },
        description: {
          ur: 'ملازمت، طلباء کی ذمہ داریاں، امتحان میں نقل کی حرمت، کاپی رائٹ، آن لائن کمائی و تعامل',
          en: 'Workplace honesty, student ethics, anti-cheating, software copyright & digital commerce',
        },
      },
      {
        id: 'social-media-digital',
        categoryId: 'taleem-rozgar-social-media',
        order: 2,
        title: { ur: 'سوشل میڈیا اور دینی معلومات کی تصدیق', en: 'Social Media & Verifying Content' },
        description: {
          ur: 'سوشل میڈیا مواد کے حدود، بغیر تحقیق دینی باتیں شیئر کرنے سے بچاؤ اور آن لائن لین دین',
          en: 'Ethical content creation, verifying religious posts before forwarding & online safety',
        },
      },
    ],
  },
];

interface TopicSeed {
  id: string;
  cat: string;
  sub: string;
  ur: string;
  en: string;
  sumUr?: string;
  sumEn?: string;
  kw: string[];
  q?: BilingualText[];
  status?: FiqhPublicationStatus;
  research?: FiqhVideoResearchStatus;
  legacy?: string[];
  tool?: string;
  guide?: string;
}

function tItem(s: TopicSeed): FiqhTopicCatalogItem {
  const effectiveStatus: FiqhPublicationStatus = s.status ?? 'published';
  const isPublished = effectiveStatus === 'published';
  return {
    id: s.id,
    categoryId: s.cat,
    subcategoryId: s.sub,
    title: { ur: s.ur, en: s.en },
    summary: {
      ur:
        s.sumUr ??
        (isPublished
          ? `${s.ur} — قرآن و صحیح حدیث اور علمی تحقیق کی روشنی میں مکمل تعلیمی رہنمائی۔`
          : `${s.ur} — قرآن و صحیح حدیث کی روشنی میں تفصیلی تحقیق و تصدیق کا کام جاری ہے۔`),
      en:
        s.sumEn ??
        (isPublished
          ? `${s.en} — Complete educational guide verified from Qur’an & authentic Hadith.`
          : `${s.en} — Catalogued topic; primary evidence and verification currently in progress.`),
    },
    keywords: s.kw,
    featuredQuestions: s.q,
    status: effectiveStatus,
    researchStatus: s.research ?? (isPublished ? 'verified' : 'pending'),
    legacyIds: s.legacy,
    relatedToolPath: s.tool,
    relatedPublishedId: s.guide,
  };
}

const RAW_TOPICS: TopicSeed[] = [
  // =========================================================================
  // 01. TAHARAT (Purification)
  // =========================================================================
  {
    id: 'wuzu-ka-tariqa-ahkam',
    cat: 'taharat-aur-paki',
    sub: 'wuzu',
    ur: 'وضو کا مکمل سنت طریقہ، شرائط، فرائض اور نواقض',
    en: 'Complete Sunnah Method of Wudu, Conditions, Pillars & Nullifiers',
    sumUr: 'مسنون ترتیب، قرآنِ مجید کے چار فرائض، وضو توڑنے والی صورتیں، وسوسے اور پانی کے استعمال کے احکام۔',
    sumEn: 'Step-by-step prophetic ablution, four Quranic pillars, nullifiers, doubts and water conservation.',
    kw: ['wudu', 'wuzu', 'ablution', 'faraiz', 'nawaqiz', 'masah', 'وضو', 'طہارت'],
    q: [
      { ur: 'وضو کے فرض ارکان کون سے ہیں؟', en: 'What are the four obligatory acts of Wudu?' },
      { ur: 'وضو کن چیزوں سے ٹوٹ جاتا ہے؟', en: 'What things break Wudu?' },
      { ur: 'کیا قہقہہ یا خون نکلنے سے وضو ٹوٹتا ہے؟', en: 'Does bleeding or laughing break Wudu?' },
    ],
    status: 'published',
    legacy: ['wudu'],
    tool: '/features/learn',
  },
  { id: 'wuzu-ki-sharaait', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو کی شرائط', en: 'Conditions (Sharaait) of Wudu', kw: ['wudu conditions', 'sharaait wuzu', 'وضو کی شرائط'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'wuzu-faraiz-aur-sunnat', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو کے فرائض اور سنتیں', en: 'Obligatory Pillars & Sunnahs of Wudu', kw: ['faraiz wuzu', 'sunnah wuzu', 'فرائض وضو'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'wuzu-tootne-ki-sooratein', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو ٹوٹنے کی تمام مصدقہ صورتیں', en: 'Verified Nullifiers of Wudu', kw: ['wudu breakers', 'nawaqiz', 'وضو ٹوٹنا'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'wuzu-mein-aam-ghaltiyan', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو میں عام غلطیاں', en: 'Common Mistakes in Wudu', kw: ['wudu mistakes', 'heels', 'وضو کی غلطیاں'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'wuzu-mein-shak-aur-waswase', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو میں شک اور وسوسے', en: 'Doubts & Waswasah During Wudu', kw: ['wudu doubt', 'waswasa', 'وضو میں شک'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'wuzu-mein-pani-ka-istemal', cat: 'taharat-aur-paki', sub: 'wuzu', ur: 'وضو میں پانی کا استعمال اور اسراف سے بچاؤ', en: 'Water Usage & Avoiding Waste in Wudu', kw: ['water waste', 'israf wudu', 'پانی کا اسراف'], guide: 'wuzu-ka-tariqa-ahkam' },

  {
    id: 'ghusl-farz-tariqa-ahkam',
    cat: 'taharat-aur-paki',
    sub: 'ghusl',
    ur: 'غسلِ جنابت کب فرض ہوتا ہے؟ مکمل مسنون طریقہ اور فرائض',
    en: 'Ghusl-e-Janabat: Complete Sunnah Method, Pillars & Rules',
    sumUr: 'غسل فرض ہونے کے اسباب، فرائضِ غسل، نبی ﷺ کا مسنون طریقہ اور غسل کے بعد وضو کے مسائل۔',
    sumEn: 'Causes requiring Ghusl, mandatory acts, prophetic method and whether Wudu is needed after Ghusl.',
    kw: ['ghusl', 'ghusal', 'janabat', 'bath', 'غسل', 'جنابت'],
    q: [
      { ur: 'غسل میں فرض کتنے اور کون سے ہیں؟', en: 'What are the obligatory acts of Ghusl?' },
      { ur: 'کیا مکمل غسل کے بعد الگ وضو ضروری ہے؟', en: 'Is separate Wudu required after a valid Ghusl?' },
    ],
    status: 'published',
    legacy: ['ghusal'],
    tool: '/features/learn',
  },
  { id: 'ghusl-faraiz-aur-sunnat', cat: 'taharat-aur-paki', sub: 'ghusl', ur: 'غسل کے فرائض اور سنتیں', en: 'Obligatory Acts & Sunnahs of Ghusl', kw: ['ghusl faraiz', 'ghusl sunnah', 'فرائض غسل'], guide: 'ghusl-farz-tariqa-ahkam' },
  { id: 'ghusl-mein-aam-ghaltiyan', cat: 'taharat-aur-paki', sub: 'ghusl', ur: 'غسل میں عام غلطیاں', en: 'Common Mistakes in Ghusl', kw: ['ghusl mistakes', 'غسل کی غلطیاں'], guide: 'ghusl-farz-tariqa-ahkam' },
  { id: 'ghusl-ke-baad-wuzu', cat: 'taharat-aur-paki', sub: 'ghusl', ur: 'غسل کے بعد وضو کی ضرورت کے مسائل', en: 'Rulings on Wudu After Performing Ghusl', kw: ['wudu after ghusl', 'غسل کے بعد وضو'], guide: 'ghusl-farz-tariqa-ahkam' },

  {
    id: 'tayammum-aur-mozon-par-masah',
    cat: 'taharat-aur-paki',
    sub: 'tayammum',
    ur: 'تیمم کا طریقہ، بیماری یا پانی نہ ملنے کی صورت اور موزوں پر مسح',
    en: 'Tayammum Method, Illness/No-Water Rules & Wiping Over Socks',
    sumUr: 'قرآن و صحیح احادیث سے تیمم کی مکمل ترتیب، تیمم توڑنے والے امور، موزوں (جرابوں) اور پٹی پر مسح کے احکام۔',
    sumEn: 'Dry ablution procedure, valid excuses (illness/absence of water), nullifiers & wiping on socks/bandages.',
    kw: ['tayammum', 'masah', 'socks', 'khuffain', 'bandage', 'تیمم', 'مسح'],
    q: [
      { ur: 'تیمم کرنے کا صحیح سنت طریقہ کیا ہے؟', en: 'What is the prophetic method of Tayammum?' },
      { ur: 'مقیم اور مسافر کے لیے موزوں پر مسح کی مدت کتنی ہے؟', en: 'How long may a resident and traveler wipe over socks?' },
    ],
    status: 'published',
    tool: '/features/learn',
  },
  { id: 'tayammum-pani-na-milna', cat: 'taharat-aur-paki', sub: 'tayammum', ur: 'پانی نہ ملنے کی صورت میں تیمم', en: 'Tayammum When Water Is Unavailable', kw: ['no water tayammum', 'تیمم'], guide: 'tayammum-aur-mozon-par-masah' },
  { id: 'tayammum-bimari-mein', cat: 'taharat-aur-paki', sub: 'tayammum', ur: 'بیماری میں تیمم کے احکام', en: 'Tayammum During Illness or Harm', kw: ['illness tayammum', 'بیماری میں تیمم'], guide: 'tayammum-aur-mozon-par-masah' },
  { id: 'tayammum-tootne-ke-masail', cat: 'taharat-aur-paki', sub: 'tayammum', ur: 'تیمم ٹوٹنے کے مسائل', en: 'What Nullifies Tayammum', kw: ['tayammum nullifiers', 'تیمم ٹوٹنا'], guide: 'tayammum-aur-mozon-par-masah' },

  {
    id: 'istinja-najasat-aur-taharat-masail',
    cat: 'taharat-aur-paki',
    sub: 'taharat-additional',
    ur: 'استنجاء، پیشاب کے قطرے، منی و مذی، کپڑوں کی پاکی اور طہارت کے مزید مسائل',
    en: 'Istinja, Urine Drops, Discharges (Mani/Mazi/Wadi) & Clothing Purity',
    sumUr: 'بیت الخلا کے آداب، استنجاء و استجمار، پیشاب کے چھینٹوں سے بچاؤ، منی و مذی کا فرق اور کپڑوں کی تطہیر۔',
    sumEn: 'Toilet etiquette, Istinja/Istijmar, urine droplets, Mani/Mazi/Wadi differences & cleaning impurities.',
    kw: ['istinja', 'istijmar', 'urine drops', 'mani', 'mazi', 'wadi', 'najasat', 'استنجا', 'نجاست'],
    status: 'published',
    guide: 'wuzu-ka-tariqa-ahkam',
  },
  { id: 'peshab-ke-qatre', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'پیشاب کے قطروں اور معذور کے مسائل', en: 'Urine Drops & Chronic Excuse (Ma’zoor)', kw: ['urine drops', 'mazoor', 'قطرے'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'mani-mazi-wadi', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'منی، مذی اور ودی کا فرق اور احکام', en: 'Distinction Between Mani, Mazi & Wadi', kw: ['mani', 'mazi', 'wadi', 'منی', 'مذی'], guide: 'ghusl-farz-tariqa-ahkam' },
  { id: 'kapron-badan-ki-napaki', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'کپڑوں اور بدن کی ناپاکی پاک کرنے کا طریقہ', en: 'Purifying Clothes & Body from Impurity', kw: ['najasat clothes', 'ناپاکی'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'taharat-haiz-nifas-brief', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'حیض و نفاس سے طہارت (تفصیلی باب)', en: 'Purification After Haiz & Nifas', kw: ['haiz', 'nifas', 'حیض', 'نفاس'], guide: 'haiz-nifas-istihaza-ahkam' },
  { id: 'zakhm-plaster-bandage', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'زخم، پلاسٹر اور بینڈیج (جبرہ) پر مسح', en: 'Wiping Over Wounds, Casts & Bandages', kw: ['bandage', 'plaster', 'jabira', 'پٹی پر مسح'], guide: 'tayammum-aur-mozon-par-masah' },
  { id: 'socks-par-masah', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'موزوں اور جرابوں پر مسح کے احکام', en: 'Masah Over Leather & Thick Socks', kw: ['socks masah', 'جرابوں پر مسح'], guide: 'tayammum-aur-mozon-par-masah' },
  { id: 'bathroom-toilet-adaab', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'بیت الخلا اور ٹوائلٹ کے مسنون آداب', en: 'Islamic Etiquette of Using the Toilet', kw: ['toilet etiquette', 'بیت الخلا کے آداب'], guide: 'wuzu-ka-tariqa-ahkam' },
  { id: 'jootay-zameen-ki-taharat', cat: 'taharat-aur-paki', sub: 'taharat-additional', ur: 'جوتوں اور زمین کی طہارت', en: 'Purification of Shoes & Ground', kw: ['shoes purity', 'ground', 'جوتوں کی طہارت'], guide: 'wuzu-ka-tariqa-ahkam' },

  // =========================================================================
  // 02. NAMAZ (Salah)
  // =========================================================================
  {
    id: 'namaz-ka-mukammal-tariqa',
    cat: 'namaz',
    sub: 'namaz-basics',
    ur: 'نماز کی فرضیت، شرائط، فرائض و واجبات اور مکمل مسنون طریقہ',
    en: 'Obligation of Salah, Conditions, Pillars & Complete Sunnah Method',
    sumUr: 'تکبیرِ تحریمہ سے سلام تک نبی ﷺ کا مکمل طریقہ نماز، شرائط، ارکان، اوقات اور مستند اذکار۔',
    sumEn: 'Step-by-step prophetic prayer from Takbeer to Tasleem with prerequisites, pillars & verified recitations.',
    kw: ['namaz', 'salah', 'prayer', 'ruku', 'sujood', 'tashahhud', 'faraiz', 'نماز'],
    q: [
      { ur: 'نماز کے صحیح ہونے کی بنیادی شرائط کیا ہیں؟', en: 'What are the prerequisite conditions of Salah?' },
      { ur: 'رکوع اور سجدے میں اطمینان کا کیا حکم ہے؟', en: 'Is calmness (Tumaninah) obligatory in Ruku and Sajdah?' },
    ],
    status: 'published',
    legacy: ['salah'],
    tool: '/features/learn',
  },
  { id: 'namaz-ki-farziyat-ahmiyat', cat: 'namaz', sub: 'namaz-basics', ur: 'نماز کی فرضیت اور اہمیت', en: 'Obligation & Virtue of Salah', kw: ['namaz farziyat', 'نماز کی اہمیت'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-ki-sharaait', cat: 'namaz', sub: 'namaz-basics', ur: 'نماز کی شرائط', en: 'Conditions (Sharaait) of Salah', kw: ['namaz conditions', 'شرائط نماز'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-ke-auqat', cat: 'namaz', sub: 'namaz-basics', ur: 'نماز کے پنجگانہ اوقات', en: 'Daily Prayer Timings', kw: ['prayer times', 'اوقات نماز'], tool: '/tools/prayer', guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-faraiz-wajibat-wazahat', cat: 'namaz', sub: 'namaz-basics', ur: 'نماز کے فرائض اور واجبات کی دلیلی وضاحت', en: 'Evidenced Explanation of Pillars & Obligations', kw: ['arkan namaz', 'فرائض نماز'], guide: 'namaz-ka-mukammal-tariqa' },

  {
    id: 'sajda-e-sahw-ke-masail',
    cat: 'namaz',
    sub: 'namaz-mistakes',
    ur: 'سجدہ سہو کب اور کیسے کیا جائے؟ (نماز میں بھول چوک کے مکمل احکام)',
    en: 'Sajda-e-Sahw: Correcting Mistakes & Doubts in Prayer',
    sumUr: 'رکعت، رکوع، سجدہ، قراءت یا تشہد بھول جانا، شک و وسوسے اور سلام سے پہلے یا بعد سجدہ سہو کی مکمل رہنمائی۔',
    sumEn: 'Forgetting rakats, Ruku, Sajdah or Tashahhud, handling doubts & performing prostration of forgetfulness.',
    kw: ['sajda sahw', 'mistakes namaz', 'rakat doubt', 'tashahhud', 'سجدہ سہو'],
    q: [
      { ur: 'رکعتوں میں شک ہو جائے کہ تین پڑھیں یا چار تو کیا کریں؟', en: 'What should I do if unsure between three or four rakats?' },
      { ur: 'سجدہ سہو سلام سے پہلے کرنا ہے یا بعد میں؟', en: 'Should Sajda-e-Sahw be before or after Tasleem?' },
    ],
    status: 'published',
  },
  { id: 'namaz-rakat-bhool-jana', cat: 'namaz', sub: 'namaz-mistakes', ur: 'نماز میں رکعت بھول جانا', en: 'Forgetting a Rakat in Prayer', kw: ['forgot rakat', 'رکعت بھولنا'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'namaz-ruku-mein-ghalti', cat: 'namaz', sub: 'namaz-mistakes', ur: 'رکوع میں غلطی', en: 'Mistakes in Ruku', kw: ['ruku mistake', 'رکوع'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'namaz-sajdah-mein-ghalti', cat: 'namaz', sub: 'namaz-mistakes', ur: 'سجدہ میں غلطی', en: 'Mistakes in Sajdah', kw: ['sajdah mistake', 'سجدہ'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'namaz-qiraat-mein-ghalti', cat: 'namaz', sub: 'namaz-mistakes', ur: 'قراءت میں غلطی', en: 'Mistakes in Recitation (Qira’at)', kw: ['qiraat mistake', 'قراءت'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'namaz-tashahhud-bhool-jana', cat: 'namaz', sub: 'namaz-mistakes', ur: 'تشہد بھول جانا', en: 'Forgetting Tashahhud (Sitting)', kw: ['tashahhud', 'تشہد'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'namaz-mein-shak-waswase', cat: 'namaz', sub: 'namaz-mistakes', ur: 'نماز میں شک اور وسوسے', en: 'Doubts & Whispers (Waswasah) in Prayer', kw: ['waswasa prayer', 'نماز میں شک'], guide: 'sajda-e-sahw-ke-masail' },
  { id: 'imam-ki-ghalti-muqtadi', cat: 'namaz', sub: 'namaz-mistakes', ur: 'امام کی غلطی اور مقتدی کا عمل', en: 'Imam’s Error & How Followers Respond', kw: ['imam mistake', 'tasbeeh', 'امام کی غلطی'], guide: 'sajda-e-sahw-ke-masail' },

  {
    id: 'namaz-e-juma-aur-jamaat',
    cat: 'namaz',
    sub: 'namaz-types',
    ur: 'باجماعت نماز، جمعہ، امامت اور صف بندی کے مکمل احکام',
    en: 'Jumu’ah, Congregational Prayer, Imamat & Straightening Rows',
    sumUr: 'جماعت کی اہمیت، صفوں کی درستی، مسبوق کی نماز، جمعہ کے فرائض و آداب اور خطبے کے احکام۔',
    sumEn: 'Congregation rules, row alignment, joining late (Masbooq), Friday prayer obligations & Khutbah adab.',
    kw: ['jumuah', 'juma', 'friday prayer', 'jamaat', 'imam', 'masbooq', 'جمعہ', 'جماعت'],
    q: [
      { ur: 'جمعہ کا خطبہ سنتے وقت کیا باتیں ممنوع ہیں؟', en: 'What is prohibited while the Friday Khutbah is being delivered?' },
      { ur: 'اگر مقتدی رکوع میں مل جائے تو کیا رکعت مل گئی؟', en: 'Does catching the Imam in Ruku count as a Rakat?' },
    ],
    status: 'published',
  },
  { id: 'namaz-fajr', cat: 'namaz', sub: 'namaz-types', ur: 'فجر کی نماز کے مسائل', en: 'Fajr Prayer Guide & Rulings', kw: ['fajr', 'فجر'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-zuhr', cat: 'namaz', sub: 'namaz-types', ur: 'ظہر کی نماز کے مسائل', en: 'Zuhr Prayer Guide & Rulings', kw: ['zuhr', 'dhuhr', 'ظہر'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-asr', cat: 'namaz', sub: 'namaz-types', ur: 'عصر کی نماز کے مسائل', en: 'Asr Prayer Guide & Rulings', kw: ['asr', 'عصر'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-maghrib', cat: 'namaz', sub: 'namaz-types', ur: 'مغرب کی نماز کے مسائل', en: 'Maghrib Prayer Guide & Rulings', kw: ['maghrib', 'مغرب'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-isha', cat: 'namaz', sub: 'namaz-types', ur: 'عشاء کی نماز کے مسائل', en: 'Isha Prayer Guide & Rulings', kw: ['isha', 'عشاء'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-witr', cat: 'namaz', sub: 'namaz-types', ur: 'نمازِ وتر کا مسنون طریقہ و احکام', en: 'Witr Prayer Method & Rulings', kw: ['witr', 'qunoot', 'وتر'], tool: '/features/learn', guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-eid-type', cat: 'namaz', sub: 'namaz-types', ur: 'عیدین کی نماز (تفصیلی باب)', en: 'Eid Prayers (Detailed Guide)', kw: ['eid salah', 'عید کی نماز'], guide: 'aqeeqah-aur-eid-ki-namaz' },
  { id: 'namaz-nafl-aur-sunnat', cat: 'namaz', sub: 'namaz-types', ur: 'سننِ مؤکدہ اور نوافل کے مسائل', en: 'Sunnah Muakkadah & Voluntary Prayers', kw: ['sunnah prayers', 'nafl', 'سنن و نوافل'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-tahajjud', cat: 'namaz', sub: 'namaz-types', ur: 'نمازِ تہجد اور قیام اللیل', en: 'Tahajjud & Night Prayer', kw: ['tahajjud', 'qiyam ul layl', 'تہجد'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'salat-ul-istikhara', cat: 'namaz', sub: 'namaz-types', ur: 'صلوٰۃ الاستخارہ کا مسنون طریقہ', en: 'Salat-ul-Istikhara (Guidance Prayer)', kw: ['istikhara', 'استخارہ'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'salat-ul-tawbah', cat: 'namaz', sub: 'namaz-types', ur: 'صلوٰۃ التوبہ کا طریقہ و فضیلت', en: 'Salat-ul-Tawbah (Repentance Prayer)', kw: ['salat ul tawbah', 'صلوۃ التوبہ'], guide: 'qasam-kaffara-aur-tawbah' },

  { id: 'qaza-namaz-masail', cat: 'namaz', sub: 'namaz-additional', ur: 'قضا نمازوں کی ادائیگی کا طریقہ', en: 'Making Up Missed Prayers (Qaza Salah)', kw: ['qaza namaz', 'قضا نماز'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-safar-qasr-jama', cat: 'namaz', sub: 'namaz-additional', ur: 'سفر میں قصر اور جمع بین الصلاتین', en: 'Shortening & Combining Prayers on Travel', kw: ['qasr', 'jama', 'قصر'], guide: 'safar-qasr-aur-beemar-ki-namaz' },
  { id: 'bimari-mein-namaz', cat: 'namaz', sub: 'namaz-additional', ur: 'بیماری میں بیٹھ کر یا لیٹ کر نماز', en: 'Praying During Illness (Sitting / Lying)', kw: ['sick prayer', 'chair namaz', 'بیماری میں نماز'], guide: 'safar-qasr-aur-beemar-ki-namaz' },
  { id: 'jamaat-imam-muqtadi', cat: 'namaz', sub: 'namaz-additional', ur: 'امام اور مقتدی کے تفصیلی مسائل', en: 'Detailed Imam & Muqtadi Rulings', kw: ['imam', 'muqtadi', 'امام و مقتدی'], guide: 'namaz-e-juma-aur-jamaat' },
  { id: 'masjid-mein-namaz', cat: 'namaz', sub: 'namaz-additional', ur: 'مسجد میں نماز و سترہ کے احکام', en: 'Praying in the Mosque & Sutrah', kw: ['masjid prayer', 'sutrah', 'ستره'], guide: 'masjid-adaab-aur-tilawat-quran' },
  { id: 'aurton-ki-namaz', cat: 'namaz', sub: 'namaz-additional', ur: 'خواتین کی نماز سے متعلق مسائل', en: 'Women’s Prayer Guidelines', kw: ['women namaz', 'عورتوں کی نماز'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-mobile-quran-dekhna', cat: 'namaz', sub: 'namaz-additional', ur: 'نماز میں موبائل یا مصحف سے دیکھ کر تلاوت', en: 'Reading from Mushaf or Mobile During Salah', kw: ['mobile quran namaz', 'مصحف'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-mamnoo-auqat', cat: 'namaz', sub: 'namaz-additional', ur: 'نماز کے ممنوع (مکروہ) اوقات', en: 'Prohibited Times for Voluntary Prayer', kw: ['forbidden prayer times', 'ممنوع اوقات'], guide: 'namaz-ka-mukammal-tariqa' },
  { id: 'namaz-libas-jagah-taharat', cat: 'namaz', sub: 'namaz-additional', ur: 'نماز میں لباس اور جگہ کی طہارت', en: 'Purity of Clothing & Prayer Place', kw: ['dress purity', 'جگہ کی طہارت'], guide: 'libas-safai-aur-fitrat-adaab' },

  // =========================================================================
  // 03. ROZA AUR RAMADAN
  // =========================================================================
  {
    id: 'roze-ke-ahkam-aur-nawaqiz',
    cat: 'roza',
    sub: 'roza-essentials',
    ur: 'روزے کی فرضیت، نیت، سحری و افطار اور روزہ توڑنے والی چیزیں',
    en: 'Fasting Rules: Obligation, Intention, Suhoor, Iftar & Invalidators',
    sumUr: 'روزے کے فرائض، بھول کر کھانے کا حکم، جنابت، مسواک، ٹوتھ پیسٹ، انجیکشن، انہیلر اور عام غلطیاں۔',
    sumEn: 'Ramadan fasting pillars, forgetful eating, waking in Janabat, toothpaste, medical inhalers & common errors.',
    kw: ['roza', 'fasting', 'sawm', 'ramadan', 'suhoor', 'iftar', 'inhaler', 'روزہ'],
    q: [
      { ur: 'اگر کوئی بھول کر کھا پی لے تو روزے کا کیا حکم ہے؟', en: 'Does eating or drinking forgetfully break the fast?' },
      { ur: 'حالتِ جنابت میں صبح صادق ہو جائے تو کیا روزہ درست ہے؟', en: 'Is a fast valid if Fajr arrives while in major impurity?' },
    ],
    status: 'published',
    legacy: ['fasting'],
  },
  { id: 'roza-niyyat', cat: 'roza', sub: 'roza-essentials', ur: 'روزے کی نیت کے مسائل', en: 'Intention (Niyyah) for Fasting', kw: ['roza niyyat', 'نیت روزہ'], guide: 'roze-ke-ahkam-aur-nawaqiz' },
  { id: 'roza-sehri-iftar', cat: 'roza', sub: 'roza-essentials', ur: 'سحری اور افطار کے احکام و اوقات', en: 'Suhoor & Iftar Rulings', kw: ['sehri', 'iftar', 'سحری', 'افطار'], guide: 'roze-ke-ahkam-aur-nawaqiz' },
  { id: 'roza-bhool-kar-khana', cat: 'roza', sub: 'roza-essentials', ur: 'روزے میں بھول کر کھانا پینا', en: 'Forgetful Eating & Drinking While Fasting', kw: ['forgetful eating', 'بھول کر کھانا'], guide: 'roze-ke-ahkam-aur-nawaqiz' },
  { id: 'roza-janabat-mein', cat: 'roza', sub: 'roza-essentials', ur: 'جنابت کی حالت میں روزہ', en: 'Fasting While in State of Janabat', kw: ['janabat roza', 'جنابت'], guide: 'roze-ke-ahkam-aur-nawaqiz' },
  { id: 'roze-mein-aam-ghaltiyan', cat: 'roza', sub: 'roza-essentials', ur: 'روزے میں عام غلطیاں', en: 'Common Mistakes During Fasting', kw: ['fasting mistakes', 'روزے کی غلطیاں'], guide: 'roze-ke-ahkam-aur-nawaqiz' },

  {
    id: 'qaza-kaffara-aur-fidya',
    cat: 'roza',
    sub: 'roza-exemptions-virtues',
    ur: 'روزے کی قضا، فدیہ، کفارہ اور مریض، مسافر و خواتین کی رخصتیں',
    en: 'Fasting Qaza, Fidyah, Kaffarah & Exemptions (Travel, Illness, Women)',
    sumUr: 'قرآن و سنت کی روشنی میں رخصتوں کے احکام، دائمی مرض کا فدیہ، کفارہ، اعتکاف، شوال و عاشورہ کے روزے۔',
    sumEn: 'Quranic exemptions for travelers and the sick, Fidyah vs Qaza, Kaffarah, Itikaf & voluntary fasts.',
    kw: ['qaza roza', 'fidya', 'kaffara', 'itikaf', 'shawwal', 'ashura', 'arafah', 'فدیہ', 'کفارہ'],
    q: [
      { ur: 'دائمی بیمار اور بوڑھے افراد کے فدیہ کی مقدار کیا ہے؟', en: 'What is Fidyah for someone permanently unable to fast?' },
      { ur: 'حاملہ یا دودھ پلانے والی خاتون کے روزوں کا کیا حکم ہے؟', en: 'How do pregnant or nursing mothers make up missed fasts?' },
    ],
    status: 'published',
  },
  { id: 'roza-bimari-mein', cat: 'roza', sub: 'roza-exemptions-virtues', ur: 'بیماری میں روزہ اور رخصت', en: 'Fasting During Illness', kw: ['illness fasting', 'بیماری میں روزہ'], guide: 'qaza-kaffara-aur-fidya' },
  { id: 'roza-safar-mein', cat: 'roza', sub: 'roza-exemptions-virtues', ur: 'سفر میں روزے کے احکام', en: 'Fasting While Traveling', kw: ['travel fasting', 'سفر میں روزہ'], guide: 'qaza-kaffara-aur-fidya' },
  { id: 'roza-haiz-nifas', cat: 'roza', sub: 'roza-exemptions-virtues', ur: 'حیض و نفاس کے چھوٹے ہوئے روزے', en: 'Missed Fasts Due to Haiz & Nifas', kw: ['haiz fasts', 'حیض کے روزے'], guide: 'haiz-nifas-istihaza-ahkam' },
  { id: 'ramadan-aakhri-ashra-itikaf', cat: 'roza', sub: 'roza-exemptions-virtues', ur: 'رمضان کا آخری عشرہ، شبِ قدر اور اعتکاف', en: 'Last Ten Nights, Laylatul Qadr & Itikaf', kw: ['itikaf', 'laylatul qadr', 'اعتکاف', 'شب قدر'], guide: 'qaza-kaffara-aur-fidya' },
  { id: 'nafli-shawwal-ashura-arafah', cat: 'roza', sub: 'roza-exemptions-virtues', ur: 'نفلی روزے: شوال کے ۶، عاشورہ اور یومِ عرفہ', en: 'Voluntary Fasts: 6 of Shawwal, Ashura & Arafah', kw: ['shawwal 6', 'ashura', 'arafah', 'شوال', 'عاشورہ'], guide: 'qaza-kaffara-aur-fidya' },

  // =========================================================================
  // 04. ZAKAT AUR SADAQAT
  // =========================================================================
  {
    id: 'zakat-farziyat-nisab-masarif',
    cat: 'zakat-aur-sadaqat',
    sub: 'zakat-obligations',
    ur: 'زکوٰۃ کی فرضیت، نصاب، قابلِ زکوٰۃ اموال، قرض اور ۸ قرآنی مصارف',
    en: 'Zakat Obligation, Nisab, Cash, Gold/Silver, Business Stock & 8 Recipients',
    sumUr: 'ساڑھے ۷ تولہ سونا اور ساڑھے ۵۲ تولہ چاندی کا نصاب، سال گزرنا، پلاٹس، قرض، رشتہ دار اور مصارفِ زکوٰۃ۔',
    sumEn: 'Gold & silver Nisab thresholds, Hawl year, cash, stock, property/plots, debts & eligible recipients.',
    kw: ['zakat', 'nisab', 'gold', 'silver', 'stock', 'property', 'debts', 'زکوۃ', 'نصاب'],
    q: [
      { ur: 'نقدی پر زکوٰۃ سونے کے نصاب سے نکالیں یا چاندی کے؟', en: 'Should cash Zakat follow the gold or silver Nisab?' },
      { ur: 'کیا رہائشی مکان یا استعمال کے پلاٹ پر زکوٰۃ ہے؟', en: 'Is Zakat due on personal home or non-commercial land?' },
    ],
    status: 'published',
    legacy: ['zakat'],
    tool: '/tools/zakat',
  },
  { id: 'zakat-nisab-gold-silver', cat: 'zakat-aur-sadaqat', sub: 'zakat-obligations', ur: 'زکوٰۃ کا نصاب، سونا اور چاندی', en: 'Nisab of Gold & Silver Jewelry', kw: ['gold nisab', 'silver nisab', 'سونا چاندی'], tool: '/tools/zakat', guide: 'zakat-farziyat-nisab-masarif' },
  { id: 'zakat-cash-bank-business', cat: 'zakat-aur-sadaqat', sub: 'zakat-obligations', ur: 'نقدی، بینک بیلنس، کاروبار اور اسٹاک پر زکوٰۃ', en: 'Zakat on Cash, Bank Balance & Business Stock', kw: ['cash zakat', 'inventory', 'کاروبار زکوۃ'], tool: '/tools/zakat', guide: 'zakat-farziyat-nisab-masarif' },
  { id: 'zakat-property-plots-debts', cat: 'zakat-aur-sadaqat', sub: 'zakat-obligations', ur: 'پراپرٹی، پلاٹس، قرضوں اور حساب کی غلطیاں', en: 'Property, Plots, Debts & Calculation Mistakes', kw: ['property plots zakat', 'debts', 'پراپرٹی زکوۃ'], tool: '/tools/zakat', guide: 'zakat-farziyat-nisab-masarif' },

  {
    id: 'sadqa-e-fitr-ushr',
    cat: 'zakat-aur-sadaqat',
    sub: 'zakat-recipients-charity',
    ur: 'صدقہ فطر (فطرانہ)، عشر، صدقہ جاریہ اور مستحقینِ زکوٰۃ',
    en: 'Sadaqah al-Fitr (Fitrana), Ushr, Sadaqah Jariyah & Eligible Recipients',
    sumUr: 'فطرانے کی مقدار و ادائیگی کا صحیح وقت، رشتہ داروں و اداروں کو زکوٰۃ، زرعی پیداوار پر عشر اور صدقہ جاریہ۔',
    sumEn: 'Fitrana timing and measure, giving to relatives/charities, agricultural Ushr & ongoing charity.',
    kw: ['fitrana', 'sadqa fitr', 'ushr', 'sadaqah jariyah', 'relatives zakat', 'فطرانہ', 'عشر', 'صدقہ'],
    q: [
      { ur: 'صدقہ فطر کس وقت تک ادا کرنا ضروری ہے؟', en: 'What is the deadline for paying Sadaqah al-Fitr?' },
      { ur: 'کیا بہن بھائی یا مستحق رشتہ داروں کو زکوٰۃ دی جا سکتی ہے؟', en: 'Can Zakat be given to eligible siblings or relatives?' },
    ],
    status: 'published',
    tool: '/tools/zakat',
  },
  { id: 'zakat-mustahiq-rishtedar-organizations', cat: 'zakat-aur-sadaqat', sub: 'zakat-recipients-charity', ur: 'زکوٰۃ کے مستحق، رشتہ دار اور فلاحی ادارے', en: 'Eligible Recipients, Relatives & Zakat Organizations', kw: ['zakat recipients', 'organizations', 'مصارف زکوۃ'], tool: '/tools/zakat', guide: 'sadqa-e-fitr-ushr' },
  { id: 'sadaqah-aur-sadaqah-jariyah', cat: 'zakat-aur-sadaqat', sub: 'zakat-recipients-charity', ur: 'نفلی صدقہ اور صدقہ جاریہ کے فضائل و مسائل', en: 'Voluntary Sadaqah & Ongoing Charity (Sadaqah Jariyah)', kw: ['sadaqah jariyah', 'صدقہ جاریہ'], guide: 'sadqa-e-fitr-ushr' },

  // =========================================================================
  // 05. HAJJ AUR UMRAH
  // =========================================================================
  {
    id: 'umrah-ka-tariqa-ihram',
    cat: 'hajj-aur-umrah',
    sub: 'umrah-women-issues',
    ur: 'احرام، میقات، پابندیاں اور عمرہ کا مکمل مسنون طریقہ',
    en: 'Ihram Prohibitions, Miqat & Complete Step-by-Step Umrah Guide',
    sumUr: 'میقات کی حدود، احرام باندھنے کا طریقہ، تلبیہ، طوافِ کعبہ، صفا مروہ کی سعی، حلق و قصر اور عام غلطیاں۔',
    sumEn: 'Entering Ihram at Miqat, prohibitions, Talbiyah, 7-circuit Tawaf, Safa-Marwah Sa’i & trimming hair.',
    kw: ['umrah', 'ihram', 'miqat', 'tawaf', 'sai', 'halq', 'qasr', 'عمرہ', 'احرام'],
    q: [
      { ur: 'میقات سے احرام کے بغیر گزرنے کا کیا حکم ہے؟', en: 'What is the ruling if someone crosses Miqat without Ihram?' },
      { ur: 'احرام کی حالت میں کون سے کام ممنوع ہیں؟', en: 'Which acts are prohibited in the state of Ihram?' },
    ],
    status: 'published',
    tool: '/features/learn',
  },
  {
    id: 'hajj-ke-arkan-aur-faraiz',
    cat: 'hajj-aur-umrah',
    sub: 'hajj-rites',
    ur: 'حج کی فرضیت، اقسام، ارکان اور ۸ تا ۱۳ ذوالحجہ کے مناسک',
    en: 'Obligation of Hajj, Types (Tamattu/Qiran/Ifrad) & Rituals of 8–13 Dhul Hijjah',
    sumUr: 'حج کی شرائط، تین اقسام، منیٰ، وقوفِ عرفات، مزدلفہ، رمی جمار، قربانی، طوافِ افاضہ اور خواتین کے مسائل۔',
    sumEn: 'Conditions of Hajj, its three forms, Mina, Arafah, Muzdalifah, Rami, Qurbani & women’s pilgrimage issues.',
    kw: ['hajj', 'arafat', 'mina', 'muzdalifah', 'rami', 'jamarat', 'tamattu', 'حج', 'عرفات'],
    q: [
      { ur: 'حج تمتع، قران اور افراد میں کیا فرق ہے؟', en: 'What is the difference between Hajj Tamattu, Qiran and Ifrad?' },
      { ur: 'وقوفِ عرفات کی شرعی اہمیت اور وقت کیا ہے؟', en: 'Why is standing at Arafah the core pillar of Hajj?' },
    ],
    status: 'published',
    tool: '/features/learn',
  },
  { id: 'hajj-arafat-muzdalifah-rami', cat: 'hajj-aur-umrah', sub: 'hajj-rites', ur: 'عرفات، مزدلفہ، رمی جمار اور حج کی غلطیاں', en: 'Arafah, Muzdalifah, Stoning Jamarat & Hajj Mistakes', kw: ['rami jamarat', 'hajj mistakes', 'رمی'], guide: 'hajj-ke-arkan-aur-faraiz' },
  { id: 'aurton-ke-hajj-umrah', cat: 'hajj-aur-umrah', sub: 'umrah-women-issues', ur: 'خواتین کے حج و عمرہ اور عمرہ میں عام غلطیاں', en: 'Women’s Hajj/Umrah Rulings & Common Umrah Mistakes', kw: ['women hajj', 'mahram umrah', 'عورتوں کا حج'], guide: 'umrah-ka-tariqa-ihram' },

  // =========================================================================
  // 06. QURBANI, AQEEQAH AUR EID
  // =========================================================================
  {
    id: 'qurbani-ke-mukammal-ahkam',
    cat: 'qurbani-aqeeqah-eidain',
    sub: 'qurbani',
    ur: 'قربانی کی فرضیت و اہمیت، جانور کی شرائط، حصے اور ذبح کا طریقہ',
    en: 'Complete Qurbani Guide: Obligation, Animal Eligibility, 7 Shares & Slaughter',
    sumUr: 'قرآنی و حدیث دلائل، قربانی کا وقت، جانور کے عیوب و عمر، حصے، نیت، ذبح، گوشت کی تقسیم اور کھال کا مصرف۔',
    sumEn: 'Ruling on Qurbani, valid ages & disqualifying defects, 7 shares, meat distribution, skin & mistakes.',
    kw: ['qurbani', 'udhiyah', 'sacrifice', 'shares', 'meat', 'skin', 'قربانی', 'ذبح'],
    q: [
      { ur: 'کیا قربانی ہر صاحبِ استطاعت مسلمان پر لازم ہے؟', en: 'Is Qurbani obligatory or Sunnah Muakkadah for eligible Muslims?' },
      { ur: 'قربانی کے جانور میں کن عیوب کی وجہ سے قربانی جائز نہیں؟', en: 'Which animal defects disqualify a Qurbani animal?' },
    ],
    status: 'published',
  },
  { id: 'qurbani-waqt-aur-niyyat', cat: 'qurbani-aqeeqah-eidain', sub: 'qurbani', ur: 'قربانی کا وقت، نیت اور بال و ناخن کا حکم', en: 'Qurbani Timing, Intention & Dhul Hijjah Hair/Nail Rule', kw: ['qurbani time', 'dhul hijjah', 'قربانی کا وقت'], guide: 'qurbani-ke-mukammal-ahkam' },
  { id: 'qurbani-gosht-taqseem-khaal', cat: 'qurbani-aqeeqah-eidain', sub: 'qurbani', ur: 'قربانی کے گوشت کی تقسیم، کھال اور عام غلطیاں', en: 'Distributing Qurbani Meat, Skin & Common Mistakes', kw: ['qurbani meat', 'skin', 'قربانی کی کھال'], guide: 'qurbani-ke-mukammal-ahkam' },

  {
    id: 'aqeeqah-aur-eid-ki-namaz',
    cat: 'qurbani-aqeeqah-eidain',
    sub: 'aqeeqah',
    ur: 'عقیقہ کے مکمل احکام اور عید الفطر و عید الاضحیٰ کی نماز و آداب',
    en: 'Aqeeqah Rulings & Eid-ul-Fitr / Eid-ul-Adha Prayer Guide',
    sumUr: 'ساتویں دن عقیقہ، لڑکے اور لڑکی کے جانور کی تعداد، گوشت کی تقسیم، عید کی نماز، تکبیرات اور عید کے آداب۔',
    sumEn: 'Seventh-day Aqeeqah, boy vs girl animals, meat distribution, Eid prayers & Takbeerat-e-Tashreeq.',
    kw: ['aqeeqah', 'aqiqah', 'eid prayer', 'takbeerat tashreeq', 'عقیقہ', 'عید'],
    q: [
      { ur: 'لڑکے اور لڑکی کے عقیقہ میں کتنے جانور ذبح کیے جاتے ہیں؟', en: 'How many animals are sacrificed for a boy vs a girl in Aqeeqah?' },
      { ur: 'عید کی نماز میں زائد تکبیرات کتنی اور کب کہی جاتی ہیں؟', en: 'How many extra Takbeers are recited in Eid prayer?' },
    ],
    status: 'published',
    tool: '/features/learn',
  },
  { id: 'eid-ul-fitr-adha-adaab', cat: 'qurbani-aqeeqah-eidain', sub: 'eid', ur: 'عید الفطر، عید الاضحیٰ اور تکبیراتِ تشریق کے آداب', en: 'Eid-ul-Fitr, Eid-ul-Adha & Takbeerat-e-Tashreeq', kw: ['eid etiquette', 'tashreeq', 'تکبیرات تشریق'], tool: '/features/learn', guide: 'aqeeqah-aur-eid-ki-namaz' },

  // =========================================================================
  // 07. AQEEDAH (Islamic Beliefs)
  // =========================================================================
  {
    id: 'tawheed-aur-shirk-ki-haqeeqat',
    cat: 'aqeedah-islamic-beliefs',
    sub: 'iman-tawheed',
    ur: 'توحید، ارکانِ ایمان اور شرک کی تمام صورتوں کی پہچان',
    en: 'Understanding Tawheed, Articles of Faith & Forms of Shirk',
    sumUr: 'توحید و صفاتِ الٰہی، رسالت، ملائکہ، آسمانی کتب، آخرت، تقدیر، شرک کی حقیقت اور دعا و عبادت کا تعلق۔',
    sumEn: 'Oneness of Allah, Prophethood, Angels, Scriptures, Hereafter, Qadr, Shirk & pure worship without sectarianism.',
    kw: ['tawheed', 'shirk', 'aqeedah', 'iman', 'qadr', 'akhirat', 'توحید', 'شرک', 'عقیدہ'],
    q: [
      { ur: 'توحید کی بنیادی اقسام اور تقاضے کیا ہیں؟', en: 'What are the core dimensions of Tawheed in Islam?' },
      { ur: 'دعا کس لیے خالص عبادت ہے اور شرک سے بچاؤ کیسے ممکن ہے؟', en: 'Why is Dua considered pure worship and how do we guard against Shirk?' },
    ],
    status: 'published',
  },
  {
    id: 'sunnat-aur-bidat-ka-farq',
    cat: 'aqeedah-islamic-beliefs',
    sub: 'shirk-tawakkul-clarifications',
    ur: 'توکل، رزق و تقدیر، اتباعِ سنت اور عقائد کی عام غلط فہمیاں',
    en: 'Tawakkul, Rizq, Following Sunnah & Clarifying Common Belief Misconceptions',
    sumUr: 'توکل اور اسباب کا توازن، قبر و آخرت، جنت و جہنم، بدعت کی پہچان اور فقہی رواداری (بغیر کسی فرقہ واریت کے)۔',
    sumEn: 'Trust in Allah with effort, Qabr & Hereafter, avoiding religious innovations and preserving scholarly respect.',
    kw: ['tawakkul', 'rizq', 'sunnah', 'bidah', 'qabr', 'jannat', 'توکل', 'سنت', 'بدعت'],
    status: 'published',
  },
  { id: 'iman-malaika-kutub-akhirat', cat: 'aqeedah-islamic-beliefs', sub: 'iman-tawheed', ur: 'فرشتوں، آسمانی کتابوں اور آخرت پر ایمان', en: 'Belief in Angels, Scriptures & the Hereafter', kw: ['angels', 'scriptures', 'akhirat', 'آخرت'], guide: 'tawheed-aur-shirk-ki-haqeeqat' },
  { id: 'qadr-taqdeer-rizq', cat: 'aqeedah-islamic-beliefs', sub: 'shirk-tawakkul-clarifications', ur: 'تقدیر (قدر)، رزق اور جنت و جہنم پر ایمان', en: 'Divine Decree (Qadr), Sustenance & Paradise/Hell', kw: ['taqdeer', 'qadr', 'rizq', 'تقدیر'], guide: 'sunnat-aur-bidat-ka-farq' },

  // =========================================================================
  // 08. NIKAH, TALAQ AUR KHANDANI MASAIL
  // =========================================================================
  {
    id: 'nikah-ke-arkan-haq-mehr',
    cat: 'nikah-talaq-khandan',
    sub: 'nikah',
    ur: 'نکاح کی شرائط، مسنون طریقہ، ولی، گواہ، حق مہر اور ولیمہ',
    en: 'Conditions of Nikah, Sunnah Method, Wali, Witnesses, Mahr & Walimah',
    sumUr: 'شریعت میں نکاح کی شرائط، لڑکی کی رضامندی، زبردستی و آن لائن نکاح کا حکم، حق مہر اور عام غلطیاں۔',
    sumEn: 'Validity of Nikah, guardian (Wali) and bride consent, witnesses, Mahr, Walimah & forced/online marriages.',
    kw: ['nikah', 'marriage', 'wali', 'mahr', 'walimah', 'online nikah', 'نکاح', 'مہر'],
    q: [
      { ur: 'کیا ولی اور دو گواہوں کے بغیر خفیہ نکاح درست ہوتا ہے؟', en: 'Is a secret marriage without a Wali and witnesses valid?' },
      { ur: 'زبردستی یا لڑکی کی مرضی کے بغیر نکاح کا کیا حکم ہے؟', en: 'What is the ruling on forced marriage without the woman’s consent?' },
    ],
    status: 'published',
  },
  { id: 'zabardasti-aur-online-nikah', cat: 'nikah-talaq-khandan', sub: 'nikah', ur: 'زبردستی کا نکاح، آن لائن نکاح اور نکاح میں عام غلطیاں', en: 'Forced Nikah, Online Nikah & Common Marriage Mistakes', kw: ['online nikah', 'forced marriage', 'آن لائن نکاح'], guide: 'nikah-ke-arkan-haq-mehr' },

  {
    id: 'talaq-khula-aur-iddat-ke-ahkam',
    cat: 'nikah-talaq-khandan',
    sub: 'talaq-khula',
    ur: 'طلاق کا قرآنی تصور، ایک و تین طلاق، رجوع، خلع اور عدت کے احکام',
    en: 'Quranic Divorce (Talaq), Triple Talaq, Ruju, Khula, Iddat & Child Rights',
    sumUr: 'طلاقِ سنت، غصے یا ایک مجلس کی تین طلاق کا علمی و فقہی جائزہ، رجوع، خلع، عدت اور بچوں کے حقوق۔',
    sumEn: 'Quranic Talaq timing, words, anger, scholarly perspectives on 3-in-one, Khula, Iddat & custody rights.',
    kw: ['talaq', 'divorce', 'triple talaq', 'ruju', 'khula', 'iddat', 'طلاق', 'خلع', 'عدت'],
    q: [
      { ur: 'قرآن کے مطابق طلاق دینے کا صحیح مسنون طریقہ کیا ہے؟', en: 'What is the Quranic and Sunnah procedure for divorce?' },
      { ur: 'طلاق یا وفات کی عدت کتنی ہے اور خلع کی شرائط کیا ہیں؟', en: 'How long is Iddat for divorce vs widowhood, and how does Khula work?' },
    ],
    status: 'published',
  },
  { id: 'rukhsati-se-pehle-talaq-aur-bachon-ke-huqooq', cat: 'nikah-talaq-khandan', sub: 'talaq-khula', ur: 'رخصتی سے پہلے طلاق اور بچوں کے حقوق', en: 'Divorce Before Consummation & Rights of Children', kw: ['before rukhsati', 'custody', 'رخصتی سے پہلے طلاق'], guide: 'talaq-khula-aur-iddat-ke-ahkam' },

  {
    id: 'walidain-aur-aulad-ke-huqooq',
    cat: 'nikah-talaq-khandan',
    sub: 'khandani-masail',
    ur: 'میاں بیوی، والدین، اولاد کی تربیت، نفقہ، رشتہ دار اور یتیم کے حقوق',
    en: 'Spousal Rights, Parents, Parenting, Nafaqah, Neighbors & Orphan Care',
    sumUr: 'شوہر و بیوی کے باہمی حقوق، والدین سے حسنِ سلوک، بچوں کی تربیت، صلہ رحمی، نفقہ اور یتیم کی کفالت۔',
    sumEn: 'Rights of husband and wife, honoring parents, raising children, maintenance, relatives, neighbors & orphans.',
    kw: ['walidain', 'parents', 'children', 'husband', 'wife', 'nafaqah', 'orphan', 'والدین', 'نفقہ'],
    status: 'published',
  },

  // =========================================================================
  // 09. AURTON KE KHAAS MASAIL
  // =========================================================================
  {
    id: 'haiz-nifas-istihaza-ahkam',
    cat: 'aurton-ke-khas-masail',
    sub: 'haiz-nifas-istihaza',
    ur: 'حیض، نفاس، استحاضہ، غسل، قضا روزے اور عدت کے مکمل احکام',
    en: 'Rulings of Haiz (Menstruation), Nifas, Istihaza, Ghusl & Missed Fasts',
    sumUr: 'حیض و نفاس اور استحاضہ میں فرق، نماز و روزہ کے احکام، قضا روزوں کا طریقہ، غسلِ طہارت اور عدت۔',
    sumEn: 'Difference between Haiz, Nifas & Istihaza, Salah and fasting rules, post-cycle Ghusl & Iddat.',
    kw: ['haiz', 'hayd', 'nifas', 'istihaza', 'women', 'period', 'qaza', 'حیض', 'نفاس', 'استحاضہ'],
    q: [
      { ur: 'حیض کی حالت میں چھوٹی نمازوں اور روزوں کا کیا حکم ہے؟', en: 'Are missed prayers made up after menstruation, or only fasts?' },
      { ur: 'استحاضہ (بیماری کے خون) اور حیض میں کیا فرق ہے؟', en: 'How does Istihaza differ from normal menstruation?' },
    ],
    status: 'published',
  },
  {
    id: 'aurton-ka-parda-safar-ibadat',
    cat: 'aurton-ke-khas-masail',
    sub: 'women-modesty-worship',
    ur: 'خواتین کا حجاب و حیا، محرم کے ساتھ سفر، حمل میں عبادت اور ملازمت کے مسائل',
    en: 'Hijab, Niqab, Modesty, Mahram Travel, Pregnancy & Women at Home/Work',
    sumUr: 'شرعی پردے کے قرآنی اصول، لباس و حیا، سفر و محرم، حمل و رضاعت میں نماز و روزہ اور گھر و ملازمت کے آداب۔',
    sumEn: 'Quranic Hijab guidance, modesty, Mahram in travel, worship during pregnancy & balanced home/work responsibilities.',
    kw: ['hijab', 'niqab', 'mahram', 'pregnancy', 'women work', 'حجاب', 'پردہ'],
    status: 'published',
  },

  // =========================================================================
  // 10. HALAL, HARAM AUR KHANA PEENA
  // =========================================================================
  {
    id: 'zabiha-halal-haram-ghiza',
    cat: 'halal-haram-khana',
    sub: 'halal-zabiha',
    ur: 'حلال و حرام کی پہچان، ذبیحہ، مشکوک اجزاء، اسراف اور کھانے پینے کے آداب',
    en: 'Halal & Haram Recognition, Zabiha, Ingredients, Eating Manners & No Fraud',
    sumUr: 'شرعی ذبیحہ، مشکوک فوڈ پروڈکٹس، مشروبات و شراب کی حرمت، حرام کمائی، دعوت و مہمان نوازی اور ملاوٹ کی ممانعت۔',
    sumEn: 'Permissible foods, Islamic slaughter, doubtful ingredients, avoiding Israf, hospitality & banning adulteration.',
    kw: ['halal', 'haram', 'zabiha', 'ingredients', 'israf', 'adulteration', 'حلال', 'ذبیحہ'],
    q: [
      { ur: 'ذبیحہ کے حلال ہونے کی بنیادی شرائط کیا ہیں؟', en: 'What are the essential conditions for Halal Zabiha slaughter?' },
      { ur: 'مشکوک اجزاء کے بارے میں اسلامی اصول کیا ہے؟', en: 'What is the prophetic principle regarding doubtful food ingredients?' },
    ],
    status: 'published',
  },
  { id: 'khane-mein-milawat-aur-israf', cat: 'halal-haram-khana', sub: 'food-manners-halal-income', ur: 'کھانے میں اسراف، ملاوٹ، دھوکہ اور مہمان نوازی کے آداب', en: 'Avoiding Food Waste & Adulteration, plus Hospitality Etiquette', kw: ['food waste', 'hospitality', 'ملاوٹ', 'اسراف'], guide: 'zabiha-halal-haram-ghiza' },

  // =========================================================================
  // 11. TIJARAT, BUSINESS AUR MAALI MASAIL
  // =========================================================================
  {
    id: 'sood-riba-aur-jaiz-karobar',
    cat: 'tijarat-business-maali',
    sub: 'trade-riba-loans',
    ur: 'حلال کمائی، سود (ربا) کی حرمت، بینک انٹرسٹ، قرض، شراکت اور دیانتداری',
    en: 'Halal Earnings, Prohibition of Riba, Bank Interest, Loans & Trade Ethics',
    sumUr: 'سودی لین دین، قرض و فنانسنگ، خرید و فروخت، امانت، ناپ تول، آن لائن کام، شیئرز اور مزدور کے حقوق۔',
    sumEn: 'Prohibition of usury, loan documentation, honest trade, partnerships, freelancing, shares & employee rights.',
    kw: ['riba', 'sood', 'bank interest', 'loan', 'trade', 'freelancing', 'shares', 'سود', 'تجارت'],
    q: [
      { ur: 'قرآن و حدیث میں سود (ربا) کی ممانعت کتنی سخت ہے؟', en: 'How strictly do the Qur’an and Sunnah prohibit Riba?' },
      { ur: 'قرض لینے اور دینے کے لیے قرآن کا تحریری اصول کیا ہے؟', en: 'What does Surah Al-Baqarah 2:282 instruct regarding loans?' },
    ],
    status: 'published',
  },
  { id: 'online-business-freelancing-shares', cat: 'tijarat-business-maali', sub: 'employment-investments', ur: 'آن لائن بزنس، فری لانسنگ، شیئرز، پرائز بانڈ اور کرایہ داری', en: 'Online Business, Freelancing, Shares, Prize Bonds, Digital Currency & Rent', kw: ['freelancing', 'stocks', 'digital currency', 'rent', 'فری لانسنگ'], guide: 'sood-riba-aur-jaiz-karobar' },
  { id: 'employee-employer-huqooq', cat: 'tijarat-business-maali', sub: 'employment-investments', ur: 'ملازم اور آجر (مالک) کے شرعی حقوق، ناپ تول اور دھوکہ سے بچاؤ', en: 'Employee & Employer Rights, Honest Weights & Avoiding Fraud', kw: ['salary', 'employee rights', 'fraud', 'ملازم کے حقوق'], guide: 'sood-riba-aur-jaiz-karobar' },

  // =========================================================================
  // 12. WIRASAT AUR JAIDAD
  // =========================================================================
  {
    id: 'wirasat-ki-taqseem-ahkam',
    cat: 'wirasat-aur-jaidad',
    sub: 'wirasat-shares',
    ur: 'وراثت کی تقسیم، ورثاء کے قرآنی حصے، قرض، وصیت اور حق تلفی کی وعید',
    en: 'Islamic Inheritance Distribution, Quranic Shares, Debts, Wills & Rights of Heirs',
    sumUr: 'بیٹا و بیٹی، بیوی و شوہر، والدین اور بہن بھائی کا حصہ، قرض و وصیت، زندگی میں ہبہ اور وراثت روکنے کا گناہ۔',
    sumEn: 'Shares of sons, daughters, spouses, parents and siblings from Surah An-Nisa, debts, wills & lifetime gifts.',
    kw: ['wirasat', 'inheritance', 'faraid', 'wasiyyat', 'hibah', 'property', 'وراثت', 'جائیداد'],
    q: [
      { ur: 'ترکہ تقسیم کرنے سے پہلے تجہیز و تکفین، قرض اور وصیت کی ترتیب کیا ہے؟', en: 'What comes first before dividing inheritance among heirs?' },
      { ur: 'بیٹیوں یا بہنوں کو وراثت سے محروم کرنے کی شرعی وعید کیا ہے؟', en: 'What is the ruling on depriving daughters or sisters of inheritance?' },
    ],
    status: 'published',
    tool: '/tools/inheritance',
  },
  { id: 'wirasat-hibah-yateem-maal', cat: 'wirasat-aur-jaidad', sub: 'debts-wasiyyat-property', ur: 'زندگی میں جائیداد ہبہ کرنا، وصیت اور یتیم کے مال کے احکام', en: 'Lifetime Property Gifts (Hibah), Wills & Protecting Orphan Wealth', kw: ['hibah', 'wasiyyat', 'orphan property', 'ہبہ'], tool: '/tools/inheritance', guide: 'wirasat-ki-taqseem-ahkam' },

  // =========================================================================
  // 13. JANAZAH AUR WAFAT
  // =========================================================================
  {
    id: 'janazah-tadfeen-aur-qabristan',
    cat: 'janazah-aur-wafat',
    sub: 'janazah-burial',
    ur: 'وفات کے آداب، میت کا غسل، کفن، نمازِ جنازہ، تدفین اور تعزیت',
    en: 'Death Etiquette, Ghusl of Deceased, Kafan, Janazah Prayer, Burial & Condolence',
    sumUr: 'سکراتِ موت کی تلقین، مسنون غسل و کفن، ۴ تکبیراتِ جنازہ، دعائیں، لحد و تدفین، قرض و وصیت اور تعزیت۔',
    sumEn: 'Complete funeral steps: washing, shrouding, 4-Takbir Janazah, burial, condolences & settling debts.',
    kw: ['janazah', 'funeral', 'ghusl deceased', 'kafan', 'burial', 'condolence', 'جنازہ', 'تدفین'],
    q: [
      { ur: 'نمازِ جنازہ کا مسنون طریقہ اور تکبیرات کی تعداد کیا ہے؟', en: 'How is Janazah prayer offered and how many Takbeers does it have?' },
      { ur: 'میت کے ذمے قرض کی ادائیگی کی کیا اہمیت ہے؟', en: 'How urgent is it to settle the deceased’s debts?' },
    ],
    status: 'published',
    legacy: ['janazah'],
    tool: '/features/learn',
  },
  { id: 'taziyat-marhoom-walidain-huqooq', cat: 'janazah-aur-wafat', sub: 'condolences-deceased-rights', ur: 'تعزیت، مرحومین کے لیے دعا، فوت شدہ والدین کے حقوق اور جنازہ کی غلطیاں', en: 'Condolence, Prayers for Deceased, Parents’ Rights & Funeral Mistakes', kw: ['condolence', 'deceased parents', 'تعزیت'], guide: 'janazah-tadfeen-aur-qabristan' },

  // =========================================================================
  // 14. SAFAR AUR MUSAFIR KE MASAIL
  // =========================================================================
  {
    id: 'safar-qasr-aur-beemar-ki-namaz',
    cat: 'safar-aur-musafir',
    sub: 'travel-prayer-fasting',
    ur: 'سفر میں قصر و جمع نماز، روزہ، ٹرین و ہوائی جہاز میں نماز اور قبلہ',
    en: 'Travel Prayer (Qasr & Combining), Travel Fasting, Transport Salah & Qibla',
    sumUr: 'قصر نماز کے احکام، دو نمازوں کو جمع کرنا، سفر میں روزے کی رخصت، جہاز و ٹرین میں قبلہ، وضو، محرم اور دعائیں۔',
    sumEn: 'Shortening 4-rakat prayers, combining Dhuhr/Asr & Maghrib/Isha, fasting concessions & travel worship.',
    kw: ['safar', 'qasr', 'travel', 'jama', 'airplane prayer', 'train', 'qibla', 'سفر', 'قصر'],
    q: [
      { ur: 'سفر میں کن نمازوں میں قصر کیا جاتا ہے اور کتنی رکعتیں پڑھی جاتی ہیں؟', en: 'Which prayers are shortened in travel and to how many rakats?' },
      { ur: 'ہوائی جہاز یا ٹرین میں قبلہ رخ نہ مل سکے تو نماز کیسے پڑھیں؟', en: 'How does one pray on a plane or train when facing Qibla changes?' },
    ],
    status: 'published',
    tool: '/tools/qibla',
  },
  { id: 'safar-wuzu-mahram-duain', cat: 'safar-aur-musafir', sub: 'travel-purification-etiquette', ur: 'سفر میں وضو و تیمم، محرم، سفر کی دعائیں اور مسافر کے آداب', en: 'Travel Wudu/Tayammum, Mahram, Travel Duas & Etiquette', kw: ['travel dua', 'mahram travel', 'سفر کی دعا'], guide: 'safar-qasr-aur-beemar-ki-namaz' },

  // =========================================================================
  // 15. AKHLAQ AUR MUASHRATI MASAIL
  // =========================================================================
  {
    id: 'gheebat-bohtan-aur-huqooq-ul-ibad',
    cat: 'akhlaq-muashrati-masail',
    sub: 'tongue-heart-ethics',
    ur: 'جھوٹ، غیبت، بہتان، چغلی، حسد، غصہ، امانت اور حقوق العباد کے مسائل',
    en: 'Truthfulness, Avoiding Gheebat, Slander, Envy, Anger & Fulfilling Human Rights',
    sumUr: 'زبان کی حفاظت، مذاق میں جھوٹ سے بچاؤ، تکبر و حسد کا علاج، معافی، ایفائے عہد، پڑوسیوں کے حقوق اور سوشل ذمہ داری۔',
    sumEn: 'Safeguarding speech from backbiting and false rumors, controlling pride/anger, honesty & neighbor rights.',
    kw: ['akhlaq', 'gheebat', 'backbiting', 'slander', 'envy', 'arrogance', 'amanat', 'غیبت', 'حقوق العباد'],
    q: [
      { ur: 'غیبت اور بہتان میں کیا فرق ہے اور اس کی تلافی کیسے ہو گی؟', en: 'What distinguishes backbiting from slander and how do we repent from it?' },
      { ur: 'کیا ہنسی مذاق میں بھی جھوٹ بولنا جائز نہیں؟', en: 'Is lying to make others laugh prohibited in Islam?' },
    ],
    status: 'published',
  },
  { id: 'padosi-musalman-haq-maarna', cat: 'akhlaq-muashrati-masail', sub: 'social-rights-conduct', ur: 'پڑوسیوں، مسلمانوں کے حقوق، معافی اور کسی کا حق مارنے کی وعید', en: 'Rights of Neighbors & Fellow Muslims, Forgiveness & Not Usurping Rights', kw: ['neighbors', 'muslim rights', 'پڑوسیوں کے حقوق'], guide: 'gheebat-bohtan-aur-huqooq-ul-ibad' },

  // =========================================================================
  // 16. QASAM, MANNAT AUR TAWBAH
  // =========================================================================
  {
    id: 'qasam-kaffara-aur-tawbah',
    cat: 'qasam-mannat-tawbah',
    sub: 'qasam-mannat',
    ur: 'قسم کے احکام و کفارہ، منت (نذر)، سچی توبہ اور حقوق العباد کی تلافی',
    en: 'Oaths & Kaffarah, Vows (Nadhr), Sincere Tawbah & Returning Usurped Rights',
    sumUr: 'ارادی و غیر ارادی قسم، قسم توڑنے کا قرآنی کفارہ، منت کی اقسام، توبہ النصوح، استغفار اور حق کی واپسی۔',
    sumEn: 'Binding vs unintentional oaths, Quranic Kaffarah (feeding 10 needy / fasting 3 days), vows & sincere Tawbah.',
    kw: ['qasam', 'oath', 'kaffarah', 'mannat', 'nazar', 'tawbah', 'istighfar', 'قسم', 'منت', 'توبہ'],
    q: [
      { ur: 'قسم ٹوٹنے پر قرآن میں کیا کفارہ مقرر کیا گیا ہے؟', en: 'What expiation does Qur’an 5:89 prescribe for breaking an oath?' },
      { ur: 'حقوق العباد سے جڑے گناہ کی توبہ کیسے قبول ہوتی ہے؟', en: 'What extra condition applies when repenting from wronging another person?' },
    ],
    status: 'published',
  },
  { id: 'tawbah-istighfar-haq-wapsi', cat: 'qasam-mannat-tawbah', sub: 'tawbah-huqooq-ul-ibad', ur: 'سچی توبہ، استغفار، گناہ کے بعد اصلاح اور حق کی واپسی', en: 'Sincere Repentance, Istighfar, Moral Reform & Restoring Rights', kw: ['tawbah', 'repentance', 'توبہ'], guide: 'qasam-kaffara-aur-tawbah' },

  // =========================================================================
  // 17. MASJID AUR IBADAT KE ADDITIONAL MASAIL
  // =========================================================================
  {
    id: 'masjid-adaab-aur-tilawat-quran',
    cat: 'masjid-ibadat-additional',
    sub: 'masjid-congregation',
    ur: 'مسجد کے آداب، تحیۃ المسجد، اذان و اقامت، صف بندی، تلاوت و سجدہ تلاوت',
    en: 'Mosque Etiquette, Tahiyyatul Masjid, Adhan/Iqamah, Rows, Quran Recitation & Sajda Tilawat',
    sumUr: 'مسجد میں حاضری کے مسنون آداب، خطبہ جمعہ، امام و مؤذن کا احترام، اعتکاف، قرآن کی تلاوت، سجدہ تلاوت اور صف کی درستی۔',
    sumEn: 'Entering the mosque, greeting prayer, Adhan & Iqamah, Jumuah Khutbah etiquette, Quran reading & Sajda Tilawat.',
    kw: ['masjid', 'tahiyyatul masjid', 'adhan', 'iqamah', 'tilawat', 'sajda tilawat', 'صف بندی', 'مسجد'],
    q: [
      { ur: 'مسجد میں داخل ہونے پر بیٹھنے سے پہلے تحیۃ المسجد کا کیا حکم ہے؟', en: 'What is the prophetic instruction regarding Tahiyyatul Masjid upon entering?' },
      { ur: 'سجدہ تلاوت کا مسنون طریقہ کیا ہے؟', en: 'How is Sajda Tilawat performed when reciting or hearing an ayah of prostration?' },
    ],
    status: 'published',
  },
  { id: 'quran-tilawat-sajda-tilawat-itikaf', cat: 'masjid-ibadat-additional', sub: 'quran-dua-itikaf', ur: 'تلاوتِ قرآن، سجدہ تلاوت، مسجد کی صفائی اور اعتکاف کے آداب', en: 'Quran Recitation, Sajda Tilawat, Cleanliness & Itikaf Etiquette', kw: ['sajda tilawat', 'quran adab', 'سجدہ تلاوت'], guide: 'masjid-adaab-aur-tilawat-quran' },

  // =========================================================================
  // 18. LIBAS, SAFAI AUR PERSONAL LIFE
  // =========================================================================
  {
    id: 'libas-safai-aur-fitrat-adaab',
    cat: 'libas-safai-personal',
    sub: 'dress-hygiene',
    ur: 'ستر و لباس، کپڑوں کی طہارت، جسمانی صفائی (فطرت) اور روزمرہ کے مسنون آداب',
    en: 'Awrah, Islamic Dress Code, Clothing Purity, Fitrah Hygiene & Daily Sunnah Manners',
    sumUr: 'لباس و حیا کے شرعی حدود، جوتے و جرابیں، بال و ناخن کا حکم، سونے جاگنے، سلام و مصافحہ، گھر میں داخلے اور کھانے کے آداب۔',
    sumEn: 'Covering Awrah, avoiding pride in garments, clean shoes/socks, natural Fitrah hygiene & daily prophetic manners.',
    kw: ['libas', 'dress', 'awrah', 'hygiene', 'fitrah', 'nails', 'salam', 'sleep', 'لباس', 'صفائی', 'آداب'],
    q: [
      { ur: 'سنتِ فطرت کے پانچ صفائی کے اعمال کون سے ہیں؟', en: 'What are the five practices of natural hygiene (Fitrah) in Sahih Hadith?' },
      { ur: 'کسی کے گھر میں داخل ہونے سے پہلے اجازت لینے کا قرآنی حکم کیا ہے؟', en: 'What does Islam teach about asking permission before entering homes?' },
    ],
    status: 'published',
  },
  { id: 'sone-salam-ghar-mehman-adaab', cat: 'libas-safai-personal', sub: 'daily-sunnah-etiquette', ur: 'سونے جاگنے، سلام و مصافحہ، گھر میں داخلے اور مہمان نوازی کے آداب', en: 'Sleeping, Greeting (Salam), Entering Homes & Hospitality Etiquette', kw: ['salam', 'musafaha', 'hospitality', 'سلام'], guide: 'libas-safai-aur-fitrat-adaab' },

  // =========================================================================
  // 19. DUA, ZIKR AUR RUQYAH
  // =========================================================================
  {
    id: 'dua-azkar-aur-masnoon-ruqyah',
    cat: 'dua-zikr-ruqyah',
    sub: 'dua-adhkar',
    ur: 'دعا کا مسنون طریقہ، قبولیت، صبح و شام کے اذکار، استغفار اور مسنون رقیہ (دم)',
    en: 'Sunnah Method of Dua, Acceptance, Morning/Evening Adhkar, Istighfar & Masnoon Ruqyah',
    sumUr: 'دعا کی اہمیت و آداب، قبولیت کی شرائط، روزمرہ کے اذکار، سونے جاگنے، سفر و بیماری کی دعائیں، قرآن سے دم اور غلطیاں۔',
    sumEn: 'Conditions for answered prayer, daily Adhkar, Sayyidul Istighfar, illness duas, Quranic Ruqyah & avoiding errors.',
    kw: ['dua', 'zikr', 'dhikr', 'azkar', 'ruqyah', 'dam', 'istighfar', 'دعا', 'ذکر', 'رقیہ'],
    q: [
      { ur: 'دعا کی قبولیت کی شرائط اور دعا میں جلدی نہ کرنے کا کیا مطلب ہے؟', en: 'What does it mean not to show impatience when waiting for Dua to be answered?' },
      { ur: 'قرآن و صحیح حدیث سے مسنون رقیہ (دم) کرنے کا صحیح طریقہ کیا ہے؟', en: 'How is authentic Ruqyah performed using the Qur’an and Sunnah?' },
    ],
    status: 'published',
    tool: '/library/duas',
  },
  { id: 'subah-shaam-azkar-bimari-ruqyah', cat: 'dua-zikr-ruqyah', sub: 'masnoon-ruqyah-healing', ur: 'صبح و شام کے اذکار، بیماری کی دعائیں، قرآن سے دم اور دعا کی غلطیاں', en: 'Morning/Evening Adhkar, Illness Duas, Quranic Healing & Mistakes in Dua', kw: ['ruqyah', 'subah shaam azkar', 'دم'], tool: '/library/duas', guide: 'dua-azkar-aur-masnoon-ruqyah' },

  // =========================================================================
  // 20. TALEEM, ROZGAR AUR SOCIAL MEDIA
  // =========================================================================
  {
    id: 'social-media-tasweer-aur-digital-ikhlaqiyat',
    cat: 'taleem-rozgar-social-media',
    sub: 'social-media-digital',
    ur: 'تعلیم، روزگار، امتحان میں نقل، کاپی رائٹ، آن لائن کمائی اور سوشل میڈیا اخلاقیات',
    en: 'Education, Employment, Exam Honesty, Copyright, Online Earning & Social Media Ethics',
    sumUr: 'پیشہ ورانہ دیانتداری، طلباء کی ذمہ داریاں، نقل کی ممانعت، سافٹ ویئر کاپی رائٹ، دینی معلومات کی تحقیق (تبین) اور ڈیجیٹل آداب۔',
    sumEn: 'Student & workplace integrity, prohibiting exam cheating, software/IP respect, verifying info (49:6) & online trade.',
    kw: ['social media', 'fake news', 'cheating', 'copyright', 'online earning', 'employment', 'تعلیم', 'سوشل میڈیا'],
    q: [
      { ur: 'سوشل میڈیا پر بغیر تصدیق کوئی خبر یا دینی پوسٹ آگے شیئر کرنے کا کیا حکم ہے؟', en: 'What is the ruling on forwarding unverified news or religious posts online?' },
      { ur: 'امتحان میں نقل اور ملازمت کے وقت میں کوتاہی کا شرعی حکم کیا ہے؟', en: 'What does Islam say about exam cheating and neglecting workplace duties?' },
    ],
    status: 'published',
  },
  { id: 'talib-ilm-exam-copyright-workplace', cat: 'taleem-rozgar-social-media', sub: 'education-career', ur: 'طلباء کی ذمہ داریاں، امتحان میں نقل، کاپی رائٹ اور دفتری تعامل', en: 'Student Duties, Exam Cheating, Copyright & Workplace Interaction', kw: ['student', 'cheating', 'copyright', 'workplace', 'امتحان میں نقل'], guide: 'social-media-tasweer-aur-digital-ikhlaqiyat' },
];

export const FIQH_TOPIC_CATALOG: FiqhTopicCatalogItem[] = RAW_TOPICS.map(tItem);

// Fast lookup maps
export const CATEGORY_BY_ID = new Map(
  FIQH_MASTER_CATEGORIES.map((c) => [c.id, c])
);

export const TOPIC_BY_ID = new Map(
  FIQH_TOPIC_CATALOG.map((item) => [item.id, item])
);

export const LEGACY_TO_CANONICAL_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const item of FIQH_TOPIC_CATALOG) {
    for (const legacy of item.legacyIds ?? []) {
      map[legacy] = item.id;
    }
  }
  return map;
})();

export function resolveTopicByIdOrLegacy(rawId: string): FiqhTopicCatalogItem | undefined {
  const canonical = LEGACY_TO_CANONICAL_ID[rawId] ?? rawId;
  return TOPIC_BY_ID.get(canonical);
}

export function getCategoryStats(categoryId: string): {
  totalTopics: number;
  publishedTopics: number;
  queuedTopics: number;
} {
  const list = FIQH_TOPIC_CATALOG.filter((t) => t.categoryId === categoryId);
  const publishedTopics = list.filter((t) => t.status === 'published').length;
  return {
    totalTopics: list.length,
    publishedTopics,
    queuedTopics: list.length - publishedTopics,
  };
}

export function getGlobalFiqhStats(): {
  categoriesCount: number;
  subcategoriesCount: number;
  totalTopics: number;
  publishedTopics: number;
  queuedTopics: number;
} {
  const publishedTopics = FIQH_TOPIC_CATALOG.filter((t) => t.status === 'published').length;
  const subcategoriesCount = FIQH_MASTER_CATEGORIES.reduce(
    (sum, cat) => sum + cat.subcategories.length,
    0
  );
  return {
    categoriesCount: FIQH_MASTER_CATEGORIES.length,
    subcategoriesCount,
    totalTopics: FIQH_TOPIC_CATALOG.length,
    publishedTopics,
    queuedTopics: FIQH_TOPIC_CATALOG.length - publishedTopics,
  };
}
