'use client';

import React, { useId, useState } from 'react';
import Link from 'next/link';
import { formatCurrency, formatPercent } from '@/lib/utils';
import {
  calculateDealAnalysis,
  DEFAULT_DEAL_INPUT,
  DealAnalyzerInput,
  encodeDealAnalyzerHash,
} from '@/lib/dealAnalyzerCalculations';
import { Building2, ArrowRight, ShieldCheck, Zap, AlertTriangle, Sparkles, RotateCcw } from 'lucide-react';
import { getUiTranslations } from '@/lib/translations';

interface Props {
  locale: string;
}

const QUICK_INPUT_LABELS: Record<
  string,
  {
    formAria: string;
    headerHint: string;
    resetBtn: string;
    purchasePrice: string;
    grossRent: string;
    annualOpEx: string;
    interestRate: string;
    customBadge: string;
    customBaseAssumption: (rate: number, downPct: number, amort: number, vac: number) => string;
    customStressAssumption: (rate: number, vac: number) => string;
  }
> = {
  en: {
    formAria: 'Quick commercial real estate deal inputs',
    headerHint: 'Edit numbers below for instant live calculation',
    resetBtn: 'Reset',
    purchasePrice: 'Purchase Price ($)',
    grossRent: 'Gross Rent / Yr ($)',
    annualOpEx: 'Annual OpEx ($)',
    interestRate: 'Interest Rate (%)',
    customBadge: 'Custom',
    customBaseAssumption: (rate, downPct, amort, vac) =>
      `${rate.toFixed(2).replace(/\.?0+$/, '')}% interest · ${downPct}% down · ${amort}-yr amortization · ${vac}% vacancy`,
    customStressAssumption: (rate, vac) =>
      `+5 percentage points vacancy and +100 bps interest rate (${(rate + 1).toFixed(2).replace(/\.?0+$/, '')}% interest · ${vac + 5}% vacancy)`,
  },
  zh: {
    formAria: '快速商业地产测算参数',
    headerHint: '直接修改下方数值，右侧核心指标实时重算',
    resetBtn: '重置示例',
    purchasePrice: '收购价格 ($)',
    grossRent: '年毛租金 ($)',
    annualOpEx: '年运营支出 ($)',
    interestRate: '贷款利率 (%)',
    customBadge: '自定义',
    customBaseAssumption: (rate, downPct, amort, vac) =>
      `${rate.toFixed(2).replace(/\.?0+$/, '')}% 利率 · ${downPct}% 首付 · ${amort} 年摊销 · ${vac}% 空置率`,
    customStressAssumption: (rate, vac) =>
      `空置率 +5 个百分点、利率 +100 基点（${(rate + 1).toFixed(2).replace(/\.?0+$/, '')}% 利率 · ${vac + 5}% 空置率）`,
  },
  es: {
    formAria: 'Parámetros rápidos de análisis comercial',
    headerHint: 'Edite los valores para recalcular al instante',
    resetBtn: 'Restablecer',
    purchasePrice: 'Precio de compra ($)',
    grossRent: 'Renta bruta anual ($)',
    annualOpEx: 'Gastos operativos ($)',
    interestRate: 'Tasa de interés (%)',
    customBadge: 'Editado',
    customBaseAssumption: (rate, downPct, amort, vac) =>
      `${rate.toFixed(2).replace(/\.?0+$/, '')}% interés · ${downPct}% enganche · ${amort} años · ${vac}% vacancia`,
    customStressAssumption: (rate, vac) =>
      `+5 pts de vacancia y +100 bps de interés (${(rate + 1).toFixed(2).replace(/\.?0+$/, '')}% interés · ${vac + 5}% vacancia)`,
  },
  pt: {
    formAria: 'Parâmetros rápidos de análise imobiliária comercial',
    headerHint: 'Edite os valores abaixo para recalcular na hora',
    resetBtn: 'Restaurar',
    purchasePrice: 'Preço de compra ($)',
    grossRent: 'Aluguel bruto anual ($)',
    annualOpEx: 'Despesas operacionais ($)',
    interestRate: 'Taxa de juros (%)',
    customBadge: 'Editado',
    customBaseAssumption: (rate, downPct, amort, vac) =>
      `${rate.toFixed(2).replace(/\.?0+$/, '')}% juros · ${downPct}% entrada · ${amort} anos · ${vac}% vacância`,
    customStressAssumption: (rate, vac) =>
      `+5 pts de vacância e +100 bps nos juros (${(rate + 1).toFixed(2).replace(/\.?0+$/, '')}% juros · ${vac + 5}% vacância)`,
  },
};

