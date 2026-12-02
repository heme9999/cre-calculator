'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import Link from 'next/link';
import { formatCurrency, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { Calculator, TrendingUp, ArrowRight } from 'lucide-react';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  locale: string;
}

export function YieldOnCostCalculator({ locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  // Hypothetical worked example defaults: $240,000 stabilized NOI, $3,000,000 total cost -> 8.00% YoC; marketCapRate blank by default
  const [stabilizedNoi, setStabilizedNoi] = useState<number>(240000);
  const [acquisitionCost, setAcquisitionCost] = useState<number>(2200000);
  const [renovationCapex, setRenovationCapex] = useState<number>(650000);
  const [carryCosts, setCarryCosts] = useState<number>(150000);
  const [marketCapRateInput, setMarketCapRateInput] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      try {
        const params = new URLSearchParams(hash);
        const pNoi = params.get('noi');
        const pAcq = params.get('acq');
        const pCapex = params.get('capex');
        const pCarry = params.get('carry');
        const pMcap = params.get('mcap');
        if (pNoi && !isNaN(Number(pNoi))) setStabilizedNoi(Number(pNoi));
        if (pAcq && !isNaN(Number(pAcq))) setAcquisitionCost(Number(pAcq));
        if (pCapex && !isNaN(Number(pCapex))) setRenovationCapex(Number(pCapex));
        if (pCarry && !isNaN(Number(pCarry))) setCarryCosts(Number(pCarry));
        if (pMcap !== null) setMarketCapRateInput(pMcap);
      } catch {
        // ignore
      }
    };
    const timer = setTimeout(applyHash, 0);
    window.addEventListener('hashchange', applyHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', applyHash);
    };
  }, []);

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams({
      noi: stabilizedNoi.toString(),
      acq: acquisitionCost.toString(),
      capex: renovationCapex.toString(),
      carry: carryCosts.toString(),
    });
    if (marketCapRateInput.trim() !== '') {
      params.set('mcap', marketCapRateInput.trim());
    }
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [stabilizedNoi, acquisitionCost, renovationCapex, carryCosts, marketCapRateInput]);

  useEffect(() => registerShareUrlBuilder(buildShareUrl), [buildShareUrl]);

  const totalProjectCost = acquisitionCost + renovationCapex + carryCosts;
  const yieldOnCost = totalProjectCost > 0 ? (stabilizedNoi / totalProjectCost) * 100 : null;

  const hasMarketCapRate = marketCapRateInput.trim() !== '' && !Number.isNaN(Number(marketCapRateInput));
  const marketCapRate = hasMarketCapRate ? Number(marketCapRateInput) : null;
  const spreadPp =
    yieldOnCost !== null && marketCapRate !== null ? yieldOnCost - marketCapRate : null;

  const formattedYoc = yieldOnCost !== null ? `${yieldOnCost.toFixed(2)}%` : '—';
  const formattedSpread =
    spreadPp !== null
      ? `${spreadPp >= 0 ? '+' : ''}${spreadPp.toFixed(2)} ${isZh ? '个百分点' : isEs ? 'puntos porcentuales' : isPt ? 'pontos percentuais' : 'percentage points'}`
      : null;

  const handleExportCsv = () => {
    const rows = [
      { metric: 'Stabilized Annual NOI', value: stabilizedNoi },
      { metric: 'Acquisition Cost', value: acquisitionCost },
      { metric: 'Capital Expenditure / Renovation', value: renovationCapex },
      { metric: 'Carry / Other Costs', value: carryCosts },
      { metric: 'Total Project Cost', value: totalProjectCost },
      { metric: 'Yield on Cost', value: formattedYoc },
      ...(marketCapRate !== null ? [{ metric: 'Market Cap Rate', value: `${marketCapRate.toFixed(2)}%` }] : []),
      ...(formattedSpread !== null ? [{ metric: 'Spread vs. Market Cap Rate', value: formattedSpread }] : []),
    ];
    const csv = generateCalculatorCsv('Yield on Cost Calculator', rows, locale);
    downloadCsv(`yield-on-cost-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSave = () => {
    const summary = `YoC: ${formattedYoc} (Total Cost: ${formatCurrency(totalProjectCost)})`;
    saveCalculationToLocal('yield_on_cost', 'Yield on Cost Calculator', summary, {
      stabilizedNoi,
      acquisitionCost,
      renovationCapex,
      carryCosts,
      totalProjectCost,
      yieldOnCost,
      marketCapRate,
    });
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(buildShareUrl());
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-2 whitespace-nowrap">
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            {isZh ? '开发与增值改造收益率' : isEs ? 'Herramienta Yield on Cost' : isPt ? 'Ferramenta Yield on Cost' : 'Development & Value-Add Tool'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold">
            {isZh ? 'Yield on Cost (成本收益率) 计算器' : isEs ? 'Calculadora de Yield on Cost' : isPt ? 'Calculadora de Yield on Cost' : 'Yield on Cost Calculator'}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isZh
              ? '自动加总收购价、翻新资本支出与持有成本，测算稳定后 NOI 收益率与市场 Cap Rate 利差。'
              : isEs
              ? 'Sume compra, CapEx de renovación y costos de tenencia frente al NOI estabilizado.'
              : isPt
              ? 'Some aquisição, CapEx de reforma e custos de carregamento frente ao NOI estabilizado.'
              : 'Sum acquisition, renovation CapEx, and carry costs against stabilized NOI to measure development spread.'}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div>
              <label htmlFor="yoc-stabilized-noi" className="block text-xs font-semibold text-slate-700 mb-1">
                {isZh ? '稳定期年净营业收入 (Stabilized NOI, $)' : isEs ? 'NOI Anual Estabilizado ($)' : isPt ? 'NOI Anual Estabilizado ($)' : 'Stabilized Annual NOI ($)'}
              </label>
              <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                <input
                  id="yoc-stabilized-noi"
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(stabilizedNoi)}
                  onChange={(e) => setStabilizedNoi(Math.max(0, parseNumberInput(e.target.value)))}
                  className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="yoc-acquisition-cost" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '收购成本 ($)' : isEs ? 'Costo de Adquisición ($)' : isPt ? 'Custo de Aquisição ($)' : 'Acquisition Cost ($)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="yoc-acquisition-cost"
                    type="text"
                    inputMode="numeric"
                    value={formatNumberWithCommas(acquisitionCost)}
                    onChange={(e) => setAcquisitionCost(Math.max(0, parseNumberInput(e.target.value)))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="yoc-renovation-capex" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '资本开支 / 翻新 ($)' : isEs ? 'CapEx / Renovación ($)' : isPt ? 'CapEx / Reforma ($)' : 'CapEx / Renovation ($)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="yoc-renovation-capex"
                    type="text"
                    inputMode="numeric"
                    value={formatNumberWithCommas(renovationCapex)}
                    onChange={(e) => setRenovationCapex(Math.max(0, parseNumberInput(e.target.value)))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="yoc-carry-costs" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '持有 / 其他费用 ($)' : isEs ? 'Mantenimiento / Otros ($)' : isPt ? 'Carregamento / Outros ($)' : 'Carry / Other Costs ($)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="yoc-carry-costs"
                    type="text"
                    inputMode="numeric"
                    value={formatNumberWithCommas(carryCosts)}
                    onChange={(e) => setCarryCosts(Math.max(0, parseNumberInput(e.target.value)))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="yoc-market-cap-rate" className="block text-xs font-semibold text-slate-700 mb-1">
                {isZh ? '市场 Cap Rate（可选，输入后显示利差 %）' : isEs ? 'Cap Rate de Mercado (Opcional, %)' : isPt ? 'Cap Rate de Mercado (Opcional, %)' : 'Market Cap Rate (Optional, %)'}
              </label>
              <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white max-w-xs">
                <input
                  id="yoc-market-cap-rate"
                  type="number"
                  step="0.01"
                  min="0"
                  value={marketCapRateInput}
                  onChange={(e) => setMarketCapRateInput(e.target.value)}
                  placeholder="6.50"
                  className="w-full pl-3 pr-7 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? '成本收益率测算结果' : isEs ? 'Resultado Yield on Cost' : isPt ? 'Resultado Yield on Cost' : 'Yield on Cost Summary'}
              </h3>
              <CalculatorActionBar
                locale={locale}
                onExportCsv={handleExportCsv}
                onSave={handleSave}
                onShare={handleShare}
              />
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-5" aria-live="polite">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? 'Yield on Cost (成本收益率)' : 'Yield on Cost'}
              </span>
              <div data-testid="yoc-result" className="text-4xl md:text-5xl font-black text-emerald-600 mt-1 tabular-nums">
                {formattedYoc}
              </div>

              {formattedSpread !== null && (
                <div data-testid="yoc-spread" className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">
                    {isZh ? '相对市场 Cap Rate 利差:' : isEs ? 'Diferencial vs. Cap Rate:' : isPt ? 'Spread vs. Cap Rate:' : 'Spread vs. Market Cap Rate:'}
                  </span>
                  <span className={`font-bold tabular-nums ${spreadPp !== null && spreadPp >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {formattedSpread}
                  </span>
                </div>
              )}
            </div>

            {/* Total Project Cost & Breakdown */}
            <div className="space-y-2.5 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-800">
                  {isZh ? '总项目成本:' : isEs ? 'Costo Total del Proyecto:' : isPt ? 'Custo Total do Projeto:' : 'Total Project Cost:'}
                </span>
                <span data-testid="yoc-total-cost" className="text-slate-900 tabular-nums">{formatCurrency(totalProjectCost)}</span>
              </div>
              <div className="text-xs text-slate-500 pl-3 space-y-1 tabular-nums">
                <div className="flex justify-between">
                  <span>└ {isZh ? '收购成本:' : isEs ? 'Adquisición:' : isPt ? 'Aquisição:' : 'Acquisition Cost:'}</span>
                  <span>{formatCurrency(acquisitionCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>└ {isZh ? '资本开支 / 翻新:' : isEs ? 'CapEx / Renovación:' : isPt ? 'CapEx / Reforma:' : 'CapEx / Renovation:'}</span>
                  <span>{formatCurrency(renovationCapex)}</span>
                </div>
                <div className="flex justify-between">
                  <span>└ {isZh ? '持有 / 其他费用:' : isEs ? 'Mantenimiento / Otros:' : isPt ? 'Carregamento / Outros:' : 'Carry / Other Costs:'}</span>
                  <span>{formatCurrency(carryCosts)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2 text-xs">
            <div className="font-bold flex items-center gap-1.5 text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{isZh ? '关联估值工具' : isEs ? 'Herramientas Relacionadas' : isPt ? 'Ferramentas Relacionadas' : 'Compare Market Pricing'}</span>
            </div>
            <Link
              href={`/${locale}/calculators/cap-rate/`}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition text-slate-200 hover:text-white"
            >
              <span>{isZh ? '打开 Cap Rate 计算器' : isEs ? 'Abrir Calculadora de Cap Rate' : isPt ? 'Abrir Calculadora de Cap Rate' : 'Open Cap Rate Calculator'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
