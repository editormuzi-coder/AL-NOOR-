import type {
  DuaCategory,
  DuaItem,
  DuaSubcategory,
  HadithItem,
} from '@/src/data/coreMeta';
import { HADITH_COLLECTIONS, HADITH_ITEMS } from '@/src/data/hadithMeta';
import { SAMPLE_AYAHS, SURAHS } from '@/src/data/quranMeta';
import type {
  CardCategory,
  CardStudioPayload,
  CardTranslationLang,
  DuaCardData,
  HadithCardData,
  QuranCardData,
} from './cardStudioTypes';
import { getSyncBundledDuasDataset } from './duasData';
import { getOfflineSurah, getOfflineTranslation } from './offlineDb';
import {
  fetchTranslationEdition,
  getTranslationMeta,
  getUrduTranslationMeta,
  type UrduTranslationId,
} from './quranCommentary';
import {
  getIndoPakSurahSync,
  getSurahMeta,
  loadIndoPakQuran,
  normalizeQuranAyahText,
} from './quranData';

export function buildQuranCardPayload(params: {
  surahId: number;
  ayahNumber: number;
  arabicText: string;
  translationUr?: string;
  translationEn?: string;
  translationRoman?: string;
  translatorUr?: string;
  translatorEn?: string;
  urduEditionId?: UrduTranslationId;
  translationLang: CardTranslationLang;
}): QuranCardData {
  const meta = getSurahMeta(params.surahId);
  const editionId: UrduTranslationId = params.urduEditionId ?? 'ur.jalandhry';
  const urMeta = getUrduTranslationMeta(editionId);

  return {
    category: 'quran',
    surahId: params.surahId,
    ayahNumber: params.ayahNumber,
    surahName: meta?.name ?? `Surah ${params.surahId}`,
    surahArabic: meta?.arabic ?? '',
    arabicText: normalizeQuranAyahText(
      params.surahId,
      params.ayahNumber,
      params.arabicText
    ),
    translationUr: (params.translationUr ?? '').trim(),
    translationEn: (params.translationEn ?? '').trim(),
    translationRoman: params.translationRoman?.trim() || undefined,
    translatorUr: params.translatorUr?.trim() || urMeta.translatorUr,
    translatorEn: params.translatorEn?.trim() || 'Saheeh International',
    urduEditionId: editionId,
    translationLang: params.translationLang,
  };
}

export async function loadQuranAyahCardData(
  surahId: number,
  ayahNumber: number,
  urduEditionId: UrduTranslationId,
  preferredLang: CardTranslationLang
): Promise<QuranCardData> {
  const clampedSurah = Math.min(114, Math.max(1, surahId));
  const meta = getSurahMeta(clampedSurah);
  const maxAyahs = meta?.ayahs ?? 7;
  const clampedAyah = Math.min(maxAyahs, Math.max(1, ayahNumber));
  const sampleMatch = (SAMPLE_AYAHS[String(clampedSurah)] ?? []).find(
    (a) => a.n === clampedAyah
  );

  // 1. Arabic text (IndoPak bundled local JSON -> offline surah -> sample)
  const indopakAll = await loadIndoPakQuran().catch(() => null);
  const indopakText =
    indopakAll?.[clampedSurah - 1]?.[clampedAyah - 1] ??
    getIndoPakSurahSync(clampedSurah)?.[clampedAyah - 1];

  const offlineSurah = await getOfflineSurah(clampedSurah).catch(() => null);
  const offlineAyah = offlineSurah?.ayahs?.find((a) => a.n === clampedAyah);

  const arabicText =
    indopakText || offlineAyah?.ar || sampleMatch?.ar || '';

  // 2. Urdu translation (selected edition -> offline jalandhry -> bundled tafheem maududi -> sample)
  let translationUr = '';
  let translatorUr = getUrduTranslationMeta(urduEditionId).translatorUr;
  let resolvedEditionId = urduEditionId;

  if (urduEditionId === 'ur.jalandhry' && offlineAyah?.ur?.trim()) {
    translationUr = offlineAyah.ur.trim();
  } else {
    try {
      const res = await fetchTranslationEdition(urduEditionId, clampedSurah);
      const found = res.ayahs.find((a) => a.ayah === clampedAyah)?.text?.trim();
      if (found) {
        translationUr = found;
      }
    } catch {
      // Offline resilience in Urdu below
    }
  }

  if (!translationUr) {
    try {
      const jalOffline = await getOfflineTranslation<{
        ayahs?: Array<{ ayah: number; text: string }>;
      }>('ur.jalandhry', clampedSurah);
      const jalText = jalOffline?.payload?.ayahs
        ?.find((a) => a.ayah === clampedAyah)
        ?.text?.trim();
      if (jalText) {
        translationUr = jalText;
        resolvedEditionId = 'ur.jalandhry';
        translatorUr = getUrduTranslationMeta('ur.jalandhry').translatorUr;
      }
    } catch {
      // continue
    }
  }

  if (!translationUr && urduEditionId !== 'ur.maududi') {
    try {
      const maududi = await fetchTranslationEdition('ur.maududi', clampedSurah);
      const mText = maududi.ayahs.find((a) => a.ayah === clampedAyah)?.text?.trim();
      if (mText) {
        translationUr = mText;
        resolvedEditionId = 'ur.maududi';
        translatorUr = getUrduTranslationMeta('ur.maududi').translatorUr;
      }
    } catch {
      // continue
    }
  }

  if (!translationUr && sampleMatch?.ur?.trim()) {
    translationUr = sampleMatch.ur.trim();
    resolvedEditionId = 'ur.jalandhry';
    translatorUr = getUrduTranslationMeta('ur.jalandhry').translatorUr;
  }

  // 3. English translation (offline surah -> offline en.sahih -> live if online -> sample)
  let translationEn = offlineAyah?.en?.trim() ?? '';
  if (!translationEn) {
    try {
      const enOffline = await getOfflineTranslation<{
        ayahs?: Array<{ ayah: number; text: string }>;
      }>('en.sahih', clampedSurah);
      translationEn =
        enOffline?.payload?.ayahs
          ?.find((a) => a.ayah === clampedAyah)
          ?.text?.trim() ?? '';
    } catch {
      // continue
    }
  }
  if (!translationEn) {
    try {
      const enRes = await fetchTranslationEdition('en.sahih', clampedSurah);
      translationEn =
        enRes.ayahs.find((a) => a.ayah === clampedAyah)?.text?.trim() ?? '';
    } catch {
      // continue
    }
  }
  if (!translationEn && sampleMatch?.en?.trim()) {
    translationEn = sampleMatch.en.trim();
  }

  const translationRoman = (offlineAyah?.tr || sampleMatch?.tr || '').trim() || undefined;
  const effectiveLang: CardTranslationLang =
    preferredLang === 'roman' && !translationRoman
      ? translationEn
        ? 'en'
        : 'ur'
      : preferredLang;

  return buildQuranCardPayload({
    surahId: clampedSurah,
    ayahNumber: clampedAyah,
    arabicText,
    translationUr,
    translationEn,
    translationRoman,
    translatorUr,
    translatorEn: getTranslationMeta('en.sahih').translator,
    urduEditionId: resolvedEditionId,
    translationLang: effectiveLang,
  });
}

