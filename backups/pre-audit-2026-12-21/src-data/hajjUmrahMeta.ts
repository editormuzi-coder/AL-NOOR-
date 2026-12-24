export type HajjUmrahGuideId = 'hajj-ka-tareeqa' | 'umrah-ka-tareeqa';

export interface HajjUmrahCategoryCard {
  id: HajjUmrahGuideId;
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

export const HAJJ_CATEGORY_CARDS: readonly HajjUmrahCategoryCard[] = [
  {
    id: 'hajj-ka-tareeqa',
    titleEn: 'Hajj ka Tareeqa',
    titleUr: 'حج کا طریقہ',
    subtitleEn:
      'Complete chronological step-by-step Hajj guide (Tamattu, Qiran & Ifrad) from Miqat, Mina, Arafat & Muzdalifah to Rami, Qurbani & Tawaf-e-Wida',
    subtitleUr:
      'میقات، منیٰ، عرفات اور مزدلفہ سے لے کر رمی، قربانی، حلق و طوافِ افاضہ اور طوافِ وداع تک حج کا مکمل مرحلہ وار عملی طریقہ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-building-2-line',
    available: true,
    stepCount: 16,
  },
];

export const UMRAH_CATEGORY_CARDS: readonly HajjUmrahCategoryCard[] = [
  {
    id: 'umrah-ka-tareeqa',
    titleEn: 'Umrah ka Tareeqa',
    titleUr: 'عمرہ کا طریقہ',
    subtitleEn:
      'Complete 20-step Sunnah Umrah guide covering Ihram, Talbiyah, Tawaf around the Kaaba, Maqam Ibrahim, Zamzam, Safa-Marwah Sa‘i & Halq/Qasr',
    subtitleUr:
      'احرام، تلبیہ، طوافِ کعبہ، مقامِ ابراہیم، آبِ زمزم، صفا و مروہ کی سعی اور حلق و قصر سمیت ۲۰ مراحل پر مشتمل عمرہ کا مکمل طریقہ',
    badgeEn: 'Complete Guide',
    badgeUr: 'مکمل رہنمائی',
    icon: 'ri-compass-3-line',
    available: true,
    stepCount: 20,
  },
];

export const HAJJ_UMRAH_STEP_IDS: Record<HajjUmrahGuideId, readonly string[]> = {
  'hajj-ka-tareeqa': [
    'hajj-step-1-types-tamattu-qiran-ifrad',
    'hajj-step-2-tamattu-pre-umrah',
    'hajj-step-3-8th-mina-ihram',
    'hajj-step-4-9th-move-arafat',
    'hajj-step-5-9th-namirah-zuhr-asr',
    'hajj-step-6-9th-wuquf-arafat',
    'hajj-step-7-9th-depart-sunset',
    'hajj-step-8-muzdalifah-night-mashar',
    'hajj-step-9-10th-rami-aqabah',
    'hajj-step-10-10th-qurbani-hadi',
    'hajj-step-11-10th-halq-qasr-tahallul',
    'hajj-step-12-10th-tawaf-ifadah',
    'hajj-step-13-hajj-sai-safa-marwah',
    'hajj-step-14-11-12-mina-three-jamarat',
    'hajj-step-15-12-vs-13-nafar',
    'hajj-step-16-tawaf-wida-completion',
  ],
  'umrah-ka-tareeqa': [
    'umrah-step-1-hygiene-ghusl',
    'umrah-step-2-wear-ihram',
    'umrah-step-3-miqat-boundaries',
    'umrah-step-4-niyyah-talbiyah',
    'umrah-step-5-ihram-prohibitions',
    'umrah-step-6-enter-masjid-haram',
    'umrah-step-7-first-sight-kaaba',
    'umrah-step-8-idtiba-shoulder',
    'umrah-step-9-hajar-aswad-istilam',
    'umrah-step-10-tawaf-first-three-raml',
    'umrah-step-11-tawaf-remaining-four',
    'umrah-step-12-rukn-yamani-rabbana',
    'umrah-step-13-finish-tawaf-cover',
    'umrah-step-14-maqam-ibrahim-prayer',
    'umrah-step-15-drink-zamzam',
    'umrah-step-16-safa-opening-dhikr',
    'umrah-step-17-sai-green-markers',
    'umrah-step-18-sai-complete-7-marwah',
    'umrah-step-19-halq-or-qasr',
    'umrah-step-20-exit-ihram-completion',
  ],
};
