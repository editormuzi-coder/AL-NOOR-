import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '@/src/context/AppContext';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  buildHabitSnoozeReminder,
  buildTaskSnoozeReminder,
  getAlarmRuntimeCapabilities,
  requestAlarmNotificationPermission,
} from '@/src/lib/routineNotifications';
import { formatTimeDisplay, type RoutineState } from '@/src/lib/routineTracker';

interface RemindersModalProps {
  open: boolean;
  state: RoutineState;
  onUpdateState: (updater: (prev: RoutineState) => RoutineState) => void;
  onClose: () => void;
}

export function RemindersModal({
  open,
  state,
  onUpdateState,
  onClose,
}: RemindersModalProps) {
  const { lang, dir, showToast } = useApp();
  const [caps, setCaps] = useState(() => getAlarmRuntimeCapabilities());

  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    setCaps(getAlarmRuntimeCapabilities());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const activeTaskReminders = state.tasks.filter(
    (t) => !t.completed && t.reminder?.enabled
  );
  const activeHabitReminders = state.habits.filter(
    (h) => !h.paused && h.reminder?.enabled
  );

  const handleRequestPermission = async () => {
    const res = await requestAlarmNotificationPermission();
    setCaps(getAlarmRuntimeCapabilities());
    if (res === 'granted') {
      showToast(lang === 'ur' ? 'نوٹیفیکیشن فعال ہو گئے' : 'Notifications enabled');
    } else if (res === 'denied') {
      showToast(
        lang === 'ur'
          ? 'براؤزر کی جانب سے نوٹیفیکیشن بلاک ہیں'
          : 'Notifications are blocked by browser settings'
      );
    }
  };

  const toggleMaster = () => {
    onUpdateState((prev) => ({
      ...prev,
      notificationSettings: {
        ...prev.notificationSettings,
        enabled: !prev.notificationSettings.enabled,
      },
    }));
  };

  const toggleSound = () => {
    onUpdateState((prev) => ({
      ...prev,
      notificationSettings: {
        ...prev.notificationSettings,
        soundEnabled: !prev.notificationSettings.soundEnabled,
      },
    }));
  };

  const disableReminder = (kind: 'task' | 'habit', id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      tasks:
        kind === 'task'
          ? prev.tasks.map((t) =>
              t.id === id && t.reminder
                ? { ...t, reminder: { ...t.reminder, enabled: false, snoozedUntil: null } }
                : t
            )
          : prev.tasks,
      habits:
        kind === 'habit'
          ? prev.habits.map((h) =>
              h.id === id && h.reminder
                ? { ...h, reminder: { ...h.reminder, enabled: false, snoozedUntil: null } }
                : h
            )
          : prev.habits,
    }));
    showToast(lang === 'ur' ? 'یاد دہانی بند کر دی گئی' : 'Reminder turned off');
  };

  const snoozeReminder = (kind: 'task' | 'habit', id: string, minutes: number) => {
    const now = Date.now();
    onUpdateState((prev) => ({
      ...prev,
      tasks:
        kind === 'task'
          ? prev.tasks.map((t) => (t.id === id ? buildTaskSnoozeReminder(t, minutes, now) : t))
          : prev.tasks,
      habits:
        kind === 'habit'
          ? prev.habits.map((h) => (h.id === id ? buildHabitSnoozeReminder(h, minutes, now) : h))
          : prev.habits,
    }));
    showToast(
      lang === 'ur'
        ? `${minutes} منٹ کے لیے مؤخر کر دیا گیا`
        : `Snoozed for ${minutes} minutes`
    );
  };

  return createPortal(
    <div
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminders-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[min(88dvh,calc(100dvh-1.5rem))] w-full max-w-lg flex-col overflow-hidden rounded-b-none rounded-t-3xl border border-border bg-card shadow-lift sm:rounded-panel"
      >
        {/* Fixed Non-Scrolling Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/70 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
              <i className="ri-notification-3-line text-lg" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="reminders-modal-title" className="truncate text-base font-bold text-foreground">
                {lang === 'ur' ? 'اسمارٹ یاد دہانیاں اور اطلاعات' : 'Smart Reminders & Alerts'}
              </h2>
              <p className="truncate text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'کاموں اور عادتوں کے اوقات اور نوٹیفیکیشن کنٹرول'
                  : 'Notification preferences and active schedules'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ur' ? 'بند کریں' : 'Close'}
            className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain thin-scroll px-4 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-5">
          {/* Permission Status Box */}
          <div className="rounded-xl border border-border bg-surface/65 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground">
                  {lang === 'ur' ? 'براؤزر نوٹیفیکیشن کی حیثیت' : 'Browser Notification Permission'}
                </p>
                <p className="mt-0.5 break-words text-[11px] leading-relaxed text-muted-foreground">
                  {!caps.supportsWebNotifications
                    ? lang === 'ur'
                      ? 'یہ براؤزر سسٹم نوٹیفیکیشن سپورٹ نہیں کرتا — ایپ کھلی ہونے پر اندرونی الرٹ دکھایا جائے گا۔'
                      : 'This browser does not support OS notifications. In-app reminder prompts will still appear while Al-Noor is open.'
                    : caps.notificationPermission === 'granted'
                      ? lang === 'ur'
                        ? 'اجازت ملی ہوئی ہے — مقررہ وقت پر نوٹیفیکیشن بھیجا جائے گا۔'
                        : 'Granted — alerts will notify you when tasks or habits are due.'
                      : caps.notificationPermission === 'denied'
                        ? lang === 'ur'
                          ? 'اجازت بلاک ہے — براؤزر کے ایڈریس بار سے نوٹیفیکیشن کی اجازت بحال کریں۔ ایپ کے اندر الرٹ اب بھی کام کریں گے۔'
                          : 'Blocked in browser settings. Allow notifications in your browser site settings for system alerts; in-app prompts still work.'
                        : lang === 'ur'
                          ? 'ابھی اجازت طلب نہیں کی گئی — فعال کرنے کے لیے بٹن دبائیں۔'
                          : 'Not yet enabled — grant permission to receive system notifications.'}
                </p>
              </div>
              {caps.supportsWebNotifications && caps.notificationPermission === 'default' && (
                <button
                  type="button"
                  onClick={handleRequestPermission}
                  className="noor-btn-primary min-h-[44px] shrink-0 !px-3.5 !py-2 !text-xs"
                >
                  <i className="ri-notification-badge-line" />
                  {lang === 'ur' ? 'اجازت دیں' : 'Enable Notifications'}
                </button>
              )}
            </div>
          </div>

          {/* App Notification Controls */}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={toggleMaster}
              className={`flex min-h-[48px] min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors rtl:text-right ${
                state.notificationSettings.enabled
                  ? 'border-primary/45 bg-primary/8'
                  : 'border-border bg-surface/50'
              }`}
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-foreground">
                  {lang === 'ur' ? 'روٹین یاد دہانیاں' : 'Routine Reminders'}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {state.notificationSettings.enabled
                    ? lang === 'ur'
                      ? 'فعال'
                      : 'Active'
                    : lang === 'ur'
                      ? 'بند'
                      : 'Muted'}
                </p>
              </div>
              <i
                className={`shrink-0 text-xl ${
                  state.notificationSettings.enabled
                    ? 'ri-toggle-fill text-primary'
                    : 'ri-toggle-line text-muted-foreground'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              className={`flex min-h-[48px] min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors rtl:text-right ${
                state.notificationSettings.soundEnabled
                  ? 'border-primary/45 bg-primary/8'
                  : 'border-border bg-surface/50'
              }`}
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-foreground">
                  {lang === 'ur' ? 'ہلکی گھنٹی کی آواز' : 'Gentle Chime'}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {state.notificationSettings.soundEnabled
                    ? lang === 'ur'
                      ? 'آن'
                      : 'On'
                    : lang === 'ur'
                      ? 'آف'
                      : 'Silent'}
                </p>
              </div>
              <i
                className={`shrink-0 text-xl ${
                  state.notificationSettings.soundEnabled
                    ? 'ri-volume-up-line text-primary'
                    : 'ri-volume-mute-line text-muted-foreground'
                }`}
              />
            </button>
          </div>

          {/* Active Scheduled Reminders List */}
          <div className="mt-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {lang === 'ur' ? 'فعال یاد دہانیاں' : 'Active Reminders'} (
              {activeTaskReminders.length + activeHabitReminders.length})
            </h3>

            {activeTaskReminders.length === 0 && activeHabitReminders.length === 0 ? (
              <p className="mt-2 break-words rounded-xl border border-border/70 bg-surface/50 p-4 text-center text-xs text-muted-foreground">
                {lang === 'ur'
                  ? 'اس وقت کوئی فعال یاد دہانی مقرر نہیں۔ کسی کام یا عادت میں ترمیم کر کے یاد دہانی شامل کریں۔'
                  : 'No active reminders scheduled right now. Edit any task or habit to set a reminder time.'}
              </p>
            ) : (
              <div className="mt-2.5 space-y-2">
                {activeTaskReminders.map((t) => (
                  <div
                    key={t.id}
                    className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-xs font-bold text-foreground">{t.title}</p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {lang === 'ur' ? 'کام' : 'Task'} ·{' '}
                        {formatTimeDisplay(t.reminder?.time, lang)} ·{' '}
                        {t.reminder?.repeat === 'daily'
                          ? lang === 'ur'
                            ? 'روزانہ'
                            : 'Daily'
                          : t.reminder?.repeat === 'weekdays'
                            ? lang === 'ur'
                              ? 'مخصوص دن'
                              : 'Weekdays'
                            : t.scheduledDate}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => snoozeReminder('task', t.id, 10)}
                        className="min-h-[38px] cursor-pointer rounded-lg border border-border bg-card px-2.5 text-[11px] font-semibold text-foreground hover:border-primary/45"
                      >
                        {lang === 'ur' ? '+۱۰ منٹ' : 'Snooze 10m'}
                      </button>
                      <button
                        type="button"
                        onClick={() => disableReminder('task', t.id)}
                        className="min-h-[38px] cursor-pointer rounded-lg border border-border bg-card px-2.5 text-[11px] font-semibold text-muted-foreground hover:text-rose-500"
                      >
                        {lang === 'ur' ? 'بند' : 'Off'}
                      </button>
                    </div>
                  </div>
                ))}

                {activeHabitReminders.map((h) => (
                  <div
                    key={h.id}
                    className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-xs font-bold text-foreground">{h.title}</p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {lang === 'ur' ? 'عادت' : 'Habit'} ·{' '}
                        {formatTimeDisplay(h.reminder?.time, lang)} ·{' '}
                        {h.scheduleType === 'daily'
                          ? lang === 'ur'
                            ? 'روزانہ'
                            : 'Daily'
                          : lang === 'ur'
                            ? 'منتخب دن'
                            : 'Custom days'}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => snoozeReminder('habit', h.id, 10)}
                        className="min-h-[38px] cursor-pointer rounded-lg border border-border bg-card px-2.5 text-[11px] font-semibold text-foreground hover:border-primary/45"
                      >
                        {lang === 'ur' ? '+۱۰ منٹ' : 'Snooze 10m'}
                      </button>
                      <button
                        type="button"
                        onClick={() => disableReminder('habit', h.id)}
                        className="min-h-[38px] cursor-pointer rounded-lg border border-border bg-card px-2.5 text-[11px] font-semibold text-muted-foreground hover:text-rose-500"
                      >
                        {lang === 'ur' ? 'بند' : 'Off'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer Close Action */}
        <div className="shrink-0 border-t border-border/70 bg-card px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-5">
          <button
            type="button"
            onClick={onClose}
            className="noor-btn-ghost min-h-[44px] w-full !text-xs"
          >
            {lang === 'ur' ? 'بند کریں' : 'Close'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
