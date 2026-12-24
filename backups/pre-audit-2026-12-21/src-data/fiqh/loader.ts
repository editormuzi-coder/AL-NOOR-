import type { FiqhArticle, FiqhMasterCategory, FiqhTopicCatalogItem } from '@/src/types/fiqh';
import { FIQH_MASTER_CATEGORIES, FIQH_TOPIC_CATALOG } from './catalog';

export type FiqhArticleGroupKey = 'group1' | 'group2' | 'group3' | 'group4';

const CATEGORY_TO_GROUP: Record<string, FiqhArticleGroupKey> = {
  'taharat-aur-paki': 'group1',
  namaz: 'group1',
  roza: 'group2',
  'zakat-aur-sadaqat': 'group2',
  'hajj-aur-umrah': 'group2',
  'qurbani-aqeeqah-eidain': 'group2',
  'aqeedah-islamic-beliefs': 'group3',
  'nikah-talaq-khandan': 'group3',
  'aurton-ke-khas-masail': 'group3',
  'halal-haram-khana': 'group3',
  'tijarat-business-maali': 'group3',
  'wirasat-aur-jaidad': 'group3',
  'janazah-aur-wafat': 'group4',
  'safar-aur-musafir': 'group4',
  'akhlaq-muashrati-masail': 'group4',
  'qasam-mannat-tawbah': 'group4',
  'masjid-ibadat-additional': 'group4',
  'libas-safai-personal': 'group4',
  'dua-zikr-ruqyah': 'group4',
  'taleem-rozgar-social-media': 'group4',
};

const groupCache: Partial<Record<FiqhArticleGroupKey, FiqhArticle[]>> = {};
const groupPromises: Partial<Record<FiqhArticleGroupKey, Promise<FiqhArticle[]>>> = {};
const articleIndexCache = new Map<string, FiqhArticle>();

export async function loadArticleGroup(key: FiqhArticleGroupKey): Promise<FiqhArticle[]> {
  const cached = groupCache[key];
  if (cached) return cached;

  const existing = groupPromises[key];
  if (existing) return existing;

  let promise: Promise<FiqhArticle[]>;
  switch (key) {
    case 'group1':
      promise = import('./articles/group1PurificationAndPrayer').then((m) => m.GROUP_1_ARTICLES);
      break;
    case 'group2':
      promise = import('./articles/group2FastingZakatHajjQurbani').then((m) => m.GROUP_2_ARTICLES);
      break;
    case 'group3':
      promise = import('./articles/group3AqeedahFamilyWomenFoodFinance').then(
        (m) => m.GROUP_3_ARTICLES
      );
      break;
    case 'group4':
      promise = import('./articles/group4JanazahTravelEthicsWorshipModern').then(
        (m) => m.GROUP_4_ARTICLES
      );
      break;
  }

  const tracked = promise.then((articles) => {
    groupCache[key] = articles;
    for (const a of articles) {
      articleIndexCache.set(a.id, a);
    }
    return articles;
  });
  groupPromises[key] = tracked;
  return tracked;
}

export function findCatalogItemByIdOrLegacy(idOrLegacy: string): FiqhTopicCatalogItem | undefined {
  const clean = decodeURIComponent(idOrLegacy).trim().toLowerCase();
  return FIQH_TOPIC_CATALOG.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.legacyIds?.some((legacy) => legacy.toLowerCase() === clean)
  );
}

export function findCategoryById(categoryId: string): FiqhMasterCategory | undefined {
  const clean = decodeURIComponent(categoryId).trim().toLowerCase();
  return FIQH_MASTER_CATEGORIES.find((cat) => cat.id.toLowerCase() === clean);
}

export async function loadFiqhArticleById(idOrLegacy: string): Promise<FiqhArticle | null> {
  const item = findCatalogItemByIdOrLegacy(idOrLegacy);
  if (!item) return null;

  const cached = articleIndexCache.get(item.id);
  if (cached) return cached;

  const groupKey = CATEGORY_TO_GROUP[item.categoryId];
  if (!groupKey) return null;

  const articles = await loadArticleGroup(groupKey);
  return articles.find((a) => a.id === item.id) ?? null;
}

export async function loadAllPublishedFiqhArticles(): Promise<FiqhArticle[]> {
  const all = await Promise.all([
    loadArticleGroup('group1'),
    loadArticleGroup('group2'),
    loadArticleGroup('group3'),
    loadArticleGroup('group4'),
  ]);
  return all.flat();
}
