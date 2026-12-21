// v4 Hierarchical Main Categories (18 unique icons) & Subcategories (34 narration-backed subdivisions)
export const VERIFIED_CATEGORIES = [
  { id: 'inside-salah', name: 'Duas Inside Salah', nameUr: 'نماز کے اندر کی دعائیں', icon: 'ri-compasses-2-line' },
  { id: 'after-salah', name: 'After Obligatory Prayers', nameUr: 'فرض نمازوں کے بعد کے اذکار', icon: 'ri-check-double-line' },
  { id: 'morning-adhkar', name: 'Morning Adhkar', nameUr: 'صبح کے اذکار', icon: 'ri-sun-line' },
  { id: 'evening-adhkar', name: 'Evening Adhkar', nameUr: 'شام کے اذکار', icon: 'ri-moon-line' },
  { id: 'waking-sleeping', name: 'Waking Up & Sleeping', nameUr: 'بیداری اور نیند کے اذکار', icon: 'ri-zzz-line' },
  { id: 'daily-purification-home', name: 'Wudu, Clothing & Home', nameUr: 'وضو، لباس اور گھر کی دعائیں', icon: 'ri-home-heart-line' },
  { id: 'adhan-mosque', name: 'Adhan & Mosque', nameUr: 'اذان اور مسجد کی دعائیں', icon: 'ri-community-line' },
  { id: 'food-fasting', name: 'Eating, Fasting & Eid', nameUr: 'کھانا پینا، روزہ اور عید', icon: 'ri-restaurant-line' },
  { id: 'travelling', name: 'Travelling & Returning', nameUr: 'سفر اور واپسی کی دعائیں', icon: 'ri-route-line' },
  { id: 'protection-trials', name: 'Protection, Waswasah & Trials', nameUr: 'حفاظت، وسوسے اور فتنوں سے پناہ', icon: 'ri-shield-check-line' },
  { id: 'forgiveness-distress-debt', name: 'Forgiveness, Distress & Debt', nameUr: 'استغفار، غم، قرض اور رزق', icon: 'ri-mental-health-line' },
  { id: 'illness-death-funeral', name: 'Illness, Death, Janazah & Graves', nameUr: 'بیماری، موت، جنازہ اور قبور', icon: 'ri-heart-pulse-line' },
  { id: 'parents-family-marriage', name: 'Parents, Family & Marriage', nameUr: 'والدین، خاندان اور نکاح', icon: 'ri-parent-line' },
  { id: 'weather-nature', name: 'Rain, Wind, Thunder & Moon', nameUr: 'بارش، آندھی، گرج اور نیا چاند', icon: 'ri-rainy-line' },
  { id: 'hajj-umrah', name: 'Hajj & Umrah', nameUr: 'حج اور عمرہ کی دعائیں', icon: 'ri-map-pin-2-line' },
  { id: 'manners-gatherings', name: 'Greetings, Manners & Gatherings', nameUr: 'سلام، آداب، مجالس اور بازار', icon: 'ri-chat-smile-3-line' },
  { id: 'comprehensive-praise', name: 'Comprehensive Duas, Knowledge & Praise', nameUr: 'جامع نبوی دعائیں، علم اور تسبیح', icon: 'ri-award-line' },
  { id: 'quranic-supplications', name: 'Quranic Supplications (Rabbana & Rabbi)', nameUr: 'قرآنی دعائیں (ربنا اور ربی)', icon: 'ri-book-mark-line' },
];

