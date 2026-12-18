import type { HadithGradeCategory } from '@/src/data/coreMeta';

export type CollectionContentKind =
  | 'ayah'
  | 'surah'
  | 'hadith'
  | 'dua'
  | 'fiqh'
  | 'seerah'
  | 'asma'
  | 'learning'
  | 'visual'
  | 'ai'
  | 'card'
  | 'note';

export type CollectionCategoryTone =
  | 'primary'
  | 'emerald'
  | 'amber'
  | 'teal'
  | 'rose'
  | 'indigo';

export type CollectionSmartFilter =
  | 'all'
  | 'favorites'
  | 'recent-saved'
  | 'recent-opened'
  | 'most-viewed'
  | 'recently-updated'
  | 'untagged';

export type CollectionSortBy =
  | 'newest'
  | 'oldest'
  | 'title'
  | 'lastOpened'
  | 'mostViewed';

export interface UserCollection {
  id: string;
  name: string;
  nameUr?: string;
  description: string;
  icon: string;
  tone: CollectionCategoryTone;
  isSystem: boolean;
  defaultKinds?: CollectionContentKind[];
  sortOrder: number;
  createdAt: number;
  updatedAt: number;
}

export interface SavedCollectionItem {
  id: string;
  canonicalKey: string;
  kind: CollectionContentKind;
  title: string;
  titleUr?: string;
  subtitle?: string;
  subtitleUr?: string;
  arabicText?: string;
  urduText?: string;
  englishText?: string;
  transliteration?: string;
  reference?: string;
  grade?: string;
  gradeCategory?: HadithGradeCategory;
  gradeBy?: string;
  audioUrl?: string;
  href: string;
  aiGenerated?: boolean;
  aiNotice?: string;
  metadata?: Record<string, string | number | boolean>;
  savedAt: number;
  updatedAt: number;
  lastOpenedAt?: number;
  viewCount: number;
  isFavorite?: boolean;
}

export interface CollectionItemLink {
  collectionId: string;
  itemId: string;
  addedAt: number;
}

export interface PersonalNoteRecord {
  id: string;
  itemId: string;
  text: string;
  createdAt: number;
  updatedAt: number;
}

export interface CollectionTag {
  id: string;
  name: string;
  normalizedName: string;
  createdAt: number;
}

export interface ItemTagLink {
  itemId: string;
  tagId: string;
}

export interface CollectionSettings {
  viewMode: 'list' | 'grid';
  sortBy: CollectionSortBy;
  showDashboardStats: boolean;
  defaultCollectionId?: string;
  showArabicInCards?: boolean;
  showTranslationInCards?: boolean;
  duplicateHandling?: 'update-collections' | 'merge-collections';
}

export interface CollectionDatabase {
  schemaVersion: 1;
  collections: UserCollection[];
  items: SavedCollectionItem[];
  collectionItems: CollectionItemLink[];
  notes: PersonalNoteRecord[];
  tags: CollectionTag[];
  itemTags: ItemTagLink[];
  settings: CollectionSettings;
  legacyMigratedAt?: number;
  migratedCount?: number;
}

export interface SaveToCollectionDraft {
  canonicalKey: string;
  kind: CollectionContentKind;
  title: string;
  titleUr?: string;
  subtitle?: string;
  subtitleUr?: string;
  arabicText?: string;
  urduText?: string;
  englishText?: string;
  transliteration?: string;
  reference?: string;
  grade?: string;
  gradeCategory?: HadithGradeCategory;
  gradeBy?: string;
  audioUrl?: string;
  href: string;
  aiGenerated?: boolean;
  aiNotice?: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface SaveToCollectionInput {
  draft: SaveToCollectionDraft;
  collectionIds: string[];
  noteText?: string;
  tagNames?: string[];
  preferredId?: string;
}

export interface CollectionBackupEnvelope {
  app: 'Al-Noor Islamic Companion';
  backupFormat: 'alnoor-collection-v1';
  exportedAt: string;
  data: CollectionDatabase;
}
