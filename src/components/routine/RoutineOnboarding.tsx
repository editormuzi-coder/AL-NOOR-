import { useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import { PREDEFINED_HABITS } from '@/src/lib/routineCatalog';
import {
  getAlarmRuntimeCapabilities,
  requestAlarmNotificationPermission,
} from '@/src/lib/routineNotifications';
import {
  createEntityId,
  toLocalDateKey,
  type RoutineHabit,
  type RoutineState,
  type RoutineTask,
} from '@/src/lib/routineTracker';

interface RoutineOnboardingProps {
  state: RoutineState;
  onComplete: (nextState: RoutineState) => void;
  onSkip: () => void;
}

export function RoutineOnboarding({ state, onComplete, onSkip }: RoutineOnboardingProps) {
  const { lang, showToast } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskTime, setTaskTime] = useState('');
  const [selectedPresets, setSelectedPresets] = useState<string[]>([]);
  const [enableReminder, setEnableReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [permState, setPermState] = useState<NotificationPermission | 'unsupported'>(() =>
    getAlarmRuntimeCapabilities().notificationPermission
  );

  const togglePreset = (key: string) => {
    setSelectedPresets((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleRequestPerm = async () => {
    const res = await requestAlarmNotificationPermission();
    setPermState(res);
    if (res === 'granted') {
      setEnableReminder(true);
      showToast(lang === 'ur' ? 'نوٹیفیکیشن کی اجازت مل گئی' : 'Notifications enabled');
    } else if (res === 'denied') {
      showToast(
        lang === 'ur'
          ? 'براؤزر میں نوٹیفیکیشن بلاک ہیں — ایپ کے اندر یاد دہانی پھر بھی کام کرے گی'
          : 'Browser notifications blocked — in-app reminders still work'
      );
    }
  };

  const handleFinish = () => {
    const todayKey = toLocalDateKey();
    const now = Date.now();
    const newTasks: RoutineTask[] = [...state.tasks];
    const trimmedTitle = taskTitle.trim();

    if (trimmedTitle) {
      newTasks.push({
        id: createEntityId('task'),
        title: trimmedTitle,
        description: '',
        scheduledDate: todayKey,
        scheduledTime: taskTime,
        completed: false,
        completedDate: null,
        completedAt: null,
        reminder: enableReminder
          ? {
              enabled: true,
              time: reminderTime || taskTime || '09:00',
              repeat: 'once',
              weekdays: [0, 1, 2, 3, 4, 5, 6],
            }
          : undefined,
        createdAt: now,
        updatedAt: now,
      });
    }

    const existingPresetKeys = new Set(
      state.habits.map((h) => h.presetKey).filter((k): k is string => Boolean(k))
    );
    const newHabits: RoutineHabit[] = [...state.habits];

    for (const key of selectedPresets) {
      if (existingPresetKeys.has(key)) continue;
      const tpl = PREDEFINED_HABITS.find((p) => p.key === key);
      if (!tpl) continue;
      newHabits.push({
        id: createEntityId('habit'),
        title: lang === 'ur' ? tpl.titleUr : tpl.title,
        description: lang === 'ur' ? tpl.descriptionUr : tpl.description,
        scheduleType: tpl.defaultScheduleType,
        weekdays: [...tpl.defaultWeekdays],
        paused: false,
        reminder:
          enableReminder && tpl.defaultReminderTime
            ? {
                enabled: true,
                time: tpl.defaultReminderTime,
                repeat: tpl.defaultScheduleType === 'daily' ? 'daily' : 'weekdays',
                weekdays: [...tpl.defaultWeekdays],
              }
            : undefined,
        completionDates: [],
        presetKey: tpl.key,
        createdAt: now,
        updatedAt: now,
      });
    }

    onComplete({
      ...state,
      onboardingDone: true,
      tasks: newTasks,
      habits: newHabits,
    });
  };

  return (
    <section className="noor-card mx-auto w-full min-w-0 max-w-2xl overflow-hidden p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
            {lang === 'ur' ? `فوری آغاز · مرحلہ ${step} از ۳` : `Quick Setup · Step ${step} of 3`}
          </p>
          <h2 className="noor-title mt-1 text-xl font-bold text-foreground sm:text-2xl">
            {lang === 'ur' ? 'اپنی روزمرہ روٹین ترتیب دیں' : 'Build Your Daily Routine'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {lang === 'ur'
              ? 'چند آسان مراحل میں اپنا پہلا کام یا عادت شامل کریں، یا کسی بھی وقت آگے بڑھیں۔'
              : 'Set up your first task, choose optional habits, or skip right to your dashboard.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="noor-btn-ghost min-h-[44px] shrink-0 !px-3.5 !py-2 !text-xs text-muted-foreground hover:text-foreground"
        >
          {lang === 'ur' ? 'چھوڑیں' : 'Skip'}
        </button>
      </div>

      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= step ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="onboard-task-title"
              className="block text-xs font-semibold text-foreground"
            >
              {lang === 'ur' ? 'آج کا پہلا کام شامل کریں (اختیاری)' : 'Add your first task for today (optional)'}
            </label>
            <input
              id="onboard-task-title"
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder={
                lang === 'ur'
                  ? 'مثلاً: سورۃ الملک کی تلاوت یا درس کی تیاری'
                  : 'e.g. Finish Quran review or organize desk'
              }
              className="noor-input mt-2 w-full"
            />
          </div>

          <div className="max-w-xs">
            <label
              htmlFor="onboard-task-time"
              className="block text-xs font-semibold text-foreground"
            >
              {lang === 'ur' ? 'مقررہ وقت (اختیاری)' : 'Scheduled time (optional)'}
            </label>
            <input
              id="onboard-task-time"
              type="time"
              value={taskTime}
              onChange={(e) => setTaskTime(e.target.value)}
              className="noor-input mt-2 w-full"
              dir="ltr"
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-5">
          <p className="text-xs font-semibold text-foreground">
            {lang === 'ur'
              ? 'اپنی پسند کی روزمرہ عادتیں منتخب کریں (اختیاری)'
              : 'Pick helpful habits you want to follow (optional)'}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {lang === 'ur'
              ? 'صرف وہی منتخب کریں جو آپ کے لیے آسان ہوں — بعد میں کسی بھی وقت تبدیل کی جا سکتی ہیں۔'
              : 'Select only what fits your day. You can always customize or pause them later.'}
          </p>

          <div className="mt-3 grid min-w-0 gap-2 sm:grid-cols-2">
            {PREDEFINED_HABITS.map((item) => {
              const selected = selectedPresets.includes(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => togglePreset(item.key)}
                  className={`flex min-h-[48px] min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors rtl:text-right ${
                    selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-surface/60 text-foreground hover:border-primary/45'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">
                      {lang === 'ur' ? item.titleUr : item.title}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {lang === 'ur' ? item.descriptionUr : item.description}
                    </p>
                  </div>
                  <i
                    className={`shrink-0 text-lg ${
                      selected ? 'ri-checkbox-circle-fill text-primary' : 'ri-add-circle-line text-muted-foreground'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-border bg-surface/65 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground">
                  {lang === 'ur' ? 'اسمارٹ یاد دہانیاں فعال کریں' : 'Set a helpful reminder'}
                </p>
                <p className="mt-0.5 break-words text-xs text-muted-foreground">
                  {lang === 'ur'
                    ? 'کاموں اور عادتوں کے لیے وقت پر یاد دہانی حاصل کریں۔'
                    : 'Get a timely nudge when a task or habit is scheduled.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnableReminder((v) => !v)}
                className={`min-h-[44px] shrink-0 cursor-pointer rounded-btn border px-3.5 text-xs font-semibold transition-colors ${
                  enableReminder
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground'
                }`}
              >
                {enableReminder ? (lang === 'ur' ? 'آن' : 'Enabled') : lang === 'ur' ? 'آف' : 'Off'}
              </button>
            </div>

            {enableReminder && (
              <div className="mt-3 flex flex-wrap items-end gap-3 border-t border-border/70 pt-3">
                <div className="min-w-0 w-full sm:w-auto">
                  <label
                    htmlFor="onboard-rem-time"
                    className="block text-[11px] font-semibold text-muted-foreground"
                  >
                    {lang === 'ur' ? 'کام کی یاد دہانی کا وقت' : 'Task reminder time'}
                  </label>
                  <input
                    id="onboard-rem-time"
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="noor-input mt-1"
                    dir="ltr"
                  />
                </div>
                {permState === 'default' && (
                  <button
                    type="button"
                    onClick={handleRequestPerm}
                    className="noor-btn-ghost min-h-[44px] !px-3.5 !py-2 !text-xs"
                  >
                    <i className="ri-notification-3-line text-primary" />
                    {lang === 'ur' ? 'نوٹیفیکیشن کی اجازت دیں' : 'Allow Browser Notifications'}
                  </button>
                )}
              </div>
            )}

            {permState === 'denied' && (
              <p className="mt-3 text-[11px] leading-relaxed text-amber-700 dark:text-amber-300">
                {lang === 'ur'
                  ? 'براؤزر میں نوٹیفیکیشن بلاک ہیں۔ ایپ کے اندر یاد دہانیاں پھر بھی نظر آئیں گی۔'
                  : 'Browser notifications are currently blocked in site settings. In-app reminder banners will still appear while Al-Noor is open.'}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-primary/25 bg-primary/5 p-3.5 text-xs text-foreground">
            <p className="font-semibold text-primary">
              {lang === 'ur' ? 'آپ کی ابتدائی روٹین تیار ہے' : 'Ready to start'}
            </p>
            <p className="mt-1 text-muted-foreground">
              {lang === 'ur'
                ? `${taskTitle.trim() ? '۱ کام' : 'کوئی ابتدائی کام نہیں'} · ${selectedPresets.length} منتخب عادتیں`
                : `${taskTitle.trim() ? '1 task' : '0 initial tasks'} · ${selectedPresets.length} habit${selectedPresets.length === 1 ? '' : 's'} selected`}
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="noor-btn-ghost min-h-[44px] !px-4 !text-xs"
          >
            <i className="ri-arrow-left-line rtl:rotate-180" />
            {lang === 'ur' ? 'واپس' : 'Back'}
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
            className="noor-btn-primary min-h-[44px] !px-5 !text-xs"
          >
            {lang === 'ur' ? 'اگلا مرحلہ' : 'Continue'}
            <i className="ri-arrow-right-line rtl:rotate-180" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="noor-btn-primary min-h-[44px] !px-5 !text-xs"
          >
            <i className="ri-check-line" />
            {lang === 'ur' ? 'میری روٹین بنائیں' : 'Create My Routine'}
          </button>
        )}
      </div>
    </section>
  );
}
