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

    const parentRoute = resolveUniversalBackTarget(pathname);
    options.onNavigateTo(parentRoute, { replace: true });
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

