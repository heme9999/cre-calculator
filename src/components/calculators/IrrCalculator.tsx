'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import Link from 'next/link';
import { formatCurrency, formatNumberWithCommas } from '@/lib/utils';
import { Calculator, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';
import { solveIrr } from '@/lib/irrCalculations';

interface Props {
  locale: string;
}

function parseSignedInteger(val: string): number {
  const cleaned = val.replace(/[^0-9-]/g, '');
  if (!cleaned || cleaned === '-') return 0;
  const parsed = parseInt(cleaned, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatSignedCurrency(val: number): string {
  const abs = formatCurrency(Math.abs(val));
  return val < 0 ? `-${abs}` : abs;
}

export function IrrCalculator({ locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  // Hypothetical worked example defaults: $100,000 outlay, $8,000/yr Y1-Y5, $120,000 sale -> 11.20% IRR
  const [initialInvestment, setInitialInvestment] = useState<number>(100000);
  const [cf1, setCf1] = useState<number>(8000);
  const [cf2, setCf2] = useState<number>(8000);
  const [cf3, setCf3] = useState<number>(8000);
  const [cf4, setCf4] = useState<number>(8000);
  const [cf5, setCf5] = useState<number>(8000);
  const [saleProceeds, setSaleProceeds] = useState<number>(120000);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      try {
        const params = new URLSearchParams(hash);
        const pInv = params.get('inv');
        const pCf1 = params.get('cf1');
        const pCf2 = params.get('cf2');
        const pCf3 = params.get('cf3');
        const pCf4 = params.get('cf4');
        const pCf5 = params.get('cf5');
        const pSale = params.get('sale');
        if (pInv && !isNaN(Number(pInv))) setInitialInvestment(Number(pInv));
        if (pCf1 && !isNaN(Number(pCf1))) setCf1(Number(pCf1));
        if (pCf2 && !isNaN(Number(pCf2))) setCf2(Number(pCf2));
        if (pCf3 && !isNaN(Number(pCf3))) setCf3(Number(pCf3));
        if (pCf4 && !isNaN(Number(pCf4))) setCf4(Number(pCf4));
        if (pCf5 && !isNaN(Number(pCf5))) setCf5(Number(pCf5));
        if (pSale && !isNaN(Number(pSale))) setSaleProceeds(Number(pSale));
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
      inv: initialInvestment.toString(),
      cf1: cf1.toString(),
      cf2: cf2.toString(),
      cf3: cf3.toString(),
      cf4: cf4.toString(),
      cf5: cf5.toString(),
      sale: saleProceeds.toString(),
    });
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [initialInvestment, cf1, cf2, cf3, cf4, cf5, saleProceeds]);

  useEffect(() => registerShareUrlBuilder(buildShareUrl), [buildShareUrl]);

  const result = useMemo(
    () => solveIrr(initialInvestment, [cf1, cf2, cf3, cf4, cf5], saleProceeds),
    [initialInvestment, cf1, cf2, cf3, cf4, cf5, saleProceeds]
  );

  const formattedIrr =
    result.status === 'ok' && result.irrPercent !== null
      ? `${result.irrPercent.toFixed(2)}%`
      : '—';

  const errorNote = (() => {
    if (result.status === 'ok') return null;
    if (result.status === 'invalid_initial') {
      return isZh
        ? '没有唯一的 IRR（初始投入必须大于 $0）。'
        : isEs
        ? 'No unique IRR for these cash flows — la inversión inicial debe ser mayor que $0.'
        : isPt
        ? 'No unique IRR for these cash flows — o investimento inicial deve ser maior que $0.'
        : 'No unique IRR for these cash flows — initial investment must be greater than $0.';
    }
    if (result.status === 'multiple_irr') {
      return isZh
        ? '这些现金流没有唯一的 IRR（现金流正负号多次变化，可能存在多个解）。'
        : isEs
        ? 'No unique IRR for these cash flows — múltiples cambios de signo pueden producir más de una TIR.'
        : isPt
        ? 'No unique IRR for these cash flows — múltiplas mudanças de sinal podem gerar mais de uma TIR.'
        : 'No unique IRR for these cash flows — multiple sign changes can produce more than one IRR.';
    }
    return isZh
      ? '这些现金流没有唯一的 IRR（无正负号变化或无法收敛）。'
      : isEs
      ? 'No unique IRR for these cash flows — sin cambio de signo neto o sin convergencia.'
      : isPt
      ? 'No unique IRR for these cash flows — sem mudança de sinal ou sem convergência.'
      : 'No unique IRR for these cash flows — cash flows must switch from negative to positive to solve a unique IRR.';
  })();

  const cfFields = [
    { id: 'irr-cf-1', year: 1, value: cf1, setter: setCf1 },
    { id: 'irr-cf-2', year: 2, value: cf2, setter: setCf2 },
    { id: 'irr-cf-3', year: 3, value: cf3, setter: setCf3 },
    { id: 'irr-cf-4', year: 4, value: cf4, setter: setCf4 },
    { id: 'irr-cf-5', year: 5, value: cf5, setter: setCf5 },
  ];

  const handleExportCsv = () => {
    const rows = [
      ...result.schedule.map((row) => ({
        metric: `Year ${row.year} Cash Flow`,
        value: row.cashFlow,
      })),
      { metric: 'Total Cash Received', value: result.totalCashReceived },
      { metric: 'Total Profit', value: result.totalProfit },
      { metric: '5-Year IRR', value: formattedIrr },
    ];
    const csv = generateCalculatorCsv('Commercial Real Estate IRR Calculator', rows, locale);
    downloadCsv(`irr-calculator-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSave = () => {
    const summary = `IRR: ${formattedIrr} (Total Profit: ${formatSignedCurrency(result.totalProfit)})`;
    saveCalculationToLocal('irr_calculator', 'IRR Calculator', summary, {
      initialInvestment,
      cf1,
      cf2,
      cf3,
      cf4,
      cf5,
      saleProceeds,
      irrPercent: result.irrPercent,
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
            {isZh ? '5 年期 IRR 测算工具' : isEs ? 'Herramienta Interactiva TIR (IRR)' : isPt ? 'Ferramenta Interativa TIR (IRR)' : '5-Year IRR Tool'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold">
            {isZh ? '5 年期内部收益率 (IRR) 计算器' : isEs ? 'Calculadora de TIR (IRR) a 5 Años' : isPt ? 'Calculadora de TIR (IRR) em 5 Anos' : '5-Year Internal Rate of Return (IRR) Calculator'}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isZh
              ? '输入初始自有资金、1–5 年年度净现金流与第 5 年末卖出净所得，求解年化 IRR。'
              : isEs
              ? 'Ingrese inversión inicial, flujos anuales de los años 1–5 y venta neta en el año 5.'
              : isPt
              ? 'Informe o aporte inicial, fluxos anuais dos anos 1–5 e valor líquido de venda no ano 5.'
              : 'Enter initial equity outlay, Years 1–5 operating cash flows, and Year-5 exit sale proceeds.'}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div>
              <label htmlFor="irr-initial-investment" className="block text-xs font-semibold text-slate-700 mb-1">
                {isZh ? '初始自有资金投入 (t = 0, $)' : isEs ? 'Inversión Inicial de Capital (t = 0, $)' : isPt ? 'Investimento Inicial de Capital (t = 0, $)' : 'Initial Equity Investment (t = 0) ($)'}
              </label>
              <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                <input
                  id="irr-initial-investment"
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(initialInvestment)}
                  onChange={(e) => setInitialInvestment(Math.max(0, parseSignedInteger(e.target.value)))}
                  className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cfFields.map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-xs font-semibold text-slate-600 mb-1">
                    {isZh ? `第 ${f.year} 年经营现金流 ($)` : isEs ? `Flujo de Caja Año ${f.year} ($)` : isPt ? `Fluxo de Caixa Ano ${f.year} ($)` : `Year ${f.year} Cash Flow ($)`}
                  </label>
                  <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                    <input
                      id={f.id}
                      type="text"
                      inputMode="numeric"
                      value={f.value < 0 ? `-${formatNumberWithCommas(Math.abs(f.value))}` : formatNumberWithCommas(f.value)}
                      onChange={(e) => f.setter(parseSignedInteger(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
              ))}

              <div>
                <label htmlFor="irr-sale-proceeds" className="block text-xs font-semibold text-slate-700 mb-1">
                  {isZh ? '第 5 年末卖出净所得 ($)' : isEs ? 'Producto Neto de Venta Año 5 ($)' : isPt ? 'Produto Líquido da Venda Ano 5 ($)' : 'Sale Proceeds (End of Year 5) ($)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="irr-sale-proceeds"
                    type="text"
                    inputMode="numeric"
                    value={saleProceeds < 0 ? `-${formatNumberWithCommas(Math.abs(saleProceeds))}` : formatNumberWithCommas(saleProceeds)}
                    onChange={(e) => setSaleProceeds(parseSignedInteger(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cash Flow Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-xs text-left" data-testid="irr-schedule-table">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4 font-bold">{isZh ? '年份' : isEs ? 'Año' : isPt ? 'Ano' : 'Year'}</th>
                  <th className="py-2.5 px-4 font-bold text-right">{isZh ? '净现金流' : isEs ? 'Flujo de Caja' : isPt ? 'Fluxo de Caixa' : 'Cash Flow'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {result.schedule.map((row) => (
                  <tr key={row.year} className={row.year === 0 ? 'bg-slate-50/70' : row.year === 5 ? 'bg-emerald-50/50 font-semibold' : ''}>
                    <td className="py-2 px-4 text-slate-700">
                      {row.year === 0
                        ? (isZh ? '第 0 年（初始投入）' : isEs ? 'Año 0 (Inversión Inicial)' : isPt ? 'Ano 0 (Investimento Inicial)' : 'Year 0 (Initial Outlay)')
                        : row.year === 5
                        ? (isZh ? '第 5 年（含卖出所得）' : isEs ? 'Año 5 (incl. Venta)' : isPt ? 'Ano 5 (incl. Venda)' : 'Year 5 (incl. Sale Proceeds)')
                        : (isZh ? `第 ${row.year} 年` : isEs ? `Año ${row.year}` : isPt ? `Ano ${row.year}` : `Year ${row.year}`)}
                    </td>
                    <td className={`py-2 px-4 text-right font-semibold ${row.cashFlow < 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {formatSignedCurrency(row.cashFlow)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? 'IRR 回报汇总' : isEs ? 'Resumen de TIR (IRR)' : isPt ? 'Resumo de TIR (IRR)' : 'IRR Summary'}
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
                {isZh ? '5 年期内部收益率 (IRR)' : isEs ? 'Tasa Interna de Retorno (IRR)' : isPt ? 'Taxa Interna de Retorno (IRR)' : 'Internal Rate of Return (IRR)'}
              </span>
              <div data-testid="irr-result" className="text-4xl md:text-5xl font-black text-emerald-600 mt-1 tabular-nums">
                {formattedIrr}
              </div>
              {errorNote && (
                <p data-testid="irr-error-note" className="mt-3 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{errorNote}</span>
                </p>
              )}
            </div>

            <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {isZh ? '收回现金总额:' : isEs ? 'Efectivo Total Recibido:' : isPt ? 'Caixa Total Recebido:' : 'Total Cash Received:'}
                </span>
                <span data-testid="irr-total-received" className="font-bold text-slate-900 tabular-nums">
                  {formatSignedCurrency(result.totalCashReceived)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {isZh ? '总利润 (净赚):' : isEs ? 'Ganancia Total:' : isPt ? 'Lucro Total:' : 'Total Profit:'}
                </span>
                <span data-testid="irr-total-profit" className={`font-bold tabular-nums ${result.totalProfit < 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                  {formatSignedCurrency(result.totalProfit)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2 text-xs">
            <div className="font-bold flex items-center gap-1.5 text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{isZh ? '下一步承销核对' : isEs ? 'Siguiente Paso' : isPt ? 'Próximo Passo' : 'Compare With Year-1 Yield'}</span>
            </div>
            <Link
              href={`/${locale}/calculators/cash-on-cash/`}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition text-slate-200 hover:text-white"
            >
              <span>{isZh ? '查看首年 Cash-on-Cash Return' : isEs ? 'Abrir Calculadora Cash-on-Cash' : isPt ? 'Abrir Calculadora Cash-on-Cash' : 'Open Cash-on-Cash Calculator'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
