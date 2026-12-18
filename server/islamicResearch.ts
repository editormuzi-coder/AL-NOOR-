import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export interface ScholarReference {
  id: string;
  type: 'quran' | 'hadith' | 'web' | 'scholarly';
  title: string;
  subtitle?: string;
  url?: string;
  sourceLabel: string;
}

export interface QuranMatch {
  surahNumber: number;
  surahName: string;
  surahArabic: string;
  surahUrdu: string;
  ayahNumber: number;
  verseKey: string;
  arabicIndoPak: string;
  arabicUthmani?: string;
  englishTranslation?: string;
  urduTranslation?: string;
  url: string;
  source: string;
}

export interface HadithMatch {
  id: string;
  collectionId: string;
  collectionName: string;
  bookNumber: number;
  chapterName: string;
  number: number;
  bookHadithNumber?: number;
  arabicNumber?: string;
  arabic: string;
  english: string;
  urdu: string;
  narrator: string;
  grade: string;
  gradeCategory: string;
  gradeBy: string;
  grades: Array<{ name: string; grade: string; source?: string }>;
  ref: string;
  url: string;
}

interface SurahMeta {
  id: number;
  name: string;
  arabic: string;
  urdu: string;
  meaning: string;
  ayahs: number;
  type: string;
  juz: number;
}

interface IndexedQuranVerse {
  surah: number;
  ayah: number;
  arabic: string;
  arNorm: string;
  arAlif: string;
}

interface IndexedHadithEntry {
  id: string;
  collectionId: string;
  collectionName: string;
  bookNumber: number;
  chapterName: string;
  number: number;
  bookHadithNumber?: number;
  arabicNumber?: string;
  ar: string;
  en: string;
  ur: string;
  narrator: string;
  grade: string;
  gradeCategory: string;
  gradeBy: string;
  grades: Array<{ name: string; grade: string; source?: string }>;
  ref: string;
  arNorm: string;
  enLower: string;
  urNorm: string;
}

interface RawHadithRow {
  id?: string;
  collectionId?: string;
  bookNumber?: number;
  chapterName?: string;
  number?: number;
  bookHadithNumber?: number;
  alternativeNumbers?: { arabicNumber?: string | number; bookHadithNumber?: number; sunnahIdInBook?: number };
  ar?: string;
  ur?: string;
  en?: string;
  narrator?: string;
  grade?: string;
  gradeCategory?: string;
  gradeBy?: string;
  grades?: Array<{ name: string; grade: string; source?: string }>;
  ref?: string;
}

const EXTERNAL_HEADERS = {
  'User-Agent': 'aistudio-build/1.0 (Al-Noor Islamic Research)',
  Accept: 'application/json',
};

const apiCache = new Map<string, { data: unknown; expiresAt: number }>();
const API_CACHE_TTL_MS = 1000 * 60 * 60 * 6;

function getApiCache<T>(key: string): T | null {
  const hit = apiCache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    apiCache.delete(key);
    return null;
  }
  return hit.data as T;
}

function setApiCache(key: string, data: unknown): void {
  if (apiCache.size > 800) {
    const first = apiCache.keys().next().value;
    if (first) apiCache.delete(first);
  }
  apiCache.set(key, { data, expiresAt: Date.now() + API_CACHE_TTL_MS });
}

export function normalizeArabicText(input: string, expandDaggerAlif = false): string {
  if (!input) return '';
  let s = input
    .replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640\u200B-\u200F\uFEFF]/g, '')
    .replace(/[\u0622\u0623\u0625\u0671\u0672]/g, 'ا')
    .replace(/\u0649|\u06CC|\u06D2/g, 'ي')
    .replace(/\u0629/g, 'ه')
    .replace(/\u0624/g, 'و')
    .replace(/\u0626/g, 'ي')
    .replace(/\u06A9/g, 'ك');

  s = expandDaggerAlif ? s.replace(/\u0670/g, 'ا') : s.replace(/\u0670/g, '');
  return s
    .replace(/[^\u0600-\u06FF0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeLatin(input: string): string[] {
  const stopWords = new Set([
    'the',
    'a',
    'an',
    'of',
    'in',
    'on',
    'at',
    'to',
    'for',
    'and',
    'or',
    'is',
    'are',
    'was',
    'were',
    'be',
    'with',
    'from',
    'by',
    'that',
    'this',
    'it',
    'what',
    'which',
    'who',
    'whom',
    'said',
    'say',
    'says',
    'narrated',
    'reported',
    'prophet',
    'messenger',
    'allah',
    'pbuh',
    'hadith',
    'ayah',
    'verse',
    'surah',
    'quran',
    'meaning',
    'about',
  ]);
  return input
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^['-]+|['-]+$/g, ''))
    .filter((t) => t.length >= 2 && !stopWords.has(t));
}

