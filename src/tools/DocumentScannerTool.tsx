import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Copy,
  Crop,
  Download,
  Eye,
  FileArchive,
  FileText,
  Image as ImageIcon,
  Loader2,
  Maximize2,
  RotateCcw,
  RotateCw,
  ScanLine,
  Share2,
  SlidersHorizontal,
  Sparkles,
  SwitchCamera,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import JSZip from 'jszip';
import type { Language } from '../types';
import { downloadBlob, shareFileOrFallback } from '../utils/fileHelpers';
import {
  FULL_CORNERS,
  detectDocumentCorners,
  drawRotatedImage,
  exportOcrTextToDocx,
  exportPagesToPdf,
  fileToNormalizedDataUrl,
  loadImageElement,
  renderProcessedPage,
  type Point2D,
  type QuadCorners,
  type ScanFilterMode,
  type ScannedPage,
} from '../utils/documentScannerEngine';

interface DocumentScannerToolProps {
  lang: Language;
  onAction: (summary: string) => void;
}

type OcrLang = 'spa' | 'eng' | 'spa+eng';

const MAX_UPLOAD_MB = 25;

function rotateCornersCW(corners: QuadCorners): QuadCorners {
  // Rotating image 90° clockwise: (x, y) -> (1 - y, x)
  // New TL was old BL, new TR was old TL, new BR was old TR, new BL was old BR
  const map = (p: Point2D): Point2D => ({
    x: Math.max(0, Math.min(1, 1 - p.y)),
    y: Math.max(0, Math.min(1, p.x)),
  });
  return [map(corners[3]), map(corners[0]), map(corners[1]), map(corners[2])];
}

