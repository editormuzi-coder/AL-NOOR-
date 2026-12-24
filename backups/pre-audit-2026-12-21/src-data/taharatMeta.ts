export type TaharatGuideId = 'wuzu' | 'ghusl' | 'tayammum' | 'masah';

export interface TaharatCategoryCard {
  id: TaharatGuideId;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  badgeEn: string;
  badgeUr: string;
  icon: string;
  available: boolean;
  stepCount: number;
}

export const TAHARAT_CATEGORY_CARDS: TaharatCategoryCard[] = [
  {
    id: 'wuzu',
    titleEn: 'Wuzu ka Tareeqa',
    titleUr: 'وضو کا طریقہ',
    subtitleEn:
      'Complete step-by-step Sunnah ablution guide with 3D demonstrations, Fard vs Sunnah acts & authentic Hadith',
    subtitleUr:
      'تھری ڈی مظاہرے، فرائض و سنن کی وضاحت اور صحیح احادیث کے ساتھ وضو کا مکمل مرحلہ وار طریقہ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-drop-line',
    available: true,
    stepCount: 10,
  },
  {
    id: 'ghusl',
    titleEn: 'Ghusl ka Tareeqa',
    titleUr: 'غسل کا طریقہ',
    subtitleEn:
      'Complete ritual bath guide covering the 3 Fard acts, Sunnah sequence from Bukhari & Muslim, and practical rulings',
    subtitleUr:
      'غسل کے تین فرائض، صحیح بخاری و مسلم کا مسنون طریقہ اور ضروری مسائل کی مکمل رہنمائی',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-showers-line',
    available: true,
    stepCount: 8,
  },
  {
    id: 'tayammum',
    titleEn: 'Tayammum ka Tareeqa',
    titleUr: 'تیمم کا طریقہ',
    subtitleEn:
      'Quranic & Sunnah dry purification guide when water is unavailable or harmful, with 3D strike & wiping motions',
    subtitleUr:
      'پانی نہ ملنے یا نقصان دہ ہونے کی صورت میں قرآن و سنت کے مطابق تیمم کا تھری ڈی مرحلہ وار طریقہ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-hand-coin-line',
    available: true,
    stepCount: 7,
  },
  {
    id: 'masah',
    titleEn: 'Masah ka Tareeqa',
    titleUr: 'مسح کا طریقہ',
    subtitleEn:
      'Complete guide to Masah over socks/Khuffs (24h resident / 72h traveller), head, ears, turban & dressings',
    subtitleUr:
      'موزوں و جرابوں پر مسح (مقیم ۲۴ گھنٹے / مسافر ۷۲ گھنٹے)، سر، کان، عمامہ اور پٹی پر مسح کا مکمل طریقہ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-footprint-line',
    available: true,
    stepCount: 8,
  },
];

export const TAHARAT_GUIDE_STEP_IDS: Record<TaharatGuideId, readonly string[]> = {
  wuzu: [
    'wuzu-step-1-niyyah-bismillah',
    'wuzu-step-2-wash-hands',
    'wuzu-step-3-rinse-mouth',
    'wuzu-step-4-rinse-nose',
    'wuzu-step-5-wash-face',
    'wuzu-step-6-wash-arms',
    'wuzu-step-7-masah-head-ears',
    'wuzu-step-8-wash-feet',
    'wuzu-step-9-post-dua',
    'wuzu-step-10-fard-nullifiers',
  ],
  ghusl: [
    'ghusl-step-1-niyyah-bismillah',
    'ghusl-step-2-hands-istinja',
    'ghusl-step-3-wuzu-prep',
    'ghusl-step-4-hair-roots-head',
    'ghusl-step-5-body-right-left',
    'ghusl-step-6-wash-feet-check',
    'ghusl-step-7-fard-vs-sunnah',
    'ghusl-step-8-women-mistakes',
  ],
  tayammum: [
    'tayammum-step-1-conditions-niyyah',
    'tayammum-step-2-strike-earth',
    'tayammum-step-3-blow-dust',
    'tayammum-step-4-wipe-face',
    'tayammum-step-5-wipe-hands',
    'tayammum-step-6-complete-stand',
    'tayammum-step-7-nullifiers-mistakes',
  ],
  masah: [
    'masah-step-1-prerequisite-wuzu',
    'masah-step-2-khuffs-fabric-socks',
    'masah-step-3-wet-fingers',
    'masah-step-4-wipe-right-sock',
    'masah-step-5-wipe-left-sock',
    'masah-step-6-duration-24h-72h',
    'masah-step-7-head-turban-bandage',
    'masah-step-8-invalidators-mistakes',
  ],
};
