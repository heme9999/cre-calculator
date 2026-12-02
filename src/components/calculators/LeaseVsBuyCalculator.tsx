'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import { formatCurrency, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { calculateLoanDetails } from '@/lib/loanCalculations';
import { Calculator, ArrowRightLeft, Building, Key } from 'lucide-react';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  locale: string;
}

export function LeaseVsBuyCalculator({ locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  // Lease Inputs
  const [monthlyRent, setMonthlyRent] = useState<number>(10000);
  const [annualRentEscalation, setAnnualRentEscalation] = useState<number>(3.0);

  // Buy Inputs
  const [purchasePrice, setPurchasePrice] = useState<number>(1800000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(25);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const amortizationYears = 25;
  const [holdingYears, setHoldingYears] = useState<number>(10);
  const [annualAppreciation, setAnnualAppreciation] = useState<number>(3.0);
  const [sellingCostPercent, setSellingCostPercent] = useState<number>(5.0);

  const isInitializedRef = useRef(false);

  const getStorageKey = () => {
    if (typeof window === 'undefined') return 'cre_lease_vs_buy_inputs';
    const subpath = window.location.pathname.replace(/^\/(en|zh|es|pt)/, '');
    return `cre_lease_vs_buy_inputs_${subpath}`;
  };

  useEffect(() => {
    const applyInputs = () => {
      if (typeof window === 'undefined') return;
      try {
        const saved = sessionStorage.getItem(getStorageKey());
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.monthlyRent !== undefined && !isNaN(Number(parsed.monthlyRent))) setMonthlyRent(Number(parsed.monthlyRent));
          if (parsed.annualRentEscalation !== undefined && !isNaN(Number(parsed.annualRentEscalation))) setAnnualRentEscalation(Number(parsed.annualRentEscalation));
          if (parsed.purchasePrice !== undefined && !isNaN(Number(parsed.purchasePrice))) setPurchasePrice(Number(parsed.purchasePrice));
          if (parsed.downPaymentPercent !== undefined && !isNaN(Number(parsed.downPaymentPercent))) setDownPaymentPercent(Number(parsed.downPaymentPercent));
          if (parsed.interestRate !== undefined && !isNaN(Number(parsed.interestRate))) setInterestRate(Number(parsed.interestRate));
          if (parsed.holdingYears !== undefined && !isNaN(Number(parsed.holdingYears))) setHoldingYears(Number(parsed.holdingYears));
          if (parsed.annualAppreciation !== undefined && !isNaN(Number(parsed.annualAppreciation))) setAnnualAppreciation(Number(parsed.annualAppreciation));
          if (parsed.sellingCostPercent !== undefined && !isNaN(Number(parsed.sellingCostPercent))) setSellingCostPercent(Number(parsed.sellingCostPercent));
        }
      } catch {
        // ignore
      }
      isInitializedRef.current = true;
    };

    const timer = setTimeout(applyInputs, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isInitializedRef.current) return;
    try {
      sessionStorage.setItem(getStorageKey(), JSON.stringify({
        monthlyRent,
        annualRentEscalation,
        purchasePrice,
        downPaymentPercent,
        interestRate,
        holdingYears,
        annualAppreciation,
        sellingCostPercent,
      }));
    } catch {
      // ignore
    }
  }, [monthlyRent, annualRentEscalation, purchasePrice, downPaymentPercent, interestRate, holdingYears, annualAppreciation, sellingCostPercent]);

  // --- Calculations ---
  // 1. Lease Total Cost
  let totalLeaseCost = 0;
  const leaseSchedule: number[] = [];
  let currentYearRent = monthlyRent * 12;

  for (let y = 1; y <= holdingYears; y++) {
    leaseSchedule.push(totalLeaseCost + currentYearRent);
    totalLeaseCost += currentYearRent;
    currentYearRent *= (1 + annualRentEscalation / 100);
  }

  // 2. Buy Total Cost & Equity at Exit
  const downPayment = purchasePrice * (downPaymentPercent / 100);
  const loanAmount = purchasePrice - downPayment;

  // Calculate loan paydown over holdingPeriod using calculateLoanDetails
  const loanDetails = calculateLoanDetails({
    loanAmount,
    interestRate,
    amortizationYears,
    balloonYears: holdingYears,
    hasBalloon: true,
    paymentType: 'installment',
  });

  const cumulativeDebtService = loanDetails.totalPaidInTerm; // Principal + Interest paid over holdingYears
  const remainingLoanBalance = loanDetails.balloonBalance; // Unpaid principal at holdingYears

  // Future Market Value at Exit
  const futurePropertyValue = purchasePrice * Math.pow(1 + annualAppreciation / 100, holdingYears);
  const sellingExpensesAtExit = futurePropertyValue * (sellingCostPercent / 100);
  const netProceedsAtExit = futurePropertyValue - sellingExpensesAtExit - remainingLoanBalance;

  // Net Buy Cost = Down Payment + Total Debt Service Paid - Net Proceeds Realized at Exit
  const netBuyCost = downPayment + cumulativeDebtService - netProceedsAtExit;

  const costDifference = totalLeaseCost - netBuyCost;
  const buyIsCheaper = costDifference > 0;

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set('rent', monthlyRent.toString());
    params.set('esc', annualRentEscalation.toString());
    params.set('price', purchasePrice.toString());
    params.set('dp', downPaymentPercent.toString());
    params.set('rate', interestRate.toString());
    params.set('years', holdingYears.toString());
    params.set('appr', annualAppreciation.toString());
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [monthlyRent, annualRentEscalation, purchasePrice, downPaymentPercent, interestRate, holdingYears, annualAppreciation]);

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
    const rows = [
      { metric: 'Holding Period (Years)', value: holdingYears },
      { metric: 'Initial Monthly Rent', value: monthlyRent },
      { metric: 'Annual Rent Escalation', value: `${annualRentEscalation}%` },
      { metric: 'Total Cumulative Lease Cost', value: Math.round(totalLeaseCost) },
      { metric: 'Purchase Price', value: purchasePrice },
      { metric: 'Down Payment %', value: `${downPaymentPercent}%` },
      { metric: 'Down Payment Amount', value: Math.round(downPayment) },
      { metric: 'Loan Interest Rate', value: `${interestRate}%` },
      { metric: 'Total Debt Service Paid', value: Math.round(cumulativeDebtService) },
      { metric: 'Projected Future Property Value', value: Math.round(futurePropertyValue) },
      { metric: 'Projected Net Equity Realized at Exit', value: Math.round(netProceedsAtExit) },
      { metric: 'Net Cost to Own', value: Math.round(netBuyCost) },
      { metric: 'Recommended Strategy', value: buyIsCheaper ? 'Buy' : 'Lease' },
      { metric: 'Net Savings', value: Math.round(Math.abs(costDifference)) },
    ];
    const csv = generateCalculatorCsv('Lease vs Buy Comparison Calculator', rows, locale);
    downloadCsv(`lease-vs-buy-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSaveDeal = () => {
    const summary = `${buyIsCheaper ? 'Buy preferred' : 'Lease preferred'} over ${holdingYears} yrs (Savings: ${formatCurrency(Math.round(Math.abs(costDifference)))})`;
    saveCalculationToLocal('lease_vs_buy', 'Lease vs Buy Calculator', summary, {
      monthlyRent,
      purchasePrice,
      holdingYears,
      totalLeaseCost: Math.round(totalLeaseCost),
      netBuyCost: Math.round(netBuyCost),
      buyIsCheaper,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-2">
            <Calculator className="w-3.5 h-3.5" />
            {isZh ? '商业地产决策分析' : isEs ? 'Análisis de Decisión de Ocupación' : isPt ? 'Análise de Decisão Imobiliária' : 'Occupier Decision Analysis'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold">
            {isZh
              ? 'Lease vs Buy (租买对比) 计算器'
              : isEs
              ? 'Calculadora de Alquilar vs Comprar (Lease vs Buy)'
              : isPt
              ? 'Calculadora de Alugar vs Comprar (Lease vs Buy)'
              : 'Lease vs Buy Calculator'}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isZh
              ? '对比商业企业与投资者在持有周期内的总租赁成本与总自购净成本（扣除资产升值变现）'
              : isEs
              ? 'Compare el desembolso financiero total entre alquilar y comprar un inmueble comercial durante su horizonte de tenencia'
              : isPt
              ? 'Compare o desembolso financeiro total entre alugar e comprar um imóvel comercial ao longo do seu período de posse'
              : 'Compare total financial outlay between leasing and buying commercial property over your holding period'}
          </p>
        </div>
      </div>

      {/* Body Inputs Grid */}
      <div className="p-6 md:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lease Option Form */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
              <Key className="w-5 h-5 text-amber-600" />
              <span>{isZh ? '租赁方案参数 (Lease Option)' : isEs ? 'Parámetros de Alquiler' : isPt ? 'Parâmetros de Locação' : 'Lease Scenario Inputs'}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isZh ? '首年起始月租金 ($)' : isEs ? 'Alquiler Mensual Inicial ($)' : isPt ? 'Aluguel Mensal Inicial ($)' : 'Initial Monthly Rent ($)'}
              </label>
              <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(monthlyRent)}
                  onChange={(e) => setMonthlyRent(parseNumberInput(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 text-slate-900 font-semibold tabular-nums focus:outline-none text-sm"
                  placeholder="10,000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '年租金递增率 (%)' : isEs ? 'Aumento Anual de Alquiler (%)' : isPt ? 'Reajuste Anual do Aluguel (%)' : 'Annual Rent Escalation (%)'}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    type="number"
                    step="0.5"
                    value={annualRentEscalation || ''}
                    onChange={(e) => setAnnualRentEscalation(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2.5 text-slate-900 font-semibold focus:outline-none text-sm"
                    placeholder="3.0"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '对比评估年限 (Holding Yrs)' : isEs ? 'Horizonte de Tenencia (Años)' : isPt ? 'Horizonte de Posse (Anos)' : 'Holding Horizon (Years)'}
                </label>
                <select
                  value={holdingYears}
                  onChange={(e) => setHoldingYears(parseInt(e.target.value) || 10)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus-ring text-slate-900 text-sm font-semibold bg-white"
                >
                  <option value={5}>5 {isZh ? '年' : isEs ? 'Años' : isPt ? 'Anos' : 'Years'}</option>
                  <option value={7}>7 {isZh ? '年' : isEs ? 'Años' : isPt ? 'Anos' : 'Years'}</option>
                  <option value={10}>10 {isZh ? '年 (标准分析)' : isEs ? 'Años (Estándar)' : isPt ? 'Anos (Padrão)' : 'Years'}</option>
                  <option value={15}>15 {isZh ? '年' : isEs ? 'Años' : isPt ? 'Anos' : 'Years'}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buy Option Form */}
          <div className="bg-emerald-50/40 border border-emerald-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b border-emerald-200/80 pb-3">
              <Building className="w-5 h-5 text-emerald-600" />
              <span>{isZh ? '购买方案参数 (Buy Option)' : isEs ? 'Parámetros de Compra' : isPt ? 'Parâmetros de Compra' : 'Purchase Scenario Inputs'}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isZh ? '物业购买总价 ($)' : isEs ? 'Precio de Compra ($)' : isPt ? 'Preço de Compra ($)' : 'Purchase Price ($)'}
              </label>
              <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatNumberWithCommas(purchasePrice)}
                  onChange={(e) => setPurchasePrice(parseNumberInput(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 text-slate-900 font-semibold tabular-nums focus:outline-none text-sm"
                  placeholder="1,800,000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '首付比例 (%)' : isEs ? 'Pago Inicial / Entrada (%)' : isPt ? 'Entrada (%)' : 'Down Payment (%)'}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    type="number"
                    value={downPaymentPercent || ''}
                    onChange={(e) => setDownPaymentPercent(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2.5 text-slate-900 font-semibold focus:outline-none text-sm"
                    placeholder="25"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '贷款利率 (%)' : isEs ? 'Tasa de Interés del Préstamo (%)' : isPt ? 'Taxa de Juros do Financiamento (%)' : 'Loan Rate (%)'}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    type="number"
                    step="0.125"
                    value={interestRate || ''}
                    onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2.5 text-slate-900 font-semibold focus:outline-none text-sm"
                    placeholder="6.5"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '预计年增值率 (%)' : isEs ? 'Apreciación Anual Estimada (%)' : isPt ? 'Valorização Anual Estimada (%)' : 'Annual Appreciation (%)'}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    type="number"
                    step="0.5"
                    value={annualAppreciation || ''}
                    onChange={(e) => setAnnualAppreciation(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2.5 text-slate-900 font-semibold focus:outline-none text-sm"
                    placeholder="3.0"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isZh ? '退出卖出成本 (%)' : isEs ? 'Costos de Venta al Cierre (%)' : isPt ? 'Custos de Venda na Saída (%)' : 'Selling Costs at Exit (%)'}
                </label>
                <div className="relative rounded-xl border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    type="number"
                    step="0.5"
                    value={sellingCostPercent || ''}
                    onChange={(e) => setSellingCostPercent(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2.5 text-slate-900 font-semibold focus:outline-none text-sm"
                    placeholder="5.0"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison Output Table */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-emerald-400" />
                {isZh
                  ? `${holdingYears} 年持有期财务对比总览`
                  : isEs
                  ? `Comparación Financiera a ${holdingYears} Años`
                  : isPt
                  ? `Comparativo Financeiro de ${holdingYears} Anos`
                  : `${holdingYears}-Year Financial Outlay Comparison`}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isZh
                  ? '对比总租金开支与自购净成本（购买首付+按揭还款减去退出卖出净变现）'
                  : isEs
                  ? 'Pagos totales de alquiler vs costo neto de compra (entrada + hipoteca pagada menos capital neto recuperado en la venta)'
                  : isPt
                  ? 'Total de aluguéis pagos vs custo líquido de compra (entrada + financiamento amortizado menos patrimônio líquido na venda)'
                  : 'Total lease payments vs net purchase cost (down payment + mortgage paid minus net equity at sale)'}
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 px-4 text-right">
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">
                {isZh ? '更加划算的方案' : isEs ? 'Opción Financieramente Favorable' : isPt ? 'Opção Mais Vantajosa' : 'Financially Advantageous Option'}
              </span>
              <span className="text-base font-black text-emerald-400">
                {buyIsCheaper
                  ? (isZh
                      ? `自购更优 (节省 ${formatCurrency(Math.round(costDifference))})`
                      : isEs
                      ? `Comprar Ahorra ${formatCurrency(Math.round(costDifference))}`
                      : isPt
                      ? `Comprar Economiza ${formatCurrency(Math.round(costDifference))}`
                      : `Buying Saves ${formatCurrency(Math.round(costDifference))}`)
                  : (isZh
                      ? `租赁更优 (节省 ${formatCurrency(Math.round(-costDifference))})`
                      : isEs
                      ? `Alquilar Ahorra ${formatCurrency(Math.round(-costDifference))}`
                      : isPt
                      ? `Alugar Economiza ${formatCurrency(Math.round(-costDifference))}`
                      : `Leasing Saves ${formatCurrency(Math.round(-costDifference))}`)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
            <span className="text-xs font-semibold text-slate-300">
              {isZh ? '导出与保存当前租买测算结果' : isEs ? 'Exportar y guardar análisis' : isPt ? 'Exportar e salvar análise' : 'Export & Save Analysis'}
            </span>
            <CalculatorActionBar
              locale={locale}
              onExportCsv={handleExportCsv}
              onSave={handleSaveDeal}
              onShare={handleShareDeal}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lease Option Card */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <span className="text-sm font-bold text-amber-300">
                  1. {isZh ? '租赁方案总支出 (Lease)' : isEs ? 'Desembolso Total por Alquiler' : isPt ? 'Desembolso Total em Aluguel' : 'Leasing Total Outlay'}
                </span>
                <span className="text-xs text-slate-400">
                  {holdingYears} {isZh ? '年租金纯支出' : isEs ? 'Años de Gasto Puro' : isPt ? 'Anos de Gasto Puro' : 'Years Pure Expense'}
                </span>
              </div>
              <div className="text-3xl font-black text-amber-400">
                {formatCurrency(Math.round(totalLeaseCost))}
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-700/60">
                <li className="flex justify-between">
                  <span className="text-slate-400">{isZh ? '首年年租金:' : isEs ? 'Alquiler Anual Año 1:' : isPt ? 'Aluguel Anual no Ano 1:' : 'Year 1 Annual Rent:'}</span>
                  <span>{formatCurrency(Math.round(monthlyRent * 12))}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-slate-400">{isZh ? `第 ${holdingYears} 年末年租金:` : isEs ? `Alquiler Anual Año ${holdingYears}:` : isPt ? `Aluguel Anual no Ano ${holdingYears}:` : `Year ${holdingYears} Annual Rent:`}</span>
                  <span>{formatCurrency(Math.round(currentYearRent / (1 + annualRentEscalation / 100)))}</span>
                </li>
                <li className="flex justify-between text-amber-300 font-medium">
                  <span>{isZh ? '期末积累资产价值:' : isEs ? 'Patrimonio Acumulado al Final:' : isPt ? 'Patrimônio Acumulado no Final:' : 'Equity Accumulated at End:'}</span>
                  <span>$0</span>
                </li>
              </ul>
            </div>

            {/* Buy Option Card */}
            <div className="bg-emerald-950/40 border border-emerald-800 rounded-xl p-5 space-y-3">
              <div className="flex justify-between items-center border-b border-emerald-800/80 pb-3">
                <span className="text-sm font-bold text-emerald-300">
                  2. {isZh ? '购买方案净成本 (Buy)' : isEs ? 'Costo Neto por Compra' : isPt ? 'Custo Líquido de Compra' : 'Buying Net Outlay'}
                </span>
                <span className="text-xs text-emerald-400/80">
                  {holdingYears} {isZh ? '年后已扣除资产净值' : isEs ? 'Años tras Recuperar Capital' : isPt ? 'Anos após Recuperar Capital' : 'Years Net Cost After Equity'}
                </span>
              </div>
              <div className="text-3xl font-black text-emerald-400">
                {formatCurrency(Math.round(netBuyCost))}
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-emerald-800/60">
                <li className="flex justify-between">
                  <span className="text-slate-400">{isZh ? '首付 + 累计还贷总支出:' : isEs ? 'Entrada + Cuotas de Deuda Pagadas:' : isPt ? 'Entrada + Parcelas Pagas da Dívida:' : 'Down Payment + Debt Paid:'}</span>
                  <span>{formatCurrency(Math.round(downPayment + cumulativeDebtService))}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-slate-400">{isZh ? `第 ${holdingYears} 年退出卖出净变现:` : isEs ? `Ingresos Netos por Venta al Año ${holdingYears}:` : isPt ? `Recurso Líquido da Venda no Ano ${holdingYears}:` : `Year ${holdingYears} Net Proceeds at Sale:`}</span>
                  <span className="text-emerald-400 font-semibold">{formatCurrency(Math.round(netProceedsAtExit))}</span>
                </li>
                <li className="flex justify-between text-emerald-300 font-medium">
                  <span>{isZh ? `第 ${holdingYears} 年预估物业市场总值:` : isEs ? `Valor de Mercado Estimado al Año ${holdingYears}:` : isPt ? `Valor de Mercado Projetado no Ano ${holdingYears}:` : `Year ${holdingYears} Future Market Value:`}</span>
                  <span>{formatCurrency(Math.round(futurePropertyValue))}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
