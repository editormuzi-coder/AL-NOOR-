import { useApp } from '@/src/context/AppContext';
import { SADAQAH_EXAMPLES } from '@/src/lib/deenJourneyData';
import type { DayRecord, DaySummary } from '@/src/lib/deenJourneyStore';

interface Sadaqah360ScreenProps {
  record: DayRecord;
  summary: DaySummary;
  onToggleSadaqah: (id: string) => void;
}

export function Sadaqah360Screen({
  record,
  summary,
  onToggleSadaqah,
}: Sadaqah360ScreenProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';

  const duhaItem = SADAQAH_EXAMPLES.find((s) => s.id === 'sd_duha') ?? SADAQAH_EXAMPLES[0];
  const dhikrItems = SADAQAH_EXAMPLES.filter((s) => s.kind === 'dhikr');
  const actionItems = SADAQAH_EXAMPLES.filter((s) => s.kind === 'action');
  const duhaDone = summary.sadaqah.duhaDone;

  return (
    <div className="space-y-5">
      {/* Authentic educational framing (NOT a 360-item checklist) */}
      <div className="noor-card p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {isUr ? 'مسنون مفہوم اور رہنمائی' : 'Authentic Guidance'}
        </p>
        <h2
          className={
            isUr
              ? 'font-urdu mt-1 text-xl font-bold text-foreground'
              : 'mt-1 font-display text-2xl font-bold text-foreground'
          }
        >
          {isUr ? '۳۶۰° روزانہ صدقہ' : '360° Daily Sadaqah'}
        </h2>
        <p
          className={
            isUr
              ? 'font-urdu mt-2 text-sm leading-[1.9] text-muted-foreground'
              : 'mt-2 text-sm leading-relaxed text-muted-foreground'
          }
        >
          {isUr
            ? 'صحیح مسلم 1007a اور صحیح البخاری 2989 کے مطابق انسان کے جسم میں ۳۶۰ جوڑ ہیں اور ہر صبح ان پر صدقہ و شکر واجب ہے — یہ ۳۶۰ ٹک باکسز کی فہرست نہیں، بلکہ دن بھر کے ذکر، اچھی بات، کسی کی مدد اور خیر خواہی کی ترغیب ہے۔'
            : 'According to Sahih Muslim 1007a and Sahih al-Bukhari 2989, every human has 360 joints upon which daily charity of gratitude is due. This is NOT a 360-item checklist — it is a gentle reminder to fill your day with dhikr, kindness, and service.'}
        </p>
        <p className="mt-2 text-[11px] font-medium text-muted-foreground">
          Sahih Muslim 1007a · Sahih Muslim 1006 · Sahih al-Bukhari 2989 · Sahih Muslim 720
        </p>
      </div>

      {/* Prominent Duha 2 Rak'ahs sufficiency card */}
      <button
        type="button"
        onClick={() => onToggleSadaqah(duhaItem.id)}
        aria-pressed={duhaDone}
        className={`flex w-full cursor-pointer flex-col gap-3 rounded-panel border p-5 text-start transition-all sm:flex-row sm:items-center sm:justify-between ${
          duhaDone
            ? 'border-primary bg-primary/10'
            : 'border-accent/45 bg-accent/8 hover:border-primary/50'
        }`}
      >
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
              duhaDone ? 'bg-primary text-primary-foreground' : 'bg-accent/20 text-accent'
            }`}
          >
            <i className={`${duhaDone ? 'ri-check-line' : 'ri-sun-line'} text-2xl`} />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
              Sahih Muslim 720 · {isUr ? 'تمام جوڑوں کے لیے کافی' : 'Suffices for all joints'}
            </p>
            <h3
              className={
                isUr
                  ? 'font-urdu mt-0.5 text-base font-bold text-foreground'
                  : 'mt-0.5 font-display text-lg font-bold text-foreground'
              }
            >
              {isUr ? duhaItem.title.ur : duhaItem.title.en}
            </h3>
            {duhaItem.arabic && (
              <p className="font-arabic mt-1 text-base text-foreground/90" dir="rtl">
                {duhaItem.arabic}
              </p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">
              {isUr ? duhaItem.description.ur : duhaItem.description.en}
            </p>
          </div>
        </div>

        <span
          className={`flex min-h-[44px] shrink-0 items-center justify-center rounded-btn border px-4 text-xs font-bold ${
            duhaDone
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-foreground'
          }`}
        >
          {duhaDone
            ? isUr
              ? 'ادا ہوگئی'
              : 'Prayed'
            : isUr
              ? 'چاشت درج کریں'
              : 'Log Duha'}
        </span>
      </button>

      {/* Dhikr acts of charity */}
      <section className="space-y-2.5">
        <h3
          className={
            isUr
              ? 'font-urdu px-1 text-base font-bold text-foreground'
              : 'px-1 font-display text-base font-bold text-foreground'
          }
        >
          {isUr ? 'ذکر کے ذریعے صدقہ' : 'Charity Through Dhikr'}
        </h3>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {dhikrItems.map((item) => {
            const done = record.sadaqahIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleSadaqah(item.id)}
                aria-pressed={done}
                className={`flex min-h-[72px] cursor-pointer items-center gap-3 rounded-panel border p-3.5 text-start transition-all ${
                  done
                    ? 'border-primary/45 bg-primary/8'
                    : 'border-border bg-card hover:border-primary/35 hover:bg-surface'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    done ? 'bg-primary text-primary-foreground' : 'bg-surface text-primary'
                  }`}
                >
                  <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-foreground">
                      {isUr ? item.title.ur : item.title.en}
                    </span>
                    {item.arabic && (
                      <span className="font-arabic text-sm text-primary" dir="rtl">
                        {item.arabic}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{item.reference}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Everyday kindness actions */}
      <section className="space-y-2.5">
        <h3
          className={
            isUr
              ? 'font-urdu px-1 text-base font-bold text-foreground'
              : 'px-1 font-display text-base font-bold text-foreground'
          }
        >
          {isUr ? 'روزمرہ خیر اور حسنِ سلوک' : 'Everyday Acts of Charity'}
        </h3>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {actionItems.map((item) => {
            const done = record.sadaqahIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleSadaqah(item.id)}
                aria-pressed={done}
                className={`flex min-h-[76px] cursor-pointer items-center gap-3 rounded-panel border p-3.5 text-start transition-all ${
                  done
                    ? 'border-primary/45 bg-primary/8'
                    : 'border-border bg-card hover:border-primary/35 hover:bg-surface'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    done ? 'bg-primary text-primary-foreground' : 'bg-surface text-accent'
                  }`}
                >
                  <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">
                    {isUr ? item.title.ur : item.title.en}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {isUr ? item.description.ur : item.description.en}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-muted-foreground">
                    {item.reference}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