export const VERIFIED_SUBCATEGORIES = [
  // Inside Salah (10 subcategories)
  { id: 'salah-istiftah', categoryId: 'inside-salah', name: 'Opening Supplications (Sana / Istiftah)', nameUr: 'نماز کی ثنا اور افتتاحی دعائیں' },
  { id: 'salah-ruku', categoryId: 'inside-salah', name: 'Ruku Tasbih & Supplications', nameUr: 'رکوع کی تسبیحات اور دعائیں' },
  { id: 'salah-itidal', categoryId: 'inside-salah', name: 'Rising from Ruku (I‘tidal)', nameUr: 'رکوع سے اٹھنے کی دعائیں' },
  { id: 'salah-sujud', categoryId: 'inside-salah', name: 'Sujud Tasbih & Supplications', nameUr: 'سجدے کی تسبیحات اور دعائیں' },
  { id: 'salah-between-sujud', categoryId: 'inside-salah', name: 'Between Two Prostrations (Jalsah)', nameUr: 'دو سجدوں کے درمیان کی دعائیں' },
  { id: 'salah-tashahhud', categoryId: 'inside-salah', name: 'Tashahhud (All Authentic Variants)', nameUr: 'تشہد کی مختلف صحیح روایات' },
  { id: 'salah-durood', categoryId: 'inside-salah', name: 'Durood / Salawat (Authentic Variants)', nameUr: 'درودِ ابراہیمی اور دیگر صحیح روایات' },
  { id: 'salah-before-salam', categoryId: 'inside-salah', name: 'After Tashahhud & Before Salam', nameUr: 'تشہد کے بعد اور سلام سے پہلے کی دعائیں' },
  { id: 'salah-witr-qunut', categoryId: 'inside-salah', name: 'Witr & Qunut', nameUr: 'وتر اور دعائے قنوت' },
  { id: 'salah-special-positions', categoryId: 'inside-salah', name: 'Sujud at-Tilawah & Istikharah', nameUr: 'سجدۂ تلاوت اور دعائے استخارہ' },

  // After Salah (2 subcategories)
  { id: 'after-salah-immediate', categoryId: 'after-salah', name: 'Istighfar, Tahlil & Tasbih', nameUr: 'استغفار، تہلیل اور تسبیحات' },
  { id: 'after-salah-specific', categoryId: 'after-salah', name: 'Post-Fajr, Refuges & Quranic Recitations', nameUr: 'فجر کے بعد، پناہ اور قرآنی آیات' },

  // Waking & Sleeping (3 subcategories)
  { id: 'waking-up', categoryId: 'waking-sleeping', name: 'Upon Waking Up', nameUr: 'نیند سے بیدار ہونے کی دعائیں' },
  { id: 'before-sleep', categoryId: 'waking-sleeping', name: 'Before Going to Sleep', nameUr: 'سونے سے پہلے کی دعائیں' },
  { id: 'night-dreams', categoryId: 'waking-sleeping', name: 'Waking at Night & Dreams', nameUr: 'رات میں آنکھ کھلنے اور خوابوں کی دعائیں' },

  // Daily Purification & Home (3 subcategories)
  { id: 'wudu-purification', categoryId: 'daily-purification-home', name: 'Wudu & Purification', nameUr: 'وضو اور طہارت کی دعائیں' },
  { id: 'restroom-clothing', categoryId: 'daily-purification-home', name: 'Restroom, Clothing & Mirror', nameUr: 'بیت الخلا، لباس اور آئینہ کی دعائیں' },
  { id: 'home-entry', categoryId: 'daily-purification-home', name: 'Entering & Leaving Home', nameUr: 'گھر میں داخل ہونے اور نکلنے کی دعائیں' },

  // Adhan & Mosque (2 subcategories)
  { id: 'adhan-iqamah', categoryId: 'adhan-mosque', name: 'Adhan & Call to Prayer', nameUr: 'اذان سننے اور بعد کی دعائیں' },
  { id: 'mosque-entry', categoryId: 'adhan-mosque', name: 'Going to, Entering & Leaving Mosque', nameUr: 'مسجد جانے، داخل ہونے اور نکلنے کی دعائیں' },

  // Food & Fasting (2 subcategories)
  { id: 'eating-drinking', categoryId: 'food-fasting', name: 'Eating, Drinking & Hosting', nameUr: 'کھانے پینے اور میزبانی کی دعائیں' },
  { id: 'fasting-ramadan-eid', categoryId: 'food-fasting', name: 'Fasting, Laylat al-Qadr & Eid', nameUr: 'روزہ، شبِ قدر اور عید کی دعائیں' },

  // Protection & Trials (2 subcategories)
  { id: 'protection-harm', categoryId: 'protection-trials', name: 'Protection from Harm, Illness & Evil', nameUr: 'ہر شر اور نقصان سے حفاظت' },
  { id: 'waswasah-trials', categoryId: 'protection-trials', name: 'Doubts, Shirk, Waswasah & Enemies', nameUr: 'وسوسے، شرک، فتنوں اور دشمنوں سے پناہ' },

  // Forgiveness, Distress & Debt (3 subcategories)
  { id: 'forgiveness-repentance', categoryId: 'forgiveness-distress-debt', name: 'Istighfar & Repentance', nameUr: 'استغفار اور توبہ کی دعائیں' },
  { id: 'anxiety-distress', categoryId: 'forgiveness-distress-debt', name: 'Anxiety, Grief & Calamity', nameUr: 'غم، پریشانی اور مصیبت کی دعائیں' },
  { id: 'debt-provision', categoryId: 'forgiveness-distress-debt', name: 'Debt Relief & Lawful Provision', nameUr: 'قرض کی ادائیگی اور رزقِ حلال' },

  // Illness, Death, Janazah & Graves (4 subcategories)
  { id: 'illness-sick', categoryId: 'illness-death-funeral', name: 'Illness, Pain & Visiting the Sick', nameUr: 'بیماری، درد اور عیادت کی دعائیں' },
  { id: 'death-dying', categoryId: 'illness-death-funeral', name: 'Death & Moments of Passing', nameUr: 'موت اور نزع کے اوقات کی دعائیں' },
  { id: 'funeral-prayer', categoryId: 'illness-death-funeral', name: 'Funeral Prayer (Janazah)', nameUr: 'نمازِ جنازہ کی دعائیں' },
  { id: 'deceased-burial', categoryId: 'illness-death-funeral', name: 'Condolences, Burial & Visiting Graves', nameUr: 'تعزیت، تدفین اور زیارتِ قبور' },

  // Parents, Family & Marriage (3 subcategories)
  { id: 'parents', categoryId: 'parents-family-marriage', name: 'Duas for Parents', nameUr: 'والدین کے لیے دعائیں' },
  { id: 'family-children', categoryId: 'parents-family-marriage', name: 'Family & Children', nameUr: 'خاندان اور اولاد کی دعائیں' },
  { id: 'marriage-newlyweds', categoryId: 'parents-family-marriage', name: 'Marriage & Newlyweds', nameUr: 'نکاح اور شادی کی دعائیں' },

  // Comprehensive Praise & Knowledge (3 subcategories)
  { id: 'comprehensive-prophetic', categoryId: 'comprehensive-praise', name: 'Comprehensive Prophetic Duas (Jawami‘ al-Du‘a)', nameUr: 'جامع نبوی دعائیں (جوامع الدعا)' },
  { id: 'knowledge-guidance', categoryId: 'comprehensive-praise', name: 'Knowledge, Heart & Guidance', nameUr: 'علم، دل اور ہدایت کی دعائیں' },
  { id: 'praise-salawat', categoryId: 'comprehensive-praise', name: 'Praise, Tasbih & Salawat', nameUr: 'حمد، تسبیح اور درود' },
];

