import type { DuaCategory, DuaItem, DuaSubcategory } from '@/src/data/coreMeta';

/**
 * Contextually accurate, verified RemixIcon classes for all 18 Masnoon Dua categories.
 * Every icon name below is verified to exist in node_modules/remixicon/fonts/remixicon.css.
 */
export const CATEGORY_ICON_MAP: Record<string, string> = {
  'inside-salah': 'ri-hand-heart-line',
  'after-salah': 'ri-checkbox-circle-line',
  'morning-adhkar': 'ri-sun-line',
  'evening-adhkar': 'ri-moon-clear-line',
  'waking-sleeping': 'ri-hotel-bed-line',
  'daily-purification-home': 'ri-home-heart-line',
  'adhan-mosque': 'ri-ancient-gate-line',
  'food-fasting': 'ri-restaurant-line',
  travelling: 'ri-route-line',
  'protection-trials': 'ri-shield-check-line',
  'forgiveness-distress-debt': 'ri-heart-3-line',
  'illness-death-funeral': 'ri-heart-pulse-line',
  'parents-family-marriage': 'ri-parent-line',
  'weather-nature': 'ri-rainy-line',
  'hajj-umrah': 'ri-compass-3-line',
  'manners-gatherings': 'ri-chat-smile-3-line',
  'comprehensive-praise': 'ri-sparkling-line',
  'quranic-supplications': 'ri-book-open-line',
};

/**
 * Contextually accurate, verified RemixIcon classes for all 37 Masnoon Dua subcategories.
 */
export const SUBCATEGORY_ICON_MAP: Record<string, string> = {
  // Inside Salah
  'salah-istiftah': 'ri-sparkling-line',
  'salah-ruku': 'ri-hand-heart-line',
  'salah-itidal': 'ri-arrow-up-circle-line',
  'salah-sujud': 'ri-focus-2-line',
  'salah-between-sujud': 'ri-rest-time-line',
  'salah-tashahhud': 'ri-fingerprint-line',
  'salah-durood': 'ri-star-line',
  'salah-before-salam': 'ri-shield-check-line',
  'salah-witr-qunut': 'ri-moon-clear-line',
  'salah-special-positions': 'ri-compass-discover-line',

  // After Salah
  'after-salah-immediate': 'ri-check-double-line',
  'after-salah-specific': 'ri-sun-foggy-line',

  // Waking & Sleeping
  'waking-up': 'ri-sun-foggy-line',
  'before-sleep': 'ri-hotel-bed-line',
  'night-dreams': 'ri-moon-foggy-line',

  // Wudu, Clothing & Home
  'wudu-purification': 'ri-drop-line',
  'restroom-clothing': 'ri-t-shirt-line',
  'home-entry': 'ri-home-heart-line',

  // Adhan & Mosque
  'adhan-iqamah': 'ri-volume-up-line',
  'mosque-entry': 'ri-ancient-gate-line',

  // Eating, Fasting & Eid
  'eating-drinking': 'ri-restaurant-line',
  'fasting-ramadan-eid': 'ri-moon-line',

  // Protection & Trials
  'protection-harm': 'ri-shield-check-line',
  'waswasah-trials': 'ri-shield-star-line',

  // Forgiveness, Distress & Debt
  'forgiveness-repentance': 'ri-restart-line',
  'anxiety-distress': 'ri-heart-3-line',
  'debt-provision': 'ri-hand-coin-line',

  // Illness, Death, Janazah & Graves
  'illness-sick': 'ri-first-aid-kit-line',
  'death-dying': 'ri-hourglass-line',
  'funeral-prayer': 'ri-heart-pulse-line',
  'deceased-burial': 'ri-leaf-line',

  // Parents, Family & Marriage
  parents: 'ri-parent-line',
  'family-children': 'ri-team-line',
  'marriage-newlyweds': 'ri-hearts-line',

  // Comprehensive Praise & Knowledge
  'comprehensive-prophetic': 'ri-hand-heart-line',
  'knowledge-guidance': 'ri-lightbulb-line',
  'praise-salawat': 'ri-sparkling-line',
};

/**
 * Specific Dua ID overrides for exact subject match when keyword matching alone is too broad.
 */
