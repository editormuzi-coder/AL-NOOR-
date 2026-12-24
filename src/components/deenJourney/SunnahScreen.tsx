import { Link } from 'react-router-dom';
import { useApp } from '@/src/context/AppContext';
import { SUNNAH_PRAYER_ITEMS, VERIFIED_HADITH_QUOTES } from '@/src/lib/deenJourneyData';
import { CLEANLINESS_SUNNAH_TIPS } from '@/src/lib/deenJourneyGuides';
import type { DayRecord, DaySummary, WitrTiming } from '@/src/lib/deenJourneyStore';
import { ProgressRing } from './ProgressRing';

interface SunnahScreenProps {
  record: DayRecord;
  summary: DaySummary;
  onToggleSunnah: (id: string, rakahs?: number) => void;
  onChangeRakahs: (id: string, rakahs: number) => void;
  onSetWitrTiming: (timing: WitrTiming) => void;
  onGoToSadaqah: () => void;
  onGoToTahajjud: () => void;
}

export function SunnahScreen({
  record,
  summary,
  onToggleSunnah,
  onChangeRakahs,
  onSetWitrTiming,
  onGoToSadaqah,
  onGoToTahajjud,
}: SunnahScreenProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';

  const rawatib = SUNNAH_PRAYER_ITEMS.filter((x) => x.group === 'rawatib');
  const witrItem = SUNNAH_PRAYER_ITEMS.find((x) => x.id === 'nafl_witr');
  const additional = SUNNAH_PRAYER_ITEMS.filter(
    (x) => x.group === 'sunnah_nafl' && x.id !== 'nafl_witr'
  );
  const rawatibHadith = VERIFIED_HADITH_QUOTES.find((q) => q.id === 'hq_rawatib');

  const witrDone = Boolean(record.sunnah.nafl_witr);
  const witrRakahs = record.sunnahRakahs.nafl_witr ?? witrItem?.defaultRakahs ?? 3;
  const witrTiming: WitrTiming = record.witrTiming ?? 'after_isha';

  return (
    <div className="space-y-5">
      {/* Top summary */}
      <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[11px] font-bold tracking-wide text-accent">
            {isUr ? 'سنن اور نوافل · روزانہ اجر بڑھائیں' : 'Sunnah & Nawafil · Enrich Your Day'}
          </p>
          <h2
            className={
              isUr
                ? 'font-urdu mt-1 text-xl font-bold text-foreground'
                : 'mt-1 font-display text-2xl font-bold text-foreground'
            }
          >
            {isUr ? 'سنن، وتر اور نوافل' : 'Sunnah, Witr & Nawafil'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {isUr
              ? 'فرض نمازوں سے الگ۔ اپنی سہولت اور استطاعت کے مطابق ایک خوبصورت سنت اپنے معمول میں شامل کریں۔'
              : 'Tracked separately from Faraiz. Add a beautiful Sunnah to your routine and increase your daily rewards.'}
          </p>
        </div>

        <ProgressRing
          value={summary.rawatib.pct}
          size={100}
          stroke={9}
          label={`${summary.rawatib.done}/${summary.rawatib.total}`}
          sublabel={isUr ? 'سننِ مؤکدہ' : 'Rawatib'}
        />
      </div>

      {/* Section 1: 12 Rak'ahs Sunnah Rawatib (Sunnah Muakkadah) */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h3
            className={
              isUr
                ? 'font-urdu text-base font-bold text-foreground'
                : 'font-display text-base font-bold text-foreground'
            }
          >
            {isUr ? '۱۲ رکعت سننِ مؤکدہ (رواتب)' : '12 Rak‘ahs Sunnah Mu’akkadah (Rawatib)'}
          </h3>
          <span className="text-[11px] font-medium text-muted-foreground">
            Sahih Muslim 728a · 725a
          </span>
        </div>

        <div className="grid gap-2.5">
          {rawatib.map((item) => {
            const done = Boolean(record.sunnah[item.id]);
            return (
              <div
                key={item.id}
                className={`rounded-panel border p-4 transition-colors ${
                  done
                    ? 'border-primary/45 bg-primary/6'
                    : 'border-border bg-card hover:border-primary/35'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                        done ? 'bg-primary text-primary-foreground' : 'bg-surface text-primary'
                      }`}
                    >
                      <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-sm font-bold text-foreground">
                          {isUr ? item.name.ur : item.name.en}
                        </span>
                        <span className="text-xs font-semibold text-primary tabular-nums">
                          {item.rakahs} {isUr ? 'رکعت' : 'Rak‘ahs'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {isUr ? item.timing.ur : item.timing.en}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {item.reference} · {item.grading}
                      </p>
                      {item.fiqhNote && (
                        <p className="mt-1.5 text-[11px] leading-relaxed text-foreground/80">
                          {isUr ? item.fiqhNote.ur : item.fiqhNote.en}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSunnah(item.id, Number(item.rakahs) || undefined)}
                    aria-pressed={done}
                    className={`min-h-[44px] shrink-0 !px-3.5 !text-xs ${
                      done ? 'noor-btn-primary' : 'noor-btn-ghost'
                    }`}
                  >
                    {done
                      ? isUr
                        ? 'مکمل'
                        : 'Done'
                      : isUr
                        ? 'درج کریں'
                        : 'Mark'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Advanced Witr Tracking Card */}
      {witrItem && (
        <section
          className={`rounded-panel border p-5 transition-colors ${
            witrDone ? 'border-primary/45 bg-primary/6' : 'border-border bg-card'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold tracking-wide text-primary">
                {isUr
                  ? 'احناف کے نزدیک واجب · جمہور کے نزدیک سنتِ مؤکدہ'
                  : 'Wajib (Hanafi) · Sunnah Mu’akkadah (Majority)'}
              </p>
              <h3 className="mt-0.5 font-display text-lg font-bold text-foreground">
                {isUr ? witrItem.name.ur : witrItem.name.en}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {isUr ? witrItem.fiqhNote?.ur : witrItem.fiqhNote?.en}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleSunnah('nafl_witr', witrRakahs)}
              aria-pressed={witrDone}
              className={`min-h-[44px] shrink-0 !px-4 !text-xs ${
                witrDone ? 'noor-btn-primary' : 'noor-btn-ghost'
              }`}
            >
              {witrDone
                ? isUr
                  ? `مکمل (${witrRakahs})`
                  : `Prayed (${witrRakahs})`
                : isUr
                  ? 'وتر درج کریں'
                  : 'Log Witr'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-muted-foreground rtl:ml-1 rtl:mr-0">
                {isUr ? 'رکعات:' : 'Rak‘ahs:'}
              </span>
              {(witrItem.rakahOptions ?? [1, 3, 5, 7, 9]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onChangeRakahs('nafl_witr', opt)}
                  aria-pressed={witrRakahs === opt}
                  className={`min-h-[38px] min-w-[38px] cursor-pointer rounded-btn border text-xs font-bold tabular-nums transition-colors ${
                    witrRakahs === opt
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface text-foreground hover:border-primary/40'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-btn border border-border bg-surface p-0.5">
              {(
                [
                  { id: 'after_isha', en: 'After Isha', ur: 'عشاء کے بعد' },
                  { id: 'after_tahajjud', en: 'After Tahajjud', ur: 'تہجد کے بعد' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSetWitrTiming(t.id)}
                  className={`min-h-[36px] cursor-pointer rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                    witrTiming === t.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isUr ? t.ur : t.en}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2.5 text-[11px] text-muted-foreground">
            {witrItem.reference} · {witrItem.grading}
          </p>
        </section>
      )}

      {/* Verified Hadith for 12 Rawatib */}
      {rawatibHadith && (
        <div className="rounded-panel border border-border bg-surface/80 p-4">
          <p className="text-[11px] font-bold text-primary">
            {rawatibHadith.book} · {rawatibHadith.reference} · {rawatibHadith.grading}
          </p>
          <p className="font-arabic mt-2 text-lg leading-[2] text-foreground" dir="rtl">
            {rawatibHadith.arabic}
          </p>
          <p
            className={
              isUr
                ? 'font-urdu mt-1.5 text-xs leading-[1.9] text-muted-foreground'
                : 'mt-1.5 text-xs leading-relaxed text-muted-foreground'
            }
          >
            {isUr ? rawatibHadith.translation.ur : rawatibHadith.translation.en}
          </p>
        </div>
      )}

      {/* Section 2: Nawafil & Additional Sunnah */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h3
            className={
              isUr
                ? 'font-urdu text-base font-bold text-foreground'
                : 'font-display text-base font-bold text-foreground'
            }
          >
            {isUr ? 'نوافل اور مستحب نمازیں' : 'Nawafil & Recommended Prayers'}
          </h3>
          <span className="text-[11px] font-medium text-muted-foreground">
            {isUr ? 'اضافی خیر اور قرب کا ذریعہ' : 'Make room for extra good deeds'}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {additional.map((item) => {
            const done = Boolean(record.sunnah[item.id]);
            const selectedRakahs =
              record.sunnahRakahs[item.id] ?? item.defaultRakahs ?? 2;
            const isTahajjud = item.id === 'nafl_tahajjud';
            const classLabel =
              item.classification === 'sunnah'
                ? isUr
                  ? 'مسنون'
                  : 'Sunnah'
                : isUr
                  ? 'نفل'
                  : 'Nafl';

            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-3 rounded-panel border p-4 transition-colors ${
                  done
                    ? 'border-primary/45 bg-primary/6'
                    : 'border-border bg-card hover:border-primary/35'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      done ? 'bg-primary text-primary-foreground' : 'bg-surface text-accent'
                    }`}
                  >
                    <i className={`${done ? 'ri-check-line' : item.icon} text-lg`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="text-sm font-bold text-foreground">
                        {isUr ? item.name.ur : item.name.en}
                      </span>
                      <span className="text-[11px] font-semibold text-primary tabular-nums">
                        {classLabel} · {item.rakahs}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {isUr ? item.timing.ur : item.timing.en}
                    </p>
                    {item.fiqhNote && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-foreground/85">
                        {isUr ? item.fiqhNote.ur : item.fiqhNote.en}
                      </p>
                    )}
                    <p className="mt-1.5 text-[11px] font-medium text-muted-foreground">
                      {item.reference} · {item.grading}
                    </p>
                  </div>
                </div>

                {item.rakahOptions && item.rakahOptions.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
                    <span className="mr-1 text-[11px] font-semibold text-muted-foreground rtl:ml-1 rtl:mr-0">
                      {isUr ? 'رکعات:' : 'Rak‘ahs:'}
                    </span>
                    {item.rakahOptions.map((opt) => {
                      const active = selectedRakahs === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onChangeRakahs(item.id, opt)}
                          aria-pressed={active}
                          className={`min-h-[34px] min-w-[34px] cursor-pointer rounded-lg border px-2 text-xs font-bold tabular-nums transition-colors ${
                            active
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-surface text-foreground hover:border-primary/40'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSunnah(item.id, selectedRakahs)}
                    aria-pressed={done}
                    className={
                      done
                        ? 'noor-btn-primary min-h-[44px] flex-1 !text-xs'
                        : 'noor-btn-ghost min-h-[44px] flex-1 !text-xs'
                    }
                  >
                    <i className={done ? 'ri-check-line' : 'ri-add-line'} />
                    {done
                      ? isUr
                        ? `مکمل (${selectedRakahs})`
                        : `Completed (${selectedRakahs})`
                      : isUr
                        ? `درج کریں (${selectedRakahs})`
                        : `Log ${selectedRakahs} Rak‘ahs`}
                  </button>
                  {isTahajjud && (
                    <button
                      type="button"
                      onClick={onGoToTahajjud}
                      className="noor-btn-ghost min-h-[44px] shrink-0 !px-3 !text-xs"
                      title={isUr ? 'تہجد تفصیل' : 'Open Tahajjud'}
                    >
                      <i className="ri-arrow-right-up-line" />
                    </button>
                  )}
                  {item.linkedSadaqahKey === 'duha' && (
                    <button
                      type="button"
                      onClick={onGoToSadaqah}
                      title={isUr ? '۳۶۰° صدقہ دیکھیں' : 'View 360° Sadaqah'}
                      className="noor-btn-ghost min-h-[44px] shrink-0 !px-3 !text-xs"
                    >
                      <i className="ri-heart-3-line" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cleanliness & Everyday Sunnah Practices */}
      <section className="noor-card space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              className={
                isUr
                  ? 'font-urdu text-base font-bold text-foreground'
                  : 'font-display text-base font-bold text-foreground'
              }
            >
              {isUr ? 'پاکیزگی اور روزمرہ مسنون آداب' : 'Cleanliness & Daily Sunnah'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isUr
                ? 'طہارت، مسواک اور روزمرہ کی مسنون عادات۔'
                : 'Taharah, Siwak, and everyday Prophetic etiquette.'}
            </p>
          </div>
          <Link
            to="/library/duas"
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            {isUr ? 'مسنون دعائیں' : 'Masnoon Duas'}
            <i className="ri-arrow-right-up-line" />
          </Link>
        </div>

        <div className="divide-y divide-border/60 border-t border-border/65">
          {CLEANLINESS_SUNNAH_TIPS.map((tip) => (
            <div key={tip.id} className="space-y-0.5 py-2.5 last:pb-0">
              <p className="text-xs font-bold text-foreground">
                {isUr ? tip.title.ur : tip.title.en}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {isUr ? tip.detail.ur : tip.detail.en}
              </p>
              <p className="text-[11px] font-medium text-primary">{tip.reference}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
