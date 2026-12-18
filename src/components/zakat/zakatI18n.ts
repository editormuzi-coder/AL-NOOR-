import { useCallback, useEffect, useState } from 'react';
import type { Lang } from '@/src/data/coreMeta';
import { getIslamicDate, type HijriCalendarMethod } from '@/src/lib/prayerMath';

export interface TrilingualText {
  en: string;
  ur: string;
  roman: string;
}

export function zt(lang: Lang, text: TrilingualText): string {
  if (lang === 'ur') return text.ur;
  if (lang === 'roman') return text.roman;
  return text.en;
}

export function convertGregorianKeyToHijriDisplay(
  dateKey: string,
  method: HijriCalendarMethod,
  adjustmentDays: number,
  lang: Lang
): { hijriFormatted: string; gregorianFormatted: string } {
  const safeKey = /^\d{4}-\d{2}-\d{2}$/.test(dateKey) ? dateKey : '';
  const dateObj = safeKey ? new Date(`${safeKey}T12:00:00`) : new Date();
  const validDate = Number.isFinite(dateObj.getTime()) ? dateObj : new Date();

  const hijri = getIslamicDate(validDate, '18:00', method, {
    adjustmentDays,
    locale: lang === 'ur' ? 'ur' : 'en',
  });

  let gregorianFormatted = safeKey;
  try {
    gregorianFormatted = new Intl.DateTimeFormat(lang === 'ur' ? 'ur-PK' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(validDate);
  } catch {
    gregorianFormatted = validDate.toDateString();
  }

  return {
    hijriFormatted: hijri.formatted,
    gregorianFormatted,
  };
}

export function useZakatSpeech(lang: Lang) {
  const [speaking, setSpeaking] = useState(false);

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore speech cleanup errors
      }
    }
    setSpeaking(false);
  }, []);

  useEffect(() => () => stop(), [stop]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported) return;
      const clean = text.trim();
      if (!clean) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = lang === 'ur' ? 'ur-PK' : 'en-PK';
        utter.rate = 0.94;
        utter.onstart = () => setSpeaking(true);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
      } catch {
        setSpeaking(false);
      }
    },
    [isSupported, lang]
  );

  return { isSupported, speaking, speak, stop };
}