const DUA_ID_ICON_MAP: Record<string, string> = {
  'leaving-home': 'ri-door-open-line',
  'leaving-home-protection': 'ri-shield-user-line',
  'entering-home': 'ri-home-4-line',
  'toilet-entering': 'ri-login-box-line',
  'toilet-leaving': 'ri-logout-box-r-line',
  'wearing-garment': 'ri-t-shirt-line',
  'wearing-new-garment': 'ri-t-shirt-air-line',
  'new-garment-for-other': 'ri-gift-line',
  'new-garment-ish-hamida': 'ri-gift-line',
  'undressing-bismillah': 'ri-eye-off-line',
  'looking-in-mirror': 'ri-user-smile-line',
  'wudu-before-bismillah': 'ri-drop-line',
  'wudu-after-shahadah': 'ri-contrast-drop-2-line',
  'wudu-after-kaffarah': 'ri-contrast-drop-2-line',
  'entering-mosque': 'ri-ancient-gate-line',
  'leaving-mosque': 'ri-door-open-line',
  'going-to-mosque-light': 'ri-flashlight-line',
  'after-adhan': 'ri-volume-up-line',
  'adhan-reply-hayya': 'ri-volume-up-line',
  'adhan-words-complete': 'ri-volume-up-line',
  'iqamah-words-complete': 'ri-volume-up-line',
  'sayyid-al-istighfar': 'ri-restart-line',
  'istikharah-dua': 'ri-compass-discover-line',
  'ayat-al-kursi': 'ri-book-open-line',
  'last-two-baqarah': 'ri-book-open-line',
  'surah-ikhlas': 'ri-book-read-line',
  'surah-falaq': 'ri-shield-check-line',
  'surah-nas': 'ri-shield-star-line',
  'surah-fatihah-salah': 'ri-book-open-line',
  'entering-market': 'ri-store-2-line',
  'sneezing-etiquette': 'ri-emotion-happy-line',
  'non-muslim-sneezing-reply': 'ri-chat-smile-3-line',
  'greeting-salam': 'ri-shake-hands-line',
  'thanking-someone': 'ri-empathize-line',
  'reply-barakallahu-fika': 'ri-chat-heart-line',
  'love-for-allah-expression': 'ri-heart-3-line',
  'love-for-allah-reply': 'ri-hearts-line',
  'anger-protection': 'ri-fire-line',
  'kaffaratul-majlis': 'ri-team-line',
  'gatherings-fear-of-allah': 'ri-group-line',
  'laylatul-qadr': 'ri-moon-clear-line',
  'eid-takbeer': 'ri-sparkling-line',
  'iftar-breaking-fast': 'ri-cup-line',
  'iftar-at-host-home': 'ri-home-smile-line',
  'guest-dua-for-host': 'ri-restaurant-2-line',
  'eating-when-finished-milk-water': 'ri-drinks-line',
  'before-eating': 'ri-restaurant-line',
  'forgot-bismillah-eating': 'ri-restaurant-line',
  'after-eating-praise': 'ri-bowl-line',
  'after-eating-razaqani': 'ri-bowl-line',
  'wake-up-praise': 'ri-sun-foggy-line',
  'wake-up-body-soul': 'ri-sun-foggy-line',
  'wake-at-night-dhikr': 'ri-moon-foggy-line',
  'before-sleep-short': 'ri-hotel-bed-line',
  'sleep-on-right-side': 'ri-hotel-bed-line',
  'sleep-tasbih-fatimah': 'ri-zzz-line',
  'sleep-surrender-soul': 'ri-moon-clear-line',
  'qunut-witr': 'ri-moon-clear-line',
  'after-witr-dhikr': 'ri-checkbox-circle-line',
  'hearing-thunder': 'ri-thunderstorms-line',
  'when-it-rains': 'ri-rainy-line',
  'rain-istisqa-aghithna': 'ri-rainy-line',
  'rain-istisqa-ghaythan-mughithan': 'ri-rainy-line',
  'rain-istisqa-ibadaka-bahaimaka': 'ri-rainy-line',
  'windstorm-short': 'ri-windy-line',
  'travel-safar-full': 'ri-car-line',
  'travel-entering-town': 'ri-map-pin-2-line',
  'farewell-to-traveller': 'ri-route-line',
  'traveller-farewell-to-resident': 'ri-route-line',
  'farewell-zawwadakallah-taqwa': 'ri-compass-3-line',
  'returning-from-travel-long': 'ri-home-heart-line',
  'travel-morning-sammaa-sami': 'ri-sun-foggy-line',
  'mount-stumbles-bismillah': 'ri-shield-check-line',
  'riding-mount-ali-ra': 'ri-riding-line',
  'hajj-black-stone-takbir': 'ri-compass-3-line',
  'hajj-rukn-al-yamani': 'ri-compass-3-line',
  'hajj-safa-marwah': 'ri-walk-line',
  'hajj-safa-abda-bima-badaa': 'ri-walk-line',
  'hajj-mashar-haram-dhikr': 'ri-star-line',
  'hajj-rami-jamarat-takbir': 'ri-focus-2-line',
  'closing-eyes-deceased': 'ri-hourglass-line',
  'janazah-adult': 'ri-heart-pulse-line',
  'janazah-child': 'ri-seedling-line',
  'visiting-graveyard': 'ri-leaf-line',
  'pain-hand-7-times': 'ri-first-aid-kit-line',
  'calamity-inna-lillah': 'ri-empathize-line',
  'rabbi-zidni-ilma': 'ri-graduation-cap-line',
  'rabbi-ishrah-sadri': 'ri-lightbulb-line',
  'rabbi-irhamhuma': 'ri-parent-line',
  'rabbana-ghfir-li-walidayya': 'ri-parent-line',
  'rabbana-hab-lana-azwaj': 'ri-hearts-line',
  'rabbi-hab-li-salihin': 'ri-seedling-line',
  'rabbana-atina': 'ri-earth-line',
  'dua-ayyub': 'ri-first-aid-kit-line',
  'dua-yunus': 'ri-contrast-drop-2-line',
  'hawqalah-treasure': 'ri-key-2-line',
  'kalimat-two-beloved': 'ri-scales-3-line',
  'subhanallahil-azim-palm-jannah': 'ri-plant-line',
};