function tokenizeArabicOrUrdu(input: string): string[] {
  const stopWords = new Set(['في', 'من', 'عن', 'على', 'إلى', 'الى', 'ان', 'أن', 'ما', 'لا', 'قال', 'رسول', 'الله', 'صلي', 'وسلم', 'حدیث', 'حديث', 'ايت', 'آية', 'قرآن']);
  return normalizeArabicText(input, false)
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !stopWords.has(t));
}

// ---------------------------------------------------------------------------
// Quran Corpus Index
// ---------------------------------------------------------------------------
let quranSurahs: SurahMeta[] = [];
let quranVerses: IndexedQuranVerse[] = [];
let quranLookupMap = new Map<string, IndexedQuranVerse>();
let quranLoaded = false;

function ensureQuranLoaded(): void {
  if (quranLoaded) return;
  const surahsPath = path.join(ROOT_DIR, 'src/data/json/quran.json');
  const textPath = path.join(ROOT_DIR, 'public/data/quran-indopak.json');

  const metaJson = JSON.parse(fs.readFileSync(surahsPath, 'utf8')) as { surahs: SurahMeta[] };
  quranSurahs = metaJson.surahs || [];

  const textJson = JSON.parse(fs.readFileSync(textPath, 'utf8')) as string[][];
  const verses: IndexedQuranVerse[] = [];
  const map = new Map<string, IndexedQuranVerse>();

  for (let sIdx = 0; sIdx < textJson.length; sIdx += 1) {
    const surahNum = sIdx + 1;
    const ayahs = textJson[sIdx] || [];
    for (let aIdx = 0; aIdx < ayahs.length; aIdx += 1) {
      const ayahNum = aIdx + 1;
      const arabic = ayahs[aIdx] || '';
      const entry: IndexedQuranVerse = {
        surah: surahNum,
        ayah: ayahNum,
        arabic,
        arNorm: normalizeArabicText(arabic, false),
        arAlif: normalizeArabicText(arabic, true),
      };
      verses.push(entry);
      map.set(`${surahNum}:${ayahNum}`, entry);
    }
  }

  quranVerses = verses;
  quranLookupMap = map;
  quranLoaded = true;
}

function findSurahByNameOrNumber(raw: string): SurahMeta | undefined {
  ensureQuranLoaded();
  const trimmed = raw.trim();
  const asNum = Number(trimmed);
  if (Number.isInteger(asNum) && asNum >= 1 && asNum <= 114) {
    return quranSurahs.find((s) => s.id === asNum);
  }
  const clean = trimmed
    .toLowerCase()
    .replace(/^(surah|sura|surat|سورة|سورہ)\s+/i, '')
    .replace(/[^a-z0-9\u0600-\u06FF]/g, '');

  return quranSurahs.find((s) => {
    const enClean = s.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const arClean = normalizeArabicText(s.arabic).replace(/\s+/g, '');
    const urClean = normalizeArabicText(s.urdu).replace(/\s+/g, '');
    return enClean === clean || enClean.includes(clean) || arClean === clean || urClean === clean;
  });
}

async function fetchQuranVerseEditions(
  surah: number,
  ayah: number
): Promise<{ arabicUthmani?: string; english?: string; urdu?: string; source: string }> {
  const cacheKey = `alquran:${surah}:${ayah}`;
  const cached = getApiCache<{ arabicUthmani?: string; english?: string; urdu?: string; source: string }>(
    cacheKey
  );
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/quran-uthmani,en.sahih,ur.jalandhry`,
      { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = (await res.json()) as {
      data?: Array<{ edition?: { identifier?: string }; text?: string }>;
    };
    const rows = payload?.data || [];
    const uthmani = rows.find((r) => r.edition?.identifier === 'quran-uthmani')?.text?.trim();
    const english = rows.find((r) => r.edition?.identifier === 'en.sahih')?.text?.trim();
    const urdu = rows.find((r) => r.edition?.identifier === 'ur.jalandhry')?.text?.trim();
    const result = {
      arabicUthmani: uthmani,
      english,
      urdu,
      source: 'Verified Local Mushaf + AlQuran.cloud (Sahih International / Jalandhry)',
    };
    setApiCache(cacheKey, result);
    return result;
  } catch {
    return { source: 'Verified Local Mushaf (Quran IndoPak)' };
  }
}

async function searchQuranOnlineByPhrase(query: string, limit = 5): Promise<string[]> {
  const cacheKey = `qsearch:${query.toLowerCase()}`;
  const cached = getApiCache<string[]>(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://api.quran.com/api/v4/search?q=${encodeURIComponent(query)}&size=${limit}`,
      { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as {
      search?: { results?: Array<{ verse_key?: string }> };
    };
    const keys = (json?.search?.results || [])
      .map((r) => r.verse_key)
      .filter((k): k is string => Boolean(k && /^\d+:\d+$/.test(k)));
    setApiCache(cacheKey, keys);
    return keys;
  } catch {
    return [];
  }
}

