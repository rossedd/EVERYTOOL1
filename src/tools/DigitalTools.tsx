import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import {
  AlertCircle,
  Camera,
  CameraOff,
  Check,
  Copy,
  Download,
  ExternalLink,
  Flag,
  ImagePlus,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Share2,
} from 'lucide-react';
import type { Language, ToolId } from '../types';
import { translations } from '../i18n/translations';
import {
  downloadBlob,
  playChime,
  shareFileOrFallback,
  shareTextOrCopy,
} from '../utils/fileHelpers';

interface DigitalToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

function getSafeHttpUrl(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function secureRandomInt(max: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

export const DigitalTools: React.FC<DigitalToolsProps> = ({ toolId, lang, onAction }) => {
  const t = translations[lang].common;
  const [copied, setCopied] = useState(false);

  // QR Generator
  const [qrText, setQrText] = useState('https://zyvoria.ai.studio');
  const [qrDark, setQrDark] = useState('#242336');
  const [qrPngUrl, setQrPngUrl] = useState<string>('');
  const [qrSvg, setQrSvg] = useState<string>('');

  // QR Reader
  const [scanning, setScanning] = useState(false);
  const [qrDecoded, setQrDecoded] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const qrFileRef = useRef<HTMLInputElement>(null);

  // Password Generator
  const [pwLen, setPwLen] = useState(16);
  const [pwUpper, setPwUpper] = useState(true);
  const [pwLower, setPwLower] = useState(true);
  const [pwDigits, setPwDigits] = useState(true);
  const [pwSymbols, setPwSymbols] = useState(true);
  const [password, setPassword] = useState('');

  // Random Code Generator
  const [randMode, setRandMode] = useState<'uuid' | 'alpha' | 'pin' | 'number'>('alpha');
  const [randCount, setRandCount] = useState(5);
  const [randLength, setRandLength] = useState(8);
  const [randMin, setRandMin] = useState(1);
  const [randMax, setRandMax] = useState(100);
  const [randResults, setRandResults] = useState<string[]>([]);

  // Stopwatch
  const [swRunning, setSwRunning] = useState(false);
  const [swElapsed, setSwElapsed] = useState(0);
  const [swLaps, setSwLaps] = useState<number[]>([]);
  const swStartRef = useRef<number>(0);

  // Countdown Timer
  const [timerInputMin, setTimerInputMin] = useState(5);
  const [timerInputSec, setTimerInputSec] = useState(0);
  const [timerLeft, setTimerLeft] = useState(300);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  // Calendar & Date Diff
  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [dateA, setDateA] = useState(today.toISOString().slice(0, 10));
  const [dateB, setDateB] = useState(() => {
    const next = new Date(today.getTime() + 14 * 86400000);
    return next.toISOString().slice(0, 10);
  });

  // QR Generator effect
  useEffect(() => {
    if (toolId !== 'dig-qr-gen') return;
    const content = qrText.trim() || ' ';
    QRCode.toDataURL(content, {
      width: 512,
      margin: 2,
      color: { dark: qrDark, light: '#FFFFFF' },
    })
      .then(setQrPngUrl)
      .catch(() => {});
    QRCode.toString(content, {
      type: 'svg',
      margin: 2,
      color: { dark: qrDark, light: '#FFFFFF' },
    })
      .then(setQrSvg)
      .catch(() => {});
  }, [toolId, qrText, qrDark]);

  // Cleanup camera on unmount / tool switch
  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, [toolId]);

  const startCamera = async () => {
    setQrError(null);
    setQrDecoded(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setScanning(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 50);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      const tick = () => {
        const video = videoRef.current;
        if (!video || !streamRef.current) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA && ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          if (code && code.data) {
            setQrDecoded(code.data);
            onAction(`QR scanned: ${code.data.slice(0, 32)}`);
            stopCamera();
            return;
          }
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setQrError(
        lang === 'es'
          ? 'No pudimos acceder a la cámara. Permite el acceso en tu navegador o sube una imagen con el QR.'
          : 'Could not access camera. Grant permission or upload an image containing the QR code.'
      );
      stopCamera();
    }
  };

  const scanQrImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setQrError(null);
    setQrDecoded(null);
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      if (code && code.data) {
        setQrDecoded(code.data);
        onAction(`QR image decoded`);
      } else {
        setQrError(
          lang === 'es'
            ? 'No encontramos ningún código QR legible en esta imagen.'
            : 'No readable QR code found in this image.'
        );
      }
    } catch {
      setQrError(lang === 'es' ? 'Error al analizar la imagen.' : 'Failed to decode image.');
    }
  };

  // Password generator logic
  const generatePassword = () => {
    let chars = '';
    if (pwUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (pwLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (pwDigits) chars += '0123456789';
    if (pwSymbols) chars += '!@#$%^&*()-_=+[]{}';
    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz0123456789';

    let out = '';
    for (let i = 0; i < pwLen; i++) {
      out += chars[secureRandomInt(chars.length)];
    }
    setPassword(out);
    onAction(`Generated ${pwLen}-char password`);
  };

  useEffect(() => {
    if (toolId === 'dig-password' && !password) {
      generatePassword();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId]);

  // Random code generator logic
  const generateRandomCodes = () => {
    const list: string[] = [];
    const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (let i = 0; i < randCount; i++) {
      if (randMode === 'uuid') {
        list.push(crypto.randomUUID());
      } else if (randMode === 'pin') {
        let pin = '';
        for (let j = 0; j < randLength; j++) pin += String(secureRandomInt(10));
        list.push(pin);
      } else if (randMode === 'alpha') {
        let code = '';
        for (let j = 0; j < randLength; j++) code += alpha[secureRandomInt(alpha.length)];
        list.push(code);
      } else {
        const min = Math.min(randMin, randMax);
        const max = Math.max(randMin, randMax);
        list.push(String(min + secureRandomInt(max - min + 1)));
      }
    }
    setRandResults(list);
    onAction(`Generated ${list.length} codes`);
  };

  useEffect(() => {
    if (toolId === 'dig-random' && randResults.length === 0) {
      generateRandomCodes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId]);

  // Stopwatch loop
  useEffect(() => {
    if (!swRunning) return;
    swStartRef.current = performance.now() - swElapsed;
    let raf: number;
    const loop = () => {
      setSwElapsed(performance.now() - swStartRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swRunning]);

  const onActionRef = useRef(onAction);
  onActionRef.current = onAction;

  // Countdown Timer loop
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerDone(true);
          playChime();
          onActionRef.current('Timer completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const copyValue = async (val: string) => {
    await navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  if (toolId === 'dig-qr-gen') {
    const downloadPng = async () => {
      if (!qrPngUrl) return;
      const res = await fetch(qrPngUrl);
      const blob = await res.blob();
      downloadBlob(blob, 'zyvoria-qr.png');
      onAction('QR PNG downloaded');
    };
    const sharePng = async () => {
      if (!qrPngUrl) return;
      const res = await fetch(qrPngUrl);
      const blob = await res.blob();
      await shareFileOrFallback(blob, 'zyvoria-qr.png', 'Zyvoria QR');
    };

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#626477] dark:text-[#C4C4D0] mb-1.5">
              {lang === 'es' ? 'Enlace, texto o datos del QR' : 'URL, text, or QR content'}
            </label>
            <textarea
              rows={3}
              value={qrText}
              onChange={(e) => setQrText(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] p-3 text-sm text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#626477] dark:text-[#C4C4D0]">
              {lang === 'es' ? 'Color del código' : 'Code color'}
            </span>
            <div className="flex items-center gap-2">
              {['#242336', '#7652D6', '#397BFA', '#0F8C7E', '#EF75B5'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setQrDark(c)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    qrDark === c ? 'border-[#43C6B7] scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>
        </div>

        {qrPngUrl && (
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 flex flex-col items-center gap-4">
            <img src={qrPngUrl} alt="QR Code" className="w-52 h-52 rounded-xl border border-[#E5E7F0]" />
            <div className="flex flex-wrap gap-2 w-full">
              <button
                type="button"
                onClick={downloadPng}
                className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>PNG</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadBlob(new Blob([qrSvg], { type: 'image/svg+xml' }), 'zyvoria-qr.svg')
                }
                className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-medium inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>SVG</span>
              </button>
              <button
                type="button"
                onClick={sharePng}
                className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-medium inline-flex items-center gap-2"
                aria-label={t.share}
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'dig-qr-read') {
    const safeQrUrl = getSafeHttpUrl(qrDecoded);

    return (
      <div className="space-y-4">
        <input ref={qrFileRef} type="file" accept="image/*" onChange={scanQrImage} className="hidden" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={scanning ? stopCamera : startCamera}
            className={`min-h-[48px] rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
              scanning
                ? 'bg-[#FF8066] hover:bg-[#E86B52] text-white'
                : 'bg-[#7652D6] hover:bg-[#6542C4] text-white'
            }`}
          >
            {scanning ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            <span>
              {scanning
                ? lang === 'es'
                  ? 'Detener cámara'
                  : 'Stop camera'
                : lang === 'es'
                ? 'Escanear con cámara'
                : 'Scan with camera'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => qrFileRef.current?.click()}
            className="min-h-[48px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] font-semibold text-sm text-[#242336] dark:text-white inline-flex items-center justify-center gap-2"
          >
            <ImagePlus className="w-4 h-4" />
            <span>{lang === 'es' ? 'Subir imagen QR' : 'Upload QR image'}</span>
          </button>
        </div>

        {scanning && (
          <div className="rounded-2xl overflow-hidden border border-[#E5E7F0] dark:border-[#2D2D38] bg-black">
            <video ref={videoRef} playsInline muted className="w-full max-h-80 object-cover" />
          </div>
        )}

        {qrError && (
          <div className="rounded-2xl border border-[#FF8066]/40 bg-[#FF8066]/10 p-4 flex items-center gap-3 text-sm text-[#D64A2E] dark:text-[#FF8066]">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{qrError}</span>
          </div>
        )}

        {qrDecoded && (
          <div className="rounded-2xl border border-[#43C6B7]/40 bg-[#43C6B7]/10 p-4 space-y-3">
            <div className="text-xs font-semibold text-[#0F8C7E] dark:text-[#5EEAD4]">
              {lang === 'es' ? 'Contenido detectado' : 'Decoded content'}
            </div>
            <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-3 font-mono text-sm break-all text-[#242336] dark:text-white">
              {qrDecoded}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copyValue(qrDecoded)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.copied : t.copy}</span>
              </button>
              {safeQrUrl && (
                <a
                  href={safeQrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-sm font-medium inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{lang === 'es' ? 'Abrir' : 'Open'}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'dig-password') {
    const poolSize =
      (pwUpper ? 26 : 0) + (pwLower ? 26 : 0) + (pwDigits ? 10 : 0) + (pwSymbols ? 18 : 0) || 36;
    const entropy = Math.round(pwLen * Math.log2(poolSize));
    const strength =
      entropy >= 80
        ? { label: lang === 'es' ? 'Muy fuerte' : 'Very strong', color: 'text-[#0F8C7E] dark:text-[#5EEAD4]' }
        : entropy >= 55
        ? { label: lang === 'es' ? 'Fuerte' : 'Strong', color: 'text-[#7652D6] dark:text-[#A78BFA]' }
        : { label: lang === 'es' ? 'Moderada' : 'Moderate', color: 'text-[#D64A2E] dark:text-[#FF8066]' };

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 flex items-center justify-between gap-3">
          <span className="font-mono text-base sm:text-lg font-semibold break-all select-all text-[#242336] dark:text-white">
            {password}
          </span>
          <button
            type="button"
            onClick={generatePassword}
            className="min-w-[44px] min-h-[44px] rounded-xl hover:bg-[#F8F9FC] dark:hover:bg-[#272731] flex items-center justify-center shrink-0"
            aria-label="Regenerate"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-[#626477] dark:text-[#C4C4D0]">
            {lang === 'es' ? 'Seguridad estimada' : 'Estimated strength'}
          </span>
          <span className={`font-semibold tabular-nums ${strength.color}`}>
            {strength.label} · {entropy} bits
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#626477] dark:text-[#C4C4D0]">{lang === 'es' ? 'Longitud' : 'Length'}</span>
            <span className="font-mono font-semibold tabular-nums text-[#242336] dark:text-white">{pwLen}</span>
          </div>
          <input
            type="range"
            min={8}
            max={64}
            value={pwLen}
            onChange={(e) => setPwLen(Number(e.target.value))}
            className="w-full accent-[#7652D6]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { label: 'ABC (A-Z)', state: pwUpper, set: setPwUpper },
            { label: 'abc (a-z)', state: pwLower, set: setPwLower },
            { label: '123 (0-9)', state: pwDigits, set: setPwDigits },
            { label: '#$& (!@#)', state: pwSymbols, set: setPwSymbols },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => opt.set(!opt.state)}
              className={`min-h-[42px] px-3 rounded-xl border text-left font-medium transition-colors ${
                opt.state
                  ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                  : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={generatePassword}
            className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-semibold text-[#242336] dark:text-white"
          >
            {lang === 'es' ? 'Nueva clave' : 'Generate'}
          </button>
          <button
            type="button"
            onClick={() => copyValue(password)}
            className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t.copied : t.copy}</span>
          </button>
        </div>
      </div>
    );
  }

  if (toolId === 'dig-random') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
            {[
              { id: 'alpha', label: lang === 'es' ? 'Alfanumérico' : 'Alphanumeric' },
              { id: 'pin', label: 'PIN' },
              { id: 'uuid', label: 'UUID v4' },
              { id: 'number', label: lang === 'es' ? 'Número' : 'Number' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setRandMode(m.id as 'uuid' | 'alpha' | 'pin' | 'number')}
                className={`min-h-[38px] rounded-lg text-xs font-medium ${
                  randMode === m.id
                    ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                    : 'text-[#626477] dark:text-[#C4C4D0]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                {lang === 'es' ? 'Cantidad' : 'Quantity'}
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={randCount}
                onChange={(e) => setRandCount(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>

            {(randMode === 'alpha' || randMode === 'pin') && (
              <div>
                <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                  {lang === 'es' ? 'Longitud' : 'Length'}
                </label>
                <input
                  type="number"
                  min={4}
                  max={32}
                  value={randLength}
                  onChange={(e) => setRandLength(Math.max(4, Math.min(32, Number(e.target.value) || 4)))}
                  className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
                />
              </div>
            )}

            {randMode === 'number' && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">Min</label>
                  <input
                    type="number"
                    value={randMin}
                    onChange={(e) => setRandMin(Number(e.target.value) || 0)}
                    className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-2 font-mono tabular-nums text-[#242336] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">Max</label>
                  <input
                    type="number"
                    value={randMax}
                    onChange={(e) => setRandMax(Number(e.target.value) || 100)}
                    className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-2 font-mono tabular-nums text-[#242336] dark:text-white"
                  />
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={generateRandomCodes}
            className="w-full min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
          >
            {lang === 'es' ? 'Generar códigos' : 'Generate codes'}
          </button>
        </div>

        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-2">
          {randResults.map((code, idx) => (
            <div
              key={`${code}-${idx}`}
              className="flex items-center justify-between gap-2 py-1.5 border-b last:border-b-0 border-[#E5E7F0]/70 dark:border-[#2D2D38] font-mono text-sm text-[#242336] dark:text-white"
            >
              <span className="truncate">{code}</span>
              <button
                type="button"
                onClick={() => copyValue(code)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#626477] dark:text-[#C4C4D0] hover:text-[#7652D6] dark:hover:text-[#A78BFA]"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => copyValue(randResults.join('\n'))}
            className="w-full mt-2 min-h-[42px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold text-[#242336] dark:text-white"
          >
            {copied ? t.copied : lang === 'es' ? 'Copiar todos' : 'Copy all'}
          </button>
        </div>
      </div>
    );
  }

  if (toolId === 'dig-stopwatch') {
    const formatMs = (ms: number) => {
      const totalCs = Math.floor(ms / 10);
      const cs = totalCs % 100;
      const totalSec = Math.floor(totalCs / 100);
      const s = totalSec % 60;
      const m = Math.floor(totalSec / 60);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    };

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 space-y-6">
        <div className="text-center font-mono text-5xl sm:text-6xl font-bold text-[#242336] dark:text-white tabular-nums py-4">
          {formatMs(swElapsed)}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setSwRunning(!swRunning)}
            className={`flex-1 min-h-[48px] rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
              swRunning
                ? 'bg-[#FF8066] hover:bg-[#E86B52] text-white'
                : 'bg-[#7652D6] hover:bg-[#6542C4] text-white'
            }`}
          >
            {swRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>
              {swRunning ? (lang === 'es' ? 'Pausar' : 'Pause') : lang === 'es' ? 'Iniciar' : 'Start'}
            </span>
          </button>

          <button
            type="button"
            disabled={!swRunning}
            onClick={() => setSwLaps((prev) => [swElapsed, ...prev])}
            className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] disabled:opacity-40 text-sm font-medium inline-flex items-center gap-1.5"
          >
            <Flag className="w-4 h-4" />
            <span>{lang === 'es' ? 'Vuelta' : 'Lap'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSwRunning(false);
              setSwElapsed(0);
              setSwLaps([]);
            }}
            className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-medium inline-flex items-center gap-1.5"
            aria-label={t.reset}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {swLaps.length > 0 && (
          <div className="border-t border-[#E5E7F0]/70 dark:border-[#2D2D38] pt-3 max-h-48 overflow-y-auto divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
            {swLaps.map((lap, idx) => (
              <div key={idx} className="py-2 flex justify-between text-sm font-mono tabular-nums">
                <span className="text-[#626477] dark:text-[#C4C4D0]">
                  {lang === 'es' ? 'Vuelta' : 'Lap'} {swLaps.length - idx}
                </span>
                <span className="font-semibold text-[#242336] dark:text-white">{formatMs(lap)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'dig-timer') {
    const mins = Math.floor(timerLeft / 60);
    const secs = timerLeft % 60;

    const applyDuration = (m: number, s: number) => {
      setTimerRunning(false);
      setTimerDone(false);
      setTimerInputMin(m);
      setTimerInputSec(s);
      setTimerLeft(m * 60 + s);
    };

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 space-y-5">
        <div
          className={`text-center font-mono text-5xl sm:text-6xl font-bold tabular-nums py-4 ${
            timerDone ? 'text-[#43C6B7]' : 'text-[#242336] dark:text-white'
          }`}
        >
          {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
        </div>

        {timerDone && (
          <p className="text-center text-sm font-semibold text-[#0F8C7E] dark:text-[#5EEAD4]">
            {lang === 'es' ? '¡Tiempo completado!' : 'Time is up!'}
          </p>
        )}

        <div className="grid grid-cols-4 gap-2">
          {[1, 3, 5, 10].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => applyDuration(m, 0)}
              className="min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold tabular-nums text-[#242336] dark:text-white hover:border-[#7652D6] dark:hover:border-[#A78BFA]"
            >
              {m} min
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Minutos' : 'Minutes'}
            </label>
            <input
              type="number"
              min={0}
              max={180}
              value={timerInputMin}
              onChange={(e) => applyDuration(Math.max(0, Number(e.target.value) || 0), timerInputSec)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Segundos' : 'Seconds'}
            </label>
            <input
              type="number"
              min={0}
              max={59}
              value={timerInputSec}
              onChange={(e) => applyDuration(timerInputMin, Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            disabled={timerLeft === 0}
            onClick={() => {
              setTimerDone(false);
              setTimerRunning(!timerRunning);
            }}
            className="flex-1 min-h-[48px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] disabled:opacity-40 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>
              {timerRunning ? (lang === 'es' ? 'Pausar' : 'Pause') : lang === 'es' ? 'Iniciar' : 'Start'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => applyDuration(timerInputMin, timerInputSec)}
            className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm font-medium inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Calendar & Date Diff
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString(
    lang === 'es' ? 'es-ES' : 'en-US',
    { month: 'long', year: 'numeric' }
  );
  const weekDays = lang === 'es' ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const diffDays = Math.round(
    Math.abs(new Date(dateB).getTime() - new Date(dateA).getTime()) / 86400000
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (calMonth === 0) {
                setCalMonth(11);
                setCalYear((y) => y - 1);
              } else {
                setCalMonth((m) => m - 1);
              }
            }}
            className="min-w-[40px] min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm"
          >
            ←
          </button>
          <h3 className="text-sm font-semibold capitalize text-[#242336] dark:text-white">{monthLabel}</h3>
          <button
            type="button"
            onClick={() => {
              if (calMonth === 11) {
                setCalMonth(0);
                setCalYear((y) => y + 1);
              } else {
                setCalMonth((m) => m + 1);
              }
            }}
            className="min-w-[40px] min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-sm"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {weekDays.map((d) => (
            <div key={d} className="py-1 font-semibold text-[#626477] dark:text-[#C4C4D0]">
              {d}
            </div>
          ))}
          {Array.from({ length: firstDay }).map((_, idx) => (
            <div key={`empty-${idx}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const isToday =
              day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
            return (
              <div
                key={day}
                className={`py-2 rounded-xl tabular-nums font-medium ${
                  isToday ? 'bg-[#7652D6] text-white font-bold' : 'text-[#242336] dark:text-[#C4C4D0]'
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
        <h4 className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0]">
          {lang === 'es' ? 'Diferencia entre fechas' : 'Days between dates'}
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            value={dateA}
            onChange={(e) => setDateA(e.target.value)}
            className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm text-[#242336] dark:text-white"
          />
          <input
            type="date"
            value={dateB}
            onChange={(e) => setDateB(e.target.value)}
            className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm text-[#242336] dark:text-white"
          />
        </div>
        <div className="rounded-xl bg-[#43C6B7]/12 dark:bg-[#43C6B7]/15 p-3 flex justify-between items-center text-sm">
          <span className="text-[#0F8C7E] dark:text-[#5EEAD4]">
            {lang === 'es' ? 'Diferencia exacta' : 'Exact difference'}
          </span>
          <span className="font-mono font-bold text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums">
            {isNaN(diffDays) ? '—' : `${diffDays} ${lang === 'es' ? 'días' : 'days'}`}
          </span>
        </div>
      </div>
    </div>
  );
};
