import React from 'react';
import { Metadata } from 'next';
import { LOCALES, SITE_URL, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { JsonLd, getEditorialWebPageJsonLd } from '@/components/seo/JsonLd';
import { Calculator, CheckCircle2, Database, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

const EDITORIAL_COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    h1: string;
    subtitle: string;
    coreTitle: string;
    capRateLabel: string;
    capRateDesc: string;
    noiLabel: string;
    noiDesc: string;
    dscrLabel: string;
    dscrDesc: string;
    cocLabel: string;
    cocDesc: string;
    berLabel: string;
    berDesc: string;
    sourcesTitle: string;
    sourcesIntro: string;
    fedDesc: string;
    freddieDesc: string;
    occDesc: string;
    irsDesc: string;
    sourcesNote: string;
    ctaLabel: string;
  }
> = {
  en: {
    metaTitle: 'Calculation Methodology & Underwriting Standards | CRE Methodologies',
    metaDescription:
      'Explore our transparent underwriting formulas, variable definitions, and educational reference sources.',
    badge: 'Calculation Methodology',
    h1: 'Underwriting Standards & Calculation Formulas',
    subtitle:
      'All financial models and tools on CRE Calculators adhere to standard commercial real estate underwriting formulas and explicit mathematical definitions.',
    coreTitle: 'Core Formulas & Financial Definitions',
    capRateLabel: 'Cap Rate (Capitalization Rate)',
    capRateDesc:
      'Measures unleveraged initial yield of a property based solely on stabilized annual NOI and acquisition price.',
    noiLabel: 'NOI (Net Operating Income)',
    noiDesc:
      'Operating expenses include property taxes, insurance, management fees, and routine maintenance, but exclude debt service payments and capital expenditures (CapEx).',
    dscrLabel: 'DSCR (Debt Service Coverage Ratio)',
    dscrDesc:
      'Key cash-flow coverage metric used by commercial lenders. Many conventional lending programs reference DSCR ≥ 1.20x to 1.25x as a baseline guideline.',
    cocLabel: 'Cash-on-Cash Return',
    cocDesc:
      'Calculates the ratio of annual pre-tax cash flow received relative to the total initial equity invested (down payment plus closing costs and initial reserves).',
    berLabel: 'Break-Even Ratio (BER) vs. Break-Even Occupancy (BEO)',
    berDesc:
      'BER divides total fixed cash outlays (OpEx + Annual Debt Service) by Effective Gross Income (EGI). BEO divides the same total outlay by Gross Potential Income (GPI) to approximate the physical occupancy floor.',
    sourcesTitle: 'Verified Primary Sources & Reference Documents',
    sourcesIntro:
      'While all default inputs and worked examples on this site are hypothetical educational assumptions, our formulas, statutory rules, and institutional benchmarks link to the following primary documents:',
    fedDesc: 'Official daily U.S. Treasury constant maturity yields and benchmark interest rates',
    freddieDesc: 'Conventional multifamily Optigo fixed-rate term sheet (1.25x min DCR, 75%–80% LTV, amortizing IO test)',
    occDesc: 'Supervisory U.S. banking handbook for CRE income verification, reserves, and stress testing',
    irsDesc: 'Official IRS real property like-kind exchange rules, 45/180-day deadlines, and Form 8824 guidance',
    sourcesNote:
      'Market conditions and tax regulations change over time. Default numbers and worked examples on this site are hypothetical modeling assumptions; verify current figures and legal/tax rules directly with primary sources and qualified advisors.',
    ctaLabel: 'Launch Deal Analyzer Tool',
  },
  zh: {
    metaTitle: '计算公式与方法论假设 | CRE Methodologies',
    metaDescription:
      '详细了解 CRE Calculators 的计算公式推导逻辑、假设定义与公开研究参考来源。',
    badge: '公式与假设',
    h1: '计算公式透明说明与底层测算假设',
    subtitle:
      '本站所有工具均遵循商业地产行业通用的标准财务公式与清晰透明的数学定义。',
    coreTitle: '核心公式与定义标准',
    capRateLabel: 'Cap Rate (Capitalization Rate 资本化率)',
    capRateDesc:
      '衡量物业全现金购买状态下的无负债资产收益率，仅取决于年度稳定 NOI 与收购价格，不计入贷款杠杆。',
    noiLabel: 'NOI (Net Operating Income 净营业收入)',
    noiDesc:
      '注意：运营费用（Operating Expenses）包含房产税、保险、管理费、日常维修维护费，但不包含债务还本付息（Debt Service）和资本性支出（CapEx）。',
    dscrLabel: 'DSCR (Debt Service Coverage Ratio 偿债备付率)',
    dscrDesc:
      '商业地产贷款审贷核心指标。许多常规商业贷款项目通常将 DSCR ≥ 1.20x - 1.25x 作为基础参考线。',
    cocLabel: 'Cash-on-Cash Return (现金回报率)',
    cocDesc:
      '衡量投资者实际投入的现金总额（首付款加过户费用与初始储备金）在首年产生的税前现金流回报比例。',
    berLabel: '收支平衡比率 (BER) 与盈亏平衡入住率 (BEO)',
    berDesc:
      'BER 以运营支出加年还本付息总额除以有效毛收入（EGI）；BEO 以同一成本总额除以潜在总租金（GPI），用于估算不产生现金流赤字所需的最低物理出租率。',
    sourcesTitle: '已核验的一手官方文档与参考出处',
    sourcesIntro:
      '本站计算器默认值与示例均为教学假设；文中涉及的基准利率、机构审贷规则与税法条款均对应以下可直接访问的一手官方与公开文档：',
    fedDesc: '美联储 H.15 官方每日美国国债收益率与基准利率统计发布',
    freddieDesc: 'Freddie Mac Optigo 常规多户固定利率条款表（最低 1.25x DCR、75%–80% LTV 与摊销口径测试）',
    occDesc: '美国货币监理署（OCC）商业地产信贷监理手册：NOI 核实、储备金与压力测试规范',
    irsDesc: '美国国税局（IRS）不动产 1031 同类置换规则、45/180 天法定期限与 Form 8824 指南',
    sourcesNote:
      '市场利率与税法条款随时间变化。本站示例数值仅用于教学建模；实际交易决策前请直接查阅一手官方发布并咨询持牌专业人士。',
    ctaLabel: '体验 Deal Analyzer 综合尽调工具',
  },
  es: {
    metaTitle: 'Metodología de Cálculo y Estándares de Evaluación | CRE Methodologies',
    metaDescription:
      'Conozca nuestras fórmulas transparentes de evaluación inmobiliaria comercial, definiciones de variables y fuentes de referencia.',
    badge: 'Metodología de Cálculo',
    h1: 'Estándares de Evaluación y Fórmulas de Cálculo',
    subtitle:
      'Todos los modelos financieros y calculadoras de CRE Calculators aplican fórmulas estándar de evaluación inmobiliaria comercial con definiciones matemáticas explícitas.',
    coreTitle: 'Fórmulas Fundamentales y Definiciones Financieras',
    capRateLabel: 'Cap Rate (Tasa de Capitalización)',
    capRateDesc:
      'Mide el rendimiento inicial no apalancado de una propiedad basándose únicamente en el NOI anual estabilizado y el precio de adquisición.',
    noiLabel: 'NOI (Ingreso Operativo Neto)',
    noiDesc:
      'Los gastos operativos incluyen impuestos prediales, seguros, honorarios de administración y mantenimiento ordinario, pero excluyen el servicio de la deuda y las inversiones de capital (CapEx).',
    dscrLabel: 'DSCR (Ratio de Cobertura del Servicio de la Deuda)',
    dscrDesc:
      'Métrica clave de cobertura de flujo de caja utilizada por prestamistas comerciales. Muchos programas convencionales toman como referencia orientativa un DSCR ≥ 1.20x a 1.25x.',
    cocLabel: 'Retorno Efectivo sobre Efectivo (Cash-on-Cash)',
    cocDesc:
      'Calcula la proporción del flujo de caja anual antes de impuestos en relación con el capital total en efectivo invertido inicialmente (enganche más costos de cierre y reservas).',
    berLabel: 'Ratio de Equilibrio (BER) vs. Ocupación de Equilibrio (BEO)',
    berDesc:
      'El BER divide el desembolso fijo total (OpEx + servicio anual de deuda) entre el Ingreso Bruto Efectivo (EGI). El BEO divide el mismo costo entre el Ingreso Potencial Bruto (GPI) para estimar la ocupación mínima.',
    sourcesTitle: 'Fuentes Primarias Verificadas y Documentos Oficiales',
    sourcesIntro:
      'Aunque los valores predeterminados y ejemplos de este sitio son supuestos educativos hipotéticos, nuestras fórmulas, normas fiscales y referencias institucionales enlazan a los siguientes documentos oficiales:',
    fedDesc: 'Publicación oficial diaria de tasas de interés y rendimientos del Tesoro de EE.UU.',
    freddieDesc: 'Hoja de términos Optigo de Freddie Mac para multifamiliar (DCR mínimo 1.25x, LTV 75%–80%)',
    occDesc: 'Manual de la OCC sobre evaluación de crédito comercial, reservas de capital y pruebas de estrés',
    irsDesc: 'Guía oficial del IRS sobre intercambios 1031 de bienes raíces, plazos de 45/180 días y Formulario 8824',
    sourcesNote:
      'Las condiciones del mercado y las normas fiscales cambian con el tiempo. Las cifras de ejemplo son supuestos hipotéticos para modelado educativo; verifique siempre los datos vigentes en las fuentes oficiales.',
    ctaLabel: 'Abrir Herramienta Deal Analyzer',
  },
  pt: {
    metaTitle: 'Metodologia de Cálculo e Padrões de Avaliação | CRE Methodologies',
    metaDescription:
      'Conheça nossas fórmulas transparentes de análise imobiliária comercial, definições de variáveis e fontes de referência.',
    badge: 'Metodologia de Cálculo',
    h1: 'Padrões de Avaliação e Fórmulas de Cálculo',
    subtitle:
      'Todos os modelos financeiros e calculadoras do CRE Calculators seguem fórmulas padrão de análise imobiliária comercial com definições matemáticas explícitas.',
    coreTitle: 'Fórmulas Fundamentais e Definições Financeiras',
    capRateLabel: 'Cap Rate (Taxa de Capitalização)',
    capRateDesc:
      'Mede o rendimento inicial desalavancado de um imóvel com base exclusivamente no NOI anual estabilizado e no preço de aquisição.',
    noiLabel: 'NOI (Receita Operacional Líquida)',
    noiDesc:
      'As despesas operacionais incluem impostos imobiliários, seguros, taxas de administração e manutenção de rotina, mas excluem o serviço da dívida e despesas de capital (CapEx).',
    dscrLabel: 'DSCR (Índice de Cobertura do Serviço da Dívida)',
    dscrDesc:
      'Métrica essencial de cobertura de fluxo de caixa utilizada por credores comerciais. Muitos programas convencionais utilizam DSCR ≥ 1.20x a 1.25x como diretriz referencial.',
    cocLabel: 'Retorno sobre o Caixa Investido (Cash-on-Cash)',
    cocDesc:
      'Calcula a proporção do fluxo de caixa anual antes de impostos em relação ao capital total em dinheiro investido inicialmente (entrada mais custos de fechamento e reservas).',
    berLabel: 'Índice de Equilíbrio (BER) vs. Ocupação de Equilíbrio (BEO)',
    berDesc:
      'O BER divide os desembolsos fixos totais (OpEx + serviço anual da dívida) pela Receita Bruta Efetiva (EGI). O BEO divide o mesmo custo pela Receita Potencial Bruta (GPI) para estimar a ocupação mínima.',
    sourcesTitle: 'Fontes Primárias Verificadas e Documentos Oficiais',
    sourcesIntro:
      'Embora todos os valores padrão e exemplos deste site sejam premissas hipotéticas educativas, nossas fórmulas, normas tributárias e referências institucionais apontam para os seguintes documentos oficiais:',
    fedDesc: 'Divulgação oficial diária de taxas de juros e rendimentos dos títulos do Tesouro dos EUA',
    freddieDesc: 'Ficha técnica Optigo da Freddie Mac para multifamiliar (DCR mínimo 1,25x, LTV 75%–80%)',
    occDesc: 'Manual do OCC sobre concessão de crédito comercial, reservas de capital e testes de estresse',
    irsDesc: 'Orientação oficial do IRS sobre permutas 1031 de imóveis, prazos de 45/180 dias e Formulário 8824',
    sourcesNote:
      'As condições de mercado e normas tributárias mudam continuamente. Os números de exemplo são premissas hipotéticas para modelagem educativa; confirme sempre os dados atualizados nas fontes oficiais.',
    ctaLabel: 'Abrir Ferramenta Deal Analyzer',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = EDITORIAL_COPY[locale] || EDITORIAL_COPY.en;

  return buildSeoMetadata({
    path: 'editorial',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function EditorialPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = EDITORIAL_COPY[locale] || EDITORIAL_COPY.en;
  const canonicalUrl = `${SITE_URL}/${locale}/editorial/`;
  const jsonLdData = getEditorialWebPageJsonLd(canonicalUrl, locale);

  return (
    <article className="max-w-4xl mx-auto space-y-10 py-4">
      <JsonLd data={jsonLdData} />
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          <Calculator className="w-4 h-4 text-emerald-600" />
          <span>{copy.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {copy.h1}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          {copy.subtitle}
        </p>
      </header>

      {/* Methodology Section */}
      <div className="space-y-6">
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {copy.coreTitle}
          </h2>
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 divide-y divide-slate-100">
            {/* Cap Rate */}
            <div className="pt-2 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.capRateLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">Cap Rate = (NOI / Purchase Price) × 100%</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.capRateDesc}
              </p>
            </div>

            {/* NOI */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.noiLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">NOI = Gross Potential Income - Vacancy Loss + Other Income - Operating Expenses</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.noiDesc}
              </p>
            </div>

            {/* DSCR */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.dscrLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">DSCR = Annual NOI / Annual Debt Service</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.dscrDesc}
              </p>
            </div>

            {/* Cash-on-Cash */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.cocLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">Cash-on-Cash = (Annual Pre-Tax Cash Flow / Total Cash Invested) × 100%</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.cocDesc}
              </p>
            </div>

            {/* Break-Even Ratio & Break-Even Occupancy */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.berLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">BER = (Operating Expenses + Annual Debt Service) / EGI · BEO = (OpEx + ADS) / GPI</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.berDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Data Sources & Citations with Clickable External Links */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            {copy.sourcesTitle}
          </h2>
          <div className="text-xs sm:text-sm text-slate-600 space-y-4 leading-relaxed">
            <p>{copy.sourcesIntro}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href="https://www.federalreserve.gov/releases/h15/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500/50 rounded-xl transition-all group block space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 group-hover:text-emerald-700">
                  <span>Federal Reserve H.15 Selected Interest Rates</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500">{copy.fedDesc}</p>
              </a>

              <a
                href="https://mf.freddiemac.com/docs/product/fixed_rate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500/50 rounded-xl transition-all group block space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 group-hover:text-emerald-700">
                  <span>Freddie Mac Optigo® Fixed-Rate Term Sheet</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500">{copy.freddieDesc}</p>
              </a>

              <a
                href="https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500/50 rounded-xl transition-all group block space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 group-hover:text-emerald-700">
                  <span>OCC Comptroller&apos;s Handbook: CRE Lending</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500">{copy.occDesc}</p>
              </a>

              <a
                href="https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500/50 rounded-xl transition-all group block space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 group-hover:text-emerald-700">
                  <span>IRS Like-Kind Exchanges (IRC §1031)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500">{copy.irsDesc}</p>
              </a>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-950">
              <span>{copy.sourcesNote}</span>
            </div>
          </div>
        </section>
      </div>

      <div className="text-center pt-4">
        <Link
          href={`/${locale}/tools/deal-analyzer/`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-md"
        >
          <span>{copy.ctaLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
