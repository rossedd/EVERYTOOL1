import { Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';
import { PDFDocument } from 'pdf-lib';

export interface Point2D {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
}

export type QuadCorners = [Point2D, Point2D, Point2D, Point2D]; // TL, TR, BR, BL

export type ScanFilterMode = 'original' | 'color' | 'grayscale' | 'bw';

export interface ScannedPage {
  id: string;
  sourceDataUrl: string;
  width: number;
  height: number;
  rotation: 0 | 90 | 180 | 270;
  corners: QuadCorners;
  edgeConfidence: 'high' | 'medium' | 'fallback';
  filter: ScanFilterMode;
  brightness: number; // -100..100
  contrast: number; // -100..100
  ocrText: string;
}

export const DEFAULT_CORNERS: QuadCorners = [
  { x: 0.06, y: 0.06 },
  { x: 0.94, y: 0.06 },
  { x: 0.94, y: 0.94 },
  { x: 0.06, y: 0.94 },
];

export const FULL_CORNERS: QuadCorners = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image'));
    img.src = src;
  });
}

/**
 * Downscales an uploaded photo safely for fast mobile memory usage while keeping crisp OCR detail.
 */
export function fileToNormalizedDataUrl(file: File, maxDim = 2200): Promise<{
  dataUrl: string;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.92),
          width: w,
          height: h,
        });
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Invalid image file'));
    };
    img.src = url;
  });
}

/**
 * Renders the source image rotated by 0/90/180/270 degrees into a canvas.
 */
export function drawRotatedImage(
  img: HTMLImageElement,
  rotation: 0 | 90 | 180 | 270,
  maxDim = 1800
): HTMLCanvasElement {
  const isSideways = rotation === 90 || rotation === 270;
  const srcW = isSideways ? img.naturalHeight : img.naturalWidth;
  const srcH = isSideways ? img.naturalWidth : img.naturalHeight;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const outW = Math.max(1, Math.round(srcW * scale));
  const outH = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  const drawW = isSideways ? outH : outW;
  const drawH = isSideways ? outW : outH;
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  return canvas;
}

/**
 * Detects likely document sheet edges in a photo using luminance thresholding,
 * Sobel edge gradients, and largest bright/distinct region boundary analysis.
 * Runs strictly client-side in <50ms.
 */
