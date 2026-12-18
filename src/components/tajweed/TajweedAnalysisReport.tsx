import { useEffect, useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import {
  fetchQariVerseWords,
  type QariVerseWord,
  type TajweedAnalysisResult,
  type TajweedWordAssessment,
  type TajweedWordStatus,
} from '@/src/lib/tajweedEngine';
import type { SavedTajweedRecording } from '@/src/lib/tajweedStorage';
import { TajweedAudioControls } from './TajweedAudioControls';

interface TajweedAnalysisReportProps {
  recording: SavedTajweedRecording;
  analysis: TajweedAnalysisResult;
  prevAnalysis?: TajweedAnalysisResult;
  uiLang?: TajweedLearningLanguage;
  onPracticeAgain: (surahId: number, ayahNum: number) => void;
}

const isMistakeStatus = (s: TajweedWordStatus) =>
  s === 'incorrect' || s === 'needs_improvement';

const isUncertainStatus = (s: TajweedWordStatus) =>
  s === 'possible_mistake' || s === 'unable_to_assess';

export function TajweedAnalysisReport({
  recording,
  analysis,
  prevAnalysis,
  uiLang,
  onPracticeAgain,
}: TajweedAnalysisReportProps) {
  const { lang: appLang } = useApp();
  const activeLang: TajweedLearningLanguage =
    uiLang ?? (appLang === 'ur' ? 'ur' : 'en');
  const isRtl = activeLang === 'ur' || activeLang === 'ar';

  const [qariWords, setQariWords] = useState<QariVerseWord[]>([]);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(() => {
    const firstErr = analysis.words.findIndex((w) => isMistakeStatus(w.status));
    return firstErr >= 0 ? firstErr : analysis.words.length > 0 ? 0 : null;
  });

  useEffect(() => {
    let active = true;
    if (!recording.surahId || recording.surahId <= 0) {
      setQariWords([]);
      return;
    }
    fetchQariVerseWords(recording.surahId, recording.ayahNumber).then((words) => {
      if (active) setQariWords(words);
    });
    return () => {
      active = false;
    };
  }, [recording.surahId, recording.ayahNumber]);

  const errorWords = useMemo(
    () => analysis.words.filter((w) => isMistakeStatus(w.status)),
    [analysis.words]
  );
  const uncertainWords = useMemo(
    () => analysis.words.filter((w) => isUncertainStatus(w.status)),
    [analysis.words]
  );

  const errorCount = (analysis.incorrectCount || 0) + (analysis.needsImprovementCount || 0);
  const uncertainCount =
    (analysis.possibleMistakeCount || 0) + (analysis.unableToAssessCount || 0);
  const prevErrorCount = prevAnalysis
    ? (prevAnalysis.incorrectCount || 0) + (prevAnalysis.needsImprovementCount || 0)
    : 0;

  const selectedWordDetail: TajweedWordAssessment | null =
    selectedWordIdx !== null && analysis.words[selectedWordIdx]
      ? analysis.words[selectedWordIdx]
      : null;

  const matchedWordAudioUrl =
    selectedWordIdx !== null ? qariWords[selectedWordIdx]?.audioUrl ?? null : null;

  return (
    <div className="noor-card space-y-4 p-3.5 sm:p-5" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {pickT(
              activeLang,
              'Word-by-Word Tajweed Assessment',
              'تلاوت کا تجزیہ (لفظ بہ لفظ)',
              'تقييم التلاوة كلمةً بكلمة'
            )}
          </p>
          <p className="text-xs text-muted-foreground">
            {recording.title}
            {recording.surahId > 0
              ? ` · ${recording.surahName} ${recording.surahId}:${recording.ayahNumber}`
              : recording.lessonTitle
                ? ` · ${recording.lessonTitle}`
                : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tabular-nums">
          <span className="inline-flex items-center gap-1 rounded-btn border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
            <i className="ri-checkbox-circle-line" />
            {analysis.correctCount} {pickT(activeLang, 'Correct', 'درست', 'صحيح')}
          </span>
          <span className="inline-flex items-center gap-1 rounded-btn border border-rose-500/40 bg-rose-500/10 px-2 py-0.5 text-rose-700 dark:text-rose-300">
            <i className="ri-close-circle-line" />
            {errorCount} {pickT(activeLang, 'Mistake', 'غلطی', 'خطأ')}
          </span>
          {uncertainCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-btn border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-amber-700 dark:text-amber-300">
              <i className="ri-question-line" />
              {uncertainCount} {pickT(activeLang, 'Uncertain', 'غیر واضح', 'غير مؤكد')}
            </span>
          )}
        </div>
      </div>

      {/* Needs Teacher Review Notice */}
      {analysis.needsTeacherReview && (
        <div className="rounded-xl border border-amber-500/60 bg-amber-500/15 p-3 text-xs leading-relaxed text-foreground">
          <p className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-300">
            <i className="ri-user-voice-line" />
            {pickT(
              activeLang,
              'Needs Teacher Review',
              'استاد کی رہنمائی / نظرثانی درکار ہے',
              'يحتاج مراجعة معلم متقن'
            )}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {pickT(
              activeLang,
              'Part of this clip had low certainty, background noise, or partial alignment. Please listen back, re-record in a quiet spot, or share this audio with a qualified Tajweed teacher.',
              'اس ریکارڈنگ کے کچھ حصے میں شور، کم آواز یا غیر یقینی صورتحال تھی۔ پرسکون ماحول میں دوبارہ ریکارڈ کریں یا مستند قاری/استاد کو سنائیں۔',
              'بعض مقاطع هذا التسجيل لم تُحسم بيقين بسبب الضجيج أو انخفاض الصوت أو عدم التطابق التام. أعد التسجيل في مكان هادئ أو اعرضه على معلم.'
            )}
          </p>
        </div>
      )}

      {/* Alignment / Audio Quality Honest Notice */}
      {(analysis.verseAlignment === 'mismatch' ||
        analysis.verseAlignment === 'partial' ||
        analysis.audioQuality === 'too_quiet' ||
        analysis.audioQuality === 'unclear') && (
        <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 text-xs leading-relaxed text-foreground">
          <p className="font-bold text-amber-700 dark:text-amber-300">
            <i className="ri-alert-line mr-1" />
            {analysis.verseAlignment === 'mismatch'
              ? pickT(
                  activeLang,
                  'Recitation did not match the selected verse',
                  'تلاوت منتخب آیت سے مطابقت نہیں رکھتی',
                  'التلاوة المسجلة لا تطابق الآية المختارة'
                )
              : analysis.verseAlignment === 'partial'
                ? pickT(
                    activeLang,
                    'Partial recitation detected — some words skipped or incomplete',
                    'آیت کا کچھ حصہ رہ گیا یا ترتیب بدلی',
                    'تلاوة غير مكتملة أو هناك كلمات ناقصة'
                  )
                : pickT(
                    activeLang,
                    'Audio clarity limited evaluation — please re-record in a quieter spot',
                    'آڈیو واضح نہیں تھی — پرسکون جگہ پر دوبارہ ریکارڈ کریں',
                    'جودة الصوت منخفضة — يُرجى إعادة التسجيل في مكان أهدأ'
                  )}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {pickT(
              activeLang,
              analysis.summaryNote,
              analysis.summaryNoteUr,
              analysis.summaryNote
            )}
          </p>
        </div>
      )}

      {/* Overall Summary & Attempt Comparison */}
      <div className="noor-inset p-3.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-foreground">
            {pickT(activeLang, 'Overall Assessment', 'مجموعی جائزہ', 'التقييم العام')}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {pickT(activeLang, 'Alignment', 'مطابقت', 'المطابقة')}: {analysis.verseAlignment} ·{' '}
            {pickT(activeLang, 'Audio', 'آواز', 'الصوت')}: {analysis.audioQuality}
          </span>
        </div>
        <p className="mt-1.5 leading-relaxed text-foreground">
          {pickT(
            activeLang,
            analysis.overallAssessment,
            analysis.overallAssessmentUr,
            analysis.overallAssessment
          )}
        </p>
        {analysis.summaryNote && (
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            {pickT(
              activeLang,
              analysis.summaryNote,
              analysis.summaryNoteUr,
              analysis.summaryNote
            )}
          </p>
        )}
        {prevAnalysis && (
          <div className="mt-2.5 border-t border-border/70 pt-2 text-[11px] text-muted-foreground tabular-nums">
            <span className="font-semibold text-primary">
              {pickT(activeLang, 'Previous attempt delta: ', 'پچھلی کوشش سے موازنہ: ', 'المقارنة بالمحاولة السابقة: ')}
            </span>
            {pickT(
              activeLang,
              `Correct ${prevAnalysis.correctCount} → ${analysis.correctCount} · Mistakes ${prevErrorCount} → ${errorCount}`,
              `درست ${prevAnalysis.correctCount} ← ${analysis.correctCount} · غلطیاں ${prevErrorCount} ← ${errorCount}`,
              `الصحيح ${prevAnalysis.correctCount} ← ${analysis.correctCount} · الأخطاء ${prevErrorCount} ← ${errorCount}`
            )}
          </div>
        )}
      </div>

      {/* Clickable Word-by-Word Evaluation Grid */}
      <div>
        <p className="mb-2 text-[11px] font-semibold text-muted-foreground">
          {pickT(
            activeLang,
            'Tap any word below to inspect its letter, rule, mistake vs. correct sound & Qari audio:',
            'کسی بھی لفظ پر ٹیپ کریں تاکہ حرف، قاعدہ، آپ کی آواز، درست تلفظ اور قاری آڈیو دیکھیں:',
            'اضغط على أي كلمة لعرض الحرف، الحكم، النطق الصحيح، وتلاوة القارئ:'
          )}
        </p>
        <div className="flex flex-wrap gap-1.5" dir="rtl">
          {analysis.words.map((item, idx) => {
            const isSelected = selectedWordIdx === idx;
            const isErr = isMistakeStatus(item.status);
            const style =
              item.status === 'correct'
                ? 'border-emerald-500/60 bg-emerald-500/15 text-foreground'
                : isErr
                  ? 'border-rose-500/70 bg-rose-500/15 text-foreground'
                  : 'border-amber-500/60 bg-amber-500/15 text-foreground';
            const badgeIcon =
              item.status === 'correct'
                ? 'ri-check-line text-emerald-600 dark:text-emerald-400'
                : isErr
                  ? 'ri-close-line text-rose-600 dark:text-rose-400'
                  : 'ri-question-mark text-amber-600 dark:text-amber-400';

            return (
              <button
                key={`${item.word}-${idx}`}
                type="button"
                onClick={() => setSelectedWordIdx(idx)}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 transition-all hover:brightness-95 ${style} ${
                  isSelected ? 'ring-2 ring-primary' : ''
                }`}
              >
                <span className="font-arabic text-lg leading-[1.9]">
                  {formatQuranArabicDisplay(item.word)}
                </span>
                <i className={`${badgeIcon} text-xs`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Selected Word Inspector */}
      {selectedWordDetail && (
        <div className="rounded-xl border border-primary/50 bg-primary/5 p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-arabic text-2xl text-foreground" dir="rtl">
                {formatQuranArabicDisplay(selectedWordDetail.word)}
              </span>
              {selectedWordDetail.affectedLetter && (
                <span className="rounded-btn border border-border bg-card px-2 py-0.5 text-[11px] font-bold text-foreground">
                  {pickT(activeLang, 'Letter: ', 'حرف: ', 'الحرف: ')}
                  <span className="font-arabic text-sm">{selectedWordDetail.affectedLetter}</span>
                </span>
              )}
              {selectedWordDetail.timestampLabel && (
                <span className="inline-flex items-center gap-1 rounded-btn border border-primary/30 bg-card px-2 py-0.5 text-[10px] font-semibold text-primary tabular-nums">
                  <i className="ri-time-line" />
                  {selectedWordDetail.timestampLabel}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
              {selectedWordDetail.status === 'correct'
                ? pickT(activeLang, 'Correct', 'درست', 'صحيح')
                : isMistakeStatus(selectedWordDetail.status)
                  ? pickT(activeLang, 'Mistake', 'غلطی / تصحیح طلب', 'خطأ يحتاج تصحيح')
                  : pickT(activeLang, 'Uncertain / Review', 'غیر واضح / توجہ طلب', 'غير مؤكد')}{' '}
              {typeof selectedWordDetail.confidence === 'number'
                ? `· ${selectedWordDetail.confidence}%`
                : ''}
            </span>
          </div>

          <div className="mt-2.5 space-y-2 leading-relaxed">
            <p className="text-foreground">
              <span className="font-semibold text-primary">
                {pickT(activeLang, 'Tajweed Rule: ', 'قاعدہِ تجوید: ', 'الحكم التجويدي: ')}
              </span>
              {pickT(
                activeLang,
                selectedWordDetail.ruleName || selectedWordDetail.ruleCategory || 'Makharij & Sifaat',
                selectedWordDetail.ruleNameUr ||
                  selectedWordDetail.ruleName ||
                  selectedWordDetail.ruleCategory ||
                  'مخارج و صفات',
                selectedWordDetail.ruleName || 'المخارج والصفات'
              )}
            </p>

            <p className="text-foreground">
              <span className="font-semibold">
                {pickT(
                  activeLang,
                  'What Your Audio Sounded Like: ',
                  'آپ کی تلاوت کی کیفیت: ',
                  'ما سُمع في تلاوتك: '
                )}
              </span>
              {pickT(
                activeLang,
                selectedWordDetail.mistake ||
                  (selectedWordDetail.status === 'correct'
                    ? 'Pronunciation and applicable Tajweed rules sounded accurate.'
                    : isMistakeStatus(selectedWordDetail.status)
                      ? 'Articulation or rule timing slipped in the audio.'
                      : 'Audio clarity prevented high-confidence judgment on this word.'),
                selectedWordDetail.mistakeUr ||
                  selectedWordDetail.mistake ||
                  (selectedWordDetail.status === 'correct'
                    ? 'اس کلمے کا تلفظ اور تجوید درست سنی گئی۔'
                    : isMistakeStatus(selectedWordDetail.status)
                      ? 'اس کلمے میں مخرج یا قاعدہِ تجوید واضح ادا نہیں ہوا۔'
                      : 'آڈیو شور یا کم آواز کی وجہ سے یقینی فیصلہ نہیں ہو سکا۔'),
                selectedWordDetail.mistake
              )}
            </p>

            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">
                {pickT(activeLang, 'How to Improve: ', 'اصلاح کا طریقہ: ', 'كيفية التصحيح: ')}
              </span>
              {pickT(
                activeLang,
                selectedWordDetail.correction ||
                  selectedWordDetail.practiceGuidance ||
                  'Listen to the verified Qari audio below and match letter placement and vowel duration.',
                selectedWordDetail.correctionUr ||
                  selectedWordDetail.correction ||
                  selectedWordDetail.practiceGuidanceUr ||
                  'حوالہ قاری کی تلاوت سن کر مخرج اور حرکات کی مقدار کے مطابق دوبارہ ادا کریں۔',
                selectedWordDetail.correction
              )}
            </p>
          </div>

          <div className="mt-3 space-y-2">
            {matchedWordAudioUrl ? (
              <TajweedAudioControls
                mode="qari-word"
                wordAudioUrl={matchedWordAudioUrl}
                surahId={recording.surahId}
                ayahNum={recording.ayahNumber}
                uiLang={activeLang}
                label={pickT(
                  activeLang,
                  `Qari Word Audio (${selectedWordDetail.word})`,
                  `قاری کا لفظی تلفظ (${selectedWordDetail.word})`,
                  `نطق القارئ للكلمة (${selectedWordDetail.word})`
                )}
                compact
              />
            ) : (
              <TajweedAudioControls
                mode="tts"
                ttsText={selectedWordDetail.word}
                defaultSpeed={0.75}
                uiLang={activeLang}
                label={pickT(
                  activeLang,
                  `Listen Reference Pronunciation (${selectedWordDetail.word})`,
                  `درست تلفظ سنیں (${selectedWordDetail.word})`,
                  `استمع للنطق الصحيح (${selectedWordDetail.word})`
                )}
                compact
              />
            )}
            <div className="flex flex-wrap items-center gap-2">
              {recording.surahId > 0 && (
                <div className="w-full min-w-0 sm:w-auto sm:flex-1 sm:min-w-[220px]">
                  <TajweedAudioControls
                    mode="qari"
                    surahId={recording.surahId}
                    ayahNum={recording.ayahNumber}
                    uiLang={activeLang}
                    label={pickT(
                      activeLang,
                      `Full Ayah Qari (${recording.surahName} ${recording.surahId}:${recording.ayahNumber})`,
                      `مکمل آیت قاری آڈیو (${recording.surahName} ${recording.ayahNumber})`,
                      `القارئ للآية كاملة (${recording.surahId}:${recording.ayahNumber})`
                    )}
                    compact
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => onPracticeAgain(recording.surahId, recording.ayahNumber)}
                className="noor-btn-primary min-h-[38px] w-full !px-3.5 !py-2 !text-xs sm:w-auto"
              >
                <i className="ri-mic-2-line" />
                {pickT(activeLang, 'Practice Again', 'دوبارہ مشق کریں', 'أعد التدريب')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full List of Mistake & Uncertain Notes */}
      {(errorWords.length > 0 || uncertainWords.length > 0) && (
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {pickT(activeLang, 'Detailed Correction Summary', 'تفصیلی نکات', 'ملخص الملاحظات')}
          </p>
          {[...errorWords, ...uncertainWords].map((item) => {
            const isErr = isMistakeStatus(item.status);
            return (
              <div
                key={`${item.index}-${item.word}`}
                className={`rounded-xl border p-3 text-xs ${
                  isErr
                    ? 'border-rose-500/40 bg-rose-500/10'
                    : 'border-amber-500/40 bg-amber-500/10'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-arabic text-lg text-foreground" dir="rtl">
                      {formatQuranArabicDisplay(item.word)}
                    </span>
                    {item.timestampLabel && (
                      <span className="inline-flex items-center gap-1 rounded-btn border border-border bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground tabular-nums">
                        <i className="ri-time-line" />
                        {item.timestampLabel}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      isErr
                        ? 'text-rose-700 dark:text-rose-300'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {item.affectedLetter ? `${item.affectedLetter} · ` : ''}
                    {pickT(
                      activeLang,
                      item.ruleName || item.ruleCategory || (isErr ? 'Tajweed' : 'Needs Review'),
                      item.ruleNameUr || item.ruleName || item.ruleCategory || (isErr ? 'تجوید' : 'نظرثانی'),
                      item.ruleName || (isErr ? 'تجويد' : 'مراجعة')
                    )}
                  </span>
                </div>
                {(item.mistake || item.mistakeUr) && (
                  <p className="mt-1 text-[11px] text-foreground">
                    {pickT(
                      activeLang,
                      item.mistake || '',
                      item.mistakeUr || item.mistake || '',
                      item.mistake
                    )}
                  </p>
                )}
                {(item.correction || item.correctionUr) && (
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    <span className="font-semibold text-primary">
                      {pickT(activeLang, 'Correction: ', 'حل: ', 'التصحيح: ')}
                    </span>
                    {pickT(
                      activeLang,
                      item.correction || '',
                      item.correctionUr || item.correction || '',
                      item.correction
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <p className="border-t border-border/70 pt-2.5 text-[10px] leading-relaxed text-muted-foreground">
        <i className="ri-shield-check-line mr-1 text-primary" />
        {pickT(
          activeLang,
          'Assessed strictly from your actual audio recording under Hafs ‘an ‘Asim. Automated AI feedback is a study aid and does not replace verification by a qualified human Quran teacher (Mushafahah).',
          'نوٹ: یہ جائزہ صرف آپ کی اصل ریکارڈ شدہ آواز پر مبنی ہے۔ حتمی تصدیق اور سند/اجازہ کے لیے کسی مستند قاری یا معلمِ قرآن سے مشافہہ ضرور کریں۔',
          'تم التقييم بناءً على تسجيلك الصوتي الفعلي برواية حفص عن عاصم. التقييم الذكي أداة مساعدة ولا يُغني عن التلقي والمشافهة لدى معلم متقن.'
        )}
      </p>
    </div>
  );
}