export async function lookupQuran(params: {
  query?: string;
  surah?: number | string;
  ayah?: number;
  limit?: number;
}): Promise<{
  matches: QuranMatch[];
  totalLocalMatches: number;
  note?: string;
}> {
  ensureQuranLoaded();
  const limit = Math.min(Math.max(params.limit || 5, 1), 10);
  const candidateKeys: Array<{ key: string; score: number }> = [];
  let totalLocalMatches = 0;

  // 1. Explicit Surah & Ayah parameters
  if (params.surah !== undefined && params.surah !== null && String(params.surah).trim() !== '') {
    const surahMeta = findSurahByNameOrNumber(String(params.surah));
    if (surahMeta) {
      if (params.ayah && Number.isInteger(params.ayah) && params.ayah >= 1 && params.ayah <= surahMeta.ayahs) {
        candidateKeys.push({ key: `${surahMeta.id}:${params.ayah}`, score: 1000 });
        totalLocalMatches = 1;
      } else if (!params.query) {
        for (let a = 1; a <= Math.min(3, surahMeta.ayahs); a += 1) {
          candidateKeys.push({ key: `${surahMeta.id}:${a}`, score: 500 - a });
        }
        totalLocalMatches = surahMeta.ayahs;
      }
    }
  }

  const rawQuery = (params.query || '').trim();

  // 2. Check if query contains a "surah:ayah" pattern like 2:255 or 112:1
  if (rawQuery && candidateKeys.length === 0) {
    const colonMatch = rawQuery.match(/\b(\d{1,3})\s*:\s*(\d{1,3})\b/);
    if (colonMatch) {
      const s = Number(colonMatch[1]);
      const a = Number(colonMatch[2]);
      if (quranLookupMap.has(`${s}:${a}`)) {
        candidateKeys.push({ key: `${s}:${a}`, score: 1000 });
        totalLocalMatches = 1;
      }
    }
  }

  // 3. Check Arabic local search across all 6,236 ayahs
  if (rawQuery && candidateKeys.length === 0) {
    const qNorm = normalizeArabicText(rawQuery, false);
    const qAlif = normalizeArabicText(rawQuery, true);
    const hasArabicChars = /[\u0600-\u06FF]/.test(rawQuery);

    if (hasArabicChars && qNorm.length >= 4) {
      const exactHits: Array<{ key: string; score: number }> = [];
      for (const v of quranVerses) {
        if (
          v.arNorm.includes(qNorm) ||
          v.arAlif.includes(qNorm) ||
          v.arNorm.includes(qAlif) ||
          v.arAlif.includes(qAlif)
        ) {
          const isExactWhole = v.arNorm === qNorm || v.arAlif === qAlif;
          exactHits.push({ key: `${v.surah}:${v.ayah}`, score: isExactWhole ? 500 : 250 });
        }
      }

      if (exactHits.length > 0) {
        totalLocalMatches = exactHits.length;
        candidateKeys.push(...exactHits.slice(0, limit));
      } else {
        // Token overlap fallback for slight Arabic variations
        const tokens = tokenizeArabicOrUrdu(rawQuery);
        if (tokens.length >= 2) {
          const scored: Array<{ key: string; score: number }> = [];
          for (const v of quranVerses) {
            let hits = 0;
            for (const tok of tokens) {
              if (v.arNorm.includes(tok) || v.arAlif.includes(tok)) hits += 1;
            }
            if (hits >= Math.max(2, Math.ceil(tokens.length * 0.75))) {
              scored.push({ key: `${v.surah}:${v.ayah}`, score: hits * 30 });
            }
          }
          scored.sort((a, b) => b.score - a.score);
          totalLocalMatches = scored.length;
          candidateKeys.push(...scored.slice(0, limit));
        }
      }
    }
  }

  // 4. Online Quran.com search for English / Urdu / Transliteration / remaining Arabic
  if (rawQuery && candidateKeys.length === 0) {
    // Check famous surah names if the query is just asking about a surah name
    const directSurah = findSurahByNameOrNumber(rawQuery);
    if (directSurah && rawQuery.split(/\s+/).length <= 4) {
      for (let a = 1; a <= Math.min(4, directSurah.ayahs); a += 1) {
        candidateKeys.push({ key: `${directSurah.id}:${a}`, score: 120 - a });
      }
    } else {
      const onlineKeys = await searchQuranOnlineByPhrase(rawQuery, limit);
      for (let i = 0; i < onlineKeys.length; i += 1) {
        const key = onlineKeys[i];
        if (quranLookupMap.has(key)) {
          candidateKeys.push({ key, score: 100 - i * 5 });
        }
      }
    }
  }

  const dedupedKeys: string[] = [];
  const seen = new Set<string>();
  for (const item of candidateKeys) {
    if (!seen.has(item.key)) {
      seen.add(item.key);
      dedupedKeys.push(item.key);
    }
    if (dedupedKeys.length >= limit) break;
  }

  const matches: QuranMatch[] = await Promise.all(
    dedupedKeys.map(async (key) => {
      const v = quranLookupMap.get(key)!;
      const meta = quranSurahs.find((s) => s.id === v.surah)!;
      const editions = await fetchQuranVerseEditions(v.surah, v.ayah);
      return {
        surahNumber: v.surah,
        surahName: meta.name,
        surahArabic: meta.arabic,
        surahUrdu: meta.urdu,
        ayahNumber: v.ayah,
        verseKey: key,
        arabicIndoPak: v.arabic,
        arabicUthmani: editions.arabicUthmani,
        englishTranslation: editions.english,
        urduTranslation: editions.urdu,
        url: `https://quran.com/${v.surah}/${v.ayah}`,
        source: editions.source,
      };
    })
  );

  return {
    matches,
    totalLocalMatches: totalLocalMatches || matches.length,
    note:
      totalLocalMatches > limit
        ? `Found ${totalLocalMatches} verses matching this Arabic phrase in the Quran; showing top ${matches.length}.`
        : matches.length === 0
          ? 'No verified matching Quranic verse found for this exact phrase. Note: Many well-known Islamic sayings are Hadith, not Quran.'
          : undefined,
  };
}

