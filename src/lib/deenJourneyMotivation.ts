export interface AccountabilityHadith {
  arabic: string;
  translationEn: string;
  translationUr: string;
  source: string;
  reference: string;
  gradingEn: string;
  gradingUr: string;
}

export interface DynamicQuranVerse {
  id: string;
  surahNameEn: string;
  surahNameUr: string;
  ayahRef: string;
  arabic: string;
  translationEn: string;
  translationUr: string;
  themeEn: string;
  themeUr: string;
}

/**
 * Verified Hadith of Self-Accountability (Muhasabah).
 * Includes honest scholarly grading transparency: graded Hasan by Imam at-Tirmidhi,
 * graded Da'if by Shaykh al-Albani (due to Abu Bakr ibn Abi Maryam).
 * Its core message is affirmed by the Quran (e.g., 59:18) and authentic narrations.
 */
export const ACCOUNTABILITY_HADITH: AccountabilityHadith = {
  arabic:
    'الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ، وَالْعَاجِزُ مَنْ أَتْبَعَ نَفْسَهُ هَوَاهَا وَتَمَنَّى عَلَى اللَّهِ',
  translationEn:
    '“The wise person is the one who holds himself accountable and works for what comes after death, while the helpless one is the one who follows his desires and merely harbors vain hopes in Allah.”',
  translationUr:
    '’’عقلمند وہ شخص ہے جو اپنے نفس کا محاسبہ کرے اور موت کے بعد کی زندگی کے لیے عمل کرے، اور عاجز (کمزور) وہ ہے جو اپنے نفس کی خواہشات کی پیروی کرے اور اللہ سے جھوٹی امیدیں باندھے رکھے۔‘‘',
  source: 'Jami‘ at-Tirmidhi · Sunan Ibn Majah',
  reference: '2459 · 4260',
  gradingEn:
    'Graded Hasan by Imam at-Tirmidhi; graded Da‘if by al-Albani. Its meaning of self-accountability is supported by authentic Islamic teachings (cf. Quran 59:18).',
  gradingUr:
    'امام ترمذی کے نزدیک حسن، البانی کے نزدیک ضعیف۔ محاسبۂ نفس کا یہ مفہوم قرآن و صحیح روایات سے ثابت ہے۔',
};

