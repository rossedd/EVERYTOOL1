import React, { useRef, useState } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  FilePlus,
  Loader2,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import type { Language, ToolId } from '../types';
import { translations } from '../i18n/translations';
import {
  downloadBlob,
  formatBytes,
  parsePageRanges,
  shareFileOrFallback,
} from '../utils/fileHelpers';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface PdfToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

interface GeneratedFile {
  name: string;
  blob: Blob;
  previewUrl?: string;
}

export const PdfTools: React.FC<PdfToolsProps> = ({ toolId, lang, onAction }) => {
  const t = translations[lang].common;
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedFile[]>([]);
  const [originalTotalSize, setOriginalTotalSize] = useState(0);

  // Tool-specific options
  const [splitMode, setSplitMode] = useState<'all' | 'range'>('range');
  const [splitAtPage, setSplitAtPage] = useState('1');
  const [extractRange, setExtractRange] = useState('1');
  const [rotateAngle, setRotateAngle] = useState<90 | 180 | 270>(90);
  const [rotateRange, setRotateRange] = useState('');
  const [compressMode, setCompressMode] = useState<'standard' | 'raster'>('standard');
  const [compressQuality, setCompressQuality] = useState(0.65);
  const [imgMargin, setImgMargin] = useState<'none' | 'small'>('small');
  const [pdfImgFormat, setPdfImgFormat] = useState<'png' | 'jpeg'>('png');

  const cancelRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isMultiFile = toolId === 'pdf-merge' || toolId === 'img-to-pdf';
  const acceptsImages = toolId === 'img-to-pdf';

  const clearState = () => {
    results.forEach((r) => {
      if (r.previewUrl) URL.revokeObjectURL(r.previewUrl);
    });
    setResults([]);
    setError(null);
    setProgress(0);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    e.target.value = '';
    if (selected.length === 0) return;

    setError(null);
    clearState();

    const MAX_PDF_BYTES = 60 * 1024 * 1024;
    const MAX_IMG_BYTES = 35 * 1024 * 1024;

    // Validate file types, non-empty, and safe memory limits
    const valid: File[] = [];
    for (const f of selected) {
      if (f.size === 0) {
        setError(
          lang === 'es'
            ? `El archivo "${f.name}" está vacío.`
            : `File "${f.name}" is empty.`
        );
        return;
      }
      if (acceptsImages) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
          setError(
            lang === 'es'
              ? `"${f.name}" no es una imagen JPG, PNG o WEBP válida.`
              : `"${f.name}" is not a valid JPG, PNG, or WEBP image.`
          );
          return;
        }
        if (f.size > MAX_IMG_BYTES) {
          setError(
            lang === 'es'
              ? `"${f.name}" supera el límite seguro de 35 MB en navegador.`
              : `"${f.name}" exceeds the safe 35 MB browser memory limit.`
          );
          return;
        }
      } else {
        if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
          setError(
            lang === 'es'
              ? `"${f.name}" no es un archivo PDF válido.`
              : `"${f.name}" is not a valid PDF file.`
          );
          return;
        }
        if (f.size > MAX_PDF_BYTES) {
          setError(
            lang === 'es'
              ? `"${f.name}" supera el límite seguro de 60 MB para procesamiento local en navegador.`
              : `"${f.name}" exceeds the safe 60 MB limit for local browser processing.`
          );
          return;
        }
      }
      valid.push(f);
    }

    const nextFiles = isMultiFile ? [...files, ...valid] : [valid[0]];
    setFiles(nextFiles);
    setOriginalTotalSize(nextFiles.reduce((sum, f) => sum + f.size, 0));

    // Read page count for single PDF tools
    if (!acceptsImages && !isMultiFile && nextFiles[0]) {
      try {
        const bytes = await nextFiles[0].arrayBuffer();
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
        const count = doc.getPageCount();
        setPageCount(count);
        setSplitAtPage(String(Math.max(1, Math.floor(count / 2))));
        setExtractRange(count > 1 ? `1-${Math.min(2, count)}` : '1');
      } catch {
        setPageCount(null);
        setError(
          lang === 'es'
            ? 'No pudimos leer este PDF. Puede estar dañado o protegido con contraseña.'
            : 'Could not read this PDF. It may be corrupted or password-protected.'
        );
      }
    } else {
      setPageCount(null);
    }
  };

  const moveFile = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= files.length) return;
    const copy = [...files];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setFiles(copy);
  };

  const removeFile = (idx: number) => {
    const copy = files.filter((_, i) => i !== idx);
    setFiles(copy);
    setOriginalTotalSize(copy.reduce((sum, f) => sum + f.size, 0));
    if (copy.length === 0) setPageCount(null);
    clearState();
  };

  const handleCancel = () => {
    cancelRef.current = true;
  };

  const imageFileToPngBytes = async (file: File): Promise<{ bytes: Uint8Array; type: 'png' | 'jpg' }> => {
    if (file.type === 'image/jpeg') {
      return { bytes: new Uint8Array(await file.arrayBuffer()), type: 'jpg' };
    }
    if (file.type === 'image/png') {
      return { bytes: new Uint8Array(await file.arrayBuffer()), type: 'png' };
    }
    // Convert WEBP to PNG via Canvas
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Image conversion failed'))), 'image/png')
    );
    return { bytes: new Uint8Array(await blob.arrayBuffer()), type: 'png' };
  };

  const runProcess = async () => {
    if (files.length === 0) return;
    clearState();
    cancelRef.current = false;
    setProcessing(true);
    setProgress(5);

    try {
      if (toolId === 'pdf-merge') {
        if (files.length < 2) {
          throw new Error(
            lang === 'es' ? 'Selecciona al menos 2 archivos PDF.' : 'Please select at least 2 PDF files.'
          );
        }
        const merged = await PDFDocument.create();
        for (let i = 0; i < files.length; i++) {
          if (cancelRef.current) throw new Error('CANCELLED');
          const bytes = await files[i].arrayBuffer();
          const src = await PDFDocument.load(bytes);
          const pages = await merged.copyPages(src, src.getPageIndices());
          pages.forEach((p) => merged.addPage(p));
          setProgress(Math.round(((i + 1) / files.length) * 90));
        }
        const outBytes = await merged.save({ useObjectStreams: true });
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResults([{ name: 'zyvoria-merged.pdf', blob }]);
        onAction(`${files.length} PDFs -> ${formatBytes(blob.size)}`);
      } else if (toolId === 'pdf-split') {
        const bytes = await files[0].arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const total = src.getPageCount();
        if (total < 2) {
          throw new Error(
            lang === 'es'
              ? 'El PDF solo tiene 1 página y no se puede dividir.'
              : 'This PDF only has 1 page and cannot be split.'
          );
        }

        if (splitMode === 'all') {
          const generated: GeneratedFile[] = [];
          for (let i = 0; i < total; i++) {
            if (cancelRef.current) throw new Error('CANCELLED');
            const outDoc = await PDFDocument.create();
            const [page] = await outDoc.copyPages(src, [i]);
            outDoc.addPage(page);
            const outBytes = await outDoc.save();
            generated.push({
              name: `page-${i + 1}.pdf`,
              blob: new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' }),
            });
            setProgress(Math.round(((i + 1) / total) * 95));
          }
          setResults(generated);
          onAction(`${total} PDFs`);
        } else {
          const splitNum = parseInt(splitAtPage, 10);
          if (isNaN(splitNum) || splitNum < 1 || splitNum >= total) {
            throw new Error(
              lang === 'es'
                ? `El punto de división debe estar entre 1 y ${total - 1}.`
                : `Split page must be between 1 and ${total - 1}.`
            );
          }
          const part1 = await PDFDocument.create();
          const p1Indices = Array.from({ length: splitNum }, (_, i) => i);
          (await part1.copyPages(src, p1Indices)).forEach((p) => part1.addPage(p));
          setProgress(50);
          if (cancelRef.current) throw new Error('CANCELLED');

          const part2 = await PDFDocument.create();
          const p2Indices = Array.from({ length: total - splitNum }, (_, i) => i + splitNum);
          (await part2.copyPages(src, p2Indices)).forEach((p) => part2.addPage(p));

          const b1 = new Blob([(await part1.save()).buffer as ArrayBuffer], { type: 'application/pdf' });
          const b2 = new Blob([(await part2.save()).buffer as ArrayBuffer], { type: 'application/pdf' });
          setResults([
            { name: `part-1-pages-1-${splitNum}.pdf`, blob: b1 },
            { name: `part-2-pages-${splitNum + 1}-${total}.pdf`, blob: b2 },
          ]);
          onAction(`Split 1-${splitNum} & ${splitNum + 1}-${total}`);
        }
      } else if (toolId === 'pdf-extract') {
        const bytes = await files[0].arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const total = src.getPageCount();
        const selectedPages = parsePageRanges(extractRange, total);
        if (selectedPages.length === 0) {
          throw new Error(
            lang === 'es' ? 'Indica al menos una página válida.' : 'Specify at least one valid page.'
          );
        }
        const outDoc = await PDFDocument.create();
        const copied = await outDoc.copyPages(
          src,
          selectedPages.map((p) => p - 1)
        );
        copied.forEach((p) => outDoc.addPage(p));
        setProgress(90);
        const outBytes = await outDoc.save();
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResults([{ name: 'zyvoria-extracted.pdf', blob }]);
        onAction(`${selectedPages.length} pages extracted`);
      } else if (toolId === 'pdf-rotate') {
        const bytes = await files[0].arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const total = doc.getPageCount();
        const indices = rotateRange.trim()
          ? parsePageRanges(rotateRange, total).map((p) => p - 1)
          : doc.getPageIndices();

        indices.forEach((idx) => {
          const page = doc.getPage(idx);
          const current = page.getRotation().angle;
          page.setRotation(degrees((current + rotateAngle) % 360));
        });
        setProgress(90);
        const outBytes = await doc.save();
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResults([{ name: 'zyvoria-rotated.pdf', blob }]);
        onAction(`Rotated ${indices.length} pages ${rotateAngle}°`);
      } else if (toolId === 'pdf-compress') {
        const bytes = await files[0].arrayBuffer();
        if (compressMode === 'standard') {
          const src = await PDFDocument.load(bytes);
          src.setTitle('');
          src.setAuthor('');
          src.setSubject('');
          src.setKeywords([]);
          src.setProducer('Zyvoria');
          src.setCreator('Zyvoria');
          setProgress(75);
          const outBytes = await src.save({ useObjectStreams: true, addDefaultPage: false });
          const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
          setResults([{ name: 'zyvoria-optimized.pdf', blob }]);
          onAction(`${formatBytes(files[0].size)} -> ${formatBytes(blob.size)}`);
        } else {
          // Visual raster compression via pdfjs-dist -> JPEG -> pdf-lib
          const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(bytes) });
          const pdf = await loadingTask.promise;
          const outDoc = await PDFDocument.create();
          for (let i = 1; i <= pdf.numPages; i++) {
            if (cancelRef.current) throw new Error('CANCELLED');
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 1.4 });
            const canvas = document.createElement('canvas');
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('Canvas context unavailable');
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
            const jpgBlob = await new Promise<Blob>((resolve, reject) =>
              canvas.toBlob(
                (b) => (b ? resolve(b) : reject(new Error('Compression failed'))),
                'image/jpeg',
                compressQuality
              )
            );
            const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
            const embedded = await outDoc.embedJpg(jpgBytes);
            const origVp = page.getViewport({ scale: 1 });
            const newPage = outDoc.addPage([origVp.width, origVp.height]);
            newPage.drawImage(embedded, {
              x: 0,
              y: 0,
              width: origVp.width,
              height: origVp.height,
            });
            setProgress(Math.round((i / pdf.numPages) * 90));
          }
          const outBytes = await outDoc.save({ useObjectStreams: true });
          const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
          setResults([{ name: 'zyvoria-compressed.pdf', blob }]);
          onAction(`${formatBytes(files[0].size)} -> ${formatBytes(blob.size)}`);
        }
      } else if (toolId === 'img-to-pdf') {
        const doc = await PDFDocument.create();
        for (let i = 0; i < files.length; i++) {
          if (cancelRef.current) throw new Error('CANCELLED');
          const { bytes, type } = await imageFileToPngBytes(files[i]);
          const embedded = type === 'jpg' ? await doc.embedJpg(bytes) : await doc.embedPng(bytes);
          const margin = imgMargin === 'small' ? 28 : 0;
          const pageWidth = embedded.width + margin * 2;
          const pageHeight = embedded.height + margin * 2;
          const page = doc.addPage([pageWidth, pageHeight]);
          page.drawImage(embedded, {
            x: margin,
            y: margin,
            width: embedded.width,
            height: embedded.height,
          });
          setProgress(Math.round(((i + 1) / files.length) * 90));
        }
        const outBytes = await doc.save();
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResults([{ name: 'zyvoria-images.pdf', blob }]);
        onAction(`${files.length} images -> PDF`);
      } else if (toolId === 'pdf-to-img') {
        const bytes = await files[0].arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(bytes) });
        const pdf = await loadingTask.promise;
        const generated: GeneratedFile[] = [];
        const mime = pdfImgFormat === 'png' ? 'image/png' : 'image/jpeg';

        for (let i = 1; i <= pdf.numPages; i++) {
          if (cancelRef.current) throw new Error('CANCELLED');
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 2.0 });
          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Canvas unavailable');
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          const imgBlob = await new Promise<Blob>((resolve, reject) =>
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error('Render failed'))),
              mime,
              0.92
            )
          );
          generated.push({
            name: `page-${i}.${pdfImgFormat === 'png' ? 'png' : 'jpg'}`,
            blob: imgBlob,
            previewUrl: URL.createObjectURL(imgBlob),
          });
          setProgress(Math.round((i / pdf.numPages) * 95));
        }
        setResults(generated);
        onAction(`${pdf.numPages} pages -> ${pdfImgFormat.toUpperCase()}`);
      }

      setProgress(100);
    } catch (err) {
      const msg = (err as Error).message;
      if (msg === 'CANCELLED') {
        setError(t.cancelled);
      } else {
        setError(msg || (lang === 'es' ? 'Error al procesar el archivo.' : 'Error processing file.'));
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* File Picker */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={isMultiFile}
        accept={acceptsImages ? 'image/jpeg,image/png,image/webp' : 'application/pdf,.pdf'}
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full min-h-[124px] rounded-2xl border-2 border-dashed border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 flex flex-col items-center justify-center gap-2 text-center transition-colors shadow-xs"
      >
        <div className="w-11 h-11 rounded-xl bg-[#7652D6]/12 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA] flex items-center justify-center">
          <FilePlus className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-[#242336] dark:text-white">
          {t.selectFiles}
        </span>
        <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
          {acceptsImages ? 'JPG, PNG, WEBP' : 'PDF'}
          {isMultiFile ? (lang === 'es' ? ' · Múltiples archivos' : ' · Multiple files') : ''}
        </span>
      </button>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
          {files.map((file, idx) => (
            <div key={`${file.name}-${idx}`} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#242336] dark:text-white truncate">
                  {file.name}
                </p>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                  {formatBytes(file.size)}
                  {pageCount !== null && files.length === 1
                    ? ` · ${pageCount} ${lang === 'es' ? 'páginas' : 'pages'}`
                    : ''}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {isMultiFile && files.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveFile(idx, -1)}
                      disabled={idx === 0}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#626477] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731] disabled:opacity-30"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveFile(idx, 1)}
                      disabled={idx === files.length - 1}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#626477] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731] disabled:opacity-30"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#D64A2E] dark:text-[#FF8066] hover:bg-[#FF8066]/10"
                  aria-label="Remove file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tool-specific Options */}
      {files.length > 0 && toolId === 'pdf-split' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div className="flex gap-2 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
            <button
              type="button"
              onClick={() => setSplitMode('range')}
              className={`flex-1 min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                splitMode === 'range'
                  ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                  : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Dividir en 2 partes' : 'Split into 2 parts'}
            </button>
            <button
              type="button"
              onClick={() => setSplitMode('all')}
              className={`flex-1 min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                splitMode === 'all'
                  ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                  : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Cada página por separado' : 'Every page separate'}
            </button>
          </div>
          {splitMode === 'range' && (
            <div>
              <label className="block text-xs font-medium text-[#242336] dark:text-[#C4C4D0] mb-1.5">
                {lang === 'es'
                  ? `Dividir después de la página (1 - ${(pageCount ?? 2) - 1}):`
                  : `Split after page (1 - ${(pageCount ?? 2) - 1}):`}
              </label>
              <input
                type="number"
                min={1}
                max={Math.max(1, (pageCount ?? 2) - 1)}
                value={splitAtPage}
                onChange={(e) => setSplitAtPage(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
              />
            </div>
          )}
        </div>
      )}

      {files.length > 0 && toolId === 'pdf-extract' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-2">
          <label className="block text-xs font-medium text-[#242336] dark:text-[#C4C4D0]">
            {lang === 'es'
              ? `Páginas o rangos a extraer (ej. 1, 3-5 · total ${pageCount ?? '?'})`
              : `Pages or ranges to extract (e.g. 1, 3-5 · total ${pageCount ?? '?'})`}
          </label>
          <input
            type="text"
            value={extractRange}
            onChange={(e) => setExtractRange(e.target.value)}
            placeholder="1, 3-5"
            className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm font-mono text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
          />
        </div>
      )}

      {files.length > 0 && toolId === 'pdf-rotate' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div>
            <span className="block text-xs font-medium text-[#242336] dark:text-[#C4C4D0] mb-2">
              {lang === 'es' ? 'Ángulo de rotación' : 'Rotation angle'}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {([90, 180, 270] as const).map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setRotateAngle(deg)}
                  className={`min-h-[44px] rounded-xl text-sm font-medium border transition-colors tabular-nums ${
                    rotateAngle === deg
                      ? 'bg-[#7652D6] text-white border-[#7652D6]'
                      : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#242336] dark:text-[#C4C4D0] mb-1.5">
              {lang === 'es'
                ? 'Páginas específicas (opcional, vacío = todas)'
                : 'Specific pages (optional, blank = all)'}
            </label>
            <input
              type="text"
              value={rotateRange}
              onChange={(e) => setRotateRange(e.target.value)}
              placeholder={lang === 'es' ? 'Ej. 1, 2-4' : 'E.g. 1, 2-4'}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm font-mono text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />
          </div>
        </div>
      )}

      {files.length > 0 && toolId === 'pdf-compress' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCompressMode('standard')}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                compressMode === 'standard'
                  ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                  : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Optimización estándar (conserva texto)' : 'Standard (preserves vector text)'}
            </button>
            <button
              type="button"
              onClick={() => setCompressMode('raster')}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                compressMode === 'raster'
                  ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                  : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Compresión visual máxima (escaneos)' : 'Max visual compression (scans)'}
            </button>
          </div>
          {compressMode === 'raster' && (
            <div>
              <div className="flex justify-between text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                <span>{lang === 'es' ? 'Calidad visual' : 'Visual quality'}</span>
                <span className="tabular-nums font-medium">{Math.round(compressQuality * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={0.9}
                step={0.05}
                value={compressQuality}
                onChange={(e) => setCompressQuality(parseFloat(e.target.value))}
                className="w-full accent-[#7652D6]"
              />
            </div>
          )}
        </div>
      )}

      {files.length > 0 && toolId === 'img-to-pdf' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#242336] dark:text-[#C4C4D0]">
            {lang === 'es' ? 'Margen alrededor de cada foto' : 'Page margin around photos'}
          </span>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
            <button
              type="button"
              onClick={() => setImgMargin('small')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                imgMargin === 'small' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Margen' : 'Margin'}
            </button>
            <button
              type="button"
              onClick={() => setImgMargin('none')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                imgMargin === 'none' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {lang === 'es' ? 'Sin margen' : 'Full bleed'}
            </button>
          </div>
        </div>
      )}

      {files.length > 0 && toolId === 'pdf-to-img' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#242336] dark:text-[#C4C4D0]">
            {lang === 'es' ? 'Formato de salida' : 'Output format'}
          </span>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
            <button
              type="button"
              onClick={() => setPdfImgFormat('png')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                pdfImgFormat === 'png' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              PNG
            </button>
            <button
              type="button"
              onClick={() => setPdfImgFormat('jpeg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                pdfImgFormat === 'jpeg' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              JPG
            </button>
          </div>
        </div>
      )}

      {/* Action / Progress / Cancel */}
      {files.length > 0 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={processing}
            onClick={runProcess}
            className="flex-1 min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            {processing && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{processing ? `${t.processing} (${progress}%)` : t.process}</span>
          </button>
          {processing && (
            <button
              type="button"
              onClick={handleCancel}
              className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] text-sm font-medium flex items-center gap-1.5 hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
            >
              <X className="w-4 h-4" />
              <span>{t.cancel}</span>
            </button>
          )}
        </div>
      )}

      {processing && (
        <div className="w-full h-2 rounded-full bg-[#7652D6]/15 dark:bg-[#272731] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7652D6] to-[#43C6B7] dark:from-[#A78BFA] dark:to-[#5EEAD4] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="rounded-2xl border border-[#FF8066]/40 bg-[#FF8066]/10 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#D64A2E] dark:text-[#FF8066] shrink-0 mt-0.5" />
          <div className="text-sm text-[#242336] dark:text-white">
            <p className="font-semibold">{t.errorTitle}</p>
            <p className="mt-0.5 text-xs opacity-90">{error}</p>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="rounded-2xl border border-[#43C6B7]/40 bg-[#43C6B7]/10 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#0F8C7E] dark:text-[#5EEAD4]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-semibold">{t.successTitle}</span>
            </div>
            {results.length === 1 && originalTotalSize > 0 && (
              <span className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                {formatBytes(originalTotalSize)} → {formatBytes(results[0].blob.size)}
                {results[0].blob.size < originalTotalSize &&
                  ` (-${Math.round((1 - results[0].blob.size / originalTotalSize) * 100)}%)`}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.map((res, idx) => (
              <div
                key={`${res.name}-${idx}`}
                className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-3 space-y-2.5"
              >
                {res.previewUrl && (
                  <img
                    src={res.previewUrl}
                    alt={res.name}
                    className="w-full h-40 object-contain rounded-lg bg-[#F8F9FC] dark:bg-[#141419]"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#242336] dark:text-white truncate">
                      {res.name}
                    </p>
                    <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                      {formatBytes(res.blob.size)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => downloadBlob(res.blob, res.name)}
                      className="min-h-[40px] px-3 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.download}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => shareFileOrFallback(res.blob, res.name, res.name)}
                      className="min-h-[40px] min-w-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] inline-flex items-center justify-center hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
                      aria-label={t.share}
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
