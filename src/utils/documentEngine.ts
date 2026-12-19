import mammoth from 'mammoth';
import {
  Document as DocxDocument,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import JSZip from 'jszip';
import PptxGenJS from 'pptxgenjs';
import * as XLSX from 'xlsx';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export type DocInputKind =
  | 'pdf'
  | 'docx'
  | 'pptx'
  | 'xlsx'
  | 'csv'
  | 'html'
  | 'markdown'
  | 'text'
  | 'image';

export type DocOutputFormat = 'pdf' | 'docx' | 'pptx' | 'xlsx' | 'csv' | 'html' | 'md' | 'txt';

export interface DocSection {
  title: string;
  paragraphs: string[];
  tableRows?: string[][];
  notes?: string;
}

export interface ParsedDocument {
  kind: DocInputKind;
  fileName: string;
  baseName: string;
  unitLabel: 'pages' | 'slides' | 'sheets' | 'sections' | 'image';
  unitCount: number;
  sections: DocSection[];
  wordCount: number;
}

export const ACCEPTED_DOCUMENT_EXTENSIONS =
  '.pdf,.docx,.pptx,.xlsx,.xls,.csv,.tsv,.md,.markdown,.html,.htm,.txt,.jpg,.jpeg,.png,.webp';

export function detectDocumentKind(file: File): DocInputKind | 'legacy-office' | 'unsupported' {
  const name = file.name.toLowerCase();
  const ext = name.includes('.') ? name.split('.').pop() || '' : '';

  if (ext === 'doc' || ext === 'ppt') return 'legacy-office';
  if (ext === 'pdf' || file.type === 'application/pdf') return 'pdf';
  if (ext === 'docx') return 'docx';
  if (ext === 'pptx') return 'pptx';
  if (ext === 'xlsx' || ext === 'xls' || ext === 'ods') return 'xlsx';
  if (ext === 'csv' || ext === 'tsv') return 'csv';
  if (ext === 'html' || ext === 'htm') return 'html';
  if (ext === 'md' || ext === 'markdown') return 'markdown';
  if (ext === 'txt' || file.type.startsWith('text/')) return 'text';
  if (['jpg', 'jpeg', 'png', 'webp'].includes(ext) || file.type.startsWith('image/')) {
    return 'image';
  }
  return 'unsupported';
}

function countWords(sections: DocSection[]): number {
  let count = 0;
  for (const s of sections) {
    if (s.title) count += s.title.trim().split(/\s+/).filter(Boolean).length;
    for (const p of s.paragraphs) {
      count += p.trim().split(/\s+/).filter(Boolean).length;
    }
    if (s.tableRows) {
      for (const r of s.tableRows) {
        for (const c of r) {
          count += c.trim().split(/\s+/).filter(Boolean).length;
        }
      }
    }
  }
  return count;
}

// Sanitize characters outside WinAnsi for StandardFonts in pdf-lib
function toWinAnsiSafe(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u2026/g, '...')
    .replace(/\t/g, '  ')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ');
}

function parseHtmlToSections(html: string, fallbackTitle: string): DocSection[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style').forEach((el) => el.remove());

  const sections: DocSection[] = [];
  let current: DocSection = { title: fallbackTitle, paragraphs: [] };

  const blocks = doc.body.querySelectorAll('h1, h2, h3, h4, p, li, pre, table');
  if (blocks.length === 0) {
    const plain = (doc.body.textContent || '').trim();
    if (plain) {
      current.paragraphs = plain.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    }
    return [current];
  }

  blocks.forEach((el) => {
    const tag = el.tagName.toLowerCase();
    if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
      const headingText = (el.textContent || '').trim();
      if (headingText) {
        if (current.paragraphs.length > 0 || (current.tableRows && current.tableRows.length > 0)) {
          sections.push(current);
        }
        current = { title: headingText, paragraphs: [] };
      }
    } else if (tag === 'table') {
      const rows: string[][] = [];
      el.querySelectorAll('tr').forEach((tr) => {
        const cells: string[] = [];
        tr.querySelectorAll('th, td').forEach((td) => {
          cells.push((td.textContent || '').replace(/\s+/g, ' ').trim());
        });
        if (cells.length > 0) rows.push(cells);
      });
      if (rows.length > 0) {
        if (current.tableRows) {
          sections.push(current);
          current = { title: current.title, paragraphs: [], tableRows: rows };
        } else {
          current.tableRows = rows;
        }
      }
    } else {
      // Skip paragraphs nested inside table cells to avoid duplication
      if (el.closest('table')) return;
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (text) {
        current.paragraphs.push(tag === 'li' ? `• ${text}` : text);
      }
    }
  });

  if (
    current.paragraphs.length > 0 ||
    (current.tableRows && current.tableRows.length > 0) ||
    sections.length === 0
  ) {
    sections.push(current);
  }
  return sections;
}

