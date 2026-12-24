import type { LocalizedText } from '@/src/lib/deenJourneyData';
import {
  ACCOUNTABILITY_HADITH,
  DYNAMIC_QURAN_VERSES,
} from '@/src/lib/deenJourneyMotivation';

export type ActivityClassification =
  | 'fard'
  | 'wajib_or_sunnah_muakkadah'
  | 'sunnah_muakkadah'
  | 'sunnah'
  | 'nafl';

export interface ActivityGuide {
  id: string;
  whatIsThis: LocalizedText;
  whyImportant: LocalizedText;
  howToPerform: LocalizedText;
  classification: ActivityClassification;
  classificationLabel: LocalizedText;
  reference: string;
  grading: string;
  benefits?: LocalizedText;
}

export interface RotatingMotivationItem {
  id: string;
  kind: 'quran' | 'hadith';
  tone?: 'encouragement' | 'warning' | 'reflection';
  theme: LocalizedText;
  arabic: string;
  translation: LocalizedText;
  takeaway: LocalizedText;
  sourceLabel: string;
  gradingNote?: LocalizedText;
}

export interface SalahGuideSection {
  id: string;
  icon: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: Array<{
    arabic?: string;
    text: LocalizedText;
    source: string;
    note?: LocalizedText;
  }>;
}

export interface ConditionalObligationItem {
  id: string;
  icon: string;
  title: LocalizedText;
  conditionNote: LocalizedText;
  description: LocalizedText;
  reference: string;
}

export interface DailyRoutineGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: string;
  azkarIds: string[];
  deedIds?: string[];
  duasLinkLabel?: LocalizedText;
}

export const CLASSIFICATION_LABELS: Record<ActivityClassification, LocalizedText> = {
  fard: { en: 'Obligatory (Fard)', ur: 'فرض (لازمی)' },
  wajib_or_sunnah_muakkadah: {
    en: 'Wajib (Hanafi) · Sunnah Mu’akkadah (Majority)',
    ur: 'واجب (احناف) · سنتِ مؤکدہ (جمہور)',
  },
  sunnah_muakkadah: { en: 'Sunnah Mu’akkadah (Emphasized)', ur: 'سنتِ مؤکدہ' },
  sunnah: { en: 'Recommended Sunnah', ur: 'مسنون / مستحب' },
  nafl: { en: 'Optional (Nafl)', ur: 'نفل (اختیاری)' },
};

const QURAN_TAKEAWAYS: Record<string, LocalizedText> = {
  '59-18': {
    en: 'Take one quiet minute tonight to check which habit brought you closer to Allah today.',
    ur: 'آج رات ایک لمحہ ٹھہر کر دیکھیں کہ کون سا عمل آپ کو اللہ کے قریب لایا۔',
  },
  '13-28': {
    en: 'Pause for three slow breaths and say SubhanAllah, Alhamdulillah, Allahu Akbar.',
    ur: 'تھوڑا رک کر سکون کے ساتھ سبحان اللہ، الحمد للہ، اللہ اکبر پڑھیں۔',
  },
  '2-152': {
    en: 'Turn one ordinary moment today into remembrance and a silent word of thanks.',
    ur: 'آج کے کسی عام لمحے کو اللہ کے ذکر اور شکر سے روشن کریں۔',
  },
  '94-5-6': {
    en: 'Stay steady during today’s stress; Allah pairs every hardship with ease.',
    ur: 'آج کی مشکل میں حوصلہ رکھیں؛ اللہ ہر سختی کے ساتھ آسانی دیتا ہے۔',
  },
  '29-45': {
    en: 'Protect your next prayer time — it guards your character for the hours ahead.',
    ur: 'اگلی نماز کے وقت کی حفاظت کریں، یہ پورے دن کے اخلاق کو سنوارتی ہے۔',
  },
  '39-53': {
    en: 'Missed a prayer or habit? Never despair — make sincere Tawbah and start the next one fresh.',
    ur: 'اگر کوئی نماز یا نیکی چھوٹ جائے تو مایوس نہ ہوں؛ توبہ کریں اور نئے جذبے سے آگے بڑھیں۔',
  },
  '2-286': {
    en: 'Start with a small daily habit you can realistically keep every day.',
    ur: 'ایسی چھوٹی نیکی سے آغاز کریں جسے آپ روزانہ آسانی سے نبھا سکیں۔',
  },
  '65-3': {
    en: 'Put in your honest effort today and hand the outcome over to Allah.',
    ur: 'اپنی پوری کوشش کریں اور نتیجہ اللہ کے سپرد کر دیں۔',
  },
  '14-7': {
    en: 'Name one blessing you often overlook and say Alhamdulillah for it right now.',
    ur: 'آج کسی ایسی نعمت کو یاد کریں جس پر کم دھیان جاتا ہے اور اس پر الحمد للہ کہیں۔',
  },
  '3-139': {
    en: 'Focus on your own steady steps in faith rather than comparing yourself to others.',
    ur: 'دوسروں سے موازنہ کرنے کے بجائے اپنے ایمانی قدم مضبوط رکھیں۔',
  },
  '99-7': {
    en: 'Never belittle a smile, a kind text, or a single sincere tasbeeh.',
    ur: 'مسکراہٹ، اچھی بات یا ایک سچی تسبیح کو بھی ہرگز چھوٹا نہ سمجھیں۔',
  },
  '2-45': {
    en: 'When a day feels heavy, treat your next Salah as a moment of rest and support.',
    ur: 'جب دن بوجھل لگے تو اگلی نماز کو سکون اور مدد مانگنے کا موقع سمجھیں۔',
  },
};