// ---------------------------------------------------------------------------
// Hadith Corpus Index (All 9 Local Collections)
// ---------------------------------------------------------------------------
interface CollectionConfig {
  id: string;
  name: string;
  sunnahSlug: string;
  chunkCount: number;
  priorityBoost: number;
}

const COLLECTION_CONFIGS: CollectionConfig[] = [
  { id: 'bukhari', name: 'Sahih al-Bukhari', sunnahSlug: 'bukhari', chunkCount: 13, priorityBoost: 8 },
  { id: 'muslim', name: 'Sahih Muslim', sunnahSlug: 'muslim', chunkCount: 13, priorityBoost: 8 },
  { id: 'nawawi', name: '40 Hadith Nawawi', sunnahSlug: 'nawawi40', chunkCount: 1, priorityBoost: 6 },
  { id: 'abudawud', name: 'Sunan Abu Dawood', sunnahSlug: 'abudawud', chunkCount: 9, priorityBoost: 4 },
  { id: 'tirmidhi', name: 'Jami at-Tirmidhi', sunnahSlug: 'tirmidhi', chunkCount: 7, priorityBoost: 4 },
  { id: 'nasai', name: "Sunan an-Nasa'i", sunnahSlug: 'nasai', chunkCount: 10, priorityBoost: 4 },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', sunnahSlug: 'ibnmajah', chunkCount: 8, priorityBoost: 4 },
  { id: 'mishkat', name: 'Mishkat al-Masabih', sunnahSlug: 'mishkat', chunkCount: 8, priorityBoost: 2 },
  { id: 'ahmad', name: 'Musnad Ahmad', sunnahSlug: 'ahmad', chunkCount: 45, priorityBoost: 1 },
];

const hadithEntries: IndexedHadithEntry[] = [];
const hadithByCollectionAndNum = new Map<string, IndexedHadithEntry[]>();
let hadithLoadPromise: Promise<void> | null = null;
let hadithLoaded = false;