export function DealAnalyzerPreview({ locale }: Props) {
  const t = getUiTranslations(locale);
  const q = QUICK_INPUT_LABELS[locale] || QUICK_INPUT_LABELS.en;
  const idPrefix = useId();

  const [activeScenario, setActiveScenario] = useState<'base' | 'stress'>('base');
  const [input, setInput] = useState<DealAnalyzerInput>(DEFAULT_DEAL_INPUT);

  const isModified =
    input.purchasePrice !== DEFAULT_DEAL_INPUT.purchasePrice ||
    input.grossPotentialIncome !== DEFAULT_DEAL_INPUT.grossPotentialIncome ||
    input.operatingExpenses !== DEFAULT_DEAL_INPUT.operatingExpenses ||
    input.interestRate !== DEFAULT_DEAL_INPUT.interestRate;

  // Derive dynamic metrics from the unified calculation engine
  const { base, stress } = calculateDealAnalysis(input, locale);
  const current = activeScenario === 'base' ? base : stress;

  const updateNumericField = (
    field: 'purchasePrice' | 'grossPotentialIncome' | 'operatingExpenses' | 'interestRate',
    rawValue: string,
    min: number,
    max: number
  ) => {
    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed)) {
      return;
    }
    const clamped = Math.min(max, Math.max(min, parsed));
    setInput((prev) => ({ ...prev, [field]: clamped }));
  };

  const handleReset = () => {
    setInput(DEFAULT_DEAL_INPUT);
  };

  const analyzerHref = isModified
    ? `/${locale}/tools/deal-analyzer/#${encodeDealAnalyzerHash(input)}`
    : `/${locale}/tools/deal-analyzer/`;

  const assumptionNote = isModified
    ? activeScenario === 'base'
      ? q.customBaseAssumption(
          input.interestRate,
          input.downPaymentPercent,
          input.amortizationYears,
          input.vacancyRate
        )
      : q.customStressAssumption(input.interestRate, input.vacancyRate)
    : activeScenario === 'base'
    ? t.preview.baseAssumption
    : t.preview.stressAssumption;

  const priceId = `${idPrefix}-price`;
  const rentId = `${idPrefix}-rent`;
  const opexId = `${idPrefix}-opex`;
  const rateId = `${idPrefix}-rate`;

  return (
    <figure className="relative bg-white/95 rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 text-left overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold shadow-[inset_0_1px_1px_rgba(16,185,129,0.2)]" aria-hidden="true">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <span>{t.preview.title}</span>
              <span
                className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-md font-semibold ${
                  isModified
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {isModified ? q.customBadge : t.preview.sampleBadge}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {isModified ? q.headerHint : t.preview.sampleSubtitle}
            </p>
          </div>
        </div>

        {/* Scenario Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl text-[11px] font-semibold" role="group" aria-label={t.preview.scenarioAria}>
          <button
            type="button"
            aria-pressed={activeScenario === 'base'}
            onClick={() => setActiveScenario('base')}
            className={`active-press px-2.5 py-1 rounded-lg transition-[background-color,color,box-shadow,transform] duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none min-h-[28px] ${
              activeScenario === 'base'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {t.preview.baseCaseBtn}
          </button>
          <button
            type="button"
            aria-pressed={activeScenario === 'stress'}
            onClick={() => setActiveScenario('stress')}
            className={`active-press px-2.5 py-1 rounded-lg transition-[background-color,color,box-shadow,transform] duration-150 flex items-center gap-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none min-h-[28px] ${
              activeScenario === 'stress'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Zap className="w-3 h-3" aria-hidden="true" />
            <span>{t.preview.stressCaseBtn}</span>
          </button>
        </div>
      </div>

      {/* Interactive Quick Deal Inputs */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label={q.formAria}
        className="mb-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 space-y-2.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-slate-600">{q.headerHint}</span>
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="active-press inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/80 cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{q.resetBtn}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label htmlFor={priceId} className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
              {q.purchasePrice}
            </label>
            <input
              id={priceId}
              name="purchasePrice"
              type="number"
              inputMode="numeric"
              enterKeyHint="next"
              min={50000}
              max={500000000}
              step={50000}
              value={input.purchasePrice}
              onChange={(e) => updateNumericField('purchasePrice', e.target.value, 50000, 500000000)}
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-base sm:text-xs font-bold tabular-nums text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={rentId} className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
              {q.grossRent}
            </label>
            <input
              id={rentId}
              name="grossPotentialIncome"
              type="number"
              inputMode="numeric"
              enterKeyHint="next"
              min={0}
              max={100000000}
              step={5000}
              value={input.grossPotentialIncome}
              onChange={(e) => updateNumericField('grossPotentialIncome', e.target.value, 0, 100000000)}
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-base sm:text-xs font-bold tabular-nums text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={opexId} className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
              {q.annualOpEx}
            </label>
            <input
              id={opexId}
              name="operatingExpenses"
              type="number"
              inputMode="numeric"
              enterKeyHint="next"
              min={0}
              max={100000000}
              step={2000}
              value={input.operatingExpenses}
              onChange={(e) => updateNumericField('operatingExpenses', e.target.value, 0, 100000000)}
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-base sm:text-xs font-bold tabular-nums text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={rateId} className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
              {q.interestRate}
            </label>
            <input
              id={rateId}
              name="interestRate"
              type="number"
              inputMode="decimal"
              enterKeyHint="done"
              min={0}
              max={25}
              step={0.125}
              value={input.interestRate}
              onChange={(e) => updateNumericField('interestRate', e.target.value, 0, 25)}
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-base sm:text-xs font-bold tabular-nums text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </form>

      {/* Stress testing assumption note */}
      <div className="mb-3 text-[11px] text-slate-600 bg-slate-50/80 px-3 py-1.5 rounded-xl border border-slate-200/60 leading-relaxed">
        <span className="font-semibold text-slate-800">
          {activeScenario === 'base' ? `${t.preview.baseCaseBtn}: ` : `${t.preview.stressCaseBtn}: `}
        </span>
        {assumptionNote}
      </div>

      {/* Health Evaluation Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`p-3.5 rounded-2xl border transition-[background-color,border-color,color] duration-180 mb-4 ${
          current.healthStatus === 'green'
            ? 'bg-emerald-50/80 border-emerald-200/80 text-emerald-950 shadow-[0_1px_2px_rgba(16,185,129,0.05)]'
            : current.healthStatus === 'yellow'
            ? 'bg-amber-50/90 border-amber-200/80 text-amber-950 shadow-[0_1px_2px_rgba(245,158,11,0.05)]'
            : 'bg-rose-50/90 border-rose-200/80 text-rose-950 shadow-[0_1px_2px_rgba(244,63,94,0.05)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold mb-1">
          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
            {t.preview.diagnosticLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs whitespace-nowrap shrink-0 ${
              current.healthStatus === 'green'
                ? 'bg-emerald-600 text-white'
                : current.healthStatus === 'yellow'
                ? 'bg-amber-600 text-white'
                : 'bg-rose-600 text-white'
            }`}
          >
            {current.healthStatus === 'green' ? (
              <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>{current.healthTitle}</span>
          </span>
        </div>
        <p className="text-[11px] leading-relaxed opacity-90">{current.healthDesc}</p>
      </div>

      {/* 2x3 Metric Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5">
        <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 space-y-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            {t.preview.purchasePrice}
          </span>
          <span className="tabular-nums text-sm font-black text-slate-900">{formatCurrency(input.purchasePrice)}</span>
        </div>

        <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 space-y-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            {t.preview.annualNoi}
          </span>
          <span className="tabular-nums text-sm font-black text-slate-900"><span data-testid="base-noi">{formatCurrency(current.noi)}</span></span>
        </div>

        <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100/90 space-y-0.5 shadow-[inset_0_1px_1px_rgba(16,185,129,0.05)]">
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
            Cap Rate
          </span>
          <span className="tabular-nums text-sm font-black text-emerald-700"><span data-testid="base-cap-rate">{formatPercent(current.capRate)}</span></span>
        </div>

        <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 space-y-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Cash-on-Cash
          </span>
          <span className="tabular-nums text-sm font-black text-slate-900"><span data-testid="base-cash-on-cash">{formatPercent(current.cashOnCashReturn)}</span></span>
        </div>

        <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 space-y-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            {t.preview.dscrLabel}
          </span>
          <span
            className={`tabular-nums text-sm font-black ${
              current.dscr >= 1.25 ? 'text-emerald-600' : current.dscr >= 1.0 ? 'text-amber-600' : 'text-rose-600'
            }`}
          >
            <span data-testid="base-dscr">{current.dscr.toFixed(2)}x</span>
          </span>
          <span className="text-[10px] text-slate-500 block leading-tight">
            {t.preview.dscrFormula} {/* NOI ÷ Annual Debt */}
          </span>
        </div>

        <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 space-y-0.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              {t.preview.berLabel} {/* Break-Even Ratio (BER) */}
            </span>
            <span className="tabular-nums text-sm font-black text-slate-900"><span data-testid="base-ber">{formatPercent(current.breakEvenRatio)}</span></span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-200/50 mt-1 pt-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              {t.preview.beoLabel}
            </span>
            <span className="tabular-nums text-xs font-bold text-emerald-700"><span data-testid="base-beo">{formatPercent(current.breakEvenOccupancy)}</span></span>
          </div>
        </div>
      </div>

      {/* Direct, Accessible CTA Link Button */}
      <Link
        href={analyzerHref}
        aria-label={t.preview.ctaAria}
        className="active-press w-full min-h-[44px] inline-flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-[background-color,transform] duration-150 shadow-md focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none group/btn cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 group-hover/btn:text-white" aria-hidden="true" />
          <span>{t.preview.ctaText}</span>
        </span>
        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
      </Link>

      <figcaption className="sr-only">
        {t.preview.figcaption}
      </figcaption>
    </figure>
  );
}