export const ROTATING_MOTIVATION_ITEMS: RotatingMotivationItem[] = [
  ...DYNAMIC_QURAN_VERSES.map((v) => ({
    id: `q-${v.id}`,
    kind: 'quran' as const,
    theme: { en: v.themeEn, ur: v.themeUr },
    arabic: v.arabic,
    translation: { en: v.translationEn, ur: v.translationUr },
    takeaway: QURAN_TAKEAWAYS[v.id] ?? {
      en: 'Reflect gently on this ayah and carry its message into your next action.',
      ur: 'اس آیت پر غور کریں اور اس کے پیغام کو اپنے اگلے عمل میں شامل کریں۔',
    },
    sourceLabel: `Quran · ${v.surahNameEn} ${v.ayahRef}`,
  })),
  {
    id: 'h-consistency',
    kind: 'hadith',
    theme: { en: 'Consistency Over Perfection', ur: 'استقامت کی فضیلت' },
    arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    translation: {
      en: 'The most beloved deeds to Allah are those done consistently, even if they are small.',
      ur: 'اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشہ کیا جائے، خواہ وہ تھوڑا ہی ہو۔',
    },
    takeaway: {
      en: 'Keep one achievable Sunnah daily before piling on ten at once.',
      ur: 'دس نئے اعمال ایک ساتھ شروع کرنے کے بجائے ایک آسان سنت روزانہ پابندی سے نبھائیں۔',
    },
    sourceLabel: 'Sahih al-Bukhari 6465 · Sahih',
  },
  {
    id: 'h-fajr-sunnah',
    kind: 'hadith',
    theme: { en: 'Value of Dawn Worship', ur: 'فجر کی دو سنتیں' },
    arabic: 'رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
    translation: {
      en: 'The two Rak‘ahs before Fajr are better than this world and all that it contains.',
      ur: 'فجر کی دو سنت رکعتیں دنیا اور جو کچھ اس میں ہے اس سے بہتر ہیں۔',
    },
    takeaway: {
      en: 'Even two calm minutes for Fajr Sunnah transform the start of your morning.',
      ur: 'فجر سے پہلے کی صرف دو مختصر رکعتیں پورے دن کی برکت کا سبب ہیں۔',
    },
    sourceLabel: 'Sahih Muslim 725a · Sahih',
  },
  {
    id: 'h-quran-best',
    kind: 'hadith',
    theme: { en: 'A Living Relationship with the Quran', ur: 'قرآن سے تعلق' },
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    translation: {
      en: 'The best among you are those who learn the Quran and teach it.',
      ur: 'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔',
    },
    takeaway: {
      en: 'Read even 3–5 verses with meaning today and share one lesson with family.',
      ur: 'آج صرف ۳ تا ۵ آیات ترجمے کے ساتھ پڑھیں اور گھر والوں سے ایک بات شیئر کریں۔',
    },
    sourceLabel: 'Sahih al-Bukhari 5027 · Sahih',
  },
  {
    id: 'h-repentance',
    kind: 'hadith',
    tone: 'encouragement',
    theme: { en: 'Repentance & New Beginnings', ur: 'توبہ اور نئی شروعات' },
    arabic: 'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ',
    translation: {
      en: 'Allah is more pleased with the repentance of His servant when he turns back to Him than one who finds his lost mount in the desert.',
      ur: 'جب بندہ اللہ کی طرف توبہ کرتا ہے تو اللہ اس سے بے حد خوش ہوتا ہے۔',
    },
    takeaway: {
      en: 'Never let past lapses stop you from praying the very next prayer with a sincere heart.',
      ur: 'ماضی کی کمیوں کو اپنی اگلی نماز کی راہ میں رکاوٹ نہ بننے دیں؛ سچی توبہ کر کے آج سے آغاز کریں۔',
    },
    sourceLabel: 'Sahih Muslim 2747 · Sahih',
  },
  {
    id: 'h-patience-gratitude',
    kind: 'hadith',
    tone: 'reflection',
    theme: { en: 'Patience & Gratitude', ur: 'صبر اور شکر' },
    arabic: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ... إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ... وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ',
    translation: {
      en: 'Wondrous is the affair of the believer, for every affair of his is good: if ease comes, he gives thanks; if hardship comes, he is patient.',
      ur: 'مؤمن کا معاملہ عجیب ہے کہ اس کے ہر حال میں خیر ہے: خوشی ملے تو شکر کرے اور تکلیف آئے تو صبر کرے۔',
    },
    takeaway: {
      en: 'Name one blessing you are grateful for today and ask Allah for steadiness in difficulty.',
      ur: 'آج کسی ایک نعمت پر دل سے شکر ادا کریں اور مشکل میں صبر کی دعا کریں۔',
    },
    sourceLabel: 'Sahih Muslim 2999 · Sahih',
  },
  {
    id: 'h-charity-honor',
    kind: 'hadith',
    tone: 'encouragement',
    theme: { en: 'Good Deeds & Charity', ur: 'صدقہ اور درگزر' },
    arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا',
    translation: {
      en: 'Charity does not decrease wealth, and Allah only increases a servant in honor when he forgives.',
      ur: 'صدقہ مال کو کم نہیں کرتا اور معاف کرنے سے اللہ بندے کی عزت ہی بڑھاتا ہے۔',
    },
    takeaway: {
      en: 'Give even a small kindness today and let go of one minor frustration for Allah’s sake.',
      ur: 'آج کوئی چھوٹی سی نیکی یا صدقہ کریں اور اللہ کی رضا کے لیے کسی کو معاف کر دیں۔',
    },
    sourceLabel: 'Sahih Muslim 2588 · Sahih',
  },
  {
    id: 'h-salah-river',
    kind: 'hadith',
    tone: 'encouragement',
    theme: { en: 'Five Daily Prayers', ur: 'پانچ نمازوں کی مثال' },
    arabic: 'أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا',
    translation: {
      en: '“If there were a river at the door of one of you in which he bathed five times a day, would any dirt remain on him?” That is the likeness of the five daily prayers by which Allah erases sins.',
      ur: 'اگر تم میں سے کسی کے دروازے پر نہر ہو اور وہ دن میں پانچ بار غسل کرے تو کیا اس پر کوئی میل باقی رہے گا؟ یہی مثال پانچ نمازوں کی ہے۔',
    },
    takeaway: {
      en: 'Treat every Salah as a fresh spiritual wash during a busy day.',
      ur: 'ہر نماز کو مصروف دن میں روحانی پاکیزگی اور سکون کا ذریعہ سمجھیں۔',
    },
    sourceLabel: 'Sahih al-Bukhari 528 · Sahih',
  },
  {
    id: 'h-salah-warning',
    kind: 'hadith',
    tone: 'warning',
    theme: { en: 'Guarding Salah (Gentle Warning)', ur: 'نماز کی اہمیت اور تنبیہ' },
    arabic: 'إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ',
    translation: {
      en: 'Indeed, between a person and shirk and kufr is abandoning the prayer.',
      ur: 'بے شک بندے اور شرک و کفر کے درمیان فرق نماز چھوڑنا ہے۔',
    },
    takeaway: {
      en: 'Scholars note the gravity of deliberately neglecting Salah while reminding us that Allah’s door of repentance remains open whenever we return sincerely.',
      ur: 'علماء نماز چھوڑنے کی سنگینی واضح کرتے ہیں، اور ساتھ ہی یہ یاد دلاتے ہیں کہ سچی توبہ کا دروازہ ہمیشہ کھلا ہے۔',
    },
    sourceLabel: 'Sahih Muslim 82a · Sahih',
  },
  {
    id: 'h-accountability',
    kind: 'hadith',
    tone: 'reflection',
    theme: { en: 'Daily Self-Accountability', ur: 'روزانہ محاسبۂ نفس' },
    arabic: ACCOUNTABILITY_HADITH.arabic,
    translation: {
      en: ACCOUNTABILITY_HADITH.translationEn,
      ur: ACCOUNTABILITY_HADITH.translationUr,
    },
    takeaway: {
      en: 'Use this dashboard to reflect gently and prepare honestly for tomorrow.',
      ur: 'اپنے دن کے اعمال کا نرمی سے جائزہ لیں اور کل کی تیاری کریں۔',
    },
    sourceLabel: `${ACCOUNTABILITY_HADITH.source} (${ACCOUNTABILITY_HADITH.reference})`,
    gradingNote: {
      en: ACCOUNTABILITY_HADITH.gradingEn,
      ur: ACCOUNTABILITY_HADITH.gradingUr,
    },
  },
];

