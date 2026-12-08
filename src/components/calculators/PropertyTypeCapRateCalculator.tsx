'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { Calculator, Info, ArrowRight, RotateCcw } from 'lucide-react';
import { PropertyCapRateSlug } from '@/content/propertyCapRates';
import {
  MULTIFAMILY_DEFAULTS,
  INDUSTRIAL_DEFAULTS,
  NNN_DEFAULTS,
  SELF_STORAGE_DEFAULTS,
  calculateMultifamilyCapRate,
  calculateIndustrialCapRate,
  calculateNnnCapRate,
  calculateSelfStorageCapRate,
} from '@/lib/propertyCapRateCalculations';
import { formatCurrency, formatPercent, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { CapRateVisualGauge } from './visuals/CapRateVisualGauge';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  slug: PropertyCapRateSlug;
  locale: string;
}

interface FieldInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  allowDecimals?: boolean;
  commaFormatted?: boolean;
  helpText?: string;
}

function SectorFieldInput({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  allowDecimals = false,
  commaFormatted = false,
  helpText,
}: FieldInputProps) {
  const displayValue = commaFormatted
    ? formatNumberWithCommas(value)
    : Number.isFinite(value)
    ? String(value)
    : '0';

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs sm:text-sm font-semibold text-slate-800">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-slate-400 font-semibold text-sm pointer-events-none select-none">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={id}
          type={commaFormatted ? 'text' : 'number'}
          inputMode="decimal"
          step={commaFormatted ? undefined : step}
          min={0}
          value={displayValue}
          onChange={(e) => {
            if (commaFormatted) {
              onChange(parseNumberInput(e.target.value));
            } else {
              const raw = e.target.value;
              const num = allowDecimals ? parseFloat(raw) : parseInt(raw, 10);
              onChange(Number.isFinite(num) ? Math.max(0, num) : 0);
            }
          }}
          className={`w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-900 shadow-2xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all ${
            prefix ? 'pl-8' : 'pl-3.5'
          } ${suffix ? 'pr-16' : 'pr-3.5'}`}
        />
        {suffix && (
          <span className="absolute right-3 text-slate-500 font-medium text-xs pointer-events-none select-none">
            {suffix}
          </span>
        )}
      </div>
      {helpText && <p className="text-[11px] text-slate-500 leading-snug">{helpText}</p>}
    </div>
  );
}

