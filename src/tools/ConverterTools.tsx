import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';
import type { Language, ToolId } from '../types';

interface ConverterToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

interface UnitDef {
  id: string;
  label: string;
  factor: number; // relative to base unit
}

const LENGTH_UNITS: UnitDef[] = [
  { id: 'mm', label: 'Millimeters (mm)', factor: 0.001 },
  { id: 'cm', label: 'Centimeters (cm)', factor: 0.01 },
  { id: 'm', label: 'Meters (m)', factor: 1 },
  { id: 'km', label: 'Kilometers (km)', factor: 1000 },
  { id: 'in', label: 'Inches (in)', factor: 0.0254 },
  { id: 'ft', label: 'Feet (ft)', factor: 0.3048 },
  { id: 'yd', label: 'Yards (yd)', factor: 0.9144 },
  { id: 'mi', label: 'Miles (mi)', factor: 1609.344 },
];

const WEIGHT_UNITS: UnitDef[] = [
  { id: 'mg', label: 'Milligrams (mg)', factor: 0.000001 },
  { id: 'g', label: 'Grams (g)', factor: 0.001 },
  { id: 'kg', label: 'Kilograms (kg)', factor: 1 },
  { id: 't', label: 'Metric Tons (t)', factor: 1000 },
  { id: 'oz', label: 'Ounces (oz)', factor: 0.0283495231 },
  { id: 'lb', label: 'Pounds (lb)', factor: 0.45359237 },
];

const STORAGE_UNITS: UnitDef[] = [
  { id: 'B', label: 'Bytes (B)', factor: 1 },
  { id: 'KB', label: 'Kilobytes (KB)', factor: 1e3 },
  { id: 'MB', label: 'Megabytes (MB)', factor: 1e6 },
  { id: 'GB', label: 'Gigabytes (GB)', factor: 1e9 },
  { id: 'TB', label: 'Terabytes (TB)', factor: 1e12 },
  { id: 'KiB', label: 'Kibibytes (KiB)', factor: 1024 },
  { id: 'MiB', label: 'Mebibytes (MiB)', factor: 1024 ** 2 },
  { id: 'GiB', label: 'Gibibytes (GiB)', factor: 1024 ** 3 },
];

const GENERAL_UNIT_GROUPS: Record<string, { label: { es: string; en: string }; units: UnitDef[] }> = {
  speed: {
    label: { es: 'Velocidad', en: 'Speed' },
    units: [
      { id: 'mps', label: 'm/s', factor: 1 },
      { id: 'kmh', label: 'km/h', factor: 1 / 3.6 },
      { id: 'mph', label: 'mph', factor: 0.44704 },
      { id: 'kn', label: 'Knots (kt)', factor: 0.514444 },
    ],
  },
  volume: {
    label: { es: 'Volumen', en: 'Volume' },
    units: [
      { id: 'ml', label: 'Milliliters (mL)', factor: 0.001 },
      { id: 'l', label: 'Liters (L)', factor: 1 },
      { id: 'm3', label: 'Cubic Meters (m³)', factor: 1000 },
      { id: 'gal', label: 'US Gallons (gal)', factor: 3.78541178 },
      { id: 'cup', label: 'US Cups', factor: 0.236588236 },
    ],
  },
  area: {
    label: { es: 'Área', en: 'Area' },
    units: [
      { id: 'm2', label: 'm²', factor: 1 },
      { id: 'km2', label: 'km²', factor: 1e6 },
      { id: 'ha', label: 'Hectares (ha)', factor: 10000 },
      { id: 'ft2', label: 'ft²', factor: 0.09290304 },
      { id: 'acre', label: 'Acres', factor: 4046.85642 },
    ],
  },
  energy: {
    label: { es: 'Energía', en: 'Energy' },
    units: [
      { id: 'j', label: 'Joules (J)', factor: 1 },
      { id: 'kj', label: 'Kilojoules (kJ)', factor: 1000 },
      { id: 'cal', label: 'Calories (kcal)', factor: 4184 },
      { id: 'kwh', label: 'kWh', factor: 3.6e6 },
    ],
  },
};

const CURRENCY_CACHE_KEY = 'everytool_fx_cache';
const FX_CACHE_TTL_MS = 12 * 60 * 60 * 1000;
const POPULAR_CURRENCIES = ['USD', 'EUR', 'MXN', 'COP', 'ARS', 'CLP', 'PEN', 'GBP', 'JPY', 'CAD', 'BRL', 'CHF'];

interface FxCachePayload {
  date: string;
  rates: Record<string, number>;
  fetchedAt: number;
}

function readFxCache(): { payload: FxCachePayload | null; isFresh: boolean } {
  try {
    const raw = localStorage.getItem(CURRENCY_CACHE_KEY);
    if (!raw) return { payload: null, isFresh: false };
    const parsed = JSON.parse(raw) as Partial<FxCachePayload>;
    if (
      typeof parsed.date === 'string' &&
      parsed.rates &&
      typeof parsed.rates === 'object'
    ) {
      const fetchedAt = typeof parsed.fetchedAt === 'number' ? parsed.fetchedAt : 0;
      const isFresh = fetchedAt > 0 && Date.now() - fetchedAt < FX_CACHE_TTL_MS;
      if (!isFresh) {
        localStorage.removeItem(CURRENCY_CACHE_KEY);
      }
      return {
        payload: { date: parsed.date, rates: parsed.rates, fetchedAt },
        isFresh,
      };
    }
  } catch {
    // Ignore invalid storage JSON
  }
  return { payload: null, isFresh: false };
}

