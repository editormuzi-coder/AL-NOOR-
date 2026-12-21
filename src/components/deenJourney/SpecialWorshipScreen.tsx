import { useApp } from '@/src/context/AppContext';
import {
  SPECIAL_WORSHIP_ITEMS,
  type SpecialWorshipCategory,
} from '@/src/lib/deenJourneyData';
import type { DayRecord } from '@/src/lib/deenJourneyStore';

interface SpecialWorshipScreenProps {
  record: DayRecord;
  onToggleSpecial: (id: string) => void;
}

const SECTION_META: Record<
  SpecialWorshipCategory,
  { en: string; ur: string; icon: string }
> = {
  friday: { en: 'Friday (Jumu‘ah) Sunnahs', ur: 'جمعہ کے مسنون اعمال', icon: 'ri-sparkling-2-line' },
  weekly_fast: { en: 'Weekly Sunnah Fasting', ur: 'ہفتہ وار مسنون روزے', icon: 'ri-contrast-2-line' },
  monthly_fast: { en: 'Monthly White Days (Ayyam al-Beed)', ur: 'ماہانہ ایامِ بیض کے روزے', icon: 'ri-moon-clear-line' },
  ongoing: { en: 'Ongoing Beneficial Worship', ur: 'مسلسل خیر اور علم کے اعمال', icon: 'ri-seedling-line' },
};

export function SpecialWorshipScreen({
  record,
  onToggleSpecial,
}: SpecialWorshipScreenProps) {
  const { lang, islamicDate } = useApp();
  const isUr = lang === 'ur';
  const dow = new Date().getDay(); // 5=Fri, 1=Mon, 4=Thu
  const hijriDay = Number(islamicDate.day);
  const isAyyamBeed = hijriDay >= 13 && hijriDay <= 15;

  const isHighlightedToday = (cat: SpecialWorshipCategory, id: string): boolean => {
    if (cat === 'friday' && dow === 5) return true;
    if (id === 'sp_mon_fast' && dow === 1) return true;
    if (id === 'sp_thu_fast' && dow === 4) return true;
    if (cat === 'monthly_fast' && isAyyamBeed) return true;
    return false;
  };

  const categories: SpecialWorshipCategory[] = ['friday', 'weekly_fast', 'monthly_fast', 'ongoing'];

  return (
    <div className="space-y-5">
      <div className="noor-card p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
          {isUr ? 'مخصوص و موسمی عبادات' : 'Periodic & Recommended Worship'}
        </p>
        <h2
          className={
            isUr
              ? 'font-urdu mt-1 text-xl font-bold text-foreground'
              : 'mt-1 font-display text-2xl font-bold text-foreground'
          }
        >
          {isUr ? 'خصوصی اور ہفتہ وار عبادات' : 'Special & Periodic Worship'}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {isUr
            ? 'یہ تمام اعمال آپ کے روزانہ اجر میں اضافے کے لیے مسنون اور مستحب ہیں — اپنی آسانی کے مطابق شامل کریں۔'
            : 'These recommended practices help enrich your week and increase your daily rewards — add them whenever you can.'}
        </p>
        {(dow === 5 || dow === 1 || dow === 4 || isAyyamBeed) && (
          <p className="mt-2 text-xs font-semibold text-primary">
            {dow === 5
              ? isUr
                ? 'آج جمعہ ہے — سورۃ الکہف اور درود شریف کا اہتمام کریں۔'
                : 'Today is Friday — Jumu‘ah Sunnahs are highlighted below.'
              : dow === 1
                ? isUr
                  ? 'آج پیر ہے — نفلی روزے کی سنت نیچے نمایاں ہے۔'
                  : 'Today is Monday — voluntary fasting is highlighted below.'
                : dow === 4
                  ? isUr
                    ? 'آج جمعرات ہے — نفلی روزے کی سنت نیچے نمایاں ہے۔'
                    : 'Today is Thursday — voluntary fasting is highlighted below.'
                  : isUr
                    ? `آج ہجری مہینے کی ${hijriDay} تاریخ ہے — ایامِ بیض۔`
                    : `Today is Hijri day ${hijriDay} — Ayyam al-Beed window.`}
          </p>
        )}
      </div>

      {categories.map((cat) => {
        const items = SPECIAL_WORSHIP_ITEMS.filter((x) => x.category === cat);
        const meta = SECTION_META[cat];
        return (
          <section key={cat} className="space-y-2.5">
            <h3
              className={
                isUr
                  ? 'font-urdu px-1 text-base font-bold text-foreground'
                  : 'px-1 font-display text-base font-bold text-foreground'
              }
            >
              {isUr ? meta.ur : meta.en}
            </h3>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {items.map((item) => {
                const done = record.specialWorshipIds.includes(item.id);
                const todayHint = isHighlightedToday(cat, item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleSpecial(item.id)}
                    aria-pressed={done}
                    className={`flex min-h-[108px] cursor-pointer flex-col justify-between gap-2.5 rounded-panel border p-4 text-start transition-all ${
                      done
                        ? 'border-primary/45 bg-primary/8'
                        : todayHint
                          ? 'border-accent/50 bg-accent/8 hover:border-primary/50'
                          : 'border-border bg-card hover:border-primary/35 hover:bg-surface'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          done
                            ? 'bg-primary text-primary-foreground'
                            : todayHint
                              ? 'bg-accent/20 text-accent'
                              : 'bg-surface text-primary'
                        }`}
                      >
                        <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-foreground">
                          {isUr ? item.title.ur : item.title.en}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isUr ? item.subtitle.ur : item.subtitle.en}
                        </p>
                        <p className="mt-1 text-[11px] text-foreground/80">
                          {isUr ? item.timingNote.ur : item.timingNote.en}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
                      <span className="truncate">
                        {item.reference} · {item.grading}
                      </span>
                      <span className={`shrink-0 font-bold ${done ? 'text-primary' : 'text-foreground'}`}>
                        {done
                          ? isUr
                            ? 'مکمل'
                            : 'Done'
                          : todayHint
                            ? isUr
                              ? 'آج'
                              : 'Today'
                            : isUr
                              ? 'درج'
                              : 'Log'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
