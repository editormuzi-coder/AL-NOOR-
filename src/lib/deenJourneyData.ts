export type LocalizedText = {
  en: string;
  ur: string;
};

export interface VerifiedVirtue {
  arabic?: string;
  translation: LocalizedText;
  source: string;
  reference: string;
  grading: string;
}

export type FarzSalahId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface FarzSalahItem {
  id: FarzSalahId;
  name: LocalizedText;
  arabic: string;
  rakahs: number;
  icon: string;
  note: LocalizedText;
  virtue?: VerifiedVirtue;
}

export type WorshipClassification =
  | 'fard'
  | 'wajib_or_sunnah_muakkadah'
  | 'sunnah_muakkadah'
  | 'sunnah'
  | 'nafl';

export type SunnahGroup = 'rawatib' | 'sunnah_nafl';

export interface SunnahPrayerItem {
  id: string;
  group: SunnahGroup;
  classification?: WorshipClassification;
  name: LocalizedText;
  arabic: string;
  rakahs: string;
  /** Optional selectable Rak'ah counts so users record what they actually performed */
  rakahOptions?: number[];
  defaultRakahs?: number;
  timing: LocalizedText;
  /** Authentic scholarly context explaining narration variations (e.g. total vs sets) */
  fiqhNote?: LocalizedText;
  reference: string;
  grading: string;
  icon: string;
  virtue: VerifiedVirtue;
  linkedSadaqahKey?: 'duha';
}

export type AzkarCategoryId =
  | 'morning'
  | 'evening'
  | 'after_salah'
  | 'before_sleep'
  | 'waking_up'
  | 'daily_duas'
  | 'travel'
  | 'tasbihat'
  | 'other';

export interface AzkarCategoryMeta {
  id: AzkarCategoryId;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: string;
}

export interface AzkarItem {
  id: string;
  category: AzkarCategoryId;
  title: LocalizedText;
  arabic: string;
  transliteration: string;
  translation: LocalizedText;
  targetCount: number;
  source: string;
  reference: string;
  grading: string;
  virtue?: LocalizedText;
}

export interface SadaqahExampleItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  arabic?: string;
  reference: string;
  icon: string;
  kind: 'duha' | 'dhikr' | 'action';
}

export interface GoodDeedTemplate {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
}

export type SpecialWorshipCategory = 'friday' | 'weekly_fast' | 'monthly_fast' | 'ongoing';

export interface SpecialWorshipItem {
  id: string;
  category: SpecialWorshipCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  arabic?: string;
  reference: string;
  grading: string;
  icon: string;
  timingNote: LocalizedText;
  virtue?: VerifiedVirtue;
}

export interface QuranWbwWord {
  arabic: string;
  transliteration: string;
  en: string;
  ur: string;
}

export interface QuranWbwLesson {
  id: string;
  surahId: number;
  ayahRef: string;
  title: LocalizedText;
  words: QuranWbwWord[];
}

export interface VerifiedHadithQuote {
  id: string;
  topic: LocalizedText;
  arabic: string;
  translation: LocalizedText;
  book: string;
  reference: string;
  grading: string;
}

export interface CelebrationMessage {
  level: 'item' | 'category' | 'daily_goal';
  title: LocalizedText;
  subtitle: LocalizedText;
}

const COMPLETE_AYAT_AL_KURSI_AR =
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ';

const COMPLETE_AYAT_AL_KURSI_TR =
  'Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta’khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhalladhi yashfa‘u ‘indahu illa bi’idhnih. Ya‘lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bishay’in min ‘ilmihi illa bima sha’. Wasi‘a kursiyyuhus-samawati wal-ard, wa la ya’uduhu hifdhuhuma, wa Huwal-‘Aliyyul-‘Adhim.';

const COMPLETE_AYAT_AL_KURSI_EN =
  'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.';

const COMPLETE_AYAT_AL_KURSI_UR =
  'اللہ کے سوا کوئی معبود نہیں، وہ زندہ ہے، سب کو سنبھالنے والا ہے۔ اسے نہ اونگھ آتی ہے نہ نیند۔ جو کچھ آسمانوں اور زمین میں ہے سب اسی کا ہے۔ کون ہے جو اس کی اجازت کے بغیر اس کے حضور سفارش کر سکے؟ وہ جانتا ہے جو ان کے آگے ہے اور جو ان کے پیچھے ہے، اور وہ اس کے علم میں سے کسی چیز کا احاطہ نہیں کر سکتے مگر جتنا وہ چاہے۔ اس کی کرسی آسمانوں اور زمین کو گھیرے ہوئے ہے اور ان کی حفاظت اسے تھکاتی نہیں، اور وہ بلند اور عظمت والا ہے۔';

const THREE_QULS_AR =
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ';