export const ACTIVITY_GUIDES: Record<string, ActivityGuide> = {
  // === FARAA'ID (5 Daily Prayers) ===
  fajr: {
    id: 'fajr',
    whatIsThis: {
      en: 'Fajr is the first obligatory prayer of the day, prayed between true dawn and sunrise.',
      ur: 'فجر دن کی پہلی فرض نماز ہے جو صبح صادق سے طلوعِ آفتاب تک ادا کی جاتی ہے۔',
    },
    whyImportant: {
      en: 'It places your day under Allah’s protection and anchors your heart before worldly routines begin.',
      ur: 'یہ آپ کے دن کا آغاز اللہ کی حفاظت اور یاد کے ساتھ کراتی ہے۔',
    },
    howToPerform: {
      en: 'Make wudu, pray 2 Sunnah Rak‘ahs (strongly emphasized), then pray 2 obligatory (Farz) Rak‘ahs reciting Al-Fatiha and a portion of Quran aloud in congregation or softly/aloud alone.',
      ur: 'وضو کر کے ۲ رکعت سنتِ مؤکدہ ادا کریں، پھر ۲ رکعت فرض نماز ادا کریں (امام کے لیے اور تنہا پڑھنے والے کے لیے بھی جہر جائز ہے)۔',
    },
    classification: 'fard',
    classificationLabel: CLASSIFICATION_LABELS.fard,
    reference: 'Sahih al-Bukhari 574 · Quran 17:78',
    grading: 'Sahih / Quran',
    benefits: {
      en: 'The Prophet ﷺ promised Paradise to whoever guards Fajr and Asr consistently.',
      ur: 'فجر اور عصر کی پابندی کرنے والے کے لیے جنت کی بشارت دی گئی ہے۔',
    },
  },
  dhuhr: {
    id: 'dhuhr',
    whatIsThis: {
      en: 'Dhuhr is the obligatory midday prayer after the sun passes its zenith (replaced by Jumu‘ah on Fridays).',
      ur: 'ظہر دوپہر کی فرض نماز ہے جو زوالِ آفتاب کے بعد ادا کی جاتی ہے (جمعہ کے دن اس کی جگہ نمازِ جمعہ ہوتی ہے)۔',
    },
    whyImportant: {
      en: 'It pauses the busiest part of your day so your work never replaces remembrance of Allah.',
      ur: 'یہ دن کے مصروف ترین وقت میں دل کو دوبارہ اللہ سے جوڑتی ہے۔',
    },
    howToPerform: {
      en: 'Pray 4 Rak‘ahs Farz silently (on Fridays, pray 2 Rak‘ahs Farz of Jumu‘ah in congregation with the Khutbah). You may add 4 Sunnah before and 2 after.',
      ur: '۴ رکعت فرض خاموشی سے ادا کریں (جمعہ کے دن خطبے کے بعد باجماعت ۲ فرض جمعہ ادا کریں)۔ اس سے پہلے ۴ اور بعد میں ۲ سننِ مؤکدہ ہیں۔',
    },
    classification: 'fard',
    classificationLabel: CLASSIFICATION_LABELS.fard,
    reference: 'Sahih Muslim 233c · Quran 62:9 (Jumu‘ah)',
    grading: 'Sahih / Quran',
    benefits: {
      en: 'The five daily prayers erase minor sins committed between them when major sins are avoided.',
      ur: 'پانچوں نمازیں اپنے درمیان ہونے والے صغیرہ گناہوں کا کفارہ بنتی ہیں۔',
    },
  },
  asr: {
    id: 'asr',
    whatIsThis: {
      en: 'Asr is the obligatory late-afternoon prayer before the sun turns pale and sets.',
      ur: 'عصر سہ پہر کی فرض نماز ہے جو سورج زرد ہونے اور غروب ہونے سے پہلے ادا کی جاتی ہے۔',
    },
    whyImportant: {
      en: 'Often referred to in tafsir as the middle prayer, guarding Asr protects focus and steadiness.',
      ur: 'کئی مفسرین کے نزدیک یہی نمازِ وسطیٰ ہے، جس کی حفاظت پر خاص تاکید ہے۔',
    },
    howToPerform: {
      en: 'Pray 4 Rak‘ahs Farz silently. Optionally, you may pray 4 recommended Sunnah Rak‘ahs beforehand.',
      ur: '۴ رکعت فرض خاموشی سے ادا کریں۔ قبل ازیں ۴ رکعت مستحب نماز پڑھنا بھی باعثِ رحمت ہے۔',
    },
    classification: 'fard',
    classificationLabel: CLASSIFICATION_LABELS.fard,
    reference: 'Sahih al-Bukhari 574 · Quran 2:238',
    grading: 'Sahih / Quran',
    benefits: {
      en: 'Fajr and Asr are praised together as al-Bardayn (the two cool prayers) leading to Paradise.',
      ur: 'فجر اور عصر کو بردین کہا گیا ہے جن کی پابندی پر جنت کی بشارت ہے۔',
    },
  },
  maghrib: {
    id: 'maghrib',
    whatIsThis: {
      en: 'Maghrib is the obligatory sunset prayer offered right after the sun sets.',
      ur: 'مغرب غروبِ آفتاب کے فوراً بعد ادا کی جانے والی فرض نماز ہے۔',
    },
    whyImportant: {
      en: 'Its window is shorter, teaching promptness and gratitude as day turns to night.',
      ur: 'اس کا وقت نسبتاً مختصر ہے اور یہ دن کے اختتام پر شکرگزاری سکھاتی ہے۔',
    },
    howToPerform: {
      en: 'Pray 3 Rak‘ahs Farz (first 2 recited aloud, 3rd silently), followed by 2 Sunnah Mu’akkadah Rak‘ahs.',
      ur: '۳ رکعت فرض (پہلی دو جہری اور تیسری سری) ادا کریں، پھر ۲ رکعت سنتِ مؤکدہ پڑھیں۔',
    },
    classification: 'fard',
    classificationLabel: CLASSIFICATION_LABELS.fard,
    reference: 'Quran 2:238 · Sahih Muslim 728a',
    grading: 'Quran / Sahih',
    benefits: {
      en: 'Pair Maghrib with Evening Azkar for nightly calm and protection.',
      ur: 'مغرب کے بعد شام کے اذکار پڑھنا دل کے سکون اور حفاظت کا ذریعہ ہے۔',
    },
  },
  isha: {
    id: 'isha',
    whatIsThis: {
      en: 'Isha is the obligatory night prayer beginning after twilight fades.',
      ur: 'عشاء رات کی فرض نماز ہے جو شفق ختم ہونے کے بعد شروع ہوتی ہے۔',
    },
    whyImportant: {
      en: 'It seals your daytime deeds in peace and prepares the soul for restful sleep.',
      ur: 'یہ آپ کے دن بھر کے اعمال کا بہترین اختتام اور پرسکون نیند کا ذریعہ ہے۔',
    },
    howToPerform: {
      en: 'Pray 4 Rak‘ahs Farz (first 2 aloud, last 2 silently), then 2 Sunnah Mu’akkadah Rak‘ahs, and end your night prayers with Witr.',
      ur: '۴ رکعت فرض ادا کریں، پھر ۲ رکعت سنتِ مؤکدہ پڑھیں، اور رات کی نماز کا اختتام وتر پر کریں۔',
    },
    classification: 'fard',
    classificationLabel: CLASSIFICATION_LABELS.fard,
    reference: 'Sahih al-Bukhari 6465 · Sahih Muslim 728a',
    grading: 'Sahih',
    benefits: {
      en: 'Consistent night prayer and remembrance build inner resilience.',
      ur: 'رات کی نماز اور اذکار دل میں استقامت پیدا کرتے ہیں۔',
    },
  },

  // === SUNNAH MU'AKKADAH (12 Rawatib) ===
  rawatib_fajr_before: {
    id: 'rawatib_fajr_before',
    whatIsThis: {
      en: 'Two brief emphasized Sunnah Rak‘ahs prayed before the Fajr obligation.',
      ur: 'فرض فجر سے پہلے ادا کی جانے والی ۲ مختصر سنتِ مؤکدہ رکعتیں۔',
    },
    whyImportant: {
      en: 'The Prophet ﷺ maintained these consistently even while traveling.',
      ur: 'نبی کریم ﷺ سفر میں بھی ان ۲ سنتوں کا خاص اہتمام فرماتے تھے۔',
    },
    howToPerform: {
      en: 'Offer 2 Rak‘ahs after dawn enters and before Farz Fajr, keeping recitation concise (often Surah Al-Kafirun and Al-Ikhlas).',
      ur: 'صبح صادق کے بعد اور فرض سے پہلے ۲ مختصر رکعت پڑھیں (اکثر سورۃ الکافرون اور الاخلاص پڑھنا مسنون ہے)۔',
    },
    classification: 'sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah_muakkadah,
    reference: 'Sahih Muslim 725a · Sahih Muslim 728a',
    grading: 'Sahih',
    benefits: {
      en: 'Described by the Prophet ﷺ as better than this world and all it contains.',
      ur: 'دنیا اور جو کچھ اس میں ہے اس سے بہتر قرار دی گئی ہیں۔',
    },
  },
  rawatib_dhuhr_before: {
    id: 'rawatib_dhuhr_before',
    whatIsThis: {
      en: 'Four emphasized Sunnah Rak‘ahs before the Dhuhr obligation.',
      ur: 'فرض ظہر سے پہلے ادا کی جانے والی ۴ سنتِ مؤکدہ رکعتیں۔',
    },
    whyImportant: {
      en: 'Part of the 12 daily Sunnah Rawatib regularly practiced by the Prophet ﷺ.',
      ur: 'روزانہ کی ۱۲ سننِ مؤکدہ (رواتب) کا اہم حصہ۔',
    },
    howToPerform: {
      en: 'Pray as 4 Rak‘ahs with one Salam (Hanafi practice) or two sets of 2 Rak‘ahs (Shafi‘i/Hanbali practice). Both are recognized.',
      ur: 'احناف کے نزدیک ایک سلام سے ۴ رکعت، اور شافعی و حنبلی طریقے میں دو دو کر کے (۲+۲) پڑھی جاتی ہیں۔',
    },
    classification: 'sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah_muakkadah,
    reference: 'Sahih Muslim 728a · Jami‘ at-Tirmidhi 415',
    grading: 'Sahih',
    benefits: {
      en: 'Completing all 12 daily Rawatib carries the promise of a house built in Paradise.',
      ur: 'روزانہ ۱۲ سننِ مؤکدہ مکمل کرنے پر جنت میں گھر کی بشارت ہے۔',
    },
  },
  rawatib_dhuhr_after: {
    id: 'rawatib_dhuhr_after',
    whatIsThis: {
      en: 'Two emphasized Sunnah Rak‘ahs after the Dhuhr obligation.',
      ur: 'فرض ظہر کے بعد ادا کی جانے والی ۲ سنتِ مؤکدہ رکعتیں۔',
    },
    whyImportant: {
      en: 'Completes the Sunnah sequence framing midday prayer.',
      ur: 'ظہر کی فرض نماز کے بعد کی مسنون تکمیل ہے۔',
    },
    howToPerform: {
      en: 'Pray 2 quiet Rak‘ahs after completing Farz Dhuhr and brief remembrance.',
      ur: 'ظہر کے فرض مکمل ہونے کے بعد ۲ رکعت سنت سکون سے پڑھیں۔',
    },
    classification: 'sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah_muakkadah,
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
  },
  rawatib_maghrib_after: {
    id: 'rawatib_maghrib_after',
    whatIsThis: {
      en: 'Two emphasized Sunnah Rak‘ahs prayed after Maghrib Farz.',
      ur: 'فرض مغرب کے بعد ادا کی جانے والی ۲ سنتِ مؤکدہ رکعتیں۔',
    },
    whyImportant: {
      en: 'Part of the 12 daily Rawatib that bring lasting sweetness to regular worship.',
      ur: 'روزانہ کی ۱۲ سننِ مؤکدہ میں شامل باعثِ برکت نماز۔',
    },
    howToPerform: {
      en: 'Pray 2 Rak‘ahs silently right after completing Maghrib Farz.',
      ur: 'مغرب کے فرض کے فوراً بعد ۲ رکعت سنت خاموشی سے پڑھیں۔',
    },
    classification: 'sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah_muakkadah,
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
  },
  rawatib_isha_after: {
    id: 'rawatib_isha_after',
    whatIsThis: {
      en: 'Two emphasized Sunnah Rak‘ahs prayed after Isha Farz.',
      ur: 'فرض عشاء کے بعد ادا کی جانے والی ۲ سنتِ مؤکدہ رکعتیں۔',
    },
    whyImportant: {
      en: 'Final pair of the 12 regular Sunnah Rawatib before Witr.',
      ur: 'وتر سے پہلے ۱۲ سننِ مؤکدہ کی آخری ۲ رکعتیں۔',
    },
    howToPerform: {
      en: 'Offer 2 quiet Rak‘ahs after completing Isha Farz.',
      ur: 'عشاء کے فرض کے بعد ۲ رکعت سنت ادا کریں۔',
    },
    classification: 'sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah_muakkadah,
    reference: 'Sahih Muslim 728a · Sunan an-Nasa’i 1805',
    grading: 'Sahih',
  },

  // === WITR ===
  nafl_witr: {
    id: 'nafl_witr',
    whatIsThis: {
      en: 'An odd-numbered night prayer that concludes your daily prayers between Isha and Fajr.',
      ur: 'عشاء اور فجر کے درمیان پڑھی جانے والی طاق رکعات کی نماز جو رات کی نمازوں کا اختتام ہے۔',
    },
    whyImportant: {
      en: 'Highly emphasized across all classical schools: classified as Wajib in the Hanafi school and Sunnah Mu’akkadah in the Shafi‘i, Maliki, and Hanbali schools.',
      ur: 'فقہ حنفی میں واجب اور شافعی، مالکی و حنبلی مذاہب میں سنتِ مؤکدہ ہے۔',
    },
    howToPerform: {
      en: 'Pray an odd count (1, 3, 5, 7, or 9) according to your school and practice — either right after Isha or later after Tahajjud if you wake reliably.',
      ur: 'اپنے مسلک اور معمول کے مطابق طاق تعداد (۱، ۳، ۵، ۷، یا ۹) عشاء کے بعد یا اگر بیدار ہونے کا یقین ہو تو تہجد کے بعد ادا کریں۔',
    },
    classification: 'wajib_or_sunnah_muakkadah',
    classificationLabel: CLASSIFICATION_LABELS.wajib_or_sunnah_muakkadah,
    reference: 'Sahih al-Bukhari 990 · Sahih Muslim 752',
    grading: 'Sahih',
    benefits: {
      en: 'Seals the night prayer with humility and personal dua (Qunut).',
      ur: 'عاجزی اور دعا کے ساتھ رات کی عبادت کا حسین اختتام۔',
    },
  },

  // === TAHAJJUD & NAWAFIL ===
  nafl_tahajjud: {
    id: 'nafl_tahajjud',
    whatIsThis: {
      en: 'Voluntary night prayer (Qiyam-ul-Layl), most virtuous in the last third of the night before Fajr.',
      ur: 'رات کی نفلی عبادت (قیام اللیل) جو فجر سے پہلے رات کے آخری تہائی حصے میں سب سے زیادہ فضیلت رکھتی ہے۔',
    },
    whyImportant: {
      en: 'A quiet, deeply personal time for sincere dua, reflection, and closeness to Allah.',
      ur: 'خاموش اور پُرسکون وقت میں دعا، توبہ اور اللہ کے قرب کا خاص موقع۔',
    },
    howToPerform: {
      en: 'Pray in sets of 2 Rak‘ahs (2+2+…) with no rigid upper limit. Start small (even 2 Rak‘ahs) and finish with Witr if not prayed earlier. (Shared with Sunnah so it is never double-counted.)',
      ur: 'دو دو رکعت کر کے ادا کریں (۲ یا زیادہ)؛ کوئی سخت حد مقرر نہیں۔ اگر وتر نہیں پڑھے تو آخر میں وتر ادا کر لیں۔ (دہرے شمار سے بچنے کے لیے ایک ہی ٹریکنگ استعمال ہوتی ہے۔)',
    },
    classification: 'nafl',
    classificationLabel: CLASSIFICATION_LABELS.nafl,
    reference: 'Sahih al-Bukhari 990 · Sahih Muslim 1163',
    grading: 'Sahih',
    benefits: {
      en: 'Best voluntary prayer after the five obligatory prayers (Sahih Muslim 1163).',
      ur: 'فرض نمازوں کے بعد سب سے افضل نماز رات کی نماز ہے (صحیح مسلم 1163)۔',
    },
  },
  nafl_duha: {
    id: 'nafl_duha',
    whatIsThis: {
      en: 'Voluntary mid-morning prayer (Chasht / Salat al-Duha) offered from ~15 minutes after sunrise until shortly before Dhuhr.',
      ur: 'طلوعِ آفتاب کے تقریباً ۱۵ منٹ بعد سے زوال سے کچھ پہلے تک پڑھی جانے والی نمازِ چاشت۔',
    },
    whyImportant: {
      en: 'The Prophet ﷺ taught that 2 Rak‘ahs of Duha suffice for the daily charity due upon the body’s 360 joints.',
      ur: 'صحیح مسلم 720 کے مطابق چاشت کی دو رکعتیں جسم کے تمام ۳۶۰ جوڑوں کے صدقے کی طرف سے کافی ہیں۔',
    },
    howToPerform: {
      en: 'Pray 2, 4, 6, or 8 Rak‘ahs in sets of two with calm recitation. (Synced with Daily Sadaqah: 360 Joints — never counted twice.)',
      ur: 'دو دو رکعت کر کے ۲، ۴، ۶ یا ۸ رکعت ادا کریں۔ (۳۶۰ جوڑوں کے صدقہ کارڈ کے ساتھ منسلک تاکہ دوہرا شمار نہ ہو۔)',
    },
    classification: 'nafl',
    classificationLabel: CLASSIFICATION_LABELS.nafl,
    reference: 'Sahih Muslim 720',
    grading: 'Sahih',
    benefits: {
      en: 'Fulfils daily gratitude for your health and movement in just a few minutes.',
      ur: 'چند منٹوں میں صحت اور روزمرہ نعمتوں کا شکر ادا کرنے کا بہترین ذریعہ۔',
    },
  },
  nafl_ishraq: {
    id: 'nafl_ishraq',
    whatIsThis: {
      en: 'Two (or four) voluntary Rak‘ahs prayed shortly after sunrise (~15–20 minutes after sunrise).',
      ur: 'طلوعِ آفتاب کے تقریباً ۱۵ تا ۲۰ منٹ بعد پڑھی جانے والی ۲ یا ۴ نفلی رکعتیں۔',
    },
    whyImportant: {
      en: 'Marks a peaceful early-morning pause for remembrance and gratitude.',
      ur: 'صبح کے وقت ذکر اور شکرگزاری کا پُرسکون وقفہ ہے۔',
    },
    howToPerform: {
      en: 'After sunrise has risen above the forbidden time, pray 2 Rak‘ahs (many scholars classify Ishraq as the start of Duha time).',
      ur: 'مکروہ وقت گزرنے کے بعد ۲ رکعت نفل ادا کریں (کئی علماء اسے چاشت کا ابتدائی وقت قرار دیتے ہیں)۔',
    },
    classification: 'nafl',
    classificationLabel: CLASSIFICATION_LABELS.nafl,
    reference: 'Jami‘ at-Tirmidhi 586 (grading differs among scholars)',
    grading: 'Hasan Gharib (disputed)',
  },
  nafl_awwabin: {
    id: 'nafl_awwabin',
    whatIsThis: {
      en: 'Voluntary prayers offered between Maghrib and Isha for extra closeness to Allah.',
      ur: 'مغرب اور عشاء کے درمیان پڑھی جانے والی نفلی نمازیں۔',
    },
    whyImportant: {
      en: 'Keeps the evening spiritually anchored without imposing any obligation.',
      ur: 'شام کے وقت کو نیکی اور ذکر سے آباد رکھتی ہیں؛ یہ فرض نہیں۔',
    },
    howToPerform: {
      en: 'Pray 2, 4, or 6 voluntary Rak‘ahs after Maghrib Sunnah. Note: specific reward narrations for exactly 6 Rak‘ahs are graded weak by many scholars.',
      ur: 'مغرب کی سنتوں کے بعد ۲، ۴ یا ۶ رکعت نفل پڑھیں۔ (۶ رکعت کے مخصوص ثواب والی روایت کئی محدثین کے نزدیک ضعیف ہے)۔',
    },
    classification: 'nafl',
    classificationLabel: CLASSIFICATION_LABELS.nafl,
    reference: 'General voluntary Nafl (Sahih Muslim 728 context)',
    grading: 'Nafl (general)',
  },
  sunnah_asr_before: {
    id: 'sunnah_asr_before',
    whatIsThis: {
      en: 'Four (or two) recommended voluntary Rak‘ahs before the obligatory Asr prayer.',
      ur: 'فرض عصر سے پہلے ۴ (یا ۲) مستحب نفلی رکعتیں۔',
    },
    whyImportant: {
      en: 'Not among the 12 Rawatib Mu’akkadah, yet authentically encouraged as a source of Allah’s mercy.',
      ur: '۱۲ سننِ مؤکدہ سے الگ، مگر باعثِ رحمت مستحب عمل ہے۔',
    },
    howToPerform: {
      en: 'Pray 4 Rak‘ahs (2+2 or 4 together) or 2 Rak‘ahs before Asr Farz whenever time allows.',
      ur: 'وقت میسر ہو تو فرض عصر سے پہلے ۴ یا ۲ رکعت ادا کریں۔',
    },
    classification: 'sunnah',
    classificationLabel: CLASSIFICATION_LABELS.sunnah,
    reference: 'Jami‘ at-Tirmidhi 430',
    grading: 'Hasan',
    benefits: {
      en: 'The Prophet ﷺ made du‘a: “May Allah have mercy upon a person who prays four Rak‘ahs before Asr.”',
      ur: 'نبی ﷺ نے فرمایا: اللہ اس شخص پر رحم فرمائے جو عصر سے پہلے چار رکعتیں پڑھے۔',
    },
  },
};

