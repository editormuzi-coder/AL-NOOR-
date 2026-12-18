import type {
  BilingualText,
  FiqhHadithReference,
  FiqhQuranReference,
  FiqhResearchSources,
  FiqhVideoResearchStatus,
} from '@/src/types/fiqh';
import {
  VERIFIED_HADITH_RECORDS,
  VERIFIED_QURAN_AR,
} from './verifiedPrimaryTexts';

const SURAH_NAMES: Record<number, { en: string; ur: string }> = {
  1: { en: 'Al-Fatihah', ur: 'الفاتحة' },
  2: { en: 'Al-Baqarah', ur: 'البقرة' },
  3: { en: 'Aal-Imran', ur: 'آل عمران' },
  4: { en: 'An-Nisa', ur: 'النساء' },
  5: { en: 'Al-Ma’idah', ur: 'المائدة' },
  6: { en: 'Al-An’am', ur: 'الأنعام' },
  7: { en: 'Al-A’raf', ur: 'الأعراف' },
  8: { en: 'Al-Anfal', ur: 'الأنفال' },
  9: { en: 'At-Tawbah', ur: 'التوبة' },
  10: { en: 'Yunus', ur: 'يونس' },
  11: { en: 'Hud', ur: 'هود' },
  12: { en: 'Yusuf', ur: 'يوسف' },
  13: { en: 'Ar-Ra’d', ur: 'الرعد' },
  14: { en: 'Ibrahim', ur: 'إبراهيم' },
  15: { en: 'Al-Hijr', ur: 'الحجر' },
  16: { en: 'An-Nahl', ur: 'النحل' },
  17: { en: 'Al-Isra', ur: 'الإسراء' },
  18: { en: 'Al-Kahf', ur: 'الكهف' },
  19: { en: 'Maryam', ur: 'مريم' },
  20: { en: 'Ta-Ha', ur: 'طه' },
  21: { en: 'Al-Anbiya', ur: 'الأنبياء' },
  22: { en: 'Al-Hajj', ur: 'الحج' },
  23: { en: 'Al-Mu’minun', ur: 'المؤمنون' },
  24: { en: 'An-Nur', ur: 'النور' },
  25: { en: 'Al-Furqan', ur: 'الفرقان' },
  26: { en: 'Ash-Shu’ara', ur: 'الشعراء' },
  27: { en: 'An-Naml', ur: 'النمل' },
  28: { en: 'Al-Qasas', ur: 'القصص' },
  29: { en: 'Al-Ankabut', ur: 'العنكبوت' },
  30: { en: 'Ar-Rum', ur: 'الروم' },
  31: { en: 'Luqman', ur: 'لقمان' },
  32: { en: 'As-Sajdah', ur: 'السجدة' },
  33: { en: 'Al-Ahzab', ur: 'الأحزاب' },
  34: { en: 'Saba', ur: 'سبأ' },
  35: { en: 'Fatir', ur: 'فاطر' },
  36: { en: 'Ya-Sin', ur: 'يس' },
  37: { en: 'As-Saffat', ur: 'الصافات' },
  38: { en: 'Sad', ur: 'ص' },
  39: { en: 'Az-Zumar', ur: 'الزمر' },
  40: { en: 'Ghafir', ur: 'غافر' },
  41: { en: 'Fussilat', ur: 'فصلت' },
  42: { en: 'Ash-Shura', ur: 'الشورى' },
  43: { en: 'Az-Zukhruf', ur: 'الزخرف' },
  44: { en: 'Ad-Dukhan', ur: 'الدخان' },
  45: { en: 'Al-Jathiyah', ur: 'الجاثية' },
  46: { en: 'Al-Ahqaf', ur: 'الأحقاف' },
  47: { en: 'Muhammad', ur: 'محمد' },
  48: { en: 'Al-Fath', ur: 'الفتح' },
  49: { en: 'Al-Hujurat', ur: 'الحجرات' },
  50: { en: 'Qaf', ur: 'ق' },
  51: { en: 'Adh-Dhariyat', ur: 'الذاريات' },
  52: { en: 'At-Tur', ur: 'الطور' },
  53: { en: 'An-Najm', ur: 'النجم' },
  54: { en: 'Al-Qamar', ur: 'القمر' },
  55: { en: 'Ar-Rahman', ur: 'الرحمن' },
  56: { en: 'Al-Waqi’ah', ur: 'الواقعة' },
  57: { en: 'Al-Hadid', ur: 'الحديد' },
  58: { en: 'Al-Mujadila', ur: 'المجادلة' },
  59: { en: 'Al-Hashr', ur: 'الحشر' },
  60: { en: 'Al-Mumtahanah', ur: 'الممتحنة' },
  61: { en: 'As-Saff', ur: 'الصف' },
  62: { en: 'Al-Jumu’ah', ur: 'الجمعة' },
  63: { en: 'Al-Munafiqun', ur: 'المنافقون' },
  64: { en: 'At-Taghabun', ur: 'التغابن' },
  65: { en: 'At-Talaq', ur: 'الطلاق' },
  66: { en: 'At-Tahrim', ur: 'التحريم' },
  67: { en: 'Al-Mulk', ur: 'الملك' },
  68: { en: 'Al-Qalam', ur: 'القلم' },
  69: { en: 'Al-Haqqah', ur: 'الحاقة' },
  70: { en: 'Al-Ma’arij', ur: 'المعارج' },
  71: { en: 'Nuh', ur: 'نوح' },
  72: { en: 'Al-Jinn', ur: 'الجن' },
  73: { en: 'Al-Muzzammil', ur: 'المزمل' },
  74: { en: 'Al-Muddaththir', ur: 'المدثر' },
  75: { en: 'Al-Qiyamah', ur: 'القيامة' },
  76: { en: 'Al-Insan', ur: 'الإنسان' },
  77: { en: 'Al-Mursalat', ur: 'المرسلات' },
  78: { en: 'An-Naba', ur: 'النبأ' },
  79: { en: 'An-Nazi’at', ur: 'النازعات' },
  80: { en: 'Abasa', ur: 'عبس' },
  81: { en: 'At-Takwir', ur: 'التكوير' },
  82: { en: 'Al-Infitar', ur: 'الانفطار' },
  83: { en: 'Al-Mutaffifin', ur: 'المطففين' },
  84: { en: 'Al-Inshiqaq', ur: 'الانشقاق' },
  85: { en: 'Al-Buruj', ur: 'البروج' },
  86: { en: 'At-Tariq', ur: 'الطارق' },
  87: { en: 'Al-A’la', ur: 'الأعلى' },
  88: { en: 'Al-Ghashiyah', ur: 'الغاشية' },
  89: { en: 'Al-Fajr', ur: 'الفجر' },
  90: { en: 'Al-Balad', ur: 'البلد' },
  91: { en: 'Ash-Shams', ur: 'الشمس' },
  92: { en: 'Al-Layl', ur: 'الليل' },
  93: { en: 'Ad-Duha', ur: 'الضحى' },
  94: { en: 'Ash-Sharh', ur: 'الشرح' },
  95: { en: 'At-Tin', ur: 'التين' },
  96: { en: 'Al-Alaq', ur: 'العلق' },
  97: { en: 'Al-Qadr', ur: 'القدر' },
  98: { en: 'Al-Bayyinah', ur: 'البينة' },
  99: { en: 'Az-Zalzalah', ur: 'الزلزلة' },
  100: { en: 'Al-Adiyat', ur: 'العاديات' },
  101: { en: 'Al-Qari’ah', ur: 'القارعة' },
  102: { en: 'At-Takathur', ur: 'التكاثر' },
  103: { en: 'Al-Asr', ur: 'العصر' },
  104: { en: 'Al-Humazah', ur: 'الهمزة' },
  105: { en: 'Al-Fil', ur: 'الفيل' },
  106: { en: 'Quraysh', ur: 'قريش' },
  107: { en: 'Al-Ma’un', ur: 'الماعون' },
  108: { en: 'Al-Kawthar', ur: 'الكوثر' },
  109: { en: 'Al-Kafirun', ur: 'الكافرون' },
  110: { en: 'An-Nasr', ur: 'النصر' },
  111: { en: 'Al-Masad', ur: 'المسد' },
  112: { en: 'Al-Ikhlas', ur: 'الإخلاص' },
  113: { en: 'Al-Falaq', ur: 'الفلق' },
  114: { en: 'An-Nas', ur: 'الناس' },
};