export function buildHadithCardPayload(params: {
  hadith: HadithItem;
  collectionId: string;
  bookName: string;
  bookNameUr: string;
  chapterName?: string;
  chapterNameUr?: string;
  translationLang: 'ur' | 'en';
  includeArabic: boolean;
}): HadithCardData {
  const h = params.hadith;
  const numStr =
    h.internationalNumber !== undefined &&
    String(h.internationalNumber) !== String(h.number)
      ? String(h.internationalNumber)
      : String(h.number);

  const reference =
    h.ref?.trim() ||
    (params.chapterName
      ? `${params.bookName} · ${params.chapterName} · #${numStr}`
      : `${params.bookName} · #${numStr}`);

  return {
    category: 'hadith',
    hadithId: h.id,
    collectionId: params.collectionId,
    chapterId: h.chapterId,
    bookName: params.bookName,
    bookNameUr: params.bookNameUr,
    chapterName: params.chapterName || h.chapterName,
    chapterNameUr: params.chapterNameUr || h.chapterUrdu,
    hadithNumber: numStr,
    reference,
    arabicText: (h.ar ?? '').trim(),
    includeArabic: params.includeArabic,
    translationUr: (h.ur ?? '').trim(),
    translationEn: (h.en ?? '').trim(),
    translationLang: params.translationLang,
    narrator: h.narrator?.trim() || undefined,
    narratorUr: h.narratorUr?.trim() || undefined,
    grade: h.grade?.trim() || undefined,
    gradeCategory: h.gradeCategory,
    gradeBy: h.gradeBy?.trim() || undefined,
  };
}

export function resolveDuaPurpose(
  dua: DuaItem,
  categories: DuaCategory[],
  subcategories: DuaSubcategory[]
): {
  categoryName?: string;
  categoryNameUr?: string;
  subcategoryName?: string;
  subcategoryNameUr?: string;
  purposeEn: string;
  purposeUr: string;
} {
  const cat = categories.find((c) => c.id === dua.category);
  const subId = dua.subcategoryId ?? dua.subcategories?.[0];
  const sub = subId != null
    ? subcategories.find((s) => String(s.id) === String(subId))
    : undefined;

  const titleEn = (dua.title || '').trim();
  const titleUr = (dua.titleUr || '').trim();
  const subEn = (sub?.name || '').trim();
  const subUr = (sub?.nameUr || '').trim();
  const catEn = (cat?.name || '').trim();
  const catUr = (cat?.nameUr || '').trim();

  let purposeEn = titleEn || subEn || catEn;
  if (subEn && titleEn && !titleEn.toLowerCase().includes(subEn.toLowerCase())) {
    purposeEn = `${subEn} · ${titleEn}`;
  } else if (!titleEn && catEn && subEn) {
    purposeEn = `${catEn} · ${subEn}`;
  }

  let purposeUr = titleUr || subUr || catUr;
  if (subUr && titleUr && !titleUr.includes(subUr)) {
    purposeUr = `${subUr} · ${titleUr}`;
  } else if (!titleUr && catUr && subUr) {
    purposeUr = `${catUr} · ${subUr}`;
  }

  return {
    categoryName: catEn || undefined,
    categoryNameUr: catUr || undefined,
    subcategoryName: subEn || undefined,
    subcategoryNameUr: subUr || undefined,
    purposeEn,
    purposeUr,
  };
}

