import type { Lang } from '@/src/data/coreMeta';
import { formatMoney, formatPct, it } from '@/src/components/inheritance/inheritanceI18n';
import type { InheritanceInput, InheritanceResult } from './inheritanceEngine';
import { saveOrShareBlobFile } from './runtime';

function base64ToBytes(base64: string): Uint8Array {
  const bin = atob(base64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

/**
 * Wraps rendered JPEG canvas pages into a valid standard PDF 1.4 binary Blob.
 * Avoids window.open/window.print for reliable export inside iframes and Android APKs.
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
    pushStr(`${contentObj} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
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
  pushStr(`trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  return new Blob(chunks as unknown as BlobPart[], { type: 'application/pdf' });
}

interface PdfPageCanvas {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  y: number;
}

const CANVAS_W = 1190;
const CANVAS_H = 1684;
const MARGIN_X = 68;
const CONTENT_W = CANVAS_W - MARGIN_X * 2;

function createReportPage(lang: Lang, pageNumber: number): PdfPageCanvas {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable for PDF generation.');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Header accent strip
  ctx.fillStyle = '#145E4A';
  ctx.fillRect(0, 0, CANVAS_W, 14);
  ctx.fillStyle = '#A97822';
  ctx.fillRect(0, 14, CANVAS_W, 4);

  // Footer
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, CANVAS_H - 64);
  ctx.lineTo(CANVAS_W - MARGIN_X, CANVAS_H - 64);
  ctx.stroke();

  ctx.fillStyle = '#64748b';
  ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    'Al-Noor Islamic Companion · Islamic Inheritance (Mirath) Report',
    MARGIN_X,
    CANVAS_H - 34
  );
  ctx.textAlign = 'right';
  ctx.fillText(
    `${lang === 'ur' ? 'صفحہ' : 'Page'} ${pageNumber}`,
    CANVAS_W - MARGIN_X,
    CANVAS_H - 34
  );

  return { canvas, ctx, y: 56 };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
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

export async function exportInheritanceReportPdf(
  input: InheritanceInput,
  result: InheritanceResult,
  lang: Lang
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready.catch(() => void 0);
  }

  const isUr = lang === 'ur';
  const fontUi = isUr
    ? '"Noto Nastaliq Urdu", "Plus Jakarta Sans", system-ui, sans-serif'
    : '"Plus Jakarta Sans", system-ui, sans-serif';

  const pages: PdfPageCanvas[] = [];
  let page = createReportPage(lang, 1);
  pages.push(page);

  const ensureSpace = (needed: number) => {
    if (page.y + needed > CANVAS_H - 86) {
      page = createReportPage(lang, pages.length + 1);
      pages.push(page);
    }
  };

  const drawText = (
    text: string,
    opts: {
      size?: number;
      weight?: string;
      color?: string;
      lineHeight?: number;
      indent?: number;
      rtl?: boolean;
      maxWidth?: number;
    } = {}
  ) => {
    const size = opts.size ?? 20;
    const weight = opts.weight ?? '500';
    const rtl = opts.rtl ?? isUr;
    const indent = opts.indent ?? 0;
    const lineHeight = opts.lineHeight ?? Math.round(size * (rtl ? 1.7 : 1.42));
    const maxWidth = opts.maxWidth ?? CONTENT_W - indent;

    page.ctx.font = `${weight} ${size}px ${fontUi}`;
    page.ctx.fillStyle = opts.color ?? '#0f172a';
    page.ctx.textAlign = rtl ? 'right' : 'left';
    (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = rtl ? 'rtl' : 'ltr';

    const lines = wrapLines(page.ctx, text, maxWidth);
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      const x = rtl ? CANVAS_W - MARGIN_X - indent : MARGIN_X + indent;
      page.ctx.fillText(line, x, page.y + size);
      page.y += lineHeight;
    }
  };

  // Title Card
  page.ctx.fillStyle = '#f2f7f4';
  page.ctx.strokeStyle = '#99c7b5';
  page.ctx.lineWidth = 2;
  page.ctx.fillRect(MARGIN_X, page.y, CONTENT_W, 148);
  page.ctx.strokeRect(MARGIN_X, page.y, CONTENT_W, 148);

  const savedY = page.y;
  page.y += 24;
  drawText(
    it(lang, {
      en: 'Islamic Inheritance Distribution Report',
      ur: 'اسلامی وراثت (میراث) کی تقسیم کی رپورٹ',
      roman: 'Islami Wirasat (Mirath) ki Taqseem ki Report',
    }),
    { size: 28, weight: '700', color: '#11241C', indent: 24 }
  );

  const dateStr = new Date(result.calculatedAt).toLocaleString(
    isUr ? 'ur-PK' : 'en-US',
    { dateStyle: 'medium', timeStyle: 'short' }
  );
  const deceasedLabel = input.deceasedName.trim()
    ? `${input.deceasedName.trim()} (${input.gender === 'male' ? 'Male' : 'Female'})`
    : input.gender === 'male'
      ? 'Deceased (Male)'
      : 'Deceased (Female)';
  const frameworkLabel =
    input.framework === 'mflo1961'
      ? 'Pakistan MFLO 1961 Sec. 4'
      : 'Classical Sunni Fiqh';

  drawText(`${deceasedLabel}  ·  ${frameworkLabel}  ·  ${dateStr}`, {
    size: 17,
    color: '#475569',
    indent: 24,
    rtl: false,
  });
  drawText(
    `Case: ${result.caseTags.map((t) => t.label.en).join(' · ')}   |   Asl al-Mas'alah: ${result.finalAslAlMasalah}`,
    { size: 17, weight: '600', color: '#145E4A', indent: 24, rtl: false }
  );
  page.y = savedY + 170;

  // Estate Summary Box
  ensureSpace(190);
  drawText(
    it(lang, { en: '1. Estate & Deductions Summary', ur: '۱۔ ترکہ اور کٹوتیوں کا خلاصہ', roman: '1. Tarka aur Katotiyon ka Khulasa' }),
    { size: 21, weight: '700', color: '#145E4A' }
  );
  page.y += 8;

  const s = result.estateSummary;
  const summaryRows: Array<[string, string, boolean]> = [
    [it(lang, { en: 'Gross Estate Value', ur: 'کل جائیداد و اثاثے', roman: 'Kul Jaidad o Asasay' }), formatMoney(s.grossEstate, input.currency), false],
    [it(lang, { en: 'Funeral Expenses', ur: 'تجہیز و تکفین کے اخراجات', roman: 'Kafan-Dafan ke Akhrajat' }), `- ${formatMoney(s.funeralExpenses, input.currency)}`, false],
    [it(lang, { en: 'Debts & Liabilities', ur: 'قرضے اور واجبات', roman: 'Qarzay aur Wajibat' }), `- ${formatMoney(s.debtsAndLoans, input.currency)}`, false],
    [it(lang, { en: 'Unpaid Mehr (Dower)', ur: 'غیر ادا شدہ حق مہر', roman: 'Ghair Ada Shuda Mehr' }), `- ${formatMoney(s.unpaidMehr, input.currency)}`, false],
    [
      it(lang, {
        en: `Wasiyyat / Will (${s.wasiyyatCapped ? 'capped at 1/3' : 'applied'})`,
        ur: `وصیت (${s.wasiyyatCapped ? '1/3 حد لاگو' : 'لاگو'})`,
        roman: `Wasiyyat (${s.wasiyyatCapped ? '1/3 limit' : 'applied'})`,
      }),
      `- ${formatMoney(s.wasiyyatApplied, input.currency)}`,
      false,
    ],
    [it(lang, { en: 'Net Distributable Estate', ur: 'قابلِ تقسیم خالص ترکہ', roman: 'Qabil-e-Taqseem Khalis Tarka' }), formatMoney(s.netDistributableEstate, input.currency), true],
  ];

  for (const [label, value, bold] of summaryRows) {
    ensureSpace(44);
    if (bold) {
      page.ctx.fillStyle = '#e7f2ed';
      page.ctx.fillRect(MARGIN_X, page.y - 4, CONTENT_W, 42);
    }
    page.ctx.font = `${bold ? '700' : '500'} 19px "Plus Jakarta Sans", system-ui, sans-serif`;
    page.ctx.fillStyle = bold ? '#11241C' : '#334155';
    (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = isUr ? 'rtl' : 'ltr';
    page.ctx.textAlign = 'left';
    page.ctx.fillText(label, MARGIN_X + 16, page.y + 24);
    page.ctx.textAlign = 'right';
    page.ctx.fillStyle = bold ? '#145E4A' : '#0f172a';
    page.ctx.fillText(value, CANVAS_W - MARGIN_X - 16, page.y + 24);
    page.ctx.strokeStyle = '#e2e8f0';
    page.ctx.lineWidth = 1;
    page.ctx.beginPath();
    page.ctx.moveTo(MARGIN_X, page.y + 38);
    page.ctx.lineTo(CANVAS_W - MARGIN_X, page.y + 38);
    page.ctx.stroke();
    page.y += 40;
  }

  page.y += 24;

  // Heirs Distribution Table
  ensureSpace(90);
  drawText(
    it(lang, { en: '2. Eligible Heirs & Exact Shares', ur: '۲۔ مستحق ورثاء اور درست شرعی حصے', roman: '2. Mustahiq Waris aur Durust Hissay' }),
    { size: 21, weight: '700', color: '#145E4A' }
  );
  page.y += 10;

  // Table header
  const colHeir = MARGIN_X + 14;
  const colFrac = MARGIN_X + 430;
  const colPct = MARGIN_X + 560;
  const colUnits = MARGIN_X + 680;
  const colAmt = CANVAS_W - MARGIN_X - 14;

  page.ctx.fillStyle = '#145E4A';
  page.ctx.fillRect(MARGIN_X, page.y, CONTENT_W, 42);
  page.ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
  page.ctx.fillStyle = '#ffffff';
  (page.ctx as CanvasRenderingContext2D & { direction?: CanvasDirection }).direction = 'ltr';
  page.ctx.textAlign = 'left';
  page.ctx.fillText('Heir', colHeir, page.y + 27);
  page.ctx.fillText('Fraction', colFrac, page.y + 27);
  page.ctx.fillText('Percent', colPct, page.y + 27);
  page.ctx.fillText(`Units (/${result.finalAslAlMasalah})`, colUnits, page.y + 27);
  page.ctx.textAlign = 'right';
  page.ctx.fillText('Amount', colAmt, page.y + 27);
  page.y += 42;

  result.rows.forEach((row, idx) => {
    ensureSpace(96);
    if (idx % 2 === 1) {
      page.ctx.fillStyle = '#f8faf9';
      page.ctx.fillRect(MARGIN_X, page.y, CONTENT_W, 82);
    }
    page.ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    page.ctx.fillStyle = '#0f172a';
    page.ctx.textAlign = 'left';
    page.ctx.fillText(row.label.en, colHeir, page.y + 26);

    page.ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
    page.ctx.fillStyle = '#145E4A';
    page.ctx.fillText(row.fractionStr, colFrac, page.y + 26);
    page.ctx.fillStyle = '#334155';
    page.ctx.fillText(formatPct(row.percentage), colPct, page.y + 26);
    page.ctx.fillText(row.unitsInAsl, colUnits, page.y + 26);

    page.ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    page.ctx.fillStyle = '#11241C';
    page.ctx.textAlign = 'right';
    page.ctx.fillText(formatMoney(row.amount, input.currency), colAmt, page.y + 26);

    // Secondary line: per person + ref
    page.ctx.font = '500 15px "Plus Jakarta Sans", system-ui, sans-serif';
    page.ctx.fillStyle = '#64748b';
    page.ctx.textAlign = 'left';
    const subInfo =
      row.count > 1
        ? `Per person: ${row.perPersonFractionStr} (${formatPct(row.perPersonPercentage)}) = ${formatMoney(row.perPersonAmount, input.currency)}  ·  ${row.reference}`
        : `${row.categoryLabel.en}  ·  ${row.reference}`;
    page.ctx.fillText(subInfo, colHeir, page.y + 52);

    const expShort = row.explanation.en.length > 105 ? `${row.explanation.en.slice(0, 102)}…` : row.explanation.en;
    page.ctx.fillText(expShort, colHeir, page.y + 72);

    page.ctx.strokeStyle = '#e2e8f0';
    page.ctx.beginPath();
    page.ctx.moveTo(MARGIN_X, page.y + 82);
    page.ctx.lineTo(CANVAS_W - MARGIN_X, page.y + 82);
    page.ctx.stroke();
    page.y += 82;
  });

  // Blocked Heirs
  if (result.blockedHeirs.length > 0) {
    page.y += 22;
    ensureSpace(80);
    drawText(
      it(lang, { en: '3. Blocked / Excluded Heirs (Hajb)', ur: '۳۔ محجوب ورثاء (حجب)', roman: '3. Mehjoob Waris (Hajb)' }),
      { size: 20, weight: '700', color: '#8a5a12' }
    );
    page.y += 6;
    for (const b of result.blockedHeirs) {
      drawText(`• ${b.label.en} — Blocked by: ${b.blockedBy.en}`, {
        size: 16,
        color: '#475569',
        indent: 14,
        rtl: false,
      });
    }
  }

  // Scholarly notes / flags
  if (result.expertReviewFlags.length > 0) {
    page.y += 22;
    ensureSpace(80);
    drawText('Notes & Scholarly Advisories', {
      size: 20,
      weight: '700',
      color: '#92400e',
      rtl: false,
    });
    page.y += 6;
    for (const f of result.expertReviewFlags) {
      drawText(`• ${f.title.en}: ${f.detail.en}`, {
        size: 15,
        color: '#334155',
        indent: 12,
        rtl: false,
      });
      page.y += 6;
    }
  }

  // Quranic / Hadith References
  page.y += 18;
  ensureSpace(90);
  drawText('Quranic & Hadith References', {
    size: 20,
    weight: '700',
    color: '#145E4A',
    rtl: false,
  });
  page.y += 6;
  for (const r of result.quranReferences) {
    drawText(`• ${r.ref}: ${r.note.en}`, {
      size: 15,
      color: '#475569',
      indent: 12,
      rtl: false,
    });
  }

  page.y += 18;
  ensureSpace(56);
  drawText(
    'Disclaimer: This report is an educational and structured planning calculation based on authentic Islamic inheritance rules. For estates involving contested wills, unborn children, missing persons, complex family disputes, or formal court succession, please consult a qualified Mufti and licensed legal counsel.',
    { size: 14, color: '#64748b', rtl: false }
  );

  // Convert pages to JPEG & build PDF binary
  const jpegPages = pages.map((p) => {
    const dataUrl = p.canvas.toDataURL('image/jpeg', 0.88);
    const b64 = dataUrl.split(',')[1] ?? '';
    return {
      jpegBytes: base64ToBytes(b64),
      pixelWidth: p.canvas.width,
      pixelHeight: p.canvas.height,
    };
  });

  const pdfBlob = buildPdfFromJpegPages(jpegPages);
  const safeName = (input.deceasedName.trim() || 'mirath-report')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const stamp = new Date().toISOString().slice(0, 10);
  await saveOrShareBlobFile(pdfBlob, `alnoor-inheritance-${safeName}-${stamp}.pdf`, 'application/pdf');
}