const KEYWORD_ICON_RULES: Array<[RegExp, string]> = [
  [/\b(leaving|exit(?:ing)?|go(?:ing)?\s+out)\b.*\b(home|house)\b/i, 'ri-door-open-line'],
  [/\benter(?:ing)?\b.*\b(home|house)\b/i, 'ri-home-4-line'],
  [/\b(restroom|toilet|bathroom|lavatory)\b/i, 'ri-drop-line'],
  [/\b(wudu|ablution|purif)/i, 'ri-contrast-drop-2-line'],
  [/\b(garment|cloth|dress|wear(?:ing)?)\b/i, 'ri-t-shirt-line'],
  [/\bmirror\b/i, 'ri-user-smile-line'],
  [/\b(mosque|masjid)\b/i, 'ri-ancient-gate-line'],
  [/\b(adhan|iqamah|muadhdhin|call\s+to\s+prayer)\b/i, 'ri-volume-up-line'],
  [/\b(thunder|lightning)\b/i, 'ri-thunderstorms-line'],
  [/\b(rain|istisqa|drought|downpour)\b/i, 'ri-rainy-line'],
  [/\b(wind|storm|gale)\b/i, 'ri-windy-line'],
  [/\b(crescent|new\s+moon|moon)\b/i, 'ri-moon-clear-line'],
  [/\b(eclipse)\b/i, 'ri-contrast-2-line'],
  [/\b(sleep|bedtime|bed|nightmare|dream)\b/i, 'ri-hotel-bed-line'],
  [/\b(wak(?:e|ing)|awoke|stirring)\b/i, 'ri-sun-foggy-line'],
  [/\b(eat(?:ing)?|meal|food|dish)\b/i, 'ri-restaurant-line'],
  [/\b(drink|milk|water|thirst)\b/i, 'ri-drinks-line'],
  [/\b(fast(?:ing)?|iftar|suhur|ramadan)\b/i, 'ri-moon-line'],
  [/\b(eid|qadr)\b/i, 'ri-sparkling-line'],
  [/\b(travel|safar|journey|voyage|returning\s+from\s+travel|town|farewell)\b/i, 'ri-route-line'],
  [/\b(mount|riding|vehicle|car|ship|camel)\b/i, 'ri-riding-line'],
  [/\b(hajj|umrah|tawaf|arafah|talbiyah|safa|marwah|kaaba|black\s+stone|jamarat|mashar)\b/i, 'ri-compass-3-line'],
  [/\b(market|shop|trade)\b/i, 'ri-store-2-line'],
  [/\b(sneez)/i, 'ri-emotion-happy-line'],
  [/\b(salam|greeting|peace\s+upon)\b/i, 'ri-shake-hands-line'],
  [/\b(anger|angry|rage)\b/i, 'ri-fire-line'],
  [/\b(gathering|assembly|majlis)\b/i, 'ri-team-line'],
  [/\b(parent|mother|father)\b/i, 'ri-parent-line'],
  [/\b(marri(?:age|ed)|newlywed|spouse|bride|groom|wife|husband)\b/i, 'ri-hearts-line'],
  [/\b(child|offspring|newborn|baby|son|daughter|descendant|lineage)\b/i, 'ri-seedling-line'],
  [/\b(debt|loan|rizq|provision|wealth|poverty|sufficient\s+lawful)\b/i, 'ri-hand-coin-line'],
  [/\b(ill(?:ness)?|sick|fever|pain|cure|heal|ruqyah|patient|visit(?:ing)?\s+the\s+sick)\b/i, 'ri-first-aid-kit-line'],
  [/\b(grave|burial|funeral|janazah|deceased|condolenc|passing|death|dying|martyr)\b/i, 'ri-leaf-line'],
  [/\b(forgiveness|istighfar|repent|tawbah|sin)\b/i, 'ri-restart-line'],
  [/\b(worry|anxiety|grief|sorrow|distress|calamity|afflict|hardship|oppressed)\b/i, 'ri-heart-3-line'],
  [/\b(shirk|waswas|doubt|devil|shaytan|enemy|enemies|evil\s+eye|jinn|harm|protect|refuge|fear)\b/i, 'ri-shield-check-line'],
  [/\b(knowledge|wisdom|understand|guidance|guided|heart|steadfast|firmness)\b/i, 'ri-lightbulb-line'],
  [/\b(salawat|durood|ibrahimiyyah)\b/i, 'ri-star-line'],
  [/\b(ruku|bowing)\b/i, 'ri-hand-heart-line'],
  [/\b(sujud|prostrat)\b/i, 'ri-focus-2-line'],
  [/\b(tashahhud|attahiyyat)\b/i, 'ri-fingerprint-line'],
  [/\b(istiftah|opening\s+supplication|thana)\b/i, 'ri-sparkling-line'],
  [/\b(itikaf|i‘tidal|rising\s+from\s+bowing)\b/i, 'ri-arrow-up-circle-line'],
  [/\b(qunut|witr)\b/i, 'ri-moon-clear-line'],
  [/\b(istikharah)\b/i, 'ri-compass-discover-line'],
  [/\b(morning|asbahna|fajr)\b/i, 'ri-sun-line'],
  [/\b(evening|amsayna|maghrib)\b/i, 'ri-moon-clear-line'],
  [/\b(quran|surah|verse|ayah|kursi)\b/i, 'ri-book-open-line'],
  [/\b(tasbih|subhanallah|hamd|praise|gratitude|thank|tahlil|takbir)\b/i, 'ri-sparkling-line'],
];

