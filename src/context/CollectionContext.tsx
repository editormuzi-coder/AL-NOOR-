import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  buildBackupJson,
  createId,
  defaultCollectionIdForKind,
  deleteCollectionFromDb,
  deleteSavedItemFromDb,
  loadAndMigrateCollectionDb,
  parseAndImportBackupJson,
  persistCollectionDb,
  saveOrUpdateItemInDb,
  upsertTagsOnDb,
} from '@/src/lib/collectionStore';
import type {
  CollectionCategoryTone,
  CollectionDatabase,
  CollectionSettings,
  CollectionTag,
  PersonalNoteRecord,
  SavedCollectionItem,
  SaveToCollectionDraft,
  SaveToCollectionInput,
  UserCollection,
} from '@/src/lib/collectionTypes';
import type {
  CardAspectRatio,
  CardStudioPayload,
} from '@/src/lib/cardStudioTypes';
import {
  deleteCreatedCardAsset,
  deleteCreatedCardAssetsBulk,
  saveCreatedCardAsset,
} from '@/src/lib/offlineDb';
import { useApp } from './AppContext';
import { useBackHandler } from '@/src/lib/backNavigation';

interface CollectionContextValue {
  db: CollectionDatabase;
  collections: UserCollection[];
  items: SavedCollectionItem[];
  tags: CollectionTag[];
  settings: CollectionSettings;
  notesByItemId: Map<string, PersonalNoteRecord>;
  collectionIdsByItemId: Map<string, string[]>;
  tagIdsByItemId: Map<string, string[]>;
  itemCountByCollectionId: Map<string, number>;
  isItemSaved: (canonicalKey: string) => boolean;
  getSavedItemByCanonicalKey: (canonicalKey: string) => SavedCollectionItem | undefined;
  openSaveModal: (draft: SaveToCollectionDraft) => void;
  closeSaveModal: () => void;
  activeSaveDraft: SaveToCollectionDraft | null;
  saveToCollections: (input: SaveToCollectionInput) => {
    item: SavedCollectionItem;
    created: boolean;
  };
  unlinkItemFromCollection: (itemId: string, collectionId: string) => void;
  deleteSavedItem: (itemId: string) => void;
  bulkAssignCollections: (itemIds: string[], collectionId: string, mode: 'add' | 'remove') => void;
  bulkAddTag: (itemIds: string[], tagName: string) => void;
  bulkDeleteItems: (itemIds: string[]) => void;
  createCollection: (input: {
    name: string;
    description?: string;
    icon?: string;
    tone?: CollectionCategoryTone;
  }) => UserCollection;
  updateCollection: (
    collectionId: string,
    patch: Partial<Pick<UserCollection, 'name' | 'description' | 'icon' | 'tone'>>
  ) => void;
  reorderCollection: (collectionId: string, direction: -1 | 1) => void;
  deleteCollection: (collectionId: string, deleteOrphanedItems?: boolean) => void;
  savePersonalNote: (itemId: string, text: string) => void;
  saveStandaloneNote: (input: {
    canonicalKey?: string;
    title: string;
    text: string;
    folderIds?: string[];
  }) => SavedCollectionItem;
  saveCreatedCardToCollection: (input: {
    payload: CardStudioPayload;
    aspectRatio: CardAspectRatio;
    width: number;
    height: number;
    imageBlob: Blob;
    thumbBlob: Blob;
  }) => Promise<{ item: SavedCollectionItem; created: boolean }>;
  setItemTags: (itemId: string, tagNames: string[]) => void;
  toggleFavoriteItem: (itemId: string) => void;
  recordItemOpened: (itemId: string) => void;
  updateCollectionSettings: (patch: Partial<CollectionSettings>) => void;
  exportBackupJson: () => string;
  importBackupJson: (
    rawJson: string,
    mode: 'merge' | 'replace'
  ) => { ok: true; importedItems: number; importedCollections: number } | { ok: false; error: string };
}

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({ children }: { children: React.ReactNode }) {
  const { showToast, lang } = useApp();
  const [db, setDb] = useState<CollectionDatabase>(() => loadAndMigrateCollectionDb());
  const [activeSaveDraft, setActiveSaveDraft] = useState<SaveToCollectionDraft | null>(null);

  useBackHandler(Boolean(activeSaveDraft), () => setActiveSaveDraft(null));

  useEffect(() => {
    persistCollectionDb(db);
  }, [db]);

  // Surface a helpful one-time notice if legacy bookmarks were automatically migrated on load
  useEffect(() => {
    const flagKey = 'alnoor:legacy-bookmark-toast-shown';
    try {
      if (db.migratedCount && db.migratedCount > 0 && !sessionStorage.getItem(flagKey)) {
        sessionStorage.setItem(flagKey, '1');
        showToast(
          lang === 'ur'
            ? `${db.migratedCount} پرانے بُک مارکس "میرا اسلامی مجموعہ" میں منتقل ہو گئے`
            : `Migrated ${db.migratedCount} saved bookmark${db.migratedCount === 1 ? '' : 's'} into My Islamic Collection`
        );
      }
    } catch {
      // ignore sessionStorage error
    }
    // run once after mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const itemByCanonicalKey = useMemo(() => {
    const map = new Map<string, SavedCollectionItem>();
    for (const it of db.items) map.set(it.canonicalKey, it);
    return map;
  }, [db.items]);

  const notesByItemId = useMemo(() => {
    const map = new Map<string, PersonalNoteRecord>();
    for (const n of db.notes) map.set(n.itemId, n);
    return map;
  }, [db.notes]);

  const collectionIdsByItemId = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const link of db.collectionItems) {
      const list = map.get(link.itemId) ?? [];
      list.push(link.collectionId);
      map.set(link.itemId, list);
    }
    return map;
  }, [db.collectionItems]);

  const tagIdsByItemId = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const tl of db.itemTags) {
      const list = map.get(tl.itemId) ?? [];
      list.push(tl.tagId);
      map.set(tl.itemId, list);
    }
    return map;
  }, [db.itemTags]);

  const itemCountByCollectionId = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of db.collections) map.set(c.id, 0);
    for (const link of db.collectionItems) {
      map.set(link.collectionId, (map.get(link.collectionId) ?? 0) + 1);
    }
    return map;
  }, [db.collections, db.collectionItems]);

  const isItemSaved = useCallback(
    (canonicalKey: string) => itemByCanonicalKey.has(canonicalKey),
    [itemByCanonicalKey]
  );

  const getSavedItemByCanonicalKey = useCallback(
    (canonicalKey: string) => itemByCanonicalKey.get(canonicalKey),
    [itemByCanonicalKey]
  );

  const openSaveModal = useCallback((draft: SaveToCollectionDraft) => {
    setActiveSaveDraft(draft);
  }, []);

  const closeSaveModal = useCallback(() => {
    setActiveSaveDraft(null);
  }, []);

  const saveToCollections = useCallback((input: SaveToCollectionInput) => {
    let outcome: { item: SavedCollectionItem; created: boolean } | null = null;
    setDb((prev) => {
      const res = saveOrUpdateItemInDb(prev, input);
      outcome = { item: res.item, created: res.created };
      return res.db;
    });
    return (
      outcome ?? {
        item: {
          ...input.draft,
          id: 'temp',
          savedAt: Date.now(),
          updatedAt: Date.now(),
          viewCount: 0,
        },
        created: true,
      }
    );
  }, []);

  const unlinkItemFromCollection = useCallback((itemId: string, collectionId: string) => {
    setDb((prev) => ({
      ...prev,
      collectionItems: prev.collectionItems.filter(
        (l) => !(l.itemId === itemId && l.collectionId === collectionId)
      ),
    }));
  }, []);

  const deleteSavedItem = useCallback((itemId: string) => {
    setDb((prev) => deleteSavedItemFromDb(prev, itemId));
    void deleteCreatedCardAsset(itemId);
  }, []);

  const bulkAssignCollections = useCallback(
    (itemIds: string[], collectionId: string, mode: 'add' | 'remove') => {
      const idSet = new Set(itemIds);
      const now = Date.now();
      setDb((prev) => {
        if (!prev.collections.some((c) => c.id === collectionId)) return prev;
        if (mode === 'remove') {
          return {
            ...prev,
            collectionItems: prev.collectionItems.filter(
              (l) => !(l.collectionId === collectionId && idSet.has(l.itemId))
            ),
          };
        }
        const existing = new Set(
          prev.collectionItems.map((l) => `${l.collectionId}::${l.itemId}`)
        );
        const nextLinks = [...prev.collectionItems];
        for (const itemId of itemIds) {
          const key = `${collectionId}::${itemId}`;
          if (!existing.has(key)) {
            existing.add(key);
            nextLinks.push({ collectionId, itemId, addedAt: now });
          }
        }
        return { ...prev, collectionItems: nextLinks };
      });
    },
    []
  );

  const bulkAddTag = useCallback((itemIds: string[], tagName: string) => {
    const clean = tagName.trim().replace(/^#/, '').replace(/\s+/g, ' ');
    if (!clean) return;
    const now = Date.now();
    setDb((prev) => {
      let next = prev;
      for (const itemId of itemIds) {
        const currentTagIds = next.itemTags.filter((tl) => tl.itemId === itemId).map((tl) => tl.tagId);
        const currentNames = currentTagIds
          .map((tid) => next.tags.find((t) => t.id === tid)?.name ?? '')
          .filter(Boolean);
        const res = upsertTagsOnDb(next, itemId, [...currentNames, clean], now);
        next = { ...next, tags: res.tags, itemTags: res.itemTags };
      }
      return next;
    });
  }, []);

  const bulkDeleteItems = useCallback((itemIds: string[]) => {
    const idSet = new Set(itemIds);
    setDb((prev) => ({
      ...prev,
      items: prev.items.filter((i) => !idSet.has(i.id)),
      collectionItems: prev.collectionItems.filter((l) => !idSet.has(l.itemId)),
      notes: prev.notes.filter((n) => !idSet.has(n.itemId)),
      itemTags: prev.itemTags.filter((tl) => !idSet.has(tl.itemId)),
    }));
    void deleteCreatedCardAssetsBulk(itemIds);
  }, []);

  const createCollection = useCallback(
    (input: {
      name: string;
      description?: string;
      icon?: string;
      tone?: CollectionCategoryTone;
    }) => {
      const now = Date.now();
      const created: UserCollection = {
        id: createId('col'),
        name: input.name.trim() || 'Untitled Collection',
        description: (input.description ?? '').trim(),
        icon: input.icon || 'ri-folder-3-line',
        tone: input.tone || 'primary',
        isSystem: false,
        sortOrder: 999,
        createdAt: now,
        updatedAt: now,
      };
      setDb((prev) => ({
        ...prev,
        collections: [
          ...prev.collections,
          { ...created, sortOrder: prev.collections.length + 1 },
        ],
      }));
      return created;
    },
    []
  );

  const updateCollection = useCallback(
    (
      collectionId: string,
      patch: Partial<Pick<UserCollection, 'name' | 'description' | 'icon' | 'tone'>>
    ) => {
      const now = Date.now();
      setDb((prev) => ({
        ...prev,
        collections: prev.collections.map((c) =>
          c.id === collectionId
            ? {
                ...c,
                ...(patch.name !== undefined ? { name: patch.name.trim() || c.name } : {}),
                ...(patch.description !== undefined ? { description: patch.description.trim() } : {}),
                ...(patch.icon !== undefined ? { icon: patch.icon } : {}),
                ...(patch.tone !== undefined ? { tone: patch.tone } : {}),
                updatedAt: now,
              }
            : c
        ),
      }));
    },
    []
  );

  const reorderCollection = useCallback((collectionId: string, direction: -1 | 1) => {
    setDb((prev) => {
      const sorted = [...prev.collections].sort(
        (a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt
      );
      const idx = sorted.findIndex((c) => c.id === collectionId);
      const targetIdx = idx + direction;
      if (idx === -1 || targetIdx < 0 || targetIdx >= sorted.length) return prev;
      [sorted[idx], sorted[targetIdx]] = [sorted[targetIdx], sorted[idx]];
      return {
        ...prev,
        collections: sorted.map((c, i) => ({ ...c, sortOrder: i + 1 })),
      };
    });
  }, []);

  const deleteCollection = useCallback((collectionId: string, deleteOrphanedItems = false) => {
    setDb((prev) =>
      deleteCollectionFromDb(prev, collectionId, { deleteOrphanedItems })
    );
  }, []);

  const savePersonalNote = useCallback((itemId: string, text: string) => {
    const now = Date.now();
    const trimmed = text.trim();
    setDb((prev) => {
      const nextNotes = [...prev.notes];
      const idx = nextNotes.findIndex((n) => n.itemId === itemId);
      if (!trimmed) {
        if (idx !== -1) nextNotes.splice(idx, 1);
      } else if (idx !== -1) {
        nextNotes[idx] = { ...nextNotes[idx], text: trimmed, updatedAt: now };
      } else {
        nextNotes.push({
          id: createId('note'),
          itemId,
          text: trimmed,
          createdAt: now,
          updatedAt: now,
        });
      }
      return {
        ...prev,
        notes: nextNotes,
        items: prev.items.map((it) => (it.id === itemId ? { ...it, updatedAt: now } : it)),
      };
    });
  }, []);

  const saveCreatedCardToCollection = useCallback(
    async (input: {
      payload: CardStudioPayload;
      aspectRatio: CardAspectRatio;
      width: number;
      height: number;
      imageBlob: Blob;
      thumbBlob: Blob;
    }): Promise<{ item: SavedCollectionItem; created: boolean }> => {
      const { payload, aspectRatio, width, height, imageBlob, thumbBlob } = input;
      const now = Date.now();

      let canonicalKey: string;
      let draft: SaveToCollectionDraft;

      if (payload.category === 'quran') {
        canonicalKey = `card:quran:${payload.surahId}:${payload.ayahNumber}:${aspectRatio}:${payload.translationLang}:${payload.urduEditionId}`;
        draft = {
          canonicalKey,
          kind: 'card',
          title: `${payload.surahName} · ${payload.surahId}:${payload.ayahNumber}`,
          titleUr: `${payload.surahArabic} · ${payload.surahId}:${payload.ayahNumber}`,
          subtitle: `Quran Card · ${aspectRatio} (${width}×${height})`,
          subtitleUr: `قرآنی کارڈ · ${aspectRatio} (${width}×${height})`,
          arabicText: payload.arabicText,
          urduText: payload.translationUr,
          englishText: payload.translationEn,
          transliteration: payload.translationRoman,
          reference: `${payload.surahName} ${payload.surahId}:${payload.ayahNumber}`,
          href: '/features/card-studio',
          metadata: {
            cardCategory: 'quran',
            aspectRatio,
            exportWidth: width,
            exportHeight: height,
            translationLang: payload.translationLang,
            urduEditionId: payload.urduEditionId,
            cardPayloadJson: JSON.stringify(payload),
          },
        };
      } else if (payload.category === 'hadith') {
        canonicalKey = `card:hadith:${payload.collectionId}:${payload.hadithId}:${aspectRatio}:${payload.translationLang}:${payload.includeArabic ? 'ar1' : 'ar0'}`;
        draft = {
          canonicalKey,
          kind: 'card',
          title: `${payload.bookName} · #${payload.hadithNumber}`,
          titleUr: `${payload.bookNameUr} · #${payload.hadithNumber}`,
          subtitle: `Hadith Card · ${aspectRatio} (${width}×${height})`,
          subtitleUr: `حدیث کارڈ · ${aspectRatio} (${width}×${height})`,
          arabicText: payload.includeArabic ? payload.arabicText : undefined,
          urduText: payload.translationUr,
          englishText: payload.translationEn,
          reference: payload.reference || `${payload.bookName} #${payload.hadithNumber}`,
          grade: payload.grade,
          gradeCategory: payload.gradeCategory,
          gradeBy: payload.gradeBy,
          href: '/features/card-studio',
          metadata: {
            cardCategory: 'hadith',
            aspectRatio,
            exportWidth: width,
            exportHeight: height,
            translationLang: payload.translationLang,
            includeArabic: payload.includeArabic,
            cardPayloadJson: JSON.stringify(payload),
          },
        };
      } else {
        canonicalKey = `card:dua:${payload.duaId}:${aspectRatio}:${payload.translationLang}`;
        draft = {
          canonicalKey,
          kind: 'card',
          title: payload.title || payload.titleUr || 'Masnoon Dua',
          titleUr: payload.titleUr || payload.title || 'مسنون دعا',
          subtitle: `Dua Card · ${aspectRatio} (${width}×${height})`,
          subtitleUr: `مسنون دعا کارڈ · ${aspectRatio} (${width}×${height})`,
          arabicText: payload.arabicText,
          urduText: payload.translationUr,
          englishText: payload.translationEn,
          transliteration: payload.translationRoman,
          reference: payload.reference || payload.referenceUr || undefined,
          href: '/features/card-studio',
          metadata: {
            cardCategory: 'dua',
            aspectRatio,
            exportWidth: width,
            exportHeight: height,
            translationLang: payload.translationLang,
            cardPayloadJson: JSON.stringify(payload),
          },
        };
      }

      const existing = itemByCanonicalKey.get(canonicalKey);
      const resolvedId = existing?.id ?? createId('itm');
      const existingCols = existing ? (collectionIdsByItemId.get(existing.id) ?? []) : [];
      const targetCols = Array.from(new Set(['col-created-cards', ...existingCols]));

      // Persist binary Ultra-HD image asset in IndexedDB first so My Collection never holds broken entries
      await saveCreatedCardAsset({
        id: resolvedId,
        imageBlob,
        thumbBlob,
        mimeType: imageBlob.type || 'image/png',
        width,
        height,
        aspectRatio,
        cardCategory: payload.category,
        payload,
        sizeBytes: imageBlob.size + thumbBlob.size,
        createdAt: existing?.savedAt ?? now,
        updatedAt: now,
      });

      const fallbackItem: SavedCollectionItem = {
        ...draft,
        id: resolvedId,
        savedAt: existing?.savedAt ?? now,
        updatedAt: now,
        viewCount: existing?.viewCount ?? 0,
      };

      setDb((prev) => {
        const res = saveOrUpdateItemInDb(
          prev,
          {
            draft,
            collectionIds: targetCols,
            preferredId: resolvedId,
          },
          now
        );
        return res.db;
      });

      return { item: fallbackItem, created: !existing };
    },
    [itemByCanonicalKey, collectionIdsByItemId]
  );

  const saveStandaloneNote = useCallback(
    (input: {
      canonicalKey?: string;
      title: string;
      text: string;
      folderIds?: string[];
    }): SavedCollectionItem => {
      const key = input.canonicalKey || `note:${createId('note')}`;
      const colIds = Array.from(new Set(['col-notes', ...(input.folderIds ?? [])]));
      const cleanTitle = input.title.trim() || 'Personal Note';
      const cleanBody = input.text.trim();
      let savedItem: SavedCollectionItem | null = null;
      setDb((prev) => {
        const res = saveOrUpdateItemInDb(prev, {
          draft: {
            canonicalKey: key,
            kind: 'note',
            title: cleanTitle,
            englishText: cleanBody,
            href: '/library/collection',
          },
          collectionIds: colIds,
        });
        savedItem = res.item;
        return res.db;
      });
      return (
        savedItem ?? {
          id: key,
          canonicalKey: key,
          kind: 'note',
          title: cleanTitle,
          englishText: cleanBody,
          href: '/library/collection',
          savedAt: Date.now(),
          updatedAt: Date.now(),
          viewCount: 0,
        }
      );
    },
    []
  );

  const setItemTags = useCallback((itemId: string, tagNames: string[]) => {
    const now = Date.now();
    setDb((prev) => {
      const res = upsertTagsOnDb(prev, itemId, tagNames, now);
      return {
        ...prev,
        tags: res.tags,
        itemTags: res.itemTags,
        items: prev.items.map((it) => (it.id === itemId ? { ...it, updatedAt: now } : it)),
      };
    });
  }, []);

  const toggleFavoriteItem = useCallback((itemId: string) => {
    const now = Date.now();
    setDb((prev) => ({
      ...prev,
      items: prev.items.map((it) =>
        it.id === itemId ? { ...it, isFavorite: !it.isFavorite, updatedAt: now } : it
      ),
    }));
  }, []);

  const recordItemOpened = useCallback((itemId: string) => {
    const now = Date.now();
    setDb((prev) => ({
      ...prev,
      items: prev.items.map((it) =>
        it.id === itemId ? { ...it, lastOpenedAt: now, viewCount: (it.viewCount || 0) + 1 } : it
      ),
    }));
  }, []);

  const updateCollectionSettings = useCallback((patch: Partial<CollectionSettings>) => {
    setDb((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const exportBackupJson = useCallback(() => buildBackupJson(db), [db]);

  const importBackupJson = useCallback(
    (rawJson: string, mode: 'merge' | 'replace') => {
      let result:
        | { ok: true; db: CollectionDatabase; importedItems: number; importedCollections: number }
        | { ok: false; error: string } = { ok: false, error: 'Import failed' };
      setDb((prev) => {
        result = parseAndImportBackupJson(prev, rawJson, mode);
        return result.ok ? result.db : prev;
      });
      return result;
    },
    []
  );

  const sortedCollections = useMemo(
    () =>
      [...db.collections].sort(
        (a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt
      ),
    [db.collections]
  );

  const value = useMemo<CollectionContextValue>(
    () => ({
      db,
      collections: sortedCollections,
      items: db.items,
      tags: db.tags,
      settings: db.settings,
      notesByItemId,
      collectionIdsByItemId,
      tagIdsByItemId,
      itemCountByCollectionId,
      isItemSaved,
      getSavedItemByCanonicalKey,
      openSaveModal,
      closeSaveModal,
      activeSaveDraft,
      saveToCollections,
      unlinkItemFromCollection,
      deleteSavedItem,
      bulkAssignCollections,
      bulkAddTag,
      bulkDeleteItems,
      createCollection,
      updateCollection,
      reorderCollection,
      deleteCollection,
      savePersonalNote,
      saveStandaloneNote,
      saveCreatedCardToCollection,
      setItemTags,
      toggleFavoriteItem,
      recordItemOpened,
      updateCollectionSettings,
      exportBackupJson,
      importBackupJson,
    }),
    [
      db,
      sortedCollections,
      notesByItemId,
      collectionIdsByItemId,
      tagIdsByItemId,
      itemCountByCollectionId,
      isItemSaved,
      getSavedItemByCanonicalKey,
      openSaveModal,
      closeSaveModal,
      activeSaveDraft,
      saveToCollections,
      unlinkItemFromCollection,
      deleteSavedItem,
      bulkAssignCollections,
      bulkAddTag,
      bulkDeleteItems,
      createCollection,
      updateCollection,
      reorderCollection,
      deleteCollection,
      savePersonalNote,
      saveStandaloneNote,
      saveCreatedCardToCollection,
      setItemTags,
      toggleFavoriteItem,
      recordItemOpened,
      updateCollectionSettings,
      exportBackupJson,
      importBackupJson,
    ]
  );

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}

export function useCollection(): CollectionContextValue {
  const ctx = useContext(CollectionContext);
  if (!ctx) throw new Error('useCollection must be used inside CollectionProvider');
  return ctx;
}

export { defaultCollectionIdForKind };
