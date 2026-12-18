import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { RECITERS } from '@/src/data/coreMeta';
import { SURAHS } from '@/src/data/quranMeta';
import { formatBytes, useDownloadManager } from '@/src/lib/downloadManager';
import { ALL_TRANSLATION_CATALOG, TAFSEER_CATALOG } from '@/src/lib/quranCommentary';

const SURAH_EDITION_OPTIONS = [
  { id: 'ur.jalandhry', name: 'Urdu · Fateh Muhammad Jalandhry', nameUr: 'اردو ترجمہ · فتح محمد جالندھری' },
  { id: 'en.sahih', name: 'English · Sahih International', nameUr: 'انگریزی ترجمہ · صحیح انٹرنیشنل' },
];

const KNOWLEDGE_PACKS = [
  { id: 'hadith' as const, name: 'Hadith Collections (Index)', nameUr: 'احادیث مجموعے (فہرست)', icon: 'ri-quill-pen-line' },
  { id: 'duas' as const, name: 'Masnoon Duas & Adhkar', nameUr: 'مسنون دعائیں اور اذکار', icon: 'ri-hand-heart-line' },
  { id: 'fiqh' as const, name: 'Fiqh Rulings & Guides', nameUr: 'فقہی مسائل اور احکام', icon: 'ri-scales-3-line' },
  { id: 'seerah' as const, name: 'Seerah Timeline', nameUr: 'سیرت النبی ﷺ', icon: 'ri-community-line' },
  { id: 'learn' as const, name: 'Wudu & Salah Guides', nameUr: 'وضو اور نماز گائیڈ', icon: 'ri-graduation-cap-line' },
];

