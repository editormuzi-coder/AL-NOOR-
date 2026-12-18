import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { MixedArabicText } from '@/src/components/ArabicText';
import { PageHeader } from '@/src/components/Layout';
import { QuranArabicText } from '@/src/components/QuranArabicText';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { openAppPermissionSettings } from '@/src/lib/androidPermissions';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  buildCardFileName,
  buildCardTitle,
  CardExportError,
  convertImageBlobFormat,
  exportImageBlobToDevice,
  generateHighResCardImage,
  shareImageBlobToDevice,
} from '@/src/lib/cardStudioExport';
import {
  CARD_DIMENSIONS,
  type CardAspectRatio,
  type CardCategory,
  type CardExportFormat,
  type CardStudioPayload,
} from '@/src/lib/cardStudioTypes';
import {
  buildPrintableHtmlDocument,
  COLLECTION_ICON_CHOICES,
  COLLECTION_TONE_CHOICES,
  filterAndSortItems,
  formatCollectionItemsAsText,
  getKindLabel,
  getToneClasses,
} from '@/src/lib/collectionStore';
import type {
  CollectionCategoryTone,
  CollectionSortBy,
  SavedCollectionItem,
  UserCollection,
} from '@/src/lib/collectionTypes';
import { getHadithGradeBadgeClasses, getHadithTextColorClasses } from '@/src/lib/hadithData';
import {
  getCreatedCardAsset,
  listCreatedCardAssets,
  type StoredCreatedCardAsset,
} from '@/src/lib/offlineDb';
import { saveOrShareBlobFile } from '@/src/lib/runtime';

type CollectionView =
  | { type: 'root' }
  | { type: 'category'; collectionId: string }
  | { type: 'created-cards'; subCategory: CardCategory }
  | { type: 'notes' }
  | { type: 'folders' }
  | { type: 'folder'; folderId: string }
  | { type: 'uncategorized' };

const CREATED_CARD_SUBCATEGORIES: Array<{
  id: CardCategory;
  en: string;
  ur: string;
  icon: string;
}> = [
  { id: 'quran', en: 'Quran Cards', ur: 'قرآنی کارڈز', icon: 'ri-book-open-line' },
  { id: 'hadith', en: 'Hadith Cards', ur: 'احادیث کے کارڈز', icon: 'ri-quill-pen-line' },
  { id: 'dua', en: 'Dua Cards', ur: 'دعاؤں کے کارڈز', icon: 'ri-hand-heart-line' },
];

function getCardCategoryFromItem(item: SavedCollectionItem): CardCategory {
  const cat = item.metadata?.cardCategory;
  if (cat === 'hadith' || cat === 'dua' || cat === 'quran') return cat;
  if (item.canonicalKey.startsWith('card:hadith:')) return 'hadith';
  if (item.canonicalKey.startsWith('card:dua:')) return 'dua';
  return 'quran';
}

function getCardAspectRatioFromItem(item: SavedCollectionItem): CardAspectRatio {
  const ratio = item.metadata?.aspectRatio;
  if (ratio === '1:1' || ratio === '4:5' || ratio === '9:16') return ratio;
  return '4:5';
}

