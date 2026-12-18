import { classifyVisualHadithGrade, type HadithVisualGrade } from './hadithData';
import { formatQuranArabicDisplay } from './quranTextFormat';
import {
  CARD_DIMENSIONS,
  type CardAspectRatio,
  type CardStudioPayload,
} from './cardStudioTypes';

export interface GradePalette {
  gradeKey: HadithVisualGrade;
  text: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
}

export function getCardGradePalette(
  grade?: string,
  gradeCategory?: 'sahih' | 'hasan' | 'daif' | 'other'
): GradePalette {
  const gradeKey = classifyVisualHadithGrade(grade, gradeCategory);
  switch (gradeKey) {
    case 'sahih':
      return {
        gradeKey,
        text: '#065F46',
        pillBg: 'rgba(5, 150, 105, 0.12)',
        pillBorder: 'rgba(5, 150, 105, 0.38)',
        pillText: '#065F46',
      };
    case 'hasan':
      return {
        gradeKey,
        text: '#115E59',
        pillBg: 'rgba(13, 148, 136, 0.12)',
        pillBorder: 'rgba(13, 148, 136, 0.38)',
        pillText: '#115E59',
      };
    case 'daif':
      return {
        gradeKey,
        text: '#991B1B',
        pillBg: 'rgba(220, 38, 38, 0.11)',
        pillBorder: 'rgba(220, 38, 38, 0.38)',
        pillText: '#991B1B',
      };
    case 'daif_jiddan':
      return {
        gradeKey,
        text: '#9A3412',
        pillBg: 'rgba(234, 88, 12, 0.12)',
        pillBorder: 'rgba(234, 88, 12, 0.42)',
        pillText: '#9A3412',
      };
    case 'mawdu':
      return {
        gradeKey,
        text: '#6B21A8',
        pillBg: 'rgba(147, 51, 234, 0.12)',
        pillBorder: 'rgba(147, 51, 234, 0.40)',
        pillText: '#6B21A8',
      };
    case 'ungraded':
    default:
      return {
        gradeKey: 'ungraded',
        text: '#26302A',
        pillBg: 'rgba(240, 235, 222, 0.90)',
        pillBorder: 'rgba(205, 196, 176, 0.95)',
        pillText: '#4B554E',
      };
  }
}

const FONT_ARABIC =
  '"Noor-e-Huda", "Noor-e-Huda Fallback", "KFGQPC Uthmanic Hafs", "KFGQPC Uthman Taha Naskh", serif';
const FONT_URDU =
  '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", "Noto Naskh Arabic", ui-sans-serif, system-ui, sans-serif';
const FONT_LATIN =
  '"Plus Jakarta Sans", "Outfit", ui-sans-serif, system-ui, sans-serif';
const FONT_DISPLAY =
  '"Outfit", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';

let fontsPreloaded = false;

export async function ensureCardFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  if (fontsPreloaded) {
    await document.fonts.ready;
    return;
  }
  try {
    await Promise.race([
      Promise.allSettled([
        document.fonts.load('400 44px "Noor-e-Huda"'),
        document.fonts.load('400 44px "Noor-e-Huda Fallback"'),
        document.fonts.load('400 44px "KFGQPC Uthmanic Hafs"'),
        document.fonts.load('400 44px "KFGQPC Uthman Taha Naskh"'),
        document.fonts.load('400 28px "Noto Nastaliq Urdu"'),
        document.fonts.load('600 24px "Plus Jakarta Sans"'),
        document.fonts.load('700 28px "Outfit"'),
        document.fonts.ready,
      ]),
      new Promise<void>((resolve) => window.setTimeout(resolve, 1400)),
    ]);
    fontsPreloaded = true;
  } catch {
    // Offline/font fallback safety
  }
}

interface NormalizedCardContent {
  pillText: string;
  pillIsRtl: boolean;
  arabicText: string;
  translationText: string;
  translationIsRtl: boolean;
  translationColor: string;
  arabicColor: string;
  translatorLine: string;
  translatorIsRtl: boolean;
  narratorLine: string;
  narratorIsRtl: boolean;
  referenceLine: string;
  referenceIsRtl: boolean;
  purposeLine: string;
  purposeIsRtl: boolean;
  gradeLabel: string;
  gradePalette: GradePalette | null;
}

