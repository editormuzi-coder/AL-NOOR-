import type {
  CollectionBackupEnvelope,
  CollectionCategoryTone,
  CollectionContentKind,
  CollectionDatabase,
  CollectionItemLink,
  CollectionSettings,
  CollectionSmartFilter,
  CollectionSortBy,
  CollectionTag,
  ItemTagLink,
  PersonalNoteRecord,
  SavedCollectionItem,
  SaveToCollectionDraft,
  SaveToCollectionInput,
  UserCollection,
} from './collectionTypes';
import { readStoredJson, writeStoredJson } from './storage';

export const COLLECTION_DB_STORAGE_KEY = 'alnoor:collection-db-v1';
export const LEGACY_BOOKMARKS_STORAGE_KEY = 'alnoor:bookmarks';

interface LegacyBookmarkItem {
  id?: string;
  kind?: string;
  title?: string;
  subtitle?: string;
  href?: string;
  text?: string;
  ar?: string;
  ur?: string;
  en?: string;
  ref?: string;
  at?: number;
}

const DEFAULT_SETTINGS: CollectionSettings = {
  viewMode: 'list',
  sortBy: 'newest',
  showDashboardStats: true,
  defaultCollectionId: 'auto',
  showArabicInCards: true,
  showTranslationInCards: true,
  duplicateHandling: 'update-collections',
};

export const DEFAULT_COLLECTION_SPECS: Array<{
  id: string;
  name: string;
  nameUr: string;
  description: string;
  icon: string;
  tone: CollectionCategoryTone;
  defaultKinds: CollectionContentKind[];
  sortOrder: number;
}> = [
  {
    id: 'col-quran',
    name: 'Quran & Ayat',
    nameUr: 'قرآن و آیات',
    description: 'Saved Verses & Complete Surahs for recitation and reflection',
    icon: 'ri-book-open-line',
    tone: 'emerald',
    defaultKinds: ['ayah', 'surah'],
    sortOrder: 1,
  },
  {
    id: 'col-hadith',
    name: 'Hadith',
    nameUr: 'احادیث',
    description: 'Authentic prophetic narrations with grading and sources',
    icon: 'ri-quill-pen-line',
    tone: 'teal',
    defaultKinds: ['hadith'],
    sortOrder: 2,
  },
  {
    id: 'col-duas',
    name: 'Duas & Adhkar',
    nameUr: 'مسنون دعائیں اور اذکار',
    description: 'Daily supplications, morning/evening adhkar & prayers',
    icon: 'ri-hand-heart-line',
    tone: 'amber',
    defaultKinds: ['dua'],
    sortOrder: 3,
  },
  {
    id: 'col-fiqh',
    name: 'Fiqh Masail',
    nameUr: 'فقہی مسائل',
    description: 'Islamic jurisprudence guides, rulings and Q&A',
    icon: 'ri-scales-3-line',
    tone: 'primary',
    defaultKinds: ['fiqh'],
    sortOrder: 4,
  },
  {
    id: 'col-seerah',
    name: 'Seerat',
    nameUr: 'سیرت النبی ﷺ',
    description: 'Saved chapters and milestones from the Prophetic biography',
    icon: 'ri-community-line',
    tone: 'indigo',
    defaultKinds: ['seerah'],
    sortOrder: 5,
  },
  {
    id: 'col-asma',
    name: 'Asma ul Husna',
    nameUr: 'اسمائے حسنیٰ',
    description: 'Beautiful Names of Allah with meanings and explanations',
    icon: 'ri-sparkling-2-line',
    tone: 'rose',
    defaultKinds: ['asma'],
    sortOrder: 6,
  },
  {
    id: 'col-visual-guide',
    name: 'Visual Guide',
    nameUr: 'بصری رہنمائی',
    description: '3D Salah, Taharat, Wudu, Hajj, Umrah & Tajweed guides',
    icon: 'ri-compass-3-line',
    tone: 'emerald',
    defaultKinds: ['visual', 'learning'],
    sortOrder: 7,
  },
  {
    id: 'col-ai',
    name: 'AI Assistant',
    nameUr: 'اے آئی اسسٹنٹ',
    description: 'AI-generated assistant responses saved for review',
    icon: 'ri-robot-2-line',
    tone: 'indigo',
    defaultKinds: ['ai'],
    sortOrder: 8,
  },
  {
    id: 'col-notes',
    name: 'Personal Notes',
    nameUr: 'ذاتی نوٹس',
    description: 'Standalone written study notes and reflections',
    icon: 'ri-sticky-note-line',
    tone: 'amber',
    defaultKinds: ['note'],
    sortOrder: 9,
  },
  {
    id: 'col-created-cards',
    name: 'My Created Cards',
    nameUr: 'میرے تیار کردہ کارڈز',
    description: 'Ultra-HD Quran, Hadith & Dua cards saved from Islamic Card Studio',
    icon: 'ri-gallery-line',
    tone: 'primary',
    defaultKinds: ['card'],
    sortOrder: 10,
  },
];

export const COLLECTION_ICON_CHOICES = [
  'ri-bookmark-3-line',
  'ri-book-open-line',
  'ri-quill-pen-line',
  'ri-hand-heart-line',
  'ri-scales-3-line',
  'ri-community-line',
  'ri-sparkling-2-line',
  'ri-graduation-cap-line',
  'ri-heart-3-line',
  'ri-folder-3-line',
  'ri-star-smile-line',
  'ri-compass-3-line',
] as const;

