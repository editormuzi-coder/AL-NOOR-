import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { warmUpIslamicCorpora } from './server/islamicResearch.ts';
import { generateScholarResponse, type IncomingChatTurn } from './server/scholarAgent.ts';
import {
  analyzeTajweedOnServer,
  BUILTIN_QURAN_ASR_MODEL,
  isTajweedModelCachedOnDisk,
  warmUpTajweedModel,
} from './server/tajweedAnalyzer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

async function createServer() {
  const app = express();

  // Enable cross-origin requests from Android APK / WebView shells (file://, capacitor://, localhost)
  app.use('/api', (req: Request, res: Response, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const configured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
    res.json({ ok: true, model: MODEL_NAME, configured });
  });

  // In-memory cache for external Quran translations, Tafseer texts, and official audio catalogs
  const quranExternalCache = new Map<string, { data: unknown; expiresAt: number }>();
  const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours
  const EXTERNAL_HEADERS = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
    Accept: 'application/json,text/html;q=0.9,*/*;q=0.8',
  };

  function getCachedExternal<T>(key: string): T | null {
    const hit = quranExternalCache.get(key);
    if (!hit) return null;
    if (Date.now() > hit.expiresAt) {
      quranExternalCache.delete(key);
      return null;
    }
    return hit.data as T;
  }

  function setCachedExternal(key: string, data: unknown): void {
    if (quranExternalCache.size > 600) {
      const oldestKey = quranExternalCache.keys().next().value;
      if (oldestKey) quranExternalCache.delete(oldestKey);
    }
    quranExternalCache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  }

  function decodeHtmlEntities(input: string): string {
    return input
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;|&#8217;|&#8216;/gi, "'")
      .replace(/&#8220;|&#8221;/gi, '"')
      .replace(/&#8211;|&ndash;|&#8212;|&mdash;/gi, '–')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
      .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCharCode(parseInt(hex, 16)));
  }

  function htmlToParagraphs(rawHtml: string): string[] {
    if (!rawHtml) return [];
    const withBreaks = rawHtml
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\/\s*(?:p|div|li|h[1-6]|blockquote)\s*>/gi, '\n\n')
      .replace(/<\s*li[^>]*>/gi, '• ')
      .replace(/<[^>]+>/g, '');
    const decoded = decodeHtmlEntities(withBreaks);
    return decoded
      .split(/\n{2,}/)
      .map((p) => p.replace(/[ \t]+/g, ' ').replace(/\n+/g, '\n').trim())
      .filter((p) => p.length > 0);
  }

  function extractTafheemAyahTextAndFootnotes(rawHtml: string): {
    text: string;
    footnotes: number[];
  } {
    const footnotes: number[] = [];
    const footnoteSet = new Set<number>();
    const replaced = rawHtml.replace(
      /<button[^>]*data-footnote=["'](\d+)["'][^>]*>[\s\S]*?<\/button>/gi,
      (_m, numStr) => {
        const num = Number(numStr);
        if (Number.isFinite(num) && num > 0 && !footnoteSet.has(num)) {
          footnoteSet.add(num);
          footnotes.push(num);
        }
        return ` [${num}]`;
      }
    );
    const cleaned = decodeHtmlEntities(replaced.replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ')
      .replace(/\s+([،۔.,;?!])/g, '$1')
      .trim();
    return { text: cleaned, footnotes };
  }

  function parseVerseRangeFromMap(
    fallbackKey: string,
    versesMap?: Record<string, unknown> | null
  ): { startAyah: number; endAyah: number } {
    const nums: number[] = [];
    if (versesMap && typeof versesMap === 'object') {
      for (const k of Object.keys(versesMap)) {
        const part = Number(k.split(':')[1]);
        if (Number.isFinite(part) && part > 0) nums.push(part);
      }
    }
    if (nums.length > 0) {
      return { startAyah: Math.min(...nums), endAyah: Math.max(...nums) };
    }
    const single = Number(fallbackKey.split(':')[1]) || 1;
    return { startAyah: single, endAyah: single };
  }

  app.get('/api/quran/translation/:edition/:surah', async (req: Request, res: Response) => {
    const edition = String(req.params.edition || '').trim();
    const surah = Number(req.params.surah);
    if (!Number.isInteger(surah) || surah < 1 || surah > 114) {
      res.status(400).json({ error: 'Invalid surah number (expected 1-114).' });
      return;
    }

    const allowedEditions = new Set([
      'ur.jalandhry',
      'urdu_junagarhi',
      'ur.taqiusmani',
      'ur.maududi',
      'ur.kanzuliman',
      'en.sahih',
    ]);
    if (!allowedEditions.has(edition)) {
      res.status(400).json({ error: 'Unsupported translation edition.' });
      return;
    }

    const cacheKey = `tr:${edition}:${surah}`;
    const cached = getCachedExternal(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      let payload: {
        edition: string;
        surah: number;
        version?: string;
        source?: string;
        ayahs: Array<{ ayah: number; text: string; footnotes?: string; footnoteNumbers?: number[] }>;
      };

      if (edition === 'urdu_junagarhi') {
        const r = await fetch(
          `https://quranenc.com/api/v1/translation/sura/urdu_junagarhi/${surah}`,
          { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
        );
        if (!r.ok) throw new Error(`QuranEnc HTTP ${r.status}`);
        const json = (await r.json()) as {
          result?: Array<{ aya: string; translation: string; footnotes?: string }>;
        };
        const list = Array.isArray(json?.result) ? json.result : [];
        payload = {
          edition,
          surah,
          version: '1.1.3',
          source: 'QuranEnc (Rowwad Translation Center)',
          ayahs: list.map((item) => ({
            ayah: Number(item.aya),
            text: String(item.translation || '').trim(),
            footnotes: item.footnotes ? String(item.footnotes).trim() : undefined,
          })),
        };
      } else if (edition === 'ur.taqiusmani') {
        const r = await fetch(
          `https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/urd-muhammadtaqiusm/${surah}.json`,
          { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
        );
        if (!r.ok) throw new Error(`Aasan Tarjuma source HTTP ${r.status}`);
        const json = (await r.json()) as {
          chapter?: Array<{ verse: number; text: string }>;
        };
        const list = Array.isArray(json?.chapter) ? json.chapter : [];
        payload = {
          edition,
          surah,
          source: 'Aasan Tarjuma-e-Quran (Mufti Muhammad Taqi Usmani)',
          ayahs: list.map((item) => ({
            ayah: Number(item.verse),
            text: String(item.text || '').trim(),
          })),
        };
      } else if (edition === 'ur.maududi') {
        let builtAyahs: Array<{
          ayah: number;
          text: string;
          footnoteNumbers?: number[];
        }> = [];
        let sourceLabel = 'Tafheem-ul-Quran (tafheemulquran.net)';
        if (surah !== 1) {
          try {
            const r = await fetch(
              `https://tafheemulquran.net/api/v1/ayah_translations?surah_id=${surah}&translation_version_id=1`,
              { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(10000) }
            );
            if (r.ok) {
              const rows = (await r.json()) as Array<{
                ayah_number: number;
                translation: string;
              }>;
              if (Array.isArray(rows) && rows.length > 0) {
                builtAyahs = rows.map((row) => {
                  const parsed = extractTafheemAyahTextAndFootnotes(row.translation || '');
                  return {
                    ayah: Number(row.ayah_number),
                    text: parsed.text,
                    footnoteNumbers: parsed.footnotes,
                  };
                });
              }
            }
          } catch {
            // Fallback to AlQuran Cloud ur.maududi below
          }
        }

        if (builtAyahs.length === 0) {
          const r = await fetch(
            `https://api.alquran.cloud/v1/surah/${surah}/ur.maududi`,
            { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
          );
          if (!r.ok) throw new Error(`Maududi fallback HTTP ${r.status}`);
          const json = (await r.json()) as {
            data?: { ayahs?: Array<{ numberInSurah: number; text: string }> };
          };
          const list = json?.data?.ayahs ?? [];
          sourceLabel = 'AlQuran Cloud (ur.maududi)';
          builtAyahs = list.map((a) => ({
            ayah: Number(a.numberInSurah),
            text: String(a.text || '').trim(),
          }));
        }

        payload = {
          edition,
          surah,
          source: sourceLabel,
          ayahs: builtAyahs,
        };
      } else {
        const r = await fetch(
          `https://api.alquran.cloud/v1/surah/${surah}/${encodeURIComponent(edition)}`,
          { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
        );
        if (!r.ok) throw new Error(`AlQuran Cloud HTTP ${r.status}`);
        const json = (await r.json()) as {
          data?: { ayahs?: Array<{ numberInSurah: number; text: string }> };
        };
        const list = json?.data?.ayahs ?? [];
        payload = {
          edition,
          surah,
          source: 'AlQuran Cloud',
          ayahs: list.map((a) => ({
            ayah: Number(a.numberInSurah),
            text: String(a.text || '').trim(),
          })),
        };
      }

      if (payload.ayahs.length > 0) {
        setCachedExternal(cacheKey, payload);
      }
      res.json(payload);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load Quran translation';
      res.status(502).json({ error: msg });
    }
  });

  app.get('/api/quran/tafseer/:collection/:surah', async (req: Request, res: Response) => {
    const collection = String(req.params.collection || '').trim();
    const surah = Number(req.params.surah);
    const langParam = String(req.query.lang || 'ur') === 'en' ? 'en' : 'ur';

    if (!Number.isInteger(surah) || surah < 1 || surah > 114) {
      res.status(400).json({ error: 'Invalid surah number (expected 1-114).' });
      return;
    }

    const cacheKey = `taf:${collection}:${langParam}:${surah}`;
    const cached = getCachedExternal(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      if (collection === 'bayan-ul-quran') {
        if (langParam === 'en') {
          res.status(404).json({
            error: 'Bayan-ul-Quran written Tafseer is only available in Urdu.',
          });
          return;
        }
        const r = await fetch(
          `https://api.quran.com/api/v4/tafsirs/159/by_chapter/${surah}?per_page=300`,
          { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(14000) }
        );
        if (!r.ok) throw new Error(`Quran.com Bayan-ul-Quran HTTP ${r.status}`);
        const json = (await r.json()) as {
          tafsirs?: Array<{
            verse_key: string;
            text: string;
            verses?: Record<string, unknown>;
          }>;
        };
        const entries = (json?.tafsirs ?? []).map((item) => {
          const range = parseVerseRangeFromMap(item.verse_key, item.verses);
          return {
            verseKey: item.verse_key,
            startAyah: range.startAyah,
            endAyah: range.endAyah,
            paragraphs: htmlToParagraphs(item.text || ''),
          };
        });
        const payload = {
          collection,
          surah,
          language: 'ur',
          source: 'api.quran.com (Tafsir 159 — Dr. Israr Ahmad)',
          audioAvailable: true,
          entries,
        };
        setCachedExternal(cacheKey, payload);
        res.json(payload);
        return;
      }

      if (collection === 'maariful-quran') {
        if (langParam === 'ur') {
          res.status(404).json({
            error: 'Maariful-Quran is only available in English here (no Urdu digital edition).',
          });
          return;
        }
        const r = await fetch(
          `https://api.quran.com/api/v4/tafsirs/168/by_chapter/${surah}?per_page=300`,
          { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(14000) }
        );
        if (!r.ok) throw new Error(`Quran.com Maariful-Quran HTTP ${r.status}`);
        const json = (await r.json()) as {
          tafsirs?: Array<{
            verse_key: string;
            text: string;
            verses?: Record<string, unknown>;
          }>;
        };
        const entries = (json?.tafsirs ?? []).map((item) => {
          const range = parseVerseRangeFromMap(item.verse_key, item.verses);
          return {
            verseKey: item.verse_key,
            startAyah: range.startAyah,
            endAyah: range.endAyah,
            paragraphs: htmlToParagraphs(item.text || ''),
          };
        });
        const payload = {
          collection,
          surah,
          language: 'en',
          requestedLanguage: langParam,
          urduAvailable: false,
          source: 'api.quran.com (Tafsir 168) & islamicdatabase.org',
          officialReferenceUrl: 'https://www.islamicdatabase.org/book/export/html/133',
          entries,
        };
        setCachedExternal(cacheKey, payload);
        res.json(payload);
        return;
      }

      if (collection === 'tafheem-ul-quran') {
        if (langParam === 'en') {
          res.status(404).json({
            error: 'Tafheem-ul-Quran commentary notes are only available in Urdu here.',
          });
          return;
        }
        const [ayahRes, fnRes, introRes] = await Promise.all([
          fetch(
            `https://tafheemulquran.net/api/v1/ayah_translations?surah_id=${surah}&translation_version_id=1`,
            { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
          ),
          fetch(
            `https://tafheemulquran.net/api/v1/tafseer/surah/${surah}/footnotes`,
            { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
          ),
          fetch(
            `https://tafheemulquran.net/api/v1/special_texts?surah_id=${surah}`,
            { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
          ),
        ]);

        const ayahRows = ayahRes.ok
          ? ((await ayahRes.json()) as Array<{ ayah_number: number; translation: string }>)
          : [];
        const fnRows = fnRes.ok
          ? ((await fnRes.json()) as Array<{
              footnote_number: number;
              tafseer_version_id: number;
              content: string;
            }>)
          : [];
        const specialJson = introRes.ok
          ? ((await introRes.json()) as {
              introduction?: { urdu?: string; english?: string };
            })
          : {};

        const footnotesByNumber: Record<number, string[]> = {};
        for (const fn of fnRows) {
          if (fn.tafseer_version_id === 1 || !footnotesByNumber[fn.footnote_number]) {
            footnotesByNumber[fn.footnote_number] = htmlToParagraphs(fn.content || '');
          }
        }

        let entries: Array<{
          verseKey: string;
          startAyah: number;
          endAyah: number;
          footnoteNumbers: number[];
          paragraphs: string[];
        }> = [];

        if (surah === 1) {
          // Surah 1 Mushaf alignment: Ayah 1 = Bismillah (footnote 1), rows 1..5 -> Ayahs 2..6, rows 6+7 -> Ayah 7
          const byTargetAyah = new Map<number, number[]>();
          byTargetAyah.set(1, footnotesByNumber[1] ? [1] : []);
          for (const row of ayahRows) {
            const num = Number(row.ayah_number);
            const targetAyah = num >= 6 ? 7 : num + 1;
            const { footnotes } = extractTafheemAyahTextAndFootnotes(row.translation || '');
            const existing = byTargetAyah.get(targetAyah) ?? [];
            for (const fn of footnotes) {
              if (!existing.includes(fn)) existing.push(fn);
            }
            byTargetAyah.set(targetAyah, existing);
          }
          entries = Array.from(byTargetAyah.entries())
            .sort((a, b) => a[0] - b[0])
            .map(([ayahNum, footnotes]) => {
              const paragraphs: string[] = [];
              for (const fnNum of footnotes) {
                const fnParas = footnotesByNumber[fnNum];
                if (fnParas && fnParas.length > 0) {
                  paragraphs.push(`حاشیہ ${fnNum}: ${fnParas[0]}`);
                  for (let i = 1; i < fnParas.length; i += 1) {
                    paragraphs.push(fnParas[i]);
                  }
                }
              }
              return {
                verseKey: `1:${ayahNum}`,
                startAyah: ayahNum,
                endAyah: ayahNum,
                footnoteNumbers: footnotes,
                paragraphs,
              };
            })
            .filter((e) => e.paragraphs.length > 0);
        } else {
          entries = ayahRows
            .map((row) => {
              const { footnotes } = extractTafheemAyahTextAndFootnotes(row.translation || '');
              const paragraphs: string[] = [];
              for (const fnNum of footnotes) {
                const fnParas = footnotesByNumber[fnNum];
                if (fnParas && fnParas.length > 0) {
                  paragraphs.push(`حاشیہ ${fnNum}: ${fnParas[0]}`);
                  for (let i = 1; i < fnParas.length; i += 1) {
                    paragraphs.push(fnParas[i]);
                  }
                }
              }
              return {
                verseKey: `${surah}:${row.ayah_number}`,
                startAyah: Number(row.ayah_number),
                endAyah: Number(row.ayah_number),
                footnoteNumbers: footnotes,
                paragraphs,
              };
            })
            .filter((e) => e.paragraphs.length > 0);
        }

        const surahIntroUrdu = htmlToParagraphs(specialJson?.introduction?.urdu || '');

        const payload = {
          collection,
          surah,
          language: 'ur',
          requestedLanguage: langParam,
          source: 'Tafheem-ul-Quran (tafheemulquran.net)',
          officialReferenceUrl: 'https://tafheemulquran.uk/',
          surahIntroUrdu,
          surahIntroEnglish: [],
          entries,
        };
        setCachedExternal(cacheKey, payload);
        res.json(payload);
        return;
      }

      if (collection === 'aasan-tarjuma-notes') {
        if (langParam === 'en') {
          res.status(404).json({
            error: 'Aasan Tarjuma-e-Quran explanatory notes are only available in Urdu.',
          });
          return;
        }
        let jamiatIndex = getCachedExternal<Record<number, string>>('jamiat:audio-index');
        if (!jamiatIndex) {
          jamiatIndex = {};
          try {
            const r = await fetch('https://www.jamiat.org.in/masters/Aasan_Tarjuma_Quran/', {
              headers: EXTERNAL_HEADERS,
              signal: AbortSignal.timeout(10000),
            });
            if (r.ok) {
              const html = await r.text();
              const matches = html.matchAll(/\/media\/media\/audio\/tu_mr_s_(\d{3})[^"'\s<]*\.mp3/gi);
              for (const m of matches) {
                const sId = Number(m[1]);
                if (sId >= 1 && sId <= 114 && !jamiatIndex[sId]) {
                  jamiatIndex[sId] = `https://www.jamiat.org.in${m[0]}`;
                }
              }
              setCachedExternal('jamiat:audio-index', jamiatIndex);
            }
          } catch {
            // Keep empty index on network timeout
          }
        }

        const audioUrl = jamiatIndex[surah] ?? null;
        const payload = {
          collection,
          surah,
          language: 'ur',
          isExplanatoryNotesOnly: true,
          copyrightRestrictedNotes: true,
          audioUrl,
          source: 'Mufti Muhammad Taqi Usmani (muftitaqiusmani.com & jamiat.org.in)',
          officialReferenceUrl: 'https://www.jamiat.org.in/masters/Aasan_Tarjuma_Quran/',
          secondaryReferenceUrl: 'https://muftitaqiusmani.com/en/',
          availabilityNote:
            'Aasan Tarjuma-e-Quran provides a clear Urdu translation with brief explanatory notes (Tafseeri Hawashi), not an exhaustive classical Tafseer. While the Urdu translation text is integrated in the Translation panel, the printed Urdu marginal explanatory notes (published by Maktaba Maariful Quran, Karachi) remain under publisher copyright and are not redistributed via public open APIs. Official Surah-wise audio recordings by Jamiat Ulama-i-Hind are provided below.',
          entries: [],
        };
        setCachedExternal(cacheKey, payload);
        res.json(payload);
        return;
      }

      if (collection === 'khazain-ul-irfan') {
        if (langParam === 'en') {
          res.status(404).json({
            error: 'Khazain-ul-Irfan is only available in Urdu.',
          });
          return;
        }
        const payload = {
          collection,
          surah,
          language: 'ur',
          copyrightOrOcrNotice: true,
          source: 'Ridawi / AlaHazrat Digital Archive (ridawi.org)',
          officialReferenceUrl: 'https://www.ridawi.org/alahazrat-books-download/',
          secondaryReferenceUrl: 'https://www.ridawi.org/kanz/',
          pdfLinks: [
            {
              label: 'Kanz-ul-Iman & Khazain-ul-Irfan (Print PDF · Archive.org)',
              url: 'https://archive.org/download/kanzul-iman-and-khazayin-noorul-irfan/kanzul%20iman%20and%20khazayin%20irfan%2C%20new%20print.pdf',
            },
            {
              label: 'AlaHazrat Published Works Library (ridawi.org)',
              url: 'https://www.ridawi.org/alahazrat-books-download/',
            },
          ],
          availabilityNote:
            'Khazain-ul-Irfan by Sadr-ul-Afazil Allama Naeemuddin Muradabadi is the classical Urdu Tafseer accompanying Kanz-ul-Iman (translated by Imam Ahmad Raza Khan Barelvi). No verified, non-OCR structured digital per-ayah Urdu API/dataset is publicly published without risk of OCR corruption. Verified official print PDF editions are linked directly above to preserve scholarly accuracy.',
          entries: [],
        };
        setCachedExternal(cacheKey, payload);
        res.json(payload);
        return;
      }

      res.status(400).json({ error: 'Unsupported Tafseer collection.' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load Tafseer';
      res.status(502).json({ error: msg });
    }
  });

  app.get('/api/quran/tafseer-ayah/:collection/:surah/:ayah', async (req: Request, res: Response) => {
    const collection = String(req.params.collection || '').trim();
    const surah = Number(req.params.surah);
    const ayah = Number(req.params.ayah);
    if (!Number.isInteger(surah) || surah < 1 || surah > 114 || !Number.isInteger(ayah) || ayah < 1) {
      res.status(400).json({ error: 'Invalid surah or ayah.' });
      return;
    }

    const tafsirId = collection === 'bayan-ul-quran' ? 159 : collection === 'maariful-quran' ? 168 : null;
    if (!tafsirId) {
      res.status(400).json({ error: 'Ayah-range lookup only applies to Bayan-ul-Quran and Maariful-Quran.' });
      return;
    }

    const cacheKey = `tafayah:${collection}:${surah}:${ayah}`;
    const cached = getCachedExternal(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      const r = await fetch(
        `https://api.quran.com/api/v4/tafsirs/${tafsirId}/by_ayah/${surah}:${ayah}`,
        { headers: EXTERNAL_HEADERS, signal: AbortSignal.timeout(12000) }
      );
      if (!r.ok) throw new Error(`Quran.com by_ayah HTTP ${r.status}`);
      const json = (await r.json()) as {
        tafsir?: { text?: string; verses?: Record<string, unknown> };
      };
      const range = parseVerseRangeFromMap(`${surah}:${ayah}`, json?.tafsir?.verses);
      const entry = {
        verseKey: `${surah}:${ayah}`,
        startAyah: range.startAyah,
        endAyah: range.endAyah,
        paragraphs: htmlToParagraphs(json?.tafsir?.text || ''),
      };
      setCachedExternal(cacheKey, entry);
      res.json(entry);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to resolve grouped Tafseer ayah';
      res.status(502).json({ error: msg });
    }
  });

  app.post('/api/scholar/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        message?: unknown;
        history?: unknown;
        lang?: unknown;
      };

      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      if (!message) {
        res.status(400).json({ error: 'Please enter a question before sending.' });
        return;
      }
      if (message.length > 4000) {
        res.status(400).json({ error: 'Your question is too long (maximum 4,000 characters).' });
        return;
      }

      const rawHistory = Array.isArray(body?.history) ? body.history : [];
      const sanitizedHistory: IncomingChatTurn[] = rawHistory
        .filter(
          (item): item is IncomingChatTurn =>
            Boolean(item) &&
            typeof item === 'object' &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
        )
        .slice(-24)
        .map((turn) => ({
          role: turn.role,
          text: turn.text.trim().slice(0, 6000),
        }));

      const langHint = typeof body?.lang === 'string' ? body.lang : undefined;
      const result = await generateScholarResponse(message, sanitizedHistory, langHint);
      res.json(result);
    } catch (err) {
      const errObj = err as { status?: number; name?: string; message?: string };
      const isTimeout =
        errObj?.name === 'AbortError' ||
        errObj?.name === 'TimeoutError' ||
        /timeout|aborted/i.test(errObj?.message || '');
      const status = isTimeout
        ? 504
        : typeof errObj?.status === 'number' && errObj.status >= 400 && errObj.status < 600
          ? errObj.status
          : 500;

      console.error(`[Al-Noor API] /api/scholar/chat error (${status}): ${errObj?.message || 'Unknown error'}`);

      let clientMessage =
        'Unable to verify and generate an answer right now. Please try again in a moment.';
      if (status === 400) {
        clientMessage = 'Your request could not be processed. Please refine your question and try again.';
      } else if (status === 429) {
        clientMessage = 'Al-Noor Scholar is temporarily busy due to high demand. Please wait a moment and retry.';
      } else if (status === 503) {
        clientMessage = 'The AI Scholar service is temporarily unavailable right now. Please try again later.';
      } else if (status === 504) {
        clientMessage = 'Research took longer than expected. Please retry your question.';
      }

      res.status(status).json({ error: clientMessage });
    }
  });

  const tajweedJsonParser = express.json({ limit: '16mb' });
  const ALLOWED_AUDIO_MIMES = new Set([
    'audio/webm',
    'video/webm',
    'audio/mp4',
    'video/mp4',
    'audio/mpeg',
    'audio/mp3',
    'audio/ogg',
    'audio/opus',
    'audio/wav',
    'audio/x-wav',
    'audio/wave',
    'audio/x-m4a',
    'audio/m4a',
    'audio/mp4a-latm',
    'audio/aac',
    'audio/x-aac',
    'audio/flac',
    'audio/x-flac',
    'audio/3gpp',
    'audio/3gp',
    'audio/amr',
  ]);

  function normalizeAudioMime(raw: string): string {
    const base = raw.split(';')[0]?.trim().toLowerCase() || 'audio/webm';
    if (base === 'audio/x-wav' || base === 'audio/wave') return 'audio/wav';
    if (base === 'audio/x-m4a' || base === 'audio/m4a' || base === 'video/mp4' || base === 'audio/mp4a-latm') {
      return 'audio/mp4';
    }
    if (base === 'video/webm') return 'audio/webm';
    if (base === 'audio/x-aac') return 'audio/aac';
    if (base === 'audio/3gp') return 'audio/3gpp';
    if (base === 'audio/x-flac') return 'audio/flac';
    if (base === 'audio/mp3') return 'audio/mpeg';
    return base;
  }

  app.get('/api/tajweed/status', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      independent: true,
      usesGemini: false,
      model: BUILTIN_QURAN_ASR_MODEL,
      cachedOnDisk: isTajweedModelCachedOnDisk(),
    });
  });

  app.post('/api/tajweed/analyze', tajweedJsonParser, async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        audioBase64?: unknown;
        mimeType?: unknown;
        verseAr?: unknown;
        words?: unknown;
        lang?: unknown;
        pcm16kBase64?: unknown;
      };

      const verseAr = typeof body?.verseAr === 'string' ? body.verseAr.trim() : '';
      if (!verseAr || verseAr.length > 4000) {
        res.status(400).json({ error: 'Valid target Arabic verse text is required.' });
        return;
      }

      const rawBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
      let prebuiltPcm16k: Float32Array | undefined;
      if (typeof body?.pcm16kBase64 === 'string' && body.pcm16kBase64.trim().length > 0) {
        const pcmRaw = body.pcm16kBase64.trim().replace(/\s+/g, '');
        if (/^[A-Za-z0-9+/=]+$/.test(pcmRaw)) {
          const pcmBytes = Buffer.from(pcmRaw, 'base64');
          if (pcmBytes.byteLength >= 3200 && pcmBytes.byteLength % 4 === 0 && pcmBytes.byteLength <= 10 * 1024 * 1024) {
            const aligned = pcmBytes.buffer.slice(
              pcmBytes.byteOffset,
              pcmBytes.byteOffset + pcmBytes.byteLength
            );
            prebuiltPcm16k = new Float32Array(aligned);
          }
        }
      }

      if (!prebuiltPcm16k && (!rawBase64 || !/^[A-Za-z0-9+/=\s]+$/.test(rawBase64))) {
        res.status(400).json({ error: 'Valid recorded audio data is required.' });
        return;
      }

      const cleanBase64 = rawBase64 ? rawBase64.replace(/\s+/g, '') : '';
      const decodedBytes = cleanBase64 ? Buffer.from(cleanBase64, 'base64') : Buffer.alloc(0);
      if (!prebuiltPcm16k && decodedBytes.length < 512) {
        res.status(400).json({
          error: 'Recording is too short or empty. Please recite the verse clearly and try again.',
        });
        return;
      }
      if (decodedBytes.length > 10 * 1024 * 1024) {
        res.status(400).json({ error: 'Audio recording exceeds the 10 MB limit.' });
        return;
      }

      const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : '';
      const rawBase = rawMime.split(';')[0]?.trim() || 'audio/webm';
      if (!prebuiltPcm16k && !ALLOWED_AUDIO_MIMES.has(rawBase)) {
        res.status(400).json({ error: `Unsupported audio format: ${rawBase}` });
        return;
      }
      const baseMime = normalizeAudioMime(rawBase);

      const uiLang: 'en' | 'ur' | 'roman' =
        body?.lang === 'ur' ? 'ur' : body?.lang === 'roman' ? 'roman' : 'en';

      const providedWords = Array.isArray(body?.words)
        ? body.words
            .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
            .map((w) => w.trim())
            .slice(0, 260)
        : [];
      const targetWords = providedWords.length > 0 ? providedWords : verseAr.split(/\s+/).filter(Boolean);

      const result = await analyzeTajweedOnServer({
        audioBytes: decodedBytes,
        mimeType: baseMime,
        verseAr,
        targetWords,
        lang: uiLang,
        prebuiltPcm16k,
      });

      res.json({ ...result, usesGemini: false });
    } catch (err) {
      const msgRaw = err instanceof Error ? err.message : 'Unable to analyze Tajweed audio right now.';
      const isDecodeError =
        /ffmpeg|moov atom|invalid data found|no valid pcm|could not find codec|ebml/i.test(msgRaw);
      const status = isDecodeError ? 400 : 500;
      const clientMessage = isDecodeError
        ? 'This audio file appears corrupted or unsupported. Please record again or upload a valid MP3, WAV, M4A, OGG, FLAC, or WEBM file.'
        : 'The built-in Tajweed analyzer encountered an audio processing error. Your recording is safe — please retry.';
      console.error(`[Al-Noor API] /api/tajweed/analyze error (${status}): ${msgRaw}`);
      res.status(status).json({ error: clientMessage });
    }
  });

  // Verified Asma ul Husna (1..99) audio proxy with in-memory LRU cache
  const asmaAudioCache = new Map<number, { buf: Buffer; contentType: string; expiresAt: number }>();

  app.get('/api/asma/audio/:num', async (req: Request, res: Response) => {
    const num = Number(req.params.num);
    if (!Number.isInteger(num) || num < 1 || num > 99) {
      res.status(400).json({ error: 'Invalid Asma ul Husna index (expected 1-99).' });
      return;
    }

    const cached = asmaAudioCache.get(num);
    if (cached && Date.now() < cached.expiresAt) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(cached.buf);
      return;
    }

    try {
      const upstreamUrl = `https://raw.githubusercontent.com/soachishti/Asma-ul-Husna/master/audio/${num}.mp3`;
      const upstreamRes = await fetch(upstreamUrl, {
        headers: { 'User-Agent': 'Al-Noor-App/1.0' },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstreamRes.ok) {
        res.status(503).json({
          error: `Verified recitation audio for name #${num} is currently unavailable (${upstreamRes.status}).`,
        });
        return;
      }

      const arrBuf = await upstreamRes.arrayBuffer();
      const buf = Buffer.from(arrBuf);
      if (buf.byteLength < 256) {
        res.status(503).json({ error: 'Verified audio payload was empty.' });
        return;
      }

      const contentType = 'audio/mpeg';
      if (asmaAudioCache.size >= 110) {
        const oldest = asmaAudioCache.keys().next().value;
        if (oldest !== undefined) asmaAudioCache.delete(oldest);
      }
      asmaAudioCache.set(num, {
        buf,
        contentType,
        expiresAt: Date.now() + CACHE_TTL_MS * 4,
      });

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(buf);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Audio fetch failed';
      console.error(`[Al-Noor API] /api/asma/audio/${num} error: ${msg}`);
      res.status(503).json({
        error: 'Verified recitation audio could not be reached right now.',
      });
    }
  });

  // Short in-memory cache (5 min) for public bullion spot + FX feeds
  let cachedMetalFx: {
    expiresAt: number;
    xauUsdPerOz: number;
    xagUsdPerOz: number;
    ratesPerUsd: Record<string, number>;
    fetchedAt: string;
    source: string;
  } | null = null;

  async function fetchVerifiedMetalsAndFx(): Promise<{
    xauUsdPerOz: number;
    xagUsdPerOz: number;
    ratesPerUsd: Record<string, number>;
    fetchedAt: string;
    source: string;
  }> {
    if (cachedMetalFx && Date.now() < cachedMetalFx.expiresAt) {
      return cachedMetalFx;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7500);
    try {
      const [xauRes, xagRes, fxRes] = await Promise.all([
        fetch('https://api.gold-api.com/price/XAU', { signal: controller.signal }),
        fetch('https://api.gold-api.com/price/XAG', { signal: controller.signal }),
        fetch('https://open.er-api.com/v6/latest/USD', { signal: controller.signal }),
      ]);

      if (!xauRes.ok || !xagRes.ok) {
        throw new Error('Upstream precious metal spot endpoint returned an error.');
      }

      const xauJson = (await xauRes.json()) as { price?: number; updatedAt?: string };
      const xagJson = (await xagRes.json()) as { price?: number; updatedAt?: string };
      const xauUsdPerOz = Number(xauJson.price);
      const xagUsdPerOz = Number(xagJson.price);

      if (
        !Number.isFinite(xauUsdPerOz) ||
        xauUsdPerOz <= 0 ||
        !Number.isFinite(xagUsdPerOz) ||
        xagUsdPerOz <= 0
      ) {
        throw new Error('Invalid precious metal spot payload.');
      }

      if (!fxRes.ok) {
        throw new Error('Currency conversion rate unavailable.');
      }
      const fxJson = (await fxRes.json()) as {
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      if (!fxJson.rates || typeof fxJson.rates !== 'object' || !Number.isFinite(Number(fxJson.rates.PKR))) {
        throw new Error('Invalid FX payload.');
      }

      const cleanRates: Record<string, number> = { USD: 1 };
      for (const [k, v] of Object.entries(fxJson.rates)) {
        const num = Number(v);
        if (Number.isFinite(num) && num > 0 && /^[A-Z]{3}$/.test(k)) {
          cleanRates[k] = num;
        }
      }

      const snapshot = {
        xauUsdPerOz,
        xagUsdPerOz,
        ratesPerUsd: cleanRates,
        fetchedAt: xauJson.updatedAt || fxJson.time_last_update_utc || new Date().toISOString(),
        source: 'International Spot XAU/XAG + Open ER-API FX',
      };

      cachedMetalFx = {
        ...snapshot,
        expiresAt: Date.now() + 5 * 60 * 1000,
      };
      return snapshot;
    } finally {
      clearTimeout(timeout);
    }
  }

  app.get('/api/zakat/metal-rates', async (req: Request, res: Response) => {
    const rawCurrency = String(req.query.currency ?? 'PKR').trim().toUpperCase();
    const allowedCurrencies = new Set(['PKR', 'INR', 'USD', 'AED', 'GBP', 'SAR']);
    const currency = allowedCurrencies.has(rawCurrency) ? rawCurrency : 'PKR';
    const TROY_OZ_TO_GRAMS = 31.1034768;

    try {
      const snapshot = await fetchVerifiedMetalsAndFx();
      const fxRate = currency === 'USD' ? 1 : snapshot.ratesPerUsd[currency];
      if (!Number.isFinite(fxRate) || fxRate <= 0) {
        throw new Error(`Unsupported currency FX rate: ${currency}`);
      }

      const goldPerGram = (snapshot.xauUsdPerOz / TROY_OZ_TO_GRAMS) * fxRate;
      const silverPerGram = (snapshot.xagUsdPerOz / TROY_OZ_TO_GRAMS) * fxRate;

      res.json({
        currency,
        goldPerGram: Number(goldPerGram.toFixed(2)),
        silverPerGram: Number(silverPerGram.toFixed(2)),
        fxRatesPerUsd: snapshot.ratesPerUsd,
        fetchedAt: snapshot.fetchedAt,
        source: snapshot.source,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to fetch live metal rates.';
      res.status(503).json({ error: msg });
    }
  });

  app.get('/api/zakat/fx-rates', async (_req: Request, res: Response) => {
    try {
      const snapshot = await fetchVerifiedMetalsAndFx();
      res.json({
        ratesPerUsd: snapshot.ratesPerUsd,
        fetchedAt: snapshot.fetchedAt,
        source: 'Open ER-API FX',
      });
    } catch {
      // Try FX-only endpoint directly if metal endpoint failed
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        try {
          const fxRes = await fetch('https://open.er-api.com/v6/latest/USD', {
            signal: controller.signal,
          });
          if (!fxRes.ok) throw new Error('FX unavailable');
          const fxJson = (await fxRes.json()) as {
            rates?: Record<string, number>;
            time_last_update_utc?: string;
          };
          if (!fxJson.rates || typeof fxJson.rates !== 'object') {
            throw new Error('Invalid FX response');
          }
          const cleanRates: Record<string, number> = { USD: 1 };
          for (const [k, v] of Object.entries(fxJson.rates)) {
            const num = Number(v);
            if (Number.isFinite(num) && num > 0 && /^[A-Z]{3}$/.test(k)) {
              cleanRates[k] = num;
            }
          }
          res.json({
            ratesPerUsd: cleanRates,
            fetchedAt: fxJson.time_last_update_utc || new Date().toISOString(),
            source: 'Open ER-API FX',
          });
        } finally {
          clearTimeout(timeout);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to fetch live exchange rates.';
        res.status(503).json({ error: msg });
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  if (typeof document === 'undefined') return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
  } else {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (typeof document === 'undefined') return;
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function injectQuery(url) { return url; }
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
const BaseErrorOverlay = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};
export class ErrorOverlay extends BaseErrorOverlay {}
`);
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Al-Noor server listening on http://0.0.0.0:${PORT}`);
    setTimeout(() => {
      void warmUpIslamicCorpora().catch((e) =>
        console.error('[Al-Noor Research] Background warmup failed:', e)
      );
      void warmUpTajweedModel().catch((e) =>
        console.error('[Al-Noor Tajweed] Background model warmup note:', e)
      );
    }, 50);
  });
}

createServer().catch((err) => {
  console.error('Failed to start Al-Noor server:', err);
  process.exit(1);
});
