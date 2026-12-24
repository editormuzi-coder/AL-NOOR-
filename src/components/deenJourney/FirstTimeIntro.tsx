import { motion } from 'motion/react';

interface FirstTimeIntroProps {
  isUr: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

const PILLARS = [
  {
    id: 'faraid',
    num: '01',
    icon: 'ri-compass-3-line',
    titleEn: 'Faraa’id',
    titleUr: 'فرائض',
    roleEn: 'Essential obligations',
    roleUr: 'لازمی بنیاد',
    descEn:
      'Your five daily prayers form the foundation of your day. This core progress is always tracked separately so optional deeds never weigh you down.',
    descUr:
      'پانچ فرض نمازیں آپ کے دن کی اصل بنیاد ہیں۔ یہ ہمیشہ الگ شمار ہوتی ہیں تاکہ نفلی اعمال کا بوجھ محسوس نہ ہو۔',
    tone: 'text-primary bg-primary/12',
  },
  {
    id: 'sunnah',
    num: '02',
    icon: 'ri-sun-line',
    titleEn: 'Sunnah',
    titleUr: 'سنن',
    roleEn: 'Prophetic practices',
    roleUr: 'نبوی طریقے',
    descEn:
      'The 12 regular Sunnah Rak‘ahs, Witr, Tahajjud, and daily routines like waking up, eating, and entering the mosque — with simple step-by-step guidance.',
    descUr:
      '۱۲ سننِ مؤکدہ، وتر، تہجد اور روزمرہ مسنون دعائیں اور آداب — آسان رہنمائی کے ساتھ۔',
    tone: 'text-secondary bg-secondary/15 dark:text-foreground',
  },
  {
    id: 'nawafil',
    num: '03',
    icon: 'ri-sparkling-2-line',
    titleEn: 'Nawafil',
    titleUr: 'نوافل',
    roleEn: 'Additional voluntary worship',
    roleUr: 'اضافی خیر و اجر',
    descEn:
      'Duha, Ishraq, Awwabin, voluntary fasting, extra Quran, and kindness. Every small voluntary deed earns extra reward without guilt if you skip a day.',
    descUr:
      'چاشت، اشراق، اوابین، نفلی روزے، قرآن اور نیکی کے کام۔ ہر چھوٹا عمل اضافی اجر دیتا ہے، چھوٹ جانے پر کوئی دباؤ نہیں۔',
    tone: 'text-accent bg-accent/15',
  },
] as const;

/**
 * Concise, skippable first-time introduction explaining Faraa'id, Sunnah, and Nawafil.
 */
export function FirstTimeIntro({ isUr, onComplete, onSkip }: FirstTimeIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="noor-card mx-auto max-w-3xl overflow-hidden p-5 sm:p-8"
      role="region"
      aria-labelledby="deen-intro-title"
    >
      {/* Header row with Skip */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-primary">
            {isUr ? 'میرا دینی سفر · تعارف' : 'Welcome to My Deen Journey'}
          </p>
          <h2
            id="deen-intro-title"
            className={
              isUr
                ? 'font-urdu mt-1 text-2xl font-bold leading-snug text-foreground sm:text-3xl'
                : 'mt-1 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl [text-wrap:balance]'
            }
          >
            {isUr
              ? 'اپنے روزانہ اعمال کو تین آسان حصوں میں سمجھیں'
              : 'Understand your daily worship in three clear parts'}
          </h2>
          <p
            className={
              isUr
                ? 'font-urdu mt-2 text-sm leading-relaxed text-muted-foreground'
                : 'mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground'
            }
          >
            {isUr
              ? 'ہر عبادت کی آسان وضاحت، طریقہ اور مستند حوالہ ایک ہی جگہ — اپنی رفتار سے آگے بڑھیں۔'
              : 'Every activity includes a simple explanation, how to perform it, and authentic references — move forward at your own pace.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap px-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          {isUr ? 'چھوڑیں' : 'Skip'}
        </button>
      </div>

      {/* Subtle decorative geometric emblem (custom SVG, theme-aware) */}
      <div className="my-5 flex items-center justify-center" aria-hidden="true">
        <svg width="220" height="44" viewBox="0 0 220 44" fill="none" className="text-primary/35">
          <line x1="0" y1="22" x2="78" y2="22" stroke="currentColor" strokeWidth="1" />
          <g transform="translate(110 22)">
            <rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" stroke="currentColor" strokeWidth="1.2" />
            <rect x="-8" y="-8" width="16" height="16" stroke="currentColor" strokeWidth="1.2" />
            <circle r="3" fill="currentColor" />
          </g>
          <line x1="142" y1="22" x2="220" y2="22" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* 3 Pillars */}
      <div className="divide-y divide-border/70 sm:grid sm:grid-cols-3 sm:gap-5 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
        {PILLARS.map((p) => (
          <div key={p.id} className="py-4 sm:px-3 sm:py-1 first:sm:ps-0 last:sm:pe-0">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${p.tone}`}>
                <i className={`${p.icon} text-xl`} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground tabular-nums">
                  {p.num} · {isUr ? p.roleUr : p.roleEn}
                </p>
                <h3
                  className={
                    isUr
                      ? 'font-urdu text-base font-bold text-foreground'
                      : 'font-display text-base font-bold text-foreground'
                  }
                >
                  {isUr ? p.titleUr : p.titleEn}
                </h3>
              </div>
            </div>
            <p
              className={
                isUr
                  ? 'font-urdu mt-2.5 text-xs leading-[1.9] text-muted-foreground'
                  : 'mt-2.5 text-xs leading-relaxed text-muted-foreground'
              }
            >
              {isUr ? p.descUr : p.descEn}
            </p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-2.5 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          {isUr
            ? 'آپ جب چاہیں ڈیش بورڈ پر "رہنما" بٹن سے یہ تعارف دوبارہ دیکھ سکتے ہیں۔'
            : 'You can reopen this quick guide anytime from the dashboard.'}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onSkip}
            className="noor-btn-ghost min-h-[44px] w-full whitespace-nowrap sm:w-auto"
          >
            {isUr ? 'ابھی نہیں' : 'Skip for now'}
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="noor-btn-primary min-h-[44px] w-full whitespace-nowrap sm:w-auto"
          >
            {isUr ? 'اپنا سفر شروع کریں' : 'Start My Journey'}
            <i className="ri-arrow-right-line rtl:rotate-180" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