/** 8 Everyday Sunnah routine categories mapped directly to EXISTING verified Azkar & Good Deeds IDs */
export const SUNNAH_ROUTINE_GROUPS: DailyRoutineGroup[] = [
  {
    id: 'sr_waking',
    title: { en: 'Waking Up', ur: 'جاگنے کی سنتیں' },
    subtitle: { en: 'Begin the morning with gratitude & remembrance', ur: 'شکر اور دعا کے ساتھ بیداری' },
    icon: 'ri-sun-foggy-line',
    azkarIds: ['wu_main', 'wu_health'],
    duasLinkLabel: { en: 'More Waking Duas', ur: 'جاگنے کی مزید دعائیں' },
  },
  {
    id: 'sr_morning',
    title: { en: 'Morning Routine', ur: 'صبح کا مسنون معمول' },
    subtitle: { en: 'Protection & serenity after Fajr', ur: 'فجر کے بعد صبح کے اذکار' },
    icon: 'ri-sun-line',
    azkarIds: ['m_ayat_kursi', 'm_quls', 'm_bismillah_protection', 'm_sayyid_istighfar', 'm_asbahna'],
  },
  {
    id: 'sr_eating',
    title: { en: 'Eating & Drinking', ur: 'کھانے پینے کی سنتیں' },
    subtitle: { en: 'Begin with Bismillah & end with thanks', ur: 'بسم اللہ سے آغاز اور حمد پر اختتام' },
    icon: 'ri-restaurant-line',
    azkarIds: ['dd_before_eating', 'dd_after_eating'],
  },
  {
    id: 'sr_leaving_home',
    title: { en: 'Leaving Home', ur: 'گھر سے نکلنے کی دعا' },
    subtitle: { en: 'Place your day in Allah’s trust', ur: 'توکل اور حفاظت کی دعا' },
    icon: 'ri-door-open-line',
    azkarIds: ['dd_leaving_home'],
  },
  {
    id: 'sr_mosque',
    title: { en: 'Entering & Leaving the Mosque', ur: 'مسجد میں آمد و رفت' },
    subtitle: { en: 'Peaceful Prophetic duas at the masjid door', ur: 'مسجد میں داخلے اور نکلنے کی دعائیں' },
    icon: 'ri-building-2-line',
    azkarIds: ['dd_entering_masjid', 'dd_leaving_masjid'],
  },
  {
    id: 'sr_interactions',
    title: { en: 'Daily Interactions', ur: 'روزمرہ اخلاق و معاملات' },
    subtitle: { en: 'Kind speech, parents, family & neighbors', ur: 'نرم گفتاری، والدین اور حسنِ سلوک' },
    icon: 'ri-chat-smile-2-line',
    azkarIds: [],
    deedIds: ['gd_speak_kindly', 'gd_parents', 'gd_family_ties', 'gd_neighbours'],
  },
  {
    id: 'sr_evening',
    title: { en: 'Evening Routine', ur: 'شام کا مسنون معمول' },
    subtitle: { en: 'Evening protection after Asr or Maghrib', ur: 'عصر یا مغرب کے بعد کے اذکار' },
    icon: 'ri-haze-2-line',
    azkarIds: ['e_ayat_kursi', 'e_quls', 'e_bismillah_protection', 'e_amsayna', 'e_kalimat_tammat'],
  },
  {
    id: 'sr_sleeping',
    title: { en: 'Sleeping', ur: 'سونے کی سنتیں' },
    subtitle: { en: 'End your night with calm Prophetic adhkar', ur: 'رات سونے سے پہلے کے اذکار' },
    icon: 'ri-moon-line',
    azkarIds: ['bs_dua', 'bs_ayat_kursi', 'bs_tasbih_fatimi_s', 'bs_tasbih_fatimi_h', 'bs_tasbih_fatimi_k'],
  },
  {
    id: 'sr_cleanliness',
    title: { en: 'Cleanliness & Purity (Taharah)', ur: 'پاکیزگی اور طہارت' },
    subtitle: { en: 'Wudu, Siwak & cleanliness before worship', ur: 'وضو، مسواک اور عبادت سے پہلے طہارت' },
    icon: 'ri-drop-line',
    azkarIds: [],
    duasLinkLabel: { en: 'Wudu & Purity Duas', ur: 'وضو و طہارت کی دعائیں' },
  },
];

