export interface PredefinedHabitTemplate {
  key: string;
  title: string;
  titleUr: string;
  description: string;
  descriptionUr: string;
  defaultScheduleType: 'daily' | 'custom';
  defaultWeekdays: number[]; // 0 = Mon .. 6 = Sun
  defaultReminderTime?: string;
}

export interface GoalTemplate {
  key: string;
  title: string;
  titleUr: string;
  description: string;
  descriptionUr: string;
  suggestedDays: number;
}

export interface DailyMotivationQuote {
  en: string;
  ur: string;
}

export const PREDEFINED_HABITS: PredefinedHabitTemplate[] = [
  {
    key: 'quran-reading',
    title: 'Quran Reading',
    titleUr: 'قرآن مجید کی تلاوت',
    description: 'Read even a few verses with calm focus every day',
    descriptionUr: 'روزانہ اطمینان کے ساتھ قرآن مجید کی چند آیات یا صفحات کی تلاوت کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '06:30',
  },
  {
    key: 'morning-azkar',
    title: 'Morning Azkar',
    titleUr: 'صبح کے اذکار',
    description: 'Begin the morning with authentic remembrance and gratitude',
    descriptionUr: 'صبح کا آغاز مسنون اذکار اور شکر گزاری سے کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '06:00',
  },
  {
    key: 'evening-azkar',
    title: 'Evening Azkar',
    titleUr: 'شام کے اذکار',
    description: 'Reflect and recite evening supplications before sunset',
    descriptionUr: 'غروبِ آفتاب کے قریب شام کے مسنون اذکار کا اہتمام کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '17:30',
  },
  {
    key: 'daily-exercise',
    title: 'Daily Exercise',
    titleUr: 'روزانہ ورزش',
    description: '20–30 minutes of walking, stretching, or movement',
    descriptionUr: '۲۰ سے ۳۰ منٹ چہل قدمی یا ہلکی ورزش کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '07:15',
  },
  {
    key: 'reading-books',
    title: 'Reading Books',
    titleUr: 'مطالعہ کتب',
    description: 'Read 10–15 pages from an Islamic or educational book',
    descriptionUr: 'علمی یا اسلامی کتاب کے ۱۰ سے ۱۵ صفحات پڑھیں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '20:30',
  },
  {
    key: 'drinking-water',
    title: 'Drinking Water',
    titleUr: 'پانی پینا',
    description: 'Stay hydrated consistently throughout the day',
    descriptionUr: 'دن بھر مناسب مقدار میں پانی پینے کا خیال رکھیں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '11:00',
  },
  {
    key: 'studying',
    title: 'Studying',
    titleUr: 'تعلیم و مطالعہ',
    description: 'Dedicated focused study or skill practice session',
    descriptionUr: 'توجہ کے ساتھ تعلیمی مطالعہ یا ہنر سیکھنے کا وقت',
    defaultScheduleType: 'custom',
    defaultWeekdays: [0, 1, 2, 3, 4], // Mon-Fri
    defaultReminderTime: '16:00',
  },
  {
    key: 'morning-routine',
    title: 'Morning Routine',
    titleUr: 'صبح کا معمول',
    description: 'Start early, organize your day, and review top tasks',
    descriptionUr: 'صبح جلدی بیدار ہو کر دن کے اہم کام ترتیب دیں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '06:45',
  },
  {
    key: 'sleeping-on-time',
    title: 'Sleeping on Time',
    titleUr: 'وقت پر سونا',
    description: 'Wind down screens early for restful sleep and Fajr energy',
    descriptionUr: 'پرسکون نیند اور فجر کی تازگی کے لیے وقت پر آرام کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '22:15',
  },
  {
    key: 'daily-revision',
    title: 'Daily Revision',
    titleUr: 'روزانہ دہرائی',
    description: 'Review memorized surahs, notes, or daily lessons',
    descriptionUr: 'حفظ کردہ سورتوں، اسباق یا اہم نکات کی دہرائی کریں',
    defaultScheduleType: 'daily',
    defaultWeekdays: [0, 1, 2, 3, 4, 5, 6],
    defaultReminderTime: '19:30',
  },
];

