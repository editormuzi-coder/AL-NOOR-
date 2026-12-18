import { useEffect, useState } from 'react';
import { RECITERS } from '@/src/data/coreMeta';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import type {
  TajweedAnalysisResult,
  TajweedProgressStage,
  TajweedWordAssessment,
  TajweedWordStatus,
  VerseStudyRule,
} from '@/src/lib/tajweedEngine';
import {
  type AssessmentLang,
  getTajweedPanelCopy,
  isAssessmentRtl,
  translateAlignment,
  translateAnalysisOverview,
  translateAudioQuality,
  translateEngineMode,
  translateProgressHeading,
  translateRecitationStyle,
  translateStudyRule,
  translateWordAssessment,
  translateWordStatus,
} from '@/src/lib/tajweedTranslations';
import { QuranArabicText } from '@/src/components/QuranArabicText';

interface TajweedResultsPanelProps {
  lang: 'en' | 'ur' | 'roman';
  words: string[];
  studyRules: VerseStudyRule[];
  analysis: TajweedAnalysisResult | null;
  prevAnalysis: TajweedAnalysisResult | null;
  isAnalyzing: boolean;
  progressStage?: TajweedProgressStage | null;
  progressPercent?: number;
  canReplaySegment?: boolean;
  qariPlaying: boolean;
  selectedReciter: string;
  onSelectReciter: (reciterId: string) => void;
  onToggleQariReference: (reciterOverride?: string) => void;
  onReplaySegment?: (startSec: number, endSec: number) => void;
  onRecordAnother: () => void;
}

const ASSESSMENT_LANG_OPTIONS: Array<{ id: AssessmentLang; label: string; isUrdu?: boolean }> = [
  { id: 'ur', label: 'اردو (Urdu)', isUrdu: true },
  { id: 'roman', label: 'Roman Urdu' },
  { id: 'en', label: 'English' },
];

function statusColors(status: TajweedWordStatus) {
  if (status === 'correct') {
    return {
      chip: 'border-emerald-500/60 bg-emerald-500/15 text-foreground',
      badge: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
      card: 'border-emerald-500/40 bg-emerald-500/10',
      icon: 'ri-checkbox-circle-fill text-emerald-600 dark:text-emerald-400',
    };
  }
  if (status === 'incorrect') {
    return {
      chip: 'border-rose-500/70 bg-rose-500/15 text-foreground',
      badge: 'border-rose-500/40 bg-rose-500/12 text-rose-700 dark:text-rose-300',
      card: 'border-rose-500/45 bg-rose-500/10',
      icon: 'ri-close-circle-fill text-rose-600 dark:text-rose-400',
    };
  }
  if (status === 'needs_improvement') {
    return {
      chip: 'border-amber-500/70 bg-amber-500/15 text-foreground',
      badge: 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300',
      card: 'border-amber-500/45 bg-amber-500/10',
      icon: 'ri-error-warning-fill text-amber-600 dark:text-amber-400',
    };
  }
  if (status === 'possible_mistake') {
    return {
      chip: 'border-indigo-500/65 bg-indigo-500/12 text-foreground',
      badge: 'border-indigo-500/40 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
      card: 'border-indigo-500/40 bg-indigo-500/8',
      icon: 'ri-search-eye-line text-indigo-600 dark:text-indigo-400',
    };
  }
  return {
    chip: 'border-slate-400/60 bg-slate-500/15 text-foreground',
    badge: 'border-slate-400/45 bg-slate-500/12 text-slate-700 dark:text-slate-300',
    card: 'border-slate-400/45 bg-slate-500/10',
    icon: 'ri-question-fill text-slate-500 dark:text-slate-400',
  };
}

