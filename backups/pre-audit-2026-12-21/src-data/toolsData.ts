import toolsData from './json/tools.json';

export const TASBEEH_DHIKR = toolsData.tasbeehDhikr as Array<{
  id: string;
  ar: string;
  translit: string;
  ur: string;
  target: number;
}>;
export const PRAYER_ORDER = toolsData.prayerOrder as Array<
  'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'
>;
export const DEFAULT_COORDS = toolsData.defaultCoords as { lat: number; lng: number };