export const COLLECTION_TONE_CHOICES: Array<{
  id: CollectionCategoryTone;
  label: string;
  badgeCls: string;
  chipCls: string;
}> = [
  {
    id: 'primary',
    label: 'Primary',
    badgeCls: 'border-primary/35 bg-primary/12 text-primary',
    chipCls: 'bg-primary',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    badgeCls: 'border-emerald-600/35 bg-emerald-600/12 text-emerald-700 dark:text-emerald-300',
    chipCls: 'bg-emerald-600',
  },
  {
    id: 'teal',
    label: 'Teal',
    badgeCls: 'border-teal-600/35 bg-teal-600/12 text-teal-700 dark:text-teal-300',
    chipCls: 'bg-teal-600',
  },
  {
    id: 'amber',
    label: 'Gold',
    badgeCls: 'border-amber-600/35 bg-amber-600/12 text-amber-700 dark:text-amber-300',
    chipCls: 'bg-amber-600',
  },
  {
    id: 'rose',
    label: 'Rose',
    badgeCls: 'border-rose-600/35 bg-rose-600/12 text-rose-700 dark:text-rose-300',
    chipCls: 'bg-rose-600',
  },
  {
    id: 'indigo',
    label: 'Indigo',
    badgeCls: 'border-indigo-600/35 bg-indigo-600/12 text-indigo-700 dark:text-indigo-300',
    chipCls: 'bg-indigo-600',
  },
];

export function getToneClasses(tone: CollectionCategoryTone): string {
  return (
    COLLECTION_TONE_CHOICES.find((t) => t.id === tone)?.badgeCls ??
    COLLECTION_TONE_CHOICES[0].badgeCls
  );
}

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function defaultCollectionIdForKind(kind: CollectionContentKind): string {
  const found = DEFAULT_COLLECTION_SPECS.find((s) => s.defaultKinds.includes(kind));
  return found?.id ?? 'col-quran';
}

export function getKindLabel(
  kind: CollectionContentKind,
  lang: 'en' | 'ur' | 'roman' = 'en'
): string {
  const map: Record<CollectionContentKind, { en: string; ur: string }> = {
    ayah: { en: 'Quran Ayah', ur: 'قرآنی آیت' },
    surah: { en: 'Complete Surah', ur: 'مکمل سورت' },
    hadith: { en: 'Hadith', ur: 'حدیث مبارکہ' },
    dua: { en: 'Dua / Dhikr', ur: 'دعا و ذکر' },
    fiqh: { en: 'Fiqhi Masla', ur: 'فقہی مسئلہ' },
    seerah: { en: 'Seerat Chapter', ur: 'سیرت النبی ﷺ' },
    asma: { en: 'Asma ul Husna', ur: 'اسمائے حسنیٰ' },
    learning: { en: 'Visual Guide', ur: 'بصری رہنمائی' },
    visual: { en: 'Visual Guide', ur: 'بصری رہنمائی' },
    ai: { en: 'AI Assistant', ur: 'اے آئی اسسٹنٹ' },
    card: { en: 'Created Card', ur: 'تیار کردہ کارڈ' },
    note: { en: 'Personal Note', ur: 'ذاتی نوٹ' },
  };
  return lang === 'ur' ? map[kind].ur : map[kind].en;
}

export function createDefaultCollections(now = Date.now()): UserCollection[] {
  return DEFAULT_COLLECTION_SPECS.map((s) => ({
    id: s.id,
    name: s.name,
    nameUr: s.nameUr,
    description: s.description,
    icon: s.icon,
    tone: s.tone,
    isSystem: true,
    defaultKinds: [...s.defaultKinds],
    sortOrder: s.sortOrder,
    createdAt: now,
    updatedAt: now,
  }));
}

export function createEmptyCollectionDatabase(now = Date.now()): CollectionDatabase {
  return {
    schemaVersion: 1,
    collections: createDefaultCollections(now),
    items: [],
    collectionItems: [],
    notes: [],
    tags: [],
    itemTags: [],
    settings: { ...DEFAULT_SETTINGS },
  };
}

function normalizeTagName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toLowerCase();
}

function hasUrduChars(text: string): boolean {
  return /[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1\u06D2]/.test(
    text
  );
}

