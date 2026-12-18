import { Link } from 'react-router-dom';
import type { Lang } from '@/src/data/coreMeta';
import type { HijriCalendarMethod } from '@/src/lib/prayerMath';
import { getTodayLocalDateKey, type ZakatFormState } from '@/src/lib/zakatEngine';
import { convertGregorianKeyToHijriDisplay, zt } from './zakatI18n';
import { StepHeader } from './ZakatShared';

export function ZakatStartScreen({
  lang,
  hasSavedDraft,
  onStart,
  onResetAndStart,
}: {
  lang: Lang;
  hasSavedDraft: boolean;
  onStart: () => void;
  onResetAndStart: () => void;
}) {
  return (
    <div className="noor-card space-y-5 p-5 sm:p-6">
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-2xl text-primary">
          <i className="ri-hand-coin-line" />
        </div>
        <h2 className="noor-title text-xl font-bold text-foreground sm:text-2xl">
          {zt(lang, {
            en: 'Calculate Your Zakat',
            ur: 'اپنی زکوۃ کا حساب لگائیں',
            roman: 'Apni Zakat ka hisab lagayein',
          })}
        </h2>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
          {zt(lang, {
            en: 'Find out how much Zakat you need to pay.',
            ur: 'آسان مرحلہ وار سوالات کے ذریعے معلوم کریں کہ آپ پر کتنی زکوۃ واجب ہے۔',
            roman: 'Asan marhala-war sawalon se maloom karein ke aap par kitni Zakat wajib hai.',
          })}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface/70 p-4">
        <p className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground sm:text-sm">
          <i className="ri-checkbox-circle-line mt-0.5 shrink-0 text-base text-primary" />
          <span>
            {zt(lang, {
              en: 'Keep your gold, savings, business details and relevant debts ready.',
              ur: 'اپنے سونے چاندی، نقد رقم و بینک بیلنس، کاروباری تفصیل اور واجب الادا قرضوں کی معلومات تیار رکھیں۔',
              roman: 'Apna sona chandi, bank savings, karobari maloomat aur qarz ki tafseel tayyar rakhein.',
            })}
          </span>
        </p>
        <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <i className="ri-shield-check-line text-primary" />
            <span>
              {zt(lang, {
                en: 'Private — saved only on your device',
                ur: 'مکمل رازداری — ڈیٹا صرف آپ کے فون میں رہتا ہے',
                roman: 'Mukammal razdari — data sirf aap ke phone mein rehta hai',
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-skip-forward-mini-line text-primary" />
            <span>
              {zt(lang, {
                en: 'Skip anything you do not own',
                ur: 'جو چیز آپ کے پاس نہیں اسے فوراً چھوڑ دیں',
                roman: 'Jo cheez aap ke paas nahi usay foran chhor dein',
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onStart}
          className="noor-btn-primary min-h-[50px] w-full justify-center text-sm font-bold"
        >
          <i className="ri-play-circle-line text-lg" />
          <span>
            {hasSavedDraft
              ? zt(lang, {
                  en: 'Continue Saved Calculation',
                  ur: 'محفوظ حساب جاری رکھیں',
                  roman: 'Mehfooz hisab jari rakhein',
                })
              : zt(lang, {
                  en: 'Start Calculation',
                  ur: 'حساب شروع کریں',
                  roman: 'Hisab Shuru Karein',
                })}
          </span>
        </button>

        {hasSavedDraft && (
          <button
            type="button"
            onClick={onResetAndStart}
            className="noor-btn-ghost min-h-[46px] w-full justify-center border border-border text-xs font-semibold"
          >
            <i className="ri-refresh-line" />
            <span>
              {zt(lang, {
                en: 'Start a Fresh Calculation',
                ur: 'نیا حساب صفر سے شروع کریں',
                roman: 'Naya hisab zero se shuru karein',
              })}
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-center pt-1">
        <Link
          to="/library/fiqh/zakat"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          <i className="ri-book-open-line" />
          <span>
            {zt(lang, {
              en: 'Learn more about Zakat rules in Library',
              ur: 'لائبریری میں زکوۃ کے شرعی احکام پڑھیں',
              roman: 'Library mein Zakat ke sharai ahkam parhein',
            })}
          </span>
        </Link>
      </div>
    </div>
  );
}

export function ZakatDateStep({
  lang,
  form,
  onChange,
  hijriMethod,
  hijriAdjustment,
  totalSteps,
}: {
  lang: Lang;
  form: ZakatFormState;
  onChange: (patch: Partial<ZakatFormState>) => void;
  hijriMethod: HijriCalendarMethod;
  hijriAdjustment: number;
  totalSteps: number;
}) {
  const { hijriFormatted, gregorianFormatted } = convertGregorianKeyToHijriDisplay(
    form.zakatDateGregorian,
    hijriMethod,
    hijriAdjustment,
    lang
  );

  const title = zt(lang, {
    en: 'Select Your Zakat Date',
    ur: 'اپنی زکوۃ کی تاریخ منتخب کریں',
    roman: 'Apni Zakat ki tareekh chunein',
  });
  const description = zt(lang, {
    en: 'This is the date on which we calculate the wealth you own.',
    ur: 'یہ وہ تاریخ ہے جس دن آپ کی ملکیت میں موجود مال پر زکوۃ کا حساب لگایا جاتا ہے۔',
    roman: 'Yeh woh tareekh hai jis din aap ki milkiyat mein mojood maal ka hisab lagaya jata hai.',
  });

  return (
    <div className="noor-card space-y-4 p-4 sm:p-5">
      <StepHeader
        lang={lang}
        stepNumber={1}
        totalSteps={totalSteps}
        title={title}
        description={description}
        listenText={`${title}. ${description}`}
      />

      <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
          {zt(lang, {
            en: 'Selected Hijri & Gregorian Date',
            ur: 'منتخب ہجری اور عیسوی تاریخ',
            roman: 'Chuni hui Hijri aur Eeswi tareekh',
          })}
        </p>
        <p className="mt-1 text-lg font-bold text-foreground sm:text-xl">{hijriFormatted}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{gregorianFormatted}</p>
      </div>

      <div className="space-y-2 rounded-xl border border-border bg-surface/65 p-3.5">
        <label htmlFor="zakat-date-input" className="noor-label text-xs font-bold">
          {zt(lang, {
            en: 'Choose Date (Gregorian — Hijri updates automatically)',
            ur: 'تاریخ منتخب کریں (ہجری تاریخ خودکار تبدیل ہو گی)',
            roman: 'Tareekh chunein (Hijri tareekh khud-ba-khud update hogi)',
          })}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            id="zakat-date-input"
            type="date"
            value={form.zakatDateGregorian}
            onChange={(e) => {
              const val = e.target.value;
              if (val) {
                onChange({ zakatDateGregorian: val, zakatDateConfirmed: true });
              }
            }}
            className="noor-input min-h-[46px] flex-1 font-display text-sm font-semibold"
            dir="ltr"
          />
          <button
            type="button"
            onClick={() =>
              onChange({
                zakatDateGregorian: getTodayLocalDateKey(),
                zakatDateConfirmed: true,
              })
            }
            className="noor-btn-ghost min-h-[46px] border border-border px-3 text-xs font-semibold"
          >
            {zt(lang, { en: 'Use Today', ur: 'آج کی تاریخ', roman: 'Aaj ki tareekh' })}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border/70 bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
        <i className="ri-information-line mr-1.5 text-primary" />
        {zt(lang, {
          en: 'Your Zakat year (Hawl) is based on one lunar year from the day your savings first crossed Nisab — it does not have to be 1 Ramadan unless that is your Zakat anniversary.',
          ur: 'زکوۃ کا سال (حول) اس دن سے ایک قمری سال پورا ہونے پر گنا جاتا ہے جب آپ کا مال پہلی بار نصاب تک پہنچا ہو؛ یہ ضروری نہیں کہ ہر شخص یکم رمضان ہی کو حساب کرے۔',
          roman: 'Zakat ka saal (Hawl) us din se aik qamri saal poora hone par gina jata hai jab maal pehli baar Nisab tak pohancha ho; 1 Ramadan zaroori nahi.',
        })}
      </div>
    </div>
  );
}