export const CLEANLINESS_SUNNAH_TIPS: Array<{
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  reference: string;
}> = [
  {
    id: 'cl_purity',
    title: { en: 'Cleanliness is half of faith', ur: 'پاکیزگی نصف ایمان ہے' },
    detail: {
      en: 'Maintain physical and spiritual purity through proper wudu, clean clothing, and care for personal hygiene.',
      ur: 'وضو، صاف لباس اور جسمانی طہارت کا اہتمام ایمان کا حسن اور عبادت کی بنیاد ہے۔',
    },
    reference: 'Sahih Muslim 223 · Sahih',
  },
  {
    id: 'cl_siwak',
    title: { en: 'Using the Siwak (Miswak)', ur: 'مسواک کی سنت' },
    detail: {
      en: '“Had I not feared hardship for my Ummah, I would have ordered them to use the Siwak for every prayer.”',
      ur: 'اگر مجھے اپنی امت پر مشقت کا ڈر نہ ہوتا تو میں انہیں ہر نماز کے ساتھ مسواک کا حکم دیتا۔',
    },
    reference: 'Sahih al-Bukhari 887 · Sahih',
  },
  {
    id: 'cl_friday_ghusl',
    title: { en: 'Ghusl & Neatness for Jumu‘ah', ur: 'جمعہ کے دن غسل اور صفائی' },
    detail: {
      en: 'Taking a bath, wearing clean garments, and arriving early are established Prophetic Sunnahs on Friday.',
      ur: 'جمعہ کے دن غسل کرنا، صاف لباس پہننا اور وقت سے پہلے مسجد جانا مسنون عمل ہے۔',
    },
    reference: 'Sahih al-Bukhari 877 · Sahih Muslim 844',
  },
];