export function canonicalKeyFromLegacyBookmark(b: LegacyBookmarkItem): {
  canonicalKey: string;
  kind: CollectionContentKind;
  href: string;
} {
  const rawId = String(b.id ?? '').trim();
  const rawKind = String(b.kind ?? '').trim().toLowerCase();
  const rawHref = String(b.href ?? '/library').trim() || '/library';

  let kind: CollectionContentKind = 'ayah';
  if (rawKind === 'hadith') kind = 'hadith';
  else if (rawKind === 'dua') kind = 'dua';
  else if (rawKind === 'fiqh') kind = 'fiqh';
  else if (rawKind === 'seerah') kind = 'seerah';
  else if (rawKind === 'asma') kind = 'asma';
  else if (rawKind === 'surah') kind = 'surah';
  else if (rawKind === 'visual') kind = 'visual';
  else if (rawKind === 'learning') kind = 'learning';
  else if (rawKind === 'ai') kind = 'ai';
  else if (rawKind === 'card') kind = 'card';
  else if (rawKind === 'note') kind = 'note';

  if (kind === 'ayah') {
    const m = rawId.match(/^ayah-(\d+)-(\d+)$/) ?? rawHref.match(/\/library\/quran\/(\d+)\?ayah=(\d+)/);
    if (m) {
      return {
        kind,
        canonicalKey: `ayah:${m[1]}:${m[2]}`,
        href: `/library/quran/${m[1]}?ayah=${m[2]}`,
      };
    }
  }

  if (kind === 'hadith') {
    const hrefMatch = rawHref.match(/\/library\/hadith\/([^/?#]+)\//);
    if (hrefMatch && rawId.startsWith(`hadith-${hrefMatch[1]}-`)) {
      const bookId = hrefMatch[1];
      const hadithId = rawId.slice(`hadith-${bookId}-`.length);
      return {
        kind,
        canonicalKey: `hadith:${bookId}:${hadithId}`,
        href: rawHref,
      };
    }
    const m = rawId.match(/^hadith-(.+)-([^-]+)$/);
    if (m) {
      return {
        kind,
        canonicalKey: `hadith:${m[1]}:${m[2]}`,
        href: rawHref,
      };
    }
  }

  if (kind === 'dua') {
    const slug = rawId.replace(/^dua-/, '') || 'item';
    const fixedHref =
      rawHref === '/library/duas' && slug !== 'item'
        ? `/library/duas?id=${encodeURIComponent(slug)}`
        : rawHref;
    return {
      kind,
      canonicalKey: `dua:${slug}`,
      href: fixedHref,
    };
  }

  if (kind === 'fiqh') {
    const slug = rawId.replace(/^fiqh-/, '') || rawHref;
    return {
      kind,
      canonicalKey: `fiqh:${slug}`,
      href: rawHref,
    };
  }

  if (kind === 'seerah') {
    const slug = rawId.replace(/^seerah-/, '') || rawHref;
    return {
      kind,
      canonicalKey: `seerah:${slug}`,
      href: rawHref,
    };
  }

  if (kind === 'asma') {
    const slug = rawId.replace(/^asma-/, '') || '1';
    return {
      kind,
      canonicalKey: `asma:${slug}`,
      href: rawHref,
    };
  }

  return {
    kind,
    canonicalKey: rawId ? `${kind}:${rawId}` : `${kind}:${rawHref}`,
    href: rawHref,
  };
}

function ensureSystemCollectionsPresent(
  collections: UserCollection[],
  now = Date.now()
): UserCollection[] {
  const existingIds = new Set(collections.map((c) => c.id));
  const defaults = createDefaultCollections(now);
  const merged = [...collections];
  for (const def of defaults) {
    if (!existingIds.has(def.id)) {
      merged.push(def);
    }
  }
  return merged.sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt);
}

function sanitizeDatabase(raw: unknown): CollectionDatabase {
  const now = Date.now();
  if (!raw || typeof raw !== 'object') {
    return createEmptyCollectionDatabase(now);
  }
  const cand = raw as Partial<CollectionDatabase>;

  const collectionsRaw = Array.isArray(cand.collections) ? cand.collections : [];
  const specById = new Map(DEFAULT_COLLECTION_SPECS.map((s) => [s.id, s]));
  const validCollections: UserCollection[] = collectionsRaw
    .filter(
      (c): c is UserCollection =>
        Boolean(c) && typeof c === 'object' && typeof c.id === 'string' && typeof c.name === 'string'
    )
    .map((c, idx) => {
      const defSpec = c.isSystem ? specById.get(c.id) : undefined;
      return {
        id: c.id,
        name: defSpec ? defSpec.name : c.name.trim() || 'Collection',
        nameUr: defSpec ? defSpec.nameUr : typeof c.nameUr === 'string' ? c.nameUr : undefined,
        description: typeof c.description === 'string' ? c.description : '',
        icon: typeof c.icon === 'string' && c.icon ? c.icon : 'ri-bookmark-3-line',
        tone: COLLECTION_TONE_CHOICES.some((t) => t.id === c.tone) ? c.tone : 'primary',
        isSystem: Boolean(c.isSystem),
        defaultKinds: defSpec
          ? [...defSpec.defaultKinds]
          : Array.isArray(c.defaultKinds)
            ? c.defaultKinds
            : undefined,
        sortOrder:
          typeof c.sortOrder === 'number' && Number.isFinite(c.sortOrder)
            ? c.sortOrder
            : defSpec?.sortOrder ?? idx + 1,
        createdAt: typeof c.createdAt === 'number' ? c.createdAt : now,
        updatedAt: typeof c.updatedAt === 'number' ? c.updatedAt : now,
      };
    });

  const collections = ensureSystemCollectionsPresent(
    validCollections.filter((c) => c.id !== 'col-learning'),
    now
  );
  const collectionIds = new Set(collections.map((c) => c.id));

  const seenCanonical = new Set<string>();
  const validItems: SavedCollectionItem[] = [];
  const rawItems = Array.isArray(cand.items) ? cand.items : [];
  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;
    if (typeof item.id !== 'string' || typeof item.canonicalKey !== 'string' || typeof item.title !== 'string') {
      continue;
    }
    if (seenCanonical.has(item.canonicalKey)) continue;
    seenCanonical.add(item.canonicalKey);
    validItems.push({
      ...item,
      savedAt: typeof item.savedAt === 'number' ? item.savedAt : now,
      updatedAt: typeof item.updatedAt === 'number' ? item.updatedAt : now,
      viewCount: typeof item.viewCount === 'number' && item.viewCount >= 0 ? item.viewCount : 0,
      isFavorite: Boolean(item.isFavorite),
      href: typeof item.href === 'string' && item.href ? item.href : '/library',
    });
  }

  const itemIds = new Set(validItems.map((i) => i.id));

  const seenLinks = new Set<string>();
  const validLinks: CollectionItemLink[] = [];
  for (const link of Array.isArray(cand.collectionItems) ? cand.collectionItems : []) {
    if (!link || typeof link !== 'object') continue;
    const mappedColId = link.collectionId === 'col-learning' ? 'col-visual-guide' : link.collectionId;
    if (!collectionIds.has(mappedColId) || !itemIds.has(link.itemId)) continue;
    const key = `${mappedColId}::${link.itemId}`;
    if (seenLinks.has(key)) continue;
    seenLinks.add(key);
    validLinks.push({
      collectionId: mappedColId,
      itemId: link.itemId,
      addedAt: typeof link.addedAt === 'number' ? link.addedAt : now,
    });
  }

  const seenNoteItemIds = new Set<string>();
  const validNotes: PersonalNoteRecord[] = [];
  for (const note of Array.isArray(cand.notes) ? cand.notes : []) {
    if (!note || typeof note !== 'object') continue;
    if (typeof note.id !== 'string' || typeof note.itemId !== 'string' || typeof note.text !== 'string') {
      continue;
    }
    if (!itemIds.has(note.itemId) || !note.text.trim()) continue;
    if (seenNoteItemIds.has(note.itemId)) continue;
    seenNoteItemIds.add(note.itemId);
    validNotes.push({
      id: note.id,
      itemId: note.itemId,
      text: note.text,
      createdAt: typeof note.createdAt === 'number' ? note.createdAt : now,
      updatedAt: typeof note.updatedAt === 'number' ? note.updatedAt : now,
    });
  }

  const seenTagIds = new Set<string>();
  const validTags: CollectionTag[] = [];
  for (const tag of Array.isArray(cand.tags) ? cand.tags : []) {
    if (!tag || typeof tag !== 'object') continue;
    if (typeof tag.id !== 'string' || typeof tag.name !== 'string') continue;
    const norm = normalizeTagName(tag.normalizedName || tag.name);
    if (!norm || seenTagIds.has(tag.id)) continue;
    seenTagIds.add(tag.id);
    validTags.push({
      id: tag.id,
      name: tag.name.trim(),
      normalizedName: norm,
      createdAt: typeof tag.createdAt === 'number' ? tag.createdAt : now,
    });
  }

  const seenTagLinks = new Set<string>();
  const validItemTags: ItemTagLink[] = [];
  for (const tl of Array.isArray(cand.itemTags) ? cand.itemTags : []) {
    if (!tl || typeof tl !== 'object') continue;
    if (!itemIds.has(tl.itemId) || !seenTagIds.has(tl.tagId)) continue;
    const key = `${tl.itemId}::${tl.tagId}`;
    if (seenTagLinks.has(key)) continue;
    seenTagLinks.add(key);
    validItemTags.push({ itemId: tl.itemId, tagId: tl.tagId });
  }

  const rawSettings = (cand.settings ?? {}) as Partial<CollectionSettings>;
  const settings: CollectionSettings = {
    viewMode: rawSettings.viewMode === 'grid' ? 'grid' : 'list',
    sortBy:
      rawSettings.sortBy === 'oldest' ||
      rawSettings.sortBy === 'title' ||
      rawSettings.sortBy === 'lastOpened' ||
      rawSettings.sortBy === 'mostViewed'
        ? rawSettings.sortBy
        : 'newest',
    showDashboardStats: rawSettings.showDashboardStats !== false,
    defaultCollectionId:
      typeof rawSettings.defaultCollectionId === 'string' && rawSettings.defaultCollectionId.trim()
        ? rawSettings.defaultCollectionId
        : 'auto',
    showArabicInCards: rawSettings.showArabicInCards !== false,
    showTranslationInCards: rawSettings.showTranslationInCards !== false,
    duplicateHandling:
      rawSettings.duplicateHandling === 'merge-collections'
        ? 'merge-collections'
        : 'update-collections',
  };

  return {
    schemaVersion: 1,
    collections,
    items: validItems,
    collectionItems: validLinks,
    notes: validNotes,
    tags: validTags,
    itemTags: validItemTags,
    settings,
    legacyMigratedAt: typeof cand.legacyMigratedAt === 'number' ? cand.legacyMigratedAt : undefined,
    migratedCount: typeof cand.migratedCount === 'number' ? cand.migratedCount : undefined,
  };
}

export function loadAndMigrateCollectionDb(): CollectionDatabase {
  const existingRaw = readStoredJson<unknown>(COLLECTION_DB_STORAGE_KEY, null);
  let db = sanitizeDatabase(existingRaw);

  const legacyRaw = readStoredJson<unknown>(LEGACY_BOOKMARKS_STORAGE_KEY, []);
  const legacyList = Array.isArray(legacyRaw)
    ? (legacyRaw as LegacyBookmarkItem[]).filter((b) => b && typeof b === 'object')
    : [];

  if (legacyList.length > 0) {
    let migrated = 0;
    const now = Date.now();
    const byCanonical = new Map<string, SavedCollectionItem>();
    for (const it of db.items) {
      byCanonical.set(it.canonicalKey, it);
    }
    const existingLinkSet = new Set(
      db.collectionItems.map((l) => `${l.collectionId}::${l.itemId}`)
    );

    const newItems: SavedCollectionItem[] = [...db.items];
    const newLinks: CollectionItemLink[] = [...db.collectionItems];

    for (const legacy of legacyList) {
      const { canonicalKey, kind, href } = canonicalKeyFromLegacyBookmark(legacy);
      const savedAt = typeof legacy.at === 'number' && Number.isFinite(legacy.at) ? legacy.at : now;

      let targetItem = byCanonical.get(canonicalKey);
      if (!targetItem) {
        const rawText = (legacy.text ?? '').trim();
        const ar = (legacy.ar ?? (!hasUrduChars(rawText) && kind !== 'fiqh' ? rawText : '')).trim();
        const ur = (legacy.ur ?? (hasUrduChars(rawText) ? rawText : '')).trim();
        const en = (legacy.en ?? '').trim();

        targetItem = {
          id: createId('itm'),
          canonicalKey,
          kind,
          title: (legacy.title ?? canonicalKey).trim() || canonicalKey,
          subtitle: legacy.subtitle?.trim() || undefined,
          arabicText: ar || undefined,
          urduText: ur || undefined,
          englishText: en || undefined,
          reference: legacy.ref?.trim() || undefined,
          href,
          savedAt,
          updatedAt: savedAt,
          viewCount: 0,
        };
        byCanonical.set(canonicalKey, targetItem);
        newItems.push(targetItem);
        migrated += 1;
      }

      const defaultColId = defaultCollectionIdForKind(kind);
      const linkKey = `${defaultColId}::${targetItem.id}`;
      if (!existingLinkSet.has(linkKey)) {
        existingLinkSet.add(linkKey);
        newLinks.push({
          collectionId: defaultColId,
          itemId: targetItem.id,
          addedAt: savedAt,
        });
      }
    }

    db = {
      ...db,
      items: newItems,
      collectionItems: newLinks,
      legacyMigratedAt: db.legacyMigratedAt ?? now,
      migratedCount: (db.migratedCount ?? 0) + migrated,
    };

    writeStoredJson(COLLECTION_DB_STORAGE_KEY, db);
    // Clear legacy bookmarks after safe migration so no legacy shadow store lingers
    try {
      localStorage.removeItem(LEGACY_BOOKMARKS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  } else if (!existingRaw) {
    writeStoredJson(COLLECTION_DB_STORAGE_KEY, db);
  }

  return db;
}

export function persistCollectionDb(db: CollectionDatabase): void {
  writeStoredJson(COLLECTION_DB_STORAGE_KEY, db);
}

export function upsertTagsOnDb(
  db: CollectionDatabase,
  itemId: string,
  tagNames: string[],
  now = Date.now()
): { tags: CollectionTag[]; itemTags: ItemTagLink[] } {
  const cleanedNames: Array<{ name: string; norm: string }> = [];
  const seenNorm = new Set<string>();

  for (const raw of tagNames) {
    const clean = raw.trim().replace(/^#/, '').replace(/\s+/g, ' ');
    const norm = normalizeTagName(clean);
    if (!norm || seenNorm.has(norm)) continue;
    seenNorm.add(norm);
    cleanedNames.push({ name: clean, norm });
  }

  const nextTags = [...db.tags];
  const tagIdsForItem: string[] = [];

  for (const entry of cleanedNames) {
    let existing = nextTags.find((t) => t.normalizedName === entry.norm);
    if (!existing) {
      existing = {
        id: createId('tag'),
        name: entry.name,
        normalizedName: entry.norm,
        createdAt: now,
      };
      nextTags.push(existing);
    }
    tagIdsForItem.push(existing.id);
  }

  const remainingLinks = db.itemTags.filter((tl) => tl.itemId !== itemId);
  const newLinks = tagIdsForItem.map((tagId) => ({ itemId, tagId }));
  return {
    tags: nextTags,
    itemTags: [...remainingLinks, ...newLinks],
  };
}

export function saveOrUpdateItemInDb(
  db: CollectionDatabase,
  input: SaveToCollectionInput,
  now = Date.now()
): { db: CollectionDatabase; item: SavedCollectionItem; created: boolean } {
  const { draft, collectionIds, noteText, tagNames } = input;
  const targetColIds = Array.from(
    new Set(
      collectionIds.filter((id) => db.collections.some((c) => c.id === id))
    )
  );

  const existingIdx = db.items.findIndex((i) => i.canonicalKey === draft.canonicalKey);
  const created = existingIdx === -1;

  let item: SavedCollectionItem;
  const nextItems = [...db.items];
  if (created) {
    item = {
      id: input.preferredId || createId('itm'),
      ...draft,
      savedAt: now,
      updatedAt: now,
      viewCount: 0,
    };
    nextItems.unshift(item);
  } else {
    const existing = nextItems[existingIdx];
    item = {
      ...existing,
      title: draft.title || existing.title,
      titleUr: draft.titleUr ?? existing.titleUr,
      subtitle: draft.subtitle ?? existing.subtitle,
      subtitleUr: draft.subtitleUr ?? existing.subtitleUr,
      arabicText: draft.arabicText ?? existing.arabicText,
      urduText: draft.urduText ?? existing.urduText,
      englishText: draft.englishText ?? existing.englishText,
      transliteration: draft.transliteration ?? existing.transliteration,
      reference: draft.reference ?? existing.reference,
      grade: draft.grade ?? existing.grade,
      gradeCategory: draft.gradeCategory ?? existing.gradeCategory,
      gradeBy: draft.gradeBy ?? existing.gradeBy,
      audioUrl: draft.audioUrl ?? existing.audioUrl,
      href: draft.href || existing.href,
      aiGenerated: draft.aiGenerated ?? existing.aiGenerated,
      aiNotice: draft.aiNotice ?? existing.aiNotice,
      metadata: draft.metadata ?? existing.metadata,
      updatedAt: now,
    };
    nextItems[existingIdx] = item;
  }

  // Ensure at least the default collection if brand new item with empty selection
  const finalColIds =
    created && targetColIds.length === 0
      ? [defaultCollectionIdForKind(draft.kind)]
      : targetColIds;

  // Replace collection memberships for this item (preserving original addedAt for kept links)
  const existingAddedAtMap = new Map<string, number>();
  const otherItemLinks = db.collectionItems.filter((l) => {
    if (l.itemId === item.id) {
      existingAddedAtMap.set(l.collectionId, l.addedAt);
      return false;
    }
    return true;
  });

  const updatedLinksForItem: CollectionItemLink[] = finalColIds.map((colId) => ({
    collectionId: colId,
    itemId: item.id,
    addedAt: existingAddedAtMap.get(colId) ?? now,
  }));

  // Personal note handling (strictly stored in db.notes)
  let nextNotes = [...db.notes];
  if (noteText !== undefined) {
    const trimmed = noteText.trim();
    const noteIdx = nextNotes.findIndex((n) => n.itemId === item.id);
    if (!trimmed) {
      if (noteIdx !== -1) {
        nextNotes.splice(noteIdx, 1);
      }
    } else if (noteIdx !== -1) {
      nextNotes[noteIdx] = {
        ...nextNotes[noteIdx],
        text: trimmed,
        updatedAt: now,
      };
    } else {
      nextNotes.push({
        id: createId('note'),
        itemId: item.id,
        text: trimmed,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  let nextTags = db.tags;
  let nextItemTags = db.itemTags;
  if (tagNames !== undefined) {
    const res = upsertTagsOnDb(db, item.id, tagNames, now);
    nextTags = res.tags;
    nextItemTags = res.itemTags;
  }

  return {
    created,
    item,
    db: {
      ...db,
      items: nextItems,
      collectionItems: [...otherItemLinks, ...updatedLinksForItem],
      notes: nextNotes,
      tags: nextTags,
      itemTags: nextItemTags,
    },
  };
}

export function deleteCollectionFromDb(
  db: CollectionDatabase,
  collectionId: string,
  options?: { deleteOrphanedItems?: boolean }
): CollectionDatabase {
  const target = db.collections.find((c) => c.id === collectionId);
  if (!target || target.isSystem) return db;

  const remainingCollections = db.collections.filter((c) => c.id !== collectionId);
  const remainingLinks = db.collectionItems.filter((l) => l.collectionId !== collectionId);

  if (!options?.deleteOrphanedItems) {
    // Keep all items (even if uncategorized, or in other collections) safely
    return {
      ...db,
      collections: remainingCollections,
      collectionItems: remainingLinks,
    };
  }

  // Only remove items that belong to zero remaining collections
  const linkedItemIds = new Set(remainingLinks.map((l) => l.itemId));
  const remainingItems = db.items.filter((i) => linkedItemIds.has(i.id));
  const remainingItemIds = new Set(remainingItems.map((i) => i.id));
  return {
    ...db,
    collections: remainingCollections,
    collectionItems: remainingLinks,
    items: remainingItems,
    notes: db.notes.filter((n) => remainingItemIds.has(n.itemId)),
    itemTags: db.itemTags.filter((tl) => remainingItemIds.has(tl.itemId)),
  };
}

export function deleteSavedItemFromDb(
  db: CollectionDatabase,
  itemId: string
): CollectionDatabase {
  return {
    ...db,
    items: db.items.filter((i) => i.id !== itemId),
    collectionItems: db.collectionItems.filter((l) => l.itemId !== itemId),
    notes: db.notes.filter((n) => n.itemId !== itemId),
    itemTags: db.itemTags.filter((tl) => tl.itemId !== itemId),
  };
}

export function filterAndSortItems(params: {
  db: CollectionDatabase;
  selectedCollectionId?: string | null;
  smartFilter?: CollectionSmartFilter;
  query?: string;
  kindFilter?: CollectionContentKind | 'all';
  tagIdFilter?: string | 'all';
  hasNoteOnly?: boolean;
  sortBy?: CollectionSortBy;
}): SavedCollectionItem[] {
  const {
    db,
    selectedCollectionId,
    smartFilter = 'all',
    query = '',
    kindFilter = 'all',
    tagIdFilter = 'all',
    hasNoteOnly = false,
    sortBy = db.settings.sortBy,
  } = params;

  const noteByItem = new Map<string, PersonalNoteRecord>();
  for (const n of db.notes) noteByItem.set(n.itemId, n);

  const tagMap = new Map<string, CollectionTag>();
  for (const t of db.tags) tagMap.set(t.id, t);

  const tagIdsByItem = new Map<string, Set<string>>();
  for (const tl of db.itemTags) {
    let set = tagIdsByItem.get(tl.itemId);
    if (!set) {
      set = new Set();
      tagIdsByItem.set(tl.itemId, set);
    }
    set.add(tl.tagId);
  }

  const colIdsByItem = new Map<string, Set<string>>();
  for (const link of db.collectionItems) {
    let set = colIdsByItem.get(link.itemId);
    if (!set) {
      set = new Set();
      colIdsByItem.set(link.itemId, set);
    }
    set.add(link.collectionId);
  }

  const colNameById = new Map<string, string>();
  for (const col of db.collections) colNameById.set(col.id, `${col.name} ${col.nameUr ?? ''}`);

  const q = query.trim().toLowerCase();
  const qRaw = query.trim();

  let list = db.items.filter((item) => {
    if (selectedCollectionId && selectedCollectionId !== 'all') {
      if (selectedCollectionId === 'uncategorized') {
        const cols = colIdsByItem.get(item.id);
        if (cols && cols.size > 0) return false;
      } else {
        const cols = colIdsByItem.get(item.id);
        if (!cols || !cols.has(selectedCollectionId)) return false;
      }
    }

    if (kindFilter !== 'all' && item.kind !== kindFilter) return false;

    const itemTagIds = tagIdsByItem.get(item.id);
    if (tagIdFilter !== 'all') {
      if (!itemTagIds || !itemTagIds.has(tagIdFilter)) return false;
    }

    const note = noteByItem.get(item.id);
    if (hasNoteOnly && !note?.text.trim()) return false;

    if (smartFilter === 'favorites' && !item.isFavorite) return false;
    if (smartFilter === 'recent-opened' && !item.lastOpenedAt) return false;
    if (smartFilter === 'most-viewed' && item.viewCount <= 0) return false;
    if (smartFilter === 'untagged' && itemTagIds && itemTagIds.size > 0) return false;

    if (!q) return true;

    const itemTagsText = Array.from(itemTagIds ?? [])
      .map((tid) => tagMap.get(tid)?.name ?? '')
      .join(' ');
    const itemColsText = Array.from(colIdsByItem.get(item.id) ?? [])
      .map((cid) => colNameById.get(cid) ?? '')
      .join(' ');

    const haystack = [
      item.title,
      item.titleUr,
      item.subtitle,
      item.subtitleUr,
      item.arabicText,
      item.urduText,
      item.englishText,
      item.transliteration,
      item.reference,
      item.grade,
      item.gradeBy,
      note?.text,
      itemTagsText,
      itemColsText,
    ]
      .filter(Boolean)
      .join('\n');

    return haystack.toLowerCase().includes(q) || haystack.includes(qRaw);
  });

  // Smart sort overrides when viewing smart collections
  if (smartFilter === 'recent-saved') {
    list = [...list].sort((a, b) => b.savedAt - a.savedAt).slice(0, 30);
    return list;
  }
  if (smartFilter === 'recent-opened') {
    list = [...list].sort((a, b) => (b.lastOpenedAt ?? 0) - (a.lastOpenedAt ?? 0)).slice(0, 30);
    return list;
  }
  if (smartFilter === 'most-viewed') {
    list = [...list].sort((a, b) => b.viewCount - a.viewCount || b.savedAt - a.savedAt).slice(0, 30);
    return list;
  }
  if (smartFilter === 'recently-updated') {
    list = [...list].sort((a, b) => {
      const aUpd = Math.max(a.updatedAt, noteByItem.get(a.id)?.updatedAt ?? 0);
      const bUpd = Math.max(b.updatedAt, noteByItem.get(b.id)?.updatedAt ?? 0);
      return bUpd - aUpd;
    });
    return list;
  }

  return [...list].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return a.savedAt - b.savedAt;
      case 'title':
        return a.title.localeCompare(b.title);
      case 'lastOpened':
        return (b.lastOpenedAt ?? 0) - (a.lastOpenedAt ?? 0) || b.savedAt - a.savedAt;
      case 'mostViewed':
        return b.viewCount - a.viewCount || b.savedAt - a.savedAt;
      case 'newest':
      default:
        return b.savedAt - a.savedAt;
    }
  });
}

export function buildBackupJson(db: CollectionDatabase): string {
  const envelope: CollectionBackupEnvelope = {
    app: 'Al-Noor Islamic Companion',
    backupFormat: 'alnoor-collection-v1',
    exportedAt: new Date().toISOString(),
    data: db,
  };
  return JSON.stringify(envelope, null, 2);
}

export function parseAndImportBackupJson(
  currentDb: CollectionDatabase,
  rawJson: string,
  mode: 'merge' | 'replace'
):
  | { ok: true; db: CollectionDatabase; importedItems: number; importedCollections: number }
  | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Invalid JSON file. Please select a valid Al-Noor backup file.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Unrecognized backup structure.' };
  }

  const env = parsed as Partial<CollectionBackupEnvelope>;
  const dataPayload =
    env.backupFormat === 'alnoor-collection-v1' && env.data
      ? env.data
      : ('items' in parsed && 'collections' in parsed ? parsed : null);

  if (!dataPayload) {
    return {
      ok: false,
      error: 'This file does not match the Al-Noor Collection backup schema.',
    };
  }

  const incoming = sanitizeDatabase(dataPayload);

  if (mode === 'replace') {
    return {
      ok: true,
      db: {
        ...incoming,
        legacyMigratedAt: currentDb.legacyMigratedAt ?? incoming.legacyMigratedAt,
      },
      importedItems: incoming.items.length,
      importedCollections: incoming.collections.length,
    };
  }

  // Merge safely without overwriting or duplicating items
  const now = Date.now();
  const mergedCols = [...currentDb.collections];
  const colIdMap = new Map<string, string>();
  let importedCollections = 0;

  for (const col of incoming.collections) {
    const existingById = mergedCols.find((c) => c.id === col.id);
    if (existingById) {
      colIdMap.set(col.id, existingById.id);
      continue;
    }
    const existingByName = mergedCols.find(
      (c) => c.name.trim().toLowerCase() === col.name.trim().toLowerCase()
    );
    if (existingByName) {
      colIdMap.set(col.id, existingByName.id);
      continue;
    }
    mergedCols.push(col);
    colIdMap.set(col.id, col.id);
    importedCollections += 1;
  }

  const mergedItems = [...currentDb.items];
  const itemByCanonical = new Map<string, SavedCollectionItem>();
  for (const it of mergedItems) itemByCanonical.set(it.canonicalKey, it);
  const itemIdMap = new Map<string, string>();
  let importedItems = 0;

  for (const incItem of incoming.items) {
    const existing = itemByCanonical.get(incItem.canonicalKey);
    if (existing) {
      itemIdMap.set(incItem.id, existing.id);
    } else {
      mergedItems.push(incItem);
      itemByCanonical.set(incItem.canonicalKey, incItem);
      itemIdMap.set(incItem.id, incItem.id);
      importedItems += 1;
    }
  }

  const linkSet = new Set(
    currentDb.collectionItems.map((l) => `${l.collectionId}::${l.itemId}`)
  );
  const mergedLinks = [...currentDb.collectionItems];
  for (const link of incoming.collectionItems) {
    const mappedCol = colIdMap.get(link.collectionId);
    const mappedItem = itemIdMap.get(link.itemId);
    if (!mappedCol || !mappedItem) continue;
    const key = `${mappedCol}::${mappedItem}`;
    if (!linkSet.has(key)) {
      linkSet.add(key);
      mergedLinks.push({ collectionId: mappedCol, itemId: mappedItem, addedAt: link.addedAt || now });
    }
  }

  const mergedNotes = [...currentDb.notes];
  const noteByItem = new Set(mergedNotes.map((n) => n.itemId));
  for (const note of incoming.notes) {
    const mappedItem = itemIdMap.get(note.itemId);
    if (!mappedItem || noteByItem.has(mappedItem)) continue;
    noteByItem.add(mappedItem);
    mergedNotes.push({ ...note, itemId: mappedItem });
  }

  const mergedTags = [...currentDb.tags];
  const tagByNorm = new Map<string, CollectionTag>();
  for (const t of mergedTags) tagByNorm.set(t.normalizedName, t);
  const tagIdMap = new Map<string, string>();
  for (const incTag of incoming.tags) {
    const existing = tagByNorm.get(incTag.normalizedName);
    if (existing) {
      tagIdMap.set(incTag.id, existing.id);
    } else {
      mergedTags.push(incTag);
      tagByNorm.set(incTag.normalizedName, incTag);
      tagIdMap.set(incTag.id, incTag.id);
    }
  }

  const tagLinkSet = new Set(currentDb.itemTags.map((tl) => `${tl.itemId}::${tl.tagId}`));
  const mergedItemTags = [...currentDb.itemTags];
  for (const tl of incoming.itemTags) {
    const mappedItem = itemIdMap.get(tl.itemId);
    const mappedTag = tagIdMap.get(tl.tagId);
    if (!mappedItem || !mappedTag) continue;
    const key = `${mappedItem}::${mappedTag}`;
    if (!tagLinkSet.has(key)) {
      tagLinkSet.add(key);
      mergedItemTags.push({ itemId: mappedItem, tagId: mappedTag });
    }
  }

  return {
    ok: true,
    importedItems,
    importedCollections,
    db: {
      ...currentDb,
      collections: mergedCols.sort((a, b) => a.sortOrder - b.sortOrder),
      items: mergedItems,
      collectionItems: mergedLinks,
      notes: mergedNotes,
      tags: mergedTags,
      itemTags: mergedItemTags,
    },
  };
}

export function formatCollectionItemsAsText(
  items: SavedCollectionItem[],
  notesByItemId: Map<string, PersonalNoteRecord>,
  options: { heading?: string; includePersonalNotes?: boolean } = {}
): string {
  const lines: string[] = [
    options.heading || 'Al-Noor — My Islamic Collection',
    `Exported: ${new Date().toLocaleString()}`,
    '========================================',
    '',
  ];

  items.forEach((item, idx) => {
    lines.push(`${idx + 1}. [${getKindLabel(item.kind, 'en')}] ${item.title}`);
    if (item.subtitle) lines.push(`   ${item.subtitle}`);
    if (item.aiGenerated) {
      lines.push('   [Notice: AI-Generated Answer — not direct scripture/fatwa]');
    }
    if (item.grade) {
      lines.push(`   Authenticity Status: ${item.grade}${item.gradeBy ? ` (${item.gradeBy})` : ''}`);
    }
    if (item.arabicText) {
      lines.push('');
      lines.push(item.arabicText);
    }
    if (item.urduText) {
      lines.push('');
      lines.push(item.urduText);
    }
    if (item.englishText) {
      lines.push('');
      lines.push(item.englishText);
    }
    if (item.reference) {
      lines.push(`   Reference: ${item.reference}`);
    }
    if (options.includePersonalNotes !== false) {
      const note = notesByItemId.get(item.id);
      if (note?.text.trim()) {
        lines.push(`   Personal Note (User Reflection): ${note.text.trim()}`);
      }
    }
    lines.push('');
    lines.push('----------------------------------------');
    lines.push('');
  });

  return lines.join('\n');
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildPrintableHtmlDocument(
  items: SavedCollectionItem[],
  notesByItemId: Map<string, PersonalNoteRecord>,
  options: { heading?: string; includePersonalNotes?: boolean } = {}
): string {
  const title = options.heading || 'Al-Noor — My Islamic Collection';
  const cardsHtml = items
    .map((item, idx) => {
      const note = options.includePersonalNotes !== false ? notesByItemId.get(item.id) : undefined;
      return `
      <article class="card">
        <div class="meta">
          <span class="badge">${idx + 1}. ${escapeHtml(getKindLabel(item.kind, 'en'))}</span>
          ${item.grade ? `<span class="badge">${escapeHtml(item.grade)}</span>` : ''}
          ${item.aiGenerated ? `<span class="badge warn">AI-Generated Answer</span>` : ''}
        </div>
        <h2>${escapeHtml(item.title)}</h2>
        ${item.subtitle ? `<p class="sub">${escapeHtml(item.subtitle)}</p>` : ''}
        ${item.arabicText ? `<p class="arabic" dir="rtl">${escapeHtml(item.arabicText)}</p>` : ''}
        ${item.urduText ? `<p class="urdu" dir="rtl">${escapeHtml(item.urduText)}</p>` : ''}
        ${item.englishText ? `<p class="english" dir="ltr">${escapeHtml(item.englishText)}</p>` : ''}
        ${item.reference ? `<p class="ref">Reference: ${escapeHtml(item.reference)}</p>` : ''}
        ${
          note?.text.trim()
            ? `<div class="note"><strong>Personal Reflection / Note (Not Original Text):</strong><p>${escapeHtml(
                note.text.trim()
              )}</p></div>`
            : ''
        }
      </article>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #16201c; background: #faf7ee; margin: 24px; line-height: 1.6; }
  h1 { font-size: 20px; margin: 0 0 4px; color: #0f5c43; }
  .stamp { font-size: 12px; color: #5a6861; margin-bottom: 20px; }
  .card { background: #fffefa; border: 1px solid #d9d2bf; border-radius: 12px; padding: 16px; margin-bottom: 14px; page-break-inside: avoid; }
  .meta { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  .badge { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #eaf4ef; color: #0f5c43; }
  .badge.warn { background: #fef3c7; color: #92400e; }
  h2 { font-size: 15px; margin: 0 0 4px; }
  .sub { font-size: 12px; color: #5a6861; margin: 0 0 10px; }
  .arabic { font-size: 22px; line-height: 2.1; text-align: right; margin: 10px 0; font-family: "Amiri", "Scheherazade New", serif; }
  .urdu { font-size: 15px; line-height: 2; text-align: right; margin: 8px 0; }
  .english { font-size: 13px; color: #2b3832; margin: 8px 0; }
  .ref { font-size: 11px; font-weight: 600; color: #5a6861; margin-top: 8px; }
  .note { margin-top: 10px; padding: 10px 12px; border-left: 3px solid #c69738; background: #fbf6e8; border-radius: 6px; font-size: 12px; }
  .note p { margin: 4px 0 0; white-space: pre-wrap; }
  @media print { body { background: #fff; margin: 12mm; } }
</style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="stamp">Exported from Al-Noor Islamic Companion · ${escapeHtml(
    new Date().toLocaleDateString()
  )} · ${items.length} items</div>
  ${cardsHtml}
</body>
</html>`;
}