function indexCollectionSync(cfg: CollectionConfig): void {
  const dir = path.join(ROOT_DIR, 'public/data/hadith', cfg.id);
  if (!fs.existsSync(dir)) return;

  for (let c = 0; c < cfg.chunkCount; c += 1) {
    const chunkPath = path.join(dir, `chunk-${c}.json`);
    if (!fs.existsSync(chunkPath)) continue;
    const raw = JSON.parse(fs.readFileSync(chunkPath, 'utf8')) as RawHadithRow[];
    for (const row of raw) {
      const num = Number(row.number || 0);
      const bookNum =
        typeof row.bookHadithNumber === 'number'
          ? row.bookHadithNumber
          : typeof row.alternativeNumbers?.bookHadithNumber === 'number'
            ? row.alternativeNumbers.bookHadithNumber
            : undefined;
      const arabicNumber =
        row.alternativeNumbers?.arabicNumber !== undefined && row.alternativeNumbers?.arabicNumber !== null
          ? String(row.alternativeNumbers.arabicNumber).trim()
          : undefined;
      const ar = row.ar || '';
      const en = row.en || '';
      const ur = row.ur || '';

      const entry: IndexedHadithEntry = {
        id: row.id || `${cfg.id}-${num}`,
        collectionId: cfg.id,
        collectionName: cfg.name,
        bookNumber: Number(row.bookNumber || 0),
        chapterName: row.chapterName || '',
        number: num,
        bookHadithNumber: bookNum,
        arabicNumber,
        ar,
        en,
        ur,
        narrator: row.narrator || '',
        grade: row.grade || '',
        gradeCategory: row.gradeCategory || 'other',
        gradeBy: row.gradeBy || '',
        grades: Array.isArray(row.grades) ? row.grades.slice(0, 4) : [],
        ref: row.ref || `${cfg.name} · Hadith #${num}`,
        arNorm: normalizeArabicText(ar, false),
        enLower: en.toLowerCase(),
        urNorm: normalizeArabicText(ur, false),
      };

      hadithEntries.push(entry);

      const addKey = (k: string) => {
        const arr = hadithByCollectionAndNum.get(k);
        if (arr) arr.push(entry);
        else hadithByCollectionAndNum.set(k, [entry]);
      };
      if (num > 0) addKey(`${cfg.id}:${num}`);
      if (bookNum && bookNum > 0 && bookNum !== num) addKey(`${cfg.id}:${bookNum}`);
      const arInt = arabicNumber ? parseInt(arabicNumber, 10) : 0;
      if (arInt > 0 && arInt !== num && arInt !== bookNum) addKey(`${cfg.id}:${arInt}`);
    }
  }
}

export function warmUpIslamicCorpora(): Promise<void> {
  ensureQuranLoaded();
  if (hadithLoaded) return Promise.resolve();
  if (hadithLoadPromise) return hadithLoadPromise;

  hadithLoadPromise = (async () => {
    const started = Date.now();
    for (const cfg of COLLECTION_CONFIGS) {
      indexCollectionSync(cfg);
      // Yield back to the event loop between collections so HTTP server stays responsive
      await new Promise((r) => setImmediate(r));
    }
    hadithLoaded = true;
    console.log(
      `[Al-Noor Research] Indexed ${quranVerses.length} Quran Ayahs and ${hadithEntries.length} Hadiths in ${Date.now() - started}ms`
    );
  })();

  return hadithLoadPromise;
}

export function resolveCollectionId(raw?: string): string | undefined {
  if (!raw) return undefined;
  const s = raw.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]/g, '');
  if (!s) return undefined;
  if (s.includes('bukhari') || s.includes('بخار')) return 'bukhari';
  if (s.includes('muslim') || s.includes('مسلم')) return 'muslim';
  if (s.includes('dawood') || s.includes('dawud') || s.includes('داود') || s.includes('داؤد')) return 'abudawud';
  if (s.includes('tirmidhi') || s.includes('termizi') || s.includes('ترمذ')) return 'tirmidhi';
  if (s.includes('nasai') || s.includes('nisai') || s.includes('نسائ')) return 'nasai';
  if (s.includes('majah') || s.includes('ماج')) return 'ibnmajah';
  if (s.includes('mishkat') || s.includes('مشكاة') || s.includes('مشکو')) return 'mishkat';
  if (s.includes('ahmad') || s.includes('ahmed') || s.includes('احمد') || s.includes('أحمد')) return 'ahmad';
  if (s.includes('nawawi') || s.includes('arbaeen') || s.includes('اربعين') || s.includes('نووي')) return 'nawawi';
  return undefined;
}

