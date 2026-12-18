import { findTajweedLesson } from '@/src/data/tajweedAcademy';
import type { TajweedLearningLanguage } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';
import { saveOrShareBlobFile } from './runtime';
import type { SelfAssessmentReport } from './tajweedEngine';

function base64ToBytes(base64: string): Uint8Array {
  const bin = atob(base64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

/**
 * Wraps multi-page JPEG canvas pages into a valid standard PDF 1.4 binary Blob.
 * Avoids window.open/window.print so PDF export works reliably inside iframes and Android browsers.
 */
function buildPdfFromJpegPages(
  pages: Array<{ jpegBytes: Uint8Array; pixelWidth: number; pixelHeight: number }>
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;
  const xrefOffsets: number[] = [0];

  const pushStr = (s: string) => {
    const b = encoder.encode(s);
    chunks.push(b);
    offset += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    offset += b.length;
  };

  const PAGE_W = 595;
  const PAGE_H = 842;

  pushStr('%PDF-1.4\n');

  const pageCount = pages.length;
  const pageObjIds = pages.map((_, i) => 3 + i * 3);

  xrefOffsets.push(offset);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  xrefOffsets.push(offset);
  pushStr(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`
  );

  for (let i = 0; i < pageCount; i += 1) {
    const p = pages[i];
    const pageObj = 3 + i * 3;
    const imgObj = 4 + i * 3;
    const contentObj = 5 + i * 3;
    const imgName = `/Im${i + 1}`;
    const streamCmd = `q\n${PAGE_W} 0 0 ${PAGE_H} 0 0 cm\n${imgName} Do\nQ\n`;
    const streamBytes = encoder.encode(streamCmd);

    xrefOffsets.push(offset);
    pushStr(
      `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /XObject << ${imgName} ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`
    );

    xrefOffsets.push(offset);
    pushStr(
      `${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.pixelWidth} /Height ${p.pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(p.jpegBytes);
    pushStr('\nendstream\nendobj\n');

    xrefOffsets.push(offset);
    pushStr(
      `${contentObj} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`
    );
    pushBytes(streamBytes);
    pushStr('endstream\nendobj\n');
  }

  const xrefStart = offset;
  const totalObjects = xrefOffsets.length;
  pushStr(`xref\n0 ${totalObjects}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < totalObjects; i += 1) {
    pushStr(`${String(xrefOffsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(
    `trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );

  return new Blob(chunks as unknown as BlobPart[], { type: 'application/pdf' });
}

interface ReportPageCanvas {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  y: number;
}

const CANVAS_W = 1190;
const CANVAS_H = 1684;
const MARGIN_X = 72;
const CONTENT_W = CANVAS_W - MARGIN_X * 2;

function createPage(lang: TajweedLearningLanguage, pageNumber: number): ReportPageCanvas {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable for PDF generation.');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = '#0f6b4e';
  ctx.fillRect(0, 0, CANVAS_W, 12);

  ctx.fillStyle = '#64748b';
  ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    "Al-Noor Islamic Companion · Tajweed Self Assessment Report (Hafs 'an 'Asim)",
    MARGIN_X,
    CANVAS_H - 36
  );
  ctx.textAlign = 'right';
  ctx.fillText(
    `${pickT(lang, 'Page', 'صفحہ', 'صفحة')} ${pageNumber}`,
    CANVAS_W - MARGIN_X,
    CANVAS_H - 36
  );

  return { canvas, ctx, y: 64 };
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i += 1) {
    const next = `${current} ${words[i]}`;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

export async function downloadSelfAssessmentPdf(
  report: SelfAssessmentReport,
  lang: TajweedLearningLanguage
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready.catch(() => void 0);
  }

  const isRtl = lang === 'ur' || lang === 'ar';
  const uiFont =
    lang === 'ur'
      ? '"Noto Nastaliq Urdu", "Plus Jakarta Sans", system-ui, sans-serif'
      : lang === 'ar'
        ? '"Noor-e-Huda", "Plus Jakarta Sans", system-ui, sans-serif'
        : '"Plus Jakarta Sans", system-ui, sans-serif';

  const pages: ReportPageCanvas[] = [];
  let page = createPage(lang, 1);
  pages.push(page);

  const ensureSpace = (needed: number) => {
    if (page.y + needed > CANVAS_H - 84) {
      page = createPage(lang, pages.length + 1);
      pages.push(page);
    }
  };

  const drawText = (
    text: string,
    opts: {
      size?: number;
      weight?: string;
      color?: string;
      fontFamily?: string;
      rtl?: boolean;
      lineHeight?: number;
      indent?: number;
    } = {}
  ) => {
    const size = opts.size ?? 22;
    const weight = opts.weight ?? '500';
    const fontFamily = opts.fontFamily ?? uiFont;
    const rtl = opts.rtl ?? isRtl;
    const indent = opts.indent ?? 0;
    const lineHeight = opts.lineHeight ?? Math.round(size * 1.48);

    page.ctx.font = `${weight} ${size}px ${fontFamily}`;
    page.ctx.fillStyle = opts.color ?? '#0f172a';
    page.ctx.textAlign = rtl ? 'right' : 'left';
    (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = rtl ? 'rtl' : 'ltr';

    const lines = wrapLines(page.ctx, text, CONTENT_W - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      const x = rtl ? CANVAS_W - MARGIN_X - indent : MARGIN_X + indent;
      page.ctx.fillText(line, x, page.y + size);
      page.y += lineHeight;
    }
  };

  page.ctx.fillStyle = '#f0fdf7';
  page.ctx.strokeStyle = '#99e2c4';
  page.ctx.lineWidth = 2;
  page.ctx.fillRect(MARGIN_X, page.y, CONTENT_W, 146);
  page.ctx.strokeRect(MARGIN_X, page.y, CONTENT_W, 146);
  page.y += 28;

  drawText(
    pickT(
      lang,
      'Al-Noor Tajweed Self Assessment Report',
      'النور تجوید سیلف اسیسمنٹ رپورٹ',
      'تقرير التقييم الذاتي للتجويد — النور'
    ),
    { size: 30, weight: '700', color: '#064e3b', indent: 24 }
  );

  const levelLabel =
    report.level === 'beginner'
      ? pickT(lang, 'Beginner Level', 'ابتدائی درجہ', 'المستوى المبتدئ')
      : report.level === 'intermediate'
        ? pickT(lang, 'Intermediate Level', 'درمیانی درجہ', 'المستوى المتوسط')
        : pickT(lang, 'Advanced Level', 'اعلیٰ درجہ', 'المستوى المتقدم');

  const dateStr = new Date(report.createdAt).toLocaleString(
    lang === 'ur' ? 'ur-PK' : lang === 'ar' ? 'ar-SA' : 'en-US',
    { dateStyle: 'medium', timeStyle: 'short' }
  );
  drawText(
    `${levelLabel}  ·  ${pickT(lang, 'Date', 'تاریخ', 'التاريخ')}: ${dateStr}  ·  Hafs 'an 'Asim`,
    { size: 19, color: '#475569', indent: 24 }
  );
  page.y += 32;

  ensureSpace(120);
  const boxW = (CONTENT_W - 36) / 4;
  const metrics = [
    {
      label: pickT(lang, 'Passages', 'آیات', 'الآيات'),
      value: `${report.passagesAttempted}/${report.totalPassages}`,
      color: '#0f172a',
    },
    {
      label: pickT(lang, 'Overall Score', 'مجموعی اسکور', 'النتيجة'),
      value: report.scorePendingReview
        ? pickT(lang, 'Review', 'مراجعہ', 'مراجعة')
        : `${report.scorePercent}%`,
      color: report.scorePendingReview ? '#d97706' : '#059669',
    },
    {
      label: pickT(lang, 'Mistakes', 'غلطیاں', 'أخطاء'),
      value: String(report.errorCount),
      color: '#e11d48',
    },
    {
      label: pickT(lang, 'Teacher Review', 'استاد سے تصحیح', 'مراجعة المعلم'),
      value: String(report.unassessableCount ?? 0),
      color: '#d97706',
    },
  ];
  for (let i = 0; i < metrics.length; i += 1) {
    const bx = MARGIN_X + i * (boxW + 12);
    page.ctx.fillStyle = '#f8fafc';
    page.ctx.strokeStyle = '#cbd5e1';
    page.ctx.lineWidth = 1.5;
    page.ctx.fillRect(bx, page.y, boxW, 92);
    page.ctx.strokeRect(bx, page.y, boxW, 92);

    page.ctx.textAlign = 'center';
    (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = 'ltr';
    page.ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
    page.ctx.fillStyle = metrics[i].color;
    page.ctx.fillText(metrics[i].value, bx + boxW / 2, page.y + 46);

    page.ctx.font = `600 17px ${uiFont}`;
    page.ctx.fillStyle = '#475569';
    page.ctx.fillText(metrics[i].label, bx + boxW / 2, page.y + 76);
  }
  page.y += 118;

  drawText(
    pickT(lang, 'Overall Assessment Summary', 'مجموعی جائزہ', 'الملخص العام للتقييم'),
    { size: 24, weight: '700', color: '#0f6b4e' }
  );
  drawText(
    pickT(lang, report.overallSummaryEn, report.overallSummaryUr, report.overallSummaryAr),
    { size: 21, color: '#1e293b' }
  );
  page.y += 14;

  drawText(
    pickT(lang, 'Tajweed Rule Performance', 'تجوید کے قواعد کی کارکردگی', 'أداء أحكام التجويد'),
    { size: 24, weight: '700', color: '#0f6b4e' }
  );
  for (const cat of report.categoryBreakdown) {
    ensureSpace(44);
    const label = pickT(lang, cat.labelEn, cat.labelUr, cat.labelAr);
    const statusTxt =
      cat.status === 'strong'
        ? pickT(lang, 'Strong', 'بہترین', 'ممتاز')
        : cat.status === 'needs_practice'
          ? pickT(lang, 'Needs Practice', 'مشق کی ضرورت', 'يحتاج لتدريب')
          : cat.status === 'uncertain'
            ? pickT(lang, 'Uncertain / Review', 'غیر واضح', 'يحتاج لمراجعة')
            : pickT(lang, 'Not Tested', 'غیر شامل', 'غير مختبر');

    const statusColor =
      cat.status === 'strong'
        ? '#059669'
        : cat.status === 'needs_practice'
          ? '#e11d48'
          : cat.status === 'uncertain'
            ? '#d97706'
            : '#64748b';

    page.ctx.fillStyle = '#f8fafc';
    page.ctx.fillRect(MARGIN_X, page.y, CONTENT_W, 38);
    page.ctx.font = `600 19px ${uiFont}`;
    page.ctx.fillStyle = '#0f172a';
    page.ctx.textAlign = isRtl ? 'right' : 'left';
    (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = isRtl ? 'rtl' : 'ltr';
    page.ctx.fillText(label, isRtl ? CANVAS_W - MARGIN_X - 14 : MARGIN_X + 14, page.y + 25);

    page.ctx.font = `700 18px ${uiFont}`;
    page.ctx.fillStyle = statusColor;
    page.ctx.textAlign = isRtl ? 'left' : 'right';
    page.ctx.fillText(
      `${statusTxt} (${cat.correctHits}✓ / ${cat.mistakeHits}✕)`,
      isRtl ? MARGIN_X + 14 : CANVAS_W - MARGIN_X - 14,
      page.y + 25
    );
    page.y += 44;
  }
  page.y += 14;

  const passagesWithNotes = report.passageResults.filter(
    (p) =>
      p.analysis.needsTeacherReview ||
      p.analysis.words.some((w) => w.status !== 'correct')
  );
  if (passagesWithNotes.length > 0) {
    drawText(
      pickT(
        lang,
        'Detailed Findings, Timestamps & Teacher Review Notes',
        'تفصیلی نتائج، اوقات اور اصلاحی نکات',
        'الملاحظات التفصيلية والتوقيت ومراجعة المعلم'
      ),
      { size: 24, weight: '700', color: '#be123c' }
    );
    for (const pr of passagesWithNotes) {
      const sName = pickT(lang, pr.surahName, pr.surahNameUr, pr.surahNameAr);
      const reviewTag = pr.analysis.needsTeacherReview
        ? ` [${pickT(lang, 'Needs Teacher Review', 'استاد سے مراجعہ درکار', 'يحتاج لمراجعة معلم')}]`
        : '';
      drawText(`${sName} (${pr.surahId}:${pr.ayahNum})${reviewTag}`, {
        size: 21,
        weight: '700',
        color: '#0f172a',
      });
      for (const w of pr.analysis.words.filter((x) => x.status !== 'correct')) {
        const rule = pickT(lang, w.ruleName || 'Tajweed', w.ruleNameUr || w.ruleName || 'تجوید', w.ruleName);
        const obs = pickT(
          lang,
          w.mistake || 'Pronunciation needs correction.',
          w.mistakeUr || w.mistake || 'تلفظ میں اصلاح کی ضرورت ہے۔',
          w.mistake
        );
        const guide = pickT(
          lang,
          w.correction || 'Re-listen to Qari audio and align articulation.',
          w.correctionUr || w.correction || 'قاری کی تلاوت سن کر مخرج درست کریں۔',
          w.correction
        );
        const timeStr = w.timestampLabel ? ` (${w.timestampLabel})` : '';
        drawText(`• ${w.word}${timeStr} — [${rule}] ${obs} → ${guide}`, {
          size: 18,
          color: '#334155',
          indent: 16,
          lineHeight: 28,
        });
      }
      page.y += 8;
    }
  }

  if (report.recommendedLessonIds.length > 0) {
    drawText(
      pickT(
        lang,
        'Recommended Tajweed Academy Lessons',
        'تجویز کردہ تجوید اکیڈمی اسباق',
        'الدروس الموصى بها في أكاديمية التجويد'
      ),
      { size: 24, weight: '700', color: '#0f6b4e' }
    );
    for (const lid of report.recommendedLessonIds) {
      const found = findTajweedLesson(lid);
      if (!found) continue;
      const title = pickT(lang, found.lesson.title, found.lesson.titleUr, found.lesson.titleAr);
      drawText(`• Module ${found.module.moduleNumber}.${found.lesson.lessonNumber}: ${title}`, {
        size: 19,
        color: '#0f172a',
        indent: 14,
      });
    }
    page.y += 10;
  }

  ensureSpace(70);
  drawText(
    pickT(
      lang,
      'Note: This report is generated by AI audio evaluation for personal practice and does not substitute formal Ijazah verification with a qualified Quran teacher.',
      'نوٹ: یہ رپورٹ ذاتی مشق کے لیے اے آئی تجزیہ پر مبنی ہے۔ حتمی تصدیق اور سند کے لیے کسی مستند قاری یا معلم سے مشافہہ ضروری ہے۔',
      'ملاحظة: هذا التقرير للتدريب الذاتي بالذكاء الاصطناعي ولا يغني عن المشافهة والتلقي على شيخ متقن.'
    ),
    { size: 17, color: '#64748b' }
  );

  const encodedPages = pages.map((p) => {
    const dataUrl = p.canvas.toDataURL('image/jpeg', 0.9);
    const b64 = dataUrl.split(',')[1] || '';
    return {
      jpegBytes: base64ToBytes(b64),
      pixelWidth: CANVAS_W,
      pixelHeight: CANVAS_H,
    };
  });

  const pdfBlob = buildPdfFromJpegPages(encodedPages);
  const dateStamp = new Date(report.createdAt).toISOString().slice(0, 10);
  await saveOrShareBlobFile(
    pdfBlob,
    `Al-Noor_Tajweed_Assessment_${dateStamp}.pdf`,
    'Al-Noor Tajweed Self Assessment Report'
  );
}