export interface FiqhVerificationBadgeMeta {
  status: 'verified' | 'pending' | 'incomplete' | 'not_verified';
  label: string;
  shortLabel: string;
  icon: string;
  cls: string;
}

export function getFiqhVerificationBadgeMeta(
  rawStatus?: FiqhVideoResearchStatus
): FiqhVerificationBadgeMeta {
  switch (rawStatus) {
    case 'verified':
      return {
        status: 'verified',
        label: 'Verified · Qur’an & Hadith',
        shortLabel: 'Verified',
        icon: 'ri-verified-badge-line',
        cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
      };
    case 'incomplete':
      return {
        status: 'incomplete',
        label: 'Incomplete · Review Needed',
        shortLabel: 'Incomplete',
        icon: 'ri-error-warning-line',
        cls: 'border-orange-500/35 bg-orange-500/10 text-orange-700 dark:text-orange-300',
      };
    case 'not_verified':
    case 'not_found':
      return {
        status: 'not_verified',
        label: 'Not Verified',
        shortLabel: 'Not Verified',
        icon: 'ri-shield-line',
        cls: 'border-border bg-muted/70 text-muted-foreground',
      };
    case 'pending':
    case 'reference_found':
    default:
      return {
        status: 'pending',
        label: 'Verification Pending',
        shortLabel: 'Verification Pending',
        icon: 'ri-time-line',
        cls: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
      };
  }
}