export function resolveCardContent(payload: CardStudioPayload): NormalizedCardContent {
  if (payload.category === 'quran') {
    const lang = payload.translationLang;
    const rawTranslation =
      lang === 'ur'
        ? payload.translationUr || payload.translationEn
        : lang === 'roman'
          ? payload.translationRoman || payload.translationEn || payload.translationUr
          : payload.translationEn || payload.translationUr;
    const translationIsRtl =
      lang === 'ur' ? Boolean(payload.translationUr || !payload.translationEn) : false;

    const translatorLine =
      lang === 'ur'
        ? payload.translatorUr || payload.translatorEn
        : lang === 'roman'
          ? payload.translatorEn
          : payload.translatorEn || payload.translatorUr;

    return {
      pillText: `${payload.surahName} · ${payload.surahId}:${payload.ayahNumber}`,
      pillIsRtl: false,
      arabicText: formatQuranArabicDisplay(payload.arabicText),
      translationText: rawTranslation.trim(),
      translationIsRtl,
      arabicColor: '#26302A',
      translationColor: '#48544D',
      translatorLine: translatorLine.trim(),
      translatorIsRtl: translationIsRtl,
      narratorLine: '',
      narratorIsRtl: false,
      referenceLine: '',
      referenceIsRtl: false,
      purposeLine: '',
      purposeIsRtl: false,
      gradeLabel: '',
      gradePalette: null,
    };
  }

  if (payload.category === 'hadith') {
    const lang = payload.translationLang;
    const translationText =
      lang === 'en'
        ? payload.translationEn || payload.translationUr
        : payload.translationUr || payload.translationEn;
    const translationIsRtl =
      lang === 'ur' ? Boolean(payload.translationUr) : !payload.translationEn && Boolean(payload.translationUr);
    const gradePalette = getCardGradePalette(payload.grade, payload.gradeCategory);
    const bookDisplay = translationIsRtl ? payload.bookNameUr || payload.bookName : payload.bookName;
    const pillText = `${bookDisplay} · #${payload.hadithNumber}`;

    const narratorRaw =
      translationIsRtl
        ? payload.narratorUr || payload.narrator || ''
        : payload.narrator || payload.narratorUr || '';
    const narratorLine = narratorRaw.trim()
      ? translationIsRtl && !narratorRaw.includes('راوی')
        ? `راوی: ${narratorRaw.trim()}`
        : narratorRaw.trim()
      : '';

    const normalizedRef = (payload.reference || '').trim();
    const localizedChapterRef =
      translationIsRtl && payload.chapterNameUr
        ? `${payload.bookNameUr} · ${payload.chapterNameUr} · #${payload.hadithNumber}`
        : payload.chapterName
          ? `${payload.bookName} · ${payload.chapterName} · #${payload.hadithNumber}`
          : '';
    const referenceLine =
      translationIsRtl && localizedChapterRef
        ? localizedChapterRef
        : normalizedRef && normalizedRef.toLowerCase() !== pillText.toLowerCase()
          ? normalizedRef
          : localizedChapterRef;

    const gradeText = (payload.grade || '').trim();
    const gradeLabel = gradeText
      ? payload.gradeBy
        ? `${gradeText} · ${payload.gradeBy}`
        : gradeText
      : translationIsRtl
        ? 'درجہ دستیاب نہیں'
        : 'Ungraded';

    return {
      pillText,
      pillIsRtl: containsRtlScript(pillText),
      arabicText: payload.includeArabic ? payload.arabicText.replace(/\s+/g, ' ').trim() : '',
      translationText: translationText.trim(),
      translationIsRtl,
      arabicColor: gradePalette.text,
      translationColor: gradePalette.text,
      translatorLine: '',
      translatorIsRtl: false,
      narratorLine,
      narratorIsRtl: containsRtlScript(narratorLine),
      referenceLine,
      referenceIsRtl: containsRtlScript(referenceLine),
      purposeLine: '',
      purposeIsRtl: false,
      gradeLabel,
      gradePalette,
    };
  }

  // Dua Card
  const lang = payload.translationLang;
  const translationText =
    lang === 'ur'
      ? payload.translationUr || payload.translationEn
      : lang === 'roman'
        ? payload.translationRoman || payload.translationEn || payload.translationUr
        : payload.translationEn || payload.translationUr;

  const translationIsRtl =
    lang === 'ur'
      ? Boolean(payload.translationUr || !payload.translationEn)
      : false;

  const purposeRaw =
    translationIsRtl
      ? payload.purposeUr || payload.titleUr || payload.subcategoryNameUr || payload.categoryNameUr || ''
      : payload.purposeEn || payload.title || payload.subcategoryName || payload.categoryName || '';

  const refRaw = translationIsRtl
    ? payload.referenceUr || payload.reference
    : payload.reference || payload.referenceUr;

  const pillText =
    refRaw.trim() ||
    (translationIsRtl
      ? payload.categoryNameUr || 'مسنون دعا'
      : payload.categoryName || 'Masnoon Dua');

  return {
    pillText,
    pillIsRtl: containsRtlScript(pillText),
    arabicText: payload.arabicText.replace(/\s+/g, ' ').trim(),
    translationText: translationText.trim(),
    translationIsRtl,
    arabicColor: '#26302A',
    translationColor: '#48544D',
    translatorLine: '',
    translatorIsRtl: false,
    narratorLine: '',
    narratorIsRtl: false,
    referenceLine:
      refRaw.trim() && refRaw.trim() !== pillText ? refRaw.trim() : '',
    referenceIsRtl: containsRtlScript(refRaw),
    purposeLine: purposeRaw.trim(),
    purposeIsRtl: translationIsRtl || containsRtlScript(purposeRaw),
    gradeLabel: '',
    gradePalette: null,
  };
}