export function detectDocumentCorners(srcCanvas: HTMLCanvasElement): {
  corners: QuadCorners;
  confidence: 'high' | 'medium' | 'fallback';
} {
  const maxWork = 260;
  const scale = Math.min(1, maxWork / Math.max(srcCanvas.width, srcCanvas.height));
  const w = Math.max(32, Math.round(srcCanvas.width * scale));
  const h = Math.max(32, Math.round(srcCanvas.height * scale));

  const work = document.createElement('canvas');
  work.width = w;
  work.height = h;
  const ctx = work.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { corners: [...DEFAULT_CORNERS] as QuadCorners, confidence: 'fallback' };

  ctx.drawImage(srcCanvas, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h).data;

  // Grayscale array
  const gray = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    gray[i] = 0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2];
  }

  // Light 3x3 box blur to suppress noise
  const blurred = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let sum = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          sum += gray[(y + dy) * w + (x + dx)];
        }
      }
      blurred[y * w + x] = sum / 9;
    }
  }

  // Compute border brightness median as background reference
  const borderSamples: number[] = [];
  for (let x = 0; x < w; x += 2) {
    borderSamples.push(blurred[2 * w + x] || gray[x]);
    borderSamples.push(blurred[(h - 3) * w + x] || gray[(h - 1) * w + x]);
  }
  for (let y = 0; y < h; y += 2) {
    borderSamples.push(blurred[y * w + 2] || gray[y * w]);
    borderSamples.push(blurred[y * w + (w - 3)] || gray[y * w + (w - 1)]);
  }
  borderSamples.sort((a, b) => a - b);
  const borderMedian = borderSamples[Math.floor(borderSamples.length * 0.5)] || 128;

  // Compute interior center median as paper brightness estimate
  const centerSamples: number[] = [];
  const cx0 = Math.floor(w * 0.3);
  const cx1 = Math.floor(w * 0.7);
  const cy0 = Math.floor(h * 0.3);
  const cy1 = Math.floor(h * 0.7);
  for (let y = cy0; y < cy1; y += 2) {
    for (let x = cx0; x < cx1; x += 2) {
      centerSamples.push(blurred[y * w + x]);
    }
  }
  centerSamples.sort((a, b) => a - b);
  const centerBright = centerSamples[Math.floor(centerSamples.length * 0.7)] || 220;

  // Strategy 1: Bright paper on darker background (common desk/table photo)
  if (centerBright - borderMedian > 22) {
    const threshold = borderMedian + (centerBright - borderMedian) * 0.42;
    const candidates: Array<{ x: number; y: number }> = [];
    let sumX = 0;
    let sumY = 0;
    let count = 0;

    for (let y = 2; y < h - 2; y += 2) {
      for (let x = 2; x < w - 2; x += 2) {
        if (blurred[y * w + x] >= threshold) {
          count++;
          sumX += x;
          sumY += y;
          // Track pixels near boundary of bright sheet
          const left = blurred[y * w + (x - 2)] < threshold;
          const right = blurred[y * w + (x + 2)] < threshold;
          const up = blurred[(y - 2) * w + x] < threshold;
          const down = blurred[(y + 2) * w + x] < threshold;
          if (left || right || up || down) {
            candidates.push({ x, y });
          }
        }
      }
    }

    const areaRatio = (count * 4) / (w * h);
    if (candidates.length > 24 && areaRatio > 0.14 && areaRatio < 0.96) {
      // Find extreme corner points relative to sheet centroid & image corners
      const quad = findExtremeQuad(candidates, w, h);
      if (isValidConvexQuad(quad, 0.12)) {
        return {
          corners: quad,
          confidence: areaRatio > 0.25 && centerBright - borderMedian > 38 ? 'high' : 'medium',
        };
      }
    }
    void sumX;
    void sumY;
  }

  // Strategy 2: Sobel edge magnitude strong outer contour points
  const edgePoints: Array<{ x: number; y: number }> = [];
  let sumMag = 0;
  let sumMagSq = 0;
  const mags = new Float32Array(w * h);

  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      const gx =
        -blurred[i - w - 1] +
        blurred[i - w + 1] -
        2 * blurred[i - 1] +
        2 * blurred[i + 1] -
        blurred[i + w - 1] +
        blurred[i + w + 1];
      const gy =
        -blurred[i - w - 1] -
        2 * blurred[i - w] -
        blurred[i - w + 1] +
        blurred[i + w - 1] +
        2 * blurred[i + w] +
        blurred[i + w + 1];
      const mag = Math.hypot(gx, gy);
      mags[i] = mag;
      sumMag += mag;
      sumMagSq += mag * mag;
    }
  }

  const total = Math.max(1, (w - 4) * (h - 4));
  const mean = sumMag / total;
  const std = Math.sqrt(Math.max(0, sumMagSq / total - mean * mean));
  const edgeThreshold = Math.max(38, mean + std * 1.9);

  // Pick outermost strong edge points in 4 quadrants via projection
  for (let y = 3; y < h - 3; y += 2) {
    for (let x = 3; x < w - 3; x += 2) {
      if (mags[y * w + x] >= edgeThreshold) {
        edgePoints.push({ x, y });
      }
    }
  }

  if (edgePoints.length > 40) {
    const quad = findExtremeQuad(edgePoints, w, h, true);
    if (isValidConvexQuad(quad, 0.22)) {
      return { corners: quad, confidence: 'medium' };
    }
  }

  return {
    corners: DEFAULT_CORNERS.map((p) => ({ ...p })) as QuadCorners,
    confidence: 'fallback',
  };
}

function findExtremeQuad(
  points: Array<{ x: number; y: number }>,
  w: number,
  h: number,
  usePercentile = false
): QuadCorners {
  // Score points by closeness to each of the 4 diagonal extremes
  const byTL = [...points].sort((a, b) => a.x + a.y - (b.x + b.y));
  const byTR = [...points].sort((a, b) => b.x - b.y - (a.x - a.y));
  const byBR = [...points].sort((a, b) => b.x + b.y - (a.x + a.y));
  const byBL = [...points].sort((a, b) => a.x - a.y - (b.x - b.y));

  const idx = usePercentile ? Math.min(points.length - 1, Math.floor(points.length * 0.015)) : 0;

  const norm = (p: { x: number; y: number }): Point2D => ({
    x: clamp(p.x / w, 0.01, 0.99),
    y: clamp(p.y / h, 0.01, 0.99),
  });

  return [norm(byTL[idx]), norm(byTR[idx]), norm(byBR[idx]), norm(byBL[idx])];
}