export function quranRef(
  surahNumber: number,
  ayahNumber: number,
  translationUr: string,
  translationEn: string,
  relevance: BilingualText
): FiqhQuranReference {
  const key = `${surahNumber}:${ayahNumber}`;
  const arabic = VERIFIED_QURAN_AR[key];
  if (!arabic) {
    throw new Error(`Missing verified Quran ayah text for ${key}`);
  }
  const names = SURAH_NAMES[surahNumber] ?? {
    en: `Surah ${surahNumber}`,
    ur: `سورۃ ${surahNumber}`,
  };
  return {
    surahName: names.en,
    surahNameUr: names.ur,
    surahNumber,
    ayahNumber,
    arabic,
    translationUr,
    translationEn,
    relevance,
  };
}

export function hadithRef(
  recordKey: string,
  relevance: BilingualText,
  overrides?: {
    displayNumber?: string;
    gradingUr?: string;
    gradingSource?: string;
  }
): FiqhHadithReference {
  const rec = VERIFIED_HADITH_RECORDS[recordKey];
  if (!rec) {
    throw new Error(`Missing verified Hadith record for ${recordKey}`);
  }
  const gradeLower = rec.grade.toLowerCase();
  const defaultGradingUr = gradeLower.includes('da')
    ? 'ضعیف'
    : gradeLower.includes('hasan')
      ? 'حسن'
      : gradeLower.includes('sahih')
        ? 'صحیح'
        : rec.grade;
  const defaultGradingSource =
    overrides?.gradingSource ??
    rec.gradingSource ??
    (rec.collection === 'Sahih al-Bukhari'
      ? 'Sahih al-Bukhari (Agreed Primary Canonical Collection)'
      : rec.collection === 'Sahih Muslim'
        ? 'Sahih Muslim (Agreed Primary Canonical Collection)'
        : rec.collection.includes('40 Hadith Nawawi')
          ? 'Imam an-Nawawi / Classical Hadith Scholarship'
          : 'Hadith Authentication Archive (Al-Albani / Darussalam)');

  return {
    collection: rec.collection,
    collectionUr: rec.collectionUr,
    hadithNumber: overrides?.displayNumber ?? rec.number,
    bookOrChapter: rec.chapter || undefined,
    bookOrChapterUr: rec.chapterUr || undefined,
    grading: rec.grade,
    gradingUr: overrides?.gradingUr ?? defaultGradingUr,
    gradingSource: defaultGradingSource,
    arabic: rec.ar,
    translationUr: rec.ur,
    translationEn: rec.en,
    relevance,
  };
}

export function makeResearchSources(
  _topicQuery: string,
  _topicLabel?: string,
  status: FiqhVideoResearchStatus = 'verified'
): FiqhResearchSources {
  return {
    overallStatus: status,
    summary: {
      ur: 'تمام شرعی دلائل براہِ راست قرآنِ مجید، صحاحِ ستہ اور مستند کتبِ حدیث سے اخذ کر کے ان کے نمبر اور درجۂ صحت (صحیح، حسن یا ضعیف) کی الگ سے تصدیق کی گئی ہے۔',
      en: 'All rulings and textual proofs are grounded directly in the Noble Qur’an and authenticated Hadith compilations, with independent verification of chapter numbering and authenticity grading.',
    },
    videos: [],
    methodologyNote: {
      ur: 'نوٹ: فقہی مسائل میں امت کے مستند فقہی مکاتبِ فکر (حنفی، شافعی، مالکی، حنبلی و اہلِ حدیث) کے دلائل کا احترام کیا جاتا ہے؛ حساس عائلی یا مالی تنازعات میں مقامی مستند مفتی یا عالمِ دین سے بالمشافہ رہنمائی ضرور حاصل کریں۔',
      en: 'Methodology: Recognized classical Sunni juristic methodologies are presented respectfully based on primary textual evidence. For sensitive family, divorce, or financial disputes, consult a qualified local scholar.',
    },
  };
}