function TeacherFeedbackCard({
  item,
  assessLang,
  qariPlaying,
  canReplaySegment,
  onToggleQari,
  onReplaySegment,
}: {
  item: TajweedWordAssessment;
  assessLang: AssessmentLang;
  qariPlaying: boolean;
  canReplaySegment?: boolean;
  onToggleQari: () => void;
  onReplaySegment?: (startSec: number, endSec: number) => void;
}) {
  const styles = statusColors(item.status);
  const copy = getTajweedPanelCopy(assessLang);
  const rtl = isAssessmentRtl(assessLang);
  const tx = translateWordAssessment(item, assessLang);

  const hasClipTimestamp =
    canReplaySegment &&
    typeof item.startSec === 'number' &&
    typeof item.endSec === 'number' &&
    item.endSec > item.startSec;

  return (
    <li className={`min-w-0 break-words rounded-xl border p-3.5 ${styles.card}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
          <span className="font-arabic text-2xl leading-[1.9] text-foreground" dir="rtl">
            <QuranArabicText text={item.word} />
          </span>
          {item.affectedLetter && (
            <span
              className="font-arabic rounded-lg border border-border bg-card px-2 py-0.5 text-sm font-bold text-foreground"
              dir="rtl"
              title={copy.affectedLetterTitle}
            >
              {item.affectedLetter}
            </span>
          )}
          {item.heardWord && item.heardWord !== item.word && (
            <span className="text-[11px] text-muted-foreground" dir={rtl ? 'rtl' : 'ltr'}>
              ({copy.heardPrefix}
              <span className="font-arabic text-sm text-foreground" dir="rtl">
                {item.heardWord}
              </span>
              )
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-[11px] font-semibold">
          {item.timestampLabel && (
            <span className="tabular-nums text-muted-foreground" dir="ltr">
              {item.timestampLabel}
            </span>
          )}
          <span
            dir={rtl ? 'rtl' : 'ltr'}
            className={`inline-flex max-w-full items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${styles.badge}`}
          >
            <i className={styles.icon} />
            <span className="break-words">{tx.statusLabel}</span>
          </span>
          {tx.ruleName && (
            <span
              dir={rtl ? 'rtl' : 'ltr'}
              className="max-w-full break-words rounded-lg border border-border bg-card px-2 py-0.5 text-[10px] font-semibold text-foreground"
            >
              {tx.ruleName}
            </span>
          )}
        </div>
      </div>

      <dl
        dir={rtl ? 'rtl' : 'ltr'}
        className={`mt-2.5 space-y-1.5 text-xs leading-relaxed ${rtl ? 'font-urdu text-right' : 'text-left'}`}
      >
        {tx.mistake && (
          <div className="break-words">
            <dt className="inline font-bold text-foreground">
              {item.status === 'unable_to_assess'
                ? copy.whyInconclusivePrefix
                : item.status === 'possible_mistake'
                  ? copy.verifyCuePrefix
                  : copy.observedPrefix}
            </dt>
            <dd className="inline text-foreground/90">{tx.mistake}</dd>
          </div>
        )}

        {tx.correction && (
          <div className="break-words">
            <dt className="inline font-bold text-primary">{copy.correctPronunciationPrefix}</dt>
            <dd className="inline text-foreground/90">{tx.correction}</dd>
          </div>
        )}

        {tx.practiceGuidance && (
          <div className="break-words">
            <dt className="inline font-bold text-accent">{copy.practiceGuidancePrefix}</dt>
            <dd className="inline text-muted-foreground">{tx.practiceGuidance}</dd>
          </div>
        )}
      </dl>

      {item.status !== 'correct' && (
        <div className="mt-2.5 flex flex-wrap items-center justify-end gap-2 border-t border-border/50 pt-2">
          {hasClipTimestamp && onReplaySegment && (
            <button
              type="button"
              onClick={() => onReplaySegment(item.startSec!, item.endSec!)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <i className="ri-play-mini-fill text-primary" />
              <span>{copy.replayMyClip}</span>
              {item.timestampLabel ? (
                <span className="tabular-nums" dir="ltr">
                  ({item.timestampLabel})
                </span>
              ) : null}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleQari}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-btn border border-primary/30 bg-card px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            <i className={qariPlaying ? 'ri-stop-circle-line text-accent' : 'ri-volume-up-line'} />
            <span>{qariPlaying ? copy.stopReferenceQari : copy.listenVerifiedQari}</span>
          </button>
        </div>
      )}
    </li>
  );
}

export function TajweedResultsPanel({
  lang,
  words,
  studyRules,
  analysis,
  prevAnalysis,
  isAnalyzing,
  progressStage,
  progressPercent,
  canReplaySegment = false,
  qariPlaying,
  selectedReciter,
  onSelectReciter,
  onToggleQariReference,
  onReplaySegment,
  onRecordAnother,
}: TajweedResultsPanelProps) {
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [assessLang, setAssessLang] = useState<AssessmentLang>(lang);

  useEffect(() => {
    setAssessLang(lang);
  }, [lang]);

  const copy = getTajweedPanelCopy(assessLang);
  const rtl = isAssessmentRtl(assessLang);

  const assessedWords = analysis?.words ?? [];
  const correctWords = assessedWords.filter((w) => w.status === 'correct');
  const pronunciationMistakes = assessedWords.filter(
    (w) => w.status === 'incorrect' && w.issueType === 'pronunciation_makhraj'
  );
  const tajweedRuleViolations = assessedWords.filter(
    (w) =>
      w.status === 'incorrect' &&
      w.issueType !== 'pronunciation_makhraj' &&
      w.issueType !== 'audio_quality'
  );
  const needsImprovementWords = assessedWords.filter((w) => w.status === 'needs_improvement');
  const possibleMistakeWords = assessedWords.filter((w) => w.status === 'possible_mistake');
  const inconclusiveWords = assessedWords.filter(
    (w) => w.status === 'unable_to_assess' || (w.status === 'incorrect' && w.issueType === 'audio_quality')
  );

  const selectedWordDetail =
    selectedWordIdx !== null && assessedWords[selectedWordIdx]
      ? assessedWords[selectedWordIdx]
      : null;

  const selectedWordTx = selectedWordDetail
    ? translateWordAssessment(selectedWordDetail, assessLang)
    : null;

  const overviewTx = analysis
    ? translateAnalysisOverview(analysis, prevAnalysis, assessLang)
    : null;

  const ratioPercent =
    analysis &&
    typeof analysis.matchedWordsRatio === 'number' &&
    analysis.verseAlignment !== 'mismatch' &&
    analysis.verseAlignment !== 'unclear' &&
    analysis.audioQuality !== 'too_quiet' &&
    analysis.audioQuality !== 'unclear'
      ? Math.min(
          100,
          Math.max(
            0,
            analysis.matchedWordsRatio <= 1
              ? Math.round(analysis.matchedWordsRatio * 100)
              : Math.round(analysis.matchedWordsRatio)
          )
        )
      : null;

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2" dir={rtl ? 'rtl' : 'ltr'}>
        <h2
          className={`text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground ${
            rtl ? 'font-urdu tracking-normal' : ''
          }`}
        >
          {copy.sectionWordByWord}
        </h2>

        {analysis && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
              <i className="ri-checkbox-circle-fill text-emerald-500" />
              <span className="tabular-nums" dir="ltr">
                {analysis.correctCount}
              </span>{' '}
              {copy.countCorrect}
            </span>
            {analysis.needsImprovementCount > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                <i className="ri-error-warning-fill text-amber-500" />
                <span className="tabular-nums" dir="ltr">
                  {analysis.needsImprovementCount}
                </span>{' '}
                {copy.countTiming}
              </span>
            )}
            {analysis.incorrectCount > 0 && (
              <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                <i className="ri-close-circle-fill text-rose-500" />
                <span className="tabular-nums" dir="ltr">
                  {analysis.incorrectCount}
                </span>{' '}
                {copy.countMistakes}
              </span>
            )}
            {(analysis.possibleMistakeCount ?? 0) > 0 && (
              <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-300">
                <i className="ri-search-eye-line text-indigo-500" />
                <span className="tabular-nums" dir="ltr">
                  {analysis.possibleMistakeCount}
                </span>{' '}
                {copy.countVerify}
              </span>
            )}
            {analysis.unableToAssessCount > 0 && (
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <i className="ri-question-fill text-slate-500" />
                <span className="tabular-nums" dir="ltr">
                  {analysis.unableToAssessCount}
                </span>{' '}
                {copy.countInconclusive}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Interactive word-by-word Quran Arabic strip */}
      <div className="flex flex-wrap gap-2" dir="rtl">
        {words.map((word, idx) => {
          const assessment = assessedWords[idx];
          const isSelected = selectedWordIdx === idx;
          const styles = assessment ? statusColors(assessment.status) : null;
          const chipStyle = styles ? styles.chip : 'border-border bg-surface/60 text-foreground';

          return (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={!assessment}
              onClick={() => assessment && setSelectedWordIdx(isSelected ? null : idx)}
              className={`font-arabic inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xl leading-[2] transition-all ${chipStyle} ${
                assessment ? 'cursor-pointer hover:brightness-95' : 'cursor-default'
              } ${isSelected ? 'ring-2 ring-primary' : ''}`}
            >
              <QuranArabicText text={word} />
              {styles && <i className={`${styles.icon} text-xs`} aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* Built-in model progress indicator */}
      {isAnalyzing && (
        <div
          className="rounded-xl border border-primary/30 bg-primary/8 p-4 text-center"
          dir={rtl ? 'rtl' : 'ltr'}
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
            <i className="ri-loader-4-line animate-spin text-xl" />
          </div>
          <p className={`mt-2 text-xs font-bold text-foreground ${rtl ? 'font-urdu' : ''}`}>
            {translateProgressHeading(progressStage, progressPercent, assessLang)}
          </p>
          {progressStage === 'loading_model' && typeof progressPercent === 'number' && progressPercent > 0 && (
            <div className="mx-auto mt-2.5 h-1.5 w-48 max-w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-primary transition-all duration-200"
                style={{ width: `${Math.min(100, progressPercent)}%` }}
              />
            </div>
          )}
          <p className={`mt-1.5 text-[11px] text-muted-foreground ${rtl ? 'font-urdu' : ''}`}>
            {progressStage === 'loading_model' ? copy.loadingModelNote : copy.analyzingNote}
          </p>
        </div>
      )}

      {/* Selected word quick inspector */}
      {!isAnalyzing && selectedWordDetail && selectedWordTx && (
        <div
          className={`min-w-0 break-words rounded-xl border p-3.5 ${
            statusColors(selectedWordDetail.status).card
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-arabic text-2xl text-foreground" dir="rtl">
              {formatQuranArabicDisplay(selectedWordDetail.word)}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {selectedWordDetail.timestampLabel && (
                <span className="text-[11px] font-semibold tabular-nums text-muted-foreground" dir="ltr">
                  {selectedWordDetail.timestampLabel}
                </span>
              )}
              <span
                dir={rtl ? 'rtl' : 'ltr'}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${
                  statusColors(selectedWordDetail.status).badge
                }`}
              >
                <i className={statusColors(selectedWordDetail.status).icon} />
                {translateWordStatus(selectedWordDetail.status, assessLang)}
              </span>
            </div>
          </div>
          <p
            dir={rtl ? 'rtl' : 'ltr'}
            className={`mt-1.5 break-words text-xs leading-relaxed text-foreground ${
              rtl ? 'font-urdu text-right' : 'text-left'
            }`}
          >
            {selectedWordDetail.status === 'correct'
              ? copy.correctWordMsg
              : selectedWordTx.mistake || selectedWordTx.correction || copy.seeBelowMsg}
          </p>
          {selectedWordTx.correction && (
            <p
              dir={rtl ? 'rtl' : 'ltr'}
              className={`mt-1 break-words text-xs leading-relaxed text-primary ${
                rtl ? 'font-urdu text-right' : 'text-left'
              }`}
            >
              <span className="font-bold">{copy.correctionPrefix}</span>
              {selectedWordTx.correction}
            </p>
          )}
          {canReplaySegment &&
            onReplaySegment &&
            typeof selectedWordDetail.startSec === 'number' &&
            typeof selectedWordDetail.endSec === 'number' &&
            selectedWordDetail.endSec > selectedWordDetail.startSec && (
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onReplaySegment(selectedWordDetail.startSec!, selectedWordDetail.endSec!)
                  }
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40 hover:text-primary"
                >
                  <i className="ri-play-mini-fill text-primary" />
                  {copy.playWordSegment}
                </button>
              </div>
            )}
        </div>
      )}

      {/* Full Results Sections */}
      {!isAnalyzing && analysis && overviewTx ? (
        <div className="min-w-0 space-y-4">
          {/* Audio quality / mismatch alert if applicable */}
          {(analysis.verseAlignment === 'mismatch' ||
            analysis.verseAlignment === 'unclear' ||
            analysis.audioQuality === 'too_quiet' ||
            analysis.audioQuality === 'unclear') && (
            <div
              dir={rtl ? 'rtl' : 'ltr'}
              className={`min-w-0 break-words rounded-xl border border-amber-500/50 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-foreground ${
                rtl ? 'font-urdu text-right' : 'text-left'
              }`}
            >
              <p className="font-bold text-amber-700 dark:text-amber-300">
                <i className="ri-alert-line mr-1 rtl:ml-1 rtl:mr-0" />
                {analysis.verseAlignment === 'mismatch'
                  ? copy.alertMismatchTitle
                  : copy.alertUnclearTitle}
              </p>
              {overviewTx.summaryNote && (
                <p className="mt-1 text-[11px] text-muted-foreground">{overviewTx.summaryNote}</p>
              )}
            </div>
          )}

          {/* Compact 3-Language Assessment Selector above Overall Assessment */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-surface/75 px-3 py-2">
            <span
              dir={rtl ? 'rtl' : 'ltr'}
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground ${
                rtl ? 'font-urdu' : ''
              }`}
            >
              <i className="ri-translate-2 text-sm text-primary" />
              {copy.switcherLabel}
            </span>
            <div
              role="group"
              aria-label={copy.switcherLabel}
              className="flex flex-wrap items-center gap-1"
            >
              {ASSESSMENT_LANG_OPTIONS.map((opt) => {
                const active = assessLang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAssessLang(opt.id)}
                    className={`min-h-[36px] cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      opt.isUrdu ? 'font-urdu' : ''
                    } ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/45 hover:text-foreground'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1. Overall Assessment + Pronunciation/Makharij/Tajweed breakdown */}
          <section
            dir={rtl ? 'rtl' : 'ltr'}
            className="min-w-0 break-words rounded-xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-card p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className={`text-xs font-bold uppercase tracking-[0.12em] text-primary ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                {copy.overallAssessmentHeading}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                <span>{translateAlignment(analysis.verseAlignment, assessLang)}</span>
                <span aria-hidden="true">·</span>
                <span>{translateAudioQuality(analysis.audioQuality, assessLang)}</span>
                {translateRecitationStyle(analysis.recitationStyleDetected, assessLang) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{translateRecitationStyle(analysis.recitationStyleDetected, assessLang)}</span>
                  </>
                )}
              </div>
            </div>

            <p
              className={`mt-2 break-words text-xs leading-relaxed text-foreground ${
                rtl ? 'font-urdu text-right text-sm' : 'text-left'
              }`}
            >
              {overviewTx.overallAssessment}
            </p>
            {overviewTx.summaryNote && (
              <p
                className={`mt-1.5 break-words text-[11px] leading-relaxed text-muted-foreground ${
                  rtl ? 'font-urdu text-right' : 'text-left'
                }`}
              >
                {overviewTx.summaryNote}
              </p>
            )}

            {/* Structured Pronunciation / Makharij / Tajweed Diagnostic Summaries */}
            {(overviewTx.pronunciationSummary ||
              overviewTx.makharijSummary ||
              overviewTx.tajweedSummary) && (
              <div className="mt-3 grid gap-2 border-t border-border/60 pt-3 sm:grid-cols-3">
                <div className="min-w-0 rounded-lg border border-border/60 bg-card/80 p-2.5">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider text-muted-foreground ${
                      rtl ? 'font-urdu tracking-normal text-xs' : ''
                    }`}
                  >
                    {copy.pronunciationHeading}
                  </p>
                  <p
                    className={`mt-1 break-words text-[11px] leading-relaxed text-foreground ${
                      rtl ? 'font-urdu text-right' : 'text-left'
                    }`}
                  >
                    {overviewTx.pronunciationSummary}
                  </p>
                </div>
                <div className="min-w-0 rounded-lg border border-border/60 bg-card/80 p-2.5">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider text-muted-foreground ${
                      rtl ? 'font-urdu tracking-normal text-xs' : ''
                    }`}
                  >
                    {copy.makharijHeading}
                  </p>
                  <p
                    className={`mt-1 break-words text-[11px] leading-relaxed text-foreground ${
                      rtl ? 'font-urdu text-right' : 'text-left'
                    }`}
                  >
                    {overviewTx.makharijSummary}
                  </p>
                </div>
                <div className="min-w-0 rounded-lg border border-border/60 bg-card/80 p-2.5">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider text-muted-foreground ${
                      rtl ? 'font-urdu tracking-normal text-xs' : ''
                    }`}
                  >
                    {copy.tajweedRulesHeading}
                  </p>
                  <p
                    className={`mt-1 break-words text-[11px] leading-relaxed text-foreground ${
                      rtl ? 'font-urdu text-right' : 'text-left'
                    }`}
                  >
                    {overviewTx.tajweedSummary}
                  </p>
                </div>
              </div>
            )}

            {analysis.transcribedArabicHeard && (
              <div className="mt-3 rounded-lg border border-border/70 bg-surface/75 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider text-muted-foreground ${
                      rtl ? 'font-urdu tracking-normal' : ''
                    }`}
                  >
                    {copy.passageHeardHeading}
                  </p>
                  {ratioPercent !== null && (
                    <span className="text-[10px] font-semibold tabular-nums text-primary" dir="ltr">
                      {copy.wordAlignmentLabel}: {ratioPercent}%
                    </span>
                  )}
                </div>
                <p className="font-arabic mt-1 break-words text-base leading-relaxed text-foreground" dir="rtl">
                  {analysis.transcribedArabicHeard}
                </p>
              </div>
            )}

            {prevAnalysis && overviewTx.comparisonText && (
              <div className="mt-3 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                <span className={`font-semibold text-primary ${rtl ? 'font-urdu' : ''}`}>
                  {copy.comparedPreviousPrefix}
                </span>
                <span className={rtl ? 'font-urdu' : ''}>{overviewTx.comparisonText}</span>
              </div>
            )}

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2 text-[10px] text-muted-foreground">
              <span>{translateEngineMode(analysis.engineMode, assessLang)}</span>
              {typeof analysis.inferenceDurationMs === 'number' && analysis.inferenceDurationMs > 0 && (
                <span className="tabular-nums" dir="ltr">
                  {(analysis.inferenceDurationMs / 1000).toFixed(1)}s
                </span>
              )}
            </div>
          </section>

          {/* 2. Pronunciation Mistakes (Red) */}
          {pronunciationMistakes.length > 0 && (
            <section>
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-rose-600 dark:text-rose-400 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-close-circle-fill" />
                <span>
                  {copy.pronunciationMistakesHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({pronunciationMistakes.length})
                  </span>
                </span>
              </h3>
              <ul className="space-y-2.5">
                {pronunciationMistakes.map((item) => (
                  <TeacherFeedbackCard
                    key={`pron-${item.index}`}
                    item={item}
                    assessLang={assessLang}
                    qariPlaying={qariPlaying}
                    canReplaySegment={canReplaySegment}
                    onReplaySegment={onReplaySegment}
                    onToggleQari={() => onToggleQariReference()}
                  />
                ))}
              </ul>
            </section>
          )}

          {/* 3. Tajweed Rule Violations (Red) */}
          {tajweedRuleViolations.length > 0 && (
            <section>
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-rose-600 dark:text-rose-400 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-book-mark-line" />
                <span>
                  {copy.tajweedViolationsHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({tajweedRuleViolations.length})
                  </span>
                </span>
              </h3>
              <ul className="space-y-2.5">
                {tajweedRuleViolations.map((item) => (
                  <TeacherFeedbackCard
                    key={`rule-${item.index}`}
                    item={item}
                    assessLang={assessLang}
                    qariPlaying={qariPlaying}
                    canReplaySegment={canReplaySegment}
                    onReplaySegment={onReplaySegment}
                    onToggleQari={() => onToggleQariReference()}
                  />
                ))}
              </ul>
            </section>
          )}

          {/* 4. Areas Requiring Improvement (Amber) */}
          {needsImprovementWords.length > 0 && (
            <section>
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-amber-600 dark:text-amber-400 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-error-warning-fill" />
                <span>
                  {copy.timingRefinementsHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({needsImprovementWords.length})
                  </span>
                </span>
              </h3>
              <ul className="space-y-2.5">
                {needsImprovementWords.map((item) => (
                  <TeacherFeedbackCard
                    key={`imp-${item.index}`}
                    item={item}
                    assessLang={assessLang}
                    qariPlaying={qariPlaying}
                    canReplaySegment={canReplaySegment}
                    onReplaySegment={onReplaySegment}
                    onToggleQari={() => onToggleQariReference()}
                  />
                ))}
              </ul>
            </section>
          )}

          {/* 5. Possible Mistakes Requiring Verification (Indigo) */}
          {possibleMistakeWords.length > 0 && (
            <section>
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-indigo-600 dark:text-indigo-400 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-search-eye-line" />
                <span>
                  {copy.possibleMistakesHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({possibleMistakeWords.length})
                  </span>
                </span>
              </h3>
              <ul className="space-y-2.5">
                {possibleMistakeWords.map((item) => (
                  <TeacherFeedbackCard
                    key={`pos-${item.index}`}
                    item={item}
                    assessLang={assessLang}
                    qariPlaying={qariPlaying}
                    canReplaySegment={canReplaySegment}
                    onReplaySegment={onReplaySegment}
                    onToggleQari={() => onToggleQariReference()}
                  />
                ))}
              </ul>
            </section>
          )}

          {/* 6. Correctly Recited Words (Green) */}
          {correctWords.length > 0 && (
            <section className="rounded-xl border border-emerald-500/35 bg-emerald-500/8 p-3.5">
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-checkbox-circle-fill" />
                <span>
                  {copy.correctWordsHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({correctWords.length})
                  </span>
                </span>
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5" dir="rtl">
                {correctWords.map((item) => (
                  <span
                    key={`ok-${item.index}`}
                    className="font-arabic inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-card/85 px-2.5 py-1 text-lg text-foreground"
                  >
                    <QuranArabicText text={item.word} />
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* 7. Inconclusive / Unable to Assess (Grey) */}
          {inconclusiveWords.length > 0 && (
            <section className="rounded-xl border border-slate-400/45 bg-slate-500/10 p-3.5">
              <h3
                dir={rtl ? 'rtl' : 'ltr'}
                className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-300 ${
                  rtl ? 'font-urdu tracking-normal text-sm' : ''
                }`}
              >
                <i className="ri-question-fill" />
                <span>
                  {copy.inconclusiveHeading}{' '}
                  <span className="tabular-nums" dir="ltr">
                    ({inconclusiveWords.length})
                  </span>
                </span>
              </h3>
              <p
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mt-1 break-words text-[11px] leading-relaxed text-muted-foreground ${
                  rtl ? 'font-urdu text-right' : 'text-left'
                }`}
              >
                {copy.inconclusiveDesc}
              </p>
              <ul className="mt-2.5 space-y-2">
                {inconclusiveWords.map((item) => (
                  <TeacherFeedbackCard
                    key={`inc-${item.index}`}
                    item={item}
                    assessLang={assessLang}
                    qariPlaying={qariPlaying}
                    canReplaySegment={canReplaySegment}
                    onReplaySegment={onReplaySegment}
                    onToggleQari={() => onToggleQariReference()}
                  />
                ))}
              </ul>
            </section>
          )}

          {/* 8. Recommended Practice & Verified Reference Reciter Comparison */}
          <section className="min-w-0 rounded-xl border border-primary/25 bg-surface/80 p-4">
            <h3
              dir={rtl ? 'rtl' : 'ltr'}
              className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary ${
                rtl ? 'font-urdu tracking-normal text-sm' : ''
              }`}
            >
              <i className="ri-compass-discover-line" />
              {copy.recommendedPracticeHeading}
            </h3>

            {overviewTx.recommendedPractice.length > 0 && (
              <ul
                dir={rtl ? 'rtl' : 'ltr'}
                className={`mt-2.5 space-y-1.5 text-xs leading-relaxed text-foreground ${
                  rtl ? 'font-urdu text-right' : 'text-left'
                }`}
              >
                {overviewTx.recommendedPractice.map((step, i) => (
                  <li key={i} className="flex min-w-0 items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold tabular-nums text-primary">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 break-words">{step}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
              <div className="flex min-w-0 max-w-full flex-1 items-center gap-2 sm:flex-none">
                <span
                  className={`shrink-0 text-[11px] font-semibold text-muted-foreground ${
                    rtl ? 'font-urdu' : ''
                  }`}
                >
                  {copy.verifiedQariLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-btn border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-foreground">
                  <i className="ri-volume-up-line text-primary" />
                  {assessLang === 'ur' ? RECITERS[0]?.nameUr : RECITERS[0]?.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleQariReference(selectedReciter)}
                className="noor-btn-primary min-h-[40px] !px-3.5 !py-2 !text-xs"
              >
                <i className={qariPlaying ? 'ri-stop-circle-line' : 'ri-play-circle-line'} />
                {qariPlaying ? copy.stopReferenceBtn : copy.playVerifiedBtn}
              </button>
            </div>
          </section>

          <button
            type="button"
            onClick={onRecordAnother}
            className="noor-btn-ghost min-h-[44px] w-full !text-xs"
          >
            <i className="ri-mic-2-line" />
            {copy.recordNewAttemptBtn}
          </button>
        </div>
      ) : (
        !isAnalyzing && (
          <div className="mt-4 space-y-2" dir={rtl ? 'rtl' : 'ltr'}>
            <p
              className={`text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground ${
                rtl ? 'font-urdu tracking-normal text-xs' : ''
              }`}
            >
              {copy.studyRulesHeading}
            </p>
            {studyRules.length === 0 ? (
              <p className={`text-xs text-muted-foreground ${rtl ? 'font-urdu' : ''}`}>
                {copy.studyRulesFallback}
              </p>
            ) : (
              studyRules.slice(0, 6).map((item) => {
                const ruleTx = translateStudyRule(item, assessLang);
                return (
                  <div
                    key={`${item.rule}-${item.word}`}
                    className="noor-inset flex min-w-0 items-start gap-2.5 p-2.5"
                  >
                    <i className="ri-book-open-line mt-0.5 shrink-0 text-sm text-primary" />
                    <div className="min-w-0 flex-1 text-xs leading-relaxed text-muted-foreground">
                      <p className="flex flex-wrap items-center justify-between gap-1 font-semibold text-foreground">
                        <span className={`min-w-0 break-words ${rtl ? 'font-urdu' : ''}`}>
                          {ruleTx.rule}
                        </span>
                        <span className="font-arabic text-base" dir="rtl">
                          <QuranArabicText text={item.word} />
                        </span>
                      </p>
                      <p className={`mt-0.5 break-words text-[11px] ${rtl ? 'font-urdu' : ''}`}>
                        {ruleTx.tip}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )
      )}

      <p
        dir={rtl ? 'rtl' : 'ltr'}
        className={`mt-3 break-words text-[10px] leading-relaxed text-muted-foreground ${
          rtl ? 'font-urdu text-right text-[11px]' : 'text-left'
        }`}
      >
        {copy.footerDisclaimer}
      </p>
    </div>
  );
}