const MAX_OFFICE_BYTES = 25 * 1024 * 1024;
const MAX_PDF_BYTES = 60 * 1024 * 1024;
const MAX_PPTX_SLIDES = 200;
const MAX_SHEETS = 40;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export async function parseDocument(file: File, lang: 'es' | 'en'): Promise<ParsedDocument> {
  if (file.size === 0) {
    throw new Error(
      lang === 'es' ? `El archivo "${file.name}" está vacío.` : `File "${file.name}" is empty.`
    );
  }
  const kind = detectDocumentKind(file);
  if (kind === 'legacy-office') {
    throw new Error(
      lang === 'es'
        ? `"${file.name}" usa el formato antiguo (.doc/.ppt). Guárdalo como .docx, .pptx o .pdf para procesarlo localmente sin subirlo a servidores.`
        : `"${file.name}" uses a legacy binary format (.doc/.ppt). Save it as .docx, .pptx, or .pdf for private on-device processing.`
    );
  }
  if (kind === 'unsupported') {
    throw new Error(
      lang === 'es'
        ? `Formato no compatible: "${file.name}".`
        : `Unsupported file format: "${file.name}".`
    );
  }

  const maxBytes = kind === 'pdf' ? MAX_PDF_BYTES : MAX_OFFICE_BYTES;
  if (file.size > maxBytes) {
    const limitLabel = kind === 'pdf' ? '60 MB' : '25 MB';
    throw new Error(
      lang === 'es'
        ? `"${file.name}" supera el límite seguro de ${limitLabel} para procesamiento local en navegador.`
        : `"${file.name}" exceeds the safe ${limitLabel} limit for local browser processing.`
    );
  }

  const baseName = file.name.replace(/\.[^.]+$/, '');

  if (kind === 'pdf') {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
    const sections: DocSection[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const lines: string[] = [];
      let currentLine = '';
      let lastY: number | null = null;
      for (const item of content.items) {
        if (!('str' in item)) continue;
        const y = Array.isArray(item.transform) ? item.transform[5] : null;
        if (lastY !== null && y !== null && Math.abs(y - lastY) > 5) {
          if (currentLine.trim()) lines.push(currentLine.trim());
          currentLine = item.str;
        } else {
          currentLine += (currentLine && item.str ? ' ' : '') + item.str;
        }
        lastY = y;
      }
      if (currentLine.trim()) lines.push(currentLine.trim());
      sections.push({
        title: `${lang === 'es' ? 'Página' : 'Page'} ${i}`,
        paragraphs: lines,
      });
    }
    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'pages',
      unitCount: pdf.numPages,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'docx') {
    const buffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer: buffer });
    const sections = parseHtmlToSections(result.value, baseName);
    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'sections',
      unitCount: sections.length,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'pptx') {
    const buffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const slidePaths = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = parseInt(a.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
        const nb = parseInt(b.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
        return na - nb;
      });

    if (slidePaths.length === 0) {
      throw new Error(
        lang === 'es'
          ? 'No se encontraron diapositivas válidas dentro de este archivo PPTX.'
          : 'No valid slides found inside this PPTX file.'
      );
    }
    if (slidePaths.length > MAX_PPTX_SLIDES) {
      throw new Error(
        lang === 'es'
          ? `Esta presentación supera el límite seguro de ${MAX_PPTX_SLIDES} diapositivas por documento.`
          : `This presentation exceeds the safe limit of ${MAX_PPTX_SLIDES} slides per document.`
      );
    }

    const parser = new DOMParser();
    const sections: DocSection[] = [];

    for (let i = 0; i < slidePaths.length; i++) {
      const xmlStr = await zip.files[slidePaths[i]].async('string');
      const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
      const pNodes = Array.from(xmlDoc.getElementsByTagNameNS('*', 'p'));
      const lines: string[] = [];

      for (const pNode of pNodes) {
        const tNodes = Array.from(pNode.getElementsByTagNameNS('*', 't'));
        const text = tNodes.map((n) => n.textContent || '').join('').trim();
        if (text) lines.push(text);
      }

      // Check speaker notes if available
      const slideNum = slidePaths[i].match(/slide(\d+)\.xml/i)?.[1];
      let notesText = '';
      if (slideNum && zip.files[`ppt/notesSlides/notesSlide${slideNum}.xml`]) {
        const notesXml = await zip.files[`ppt/notesSlides/notesSlide${slideNum}.xml`].async('string');
        const notesDoc = parser.parseFromString(notesXml, 'application/xml');
        const notesT = Array.from(notesDoc.getElementsByTagNameNS('*', 't'));
        notesText = notesT
          .map((n) => n.textContent || '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      }

      const title = lines[0] || `${lang === 'es' ? 'Diapositiva' : 'Slide'} ${i + 1}`;
      const body = lines.length > 1 ? lines.slice(1) : [];
      sections.push({
        title,
        paragraphs: body,
        notes: notesText || undefined,
      });
    }

    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'slides',
      unitCount: sections.length,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'xlsx' || kind === 'csv') {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, {
      type: 'array',
      cellFormula: false,
      cellHTML: false,
      sheetRows: 10000,
    });
    const safeSheetNames = workbook.SheetNames.filter(
      (name) => typeof name === 'string' && !FORBIDDEN_KEYS.has(name)
    ).slice(0, MAX_SHEETS);

    const sections: DocSection[] = safeSheetNames.map((sheetName) => {
      const sheet = Object.prototype.hasOwnProperty.call(workbook.Sheets, sheetName)
        ? workbook.Sheets[sheetName]
        : undefined;
      const rows = sheet
        ? XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' })
        : [];
      const tableRows = rows.map((row) =>
        (Array.isArray(row) ? row : []).map((cell) => String(cell ?? ''))
      );
      return {
        title: sheetName,
        paragraphs: [],
        tableRows,
      };
    });

    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'sheets',
      unitCount: sections.length,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'html') {
    const text = await file.text();
    const sections = parseHtmlToSections(text, baseName);
    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'sections',
      unitCount: sections.length,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'markdown') {
    const text = await file.text();
    const lines = text.split(/\r?\n/);
    const sections: DocSection[] = [];
    let current: DocSection = { title: baseName, paragraphs: [] };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (/^#{1,3}\s+/.test(line)) {
        if (current.paragraphs.length > 0) sections.push(current);
        current = { title: line.replace(/^#{1,3}\s+/, ''), paragraphs: [] };
      } else {
        current.paragraphs.push(line.replace(/^[-*]\s+/, '• '));
      }
    }
    if (current.paragraphs.length > 0 || sections.length === 0) sections.push(current);

    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'sections',
      unitCount: sections.length,
      sections,
      wordCount: countWords(sections),
    };
  }

  if (kind === 'image') {
    return {
      kind,
      fileName: file.name,
      baseName,
      unitLabel: 'image',
      unitCount: 1,
      sections: [{ title: baseName, paragraphs: [] }],
      wordCount: 0,
    };
  }

  // Plain text
  const rawText = await file.text();
  const paras = rawText
    .split(/\r?\n\r?\n+/)
    .map((p) => p.replace(/\r?\n/g, ' ').trim())
    .filter(Boolean);
  const sections: DocSection[] = [{ title: baseName, paragraphs: paras }];
  return {
    kind: 'text',
    fileName: file.name,
    baseName,
    unitLabel: 'sections',
    unitCount: 1,
    sections,
    wordCount: countWords(sections),
  };
}

