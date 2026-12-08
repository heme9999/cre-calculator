import React from 'react';
import { Metadata } from 'next';
import { LOCALES, SITE_URL, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { JsonLd, getEditorialWebPageJsonLd } from '@/components/seo/JsonLd';
import { Calculator, CheckCircle2, Database, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import { EmailOffText } from '@/components/common/SafeEmail';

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
    debtYieldLabel: string;
    debtYieldDesc: string;
    irrLabel: string;
    irrDesc: string;
    yocLabel: string;
    yocDesc: string;
    auditTitle: string;
    auditParagraphs: string[];
    regionalNotes?: {
      title: string;
      paragraphs: string[];
      reviewBadge: string;
    };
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
    metaTitle: 'Calculation Methodology & CRE Standards | CRE Calculators',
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
    debtYieldLabel: 'Debt Yield',
    debtYieldDesc:
      'Divides verified 12-month Net Operating Income (NOI) by the initial senior mortgage principal (NOI ÷ Loan Amount). Because Debt Yield excludes interest rate and amortization length, CMBS and bridge lenders use it alongside LTV and DSCR to measure day-one unlevered principal recovery risk.',
    irrLabel: '5-Year Internal Rate of Return (IRR)',
    irrDesc:
      'Solves for the annualized discount rate r where the Net Present Value (NPV) of Year 0 equity invested, Years 1–5 operating cash flows, and net Year 5 resale proceeds equals zero, using Newton-Raphson iteration (1e-6 tolerance) with bisection fallback and explicit sign-change validation.',
    yocLabel: 'Yield on Cost (Development Spread)',
    yocDesc:
      'Divides projected stabilized annual NOI by Total Project Cost (acquisition price plus hard/soft renovation CapEx and closing/carry costs). Comparing Yield on Cost against prevailing market exit cap rates isolates unlevered value creation in basis points (bps).',
    auditTitle: 'Editorial Review, Automated Formula Audits & Correction Policy',
    auditParagraphs: [
      'Every calculator on crecalculators.com is maintained and reviewed by independent developer Peter against a two-layer verification protocol before deployment: (1) Deterministic Unit Tests — core TypeScript calculation modules (loanCalculations.ts, dealAnalyzerCalculations.ts, irrCalculations.ts) are tested against hand-checked amortization schedules, boundary conditions (0% interest rate, $0 NOI, $0 equity, and irregular multi-sign cash flows), and strict rounding tolerances (±$1 / ±0.01%).',
      '(2) Primary-Source Cross-Checks — statutory deadlines, lending ratios, and rate benchmarks cite publicly verifiable federal and institutional publications (Federal Reserve H.15, Freddie Mac Optigo, OCC Handbook, and IRS IRC §1031 guidance) rather than unverified commentary. Hypothetical worked examples (such as our unified 24-unit $2,800,000 multifamily baseline) are explicitly labeled as educational modeling scenarios, and we never fabricate customer testimonials, unverified market quotes, or guaranteed return forecasts.',
      'Pre-deployment browser checks verify all routes for canonical tags, hreflang symmetry across active indexed editions, single-source FAQPage schema consistency, and mobile layout integrity at 360px, 768px, and 1280px viewports. All language editions run on the exact same TypeScript calculation engines, and outbound institutional citations are checked for HTTP 200 availability prior to each release. English (en) and Simplified Chinese (zh) are our currently indexed, fully localized editions with automated checks preventing mixed-language text; Spanish (es) and Portuguese (pt) remain browsable on the same calculation engine while full-guide editorial localization review is completed (temporarily set to noindex and excluded from sitemap and hreflang). All calculation inputs run 100% client-side in your browser without server-side persistence. If you identify a mathematical discrepancy, broken citation, or edge-case rounding issue on any page, email your input parameters to hello@crecalculators.com — verified formula bugs are patched, unit-tested, and redeployed promptly with full regression verification.',
    ],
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
    debtYieldLabel: 'Debt Yield（债务收益率）',
    debtYieldDesc:
      '以已核实的 12 个月净营业收入（NOI）除以初始优先级贷款本金（NOI ÷ 贷款金额）。由于该指标完全剥离利率与摊销年限，CMBS 与过桥贷款机构常将其与 LTV、DSCR 并列作为本金风险底线。',
    irrLabel: '5 年期内部收益率 (5-Year IRR)',
    irrDesc:
      '在给定第 0 年初始现金投入、第 1–5 年净现金流与第 5 年净卖出回款的条件下，采用牛顿迭代法（容差 1e-6）及二分法兜底求解使净现值（NPV）为零的年化折现率，并检验现金流变号次数。',
    yocLabel: 'Yield on Cost（成本收益率与开发利差）',
    yocDesc:
      '以稳定后年度 NOI 除以总项目成本（收购价 + 翻新改造资本开支 + 交割及持有成本）。将其与市场退出 Cap Rate 对比，可按基点（bps）量化改造与开发的无杠杆增值利差。',
    auditTitle: '内容审核、自动化公式核验与勘误机制',
    auditParagraphs: [
      'crecalculators.com 上的全部计算器均由独立开发者 Peter 在上线前执行双层核验协议：（1）确定性单元测试——核心 TypeScript 计算模块（loanCalculations.ts、dealAnalyzerCalculations.ts、irrCalculations.ts）均对照手算分期表与边界用例（0% 利率、$0 NOI、$0 首付及多变号现金流）进行自动化回归校验，误差控制在 ±$1 / ±0.01% 以内。',
      '（2）一手出处交叉核对与多语索引策略——税法期限、审贷比率与无风险基准利率均引用美联储 H.15、Freddie Mac Optigo、OCC 手册与 IRS IRC §1031 等公开官方文件。当前全站开放搜索引擎索引并完成全文人工本地化校对的语种为英文（en）与简体中文（zh）；西班牙语（es）与葡萄牙语（pt）处于持续全文本地化审校阶段，暂设 noindex 且不纳入 sitemap 与 hreflang。如您在任何页面发现公式差异、失效引用或边界舍入问题，请将输入参数发送至 hello@crecalculators.com，核实后将第一时间修复并回归测试。',
    ],
    regionalNotes: {
      title: '中国与跨境投资者赴美商业地产测算特别说明',
      paragraphs: [
        '**跨境持有结构与法定税务常识（非税务或法律建议）：** 跨境投资人购置美国商业地产时，常会了解有限责任公司（LLC）等责任隔离结构，并需关注两项公开法定税务规则。第一，依据美国国税局 [IRS FIRPTA 预扣税规则 (IRC §1445)](https://www.irs.gov/individuals/international-taxpayers/firpta-withholding)，非美税务居民出售美国不动产权益时，买方通常须按总成交对价的 **15%** 进行法定预扣（后续通过美国税表申报多退少补）。第二，依据 [IRS 非居民遗产税说明](https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states)，非美居民个人直接持有位于美国境内的不动产时，联邦遗产税的法定申报起征点为 **$60,000**（而非美国公民或居民适用的高额免税额）。以上内容仅作公开法规常识提示，不构成任何税务筹划或法律架构建议，具体结构请务必咨询美国注册会计师及执业律师，并参阅本站 [免责声明](/zh/disclaimer/)。',
        '**中美商业贷款成数（LTV）与摊销口径差异：** 国内住宅按揭通常关注最长 30 年等额本息及成数限制，而美国商业地产抵押贷款（CRE Loan）属于“短期到期 + 长期摊销”的商业信贷口径。常规美国商业地产贷款成数（LTV）常见在 **55% 至 75%** 之间；符合稳定运营标准的多户公寓项目，参考 [Freddie Mac Optigo 固定利率条款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 与 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的审贷框架，在满足 1.25x 摊销口径 DSCR 的前提下最高可达 75%–80% LTV，但贷款期限通常仅 5 至 10 年（按 25–30 年摊销），到期需通过再融资或出售偿付气球贷尾款（Balloon）。',
        '**跨境资金与外汇合规提醒：** 涉及人民币换汇或跨境资金出境投资海外不动产时，须严格遵守[国家外汇管理局 (SAFE)](https://www.safe.gov.cn/) 现行个人与机构外汇管理规定及银行合规审查；本站所有计算器仅处理美元交易现金流逻辑，具体合规路径请见 [免责声明](/zh/disclaimer/)。',
      ],
      reviewBadge: '本页由人工编辑校对 · 校对日期：2026 年 12 月 8 日',
    },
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
    metaTitle: 'Metodología de Cálculo y Estándares CRE | CRE Calculators',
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
    debtYieldLabel: 'Debt Yield (Rendimiento de la Deuda)',
    debtYieldDesc:
      'Divide el NOI anual verificado de 12 meses entre el principal inicial del préstamo sénior (NOI ÷ Préstamo). Al excluir la tasa de interés y el plazo de amortización, los acreedores CMBS y puente lo usan junto al LTV y DSCR.',
    irrLabel: 'TIR a 5 Años (5-Year IRR)',
    irrDesc:
      'Resuelve la tasa anual de descuento r donde el Valor Presente Neto (NPV) del capital inicial, los flujos de los años 1–5 y la venta neta en el año 5 es igual a cero, mediante Newton-Raphson (tolerancia 1e-6) con respaldo de bisección.',
    yocLabel: 'Yield on Cost (Rendimiento sobre Costo)',
    yocDesc:
      'Divide el NOI anual estabilizado proyectado entre el Costo Total del Proyecto (adquisición más CapEx de renovación y costos de cierre/tenencia) para medir el diferencial de desarrollo frente al Cap Rate de mercado.',
    auditTitle: 'Revisión Editorial, Auditoría Automatizada y Correcciones',
    auditParagraphs: [
      'Cada calculadora en crecalculators.com es mantenida y revisada por el desarrollador independiente Peter bajo un protocolo de verificación en dos capas antes de cada despliegue: (1) Pruebas unitarias deterministas sobre los módulos TypeScript (loanCalculations.ts, dealAnalyzerCalculations.ts, irrCalculations.ts) frente a ejemplos resueltos a mano y casos límite (tasa 0%, NOI $0, enganche $0 y flujos irregulares) dentro de tolerancias estrictas (±$1 / ±0.01%).',
      '(2) Verificación contra fuentes primarias oficiales (Reserva Federal H.15, Freddie Mac Optigo, Manual de la OCC y guías del IRS para IRC §1031). Si detecta alguna discrepancia matemática o enlace roto, envíe sus parámetros a hello@crecalculators.com para corrección inmediata.',
    ],
    regionalNotes: {
      title: 'Contexto para Inversionistas de España y América Latina',
      paragraphs: [
        '**Rentabilidad bruta frente a Cap Rate neto (NOI):** En portales inmobiliarios y estadísticas del mercado residencial de España —como los indicadores del [Banco de España](https://www.bde.es/) y los índices de alquiler del [Instituto Nacional de Estadística (INE)](https://www.ine.es/)— es habitual expresar la *rentabilidad bruta por alquiler* dividiendo la renta anual bruta entre el precio de compra. En contraste, el **Cap Rate** institucional de Estados Unidos es estrictamente una métrica **neta** (*tasa de capitalización neta*): antes de dividir entre el precio de adquisición, deduce la pérdida por vacancia, el impuesto predial (equivalente al IBI o predial municipal), seguros, administración, mantenimiento rutinario y suministros pagados por el propietario. Introducir una rentabilidad bruta directamente como Cap Rate sobreestima el flujo operativo real.',
        '**Estructuras de deuda, LTV y tasas fijas frente a variables:** En España y la zona euro (cuyos tipos de referencia y estadísticas monetarias publica el [Banco Central Europeo — BCE](https://www.ecb.europa.eu/stats/html/index.en.html)), así como en grandes economías latinoamericanas donde el crédito corporativo e inmobiliario suele indexarse a la tasa de política monetaria local (por ejemplo, la tasa objetivo publicada por el [Banco de México — Banxico](https://www.banxico.org.mx/)), las hipotecas comerciales con frecuencia utilizan tramos variables o revisiones periódicas. Por el contrario, los préstamos multifamiliares estadounidenses se cotizan habitualmente a tasa fija a 5, 7 o 10 años sobre los rendimientos del Tesoro de la [Reserva Federal H.15](https://www.federalreserve.gov/releases/h15/), dimensionados mediante límites de LTV y DSCR descritos en el [Manual de Crédito Comercial de la OCC](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        '**Riesgo cambiario al modelar en moneda local:** Si evalúa activos en dólares estadounidenses desde euros, pesos mexicanos u otras divisas latinoamericanas, las variaciones del tipo de cambio alteran tanto el servicio real de la deuda como el retorno neto al vender. Nuestras calculadoras modelan flujos homogéneos y no constituyen asesoramiento financiero, fiscal ni legal; consulte el [Aviso Legal completo](/es/disclaimer/).',
      ],
      reviewBadge: 'Nota regional revisada por un editor humano · Edición en revisión editorial completa (noindex temporal) · 8 de diciembre de 2026',
    },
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
    metaTitle: 'Metodologia de Cálculo e Padrões CRE | CRE Calculators',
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
    debtYieldLabel: 'Debt Yield (Rendimento da Dívida)',
    debtYieldDesc:
      'Divide o NOI anual verificado de 12 meses pelo principal inicial da dívida sênior (NOI ÷ Empréstimo). Como exclui taxa de juros e prazo de amortização, credores CMBS e fundos de crédito o utilizam junto ao LTV e DSCR.',
    irrLabel: 'TIR em 5 Anos (5-Year IRR)',
    irrDesc:
      'Calcula a taxa de desconto anual r em que o Valor Presente Líquido (NPV) do capital inicial, dos fluxos dos anos 1–5 e da venda líquida no ano 5 é igual a zero, usando Newton-Raphson (tolerância 1e-6) com contingência por bissecção.',
    yocLabel: 'Yield on Cost (Retorno sobre o Custo)',
    yocDesc:
      'Divide o NOI anual estabilizado projetado pelo Custo Total do Projeto (aquisição mais CapEx de reforma e custos de fechamento/carregamento) para medir o spread de desenvolvimento frente ao Cap Rate de mercado.',
    auditTitle: 'Revisão Editorial, Auditoria Automatizada e Política de Correção',
    auditParagraphs: [
      'Cada calculadora do crecalculators.com é mantida e revisada pelo desenvolvedor independente Peter segundo um protocolo de verificação em duas camadas antes do lançamento: (1) Testes unitários determinísticos nos módulos TypeScript (loanCalculations.ts, dealAnalyzerCalculations.ts, irrCalculations.ts) comparados a planilhas manuais e casos extremos (taxa 0%, NOI $0, entrada $0 e fluxos irregulares) com tolerância de ±$1 / ±0,01%.',
      '(2) Conferência com fontes primárias oficiais (Federal Reserve H.15, Freddie Mac Optigo, Manual do OCC e orientações do IRS sobre IRC §1031). Se identificar qualquer divergência matemática ou link quebrado, envie seus parâmetros para hello@crecalculators.com para correção e teste de regressão imediatos.',
    ],
    regionalNotes: {
      title: 'Contexto para Investidores de Portugal e do Brasil',
      paragraphs: [
        '**Yield bruto de locação vs. Cap Rate líquido (NOI):** Em anúncios comerciais e séries estatísticas de mercados lusófonos —como os indicadores habitacionais e de arrendamento do [Instituto Nacional de Estatística de Portugal (INE)](https://www.ine.pt/)— o retorno costuma ser apresentado como *yield bruto* (aluguel anual bruto dividido pelo preço do imóvel). Já o **Cap Rate** usado na análise institucional dos Estados Unidos mede exclusivamente a **taxa de capitalização líquida**: ele exige deduzir vacância estimada, seguros, administração, manutenção recorrente e impostos prediais não reembolsados antes de dividir o NOI pelo valor de aquisição. Comparar um retorno bruto com um Cap Rate líquido distorce a avaliação do ativo.',
        '**Taxa Selic, indexadores brasileiros e padrões da Zona do Euro:** No Brasil, operações de crédito imobiliário comercial e certificados de recebíveis imobiliários (CRI) negociados na [B3 — Brasil, Bolsa, Balcão](https://www.b3.com.br/) frequentemente empregam taxas pós-fixadas ou atreladas à inflação e à [Taxa Selic definida pelo Banco Central do Brasil](https://www.bcb.gov.br/controleinflacao/taxaselic). Em Portugal, os financiamentos acompanham referências da Zona do Euro publicadas pelo [Banco Central Europeu (BCE)](https://www.ecb.europa.eu/stats/html/index.en.html). Nos Estados Unidos, os financiamentos comerciais analisados em nossas calculadoras costumam basear-se nos títulos do Tesouro da [Reserva Federal H.15](https://www.federalreserve.gov/releases/h15/) com prazos de 5 a 10 anos e amortização em 25 a 30 anos.',
        '**Custos de posse (IMI / IPTU) e risco cambial:** Ao adaptar nossas planilhas para imóveis em Portugal ou no Brasil, tributos municipais recorrentes pagos pelo proprietário —como o Imposto Municipal sobre Imóveis (IMI) previsto no [Código do IMI no Diário da República](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2003-34438575) ou o IPTU no Brasil— devem ser somados às despesas operacionais (OpEx) antes de calcular o NOI. Investidores com patrimônio em reais ou euros expostos a ativos em dólares devem também considerar a volatilidade cambial; consulte o [Aviso Legal completo](/pt/disclaimer/).',
      ],
      reviewBadge: 'Nota regional revisada por um editor humano · Edição em revisão editorial completa (noindex temporário) · 8 de dezembro de 2026',
    },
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
    <div className="max-w-4xl mx-auto space-y-10 py-4">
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

            {/* Debt Yield */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.debtYieldLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">Debt Yield = (Annual NOI / Loan Amount) × 100%</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.debtYieldDesc}
              </p>
            </div>

            {/* 5-Year IRR */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.irrLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">0 = Σ [ CF_t / (1 + IRR)^t ] (t = 0..5)</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.irrDesc}
              </p>
            </div>

            {/* Yield on Cost */}
            <div className="pt-4 space-y-1.5">
              <span className="font-bold text-slate-900">
                {copy.yocLabel}
              </span>
              <p className="text-slate-600 font-mono bg-slate-100 p-2.5 rounded-lg text-xs">Yield on Cost = (Stabilized Annual NOI / Total Project Cost) × 100%</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {copy.yocDesc}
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

        {/* Editorial Review & Correction Policy */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {copy.auditTitle}
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {copy.auditParagraphs.map((p, idx) => (
              <p key={idx}><EmailOffText text={p} /></p>
            ))}
          </div>
        </section>

        {copy.regionalNotes && (
          <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 space-y-4 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-600" />
              {copy.regionalNotes.title}
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {copy.regionalNotes.paragraphs.map((p, idx) => (
                <MarkdownContent key={idx} content={p} />
              ))}
            </div>
            <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
              {copy.regionalNotes.reviewBadge}
            </p>
          </section>
        )}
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
    </div>
  );
}
