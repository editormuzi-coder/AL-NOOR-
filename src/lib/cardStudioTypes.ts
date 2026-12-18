import type { HadithGradeCategory } from '@/src/data/coreMeta';
import type { UrduTranslationId } from './quranCommentary';

export type CardCategory = 'quran' | 'hadith' | 'dua';

export type CardAspectRatio = '1:1' | '4:5' | '9:16';

export type CardExportFormat = 'png' | 'jpeg';

export type CardTranslationLang = 'ur' | 'en' | 'roman';

export interface CardDimensionSpec {
  id: CardAspectRatio;
  label: string;
  labelUr: string;
  subtitle: string;
  subtitleUr: string;
  exportSubtitle: string;
  exportSubtitleUr: string;
  width: number;
  height: number;
  exportWidth: number;
  exportHeight: number;
}

export const CARD_DIMENSIONS: Record<CardAspectRatio, CardDimensionSpec> = {
  '1:1': {
    id: '1:1',
    label: 'Square 1:1',
    labelUr: 'مربع ۱:۱',
    subtitle: '1080 × 1080',
    subtitleUr: '۱۰۸۰ × ۱۰۸۰',
    exportSubtitle: '3840 × 3840 · Ultra-HD 4K',
    exportSubtitleUr: '۳۸۴۰ × ۳۸۴۰ · الٹرا ایچ ڈی 4K',
    width: 1080,
    height: 1080,
    exportWidth: 3840,
    exportHeight: 3840,
  },
  '4:5': {
    id: '4:5',
    label: 'Portrait 4:5',
    labelUr: 'پورٹریٹ ۴:۵',
    subtitle: '1080 × 1350',
    subtitleUr: '۱۰۸۰ × ۱۳۵۰',
    exportSubtitle: '3240 × 4050 · Ultra-HD 4K',
    exportSubtitleUr: '۳۲۴۰ × ۴۰۵۰ · الٹرا ایچ ڈی 4K',
    width: 1080,
    height: 1350,
    exportWidth: 3240,
    exportHeight: 4050,
  },
  '9:16': {
    id: '9:16',
    label: 'Story 9:16',
    labelUr: 'اسٹوری ۹:۱۶',
    subtitle: '1080 × 1920',
    subtitleUr: '۱۰۸۰ × ۱۹۲۰',
    exportSubtitle: '2160 × 3840 · Ultra-HD 4K',
    exportSubtitleUr: '۲۱۶۰ × ۳۸۴۰ · الٹرا ایچ ڈی 4K',
    width: 1080,
    height: 1920,
    exportWidth: 2160,
    exportHeight: 3840,
  },
};

export interface QuranCardData {
  category: 'quran';
  surahId: number;
  ayahNumber: number;
  surahName: string;
  surahArabic: string;
  arabicText: string;
  translationUr: string;
  translationEn: string;
  translationRoman?: string;
  translatorUr: string;
  translatorEn: string;
  urduEditionId: UrduTranslationId;
  translationLang: CardTranslationLang;
}

export interface HadithCardData {
  category: 'hadith';
  hadithId: string;
  collectionId: string;
  chapterId?: string;
  bookName: string;
  bookNameUr: string;
  chapterName?: string;
  chapterNameUr?: string;
  hadithNumber: string;
  reference: string;
  arabicText: string;
  includeArabic: boolean;
  translationUr: string;
  translationEn: string;
  translationLang: 'ur' | 'en';
  narrator?: string;
  narratorUr?: string;
  grade?: string;
  gradeCategory?: HadithGradeCategory;
  gradeBy?: string;
}

export interface DuaCardData {
  category: 'dua';
  duaId: string;
  title: string;
  titleUr: string;
  categoryName?: string;
  categoryNameUr?: string;
  subcategoryName?: string;
  subcategoryNameUr?: string;
  purposeEn: string;
  purposeUr: string;
  arabicText: string;
  translationUr: string;
  translationEn: string;
  translationRoman?: string;
  reference: string;
  referenceUr: string;
  translationLang: CardTranslationLang;
}

export type CardStudioPayload = QuranCardData | HadithCardData | DuaCardData;

const CARD_STUDIO_SESSION_KEY = 'alnoor:card-studio-active-payload-v1';

export function persistCardStudioSessionPayload(payload: CardStudioPayload): void {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(CARD_STUDIO_SESSION_KEY, JSON.stringify(payload));
    }
  } catch {
    // ignore storage limits
  }
}

export function readCardStudioSessionPayload(): CardStudioPayload | null {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    const raw = sessionStorage.getItem(CARD_STUDIO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CardStudioPayload>;
    if (
      parsed &&
      (parsed.category === 'quran' || parsed.category === 'hadith' || parsed.category === 'dua')
    ) {
      return parsed as CardStudioPayload;
    }
    return null;
  } catch {
    return null;
  }
}
