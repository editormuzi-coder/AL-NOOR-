import fiqhData from './json/fiqh.json';
import { FIQH_MASTER_CATEGORIES, FIQH_TOPIC_CATALOG } from './fiqh/catalog';
import {
  findCatalogItemByIdOrLegacy,
  findCategoryById,
  loadAllPublishedFiqhArticles,
  loadFiqhArticleById,
} from './fiqh/loader';

export {
  FIQH_MASTER_CATEGORIES,
  FIQH_TOPIC_CATALOG,
  findCatalogItemByIdOrLegacy,
  findCategoryById,
  loadAllPublishedFiqhArticles,
  loadFiqhArticleById,
};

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
