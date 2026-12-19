import React, { useMemo, useState } from 'react';
import { Check, CheckCheck, Copy, Download, Share2, Trash2 } from 'lucide-react';
import type { Language, ToolId } from '../types';
import { translations } from '../i18n/translations';
import { downloadBlob, shareTextOrCopy } from '../utils/fileHelpers';

interface TextToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

const COMMON_FIXES: Record<string, string> = {
  // Spanish common accents & typos
  tambien: 'también',
  ademas: 'además',
  asi: 'así',
  aqui: 'aquí',
  despues: 'después',
  antes: 'antes',
  pagina: 'página',
  paginas: 'páginas',
  numero: 'número',
  codigo: 'código',
  telefono: 'teléfono',
  informacion: 'información',
  aplicacion: 'aplicación',
  rapido: 'rápido',
  facil: 'fácil',
  dificil: 'difícil',
  necesario: 'necesario',
  nesesario: 'necesario',
  haver: 'haber',
  exelente: 'excelente',
  atravez: 'a través',
  // English common typos
  teh: 'the',
  recieve: 'receive',
  seperate: 'separate',
  definately: 'definitely',
  occured: 'occurred',
  untill: 'until',
  wich: 'which',
  becuase: 'because',
  thier: 'their',
  adress: 'address',
  langauge: 'language',
};

const LOREM_PARAGRAPHS = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris.',
  'Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
];

const ES_PARAGRAPHS = [
  'La tecnología móvil actual permite resolver tareas cotidianas en segundos desde cualquier lugar, ahorrando tiempo y evitando depender de múltiples aplicaciones pesadas.',
  'Cuando las herramientas digitales funcionan directamente en el dispositivo, la privacidad del usuario se mantiene intacta y la experiencia resulta mucho más ágil incluso sin conexión.',
  'Un diseño claro y minimalista ayuda a encontrar la función adecuada al instante, con controles comprensibles para estudiantes, emprendedores y profesionales.',
  'Organizar documentos, ajustar imágenes o convertir unidades deja de ser un obstáculo cuando todo está reunido en un mismo espacio ordenado.',
];

const EN_PARAGRAPHS = [
  'Modern mobile workflows let people complete everyday tasks in seconds from anywhere, saving device storage and avoiding single-purpose app clutter.',
  'When digital utilities process files directly on the device, user privacy stays protected and operations remain responsive even with intermittent connectivity.',
  'Clear hierarchy and thoughtful typography help anyone locate the right utility in seconds, whether preparing documents, resizing photos, or checking conversions.',
  'Managing files, formatting notes, and running quick calculations becomes effortless when every essential tool lives inside one unified workspace.',
];

