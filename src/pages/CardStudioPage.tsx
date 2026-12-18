import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { CardStudioCanvasPreview } from '@/src/components/CardStudioCanvasPreview';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import type { DuaCategory, DuaItem, DuaSubcategory, HadithItem } from '@/src/data/coreMeta';
import { HADITH_COLLECTIONS, HADITH_ITEMS } from '@/src/data/hadithMeta';
import { SURAHS } from '@/src/data/quranMeta';
import { openAppPermissionSettings } from '@/src/lib/androidPermissions';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  CardExportError,
  exportCardImage,
  generateCardThumbnailBlob,
  generateHighResCardImage,
  shareCardImage,
} from '@/src/lib/cardStudioExport';
import {
  buildDuaCardPayload,
  buildHadithCardPayload,
  getDefaultCardPayload,
  loadQuranAyahCardData,
} from '@/src/lib/cardStudioLibraryHelpers';
import { getCardGradePalette } from '@/src/lib/cardStudioRenderer';
import {
  CARD_DIMENSIONS,
  persistCardStudioSessionPayload,
  readCardStudioSessionPayload,
  type CardAspectRatio,
  type CardCategory,
  type CardExportFormat,
  type CardStudioPayload,
  type CardTranslationLang,
  type DuaCardData,
  type HadithCardData,
  type QuranCardData,
} from '@/src/lib/cardStudioTypes';
import { getSyncBundledDuasDataset, loadMasnoonDuasDataset } from '@/src/lib/duasData';
import {
  COMPLETE_HADITH_COLLECTIONS,
  loadHadithChunk,
  loadHadithCollectionMeta,
  matchesHadithQuery,
  type HadithCollectionMeta,
} from '@/src/lib/hadithData';
import { URDU_TRANSLATION_CATALOG, type UrduTranslationId } from '@/src/lib/quranCommentary';

const RATIO_ORDER: CardAspectRatio[] = ['1:1', '4:5', '9:16'];
const CATEGORY_ORDER: CardCategory[] = ['quran', 'hadith', 'dua'];

interface LocationCardState {
  cardPayload?: CardStudioPayload;
}

