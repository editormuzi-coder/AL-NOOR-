import { useEffect, useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import {
  getAllPermissionStatuses,
  requestAppPermission,
  type AppPermissionState,
} from '@/src/lib/androidPermissions';
import type { ReminderPrefs } from '@/src/lib/deenJourneyStore';

interface RemindersSheetProps {
  open: boolean;
  prefs: ReminderPrefs;
  onChange: (patch: Partial<ReminderPrefs>) => void;
  onClose: () => void;
}

export function RemindersSheet({ open, prefs, onChange, onClose }: RemindersSheetProps) {
  const { lang, showToast } = useApp();
  const isUr = lang === 'ur';
  const [notifStatus, setNotifStatus] = useState<AppPermissionState>('prompt');

  useEffect(() => {
    if (!open) return;
    let mounted = true;
    getAllPermissionStatuses()
      .then((snap) => {
        if (mounted) setNotifStatus(snap.notifications);
      })
      .catch(() => {
        // Ignore unavailable APIs
      });
    return () => {
      mounted = false;
    };
  }, [open]);

  if (!open) return null;

  const handleToggleDeviceNotifs = async () => {
    if (prefs.deviceNotifications) {
      onChange({ deviceNotifications: false });
      return;
    }
    const status = await requestAppPermission('notifications');
    setNotifStatus(status);
    if (status === 'granted') {
      onChange({ deviceNotifications: true });
      showToast(isUr ? 'نوٹیفکیشنز فعال ہوگئیں' : 'Notifications enabled');
    } else {
      onChange({ deviceNotifications: false });
      showToast(
        isUr
          ? 'نوٹیفکیشن کی اجازت نہیں ملی — ان ایپ یاد دہانیاں فعال رہیں گی'
          : 'Permission not granted — in-app reminders remain active'
      );
    }
  };

  const rows: Array<{
    key: keyof ReminderPrefs;
    en: string;
    ur: string;
    subEn: string;
    subUr: string;
  }> = [
    {
      key: 'salahApproaching',
      en: 'Approaching Farz Salah',
      ur: 'نماز کا وقت قریب ہونے کی یاد دہانی',
      subEn: 'Uses your live Al Noor prayer times',
      subUr: 'ایپ کے اوقاتِ نماز سے منسلک',
    },
    {
      key: 'morningAzkar',
      en: 'Morning Azkar',
      ur: 'صبح کے اذکار',
      subEn: 'Shown gently between Fajr and Dhuhr if pending',
      subUr: 'فجر اور ظہر کے درمیان باقی ہونے پر',
    },
    {
      key: 'eveningAzkar',
      en: 'Evening Azkar',
      ur: 'شام کے اذکار',
      subEn: 'Shown between Asr and night if pending',
      subUr: 'عصر کے بعد باقی ہونے پر',
    },
    {
      key: 'quranDaily',
      en: 'Daily Quran Activity',
      ur: 'روزانہ قرآنی عمل',
      subEn: 'Gentle reminder if no reading logged yet',
      subUr: 'اگر آج تلاوت درج نہ ہو تو نرم یاد دہانی',
    },
    {
      key: 'beforeSleep',
      en: 'Before-Sleep Azkar',
      ur: 'سونے سے پہلے کے اذکار',
      subEn: 'Shown after Isha if still incomplete',
      subUr: 'عشاء کے بعد باقی ہونے پر',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[88] flex items-end justify-center p-3 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deen-reminders-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-panel border border-border bg-card p-5 shadow-lift">
        <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3">
          <div>
            <h2
              id="deen-reminders-title"
              className={
                isUr
                  ? 'font-urdu text-base font-bold text-foreground'
                  : 'font-display text-lg font-bold text-foreground'
              }
            >
              {isUr ? 'اسمارٹ یاد دہانی کی ترتیبات' : 'Smart Reminder Settings'}
            </h2>
            <p className="text-[11px] text-muted-foreground">
              {isUr
                ? 'مکمل شدہ اعمال کے لیے یاد دہانی نہیں دکھائی جاتی'
                : 'Completed activities are never reminded again today'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isUr ? 'بند کریں' : 'Close'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <div className="mt-3 space-y-2">
          {/* Master toggle */}
          <label className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-card border border-primary/30 bg-primary/8 px-3.5 py-2.5">
            <div>
              <p className="text-sm font-bold text-foreground">
                {isUr ? 'ان ایپ یاد دہانیاں فعال کریں' : 'Enable In-App Reminders'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {isUr ? 'ہوم اور دینی سفر ڈیش بورڈ پر' : 'Shown on Home & My Deen Journey'}
              </p>
            </div>
            <input
              type="checkbox"
              checked={prefs.enabled}
              onChange={(e) => onChange({ enabled: e.target.checked })}
              className="h-5 w-5 accent-[rgb(var(--n-primary))]"
            />
          </label>

          {rows.map((row) => (
            <label
              key={row.key}
              className={`flex min-h-[50px] cursor-pointer items-center justify-between gap-3 rounded-card border border-border bg-surface/60 px-3.5 py-2 ${
                prefs.enabled ? '' : 'opacity-50'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground">
                  {isUr ? row.ur : row.en}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {isUr ? row.subUr : row.subEn}
                </p>
              </div>
              <input
                type="checkbox"
                disabled={!prefs.enabled}
                checked={Boolean(prefs[row.key])}
                onChange={(e) => onChange({ [row.key]: e.target.checked })}
                className="h-5 w-5 shrink-0 accent-[rgb(var(--n-primary))]"
              />
            </label>
          ))}

          {/* Optional device notification permission */}
          <div className="mt-2 flex items-center justify-between gap-3 rounded-card border border-border bg-card px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-foreground">
                {isUr ? 'ڈیوائس نوٹیفکیشنز (اختیاری)' : 'Device Notifications (Optional)'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {isUr ? `موجودہ حالت: ${notifStatus}` : `Permission status: ${notifStatus}`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleDeviceNotifs}
              className={`min-h-[38px] shrink-0 !px-3 !text-xs ${
                prefs.deviceNotifications ? 'noor-btn-primary' : 'noor-btn-ghost'
              }`}
            >
              {prefs.deviceNotifications
                ? isUr
                  ? 'فعال'
                  : 'On'
                : isUr
                  ? 'اجازت دیں'
                  : 'Enable'}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="noor-btn-primary mt-4 min-h-[44px] w-full !text-xs"
        >
          {isUr ? 'محفوظ کریں اور بند کریں' : 'Save & Close'}
        </button>
      </div>
    </div>
  );
}
