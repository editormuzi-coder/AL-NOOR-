import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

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
    res.json({ ok: true });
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

  app.get('/api/quran/translation/:edition/:surah', async (req: Request, res: Response) => {
    const edition = String(req.params.edition || '').trim();
    const surah = Number(req.params.surah);
    if (!Number.isInteger(surah) || surah < 1 || surah > 114) {
      res.status(400).json({ error: 'Invalid surah number (expected 1-114).' });
      return;
    }

    const allowedEditions = new Set([
      'ur.jalandhry',
      'ur.maududi',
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

      if (edition === 'ur.maududi') {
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

      res.status(400).json({ error: 'Unsupported Tafseer collection.' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load Tafseer';
      res.status(502).json({ error: msg });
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
  });
}

createServer().catch((err) => {
  console.error('Failed to start Al-Noor server:', err);
  process.exit(1);
});