export function CardStudioPage() {
  const location = useLocation();
  const { lang, dir, settings, showToast } = useApp();
  const { saveCreatedCardToCollection } = useCollection();
  const isUrUi = lang === 'ur';

  const urduEditionDefault: UrduTranslationId =
    settings.urduTranslationEdition ?? 'ur.jalandhry';
  const hadithTransDefault: 'ur' | 'en' =
    settings.hadithTranslationLanguage === 'en' ? 'en' : 'ur';
  const hadithArabicDefault = settings.hadithArabicEnabled !== false;

  const incomingPayload = (location.state as LocationCardState | null)?.cardPayload;

  const [payload, setPayload] = useState<CardStudioPayload>(() => {
    if (incomingPayload) {
      return incomingPayload;
    }
    const stored = readCardStudioSessionPayload();
    if (stored) return stored;
    return getDefaultCardPayload({
      category: 'quran',
      uiLang: lang,
      urduEdition: urduEditionDefault,
      hadithTranslationLang: hadithTransDefault,
      hadithArabicEnabled: hadithArabicDefault,
    });
  });

  // Preserve per-category working selection so switching tabs never loses user picks
  const [categoryCache, setCategoryCache] = useState<
    Partial<Record<CardCategory, CardStudioPayload>>
  >(() => ({
    [payload.category]: payload,
  }));

  const [aspectRatio, setAspectRatio] = useState<CardAspectRatio>('4:5');
  const [loadingAyah, setLoadingAyah] = useState(false);
  const [busyAction, setBusyAction] = useState<'export' | 'share' | 'save' | null>(null);
  const [exportFormatOpen, setExportFormatOpen] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<{
    ok: boolean;
    message: string;
    canOpenSettings?: boolean;
  } | null>(null);
  const [pickerModal, setPickerModal] = useState<'hadith' | 'dua' | null>(null);

  useBackHandler(exportFormatOpen, () => setExportFormatOpen(false));
  useBackHandler(pickerModal !== null, () => setPickerModal(null));

  // Sync incoming Library navigation state whenever user opens Card Studio from Quran/Hadith/Duas
  useEffect(() => {
    if (!incomingPayload) return;
    setPayload(incomingPayload);
    setCategoryCache((prev) => ({
      ...prev,
      [incomingPayload.category]: incomingPayload,
    }));
    persistCardStudioSessionPayload(incomingPayload);
  }, [incomingPayload]);

  const applyPayload = useCallback((next: CardStudioPayload) => {
    setPayload(next);
    setExportFeedback(null);
    setCategoryCache((prev) => ({ ...prev, [next.category]: next }));
    persistCardStudioSessionPayload(next);
  }, []);

  const handleSwitchCategory = useCallback(
    (cat: CardCategory) => {
      if (cat === payload.category) return;
      const cached = categoryCache[cat];
      if (cached) {
        applyPayload(cached);
        return;
      }
      const next = getDefaultCardPayload({
        category: cat,
        uiLang: lang,
        urduEdition: urduEditionDefault,
        hadithTranslationLang: hadithTransDefault,
        hadithArabicEnabled: hadithArabicDefault,
      });
      applyPayload(next);
    },
    [
      applyPayload,
      categoryCache,
      hadithArabicDefault,
      hadithTransDefault,
      lang,
      payload.category,
      urduEditionDefault,
    ]
  );

  // Quran Selection Handlers
  const updateQuranSelection = useCallback(
    async (
      surahId: number,
      ayahNumber: number,
      editionId: UrduTranslationId,
      transLang: CardTranslationLang
    ) => {
      setLoadingAyah(true);
      try {
        const next = await loadQuranAyahCardData(
          surahId,
          ayahNumber,
          editionId,
          transLang
        );
        applyPayload(next);
      } finally {
        setLoadingAyah(false);
      }
    },
    [applyPayload]
  );

  // Independent Export (PNG / JPEG) & Share Actions
  const handleExportWithFormat = async (format: CardExportFormat) => {
    if (busyAction) return;
    setExportFormatOpen(false);
    setExportFeedback(null);
    setBusyAction('export');
    const formatUpper = format.toUpperCase();
    try {
      const result = await exportCardImage(payload, aspectRatio, format);
      if (result.status === 'gallery') {
        const msg = isUrUi
          ? `${formatUpper} تصویر گیلری (${result.folder || 'Pictures/Al-Noor Cards'}) میں محفوظ ہو گئی`
          : `Saved ${formatUpper} to Gallery (${result.folder || 'Pictures/Al-Noor Cards'})`;
        setExportFeedback({ ok: true, message: msg });
        showToast(msg);
      } else if (result.status === 'shared') {
        const msg = isUrUi
          ? `${formatUpper} تصویر شیئر کر دی گئی`
          : `${formatUpper} card saved via share sheet`;
        setExportFeedback({ ok: true, message: msg });
        showToast(msg);
      } else {
        const msg = isUrUi
          ? `${formatUpper} تصویر ڈاؤن لوڈ ہو گئی`
          : `High-res ${formatUpper} downloaded`;
        setExportFeedback({ ok: true, message: msg });
        showToast(msg);
      }
    } catch (err) {
      const isExportErr = err instanceof CardExportError;
      const canOpenSettings = isExportErr && err.code === 'permanently_denied';
      const fallbackMsg = isUrUi
        ? `${formatUpper} تصویر گیلری میں محفوظ نہیں ہو سکی`
        : `Failed to save ${formatUpper} image`;
      const message =
        isExportErr && err.message ? (isUrUi ? fallbackMsg : err.message) : fallbackMsg;
      setExportFeedback({ ok: false, message, canOpenSettings });
      showToast(message);
    } finally {
      setBusyAction(null);
    }
  };

  const handleShareCard = async () => {
    if (busyAction) return;
    setBusyAction('share');
    try {
      const outcome = await shareCardImage(payload, aspectRatio);
      if (outcome === 'downloaded') {
        showToast(
          isUrUi
            ? 'شیئرنگ دستیاب نہیں — تصویر ڈاؤن لوڈ کر دی گئی'
            : 'Share unavailable on this browser — image downloaded'
        );
      }
    } catch {
      showToast(isUrUi ? 'شیئر کرنے میں مسئلہ آیا' : 'Unable to share card');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveToCollection = async () => {
    if (busyAction) return;
    setExportFeedback(null);
    setBusyAction('save');
    try {
      const [{ blob, width, height }, thumbBlob] = await Promise.all([
        generateHighResCardImage(payload, aspectRatio, 'png'),
        generateCardThumbnailBlob(payload, aspectRatio),
      ]);
      const { created } = await saveCreatedCardToCollection({
        payload,
        aspectRatio,
        width,
        height,
        imageBlob: blob,
        thumbBlob,
      });

      const subCategoryName =
        payload.category === 'quran'
          ? isUrUi
            ? 'قرآنی کارڈز'
            : 'Quran Cards'
          : payload.category === 'hadith'
            ? isUrUi
              ? 'احادیث کے کارڈز'
              : 'Hadith Cards'
            : isUrUi
              ? 'دعاؤں کے کارڈز'
              : 'Dua Cards';

      const msg = isUrUi
        ? created
          ? `الٹرا ایچ ڈی کارڈ "میرا مجموعہ → میرے تیار کردہ کارڈز → ${subCategoryName}" میں محفوظ ہو گیا`
          : `کارڈ "میرے تیار کردہ کارڈز → ${subCategoryName}" میں اپڈیٹ ہو گیا`
        : created
          ? `Saved to My Collection → My Created Cards → ${subCategoryName}`
          : `Updated in My Collection → My Created Cards → ${subCategoryName}`;
      setExportFeedback({ ok: true, message: msg });
      showToast(msg);
    } catch (err) {
      const msg =
        err instanceof Error && err.message && !isUrUi
          ? err.message
          : isUrUi
            ? 'کارڈ مجموعہ میں محفوظ نہیں ہو سکا'
            : 'Failed to save card to My Collection';
      setExportFeedback({ ok: false, message: msg });
      showToast(msg);
    } finally {
      setBusyAction(null);
    }
  };

  const activeDim = CARD_DIMENSIONS[aspectRatio];

  const categoryLabels: Record<CardCategory, { en: string; ur: string; icon: string }> = {
    quran: { en: 'Quran Ayah', ur: 'قرآنی آیت', icon: 'ri-book-open-line' },
    hadith: { en: 'Hadith', ur: 'حدیثِ مبارکہ', icon: 'ri-quill-pen-line' },
    dua: { en: 'Masnoon Dua', ur: 'مسنون دعا', icon: 'ri-hand-heart-line' },
  };

  return (
    <div dir={dir}>
      <PageHeader
        eyebrow={isUrUi ? 'اسمارٹ فیچر · آف لائن' : 'Smart Feature · Offline'}
        title={isUrUi ? 'اسلامی کارڈ اسٹوڈیو' : 'Islamic Card Studio'}
        subtitle={
          isUrUi
            ? 'قرآنی آیات، احادیث اور مسنون دعاؤں کو مکمل آف لائن خوبصورت PNG اور JPEG کارڈز میں تبدیل کریں۔'
            : 'Select any Quran Ayah, Hadith, or Dua from your Library and craft crisp high-resolution PNG & JPEG cards completely offline.'
        }
        backTo="/features"
        icon="ri-gallery-line"
      />

      <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
        {/* Controls Column */}
        <div className="space-y-4">
          {/* 1. Category Switcher */}
          <section className="noor-card p-3.5 sm:p-4">
            <p className="noor-label mb-2">
              {isUrUi ? '۱۔ مواد کی قسم منتخب کریں' : '1. Content Category'}
            </p>
            <div className="grid grid-cols-3 gap-1.5" role="tablist">
              {CATEGORY_ORDER.map((cat) => {
                const active = payload.category === cat;
                const info = categoryLabels[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSwitchCategory(cat)}
                    className={`flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all sm:flex-row sm:gap-1.5 ${
                      active
                        ? 'noor-btn-selected shadow-sm'
                        : 'border-border bg-surface/75 text-foreground hover:border-primary/40 hover:bg-muted/60'
                    }`}
                  >
                    <i className={`${info.icon} shrink-0 text-base`} />
                    <span className="truncate text-[11px] font-bold sm:text-xs">
                      {isUrUi ? info.ur : info.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Category-Specific Library Selection & Formatting */}
          {payload.category === 'quran' && (
            <QuranStudioControls
              data={payload}
              isUrUi={isUrUi}
              loading={loadingAyah}
              onSelect={(sId, aNum, ed, langChoice) =>
                void updateQuranSelection(sId, aNum, ed, langChoice)
              }
              onChangeTranslationLang={(langChoice) => {
                if (
                  (langChoice === 'en' && !payload.translationEn) ||
                  (langChoice === 'ur' && !payload.translationUr)
                ) {
                  void updateQuranSelection(
                    payload.surahId,
                    payload.ayahNumber,
                    payload.urduEditionId,
                    langChoice
                  );
                } else {
                  applyPayload({ ...payload, translationLang: langChoice });
                }
              }}
            />
          )}

          {payload.category === 'hadith' && (
            <HadithStudioControls
              data={payload}
              isUrUi={isUrUi}
              onOpenPicker={() => setPickerModal('hadith')}
              onToggleArabic={() =>
                applyPayload({ ...payload, includeArabic: !payload.includeArabic })
              }
              onChangeTranslationLang={(nextLang) =>
                applyPayload({ ...payload, translationLang: nextLang })
              }
            />
          )}

          {payload.category === 'dua' && (
            <DuaStudioControls
              data={payload}
              isUrUi={isUrUi}
              onOpenPicker={() => setPickerModal('dua')}
              onChangeTranslationLang={(nextLang) =>
                applyPayload({ ...payload, translationLang: nextLang })
              }
            />
          )}

          {/* 3. Fixed Dimensions Selector */}
          <section className="noor-card p-3.5 sm:p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="noor-label !mb-0">
                {isUrUi ? '۳۔ کارڈ کا سائز (Fixed)' : '3. Card Dimensions'}
              </p>
              <span className="text-[11px] font-semibold text-primary tabular-nums" dir="ltr">
                {activeDim.exportWidth} × {activeDim.exportHeight} px
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {RATIO_ORDER.map((ratio) => {
                const dim = CARD_DIMENSIONS[ratio];
                const active = aspectRatio === ratio;
                return (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => {
                      setAspectRatio(ratio);
                      setExportFeedback(null);
                    }}
                    className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all ${
                      active
                        ? 'noor-btn-selected shadow-sm'
                        : 'border-border bg-surface/75 text-foreground hover:border-primary/40 hover:bg-muted/60'
                    }`}
                  >
                    <span
                      className={`inline-block rounded-[4px] border-2 ${
                        active ? 'border-current' : 'border-primary/65'
                      } ${
                        ratio === '1:1'
                          ? 'h-4 w-4'
                          : ratio === '4:5'
                            ? 'h-5 w-4'
                            : 'h-5 w-3'
                      }`}
                    />
                    <span className="text-[11px] font-bold">
                      {isUrUi ? dim.labelUr : dim.label}
                    </span>
                    <span className="text-[10px] opacity-80 tabular-nums" dir="ltr">
                      {dim.exportWidth}×{dim.exportHeight}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Live Preview + Actions Column */}
        <div className="space-y-4 lg:sticky lg:top-24">
          <section className="noor-card p-3.5 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <i className="ri-eye-line text-sm" />
                </span>
                <div>
                  <h2 className="noor-title text-sm font-bold text-foreground">
                    {isUrUi ? 'لائیو کارڈ پیش منظر (۱:۱)' : 'Live Card Preview'}
                  </h2>
                  <p className="text-[10px] text-muted-foreground">
                    {isUrUi
                      ? 'برآمد ہونے والی الٹرا ایچ ڈی 4K تصویر کے مطابق'
                      : 'Exports independently at Ultra-HD 4K quality'}
                  </p>
                </div>
              </div>
              <span className="noor-pill !text-[10px] font-semibold tabular-nums" dir="ltr">
                {activeDim.exportWidth} × {activeDim.exportHeight} · 4K
              </span>
            </div>

            <CardStudioCanvasPreview payload={payload} aspectRatio={aspectRatio} />

            {/* Action Buttons: Independent Export, Share & Save to My Collection */}
            <div className="mt-4 space-y-2">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => setExportFormatOpen(true)}
                  className="noor-btn-primary !py-2.5 !text-xs disabled:opacity-60"
                >
                  <i
                    className={
                      busyAction === 'export'
                        ? 'ri-loader-4-line animate-spin'
                        : 'ri-download-2-line'
                    }
                  />
                  <span>{isUrUi ? 'محفوظ کریں (Export)' : 'Export'}</span>
                </button>

                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => void handleShareCard()}
                  className="noor-btn-ghost !py-2.5 !text-xs disabled:opacity-60"
                >
                  <i
                    className={
                      busyAction === 'share'
                        ? 'ri-loader-4-line animate-spin'
                        : 'ri-share-forward-line'
                    }
                  />
                  <span>{isUrUi ? 'شیئر کریں' : 'Share'}</span>
                </button>
              </div>

              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => void handleSaveToCollection()}
                className="noor-btn-ghost flex w-full items-center justify-center gap-2 border border-primary/40 bg-primary/5 !py-2.5 !text-xs font-bold text-primary hover:bg-primary/10 disabled:opacity-60"
              >
                <i
                  className={
                    busyAction === 'save'
                      ? 'ri-loader-4-line animate-spin'
                      : 'ri-folder-heart-line'
                  }
                />
                <span>
                  {isUrUi
                    ? 'میرے مجموعہ میں محفوظ کریں (Save to My Collection)'
                    : 'Save to My Collection'}
                </span>
              </button>
            </div>

            {exportFeedback && (
              <div
                role="status"
                className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[11px] font-medium ${
                  exportFeedback.ok
                    ? 'border-emerald-600/35 bg-emerald-600/10 text-emerald-800 dark:text-emerald-300'
                    : 'border-red-500/35 bg-red-500/10 text-red-700 dark:text-red-300'
                }`}
              >
                <span className="flex min-w-0 flex-1 items-center gap-1.5">
                  <i
                    className={`${
                      exportFeedback.ok
                        ? 'ri-checkbox-circle-line'
                        : 'ri-error-warning-line'
                    } shrink-0 text-sm`}
                  />
                  <span>{exportFeedback.message}</span>
                </span>
                {exportFeedback.canOpenSettings && (
                  <button
                    type="button"
                    onClick={() => openAppPermissionSettings()}
                    className="shrink-0 cursor-pointer rounded-lg border border-current/30 px-2.5 py-1 text-[10px] font-bold hover:bg-current/10"
                  >
                    {isUrUi ? 'سیٹنگز کھولیں' : 'Open Settings'}
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {exportFormatOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/55 px-4 backdrop-blur-[2px]"
            onClick={() => setExportFormatOpen(false)}
            role="presentation"
          >
            <div
              dir={dir}
              role="dialog"
              aria-modal="true"
              aria-label={isUrUi ? 'تصویر کی فارمیٹ منتخب کریں' : 'Select Export Format'}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm animate-pop overflow-hidden rounded-card border border-border bg-card p-4 shadow-lift sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h3 className="noor-title text-sm font-bold text-foreground">
                    {isUrUi ? 'تصویر کی فارمیٹ منتخب کریں' : 'Export Image Format'}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {isUrUi
                      ? 'منتخب فارمیٹ میں اعلیٰ معیار کی تصویر محفوظ کریں۔'
                      : 'Choose format to save directly to your device.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExportFormatOpen(false)}
                  aria-label={isUrUi ? 'بند کریں' : 'Close'}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
                >
                  <i className="ri-close-line text-base" />
                </button>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => void handleExportWithFormat('png')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-primary/35 bg-surface/85 p-3 text-left transition-all hover:border-primary hover:bg-primary/5 rtl:text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-xs font-extrabold text-primary">
                      PNG
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {isUrUi ? 'PNG (بغیر کمی اعلیٰ معیار)' : 'PNG — Lossless Quality'}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {isUrUi
                          ? 'عربی رسم الخط اور باریک تفصیل کے لیے بہترین'
                          : 'Sharpest Arabic typography & crisp borders'}
                      </p>
                    </div>
                  </div>
                  <i className="ri-download-2-line shrink-0 text-base text-primary" />
                </button>

                <button
                  type="button"
                  onClick={() => void handleExportWithFormat('jpeg')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-surface/85 p-3 text-left transition-all hover:border-primary/60 hover:bg-primary/5 rtl:text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                      JPG
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {isUrUi ? 'JPEG (کم سائز اعلیٰ معیار)' : 'JPEG — Compact High Quality'}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {isUrUi
                          ? 'گیلری اور میسجنگ کے لیے ہلکی فائل'
                          : 'Smaller file size with full cream canvas'}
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

      {pickerModal === 'hadith' && (
        <HadithPickerModal
          isUrUi={isUrUi}
          initialCollectionId={(payload as HadithCardData).collectionId || 'bukhari'}
          includeArabic={
            payload.category === 'hadith' ? payload.includeArabic : hadithArabicDefault
          }
          translationLang={
            payload.category === 'hadith' ? payload.translationLang : hadithTransDefault
          }
          onSelect={(nextCard) => {
            applyPayload(nextCard);
            setPickerModal(null);
          }}
          onClose={() => setPickerModal(null)}
        />
      )}

      {pickerModal === 'dua' && (
        <DuaPickerModal
          isUrUi={isUrUi}
          translationLang={
            payload.category === 'dua'
              ? payload.translationLang
              : isUrUi
                ? 'ur'
                : 'en'
          }
          onSelect={(nextCard) => {
            applyPayload(nextCard);
            setPickerModal(null);
          }}
          onClose={() => setPickerModal(null)}
        />
      )}
    </div>
  );
}

interface QuranStudioControlsProps {
  data: QuranCardData;
  isUrUi: boolean;
  loading: boolean;
  onSelect: (
    surahId: number,
    ayahNumber: number,
    editionId: UrduTranslationId,
    transLang: CardTranslationLang
  ) => void;
  onChangeTranslationLang: (langChoice: CardTranslationLang) => void;
}

function QuranStudioControls({
  data,
  isUrUi,
  loading,
  onSelect,
  onChangeTranslationLang,
}: QuranStudioControlsProps) {
  const currentSurah = SURAHS.find((s) => s.id === data.surahId) ?? SURAHS[0];
  const ayahNumbers = useMemo(
    () => Array.from({ length: currentSurah.ayahs }, (_, i) => i + 1),
    [currentSurah.ayahs]
  );

  const availableLangs: Array<{ id: CardTranslationLang; label: string }> = [
    { id: 'ur', label: 'اردو' },
    { id: 'en', label: 'English' },
    ...(data.translationRoman ? [{ id: 'roman' as const, label: 'Roman' }] : []),
  ];

  const missingSelectedTranslation =
    (data.translationLang === 'ur' && !data.translationUr) ||
    (data.translationLang === 'en' && !data.translationEn);

  return (
    <section className="noor-card space-y-3.5 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="noor-label !mb-0">
          {isUrUi ? '۲۔ سورت اور آیت منتخب کریں' : '2. Select Quran Ayah'}
        </p>
        {loading && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
            <i className="ri-loader-4-line animate-spin" />
            {isUrUi ? 'لوڈ ہو رہا ہے...' : 'Loading...'}
          </span>
        )}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-[1fr_184px]">
        <div>
          <label htmlFor="card-surah-select" className="mb-1 block text-[11px] font-semibold text-muted-foreground">
            {isUrUi ? 'سورت' : 'Surah'}
          </label>
          <select
            id="card-surah-select"
            value={data.surahId}
            onChange={(e) => {
              const nextSurah = Number(e.target.value);
              onSelect(nextSurah, 1, data.urduEditionId, data.translationLang);
            }}
            className="noor-input text-xs"
          >
            {SURAHS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}. {s.name} ({s.arabic}) · {s.ayahs}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="card-ayah-select" className="mb-1 block text-[11px] font-semibold text-muted-foreground">
            {isUrUi ? 'آیت نمبر' : 'Ayah'}
          </label>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={loading || data.ayahNumber <= 1}
              onClick={() =>
                onSelect(
                  data.surahId,
                  Math.max(1, data.ayahNumber - 1),
                  data.urduEditionId,
                  data.translationLang
                )
              }
              aria-label={isUrUi ? 'پچھلی آیت' : 'Previous Ayah'}
              className="flex h-[38px] w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <i className={isUrUi ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} />
            </button>
            <select
              id="card-ayah-select"
              value={data.ayahNumber}
              onChange={(e) => {
                onSelect(
                  data.surahId,
                  Number(e.target.value),
                  data.urduEditionId,
                  data.translationLang
                );
              }}
              className="noor-input min-w-0 flex-1 text-xs"
            >
              {ayahNumbers.map((num) => (
                <option key={num} value={num}>
                  {isUrUi ? `آیت ${num}` : `Ayah ${num}`}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={loading || data.ayahNumber >= currentSurah.ayahs}
              onClick={() =>
                onSelect(
                  data.surahId,
                  Math.min(currentSurah.ayahs, data.ayahNumber + 1),
                  data.urduEditionId,
                  data.translationLang
                )
              }
              aria-label={isUrUi ? 'اگلی آیت' : 'Next Ayah'}
              className="flex h-[38px] w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <i className={isUrUi ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} />
            </button>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
          {isUrUi ? 'ترجمے کی زبان' : 'Translation Language'}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {availableLangs.map((opt) => {
            const active = data.translationLang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeTranslationLang(opt.id)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'noor-btn-selected'
                    : 'border-border bg-surface text-foreground hover:border-primary/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {data.translationLang === 'ur' && (
        <div>
          <label htmlFor="card-urdu-edition" className="mb-1 block text-[11px] font-semibold text-muted-foreground">
            {isUrUi ? 'مترجم (اردو)' : 'Urdu Translator'}
          </label>
          <select
            id="card-urdu-edition"
            value={data.urduEditionId}
            onChange={(e) => {
              const ed = e.target.value as UrduTranslationId;
              onSelect(data.surahId, data.ayahNumber, ed, 'ur');
            }}
            className="noor-input text-xs"
          >
            {URDU_TRANSLATION_CATALOG.map((ed) => (
              <option key={ed.id} value={ed.id}>
                {isUrUi ? ed.titleUr : `${ed.title} — ${ed.translator}`}
              </option>
            ))}
          </select>
        </div>
      )}

      {missingSelectedTranslation && (
        <p className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300">
          {isUrUi
            ? 'منتخب زبان کا مکمل ترجمہ آف لائن محفوظ نہیں ہے۔ سورت کھول کر آف لائن ڈاؤن لوڈ کریں یا اردو (تفہیم القرآن) منتخب کریں۔'
            : 'Selected translation is not cached offline for this Surah yet; displaying available offline text.'}
        </p>
      )}
    </section>
  );
}

interface HadithStudioControlsProps {
  data: HadithCardData;
  isUrUi: boolean;
  onOpenPicker: () => void;
  onToggleArabic: () => void;
  onChangeTranslationLang: (langChoice: 'ur' | 'en') => void;
}

function HadithStudioControls({
  data,
  isUrUi,
  onOpenPicker,
  onToggleArabic,
  onChangeTranslationLang,
}: HadithStudioControlsProps) {
  const gradePalette = getCardGradePalette(data.grade, data.gradeCategory);

  return (
    <section className="noor-card space-y-3.5 p-3.5 sm:p-4">
      <p className="noor-label !mb-0">
        {isUrUi ? '۲۔ حدیث منتخب کریں' : '2. Select Hadith'}
      </p>

      <div className="rounded-xl border border-border/80 bg-surface/70 p-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-foreground">
              {isUrUi ? data.bookNameUr : data.bookName} · #{data.hadithNumber}
            </p>
            {data.chapterName && (
              <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {data.chapterName}
              </p>
            )}
          </div>
          {data.grade && (
            <span
              className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold"
              style={{
                backgroundColor: gradePalette.pillBg,
                borderColor: gradePalette.pillBorder,
                color: gradePalette.pillText,
              }}
            >
              {data.grade}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenPicker}
          className="noor-btn-primary mt-3 w-full !py-2 !text-xs"
        >
          <i className="ri-book-2-line" />
          <span>{isUrUi ? 'حدیث کتب خانے سے منتخب کریں' : 'Choose Hadith from Library'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface/60 px-3 py-2.5">
        <div className="min-w-0">
          <p className="text-xs font-bold text-foreground">
            {isUrUi ? 'کارڈ پر عربی متن شامل کریں' : 'Include Arabic Text'}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {!data.arabicText.trim()
              ? isUrUi
                ? 'اس روایت کا عربی متن موجود نہیں ہے'
                : 'Original Arabic text is unavailable for this entry'
              : isUrUi
                ? 'ترجمہ کے اوپر اصل عربی حدیث دکھائیں یا چھپائیں'
                : 'Show or hide original Arabic text above translation'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={data.includeArabic && Boolean(data.arabicText.trim())}
          disabled={!data.arabicText.trim()}
          onClick={onToggleArabic}
          className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            data.includeArabic && data.arabicText.trim()
              ? 'noor-btn-selected'
              : 'border-border bg-muted text-muted-foreground'
          }`}
        >
          {data.includeArabic && data.arabicText.trim() ? 'ON' : 'OFF'}
        </button>
      </div>

      <div>
        <p className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
          {isUrUi ? 'حدیث کے ترجمے کی زبان' : 'Hadith Translation Language'}
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {([
            { id: 'ur', label: 'اردو (Urdu)', has: Boolean(data.translationUr) },
            { id: 'en', label: 'English', has: Boolean(data.translationEn) },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeTranslationLang(opt.id)}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                data.translationLang === opt.id
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-foreground hover:border-primary/40'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface DuaStudioControlsProps {
  data: DuaCardData;
  isUrUi: boolean;
  onOpenPicker: () => void;
  onChangeTranslationLang: (langChoice: CardTranslationLang) => void;
}

function DuaStudioControls({
  data,
  isUrUi,
  onOpenPicker,
  onChangeTranslationLang,
}: DuaStudioControlsProps) {
  const langs: Array<{ id: CardTranslationLang; label: string }> = [
    { id: 'ur', label: 'اردو (Urdu)' },
    { id: 'en', label: 'English' },
    ...(data.translationRoman ? [{ id: 'roman' as const, label: 'Roman' }] : []),
  ];

  const activePurpose =
    data.translationLang === 'ur' ? data.purposeUr : data.purposeEn;

  return (
    <section className="noor-card space-y-3.5 p-3.5 sm:p-4">
      <p className="noor-label !mb-0">
        {isUrUi ? '۲۔ دعا منتخب کریں' : '2. Select Dua'}
      </p>

      <div className="rounded-xl border border-border/80 bg-surface/70 p-3">
        <p
          className={`text-xs font-bold text-foreground ${
            isUrUi ? 'font-urdu leading-relaxed' : ''
          }`}
          dir={isUrUi ? 'rtl' : 'ltr'}
        >
          {isUrUi ? data.titleUr || data.title : data.title || data.titleUr}
        </p>
        {activePurpose && (
          <p
            className={`mt-1 text-[11px] text-primary ${
              data.translationLang === 'ur' ? 'font-urdu leading-relaxed' : ''
            }`}
            dir={data.translationLang === 'ur' ? 'rtl' : 'ltr'}
          >
            {isUrUi ? 'مقصد: ' : 'Purpose: '}
            {activePurpose}
          </p>
        )}

        <button
          type="button"
          onClick={onOpenPicker}
          className="noor-btn-primary mt-3 w-full !py-2 !text-xs"
        >
          <i className="ri-hand-heart-line" />
          <span>{isUrUi ? 'مسنون دعاؤں سے منتخب کریں' : 'Choose Dua from Library'}</span>
        </button>
      </div>

      <div>
        <p className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
          {isUrUi ? 'دعا کے ترجمے کی زبان' : 'Dua Translation Language'}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {langs.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeTranslationLang(opt.id)}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                data.translationLang === opt.id
                  ? 'noor-btn-selected'
                  : 'border-border bg-surface text-foreground hover:border-primary/40'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface HadithPickerModalProps {
  isUrUi: boolean;
  initialCollectionId: string;
  includeArabic: boolean;
  translationLang: 'ur' | 'en';
  onSelect: (card: HadithCardData) => void;
  onClose: () => void;
}

function HadithPickerModal({
  isUrUi,
  initialCollectionId,
  includeArabic,
  translationLang,
  onSelect,
  onClose,
}: HadithPickerModalProps) {
  const availableCollections = useMemo(
    () => HADITH_COLLECTIONS.filter((c) => COMPLETE_HADITH_COLLECTIONS.has(c.id)),
    []
  );

  const [collectionId, setCollectionId] = useState(() =>
    COMPLETE_HADITH_COLLECTIONS.has(initialCollectionId)
      ? initialCollectionId
      : 'bukhari'
  );
  const [meta, setMeta] = useState<HadithCollectionMeta | null>(null);
  const [chapterId, setChapterId] = useState<string>('');
  const [items, setItems] = useState<HadithItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const selectedBook = useMemo(
    () =>
      availableCollections.find((c) => c.id === collectionId) ??
      availableCollections[0],
    [availableCollections, collectionId]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setItems([]);
    loadHadithCollectionMeta(collectionId)
      .then((loaded) => {
        if (!active) return;
        setMeta(loaded);
        const firstCh = loaded.chapters[0]?.id ?? '';
        setChapterId(firstCh);
      })
      .catch(() => {
        if (!active) return;
        setMeta(null);
        setItems(
          HADITH_ITEMS.filter(
            (h) => (h.collectionId ?? 'bukhari') === collectionId
          )
        );
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [collectionId]);

  useEffect(() => {
    if (!meta || !chapterId) return;
    const ch = meta.chapters.find((c) => c.id === chapterId);
    if (!ch) return;

    let active = true;
    setLoading(true);
    Promise.all(ch.chunkFiles.map((cf) => loadHadithChunk(collectionId, cf)))
      .then((lists) => {
        if (!active) return;
        setItems(lists.flat().filter((h) => h.chapterId === ch.id));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setItems([]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [collectionId, meta, chapterId]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim();
    const list = trimmed
      ? items.filter((h) => matchesHadithQuery(h, trimmed))
      : items;
    return list.slice(0, 60);
  }, [items, query]);

  const activeChapter = meta?.chapters.find((c) => c.id === chapterId);

  return createPortal(
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isUrUi ? 'حدیث منتخب کریں' : 'Select Hadith from Library'}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full w-full max-w-xl animate-pop flex-col overflow-hidden rounded-card border border-border bg-card shadow-lift"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
          <h3 className="noor-title text-sm font-bold text-foreground">
            {isUrUi ? 'حدیث کتب خانہ' : 'Hadith Library'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={isUrUi ? 'بند کریں' : 'Close'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
          >
            <i className="ri-close-line text-base" />
          </button>
        </div>

        <div className="space-y-2.5 border-b border-border/70 bg-surface/50 p-3.5">
          <div className="grid gap-2 sm:grid-cols-2">
            <select
              value={collectionId}
              onChange={(e) => {
                setCollectionId(e.target.value);
                setQuery('');
              }}
              aria-label={isUrUi ? 'مجموعہ' : 'Collection'}
              className="noor-input text-xs"
            >
              {availableCollections.map((c) => (
                <option key={c.id} value={c.id}>
                  {isUrUi ? c.urdu : c.name}
                </option>
              ))}
            </select>

            <select
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setQuery('');
              }}
              aria-label={isUrUi ? 'باب' : 'Chapter'}
              className="noor-input text-xs"
            >
              {(meta?.chapters ?? []).map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.bookNumber}. {isUrUi ? ch.urdu || ch.name : ch.name}
                  {ch.firstHadith !== undefined && ch.lastHadith !== undefined
                    ? ` (#${ch.firstHadith}–${ch.lastHadith})`
                    : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isUrUi
                  ? 'حدیث نمبر یا الفاظ تلاش کریں...'
                  : 'Search Hadith # or text in this chapter...'
              }
              className="noor-input pl-9 pr-9 text-xs rtl:pl-9 rtl:pr-9"
            />
          </div>
        </div>

        <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3.5">
          {loading ? (
            <div className="py-10 text-center text-xs text-muted-foreground">
              <i className="ri-loader-4-line mr-1.5 inline-block animate-spin text-primary" />
              {isUrUi ? 'احادیث لوڈ ہو رہی ہیں...' : 'Loading narrations...'}
            </div>
          ) : filteredItems.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              {isUrUi ? 'کوئی حدیث نہیں ملی۔' : 'No matching Hadiths in this chapter.'}
            </p>
          ) : (
            filteredItems.map((h) => {
              const numStr = String(h.internationalNumber ?? h.number);
              const previewText =
                translationLang === 'en'
                  ? h.en || h.ur
                  : h.ur || h.en;
              const palette = getCardGradePalette(h.grade, h.gradeCategory);

              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() =>
                    onSelect(
                      buildHadithCardPayload({
                        hadith: h,
                        collectionId,
                        bookName: selectedBook?.name ?? meta?.name ?? 'Hadith',
                        bookNameUr: selectedBook?.urdu ?? meta?.urdu ?? 'حدیث',
                        chapterName: activeChapter?.name ?? h.chapterName,
                        chapterNameUr: activeChapter?.urdu ?? h.chapterUrdu,
                        translationLang,
                        includeArabic,
                      })
                    )
                  }
                  className="w-full cursor-pointer rounded-xl border border-border/80 bg-surface/65 p-3 text-left transition-colors hover:border-primary/50 hover:bg-primary/5 rtl:text-right"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-primary">
                      #{numStr} · {selectedBook?.name}
                    </span>
                    {h.grade && (
                      <span
                        className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: palette.pillBg,
                          borderColor: palette.pillBorder,
                          color: palette.pillText,
                        }}
                      >
                        {h.grade}
                      </span>
                    )}
                  </div>
                  <p
                    className={`line-clamp-2 text-xs text-foreground ${
                      translationLang === 'ur' && h.ur ? 'font-urdu leading-loose' : 'leading-relaxed'
                    }`}
                    dir={translationLang === 'ur' && h.ur ? 'rtl' : 'ltr'}
                  >
                    {previewText}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

interface DuaPickerModalProps {
  isUrUi: boolean;
  translationLang: CardTranslationLang;
  onSelect: (card: DuaCardData) => void;
  onClose: () => void;
}

function DuaPickerModal({
  isUrUi,
  translationLang,
  onSelect,
  onClose,
}: DuaPickerModalProps) {
  const [dataset, setDataset] = useState<{
    categories: DuaCategory[];
    subcategories: DuaSubcategory[];
    items: DuaItem[];
  }>(() => getSyncBundledDuasDataset());
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    loadMasnoonDuasDataset().then((res) => {
      if (!active) return;
      setDataset({
        categories: res.categories,
        subcategories: res.subcategories,
        items: res.items,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredDuas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dataset.items
      .filter((d) => {
        const hasBody =
          (d.ar.trim() || d.introAr?.trim() || '').length > 0 ||
          (d.ur.trim() || d.en.trim() || '').length > 0;
        if (!hasBody) return false;
        if (
          selectedCat !== 'all' &&
          d.category !== selectedCat &&
          !(d.categories ?? []).includes(selectedCat)
        ) {
          return false;
        }
        if (!q) return true;
        return (
          d.title.toLowerCase().includes(q) ||
          d.titleUr.includes(query.trim()) ||
          d.en.toLowerCase().includes(q) ||
          d.ur.includes(query.trim()) ||
          d.ar.includes(query.trim()) ||
          d.ref.toLowerCase().includes(q)
        );
      })
      .slice(0, 75);
  }, [dataset.items, selectedCat, query]);

  return createPortal(
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/55 px-3 pt-[4.5rem] pb-[5.5rem] backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isUrUi ? 'دعا منتخب کریں' : 'Select Dua from Library'}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full w-full max-w-xl animate-pop flex-col overflow-hidden rounded-card border border-border bg-card shadow-lift"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
          <h3 className="noor-title text-sm font-bold text-foreground">
            {isUrUi ? 'مسنون دعائیں' : 'Masnoon Duas Library'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={isUrUi ? 'بند کریں' : 'Close'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground"
          >
            <i className="ri-close-line text-base" />
          </button>
        </div>

        <div className="space-y-2.5 border-b border-border/70 bg-surface/50 p-3.5">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            aria-label={isUrUi ? 'زمرہ' : 'Category'}
            className="noor-input text-xs"
          >
            <option value="all">
              {isUrUi ? 'تمام زمروں کی دعائیں' : 'All Dua Categories'}
            </option>
            {dataset.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {isUrUi ? cat.nameUr : cat.name}
              </option>
            ))}
          </select>

          <div className="relative">
            <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isUrUi
                  ? 'دعا کا عنوان، عربی یا ترجمہ تلاش کریں...'
                  : 'Search Dua title, Arabic, translation, or reference...'
              }
              className="noor-input pl-9 pr-9 text-xs rtl:pl-9 rtl:pr-9"
            />
          </div>
        </div>

        <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3.5">
          {filteredDuas.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              {isUrUi ? 'کوئی دعا نہیں ملی۔' : 'No matching Duas found.'}
            </p>
          ) : (
            filteredDuas.map((dua) => (
              <button
                key={dua.id}
                type="button"
                onClick={() =>
                  onSelect(
                    buildDuaCardPayload({
                      dua,
                      categories: dataset.categories,
                      subcategories: dataset.subcategories,
                      translationLang,
                    })
                  )
                }
                className="w-full cursor-pointer rounded-xl border border-border/80 bg-surface/65 p-3 text-left transition-colors hover:border-primary/50 hover:bg-primary/5 rtl:text-right"
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-xs font-bold text-foreground ${
                      isUrUi ? 'font-urdu leading-relaxed' : ''
                    }`}
                    dir={isUrUi ? 'rtl' : 'ltr'}
                  >
                    {isUrUi ? dua.titleUr || dua.title : dua.title || dua.titleUr}
                  </p>
                  {(dua.ref || dua.refUr) && (
                    <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
                      {isUrUi ? dua.refUr || dua.ref : dua.ref || dua.refUr}
                    </span>
                  )}
                </div>
                {(dua.ar || dua.introAr) && (
                  <p
                    className="font-arabic mt-1.5 line-clamp-1 text-right text-sm text-primary"
                    dir="rtl"
                  >
                    {dua.ar || dua.introAr}
                  </p>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