export function buildDuaCardPayload(params: {
  dua: DuaItem;
  categories: DuaCategory[];
  subcategories: DuaSubcategory[];
  translationLang: CardTranslationLang;
}): DuaCardData {
  const { dua, categories, subcategories, translationLang } = params;
  const resolved = resolveDuaPurpose(dua, categories, subcategories);
  const primaryArabic =
    dua.ar.trim().length > 0 ? dua.ar.trim() : (dua.introAr ?? '').trim();
  const urText =
    dua.ur.trim().length > 0 ? dua.ur.trim() : (dua.introUr ?? '').trim();
  const enText =
    dua.en.trim().length > 0 ? dua.en.trim() : (dua.introEn ?? '').trim();
  const romanText = dua.tr?.trim() || undefined;

  const effectiveLang: CardTranslationLang =
    translationLang === 'roman' && !romanText
      ? enText
        ? 'en'
        : 'ur'
      : translationLang;

  return {
    category: 'dua',
    duaId: dua.id,
    title: dua.title || dua.titleUr,
    titleUr: dua.titleUr || dua.title,
    categoryName: resolved.categoryName,
    categoryNameUr: resolved.categoryNameUr,
    subcategoryName: resolved.subcategoryName,
    subcategoryNameUr: resolved.subcategoryNameUr,
    purposeEn: resolved.purposeEn,
    purposeUr: resolved.purposeUr,
    arabicText: primaryArabic,
    translationUr: urText,
    translationEn: enText,
    translationRoman: romanText,
    reference: (dua.ref || dua.refUr || '').trim(),
    referenceUr: (dua.refUr || dua.ref || '').trim(),
    translationLang: effectiveLang,
  };
}

export function getDefaultCardPayload(params: {
  category: CardCategory;
  uiLang: 'ur' | 'en' | 'roman';
  urduEdition: UrduTranslationId;
  hadithTranslationLang: 'ur' | 'en';
  hadithArabicEnabled: boolean;
}): CardStudioPayload {
  const preferredLang: CardTranslationLang =
    params.uiLang === 'ur' ? 'ur' : 'en';

  if (params.category === 'hadith') {
    const firstHadith = HADITH_ITEMS[0];
    const col = HADITH_COLLECTIONS.find(
      (c) => c.id === (firstHadith?.collectionId ?? 'bukhari')
    );
    if (firstHadith) {
      return buildHadithCardPayload({
        hadith: firstHadith,
        collectionId: col?.id ?? 'bukhari',
        bookName: col?.name ?? firstHadith.book ?? 'Sahih al-Bukhari',
        bookNameUr: col?.urdu ?? 'صحیح بخاری',
        chapterName: firstHadith.chapterName,
        translationLang: params.hadithTranslationLang,
        includeArabic: params.hadithArabicEnabled,
      });
    }
    return {
      category: 'hadith',
      hadithId: 'bukhari-1',
      collectionId: 'bukhari',
      bookName: 'Sahih al-Bukhari',
      bookNameUr: 'صحیح بخاری',
      hadithNumber: '1',
      reference: 'Sahih al-Bukhari · #1',
      arabicText: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
      includeArabic: params.hadithArabicEnabled,
      translationUr:
        'تمام اعمال کا دارومدار نیتوں پر ہے اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔',
      translationEn:
        'The reward of deeds depends upon the intentions and every person will get the reward according to what they have intended.',
      translationLang: params.hadithTranslationLang,
      grade: 'Sahih',
      gradeCategory: 'sahih',
    };
  }

  if (params.category === 'dua') {
    const syncDuas = getSyncBundledDuasDataset();
    const firstDua =
      syncDuas.items.find(
        (d) =>
          (d.ar.trim() || d.introAr?.trim()) &&
          (d.ur.trim() || d.en.trim())
      ) ?? syncDuas.items[0];
    if (firstDua) {
      return buildDuaCardPayload({
        dua: firstDua,
        categories: syncDuas.categories,
        subcategories: syncDuas.subcategories,
        translationLang: preferredLang === 'ur' ? 'ur' : 'en',
      });
    }
  }

  const sample = (SAMPLE_AYAHS['1'] ?? [])[0];
  return buildQuranCardPayload({
    surahId: 1,
    ayahNumber: sample?.n ?? 1,
    arabicText: sample?.ar ?? 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    translationUr:
      sample?.ur ?? 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    translationEn:
      sample?.en ??
      'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
    translationRoman: sample?.tr,
    urduEditionId: params.urduEdition,
    translationLang: preferredLang,
    translatorEn: 'Saheeh International',
    translatorUr: getUrduTranslationMeta(params.urduEdition).translatorUr,
  });
}
