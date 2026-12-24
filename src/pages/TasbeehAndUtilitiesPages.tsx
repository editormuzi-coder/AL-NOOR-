import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import {
  TASBEEH_ITEMS,
  type TasbeehItem,
  type TasbeehMilestone,
  type TasbeehReward,
} from '@/src/data/tasbeehData';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useStoredState } from '@/src/lib/storage';

const todayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

type FilterCategory = 'all' | TasbeehItem['category'];

interface TasbeehState {
  count: number;
  total: number;
  date: string;
  rounds: number;
  perItemToday?: Record<string, number>;
  perItemRounds?: Record<string, number>;
  perItemSession?: Record<string, number>;
  triggeredMilestones?: Record<string, number[]>;
}

const TARGET_PRESETS = [33, 34, 100];

export function TasbeehPage() {
  const { t, lang, dir, settings, showToast } = useApp();
  const isUr = lang === 'ur';
  const animationsOff = settings.celebrationAnimations === 'off';
  const reducedMotion = settings.celebrationAnimations === 'reduced';

  const [state, setState] = useStoredState<TasbeehState>('alnoor:tasbeeh', {
    count: 0,
    total: 0,
    date: todayISO(),
    rounds: 0,
    perItemToday: {},
    perItemRounds: {},
    perItemSession: {},
    triggeredMilestones: {},
  });
  const [dhikrId, setDhikrId] = useStoredState('alnoor:tasbeeh-dhikr', TASBEEH_ITEMS[0].id);
  const [customTarget, setCustomTarget] = useStoredState<number | null>('alnoor:tasbeeh-target', null);
  const [haptics, setHaptics] = useStoredState('alnoor:tasbeeh-haptics', true);
  const [volumeKey, setVolumeKey] = useStoredState('alnoor:tasbeeh-volume', true);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerCategory, setPickerCategory] = useState<FilterCategory>('all');
  const [pickerQuery, setPickerQuery] = useState('');
  const [controlsOpen, setControlsOpen] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [bounceKey, setBounceKey] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState<{
    item: TasbeehItem;
    milestone: TasbeehMilestone;
  } | null>(null);

  const tapTimerRef = useRef<number | null>(null);

  const dhikr = useMemo(
    () => TASBEEH_ITEMS.find((d) => d.id === dhikrId) ?? TASBEEH_ITEMS[0],
    [dhikrId]
  );

  const milestonesSorted = useMemo(
    () => [...(dhikr.milestones ?? [])].sort((a, b) => a.count - b.count),
    [dhikr.milestones]
  );

  const activeTarget = customTarget && customTarget > 0 ? customTarget : dhikr.target;
  const sessionCount = state.perItemSession?.[dhikr.id] ?? state.count;
  const itemTodayCount = state.perItemToday?.[dhikr.id] ?? 0;
  const itemTotalRounds = state.perItemRounds?.[dhikr.id] ?? 0;
  const dailyTotalCount = useMemo(
    () => Object.values(state.perItemToday ?? {}).reduce((sum, n) => sum + (Number(n) || 0), 0),
    [state.perItemToday]
  );

  const nextAuthenticMilestone = useMemo(
    () => milestonesSorted.find((m) => m.count > sessionCount) ?? null,
    [milestonesSorted, sessionCount]
  );

  // Use the active target for the visual ring, or advance seamlessly to the next milestone when continuing past target
  const ringGoal = useMemo(() => {
    if (sessionCount < activeTarget) return activeTarget;
    if (nextAuthenticMilestone) return nextAuthenticMilestone.count;
    return activeTarget > 0 ? activeTarget : Math.max(1, sessionCount);
  }, [sessionCount, activeTarget, nextAuthenticMilestone]);

  const progress = useMemo(() => {
    if (ringGoal <= 0) return 0;
    if (sessionCount <= 0) return 0;
    if (sessionCount >= ringGoal && !nextAuthenticMilestone) {
      return ((sessionCount - 1) % ringGoal + 1) / ringGoal;
    }
    return Math.min(1, sessionCount / ringGoal);
  }, [sessionCount, ringGoal, nextAuthenticMilestone]);

  const targetPresets = useMemo(() => {
    const set = new Set<number>([dhikr.target, ...milestonesSorted.map((m) => m.count)]);
    for (const p of TARGET_PRESETS) {
      if (set.size < 4) set.add(p);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [dhikr.target, milestonesSorted]);

  const filteredItems = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return TASBEEH_ITEMS.filter((item) => {
      if (pickerCategory !== 'all' && item.category !== pickerCategory) return false;
      if (!q) return true;
      return (
        item.translit.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.ur.includes(pickerQuery.trim()) ||
        item.ar.includes(pickerQuery.trim())
      );
    });
  }, [pickerCategory, pickerQuery]);

  const prescribedRewards = useMemo(
    () => dhikr.rewards.filter((r) => r.scope === 'prescribed_count'),
    [dhikr.rewards]
  );
  const generalRewards = useMemo(
    () => dhikr.rewards.filter((r) => r.scope === 'general_virtue'),
    [dhikr.rewards]
  );

  // Back button / Escape key handling for modals
  useBackHandler(Boolean(activeMilestone), () => setActiveMilestone(null));
  useBackHandler(pickerOpen && !activeMilestone, () => setPickerOpen(false));

  useEffect(() => {
    if (!pickerOpen && !activeMilestone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeMilestone) setActiveMilestone(null);
        else if (pickerOpen) setPickerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [pickerOpen, activeMilestone]);

  // Daily rollover resets daily counters cleanly while preserving lifetime totals and active session count
  useEffect(() => {
    const today = todayISO();
    if (state.date !== today) {
      setState((prev) =>
        prev.date === today
          ? prev
          : {
              ...prev,
              date: today,
              perItemToday: {},
              triggeredMilestones: {},
            }
      );
    }
  }, [state.date, setState]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  const increment = useCallback(() => {
    let matchedMilestone: TasbeehMilestone | null = null;
    let shouldVibrateMilestone = false;

    setState((prev) => {
      const prevSession = prev.perItemSession?.[dhikr.id] ?? prev.count;
      const nextSession = prevSession + 1;
      const completedRound = activeTarget > 0 && nextSession % activeTarget === 0;

      const triggeredForItem = [...(prev.triggeredMilestones?.[dhikr.id] ?? [])];
      const exactHit = milestonesSorted.find(
        (m) => m.count === nextSession && !triggeredForItem.includes(m.count)
      );
      if (exactHit) {
        matchedMilestone = exactHit;
        shouldVibrateMilestone = true;
        triggeredForItem.push(exactHit.count);
      }

      const todayMap = { ...(prev.perItemToday ?? {}) };
      todayMap[dhikr.id] = (todayMap[dhikr.id] ?? 0) + 1;

      const roundsMap = { ...(prev.perItemRounds ?? {}) };
      if (completedRound) {
        roundsMap[dhikr.id] = (roundsMap[dhikr.id] ?? 0) + 1;
      }

      const sessionMap = { ...(prev.perItemSession ?? {}) };
      sessionMap[dhikr.id] = nextSession;

      const triggeredMap = { ...(prev.triggeredMilestones ?? {}) };
      triggeredMap[dhikr.id] = triggeredForItem;

      return {
        ...prev,
        count: nextSession,
        total: prev.total + 1,
        date: todayISO(),
        rounds: prev.rounds + (completedRound ? 1 : 0),
        perItemToday: todayMap,
        perItemRounds: roundsMap,
        perItemSession: sessionMap,
        triggeredMilestones: triggeredMap,
      };
    });

    setPressed(true);
    if (!animationsOff) {
      setRippleKey((k) => k + 1);
      setBounceKey((k) => k + 1);
    }

    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      setPressed(false);
    }, 120);

    if (haptics && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(shouldVibrateMilestone ? [28, 45, 28] : 14);
    }

    if (matchedMilestone) {
      setActiveMilestone({ item: dhikr, milestone: matchedMilestone });
    }
  }, [activeTarget, animationsOff, dhikr, haptics, milestonesSorted, setState]);

  const decrement = useCallback(() => {
    if (sessionCount <= 0) return;
    setState((prev) => {
      const curSession = prev.perItemSession?.[dhikr.id] ?? prev.count;
      if (curSession <= 0) return prev;
      const nextSession = curSession - 1;
      const todayMap = { ...(prev.perItemToday ?? {}) };
      todayMap[dhikr.id] = Math.max(0, (todayMap[dhikr.id] ?? 0) - 1);
      const sessionMap = { ...(prev.perItemSession ?? {}) };
      sessionMap[dhikr.id] = nextSession;
      // Allow re-triggering only if the user steps back below a milestone and later crosses it again
      const triggeredMap = { ...(prev.triggeredMilestones ?? {}) };
      triggeredMap[dhikr.id] = (triggeredMap[dhikr.id] ?? []).filter((c) => c <= nextSession);

      return {
        ...prev,
        count: nextSession,
        total: Math.max(0, prev.total - 1),
        perItemToday: todayMap,
        perItemSession: sessionMap,
        triggeredMilestones: triggeredMap,
      };
    });
  }, [dhikr.id, sessionCount, setState]);

  useEffect(() => {
    if (!volumeKey || pickerOpen || activeMilestone) return;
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
  }, [volumeKey, pickerOpen, activeMilestone, increment]);

  const handleSelectDhikr = (item: TasbeehItem) => {
    setDhikrId(item.id);
    setCustomTarget(null);
    setState((prev) => ({
      ...prev,
      count: prev.perItemSession?.[item.id] ?? 0,
    }));
    setActiveMilestone(null);
    setPickerOpen(false);
    setPickerQuery('');
  };

  const handleResetSession = () => {
    setState((prev) => {
      const sessionMap = { ...(prev.perItemSession ?? {}) };
      sessionMap[dhikr.id] = 0;
      const triggeredMap = { ...(prev.triggeredMilestones ?? {}) };
      triggeredMap[dhikr.id] = [];
      return {
        ...prev,
        count: 0,
        perItemSession: sessionMap,
        triggeredMilestones: triggeredMap,
      };
    });
    setActiveMilestone(null);
    showToast(isUr ? 'گنتی ری سیٹ کر دی گئی' : 'Session counter reset to 0');
  };

  const categories: Array<{ id: FilterCategory; en: string; ur: string }> = [
    { id: 'all', en: 'All', ur: 'تمام' },
    { id: 'after-salah', en: 'After Salah', ur: 'بعد نماز' },
    { id: 'daily', en: 'Daily Dhikr', ur: 'روزانہ اذکار' },
    { id: 'istighfar', en: 'Istighfar', ur: 'استغفار' },
    { id: 'salawat', en: 'Durood', ur: 'درود شریف' },
  ];

  const renderRewardBlock = (reward: TasbeehReward) => (
    <article
      key={reward.id}
      className="space-y-2 border-t border-border/65 pt-3.5 first:border-t-0 first:pt-0"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
        <p className="font-semibold text-primary">
          {reward.source}
          <span className="mx-1.5 text-muted-foreground/70" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">{reward.reference}</span>
        </p>
        <p className="text-[11px] font-medium text-muted-foreground">
          {reward.recommendedCount && (
            <>
              <span className="font-semibold text-accent">{reward.recommendedCount}</span>
              <span className="mx-1.5 text-muted-foreground/60" aria-hidden="true">
                ·
              </span>
            </>
          )}
          <span className="font-semibold text-foreground/85">{reward.grading}</span>
        </p>
      </div>

      {(reward.gradingNoteEn || reward.gradingNoteUr) && (
        <p
          className={
            isUr
              ? 'font-urdu text-xs text-muted-foreground'
              : 'text-[11px] italic text-muted-foreground'
          }
          dir={isUr ? 'rtl' : undefined}
        >
          {isUr ? reward.gradingNoteUr : reward.gradingNoteEn}
        </p>
      )}

      {reward.arabic && (
        <p className="font-arabic pt-0.5 text-lg leading-[2] text-foreground" dir="rtl">
          {reward.arabic}
        </p>
      )}

      <p
        className={
          isUr
            ? 'font-urdu text-[15px] text-foreground/90'
            : 'text-[13px] leading-relaxed text-foreground/90'
        }
        dir={isUr ? 'rtl' : undefined}
      >
        {isUr ? reward.translationUr : reward.translationEn}
      </p>
    </article>
  );

  return (
    <div className="animate-tab space-y-5 pb-4" dir={dir}>
      <PageHeader
        eyebrow={isUr ? 'ذکر کا ساتھی' : 'Dhikr companion'}
        title={t('tasbeehTitle')}
        subtitle={
          isUr
            ? 'پرسکون گنتی، مسنون اہداف اور مستند احادیث کے فضائل'
            : 'Focused counting with authentic milestones and Hadith references'
        }
        backTo="/tools"
        icon="ri-fingerprint-line"
        actions={
          <div className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
            <span>
              <strong className="font-bold text-foreground">{dailyTotalCount}</strong>{' '}
              {isUr ? 'آج' : 'today'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-bold text-primary">{state.total}</strong>{' '}
              {isUr ? 'کل' : 'total'}
            </span>
          </div>
        }
      />

      {/* Focused Single-Column Sanctuary Container */}
      <div className="mx-auto w-full max-w-2xl space-y-5">
        {/* Main Counter Card */}
        <section className="noor-card overflow-hidden p-5 sm:p-7">
          {/* Active Tasbeeh Header + Prominent Choose Another Button */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/65 pb-4">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-muted-foreground">
                {isUr ? 'منتخب ذکر' : 'Selected Tasbeeh'}
              </p>
              <h2 className="mt-0.5 truncate font-display text-lg font-bold text-foreground sm:text-xl">
                {isUr ? dhikr.ur : dhikr.translit}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="noor-btn-ghost min-h-[44px] shrink-0 whitespace-nowrap !rounded-xl !px-4 !py-2 !text-xs font-semibold hover:border-primary/50 hover:text-primary"
            >
              <i className="ri-swap-line text-sm text-primary" />
              <span>{isUr ? 'دوسرا منتخب کریں' : 'Choose Another'}</span>
            </button>
          </div>

          {/* Active Arabic Dhikr & Meaning */}
          <div key={dhikr.id} className="animate-panel mx-auto mt-5 max-w-xl text-center">
            <p
              className="font-arabic text-2xl leading-[2.05] text-foreground sm:text-[32px]"
              dir="rtl"
            >
              {dhikr.ar}
            </p>
            <p className="mt-2 text-xs font-semibold text-primary sm:text-sm">
              {dhikr.translit}
            </p>
            <p
              className={
                isUr
                  ? 'font-urdu mt-1 text-[15px] text-muted-foreground'
                  : 'mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-[13px]'
              }
              dir={isUr ? 'rtl' : undefined}
            >
              {isUr ? dhikr.ur : dhikr.meaningEn}
            </p>
          </div>

          {/* Centerpiece Tactile Counting Ring */}
          <div className="mt-6 flex flex-col items-center">
            <div
              className="relative flex h-60 w-60 items-center justify-center rounded-full p-2.5 shadow-soft min-[380px]:h-64 min-[380px]:w-64 sm:h-72 sm:w-72"
              style={{
                background: `conic-gradient(rgb(var(--n-primary)) ${
                  progress * 360
                }deg, rgb(var(--n-border) / 0.55) 0deg)`,
              }}
            >
              {!animationsOff && rippleKey > 0 && (
                <span
                  key={rippleKey}
                  aria-hidden="true"
                  className="animate-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-primary/45"
                />
              )}

              <button
                type="button"
                onClick={increment}
                className={`relative z-10 flex h-full w-full cursor-pointer select-none flex-col items-center justify-center rounded-full border border-border/80 bg-card transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  pressed ? 'scale-[0.95]' : 'scale-100 hover:bg-surface/75'
                }`}
                aria-label={t('tasbeehTap')}
              >
                <span
                  key={bounceKey}
                  className={`${
                    !animationsOff && !reducedMotion ? 'animate-count-bounce' : ''
                  } font-display text-6xl font-bold leading-none tabular-nums text-foreground sm:text-7xl`}
                >
                  {sessionCount}
                </span>
                <span className="mt-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground tabular-nums">
                  / {ringGoal}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <i className="ri-fingerprint-line text-base" />
                  {t('tasbeehTap')}
                </span>
              </button>

              {!animationsOff && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-10 animate-glow rounded-full bg-[radial-gradient(circle,rgb(var(--n-primary)/0.2)_0%,transparent_70%)]"
                />
              )}
            </div>

            {/* Quiet unboxed progress summary */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
              <span>
                {isUr ? 'آج یہ ذکر:' : 'Today:'}{' '}
                <strong className="font-semibold text-foreground">{itemTodayCount}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isUr ? 'مکمل دور:' : 'Rounds:'}{' '}
                <strong className="font-semibold text-primary">{itemTotalRounds}</strong>
              </span>
              {nextAuthenticMilestone && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isUr ? 'اگلا مسنون ہدف:' : 'Next milestone:'}{' '}
                    <strong className="font-semibold text-accent">
                      {nextAuthenticMilestone.count}×
                    </strong>
                  </span>
                </>
              )}
            </div>

            {/* Milestone Progress Pills (interactive jump/awareness only when authentic milestones exist) */}
            {milestonesSorted.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground tabular-nums">
                {milestonesSorted.map((m) => {
                  const done = sessionCount >= m.count;
                  return (
                    <span
                      key={m.count}
                      className={`inline-flex items-center gap-1 ${
                        done ? 'font-semibold text-primary' : ''
                      }`}
                    >
                      <i
                        className={
                          done ? 'ri-checkbox-circle-fill text-primary' : 'ri-checkbox-blank-circle-line opacity-60'
                        }
                      />
                      {isUr ? `${m.count} مرتبہ` : `${m.count}×`}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Essential Controls Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-border/65 pt-4">
            {/* Target selector */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted-foreground rtl:ml-1 rtl:mr-0">
                {isUr ? 'ہدف' : 'Target'}
              </span>
              {targetPresets.map((preset) => {
                const active = activeTarget === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCustomTarget(preset === dhikr.target ? null : preset)}
                    className={`min-h-[40px] min-w-[44px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-surface text-foreground hover:border-primary/40'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>

            {/* Undo, Reset & Options toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={decrement}
                disabled={sessionCount <= 0}
                aria-label={isUr ? 'ایک کم کریں' : 'Undo last count'}
                title={isUr ? 'ایک کم کریں' : 'Undo (-1)'}
                className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="ri-arrow-go-back-line text-base" />
              </button>

              <button
                type="button"
                onClick={handleResetSession}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-rose-500/45 hover:text-rose-500 active:scale-[0.98]"
              >
                <i className="ri-restart-line text-sm" />
                <span>{t('tasbeehReset')}</span>
              </button>

              <button
                type="button"
                onClick={() => setControlsOpen((v) => !v)}
                aria-expanded={controlsOpen}
                aria-label={isUr ? 'کاؤنٹر ترتیبات' : 'Counter options'}
                title={isUr ? 'ترتیبات' : 'Options'}
                className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                  controlsOpen
                    ? 'border-primary/50 bg-primary/10 text-primary'
                    : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                }`}
              >
                <i className="ri-equalizer-line text-base" />
              </button>
            </div>
          </div>

          {/* Collapsible Haptics & Volume Key Controls */}
          {controlsOpen && (
            <div className="mt-4 divide-y divide-border/60 rounded-2xl border border-border/75 bg-surface/65 px-3.5">
              {[
                {
                  on: haptics,
                  set: setHaptics,
                  label: t('tasbeehVibrate'),
                  icon: 'ri-smartphone-line',
                },
                {
                  on: volumeKey,
                  set: setVolumeKey,
                  label: t('tasbeehVolume'),
                  icon: 'ri-volume-up-line',
                },
              ].map((toggle) => (
                <div key={toggle.label} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <i className={`${toggle.icon} text-base text-primary`} />
                    <span className="truncate text-xs font-semibold text-foreground">
                      {toggle.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggle.on}
                    onClick={() => toggle.set(!toggle.on)}
                    className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                      toggle.on ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-card shadow transition-all ${
                        toggle.on ? 'left-6' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Authentic Benefits & Hadith References Panel (Below Counter) */}
        <section className="noor-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-foreground">
              <i className="ri-book-open-line text-accent" />
              <span>
                {isUr ? 'مستند فضائل اور احادیث کے حوالے' : 'Authentic Benefits & Hadith References'}
              </span>
            </h2>
            <span className="text-xs text-muted-foreground tabular-nums">
              {dhikr.rewards.length}{' '}
              {dhikr.rewards.length === 1
                ? isUr
                  ? 'روایت'
                  : 'narration'
                : isUr
                  ? 'روایات'
                  : 'narrations'}
            </span>
          </div>

          {prescribedRewards.length > 0 && (
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                {isUr
                  ? 'مقررہ تعداد سے متعلق روایات'
                  : 'Count-Specific Narrations'}
              </p>
              <div className="space-y-3.5 rounded-2xl border border-border/75 bg-surface/55 p-4">
                {prescribedRewards.map(renderRewardBlock)}
              </div>
            </div>
          )}

          {generalRewards.length > 0 && (
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {isUr
                  ? 'عمومی فضیلت (بغیر مقررہ عدد)'
                  : 'General Virtues (No Fixed Count Prescribed)'}
              </p>
              <div className="space-y-3.5 rounded-2xl border border-border/75 bg-surface/55 p-4">
                {generalRewards.map(renderRewardBlock)}
              </div>
            </div>
          )}

          <p
            className={
              isUr
                ? 'font-urdu pt-1 text-xs text-muted-foreground'
                : 'pt-1 text-[11px] leading-relaxed text-muted-foreground'
            }
          >
            {isUr
              ? 'ہر حدیث کا حوالہ اور درجہ الگ الگ بیان کیا گیا ہے۔ عمومی فضائل کو کسی مخصوص تعداد کے ثواب کے ساتھ نہیں جوڑا گیا۔'
              : 'Each narration is presented separately with its standard reference and grading. General virtues are clearly distinguished from prescribed repetition counts.'}
          </p>
        </section>
      </div>

      {/* =================================================================== */}
      {/* "CHOOSE ANOTHER" TASBEEH PICKER MODAL                               */}
      {/* =================================================================== */}
      {pickerOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setPickerOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="tasbeeh-picker-title"
              onClick={(e) => e.stopPropagation()}
              className="noor-card flex max-h-[88dvh] w-full max-w-lg animate-pop flex-col overflow-hidden rounded-b-none shadow-lift sm:rounded-b-[1.25rem]"
            >
              {/* Modal Header with X close button */}
              <div className="flex items-start justify-between gap-3 border-b border-border/65 p-4 sm:p-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    {isUr ? 'مسنون تسبیحات' : 'Masnoon Library'}
                  </p>
                  <h3
                    id="tasbeeh-picker-title"
                    className="noor-title mt-0.5 text-lg font-bold text-foreground sm:text-xl"
                  >
                    {isUr ? 'تسبیح منتخب کریں' : 'Choose a Tasbeeh'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  aria-label={isUr ? 'بند کریں' : 'Close'}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  <i className="ri-close-line text-xl" />
                </button>
              </div>

              {/* Search & Category Tabs */}
              <div className="space-y-3 border-b border-border/55 px-4 py-3 sm:px-5">
                <div className="relative">
                  <i className="ri-search-line pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-muted-foreground rtl:left-auto rtl:right-3.5" />
                  <input
                    type="search"
                    value={pickerQuery}
                    onChange={(e) => setPickerQuery(e.target.value)}
                    placeholder={
                      isUr ? 'ذکر تلاش کریں...' : 'Search dhikr or meaning...'
                    }
                    className="noor-input pl-10 pr-3 !py-2.5 !text-sm rtl:pl-3 rtl:pr-10"
                  />
                </div>

                <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                  {categories.map((cat) => {
                    const active = pickerCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setPickerCategory(cat.id)}
                        className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground'
                        }`}
                      >
                        {isUr ? cat.ur : cat.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable List of All Existing Tasbeeh Options */}
              <div className="thin-scroll flex-1 divide-y divide-border/55 overflow-y-auto px-4 py-2 sm:px-5">
                {filteredItems.length === 0 ? (
                  <p className="py-10 text-center text-sm text-muted-foreground">
                    {isUr ? 'کوئی ذکر نہیں ملا' : 'No matching Tasbeeh found'}
                  </p>
                ) : (
                  filteredItems.map((item) => {
                    const selected = item.id === dhikr.id;
                    const countToday = state.perItemToday?.[item.id] ?? 0;
                    const milestoneCount = item.milestones?.length ?? 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectDhikr(item)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left transition-colors rtl:text-right ${
                          selected ? 'text-primary' : 'text-foreground hover:text-primary'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p
                            className="font-arabic truncate text-lg leading-[1.9] text-foreground"
                            dir="rtl"
                          >
                            {item.ar}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-semibold">
                            {isUr ? item.ur : item.translit}
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-muted-foreground tabular-nums">
                            <span>
                              {isUr ? `ہدف: ${item.target}` : `Default: ${item.target}×`}
                            </span>
                            {milestoneCount > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-accent">
                                  {isUr ? 'مسنون تعداد' : 'Prescribed count'}
                                </span>
                              </>
                            )}
                            {countToday > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-primary">
                                  {countToday} {isUr ? 'آج' : 'today'}
                                </span>
                              </>
                            )}
                          </p>
                        </div>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-surface text-muted-foreground'
                          }`}
                        >
                          <i className={selected ? 'ri-check-line text-lg' : 'ri-arrow-right-s-line text-lg rtl:rotate-180'} />
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* =================================================================== */}
      {/* AUTHENTIC MILESTONE COMPLETION CARD                                 */}
      {/* Triggered ONLY at authentically established prescribed counts       */}
      {/* =================================================================== */}
      {activeMilestone &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveMilestone(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="tasbeeh-milestone-title"
              onClick={(e) => e.stopPropagation()}
              className={`noor-card w-full max-w-md space-y-4 p-6 text-center shadow-lift ${
                animationsOff ? '' : 'animate-pop'
              }`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/12 text-primary">
                <i className="ri-checkbox-circle-fill text-3xl" />
              </div>

              <div>
                <p className="font-arabic text-2xl leading-relaxed text-primary" dir="rtl">
                  الْحَمْدُ لِلَّهِ
                </p>
                <h3
                  id="tasbeeh-milestone-title"
                  className="noor-title mt-1 text-2xl font-bold text-foreground"
                >
                  {isUr ? 'الحمد للہ' : 'Alhamdulillah'}
                </h3>
                <p className="mt-1 text-sm font-semibold text-foreground/90 tabular-nums">
                  {isUr
                    ? activeMilestone.milestone.titleUr
                    : activeMilestone.milestone.titleEn}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {isUr
                    ? activeMilestone.milestone.contextUr
                    : activeMilestone.milestone.contextEn}
                </p>
              </div>

              <div className="space-y-2 rounded-2xl border border-border/75 bg-surface/70 p-4 text-left rtl:text-right">
                <p
                  className={
                    isUr
                      ? 'font-urdu text-[15px] text-foreground/95'
                      : 'text-xs leading-relaxed text-foreground/95 sm:text-[13px]'
                  }
                >
                  {isUr
                    ? activeMilestone.milestone.virtueUr
                    : activeMilestone.milestone.virtueEn}
                </p>
                <p className="text-[11px] font-medium text-muted-foreground">
                  <span className="font-semibold text-primary">
                    {activeMilestone.milestone.source}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeMilestone.milestone.reference}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-semibold text-foreground/85">
                    {activeMilestone.milestone.grading}
                  </span>
                </p>
              </div>

              <p
                className={
                  isUr
                    ? 'font-urdu text-sm text-muted-foreground'
                    : 'text-xs leading-relaxed text-muted-foreground'
                }
              >
                {isUr
                  ? 'آپ نے مسنون تعداد مکمل کر لی ہے۔ اللہ تعالیٰ آپ کا ذکر قبول فرمائے اور آپ کو اجرِ عظیم عطا فرمائے۔'
                  : 'You have completed the prescribed remembrance. May Allah accept your Dhikr and reward you.'}
              </p>

              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setActiveMilestone(null)}
                  className="noor-btn-primary min-h-[46px] flex-1 !text-sm"
                >
                  {isUr ? 'جاری رکھیں' : 'Continue Counting'}
                </button>
                <button
                  type="button"
                  onClick={handleResetSession}
                  className="noor-btn-ghost min-h-[46px] sm:flex-none !text-sm"
                >
                  {isUr ? 'نیا دور' : 'Reset'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
