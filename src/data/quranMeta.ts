import type { AyahItem, SurahMeta } from './coreMeta';
import quranJson from './json/quran.json';
import quranStructureJson from './json/quranStructure.json';

export type { AyahItem, SurahMeta };

export const SURAHS = quranJson.surahs as SurahMeta[];
export const SAMPLE_AYAHS = quranJson.sampleAyahs as Record<string, AyahItem[]>;

export interface QuranStructureData {
  rukuStarts: number[];
  hqStarts: number[];
  pageStarts: number[];
  manzilStarts: number[];
  sajdas: Array<{
    global: number;
    surah: number;
    ayah: number;
    obligatory: boolean;
    recommended: boolean;
  }>;
}

export const QURAN_STRUCTURE = quranStructureJson as QuranStructureData;

export const RECITER_EDITIONS: Record<string, string> = {
  alafasy: 'ar.alafasy',
};
