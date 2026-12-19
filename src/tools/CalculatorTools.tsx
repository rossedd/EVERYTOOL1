import React, { useEffect, useRef, useState } from 'react';
import { Delete, Info } from 'lucide-react';
import type { Language, ToolId } from '../types';

interface CalculatorToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

function safeEvaluateMath(expr: string, degMode: boolean): number {
  const sanitized = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, String(Math.PI))
    .replace(/\be\b/g, String(Math.E));

  let pos = 0;
  const str = sanitized.replace(/\s+/g, '');

  const parseExpression = (): number => {
    let val = parseTerm();
    while (pos < str.length && (str[pos] === '+' || str[pos] === '-')) {
      const op = str[pos++];
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parsePower();
    while (pos < str.length && (str[pos] === '*' || str[pos] === '/' || str[pos] === '%')) {
      const op = str[pos++];
      const right = parsePower();
      if (op === '*') val *= right;
      else if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        val /= right;
      } else {
        val %= right;
      }
    }
    return val;
  };

  const parsePower = (): number => {
    const base = parseUnary();
    if (pos < str.length && str[pos] === '^') {
      pos++;
      return Math.pow(base, parsePower());
    }
    return base;
  };

  const parseUnary = (): number => {
    if (str[pos] === '-') {
      pos++;
      return -parseUnary();
    }
    if (str[pos] === '+') {
      pos++;
      return parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    if (str[pos] === '(') {
      pos++;
      const v = parseExpression();
      if (str[pos] !== ')') throw new Error('Missing )');
      pos++;
      return v;
    }

    // Functions
    const funcMatch = str.slice(pos).match(/^(sin|cos|tan|sqrt|log|ln|abs)\(/);
    if (funcMatch) {
      const fn = funcMatch[1];
      pos += fn.length + 1;
      const arg = parseExpression();
      if (str[pos] !== ')') throw new Error('Missing )');
      pos++;
      const angle = degMode ? (arg * Math.PI) / 180 : arg;
      if (fn === 'sin') return Math.sin(angle);
      if (fn === 'cos') return Math.cos(angle);
      if (fn === 'tan') return Math.tan(angle);
      if (fn === 'sqrt') return Math.sqrt(arg);
      if (fn === 'log') return Math.log10(arg);
      if (fn === 'ln') return Math.log(arg);
      if (fn === 'abs') return Math.abs(arg);
    }

    const numMatch = str.slice(pos).match(/^(\d+(\.\d*)?|\.\d+)/);
    if (numMatch) {
      pos += numMatch[0].length;
      return parseFloat(numMatch[0]);
    }
    throw new Error('Syntax error');
  };

  const result = parseExpression();
  if (pos < str.length || !isFinite(result)) throw new Error('Invalid expression');
  return Math.round(result * 1e10) / 1e10;
}

export const CalculatorTools: React.FC<CalculatorToolsProps> = ({ toolId, lang, onAction }) => {
  // Basic & Scientific Calculator state
  const [expr, setExpr] = useState('0');
  const [tape, setTape] = useState<string[]>([]);
  const [degMode, setDegMode] = useState(true);
  const [calcErr, setCalcErr] = useState<string | null>(null);

  // Percentage state
  const [pctMode, setPctMode] = useState<'of' | 'isWhat' | 'change'>('of');
  const [pctA, setPctA] = useState('20');
  const [pctB, setPctB] = useState('150');

  // Discount state
  const [discPrice, setDiscPrice] = useState('120');
  const [discRate, setDiscRate] = useState('25');
  const [discTax, setDiscTax] = useState('0');

  // Tip state
  const [tipBill, setTipBill] = useState('80');
  const [tipRate, setTipRate] = useState('15');
  const [tipPeople, setTipPeople] = useState('2');

  // BMI state
  const [bmiSystem, setBmiSystem] = useState<'metric' | 'imperial'>('metric');
  const [weightKg, setWeightKg] = useState('70');
  const [heightCm, setHeightCm] = useState('172');
  const [weightLb, setWeightLb] = useState('154');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('8');

  const appendToken = (tok: string) => {
    setCalcErr(null);
    setExpr((prev) => (prev === '0' && !['.', '+', '−', '×', '÷', '^', ')'].includes(tok) ? tok : prev + tok));
  };

  const evaluateExpr = () => {
    try {
      const res = safeEvaluateMath(expr, degMode);
      setTape((prev) => [`${expr} = ${res}`, ...prev].slice(0, 8));
      setExpr(String(res));
      setCalcErr(null);
      onAction(`${expr} = ${res}`);
    } catch {
      setCalcErr(lang === 'es' ? 'Expresión inválida' : 'Invalid expression');
    }
  };

  const appendRef = useRef(appendToken);
  appendRef.current = appendToken;
  const evaluateRef = useRef(evaluateExpr);
  evaluateRef.current = evaluateExpr;

  useEffect(() => {
    if (toolId !== 'calc-basic' && toolId !== 'calc-scientific') return;
    const isSci = toolId === 'calc-scientific';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement?.tagName;
      if (active === 'INPUT' || active === 'TEXTAREA' || active === 'SELECT') return;

      const k = e.key;
      if (/^[0-9.()]$/.test(k) || k === '+') {
        e.preventDefault();
        appendRef.current(k);
      } else if (k === '-') {
        e.preventDefault();
        appendRef.current('−');
      } else if (k === '*') {
        e.preventDefault();
        appendRef.current('×');
      } else if (k === '/') {
        e.preventDefault();
        appendRef.current('÷');
      } else if (isSci && (k === '%' || k === '^')) {
        e.preventDefault();
        appendRef.current(k);
      } else if (k === 'Enter' || k === '=') {
        e.preventDefault();
        evaluateRef.current();
      } else if (k === 'Backspace') {
        e.preventDefault();
        setCalcErr(null);
        setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      } else if (k === 'Escape') {
        e.preventDefault();
        setExpr('0');
        setCalcErr(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toolId]);

  if (toolId === 'calc-basic' || toolId === 'calc-scientific') {
    const isSci = toolId === 'calc-scientific';
    const basicButtons = [
      'C', '(', ')', '÷',
      '7', '8', '9', '×',
      '4', '5', '6', '−',
      '1', '2', '3', '+',
      '0', '.', 'DEL', '=',
    ];

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4">
          {isSci && (
            <div className="flex items-center justify-between mb-2">
              <div className="flex gap-1 p-1 rounded-lg bg-[#F8F9FC] dark:bg-[#272731]">
                <button
                  type="button"
                  onClick={() => setDegMode(true)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    degMode ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  DEG
                </button>
                <button
                  type="button"
                  onClick={() => setDegMode(false)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    !degMode ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm' : 'text-[#626477] dark:text-[#C4C4D0]'
                  }`}
                >
                  RAD
                </button>
              </div>
              {calcErr && <span className="text-xs text-[#D64A2E] dark:text-[#FF8066] font-medium">{calcErr}</span>}
            </div>
          )}

          {!isSci && calcErr && <p className="text-xs text-[#D64A2E] dark:text-[#FF8066] text-right mb-1">{calcErr}</p>}

          <div className="text-right font-mono text-3xl sm:text-4xl font-semibold text-[#242336] dark:text-white break-all tabular-nums py-3 min-h-[64px]">
            {expr}
          </div>

          {isSci && (
            <div className="grid grid-cols-5 gap-1.5 mb-2">
              {[
                { label: 'sin', val: 'sin(' },
                { label: 'cos', val: 'cos(' },
                { label: 'tan', val: 'tan(' },
                { label: '√', val: 'sqrt(' },
                { label: 'xʸ', val: '^' },
                { label: 'log', val: 'log(' },
                { label: 'ln', val: 'ln(' },
                { label: 'π', val: 'π' },
                { label: 'e', val: 'e' },
                { label: '%', val: '%' },
              ].map((fn) => (
                <button
                  key={fn.label}
                  type="button"
                  onClick={() => appendToken(fn.val)}
                  className="min-h-[42px] rounded-xl bg-[#F8F9FC] dark:bg-[#272731] hover:bg-[#E5E7F0]/60 dark:hover:bg-[#2D2D38] text-xs font-mono font-semibold text-[#242336] dark:text-white"
                >
                  {fn.label}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-4 gap-2">
            {basicButtons.map((btn) => {
              const isOp = ['÷', '×', '−', '+'].includes(btn);
              const isEq = btn === '=';
              return (
                <button
                  key={btn}
                  type="button"
                  onClick={() => {
                    if (btn === 'C') {
                      setExpr('0');
                      setCalcErr(null);
                    } else if (btn === 'DEL') {
                      setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
                    } else if (btn === '=') {
                      evaluateExpr();
                    } else {
                      appendToken(btn);
                    }
                  }}
                  className={`min-h-[52px] rounded-xl font-semibold text-lg tabular-nums transition-transform active:scale-95 flex items-center justify-center ${
                    isEq
                      ? 'bg-[#7652D6] hover:bg-[#6542C4] text-white'
                      : isOp
                      ? 'bg-[#7652D6]/12 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                      : btn === 'C'
                      ? 'bg-[#FF8066]/14 dark:bg-[#FF8066]/20 text-[#D64A2E] dark:text-[#FF8066]'
                      : 'bg-[#F8F9FC] dark:bg-[#272731] hover:bg-[#E5E7F0]/60 dark:hover:bg-[#2D2D38] text-[#242336] dark:text-white'
                  }`}
                >
                  {btn === 'DEL' ? <Delete className="w-5 h-5" /> : btn}
                </button>
              );
            })}
          </div>
        </div>

        {tape.length > 0 && (
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0]">
                {lang === 'es' ? 'Cinta de operaciones' : 'Calculation tape'}
              </span>
              <button
                type="button"
                onClick={() => setTape([])}
                className="text-xs text-[#D64A2E] dark:text-[#FF8066] hover:underline"
              >
                {lang === 'es' ? 'Limpiar' : 'Clear'}
              </button>
            </div>
            <div className="space-y-1 font-mono text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums">
              {tape.map((item, idx) => (
                <div key={idx}>{item}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'calc-percent') {
    const a = parseFloat(pctA) || 0;
    const b = parseFloat(pctB) || 0;
    let resText = '0';
    if (pctMode === 'of') resText = ((a / 100) * b).toFixed(2);
    else if (pctMode === 'isWhat') resText = b === 0 ? '—' : `${((a / b) * 100).toFixed(2)}%`;
    else resText = a === 0 ? '—' : `${(((b - a) / a) * 100).toFixed(2)}%`;

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
          {[
            { id: 'of', label: lang === 'es' ? 'X% de Y' : 'X% of Y' },
            { id: 'isWhat', label: lang === 'es' ? 'X es qué % de Y' : 'X is % of Y' },
            { id: 'change', label: lang === 'es' ? 'Variación %' : '% Change' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPctMode(m.id as 'of' | 'isWhat' | 'change')}
              className={`min-h-[40px] rounded-lg text-xs font-medium px-2 ${
                pctMode === m.id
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
              {pctMode === 'of' ? 'X (%)' : pctMode === 'change' ? (lang === 'es' ? 'Inicial (X)' : 'From (X)') : 'X'}
            </label>
            <input
              type="number"
              value={pctA}
              onChange={(e) => setPctA(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-base font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {pctMode === 'change' ? (lang === 'es' ? 'Final (Y)' : 'To (Y)') : 'Y'}
            </label>
            <input
              type="number"
              value={pctB}
              onChange={(e) => setPctB(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-base font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 p-4 flex items-center justify-between">
          <span className="text-xs font-medium text-[#7652D6] dark:text-[#A78BFA]">
            {lang === 'es' ? 'Resultado' : 'Result'}
          </span>
          <span className="text-2xl font-bold font-mono text-[#7652D6] dark:text-[#A78BFA] tabular-nums">
            {resText}
          </span>
        </div>
      </div>
    );
  }

  if (toolId === 'calc-discount') {
    const p = Math.max(0, parseFloat(discPrice) || 0);
    const d = Math.max(0, Math.min(100, parseFloat(discRate) || 0));
    const tx = Math.max(0, parseFloat(discTax) || 0);
    const saved = p * (d / 100);
    const afterDisc = p - saved;
    const taxAmt = afterDisc * (tx / 100);
    const finalPrice = afterDisc + taxAmt;

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Precio original' : 'Original price'}
            </label>
            <input
              type="number"
              min={0}
              value={discPrice}
              onChange={(e) => setDiscPrice(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Descuento (%)' : 'Discount (%)'}
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={discRate}
              onChange={(e) => setDiscRate(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Impuesto / IVA (%)' : 'Tax / VAT (%)'}
            </label>
            <input
              type="number"
              min={0}
              value={discTax}
              onChange={(e) => setDiscTax(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#626477] dark:text-[#C4C4D0]">{lang === 'es' ? 'Ahorras' : 'You save'}</span>
            <span className="font-mono font-semibold text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums">
              {saved.toFixed(2)}
            </span>
          </div>
          {tx > 0 && (
            <div className="flex justify-between">
              <span className="text-[#626477] dark:text-[#C4C4D0]">{lang === 'es' ? 'Impuesto' : 'Tax'}</span>
              <span className="font-mono tabular-nums">{taxAmt.toFixed(2)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-[#E5E7F0] dark:border-[#2D2D38] flex justify-between items-center">
            <span className="font-semibold text-[#242336] dark:text-white">{lang === 'es' ? 'Precio final' : 'Final price'}</span>
            <span className="text-2xl font-bold font-mono text-[#7652D6] dark:text-[#A78BFA] tabular-nums">
              {finalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'calc-tip') {
    const bill = Math.max(0, parseFloat(tipBill) || 0);
    const rate = Math.max(0, parseFloat(tipRate) || 0);
    const people = Math.max(1, parseInt(tipPeople, 10) || 1);
    const tipAmt = bill * (rate / 100);
    const total = bill + tipAmt;

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Total de la cuenta' : 'Bill amount'}
            </label>
            <input
              type="number"
              min={0}
              value={tipBill}
              onChange={(e) => setTipBill(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Personas' : 'People'}
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={tipPeople}
              onChange={(e) => setTipPeople(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-2">
            {lang === 'es' ? 'Porcentaje de propina' : 'Tip percentage'}
          </span>
          <div className="grid grid-cols-5 gap-2">
            {['10', '15', '18', '20'].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setTipRate(pct)}
                className={`min-h-[42px] rounded-xl text-xs font-semibold border tabular-nums transition-colors ${
                  tipRate === pct
                    ? 'bg-[#7652D6] text-white border-[#7652D6]'
                    : 'border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]'
                }`}
              >
                {pct}%
              </button>
            ))}
            <input
              type="number"
              min={0}
              value={tipRate}
              onChange={(e) => setTipRate(e.target.value)}
              className="min-h-[42px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-2 text-center text-xs font-mono tabular-nums text-[#242336] dark:text-white"
              aria-label="Custom tip %"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] p-3.5">
            <div className="text-xs text-[#626477] dark:text-[#C4C4D0]">{lang === 'es' ? 'Propina total' : 'Total tip'}</div>
            <div className="text-xl font-bold font-mono text-[#242336] dark:text-white tabular-nums mt-1">{tipAmt.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-[#43C6B7]/12 dark:bg-[#43C6B7]/15 p-3.5">
            <div className="text-xs text-[#0F8C7E] dark:text-[#5EEAD4]">
              {lang === 'es' ? 'Por persona' : 'Per person'}
            </div>
            <div className="text-xl font-bold font-mono text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums mt-1">
              {(total / people).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // BMI (IMC) Calculator
  let bmi = 0;
  if (bmiSystem === 'metric') {
    const kg = parseFloat(weightKg) || 0;
    const m = (parseFloat(heightCm) || 0) / 100;
    if (m > 0) bmi = kg / (m * m);
  } else {
    const lb = parseFloat(weightLb) || 0;
    const inches = (parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0);
    if (inches > 0) bmi = (lb / (inches * inches)) * 703;
  }

  const bmiCategory =
    bmi === 0
      ? '—'
      : bmi < 18.5
      ? lang === 'es'
        ? 'Bajo peso (referencia OMS)'
        : 'Underweight (WHO ref.)'
      : bmi < 25
      ? lang === 'es'
        ? 'Peso normal (referencia OMS)'
        : 'Normal range (WHO ref.)'
      : bmi < 30
      ? lang === 'es'
        ? 'Sobrepeso (referencia OMS)'
        : 'Overweight (WHO ref.)'
      : lang === 'es'
      ? 'Obesidad (referencia OMS)'
      : 'Obesity range (WHO ref.)';

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
          <button
            type="button"
            onClick={() => setBmiSystem('metric')}
            className={`flex-1 min-h-[40px] rounded-lg text-xs font-medium ${
              bmiSystem === 'metric'
                ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                : 'text-[#626477] dark:text-[#C4C4D0]'
            }`}
          >
            {lang === 'es' ? 'Métrico (kg / cm)' : 'Metric (kg / cm)'}
          </button>
          <button
            type="button"
            onClick={() => setBmiSystem('imperial')}
            className={`flex-1 min-h-[40px] rounded-lg text-xs font-medium ${
              bmiSystem === 'imperial'
                ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                : 'text-[#626477] dark:text-[#C4C4D0]'
            }`}
          >
            {lang === 'es' ? 'Imperial (lb / ft)' : 'Imperial (lb / ft)'}
          </button>
        </div>

        {bmiSystem === 'metric' ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                {lang === 'es' ? 'Peso (kg)' : 'Weight (kg)'}
              </label>
              <input
                type="number"
                min={1}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                {lang === 'es' ? 'Estatura (cm)' : 'Height (cm)'}
              </label>
              <input
                type="number"
                min={1}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">lb</label>
              <input
                type="number"
                min={1}
                value={weightLb}
                onChange={(e) => setWeightLb(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">ft</label>
              <input
                type="number"
                min={1}
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">in</label>
              <input
                type="number"
                min={0}
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 font-mono tabular-nums text-[#242336] dark:text-white"
              />
            </div>
          </div>
        )}

        <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-[#626477] dark:text-[#C4C4D0]">IMC / BMI</div>
            <div className="text-sm font-semibold text-[#242336] dark:text-white mt-0.5">
              {bmiCategory}
            </div>
          </div>
          <div className="text-3xl font-bold font-mono text-[#7652D6] dark:text-[#A78BFA] tabular-nums">
            {bmi > 0 ? bmi.toFixed(1) : '—'}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 flex items-start gap-3 text-xs text-[#626477] dark:text-[#C4C4D0]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#43C6B7]" />
        <p className="leading-relaxed">
          {lang === 'es'
            ? 'Aviso informativo: Esta calculadora de IMC es una referencia matemática orientativa y no constituye un diagnóstico médico. Consulta a un profesional de la salud para una valoración individual.'
            : 'Informational notice: This BMI calculator provides a mathematical reference only and is not a medical diagnosis. Consult a qualified healthcare professional for personal guidance.'}
        </p>
      </div>
    </div>
  );
};
