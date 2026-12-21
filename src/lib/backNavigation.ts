import { useEffect, useRef } from 'react';
import { App as CapApp } from '@capacitor/app';
import { isNativeOrFileShell } from './runtime';

interface BackHandlerEntry {
  id: string;
  onBack: () => void;
}

const backStack: BackHandlerEntry[] = [];
let nextOverlaySeq = 1;

export function normalizePathname(pathname: string): string {
  const raw = pathname.split('?')[0]?.split('#')[0] ?? '/';
  if (!raw || raw === '/') return '/';
  return raw.endsWith('/') ? raw.slice(0, -1) || '/' : raw;
}

export function getCanonicalParentRoute(pathname: string): string | null {
  const path = normalizePathname(pathname);
  if (path === '/') return null;

  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) return null;

  if (parts[0] === 'library') {
    if (parts.length === 1) return '/';
    if (parts[1] === 'quran') {
      return parts.length >= 3 ? '/library/quran' : '/library';
    }
    if (parts[1] === 'hadith') {
      if (parts.length >= 4) return `/library/hadith/${parts[2]}`;
      if (parts.length === 3) return '/library/hadith';
      return '/library';
    }
    if (parts[1] === 'seerah') {
      return parts.length >= 3 ? '/library/seerah' : '/library';
    }
    if (parts[1] === 'fiqh') {
      if (parts.length >= 4) return `/library/fiqh/${parts[2]}`;
      if (parts.length === 3) return '/library/fiqh';
      return '/library';
    }
    if (parts[1] === 'duas' || parts[1] === 'asma-ul-husna') {
      return '/library';
    }
    return parts.length > 2 ? `/${parts.slice(0, -1).join('/')}` : '/library';
  }

  if (parts[0] === 'tools') {
    return parts.length >= 2 ? '/tools' : '/';
  }

  if (parts[0] === 'features') {
    return parts.length >= 2 ? '/features' : '/';
  }

  if (parts[0] === 'agent' || parts[0] === 'settings') {
    return '/';
  }

  if (parts.length <= 1) {
    return '/';
  }
  return `/${parts.slice(0, -1).join('/')}`;
}

export function getFallbackParentRoute(pathname: string): string | null {
  return getCanonicalParentRoute(pathname);
}

export function resolveUniversalBackTarget(pathname: string, explicitBackTo?: string): string {
  const current = normalizePathname(pathname);
  if (explicitBackTo) {
    const normalizedTarget = normalizePathname(explicitBackTo);
    if (normalizedTarget !== current) {
      return explicitBackTo;
    }
  }
  return getCanonicalParentRoute(current) ?? '/';
}

export function tryConsumeTopBackHandler(): boolean {
  const top = backStack[backStack.length - 1];
  if (!top) return false;
  backStack.splice(backStack.length - 1, 1);
  top.onBack();
  return true;
}

export function getActiveBackHandlerCount(): number {
  return backStack.length;
}

export function resetBackNavigationForTests(): void {
  backStack.length = 0;
}

export function registerBackHandler(id: string, onBack: () => void): () => void {
  const entry: BackHandlerEntry = { id, onBack };
  backStack.push(entry);

  return () => {
    const idx = backStack.findIndex((item) => item.id === id);
    if (idx !== -1) {
      backStack.splice(idx, 1);
    }
  };
}

export function useBackHandler(active: boolean, onBack: () => void): void {
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    if (!active) return;
    const id = `overlay-${nextOverlaySeq++}`;
    return registerBackHandler(id, () => onBackRef.current());
  }, [active]);
}

