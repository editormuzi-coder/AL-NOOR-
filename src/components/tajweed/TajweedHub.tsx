import { findTajweedLesson, getLevelTitle } from '@/src/data/tajweedAcademy';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import type { TajweedAcademyStats } from '@/src/lib/tajweedStorage';

export type TajweedViewMode =
  | 'hub'
  | 'learn'
  | 'letter-studio'
  | 'practice'
  | 'self-assessment'
  | 'progress'
  | 'recordings'
  | 'test-ayat';

interface TajweedHubProps {
  uiLang: TajweedLearningLanguage;
  stats: TajweedAcademyStats;
  savedRecordingsCount: number;
  savedReportsCount: number;
  hasChosenLanguage: boolean;
  onSelectMode: (mode: Exclude<TajweedViewMode, 'hub'>) => void;
  onResumeContinue: () => void;
  onChangeLanguage: (lang: TajweedLearningLanguage) => void;
}

export function TajweedHub({
  uiLang,
  stats,
  savedRecordingsCount,
  savedReportsCount,
  hasChosenLanguage,
  onSelectMode,
  onResumeContinue,
  onChangeLanguage,
}: TajweedHubProps) {
  const isRtl = uiLang === 'ur' || uiLang === 'ar';

  const currentLessonInfo = findTajweedLesson(stats.continueLessonId);
  const lastCompletedInfo = stats.lastCompletedLessonId
    ? findTajweedLesson(stats.lastCompletedLessonId)
    : undefined;

  const langLabel =
    uiLang === 'ur' ? 'اردو' : uiLang === 'ar' ? 'العربية' : 'English';
  const currentLevelLabel = getLevelTitle(stats.currentLevelId, uiLang);

  const coreCards: Array<{
    id: Exclude<TajweedViewMode, 'hub' | 'letter-studio'>;
    icon: string;
    accent: string;
    iconBg: string;
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
  }> = [
    {
      id: 'learn',
      icon: 'ri-graduation-cap-line',
      accent: 'from-primary/20 via-primary/5 to-transparent border-primary/40',
      iconBg: 'bg-primary/15 text-primary',
      badge: hasChosenLanguage
        ? `${stats.completedLessons}/${stats.totalLessons} ${pickT(uiLang, 'Lessons', 'اسباق', 'دروس')}`
        : pickT(uiLang, 'Start Here', 'آغاز کریں', 'ابدأ هنا'),
      title: pickT(uiLang, 'Learn Tajweed', 'تجوید سیکھیں', 'تعلّم التجويد'),
      subtitle: pickT(
        uiLang,
        'True-zero Noorani Qaida (28 individual letters, Harakat, Tanween, Sukoon, Shaddah) through Intermediate & Advanced rules.',
        'بالکل صفر سے نورانی قاعدہ (۲۸ حروفِ تہجی، زبر زیر پیش، تنوین، سکون، تشدید) سے درمیانی و اعلیٰ درجے تک مکمل نصاب۔',
        'منهج متدرج من الصفر: الحروف الـ ٢٨ والحركات والتنوين والسكون والشدة ثم أحكام التجويد المتوسطة والمتقدمة.'
      ),
      cta:
        stats.completedLessons > 0
          ? pickT(uiLang, 'Open Curriculum', 'نصاب کھولیں', 'افتح المنهج')
          : pickT(uiLang, 'Start From Zero', 'صفر سے شروع کریں', 'ابدأ من الصفر'),
    },
    {
      id: 'practice',
      icon: 'ri-mic-ai-line',
      accent: 'from-sky-500/15 via-sky-500/5 to-transparent border-sky-500/35',
      iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
      badge:
        stats.totalQuizAttempts > 0
          ? `${stats.totalQuizAttempts} ${pickT(uiLang, 'Attempts', 'کوششیں', 'محاولات')}`
          : pickT(uiLang, 'Voice & Quiz', 'مشق و ٹیسٹ', 'تدريب واختبار'),
      title: pickT(uiLang, 'Practice & Lesson Tests', 'مشق اور اسباق کے ٹیسٹ', 'التدريب واختبارات الدروس'),
      subtitle: pickT(
        uiLang,
        'Practice difficult letters, listening drills, voice checks, and lesson mini-tests with complete preserved attempt history.',
        'مشکل حروف کی مشق، آواز پہچاننے کے ٹیسٹ، صوتی مشق اور ہر سبق کے کوئز — تمام پچھلے نتائج محفوظ رہتے ہیں۔',
        'تدرّب على الحروف الصعبة، واختبارات الاستماع والنطق، واختبارات الدروس مع حفظ سجل المحاولات كاملاً.'
      ),
      cta: pickT(uiLang, 'Open Practice Hub', 'مشق شروع کریں', 'افتح التدريب'),
    },
    {
      id: 'self-assessment',
      icon: 'ri-award-line',
      accent: 'from-amber-500/20 via-amber-500/5 to-transparent border-amber-500/45',
      iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      badge:
        savedReportsCount > 0
          ? `${savedReportsCount} ${pickT(uiLang, 'Reports', 'رپورٹس', 'تقارير')}`
          : pickT(uiLang, '3-Level Exam + PDF', '۳ درجے + PDF', '٣ مستويات + PDF'),
      title: pickT(uiLang, 'Final Tajweed Assessment', 'حتمی تجوید امتحان', 'التقييم النهائي للتجويد'),
      subtitle: pickT(
        uiLang,
        'Take Test 1 (Beginner), Test 2 (Intermediate), or Test 3 (Advanced) with multi-recording AI evaluation & PDF certificate report.',
        'ابتدائی، درمیانی یا اعلیٰ درجے کا حتمی عملی امتحان دیں، متعدد ریکارڈنگز کا AI تجزیہ اور PDF رپورٹ حاصل کریں۔',
        'اختر اختبار المبتدئ أو المتوسط أو المتقدم مع تقييم صوتي شامل لجميع المقاطع وتقرير PDF.'
      ),
      cta: pickT(uiLang, 'Open Final Exam', 'حتمی امتحان کھولیں', 'ابدأ الاختبار النهائي'),
    },
    {
      id: 'progress',
      icon: 'ri-bar-chart-box-line',
      accent: 'from-violet-500/15 via-violet-500/5 to-transparent border-violet-500/35',
      iconBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
      badge: `${stats.lettersMasteredCount}/28 ${pickT(uiLang, 'Letters', 'حروف', 'حرفاً')}`,
      title: pickT(uiLang, 'My Progress', 'میری پیش رفت', 'تقدمي'),
      subtitle: pickT(
        uiLang,
        'View completion percentage, mastered Arabic letters grid, quiz attempt history, final assessments, and topics to revise.',
        'مکمل فیصد، ۲۸ حروف کی مہارت، کوئز کی مکمل تاریخ، حتمی رپورٹس اور دہرائی کے موضوعات دیکھیں۔',
        'استعرض نسبة الإنجاز وإتقان الحروف الـ ٢٨ وسجل الاختبارات والتقييمات والدروس المحددة للمراجعة.'
      ),
      cta: pickT(uiLang, 'View Progress', 'پیش رفت دیکھیں', 'عرض التقدم'),
    },
    {
      id: 'recordings',
      icon: 'ri-folder-music-line',
      accent: 'from-teal-500/15 via-teal-500/5 to-transparent border-teal-500/35',
      iconBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-400',
      badge: `${savedRecordingsCount} ${pickT(uiLang, 'Clips', 'کلپس', 'مقاطع')}`,
      title: pickT(uiLang, 'My Recordings', 'میری ریکارڈنگز', 'تسجيلاتي'),
      subtitle: pickT(
        uiLang,
        'Replay, inspect AI feedback, download audio files, or delete clips saved from letters, lessons, Test by Ayat, and exams.',
        'حروف، اسباق، آیت ٹیسٹ اور امتحانات میں محفوظ کی گئی تمام تلاوتیں سنیں، ڈاؤن لوڈ کریں یا حذف کریں۔',
        'استمع لجميع تسجيلاتك من الحروف والدروس والآيات والاختبارات وقم بتنزيلها أو إدارتها.'
      ),
      cta: pickT(uiLang, 'Manage Recordings', 'ریکارڈنگز دیکھیں', 'إدارة التسجيلات'),
    },
    {
      id: 'test-ayat',
      icon: 'ri-book-read-line',
      accent: 'from-emerald-500/15 via-emerald-500/5 to-transparent border-emerald-500/35',
      iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      badge: pickT(uiLang, 'Any Surah : Ayah', 'کوئی بھی آیت', 'أي سورة وآية'),
      title: pickT(uiLang, 'Test by Ayat', 'آیت کے ذریعے ٹیسٹ', 'اختبر بالآية'),
      subtitle: pickT(
        uiLang,
        'Pick any Surah & Ayah, listen to verified Qari audio word-by-word, record your recitation, and get honest word feedback.',
        'کوئی بھی سورت اور آیت چنیں، قاری کی تلاوت لفظ بہ لفظ سنیں، اپنی آواز ریکارڈ کریں اور AI سے لفظ بہ لفظ تجزیہ لیں۔',
        'اختر أي سورة وآية، استمع لنطق القارئ كلمة بكلمة، وسجّل تلاوتك للحصول على تقييم دقيق.'
      ),
      cta: pickT(uiLang, 'Open Ayat Practice', 'آیت ٹیسٹ کھولیں', 'ابدأ التدريب'),
    },
  ];

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Language Switcher Bar */}
      <section className="noor-card flex flex-wrap items-center justify-between gap-2 p-3 sm:px-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <i className="ri-translate-2 text-primary" />
          <span>{pickT(uiLang, 'Teaching Language:', 'سیکھنے کی زبان:', 'لغة الشرح:')}</span>
        </div>
        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {(
            [
              ['ur', 'اردو'],
              ['en', 'English'],
              ['ar', 'العربية'],
            ] as const
          ).map(([code, label]) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLanguage(code)}
              className={`min-h-[36px] cursor-pointer rounded-btn border px-3 py-1 text-xs font-bold transition-colors ${
                uiLang === code
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-foreground hover:border-primary/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Continue Learning Summary Card */}
      <section className="noor-card space-y-3 border border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-btn border border-primary/40 bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                <i className="ri-play-circle-line" />
                {pickT(uiLang, 'Continue Learning', 'سیکھنا جاری رکھیں', 'متابعة التعلّم')}
              </span>
              <span className="rounded-btn border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {langLabel} · {currentLevelLabel}
              </span>
            </div>

            <h2 className="text-sm font-bold text-foreground sm:text-base">
              {currentLessonInfo
                ? pickT(
                    uiLang,
                    currentLessonInfo.lesson.title,
                    currentLessonInfo.lesson.titleUr,
                    currentLessonInfo.lesson.titleAr
                  )
                : pickT(uiLang, 'Start Arabic Letters (Alif to Yaa)', 'عربی حروف سے آغاز کریں', 'ابدأ بالحروف الهجائية')}
            </h2>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <span>
                {pickT(uiLang, 'Last completed:', 'آخری مکمل سبق:', 'آخر درس مكتمل:')}{' '}
                <strong className="text-foreground">
                  {lastCompletedInfo
                    ? pickT(
                        uiLang,
                        lastCompletedInfo.lesson.title,
                        lastCompletedInfo.lesson.titleUr,
                        lastCompletedInfo.lesson.titleAr
                      )
                    : pickT(uiLang, 'None yet — begin below', 'ابھی کوئی نہیں', 'لا يوجد بعد')}
                </strong>
              </span>
              <span className="tabular-nums">
                · {stats.overallPercent}% ({stats.completedLessons}/{stats.totalLessons}) ·{' '}
                {stats.lettersMasteredCount}/28 {pickT(uiLang, 'letters', 'حروف', 'حرفاً')}
              </span>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={() => onSelectMode('letter-studio')}
              className="noor-btn-ghost min-h-[40px] flex-1 !px-3.5 !py-2 !text-xs sm:flex-initial"
            >
              <i className="ri-character-recognition-line text-primary" />
              {pickT(uiLang, '28 Letters Studio', '۲۸ حروف اسٹوڈیو', 'استوديو الحروف')}
            </button>
            <button
              type="button"
              onClick={onResumeContinue}
              className="noor-btn-primary min-h-[40px] flex-1 !px-4 !py-2 !text-xs sm:flex-initial"
            >
              <i className="ri-play-fill" />
              {stats.completedLessons > 0 || hasChosenLanguage
                ? pickT(uiLang, 'Resume', 'جاری رکھیں', 'استأنف')
                : pickT(uiLang, 'Start Now', 'ابھی شروع کریں', 'ابدأ الآن')}
            </button>
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${stats.overallPercent}%` }}
          />
        </div>
      </section>

      {/* 6 Core Tajweed Academy Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {coreCards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectMode(card.id)}
            className={`noor-card group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden border bg-gradient-to-br p-4 text-start transition-all hover:-translate-y-0.5 hover:shadow-lift sm:p-5 ${card.accent}`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-current/20 ${card.iconBg}`}
                >
                  <i className={`${card.icon} text-xl`} />
                </span>
                <span className="rounded-btn border border-border bg-card/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground">
                  {card.badge}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-foreground">{card.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {card.subtitle}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs font-bold text-primary">
              <span>{card.cta}</span>
              <i
                className={`${
                  isRtl ? 'ri-arrow-left-line' : 'ri-arrow-right-line'
                } transition-transform group-hover:translate-x-0.5`}
              />
            </div>
          </button>
        ))}
      </div>

      <p className="rounded-card border border-border bg-surface/60 p-3 text-[11px] leading-relaxed text-muted-foreground">
        <i className="ri-shield-check-line mr-1.5 text-primary" />
        {pickT(
          uiLang,
          "Built for Hafs 'an 'Asim learning: real Qari recordings for verses, dedicated pronunciation audio for letters & vowels, live mic recording with honest AI review, and Needs Teacher Review flags whenever audio cannot be judged reliably.",
          'روایتِ حفص عن عاصم کے مطابق مستند تعلیم: آیات کے لیے قاری کی اصل آواز، حروف و حرکات کی صوتی رہنمائی، اور ریکارڈنگ کے بعد ایماندارانہ AI جانچ مع استادِ قرآن سے تصحیح کی سفارش۔',
          'تعليم متقن على رواية حفص عن عاصم: تلاوات معتمدة، ونطق واضح للحروف والحركات، وتقييم صادق للتسجيل مع التنبيه عند الحاجة لمراجعة معلم.'
        )}
      </p>
    </div>
  );
}