export function DownloadManagerPanel() {
  const { lang, showToast } = useApp();
  const dm = useDownloadManager();
  const [surahQuery, setSurahQuery] = useState('');
  const [tab, setTab] = useState<'overview' | 'translations' | 'tafsirs' | 'surahs' | 'audio'>('overview');

  const downloadedSurahCount = Object.keys(dm.downloadedSurahs).length;
  const completeTranslationCount = useMemo(
    () =>
      ALL_TRANSLATION_CATALOG.filter(
        (tr) => dm.downloadedTranslations[tr.id]?.isComplete
      ).length,
    [dm.downloadedTranslations]
  );
  const completeTafsirCount = useMemo(
    () =>
      TAFSEER_CATALOG.filter(
        (tf) => dm.downloadedTafsirs[`${tf.id}:${tf.canonicalTextLanguage}`]?.isComplete
      ).length,
    [dm.downloadedTafsirs]
  );

  const totalDownloadedSurahBytes = useMemo(
    () => Object.values(dm.downloadedSurahs).reduce((sum, s) => sum + (s.sizeBytes || 0), 0),
    [dm.downloadedSurahs]
  );
  const totalTranslationBytes = useMemo(
    () =>
      Object.values(dm.downloadedTranslations).reduce((sum, t) => sum + (t.sizeBytes || 0), 0),
    [dm.downloadedTranslations]
  );
  const totalTafsirBytes = useMemo(
    () => Object.values(dm.downloadedTafsirs).reduce((sum, t) => sum + (t.sizeBytes || 0), 0),
    [dm.downloadedTafsirs]
  );
  const totalAudioBytes = useMemo(
    () => dm.downloadedAudio.reduce((sum, a) => sum + (a.sizeBytes || 0), 0),
    [dm.downloadedAudio]
  );
  const totalPackBytes = useMemo(
    () => dm.downloadedPacks.reduce((sum, p) => sum + (p.sizeBytes || 0), 0),
    [dm.downloadedPacks]
  );

  const localTotalBytes =
    totalDownloadedSurahBytes +
    totalTranslationBytes +
    totalTafsirBytes +
    totalAudioBytes +
    totalPackBytes;
  const progressPercent =
    dm.totalTasks > 0 ? Math.min(100, Math.round((dm.completedTasks / dm.totalTasks) * 100)) : 0;

  const filteredSurahs = useMemo(() => {
    const q = surahQuery.trim().toLowerCase();
    if (!q) return SURAHS;
    return SURAHS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.urdu.includes(surahQuery.trim()) ||
        s.arabic.includes(surahQuery.trim()) ||
        String(s.id) === q
    );
  }, [surahQuery]);

  const activeReciter = RECITERS[0] ?? {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    nameUr: 'مشاری راشد العفاسی',
  };

  return (
    <section className="noor-card min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            {lang === 'ur' ? 'آف لائن اسٹوریج اور ڈاؤن لوڈ مینیجر' : 'Offline-First Download Manager'}
          </p>
          <h2 className="noor-title mt-1 text-base font-bold">
            {lang === 'ur'
              ? 'قرآن، تراجم، تفاسیر اور تلاوت آف لائن محفوظ کریں'
              : 'Offline Quran, Translations, Tafsirs & Audio'}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {lang === 'ur'
              ? 'بغیر انٹرنیٹ کے تمام 114 سورتوں، تمام تراجم اور تفاسیر کے لیے ڈیٹا IndexedDB میں محفوظ کریں۔'
              : `Persist Surahs, all ${ALL_TRANSLATION_CATALOG.length} translations, all Tafsirs, packs & recitation in IndexedDB for complete offline access.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {dm.status === 'downloading' ? (
            <>
              <button
                type="button"
                onClick={dm.pauseDownloads}
                className="noor-btn-ghost !py-1.5 !px-3 !text-xs"
              >
                <i className="ri-pause-line" />
                {lang === 'ur' ? 'وقفہ' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={dm.cancelDownloads}
                className="noor-btn-ghost !border-rose-400/40 !py-1.5 !px-3 !text-xs text-rose-400"
              >
                <i className="ri-close-line" />
                {lang === 'ur' ? 'منسوخ' : 'Cancel'}
              </button>
            </>
          ) : dm.status === 'paused' || dm.status === 'error' || dm.pendingCount > 0 ? (
            <>
              <button
                type="button"
                onClick={dm.resumeDownloads}
                className="noor-btn-primary !py-1.5 !px-3 !text-xs"
              >
                <i className="ri-play-line" />
                {lang === 'ur' ? 'جاری رکھیں' : 'Resume'}
              </button>
              <button
                type="button"
                onClick={dm.cancelDownloads}
                className="noor-btn-ghost !py-1.5 !px-3 !text-xs"
              >
                <i className="ri-close-line" />
                {lang === 'ur' ? 'منسوخ' : 'Cancel'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                dm.downloadAllOfflineContent();
                showToast(
                  lang === 'ur'
                    ? 'آف لائن ڈاؤن لوڈ شروع ہو گیا'
                    : 'Queued full offline library download'
                );
              }}
              className="noor-btn-primary !py-1.5 !px-3 !text-xs"
            >
              <i className="ri-download-cloud-2-line" />
              {lang === 'ur' ? 'سب ڈاؤن لوڈ کریں' : 'Download All'}
            </button>
          )}
        </div>
      </div>

      {/* Live Queue Progress */}
      {(dm.status === 'downloading' || dm.status === 'paused' || dm.status === 'error' || dm.totalTasks > 0) && (
        <div className="noor-inset mt-4 p-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold text-foreground">
              {dm.status === 'downloading' && <i className="ri-loader-4-line mr-1.5 inline-block animate-spin text-primary" />}
              {dm.status === 'paused' && <i className="ri-pause-circle-line mr-1.5 text-amber-400" />}
              {dm.status === 'completed' && <i className="ri-check-double-line mr-1.5 text-emerald-400" />}
              {dm.status === 'error' && <i className="ri-error-warning-line mr-1.5 text-rose-400" />}
              {dm.currentLabel || (dm.status === 'completed'
                ? lang === 'ur'
                  ? 'ڈاؤن لوڈ مکمل ہو گیا'
                  : 'Download complete'
                : lang === 'ur'
                  ? 'قطار میں منتظر'
                  : 'Queued')}
            </span>
            <span className="shrink-0 font-bold text-primary">
              {dm.completedTasks} / {dm.totalTasks} ({progressPercent}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-background">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {dm.errorMessage && (
            <p className="mt-1.5 text-[11px] text-rose-400">{dm.errorMessage}</p>
          )}
        </div>
      )}

      {/* Storage Quota Summary */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="noor-inset p-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            {lang === 'ur' ? 'سورتیں محفوظ' : 'Offline Surahs'}
          </p>
          <p className="mt-0.5 text-sm font-bold text-foreground">
            {downloadedSurahCount} / 114
          </p>
        </div>
        <div className="noor-inset p-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            {lang === 'ur' ? 'مکمل تراجم' : 'Translations'}
          </p>
          <p className="mt-0.5 text-sm font-bold text-foreground">
            {completeTranslationCount} / {ALL_TRANSLATION_CATALOG.length}
          </p>
        </div>
        <div className="noor-inset p-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            {lang === 'ur' ? 'مکمل تفاسیر' : 'Tafsirs'}
          </p>
          <p className="mt-0.5 text-sm font-bold text-foreground">
            {completeTafsirCount} / {TAFSEER_CATALOG.length}
          </p>
        </div>
        <div className="noor-inset p-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            {lang === 'ur' ? 'اسٹوریج استعمال' : 'Storage Used'}
          </p>
          <p className="mt-0.5 truncate text-sm font-bold text-primary">
            {formatBytes(localTotalBytes)}
          </p>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="mt-4 flex flex-wrap gap-1.5 border-b border-border pb-3">
        {[
          { id: 'overview' as const, label: lang === 'ur' ? 'علمی پیکس' : 'Packs & Defaults' },
          { id: 'translations' as const, label: lang === 'ur' ? `تراجم (${ALL_TRANSLATION_CATALOG.length})` : `Translations (${ALL_TRANSLATION_CATALOG.length})` },
          { id: 'tafsirs' as const, label: lang === 'ur' ? `تفاسیر (${TAFSEER_CATALOG.length})` : `Tafsirs (${TAFSEER_CATALOG.length})` },
          { id: 'surahs' as const, label: lang === 'ur' ? 'سورتیں (114)' : 'Surahs (114)' },
          { id: 'audio' as const, label: lang === 'ur' ? 'تلاوت آڈیو' : 'Audio Recitation' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`cursor-pointer rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
              tab === item.id
                ? 'noor-btn-selected'
                : 'border-border bg-surface text-foreground hover:bg-muted'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview — Default Surah Editions + Knowledge Packs */}
      {tab === 'overview' && (
        <div className="mt-4 space-y-4">
          <div>
            <p className="noor-label">
              {lang === 'ur'
                ? 'سورتوں کے ساتھ شامل بنیادی تراجم (عربی متن شامل ہے)'
                : 'Surah Reader Editions (Arabic Uthmani always included)'}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {SURAH_EDITION_OPTIONS.map((ed) => {
                const checked = dm.selectedEditions.includes(ed.id);
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => dm.toggleSelectedEdition(ed.id)}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition-colors ${
                      checked
                        ? 'border-primary/60 bg-primary/10 text-foreground'
                        : 'border-border bg-surface text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    <span className="min-w-0 truncate font-medium">
                      {lang === 'ur' ? ed.nameUr : ed.name}
                    </span>
                    <i
                      className={
                        checked
                          ? 'ri-checkbox-circle-fill shrink-0 text-base text-primary'
                          : 'ri-checkbox-blank-circle-line shrink-0 text-base'
                      }
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="noor-label">
              {lang === 'ur' ? 'احادیث، دعائیں اور علمی پیکس' : 'Islamic Knowledge Packs'}
            </p>
            <div className="space-y-2">
              {KNOWLEDGE_PACKS.map((pack) => {
                const stored = dm.downloadedPacks.find((p) => p.id === pack.id);
                return (
                  <div
                    key={pack.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                        <i className={pack.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-foreground">
                          {lang === 'ur' ? pack.nameUr : pack.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {stored
                            ? pack.id === 'hadith' && stored.count === 0
                              ? `${lang === 'ur' ? '9 کتابوں کی فہرست محفوظ' : '9 Collections Index Saved'} · ${formatBytes(stored.sizeBytes)}`
                              : `${stored.count} items · ${formatBytes(stored.sizeBytes)} · ${lang === 'ur' ? 'محفوظ' : 'Saved offline'}`
                            : lang === 'ur'
                              ? 'ڈاؤن لوڈ کے لیے دستیاب'
                              : 'Ready to persist offline'}
                        </p>
                      </div>
                    </div>

                    {stored ? (
                      <button
                        type="button"
                        onClick={() => dm.removeDownloadedPack(pack.id)}
                        className="noor-btn-ghost shrink-0 !py-1 !px-2.5 !text-[11px] text-rose-400"
                        aria-label={`Delete ${pack.name}`}
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          dm.downloadKnowledgePack(pack.id, lang === 'ur' ? pack.nameUr : pack.name)
                        }
                        className="noor-btn-ghost shrink-0 !py-1 !px-2.5 !text-[11px]"
                      >
                        <i className="ri-download-2-line text-primary" />
                        {lang === 'ur' ? 'محفوظ' : 'Save'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {localTotalBytes > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  void dm.clearAllOfflineDownloads();
                  showToast(lang === 'ur' ? 'تمام آف لائن ڈیٹا صاف کر دیا گیا' : 'Cleared offline storage');
                }}
                className="noor-btn-ghost !border-rose-400/40 !py-1.5 !px-3 !text-xs text-rose-400"
              >
                <i className="ri-delete-bin-6-line" />
                {lang === 'ur' ? 'تمام آف لائن ڈیٹا حذف کریں' : 'Delete All Downloaded Content'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: All Verified Urdu & English Quran Translations Offline Manager */}
      {tab === 'translations' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 flex-1 text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'تمام 114 سورتوں کے لیے ہر اردو اور انگریزی ترجمہ الگ سے آف لائن محفوظ کریں۔'
                : 'Download complete 114-Surah datasets for every verified Urdu and English translation.'}
            </p>
            <button
              type="button"
              onClick={() => {
                dm.downloadAllTranslations();
                showToast(
                  lang === 'ur'
                    ? `تمام ${ALL_TRANSLATION_CATALOG.length} تراجم ڈاؤن لوڈ قطار میں شامل ہو گئے`
                    : `Queued all ${ALL_TRANSLATION_CATALOG.length} Quran translations`
                );
              }}
              className="noor-btn-primary shrink-0 !py-1.5 !px-3 !text-xs"
            >
              <i className="ri-download-2-line" />
              {lang === 'ur' ? `تمام ${ALL_TRANSLATION_CATALOG.length} تراجم ڈاؤن لوڈ` : `Download All ${ALL_TRANSLATION_CATALOG.length}`}
            </button>
          </div>

          <div className="space-y-2">
            {ALL_TRANSLATION_CATALOG.map((tr) => {
              const info = dm.downloadedTranslations[tr.id];
              const count = info?.completedCount ?? 0;
              const isComplete = Boolean(info?.isComplete);
              const pct = Math.round((count / 114) * 100);
              return (
                <div
                  key={tr.id}
                  className="rounded-xl border border-border bg-surface p-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="text-xs font-bold text-foreground">
                          {lang === 'ur' ? tr.titleUr : tr.title}
                        </p>
                        {isComplete && (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            <i className="ri-checkbox-circle-fill" />
                            {lang === 'ur' ? 'مکمل آف لائن' : 'Offline Complete'}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {lang === 'ur' ? tr.translatorUr : tr.translator} · {tr.sourceAttribution}
                      </p>
                      <p className="mt-1 text-[10px] font-medium text-primary tabular-nums">
                        {count} / 114 {lang === 'ur' ? 'سورتیں' : 'Surahs'} ({pct}%)
                        {info?.sizeBytes ? ` · ${formatBytes(info.sizeBytes)}` : ''}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {!isComplete && (
                        <button
                          type="button"
                          onClick={() => dm.downloadTranslationEdition(tr.id)}
                          className="noor-btn-ghost !py-1 !px-2.5 !text-[11px]"
                        >
                          <i className="ri-download-2-line text-primary" />
                          {count > 0
                            ? lang === 'ur'
                              ? 'بقیہ'
                              : 'Resume'
                            : lang === 'ur'
                              ? 'ڈاؤن لوڈ'
                              : 'Download'}
                        </button>
                      )}
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={() => void dm.removeDownloadedTranslation(tr.id)}
                          className="noor-btn-ghost !py-1 !px-2 !text-[11px] text-rose-400"
                          aria-label={`Remove ${tr.title}`}
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      )}
                    </div>
                  </div>
                  {count > 0 && count < 114 && (
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: ALL 5 Quran Tafsirs Offline Manager */}
      {tab === 'tafsirs' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 flex-1 text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'تمام 114 سورتوں کی تفاسیر (اور تفہیم القرآن کا مکمل بلٹ اِن ڈیٹا) آف لائن محفوظ کریں۔'
                : 'Cache complete 114-Surah commentary collections in IndexedDB for instant offline study.'}
            </p>
            <button
              type="button"
              onClick={() => {
                dm.downloadAllTafsirs();
                showToast(
                  lang === 'ur'
                    ? 'تمام تفاسیر ڈاؤن لوڈ قطار میں شامل ہو گئیں'
                    : 'Queued all Tafsir collections'
                );
              }}
              className="noor-btn-primary shrink-0 !py-1.5 !px-3 !text-xs"
            >
              <i className="ri-download-2-line" />
              {lang === 'ur' ? 'تمام تفاسیر ڈاؤن لوڈ' : 'Download All'}
            </button>
          </div>

          <div className="space-y-2">
            {TAFSEER_CATALOG.map((tf) => {
              const key = `${tf.id}:${tf.canonicalTextLanguage}`;
              const info = dm.downloadedTafsirs[key];
              const count = info?.completedCount ?? 0;
              const isComplete = Boolean(info?.isComplete);
              const pct = Math.round((count / 114) * 100);
              return (
                <div
                  key={tf.id}
                  className="rounded-xl border border-border bg-surface p-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="text-xs font-bold text-foreground">
                          {lang === 'ur' ? tf.titleUr : tf.title}
                        </p>
                        {isComplete && (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            <i className="ri-checkbox-circle-fill" />
                            {lang === 'ur' ? 'مکمل آف لائن' : 'Offline Complete'}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {lang === 'ur' ? tf.authorUr : tf.author} · {lang === 'ur' ? tf.kindLabelUr : tf.kindLabelEn}
                      </p>
                      <p className="mt-1 text-[10px] font-medium text-primary tabular-nums">
                        {count} / 114 {lang === 'ur' ? 'سورتیں' : 'Surahs'} ({pct}%)
                        {info?.sizeBytes ? ` · ${formatBytes(info.sizeBytes)}` : ''}
                        {!tf.hasPerAyahText
                          ? lang === 'ur'
                            ? ' · معلومات اور لنکس/آڈیو فہرست'
                            : ' · Metadata, links & audio index'
                          : ''}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {!isComplete && (
                        <button
                          type="button"
                          onClick={() => dm.downloadTafseerCollection(tf.id)}
                          className="noor-btn-ghost !py-1 !px-2.5 !text-[11px]"
                        >
                          <i className="ri-download-2-line text-primary" />
                          {count > 0
                            ? lang === 'ur'
                              ? 'بقیہ'
                              : 'Resume'
                            : lang === 'ur'
                              ? 'ڈاؤن لوڈ'
                              : 'Download'}
                        </button>
                      )}
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            void dm.removeDownloadedTafsir(tf.id, tf.canonicalTextLanguage)
                          }
                          className="noor-btn-ghost !py-1 !px-2 !text-[11px] text-rose-400"
                          aria-label={`Remove ${tf.title}`}
                        >
                          <i className="ri-delete-bin-line" />
                        </button>
                      )}
                    </div>
                  </div>
                  {count > 0 && count < 114 && (
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Individual Surahs */}
      {tab === 'surahs' && (
        <div className="mt-4">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <i className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground" />
              <input
                type="search"
                value={surahQuery}
                onChange={(e) => setSurahQuery(e.target.value)}
                placeholder={lang === 'ur' ? 'سورۃ تلاش کریں...' : 'Search Surah (1–114)...'}
                className="noor-input pl-9 text-xs"
              />
            </div>
            <button
              type="button"
              onClick={dm.downloadAllSurahs}
              className="noor-btn-primary !py-2 !text-xs"
            >
              <i className="ri-download-line" />
              {lang === 'ur' ? 'تمام 114 سورتیں' : 'Download All 114'}
            </button>
          </div>

          <div className="thin-scroll max-h-72 space-y-1.5 overflow-y-auto pr-1">
            {filteredSurahs.map((s) => {
              const saved = dm.downloadedSurahs[s.id];
              return (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-[11px] font-bold text-primary">
                      {s.id}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {lang === 'ur' ? s.urdu : s.name} · <span className="font-arabic">{s.arabic}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {s.ayahs} {lang === 'ur' ? 'آیات' : 'ayahs'}
                        {saved ? ` · ${formatBytes(saved.sizeBytes)}` : ''}
                      </p>
                    </div>
                  </div>
                  {saved ? (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                        <i className="ri-check-line" />
                      </span>
                      <button
                        type="button"
                        onClick={() => dm.removeDownloadedSurah(s.id)}
                        className="noor-btn-ghost !py-1 !px-2 !text-[11px] text-rose-400"
                        aria-label={`Remove Surah ${s.name}`}
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => dm.downloadSingleSurah(s.id)}
                      className="noor-btn-ghost shrink-0 !py-1 !px-2.5 !text-[11px]"
                    >
                      <i className="ri-download-2-line text-primary" />
                      {lang === 'ur' ? 'ڈاؤن لوڈ' : 'Download'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 5: Audio Recitation */}
      {tab === 'audio' && (
        <div className="mt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="min-w-0 text-xs text-muted-foreground">
              {lang === 'ur' ? 'قاری:' : 'Reciter:'}{' '}
              <strong className="text-foreground">
                {lang === 'ur' ? activeReciter.nameUr : activeReciter.name}
              </strong>
            </span>
            <span className="noor-pill">
              {dm.downloadedAudio.length} {lang === 'ur' ? 'سورتیں ڈاؤن لوڈ' : 'Surahs cached'}
            </span>
          </div>

          <div className="thin-scroll max-h-72 space-y-1.5 overflow-y-auto pr-1">
            {SURAHS.map((s) => {
              const savedAudio = dm.downloadedAudio.find(
                (a) => a.surahId === s.id && a.reciter === activeReciter.id
              );
              return (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-[11px] font-bold text-accent">
                      {s.id}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {lang === 'ur' ? s.urdu : s.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {savedAudio
                          ? `${savedAudio.ayahCount}/${s.ayahs} · ${formatBytes(savedAudio.sizeBytes)}`
                          : `${s.ayahs} ${lang === 'ur' ? 'آیات آڈیو' : 'ayah audio files'}`}
                      </p>
                    </div>
                  </div>
                  {savedAudio ? (
                    <button
                      type="button"
                      onClick={() => dm.removeDownloadedAudio(activeReciter.id, s.id)}
                      className="noor-btn-ghost shrink-0 !py-1 !px-2.5 !text-[11px] text-rose-400"
                    >
                      <i className="ri-delete-bin-line" />
                      {lang === 'ur' ? 'حذف' : 'Delete'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => dm.downloadSurahAudio(s.id, activeReciter.id)}
                      className="noor-btn-ghost shrink-0 !py-1 !px-2.5 !text-[11px]"
                    >
                      <i className="ri-volume-up-line text-accent" />
                      {lang === 'ur' ? 'آڈیو ڈاؤن لوڈ' : 'Download Audio'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
