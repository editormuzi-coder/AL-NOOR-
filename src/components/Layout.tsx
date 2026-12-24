import React, { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { useApp, useToastMessage } from '@/src/context/AppContext';
import { useOnlineStatus } from '@/src/hooks/useOnlineStatus';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';
import {
  formatHHMMDisplay,
  retryBlockedAdhanAudio,
  subscribeAdhanPlayback,
  type AdhanPlaybackSnapshot,
} from '@/src/lib/prayerAlarms';
import {
  exitApplicationSafely,
  getCurrentScrollY,
  normalizePathname,
  performSmartBack,
  recordNavVisit,
  saveScrollPosition,
  scheduleScrollRestore,
  setupCapacitorBackButtonHost,
  useBackHandler,
} from '@/src/lib/backNavigation';
import { prefetchRoute } from '@/src/lib/routePrefetch';

const BOTTOM_NAV_ITEMS = [
  { to: '/', key: 'navHome', icon: 'ri-home-5-line', activeIcon: 'ri-home-5-fill' },
  { to: '/library', key: 'navBooks', icon: 'ri-book-open-line', activeIcon: 'ri-book-open-fill' },
  { to: '/tools', key: 'navTools', icon: 'ri-compass-3-line', activeIcon: 'ri-compass-3-fill' },
  { to: '/agent', key: 'navAgent', icon: 'ri-chat-smile-3-line', activeIcon: 'ri-chat-smile-3-fill' },
  { to: '/features', key: 'navFeatures', icon: 'ri-apps-2-line', activeIcon: 'ri-apps-2-fill' },
];

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { canInstall, isStandalone, isInstalled, isIOS, install } = usePWAInstall();
  const { lang, showToast } = useApp();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useBackHandler(showIOSGuide, () => setShowIOSGuide(false));

  if (isStandalone || isInstalled) return null;

  if (canInstall) {
    return (
      <button
        type="button"
        onClick={async () => {
          const accepted = await install();
          if (accepted) {
            showToast(lang === 'ur' ? 'ایپ انسٹال ہو رہی ہے' : 'Installing Al-Noor app');
          }
        }}
        className={
          compact
            ? 'flex h-9 cursor-pointer items-center gap-1.5 rounded-btn border border-accent/40 bg-accent/15 px-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent/25'
            : 'noor-btn-primary !py-2 !text-xs'
        }
        aria-label={lang === 'ur' ? 'ایپ انسٹال کریں' : 'Install App'}
        title={lang === 'ur' ? 'ایپ انسٹال کریں' : 'Install Al-Noor App'}
      >
        <i className="ri-install-line text-sm" />
        <span className={compact ? 'hidden sm:inline' : ''}>
          {lang === 'ur' ? 'انسٹال کریں' : 'Install App'}
        </span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowIOSGuide((v) => !v)}
          className={
            compact
              ? 'flex h-9 cursor-pointer items-center gap-1.5 rounded-btn border border-accent/40 bg-accent/15 px-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent/25'
              : 'noor-btn-ghost !py-2 !text-xs'
          }
        >
          <i className="ri-share-box-line text-sm" />
          <span className={compact ? 'hidden sm:inline' : ''}>
            {lang === 'ur' ? 'ہوم اسکرین پر شامل کریں' : 'Add to Home'}
          </span>
        </button>
        {showIOSGuide && (
          <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 max-w-[calc(100vw-1.5rem)] animate-pop rounded-card border border-border bg-card p-3 text-xs text-foreground shadow-lift rtl:left-0 rtl:right-auto">
            <p className="font-semibold text-primary">
              {lang === 'ur' ? 'آئی فون پر انسٹال طریقہ' : 'Install on iOS Safari'}
            </p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              {lang === 'ur'
                ? 'Safari میں Share آئیکن دبائیں اور "Add to Home Screen" منتخب کریں۔'
                : 'Tap the Share button in Safari, then choose "Add to Home Screen".'}
            </p>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export const Header = memo(function Header() {
  const { t } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const onSettings = pathname === '/settings';

  return (
    <header className="sticky top-0 z-40 w-full border-b pt-[env(safe-area-inset-top)] noor-nav-glass">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-2 px-3 py-1.5 sm:px-4 md:min-h-[72px] md:px-6">
        <Link to="/" className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary/15 ring-1 ring-primary/40 sm:h-10 sm:w-10">
            <i className="ri-moon-clear-line relative text-lg text-primary sm:text-xl" />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] text-accent-foreground ring-2 ring-background">
              <i className="ri-book-open-line" />
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-sm font-bold leading-tight tracking-tight text-[rgb(var(--n-nav-fg,var(--n-fg)))] sm:text-base md:text-lg">
              {t('appName')}
              <span className="mx-1 hidden text-primary min-[380px]:inline">·</span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] text-[rgb(var(--n-nav-muted-fg,var(--n-muted-fg)))] min-[380px]:inline sm:tracking-[0.16em] md:text-xs">
                {t('appTagline')}
              </span>
            </span>
            <span className="hidden truncate text-[11px] text-[rgb(var(--n-nav-muted-fg,var(--n-muted-fg)))] sm:block">
              النور — دا اسلامک ایکو سسٹم
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onPointerEnter={() => prefetchRoute('/settings')}
            onTouchStart={() => prefetchRoute('/settings')}
            onFocus={() => prefetchRoute('/settings')}
            onClick={() => {
              if (!onSettings) navigate('/settings');
            }}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-btn border transition-colors ${
              onSettings
                ? 'noor-btn-selected'
                : 'border-[rgb(var(--n-nav-border,var(--n-border)))] bg-[rgb(var(--n-nav-btn,var(--n-surface))/0.72)] text-[rgb(var(--n-nav-fg,var(--n-fg)))] hover:bg-muted/80'
            }`}
            aria-label={t('settingsTitle')}
            title={t('settingsTitle')}
          >
            <i className={onSettings ? 'ri-settings-3-fill text-base' : 'ri-settings-3-line text-base'} />
          </button>
        </div>
      </div>
    </header>
  );
});

export const BottomNav = memo(function BottomNav() {
  const { t } = useApp();
  const { pathname } = useLocation();
  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-2.5 pb-[max(10px,env(safe-area-inset-bottom))] sm:px-3"
    >
      <div className="w-full max-w-md rounded-[26px] border border-[rgb(var(--n-nav-border,var(--n-border))/0.8)] bg-[rgb(var(--n-nav,var(--n-card))/0.97)] p-1 shadow-lift sm:p-1.5 md:max-w-lg">
        <ul className="flex items-center justify-between gap-0.5">
          {BOTTOM_NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <li key={item.to} className="min-w-0 flex-1">
                <NavLink
                  to={item.to}
                  replace={normalizePathname(pathname) === item.to}
                  onPointerEnter={() => prefetchRoute(item.to)}
                  onTouchStart={() => prefetchRoute(item.to)}
                  onFocus={() => prefetchRoute(item.to)}
                  onClick={() => {
                    if (normalizePathname(pathname) === item.to) {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="group relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[20px] px-0.5 py-1.5 transition-transform duration-75 active:scale-[0.95] sm:px-1 sm:py-2"
                >
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-2xl transition-colors duration-100 ${
                      active
                        ? 'bg-[rgb(var(--n-selected,var(--n-primary)))] text-[rgb(var(--n-selected-fg,var(--n-primary-fg)))] shadow-soft'
                        : 'text-[rgb(var(--n-nav-muted-fg,var(--n-muted-fg)))] group-hover:bg-muted/60 group-hover:text-[rgb(var(--n-nav-fg,var(--n-fg)))]'
                    }`}
                  >
                    <i className={`${active ? item.activeIcon : item.icon} text-lg`} />
                  </span>
                  <span
                    className={`w-full truncate text-center text-[10px] font-semibold leading-none transition-colors duration-100 ${
                      active
                        ? 'text-[rgb(var(--n-nav-active-fg,var(--n-primary)))]'
                        : 'text-[rgb(var(--n-nav-muted-fg,var(--n-muted-fg)))]'
                    }`}
                  >
                    {t(item.key)}
                  </span>
                  {active && (
                    <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-[rgb(var(--n-nav-active-fg,var(--n-primary)))]" />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
});

export function OfflineBanner() {
  const { t } = useApp();
  const { online, justRestored } = useOnlineStatus();

  if (online && !justRestored) return null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-2 md:px-6">
      <div
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-semibold ${
          online
            ? 'border-emerald-400/50 bg-emerald-400/10 text-foreground'
            : 'border-amber-400/50 bg-amber-400/10 text-foreground'
        }`}
      >
        <i className={online ? 'ri-wifi-line text-emerald-500' : 'ri-wifi-off-line text-amber-500'} />
        <span className="min-w-0 flex-1 truncate">{t(online ? 'online' : 'offlineNotice')}</span>
        <span className="hidden shrink-0 rounded-full bg-card/70 px-2 py-0.5 text-[9px] uppercase tracking-wide text-muted-foreground sm:block">
          {t('offlineReady')}
        </span>
      </div>
    </div>
  );
}

const routeTrail: string[] = [];

const ToastBanner = memo(function ToastBanner() {
  const toast = useToastMessage();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(4.5rem+env(safe-area-inset-top))] z-[60] flex justify-center px-3 sm:px-4">
      <div className="animate-pop max-w-full rounded-2xl border border-primary/40 bg-card/95 px-4 py-2 text-center text-xs font-semibold text-foreground shadow-lift sm:rounded-full">
        {toast}
      </div>
    </div>
  );
});

export function AppShell() {
  const { pathname, search, key: locationKey } = useLocation();
  const navType = useNavigationType();
  const navigate = useNavigate();
  const { showToast, dir, lang, activeAlarm, dismissActiveAlarm } = useApp();
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [adhanPlayback, setAdhanPlayback] = useState<AdhanPlaybackSnapshot>({
    state: 'idle',
    mode: 'alarm',
  });
  const pathnameRef = useRef(pathname);
  const fullPathRef = useRef(`${pathname}${search}`);
  const locationKeyRef = useRef(locationKey);
  const lastScrollYRef = useRef(0);
  const restoreCleanupRef = useRef<(() => void) | null>(null);
  const prevRenderedKeyRef = useRef<string | null>(null);

  pathnameRef.current = pathname;
  fullPathRef.current = `${pathname}${search}`;
  locationKeyRef.current = locationKey;

  useEffect(() => subscribeAdhanPlayback(setAdhanPlayback), []);

  useBackHandler(Boolean(activeAlarm), dismissActiveAlarm);
  useBackHandler(exitConfirmOpen && !activeAlarm, () => setExitConfirmOpen(false));

  // Take over scroll restoration globally so web & Android WebView never fight our stack
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    } catch {
      // ignore restricted history APIs
    }

    let rafPending = false;
    const recordScroll = () => {
      const y = getCurrentScrollY();
      lastScrollYRef.current = y;
      saveScrollPosition(locationKeyRef.current, fullPathRef.current, y);
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        recordScroll();
      });
    };

    // Capture exact scrollY synchronously before any link/button triggers navigation
    const onCapturePointer = () => {
      recordScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onCapturePointer, { capture: true, passive: true });
    window.addEventListener('click', onCapturePointer, { capture: true, passive: true });
    window.addEventListener('pagehide', recordScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onCapturePointer, true);
      window.removeEventListener('click', onCapturePointer, true);
      window.removeEventListener('pagehide', recordScroll);
    };
  }, []);

  // Application-wide history tracking & exact scroll restoration on route transitions
  useLayoutEffect(() => {
    restoreCleanupRef.current?.();
    restoreCleanupRef.current = null;

    const fullPath = `${pathname}${search}`;
    const isSameKey = prevRenderedKeyRef.current === `${locationKey}:${fullPath}`;
    const outgoingScrollY = lastScrollYRef.current;

    const { isBackRestore, restoreScrollY } = recordNavVisit(
      locationKey,
      pathname,
      search,
      navType,
      isSameKey ? undefined : outgoingScrollY
    );
    prevRenderedKeyRef.current = `${locationKey}:${fullPath}`;

    const normalized = normalizePathname(pathname);
    if (routeTrail[routeTrail.length - 1] !== normalized) {
      routeTrail.push(normalized);
      if (routeTrail.length > 30) routeTrail.shift();
    }
    if (normalized !== '/') {
      setExitConfirmOpen(false);
    }

    // Honor explicit deep-link resume scroll (?resume=1 or ?scroll=...) handled by reader pages
    const params = new URLSearchParams(search);
    const hasExplicitDeepLinkScroll =
      params.get('resume') === '1' || Number(params.get('scroll') || 0) > 0;

    if (isBackRestore && restoreScrollY !== null && !hasExplicitDeepLinkScroll) {
      lastScrollYRef.current = restoreScrollY;
      restoreCleanupRef.current = scheduleScrollRestore(restoreScrollY);
    } else if (!hasExplicitDeepLinkScroll) {
      lastScrollYRef.current = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    return () => {
      restoreCleanupRef.current?.();
      restoreCleanupRef.current = null;
    };
  }, [pathname, search, locationKey, navType]);

  useEffect(() => {
    return setupCapacitorBackButtonHost({
      getPathname: () => pathnameRef.current,
      onNavigateTo: (to, opts) => {
        if (normalizePathname(to) === normalizePathname(pathnameRef.current)) return;
        navigate(to, opts);
      },
      onRequestExitConfirm: () => setExitConfirmOpen(true),
    });
  }, [navigate]);

  useEffect(() => {
    if (!activeAlarm && !exitConfirmOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeAlarm, exitConfirmOpen]);

  const handleConfirmExit = () => {
    setExitConfirmOpen(false);
    const closedNative = exitApplicationSafely();
    if (!closedNative) {
      showToast(
        lang === 'ur'
          ? 'آپ براؤزر ٹیب محفوظ طریقے سے بند کر سکتے ہیں'
          : 'You can safely close this tab to exit Al Noor'
      );
    }
  };

  const isAgentRoute = pathname === '/agent';
  const [agentViewport, setAgentViewport] = useState<{
    height: number | null;
    keyboardOpen: boolean;
  }>({ height: null, keyboardOpen: false });

  useEffect(() => {
    if (!isAgentRoute || typeof window === 'undefined') {
      setAgentViewport({ height: null, keyboardOpen: false });
      return;
    }

    let baselineHeight = Math.max(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);

    const updateViewport = () => {
      const vv = window.visualViewport;
      const currentH = vv ? Math.round(vv.height) : window.innerHeight;
      if (currentH > baselineHeight) {
        baselineHeight = currentH;
      }
      const focusedEl = document.activeElement;
      const inputFocused =
        focusedEl instanceof HTMLElement &&
        (focusedEl.tagName === 'TEXTAREA' || focusedEl.tagName === 'INPUT');
      const shrunk = baselineHeight - currentH > 120;
      const keyboardOpen = shrunk || (inputFocused && window.innerWidth < 900 && baselineHeight - currentH > 60);
      setAgentViewport({
        height: currentH > 220 ? currentH : null,
        keyboardOpen,
      });
    };

    updateViewport();
    const vv = window.visualViewport;
    vv?.addEventListener('resize', updateViewport);
    vv?.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);
    window.addEventListener('focusin', updateViewport);
    window.addEventListener('focusout', updateViewport);

    return () => {
      vv?.removeEventListener('resize', updateViewport);
      vv?.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('focusin', updateViewport);
      window.removeEventListener('focusout', updateViewport);
    };
  }, [isAgentRoute]);

  const agentMainPad = agentViewport.keyboardOpen
    ? 'pb-2 sm:pb-3'
    : 'pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pb-[calc(6.5rem+env(safe-area-inset-bottom))]';

  return (
    <div
      dir={dir}
      style={
        isAgentRoute && agentViewport.height
          ? { height: `${agentViewport.height}px` }
          : undefined
      }
      className={
        isAgentRoute
          ? 'flex h-[100dvh] w-full max-w-full flex-col overflow-hidden'
          : 'flex min-h-screen w-full max-w-full flex-col overflow-x-clip'
      }
    >
      <Header />
      <OfflineBanner />
      <main
        className={
          isAgentRoute
            ? `mx-auto flex w-full min-w-0 flex-1 min-h-0 max-w-6xl flex-col px-2 pt-1.5 sm:px-4 sm:pt-3 md:px-6 md:pt-4 ${agentMainPad}`
            : 'mx-auto w-full min-w-0 max-w-6xl flex-1 px-3 pb-[calc(6.75rem+env(safe-area-inset-bottom))] pt-3.5 sm:px-4 sm:pt-4 md:px-6 md:pb-[calc(8rem+env(safe-area-inset-bottom))] md:pt-6'
        }
      >
        <div key={pathname} className="animate-tab flex min-h-0 flex-1 flex-col">
          <Outlet />
        </div>
      </main>
      {(!isAgentRoute || !agentViewport.keyboardOpen) && <BottomNav />}
      <ToastBanner />
      {exitConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-confirm-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setExitConfirmOpen(false)}
        >
          <div
            className="noor-card w-full max-w-sm animate-pop border-primary/40 p-5 text-center shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/35 bg-primary/12 text-primary">
              <i className="ri-logout-box-r-line text-xl" />
            </span>
            <h2 id="exit-confirm-title" className="noor-title mt-3 text-base font-bold text-foreground">
              {lang === 'ur'
                ? 'کیا آپ واقعی النور بند کرنا چاہتے ہیں؟'
                : 'Are you sure you want to close Al Noor?'}
            </h2>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'آپ کی تمام ترتیبات اور مطالعے کا ریکارڈ محفوظ رہے گا۔'
                : 'Your reading progress and preferences will stay safely saved.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setExitConfirmOpen(false)}
                className="noor-btn-ghost min-w-[110px] flex-1 justify-center border border-border !py-2.5 !text-xs"
              >
                {lang === 'ur' ? 'منسوخ کریں' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleConfirmExit}
                className="noor-btn-primary min-w-[110px] flex-1 justify-center !py-2.5 !text-xs"
              >
                {lang === 'ur' ? 'ایپ بند کریں' : 'Confirm Exit'}
              </button>
            </div>
          </div>
        </div>
      )}
      {activeAlarm && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="jamaat-alarm-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="noor-card max-h-[90dvh] w-full max-w-sm animate-pop overflow-y-auto border-primary/50 p-5 text-center shadow-lift">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
              <i className="ri-alarm-warning-line text-2xl" />
            </span>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              {lang === 'ur' ? 'جماعت کا الارم' : 'Jamaat Alarm'}
            </p>
            <h2 id="jamaat-alarm-title" className="noor-title mt-1 text-2xl font-bold text-foreground">
              {lang === 'ur' ? activeAlarm.prayerLabelUr : activeAlarm.prayerLabel}
            </h2>
            <p className="font-display mt-2 text-3xl font-bold tabular-nums text-foreground" dir="ltr">
              {formatHHMMDisplay(activeAlarm.jamaatTime, lang)}
            </p>
            {activeAlarm.azanTime && (
              <p className="mt-1 text-xs text-muted-foreground">
                {lang === 'ur' ? 'وقتِ اذان' : 'Azan time'}: {activeAlarm.azanTime}
              </p>
            )}
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-primary">
              <i
                className={
                  adhanPlayback.state === 'blocked'
                    ? 'ri-volume-mute-line text-amber-600 dark:text-amber-400'
                    : 'ri-volume-up-line animate-pulse'
                }
              />
              <span>
                {adhanPlayback.state === 'blocked'
                  ? lang === 'ur'
                    ? 'آواز شروع کرنے کے لیے نیچے بٹن دبائیں'
                    : 'Browser paused autoplay — tap Play Adhan'
                  : lang === 'ur'
                    ? 'مکمل اذان جاری ہے'
                    : 'Complete Adhan Playing'}
              </span>
            </div>
            {adhanPlayback.state === 'blocked' && (
              <button
                type="button"
                onClick={retryBlockedAdhanAudio}
                className="noor-btn-ghost mt-3 w-full justify-center border border-primary/40 bg-primary/10 !py-2.5 !text-sm font-semibold text-primary"
              >
                <i className="ri-play-circle-line text-base" />
                {lang === 'ur' ? 'ابھی اذان چلائیں' : 'Play Adhan Now'}
              </button>
            )}
            <button
              type="button"
              onClick={dismissActiveAlarm}
              className="noor-btn-primary mt-3 w-full justify-center !py-2.5 !text-sm"
            >
              <i className="ri-stop-circle-line" />
              {lang === 'ur' ? 'اذان بند کریں' : 'Stop Adhan'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function PageHeader({
  backTo,
  onBack,
  actions,
  backLabel,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  backTo?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
  icon?: string;
  backLabel?: string;
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useApp();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    performSmartBack(navigate, pathname, backTo);
  };

  return (
    <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
      <button
        type="button"
        onClick={handleBack}
        className="group relative z-10 flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface/85 py-1.5 pl-2 pr-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted active:scale-[0.98]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
          <i className="ri-arrow-left-line text-sm rtl:rotate-180" />
        </span>
        {backLabel ?? t('back')}
      </button>
      {actions && <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

const BOOK_COVER_TONES: Record<string, string> = {
  emerald: 'from-primary/85 via-primary/55 to-accent/70',
  gold: 'from-accent/85 via-accent/50 to-primary/60',
  maroon: 'from-accent/70 via-secondary/70 to-primary/55',
  olive: 'from-secondary/80 via-accent/45 to-primary/50',
  copper: 'from-accent/75 via-primary/45 to-secondary/70',
  jade: 'from-accent/75 via-primary/60 to-secondary/65',
  sand: 'from-secondary/70 via-primary/45 to-accent/55',
  rose: 'from-accent/70 via-primary/50 to-secondary/75',
  midnight: 'from-accent/75 via-primary/60 to-secondary/65',
  crimson: 'from-accent/70 via-secondary/70 to-primary/55',
  plum: 'from-accent/70 via-primary/50 to-secondary/75',
  teal: 'from-primary/85 via-primary/55 to-accent/70',
};

export function HadithBookCover({
  title,
  arabic,
  tone = 'emerald',
  compact = false,
}: {
  title: string;
  arabic: string;
  urdu?: string;
  tone?: string;
  compact?: boolean;
}) {
  return (
    <div className="group relative aspect-[3/4] w-full [perspective:900px]">
      <div className="absolute inset-0 translate-y-1.5 rounded-r-xl rounded-l-md bg-black/35 blur-[6px]" />
      <div
        className={`relative flex h-full w-full flex-col overflow-hidden rounded-r-xl rounded-l-md border border-primary/30 bg-gradient-to-br ${
          BOOK_COVER_TONES[tone] ?? BOOK_COVER_TONES.emerald
        } shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[0.6deg]`}
      >
        <div className="absolute inset-y-0 left-0 w-2.5 bg-black/25" />
        <div className="absolute inset-y-0 left-2.5 w-[3px] bg-primary/30" />
        <div className="absolute inset-2 left-4 rounded-lg border border-primary/45" />
        <div className="absolute inset-y-3 left-6 w-px bg-primary/20" />
        <div
          className={`relative flex h-full flex-col items-center justify-between text-center ${
            compact ? 'px-2.5 py-3 pl-5' : 'px-3 py-4 pl-6'
          }`}
        >
          <span
            className={`mt-0.5 flex items-center justify-center rounded-full border border-primary/50 bg-black/20 text-primary ${
              compact ? 'h-6 w-6' : 'h-7 w-7'
            }`}
          >
            <i className="ri-moon-clear-line text-xs" />
          </span>
          <div className="flex min-w-0 w-full flex-1 flex-col items-center justify-center gap-1.5">
            <p
              className={`font-arabic line-clamp-2 w-full py-0.5 leading-[1.85] text-foreground/95 drop-shadow ${
                compact ? 'text-[13px]' : 'text-lg'
              }`}
              dir="rtl"
            >
              {arabic}
            </p>
            <span className="h-px w-8 bg-primary/60" />
            <p
              className={`line-clamp-2 w-full font-semibold leading-tight text-foreground/90 ${
                compact ? 'text-[10px]' : 'text-xs'
              }`}
            >
              {title}
            </p>
          </div>
          <span className="mb-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/75">
            Al-Noor
          </span>
        </div>
      </div>
    </div>
  );
}
