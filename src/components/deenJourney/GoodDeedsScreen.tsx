import { useState, type FormEvent } from 'react';
import { useApp } from '@/src/context/AppContext';
import { DEFAULT_GOOD_DEEDS } from '@/src/lib/deenJourneyData';
import type { CustomGoodDeed, DayRecord, DaySummary } from '@/src/lib/deenJourneyStore';
import { ProgressRing } from './ProgressRing';

interface GoodDeedsScreenProps {
  record: DayRecord;
  summary: DaySummary;
  customDeeds: CustomGoodDeed[];
  goodDeedsGoal: number;
  onToggleDeed: (id: string) => void;
  onAddCustomDeed: (title: string) => void;
  onDeleteCustomDeed: (id: string) => void;
  onUpdateGoal: (goal: number) => void;
}

export function GoodDeedsScreen({
  record,
  summary,
  customDeeds,
  goodDeedsGoal,
  onToggleDeed,
  onAddCustomDeed,
  onDeleteCustomDeed,
  onUpdateGoal,
}: GoodDeedsScreenProps) {
  const { lang } = useApp();
  const isUr = lang === 'ur';
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddCustomDeed(trimmed);
    setNewTitle('');
  };

  return (
    <div className="space-y-4">
      {/* Header summary */}
      <div className="noor-card flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {isUr ? 'خیر خواہی اور اخلاق' : 'Kindness & Character'}
          </p>
          <h2
            className={
              isUr
                ? 'font-urdu mt-1 text-xl font-bold text-foreground'
                : 'mt-1 font-display text-2xl font-bold text-foreground'
            }
          >
            {isUr ? 'روزمرہ کے نیک اعمال' : 'Good Deeds'}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {isUr
              ? 'اخلاص کے ساتھ نیکی کریں اور قبولیت کی دعا کریں۔ اپنے ذاتی نیک اعمال بھی شامل کریں۔'
              : 'Practice kindness sincerely and ask Allah for acceptance. Add your own personal deeds below.'}
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-2 text-xs sm:justify-start">
            <span className="font-semibold text-muted-foreground">
              {isUr ? 'روزانہ ہدف:' : 'Daily Goal:'}
            </span>
            <button
              type="button"
              onClick={() => onUpdateGoal(Math.max(1, goodDeedsGoal - 1))}
              className="noor-btn-ghost min-h-[34px] min-w-[34px] !p-0 text-xs"
              aria-label="Decrease good deeds goal"
            >
              -
            </button>
            <span className="min-w-[24px] text-center font-bold text-foreground tabular-nums">
              {goodDeedsGoal}
            </span>
            <button
              type="button"
              onClick={() => onUpdateGoal(Math.min(12, goodDeedsGoal + 1))}
              className="noor-btn-ghost min-h-[34px] min-w-[34px] !p-0 text-xs"
              aria-label="Increase good deeds goal"
            >
              +
            </button>
          </div>
        </div>

        <ProgressRing
          value={summary.deeds.pct}
          size={104}
          stroke={9}
          label={`${summary.deeds.done}/${summary.deeds.total}`}
          sublabel={isUr ? 'آج' : 'Today'}
        />
      </div>

      {/* Add custom good deed */}
      <form onSubmit={handleSubmit} className="noor-card flex flex-col gap-2.5 p-4 sm:flex-row">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          maxLength={80}
          placeholder={
            isUr
              ? 'اپنا کوئی ذاتی نیک عمل شامل کریں...'
              : 'Add a custom good deed (e.g. Call grandmother)...'
          }
          className="noor-input min-h-[44px] flex-1"
        />
        <button
          type="submit"
          disabled={!newTitle.trim()}
          className="noor-btn-primary min-h-[44px] shrink-0 !text-xs disabled:opacity-50"
        >
          <i className="ri-add-line" />
          {isUr ? 'شامل کریں' : 'Add Deed'}
        </button>
      </form>

      {/* Default deeds */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {DEFAULT_GOOD_DEEDS.map((deed) => {
          const done = record.goodDeedIds.includes(deed.id);
          return (
            <button
              key={deed.id}
              type="button"
              onClick={() => onToggleDeed(deed.id)}
              aria-pressed={done}
              className={`group flex min-h-[72px] cursor-pointer items-center gap-3 rounded-panel border p-3.5 text-start transition-all ${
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
                <i className={`${done ? 'ri-check-line' : deed.icon} text-lg`} />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={
                    isUr
                      ? 'font-urdu text-sm font-bold text-foreground'
                      : 'text-sm font-bold text-foreground'
                  }
                >
                  {isUr ? deed.title.ur : deed.title.en}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {isUr ? deed.description.ur : deed.description.en}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom deeds */}
      {customDeeds.length > 0 && (
        <section className="space-y-2.5">
          <h3
            className={
              isUr
                ? 'font-urdu px-1 text-sm font-bold text-muted-foreground'
                : 'px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground'
            }
          >
            {isUr ? 'آپ کے ذاتی نیک اعمال' : 'Your Custom Good Deeds'}
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {customDeeds.map((deed) => {
              const done = record.goodDeedIds.includes(deed.id);
              return (
                <div
                  key={deed.id}
                  className={`flex min-h-[60px] items-center gap-2 rounded-panel border p-3 transition-all ${
                    done ? 'border-primary/45 bg-primary/8' : 'border-border bg-card'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleDeed(deed.id)}
                    aria-pressed={done}
                    className="flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center gap-3 text-start"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        done ? 'bg-primary text-primary-foreground' : 'bg-surface text-accent'
                      }`}
                    >
                      <i className={`${done ? 'ri-check-line' : 'ri-heart-3-line'} text-base`} />
                    </span>
                    <span className="truncate text-sm font-semibold text-foreground">
                      {deed.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomDeed(deed.id)}
                    aria-label={isUr ? 'حذف کریں' : 'Delete custom deed'}
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <i className="ri-delete-bin-line text-base" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
