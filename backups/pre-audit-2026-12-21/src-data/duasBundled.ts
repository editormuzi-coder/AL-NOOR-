import type { DuaCategory, DuaItem, DuaSubcategory } from './coreMeta';
import duasData from './json/duas.json';

export const DUA_CATEGORIES = duasData.categories as DuaCategory[];
export const DUA_SUBCATEGORIES = (
  (duasData as { subcategories?: DuaSubcategory[] }).subcategories ?? []
) as DuaSubcategory[];
export const DUA_ITEMS = duasData.items as DuaItem[];
