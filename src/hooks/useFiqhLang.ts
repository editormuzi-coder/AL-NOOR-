import { useStoredState } from '@/src/lib/storage';
import type { BilingualText, FiqhLang } from '@/src/types/fiqh';

export function useFiqhLang() {
  const [storedFiqhLang, setStoredFiqhLang] = useStoredState<FiqhLang>(
    'alnoor:fiqh-lang-v1',
    'en'
  );
  const fiqhLang: FiqhLang = storedFiqhLang === 'ur' ? 'ur' : 'en';
  const isUr = fiqhLang === 'ur';

  const pick = (text: BilingualText) => (isUr ? text.ur : text.en);

  return {
    fiqhLang,
    setFiqhLang: (next: FiqhLang) => setStoredFiqhLang(next === 'ur' ? 'ur' : 'en'),
    isUr,
    pick,
  };
}
