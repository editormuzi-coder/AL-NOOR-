import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { DownloadManagerPanel } from '@/src/components/DownloadManagerPanel';
import { PWAInstallButton } from '@/src/components/Layout';
import {
  performSmartBack,
  restoreSubViewScroll,
  saveSubViewScroll,
  useBackHandler,
} from '@/src/lib/backNavigation';
import { useApp } from '@/src/context/AppContext';
import { CALC_METHODS, LANGUAGES, PRAYER_LABELS, RECITERS, THEMES } from '@/src/data/coreMeta';
import {
  ALL_CITIES,
  DEFAULT_PRAYER_ADJUSTMENTS,
  formatTimezoneSummary,
  HIJRI_CALENDAR_METHODS,
  resolveEffectiveMadhab,
  type AsrMadhab,
  type HighLatRuleSetting,
  type PrayerKey,
} from '@/src/lib/prayerMath';
import { detectCurrentLocation, formatCoordinates } from '@/src/lib/locationService';
import {
  getAllPermissionStatuses,
  openAppPermissionSettings,
  openDeviceLocationSettings,
  requestAppPermission,
  type AppPermissionKey,
  type AppPermissionSnapshot,
  type AppPermissionState,
} from '@/src/lib/androidPermissions';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import { getAlNoorNativeBridge } from '@/src/lib/runtime';
import { useStoredState } from '@/src/lib/storage';

// ---------------------------------------------------------------------------
// 1. Al-Noor AI Assistant (/agent) — Coming Soon Interactive Chat
// ---------------------------------------------------------------------------
interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
}

const COMING_SOON_REPLY = `Assalamu Alaikum!

JazakAllah Khair for reaching Al Noor AI Assistant.

We're currently building something special to help you with your Islamic questions and learning journey.

InshaAllah, this feature will be available soon. We look forward to serving you with an even better experience!`;

const QUICK_SUGGESTIONS_EN = [
  "What is the virtue of Surah Al-Kahf?",
  "How do I build consistency in Salah?",
  "Share an authentic Dua for peace of heart",
];

const QUICK_SUGGESTIONS_UR = [
  "سورۃ الکہف کی فضیلت کیا ہے؟",
  "نماز میں پابندی کیسے پیدا کریں؟",
  "دل کے سکون کی مسنون دعا بتائیں",
];

const hasRtlScript = (text: string): boolean => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);

