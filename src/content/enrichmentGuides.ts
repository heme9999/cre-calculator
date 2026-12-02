import { ArticleGuideContent, CalculatorPageContent, GuideHubItem } from './types';

export const debtYieldByLocale: Record<'en' | 'zh' | 'es' | 'pt', CalculatorPageContent> = {
  en: {
    metaTitle: 'Debt Yield Calculator — Commercial Real Estate Loan Sizing',
    metaDescription: 'Free commercial real estate debt yield calculator: compute NOI divided by loan amount, size max loan by target debt yield, and compare LTV and DSCR.',
    h1: 'Commercial Debt Yield Calculator',
    subtitle: 'Evaluate lender risk independent of interest rate or amortization. Compute Debt Yield (NOI ÷ Loan Amount) or size maximum loan proceeds from a target Debt Yield.',
    whatIsTitle: 'What Is Debt Yield and Why Do Commercial Lenders Use It?',
    whatIsContent:
      'Debt Yield = Annual NOI ÷ Loan Amount — it measures a property’s unlevered annual Net Operating Income (NOI) as a percentage of the proposed senior mortgage principal. Unlike DSCR, which can look artificially healthy when interest rates are temporarily low or amortization is stretched to 30–40 years, Debt Yield strips out interest rate and amortization assumptions completely.\n\nIf a borrower defaults and the lender forecloses, Debt Yield equals the unleveraged cash return the lender would earn on its loan basis on day one. That is why CMBS lenders, debt funds, and bridge lenders treat Debt Yield as a pure principal-recovery guardrail alongside LTV and DSCR.',
    formulaTitle: 'Debt Yield & Max Loan Sizing Formulas',
    formulaCode:
      'Debt Yield (%) = (Annual NOI ÷ Loan Amount) × 100\nMax Loan Amount = Annual NOI ÷ Target Minimum Debt Yield',
    formulaVariables: [
      { label: 'Annual NOI', desc: 'Verified 12-month Net Operating Income in USD after normalized vacancy and operating expenses.' },
      { label: 'Loan Amount', desc: 'Initial proposed senior mortgage principal in USD.' },
      { label: 'Target Minimum Debt Yield', desc: 'Lender’s minimum unlevered return floor on loan basis (commonly 8.5%–11.0%+ in illustrative screening).' },
    ],
    exampleTitle: 'Worked Example: 24-Unit Multifamily Senior Loan ($227,200 NOI)',
    exampleContent:
      'Using our 24-unit multifamily baseline ($2,800,000 purchase price, $227,200 verified NOI, 75% LTV senior loan of $2,100,000 at 6.50% / 25-year amortization):\n\n• Debt Yield = $227,200 ÷ $2,100,000 = 10.82%.\n• Side-by-side DSCR = $227,200 ÷ $170,152 = 1.34x.\n• If a CMBS lender requires a strict 10.00% minimum Debt Yield, the maximum Debt-Yield-constrained loan is $227,200 ÷ 0.10 = $2,272,000 (so 75% LTV at $2,100,000 remains the binding limit).\n\n*Hypothetical modeling example for educational comparison.*',
    faqTitle: 'Frequently Asked Questions About Debt Yield',
    faqs: [
      {
        question: 'What is a typical minimum Debt Yield for commercial real estate loans?',
        answer: 'Requirements vary by lender, asset class, and market cycle. Stabilized multifamily and industrial loans often screen around 8.5%–10.0%, while transitional bridge, retail, or office loans may require 10.0%–12.0%+. Confirm exact floors directly with your lender.',
      },
      {
        question: 'How is Debt Yield different from DSCR?',
        answer: 'DSCR (NOI ÷ Annual Debt Service) depends heavily on interest rate and amortization period. Debt Yield (NOI ÷ Loan Amount) ignores rate and amortization completely, preventing low rates or interest-only periods from masking excess leverage.',
      },
      {
        question: 'How is Debt Yield different from Cap Rate?',
        answer: 'Cap Rate divides NOI by total Purchase Price (NOI ÷ Price), whereas Debt Yield divides NOI by the Loan Amount (NOI ÷ Loan). Mathematically, Debt Yield equals Cap Rate divided by LTV.',
      },
      {
        question: 'Does Debt Yield ever constrain loan size below max LTV?',
        answer: 'Yes. In low-cap-rate markets (for example, a 5.50% going-in cap rate), a 75% LTV loan produces only a 7.33% Debt Yield (5.50% ÷ 0.75). If the lender enforces a 9.00% Debt Yield floor, proceeds shrink to 61.1% LTV.',
      },
      {
        question: 'Which loan amount and NOI period does this calculation use?',
        answer: 'Debt Yield uses the initial senior mortgage principal in USD and verified trailing 12-month (T-12) annual NOI at closing (see OCC Commercial Real Estate Lending guidance). Pro-forma or stabilized annual NOI is typically used only for earn-outs or exit-test covenants.',
      },
      {
        question: 'How do Debt Yield, Cap Rate, and LTV mathematically connect?',
        answer: 'Debt Yield equals Cap Rate divided by LTV (Debt Yield = Cap Rate ÷ LTV). For example, an 8.11% going-in Cap Rate financed at 75.0% LTV produces a 10.82% Debt Yield (8.11% ÷ 0.75 = 10.82%).',
      },
    ],
    relatedTitle: 'Related Underwriting Calculators',
    relatedCalculators: [
      { title: 'DSCR Calculator', slug: 'dscr' },
      { title: 'Apartment Building Mortgage Calculator', slug: 'apartment-building-mortgage' },
      { title: 'Deal Analyzer', slug: 'deal-analyzer' },
    ],
  },
  zh: {
    metaTitle: 'Debt Yield 债务收益率计算器 — 商业地产贷款额度测算',
    metaDescription: '免费商业地产 Debt Yield 计算器：测算 NOI ÷ 贷款本金、按目标债务收益率倒推最高可贷额度，并同步对比 LTV 与 DSCR。',
    h1: '商业地产 Debt Yield（债务收益率）计算器',
    subtitle: '剥离利率与摊销年限干扰，衡量贷款机构面临的纯无杠杆风险敞口。正向计算 Debt Yield，或按最低门槛倒推最高贷款额。',
    whatIsTitle: '什么是 Debt Yield？为什么商业银行与 CMBS 关注它？',
    whatIsContent:
      'Debt Yield = 年 NOI ÷ 贷款金额，用于衡量物业年度净营业收入（NOI）占拟申请优先级贷款本金的百分比。与 DSCR 不同，Debt Yield 完全不受贷款利率和摊销年限（如 30 年摊销或只还息期）的影响。\n\n在极端违约、贷款机构接管物业的情境下，Debt Yield 就等于贷款人以贷款本金成本接手物业后首日获得的无杠杆现金收益率。因此 CMBS、过桥贷款和部分商业银行常把 Debt Yield 与 LTV、DSCR 并列作为第三道硬性风控门槛。',
    formulaTitle: '计算公式与倒推额度逻辑',
    formulaCode: 'Debt Yield (%) = (年 NOI ÷ 贷款金额) × 100\n最高可贷金额 = 年 NOI ÷ 目标最低 Debt Yield',
    formulaVariables: [
      { label: '年 NOI', desc: '经过正常化空置率与运营开支调整后的 12 个月净营业收入（美元）。' },
      { label: '贷款金额', desc: '拟申请的初始优先级商业抵押贷款本金（美元）。' },
      { label: '目标最低 Debt Yield', desc: '贷方要求的基础收益率门槛（示意筛选常见为 8.5%–11.0%+）。' },
    ],
    exampleTitle: '演算案例：24 单元多户住宅（NOI $227,200）',
    exampleContent:
      '沿用全站 24 单元公寓基准模型（总价 $2,800,000，核实 NOI $227,200，75% LTV 贷款 $2,100,000，利率 6.50% / 25 年摊销）：\n\n• Debt Yield = $227,200 ÷ $2,100,000 = 10.82%。\n• 同步 DSCR = $227,200 ÷ $170,152 = 1.34x。\n• 若某 CMBS 机构要求最低 10.00% Debt Yield，按该指标反推最高可贷 $227,200 ÷ 0.10 = $2,272,000（此时 75% LTV 的 $2,100,000 仍为实际约束上限）。\n\n*注：此为教学演示的假设算例。*',
    faqTitle: 'Debt Yield 常见问题',
    faqs: [
      {
        question: '商业地产贷款通常要求多少 Debt Yield？',
        answer: '不同机构与业态差异较大。稳定期多户住宅与工业仓库常见示意筛选区间约为 8.5%–10.0%，而过渡期过桥贷、零售或办公物业往往要求 10.0%–12.0%+，具体以贷款机构 Term Sheet 为准。',
      },
      {
        question: 'Debt Yield 与 DSCR 有什么本质区别？',
        answer: 'DSCR（NOI ÷ 年还贷额）会随利率下调或摊销期拉长而被动变好看；Debt Yield（NOI ÷ 贷款本金）完全剔除利率与摊销期影响，防止低利率掩盖过高的本金杠杆。',
      },
      {
        question: 'Debt Yield 与 Cap Rate 有什么数学关系？',
        answer: 'Cap Rate = NOI ÷ 购买价，Debt Yield = NOI ÷ 贷款额。数学上恒有：Debt Yield = Cap Rate ÷ LTV。',
      },
      {
        question: '什么时候 Debt Yield 会卡住贷款额度？',
        answer: '在低 Cap Rate 市场（如 5.50% 进场 Cap Rate）下，75% LTV 对应的 Debt Yield 仅 7.33%（5.50% ÷ 0.75）；若贷方坚持 9.00% 门槛，实际可贷成数将被压缩至 61.1% LTV。',
      },
      {
        question: '该指标计算时使用哪一笔贷款金额与哪一周期的 NOI？',
        answer: 'Debt Yield 使用以美元计价的初始优先级贷款本金，以及交割时已核实的过去 12 个月（T-12）年度 NOI（参见 OCC 商业地产审贷指引）；远期稳定 NOI 通常仅用于后续追加放款或退出测试条款。',
      },
      {
        question: 'Debt Yield、Cap Rate 与 LTV 三者在数学上有什么关系？',
        answer: 'Debt Yield 等于 Cap Rate 除以 LTV（Debt Yield = Cap Rate ÷ LTV）。例如 8.11% 进场 Cap Rate 按 75.0% LTV 融资，对应的 Debt Yield 恰好为 10.82%（8.11% ÷ 0.75 = 10.82%）。',
      },
    ],
    relatedTitle: '相关信贷与承销工具',
    relatedCalculators: [
      { title: 'DSCR 偿债覆盖率计算器', slug: 'dscr' },
      { title: '公寓大楼商业贷款计算器', slug: 'apartment-building-mortgage' },
      { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
    ],
  },
  es: {
    metaTitle: 'Calculadora de Debt Yield — Crédito Inmobiliario CRE',
    metaDescription: 'Calculadora gratuita de Debt Yield comercial: divida el NOI entre el préstamo, dimensione el monto máximo y compare LTV y DSCR al instante.',
    h1: 'Calculadora de Debt Yield Comercial',
    subtitle: 'Evalúe el riesgo crediticio sin distorsiones por tasa de interés ni plazo de amortización. Calcule el Debt Yield o el préstamo máximo permitido.',
    whatIsTitle: '¿Qué es el Debt Yield y por qué lo exigen los bancos?',
    whatIsContent:
      'Debt Yield = NOI Anual ÷ Monto del Préstamo: mide el Ingreso Operativo Neto (NOI) anual de una propiedad como porcentaje del capital principal del préstamo sénior propuesto. A diferencia del DSCR, el Debt Yield elimina por completo el efecto de la tasa de interés y los años de amortización.\n\nSi el prestatario incumple y el acreedor ejecuta la garantía, el Debt Yield equivale al rendimiento sin deuda que el prestamista obtendría el primer día sobre su capital prestado. Por ello, los emisores CMBS y fondos puente lo usan junto al LTV y al DSCR.',
    formulaTitle: 'Fórmulas de Debt Yield y Préstamo Máximo',
    formulaCode: 'Debt Yield (%) = (NOI Anual ÷ Monto del Préstamo) × 100\nPréstamo Máximo = NOI Anual ÷ Debt Yield Mínimo',
    formulaVariables: [
      { label: 'NOI Anual', desc: 'Ingreso Operativo Neto verificado de 12 meses en USD tras vacancia normalizada y gastos operativos.' },
      { label: 'Monto del Préstamo', desc: 'Capital principal inicial del financiamiento sénior en USD.' },
      { label: 'Debt Yield Mínimo', desc: 'Umbral mínimo exigido por el prestamista (rangos ilustrativos habituales: 8.5%–11.0%+).' },
    ],
    exampleTitle: 'Ejemplo Práctico: Edificio Multifamiliar de 24 Unidades ($227,200 NOI)',
    exampleContent:
      'Sobre nuestro modelo base de 24 unidades ($2,800,000 precio, $227,200 NOI auditado, préstamo sénior al 75% LTV de $2,100,000 al 6.50% / 25 años):\n\n• Debt Yield = $227,200 ÷ $2,100,000 = 10.82%.\n• DSCR paralelo = $227,200 ÷ $170,152 = 1.34x.\n• Si un prestamista CMBS exige un 10.00% mínimo, el préstamo máximo por Debt Yield es $2,272,000, por lo que el límite de 75% LTV ($2,100,000) sigue siendo el restrictivo.\n\n*Ejemplo hipotético con fines educativos.*',
    faqTitle: 'Preguntas Frecuentes sobre Debt Yield',
    faqs: [
      {
        question: '¿Cuál es un Debt Yield mínimo habitual en préstamos comerciales?',
        answer: 'Depende del prestamista y clase de activo. Activos multifamiliares o industriales estabilizados suelen evaluarse en torno al 8.5%–10.0%, mientras que oficinas, retail o préstamos puente suelen exigir 10.0%–12.0%+.',
      },
      {
        question: '¿En qué se diferencia el Debt Yield del DSCR?',
        answer: 'El DSCR (NOI ÷ Servicio de Deuda) varía con la tasa de interés y el plazo de amortización. El Debt Yield (NOI ÷ Préstamo) ignora ambos factores para evitar que tasas bajas oculten apalancamiento excesivo.',
      },
      {
        question: '¿Cuál es la relación matemática con el Cap Rate?',
        answer: 'El Cap Rate divide el NOI entre el precio total y el Debt Yield divide el NOI entre el préstamo. Por tanto, Debt Yield = Cap Rate ÷ LTV.',
      },
      {
        question: '¿Puede el Debt Yield reducir el préstamo por debajo del LTV máximo?',
        answer: 'Sí. Con un Cap Rate del 5.50% y 75% LTV, el Debt Yield es solo 7.33%. Si el banco exige un 9.00% mínimo, el financiamiento real cae al 61.1% LTV.',
      },
      {
        question: '¿Qué monto de préstamo y período de NOI utiliza este cálculo?',
        answer: 'El Debt Yield utiliza el capital principal inicial del préstamo sénior en USD y el NOI anual verificado de los últimos 12 meses (T-12) al cierre, conforme a las pautas de supervisión del OCC; el NOI estabilizado futuro solo suele contar para desembolsos posteriores.',
      },
      {
        question: '¿Cómo se relacionan matemáticamente el Debt Yield, el Cap Rate y el LTV?',
        answer: 'El Debt Yield es igual al Cap Rate dividido entre el LTV (Debt Yield = Cap Rate ÷ LTV). Por ejemplo, un Cap Rate de 8.11% con 75.0% LTV arroja un 10.82% de Debt Yield.',
      },
    ],
    relatedTitle: 'Calculadoras de Crédito Relacionadas',
    relatedCalculators: [
      { title: 'Calculadora de DSCR', slug: 'dscr' },
      { title: 'Calculadora Hipotecaria Multifamiliar', slug: 'apartment-building-mortgage' },
      { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
    ],
  },
  pt: {
    metaTitle: 'Calculadora de Debt Yield — Crédito Imobiliário CRE',
    metaDescription: 'Calculadora gratuita de Debt Yield comercial: calcule NOI dividido pelo empréstimo, dimensione o crédito máximo e compare LTV e DSCR.',
    h1: 'Calculadora de Debt Yield Imobiliário Comercial',
    subtitle: 'Avalie o risco de crédito sem distorções por taxa de juros ou prazo de amortização. Calcule o Debt Yield ou o financiamento máximo.',
    whatIsTitle: 'O que é Debt Yield e por que os credores o utilizam?',
    whatIsContent:
      'Debt Yield = NOI Anual ÷ Valor do Empréstimo: mede a Receita Operacional Líquida (NOI) anual de um imóvel como percentual do principal do financiamento sênior proposto. Diferentemente do DSCR, o Debt Yield remove totalmente o impacto da taxa de juros e do prazo de amortização.\n\nEm caso de inadimplência e retomada do imóvel, o Debt Yield representa o retorno não alavancado que o credor obteria no primeiro dia sobre o capital emprestado. Por isso, emissores de CMBS e fundos de crédito o utilizam junto com LTV e DSCR.',
    formulaTitle: 'Fórmulas de Debt Yield e Limite de Crédito',
    formulaCode: 'Debt Yield (%) = (NOI Anual ÷ Valor do Empréstimo) × 100\nEmpréstimo Máximo = NOI Anual ÷ Debt Yield Mínimo',
    formulaVariables: [
      { label: 'NOI Anual', desc: 'Receita Operacional Líquida auditada de 12 meses em USD após vacância e despesas operacionais.' },
      { label: 'Valor do Empréstimo', desc: 'Principal inicial da dívida sênior contratada em USD.' },
      { label: 'Debt Yield Mínimo', desc: 'Piso mínimo exigido pelo credor (faixas ilustrativas comuns: 8,5%–11,0%+).' },
    ],
    exampleTitle: 'Exemplo Prático: Edifício Multifamiliar de 24 Unidades ($227,200 NOI)',
    exampleContent:
      'No nosso modelo base de 24 unidades ($2,800,000 preço, $227,200 NOI verificado, financiamento de 75% LTV de $2,100,000 a 6,50% / 25 anos):\n\n• Debt Yield = $227,200 ÷ $2,100,000 = 10,82%.\n• DSCR paralelo = $227,200 ÷ $170,152 = 1,34x.\n• Se um credor exigir Debt Yield mínimo de 10,00%, o empréstimo máximo seria $2,272,000, mantendo os 75% LTV ($2,100,000) como limite restritivo.\n\n*Exemplo hipotético para fins educacionais.*',
    faqTitle: 'Perguntas Frequentes sobre Debt Yield',
    faqs: [
      {
        question: 'Qual é o Debt Yield mínimo típico em empréstimos comerciais?',
        answer: 'Varia conforme o credor e o ativo. Imóveis multifamiliares e logísticos estabilizados costumam ficar entre 8,5% e 10,0%, enquanto escritórios, varejo ou empréstimos-ponte podem exigir 10,0%–12,0%+.',
      },
      {
        question: 'Qual a diferença entre Debt Yield e DSCR?',
        answer: 'O DSCR (NOI ÷ Serviço da Dívida) depende de juros e prazo de amortização. O Debt Yield (NOI ÷ Empréstimo) ignora ambos, impedindo que juros baixos mascarem alavancagem excessiva.',
      },
      {
        question: 'Como o Debt Yield se relaciona com o Cap Rate?',
        answer: 'O Cap Rate divide o NOI pelo preço do imóvel e o Debt Yield divide o NOI pelo empréstimo. Logo, Debt Yield = Cap Rate ÷ LTV.',
      },
      {
        question: 'O Debt Yield pode limitar o empréstimo abaixo do LTV máximo?',
        answer: 'Sim. Com Cap Rate de 5,50% e 75% LTV, o Debt Yield cai para 7,33%. Se o credor exigir 9,00% mínimos, a alavancagem cai para 61,1% LTV.',
      },
      {
        question: 'Qual valor de empréstimo e período de NOI esse cálculo utiliza?',
        answer: 'O Debt Yield utiliza o principal inicial do empréstimo sênior em USD e o NOI anual verificado dos últimos 12 meses (T-12) no fechamento, conforme diretrizes do OCC; o NOI estabilizado futuro conta apenas para liberações condicionais.',
      },
      {
        question: 'Como Debt Yield, Cap Rate e LTV se conectam matematicamente?',
        answer: 'O Debt Yield equivale ao Cap Rate dividido pelo LTV (Debt Yield = Cap Rate ÷ LTV). Por exemplo, um Cap Rate de 8,11% financiado a 75,0% LTV gera 10,82% de Debt Yield.',
      },
    ],
    relatedTitle: 'Calculadoras de Crédito Relacionadas',
    relatedCalculators: [
      { title: 'Calculadora de DSCR', slug: 'dscr' },
      { title: 'Calculadora de Financiamento Multifamiliar', slug: 'apartment-building-mortgage' },
      { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
    ],
  },
};

export const enrichmentGuidesByLocale: Record<
  'en' | 'zh' | 'es' | 'pt',
  {
    rentRollTemplateGuide: ArticleGuideContent;
    t12NoiNormalizationGuide: ArticleGuideContent;
    capRateVsCashOnCashGuide: ArticleGuideContent;
    multifamilyUnderwritingGuide: ArticleGuideContent;
    hubItems: GuideHubItem[];
  }
> = {
  en: {
    hubItems: [
      {
        slug: 'rent-roll-template',
        title: 'Commercial Rent Roll Template & Audit Guide',
        description: 'Free CSV rent roll template with a 12-unit example, field definitions, and red-flag checks.',
        badge: 'Free Template',
        readTime: '9 min read',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'T-12 Operating Statement Template & NOI Normalization',
        description: 'Free T-12 CSV template plus an in-place to stabilized NOI bridge with labeled assumptions.',
        badge: 'Free Template',
        readTime: '10 min read',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Cash-on-Cash Return: When to Use Each',
        description: 'Work one $2.8M deal under all-cash, positive leverage, and negative leverage to compare both yields.',
        badge: 'Return Metrics',
        readTime: '9 min read',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'How to Underwrite a Multifamily Deal End-to-End',
        description: 'Complete 24-unit walkthrough from Rent Roll and T-12 through Cap Rate, DSCR, Debt Yield, and CoC.',
        badge: 'Pillar Guide',
        readTime: '14 min read',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Commercial Rent Roll Template & Audit Guide (Free CSV)',
      metaDescription: 'Free commercial rent roll CSV template with a hypothetical 12-unit example, column definitions, loss-to-lease checks, and red flags.',
      h1: 'Commercial Rent Roll Template & How to Audit It',
      subtitle: 'Download our free, zero-signup CSV rent roll template and learn how underwriters spot month-to-month risk, concessions, loss-to-lease, and rollover cliffs.',
      sections: [
        {
          title: '1. Essential Columns in an Institutional Commercial Rent Roll',
          content:
            'A clean rent roll connects every physical unit or commercial suite to its legal cash-flow obligation. Consistent with supervisory commercial real estate underwriting in the [OCC Comptroller\'s Handbook: Commercial Real Estate Lending](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), an audit-ready schedule should capture nine core fields without merging cells or hiding concessions inside notes:\n\n- **Unit / Suite ID & Floorplan / Square Footage:** Ties each physical unit or commercial suite to rent per square foot ($/SF) or rent per unit so you can benchmark comparable units accurately.\n- **Occupancy Status Code:** Separates occupied annual leases, month-to-month (MTM) holdovers, notice-to-vacate units, vacant rent-ready units, and offline down units requiring renovation CapEx.\n- **Lease Start, Move-In & Expiration Dates:** Surfaces seasonal leasing concentration, short-term renewals, and near-term quarterly rollover risk.\n- **Contract Base Rent vs. Market Rent:** Separates legally obligated in-place rent from broker-estimated market rent, quantifying true loss-to-lease upside.\n- **Recurring Concessions & Utility Reimbursements (RUBS):** Isolates free-rent discounts, move-in specials, pet fees, and parking or utility bill-backs from base rent.\n- **Security Deposit & Delinquency Balance:** Flags units with unpaid arrears or missing deposits that often precede silent skips or eviction costs.',
        },
        {
          title: '2. Complete Hypothetical 12-Unit Rent Roll Example & Audit Table',
          content:
            'Below is our complete hypothetical 12-unit multifamily rent roll matching the downloadable CSV template above (all figures are illustrative modeling assumptions for educational comparison):\n\n| Unit | Type | Status | Lease End | Contract ($/mo) | Concession ($/mo) | Net Effective ($/mo) | Market ($/mo) | Underwriter Flag |\n|---|---|---|---|---|---|---|---|---|\n| 101 | 1BR/1BA | Occupied | 2026-12-31 | $1,250 | $0 | $1,250 | $1,300 | Standard annual lease |\n| 102 | 1BR/1BA | Occupied | 2027-02-28 | $1,275 | $0 | $1,275 | $1,300 | Healthy renewal spread |\n| 103 | 1BR/1BA | Occupied (MTM) | MTM | $1,150 | $0 | $1,150 | $1,300 | **MTM holdover:** elevated turnover risk |\n| 104 | 1BR/1BA | Vacant - Down | — | $0 | $0 | $0 | $1,300 | **Down unit:** budget turn CapEx first |\n| 105 | 2BR/1BA | Occupied | 2027-04-30 | $1,525 | −$100 | $1,425 | $1,550 | **Recurring concession:** use $1,425 net |\n| 106 | 2BR/1BA | Occupied | 2027-05-31 | $1,550 | $0 | $1,550 | $1,550 | At market rent |\n| 107 | 2BR/1BA | Occupied | 2027-06-30 | $1,540 | $0 | $1,540 | $1,550 | **Q2 cluster:** expires alongside Unit 108 |\n| 108 | 2BR/1BA | Occupied | 2027-06-30 | $1,550 | $0 | $1,550 | $1,550 | **Q2 cluster:** rollover concentration |\n| 109 | 2BR/2BA | Vacant - Ready | — | $0 | $0 | $0 | $1,650 | Rent-ready vacancy |\n| 110 | 2BR/2BA | Occupied | 2027-08-31 | $1,650 | $0 | $1,650 | $1,650 | Standard annual lease |\n| 111 | 2BR/2BA | Notice | 2026-11-30 | $1,675 | $0 | $1,675 | $1,725 | **Notice given:** treat as near-term vacancy |\n| 112 | 2BR/2BA | Occupied | 2027-09-30 | $1,700 | $0 | $1,700 | $1,725 | Standard annual lease |\n| **Total** | **12 Units** | **10 Occ / 2 Vac** | — | **$14,865** | **−$100** | **$14,765** | **$17,850** | **83.3% physical occupancy** |\n\nWhen annualizing this schedule, notice the gap between **Market Gross Potential ($17,850/mo = $214,200/yr)** and **Net Effective In-Place Collections ($14,765/mo = $177,180/yr)**. An aggressive broker might market the property off $214,200 potential rent, whereas a disciplined lender sizes Day-1 debt off verified $177,180 in-place cash flow.',
        },
        {
          title: '3. Physical Occupancy vs. Economic Occupancy Reconciliation',
          content:
            'Many first-time buyers confuse **physical occupancy** (occupied units divided by total units) with **economic occupancy** (actual net rent collected divided by Gross Potential Rent). In the 12-unit table above, 10 of 12 units are physically occupied (`83.3%` physical occupancy), yet economic collections equal `$14,765 ÷ $17,850 = 82.7%` because Unit 105 carries a `$100/mo` concession and Unit 103 sits `$150/mo` below market.\n\nIf Unit 111 (Notice) vacates at month-end before Unit 109 leases up, physical occupancy temporarily drops to `75.0%` while down Unit 104 waits on renovation. Always track four separate deductions between Gross Potential Rent and Effective Gross Income:\n\n1. **Loss-to-Lease:** Market Rent minus Contract Rent on occupied below-market units (e.g., `$150/mo` on Unit 103 + `$50/mo` on Unit 101).\n2. **Physical Vacancy:** Uncollected market rent on vacant ready and down units (`$2,950/mo` across Units 104 and 109).\n3. **Concessions:** Amortized free rent or recurring monthly discounts (`$100/mo` on Unit 105).\n4. **Bad Debt / Delinquency:** Billed rent that tenants fail to pay, verified against the aging delinquency report and trailing bank deposits.',
        },
        {
          title: '4. Five Underwriting Red Flags & Lease-File Cross-Checks',
          content:
            'Before trusting any rent roll, cross-check at least five operational red flags against signed lease abstracts and the seller’s trailing-12 operating statement:\n\n1. **Hidden Upfront Concessions:** A "one month free on a 12-month lease" incentive lowers effective monthly rent by **8.33%** even if the face rent column shows full market rate. Amortize every upfront concession across the lease term.\n2. **Month-to-Month (MTM) Concentration:** A high share of MTM leases (above 15%–20% of units) often signals deferred rent increases or unaddressed maintenance complaints. Do not assume 100% of MTM tenants will sign higher renewal leases without turnover costs.\n3. **Quarterly Rollover Cliffs:** When 25%–40% of leases expire in the same quarter (or a single commercial tenant occupies 30%+ of rentable area), simultaneous move-outs can depress Debt Service Coverage Ratio (DSCR) below lender covenants.\n4. **Phantom "Non-Revenue" Units:** Confirm whether model units, leasing offices, or courtesy-officer apartments are included in Gross Potential Rent and offset cleanly in concessions or payroll.\n5. **Delinquency & Deposit Mismatches:** If the rent roll shows a tenant as "Occupied — Current" while the aging ledger shows 60+ days past due, reclassify that unit as economic vacancy until collections normalize.',
        },
        {
          title: '5. Feeding Verified Rent Roll Outputs into NOI, DSCR & Deal Analyzer',
          content:
            'Once your rent roll is reconciled against trailing bank deposits, carry only **net effective in-place rent** (plus recurring, contractually documented parking or RUBS income) into your T-12 operating statement. Next, review our [T-12 Operating Statement & NOI Normalization Guide](https://crecalculators.com/en/guides/t12-operating-statement-noi-normalization/) to pair verified revenue with reassessed property taxes, insurance, and market management fees.\n\nFinally, test the resulting NOI inside our [NOI Calculator](https://crecalculators.com/en/calculators/noi/) and run full debt-sizing and stress tests in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). Never copy face rents blindly into a lender model without confirming actual cash collections.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'How do lenders verify a seller’s rent roll before closing?',
          answer: 'Underwriters reconcile the rent roll line by line against the trailing-12 operating statement, bank statements, and signed lease abstracts, as outlined in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        },
        {
          question: 'Should vacant units be counted at market rent in in-place NOI?',
          answer: 'No. In-place NOI counts currently occupied, rent-paying units (or deducts full vacancy loss from Gross Potential Rent). Vacant units only generate income after lease-up and turn costs.',
        },
        {
          question: 'How should rent concessions be modeled on a rent roll?',
          answer: 'Track concessions in a separate column and deduct amortized concessions from face rent so Effective Gross Income reflects actual net cash collected.',
        },
        {
          question: 'What is loss-to-lease and why does it matter?',
          answer: 'Loss-to-lease is Market Rent minus In-Place Contract Rent. It quantifies potential upside on lease renewal, though Day-1 debt sizing uses in-place collections.',
        },
        {
          question: 'Why is lease expiration concentration risky?',
          answer: 'If 25%–40% of leases expire in one quarter, simultaneous move-outs can depress Debt Service Coverage Ratio (DSCR) and strain cash reserves.',
        },
      ],
      dataSourcesTitle: 'Primary References',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll verification, lease abstracts, and vacancy underwriting.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — in-place underwriting and replacement reserve requirements.",
        "All 12-unit figures in the CSV template and table are hypothetical modeling assumptions.",
      ],
      relatedTitle: 'Related Tools & Calculators',
      relatedCalculators: [
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
        { title: 'NOI Calculator', slug: 'noi' },
        { title: 'DSCR Calculator', slug: 'dscr' },
      ],
    },
    t12NoiNormalizationGuide: {
      metaTitle: 'T-12 Operating Statement Template & NOI Normalization Guide',
      metaDescription: 'Free T-12 operating statement CSV template. Remove seller add-backs, normalize expenses, and bridge in-place NOI to stabilized NOI.',
      h1: 'T-12 Operating Statement Template & NOI Normalization',
      subtitle: 'Audit trailing-12 financials line by line, strip questionable seller add-backs, and build a transparent In-Place NOI to Stabilized NOI bridge.',
      sections: [
        {
          title: '1. Why Raw Seller T-12 Statements Rarely Equal True Underwritten NOI',
          content:
            'A Trailing-12 (T-12) operating statement displays 12 consecutive months of actual cash receipts and disbursements—showing month-by-month seasonality that an Offering Memorandum (OM) summary hides. However, raw seller T-12 totals almost never represent sustainable post-closing Net Operating Income (NOI).\n\nSellers frequently self-manage properties without charging a management fee, carry legacy property tax assessments far below the buyer’s post-sale tax basis, defer routine repairs ahead of listing, or classify recurring unit-turn expenses as "one-time capital improvements." Consistent with supervisory standards in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), buyers and lenders rebuild the T-12 line by line into **Normalized In-Place NOI** before sizing an offer or mortgage.',
        },
        {
          title: '2. Line-by-Line Revenue Normalization & Vacancy Floors',
          content:
            'Start at the top of the T-12 and verify every revenue line against the current rent roll and 12 months of bank deposits:\n\n- **Gross Potential Rent (GPR) vs. Loss-to-Lease:** Anchor GPR to current signed leases, not aspirational broker pro-forma rents. Keep any theoretical market-rent upside strictly in a separate Year-1 Stabilized column.\n- **Normalized Vacancy & Credit Loss Floor:** Even if a seller reports `1%–2%` trailing physical vacancy during a tight leasing quarter, most institutional lenders enforce a minimum **5.0% economic vacancy and bad-debt floor** on stabilized multifamily assets.\n- **Concessions & Delinquency Write-Offs:** Verify whether the seller’s accounting software netted move-in specials directly out of Gross Rent or booked them as an expense; never double-count or omit them.\n- **Ancillary & RUBS Income:** Separate recurring utility reimbursements (water/trash RUBS), laundry, and reserved parking from non-recurring insurance payouts, forfeited security deposits, or lease-termination fees that will not repeat next year.',
        },
        {
          title: '3. Rebuilding Operating Expenses: Non-Controllable vs. Controllable Lines',
          content:
            'Once Effective Gross Income (EGI) is established, audit operating expenses across non-controllable and controllable categories:\n\n- **Property Tax Reassessment (Critical):** In many U.S. jurisdictions, an arm’s-length sale triggers tax reassessment based on the purchase price. Calculate expected taxes using the county millage rate and statutory assessment ratio applied to your **$2,800,000 offer**, rather than copying the seller’s historical tax bill.\n- **Property & Liability Insurance:** Obtain an actual Day-1 insurance binder quote. Seller blanket policies or multi-property discounts rarely transfer to a single-asset buyer, especially in coastal or hail-exposed states.\n- **Imputed Property Management Fee:** If the seller self-managed and booked `$0` management expense, impute a market third-party fee (typically **4.0%–6.0% of EGI** for 20+ unit properties, or up to `8%` on smaller assets) so the asset can operate hands-free.\n- **Utilities, Payroll, R&M & Make-Ready:** Check trailing 3-month vs. 12-month spikes for water leaks, seasonal heating/cooling bills, and unit-turn painting or flooring. Benchmark total OpEx per unit and as an OpEx ratio (% of EGI).',
        },
        {
          title: '4. Auditing Seller Add-Backs: Legitimate vs. Aggressive Adjustments',
          content:
            'Brokers routinely present an "Adjusted T-12" listing seller add-backs meant to boost NOI. Use the decision table below to separate valid one-time adjustments from recurring expenses disguised as CapEx:\n\n| Seller Proposed Add-Back | Accept or Reject? | Underwriting Rationale |\n|---|---|---|\n| **Seller entity legal / accounting fees** | **Accept (Remove from OpEx)** | Owner-entity overhead does not transfer to the property’s operating basis. |\n| **Full roof replacement or structural repiping** | **Accept (Reclassify as CapEx)** | Major capital replacements belong below NOI in capital budgets, not recurring R&M. |\n| **Unit turn paint, carpet & appliance swaps** | **Reject (Keep in OpEx)** | Ongoing tenant turnover is a normal recurring operating cost every year. |\n| **"Eliminating seller’s $18k maintenance role"** | **Reject (Keep Market Payroll/R&M)** | Someone must perform turns and work orders; vendor labor replaces in-house payroll. |\n| **One-time uninsured storm deductibles** | **Partial / Stress-Check** | Remove true catastrophic outliers, but verify higher renewal insurance premiums. |',
        },
        {
          title: '5. Worked Reconciliation Bridge: Seller T-12 ($253,240) → Normalized In-Place ($227,200)',
          content:
            'The table below reconciles **Seller T-12 Reported Actuals**, **Underwriter Adjustments**, and **Normalized In-Place NOI** on our hypothetical **24-unit multifamily baseline ($2,800,000 purchase price)**—and you can download the blank reconciliation workbook directly as a [Free T-12 CSV Template](/assets/t12-operating-statement-template.csv):\n\n| Line Item | Reported | Adjustment | Normalized | Reason |\n|---|---|---|---|---|\n| **Gross Potential Rent** | $336,000 | $0 | $336,000 | Verified against current signed rent roll |\n| **Vacancy & Credit Loss** | −$6,720 (2.0%) | −$10,080 | −$16,800 (5.0%) | Enforced 5.0% submarket vacancy & bad-debt floor |\n| **Effective Gross Income (EGI)** | **$329,280** | **−$10,080** | **$319,200** | True collectible recurring revenue |\n| Real Estate Taxes | −$32,000 | −$3,000 | −$35,000 | Post-sale reassessment at $2,800,000 purchase basis |\n| Property Insurance | −$14,500 | −$1,500 | −$16,000 | Standalone Day-1 insurance binder quote |\n| Repairs, Turns & Utilities | −$29,540 | +$4,500 | −$25,040 | Reclassified $4,500 one-time roof CapEx below NOI |\n| Property Management (5.0%) | $0 | −$15,960 | −$15,960 | Imputed 5.0% third-party management fee (self-managed) |\n| **Total Operating Expenses** | **−$76,040 (23.1%)** | **−$15,960** | **−$92,000 (28.8%)** | Normalized OpEx = $3,833/unit |\n| **Net Operating Income (NOI)** | **$253,240** | **−$26,040** | **$227,200** | **Base offer & Day-1 loan sized on $227,200** |\n| Replacement Reserves ($250/unit) | $0 | −$6,000 | −$6,000 | Below-NOI lender reserve ([Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) |\n\n**Why Normalized NOI Differs from Reported NOI:** Seller-reported NOI ($253,240) reflects historical ownership quirks—such as self-management, legacy tax assessments, and unusually tight 2.0% trailing vacancy—whereas Normalized In-Place NOI ($227,200) measures sustainable day-one cash flow under market-rate third-party operations and post-closing taxes.\n\n**Which T-12 Items Are Excluded from NOI (Below-NOI Rule):** By rule, NOI measures *unleveraged property-level operating performance* before financing and ownership structure. Therefore, **mortgage debt service (principal and interest), borrower income taxes, depreciation/amortization, major capital expenditures (CapEx such as roof or HVAC replacements), and lender replacement reserves** sit below the NOI line and are excluded from operating expenses. Cross-check missing books with our [How to Estimate NOI Guide](https://crecalculators.com/en/guides/how-to-estimate-noi/), verify figures in the [NOI Calculator](https://crecalculators.com/en/calculators/noi/), and run full leverage checks in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/).',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Which T12 items are excluded from NOI?',
          answer: 'By rule, NOI excludes financing, ownership tax, and non-recurring capital items: mortgage debt service (principal and interest), borrower income taxes, depreciation, major capital expenditures (CapEx), and replacement reserves all sit below NOI.',
        },
        {
          question: 'Why might normalized NOI differ from reported NOI?',
          answer: 'Seller-reported NOI often omits a market property management fee on self-managed buildings, reflects legacy property taxes before post-sale reassessment, or shows abnormally low trailing vacancy compared with normalized submarket underwriting.',
        },
        {
          question: 'Do replacement reserves reduce NOI or sit below NOI?',
          answer: 'Accounting NOI excludes CapEx and replacement reserves, but institutional lenders (such as [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) subtract a per-unit replacement reserve when computing underwritten cash flow for DSCR.',
        },
        {
          question: 'What is the difference between In-Place NOI and Stabilized NOI?',
          answer: 'In-Place NOI reflects current signed leases and normalized current expenses. Stabilized NOI projects future income after lease-up, rent resets, or expense optimizations—and must be labeled with explicit assumptions.',
        },
        {
          question: 'Why does a 12-month trailing statement beat a 3-month annualized snapshot?',
          answer: 'A full T-12 captures seasonal utility spikes, annual insurance renewals, and semi-annual tax payments that a 3-month annualized T-3 can distort.',
        },
        {
          question: 'Why must buyers re-underwrite property taxes instead of copying the seller’s T-12 tax bill?',
          answer: 'In many U.S. jurisdictions, an arm’s-length sale triggers a tax reassessment toward the new purchase price. Copying an outdated seller assessment can overstate Year-1 NOI and DSCR.',
        },
        {
          question: 'Should I normalize a management fee if the current owner self-manages the property?',
          answer: 'Yes. Commercial lenders almost always underwrite a 4%–6% third-party management fee on EGI regardless of whether the current owner manages the building personally.',
        },
      ],
      dataSourcesTitle: 'Primary References',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — T-12 operating statement normalization and stress testing.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — tax/insurance escrows and replacement reserve underwriting.",
        "Worked T-12 and Stabilized NOI figures (24-unit example) are hypothetical modeling assumptions.",
      ],
      relatedTitle: 'Related Tools & Calculators',
      relatedCalculators: [
        { title: 'NOI Calculator', slug: 'noi' },
        { title: 'Cap Rate Calculator', slug: 'cap-rate' },
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
      ],
    },
    capRateVsCashOnCashGuide: {
      metaTitle: 'Cap Rate vs Cash-on-Cash Return — CRE Comparison Guide',
      metaDescription: 'Compare Cap Rate vs Cash-on-Cash Return using one $2.8M deal under all-cash, positive leverage, and negative leverage scenarios.',
      h1: 'Cap Rate vs. Cash-on-Cash Return: Which Metric Drives Your Deal?',
      subtitle: 'See exactly how leverage separates property-level yield (Cap Rate) from investor equity yield (Cash-on-Cash) on the exact same property.',
      sections: [
        {
          title: '1. Core Formulas & Denominator Differences: Asset Yield vs. Equity Yield',
          content:
            'Although investors often quote both percentages in the same breath, **Cap Rate** and **Cash-on-Cash Return** measure completely different slices of a commercial real estate investment:\n\n- **Capitalization Rate (`Cap Rate = Annual NOI ÷ Purchase Price`):** Measures the **unleveraged property-level yield** before mortgage debt, loan closing costs, and income taxes. Because it strips out financing structures, Cap Rate lets you compare asking prices apples-to-apples across competing properties in the same submarket.\n- **Cash-on-Cash Return (`CoC = Annual Before-Tax Cash Flow ÷ Total Cash Invested`):** Measures the **leveraged Year-1 cash yield on your actual equity check** (`Down Payment + Closing Costs + Initial Reserves`) after paying Annual Debt Service (`Principal + Interest`).\n\nTwo buyers purchasing the exact same building at the exact same `$2,800,000` price see an identical going-in Cap Rate, yet their Cash-on-Cash Returns can diverge by 400+ basis points depending on LTV, interest rate, interest-only periods, and amortization.',
        },
        {
          title: '2. One Hypothetical $2.8M Deal Under Five Financing Structures',
          content:
            'To isolate how debt transforms equity cash yield, apply five financing structures to our hypothetical **24-unit multifamily baseline** (`$2,800,000` purchase price, `$227,200` normalized NOI, **Going-In Cap Rate = 8.11%**, `2.0%` closing costs & reserves = `$56,000`):\n\n| Financing Structure | Loan Amount & Terms | Annual Loan Constant | Annual Debt Service | Pre-Tax Cash Flow | Total Cash Invested | Going-In Cap Rate | Cash-on-Cash Return |\n|---|---|---|---|---|---|---|---|\n| **A. All-Cash (0% LTV)** | $0 debt | — | $0 | $227,200 | $2,856,000 ($2.80M + $56k) | **8.11%** | **7.96%** (8.11% excl. closing) |\n| **B. 75% LTV IO (6.50% < Cap Rate)** | $2,100,000 @ 6.50% IO | 6.50% | $136,500 | $90,700 | $756,000 ($700k + $56k) | **8.11%** | **12.00%** (+389 bps positive spread) |\n| **C. 75% LTV Reverse IO (9.00% > Cap Rate)** | $2,100,000 @ 9.00% IO | 9.00% | $189,000 | $38,200 | $756,000 ($700k + $56k) | **8.11%** | **5.05%** (Below 8.11% Cap Rate) |\n| **D. 75% LTV Amortizing (6.50% / 25y)** | $2,100,000 @ 6.50% / 25y | 8.10% | $170,152 | $57,048 | $756,000 ($700k + $56k) | **8.11%** | **7.55%** (8.15% excl. closing) |\n| **E. 75% LTV Rate Shock (8.50% / 25y)** | $2,100,000 @ 8.50% / 25y | 9.66% | $202,917 | $24,283 | $756,000 ($700k + $56k) | **8.11%** | **3.21%** (Negative leverage) |\n\nLook closely at **Scenario B vs. Scenario C** on the exact same building: when the 75% LTV interest-only loan costs **6.50%** (below the 8.11% Cap Rate), Cash-on-Cash rises to **12.00%** (`$227,200 − $136,500 = $90,700 ÷ $756,000`). On the reverse case (**Scenario C**), when the same interest-only loan rises to **9.00%** (`$2,100,000 × 9.00% = $189,000` debt service, leaving `$38,200` cash flow), Cash-on-Cash drops to **5.05%**—well below the 8.11% Cap Rate. **Leverage lifts cash-on-cash above the cap rate only when the borrowing cost (loan rate on IO debt, or annual loan constant on amortizing debt) is below the cap rate (positive leverage); otherwise it drags cash-on-cash below the cap rate.**',
        },
        {
          title: '3. The Annual Loan Constant Rule: When Leverage Helps vs. Hurts',
          content:
            'Many beginners compare a property’s **Cap Rate (`8.11%`)** directly against the **nominal mortgage interest rate (`6.50%`)** and assume leverage is automatically accretive to cash flow. In reality, Year-1 cash-flow leverage depends on the **Annual Loan Constant (`Annual Debt Service ÷ Loan Amount`)**, which includes both interest and scheduled principal amortization:\n\n- **Positive Cash-Flow Leverage:** Occurs when `Cap Rate > Annual Loan Constant` (for example, `8.11% Cap Rate > 6.50% IO Constant` in Scenario B, lifting CoC to `12.00%`).\n- **Neutral Cash-Flow Leverage:** Occurs when `Cap Rate ≈ Annual Loan Constant` (in Scenario C, `8.11% Cap Rate ≈ 8.10%` 25-year constant; adding `$56,000` of closing costs pulls CoC slightly below Cap Rate to `7.55%`, even though principal paydown still creates total-return accretion).\n- **Negative Cash-Flow Leverage:** Occurs when `Cap Rate < Annual Loan Constant` (in Scenario D, `8.11% < 9.66%`). Every dollar borrowed reduces Year-1 cash yield—a common hazard whenever [Federal Reserve H.15 Treasury yields](https://www.federalreserve.gov/releases/h15/) push commercial borrowing rates above going-in cap rates.',
        },
        {
          title: '4. What Neither Cap Rate Nor Year-1 Cash-on-Cash Captures',
          content:
            'Both metrics share one structural limitation: they are **Year-1 snapshots**. Neither metric alone measures:\n\n1. **Below-the-Line Capital Expenditures:** Roof replacements, HVAC swaps, and tenant improvements (TI/LC) consume real cash even though accounting NOI excludes them.\n2. **Principal Amortization Equity Build:** In Scenario C above, `$33,652` of Year-1 debt service pays down loan principal (`4.45%` of your `$756,000` equity!), which Cash-on-Cash ignores.\n3. **Multi-Year Rent Growth & Exit Cap Rate Risk:** A value-add deal with a `5.50%` Year-1 Cap Rate and `4.00%` Year-1 CoC may still deliver a `15%+` total return if rents grow `20%` over 36 months without exit cap-rate expansion.\n\nTo evaluate multi-year appreciation, refinance proceeds, and exit timing, pair these Year-1 tools with our [Cash-on-Cash vs. IRR Guide](https://crecalculators.com/en/guides/cash-on-cash-vs-irr/).',
        },
        {
          title: '5. Practical Screening Playbook: Which Metric Leads by Strategy?',
          content:
            'Each metric answers a different underwriting question: **Cap Rate** measures the unleveraged yield of the property itself to compare asking prices across competing buildings, whereas **Cash-on-Cash Return** measures the Year-1 cash yield on your out-of-pocket equity to compare alternative loan structures. Start in our [Cap Rate Calculator](https://crecalculators.com/en/calculators/cap-rate/) to benchmark pricing, switch to the [Cash-on-Cash Calculator](https://crecalculators.com/en/calculators/cash-on-cash/) once you have lender quotes, check 5-year multi-period returns in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/), and follow the complete sequence in our [How to Underwrite a Multifamily Deal Guide](https://crecalculators.com/en/guides/how-to-underwrite-a-multifamily-deal/) and [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/), per [OCC Commercial Real Estate Lending](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) risk standards.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Can a property have a good Cap Rate but a terrible Cash-on-Cash Return?',
          answer: 'Yes. If borrowing costs are high relative to the Cap Rate (or amortization is short, such as 15–20 years), annual debt service absorbs most of the NOI and compresses Cash-on-Cash Return.',
        },
        {
          question: 'Why is Cash-on-Cash lower than Cap Rate in the 75% LTV example even at 6.50%?',
          answer: 'Because the 25-year amortizing loan constant at 6.50% is 8.10% (principal + interest), and including $56,000 of closing costs increases the denominator from $700,000 to $756,000.',
        },
        {
          question: 'Does Cap Rate include mortgage payments or closing costs?',
          answer: 'Standard going-in Cap Rate divides NOI by Purchase Price and excludes mortgage debt service. Cash-on-Cash explicitly includes debt service and total cash invested (down payment + closing costs).',
        },
        {
          question: 'How do Treasury yields influence the spread between Cap Rate and Cash-on-Cash?',
          answer: 'Commercial mortgage rates track spreads over [Federal Reserve H.15 Treasury yields](https://www.federalreserve.gov/releases/h15/). Rising Treasury yields raise debt constants and narrow positive leverage.',
        },
        {
          question: 'Do either Cap Rate or Cash-on-Cash measure long-term appreciation?',
          answer: 'No. Both are single-year snapshots. Use Internal Rate of Return (IRR) to capture multi-year rent growth, loan paydown, and exit proceeds.',
        },
      ],
      dataSourcesTitle: 'Primary References',
      dataSources: [
        "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10-Year U.S. Treasury benchmark driving commercial mortgage spreads.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — cash flow and leverage risk principles.",
        "All 24-unit example figures ($2,800,000 price, $227,200 NOI) are hypothetical modeling assumptions.",
      ],
      relatedTitle: 'Related Calculators',
      relatedCalculators: [
        { title: 'Cap Rate Calculator', slug: 'cap-rate' },
        { title: 'Cash-on-Cash Calculator', slug: 'cash-on-cash' },
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
      ],
    },
    multifamilyUnderwritingGuide: {
      metaTitle: 'How to Underwrite a Multifamily Deal — Full Walkthrough',
      metaDescription: 'Complete 24-unit multifamily underwriting walkthrough: Rent Roll, T-12 NOI, Cap Rate, DSCR, Debt Yield, Cash-on-Cash, and stress tests.',
      h1: 'How to Underwrite a Multifamily Deal End-to-End',
      subtitle: 'A flagship step-by-step underwriting walkthrough connecting every worksheet, ratio, and stress test on one complete 24-unit apartment acquisition.',
      sections: [
        {
          title: 'Stage 1: Deal Intake, Submarket Screen & 24-Unit Baseline',
          content:
            'Institutional multifamily underwriting follows a strict bottom-up sequence: verify physical leases and historical expenses first, establish an unlevered purchase price second, size senior debt across multiple lender guardrails third, and stress-test equity cash flow last. Jumping straight to a seller’s projected Year-3 return without auditing Day-1 cash flow is the fastest way to overpay.\n\nTo keep every formula concrete, this pillar guide walks through one hypothetical **24-unit Class B suburban garden apartment acquisition** (all numbers are illustrative modeling assumptions):\n\n- **Asking / Offer Price:** `$2,800,000` (`$116,667` per unit)\n- **Unit Mix & Average Contract Rent:** 24 units averaging `$1,166.67/month` (`$336,000` annual Gross Potential Income)\n- **Target Senior Debt:** `75.0%` LTV (`$2,100,000` loan) at `6.50%` fixed interest, `25-year` amortization\n- **Closing Costs & Initial Working Reserves:** `2.0%` of purchase price (`$56,000`), bringing Total Cash Invested to `$756,000`\n\nBefore building a spreadsheet, screen three deal-killer fundamentals: property vintage and roof/plumbing CapEx profile, whether tenants or the landlord pay water/electric utilities, and real rent comps within a 1–3 mile radius.',
        },
        {
          title: 'Stage 2: Auditing the Rent Roll & Economic Occupancy',
          content:
            'Every reliable model begins with unit-level lease verification rather than an Offering Memorandum summary. Follow our [Commercial Rent Roll Template & Audit Guide](https://crecalculators.com/en/guides/rent-roll-template/) to reconcile contract rents, lease expiration dates, concessions, and delinquency against trailing bank statements:\n\n| Rent Roll Component | Unit / Basis | Monthly Total | Annual Total | Underwriting Note |\n|---|---|---|---|---|\n| **1BR/1BA Units (12 units)** | $1,050/mo avg | $12,600 | $151,200 | Verified in-place contract leases |\n| **2BR/1BA Units (12 units)** | $1,225/mo avg | $14,700 | $176,400 | Verified in-place contract leases |\n| **Ancillary / Laundry & RUBS** | $350/unit/yr | $700 | $8,400 | Recurring documented collections |\n| **Gross Potential Income (GPI)** | **24 Units** | **$28,000** | **$336,000** | $1,166.67/unit/mo blended |\n| **Vacancy & Credit Loss (5.0%)** | Normalized floor | −$1,400 | −$16,800 | Applied even if T-3 is 98% full |\n| **Effective Gross Income (EGI)** | **95.0% Economic Occ.** | **$26,600** | **$319,200** | Day-1 lender revenue basis |\n\nKeep any theoretical "loss-to-lease" market-rent upside strictly out of Day-1 EGI; lenders size closing proceeds on verified in-place collections.',
        },
        {
          title: 'Stage 3: T-12 Normalization & Building the In-Place NOI Bridge',
          content:
            'Next, audit the seller’s Trailing-12 (T-12) operating statement line by line using our [T-12 Operating Statement & NOI Normalization Guide](https://crecalculators.com/en/guides/t12-operating-statement-noi-normalization/) and [NOI Calculator](https://crecalculators.com/en/calculators/noi/). Sellers frequently omit management fees or show below-market property taxes that reset upon sale:\n\n| Underwriting Line Item | Seller Unadjusted T-12 | Underwriter Adjustment | Normalized In-Place Model | Per-Unit / % Basis |\n|---|---|---|---|---|\n| **Gross Potential Income (GPI)** | $336,000 | $0 | **$336,000** | $14,000/unit/yr |\n| **Vacancy & Bad Debt** | −$6,720 (2.0%) | −$10,080 | **−$16,800 (5.0%)** | Enforced 5.0% floor |\n| **Effective Gross Income (EGI)** | **$329,280** | **−$10,080** | **$319,200** | $13,300/unit/yr |\n| Reassessed Property Taxes | −$32,000 | −$3,000 | −$35,000 | Post-sale reassessment |\n| Property & Liability Insurance | −$14,500 | −$1,500 | −$16,000 | Day-1 binder quote |\n| Repairs, Turns & Utilities | −$29,540 | +$4,500 (true CapEx) | −$25,040 | $20k R&M + $5,040 utilities |\n| Third-Party Management (5.0%) | $0 (Self-managed) | −$15,960 | −$15,960 | 5.0% of $319,200 EGI |\n| **Total Operating Expenses** | **−$76,040** | **−$15,960** | **−$92,000** | **28.8% OpEx Ratio ($3,833/unit)** |\n| **Verified In-Place NOI** | **$253,240** | **−$26,040** | **$227,200** | **Base valuation & debt basis** |\n\nNotice how removing `$26,040` of artificial seller inflation prevents overpaying by more than `$320,000` at an 8% cap rate. Also remember that institutional lenders such as [Freddie Mac Optigo® Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) deduct `$250–$350/unit` in replacement reserves (`$6,000/yr` at `$250/unit`) below NOI when calculating underwritten DSCR.',
        },
        {
          title: 'Stage 4: Cap Rate Valuation & Purchase Price ±10% / ±75 bps Sensitivity',
          content:
            'With verified In-Place NOI fixed at **$227,200**, divide by the `$2,800,000` purchase price to establish your **Going-In Cap Rate = 8.11%** (`$227,200 ÷ $2,800,000`). Compare that unlevered yield against submarket comparables in our [Multifamily Cap Rate Calculator](https://crecalculators.com/en/calculators/multifamily-cap-rate/) and [Cap Rate Benchmarks by City Guide](https://crecalculators.com/en/guides/cap-rate-benchmarks-by-city/).\n\nTest both **purchase price ±10%** and **±75 bps cap-rate shifts** in our [Cap Rate Calculator](https://crecalculators.com/en/calculators/cap-rate/):\n\n| Pricing Scenario | Purchase Price | Price / Unit | Implied Going-In Cap Rate ($227,200 NOI) |\n|---|---|---|---|\n| **Offer Price −10%** | $2,520,000 | $105,000 | **9.02%** (`$227,200 ÷ $2,520,000`) |\n| **Applied Base Price** | $2,800,000 | $116,667 | **8.11%** (`$227,200 ÷ $2,800,000`) |\n| **Offer Price +10%** | $3,080,000 | $128,333 | **7.38%** (`$227,200 ÷ $3,080,000`) |\n\nSimilarly, holding `$227,200` NOI constant across ±75 bps cap-rate moves yields `$3,086,957` at `7.36%` and `$2,564,334` at `8.86%`. If you plan a 5-year hold, underwrite your exit valuation at least **25–50 bps higher** than your entry cap rate.',
        },
        {
          title: 'Stage 5: Sizing Senior Debt Across LTV, DSCR & Debt Yield Simultaneously',
          content:
            'Consistent with institutional underwriting standards in the [Freddie Mac Optigo® Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) (`1.25x` minimum amortizing DCR, `75%–80%` max LTV) and the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), commercial lenders size proceeds to the **lowest** of three simultaneous limits:\n\n1. **Maximum LTV (75.0%):** `$2,800,000 × 75% = $2,100,000` loan. At **6.50% interest / 25-year amortization**, monthly debt service is **$14,179** (`$170,152` Annual Debt Service, `8.10%` loan constant). Verify payment schedules in the [Apartment Building Mortgage Calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/).\n2. **Minimum DSCR (1.25x Floor):** `$227,200 ÷ $170,152 = 1.34x` in our [DSCR Calculator](https://crecalculators.com/en/calculators/dscr/). Because `1.34x > 1.25x`, DSCR passes at 75% LTV (max DSCR-constrained loan at `1.25x` would allow `$181,760` ADS ≈ `$2,243,300` loan).\n3. **Minimum Debt Yield (e.g., 10.00% CMBS Floor):** `$227,200 ÷ $2,100,000 = 10.82%` in our [Debt Yield Calculator](https://crecalculators.com/en/calculators/debt-yield/) (max Debt-Yield-constrained loan at `10.0%` = `$2,272,000`).\n\nIn this `8.11%` cap-rate example, **75% LTV ($2,100,000)** is the binding limit. Notice, however, that if mortgage rates jumped to `7.75%` (`8.94%` loan constant), a `1.25x` DSCR floor would restrict Annual Debt Service to `$181,760`, cutting maximum loan proceeds from `$2,100,000` down to **`$2,032,400` (`72.6%` LTV)**.',
        },
        {
          title: 'Stage 6: Equity Cash-on-Cash, Break-Even Cushion, IRR/YoC & Stress Test',
          content:
            'With the `$2,100,000` loan sized, verify equity returns and downside survivability before signing a purchase contract:\n\n- **Total Cash Invested:** `$700,000` (25% down payment) + `$56,000` (`2.0%` closing costs & working reserves) = **$756,000**.\n- **Before-Tax Cash Flow & Cash-on-Cash:** `$227,200 NOI − $170,152 ADS = $57,048` annual cash flow → **7.55% Cash-on-Cash Return** (`$57,048 ÷ $756,000`). Compare leverage sensitivity in our [Cap Rate vs. Cash-on-Cash Guide](https://crecalculators.com/en/guides/cap-rate-vs-cash-on-cash-return/) and [Cash-on-Cash Calculator](https://crecalculators.com/en/calculators/cash-on-cash/). For 5-year multi-period return including sale proceeds, model the cash flows in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/); if you plan value-add unit renovations, benchmark stabilized NOI against total project cost in our [Yield on Cost Calculator](https://crecalculators.com/en/calculators/yield-on-cost/).\n- **Break-Even Ratio & Occupancy Cushion:** `($92,000 OpEx + $170,152 Debt Service) ÷ $319,200 EGI = 82.13%` Break-Even Ratio, or **78.0% Break-Even Occupancy** (`$262,152 ÷ $336,000` GPI) in our [Break-Even Ratio Calculator](https://crecalculators.com/en/calculators/break-even-ratio/).\n- **NOI −10% + Rate +1.00pp Stress Test:** If NOI falls 10% to **$204,480** (`$227,200 × 0.90`) while borrowing rates rise +1.00pp to **7.50%** (ADS = **$186,226**), DSCR compresses to **1.10x** (`$204,480 ÷ $186,226`) and Pre-Tax Cash Flow drops to **$18,254** (`2.41%` CoC). (Under the Deal Analyzer’s default +5 pts vacancy stress to `$210,400` NOI and `7.50%` rate, DSCR is `1.13x` and cash flow is `$24,174`.) Run this live in our [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/).',
        },
        {
          title: 'Stage 7: Physical Due Diligence & Price Retrade Decision Rules',
          content:
            'Once under contract, translate every inspection finding into quantitative underwriting adjustments using our [Commercial Real Estate Underwriting Checklist](https://crecalculators.com/en/guides/commercial-real-estate-underwriting-checklist/). Verify 100% of lease files, run sewer-scope and roof inspections, confirm municipal zoning compliance, and lock in third-party property insurance quotes before your financing or inspection contingency expires.\n\nIf physical due diligence uncovers `$85,000` in deferred roof or boiler replacements—or if county tax records confirm taxes will reassess `$6,000/yr` higher than modeled (`$74,000` value impact at an `8.11%` cap rate)—apply a disciplined **dollar-for-dollar price retrade or closing credit** rather than stretching equity assumptions to make the deal fit.',
        },
        {
          title: 'Stage 8: Final 24-Unit Go / No-Go Underwriting Scorecard',
          content:
            'Before presenting any acquisition to partners or a lender, summarize every verified metric side by side against your investment committee thresholds:\n\n| Metric | Verified 24-Unit Result | Illustrative Screening Threshold | Pass / Watch Status |\n|---|---|---|---|\n| **Normalized In-Place NOI** | $227,200 ($9,467/unit) | Verified against T-12 + bank deposits | **Pass** (stripped $26,040 inflation) |\n| **Going-In Cap Rate** | 8.11% ($2,800,000 price) | Positive spread over 6.50% debt rate | **Pass** (+161 bps rate spread) |\n| **Loan-to-Value (LTV)** | 75.0% ($2,100,000 loan) | ≤ 75%–80% senior limit | **Pass** (binding constraint) |\n| **Amortizing DSCR (25y)** | 1.34x ($170,152 ADS) | ≥ 1.25x lender floor | **Pass** (+0.09x base cushion) |\n| **Debt Yield** | 10.82% | ≥ 9.5%–10.0% typical floor | **Pass** (+82 bps above 10%) |\n| **Year-1 Cash-on-Cash** | 7.55% ($57,048 BTCF) | Positive levered cash yield | **Pass** (includes $56k closing) |\n| **Break-Even Ratio (BER)** | 82.13% (78.0% occ.) | ≤ 85.0% conservative screen | **Pass** (22% vacancy buffer) |\n| **Dual-Shock Stress DSCR** | 1.10x (NOI −10%, +1pp rate) / 1.13x (10% vac.) | ≥ 1.00x survival floor | **Watch** (requires interest/reserve discipline) |\n\nBecause the base deal passes every Day-1 credit test yet compresses to **1.13x DSCR** under a simultaneous rate and vacancy shock, a disciplined buyer either locks fixed-rate agency or bank debt with adequate cash reserves—or trims the offer price slightly to widen the debt-service buffer.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Which constraint usually limits a multifamily loan first: LTV, DSCR, or Debt Yield?',
          answer: 'In higher-interest-rate or low-cap-rate markets, DSCR (commonly 1.25x on [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) or Debt Yield typically binds below the maximum 75%–80% LTV.',
        },
        {
          question: 'Should Year-1 rent growth be included when sizing the acquisition loan?',
          answer: 'No. Base your offer and Day-1 loan sizing on verified in-place T-12 NOI; treat projected rent growth as post-close upside.',
        },
        {
          question: 'Why deduct replacement reserves even though they sit below NOI?',
          answer: 'Institutional lenders budget $250–$350+ per unit annually for roofs, appliances, and paving when computing underwritten DSCR.',
        },
        {
          question: 'What Break-Even Ratio is considered healthy on a 24-unit apartment deal?',
          answer: 'Many conservative underwriters screen for an illustrative Break-Even Ratio at or below 85% (leaving at least a 15-point EGI cushion before debt service shortfall).',
        },
        {
          question: 'How much closing cost and reserve buffer should be budgeted in equity?',
          answer: 'Our 24-unit baseline models 2.0% ($56,000) for closing costs and immediate working reserves, though actual lender escrows and transfer taxes vary by state.',
        },
      ],
      dataSourcesTitle: 'Primary Underwriting References',
      dataSources: [
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR, 75%–80% LTV, tax/insurance escrows, and replacement reserves.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll, T-12 audit, and stress testing.",
        "All 24-unit acquisition, income, expense, and financing figures are hypothetical modeling assumptions.",
      ],
      relatedTitle: 'Related Calculators & Tools',
      relatedCalculators: [
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
        { title: 'Debt Yield Calculator', slug: 'debt-yield' },
        { title: 'Apartment Building Mortgage Calculator', slug: 'apartment-building-mortgage' },
      ],
    },
  },
  zh: {
    hubItems: [
      {
        slug: 'rent-roll-template',
        title: '商业地产 Rent Roll 租约明细模板与核查指南',
        description: '免费下载 CSV 租约明细模板，含 12 单元示例、字段定义与 4 大红旗核查项。',
        badge: '免费模板',
        readTime: '9 分钟阅读',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'T-12 经营报表模板与 NOI 正常化（含稳定 NOI 桥接）',
        description: '免费下载 T-12 CSV 模板，剔除卖方加回项并构建当前 NOI 至稳定 NOI 的透明桥接。',
        badge: '免费模板',
        readTime: '10 分钟阅读',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate 与 Cash-on-Cash Return 对比：各自适用场景',
        description: '用同一套 280 万美元交易对比全款、正杠杆与高利率负杠杆下的两种收益率差异。',
        badge: '收益指标',
        readTime: '9 分钟阅读',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: '多户住宅（Multifamily）承销全流程实战指南',
        description: '24 单元公寓端到端承销：Rent Roll → T-12 → 稳定 NOI → Cap Rate → DSCR + Debt Yield。',
        badge: '旗舰指南',
        readTime: '14 分钟阅读',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: '商业地产 Rent Roll 租约明细模板与核查指南（免费 CSV）',
      metaDescription: '免费下载商业地产 Rent Roll CSV 模板（免邮箱），含 12 单元假设示例、字段定义与按月续租/租金优惠红旗核查。',
      h1: '商业地产 Rent Roll 租约明细模板与审计指南',
      subtitle: '免费下载免注册 CSV 租约明细模板，掌握如何识别按月续租（MTM）、租金优惠、Loss-to-Lease 与租约集中到期风险。',
      sections: [
        {
          title: '1. 机构级商业地产 Rent Roll 必备核心字段',
          content:
            '规范的 Rent Roll（租约明细表）将每一套公寓或商业单元与其背后的法律现金流逐一绑定。参照 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的审贷标准，一份可直接用于银行尽调的 Rent Roll 应包含九大核心字段，且不得将免租优惠藏在备注栏里：\n\n- **单元号、户型与面积（Sq Ft）：** 将物理库存与单套租金、每平方英尺租金（$/SF）绑定，便于同户型横向对比。\n- **出租状态编码：** 严格区分年度长租（Occupied）、按月续租（MTM）、已发退租通知（Notice）、空置待租（Vacant-Ready）与需翻新停租（Down）单元。\n- **起租日、入住日与到期日：** 用于识别季节性招租集中度与未来几个季度的集中退租悬崖。\n- **合同租金与市场租金：** 将已签约的法律实收租金与经纪人估算的市场租金分开列示，量化真实的 Loss-to-Lease 涨租空间。\n- **常规优惠（Concessions）与公用事业分摊（RUBS）：** 单独剥离首月免租、车位费、宠物费及水电垃圾分摊收入。\n- **押金余额与欠租账龄：** 提前暴露长期拖欠租金或押金缺失的隐患单元。',
        },
        {
          title: '2. 完整 12 单元多户住宅假设示例与逐户核查表',
          content:
            '下表与上方免费下载的 CSV 模板一一对应，展示一栋假设 12 单元多户住宅的完整 Rent Roll 结构（所有数字均为教学演算假设）：\n\n| 单元 | 户型 | 出租状态 | 到期日 | 合同月租 | 月度优惠 | 净实收月租 | 市场月租 | 承销核查批注 |\n|---|---|---|---|---|---|---|---|---|\n| 101 | 1室1卫 | 已租 | 2026-12-31 | $1,250 | $0 | $1,250 | $1,300 | 标准年度租约 |\n| 102 | 1室1卫 | 已租 | 2027-02-28 | $1,275 | $0 | $1,275 | $1,300 | 续租价差稳健 |\n| 103 | 1室1卫 | 按月续租 (MTM) | MTM | $1,150 | $0 | $1,150 | $1,300 | **MTM：** 随时可能搬离 |\n| 104 | 1室1卫 | 空置待修 (Down) | — | $0 | $0 | $0 | $1,300 | **停租单元：** 需先计入翻新资本支出 |\n| 105 | 2室1卫 | 已租 | 2027-04-30 | $1,525 | −$100 | $1,425 | $1,550 | **持续优惠：** 净实收按 $1,425 计 |\n| 106 | 2室1卫 | 已租 | 2027-05-31 | $1,550 | $0 | $1,550 | $1,550 | 已达市场租金水平 |\n| 107 | 2室1卫 | 已租 | 2027-06-30 | $1,540 | $0 | $1,540 | $1,550 | **Q2 集中到期：** 与 108 同月到期 |\n| 108 | 2室1卫 | 已租 | 2027-06-30 | $1,550 | $0 | $1,550 | $1,550 | **Q2 集中到期：** 放大换手风险 |\n| 109 | 2室2卫 | 空置待租 (Ready) | — | $0 | $0 | $0 | $1,650 | 可随时招租的空置单元 |\n| 110 | 2室2卫 | 已租 | 2027-08-31 | $1,650 | $0 | $1,650 | $1,650 | 标准年度租约 |\n| 111 | 2室2卫 | 已发退租通知 | 2026-11-30 | $1,675 | $0 | $1,675 | $1,725 | **即将空置：** 按近期退租预算处理 |\n| 112 | 2室2卫 | 已租 | 2027-09-30 | $1,700 | $0 | $1,700 | $1,725 | 标准年度租约 |\n| **合计** | **12 单元** | **10 已租 / 2 空置** | — | **$14,865** | **−$100** | **$14,765** | **$17,850** | **物理出租率 83.3%** |\n\n将上述月度数据年化时，务必注意**市场潜在总租金（$17,850/月 = $214,200/年）**与**当前净实收租金（$14,765/月 = $177,180/年）**之间的巨大落差。卖方宣传册常按 $214,200 估算价值，而严谨的贷款机构只会以可核实的 $177,180 实收现金流为首日贷款基准。',
        },
        {
          title: '3. 物理出租率与经济出租率（Economic Occupancy）对账',
          content:
            '新手买家常把**物理出租率（已租套数 ÷ 总套数）**混同于**经济出租率（实际净收租金 ÷ 市场潜在总租金）**。在上表 12 单元示例中，10 套有租客居住，物理出租率为 `83.3%`；但扣除 105 单元每月 $100 优惠与 103 单元低于市场价的折让后，经济实收比例仅为 `$14,765 ÷ $17,850 = 82.7%`。\n\n如果 111 单元（已通知退租）在月底搬离而 109 单元尚未签出，物理出租率将短期跌至 `75.0%`。承销建模时，应从市场潜在总租金中分项扣除：1）Loss-to-Lease 租差折让；2）空置与停租损失；3）免租优惠摊销；4）坏账与欠租核销。',
        },
        {
          title: '4. 租约核查的五大红旗与租约原件交叉验证',
          content:
            '在信任任何一份 Rent Roll 之前，至少对照已签租约摘要与过去 12 个月银行流水核对五项红旗：\n\n1. **隐性前期免租优惠：** 12 个月租期赠送 1 个月免租，相当于将表面月租打折 **8.33%**。务必把所有一次性免租摊销进净有效租金。\n2. **按月续租（MTM）占比过高：** 若 MTM 单元超过总户数的 15%–20%，通常意味着卖方长期未调租或物业维护积压，切勿假设所有 MTM 租客都会无条件接受大幅涨租。\n3. **季度集中到期悬崖：** 若 25%–40% 的租约集中在同一季度到期，集中退租叠加翻新成本会瞬间拉低 DSCR。\n4. **虚假“非创收单元”：** 核实样板间、租赁办公室或管理员免费住房是否被错误计入潜在总租金。\n5. **欠租账龄与状态矛盾：** 若 Rent Roll 显示“正常在租”，但欠租明细表显示拖欠超过 60 天，应直接按经济空置处理。',
        },
        {
          title: '5. 将核实后的 Rent Roll 数据接入 NOI 与 Deal Analyzer',
          content:
            '将 Rent Roll 与银行存款流水核对无误后，仅把**净有效合同实收租金**（外加有合同依据的常规车位与水电分摊收入）带入 T-12 经营报表。随后建议阅读《[T-12 经营报表模板与 NOI 正常化指南](https://crecalculators.com/zh/guides/t12-operating-statement-noi-normalization/)》，补齐过户后房产税重估、保险报价与市场化物业管理费。\n\n最后将结果输入 [NOI 净营业收入计算器](https://crecalculators.com/zh/calculators/noi/) 与 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 完成偿债覆盖率与压力测试。切忌未经流水核对就照搬卖方表观租金。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          question: '贷款机构如何核实卖方提供的 Rent Roll？',
          answer: '承销团队会将 Rent Roll 与 T-12 经营报表、银行流水及已签署租约摘要逐行核对（参见 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)）。',
        },
        {
          question: '当前 NOI 可以把空置单元按市场租金算进去吗？',
          answer: '不可以。当前 NOI 只计入已签约且正常缴费的单元（或从潜在总收入中全额扣除空置损失）。',
        },
        {
          question: '租约里的免租优惠（Concessions）如何处理？',
          answer: '应在 Rent Roll 中单列一栏并在有效毛收入中摊销扣减，确保净现金流不被高估。',
        },
        {
          question: '什么是 Loss-to-Lease？',
          answer: '即市场租金减去当前合同租金的差额，代表租约更新或换租时的潜在涨租空间。',
        },
        {
          question: '为什么租约集中到期会构成风险？',
          answer: '若 25%–40% 的租约集中在同一季度到期，集中退租会导致 DSCR 骤降并消耗运营储备金。',
        },
      ],
      dataSourcesTitle: '主要参考来源',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — Rent Roll 核验与空置承销原则。",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 实收承销与重置储备金要求。",
        "模板与表格中的 12 单元数据均为假设演算示例。",
      ],
      relatedTitle: '相关计算器与工具',
      relatedCalculators: [
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
        { title: 'NOI 净营业收入计算器', slug: 'noi' },
        { title: 'DSCR 偿债覆盖率计算器', slug: 'dscr' },
      ],
    },
    t12NoiNormalizationGuide: {
      metaTitle: 'T-12 经营报表模板与 NOI 正常化指南（免费 CSV）',
      metaDescription: '免费下载 T-12 经营报表 CSV 模板：剔除卖方加回项、正常化管理费与房产税，构建当前 NOI 至稳定 NOI 的透明桥接。',
      h1: 'T-12 经营报表模板与 NOI 正常化指南',
      subtitle: '逐项审计过去 12 个月（T-12）收支，剔除不合理加回项，清晰区分“当前实测 NOI”与“稳定期预测 NOI”。',
      sections: [
        {
          title: '1. 为什么未经调整的卖方 T-12 几乎不等于真实承销 NOI？',
          content:
            'T-12（Trailing 12 Months）经营报表逐月记录过去 12 个月的实际现金收支，能揭示单张年度摘要表所掩盖的季节性波动。然而，卖方提供的原始 T-12 几乎从不等于过户后可持续的真实净营业收入（NOI）。\n\n常见失真来源包括：卖方自己兼任物业管理而未计提管理费、沿用十年前的低基数房产税、挂牌前刻意推迟日常维修，或把高频出现的退租刷漆、换地毯费用包装成“一次性资本性支出”。参照 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的审慎准则，买方与贷款机构必须在出价前将 T-12 逐行重塑为**当前正常化 NOI**。',
        },
        {
          title: '2. 收入端逐行正常化：租金、空置下限与杂项收入',
          content:
            '自上而下审计 T-12 收入项时，应将其与最新 Rent Roll 及 12 个月银行对账单逐一对应：\n\n- **潜在总租金（GPR）与租差（Loss-to-Lease）：** 首日承销须锚定当前已签约合同租金，而非卖方憧憬的“市场可达租金”，将涨租空间严格留待稳定期预测栏。\n- **强制空置与坏账下限：** 即使卖方在过去 3 个月恰好保持 `1%–2%` 的极低空置率，大多数机构贷方仍会对稳定期多户住宅强制执行至少 **5.0% 的经济空置与坏账下限**。\n- **优惠与欠租口径：** 确认物业软件是直接从总租金中扣减免租优惠，还是将其列在费用端，防止漏扣或重复计算。\n- **杂项与水电分摊（RUBS）：** 仅保留可持续的洗衣房、车位与水电分摊收入，剔除一次性保险赔款、没收押金或退租违约金。',
        },
        {
          title: '3. 支出端重构：不可控刚性费用与可控运营开支',
          content:
            '核实有效毛收入（EGI）后，按刚性与可控两类重构运营开支：\n\n- **过户后房产税重估（最关键）：** 美国多数县市会在产权交易后按新成交价重估税基。请按您的 **$2,800,000 报价** 与当地税率重新核算预估税单，切勿照搬卖方历史税额。\n- **财产与责任保险：** 向当地保险经纪获取基于买方持有主体和当前重建成本的真实首日保单报价，卖方多物业打包折扣通常无法过户。\n- **补提第三方物业管理费：** 若卖方自管并将管理费记为 `$0`，承销时须按 **EGI 的 4.0%–6.0%**（20 单元以上常见区间，更小物业可达 `8%`）补提市场化管理费。\n- **水电、维修与退租翻新（R&M / Make-Ready）：** 核查过去 12 个月水费异常峰值与年度换手成本，并用每单元开支与 OpEx 占比（% of EGI）做合理性交叉验证。',
        },
        {
          title: '4. 卖方加回项（Add-Backs）真伪辨析表',
          content:
            '卖方经纪常附带一份“调整后 T-12”列出各类加回项以抬高 NOI。买方可使用下表迅速区分合理的一次性剥离与伪装成 CapEx 的日常运营支出：\n\n| 卖方主张的加回项 | 接受还是拒绝？ | 承销判断依据 |\n|---|---|---|\n| **卖方持股实体的法务或审计费** | **接受（可从 OpEx 剔除）** | 属于卖方上层持股公司开销，不会随物业转移给买方。 |\n| **整栋屋顶更换或全楼主管道重排** | **接受（重分类至 CapEx）** | 属于大额资本性重置工程，不计入日常运营维修。 |\n| **退租单元刷漆、换地毯与家电更新** | **拒绝（保留在 OpEx 内）** | 租客换手每年都会发生，属于持续性的刚性运营成本。 |\n| **“砍掉卖方 $18,000 驻场维修工薪资”** | **拒绝（保留市场人工/维修）** | 日常报修与翻新仍需外部承包商完成，外包费用会替代人工。 |\n| **一次性极端天气保险免赔额支出** | **部分剔除并做压力测试** | 可剔除罕见灾损，但必须按续保后更高的保费重新测算。 |',
        },
        {
          title: '5. 完整桥接实战：卖方 T-12 ($253,240) → 当前正常化 ($227,200)',
          content:
            '下表以假设 **24 单元多户住宅（买价 $2,800,000）** 为例，逐行展示**卖方报表数**、**承销调整项**与**当前正常化 NOI**，同时可点击下载空白模板：[免费 T-12 CSV 模板](/assets/t12-operating-statement-template.csv)：\n\n| 财务科目 | 卖方报表数 | 承销调整 | 正常化后 | 调整依据 |\n|---|---|---|---|---|\n| **潜在总租金 (GPI)** | $336,000 | $0 | $336,000 | 与已签约 Rent Roll 逐户核对一致 |\n| **空置与坏账损失** | −$6,720 (2.0%) | −$10,080 | −$16,800 (5.0%) | 执行 5.0% 区域正常空置与坏账下限 |\n| **有效毛收入 (EGI)** | **$329,280** | **−$10,080** | **$319,200** | 核实后的可持续现金收入 |\n| 房产税（重估口径） | −$32,000 | −$3,000 | −$35,000 | 按 $2,800,000 成交价过户重估 |\n| 物业财产与责任保险 | −$14,500 | −$1,500 | −$16,000 | 首日独立保单报价 |\n| 维修、退租翻新与水电 | −$29,540 | +$4,500 | −$25,040 | 将 $4,500 屋顶大修重分类至 NOI 之下 CapEx |\n| 第三方物业管理费 (5.0%) | $0 | −$15,960 | −$15,960 | 卖方自管未计费，按 EGI 的 5.0% 补提 |\n| **运营开支合计 (OpEx)** | **−$76,040 (23.1%)** | **−$15,960** | **−$92,000 (28.8%)** | 正常化开支 = $3,833/单元 |\n| **净营业收入 (NOI)** | **$253,240** | **−$26,040** | **$227,200** | **报价与首日贷款锚定 $227,200** |\n| 重置储备金 ($250/单元) | $0 | −$6,000 | −$6,000 | NOI 之下扣减项（[Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)） |\n\n**为什么正常化 NOI 与卖方报表 NOI 不同：** 卖方报表 NOI（$253,240）往往掺杂了自管免管理费、过户前低税基或短期 2.0% 极低空置等特殊口径；正常化当前 NOI（$227,200）则反映第三方市场化管理与新税基下的真实可持续现金流。\n\n**T-12 中哪些项目不计入 NOI（NOI 之下规则）：** 按财务与审贷规则，NOI 衡量的是剥离融资结构与持有人税务身份之前的**物业自身无杠杆运营表现**。因此，**贷款本息支出、业主所得税、折旧摊销、大额资本性支出（CapEx，如整栋换屋顶）与贷方重置储备金**均列在 NOI 之下，不得计入运营开支。若缺乏历史账目，请配合《[如何估算 NOI 指南](https://crecalculators.com/zh/guides/how-to-estimate-noi/)》，并在 [NOI 计算器](https://crecalculators.com/zh/calculators/noi/) 与 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 中验证最终收益。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          question: 'T-12 中哪些项目不计入 NOI？',
          answer: '按规则，NOI 剔除融资成本、业主所得税与非经常性资本支出：抵押贷款本息、所得税、折旧、大额资本开支（CapEx）及重置储备金均位于 NOI 之下。',
        },
        {
          question: '为什么正常化 NOI 会与卖方报表 NOI 不同？',
          answer: '卖方报表常在自管物业中省略市场物业管理费、沿用过户前的低房产税基，或呈现低于区域常态的短期空置率，正常化调整后才能反映真实可持续净收益。',
        },
        {
          question: '重置储备金（Replacement Reserves）计入 NOI 吗？',
          answer: '会计口径的 NOI 不含资本性支出，但机构贷方（如 [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）在计算 DSCR 时通常会在 NOI 下方扣除年度重置储备金。',
        },
        {
          question: '当前 NOI（In-Place NOI）与稳定期 NOI（Stabilized NOI）有何区别？',
          answer: '当前 NOI 基于已签约租约与现行正常费用；稳定期 NOI 是招租完成、租金调价后的预测值，必须明确标出各项假设。',
        },
        {
          question: '为什么 T-12 比最近 3 个月年化数据（T-3）更可靠？',
          answer: '完整 12 个月能覆盖冬夏水电波动、年度保险续费和半年期房产税支出，避免季节性偏差。',
        },
        {
          question: '为什么买家不能直接照抄卖方 T-12 上的房产税金额？',
          answer: '在美国许多州县，物业成交会触发按新成交价重新评估房产税。如果直接沿用卖方旧税单，往往会虚高首年 NOI 与 DSCR。',
        },
        {
          question: '如果现任业主自己亲自管理物业，正常化时还需要计提物业管理费吗？',
          answer: '需要。无论卖方是否亲自代管，商业放贷机构在承销时几乎都会按 EGI 的 4%–6% 计入市场化第三方管理费。',
        },
      ],
      dataSourcesTitle: '主要参考来源',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — T-12 经营报表正常化与压力测试。",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 税费托管与重置储备金要求。",
        "文中 24 单元 T-12 与稳定 NOI 数据均为假设演算示例。",
      ],
      relatedTitle: '相关计算器与工具',
      relatedCalculators: [
        { title: 'NOI 净营业收入计算器', slug: 'noi' },
        { title: 'Cap Rate 资本化率计算器', slug: 'cap-rate' },
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
      ],
    },
    capRateVsCashOnCashGuide: {
      metaTitle: 'Cap Rate 与 Cash-on-Cash Return 对比指南',
      metaDescription: '用同一套 280 万美元交易对比全款、正杠杆与负杠杆下的 Cap Rate 与 Cash-on-Cash Return 差异，掌握各自适用场景。',
      h1: 'Cap Rate 与 Cash-on-Cash Return 对比：到底看哪一个？',
      subtitle: '用同一栋假设 24 单元公寓，看清贷款利率与融资结构如何让两个核心指标走向不同方向。',
      sections: [
        {
          title: '1. 核心公式与分母差异：物业无杠杆收益率 vs. 股权现金回报率',
          content:
            '投资者在看盘时常把 **Cap Rate（资本化率）** 与 **Cash-on-Cash Return（现金回报率）** 放在一起比较，但两者衡量的对象完全不同：\n\n- **Cap Rate（`年 NOI ÷ 购买价格`）：** 衡量**物业资产本身**的无杠杆收益率，完全剥离贷款成数、利率、摊销年限与过户费用，最适合横向对比同一片区不同挂牌物业的估值高低。\n- **Cash-on-Cash Return（`税前净现金流 ÷ 实际投入现金总额`）：** 衡量扣除年度还本付息（ADS）后，**投资者自己掏出的首付、过户费与初期准备金**在第一年赚到的现金收益率。\n\n哪怕两位买家以完全相同的 `$2,800,000` 买下同一栋楼（进场 Cap Rate 完全相同），只要贷款成数、只还息期（IO）或利率不同，两人的 Cash-on-Cash Return 就可能相差 400 个基点以上。',
        },
        {
          title: '2. 同一套 280 万美元交易在五种融资方案下的完整对照',
          content:
            '以全站统一的假设 **24 单元多户住宅**（总价 `$2,800,000`，核实 NOI `$227,200`，**进场 Cap Rate 恒为 8.11%**，过户费与准备金按 `2.0% = $56,000` 计）为例，对比五种融资结构：\n\n| 融资方案 | 贷款本金与条件 | 年度还款常数 | 年还本付息 (ADS) | 税前净现金流 | 总投入现金 | 进场 Cap Rate | Cash-on-Cash Return |\n|---|---|---|---|---|---|---|---|\n| **A. 全现金 (0% LTV)** | 无贷款 | — | $0 | $227,200 | $2,856,000（$280万+$5.6万） | **8.11%** | **7.96%**（不含过户费为 8.11%） |\n| **B. 75% LTV 只还息 (6.50% < Cap Rate)** | $2,100,000 @ 6.50% IO | 6.50% | $136,500 | $90,700 | $756,000（$70万+$5.6万） | **8.11%** | **12.00%**（+389 bps 正利差） |\n| **C. 75% LTV 反向只还息 (9.00% > Cap Rate)** | $2,100,000 @ 9.00% IO | 9.00% | $189,000 | $38,200 | $756,000（$70万+$5.6万） | **8.11%** | **5.05%**（低于 8.11% Cap Rate） |\n| **D. 75% LTV 25年摊销 (6.50%)** | $2,100,000 @ 6.50% / 25年 | 8.10% | $170,152 | $57,048 | $756,000（$70万+$5.6万） | **8.11%** | **7.55%**（不含过户费为 8.15%） |\n| **E. 75% LTV 高利率压力 (8.50%)** | $2,100,000 @ 8.50% / 25年 | 9.66% | $202,917 | $24,283 | $756,000（$70万+$5.6万） | **8.11%** | **3.21%**（明显负杠杆） |\n\n对比 **方案 B 与方案 C**：当 75% LTV 只还息贷款利率为 **6.50%**（低于 8.11% Cap Rate）时，Cash-on-Cash 被推高至 **12.00%**（`$227,200 − $136,500 = $90,700 ÷ $756,000`）；而在反向情景 **方案 C** 中，利率升至 **9.00%**（年还息 `$189,000`，现金流 `$38,200`）时，Cash-on-Cash 跌至 **5.05%**，明显低于 8.11% Cap Rate。**只有当借贷成本（只还息贷款利率或摊销贷款的年度还款常数）低于 Cap Rate 时，杠杆才会把 Cash-on-Cash 推高至 Cap Rate 之上（正杠杆）；反之则会拉低 Cash-on-Cash。**',
        },
        {
          title: '3. 年度还款常数（Loan Constant）定律：杠杆究竟放大还是吞噬收益？',
          content:
            '很多新手直接拿 **Cap Rate（8.11%）** 去对比 **名义贷款利率（6.50%）**，从而误以为只要利率低于 Cap Rate 就一定有正现金流杠杆。实际上，决定首年现金流杠杆方向的是包含本金摊销在内的 **年度还款常数（`年还本付息 ÷ 贷款本金`）**：\n\n- **正现金流杠杆：** 当 `Cap Rate > 年度还款常数` 时出现（例如方案 B 中 `8.11% > 6.50%`，将 CoC 推高至 `12.00%`）。\n- **中性现金流杠杆：** 当 `Cap Rate ≈ 年度还款常数` 时出现（方案 C 中 `8.11% ≈ 8.10%`；再把 `$56,000` 过户费计入投入分母后，首年 CoC 略低于 Cap Rate 为 `7.55%`，但本金摊还仍在积累股权净值）。\n- **负现金流杠杆：** 当 `Cap Rate < 年度还款常数` 时出现（方案 D 中 `8.11% < 9.66%`）。此时借得越多、当期现金收益率越低——每当 [美联储 H.15 美债收益率](https://www.federalreserve.gov/releases/h15/) 走高推升商业按揭利率时，负杠杆风险就会显著抬头。',
        },
        {
          title: '4. Cap Rate 与首年 Cash-on-Cash 都无法覆盖的四大维度',
          content:
            '这两个指标共同的局限在于它们都是 **第一年静态快照**，均未反映：\n\n1. **NOI 之下的大额资本开支：** 屋顶、空调机组与商业租户装修补贴（TI/LC）不计入会计 NOI，却实实在在消耗现金。\n2. **本金摊还带来的股权积累：** 在方案 C 中，首年 `$33,652` 还本额占 `$756,000` 投入本金的 `4.45%`，CoC 并未计入这部分隐性收益。\n3. **多年租金成长与退出 Cap Rate 扩张风险：** 某些低进场 Cap Rate 的增值改造项目，若 36 个月后租金显著提升，整体回报仍可能远高于首年静态读数。\n\n若需把多年租金增长、本金积累与未来卖出变现纳入统一框架，请结合《[Cash-on-Cash 与 IRR 对比指南](https://crecalculators.com/zh/guides/cash-on-cash-vs-irr/)》。',
        },
        {
          title: '5. 实战筛选流程：两个指标各自回答什么问题？',
          content:
            '两个指标分别回答不同的投资问题：**Cap Rate** 衡量不含杠杆的物业自身收益率，用来横向比较不同物业的挂牌估值；**Cash-on-Cash Return** 衡量自有资金在第一年的现金收益率，用来比较不同的贷款融资方案。初筛阶段先用 [Cap Rate 资本化率计算器](https://crecalculators.com/zh/calculators/cap-rate/) 核验定价，拿到贷款报价后切换到 [现金回报率 (CoC) 计算器](https://crecalculators.com/zh/calculators/cash-on-cash/)，使用 [IRR 计算器](https://crecalculators.com/zh/calculators/irr/) 测算 5 年综合回报，并结合《[多户住宅承销全流程指南](https://crecalculators.com/zh/guides/how-to-underwrite-a-multifamily-deal/)》与 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/)（参见 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)）完成压力测试。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          question: '为什么 Cap Rate 看起来很高，Cash-on-Cash 却很低？',
          answer: '当贷款利率较高或摊销年限较短（如 15–20 年）时，年度还贷常数高于物业 Cap Rate，形成“负杠杆”，大量吞噬净现金流。',
        },
        {
          question: '为什么 6.50% 利率下 Cash-on-Cash (7.55%) 略低于 Cap Rate (8.11%)？',
          answer: '因为 6.50%/25 年本息摊销的年度还款常数高达 8.10%，且分母计入了 $56,000 过户与准备金（总投入 $756,000）。',
        },
        {
          question: 'Cap Rate 是否包含贷款月供和过户费？',
          answer: '标准进场 Cap Rate 不含贷款月供与过户费；Cash-on-Cash 则显式扣除年度还贷额并将过户费计入投入现金分母。',
        },
        {
          question: '美债收益率如何影响两者的利差？',
          answer: '商业贷款利率通常锚定 [美联储 H.15 美债收益率](https://www.federalreserve.gov/releases/h15/) 加信用利差；国债收益率上升会推高还贷常数、压缩现金回报。',
        },
        {
          question: '这两个指标能反映多年房产增值吗？',
          answer: '不能。两者均属于首年静态快照指标；评估多年租金成长、本金摊还与卖出变现需使用 IRR。',
        },
      ],
      dataSourcesTitle: '主要参考来源',
      dataSources: [
        "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10 年期美国国债基准收益率。",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 现金流与杠杆风险原则。",
        "文中 24 单元物业数据（$2,800,000 总价、$227,200 NOI）均为假设演算示例。",
      ],
      relatedTitle: '相关计算器',
      relatedCalculators: [
        { title: 'Cap Rate 资本化率计算器', slug: 'cap-rate' },
        { title: '现金回报率 (CoC) 计算器', slug: 'cash-on-cash' },
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
      ],
    },
    multifamilyUnderwritingGuide: {
      metaTitle: '多户住宅承销全流程指南 — 24 单元实战演练',
      metaDescription: '完整 24 单元多户住宅承销演练：Rent Roll → T-12 NOI → Cap Rate → DSCR + Debt Yield → Cash-on-Cash 与压力测试。',
      h1: '多户住宅（Multifamily）承销全流程实战指南',
      subtitle: '以一栋 24 单元郊区公寓为例，将 Rent Roll、T-12 正常化、Cap Rate 敏感性、DSCR、Debt Yield 与压力测试串联成完整决策闭环。',
      sections: [
        {
          title: '第 1 步：项目初筛、区域核验与 24 单元基准模型',
          content:
            '机构级多户住宅承销遵循严格的“自下而上”顺序：先核实租约与历史账目，再确定无杠杆买价，随后跨多道信贷门槛测算贷款额度，最后进行股权收益与组合压力测试。跳过首日现金流核验而直接套用卖方第三年预期回报，是商业地产投资中最常见的买贵原因。\n\n本旗舰指南以全站统一的假设 **24 单元郊区 B 级花园公寓**（所有金额均为教学演算假设）贯穿全程：\n\n- **报价 / 成交假设价：** `$2,800,000`（单套 `$116,667`）\n- **户型与合同月租均值：** 24 单元均租 `$1,166.67/月`，对应年化潜在总租金 `$336,000`\n- **目标优先级贷款：** `75.0%` LTV（`$2,100,000`），利率 `6.50%`、25 年摊销\n- **过户费与运营准备金：** 买价的 `2.0%`（`$56,000`），总投入股权 `$756,000`\n\n在打开电子表格前，先核查三大硬指标：建筑年代与屋顶/管道寿命、水电表是否分户由租客自付，以及方圆 1–3 英里内的真实可比成交租金。',
        },
        {
          title: '第 2 步：审计 Rent Roll 与经济出租率（Economic Occupancy）',
          content:
            '可靠模型必须从逐户租约核对起步，而不是照搬卖方推介书（OM）的汇总数字。参照《[商业地产 Rent Roll 租约明细模板与核查指南](https://crecalculators.com/zh/guides/rent-roll-template/)》，将合同租金、到期日、优惠与欠租账龄同银行入账流水逐行对账：\n\n| Rent Roll 收入科目 | 单元 / 口径 | 月度合计 | 年度合计 | 承销备注 |\n|---|---|---|---|---|\n| **1 室 1 卫（12 套）** | 月均 $1,050 | $12,600 | $151,200 | 已核实有效合同租约 |\n| **2 室 1 卫（12 套）** | 月均 $1,225 | $14,700 | $176,400 | 已核实有效合同租约 |\n| **洗衣房与水电分摊 (RUBS)** | $350/套/年 | $700 | $8,400 | 有流水的常规杂项收入 |\n| **潜在总收入 (GPI)** | **24 单元** | **$28,000** | **$336,000** | 综合均租 $1,166.67/套/月 |\n| **空置与坏账损失 (5.0%)** | 正常化下限 | −$1,400 | −$16,800 | 即使近 3 个月 98% 出租仍计提 |\n| **有效毛收入 (EGI)** | **95.0% 经济出租率** | **$26,600** | **$319,200** | 首日放款收入基准 |\n\n切记将所谓的“市场涨租空间（Loss-to-Lease）”严格留在稳定期情景中，贷款机构首日放款只认当前实收。',
        },
        {
          title: '第 3 步：T-12 经营报表正常化与当前 NOI 桥接表',
          content:
            '接下来使用《[T-12 经营报表模板与 NOI 正常化指南](https://crecalculators.com/zh/guides/t12-operating-statement-noi-normalization/)》与 [NOI 净营业收入计算器](https://crecalculators.com/zh/calculators/noi/)，逐项重塑卖方过去 12 个月开支。卖方账面常遗漏自管管理费或沿用过户前的低房产税：\n\n| 承销科目 | 卖方原始 T-12 | 承销调整项 | 当前正常化模型 | 单套 / 占比基准 |\n|---|---|---|---|---|\n| **潜在总租金 (GPI)** | $336,000 | $0 | **$336,000** | $14,000/单元/年 |\n| **空置与坏账** | −$6,720 (2.0%) | −$10,080 | **−$16,800 (5.0%)** | 强制 5.0% 下限 |\n| **有效毛收入 (EGI)** | **$329,280** | **−$10,080** | **$319,200** | $13,300/单元/年 |\n| 重估后房产税 | −$32,000 | −$3,000 | −$35,000 | 按新成交价重估 |\n| 财产与责任保险 | −$14,500 | −$1,500 | −$16,000 | 首日独立保单报价 |\n| 维修、翻新与水电 | −$29,540 | +$4,500（屋顶 CapEx） | −$25,040 | 维修 $20k + 水电 $5,040 |\n| 第三方物业管理费 (5.0%) | $0（自管） | −$15,960 | −$15,960 | EGI 的 5.0% |\n| **运营开支合计** | **−$76,040** | **−$15,960** | **−$92,000** | **OpEx 占比 28.8%（$3,833/套）** |\n| **核实当前 NOI** | **$253,240** | **−$26,040** | **$227,200** | **估值与贷款测算基准** |\n\n可以看到，剔除 `$26,040` 的账面虚高后，买方在 8% Cap Rate 下避免多付超过 `$320,000` 的冤枉钱。同时请留意，[Freddie Mac Optigo® 固定利率贷款条款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 会在 NOI 下方再扣减 `$250–$350/单元` 重置储备金（按 `$250/套` 计为 `$6,000/年`）用于核定承销 DSCR。',
        },
        {
          title: '第 4 步：Cap Rate 定价、买价 ±10% 与 ±75 bps 敏感性区间',
          content:
            '将核实后的当前 NOI **$227,200** 除以报价 `$2,800,000`，得到 **进场 Cap Rate = 8.11%**。使用 [多户住宅 Cap Rate 计算器](https://crecalculators.com/zh/calculators/multifamily-cap-rate/) 与《[美国主要城市 Cap Rate 基准指南](https://crecalculators.com/zh/guides/cap-rate-benchmarks-by-city/)》对比同区成交水平。\n\n在 [Cap Rate 资本化率计算器](https://crecalculators.com/zh/calculators/cap-rate/) 中同时测算 **买价 ±10%** 与 **±75 bps** 的敏感性：\n\n| 出价情景 | 购买价格 | 单套价格 | 隐含进场 Cap Rate（$227,200 NOI） |\n|---|---|---|---|\n| **买价 −10%** | $2,520,000 | $105,000 | **9.02%**（`$227,200 ÷ $2,520,000`） |\n| **当前基准买价** | $2,800,000 | $116,667 | **8.11%**（`$227,200 ÷ $2,800,000`） |\n| **买价 +10%** | $3,080,000 | $128,333 | **7.38%**（`$227,200 ÷ $3,080,000`） |\n\n若按 ±75 bps 调整 Cap Rate，隐含价值则在 `$3,086,957`（`7.36%`）至 `$2,564,334`（`8.86%`）之间波动。计划持有 5 年后退出时，建议将退出 Cap Rate 设得比进场高 **25–50 bps**。',
        },
        {
          title: '第 5 步：同步检验 LTV、DSCR 与 Debt Yield 三重贷款上限',
          content:
            '对照 [Freddie Mac Optigo® 条款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)（最低 `1.25x` 摊销 DCR、最高 `75%–80%` LTV）与 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)，商业银行放款额度取以下三项约束的**最小值**（按 **6.50% 利率 / 25 年摊销** 测算）：\n\n1. **最高 LTV 约束（75.0%）：** `$2,800,000 × 75% = $2,100,000` 贷款本金。在 [公寓大楼商业贷款计算器](https://crecalculators.com/zh/calculators/apartment-building-mortgage/) 中可得月供 **$14,179**（年还贷 **$170,152**，还款常数 `8.10%`）。\n2. **最低 DSCR 约束（1.25x）：** 在 [DSCR 计算器](https://crecalculators.com/zh/calculators/dscr/) 中计算 `$227,200 ÷ $170,152 = 1.34x`，顺利通过 `1.25x` 门槛。\n3. **最低 Debt Yield 约束（如 10.00% CMBS 线）：** 在 [Debt Yield 计算器](https://crecalculators.com/zh/calculators/debt-yield/) 中计算 `$227,200 ÷ $2,100,000 = 10.82%`（按 10% 反推上限为 `$2,272,000`）。\n\n在本例中，**75% LTV（$2,100,000）** 是最先卡住额度的限制条件；但若利率升至 `7.75%`（还款常数 `8.94%`），`1.25x` DSCR 将迫使可贷额度缩水至 **`$2,032,400`（`72.6%` LTV）**。',
        },
        {
          title: '第 6 步：测算 Cash-on-Cash、盈亏平衡率、IRR/YoC 与组合压力测试',
          content:
            '在确认 `$2,100,000` 贷款可行后，进一步核验股权收益与抗风险安全垫：\n\n- **总投入现金：** `$700,000`（25% 首付）+ `$56,000`（`2.0%` 过户与准备金）= **$756,000**。\n- **税前现金流与 CoC：** `$227,200 − $170,152 = $57,048` → **7.55% Cash-on-Cash**（详见《[Cap Rate 与 Cash-on-Cash 对比](https://crecalculators.com/zh/guides/cap-rate-vs-cash-on-cash-return/)》与 [现金回报率计算器](https://crecalculators.com/zh/calculators/cash-on-cash/)）。如需测算含第 5 年卖出变现在内的多年内部收益率，可使用 [IRR 计算器](https://crecalculators.com/zh/calculators/irr/)；若涉及翻新改造，可在 [Yield on Cost 计算器](https://crecalculators.com/zh/calculators/yield-on-cost/) 对比成本收益率。\n- **盈亏平衡率（BER）：** `($92,000 + $170,152) ÷ $319,200 = 82.13%`，对应 [BER 计算器](https://crecalculators.com/zh/calculators/break-even-ratio/) 中的 **78.0% 盈亏平衡出租率**。\n- **NOI −10% + 利率 +1.00pp 压力测试：** 若 NOI 下降 10% 至 **$204,480**（`$227,200 × 0.90`）且贷款利率升至 **7.50%**（年还贷 **$186,226**），DSCR 压缩至 **1.10x**（`$204,480 ÷ $186,226`），税前现金流降至 **$18,254**（`2.41%` CoC）。（在 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 默认 +5 个百分点空置压力下，NOI `$210,400` 对应 DSCR `1.13x` 与现金流 `$24,174`。）',
        },
        {
          title: '第 7 步：实地尽调与合同调价（Retrade）决策纪律',
          content:
            '签署意向合同进入尽调期后，使用《[商业地产承销尽调清单](https://crecalculators.com/zh/guides/commercial-real-estate-underwriting-checklist/)》逐项核验：100% 抽查租约原件、完成屋顶与下水道内窥镜检测、核实市政合规性，并在取消尽调保护条款前锁定正式保单报价。\n\n若实地查验发现 `$85,000` 的未披露屋顶或锅炉大修，或县税务局确认过户税费将比原模型每年高出 `$6,000`（按 `8.11%` Cap Rate 折合 `$74,000` 估值减损），应坚持 **按美元等额调价或要求过户抵扣**，而非通过盲目调高未来涨租预期来强行“凑数”过会。',
        },
        {
          title: '第 8 步：24 单元项目最终 Go / No-Go 承销评分卡',
          content:
            '在向合作投资人或银行递交最终立项前，建议将所有核实后的核心指标与筛选底线并列汇总：\n\n| 核心指标 | 24 单元实测结果 | 示意筛选门槛 | 审慎评估状态 |\n|---|---|---|---|\n| **正常化当前 NOI** | $227,200（$9,467/套） | 与 T-12 及银行流水核对一致 | **通过**（已剔除 $26,040 虚高） |\n| **进场 Cap Rate** | 8.11%（$2,800,000 总价） | 高于 6.50% 名义贷款利率 | **通过**（+161 bps 正利差） |\n| **贷款成数 (LTV)** | 75.0%（$2,100,000 贷款） | ≤ 75%–80% 优先级上限 | **通过**（当前约束上限） |\n| **25 年摊销 DSCR** | 1.34x（$170,152 年还贷） | ≥ 1.25x 常见银行门槛 | **通过**（+0.09x 安全垫） |\n| **Debt Yield** | 10.82% | ≥ 9.5%–10.0% 常见下限 | **通过**（高于 10% 线 82 bps） |\n| **首年 Cash-on-Cash** | 7.55%（$57,048 现金流） | 扣除过户费后仍具稳健现金回报 | **通过**（含 $56k 过户费） |\n| **盈亏平衡率 (BER)** | 82.13%（78.0% 出租率） | ≤ 85.0% 保守筛选线 | **通过**（22% 空置缓冲） |\n| **双重压力 DSCR** | 1.10x（NOI −10%, +1pp 利率）/ 1.13x（10% 空置） | ≥ 1.00x 生存底线 | **关注**（需锁定固定利率与储备金） |\n\n可以看到，基准模型虽然全部过关，但在利率与空置双重冲击下 DSCR 会收窄至 **1.13x**；稳健买家应当锁定长期固定利率并保留充足运营储备金，或适当压低出价以换取更宽厚的偿债缓冲垫。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          question: '多户住宅贷款中 LTV、DSCR 和 Debt Yield 哪个最先卡住额度？',
          answer: '在利率较高或 Cap Rate 较低的环境下，DSCR（如 [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 的 1.25x 门槛）或 Debt Yield 通常比 75%–80% LTV 更早成为限制条件。',
        },
        {
          question: '首日收购贷款能否把第一年预期涨租算入 NOI？',
          answer: '不能。报价与首日放款应锚定经核实的当前 T-12 NOI，未来涨租仅作收购后增值空间。',
        },
        {
          question: '为什么审贷还要扣减重置储备金？',
          answer: '机构贷方通常会按每单元每年 $250–$350+ 预扣屋顶、电器与路面大修储备金来计算承销 DSCR。',
        },
        {
          question: '24 单元公寓的 BER 安全门槛一般是多少？',
          answer: '保守承销通常以 ≤ 85% 作为示意筛选线，保留至少 15 个百分点的收入缓冲垫。',
        },
        {
          question: '首付之外还要预留多少过户费与运营准备金？',
          answer: '本 24 单元基准模型按买价的 2.0%（$56,000）预留过户费与初期准备金，实务中需按各州税费与贷方托管要求核实。',
        },
      ],
      dataSourcesTitle: '主要参考来源',
      dataSources: [
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x 最低摊销 DCR、75%–80% LTV 与重置储备金要求。",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — Rent Roll、T-12 审计与压力测试。",
        "文中 24 单元物业全部金额与比率均为假设演算示例。",
      ],
      relatedTitle: '相关计算器与工具',
      relatedCalculators: [
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
        { title: 'Debt Yield 债务收益率计算器', slug: 'debt-yield' },
        { title: '公寓大楼商业贷款计算器', slug: 'apartment-building-mortgage' },
      ],
    },
  },
  es: {
    hubItems: [
      {
        slug: 'rent-roll-template',
        title: 'Plantilla de Rent Roll Comercial y Guía de Auditoría',
        description: 'Descarga gratuita en CSV con ejemplo de 12 unidades, definición de campos y señales de alerta.',
        badge: 'Plantilla Gratis',
        readTime: '9 min de lectura',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'Plantilla T-12 y Normalización del NOI (con Puente Estabilizado)',
        description: 'Descarga gratuita en CSV para auditar gastos, eliminar ajustes del vendedor y proyectar NOI estabilizado.',
        badge: 'Plantilla Gratis',
        readTime: '10 min de lectura',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Retorno Cash-on-Cash: Cuándo Usar Cada Uno',
        description: 'Compare una misma operación de $2.8M al contado, con apalancamiento positivo y bajo estrés de tasas.',
        badge: 'Métricas Clave',
        readTime: '9 min de lectura',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'Cómo Evaluar una Operación Multifamiliar de Principio a Fin',
        description: 'Caso completo de 24 unidades: Rent Roll, T-12, Cap Rate, DSCR, Debt Yield y prueba de estrés.',
        badge: 'Guía Pilar',
        readTime: '14 min de lectura',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Plantilla Rent Roll Comercial y Guía de Auditoría (CSV)',
      metaDescription: 'Descargue gratis nuestra plantilla CSV de Rent Roll comercial sin registro, con ejemplo de 12 unidades, loss-to-lease y señales de alerta.',
      h1: 'Plantilla de Rent Roll Comercial y Cómo Auditarla',
      subtitle: 'Descargue gratis nuestra plantilla CSV sin registro y aprenda a detectar contratos mes a mes, concesiones, loss-to-lease y vencimientos concentrados.',
      sections: [
        {
          title: '1. Columnas Esenciales en un Rent Roll Institucional',
          content:
            'Un Rent Roll bien estructurado vincula cada unidad residencial o local comercial con su flujo contractual verificable. De acuerdo con los criterios de suscripción del [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), toda plantilla lista para comité de crédito debe registrar nueve campos clave sin combinar celdas ni ocultar descuentos en notas:\n\n- **Unidad / Local y Tipología / Superficie:** Relaciona el inventario físico con la renta por unidad o por pie cuadrado para comparar activos homogéneos.\n- **Estado de Ocupación:** Separa contratos anuales vigentes, inquilinos mes a mes (MTM), unidades con aviso de salida, vacantes listas para arrendar y unidades inhabilitadas que requieren CapEx.\n- **Fechas de Inicio, Mudanza y Vencimiento:** Revela estacionalidad comercial y concentraciones trimestrales de renovación.\n- **Renta Contractual vs. Renta de Mercado:** Distingue el cobro exigible hoy de la renta estimada de mercado, midiendo el verdadero margen de *loss-to-lease*.\n- **Concesiones Recurrentes y Reembolsos (RUBS):** Aísla meses gratis, descuentos iniciales, cuotas de estacionamiento y recuperación de agua o basura.\n- **Depósito en Garantía y Morosidad Acumulada:** Detecta saldos vencidos o depósitos ausentes que anticipan desocupaciones.',
        },
        {
          title: '2. Ejemplo Hipotético Completo de 12 Unidades y Tabla de Auditoría',
          content:
            'A continuación se presenta la tabla íntegra de 12 unidades alineada con nuestra plantilla CSV descargable (todas las cifras son supuestos hipotéticos con fines educativos):\n\n| Unidad | Tipo | Estado | Vencimiento | Renta Contrato | Concesión | Renta Neta | Renta Mercado | Revisión del Analista |\n|---|---|---|---|---|---|---|---|---|\n| 101 | 1H/1B | Ocupada | 2026-12-31 | $1,250 | $0 | $1,250 | $1,300 | Contrato anual estándar |\n| 102 | 1H/1B | Ocupada | 2027-02-28 | $1,275 | $0 | $1,275 | $1,300 | Renovación saludable |\n| 103 | 1H/1B | Mes a mes (MTM) | MTM | $1,150 | $0 | $1,150 | $1,300 | **Alerta MTM:** mayor riesgo de salida |\n| 104 | 1H/1B | Vacante - Obra | — | $0 | $0 | $0 | $1,300 | **Inhabilitada:** presupuestar CapEx antes |\n| 105 | 2H/1B | Ocupada | 2027-04-30 | $1,525 | −$100 | $1,425 | $1,550 | **Concesión recurrente:** usar $1,425 netos |\n| 106 | 2H/1B | Ocupada | 2027-05-31 | $1,550 | $0 | $1,550 | $1,550 | En línea con el mercado |\n| 107 | 2H/1B | Ocupada | 2027-06-30 | $1,540 | $0 | $1,540 | $1,550 | **Clúster Q2:** vence junto con 108 |\n| 108 | 2H/1B | Ocupada | 2027-06-30 | $1,550 | $0 | $1,550 | $1,550 | **Clúster Q2:** concentración de salidas |\n| 109 | 2H/2B | Vacante - Lista | — | $0 | $0 | $0 | $1,650 | Lista para comercializar |\n| 110 | 2H/2B | Ocupada | 2027-08-31 | $1,650 | $0 | $1,650 | $1,650 | Contrato anual estándar |\n| 111 | 2H/2B | Con aviso | 2026-11-30 | $1,675 | $0 | $1,675 | $1,725 | **Salida próxima:** tratar como vacante |\n| 112 | 2H/2B | Ocupada | 2027-09-30 | $1,700 | $0 | $1,700 | $1,725 | Contrato anual estándar |\n| **Total** | **12 Ud.** | **10 Ocup. / 2 Vac.** | — | **$14,865** | **−$100** | **$14,765** | **$17,850** | **Ocupación física: 83.3%** |\n\nAl anualizar este cuadro, observe la brecha entre la **Renta Bruta Potencial de Mercado ($17,850/mes = $214,200/año)** y los **Cobros Netos Efectivos Vigentes ($14,765/mes = $177,180/año)**. Un vendedor puede comercializar el edificio sobre $214,200 teóricos, pero el banco dimensiona la deuda del primer día sobre $177,180 reales.',
        },
        {
          title: '3. Conciliación entre Ocupación Física y Ocupación Económica',
          content:
            'Muchos compradores confunden la **ocupación física** (unidades ocupadas entre unidades totales) con la **ocupación económica** (renta neta efectivamente cobrada entre el Ingreso Bruto Potencial). En el ejemplo anterior, 10 de 12 apartamentos están ocupados (`83.3%` física), pero el cobro económico neto equivale a `$14,765 ÷ $17,850 = 82.7%` debido a la concesión de `$100/mes` en la unidad 105 y al descuento contractual de la unidad 103.\n\nSi la unidad 111 (con aviso) desocupa a fin de mes antes de arrendar la unidad 109, la ocupación física cae temporalmente al `75.0%`. Para no sobrevalorar ingresos, desglose siempre cuatro deducciones entre el potencial bruto y el Ingreso Bruto Efectivo (EGI): 1) *loss-to-lease* en contratos antiguos; 2) vacancia física y unidades en obra; 3) concesiones amortizadas; y 4) incobrables verificados contra depósitos bancarios.',
        },
        {
          title: '4. Cinco Señales de Alerta y Cruce con Expedientes de Arrendamiento',
          content:
            'Antes de dar por válido cualquier Rent Roll, audite cinco focos rojos frente a los contratos firmados y los extractos bancarios de los últimos 12 meses:\n\n1. **Concesiones Iniciales Ocultas:** Un mes gratis en un contrato de 12 meses reduce la renta mensual efectiva en **8.33%** aunque la columna nominal muestre tarifa plena.\n2. **Exceso de Contratos Mes a Mes (MTM):** Superar el 15%–20% en régimen MTM suele reflejar falta de gestión o inquilinos esperando marcharse; no asuma renovaciones al 100% sin costos de rotación.\n3. **Vencimientos Concentrados en un Trimestre:** Cuando el 25%–40% de los contratos expira en el mismo trimestre, las salidas simultáneas comprimen el DSCR por debajo del mínimo bancario.\n4. **Unidades Modelo o de Cortesía Mal Contabilizadas:** Confirme que oficinas de gestión o apartamentos de personal no inflen la renta potencial sin su contrapartida de descuento.\n5. **Contradicción entre Estado y Morosidad:** Si el cuadro marca una unidad como "Ocupada al corriente" pero el reporte de antigüedad muestra 60+ días de atraso, reclasifíquela como vacancia económica.',
        },
        {
          title: '5. Conectar el Rent Roll Auditado con el NOI y el Deal Analyzer',
          content:
            'Una vez conciliado el Rent Roll con los ingresos bancarios, traslade únicamente la **renta neta efectiva vigente** (más ingresos recurrentes documentados de estacionamiento o RUBS) al estado operativo T-12. A continuación, aplique nuestra [Guía de Plantilla T-12 y Normalización del NOI](https://crecalculators.com/es/guides/t12-operating-statement-noi-normalization/) para ajustar impuestos prediales, seguros y honorarios de administración.\n\nPor último, verifique el flujo resultante en la [Calculadora de NOI](https://crecalculators.com/es/calculators/noi/) y ejecute las pruebas de deuda y estrés en el [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/).',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Cómo verifican los bancos el Rent Roll del vendedor?',
          answer: 'Lo concilian línea por línea contra el estado operativo T-12, extractos bancarios y contratos firmados según el [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        },
        {
          question: '¿Se deben incluir las unidades vacantes a renta de mercado en el NOI actual?',
          answer: 'No. El NOI actual solo incluye rentas vigentes cobradas (o descuenta íntegramente la vacancia sobre el ingreso bruto potencial).',
        },
        {
          question: '¿Cómo se modelan las concesiones de renta?',
          answer: 'Se registran en una columna separada y se descuentan de la renta nominal para reflejar el efectivo neto cobrado.',
        },
        {
          question: '¿Qué es el loss-to-lease?',
          answer: 'Es la diferencia entre la renta de mercado y la renta contractual vigente; representa potencial futuro al renovar, pero no respalda deuda el primer día.',
        },
        {
          question: '¿Por qué es riesgosa la concentración de vencimientos?',
          answer: 'Si un 25%–40% de los contratos vence en el mismo trimestre, las salidas simultáneas presionan el DSCR y la liquidez.',
        },
      ],
      dataSourcesTitle: 'Referencias Primarias',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versión 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — auditoría de Rent Roll y contratos.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — evaluación de ingresos reales.",
        "Todas las cifras de 12 unidades de la plantilla son supuestos hipotéticos.",
      ],
      relatedTitle: 'Herramientas Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
        { title: 'Calculadora de NOI', slug: 'noi' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    t12NoiNormalizationGuide: {
      metaTitle: 'Plantilla T-12 y Normalización del NOI (CSV Gratis)',
      metaDescription: 'Descargue gratis nuestra plantilla T-12 en CSV. Elimine ajustes del vendedor, normalice gastos y construya un puente claro al NOI estabilizado.',
      h1: 'Plantilla de Estado Operativo T-12 y Normalización del NOI',
      subtitle: 'Audite los últimos 12 meses línea por línea, descarte ajustes irreales del vendedor y separe el NOI actual del NOI estabilizado proyectado.',
      sections: [
        {
          title: '1. Por Qué el T-12 Bruto del Vendedor Rara Vez Equivale al NOI Suscribible',
          content:
            'Un estado operativo T-12 (*Trailing 12 Months*) muestra 12 meses consecutivos de ingresos y egresos reales, revelando la estacionalidad que un folleto comercial suele ocultar. Sin embargo, la cifra final sin depurar casi nunca representa el Ingreso Operativo Neto (NOI) sostenible tras el cierre.\n\nCon frecuencia, el propietario actual autogestiona el edificio sin registrar salario administrativo, paga impuestos prediales basados en una tasación antigua, pospone reparaciones antes de vender o reclasifica rotaciones rutinarias como inversiones de capital. Siguiendo las directrices del [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), el comprador y el banco reconstruyen cada partida hasta obtener un **NOI Actual Normalizado**.',
        },
        {
          title: '2. Normalización de Ingresos Línea por Línea y Piso de Vacancia',
          content:
            'Comience por la parte superior del T-12 y cruce cada renglón con el Rent Roll vigente y 12 meses de extractos bancarios:\n\n- **Renta Bruta Potencial (GPR) vs. Loss-to-Lease:** Ancle el GPR a los contratos vigentes firmados, manteniendo cualquier subida proyectada a rentas de mercado en una columna separada de Año 1 Estabilizado.\n- **Piso Normalizado de Vacancia y Morosidad:** Aunque el vendedor registre apenas `1%–2%` de vacancia reciente, la banca institucional exige un mínimo prudencial del **5.0% de vacancia económica** en multifamiliares estabilizados.\n- **Concesiones e Incobrables:** Verifique si el software contable descontó las promociones directamente del ingreso o las registró como gasto, evitando duplicidades u omisiones.\n- **Ingresos Auxiliares y RUBS:** Conserve recuperaciones recurrentes de agua, lavandería y estacionamiento, pero excluya indemnizaciones de seguro o penalizaciones únicas por rescisión.',
        },
        {
          title: '3. Reconstrucción de Gastos Operativos: Fijos No Controlables vs. Controlables',
          content:
            'Una vez fijado el Ingreso Bruto Efectivo (EGI), audite tanto los rubros fiscales y contractuales como el mantenimiento corriente:\n\n- **Reevaluación del Impuesto Predial (Crítico):** En múltiples condados de EE.UU., la compraventa actualiza la base gravable hacia el nuevo precio. Estime el impuesto aplicando la tasa local sobre su **oferta de $2,800,000** en lugar de copiar el recibo histórico del vendedor.\n- **Seguro de Propiedad y Responsabilidad Civil:** Solicite una cotización vinculante para el día del cierre; las pólizas globales de cartera del vendedor no son transferibles.\n- **Honorarios Imputados de Administración:** Si el vendedor declaraba `$0` por autogestión, incorpore una comisión profesional de mercado (**4.0%–6.0% del EGI** en edificios de 20+ unidades, o hasta `8%` en activos menores).\n- **Servicios, Mantenimiento y Preparación de Unidades:** Revise picos trimestrales de agua, facturas estacionales de calefacción y costos anuales de pintura o pisos, validando el gasto por unidad y el ratio OpEx (% sobre EGI).',
        },
        {
          title: '4. Auditoría de Ajustes del Vendedor (*Add-Backs*): Qué Aceptar y Qué Rechazar',
          content:
            'Los intermediarios suelen adjuntar un "T-12 Ajustado" para elevar artificialmente el NOI. Utilice esta matriz para filtrar cada ajuste propuesto:\n\n| Ajuste Propuesto por el Vendedor | ¿Aceptar o Rechazar? | Criterio de Suscripción |\n|---|---|---|\n| **Honorarios legales o contables de la sociedad vendedora** | **Aceptar (Excluir del OpEx)** | Gastos corporativos del vendedor que no se transfieren al inmueble. |\n| **Sustitución integral de techo o tubería matriz** | **Aceptar (Reclasificar a CapEx)** | Reposiciones de capital de largo plazo van debajo del NOI, no en mantenimiento corriente. |\n| **Pintura, alfombra y electrodomésticos por rotación** | **Rechazar (Mantener en OpEx)** | La rotación anual de inquilinos es un gasto operativo recurrente inevitable. |\n| **"Eliminar puesto de mantenimiento de $18,000"** | **Rechazar (Mantener costo de mercado)** | Contratistas externos sustituirán esa mano de obra para atender órdenes de trabajo. |\n| **Deducible único por tormenta extrema** | **Parcial / Estresar prima** | Excluya el evento extraordinario, pero modele la prima de renovación más alta. |',
        },
        {
          title: '5. Puente Práctico: T-12 Vendedor ($253,240) → NOI Normalizado ($227,200)',
          content:
            'La tabla siguiente concilia el **T-12 Reportado del Vendedor**, los **Ajustes del Analista** y el **NOI Normalizado Actual** sobre nuestro modelo hipotético de **24 unidades ($2,800,000)**—y puede descargar el archivo en blanco aquí: [Plantilla T-12 CSV Gratis](/assets/t12-operating-statement-template.csv):\n\n| Partida | Reportado | Ajuste | Normalizado | Razón |\n|---|---|---|---|---|\n| **Renta Bruta Potencial** | $336,000 | $0 | $336,000 | Conciliado con el Rent Roll vigente |\n| **Vacancia y Morosidad** | −$6,720 (2.0%) | −$10,080 | −$16,800 (5.0%) | Piso normalizado del 5.0% del submercado |\n| **Ingreso Bruto Efectivo (EGI)** | **$329,280** | **−$10,080** | **$319,200** | Ingreso recurrente cobrable |\n| Impuestos Prediales | −$32,000 | −$3,000 | −$35,000 | Reevaluación fiscal tras compra a $2,800,000 |\n| Seguros del Inmueble | −$14,500 | −$1,500 | −$16,000 | Cotización independiente vigente al cierre |\n| Reparaciones, Rotación y Servicios | −$29,540 | +$4,500 | −$25,040 | Reclasifica $4,500 de techo CapEx bajo el NOI |\n| Administración Externa (5.0%) | $0 | −$15,960 | −$15,960 | Comisión de mercado del 5.0% (autogestión) |\n| **Total Gastos Operativos** | **−$76,040 (23.1%)** | **−$15,960** | **−$92,000 (28.8%)** | OpEx normalizado = $3,833/unidad |\n| **NOI (Ingreso Operativo Neto)** | **$253,240** | **−$26,040** | **$227,200** | **Oferta y préstamo sobre $227,200** |\n| Reservas de Reemplazo ($250/ud) | $0 | −$6,000 | −$6,000 | Reserva bajo NOI ([Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) |\n\n**Por Qué Difiere el NOI Normalizado del NOI Reportado:** El NOI reportado por el vendedor ($253,240) refleja particularidades históricas—como autogestión sin honorarios, impuestos antiguos o una vacancia excepcional del 2.0%—mientras que el NOI Normalizado ($227,200) mide el flujo sostenible bajo operación profesional de mercado y fiscalidad actualizada.\n\n**Qué Partidas del T-12 Se Excluyen del NOI (Regla Bajo el NOI):** Por definición, el NOI mide el desempeño operativo *libre de deuda* antes de financiamiento e impuestos personales del propietario. Por ello, **el servicio de la deuda (capital e intereses), impuestos sobre la renta, depreciación, inversiones mayores de capital (CapEx) y reservas de reemplazo** quedan debajo del NOI y se excluyen del gasto operativo. Combine este método con nuestra guía [Cómo Estimar el NOI](https://crecalculators.com/es/guides/how-to-estimate-noi/), valide cifras en la [Calculadora de NOI](https://crecalculators.com/es/calculators/noi/) y ejecute el análisis completo en el [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/).',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Qué partidas del T-12 se excluyen del NOI?',
          answer: 'Por regla, el NOI excluye financiamiento, impuestos corporativos y gastos de capital no recurrentes: servicio de la deuda hipotecaria (capital e intereses), impuesto sobre la renta, depreciación, CapEx mayor y reservas de reemplazo quedan por debajo del NOI.',
        },
        {
          question: '¿Por qué puede diferir el NOI normalizado del NOI reportado?',
          answer: 'El NOI reportado suele omitir honorarios de gestión profesional en inmuebles autogestionados, usar impuestos prediales antiguos antes de la reevaluación o mostrar vacancias inusualmente bajas frente al promedio del submercado.',
        },
        {
          question: '¿Las reservas de reemplazo reducen el NOI contable?',
          answer: 'No en contabilidad pura, pero prestamistas institucionales como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) las deducen al calcular el DSCR.',
        },
        {
          question: '¿Cuál es la diferencia entre NOI actual y NOI estabilizado?',
          answer: 'El NOI actual refleja contratos vigentes y gastos normalizados hoy; el NOI estabilizado proyecta mejoras futuras con supuestos explícitos.',
        },
        {
          question: '¿Por qué es mejor un T-12 completo que un trimestre anualizado?',
          answer: 'Un T-12 captura estacionalidad climática, primas de seguro anuales y pagos semestrales de impuestos.',
        },
        {
          question: '¿Por qué el comprador debe recalcular el impuesto predial en lugar de copiar el T-12 del vendedor?',
          answer: 'En muchas jurisdicciones de EE. UU., la compraventa activa una reevaluación fiscal sobre el nuevo precio de compra; usar el impuesto histórico del vendedor inflaría el NOI.',
        },
        {
          question: '¿Se debe normalizar un honorario de administración si el dueño actual autogestiona el inmueble?',
          answer: 'Sí. Los bancos suelen exigir un cargo de administración profesional del 4%–6% del EGI aunque el propietario no se pague un salario aparte.',
        },
      ],
      dataSourcesTitle: 'Referencias Primarias',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versión 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — normalización de estados T-12.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — reservas de reemplazo y depósitos.",
        "Las cifras de 24 unidades son supuestos hipotéticos de modelado.",
      ],
      relatedTitle: 'Herramientas Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de NOI', slug: 'noi' },
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
      ],
    },
    capRateVsCashOnCashGuide: {
      metaTitle: 'Cap Rate vs. Retorno Cash-on-Cash: Guía Comparativa',
      metaDescription: 'Compare Cap Rate frente a Retorno sobre Efectivo (Cash-on-Cash) en una operación hipotética de $2.8M con compra al contado y deuda.',
      h1: 'Cap Rate vs. Retorno Cash-on-Cash: ¿Cuál Usar en Cada Paso?',
      subtitle: 'Compruebe cómo el costo de la deuda separa el rendimiento del inmueble (Cap Rate) del rendimiento de su capital propio (Cash-on-Cash).',
      sections: [
        {
          title: '1. Fórmulas y Denominadores: Rendimiento del Activo vs. Rendimiento del Capital',
          content:
            'Aunque suelen citarse juntos al analizar una propiedad comercial, el **Cap Rate** y el **Retorno Cash-on-Cash** responden preguntas financieras distintas:\n\n- **Tasa de Capitalización (`Cap Rate = NOI Anual ÷ Precio de Compra`):** Mide el rendimiento **sin deuda del propio inmueble**, ignorando hipoteca, tasas de interés y gastos de cierre. Resulta idóneo para comparar precios de oferta entre propiedades similares.\n- **Retorno Cash-on-Cash (`CoC = Flujo de Caja Antes de Impuestos ÷ Efectivo Total Invertido`):** Mide el rendimiento en efectivo del primer año sobre **el cheque real de capital propio** (`Pago Inicial + Gastos de Cierre + Reservas`) tras pagar capital e intereses de la deuda.\n\nDos inversores que compren el mismo edificio por `$2,800,000` obtienen idéntico Cap Rate de entrada, pero su Cash-on-Cash puede diferir en más de 400 puntos básicos según el LTV, la tasa y el plazo de amortización.',
        },
        {
          title: '2. Una Misma Operación de $2.8M Bajo Cinco Estructuras de Financiamiento',
          content:
            'Apliquemos cinco estructuras sobre nuestro caso hipotético de **24 unidades** (`$2,800,000` precio, `$227,200` NOI normalizado, **Cap Rate de entrada = 8.11%**, `2.0%` de cierre y reservas = `$56,000`):\n\n| Estructura Financiera | Préstamo y Condiciones | Constante Anual | Servicio de Deuda | Flujo Neto Anual | Efectivo Invertido | Cap Rate | Cash-on-Cash |\n|---|---|---|---|---|---|---|---|\n| **A. Al Contado (0% LTV)** | $0 deuda | — | $0 | $227,200 | $2,856,000 ($2.80M+$56k) | **8.11%** | **7.96%** (8.11% sin cierre) |\n| **B. 75% LTV IO (6.50% < Cap Rate)** | $2,100,000 @ 6.50% IO | 6.50% | $136,500 | $90,700 | $756,000 ($700k+$56k) | **8.11%** | **12.00%** (+389 pbs positivos) |\n| **C. 75% LTV IO Inverso (9.00% > Cap Rate)** | $2,100,000 @ 9.00% IO | 9.00% | $189,000 | $38,200 | $756,000 ($700k+$56k) | **8.11%** | **5.05%** (Inferior al 8.11% Cap Rate) |\n| **D. 75% LTV Amortizable (6.50% / 25a)** | $2,100,000 @ 6.50% / 25a | 8.10% | $170,152 | $57,048 | $756,000 ($700k+$56k) | **8.11%** | **7.55%** (8.15% sin cierre) |\n| **E. 75% LTV Estrés de Tasa (8.50%)** | $2,100,000 @ 8.50% / 25a | 9.66% | $202,917 | $24,283 | $756,000 ($700k+$56k) | **8.11%** | **3.21%** (Apalancamiento negativo) |\n\nCompare el **Escenario B con el C**: cuando la deuda solo interés al 75% LTV cuesta **6.50%** (por debajo del 8.11% Cap Rate), el Cash-on-Cash sube al **12.00%** (`$227,200 − $136,500 = $90,700 ÷ $756,000`). En el caso inverso (**Escenario C**), cuando sube al **9.00%** (`$189,000` de servicio y `$38,200` de flujo), cae al **5.05%**, por debajo del 8.11% Cap Rate. **El apalancamiento eleva el Cash-on-Cash por encima del Cap Rate únicamente cuando el costo de la deuda (tasa IO o constante anual amortizable) es inferior al Cap Rate (apalancamiento positivo); de lo contrario, lo arrastra por debajo.**',
        },
        {
          title: '3. La Regla de la Constante Hipotecaria: Cuándo Ayuda o Perjudica la Deuda',
          content:
            'Muchos compradores comparan el **Cap Rate (`8.11%`)** directamente contra la **tasa nominal (`6.50%`)** asumiendo apalancamiento positivo automático. Sin embargo, el efecto sobre el flujo de caja del Año 1 depende de la **Constante Anual del Préstamo (`Servicio Anual ÷ Monto del Préstamo`)**, que incluye capital más intereses:\n\n- **Apalancamiento Positivo:** Ocurre cuando `Cap Rate > Constante del Préstamo` (Escenario B: `8.11% > 6.50%`, elevando el CoC al `12.00%`).\n- **Apalancamiento Neutral:** Ocurre cuando `Cap Rate ≈ Constante del Préstamo` (Escenario C: `8.11% ≈ 8.10%`; al sumar `$56,000` de cierre al denominador, el CoC baja a `7.55%`, aunque la amortización sigue creando patrimonio).\n- **Apalancamiento Negativo:** Ocurre cuando `Cap Rate < Constante del Préstamo` (Escenario D: `8.11% < 9.66%`), un riesgo frecuente cuando suben los rendimientos de referencia en [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/).',
        },
        {
          title: '4. Lo Que Ninguno de los Dos Indicadores Mide por Sí Solo',
          content:
            'Tanto el Cap Rate como el Cash-on-Cash del Año 1 son **fotografías estáticas iniciales**. Ninguno captura:\n\n1. **CapEx Bajo el NOI:** Cambios de techo, calderas o adecuaciones de locales consumen caja real fuera del NOI contable.\n2. **Acumulación de Patrimonio por Amortización:** En el Escenario C, `$33,652` del servicio anual reducen deuda (`4.45%` sobre `$756,000` invertidos) y mejoran su retorno total aunque no aparezcan en el CoC.\n3. **Crecimiento Multianual de Rentas y Cap Rate de Salida:** Para valorar plusvalías, refinanciamientos y venta a 5 años, combine estas métricas con nuestra guía [Cash-on-Cash vs. IRR](https://crecalculators.com/es/guides/cash-on-cash-vs-irr/).',
        },
        {
          title: '5. Guía Práctica de Selección: Qué Responde Cada Métrica',
          content:
            'Cada métrica responde una pregunta distinta: el **Cap Rate** mide el rendimiento sin deuda del inmueble para comparar propiedades entre sí, mientras que el **Retorno Cash-on-Cash** mide el rendimiento en efectivo del primer año sobre su capital propio para comparar estructuras de financiamiento. Empiece en nuestra [Calculadora de Cap Rate](https://crecalculators.com/es/calculators/cap-rate/), pase a la [Calculadora Cash-on-Cash](https://crecalculators.com/es/calculators/cash-on-cash/) al recibir ofertas bancarias, evalúe el retorno multianual en la [Calculadora de TIR (IRR)](https://crecalculators.com/es/calculators/irr/) y complete la evaluación en nuestra [Guía Multifamiliar](https://crecalculators.com/es/guides/how-to-underwrite-a-multifamily-deal/) y el [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/), conforme al [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Puede un inmueble tener buen Cap Rate y bajo retorno Cash-on-Cash?',
          answer: 'Sí. Si la tasa de interés o la cuota anual superan el Cap Rate (apalancamiento negativo), el servicio de deuda absorbe el flujo de caja.',
        },
        {
          question: '¿Por qué el Cash-on-Cash es 7.55% frente al 8.11% del Cap Rate al 6.50%?',
          answer: 'La constante anual del préstamo al 6.50% a 25 años es 8.10% (incluye amortización de capital) y el denominador suma $56,000 de gastos de cierre.',
        },
        {
          question: '¿El Cap Rate incluye hipoteca o gastos de cierre?',
          answer: 'No. El Cap Rate estándar divide el NOI entre el precio de compra; el Cash-on-Cash sí incluye la deuda y los gastos de cierre.',
        },
        {
          question: '¿Cómo influyen los bonos del Tesoro en esta diferencia?',
          answer: 'Los tipos hipotecarios cotizan como diferencial sobre [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/); al subir los bonos del Tesoro, se reduce el margen de apalancamiento positivo.',
        },
        {
          question: '¿Miden estas métricas la plusvalía a largo plazo?',
          answer: 'No, ambas son fotografías del primer año. Para horizontes multianuales utilice la TIR (IRR).',
        },
      ],
      dataSourcesTitle: 'Referencias Primarias',
      dataSources: [
        "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — referencia del Tesoro de EE.UU. a 10 años.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versión 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — principios de apalancamiento.",
        "Las cifras de la operación de 24 unidades son supuestos hipotéticos.",
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Calculadora Cash-on-Cash', slug: 'cash-on-cash' },
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
      ],
    },
    multifamilyUnderwritingGuide: {
      metaTitle: 'Cómo Evaluar un Edificio Multifamiliar Paso a Paso',
      metaDescription: 'Guía integral de 24 unidades: desde Rent Roll y T-12 hasta Cap Rate, DSCR, Debt Yield, retorno sobre efectivo y prueba de estrés.',
      h1: 'Cómo Evaluar una Inversión Multifamiliar de Principio a Fin',
      subtitle: 'Recorrido completo sobre una propiedad hipotética de 24 apartamentos conectando cada plantilla, ratio crediticio y prueba de estrés.',
      sections: [
        {
          title: 'Etapa 1: Selección Inicial, Submercado y Modelo Base de 24 Unidades',
          content:
            'La suscripción multifamiliar institucional sigue una secuencia ascendente estricta: verificar contratos y gastos históricos primero, fijar el precio sin deuda segundo, dimensionar el préstamo bajo múltiples límites bancarios tercero y estresar el flujo del capital propio al final. Evaluar un edificio por el retorno proyectado al Año 3 sin auditar el primer día es la vía más rápida para pagar de más.\n\nEsta guía pilar recorre un caso hipotético completo de **24 apartamentos suburbanos Clase B** (cifras educativas):\n\n- **Precio de Oferta / Adquisición:** `$2,800,000` (`$116,667` por unidad)\n- **Renta Contractual Promedio:** 24 unidades a `$1,166.67/mes` (`$336,000` de Ingreso Bruto Potencial anual)\n- **Deuda Sénior Objetivo:** `75.0%` LTV (`$2,100,000`) al `6.50%` fijo y `25 años` de amortización\n- **Gastos de Cierre y Reservas Iniciales:** `2.0%` del precio (`$56,000`), totalizando `$756,000` de capital propio invertido\n\nAntes de abrir la hoja de cálculo, valide antigüedad física, medición individual de agua/luz y comparables reales de renta en un radio de 1 a 3 millas.',
        },
        {
          title: 'Etapa 2: Auditoría del Rent Roll y Ocupación Económica',
          content:
            'Todo modelo sólido comienza verificando contrato por contrato en lugar de confiar en el resumen del vendedor. Aplique nuestra [Plantilla de Rent Roll Comercial](https://crecalculators.com/es/guides/rent-roll-template/) para conciliar rentas vigentes, vencimientos, concesiones y morosidad contra extractos bancarios:\n\n| Partida del Rent Roll | Base / Unidad | Mensual | Anual | Nota de Suscripción |\n|---|---|---|---|---|\n| **Apartamentos 1H/1B (12 ud.)** | $1,050/mes prom. | $12,600 | $151,200 | Contratos vigentes verificados |\n| **Apartamentos 2H/1B (12 ud.)** | $1,225/mes prom. | $14,700 | $176,400 | Contratos vigentes verificados |\n| **Lavandería y RUBS** | $350/ud/año | $700 | $8,400 | Cobros recurrentes documentados |\n| **Ingreso Bruto Potencial (GPI)** | **24 Unidades** | **$28,000** | **$336,000** | $1,166.67/ud/mes promedio |\n| **Vacancia y Morosidad (5.0%)** | Piso normalizado | −$1,400 | −$16,800 | Aplicado incluso con 98% reciente |\n| **Ingreso Bruto Efectivo (EGI)** | **95.0% Ocup. Económica** | **$26,600** | **$319,200** | Base bancaria de ingresos |\n\nMantenga cualquier potencial de subida a rentas de mercado fuera del EGI del primer día.',
        },
        {
          title: 'Etapa 3: Normalización del T-12 y Puente Hacia el NOI Real',
          content:
            'A continuación, audite el estado operativo T-12 con nuestra [Guía de Normalización T-12](https://crecalculators.com/es/guides/t12-operating-statement-noi-normalization/) y la [Calculadora de NOI](https://crecalculators.com/es/calculators/noi/), corrigiendo comisiones omitidas e impuestos prediales desactualizados:\n\n| Partida de Suscripción | T-12 Vendedor | Ajuste Analista | Modelo Normalizado Actual | Base por Unidad / % |\n|---|---|---|---|---|\n| **Ingreso Bruto Potencial (GPI)** | $336,000 | $0 | **$336,000** | $14,000/ud/año |\n| **Vacancia y Morosidad** | −$6,720 (2.0%) | −$10,080 | **−$16,800 (5.0%)** | Piso obligatorio 5.0% |\n| **Ingreso Bruto Efectivo (EGI)** | **$329,280** | **−$10,080** | **$319,200** | $13,300/ud/año |\n| Impuestos Prediales Reevaluados | −$32,000 | −$3,000 | −$35,000 | Reevaluación tras compra |\n| Seguros de Propiedad y RC | −$14,500 | −$1,500 | −$16,000 | Cotización vigente al cierre |\n| Reparaciones, Rotación y Servicios | −$29,540 | +$4,500 (techo CapEx) | −$25,040 | $20k R&M + $5,040 servicios |\n| Administración Externa (5.0%) | $0 (Autogestión) | −$15,960 | −$15,960 | 5.0% del EGI |\n| **Total Gastos Operativos** | **−$76,040** | **−$15,960** | **−$92,000** | **Ratio OpEx 28.8% ($3,833/ud)** |\n| **NOI Actual Verificado** | **$253,240** | **−$26,040** | **$227,200** | **Base de valoración y deuda** |\n\nDepurar `$26,040` de inflación contable evita sobrepagar más de `$320,000` a un Cap Rate del 8%. Además, programas como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) deducen `$250–$350/unidad` en reservas de reemplazo (`$6,000/año`) bajo el NOI al calcular el DSCR.',
        },
        {
          title: 'Etapa 4: Valoración por Cap Rate, Precio ±10% y Sensibilidad de ±75 pbs',
          content:
            'Con el NOI verificado en **$227,200**, divida entre `$2,800,000` para obtener el **Cap Rate de entrada = 8.11%**. Compare ese rendimiento en la [Calculadora de Cap Rate Multifamiliar](https://crecalculators.com/es/calculators/multifamily-cap-rate/) y en la [Guía de Cap Rates por Ciudad](https://crecalculators.com/es/guides/cap-rate-benchmarks-by-city/).\n\nPruebe variaciones de **precio ±10%** y **±75 pbs** en nuestra [Calculadora de Cap Rate](https://crecalculators.com/es/calculators/cap-rate/):\n\n| Escenario de Precio | Precio de Compra | Precio / Unidad | Cap Rate Implícito ($227,200 NOI) |\n|---|---|---|---|\n| **Precio −10%** | $2,520,000 | $105,000 | **9.02%** (`$227,200 ÷ $2,520,000`) |\n| **Precio Base Aplicado** | $2,800,000 | $116,667 | **8.11%** (`$227,200 ÷ $2,800,000`) |\n| **Precio +10%** | $3,080,000 | $128,333 | **7.38%** (`$227,200 ÷ $3,080,000`) |\n\nCon desplazamientos de ±75 pbs en el Cap Rate, el valor implícito oscila entre `$3,086,957` (`7.36%`) y `$2,564,334` (`8.86%`). En horizontes de 5 años, proyecte su Cap Rate de salida al menos **25–50 pbs por encima** del de entrada.',
        },
        {
          title: 'Etapa 5: Dimensionar Deuda Sénior Según LTV, DSCR y Debt Yield',
          content:
            'Siguiendo los estándares de [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) (`1.25x` DCR mínimo, `75%–80%` LTV máximo) y el [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), el préstamo máximo equivale al **menor** de tres límites simultáneos al **6.50% / 25 años**:\n\n1. **Límite LTV (75.0%):** `$2,800,000 × 75% = $2,100,000` (cuota mensual **$14,179** / servicio anual **$170,152**, constante `8.10%`). Valide el cuadro en la [Calculadora Hipotecaria Multifamiliar](https://crecalculators.com/es/calculators/apartment-building-mortgage/).\n2. **Límite DSCR (1.25x):** `$227,200 ÷ $170,152 = 1.34x` en la [Calculadora de DSCR](https://crecalculators.com/es/calculators/dscr/), superando el piso de `1.25x`.\n3. **Límite Debt Yield (p. ej. 10.00% CMBS):** `$227,200 ÷ $2,100,000 = 10.82%` en la [Calculadora de Debt Yield](https://crecalculators.com/es/calculators/debt-yield/) (el tope al `10.0%` sería `$2,272,000`).\n\nAquí restringe primero el **75% LTV ($2,100,000)**; sin embargo, si las tasas subieran al `7.75%`, el DSCR `1.25x` recortaría el préstamo máximo a **`$2,032,400` (`72.6%` LTV)**.',
        },
        {
          title: 'Etapa 6: Cash-on-Cash, Ratio de Equilibrio, TIR/YoC y Estrés Combinado',
          content:
            'Confirmada la deuda de `$2,100,000`, verifique la rentabilidad del capital propio y el margen ante crisis:\n\n- **Efectivo Total Invertido:** `$700,000` (25% inicial) + `$56,000` (`2.0%` cierre y reservas) = **$756,000**.\n- **Flujo Neto y Cash-on-Cash:** `$227,200 − $170,152 = $57,048` → **7.55% Cash-on-Cash** (ver [Cap Rate vs. Cash-on-Cash](https://crecalculators.com/es/guides/cap-rate-vs-cash-on-cash-return/) y [Calculadora Cash-on-Cash](https://crecalculators.com/es/calculators/cash-on-cash/)). Para evaluar el retorno a 5 años con venta final, utilice la [Calculadora de TIR (IRR)](https://crecalculators.com/es/calculators/irr/); si planea renovaciones de valor agregado, compare el NOI estabilizado frente al costo total en la [Calculadora de Yield on Cost](https://crecalculators.com/es/calculators/yield-on-cost/).\n- **Ratio de Equilibrio (BER):** `($92,000 + $170,152) ÷ $319,200 = 82.13%` (**78.0% de ocupación de equilibrio**) en la [Calculadora de Ratio de Equilibrio](https://crecalculators.com/es/calculators/break-even-ratio/).\n- **Prueba de Estrés NOI −10% + Tasa +1.00pp:** Si el NOI cae un 10% a **$204,480** (`$227,200 × 0.90`) y la tasa sube +1.00pp al **7.50%** (servicio **$186,226**), el DSCR se comprime a **1.10x** (`$204,480 ÷ $186,226`) y el flujo neto baja a **$18,254** (`2.41%` CoC). (Con el estrés de +5 pts de vacancia del [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/), NOI `$210,400` arroja `1.13x` DSCR y `$24,174` de flujo.)',
        },
        {
          title: 'Etapa 7: Debida Diligencia Física/Legal y Reglas de Renegociación',
          content:
            'Durante el periodo de inspección, utilice nuestra [Lista de Verificación de Suscripción CRE](https://crecalculators.com/es/guides/commercial-real-estate-underwriting-checklist/) para auditar el 100% de los contratos físicos, inspeccionar techos y drenajes, validar zonificación municipal y cerrar pólizas definitivas antes de liberar contingencias.\n\nSi la inspección descubre `$85,000` en reparaciones diferidas de cubierta o caldera, o un ajuste fiscal de `$6,000/año` (`$74,000` de impacto al `8.11%` Cap Rate), aplique una **renegociación dólar por dólar sobre el precio o crédito al cierre** en lugar de inflar supuestos futuros.',
        },
        {
          title: 'Etapa 8: Cuadro de Mando Final Go / No-Go de las 24 Unidades',
          content:
            'Antes de presentar la operación ante socios o comité bancario, resuma cada métrica verificada frente a sus umbrales de inversión:\n\n| Indicador | Resultado Verificado (24 Ud.) | Umbral Ilustrativo de Filtro | Estado de Revisión |\n|---|---|---|---|\n| **NOI Actual Normalizado** | $227,200 ($9,467/ud) | Conciliado con T-12 y bancos | **Aprobado** (depurados $26,040) |\n| **Cap Rate de Entrada** | 8.11% (precio $2,800,000) | Diferencial positivo sobre 6.50% | **Aprobado** (+161 pbs de margen) |\n| **Relación LTV** | 75.0% (préstamo $2,100,000) | ≤ 75%–80% límite sénior | **Aprobado** (límite restrictivo) |\n| **DSCR Amortizable (25a)** | 1.34x ($170,152 servicio) | ≥ 1.25x piso bancario | **Aprobado** (+0.09x de colchón) |\n| **Debt Yield** | 10.82% | ≥ 9.5%–10.0% piso habitual | **Aprobado** (+82 pbs sobre 10%) |\n| **Cash-on-Cash Año 1** | 7.55% ($57,048 flujo) | Rendimiento positivo con cierre | **Aprobado** (incluye $56k cierre) |\n| **Ratio de Equilibrio (BER)** | 82.13% (78.0% ocupación) | ≤ 85.0% filtro conservador | **Aprobado** (22% margen vacancia) |\n| **DSCR Estrés Combinado** | 1.10x (NOI −10%, +1pp tasa) / 1.13x (10% vac.) | ≥ 1.00x piso de solvencia | **Vigilar** (fijar tasa y reservas) |\n\nDado que el caso base supera todos los filtros iniciales pero se comprime a **1.13x DSCR** bajo estrés dual de tasa y vacancia, un comprador disciplinado fija tasa a largo plazo con reservas adecuadas o ajusta ligeramente el precio ofertado.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Qué restricción limita primero el préstamo multifamiliar: LTV, DSCR o Debt Yield?',
          answer: 'Con tasas elevadas o Cap Rates comprimidos, el DSCR (1.25x en [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) o el Debt Yield suelen limitar antes que el LTV.',
        },
        {
          question: '¿Se incluye crecimiento futuro de rentas en el NOI del primer día?',
          answer: 'No. Dimensione oferta y deuda inicial sobre el NOI T-12 verificado.',
        },
        {
          question: '¿Por qué deducen reservas de reemplazo los bancos?',
          answer: 'Para cubrir renovaciones periódicas de techos, climatización y pavimentos al evaluar el DSCR sostenible.',
        },
        {
          question: '¿Qué Break-Even Ratio se considera prudente?',
          answer: 'Muchos analistas emplean un umbral ilustrativo ≤ 85% para mantener margen ante vacancia imprevista.',
        },
        {
          question: '¿Cuánto reservar para gastos de cierre y capital de trabajo?',
          answer: 'Nuestro modelo usa 2.0% ($56,000) como referencia educativa; verifique impuestos locales y depósitos bancarios.',
        },
      ],
      dataSourcesTitle: 'Referencias Primarias',
      dataSources: [
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x DCR mínimo y 75%–80% LTV.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versión 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — auditoría T-12 y pruebas de estrés.",
        "Todos los importes de la operación de 24 unidades son supuestos hipotéticos.",
      ],
      relatedTitle: 'Herramientas Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
        { title: 'Calculadora de Debt Yield', slug: 'debt-yield' },
        { title: 'Calculadora Hipotecaria Multifamiliar', slug: 'apartment-building-mortgage' },
      ],
    },
  },
  pt: {
    hubItems: [
      {
        slug: 'rent-roll-template',
        title: 'Modelo de Rent Roll Comercial e Guia de Auditoria',
        description: 'Download gratuito em CSV com exemplo de 12 unidades, definição de campos e sinais de alerta.',
        badge: 'Modelo Grátis',
        readTime: '9 min de leitura',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'Modelo de T-12 e Normalização do NOI (com Ponte Estabilizada)',
        description: 'Download gratuito em CSV para auditar despesas, remover ajustes do vendedor e projetar NOI estabilizado.',
        badge: 'Modelo Grátis',
        readTime: '10 min de leitura',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Retorno Cash-on-Cash: Quando Usar Cada Um',
        description: 'Compare um mesmo negócio de $2,8M à vista, com alavancagem positiva e sob estresse de juros.',
        badge: 'Métricas-Chave',
        readTime: '9 min de leitura',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'Como Analisar um Imóvel Multifamiliar de Ponta a Ponta',
        description: 'Estudo completo de 24 unidades: Rent Roll, T-12, Cap Rate, DSCR, Debt Yield e teste de estresse.',
        badge: 'Guia Pilar',
        readTime: '14 min de leitura',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Modelo de Rent Roll Comercial e Guia de Auditoria (CSV)',
      metaDescription: 'Baixe grátis nosso modelo CSV de Rent Roll comercial sem cadastro, com exemplo de 12 unidades, loss-to-lease e alertas.',
      h1: 'Modelo de Rent Roll Comercial e Como Auditá-lo',
      subtitle: 'Baixe grátis nosso modelo CSV sem cadastro e aprenda a identificar contratos mês a mês, concessões, loss-to-lease e concentração de vencimentos.',
      sections: [
        {
          title: '1. Colunas Essenciais em um Rent Roll Institucional',
          content:
            'Um Rent Roll estruturado conecta cada unidade residencial ou sala comercial ao seu fluxo contratual verificável. Alinhado aos critérios do [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), todo mapa pronto para comitê de crédito deve registrar nove campos principais sem mesclar células nem esconder descontos em observações:\n\n- **Unidade / Sala e Tipologia / Área:** Vincula o inventário físico ao aluguel por unidade ou por pé quadrado para comparar ativos equivalentes.\n- **Status de Ocupação:** Separa contratos anuais vigentes, locatários mês a mês (MTM), unidades com aviso de desocupação, vagas prontas para locação e unidades inoperantes que exigem CapEx.\n- **Datas de Início, Entrada e Término:** Evidencia sazonalidade comercial e concentrações trimestrais de renovação.\n- **Aluguel Contratual vs. Aluguel de Mercado:** Distingue o recebimento exigível hoje da estimativa de mercado, mensurando o potencial real de *loss-to-lease*.\n- **Concessões Recorrentes e Reembolsos (RUBS):** Isola meses gratuitos, descontos iniciais, taxas de garagem e rateio de água ou lixo.\n- **Depósito Caução e Inadimplência Acumulada:** Aponta saldos em aberto ou cauções ausentes que antecedem saídas antecipadas.',
        },
        {
          title: '2. Exemplo Hipotético Completo de 12 Unidades e Tabela de Auditoria',
          content:
            'Abaixo está a tabela completa de 12 unidades compatível com nosso modelo CSV gratuito (todos os números são premissas hipotéticas com fins educativos):\n\n| Unidade | Tipo | Status | Vencimento | Aluguel Contrato | Concessão | Aluguel Líquido | Aluguel Mercado | Verificação do Analista |\n|---|---|---|---|---|---|---|---|---|\n| 101 | 1Q/1B | Ocupada | 2026-12-31 | $1,250 | $0 | $1,250 | $1,300 | Contrato anual padrão |\n| 102 | 1Q/1B | Ocupada | 2027-02-28 | $1,275 | $0 | $1,275 | $1,300 | Renovação saudável |\n| 103 | 1Q/1B | Mês a mês (MTM) | MTM | $1,150 | $0 | $1,150 | $1,300 | **Alerta MTM:** maior risco de saída |\n| 104 | 1Q/1B | Vaga - Reforma | — | $0 | $0 | $0 | $1,300 | **Inoperante:** orçar CapEx antes |\n| 105 | 2Q/1B | Ocupada | 2027-04-30 | $1,525 | −$100 | $1,425 | $1,550 | **Concessão recorrente:** usar $1,425 líquidos |\n| 106 | 2Q/1B | Ocupada | 2027-05-31 | $1,550 | $0 | $1,550 | $1,550 | Em linha com o mercado |\n| 107 | 2Q/1B | Ocupada | 2027-06-30 | $1,540 | $0 | $1,540 | $1,550 | **Grupo Q2:** vence junto com 108 |\n| 108 | 2Q/1B | Ocupada | 2027-06-30 | $1,550 | $0 | $1,550 | $1,550 | **Grupo Q2:** concentração de saídas |\n| 109 | 2Q/2B | Vaga - Pronta | — | $0 | $0 | $0 | $1,650 | Pronta para comercializar |\n| 110 | 2Q/2B | Ocupada | 2027-08-31 | $1,650 | $0 | $1,650 | $1,650 | Contrato anual padrão |\n| 111 | 2Q/2B | Com aviso | 2026-11-30 | $1,675 | $0 | $1,675 | $1,725 | **Saída próxima:** tratar como vaga |\n| 112 | 2Q/2B | Ocupada | 2027-09-30 | $1,700 | $0 | $1,700 | $1,725 | Contrato anual padrão |\n| **Total** | **12 Unid.** | **10 Ocup. / 2 Vag.** | — | **$14,865** | **−$100** | **$14,765** | **$17,850** | **Ocupação física: 83,3%** |\n\nAo anualizar esse mapa, note a diferença entre a **Receita Bruta Potencial de Mercado ($17,850/mês = $214,200/ano)** e os **Recebimentos Líquidos Efetivos Vigentes ($14,765/mês = $177,180/ano)**. O vendedor pode anunciar o imóvel sobre $214,200 teóricos, porém o banco dimensiona o crédito no primeiro dia sobre $177,180 reais.',
        },
        {
          title: '3. Conciliação entre Ocupação Física e Ocupação Econômica',
          content:
            'Muitos compradores confundem **ocupação física** (unidades ocupadas divididas pelo total de unidades) com **ocupação econômica** (aluguel líquido efetivamente recebido dividido pela Receita Bruta Potencial). No quadro acima, 10 de 12 apartamentos estão ocupados (`83,3%` física), mas a arrecadação econômica equivale a `$14,765 ÷ $17,850 = 82,7%` por causa da concessão de `$100/mês` na unidade 105 e do desconto contratual na unidade 103.\n\nSe a unidade 111 (com aviso) desocupar no fim do mês antes da locação da unidade 109, a ocupação física recua temporariamente para `75,0%`. Para não superestimar receitas, separe quatro deduções entre o potencial bruto e a Receita Bruta Efetiva (EGI): 1) *loss-to-lease* em contratos defasados; 2) vacância física e unidades em obra; 3) concessões amortizadas; e 4) inadimplência conferida com depósitos bancários.',
        },
        {
          title: '4. Cinco Sinais de Alerta e Cruzamento com Pastas de Contratos',
          content:
            'Antes de confiar em qualquer Rent Roll, confira cinco pontos críticos diante dos contratos assinados e extratos bancários dos últimos 12 meses:\n\n1. **Concessões Iniciais Ocultas:** Um mês grátis em contrato de 12 meses reduz o aluguel mensal efetivo em **8,33%**, mesmo que a coluna nominal exiba tarifa cheia.\n2. **Excesso de Contratos Mês a Mês (MTM):** Ultrapassar 15%–20% em regime MTM costuma indicar gestão passiva ou inquilinos prestes a sair; não presuma renovação de 100% sem custos de giro.\n3. **Vencimentos Concentrados no Mesmo Trimestre:** Quando 25%–40% dos contratos vencem juntos, saídas simultâneas derrubam o DSCR abaixo do piso bancário.\n4. **Unidades Modelo ou de Cortesia Mal Lançadas:** Confirme se escritórios de administração ou apartamentos de zeladoria não inflam o potencial sem contrapartida de desconto.\n5. **Divergência entre Status e Atraso:** Se a planilha indicar "Ocupada em dia", mas o relatório de cobrança apontar 60+ dias de atraso, reclassifique como vacância econômica.',
        },
        {
          title: '5. Conectar o Rent Roll Auditado ao NOI e ao Deal Analyzer',
          content:
            'Após conciliar o Rent Roll com os depósitos bancários, leve apenas o **aluguel líquido efetivo vigente** (mais receitas recorrentes documentadas de garagem ou RUBS) ao demonstrativo T-12. Em seguida, aplique nosso [Guia de Modelo T-12 e Normalização do NOI](https://crecalculators.com/pt/guides/t12-operating-statement-noi-normalization/) para ajustar impostos prediais, seguros e taxa de administração.\n\nPor fim, confira o fluxo apurado na [Calculadora de NOI](https://crecalculators.com/pt/calculators/noi/) e execute as simulações de dívida e estresse no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/).',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        {
          question: 'Como os credores validam o Rent Roll do vendedor?',
          answer: 'Eles conciliam linha por linha com o demonstrativo T-12, extratos bancários e contratos assinados conforme o [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        },
        {
          question: 'Unidades vagas entram a aluguel de mercado no NOI atual?',
          answer: 'Não. O NOI atual considera apenas unidades ocupadas pagantes (ou deduz integralmente a vacância da receita bruta potencial).',
        },
        {
          question: 'Como tratar concessões de aluguel no Rent Roll?',
          answer: 'Registre em coluna separada e deduza do aluguel nominal para que a Receita Bruta Efetiva reflita o caixa real.',
        },
        {
          question: 'O que é loss-to-lease?',
          answer: 'É a diferença entre o aluguel de mercado e o aluguel contratual vigente, indicando potencial futuro apenas na renovação.',
        },
        {
          question: 'Por que a concentração de vencimentos gera risco?',
          answer: 'Se 25%–40% dos contratos vencerem no mesmo trimestre, saídas simultâneas comprimem o DSCR e as reservas de caixa.',
        },
      ],
      dataSourcesTitle: 'Referências Primárias',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versão 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — auditoria de Rent Roll e contratos.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — avaliação de receitas atuais.",
        "Todos os números de 12 unidades do modelo são premissas hipotéticas.",
      ],
      relatedTitle: 'Ferramentas Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
        { title: 'Calculadora de NOI', slug: 'noi' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    t12NoiNormalizationGuide: {
      metaTitle: 'Modelo de T-12 e Normalização do NOI (CSV Grátis)',
      metaDescription: 'Baixe grátis nosso modelo T-12 em CSV. Remova ajustes do vendedor, normalize despesas e monte a ponte para o NOI estabilizado.',
      h1: 'Modelo de Demonstrativo T-12 e Normalização do NOI',
      subtitle: 'Audite os últimos 12 meses linha por linha, descarte adições questionáveis e separe claramente o NOI atual do NOI estabilizado projetado.',
      sections: [
        {
          title: '1. Por Que o T-12 Bruto do Vendedor Rara Vez Equivale ao NOI Real',
          content:
            'Um demonstrativo T-12 (*Trailing 12 Months*) exibe 12 meses consecutivos de entradas e saídas reais, revelando a sazonalidade que um resumo comercial costuma ocultar. Contudo, o saldo bruto quase nunca representa a Receita Operacional Líquida (NOI) sustentável após a aquisição.\n\nCom frequência, o proprietário atual autogere o edifício sem contabilizar taxa de administração, recolhe impostos prediais sobre uma avaliação antiga, adia manutenções antes de vender ou reclassifica giros rotineiros de unidades como investimentos de capital. Seguindo o [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), comprador e credor reconstroem cada rubrica até obter o **NOI Atual Normalizado**.',
        },
        {
          title: '2. Normalização de Receitas Linha a Linha e Piso de Vacância',
          content:
            'Comece pelo topo do T-12 e confira cada linha com o Rent Roll vigente e 12 meses de extratos bancários:\n\n- **Receita Bruta Potencial (GPR) vs. Loss-to-Lease:** Ancore a GPR nos contratos assinados vigentes, mantendo qualquer ganho projetado até valores de mercado em uma coluna separada de Ano 1 Estabilizado.\n- **Piso Normalizado de Vacância e Inadimplência:** Mesmo que o vendedor registre apenas `1%–2%` de vacância recente, bancos institucionais exigem piso prudencial de **5,0% de vacância econômica** em multifamiliares estabilizados.\n- **Concessões e Perdas de Cobrança:** Verifique se o sistema contábil abateu descontos diretamente da receita ou os lançou como despesa, evitando duplicidades ou omissões.\n- **Receitas Acessórias e RUBS:** Mantenha reembolsos recorrentes de água, lavanderia e garagem, mas exclua indenizações de seguro ou multas rescisórias pontuais.',
        },
        {
          title: '3. Reconstrução das Despesas Operacionais: Não Controláveis vs. Controláveis',
          content:
            'Definida a Receita Bruta Efetiva (EGI), audite tanto os custos fiscais e contratuais quanto a manutenção corrente:\n\n- **Reavaliação do Imposto Predial (Crítico):** Em muitos condados dos EUA, a venda dispara atualização fiscal para o novo valor de aquisição. Estime o imposto aplicando a alíquota local sobre sua **proposta de $2,800,000** em vez de copiar o carnê antigo.\n- **Seguro Predial e Responsabilidade Civil:** Solicite cotação firme para o fechamento; apólices globais de portfólio do vendedor não se transferem.\n- **Taxa de Administração Imputada:** Se o vendedor lançava `$0` por autogestão, inclua taxa profissional de mercado (**4,0%–6,0% da EGI** em prédios de 20+ unidades, ou até `8%` em ativos menores).\n- **Utilidades, Manutenção e Preparação de Unidades:** Confira picos trimestrais de água, contas sazonais de aquecimento e gastos anuais de pintura ou piso, validando custo por unidade e índice OpEx (% da EGI).',
        },
        {
          title: '4. Auditoria de Ajustes do Vendedor (*Add-Backs*): Aceitar vs. Rejeitar',
          content:
            'Corretores costumam apresentar um "T-12 Ajustado" para inflar o NOI. Use a tabela abaixo para separar ajustes legítimos de despesas recorrentes disfarçadas de CapEx:\n\n| Ajuste Proposto pelo Vendedor | Aceitar ou Rejeitar? | Critério de Análise |\n|---|---|---|\n| **Honorários jurídicos ou contábeis da holding vendedora** | **Aceitar (Excluir do OpEx)** | Despesas societárias do vendedor não acompanham o imóvel. |\n| **Troca integral de telhado ou prumada principal** | **Aceitar (Reclassificar como CapEx)** | Reposições estruturais de longo prazo ficam abaixo do NOI. |\n| **Pintura, carpete e eletrodomésticos de giro** | **Rejeitar (Manter no OpEx)** | A rotatividade anual de inquilinos é custo operacional recorrente. |\n| **"Eliminar vaga de manutenção de $18,000"** | **Rejeitar (Manter custo de mercado)** | Prestadores terceirizados substituirão essa mão de obra nas ordens de serviço. |\n| **Franquia única de tempestade severa** | **Parcial / Estressar prêmio** | Exclua o sinistro extraordinário, mas modele o prêmio de seguro renovado mais alto. |',
        },
        {
          title: '5. Ponte Prática: T-12 Vendedor ($253,240) → NOI Normalizado ($227,200)',
          content:
            'A tabela abaixo concilia o **T-12 Reportado do Vendedor**, os **Ajustes do Analista** e o **NOI Normalizado Atual** no nosso modelo hipotético de **24 unidades ($2,800,000)**—e você pode baixar o arquivo em branco aqui: [Modelo T-12 CSV Grátis](/assets/t12-operating-statement-template.csv):\n\n| Rubrica | Reportado | Ajuste | Normalizado | Motivo |\n|---|---|---|---|---|\n| **Receita Bruta Potencial** | $336,000 | $0 | $336,000 | Conferido com o Rent Roll vigente |\n| **Vacância e Inadimplência** | −$6,720 (2,0%) | −$10,080 | −$16,800 (5,0%) | Piso normalizado de 5,0% do submercado |\n| **Receita Bruta Efetiva (EGI)** | **$329,280** | **−$10,080** | **$319,200** | Receita recorrente cobrável |\n| Impostos Prediais | −$32,000 | −$3,000 | −$35,000 | Reavaliação fiscal pós-compra a $2,800,000 |\n| Seguros do Imóvel | −$14,500 | −$1,500 | −$16,000 | Cotação independente vigente no fechamento |\n| Reparos, Giro e Utilidades | −$29,540 | +$4,500 | −$25,040 | Reclassifica $4,500 de telhado CapEx abaixo do NOI |\n| Administração Externa (5,0%) | $0 | −$15,960 | −$15,960 | Taxa de mercado de 5,0% (autogestão) |\n| **Total Despesas Operacionais** | **−$76,040 (23,1%)** | **−$15,960** | **−$92,000 (28,8%)** | OpEx normalizado = $3,833/unidade |\n| **NOI (Receita Operacional Líquida)** | **$253,240** | **−$26,040** | **$227,200** | **Proposta e crédito sobre $227,200** |\n| Reservas de Reposição ($250/unid) | $0 | −$6,000 | −$6,000 | Reserva abaixo do NOI ([Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) |\n\n**Por Que o NOI Normalizado Difere do NOI Reportado:** O NOI reportado pelo vendedor ($253,240) reflete particularidades históricas—como autogestão sem taxa, impostos defasados ou vacância excepcional de 2,0%—enquanto o NOI Normalizado ($227,200) mede o fluxo sustentável sob gestão profissional de mercado e tributação atualizada.\n\n**Quais Itens do T-12 São Excluídos do NOI (Regra Abaixo do NOI):** Pela regra, o NOI mede o desempenho operacional *desalavancado* antes do financiamento e dos impostos pessoais do proprietário. Assim, **serviço da dívida (juros e principal), imposto de renda, depreciação, investimentos de capital (CapEx) e reservas de reposição** ficam abaixo da linha do NOI e não entram nas despesas operacionais. Combine com nosso guia [Como Estimar o NOI](https://crecalculators.com/pt/guides/how-to-estimate-noi/), valide na [Calculadora de NOI](https://crecalculators.com/pt/calculators/noi/) e simule no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/).',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        {
          question: 'Quais itens do T-12 são excluídos do NOI?',
          answer: 'Pela regra, o NOI exclui financiamento, impostos societários e gastos de capital não recorrentes: serviço da dívida (juros e principal), imposto de renda, depreciação, CapEx maior e reservas de reposição ficam abaixo do NOI.',
        },
        {
          question: 'Por que o NOI normalizado pode diferir do NOI reportado?',
          answer: 'O NOI reportado costuma omitir taxa de administração em imóveis autogeridos, usar impostos antigos antes da reavaliação pós-venda ou exibir vacância atipicamente baixa frente ao submercado.',
        },
        {
          question: 'Reservas de reposição reduzem o NOI contábil?',
          answer: 'Não na contabilidade pura, mas credores institucionais como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) as deduzem ao calcular o DSCR.',
        },
        {
          question: 'Qual a diferença entre NOI atual e NOI estabilizado?',
          answer: 'O NOI atual reflete contratos vigentes e despesas normalizadas hoje; o NOI estabilizado projeta ganhos futuros com premissas explícitas.',
        },
        {
          question: 'Por que um T-12 completo supera um trimestre anualizado?',
          answer: 'Um T-12 captura sazonalidade climática, renovações anuais de seguro e pagamentos semestrais de impostos.',
        },
        {
          question: 'Por que o comprador deve recalcular o imposto predial em vez de copiar o T-12 do vendedor?',
          answer: 'Em muitas jurisdições dos EUA, a venda dispara uma reavaliação fiscal pelo novo preço de aquisição; copiar o imposto antigo superestima o NOI do Ano 1.',
        },
        {
          question: 'É necessário incluir taxa de administração se o proprietário atual faz autogestão?',
          answer: 'Sim. Os bancos quase sempre deduzem uma taxa de gestão de mercado de 4%–6% da EGI mesmo quando o dono administra o imóvel pessoalmente.',
        },
      ],
      dataSourcesTitle: 'Referências Primárias',
      dataSources: [
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versão 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — normalização de demonstrativos T-12.",
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — reservas de reposição e depósitos.",
        "Os valores de 24 unidades são premissas hipotéticas de modelagem.",
      ],
      relatedTitle: 'Ferramentas Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de NOI', slug: 'noi' },
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    capRateVsCashOnCashGuide: {
      metaTitle: 'Cap Rate vs. Retorno Cash-on-Cash: Guia Comparativo',
      metaDescription: 'Compare Cap Rate e Retorno sobre Caixa (Cash-on-Cash) em um negócio hipotético de $2,8M à vista e com financiamento.',
      h1: 'Cap Rate vs. Retorno Cash-on-Cash: Qual Usar em Cada Etapa?',
      subtitle: 'Veja como o custo do financiamento separa o retorno do ativo (Cap Rate) do retorno sobre o capital próprio investido (Cash-on-Cash).',
      sections: [
        {
          title: '1. Fórmulas e Denominadores: Retorno do Imóvel vs. Retorno do Capital',
          content:
            'Embora apareçam juntos na maioria das planilhas imobiliárias, **Cap Rate** e **Retorno Cash-on-Cash** medem fatias distintas do investimento:\n\n- **Taxa de Capitalização (`Cap Rate = NOI Anual ÷ Preço de Compra`):** Mede o retorno **desalavancado do imóvel em si**, ignorando dívida, juros e custos de fechamento. É ideal para comparar preços pedidos entre imóveis semelhantes.\n- **Retorno sobre Caixa (`CoC = Fluxo de Caixa Antes dos Impostos ÷ Caixa Total Investido`):** Mede o retorno em caixa no 1º ano sobre **o cheque real de capital próprio** (`Entrada + Custos de Fechamento + Reservas`) após pagar principal e juros da hipoteca.\n\nDois compradores adquirindo o mesmo edifício por `$2,800,000` terão idêntico Cap Rate de entrada, mas o Cash-on-Cash pode variar mais de 400 pontos-base conforme LTV, juros e prazo.',
        },
        {
          title: '2. Mesmo Negócio de $2,8M sob Cinco Estruturas de Financiamento',
          content:
            'Aplicando cinco estruturas ao nosso modelo hipotético de **24 unidades** (`$2,800,000` preço, `$227,200` NOI normalizado, **Cap Rate de entrada = 8,11%**, `2,0%` de fechamento e reservas = `$56,000`):\n\n| Estrutura Financeira | Dívida e Condições | Constante Anual | Serviço da Dívida | Fluxo Líquido Anual | Caixa Investido | Cap Rate | Cash-on-Cash |\n|---|---|---|---|---|---|---|---|\n| **A. À Vista (0% LTV)** | $0 dívida | — | $0 | $227,200 | $2,856,000 ($2,80M+$56k) | **8,11%** | **7,96%** (8,11% sem custos) |\n| **B. 75% LTV IO (6,50% < Cap Rate)** | $2,100,000 @ 6,50% IO | 6,50% | $136,500 | $90,700 | $756,000 ($700k+$56k) | **8,11%** | **12,00%** (+389 bps positivos) |\n| **C. 75% LTV IO Inverso (9,00% > Cap Rate)** | $2,100,000 @ 9,00% IO | 9,00% | $189,000 | $38,200 | $756,000 ($700k+$56k) | **8,11%** | **5,05%** (Abaixo de 8,11% Cap Rate) |\n| **D. 75% LTV Amortizável (6,50% / 25a)** | $2,100,000 @ 6,50% / 25a | 8,10% | $170,152 | $57,048 | $756,000 ($700k+$56k) | **8,11%** | **7,55%** (8,15% sem custos) |\n| **E. 75% LTV Choque de Juros (8,50%)** | $2,100,000 @ 8,50% / 25a | 9,66% | $202,917 | $24,283 | $756,000 ($700k+$56k) | **8,11%** | **3,21%** (Alavancagem negativa) |\n\nCompare o **Cenário B com o C**: quando a dívida só juros a 75% LTV custa **6,50%** (abaixo dos 8,11% do Cap Rate), o Cash-on-Cash sobe para **12,00%** (`$227,200 − $136,500 = $90,700 ÷ $756,000`). No caso inverso (**Cenário C**), ao subir para **9,00%** (`$189,000` de serviço e `$38,200` de fluxo), recua para **5,05%**, abaixo do Cap Rate de 8,11%. **A alavancagem eleva o Cash-on-Cash acima do Cap Rate apenas quando o custo da dívida (taxa IO ou constante anual amortizável) é inferior ao Cap Rate (alavancagem positiva); caso contrário, puxa-o para baixo.**',
        },
        {
          title: '3. A Lei da Constante Hipotecária: Quando a Dívida Ajuda ou Atrapalha',
          content:
            'Muitos iniciantes comparam o **Cap Rate (`8,11%`)** diretamente contra a **taxa nominal (`6,50%`)**, presumindo alavancagem positiva automática. Na prática, o efeito no caixa do 1º ano depende da **Constante Anual da Dívida (`Serviço Anual ÷ Valor do Empréstimo`)**, que soma juros e amortização:\n\n- **Alavancagem Positiva:** Ocorre quando `Cap Rate > Constante da Dívida` (Cenário B: `8,11% > 6,50%`, elevando o CoC para `12,00%`).\n- **Alavancagem Neutra:** Ocorre quando `Cap Rate ≈ Constante da Dívida` (Cenário C: `8,11% ≈ 8,10%`; somando `$56,000` de fechamento ao denominador, o CoC recua para `7,55%`, embora a amortização siga gerando patrimônio).\n- **Alavancagem Negativa:** Ocorre quando `Cap Rate < Constante da Dívida` (Cenário D: `8,11% < 9,66%`), risco frequente quando sobem as taxas de referência do Tesouro em [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/).',
        },
        {
          title: '4. O Que Nenhuma das Duas Métricas Captura Isoladamente',
          content:
            'Tanto o Cap Rate quanto o Cash-on-Cash do 1º ano são **retratos estáticos iniciais**. Nenhum dos dois mede:\n\n1. **CapEx Abaixo do NOI:** Trocas de telhado, equipamentos centrais ou benfeitorias para inquilinos consomem caixa real fora do NOI contábil.\n2. **Acúmulo de Patrimônio pela Amortização:** No Cenário C, `$33,652` do serviço anual reduzem o principal (`4,45%` sobre `$756,000` investidos) sem aparecer no CoC.\n3. **Crescimento Plurianual e Cap Rate de Saída:** Para avaliar valorização, refinanciamento e venda em 5 anos, combine essas métricas com nosso guia [Cash-on-Cash vs. IRR](https://crecalculators.com/pt/guides/cash-on-cash-vs-irr/).',
        },
        {
          title: '5. Roteiro Prático: O Que Cada Métrica Responde',
          content:
            'Cada métrica responde a uma pergunta distinta: o **Cap Rate** mede o retorno desalavancado do imóvel para comparar preços entre propriedades, enquanto o **Retorno sobre Caixa (Cash-on-Cash)** mede o retorno em caixa no 1º ano sobre seu capital próprio para comparar opções de financiamento. Comece na [Calculadora de Cap Rate](https://crecalculators.com/pt/calculators/cap-rate/), passe para a [Calculadora Cash-on-Cash](https://crecalculators.com/pt/calculators/cash-on-cash/) ao receber termos bancários, avalie o horizonte plurianual na [Calculadora de TIR (IRR)](https://crecalculators.com/pt/calculators/irr/) e siga o fluxo completo no [Guia Multifamiliar](https://crecalculators.com/pt/guides/how-to-underwrite-a-multifamily-deal/) e no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/), conforme o [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html).',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        {
          question: 'Um imóvel pode ter bom Cap Rate e baixo retorno Cash-on-Cash?',
          answer: 'Sim. Se a taxa de juros ou a parcela anual superar o Cap Rate (alavancagem negativa), o serviço da dívida consome o fluxo de caixa.',
        },
        {
          question: 'Por que o Cash-on-Cash é 7,55% contra 8,11% de Cap Rate a 6,50%?',
          answer: 'A constante anual da dívida a 6,50% em 25 anos é 8,10% (inclui amortização) e o denominador inclui $56,000 de custos de fechamento.',
        },
        {
          question: 'O Cap Rate inclui hipoteca ou custos de fechamento?',
          answer: 'Não. O Cap Rate padrão divide o NOI pelo preço de compra; o Cash-on-Cash inclui a dívida e os custos de fechamento.',
        },
        {
          question: 'Como os títulos do Tesouro afetam essa diferença?',
          answer: 'As taxas hipotecárias seguem spreads sobre o [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/); quando os juros sobem, a alavancagem positiva encolhe.',
        },
        {
          question: 'Essas métricas medem valorização de longo prazo?',
          answer: 'Não, ambas retratam apenas o 1º ano. Para múltiplos anos, utilize a TIR (IRR).',
        },
      ],
      dataSourcesTitle: 'Referências Primárias',
      dataSources: [
        "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — referência do Tesouro dos EUA de 10 anos.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versão 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — princípios de alavancagem.",
        "Os números da operação de 24 unidades são premissas hipotéticas.",
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Calculadora Cash-on-Cash', slug: 'cash-on-cash' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    multifamilyUnderwritingGuide: {
      metaTitle: 'Como Analisar um Imóvel Multifamiliar Passo a Passo',
      metaDescription: 'Estudo completo de 24 unidades: do Rent Roll e T-12 até Cap Rate, DSCR, Debt Yield, retorno sobre caixa e teste de estresse.',
      h1: 'Como Analisar um Imóvel Multifamiliar de Ponta a Ponta',
      subtitle: 'Roteiro completo sobre um edifício hipotético de 24 apartamentos conectando cada planilha, índice de crédito e teste de estresse.',
      sections: [
        {
          title: 'Etapa 1: Triagem Inicial, Submercado e Modelo Base de 24 Unidades',
          content:
            'A análise institucional multifamiliar segue uma ordem ascendente rigorosa: conferir contratos e despesas históricas primeiro, definir o preço sem dívida em seguida, dimensionar o financiamento pelos múltiplos limites bancários e estressar o fluxo de caixa do acionista por último. Avaliar um prédio pelo retorno projetado do Ano 3 sem auditar o primeiro dia é a forma mais rápida de pagar caro.\n\nEste guia pilar percorre um caso hipotético completo de **24 apartamentos suburbanos Classe B** (números educativos):\n\n- **Preço Pedido / Aquisição:** `$2,800,000` (`$116,667` por unidade)\n- **Aluguel Contratual Médio:** 24 unidades a `$1,166,67/mês` (`$336,000` de Receita Bruta Potencial anual)\n- **Dívida Sênior Alvo:** `75,0%` LTV (`$2,100,000`) a `6,50%` fixo e `25 anos` de amortização\n- **Custos de Fechamento e Reservas Iniciais:** `2,0%` do preço (`$56,000`), somando `$756,000` de capital próprio investido\n\nAntes de abrir a planilha, valide idade construtiva, medição individual de água/luz e comparáveis reais de locação em um raio de 1 a 3 milhas.',
        },
        {
          title: 'Etapa 2: Auditoria do Rent Roll e Ocupação Econômica',
          content:
            'Todo modelo confiável começa pela conferência unidade a unidade em vez de aceitar o resumo do vendedor. Aplique nosso [Modelo de Rent Roll Comercial](https://crecalculators.com/pt/guides/rent-roll-template/) para conciliar aluguéis vigentes, vencimentos, concessões e inadimplência com extratos bancários:\n\n| Item do Rent Roll | Base / Unidade | Mensal | Anual | Nota de Análise |\n|---|---|---|---|---|\n| **Apartamentos 1Q/1B (12 unid.)** | $1,050/mês méd. | $12,600 | $151,200 | Contratos vigentes conferidos |\n| **Apartamentos 2Q/1B (12 unid.)** | $1,225/mês méd. | $14,700 | $176,400 | Contratos vigentes conferidos |\n| **Lavanderia e RUBS** | $350/unid/ano | $700 | $8,400 | Receitas recorrentes documentadas |\n| **Receita Bruta Potencial (GPI)** | **24 Unidades** | **$28,000** | **$336,000** | $1,166,67/unid/mês médio |\n| **Vacância e Inadimplência (5,0%)** | Piso normalizado | −$1,400 | −$16,800 | Aplicado mesmo com 98% recente |\n| **Receita Bruta Efetiva (EGI)** | **95,0% Ocup. Econômica** | **$26,600** | **$319,200** | Base bancária de receita |\n\nDeixe qualquer ganho teórico de aluguel de mercado fora da EGI do primeiro dia.',
        },
        {
          title: 'Etapa 3: Normalização do T-12 e Ponte para o NOI Real',
          content:
            'Em seguida, audite o demonstrativo T-12 com nosso [Guia de Normalização T-12](https://crecalculators.com/pt/guides/t12-operating-statement-noi-normalization/) e a [Calculadora de NOI](https://crecalculators.com/pt/calculators/noi/), corrigindo taxas omitidas e impostos prediais defasados:\n\n| Rubrica de Análise | T-12 Vendedor | Ajuste Analista | Modelo Normalizado Atual | Base por Unidade / % |\n|---|---|---|---|---|\n| **Receita Bruta Potencial (GPI)** | $336,000 | $0 | **$336,000** | $14,000/unid/ano |\n| **Vacância e Inadimplência** | −$6,720 (2,0%) | −$10,080 | **−$16,800 (5,0%)** | Piso obrigatório 5,0% |\n| **Receita Bruta Efetiva (EGI)** | **$329,280** | **−$10,080** | **$319,200** | $13,300/unid/ano |\n| Impostos Prediais Reavaliados | −$32,000 | −$3,000 | −$35,000 | Reavaliação pós-compra |\n| Seguros Predial e RC | −$14,500 | −$1,500 | −$16,000 | Cotação vigente no fechamento |\n| Reparos, Giro e Utilidades | −$29,540 | +$4,500 (telhado CapEx) | −$25,040 | $20k R&M + $5,040 utilidades |\n| Administração Externa (5,0%) | $0 (Autogestão) | −$15,960 | −$15,960 | 5,0% da EGI |\n| **Total Despesas Operacionais** | **−$76,040** | **−$15,960** | **−$92,000** | **Índice OpEx 28,8% ($3,833/unid)** |\n| **NOI Atual Verificado** | **$253,240** | **−$26,040** | **$227,200** | **Base de avaliação e dívida** |\n\nRemover `$26,040` de inflação contábil evita pagar mais de `$320,000` acima do valor justo a um Cap Rate de 8%. Além disso, programas como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) deduzem `$250–$350/unidade` em reservas de reposição (`$6,000/ano`) abaixo do NOI ao apurar o DSCR.',
        },
        {
          title: 'Etapa 4: Avaliação por Cap Rate, Preço ±10% e Sensibilidade de ±75 bps',
          content:
            'Com o NOI verificado em **$227,200**, divida por `$2,800,000` para obter o **Cap Rate de entrada = 8,11%**. Compare esse retorno na [Calculadora de Cap Rate Multifamiliar](https://crecalculators.com/pt/calculators/multifamily-cap-rate/) e no [Guia de Padrões de Cap Rate](https://crecalculators.com/pt/guides/cap-rate-benchmarks-by-city/).\n\nTeste variações de **preço ±10%** e **±75 bps** na nossa [Calculadora de Cap Rate](https://crecalculators.com/pt/calculators/cap-rate/):\n\n| Cenário de Preço | Preço de Compra | Preço / Unidade | Cap Rate Implícito ($227,200 NOI) |\n|---|---|---|---|\n| **Preço −10%** | $2,520,000 | $105,000 | **9,02%** (`$227,200 ÷ $2,520,000`) |\n| **Preço Base Aplicado** | $2,800,000 | $116,667 | **8,11%** (`$227,200 ÷ $2,800,000`) |\n| **Preço +10%** | $3,080,000 | $128,333 | **7,38%** (`$227,200 ÷ $3,080,000`) |\n\nCom variações de ±75 bps no Cap Rate, o valor implícito vai de `$3,086,957` (`7,36%`) a `$2,564,334` (`8,86%`). Em horizontes de 5 anos, projete o Cap Rate de saída ao menos **25–50 bps acima** do de entrada.',
        },
        {
          title: 'Etapa 5: Dimensionar Dívida Sênior por LTV, DSCR e Debt Yield',
          content:
            'Seguindo os padrões de [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) (`1,25x` DCR mínimo, `75%–80%` LTV máximo) e o [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), o financiamento máximo corresponde ao **menor** de três limites simultâneos a **6,50% / 25 anos**:\n\n1. **Limite LTV (75,0%):** `$2,800,000 × 75% = $2,100,000` (parcela mensal **$14,179** / serviço anual **$170,152**, constante `8,10%`). Confira o cronograma na [Calculadora de Financiamento Multifamiliar](https://crecalculators.com/pt/calculators/apartment-building-mortgage/).\n2. **Limite DSCR (1,25x):** `$227,200 ÷ $170,152 = 1,34x` na [Calculadora de DSCR](https://crecalculators.com/pt/calculators/dscr/), superando o piso de `1,25x`.\n3. **Limite Debt Yield (ex.: 10,00% CMBS):** `$227,200 ÷ $2,100,000 = 10,82%` na [Calculadora de Debt Yield](https://crecalculators.com/pt/calculators/debt-yield/) (teto a `10,0%` seria `$2,272,000`).\n\nAqui restringe primeiro o **75% LTV ($2,100,000)**; contudo, se os juros subirem para `7,75%`, o DSCR `1,25x` reduziria o crédito máximo para **`$2,032,400` (`72,6%` LTV)**.',
        },
        {
          title: 'Etapa 6: Cash-on-Cash, Ponto de Equilíbrio, TIR/YoC e Estresse Combinado',
          content:
            'Confirmada a dívida de `$2,100,000`, valide o retorno do capital próprio e a margem de segurança:\n\n- **Caixa Total Investido:** `$700,000` (25% entrada) + `$56,000` (`2,0%` fechamento e reservas) = **$756,000**.\n- **Fluxo Líquido e Cash-on-Cash:** `$227,200 − $170,152 = $57,048` → **7,55% Cash-on-Cash** (veja [Cap Rate vs. Cash-on-Cash](https://crecalculators.com/pt/guides/cap-rate-vs-cash-on-cash-return/) e [Calculadora Cash-on-Cash](https://crecalculators.com/pt/calculators/cash-on-cash/)). Para avaliar o retorno em 5 anos com venda final, use a [Calculadora de TIR (IRR)](https://crecalculators.com/pt/calculators/irr/); se planejar reformas, compare o NOI estabilizado com o custo total na [Calculadora de Yield on Cost](https://crecalculators.com/pt/calculators/yield-on-cost/).\n- **Índice de Equilíbrio (BER):** `($92,000 + $170,152) ÷ $319,200 = 82,13%` (**78,0% de ocupação de equilíbrio**) na [Calculadora de Índice de Equilíbrio](https://crecalculators.com/pt/calculators/break-even-ratio/).\n- **Teste de Estresse NOI −10% + Juros +1,00pp:** Se o NOI recuar 10% para **$204,480** (`$227,200 × 0,90`) e a taxa subir +1,00pp para **7,50%** (serviço **$186,226**), o DSCR cai para **1,10x** (`$204,480 ÷ $186,226`) e o fluxo líquido para **$18,254** (`2,41%` CoC). (No estresse de +5 pts de vacância do [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/), NOI `$210,400` gera `1,13x` de DSCR e `$24,174` de fluxo.)',
        },
        {
          title: 'Etapa 7: Diligência Física/Jurídica e Regras de Renegociação',
          content:
            'Durante o período de inspeção, utilize nossa [Lista de Verificação de Análise CRE](https://crecalculators.com/pt/guides/commercial-real-estate-underwriting-checklist/) para auditar 100% dos contratos físicos, inspecionar telhado e esgoto, validar zoneamento municipal e fechar apólices definitivas antes de liberar contingências.\n\nCaso a vistoria aponte `$85,000` em reparos diferidos de cobertura ou caldeira, ou reajuste fiscal de `$6,000/ano` (`$74,000` de impacto ao Cap Rate de `8,11%`), aplique **renegociação dólar por dólar no preço ou crédito no fechamento** em vez de forçar premissas futuras.',
        },
        {
          title: 'Etapa 8: Painel Final Go / No-Go das 24 Unidades',
          content:
            'Antes de apresentar a operação a sócios ou ao comitê bancário, consolide cada métrica verificada diante dos seus pisos de aprovação:\n\n| Indicador | Resultado Verificado (24 Unid.) | Piso Ilustrativo de Triagem | Status de Revisão |\n|---|---|---|---|\n| **NOI Atual Normalizado** | $227,200 ($9,467/unid) | Conciliado com T-12 e bancos | **Aprovado** (removidos $26,040) |\n| **Cap Rate de Entrada** | 8,11% (preço $2,800,000) | Spread positivo sobre 6,50% | **Aprovado** (+161 bps de margem) |\n| **Relação LTV** | 75,0% (empréstimo $2,100,000) | ≤ 75%–80% teto sênior | **Aprovado** (limite restritivo) |\n| **DSCR Amortizável (25a)** | 1,34x ($170,152 serviço) | ≥ 1,25x piso bancário | **Aprovado** (+0,09x de folga) |\n| **Debt Yield** | 10,82% | ≥ 9,5%–10,0% piso típico | **Aprovado** (+82 bps sobre 10%) |\n| **Cash-on-Cash Ano 1** | 7,55% ($57,048 fluxo) | Retorno positivo pós-custos | **Aprovado** (inclui $56k fechamento) |\n| **Índice de Equilíbrio (BER)** | 82,13% (78,0% ocupação) | ≤ 85,0% filtro conservador | **Aprovado** (22% margem vacância) |\n| **DSCR Estresse Combinado** | 1,10x (NOI −10%, +1pp juros) / 1,13x (10% vac.) | ≥ 1,00x piso de solvência | **Atenção** (travar juros e reservas) |\n\nComo o cenário base passa em todos os filtros iniciais, mas recua para **1,13x de DSCR** sob choque simultâneo de juros e vacância, o comprador disciplinado trava taxa fixa de longo prazo com reservas adequadas ou reduz levemente o preço ofertado.',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        {
          question: 'Qual restrição limita primeiro o empréstimo multifamiliar: LTV, DSCR ou Debt Yield?',
          answer: 'Com juros altos ou Cap Rates comprimidos, o DSCR (1,25x em [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) ou o Debt Yield costumam restringir antes do LTV.',
        },
        {
          question: 'O crescimento futuro de aluguéis entra no NOI do primeiro dia?',
          answer: 'Não. Dimensione a proposta e a dívida inicial sobre o NOI T-12 verificado.',
        },
        {
          question: 'Por que os bancos deduzem reservas de reposição?',
          answer: 'Para provisionar trocas periódicas de telhado, HVAC e pavimentação ao apurar o DSCR sustentável.',
        },
        {
          question: 'Qual Break-Even Ratio costuma ser considerado saudável?',
          answer: 'Analistas conservadores adotam com frequência o teto ilustrativo de 85% para preservar margem contra vacância.',
        },
        {
          question: 'Quanto reservar para custos de fechamento e capital de giro?',
          answer: 'Nosso modelo adota 2,0% ($56,000) como referência educacional; confirme taxas locais e depósitos bancários.',
        },
      ],
      dataSourcesTitle: 'Referências Primárias',
      dataSources: [
        "Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Abr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1,25x DCR mínimo e 75%–80% LTV.",
        "OCC Comptroller's Handbook, [Commercial Real Estate Lending (Versão 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — auditoria T-12 e testes de estresse.",
        "Todos os valores da operação de 24 unidades são premissas hipotéticas.",
      ],
      relatedTitle: 'Ferramentas Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
        { title: 'Calculadora de Debt Yield', slug: 'debt-yield' },
        { title: 'Calculadora de Financiamento Multifamiliar', slug: 'apartment-building-mortgage' },
      ],
    },
  },
};
