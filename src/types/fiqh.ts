export type FiqhLang = 'ur' | 'en';

export type FiqhPublicationStatus = 'published' | 'queued';

export type FiqhVideoResearchStatus =
  | 'verified'
  | 'pending'
  | 'incomplete'
  | 'not_verified'
  | 'reference_found'
  | 'not_found';

export interface BilingualText {
  ur: string;
  en: string;
}

export interface FiqhExplanationSection {
  id: string;
  heading: BilingualText;
  body: BilingualText;
  bullets?: Array<BilingualText>;
}

export interface FiqhPracticalStep {
  stepNumber: number;
  title: BilingualText;
  detail: BilingualText;
  arabicDuaOrPhrase?: string;
  referenceNote?: string;
}

export interface FiqhQuranReference {
  surahName: string;
  surahNameUr: string;
  surahNumber: number;
  ayahNumber: number | string;
  arabic: string;
  translationUr: string;
  translationEn: string;
  relevance: BilingualText;
}

export interface FiqhHadithReference {
  collection: string;
  collectionUr: string;
  hadithNumber: string;
  bookOrChapter?: string;
  bookOrChapterUr?: string;
  grading: string;
  gradingUr: string;
  gradingSource?: string;
  arabic: string;
  translationUr: string;
  translationEn: string;
  relevance: BilingualText;
}

export interface FiqhFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  reference: string;
}

export interface FiqhCommonMistake {
  mistake: BilingualText;
  correction: BilingualText;
  reference?: string;
}

export interface FiqhImportantNote {
  type: 'scholarly-difference' | 'consultation' | 'caution' | 'general';
  title: BilingualText;
  body: BilingualText;
}

export interface FiqhVideoSourceItem {
  title: string;
  channelName: string;
  channelUrl: string;
  videoUrl?: string;
  timestampNote?: string;
  status: FiqhVideoResearchStatus;
  searchHint: string;
}

export interface FiqhResearchSources {
  overallStatus: FiqhVideoResearchStatus;
  summary: BilingualText;
  videos: FiqhVideoSourceItem[];
  methodologyNote: BilingualText;
}

export interface FiqhRelatedToolLink {
  to: string;
  icon: string;
  label: BilingualText;
}

export interface FiqhArticle {
  id: string;
  categoryId: string;
  subcategoryId: string;
  title: BilingualText;
  shortSubtitle: BilingualText;
  briefIntro: BilingualText;
  explanationSections: FiqhExplanationSection[];
  practicalSteps?: FiqhPracticalStep[];
  quranRefs: FiqhQuranReference[];
  hadithRefs: FiqhHadithReference[];
  faqs: FiqhFaqItem[];
  commonMistakes: FiqhCommonMistake[];
  importantNotes: FiqhImportantNote[];
  researchSources: FiqhResearchSources;
  relatedTools?: FiqhRelatedToolLink[];
  lastVerified: string;
}

export interface FiqhSubcategory {
  id: string;
  categoryId: string;
  order: number;
  title: BilingualText;
  description: BilingualText;
}

export interface FiqhTopicCatalogItem {
  id: string;
  categoryId: string;
  subcategoryId: string;
  title: BilingualText;
  summary: BilingualText;
  keywords: string[];
  featuredQuestions?: BilingualText[];
  status: FiqhPublicationStatus;
  researchStatus?: FiqhVideoResearchStatus;
  legacyIds?: string[];
  relatedToolPath?: string;
  relatedPublishedId?: string;
}

export interface FiqhMasterCategory {
  id: string;
  order: number;
  code: string; // e.g. '01' .. '20'
  title: BilingualText;
  subtitle: BilingualText;
  icon: string;
  subcategories: FiqhSubcategory[];
}