export const TextTools: React.FC<TextToolsProps> = ({ toolId, lang, onAction }) => {
  const t = translations[lang].common;
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  // Random text options
  const [paraCount, setParaCount] = useState(3);
  const [genStyle, setGenStyle] = useState<'lorem' | 'es' | 'en'>(lang === 'es' ? 'es' : 'en');
  const [generatedText, setGeneratedText] = useState(() =>
    (lang === 'es' ? ES_PARAGRAPHS : EN_PARAGRAPHS).slice(0, 3).join('\n\n')
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;
    const lines = text ? text.split('\n').length : 0;
    const readMinutes = Math.max(1, Math.ceil(words.length / 200));
    const utf8Bytes = new TextEncoder().encode(text).length;

    return {
      words: words.length,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      lines,
      readMinutes: words.length === 0 ? 0 : readMinutes,
      utf8Bytes,
    };
  }, [text]);

  const spellFindings = useMemo(() => {
    if (toolId !== 'text-spell' || !text.trim()) return [];
    const findings: { id: string; issue: string; suggestion: string; apply: (src: string) => string }[] = [];

    // Repeated adjacent words
    const repeatRegex = /\b([a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+)\s+\1\b/gi;
    let match: RegExpExecArray | null;
    while ((match = repeatRegex.exec(text)) !== null) {
      const full = match[0];
      const single = match[1];
      findings.push({
        id: `rep-${match.index}`,
        issue: lang === 'es' ? `Palabra repetida: "${full}"` : `Repeated word: "${full}"`,
        suggestion: single,
        apply: (src) => src.replace(full, single),
      });
    }

    // Dictionary typos
    const wordRegex = /\b([a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+)\b/g;
    const seenTypos = new Set<string>();
    while ((match = wordRegex.exec(text)) !== null) {
      const word = match[1];
      const lower = word.toLowerCase();
      if (COMMON_FIXES[lower] && COMMON_FIXES[lower] !== lower && !seenTypos.has(lower)) {
        seenTypos.add(lower);
        const replacement =
          word[0] === word[0].toUpperCase()
            ? COMMON_FIXES[lower][0].toUpperCase() + COMMON_FIXES[lower].slice(1)
            : COMMON_FIXES[lower];
        findings.push({
          id: `dict-${lower}`,
          issue: `"${word}"`,
          suggestion: replacement,
          apply: (src) => src.replace(new RegExp(`\\b${word}\\b`, 'g'), replacement),
        });
      }
    }

    // Double spaces
    if (/ {2,}/.test(text)) {
      findings.push({
        id: 'double-space',
        issue: lang === 'es' ? 'Espacios múltiples detectados' : 'Multiple consecutive spaces',
        suggestion: lang === 'es' ? 'Espacio simple' : 'Single space',
        apply: (src) => src.replace(/ {2,}/g, ' '),
      });
    }

    return findings;
  }, [text, toolId, lang]);

  const handleCopy = async (val: string) => {
    if (!val) return;
    await navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const transformCase = (mode: 'upper' | 'lower' | 'title' | 'sentence' | 'camel' | 'snake') => {
    if (!text) return;
    let next = text;
    if (mode === 'upper') next = text.toUpperCase();
    else if (mode === 'lower') next = text.toLowerCase();
    else if (mode === 'title') {
      next = text.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    } else if (mode === 'sentence') {
      next = text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    } else if (mode === 'camel') {
      const words = text.trim().toLowerCase().split(/[\s_-]+/);
      next = words.map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1))).join('');
    } else if (mode === 'snake') {
      next = text.trim().toLowerCase().replace(/\s+/g, '_');
    }
    setText(next);
    onAction(`Case -> ${mode}`);
  };

  const cleanText = (mode: 'spaces' | 'lines' | 'all' | 'trim') => {
    if (!text) return;
    let next = text;
    if (mode === 'spaces') next = text.replace(/[^\S\r\n]+/g, ' ');
    else if (mode === 'lines') next = text.replace(/\n{3,}/g, '\n\n');
    else if (mode === 'trim') next = text.split('\n').map((l) => l.trim()).join('\n');
    else if (mode === 'all') {
      next = text
        .replace(/\t/g, ' ')
        .replace(/ +/g, ' ')
        .split('\n')
        .map((l) => l.trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }
    setText(next);
    onAction('Cleaned text whitespace');
  };

  const generateRandom = () => {
    const pool =
      genStyle === 'lorem' ? LOREM_PARAGRAPHS : genStyle === 'es' ? ES_PARAGRAPHS : EN_PARAGRAPHS;
    const out: string[] = [];
    for (let i = 0; i < paraCount; i++) {
      out.push(pool[i % pool.length]);
    }
    const joined = out.join('\n\n');
    setGeneratedText(joined);
    onAction(`${paraCount} paragraphs`);
  };

  if (toolId === 'text-random') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
              {(
                [
                  { id: 'es', label: 'Español' },
                  { id: 'en', label: 'English' },
                  { id: 'lorem', label: 'Lorem Ipsum' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGenStyle(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium min-h-[36px] ${
                    genStyle === item.id
                      ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                      : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                {lang === 'es' ? 'Párrafos:' : 'Paragraphs:'}
              </span>
              <input
                type="number"
                min={1}
                max={12}
                value={paraCount}
                onChange={(e) => setParaCount(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
                className="w-16 min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-2.5 text-sm text-center tabular-nums text-[#242336] dark:text-white"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={generateRandom}
            className="w-full min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
          >
            {lang === 'es' ? 'Generar texto' : 'Generate text'}
          </button>
        </div>

        <textarea
          value={generatedText}
          onChange={(e) => setGeneratedText(e.target.value)}
          rows={9}
          className="w-full rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 text-sm leading-relaxed text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleCopy(generatedText)}
            className="flex-1 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t.copied : t.copy}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              downloadBlob(new Blob([generatedText], { type: 'text/plain;charset=utf-8' }), 'zyvoria-text.txt')
            }
            className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-sm font-medium inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>TXT</span>
          </button>
          <button
            type="button"
            onClick={() => shareTextOrCopy(generatedText, 'Zyvoria')}
            className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-sm font-medium inline-flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={7}
        placeholder={lang === 'es' ? 'Escribe o pega tu texto aquí...' : 'Type or paste your text here...'}
        className="w-full rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 text-sm leading-relaxed text-[#242336] dark:text-white placeholder:text-[#626477] dark:placeholder:text-[#C4C4D0] focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
      />

      {toolId === 'text-words' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: lang === 'es' ? 'Palabras' : 'Words', value: stats.words },
            { label: lang === 'es' ? 'Caracteres' : 'Characters', value: stats.charsWithSpaces },
            { label: lang === 'es' ? 'Sin espacios' : 'No spaces', value: stats.charsNoSpaces },
            { label: lang === 'es' ? 'Oraciones' : 'Sentences', value: stats.sentences },
            { label: lang === 'es' ? 'Párrafos' : 'Paragraphs', value: stats.paragraphs },
            {
              label: lang === 'es' ? 'Lectura est.' : 'Read time',
              value: `${stats.readMinutes} min`,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-3.5"
            >
              <div className="text-xs text-[#626477] dark:text-[#C4C4D0]">{item.label}</div>
              <div className="text-2xl font-bold text-[#242336] dark:text-white tabular-nums mt-1">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {toolId === 'text-chars' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: lang === 'es' ? 'Con espacios' : 'With spaces', value: stats.charsWithSpaces },
              { label: lang === 'es' ? 'Sin espacios' : 'No spaces', value: stats.charsNoSpaces },
              { label: lang === 'es' ? 'Líneas' : 'Lines', value: stats.lines },
              { label: 'Bytes UTF-8', value: stats.utf8Bytes },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-3.5"
              >
                <div className="text-xs text-[#626477] dark:text-[#C4C4D0]">{item.label}</div>
                <div className="text-xl font-bold text-[#242336] dark:text-white tabular-nums mt-1">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
            {[
              { name: 'SMS', limit: 160 },
              { name: 'X / Post', limit: 280 },
              { name: 'SEO Meta Description', limit: 160 },
            ].map((platform) => {
              const pct = Math.min(100, Math.round((stats.charsWithSpaces / platform.limit) * 100));
              const over = stats.charsWithSpaces > platform.limit;
              return (
                <div key={platform.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#242336] dark:text-[#C4C4D0]">{platform.name}</span>
                    <span className={`tabular-nums ${over ? 'text-[#D64A2E] dark:text-[#FF8066] font-semibold' : 'text-[#626477] dark:text-[#C4C4D0]'}`}>
                      {stats.charsWithSpaces} / {platform.limit}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F8F9FC] dark:bg-[#272731] overflow-hidden">
                    <div
                      className={`h-full transition-all ${over ? 'bg-[#FF8066]' : 'bg-[#43C6B7] dark:bg-[#5EEAD4]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {toolId === 'text-spell' && (
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#242336] dark:text-[#C4C4D0]">
              {lang === 'es'
                ? `Sugerencias detectadas (${spellFindings.length})`
                : `Detected suggestions (${spellFindings.length})`}
            </span>
            {spellFindings.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  let next = text;
                  spellFindings.forEach((f) => {
                    next = f.apply(next);
                  });
                  setText(next);
                  onAction(`Fixed ${spellFindings.length} items`);
                }}
                className="text-xs font-semibold text-[#7652D6] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1 min-h-[36px]"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{lang === 'es' ? 'Corregir todo' : 'Fix all'}</span>
              </button>
            )}
          </div>

          {spellFindings.length === 0 ? (
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
              {text.trim()
                ? lang === 'es'
                  ? 'No detectamos errores comunes en la revisión básica offline.'
                  : 'No common spelling or spacing issues found in basic offline check.'
                : lang === 'es'
                ? 'Escribe texto arriba para revisar errores frecuentes en español o inglés.'
                : 'Type text above to check common Spanish or English typos.'}
            </p>
          ) : (
            <div className="divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
              {spellFindings.map((f) => (
                <div key={f.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="text-[#D64A2E] dark:text-[#FF8066] line-through mr-2">{f.issue}</span>
                    <span className="text-[#0F8C7E] dark:text-[#5EEAD4] font-semibold">
                      → {f.suggestion}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setText((prev) => f.apply(prev))}
                    className="px-3 py-1.5 rounded-lg bg-[#F8F9FC] dark:bg-[#272731] text-xs font-medium hover:border-[#7652D6] transition-colors min-h-[36px]"
                  >
                    {lang === 'es' ? 'Aplicar' : 'Apply'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {toolId === 'text-case' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(
            [
              { id: 'upper', label: 'MAYÚSCULAS' },
              { id: 'lower', label: 'minúsculas' },
              { id: 'title', label: 'Tipo Título' },
              { id: 'sentence', label: 'Tipo oración' },
              { id: 'camel', label: 'camelCase' },
              { id: 'snake', label: 'snake_case' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => transformCase(btn.id)}
              className="min-h-[44px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs font-semibold text-[#242336] dark:text-white transition-colors"
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}

      {toolId === 'text-clean' && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => cleanText('all')}
            className="col-span-2 min-h-[46px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
          >
            {lang === 'es' ? 'Limpieza completa (espacios + líneas)' : 'Full cleanup (spaces + blank lines)'}
          </button>
          <button
            type="button"
            onClick={() => cleanText('spaces')}
            className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-xs font-medium text-[#242336] dark:text-[#C4C4D0]"
          >
            {lang === 'es' ? 'Solo espacios dobles' : 'Double spaces only'}
          </button>
          <button
            type="button"
            onClick={() => cleanText('lines')}
            className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-xs font-medium text-[#242336] dark:text-[#C4C4D0]"
          >
            {lang === 'es' ? 'Saltos de línea extra' : 'Extra blank lines'}
          </button>
        </div>
      )}

      {/* Common Text Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleCopy(text)}
          disabled={!text}
          className="flex-1 min-h-[44px] rounded-xl bg-[#242336] dark:bg-[#7652D6] hover:opacity-95 text-white disabled:opacity-40 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? t.copied : t.copy}</span>
        </button>
        <button
          type="button"
          onClick={() => shareTextOrCopy(text, 'Zyvoria')}
          disabled={!text}
          className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] disabled:opacity-40 text-sm font-medium inline-flex items-center gap-2"
        >
          <Share2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setText('')}
          disabled={!text}
          className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] disabled:opacity-40 text-[#D64A2E] dark:text-[#FF8066] inline-flex items-center gap-1"
          aria-label={t.clear}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