export const CONDITIONAL_OBLIGATIONS: ConditionalObligationItem[] = [
  {
    id: 'cond_zakat',
    icon: 'ri-hand-coin-line',
    title: { en: 'Zakat (Annual Obligatory Charity)', ur: 'زکوٰۃ (شرائط پورا ہونے پر فرض)' },
    conditionNote: {
      en: 'Conditional: Applies only when eligible wealth meets Nisab for a full lunar year (Hawl).',
      ur: 'مشروط: صرف اسی وقت فرض جب نصاب کے برابر مال پر پورا قمری سال گزر جائے۔',
    },
    description: {
      en: 'One of the five pillars of Islam when wealth conditions apply. Mark only if you are fulfilling or reviewing your Zakat responsibility.',
      ur: 'مال و نصاب کی شرائط پوری ہونے پر اسلام کا بنیادی رکن۔ غیر مشروط روزانہ ٹریکنگ میں زبردستی شامل نہیں ہے۔',
    },
    reference: 'Quran 2:43 · 9:60',
  },
  {
    id: 'cond_ramadan_fast',
    icon: 'ri-moon-clear-line',
    title: { en: 'Ramadan Fasting', ur: 'رمضان کے روزے (رمضان میں فرض)' },
    conditionNote: {
      en: 'Conditional: Obligatory only during Ramadan for able adults (exemptions exist for illness, travel, etc.).',
      ur: 'مشروط: صرف ماہِ رمضان میں صاحبِ استطاعت بالغ افراد پر فرض (بیماری یا سفر وغیرہ میں شرعی رخصت ہے)۔',
    },
    description: {
      en: 'Turn this on during Ramadan or when making up missed fasts (Qada). Outside Ramadan it stays optional and does not affect daily progress.',
      ur: 'رمضان یا قضا روزوں کے دوران ہی اسے فعال کریں؛ عام دنوں میں یہ روزانہ اسکور پر اثر نہیں ڈالتا۔',
    },
    reference: 'Quran 2:183–185',
  },
  {
    id: 'cond_rights_trusts',
    icon: 'ri-shield-check-line',
    title: { en: 'Fulfilling Rights & Trusts (Amanah)', ur: 'حقوق اور امانتوں کی ادائیگی' },
    conditionNote: {
      en: 'Conditional: Applies whenever a promise, debt, family duty, or trust is owed today.',
      ur: 'مشروط: جب کسی وعدے، قرض، خاندانی ذمہ داری یا امانت کی ادائیگی واجب ہو۔',
    },
    description: {
      en: 'Keeping trusts, speaking truthfully, and honoring commitments to parents, spouse, children, and others are core moral duties.',
      ur: 'وعدہ پورا کرنا، سچ بولنا اور والدین و دیگر افراد کے واجب حقوق ادا کرنا اہم دینی ذمہ داری ہے۔',
    },
    reference: 'Quran 4:58 · 23:8',
  },
];

