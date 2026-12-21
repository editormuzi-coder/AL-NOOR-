import type { DuaCategory, DuaItem, DuaSubcategory } from '@/src/data/coreMeta';
import { DUA_CATEGORIES, DUA_ITEMS, DUA_SUBCATEGORIES } from '@/src/data/duasBundled';
import { getOfflinePack } from './offlineDb';
import { assetUrl } from './runtime';

export interface MasnoonDuaDataset {
  source: string;
  sourceUrl?: string;
  totalCount: number;
  integratedLanguages: Array<'ar' | 'en' | 'ur'>;
  flaggedReferenceCount?: number;
  categories: DuaCategory[];
  subcategories: DuaSubcategory[];
  items: DuaItem[];
}

let cachedDataset: MasnoonDuaDataset | null = null;
let loadPromise: Promise<MasnoonDuaDataset> | null = null;

export function getSyncBundledDuasDataset(): MasnoonDuaDataset {
  return {
    source: 'alnoor-verified-masnoon-v4',
    totalCount: DUA_ITEMS.length,
    integratedLanguages: ['ar', 'en', 'ur'],
    categories: DUA_CATEGORIES,
    subcategories: DUA_SUBCATEGORIES,
    items: DUA_ITEMS,
  };
}

export async function loadMasnoonDuasDataset(): Promise<MasnoonDuaDataset> {
  if (cachedDataset) return cachedDataset;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    // 1. Load directly from local bundled app asset (no external network requests)
    if (typeof fetch !== 'undefined') {
      try {
        const res = await fetch(assetUrl('/data/duas/masnoon-duas.json'));
        if (res.ok) {
          const parsed = (await res.json()) as Partial<MasnoonDuaDataset>;
          if (Array.isArray(parsed?.items) && parsed.items.length > 0) {
            cachedDataset = {
              source: parsed.source || 'alnoor-verified-masnoon-v4',
              sourceUrl: parsed.sourceUrl,
              totalCount: parsed.items.length,
              integratedLanguages: Array.isArray(parsed.integratedLanguages)
                ? parsed.integratedLanguages
                : ['ar', 'en', 'ur'],
              flaggedReferenceCount: parsed.flaggedReferenceCount,
              categories: Array.isArray(parsed.categories) ? parsed.categories : DUA_CATEGORIES,
              subcategories: Array.isArray(parsed.subcategories)
                ? parsed.subcategories
                : DUA_SUBCATEGORIES,
              items: parsed.items,
            };
            return cachedDataset;
          }
        }
      } catch {
        // Fallback cleanly to IndexedDB offline pack or bundled sync index
      }
    }

    // 2. Check IndexedDB offline pack store only if it matches the normalized v3 dataset
    try {
      const pack = await getOfflinePack('duas');
      const rawPayload = pack?.payload as
        | {
            source?: string;
            categories?: DuaCategory[];
            subcategories?: DuaSubcategory[];
            items?: DuaItem[];
          }
        | DuaItem[]
        | undefined;
      const metaObj = Array.isArray(rawPayload) ? undefined : rawPayload;
      const payloadItems = Array.isArray(rawPayload)
        ? rawPayload
        : Array.isArray(rawPayload?.items)
          ? rawPayload.items
          : null;
      const hasLegacyOrClonedItems = Boolean(
        payloadItems?.some(
          (item) =>
            typeof item.id === 'string' &&
            (item.id.startsWith('masnun-') || item.id.includes('--'))
        )
      );
      const isCurrentV4 = metaObj?.source === 'alnoor-verified-masnoon-v4';
      if (payloadItems && payloadItems.length > 0 && !hasLegacyOrClonedItems && isCurrentV4) {
        cachedDataset = {
          source: metaObj.source || 'alnoor-verified-masnoon-v4',
          totalCount: payloadItems.length,
          integratedLanguages: ['ar', 'en', 'ur'],
          categories: metaObj.categories ?? DUA_CATEGORIES,
          subcategories: metaObj.subcategories ?? DUA_SUBCATEGORIES,
          items: payloadItems,
        };
        return cachedDataset;
      }
    } catch {
      // ignore
    }

    // 3. Guaranteed synchronous fallback subset
    const fallback = getSyncBundledDuasDataset();
    cachedDataset = fallback;
    return fallback;
  })();

  try {
    return await loadPromise;
  } finally {
    loadPromise = null;
  }
}