function rotateCornersCCW(corners: QuadCorners): QuadCorners {
  // Rotating image 90° counter-clockwise: (x, y) -> (y, 1 - x)
  // New TL was old TR, new TR was old BR, new BR was old BL, new BL was old TL
  const map = (p: Point2D): Point2D => ({
    x: Math.max(0, Math.min(1, p.y)),
    y: Math.max(0, Math.min(1, 1 - p.x)),
  });
  return [map(corners[1]), map(corners[2]), map(corners[3]), map(corners[0])];
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const DocumentScannerTool: React.FC<DocumentScannerToolProps> = ({ lang, onAction }) => {
  const isEs = lang === 'es';

  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'edit-corners' | 'preview'>('preview');
  const [previewGalleryOpen, setPreviewGalleryOpen] = useState(false);

  // Camera state
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraLoading, setCameraLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Upload & processing status
  const [busyMessage, setBusyMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Cached rotated canvases & processed dataURLs per page for snappy previews
  const [rotatedPreviewUrl, setRotatedPreviewUrl] = useState<string | null>(null);
  const [processedPreviewUrl, setProcessedPreviewUrl] = useState<string | null>(null);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [exportPreviewUrls, setExportPreviewUrls] = useState<string[]>([]);
  const [activeCornerDrag, setActiveCornerDrag] = useState<number | null>(null);
  const cropBoxRef = useRef<HTMLDivElement | null>(null);

  // OCR state
  const [ocrLang, setOcrLang] = useState<OcrLang>(isEs ? 'spa' : 'eng');
  const [ocrRunning, setOcrRunning] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStatusText, setOcrStatusText] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  // Export state
  const [exportBusy, setExportBusy] = useState<string | null>(null);

  const selectedPage = pages.find((p) => p.id === selectedId) || pages[0] || null;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((curr) => (curr === msg ? null : curr)), 2600);
  }, []);

  // Stop camera tracks safely
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraOpen(false);
    setCameraLoading(false);
  }, []);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  // Request camera permission ONLY when user clicks "Open camera"
  const startCamera = useCallback(
    async (facing: 'environment' | 'user' = cameraFacing) => {
      setErrorMsg(null);
      setCameraError(null);
      setCameraLoading(true);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraLoading(false);
        setCameraError(
          isEs
            ? 'Tu navegador no permite acceso directo a la cámara. Puedes subir fotografías desde tu galería o archivos.'
            : 'Your browser does not support direct camera access. You can upload photos from your gallery or files.'
        );
        return;
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: facing },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });
        streamRef.current = stream;
        setCameraFacing(facing);
        setCameraOpen(true);
        requestAnimationFrame(() => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(() => {});
          }
        });
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setCameraError(
            isEs
              ? 'Permiso de cámara denegado. Habilita el acceso en tu navegador o sube tus fotos desde la galería.'
              : 'Camera permission denied. Enable access in your browser settings or upload photos from your gallery.'
          );
        } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setCameraError(
            isEs
              ? 'No se detectó ninguna cámara disponible en este dispositivo.'
              : 'No available camera was detected on this device.'
          );
        } else {
          setCameraError(
            isEs
              ? 'No fue posible iniciar la cámara en este momento. Intenta subir una fotografía.'
              : 'Could not start the camera right now. Try uploading a photo instead.'
          );
        }
      } finally {
        setCameraLoading(false);
      }
    },
    [cameraFacing, isEs]
  );

  // Helper to ingest a source dataUrl into a new ScannedPage with auto edge detection
  const addPageFromDataUrl = useCallback(
    async (dataUrl: string, width: number, height: number, openInEditor = true) => {
      const img = await loadImageElement(dataUrl);
      const baseCanvas = drawRotatedImage(img, 0, 1100);
      const detected = detectDocumentCorners(baseCanvas);

      const newPage: ScannedPage = {
        id: uid(),
        sourceDataUrl: dataUrl,
        width,
        height,
        rotation: 0,
        corners: detected.corners,
        edgeConfidence: detected.confidence,
        filter: 'color',
        brightness: 4,
        contrast: 12,
        ocrText: '',
      };

      // Generate quick thumbnail
      const processed = renderProcessedPage(
        baseCanvas,
        newPage.corners,
        newPage.filter,
        newPage.brightness,
        newPage.contrast,
        240
      );
      const thumbUrl = processed.toDataURL('image/jpeg', 0.72);

      setPages((prev) => [...prev, newPage]);
      setThumbs((prev) => ({ ...prev, [newPage.id]: thumbUrl }));
      setSelectedId(newPage.id);
      if (openInEditor) {
        setViewMode(detected.confidence === 'high' ? 'preview' : 'edit-corners');
      }
      return newPage;
    },
    []
  );

  // Capture photo from live camera stream
  const handleCaptureFrame = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    setBusyMessage(isEs ? 'Capturando y detectando bordes...' : 'Capturing & detecting edges...');
    try {
      const maxDim = 2200;
      const scale = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
      const w = Math.max(1, Math.round(video.videoWidth * scale));
      const h = Math.max(1, Math.round(video.videoHeight * scale));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.drawImage(video, 0, 0, w, h);
      const dataUrl = c.toDataURL('image/jpeg', 0.92);
      await addPageFromDataUrl(dataUrl, w, h, false);
      showToast(isEs ? 'Página capturada' : 'Page captured');
      onAction(isEs ? 'Escáner: foto capturada' : 'Scanner: photo captured');
    } catch {
      setErrorMsg(
        isEs ? 'No se pudo procesar la captura.' : 'Could not process camera capture.'
      );
    } finally {
      setBusyMessage(null);
    }
  };

  // Upload one or more photos from gallery / file picker
  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    setBusyMessage(isEs ? 'Analizando imágenes...' : 'Analyzing images...');
    let added = 0;

    try {
      for (const file of Array.from(fileList)) {
        if (!file.type.startsWith('image/')) {
          setErrorMsg(
            isEs
              ? 'Solo se admiten archivos de imagen (JPG, PNG, WEBP, HEIC/HEIF según soporte del navegador).'
              : 'Only image files are supported (JPG, PNG, WEBP, etc.).'
          );
          continue;
        }
        if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
          setErrorMsg(
            isEs
              ? `Una imagen supera el límite recomendado de ${MAX_UPLOAD_MB} MB.`
              : `One image exceeds the recommended ${MAX_UPLOAD_MB} MB limit.`
          );
          continue;
        }
        const { dataUrl, width, height } = await fileToNormalizedDataUrl(file);
        await addPageFromDataUrl(dataUrl, width, height, added === 0 && fileList.length === 1);
        added++;
      }
      if (added > 0) {
        onAction(
          isEs ? `Escáner: ${added} imagen(es) añadida(s)` : `Scanner: added ${added} image(s)`
        );
        showToast(
          isEs
            ? `${added} ${added === 1 ? 'página añadida' : 'páginas añadidas'}`
            : `${added} ${added === 1 ? 'page added' : 'pages added'}`
        );
      }
    } catch {
      setErrorMsg(
        isEs
          ? 'No se pudo abrir la imagen seleccionada. Verifica que el formato sea compatible.'
          : 'Could not read the selected image. Verify that the format is supported.'
      );
    } finally {
      setBusyMessage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Re-render rotated base image + processed warped preview whenever active page settings change
  useEffect(() => {
    if (!selectedPage) {
      setRotatedPreviewUrl(null);
      setProcessedPreviewUrl(null);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const img = await loadImageElement(selectedPage.sourceDataUrl);
        if (cancelled) return;
        const rotated = drawRotatedImage(img, selectedPage.rotation, 1100);
        setRotatedPreviewUrl(rotated.toDataURL('image/jpeg', 0.85));

        const processed = renderProcessedPage(
          rotated,
          selectedPage.corners,
          selectedPage.filter,
          selectedPage.brightness,
          selectedPage.contrast,
          1100
        );
        if (cancelled) return;
        const pUrl = processed.toDataURL('image/jpeg', 0.86);
        setProcessedPreviewUrl(pUrl);

        // Update thumbnail quietly
        const thumbCanvas = renderProcessedPage(
          rotated,
          selectedPage.corners,
          selectedPage.filter,
          selectedPage.brightness,
          selectedPage.contrast,
          240
        );
        if (!cancelled) {
          setThumbs((prev) => ({
            ...prev,
            [selectedPage.id]: thumbCanvas.toDataURL('image/jpeg', 0.72),
          }));
        }
      } catch {
        // Ignore transient decode error
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    selectedPage?.id,
    selectedPage?.sourceDataUrl,
    selectedPage?.rotation,
    selectedPage?.corners,
    selectedPage?.filter,
    selectedPage?.brightness,
    selectedPage?.contrast,
  ]);

  const updateSelectedPage = (patch: Partial<ScannedPage>) => {
    if (!selectedPage) return;
    setPages((prev) => prev.map((p) => (p.id === selectedPage.id ? { ...p, ...patch } : p)));
  };

  const handleAutoDetect = async () => {
    if (!selectedPage) return;
    try {
      const img = await loadImageElement(selectedPage.sourceDataUrl);
      const rotated = drawRotatedImage(img, selectedPage.rotation, 1100);
      const detected = detectDocumentCorners(rotated);
      updateSelectedPage({ corners: detected.corners, edgeConfidence: detected.confidence });
      setViewMode('edit-corners');
      showToast(
        detected.confidence === 'fallback'
          ? isEs
            ? 'Bordes poco definidos: ajústalos manualmente'
            : 'Low edge contrast: adjust corners manually'
          : isEs
          ? 'Bordes detectados automáticamente'
          : 'Document edges detected'
      );
    } catch {
      // Ignore
    }
  };

  const handleRotate = (dir: 'cw' | 'ccw') => {
    if (!selectedPage) return;
    const nextRot = ((selectedPage.rotation + (dir === 'cw' ? 90 : 270)) % 360) as
      | 0
      | 90
      | 180
      | 270;
    const nextCorners =
      dir === 'cw'
        ? rotateCornersCW(selectedPage.corners)
        : rotateCornersCCW(selectedPage.corners);
    updateSelectedPage({ rotation: nextRot, corners: nextCorners });
  };

  const handleApplyFilterAll = () => {
    if (!selectedPage) return;
    const { filter, brightness, contrast } = selectedPage;
    setPages((prev) => prev.map((p) => ({ ...p, filter, brightness, contrast })));
    showToast(
      isEs ? 'Ajustes aplicados a todas las páginas' : 'Adjustments applied to all pages'
    );
  };

  const movePage = (id: string, dir: -1 | 1) => {
    setPages((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const deletePage = (id: string) => {
    setPages((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id || null);
      }
      return next;
    });
    setThumbs((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // Pointer drag logic for interactive perspective corner handles
  const handleCornerPointerMove = useCallback(
    (clientX: number, clientY: number) => {
      if (activeCornerDrag === null || !cropBoxRef.current || !selectedPage) return;
      const rect = cropBoxRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      setPages((prev) =>
        prev.map((p) => {
          if (p.id !== selectedPage.id) return p;
          const next = [...p.corners] as QuadCorners;
          next[activeCornerDrag] = { x: nx, y: ny };
          return { ...p, corners: next, edgeConfidence: 'high' };
        })
      );
    },
    [activeCornerDrag, selectedPage]
  );

  useEffect(() => {
    if (activeCornerDrag === null) return;
    const onMove = (e: PointerEvent) => {
      e.preventDefault();
      handleCornerPointerMove(e.clientX, e.clientY);
    };
    const onUp = () => setActiveCornerDrag(null);
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [activeCornerDrag, handleCornerPointerMove]);

  // Helper to render full-resolution processed canvases for export or OCR
  const buildFullCanvasForPage = async (page: ScannedPage, maxDim = 1600) => {
    const img = await loadImageElement(page.sourceDataUrl);
    const rotated = drawRotatedImage(img, page.rotation, maxDim);
    return renderProcessedPage(
      rotated,
      page.corners,
      page.filter,
      page.brightness,
      page.contrast,
      maxDim
    );
  };

  // Run 100% local in-browser OCR via Tesseract.js WebAssembly
  const runOcrOnPages = async (targetPages: ScannedPage[]) => {
    if (targetPages.length === 0 || ocrRunning) return;
    setErrorMsg(null);
    setOcrRunning(true);
    setOcrProgress(0);
    setOcrStatusText(
      isEs ? 'Cargando motor OCR local en tu navegador...' : 'Loading local OCR engine...'
    );

    let worker: Awaited<ReturnType<typeof import('tesseract.js')['createWorker']>> | null = null;
    try {
      const { createWorker } = await import('tesseract.js');
      worker = await createWorker(ocrLang, undefined, {
        logger: (m) => {
          if (typeof m.progress === 'number') {
            setOcrProgress(Math.round(m.progress * 100));
          }
          if (m.status === 'loading language traineddata') {
            setOcrStatusText(
              isEs
                ? `Descargando diccionario OCR (${ocrLang})...`
                : `Downloading OCR language pack (${ocrLang})...`
            );
          } else if (m.status === 'initializing api') {
            setOcrStatusText(isEs ? 'Inicializando reconocimiento...' : 'Initializing OCR...');
          } else if (m.status === 'recognizing text') {
            setOcrStatusText(isEs ? 'Reconociendo texto localmente...' : 'Recognizing text locally...');
          }
        },
      });

      const updatedTexts: Record<string, string> = {};
      for (let i = 0; i < targetPages.length; i++) {
        const page = targetPages[i];
        setOcrStatusText(
          isEs
            ? `Procesando página ${i + 1} de ${targetPages.length}...`
            : `Processing page ${i + 1} of ${targetPages.length}...`
        );
        const canvas = await buildFullCanvasForPage(page, 1700);
        const result = await worker.recognize(canvas);
        updatedTexts[page.id] = (result.data.text || '').trim();
      }

      setPages((prev) =>
        prev.map((p) => (p.id in updatedTexts ? { ...p, ocrText: updatedTexts[p.id] } : p))
      );
      showToast(
        isEs
          ? 'Texto extraído correctamente en tu dispositivo'
          : 'Text extracted locally on your device'
      );
      onAction(
        isEs
          ? `Escáner OCR: ${targetPages.length} página(s)`
          : `Scanner OCR: ${targetPages.length} page(s)`
      );
    } catch {
      setErrorMsg(
        isEs
          ? 'No se pudo ejecutar OCR en este momento. Comprueba tu conexión para descargar el idioma OCR la primera vez o mejora el contraste de la imagen.'
          : 'Could not run OCR right now. Check your connection for the first-time OCR language pack download or try improving image contrast.'
      );
    } finally {
      if (worker) {
        try {
          await worker.terminate();
        } catch {
          // Ignore worker cleanup errors
        }
      }
      setOcrRunning(false);
      setOcrProgress(0);
      setOcrStatusText('');
    }
  };

  // Build final export preview gallery
  const openExportPreview = async () => {
    if (pages.length === 0) return;
    setExportBusy('preview');
    try {
      const urls: string[] = [];
      for (const p of pages) {
        const c = await buildFullCanvasForPage(p, 1100);
        urls.push(c.toDataURL('image/jpeg', 0.85));
      }
      setExportPreviewUrls(urls);
      setPreviewGalleryOpen(true);
    } finally {
      setExportBusy(null);
    }
  };

  const handleExportPdf = async (share = false) => {
    if (pages.length === 0) return;
    setExportBusy('pdf');
    setErrorMsg(null);
    try {
      const canvases = [];
      for (const p of pages) {
        canvases.push(await buildFullCanvasForPage(p, 1600));
      }
      const blob = await exportPagesToPdf(canvases);
      if (share) {
        await shareFileOrFallback(blob, 'zyvoria-escaneado.pdf', 'Zyvoria PDF');
      } else {
        downloadBlob(blob, 'zyvoria-escaneado.pdf');
      }
      onAction(
        isEs
          ? `Escáner: PDF descargado (${pages.length} pág.)`
          : `Scanner: PDF exported (${pages.length} pp.)`
      );
      showToast(isEs ? 'PDF generado y descargado' : 'PDF created & downloaded');
    } catch {
      setErrorMsg(isEs ? 'Error al generar el PDF.' : 'Could not build PDF file.');
    } finally {
      setExportBusy(null);
    }
  };

  const handleExportJpg = async () => {
    if (pages.length === 0) return;
    setExportBusy('jpg');
    setErrorMsg(null);
    try {
      if (pages.length === 1) {
        const c = await buildFullCanvasForPage(pages[0], 1700);
        const blob = await new Promise<Blob | null>((resolve) =>
          c.toBlob((b) => resolve(b), 'image/jpeg', 0.92)
        );
        if (!blob) throw new Error('JPEG encode failed');
        downloadBlob(blob, 'zyvoria-pagina-1.jpg');
      } else {
        const zip = new JSZip();
        for (let i = 0; i < pages.length; i++) {
          const c = await buildFullCanvasForPage(pages[i], 1600);
          const blob = await new Promise<Blob | null>((resolve) =>
            c.toBlob((b) => resolve(b), 'image/jpeg', 0.9)
          );
          if (blob) {
            zip.file(`zyvoria-pagina-${i + 1}.jpg`, blob);
          }
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        downloadBlob(zipBlob, 'zyvoria-escaneado-jpg.zip');
      }
      onAction(
        isEs
          ? `Escáner: JPG descargado (${pages.length} pág.)`
          : `Scanner: JPG exported (${pages.length} pp.)`
      );
      showToast(
        pages.length === 1
          ? isEs
            ? 'Imagen JPG descargada'
            : 'JPG image downloaded'
          : isEs
          ? 'Páginas JPG descargadas en ZIP'
          : 'JPG pages downloaded as ZIP'
      );
    } catch {
      setErrorMsg(isEs ? 'Error al exportar JPG.' : 'Could not export JPG.');
    } finally {
      setExportBusy(null);
    }
  };

  const combinedOcrText = pages
    .map((p, idx) => {
      const header = isEs ? `--- Página ${idx + 1} ---` : `--- Page ${idx + 1} ---`;
      return pages.length > 1 ? `${header}\n${p.ocrText}` : p.ocrText;
    })
    .join('\n\n')
    .trim();

  const hasAnyOcrText = pages.some((p) => p.ocrText.trim().length > 0);

  const handleExportTxt = () => {
    if (!hasAnyOcrText) {
      setErrorMsg(
        isEs
          ? 'Primero ejecuta el reconocimiento OCR para extraer texto antes de exportar TXT.'
          : 'Run OCR first to extract text before exporting TXT.'
      );
      return;
    }
    downloadBlob(
      new Blob([combinedOcrText], { type: 'text/plain;charset=utf-8' }),
      'zyvoria-escaneado-ocr.txt'
    );
    onAction(isEs ? 'Escáner: texto TXT descargado' : 'Scanner: TXT exported');
    showToast(isEs ? 'Archivo TXT descargado' : 'TXT file downloaded');
  };

  const handleExportDocx = async () => {
    if (!hasAnyOcrText) {
      setErrorMsg(
        isEs
          ? 'Primero ejecuta el reconocimiento OCR para extraer texto antes de exportar DOCX.'
          : 'Run OCR first to extract text before exporting DOCX.'
      );
      return;
    }
    setExportBusy('docx');
    setErrorMsg(null);
    try {
      const blob = await exportOcrTextToDocx(
        pages.map((p, i) => ({ pageNumber: i + 1, text: p.ocrText })),
        isEs ? 'Documento escaneado — Zyvoria' : 'Scanned Document — Zyvoria'
      );
      downloadBlob(blob, 'zyvoria-escaneado-ocr.docx');
      onAction(isEs ? 'Escáner: DOCX descargado' : 'Scanner: DOCX exported');
      showToast(isEs ? 'Documento Word (.docx) descargado' : 'Word (.docx) downloaded');
    } catch {
      setErrorMsg(isEs ? 'Error al generar DOCX.' : 'Could not export DOCX.');
    } finally {
      setExportBusy(null);
    }
  };

  const handleCopyOcr = async () => {
    if (!selectedPage?.ocrText) return;
    try {
      await navigator.clipboard.writeText(selectedPage.ocrText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const filterButtons: Array<{ id: ScanFilterMode; label: string }> = [
    { id: 'original', label: isEs ? 'Original' : 'Original' },
    { id: 'color', label: isEs ? 'Color' : 'Color' },
    { id: 'grayscale', label: isEs ? 'Escala de grises' : 'Grayscale' },
    { id: 'bw', label: isEs ? 'Blanco y negro' : 'B&W' },
  ];

  const confidenceLabel = selectedPage
    ? selectedPage.edgeConfidence === 'high'
      ? isEs
        ? 'Bordes detectados (alta precisión)'
        : 'Edges detected (high confidence)'
      : selectedPage.edgeConfidence === 'medium'
      ? isEs
        ? 'Bordes aproximados — puedes ajustarlos'
        : 'Approximate edges — fine-tune if needed'
      : isEs
      ? 'Ajuste manual sugerido'
      : 'Manual corner adjustment suggested'
    : '';

  return (
    <div className="space-y-4">
      {/* Hidden Gallery / File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFilesSelected(e.target.files)}
        className="hidden"
      />

      {/* Live Toast */}
      {toastMsg && (
        <div className="rounded-xl bg-[#43C6B7]/16 border border-[#43C6B7]/35 px-4 py-2.5 text-xs font-bold text-[#0F8C7E] dark:text-[#5EEAD4] flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Error Message */}
      {(errorMsg || cameraError) && (
        <div className="rounded-xl bg-[#FF8066]/14 border border-[#FF8066]/40 px-4 py-3 text-xs font-medium text-[#B8321A] dark:text-[#FF9E8A] flex items-start justify-between gap-3">
          <span>{cameraError || errorMsg}</span>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setCameraError(null);
            }}
            aria-label={isEs ? 'Cerrar error' : 'Dismiss error'}
            className="shrink-0 opacity-80 hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Primary Capture & Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDraggingFile(false);
          handleFilesSelected(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-5 transition-colors ${
          isDraggingFile
            ? 'border-[#7652D6] bg-[#7652D6]/8 dark:bg-[#A78BFA]/10'
            : 'border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-[#242336] dark:text-white flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-[#7652D6] dark:text-[#A78BFA]" />
              <span>
                {pages.length === 0
                  ? isEs
                    ? 'Escanea o sube las fotografías de tus documentos'
                    : 'Scan or upload photos of your documents'
                  : isEs
                  ? `Añade más páginas (${pages.length} ${pages.length === 1 ? 'página' : 'páginas'})`
                  : `Add more pages (${pages.length} ${pages.length === 1 ? 'page' : 'pages'})`}
              </span>
            </h2>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
              {isEs
                ? 'Las fotos se procesan localmente en tu dispositivo. La cámara solo se activa si tú pulsas el botón.'
                : 'Photos are processed locally on your device. Your camera only activates when you click the button.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              disabled={cameraLoading || !!busyMessage}
              onClick={() => (cameraOpen ? stopCamera() : startCamera(cameraFacing))}
              className="min-h-[44px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <Camera className="w-4 h-4" />
              <span>
                {cameraLoading
                  ? isEs
                    ? 'Abriendo...'
                    : 'Opening...'
                  : cameraOpen
                  ? isEs
                    ? 'Cerrar cámara'
                    : 'Close camera'
                  : isEs
                  ? 'Abrir cámara'
                  : 'Open camera'}
              </span>
            </button>

            <button
              type="button"
              disabled={!!busyMessage}
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs sm:text-sm font-bold text-[#242336] dark:text-white inline-flex items-center gap-2 transition-colors"
            >
              <Upload className="w-4 h-4 text-[#397BFA] dark:text-[#60A5FA]" />
              <span>{isEs ? 'Subir fotos' : 'Upload photos'}</span>
            </button>
          </div>
        </div>

        {busyMessage && (
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#7652D6] dark:text-[#A78BFA]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{busyMessage}</span>
          </div>
        )}
      </div>

      {/* Live Camera Capture View */}
      {cameraOpen && (
        <div className="rounded-3xl overflow-hidden border border-[#2D2D38] bg-[#111114] shadow-xl">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-contain"
            />
            {/* Subtle document framing corners */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 sm:inset-10 rounded-2xl border-2 border-dashed border-[#5EEAD4]/65"
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/65 text-white text-[11px] font-bold">
              {isEs ? `${pages.length} capturadas` : `${pages.length} captured`}
            </span>
          </div>

          <div className="p-4 flex items-center justify-between gap-3 bg-[#1D1D24]">
            <button
              type="button"
              onClick={() => startCamera(cameraFacing === 'environment' ? 'user' : 'environment')}
              className="min-h-[44px] px-3.5 rounded-xl border border-[#2D2D38] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#272731]"
            >
              <SwitchCamera className="w-4 h-4" />
              <span className="hidden sm:inline">{isEs ? 'Cambiar cámara' : 'Switch camera'}</span>
            </button>

            <button
              type="button"
              disabled={!!busyMessage}
              onClick={handleCaptureFrame}
              className="min-h-[48px] px-6 rounded-2xl bg-[#43C6B7] hover:bg-[#36B5A7] text-[#111114] text-sm font-extrabold inline-flex items-center gap-2 shadow-md transition-colors"
            >
              <Camera className="w-5 h-5" />
              <span>{isEs ? 'Tomar foto' : 'Capture page'}</span>
            </button>

            <button
              type="button"
              onClick={stopCamera}
              className="min-h-[44px] px-3.5 rounded-xl border border-[#2D2D38] text-white text-xs font-semibold hover:bg-[#272731]"
            >
              {isEs ? 'Listo' : 'Done'}
            </button>
          </div>
        </div>
      )}

      {/* Multi-Page Strip & Active Editor */}
      {pages.length > 0 && selectedPage && (
        <div className="space-y-4">
          {/* Page Thumbnails Strip */}
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-bold text-[#242336] dark:text-white">
                {isEs ? `Páginas (${pages.length})` : `Pages (${pages.length})`}
              </span>
              {pages.length > 1 && (
                <button
                  type="button"
                  onClick={handleApplyFilterAll}
                  className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
                >
                  {isEs ? 'Aplicar filtro a todas' : 'Apply filter to all'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {pages.map((p, idx) => {
                const active = p.id === selectedPage.id;
                return (
                  <div
                    key={p.id}
                    className={`shrink-0 rounded-xl border-2 p-1.5 transition-all bg-[#F8F9FC] dark:bg-[#141419] ${
                      active
                        ? 'border-[#7652D6] dark:border-[#A78BFA] shadow-sm'
                        : 'border-transparent hover:border-[#E5E7F0] dark:hover:border-[#2D2D38]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className="block w-16 h-20 rounded-lg overflow-hidden bg-white dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38]"
                    >
                      {thumbs[p.id] ? (
                        <img
                          src={thumbs[p.id]}
                          alt={`${isEs ? 'Página' : 'Page'} ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-[#626477]">
                          {idx + 1}
                        </div>
                      )}
                    </button>
                    <div className="flex items-center justify-between gap-0.5 mt-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => movePage(p.id, -1)}
                        aria-label={isEs ? 'Mover atrás' : 'Move left'}
                        className="p-0.5 text-[#626477] hover:text-[#242336] dark:hover:text-white disabled:opacity-25"
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                      <span className="text-[10px] font-bold text-[#242336] dark:text-white tabular-nums">
                        {idx + 1}
                      </span>
                      <button
                        type="button"
                        disabled={idx === pages.length - 1}
                        onClick={() => movePage(p.id, 1)}
                        aria-label={isEs ? 'Mover adelante' : 'Move right'}
                        className="p-0.5 text-[#626477] hover:text-[#242336] dark:hover:text-white disabled:opacity-25"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Page Workspace */}
          <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 sm:p-5 space-y-4">
            {/* Mode Switch & Quick Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-[#F8F9FC] dark:bg-[#141419] p-1 border border-[#E5E7F0] dark:border-[#2D2D38]">
                <button
                  type="button"
                  onClick={() => setViewMode('edit-corners')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                    viewMode === 'edit-corners'
                      ? 'bg-[#7652D6] text-white'
                      : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  <Crop className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Bordes y perspectiva' : 'Corners & perspective'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('preview')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                    viewMode === 'preview'
                      ? 'bg-[#7652D6] text-white'
                      : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Resultado escaneado' : 'Scanned result'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleRotate('ccw')}
                  title={isEs ? 'Girar izquierda' : 'Rotate left'}
                  aria-label={isEs ? 'Girar izquierda' : 'Rotate left'}
                  className="min-w-[38px] min-h-[38px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-[#242336] dark:text-white flex items-center justify-center hover:border-[#7652D6]"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRotate('cw')}
                  title={isEs ? 'Girar derecha' : 'Rotate right'}
                  aria-label={isEs ? 'Girar derecha' : 'Rotate right'}
                  className="min-w-[38px] min-h-[38px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-[#242336] dark:text-white flex items-center justify-center hover:border-[#7652D6]"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deletePage(selectedPage.id)}
                  title={isEs ? 'Eliminar página' : 'Delete page'}
                  aria-label={isEs ? 'Eliminar página' : 'Delete page'}
                  className="min-w-[38px] min-h-[38px] rounded-xl border border-[#FF8066]/45 text-[#D64A2E] dark:text-[#FF8066] hover:bg-[#FF8066]/10 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Edge Editor OR Processed Preview */}
            {viewMode === 'edit-corners' ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0F8C7E] dark:text-[#5EEAD4]">
                    {confidenceLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAutoDetect}
                      className="font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isEs ? 'Autodetectar' : 'Auto-detect'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedPage({
                          corners: FULL_CORNERS.map((p) => ({ ...p })) as QuadCorners,
                          edgeConfidence: 'high',
                        })
                      }
                      className="font-bold text-[#626477] dark:text-[#C4C4D0] hover:underline inline-flex items-center gap-1"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{isEs ? 'Completa' : 'Full image'}</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#111114] p-3 flex items-center justify-center overflow-hidden">
                  {rotatedPreviewUrl ? (
                    <div
                      ref={cropBoxRef}
                      className="relative inline-block max-w-full select-none touch-none"
                    >
                      <img
                        src={rotatedPreviewUrl}
                        alt={isEs ? 'Ajuste de bordes de documento' : 'Document corner editor'}
                        draggable={false}
                        className="block max-h-[460px] w-auto max-w-full rounded-lg pointer-events-none"
                      />
                      {/* Quadrilateral Overlay */}
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                      >
                        <polygon
                          points={selectedPage.corners
                            .map((p) => `${p.x * 100},${p.y * 100}`)
                            .join(' ')}
                          fill="rgba(118, 82, 214, 0.22)"
                          stroke="#5EEAD4"
                          strokeWidth="0.9"
                        />
                      </svg>
                      {/* 4 Draggable Corner Handles */}
                      {selectedPage.corners.map((pt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onPointerDown={(e) => {
                            e.preventDefault();
                            setActiveCornerDrag(idx);
                          }}
                          style={{
                            left: `${pt.x * 100}%`,
                            top: `${pt.y * 100}%`,
                          }}
                          aria-label={`Corner ${idx + 1}`}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-white bg-[#7652D6] shadow-lg touch-none cursor-grab active:cursor-grabbing flex items-center justify-center ${
                            activeCornerDrag === idx ? 'scale-125 bg-[#43C6B7]' : ''
                          }`}
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-white" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-white/60 text-xs">
                      <Loader2 className="w-5 h-5 animate-spin" />
                    </div>
                  )}
                </div>
                <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0]">
                  {isEs
                    ? 'Arrastra las 4 esquinas sobre los bordes de la hoja. Luego pulsa "Resultado escaneado" para ver la perspectiva corregida.'
                    : 'Drag the 4 corner handles onto the edges of your sheet. Switch to "Scanned result" to preview perspective correction.'}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-3 flex items-center justify-center min-h-[260px]">
                {processedPreviewUrl ? (
                  <img
                    src={processedPreviewUrl}
                    alt={isEs ? 'Vista previa escaneada' : 'Scanned page preview'}
                    className="max-h-[460px] w-auto max-w-full rounded-lg shadow-md border border-[#E5E7F0] dark:border-[#2D2D38]"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-xs text-[#626477] dark:text-[#C4C4D0]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isEs ? 'Procesando página...' : 'Rendering page...'}</span>
                  </div>
                )}
              </div>
            )}

            {/* Scan Filters & Brightness/Contrast Controls */}
            <div className="space-y-4 pt-2 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38]">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#242336] dark:text-white flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#7652D6] dark:text-[#A78BFA]" />
                  {isEs ? 'Filtro de escaneo' : 'Scan filter'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {filterButtons.map((fb) => (
                    <button
                      key={fb.id}
                      type="button"
                      onClick={() => updateSelectedPage({ filter: fb.id })}
                      className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                        selectedPage.filter === fb.id
                          ? 'bg-[#7652D6] text-white border-[#7652D6]'
                          : 'bg-[#F8F9FC] dark:bg-[#141419] border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] hover:border-[#7652D6]/50'
                      }`}
                    >
                      {fb.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#242336] dark:text-white">
                      {isEs ? 'Brillo' : 'Brightness'}
                    </span>
                    <span className="font-mono text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                      {selectedPage.brightness > 0
                        ? `+${selectedPage.brightness}`
                        : selectedPage.brightness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-60}
                    max={60}
                    value={selectedPage.brightness}
                    onChange={(e) => updateSelectedPage({ brightness: Number(e.target.value) })}
                    className="w-full accent-[#7652D6]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#242336] dark:text-white">
                      {isEs ? 'Contraste' : 'Contrast'}
                    </span>
                    <span className="font-mono text-[#626477] dark:text-[#C4C4D0] tabular-nums">
                      {selectedPage.contrast > 0
                        ? `+${selectedPage.contrast}`
                        : selectedPage.contrast}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-60}
                    max={60}
                    value={selectedPage.contrast}
                    onChange={(e) => updateSelectedPage({ contrast: Number(e.target.value) })}
                    className="w-full accent-[#7652D6]"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Local OCR Text Extraction Section */}
          <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-[#242336] dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4]" />
                  <span>
                    {isEs
                      ? 'Reconocimiento de texto (OCR local)'
                      : 'Text recognition (local OCR)'}
                  </span>
                </h3>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-0.5">
                  {isEs
                    ? 'Tus fotos nunca salen del dispositivo. Solo se descarga el paquete de idioma OCR público al usarlo.'
                    : 'Your photos never leave your device. Only the public OCR language data downloads when run.'}
                </p>
              </div>

              <select
                value={ocrLang}
                onChange={(e) => setOcrLang(e.target.value as OcrLang)}
                disabled={ocrRunning}
                aria-label={isEs ? 'Idioma del documento OCR' : 'OCR document language'}
                className="min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-xs font-semibold text-[#242336] dark:text-white shrink-0"
              >
                <option value="spa">{isEs ? 'Español' : 'Spanish'}</option>
                <option value="eng">{isEs ? 'Inglés' : 'English'}</option>
                <option value="spa+eng">{isEs ? 'Español + Inglés' : 'Spanish + English'}</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={ocrRunning}
                onClick={() => runOcrOnPages([selectedPage])}
                className="min-h-[42px] px-4 rounded-xl bg-[#43C6B7] hover:bg-[#36B5A7] disabled:opacity-60 text-[#111114] text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
              >
                {ocrRunning ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>{isEs ? 'Extraer texto de esta página' : 'Extract text (current page)'}</span>
              </button>

              {pages.length > 1 && (
                <button
                  type="button"
                  disabled={ocrRunning}
                  onClick={() => runOcrOnPages(pages)}
                  className="min-h-[42px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#43C6B7] disabled:opacity-60 text-xs font-bold text-[#242336] dark:text-white inline-flex items-center gap-2 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4]" />
                  <span>
                    {isEs
                      ? `Extraer de todas (${pages.length})`
                      : `Extract from all (${pages.length})`}
                  </span>
                </button>
              )}
            </div>

            {ocrRunning && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#626477] dark:text-[#C4C4D0]">
                  <span>{ocrStatusText}</span>
                  <span className="font-mono font-bold tabular-nums">{ocrProgress}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#F8F9FC] dark:bg-[#141419] overflow-hidden border border-[#E5E7F0] dark:border-[#2D2D38]">
                  <div
                    className="h-full bg-[#43C6B7] transition-all duration-150"
                    style={{ width: `${ocrProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#626477] dark:text-[#C4C4D0]">
                  {isEs
                    ? `Texto editable — Página ${pages.findIndex((p) => p.id === selectedPage.id) + 1}`
                    : `Editable text — Page ${pages.findIndex((p) => p.id === selectedPage.id) + 1}`}
                </span>
                {selectedPage.ocrText && (
                  <button
                    type="button"
                    onClick={handleCopyOcr}
                    className="font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1"
                  >
                    {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText ? (isEs ? 'Copiado' : 'Copied') : isEs ? 'Copiar' : 'Copy'}</span>
                  </button>
                )}
              </div>
              <textarea
                rows={5}
                value={selectedPage.ocrText}
                onChange={(e) => updateSelectedPage({ ocrText: e.target.value })}
                placeholder={
                  isEs
                    ? 'Aquí aparecerá el texto reconocido de la página para que puedas revisarlo, editarlo o descargarlo en TXT/DOCX.'
                    : 'Recognized page text will appear here so you can proofread, edit, or export it as TXT/DOCX.'
                }
                className="w-full rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] p-3 text-xs sm:text-sm text-[#242336] dark:text-white placeholder:text-[#626477]/65 dark:placeholder:text-[#C4C4D0]/55 focus:outline-none focus:ring-2 focus:ring-[#7652D6]/50"
              />
            </div>
          </div>

          {/* Preview & Download Bar */}
          <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#242336] dark:text-white">
                {isEs ? 'Vista previa y descarga' : 'Preview & download'}
              </h3>
              <button
                type="button"
                disabled={!!exportBusy}
                onClick={openExportPreview}
                className="min-h-[38px] px-3.5 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-xs font-bold text-[#242336] dark:text-white hover:border-[#7652D6] inline-flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5 text-[#7652D6] dark:text-[#A78BFA]" />
                <span>
                  {exportBusy === 'preview'
                    ? isEs
                      ? 'Preparando...'
                      : 'Preparing...'
                    : isEs
                    ? 'Ver vista previa final'
                    : 'Final preview'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                disabled={!!exportBusy}
                onClick={() => handleExportPdf(false)}
                className="min-h-[46px] px-3 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                {exportBusy === 'pdf' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>PDF ({pages.length})</span>
              </button>

              <button
                type="button"
                disabled={!!exportBusy}
                onClick={handleExportJpg}
                className="min-h-[46px] px-3 rounded-xl bg-[#397BFA] hover:bg-[#2C6AE6] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                {exportBusy === 'jpg' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : pages.length > 1 ? (
                  <FileArchive className="w-4 h-4" />
                ) : (
                  <ImageIcon className="w-4 h-4" />
                )}
                <span>{pages.length > 1 ? 'JPG (ZIP)' : 'JPG'}</span>
              </button>

              <button
                type="button"
                disabled={!!exportBusy || !hasAnyOcrText}
                onClick={handleExportTxt}
                className="min-h-[46px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#43C6B7] disabled:opacity-45 text-xs font-extrabold text-[#242336] dark:text-white inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4]" />
                <span>TXT (OCR)</span>
              </button>

              <button
                type="button"
                disabled={!!exportBusy || !hasAnyOcrText}
                onClick={handleExportDocx}
                className="min-h-[46px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#397BFA] disabled:opacity-45 text-xs font-extrabold text-[#242336] dark:text-white inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {exportBusy === 'docx' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <FileText className="w-4 h-4 text-[#397BFA] dark:text-[#60A5FA]" />
                )}
                <span>DOCX (OCR)</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={!!exportBusy}
                onClick={() => handleExportPdf(true)}
                className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isEs ? 'Compartir PDF' : 'Share PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPages([]);
                  setSelectedId(null);
                  setThumbs({});
                  setExportPreviewUrls([]);
                  setPreviewGalleryOpen(false);
                }}
                className="text-xs font-semibold text-[#D64A2E] dark:text-[#FF8066] hover:underline"
              >
                {isEs ? 'Limpiar todas las páginas' : 'Clear all pages'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Multi-Page Preview Modal */}
      {previewGalleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Vista previa del documento' : 'Document preview'}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-[#E5E7F0] dark:border-[#2D2D38] flex items-center justify-between gap-3">
              <h3 className="text-sm sm:text-base font-extrabold text-[#242336] dark:text-white">
                {isEs
                  ? `Vista previa final (${exportPreviewUrls.length} ${exportPreviewUrls.length === 1 ? 'página' : 'páginas'})`
                  : `Final preview (${exportPreviewUrls.length} ${exportPreviewUrls.length === 1 ? 'page' : 'pages'})`}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewGalleryOpen(false)}
                aria-label={isEs ? 'Cerrar vista previa' : 'Close preview'}
                className="min-w-[36px] min-h-[36px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] flex items-center justify-center text-[#242336] dark:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 bg-[#F8F9FC] dark:bg-[#111114] space-y-5">
              {exportPreviewUrls.map((url, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="text-xs font-bold text-[#626477] dark:text-[#C4C4D0]">
                    {isEs ? `Página ${idx + 1}` : `Page ${idx + 1}`}
                  </div>
                  <img
                    src={url}
                    alt={`${isEs ? 'Página final' : 'Final page'} ${idx + 1}`}
                    className="w-full max-w-2xl mx-auto block rounded-xl shadow-md border border-[#E5E7F0] dark:border-[#2D2D38]"
                  />
                </div>
              ))}
            </div>

            <div className="px-5 py-4 border-t border-[#E5E7F0] dark:border-[#2D2D38] flex flex-wrap items-center justify-end gap-2.5 bg-[#FFFFFF] dark:bg-[#1D1D24]">
              <button
                type="button"
                onClick={() => setPreviewGalleryOpen(false)}
                className="min-h-[42px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-bold text-[#242336] dark:text-white"
              >
                {isEs ? 'Seguir editando' : 'Keep editing'}
              </button>
              <button
                type="button"
                disabled={!!exportBusy}
                onClick={() => {
                  setPreviewGalleryOpen(false);
                  handleExportPdf(false);
                }}
                className="min-h-[42px] px-5 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-extrabold inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{isEs ? 'Descargar PDF' : 'Download PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
