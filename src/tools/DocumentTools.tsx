import React, { useRef, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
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
import {
  ACCEPTED_DOCUMENT_EXTENSIONS,
  convertDocumentToTarget,
  detectDocumentKind,
  parseDocument,
  renderSectionsToDocxBlob,
  renderSectionsToPdfBlob,
  renderSectionsToPptxBlob,
  renderSectionsToTextBlob,
  type DocOutputFormat,
  type DocSection,
  type ParsedDocument,
} from '../utils/documentEngine';

interface DocumentToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

interface GeneratedDocFile {
  name: string;
  blob: Blob;
}

const ALL_OUTPUT_FORMATS: { id: DocOutputFormat; label: string; desc: { es: string; en: string } }[] = [
  { id: 'pdf', label: 'PDF', desc: { es: 'Documento portátil', en: 'Portable Document' } },
  { id: 'docx', label: 'Word (.docx)', desc: { es: 'Documento editable', en: 'Word Document' } },
  { id: 'pptx', label: 'PowerPoint (.pptx)', desc: { es: 'Presentación', en: 'Slide Deck' } },
  { id: 'xlsx', label: 'Excel (.xlsx)', desc: { es: 'Hoja de cálculo', en: 'Spreadsheet' } },
  { id: 'csv', label: 'CSV', desc: { es: 'Tabla de datos', en: 'Comma-separated' } },
  { id: 'html', label: 'HTML', desc: { es: 'Página web', en: 'Web Page' } },
  { id: 'md', label: 'Markdown (.md)', desc: { es: 'Texto estructurado', en: 'Markdown' } },
  { id: 'txt', label: 'TXT', desc: { es: 'Texto plano', en: 'Plain Text' } },
];

export const DocumentTools: React.FC<DocumentToolsProps> = ({ toolId, lang, onAction }) => {
  const t = translations[lang].common;
  const inputRef = useRef<HTMLInputElement>(null);
  const cancelRef = useRef(false);

  const [files, setFiles] = useState<File[]>([]);
  const [parsedDocs, setParsedDocs] = useState<ParsedDocument[]>([]);
  const [parsing, setParsing] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedDocFile[]>([]);
  const [copied, setCopied] = useState(false);

  // Converter target
  const [targetFormat, setTargetFormat] = useState<DocOutputFormat>('pdf');

  // Merger target
  const [mergeTarget, setMergeTarget] = useState<'pdf' | 'docx' | 'pptx' | 'txt'>('pdf');

  // Extractor options
  const [extractRange, setExtractRange] = useState('1');
  const [extractTarget, setExtractTarget] = useState<'pdf' | 'docx' | 'pptx' | 'txt'>('pdf');

  // Inspector search filter
  const [inspectSearch, setInspectSearch] = useState('');

  const isMultiFile = toolId === 'doc-merge';
  const primaryParsed = parsedDocs[0] || null;

  const formatUnitLabel = (doc: ParsedDocument) => {
    const map = {
      pages: lang === 'es' ? 'páginas' : 'pages',
      slides: lang === 'es' ? 'diapositivas' : 'slides',
      sheets: lang === 'es' ? 'hojas' : 'sheets',
      sections: lang === 'es' ? 'secciones' : 'sections',
      image: lang === 'es' ? 'imagen' : 'image',
    };
    return `${doc.unitCount} ${map[doc.unitLabel]}`;
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    e.target.value = '';
    if (selected.length === 0) return;

    setError(null);
    setResults([]);
    setParsing(true);

    try {
      const nextFiles: File[] = [];
      const nextParsed: ParsedDocument[] = [];

      for (const file of selected) {
        if (file.size === 0) {
          throw new Error(
            lang === 'es' ? `El archivo "${file.name}" está vacío.` : `File "${file.name}" is empty.`
          );
        }
        const kind = detectDocumentKind(file);
        if (kind === 'image' && toolId !== 'doc-merge') {
          throw new Error(
            lang === 'es'
              ? 'Usa "Imágenes a PDF" o "Unir todo tipo de documentos" para procesar fotos.'
              : 'Use "Images to PDF" or "Merge Any Documents" for image files.'
          );
        }
        const parsed = await parseDocument(file, lang);
        nextFiles.push(file);
        nextParsed.push(parsed);
      }

      if (isMultiFile) {
        setFiles((prev) => [...prev, ...nextFiles]);
        setParsedDocs((prev) => [...prev, ...nextParsed]);
      } else {
        setFiles([nextFiles[0]]);
        setParsedDocs([nextParsed[0]]);
        const firstDoc = nextParsed[0];
        if (firstDoc.kind === 'pdf') setTargetFormat('docx');
        else setTargetFormat('pdf');

        if (firstDoc.unitCount > 1) {
          setExtractRange(`1-${Math.min(2, firstDoc.unitCount)}`);
        } else {
          setExtractRange('1');
        }
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setParsing(false);
    }
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= files.length) return;
    const fCopy = [...files];
    const pCopy = [...parsedDocs];
    [fCopy[idx], fCopy[target]] = [fCopy[target], fCopy[idx]];
    [pCopy[idx], pCopy[target]] = [pCopy[target], pCopy[idx]];
    setFiles(fCopy);
    setParsedDocs(pCopy);
  };

  const removeItem = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setParsedDocs((prev) => prev.filter((_, i) => i !== idx));
    setResults([]);
  };

  const handleConvert = async () => {
    if (!primaryParsed || !files[0]) return;
    setProcessing(true);
    setProgress(10);
    setError(null);
    setResults([]);
    cancelRef.current = false;

    try {
      const { blob, filename } = await convertDocumentToTarget(
        primaryParsed,
        files[0],
        targetFormat,
        setProgress,
        () => cancelRef.current
      );
      setResults([{ name: filename, blob }]);
      onAction(`${primaryParsed.kind.toUpperCase()} -> ${targetFormat.toUpperCase()}`);
    } catch (err) {
      const msg = (err as Error).message;
      setError(msg === 'CANCELLED' ? t.cancelled : msg);
    } finally {
      setProcessing(false);
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError(
        lang === 'es' ? 'Selecciona al menos 2 documentos o archivos.' : 'Select at least 2 files.'
      );
      return;
    }

    setProcessing(true);
    setProgress(5);
    setError(null);
    setResults([]);
    cancelRef.current = false;

    try {
      if (mergeTarget === 'pdf') {
        const mergedPdf = await PDFDocument.create();

        for (let i = 0; i < files.length; i++) {
          if (cancelRef.current) throw new Error('CANCELLED');
          const file = files[i];
          const parsed = parsedDocs[i];

          if (parsed.kind === 'pdf') {
            const src = await PDFDocument.load(await file.arrayBuffer());
            const copied = await mergedPdf.copyPages(src, src.getPageIndices());
            copied.forEach((p) => mergedPdf.addPage(p));
          } else if (parsed.kind === 'image') {
            let imgBytes: Uint8Array;
            let isJpg = file.type === 'image/jpeg';
            if (isJpg || file.type === 'image/png') {
              imgBytes = new Uint8Array(await file.arrayBuffer());
            } else {
              const bmp = await createImageBitmap(file);
              const c = document.createElement('canvas');
              c.width = bmp.width;
              c.height = bmp.height;
              const ctx = c.getContext('2d');
              if (!ctx) throw new Error('Canvas unavailable');
              ctx.drawImage(bmp, 0, 0);
              bmp.close();
              const pngBlob = await new Promise<Blob>((res, rej) =>
                c.toBlob((b) => (b ? res(b) : rej(new Error('Image error'))), 'image/png')
              );
              imgBytes = new Uint8Array(await pngBlob.arrayBuffer());
              isJpg = false;
            }
            const embedded = isJpg
              ? await mergedPdf.embedJpg(imgBytes)
              : await mergedPdf.embedPng(imgBytes);
            const page = mergedPdf.addPage([embedded.width + 56, embedded.height + 56]);
            page.drawImage(embedded, {
              x: 28,
              y: 28,
              width: embedded.width,
              height: embedded.height,
            });
          } else {
            const subPdfBlob = await renderSectionsToPdfBlob(parsed.sections, {
              title: parsed.baseName,
            });
            const subPdf = await PDFDocument.load(await subPdfBlob.arrayBuffer());
            const copied = await mergedPdf.copyPages(subPdf, subPdf.getPageIndices());
            copied.forEach((p) => mergedPdf.addPage(p));
          }

          setProgress(Math.round(((i + 1) / files.length) * 90));
        }

        const outBytes = await mergedPdf.save({ useObjectStreams: true });
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResults([{ name: 'zyvoria-unified.pdf', blob }]);
        onAction(`Merged ${files.length} docs -> PDF`);
      } else {
        const combinedSections: DocSection[] = parsedDocs.flatMap((doc) => doc.sections);
        setProgress(50);
        let blob: Blob;
        let name: string;

        if (mergeTarget === 'docx') {
          blob = await renderSectionsToDocxBlob(combinedSections);
          name = 'zyvoria-unified.docx';
        } else if (mergeTarget === 'pptx') {
          blob = await renderSectionsToPptxBlob(combinedSections, {
            onProgress: setProgress,
            isCancelled: () => cancelRef.current,
          });
          name = 'zyvoria-unified.pptx';
        } else {
          blob = renderSectionsToTextBlob(combinedSections);
          name = 'zyvoria-unified.txt';
        }

        setResults([{ name, blob }]);
        onAction(`Merged ${files.length} docs -> ${mergeTarget.toUpperCase()}`);
      }
      setProgress(100);
    } catch (err) {
      const msg = (err as Error).message;
      setError(msg === 'CANCELLED' ? t.cancelled : msg);
    } finally {
      setProcessing(false);
    }
  };

  const handleExtract = async () => {
    if (!primaryParsed || !files[0]) return;
    setProcessing(true);
    setProgress(15);
    setError(null);
    setResults([]);
    cancelRef.current = false;

    try {
      const maxUnits = primaryParsed.sections.length;
      const selected = parsePageRanges(extractRange, maxUnits);
      if (selected.length === 0) {
        throw new Error(
          lang === 'es' ? 'Indica al menos un número válido.' : 'Enter at least one valid unit number.'
        );
      }

      if (primaryParsed.kind === 'pdf' && extractTarget === 'pdf') {
        const src = await PDFDocument.load(await files[0].arrayBuffer());
        const out = await PDFDocument.create();
        const copied = await out.copyPages(
          src,
          selected.map((n) => n - 1)
        );
        copied.forEach((p) => out.addPage(p));
        const blob = new Blob([(await out.save()).buffer as ArrayBuffer], {
          type: 'application/pdf',
        });
        setResults([{ name: `${primaryParsed.baseName}-extracted.pdf`, blob }]);
      } else {
        const chosenSections = selected.map((n) => primaryParsed.sections[n - 1]);
        let blob: Blob;
        if (extractTarget === 'pdf') {
          blob = await renderSectionsToPdfBlob(chosenSections, { title: primaryParsed.baseName });
        } else if (extractTarget === 'docx') {
          blob = await renderSectionsToDocxBlob(chosenSections);
        } else if (extractTarget === 'pptx') {
          blob = await renderSectionsToPptxBlob(chosenSections, {
            onProgress: setProgress,
            isCancelled: () => cancelRef.current,
          });
        } else {
          blob = renderSectionsToTextBlob(chosenSections);
        }
        setResults([{ name: `${primaryParsed.baseName}-extracted.${extractTarget}`, blob }]);
      }

      setProgress(100);
      onAction(`Extracted ${selected.length} units -> ${extractTarget.toUpperCase()}`);
    } catch (err) {
      const msg = (err as Error).message;
      setError(msg === 'CANCELLED' ? t.cancelled : msg);
    } finally {
      setProcessing(false);
    }
  };

  const getInspectorPlainText = (): string => {
    if (!primaryParsed) return '';
    return primaryParsed.sections
      .map((sec) => {
        const lines = [sec.title, ...sec.paragraphs];
        if (sec.tableRows) {
          sec.tableRows.forEach((r) => lines.push(r.join('\t')));
        }
        if (sec.notes) lines.push(`[Notas] ${sec.notes}`);
        return lines.filter(Boolean).join('\n');
      })
      .join('\n\n');
  };

  return (
    <div className="space-y-5">
      <input
        ref={inputRef}
        type="file"
        multiple={isMultiFile}
        accept={ACCEPTED_DOCUMENT_EXTENSIONS}
        onChange={handleFileSelect}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={parsing}
        className="w-full min-h-[124px] rounded-2xl border-2 border-dashed border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 flex flex-col items-center justify-center gap-2 text-center transition-colors shadow-xs"
      >
        <div className="w-11 h-11 rounded-xl bg-[#7652D6]/12 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA] flex items-center justify-center">
          {parsing ? <Loader2 className="w-5 h-5 animate-spin" /> : <FilePlus className="w-5 h-5" />}
        </div>
        <span className="text-sm font-semibold text-[#242336] dark:text-white">
          {parsing ? t.processing : t.selectFiles}
        </span>
        <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
          PDF · Word (.docx) · PowerPoint (.pptx) · Excel (.xlsx) · CSV · Markdown · HTML · TXT
          {isMultiFile ? (lang === 'es' ? ' · Fotos' : ' · Images') : ''}
        </span>
      </button>

      {/* Selected Files Summary */}
      {files.length > 0 && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
          {files.map((file, idx) => {
            const p = parsedDocs[idx];
            return (
              <div key={`${file.name}-${idx}`} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#242336] dark:text-white truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                    {p ? `${p.kind.toUpperCase()} · ${formatUnitLabel(p)} · ${p.wordCount} ${lang === 'es' ? 'palabras' : 'words'}` : ''}
                    {' · '}
                    {formatBytes(file.size)}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {isMultiFile && files.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, -1)}
                        disabled={idx === 0}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#626477] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731] disabled:opacity-30"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, 1)}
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
                    onClick={() => removeItem(idx)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#D64A2E] dark:text-[#FF8066] hover:bg-[#FF8066]/10"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 1. Universal Document Converter */}
      {toolId === 'doc-convert' && primaryParsed && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div>
            <h3 className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mb-2.5">
              {lang === 'es' ? 'Elige el formato de destino' : 'Choose output format'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ALL_OUTPUT_FORMATS.filter((fmt) => fmt.id !== primaryParsed.kind).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setTargetFormat(fmt.id)}
                  className={`min-h-[54px] p-2.5 rounded-xl border text-left transition-colors ${
                    targetFormat === fmt.id
                      ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                      : 'border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6]/50 dark:hover:border-[#A78BFA]/50 text-[#242336] dark:text-[#C4C4D0]'
                  }`}
                >
                  <div className="text-xs font-bold">{fmt.label}</div>
                  <div className="text-[11px] opacity-75 truncate">{fmt.desc[lang]}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleConvert}
              className="flex-1 min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              {processing && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {processing
                  ? `${t.processing} (${progress}%)`
                  : lang === 'es'
                  ? `Convertir a ${targetFormat.toUpperCase()}`
                  : `Convert to ${targetFormat.toUpperCase()}`}
              </span>
            </button>
            {processing && (
              <button
                type="button"
                onClick={() => {
                  cancelRef.current = true;
                }}
                className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] text-sm font-medium inline-flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>{t.cancel}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. Universal Document Merger */}
      {toolId === 'doc-merge' && files.length > 0 && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div>
            <span className="block text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mb-2">
              {lang === 'es' ? 'Formato del documento unido' : 'Merged document format'}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { id: 'pdf', label: 'PDF Unificado' },
                  { id: 'docx', label: 'Word (.docx)' },
                  { id: 'pptx', label: 'PowerPoint (.pptx)' },
                  { id: 'txt', label: 'TXT' },
                ] as const
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setMergeTarget(fmt.id)}
                  className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold transition-colors ${
                    mergeTarget === fmt.id
                      ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                      : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={processing || files.length < 2}
              onClick={handleMerge}
              className="flex-1 min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              {processing && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {processing
                  ? `${t.processing} (${progress}%)`
                  : lang === 'es'
                  ? `Unir ${files.length} archivos en ${mergeTarget.toUpperCase()}`
                  : `Merge ${files.length} files to ${mergeTarget.toUpperCase()}`}
              </span>
            </button>
            {processing && (
              <button
                type="button"
                onClick={() => {
                  cancelRef.current = true;
                }}
                className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-medium inline-flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>{t.cancel}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. Universal Document Extractor & Splitter */}
      {toolId === 'doc-extract' && primaryParsed && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mb-1.5">
              {lang === 'es'
                ? `Indica qué ${primaryParsed.unitLabel === 'slides' ? 'diapositivas' : primaryParsed.unitLabel === 'sheets' ? 'hojas' : 'páginas/secciones'} extraer (1-${primaryParsed.sections.length}, ej. 1, 2-4):`
                : `Select ${primaryParsed.unitLabel} to extract (1-${primaryParsed.sections.length}, e.g. 1, 2-4):`}
            </label>
            <input
              type="text"
              value={extractRange}
              onChange={(e) => setExtractRange(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm font-mono text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />
          </div>

          <div className="max-h-40 overflow-y-auto rounded-xl border border-[#E5E7F0]/70 dark:border-[#2D2D38] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
            {primaryParsed.sections.map((sec, idx) => (
              <div key={idx} className="px-3 py-2 text-xs flex items-center justify-between gap-2">
                <span className="font-mono text-[#626477] dark:text-[#C4C4D0] tabular-nums">#{idx + 1}</span>
                <span className="flex-1 truncate font-medium text-[#242336] dark:text-[#C4C4D0]">
                  {sec.title}
                </span>
              </div>
            ))}
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mb-2">
              {lang === 'es' ? 'Exportar selección como' : 'Export selection as'}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {(['pdf', 'docx', 'pptx', 'txt'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExtractTarget(fmt)}
                  className={`min-h-[42px] rounded-xl border text-xs font-semibold uppercase transition-colors ${
                    extractTarget === fmt
                      ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                      : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={processing}
            onClick={handleExtract}
            className="w-full min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            {processing && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{processing ? t.processing : lang === 'es' ? 'Extraer selección' : 'Extract selection'}</span>
          </button>
        </div>
      )}

      {/* 4. Universal Document Reader & Text Extractor */}
      {toolId === 'doc-inspect' && primaryParsed && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
            <input
              type="search"
              value={inspectSearch}
              onChange={(e) => setInspectSearch(e.target.value)}
              placeholder={lang === 'es' ? 'Buscar dentro del documento...' : 'Search inside document...'}
              className="w-full min-h-[42px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />

            <div className="max-h-96 overflow-y-auto space-y-4 pr-1">
              {primaryParsed.sections
                .filter((sec) => {
                  if (!inspectSearch.trim()) return true;
                  const q = inspectSearch.toLowerCase();
                  return (
                    sec.title.toLowerCase().includes(q) ||
                    sec.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
                    (sec.tableRows?.some((r) => r.some((c) => c.toLowerCase().includes(q))) ?? false)
                  );
                })
                .map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] p-3.5 space-y-2"
                  >
                    <h4 className="text-xs font-bold text-[#7652D6] dark:text-[#5EEAD4]">
                      {sec.title}
                    </h4>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-xs text-[#242336] dark:text-[#C4C4D0] leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.tableRows && sec.tableRows.length > 0 && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs border-collapse">
                          <tbody>
                            {sec.tableRows.slice(0, 30).map((row, rIdx) => (
                              <tr key={rIdx} className="border-b border-[#E5E7F0] dark:border-[#2D2D38]">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-1.5 px-2 whitespace-nowrap ${
                                      rIdx === 0 ? 'font-semibold' : ''
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {sec.notes && (
                      <p className="text-[11px] italic text-[#626477] dark:text-[#C4C4D0]">
                        {lang === 'es' ? 'Notas:' : 'Notes:'} {sec.notes}
                      </p>
                    )}
                  </div>
                ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38]">
              <button
                type="button"
                onClick={async () => {
                  const txt = getInspectorPlainText();
                  await navigator.clipboard.writeText(txt);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1600);
                  onAction('Copied document text');
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.copied : lang === 'es' ? 'Copiar todo el texto' : 'Copy all text'}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadBlob(
                    renderSectionsToTextBlob(primaryParsed.sections),
                    `${primaryParsed.baseName}.txt`
                  )
                }
                className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>TXT</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {processing && (
        <div className="w-full h-2 rounded-full bg-[#7652D6]/15 dark:bg-[#272731] overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#7652D6] to-[#43C6B7] dark:from-[#A78BFA] dark:to-[#5EEAD4] transition-all duration-150" style={{ width: `${progress}%` }} />
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-[#FF8066]/40 bg-[#FF8066]/10 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#D64A2E] dark:text-[#FF8066] shrink-0 mt-0.5" />
          <div className="text-sm text-[#242336] dark:text-white">
            <p className="font-semibold">{t.errorTitle}</p>
            <p className="mt-0.5 text-xs opacity-90 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="rounded-2xl border border-[#43C6B7]/40 bg-[#43C6B7]/10 p-4 space-y-3">
          <div className="flex items-center gap-2 text-[#0F8C7E] dark:text-[#5EEAD4]">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm font-semibold">{t.successTitle}</span>
          </div>

          {results.map((res, idx) => (
            <div
              key={`${res.name}-${idx}`}
              className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#242336] dark:text-white truncate">
                  {res.name}
                </p>
                <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0] tabular-nums">{formatBytes(res.blob.size)}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => downloadBlob(res.blob, res.name)}
                  className="min-h-[42px] px-3.5 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.download}</span>
                </button>
                <button
                  type="button"
                  onClick={() => shareFileOrFallback(res.blob, res.name, res.name)}
                  className="min-h-[42px] min-w-[42px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] inline-flex items-center justify-center hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
                  aria-label={t.share}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
