import hadithData from './json/hadith.json';
import duasData from './json/duas.json';
import fiqhData from './json/fiqh.json';
import seerahData from './json/seerah.json';
import learnData from './json/learn.json';
import toolsData from './json/tools.json';
import scholarData from './json/scholar.json';
import type {
  DuaCategory,
  DuaItem,
  DuaSubcategory,
  HadithCollection,
  HadithItem,
} from './coreMeta';

export * from './coreMeta';
export * from './quranMeta';

export const HADITH_ITEMS = hadithData.items as HadithItem[];
export const HADITH_COLLECTIONS = hadithData.collections as HadithCollection[];

export const DUA_CATEGORIES = duasData.categories as DuaCategory[];
export const DUA_SUBCATEGORIES = (
  (duasData as { subcategories?: DuaSubcategory[] }).subcategories ?? []
) as DuaSubcategory[];
export const DUA_ITEMS = duasData.items as DuaItem[];

export const FIQH_TOPICS = fiqhData.topics as Array<{
  id: string;
  name: string;
  nameUr: string;
  summary: string;
  summaryUr: string;
  icon: string;
  steps: Array<{
    title: string;
    titleUr: string;
    image?: string;
    ar?: string;
    ur: string;
    mistake?: string;
  }>;
}>;
export const FIQH_FAQ = fiqhData.faq as Record<
  string,
  Array<{ q: string; qUr: string; a: string; aUr: string; ref?: string }>
>;

export const SEERAH_EVENTS = seerahData as Array<{
  id: string;
  year: string;
  title: string;
  titleUr: string;
  place: string;
  body: string;
  bodyUr: string;
  icon: string;
}>;

export const LEARN_TRACKS = learnData.tracks as Array<{
  id: string;
  label: string;
  labelUr: string;
  icon: string;
  steps: Array<{
    id: string;
    title: string;
    titleUr: string;
    detail: string;
    detailUr: string;
    image?: string;
    ar?: string;
    arUr?: string;
    caution?: string;
    cautionUr?: string;
  }>;
}>;
export const LEARN_REFS = learnData.refs as Record<string, string[]>;
export const LEARN_FIQH_SOURCES = learnData.fiqhSources as Record<string, string>;

export const HALAL_PRODUCTS = toolsData.halalProducts as Array<{
  barcode: string;
  name: string;
  nameUr: string;
  brand: string;
  status: 'halal' | 'haram' | 'doubtful';
  ingredients: string;
  ingredientsUr: string;
  note: string;
  noteUr: string;
}>;
export const HALAL_ECODES = toolsData.eCodes as Array<{
  code: string;
  name: string;
  nameUr: string;
  status: 'halal' | 'haram' | 'doubtful';
}>;
export const TASBEEH_DHIKR = toolsData.tasbeehDhikr as Array<{
  id: string;
  ar: string;
  translit: string;
  ur: string;
  target: number;
}>;
export const PRAYER_ORDER = toolsData.prayerOrder as Array<'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'>;
export const MOSQUES_DATA = toolsData.mosques as Array<{
  id: string;
  name: string;
  nameUr: string;
  area: string;
  areaUr: string;
  lat: number;
  lng: number;
  capacity: string;
  jamaat: string;
  women: boolean;
}>;
export const DEFAULT_COORDS = toolsData.defaultCoords as { lat: number; lng: number };

export const SCHOLAR_CATEGORIES = scholarData.categories as Array<{
  id: string;
  name: string;
  nameUr: string;
  icon: string;
  count: string;
  blurb: string;
  blurbUr: string;
}>;
export const SCHOLAR_FAQS = scholarData.faqs as Array<{
  id: string;
  cat: string;
  q: string;
  qUr: string;
  a: string;
}>;
export const SCHOLAR_PROMPTS = scholarData.prompts as string[];