function parseCardPayloadFromItem(item: SavedCollectionItem): CardStudioPayload | null {
  const raw = item.metadata?.cardPayloadJson;
  if (typeof raw !== 'string' || !raw) return null;
  try {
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

const CATEGORY_ORDER_IDS = [
  'col-quran',
  'col-hadith',
  'col-duas',
  'col-fiqh',
  'col-seerah',
  'col-asma',
  'col-visual-guide',
  'col-ai',
] as const;

function printHtmlViaHiddenFrame(html: string): void {
  if (typeof document === 'undefined') return;
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const win = iframe.contentWindow;
  if (!win) {
    iframe.remove();
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();

  const cleanup = () => {
    window.setTimeout(() => {
      iframe.remove();
    }, 800);
  };
  win.onafterprint = cleanup;
  window.setTimeout(() => {
    try {
      win.focus();
      win.print();
    } catch {
      // ignore print errors in headless environments
    }
    cleanup();
  }, 150);
}

export function CollectionPage() {
  const { lang, dir, settings, showToast } = useApp();
  const isUr = lang === 'ur';
  const {
    db,
    collections,
    items,
    tags,
    settings: colSettings,
    notesByItemId,
    collectionIdsByItemId,
    itemCountByCollectionId,
    openSaveModal,
    unlinkItemFromCollection,
    deleteSavedItem,
    createCollection,
    updateCollection,
    deleteCollection,
    savePersonalNote,
    saveStandaloneNote,
    toggleFavoriteItem,
    recordItemOpened,
    updateCollectionSettings,
    exportBackupJson,
    importBackupJson,
  } = useCollection();

  const [view, setView] = useState<CollectionView>({ type: 'root' });
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isSearching = deferredQuery.trim().length > 0;

  // Modals: Reader, Folder Editor, Standalone Note Editor, Delete Folder, Export/Backup, Settings
  const [activeItem, setActiveItem] = useState<SavedCollectionItem | null>(null);
  const [readerNoteDraft, setReaderNoteDraft] = useState('');

  const [folderEditor, setFolderEditor] = useState<{
    mode: 'create' | 'edit';
    target?: UserCollection;
    name: string;
    description: string;
    icon: string;
    tone: CollectionCategoryTone;
    openAfterCreate?: boolean;
  } | null>(null);

  const [noteEditor, setNoteEditor] = useState<{
    canonicalKey?: string;
    title: string;
    text: string;
    folderIds: string[];
  } | null>(null);

  const [folderDeleteConfirm, setFolderDeleteConfirm] = useState<{
    folder: UserCollection;
    deleteOrphaned: boolean;
  } | null>(null);

  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [includeNotesInExport, setIncludeNotesInExport] = useState(true);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [importFeedback, setImportFeedback] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // My Created Cards preview, asset URLs & action state
  const [activeCreatedCard, setActiveCreatedCard] = useState<SavedCollectionItem | null>(null);
  const [cardExportTarget, setCardExportTarget] = useState<SavedCollectionItem | null>(null);
  const [cardDeleteConfirm, setCardDeleteConfirm] = useState<SavedCollectionItem | null>(null);
  const [cardBusyState, setCardBusyState] = useState<{
    itemId: string;
    action: 'export' | 'share';
  } | null>(null);
  const [cardActionFeedback, setCardActionFeedback] = useState<{
    ok: boolean;
    message: string;
    canOpenSettings?: boolean;
  } | null>(null);
  const [cardThumbUrls, setCardThumbUrls] = useState<Record<string, string>>({});
  const cardThumbUrlsRef = useRef<Record<string, string>>({});
  const [activeCardFullUrl, setActiveCardFullUrl] = useState<string | null>(null);
  const [activeCardLoading, setActiveCardLoading] = useState(false);

  // Hardware/browser back navigation inside nested Collection views & modals
  useBackHandler(Boolean(cardDeleteConfirm), () => setCardDeleteConfirm(null));
  useBackHandler(Boolean(cardExportTarget), () => setCardExportTarget(null));
  useBackHandler(Boolean(activeCreatedCard), () => setActiveCreatedCard(null));
  useBackHandler(Boolean(activeItem), () => setActiveItem(null));
  useBackHandler(Boolean(folderEditor), () => setFolderEditor(null));
  useBackHandler(Boolean(noteEditor), () => setNoteEditor(null));
  useBackHandler(Boolean(folderDeleteConfirm), () => setFolderDeleteConfirm(null));
  useBackHandler(exportModalOpen, () => setExportModalOpen(false));
  useBackHandler(settingsModalOpen, () => setSettingsModalOpen(false));
  useBackHandler(view.type !== 'root' && !isSearching, () => {
    if (view.type === 'folder') {
      setView({ type: 'folders' });
    } else {
      setView({ type: 'root' });
    }
  });

  const collectionMap = useMemo(() => {
    const map = new Map<string, UserCollection>();
    for (const c of collections) map.set(c.id, c);
    return map;
  }, [collections]);

  const systemCategories = useMemo(
    () =>
      CATEGORY_ORDER_IDS.map((id) => collectionMap.get(id)).filter(
        (c): c is UserCollection => Boolean(c)
      ),
    [collectionMap]
  );

  const customFolders = useMemo(
    () => collections.filter((c) => !c.isSystem),
    [collections]
  );

  const personalNotesItems = useMemo(() => {
    const allSorted = filterAndSortItems({
      db,
      selectedCollectionId: 'all',
      query: '',
      sortBy: colSettings.sortBy,
    });
    return allSorted.filter(
      (item) => item.kind === 'note' || Boolean(notesByItemId.get(item.id)?.text.trim())
    );
  }, [db, colSettings.sortBy, notesByItemId]);

  const uncategorizedCount = useMemo(
    () => items.filter((it) => (collectionIdsByItemId.get(it.id)?.length ?? 0) === 0).length,
    [items, collectionIdsByItemId]
  );

  const createdCardItems = useMemo(() => {
    const colItems = filterAndSortItems({
      db,
      selectedCollectionId: 'col-created-cards',
      query: '',
      sortBy: colSettings.sortBy,
    });
    if (colItems.length > 0) return colItems;
    return filterAndSortItems({
      db,
      selectedCollectionId: 'all',
      query: '',
      sortBy: colSettings.sortBy,
    }).filter((it) => it.kind === 'card');
  }, [db, colSettings.sortBy]);

  const createdCardsBySubCategory = useMemo(() => {
    const buckets: Record<CardCategory, SavedCollectionItem[]> = {
      quran: [],
      hadith: [],
      dua: [],
    };
    for (const item of createdCardItems) {
      buckets[getCardCategoryFromItem(item)].push(item);
    }
    return buckets;
  }, [createdCardItems]);

  // Load thumbnail Object URLs for My Created Cards cleanly
  useEffect(() => {
    let active = true;
    const shouldLoad =
      view.type === 'created-cards' ||
      (isSearching && items.some((it) => it.kind === 'card'));
    if (!shouldLoad || createdCardItems.length === 0) {
      return () => {
        active = false;
      };
    }

    listCreatedCardAssets().then((assets) => {
      if (!active) return;
      const assetById = new Map<string, StoredCreatedCardAsset>();
      for (const a of assets) assetById.set(a.id, a);

      const nextMap: Record<string, string> = {};
      for (const item of createdCardItems) {
        const prevUrl = cardThumbUrlsRef.current[item.id];
        if (prevUrl) {
          nextMap[item.id] = prevUrl;
          continue;
        }
        const asset = assetById.get(item.id);
        const blob = asset?.thumbBlob ?? asset?.imageBlob;
        if (blob && blob.size > 0) {
          nextMap[item.id] = URL.createObjectURL(blob);
        }
      }

      // Revoke any URLs that belong to deleted cards
      for (const [id, url] of Object.entries(cardThumbUrlsRef.current)) {
        if (!nextMap[id]) {
          URL.revokeObjectURL(url);
        }
      }
      cardThumbUrlsRef.current = nextMap;
      setCardThumbUrls(nextMap);
    });

    return () => {
      active = false;
    };
  }, [view.type, isSearching, items, createdCardItems]);

  // Revoke all thumbnail Object URLs on unmount
  useEffect(() => {
    return () => {
      for (const url of Object.values(cardThumbUrlsRef.current)) {
        URL.revokeObjectURL(url);
      }
      cardThumbUrlsRef.current = {};
    };
  }, []);

  // Load full-resolution preview URL when Full-Screen Card Preview modal is open
  useEffect(() => {
    if (!activeCreatedCard) {
      setActiveCardFullUrl(null);
      setActiveCardLoading(false);
      return;
    }

    let active = true;
    let createdObjectUrl: string | null = null;
    setActiveCardLoading(true);
    setActiveCardFullUrl(null);

    (async () => {
      const asset = await getCreatedCardAsset(activeCreatedCard.id);
      if (!active) return;
      if (asset?.imageBlob && asset.imageBlob.size > 0) {
        createdObjectUrl = URL.createObjectURL(asset.imageBlob);
        setActiveCardFullUrl(createdObjectUrl);
        setActiveCardLoading(false);
        return;
      }
      const parsed = parseCardPayloadFromItem(activeCreatedCard);
      if (parsed) {
        const rendered = await generateHighResCardImage(
          parsed,
          getCardAspectRatioFromItem(activeCreatedCard),
          'png'
        );
        if (!active) return;
        createdObjectUrl = URL.createObjectURL(rendered.blob);
        setActiveCardFullUrl(createdObjectUrl);
      }
      if (active) setActiveCardLoading(false);
    })().catch(() => {
      if (active) setActiveCardLoading(false);
    });

    return () => {
      active = false;
      if (createdObjectUrl) URL.revokeObjectURL(createdObjectUrl);
    };
  }, [activeCreatedCard]);

  const activeCategoryCol =
    view.type === 'category'
      ? collectionMap.get(view.collectionId)
      : view.type === 'folder'
        ? collectionMap.get(view.folderId)
        : undefined;

  const displayedItems = useMemo(() => {
    if (isSearching) {
      return filterAndSortItems({
        db,
        selectedCollectionId: 'all',
        query: deferredQuery,
        sortBy: colSettings.sortBy,
      });
    }
    if (view.type === 'category') {
      return filterAndSortItems({
        db,
        selectedCollectionId: view.collectionId,
        sortBy: colSettings.sortBy,
      });
    }
    if (view.type === 'folder') {
      return filterAndSortItems({
        db,
        selectedCollectionId: view.folderId,
        sortBy: colSettings.sortBy,
      });
    }
    if (view.type === 'notes') {
      return personalNotesItems;
    }
    if (view.type === 'uncategorized') {
      return filterAndSortItems({
        db,
        selectedCollectionId: 'uncategorized',
        sortBy: colSettings.sortBy,
      });
    }
    return [];
  }, [db, isSearching, deferredQuery, view, colSettings.sortBy, personalNotesItems]);

  const matchingFoldersInSearch = useMemo(() => {
    if (!isSearching) return [];
    const q = deferredQuery.trim().toLowerCase();
    return customFolders.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
  }, [isSearching, deferredQuery, customFolders]);

  const targetExportItems = useMemo(() => {
    if (view.type === 'root' && !isSearching) {
      return items;
    }
    return displayedItems;
  }, [view.type, isSearching, items, displayedItems]);

  const offlineFootprintKb = useMemo(() => {
    try {
      const bytes = new Blob([JSON.stringify(db)]).size;
      return Math.max(1, Math.round(bytes / 1024));
    } catch {
      return 1;
    }
  }, [db]);

  const openReader = (item: SavedCollectionItem) => {
    recordItemOpened(item.id);
    if (item.kind === 'card') {
      setCardActionFeedback(null);
      setActiveCreatedCard(item);
      return;
    }
    if (item.kind === 'note') {
      const itemCols = (collectionIdsByItemId.get(item.id) ?? []).filter(
        (cid) => !collectionMap.get(cid)?.isSystem
      );
      setNoteEditor({
        canonicalKey: item.canonicalKey,
        title: item.title,
        text: item.englishText || item.urduText || '',
        folderIds: itemCols,
      });
      return;
    }
    setActiveItem(item);
    setReaderNoteDraft(notesByItemId.get(item.id)?.text ?? '');
  };

  const resolveSavedCardImage = useCallback(
    async (
      item: SavedCollectionItem,
      targetFormat: CardExportFormat
    ): Promise<{ blob: Blob; fileName: string; title: string }> => {
      const ratio = getCardAspectRatioFromItem(item);
      const parsed = parseCardPayloadFromItem(item);
      const asset = await getCreatedCardAsset(item.id);

      if (asset?.imageBlob && asset.imageBlob.size > 0) {
        const blob = await convertImageBlobFormat(asset.imageBlob, targetFormat);
        const fileName = buildCardFileName(asset.payload, asset.aspectRatio, targetFormat);
        const title = buildCardTitle(asset.payload);
        return { blob, fileName, title };
      }

      if (parsed) {
        const rendered = await generateHighResCardImage(parsed, ratio, targetFormat);
        return {
          blob: rendered.blob,
          fileName: rendered.fileName,
          title: rendered.title,
        };
      }

      throw new CardExportError(
        isUr ? 'محفوظ کارڈ کی تصویر دستیاب نہیں ہے' : 'Saved card image data is unavailable',
        'encode_failed'
      );
    },
    [isUr]
  );

  const handleExportSavedCard = useCallback(
    async (item: SavedCollectionItem, format: CardExportFormat) => {
      if (cardBusyState) return;
      setCardExportTarget(null);
      setCardActionFeedback(null);
      setCardBusyState({ itemId: item.id, action: 'export' });
      const formatUpper = format.toUpperCase();
      try {
        const { blob, fileName } = await resolveSavedCardImage(item, format);
        const result = await exportImageBlobToDevice(blob, fileName, format);
        if (result.status === 'gallery') {
          const msg = isUr
            ? `${formatUpper} تصویر گیلری (${result.folder || 'Pictures/Al-Noor Cards'}) میں محفوظ ہو گئی`
            : `Saved ${formatUpper} to Gallery (${result.folder || 'Pictures/Al-Noor Cards'})`;
          setCardActionFeedback({ ok: true, message: msg });
          showToast(msg);
        } else if (result.status === 'shared') {
          const msg = isUr
            ? `${formatUpper} تصویر شیئر کر دی گئی`
            : `${formatUpper} card saved via share sheet`;
          setCardActionFeedback({ ok: true, message: msg });
          showToast(msg);
        } else {
          const msg = isUr
            ? `${formatUpper} تصویر ڈاؤن لوڈ ہو گئی`
            : `Ultra-HD ${formatUpper} downloaded`;
          setCardActionFeedback({ ok: true, message: msg });
          showToast(msg);
        }
      } catch (err) {
        const isExportErr = err instanceof CardExportError;
        const canOpenSettings = isExportErr && err.code === 'permanently_denied';
        const fallbackMsg = isUr
          ? `${formatUpper} تصویر گیلری میں محفوظ نہیں ہو سکی`
          : `Failed to export ${formatUpper} image`;
        const message =
          isExportErr && err.message ? (isUr ? fallbackMsg : err.message) : fallbackMsg;
        setCardActionFeedback({ ok: false, message, canOpenSettings });
        showToast(message);
      } finally {
        setCardBusyState(null);
      }
    },
    [cardBusyState, isUr, resolveSavedCardImage, showToast]
  );

  const handleShareSavedCard = useCallback(
    async (item: SavedCollectionItem) => {
      if (cardBusyState) return;
      setCardActionFeedback(null);
      setCardBusyState({ itemId: item.id, action: 'share' });
      try {
        const { blob, fileName, title } = await resolveSavedCardImage(item, 'png');
        const outcome = await shareImageBlobToDevice(blob, fileName, title);
        if (outcome === 'downloaded') {
          showToast(
            isUr
              ? 'شیئرنگ دستیاب نہیں — تصویر ڈاؤن لوڈ کر دی گئی'
              : 'Share unavailable on this browser — image downloaded'
          );
        }
      } catch {
        showToast(isUr ? 'کارڈ شیئر کرنے میں مسئلہ آیا' : 'Unable to share card');
      } finally {
        setCardBusyState(null);
      }
    },
    [cardBusyState, isUr, resolveSavedCardImage, showToast]
  );

  const handleConfirmDeleteSavedCard = useCallback(
    (item: SavedCollectionItem) => {
      deleteSavedItem(item.id);
      if (cardThumbUrlsRef.current[item.id]) {
        URL.revokeObjectURL(cardThumbUrlsRef.current[item.id]);
        const next = { ...cardThumbUrlsRef.current };
        delete next[item.id];
        cardThumbUrlsRef.current = next;
        setCardThumbUrls(next);
      }
      if (activeCreatedCard?.id === item.id) {
        setActiveCreatedCard(null);
      }
      setCardDeleteConfirm(null);
      showToast(isUr ? 'کارڈ مجموعہ سے حذف ہو گیا' : 'Card removed from My Created Cards');
    },
    [activeCreatedCard?.id, deleteSavedItem, isUr, showToast]
  );

  const openNewFolderModal = () => {
    setFolderEditor({
      mode: 'create',
      name: '',
      description: '',
      icon: 'ri-folder-3-line',
      tone: 'primary',
      openAfterCreate: true,
    });
  };

  const openNewNoteModal = (defaultFolderId?: string) => {
    setNoteEditor({
      title: '',
      text: '',
      folderIds: defaultFolderId ? [defaultFolderId] : [],
    });
  };

  const handleSaveFolderEditor = () => {
    if (!folderEditor || !folderEditor.name.trim()) return;
    if (folderEditor.mode === 'create') {
      const created = createCollection({
        name: folderEditor.name,
        description: folderEditor.description,
        icon: folderEditor.icon,
        tone: folderEditor.tone,
      });
      if (folderEditor.openAfterCreate) {
        setView({ type: 'folder', folderId: created.id });
      }
      showToast(isUr ? `"${created.name}" فولڈر بن گیا` : `Created folder "${created.name}"`);
    } else if (folderEditor.target) {
      updateCollection(folderEditor.target.id, {
        name: folderEditor.name,
        description: folderEditor.description,
        icon: folderEditor.icon,
        tone: folderEditor.tone,
      });
      showToast(isUr ? 'فولڈر اپڈیٹ ہو گیا' : 'Folder updated');
    }
    setFolderEditor(null);
  };

  const handleSaveStandaloneNoteModal = () => {
    if (!noteEditor || (!noteEditor.title.trim() && !noteEditor.text.trim())) return;
    saveStandaloneNote({
      canonicalKey: noteEditor.canonicalKey,
      title: noteEditor.title.trim() || (isUr ? 'ذاتی نوٹ' : 'Personal Note'),
      text: noteEditor.text.trim(),
      folderIds: noteEditor.folderIds,
    });
    showToast(
      noteEditor.canonicalKey
        ? isUr
          ? 'نوٹ اپڈیٹ ہو گیا'
          : 'Note updated'
        : isUr
          ? 'ذاتی نوٹ محفوظ ہو گیا'
          : 'Personal note saved'
    );
    setNoteEditor(null);
  };

  const handleCopyExportText = async () => {
    const heading = activeCategoryCol ? activeCategoryCol.name : 'Al-Noor — My Collection';
    const text = formatCollectionItemsAsText(targetExportItems, notesByItemId, {
      heading,
      includePersonalNotes: includeNotesInExport,
    });
    try {
      await navigator.clipboard.writeText(text);
      showToast(isUr ? 'مکمل متن کاپی ہو گیا' : 'Collection copied to clipboard');
    } catch {
      showToast(isUr ? 'کاپی ممکن نہیں ہوئی' : 'Copy unavailable');
    }
  };

  const handleDownloadTextExport = async () => {
    const heading = activeCategoryCol ? activeCategoryCol.name : 'Al-Noor — My Collection';
    const text = formatCollectionItemsAsText(targetExportItems, notesByItemId, {
      heading,
      includePersonalNotes: includeNotesInExport,
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    await saveOrShareBlobFile(blob, 'alnoor-collection.txt', 'Al-Noor Collection');
    showToast(isUr ? 'ٹیکسٹ فائل تیار ہو گئی' : 'Text export saved');
  };

  const handlePrintOrHtmlExport = async (mode: 'print' | 'html') => {
    const heading = activeCategoryCol ? activeCategoryCol.name : 'Al-Noor — My Collection';
    const html = buildPrintableHtmlDocument(targetExportItems, notesByItemId, {
      heading,
      includePersonalNotes: includeNotesInExport,
    });
    if (mode === 'print') {
      printHtmlViaHiddenFrame(html);
      return;
    }
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    await saveOrShareBlobFile(blob, 'alnoor-collection.html', 'Al-Noor Printable Document');
    showToast(isUr ? 'پرنٹ دستاویز محفوظ ہو گئی' : 'Printable document saved');
  };

  const handleExportJsonBackup = async () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const stamp = new Date().toISOString().slice(0, 10);
    await saveOrShareBlobFile(blob, `alnoor-collection-backup-${stamp}.json`, 'Al-Noor Backup');
    showToast(isUr ? 'بیک اپ JSON فائل ڈاؤن لوڈ ہو گئی' : 'JSON backup exported');
  };

  const handleBackupFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackupJson(text, importMode);
      if (!res.ok) {
        setImportFeedback(res.error);
        return;
      }
      const msg = isUr
        ? `${res.importedItems} آئٹمز اور ${res.importedCollections} فولڈرز بحال ہو گئے۔`
        : `Restored ${res.importedItems} item(s) and ${res.importedCollections} folder(s).`;
      setImportFeedback(msg);
      showToast(msg);
    } catch {
      setImportFeedback(isUr ? 'فائل پڑھنے میں مسئلہ آیا۔' : 'Could not read selected file.');
    }
  };

  const liveActiveItem = activeItem
    ? items.find((i) => i.id === activeItem.id) ?? activeItem
    : null;

  const renderSavedItemCard = (item: SavedCollectionItem) => {
    const note = notesByItemId.get(item.id);
    const itemColIds = collectionIdsByItemId.get(item.id) ?? [];
    const customMemberships = itemColIds
      .map((cid) => collectionMap.get(cid))
      .filter((c): c is UserCollection => Boolean(c && !c.isSystem));
    const isStandaloneNote = item.kind === 'note';
    const isHadith = item.kind === 'hadith';
    const hadithTextCls = isHadith
      ? getHadithTextColorClasses(item.grade, item.gradeCategory)
      : 'text-foreground';
    const hadithTransCls = isHadith
      ? getHadithTextColorClasses(item.grade, item.gradeCategory)
      : 'text-muted-foreground';

    return (
      <article
        key={item.id}
        className="noor-card flex min-w-0 flex-col justify-between overflow-hidden p-4 transition-all hover:border-primary/40"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
              <span className="noor-pill border-primary/30 bg-primary/10 text-primary">
                {getKindLabel(item.kind, lang)}
              </span>
              {item.grade && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${getHadithGradeBadgeClasses(
                    item.grade,
                    item.gradeCategory
                  )}`}
                >
                  {item.grade}
                </span>
              )}
              {item.aiGenerated && (
                <span className="rounded-full border border-amber-500/40 bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  AI-Generated
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => toggleFavoriteItem(item.id)}
                aria-label={item.isFavorite ? 'Remove favorite' : 'Favorite'}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface transition-colors ${
                  item.isFavorite
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-500'
                    : 'text-muted-foreground hover:text-amber-500'
                }`}
              >
                <i className={`${item.isFavorite ? 'ri-star-fill' : 'ri-star-line'} text-sm`} />
              </button>

              {isStandaloneNote ? (
                <button
                  type="button"
                  onClick={() => openReader(item)}
                  aria-label={isUr ? 'نوٹ میں ترمیم کریں' : 'Edit note'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-primary"
                >
                  <i className="ri-edit-line text-sm" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openSaveModal({
                      canonicalKey: item.canonicalKey,
                      kind: item.kind,
                      title: item.title,
                      titleUr: item.titleUr,
                      subtitle: item.subtitle,
                      subtitleUr: item.subtitleUr,
                      arabicText: item.arabicText,
                      urduText: item.urduText,
                      englishText: item.englishText,
                      transliteration: item.transliteration,
                      reference: item.reference,
                      grade: item.grade,
                      gradeCategory: item.gradeCategory,
                      gradeBy: item.gradeBy,
                      audioUrl: item.audioUrl,
                      href: item.href,
                      aiGenerated: item.aiGenerated,
                      aiNotice: item.aiNotice,
                      metadata: item.metadata,
                    })
                  }
                  aria-label={isUr ? 'فولڈرز تبدیل کریں' : 'Folders & Notes'}
                  title={isUr ? 'فولڈرز تبدیل کریں' : 'Manage Folders & Notes'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-primary"
                >
                  <i className="ri-folder-transfer-line text-sm" />
                </button>
              )}

              {view.type === 'folder' || view.type === 'category' ? (
                <button
                  type="button"
                  onClick={() => {
                    const colId = view.type === 'folder' ? view.folderId : view.collectionId;
                    const remainingCols = (collectionIdsByItemId.get(item.id) ?? []).filter(
                      (id) => id !== colId
                    );
                    if (remainingCols.length === 0) {
                      deleteSavedItem(item.id);
                      showToast(isUr ? 'آئٹم ہٹا دیا گیا' : 'Removed from Collection');
                    } else {
                      unlinkItemFromCollection(item.id, colId);
                      showToast(
                        isUr
                          ? 'اس فولڈر سے ہٹا دیا گیا'
                          : 'Removed from this folder (preserved elsewhere)'
                      );
                    }
                  }}
                  aria-label={isUr ? 'ہٹائیں' : 'Remove'}
                  title={isUr ? 'اس فولڈر سے ہٹائیں' : 'Remove from here'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-rose-600"
                >
                  <i className="ri-close-circle-line text-sm" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    deleteSavedItem(item.id);
                    showToast(isUr ? 'آئٹم حذف ہو گیا' : 'Item removed');
                  }}
                  aria-label={isUr ? 'حذف کریں' : 'Delete'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-rose-600"
                >
                  <i className="ri-delete-bin-line text-sm" />
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openReader(item)}
            className="mt-2.5 block w-full cursor-pointer text-left rtl:text-right"
          >
            {item.kind === 'card' && cardThumbUrls[item.id] && (
              <div className="mb-2.5 flex justify-center overflow-hidden rounded-xl border border-border/70 bg-surface/60 p-2">
                <img
                  src={cardThumbUrls[item.id]}
                  alt={isUr && item.titleUr ? item.titleUr : item.title}
                  className="max-h-40 w-auto rounded-lg object-contain shadow-sm"
                  loading="lazy"
                />
              </div>
            )}

            <h3 className="text-sm font-bold text-foreground hover:text-primary sm:text-base">
              <MixedArabicText text={isUr && item.titleUr ? item.titleUr : item.title} />
            </h3>
            {(item.reference || item.subtitle) && (
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                <MixedArabicText text={item.reference || item.subtitle || ''} />
              </p>
            )}

            {item.arabicText && (
              <p
                dir="rtl"
                className={`font-arabic mt-2.5 line-clamp-2 text-right text-lg leading-[2.1] ${hadithTextCls}`}
              >
                {item.kind === 'ayah' || item.kind === 'surah' ? (
                  <QuranArabicText text={item.arabicText} />
                ) : (
                  item.arabicText
                )}
              </p>
            )}

            {(isUr ? item.urduText || item.englishText : item.englishText || item.urduText) && (
              <p
                dir={isUr && item.urduText ? 'rtl' : !isUr && item.englishText ? 'ltr' : 'auto'}
                className={`mt-1.5 line-clamp-3 text-xs leading-relaxed ${hadithTransCls} ${
                  isUr && item.urduText ? 'font-urdu urdu-line text-right' : ''
                }`}
              >
                {isUr ? item.urduText || item.englishText : item.englishText || item.urduText}
              </p>
            )}
          </button>

          {note?.text.trim() && (
            <div className="mt-2.5 rounded-xl border border-amber-500/35 bg-amber-500/8 px-3 py-2 text-xs text-foreground">
              <span className="font-bold text-amber-700 dark:text-amber-300">
                <i className="ri-sticky-note-line mr-1" />
                {isUr ? 'ذاتی نوٹ: ' : 'Personal Note: '}
              </span>
              <span className="whitespace-pre-line">{note.text}</span>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {customMemberships.map((folder) => (
              <button
                key={folder.id}
                type="button"
                onClick={() => {
                  setQuery('');
                  setView({ type: 'folder', folderId: folder.id });
                }}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${getToneClasses(
                  folder.tone
                )}`}
              >
                <i className={folder.icon} />
                {folder.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openReader(item)}
              className="min-h-[34px] cursor-pointer rounded-lg border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-bold text-primary hover:bg-primary/18"
            >
              {item.kind === 'card'
                ? isUr
                  ? 'کارڈ دیکھیں'
                  : 'Preview Card'
                : isStandaloneNote
                  ? isUr
                    ? 'ترمیم'
                    : 'Edit'
                  : isUr
                    ? 'مکمل پڑھیں'
                    : 'Read'}
            </button>
            {!isStandaloneNote && item.kind !== 'card' && (
              <Link
                to={item.href}
                onClick={() => recordItemOpened(item.id)}
                className="flex min-h-[34px] items-center justify-center rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                aria-label={isUr ? 'اصل صفحہ کھولیں' : 'Open original page'}
                title={isUr ? 'اصل صفحہ کھولیں' : 'Open original page'}
              >
                <i className="ri-external-link-line" />
              </Link>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        eyebrow={isUr ? 'کتب خانہ · مجموعہ' : 'Library · Collection'}
        title={isUr ? 'میرا مجموعہ' : 'My Collection'}
        subtitle={
          isUr
            ? 'آپ کی محفوظ آیات، احادیث، دعائیں، نوٹس اور ذاتی فولڈرز'
            : 'Saved verses, hadith, duas, personal notes & custom folders'
        }
        backTo="/library"
        icon="ri-folder-heart-line"
        actions={
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={openNewFolderModal}
              className="noor-btn-primary min-h-[40px] !px-3 !py-1.5 !text-xs"
            >
              <i className="ri-folder-add-line" />
              <span>{isUr ? 'نیا فولڈر' : 'New Folder'}</span>
            </button>
            <button
              type="button"
              onClick={() => openNewNoteModal(view.type === 'folder' ? view.folderId : undefined)}
              className="noor-btn-ghost min-h-[40px] border border-border !px-3 !py-1.5 !text-xs"
            >
              <i className="ri-sticky-note-add-line text-primary" />
              <span>{isUr ? 'نیا نوٹ' : 'New Note'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setImportFeedback('');
                setExportModalOpen(true);
              }}
              aria-label={isUr ? 'بیک اپ اور ایکسپورٹ' : 'Backup & Export'}
              className="noor-btn-ghost min-h-[40px] border border-border !px-2.5 !py-1.5 !text-sm"
            >
              <i className="ri-share-forward-line text-primary" />
            </button>
            <button
              type="button"
              onClick={() => setSettingsModalOpen(true)}
              aria-label={isUr ? 'ترتیبات' : 'Collection Settings'}
              className="noor-btn-ghost min-h-[40px] border border-border !px-2.5 !py-1.5 !text-sm"
            >
              <i className="ri-settings-3-line text-primary" />
            </button>
          </div>
        }
      />

      {/* Fixed Top Search & Sort Bar */}
      <section className="noor-card p-3 sm:p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <i className="ri-search-line pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-base text-muted-foreground rtl:left-auto rtl:right-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isUr
                  ? 'تمام محفوظ آیات، احادیث، نوٹس اور فولڈرز تلاش کریں...'
                  : 'Search saved items, notes, references, or folders...'
              }
              className="noor-input min-h-[42px] pl-9 pr-3 !text-xs sm:!text-sm rtl:pl-3 rtl:pr-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort-select" className="sr-only">
              {isUr ? 'ترتیب' : 'Sort'}
            </label>
            <select
              id="collection-sort-select"
              value={colSettings.sortBy}
              onChange={(e) =>
                updateCollectionSettings({ sortBy: e.target.value as CollectionSortBy })
              }
              className="noor-select min-h-[42px] !w-full !py-1.5 !text-xs sm:!w-auto"
            >
              <option value="newest">{isUr ? 'ترتیب: تازہ ترین' : 'Sort: Newest Saved'}</option>
              <option value="oldest">{isUr ? 'ترتیب: قدیم ترین' : 'Sort: Oldest Saved'}</option>
              <option value="title">{isUr ? 'ترتیب: عنوان' : 'Sort: Title A–Z'}</option>
              <option value="lastOpened">{isUr ? 'ترتیب: حالیہ مطالعہ' : 'Sort: Recently Opened'}</option>
              <option value="mostViewed">{isUr ? 'ترتیب: زیادہ پڑھے گئے' : 'Sort: Most Viewed'}</option>
            </select>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SEARCH RESULTS VIEW                                               */}
      {/* ================================================================= */}
      {isSearching ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-foreground">
              {isUr
                ? `تلاش کے نتائج (${displayedItems.length + matchingFoldersInSearch.length})`
                : `Search Results (${displayedItems.length + matchingFoldersInSearch.length})`}
            </h2>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              {isUr ? 'تلاش صاف کریں' : 'Clear Search'}
            </button>
          </div>

          {matchingFoldersInSearch.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {isUr ? 'ذاتی فولڈرز' : 'Matching Custom Folders'}
              </p>
              <div className="space-y-2">
                {matchingFoldersInSearch.map((folder) => {
                  const count = itemCountByCollectionId.get(folder.id) ?? 0;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setView({ type: 'folder', folderId: folder.id });
                      }}
                      className="noor-card flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:border-primary/45 rtl:text-right"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${getToneClasses(
                            folder.tone
                          )}`}
                        >
                          <i className={`${folder.icon} text-lg`} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-foreground">{folder.name}</p>
                          {folder.description && (
                            <p className="truncate text-xs text-muted-foreground">
                              {folder.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-semibold text-primary">
                        {count} {isUr ? 'آئٹمز' : count === 1 ? 'item' : 'items'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {displayedItems.length === 0 && matchingFoldersInSearch.length === 0 ? (
            <div className="noor-card p-8 text-center">
              <i className="ri-search-eye-line text-3xl text-muted-foreground" />
              <p className="mt-2 text-sm font-bold text-foreground">
                {isUr ? 'کوئی نتیجہ نہیں ملا' : 'No matching items found'}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isUr
                  ? 'مختلف الفاظ کے ساتھ تلاش کریں یا تلاش صاف کریں۔'
                  : 'Try a different keyword or clear the search box.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">{displayedItems.map(renderSavedItemCard)}</div>
          )}
        </section>
      ) : view.type === 'root' ? (
        /* ================================================================= */
        /* CLEAN 10-CATEGORY ROW LIST                                        */
        /* ================================================================= */
        <section className="space-y-2.5" aria-label={isUr ? 'مجموعہ کی اقسام' : 'Collection Categories'}>
          <div className="noor-card divide-y divide-border/60 overflow-hidden p-0">
            {/* Categories 1 - 8 */}
            {systemCategories.map((cat) => {
              const count = itemCountByCollectionId.get(cat.id) ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setView({ type: 'category', collectionId: cat.id })}
                  className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/5 rtl:text-right"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${getToneClasses(
                        cat.tone
                      )}`}
                    >
                      <i className={`${cat.icon} text-xl`} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-foreground sm:text-base">
                        {isUr && cat.nameUr ? cat.nameUr : cat.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-foreground">
                      {count}
                    </span>
                    <i
                      className={`${
                        dir === 'rtl' ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'
                      } text-lg text-muted-foreground`}
                    />
                  </div>
                </button>
              );
            })}

            {/* Category 9: Personal Notes (Standalone + Item-Attached Notes) */}
            <button
              type="button"
              onClick={() => setView({ type: 'notes' })}
              className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/5 rtl:text-right"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-600/35 bg-amber-600/12 text-amber-700 dark:text-amber-300">
                  <i className="ri-sticky-note-line text-xl" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground sm:text-base">
                    {isUr ? 'ذاتی نوٹس' : 'Personal Notes'}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {isUr
                      ? 'آپ کے تحریری نوٹس اور محفوظ آیات و احادیث پر تبصرے'
                      : 'Standalone written study notes & reflections on saved items'}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-foreground">
                  {personalNotesItems.length}
                </span>
                <i
                  className={`${
                    dir === 'rtl' ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'
                  } text-lg text-muted-foreground`}
                />
              </div>
            </button>

            {/* Category 10: My Custom Folders */}
            <button
              type="button"
              onClick={() => setView({ type: 'folders' })}
              className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/5 rtl:text-right"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/12 text-primary">
                  <i className="ri-folders-line text-xl" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground sm:text-base">
                    {isUr ? 'میرے ذاتی فولڈرز' : 'My Custom Folders'}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {isUr
                      ? 'آیات، احادیث، مسائل اور نوٹس کو اپنے موضوعات کے فولڈرز میں جمع کریں'
                      : 'Create topic folders mixing Quran, Hadith, Fiqh & personal notes'}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-foreground">
                  {customFolders.length}
                </span>
                <i
                  className={`${
                    dir === 'rtl' ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'
                  } text-lg text-muted-foreground`}
                />
              </div>
            </button>

            {/* Category 11: My Created Cards (from Islamic Card Studio) */}
            <button
              type="button"
              onClick={() => {
                setCardActionFeedback(null);
                const firstPopulated =
                  CREATED_CARD_SUBCATEGORIES.find(
                    (s) => createdCardsBySubCategory[s.id].length > 0
                  )?.id ?? 'quran';
                setView({ type: 'created-cards', subCategory: firstPopulated });
              }}
              className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/5 rtl:text-right"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/12 text-primary">
                  <i className="ri-gallery-line text-xl" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground sm:text-base">
                    {isUr ? 'میرے تیار کردہ کارڈز' : 'My Created Cards'}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {isUr
                      ? 'کارڈ اسٹوڈیو سے محفوظ الٹرا ایچ ڈی قرآنی، حدیث اور دعا کارڈز'
                      : 'Ultra-HD Quran, Hadith & Dua cards saved from Card Studio'}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-foreground">
                  {createdCardItems.length}
                </span>
                <i
                  className={`${
                    dir === 'rtl' ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'
                  } text-lg text-muted-foreground`}
                />
              </div>
            </button>

            {/* Uncategorized safety row if any items remain without folder links */}
            {uncategorizedCount > 0 && (
              <button
                type="button"
                onClick={() => setView({ type: 'uncategorized' })}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/5 rtl:text-right"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground">
                    <i className="ri-inbox-unarchive-line text-xl" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      {isUr ? 'بغیر زمرہ محفوظ مواد' : 'Uncategorized Saved Items'}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {isUr ? 'حذف شدہ فولڈرز سے محفوظ شدہ آئٹمز' : 'Items preserved after folder removal'}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-foreground">
                    {uncategorizedCount}
                  </span>
                  <i
                    className={`${
                      dir === 'rtl' ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'
                    } text-lg text-muted-foreground`}
                  />
                </div>
              </button>
            )}
          </div>

          {/* Dedicated Create New Folder CTA row directly visible in My Collection */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={openNewFolderModal}
              className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-card border border-dashed border-primary/50 bg-primary/5 px-4 py-3 text-xs font-bold text-primary transition-colors hover:bg-primary/10 sm:text-sm"
            >
              <i className="ri-folder-add-line text-lg" />
              <span>{isUr ? 'نیا ذاتی فولڈر بنائیں' : 'Create New Folder'}</span>
            </button>
            <button
              type="button"
              onClick={() => openNewNoteModal()}
              className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-card border border-dashed border-border bg-card px-4 py-3 text-xs font-bold text-foreground transition-colors hover:border-primary/45 hover:text-primary sm:text-sm"
            >
              <i className="ri-sticky-note-add-line text-lg text-amber-600 dark:text-amber-400" />
              <span>{isUr ? 'ذاتی نوٹ لکھیں' : 'Write Personal Note'}</span>
            </button>
          </div>
        </section>
      ) : view.type === 'created-cards' ? (
        /* ================================================================= */
        /* MY CREATED CARDS SECTION (Quran Cards / Hadith Cards / Dua Cards) */
        /* ================================================================= */
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setCardActionFeedback(null);
                setView({ type: 'root' });
              }}
              className="noor-btn-ghost min-h-[40px] border border-border !px-3 !text-xs"
            >
              <i className={dir === 'rtl' ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              <span>{isUr ? 'تمام اقسام' : 'All Categories'}</span>
            </button>

            <Link
              to="/features/card-studio"
              className="noor-btn-primary min-h-[40px] !px-3.5 !text-xs"
            >
              <i className="ri-add-circle-line" />
              <span>{isUr ? 'نیا کارڈ بنائیں' : 'Create New Card'}</span>
            </Link>
          </div>

          <div className="noor-card flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/12 text-primary">
                <i className="ri-gallery-line text-xl" />
              </span>
              <div className="min-w-0">
                <h2 className="noor-title truncate text-base font-bold text-foreground sm:text-lg">
                  {isUr ? 'میرے تیار کردہ کارڈز' : 'My Created Cards'}
                </h2>
                <p className="truncate text-xs text-muted-foreground">
                  {isUr
                    ? 'محفوظ الٹرا ایچ ڈی کارڈز — کسی بھی وقت دیکھیں، ایکسپورٹ یا شیئر کریں'
                    : 'Saved Ultra-HD cards organized by Quran, Hadith & Dua'}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold tabular-nums text-primary">
              {createdCardItems.length}
            </span>
          </div>

          {/* 3 Separate Subcategory Tabs */}
          <div className="grid grid-cols-3 gap-2" role="tablist" aria-label={isUr ? 'کارڈ کی اقسام' : 'Card Categories'}>
            {CREATED_CARD_SUBCATEGORIES.map((sub) => {
              const active = view.subCategory === sub.id;
              const subCount = createdCardsBySubCategory[sub.id].length;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCardActionFeedback(null);
                    setView({ type: 'created-cards', subCategory: sub.id });
                  }}
                  className={`flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all sm:flex-row sm:gap-1.5 ${
                    active
                      ? 'noor-btn-selected shadow-sm'
                      : 'border-border bg-card text-foreground hover:border-primary/40'
                  }`}
                >
                  <i className={`${sub.icon} shrink-0 text-base`} />
                  <span className="truncate text-[11px] font-bold sm:text-xs">
                    {isUr ? sub.ur : sub.en}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      active ? 'bg-white/20 text-current' : 'bg-surface text-muted-foreground'
                    }`}
                  >
                    {subCount}
                  </span>
                </button>
              );
            })}
          </div>

          {cardActionFeedback && (
            <div
              role="status"
              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                cardActionFeedback.ok
                  ? 'border-emerald-600/35 bg-emerald-600/10 text-emerald-800 dark:text-emerald-300'
                  : 'border-red-500/35 bg-red-500/10 text-red-700 dark:text-red-300'
              }`}
            >
              <span className="flex min-w-0 flex-1 items-center gap-1.5">
                <i
                  className={`${
                    cardActionFeedback.ok ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'
                  } shrink-0 text-sm`}
                />
                <span>{cardActionFeedback.message}</span>
              </span>
              {cardActionFeedback.canOpenSettings && (
                <button
                  type="button"
                  onClick={() => openAppPermissionSettings()}
                  className="shrink-0 cursor-pointer rounded-lg border border-current/30 px-2.5 py-1 text-[10px] font-bold hover:bg-current/10"
                >
                  {isUr ? 'سیٹنگز کھولیں' : 'Open Settings'}
                </button>
              )}
            </div>
          )}

          {(() => {
            const activeSubItems = createdCardsBySubCategory[view.subCategory];
            const activeSubMeta =
              CREATED_CARD_SUBCATEGORIES.find((s) => s.id === view.subCategory) ??
              CREATED_CARD_SUBCATEGORIES[0];

            if (activeSubItems.length === 0) {
              return (
                <div className="noor-card p-8 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                    <i className={`${activeSubMeta.icon} text-2xl`} />
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-foreground">
                    {isUr
                      ? `${activeSubMeta.ur} میں ابھی کوئی کارڈ محفوظ نہیں ہے`
                      : `No ${activeSubMeta.en} saved yet`}
                  </h3>
                  <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                    {isUr
                      ? 'اسلامی کارڈ اسٹوڈیو میں کارڈ بنا کر "میرے مجموعہ میں محفوظ کریں" پر کلک کریں تو وہ خودکار اس زمرے میں محفوظ ہو جائے گا۔'
                      : 'Design a card in Islamic Card Studio and tap "Save to My Collection" — it will automatically appear here.'}
                  </p>
                  <Link
                    to="/features/card-studio"
                    className="noor-btn-primary mt-4 inline-flex min-h-[42px] items-center gap-1.5 !text-xs"
                  >
                    <i className="ri-gallery-line" />
                    {isUr ? 'کارڈ اسٹوڈیو کھولیں' : 'Open Card Studio'}
                  </Link>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {activeSubItems.map((item) => {
                  const thumbUrl = cardThumbUrls[item.id];
                  const ratio = getCardAspectRatioFromItem(item);
                  const dimSpec = CARD_DIMENSIONS[ratio];
                  const exportW = Number(item.metadata?.exportWidth) || dimSpec.exportWidth;
                  const exportH = Number(item.metadata?.exportHeight) || dimSpec.exportHeight;
                  const isExporting =
                    cardBusyState?.itemId === item.id && cardBusyState.action === 'export';
                  const isSharing =
                    cardBusyState?.itemId === item.id && cardBusyState.action === 'share';

                  return (
                    <article
                      key={item.id}
                      className="noor-card flex flex-col justify-between overflow-hidden p-2.5 transition-all hover:border-primary/45"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          recordItemOpened(item.id);
                          setCardActionFeedback(null);
                          setActiveCreatedCard(item);
                        }}
                        className="group block w-full cursor-pointer text-left rtl:text-right"
                      >
                        <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-[#FCF9F1] p-1.5">
                          {thumbUrl ? (
                            <img
                              src={thumbUrl}
                              alt={isUr && item.titleUr ? item.titleUr : item.title}
                              className="h-full w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center text-[#1C2A24]">
                              <i className={`${activeSubMeta.icon} text-2xl text-emerald-700`} />
                              {item.arabicText && (
                                <p
                                  dir="rtl"
                                  className="font-arabic line-clamp-3 text-sm leading-relaxed"
                                >
                                  {item.arabicText}
                                </p>
                              )}
                              <span className="text-[10px] font-semibold opacity-70">
                                {isUr ? 'پیش منظر کے لیے ٹیپ کریں' : 'Tap to preview'}
                              </span>
                            </div>
                          )}
                          <span
                            dir="ltr"
                            className="absolute right-1.5 bottom-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[9px] font-bold text-white backdrop-blur-xs"
                          >
                            {ratio}
                          </span>
                        </div>

                        <div className="mt-2 px-0.5">
                          <h3 className="truncate text-xs font-bold text-foreground group-hover:text-primary">
                            <MixedArabicText
                              text={isUr && item.titleUr ? item.titleUr : item.title}
                            />
                          </h3>
                          <p className="mt-0.5 truncate text-[10px] text-muted-foreground tabular-nums" dir="ltr">
                            {exportW}×{exportH} · {new Date(item.updatedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </button>

                      <div className="mt-2 grid grid-cols-3 gap-1 border-t border-border/50 pt-2">
                        <button
                          type="button"
                          disabled={cardBusyState !== null}
                          onClick={() => {
                            setCardActionFeedback(null);
                            setCardExportTarget(item);
                          }}
                          aria-label={isUr ? 'ایکسپورٹ' : 'Export'}
                          title={isUr ? 'ایکسپورٹ (PNG / JPEG)' : 'Export (PNG / JPEG)'}
                          className="flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-lg border border-primary/35 bg-primary/10 px-1.5 text-[11px] font-bold text-primary hover:bg-primary/18 disabled:opacity-50"
                        >
                          <i
                            className={
                              isExporting ? 'ri-loader-4-line animate-spin' : 'ri-download-2-line'
                            }
                          />
                          <span className="hidden sm:inline">{isUr ? 'ایکسپورٹ' : 'Export'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={cardBusyState !== null}
                          onClick={() => void handleShareSavedCard(item)}
                          aria-label={isUr ? 'شیئر' : 'Share'}
                          title={isUr ? 'شیئر کریں' : 'Share Card'}
                          className="flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-lg border border-border bg-surface px-1.5 text-[11px] font-semibold text-foreground hover:border-primary/40 hover:text-primary disabled:opacity-50"
                        >
                          <i
                            className={
                              isSharing ? 'ri-loader-4-line animate-spin' : 'ri-share-forward-line'
                            }
                          />
                          <span className="hidden sm:inline">{isUr ? 'شیئر' : 'Share'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={cardBusyState !== null}
                          onClick={() => setCardDeleteConfirm(item)}
                          aria-label={isUr ? 'حذف' : 'Delete'}
                          title={isUr ? 'حذف کریں' : 'Delete Card'}
                          className="flex min-h-[34px] cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-1.5 text-[11px] font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-600 disabled:opacity-50"
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            );
          })()}
        </section>
      ) : view.type === 'folders' ? (
        /* ================================================================= */
        /* MY CUSTOM FOLDERS DIRECTORY                                       */
        /* ================================================================= */
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setView({ type: 'root' })}
              className="noor-btn-ghost min-h-[40px] border border-border !px-3 !text-xs"
            >
              <i className={dir === 'rtl' ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              <span>{isUr ? 'تمام اقسام' : 'All Categories'}</span>
            </button>

            <button
              type="button"
              onClick={openNewFolderModal}
              className="noor-btn-primary min-h-[40px] !px-3.5 !text-xs"
            >
              <i className="ri-folder-add-line" />
              <span>{isUr ? 'نیا فولڈر بنائیں' : 'Create New Folder'}</span>
            </button>
          </div>

          <div className="noor-card p-4">
            <h2 className="noor-title text-base font-bold text-foreground sm:text-lg">
              {isUr ? 'میرے ذاتی فولڈرز' : 'My Custom Folders'}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {isUr
                ? 'آپ ہر فولڈر میں قرآن، حدیث، دعا، فقہ اور اپنے تحریری نوٹس ایک ساتھ جمع کر سکتے ہیں۔'
                : 'Organize any mix of Quran verses, Hadith, Duas, Fiqh & personal written notes into topic folders.'}
            </p>
          </div>

          {customFolders.length === 0 ? (
            <div className="noor-card p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                <i className="ri-folder-add-line text-2xl" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-foreground">
                {isUr ? 'ابھی کوئی ذاتی فولڈر نہیں ہے' : 'No custom folders yet'}
              </h3>
              <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                {isUr
                  ? 'مطالعہ کے موضوعات مثلاً "آخرت"، "رمضان" یا "جمعہ کے نوٹس" کے لیے فولڈر بنائیں۔'
                  : 'Create folders for your personal study topics such as Akhirah, Ramadan, or Friday Notes.'}
              </p>
              <button
                type="button"
                onClick={openNewFolderModal}
                className="noor-btn-primary mt-4 min-h-[42px] !text-xs"
              >
                <i className="ri-folder-add-line" />
                {isUr ? 'پہلا فولڈر بنائیں' : 'Create First Folder'}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {customFolders.map((folder) => {
                const count = itemCountByCollectionId.get(folder.id) ?? 0;
                return (
                  <div
                    key={folder.id}
                    className="noor-card flex items-center justify-between gap-3 p-3.5 transition-colors hover:border-primary/45"
                  >
                    <button
                      type="button"
                      onClick={() => setView({ type: 'folder', folderId: folder.id })}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left rtl:text-right"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${getToneClasses(
                          folder.tone
                        )}`}
                      >
                        <i className={`${folder.icon} text-xl`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-foreground sm:text-base">
                          {folder.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {folder.description || (isUr ? 'ذاتی موضوعاتی فولڈر' : 'Custom study folder')} ·{' '}
                          <span className="font-semibold text-primary">
                            {count} {isUr ? 'آئٹمز' : count === 1 ? 'item' : 'items'}
                          </span>
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setFolderEditor({
                            mode: 'edit',
                            target: folder,
                            name: folder.name,
                            description: folder.description,
                            icon: folder.icon,
                            tone: folder.tone,
                          })
                        }
                        aria-label={`Edit ${folder.name}`}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-primary"
                      >
                        <i className="ri-edit-line text-sm" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFolderDeleteConfirm({ folder, deleteOrphaned: false })
                        }
                        aria-label={`Delete ${folder.name}`}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-rose-600"
                      >
                        <i className="ri-delete-bin-line text-sm" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* ================================================================= */
        /* DRILL-DOWN ITEMS LIST (CATEGORY / FOLDER / PERSONAL NOTES)        */
        /* ================================================================= */
        <section className="space-y-3">
          {/* Top Breadcrumb + Contextual Folder/Note Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                setView(view.type === 'folder' ? { type: 'folders' } : { type: 'root' })
              }
              className="noor-btn-ghost min-h-[40px] border border-border !px-3 !text-xs"
            >
              <i className={dir === 'rtl' ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
              <span>
                {view.type === 'folder'
                  ? isUr
                    ? 'تمام ذاتی فولڈرز'
                    : 'All Custom Folders'
                  : isUr
                    ? 'تمام اقسام'
                    : 'All Categories'}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {(view.type === 'notes' || view.type === 'folder') && (
                <button
                  type="button"
                  onClick={() =>
                    openNewNoteModal(view.type === 'folder' ? view.folderId : undefined)
                  }
                  className="noor-btn-primary min-h-[40px] !px-3 !text-xs"
                >
                  <i className="ri-sticky-note-add-line" />
                  <span>
                    {view.type === 'folder'
                      ? isUr
                        ? 'فولڈر میں نوٹ لکھیں'
                        : 'Write Note in Folder'
                      : isUr
                        ? 'نیا ذاتی نوٹ لکھیں'
                        : 'Write Personal Note'}
                  </span>
                </button>
              )}

              {view.type === 'folder' && activeCategoryCol && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setFolderEditor({
                        mode: 'edit',
                        target: activeCategoryCol,
                        name: activeCategoryCol.name,
                        description: activeCategoryCol.description,
                        icon: activeCategoryCol.icon,
                        tone: activeCategoryCol.tone,
                      })
                    }
                    className="noor-btn-ghost min-h-[40px] border border-border !px-2.5 !text-xs"
                  >
                    <i className="ri-edit-line" />
                    <span>{isUr ? 'نام تبدیل' : 'Rename'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFolderDeleteConfirm({
                        folder: activeCategoryCol,
                        deleteOrphaned: false,
                      })
                    }
                    className="noor-btn-ghost min-h-[40px] border border-rose-500/35 !px-2.5 !text-xs !text-rose-600 dark:!text-rose-400"
                  >
                    <i className="ri-delete-bin-line" />
                    <span>{isUr ? 'حذف' : 'Delete'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Section Title Banner */}
          <div className="noor-card flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                  activeCategoryCol
                    ? getToneClasses(activeCategoryCol.tone)
                    : view.type === 'notes'
                      ? 'border-amber-600/35 bg-amber-600/12 text-amber-700 dark:text-amber-300'
                      : 'border-border bg-surface text-muted-foreground'
                }`}
              >
                <i
                  className={`${
                    activeCategoryCol?.icon ??
                    (view.type === 'notes' ? 'ri-sticky-note-line' : 'ri-inbox-unarchive-line')
                  } text-xl`}
                />
              </span>
              <div className="min-w-0">
                <h2 className="noor-title truncate text-base font-bold text-foreground sm:text-lg">
                  {activeCategoryCol
                    ? isUr && activeCategoryCol.nameUr
                      ? activeCategoryCol.nameUr
                      : activeCategoryCol.name
                    : view.type === 'notes'
                      ? isUr
                        ? 'ذاتی نوٹس'
                        : 'Personal Notes'
                      : isUr
                        ? 'بغیر زمرہ محفوظ مواد'
                        : 'Uncategorized Items'}
                </h2>
                <p className="truncate text-xs text-muted-foreground">
                  {activeCategoryCol?.description ||
                    (view.type === 'notes'
                      ? isUr
                        ? 'تحریری نوٹس اور محفوظ آیات و احادیث کے تبصرے'
                        : 'Written reflections & attached study notes'
                      : '')}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold tabular-nums text-primary">
              {displayedItems.length}
            </span>
          </div>

          {displayedItems.length === 0 ? (
            <div className="noor-card p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                <i
                  className={`${
                    activeCategoryCol?.icon ??
                    (view.type === 'notes' ? 'ri-sticky-note-line' : 'ri-bookmark-3-line')
                  } text-2xl`}
                />
              </span>
              <h3 className="mt-3 text-sm font-bold text-foreground">
                {view.type === 'notes'
                  ? isUr
                    ? 'ابھی کوئی ذاتی نوٹ نہیں ہے'
                    : 'No personal notes yet'
                  : view.type === 'folder'
                    ? isUr
                      ? 'یہ فولڈر ابھی خالی ہے'
                      : 'This folder is empty'
                    : isUr
                      ? 'اس زمرے میں ابھی کوئی محفوظ مواد نہیں'
                      : 'Nothing saved in this category yet'}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                {view.type === 'notes'
                  ? isUr
                    ? 'اپنی اسلامی تحقیق، دروس یا تدبر لکھنے کے لیے اوپر "نیا ذاتی نوٹ لکھیں" پر کلک کریں۔'
                    : 'Tap "Write Personal Note" above to add standalone study notes or add notes while saving any Ayah or Hadith.'
                  : view.type === 'folder'
                    ? isUr
                      ? 'کسی بھی آیت، حدیث، دعا یا مسئلے پر "محفوظ کریں" دبا کر یہ فولڈر منتخب کریں، یا یہاں نیا ذاتی نوٹ لکھیں۔'
                      : 'Tap Save on any Quran verse, Hadith, Dua, or Fiqh guide and select this folder — or write a personal note directly inside.'
                    : isUr
                      ? 'متعلقہ حصے میں جا کر کسی بھی مواد کو بُک مارک / محفوظ کریں۔'
                      : 'Browse that section in the Library and tap Save to add items here.'}
              </p>
              {(view.type === 'notes' || view.type === 'folder') && (
                <button
                  type="button"
                  onClick={() =>
                    openNewNoteModal(view.type === 'folder' ? view.folderId : undefined)
                  }
                  className="noor-btn-primary mt-4 min-h-[42px] !text-xs"
                >
                  <i className="ri-sticky-note-add-line" />
                  {isUr ? 'ذاتی نوٹ لکھیں' : 'Write Personal Note'}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">{displayedItems.map(renderSavedItemCard)}</div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* ITEM DETAIL READER MODAL                                          */}
      {/* ================================================================= */}
      {liveActiveItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[91] flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setActiveItem(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="collection-item-reader-title"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[92dvh] w-full max-w-2xl animate-pop overflow-y-auto rounded-b-none border-primary/35 p-4 shadow-lift sm:rounded-b-card sm:p-6"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="noor-pill border-primary/35 bg-primary/10 text-primary">
                      {getKindLabel(liveActiveItem.kind, lang)}
                    </span>
                    {liveActiveItem.grade && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getHadithGradeBadgeClasses(
                          liveActiveItem.grade,
                          liveActiveItem.gradeCategory
                        )}`}
                      >
                        {liveActiveItem.grade}
                      </span>
                    )}
                    {liveActiveItem.aiGenerated && (
                      <span className="rounded-full border border-amber-500/40 bg-amber-500/12 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        {isUr ? 'اے آئی سے تیار کردہ جواب' : 'AI-Generated Answer'}
                      </span>
                    )}
                  </div>
                  <h2
                    id="collection-item-reader-title"
                    className="noor-title mt-1.5 text-lg font-bold text-foreground sm:text-xl"
                  >
                    <MixedArabicText
                      text={
                        isUr && liveActiveItem.titleUr
                          ? liveActiveItem.titleUr
                          : liveActiveItem.title
                      }
                    />
                  </h2>
                  {liveActiveItem.reference && (
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                      <MixedArabicText text={liveActiveItem.reference} />
                      {liveActiveItem.gradeBy ? ` · ${liveActiveItem.gradeBy}` : ''}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleFavoriteItem(liveActiveItem.id)}
                    aria-label={liveActiveItem.isFavorite ? 'Remove favorite' : 'Favorite'}
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      liveActiveItem.isFavorite
                        ? 'border-amber-500/50 bg-amber-500/15 text-amber-500'
                        : 'border-border bg-surface text-muted-foreground hover:text-amber-500'
                    }`}
                  >
                    <i className={`${liveActiveItem.isFavorite ? 'ri-star-fill' : 'ri-star-line'} text-lg`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                  >
                    <i className="ri-close-line text-lg" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                {liveActiveItem.aiGenerated && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-foreground">
                    <i className="ri-information-line mr-1.5 text-amber-600 dark:text-amber-300" />
                    {isUr
                      ? 'یہ اے آئی اسسٹنٹ کا تیار کردہ خلاصہ ہے؛ براہِ راست وحی یا فتویٰ نہیں۔'
                      : 'Notice: This saved entry is an AI-generated assistant answer and not direct scripture or formal fatwa.'}
                  </div>
                )}

                {liveActiveItem.arabicText && (
                  <div className="ayah-frame !p-4 sm:!p-5" dir="rtl">
                    <p
                      className={`font-arabic text-right leading-[2.35] ${
                        liveActiveItem.kind === 'hadith'
                          ? getHadithTextColorClasses(
                              liveActiveItem.grade,
                              liveActiveItem.gradeCategory
                            )
                          : 'text-foreground'
                      }`}
                      style={{ fontSize: `${settings.arabicSize}px` }}
                    >
                      {liveActiveItem.kind === 'ayah' || liveActiveItem.kind === 'surah' ? (
                        <QuranArabicText text={liveActiveItem.arabicText} />
                      ) : (
                        liveActiveItem.arabicText
                      )}
                    </p>
                  </div>
                )}

                {liveActiveItem.transliteration && (
                  <p className="text-center text-xs italic text-primary" dir="ltr">
                    {liveActiveItem.transliteration}
                  </p>
                )}

                {liveActiveItem.urduText && (
                  <p
                    dir="rtl"
                    className={`font-urdu urdu-line text-right leading-[2.1] ${
                      liveActiveItem.kind === 'hadith'
                        ? getHadithTextColorClasses(
                            liveActiveItem.grade,
                            liveActiveItem.gradeCategory
                          )
                        : 'text-foreground/95'
                    }`}
                    style={{ fontSize: `${settings.urduSize}px` }}
                  >
                    {liveActiveItem.urduText}
                  </p>
                )}

                {liveActiveItem.englishText && (
                  <p
                    dir="ltr"
                    className={`text-left leading-relaxed ${
                      liveActiveItem.kind === 'hadith'
                        ? getHadithTextColorClasses(
                            liveActiveItem.grade,
                            liveActiveItem.gradeCategory
                          )
                        : 'text-foreground/90'
                    }`}
                    style={{ fontSize: `${settings.translationSize}px` }}
                  >
                    {liveActiveItem.englishText}
                  </p>
                )}

                {liveActiveItem.audioUrl && (
                  <div className="rounded-xl border border-border bg-surface p-3" dir="ltr">
                    <p className="mb-1.5 text-[11px] font-bold text-primary">
                      <i className="ri-volume-up-line mr-1" />
                      Audio Recitation
                    </p>
                    <audio controls preload="none" src={liveActiveItem.audioUrl} className="w-full" />
                  </div>
                )}

                {/* Structurally Separate Personal Note */}
                <section className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-3.5 sm:p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                      <i className="ri-sticky-note-line" />
                      <span>
                        {isUr
                          ? 'ذاتی نوٹ و تدبر (اصل متن سے علیحدہ)'
                          : 'Personal Note / Reflection (User Note)'}
                      </span>
                    </h3>
                    {notesByItemId.get(liveActiveItem.id) && (
                      <button
                        type="button"
                        onClick={() => {
                          setReaderNoteDraft('');
                          savePersonalNote(liveActiveItem.id, '');
                          showToast(isUr ? 'ذاتی نوٹ حذف ہو گیا' : 'Personal note cleared');
                        }}
                        className="cursor-pointer text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                      >
                        {isUr ? 'نوٹ حذف کریں' : 'Delete Note'}
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={readerNoteDraft}
                    onChange={(e) => setReaderNoteDraft(e.target.value)}
                    placeholder={
                      isUr
                        ? 'اس آیت، حدیث یا مسئلے کے بارے میں اپنا ذاتی نوٹ لکھیں...'
                        : 'Add or edit your personal note (original scripture above remains completely untouched)...'
                    }
                    className="noor-input !py-2 !text-xs leading-relaxed"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openSaveModal({
                          canonicalKey: liveActiveItem.canonicalKey,
                          kind: liveActiveItem.kind,
                          title: liveActiveItem.title,
                          titleUr: liveActiveItem.titleUr,
                          subtitle: liveActiveItem.subtitle,
                          subtitleUr: liveActiveItem.subtitleUr,
                          arabicText: liveActiveItem.arabicText,
                          urduText: liveActiveItem.urduText,
                          englishText: liveActiveItem.englishText,
                          transliteration: liveActiveItem.transliteration,
                          reference: liveActiveItem.reference,
                          grade: liveActiveItem.grade,
                          gradeCategory: liveActiveItem.gradeCategory,
                          gradeBy: liveActiveItem.gradeBy,
                          audioUrl: liveActiveItem.audioUrl,
                          href: liveActiveItem.href,
                          aiGenerated: liveActiveItem.aiGenerated,
                          aiNotice: liveActiveItem.aiNotice,
                          metadata: liveActiveItem.metadata,
                        })
                      }
                      className="cursor-pointer text-xs font-bold text-primary hover:underline"
                    >
                      <i className="ri-folder-transfer-line mr-1" />
                      {isUr ? 'ذاتی فولڈرز میں منظم کریں' : 'Manage Folders'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        savePersonalNote(liveActiveItem.id, readerNoteDraft);
                        showToast(isUr ? 'ذاتی نوٹ محفوظ ہو گیا' : 'Personal note saved');
                      }}
                      className="noor-btn-primary !px-3.5 !py-1.5 !text-xs"
                    >
                      <i className="ri-save-line" />
                      {isUr ? 'نوٹ محفوظ کریں' : 'Save Note'}
                    </button>
                  </div>
                </section>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={liveActiveItem.href}
                      onClick={() => setActiveItem(null)}
                      className="noor-btn-primary !px-3.5 !py-2 !text-xs"
                    >
                      <i className="ri-external-link-line" />
                      {isUr ? 'اصل باب میں کھولیں' : 'Open in Source'}
                    </Link>
                    <button
                      type="button"
                      onClick={async () => {
                        const txt = formatCollectionItemsAsText([liveActiveItem], notesByItemId, {
                          heading: liveActiveItem.title,
                          includePersonalNotes: true,
                        });
                        try {
                          if (typeof navigator.share === 'function') {
                            await navigator.share({ title: liveActiveItem.title, text: txt });
                            return;
                          }
                        } catch {
                          // fallback
                        }
                        try {
                          await navigator.clipboard.writeText(txt);
                          showToast(isUr ? 'کاپی ہو گیا' : 'Copied');
                        } catch {
                          showToast(isUr ? 'کاپی ہو گیا' : 'Copied');
                        }
                      }}
                      className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs"
                    >
                      <i className="ri-share-forward-line" />
                      {isUr ? 'شیئر / کاپی' : 'Share / Copy'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      deleteSavedItem(liveActiveItem.id);
                      setActiveItem(null);
                      showToast(isUr ? 'آئٹم ہٹا دیا گیا' : 'Item deleted from Collection');
                    }}
                    className="noor-btn-ghost border border-rose-500/40 !px-3 !py-2 !text-xs !text-rose-600 dark:!text-rose-400"
                  >
                    <i className="ri-delete-bin-line" />
                    {isUr ? 'حذف' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* CREATE / EDIT CUSTOM FOLDER MODAL                                 */}
      {/* ================================================================= */}
      {folderEditor &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setFolderEditor(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card w-full max-w-md animate-pop p-4 shadow-lift sm:p-5"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <h3 className="noor-title text-lg font-bold text-foreground">
                  {folderEditor.mode === 'create'
                    ? isUr
                      ? 'نیا ذاتی فولڈر بنائیں'
                      : 'Create New Folder'
                    : isUr
                      ? 'فولڈر میں ترمیم کریں'
                      : 'Edit Folder'}
                </h3>
                <button
                  type="button"
                  onClick={() => setFolderEditor(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground"
                >
                  <i className="ri-close-line" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="noor-label">{isUr ? 'فولڈر کا نام' : 'Folder Name'}</label>
                  <input
                    type="text"
                    value={folderEditor.name}
                    onChange={(e) =>
                      setFolderEditor({ ...folderEditor, name: e.target.value })
                    }
                    placeholder={isUr ? 'مثلاً آخرت، رمضان مطالعہ' : 'e.g., Akhirah, Ramadan Study'}
                    className="noor-input !text-sm"
                  />
                </div>
                <div>
                  <label className="noor-label">
                    {isUr ? 'تفصیل (اختیاری)' : 'Description (Optional)'}
                  </label>
                  <textarea
                    rows={2}
                    value={folderEditor.description}
                    onChange={(e) =>
                      setFolderEditor({ ...folderEditor, description: e.target.value })
                    }
                    placeholder={isUr ? 'مختصر وضاحت...' : 'Brief description...'}
                    className="noor-input !text-xs"
                  />
                </div>
                <div>
                  <span className="noor-label">{isUr ? 'آئیکن اور رنگ' : 'Icon & Color'}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {COLLECTION_ICON_CHOICES.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => setFolderEditor({ ...folderEditor, icon: ic })}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border text-base ${
                          folderEditor.icon === ic
                            ? 'noor-btn-selected'
                            : 'border-border bg-surface text-foreground'
                        }`}
                      >
                        <i className={ic} />
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    {COLLECTION_TONE_CHOICES.map((tone) => (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setFolderEditor({ ...folderEditor, tone: tone.id })}
                        aria-label={tone.label}
                        className={`h-7 w-7 cursor-pointer rounded-full ${tone.chipCls} ${
                          folderEditor.tone === tone.id
                            ? 'ring-2 ring-foreground ring-offset-2 ring-offset-card'
                            : 'opacity-75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-border/60 pt-3">
                  <button
                    type="button"
                    onClick={() => setFolderEditor(null)}
                    className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs"
                  >
                    {isUr ? 'منسوخ' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveFolderEditor}
                    disabled={!folderEditor.name.trim()}
                    className="noor-btn-primary !px-4 !py-2 !text-xs disabled:opacity-45"
                  >
                    {isUr ? 'محفوظ کریں' : 'Save Folder'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* STANDALONE PERSONAL NOTE MODAL (Inside Notes OR Custom Folders)     */}
      {/* ================================================================= */}
      {noteEditor &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setNoteEditor(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[90dvh] w-full max-w-md animate-pop overflow-y-auto p-4 shadow-lift sm:p-5"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <h3 className="noor-title text-lg font-bold text-foreground">
                  {noteEditor.canonicalKey
                    ? isUr
                      ? 'ذاتی نوٹ میں ترمیم کریں'
                      : 'Edit Personal Note'
                    : isUr
                      ? 'نیا ذاتی نوٹ لکھیں'
                      : 'Write Personal Note'}
                </h3>
                <button
                  type="button"
                  onClick={() => setNoteEditor(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground"
                >
                  <i className="ri-close-line" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="noor-label">{isUr ? 'نوٹ کا عنوان' : 'Note Title'}</label>
                  <input
                    type="text"
                    value={noteEditor.title}
                    onChange={(e) => setNoteEditor({ ...noteEditor, title: e.target.value })}
                    placeholder={isUr ? 'مثلاً جمعہ کا سبق، صبر کی نصیحت' : 'e.g., Reminder on Sincerity'}
                    className="noor-input !text-sm"
                  />
                </div>
                <div>
                  <label className="noor-label">{isUr ? 'تحریر' : 'Your Note'}</label>
                  <textarea
                    rows={5}
                    value={noteEditor.text}
                    onChange={(e) => setNoteEditor({ ...noteEditor, text: e.target.value })}
                    placeholder={
                      isUr
                        ? 'اپنا ذاتی نوٹ، سبق یا یادداشت یہاں لکھیں...'
                        : 'Write your thoughts, lecture summary, or personal reminder...'
                    }
                    className="noor-input !text-xs leading-relaxed"
                  />
                </div>

                {customFolders.length > 0 && (
                  <div>
                    <span className="noor-label">
                      {isUr ? 'ذاتی فولڈرز میں شامل کریں (اختیاری)' : 'Also Include in Custom Folders'}
                    </span>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {customFolders.map((folder) => {
                        const checked = noteEditor.folderIds.includes(folder.id);
                        return (
                          <button
                            key={folder.id}
                            type="button"
                            onClick={() =>
                              setNoteEditor({
                                ...noteEditor,
                                folderIds: checked
                                  ? noteEditor.folderIds.filter((id) => id !== folder.id)
                                  : [...noteEditor.folderIds, folder.id],
                              })
                            }
                            className={`flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold rtl:text-right ${
                              checked
                                ? 'border-primary bg-primary/12 text-foreground'
                                : 'border-border bg-surface text-foreground'
                            }`}
                          >
                            <i className={`${folder.icon} text-primary`} />
                            <span className="min-w-0 flex-1 truncate">{folder.name}</span>
                            <i
                              className={
                                checked
                                  ? 'ri-checkbox-fill text-primary'
                                  : 'ri-checkbox-blank-line text-muted-foreground'
                              }
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2 border-t border-border/60 pt-3">
                  <button
                    type="button"
                    onClick={() => setNoteEditor(null)}
                    className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs"
                  >
                    {isUr ? 'منسوخ' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveStandaloneNoteModal}
                    disabled={!noteEditor.title.trim() && !noteEditor.text.trim()}
                    className="noor-btn-primary !px-4 !py-2 !text-xs disabled:opacity-45"
                  >
                    <i className="ri-save-line" />
                    {isUr ? 'نوٹ محفوظ کریں' : 'Save Note'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* DELETE CUSTOM FOLDER CONFIRMATION MODAL                           */}
      {/* ================================================================= */}
      {folderDeleteConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[93] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setFolderDeleteConfirm(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card w-full max-w-sm animate-pop border-rose-500/40 p-5 shadow-lift"
            >
              <h3 className="noor-title text-base font-bold text-foreground">
                {isUr
                  ? `"${folderDeleteConfirm.folder.name}" فولڈر حذف کریں؟`
                  : `Delete folder "${folderDeleteConfirm.folder.name}"?`}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {isUr
                  ? 'اس فولڈر کو حذف کرنے سے آپ کے محفوظ اصل آئٹمز (قرآن، حدیث، دعائیں وغیرہ) ان کے بنیادی زمروں اور دیگر فولڈرز میں مکمل طور پر محفوظ رہیں گے۔'
                  : 'Deleting this folder will NOT remove your saved verses, Hadith, or notes from their main categories or other folders.'}
              </p>
              <label className="mt-3 flex cursor-pointer items-start gap-2 rounded-xl border border-border bg-surface/70 p-2.5 text-xs text-foreground">
                <input
                  type="checkbox"
                  checked={folderDeleteConfirm.deleteOrphaned}
                  onChange={(e) =>
                    setFolderDeleteConfirm({
                      ...folderDeleteConfirm,
                      deleteOrphaned: e.target.checked,
                    })
                  }
                  className="mt-0.5"
                />
                <span>
                  {isUr
                    ? 'جو آئٹمز کسی اور زمرے یا فولڈر میں نہیں ہیں انہیں بھی حذف کریں'
                    : 'Also delete items that are not saved anywhere else (otherwise keep in Uncategorized)'}
                </span>
              </label>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFolderDeleteConfirm(null)}
                  className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs"
                >
                  {isUr ? 'منسوخ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const deletedId = folderDeleteConfirm.folder.id;
                    deleteCollection(deletedId, folderDeleteConfirm.deleteOrphaned);
                    if (view.type === 'folder' && view.folderId === deletedId) {
                      setView({ type: 'folders' });
                    }
                    setFolderDeleteConfirm(null);
                    showToast(isUr ? 'فولڈر حذف ہو گیا' : 'Folder deleted');
                  }}
                  className="noor-btn bg-rose-600 px-3.5 py-2 text-xs text-white"
                >
                  {isUr ? 'فولڈر حذف کریں' : 'Delete Folder'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* EXPORT, PRINT & JSON BACKUP / RESTORE MODAL                       */}
      {/* ================================================================= */}
      {exportModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[92] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setExportModalOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[90dvh] w-full max-w-lg animate-pop overflow-y-auto rounded-b-none p-4 shadow-lift sm:rounded-b-card sm:p-5"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div>
                  <h3 className="noor-title text-lg font-bold text-foreground">
                    {isUr ? 'ایکسپورٹ اور آف لائن بیک اپ' : 'Export & Local Backup'}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    {targetExportItems.length}{' '}
                    {isUr ? 'آئٹمز ایکسپورٹ کے لیے تیار' : 'items in current scope'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExportModalOpen(false)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground"
                >
                  <i className="ri-close-line" />
                </button>
              </div>

              <div className="mt-4 space-y-5">
                <section className="space-y-2.5">
                  <span className="noor-label">
                    {isUr ? 'مجموعہ شیئر یا پرنٹ کریں' : 'Share or Export Readable Document'}
                  </span>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2 text-xs text-foreground">
                    <input
                      type="checkbox"
                      checked={includeNotesInExport}
                      onChange={(e) => setIncludeNotesInExport(e.target.checked)}
                    />
                    <span>
                      {isUr
                        ? 'ذاتی نوٹس بھی شامل کریں (اصل متن سے الگ نشان زدہ)'
                        : 'Include personal notes (clearly labeled separate from original text)'}
                    </span>
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={targetExportItems.length === 0}
                      onClick={() => void handleCopyExportText()}
                      className="noor-btn-ghost min-h-[42px] border border-border !text-xs disabled:opacity-45"
                    >
                      <i className="ri-file-copy-line text-primary" />
                      {isUr ? 'متن کاپی کریں' : 'Copy Text'}
                    </button>
                    <button
                      type="button"
                      disabled={targetExportItems.length === 0}
                      onClick={() => void handleDownloadTextExport()}
                      className="noor-btn-ghost min-h-[42px] border border-border !text-xs disabled:opacity-45"
                    >
                      <i className="ri-file-text-line text-primary" />
                      {isUr ? 'ٹیکسٹ (.txt) محفوظ' : 'Save .TXT File'}
                    </button>
                    <button
                      type="button"
                      disabled={targetExportItems.length === 0}
                      onClick={() => void handlePrintOrHtmlExport('print')}
                      className="noor-btn-ghost min-h-[42px] border border-border !text-xs disabled:opacity-45"
                    >
                      <i className="ri-printer-line text-primary" />
                      {isUr ? 'پرنٹ / PDF بنائیں' : 'Print / Save PDF'}
                    </button>
                    <button
                      type="button"
                      disabled={targetExportItems.length === 0}
                      onClick={() => void handlePrintOrHtmlExport('html')}
                      className="noor-btn-ghost min-h-[42px] border border-border !text-xs disabled:opacity-45"
                    >
                      <i className="ri-file-download-line text-primary" />
                      {isUr ? 'HTML دستاویز' : 'Save HTML Doc'}
                    </button>
                  </div>
                </section>

                <section className="space-y-2.5 border-t border-border/60 pt-4">
                  <span className="noor-label">
                    {isUr ? 'مکمل JSON بیک اپ اور بحالی' : 'Full Library JSON Backup & Restore'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleExportJsonBackup()}
                    className="noor-btn-primary min-h-[44px] w-full justify-center !text-xs"
                  >
                    <i className="ri-download-2-line" />
                    {isUr ? 'مکمل بیک اپ (.json) ڈاؤن لوڈ کریں' : 'Export Full Backup (.json)'}
                  </button>

                  <div className="space-y-2.5 rounded-xl border border-border bg-surface/70 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {isUr ? 'بیک اپ بحال کرنے کا طریقہ' : 'Restore Mode'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setImportMode('merge')}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            importMode === 'merge'
                              ? 'noor-btn-selected'
                              : 'border-border bg-card text-foreground'
                          }`}
                        >
                          {isUr ? 'محفوظ انضمام (Merge)' : 'Merge Safely'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setImportMode('replace')}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            importMode === 'replace'
                              ? 'noor-btn-selected'
                              : 'border-border bg-card text-foreground'
                          }`}
                        >
                          {isUr ? 'مکمل تبدیلی (Replace)' : 'Replace All'}
                        </button>
                      </div>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={(e) => void handleBackupFileSelected(e)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="noor-btn-ghost min-h-[42px] w-full justify-center border border-primary/40 !text-xs text-primary"
                    >
                      <i className="ri-upload-2-line" />
                      {isUr ? 'JSON بیک اپ فائل منتخب کریں' : 'Choose JSON Backup File'}
                    </button>

                    {importFeedback && (
                      <p className="text-xs font-medium text-primary">{importFeedback}</p>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* COLLECTION SETTINGS MODAL                                         */}
      {/* ================================================================= */}
      {settingsModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[92] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setSettingsModalOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card max-h-[90dvh] w-full max-w-lg animate-pop overflow-y-auto rounded-b-none p-4 shadow-lift sm:rounded-b-card sm:p-5"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div>
                  <h3 className="noor-title text-lg font-bold text-foreground">
                    {isUr ? 'مجموعہ کی ترتیبات' : 'Collection Settings'}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    {isUr
                      ? 'ترتیب، ڈپلیکیٹ تحفظ اور آف لائن اسٹوریج'
                      : 'Sort preferences, duplicate protection & offline storage'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsModalOpen(false)}
                  aria-label={isUr ? 'بند کریں' : 'Close'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground"
                >
                  <i className="ri-close-line" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="noor-label">
                    {isUr ? 'ڈیفالٹ ترتیب' : 'Default Sort Order'}
                  </label>
                  <select
                    value={colSettings.sortBy}
                    onChange={(e) =>
                      updateCollectionSettings({ sortBy: e.target.value as CollectionSortBy })
                    }
                    className="noor-select !text-xs"
                  >
                    <option value="newest">{isUr ? 'تازہ ترین' : 'Newest Saved'}</option>
                    <option value="oldest">{isUr ? 'قدیم ترین' : 'Oldest Saved'}</option>
                    <option value="title">{isUr ? 'نام کے لحاظ سے' : 'Title A–Z'}</option>
                    <option value="lastOpened">{isUr ? 'حالیہ کھولا گیا' : 'Recently Opened'}</option>
                    <option value="mostViewed">{isUr ? 'زیادہ دیکھا گیا' : 'Most Viewed'}</option>
                  </select>
                </div>

                <div>
                  <label className="noor-label">
                    {isUr ? 'پہلے سے محفوظ آئٹم (ڈپلیکیٹ کنٹرول)' : 'Duplicate Handling'}
                  </label>
                  <select
                    value={colSettings.duplicateHandling || 'update-collections'}
                    onChange={(e) =>
                      updateCollectionSettings({
                        duplicateHandling:
                          e.target.value === 'merge-collections'
                            ? 'merge-collections'
                            : 'update-collections',
                      })
                    }
                    className="noor-select !text-xs"
                  >
                    <option value="update-collections">
                      {isUr
                        ? 'نقل روکیں اور منتخب فولڈرز اپڈیٹ کریں (تجویز کردہ)'
                        : 'Prevent duplicates & edit folder memberships (Recommended)'}
                    </option>
                    <option value="merge-collections">
                      {isUr
                        ? 'نقل روکیں اور پرانے فولڈرز برقرار رکھتے ہوئے نئے شامل کریں'
                        : 'Prevent duplicates & keep existing folders while adding new ones'}
                    </option>
                  </select>
                </div>

                <div className="rounded-xl border border-border bg-surface/70 p-3.5 text-xs">
                  <p className="font-bold text-foreground">
                    <i className="ri-hard-drive-2-line mr-1 text-primary" />
                    {isUr ? 'مقامی آف لائن اسٹوریج' : 'Offline Local Storage'}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {isUr
                      ? `${items.length} آئٹمز، ${customFolders.length} ذاتی فولڈرز، ${notesByItemId.size} منسلک نوٹس · حجم تقریباً ${offlineFootprintKb} KB`
                      : `${items.length} saved items · ${customFolders.length} custom folders · ${notesByItemId.size} attached notes · ${tags.length} tags · ~${offlineFootprintKb} KB stored privately on-device.`}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* CREATED CARD FULL-SCREEN PREVIEW MODAL                            */}
      {/* ================================================================= */}
      {activeCreatedCard &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[94] flex flex-col bg-black/88 backdrop-blur-sm"
            onClick={() => setActiveCreatedCard(null)}
            role="presentation"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={isUr ? 'کارڈ کا مکمل پیش منظر' : 'Full-Screen Card Preview'}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex h-full w-full max-w-3xl flex-col justify-between p-3 sm:p-5"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-white">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold sm:text-sm">
                    <MixedArabicText
                      text={
                        isUr && activeCreatedCard.titleUr
                          ? activeCreatedCard.titleUr
                          : activeCreatedCard.title
                      }
                    />
                  </p>
                  <p className="truncate text-[10px] text-white/75" dir="ltr">
                    {activeCreatedCard.subtitle || `${getCardAspectRatioFromItem(activeCreatedCard)} · Ultra-HD 4K`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCreatedCard(null)}
                  aria-label={isUr ? 'بند کریں' : 'Close'}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <i className="ri-close-line text-lg" />
                </button>
              </div>

              {/* Center Ultra-HD Card Image */}
              <div className="relative my-3 flex min-h-0 flex-1 items-center justify-center">
                {activeCardFullUrl || cardThumbUrls[activeCreatedCard.id] ? (
                  <img
                    src={activeCardFullUrl || cardThumbUrls[activeCreatedCard.id]}
                    alt={
                      isUr && activeCreatedCard.titleUr
                        ? activeCreatedCard.titleUr
                        : activeCreatedCard.title
                    }
                    className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-white/80">
                    <i className="ri-loader-4-line animate-spin text-3xl" />
                    <span className="text-xs">
                      {isUr ? 'کارڈ لوڈ ہو رہا ہے...' : 'Loading Ultra-HD card...'}
                    </span>
                  </div>
                )}

                {activeCardLoading && cardThumbUrls[activeCreatedCard.id] && !activeCardFullUrl && (
                  <span className="absolute bottom-2 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold text-white">
                    <i className="ri-loader-4-line mr-1 animate-spin" />
                    {isUr ? 'الٹرا ایچ ڈی لوڈ ہو رہا ہے...' : 'Loading full 4K resolution...'}
                  </span>
                )}
              </div>

              {/* Bottom Independent Actions Bar */}
              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/60 p-3">
                {cardActionFeedback && (
                  <div
                    role="status"
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[11px] font-medium ${
                      cardActionFeedback.ok
                        ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-100'
                        : 'border-red-500/40 bg-red-500/20 text-red-100'
                    }`}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-1.5">
                      <i
                        className={
                          cardActionFeedback.ok
                            ? 'ri-checkbox-circle-line shrink-0'
                            : 'ri-error-warning-line shrink-0'
                        }
                      />
                      <span>{cardActionFeedback.message}</span>
                    </span>
                    {cardActionFeedback.canOpenSettings && (
                      <button
                        type="button"
                        onClick={() => openAppPermissionSettings()}
                        className="shrink-0 cursor-pointer rounded-lg border border-white/30 px-2 py-1 text-[10px] font-bold hover:bg-white/10"
                      >
                        {isUr ? 'سیٹنگز کھولیں' : 'Open Settings'}
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={cardBusyState !== null}
                    onClick={() => {
                      setCardActionFeedback(null);
                      setCardExportTarget(activeCreatedCard);
                    }}
                    className="noor-btn-primary min-h-[42px] justify-center !text-xs disabled:opacity-60"
                  >
                    <i
                      className={
                        cardBusyState?.itemId === activeCreatedCard.id &&
                        cardBusyState.action === 'export'
                          ? 'ri-loader-4-line animate-spin'
                          : 'ri-download-2-line'
                      }
                    />
                    <span>{isUr ? 'ایکسپورٹ' : 'Export'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={cardBusyState !== null}
                    onClick={() => void handleShareSavedCard(activeCreatedCard)}
                    className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/20 disabled:opacity-60"
                  >
                    <i
                      className={
                        cardBusyState?.itemId === activeCreatedCard.id &&
                        cardBusyState.action === 'share'
                          ? 'ri-loader-4-line animate-spin'
                          : 'ri-share-forward-line'
                      }
                    />
                    <span>{isUr ? 'شیئر' : 'Share'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={cardBusyState !== null}
                    onClick={() => setCardDeleteConfirm(activeCreatedCard)}
                    className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-600/25 px-3 text-xs font-bold text-rose-100 transition-colors hover:bg-rose-600/45 disabled:opacity-60"
                  >
                    <i className="ri-delete-bin-line" />
                    <span>{isUr ? 'حذف' : 'Delete'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* CREATED CARD RE-EXPORT FORMAT MODAL (PNG / JPEG)                  */}
      {/* ================================================================= */}
      {cardExportTarget &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 px-4 backdrop-blur-[2px]"
            onClick={() => setCardExportTarget(null)}
            role="presentation"
          >
            <div
              dir={dir}
              role="dialog"
              aria-modal="true"
              aria-label={isUr ? 'تصویر کی فارمیٹ منتخب کریں' : 'Select Export Format'}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm animate-pop overflow-hidden rounded-card border border-border bg-card p-4 shadow-lift sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h3 className="noor-title text-sm font-bold text-foreground">
                    {isUr ? 'تصویر کی فارمیٹ منتخب کریں' : 'Export Card Format'}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {isUr
                      ? 'الٹرا ایچ ڈی معیار برقرار رکھتے ہوئے محفوظ کریں۔'
                      : 'Export preserving original Ultra-HD 4K quality.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCardExportTarget(null)}
                  aria-label={isUr ? 'بند کریں' : 'Close'}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => void handleExportSavedCard(cardExportTarget, 'png')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-primary/35 bg-surface/85 p-3 text-left transition-all hover:border-primary hover:bg-primary/5 rtl:text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-xs font-extrabold text-primary">
                      PNG
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {isUr ? 'PNG (اصل بغیر کمی معیار)' : 'PNG — Original Lossless'}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {isUr
                          ? 'عربی رسم الخط اور باریک تفصیل کے لیے بہترین'
                          : 'Zero quality loss, sharpest Arabic typography'}
                      </p>
                    </div>
                  </div>
                  <i className="ri-download-2-line shrink-0 text-base text-primary" />
                </button>

                <button
                  type="button"
                  onClick={() => void handleExportSavedCard(cardExportTarget, 'jpeg')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-surface/85 p-3 text-left transition-all hover:border-primary/60 hover:bg-primary/5 rtl:text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                      JPG
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {isUr ? 'JPEG (کم سائز الٹرا ایچ ڈی)' : 'JPEG — Ultra-HD Compact'}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {isUr
                          ? 'گیلری اور میسجنگ کے لیے ہلکی فائل'
                          : 'Full resolution with compact file size'}
                      </p>
                    </div>
                  </div>
                  <i className="ri-download-2-line shrink-0 text-base text-primary" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================================================================= */}
      {/* DELETE CREATED CARD CONFIRMATION MODAL                            */}
      {/* ================================================================= */}
      {cardDeleteConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[96] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setCardDeleteConfirm(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="noor-card w-full max-w-sm animate-pop border-rose-500/40 p-5 shadow-lift"
            >
              <h3 className="noor-title text-base font-bold text-foreground">
                {isUr ? 'یہ کارڈ حذف کریں؟' : 'Delete this saved card?'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {isUr
                  ? `"${cardDeleteConfirm.titleUr || cardDeleteConfirm.title}" کو "میرے تیار کردہ کارڈز" سے مستقل طور پر ہٹا دیا جائے گا۔`
                  : `"${cardDeleteConfirm.title}" will be permanently removed from My Created Cards.`}
              </p>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCardDeleteConfirm(null)}
                  className="noor-btn-ghost border border-border !px-3.5 !py-2 !text-xs"
                >
                  {isUr ? 'منسوخ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmDeleteSavedCard(cardDeleteConfirm)}
                  className="noor-btn bg-rose-600 px-3.5 py-2 text-xs text-white"
                >
                  {isUr ? 'حذف کریں' : 'Delete Card'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
