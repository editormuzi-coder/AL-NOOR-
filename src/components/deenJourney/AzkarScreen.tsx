import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import {
  AZKAR_CATEGORIES,
  AZKAR_ITEMS,
  type AzkarCategoryId,
} from '@/src/lib/deenJourneyData';
import type { AzkarContentLang, DayRecord, DaySummary } from '@/src/lib/deenJourneyStore';

interface AzkarScreenProps {
  record: DayRecord;
  summary: DaySummary;
  initialCategory?: AzkarCategoryId;
  contentLang: AzkarContentLang;
  translationEnabled: boolean;
  onChangeContentLang: (lang: AzkarContentLang) => void;
  onToggleTranslation: (enabled: boolean) => void;
  onStepCount: (itemId: string, delta: number) => void;
  onCompleteItem: (itemId: string) => void;
  onResetItem: (itemId: string) => void;
}

export function AzkarScreen({
  record,
  summary,
  initialCategory,
  contentLang,
  translationEnabled,
  onChangeContentLang,
  onToggleTranslation,
  onStepCount,
  onCompleteItem,
  onResetItem,
}: AzkarScreenProps) {
  const { lang, showToast } = useApp();
  const isUr = lang === 'ur';
  const [activeCategory, setActiveCategory] = useState<AzkarCategoryId>(
    initialCategory ?? 'morning'
  );

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const safeCategory: AzkarCategoryId = AZKAR_CATEGORIES.some((c) => c.id === activeCategory)
    ? activeCategory
    : 'morning';
  const items = AZKAR_ITEMS.filter((a) => a.category === safeCategory);
  const catMeta = AZKAR_CATEGORIES.find((c) => c.id === safeCategory) ?? AZKAR_CATEGORIES[0];
  const catProgress = summary.azkarByCategory[safeCategory];

  const handleCopy = async (item: (typeof AZKAR_ITEMS)[number]) => {
    const text = [
      item.title.en,
      item.arabic,
      item.transliteration,
      item.translation.en,
      item.translation.ur,
      `(${item.source} · ${item.reference})`,
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast(isUr ? 'ذکر کاپی ہوگیا' : 'Azkar copied');
    } catch {
      // Ignore clipboard failures
    }
  };

  const modeButtons: Array<{ id: AzkarContentLang; label: string }> = [
    { id: 'ar', label: isUr ? 'صرف عربی' : 'Arabic' },
    { id: 'en', label: isUr ? 'عربی + انگریزی' : 'AR + EN' },
    { id: 'ur', label: isUr ? 'عربی + اردو' : 'AR + اردو' },
    { id: 'roman', label: isUr ? 'رومن' : 'Roman' },
    { id: 'both', label: isUr ? 'دونوں' : 'EN + UR' },
  ];

  const effectiveShowTranslation = translationEnabled && contentLang !== 'ar';
  const showRoman = effectiveShowTranslation && contentLang === 'roman';
  const showEn =
    effectiveShowTranslation && (contentLang === 'en' || contentLang === 'both');
  const showUr =
    effectiveShowTranslation && (contentLang === 'ur' || contentLang === 'both');

  return (
    <div className="space-y-4">
      {/* Header + independent Translation Controls */}
      <div className="noor-card space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h2
              className={
                isUr
                  ? 'font-urdu text-lg font-bold text-foreground'
                  : 'font-display text-xl font-bold text-foreground'
              }
            >
              {isUr ? 'اذکار اور مسنون دعائیں' : 'Azkar & Masnoon Duas'}
            </h2>
            <p className="text-xs text-muted-foreground tabular-nums">
              {isUr
                ? `مکمل اذکار: ${summary.azkar.done}/${summary.azkar.total} · عربی ہمیشہ نمایاں رہتی ہے`
                : `${summary.azkar.done}/${summary.azkar.total} completed today · Arabic always remains visible`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleTranslation(!translationEnabled)}
            aria-pressed={translationEnabled}
            className={`min-h-[38px] cursor-pointer rounded-btn border px-3 text-xs font-bold whitespace-nowrap transition-colors ${
              translationEnabled
                ? 'border-primary bg-primary/12 text-primary'
                : 'border-border bg-surface text-muted-foreground hover:text-foreground'
            }`}
          >
            <i className="ri-translate-2 mr-1 rtl:ml-1 rtl:mr-0" />
            {isUr
              ? translationEnabled
                ? 'ترجمہ: آن'
                : 'ترجمہ: آف'
              : translationEnabled
                ? 'Translation: On'
                : 'Translation: Off'}
          </button>
        </div>

        {/* Language mode bar */}
        <div
          className="flex gap-1 overflow-x-auto rounded-btn border border-border bg-surface p-1"
          role="group"
          aria-label={isUr ? 'اذکار کے ترجمے کی زبان' : 'Azkar translation language'}
        >
          {modeButtons.map((opt) => {
            const active =
              opt.id === 'ar'
                ? !translationEnabled || contentLang === 'ar'
                : translationEnabled && contentLang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (opt.id === 'ar') {
                    onChangeContentLang('ar');
                  } else {
                    if (!translationEnabled) onToggleTranslation(true);
                    onChangeContentLang(opt.id);
                  }
                }}
                aria-pressed={active}
                className={`min-h-[36px] flex-1 cursor-pointer rounded-[8px] px-2.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 9 organized category buttons */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {AZKAR_CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          const prog = summary.azkarByCategory[cat.id];
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={active}
              className={`flex min-h-[64px] cursor-pointer flex-col items-start justify-between rounded-panel border p-2.5 text-start transition-colors sm:p-3 ${
                active
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-card hover:border-primary/35 hover:bg-surface'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <i
                  className={`${
                    prog.complete ? 'ri-check-double-line' : cat.icon
                  } text-base text-primary`}
                />
                <span className="text-[11px] font-bold text-muted-foreground tabular-nums">
                  {prog.done}/{prog.total}
                </span>
              </div>
              <span
                className={
                  isUr
                    ? 'font-urdu mt-1 text-xs font-bold leading-snug text-foreground'
                    : 'mt-1 text-xs font-bold leading-snug text-foreground'
                }
              >
                {isUr ? cat.title.ur : cat.title.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category progress bar */}
      <div className="rounded-panel border border-border bg-surface/80 px-4 py-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-foreground">
            {isUr ? catMeta.title.ur : catMeta.title.en}
            {' · '}
            <span className="font-normal text-muted-foreground">
              {isUr ? catMeta.subtitle.ur : catMeta.subtitle.en}
            </span>
          </span>
          <span className="font-bold text-primary tabular-nums">{catProgress.pct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${catProgress.pct}%` }}
          />
        </div>
      </div>

      {/* Direct handoff to existing Smart Tasbeeh Counter (no duplicate counter) */}
      {safeCategory === 'tasbihat' && (
        <Link
          to="/tools/tasbeeh"
          className="flex items-center justify-between gap-3 rounded-panel border border-primary/35 bg-primary/8 px-4 py-3 text-start transition-colors hover:border-primary/55 hover:bg-primary/12"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <i className="ri-fingerprint-line text-lg" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-foreground">
                {isUr ? 'اسمارٹ تسبیح کاؤنٹر کھولیں' : 'Open Smart Tasbeeh Counter'}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {isUr
                  ? '۱۲ مستند تسبیحات اور مکمل کاؤنٹر ایک جگہ'
                  : 'Use the full dedicated counter with 12 authentic Tasbihat'}
              </p>
            </div>
          </div>
          <i className="ri-arrow-right-up-line shrink-0 text-lg text-primary" />
        </Link>
      )}

      {/* Complete readable Azkar cards */}
      <div className="space-y-3">
        {items.map((item) => {
          const count = record.azkarCounts[item.id] ?? 0;
          const done = count >= item.targetCount;

          return (
            <article
              key={item.id}
              className={`rounded-panel border p-4 transition-colors sm:p-5 ${
                done ? 'border-primary/45 bg-primary/6' : 'border-border bg-card'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3
                    className={
                      isUr
                        ? 'font-urdu text-sm font-bold text-foreground'
                        : 'text-sm font-bold text-foreground'
                    }
                  >
                    {isUr ? item.title.ur : item.title.en}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {item.source} · {item.reference} · {item.grading}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    aria-label={isUr ? 'کاپی کریں' : 'Copy Azkar'}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <i className="ri-file-copy-line text-base" />
                  </button>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      done ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {count} / {item.targetCount}
                  </span>
                </div>
              </div>

              {/* Complete Arabic text — ALWAYS visible */}
              <p
                className="font-arabic mt-4 whitespace-pre-line text-right text-xl leading-[2.25] text-foreground sm:text-2xl"
                dir="rtl"
              >
                {item.arabic}
              </p>

              {/* Transliteration / Roman English */}
              {showRoman && (
                <p className="mt-3 text-xs leading-relaxed text-foreground/90" dir="ltr">
                  {item.transliteration}
                </p>
              )}

              {/* Subtle transliteration when EN or Both is active */}
              {(showEn || showUr) && !showRoman && (
                <p className="mt-2.5 text-xs italic leading-relaxed text-muted-foreground">
                  {item.transliteration}
                </p>
              )}

              {/* English / Urdu translations */}
              {showEn && (
                <p className="mt-2 text-xs leading-relaxed text-foreground/90" dir="ltr">
                  {item.translation.en}
                </p>
              )}
              {showUr && (
                <p
                  className="font-urdu mt-2 text-sm leading-[1.95] text-foreground/90"
                  dir="rtl"
                >
                  {item.translation.ur}
                </p>
              )}

              {item.virtue && (
                <p className="mt-2.5 border-t border-border/60 pt-2 text-[11px] leading-relaxed text-primary">
                  {isUr ? item.virtue.ur : item.virtue.en}
                </p>
              )}

              {/* Interactive tap counter */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3.5">
                <button
                  type="button"
                  onClick={() => onStepCount(item.id, 1)}
                  disabled={done}
                  className={`min-h-[44px] flex-1 !text-xs ${
                    done ? 'noor-btn-ghost opacity-70' : 'noor-btn-primary'
                  }`}
                >
                  <i className={done ? 'ri-check-line' : 'ri-add-circle-line'} />
                  {done
                    ? isUr
                      ? 'مکمل ہوگیا'
                      : 'Completed'
                    : item.targetCount > 1
                      ? isUr
                        ? `شمار کریں (${count}/${item.targetCount})`
                        : `Tap to Count (${count}/${item.targetCount})`
                      : isUr
                        ? 'پڑھ لیا'
                        : 'Mark Read'}
                </button>

                {item.targetCount > 1 && !done && (
                  <button
                    type="button"
                    onClick={() => onCompleteItem(item.id)}
                    className="noor-btn-ghost min-h-[44px] shrink-0 !px-3 !text-xs"
                  >
                    <i className="ri-check-double-line" />
                    {isUr ? 'سب مکمل' : 'Complete All'}
                  </button>
                )}

                {count > 0 && (
                  <button
                    type="button"
                    onClick={() => onResetItem(item.id)}
                    aria-label={isUr ? 'ری سیٹ کریں' : 'Reset counter'}
                    className="noor-btn-ghost min-h-[44px] min-w-[44px] shrink-0 !px-2.5 !text-xs"
                  >
                    <i className="ri-restart-line" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
