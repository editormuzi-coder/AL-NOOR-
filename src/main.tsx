import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import { isNativeOrFileShell } from './lib/runtime';

const canRegisterServiceWorker =
  typeof window !== 'undefined' &&
  (window.location.protocol === 'http:' || window.location.protocol === 'https:') &&
  !isNativeOrFileShell();

if (canRegisterServiceWorker && 'serviceWorker' in navigator) {
  if ('caches' in window) {
    void caches.delete('alnoor-hadith-data-v1').catch(() => {});
  }
  registerSW({
    immediate: true,
    onRegisterError() {
      // Service worker registration skipped if blocked in restricted context
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