export function getDuaCategoryIcon(cat: Pick<DuaCategory, 'id' | 'icon'> | string): string {
  const id = typeof cat === 'string' ? cat : cat.id;
  if (CATEGORY_ICON_MAP[id]) return CATEGORY_ICON_MAP[id];
  const raw = typeof cat === 'string' ? undefined : cat.icon;
  if (raw && raw !== 'ri-book-mark-line') return raw;
  return 'ri-book-open-line';
}

export function getDuaSubcategoryIcon(
  sub: Pick<DuaSubcategory, 'id' | 'categoryId' | 'category' | 'icon'>,
  fallbackCategoryId?: string
): string {
  const id = String(sub.id);
  if (SUBCATEGORY_ICON_MAP[id]) return SUBCATEGORY_ICON_MAP[id];
  if (sub.icon && sub.icon !== 'ri-book-mark-line') return sub.icon;
  const parentCat = sub.categoryId || sub.category || fallbackCategoryId;
  if (parentCat && CATEGORY_ICON_MAP[parentCat]) return CATEGORY_ICON_MAP[parentCat];
  return 'ri-book-open-line';
}

export function getDuaItemIcon(
  dua: Pick<DuaItem, 'id' | 'title' | 'category' | 'subcategories'>,
  activeCategoryId?: string | null,
  activeSubcategoryId?: string | null
): string {
  if (DUA_ID_ICON_MAP[dua.id]) return DUA_ID_ICON_MAP[dua.id];

  const title = dua.title || '';
  for (const [pattern, icon] of KEYWORD_ICON_RULES) {
    if (pattern.test(title)) return icon;
  }

  if (activeSubcategoryId && SUBCATEGORY_ICON_MAP[activeSubcategoryId]) {
    return SUBCATEGORY_ICON_MAP[activeSubcategoryId];
  }

  if (Array.isArray(dua.subcategories)) {
    for (const sid of dua.subcategories) {
      if (SUBCATEGORY_ICON_MAP[sid]) return SUBCATEGORY_ICON_MAP[sid];
    }
  }

  const catId = activeCategoryId || dua.category;
  if (catId && CATEGORY_ICON_MAP[catId]) return CATEGORY_ICON_MAP[catId];

  return 'ri-hand-heart-line';
}
