# Security Summary

This document summarizes the client-side security review and defensive hardening applied across EVERYTOOL (`https://everytool.ai.studio/`). EVERYTOOL is a static client-side Single Page Application hosted on Cloudflare Workers (`worker.ts`) with zero user authentication, no database, and no server-side file upload processing.

## Key Security Controls Implemented
- **No Raw Code Evaluation (`safeEvaluateMath`)**: `src/tools/CalculatorTools.tsx` parses mathematical expressions with a recursive-descent parser rather than `eval()` or `Function()`.
- **Safe HTML Escaping & DOM Extraction**: `src/utils/documentEngine.ts` strips `<script>` and `<style>` nodes when converting HTML via `DOMParser`, and escapes `&`, `<`, and `>` in generated HTML documents.
- **URL Validation on QR Reader**: `src/tools/DigitalTools.tsx` parses decoded QR payloads via `new URL()` (`getSafeHttpUrl`) and only exposes clickable links when the protocol is strictly `http:` or `https:`, with `rel="noopener noreferrer"`.
- **Runtime `localStorage` Schema Validation**: `src/hooks/useAppState.ts` and `src/tools/ProductivityTools.tsx` validate JSON read from `localStorage` against expected runtime schemas and fall back cleanly on corrupted or malformed data.
- **Memory & File-Size Guardrails**:
  - `src/utils/documentEngine.ts`: rejects empty files, enforces a 25 MB cap on Office/text inputs and a 60 MB cap on PDF inputs, caps PPTX parsing at 200 slides, caps spreadsheet reading at 40 sheets and 10,000 rows (`cellFormula: false`, `cellHTML: false`), and rejects prototype-pollution sheet names (`__proto__`, `constructor`, `prototype`).
  - `src/tools/PdfTools.tsx` & `src/tools/ImageTools.tsx`: enforce empty-file rejection plus 60 MB PDF and 35 MB image limits.
- **Third-Party Dependency Mitigations (`xlsx@0.18.5` & `image-size` via `pptxgenjs`)**:
  - `xlsx@0.18.5` is the latest release on npmjs and carries known prototype-pollution/ReDoS advisories. To reduce exposure strictly on-device, `parseDocument` caps sheet size (`25 MB`, `10,000` rows, `cellFormula: false`, `cellHTML: false`) and validates sheet keys with `Object.prototype.hasOwnProperty` + a forbidden-key blocklist.
  - `pptxgenjs` only embeds canvas-generated PNG data URLs created internally from PDF pages rather than passing raw untrusted image files through `image-size`.
- **HTTP Security Headers**: `worker.ts` and `public/_headers` apply `X-Content-Type-Options: nosniff` on `/ads.txt`, `/robots.txt`, `/sitemap.xml`, and HTML/static assets.

## PoC Verification

### 1. QR Scheme Injection & Malformed URL Containment
- **Vector**: Decoded QR payload containing `javascript:alert(1)`, `data:text/html,...`, or a malformed string.
- **Mitigation**: `getSafeHttpUrl(qrDecoded)` in `src/tools/DigitalTools.tsx` wraps `new URL(raw.trim())` and accepts only `http:` or `https:`.
- **Result**: Non-HTTP/HTTPS strings render strictly as escaped plain text (`{qrDecoded}`) with no clickable `<a>` link.

### 2. Oversized / Prototype-Polluting Spreadsheet & PPTX Input Containment
- **Vector**: Crafted `.xlsx` with `__proto__` sheet name or >25 MB payload, or `.pptx` with >200 slides.
- **Mitigation**: `parseDocument` in `src/utils/documentEngine.ts` verifies `file.size <= MAX_OFFICE_BYTES` (`25 MB`) before reading bytes into memory, checks `slidePaths.length <= 200`, passes `cellFormula: false, cellHTML: false, sheetRows: 10000` to `XLSX.read`, and filters out `__proto__`, `constructor`, and `prototype`.
- **Result**: Oversized files fail immediately with a user-facing validation error; forbidden keys are ignored.

### 3. Corrupted `localStorage` Recovery
- **Vector**: Manually tampered `localStorage` values for `everytool_todos`, `everytool_notes`, `everytool_ideas`, `everytool_consent`, or `everytool_ads`.
- **Mitigation**: Schema validators in `src/hooks/useAppState.ts` and `src/tools/ProductivityTools.tsx` reject malformed types/shapes and restore safe defaults.
- **Result**: Application boots cleanly without unhandled runtime exceptions.
