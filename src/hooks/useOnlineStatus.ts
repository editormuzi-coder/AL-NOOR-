import { useEffect, useState } from 'react';

export function useOnlineStatus() {
  const [online, setOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );
  const [justRestored, setJustRestored] = useState(false);

  useEffect(() => {
    let timer = 0;
    const onOnline = () => {
      setOnline(true);
      setJustRestored(true);
      timer = window.setTimeout(() => setJustRestored(false), 2600);
    };
    const onOffline = () => {
      setOnline(false);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return { online, justRestored };
}
