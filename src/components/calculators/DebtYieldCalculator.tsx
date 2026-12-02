'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import Link from 'next/link';
import { formatCurrency, formatPercent, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { Calculator, ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  locale: string;
}

export function DebtYieldCalculator({ locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [noi, setNoi] = useState<number>(227200);
  const [loanAmount, setLoanAmount] = useState<number>(2100000);
  const [targetDebtYield, setTargetDebtYield] = useState<number>(10.0);
  const [propertyValue, setPropertyValue] = useState<number>(2800000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [amortYears, setAmortYears] = useState<number>(25);

  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        const params = new URLSearchParams(hash);
        const n = params.get('noi');
        const l = params.get('loan');
        const t = params.get('target');
        const m = params.get('mode');
        if (n && !isNaN(Number(n))) setNoi(Math.max(0, Number(n)));
        if (l && !isNaN(Number(l))) setLoanAmount(Math.max(0, Number(l)));
        if (t && !isNaN(Number(t))) setTargetDebtYield(Math.max(0.1, Number(t)));
        if (m === 'forward' || m === 'reverse') setMode(m);
      }
      isInitializedRef.current = true;
    };
    const timer = setTimeout(applyHash, 0);
    return () => clearTimeout(timer);
  }, []);

  // Forward Debt Yield = NOI / Loan Amount
  const debtYield = loanAmount > 0 ? (noi / loanAmount) * 100 : 0;
  // Reverse Max Loan = NOI / Target Debt Yield
  const maxLoanByDebtYield = targetDebtYield > 0 ? noi / (targetDebtYield / 100) : 0;

  const activeLoan = mode === 'forward' ? loanAmount : maxLoanByDebtYield;
  const impliedLtv = propertyValue > 0 && activeLoan > 0 ? (activeLoan / propertyValue) * 100 : 0;

  // Monthly & Annual Debt Service for DSCR comparison
  const r = interestRate / 100 / 12;
  const n = amortYears * 12;
  const monthlyPayment =
    activeLoan > 0 && n > 0
      ? r > 0
        ? (activeLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
        : activeLoan / n
      : 0;
  const annualDebtService = monthlyPayment * 12;
  const dscr = annualDebtService > 0 ? noi / annualDebtService : 0;

  const handleLoadExample = () => {
    setNoi(227200);
    setLoanAmount(2100000);
    setTargetDebtYield(10.0);
    setPropertyValue(2800000);
    setInterestRate(6.5);
    setAmortYears(25);
  };

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams({
      mode,
      noi: noi.toString(),
      loan: loanAmount.toString(),
      target: targetDebtYield.toString(),
    });
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [mode, noi, loanAmount, targetDebtYield]);

  useEffect(() => registerShareUrlBuilder(buildShareUrl), [buildShareUrl]);

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(buildShareUrl());
    } catch {
      // ignore
    }
  };

  const handleExportCsv = () => {
    const rows = [
      { metric: 'Mode', value: mode === 'forward' ? 'Debt Yield (NOI / Loan)' : 'Max Loan (NOI / Target DY)' },
      { metric: 'Annual NOI', value: noi },
      { metric: 'Loan Amount', value: Math.round(activeLoan) },
      { metric: 'Debt Yield', value: formatPercent(mode === 'forward' ? debtYield : targetDebtYield) },
      { metric: 'Implied LTV', value: formatPercent(impliedLtv) },
      { metric: 'Annual Debt Service', value: Math.round(annualDebtService) },
      { metric: 'DSCR', value: `${dscr.toFixed(2)}x` },
    ];
    const csv = generateCalculatorCsv('Debt Yield Calculator', rows, locale);
    downloadCsv(`debt-yield-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSave = () => {
    const summary =
      mode === 'forward'
        ? `Debt Yield: ${formatPercent(debtYield)} (NOI: ${formatCurrency(noi)}, Loan: ${formatCurrency(loanAmount)})`
        : `Max Loan: ${formatCurrency(maxLoanByDebtYield)} (Target DY: ${targetDebtYield}%, NOI: ${formatCurrency(noi)})`;
    saveCalculationToLocal('debt_yield', 'Debt Yield Calculator', summary, {
      mode,
      noi,
      loanAmount,
      targetDebtYield,
      propertyValue,
      interestRate,
      amortYears,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Mode Switcher Header */}
      <div className="bg-slate-900 text-white p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-400" />
          <span className="font-bold text-sm sm:text-base">
            {isZh
              ? '债务收益率 (Debt Yield) 测算器'
              : isEs
              ? 'Calculadora de Debt Yield'
              : isPt
              ? 'Calculadora de Debt Yield'
              : 'Commercial Debt Yield Calculator'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLoadExample}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 transition-colors cursor-pointer"
          >
            {isZh ? '加载 24 单元示例' : isEs ? 'Cargar Ejemplo' : isPt ? 'Carregar Exemplo' : 'Load 24-Unit Example'}
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs */}
        <div className="lg:col-span-6 space-y-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => setMode('forward')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mode === 'forward' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isZh
                ? '正向：算 Debt Yield'
                : isEs
                ? 'Calcular Debt Yield'
                : isPt
                ? 'Calcular Debt Yield'
                : 'Calculate Debt Yield'}
            </button>
            <button
              type="button"
              onClick={() => setMode('reverse')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mode === 'reverse' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isZh
                ? '反向：算最大贷款额'
                : isEs
                ? 'Préstamo Máximo por DY'
                : isPt
                ? 'Empréstimo Máximo por DY'
                : 'Size Max Loan by DY'}
            </button>
          </div>

          {/* Annual NOI */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {isZh ? '年度净营业收入 (NOI)' : isEs ? 'Ingreso Operativo Neto Anual (NOI)' : isPt ? 'Receita Operacional Líquida Anual (NOI)' : 'Annual Net Operating Income (NOI)'}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">$</span>
              <input
                type="text"
                inputMode="numeric"
                value={formatNumberWithCommas(noi)}
                onChange={(e) => setNoi(Math.max(0, parseNumberInput(e.target.value)))}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-semibold text-slate-900 text-sm"
              />
            </div>
          </div>

          {mode === 'forward' ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isZh ? '贷款本金金额 (Loan Amount)' : isEs ? 'Monto del Préstamo' : isPt ? 'Valor do Financiamento' : 'Loan Amount'}
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(loanAmount)}
                  onChange={(e) => setLoanAmount(Math.max(0, parseNumberInput(e.target.value)))}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-semibold text-slate-900 text-sm"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isZh ? '贷款机构最低 Debt Yield 门槛 (%)' : isEs ? 'Debt Yield Mínimo Objetivo (%)' : isPt ? 'Debt Yield Mínimo Alvo (%)' : 'Target Minimum Debt Yield (%)'}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.25"
                  min="1"
                  max="30"
                  value={targetDebtYield}
                  onChange={(e) => setTargetDebtYield(Math.max(0.1, Number(e.target.value) || 0))}
                  className="w-full pl-4 pr-8 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-semibold text-slate-900 text-sm"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">%</span>
              </div>
            </div>
          )}

          {/* Optional Comparison Context: Property Value, Rate, Amortization */}
          <div className="pt-3 border-t border-slate-100 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {isZh ? '同步对比 LTV 与 DSCR（选填）' : isEs ? 'Comparación Simultánea de LTV y DSCR' : isPt ? 'Comparação Simultânea de LTV e DSCR' : 'Side-by-Side LTV & DSCR Context'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {isZh ? '物业价格' : isEs ? 'Valor Propiedad' : isPt ? 'Valor do Imóvel' : 'Property Value'}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(propertyValue)}
                  onChange={(e) => setPropertyValue(Math.max(0, parseNumberInput(e.target.value)))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {isZh ? '年利率 (%)' : isEs ? 'Tasa (%)' : isPt ? 'Taxa (%)' : 'Rate (%)'}
                </label>
                <input
                  type="number"
                  step="0.125"
                  min="0"
                  max="25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {isZh ? '摊销 (年)' : isEs ? 'Amort. (años)' : isPt ? 'Amort. (anos)' : 'Amort (yrs)'}
                </label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={amortYears}
                  onChange={(e) => setAmortYears(Math.max(1, Number(e.target.value) || 25))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Results */}
        <div className="lg:col-span-6 bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? '测算结果摘要' : isEs ? 'Resumen de Resultados' : isPt ? 'Resumo dos Resultados' : 'Underwriting Summary'}
              </h3>
              <CalculatorActionBar
                locale={locale}
                onExportCsv={handleExportCsv}
                onSave={handleSave}
                onShare={handleShare}
              />
            </div>

            {mode === 'forward' ? (
              <div aria-live="polite">
                <span className="text-sm font-medium text-slate-600">
                  {isZh ? '债务收益率 (Debt Yield = NOI ÷ 贷款额)' : isEs ? 'Debt Yield (NOI ÷ Préstamo)' : isPt ? 'Debt Yield (NOI ÷ Financiamento)' : 'Debt Yield (NOI ÷ Loan Amount)'}
                </span>
                <div data-testid="debt-yield-result" className="text-4xl md:text-5xl font-black text-emerald-600 mt-1 tabular-nums">
                  {formatPercent(debtYield)}
                </div>
              </div>
            ) : (
              <div aria-live="polite">
                <span className="text-sm font-medium text-slate-600">
                  {isZh ? `按 ${targetDebtYield}% 门槛可贷上限` : isEs ? `Préstamo Máximo al ${targetDebtYield}% DY` : isPt ? `Empréstimo Máximo a ${targetDebtYield}% DY` : `Max Loan at ${targetDebtYield}% Debt Yield`}
                </span>
                <div data-testid="debt-yield-max-loan" className="text-3xl md:text-4xl font-black text-emerald-600 mt-1 tabular-nums">
                  {formatCurrency(maxLoanByDebtYield)}
                </div>
              </div>
            )}

            <div className="border-t border-slate-200 mt-5 pt-4 space-y-2.5 text-sm text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">{isZh ? '对应贷款本金' : isEs ? 'Monto del Préstamo' : isPt ? 'Valor do Empréstimo' : 'Sized Loan Amount'}</span>
                <span className="font-semibold tabular-nums">{formatCurrency(activeLoan)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{isZh ? '隐含 LTV (贷款成数)' : isEs ? 'LTV Implícito' : isPt ? 'LTV Implícito' : 'Implied LTV'}</span>
                <span className="font-semibold tabular-nums">{propertyValue > 0 ? formatPercent(impliedLtv) : '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{isZh ? '年还本付息 (ADS)' : isEs ? 'Servicio Anual de Deuda' : isPt ? 'Serviço Anual da Dívida' : 'Annual Debt Service'}</span>
                <span className="font-semibold tabular-nums">{formatCurrency(annualDebtService)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">DSCR (NOI ÷ ADS)</span>
                <span className="font-semibold tabular-nums">{dscr > 0 ? `${dscr.toFixed(2)}x` : '—'}</span>
              </div>
            </div>

            <div className="mt-5 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-950 flex items-start gap-2.5">
              {(mode === 'forward' ? debtYield : targetDebtYield) >= 9 ? (
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">
                {isZh
                  ? '提示：Debt Yield 不受利率或摊销年限影响，常被 CMBS 与过桥贷款机构用于防止低利率/长摊销期掩盖高杠杆风险。常见示意筛选区间为 8.5%–11.0%+（以具体贷款机构报价为准）。'
                  : isEs
                  ? 'Nota: El Debt Yield es independiente de la tasa de interés y el plazo de amortización; suele usarse en préstamos CMBS y puente para limitar el apalancamiento. Un rango ilustrativo habitual es 8.5%–11.0%+ según el activo.'
                  : isPt
                  ? 'Nota: O Debt Yield independe da taxa de juros e do prazo de amortização; é amplamente usado em CMBS e empréstimos-ponte para limitar a alavancagem. Faixas ilustrativas comuns ficam entre 8,5% e 11,0%+ conforme o ativo.'
                  : 'Note: Debt Yield is independent of interest rate and amortization, making it a pure unlevered lender risk check often used in CMBS and bridge lending (illustrative screening ranges commonly fall around 8.5%–11.0%+ depending on property type).'}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-500">
              {isZh ? '需要同时检验 DSCR 与 BER？' : isEs ? '¿Evaluar DSCR y BER juntos?' : isPt ? 'Testar DSCR e BER juntos?' : 'Test DSCR & BER together?'}
            </span>
            <Link
              href={`/${locale}/tools/deal-analyzer/`}
              className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-2 inline-flex items-center gap-1"
            >
              <span>Deal Analyzer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
