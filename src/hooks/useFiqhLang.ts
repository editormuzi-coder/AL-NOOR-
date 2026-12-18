import { useApp } from '@/src/context/AppContext';
import type { BilingualText, FiqhLang } from '@/src/types/fiqh';

export function useFiqhLang() {
  const { lang: appLang, setSetting } = useApp();
  const fiqhLang: FiqhLang = appLang === 'ur' ? 'ur' : 'en';
  const isUr = fiqhLang === 'ur';

  const pick = (text: BilingualText) => (isUr ? text.ur : text.en);

  return {
    fiqhLang,
    setFiqhLang: (next: FiqhLang) => setSetting('lang', next),
    isUr,
    pick,
  };
}
