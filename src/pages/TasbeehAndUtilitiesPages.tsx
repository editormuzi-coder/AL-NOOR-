import { useCallback, useEffect, useRef, useState } from 'react';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { TASBEEH_DHIKR } from '@/src/data/toolsData';
import { useStoredState } from '@/src/lib/storage';

const todayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export function TasbeehPage() {
  const { t, lang, showToast } = useApp();
  const [state, setState] = useStoredState('alnoor:tasbeeh', {
    count: 0,
    total: 0,
    date: todayISO(),
    rounds: 0,
  });
  const [dhikrId, setDhikrId] = useStoredState('alnoor:tasbeeh-dhikr', TASBEEH_DHIKR[0].id);
  const [haptics, setHaptics] = useStoredState('alnoor:tasbeeh-haptics', true);
  const [volumeKey, setVolumeKey] = useStoredState('alnoor:tasbeeh-volume', true);
  const [pressed, setPressed] = useState(false);
  const tapTimerRef = useRef<number | null>(null);

  const dhikr = TASBEEH_DHIKR.find((d) => d.id === dhikrId) ?? TASBEEH_DHIKR[0];

  useEffect(() => {
    const today = todayISO();
    if (state.date !== today) {
      setState((prev) => (prev.date === today ? prev : { ...prev, count: 0, date: today }));
    }
  }, [state.date, setState]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const increment = useCallback(() => {
    setState((prev) => {
      const nextCount = prev.count + 1;
      const completedRound = nextCount === dhikr.target;
      return {
        count: completedRound ? 0 : nextCount,
        total: prev.total + 1,
        date: prev.date,
        rounds: prev.rounds + (completedRound ? 1 : 0),
      };
    });
    setPressed(true);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      setPressed(false);
    }, 160);
    if (haptics && navigator.vibrate) {
      navigator.vibrate(14);
    }
  }, [dhikr.target, haptics, setState]);

  useEffect(() => {
    if (!volumeKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ['AudioVolumeUp', 'AudioVolumeDown', 'VolumeUp', 'VolumeDown', 'ArrowUp', '+', '='].includes(
          e.key
        )
      ) {
        e.preventDefault();
        increment();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [volumeKey, increment]);

  const progress = Math.min(1, state.count / dhikr.target);

  return (
    <div>
      <PageHeader
        eyebrow={lang === 'ur' ? 'ذکر کا ساتھی' : 'Dhikr companion'}
        title={t('tasbeehTitle')}
        subtitle={t('tasbeehSub')}
        backTo="/tools"
        icon="ri-fingerprint-line"
        actions={
          <span className="noor-pill">
            <i className="ri-fire-line text-accent" /> {state.rounds}{' '}
            {lang === 'ur' ? 'دور' : 'rounds'}
          </span>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="noor-card flex min-w-0 flex-col items-center p-4 sm:p-6">
          <div className="mb-4 text-center">
            <p className="font-arabic text-2xl leading-relaxed text-foreground md:text-3xl" dir="rtl">
              {dhikr.ar}
            </p>
            {lang === 'ur' ? (
              <p className="font-urdu mt-1 text-xs text-muted-foreground" dir="rtl">
                {dhikr.ur}
              </p>
            ) : (
              <p className="mt-1 text-[11px] font-semibold text-primary">{dhikr.translit}</p>
            )}
          </div>

          <div
            className="relative flex h-52 w-52 items-center justify-center rounded-full p-2.5 transition-transform min-[360px]:h-60 min-[360px]:w-60 md:h-72 md:w-72"
            style={{
              background: `conic-gradient(rgb(var(--n-primary)) ${
                progress * 360
              }deg, rgb(var(--n-border)) 0deg)`,
            }}
          >
            <button
              type="button"
              onClick={increment}
              className={`flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-full border border-border bg-card transition-transform duration-150 ${
                pressed ? 'scale-[0.97]' : 'scale-100'
              }`}
              aria-label={t('tasbeehTap')}
            >
              <span className="font-display text-5xl font-bold leading-none tabular-nums text-foreground">
                {state.count}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                / {dhikr.target}
              </span>
              <span className="mt-3 flex items-center gap-1 text-[10px] text-primary">
                <i className="ri-fingerprint-line" /> {t('tasbeehTap')}
              </span>
            </button>
            <span className="pointer-events-none absolute -inset-4 -z-10 animate-glow rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.28)_0%,transparent_70%)]" />
          </div>

          <div className="mt-5 flex w-full max-w-xs items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setState({ ...state, count: 0 });
                showToast(lang === 'ur' ? 'گنتی ری سیٹ' : 'Count reset');
              }}
              className="noor-btn-ghost flex-1 !py-2 !text-xs"
            >
              <i className="ri-restart-line" /> {t('tasbeehReset')}
            </button>
            <div className="flex-1 rounded-xl border border-border bg-surface/70 px-3 py-2 text-center">
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground">
                {t('tasbeehToday')}
              </p>
              <p className="text-xs font-bold text-foreground">{state.total}</p>
            </div>
          </div>
        </section>

        <div className="min-w-0 space-y-4">
          <section className="noor-card p-3.5 sm:p-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {t('tasbeehDhikr')}
            </h2>
            <div className="mt-2.5 grid grid-cols-1 gap-1.5 min-[360px]:grid-cols-2">
              {TASBEEH_DHIKR.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDhikrId(item.id);
                    setState({ ...state, count: 0 });
                  }}
                  className={`min-w-0 cursor-pointer rounded-xl border px-2.5 py-2 text-left transition-colors ${
                    item.id === dhikrId
                      ? 'border-primary/60 bg-primary/10'
                      : 'border-border bg-surface/60 hover:border-primary/40'
                  }`}
                >
                  <span className="font-arabic block truncate py-0.5 text-base leading-[1.9] text-foreground" dir="rtl">
                    {item.ar}
                  </span>
                  <span className="block truncate text-[10px] text-muted-foreground">
                    {lang === 'ur' ? item.ur : item.translit} · {item.target}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="noor-card divide-y divide-border/70 p-1">
            {[
              { on: haptics, set: setHaptics, label: t('tasbeehVibrate'), icon: 'ri-smartphone-line' },
              { on: volumeKey, set: setVolumeKey, label: t('tasbeehVolume'), icon: 'ri-volume-up-line' },
            ].map((toggle) => (
              <div key={toggle.label} className="flex items-center gap-2.5 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <i className={toggle.icon} />
                </span>
                <span className="min-w-0 flex-1 text-xs font-semibold text-foreground">{toggle.label}</span>
                <button
                  type="button"
                  onClick={() => toggle.set(!toggle.on)}
                  aria-pressed={toggle.on}
                  className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    toggle.on ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-all ${
                      toggle.on ? 'left-[22px]' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </section>

          <p className="rounded-card border border-border bg-surface/60 p-3 text-[10px] leading-relaxed text-muted-foreground">
            <i className="ri-information-line mr-1 text-primary" />
            {lang === 'ur'
              ? 'حقیقی فون پر والیوم بٹن دبانے سے گنتی بڑھے گی (براؤزر سپورٹ کے مطابق)۔ اسکرین پر ٹیپ ہمیشہ کام کرتا ہے۔'
              : 'On a real phone the volume rocker adds a count where the browser exposes those keys — the on-screen ring always works.'}
          </p>
        </div>
      </div>
    </div>
  );
}