export function exitApplicationSafely(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (
    window as unknown as { Capacitor?: { isPluginAvailable?: (n: string) => boolean } }
  ).Capacitor;
  const hasCapApp =
    isNativeOrFileShell() &&
    (typeof cap?.isPluginAvailable === 'function' ? cap.isPluginAvailable('App') : true);

  if (hasCapApp) {
    try {
      void CapApp.exitApp();
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    window.close();
  } catch {
    // Ignore restricted close in browser tabs
  }
  return false;
}

export interface NavHistoryEntry {
  key: string;
  fullPath: string;
  pathname: string;
  scrollY: number;
}

const navHistoryStack: NavHistoryEntry[] = [];
const scrollByPath = new Map<string, number>();
const subViewScrollMap = new Map<string, number>();
let pendingRestore: { targetPath: string; scrollY: number; createdAt: number } | null = null;
let settingsReturnEntry: { fullPath: string; pathname: string; scrollY: number } | null = null;
const MAX_HISTORY_ENTRIES = 80;

export function getCurrentScrollY(): number {
  if (typeof window === 'undefined') return 0;
  return Math.max(
    0,
    Math.round(
      window.scrollY ||
        window.pageYOffset ||
        document.documentElement?.scrollTop ||
        document.body?.scrollTop ||
        0
    )
  );
}

export function saveScrollPosition(key: string, fullPath: string, y?: number): void {
  const scrollY = typeof y === 'number' ? Math.max(0, Math.round(y)) : getCurrentScrollY();
  const normalizedFull = fullPath || '/';
  scrollByPath.set(normalizedFull, scrollY);
  const pathOnly = normalizePathname(normalizedFull);
  scrollByPath.set(pathOnly, scrollY);

  for (let i = navHistoryStack.length - 1; i >= 0; i--) {
    const entry = navHistoryStack[i];
    if (entry.key === key) {
      entry.scrollY = scrollY;
      break;
    }
  }
}

export function getSavedScrollPosition(fullPath: string): number {
  if (scrollByPath.has(fullPath)) return scrollByPath.get(fullPath) ?? 0;
  const pathOnly = normalizePathname(fullPath);
  return scrollByPath.get(pathOnly) ?? 0;
}

export function recordNavVisit(
  key: string,
  pathname: string,
  search: string,
  navType: 'PUSH' | 'POP' | 'REPLACE',
  prevScrollY?: number
): { isBackRestore: boolean; restoreScrollY: number | null } {
  const fullPath = `${pathname}${search || ''}` || '/';
  const normPath = normalizePathname(pathname);

  // Snapshot scroll for the outgoing top entry if provided
  if (navHistoryStack.length > 0 && typeof prevScrollY === 'number') {
    const outgoing = navHistoryStack[navHistoryStack.length - 1];
    if (outgoing.fullPath !== fullPath || outgoing.key !== key) {
      outgoing.scrollY = Math.max(0, Math.round(prevScrollY));
      scrollByPath.set(outgoing.fullPath, outgoing.scrollY);
      scrollByPath.set(outgoing.pathname, outgoing.scrollY);
    }
  }

  // Remember exact screen from which Settings was entered
  if (normPath === '/settings' && navHistoryStack.length > 0) {
    const fromEntry = navHistoryStack[navHistoryStack.length - 1];
    if (fromEntry.pathname !== '/settings') {
      settingsReturnEntry = {
        fullPath: fromEntry.fullPath,
        pathname: fromEntry.pathname,
        scrollY: fromEntry.scrollY,
      };
    }
  }

  let isBackRestore = false;
  let restoreScrollY: number | null = null;

  // Check if an explicit back/close action queued a scroll target
  if (
    pendingRestore &&
    Date.now() - pendingRestore.createdAt < 5000 &&
    (normalizePathname(pendingRestore.targetPath) === normPath ||
      pendingRestore.targetPath === fullPath)
  ) {
    isBackRestore = true;
    restoreScrollY = pendingRestore.scrollY;
    pendingRestore = null;
  }

  if (navType === 'POP') {
    // Find matching entry in stack (by key first, then path)
    let matchIdx = -1;
    for (let i = navHistoryStack.length - 1; i >= 0; i--) {
      if (navHistoryStack[i].key === key) {
        matchIdx = i;
        break;
      }
    }
    if (matchIdx === -1) {
      for (let i = navHistoryStack.length - 1; i >= 0; i--) {
        if (navHistoryStack[i].pathname === normPath) {
          matchIdx = i;
          break;
        }
      }
    }
    if (matchIdx !== -1) {
      const matched = navHistoryStack[matchIdx];
      if (!isBackRestore) {
        isBackRestore = true;
        restoreScrollY = matched.scrollY;
      }
      navHistoryStack.splice(matchIdx + 1);
      matched.key = key;
      matched.fullPath = fullPath;
      return { isBackRestore, restoreScrollY };
    }
    if (!isBackRestore) {
      const saved = getSavedScrollPosition(fullPath);
      if (saved > 0) {
        isBackRestore = true;
        restoreScrollY = saved;
      }
    }
  }

  if (navType === 'REPLACE') {
    if (navHistoryStack.length > 0) {
      const existing = navHistoryStack[navHistoryStack.length - 1];
      if (existing.pathname === normPath) {
        existing.key = key;
        existing.fullPath = fullPath;
        if (!isBackRestore) {
          return { isBackRestore: false, restoreScrollY: null };
        }
        return { isBackRestore, restoreScrollY };
      }
      // If replacing onto an earlier entry (fallback back), trim back to it
      const earlierIdx = navHistoryStack.findIndex((e) => e.pathname === normPath);
      if (earlierIdx !== -1 && isBackRestore) {
        navHistoryStack.splice(earlierIdx + 1);
        navHistoryStack[earlierIdx].key = key;
        navHistoryStack[earlierIdx].fullPath = fullPath;
        return { isBackRestore, restoreScrollY };
      }
      navHistoryStack[navHistoryStack.length - 1] = {
        key,
        fullPath,
        pathname: normPath,
        scrollY: isBackRestore && restoreScrollY !== null ? restoreScrollY : 0,
      };
      return { isBackRestore, restoreScrollY };
    }
  }

  // PUSH (or initial entry)
  const top = navHistoryStack[navHistoryStack.length - 1];
  if (top && top.key === key && top.fullPath === fullPath) {
    return { isBackRestore, restoreScrollY };
  }
  navHistoryStack.push({
    key,
    fullPath,
    pathname: normPath,
    scrollY: isBackRestore && restoreScrollY !== null ? restoreScrollY : 0,
  });
  if (navHistoryStack.length > MAX_HISTORY_ENTRIES) {
    navHistoryStack.splice(0, navHistoryStack.length - MAX_HISTORY_ENTRIES);
  }
  return { isBackRestore, restoreScrollY };
}

export function getPreviousHistoryEntry(currentPathname: string): NavHistoryEntry | null {
  const norm = normalizePathname(currentPathname);
  for (let i = navHistoryStack.length - 2; i >= 0; i--) {
    if (navHistoryStack[i].pathname !== norm) {
      return navHistoryStack[i];
    }
  }
  return null;
}

export function getSettingsReturnTarget(): { fullPath: string; scrollY: number } {
  if (settingsReturnEntry && settingsReturnEntry.pathname !== '/settings') {
    return {
      fullPath: settingsReturnEntry.fullPath,
      scrollY: settingsReturnEntry.scrollY,
    };
  }
  const prev = getPreviousHistoryEntry('/settings');
  if (prev) {
    return { fullPath: prev.fullPath, scrollY: prev.scrollY };
  }
  return { fullPath: '/', scrollY: getSavedScrollPosition('/') };
}

export function queueBackScrollRestore(targetPath: string, scrollY: number): void {
  pendingRestore = {
    targetPath,
    scrollY: Math.max(0, Math.round(scrollY)),
    createdAt: Date.now(),
  };
}

export function performSmartBack(
  navigate: (to: string, opts?: { replace?: boolean }) => void,
  currentPathname: string,
  explicitBackTo?: string
): void {
  const norm = normalizePathname(currentPathname);

  // When inside Settings, return directly to where Settings was opened from
  if (norm === '/settings') {
    const ret = getSettingsReturnTarget();
    queueBackScrollRestore(ret.fullPath, ret.scrollY);
    settingsReturnEntry = null;
    navigate(ret.fullPath, { replace: true });
    return;
  }

  // Prefer the actual previous screen in our stack if it differs from current
  const prev = getPreviousHistoryEntry(norm);
  if (prev && (!explicitBackTo || normalizePathname(explicitBackTo) === prev.pathname)) {
    queueBackScrollRestore(prev.fullPath, prev.scrollY);
    navigate(prev.fullPath, { replace: true });
    return;
  }

  // Otherwise honor explicit parent or canonical parent, restoring its last saved scroll position
  const target = resolveUniversalBackTarget(norm, explicitBackTo);
  const savedY = getSavedScrollPosition(target);
  queueBackScrollRestore(target, savedY);
  navigate(target, { replace: true });
}

export function saveSubViewScroll(viewKey: string, y?: number): void {
  const scrollY = typeof y === 'number' ? Math.max(0, Math.round(y)) : getCurrentScrollY();
  subViewScrollMap.set(viewKey, scrollY);
}

export function restoreSubViewScroll(viewKey: string): void {
  if (typeof window === 'undefined') return;
  const targetY = subViewScrollMap.get(viewKey) ?? 0;
  scheduleScrollRestore(targetY);
}

export function scheduleScrollRestore(targetY: number): () => void {
  if (typeof window === 'undefined') return () => {};
  const clampedTarget = Math.max(0, Math.round(targetY));
  let cancelled = false;
  let userInteracted = false;
  const timers: number[] = [];

  const markInteracted = () => {
    userInteracted = true;
  };

  const apply = () => {
    if (cancelled || userInteracted) return;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const nextY = clampedTarget <= maxY ? clampedTarget : maxY;
    window.scrollTo({ top: nextY, left: 0, behavior: 'instant' });
  };

  window.addEventListener('wheel', markInteracted, { passive: true, once: true });
  window.addEventListener('touchstart', markInteracted, { passive: true, once: true });
  window.addEventListener('pointerdown', markInteracted, { passive: true, once: true });

  // Apply immediately and retry briefly as async lists / fonts finish layout
  const rafId = window.requestAnimationFrame(() => {
    apply();
    for (const delay of [60, 160, 320, 520]) {
      timers.push(
        window.setTimeout(() => {
          if (cancelled || userInteracted) return;
          const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          if (Math.abs(window.scrollY - clampedTarget) > 3 && (maxY >= clampedTarget || delay <= 320)) {
            apply();
          }
        }, delay)
      );
    }
  });

  const cleanup = () => {
    if (cancelled) return;
    cancelled = true;
    window.cancelAnimationFrame(rafId);
    timers.forEach((id) => window.clearTimeout(id));
    window.removeEventListener('wheel', markInteracted);
    window.removeEventListener('touchstart', markInteracted);
    window.removeEventListener('pointerdown', markInteracted);
  };

  // Auto-detach listeners shortly after final verification pass
  timers.push(window.setTimeout(cleanup, 650));
  return cleanup;
}

export interface NativeBackHostOptions {
  getPathname: () => string;
  onNavigateTo: (to: string, opts?: { replace?: boolean }) => void;
  onRequestExitConfirm: () => void;
}

export function setupCapacitorBackButtonHost(options: NativeBackHostOptions): () => void {
  if (typeof window === 'undefined') return () => {};

  let removed = false;
  let handlePromise: Promise<{ remove: () => Promise<void> }> | null = null;

  const cap = (
    window as unknown as { Capacitor?: { isPluginAvailable?: (n: string) => boolean } }
  ).Capacitor;
  const isCapAvailable =
    isNativeOrFileShell() &&
    (typeof cap?.isPluginAvailable === 'function'
      ? cap.isPluginAvailable('App')
      : isNativeOrFileShell());

  const handleUniversalBackAction = () => {
    if (tryConsumeTopBackHandler()) {
      return;
    }

    const pathname = normalizePathname(options.getPathname());
    if (pathname === '/') {
      options.onRequestExitConfirm();
      return;
    }

    performSmartBack(options.onNavigateTo, pathname);
  };

  if (isCapAvailable) {
    try {
      handlePromise = CapApp.addListener('backButton', () => {
        handleUniversalBackAction();
      });
    } catch {
      handlePromise = null;
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && backStack.length > 0) {
      e.preventDefault();
      tryConsumeTopBackHandler();
    }
  };
  window.addEventListener('keydown', handleKeyDown);

  return () => {
    if (removed) return;
    removed = true;
    window.removeEventListener('keydown', handleKeyDown);
    void handlePromise?.then((h) => h.remove()).catch(() => {});
  };
}