export const ConverterTools: React.FC<ConverterToolsProps> = ({ toolId, lang, onAction }) => {
  // General / Length / Weight / Storage state
  const [groupKey, setGroupKey] = useState<'speed' | 'volume' | 'area' | 'energy'>('speed');
  const [amount, setAmount] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('ft');

  // Temperature state
  const [celsius, setCelsius] = useState('25');
  const [fahrenheit, setFahrenheit] = useState('77');
  const [kelvin, setKelvin] = useState('298.15');

  // Currency state
  const [fxAmount, setFxAmount] = useState('100');
  const [fxFrom, setFxFrom] = useState('USD');
  const [fxTo, setFxTo] = useState('EUR');
  const [fxRates, setFxRates] = useState<Record<string, number>>(() => {
    const { payload } = readFxCache();
    return payload?.rates || { USD: 1, EUR: 0.92 };
  });
  const [fxDate, setFxDate] = useState<string>(() => {
    const { payload } = readFxCache();
    return payload?.date || '';
  });
  const [fxLoading, setFxLoading] = useState(false);
  const [fxError, setFxError] = useState<string | null>(null);

  // Sync default unit IDs when switching toolId
  useEffect(() => {
    if (toolId === 'conv-length') {
      setFromUnit('m');
      setToUnit('ft');
    } else if (toolId === 'conv-weight') {
      setFromUnit('kg');
      setToUnit('lb');
    } else if (toolId === 'conv-storage') {
      setFromUnit('GB');
      setToUnit('MB');
    } else if (toolId === 'conv-units') {
      const first = GENERAL_UNIT_GROUPS[groupKey].units;
      setFromUnit(first[0].id);
      setToUnit(first[1].id);
    }
  }, [toolId, groupKey]);

  const fetchRates = async () => {
    setFxLoading(true);
    setFxError(null);
    try {
      const res = await fetch('https://api.frankfurter.app/latest?from=EUR');
      if (!res.ok) throw new Error('API error');
      const data = (await res.json()) as { date: string; rates: Record<string, number> };
      const allRates: Record<string, number> = { EUR: 1, ...data.rates };
      const payload: FxCachePayload = {
        date: data.date,
        rates: allRates,
        fetchedAt: Date.now(),
      };
      setFxRates(allRates);
      setFxDate(data.date);
      try {
        localStorage.setItem(CURRENCY_CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore quota errors
      }
    } catch {
      setFxError(
        lang === 'es'
          ? 'No se pudieron actualizar las tasas ahora. Usando última referencia disponible.'
          : 'Could not refresh live rates right now. Using available reference.'
      );
    } finally {
      setFxLoading(false);
    }
  };

  useEffect(() => {
    if (toolId === 'conv-currency') {
      const { payload, isFresh } = readFxCache();
      if (isFresh && payload) {
        setFxRates(payload.rates);
        setFxDate(payload.date);
      } else {
        fetchRates();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId]);

  if (toolId === 'conv-temp') {
    const updateFromC = (val: string) => {
      setCelsius(val);
      const n = parseFloat(val);
      if (!isNaN(n)) {
        setFahrenheit(((n * 9) / 5 + 32).toFixed(2));
        setKelvin((n + 273.15).toFixed(2));
      }
    };
    const updateFromF = (val: string) => {
      setFahrenheit(val);
      const n = parseFloat(val);
      if (!isNaN(n)) {
        const c = ((n - 32) * 5) / 9;
        setCelsius(c.toFixed(2));
        setKelvin((c + 273.15).toFixed(2));
      }
    };
    const updateFromK = (val: string) => {
      setKelvin(val);
      const n = parseFloat(val);
      if (!isNaN(n)) {
        const c = n - 273.15;
        setCelsius(c.toFixed(2));
        setFahrenheit(((c * 9) / 5 + 32).toFixed(2));
      }
    };

    return (
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
        {[
          { label: 'Celsius (°C)', val: celsius, onChange: updateFromC },
          { label: 'Fahrenheit (°F)', val: fahrenheit, onChange: updateFromF },
          { label: 'Kelvin (K)', val: kelvin, onChange: updateFromK },
        ].map((item) => (
          <div key={item.label}>
            <label className="block text-xs font-medium text-[#626477] dark:text-[#C4C4D0] mb-1">
              {item.label}
            </label>
            <input
              type="number"
              value={item.val}
              onChange={(e) => item.onChange(e.target.value)}
              className="w-full min-h-[48px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3.5 text-lg font-mono tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />
          </div>
        ))}
      </div>
    );
  }

  if (toolId === 'conv-currency') {
    const currencyCodes = Array.from(new Set([...POPULAR_CURRENCIES, ...Object.keys(fxRates)])).filter(
      (c) => fxRates[c] !== undefined
    );
    const numAmt = parseFloat(fxAmount) || 0;
    const rateFrom = fxRates[fxFrom] || 1;
    const rateTo = fxRates[fxTo] || 1;
    const converted = (numAmt / rateFrom) * rateTo;

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#626477] dark:text-[#C4C4D0]">
            <span>
              {lang === 'es' ? 'Fuente: Banco Central Europeo (Frankfurter)' : 'Source: European Central Bank'}
              {fxDate ? ` · ${fxDate}` : ''}
            </span>
            <button
              type="button"
              onClick={fetchRates}
              disabled={fxLoading}
              className="inline-flex items-center gap-1 text-[#7652D6] dark:text-[#A78BFA] font-medium min-h-[36px]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${fxLoading ? 'animate-spin' : ''}`} />
              <span>{lang === 'es' ? 'Actualizar' : 'Refresh'}</span>
            </button>
          </div>

          {fxError && (
            <p className="text-xs text-[#D64A2E] dark:text-[#FF8066]">{fxError}</p>
          )}

          <div>
            <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
              {lang === 'es' ? 'Cantidad' : 'Amount'}
            </label>
            <input
              type="number"
              min={0}
              value={fxAmount}
              onChange={(e) => setFxAmount(e.target.value)}
              className="w-full min-h-[48px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3.5 text-xl font-mono tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
            />
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                {lang === 'es' ? 'De' : 'From'}
              </label>
              <select
                value={fxFrom}
                onChange={(e) => setFxFrom(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm font-semibold text-[#242336] dark:text-white"
              >
                {currencyCodes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setFxFrom(fxTo);
                setFxTo(fxFrom);
                onAction(`${fxTo} ↔ ${fxFrom}`);
              }}
              className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] flex items-center justify-center hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
              aria-label="Swap currencies"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            <div>
              <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
                {lang === 'es' ? 'A' : 'To'}
              </label>
              <select
                value={fxTo}
                onChange={(e) => setFxTo(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm font-semibold text-[#242336] dark:text-white"
              >
                {currencyCodes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-[#43C6B7]/12 dark:bg-[#5EEAD4]/15 p-4">
            <div className="text-xs text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums">
              {numAmt} {fxFrom} =
            </div>
            <div className="text-3xl font-bold font-mono text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums mt-1">
              {converted.toFixed(2)} {fxTo}
            </div>
            <div className="text-xs text-[#626477] dark:text-[#C4C4D0] tabular-nums mt-1">
              1 {fxFrom} = {(rateTo / rateFrom).toFixed(4)} {fxTo}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard factor-based unit converters
  const unitsList =
    toolId === 'conv-length'
      ? LENGTH_UNITS
      : toolId === 'conv-weight'
      ? WEIGHT_UNITS
      : toolId === 'conv-storage'
      ? STORAGE_UNITS
      : GENERAL_UNIT_GROUPS[groupKey].units;

  const fromDef = unitsList.find((u) => u.id === fromUnit) || unitsList[0];
  const toDef = unitsList.find((u) => u.id === toUnit) || unitsList[1] || unitsList[0];
  const valNum = parseFloat(amount) || 0;
  const convertedVal = (valNum * fromDef.factor) / toDef.factor;

  return (
    <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 space-y-4">
      {toolId === 'conv-units' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
          {Object.entries(GENERAL_UNIT_GROUPS).map(([key, grp]) => (
            <button
              key={key}
              type="button"
              onClick={() => setGroupKey(key as 'speed' | 'volume' | 'area' | 'energy')}
              className={`min-h-[38px] rounded-lg text-xs font-medium ${
                groupKey === key
                  ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                  : 'text-[#626477] dark:text-[#C4C4D0]'
              }`}
            >
              {grp.label[lang]}
            </button>
          ))}
        </div>
      )}

      <div>
        <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
          {lang === 'es' ? 'Valor' : 'Value'}
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3.5 text-xl font-mono tabular-nums text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
        />
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <div>
          <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
            {lang === 'es' ? 'De' : 'From'}
          </label>
          <select
            value={fromDef.id}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm text-[#242336] dark:text-white"
          >
            {unitsList.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => {
            setFromUnit(toDef.id);
            setToUnit(fromDef.id);
          }}
          className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] flex items-center justify-center hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
          aria-label="Swap units"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        <div>
          <label className="block text-xs text-[#626477] dark:text-[#C4C4D0] mb-1">
            {lang === 'es' ? 'A' : 'To'}
          </label>
          <select
            value={toDef.id}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] px-3 text-sm text-[#242336] dark:text-white"
          >
            {unitsList.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-xl bg-[#43C6B7]/12 dark:bg-[#5EEAD4]/15 p-4">
        <div className="text-xs text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums">
          {valNum} {fromDef.id} =
        </div>
        <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F8C7E] dark:text-[#5EEAD4] tabular-nums mt-1 break-all">
          {Number(convertedVal.toPrecision(8))} {toDef.id}
        </div>
      </div>
    </div>
  );
};