function polygonArea(q: QuadCorners): number {
  let area = 0;
  for (let i = 0; i < 4; i++) {
    const a = q[i];
    const b = q[(i + 1) % 4];
    area += a.x * b.y - b.x * a.y;
  }
  return Math.abs(area) * 0.5;
}

function cross(o: Point2D, a: Point2D, b: Point2D): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

function isValidConvexQuad(q: QuadCorners, minArea: number): boolean {
  if (polygonArea(q) < minArea) return false;
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < 4; i++) {
    const c = cross(q[i], q[(i + 1) % 4], q[(i + 2) % 4]);
    if (c > 0) pos++;
    if (c < 0) neg++;
  }
  return (pos === 4 || neg === 4) && q[0].x < q[1].x && q[3].x < q[2].x && q[0].y < q[3].y;
}

/**
 * Solves an 8x8 linear system using Gaussian elimination with partial pivoting
 * to find the inverse projective homography matrix mapping (u,v) -> (x,y).
 */
function solve8x8(A: number[][], b: number[]): number[] | null {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let row = col + 1; row < n; row++) {
      const v = Math.abs(M[row][col]);
      if (v > maxAbs) {
        maxAbs = v;
        pivot = row;
      }
    }
    if (maxAbs < 1e-10) return null;
    if (pivot !== col) {
      const tmp = M[col];
      M[col] = M[pivot];
      M[pivot] = tmp;
    }
    const diag = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= diag;
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = M[row][col];
      for (let j = col; j <= n; j++) {
        M[row][j] -= factor * M[col][j];
      }
    }
  }

  return M.map((row) => row[n]);
}

function computeHomography(srcPts: Point2D[], dstPts: Point2D[]): number[] | null {
  // Maps dstPts[i] -> srcPts[i] (inverse warp)
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const u = dstPts[i].x;
    const v = dstPts[i].y;
    const x = srcPts[i].x;
    const y = srcPts[i].y;
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]);
    b.push(x);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y]);
    b.push(y);
  }
  const h = solve8x8(A, b);
  return h ? [...h, 1] : null;
}

/**
 * Applies perspective correction (homography warp with bilinear interpolation)
 * and scan filters (original, color, grayscale, adaptive black & white) + brightness/contrast.
 */
