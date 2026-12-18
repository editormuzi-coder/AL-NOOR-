export interface QuranArabicSegment {
  text: string;
  isWaqf?: boolean;
}

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;

export function toArabicIndic(value: number | string): string {
  return String(value).replace(/\d/g, (d) => ARABIC_INDIC_DIGITS[Number(d)] ?? d);
}

// Quranic Waqf / pause & sajdah annotation signs commonly embedded in Uthmani/IndoPak script
const WAQF_MARKS_RE = /([\u06D6-\u06DC\u06DE\u06E9\u0615\u0617-\u061A]+)/g;
const WAQF_SINGLE_TEST_RE = /^[\u06D6-\u06DC\u06DE\u06E9\u0615\u0617-\u061A]+$/;

export function formatQuranArabicDisplay(rawText: string): string {
  if (!rawText) return '';
  return rawText
    .replace(/\uFEFF/g, '')
    .replace(/[\u06DD][0-9\u0660-\u0669\u06F0-\u06F9]*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeQuranAyahText(
  surahId: number,
  ayahNum: number,
  rawText: string
): string {
  let cleaned = formatQuranArabicDisplay(rawText);
  if (!cleaned) return '';

  // Remove duplicated Bismillah prefix on opening ayah of Surahs other than Al-Fatihah (1) and At-Tawbah (9)
  if (surahId !== 1 && surahId !== 9 && ayahNum === 1) {
    const bismillahMatch = cleaned.match(
      /^بِس[ْۡ]?مِ\s+[ٱا]?للَّ?هِ\s+الرَّح[ْۡ]?م[ٰـ]?نِ\s+الرَّح[ِي]مِ\s+(.+)$/
    );
    if (bismillahMatch?.[1]) {
      cleaned = bismillahMatch[1].trim();
    }
  }

  return cleaned;
}

export function splitQuranArabicSegments(text: string): QuranArabicSegment[] {
  const formatted = formatQuranArabicDisplay(text);
  if (!formatted) return [];

  const parts = formatted.split(WAQF_MARKS_RE);
  const segments: QuranArabicSegment[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (WAQF_SINGLE_TEST_RE.test(part)) {
      segments.push({ text: part, isWaqf: true });
    } else {
      segments.push({ text: part, isWaqf: false });
    }
  }
  return segments;
}