export const SALAH_GUIDE_SECTIONS: SalahGuideSection[] = [
  {
    id: 'importance',
    icon: 'ri-compass-3-line',
    title: { en: 'Why Salah Is Central', ur: 'نماز کی مرکزیت اور مقام' },
    summary: {
      en: 'Salah is the second pillar of Islam and the daily direct link between a servant and Allah.',
      ur: 'نماز اسلام کا دوسرا رکن اور بندے کا اللہ کے ساتھ براہِ راست روزمرہ تعلق ہے۔',
    },
    items: [
      {
        arabic: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ',
        text: {
          en: 'Guard strictly the prayers and the middle prayer, and stand before Allah devoutly obedient.',
          ur: 'تمام نمازوں کی پابندی کرو اور خاص کر درمیانی نماز کی، اور اللہ کے سامنے عاجزی سے کھڑے ہو۔',
        },
        source: 'Quran 2:238',
      },
      {
        arabic: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
        text: {
          en: 'Indeed, prayer has been decreed upon the believers a decree of specified times.',
          ur: 'بے شک نماز مؤمنوں پر مقررہ اوقات میں فرض کی گئی ہے۔',
        },
        source: 'Quran 4:103',
      },
    ],
  },
  {
    id: 'benefits',
    icon: 'ri-heart-3-line',
    title: { en: 'Spiritual Benefits & Purification', ur: 'روحانی فوائد اور گناہوں کی معافی' },
    summary: {
      en: 'Consistent Salah brings calm to the heart, moral restraint, and cleansing of minor sins.',
      ur: 'پابندی سے نماز دل کو سکون دیتی ہے، برائی سے روکتی ہے اور صغیرہ گناہوں کی معافی کا ذریعہ ہے۔',
    },
    items: [
      {
        arabic: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',
        text: {
          en: 'Indeed, prayer prohibits immorality and wrongdoing.',
          ur: 'بے شک نماز بے حیائی اور برائی سے روکتی ہے۔',
        },
        source: 'Quran 29:45',
      },
      {
        text: {
          en: 'The Prophet ﷺ likened the five daily prayers to bathing five times a day in a river at one’s door — through them Allah wipes away minor sins.',
          ur: 'نبی ﷺ نے پانچ نمازوں کو دروازے کے سامنے بہنے والی نہر میں پانچ بار غسل سے تشبیہ دی — ان کے ذریعے اللہ صغیرہ گناہ مٹا دیتا ہے۔',
        },
        source: 'Sahih al-Bukhari 528 · Sahih',
      },
      {
        text: {
          en: '“Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise.”',
          ur: 'جس نے دو ٹھنڈی نمازیں (فجر اور عصر) پابندی سے پڑھیں وہ جنت میں داخل ہوگا۔',
        },
        source: 'Sahih al-Bukhari 574 · Sahih',
      },
    ],
  },
  {
    id: 'congregation',
    icon: 'ri-group-line',
    title: { en: 'Virtue of Congregational Prayer', ur: 'باجماعت نماز کی فضیلت' },
    summary: {
      en: 'Praying together builds unity, humility, and far greater reward than praying alone.',
      ur: 'باجماعت نماز اتحاد، عاجزی اور اکیلے پڑھنے سے کئی گنا زیادہ اجر کا سبب ہے۔',
    },
    items: [
      {
        arabic: 'صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً',
        text: {
          en: 'The prayer in congregation is twenty-seven times superior to the prayer offered by a person alone.',
          ur: 'باجماعت نماز اکیلے نماز پڑھنے سے ستائیس درجے زیادہ فضیلت رکھتی ہے۔',
        },
        source: 'Sahih al-Bukhari 645 · Sahih Muslim 650',
        note: {
          en: 'Another authentic narration mentions twenty-five degrees (Sahih al-Bukhari 646; Sahih Muslim 650).',
          ur: 'ایک اور صحیح روایت میں پچیس درجے کی فضیلت بھی بیان ہوئی ہے۔',
        },
      },
    ],
  },
  {
    id: 'warnings',
    icon: 'ri-alarm-warning-line',
    title: { en: 'Balanced Warning Against Neglecting Salah', ur: 'نماز چھوڑنے پر متوازن تنبیہ' },
    summary: {
      en: 'Islam warns earnestly against neglecting Salah — alongside mercy and hope for those who repent and return.',
      ur: 'اسلام نماز میں سستی اور ترک پر سخت تنبیہ کرتا ہے، اور ساتھ ہی توبہ کر کے لوٹنے والوں کے لیے رحمت کا دروازہ کھلا رکھتا ہے۔',
    },
    items: [
      {
        arabic: 'فَخَلَفَ مِن بَعْدِهِمْ خَلْفٌ أَضَاعُوا الصَّلَاةَ وَاتَّبَعُوا الشَّهَوَاتِ',
        text: {
          en: 'But there came after them successors who neglected prayer and pursued desires — so they are going to meet evil, except those who repent, believe, and do righteousness.',
          ur: 'پھر ان کے بعد ایسے ناخلف آئے جنہوں نے نماز ضائع کی اور خواہشات کے پیچھے چلے، پس وہ گمراہی کا انجام دیکھیں گے، سوائے ان کے جو توبہ کریں، ایمان لائیں اور نیک عمل کریں۔',
        },
        source: 'Quran 19:59–60',
      },
      {
        arabic: 'إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ',
        text: {
          en: '“Indeed, between a person and shirk and kufr is abandoning the prayer.”',
          ur: 'بے شک بندے اور شرک و کفر کے درمیان فرق نماز چھوڑنا ہے۔',
        },
        source: 'Sahih Muslim 82a · Sahih',
        note: {
          en: 'Scholars hold varying juristic views on abandoning Salah out of laziness versus denial, yet all agree that intentionally leaving Salah is a major sin and returning in sincere Tawbah is urgent.',
          ur: 'علماء میں انکار اور سستی سے ترکِ نماز کے حکم میں علمی اختلاف موجود ہے، مگر تمام علماء کا اتفاق ہے کہ جان بوجھ کر نماز چھوڑنا کبیرہ گناہ ہے اور فوراً توبہ و پابندی لازم ہے۔',
        },
      },
    ],
  },
];

