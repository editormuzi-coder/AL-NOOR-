import { useEffect, useState } from 'react';
import {
  ARABIC_ALPHABET,
  findTajweedLesson,
  getLevelTitle,
} from '@/src/data/tajweedAcademy';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { FINAL_ASSESSMENT_LEVELS, pickT } from '@/src/data/tajweedTranslations';
import type { SelfAssessmentReport } from '@/src/lib/tajweedEngine';
import {
  listSelfAssessments,
  toggleRevisionTopic,
  type TajweedAcademyProgress,
  type TajweedAcademyStats,
} from '@/src/lib/tajweedStorage';

interface TajweedMyProgressViewProps {
  uiLang: TajweedLearningLanguage;
  progress: TajweedAcademyProgress;
  stats: TajweedAcademyStats;
  savedRecordingsCount: number;
  onProgressUpdated: (next: TajweedAcademyProgress) => void;
  onOpenLesson: (lessonId: string, stepIndex?: number) => void;
  onOpenLetterStudio: (letterId?: string) => void;
  onOpenSelfAssessment: () => void;
  onOpenRecordings: () => void;
}

export function TajweedMyProgressView({
  uiLang,
  progress,
  stats,
  savedRecordingsCount,
  onProgressUpdated,
  onOpenLesson,
  onOpenLetterStudio,
  onOpenSelfAssessment,
  onOpenRecordings,
}: TajweedMyProgressViewProps) {
  const isRtl = uiLang === 'ur' || uiLang === 'ar';
  const [reports, setReports] = useState<SelfAssessmentReport[]>([]);
  const [reportsLoading, setReportsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listSelfAssessments()
      .then((list) => {
        if (active) setReports(list);
      })
      .catch(() => void 0)
      .finally(() => {
        if (active) setReportsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const continueInfo = findTajweedLesson(stats.continueLessonId);
  const lastCompletedInfo = stats.lastCompletedLessonId
    ? findTajweedLesson(stats.lastCompletedLessonId)
    : undefined;

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* 1. Overall Mastery & Resume Summary */}
      <section className="noor-card space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Learning Dashboard', 'تعلیمی پیش رفت', 'لوحة التقدم')}
            </p>
            <h2 className="mt-0.5 text-base font-bold text-foreground sm:text-lg">
              {pickT(uiLang, 'My Tajweed Progress', 'تجوید میں میری پیش رفت', 'تقدمي في التجويد')}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {pickT(uiLang, 'Active Level:', 'موجودہ درجہ:', 'المستوى الحالي:')}{' '}
              <span className="font-semibold text-foreground">
                {getLevelTitle(stats.currentLevelId, uiLang)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenLesson(stats.continueLessonId, stats.lastLessonStep)}
              className="noor-btn-primary min-h-[38px] !px-4 !py-1.5 !text-xs"
            >
              <i className="ri-play-circle-line" />
              {pickT(uiLang, 'Resume Lesson', 'سبق جاری رکھیں', 'متابعة الدرس')}
            </button>
            <button
              type="button"
              onClick={onOpenRecordings}
              className="noor-btn-ghost min-h-[38px] !px-3.5 !py-1.5 !text-xs"
            >
              <i className="ri-folder-music-line text-primary" />
              {pickT(uiLang, `Recordings (${savedRecordingsCount})`, `ریکارڈنگز (${savedRecordingsCount})`, `التسجيلات (${savedRecordingsCount})`)}
            </button>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${Math.min(100, stats.overallPercent)}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-2.5">
          <div className="noor-inset min-w-0 p-2.5 text-center sm:p-3">
            <p className="text-xl font-bold tabular-nums text-primary">{stats.overallPercent}%</p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Curriculum', 'مکمل نصاب', 'نسبة الإنجاز')}
            </p>
          </div>
          <div className="noor-inset min-w-0 p-2.5 text-center sm:p-3">
            <p className="text-xl font-bold tabular-nums text-foreground">
              {stats.completedLessons}/{stats.totalLessons}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Lessons Done', 'مکمل اسباق', 'دروس مكتملة')}
            </p>
          </div>
          <div className="noor-inset min-w-0 p-2.5 text-center sm:p-3">
            <p className="text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {stats.lettersMasteredCount}/28
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Letters Mastered', 'حروف مکمل', 'الحروف المتقنة')}
            </p>
          </div>
          <div className="noor-inset min-w-0 p-2.5 text-center sm:p-3">
            <p className="text-xl font-bold tabular-nums text-foreground">
              {stats.totalQuizAttempts}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Quiz Attempts', 'کوئز کوششیں', 'محاولات الاختبار')}
            </p>
          </div>
          <div className="noor-inset col-span-2 min-w-0 p-2.5 text-center sm:col-span-1 sm:p-3">
            <p className="text-xl font-bold tabular-nums text-foreground">
              {stats.averageQuizPercent !== null ? `${stats.averageQuizPercent}%` : '—'}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(uiLang, 'Avg Quiz Score', 'اوسط نمبر', 'متوسط الاختبارات')}
            </p>
          </div>
        </div>

        <div className="grid gap-2 text-xs sm:grid-cols-2">
          <div className="noor-inset p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
              {pickT(uiLang, 'Current Active Lesson', 'موجودہ جاری سبق', 'الدرس الحالي')}
            </span>
            <p className="mt-1 font-bold text-foreground">
              {continueInfo
                ? pickT(
                    uiLang,
                    continueInfo.lesson.title,
                    continueInfo.lesson.titleUr,
                    continueInfo.lesson.titleAr || continueInfo.lesson.title
                  )
                : stats.continueLessonId}
            </p>
            <p className="text-[11px] text-muted-foreground tabular-nums">
              {pickT(
                uiLang,
                `Saved at Step ${stats.lastLessonStep + 1} of 12`,
                `محفوظ مرحلہ ${stats.lastLessonStep + 1} از 12`,
                `الخطوة ${stats.lastLessonStep + 1} من ١٢`
              )}
            </p>
          </div>
          <div className="noor-inset p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {pickT(uiLang, 'Last Completed Lesson', 'آخری مکمل سبق', 'آخر درس مكتمل')}
            </span>
            <p className="mt-1 font-bold text-foreground">
              {lastCompletedInfo
                ? pickT(
                    uiLang,
                    lastCompletedInfo.lesson.title,
                    lastCompletedInfo.lesson.titleUr,
                    lastCompletedInfo.lesson.titleAr || lastCompletedInfo.lesson.title
                  )
                : pickT(uiLang, 'None yet — finish your first lesson!', 'ابھی کوئی نہیں — پہلا سبق مکمل کریں!', 'لا يوجد بعد')}
            </p>
          </div>
        </div>
      </section>

      {/* 2. 28-Letter Mastery Grid */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(uiLang, 'Arabic Alphabet Mastery', '۲۸ عربی حروف میں مہارت', 'إتقان الحروف العربية')}
            </p>
            <h3 className="text-sm font-bold text-foreground">
              {pickT(
                uiLang,
                `28 Letters Tracker (${stats.lettersMasteredCount}/28 Mastered)`,
                `۲۸ حروف کی پیشرفت (${stats.lettersMasteredCount}/28 مکمل)`,
                `متابعة الحروف الـ ٢٨ (${stats.lettersMasteredCount}/٢٨)`
              )}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onOpenLetterStudio()}
            className="noor-btn-ghost min-h-[34px] !px-3 !py-1 !text-xs"
          >
            <i className="ri-mic-2-line text-primary" />
            {pickT(uiLang, 'Open Letter Studio', 'حروف اسٹوڈیو کھولیں', 'افتح استوديو الحروف')}
          </button>
        </div>

        <div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            {pickT(uiLang, 'Mastered', 'مکمل/درست', 'متقن')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            {pickT(uiLang, 'Needs Review', 'نظرثانی طلب', 'يحتاج مراجعة')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            {pickT(uiLang, 'Practiced', 'مشق شدہ', 'تم التدريب')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            {pickT(uiLang, 'Not Started', 'شروع نہیں ہوا', 'لم يبدأ')}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2" dir="rtl">
          {ARABIC_ALPHABET.map((l) => {
            const rec = progress.letterProgress[l.id];
            const tone = rec?.mastered
              ? 'border-emerald-500/60 bg-emerald-500/15'
              : rec?.needsTeacherReview
                ? 'border-amber-500/60 bg-amber-500/15'
                : (rec?.practicedCount ?? 0) > 0
                  ? 'border-sky-500/50 bg-sky-500/10'
                  : 'border-border bg-surface';
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onOpenLetterStudio(l.id)}
                className={`flex min-h-[64px] min-w-0 cursor-pointer flex-col items-center justify-center rounded-xl border p-1.5 transition-all hover:border-primary sm:p-2 ${tone}`}
              >
                <span className="font-arabic text-2xl leading-none text-foreground">
                  {l.letter}
                </span>
                <span className="mt-1 max-w-full truncate text-[10px] font-semibold text-muted-foreground" dir="ltr">
                  {uiLang === 'ur' ? l.nameUr : l.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Topics Flagged for Revision */}
      <section className="noor-card space-y-3 p-4 sm:p-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
          {pickT(
            uiLang,
            `Topics Flagged for Revision (${progress.revisionLessonIds.length})`,
            `دہرائی کے لیے نشان زد اسباق (${progress.revisionLessonIds.length})`,
            `دروس للمراجعة (${progress.revisionLessonIds.length})`
          )}
        </h3>
        {progress.revisionLessonIds.length === 0 ? (
          <p className="noor-inset p-3 text-xs text-muted-foreground">
            {pickT(
              uiLang,
              'No lessons currently flagged for revision. Scores under 70% or manual bookmarks appear here.',
              'ابھی کوئی سبق دہرائی کے لیے نشان زد نہیں ہے۔',
              'لا توجد دروس محددة للمراجعة حالياً.'
            )}
          </p>
        ) : (
          <div className="space-y-2">
            {progress.revisionLessonIds.map((lid) => {
              const found = findTajweedLesson(lid);
              if (!found) return null;
              return (
                <div
                  key={lid}
                  className="noor-inset flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-foreground">
                      Unit {found.module.moduleNumber}.{found.lesson.lessonNumber}:{' '}
                      {pickT(
                        uiLang,
                        found.lesson.title,
                        found.lesson.titleUr,
                        found.lesson.titleAr || found.lesson.title
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lid, 0)}
                      className="noor-btn-primary min-h-[32px] !px-3 !py-1 !text-[11px]"
                    >
                      {pickT(uiLang, 'Study', 'پڑھیں', 'دراسة')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onProgressUpdated(toggleRevisionTopic(progress, lid, false))}
                      className="noor-btn-ghost min-h-[32px] !px-2.5 !py-1 !text-[11px]"
                    >
                      {pickT(uiLang, 'Clear', 'ہٹائیں', 'إزالة')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Saved Final Assessments & Preserved Quiz Attempt History */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="noor-card space-y-3 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              {pickT(
                uiLang,
                `Final Assessments (${reports.length})`,
                `حتمی امتحانات (${reports.length})`,
                `التقييمات النهائية (${reports.length})`
              )}
            </h3>
            <button
              type="button"
              onClick={onOpenSelfAssessment}
              className="text-xs font-semibold text-primary hover:underline"
            >
              {pickT(uiLang, 'Open Exam Hub →', 'امتحان کھولیں ←', 'الذهاب للاختبار ←')}
            </button>
          </div>
          {reportsLoading ? (
            <p className="text-xs text-muted-foreground">
              {pickT(uiLang, 'Loading…', 'لوڈ ہو رہا ہے…', 'جارٍ التحميل…')}
            </p>
          ) : reports.length === 0 ? (
            <p className="noor-inset p-3 text-xs text-muted-foreground">
              {pickT(
                uiLang,
                'No final assessment reports saved yet.',
                'ابھی کوئی حتمی امتحان مکمل نہیں ہوا۔',
                'لا توجد تقارير تقييم نهائي بعد.'
              )}
            </p>
          ) : (
            <div className="space-y-2">
              {reports.slice(0, 10).map((rep) => {
                const lvlMeta = FINAL_ASSESSMENT_LEVELS.find((m) => m.level === rep.level);
                return (
                  <div
                    key={rep.id}
                    className="noor-inset flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">
                        {lvlMeta
                          ? pickT(uiLang, lvlMeta.titleEn, lvlMeta.titleUr, lvlMeta.titleAr)
                          : rep.level}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {new Date(rep.createdAt).toLocaleString(
                          uiLang === 'ur' ? 'ur-PK' : uiLang === 'ar' ? 'ar-SA' : undefined,
                          { dateStyle: 'medium', timeStyle: 'short' }
                        )}
                      </p>
                    </div>
                    <span
                      className={`rounded-btn border px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        rep.scorePendingReview
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {rep.scorePendingReview
                        ? pickT(uiLang, 'Pending Review', 'نظرثانی', 'مراجعة')
                        : `${rep.scorePercent}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="noor-card space-y-3 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {pickT(
              uiLang,
              `Quiz Attempt History (${progress.quizAttemptHistory.length})`,
              `کوئز امتحانات کا ریکارڈ (${progress.quizAttemptHistory.length})`,
              `سجل الاختبارات (${progress.quizAttemptHistory.length})`
            )}
          </h3>
          {progress.quizAttemptHistory.length === 0 ? (
            <p className="noor-inset p-3 text-xs text-muted-foreground">
              {pickT(
                uiLang,
                'No quiz attempts yet. All future attempts are preserved here.',
                'ابھی کوئی کوئز حل نہیں ہوا۔',
                'لا توجد محاولات اختبار بعد.'
              )}
            </p>
          ) : (
            <div className="space-y-2">
              {progress.quizAttemptHistory.slice(0, 12).map((attempt) => (
                <div
                  key={attempt.id}
                  className="noor-inset flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-foreground">{attempt.title}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(attempt.completedAt).toLocaleString(
                        uiLang === 'ur' ? 'ur-PK' : uiLang === 'ar' ? 'ar-SA' : undefined,
                        { dateStyle: 'medium', timeStyle: 'short' }
                      )}
                    </p>
                  </div>
                  <span
                    className={`rounded-btn border px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      attempt.percent >= 70
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {attempt.score}/{attempt.total} ({attempt.percent}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