export function renderProcessedPage(
  srcCanvas: HTMLCanvasElement,
  corners: QuadCorners,
  filter: ScanFilterMode,
  brightness: number,
  contrast: number,
  maxOutputDim = 1500
): HTMLCanvasElement {
  const sw = srcCanvas.width;
  const sh = srcCanvas.height;

  const absPts: Point2D[] = corners.map((p) => ({
    x: clamp(p.x, 0, 1) * (sw - 1),
    y: clamp(p.y, 0, 1) * (sh - 1),
  }));

  const topW = Math.hypot(absPts[1].x - absPts[0].x, absPts[1].y - absPts[0].y);
  const botW = Math.hypot(absPts[2].x - absPts[3].x, absPts[2].y - absPts[3].y);
  const leftH = Math.hypot(absPts[3].x - absPts[0].x, absPts[3].y - absPts[0].y);
  const rightH = Math.hypot(absPts[2].x - absPts[1].x, absPts[2].y - absPts[1].y);

  let outW = Math.max(120, Math.round(Math.max(topW, botW)));
  let outH = Math.max(120, Math.round(Math.max(leftH, rightH)));
  const outScale = Math.min(1, maxOutputDim / Math.max(outW, outH));
  outW = Math.max(60, Math.round(outW * outScale));
  outH = Math.max(60, Math.round(outH * outScale));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const outCtx = outCanvas.getContext('2d', { willReadFrequently: true });
  if (!outCtx) return outCanvas;

  const dstPts: Point2D[] = [
    { x: 0, y: 0 },
    { x: outW - 1, y: 0 },
    { x: outW - 1, y: outH - 1 },
    { x: 0, y: outH - 1 },
  ];

  const H = computeHomography(absPts, dstPts);
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
  if (!srcCtx || !H) {
    outCtx.drawImage(srcCanvas, 0, 0, outW, outH);
    applyScanAdjustments(outCtx, outW, outH, filter, brightness, contrast);
    return outCanvas;
  }

  const srcImage = srcCtx.getImageData(0, 0, sw, sh);
  const sData = srcImage.data;
  const dstImage = outCtx.createImageData(outW, outH);
  const dData = dstImage.data;

  const [h0, h1, h2, h3, h4, h5, h6, h7] = H;

  for (let v = 0; v < outH; v++) {
    const rowOff = v * outW * 4;
    const h1v = h1 * v + h2;
    const h4v = h4 * v + h5;
    const h7v = h7 * v + 1;

    for (let u = 0; u < outW; u++) {
      const denom = h6 * u + h7v;
      const sx = (h0 * u + h1v) / denom;
      const sy = (h3 * u + h4v) / denom;

      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const di = rowOff + u * 4;

      if (x0 < 0 || y0 < 0 || x0 >= sw - 1 || y0 >= sh - 1) {
        const cx = clamp(Math.round(sx), 0, sw - 1);
        const cy = clamp(Math.round(sy), 0, sh - 1);
        const si = (cy * sw + cx) * 4;
        dData[di] = sData[si];
        dData[di + 1] = sData[si + 1];
        dData[di + 2] = sData[si + 2];
        dData[di + 3] = 255;
        continue;
      }

      const fx = sx - x0;
      const fy = sy - y0;
      const w00 = (1 - fx) * (1 - fy);
      const w10 = fx * (1 - fy);
      const w01 = (1 - fx) * fy;
      const w11 = fx * fy;

      const i00 = (y0 * sw + x0) * 4;
      const i10 = i00 + 4;
      const i01 = i00 + sw * 4;
      const i11 = i01 + 4;

      dData[di] = sData[i00] * w00 + sData[i10] * w10 + sData[i01] * w01 + sData[i11] * w11;
      dData[di + 1] =
        sData[i00 + 1] * w00 + sData[i10 + 1] * w10 + sData[i01 + 1] * w01 + sData[i11 + 1] * w11;
      dData[di + 2] =
        sData[i00 + 2] * w00 + sData[i10 + 2] * w10 + sData[i01 + 2] * w01 + sData[i11 + 2] * w11;
      dData[di + 3] = 255;
    }
  }

  outCtx.putImageData(dstImage, 0, 0);
  applyScanAdjustments(outCtx, outW, outH, filter, brightness, contrast);
  return outCanvas;
}

function applyScanAdjustments(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  filter: ScanFilterMode,
  brightness: number,
  contrast: number
): void {
  const needsPixelPass = filter !== 'original' || brightness !== 0 || contrast !== 0;
  if (!needsPixelPass) return;

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  const brightOffset = brightness * 1.5;
  const cVal = contrast * 2.55;
  const contrastFactor = (259 * (cVal + 255)) / (255 * (259 - cVal));

  if (filter === 'bw') {
    // Adaptive integral-image threshold so shadowed photos still produce crisp B&W scans
    const total = w * h;
    const gray = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const raw = 0.299 * d[idx] + 0.587 * d[idx + 1] + 0.114 * d[idx + 2];
      const adj = clamp(contrastFactor * (raw - 128) + 128 + brightOffset, 0, 255);
      gray[i] = adj;
    }

    const stride = w + 1;
    const integral = new Uint32Array((w + 1) * (h + 1));
    for (let y = 1; y <= h; y++) {
      let rowSum = 0;
      const yOff = y * stride;
      const prevOff = (y - 1) * stride;
      const gRow = (y - 1) * w;
      for (let x = 1; x <= w; x++) {
        rowSum += gray[gRow + (x - 1)];
        integral[yOff + x] = integral[prevOff + x] + rowSum;
      }
    }

    const radius = Math.max(10, Math.round(Math.min(w, h) * 0.032));
    const bias = 0.87; // slightly below local mean picks up ink cleanly

    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - radius);
      const y1 = Math.min(h, y + radius + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - radius);
        const x1 = Math.min(w, x + radius + 1);
        const area = (x1 - x0) * (y1 - y0);
        const sum =
          integral[y1 * stride + x1] -
          integral[y0 * stride + x1] -
          integral[y1 * stride + x0] +
          integral[y0 * stride + x0];
        const localMean = sum / area;
        const val = gray[y * w + x] < localMean * bias ? 12 : 255;
        const idx = (y * w + x) * 4;
        d[idx] = val;
        d[idx + 1] = val;
        d[idx + 2] = val;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return;
  }

  for (let i = 0; i < d.length; i += 4) {
    let r = d[i];
    let g = d[i + 1];
    let b = d[i + 2];

    if (filter === 'color') {
      // Document color enhancement: brighten paper background while keeping ink & stamps vivid
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const lift = lum > 140 ? 1.18 : 0.96;
      const avg = (r + g + b) / 3;
      const sat = 1.24;
      r = (avg + (r - avg) * sat) * lift;
      g = (avg + (g - avg) * sat) * lift;
      b = (avg + (b - avg) * sat) * lift;
      r = (r - 128) * 1.18 + 134;
      g = (g - 128) * 1.18 + 134;
      b = (b - 128) * 1.18 + 134;
    } else if (filter === 'grayscale') {
      let lum = 0.299 * r + 0.587 * g + 0.114 * b;
      lum = (lum - 128) * 1.22 + 134;
      r = lum;
      g = lum;
      b = lum;
    }

    d[i] = clamp(contrastFactor * (r - 128) + 128 + brightOffset, 0, 255);
    d[i + 1] = clamp(contrastFactor * (g - 128) + 128 + brightOffset, 0, 255);
    d[i + 2] = clamp(contrastFactor * (b - 128) + 128 + brightOffset, 0, 255);
  }

  ctx.putImageData(imgData, 0, 0);
}

