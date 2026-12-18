import { useEffect, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { saveOrShareBlobFile } from '@/src/lib/runtime';
import type { SavedTajweedRecording } from '@/src/lib/tajweedStorage';

interface TajweedRecordingCardProps {
  recording: SavedTajweedRecording;
  isSelectedForReport: boolean;
  isAnalyzing: boolean;
  uiLang?: TajweedLearningLanguage;
  onAnalyze?: (rec: SavedTajweedRecording) => void;
  onSelectReport?: (rec: SavedTajweedRecording) => void;
  onDelete: (recordingId: string) => void;
}

export function TajweedRecordingCard({
  recording,
  isSelectedForReport,
  isAnalyzing,
  uiLang,
  onAnalyze,
  onSelectReport,
  onDelete,
}: TajweedRecordingCardProps) {
  const { lang: appLang, showToast } = useApp();
  const activeLang: TajweedLearningLanguage =
    uiLang ?? (appLang === 'ur' ? 'ur' : 'en');
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(recording.blob);
    setAudioUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [recording.blob]);

  const handleDownload = async () => {
    setMenuOpen(false);
    try {
      const ext = recording.mimeType.includes('wav')
        ? 'wav'
        : recording.mimeType.includes('mp4') || recording.mimeType.includes('m4a')
          ? 'm4a'
          : recording.mimeType.includes('mpeg') || recording.mimeType.includes('mp3')
            ? 'mp3'
            : 'webm';
      const baseSlug =
        recording.surahId > 0
          ? `${recording.surahName.replace(/[^a-z0-9-_]/gi, '_')}_Ayah${recording.ayahNumber}`
          : (recording.letterId || recording.lessonId || recording.title)
              .replace(/[^a-z0-9-_]/gi, '_')
              .slice(0, 40) || 'Tajweed_Practice';
      const safeName = `${baseSlug}_${new Date(recording.createdAt).toISOString().slice(0, 19).replace(/:/g, '-')}.${ext}`;
      await saveOrShareBlobFile(recording.blob, safeName, recording.title);
      showToast(
        pickT(
          activeLang,
          'Audio recording downloaded',
          'ریکارڈنگ ڈاؤن لوڈ ہو گئی',
          'تم تنزيل التسجيل الصوتي'
        )
      );
    } catch {
      showToast(
        pickT(
          activeLang,
          'Unable to download recording',
          'ڈاؤن لوڈ میں مسئلہ ہوا',
          'تعذر تنزيل التسجيل'
        )
      );
    }
  };

  const formattedDate = new Date(recording.createdAt).toLocaleString(
    activeLang === 'ur' ? 'ur-PK' : activeLang === 'ar' ? 'ar-SA' : undefined,
    { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
  );

  const sourceBadge =
    recording.sourceMode === 'letter-practice'
      ? pickT(activeLang, 'Letter Studio', 'حروف مشق', 'الحروف')
      : recording.sourceMode === 'lesson-practice'
        ? pickT(activeLang, 'Lesson Drill', 'سبق مشق', 'الدرس')
        : recording.sourceMode === 'self-test'
          ? pickT(activeLang, 'Final Exam', 'حتمی امتحان', 'الاختبار النهائي')
          : pickT(activeLang, 'Test by Ayat', 'آیت ٹیسٹ', 'اختبار بالآية');

  const practiceBadge = recording.practiceAssessment
    ? recording.practiceAssessment.status === 'correct'
      ? pickT(activeLang, 'Accurate', 'درست', 'صحيح')
      : recording.practiceAssessment.status === 'needs_practice'
        ? pickT(activeLang, 'Needs Practice', 'مزید مشق', 'يحتاج تدريب')
        : recording.practiceAssessment.status === 'possible_issue'
          ? pickT(activeLang, 'Possible Issue', 'توجہ طلب', 'ملاحظة')
          : pickT(activeLang, 'Needs Teacher Review', 'استاد کی رہنمائی', 'مراجعة معلم')
    : null;

  const hasDetailReport = Boolean(recording.analysis || recording.practiceAssessment);

  return (
    <div
      className={`noor-inset relative p-3.5 transition-colors ${
        isSelectedForReport ? 'ring-1 ring-primary/60' : ''
      }`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-btn border border-primary/35 bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
              {sourceBadge}
            </span>
            <span className="text-xs font-bold text-foreground">{recording.title}</span>
            {recording.surahId > 0 ? (
              <span className="text-[10px] text-muted-foreground">
                · {recording.surahName} {recording.surahId}:{recording.ayahNumber}
              </span>
            ) : recording.lessonTitle ? (
              <span className="text-[10px] text-muted-foreground">
                · {recording.lessonTitle}
              </span>
            ) : null}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground tabular-nums">
            <span>{formattedDate}</span>
            {recording.durationSec > 0 && <span>· {recording.durationSec.toFixed(1)}s</span>}
            {recording.audioMetrics?.estimatedSnrDb !== undefined && (
              <span>· SNR {recording.audioMetrics.estimatedSnrDb}dB</span>
            )}
            {recording.analysis && (
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                · {recording.analysis.correctCount}/{recording.analysis.words.length}{' '}
                {pickT(activeLang, 'verified', 'درست', 'صحيحة')}
              </span>
            )}
            {recording.analysis?.needsTeacherReview && (
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                · {pickT(activeLang, 'Needs Teacher Review', 'استاد کی نظرثانی', 'مراجعة معلم')}
              </span>
            )}
            {!recording.analysis && practiceBadge && (
              <span
                className={`font-semibold ${
                  recording.practiceAssessment?.status === 'correct'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                · {practiceBadge}
              </span>
            )}
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-end gap-1.5">
          {hasDetailReport && onSelectReport && (
            <button
              type="button"
              onClick={() => onSelectReport(recording)}
              className={`min-h-[34px] cursor-pointer rounded-btn border px-2.5 py-1 text-[11px] font-semibold ${
                isSelectedForReport
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-card text-foreground hover:border-primary/50'
              }`}
            >
              <i className="ri-file-list-3-line mr-1" />
              {pickT(activeLang, 'Feedback', 'نتائج', 'النتائج')}
            </button>
          )}

          {onAnalyze && (
            <button
              type="button"
              onClick={() => onAnalyze(recording)}
              disabled={isAnalyzing}
              className="noor-btn-primary min-h-[34px] !px-3 !py-1 !text-[11px]"
            >
              {isAnalyzing ? (
                <>
                  <i className="ri-loader-4-line animate-spin" />
                  {pickT(activeLang, 'Analyzing…', 'تجزیہ…', 'جارٍ الفحص…')}
                </>
              ) : (
                <>
                  <i className="ri-sparkling-2-line" />
                  {hasDetailReport
                    ? pickT(activeLang, 'Re-Analyze', 'دوبارہ جانچ', 'إعادة الفحص')
                    : pickT(activeLang, 'Analyze', 'تجزیہ کریں', 'تحليل')}
                </>
              )}
            </button>
          )}

          {/* Three-dot menu strictly containing Download Audio + Delete Recording */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen((o) => !o);
              setConfirmDelete(false);
            }}
            aria-label={pickT(activeLang, 'Recording options', 'ریکارڈنگ مینو', 'خيارات التسجيل')}
            className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-btn border border-border bg-card text-muted-foreground hover:text-foreground"
          >
            <i className="ri-more-2-fill text-sm" />
          </button>

          {menuOpen && (
            <div className="absolute top-9 right-0 z-20 min-w-[170px] max-w-[calc(100vw-3rem)] rounded-xl border border-border bg-card p-1 shadow-lg">
              <button
                type="button"
                onClick={handleDownload}
                className="flex min-h-[36px] w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-foreground hover:bg-surface"
              >
                <i className="ri-download-2-line text-primary" />
                {pickT(activeLang, 'Download Audio', 'آڈیو ڈاؤن لوڈ کریں', 'تنزيل الصوت')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setConfirmDelete(true);
                }}
                className="flex min-h-[36px] w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
              >
                <i className="ri-delete-bin-6-line" />
                {pickT(activeLang, 'Delete Recording', 'ریکارڈنگ حذف کریں', 'حذف التسجيل')}
              </button>
            </div>
          )}
        </div>
      </div>

      {audioUrl && (
        <audio controls src={audioUrl} className="mt-2.5 h-9 w-full">
          <track kind="captions" />
        </audio>
      )}

      {confirmDelete && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs">
          <span className="font-medium text-foreground">
            {pickT(
              activeLang,
              'Delete this saved recording permanently?',
              'کیا آپ واقعی یہ ریکارڈنگ حذف کرنا چاہتے ہیں؟',
              'هل تريد حذف هذا التسجيل نهائياً؟'
            )}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="min-h-[32px] cursor-pointer rounded-btn border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground"
            >
              {pickT(activeLang, 'Cancel', 'منسوخ', 'إلغاء')}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                onDelete(recording.id);
              }}
              className="min-h-[32px] cursor-pointer rounded-btn bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
            >
              {pickT(activeLang, 'Confirm Delete', 'حذف کریں', 'تأكيد الحذف')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