export const FARZ_SALAH_ITEMS: FarzSalahItem[] = [
  {
    id: 'fajr',
    name: { en: 'Fajr', ur: 'فجر' },
    arabic: 'الْفَجْر',
    rakahs: 2,
    icon: 'ri-sun-foggy-line',
    note: { en: '2 Farz · Obligatory dawn prayer', ur: '۲ فرض · صبح کی فرض نماز' },
    virtue: {
      arabic: 'مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ',
      translation: {
        en: 'Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise.',
        ur: 'جس نے دونوں ٹھنڈی نمازیں (فجر اور عصر) پڑھیں وہ جنت میں داخل ہوگا۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '574',
      grading: 'Sahih',
    },
  },
  {
    id: 'dhuhr',
    name: { en: 'Dhuhr', ur: 'ظہر' },
    arabic: 'الظُّهْر',
    rakahs: 4,
    icon: 'ri-sun-line',
    note: { en: '4 Farz · Obligatory midday prayer', ur: '۴ فرض · دوپہر کی فرض نماز' },
    virtue: {
      arabic: 'الصَّلَوَاتُ الْخَمْسُ ... كَفَّارَةٌ لِمَا بَيْنَهُنَّ',
      translation: {
        en: 'The five daily prayers expiate the minor sins between them so long as major sins are avoided.',
        ur: 'پانچوں نمازیں ان کے درمیان ہونے والے گناہوں کا کفارہ بن جاتی ہیں جب تک کبیرہ گناہوں سے بچا جائے۔',
      },
      source: 'Sahih Muslim',
      reference: '233c',
      grading: 'Sahih',
    },
  },
  {
    id: 'asr',
    name: { en: 'Asr', ur: 'عصر' },
    arabic: 'الْعَصْر',
    rakahs: 4,
    icon: 'ri-sun-cloudy-line',
    note: { en: '4 Farz · Obligatory afternoon prayer', ur: '۴ فرض · سہ پہر کی فرض نماز' },
    virtue: {
      arabic: 'مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ',
      translation: {
        en: 'Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise.',
        ur: 'جس نے دونوں ٹھنڈی نمازیں (فجر اور عصر) پڑھیں وہ جنت میں داخل ہوگا۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '574',
      grading: 'Sahih',
    },
  },
  {
    id: 'maghrib',
    name: { en: 'Maghrib', ur: 'مغرب' },
    arabic: 'الْمَغْرِب',
    rakahs: 3,
    icon: 'ri-haze-2-line',
    note: { en: '3 Farz · Obligatory sunset prayer', ur: '۳ فرض · غروب آفتاب کی فرض نماز' },
    virtue: {
      arabic: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ',
      translation: {
        en: 'Maintain with care the obligatory prayers and stand before Allah devoutly.',
        ur: 'سب نمازوں کی پابندی کرو اور اللہ کے سامنے خشوع کے ساتھ کھڑے رہو۔',
      },
      source: 'Quran',
      reference: 'Al-Baqarah 2:238',
      grading: 'Quran',
    },
  },
  {
    id: 'isha',
    name: { en: 'Isha', ur: 'عشاء' },
    arabic: 'الْعِشَاء',
    rakahs: 4,
    icon: 'ri-moon-clear-line',
    note: { en: '4 Farz · Obligatory night prayer', ur: '۴ فرض · رات کی فرض نماز' },
    virtue: {
      arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
      translation: {
        en: 'The most beloved deeds to Allah are those done consistently, even if they are few.',
        ur: 'اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشہ کیا جائے، خواہ وہ تھوڑا ہی ہو۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '6465',
      grading: 'Sahih',
    },
  },
];

/** Friday replacement metadata for the Dhuhr obligatory slot (users never log both) */
export const JUMUAH_SALAH_META: FarzSalahItem = {
  id: 'dhuhr',
  name: { en: 'Jumu‘ah (Friday Prayer)', ur: 'نمازِ جمعہ' },
  arabic: 'الْجُمُعَة',
  rakahs: 2,
  icon: 'ri-building-2-line',
  note: {
    en: '2 Farz in congregation with Khutbah · Replaces Dhuhr on Fridays',
    ur: 'خطبہ کے ساتھ ۲ فرض باجماعت · جمعہ کو ظہر کی جگہ ادا کی جاتی ہے',
  },
  virtue: {
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ',
    translation: {
      en: 'O you who believe, when the call to prayer is made on Friday, hasten to the remembrance of Allah.',
      ur: 'اے ایمان والو! جب جمعہ کے دن نماز کے لیے اذان دی جائے تو اللہ کے ذکر کی طرف دوڑ کر جاؤ۔',
    },
    source: 'Quran',
    reference: 'Al-Jumu‘ah 62:9',
    grading: 'Quran',
  },
};

export const ASRS_SUNNAH_GUIDANCE = {
  title: {
    en: 'Recommended Sunnah before Asr',
    ur: 'عصر سے پہلے مسنون نفلی نماز',
  },
  arabic: 'رَحِمَ اللَّهُ امْرَأً صَلَّى قَبْلَ الْعَصْرِ أَرْبَعًا',
  translation: {
    en: 'May Allah have mercy upon a person who prays four Rak‘ahs before Asr.',
    ur: 'اللہ اس شخص پر رحم فرمائے جو عصر سے پہلے چار رکعتیں پڑھے۔',
  },
  source: 'Jami‘ at-Tirmidhi',
  reference: '430',
  grading: 'Hasan',
};

export const TAHAJJUD_SUPPLICATION = {
  title: {
    en: 'Opening Supplication of Night Prayer (Tahajjud)',
    ur: 'نمازِ تہجد کی مسنون افتتاحی دعا',
  },
  arabic:
    'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ لَكَ مُلْكُ السَّمَوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَوَاتِ وَالأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَقَوْلُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالنَّبِيُّونَ حَقٌّ، وَمُحَمَّدٌ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ حَقٌّ، وَالسَّاعَةُ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ',
  transliteration:
    'Allahumma lakal-hamd, Anta qayyimus-samawati wal-ardi wa man fihinna, wa lakal-hamd, laka mulkus-samawati wal-ardi wa man fihinna, wa lakal-hamd, Anta nurus-samawati wal-ard, wa lakal-hamd, Antal-haqq, wa wa‘dukal-haqq, wa liqa’uka haqq, wa qawluka haqq, wal-jannatu haqq, wan-naru haqq, wan-nabiyyuna haqq, wa Muhammadun sallallahu ‘alayhi wa sallama haqq, was-sa‘atu haqq. Allahumma laka aslamtu, wa bika amantu, wa ‘alayka tawakkaltu, wa ilayka anabtu, wa bika khasamtu, wa ilayka hakamtu, faghfir li ma qaddamtu wa ma akhkhartu, wa ma asrartu wa ma a‘lantu. Antal-Muqaddimu wa Antal-Mu’akhkhiru, la ilaha illa Anta.',
  translation: {
    en: 'O Allah, all praise is due to You; You are the Sustainer of the heavens and the earth and all within them. Yours is the dominion and You are the Light of the heavens and the earth. You are the Truth, Your promise is true, meeting You is true, Paradise and Hellfire are true, the Prophets and Muhammad ﷺ are true, and the Hour is true. O Allah, to You I submit, in You I believe, upon You I rely, and to You I turn. Forgive me for what I have sent ahead and delayed, kept secret and revealed. There is no deity worthy of worship except You.',
    ur: 'اے اللہ! تمام تعریفیں تیرے ہی لیے ہیں، تو آسمانوں اور زمین اور ان میں رہنے والوں کا نگہبان ہے۔ آسمانوں اور زمین کی بادشاہی تیرے ہی لیے ہے اور تو ان کا نور ہے۔ تو حق ہے، تیرا وعدہ حق ہے، تیری ملاقات حق ہے، جنت اور دوزخ حق ہیں، تمام انبیاء اور محمد ﷺ حق ہیں اور قیامت حق ہے۔ اے اللہ! میں نے تجھ ہی کے آگے سر جھکایا، تجھ پر ایمان لایا اور تجھ پر بھروسہ کیا؛ میرے اگلے پچھلے، پوشیدہ اور ظاہر گناہ معاف فرما۔ تیرے سوا کوئی معبود نہیں۔',
  },
  source: 'Sahih al-Bukhari',
  reference: '1120',
  grading: 'Sahih',
};

export const SUNNAH_PRAYER_ITEMS: SunnahPrayerItem[] = [
  // 12 Rak'ahs Sunnah Rawatib (Sahih Muslim 728a; detailed breakdown in Nasa'i 1805 / Tirmidhi 415)
  {
    id: 'rawatib_fajr_before',
    group: 'rawatib',
    name: { en: '2 Sunnah Before Fajr', ur: 'فجر سے پہلے ۲ رکعت سنت' },
    arabic: 'سُنَّةُ الْفَجْرِ',
    rakahs: '2',
    timing: {
      en: '2 Rak‘ahs Sunnah Mu’akkadah before Farz Fajr',
      ur: 'فرض فجر سے پہلے ۲ رکعت سنتِ مؤکدہ',
    },
    fiqhNote: {
      en: 'The Prophet ﷺ kept these two Rak‘ahs brief, often reciting Al-Kafirun and Al-Ikhlas, and maintained them even while traveling.',
      ur: 'نبی کریم ﷺ فجر کی یہ دو سنتیں مختصر رکھتے تھے اور اکثر سورۃ الکافرون اور الاخلاص پڑھتے تھے، نیز سفر میں بھی ان کا اہتمام فرماتے تھے۔',
    },
    reference: 'Sahih Muslim 725a · Sahih Muslim 728a',
    grading: 'Sahih',
    icon: 'ri-sun-foggy-line',
    virtue: {
      arabic: 'رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
      translation: {
        en: 'The two rak‘ahs at dawn (before Fajr) are better than this world and what it contains.',
        ur: 'فجر کی دو رکعت (سنت) دنیا اور جو کچھ اس میں ہے اس سے بہتر ہیں۔',
      },
      source: 'Sahih Muslim',
      reference: '725a',
      grading: 'Sahih',
    },
  },
  {
    id: 'rawatib_dhuhr_before',
    group: 'rawatib',
    name: { en: '4 Sunnah Before Dhuhr', ur: 'ظہر سے پہلے ۴ رکعت سنت' },
    arabic: 'قَبْلَ الظُّهْرِ',
    rakahs: '4',
    timing: {
      en: '4 Rak‘ahs Sunnah Mu’akkadah before Farz Dhuhr',
      ur: 'فرض ظہر سے پہلے ۴ رکعت سنتِ مؤکدہ',
    },
    fiqhNote: {
      en: 'In Hanafi practice offered as 4 Rak‘ahs with one Salam; in Shafi‘i/Hanbali practice offered as two sets of 2 Rak‘ahs (2+2). Both are established.',
      ur: 'احناف کے نزدیک ایک سلام کے ساتھ ۴ رکعت، جبکہ دیگر ائمہ کے نزدیک دو دو کر کے (۲+۲) ادا کی جاتی ہیں۔ دونوں طریقے معتبر ہیں۔',
    },
    reference: 'Sahih Muslim 728a · Jami‘ at-Tirmidhi 415',
    grading: 'Sahih',
    icon: 'ri-sun-line',
    virtue: {
      arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
      translation: {
        en: 'A house will be built in Paradise for anyone who prays twelve rak‘ahs (Sunnah Rawatib) in a day and a night.',
        ur: 'جس نے دن اور رات میں بارہ رکعت (سننِ مؤکدہ) پڑھیں، اس کے لیے ان کے بدلے جنت میں ایک گھر بنایا جائے گا۔',
      },
      source: 'Sahih Muslim',
      reference: '728a',
      grading: 'Sahih',
    },
  },
  {
    id: 'rawatib_dhuhr_after',
    group: 'rawatib',
    name: { en: '2 Sunnah After Dhuhr', ur: 'ظہر کے بعد ۲ رکعت سنت' },
    arabic: 'بَعْدَ الظُّهْرِ',
    rakahs: '2',
    timing: {
      en: '2 Rak‘ahs Sunnah Mu’akkadah after Farz Dhuhr',
      ur: 'فرض ظہر کے بعد ۲ رکعت سنتِ مؤکدہ',
    },
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
    icon: 'ri-sun-fill',
    virtue: {
      arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
      translation: {
        en: 'Part of the 12 daily Sunnah Rawatib mentioned in Sahih Muslim 728a.',
        ur: 'صحیح مسلم 728a میں مذکور روزانہ کی ۱۲ سننِ مؤکدہ کا حصہ۔',
      },
      source: 'Sahih Muslim',
      reference: '728a',
      grading: 'Sahih',
    },
  },
  {
    id: 'rawatib_maghrib_after',
    group: 'rawatib',
    name: { en: '2 Sunnah After Maghrib', ur: 'مغرب کے بعد ۲ رکعت سنت' },
    arabic: 'بَعْدَ الْمَغْرِبِ',
    rakahs: '2',
    timing: {
      en: '2 Rak‘ahs Sunnah Mu’akkadah after Farz Maghrib',
      ur: 'فرض مغرب کے بعد ۲ رکعت سنتِ مؤکدہ',
    },
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
    icon: 'ri-haze-2-line',
    virtue: {
      arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
      translation: {
        en: 'Part of the 12 daily Sunnah Rawatib mentioned in Sahih Muslim 728a.',
        ur: 'صحیح مسلم 728a میں مذکور روزانہ کی ۱۲ سننِ مؤکدہ کا حصہ۔',
      },
      source: 'Sahih Muslim',
      reference: '728a',
      grading: 'Sahih',
    },
  },
  {
    id: 'rawatib_isha_after',
    group: 'rawatib',
    name: { en: '2 Sunnah After Isha', ur: 'عشاء کے بعد ۲ رکعت سنت' },
    arabic: 'بَعْدَ الْعِشَاءِ',
    rakahs: '2',
    timing: {
      en: '2 Rak‘ahs Sunnah Mu’akkadah after Farz Isha',
      ur: 'فرض عشاء کے بعد ۲ رکعت سنتِ مؤکدہ',
    },
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
    icon: 'ri-moon-clear-line',
    virtue: {
      arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
      translation: {
        en: 'Part of the 12 daily Sunnah Rawatib mentioned in Sahih Muslim 728a.',
        ur: 'صحیح مسلم 728a میں مذکور روزانہ کی ۱۲ سننِ مؤکدہ کا حصہ۔',
      },
      source: 'Sahih Muslim',
      reference: '728a',
      grading: 'Sahih',
    },
  },
  // Additional Sunnah & Nafl prayers with accurate flexible Rak'ah selection
  {
    id: 'nafl_duha',
    group: 'sunnah_nafl',
    name: { en: 'Salat al-Duha (Chasht)', ur: 'نمازِ چاشت (الضحیٰ)' },
    arabic: 'صَلَاةُ الضُّحَى',
    rakahs: '2–8',
    rakahOptions: [2, 4, 6, 8],
    defaultRakahs: 2,
    timing: {
      en: 'Mid-morning Sunnah prayer from ~15 min after sunrise until shortly before Dhuhr',
      ur: 'طلوعِ آفتاب کے تقریباً ۱۵ منٹ بعد سے زوال سے پہلے تک مسنون نماز',
    },
    fiqhNote: {
      en: 'Minimum is 2 Rak‘ahs; praying 2, 4, or 8 Rak‘ahs in sets of two are all established in Sunnah.',
      ur: 'کم از کم ۲ رکعت ہیں؛ ۲، ۴ یا ۸ رکعت دو دو کر کے پڑھنا سنت سے ثابت ہے۔',
    },
    reference: 'Sahih Muslim 720',
    grading: 'Sahih',
    icon: 'ri-sun-line',
    linkedSadaqahKey: 'duha',
    virtue: {
      arabic: 'وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى',
      translation: {
        en: 'And two rak‘ahs of Duha suffice for the charity due upon every joint of the body.',
        ur: 'اور چاشت کی دو رکعتیں جسم کے تمام جوڑوں کے صدقے کی طرف سے کافی ہو جاتی ہیں۔',
      },
      source: 'Sahih Muslim',
      reference: '720',
      grading: 'Sahih',
    },
  },
  {
    id: 'nafl_witr',
    group: 'sunnah_nafl',
    classification: 'wajib_or_sunnah_muakkadah',
    name: { en: 'Witr Prayer', ur: 'نمازِ وتر' },
    arabic: 'صَلَاةُ الْوِتْرِ',
    rakahs: '1, 3, 5, 7, 9 (odd)',
    rakahOptions: [1, 3, 5, 7, 9],
    defaultRakahs: 3,
    timing: {
      en: 'Odd-numbered prayer between Isha and Fajr (Wajib in Hanafi fiqh · Sunnah Mu’akkadah in majority)',
      ur: 'عشاء کے بعد فجر سے پہلے طاق رکعات (احناف کے نزدیک واجب · جمہور کے نزدیک سنتِ مؤکدہ)',
    },
    fiqhNote: {
      en: 'Authentic narrations report 1, 3, 5, 7, 9, or 11 Rak‘ahs. Record the actual odd count you performed.',
      ur: 'صحیح احادیث میں ۱، ۳، ۵، ۷، ۹ اور ۱۱ رکعت وتر منقول ہیں۔ جتنی رکعات آپ نے ادا کی ہوں وہ درج کریں۔',
    },
    reference: 'Sahih al-Bukhari 990 · Sahih Muslim 752',
    grading: 'Sahih',
    icon: 'ri-moon-line',
    virtue: {
      arabic: 'فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى',
      translation: {
        en: 'If one of you fears the approach of dawn, let him pray one rak‘ah to make odd all that he has prayed.',
        ur: 'اگر کسی کو صبح ہونے کا اندیشہ ہو تو ایک رکعت پڑھ لے جو اس کی پچھلی نمازوں کو وتر (طاق) کر دے گی۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '990',
      grading: 'Sahih',
    },
  },
  {
    id: 'nafl_tahajjud',
    group: 'sunnah_nafl',
    name: { en: 'Tahajjud / Qiyam al-Layl', ur: 'نمازِ تہجد / قیام اللیل' },
    arabic: 'صَلَاةُ التَّهَجُّدِ',
    rakahs: '2+ (in pairs)',
    rakahOptions: [2, 4, 6, 8, 10, 12],
    defaultRakahs: 2,
    timing: {
      en: 'Voluntary night prayer in pairs of two, especially in the last third of the night',
      ur: 'رات کے آخری تہائی حصے میں دو دو رکعت کر کے نفلی نماز',
    },
    fiqhNote: {
      en: 'Tahajjud is NOT a fixed 2-Rak‘ah obligation. Sahih al-Bukhari 990 teaches praying in pairs (2×2×…) with no rigid upper limit. Aishah (RA) reported the Prophet ﷺ usually prayed 11 Rak‘ahs *in total including Witr* (not 11 separate from Witr).',
      ur: 'تہجد کے لیے کوئی ایک فکس تعداد فرض نہیں۔ صحیح البخاری 990 کے مطابق رات کی نماز دو دو رکعت کر کے پڑھی جاتی ہے۔ حضرت عائشہ رضی اللہ عنہا کی روایت میں ۱۱ رکعت *وتر سمیت کل تعداد* تھی۔',
    },
    reference: 'Sahih al-Bukhari 990 · Sahih Muslim 1163',
    grading: 'Sahih',
    icon: 'ri-sparkling-line',
    virtue: {
      arabic: 'صَلَاةُ اللَّيْلِ مَثْنَى مَثْنَى',
      translation: {
        en: 'The night prayer is offered two rak‘ahs followed by two rak‘ahs, and conclude with Witr.',
        ur: 'رات کی نماز دو دو رکعت کر کے ادا کی جاتی ہے، اور آخر میں وتر پڑھ کر مکمل کی جائے۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '990',
      grading: 'Sahih',
    },
  },
  {
    id: 'nafl_ishraq',
    group: 'sunnah_nafl',
    name: { en: 'Ishraq (After Sunrise)', ur: 'نمازِ اشراق' },
    arabic: 'صَلَاةُ الْإِشْرَاقِ',
    rakahs: '2',
    rakahOptions: [2, 4],
    defaultRakahs: 2,
    timing: {
      en: 'Blessed early-morning prayer performed ~15–20 minutes after sunrise',
      ur: 'طلوعِ آفتاب کے تقریباً ۱۵ تا ۲۰ منٹ بعد باعثِ برکت نفلی نماز',
    },
    fiqhNote: {
      en: 'Some scholars consider Ishraq as the earliest time of Salat al-Duha. Grading of Jami‘ at-Tirmidhi 586 is discussed among Hadith scholars.',
      ur: 'کئی علماء اشراق کو نمازِ چاشت (الضحیٰ) کا ابتدائی وقت شمار کرتے ہیں۔ ترمذی 586 کی سند پر محدثین میں گفتگو موجود ہے۔',
    },
    reference: 'Jami‘ at-Tirmidhi 586 (note: grading differs)',
    grading: 'Hasan Gharib (disputed)',
    icon: 'ri-haze-line',
    virtue: {
      translation: {
        en: 'Remembering Allah after Fajr until sunrise and offering two voluntary Rak‘ahs is a widely practiced recommended act.',
        ur: 'فجر کے بعد طلوعِ آفتاب تک ذکر کر کے دو رکعت نفل ادا کرنا مستحب اور خیر کا عمل ہے۔',
      },
      source: 'Jami‘ at-Tirmidhi',
      reference: '586',
      grading: 'Hasan Gharib (disputed)',
    },
  },
  {
    id: 'nafl_awwabin',
    group: 'sunnah_nafl',
    name: { en: 'Awwabin (After Maghrib)', ur: 'نوافلِ اوابین (مغرب کے بعد)' },
    arabic: 'صَلَاةُ الْأَوَّابِينَ',
    rakahs: '2–6',
    rakahOptions: [2, 4, 6],
    defaultRakahs: 2,
    timing: {
      en: 'Voluntary prayers offered between Maghrib and Isha to increase daily rewards',
      ur: 'مغرب اور عشاء کے درمیان اجر میں اضافے کے لیے نفلی نمازیں',
    },
    fiqhNote: {
      en: 'General voluntary prayers after Maghrib are permissible and encouraged. Note that the specific Hadith assigning a reward for 6 Rak‘ahs is graded weak by many scholars.',
      ur: 'مغرب کے بعد عام نفلی نماز جائز اور باعثِ اجر ہے، تاہم ۶ رکعت کے مخصوص فضائل کی روایت کئی محدثین کے نزدیک ضعیف ہے۔',
    },
    reference: 'General voluntary Nafl (Sahih Muslim 728 context)',
    grading: 'Nafl (general)',
    icon: 'ri-moon-foggy-line',
    virtue: {
      translation: {
        en: 'Voluntary prayers are always a source of closeness to Allah; no specific fixed reward is claimed here for the 6-Rak‘ah narration.',
        ur: 'نفلی عبادت اللہ کے قرب کا ذریعہ ہے؛ یہاں ۶ رکعت کی مخصوص روایت سے کوئی یقینی ثواب منسوب نہیں کیا گیا۔',
      },
      source: 'General Sunnah',
      reference: 'Voluntary Nafl',
      grading: 'Recommended Nafl',
    },
  },
  {
    id: 'sunnah_asr_before',
    group: 'sunnah_nafl',
    classification: 'sunnah',
    name: { en: '4 Recommended Before Asr', ur: 'عصر سے پہلے ۴ رکعت مسنون' },
    arabic: 'قَبْلَ الْعَصْرِ',
    rakahs: '2–4',
    rakahOptions: [2, 4],
    defaultRakahs: 4,
    timing: {
      en: 'Recommended Sunnah before Farz Asr (not among the 12 Rawatib Mu’akkadah)',
      ur: 'فرض عصر سے پہلے مسنون نفل نماز (۱۲ سننِ مؤکدہ سے الگ)',
    },
    fiqhNote: {
      en: 'Encouraged in authentic narrations as a gentle extra practice — never obligatory.',
      ur: 'صحیح سند سے اس کی فضیلت وارد ہے، لیکن یہ فرض یا واجب نہیں بلکہ باعثِ رحمت مستحب عمل ہے۔',
    },
    reference: 'Jami‘ at-Tirmidhi 430',
    grading: 'Hasan',
    icon: 'ri-sun-cloudy-line',
    virtue: {
      arabic: 'رَحِمَ اللَّهُ امْرَأً صَلَّى قَبْلَ الْعَصْرِ أَرْبَعًا',
      translation: {
        en: 'May Allah have mercy upon a person who prays four Rak‘ahs before Asr.',
        ur: 'اللہ اس شخص پر رحم فرمائے جو عصر سے پہلے چار رکعتیں پڑھے۔',
      },
      source: 'Jami‘ at-Tirmidhi',
      reference: '430',
      grading: 'Hasan',
    },
  },
];

export const AZKAR_CATEGORIES: AzkarCategoryMeta[] = [
  {
    id: 'morning',
    title: { en: 'Morning Azkar', ur: 'صبح کے اذکار' },
    subtitle: { en: 'After Fajr until morning', ur: 'فجر کے بعد صبح کے اوقات میں' },
    icon: 'ri-sun-foggy-line',
  },
  {
    id: 'evening',
    title: { en: 'Evening Azkar', ur: 'شام کے اذکار' },
    subtitle: { en: 'After Asr / Maghrib into evening', ur: 'عصر یا مغرب کے بعد شام میں' },
    icon: 'ri-haze-2-line',
  },
  {
    id: 'after_salah',
    title: { en: 'After Salah', ur: 'نماز کے بعد' },
    subtitle: { en: 'Following Farz prayer salam', ur: 'فرض نماز کے سلام کے بعد' },
    icon: 'ri-hand-heart-line',
  },
  {
    id: 'before_sleep',
    title: { en: 'Before Sleeping', ur: 'سونے سے پہلے' },
    subtitle: { en: 'Authentic bedtime adhkar', ur: 'رات سونے سے پہلے کے اذکار' },
    icon: 'ri-moon-line',
  },
  {
    id: 'waking_up',
    title: { en: 'Waking Up', ur: 'جاگنے کے بعد' },
    subtitle: { en: 'Remembrance on waking', ur: 'نیند سے بیدار ہونے پر' },
    icon: 'ri-haze-line',
  },
  {
    id: 'daily_duas',
    title: { en: 'Masnoon Duas', ur: 'مسنون دعائیں' },
    subtitle: { en: 'Home, meals & daily life', ur: 'گھر، کھانے اور روزمرہ زندگی' },
    icon: 'ri-chat-heart-line',
  },
  {
    id: 'travel',
    title: { en: 'Travel Duas', ur: 'سفر کی دعائیں' },
    subtitle: { en: 'Setting out & returning safely', ur: 'سفر کے آغاز اور واپسی کی دعائیں' },
    icon: 'ri-compass-discover-line',
  },
  {
    id: 'tasbihat',
    title: { en: 'Daily Tasbihat', ur: 'روزمرہ تسبیحات' },
    subtitle: { en: 'Abundant remembrance', ur: 'دن بھر کی آسان تسبیحات' },
    icon: 'ri-fingerprint-line',
  },
  {
    id: 'other',
    title: { en: 'More Dhikr', ur: 'مزید اذکار' },
    subtitle: { en: 'Quranic & Prophetic duas', ur: 'قرآنی اور نبوی دعائیں' },
    icon: 'ri-book-open-line',
  },
];

export const AZKAR_ITEMS: AzkarItem[] = [
  // Morning Azkar — COMPLETE text (never truncated)
  {
    id: 'm_ayat_kursi',
    category: 'morning',
    title: { en: 'Ayat al-Kursi (Complete)', ur: 'آیت الکرسی (مکمل)' },
    arabic: COMPLETE_AYAT_AL_KURSI_AR,
    transliteration: COMPLETE_AYAT_AL_KURSI_TR,
    translation: { en: COMPLETE_AYAT_AL_KURSI_EN, ur: COMPLETE_AYAT_AL_KURSI_UR },
    targetCount: 1,
    source: 'Quran · Al-Baqarah',
    reference: 'Quran 2:255 · Al-Nasa’i al-Kubra 9926',
    grading: 'Quran (Sahih)',
    virtue: {
      en: 'Reciting Ayat al-Kursi in the morning serves as protection until the evening.',
      ur: 'صبح کے وقت آیت الکرسی پڑھنا شام تک حفاظت کا ذریعہ ہے۔',
    },
  },
  {
    id: 'm_quls',
    category: 'morning',
    title: { en: 'Three Quls (Al-Ikhlas, Al-Falaq, An-Nas)', ur: 'تینوں قل (مکمل)' },
    arabic: THREE_QULS_AR,
    transliteration:
      'Recite all three Surahs completely — Al-Ikhlas (112), Al-Falaq (113), and An-Nas (114) — 3 times each.',
    translation: {
      en: 'Reciting Surah Al-Ikhlas, Al-Falaq, and An-Nas three times in the morning and evening suffices for protection against everything.',
      ur: 'صبح اور شام تین تین مرتبہ سورۃ الاخلاص، الفلق اور الناس کی تلاوت ہر چیز سے کافی ہو جاتی ہے۔',
    },
    targetCount: 3,
    source: 'Sunan Abi Dawud · Jami‘ at-Tirmidhi',
    reference: 'Abu Dawud 5082 · Tirmidhi 3575',
    grading: 'Hasan Sahih',
  },
  {
    id: 'm_bismillah_protection',
    category: 'morning',
    title: { en: 'Protection Supplication', ur: 'نقصان سے حفاظت کی دعا' },
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim',
    translation: {
      en: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
      ur: 'اللہ کے نام کے ساتھ، جس کے نام کے ساتھ زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ سب کچھ سننے والا اور جاننے والا ہے۔',
    },
    targetCount: 3,
    source: 'Sunan Abi Dawud',
    reference: 'Abu Dawud 5088',
    grading: 'Sahih (al-Albani)',
    virtue: {
      en: 'Whoever says this three times in the morning will not be struck by sudden affliction until evening.',
      ur: 'جو شخص صبح تین بار یہ دعا پڑھے اسے شام تک کوئی ناگہانی مصیبت نہیں پہنچے گی۔',
    },
  },
  {
    id: 'm_sayyid_istighfar',
    category: 'morning',
    title: { en: 'Sayyid al-Istighfar', ur: 'سید الاستغفار' },
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika wa wa‘dika mastata‘tu, a‘udhu bika min sharri ma sana‘tu, abu’u laka bini‘matika ‘alayya, wa abu’u bidhanbi faghfir li fa’innahu la yaghfirudh-dhunuba illa Anta',
    translation: {
      en: 'O Allah, You are my Lord; there is no deity except You. You created me and I am Your servant, faithful to Your covenant and promise as much as I am able. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and confess my sin, so forgive me, for none forgives sins except You.',
      ur: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی استطاعت کے مطابق تیرے عہد و وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں، مجھ پر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے کہ تیرے سوا کوئی گناہ بخشنے والا نہیں۔',
    },
    targetCount: 1,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6306',
    grading: 'Sahih',
  },
  {
    id: 'm_asbahna',
    category: 'morning',
    title: { en: 'Entering the Morning', ur: 'صبح کی حمد و التجا' },
    arabic:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration:
      'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu wa ilaykan-nushur',
    translation: {
      en: 'O Allah, by You we enter the morning, by You we enter the evening, by You we live, by You we die, and to You is the resurrection.',
      ur: 'اے اللہ! تیری ہی توفیق سے ہم نے صبح کی، تیری ہی توفیق سے شام کی، تیرے ہی حکم سے ہم جیتے ہیں، تیرے ہی حکم سے مرتے ہیں اور تیری ہی طرف لوٹ کر جانا ہے۔',
    },
    targetCount: 1,
    source: 'Jami‘ at-Tirmidhi',
    reference: 'Tirmidhi 3391',
    grading: 'Sahih (al-Albani)',
  },
  // Evening Azkar — COMPLETE text
  {
    id: 'e_ayat_kursi',
    category: 'evening',
    title: { en: 'Ayat al-Kursi (Complete)', ur: 'آیت الکرسی (مکمل)' },
    arabic: COMPLETE_AYAT_AL_KURSI_AR,
    transliteration: COMPLETE_AYAT_AL_KURSI_TR,
    translation: { en: COMPLETE_AYAT_AL_KURSI_EN, ur: COMPLETE_AYAT_AL_KURSI_UR },
    targetCount: 1,
    source: 'Quran · Al-Baqarah',
    reference: 'Quran 2:255',
    grading: 'Quran (Sahih)',
  },
  {
    id: 'e_quls',
    category: 'evening',
    title: { en: 'Three Quls (Al-Ikhlas, Al-Falaq, An-Nas)', ur: 'تینوں قل (مکمل)' },
    arabic: THREE_QULS_AR,
    transliteration:
      'Recite all three Surahs completely — Al-Ikhlas, Al-Falaq, and An-Nas — 3 times each in the evening.',
    translation: {
      en: 'Reciting the three Quls three times in the evening suffices for protection until morning.',
      ur: 'شام کے وقت تینوں قل تین تین مرتبہ پڑھنا صبح تک حفاظت کے لیے کافی ہے۔',
    },
    targetCount: 3,
    source: 'Sunan Abi Dawud · Jami‘ at-Tirmidhi',
    reference: 'Abu Dawud 5082 · Tirmidhi 3575',
    grading: 'Hasan Sahih',
  },
  {
    id: 'e_bismillah_protection',
    category: 'evening',
    title: { en: 'Protection Supplication', ur: 'نقصان سے حفاظت کی دعا' },
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim',
    translation: {
      en: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
      ur: 'اللہ کے نام کے ساتھ جس کے نام کے ساتھ زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا جاننے والا ہے۔',
    },
    targetCount: 3,
    source: 'Sunan Abi Dawud',
    reference: 'Abu Dawud 5088',
    grading: 'Sahih (al-Albani)',
  },
  {
    id: 'e_amsayna',
    category: 'evening',
    title: { en: 'Entering the Evening', ur: 'شام کی حمد و دعا' },
    arabic:
      'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    transliteration:
      'Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu wa ilaykal-masir',
    translation: {
      en: 'O Allah, by You we enter the evening, by You we enter the morning, by You we live, by You we die, and to You is the final return.',
      ur: 'اے اللہ! تیرے ہی فضل سے ہم نے شام کی، تیرے ہی فضل سے صبح کی، تیرے ہی حکم سے ہم زندہ رہتے ہیں، تیرے ہی حکم سے مرتے ہیں اور تیری ہی طرف لوٹ کر جانا ہے۔',
    },
    targetCount: 1,
    source: 'Jami‘ at-Tirmidhi',
    reference: 'Tirmidhi 3391',
    grading: 'Sahih (al-Albani)',
  },
  {
    id: 'e_kalimat_tammat',
    category: 'evening',
    title: { en: 'Refuge in Perfect Words of Allah', ur: 'اللہ کے کامل کلمات کی پناہ' },
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'A‘udhu bikalimatillahit-tammati min sharri ma khalaq',
    translation: {
      en: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
      ur: 'میں اللہ کے کامل کلمات کی پناہ مانگتا ہوں ہر اس چیز کے شر سے جو اس نے پیدا کی۔',
    },
    targetCount: 3,
    source: 'Sahih Muslim',
    reference: 'Muslim 2709',
    grading: 'Sahih',
  },
  // After Salah Azkar
  {
    id: 'as_istighfar',
    category: 'after_salah',
    title: { en: 'Istighfar (3×) & As-Salam', ur: 'استغفار (۳ بار) اور اللهم أنت السلام' },
    arabic:
      'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ · اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration:
      'Astaghfirullah (3×). Allahumma Antas-Salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram',
    translation: {
      en: 'I seek forgiveness from Allah (3×). O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of majesty and honor.',
      ur: 'میں اللہ سے بخشش مانگتا ہوں (۳ بار)۔ اے اللہ! تو سلامتی والا ہے اور تیری ہی طرف سے سلامتی ہے، تو بڑی برکت والا ہے اے جلال اور عزت والے۔',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 591',
    grading: 'Sahih',
  },
  {
    id: 'as_subhanallah',
    category: 'after_salah',
    title: { en: 'SubhanAllah (33×)', ur: 'سبحان اللہ (۳۳ مرتبہ)' },
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: { en: 'Glory be to Allah.', ur: 'اللہ پاک ہے۔' },
    targetCount: 33,
    source: 'Sahih Muslim',
    reference: 'Muslim 597',
    grading: 'Sahih',
  },
  {
    id: 'as_alhamdulillah',
    category: 'after_salah',
    title: { en: 'Alhamdulillah (33×)', ur: 'الحمد للہ (۳۳ مرتبہ)' },
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: { en: 'All praise is due to Allah.', ur: 'تمام تعریفیں اللہ کے لیے ہیں۔' },
    targetCount: 33,
    source: 'Sahih Muslim',
    reference: 'Muslim 597',
    grading: 'Sahih',
  },
  {
    id: 'as_allahuakbar',
    category: 'after_salah',
    title: { en: 'Allahu Akbar (33×)', ur: 'اللہ اکبر (۳۳ مرتبہ)' },
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: { en: 'Allah is the Greatest.', ur: 'اللہ سب سے بڑا ہے۔' },
    targetCount: 33,
    source: 'Sahih Muslim',
    reference: 'Muslim 597',
    grading: 'Sahih',
  },
  {
    id: 'as_complete_100',
    category: 'after_salah',
    title: { en: 'Completing the Hundred', ur: 'سو پورا کرنے کا کلمہ' },
    arabic:
      'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa Huwa ‘ala kulli shay’in qadir',
    translation: {
      en: 'There is no deity except Allah alone, without partner. To Him belongs dominion and praise, and He is over all things competent.',
      ur: 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہت ہے اور اسی کے لیے حمد ہے، اور وہ ہر چیز پر قادر ہے۔',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 597',
    grading: 'Sahih',
  },
  {
    id: 'as_ayat_kursi',
    category: 'after_salah',
    title: { en: 'Ayat al-Kursi After Obligatory Salah', ur: 'نماز کے بعد آیت الکرسی' },
    arabic: COMPLETE_AYAT_AL_KURSI_AR,
    transliteration: COMPLETE_AYAT_AL_KURSI_TR,
    translation: { en: COMPLETE_AYAT_AL_KURSI_EN, ur: COMPLETE_AYAT_AL_KURSI_UR },
    targetCount: 1,
    source: 'Quran 2:255 · Al-Sunan al-Kubra lil-Nasa’i',
    reference: 'Nasa’i al-Kubra 9848 / 9926',
    grading: 'Sahih (Ibn Hibban · al-Albani)',
    virtue: {
      en: 'Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death.',
      ur: 'جو شخص ہر فرض نماز کے بعد آیت الکرسی پڑھے، موت کے سوا کوئی چیز اسے جنت میں داخل ہونے سے نہیں روکتی۔',
    },
  },
  {
    id: 'as_ainni',
    category: 'after_salah',
    title: { en: 'Dua for Remembrance, Gratitude & Worship', ur: 'ذکر، شکر اور بہترین عبادت کی دعا' },
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allahumma a‘inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik',
    translation: {
      en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
      ur: 'اے اللہ! اپنے ذکر، اپنے شکر اور بہترین طریقے سے تیری عبادت کرنے میں میری مدد فرما۔',
    },
    targetCount: 1,
    source: 'Sunan Abi Dawud',
    reference: 'Abu Dawud 1522',
    grading: 'Sahih (al-Albani)',
  },
  // Before Sleeping
  {
    id: 'bs_dua',
    category: 'before_sleep',
    title: { en: 'Sleeping Supplication', ur: 'سونے کی مسنون دعا' },
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismikallahumma amutu wa ahya',
    translation: {
      en: 'In Your name, O Allah, I die (sleep) and I live (wake).',
      ur: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا (سوتا) ہوں اور جیتا (جاگتا) ہوں۔',
    },
    targetCount: 1,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6324',
    grading: 'Sahih',
  },
  {
    id: 'bs_ayat_kursi',
    category: 'before_sleep',
    title: { en: 'Ayat al-Kursi Before Sleep', ur: 'سونے سے پہلے آیت الکرسی' },
    arabic: COMPLETE_AYAT_AL_KURSI_AR,
    transliteration: COMPLETE_AYAT_AL_KURSI_TR,
    translation: { en: COMPLETE_AYAT_AL_KURSI_EN, ur: COMPLETE_AYAT_AL_KURSI_UR },
    targetCount: 1,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 2311',
    grading: 'Sahih',
    virtue: {
      en: 'Reciting Ayat al-Kursi before sleep brings a guardian from Allah through the night.',
      ur: 'سونے سے پہلے آیت الکرسی پڑھنے سے رات بھر اللہ کی طرف سے ایک محافظ مقرر رہتا ہے۔',
    },
  },
  {
    id: 'bs_tasbih_fatimi_s',
    category: 'before_sleep',
    title: { en: 'Tasbih Fatimi · SubhanAllah (33×)', ur: 'تسبیح فاطمی · سبحان اللہ (۳۳)' },
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: { en: 'Glory be to Allah.', ur: 'اللہ پاک ہے۔' },
    targetCount: 33,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6318',
    grading: 'Sahih',
  },
  {
    id: 'bs_tasbih_fatimi_h',
    category: 'before_sleep',
    title: { en: 'Tasbih Fatimi · Alhamdulillah (33×)', ur: 'تسبیح فاطمی · الحمد للہ (۳۳)' },
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: { en: 'All praise is due to Allah.', ur: 'تمام تعریفیں اللہ کے لیے ہیں۔' },
    targetCount: 33,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6318',
    grading: 'Sahih',
  },
  {
    id: 'bs_tasbih_fatimi_k',
    category: 'before_sleep',
    title: { en: 'Tasbih Fatimi · Allahu Akbar (34×)', ur: 'تسبیح فاطمی · اللہ اکبر (۳۴)' },
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: { en: 'Allah is the Greatest.', ur: 'اللہ سب سے بڑا ہے۔' },
    targetCount: 34,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6318',
    grading: 'Sahih',
  },
  // After Waking Up
  {
    id: 'wu_main',
    category: 'waking_up',
    title: { en: 'Upon Waking Up', ur: 'نیند سے جاگنے کی دعا' },
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alhamdulillahilladhi ahyana ba‘da ma amatana wa ilayhin-nushur',
    translation: {
      en: 'All praise is due to Allah who gave us life after causing us to sleep (die), and to Him is the resurrection.',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت (نیند) کے بعد زندگی عطا فرمائی اور اسی کی طرف لوٹ کر جانا ہے۔',
    },
    targetCount: 1,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6312',
    grading: 'Sahih',
  },
  {
    id: 'wu_health',
    category: 'waking_up',
    title: { en: 'Gratitude for Health & Remembrance', ur: 'عافیت اور ذکر کی توفیق پر شکر' },
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ',
    transliteration: 'Alhamdulillahilladhi ‘afani fi jasadi, wa radda ‘alayya ruhi, wa adhina li bidhikrih',
    translation: {
      en: 'All praise is due to Allah who granted health to my body, returned my soul to me, and permitted me to remember Him.',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں جس نے میرے جسم کو عافیت دی، میری روح واپس لوٹائی اور مجھے اپنے ذکر کی توفیق بخشی۔',
    },
    targetCount: 1,
    source: 'Jami‘ at-Tirmidhi',
    reference: 'Tirmidhi 3401',
    grading: 'Hasan',
  },
  // Daily Masnoon Duas
  {
    id: 'dd_leaving_home',
    category: 'daily_duas',
    title: { en: 'Leaving Home', ur: 'گھر سے نکلنے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Bismillahi, tawakkaltu ‘alallahi, wa la hawla wa la quwwata illa billah',
    translation: {
      en: 'In the name of Allah; I place my trust in Allah; there is no power or strength except with Allah.',
      ur: 'اللہ کے نام کے ساتھ، میں نے اللہ پر بھروسہ کیا، اور گناہ سے بچنے اور نیکی کرنے کی قوت صرف اللہ کی توفیق سے ہے۔',
    },
    targetCount: 1,
    source: 'Sunan Abi Dawud · Jami‘ at-Tirmidhi',
    reference: 'Abu Dawud 5095 · Tirmidhi 3426',
    grading: 'Sahih',
  },
  {
    id: 'dd_before_eating',
    category: 'daily_duas',
    title: { en: 'Before Eating', ur: 'کھانے سے پہلے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah (If forgotten at start: Bismillahi awwalahu wa akhirahu)',
    translation: {
      en: 'In the name of Allah.',
      ur: 'اللہ کے نام سے شروع کرتا ہوں۔',
    },
    targetCount: 1,
    source: 'Sahih al-Bukhari · Sunan Abi Dawud',
    reference: 'Bukhari 5376 · Abu Dawud 3767',
    grading: 'Sahih',
  },
  {
    id: 'dd_after_eating',
    category: 'daily_duas',
    title: { en: 'After Eating', ur: 'کھانے کے بعد کی دعا' },
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration:
      'Alhamdulillahilladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah',
    translation: {
      en: 'All praise is due to Allah who fed me this and provided it for me without any might or power from myself.',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں جس نے مجھے یہ کھانا کھلایا اور میری کسی طاقت و قوت کے بغیر مجھے یہ رزق عطا فرمایا۔',
    },
    targetCount: 1,
    source: 'Sunan Abi Dawud · Jami‘ at-Tirmidhi',
    reference: 'Abu Dawud 4023 · Tirmidhi 3458',
    grading: 'Hasan (al-Albani)',
  },
  {
    id: 'dd_entering_masjid',
    category: 'daily_duas',
    title: { en: 'Entering the Masjid', ur: 'مسجد میں داخل ہونے کی دعا' },
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahummaftah li abwaba rahmatik',
    translation: {
      en: 'O Allah, open for me the gates of Your mercy.',
      ur: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 713',
    grading: 'Sahih',
  },
  {
    id: 'dd_leaving_masjid',
    category: 'daily_duas',
    title: { en: 'Leaving the Masjid', ur: 'مسجد سے نکلنے کی دعا' },
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration: 'Allahumma inni as’aluka min fadlik',
    translation: {
      en: 'O Allah, indeed I ask You from Your bounty.',
      ur: 'اے اللہ! بے شک میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 713',
    grading: 'Sahih',
  },
  // Travel Supplications
  {
    id: 'tr_journey_start',
    category: 'travel',
    title: { en: 'Starting a Journey', ur: 'سفر شروع کرنے کی دعا' },
    arabic:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ · سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ · اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
    transliteration:
      'Allahu Akbar (3×). Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Allahumma inna nas’aluka fi safarina hadhal-birra wat-taqwa, wa minal-‘amali ma tarda. Allahumma hawwin ‘alayna safarana hadha watwi ‘anna bu‘dah. Allahumma Antas-sahibu fis-safar, wal-khalifatu fil-ahl. Allahumma inni a‘udhu bika min wa‘tha’is-safar, wa ka’abatil-mandhar, wa su’il-munqalabi fil-mali wal-ahl.',
    translation: {
      en: 'Allah is the Greatest (3×). Glory be to Him who has subjected this to us, and we could never have done it by ourselves; indeed, to our Lord we will return. O Allah, we ask You on this journey for righteousness, piety, and deeds that please You. Make this journey easy for us and shorten its distance. You are the Companion on the journey and Guardian over the family. I seek refuge in You from hardship of travel, distressing sights, and returning to harm in wealth or family.',
      ur: 'اللہ سب سے بڑا ہے (۳ بار)۔ پاک ہے وہ ذات جس نے اسے ہمارے قابو میں کر دیا حالانکہ ہم خود اسے قابو نہ کر سکتے تھے، اور یقیناً ہمیں اپنے رب کی طرف لوٹ کر جانا ہے۔ اے اللہ! ہم تجھ سے اس سفر میں نیکی، تقویٰ اور ایسے عمل کا سوال کرتے ہیں جس سے تو راضی ہو۔ اس سفر کو ہمارے لیے آسان فرما اور اس کی مسافت سمٹ دے۔ اے اللہ! تو سفر میں رفیق اور گھر والوں میں نگہبان ہے۔ میں سفر کی مشقت، ناگوار منظر اور مال و اہل میں برے انجام سے تیری پناہ مانگتا ہوں۔',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 1342',
    grading: 'Sahih',
  },
  {
    id: 'tr_journey_return',
    category: 'travel',
    title: { en: 'Returning Home from Travel', ur: 'سفر سے واپسی پر اضافہ' },
    arabic: 'آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ',
    transliteration: 'Ayibuna, ta’ibuna, ‘abiduna, li-Rabbina hamidun',
    translation: {
      en: 'We return, repentant, worshipping, and praising our Lord. (Recited in addition to the travel supplication upon returning home.)',
      ur: 'ہم لوٹنے والے، توبہ کرنے والے، عبادت کرنے والے اور اپنے رب کی حمد بیان کرنے والے ہیں۔ (واپسی پر سفر کی دعا کے ساتھ پڑھے جائیں)',
    },
    targetCount: 1,
    source: 'Sahih Muslim',
    reference: 'Muslim 1342',
    grading: 'Sahih',
  },
  // Daily Tasbihat
  {
    id: 't_subhanallah_wabihamdihi',
    category: 'tasbihat',
    title: { en: 'SubhanAllahi wa bihamdihi', ur: 'سبحان اللہ وبحمدہ' },
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi',
    translation: {
      en: 'Glory be to Allah and praise Him.',
      ur: 'اللہ پاک ہے اپنی تمام تعریفوں کے ساتھ۔',
    },
    targetCount: 100,
    source: 'Sahih al-Bukhari · Sahih Muslim',
    reference: 'Bukhari 6405 · Muslim 2691',
    grading: 'Sahih',
  },
  {
    id: 't_la_ilaha_illallah',
    category: 'tasbihat',
    title: { en: 'Kalimah Tahlil', ur: 'کلمۂ توحید (لا الہ الا اللہ)' },
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illallah',
    translation: {
      en: 'There is no deity worthy of worship except Allah.',
      ur: 'اللہ کے سوا کوئی عبادت کے لائق نہیں۔',
    },
    targetCount: 33,
    source: 'Jami‘ at-Tirmidhi',
    reference: 'Tirmidhi 3383',
    grading: 'Hasan',
  },
  {
    id: 't_istighfar',
    category: 'tasbihat',
    title: { en: 'Daily Istighfar', ur: 'روزانہ استغفار' },
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullaha wa atubu ilayh',
    translation: {
      en: 'I seek forgiveness from Allah and turn to Him in repentance.',
      ur: 'میں اللہ سے بخشش مانگتا ہوں اور اسی کی طرف توبہ کرتا ہوں۔',
    },
    targetCount: 70,
    source: 'Sahih al-Bukhari',
    reference: 'Bukhari 6307',
    grading: 'Sahih',
  },
  {
    id: 't_durood',
    category: 'tasbihat',
    title: { en: 'Salawat (Durood) upon the Prophet ﷺ', ur: 'درود شریف' },
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    transliteration: 'Allahumma salli wa sallim ‘ala nabiyyina Muhammad',
    translation: {
      en: 'O Allah, send peace and blessings upon our Prophet Muhammad ﷺ.',
      ur: 'اے اللہ! ہمارے نبی محمد ﷺ پر رحمت اور سلامتی نازل فرما۔',
    },
    targetCount: 10,
    source: 'Sahih Muslim',
    reference: 'Muslim 408',
    grading: 'Sahih',
  },
  // More authentic remembrance
  {
    id: 'o_dua_guidance',
    category: 'other',
    title: { en: 'Dua for Steadfastness in Worship', ur: 'عبادت پر استقامت کی دعا' },
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allahumma a‘inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik',
    translation: {
      en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
      ur: 'اے اللہ! اپنے ذکر، اپنے شکر اور بہترین طریقے سے تیری عبادت کرنے میں میری مدد فرما۔',
    },
    targetCount: 1,
    source: 'Sunan Abi Dawud',
    reference: 'Abu Dawud 1522',
    grading: 'Sahih (al-Albani)',
  },
  {
    id: 'o_rabbana_atina',
    category: 'other',
    title: { en: 'Dua for Good in Both Worlds', ur: 'دنیا و آخرت کی بھلائی کی دعا' },
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar',
    translation: {
      en: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
      ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں دوزخ کے عذاب سے بچا۔',
    },
    targetCount: 1,
    source: 'Quran · Al-Baqarah',
    reference: 'Quran 2:201 · Bukhari 6389',
    grading: 'Quran (Sahih)',
  },
  {
    id: 'o_yunus_dua',
    category: 'other',
    title: { en: 'Supplication of Prophet Yunus (AS)', ur: 'دعائے یونس علیہ السلام' },
    arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta, subhanaka inni kuntu minadh-dhalimin',
    translation: {
      en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
      ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے تھا۔',
    },
    targetCount: 1,
    source: 'Quran · Al-Anbiya',
    reference: 'Quran 21:87 · Tirmidhi 3505',
    grading: 'Quran (Sahih)',
  },
];

export const SADAQAH_EXAMPLES: SadaqahExampleItem[] = [
  {
    id: 'sd_duha',
    kind: 'duha',
    title: { en: 'Two Rak‘ahs of Duha Prayer', ur: 'نمازِ چاشت (الضحیٰ) کی دو رکعتیں' },
    description: {
      en: 'The Prophet ﷺ taught that two Rak‘ahs of Duha suffice for the charity due on every joint.',
      ur: 'نبی کریم ﷺ نے فرمایا کہ چاشت کی دو رکعتیں تمام جوڑوں کے صدقے کی طرف سے کافی ہو جاتی ہیں۔',
    },
    arabic: 'وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى',
    reference: 'Sahih Muslim 720',
    icon: 'ri-sun-line',
  },
  {
    id: 'sd_tasbih',
    kind: 'dhikr',
    title: { en: 'Tasbih (SubhanAllah)', ur: 'تسبیح (سبحان اللہ)' },
    description: { en: 'Every glorification of Allah is charity.', ur: 'ہر مرتبہ سبحان اللہ کہنا صدقہ ہے۔' },
    arabic: 'سُبْحَانَ اللَّهِ',
    reference: 'Sahih Muslim 1006 · Muslim 720',
    icon: 'ri-sparkling-line',
  },
  {
    id: 'sd_tahmid',
    kind: 'dhikr',
    title: { en: 'Tahmid (Alhamdulillah)', ur: 'تحمید (الحمد للہ)' },
    description: { en: 'Every praise of Allah is charity.', ur: 'ہر مرتبہ الحمد للہ کہنا صدقہ ہے۔' },
    arabic: 'الْحَمْدُ لِلَّهِ',
    reference: 'Sahih Muslim 1006 · Muslim 720',
    icon: 'ri-heart-line',
  },
  {
    id: 'sd_tahlil',
    kind: 'dhikr',
    title: { en: 'Tahlil (La ilaha illallah)', ur: 'تہلیل (لا الہ الا اللہ)' },
    description: { en: 'Every declaration of Allah’s oneness is charity.', ur: 'ہر مرتبہ لا الہ الا اللہ کہنا صدقہ ہے۔' },
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    reference: 'Sahih Muslim 1006 · Muslim 720',
    icon: 'ri-compass-3-line',
  },
  {
    id: 'sd_takbir',
    kind: 'dhikr',
    title: { en: 'Takbir (Allahu Akbar)', ur: 'تکبیر (اللہ اکبر)' },
    description: { en: 'Every declaration of Allah’s greatness is charity.', ur: 'ہر مرتبہ اللہ اکبر کہنا صدقہ ہے۔' },
    arabic: 'اللَّهُ أَكْبَرُ',
    reference: 'Sahih Muslim 1006 · Muslim 720',
    icon: 'ri-star-line',
  },
  {
    id: 'sd_istighfar',
    kind: 'dhikr',
    title: { en: 'Istighfar (Seeking Forgiveness)', ur: 'استغفار (مغفرت طلب کرنا)' },
    description: { en: 'Seeking forgiveness from Allah is counted among daily acts of charity.', ur: 'اللہ سے مغفرت مانگنا بھی روزانہ کے صدقات میں شامل ہے۔' },
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    reference: 'Sahih Muslim 1007a',
    icon: 'ri-refresh-line',
  },
  {
    id: 'sd_good_word',
    kind: 'action',
    title: { en: 'Speaking a Good Word', ur: 'اچھی اور نرمی بھری بات کرنا' },
    description: { en: 'A kind, truthful, or encouraging word is charity.', ur: 'کوئی بھی اچھی اور خوشگوار بات کہنا صدقہ ہے۔' },
    reference: 'Sahih al-Bukhari 2989',
    icon: 'ri-chat-heart-line',
  },
  {
    id: 'sd_helping',
    kind: 'action',
    title: { en: 'Helping Someone in Need', ur: 'کسی ضرورتمند کی مدد کرنا' },
    description: { en: 'Assisting a person with luggage, travel, or a daily task is charity.', ur: 'کسی کو اس کے کام یا سامان اٹھانے میں مدد دینا صدقہ ہے۔' },
    reference: 'Sahih al-Bukhari 2989',
    icon: 'ri-hand-heart-line',
  },
  {
    id: 'sd_reconciling',
    kind: 'action',
    title: { en: 'Reconciling Between People', ur: 'دو افراد کے درمیان صلح کرانا' },
    description: { en: 'Acting justly to reconcile two people is charity.', ur: 'دو لوگوں کے درمیان انصاف کے ساتھ صلح کرانا صدقہ ہے۔' },
    reference: 'Sahih al-Bukhari 2989',
    icon: 'ri-team-line',
  },
  {
    id: 'sd_remove_harm',
    kind: 'action',
    title: { en: 'Removing Harm from the Path', ur: 'راستے سے تکلیف دہ چیز ہٹانا' },
    description: { en: 'Removing a stone, thorn, or obstacle that could harm others is charity.', ur: 'راستے سے پتھر، کانٹا یا کوئی تکلیف دہ چیز ہٹانا صدقہ ہے۔' },
    reference: 'Sahih Muslim 1007a · Bukhari 2989',
    icon: 'ri-road-map-line',
  },
  {
    id: 'sd_enjoin_good',
    kind: 'action',
    title: { en: 'Encouraging What Is Good', ur: 'نیکی کی تلقین کرنا' },
    description: { en: 'Gently inviting or reminding someone toward goodness is charity.', ur: 'نرمی کے ساتھ کسی کو خیر اور نیکی کی دعوت دینا صدقہ ہے۔' },
    reference: 'Sahih Muslim 1007a',
    icon: 'ri-lightbulb-line',
  },
  {
    id: 'sd_forbid_evil',
    kind: 'action',
    title: { en: 'Preventing What Is Wrong', ur: 'برائی سے روکنا' },
    description: { en: 'Wisely discouraging harm or wrongdoing with kindness is charity.', ur: 'حکمت اور خیرخواہی سے برائی یا نقصان سے روکنا صدقہ ہے۔' },
    reference: 'Sahih Muslim 1007a',
    icon: 'ri-shield-check-line',
  },
  {
    id: 'sd_walk_masjid',
    kind: 'action',
    title: { en: 'Walking to the Mosque for Prayer', ur: 'نماز کے لیے مسجد کی طرف چلنا' },
    description: { en: 'Every step taken toward the mosque for obligatory prayer is charity.', ur: 'فرض نماز کے لیے مسجد کی جانب اٹھایا جانے والا ہر قدم صدقہ ہے۔' },
    reference: 'Sahih al-Bukhari 2989 · Sahih Muslim 1009',
    icon: 'ri-footprint-line',
  },
];

export const DEFAULT_GOOD_DEEDS: GoodDeedTemplate[] = [
  {
    id: 'gd_parents',
    title: { en: 'Helping parents', ur: 'والدین کی خدمت و مدد' },
    description: { en: 'Serving, calling, or checking on your parents with kindness.', ur: 'والدین کے ساتھ نرمی سے پیش آنا، خدمت یا خیریت دریافت کرنا۔' },
    icon: 'ri-parent-line',
  },
  {
    id: 'gd_family_ties',
    title: { en: 'Maintaining family relationships', ur: 'صلہ رحمی اور رشتہ داروں کا خیال' },
    description: { en: 'Staying connected with relatives with warmth and care.', ur: 'کسی رشتہ دار سے رابطہ کرنا یا ان کی خیریت پوچھنا۔' },
    icon: 'ri-team-line',
  },
  {
    id: 'gd_neighbours',
    title: { en: 'Helping neighbours', ur: 'ہمسایوں کے ساتھ حسنِ سلوک' },
    description: { en: 'Sharing food, greeting kindly, or assisting a neighbour.', ur: 'پڑوسیوں کی مدد کرنا، خیریت پوچھنا یا تحفہ بھیجنا۔' },
    icon: 'ri-home-heart-line',
  },
  {
    id: 'gd_someone_in_need',
    title: { en: 'Helping someone in need', ur: 'کسی ضرورتمند کی مدد' },
    description: { en: 'Offering practical support, time, or assistance today.', ur: 'کسی کو عملی مدد، وقت یا سہارا فراہم کرنا۔' },
    icon: 'ri-hand-heart-line',
  },
  {
    id: 'gd_speak_kindly',
    title: { en: 'Speaking kindly', ur: 'اچھے اور نرم لہجے میں گفتگو' },
    description: { en: 'Choosing gentle, honest, and patient words with everyone.', ur: 'ہر کسی کے ساتھ نرمی، سچائی اور صبر کے ساتھ بات کرنا۔' },
    icon: 'ri-chat-smile-2-line',
  },
  {
    id: 'gd_charity',
    title: { en: 'Giving charity (Sadaqah)', ur: 'صدقہ و خیرات دینا' },
    description: { en: 'Sharing food, wealth, or something beneficial for Allah’s sake.', ur: 'اللہ کی رضا کے لیے کھانا، رقم یا مفید چیز بانٹنا۔' },
    icon: 'ri-hand-coin-line',
  },
  {
    id: 'gd_remove_inconvenience',
    title: { en: 'Removing inconvenience for others', ur: 'دوسروں کی تکلیف یا رکاوٹ دور کرنا' },
    description: { en: 'Tidying a shared space or easing someone’s burden.', ur: 'مشترکہ جگہ صاف کرنا یا کسی کا بوجھ ہلکا کرنا۔' },
    icon: 'ri-leaf-line',
  },
];

export const SPECIAL_WORSHIP_ITEMS: SpecialWorshipItem[] = [
  {
    id: 'sp_kahf',
    category: 'friday',
    title: { en: 'Recite Surah Al-Kahf', ur: 'سورۃ الکہف کی تلاوت' },
    subtitle: { en: 'Weekly Friday Sunnah', ur: 'جمعہ کی مسنون تلاوت' },
    reference: 'Al-Sunan al-Kubra lil-Bayhaqi 5996',
    grading: 'Sahih (al-Albani)',
    icon: 'ri-book-open-line',
    timingNote: { en: 'From Maghrib on Thursday until Maghrib on Friday', ur: 'جمعرات کی مغرب سے جمعہ کی مغرب تک' },
    virtue: {
      translation: {
        en: 'Whoever recites Surah al-Kahf on Friday, a light will shine for him between this Friday and the next.',
        ur: 'جو شخص جمعہ کے دن سورۃ الکہف پڑھے، اس کے لیے ایک جمعہ سے دوسرے جمعہ تک نور روشن رہے گا۔',
      },
      source: 'Al-Bayhaqi',
      reference: '5996',
      grading: 'Sahih (al-Albani)',
    },
  },
  {
    id: 'sp_friday_salawat',
    category: 'friday',
    title: { en: 'Abundant Salawat (Durood) on Friday', ur: 'جمعہ کے دن کثرتِ درود' },
    subtitle: { en: 'Send peace & blessings upon the Prophet ﷺ', ur: 'نبی کریم ﷺ پر کثرت سے درود و سلام' },
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    reference: 'Sunan Abi Dawud 1047',
    grading: 'Sahih (al-Albani)',
    icon: 'ri-heart-3-line',
    timingNote: { en: 'Recommended throughout the day and night of Friday', ur: 'جمعہ کے دن اور شبِ جمعہ میں مستحب' },
  },
  {
    id: 'sp_friday_ghusl',
    category: 'friday',
    title: { en: 'Friday Ghusl & Early Jumu‘ah Preparation', ur: 'غسلِ جمعہ اور تیاری' },
    subtitle: { en: 'Ghusl, clean garments & going early', ur: 'غسل، صاف لباس اور وقت سے پہلے حاضری' },
    reference: 'Sahih al-Bukhari 877 · Sahih Muslim 844',
    grading: 'Sahih',
    icon: 'ri-drop-line',
    timingNote: { en: 'Friday morning before Jumu‘ah prayer', ur: 'جمعہ کی نماز سے پہلے' },
  },
  {
    id: 'sp_mon_fast',
    category: 'weekly_fast',
    title: { en: 'Monday Voluntary Fast', ur: 'پیر کا نفلی روزہ' },
    subtitle: { en: 'Weekly prophetic Sunnah fast', ur: 'ہفتہ وار مسنون روزہ' },
    reference: 'Sahih Muslim 1162',
    grading: 'Sahih',
    icon: 'ri-contrast-2-line',
    timingNote: { en: 'Rewarding Sunnah fast observed on Mondays', ur: 'ہر پیر کو باعثِ اجر نفلی روزہ' },
    virtue: {
      translation: {
        en: 'When asked about fasting on Monday, the Prophet ﷺ said it was the day he was born and the day revelation began.',
        ur: 'پیر کے روزے کے بارے میں پوچھا گیا تو آپ ﷺ نے فرمایا کہ اسی دن میری ولادت ہوئی اور اسی دن مجھ پر وحی نازل ہوئی۔',
      },
      source: 'Sahih Muslim',
      reference: '1162',
      grading: 'Sahih',
    },
  },
  {
    id: 'sp_thu_fast',
    category: 'weekly_fast',
    title: { en: 'Thursday Voluntary Fast', ur: 'جمعرات کا نفلی روزہ' },
    subtitle: { en: 'Deeds presented on Monday & Thursday', ur: 'اعمال پیر اور جمعرات کو پیش کیے جاتے ہیں' },
    reference: 'Jami‘ at-Tirmidhi 747',
    grading: 'Hasan Sahih',
    icon: 'ri-contrast-2-line',
    timingNote: { en: 'Rewarding Sunnah fast observed on Thursdays', ur: 'ہر جمعرات کو باعثِ اجر نفلی روزہ' },
    virtue: {
      translation: {
        en: 'Deeds are presented on Monday and Thursday, and I love that my deeds be presented while I am fasting.',
        ur: 'اعمال پیر اور جمعرات کو پیش کیے جاتے ہیں، اور میں پسند کرتا ہوں کہ میرے اعمال روزے کی حالت میں پیش ہوں۔',
      },
      source: 'Jami‘ at-Tirmidhi',
      reference: '747',
      grading: 'Hasan Sahih',
    },
  },
  {
    id: 'sp_ayyam_beed',
    category: 'monthly_fast',
    title: { en: 'Ayyam al-Beed Fast (13, 14, 15 Hijri)', ur: 'ایامِ بیض کے روزے (۱۳، ۱۴، ۱۵ ہجری)' },
    subtitle: { en: 'Three lunar white days each month', ur: 'ہر اسلامی مہینے کے تین مسنون روزے' },
    reference: 'Sahih al-Bukhari 1981 · Sunan an-Nasa’i 2422',
    grading: 'Sahih',
    icon: 'ri-moon-clear-line',
    timingNote: { en: 'Observed on the 13th, 14th, and 15th of the Hijri month', ur: 'قمری مہینے کی ۱۳، ۱۴ اور ۱۵ تاریخ' },
    virtue: {
      translation: {
        en: 'The Prophet ﷺ advised Abu Huraira (RA) to fast three days every month, pray two Rak‘ahs of Duha, and pray Witr before sleeping.',
        ur: 'نبی ﷺ نے حضرت ابو ہریرہ رضی اللہ عنہ کو ہر مہینے تین روزے، دو رکعت چاشت اور سونے سے پہلے وتر کی وصیت فرمائی۔',
      },
      source: 'Sahih al-Bukhari',
      reference: '1981',
      grading: 'Sahih',
    },
  },
  {
    id: 'sp_seeking_knowledge',
    category: 'ongoing',
    title: { en: 'Seeking Beneficial Islamic Knowledge', ur: 'دینی علم حاصل کرنا' },
    subtitle: { en: 'Hadith, Seerah, Fiqh or Tafsir study', ur: 'حدیث، سیرت، فقہ یا تفسیر کا مطالعہ' },
    reference: 'Sahih Muslim 2699',
    grading: 'Sahih',
    icon: 'ri-graduation-cap-line',
    timingNote: { en: 'Flexible — even 10 focused minutes', ur: 'اپنی سہولت سے — دس منٹ بھی کافی' },
  },
  {
    id: 'sp_sadaqah_jariyah',
    category: 'ongoing',
    title: { en: 'Ongoing Benefit / Community Service', ur: 'صدقہ جاریہ یا رفاہی خدمت' },
    subtitle: { en: 'Teaching, sharing knowledge, or lasting charity', ur: 'تعلیم، نفع بخش علم یا مستقل فلاحی کام' },
    reference: 'Sahih Muslim 1631',
    grading: 'Sahih',
    icon: 'ri-seedling-line',
    timingNote: { en: 'Ongoing voluntary act whenever possible', ur: 'جب بھی موقع ملے اختیاری نیکی' },
  },
];

/** Curated word-by-word Quran learning pack (personal practice, NOT an obligatory count) */
export const QURAN_WBW_LESSONS: QuranWbwLesson[] = [
  {
    id: 'wbw_fatiha_1',
    surahId: 1,
    ayahRef: '1:1–2',
    title: { en: 'Surah Al-Fatiha (Opening Praise)', ur: 'سورۃ الفاتحہ (حمد و ثنا)' },
    words: [
      { arabic: 'بِسْمِ', transliteration: 'bismi', en: 'In the name of', ur: 'نام سے' },
      { arabic: 'اللَّهِ', transliteration: 'Allahi', en: 'Allah', ur: 'اللہ کے' },
      { arabic: 'الرَّحْمَٰنِ', transliteration: 'ar-Rahmani', en: 'the Most Gracious', ur: 'بڑا مہربان' },
      { arabic: 'الرَّحِيمِ', transliteration: 'ar-Rahimi', en: 'the Most Merciful', ur: 'نہایت رحم والا' },
      { arabic: 'الْحَمْدُ', transliteration: 'al-hamdu', en: 'All praise', ur: 'تمام تعریفیں' },
      { arabic: 'لِلَّهِ', transliteration: 'lillahi', en: 'for Allah', ur: 'اللہ ہی کے لیے' },
      { arabic: 'رَبِّ', transliteration: 'rabbi', en: 'Lord of', ur: 'رب' },
      { arabic: 'الْعَالَمِينَ', transliteration: 'al-‘alamin', en: 'all the worlds', ur: 'تمام جہانوں کا' },
    ],
  },
  {
    id: 'wbw_ikhlas',
    surahId: 112,
    ayahRef: '112:1–4',
    title: { en: 'Surah Al-Ikhlas (Pure Monotheism)', ur: 'سورۃ الاخلاص (توحیدِ خالص)' },
    words: [
      { arabic: 'قُلْ', transliteration: 'qul', en: 'Say', ur: 'کہہ دیجیے' },
      { arabic: 'هُوَ', transliteration: 'huwa', en: 'He', ur: 'وہ' },
      { arabic: 'اللَّهُ', transliteration: 'Allahu', en: 'Allah', ur: 'اللہ' },
      { arabic: 'أَحَدٌ', transliteration: 'ahad', en: 'is One', ur: 'ایک ہے' },
      { arabic: 'الصَّمَدُ', transliteration: 'as-Samad', en: 'the Eternal Refuge', ur: 'بے نیاز ہے' },
      { arabic: 'لَمْ يَلِدْ', transliteration: 'lam yalid', en: 'He neither begets', ur: 'نہ اس کی کوئی اولاد ہے' },
      { arabic: 'وَلَمْ يُولَدْ', transliteration: 'wa lam yulad', en: 'nor is born', ur: 'اور نہ وہ پیدا ہوا' },
      { arabic: 'كُفُوًا', transliteration: 'kufuwan', en: 'comparable / equal', ur: 'ہمسر / برابر' },
    ],
  },
  {
    id: 'wbw_asr',
    surahId: 103,
    ayahRef: '103:1–3',
    title: { en: 'Surah Al-Asr (Time & Steadfastness)', ur: 'سورۃ العصر (وقت اور استقامت)' },
    words: [
      { arabic: 'وَالْعَصْرِ', transliteration: 'wal-‘asr', en: 'By time', ur: 'زمانے کی قسم' },
      { arabic: 'الْإِنسَانَ', transliteration: 'al-insana', en: 'mankind', ur: 'انسان' },
      { arabic: 'خُسْرٍ', transliteration: 'khusr', en: 'in loss', ur: 'خسارے میں' },
      { arabic: 'آمَنُوا', transliteration: 'amanu', en: 'believed', ur: 'ایمان لائے' },
      { arabic: 'الصَّالِحَاتِ', transliteration: 'as-salihati', en: 'righteous deeds', ur: 'نیک اعمال' },
      { arabic: 'بِالْحَقِّ', transliteration: 'bil-haqqi', en: 'to truth', ur: 'حق کی' },
      { arabic: 'بِالصَّبْرِ', transliteration: 'bis-sabri', en: 'to patience', ur: 'صبر کی' },
    ],
  },
];

export const VERIFIED_HADITH_QUOTES: VerifiedHadithQuote[] = [
  {
    id: 'hq_consistency',
    topic: { en: 'Consistency', ur: 'استقامت و تسلسل' },
    arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    translation: {
      en: 'The most beloved deeds to Allah are those done consistently, even if they are few.',
      ur: 'اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشہ کیا جائے، خواہ وہ تھوڑا ہی ہو۔',
    },
    book: 'Sahih al-Bukhari',
    reference: '6465',
    grading: 'Sahih',
  },
  {
    id: 'hq_fajr_sunnah',
    topic: { en: '2 Sunnah Before Fajr', ur: 'فجر کی دو سنتیں' },
    arabic: 'رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
    translation: {
      en: 'The two rak‘ahs at dawn are better than this world and what it contains.',
      ur: 'فجر کی دو رکعتیں دنیا اور جو کچھ اس میں ہے اس سے بہتر ہیں۔',
    },
    book: 'Sahih Muslim',
    reference: '725a',
    grading: 'Sahih',
  },
  {
    id: 'hq_bardayn',
    topic: { en: 'Fajr & Asr', ur: 'فجر اور عصر کی اہمیت' },
    arabic: 'مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ',
    translation: {
      en: 'Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise.',
      ur: 'جس نے دونوں ٹھنڈی نمازیں (فجر اور عصر) پڑھیں وہ جنت میں داخل ہوگا۔',
    },
    book: 'Sahih al-Bukhari',
    reference: '574',
    grading: 'Sahih',
  },
  {
    id: 'hq_rawatib',
    topic: { en: '12 Sunnah Rawatib', ur: 'بارہ رکعت سننِ مؤکدہ' },
    arabic: 'مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
    translation: {
      en: 'A house will be built in Paradise for anyone who prays twelve rak‘ahs (of Sunnah) in a day and a night.',
      ur: 'جس نے دن اور رات میں بارہ رکعت (سننِ مؤکدہ) پڑھیں، اس کے لیے ان کے بدلے جنت میں ایک گھر بنایا جائے گا۔',
    },
    book: 'Sahih Muslim',
    reference: '728a',
    grading: 'Sahih',
  },
  {
    id: 'hq_quran',
    topic: { en: 'Learning the Quran', ur: 'قرآن سیکھنا اور سکھانا' },
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    translation: {
      en: 'The best among you are those who learn the Quran and teach it.',
      ur: 'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔',
    },
    book: 'Sahih al-Bukhari',
    reference: '5027',
    grading: 'Sahih',
  },
  {
    id: 'hq_duha_sadaqah',
    topic: { en: '360 Joints & Duha', ur: '۳۶۰ جوڑ اور نمازِ چاشت' },
    arabic: 'يُصْبِحُ عَلَى كُلِّ سُلَامَى مِنْ أَحَدِكُمْ صَدَقَةٌ... وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى',
    translation: {
      en: 'Charity is due from every joint in the body each morning... and two rak‘ahs of Duha suffice for all of it.',
      ur: 'ہر صبح انسان کے ہر جوڑ پر صدقہ واجب ہے... اور چاشت کی دو رکعتیں اس سب کی طرف سے کافی ہو جاتی ہیں۔',
    },
    book: 'Sahih Muslim',
    reference: '720',
    grading: 'Sahih',
  },
];

export const CELEBRATION_MESSAGES: Record<CelebrationMessage['level'], CelebrationMessage> = {
  item: {
    level: 'item',
    title: { en: 'Alhamdulillah!', ur: 'الحمد للہ!' },
    subtitle: {
      en: 'Congratulations! May Allah accept your good deeds.',
      ur: 'مبارک ہو! اللہ آپ کے نیک اعمال قبول فرمائے۔',
    },
  },
  category: {
    level: 'category',
    title: { en: 'MashaAllah!', ur: 'ماشاء اللہ!' },
    subtitle: {
      en: 'May Allah accept your worship and grant you steadfastness.',
      ur: 'اللہ آپ کی عبادت قبول فرمائے اور استقامت عطا فرمائے۔',
    },
  },
  daily_goal: {
    level: 'daily_goal',
    title: { en: 'Alhamdulillah!', ur: 'الحمد للہ!' },
    subtitle: {
      en: 'May Allah accept your efforts and keep your heart firm upon goodness.',
      ur: 'اللہ آپ کی کوششیں قبول فرمائے اور دل کو نیکی پر ثابت قدم رکھے۔',
    },
  },
};

export function pickDailyHadithQuote(dateKey: string): VerifiedHadithQuote {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return VERIFIED_HADITH_QUOTES[hash % VERIFIED_HADITH_QUOTES.length];
}
