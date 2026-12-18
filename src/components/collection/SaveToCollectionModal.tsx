import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '@/src/context/AppContext';
import { defaultCollectionIdForKind, useCollection } from '@/src/context/CollectionContext';
import {
  COLLECTION_ICON_CHOICES,
  COLLECTION_TONE_CHOICES,
  getKindLabel,
  getToneClasses,
} from '@/src/lib/collectionStore';
import type { CollectionCategoryTone } from '@/src/lib/collectionTypes';
import { getHadithGradeBadgeClasses } from '@/src/lib/hadithData';

export function SaveToCollectionModal() {
  const { lang, dir, showToast } = useApp();
  const {
    activeSaveDraft,
    closeSaveModal,
    collections,
    settings: colSettings,
    notesByItemId,
    collectionIdsByItemId,
    getSavedItemByCanonicalKey,
    saveToCollections,
    deleteSavedItem,
    createCollection,
  } = useCollection();

  const existingItem = activeSaveDraft
    ? getSavedItemByCanonicalKey(activeSaveDraft.canonicalKey)
    : undefined;

  const [selectedColIds, setSelectedColIds] = useState<string[]>([]);
  const [noteText, setNoteText] = useState('');

  // Inline Create New Folder sub-panel
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderDesc, setNewFolderDesc] = useState('');
  const [newFolderIcon, setNewFolderIcon] = useState<string>('ri-folder-3-line');
  const [newFolderTone, setNewFolderTone] = useState<CollectionCategoryTone>('primary');
  const [confirmRemove, setConfirmRemove] = useState(false);

  const primaryColId = activeSaveDraft
    ? defaultCollectionIdForKind(activeSaveDraft.kind)
    : 'col-quran';
  const primaryCollection = collections.find((c) => c.id === primaryColId);
  const customFolders = collections.filter((c) => !c.isSystem);

  useEffect(() => {
    if (!activeSaveDraft) return;
    setCreatingFolder(false);
    setNewFolderName('');
    setNewFolderDesc('');
    setNewFolderIcon('ri-folder-3-line');
    setNewFolderTone('primary');
    setConfirmRemove(false);

    if (existingItem) {
      const existingCols = collectionIdsByItemId.get(existingItem.id) ?? [];
      setSelectedColIds(existingCols);
      setNoteText(notesByItemId.get(existingItem.id)?.text ?? '');
    } else {
      setSelectedColIds([defaultCollectionIdForKind(activeSaveDraft.kind)]);
      setNoteText('');
    }
  }, [activeSaveDraft, existingItem, collectionIdsByItemId, notesByItemId]);

  useEffect(() => {
    if (!activeSaveDraft || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeSaveDraft]);

  if (!activeSaveDraft || typeof document === 'undefined') return null;

  const isUr = lang === 'ur';

  const toggleCollection = (colId: string) => {
    setSelectedColIds((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const handleCreateInlineFolder = () => {
    const name = newFolderName.trim();
    if (!name) return;
    const created = createCollection({
      name,
      description: newFolderDesc,
      icon: newFolderIcon,
      tone: newFolderTone,
    });
    setSelectedColIds((prev) => (prev.includes(created.id) ? prev : [...prev, created.id]));
    setCreatingFolder(false);
    setNewFolderName('');
    setNewFolderDesc('');
    showToast(isUr ? `"${created.name}" فولڈر بن گیا` : `Created folder "${created.name}"`);
  };

  const handleConfirmSave = () => {
    const selectedOrFallback =
      selectedColIds.length > 0 ? selectedColIds : [primaryColId];

    const targetCols =
      existingItem && colSettings.duplicateHandling === 'merge-collections'
        ? Array.from(
            new Set([
              ...(collectionIdsByItemId.get(existingItem.id) ?? []),
              ...selectedOrFallback,
            ])
          )
        : selectedOrFallback;

    const res = saveToCollections({
      draft: activeSaveDraft,
      collectionIds: targetCols,
      noteText,
    });

    showToast(
      res.created
        ? isUr
          ? 'مجموعہ میں محفوظ ہو گیا'
          : 'Saved to My Collection'
        : isUr
          ? 'محفوظ تفصیلات اپڈیٹ ہو گئیں'
          : 'Updated in My Collection'
    );
    closeSaveModal();
  };

  const handleDeleteFromLibrary = () => {
    if (!existingItem) return;
    deleteSavedItem(existingItem.id);
    showToast(isUr ? 'مجموعہ سے ہٹا دیا گیا' : 'Removed from My Collection');
    closeSaveModal();
  };

  const primaryChecked = selectedColIds.includes(primaryColId);

  return createPortal(
    <div
      dir={dir}
      className="fixed inset-0 z-[92] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={closeSaveModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-to-collection-title"
        onClick={(e) => e.stopPropagation()}
        className="noor-card max-h-[92dvh] w-full max-w-lg animate-pop overflow-y-auto rounded-b-none border-primary/35 p-4 shadow-lift sm:rounded-b-card sm:p-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="noor-pill border-primary/35 bg-primary/10 text-primary">
                <i className="ri-bookmark-3-line" />
                {getKindLabel(activeSaveDraft.kind, lang)}
              </span>
              {existingItem && (
                <span className="rounded-full border border-emerald-600/35 bg-emerald-600/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  {isUr ? 'پہلے سے محفوظ' : 'Already in Collection'}
                </span>
              )}
              {activeSaveDraft.grade && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${getHadithGradeBadgeClasses(
                    activeSaveDraft.grade,
                    activeSaveDraft.gradeCategory
                  )}`}
                >
                  {activeSaveDraft.grade}
                </span>
              )}
              {activeSaveDraft.aiGenerated && (
                <span className="rounded-full border border-amber-500/40 bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  AI-Generated
                </span>
              )}
            </div>
            <h2
              id="save-to-collection-title"
              className="noor-title mt-1.5 truncate text-base font-bold text-foreground sm:text-lg"
            >
              {isUr ? 'مجموعہ میں محفوظ کریں' : 'Save to Collection'}
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {isUr && activeSaveDraft.titleUr ? activeSaveDraft.titleUr : activeSaveDraft.title}
              {activeSaveDraft.reference ? ` · ${activeSaveDraft.reference}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={closeSaveModal}
            aria-label={isUr ? 'بند کریں' : 'Close'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* 1. Primary Matching Default Category ONLY */}
          {primaryCollection && (
            <div>
              <span className="noor-label">
                {isUr ? '۱۔ متعلقہ زمرہ' : '1. Category'}
              </span>
              <button
                type="button"
                role="checkbox"
                aria-checked={primaryChecked}
                onClick={() => toggleCollection(primaryCollection.id)}
                className={`flex min-h-[48px] w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors rtl:text-right ${
                  primaryChecked
                    ? 'border-primary bg-primary/12 text-foreground'
                    : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${getToneClasses(
                    primaryCollection.tone
                  )}`}
                >
                  <i className={`${primaryCollection.icon} text-base`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold sm:text-sm">
                    {isUr && primaryCollection.nameUr
                      ? primaryCollection.nameUr
                      : primaryCollection.name}
                  </span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {isUr
                      ? 'اس مواد کا بنیادی محفوظ زمرہ'
                      : 'Matching default category'}
                  </span>
                </span>
                <i
                  className={`${
                    primaryChecked
                      ? 'ri-checkbox-fill text-primary'
                      : 'ri-checkbox-blank-line text-muted-foreground'
                  } shrink-0 text-lg`}
                />
              </button>
            </div>
          )}

          {/* 2. Personal Notes (Structurally Separate) */}
          <div className="rounded-xl border border-border/80 bg-surface/65 p-3">
            <label htmlFor="collection-personal-note" className="noor-label !mb-1">
              {isUr ? '۲۔ ذاتی نوٹ (اختیاری)' : '2. Personal Notes (Optional)'}
            </label>
            <textarea
              id="collection-personal-note"
              rows={2}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder={
                isUr
                  ? 'اپنا ذاتی نوٹ یا تدبر لکھیں — اصل متن محفوظ اور علیحدہ رہے گا...'
                  : 'Write your personal reflection or reminder — original scripture remains untouched...'
              }
              className="noor-input !py-2 !text-xs leading-relaxed"
            />
          </div>

          {/* 3. My Custom Folders */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="noor-label !mb-0">
                {isUr ? '۳۔ میرے ذاتی فولڈرز' : '3. My Custom Folders'}
              </span>
              {customFolders.length > 0 && (
                <span className="text-[11px] text-muted-foreground">
                  {customFolders.length} {isUr ? 'فولڈرز' : customFolders.length === 1 ? 'folder' : 'folders'}
                </span>
              )}
            </div>

            {customFolders.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border bg-surface/40 px-3 py-2.5 text-xs text-muted-foreground">
                {isUr
                  ? 'ابھی کوئی ذاتی فولڈر نہیں ہے — نیچے "نیا فولڈر بنائیں" پر ٹیپ کر کے فولڈر بنائیں (مثلاً آخرت، رمضان)۔'
                  : 'No custom folders yet — use "Create New Folder" below (e.g., Akhirah, Ramadan).'}
              </p>
            ) : (
              <div className="grid max-h-40 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {customFolders.map((folder) => {
                  const checked = selectedColIds.includes(folder.id);
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleCollection(folder.id)}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors rtl:text-right ${
                        checked
                          ? 'border-primary bg-primary/12 text-foreground'
                          : 'border-border bg-surface/70 text-foreground hover:border-primary/40'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${getToneClasses(
                          folder.tone
                        )}`}
                      >
                        <i className={`${folder.icon} text-sm`} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-xs font-semibold">
                        {folder.name}
                      </span>
                      <i
                        className={`${
                          checked
                            ? 'ri-checkbox-fill text-primary'
                            : 'ri-checkbox-blank-line text-muted-foreground'
                        } shrink-0 text-base`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4. Create New Folder */}
          <div>
            {!creatingFolder ? (
              <button
                type="button"
                onClick={() => setCreatingFolder(true)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-primary/50 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/10"
              >
                <i className="ri-folder-add-line text-base" />
                <span>{isUr ? '۴۔ نیا فولڈر بنائیں' : '4. Create New Folder'}</span>
              </button>
            ) : (
              <div className="space-y-2.5 rounded-xl border border-primary/35 bg-primary/5 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">
                    {isUr ? 'نیا ذاتی فولڈر بنائیں' : 'Create New Folder'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCreatingFolder(false)}
                    className="cursor-pointer text-[11px] font-semibold text-muted-foreground hover:text-foreground"
                  >
                    {isUr ? 'منسوخ' : 'Cancel'}
                  </button>
                </div>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder={isUr ? 'فولڈر کا نام (مثلاً آخرت، نماز)' : 'Folder name (e.g., Akhirah, Ramadan)'}
                  className="noor-input !py-2 !text-xs"
                />
                <input
                  type="text"
                  value={newFolderDesc}
                  onChange={(e) => setNewFolderDesc(e.target.value)}
                  placeholder={isUr ? 'مختصر تفصیل (اختیاری)' : 'Short description (optional)'}
                  className="noor-input !py-1.5 !text-xs"
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLLECTION_ICON_CHOICES.slice(0, 8).map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setNewFolderIcon(ic)}
                      aria-label={ic}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border text-sm transition-colors ${
                        newFolderIcon === ic
                          ? 'noor-btn-selected'
                          : 'border-border bg-surface text-foreground'
                      }`}
                    >
                      <i className={ic} />
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {COLLECTION_TONE_CHOICES.map((tone) => (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setNewFolderTone(tone.id)}
                        aria-label={tone.label}
                        className={`h-6 w-6 cursor-pointer rounded-full ${tone.chipCls} ${
                          newFolderTone === tone.id
                            ? 'ring-2 ring-foreground ring-offset-2 ring-offset-card'
                            : 'opacity-70'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleCreateInlineFolder}
                    disabled={!newFolderName.trim()}
                    className="noor-btn-primary !px-3.5 !py-1.5 !text-xs disabled:opacity-50"
                  >
                    <i className="ri-check-line" />
                    {isUr ? 'فولڈر بنائیں' : 'Create Folder'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {confirmRemove ? (
            <div className="space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
              <p className="text-xs font-semibold text-foreground">
                {isUr
                  ? 'کیا آپ واقعی اس آئٹم کو اپنے پورے مجموعہ اور اس کے ذاتی نوٹ سمیت ہٹانا چاہتے ہیں؟'
                  : 'Remove this item completely from My Collection (including its personal note)?'}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDeleteFromLibrary}
                  className="noor-btn min-h-[42px] bg-rose-600 px-3 text-xs text-white hover:bg-rose-700"
                >
                  <i className="ri-delete-bin-line" />
                  {isUr ? 'ہاں، حذف کریں' : 'Confirm Remove'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRemove(false)}
                  className="noor-btn-ghost min-h-[42px] border border-border !px-3 !text-xs"
                >
                  {isUr ? 'منسوخ' : 'Cancel'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
              <button
                type="button"
                onClick={handleConfirmSave}
                className="noor-btn-primary min-h-[44px] flex-1 !text-xs sm:!text-sm"
              >
                <i className="ri-bookmark-3-fill" />
                {existingItem
                  ? isUr
                    ? 'تبدیلیاں محفوظ کریں'
                    : 'Update Saved Item'
                  : isUr
                    ? 'محفوظ کریں'
                    : 'Save to Collection'}
              </button>

              {existingItem && (
                <button
                  type="button"
                  onClick={() => setConfirmRemove(true)}
                  className="noor-btn-ghost min-h-[44px] border border-rose-500/40 !px-3 !text-xs !text-rose-600 dark:!text-rose-400 hover:!bg-rose-500/10"
                >
                  <i className="ri-delete-bin-line" />
                  {isUr ? 'ہٹائیں' : 'Remove'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
