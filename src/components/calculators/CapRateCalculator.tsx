'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import Link from 'next/link';
import { formatCurrency, formatPercent, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { Calculator, TrendingUp, AlertCircle, Info, ArrowRight } from 'lucide-react';
import { CapRateVisualGauge } from './visuals/CapRateVisualGauge';
import { getUiTranslations } from '@/lib/translations';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  locale: string;
  defaultPrice?: number;
  defaultNoi?: number;
}

export function CapRateCalculator({ locale, defaultPrice, defaultNoi }: Props) {
  const t = getUiTranslations(locale);
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');

  const initialPrice = defaultPrice ?? 3850000;
  const initialNoi = defaultNoi ?? 269500;

  // Forward Mode state: Purchase Price + NOI -> Cap Rate
  const [purchasePrice, setPurchasePrice] = useState<number>(initialPrice);
  const [noi, setNoi] = useState<number>(initialNoi);

  // Reverse Mode state: NOI + Target Cap Rate -> Max Purchase Price
  const [targetCapRate, setTargetCapRate] = useState<number>(7.5);

  const loadExampleLabel = isZh
    ? `加载本页示例 (${formatCurrency(initialPrice)} / ${formatCurrency(initialNoi)} NOI)`
    : isEs
    ? `Cargar ejemplo de esta página (${formatCurrency(initialPrice)} / ${formatCurrency(initialNoi)} NOI)`
    : isPt
    ? `Carregar exemplo desta página (${formatCurrency(initialPrice)} / ${formatCurrency(initialNoi)} NOI)`
    : `Load Page Example (${formatCurrency(initialPrice)} / ${formatCurrency(initialNoi)} NOI)`;

  const universalFormulaNote = isZh
    ? '公式说明：本计算器采用通用 Cap Rate = 年 NOI ÷ 购买价格 公式，不内置特定资产类别的自动费用扣除模型。'
    : isEs
    ? 'Nota de fórmula: Esta calculadora aplica la fórmula universal Cap Rate = NOI Anual ÷ Precio de Compra; no aplica deducciones automáticas de gastos por tipo de activo.'
    : isPt
    ? 'Nota de fórmula: Esta calculadora aplica a fórmula universal Cap Rate = NOI Anual ÷ Preço de Compra; não aplica deduções automáticas de despesas por classe de ativo.'
    : 'Formula Note: This calculator applies the universal Cap Rate = Annual NOI ÷ Purchase Price formula and does not apply separate built-in asset expense models.';

  const isInitializedRef = useRef(false);

  const getStorageKey = () => {
    if (typeof window === 'undefined') return 'cre_cap_rate_inputs';
    const subpath = window.location.pathname.replace(/^\/(en|zh|es|pt)/, '');
    return `cre_cap_rate_inputs_${subpath}`;
  };

  // Restore from URL hash (highest priority) or sessionStorage on mount
  useEffect(() => {
    const applyInputs = () => {
      if (typeof window === 'undefined') return;
      let restoredFromHash = false;
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        const params = new URLSearchParams(hash);
        const p = params.get('price') || params.get('p');
        const n = params.get('noi') || params.get('n');
        const m = params.get('mode') || params.get('m');
        const tParam = params.get('target') || params.get('t');

        if (p && !isNaN(Number(p))) { setPurchasePrice(Number(p)); restoredFromHash = true; }
        if (n && !isNaN(Number(n))) { setNoi(Number(n)); restoredFromHash = true; }
        if (m === 'reverse' || m === 'forward') { setMode(m); restoredFromHash = true; }
        if (tParam && !isNaN(Number(tParam))) { setTargetCapRate(Number(tParam)); restoredFromHash = true; }
      }

      if (!restoredFromHash) {
        try {
          const saved = sessionStorage.getItem(getStorageKey());
          if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.price !== undefined && !isNaN(Number(parsed.price))) setPurchasePrice(Number(parsed.price));
            if (parsed.noi !== undefined && !isNaN(Number(parsed.noi))) setNoi(Number(parsed.noi));
            if (parsed.mode === 'reverse' || parsed.mode === 'forward') setMode(parsed.mode);
            if (parsed.target !== undefined && !isNaN(Number(parsed.target))) setTargetCapRate(Number(parsed.target));
          }
        } catch {
          // ignore
        }
      }
      isInitializedRef.current = true;
    };

    const timer = setTimeout(applyInputs, 0);
    window.addEventListener('hashchange', applyInputs);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', applyInputs);
    };
  }, []);

  // Sync state changes to sessionStorage
  useEffect(() => {
    if (!isInitializedRef.current) return;
    try {
      sessionStorage.setItem(getStorageKey(), JSON.stringify({
        price: purchasePrice,
        noi: noi,
        mode: mode,
        target: targetCapRate,
      }));
    } catch {
      // ignore
    }
  }, [purchasePrice, noi, mode, targetCapRate]);

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (mode === 'forward') {
      params.set('p', purchasePrice.toString());
      params.set('noi', noi.toString());
    } else {
      params.set('mode', 'reverse');
      params.set('noi', noi.toString());
      params.set('t', targetCapRate.toString());
      if (purchasePrice > 0) params.set('p', purchasePrice.toString());
    }
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [mode, purchasePrice, noi, targetCapRate]);

  useEffect(() => registerShareUrlBuilder(buildShareUrl), [buildShareUrl]);

  const handleShareDeal = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = buildShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // ignore
    }
  };

  const handleExportCsv = () => {
    const rows = mode === 'forward' ? [
      { metric: 'Mode', value: 'Forward (Calculate Cap Rate)' },
      { metric: 'Purchase Price', value: purchasePrice },
      { metric: 'Annual NOI', value: noi },
      { metric: 'Cap Rate', value: formatPercent(calculatedCapRate) },
    ] : [
      { metric: 'Mode', value: 'Reverse (Calculate Max Purchase Price)' },
      { metric: 'Annual NOI', value: noi },
      { metric: 'Target Cap Rate', value: `${targetCapRate}%` },
      { metric: 'Max Allowable Purchase Price', value: calculatedMaxPrice },
      { metric: 'Underlying Asking Price', value: purchasePrice },
      { metric: 'Difference', value: priceDifference },
    ];
    const csv = generateCalculatorCsv('Cap Rate Calculator', rows, locale);
    downloadCsv(`cap-rate-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSaveDeal = () => {
    const summary = mode === 'forward'
      ? `Cap Rate: ${formatPercent(calculatedCapRate)} (Price: ${formatCurrency(purchasePrice)}, NOI: ${formatCurrency(noi)})`
      : `Max Price: ${formatCurrency(calculatedMaxPrice)} (Target Cap: ${targetCapRate}%, NOI: ${formatCurrency(noi)})`;
    saveCalculationToLocal('cap_rate', 'Cap Rate Calculator', summary, {
      mode,
      purchasePrice,
      noi,
      targetCapRate,
      result: mode === 'forward' ? calculatedCapRate : calculatedMaxPrice,
    });
  };

  // Calculations
  const calculatedCapRate = purchasePrice > 0 ? (noi / purchasePrice) * 100 : 0;
  const calculatedMaxPrice = targetCapRate > 0 ? (noi / (targetCapRate / 100)) : 0;
  const priceDifference = calculatedMaxPrice - purchasePrice;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-12">
      {/* Header / Mode Switcher */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-2 whitespace-nowrap">
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            {t.capRateCalc.interactiveBadge}
          </div>
          <h2 className="text-xl md:text-2xl font-bold">
            {t.capRateCalc.title}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {t.capRateCalc.subtitle}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700/80 self-start md:self-auto" role="group" aria-label={t.capRateCalc.modeGroupAria}>
          <button
            type="button"
            aria-pressed={mode === 'forward'}
            onClick={() => setMode('forward')}
            className={`px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs md:text-sm font-semibold rounded-lg whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-150 ease-out active-press ${
              mode === 'forward'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.capRateCalc.modeForward}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'reverse'}
            onClick={() => setMode('reverse')}
            className={`px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs md:text-sm font-semibold rounded-lg whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-150 ease-out active-press ${
              mode === 'reverse'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.capRateCalc.modeReverse}
          </button>
        </div>
      </div>

      {/* Calculator Body */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <span className="text-xs text-slate-600">{universalFormulaNote}</span>
            <button
              type="button"
              data-testid="load-page-example-btn"
              onClick={() => {
                setMode('forward');
                setPurchasePrice(initialPrice);
                setNoi(initialNoi);
                try {
                  sessionStorage.setItem(getStorageKey(), JSON.stringify({
                    price: initialPrice,
                    noi: initialNoi,
                    mode: 'forward',
                    target: 7.5,
                  }));
                } catch {
                  // ignore
                }
              }}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition-colors shrink-0"
            >
              {loadExampleLabel}
            </button>
          </div>
          {mode === 'forward' ? (
            <>
              {/* Purchase Price Input */}
              <div>
                <label htmlFor="caprate-price-input" className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.capRateCalc.priceLabel}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="caprate-price-input"
                    type="text"
                    inputMode="numeric"
                    value={formatNumberWithCommas(purchasePrice)}
                    onChange={(e) => setPurchasePrice(parseNumberInput(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 text-slate-900 font-semibold tabular-nums focus:outline-none"
                    placeholder="2,400,000"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[1000000, 2400000, 5000000, 10000000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPurchasePrice(val)}
                      className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium px-2.5 py-1 rounded-md transition-[background-color,transform] duration-150 ease-out active-press tabular-nums"
                    >
                      {formatCurrency(val)}
                    </button>
                  ))}
                </div>
              </div>

              {/* NOI Input */}
              <div>
                <label htmlFor="caprate-noi-input" className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.capRateCalc.noiLabel}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="caprate-noi-input"
                    type="text"
                    inputMode="numeric"
                    aria-describedby="caprate-noi-help"
                    value={formatNumberWithCommas(noi)}
                    onChange={(e) => setNoi(parseNumberInput(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 text-slate-900 font-semibold tabular-nums focus:outline-none"
                    placeholder="168,000"
                  />
                </div>
                <div
                  id="caprate-noi-help"
                  data-testid="caprate-noi-helper"
                  className="text-xs text-slate-600 mt-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-1.5"
                >
                  <p className="flex items-start gap-1.5 leading-relaxed">
                    <Info className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {t.capRateCalc.noiHelp}
                    </span>
                  </p>
                  <p className="pl-5">
                    <Link
                      href={`/${locale}/calculators/noi/`}
                      className="text-emerald-700 hover:text-emerald-600 font-semibold underline underline-offset-2 inline-flex items-center gap-1"
                    >
                      <span>{t.capRateCalc.noiHelpLink} {/* How to calculate NOI 不知道如何计算 NOI？用 NOI 计算器分步算出 */}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* NOI Input */}
              <div>
                <label htmlFor="caprate-noi-reverse-input" className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.capRateCalc.noiLabel}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="caprate-noi-reverse-input"
                    type="text"
                    inputMode="numeric"
                    aria-describedby="caprate-noi-reverse-help"
                    value={formatNumberWithCommas(noi)}
                    onChange={(e) => setNoi(parseNumberInput(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 text-slate-900 font-semibold tabular-nums focus:outline-none"
                    placeholder="168,000"
                  />
                </div>
                <div
                  id="caprate-noi-reverse-help"
                  className="text-xs text-slate-600 mt-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-1.5"
                >
                  <p className="flex items-start gap-1.5 leading-relaxed">
                    <Info className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {t.capRateCalc.noiHelp}
                    </span>
                  </p>
                  <p className="pl-5">
                    <Link
                      href={`/${locale}/calculators/noi/`}
                      className="text-emerald-700 hover:text-emerald-600 font-semibold underline underline-offset-2 inline-flex items-center gap-1"
                    >
                      <span>{t.capRateCalc.noiHelpLink} {/* How to calculate NOI 不知道如何计算 NOI？用 NOI 计算器分步算出 */}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </p>
                </div>
              </div>

              {/* Target Cap Rate Input */}
              <div>
                <label htmlFor="caprate-target-input" className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.capRateCalc.targetCapRateLabel}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden">
                  <input
                    id="caprate-target-input"
                    type="number"
                    step="0.1"
                    value={targetCapRate || ''}
                    onChange={(e) => setTargetCapRate(parseFloat(e.target.value) || 0)}
                    className="w-full pl-4 pr-8 py-3 text-slate-900 font-semibold focus:outline-none"
                    placeholder="7.5"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">%</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[5.0, 6.0, 7.0, 7.5, 8.5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTargetCapRate(val)}
                      className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium px-2.5 py-1 rounded-md transition-[background-color,transform] duration-150 ease-out active-press tabular-nums"
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Current Listing Price for Comparison */}
              <div>
                <label htmlFor="caprate-listing-input" className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.capRateCalc.listingPriceLabel}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="caprate-listing-input"
                    type="text"
                    inputMode="numeric"
                    value={formatNumberWithCommas(purchasePrice)}
                    onChange={(e) => setPurchasePrice(parseNumberInput(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 text-slate-900 font-semibold tabular-nums focus:outline-none"
                    placeholder="2,400,000"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.capRateCalc.summaryTitle}
              </h3>
              <CalculatorActionBar
                locale={locale}
                onExportCsv={handleExportCsv}
                onSave={handleSaveDeal}
                onShare={handleShareDeal}
              />
            </div>

            {mode === 'forward' ? (
              <div className="space-y-6">
                <div aria-live="polite">
                  <span className="text-sm font-medium text-slate-600">
                    {t.capRateCalc.capRateResultLabel}
                  </span>
                  <div data-testid="cap-rate-result" className="text-4xl md:text-5xl font-black text-emerald-600 mt-1 tabular-nums">
                    {formatPercent(calculatedCapRate)}
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2 text-sm text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t.capRateCalc.purchasePriceRow}</span>
                    <span className="font-semibold tabular-nums">{formatCurrency(purchasePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t.capRateCalc.annualNoiRow}</span>
                    <span className="font-semibold tabular-nums">{formatCurrency(noi)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t.capRateCalc.monthlyNoiRow}</span>
                    <span className="font-semibold tabular-nums">{formatCurrency(noi / 12)}</span>
                  </div>
                </div>

                {/* Cap Rate Visual Range Gauge */}
                <CapRateVisualGauge
                  capRate={calculatedCapRate}
                  purchasePrice={purchasePrice}
                  noi={noi}
                  locale={locale}
                />

                {/* Benchmark Insight */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 flex items-start gap-2.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">{t.capRateCalc.marketInsightTitle} </span>
                    {calculatedCapRate >= 7.5
                      ? t.capRateCalc.marketInsightHigh
                      : calculatedCapRate >= 5.5
                      ? t.capRateCalc.marketInsightCorePlus
                      : t.capRateCalc.marketInsightPrime}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div aria-live="polite">
                  <span className="text-sm font-medium text-slate-600">
                    {t.capRateCalc.maxPriceLabel}
                  </span>
                  <div className="text-3xl md:text-4xl font-black text-emerald-600 mt-1 tabular-nums">
                    {formatCurrency(calculatedMaxPrice)}
                  </div>
                </div>

                {purchasePrice > 0 && (
                  <div className="border-t border-slate-200 pt-4 space-y-2 text-sm text-slate-700">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.capRateCalc.listingPriceRow}</span>
                      <span className="font-semibold tabular-nums">{formatCurrency(purchasePrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.capRateCalc.differenceRow}</span>
                      <span className={`font-bold tabular-nums ${priceDifference < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                        {priceDifference < 0
                          ? `${t.capRateCalc.overpricedBy}${formatCurrency(Math.abs(priceDifference))}`
                          : `${t.capRateCalc.underpricedBy}${formatCurrency(priceDifference)}`}
                      </span>
                    </div>
                  </div>
                )}

                <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    {t.capRateCalc.targetAlert(targetCapRate, formatCurrency(calculatedMaxPrice))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {noi > 0 && (mode === 'forward' ? calculatedCapRate : targetCapRate) > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-200/80 space-y-2.5" data-testid="cap-rate-sensitivity-table">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  {isZh
                    ? '不同 Cap Rate 下的隐含物业价值敏感性表'
                    : isEs
                    ? 'Tabla de Sensibilidad: Valor Implícito por Cap Rate'
                    : isPt
                    ? 'Tabela de Sensibilidade: Valor Implícito por Cap Rate'
                    : 'Implied Property Value Sensitivity by Cap Rate'}
                </h4>
                <span className="text-[11px] text-slate-500">
                  {isZh
                    ? '纯算术推导（NOI ÷ Cap Rate），非估值预测'
                    : isEs
                    ? 'Derivación aritmética pura de su NOI — no es tasación ni pronóstico'
                    : isPt
                    ? 'Derivação aritmética pura do seu NOI — não é avaliação nem previsão'
                    : 'Pure arithmetic derivation from your NOI — not an appraisal or forecast'}
                </span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3 font-bold">Cap Rate</th>
                      <th className="py-2 px-3 font-bold">
                        {isZh ? '隐含价值 (NOI ÷ Cap Rate)' : isEs ? 'Valor Implícito' : isPt ? 'Valor Implícito' : 'Implied Value'}
                      </th>
                      <th className="py-2 px-3 font-bold">
                        {isZh ? '较当前价格差额' : isEs ? 'Δ vs. Precio Actual' : isPt ? 'Δ vs. Preço Atual' : 'Δ vs. Current Price'}
                      </th>
                      <th className="py-2 px-3 font-bold text-right">Δ %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {[-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75]
                      .map((delta) => {
                        const baseCap = mode === 'forward' ? calculatedCapRate : targetCapRate;
                        const rowCap = Number((baseCap + delta).toFixed(2));
                        if (rowCap < 0.25) return null;
                        const impliedVal = noi / (rowCap / 100);
                        const refPrice = purchasePrice > 0 ? purchasePrice : noi / (baseCap / 100);
                        const diff = impliedVal - refPrice;
                        const diffPct = refPrice > 0 ? (diff / refPrice) * 100 : 0;
                        const isBase = delta === 0;
                        return (
                          <tr key={delta} className={isBase ? 'bg-emerald-50/80 font-bold text-emerald-950' : 'text-slate-700'}>
                            <td className="py-2 px-3">
                              {formatPercent(rowCap)}
                              {isBase && (
                                <span className="ml-1.5 text-[10px] font-bold uppercase text-emerald-700">
                                  ({isZh ? '当前' : isEs ? 'Actual' : isPt ? 'Atual' : 'Applied'})
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3">{formatCurrency(impliedVal)}</td>
                            <td className={`py-2 px-3 ${diff > 0.5 ? 'text-emerald-700' : diff < -0.5 ? 'text-rose-600' : 'text-slate-600'}`}>
                              {Math.abs(diff) < 1 ? '$0' : `${diff > 0 ? '+' : '-'}${formatCurrency(Math.abs(diff))}`}
                            </td>
                            <td className={`py-2 px-3 text-right ${diffPct > 0.05 ? 'text-emerald-700' : diffPct < -0.05 ? 'text-rose-600' : 'text-slate-600'}`}>
                              {Math.abs(diffPct) < 0.05 ? '0.0%' : `${diffPct > 0 ? '+' : ''}${diffPct.toFixed(1)}%`}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-500">
              {t.capRateCalc.nextStepLabel}
            </span>
            <Link
              href={`/${locale}/tools/deal-analyzer/`}
              className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-2 inline-flex items-center gap-1 active-press"
            >
              <span>{t.capRateCalc.nextStepCta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
