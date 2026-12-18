import type { HadithCollection, HadithItem } from './coreMeta';
import hadithData from './json/hadith.json';

export const HADITH_ITEMS = hadithData.items as HadithItem[];
export const HADITH_COLLECTIONS = hadithData.collections as HadithCollection[];