export const GOAL_TEMPLATES: GoalTemplate[] = [
  {
    key: 'quran-goal',
    title: 'Complete a Quran Reading Goal',
    titleUr: 'قرآن پڑھنے کا ہدف مکمل کریں',
    description: 'Build steady daily tilawat momentum toward your target',
    descriptionUr: 'روزانہ باقاعدگی سے تلاوت کر کے اپنا قرآنی ہدف مکمل کریں',
    suggestedDays: 30,
  },
  {
    key: 'academic-performance',
    title: 'Improve Academic Performance',
    titleUr: 'تعلیمی کارکردگی بہتر بنائیں',
    description: 'Stay ahead with focused study sessions and daily revision',
    descriptionUr: 'باقاعدہ مطالعہ اور روزانہ دہرائی کے ذریعے تعلیمی بہتری لائیں',
    suggestedDays: 21,
  },
  {
    key: 'complete-book',
    title: 'Complete a Book',
    titleUr: 'ایک کتاب مکمل پڑھیں',
    description: 'Finish a meaningful book through steady daily reading',
    descriptionUr: 'روزانہ تھوڑا تھوڑا پڑھ کر ایک مفید کتاب مکمل کریں',
    suggestedDays: 14,
  },
  {
    key: 'learn-skill',
    title: 'Learn a New Skill',
    titleUr: 'نیا ہنر سیکھیں',
    description: 'Practice consistently each week until the basics stick',
    descriptionUr: 'ہر ہفتے مستقل مشق سے کوئی نیا مفید ہنر سیکھیں',
    suggestedDays: 30,
  },
  {
    key: 'exercise-routine',
    title: 'Build a Consistent Exercise Routine',
    titleUr: 'ورزش کا مستقل معمول بنائیں',
    description: 'Strengthen health and energy with scheduled movement',
    descriptionUr: 'صحت اور توانائی کے لیے ورزش کو مستقل عادت بنائیں',
    suggestedDays: 21,
  },
  {
    key: 'daily-productivity',
    title: 'Improve Daily Productivity',
    titleUr: 'روزمرہ کی کارکردگی بہتر بنائیں',
    description: 'Plan key tasks each morning and finish what matters most',
    descriptionUr: 'اہم کاموں کی منصوبہ بندی کر کے روزانہ اہداف مکمل کریں',
    suggestedDays: 14,
  },
];

export const MOTIVATION_QUOTES: DailyMotivationQuote[] = [
  {
    en: 'Small steps create big results.',
    ur: 'چھوٹے قدم بڑے نتائج لاتے ہیں۔',
  },
  {
    en: 'Stay consistent, not perfect.',
    ur: 'کمال نہیں، تسلسل برقرار رکھیں۔',
  },
  {
    en: 'Every day is a new opportunity.',
    ur: 'ہر نیا دن ایک نیا موقع ہے۔',
  },
  {
    en: 'Progress takes time. Keep going.',
    ur: 'ترقی وقت لیتی ہے، آگے بڑھتے رہیں۔',
  },
  {
    en: 'The most beloved deeds are those done consistently, even if small.',
    ur: 'اللہ کے نزدیک سب سے پسندیدہ عمل وہ ہے جو ہمیشہ کیا جائے، چاہے تھوڑا ہی ہو۔',
  },
  {
    en: 'One sincere task completed today builds tomorrow’s momentum.',
    ur: 'آج کا ایک مکمل کام کل کے حوصلے کی بنیاد بنتا ہے۔',
  },
];

export const WEEKDAY_LABELS_MON_SUN: Array<{
  idx: number;
  shortEn: string;
  narrowEn: string;
  fullEn: string;
  shortUr: string;
  fullUr: string;
}> = [
  { idx: 0, shortEn: 'Mon', narrowEn: 'M', fullEn: 'Monday', shortUr: 'پیر', fullUr: 'پیر' },
  { idx: 1, shortEn: 'Tue', narrowEn: 'T', fullEn: 'Tuesday', shortUr: 'منگل', fullUr: 'منگل' },
  { idx: 2, shortEn: 'Wed', narrowEn: 'W', fullEn: 'Wednesday', shortUr: 'بدھ', fullUr: 'بدھ' },
  { idx: 3, shortEn: 'Thu', narrowEn: 'T', fullEn: 'Thursday', shortUr: 'جمعرات', fullUr: 'جمعرات' },
  { idx: 4, shortEn: 'Fri', narrowEn: 'F', fullEn: 'Friday', shortUr: 'جمعہ', fullUr: 'جمعہ' },
  { idx: 5, shortEn: 'Sat', narrowEn: 'S', fullEn: 'Saturday', shortUr: 'ہفتہ', fullUr: 'ہفتہ' },
  { idx: 6, shortEn: 'Sun', narrowEn: 'S', fullEn: 'Sunday', shortUr: 'اتوار', fullUr: 'اتوار' },
];