function formatHadithMatch(entry: IndexedHadithEntry): HadithMatch {
  const cfg = COLLECTION_CONFIGS.find((c) => c.id === entry.collectionId);
  const slug = cfg?.sunnahSlug || entry.collectionId;

  // Muslim on sunnah.com indexes by Fu'ad Abdul-Baqi arabicNumber (e.g. 223, 1907) or international #
  const sunnahNum =
    entry.collectionId === 'muslim' && entry.arabicNumber
      ? entry.arabicNumber
      : entry.number;
  const url = `https://sunnah.com/${slug}:${sunnahNum}`;

  let gradeLabel = entry.grade;
  let gradeBy = entry.gradeBy;

  if (!gradeLabel || gradeLabel === 'درجہ الگ سے دستیاب نہیں' || entry.gradeCategory === 'other') {
    if (entry.collectionId === 'bukhari') {
      gradeLabel = 'Sahih (by consensus on Sahih al-Bukhari)';
      gradeBy = gradeBy || 'Classical Hadith Consensus';
    } else if (entry.collectionId === 'muslim') {
      gradeLabel =
        entry.bookNumber === 0
          ? 'Sahih Muslim Introduction (Muqaddimah — inspect chain individually; not blanket marfu Sahih)'
          : 'Sahih (by consensus on Sahih Muslim)';
      gradeBy = gradeBy || 'Classical Hadith Consensus';
    } else {
      gradeLabel = 'Ungraded in local archive (requires scholar/web verification)';
      gradeBy = gradeBy || 'Not graded in dataset';
    }
  }

  return {
    id: entry.id,
    collectionId: entry.collectionId,
    collectionName: entry.collectionName,
    bookNumber: entry.bookNumber,
    chapterName: entry.chapterName,
    number: entry.number,
    bookHadithNumber: entry.bookHadithNumber,
    arabicNumber: entry.arabicNumber,
    arabic: entry.ar,
    english: entry.en.slice(0, 1200),
    urdu: entry.ur.slice(0, 1200),
    narrator: entry.narrator,
    grade: gradeLabel,
    gradeCategory: entry.gradeCategory,
    gradeBy,
    grades: entry.grades,
    ref: entry.ref,
    url,
  };
}