function containsRtlScript(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const paragraphs = normalized.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      if (lines.length > 0 && lines[lines.length - 1] !== '') {
        lines.push('');
      }
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else if (currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        // Single long token exceeds width: keep intact if RTL to avoid breaking Arabic shaping,
        // or hyphen/char break only for Latin tokens.
        if (containsRtlScript(word)) {
          lines.push(word);
          currentLine = '';
        } else {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine) lines.push(currentLine);
  }

  return lines;
}

interface LayoutMetrics {
  scale: number;
  padX: number;
  padTop: number;
  padBottom: number;
  pillFontSize: number;
  pillPadX: number;
  pillPadY: number;
  pillHeight: number;
  pillWidth: number;
  arabicFontSize: number;
  arabicLineHeight: number;
  arabicLines: string[];
  dividerGap: number;
  blockGap: number;
  transFontSize: number;
  transLineHeight: number;
  transLines: string[];
  metaFontSize: number;
  metaLineHeight: number;
  purposeLines: string[];
  translatorLines: string[];
  narratorLines: string[];
  referenceLines: string[];
  gradeFontSize: number;
  gradePillWidth: number;
  gradePillHeight: number;
  footerFontSize: number;
  footerHeight: number;
  totalContentHeight: number;
  bodyStartY: number;
  bodyEndY: number;
}