/**
 * Generates a high-resolution multi-page PDF from processed canvas pages.
 */
export async function exportPagesToPdf(pageCanvases: HTMLCanvasElement[]): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setProducer('Zyvoria');
  pdfDoc.setCreator('Zyvoria');
  pdfDoc.setTitle('Documento escaneado');

  for (const canvas of pageCanvases) {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    const bytes = await (await fetch(dataUrl)).arrayBuffer();
    const jpg = await pdfDoc.embedJpg(bytes);

    // Match A4 proportions (595 x 842 pt) rotated automatically for landscape scans
    const isLandscape = canvas.width > canvas.height;
    const maxW = isLandscape ? 841.89 : 595.28;
    const maxH = isLandscape ? 595.28 : 841.89;
    const margin = 16;
    const drawScale = Math.min((maxW - margin * 2) / canvas.width, (maxH - margin * 2) / canvas.height);
    const drawW = canvas.width * drawScale;
    const drawH = canvas.height * drawScale;

    const page = pdfDoc.addPage([maxW, maxH]);
    page.drawImage(jpg, {
      x: (maxW - drawW) / 2,
      y: (maxH - drawH) / 2,
      width: drawW,
      height: drawH,
    });
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes as Uint8Array<ArrayBuffer>], { type: 'application/pdf' });
}

/**
 * Exports extracted OCR text to a cleanly structured Word (.docx) document.
 */
export async function exportOcrTextToDocx(
  pages: Array<{ pageNumber: number; text: string }>,
  docTitle: string
): Promise<Blob> {
  const children: Paragraph[] = [
    new Paragraph({
      text: docTitle,
      heading: HeadingLevel.TITLE,
      spacing: { after: 240 },
    }),
  ];

  pages.forEach((p, idx) => {
    children.push(
      new Paragraph({
        text: `Página ${p.pageNumber}`,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: idx === 0 ? 120 : 280, after: 120 },
      })
    );

    const blocks = p.text
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);

    if (blocks.length === 0) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: '(Sin texto reconocido)', italics: true, color: '666666' })],
          spacing: { after: 120 },
        })
      );
    } else {
      for (const block of blocks) {
        const lines = block.split('\n');
        const runs: TextRun[] = [];
        lines.forEach((line, li) => {
          if (li > 0) runs.push(new TextRun({ break: 1 }));
          runs.push(new TextRun({ text: line }));
        });
        children.push(
          new Paragraph({
            children: runs,
            spacing: { after: 140 },
          })
        );
      }
    }
  });

  const doc = new Document({
    creator: 'Zyvoria',
    title: docTitle,
    sections: [{ properties: {}, children }],
  });

  return await Packer.toBlob(doc);
}
