import { useMemo, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import {
  analyzeTajweedRecording,
  assessTajweedPracticeRecording,
  detectExpectedVerseRules,
} from '@/src/lib/tajweedEngine';
import {
  deleteTajweedRecording,
  updateTajweedPracticeRecordingAssessment,
  updateTajweedRecordingAnalysis,
  type RecordingSourceMode,
  type SavedTajweedRecording,
} from '@/src/lib/tajweedStorage';
import { TajweedAnalysisReport } from './TajweedAnalysisReport';
import { TajweedRecordingCard } from './TajweedRecordingCard';

interface TajweedMyRecordingsViewProps {
  uiLang: TajweedLearningLanguage;
  recordings: SavedTajweedRecording[];
  recordingsLoading: boolean;
  onRecordingsChange: React.Dispatch<React.SetStateAction<SavedTajweedRecording[]>>;
  onOpenLetterStudio: (letterId?: string) => void;
  onOpenLessonStep: (lessonId: string, stepIndex?: number) => void;
  onOpenTestByAyat: (surahId: number, ayahNum: number) => void;
}

type FilterKey = 'all' | RecordingSourceMode;

export function TajweedMyRecordingsView({
  uiLang,
  recordings,
  recordingsLoading,
  onRecordingsChange,
  onOpenLetterStudio,
  onOpenLessonStep,
  onOpenTestByAyat,
}: TajweedMyRecordingsViewProps) {
  const { showToast } = useApp();
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: recordings.length,
      'letter-practice': 0,
      'lesson-practice': 0,
      'choose-ayat': 0,
      'self-test': 0,
    };
    for (const r of recordings) {
      map[r.sourceMode] = (map[r.sourceMode] ?? 0) + 1;
    }
    return map;
  }, [recordings]);

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? recordings
        : recordings.filter((r) => r.sourceMode === filter),
    [recordings, filter]
  );

  const selectedRecording = useMemo(
    () => recordings.find((r) => r.id === selectedId) ?? null,
    [recordings, selectedId]
  );

  const handleAnalyze = async (rec: SavedTajweedRecording) => {
    setAnalyzingId(rec.id);
    try {
      if (
        rec.sourceMode === 'letter-practice' ||
        (rec.sourceMode === 'lesson-practice' && (!rec.surahId || rec.surahId <= 0))
      ) {
        const result = await assessTajweedPracticeRecording({
          audioBlob: rec.blob,
          targetText: rec.verseAr,
          targetLabel: rec.title,
          practiceKind: rec.sourceMode === 'letter-practice' ? 'letter' : 'word',
          lang: uiLang,
          audioMetrics: rec.audioMetrics,
        });
        const updated = await updateTajweedPracticeRecordingAssessment(rec.id, result);
        if (updated) {
          onRecordingsChange((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
          );
          setSelectedId(updated.id);
        }
      } else {
        const rules = detectExpectedVerseRules(rec.verseAr);
        const result = await analyzeTajweedRecording({
          audioBlob: rec.blob,
          verseAr: rec.verseAr,
          surahId: rec.surahId,
          surahName: rec.surahName,
          ayahNumber: rec.ayahNumber,
          lang: uiLang,
          applicableRules: rules,
          audioMetrics: rec.audioMetrics,
        });
        const updated = await updateTajweedRecordingAnalysis(rec.id, result);
        if (updated) {
          onRecordingsChange((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
          );
          setSelectedId(updated.id);
        }
      }
      showToast(
        pickT(uiLang, 'Recording evaluated!', 'ریکارڈنگ کا تجزیہ مکمل ہو گیا!', 'تم تقييم التسجيل!')
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : pickT(uiLang, 'Unable to evaluate recording', 'تجزیہ میں مسئلہ ہوا', 'تعذر تقييم التسجيل');
      showToast(msg);
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleDelete = async (recordingId: string) => {
    try {
      await deleteTajweedRecording(recordingId);
      onRecordingsChange((prev) => prev.filter((r) => r.id !== recordingId));
      if (selectedId === recordingId) setSelectedId(null);
      showToast(
        pickT(uiLang, 'Recording deleted', 'ریکارڈنگ حذف کر دی گئی', 'تم حذف التسجيل')
      );
    } catch {
      showToast(
        pickT(uiLang, 'Unable to delete recording', 'ریکارڈنگ حذف نہ ہو سکی', 'تعذر حذف التسجيل')
      );
    }
  };

  const filterOptions: Array<{ key: FilterKey; label: string }> = [
    { key: 'all', label: pickT(uiLang, `All (${counts.all})`, `سب (${counts.all})`, `الكل (${counts.all})`) },
    {
      key: 'letter-practice',
      label: pickT(
        uiLang,
        `Letters (${counts['letter-practice']})`,
        `حروف (${counts['letter-practice']})`,
        `الحروف (${counts['letter-practice']})`
      ),
    },
    {
      key: 'lesson-practice',
      label: pickT(
        uiLang,
        `Lessons (${counts['lesson-practice']})`,
        `اسباق (${counts['lesson-practice']})`,
        `الدروس (${counts['lesson-practice']})`
      ),
    },
    {
      key: 'choose-ayat',
      label: pickT(
        uiLang,
        `Test by Ayat (${counts['choose-ayat']})`,
        `آیت ٹیسٹ (${counts['choose-ayat']})`,
        `الآيات (${counts['choose-ayat']})`
      ),
    },
    {
      key: 'self-test',
      label: pickT(
        uiLang,
        `Final Exams (${counts['self-test']})`,
        `امتحانات (${counts['self-test']})`,
        `الاختبارات (${counts['self-test']})`
      ),
    },
  ];

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Audio Library', 'آڈیو ریکارڈنگز', 'مكتبة التسجيلات')}
            </p>
            <h2 className="mt-0.5 text-base font-bold text-foreground">
              {pickT(
                uiLang,
                `My Saved Recordings (${recordings.length})`,
                `میری محفوظ ریکارڈنگز (${recordings.length})`,
                `تسجيلاتي المحفوظة (${recordings.length})`
              )}
            </h2>
          </div>
          <p className="text-[11px] text-muted-foreground">
            {pickT(
              uiLang,
              'Deleting a clip never removes your lesson progress or quiz history.',
              'کسی ریکارڈنگ کو حذف کرنے سے آپ کے اسباق یا کوئز کا ریکارڈ ضائع نہیں ہوتا۔',
              'حذف أي تسجيل لا يؤثر على تقدم الدروس أو سجل الاختبارات.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setFilter(opt.key)}
              className={`min-h-[34px] cursor-pointer rounded-btn border px-3 py-1 text-xs font-bold transition-colors ${
                filter === opt.key
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-foreground hover:border-primary/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {recordingsLoading ? (
          <p className="text-xs text-muted-foreground">
            {pickT(uiLang, 'Loading saved recordings…', 'ریکارڈنگز لوڈ ہو رہی ہیں…', 'جارٍ التحميل…')}
          </p>
        ) : filtered.length === 0 ? (
          <div className="noor-inset space-y-2 p-4 text-center text-xs text-muted-foreground">
            <p>
              {pickT(
                uiLang,
                'No saved recordings in this category yet. Record in 28 Letters, Lessons, Test by Ayat, or Final Assessment.',
                'اس حصے میں ابھی کوئی ریکارڈنگ نہیں ہے۔ حروف، اسباق، آیت ٹیسٹ یا حتمی امتحان میں ریکارڈ کریں۔',
                'لا توجد تسجيلات في هذا القسم بعد.'
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenLetterStudio()}
                className="noor-btn-ghost min-h-[34px] !px-3 !py-1 !text-xs"
              >
                {pickT(uiLang, 'Open 28 Letters', '۲۸ حروف کھولیں', 'الحروف الـ ٢٨')}
              </button>
              <button
                type="button"
                onClick={() => onOpenTestByAyat(1, 1)}
                className="noor-btn-primary min-h-[34px] !px-3 !py-1 !text-xs"
              >
                {pickT(uiLang, 'Open Test by Ayat', 'آیت سے ٹیسٹ کھولیں', 'اختبر بالآية')}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((rec) => (
              <TajweedRecordingCard
                key={rec.id}
                recording={rec}
                isSelectedForReport={selectedId === rec.id}
                isAnalyzing={analyzingId === rec.id}
                uiLang={uiLang}
                onAnalyze={(r) => void handleAnalyze(r)}
                onSelectReport={(r) =>
                  setSelectedId((prev) => (prev === r.id ? null : r.id))
                }
                onDelete={(id) => void handleDelete(id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Selected Recording Report / Practice Feedback Drawer */}
      {selectedRecording?.analysis && (
        <TajweedAnalysisReport
          recording={selectedRecording}
          analysis={selectedRecording.analysis}
          prevAnalysis={selectedRecording.previousAnalysis}
          uiLang={uiLang}
          onPracticeAgain={(surahId, ayahNum) => {
            if (selectedRecording.lessonId) {
              onOpenLessonStep(selectedRecording.lessonId, 7);
            } else if (surahId > 0) {
              onOpenTestByAyat(surahId, ayahNum);
            }
          }}
        />
      )}

      {selectedRecording && !selectedRecording.analysis && selectedRecording.practiceAssessment && (
        <section className="noor-card space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {pickT(uiLang, 'Practice AI Feedback', 'مشق کا AI جائزہ', 'تقييم التدريب الذكي')}
              </p>
              <h3 className="text-sm font-bold text-foreground">
                {selectedRecording.title}
              </h3>
            </div>
            <span
              className={`rounded-btn border px-2.5 py-0.5 text-xs font-bold ${
                selectedRecording.practiceAssessment.status === 'correct'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
              }`}
            >
              {selectedRecording.practiceAssessment.status === 'correct'
                ? pickT(uiLang, 'Accurate', 'درست', 'صحيح')
                : selectedRecording.practiceAssessment.status === 'needs_practice'
                  ? pickT(uiLang, 'Needs Practice', 'مزید مشق', 'يحتاج تدريب')
                  : selectedRecording.practiceAssessment.status === 'possible_issue'
                    ? pickT(uiLang, 'Possible Issue', 'توجہ طلب', 'ملاحظة')
                    : pickT(uiLang, 'Unable to Assess', 'غیر واضح', 'تعذر التقييم')}{' '}
              · {selectedRecording.practiceAssessment.confidence}%
            </span>
          </div>

          {selectedRecording.verseAr && (
            <p className="font-arabic text-center text-2xl text-foreground" dir="rtl">
              {formatQuranArabicDisplay(selectedRecording.verseAr)}
            </p>
          )}

          {selectedRecording.practiceAssessment.needsTeacherReview && (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/15 p-3 text-xs text-foreground">
              <strong className="text-amber-700 dark:text-amber-300">
                <i className="ri-user-voice-line mr-1" />
                {pickT(uiLang, 'Needs Teacher Review', 'استاد کی نظرثانی درکار ہے', 'يحتاج مراجعة معلم')}
              </strong>
            </div>
          )}

          <div className="noor-inset space-y-1.5 p-3 text-xs">
            <p>
              <strong className="text-primary">
                {pickT(uiLang, 'Heard: ', 'سنا گیا: ', 'ما سُمع: ')}
              </strong>
              {pickT(
                uiLang,
                selectedRecording.practiceAssessment.observedSoundEn,
                selectedRecording.practiceAssessment.observedSoundUr,
                selectedRecording.practiceAssessment.observedSoundAr
              )}
            </p>
            <p>
              <strong className="text-primary">
                {pickT(uiLang, 'Feedback: ', 'جائزہ: ', 'التقييم: ')}
              </strong>
              {pickT(
                uiLang,
                selectedRecording.practiceAssessment.feedbackEn,
                selectedRecording.practiceAssessment.feedbackUr,
                selectedRecording.practiceAssessment.feedbackAr
              )}
            </p>
            <p className="text-muted-foreground">
              <strong className="text-primary">
                {pickT(uiLang, 'How to Fix: ', 'اصلاح: ', 'التصحيح: ')}
              </strong>
              {pickT(
                uiLang,
                selectedRecording.practiceAssessment.howToFixEn,
                selectedRecording.practiceAssessment.howToFixUr,
                selectedRecording.practiceAssessment.howToFixAr
              )}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (selectedRecording.letterId) {
                  onOpenLetterStudio(selectedRecording.letterId);
                } else if (selectedRecording.lessonId) {
                  onOpenLessonStep(selectedRecording.lessonId, 7);
                }
              }}
              className="noor-btn-primary min-h-[36px] !px-3.5 !py-1.5 !text-xs"
            >
              <i className="ri-mic-2-line" />
              {pickT(uiLang, 'Practice Again', 'دوبارہ مشق کریں', 'أعد التدريب')}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