export function PropertyTypeCapRateCalculator({ slug, locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  // Sector 1: Multifamily state
  const [mfUnits, setMfUnits] = useState(MULTIFAMILY_DEFAULTS.unitCount);
  const [mfRent, setMfRent] = useState(MULTIFAMILY_DEFAULTS.avgMonthlyRent);
  const [mfVacancy, setMfVacancy] = useState(MULTIFAMILY_DEFAULTS.vacancyRate);
  const [mfOpexRatio, setMfOpexRatio] = useState(MULTIFAMILY_DEFAULTS.opexRatio);
  const [mfPrice, setMfPrice] = useState(MULTIFAMILY_DEFAULTS.purchasePrice);

  // Sector 2: Industrial state
  const [indSf, setIndSf] = useState(INDUSTRIAL_DEFAULTS.rentableSf);
  const [indRentSf, setIndRentSf] = useState(INDUSTRIAL_DEFAULTS.baseNnnRentPerSf);
  const [indVacancy, setIndVacancy] = useState(INDUSTRIAL_DEFAULTS.vacancyRate);
  const [indReserveSf, setIndReserveSf] = useState(INDUSTRIAL_DEFAULTS.structuralReservePerSf);
  const [indPrice, setIndPrice] = useState(INDUSTRIAL_DEFAULTS.purchasePrice);

  // Sector 3: NNN Lease state
  const [nnnRent, setNnnRent] = useState(NNN_DEFAULTS.year1BaseRent);
  const [nnnTerm, setNnnTerm] = useState(NNN_DEFAULTS.remainingLeaseTerm);
  const [nnnEscalation, setNnnEscalation] = useState(NNN_DEFAULTS.annualEscalation);
  const [nnnTreasury, setNnnTreasury] = useState(NNN_DEFAULTS.treasury10Y);
  const [nnnPrice, setNnnPrice] = useState(NNN_DEFAULTS.purchasePrice);

  // Sector 4: Self-Storage state
  const [ssNrsf, setSsNrsf] = useState(SELF_STORAGE_DEFAULTS.nrsf);
  const [ssOcc, setSsOcc] = useState(SELF_STORAGE_DEFAULTS.economicOccupancy);
  const [ssRateSf, setSsRateSf] = useState(SELF_STORAGE_DEFAULTS.avgMonthlyRatePerSf);
  const [ssAncillary, setSsAncillary] = useState(SELF_STORAGE_DEFAULTS.ancillaryIncomePct);
  const [ssOpexRatio, setSsOpexRatio] = useState(SELF_STORAGE_DEFAULTS.opexRatio);
  const [ssPrice, setSsPrice] = useState(SELF_STORAGE_DEFAULTS.purchasePrice);

  // Restore inputs from URL hash
  useEffect(() => {
    const applyHash = () => {
      if (typeof window === 'undefined') return;
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      const params = new URLSearchParams(hash);
      const readNum = (key: string, setter: (v: number) => void) => {
        const raw = params.get(key);
        if (raw !== null && raw !== '' && !isNaN(Number(raw))) setter(Number(raw));
      };

      if (slug === 'multifamily-cap-rate') {
        readNum('units', setMfUnits);
        readNum('rent', setMfRent);
        readNum('vac', setMfVacancy);
        readNum('opex', setMfOpexRatio);
        readNum('p', setMfPrice);
      } else if (slug === 'industrial-cap-rate') {
        readNum('sf', setIndSf);
        readNum('rentsf', setIndRentSf);
        readNum('vac', setIndVacancy);
        readNum('res', setIndReserveSf);
        readNum('p', setIndPrice);
      } else if (slug === 'nnn-lease-cap-rate') {
        readNum('rent', setNnnRent);
        readNum('term', setNnnTerm);
        readNum('esc', setNnnEscalation);
        readNum('t10', setNnnTreasury);
        readNum('p', setNnnPrice);
      } else if (slug === 'self-storage-cap-rate') {
        readNum('nrsf', setSsNrsf);
        readNum('occ', setSsOcc);
        readNum('rate', setSsRateSf);
        readNum('anc', setSsAncillary);
        readNum('opex', setSsOpexRatio);
        readNum('p', setSsPrice);
      }
    };

    const timer = setTimeout(applyHash, 0);
    window.addEventListener('hashchange', applyHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', applyHash);
    };
  }, [slug]);

  const mfRes = useMemo(
    () =>
      calculateMultifamilyCapRate({
        unitCount: mfUnits,
        avgMonthlyRent: mfRent,
        vacancyRate: mfVacancy,
        opexRatio: mfOpexRatio,
        purchasePrice: mfPrice,
      }),
    [mfUnits, mfRent, mfVacancy, mfOpexRatio, mfPrice]
  );

  const indRes = useMemo(
    () =>
      calculateIndustrialCapRate({
        rentableSf: indSf,
        baseNnnRentPerSf: indRentSf,
        vacancyRate: indVacancy,
        structuralReservePerSf: indReserveSf,
        purchasePrice: indPrice,
      }),
    [indSf, indRentSf, indVacancy, indReserveSf, indPrice]
  );

  const nnnRes = useMemo(
    () =>
      calculateNnnCapRate({
        year1BaseRent: nnnRent,
        remainingLeaseTerm: nnnTerm,
        annualEscalation: nnnEscalation,
        treasury10Y: nnnTreasury,
        purchasePrice: nnnPrice,
      }),
    [nnnRent, nnnTerm, nnnEscalation, nnnTreasury, nnnPrice]
  );

  const ssRes = useMemo(
    () =>
      calculateSelfStorageCapRate({
        nrsf: ssNrsf,
        economicOccupancy: ssOcc,
        avgMonthlyRatePerSf: ssRateSf,
        ancillaryIncomePct: ssAncillary,
        opexRatio: ssOpexRatio,
        purchasePrice: ssPrice,
      }),
    [ssNrsf, ssOcc, ssRateSf, ssAncillary, ssOpexRatio, ssPrice]
  );

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (slug === 'multifamily-cap-rate') {
      params.set('units', String(mfUnits));
      params.set('rent', String(mfRent));
      params.set('vac', String(mfVacancy));
      params.set('opex', String(mfOpexRatio));
      params.set('p', String(mfPrice));
    } else if (slug === 'industrial-cap-rate') {
      params.set('sf', String(indSf));
      params.set('rentsf', String(indRentSf));
      params.set('vac', String(indVacancy));
      params.set('res', String(indReserveSf));
      params.set('p', String(indPrice));
    } else if (slug === 'nnn-lease-cap-rate') {
      params.set('rent', String(nnnRent));
      params.set('term', String(nnnTerm));
      params.set('esc', String(nnnEscalation));
      params.set('t10', String(nnnTreasury));
      params.set('p', String(nnnPrice));
    } else if (slug === 'self-storage-cap-rate') {
      params.set('nrsf', String(ssNrsf));
      params.set('occ', String(ssOcc));
      params.set('rate', String(ssRateSf));
      params.set('anc', String(ssAncillary));
      params.set('opex', String(ssOpexRatio));
      params.set('p', String(ssPrice));
    }
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [
    slug,
    mfUnits, mfRent, mfVacancy, mfOpexRatio, mfPrice,
    indSf, indRentSf, indVacancy, indReserveSf, indPrice,
    nnnRent, nnnTerm, nnnEscalation, nnnTreasury, nnnPrice,
    ssNrsf, ssOcc, ssRateSf, ssAncillary, ssOpexRatio, ssPrice,
  ]);

  useEffect(() => {
    return registerShareUrlBuilder(buildShareUrl);
  }, [buildShareUrl]);

  const handleResetDefaults = () => {
    if (slug === 'multifamily-cap-rate') {
      setMfUnits(MULTIFAMILY_DEFAULTS.unitCount);
      setMfRent(MULTIFAMILY_DEFAULTS.avgMonthlyRent);
      setMfVacancy(MULTIFAMILY_DEFAULTS.vacancyRate);
      setMfOpexRatio(MULTIFAMILY_DEFAULTS.opexRatio);
      setMfPrice(MULTIFAMILY_DEFAULTS.purchasePrice);
    } else if (slug === 'industrial-cap-rate') {
      setIndSf(INDUSTRIAL_DEFAULTS.rentableSf);
      setIndRentSf(INDUSTRIAL_DEFAULTS.baseNnnRentPerSf);
      setIndVacancy(INDUSTRIAL_DEFAULTS.vacancyRate);
      setIndReserveSf(INDUSTRIAL_DEFAULTS.structuralReservePerSf);
      setIndPrice(INDUSTRIAL_DEFAULTS.purchasePrice);
    } else if (slug === 'nnn-lease-cap-rate') {
      setNnnRent(NNN_DEFAULTS.year1BaseRent);
      setNnnTerm(NNN_DEFAULTS.remainingLeaseTerm);
      setNnnEscalation(NNN_DEFAULTS.annualEscalation);
      setNnnTreasury(NNN_DEFAULTS.treasury10Y);
      setNnnPrice(NNN_DEFAULTS.purchasePrice);
    } else if (slug === 'self-storage-cap-rate') {
      setSsNrsf(SELF_STORAGE_DEFAULTS.nrsf);
      setSsOcc(SELF_STORAGE_DEFAULTS.economicOccupancy);
      setSsRateSf(SELF_STORAGE_DEFAULTS.avgMonthlyRatePerSf);
      setSsAncillary(SELF_STORAGE_DEFAULTS.ancillaryIncomePct);
      setSsOpexRatio(SELF_STORAGE_DEFAULTS.opexRatio);
      setSsPrice(SELF_STORAGE_DEFAULTS.purchasePrice);
    }
  };

  const handleShare = () => {
    if (typeof window === 'undefined') return;
    const url = buildShareUrl();
    window.history.replaceState(null, '', url);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
  };

  const handleExportCsv = () => {
    if (slug === 'multifamily-cap-rate') {
      const csv = generateCalculatorCsv(
        'Multifamily Cap Rate Model',
        [
          { metric: 'Unit Count', value: mfUnits, note: 'Input' },
          { metric: 'Average Monthly Rent / Unit', value: formatCurrency(mfRent), note: 'Input' },
          { metric: 'Vacancy & Credit Loss (%)', value: `${mfVacancy}%`, note: 'Input' },
          { metric: 'Operating Expense Ratio (%)', value: `${mfOpexRatio}%`, note: 'Input' },
          { metric: 'Purchase Price', value: formatCurrency(mfPrice), note: 'Input' },
          { metric: 'Effective Gross Income (EGI)', value: formatCurrency(mfRes.egi), note: 'Derived' },
          { metric: 'Annual NOI', value: formatCurrency(mfRes.annualNoi), note: 'Derived' },
          { metric: 'Cap Rate', value: formatPercent(mfRes.goingInCapRate), note: 'Annual NOI / Purchase Price' },
          { metric: 'Price per Unit', value: formatCurrency(mfRes.pricePerUnit), note: 'Derived' },
          { metric: 'Gross Rent Multiplier (GRM)', value: `${mfRes.grm.toFixed(2)}x`, note: 'Purchase Price / Annual GPI' },
        ],
        locale
      );
      downloadCsv(`multifamily-cap-rate-${Date.now()}.csv`, csv);
    } else if (slug === 'industrial-cap-rate') {
      const csv = generateCalculatorCsv(
        'Industrial Cap Rate Model',
        [
          { metric: 'Rentable Building Area (SF)', value: indSf, note: 'Input' },
          { metric: 'Base NNN Rent ($/SF/Yr)', value: `$${indRentSf.toFixed(2)}`, note: 'Input' },
          { metric: 'Vacancy (%)', value: `${indVacancy}%`, note: 'Input' },
          { metric: 'Non-Reimbursable Structural Reserve ($/SF/Yr)', value: `$${indReserveSf.toFixed(2)}`, note: 'Input' },
          { metric: 'Purchase Price', value: formatCurrency(indPrice), note: 'Input' },
          { metric: 'Effective NOI', value: formatCurrency(indRes.effectiveNoi), note: 'Derived' },
          { metric: 'Cap Rate', value: formatPercent(indRes.goingInCapRate), note: 'Effective NOI / Purchase Price' },
          { metric: 'Price per SF', value: `$${indRes.pricePerSf.toFixed(2)}`, note: 'Derived' },
          { metric: 'Annual Unreimbursed Reserve Impact (bps)', value: `-${indRes.reserveImpactBps.toFixed(1)} bps`, note: formatCurrency(indRes.annualUnreimbursedReserve) },
        ],
        locale
      );
      downloadCsv(`industrial-cap-rate-${Date.now()}.csv`, csv);
    } else if (slug === 'nnn-lease-cap-rate') {
      const csv = generateCalculatorCsv(
        'NNN Lease Cap Rate Model',
        [
          { metric: 'Year-1 Annual Base Rent', value: formatCurrency(nnnRent), note: 'Input' },
          { metric: 'Remaining Lease Term (Years)', value: nnnTerm, note: 'Input' },
          { metric: 'Annual Rent Escalation (%)', value: `${nnnEscalation}%`, note: 'Input' },
          { metric: '10-Year US Treasury Benchmark (%)', value: `${nnnTreasury}%`, note: 'Input' },
          { metric: 'Purchase Price', value: formatCurrency(nnnPrice), note: 'Input' },
          { metric: 'Cap Rate', value: formatPercent(nnnRes.goingInCapRate), note: 'Year-1 Rent / Purchase Price' },
          { metric: 'Spread over 10Y Treasury (bps)', value: `${nnnRes.spreadOverTreasuryBps >= 0 ? '+' : ''}${Math.round(nnnRes.spreadOverTreasuryBps)} bps`, note: 'Derived' },
          { metric: 'Year-5 Effective Cap Rate', value: formatPercent(nnnRes.year5EffectiveCapRate), note: formatCurrency(nnnRes.year5Rent) },
          { metric: 'Average Cap Rate over Remaining Term', value: formatPercent(nnnRes.averageCapRateOverTerm), note: `${nnnTerm} Years` },
        ],
        locale
      );
      downloadCsv(`nnn-lease-cap-rate-${Date.now()}.csv`, csv);
    } else {
      const csv = generateCalculatorCsv(
        'Self-Storage Cap Rate Model',
        [
          { metric: 'Net Rentable SF (NRSF)', value: ssNrsf, note: 'Input' },
          { metric: 'Economic Occupancy (%)', value: `${ssOcc}%`, note: 'Input' },
          { metric: 'Avg Monthly Rate ($/SF/Mo)', value: `$${ssRateSf.toFixed(2)}`, note: 'Input' },
          { metric: 'Ancillary Income (%)', value: `${ssAncillary}%`, note: 'Input' },
          { metric: 'Operating Expense Ratio (%)', value: `${ssOpexRatio}%`, note: 'Input' },
          { metric: 'Purchase Price', value: formatCurrency(ssPrice), note: 'Input' },
          { metric: 'Effective Gross Revenue', value: formatCurrency(ssRes.effectiveGrossRevenue), note: 'Derived' },
          { metric: 'Annual NOI', value: formatCurrency(ssRes.annualNoi), note: 'Derived' },
          { metric: 'Cap Rate', value: formatPercent(ssRes.goingInCapRate), note: 'Annual NOI / Purchase Price' },
          { metric: 'Value per NRSF', value: `$${ssRes.valuePerNrsf.toFixed(2)}`, note: 'Derived' },
        ],
        locale
      );
      downloadCsv(`self-storage-cap-rate-${Date.now()}.csv`, csv);
    }
  };

  const handleSave = () => {
    if (slug === 'multifamily-cap-rate') {
      saveCalculationToLocal(
        slug,
        'Multifamily Cap Rate',
        `${formatPercent(mfRes.goingInCapRate)} (${mfUnits} units · ${formatCurrency(mfPrice)})`,
        { mfUnits, mfRent, mfVacancy, mfOpexRatio, mfPrice, capRate: mfRes.goingInCapRate }
      );
    } else if (slug === 'industrial-cap-rate') {
      saveCalculationToLocal(
        slug,
        'Industrial Cap Rate',
        `${formatPercent(indRes.goingInCapRate)} (${formatNumberWithCommas(indSf)} SF · ${formatCurrency(indPrice)})`,
        { indSf, indRentSf, indVacancy, indReserveSf, indPrice, capRate: indRes.goingInCapRate }
      );
    } else if (slug === 'nnn-lease-cap-rate') {
      saveCalculationToLocal(
        slug,
        'NNN Lease Cap Rate',
        `${formatPercent(nnnRes.goingInCapRate)} (${nnnTerm} yrs · ${formatCurrency(nnnPrice)})`,
        { nnnRent, nnnTerm, nnnEscalation, nnnTreasury, nnnPrice, capRate: nnnRes.goingInCapRate }
      );
    } else {
      saveCalculationToLocal(
        slug,
        'Self-Storage Cap Rate',
        `${formatPercent(ssRes.goingInCapRate)} (${formatNumberWithCommas(ssNrsf)} NRSF · ${formatCurrency(ssPrice)})`,
        { ssNrsf, ssOcc, ssRateSf, ssAncillary, ssOpexRatio, ssPrice, capRate: ssRes.goingInCapRate }
      );
    }
  };

  // Hero Cap Rate, NOI, Price & Deal Analyzer handoff URL
  const activeCapRate =
    slug === 'multifamily-cap-rate'
      ? mfRes.goingInCapRate
      : slug === 'industrial-cap-rate'
      ? indRes.goingInCapRate
      : slug === 'nnn-lease-cap-rate'
      ? nnnRes.goingInCapRate
      : ssRes.goingInCapRate;

  const activePurchasePrice =
    slug === 'multifamily-cap-rate'
      ? mfPrice
      : slug === 'industrial-cap-rate'
      ? indPrice
      : slug === 'nnn-lease-cap-rate'
      ? nnnPrice
      : ssPrice;

  const activeNoi =
    slug === 'multifamily-cap-rate'
      ? mfRes.annualNoi
      : slug === 'industrial-cap-rate'
      ? indRes.effectiveNoi
      : slug === 'nnn-lease-cap-rate'
      ? nnnRent
      : ssRes.annualNoi;

  const dealAnalyzerHash = useMemo(() => {
    const p = new URLSearchParams();
    if (slug === 'multifamily-cap-rate') {
      p.set('price', String(Math.round(mfPrice)));
      p.set('gpi', String(Math.round(mfRes.annualGpi)));
      p.set('vac', String(mfVacancy));
      p.set('opex', String(Math.round(mfRes.operatingExpenses)));
    } else if (slug === 'industrial-cap-rate') {
      p.set('price', String(Math.round(indPrice)));
      p.set('gpi', String(Math.round(indRes.grossBaseRent)));
      p.set('vac', String(indVacancy));
      p.set('opex', String(Math.round(indRes.annualUnreimbursedReserve)));
    } else if (slug === 'nnn-lease-cap-rate') {
      p.set('price', String(Math.round(nnnPrice)));
      p.set('gpi', String(Math.round(nnnRent)));
      p.set('vac', '0');
      p.set('opex', '0');
    } else {
      p.set('price', String(Math.round(ssPrice)));
      p.set('gpi', String(Math.round(ssRes.grossPotentialRent + ssRes.ancillaryIncome)));
      p.set('vac', String(Math.max(0, Number((100 - ssOcc).toFixed(1)))));
      p.set('opex', String(Math.round(ssRes.operatingExpenses)));
    }
    return `/${locale}/tools/deal-analyzer/#${p.toString()}`;
  }, [
    slug, locale,
    mfPrice, mfRes, mfVacancy,
    indPrice, indRes, indVacancy,
    nnnPrice, nnnRent,
    ssPrice, ssRes, ssOcc,
  ]);

  // Sector header & localized model disclosure (replaces the old generic universal formula note)
  const sectorMeta = {
    'multifamily-cap-rate': {
      badge: isZh ? '多户公寓专属承销模型' : isEs ? 'Modelo Multifamiliar Especializado' : isPt ? 'Modelo Multifamiliar Especializado' : 'Multifamily Underwriting Model',
      title: isZh ? '多户住宅公寓 Cap Rate 与单套指标测算器' : isEs ? 'Calculadora de Cap Rate Multifamiliar y Métricas por Unidad' : isPt ? 'Calculadora de Cap Rate Multifamiliar e Métricas por Unidade' : 'Multifamily Cap Rate & Per-Unit Economics Calculator',
      subtitle: isZh ? '按单元数、单套月租、空置损失与运营费用率自动推算 EGI、年 NOI、入场 Cap Rate、单套买价及 GRM。' : isEs ? 'Modele unidades, renta mensual, vacancia y ratio de gastos para obtener EGI, NOI, Cap Rate Inicial, Precio por Unidad y GRM.' : isPt ? 'Modele unidades, aluguel mensal, vacância e taxa de despesas para obter EGI, NOI, Cap Rate Inicial, Preço por Unidade e GRM.' : 'Derive EGI, Annual NOI, Going-In Cap Rate, Price per Unit, and GRM directly from unit count, monthly rent, vacancy, and expense ratio.',
      modelNote: isZh
        ? '多户住宅计算口径：总潜在收入 GPI = 单元数 × 均月租 × 12；有效毛收入 EGI = GPI × (1 − 空置率)；年 NOI = EGI × (1 − 运营费用率，建议包含 $250–$450/套资本储备金)；入场 Cap Rate = 年 NOI ÷ 收购总价；毛租金乘数 GRM = 收购总价 ÷ 年 GPI。'
        : isEs
        ? 'Metodología Multifamiliar: GPI = Unidades × Renta Mensual × 12; EGI = GPI × (1 − Vacancia); NOI Anual = EGI × (1 − Ratio de Gastos Operativos, incluyendo reservas de capital); Cap Rate Inicial = NOI Anual ÷ Precio de Compra; GRM = Precio de Compra ÷ GPI.'
        : isPt
        ? 'Metodologia Multifamiliar: GPI = Unidades × Aluguel Mensal × 12; EGI = GPI × (1 − Vacância); NOI Anual = EGI × (1 − Taxa de Despesas Operacionais, incluindo reservas de capital); Cap Rate Inicial = NOI Anual ÷ Preço de Compra; GRM = Preço de Compra ÷ GPI.'
        : 'Multifamily Model Basis: Gross Potential Income (GPI) = Units × Avg Monthly Rent × 12; EGI = GPI × (1 − Vacancy %); Annual NOI = EGI × (1 − OpEx Ratio %, inclusive of replacement reserves); Going-In Cap Rate = Annual NOI ÷ Purchase Price; GRM = Purchase Price ÷ Annual GPI.',
      resetLabel: isZh ? '恢复 32 单元 $3.5M 算例' : isEs ? 'Cargar Ejemplo (32 Unidades / $3.5M)' : isPt ? 'Carregar Exemplo (32 Unidades / $3.5M)' : 'Load Page Example (32 Units / $3.5M)',
    },
    'industrial-cap-rate': {
      badge: isZh ? '工业仓储 NNN 承销模型' : isEs ? 'Modelo Industrial NNN Especializado' : isPt ? 'Modelo Industrial NNN Especializado' : 'Industrial NNN Underwriting Model',
      title: isZh ? '工业与物流仓储 Cap Rate 及结构储备拖累测算器' : isEs ? 'Calculadora de Cap Rate Industrial y Reservas Estructurales' : isPt ? 'Calculadora de Cap Rate Industrial e Reservas Estruturais' : 'Industrial & Warehouse Cap Rate Calculator',
      subtitle: isZh ? '结合可租面积、NNN 基础单价、空置准备与不可转嫁屋顶/地坪结构储备，量化有效 NOI、单价与储备金基点影响。' : isEs ? 'Calcule NOI Efectivo, Cap Rate Inicial, Precio por SF e impacto en puntos básicos de reservas estructurales no reembolsables.' : isPt ? 'Calcule NOI Efetivo, Cap Rate Inicial, Preço por SF e impacto em bps das reservas estruturais não reembolsáveis.' : 'Model rentable square footage, base NNN rent, vacancy, and non-reimbursable roof/structural reserves to compute Effective NOI, Price/SF, and reserve bps drag.',
      modelNote: isZh
        ? '工业仓储 NNN 计算口径：假定地税、保险与常规公摊（CAM）由租户按 NNN 租约全额承担；有效 NOI = 可租面积 × NNN 基础年租 × (1 − 空置率) − 不可转嫁结构性资本储备（可租面积 × 单位储备金）；储备影响（bps）= (年度不可转嫁储备 ÷ 收购总价) × 10,000。'
        : isEs
        ? 'Metodología Industrial NNN: Asume transferencia neutra de impuestos, seguros y CAM al inquilino. NOI Efectivo = Área Rentable × Renta Base NNN × (1 − Vacancia) − Reservas Estructurales No Reembolsables; Impacto de Reserva (bps) = (Reserva Anual ÷ Precio de Compra) × 10,000.'
        : isPt
        ? 'Metodologia Industrial NNN: Assume repasse neutro de impostos, seguros e CAM ao inquilino. NOI Efetivo = Área Locável × Aluguel Base NNN × (1 − Vacância) − Reservas Estruturais Não Reembolsáveis; Impacto da Reserva (bps) = (Reserva Anual ÷ Preço de Compra) × 10.000.'
        : 'Industrial NNN Model Basis: Assumes tenant-reimbursed taxes, insurance, and CAM pass through neutrally. Effective NOI = Rentable SF × Base NNN Rent × (1 − Vacancy %) − (Rentable SF × Unreimbursed Structural Reserve); Reserve Impact (bps) = (Annual Unreimbursed Reserve ÷ Purchase Price) × 10,000.',
      resetLabel: isZh ? '恢复 60,000 SF $8.0M 算例' : isEs ? 'Cargar Ejemplo (60,000 SF / $8.0M)' : isPt ? 'Carregar Exemplo (60.000 SF / $8,0M)' : 'Load Page Example (60,000 SF / $8.0M)',
    },
    'nnn-lease-cap-rate': {
      badge: isZh ? '单租户 NNN 类债券利差模型' : isEs ? 'Modelo de Renta NNN y Diferencial' : isPt ? 'Modelo de Locação NNN e Spread' : 'Single-Tenant NNN Bond-Spread Model',
      title: isZh ? 'NNN 净租约 Cap Rate、美债利差与租期平均收益率测算器' : isEs ? 'Calculadora de Cap Rate NNN, Diferencial del Tesoro y Rendimiento Promedio' : isPt ? 'Calculadora de Cap Rate NNN, Spread sobre Treasury e Rendimento Médio' : 'NNN Lease Cap Rate & Treasury Spread Calculator',
      subtitle: isZh ? '基于首年绝对三净租金、剩余租期、年租金递增率与 10 年期美债基准，测算入场 Cap Rate、信用利差（bps）、第 5 年收益率及全租期平均 Cap Rate。' : isEs ? 'Calcule Cap Rate Inicial, diferencial frente al Tesoro a 10 años (bps), Cap Rate Efectivo al Año 5 y rendimiento promedio durante el plazo remanente.' : isPt ? 'Calcule Cap Rate Inicial, spread sobre o Treasury de 10 anos (bps), Cap Rate Efetivo no Ano 5 e taxa média no prazo remanescente.' : 'Analyze Year-1 Absolute NNN rent, remaining lease term, annual escalations, and 10-Year US Treasury spread (bps), Year-5 effective yield, and average term Cap Rate.',
      modelNote: isZh
        ? '单租户绝对 NNN 计算口径：承租人直接承担地税、保险与维护，故首年 NOI 等于首年合同净租金；相对 10 年美债利差（bps）= (入场 Cap Rate − 10 年美债收益率) × 100；第 5 年有效 Cap Rate 按连续 4 次年度复利递增测算；剩余租期平均 Cap Rate 取各年度有效收益率算术平均。'
        : isEs
        ? 'Metodología NNN Absoluto: El inquilino asume impuestos, seguros y mantenimiento, por lo que el NOI del Año 1 equivale a la renta base. Diferencial sobre Tesoro 10A (bps) = (Cap Rate Inicial − Tesoro 10A) × 100; Año 5 refleja 4 incrementos anuales compuestos; Cap Rate Promedio promedia cada año del plazo remanente.'
        : isPt
        ? 'Metodologia NNN Absoluto: O inquilino arca com impostos, seguros e manutenção, igualando o NOI do Ano 1 ao aluguel base. Spread sobre Treasury 10A (bps) = (Cap Rate Inicial − Treasury 10A) × 100; Ano 5 reflete 4 reajustes anuais compostos; Cap Rate Médio calcula a média anual no prazo remanescente.'
        : 'Absolute NNN Model Basis: Under an Absolute NNN lease, tenant pays taxes, insurance, and maintenance directly, so Year-1 NOI equals Year-1 Base Rent. Spread over 10Y Treasury (bps) = (Going-In Cap Rate − 10Y Treasury) × 100; Year-5 Effective Cap Rate applies 4 annual escalations; Average Cap Rate averages annual yield across the full remaining term.',
      resetLabel: isZh ? '恢复 15 年租期 $2.8M 算例' : isEs ? 'Cargar Ejemplo (15 Años / $2.8M)' : isPt ? 'Carregar Exemplo (15 Anos / $2,8M)' : 'Load Page Example (15-Yr / $2.8M)',
    },
    'self-storage-cap-rate': {
      badge: isZh ? '自助仓储 NRSF 运营模型' : isEs ? 'Modelo Operativo de Self-Storage' : isPt ? 'Modelo Operacional de Self-Storage' : 'Self-Storage Operating Model',
      title: isZh ? '自助仓储（Self-Storage）Cap Rate 与单位面积估值测算器' : isEs ? 'Calculadora de Cap Rate Self-Storage y Valor por NRSF' : isPt ? 'Calculadora de Cap Rate Self-Storage e Valor por NRSF' : 'Self-Storage Cap Rate & Value per NRSF Calculator',
      subtitle: isZh ? '以净可租面积（NRSF）、经济出租率、月单价、增值杂项收入与运营费用率推算有效毛营收、年 NOI、入场 Cap Rate 与单平方英尺估值。' : isEs ? 'Modele NRSF, ocupación económica, tarifa mensual por SF, ingresos auxiliares y ratio de gastos para obtener Ingreso Bruto Efectivo, NOI, Cap Rate Inicial y Valor por NRSF.' : isPt ? 'Modele NRSF, ocupação econômica, tarifa mensal por SF, receitas acessórias e taxa de despesas para obter Receita Bruta Efetiva, NOI, Cap Rate Inicial e Valor por NRSF.' : 'Derive Effective Gross Revenue, Annual NOI, Going-In Cap Rate, and Value per NRSF from Net Rentable SF, economic occupancy, street rate, ancillary income, and OpEx ratio.',
      modelNote: isZh
        ? '自助仓储计算口径：潜在年租 = NRSF × 月均单价 × 12；实收租金 = 潜在年租 × 经济出租率；有效毛营收（EGR）= 实收租金 × (1 + 租户保险/滞纳金杂项比例)；年 NOI = EGR × (1 − 运营费用率)；单位 NRSF 估值 = 收购总价 ÷ NRSF。'
        : isEs
        ? 'Metodología Self-Storage: Renta Potencial = NRSF × Tarifa Mensual × 12; Renta Efectiva = Renta Potencial × Ocupación Económica; Ingreso Bruto Efectivo = Renta Efectiva × (1 + % Ingresos Auxiliares); NOI Anual = Ingreso Bruto Efectivo × (1 − Ratio OpEx); Valor por NRSF = Precio ÷ NRSF.'
        : isPt
        ? 'Metodologia Self-Storage: Aluguel Potencial = NRSF × Tarifa Mensal × 12; Aluguel Efetivo = Aluguel Potencial × Ocupação Econômica; Receita Bruta Efetiva = Aluguel Efetivo × (1 + % Receitas Acessórias); NOI Anual = Receita Bruta Efetiva × (1 − Taxa OpEx); Valor por NRSF = Preço ÷ NRSF.'
        : 'Self-Storage Model Basis: Gross Potential Street Rent = NRSF × Avg Monthly Rate × 12; Effective Rental Revenue = Gross Potential Rent × Economic Occupancy %; Effective Gross Revenue = Effective Rental Revenue × (1 + Ancillary Income %); Annual NOI = Effective Gross Revenue × (1 − OpEx Ratio %); Value per NRSF = Purchase Price ÷ NRSF.',
      resetLabel: isZh ? '恢复 55,000 NRSF $4.2M 算例' : isEs ? 'Cargar Ejemplo (55,000 NRSF / $4.2M)' : isPt ? 'Carregar Exemplo (55.000 NRSF / $4,2M)' : 'Load Page Example (55,000 NRSF / $4.2M)',
    },
  }[slug];

  const goingInLabel = isZh
    ? '入场资本化率 (Cap Rate)'
    : isEs
    ? 'Cap Rate Inicial'
    : isPt
    ? 'Cap Rate Inicial'
    : 'Going-In Cap Rate';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-10">
      {/* Dark Institutional Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full">
            <Calculator className="w-3.5 h-3.5" />
            <span>{sectorMeta.badge}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">{sectorMeta.title}</h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
            {sectorMeta.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 text-xs font-semibold border border-slate-700 transition-all shrink-0 self-start md:self-center cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
          <span>{sectorMeta.resetLabel}</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Sector-Specific Inputs */}
        <div className="lg:col-span-5 space-y-4">
          {slug === 'multifamily-cap-rate' && (
            <>
              <SectorFieldInput
                id="mf-units"
                label={isZh ? '公寓单元数 (Unit Count)' : isEs ? 'Número de Unidades' : isPt ? 'Número de Unidades' : 'Unit Count'}
                value={mfUnits}
                onChange={setMfUnits}
                suffix={isZh ? '套' : isEs ? 'unid.' : isPt ? 'unid.' : 'Units'}
                commaFormatted
              />
              <SectorFieldInput
                id="mf-rent"
                label={isZh ? '单套平均月租金 ($ / 单元 / 月)' : isEs ? 'Renta Mensual Promedio por Unidad ($)' : isPt ? 'Aluguel Mensal Médio por Unidade ($)' : 'Average Monthly Rent / Unit'}
                value={mfRent}
                onChange={setMfRent}
                prefix="$"
                suffix={isZh ? '/月' : isEs ? '/mes' : isPt ? '/mês' : '/mo'}
                step={25}
                allowDecimals
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="mf-vacancy"
                  label={isZh ? '空置与坏账损失 (%)' : isEs ? 'Vacancia e Incobrables (%)' : isPt ? 'Vacância e Inadimplência (%)' : 'Vacancy & Credit Loss (%)'}
                  value={mfVacancy}
                  onChange={setMfVacancy}
                  suffix="%"
                  step={0.5}
                  allowDecimals
                />
                <SectorFieldInput
                  id="mf-opex-ratio"
                  label={isZh ? '运营费用率 (% EGI)' : isEs ? 'Ratio de Gastos OpEx (% EGI)' : isPt ? 'Taxa de Despesas OpEx (% EGI)' : 'Operating Expense Ratio (%)'}
                  value={mfOpexRatio}
                  onChange={setMfOpexRatio}
                  suffix="% EGI"
                  step={0.5}
                  allowDecimals
                  helpText={isZh ? '常规多户含储备约 35%–50%' : isEs ? 'Rango típico incl. reservas: 35%–50%' : isPt ? 'Faixa típica incl. reservas: 35%–50%' : 'Typical incl. reserves: 35%–50%'}
                />
              </div>
              <SectorFieldInput
                id="mf-price"
                label={isZh ? '收购总价 (Purchase Price)' : isEs ? 'Precio de Compra ($)' : isPt ? 'Preço de Compra ($)' : 'Purchase Price'}
                value={mfPrice}
                onChange={setMfPrice}
                prefix="$"
                commaFormatted
              />
            </>
          )}

          {slug === 'industrial-cap-rate' && (
            <>
              <SectorFieldInput
                id="ind-sf"
                label={isZh ? '可租建筑面积 (Rentable Building Area, SF)' : isEs ? 'Área Rentable del Edificio (SF)' : isPt ? 'Área Locável do Galpão (SF)' : 'Rentable Building Area (SF)'}
                value={indSf}
                onChange={setIndSf}
                suffix="SF"
                commaFormatted
              />
              <SectorFieldInput
                id="ind-rent-sf"
                label={isZh ? 'NNN 基础年租金单价 ($/SF/年)' : isEs ? 'Renta Base NNN ($/SF/Año)' : isPt ? 'Aluguel Base NNN ($/SF/Ano)' : 'Base NNN Rent ($/SF/Yr)'}
                value={indRentSf}
                onChange={setIndRentSf}
                prefix="$"
                suffix="/SF/yr"
                step={0.1}
                allowDecimals
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="ind-vacancy"
                  label={isZh ? '空置准备 (%)' : isEs ? 'Vacancia (%)' : isPt ? 'Vacância (%)' : 'Vacancy (%)'}
                  value={indVacancy}
                  onChange={setIndVacancy}
                  suffix="%"
                  step={0.5}
                  allowDecimals
                />
                <SectorFieldInput
                  id="ind-reserve-sf"
                  label={isZh ? '不可转嫁结构储备 ($/SF/年)' : isEs ? 'Reserva Estructural No Reembolsable ($/SF/Año)' : isPt ? 'Reserva Estrutural Não Reembolsável ($/SF/Ano)' : 'Non-Reimbursable CapEx / Reserve ($/SF/Yr)'}
                  value={indReserveSf}
                  onChange={setIndReserveSf}
                  prefix="$"
                  suffix="/SF/yr"
                  step={0.05}
                  allowDecimals
                  helpText={isZh ? '屋顶/地坪等房东自担储备' : isEs ? 'Techo y patio a cargo del propietario' : isPt ? 'Telhado e pátio sob responsabilidade do dono' : 'Roof & truck-court landlord reserve'}
                />
              </div>
              <SectorFieldInput
                id="ind-price"
                label={isZh ? '收购总价 (Purchase Price)' : isEs ? 'Precio de Compra ($)' : isPt ? 'Preço de Compra ($)' : 'Purchase Price'}
                value={indPrice}
                onChange={setIndPrice}
                prefix="$"
                commaFormatted
              />
            </>
          )}

          {slug === 'nnn-lease-cap-rate' && (
            <>
              <SectorFieldInput
                id="nnn-rent"
                label={isZh ? '首年合同基础年租金 (Year-1 Base Rent)' : isEs ? 'Renta Base Anual del Año 1 ($)' : isPt ? 'Aluguel Base Anual do Ano 1 ($)' : 'Year-1 Annual Base Rent'}
                value={nnnRent}
                onChange={setNnnRent}
                prefix="$"
                suffix={isZh ? '/年' : isEs ? '/año' : isPt ? '/ano' : '/yr'}
                commaFormatted
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="nnn-term"
                  label={isZh ? '剩余有效租期 (年)' : isEs ? 'Plazo Remanente (Años)' : isPt ? 'Prazo Remanescente (Anos)' : 'Remaining Lease Term (Years)'}
                  value={nnnTerm}
                  onChange={setNnnTerm}
                  suffix={isZh ? '年' : isEs ? 'años' : isPt ? 'anos' : 'Yrs'}
                  step={1}
                />
                <SectorFieldInput
                  id="nnn-escalation"
                  label={isZh ? '年度租金递增率 (%)' : isEs ? 'Incremento Anual de Renta (%)' : isPt ? 'Reajuste Anual do Aluguel (%)' : 'Annual Rent Escalation (%)'}
                  value={nnnEscalation}
                  onChange={setNnnEscalation}
                  suffix="%"
                  step={0.25}
                  allowDecimals
                />
              </div>
              <SectorFieldInput
                id="nnn-treasury"
                label={isZh ? '10 年期美国国债基准收益率 (%)' : isEs ? 'Bono del Tesoro EE. UU. a 10 Años (%)' : isPt ? 'Título Treasury EUA de 10 Anos (%)' : '10-Year US Treasury Benchmark (%)'}
                value={nnnTreasury}
                onChange={setNnnTreasury}
                suffix="%"
                step={0.05}
                allowDecimals
                helpText={isZh ? '可按最新美联储 H.15 利率自由调整' : isEs ? 'Ajustable según tasa vigente de la Fed H.15' : isPt ? 'Ajustável conforme taxa vigente do Fed H.15' : 'Editable to match current Federal Reserve H.15 yield'}
              />
              <SectorFieldInput
                id="nnn-price"
                label={isZh ? '收购总价 (Purchase Price)' : isEs ? 'Precio de Compra ($)' : isPt ? 'Preço de Compra ($)' : 'Purchase Price'}
                value={nnnPrice}
                onChange={setNnnPrice}
                prefix="$"
                commaFormatted
              />
            </>
          )}

          {slug === 'self-storage-cap-rate' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="ss-nrsf"
                  label={isZh ? '净可租面积 (NRSF)' : isEs ? 'Área Neta Rentable (NRSF)' : isPt ? 'Área Líquida Locável (NRSF)' : 'Net Rentable SF (NRSF)'}
                  value={ssNrsf}
                  onChange={setSsNrsf}
                  suffix="NRSF"
                  commaFormatted
                />
                <SectorFieldInput
                  id="ss-occ"
                  label={isZh ? '经济出租率 (%)' : isEs ? 'Ocupación Económica (%)' : isPt ? 'Ocupação Econômica (%)' : 'Economic Occupancy (%)'}
                  value={ssOcc}
                  onChange={setSsOcc}
                  suffix="%"
                  step={0.5}
                  allowDecimals
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="ss-rate"
                  label={isZh ? '月均单价 ($/SF/月)' : isEs ? 'Tarifa Mensual Promedio ($/SF/Mes)' : isPt ? 'Tarifa Mensal Média ($/SF/Mês)' : 'Avg Monthly Rate ($/SF/Mo)'}
                  value={ssRateSf}
                  onChange={setSsRateSf}
                  prefix="$"
                  suffix="/SF/mo"
                  step={0.02}
                  allowDecimals
                />
                <SectorFieldInput
                  id="ss-ancillary"
                  label={isZh ? '杂项收入比例 (保险/滞纳金 %)' : isEs ? 'Ingresos Auxiliares (Seguros/Moras %)' : isPt ? 'Receitas Acessórias (Seguro/Multas %)' : 'Ancillary Income (Insurance/Late Fees %)'}
                  value={ssAncillary}
                  onChange={setSsAncillary}
                  suffix="%"
                  step={0.5}
                  allowDecimals
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SectorFieldInput
                  id="ss-opex"
                  label={isZh ? '运营费用率 (%)' : isEs ? 'Ratio de Gastos OpEx (%)' : isPt ? 'Taxa de Despesas OpEx (%)' : 'OpEx Ratio (%)'}
                  value={ssOpexRatio}
                  onChange={setSsOpexRatio}
                  suffix="% EGR"
                  step={0.5}
                  allowDecimals
                />
                <SectorFieldInput
                  id="ss-price"
                  label={isZh ? '收购总价 (Purchase Price)' : isEs ? 'Precio de Compra ($)' : isPt ? 'Preço de Compra ($)' : 'Purchase Price'}
                  value={ssPrice}
                  onChange={setSsPrice}
                  prefix="$"
                  commaFormatted
                />
              </div>
            </>
          )}
        </div>

        {/* Right: Sector-Specific Outputs, Gauge & Live Derivation */}
        <div className="lg:col-span-7 space-y-5">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isZh ? '实时业态承销结果' : isEs ? 'Resultados en Tiempo Real' : isPt ? 'Resultados em Tempo Real' : 'Live Sector Underwriting Output'}
            </span>
            <CalculatorActionBar
              locale={locale}
              onSave={handleSave}
              onExportCsv={handleExportCsv}
              onShare={handleShare}
            />
          </div>

          {/* Hero KPI */}
          <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {goingInLabel}
                </p>
                <p className="text-4xl sm:text-5xl font-black tracking-tight text-white mt-1" data-testid="sector-cap-rate">
                  {formatPercent(activeCapRate)}
                </p>
              </div>
              <div className="text-left sm:text-right text-xs text-slate-300 space-y-0.5">
                {slug === 'multifamily-cap-rate' && (
                  <>
                    <div>{isZh ? '年 NOI：' : 'NOI: '}<span className="font-bold text-white">{formatCurrency(mfRes.annualNoi)}</span></div>
                    <div>{isZh ? '收购价：' : isEs ? 'Precio: ' : isPt ? 'Preço: ' : 'Price: '}<span className="font-bold text-white">{formatCurrency(mfPrice)}</span></div>
                  </>
                )}
                {slug === 'industrial-cap-rate' && (
                  <>
                    <div>{isZh ? '有效 NOI：' : isEs ? 'NOI Efectivo: ' : isPt ? 'NOI Efetivo: ' : 'Effective NOI: '}<span className="font-bold text-white">{formatCurrency(indRes.effectiveNoi)}</span></div>
                    <div>{isZh ? '收购价：' : isEs ? 'Precio: ' : isPt ? 'Preço: ' : 'Price: '}<span className="font-bold text-white">{formatCurrency(indPrice)}</span></div>
                  </>
                )}
                {slug === 'nnn-lease-cap-rate' && (
                  <>
                    <div>{isZh ? '首年净租：' : isEs ? 'Renta Año 1: ' : isPt ? 'Aluguel Ano 1: ' : 'Year-1 Rent: '}<span className="font-bold text-white">{formatCurrency(nnnRent)}</span></div>
                    <div>{isZh ? '剩余租期：' : isEs ? 'Plazo: ' : isPt ? 'Prazo: ' : 'Term: '}<span className="font-bold text-white">{nnnTerm} {isZh ? '年' : isEs ? 'años' : isPt ? 'anos' : 'yrs'}</span></div>
                  </>
                )}
                {slug === 'self-storage-cap-rate' && (
                  <>
                    <div>{isZh ? '年 NOI：' : 'NOI: '}<span className="font-bold text-white">{formatCurrency(ssRes.annualNoi)}</span></div>
                    <div>{isZh ? '净可租面积：' : 'NRSF: '}<span className="font-bold text-white">{formatNumberWithCommas(ssNrsf)} SF</span></div>
                  </>
                )}
              </div>
            </div>
          </div>

          <CapRateVisualGauge
            capRate={activeCapRate}
            purchasePrice={activePurchasePrice}
            noi={activeNoi}
            locale={locale}
          />

          {/* Sector-Specific Derived Metric Cards */}
          {slug === 'multifamily-cap-rate' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '有效毛收入 (EGI)' : isEs ? 'Ingreso Bruto Efectivo (EGI)' : isPt ? 'Receita Bruta Efetiva (EGI)' : 'Effective Gross Income (EGI)'}</p>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1" data-testid="mf-egi">{formatCurrency(mfRes.egi)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '年度 NOI' : isEs ? 'NOI Anual' : isPt ? 'NOI Anual' : 'Annual NOI'}</p>
                <p className="text-base sm:text-lg font-extrabold text-emerald-700 mt-1" data-testid="mf-noi">{formatCurrency(mfRes.annualNoi)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '单套收购价 (Price/Unit)' : isEs ? 'Precio por Unidad' : isPt ? 'Preço por Unidade' : 'Price per Unit'}</p>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1" data-testid="mf-price-per-unit">{formatCurrency(mfRes.pricePerUnit)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '毛租金乘数 (GRM)' : isEs ? 'Multiplicador Bruto (GRM)' : isPt ? 'Multiplicador Bruto (GRM)' : 'GRM'}</p>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1" data-testid="mf-grm">{`${mfRes.grm.toFixed(2)}x`}</p>
              </div>
            </div>
          )}

          {slug === 'industrial-cap-rate' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '有效净营业收入 (Effective NOI)' : isEs ? 'NOI Efectivo' : isPt ? 'NOI Efetivo' : 'Effective NOI'}</p>
                <p className="text-lg font-extrabold text-emerald-700 mt-1" data-testid="ind-noi">{formatCurrency(indRes.effectiveNoi)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '单平方英尺买价 (Price/SF)' : isEs ? 'Precio por SF' : isPt ? 'Preço por SF' : 'Price per SF'}</p>
                <p className="text-lg font-extrabold text-slate-900 mt-1" data-testid="ind-price-per-sf">{`$${indRes.pricePerSf.toFixed(2)}`}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                <p className="text-[11px] font-semibold text-amber-900">{isZh ? '年度结构储备影响 (bps)' : isEs ? 'Impacto Reserva Estructural (bps)' : isPt ? 'Impacto da Reserva Estrutural (bps)' : 'Annual Unreimbursed Reserve Impact'}</p>
                <p className="text-lg font-extrabold text-amber-800 mt-1" data-testid="ind-reserve-bps">{`-${indRes.reserveImpactBps.toFixed(1)} bps`}</p>
                <p className="text-[11px] text-amber-700">({formatCurrency(indRes.annualUnreimbursedReserve)}/{isZh ? '年' : isEs ? 'año' : isPt ? 'ano' : 'yr'})</p>
              </div>
            </div>
          )}

          {slug === 'nnn-lease-cap-rate' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '相对 10 年美债利差 (bps)' : isEs ? 'Diferencial vs. Tesoro 10A (bps)' : isPt ? 'Spread sobre Treasury 10A (bps)' : 'Spread over 10Y Treasury'}</p>
                <p className={`text-lg font-extrabold mt-1 ${nnnRes.spreadOverTreasuryBps >= 0 ? 'text-emerald-700' : 'text-rose-600'}`} data-testid="nnn-spread-bps">
                  {`${nnnRes.spreadOverTreasuryBps >= 0 ? '+' : ''}${Math.round(nnnRes.spreadOverTreasuryBps)} bps`}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '第 5 年有效 Cap Rate' : isEs ? 'Cap Rate Efectivo Año 5' : isPt ? 'Cap Rate Efetivo Ano 5' : 'Year-5 Effective Cap Rate'}</p>
                <p className="text-lg font-extrabold text-slate-900 mt-1" data-testid="nnn-yr5-cap">{formatPercent(nnnRes.year5EffectiveCapRate)}</p>
                <p className="text-[11px] text-slate-500">{formatCurrency(nnnRes.year5Rent)}/{isZh ? '年' : isEs ? 'año' : isPt ? 'ano' : 'yr'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <p className="text-[11px] font-semibold text-emerald-900">{isZh ? `剩余 ${nnnTerm} 年平均 Cap Rate` : isEs ? `Cap Rate Promedio (${nnnTerm} Años)` : isPt ? `Cap Rate Médio (${nnnTerm} Anos)` : `Average Cap Rate (${nnnTerm}-Yr Term)`}</p>
                <p className="text-lg font-extrabold text-emerald-800 mt-1" data-testid="nnn-avg-cap">{formatPercent(nnnRes.averageCapRateOverTerm)}</p>
              </div>
            </div>
          )}

          {slug === 'self-storage-cap-rate' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '有效毛营收 (EGR)' : isEs ? 'Ingreso Bruto Efectivo (EGR)' : isPt ? 'Receita Bruta Efetiva (EGR)' : 'Effective Gross Revenue'}</p>
                <p className="text-lg font-extrabold text-slate-900 mt-1" data-testid="ss-egr">{formatCurrency(ssRes.effectiveGrossRevenue)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '年度 NOI' : isEs ? 'NOI Anual' : isPt ? 'NOI Anual' : 'Annual NOI'}</p>
                <p className="text-lg font-extrabold text-emerald-700 mt-1" data-testid="ss-noi">{formatCurrency(ssRes.annualNoi)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-500">{isZh ? '单平方英尺估值 (Value/NRSF)' : isEs ? 'Valor por NRSF' : isPt ? 'Valor por NRSF' : 'Value per NRSF'}</p>
                <p className="text-lg font-extrabold text-slate-900 mt-1" data-testid="ss-value-per-nrsf">{`$${ssRes.valuePerNrsf.toFixed(2)}`}</p>
              </div>
            </div>
          )}

          {/* Sector-Specific Live Breakdown Strip */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{sectorMeta.modelNote}</p>
            </div>
            <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500">
                {isZh
                  ? '100% 浏览器本地计算 · 您的财务测算数据绝不上传至服务器。'
                  : isEs
                  ? 'Cálculo 100% local en su navegador · Sus cifras financieras nunca se suben a nuestros servidores.'
                  : isPt
                  ? 'Cálculo 100% local no navegador · Seus números financeiros nunca são enviados aos nossos servidores.'
                  : '100% Client-Side Calculation · Your financial inputs stay in your browser and are never uploaded to our servers.'}
              </span>
              <Link
                href={dealAnalyzerHash}
                className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 hover:underline text-xs"
              >
                <span>
                  {isZh
                    ? '带入 Deal Analyzer 测算融资与压力测试'
                    : isEs
                    ? 'Continuar en Deal Analyzer (Deuda y Estrés)'
                    : isPt
                    ? 'Continuar no Deal Analyzer (Dívida e Estresse)'
                    : 'Continue in Deal Analyzer (Debt & Stress Test)'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