export const RAWATIB_BREAKDOWN_SLOTS = [
  { id: 'rawatib_fajr_before', shortEn: 'Fajr', shortUr: 'فجر', posEn: 'Before', posUr: 'پہلے', rakahs: 2 },
  { id: 'rawatib_dhuhr_before', shortEn: 'Dhuhr', shortUr: 'ظہر', posEn: 'Before', posUr: 'پہلے', rakahs: 4 },
  { id: 'rawatib_dhuhr_after', shortEn: 'Dhuhr', shortUr: 'ظہر', posEn: 'After', posUr: 'بعد', rakahs: 2 },
  { id: 'rawatib_maghrib_after', shortEn: 'Maghrib', shortUr: 'مغرب', posEn: 'After', posUr: 'بعد', rakahs: 2 },
  { id: 'rawatib_isha_after', shortEn: 'Isha', shortUr: 'عشاء', posEn: 'After', posUr: 'بعد', rakahs: 2 },
] as const;

export const INTRO_SEEN_STORAGE_KEY = 'alnoor:deen-journey:intro-seen:v1';

export function hasSeenDeenJourneyIntro(): boolean {
  try {
    return window.localStorage.getItem(INTRO_SEEN_STORAGE_KEY) === '1';
  } catch {
    return true;
  }
}

export function markDeenJourneyIntroSeen(): void {
  try {
    window.localStorage.setItem(INTRO_SEEN_STORAGE_KEY, '1');
  } catch {
    // Ignore storage unavailability
  }
}