export async function lookupHadith(params: {
  query?: string;
  collection?: string;
  hadithNumber?: number;
  limit?: number;
}): Promise<{
  matches: HadithMatch[];
  note?: string;
}> {
  await warmUpIslamicCorpora();
  const limit = Math.min(Math.max(params.limit || 5, 1), 8);
  const collectionFilter = resolveCollectionId(params.collection);

  // 1. Direct lookup by collection + number
  if (params.hadithNumber && Number.isFinite(params.hadithNumber) && params.hadithNumber > 0) {
    if (collectionFilter) {
      const exactList = hadithByCollectionAndNum.get(`${collectionFilter}:${Math.floor(params.hadithNumber)}`) || [];
      if (exactList.length > 0) {
        return {
          matches: exactList.slice(0, limit).map(formatHadithMatch),
        };
      }
      return {
        matches: [],
        note: `No Hadith #${params.hadithNumber} found in local ${collectionFilter} archive.`,
      };
    }

    // If user asked for a bare number with NO collection specified, flag the ambiguity explicitly!
    return {
      matches: [],
      note: `Hadith #${params.hadithNumber} is ambiguous without a collection name. Different books (Bukhari, Muslim, Abu Dawood, Tirmidhi, etc.) and different editions use separate numbering systems. Clarify which collection is meant.`,
    };
  }

  const rawQuery = (params.query || '').trim();
  if (!rawQuery) {
    return { matches: [], note: 'Provide search keywords, Arabic/Urdu text, or a collection + number.' };
  }

  // Check if query naturally embeds "Collection Number" like "Bukhari 1" or "Muslim 1907"
  const refNumMatch = rawQuery.match(
    /\b(bukhari|muslim|abudawud|abu\s*dawood|tirmidhi|nasai|nasa'i|ibn\s*majah|ahmad|mishkat|nawawi)\b\s*(?:hadith|no\.?|number|#|:)?\s*(\d{1,5})\b/i
  );
  if (refNumMatch) {
    const col = resolveCollectionId(refNumMatch[1]);
    const num = Number(refNumMatch[2]);
    if (col && num > 0) {
      const exactList = hadithByCollectionAndNum.get(`${col}:${num}`) || [];
      if (exactList.length > 0) {
        return {
          matches: exactList.slice(0, limit).map(formatHadithMatch),
        };
      }
    }
  }

  const hasArabicOrUrdu = /[\u0600-\u06FF]/.test(rawQuery);
  const qArNorm = normalizeArabicText(rawQuery, false);
  const arTokens = hasArabicOrUrdu ? tokenizeArabicOrUrdu(rawQuery) : [];
  const latTokens = tokenizeLatin(rawQuery);
  const queryLower = rawQuery.toLowerCase();

  const scored: Array<{ entry: IndexedHadithEntry; score: number }> = [];
  const cfgBoost = new Map(COLLECTION_CONFIGS.map((c) => [c.id, c.priorityBoost]));

  for (const h of hadithEntries) {
    if (collectionFilter && h.collectionId !== collectionFilter) continue;

    let score = 0;

    if (hasArabicOrUrdu && qArNorm.length >= 5) {
      if (h.arNorm.includes(qArNorm) || h.urNorm.includes(qArNorm)) {
        score += 120;
      } else if (arTokens.length >= 2) {
        let arHits = 0;
        for (const tok of arTokens) {
          if (h.arNorm.includes(tok) || h.urNorm.includes(tok)) arHits += 1;
        }
        const ratio = arHits / arTokens.length;
        if (arHits >= 2 && ratio >= 0.65) {
          score += arHits * 20 + Math.round(ratio * 25);
        }
      }
    }

    if (latTokens.length > 0 && h.enLower) {
      if (queryLower.length >= 8 && h.enLower.includes(queryLower)) {
        score += 110;
      } else {
        let latHits = 0;
        for (const tok of latTokens) {
          if (h.enLower.includes(tok)) latHits += 1;
        }
        const minNeeded = latTokens.length === 1 ? 1 : Math.max(2, Math.ceil(latTokens.length * 0.6));
        if (latHits >= minNeeded) {
          score += latHits * 18 + (latHits === latTokens.length ? 30 : 0);
        }
      }
    }

    if (score > 0) {
      // Bonus if graded Sahih/Hasan rather than Daif on general topic queries
      if (h.gradeCategory === 'sahih' || h.collectionId === 'bukhari' || (h.collectionId === 'muslim' && h.bookNumber !== 0)) {
        score += 8;
      } else if (h.gradeCategory === 'daif') {
        score -= 2;
      }
      score += cfgBoost.get(h.collectionId) || 0;
      scored.push({ entry: h, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.entry.number - b.entry.number);

  const top = scored.slice(0, limit).map((s) => formatHadithMatch(s.entry));
  return {
    matches: top,
    note:
      top.length === 0
        ? 'No matching Hadith found in the 9 local verified collections. Try shorter/root Arabic or English keywords, or use Google Search to check classical compilations or verify if the narration is weak/fabricated.'
        : undefined,
  };
}

export function isSafeHttpUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function cleanSearchPhrase(raw: string): string {
  return raw
    .replace(
      /^(?:which\s+(?:surah|ayah|verse|hadith|book|chapter)(?:\s+and\s+(?:surah|ayah|verse|number|book))?\s*(?:says|contains|mentions|is|has|about)?|identify\s+this\s+hadith(?:\s+and\s+its\s+authenticity)?|find\s+(?:the|a)\s+hadith\s*(?:mentioning|about)?|verify|give\s+me\s+(?:the\s+)?(?:exact\s+)?(?:arabic|reference|grading|hadith|verse)[^:]*?:?)\s*/i,
      ''
    )
    .replace(/\b(?:with\s+book\s+and\s+number|and\s+give\s+its\s+(?:topic|grading|reference).*|in\s+quran|arabic\s+phrase)\b/gi, '')
    .replace(/[?"'“”‘’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function expandHadithSearchVariants(phrase: string): string[] {
  const variants = [phrase];
  const lower = phrase.toLowerCase();
  if (lower.includes('intentions') || lower.includes('binniyat')) {
    variants.push('depends upon the intentions');
  }
  if (lower.includes('cleanliness') && lower.includes('faith')) {
    variants.push('purification is half of faith');
  }
  if (lower.includes('five pillars')) {
    variants.push('islam is built upon five');
  }
  if (lower.includes('anger') || lower.includes('angry')) {
    variants.push('do not become angry');
    variants.push('controls himself at the time of anger');
  }
  return variants;
}

export async function presearchIslamicKnowledge(message: string): Promise<{
  quranMatches: QuranMatch[];
  hadithMatches: HadithMatch[];
  ambiguousBareNumber?: number;
  summaryText: string;
}> {
  await warmUpIslamicCorpora();
  const trimmed = message.trim();
  const quranMatches: QuranMatch[] = [];
  const hadithMatches: HadithMatch[] = [];
  const seenQuran = new Set<string>();
  const seenHadith = new Set<string>();

  const pushQuran = (list: QuranMatch[]) => {
    for (const m of list) {
      if (!seenQuran.has(m.verseKey)) {
        seenQuran.add(m.verseKey);
        quranMatches.push(m);
      }
    }
  };
  const pushHadith = (list: HadithMatch[]) => {
    for (const m of list) {
      if (!seenHadith.has(m.id)) {
        seenHadith.add(m.id);
        hadithMatches.push(m);
      }
    }
  };

  // Detect ambiguous bare Hadith number without collection name (e.g., "Is Hadith number 45 authentic?")
  const bareNumMatch = trimmed.match(/\bhadith\s*(?:number|no\.?|#)?\s*(\d{1,5})\b/i);
  const resolvedCol = resolveCollectionId(trimmed);
  let ambiguousBareNumber: number | undefined;
  if (bareNumMatch && !resolvedCol) {
    ambiguousBareNumber = Number(bareNumMatch[1]);
  }

  // Extract Arabic phrase or quoted phrase if present
  const arabicSpan = trimmed.match(/[\u0600-\u06FF\s]{5,}/)?.[0]?.trim();
  const quotedSpan = trimmed.match(/["“']([^"”']{4,})["”']/)?.[1]?.trim();
  const cleanedPhrase = cleanSearchPhrase(quotedSpan || trimmed);

  const likelyQuran =
    /quran|surah|ayah|verse|آیت|سورت|قرآن|\d+:\d+/i.test(trimmed) || Boolean(arabicSpan);
  const likelyHadith =
    /hadith|hadees|sunnah|bukhari|muslim|tirmidhi|dawood|dawud|nasai|majah|ahmad|mishkat|nawawi|authentic|sahih|daif|weak|fabricated|حدیث|صحیح/i.test(
      trimmed
    ) || Boolean(quotedSpan || arabicSpan);

  const tasks: Promise<void>[] = [];

  // 1. Quran pre-search
  if (likelyQuran) {
    tasks.push(
      (async () => {
        if (arabicSpan) {
          const res = await lookupQuran({ query: arabicSpan, limit: 4 });
          pushQuran(res.matches);
        }
        if (quranMatches.length === 0 && cleanedPhrase.length >= 4) {
          const res = await lookupQuran({ query: cleanedPhrase, limit: 4 });
          pushQuran(res.matches);
        }
      })()
    );
  }

  // 2. Hadith pre-search (only if not ambiguous bare number)
  if (!ambiguousBareNumber && (likelyHadith || resolvedCol)) {
    tasks.push(
      (async () => {
        if (resolvedCol) {
          const colNumMatch = trimmed.match(/(?:hadith|no\.?|number|#|:)?\s*(\d{1,5})\b/i);
          if (colNumMatch) {
            const res = await lookupHadith({
              collection: resolvedCol,
              hadithNumber: Number(colNumMatch[1]),
              limit: 3,
            });
            pushHadith(res.matches);
          }
        }
        if (hadithMatches.length === 0 && arabicSpan) {
          const res = await lookupHadith({ query: arabicSpan, collection: resolvedCol, limit: 3 });
          pushHadith(res.matches);
        }
        if (hadithMatches.length === 0 && cleanedPhrase.length >= 4) {
          for (const variant of expandHadithSearchVariants(cleanedPhrase)) {
            const res = await lookupHadith({ query: variant, collection: resolvedCol, limit: 3 });
            pushHadith(res.matches);
            if (hadithMatches.length >= 2) break;
          }
        }
      })()
    );
  }

  await Promise.all(tasks);

  const lines: string[] = [];
  if (ambiguousBareNumber) {
    lines.push(
      `AMBIGUOUS_BARE_HADITH_NUMBER: User asked about Hadith #${ambiguousBareNumber} without naming any Hadith collection. Do NOT guess a collection; explain that numbering varies by collection and edition, and ask which book they mean.`
    );
  }
  if (quranMatches.length > 0) {
    lines.push('VERIFIED QURAN MATCHES:');
    for (const q of quranMatches.slice(0, 4)) {
      lines.push(
        `- Surah ${q.surahName} (${q.verseKey}) | URL: ${q.url}\n  Arabic: ${q.arabicUthmani || q.arabicIndoPak}\n  English: ${q.englishTranslation || ''}\n  Urdu: ${q.urduTranslation || ''}`
      );
    }
  } else if (likelyQuran) {
    lines.push(
      'QURAN CHECK: 0 matching Quran verses found locally or via Quran.com search for this exact phrase.'
    );
  }

  if (hadithMatches.length > 0) {
    lines.push('VERIFIED HADITH MATCHES:');
    for (const h of hadithMatches.slice(0, 3)) {
      const parts = [`#${h.number}`];
      if (h.arabicNumber) parts.push(`Arabic/Abdul-Baqi #${h.arabicNumber}`);
      if (h.bookHadithNumber && h.bookHadithNumber !== h.number) {
        parts.push(`In-book #${h.bookHadithNumber}`);
      }
      const numNote = parts.join(' / ');
      lines.push(
        `- ${h.collectionName} ${numNote} | Book ${h.bookNumber}: ${h.chapterName} | Grade: ${h.grade} (${h.gradeBy}) | URL: ${h.url}\n  Arabic: ${h.arabic.slice(0, 500)}\n  English: ${h.english.slice(0, 500)}`
      );
    }
  }

  return {
    quranMatches,
    hadithMatches,
    ambiguousBareNumber,
    summaryText: lines.join('\n'),
  };
}

