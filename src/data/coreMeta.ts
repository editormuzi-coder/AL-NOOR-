import globalCitiesAndMeta from './json/globalCitiesAndMeta.json';
import i18nData from './json/i18n.json';
import pkCities from './json/pkCities.json';

export type Lang = 'ur' | 'en' | 'roman';

export interface AyahSajda {
  id?: number;
  recommended?: boolean;
  obligatory?: boolean;
}

export interface SurahMeta {
  id: number;
  name: string;
  arabic: string;
  urdu: string;
  meaning: string;
  ayahs: number;
  type: 'Makki' | 'Madani';
  juz: number;
}

export interface AyahItem {
  n: number;
  ar: string;
  ur: string;
  en: string;
  tr?: string;
  global?: number;
  juz?: number;
  ruku?: number;
  hizbQuarter?: number;
  page?: number;
  manzil?: number;
  sajda?: boolean | AyahSajda;
}

export interface BookmarkItem {
  id: string;
  kind: 'ayah' | 'hadith' | 'dua' | 'seerah' | 'asma' | 'fiqh';
  title: string;
  subtitle?: string;
  href: string;
  text?: string;
  ar?: string;
  ur?: string;
  en?: string;
  ref?: string;
  at?: number;
}

export interface LastReadItem {
  id: string;
  kind: string;
  title: string;
  subtitle?: string;
  href: string;
  detail?: string;
  at?: number;
}

export type HadithGradeCategory = 'sahih' | 'hasan' | 'daif' | 'other';

export interface HadithGradeEntry {
  name: string;
  grade: string;
}

export interface HadithChapter {
  id: string;
  bookNumber?: number;
  name: string;
  arabic: string;
  urdu: string;
  hadithIds: string[];
  hadithCount?: number;
  firstHadith?: number;
  lastHadith?: number;
  extraNumbers?: number[];
  chunkFiles?: string[];
}

export interface HadithCollection {
  id: string;
  name: string;
  arabic: string;
  urdu: string;
  author: string;
  total: string;
  totalBooks?: number;
  uniqueMatnCount?: number;
  urduCount?: number;
  englishCount?: number;
  gradedCount?: number;
  verifiedComplete?: boolean;
  accent: string;
  chapters: HadithChapter[];
}

export interface HadithItem {
  id: string;
  book: string;
  collectionId?: string;
  chapterId?: string;
  number: string | number;
  internationalNumber?: string | number;
  bookHadithNumber?: string | number;
  arabicNumber?: string | number;
  bookNumber?: number;
  chapterNumber?: number;
  chapterName?: string;
  chapterArabic?: string;
  chapterUrdu?: string;
  bookNameArabic?: string;
  bookNameUrdu?: string;
  grade: string;
  gradeCategory?: HadithGradeCategory;
  gradeBy?: string;
  grades?: HadithGradeEntry[];
  ar: string;
  ur: string;
  en: string;
  narrator?: string;
  narratorUr?: string;
  explanation?: string;
  ref: string;
  source?: string;
  edition?: string;
  sourceUrl?: string;
  importSource?: string;
  translationAttribution?: string;
  lastVerifiedAt?: string;
  verificationStatus?: 'verified' | 'partial_translation' | 'unverified_gap';
}

export interface DuaCategory {
  id: string;
  name: string;
  nameUr: string;
  icon?: string;
}

export interface DuaPlacement {
  categoryId: string;
  subcategoryId?: string;
  ref: string;
  refUr?: string;
  inBookRef?: string;
  contextEn?: string;
  contextUr?: string;
  repetitions?: string;
  authenticity?: string;
}

export interface DuaSubcategory {
  id: string | number;
  categoryId?: string;
  category?: string;
  name: string;
  nameUr: string;
  icon?: string;
  duaIds?: number[];
}

export interface DuaItem {
  id: string;
  canonicalId?: string;
  sourceId?: number;
  sourceName?: string;
  category: string;
  categories?: string[];
  subcategories?: string[];
  placements?: DuaPlacement[];
  subcategoryId?: string | number;
  title: string;
  titleUr: string;
  titleAr?: string;
  ar: string;
  ur: string;
  en: string;
  tr?: string;
  introAr?: string;
  introEn?: string;
  introUr?: string;
  ref: string;
  refUr?: string;
  refAr?: string;
  inBookRef?: string;
  altRefs?: string[];
  authenticity?: string;
  gradingDetail?: string;
  repetitions?: string;
  variantOf?: string;
  variantLabel?: string;
  variantLabelUr?: string;
  needsReferenceVerification?: boolean;
}

export const LANGUAGES = i18nData.os as Array<{
  id: Lang;
  label: string;
  native: string;
}>;

export const CORE_STRINGS = i18nData.ss as Record<Lang, Record<string, string>>;
export const PAGE_STRINGS = i18nData.cs as Record<Lang, Record<string, string>>;

export const PRAYER_LABELS = globalCitiesAndMeta.xs as Array<{
  key: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  en: string;
  ur: string;
  icon: string;
}>;

export const GLOBAL_CITIES = globalCitiesAndMeta.Ss as Array<{
  id: string;
  name: string;
  nameUr: string;
  country: string;
  lat: number;
  lng: number;
  tz: number;
  tzName: string;
}>;

export const CALC_METHODS = globalCitiesAndMeta.Ts as Array<{
  id: string;
  name: string;
  nameUr: string;
}>;

export const THEMES = globalCitiesAndMeta.Ks as Array<{
  id: string;
  name: string;
  nameUr: string;
  mode: 'light' | 'dark' | 'balanced';
}>;

export const RECITERS = globalCitiesAndMeta.qs as Array<{
  id: string;
  name: string;
  nameUr: string;
}>;

export const PK_CITIES = pkCities as Array<{
  id: string;
  name: string;
  nameUr: string;
  region: string;
  regionUr: string;
  lat: number;
  lng: number;
}>;
