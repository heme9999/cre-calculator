import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { Calculator } from 'lucide-react';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

interface FormulaRow {
  metric: string;
  formula: string;
  inputs: string;
  edgeCase: string;
}

interface MethodologyCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  subtitle: string;
  introTitle: string;
  introParagraphs: string[];
  tableTitle: string;
  tableIntro: string;
  colMetric: string;
  colFormula: string;
  colInputs: string;
  colEdgeCase: string;
  formulas: FormulaRow[];
  assumptionsTitle: string;
  assumptionsParagraphs: string[];
  sourcesTitle: string;
  sourcesParagraphs: string[];
  regionalFootnote?: string;
  relatedTitle: string;
  editorialLinkText: string;
  authorsLinkText: string;
  lastUpdated: string;
}

const METHODOLOGY_COPY: Record<Locale, MethodologyCopy> = {
  en: {
    metaTitle: 'Methodology: How CRE Calculators Works',
    metaDescription:
      'Formulas, rounding rules, edge-case guards, and public data sources behind every commercial real estate calculator on crecalculators.com.',
    badge: 'Formulas & Underwriting Architecture',
    h1: 'Methodology: How CRE Calculators Works',
    subtitle:
      'Transparent formulas, deterministic client-side execution, and verifiable public benchmarks for commercial real estate screening.',
    introTitle: '1. Pure Client-Side Calculation Architecture',
    introParagraphs: [
      'Every calculator on crecalculators.com executes 100% locally in your web browser using deterministic TypeScript math modules. Your property purchase prices, rent rolls, operating expenses, loan terms, and sensitivity assumptions never leave your device and are never transmitted to or stored on a backend server.',
      'To ensure consistency across standalone tools and the master Deal Analyzer, every metric shares a single underlying calculation library. For example, our benchmark $2,800,000 multifamily property ($227,200 NOI, $1,950,000 loan at 6.50% over 25 years, $158,185 annual debt service) produces the exact same 8.11% Cap Rate, 1.44x DSCR, 8.12% Cash-on-Cash Return, and 11.65% Debt Yield whether modeled in an individual calculator or the full Deal Analyzer.',
    ],
    tableTitle: '2. Core Underwriting Formulas (8 Metrics)',
    tableIntro:
      'Below are the exact mathematical definitions implemented across our eight core underwriting metrics, together with required inputs and boundary guards:',
    colMetric: 'Metric',
    colFormula: 'Formula',
    colInputs: 'Primary Inputs',
    colEdgeCase: 'Edge-Case Guard',
    formulas: [
      {
        metric: 'Net Operating Income (NOI)',
        formula: 'NOI = Effective Gross Income (EGI) − Operating Expenses',
        inputs: 'Gross Potential Rent, Vacancy & Credit Loss, Other Income, OpEx (excluding debt)',
        edgeCase: 'If vacancy reaches 100%, EGI is floored at other income; CapEx reserves are tracked separately.',
      },
      {
        metric: 'Capitalization Rate (Cap Rate)',
        formula: 'Cap Rate = (Annual NOI ÷ Purchase Price) × 100%',
        inputs: 'Annual NOI ($), Purchase Price or Property Value ($)',
        edgeCase: 'Returns 0.00% safely when Purchase Price ≤ 0; unleveraged (ignores financing).',
      },
      {
        metric: 'Debt Service Coverage Ratio (DSCR)',
        formula: 'DSCR = Annual NOI ÷ Annual Debt Service',
        inputs: 'Annual NOI ($), Annual Principal + Interest Payments ($)',
        edgeCase: 'Returns 0.00x / N/A guard when Annual Debt Service ≤ 0 (all-cash acquisition).',
      },
      {
        metric: 'Cash-on-Cash Return (CoC)',
        formula: 'CoC = ((Annual NOI − Annual Debt Service) ÷ Total Cash Invested) × 100%',
        inputs: 'Annual NOI, Annual Debt Service, Down Payment + Closing Costs + Rehab',
        edgeCase: 'Handles negative pre-tax cash flow cleanly; guards against $0 total cash invested.',
      },
      {
        metric: 'Debt Yield',
        formula: 'Debt Yield = (Annual NOI ÷ Loan Amount) × 100%',
        inputs: 'Annual NOI ($), Proposed Senior Loan Amount ($)',
        edgeCase: 'Independent of interest rate and amortization; guards against $0 loan amount.',
      },
      {
        metric: 'Break-Even Ratio (BER)',
        formula: 'BER = ((Operating Expenses + Annual Debt Service) ÷ EGI) × 100%',
        inputs: 'Operating Expenses, Annual Debt Service, Effective Gross Income',
        edgeCase: 'Measures expense + debt share of EGI (not an occupancy percentage); guarded when EGI ≤ 0.',
      },
      {
        metric: 'Internal Rate of Return (IRR)',
        formula: 'Σ [ CF_t ÷ (1 + IRR)^t ] = 0 for t = 0 … N',
        inputs: 'Initial Equity Outflow (t=0), Annual Net Cash Flows, Net Sale Proceeds (t=N)',
        edgeCase: 'Solved via bounded bisection + Newton-Raphson; flags non-convergent all-negative streams.',
      },
      {
        metric: 'Yield on Cost (YoC)',
        formula: 'YoC = (Stabilized Annual NOI ÷ Total Project Cost) × 100%',
        inputs: 'Stabilized Annual NOI, Land/Acquisition Cost + Hard & Soft Development Costs',
        edgeCase: 'Compares development spread (YoC − Exit Cap Rate); guards against $0 project cost.',
      },
    ],
    assumptionsTitle: '3. Amortization, Rounding & Stress-Test Conventions',
    assumptionsParagraphs: [
      'Debt service calculations use standard monthly compounding: monthly rate r = annual rate ÷ 12 and total periods n = amortization years × 12. When interest rate equals 0%, monthly payment falls back cleanly to Principal ÷ n without division-by-zero errors. Annual debt service equals Monthly Payment × 12.',
      'Intermediate calculations retain full IEEE-754 double precision in JavaScript/TypeScript. Display values round to standard market conventions: 2 decimal places for percentages (Cap Rate, CoC, Debt Yield, BER, IRR, YoC), 2 decimal places with an "x" suffix for DSCR (e.g., 1.34x), and nearest whole dollar for annual cash flows and loan sizing outputs.',
      'Default stress tests apply simultaneous downside shocks—such as +5 percentage points of vacancy and +100 basis points (+1.00%) on the loan interest rate—so investors can inspect how quickly DSCR compresses toward typical 1.15x–1.25x lender covenants.',
      'For commercial loan sizing, our DSCR Calculator evaluates the binding constraint across three independent lender caps—Maximum LTV Loan, Maximum Debt Yield Loan, and Maximum DSCR Loan—returning `min(LTV Cap, Debt Yield Cap, DSCR Cap)` so borrowers immediately see which underwriting limit restricts proceeds first. All cash-flow, Cash-on-Cash, and IRR figures are modeled on a pre-tax basis and exclude investor-specific marginal income tax rates, depreciation schedules, or entity-level waterfall promotes.',
    ],
    sourcesTitle: '4. Public Benchmarks & Verification Standards',
    sourcesParagraphs: [
      'Benchmark ranges and underwriting conventions referenced across our guides rely exclusively on verifiable public documents: the Federal Reserve H.15 Selected Interest Rates release, Freddie Mac Optigo Multifamily fixed-rate term sheets, the Office of the Comptroller of the Currency (OCC) Commercial Real Estate Lending Handbook, and IRS Section 1031 Like-Kind Exchange guidance.',
      'Every formula update is checked against hand-worked examples and automated unit tests (covering 0% interest rates, $0 NOI, negative cash flow, and IRR root convergence) before deployment.',
    ],
    relatedTitle: 'Related Governance Pages',
    editorialLinkText: 'Read our Editorial Standards & Fact-Checking Policy',
    authorsLinkText: 'Meet the Author & Verification Workflow',
    lastUpdated: 'Last reviewed: December 2026.',
  },
  zh: {
    metaTitle: '计算方法论与公式说明 | CRE Calculators',
    metaDescription:
      '了解 CRE Calculators 全站 8 项核心商业地产指标的数学公式、月度摊销逻辑、边界条件保护及公开数据出处。',
    badge: '公式与承销计算架构',
    h1: '计算方法论：CRE Calculators 如何运作',
    subtitle:
      '公开透明的财务公式、纯客户端确定性运算与可核验的美国商业地产公开基准。',
    introTitle: '1. 纯浏览器端确定性计算架构',
    introParagraphs: [
      'crecalculators.com 上的每一款计算器均在您的本地浏览器中通过确定性的 TypeScript 数学模块 100% 本地运行。您输入的物业报价、租金表、运营支出、贷款条款及压力测试假设绝不会离开您的设备，也不会上传或存储至任何后端服务器。',
      '为保证单项计算器与综合 Deal Analyzer 的结果完全一致，全站共用同一套底层计算库。例如，基准 $2,800,000 多户住宅案例（NOI $227,200、贷款 $1,950,000、利率 6.50%、25 年摊销、年还本付息 $158,185），无论在单项工具还是 Deal Analyzer 中，均得出完全一致的 8.11% Cap Rate、1.44x DSCR、8.12% 现金回报率与 11.65% 债务收益率。',
    ],
    tableTitle: '2. 核心承销公式总表（8 项核心指标）',
    tableIntro:
      '下表列出了本站 8 项核心商业地产承销指标的精确数学定义、主要输入项与边界保护逻辑：',
    colMetric: '指标名称',
    colFormula: '数学公式',
    colInputs: '主要输入项',
    colEdgeCase: '边界条件保护',
    formulas: [
      {
        metric: '净运营收入 (NOI)',
        formula: 'NOI = 有效毛收入 (EGI) − 运营支出 (OpEx)',
        inputs: '潜在毛租金、空置与坏账损失、其他收入、运营支出（不含还贷）',
        edgeCase: '空置率达 100% 时 EGI 下限为其他收入；资本性支出 (CapEx) 单独列示。',
      },
      {
        metric: '资本化率 (Cap Rate)',
        formula: 'Cap Rate = (年化 NOI ÷ 购买价格) × 100%',
        inputs: '年化 NOI ($)、物业购买价格或估值 ($)',
        edgeCase: '当购买价格 ≤ 0 时安全返回 0.00%；衡量无杠杆全款收益。',
      },
      {
        metric: '偿债备付率 (DSCR)',
        formula: 'DSCR = 年化 NOI ÷ 年度还本付息额 (ADS)',
        inputs: '年化 NOI ($)、年度本金与利息还款总额 ($)',
        edgeCase: '当年度还本付息额 ≤ 0（全款收购）时触发除零保护。',
      },
      {
        metric: '现金回报率 (Cash-on-Cash)',
        formula: 'CoC = ((年化 NOI − 年度还贷额) ÷ 实际投入总现金) × 100%',
        inputs: '年化 NOI、年度还贷额、首付 + 交易过户费 + 翻新资金',
        edgeCase: '支持负现金流精确显示，并对总现金投入为 $0 进行保护。',
      },
      {
        metric: '债务收益率 (Debt Yield)',
        formula: 'Debt Yield = (年化 NOI ÷ 贷款总额) × 100%',
        inputs: '年化 NOI ($)、拟申请优先贷款本金 ($)',
        edgeCase: '不受利率与摊销年限影响；对贷款总额为 $0 进行保护。',
      },
      {
        metric: '收支平衡比 (BER)',
        formula: 'BER = ((运营支出 + 年度还贷额) ÷ EGI) × 100%',
        inputs: '运营支出、年度还本付息额、有效毛收入 (EGI)',
        edgeCase: '衡量支出与还贷占有效毛收入的比例（并非入住率）；EGI ≤ 0 时安全拦截。',
      },
      {
        metric: '内部收益率 (IRR)',
        formula: 'Σ [ CF_t ÷ (1 + IRR)^t ] = 0（t = 0 … N）',
        inputs: '期初权益现金流出 (t=0)、各年净现金流、期末净处置收入 (t=N)',
        edgeCase: '采用区间二分法 + 牛顿迭代求解；对全负现金流提示无法收敛。',
      },
      {
        metric: '成本收益率 (Yield on Cost)',
        formula: 'YoC = (稳定期年化 NOI ÷ 项目总开发成本) × 100%',
        inputs: '稳定期年化 NOI、土地/收购成本 + 硬成本与软成本',
        edgeCase: '用于对比开发利差（YoC − 退出 Cap Rate）；对总成本为 $0 进行保护。',
      },
    ],
    assumptionsTitle: '3. 摊销规则、精度舍入与压力测试约定',
    assumptionsParagraphs: [
      '贷款还本付息采用标准按月复利摊销：月利率 r = 年利率 ÷ 12，总期数 n = 摊销年数 × 12。当利率为 0% 时，月供自动回退为 本金 ÷ n，避免除零异常；年度还本付息额 = 月供 × 12。',
      '中间运算全程保留 IEEE-754 双精度浮点数。界面展示遵循行业惯例：百分比保留两位小数（如 Cap Rate、CoC、Debt Yield、BER、IRR、YoC），DSCR 保留两位小数并附带 "x" 后缀（如 1.34x），年度现金流与最大可贷额度四舍五入至整数美元。',
      '默认压力测试同步施加下行冲击（例如空置率上升 5 个百分点且贷款利率上浮 100 个基点 +1.00%），帮助投资者直观检验 DSCR 何时逼近 1.15x–1.25x 的银行红线。',
    ],
    sourcesTitle: '4. 公开数据出处与核验标准',
    sourcesParagraphs: [
      '全站指南引用的利率区间与承销惯例均源自公开可查的权威机构文献：美联储 H.15 利率统计公报、Freddie Mac Optigo 多户住宅固定利率产品条款、美国货币监理署（OCC）《商业地产贷款手册》以及美国国税局（IRS）第 1031 条款指引。',
      '每次公式更新均需通过手算案例核对与自动化单元测试（覆盖 0% 利率、$0 NOI、负现金流与 IRR 收敛性），核验通过后方可部署上线。',
    ],
    relatedTitle: '相关规范页面',
    editorialLinkText: '阅读我们的《编辑标准与事实核验政策》',
    authorsLinkText: '查看《作者简介与核验工作流》',
    lastUpdated: '最后复核：2026 年 12 月。',
  },
  es: {
    metaTitle: 'Metodología y Fórmulas | CRE Calculators',
    metaDescription:
      'Fórmulas exactas, reglas de redondeo, casos límite y fuentes públicas detrás de cada calculadora en crecalculators.com.',
    badge: 'Fórmulas y Arquitectura de Análisis',
    h1: 'Metodología: Cómo Funciona CRE Calculators',
    subtitle:
      'Fórmulas transparentes, ejecución determinista en el navegador y referencias públicas verificables para bienes raíces comerciales.',
    introTitle: '1. Arquitectura de Cálculo 100% en el Navegador',
    introParagraphs: [
      'Cada calculadora en crecalculators.com se ejecuta íntegramente en su navegador mediante módulos matemáticos deterministas en TypeScript. Sus precios de compra, ingresos por renta, gastos operativos y condiciones de financiamiento nunca salen de su dispositivo ni se envían a ningún servidor.',
      'Todas las herramientas comparten una única biblioteca matemática central. Por ejemplo, nuestra propiedad multifamiliar de referencia de $2,800,000 (NOI de $227,200, préstamo de $1,950,000 al 6.50% a 25 años y servicio anual de deuda de $158,185) arroja exactamente 8.11% de Cap Rate, 1.44x de DSCR, 8.12% de retorno sobre efectivo y 11.65% de Debt Yield en cualquier módulo.',
    ],
    tableTitle: '2. Fórmulas Principales de Suscripción (8 Métricas)',
    tableIntro:
      'A continuación se muestran las definiciones matemáticas exactas implementadas en nuestras ocho métricas principales y sus controles de casos límite:',
    colMetric: 'Métrica',
    colFormula: 'Fórmula',
    colInputs: 'Entradas Principales',
    colEdgeCase: 'Control de Casos Límite',
    formulas: [
      {
        metric: 'Ingreso Operativo Neto (NOI)',
        formula: 'NOI = Ingreso Bruto Efectivo (EGI) − Gastos Operativos',
        inputs: 'Renta Bruta Potencial, Vacancia, Otros Ingresos, Gastos Operativos',
        edgeCase: 'Si la vacancia es del 100%, el EGI toma como piso otros ingresos; el CapEx se separa.',
      },
      {
        metric: 'Tasa de Capitalización (Cap Rate)',
        formula: 'Cap Rate = (NOI Anual ÷ Precio de Compra) × 100%',
        inputs: 'NOI Anual ($), Precio de Compra o Valor del Inmueble ($)',
        edgeCase: 'Devuelve 0.00% de forma segura cuando el Precio ≤ 0; medición sin apalancamiento.',
      },
      {
        metric: 'Cobertura del Servicio de Deuda (DSCR)',
        formula: 'DSCR = NOI Anual ÷ Servicio Anual de Deuda',
        inputs: 'NOI Anual ($), Pagos Anuales de Capital e Intereses ($)',
        edgeCase: 'Protección contra división por cero cuando el servicio de deuda ≤ 0 (compra al contado).',
      },
      {
        metric: 'Retorno sobre Efectivo (CoC)',
        formula: 'CoC = ((NOI Anual − Servicio de Deuda) ÷ Efectivo Total Invertido) × 100%',
        inputs: 'NOI Anual, Servicio de Deuda, Enganche + Costos de Cierre + Mejoras',
        edgeCase: 'Admite flujo de caja negativo y protege contra efectivo invertido igual a $0.',
      },
      {
        metric: 'Rendimiento de Deuda (Debt Yield)',
        formula: 'Debt Yield = (NOI Anual ÷ Monto del Préstamo) × 100%',
        inputs: 'NOI Anual ($), Monto del Préstamo Senior Propuesto ($)',
        edgeCase: 'Independiente de la tasa de interés y plazo; protegido cuando el préstamo es $0.',
      },
      {
        metric: 'Ratio de Punto de Equilibrio (BER)',
        formula: 'BER = ((Gastos Operativos + Servicio de Deuda) ÷ EGI) × 100%',
        inputs: 'Gastos Operativos, Servicio Anual de Deuda, Ingreso Bruto Efectivo',
        edgeCase: 'Mide proporción de gastos + deuda sobre EGI (no es porcentaje de ocupación).',
      },
      {
        metric: 'Tasa Interna de Retorno (TIR / IRR)',
        formula: 'Σ [ CF_t ÷ (1 + IRR)^t ] = 0 para t = 0 … N',
        inputs: 'Capital Inicial (t=0), Flujos Anuales Netos, Ingreso Neto por Venta (t=N)',
        edgeCase: 'Resuelto mediante bisección acotada + Newton-Raphson; detecta flujos no convergentes.',
      },
      {
        metric: 'Rendimiento sobre Costo (YoC)',
        formula: 'YoC = (NOI Anual Estabilizado ÷ Costo Total del Proyecto) × 100%',
        inputs: 'NOI Estabilizado, Terreno/Adquisición + Costos Duros y Blandos',
        edgeCase: 'Mide el diferencial de desarrollo (YoC − Cap Rate de salida); protegido si costo ≤ 0.',
      },
    ],
    assumptionsTitle: '3. Amortización, Redondeo y Pruebas de Estrés',
    assumptionsParagraphs: [
      'El servicio de deuda utiliza capitalización mensual estándar: tasa mensual r = tasa anual ÷ 12 y periodos totales n = años de amortización × 12. Cuando la tasa es 0%, la cuota mensual equivale a Capital ÷ n sin errores de división por cero.',
      'Los cálculos intermedios conservan doble precisión IEEE-754. Los resultados visibles se redondean a dos decimales para porcentajes, dos decimales con sufijo "x" para el DSCR (ej. 1.34x) y al dólar entero más cercano para flujos de caja anuales.',
      'Las pruebas de estrés predeterminadas combinan choques simultáneos —como +5 puntos porcentuales de vacancia y +100 puntos base en tasa— para evaluar la compresión del DSCR hacia umbrales bancarios típicos de 1.15x–1.25x.',
    ],
    sourcesTitle: '4. Fuentes Públicas y Estándares de Verificación',
    sourcesParagraphs: [
      'Las referencias de mercado citadas en nuestras guías provienen exclusivamente de documentos públicos verificables: el boletín H.15 de la Reserva Federal, las guías Freddie Mac Optigo, el Manual de Crédito Inmobiliario Comercial de la OCC y las guías del IRS sobre intercambios Sección 1031.',
      'Cada cambio en fórmulas se valida con ejemplos resueltos a mano y pruebas unitarias automatizadas antes de su publicación.',
    ],
    regionalFootnote:
      'Nota regional: Todas las fórmulas siguen convenciones estándar de bienes raíces comerciales de EE. UU. (amortización mensual, moneda USD y umbrales DSCR de banca estadounidense); los impuestos locales y prácticas de indexación por inflación en Latinoamérica o España deben ajustarse en los gastos operativos o en el flujo proyectado.',
    relatedTitle: 'Páginas de Gobernanza Relacionadas',
    editorialLinkText: 'Leer Estándares Editoriales y Verificación de Datos',
    authorsLinkText: 'Conocer al Autor y Proceso de Verificación',
    lastUpdated: 'Última revisión: diciembre de 2026.',
  },
  pt: {
    metaTitle: 'Metodologia e Fórmulas | CRE Calculators',
    metaDescription:
      'Fórmulas exatas, regras de arredondamento, casos extremos e fontes públicas por trás de cada calculadora em crecalculators.com.',
    badge: 'Fórmulas e Arquitetura de Análise',
    h1: 'Metodologia: Como o CRE Calculators Funciona',
    subtitle:
      'Fórmulas transparentes, execução determinística no navegador e referências públicas verificáveis para imóveis comerciais.',
    introTitle: '1. Arquitetura de Cálculo 100% no Navegador',
    introParagraphs: [
      'Cada calculadora em crecalculators.com é executada integralmente no seu navegador usando módulos matemáticos determinísticos em TypeScript. Seus preços de compra, receitas de aluguel, despesas operacionais e premissas de financiamento nunca saem do seu dispositivo nem são enviados a servidores.',
      'Todas as ferramentas compartilham uma única biblioteca matemática central. Por exemplo, nosso imóvel multifamiliar de referência de $2,800,000 (NOI de $227,200, financiamento de $1,950,000 a 6.50% em 25 anos e serviço anual da dívida de $158,185) produz exatamente 8.11% de Cap Rate, 1.44x de DSCR, 8.12% de retorno sobre caixa e 11.65% de Debt Yield em qualquer módulo.',
    ],
    tableTitle: '2. Fórmulas Principais de Subscrição (8 Métricas)',
    tableIntro:
      'Abaixo estão as definições matemáticas exatas implementadas nas oito métricas principais do site e suas proteções de casos extremos:',
    colMetric: 'Métrica',
    colFormula: 'Fórmula',
    colInputs: 'Entradas Principais',
    colEdgeCase: 'Proteção de Casos Extremos',
    formulas: [
      {
        metric: 'Receita Operacional Líquida (NOI)',
        formula: 'NOI = Receita Bruta Efetiva (EGI) − Despesas Operacionais',
        inputs: 'Receita Potencial Bruta, Vacância, Outras Receitas, Despesas Operacionais',
        edgeCase: 'Se a vacância atingir 100%, o EGI assume o piso de outras receitas; CapEx fica separado.',
      },
      {
        metric: 'Taxa de Capitalização (Cap Rate)',
        formula: 'Cap Rate = (NOI Anual ÷ Preço de Compra) × 100%',
        inputs: 'NOI Anual ($), Preço de Compra ou Valor do Imóvel ($)',
        edgeCase: 'Retorna 0.00% com segurança quando Preço ≤ 0; medição sem alavancagem.',
      },
      {
        metric: 'Índice de Cobertura da Dívida (DSCR)',
        formula: 'DSCR = NOI Anual ÷ Serviço Anual da Dívida',
        inputs: 'NOI Anual ($), Pagamentos Anuais de Principal e Juros ($)',
        edgeCase: 'Proteção contra divisão por zero quando o serviço da dívida ≤ 0 (compra à vista).',
      },
      {
        metric: 'Retorno sobre Caixa (CoC)',
        formula: 'CoC = ((NOI Anual − Serviço da Dívida) ÷ Caixa Total Investido) × 100%',
        inputs: 'NOI Anual, Serviço da Dívida, Entrada + Custos de Fechamento + Reformas',
        edgeCase: 'Trata fluxo de caixa negativo e protege contra caixa investido igual a $0.',
      },
      {
        metric: 'Rendimento da Dívida (Debt Yield)',
        formula: 'Debt Yield = (NOI Anual ÷ Valor do Empréstimo) × 100%',
        inputs: 'NOI Anual ($), Valor do Empréstimo Sênior Proposto ($)',
        edgeCase: 'Independente de taxa de juros e prazo; protegido quando o empréstimo é $0.',
      },
      {
        metric: 'Índice de Ponto de Equilíbrio (BER)',
        formula: 'BER = ((Despesas Operacionais + Serviço da Dívida) ÷ EGI) × 100%',
        inputs: 'Despesas Operacionais, Serviço Anual da Dívida, Receita Bruta Efetiva',
        edgeCase: 'Mede a parcela de despesas + dívida sobre a EGI (não é percentual de ocupação).',
      },
      {
        metric: 'Taxa Interna de Retorno (TIR / IRR)',
        formula: 'Σ [ CF_t ÷ (1 + IRR)^t ] = 0 para t = 0 … N',
        inputs: 'Capital Inicial (t=0), Fluxos Anuais Líquidos, Receita Líquida de Venda (t=N)',
        edgeCase: 'Resolvido por bisseção limitada + Newton-Raphson; sinaliza fluxos não convergentes.',
      },
      {
        metric: 'Rendimento sobre Custo (YoC)',
        formula: 'YoC = (NOI Anual Estabilizado ÷ Custo Total do Projeto) × 100%',
        inputs: 'NOI Estabilizado, Terreno/Aquisição + Custos Diretos e Indiretos',
        edgeCase: 'Mede o spread de desenvolvimento (YoC − Cap Rate de saída); protegido se custo ≤ 0.',
      },
    ],
    assumptionsTitle: '3. Amortização, Arredondamento e Testes de Estresse',
    assumptionsParagraphs: [
      'O serviço da dívida adota capitalização mensal padrão: taxa mensal r = taxa anual ÷ 12 e períodos totais n = anos de amortização × 12. Quando a taxa é 0%, a parcela mensal retorna Principal ÷ n sem erro de divisão por zero.',
      'Os cálculos intermediários mantêm precisão dupla IEEE-754. Os valores exibidos seguem convenções de mercado: duas casas decimais para percentuais, duas casas com sufixo "x" para DSCR (ex.: 1.34x) e dólar inteiro mais próximo para fluxos anuais.',
      'Os testes de estresse padrão aplicam choques simultâneos — como +5 pontos percentuais de vacância e +100 bps na taxa de juros — para avaliar a compressão do DSCR até limites bancários típicos de 1.15x–1.25x.',
    ],
    sourcesTitle: '4. Fontes Públicas e Padrões de Verificação',
    sourcesParagraphs: [
      'As faixas de referência citadas nos guias baseiam-se exclusivamente em documentos públicos verificáveis: boletim H.15 do Federal Reserve, parâmetros Freddie Mac Optigo, Manual de Crédito Imobiliário Comercial do OCC e orientações do IRS sobre a Seção 1031.',
      'Cada atualização de fórmula é conferida com exemplos resolvidos manualmente e testes unitários automatizados antes da publicação.',
    ],
    regionalFootnote:
      'Nota regional: Todas as fórmulas seguem convenções padrão de imóveis comerciais dos EUA (amortização mensal, moeda USD e limites de DSCR bancários norte-americanos); impostos locais e indexadores de inflação no Brasil ou em Portugal devem ser ajustados nas despesas operacionais ou nos fluxos projetados.',
    relatedTitle: 'Páginas de Governança Relacionadas',
    editorialLinkText: 'Ler Padrões Editoriais e Política de Verificação',
    authorsLinkText: 'Conhecer o Autor e Fluxo de Verificação',
    lastUpdated: 'Última revisão: dezembro de 2026.',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = METHODOLOGY_COPY[locale] || METHODOLOGY_COPY.en;

  return buildSeoMetadata({
    path: 'methodology',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function MethodologyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = METHODOLOGY_COPY[locale] || METHODOLOGY_COPY.en;
  const homeLabel = locale === 'zh' ? '首页' : locale === 'es' ? 'Inicio' : locale === 'pt' ? 'Início' : 'Home';

  return (
    <article className="max-w-4xl mx-auto space-y-8 py-6">
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
        <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{copy.h1}</span>
      </nav>

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>{copy.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {copy.h1}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          {copy.subtitle}
        </p>
      </header>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">{copy.introTitle}</h2>
        {copy.introParagraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-xl font-bold text-slate-900">{copy.tableTitle}</h2>
        <p className="text-sm sm:text-base text-slate-700">{copy.tableIntro}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="py-2.5 px-3 font-semibold">{copy.colMetric}</th>
                <th className="py-2.5 px-3 font-semibold">{copy.colFormula}</th>
                <th className="py-2.5 px-3 font-semibold">{copy.colInputs}</th>
                <th className="py-2.5 px-3 font-semibold">{copy.colEdgeCase}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {copy.formulas.map((row) => (
                <tr key={row.metric} className="align-top">
                  <td className="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">{row.metric}</td>
                  <td className="py-3 px-3 font-mono text-xs text-emerald-800 bg-emerald-50/40">{row.formula}</td>
                  <td className="py-3 px-3">{row.inputs}</td>
                  <td className="py-3 px-3">{row.edgeCase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">{copy.assumptionsTitle}</h2>
        {copy.assumptionsParagraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">{copy.sourcesTitle}</h2>
        {copy.sourcesParagraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
        {copy.regionalFootnote && (
          <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
            {copy.regionalFootnote}
          </p>
        )}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{copy.relatedTitle}</h3>
          <div className="flex flex-col sm:flex-row gap-3 text-sm font-medium">
            <Link href={`/${locale}/editorial/`} className="text-emerald-700 hover:underline">
              {copy.editorialLinkText} →
            </Link>
            <Link href={`/${locale}/authors/`} className="text-emerald-700 hover:underline">
              {copy.authorsLinkText} →
            </Link>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 pt-2">{copy.lastUpdated}</p>
      </section>
    </article>
  );
}