function measureLayoutAtScale(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  aspectRatio: CardAspectRatio,
  content: NormalizedCardContent,
  scale: number,
  compactness = 0
): LayoutMetrics {
  const basePadX = aspectRatio === '9:16' ? 76 : 70;
  const basePadTop = aspectRatio === '9:16' ? 114 : aspectRatio === '4:5' ? 82 : 70;
  const basePadBottom = aspectRatio === '9:16' ? 86 : aspectRatio === '4:5' ? 68 : 58;

  const padX = Math.round(basePadX - compactness * 28);
  const padTop = Math.round(basePadTop - compactness * 22);
  const padBottom = Math.round(basePadBottom - compactness * 18);
  const maxWidth = width - padX * 2;

  // Prominent editorial base sizes tuned for 1080px-wide export & mobile preview parity
  const baseArabic = aspectRatio === '9:16' ? 96 : aspectRatio === '4:5' ? 88 : 80;
  const baseTrans = aspectRatio === '9:16' ? 56 : aspectRatio === '4:5' ? 52 : 48;
  const baseMeta = aspectRatio === '9:16' ? 32 : 30;
  const basePill = aspectRatio === '9:16' ? 32 : 30;
  const baseGrade = aspectRatio === '9:16' ? 28 : 26;

  const minArabicPx = compactness > 0 ? 11 : 28;
  const minTransPx = compactness > 0 ? 10 : content.translationIsRtl ? 22 : 20;
  const minMetaPx = compactness > 0 ? 13 : 19;

  const pillScale = Math.min(1.06, Math.max(compactness > 0 ? 0.64 : 0.76, scale));
  const pillFontSize = Math.max(19, Math.round(basePill * pillScale));
  const pillPadX = Math.round(36 * pillScale);
  const pillPadY = Math.round((14 - compactness * 3) * pillScale);
  ctx.font = `700 ${pillFontSize}px ${content.pillIsRtl ? FONT_URDU : FONT_DISPLAY}`;
  const rawPillTextWidth = ctx.measureText(content.pillText).width;
  const pillWidth = Math.min(maxWidth, Math.ceil(rawPillTextWidth + pillPadX * 2));
  const pillHeight = Math.round(pillFontSize * 1.38 + pillPadY * 2);

  const arabicLineMult = 1.96 - compactness * 0.42;
  const arabicFontSize = Math.max(minArabicPx, Math.round(baseArabic * scale));
  const arabicLineHeight = Math.round(arabicFontSize * arabicLineMult);
  let arabicLines: string[] = [];
  if (content.arabicText) {
    ctx.font = `400 ${arabicFontSize}px ${FONT_ARABIC}`;
    arabicLines = wrapTextLines(ctx, content.arabicText, maxWidth);
  }

  const transLineMult = content.translationIsRtl
    ? 2.08 - compactness * 0.48
    : 1.44 - compactness * 0.2;
  const transFontSize = Math.max(minTransPx, Math.round(baseTrans * scale));
  const transLineHeight = Math.round(transFontSize * transLineMult);
  let transLines: string[] = [];
  if (content.translationText) {
    ctx.font = `${content.translationIsRtl ? 400 : 500} ${transFontSize}px ${
      content.translationIsRtl ? FONT_URDU : FONT_LATIN
    }`;
    transLines = wrapTextLines(ctx, content.translationText, maxWidth);
  }

  const metaScale = Math.min(1.06, Math.max(compactness > 0 ? 0.46 : 0.68, scale));
  const metaFontSize = Math.max(minMetaPx, Math.round(baseMeta * metaScale));
  const metaLineHeight = Math.round(
    metaFontSize *
      (content.purposeIsRtl || content.narratorIsRtl
        ? 1.82 - compactness * 0.24
        : 1.42 - compactness * 0.14)
  );

  let purposeLines: string[] = [];
  if (content.purposeLine) {
    ctx.font = `600 ${metaFontSize}px ${content.purposeIsRtl ? FONT_URDU : FONT_LATIN}`;
    purposeLines = wrapTextLines(ctx, content.purposeLine, maxWidth - 16);
  }

  let translatorLines: string[] = [];
  if (content.translatorLine) {
    ctx.font = `600 ${metaFontSize}px ${content.translatorIsRtl ? FONT_URDU : FONT_LATIN}`;
    translatorLines = wrapTextLines(ctx, content.translatorLine, maxWidth - 16);
  }

  let narratorLines: string[] = [];
  if (content.narratorLine) {
    ctx.font = `600 ${metaFontSize}px ${content.narratorIsRtl ? FONT_URDU : FONT_LATIN}`;
    narratorLines = wrapTextLines(ctx, content.narratorLine, maxWidth - 16);
  }

  let referenceLines: string[] = [];
  if (content.referenceLine) {
    ctx.font = `500 ${Math.max(12, metaFontSize - 3)}px ${
      content.referenceIsRtl ? FONT_URDU : FONT_LATIN
    }`;
    referenceLines = wrapTextLines(ctx, content.referenceLine, maxWidth - 16);
  }

  const gradeScale = Math.min(1.05, Math.max(compactness > 0 ? 0.58 : 0.72, scale));
  const gradeFontSize = Math.max(15, Math.round(baseGrade * gradeScale));
  let gradePillWidth = 0;
  let gradePillHeight = 0;
  if (content.gradeLabel && content.gradePalette) {
    ctx.font = `700 ${gradeFontSize}px ${
      containsRtlScript(content.gradeLabel) ? FONT_URDU : FONT_LATIN
    }`;
    gradePillWidth = Math.min(
      maxWidth,
      Math.ceil(ctx.measureText(content.gradeLabel).width + 52 * gradeScale)
    );
    gradePillHeight = Math.round(gradeFontSize * 1.42 + (22 - compactness * 6));
  }

  const gapScale = Math.min(1.12, Math.max(0.45, scale));
  const dividerGap = Math.max(10, Math.round((36 - compactness * 16) * gapScale));
  const blockGap = Math.max(8, Math.round((28 - compactness * 12) * gapScale));
  const footerFontSize = aspectRatio === '9:16' ? 30 : 28;
  const footerHeight = Math.round(74 - compactness * 14);

  let totalContentHeight = 0;
  if (arabicLines.length > 0) {
    totalContentHeight += arabicLines.length * arabicLineHeight;
  }
  if (arabicLines.length > 0 && transLines.length > 0) {
    totalContentHeight += dividerGap * 2 + 14;
  }
  if (transLines.length > 0) {
    totalContentHeight += transLines.length * transLineHeight;
  }
  if (purposeLines.length > 0) {
    totalContentHeight += blockGap + purposeLines.length * metaLineHeight;
  }
  if (translatorLines.length > 0) {
    totalContentHeight += blockGap + translatorLines.length * metaLineHeight;
  }
  if (narratorLines.length > 0) {
    totalContentHeight += blockGap + narratorLines.length * metaLineHeight;
  }
  if (referenceLines.length > 0) {
    totalContentHeight += Math.round(blockGap * 0.78) + referenceLines.length * metaLineHeight;
  }
  if (gradePillHeight > 0) {
    totalContentHeight += blockGap + gradePillHeight;
  }

  const bodyStartY =
    padTop +
    pillHeight +
    Math.max(16, Math.round((46 - compactness * 20) * Math.max(0.5, scale)));
  const bodyEndY =
    height -
    padBottom -
    footerHeight -
    Math.max(14, Math.round((40 - compactness * 16) * Math.max(0.5, scale)));

  return {
    scale,
    padX,
    padTop,
    padBottom,
    pillFontSize,
    pillPadX,
    pillPadY,
    pillHeight,
    pillWidth,
    arabicFontSize,
    arabicLineHeight,
    arabicLines,
    dividerGap,
    blockGap,
    transFontSize,
    transLineHeight,
    transLines,
    metaFontSize,
    metaLineHeight,
    purposeLines,
    translatorLines,
    narratorLines,
    referenceLines,
    gradeFontSize,
    gradePillWidth,
    gradePillHeight,
    footerFontSize,
    footerHeight,
    totalContentHeight,
    bodyStartY,
    bodyEndY,
  };
}

function fitLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  aspectRatio: CardAspectRatio,
  content: NormalizedCardContent
): LayoutMetrics {
  // Phase 1: Prominent airy typography from boosted short-card scale (1.16) down to 0.50
  let candidate = measureLayoutAtScale(ctx, width, height, aspectRatio, content, 1.16, 0);
  for (let s = 1.16; s >= 0.5; s -= 0.02) {
    candidate = measureLayoutAtScale(
      ctx,
      width,
      height,
      aspectRatio,
      content,
      Number(s.toFixed(2)),
      0
    );
    const available = candidate.bodyEndY - candidate.bodyStartY;
    if (candidate.totalContentHeight <= available) {
      return candidate;
    }
  }

  // Phase 2: Preserve the largest readable font scale by gently tightening margins/spacing first
  for (let s = 0.5; s >= 0.2; s -= 0.02) {
    const roundedScale = Number(s.toFixed(2));
    for (let c = 0.25; c <= 1.0; c += 0.25) {
      candidate = measureLayoutAtScale(
        ctx,
        width,
        height,
        aspectRatio,
        content,
        roundedScale,
        c
      );
      const available = candidate.bodyEndY - candidate.bodyStartY;
      if (candidate.totalContentHeight <= available) {
        return candidate;
      }
    }
  }

  // Phase 3: Extreme multi-paragraph fallback so nothing ever clips or overflows fixed bounds
  for (let s = 0.18; s >= 0.12; s -= 0.02) {
    candidate = measureLayoutAtScale(
      ctx,
      width,
      height,
      aspectRatio,
      content,
      Number(s.toFixed(2)),
      1.0
    );
    const available = candidate.bodyEndY - candidate.bodyStartY;
    if (candidate.totalContentHeight <= available) {
      return candidate;
    }
  }

  return candidate;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawOrnamentDivider(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  spanWidth: number,
  withDiamond = true
): void {
  const half = spanWidth / 2;
  const grad = ctx.createLinearGradient(centerX - half, y, centerX + half, y);
  grad.addColorStop(0, 'rgba(20, 92, 72, 0)');
  grad.addColorStop(0.28, 'rgba(20, 92, 72, 0.35)');
  grad.addColorStop(0.5, 'rgba(190, 145, 55, 0.65)');
  grad.addColorStop(0.72, 'rgba(20, 92, 72, 0.35)');
  grad.addColorStop(1, 'rgba(20, 92, 72, 0)');

  ctx.save();
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (withDiamond) {
    ctx.moveTo(centerX - half, y);
    ctx.lineTo(centerX - 18, y);
    ctx.moveTo(centerX + 18, y);
    ctx.lineTo(centerX + half, y);
  } else {
    ctx.moveTo(centerX - half, y);
    ctx.lineTo(centerX + half, y);
  }
  ctx.stroke();

  if (withDiamond) {
    ctx.fillStyle = '#BE9137';
    ctx.beginPath();
    ctx.moveTo(centerX, y - 6);
    ctx.lineTo(centerX + 6, y);
    ctx.lineTo(centerX, y + 6);
    ctx.lineTo(centerX - 6, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#145C48';
    ctx.beginPath();
    ctx.arc(centerX - 15, y, 2.2, 0, Math.PI * 2);
    ctx.arc(centerX + 15, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCardBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  // Base warm cream-to-soft-sage gradient inspired by Hadith of the Moment
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, '#F3EDE0');
  baseGrad.addColorStop(0.32, '#FCF9F1');
  baseGrad.addColorStop(0.68, '#FFFEFA');
  baseGrad.addColorStop(1, '#EFE8D6');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Expanded emerald/sage radial wash from top-right spreading smoothly across card
  const trRadius = Math.max(width, height) * 0.78;
  const trGrad = ctx.createRadialGradient(width * 0.96, height * 0.04, 10, width * 0.96, height * 0.04, trRadius);
  trGrad.addColorStop(0, 'rgba(20, 92, 72, 0.24)');
  trGrad.addColorStop(0.35, 'rgba(138, 150, 132, 0.14)');
  trGrad.addColorStop(0.68, 'rgba(20, 92, 72, 0.05)');
  trGrad.addColorStop(1, 'rgba(20, 92, 72, 0)');
  ctx.fillStyle = trGrad;
  ctx.fillRect(0, 0, width, height);

  // Expanded warm gold/amber wash from bottom-left spreading noticeably across card
  const blRadius = Math.max(width, height) * 0.76;
  const blGrad = ctx.createRadialGradient(width * 0.05, height * 0.95, 10, width * 0.05, height * 0.95, blRadius);
  blGrad.addColorStop(0, 'rgba(190, 145, 55, 0.24)');
  blGrad.addColorStop(0.36, 'rgba(190, 145, 55, 0.11)');
  blGrad.addColorStop(0.7, 'rgba(138, 150, 132, 0.05)');
  blGrad.addColorStop(1, 'rgba(190, 145, 55, 0)');
  ctx.fillStyle = blGrad;
  ctx.fillRect(0, 0, width, height);

  // Secondary balanced corner ambient washes (top-left sage, bottom-right emerald)
  const tlGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.75);
  tlGrad.addColorStop(0, 'rgba(138, 150, 132, 0.16)');
  tlGrad.addColorStop(0.6, 'rgba(138, 150, 132, 0.04)');
  tlGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = tlGrad;
  ctx.fillRect(0, 0, width, height);

  const brGrad = ctx.createRadialGradient(width, height, 0, width, height, width * 0.75);
  brGrad.addColorStop(0, 'rgba(20, 92, 72, 0.14)');
  brGrad.addColorStop(0.6, 'rgba(20, 92, 72, 0.04)');
  brGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = brGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft center luminous veil to guarantee crisp contrast for Arabic & translations
  const centerGrad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.08,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.56
  );
  centerGrad.addColorStop(0, 'rgba(255, 254, 250, 0.74)');
  centerGrad.addColorStop(0.65, 'rgba(255, 254, 250, 0.34)');
  centerGrad.addColorStop(1, 'rgba(255, 254, 250, 0)');
  ctx.fillStyle = centerGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer card frame + subtle inner hairline frame
  const outerInset = 24;
  drawRoundedRectPath(ctx, outerInset, outerInset, width - outerInset * 2, height - outerInset * 2, 32);
  ctx.strokeStyle = 'rgba(20, 92, 72, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const innerInset = 36;
  drawRoundedRectPath(ctx, innerInset, innerInset, width - innerInset * 2, height - innerInset * 2, 24);
  ctx.strokeStyle = 'rgba(190, 145, 55, 0.22)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Subtle corner flourish dots inside the frame corners
  const corners: Array<[number, number]> = [
    [innerInset + 16, innerInset + 16],
    [width - innerInset - 16, innerInset + 16],
    [innerInset + 16, height - innerInset - 16],
    [width - innerInset - 16, height - innerInset - 16],
  ];
  ctx.fillStyle = 'rgba(20, 92, 72, 0.28)';
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export interface RenderCardOptions {
  targetWidth?: number;
  targetHeight?: number;
}

export function renderCardToCanvas(
  canvas: HTMLCanvasElement,
  payload: CardStudioPayload,
  aspectRatio: CardAspectRatio,
  options?: RenderCardOptions
): void {
  const spec = CARD_DIMENSIONS[aspectRatio];
  const width = spec.width;
  const height = spec.height;
  const targetWidth = Math.max(200, Math.round(options?.targetWidth ?? width));
  const targetHeight = Math.max(200, Math.round(options?.targetHeight ?? height));

  if (canvas.width !== targetWidth) canvas.width = targetWidth;
  if (canvas.height !== targetHeight) canvas.height = targetHeight;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const scaleX = targetWidth / width;
  const scaleY = targetHeight / height;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, targetWidth, targetHeight);

  // Enable highest-quality vector anti-aliasing & glyph kerning/ligature shaping
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const extCtx = ctx as CanvasRenderingContext2D & { textRendering?: string };
  if ('textRendering' in extCtx) {
    extCtx.textRendering = 'optimizeLegibility';
  }

  // Measure layout cleanly in the 1080px logical design space first
  const content = resolveCardContent(payload);
  const layout = fitLayout(ctx, width, height, aspectRatio, content);

  // Rasterize all vector paths, gradients, and font outlines directly at target resolution
  ctx.scale(scaleX, scaleY);

  // Solid warm cream base prevents any JPEG sub-pixel border transparency artifacts
  ctx.fillStyle = '#FCF9F1';
  ctx.fillRect(0, 0, width, height);

  drawCardBackground(ctx, width, height);

  const centerX = width / 2;

  // 1. Top centered rounded pill badge (Reference / Collection / Surah badge)
  const pillX = centerX - layout.pillWidth / 2;
  const pillY = layout.padTop;

  ctx.save();
  drawRoundedRectPath(ctx, pillX, pillY, layout.pillWidth, layout.pillHeight, layout.pillHeight / 2);
  ctx.fillStyle = 'rgba(20, 92, 72, 0.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 92, 72, 0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = `700 ${layout.pillFontSize}px ${content.pillIsRtl ? FONT_URDU : FONT_DISPLAY}`;
  ctx.fillStyle = '#145C48';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = content.pillIsRtl ? 'rtl' : 'ltr';
  ctx.fillText(
    content.pillText,
    centerX,
    pillY + layout.pillHeight / 2 + 1,
    layout.pillWidth - layout.pillPadX * 1.4
  );
  ctx.restore();

  // 2. Centered vertical body block
  const availableH = Math.max(0, layout.bodyEndY - layout.bodyStartY);
  let cursorY =
    layout.bodyStartY + Math.max(0, Math.round((availableH - layout.totalContentHeight) / 2));

  // 2a. Arabic text
  if (layout.arabicLines.length > 0) {
    ctx.save();
    ctx.font = `400 ${layout.arabicFontSize}px ${FONT_ARABIC}`;
    ctx.fillStyle = content.arabicColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = 'rtl';

    for (const line of layout.arabicLines) {
      if (line) {
        ctx.fillText(line, centerX, cursorY + layout.arabicLineHeight / 2);
      }
      cursorY += layout.arabicLineHeight;
    }
    ctx.restore();

    if (layout.transLines.length > 0) {
      cursorY += layout.dividerGap;
      drawOrnamentDivider(ctx, centerX, cursorY + 7, Math.round(width * 0.54), true);
      cursorY += 14 + layout.dividerGap;
    }
  }

  // 2b. Selected translation
  if (layout.transLines.length > 0) {
    ctx.save();
    ctx.font = `${content.translationIsRtl ? 400 : 500} ${layout.transFontSize}px ${
      content.translationIsRtl ? FONT_URDU : FONT_LATIN
    }`;
    ctx.fillStyle = content.translationColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = content.translationIsRtl ? 'rtl' : 'ltr';

    for (const line of layout.transLines) {
      if (line) {
        ctx.fillText(line, centerX, cursorY + layout.transLineHeight / 2);
      }
      cursorY += layout.transLineHeight;
    }
    ctx.restore();
  }

  const blockGap = layout.blockGap;

  // 2c. Dua purpose (automatically matching translation language)
  if (layout.purposeLines.length > 0) {
    cursorY += blockGap;
    ctx.save();
    ctx.font = `600 ${layout.metaFontSize}px ${content.purposeIsRtl ? FONT_URDU : FONT_LATIN}`;
    ctx.fillStyle = '#145C48';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = content.purposeIsRtl ? 'rtl' : 'ltr';
    for (const line of layout.purposeLines) {
      ctx.fillText(line, centerX, cursorY + layout.metaLineHeight / 2);
      cursorY += layout.metaLineHeight;
    }
    ctx.restore();
  }

  // 2d. Quran translator name
  if (layout.translatorLines.length > 0) {
    cursorY += blockGap;
    ctx.save();
    ctx.font = `600 ${layout.metaFontSize}px ${content.translatorIsRtl ? FONT_URDU : FONT_LATIN}`;
    ctx.fillStyle = '#145C48';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = content.translatorIsRtl ? 'rtl' : 'ltr';
    for (const line of layout.translatorLines) {
      ctx.fillText(line, centerX, cursorY + layout.metaLineHeight / 2);
      cursorY += layout.metaLineHeight;
    }
    ctx.restore();
  }

  // 2e. Hadith narrator
  if (layout.narratorLines.length > 0) {
    cursorY += blockGap;
    ctx.save();
    ctx.font = `600 ${layout.metaFontSize}px ${content.narratorIsRtl ? FONT_URDU : FONT_LATIN}`;
    ctx.fillStyle = '#535D56';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = content.narratorIsRtl ? 'rtl' : 'ltr';
    for (const line of layout.narratorLines) {
      ctx.fillText(line, centerX, cursorY + layout.metaLineHeight / 2);
      cursorY += layout.metaLineHeight;
    }
    ctx.restore();
  }

  // 2f. Additional reference line
  if (layout.referenceLines.length > 0) {
    cursorY += Math.round(blockGap * 0.78);
    ctx.save();
    ctx.font = `500 ${Math.max(12, layout.metaFontSize - 3)}px ${
      content.referenceIsRtl ? FONT_URDU : FONT_LATIN
    }`;
    ctx.fillStyle = '#6E766E';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = content.referenceIsRtl ? 'rtl' : 'ltr';
    for (const line of layout.referenceLines) {
      ctx.fillText(line, centerX, cursorY + layout.metaLineHeight / 2);
      cursorY += layout.metaLineHeight;
    }
    ctx.restore();
  }

  // 2g. Hadith authenticity / grading badge (exact Library color palette)
  if (layout.gradePillHeight > 0 && content.gradePalette && content.gradeLabel) {
    cursorY += blockGap;
    const gx = centerX - layout.gradePillWidth / 2;
    const gy = cursorY;

    ctx.save();
    drawRoundedRectPath(
      ctx,
      gx,
      gy,
      layout.gradePillWidth,
      layout.gradePillHeight,
      layout.gradePillHeight / 2
    );
    ctx.fillStyle = content.gradePalette.pillBg;
    ctx.fill();
    ctx.strokeStyle = content.gradePalette.pillBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    const gradeIsRtl = containsRtlScript(content.gradeLabel);
    ctx.font = `700 ${layout.gradeFontSize}px ${gradeIsRtl ? FONT_URDU : FONT_LATIN}`;
    ctx.fillStyle = content.gradePalette.pillText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = gradeIsRtl ? 'rtl' : 'ltr';
    ctx.fillText(
      content.gradeLabel,
      centerX,
      gy + layout.gradePillHeight / 2 + 1,
      layout.gradePillWidth - 28
    );
    ctx.restore();
  }

  // 3. Bottom decorative divider lines + Al Noor footer
  const footerDividerTopY = height - layout.padBottom - layout.footerHeight;
  const footerCenterY = footerDividerTopY + layout.footerHeight / 2 + 2;

  drawOrnamentDivider(ctx, centerX, footerDividerTopY, Math.round(width * 0.76), false);

  ctx.save();
  ctx.font = `700 ${layout.footerFontSize}px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#145C48';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'ltr';
  ctx.fillText('Al Noor | The Islamic Ecosystem', centerX, footerCenterY);
  ctx.restore();

  drawOrnamentDivider(
    ctx,
    centerX,
    footerDividerTopY + layout.footerHeight,
    Math.round(width * 0.46),
    true
  );

  ctx.restore();
}
