import { useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  ASRS_SUNNAH_GUIDANCE,
  FARZ_SALAH_ITEMS,
  SPECIAL_WORSHIP_ITEMS,
  SUNNAH_PRAYER_ITEMS,
  VERIFIED_HADITH_QUOTES,
  type AzkarCategoryId,
  type FarzSalahId,
} from '@/src/lib/deenJourneyData';
import {
  getFarzSalahDisplayMeta,
  type DayRecord,
  type DaySummary,
  type SalahMode,
  type WitrTiming,
} from '@/src/lib/deenJourneyStore';
import {
  CONDITIONAL_OBLIGATIONS,
  SALAH_GUIDE_SECTIONS,
} from '@/src/lib/deenJourneyGuides';
import { formatHHMMDisplay } from '@/src/lib/prayerAlarms';
import { ProgressRing } from './ProgressRing';

interface SalahScreenProps {
  record: DayRecord;
  summary: DaySummary;
  onToggleSalah: (id: FarzSalahId) => void;
  onSetSalahMode: (id: FarzSalahId, mode: SalahMode) => void;
  onSetSalahOnTime: (id: FarzSalahId, onTime: boolean) => void;
  onSetConditionalApplicable: (id: string, applicable: boolean) => void;
  onToggleConditionalDone: (id: string) => void;
  onToggleSunnah: (id: string, rakahs?: number) => void;
  onChangeSunnahRakahs: (id: string, rakahs: number) => void;
  onSetWitrTiming: (timing: WitrTiming) => void;
  onToggleSpecial: (id: string) => void;
  onOpenAzkar: (cat: AzkarCategoryId) => void;
  onGoToSunnah: () => void;
  onGoToTahajjud: () => void;
}

const WITR_OPTIONS = [1, 3, 5, 7, 9] as const;