// Map legacy flat v3 category IDs -> [mainCategoryId, subcategoryId?] so old bookmarks/links & existing part files map seamlessly!
export const LEGACY_CAT_MAP = {
  'morning-adhkar': ['morning-adhkar', null],
  'evening-adhkar': ['evening-adhkar', null],
  'waking-up': ['waking-sleeping', 'waking-up'],
  'sleeping-night': ['waking-sleeping', 'before-sleep'],
  'wudu-purification': ['daily-purification-home', 'wudu-purification'],
  'restroom-clothing': ['daily-purification-home', 'restroom-clothing'],
  'home-entry': ['daily-purification-home', 'home-entry'],
  'adhan-iqamah': ['adhan-mosque', 'adhan-iqamah'],
  'mosque': ['adhan-mosque', 'mosque-entry'],
  'salah-opening-tashahhud': ['inside-salah', 'salah-istiftah'],
  'ruku-sujud': ['inside-salah', 'salah-sujud'],
  'after-salah': ['after-salah', 'after-salah-immediate'],
  'witr-qunut': ['inside-salah', 'salah-witr-qunut'],
  'istikharah': ['inside-salah', 'salah-special-positions'],
  'eating-drinking': ['food-fasting', 'eating-drinking'],
  'fasting-ramadan-eid': ['food-fasting', 'fasting-ramadan-eid'],
  'travelling': ['travelling', null],
  'protection-harm': ['protection-trials', 'protection-harm'],
  'waswasah-trials': ['protection-trials', 'waswasah-trials'],
  'forgiveness-repentance': ['forgiveness-distress-debt', 'forgiveness-repentance'],
  'anxiety-distress': ['forgiveness-distress-debt', 'anxiety-distress'],
  'debt-provision': ['forgiveness-distress-debt', 'debt-provision'],
  'illness-sick': ['illness-death-funeral', 'illness-sick'],
  'death-dying': ['illness-death-funeral', 'death-dying'],
  'funeral-prayer': ['illness-death-funeral', 'funeral-prayer'],
  'deceased-duas': ['illness-death-funeral', 'deceased-burial'],
  'burial-graves': ['illness-death-funeral', 'deceased-burial'],
  'parents': ['parents-family-marriage', 'parents'],
  'family-children': ['parents-family-marriage', 'family-children'],
  'marriage-newlyweds': ['parents-family-marriage', 'marriage-newlyweds'],
  'weather-nature': ['weather-nature', null],
  'hajj-umrah': ['hajj-umrah', null],
  'manners-greetings': ['manners-gatherings', null],
  'gatherings-market': ['manners-gatherings', null],
  'comprehensive-prophetic': ['comprehensive-praise', 'comprehensive-prophetic'],
  'knowledge-guidance': ['comprehensive-praise', 'knowledge-guidance'],
  'praise-salawat': ['comprehensive-praise', 'praise-salawat'],
  'quranic-supplications': ['quranic-supplications', null],
};