export async function renderSectionsToPdfBlob(
  sections: DocSection[],
  options?: { title?: string }
): Promise<Blob> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold);
  if (options?.title) pdf.setTitle(options.title);

  const pageW = 595.28; // A4 width
  const pageH = 841.89; // A4 height
  const margin = 48;
  const maxW = pageW - margin * 2;

  let page = pdf.addPage([pageW, pageH]);
  let y = pageH - margin;

  const ensureSpace = (needed: number) => {
    if (y - needed < margin + 18) {
      page = pdf.addPage([pageW, pageH]);
      y = pageH - margin;
    }
  };

  const drawWrapped = (
    text: string,
    size: number,
    lineHeight: number,
    useBold: boolean,
    color = rgb(0.1, 0.12, 0.16)
  ) => {
    const f = useBold ? boldFont : font;
    const safe = toWinAnsiSafe(text);
    const words = safe.split(/\s+/).filter(Boolean);
    if (words.length === 0) return;

    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (f.widthOfTextAtSize(test, size) <= maxW) {
        line = test;
      } else {
        if (line) {
          ensureSpace(lineHeight);
          page.drawText(line, { x: margin, y, size, font: f, color });
          y -= lineHeight;
        }
        // Handle single very long words
        if (f.widthOfTextAtSize(word, size) > maxW) {
          let chunk = '';
          for (const ch of word) {
            if (f.widthOfTextAtSize(chunk + ch, size) > maxW) {
              ensureSpace(lineHeight);
              page.drawText(chunk, { x: margin, y, size, font: f, color });
              y -= lineHeight;
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          line = chunk;
        } else {
          line = word;
        }
      }
    }
    if (line) {
      ensureSpace(lineHeight);
      page.drawText(line, { x: margin, y, size, font: f, color });
      y -= lineHeight;
    }
  };

  sections.forEach((sec, idx) => {
    if (idx > 0) y -= 8;
    if (sec.title) {
      ensureSpace(26);
      drawWrapped(sec.title, 14, 20, true, rgb(0.11, 0.25, 0.62));
      y -= 4;
    }
    for (const para of sec.paragraphs) {
      drawWrapped(para, 10.5, 15, false);
      y -= 4;
    }
    if (sec.tableRows && sec.tableRows.length > 0) {
      for (let rIdx = 0; rIdx < sec.tableRows.length; rIdx++) {
        const rowText = sec.tableRows[rIdx].join('  |  ');
        drawWrapped(rowText, 9.5, 14, rIdx === 0);
      }
      y -= 6;
    }
    if (sec.notes) {
      drawWrapped(`Notes: ${sec.notes}`, 9, 13, false, rgb(0.4, 0.44, 0.5));
      y -= 4;
    }
  });

  // Page numbers
  const pages = pdf.getPages();
  pages.forEach((p, idx) => {
    const label = `${idx + 1} / ${pages.length}`;
    p.drawText(label, {
      x: pageW - margin - font.widthOfTextAtSize(label, 8.5),
      y: 24,
      size: 8.5,
      font,
      color: rgb(0.5, 0.54, 0.6),
    });
  });

  const outBytes = await pdf.save();
  return new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
}