export function SalahScreen({
  record,
  summary,
  onToggleSalah,
  onSetSalahMode,
  onSetSalahOnTime,
  onSetConditionalApplicable,
  onToggleConditionalDone,
  onToggleSunnah,
  onChangeSunnahRakahs,
  onSetWitrTiming,
  onToggleSpecial,
  onOpenAzkar,
  onGoToSunnah,
  onGoToTahajjud,
}: SalahScreenProps) {
  const { lang, times, place } = useApp();
  const isUr = lang === 'ur';
  const [expandedId, setExpandedId] = useState<FarzSalahId | null>(null);
  const [tab, setTab] = useState<'tracker' | 'guide'>('tracker');
  const [conditionalOpen, setConditionalOpen] = useState(false);
  const bardaynHadith = VERIFIED_HADITH_QUOTES.find((q) => q.id === 'hq_bardayn');

  const handleToggle = (id: FarzSalahId) => {
    const wasDone = Boolean(record.salah[id]);
    onToggleSalah(id);
    if (!wasDone) {
      setExpandedId(id);
    }
  };

  const getSunnahItem = (id: string) => SUNNAH_PRAYER_ITEMS.find((x) => x.id === id);

  return (
    <div className="space-y-4">
      {/* Header summary card */}
      <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[11px] font-bold tracking-wide text-primary">
            {summary.isFriday
              ? isUr
                ? 'فرض عبادت · آج جمعہ المبارک'
                : 'Faraiz · Friday Jumu‘ah Schedule'
              : isUr
                ? 'فرض عبادت · روزانہ کی بنیاد'
                : 'Faraiz · Daily Obligatory Worship'}
          </p>
          <h2
            className={
              isUr
                ? 'font-urdu mt-1 text-xl font-bold text-foreground'
                : 'mt-1 font-display text-2xl font-bold text-foreground'
            }
          >
            {summary.isFriday
              ? isUr
                ? 'پانچ فرض نمازیں (جمعہ سمیت)'
                : 'Five Daily Faraiz (incl. Jumu‘ah)'
              : isUr
                ? 'پانچوں فرض نمازیں'
                : 'Five Daily Faraiz'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {summary.isFriday
              ? isUr
                ? `${place.nameUr} · جمعہ ظہر کی جگہ شامل ہے — دونوں درج کرنے کی ضرورت نہیں`
                : `${place.name} · Jumu‘ah replaces Dhuhr today so you never log both`
              : isUr
                ? `${place.nameUr} · نماز مکمل کر کے متعلقہ سنت اور اذکار وہیں دیکھیں`
                : `${place.name} · Tap a prayer to log it and view its Sunnah & post-salah Azkar`}
          </p>
        </div>

        <ProgressRing
          value={summary.pillars.faraiz.pct}
          size={100}
          stroke={9}
          label={`${summary.pillars.faraiz.done}/${summary.pillars.faraiz.total}`}
          sublabel={summary.pillars.faraiz.complete ? (isUr ? 'مکمل' : 'Complete') : isUr ? 'فرض' : 'Faraiz'}
        />
      </div>

      {/* Sub-view tabs: Tracker vs Dedicated Salah Information Page */}
      <div className="flex gap-1.5 rounded-btn border border-border bg-surface p-1" role="tablist">
        {(
          [
            { id: 'tracker', en: 'Daily Prayers', ur: 'آج کی نمازیں', icon: 'ri-checkbox-circle-line' },
            { id: 'guide', en: 'Salah Guide & Virtues', ur: 'نماز کی اہمیت و فضائل', icon: 'ri-book-open-line' },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <i className={item.icon} />
              {isUr ? item.ur : item.en}
            </button>
          );
        })}
      </div>

      {tab === 'guide' ? (
        <div className="space-y-3.5">
          {SALAH_GUIDE_SECTIONS.map((sec) => (
            <section key={sec.id} className="noor-card space-y-3 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <i className={`${sec.icon} text-lg`} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    className={
                      isUr
                        ? 'font-urdu text-base font-bold text-foreground'
                        : 'font-display text-base font-bold text-foreground'
                    }
                  >
                    {isUr ? sec.title.ur : sec.title.en}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {isUr ? sec.summary.ur : sec.summary.en}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border/65 pt-3">
                {sec.items.map((entry, idx) => (
                  <div key={idx} className="space-y-1.5">
                    {entry.arabic && (
                      <p className="font-arabic text-right text-lg leading-[2.05] text-foreground" dir="rtl">
                        {entry.arabic}
                      </p>
                    )}
                    <p
                      className={
                        isUr
                          ? 'font-urdu text-sm leading-[1.9] text-foreground/90'
                          : 'text-sm leading-relaxed text-foreground/90'
                      }
                      dir={isUr ? 'rtl' : 'ltr'}
                    >
                      {isUr ? entry.text.ur : entry.text.en}
                    </p>
                    {entry.note && (
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {isUr ? entry.note.ur : entry.note.en}
                      </p>
                    )}
                    <p className="text-[11px] font-semibold text-primary">{entry.source}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <>
      {/* 5 Obligatory Prayers with intelligent context drawers */}
      <div className="space-y-2.5">
        {FARZ_SALAH_ITEMS.map((baseItem) => {
          const item = getFarzSalahDisplayMeta(baseItem.id, summary.dateKey);
          const isJumuah = item.id === 'dhuhr' && summary.isFriday;
          const checked = Boolean(record.salah[item.id]);
          const isExpanded = expandedId === item.id;
          const timeRaw = times[item.id];
          const formattedTime = timeRaw ? formatHHMMDisplay(timeRaw, lang) : '';
          const mode: SalahMode = record.salahMode[item.id] ?? (isJumuah ? 'congregation' : 'individual');

          return (
            <div
              key={item.id}
              className={`rounded-panel border transition-colors ${
                checked ? 'border-primary/45 bg-primary/6' : 'border-border bg-card'
              }`}
            >
              {/* Main row */}
              <div className="flex items-center gap-3 p-3.5 sm:p-4">
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-pressed={checked}
                  className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl transition-colors ${
                    checked
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-surface text-primary hover:bg-primary/12'
                  }`}
                  aria-label={checked ? `Unmark ${item.name.en}` : `Mark ${item.name.en} prayed`}
                >
                  <i className={`${checked ? 'ri-check-line' : item.icon} text-xl`} />
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="min-w-0 flex-1 cursor-pointer text-start"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span
                      className={
                        isUr
                          ? 'font-urdu text-base font-bold text-foreground'
                          : 'font-display text-base font-bold text-foreground'
                      }
                    >
                      {isUr ? item.name.ur : item.name.en}
                    </span>
                    <span className="font-arabic text-base text-muted-foreground" dir="rtl">
                      {item.arabic}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                    {item.rakahs} {isUr ? 'فرض' : 'Farz'}
                    {formattedTime ? ` · ${formattedTime}` : ''}
                    {checked && record.salahMode[item.id]
                      ? ` · ${
                          record.salahMode[item.id] === 'congregation'
                            ? isUr
                              ? 'باجماعت'
                              : 'Congregation'
                            : isUr
                              ? 'انفرادی'
                              : 'Alone'
                        }`
                      : ''}
                  </p>
                </button>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-pressed={checked}
                    className={`min-h-[44px] cursor-pointer rounded-btn border px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                      checked
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-surface text-foreground hover:border-primary/45'
                    }`}
                  >
                    {checked
                      ? isUr
                        ? 'مکمل'
                        : 'Prayed'
                      : isUr
                        ? 'نشان لگائیں'
                        : 'Mark'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    aria-label={isUr ? 'تفصیلات' : 'Details'}
                    className="flex h-11 w-9 cursor-pointer items-center justify-center rounded-btn text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <i className={`ri-arrow-${isExpanded ? 'up' : 'down'}-s-line text-lg`} />
                  </button>
                </div>
              </div>

              {/* Context-sensitive inline options */}
              {isExpanded && (
                <div className="space-y-3 border-t border-border/70 px-4 pb-4 pt-3">
                  {/* Performed individually or in congregation */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {isUr ? 'نماز کیسے ادا کی؟' : 'How was it performed?'}
                    </span>
                    <div
                      className="inline-flex rounded-btn border border-border bg-surface p-0.5"
                      role="group"
                    >
                      {(
                        [
                          { id: 'individual', en: 'Alone', ur: 'انفرادی' },
                          { id: 'congregation', en: 'Congregation', ur: 'باجماعت' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSetSalahMode(item.id, opt.id)}
                          aria-pressed={mode === opt.id}
                          className={`min-h-[36px] cursor-pointer rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                            mode === opt.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {isUr ? opt.ur : opt.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional on-time tracking */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {isUr ? 'وقت پر ادا کی؟ (اختیاری)' : 'Prayed on time? (optional)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSetSalahOnTime(item.id, !Boolean(record.salahOnTime[item.id]))}
                      aria-pressed={Boolean(record.salahOnTime[item.id])}
                      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-btn border px-3 text-xs font-semibold transition-colors ${
                        record.salahOnTime[item.id]
                          ? 'border-primary bg-primary/12 text-primary'
                          : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <i
                        className={
                          record.salahOnTime[item.id] ? 'ri-time-fill' : 'ri-time-line'
                        }
                      />
                      {record.salahOnTime[item.id]
                        ? isUr
                          ? 'جی ہاں، وقت پر'
                          : 'Yes, on time'
                        : isUr
                          ? 'نشان لگائیں'
                          : 'Mark on time'}
                    </button>
                  </div>

                  {/* Prayer-specific associated Sunnahs */}
                  {item.id === 'fajr' && (
                    <SunnahInlineRow
                      item={getSunnahItem('rawatib_fajr_before')}
                      done={Boolean(record.sunnah.rawatib_fajr_before)}
                      isUr={isUr}
                      label={isUr ? 'سنتِ مؤکدہ' : 'Sunnah Mu’akkadah'}
                      onToggle={() => onToggleSunnah('rawatib_fajr_before', 2)}
                    />
                  )}

                  {item.id === 'dhuhr' && !isJumuah && (
                    <div className="space-y-2">
                      <SunnahInlineRow
                        item={getSunnahItem('rawatib_dhuhr_before')}
                        done={Boolean(record.sunnah.rawatib_dhuhr_before)}
                        isUr={isUr}
                        label={isUr ? 'سنتِ مؤکدہ' : 'Sunnah Mu’akkadah'}
                        onToggle={() => onToggleSunnah('rawatib_dhuhr_before', 4)}
                      />
                      <SunnahInlineRow
                        item={getSunnahItem('rawatib_dhuhr_after')}
                        done={Boolean(record.sunnah.rawatib_dhuhr_after)}
                        isUr={isUr}
                        label={isUr ? 'سنتِ مؤکدہ' : 'Sunnah Mu’akkadah'}
                        onToggle={() => onToggleSunnah('rawatib_dhuhr_after', 2)}
                      />
                    </div>
                  )}

                  {isJumuah && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-foreground">
                        {isUr ? 'جمعہ کی مسنون عبادات' : 'Recommended Jumu‘ah Sunnahs'}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {SPECIAL_WORSHIP_ITEMS.filter((x) => x.category === 'friday').map((sp) => {
                          const spDone = record.specialWorshipIds.includes(sp.id);
                          return (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => onToggleSpecial(sp.id)}
                              aria-pressed={spDone}
                              className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-card border px-3 py-2 text-start text-xs font-semibold transition-colors ${
                                spDone
                                  ? 'border-primary bg-primary/12 text-primary'
                                  : 'border-border bg-surface text-foreground hover:border-primary/40'
                              }`}
                            >
                              <i className={spDone ? 'ri-check-line' : sp.icon} />
                              <span className="truncate">{isUr ? sp.title.ur : sp.title.en}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {item.id === 'asr' && (
                    <div className="space-y-2">
                      <SunnahInlineRow
                        item={getSunnahItem('sunnah_asr_before')}
                        done={Boolean(record.sunnah.sunnah_asr_before)}
                        isUr={isUr}
                        label={isUr ? 'مسنون (غیر فرض)' : 'Recommended Sunnah'}
                        onToggle={() => onToggleSunnah('sunnah_asr_before', 4)}
                      />
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {isUr ? ASRS_SUNNAH_GUIDANCE.translation.ur : ASRS_SUNNAH_GUIDANCE.translation.en}{' '}
                        — {ASRS_SUNNAH_GUIDANCE.source} {ASRS_SUNNAH_GUIDANCE.reference} ({ASRS_SUNNAH_GUIDANCE.grading})
                      </p>
                    </div>
                  )}

                  {item.id === 'maghrib' && (
                    <SunnahInlineRow
                      item={getSunnahItem('rawatib_maghrib_after')}
                      done={Boolean(record.sunnah.rawatib_maghrib_after)}
                      isUr={isUr}
                      label={isUr ? 'سنتِ مؤکدہ' : 'Sunnah Mu’akkadah'}
                      onToggle={() => onToggleSunnah('rawatib_maghrib_after', 2)}
                    />
                  )}

                  {item.id === 'isha' && (
                    <div className="space-y-2.5">
                      <SunnahInlineRow
                        item={getSunnahItem('rawatib_isha_after')}
                        done={Boolean(record.sunnah.rawatib_isha_after)}
                        isUr={isUr}
                        label={isUr ? 'سنتِ مؤکدہ' : 'Sunnah Mu’akkadah'}
                        onToggle={() => onToggleSunnah('rawatib_isha_after', 2)}
                      />

                      {/* Inline Witr tracking */}
                      <div className="rounded-card border border-border bg-surface/80 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-foreground">
                              {isUr ? 'نمازِ وتر' : 'Witr Prayer'}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {isUr
                                ? 'احناف کے نزدیک واجب · جمہور کے نزدیک سنتِ مؤکدہ'
                                : 'Wajib in Hanafi fiqh · Sunnah Mu’akkadah in majority'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onToggleSunnah('nafl_witr', record.sunnahRakahs.nafl_witr ?? 3)
                            }
                            aria-pressed={Boolean(record.sunnah.nafl_witr)}
                            className={`min-h-[38px] cursor-pointer rounded-btn border px-3 text-xs font-bold transition-colors ${
                              record.sunnah.nafl_witr
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-card text-foreground hover:border-primary/40'
                            }`}
                          >
                            {record.sunnah.nafl_witr
                              ? isUr
                                ? 'ادا ہوگئی'
                                : 'Done'
                              : isUr
                                ? 'درج کریں'
                                : 'Log Witr'}
                          </button>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            <span className="mr-1 text-[11px] font-semibold text-muted-foreground rtl:ml-1 rtl:mr-0">
                              {isUr ? 'رکعات:' : 'Rak‘ahs:'}
                            </span>
                            {WITR_OPTIONS.map((n) => {
                              const active = (record.sunnahRakahs.nafl_witr ?? 3) === n;
                              return (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => onChangeSunnahRakahs('nafl_witr', n)}
                                  className={`min-h-[34px] min-w-[34px] cursor-pointer rounded-lg border text-xs font-bold tabular-nums transition-colors ${
                                    active
                                      ? 'border-primary bg-primary text-primary-foreground'
                                      : 'border-border bg-card text-foreground'
                                  }`}
                                >
                                  {n}
                                </button>
                              );
                            })}
                          </div>

                          <div className="inline-flex rounded-btn border border-border bg-card p-0.5">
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
                                className={`min-h-[32px] cursor-pointer rounded-[7px] px-2.5 text-[11px] font-semibold transition-colors ${
                                  (record.witrTiming ?? 'after_isha') === t.id
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                }`}
                              >
                                {isUr ? t.ur : t.en}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick post-salah Azkar & authentic reference */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenAzkar('after_salah')}
                        className="noor-btn-ghost min-h-[40px] !px-3 !text-xs"
                      >
                        <i className="ri-hand-heart-line text-primary" />
                        {isUr ? 'نماز کے بعد اذکار' : 'After-Salah Azkar'}
                      </button>
                      {item.id === 'fajr' && (
                        <button
                          type="button"
                          onClick={() => onOpenAzkar('morning')}
                          className="noor-btn-ghost min-h-[40px] !px-3 !text-xs"
                        >
                          <i className="ri-sun-foggy-line text-accent" />
                          {isUr ? 'صبح کے اذکار' : 'Morning Azkar'}
                        </button>
                      )}
                      {item.id === 'maghrib' && (
                        <button
                          type="button"
                          onClick={() => onOpenAzkar('evening')}
                          className="noor-btn-ghost min-h-[40px] !px-3 !text-xs"
                        >
                          <i className="ri-haze-2-line text-accent" />
                          {isUr ? 'شام کے اذکار' : 'Evening Azkar'}
                        </button>
                      )}
                      {item.id === 'isha' && (
                        <button
                          type="button"
                          onClick={onGoToTahajjud}
                          className="noor-btn-ghost min-h-[40px] !px-3 !text-xs"
                        >
                          <i className="ri-sparkling-line text-accent" />
                          {isUr ? 'تہجد / قیام' : 'Tahajjud'}
                        </button>
                      )}
                    </div>

                    {item.virtue && (
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {item.virtue.source} {item.virtue.reference} · {item.virtue.grading}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Clear separation footer */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-panel border border-border bg-surface/80 p-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold text-foreground">
            {isUr
              ? 'سنن اور نوافل الگ شمار ہوتے ہیں'
              : 'Sunnah & Nawafil stay separate from your Faraiz score'}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {isUr
              ? 'فرض نمازیں مکمل ہونے پر یہ حصہ مکمل شمار ہوگا — مزید خیر کے لیے سنن شامل کریں۔'
              : 'Completing your 5 Faraiz completes this section. Add Sunnah prayers to increase your daily rewards.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToSunnah}
          className="noor-btn-ghost min-h-[44px] w-full shrink-0 !text-xs sm:w-auto"
        >
          <i className="ri-sparkling-line" />
          {isUr ? 'سنن اور نوافل' : 'Open Sunnah & Witr'}
        </button>
      </div>

      {/* Conditional Obligatory Responsibilities (opt-in, never affects core 5/5 score) */}
      <section className="noor-card overflow-hidden">
        <button
          type="button"
          onClick={() => setConditionalOpen((v) => !v)}
          aria-expanded={conditionalOpen}
          className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-start transition-colors hover:bg-surface/60"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground">
              {isUr
                ? 'دیگر مشروط فرائض (زکوٰۃ، رمضان، امانت)'
                : 'Conditional Obligations (when applicable)'}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {isUr
                ? 'صرف لاگو ہونے پر فعال کریں — روزانہ نماز کے اسکور پر اثر نہیں ڈالتا۔'
                : 'Enable only when a duty applies to you — never reduces your 5/5 Salah score.'}
            </p>
          </div>
          <i className={`ri-arrow-${conditionalOpen ? 'up' : 'down'}-s-line text-lg text-muted-foreground`} />
        </button>

        {conditionalOpen && (
          <div className="animate-panel divide-y divide-border/60 border-t border-border/70 px-4 pb-4 pt-2">
            {CONDITIONAL_OBLIGATIONS.map((cond) => {
              const isApplicable = Boolean(record.conditionalApplicable[cond.id]);
              const isDone = Boolean(record.conditionalDone[cond.id]);
              return (
                <div key={cond.id} className="space-y-2 py-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <i className={cond.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground">
                          {isUr ? cond.title.ur : cond.title.en}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isUr ? cond.conditionNote.ur : cond.conditionNote.en}
                        </p>
                        <p className="mt-1 text-[10px] font-medium text-primary">{cond.reference}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSetConditionalApplicable(cond.id, !isApplicable)}
                        aria-pressed={isApplicable}
                        className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 text-[11px] font-semibold ${
                          isApplicable
                            ? 'border-accent/50 bg-accent/12 text-accent'
                            : 'border-border bg-surface text-muted-foreground'
                        }`}
                      >
                        {isApplicable
                          ? isUr
                            ? 'لاگو ہے'
                            : 'Applies'
                          : isUr
                            ? 'غیر لاگو'
                            : 'N/A'}
                      </button>
                      {isApplicable && (
                        <button
                          type="button"
                          onClick={() => onToggleConditionalDone(cond.id)}
                          aria-pressed={isDone}
                          className={`min-h-[36px] cursor-pointer rounded-btn border px-2.5 text-[11px] font-semibold ${
                            isDone
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-foreground'
                          }`}
                        >
                          {isDone ? (isUr ? 'مکمل' : 'Done') : isUr ? 'نشان' : 'Mark'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {bardaynHadith && (
        <div className="noor-card p-5">
          <p className="text-xs font-semibold text-primary">
            {bardaynHadith.book} · {bardaynHadith.reference} · {bardaynHadith.grading}
          </p>
          <p className="font-arabic mt-2.5 text-xl leading-[2] text-foreground" dir="rtl">
            {bardaynHadith.arabic}
          </p>
          <p
            className={
              isUr
                ? 'font-urdu mt-2 text-sm leading-[1.9] text-muted-foreground'
                : 'mt-2 text-sm leading-relaxed text-muted-foreground'
            }
          >
            {isUr ? bardaynHadith.translation.ur : bardaynHadith.translation.en}
          </p>
        </div>
      )}
        </>
      )}
    </div>
  );
}

function SunnahInlineRow({
  item,
  done,
  isUr,
  label,
  onToggle,
}: {
  item: (typeof SUNNAH_PRAYER_ITEMS)[number] | undefined;
  done: boolean;
  isUr: boolean;
  label: string;
  onToggle: () => void;
}) {
  if (!item) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-card border px-3.5 py-2.5 text-start transition-colors ${
        done
          ? 'border-primary/45 bg-primary/10'
          : 'border-border bg-surface/80 hover:border-primary/40'
      }`}
    >
      <div className="min-w-0">
        <p className="text-xs font-bold text-foreground">
          {isUr ? item.name.ur : item.name.en}
        </p>
        <p className="text-[11px] text-muted-foreground">
          {label} · {item.reference}
        </p>
      </div>
      <span
        className={`shrink-0 text-xs font-bold ${
          done ? 'text-primary' : 'text-muted-foreground'
        }`}
      >
        {done ? (isUr ? 'مکمل ✓' : 'Done ✓') : isUr ? 'شامل کریں' : 'Add'}
      </span>
    </button>
  );
}
