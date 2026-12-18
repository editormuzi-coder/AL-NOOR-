import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const androidDir = path.join(rootDir, 'android');
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
  console.error(`[configure-android] AndroidManifest.xml not found at ${manifestPath}`);
  process.exit(1);
}

let manifest = fs.readFileSync(manifestPath, 'utf8');

const requiredEntries = [
  {
    check: 'android.permission.INTERNET',
    line: '    <uses-permission android:name="android.permission.INTERNET" />',
  },
  {
    check: 'android.permission.ACCESS_NETWORK_STATE',
    line: '    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />',
  },
  {
    check: 'android.permission.RECORD_AUDIO',
    line: '    <uses-permission android:name="android.permission.RECORD_AUDIO" />',
  },
  {
    check: 'android.permission.MODIFY_AUDIO_SETTINGS',
    line: '    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
  },
  {
    check: 'android.permission.ACCESS_COARSE_LOCATION',
    line: '    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  },
  {
    check: 'android.permission.ACCESS_FINE_LOCATION',
    line: '    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
  },
  {
    check: 'android.permission.POST_NOTIFICATIONS',
    line: '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  },
  {
    check: 'android.permission.SCHEDULE_EXACT_ALARM',
    line: '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />',
  },
  {
    check: 'android.permission.USE_EXACT_ALARM',
    line: '    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />',
  },
  {
    check: 'android.permission.RECEIVE_BOOT_COMPLETED',
    line: '    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />',
  },
  {
    check: 'android.permission.WAKE_LOCK',
    line: '    <uses-permission android:name="android.permission.WAKE_LOCK" />',
  },
  {
    check: 'android.permission.FOREGROUND_SERVICE"',
    line: '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />',
  },
  {
    check: 'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
    line: '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />',
  },
  {
    check: 'android.permission.USE_FULL_SCREEN_INTENT',
    line: '    <uses-permission android:name="android.permission.USE_FULL_SCREEN_INTENT" />',
  },
  {
    check: 'android.permission.VIBRATE',
    line: '    <uses-permission android:name="android.permission.VIBRATE" />',
  },
  {
    check: 'android.permission.WRITE_EXTERNAL_STORAGE',
    line: '    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />',
  },
  {
    check: 'android.hardware.microphone',
    line: '    <uses-feature android:name="android.hardware.microphone" android:required="false" />',
  },
  {
    check: 'android.hardware.location.gps',
    line: '    <uses-feature android:name="android.hardware.location.gps" android:required="false" />',
  },
  {
    check: 'android.hardware.sensor.compass',
    line: '    <uses-feature android:name="android.hardware.sensor.compass" android:required="false" />',
  },
  {
    check: 'android.hardware.sensor.accelerometer',
    line: '    <uses-feature android:name="android.hardware.sensor.accelerometer" android:required="false" />',
  },
  {
    check: 'android.hardware.sensor.gyroscope',
    line: '    <uses-feature android:name="android.hardware.sensor.gyroscope" android:required="false" />',
  },
];

const missingLines = requiredEntries
  .filter((entry) => !manifest.includes(entry.check))
  .map((entry) => entry.line);

if (missingLines.length > 0) {
  manifest = manifest.replace('</manifest>', `${missingLines.join('\n')}\n</manifest>`);
}

if (!manifest.includes('android:usesCleartextTraffic=')) {
  manifest = manifest.replace(
    '<application',
    '<application\n        android:usesCleartextTraffic="true"'
  );
}

// Ensure MainActivity resizes cleanly when Android soft keyboard opens (e.g. AI Scholar composer)
if (manifest.includes('MainActivity') && !manifest.includes('android:windowSoftInputMode=')) {
  manifest = manifest.replace(
    /(<activity[^>]*MainActivity[^>]*)/,
    '$1\n            android:windowSoftInputMode="adjustResize"'
  );
}

// Register JamaatAlarmActivity, JamaatAlarmReceiver, BootCompletedReceiver, JamaatAlarmService
const alarmComponents = [
  {
    check: 'JamaatAlarmActivity',
    block: `        <activity
            android:name=".JamaatAlarmActivity"
            android:exported="false"
            android:launchMode="singleTop"
            android:showWhenLocked="true"
            android:turnScreenOn="true"
            android:excludeFromRecents="true"
            android:theme="@android:style/Theme.DeviceDefault.NoActionBar" />`,
  },
  {
    check: 'JamaatAlarmReceiver',
    block: `        <receiver
            android:name=".JamaatAlarmReceiver"
            android:enabled="true"
            android:exported="false" />`,
  },
  {
    check: 'BootCompletedReceiver',
    block: `        <receiver
            android:name=".BootCompletedReceiver"
            android:enabled="true"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
        </receiver>`,
  },
  {
    check: 'JamaatAlarmService',
    block: `        <service
            android:name=".JamaatAlarmService"
            android:enabled="true"
            android:exported="false"
            android:foregroundServiceType="mediaPlayback" />`,
  },
  {
    check: '.fileprovider',
    block: `        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="\${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths" />
        </provider>`,
  },
];

const missingComponents = alarmComponents
  .filter((c) => !manifest.includes(c.check))
  .map((c) => c.block);

if (missingComponents.length > 0) {
  manifest = manifest.replace('</application>', `${missingComponents.join('\n')}\n    </application>`);
}

fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('[configure-android] Updated AndroidManifest.xml with permissions, adjustResize, and alarm components.');

// Copy complete offline Adhan MP3 into res/raw/jamaat_azan_full.mp3 (remove legacy chime if present)
const rawResDir = path.join(androidDir, 'app', 'src', 'main', 'res', 'raw');
fs.mkdirSync(rawResDir, { recursive: true });
const legacyChimePath = path.join(rawResDir, 'jamaat_azan_chime.wav');
if (fs.existsSync(legacyChimePath)) {
  fs.unlinkSync(legacyChimePath);
}
const sourceAdhanMp3 = path.join(rootDir, 'public', 'audio', 'adhan.mp3');
const targetAdhanRawMp3 = path.join(rawResDir, 'jamaat_azan_full.mp3');
if (fs.existsSync(sourceAdhanMp3)) {
  fs.copyFileSync(sourceAdhanMp3, targetAdhanRawMp3);
  console.log('[configure-android] Copied public/audio/adhan.mp3 -> res/raw/jamaat_azan_full.mp3.');
} else {
  console.warn('[configure-android] Warning: public/audio/adhan.mp3 not found; native alarm audio missing.');
}

// Ensure FileProvider XML includes shared_cards cache path for native Card Studio image sharing
const xmlResDir = path.join(androidDir, 'app', 'src', 'main', 'res', 'xml');
const filePathsXmlPath = path.join(xmlResDir, 'file_paths.xml');
fs.mkdirSync(xmlResDir, { recursive: true });
if (fs.existsSync(filePathsXmlPath)) {
  let filePathsXml = fs.readFileSync(filePathsXmlPath, 'utf8');
  let changed = false;
  if (!filePathsXml.includes('alnoor_shared_cache')) {
    filePathsXml = filePathsXml.replace(
      '</paths>',
      '    <cache-path name="alnoor_shared_cache" path="shared_cards/" />\n</paths>'
    );
    changed = true;
  }
  if (!filePathsXml.includes('alnoor_ext_cache')) {
    filePathsXml = filePathsXml.replace(
      '</paths>',
      '    <external-cache-path name="alnoor_ext_cache" path="shared_cards/" />\n</paths>'
    );
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(filePathsXmlPath, filePathsXml, 'utf8');
    console.log('[configure-android] Updated res/xml/file_paths.xml with shared_cards cache paths.');
  }
} else {
  const defaultFilePathsXml = `<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <external-files-path name="my_images" path="Pictures" />
    <cache-path name="alnoor_shared_cache" path="shared_cards/" />
    <external-cache-path name="alnoor_ext_cache" path="shared_cards/" />
</paths>
`;
  fs.writeFileSync(filePathsXmlPath, defaultFilePathsXml, 'utf8');
  console.log('[configure-android] Created res/xml/file_paths.xml for FileProvider.');
}

function findMainActivity(dir) {
  if (!fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nested = findMainActivity(fullPath);
      if (nested) return nested;
    } else if (entry.name === 'MainActivity.java') {
      return fullPath;
    }
  }
  return null;
}

const javaRoot = path.join(androidDir, 'app', 'src', 'main', 'java');
const mainActivityPath =
  findMainActivity(javaRoot) ||
  path.join(javaRoot, 'com', 'alnoor', 'islamicapp', 'MainActivity.java');
const javaPackageDir = path.dirname(mainActivityPath);

let packageName = 'com.alnoor.islamicapp';
if (fs.existsSync(mainActivityPath)) {
  const existing = fs.readFileSync(mainActivityPath, 'utf8');
  const pkgMatch = existing.match(/^\s*package\s+([a-zA-Z0-9_.]+)\s*;/m);
  if (pkgMatch?.[1]) {
    packageName = pkgMatch[1];
  }
}

const schedulerSource = `package ${packageName};

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.text.TextUtils;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONObject;

public final class JamaatAlarmScheduler {
    private static final String PREFS_NAME = "alnoor_jamaat_prefs";
    private static final String KEY_ALARMS_JSON = "alarms_json";
    private static final String KEY_PENDING_TRIGGERED = "pending_alarm_json";
    private static final String[] SALAH_KEYS = {"fajr", "dhuhr", "asr", "maghrib", "isha"};

    private JamaatAlarmScheduler() {}

    public static int requestCodeForKey(String key) {
        if ("fajr".equals(key)) return 4101;
        if ("dhuhr".equals(key)) return 4102;
        if ("asr".equals(key)) return 4103;
        if ("maghrib".equals(key)) return 4104;
        if ("isha".equals(key)) return 4105;
        return 4199;
    }

    public static boolean canScheduleExactAlarms(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            return am.canScheduleExactAlarms();
        }
        return true;
    }

    public static void savePendingTriggeredAlarm(Context ctx, String json) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (TextUtils.isEmpty(json)) {
            prefs.edit().remove(KEY_PENDING_TRIGGERED).apply();
        } else {
            prefs.edit().putString(KEY_PENDING_TRIGGERED, json).apply();
        }
    }

    public static String getPendingTriggeredAlarmJson(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        return prefs.getString(KEY_PENDING_TRIGGERED, "");
    }

    public static void scheduleFromJson(Context ctx, String alarmsJson) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(KEY_ALARMS_JSON, alarmsJson == null ? "[]" : alarmsJson).apply();
        rescheduleFromPrefs(ctx);
    }

    public static void rescheduleFromPrefs(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String raw = prefs.getString(KEY_ALARMS_JSON, "[]");
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        cancelAll(ctx, false);

        try {
            JSONArray arr = new JSONArray(raw);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject obj = arr.optJSONObject(i);
                if (obj == null) continue;
                String key = obj.optString("key", "");
                boolean enabled = obj.optBoolean("enabled", false);
                String jamaatTime = obj.optString("jamaatTime", "").trim();
                if (!enabled || jamaatTime.length() < 4) continue;

                String[] parts = jamaatTime.split(":");
                if (parts.length != 2) continue;
                int hh = Integer.parseInt(parts[0].trim());
                int mm = Integer.parseInt(parts[1].trim());
                if (hh < 0 || hh > 23 || mm < 0 || mm > 59) continue;

                Calendar cal = Calendar.getInstance();
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                cal.set(Calendar.HOUR_OF_DAY, hh);
                cal.set(Calendar.MINUTE, mm);
                if (cal.getTimeInMillis() <= System.currentTimeMillis() + 2000L) {
                    cal.add(Calendar.DAY_OF_YEAR, 1);
                }

                Intent intent = new Intent(ctx, JamaatAlarmReceiver.class);
                intent.setAction("com.alnoor.action.JAMAAT_ALARM_" + key.toUpperCase());
                intent.putExtra("prayerKey", key);
                intent.putExtra("labelEn", obj.optString("labelEn", key));
                intent.putExtra("labelUr", obj.optString("labelUr", key));
                intent.putExtra("jamaatTime", jamaatTime);
                intent.putExtra("azanTime", obj.optString("azanTime", ""));
                intent.putExtra("lang", obj.optString("lang", "en"));

                int flags = PendingIntent.FLAG_UPDATE_CURRENT;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    flags |= PendingIntent.FLAG_IMMUTABLE;
                }
                PendingIntent pi = PendingIntent.getBroadcast(
                    ctx,
                    requestCodeForKey(key),
                    intent,
                    flags
                );

                long triggerAtMs = cal.getTimeInMillis();
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP && canScheduleExactAlarms(ctx)) {
                        Intent showIntent = new Intent(ctx, MainActivity.class);
                        showIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                        PendingIntent showPi = PendingIntent.getActivity(ctx, requestCodeForKey(key) + 20, showIntent, flags);
                        am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        if (canScheduleExactAlarms(ctx)) {
                            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                        } else {
                            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                        }
                    } else {
                        am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    }
                } catch (SecurityException se) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    } else {
                        am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    }
                }
            }
        } catch (Exception ignored) {
            // ignore malformed JSON
        }
    }

    public static void cancelAll(Context ctx, boolean clearPrefs) {
        if (clearPrefs) {
            ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_ALARMS_JSON, "[]")
                .apply();
        }
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        int flags = PendingIntent.FLAG_NO_CREATE;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        for (String key : SALAH_KEYS) {
            Intent intent = new Intent(ctx, JamaatAlarmReceiver.class);
            intent.setAction("com.alnoor.action.JAMAAT_ALARM_" + key.toUpperCase());
            PendingIntent pi = PendingIntent.getBroadcast(ctx, requestCodeForKey(key), intent, flags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
        }
    }
}
`;

const receiverSource = `package ${packageName};

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.PowerManager;

public class JamaatAlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wl = null;
        if (pm != null) {
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "alnoor:JamaatAlarmReceiver");
            wl.acquire(10000L);
        }

        try {
            Intent serviceIntent = new Intent(context, JamaatAlarmService.class);
            serviceIntent.putExtra("prayerKey", intent.getStringExtra("prayerKey"));
            serviceIntent.putExtra("labelEn", intent.getStringExtra("labelEn"));
            serviceIntent.putExtra("labelUr", intent.getStringExtra("labelUr"));
            serviceIntent.putExtra("jamaatTime", intent.getStringExtra("jamaatTime"));
            serviceIntent.putExtra("azanTime", intent.getStringExtra("azanTime"));
            serviceIntent.putExtra("lang", intent.getStringExtra("lang"));

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }

            // Re-arm for tomorrow's occurrence at the exact same Jamaat time
            JamaatAlarmScheduler.rescheduleFromPrefs(context);
        } finally {
            if (wl != null && wl.isHeld()) {
                wl.release();
            }
        }
    }
}
`;

const serviceSource = `package ${packageName};

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import androidx.core.app.NotificationCompat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONObject;

public class JamaatAlarmService extends Service {
    public static final String CHANNEL_ID = "alnoor_jamaat_alarm_v1";
    public static final int NOTIF_ID = 4201;
    public static final String ACTION_DISMISS = "com.alnoor.action.DISMISS_JAMAAT_ALARM";
    public static final String BROADCAST_TRIGGERED = "com.alnoor.event.ALARM_TRIGGERED";
    public static final String BROADCAST_DISMISSED = "com.alnoor.event.ALARM_DISMISSED";

    private MediaPlayer player;
    private Vibrator vibrator;
    private AudioManager audioManager;
    private AudioFocusRequest audioFocusRequest;
    // Declare callback dependencies before the listener that references them.
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable autoStopRunnable = () -> stopSelf();
    private final AudioManager.OnAudioFocusChangeListener focusChangeListener = (focusChange) -> {
        if (focusChange == AudioManager.AUDIOFOCUS_LOSS
                || focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
            handler.removeCallbacks(autoStopRunnable);
            stopAudioAndVibration();
            dismissEverything(JamaatAlarmService.this);
            stopSelf();
        }
    };

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_DISMISS.equals(intent.getAction())) {
            handler.removeCallbacks(autoStopRunnable);
            stopAudioAndVibration();
            dismissEverything(this);
            stopSelf();
            return START_NOT_STICKY;
        }

        String prayerKey = intent != null ? intent.getStringExtra("prayerKey") : "fajr";
        String labelEn = intent != null ? intent.getStringExtra("labelEn") : prayerKey;
        String labelUr = intent != null ? intent.getStringExtra("labelUr") : prayerKey;
        String jamaatTime = intent != null ? intent.getStringExtra("jamaatTime") : "";
        String azanTime = intent != null ? intent.getStringExtra("azanTime") : "";
        String lang = intent != null ? intent.getStringExtra("lang") : "en";
        if (prayerKey == null) prayerKey = "fajr";
        if (labelEn == null) labelEn = prayerKey;
        if (labelUr == null) labelUr = prayerKey;
        if (jamaatTime == null) jamaatTime = "";
        if (azanTime == null) azanTime = "";

        String dateKey = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        String firedKey = prayerKey + "|" + dateKey + "|" + jamaatTime;

        String payloadJson = "";
        try {
            JSONObject obj = new JSONObject();
            obj.put("prayerKey", prayerKey);
            obj.put("prayerLabel", labelEn);
            obj.put("prayerLabelUr", labelUr);
            obj.put("jamaatTime", jamaatTime);
            obj.put("azanTime", azanTime);
            obj.put("firedKey", firedKey);
            obj.put("triggeredAt", System.currentTimeMillis());
            payloadJson = obj.toString();
            JamaatAlarmScheduler.savePendingTriggeredAlarm(this, payloadJson);
        } catch (Exception ignored) {}

        ensureNotificationChannel();

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        Intent alarmActivityIntent = new Intent(this, JamaatAlarmActivity.class);
        alarmActivityIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        alarmActivityIntent.putExtra("prayerKey", prayerKey);
        alarmActivityIntent.putExtra("labelEn", labelEn);
        alarmActivityIntent.putExtra("labelUr", labelUr);
        alarmActivityIntent.putExtra("jamaatTime", jamaatTime);
        alarmActivityIntent.putExtra("azanTime", azanTime);
        alarmActivityIntent.putExtra("lang", lang);

        PendingIntent fullScreenPi = PendingIntent.getActivity(this, 10, alarmActivityIntent, piFlags);

        Intent dismissIntent = new Intent(this, JamaatAlarmService.class);
        dismissIntent.setAction(ACTION_DISMISS);
        PendingIntent dismissPi = PendingIntent.getService(this, 11, dismissIntent, piFlags);

        boolean isUrdu = "ur".equals(lang);
        String title = isUrdu ? ("جماعت کا وقت: " + labelUr) : ("Jamaat Time: " + labelEn);
        String body = isUrdu
            ? (labelUr + " کی جماعت (" + jamaatTime + ") شروع ہونے والی ہے")
            : (labelEn + " Jamaat alarm at " + jamaatTime);

        Notification notif = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title)
            .setContentText(body)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(false)
            .setFullScreenIntent(fullScreenPi, true)
            .setContentIntent(fullScreenPi)
            .addAction(
                android.R.drawable.ic_menu_close_clear_cancel,
                isUrdu ? "اذان بند کریں" : "Stop Adhan",
                dismissPi
            )
            .build();

        startForeground(NOTIF_ID, notif);
        startAudioAndVibration();

        Intent br = new Intent(BROADCAST_TRIGGERED);
        br.setPackage(getPackageName());
        br.putExtra("payloadJson", payloadJson);
        sendBroadcast(br);

        handler.removeCallbacks(autoStopRunnable);
        handler.postDelayed(autoStopRunnable, 300000L);
        return START_NOT_STICKY;
    }

    public static void dismissEverything(Context ctx) {
        JamaatAlarmScheduler.savePendingTriggeredAlarm(ctx, "");
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            nm.cancel(NOTIF_ID);
        }
        Intent br = new Intent(BROADCAST_DISMISSED);
        br.setPackage(ctx.getPackageName());
        ctx.sendBroadcast(br);
    }

    private void ensureNotificationChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (nm.getNotificationChannel(CHANNEL_ID) != null) return;
        NotificationChannel ch = new NotificationChannel(
            CHANNEL_ID,
            "Jamaat Prayer Alarms",
            NotificationManager.IMPORTANCE_HIGH
        );
        ch.setDescription("Scheduled prayer Jamaat alarm alerts");
        ch.enableVibration(true);
        ch.setSound(null, null);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    @SuppressWarnings("deprecation")
    private void startAudioAndVibration() {
        stopAudioAndVibration();
        try {
            audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            if (audioManager != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    AudioAttributes focusAttrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build();
                    audioFocusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
                        .setAudioAttributes(focusAttrs)
                        .setOnAudioFocusChangeListener(focusChangeListener)
                        .setWillPauseWhenDucked(false)
                        .build();
                    audioManager.requestAudioFocus(audioFocusRequest);
                } else {
                    audioManager.requestAudioFocus(
                        focusChangeListener,
                        AudioManager.STREAM_ALARM,
                        AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
                    );
                }
            }

            Uri soundUri = Uri.parse("android.resource://" + getPackageName() + "/" + R.raw.jamaat_azan_full);
            player = new MediaPlayer();
            player.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                player.setAudioAttributes(
                    new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build()
                );
            }
            player.setDataSource(this, soundUri);
            player.setLooping(false);
            player.setOnCompletionListener((mp) -> {
                handler.removeCallbacks(autoStopRunnable);
                stopAudioAndVibration();
                dismissEverything(JamaatAlarmService.this);
                stopSelf();
            });
            player.setOnErrorListener((mp, what, extra) -> {
                handler.removeCallbacks(autoStopRunnable);
                stopAudioAndVibration();
                dismissEverything(JamaatAlarmService.this);
                stopSelf();
                return true;
            });
            player.prepare();
            player.start();
        } catch (Exception ignored) {
            // fallback gracefully if audio device unavailable
        }

        try {
            vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (vibrator != null && vibrator.hasVibrator()) {
                long[] pattern = {0L, 450L, 350L, 450L};
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vibrator.vibrate(VibrationEffect.createWaveform(pattern, -1));
                } else {
                    vibrator.vibrate(pattern, -1);
                }
            }
        } catch (Exception ignored) {}
    }

    @SuppressWarnings("deprecation")
    private void stopAudioAndVibration() {
        if (player != null) {
            try {
                if (player.isPlaying()) player.stop();
                player.release();
            } catch (Exception ignored) {}
            player = null;
        }
        if (audioManager != null) {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && audioFocusRequest != null) {
                    audioManager.abandonAudioFocusRequest(audioFocusRequest);
                    audioFocusRequest = null;
                } else {
                    audioManager.abandonAudioFocus(focusChangeListener);
                }
            } catch (Exception ignored) {}
        }
        if (vibrator != null) {
            try {
                vibrator.cancel();
            } catch (Exception ignored) {}
        }
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(autoStopRunnable);
        stopAudioAndVibration();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
`;

const alarmActivitySource = `package ${packageName};

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

public class JamaatAlarmActivity extends Activity {
    @SuppressWarnings("deprecation")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        }
        getWindow().addFlags(
            WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                | WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
        );

        String labelEn = getIntent().getStringExtra("labelEn");
        String labelUr = getIntent().getStringExtra("labelUr");
        String jamaatTime = getIntent().getStringExtra("jamaatTime");
        String azanTime = getIntent().getStringExtra("azanTime");
        String lang = getIntent().getStringExtra("lang");
        boolean isUrdu = "ur".equals(lang);

        if (labelEn == null) labelEn = "Prayer";
        if (labelUr == null) labelUr = labelEn;
        if (jamaatTime == null) jamaatTime = "";
        if (azanTime == null) azanTime = "";

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#0E261E"));
        root.setPadding(64, 64, 64, 64);

        TextView badge = new TextView(this);
        badge.setText(isUrdu ? "وقتِ جماعت" : "JAMAAT TIME");
        badge.setTextColor(Color.parseColor("#D4AF37"));
        badge.setTextSize(13f);
        badge.setTypeface(null, Typeface.BOLD);
        badge.setGravity(Gravity.CENTER);
        root.addView(badge);

        TextView title = new TextView(this);
        title.setText(isUrdu ? labelUr : labelEn);
        title.setTextColor(Color.WHITE);
        title.setTextSize(34f);
        title.setTypeface(null, Typeface.BOLD);
        title.setGravity(Gravity.CENTER);
        title.setPadding(0, 24, 0, 12);
        root.addView(title);

        TextView timeView = new TextView(this);
        timeView.setText(jamaatTime + (azanTime.isEmpty() ? "" : ("  ·  " + (isUrdu ? "اذان " : "Azan ") + azanTime)));
        timeView.setTextColor(Color.parseColor("#CBE4D8"));
        timeView.setTextSize(17f);
        timeView.setGravity(Gravity.CENTER);
        timeView.setPadding(0, 0, 0, 56);
        root.addView(timeView);

        Button dismissBtn = new Button(this);
        dismissBtn.setText(isUrdu ? "اذان بند کریں" : "Stop Adhan");
        dismissBtn.setBackgroundColor(Color.parseColor("#1B7F5E"));
        dismissBtn.setTextColor(Color.WHITE);
        dismissBtn.setTextSize(16f);
        dismissBtn.setPadding(48, 32, 48, 32);
        dismissBtn.setOnClickListener((v) -> {
            JamaatAlarmService.dismissEverything(this);
            stopService(new Intent(this, JamaatAlarmService.class));
            finish();
        });
        root.addView(dismissBtn);

        Button openAppBtn = new Button(this);
        openAppBtn.setText(isUrdu ? "النور ایپ کھولیں" : "Open Al-Noor");
        openAppBtn.setBackgroundColor(Color.TRANSPARENT);
        openAppBtn.setTextColor(Color.parseColor("#CBE4D8"));
        openAppBtn.setTextSize(14f);
        openAppBtn.setPadding(48, 32, 48, 24);
        openAppBtn.setOnClickListener((v) -> {
            JamaatAlarmService.dismissEverything(this);
            stopService(new Intent(this, JamaatAlarmService.class));
            Intent appIntent = new Intent(this, MainActivity.class);
            appIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            startActivity(appIntent);
            finish();
        });
        root.addView(openAppBtn);

        setContentView(root);
    }
}
`;

const bootReceiverSource = `package ${packageName};

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class BootCompletedReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        JamaatAlarmScheduler.rescheduleFromPrefs(context);
    }
}
`;

const mainActivitySource = `package ${packageName};

import android.Manifest;
import android.content.BroadcastReceiver;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.hardware.GeomagneticField;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.Display;
import android.view.Surface;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Locale;
import java.util.UUID;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity implements SensorEventListener {
    private static final String PERM_PREFS = "alnoor_permission_prefs";

    private SensorManager sensorManager;
    private Sensor rotVectorSensor;
    private Sensor geomagRotSensor;
    private Sensor accelSensor;
    private Sensor magSensor;
    private Sensor gyroSensor;
    private final float[] lastAccel = new float[3];
    private final float[] lastMag = new float[3];
    private final float[] accelMagRotMat = new float[9];
    private boolean hasAccel = false;
    private boolean hasMag = false;
    private boolean hasAccelMagMatrix = false;
    private volatile boolean compassRequested = false;
    private boolean sensorsRegistered = false;
    private long compassStartMs = 0L;
    private long lastRotVectorMs = 0L;
    private long lastGeomagRotMs = 0L;
    private long lastGyroNs = 0L;
    private double fusedFallbackAzimuthDeg = 0.0;
    private boolean hasFusedFallbackAzimuth = false;
    private volatile boolean hasKnownLocation = false;
    private volatile float knownLat = 0.0f;
    private volatile float knownLng = 0.0f;
    private int lastMagAccuracy = SensorManager.SENSOR_STATUS_ACCURACY_MEDIUM;
    private int lastRotAccuracy = SensorManager.SENSOR_STATUS_ACCURACY_MEDIUM;
    private float lastMagStrengthUt = 45.0f;
    private long lastCompassEmitMs = 0L;

    private LocationManager locationManager;
    private LocationListener activeLocationListener;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    private BroadcastReceiver alarmEventReceiver;

    private final ActivityResultLauncher<String[]> micPermissionLauncher =
        registerForActivityResult(
            new ActivityResultContracts.RequestMultiplePermissions(),
            result -> {
                markPermissionAsked(Manifest.permission.RECORD_AUDIO);
                boolean granted = Boolean.TRUE.equals(result.get(Manifest.permission.RECORD_AUDIO))
                    || hasPermissionInternal(Manifest.permission.RECORD_AUDIO);
                String status = getPermissionStatusInternal(Manifest.permission.RECORD_AUDIO);
                dispatchPermissionEvent("alnoor-mic-permission", granted, status);
            }
        );

    private final ActivityResultLauncher<String[]> locationPermissionLauncher =
        registerForActivityResult(
            new ActivityResultContracts.RequestMultiplePermissions(),
            result -> {
                markPermissionAsked(Manifest.permission.ACCESS_COARSE_LOCATION);
                boolean granted = hasLocationPermissionInternal();
                String status = granted
                    ? "granted"
                    : getPermissionStatusInternal(Manifest.permission.ACCESS_COARSE_LOCATION);
                dispatchPermissionEvent("alnoor-location-permission", granted, status);
            }
        );

    private final ActivityResultLauncher<String[]> notificationPermissionLauncher =
        registerForActivityResult(
            new ActivityResultContracts.RequestMultiplePermissions(),
            result -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    markPermissionAsked(Manifest.permission.POST_NOTIFICATIONS);
                }
                boolean granted = hasNotificationPermissionInternal();
                String status = getNotificationPermissionStatusInternal();
                dispatchPermissionEvent("alnoor-notification-permission", granted, status);
            }
        );

    private final ActivityResultLauncher<String[]> storagePermissionLauncher =
        registerForActivityResult(
            new ActivityResultContracts.RequestMultiplePermissions(),
            result -> {
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
                    markPermissionAsked(Manifest.permission.WRITE_EXTERNAL_STORAGE);
                }
                boolean granted = hasStoragePermissionInternal();
                String status = getStoragePermissionStatusInternal();
                dispatchPermissionEvent("alnoor-storage-permission", granted, status);
            }
        );

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        sensorManager = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        if (sensorManager != null) {
            rotVectorSensor = sensorManager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
                geomagRotSensor = sensorManager.getDefaultSensor(Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR);
            }
            accelSensor = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            magSensor = sensorManager.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD);
            gyroSensor = sensorManager.getDefaultSensor(Sensor.TYPE_GYROSCOPE);
        }
        locationManager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);

        Bridge activeBridge = getBridge();
        if (activeBridge != null && activeBridge.getWebView() != null) {
            activeBridge.getWebView().addJavascriptInterface(new NativeBridge(), "AlNoorNative");
        }

        registerAlarmReceiver();
    }

    @Override
    public void onResume() {
        super.onResume();
        if (compassRequested) {
            registerCompassListeners();
        }
    }

    @Override
    public void onPause() {
        unregisterCompassListeners();
        super.onPause();
    }

    @Override
    public void onDestroy() {
        unregisterCompassListeners();
        stopActiveLocationListener();
        if (alarmEventReceiver != null) {
            try {
                unregisterReceiver(alarmEventReceiver);
            } catch (Exception ignored) {}
            alarmEventReceiver = null;
        }
        super.onDestroy();
    }

    private void registerAlarmReceiver() {
        alarmEventReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (intent == null) return;
                String action = intent.getAction();
                if (JamaatAlarmService.BROADCAST_TRIGGERED.equals(action)) {
                    String payload = intent.getStringExtra("payloadJson");
                    if (payload != null && !payload.isEmpty()) {
                        evaluateJs("window.dispatchEvent(new CustomEvent('alnoor-alarm-triggered',{detail:" + payload + "}));");
                    }
                } else if (JamaatAlarmService.BROADCAST_DISMISSED.equals(action)) {
                    evaluateJs("window.dispatchEvent(new CustomEvent('alnoor-alarm-dismissed'));");
                }
            }
        };
        IntentFilter filter = new IntentFilter();
        filter.addAction(JamaatAlarmService.BROADCAST_TRIGGERED);
        filter.addAction(JamaatAlarmService.BROADCAST_DISMISSED);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(alarmEventReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(alarmEventReceiver, filter);
        }
    }

    private void markPermissionAsked(String permission) {
        SharedPreferences prefs = getSharedPreferences(PERM_PREFS, Context.MODE_PRIVATE);
        prefs.edit().putBoolean("asked_" + permission, true).apply();
    }

    private boolean hasBeenAsked(String permission) {
        SharedPreferences prefs = getSharedPreferences(PERM_PREFS, Context.MODE_PRIVATE);
        return prefs.getBoolean("asked_" + permission, false);
    }

    private boolean hasPermissionInternal(String permission) {
        return ContextCompat.checkSelfPermission(this, permission) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasLocationPermissionInternal() {
        return hasPermissionInternal(Manifest.permission.ACCESS_FINE_LOCATION)
            || hasPermissionInternal(Manifest.permission.ACCESS_COARSE_LOCATION);
    }

    private boolean hasNotificationPermissionInternal() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            return true;
        }
        return hasPermissionInternal(Manifest.permission.POST_NOTIFICATIONS);
    }

    private String getPermissionStatusInternal(String permission) {
        if (hasPermissionInternal(permission)) return "granted";
        if (hasBeenAsked(permission) && !ActivityCompat.shouldShowRequestPermissionRationale(this, permission)) {
            return "permanently_denied";
        }
        return "denied";
    }

    private String getLocationPermissionStatusInternal() {
        if (hasLocationPermissionInternal()) return "granted";
        return getPermissionStatusInternal(Manifest.permission.ACCESS_COARSE_LOCATION);
    }

    private String getNotificationPermissionStatusInternal() {
        if (hasNotificationPermissionInternal()) return "granted";
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return getPermissionStatusInternal(Manifest.permission.POST_NOTIFICATIONS);
        }
        return "granted";
    }

    private boolean hasStoragePermissionInternal() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return true;
        }
        return hasPermissionInternal(Manifest.permission.WRITE_EXTERNAL_STORAGE);
    }

    private String getStoragePermissionStatusInternal() {
        if (hasStoragePermissionInternal()) return "granted";
        return getPermissionStatusInternal(Manifest.permission.WRITE_EXTERNAL_STORAGE);
    }

    private void dispatchPermissionEvent(String eventName, boolean granted, String status) {
        String js = "window.dispatchEvent(new CustomEvent('"
            + eventName
            + "',{detail:{granted:"
            + (granted ? "true" : "false")
            + ",status:"
            + JSONObject.quote(status)
            + "}}));";
        evaluateJs(js);
    }

    private void evaluateJs(String js) {
        Bridge activeBridge = getBridge();
        if (activeBridge == null) return;
        WebView webView = activeBridge.getWebView();
        if (webView == null) return;
        webView.post(() -> webView.evaluateJavascript(js, null));
    }

    private boolean hasCompassHardwareInternal() {
        return rotVectorSensor != null
            || geomagRotSensor != null
            || (magSensor != null && accelSensor != null);
    }

    private boolean registerCompassListeners() {
        if (sensorManager == null || !hasCompassHardwareInternal()) {
            sensorsRegistered = false;
            return false;
        }
        unregisterCompassListeners();

        compassStartMs = System.currentTimeMillis();
        lastRotVectorMs = 0L;
        lastGeomagRotMs = 0L;
        lastGyroNs = 0L;
        hasAccel = false;
        hasMag = false;
        hasAccelMagMatrix = false;
        hasFusedFallbackAzimuth = false;
        lastCompassEmitMs = 0L;

        int rate = SensorManager.SENSOR_DELAY_GAME;
        boolean started = false;
        if (rotVectorSensor != null) {
            started |= sensorManager.registerListener(this, rotVectorSensor, rate);
        }
        if (geomagRotSensor != null) {
            started |= sensorManager.registerListener(this, geomagRotSensor, rate);
        }
        if (magSensor != null) {
            started |= sensorManager.registerListener(this, magSensor, rate);
        }
        if (accelSensor != null) {
            started |= sensorManager.registerListener(this, accelSensor, rate);
        }
        if (gyroSensor != null) {
            sensorManager.registerListener(this, gyroSensor, rate);
        }
        sensorsRegistered = started;
        return started;
    }

    private void unregisterCompassListeners() {
        sensorsRegistered = false;
        if (sensorManager != null) {
            try {
                sensorManager.unregisterListener(this);
            } catch (Exception ignored) {}
        }
    }

    @SuppressWarnings("deprecation")
    private int getCurrentDisplayRotation() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            Display display = getDisplay();
            if (display != null) return display.getRotation();
        }
        WindowManager wm = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
        if (wm != null && wm.getDefaultDisplay() != null) {
            return wm.getDefaultDisplay().getRotation();
        }
        return Surface.ROTATION_0;
    }

    private static float normalizeDegFloat(double deg) {
        double m = deg % 360.0;
        if (m < 0.0) m += 360.0;
        return (float) m;
    }

    private static double shortestAngleDiffDeg(double target, double current) {
        return ((target - current + 540.0) % 360.0) - 180.0;
    }

    private static boolean isFiniteNum(double v) {
        return !Double.isNaN(v) && !Double.isInfinite(v);
    }

    private static boolean allFinite(float[] arr, int count) {
        if (arr == null || arr.length < count) return false;
        for (int i = 0; i < count; i++) {
            if (!isFiniteNum(arr[i])) return false;
        }
        return true;
    }

    private float[] remapToDisplay(float[] rotMat) {
        float[] remapped = new float[9];
        int rot = getCurrentDisplayRotation();
        switch (rot) {
            case Surface.ROTATION_90:
                SensorManager.remapCoordinateSystem(rotMat, SensorManager.AXIS_Y, SensorManager.AXIS_MINUS_X, remapped);
                break;
            case Surface.ROTATION_180:
                SensorManager.remapCoordinateSystem(rotMat, SensorManager.AXIS_MINUS_X, SensorManager.AXIS_MINUS_Y, remapped);
                break;
            case Surface.ROTATION_270:
                SensorManager.remapCoordinateSystem(rotMat, SensorManager.AXIS_MINUS_Y, SensorManager.AXIS_X, remapped);
                break;
            case Surface.ROTATION_0:
            default:
                System.arraycopy(rotMat, 0, remapped, 0, 9);
                break;
        }
        return remapped;
    }

    private float[] extractHeadingAndTilt(float[] remapped) {
        // Normalized unit crossfade between screen-top (+Y) when flat and camera-back (-Z) when upright
        float ux = remapped[1], uy = remapped[4], uz = remapped[7];
        float lenScreen = (float) Math.hypot(ux, uy);
        float camSign = (uz >= 0.0f) ? -1.0f : 1.0f;
        float fx = camSign * remapped[2], fy = camSign * remapped[5];
        float lenCam = (float) Math.hypot(fx, fy);

        float esUnit = lenScreen > 1e-4f ? (ux / lenScreen) : 0.0f;
        float nsUnit = lenScreen > 1e-4f ? (uy / lenScreen) : 0.0f;
        float ecUnit = lenCam > 1e-4f ? (fx / lenCam) : esUnit;
        float ncUnit = lenCam > 1e-4f ? (fy / lenCam) : nsUnit;

        float wCam = 0.0f;
        if (lenCam > 1e-4f) {
            float t = Math.max(0.0f, Math.min(1.0f, (0.55f - lenScreen) / 0.35f));
            wCam = t * t * (3.0f - 2.0f * t);
        }

        float east = (1.0f - wCam) * esUnit + wCam * ecUnit;
        float north = (1.0f - wCam) * nsUnit + wCam * ncUnit;
        if (east * east + north * north < 1e-6f) {
            east = esUnit;
            north = nsUnit;
        }

        float azimuthDeg = normalizeDegFloat(Math.toDegrees(Math.atan2(east, north)));
        float[] orient = new float[3];
        SensorManager.getOrientation(remapped, orient);
        float pitchDeg = (float) Math.toDegrees(orient[1]);
        float rollDeg = (float) Math.toDegrees(orient[2]);
        return new float[] {azimuthDeg, pitchDeg, rollDeg};
    }

    private void emitCompassReading(
        double headingMagneticDeg,
        double pitchDeg,
        double rollDeg,
        int effectiveAccuracy,
        String sensorMode,
        long nowMs
    ) {
        if (!isFiniteNum(headingMagneticDeg)) return;
        float declinationDeg = 0.0f;
        if (hasKnownLocation) {
            try {
                GeomagneticField gf = new GeomagneticField(knownLat, knownLng, 0.0f, nowMs);
                float d = gf.getDeclination();
                if (isFiniteNum(d)) {
                    declinationDeg = d;
                }
            } catch (Exception ignored) {}
        }
        double magDeg = normalizeDegFloat(headingMagneticDeg);
        double trueDeg = normalizeDegFloat(magDeg + declinationDeg);

        lastCompassEmitMs = nowMs;
        String js = String.format(
            Locale.US,
            "window.dispatchEvent(new CustomEvent('alnoor-compass-sensor',{detail:{headingMagneticDeg:%.2f,headingTrueDeg:%.2f,azimuth:%.2f,declinationDeg:%.2f,hasDeclination:%s,pitch:%.1f,roll:%.1f,accuracy:%d,fieldUt:%.1f,fieldStrength:%.1f,sensorMode:%s,timestamp:%d}}));",
            magDeg,
            trueDeg,
            magDeg,
            declinationDeg,
            hasKnownLocation ? "true" : "false",
            isFiniteNum(pitchDeg) ? pitchDeg : 0.0,
            isFiniteNum(rollDeg) ? rollDeg : 0.0,
            effectiveAccuracy,
            isFiniteNum(lastMagStrengthUt) ? lastMagStrengthUt : 0.0f,
            isFiniteNum(lastMagStrengthUt) ? lastMagStrengthUt : 0.0f,
            JSONObject.quote(sensorMode),
            nowMs
        );
        evaluateJs(js);
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (!compassRequested || event == null || event.sensor == null) return;
        final int type = event.sensor.getType();
        final long now = System.currentTimeMillis();

        if (type == Sensor.TYPE_MAGNETIC_FIELD) {
            if (!allFinite(event.values, 3)) return;
            float magNorm = (float) Math.sqrt(
                event.values[0] * event.values[0]
                    + event.values[1] * event.values[1]
                    + event.values[2] * event.values[2]
            );
            if (!hasMag) {
                System.arraycopy(event.values, 0, lastMag, 0, 3);
                hasMag = true;
            } else {
                // 3D low-pass filter on magnetic vector for stable fallback on devices without gyro fusion
                final float alphaMag = 0.22f;
                lastMag[0] += alphaMag * (event.values[0] - lastMag[0]);
                lastMag[1] += alphaMag * (event.values[1] - lastMag[1]);
                lastMag[2] += alphaMag * (event.values[2] - lastMag[2]);
            }
            if (isFiniteNum(magNorm) && magNorm > 0.0f) {
                lastMagStrengthUt = magNorm;
            }
            lastMagAccuracy = event.accuracy;
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            if (!allFinite(event.values, 3)) return;
            if (!hasAccel) {
                System.arraycopy(event.values, 0, lastAccel, 0, 3);
                hasAccel = true;
            } else {
                // Smooth gravity low-pass filter to remove hand tremor in Accel+Mag fallback
                final float alphaAcc = 0.16f;
                lastAccel[0] += alphaAcc * (event.values[0] - lastAccel[0]);
                lastAccel[1] += alphaAcc * (event.values[1] - lastAccel[1]);
                lastAccel[2] += alphaAcc * (event.values[2] - lastAccel[2]);
            }
        } else if (type == Sensor.TYPE_ROTATION_VECTOR) {
            if (!allFinite(event.values, Math.min(3, event.values.length))) return;
            lastRotAccuracy = event.accuracy;
            float[] rv = new float[Math.min(4, event.values.length)];
            System.arraycopy(event.values, 0, rv, 0, rv.length);
            if (!allFinite(rv, rv.length)) return;

            float[] rotMat = new float[9];
            try {
                SensorManager.getRotationMatrixFromVector(rotMat, rv);
            } catch (Exception ignored) {
                return;
            }
            lastRotVectorMs = now;
            if (now - lastCompassEmitMs < 28L) return;

            float[] remapped = remapToDisplay(rotMat);
            float[] hpr = extractHeadingAndTilt(remapped);
            int effAcc = (magSensor != null) ? Math.min(lastMagAccuracy, lastRotAccuracy) : lastRotAccuracy;
            emitCompassReading(hpr[0], hpr[1], hpr[2], effAcc, "rotation-vector", now);
            return;
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT && type == Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR) {
            if (!allFinite(event.values, Math.min(3, event.values.length))) return;
            // Yield to primary TYPE_ROTATION_VECTOR if healthy within last 650ms
            if (rotVectorSensor != null && lastRotVectorMs > 0L && (now - lastRotVectorMs) < 650L) {
                return;
            }
            float[] rv = new float[Math.min(4, event.values.length)];
            System.arraycopy(event.values, 0, rv, 0, rv.length);
            if (!allFinite(rv, rv.length)) return;

            float[] rotMat = new float[9];
            try {
                SensorManager.getRotationMatrixFromVector(rotMat, rv);
            } catch (Exception ignored) {
                return;
            }
            lastGeomagRotMs = now;
            if (now - lastCompassEmitMs < 28L) return;

            float[] remapped = remapToDisplay(rotMat);
            float[] hpr = extractHeadingAndTilt(remapped);
            int effAcc = (magSensor != null) ? Math.min(lastMagAccuracy, event.accuracy) : event.accuracy;
            emitCompassReading(hpr[0], hpr[1], hpr[2], effAcc, "geomagnetic-rotation-vector", now);
            return;
        }

        // Check if higher-tier fused orientation vectors are healthy; if so, do not overwrite with Tier 3 fallback
        boolean rotVecHealthy = rotVectorSensor != null && (
            (lastRotVectorMs > 0L && (now - lastRotVectorMs) < 650L)
                || (lastRotVectorMs == 0L && (now - compassStartMs) < 650L)
        );
        boolean geomagHealthy = geomagRotSensor != null && (
            (lastGeomagRotMs > 0L && (now - lastGeomagRotMs) < 650L)
                || (lastGeomagRotMs == 0L && (now - compassStartMs) < 650L)
        );
        if (rotVecHealthy || geomagHealthy) {
            return;
        }

        // Tier 3 Fallback: Tilt-compensated Accelerometer + Magnetometer (+ Gyroscope complementary fusion if present)
        if (!hasAccel || !hasMag) return;

        if (type == Sensor.TYPE_GYROSCOPE && hasAccelMagMatrix && hasFusedFallbackAzimuth) {
            if (!allFinite(event.values, 3)) return;
            if (lastGyroNs > 0L) {
                float dt = (event.timestamp - lastGyroNs) * 1.0e-9f;
                if (dt > 0.0f && dt < 0.25f) {
                    // Component of angular velocity along Earth vertical (+Up) in device coordinates
                    float wUp = event.values[0] * accelMagRotMat[6]
                        + event.values[1] * accelMagRotMat[7]
                        + event.values[2] * accelMagRotMat[8];
                    fusedFallbackAzimuthDeg = normalizeDegFloat(
                        fusedFallbackAzimuthDeg - Math.toDegrees(wUp * dt)
                    );
                }
            }
            lastGyroNs = event.timestamp;
            if (now - lastCompassEmitMs < 28L) return;

            float[] remapped = remapToDisplay(accelMagRotMat);
            float[] hpr = extractHeadingAndTilt(remapped);
            double diff = shortestAngleDiffDeg(hpr[0], fusedFallbackAzimuthDeg);
            fusedFallbackAzimuthDeg = normalizeDegFloat(fusedFallbackAzimuthDeg + 0.08 * diff);
            emitCompassReading(fusedFallbackAzimuthDeg, hpr[1], hpr[2], lastMagAccuracy, "accel-mag-gyro", now);
            return;
        }

        if (type != Sensor.TYPE_ACCELEROMETER && type != Sensor.TYPE_MAGNETIC_FIELD) {
            return;
        }

        boolean validMatrix = SensorManager.getRotationMatrix(accelMagRotMat, null, lastAccel, lastMag);
        if (!validMatrix) return;
        hasAccelMagMatrix = true;

        float[] remapped = remapToDisplay(accelMagRotMat);
        float[] hpr = extractHeadingAndTilt(remapped);
        if (!hasFusedFallbackAzimuth) {
            fusedFallbackAzimuthDeg = hpr[0];
            hasFusedFallbackAzimuth = true;
        } else {
            double diff = shortestAngleDiffDeg(hpr[0], fusedFallbackAzimuthDeg);
            float alpha = (gyroSensor != null && lastGyroNs > 0L) ? 0.10f : 0.25f;
            fusedFallbackAzimuthDeg = normalizeDegFloat(fusedFallbackAzimuthDeg + alpha * diff);
        }

        if (now - lastCompassEmitMs < 28L) return;
        String mode = (gyroSensor != null && lastGyroNs > 0L) ? "accel-mag-gyro" : "accel-mag";
        emitCompassReading(fusedFallbackAzimuthDeg, hpr[1], hpr[2], lastMagAccuracy, mode, now);
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
        if (sensor == null) return;
        if (sensor.getType() == Sensor.TYPE_MAGNETIC_FIELD) {
            lastMagAccuracy = accuracy;
        } else if (sensor.getType() == Sensor.TYPE_ROTATION_VECTOR) {
            lastRotAccuracy = accuracy;
        }
    }

    @SuppressWarnings("MissingPermission")
    private void fetchLocationOnceInternal() {
        if (locationManager == null || !hasLocationPermissionInternal()) {
            evaluateJs("window.dispatchEvent(new CustomEvent('alnoor-native-location',{detail:{ok:false}}));");
            return;
        }
        stopActiveLocationListener();

        Location bestLast = null;
        for (String provider : new String[] {LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER}) {
            try {
                if (!locationManager.isProviderEnabled(provider)) continue;
                Location loc = locationManager.getLastKnownLocation(provider);
                if (loc != null && (System.currentTimeMillis() - loc.getTime()) < 180000L) {
                    if (bestLast == null || loc.getAccuracy() < bestLast.getAccuracy()) {
                        bestLast = loc;
                    }
                }
            } catch (Exception ignored) {}
        }

        if (bestLast != null) {
            emitLocationFix(bestLast);
            return;
        }

        final Runnable timeoutTask = () -> {
            stopActiveLocationListener();
            evaluateJs("window.dispatchEvent(new CustomEvent('alnoor-native-location',{detail:{ok:false}}));");
        };

        activeLocationListener = new LocationListener() {
            @Override
            public void onLocationChanged(Location location) {
                mainHandler.removeCallbacks(timeoutTask);
                stopActiveLocationListener();
                emitLocationFix(location);
            }
            @Override
            public void onStatusChanged(String provider, int status, Bundle extras) {}
            @Override
            public void onProviderEnabled(String provider) {}
            @Override
            public void onProviderDisabled(String provider) {}
        };

        boolean requestedAny = false;
        for (String provider : new String[] {LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER}) {
            try {
                if (locationManager.isProviderEnabled(provider)) {
                    locationManager.requestLocationUpdates(provider, 0L, 0.0f, activeLocationListener, Looper.getMainLooper());
                    requestedAny = true;
                }
            } catch (Exception ignored) {}
        }

        if (!requestedAny) {
            stopActiveLocationListener();
            evaluateJs("window.dispatchEvent(new CustomEvent('alnoor-native-location',{detail:{ok:false}}));");
            return;
        }
        mainHandler.postDelayed(timeoutTask, 8500L);
    }

    private void emitLocationFix(Location loc) {
        knownLat = (float) loc.getLatitude();
        knownLng = (float) loc.getLongitude();
        hasKnownLocation = true;
        String js = String.format(
            Locale.US,
            "window.dispatchEvent(new CustomEvent('alnoor-native-location',{detail:{ok:true,lat:%.6f,lng:%.6f,accuracy:%.1f}}));",
            loc.getLatitude(),
            loc.getLongitude(),
            loc.hasAccuracy() ? loc.getAccuracy() : 50.0f
        );
        evaluateJs(js);
    }

    private void stopActiveLocationListener() {
        if (locationManager != null && activeLocationListener != null) {
            try {
                locationManager.removeUpdates(activeLocationListener);
            } catch (Exception ignored) {}
        }
        activeLocationListener = null;
    }

    private boolean isDeviceLocationEnabledInternal() {
        if (locationManager == null) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            return locationManager.isLocationEnabled();
        }
        boolean gps = false;
        boolean net = false;
        try { gps = locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER); } catch (Exception ignored) {}
        try { net = locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER); } catch (Exception ignored) {}
        return gps || net;
    }

    private class NativeBridge {
        @JavascriptInterface
        public boolean isAndroidNative() {
            return true;
        }

        @JavascriptInterface
        public int getAndroidSdkInt() {
            return Build.VERSION.SDK_INT;
        }

        // Microphone
        @JavascriptInterface
        public boolean hasRecordAudioPermission() {
            return hasPermissionInternal(Manifest.permission.RECORD_AUDIO);
        }

        @JavascriptInterface
        public String getRecordAudioPermissionStatus() {
            return getPermissionStatusInternal(Manifest.permission.RECORD_AUDIO);
        }

        @JavascriptInterface
        public void requestRecordAudioPermission() {
            runOnUiThread(() -> {
                if (hasPermissionInternal(Manifest.permission.RECORD_AUDIO)) {
                    dispatchPermissionEvent("alnoor-mic-permission", true, "granted");
                    return;
                }
                micPermissionLauncher.launch(new String[] {
                    Manifest.permission.RECORD_AUDIO,
                    Manifest.permission.MODIFY_AUDIO_SETTINGS
                });
            });
        }

        // Location & GPS
        @JavascriptInterface
        public boolean hasLocationPermission() {
            return hasLocationPermissionInternal();
        }

        @JavascriptInterface
        public String getLocationPermissionStatus() {
            return getLocationPermissionStatusInternal();
        }

        @JavascriptInterface
        public void requestLocationPermission() {
            runOnUiThread(() -> {
                if (hasLocationPermissionInternal()) {
                    dispatchPermissionEvent("alnoor-location-permission", true, "granted");
                    return;
                }
                locationPermissionLauncher.launch(new String[] {
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION
                });
            });
        }

        @JavascriptInterface
        public boolean isDeviceLocationEnabled() {
            return isDeviceLocationEnabledInternal();
        }

        @JavascriptInterface
        public void openLocationSettings() {
            runOnUiThread(() -> {
                Intent intent = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
            });
        }

        @JavascriptInterface
        public void getDeviceLocationOnce() {
            runOnUiThread(() -> fetchLocationOnceInternal());
        }

        // Notifications & Exact Alarms
        @JavascriptInterface
        public boolean hasNotificationPermission() {
            return hasNotificationPermissionInternal();
        }

        @JavascriptInterface
        public String getNotificationPermissionStatus() {
            return getNotificationPermissionStatusInternal();
        }

        @JavascriptInterface
        public void requestNotificationPermission() {
            runOnUiThread(() -> {
                if (hasNotificationPermissionInternal()) {
                    dispatchPermissionEvent("alnoor-notification-permission", true, "granted");
                    return;
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    notificationPermissionLauncher.launch(new String[] {
                        Manifest.permission.POST_NOTIFICATIONS
                    });
                } else {
                    dispatchPermissionEvent("alnoor-notification-permission", true, "granted");
                }
            });
        }

        @JavascriptInterface
        public boolean canScheduleExactAlarms() {
            return JamaatAlarmScheduler.canScheduleExactAlarms(MainActivity.this);
        }

        @JavascriptInterface
        public void openExactAlarmSettings() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
                    intent.setData(Uri.fromParts("package", getPackageName(), null));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                } else {
                    openAppSettings();
                }
            });
        }

        // Jamaat AlarmManager
        @JavascriptInterface
        public void scheduleJamaatAlarmsJson(String json) {
            JamaatAlarmScheduler.scheduleFromJson(MainActivity.this, json);
        }

        @JavascriptInterface
        public void cancelAllJamaatAlarms() {
            JamaatAlarmScheduler.cancelAll(MainActivity.this, true);
        }

        @JavascriptInterface
        public void dismissActiveNativeAlarm() {
            JamaatAlarmService.dismissEverything(MainActivity.this);
            stopService(new Intent(MainActivity.this, JamaatAlarmService.class));
        }

        @JavascriptInterface
        public String getPendingTriggeredAlarmJson() {
            return JamaatAlarmScheduler.getPendingTriggeredAlarmJson(MainActivity.this);
        }

        // Native Compass SensorManager
        @JavascriptInterface
        public boolean startCompassSensors() {
            boolean hardwareOk = hasCompassHardwareInternal();
            compassRequested = hardwareOk;
            if (hardwareOk) {
                runOnUiThread(() -> {
                    if (compassRequested) {
                        registerCompassListeners();
                    }
                });
            }
            return hardwareOk;
        }

        @JavascriptInterface
        public void stopCompassSensors() {
            compassRequested = false;
            runOnUiThread(() -> unregisterCompassListeners());
        }

        @JavascriptInterface
        public String getCompassCapabilities() {
            try {
                JSONObject obj = new JSONObject();
                obj.put("hasRotationVector", rotVectorSensor != null);
                obj.put("hasGeomagneticRotationVector", geomagRotSensor != null);
                obj.put("hasMagnetometer", magSensor != null);
                obj.put("hasAccelerometer", accelSensor != null);
                obj.put("hasGyroscope", gyroSensor != null);
                obj.put("hasCompassHardware", hasCompassHardwareInternal());
                return obj.toString();
            } catch (Exception ignored) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void setCompassLocation(double lat, double lng) {
            if (isFiniteNum(lat) && isFiniteNum(lng) && Math.abs(lat) <= 90.0 && Math.abs(lng) <= 180.0) {
                knownLat = (float) lat;
                knownLng = (float) lng;
                hasKnownLocation = true;
            }
        }

        // Storage permission (Android <= 9 / API <= 28; Android 10+ uses Scoped MediaStore)
        @JavascriptInterface
        public boolean hasStoragePermission() {
            return hasStoragePermissionInternal();
        }

        @JavascriptInterface
        public String getStoragePermissionStatus() {
            return getStoragePermissionStatusInternal();
        }

        @JavascriptInterface
        public void requestStoragePermission() {
            runOnUiThread(() -> {
                if (hasStoragePermissionInternal()) {
                    dispatchPermissionEvent("alnoor-storage-permission", true, "granted");
                    return;
                }
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
                    storagePermissionLauncher.launch(new String[] {
                        Manifest.permission.WRITE_EXTERNAL_STORAGE
                    });
                } else {
                    dispatchPermissionEvent("alnoor-storage-permission", true, "granted");
                }
            });
        }

        // Card Studio Native Gallery Save (PNG & JPEG) & Independent Share
        @JavascriptInterface
        public String saveImageToGalleryWithResult(String base64DataUrl, String fileName, String mimeType) {
            JSONObject res = new JSONObject();
            try {
                if (base64DataUrl == null || base64DataUrl.isEmpty()) {
                    res.put("ok", false);
                    res.put("code", "invalid_data");
                    res.put("error", "Empty image payload");
                    return res.toString();
                }

                String safeMime = "image/png";
                String ext = ".png";
                if (mimeType != null && (mimeType.equalsIgnoreCase("image/jpeg") || mimeType.equalsIgnoreCase("image/jpg"))) {
                    safeMime = "image/jpeg";
                    ext = ".jpg";
                }

                int comma = base64DataUrl.indexOf(',');
                String pureBase64 = comma >= 0 ? base64DataUrl.substring(comma + 1) : base64DataUrl;
                byte[] bytes = Base64.decode(pureBase64, Base64.DEFAULT);
                if (bytes == null || bytes.length == 0) {
                    res.put("ok", false);
                    res.put("code", "invalid_data");
                    res.put("error", "Could not decode image bytes");
                    return res.toString();
                }

                String safeName = (fileName == null || fileName.trim().isEmpty())
                    ? ("alnoor-card-" + System.currentTimeMillis() + ext)
                    : fileName.trim().replaceAll("[^a-zA-Z0-9._-]", "_");
                if (!safeName.toLowerCase(Locale.US).endsWith(".png")
                    && !safeName.toLowerCase(Locale.US).endsWith(".jpg")
                    && !safeName.toLowerCase(Locale.US).endsWith(".jpeg")) {
                    safeName = safeName + ext;
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Images.Media.MIME_TYPE, safeMime);
                    values.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Al-Noor Cards");
                    values.put(MediaStore.Images.Media.IS_PENDING, 1);

                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) {
                        res.put("ok", false);
                        res.put("code", "mediastore_insert_failed");
                        res.put("error", "MediaStore did not allocate a Gallery entry");
                        return res.toString();
                    }
                    try {
                        try (OutputStream out = resolver.openOutputStream(uri)) {
                            if (out == null) {
                                throw new IllegalStateException("Failed to open Gallery output stream");
                            }
                            out.write(bytes);
                            out.flush();
                        }
                        values.clear();
                        values.put(MediaStore.Images.Media.IS_PENDING, 0);
                        resolver.update(uri, values, null, null);
                    } catch (Exception writeErr) {
                        try {
                            resolver.delete(uri, null, null);
                        } catch (Exception ignored) {}
                        res.put("ok", false);
                        res.put("code", "write_failed");
                        res.put("error", writeErr.getMessage() != null ? writeErr.getMessage() : "Failed writing image");
                        return res.toString();
                    }

                    res.put("ok", true);
                    res.put("fileName", safeName);
                    res.put("folder", "Pictures/Al-Noor Cards");
                    res.put("mimeType", safeMime);
                    return res.toString();
                } else {
                    if (!hasStoragePermissionInternal()) {
                        res.put("ok", false);
                        res.put("code", "permission_denied");
                        res.put("error", "Storage permission is required to save to Gallery");
                        return res.toString();
                    }
                    File picturesDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES);
                    File targetDir = new File(picturesDir, "Al-Noor Cards");
                    if (!targetDir.exists() && !targetDir.mkdirs()) {
                        res.put("ok", false);
                        res.put("code", "mkdir_failed");
                        res.put("error", "Unable to create Pictures/Al-Noor Cards directory");
                        return res.toString();
                    }
                    File outFile = new File(targetDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(bytes);
                        fos.flush();
                    }
                    MediaScannerConnection.scanFile(
                        MainActivity.this,
                        new String[] { outFile.getAbsolutePath() },
                        new String[] { safeMime },
                        null
                    );
                    res.put("ok", true);
                    res.put("fileName", safeName);
                    res.put("folder", "Pictures/Al-Noor Cards");
                    res.put("mimeType", safeMime);
                    return res.toString();
                }
            } catch (Exception ex) {
                try {
                    res.put("ok", false);
                    res.put("code", "exception");
                    res.put("error", ex.getMessage() != null ? ex.getMessage() : "Gallery export failed");
                } catch (Exception ignored) {}
                return res.toString();
            }
        }

        @JavascriptInterface
        public boolean saveImageToGallery(String base64DataUrl, String fileName, String mimeType) {
            try {
                String json = saveImageToGalleryWithResult(base64DataUrl, fileName, mimeType);
                return new JSONObject(json).optBoolean("ok", false);
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean savePngToGallery(String base64DataUrl, String fileName) {
            return saveImageToGallery(base64DataUrl, fileName, "image/png");
        }

        @JavascriptInterface
        public boolean shareImageToChooser(String base64DataUrl, String fileName, String mimeType, String title) {
            if (base64DataUrl == null || base64DataUrl.isEmpty()) return false;
            try {
                String safeMime = (mimeType != null && mimeType.equalsIgnoreCase("image/jpeg"))
                    ? "image/jpeg"
                    : "image/png";
                String ext = "image/jpeg".equals(safeMime) ? ".jpg" : ".png";
                int comma = base64DataUrl.indexOf(',');
                String pureBase64 = comma >= 0 ? base64DataUrl.substring(comma + 1) : base64DataUrl;
                byte[] bytes = Base64.decode(pureBase64, Base64.DEFAULT);
                if (bytes == null || bytes.length == 0) return false;

                File cacheDir = new File(getCacheDir(), "shared_cards");
                if (!cacheDir.exists() && !cacheDir.mkdirs()) return false;

                // Prune older temporary shared cards (> 30 min)
                File[] existingFiles = cacheDir.listFiles();
                if (existingFiles != null) {
                    long cutoff = System.currentTimeMillis() - 1800000L;
                    for (File f : existingFiles) {
                        if (f.lastModified() < cutoff) {
                            f.delete();
                        }
                    }
                }

                String safeName = (fileName == null || fileName.trim().isEmpty())
                    ? ("alnoor-share-" + System.currentTimeMillis() + ext)
                    : fileName.trim().replaceAll("[^a-zA-Z0-9._-]", "_");
                File shareFile = new File(cacheDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(shareFile)) {
                    fos.write(bytes);
                    fos.flush();
                }

                Uri contentUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".fileprovider",
                    shareFile
                );

                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(safeMime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                if (title != null && !title.trim().isEmpty()) {
                    shareIntent.putExtra(Intent.EXTRA_SUBJECT, title.trim());
                }
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                Intent chooser = Intent.createChooser(shareIntent, title != null && !title.trim().isEmpty() ? title.trim() : "Share Islamic Card");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                runOnUiThread(() -> startActivity(chooser));
                return true;
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public String beginTempImageUpload() {
            try {
                File tmpDir = new File(getCacheDir(), "export_tmp");
                if (!tmpDir.exists() && !tmpDir.mkdirs()) return "";
                File[] existing = tmpDir.listFiles();
                if (existing != null) {
                    long cutoff = System.currentTimeMillis() - 1800000L;
                    for (File f : existing) {
                        if (f.lastModified() < cutoff) f.delete();
                    }
                }
                String uploadId = UUID.randomUUID().toString().replace("-", "");
                File out = new File(tmpDir, uploadId + ".bin");
                if (out.exists()) out.delete();
                return uploadId;
            } catch (Exception ignored) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean appendTempImageChunk(String uploadId, String base64Chunk) {
            if (uploadId == null || !uploadId.matches("[a-fA-F0-9]{16,64}") || base64Chunk == null) {
                return false;
            }
            try {
                File tmpDir = new File(getCacheDir(), "export_tmp");
                if (!tmpDir.exists() && !tmpDir.mkdirs()) return false;
                File outFile = new File(tmpDir, uploadId + ".bin");
                byte[] chunkBytes = Base64.decode(base64Chunk, Base64.DEFAULT);
                if (chunkBytes == null) return false;
                try (FileOutputStream fos = new FileOutputStream(outFile, true)) {
                    fos.write(chunkBytes);
                    fos.flush();
                }
                return true;
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public void discardTempImageUpload(String uploadId) {
            if (uploadId == null || !uploadId.matches("[a-fA-F0-9]{16,64}")) return;
            try {
                File tmpFile = new File(new File(getCacheDir(), "export_tmp"), uploadId + ".bin");
                if (tmpFile.exists()) tmpFile.delete();
            } catch (Exception ignored) {}
        }

        private String streamFileToGallery(File srcFile, String fileName, String mimeType) {
            JSONObject res = new JSONObject();
            try {
                if (srcFile == null || !srcFile.exists() || srcFile.length() == 0) {
                    res.put("ok", false);
                    res.put("code", "invalid_data");
                    res.put("error", "Empty image payload");
                    return res.toString();
                }

                String safeMime = "image/png";
                String ext = ".png";
                if (mimeType != null && (mimeType.equalsIgnoreCase("image/jpeg") || mimeType.equalsIgnoreCase("image/jpg"))) {
                    safeMime = "image/jpeg";
                    ext = ".jpg";
                }

                String safeName = (fileName == null || fileName.trim().isEmpty())
                    ? ("alnoor-card-" + System.currentTimeMillis() + ext)
                    : fileName.trim().replaceAll("[^a-zA-Z0-9._-]", "_");
                if (!safeName.toLowerCase(Locale.US).endsWith(".png")
                    && !safeName.toLowerCase(Locale.US).endsWith(".jpg")
                    && !safeName.toLowerCase(Locale.US).endsWith(".jpeg")) {
                    safeName = safeName + ext;
                }

                byte[] buf = new byte[16384];
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Images.Media.MIME_TYPE, safeMime);
                    values.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Al-Noor Cards");
                    values.put(MediaStore.Images.Media.IS_PENDING, 1);

                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) {
                        res.put("ok", false);
                        res.put("code", "mediastore_insert_failed");
                        res.put("error", "MediaStore did not allocate a Gallery entry");
                        return res.toString();
                    }
                    try {
                        try (InputStream in = new FileInputStream(srcFile);
                             OutputStream out = resolver.openOutputStream(uri)) {
                            if (out == null) {
                                throw new IllegalStateException("Failed to open Gallery output stream");
                            }
                            int read;
                            while ((read = in.read(buf)) != -1) {
                                out.write(buf, 0, read);
                            }
                            out.flush();
                        }
                        values.clear();
                        values.put(MediaStore.Images.Media.IS_PENDING, 0);
                        resolver.update(uri, values, null, null);
                    } catch (Exception writeErr) {
                        try {
                            resolver.delete(uri, null, null);
                        } catch (Exception ignored) {}
                        res.put("ok", false);
                        res.put("code", "write_failed");
                        res.put("error", writeErr.getMessage() != null ? writeErr.getMessage() : "Failed writing image");
                        return res.toString();
                    }
                } else {
                    if (!hasStoragePermissionInternal()) {
                        res.put("ok", false);
                        res.put("code", "permission_denied");
                        res.put("error", "Storage permission is required to save to Gallery");
                        return res.toString();
                    }
                    File picturesDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES);
                    File targetDir = new File(picturesDir, "Al-Noor Cards");
                    if (!targetDir.exists() && !targetDir.mkdirs()) {
                        res.put("ok", false);
                        res.put("code", "mkdir_failed");
                        res.put("error", "Unable to create Pictures/Al-Noor Cards directory");
                        return res.toString();
                    }
                    File outFile = new File(targetDir, safeName);
                    try (InputStream in = new FileInputStream(srcFile);
                         FileOutputStream fos = new FileOutputStream(outFile)) {
                        int read;
                        while ((read = in.read(buf)) != -1) {
                            fos.write(buf, 0, read);
                        }
                        fos.flush();
                    }
                    MediaScannerConnection.scanFile(
                        MainActivity.this,
                        new String[] { outFile.getAbsolutePath() },
                        new String[] { safeMime },
                        null
                    );
                }

                res.put("ok", true);
                res.put("fileName", safeName);
                res.put("folder", "Pictures/Al-Noor Cards");
                res.put("mimeType", safeMime);
                return res.toString();
            } catch (Exception ex) {
                try {
                    res.put("ok", false);
                    res.put("code", "exception");
                    res.put("error", ex.getMessage() != null ? ex.getMessage() : "Gallery export failed");
                } catch (Exception ignored) {}
                return res.toString();
            }
        }

        @JavascriptInterface
        public String commitTempImageToGallery(String uploadId, String fileName, String mimeType) {
            if (uploadId == null || !uploadId.matches("[a-fA-F0-9]{16,64}")) {
                return "{\\"ok\\":false,\\"code\\":\\"invalid_upload\\",\\"error\\":\\"Invalid upload session\\"}";
            }
            File srcFile = new File(new File(getCacheDir(), "export_tmp"), uploadId + ".bin");
            try {
                return streamFileToGallery(srcFile, fileName, mimeType);
            } finally {
                try {
                    if (srcFile.exists()) srcFile.delete();
                } catch (Exception ignored) {}
            }
        }

        @JavascriptInterface
        public boolean commitTempImageToShare(String uploadId, String fileName, String mimeType, String title) {
            if (uploadId == null || !uploadId.matches("[a-fA-F0-9]{16,64}")) return false;
            File srcFile = new File(new File(getCacheDir(), "export_tmp"), uploadId + ".bin");
            try {
                if (!srcFile.exists() || srcFile.length() == 0) return false;
                String safeMime = (mimeType != null && mimeType.equalsIgnoreCase("image/jpeg"))
                    ? "image/jpeg"
                    : "image/png";
                String ext = "image/jpeg".equals(safeMime) ? ".jpg" : ".png";

                File cacheDir = new File(getCacheDir(), "shared_cards");
                if (!cacheDir.exists() && !cacheDir.mkdirs()) return false;
                File[] existingFiles = cacheDir.listFiles();
                if (existingFiles != null) {
                    long cutoff = System.currentTimeMillis() - 1800000L;
                    for (File f : existingFiles) {
                        if (f.lastModified() < cutoff) f.delete();
                    }
                }

                String safeName = (fileName == null || fileName.trim().isEmpty())
                    ? ("alnoor-share-" + System.currentTimeMillis() + ext)
                    : fileName.trim().replaceAll("[^a-zA-Z0-9._-]", "_");
                File shareFile = new File(cacheDir, safeName);
                byte[] buf = new byte[16384];
                try (InputStream in = new FileInputStream(srcFile);
                     FileOutputStream fos = new FileOutputStream(shareFile)) {
                    int read;
                    while ((read = in.read(buf)) != -1) {
                        fos.write(buf, 0, read);
                    }
                    fos.flush();
                }

                Uri contentUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".fileprovider",
                    shareFile
                );
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(safeMime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                if (title != null && !title.trim().isEmpty()) {
                    shareIntent.putExtra(Intent.EXTRA_SUBJECT, title.trim());
                }
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent chooser = Intent.createChooser(shareIntent, title != null && !title.trim().isEmpty() ? title.trim() : "Share Islamic Card");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                runOnUiThread(() -> startActivity(chooser));
                return true;
            } catch (Exception ignored) {
                return false;
            } finally {
                try {
                    if (srcFile.exists()) srcFile.delete();
                } catch (Exception ignored) {}
            }
        }

        // App Settings
        @JavascriptInterface
        public void openAppSettings() {
            runOnUiThread(() -> {
                Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                intent.setData(Uri.fromParts("package", getPackageName(), null));
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
            });
        }
    }
}
`;

fs.mkdirSync(javaPackageDir, { recursive: true });
fs.writeFileSync(mainActivityPath, mainActivitySource, 'utf8');
fs.writeFileSync(path.join(javaPackageDir, 'JamaatAlarmScheduler.java'), schedulerSource, 'utf8');
fs.writeFileSync(path.join(javaPackageDir, 'JamaatAlarmReceiver.java'), receiverSource, 'utf8');
fs.writeFileSync(path.join(javaPackageDir, 'JamaatAlarmService.java'), serviceSource, 'utf8');
fs.writeFileSync(path.join(javaPackageDir, 'JamaatAlarmActivity.java'), alarmActivitySource, 'utf8');
fs.writeFileSync(path.join(javaPackageDir, 'BootCompletedReceiver.java'), bootReceiverSource, 'utf8');

// Ensure the AndroidX PrintHelper API used by Card Studio is available in every
// freshly generated Capacitor Android project.
const appGradlePath = path.join(androidDir, 'app', 'build.gradle');
const appGradleKtsPath = path.join(androidDir, 'app', 'build.gradle.kts');
const gradlePath = fs.existsSync(appGradlePath) ? appGradlePath : appGradleKtsPath;
if (!fs.existsSync(gradlePath)) {
  throw new Error('[configure-android] Android app Gradle file not found; cannot configure Card Studio printing dependency.');
}
let appGradle = fs.readFileSync(gradlePath, 'utf8');
if (!appGradle.includes('androidx.print:print:')) {
  const dependencyLine = gradlePath.endsWith('.kts')
    ? '    implementation("androidx.print:print:1.1.0")'
    : "    implementation 'androidx.print:print:1.1.0'";
  const dependenciesBlock = /dependencies\s*\{/;
  if (!dependenciesBlock.test(appGradle)) {
    throw new Error('[configure-android] Could not find dependencies block in Android app Gradle file.');
  }
  appGradle = appGradle.replace(dependenciesBlock, (match) => `${match}\n${dependencyLine}`);
  fs.writeFileSync(gradlePath, appGradle, 'utf8');
  console.log('[configure-android] Added AndroidX PrintHelper dependency for Card Studio.');
} else {
  console.log('[configure-android] AndroidX PrintHelper dependency already present.');
}
console.log(`[configure-android] Updated ${javaPackageDir} with AlNoorNative permissions, GPS, Compass, and AlarmManager classes.`);