export async function renderSectionsToDocxBlob(
  sections: DocSection[],
  options?: { pdfSourceFile?: File; includePdfImagesIfEmptyText?: boolean }
): Promise<Blob> {
  const children: (Paragraph | Table)[] = [];

  const totalTextChars = sections.reduce(
    (sum, s) => sum + s.paragraphs.join('').length + (s.tableRows?.length || 0),
    0
  );

  // If scanned PDF with almost no selectable text, embed page images cleanly inside DOCX
  if (
    options?.pdfSourceFile &&
    options.includePdfImagesIfEmptyText &&
    totalTextChars < 20
  ) {
    const bytes = await options.pdfSourceFile.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise;
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const vp = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        await page.render({ canvasContext: ctx, viewport: vp, canvas }).promise;
        const pngBlob = await new Promise<Blob>((res, rej) =>
          canvas.toBlob((b) => (b ? res(b) : rej(new Error('Canvas error'))), 'image/png')
        );
        const buf = new Uint8Array(await pngBlob.arrayBuffer());
        const targetW = 580;
        const targetH = Math.round((vp.height / vp.width) * targetW);
        children.push(
          new Paragraph({
            children: [
              new ImageRun({
                data: buf,
                transformation: { width: targetW, height: targetH },
                type: 'png',
              }),
            ],
            pageBreakBefore: i > 1,
          })
        );
      }
    }
  } else {
    sections.forEach((sec, idx) => {
      if (sec.title) {
        children.push(
          new Paragraph({
            text: sec.title,
            heading: idx === 0 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
            spacing: { before: idx === 0 ? 0 : 240, after: 120 },
          })
        );
      }
      for (const para of sec.paragraphs) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: para, size: 22 })],
            spacing: { after: 120 },
          })
        );
      }
      if (sec.tableRows && sec.tableRows.length > 0) {
        const rows = sec.tableRows.map(
          (row, rIdx) =>
            new TableRow({
              children: row.map(
                (cell) =>
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: cell, bold: rIdx === 0, size: 20 })],
                      }),
                    ],
                  })
              ),
            })
        );
        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows,
          })
        );
      }
      if (sec.notes) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: `Notas: ${sec.notes}`, italics: true, size: 20 })],
            spacing: { before: 80, after: 140 },
          })
        );
      }
    });
  }

  const doc = new DocxDocument({
    sections: [{ children }],
  });
  return Packer.toBlob(doc);
}