export function AgentPage() {
  const { t, lang } = useApp();
  const isUr = lang === "ur";
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isTyping]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    replyTimerRef.current = window.setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: COMING_SOON_REPLY,
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 550);
  };

  const handleClear = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsTyping(false);
    setMessages([]);
    setInput("");
  };

  const suggestions = isUr ? QUICK_SUGGESTIONS_UR : QUICK_SUGGESTIONS_EN;

  return (
    <div className="mx-auto flex h-full min-h-[calc(100dvh-11rem)] w-full max-w-3xl flex-col gap-3">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 rounded-panel border border-border/90 bg-card/95 px-4 py-3 shadow-soft">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-surface text-primary shadow-sm">
            <i className="ri-sparkling-2-line text-lg" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate font-display text-sm font-bold text-foreground sm:text-base">
              {t("agentTitle")}
            </h1>
            <p className="truncate text-[11px] text-muted-foreground">
              {isUr ? "جلد آرہا ہے · اسلامی معاون" : "Coming Soon · Islamic Companion"}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[10px] font-bold text-accent sm:inline-flex">
            {isUr ? "زیرِ تعمیر" : "Coming Soon"}
          </span>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={isUr ? "نئی گفتگو" : "New chat"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <i className="ri-refresh-line text-base" />
            </button>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="min-h-0 flex-1 overflow-y-auto rounded-panel border border-border/80 bg-card/70 p-4 shadow-soft sm:p-5">
        {messages.length === 0 ? (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-surface text-primary shadow-sm">
              <i className="ri-chat-smile-3-line text-2xl" />
            </span>
            <p className="mt-3 font-arabic text-xl font-bold text-primary" dir="rtl">
              السَّلَامُ عَلَيْكُمْ
            </p>
            <h2 className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">
              {isUr ? "النور اے آئی اسسٹنٹ" : "Welcome to Al Noor AI Assistant"}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              {isUr
                ? "کوئی بھی سوال لکھ کر بھیجیں — ہمارا نیا اے آئی اسسٹنٹ ان شاء اللہ جلد دستیاب ہوگا۔"
                : "Type any message below to preview the chat experience. Our enhanced Islamic AI assistant is launching soon, InshaAllah."}
            </p>

            <div className="mt-5 flex w-full max-w-md flex-col gap-2">
              {suggestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-card border border-border bg-surface/85 px-3.5 py-2.5 text-left text-xs font-medium text-foreground transition-all hover:border-primary/45 hover:bg-muted active:scale-[0.99] rtl:text-right"
                  dir={isUr ? "rtl" : undefined}
                >
                  <span className="min-w-0 truncate">{prompt}</span>
                  <i className="ri-send-plane-2-line shrink-0 text-sm text-primary rtl:rotate-180" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const rtl = isUser && hasRtlScript(msg.text);
              return (
                <div
                  key={msg.id}
                  className={`animate-panel flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <span className="mr-2 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-surface text-primary shadow-sm rtl:ml-2 rtl:mr-0">
                      <i className="ri-sparkling-2-line text-sm" />
                    </span>
                  )}
                  <div
                    dir={rtl ? "rtl" : "ltr"}
                    className={
                      isUser
                        ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-[13px] leading-relaxed text-primary-foreground shadow-sm sm:max-w-[75%]"
                        : "max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-sm border border-border bg-surface px-4 py-3 text-[13px] leading-relaxed text-foreground shadow-sm sm:max-w-[80%]"
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center justify-start gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-surface text-primary shadow-sm">
                  <i className="ri-sparkling-2-line text-sm" />
                </span>
                <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border bg-surface px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:140ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:280ms]" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="rounded-panel border border-border/90 bg-card/95 p-2 shadow-soft"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            placeholder={
              isUr ? "اپنا پیغام لکھیں..." : "Ask an Islamic question or send a message..."
            }
            dir={hasRtlScript(input) || (isUr && !input) ? "rtl" : "ltr"}
            className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label={t("send")}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-all hover:opacity-95 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <i className="ri-arrow-up-line text-lg" />
          </button>
        </div>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Settings + Theme Center + Offline Manager + PWA (/settings)
// ---------------------------------------------------------------------------
const THEME_SWATCHES: Record<
  string,
  { bg: string; primary: string; accent: string; nav?: string; split?: boolean }
> = {
  mushaf: { bg: '#FAF7EE', primary: '#145C48', accent: '#BE9137' },
  'premium-dark': { bg: '#191613', primary: '#4EA886', accent: '#D6B066', nav: '#1D1A16' },
  system: { bg: '#FAF7EE', primary: '#4EA886', accent: '#D6B066', split: true },
};

const FEATURED_THEME_ORDER = ['mushaf', 'premium-dark', 'system'];

type SettingsCategoryId =
  | 'appearance'
  | 'language'
  | 'typography'
  | 'prayer'
  | 'hijri'
  | 'permissions'
  | 'offline';

export function SettingsPage() {
  const {
    t,
    lang,
    settings,
    setSetting,
    restoreDefaultTheme,
    showToast,
    islamicDate,
    place,
    prefs,
    setPrefs,
  } = useApp();

  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<SettingsCategoryId | null>(null);
  const [locatingPrayer, setLocatingPrayer] = useState(false);
  const [permSnapshot, setPermSnapshot] = useState<AppPermissionSnapshot | null>(null);

  const handleCloseSettings = () => {
    performSmartBack(navigate, '/settings');
  };

  const handleOpenCategory = (catId: SettingsCategoryId) => {
    saveSubViewScroll('settings:hub');
    setActiveCategory(catId);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHub = () => {
    setActiveCategory(null);
    restoreSubViewScroll('settings:hub');
  };

  useBackHandler(Boolean(activeCategory), handleBackToHub);

  useEffect(() => {
    let cancelled = false;
    const refreshPerms = () => {
      void getAllPermissionStatuses()
        .then((snap) => {
          if (!cancelled) setPermSnapshot(snap);
        })
        .catch(() => void 0);
    };
    refreshPerms();
    const onVis = () => {
      if (document.visibilityState === 'visible') refreshPerms();
    };
    window.addEventListener('focus', refreshPerms);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', refreshPerms);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const handleRequestSettingPermission = async (key: AppPermissionKey) => {
    const nextState = await requestAppPermission(key);
    const snap = await getAllPermissionStatuses();
    setPermSnapshot(snap);
    if (nextState === 'granted') {
      showToast(lang === 'ur' ? 'اجازت فعال ہو گئی' : 'Permission granted');
    } else if (nextState === 'permanently_denied') {
      showToast(
        lang === 'ur'
          ? 'اجازت مستقل بند ہے — براہ کرم App Settings کھولیں'
          : 'Permission permanently denied — open App Settings to enable'
      );
    } else {
      showToast(
        lang === 'ur'
          ? 'اجازت نہیں ملی'
          : 'Permission was not granted'
      );
    }
  };

  const renderPermBadge = (state: AppPermissionState) => {
    if (state === 'granted') {
      return (
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
          {lang === 'ur' ? 'فعال' : 'Allowed'}
        </span>
      );
    }
    if (state === 'permanently_denied') {
      return (
        <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
          {lang === 'ur' ? 'مستقل بند' : 'Blocked'}
        </span>
      );
    }
    if (state === 'denied') {
      return (
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
          {lang === 'ur' ? 'بند' : 'Denied'}
        </span>
      );
    }
    if (state === 'unsupported') {
      return (
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
          {lang === 'ur' ? 'دستیاب نہیں' : 'Browser'}
        </span>
      );
    }
    return (
      <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
        {lang === 'ur' ? 'پوچھیں' : 'Not Asked'}
      </span>
    );
  };

  const effectiveMadhab = resolveEffectiveMadhab(prefs.method, prefs.madhab);
  const prayerAdjustments = { ...DEFAULT_PRAYER_ADJUSTMENTS, ...(prefs.adjustments ?? {}) };

  const handleDetectPrayerLocation = async () => {
    setLocatingPrayer(true);
    const result = await detectCurrentLocation();
    setLocatingPrayer(false);
    if (!result.ok) {
      showToast(lang === 'ur' ? result.messageUr : result.messageEn);
      return;
    }
    setPrefs({
      ...prefs,
      coords: result.coords,
      placeLabel: result.placeLabel,
      placeLabelUr: result.placeLabelUr,
      placeLocality: result.placeLocality,
      locationHierarchy: result.hierarchy,
      tzName: result.tzName,
      tzOffsetMinutes: result.tzOffsetMinutes,
      accuracyMeters: result.accuracyMeters,
      detectedAt: result.detectedAt,
      locationMode: 'gps',
      locationSetupDone: true,
    });
    showToast(
      lang === 'ur'
        ? `مقام اپ ڈیٹ: ${result.placeLabelUr}`
        : `Location updated: ${result.placeLabel}`
    );
  };

  const setPrayerOffset = (key: PrayerKey, value: number) => {
    const clamped = Math.max(-60, Math.min(60, Math.trunc(value) || 0));
    setPrefs({
      ...prefs,
      adjustments: {
        ...prayerAdjustments,
        [key]: clamped,
      },
    });
  };

  const orderedThemes = useMemo(() => {
    const featured = FEATURED_THEME_ORDER.map((id) => THEMES.find((x) => x.id === id)).filter(
      (x): x is (typeof THEMES)[number] => Boolean(x)
    );
    const rest = THEMES.filter((x) => !FEATURED_THEME_ORDER.includes(x.id));
    return [...featured, ...rest];
  }, []);

  const handleRestoreDefault = () => {
    restoreDefaultTheme();
    showToast(lang === 'ur' ? 'بنیادی تھیم (لائٹ تھیم) بحال ہو گئی' : 'Restored default Light Theme');
  };

  const activeThemeMeta = THEMES.find((x) => x.id === settings.theme);
  const activeLangMeta = LANGUAGES.find((l) => l.id === lang);
  const activeMethodMeta = CALC_METHODS.find((m) => m.id === prefs.method);

  const settingsCategories: Array<{
    id: SettingsCategoryId;
    icon: string;
    title: string;
    description: string;
    summary: string;
  }> = [
    {
      id: 'appearance',
      icon: 'ri-palette-line',
      title: lang === 'ur' ? 'ظاہری شکل و تھیم' : 'Appearance & Theme',
      description:
        lang === 'ur'
          ? 'لائٹ، ڈارک یا سسٹم ڈیفالٹ تھیم میں سے انتخاب کریں'
          : 'Choose Light, warm Dark, or automatic System Default theme',
      summary: lang === 'ur'
        ? (activeThemeMeta?.nameUr ?? 'لائٹ تھیم')
        : (activeThemeMeta?.name ?? 'Light Theme'),
    },
    {
      id: 'language',
      icon: 'ri-translate-2',
      title: lang === 'ur' ? 'ایپ کی زبان' : 'Language',
      description:
        lang === 'ur'
          ? 'انٹرفیس کی زبان اردو، انگلش یا رومن اردو میں تبدیل کریں'
          : 'Change the interface language across the entire application',
      summary: activeLangMeta?.native ?? 'English',
    },
    {
      id: 'typography',
      icon: 'ri-font-size-2',
      title: lang === 'ur' ? 'قراءت اور فونٹ سائز' : 'Reading & Typography',
      description:
        lang === 'ur'
          ? 'بنیادی قاری، عربی اور اردو فونٹ کے سائز ترتیب دیں'
          : 'Default reciter, Arabic & Urdu text size sliders with live preview',
      summary: `${settings.arabicSize}px / ${settings.urduSize}px`,
    },
    {
      id: 'prayer',
      icon: 'ri-compass-3-line',
      title: lang === 'ur' ? 'نماز اور قبلہ حساب' : 'Prayer & Qibla Calculation',
      description:
        lang === 'ur'
          ? 'مقام، حساب کا طریقہ، عصر کا مسلک اور منٹوں کی مطابقت'
          : 'Location, calculation method, Asr madhab, high-latitude & minute offsets',
      summary: lang === 'ur'
        ? (activeMethodMeta?.nameUr ?? place.nameUr)
        : place.name,
    },
    {
      id: 'hijri',
      icon: 'ri-calendar-2-line',
      title: lang === 'ur' ? 'ہجری کیلنڈر اور تاریخ' : 'Hijri Calendar & Dates',
      description:
        lang === 'ur'
          ? 'ہجری حساب کا طریقہ اور رویتِ ہلال کے مطابق دنوں کی مطابقت'
          : 'Calendar method and ±2 day adjustment for local moon sighting',
      summary: `${islamicDate.formatted}${settings.hijriAdjustment ? ` (${settings.hijriAdjustment > 0 ? `+${settings.hijriAdjustment}` : settings.hijriAdjustment}d)` : ''}`,
    },
    ...(permSnapshot
      ? [
          {
            id: 'permissions' as const,
            icon: 'ri-shield-check-line',
            title: lang === 'ur' ? 'ایپ کی اجازتیں' : 'App Permissions',
            description:
              lang === 'ur'
                ? 'لوکیشن، مائیکروفون اور جماعت الارم نوٹیفکیشن کی حالت'
                : 'Manage Location, Microphone, and Notification permissions',
            summary: `${[permSnapshot.location, permSnapshot.microphone, permSnapshot.notifications].filter((s) => s === 'granted').length}/3 ${lang === 'ur' ? 'فعال' : 'allowed'}`,
          },
        ]
      : []),
    {
      id: 'offline',
      icon: 'ri-download-cloud-2-line',
      title: lang === 'ur' ? 'آف لائن پیک اور انسٹال' : 'Offline Packs & App Install',
      description:
        lang === 'ur'
          ? 'آف لائن مواد ڈاؤن لوڈ کریں اور النور کو ہوم اسکرین پر شامل کریں'
          : 'Manage offline downloads and install Al-Noor on your device',
      summary: lang === 'ur' ? 'آف لائن رسائی' : 'PWA & Offline Data',
    },
  ];

  const activeCategoryMeta = activeCategory
    ? settingsCategories.find((c) => c.id === activeCategory)
    : null;

  const isRtlUi = lang === 'ur';

  return (
    <div className="space-y-4" dir={isRtlUi ? 'rtl' : 'ltr'}>
      {/* Settings Header: No Back button on hub; crisp top-right Cross (X) closes Settings back to exact caller */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {activeCategory ? (
            <button
              type="button"
              onClick={handleBackToHub}
              aria-label={lang === 'ur' ? 'ترتیبات پر واپس جائیں' : 'Back to Settings'}
              className="mt-0.5 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary/45 hover:bg-muted"
            >
              <i className="ri-arrow-left-line text-lg rtl:rotate-180" />
            </button>
          ) : (
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <i className="ri-settings-3-line text-xl" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              {activeCategory
                ? t('settingsTitle')
                : lang === 'ur'
                  ? 'ایپ ترتیبات'
                  : 'App Settings'}
            </p>
            <h1
              className={`mt-0.5 break-words text-xl font-bold text-foreground sm:text-2xl ${
                isRtlUi ? 'font-urdu leading-snug' : 'font-display'
              }`}
            >
              {activeCategoryMeta ? activeCategoryMeta.title : t('settingsTitle')}
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {activeCategoryMeta ? activeCategoryMeta.description : t('settingsSub')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCloseSettings}
          aria-label={lang === 'ur' ? 'ترتیبات بند کریں' : 'Close Settings'}
          title={lang === 'ur' ? 'بند کریں' : 'Close Settings'}
          className="mt-0.5 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary/50 hover:bg-muted hover:text-primary"
        >
          <i className="ri-close-line text-xl" />
        </button>
      </div>

      {/* MAIN SETTINGS HUB */}
      {!activeCategory && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {settingsCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleOpenCategory(cat.id)}
              className="noor-card group flex w-full min-w-0 cursor-pointer items-center gap-3.5 p-4 text-left transition-all hover:border-primary/50 rtl:text-right"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <i className={`${cat.icon} text-xl`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`truncate text-sm font-bold text-foreground ${
                      isRtlUi ? 'font-urdu leading-relaxed' : ''
                    }`}
                  >
                    {cat.title}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] font-medium text-primary">
                  {cat.summary}
                </span>
                <span className="mt-0.5 block line-clamp-1 text-[11px] text-muted-foreground">
                  {cat.description}
                </span>
              </span>
              <i className="ri-arrow-right-s-line shrink-0 text-lg text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </button>
          ))}
        </div>
      )}

      {/* SUB-CATEGORY: APPEARANCE & THEME */}
      {activeCategory === 'appearance' && (
        <section className="noor-card p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {t('themesTitle')}
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{t('themesSub')}</p>
            </div>
            {settings.theme !== 'mushaf' && (
              <button
                type="button"
                onClick={handleRestoreDefault}
                className="cursor-pointer rounded-btn border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <i className="ri-restart-line mr-1" />
                {lang === 'ur' ? 'ڈیفالٹ بحال کریں' : 'Restore Default'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {orderedThemes.map((theme) => {
              const active = settings.theme === theme.id;
              const swatch = THEME_SWATCHES[theme.id] ?? THEME_SWATCHES.mushaf;
              const isDefault = theme.id === 'mushaf';
              const subtitle =
                theme.id === 'premium-dark'
                  ? lang === 'ur'
                    ? 'گرم چارکول اور آرام دہ مطالعہ'
                    : 'Warm charcoal & earthy contrast'
                  : theme.id === 'system'
                    ? lang === 'ur'
                      ? 'ڈیوائس کے مطابق خودکار تبدیلی'
                      : 'Matches device appearance live'
                    : lang === 'ur'
                      ? 'کلاسک روشن مصحف کاغذ'
                      : 'Classic warm bright parchment';

              return (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSetting('theme', theme.id)}
                  className={`relative flex min-h-[72px] cursor-pointer items-center gap-3 rounded-card border p-3.5 text-left transition-all rtl:text-right ${
                    active
                      ? 'border-[rgb(var(--n-selected,var(--n-primary)))] bg-[rgb(var(--n-selected,var(--n-primary))/0.12)] ring-1 ring-[rgb(var(--n-selected,var(--n-primary))/0.4)]'
                      : 'border-border bg-surface/70 hover:border-primary/40'
                  }`}
                >
                  <span
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/15"
                    style={{ backgroundColor: swatch.bg }}
                  >
                    {swatch.split ? (
                      <>
                        <span
                          className="absolute inset-y-0 right-0 w-1/2"
                          style={{ backgroundColor: '#191613' }}
                        />
                        <span
                          className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40"
                          style={{ backgroundColor: swatch.primary }}
                        />
                      </>
                    ) : (
                      <>
                        <span
                          className="absolute -bottom-3 -right-3 h-8 w-8 rounded-full opacity-85"
                          style={{ backgroundColor: swatch.accent }}
                        />
                        <span
                          className="absolute -left-2 -top-2 h-7 w-7 rounded-full opacity-90"
                          style={{ backgroundColor: swatch.primary }}
                        />
                        {swatch.nav && (
                          <span
                            className="absolute inset-x-0 bottom-0 h-2.5"
                            style={{ backgroundColor: swatch.nav }}
                          />
                        )}
                      </>
                    )}
                  </span>
                  <span className="min-w-0 flex-1 pr-4 rtl:pl-4 rtl:pr-0">
                    <span className="block truncate text-xs font-semibold leading-tight text-foreground">
                      {lang === 'ur' ? theme.nameUr : theme.name}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-snug text-muted-foreground">
                      {subtitle}
                    </span>
                    {isDefault && (
                      <span className="mt-1 inline-block text-[10px] font-semibold text-primary">
                        {lang === 'ur' ? 'بنیادی' : 'Default'}
                      </span>
                    )}
                  </span>
                  {active && (
                    <i className="ri-check-line absolute right-2.5 top-2.5 text-sm text-[rgb(var(--n-selected,var(--n-primary)))] rtl:left-2.5 rtl:right-auto" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 border-t border-border/80 pt-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {lang === 'ur' ? 'تکمیل کی اینیمیشنز' : 'Completion Animations'}
                </h3>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {lang === 'ur'
                    ? 'میرا دینی سفر میں عبادت مکمل ہونے پر مبارکباد اور اینیمیشن کی شدت منتخب کریں۔'
                    : 'Adjust or disable celebration animations in My Deen Journey.'}
                </p>
              </div>
              <div
                className="inline-flex shrink-0 rounded-btn border border-border bg-surface p-0.5"
                role="group"
                aria-label={lang === 'ur' ? 'تکمیل کی اینیمیشنز' : 'Completion Animations'}
              >
                {(
                  [
                    { id: 'full', en: 'Full', ur: 'مکمل' },
                    { id: 'reduced', en: 'Reduced', ur: 'مختصر' },
                    { id: 'off', en: 'Off', ur: 'بند' },
                  ] as const
                ).map((opt) => {
                  const active = (settings.celebrationAnimations ?? 'full') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSetting('celebrationAnimations', opt.id)}
                      className={`min-h-[38px] cursor-pointer rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {lang === 'ur' ? opt.ur : opt.en}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SUB-CATEGORY: LANGUAGE */}
      {activeCategory === 'language' && (
        <section className="noor-card p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {t('languageTitle')}
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'پوری ایپ کی زبان یہاں سے فوری تبدیل کریں'
                  : 'Switch the interface language across the entire application'}
              </p>
            </div>
            <span className="noor-pill">
              <i className="ri-translate-2 text-primary" />
              {activeLangMeta?.native}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {LANGUAGES.map((l) => {
              const active = lang === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSetting('lang', l.id)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all rtl:text-right ${
                    active
                      ? 'noor-btn-selected shadow-soft'
                      : 'border-border bg-surface/70 text-foreground hover:border-primary/40 hover:bg-muted/60'
                  }`}
                >
                  <span>
                    <span className="block text-sm font-bold">{l.native}</span>
                    <span
                      className={`block text-[11px] ${
                        active ? 'opacity-85' : 'text-muted-foreground'
                      }`}
                    >
                      {l.label}
                    </span>
                  </span>
                  <i className={active ? 'ri-check-double-line text-base' : 'ri-arrow-right-s-line opacity-50 rtl:rotate-180'} />
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* SUB-CATEGORY: READING & TYPOGRAPHY */}
      {activeCategory === 'typography' && (
        <div className="space-y-4">
          <section className="noor-card min-w-0 p-4">
            <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {t('reciterTitle')}
            </h2>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface/80 px-3.5 py-2.5 text-sm font-medium text-foreground">
              <span className="flex min-w-0 items-center gap-2">
                <i className="ri-volume-up-line shrink-0 text-primary" />
                <span className="truncate">
                  {lang === 'ur' ? RECITERS[0]?.nameUr : RECITERS[0]?.name}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {lang === 'ur' ? 'بنیادی قاری' : 'Default'}
              </span>
            </div>
          </section>

          <section className="noor-card min-w-0 p-4">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {t('typographyTitle')}
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{t('arabicSize')}</span>
                  <span className="text-[11px] font-bold text-primary">{settings.arabicSize}px</span>
                </div>
                <input
                  type="range"
                  min={22}
                  max={44}
                  value={settings.arabicSize}
                  onChange={(e) => setSetting('arabicSize', Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                />
                <p
                  className="font-arabic mt-2 overflow-hidden break-words rounded-lg border border-border bg-surface/60 p-3 text-center leading-[2.2] text-foreground"
                  style={{ fontSize: `${settings.arabicSize}px` }}
                  dir="rtl"
                >
                  {formatQuranArabicDisplay('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ')}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{t('urduSize')}</span>
                  <span className="text-[11px] font-bold text-primary">{settings.urduSize}px</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={30}
                  value={settings.urduSize}
                  onChange={(e) => setSetting('urduSize', Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[rgb(var(--n-primary))]"
                />
                <p
                  className="font-urdu mt-2 overflow-hidden break-words rounded-lg border border-border bg-surface/60 p-3 text-center leading-loose text-foreground"
                  style={{ fontSize: `${settings.urduSize}px` }}
                  dir="rtl"
                >
                  تمام تعریفیں اللہ کے لیے ہیں
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSetting('theme', 'mushaf');
                setSetting('arabicSize', 30);
                setSetting('urduSize', 20);
                setSetting('translationSize', 16);
                setSetting('quranTranslation', 'auto');
                setSetting('quranSelectedTranslations', null);
                setSetting('lang', 'ur');
                setSetting('hijriAdjustment', 0);
                setSetting('hijriCalendarMethod', 'umalqura');
                showToast(lang === 'ur' ? 'ترتیبات بنیادی حالت پر آ گئیں' : 'Settings reset to default');
              }}
              className="noor-btn-ghost mt-4 w-full !text-xs"
            >
              <i className="ri-restart-line" /> {t('reset')}
            </button>
          </section>
        </div>
      )}

      {/* SUB-CATEGORY: PRAYER & QIBLA CALCULATION */}
      {activeCategory === 'prayer' && (
        <section className="noor-card min-w-0 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {lang === 'ur' ? 'نماز اور قبلہ حساب کی ترتیبات' : 'Prayer & Qibla Calculation Settings'}
            </h2>
            <button
              type="button"
              onClick={handleDetectPrayerLocation}
              disabled={locatingPrayer}
              className="noor-btn-ghost !px-2.5 !py-1 !text-[11px]"
            >
              <i className={locatingPrayer ? 'ri-loader-4-line animate-spin' : 'ri-crosshair-2-line'} />
              {locatingPrayer
                ? lang === 'ur'
                  ? 'تلاش…'
                  : 'Detecting…'
                : t('detectLocation')}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="noor-label">{t('city')}</label>
              <select
                value={prefs.coords ? '__gps__' : prefs.city}
                onChange={(e) => {
                  if (e.target.value === '__gps__') return;
                  const city = ALL_CITIES.find((c) => c.id === e.target.value);
                  setPrefs({
                    ...prefs,
                    city: e.target.value,
                    coords: null,
                    placeLabel: '',
                    placeLabelUr: '',
                    placeLocality: city ? [city.region, city.country].filter(Boolean).join(', ') : '',
                    locationHierarchy: city
                      ? {
                          city: city.name,
                          state: city.region || undefined,
                          country: city.country || undefined,
                        }
                      : undefined,
                    tzName: city?.tzName,
                    tzOffsetMinutes: undefined,
                    accuracyMeters: undefined,
                    locationMode: 'manual',
                  });
                }}
                className="noor-input cursor-pointer !py-2 !text-xs"
              >
                {prefs.coords && (
                  <option value="__gps__" className="bg-background">
                    {lang === 'ur' ? place.nameUr : place.name}
                  </option>
                )}
                {ALL_CITIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-background">
                    {lang === 'ur' ? c.nameUr : c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="noor-label">{t('method')}</label>
              <select
                value={prefs.method}
                onChange={(e) => setPrefs({ ...prefs, method: e.target.value })}
                className="noor-input cursor-pointer !py-2 !text-xs"
              >
                {CALC_METHODS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-background">
                    {lang === 'ur' ? m.nameUr : m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="noor-label">
                {lang === 'ur' ? 'بلند عرضِ بلد' : 'High-Latitude Rule'}
              </label>
              <select
                value={prefs.highLatitudeRule ?? 'auto'}
                onChange={(e) =>
                  setPrefs({
                    ...prefs,
                    highLatitudeRule: e.target.value as HighLatRuleSetting,
                  })
                }
                className="noor-input cursor-pointer !py-2 !text-xs"
              >
                <option value="auto" className="bg-background">
                  {lang === 'ur' ? 'خودکار (تجویز کردہ)' : 'Automatic (Recommended)'}
                </option>
                <option value="middleofthenight" className="bg-background">
                  {lang === 'ur' ? 'نصف اللیل' : 'Middle of Night'}
                </option>
                <option value="seventhofthenight" className="bg-background">
                  {lang === 'ur' ? 'ساتواں حصہ' : 'One-Seventh of Night'}
                </option>
                <option value="twilightangle" className="bg-background">
                  {lang === 'ur' ? 'زاویہ کی بنیاد پر' : 'Twilight Angle'}
                </option>
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-surface/60 px-3 py-2.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-semibold text-foreground">
                {lang === 'ur' ? 'عصر مسلک:' : 'Asr Juristic Method:'}
              </span>
              {(['hanafi', 'shafi'] as AsrMadhab[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPrefs({ ...prefs, madhab: m })}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    effectiveMadhab === m
                      ? 'noor-btn-selected'
                      : 'border-border bg-card text-foreground hover:bg-muted'
                  }`}
                >
                  {m === 'hanafi'
                    ? lang === 'ur'
                      ? 'حنفی (۲ مثل)'
                      : 'Hanafi (2x)'
                    : lang === 'ur'
                      ? 'شافعی (۱ مثل)'
                      : "Shafi'i (1x)"}
                </button>
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground" dir="ltr">
              {formatCoordinates(place.lat, place.lng, 3)} ·{' '}
              {formatTimezoneSummary(place.tzName, place.tz)}
            </span>
          </div>

          <div className="mt-3">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground">
                {lang === 'ur' ? 'دستی منٹوں کی مطابقت (±60m)' : 'Prayer Minute Offsets (±60m)'}
              </span>
              {Object.values(prayerAdjustments).some((v) => v !== 0) && (
                <button
                  type="button"
                  onClick={() =>
                    setPrefs({ ...prefs, adjustments: { ...DEFAULT_PRAYER_ADJUSTMENTS } })
                  }
                  className="cursor-pointer text-[10px] font-semibold text-primary hover:underline"
                >
                  {t('reset')}
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-1.5 min-[420px]:grid-cols-3 sm:grid-cols-6">
              {PRAYER_LABELS.map((item) => (
                <div
                  key={item.key}
                  className="rounded-lg border border-border/60 bg-surface/65 p-1.5 text-center"
                >
                  <span className="block truncate text-[10px] font-semibold text-muted-foreground">
                    {lang === 'ur' ? item.ur : item.en}
                  </span>
                  <div className="mt-1 flex items-center justify-center gap-1" dir="ltr">
                    <button
                      type="button"
                      onClick={() => setPrayerOffset(item.key, prayerAdjustments[item.key] - 1)}
                      className="flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-border bg-card text-[11px] font-bold hover:bg-muted"
                    >
                      -
                    </button>
                    <span className="min-w-[20px] font-display text-[10px] font-bold tabular-nums text-foreground">
                      {prayerAdjustments[item.key] > 0
                        ? `+${prayerAdjustments[item.key]}`
                        : prayerAdjustments[item.key]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPrayerOffset(item.key, prayerAdjustments[item.key] + 1)}
                      className="flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-border bg-card text-[11px] font-bold hover:bg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SUB-CATEGORY: HIJRI CALENDAR & DATES */}
      {activeCategory === 'hijri' && (
        <section className="noor-card min-w-0 p-4">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {lang === 'ur' ? 'ہجری تاریخ کی مطابقت' : 'Hijri Date Adjustment'}
          </h2>
          <div className="rounded-xl border border-border bg-surface/60 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 flex-1 text-sm font-semibold text-foreground">
                {islamicDate.formatted}
              </span>
              <span className="shrink-0 text-xs font-bold text-primary">
                {settings.hijriAdjustment > 0
                  ? `+${settings.hijriAdjustment}`
                  : settings.hijriAdjustment}{' '}
                {lang === 'ur' ? 'دن' : 'days'}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
              {HIJRI_CALENDAR_METHODS.map((cal) => {
                const active = settings.hijriCalendarMethod === cal.id;
                return (
                  <button
                    key={cal.id}
                    type="button"
                    onClick={() => setSetting('hijriCalendarMethod', cal.id)}
                    className={`cursor-pointer truncate rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'noor-btn-selected'
                        : 'border-border bg-card text-foreground hover:bg-muted'
                    }`}
                    title={lang === 'ur' ? cal.nameUr : cal.name}
                  >
                    {lang === 'ur' ? cal.nameUr : cal.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {[-2, -1, 0, 1, 2].map((offset) => {
                const active = settings.hijriAdjustment === offset;
                return (
                  <button
                    key={offset}
                    type="button"
                    onClick={() => setSetting('hijriAdjustment', offset)}
                    className={`cursor-pointer rounded-lg border py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'noor-btn-selected'
                        : 'border-border bg-card text-foreground hover:bg-muted'
                    }`}
                  >
                    {offset > 0 ? `+${offset}` : offset}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              {lang === 'ur'
                ? `ہجری تاریخ مقامی مغرب (${islamicDate.maghribTime} · ${place.nameUr}) پر تبدیل ہوتی ہے۔ فلکی حساب مقامی رویتِ ہلال سے ۱ دن مختلف ہو سکتا ہے۔`
                : `Advances at local Maghrib (${islamicDate.maghribTime} · ${place.name}). Astronomical calculation is an estimate and may differ from local crescent moon sighting.`}
            </p>
          </div>
        </section>
      )}

      {/* SUB-CATEGORY: APP PERMISSIONS */}
      {activeCategory === 'permissions' && permSnapshot && (
        <section className="noor-card min-w-0 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {lang === 'ur' ? 'ایپ کی اجازتیں' : 'App Permissions'}
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {lang === 'ur'
                  ? 'لوکیشن، مائیکروفون اور جماعت الارم نوٹیفکیشن کی حالت دیکھیں یا تبدیل کریں'
                  : 'Manage Location, Microphone, and Notification permissions used on demand'}
              </p>
            </div>
            {permSnapshot.isNativeAndroid && (
              <button
                type="button"
                onClick={() => openAppPermissionSettings()}
                className="noor-btn-ghost !px-2.5 !py-1 !text-[11px]"
              >
                <i className="ri-settings-3-line" />
                {lang === 'ur' ? 'سیٹنگز کھولیں' : 'App Settings'}
              </button>
            )}
          </div>

          <div className="divide-y divide-border/60 rounded-xl border border-border bg-surface/55">
            {[
              {
                key: 'location' as const,
                icon: 'ri-map-pin-line',
                title: lang === 'ur' ? 'مقام (GPS / قبلہ / نماز)' : 'Location (Qibla & Prayer)',
                state: permSnapshot.location,
                extraGpsOff: permSnapshot.isNativeAndroid && !permSnapshot.gpsEnabled,
              },
              {
                key: 'notifications' as const,
                icon: 'ri-alarm-line',
                title:
                  lang === 'ur'
                    ? 'نوٹیفکیشن اور جماعت الارم'
                    : 'Notifications & Jamaat Alarms',
                state: permSnapshot.notifications,
                extraGpsOff: false,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <i className={`${item.icon} shrink-0 text-base text-primary`} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-semibold text-foreground">{item.title}</span>
                      {renderPermBadge(item.state)}
                    </div>
                    {item.extraGpsOff && (
                      <p className="mt-0.5 text-[10px] text-amber-600 dark:text-amber-400">
                        {lang === 'ur'
                          ? 'موبائل کی GPS / Location بند ہے'
                          : 'Device GPS / Location service is turned off'}
                      </p>
                    )}
                    {item.key === 'notifications' &&
                      permSnapshot.isNativeAndroid &&
                      !permSnapshot.exactAlarmsAllowed && (
                        <p className="mt-0.5 text-[10px] text-amber-600 dark:text-amber-400">
                          {lang === 'ur'
                            ? 'Exact Alarm اجازت درکار ہے'
                            : 'Exact Alarm access recommended'}
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  {item.extraGpsOff && (
                    <button
                      type="button"
                      onClick={() => openDeviceLocationSettings()}
                      className="noor-btn-ghost border border-border !px-2.5 !py-1 !text-[11px]"
                    >
                      {lang === 'ur' ? 'GPS کھولیں' : 'GPS Settings'}
                    </button>
                  )}
                  {item.key === 'notifications' &&
                    permSnapshot.isNativeAndroid &&
                    !permSnapshot.exactAlarmsAllowed && (
                      <button
                        type="button"
                        onClick={() => getAlNoorNativeBridge()?.openExactAlarmSettings?.()}
                        className="noor-btn-ghost border border-amber-500/40 !px-2.5 !py-1 !text-[11px] text-amber-600 dark:text-amber-400"
                      >
                        {lang === 'ur' ? 'الارم سیٹنگز' : 'Exact Alarm'}
                      </button>
                    )}
                  {item.state !== 'granted' && item.state !== 'unsupported' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.state === 'permanently_denied') {
                          openAppPermissionSettings();
                        } else {
                          void handleRequestSettingPermission(item.key);
                        }
                      }}
                      className="noor-btn-ghost border border-primary/40 !px-2.5 !py-1 !text-[11px] font-semibold text-primary"
                    >
                      {item.state === 'permanently_denied'
                        ? lang === 'ur'
                          ? 'سیٹنگز'
                          : 'Open Settings'
                        : lang === 'ur'
                          ? 'اجازت دیں'
                          : 'Allow'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUB-CATEGORY: OFFLINE PACKS & APP INSTALL */}
      {activeCategory === 'offline' && (
        <div className="space-y-4">
          <section className="noor-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-bold text-foreground">
                {lang === 'ur' ? 'النور ایپ انسٹال کریں' : 'Install Al-Noor App (PWA)'}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {lang === 'ur'
                  ? 'اپنے موبائل یا کمپیوٹر کی ہوم اسکرین پر انسٹال کر کے مکمل آف لائن استعمال کریں۔'
                  : 'Add Al-Noor to your home screen for native full-screen launch and offline access.'}
              </p>
            </div>
            <PWAInstallButton />
          </section>

          <DownloadManagerPanel />
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. 404 Not Found (*)
// ---------------------------------------------------------------------------
export function NotFoundPage() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl border border-primary/30 bg-primary/10 text-primary">
        <i className="ri-compass-3-line text-2xl" />
      </span>
      <p className="font-display mt-4 text-5xl font-bold text-foreground/20">404</p>
      <h1 className="mt-2 text-lg font-bold text-foreground">This page could not be found</h1>
      <p className="mt-1 font-mono text-xs text-muted-foreground">{location.pathname}</p>
      <Link to="/" className="noor-btn-primary mt-5 !text-xs">
        <i className="ri-home-5-line" /> Back to Home
      </Link>
    </div>
  );
}
