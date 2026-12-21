import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import { QURAN_WBW_LESSONS } from '@/src/lib/deenJourneyData';
import type { DayRecord, DaySummary, QuranDayLog } from '@/src/lib/deenJourneyStore';
import { getActiveQuranLastSeen, READING_PROGRESS_EVENT, type QuranLastSeen } from '@/src/lib/readingProgress';
import { ProgressRing } from './ProgressRing';

interface QuranJourneyScreenProps {
  record: DayRecord;
  summary: DaySummary;
  pagesGoal: number;
  wbwTarget: number;
  onUpdateQuran: (patch: Partial<QuranDayLog>) => void;
  onUpdateGoal: (pagesGoal: number) => void;
  onUpdateWbwTarget: (target: number) => void;
  onStepWbwWord: (
    wordKey: string,
    wordArabic: string,
    meaningEn: string,
    meaningUr: string,
    delta: number
  ) => void;
}

export function QuranJourneyScreen({
  record,
  summary,
  pagesGoal,
  wbwTarget,
  onUpdateQuran,
  onUpdateGoal,
  onUpdateWbwTarget,
  onStepWbwWord,
}: QuranJourneyScreenProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';
  const [editingGoal, setEditingGoal] = useState(false);
  const [activeTab, setActiveTab] = useState<'reading' | 'wbw'>('reading');
  const [lessonId, setLessonId] = useState(QURAN_WBW_LESSONS[0].id);
  const [wordIndex, setWordIndex] = useState(0);
  const [lastSeen, setLastSeen] = useState<QuranLastSeen | null>(
    () => getActiveQuranLastSeen().active
  );

  useEffect(() => {
    const sync = () => setLastSeen(getActiveQuranLastSeen().active);
    window.addEventListener(READING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(READING_PROGRESS_EVENT, sync);
  }, []);

  const q = record.quran;
  const pagePct = Math.min(100, Math.round((q.pages / Math.max(1, pagesGoal)) * 100));

  const lesson = QURAN_WBW_LESSONS.find((l) => l.id === lessonId) ?? QURAN_WBW_LESSONS[0];
  const safeWordIdx = Math.min(wordIndex, lesson.words.length - 1);
  const activeWord = lesson.words[safeWordIdx];
  const activeWordKey = `${lesson.id}:${safeWordIdx}`;
  const activeWordCount = q.wbwCounts[activeWordKey] ?? 0;
  const activeWordDone = activeWordCount >= wbwTarget;

  const activities: Array<{
    key: 'recitation' | 'translation' | 'tafsir' | 'listening';
    icon: string;
    en: string;
    ur: string;
    subEn: string;
    subUr: string;
  }> = [
    { key: 'recitation', icon: 'ri-book-read-line', en: 'Recitation Completed', ur: 'تلاوتِ قرآن مکمل', subEn: 'Read Arabic Mushaf today', subUr: 'آج قرآن مجید کی تلاوت کی' },
    { key: 'translation', icon: 'ri-translate-2', en: 'Translation Reading', ur: 'ترجمہ کا مطالعہ', subEn: 'Reflected on the meanings', subUr: 'آیات کے معنی و ترجمہ پڑھا' },
    { key: 'tafsir', icon: 'ri-quill-pen-line', en: 'Tafsir Reading', ur: 'تفسیر کا مطالعہ', subEn: 'Studied context & explanation', subUr: 'تفسیر اور شرح پڑھی' },
    { key: 'listening', icon: 'ri-headphone-line', en: 'Quran Listening', ur: 'قرآن سماعت', subEn: 'Listened attentively to recitation', subUr: 'توجہ سے تلاوت سنی' },
  ];

  const counters: Array<{
    field: 'pages' | 'surahs' | 'ayahs' | 'memorizedAyahs';
    labelEn: string;
    labelUr: string;
    value: number;
    stepLarge: number;
    icon: string;
  }> = [
    { field: 'pages', labelEn: 'Pages Read', labelUr: 'صفحات', value: q.pages, stepLarge: 5, icon: 'ri-file-text-line' },
    { field: 'surahs', labelEn: 'Surahs Read', labelUr: 'سورتیں', value: q.surahs, stepLarge: 1, icon: 'ri-book-2-line' },
    { field: 'ayahs', labelEn: 'Ayahs Read', labelUr: 'آیات', value: q.ayahs, stepLarge: 10, icon: 'ri-align-right' },
    { field: 'memorizedAyahs', labelEn: 'Memorized Ayahs', labelUr: 'حفظ شدہ آیات', value: q.memorizedAyahs, stepLarge: 3, icon: 'ri-bookmark-3-line' },
  ];

  return (
    <div className="space-y-4">
      {/* Header summary */}
      <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {isUr ? 'قرآنِ مجید سے روزانہ تعلق' : 'Daily Connection with the Quran'}
          </p>
          <h2
            className={
              isUr
                ? 'font-urdu mt-1 text-xl font-bold text-foreground'
                : 'mt-1 font-display text-2xl font-bold text-foreground'
            }
          >
            {isUr ? 'میرا قرآنی سفر' : 'Quran Journey'}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {isUr
              ? 'اپنی سہولت کے مطابق روزانہ ہدف مقرر کریں اور لفظ بہ لفظ مشق کریں۔'
              : 'Set a calm personal target — no forced requirements.'}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="text-xs font-semibold text-foreground tabular-nums">
              {isUr
                ? `آج کا ہدف: ${q.pages}/${pagesGoal} صفحات (${pagePct}%)`
                : `Today’s Goal: ${q.pages}/${pagesGoal} pages (${pagePct}%)`}
            </span>
            <button
              type="button"
              onClick={() => setEditingGoal((v) => !v)}
              className="cursor-pointer text-xs font-semibold text-primary underline-offset-2 hover:underline"
            >
              {editingGoal ? (isUr ? 'مکمل' : 'Done') : isUr ? 'ہدف تبدیل کریں' : 'Edit Goal'}
            </button>
          </div>

          {editingGoal && (
            <div className="mt-2.5 flex items-center justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onClick={() => onUpdateGoal(Math.max(1, pagesGoal - 1))}
                className="noor-btn-ghost min-h-[40px] min-w-[40px] !p-0"
                aria-label="Decrease goal"
              >
                <i className="ri-subtract-line" />
              </button>
              <span className="min-w-[96px] text-center text-sm font-bold text-foreground tabular-nums">
                {pagesGoal} {isUr ? 'صفحات / دن' : 'pages / day'}
              </span>
              <button
                type="button"
                onClick={() => onUpdateGoal(Math.min(30, pagesGoal + 1))}
                className="noor-btn-ghost min-h-[40px] min-w-[40px] !p-0"
                aria-label="Increase goal"
              >
                <i className="ri-add-line" />
              </button>
            </div>
          )}
        </div>

        <ProgressRing
          value={summary.quran.pct}
          size={104}
          stroke={9}
          label={`${summary.quran.done}/${summary.quran.total}`}
          sublabel={isUr ? 'مکمل' : 'Milestones'}
        />
      </div>

      {/* Mode switcher: Reading Progress | Word-by-Word Practice */}
      <div
        className="grid grid-cols-2 rounded-btn border border-border bg-surface p-1"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'reading'}
          onClick={() => setActiveTab('reading')}
          className={`min-h-[42px] cursor-pointer rounded-[8px] px-3 text-xs font-bold transition-colors ${
            activeTab === 'reading'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {isUr ? 'تلاوت اور مطالعہ' : 'Reading & Study'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'wbw'}
          onClick={() => setActiveTab('wbw')}
          className={`min-h-[42px] cursor-pointer rounded-[8px] px-3 text-xs font-bold transition-colors ${
            activeTab === 'wbw'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {isUr ? 'لفظ بہ لفظ مشق' : 'Word-by-Word Practice'}
        </button>
      </div>

      {activeTab === 'reading' ? (
        <>
          {/* Continue reading from Quran Library */}
          <Link
            to={lastSeen ? `/library/quran/${lastSeen.surahId}` : '/library/quran'}
            className="group flex min-h-[68px] items-center justify-between gap-3 rounded-panel border border-primary/35 bg-primary/8 p-4 transition-colors hover:border-primary/60 hover:bg-primary/12"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <i className="ri-book-open-line text-xl" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                  {lastSeen
                    ? isUr
                      ? 'جہاں چھوڑا تھا وہیں سے پڑھیں'
                      : 'Continue Reading'
                    : isUr
                      ? 'قرآنِ مجید لائبریری'
                      : 'Open Quran Library'}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                  {lastSeen
                    ? `${lastSeen.surahName} (${lastSeen.surahArabic}) · ${isUr ? 'آیت' : 'Ayah'} ${lastSeen.ayahNum}`
                    : isUr
                      ? 'تلاوت، ترجمہ اور تفسیر کھولیں'
                      : 'Read Arabic text, translations & tafsir'}
                </p>
              </div>
            </div>
            <i className="ri-arrow-right-s-line shrink-0 text-xl text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
          </Link>

          {/* Quantity steppers */}
          <div className="grid gap-3 sm:grid-cols-2">
            {counters.map((c) => (
              <div key={c.field} className="noor-card flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                    <i className={`${c.icon} text-base text-primary`} />
                    {isUr ? c.labelUr : c.labelEn}
                  </span>
                  <span className="font-display text-2xl font-bold text-foreground tabular-nums">
                    {c.value}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateQuran({ [c.field]: Math.max(0, c.value - 1) })}
                    disabled={c.value === 0}
                    className="noor-btn-ghost min-h-[44px] flex-1 !p-0 text-sm disabled:opacity-40"
                    aria-label={`Decrease ${c.labelEn}`}
                  >
                    <i className="ri-subtract-line" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateQuran({ [c.field]: c.value + 1 })}
                    className="noor-btn-primary min-h-[44px] flex-1 !px-3 !text-xs tabular-nums"
                  >
                    +1
                  </button>
                  {c.stepLarge > 1 && (
                    <button
                      type="button"
                      onClick={() => onUpdateQuran({ [c.field]: c.value + c.stepLarge })}
                      className="noor-btn-ghost min-h-[44px] shrink-0 !px-3 !text-xs tabular-nums"
                    >
                      +{c.stepLarge}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Qualitative Quran activities */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            {activities.map((act) => {
              const done = q[act.key];
              return (
                <button
                  key={act.key}
                  type="button"
                  onClick={() => onUpdateQuran({ [act.key]: !done })}
                  aria-pressed={done}
                  className={`group flex min-h-[70px] cursor-pointer items-center gap-3.5 rounded-panel border p-4 text-start transition-all ${
                    done
                      ? 'border-primary/45 bg-primary/8'
                      : 'border-border bg-card hover:border-primary/35 hover:bg-surface'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                      done ? 'bg-primary text-primary-foreground' : 'bg-surface text-primary'
                    }`}
                  >
                    <i className={`${done ? 'ri-check-line' : act.icon} text-lg`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={
                        isUr
                          ? 'font-urdu text-sm font-bold text-foreground'
                          : 'text-sm font-bold text-foreground'
                      }
                    >
                      {isUr ? act.ur : act.en}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {isUr ? act.subUr : act.subEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {/* Clear notice that repetition target is personal practice */}
          <div className="rounded-panel border border-border bg-surface/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground">
                  {isUr
                    ? 'ذاتی لفظ بہ لفظ تکرار کی مشق'
                    : 'Personal Word-by-Word Repetition Practice'}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {isUr
                    ? 'تکرار کا ہدف صرف یاد رکھنے اور فہم کے لیے ہے — یہ کوئی فرض تعداد نہیں ہے۔'
                    : 'The repetition target supports memory and reflection (not an obligatory Islamic count).'}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {isUr ? 'ہدف:' : 'Target:'}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateWbwTarget(Math.max(1, wbwTarget - 1))}
                  className="noor-btn-ghost min-h-[34px] min-w-[34px] !p-0 text-xs"
                >
                  -
                </button>
                <span className="min-w-[26px] text-center text-xs font-bold text-foreground tabular-nums">
                  {wbwTarget}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateWbwTarget(Math.min(50, wbwTarget + 1))}
                  className="noor-btn-ghost min-h-[34px] min-w-[34px] !p-0 text-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Lesson picker */}
          <div className="grid gap-2 sm:grid-cols-3">
            {QURAN_WBW_LESSONS.map((l) => {
              const active = l.id === lesson.id;
              const doneInLesson = l.words.filter((_, idx) =>
                q.wbwWordsDone.includes(`${l.id}:${idx}`)
              ).length;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setLessonId(l.id);
                    setWordIndex(0);
                  }}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-panel border p-3 text-start transition-all ${
                    active
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:border-primary/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground tabular-nums">
                    <span>{l.ayahRef}</span>
                    <span className="font-bold text-primary">
                      {doneInLesson}/{l.words.length}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-foreground">
                    {isUr ? l.title.ur : l.title.en}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active interactive word card */}
          <div className="noor-card p-6 text-center">
            <p className="text-[11px] font-semibold text-muted-foreground tabular-nums">
              {isUr ? lesson.title.ur : lesson.title.en} · {safeWordIdx + 1}/{lesson.words.length}
            </p>

            <p
              className="font-arabic mt-5 text-5xl leading-[1.6] text-foreground sm:text-6xl"
              dir="rtl"
            >
              {activeWord.arabic}
            </p>
            <p className="mt-2 text-sm italic text-muted-foreground">
              {activeWord.transliteration}
            </p>
            <p className="mt-2 text-base font-bold text-foreground">{activeWord.en}</p>
            <p className="font-urdu mt-1 text-base text-primary" dir="rtl">
              {activeWord.ur}
            </p>

            {/* Counter progress */}
            <div className="mx-auto mt-5 max-w-xs">
              <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                <span className="text-muted-foreground">{isUr ? 'تکرار' : 'Repetitions'}</span>
                <span className={activeWordDone ? 'text-primary' : 'text-foreground'}>
                  {activeWordCount} / {wbwTarget}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-200"
                  style={{
                    width: `${Math.min(100, Math.round((activeWordCount / Math.max(1, wbwTarget)) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Tap to repeat + prev/next navigation */}
            <div className="mt-5 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setWordIndex((i) => Math.max(0, i - 1))}
                disabled={safeWordIdx === 0}
                className="noor-btn-ghost min-h-[48px] shrink-0 !px-3.5 !text-xs disabled:opacity-40"
                aria-label="Previous word"
              >
                <i className="ri-arrow-left-s-line text-lg rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onStepWbwWord(
                    activeWordKey,
                    activeWord.arabic,
                    activeWord.en,
                    activeWord.ur,
                    1
                  )
                }
                disabled={activeWordDone}
                className={`min-h-[48px] flex-1 max-w-[220px] !text-sm tabular-nums ${
                  activeWordDone ? 'noor-btn-ghost opacity-75' : 'noor-btn-primary'
                }`}
              >
                <i className={activeWordDone ? 'ri-check-line' : 'ri-add-circle-line'} />
                {activeWordDone
                  ? isUr
                    ? 'مشق مکمل'
                    : 'Completed'
                  : isUr
                    ? `دہرائیں (${activeWordCount}/${wbwTarget})`
                    : `Repeat (${activeWordCount}/${wbwTarget})`}
              </button>

              <button
                type="button"
                onClick={() =>
                  setWordIndex((i) => Math.min(lesson.words.length - 1, i + 1))
                }
                disabled={safeWordIdx >= lesson.words.length - 1}
                className="noor-btn-ghost min-h-[48px] shrink-0 !px-3.5 !text-xs disabled:opacity-40"
                aria-label="Next word"
              >
                <i className="ri-arrow-right-s-line text-lg rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Open full Surah in Quran Library */}
          <Link
            to={`/library/quran/${lesson.surahId}`}
            className="noor-btn-ghost flex min-h-[44px] w-full items-center justify-center gap-2 !text-xs"
          >
            <i className="ri-book-open-line" />
            {isUr
              ? 'مکمل سورۃ قرآن لائبریری میں کھولیں'
              : 'Open full Surah in Quran Library'}
          </Link>
        </div>
      )}
    </div>
  );
}
