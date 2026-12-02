'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { registerShareUrlBuilder } from '@/lib/shareUrlRegistry';
import Link from 'next/link';
import { formatCurrency, formatPercent, formatNumberWithCommas, parseNumberInput } from '@/lib/utils';
import { Calculator, PieChart, Info, Layers, ArrowRight } from 'lucide-react';
import { CalculatorActionBar } from './common/CalculatorActionBar';
import { generateCalculatorCsv, downloadCsv, saveCalculationToLocal } from '@/lib/calculatorExport';

interface Props {
  locale: string;
}

export function NoiCalculator({ locale }: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  // Inputs
  const [grossIncome, setGrossIncome] = useState<number>(312000);
  const [vacancyRate, setVacancyRate] = useState<number>(5); // 5%
  
  // Expenses
  const [propertyTax, setPropertyTax] = useState<number>(35000);
  const [insurance, setInsurance] = useState<number>(12000);
  const [maintenance, setMaintenance] = useState<number>(24000);
  const [managementFee, setManagementFee] = useState<number>(15000);
  const [utilities, setUtilities] = useState<number>(8000);

  const isInitializedRef = useRef(false);

  const getStorageKey = () => {
    if (typeof window === 'undefined') return 'cre_noi_inputs';
    const subpath = window.location.pathname.replace(/^\/(en|zh|es|pt)/, '');
    return `cre_noi_inputs_${subpath}`;
  };

  useEffect(() => {
    const applyInputs = () => {
      if (typeof window === 'undefined') return;
      try {
        const saved = sessionStorage.getItem(getStorageKey());
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.grossIncome !== undefined && !isNaN(Number(parsed.grossIncome))) setGrossIncome(Number(parsed.grossIncome));
          if (parsed.vacancyRate !== undefined && !isNaN(Number(parsed.vacancyRate))) setVacancyRate(Number(parsed.vacancyRate));
          if (parsed.propertyTax !== undefined && !isNaN(Number(parsed.propertyTax))) setPropertyTax(Number(parsed.propertyTax));
          if (parsed.insurance !== undefined && !isNaN(Number(parsed.insurance))) setInsurance(Number(parsed.insurance));
          if (parsed.maintenance !== undefined && !isNaN(Number(parsed.maintenance))) setMaintenance(Number(parsed.maintenance));
          if (parsed.managementFee !== undefined && !isNaN(Number(parsed.managementFee))) setManagementFee(Number(parsed.managementFee));
          if (parsed.utilities !== undefined && !isNaN(Number(parsed.utilities))) setUtilities(Number(parsed.utilities));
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
        grossIncome,
        vacancyRate,
        propertyTax,
        insurance,
        maintenance,
        managementFee,
        utilities,
      }));
    } catch {
      // ignore
    }
  }, [grossIncome, vacancyRate, propertyTax, insurance, maintenance, managementFee, utilities]);

  // Calculations
  const safeGrossIncome = Math.max(0, grossIncome);
  const safeVacancyRate = Math.max(0, Math.min(100, vacancyRate));
  const vacancyLoss = (safeGrossIncome * safeVacancyRate) / 100;
  const egi = Math.max(0, safeGrossIncome - vacancyLoss);
  const totalExpenses =
    Math.max(0, propertyTax) +
    Math.max(0, insurance) +
    Math.max(0, maintenance) +
    Math.max(0, managementFee) +
    Math.max(0, utilities);
  const noi = egi - totalExpenses;
  const monthlyNoi = noi / 12;
  const expenseRatio = egi > 0 ? (totalExpenses / egi) * 100 : 0;

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set('gi', grossIncome.toString());
    params.set('vac', vacancyRate.toString());
    params.set('tax', propertyTax.toString());
    params.set('ins', insurance.toString());
    params.set('maint', maintenance.toString());
    params.set('mgmt', managementFee.toString());
    params.set('util', utilities.toString());
    return `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  }, [grossIncome, vacancyRate, propertyTax, insurance, maintenance, managementFee, utilities]);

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
      { metric: 'Gross Potential Income (GPI)', value: grossIncome },
      { metric: 'Vacancy Rate', value: `${vacancyRate}%` },
      { metric: 'Vacancy Loss', value: vacancyLoss },
      { metric: 'Effective Gross Income (EGI)', value: egi },
      { metric: 'Property Tax', value: propertyTax },
      { metric: 'Insurance', value: insurance },
      { metric: 'Maintenance & Repairs', value: maintenance },
      { metric: 'Property Management Fee', value: managementFee },
      { metric: 'Utilities & Other', value: utilities },
      { metric: 'Total Operating Expenses (OpEx)', value: totalExpenses },
      { metric: 'Annual Net Operating Income (NOI)', value: noi },
      { metric: 'Monthly NOI', value: monthlyNoi },
      { metric: 'Operating Expense Ratio', value: `${expenseRatio.toFixed(2)}%` },
    ];
    const csv = generateCalculatorCsv('Net Operating Income (NOI) Calculator', rows, locale);
    downloadCsv(`noi-calculation-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const handleSaveDeal = () => {
    const summary = `Annual NOI: ${formatCurrency(noi)} (EGI: ${formatCurrency(egi)}, OpEx: ${formatCurrency(totalExpenses)})`;
    saveCalculationToLocal('noi', 'NOI Calculator', summary, {
      grossIncome,
      vacancyRate,
      totalExpenses,
      noi,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-2">
            <Calculator className="w-3.5 h-3.5" />
            {isZh ? 'NOI 净营业收入计算' : isEs ? 'Herramienta de Cálculo de NOI' : isPt ? 'Ferramenta de Cálculo de NOI' : 'NOI Calculation Tool'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold">
            {isZh ? 'NOI (净营业收入) 实时计算器' : isEs ? 'Calculadora de Ingreso Operativo Neto (NOI)' : isPt ? 'Calculadora de Receita Operacional Líquida (NOI)' : 'Net Operating Income (NOI) Calculator'}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isZh
              ? '输入总租金收入、空置损失及各项运营费用'
              : isEs
              ? 'Ingrese ingresos potenciales, pérdidas por vacancia y desglose de gastos operativos'
              : isPt
              ? 'Insira receitas potenciais, vacância estimada e despesas operacionais detalhadas'
              : 'Enter potential income, vacancy, and itemized operating expenses'}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* Gross Income */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              {isZh ? '1. 收入与空置损失 (Income & Vacancy)' : isEs ? '1. Ingresos y Vacancia' : isPt ? '1. Receitas e Vacância' : '1. Gross Income & Vacancy'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="noi-gross-income" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '年潜在毛租金收入 ($)' : isEs ? 'Ingreso Potencial Bruto ($/año)' : isPt ? 'Receita Bruta Potencial ($/ano)' : 'Gross Potential Income ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-gross-income"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(grossIncome)}
                    onChange={(e) => setGrossIncome(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 font-semibold text-sm tabular-nums focus:outline-none"
                    placeholder="312,000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="noi-vacancy" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '预估空置与坏账率 (%)' : isEs ? 'Pérdida por Vacancia e Impago (%)' : isPt ? 'Perda por Vacância e Inadimplência (%)' : 'Vacancy & Credit Loss (%)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <input
                    id="noi-vacancy"
                    type="number"
                    step="0.5"
                    value={vacancyRate || ''}
                    onChange={(e) => setVacancyRate(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2 text-slate-900 font-semibold text-sm focus:outline-none"
                    placeholder="5"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">%</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  {isZh
                    ? `空置损失额: ${formatCurrency(vacancyLoss)}`
                    : isEs
                    ? `Pérdida estimada: -${formatCurrency(vacancyLoss)}`
                    : isPt
                    ? `Perda estimada: -${formatCurrency(vacancyLoss)}`
                    : `Loss: ${formatCurrency(vacancyLoss)}`}
                </p>
              </div>
            </div>
          </div>

          {/* Itemized Expenses */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-slate-600" />
              {isZh ? '2. 运营支出细项 (Itemized Expenses)' : isEs ? '2. Desglose de Gastos Operativos' : isPt ? '2. Detalhamento de Despesas Operacionais' : '2. Operating Expenses Breakdown'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="noi-tax" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '物业税 (Property Tax)' : isEs ? 'Impuestos sobre la Propiedad ($/año)' : isPt ? 'IPTU e Taxas Imobiliárias ($/ano)' : 'Property Taxes ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-tax"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(propertyTax)}
                    onChange={(e) => setPropertyTax(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="noi-insurance" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '物业保险 (Insurance)' : isEs ? 'Seguro de la Propiedad ($/año)' : isPt ? 'Seguro do Imóvel ($/ano)' : 'Property Insurance ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-insurance"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(insurance)}
                    onChange={(e) => setInsurance(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="noi-maintenance" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '维修与保养 (Maintenance)' : isEs ? 'Mantenimiento y Reparaciones ($/año)' : isPt ? 'Manutenção e Reparos ($/ano)' : 'Repairs & Maintenance ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-maintenance"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(maintenance)}
                    onChange={(e) => setMaintenance(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="noi-management" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '物业管理费 (Management Fee)' : isEs ? 'Honorarios de Administración ($/año)' : isPt ? 'Taxa de Administração Predial ($/ano)' : 'Management Fees ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-management"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(managementFee)}
                    onChange={(e) => setManagementFee(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="noi-utilities" className="block text-xs font-semibold text-slate-600 mb-1">
                  {isZh ? '房东负担水电与杂费 (Utilities & Other)' : isEs ? 'Servicios Básicos y Otros Gastos del Propietario ($/año)' : isPt ? 'Água, Luz e Outras Despesas do Proprietário ($/ano)' : 'Utilities & Other Landlord Expenses ($/yr)'}
                </label>
                <div className="relative rounded-lg border border-slate-300 focus-ring overflow-hidden bg-white">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                  <input
                    id="noi-utilities"
                    type="text"
                    inputMode="numeric"
                    role="spinbutton"
                    value={formatNumberWithCommas(utilities)}
                    onChange={(e) => setUtilities(parseNumberInput(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-slate-900 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? 'NOI 结果总览' : isEs ? 'Resumen Financiero de NOI' : isPt ? 'Resumo Financeiro de NOI' : 'NOI Financial Summary'}
              </h3>
              <CalculatorActionBar
                locale={locale}
                onExportCsv={handleExportCsv}
                onSave={handleSaveDeal}
                onShare={handleShareDeal}
              />
            </div>

            {/* Major Result Card */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs mb-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {isZh ? '年度净营业收入 (Annual NOI)' : isEs ? 'Ingreso Operativo Neto Anual (NOI)' : isPt ? 'Receita Operacional Líquida Anual (NOI)' : 'Annual Net Operating Income'}
              </span>
              <div className="text-3xl md:text-4xl font-black text-emerald-600 mt-1 tabular-nums">
                {formatCurrency(noi)}
              </div>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {isZh
                  ? `月均 NOI: ${formatCurrency(monthlyNoi)} / 月`
                  : isEs
                  ? `Promedio Mensual: ${formatCurrency(monthlyNoi)} / mes`
                  : isPt
                  ? `Média Mensal: ${formatCurrency(monthlyNoi)} / mês`
                  : `Monthly Avg: ${formatCurrency(monthlyNoi)} / mo`}
              </p>
            </div>

            {/* Income & Expense Breakdown */}
            <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {isZh ? '潜在毛收入 (Gross Income):' : isEs ? 'Ingreso Potencial Bruto:' : isPt ? 'Receita Bruta Potencial:' : 'Gross Potential Income:'}
                </span>
                <span className="font-semibold tabular-nums">{formatCurrency(grossIncome)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {isZh ? '空置及坏账扣除:' : isEs ? 'Deducción por Vacancia:' : isPt ? 'Dedução por Vacância:' : 'Vacancy Deduction:'}
                </span>
                <span className="font-semibold text-amber-600 tabular-nums">-{formatCurrency(vacancyLoss)}</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-slate-200 pt-2">
                <span className="text-slate-800">
                  {isZh ? '有效毛收入 (EGI):' : isEs ? 'Ingreso Bruto Efectivo (EGI):' : isPt ? 'Receita Bruta Efetiva (EGI):' : 'Effective Gross Income (EGI):'}
                </span>
                <span className="text-slate-900 tabular-nums">{formatCurrency(egi)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {isZh ? '总运营支出 (OpEx):' : isEs ? 'Gastos Operativos Totales (OpEx):' : isPt ? 'Despesas Operacionais Totais (OpEx):' : 'Total Operating Expenses:'}
                </span>
                <span className="font-semibold text-red-600 tabular-nums">-{formatCurrency(totalExpenses)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>
                  {isZh ? '运营支出占比 (OpEx Ratio):' : isEs ? 'Ratio de Gastos (% de EGI):' : isPt ? 'Índice de Despesas (% de EGI):' : 'Expense Ratio (% of EGI):'}
                </span>
                <span className="font-semibold tabular-nums">{formatPercent(expenseRatio)}</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 mt-6 space-y-2.5">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                {isZh
                  ? '提示：NOI 不包含每年应还的房贷本息（Debt Service）。计算现金流时需再扣除房贷还款。'
                  : isEs
                  ? 'Nota: El NOI no deduce las cuotas del préstamo hipotecario. Reste el servicio de deuda anual para calcular el flujo de caja neto antes de impuestos.'
                  : isPt
                  ? 'Nota: O NOI não deduz as parcelas do financiamento imobiliário. Subtraia o serviço anual da dívida para encontrar o fluxo de caixa antes de impostos.'
                  : 'Note: NOI does not deduct mortgage debt service. Subtract annual loan payments to find net pre-tax cash flow.'}
              </div>
            </div>
            <div className="pl-6 pt-1 border-t border-emerald-200/70 flex flex-wrap items-center gap-3">
              <span className="font-semibold text-emerald-950">
                {isZh ? '下一步：' : isEs ? 'Siguiente paso:' : isPt ? 'Próximo passo:' : 'Next step:'}
              </span>
              <Link
                href={`/${locale}/calculators/cap-rate/`}
                className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-2 inline-flex items-center gap-0.5 active-press"
              >
                <span>{isZh ? '2. 带入 Cap Rate 比价格' : isEs ? '2. Llevar a Cap Rate' : isPt ? '2. Levar ao Cap Rate' : '2. Take to Cap Rate'}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
              <span className="text-emerald-400">•</span>
              <Link
                href={`/${locale}/calculators/dscr/#noi=${noi}`}
                className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-2 inline-flex items-center gap-0.5 active-press"
              >
                <span>{isZh ? '3. 测算 DSCR 贷款上限' : isEs ? '3. Medir DSCR y Deuda' : isPt ? '3. Medir DSCR e Dívida' : '3. Size Loan via DSCR'}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
              <span className="text-emerald-400">•</span>
              <Link
                href={`/${locale}/tools/deal-analyzer/#gpi=${grossIncome}&vac=${vacancyRate}&opex=${totalExpenses}`}
                className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-2 inline-flex items-center gap-0.5 active-press"
              >
                <span>{isZh ? '4. Deal Analyzer 综合分析' : isEs ? '4. Deal Analyzer' : isPt ? '4. Deal Analyzer' : '4. Deal Analyzer'}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}