export const DYNAMIC_QURAN_VERSES: DynamicQuranVerse[] = [
  {
    id: '59-18',
    surahNameEn: 'Al-Hashr',
    surahNameUr: 'سورۃ الحشر',
    ayahRef: '59:18',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ',
    translationEn: 'O you who believe, fear Allah, and let every soul look to what it has put forth for tomorrow.',
    translationUr: 'اے ایمان والو! اللہ سے ڈرو، اور ہر شخص دیکھے کہ اس نے کل کے لیے کیا آگے بھیجا ہے۔',
    themeEn: 'Daily Self-Accountability',
    themeUr: 'روزانہ محاسبہ',
  },
  {
    id: '13-28',
    surahNameEn: 'Ar-Ra‘d',
    surahNameUr: 'سورۃ الرعد',
    ayahRef: '13:28',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translationEn: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    translationUr: 'خبردار! اللہ کے ذکر سے ہی دلوں کو اطمینان نصیب ہوتا ہے۔',
    themeEn: 'Peace Through Dhikr',
    themeUr: 'ذکر سے سکون',
  },
  {
    id: '2-152',
    surahNameEn: 'Al-Baqarah',
    surahNameUr: 'سورۃ البقرہ',
    ayahRef: '2:152',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    translationEn: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    translationUr: 'پس تم مجھے یاد کرو میں تمہیں یاد کروں گا، اور میرا شکر ادا کرو اور ناشکری نہ کرو۔',
    themeEn: 'Remembrance & Gratitude',
    themeUr: 'ذکر و شکر',
  },
  {
    id: '94-5-6',
    surahNameEn: 'Ash-Sharh',
    surahNameUr: 'سورۃ الشرح',
    ayahRef: '94:5–6',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translationEn: 'For indeed, with hardship comes ease. Indeed, with hardship comes ease.',
    translationUr: 'پس بے شک مشکل کے ساتھ آسانی ہے، بے شک مشکل کے ساتھ آسانی ہے۔',
    themeEn: 'Hope in Ease',
    themeUr: 'آسانی کی بشارت',
  },
  {
    id: '29-45',
    surahNameEn: 'Al-Ankabut',
    surahNameUr: 'سورۃ العنکبوت',
    ayahRef: '29:45',
    arabic: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',
    translationEn: 'Indeed, prayer prohibits immorality and wrongdoing.',
    translationUr: 'بے شک نماز بے حیائی اور برائی سے روکتی ہے۔',
    themeEn: 'Power of Salah',
    themeUr: 'نماز کی حفاظت',
  },
  {
    id: '39-53',
    surahNameEn: 'Az-Zumar',
    surahNameUr: 'سورۃ الزمر',
    ayahRef: '39:53',
    arabic: 'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
    translationEn: 'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.',
    translationUr: 'اللہ کی رحمت سے ناامید نہ ہو، بے شک اللہ تمام گناہ معاف فرما دیتا ہے۔',
    themeEn: 'Mercy & Forgiveness',
    themeUr: 'اللہ کی رحمت',
  },
  {
    id: '2-286',
    surahNameEn: 'Al-Baqarah',
    surahNameUr: 'سورۃ البقرہ',
    ayahRef: '2:286',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translationEn: 'Allah does not charge a soul except with that within its capacity.',
    translationUr: 'اللہ کسی جان پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا۔',
    themeEn: 'Ease & Consistency',
    themeUr: 'استطاعت کے مطابق عمل',
  },
  {
    id: '65-3',
    surahNameEn: 'At-Talaq',
    surahNameUr: 'سورۃ الطلاق',
    ayahRef: '65:3',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translationEn: 'And whoever relies upon Allah — then He is sufficient for him.',
    translationUr: 'اور جو اللہ پر توکل کرے تو وہ اس کے لیے کافی ہے۔',
    themeEn: 'Trust in Allah',
    themeUr: 'توکل علی اللہ',
  },
  {
    id: '14-7',
    surahNameEn: 'Ibrahim',
    surahNameUr: 'سورۃ ابراہیم',
    ayahRef: '14:7',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translationEn: 'If you are grateful, I will surely increase you [in favor].',
    translationUr: 'اگر تم شکر کرو گے تو میں تمہیں ضرور اور زیادہ عطا کروں گا۔',
    themeEn: 'Blessings of Shukr',
    themeUr: 'شکر کی برکت',
  },
  {
    id: '3-139',
    surahNameEn: 'Ali ‘Imran',
    surahNameUr: 'سورۃ آل عمران',
    ayahRef: '3:139',
    arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    translationEn: 'So do not weaken and do not grieve, and you will be superior if you are believers.',
    translationUr: 'اور کمزور نہ پڑو اور نہ غم کرو، تم ہی غالب رہو گے اگر تم مؤمن ہو۔',
    themeEn: 'Strength of Faith',
    themeUr: 'ایمانی استقامت',
  },
  {
    id: '99-7',
    surahNameEn: 'Az-Zalzalah',
    surahNameUr: 'سورۃ الزلزال',
    ayahRef: '99:7',
    arabic: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
    translationEn: 'So whoever does an atom’s weight of good will see it.',
    translationUr: 'پس جو ذرہ برابر بھی نیکی کرے گا وہ اسے دیکھ لے گا۔',
    themeEn: 'Every Small Deed Counts',
    themeUr: 'ہر چھوٹی نیکی کی قدر',
  },
  {
    id: '2-45',
    surahNameEn: 'Al-Baqarah',
    surahNameUr: 'سورۃ البقرہ',
    ayahRef: '2:45',
    arabic: 'وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ',
    translationEn: 'And seek help through patience and prayer.',
    translationUr: 'اور صبر اور نماز کے ذریعے مدد مانگو۔',
    themeEn: 'Patience & Prayer',
    themeUr: 'صبر اور نماز',
  },
];

const MOTIVATION_STORAGE_KEY = 'alnoor:deen-motivation-idx';

/**
 * Picks the next Quranic verse index sequentially without repeating back-to-back
 * across refreshes or screen re-opens.
 */
export function pickNextMotivationIndex(total: number, currentIndex?: number): number {
  if (total <= 1) return 0;
  try {
    const raw = window.localStorage.getItem(MOTIVATION_STORAGE_KEY);
    const stored = raw !== null ? Number.parseInt(raw, 10) : -1;
    const base = typeof currentIndex === 'number' && Number.isFinite(currentIndex)
      ? currentIndex
      : Number.isFinite(stored)
        ? stored
        : -1;
    const next = (base + 1 + total) % total;
    window.localStorage.setItem(MOTIVATION_STORAGE_KEY, String(next));
    return next;
  } catch {
    const fallback = typeof currentIndex === 'number' ? currentIndex + 1 : 0;
    return ((fallback % total) + total) % total;
  }
}