export async function renderSectionsToPptxBlob(
  sections: DocSection[],
  options?: {
    pdfSourceFile?: File;
    onProgress?: (pct: number) => void;
    isCancelled?: () => boolean;
  }
): Promise<Blob> {
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_16x9';

  if (options?.pdfSourceFile) {
    const bytes = await options.pdfSourceFile.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise;
    for (let i = 1; i <= pdf.numPages; i++) {
      if (options.isCancelled?.()) throw new Error('CANCELLED');
      const page = await pdf.getPage(i);
      const vp = page.getViewport({ scale: 1.6 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        await page.render({ canvasContext: ctx, viewport: vp, canvas }).promise;
        const dataUrl = canvas.toDataURL('image/png');
        const slide = pres.addSlide();
        slide.background = { color: 'F8FAFC' };
        slide.addImage({
          data: dataUrl,
          x: 0.4,
          y: 0.25,
          w: 9.2,
          h: 5.1,
          sizing: { type: 'contain', w: 9.2, h: 5.1 },
        });
        if (sections[i - 1]?.paragraphs.length) {
          slide.addNotes(sections[i - 1].paragraphs.join('\n'));
        }
      }
      options.onProgress?.(Math.round((i / pdf.numPages) * 90));
    }
  } else {
    sections.forEach((sec, idx) => {
      if (options?.isCancelled?.()) throw new Error('CANCELLED');
      // Chunk large paragraph lists cleanly across slides (max 7 bullets per slide)
      const chunks: string[][] = [];
      if (sec.paragraphs.length === 0) {
        chunks.push([]);
      } else {
        for (let i = 0; i < sec.paragraphs.length; i += 7) {
          chunks.push(sec.paragraphs.slice(i, i + 7));
        }
      }

      chunks.forEach((chunk, cIdx) => {
        const slide = pres.addSlide();
        slide.background = { color: 'FFFFFF' };
        const slideTitle =
          chunks.length > 1 ? `${sec.title} (${cIdx + 1}/${chunks.length})` : sec.title;
        slide.addText(slideTitle || `Slide ${idx + 1}`, {
          x: 0.6,
          y: 0.45,
          w: 8.8,
          h: 0.7,
          fontSize: 22,
          bold: true,
          color: '1D4ED8',
        });

        if (chunk.length > 0) {
          slide.addText(chunk.join('\n\n'), {
            x: 0.6,
            y: 1.3,
            w: 8.8,
            h: 3.9,
            fontSize: 13,
            color: '1E293B',
            valign: 'top',
          });
        }

        if (cIdx === 0 && sec.tableRows && sec.tableRows.length > 0) {
          const tableData = sec.tableRows.slice(0, 12).map((row) =>
            row.slice(0, 8).map((cell) => ({ text: cell }))
          );
          slide.addTable(tableData, {
            x: 0.6,
            y: chunk.length > 0 ? 3.2 : 1.35,
            w: 8.8,
            fontSize: 10,
            border: { type: 'solid', color: 'CBD5E1', pt: 1 },
          });
        }

        if (sec.notes && cIdx === 0) {
          slide.addNotes(sec.notes);
        }
      });
    });
  }

  const out = (await pres.write({ outputType: 'blob' })) as Blob;
  return out;
}

export function renderSectionsToXlsxBlob(sections: DocSection[]): Blob {
  const wb = XLSX.utils.book_new();
  sections.forEach((sec, idx) => {
    const sheetName = (sec.title || `Sheet${idx + 1}`).slice(0, 31).replace(/[\\/?*[\]]/g, '_');
    const data: string[][] =
      sec.tableRows && sec.tableRows.length > 0
        ? sec.tableRows
        : [
            [sec.title || 'Content'],
            ...sec.paragraphs.map((p) => [p]),
          ];
    const ws = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, sheetName || `Sheet${idx + 1}`);
  });
  const arr = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  return new Blob([arr], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

export function renderSectionsToCsvBlob(sections: DocSection[]): Blob {
  const lines: string[] = [];
  const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

  sections.forEach((sec) => {
    if (sec.tableRows && sec.tableRows.length > 0) {
      sec.tableRows.forEach((r) => lines.push(r.map(escapeCell).join(',')));
    } else {
      if (sec.title) lines.push(escapeCell(sec.title));
      sec.paragraphs.forEach((p) => lines.push(escapeCell(p)));
    }
  });
  // UTF-8 BOM for clean Excel compatibility with Spanish accents
  return new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
}

export function renderSectionsToHtmlBlob(sections: DocSection[], title: string): Blob {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const body = sections
    .map((sec) => {
      const h = sec.title ? `<h2>${esc(sec.title)}</h2>` : '';
      const p = sec.paragraphs.map((item) => `<p>${esc(item)}</p>`).join('\n');
      const t =
        sec.tableRows && sec.tableRows.length > 0
          ? `<table>${sec.tableRows
              .map(
                (r, rIdx) =>
                  `<tr>${r
                    .map((c) => (rIdx === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`))
                    .join('')}</tr>`
              )
              .join('')}</table>`
          : '';
      return `<section>${h}${p}${t}</section>`;
    })
    .join('\n');

  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(title)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1.25rem; line-height: 1.6; color: #0f172a; }
  h2 { color: #1d4ed8; margin-top: 2rem; }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: 0.9rem; }
  th, td { border: 1px solid #cbd5e1; padding: 0.5rem 0.65rem; text-align: left; }
  th { background: #f1f5f9; }
</style>
</head>
<body>
${body}
</body>
</html>`;

  return new Blob([html], { type: 'text/html;charset=utf-8' });
}

export function renderSectionsToMarkdownBlob(sections: DocSection[]): Blob {
  const parts: string[] = [];
  sections.forEach((sec) => {
    if (sec.title) parts.push(`## ${sec.title}`);
    sec.paragraphs.forEach((p) => parts.push(p));
    if (sec.tableRows && sec.tableRows.length > 0) {
      const header = `| ${sec.tableRows[0].join(' | ')} |`;
      const sep = `| ${sec.tableRows[0].map(() => '---').join(' | ')} |`;
      const rows = sec.tableRows.slice(1).map((r) => `| ${r.join(' | ')} |`);
      parts.push([header, sep, ...rows].join('\n'));
    }
    if (sec.notes) parts.push(`> ${sec.notes}`);
  });
  return new Blob([parts.join('\n\n')], { type: 'text/markdown;charset=utf-8' });
}

export function renderSectionsToTextBlob(sections: DocSection[]): Blob {
  const parts: string[] = [];
  sections.forEach((sec) => {
    if (sec.title) parts.push(sec.title);
    sec.paragraphs.forEach((p) => parts.push(p));
    if (sec.tableRows && sec.tableRows.length > 0) {
      sec.tableRows.forEach((r) => parts.push(r.join('\t')));
    }
    if (sec.notes) parts.push(`[Notes] ${sec.notes}`);
  });
  return new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' });
}

export async function convertDocumentToTarget(
  parsed: ParsedDocument,
  rawFile: File,
  target: DocOutputFormat,
  onProgress?: (pct: number) => void,
  isCancelled?: () => boolean
): Promise<{ blob: Blob; filename: string }> {
  onProgress?.(20);
  const outName = `${parsed.baseName}-zyvoria.${target}`;

  if (target === 'pdf') {
    if (parsed.kind === 'pdf') {
      return { blob: rawFile, filename: outName };
    }
    const blob = await renderSectionsToPdfBlob(parsed.sections, { title: parsed.baseName });
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'docx') {
    const blob = await renderSectionsToDocxBlob(parsed.sections, {
      pdfSourceFile: parsed.kind === 'pdf' ? rawFile : undefined,
      includePdfImagesIfEmptyText: true,
    });
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'pptx') {
    const blob = await renderSectionsToPptxBlob(parsed.sections, {
      pdfSourceFile: parsed.kind === 'pdf' ? rawFile : undefined,
      onProgress,
      isCancelled,
    });
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'xlsx') {
    const blob = renderSectionsToXlsxBlob(parsed.sections);
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'csv') {
    const blob = renderSectionsToCsvBlob(parsed.sections);
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'html') {
    const blob = renderSectionsToHtmlBlob(parsed.sections, parsed.baseName);
    onProgress?.(100);
    return { blob, filename: outName };
  }

  if (target === 'md') {
    const blob = renderSectionsToMarkdownBlob(parsed.sections);
    onProgress?.(100);
    return { blob, filename: outName };
  }

  const blob = renderSectionsToTextBlob(parsed.sections);
  onProgress?.(100);
  return { blob, filename: outName };
}
