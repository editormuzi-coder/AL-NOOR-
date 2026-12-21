import { useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { TAHAJJUD_SUPPLICATION } from '@/src/lib/deenJourneyData';
import type { DayRecord, TahajjudNote, WitrTiming } from '@/src/lib/deenJourneyStore';

interface TahajjudScreenProps {
  record: DayRecord;
  onToggleSunnah: (id: string, rakahs?: number) => void;
  onChangeRakahs: (id: string, rakahs: number) => void;
  onSetWitrTiming: (timing: WitrTiming) => void;
  onUpdateNote: (patch: Partial<TahajjudNote>) => void;
}

const TAHAJJUD_RAKAH_OPTS = [2, 4, 6, 8, 10, 12] as const;
const WITR_RAKAH_OPTS = [1, 3, 5, 7, 9] as const;

export function TahajjudScreen({
  record,
  onToggleSunnah,
  onChangeRakahs,
  onSetWitrTiming,
  onUpdateNote,
}: TahajjudScreenProps) {
  const { lang, showToast } = useApp();
  const isUr = lang === 'ur';
  const [showDua, setShowDua] = useState(true);

  const tahajjudDone = Boolean(record.sunnah.nafl_tahajjud);
  const tahajjudRakahs = record.sunnahRakahs.nafl_tahajjud ?? 2;
  const witrDone = Boolean(record.sunnah.nafl_witr);
  const witrRakahs = record.sunnahRakahs.nafl_witr ?? 3;
  const witrTiming: WitrTiming = record.witrTiming ?? 'after_tahajjud';

  const handleCopyDua = async () => {
    const text = [
      TAHAJJUD_SUPPLICATION.title.en,
      TAHAJJUD_SUPPLICATION.arabic,
      TAHAJJUD_SUPPLICATION.transliteration,
      TAHAJJUD_SUPPLICATION.translation.en,
      TAHAJJUD_SUPPLICATION.translation.ur,
      `(${TAHAJJUD_SUPPLICATION.source} ${TAHAJJUD_SUPPLICATION.reference})`,
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast(isUr ? 'دعا کاپی ہوگئی' : 'Supplication copied');
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="noor-card p-5">
        <p className="text-[11px] font-bold tracking-wide text-accent">
          {isUr ? 'نوافل · رات کی عبادت' : 'Nawafil · Night Worship'}
        </p>
        <h2
          className={
            isUr
              ? 'font-urdu mt-1 text-xl font-bold text-foreground'
              : 'mt-1 font-display text-2xl font-bold text-foreground'
          }
        >
          {isUr ? 'تہجد اور قیام اللیل' : 'Tahajjud & Qiyam-ul-Layl'}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {isUr
            ? 'اللہ سے قرب بڑھانے کا پرسکون وقت۔ دو دو رکعت کر کے جتنی آسانی ہو ادا کریں — کوئی فکس تعداد لازم نہیں۔'
            : 'Strengthen your connection with Allah in the quiet hours of the night. Pray in pairs of two with no rigid upper limit.'}
        </p>
      </div>

      {/* Tahajjud logging card */}
      <section
        className={`rounded-panel border p-5 transition-colors ${
          tahajjudDone ? 'border-primary/45 bg-primary/6' : 'border-border bg-card'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-foreground">
              {isUr ? 'نمازِ تہجد' : 'Tahajjud Prayer'}
            </h3>
            <p className="text-xs text-muted-foreground">
              Sahih al-Bukhari 990 · {isUr ? 'دو دو رکعت کر کے' : 'Offered two by two (mathna mathna)'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleSunnah('nafl_tahajjud', tahajjudRakahs)}
            aria-pressed={tahajjudDone}
            className={`min-h-[44px] cursor-pointer !px-4 !text-xs ${
              tahajjudDone ? 'noor-btn-primary' : 'noor-btn-ghost'
            }`}
          >
            <i className={tahajjudDone ? 'ri-check-line' : 'ri-moon-line'} />
            {tahajjudDone
              ? isUr
                ? `مکمل (${tahajjudRakahs} رکعت)`
                : `Prayed (${tahajjudRakahs})`
              : isUr
                ? 'تہجد درج کریں'
                : 'Log Tahajjud'}
          </button>
        </div>

        {/* Flexible Rak'ah picker */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3.5">
          <span className="mr-1 text-xs font-semibold text-muted-foreground rtl:ml-1 rtl:mr-0">
            {isUr ? 'رکعات منتخب کریں:' : 'Rak‘ahs:'}
          </span>
          {TAHAJJUD_RAKAH_OPTS.map((opt) => {
            const active = tahajjudRakahs === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChangeRakahs('nafl_tahajjud', opt)}
                aria-pressed={active}
                className={`min-h-[40px] min-w-[40px] cursor-pointer rounded-btn border px-2.5 text-xs font-bold tabular-nums transition-colors ${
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

        {/* Quick optional Quran note */}
        <div className="mt-4 grid gap-2.5 border-t border-border/60 pt-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-muted-foreground">
              {isUr ? 'تلاوت کردہ سورۃ (اختیاری نوٹ)' : 'Surah recited (quick note)'}
            </label>
            <input
              type="text"
              value={record.tahajjudNote.surah}
              onChange={(e) => onUpdateNote({ surah: e.target.value })}
              maxLength={60}
              placeholder={isUr ? 'مثلاً سورۃ الملک' : 'e.g. Surah Al-Mulk'}
              className="noor-input min-h-[44px] w-full text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-muted-foreground">
              {isUr ? 'آیات یا صفحات' : 'Ayahs or pages'}
            </label>
            <input
              type="text"
              value={record.tahajjudNote.ayahRange}
              onChange={(e) => onUpdateNote({ ayahRange: e.target.value })}
              maxLength={40}
              placeholder={isUr ? 'مثلاً آیات ۱–۱۵' : 'e.g. Ayah 1–15'}
              className="noor-input min-h-[44px] w-full text-xs"
            />
          </div>
        </div>
      </section>

      {/* Witr pairing card */}
      <section className="noor-card space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-foreground">
              {isUr ? 'وتر کی نماز' : 'Conclude with Witr'}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {isUr
                ? 'صحیح بخاری 990 · عشاء کے بعد یا تہجد کے بعد ادا کریں'
                : 'Sahih al-Bukhari 990 · Pray after Isha or conclude your Tahajjud with Witr'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleSunnah('nafl_witr', witrRakahs)}
            aria-pressed={witrDone}
            className={`min-h-[44px] cursor-pointer !px-3.5 !text-xs ${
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

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {WITR_RAKAH_OPTS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onChangeRakahs('nafl_witr', n)}
                className={`min-h-[38px] min-w-[38px] cursor-pointer rounded-lg border text-xs font-bold tabular-nums transition-colors ${
                  witrRakahs === n
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-btn border border-border bg-surface p-0.5">
            {(
              [
                { id: 'after_isha', en: 'After Isha', ur: 'عشاء کے بعد' },
                { id: 'after_tahajjud', en: 'After Tahajjud', ur: 'تہجد کے بعد' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetWitrTiming(opt.id)}
                className={`min-h-[36px] cursor-pointer rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                  witrTiming === opt.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {isUr ? opt.ur : opt.en}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {isUr
            ? 'حضرت عائشہ رضی اللہ عنہا کی روایت میں نبی ﷺ کی ۱۱ رکعتیں وتر سمیت کل تعداد تھیں۔ مختلف روایات میں ۱، ۳، ۵، ۷ اور ۹ رکعت وتر ثابت ہیں۔'
            : 'Scholarly context: Aishah (RA) reported the Prophet ﷺ prayed 11 Rak‘ahs in total including Witr. Both praying Witr after Isha and delaying it after Tahajjud are established in Sunnah.'}
        </p>
      </section>

      {/* Authentic Opening Supplication (Sahih al-Bukhari 1120) */}
      <section className="noor-card p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-primary">
              {isUr ? TAHAJJUD_SUPPLICATION.title.ur : TAHAJJUD_SUPPLICATION.title.en}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {TAHAJJUD_SUPPLICATION.source} {TAHAJJUD_SUPPLICATION.reference} ·{' '}
              {TAHAJJUD_SUPPLICATION.grading}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopyDua}
              aria-label={isUr ? 'کاپی کریں' : 'Copy supplication'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <i className="ri-file-copy-line text-base" />
            </button>
            <button
              type="button"
              onClick={() => setShowDua((v) => !v)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={showDua ? 'Collapse' : 'Expand'}
            >
              <i className={`ri-arrow-${showDua ? 'up' : 'down'}-s-line text-lg`} />
            </button>
          </div>
        </div>

        {showDua && (
          <div className="mt-3 space-y-2.5">
            <p
              className="font-arabic text-right text-lg leading-[2.2] text-foreground sm:text-xl"
              dir="rtl"
            >
              {TAHAJJUD_SUPPLICATION.arabic}
            </p>
            <p className="text-xs italic leading-relaxed text-muted-foreground">
              {TAHAJJUD_SUPPLICATION.transliteration}
            </p>
            <p className="text-xs leading-relaxed text-foreground/90" dir="ltr">
              {TAHAJJUD_SUPPLICATION.translation.en}
            </p>
            <p className="font-urdu text-sm leading-[1.95] text-foreground/90" dir="rtl">
              {TAHAJJUD_SUPPLICATION.translation.ur}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
