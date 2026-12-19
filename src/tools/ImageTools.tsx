import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ImagePlus,
  Lock,
  Share2,
  Unlock,
} from 'lucide-react';
import type { Language, ToolId } from '../types';
import { translations } from '../i18n/translations';
import { downloadBlob, formatBytes, shareFileOrFallback } from '../utils/fileHelpers';

interface ImageToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

const PRESETS = [
  { id: 'ig-sq', label: 'Instagram 1:1', w: 1080, h: 1080 },
  { id: 'ig-story', label: 'Story 9:16', w: 1080, h: 1920 },
  { id: 'hd', label: 'Full HD 16:9', w: 1920, h: 1080 },
  { id: 'avatar', label: 'Avatar 512×512', w: 512, h: 512 },
  { id: 'doc', label: 'Documento A4 (150 DPI)', w: 1240, h: 1754 },
];

export const ImageTools: React.FC<ImageToolsProps> = ({ toolId, lang, onAction }) => {
  const t = translations[lang].common;
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [srcUrl, setSrcUrl] = useState<string | null>(null);
  const [natW, setNatW] = useState(0);
  const [natH, setNatH] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  // Output state
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outName, setOutName] = useState('image.jpg');

  // Tool controls
  const [quality, setQuality] = useState(0.72);
  const [compressFormat, setCompressFormat] = useState<'image/jpeg' | 'image/webp'>('image/jpeg');
  const [targetW, setTargetW] = useState(800);
  const [targetH, setTargetH] = useState(600);
  const [lockRatio, setLockRatio] = useState(true);
  const [convertFormat, setConvertFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/webp');
  const [presetId, setPresetId] = useState('ig-sq');
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('cover');

  // Crop percentages (0-100)
  const [cropX, setCropX] = useState(10);
  const [cropY, setCropY] = useState(10);
  const [cropW, setCropW] = useState(80);
  const [cropH, setCropH] = useState(80);

  useEffect(() => {
    return () => {
      if (srcUrl) URL.revokeObjectURL(srcUrl);
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [srcUrl, outUrl]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = '';
    if (!picked) return;
    setError(null);
    if (outUrl) URL.revokeObjectURL(outUrl);
    setOutBlob(null);
    setOutUrl(null);

    const MAX_IMAGE_BYTES = 35 * 1024 * 1024;
    if (picked.size === 0) {
      setError(lang === 'es' ? 'El archivo de imagen está vacío.' : 'Selected image file is empty.');
      return;
    }
    if (picked.size > MAX_IMAGE_BYTES) {
      setError(
        lang === 'es'
          ? 'La imagen supera el límite seguro de 35 MB para procesamiento en navegador.'
          : 'Image exceeds the safe 35 MB browser processing limit.'
      );
      return;
    }
    if (!picked.type.startsWith('image/')) {
      setError(lang === 'es' ? 'Selecciona un archivo de imagen válido.' : 'Select a valid image file.');
      return;
    }

    if (srcUrl) URL.revokeObjectURL(srcUrl);
    const url = URL.createObjectURL(picked);
    const img = new Image();
    img.onload = () => {
      setFile(picked);
      setSrcUrl(url);
      setNatW(img.naturalWidth);
      setNatH(img.naturalHeight);
      setTargetW(Math.min(img.naturalWidth, 1200));
      setTargetH(Math.round((Math.min(img.naturalWidth, 1200) / img.naturalWidth) * img.naturalHeight));
      setCropX(5);
      setCropY(5);
      setCropW(90);
      setCropH(90);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(lang === 'es' ? 'No se pudo cargar la imagen.' : 'Could not decode this image.');
    };
    img.src = url;
  };

  const handleWidthChange = (val: number) => {
    const safe = Math.max(1, val || 1);
    setTargetW(safe);
    if (lockRatio && natW > 0) {
      setTargetH(Math.max(1, Math.round((safe / natW) * natH)));
    }
  };

  const handleHeightChange = (val: number) => {
    const safe = Math.max(1, val || 1);
    setTargetH(safe);
    if (lockRatio && natH > 0) {
      setTargetW(Math.max(1, Math.round((safe / natH) * natW)));
    }
  };

  const applyCropPreset = (ratio: number | null) => {
    if (!ratio || natW === 0 || natH === 0) {
      setCropX(5);
      setCropY(5);
      setCropW(90);
      setCropH(90);
      return;
    }
    const imgRatio = natW / natH;
    if (imgRatio > ratio) {
      const wPct = Math.round((ratio / imgRatio) * 90);
      setCropW(wPct);
      setCropH(90);
      setCropX(Math.round((100 - wPct) / 2));
      setCropY(5);
    } else {
      const hPct = Math.round((imgRatio / ratio) * 90);
      setCropW(90);
      setCropH(hPct);
      setCropX(5);
      setCropY(Math.round((100 - hPct) / 2));
    }
  };

  const processImage = async () => {
    if (!file || !srcUrl) return;
    setProcessing(true);
    setError(null);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Decode error'));
        el.src = srcUrl;
      });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      let mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      let q = 0.92;
      const baseName = file.name.replace(/\.[^.]+$/, '');

      if (toolId === 'img-compress') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        if (compressFormat === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        mime = compressFormat;
        q = quality;
      } else if (toolId === 'img-resize') {
        canvas.width = targetW;
        canvas.height = targetH;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, targetW, targetH);
        mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      } else if (toolId === 'img-crop') {
        const sx = Math.round((cropX / 100) * img.naturalWidth);
        const sy = Math.round((cropY / 100) * img.naturalHeight);
        const sw = Math.max(1, Math.round((cropW / 100) * img.naturalWidth));
        const sh = Math.max(1, Math.round((cropH / 100) * img.naturalHeight));
        canvas.width = sw;
        canvas.height = sh;
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
        mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      } else if (toolId === 'img-convert') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        if (convertFormat === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        mime = convertFormat;
      } else if (toolId === 'img-presets') {
        const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
        canvas.width = preset.w;
        canvas.height = preset.h;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, preset.w, preset.h);
        const scale =
          fitMode === 'cover'
            ? Math.max(preset.w / img.naturalWidth, preset.h / img.naturalHeight)
            : Math.min(preset.w / img.naturalWidth, preset.h / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (preset.w - dw) / 2, (preset.h - dh) / 2, dw, dh);
        mime = 'image/jpeg';
        q = 0.9;
      } else if (toolId === 'img-strip-exif') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
        mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        q = 0.94;
      }

      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), mime, q)
      );

      const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
      const nextName = `${baseName}-zyvoria.${ext}`;
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutBlob(blob);
      setOutUrl(URL.createObjectURL(blob));
      setOutName(nextName);
      onAction(`${formatBytes(file.size)} -> ${formatBytes(blob.size)}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-5">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full min-h-[116px] rounded-2xl border-2 border-dashed border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#43C6B7] dark:hover:border-[#43C6B7] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 flex flex-col items-center justify-center gap-2 text-center transition-colors shadow-xs"
      >
        <div className="w-11 h-11 rounded-xl bg-[#43C6B7]/14 dark:bg-[#43C6B7]/20 text-[#0F8C7E] dark:text-[#5EEAD4] flex items-center justify-center">
          <ImagePlus className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-[#242336] dark:text-white">
          {file ? file.name : t.selectFiles}
        </span>
        <span className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
          {file ? `${natW} × ${natH} px · ${formatBytes(file.size)}` : 'JPG, PNG, WEBP'}
        </span>
      </button>

      {srcUrl && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          {/* Preview with crop overlay when in img-crop */}
          <div className="relative mx-auto max-w-md overflow-hidden rounded-xl bg-[#F8F9FC] dark:bg-[#141419] flex items-center justify-center">
            <img src={srcUrl} alt="Preview" className="max-h-64 w-auto object-contain block" />
            {toolId === 'img-crop' && (
              <div
                className="absolute border-2 border-[#43C6B7] bg-[#43C6B7]/15 pointer-events-none"
                style={{
                  left: `${cropX}%`,
                  top: `${cropY}%`,
                  width: `${cropW}%`,
                  height: `${cropH}%`,
                }}
              />
            )}
          </div>

          {toolId === 'img-compress' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-[#242336] dark:text-[#C4C4D0] mb-1.5">
                  <span>{lang === 'es' ? 'Calidad de compresión' : 'Compression quality'}</span>
                  <span className="tabular-nums">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={0.95}
                  step={0.05}
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full accent-[#7652D6]"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                  {lang === 'es' ? 'Formato optimizado' : 'Optimized format'}
                </span>
                <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
                  {(['image/jpeg', 'image/webp'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCompressFormat(fmt)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        compressFormat === fmt
                          ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                          : 'text-[#626477] dark:text-[#C4C4D0]'
                      }`}
                    >
                      {fmt === 'image/jpeg' ? 'JPG' : 'WEBP'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {toolId === 'img-resize' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                    {lang === 'es' ? 'Ancho (px)' : 'Width (px)'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={8000}
                    value={targetW}
                    onChange={(e) => handleWidthChange(parseInt(e.target.value, 10))}
                    className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                    {lang === 'es' ? 'Alto (px)' : 'Height (px)'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={8000}
                    value={targetH}
                    onChange={(e) => handleHeightChange(parseInt(e.target.value, 10))}
                    className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLockRatio(!lockRatio)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#242336] dark:text-[#C4C4D0] min-h-[40px]"
              >
                {lockRatio ? <Lock className="w-3.5 h-3.5 text-[#7652D6] dark:text-[#A78BFA]" /> : <Unlock className="w-3.5 h-3.5" />}
                <span>
                  {lockRatio
                    ? lang === 'es'
                      ? 'Proporción bloqueada'
                      : 'Aspect ratio locked'
                    : lang === 'es'
                    ? 'Proporción libre'
                    : 'Free aspect ratio'}
                </span>
              </button>
            </div>
          )}

          {toolId === 'img-crop' && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: lang === 'es' ? 'Libre' : 'Free', ratio: null },
                  { label: '1:1', ratio: 1 },
                  { label: '4:3', ratio: 4 / 3 },
                  { label: '16:9', ratio: 16 / 9 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyCropPreset(p.ratio)}
                    className="px-3 py-1.5 min-h-[38px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-medium text-[#242336] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="text-[#626477] dark:text-[#C4C4D0]">X ({cropX}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={90}
                    value={cropX}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setCropX(v);
                      if (v + cropW > 100) setCropW(100 - v);
                    }}
                    className="w-full accent-[#7652D6]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#626477] dark:text-[#C4C4D0]">Y ({cropY}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={90}
                    value={cropY}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setCropY(v);
                      if (v + cropH > 100) setCropH(100 - v);
                    }}
                    className="w-full accent-[#7652D6]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#626477] dark:text-[#C4C4D0]">
                    {lang === 'es' ? 'Ancho' : 'Width'} ({cropW}%)
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={100 - cropX}
                    value={cropW}
                    onChange={(e) => setCropW(Number(e.target.value))}
                    className="w-full accent-[#7652D6]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#626477] dark:text-[#C4C4D0]">
                    {lang === 'es' ? 'Alto' : 'Height'} ({cropH}%)
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={100 - cropY}
                    value={cropH}
                    onChange={(e) => setCropH(Number(e.target.value))}
                    className="w-full accent-[#7652D6]"
                  />
                </label>
              </div>
            </div>
          )}

          {toolId === 'img-convert' && (
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { mime: 'image/jpeg', label: 'JPG' },
                  { mime: 'image/png', label: 'PNG' },
                  { mime: 'image/webp', label: 'WEBP' },
                ] as const
              ).map((item) => (
                <button
                  key={item.mime}
                  type="button"
                  onClick={() => setConvertFormat(item.mime)}
                  className={`min-h-[44px] rounded-xl text-sm font-semibold border transition-colors ${
                    convertFormat === item.mime
                      ? 'bg-[#7652D6] text-white border-[#7652D6]'
                      : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {toolId === 'img-presets' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPresetId(p.id)}
                    className={`min-h-[44px] p-2.5 rounded-xl border text-left text-xs transition-colors ${
                      presetId === p.id
                        ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                        : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                    }`}
                  >
                    <div className="font-semibold">{p.label}</div>
                    <div className="text-[11px] opacity-75 tabular-nums">
                      {p.w} × {p.h}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-2 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
                <button
                  type="button"
                  onClick={() => setFitMode('cover')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium ${
                    fitMode === 'cover' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  {lang === 'es' ? 'Rellenar (recortar sobrante)' : 'Cover (fill frame)'}
                </button>
                <button
                  type="button"
                  onClick={() => setFitMode('contain')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium ${
                    fitMode === 'contain' ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  {lang === 'es' ? 'Ajustar completa' : 'Contain (keep full)'}
                </button>
              </div>
            </div>
          )}

          {toolId === 'img-strip-exif' && (
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {lang === 'es'
                ? 'La imagen se volverá a codificar píxel por píxel en tu dispositivo, eliminando ubicación GPS, modelo de cámara, fecha original y etiquetas EXIF.'
                : 'Your image will be re-encoded pixel-by-pixel on your device, stripping GPS coordinates, camera model, timestamps, and EXIF metadata.'}
            </p>
          )}

          <button
            type="button"
            disabled={processing}
            onClick={processImage}
            className="w-full min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white font-semibold text-sm transition-colors shadow-sm"
          >
            {processing ? t.processing : t.process}
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-[#FF8066]/40 bg-[#FF8066]/10 p-4 flex items-center gap-3 text-sm text-[#D64A2E] dark:text-[#FF8066]">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {outBlob && outUrl && file && (
        <div className="rounded-2xl border border-[#43C6B7]/40 bg-[#43C6B7]/10 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#0F8C7E] dark:text-[#5EEAD4]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-semibold">{t.successTitle}</span>
            </div>
            <div className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
              {formatBytes(file.size)} → {formatBytes(outBlob.size)}
              {outBlob.size < file.size &&
                ` (-${Math.round((1 - outBlob.size / file.size) * 100)}%)`}
            </div>
          </div>

          <img
            src={outUrl}
            alt={outName}
            className="w-full max-h-56 object-contain rounded-xl bg-white dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38]"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => downloadBlob(outBlob, outName)}
              className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{t.download}</span>
            </button>
            <button
              type="button"
              onClick={() => shareFileOrFallback(outBlob, outName, outName)}
              className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-[#C4C4D0] text-sm font-medium inline-flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span>{t.share}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
