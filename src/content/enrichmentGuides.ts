import { ArticleGuideContent, CalculatorPageContent, GuideHubItem } from './types';

export const debtYieldByLocale: Record<'en' | 'zh' | 'es' | 'pt', CalculatorPageContent> = {
  en: {
    metaTitle: 'Debt Yield Calculator — Commercial Real Estate Loan Sizing',
    metaDescription: 'Free commercial real estate debt yield calculator: compute NOI divided by loan amount, size max loan by target debt yield, and compare LTV and DSCR.',
    h1: 'Commercial Debt Yield Calculator',
    subtitle: 'Evaluate lender risk independent of interest rate or amortization. Compute Debt Yield (NOI ÷ Loan Amount) or size maximum loan proceeds from a target Debt Yield.',
    whatIsTitle: 'What Is Debt Yield and Why Do Commercial Lenders Use It?',
    whatIsContent:
      'Debt Yield measures a property’s unlevered annual Net Operating Income (NOI) as a percentage of the proposed loan amount: Debt Yield = NOI ÷ Loan Amount. Unlike DSCR, which can look artificially healthy when interest rates are temporarily low or amortization is stretched to 30–40 years, Debt Yield strips out interest rate and amortization assumptions completely.\n\nIf a borrower defaults and the lender forecloses, Debt Yield equals the unleveraged cash return the lender would earn on its loan basis on day one. That is why CMBS lenders, debt funds, and bridge lenders treat Debt Yield as a pure principal-recovery guardrail alongside LTV and DSCR.',
    formulaTitle: 'Debt Yield & Max Loan Sizing Formulas',
    formulaCode:
      'Debt Yield (%) = (Annual NOI ÷ Loan Amount) × 100\nMax Loan Amount = Annual NOI ÷ Target Minimum Debt Yield',
    formulaVariables: [
      { label: 'Annual NOI', desc: 'Verified Net Operating Income after normalized vacancy and operating expenses.' },
      { label: 'Loan Amount', desc: 'Proposed senior mortgage principal ($).' },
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
        question: 'Should borrowers use in-place NOI or pro-forma NOI for Debt Yield?',
        answer: 'Lenders size closing proceeds on verified in-place NOI (see OCC Commercial Real Estate Lending guidance). Pro-forma or stabilized NOI is typically used only for earn-outs or exit-test covenants.',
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
      'Debt Yield（债务收益率）衡量物业年度净营业收入（NOI）占贷款本金的百分比：Debt Yield = 年 NOI ÷ 贷款金额。与 DSCR 不同，Debt Yield 完全不受贷款利率和摊销年限（如 30 年摊销或只还息期）的影响。\n\n在极端违约、贷款机构接管物业的情境下，Debt Yield 就等于贷款人以贷款本金成本接手物业后首日获得的无杠杆现金收益率。因此 CMBS、过桥贷款和部分商业银行常把 Debt Yield 与 LTV、DSCR 并列作为第三道硬性风控门槛。',
    formulaTitle: '计算公式与倒推额度逻辑',
    formulaCode: 'Debt Yield (%) = (年 NOI ÷ 贷款金额) × 100\n最高可贷金额 = 年 NOI ÷ 目标最低 Debt Yield',
    formulaVariables: [
      { label: '年 NOI', desc: '扣除正常化空置率与运营开支后的净营业收入。' },
      { label: '贷款金额', desc: '拟申请的优先级商业抵押贷款本金。' },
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
        question: '测算 Debt Yield 应采用当前 NOI 还是远期 Pro-forma？',
        answer: '商业贷款交割放款通常以已核实的当前 T-12 净营业收入为准（参见 OCC 商业地产审贷指引）；远期稳定 NOI 一般仅用于后续追加放款或退出测试条款。',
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
      'El Debt Yield mide el Ingreso Operativo Neto (NOI) anual como porcentaje del monto del préstamo: Debt Yield = NOI ÷ Préstamo. A diferencia del DSCR, el Debt Yield elimina por completo el efecto de la tasa de interés y los años de amortización.\n\nSi el prestatario incumple y el acreedor ejecuta la garantía, el Debt Yield equivale al rendimiento sin deuda que el prestamista obtendría el primer día sobre su capital prestado. Por ello, los emisores CMBS y fondos puente lo usan junto al LTV y al DSCR.',
    formulaTitle: 'Fórmulas de Debt Yield y Préstamo Máximo',
    formulaCode: 'Debt Yield (%) = (NOI Anual ÷ Monto del Préstamo) × 100\nPréstamo Máximo = NOI Anual ÷ Debt Yield Mínimo',
    formulaVariables: [
      { label: 'NOI Anual', desc: 'Ingreso Operativo Neto verificado tras vacancia normalizada y gastos operativos.' },
      { label: 'Monto del Préstamo', desc: 'Capital principal del financiamiento sénior.' },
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
        question: '¿Se utiliza el NOI actual o el pro-forma para calcular el Debt Yield?',
        answer: 'Los prestamistas dimensionan el cierre sobre el NOI real verificado conforme a las pautas de supervisión del OCC; el NOI estabilizado futuro solo suele contar para desembolsos posteriores.',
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
      'O Debt Yield mede a Receita Operacional Líquida (NOI) anual como percentual do valor do empréstimo: Debt Yield = NOI ÷ Empréstimo. Diferentemente do DSCR, o Debt Yield remove totalmente o impacto da taxa de juros e do prazo de amortização.\n\nEm caso de inadimplência e retomada do imóvel, o Debt Yield representa o retorno não alavancado que o credor obteria no primeiro dia sobre o capital emprestado. Por isso, emissores de CMBS e fundos de crédito o utilizam junto com LTV e DSCR.',
    formulaTitle: 'Fórmulas de Debt Yield e Limite de Crédito',
    formulaCode: 'Debt Yield (%) = (NOI Anual ÷ Valor do Empréstimo) × 100\nEmpréstimo Máximo = NOI Anual ÷ Debt Yield Mínimo',
    formulaVariables: [
      { label: 'NOI Anual', desc: 'Receita Operacional Líquida auditada após vacância e despesas operacionais.' },
      { label: 'Valor do Empréstimo', desc: 'Principal da dívida sênior contratada.' },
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
        question: 'Devo usar NOI atual ou projetado (pro-forma) no Debt Yield?',
        answer: 'Credores dimensionam a liberação inicial sobre o NOI atual verificado conforme diretrizes do OCC; o NOI estabilizado futuro conta apenas para liberações condicionais.',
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
        readTime: '7 min read',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'T-12 Operating Statement Template & NOI Normalization',
        description: 'Free T-12 CSV template plus an in-place to stabilized NOI bridge with labeled assumptions.',
        badge: 'Free Template',
        readTime: '8 min read',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Cash-on-Cash Return: When to Use Each',
        description: 'Work one $2.8M deal under all-cash, positive leverage, and negative leverage to compare both yields.',
        badge: 'Return Metrics',
        readTime: '6 min read',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'How to Underwrite a Multifamily Deal End-to-End',
        description: 'Complete 24-unit walkthrough from Rent Roll and T-12 through Cap Rate, DSCR, Debt Yield, and CoC.',
        badge: 'Pillar Guide',
        readTime: '12 min read',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Commercial Rent Roll Template & Audit Guide (Free CSV)',
      metaDescription: 'Free commercial rent roll CSV template with a hypothetical 12-unit example, column definitions, loss-to-lease checks, and red flags.',
      h1: 'Commercial Rent Roll Template & How to Audit It',
      subtitle: 'Download our free, zero-signup CSV rent roll template and learn how underwriters spot month-to-month risk, concessions, loss-to-lease, and rollover cliffs.',
      sections: [
        {
          title: 'Essential Columns in an Institutional Rent Roll',
          content:
            'A clean rent roll connects every physical unit or commercial suite to its legal cash flow. Consistent with supervisory commercial real estate underwriting in the [OCC Comptroller\'s Handbook: Commercial Real Estate Lending](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), every schedule should capture:\n\n- **Unit / Suite & Floorplan / Sq Ft:** Ties physical inventory to rent per square foot or per unit.\n- **Occupancy Status:** Distinguishes occupied annual leases, month-to-month (MTM) holdovers, notice-to-vacate units, vacant-ready units, and down units needing CapEx.\n- **Lease Start & Expiration Dates:** Reveals seasonal leasing concentration and near-term rollover risk.\n- **Contract Rent vs. Market Rent & Concessions:** Measures true in-place collected rent separately from free-rent concessions and theoretical loss-to-lease.',
        },
        {
          title: 'Hypothetical 12-Unit Rent Roll Example & Red-Flag Audit',
          content:
            'Below is a hypothetical 12-unit multifamily rent roll excerpt matching our downloadable CSV template (all numbers are illustrative modeling examples):\n\n| Unit | Status | Lease End | Contract ($/mo) | Market ($/mo) | Red-Flag Check |\n|---|---|---|---|---|---|\n| 101 | Occupied | 2026-12-31 | $1,250 | $1,300 | Standard annual lease |\n| 103 | Occupied (MTM) | MTM | $1,150 | $1,300 | **Month-to-month:** higher move-out risk |\n| 104 | Vacant - Down | — | $0 | $1,300 | **Down unit:** budget turn CapEx before income |\n| 105 | Occupied | 2027-04-30 | $1,525 | $1,550 | **$100/mo concession:** effective rent is $1,425 |\n| 107–108 | Occupied | Jun 2027 | $1,545 avg | $1,550 | **Rollover concentration:** cluster expiring in Q2 |\n| 111 | Notice | 2026-11-30 | $1,675 | $1,725 | **Notice given:** treat as near-term vacancy |\n\n**Four Red Flags to Reconcile Against T-12 Collections:**\n1. **Month-to-Month Tenants:** High MTM share signals either under-management or tenants waiting to leave; do not assume 100% renewal.\n2. **Hidden Concessions:** One month free on a 12-month lease reduces effective monthly rent by 8.33% even if the face rent looks full.\n3. **Loss-to-Lease:** Contract rent below market rent shows potential upside only upon turnover—lenders size Day-1 loans on in-place contract rent, not market rent.\n4. **Rollover Concentration:** Multiple commercial or apartment leases expiring in the same quarter create simultaneous vacancy and turn-cost spikes.',
        },
        {
          title: 'Connecting the Rent Roll to Your NOI & Deal Analyzer',
          content:
            'Sum actual in-place contract rents (net of recurring concessions) to establish Gross Potential Rent, then cross-check against trailing-12 (T-12) bank deposits in our NOI Calculator and [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). Never copy face rents blindly without confirming collections.',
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
          title: 'How to Audit a Seller’s Trailing-12 (T-12) Statement',
          content:
            'A seller’s T-12 shows 12 consecutive months of historical revenue and expenses—but raw T-12 numbers rarely equal true, sustainable NOI. Following supervisory underwriting standards in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), normalize four areas:\n\n- **Vacancy & Bad Debt:** Replace abnormally low 0%–2% trailing vacancy with normalized submarket vacancy (e.g., 5.0%).\n- **Self-Managed Properties:** Add a market management fee (typically 4%–8% of EGI) if the seller paid $0.\n- **Property Tax Reassessment:** Model post-sale county tax reassessment rather than the seller’s legacy tax bill.\n- **Add-Backs & Reserves:** Keep legitimate one-time legal settlements out of recurring OpEx, but reject recurring repairs disguised as one-time CapEx. Note that institutional lenders such as [Freddie Mac Optigo® Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) also deduct replacement reserves below NOI when sizing debt.',
        },
        {
          title: 'Hypothetical Bridge: Seller T-12 → In-Place NOI → Stabilized NOI',
          content:
            'The table below separates **Seller T-12 Actuals**, **Normalized In-Place NOI**, and a **Labeled Year-1 Stabilized Projection** for a hypothetical 24-unit multifamily property:\n\n| Line Item | Seller T-12 (Actual) | Normalized In-Place | Stabilized Year 1 (Projected) | Basis / Assumption |\n|---|---|---|---|---|\n| Gross Potential Rent | $336,000 | $336,000 | $346,080 | +3.0% labeled rent growth |\n| Vacancy & Credit Loss | −$6,720 (2.0%) | −$16,800 (5.0%) | −$17,304 (5.0%) | Normalized submarket vacancy |\n| **Effective Gross Income (EGI)** | **$329,280** | **$319,200** | **$328,776** | GPI minus vacancy |\n| Operating Expenses (incl. 5% Mgmt) | −$76,040 | −$92,000 | −$94,760 | Added $15,960 mgmt; +3.0% inflation |\n| **Net Operating Income (NOI)** | **$253,240** | **$227,200** | **$234,016** | Base offer sized on $227,200 |\n| Replacement Reserves ($250/unit) | $0 | −$6,000 | −$6,000 | Lender below-NOI reserve |\n\n**Key Rule:** Always size your purchase offer and Day-1 loan on **Normalized In-Place NOI ($227,200)**, keeping the Stabilized Year-1 projection ($234,016) clearly separated as labeled post-close execution upside. Pair this with our [How to Estimate NOI Guide](https://crecalculators.com/en/guides/how-to-estimate-noi/) when historical books are missing.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'What is the difference between In-Place NOI and Stabilized NOI?',
          answer: 'In-Place NOI reflects current signed leases and normalized current expenses. Stabilized NOI projects future income after lease-up, rent resets, or expense optimizations—and must be labeled with explicit assumptions.',
        },
        {
          question: 'Which seller add-backs should a buyer reject?',
          answer: 'Reject add-backs for routine turns, recurring plumbing/HVAC repairs, or owner-managed properties omitting a market property management fee.',
        },
        {
          question: 'Do replacement reserves reduce NOI or sit below NOI?',
          answer: 'Accounting NOI excludes CapEx and replacement reserves, but institutional lenders (such as [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) subtract a per-unit replacement reserve when computing underwritten cash flow for DSCR.',
        },
        {
          question: 'How do property taxes affect T-12 normalization?',
          answer: 'In many U.S. counties, a sale triggers reassessment toward the purchase price. Underwrite the expected post-closing tax bill rather than copying the seller’s trailing tax expense.',
        },
        {
          question: 'Why does a 12-month trailing statement beat a 3-month annualized snapshot?',
          answer: 'A full T-12 captures seasonal utility spikes, annual insurance renewals, and semi-annual tax payments that a 3-month annualized T-3 can distort.',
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
          title: 'Two Different Questions on the Same Property',
          content:
            '- **Cap Rate (`NOI ÷ Purchase Price`):** Measures the unleveraged yield of the **real estate itself**, ignoring debt, interest rates, and down payment size. Ideal for comparing asking prices across properties.\n- **Cash-on-Cash Return (`Pre-Tax Cash Flow ÷ Total Cash Invested`):** Measures the leveraged Year-1 cash yield on **your actual equity check** (down payment plus closing costs and reserves) after paying mortgage principal and interest.',
        },
        {
          title: 'One Hypothetical $2.8M Deal Under Three Financing Cases',
          content:
            'Assume our hypothetical 24-unit apartment building priced at **$2,800,000** with verified **NOI of $227,200** (Going-In **Cap Rate = 8.11%**):\n\n| Scenario | Loan Terms | Annual Debt Service | Pre-Tax Cash Flow | Total Cash Invested | Cash-on-Cash Return |\n|---|---|---|---|---|---|\n| **1. All-Cash (0% LTV)** | No debt | $0 | $227,200 | $2,856,000 (incl. 2% closing) | **7.96%** (8.11% excl. closing) |\n| **2. Positive Leverage (75% LTV)** | $2.10M @ 6.50%, 25y amort | $170,152 | $57,048 | $756,000 ($700k + $56k) | **7.55%** (8.15% excl. closing) |\n| **3. Rate Shock / Tighter Terms** | $2.10M @ 8.50%, 25y amort | $202,917 | $24,283 | $756,000 | **3.21%** (Negative leverage) |\n\nNotice how the property’s **Cap Rate stays 8.11%** in every column, while **Cash-on-Cash swings from 7.55% down to 3.21%** purely from debt cost. When your debt constant (annual payment ÷ loan) exceeds the Cap Rate, leverage becomes **negative** and reduces your cash yield. For multi-year appreciation and sale proceeds, pair this with our [Cash-on-Cash vs. IRR Guide](https://crecalculators.com/en/guides/cash-on-cash-vs-irr/).',
        },
        {
          title: 'When to Use Each Metric',
          content:
            'Use **Cap Rate** first to screen asking prices and value properties against market comps. Use **Cash-on-Cash Return** once you have a realistic lender term sheet to confirm that debt service leaves enough Year-1 cash flow to meet your equity hurdle.',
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
          title: 'Step 1: Audit the Rent Roll & T-12 to Establish True NOI',
          content:
            'Every reliable multifamily model starts by verifying revenue and expenses before touching a loan calculator. On our hypothetical **24-unit suburban apartment building** listed at **$2,800,000 ($116,667/unit)**:\n\n1. **Rent Roll Check:** 24 units × $1,166.67/month average contract rent = **$336,000 Gross Potential Rent**. Use our [Rent Roll Template Guide](https://crecalculators.com/en/guides/rent-roll-template/) to flag MTM leases, concessions, and down units.\n2. **T-12 Normalization:** Replace the seller’s 2% vacancy with a normalized **5.0% submarket vacancy (−$16,800)** to reach **$319,200 Effective Gross Income (EGI)**. Add a normalized 5% management fee ($15,960) alongside taxes ($35,000), insurance ($16,000), repairs ($20,000), and utilities ($5,040) for **$92,000 Operating Expenses** (28.8% OpEx ratio). See our [T-12 & NOI Normalization Guide](https://crecalculators.com/en/guides/t12-operating-statement-noi-normalization/).\n3. **Verified In-Place NOI:** `$319,200 − $92,000 = $227,200`.',
        },
        {
          title: 'Step 2: Price the Asset with Cap Rate & Sensitivity',
          content:
            'Divide verified NOI by the asking price: `$227,200 ÷ $2,800,000 = 8.11%` going-in Cap Rate. Test how your offer price shifts if market cap rates expand by +25 to +75 bps using the sensitivity table inside our [Cap Rate Calculator](https://crecalculators.com/en/calculators/cap-rate/) and compare against our [Cap Rate Benchmarks Guide](https://crecalculators.com/en/guides/cap-rate-benchmarks-by-city/).',
        },
        {
          title: 'Step 3: Size Debt Across LTV, DSCR, and Debt Yield',
          content:
            'Consistent with institutional standards in the [Freddie Mac Optigo® Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) (1.25x minimum amortizing DCR, 75%–80% max LTV) and the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), test all three lender constraints at **6.50% interest, 25-year amortization**:\n\n- **LTV Limit (75%):** `$2,800,000 × 75% = $2,100,000` loan (Monthly payment: `$14,179` / Annual Debt Service: `$170,152`).\n- **DSCR Check:** `$227,200 ÷ $170,152 = 1.34x` (passes 1.25x floor).\n- **Debt Yield Check:** `$227,200 ÷ $2,100,000 = 10.82%` (verify in our [Debt Yield Calculator](https://crecalculators.com/en/calculators/debt-yield/)).\n- **Break-Even Ratio:** `($92,000 + $170,152) ÷ $319,200 = 82.13%` (78.0% Break-Even Occupancy).',
        },
        {
          title: 'Step 4: Measure Equity Cash Yield & Run Stress Tests',
          content:
            'Total cash invested = `$700,000` (25% down) + `$56,000` (2.0% closing & reserves) = **$756,000**. Pre-tax cash flow = `$227,200 − $170,152 = $57,048` → **7.55% Cash-on-Cash Return** (see [Cap Rate vs. Cash-on-Cash Guide](https://crecalculators.com/en/guides/cap-rate-vs-cash-on-cash-return/)).\n\n**Combined Stress Test (+100 bps Rate to 7.50% & 10% Vacancy):** NOI drops to `$210,400`, annual debt service rises to `$186,226`, and DSCR compresses to **1.13x** (below a 1.25x lender floor). Run this complete chain live in our [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/).',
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
        readTime: '7 分钟阅读',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'T-12 经营报表模板与 NOI 正常化（含稳定 NOI 桥接）',
        description: '免费下载 T-12 CSV 模板，剔除卖方加回项并构建当前 NOI 至稳定 NOI 的透明桥接。',
        badge: '免费模板',
        readTime: '8 分钟阅读',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate 与 Cash-on-Cash Return 对比：各自适用场景',
        description: '用同一套 280 万美元交易对比全款、正杠杆与高利率负杠杆下的两种收益率差异。',
        badge: '收益指标',
        readTime: '6 分钟阅读',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: '多户住宅（Multifamily）承销全流程实战指南',
        description: '24 单元公寓端到端承销：Rent Roll → T-12 → 稳定 NOI → Cap Rate → DSCR + Debt Yield。',
        badge: '旗舰指南',
        readTime: '12 分钟阅读',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: '商业地产 Rent Roll 租约明细模板与核查指南（免费 CSV）',
      metaDescription: '免费下载商业地产 Rent Roll CSV 模板（免邮箱），含 12 单元假设示例、字段定义与按月续租/租金优惠红旗核查。',
      h1: '商业地产 Rent Roll 租约明细模板与审计指南',
      subtitle: '免费下载免注册 CSV 租约明细模板，掌握如何识别按月续租（MTM）、租金优惠、Loss-to-Lease 与租约集中到期风险。',
      sections: [
        {
          title: '机构级 Rent Roll 必备核心字段',
          content:
            '规范的 Rent Roll 将每一套公寓或商业单元与真实法律现金流逐一绑定。参照 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的审贷要求，明细表应包含：\n\n- **单元号 / 户型 / 面积：** 核对单套租金与每平方英尺租金水平。\n- **出租状态：** 区分年度长租、按月续租（MTM）、已发退租通知、空置待租与需翻新停租单元。\n- **起租日与到期日：** 暴露特定季度的租约集中到期悬崖。\n- **合同租金、市场租金与租金优惠：** 将账面合同租金与免租优惠、Loss-to-Lease 潜在涨租空间分开列示。',
        },
        {
          title: '12 单元多户住宅假设示例与四大红旗核查',
          content:
            '以下为与可下载 CSV 模板一致的 12 单元多户住宅假设示例（非真实挂牌数据）：\n\n| 单元 | 状态 | 到期日 | 合同月租 | 市场月租 | 红旗核查项 |\n|---|---|---|---|---|---|\n| 101 | 已租 | 2026-12-31 | $1,250 | $1,300 | 标准年度租约 |\n| 103 | 按月续租 (MTM) | MTM | $1,150 | $1,300 | **MTM：** 随时可能搬离 |\n| 104 | 空置待修 | — | $0 | $1,300 | **停租单元：** 需先计入翻新资本支出 |\n| 105 | 已租 | 2027-04-30 | $1,525 | $1,550 | **优惠 $100/月：** 实际净收 $1,425 |\n| 107–108 | 已租 | 2027-06 | 均 $1,545 | $1,550 | **到期集中：** 同一季度集中到期 |\n| 111 | 已通知退租 | 2026-11-30 | $1,675 | $1,725 | **即将空置：** 按近期空置准备 |\n\n**四大核查要点：** 1) 按月续租比例过高；2) 隐性免租优惠稀释实际租金；3) Loss-to-Lease 仅在换手后兑现，银行首日放款只看合同实收；4) 租约集中在同一季度到期会放大现金流波动。',
        },
        {
          title: '将 Rent Roll 接入 NOI 与 Deal Analyzer',
          content:
            '将有效合同实收汇总为潜在总租金，并在 NOI 计算器与 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 中与过去 12 个月（T-12）银行入账流水交叉核对。',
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
          title: '如何审计卖方的 T-12 经营报表',
          content:
            'T-12 记录了过去 12 个月账面收支，但未经调整的 T-12 往往高估真实盈利能力。参照 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)，重点调整四项：\n\n- **空置与坏账：** 将卖方偏低的 0%–2% 空置率恢复至区域正常水平（如 5.0%）。\n- **自管物业管理费：** 若卖方自管未计提费用，须补回 4%–8% 的市场化物业管理费。\n- **过户后房产税重估：** 按交易对价与当地税率重新估算，不能照抄卖方历史税单。\n- **加回项与重置储备金：** 剔除一次性维修伪装，同时留意如 [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 等机构会在 NOI 之下再扣减每单元重置储备金用于审贷。',
        },
        {
          title: '假设桥接表：卖方 T-12 → 当前正常化 NOI → 稳定 NOI',
          content:
            '下表以假设 24 单元公寓为例，严格区分**历史实测**与**带假设标签的预测**：\n\n| 科目 | 卖方 T-12 账面 | 当前正常化 NOI | 稳定期第一年（预测） | 调整依据与假设 |\n|---|---|---|---|---|\n| 潜在总租金 (GPI) | $336,000 | $336,000 | $346,080 | 预测含 +3.0% 租金增长（已标注） |\n| 空置与坏账 | −$6,720 (2.0%) | −$16,800 (5.0%) | −$17,304 (5.0%) | 调整至 5.0% 市场正常空置 |\n| **有效毛收入 (EGI)** | **$329,280** | **$319,200** | **$328,776** | GPI 扣除空置损失 |\n| 运营开支（含 5% 管理费） | −$76,040 | −$92,000 | −$94,760 | 补入 $15,960 管理费；预测 +3.0% 通胀 |\n| **净营业收入 (NOI)** | **$253,240** | **$227,200** | **$234,016** | 报价与首日贷款基于 $227,200 |\n| 重置储备金 ($250/单元) | $0 | −$6,000 | −$6,000 | 贷方在 NOI 之下扣减项 |\n\n**核心原则：** 买方报价与首日贷款必须锚定 **$227,200 当前正常化 NOI**；若缺乏历史账目，可配合《[如何估算 NOI 指南](https://crecalculators.com/zh/guides/how-to-estimate-noi/)》从市场租金反推。',
        },
      ],
      faqTitle: '常见问题',
      faqs: [
        {
          question: '当前 NOI（In-Place NOI）与稳定期 NOI（Stabilized NOI）有何区别？',
          answer: '当前 NOI 基于已签约租约与现行正常费用；稳定期 NOI 是招租完成、租金调价后的预测值，必须明确标出各项假设。',
        },
        {
          question: '哪些卖方加回项（Add-backs）应当拒绝？',
          answer: '日常退租翻新、常规管道/空调维修或省略物业管理费的自管加回项均应剔除。',
        },
        {
          question: '重置储备金（Replacement Reserves）计入 NOI 吗？',
          answer: '会计口径的 NOI 不含资本性支出，但机构贷方（如 [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）在计算 DSCR 时通常会在 NOI 下方扣除年度重置储备金。',
        },
        {
          question: '为什么必须重算过户后的房产税？',
          answer: '美国多数县市会在产权过户后按新成交价重估税基，直接沿用卖方旧税单会严重低估持有成本。',
        },
        {
          question: '为什么 T-12 比最近 3 个月年化数据（T-3）更可靠？',
          answer: '完整 12 个月能覆盖冬夏水电波动、年度保险续费和半年期房产税支出，避免季节性偏差。',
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
          title: '回答两个完全不同的投资问题',
          content:
            '- **Cap Rate（`NOI ÷ 购买价`）：** 衡量**物业资产本身**的无杠杆收益率，完全忽略贷款成数、利率和摊销期，适合横向比较不同物业的挂牌价格。\n- **Cash-on-Cash Return（`税前净现金流 ÷ 实际投入现金`）：** 衡量扣除还本付息后，**你自己掏出的首付+过户费**在第一年赚到的现金回报率。',
        },
        {
          title: '同一套 280 万美元交易在三种融资情景下的对照',
          content:
            '假设 24 单元公寓总价 **$2,800,000**，核实 **NOI 为 $227,200**（进场 **Cap Rate 恒为 8.11%**）：\n\n| 融资情景 | 贷款条件 | 年还本付息 | 税前净现金流 | 总投入现金 | Cash-on-Cash Return |\n|---|---|---|---|---|---|\n| **1. 全现金 (0% LTV)** | 无贷款 | $0 | $227,200 | $2,856,000（含 2% 过户费） | **7.96%** |\n| **2. 正杠杆 (75% LTV)** | $210 万 @ 6.50%, 25年摊销 | $170,152 | $57,048 | $756,000（首付70万+5.6万） | **7.55%** |\n| **3. 高利率压力 (75% LTV)** | $210 万 @ 8.50%, 25年摊销 | $202,917 | $24,283 | $756,000 | **3.21%**（负杠杆） |\n\n可见物业本身的 **Cap Rate 始终是 8.11%**，而 **Cash-on-Cash Return** 随着融资成本上升从 7.55% 跌至 3.21%。若想进一步看多年持有期与退出收益，可结合《[Cash-on-Cash 与 IRR 对比指南](https://crecalculators.com/zh/guides/cash-on-cash-vs-irr/)》。',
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
          title: '第 1 步：审计 Rent Roll 与 T-12，确定真实 NOI',
          content:
            '对报价 **$2,800,000（$116,667/单元）** 的假设 24 单元公寓：\n1. **Rent Roll 核查：** 24 单元 × $1,166.67/月 = **$336,000 潜在总租金**（工具见《[Rent Roll 模板指南](https://crecalculators.com/zh/guides/rent-roll-template/)》）。\n2. **T-12 正常化：** 按 5.0% 市场空置率扣除 $16,800 得 **$319,200 EGI**；计入 5% 管理费（$15,960）、房产税（$35,000）、保险（$16,000）、维修（$20,000）与水电翻新（$5,040）共计 **$92,000 运营开支**（方法见《[T-12 与 NOI 正常化指南](https://crecalculators.com/zh/guides/t12-operating-statement-noi-normalization/)》）。\n3. **核实当前 NOI：** `$319,200 − $92,000 = $227,200`。',
        },
        {
          title: '第 2 步：用 Cap Rate 与敏感性表评估出价',
          content:
            '进场 Cap Rate = `$227,200 ÷ $2,800,000 = 8.11%`。可在 [Cap Rate 计算器](https://crecalculators.com/zh/calculators/cap-rate/) 查看 ±75 bps 下的隐含价值区间，并对照 [美国 Cap Rate 基准指南](https://crecalculators.com/zh/guides/cap-rate-benchmarks-by-city/)。',
        },
        {
          title: '第 3 步：同时检验 LTV、DSCR、Debt Yield 与 BER',
          content:
            '对照 [Freddie Mac Optigo® 条款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)（最低 1.25x 摊销 DCR、最高 75%–80% LTV）与 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)，在 **6.50% 利率 / 25 年摊销** 下检验：\n- **75% LTV 贷款额：** `$2,100,000`（月供 `$14,179` / 年还贷 `$170,152`）。\n- **DSCR：** `$227,200 ÷ $170,152 = 1.34x`（高于 1.25x 门槛）。\n- **Debt Yield：** `$227,200 ÷ $2,100,000 = 10.82%`（见 [Debt Yield 计算器](https://crecalculators.com/zh/calculators/debt-yield/)）。\n- **Break-Even Ratio：** `($92,000 + $170,152) ÷ $319,200 = 82.13%`（盈亏平衡出租率 78.0%）。',
        },
        {
          title: '第 4 步：测算现金回报与组合压力测试',
          content:
            '总投入现金 = `$700,000`（25% 首付）+ `$56,000`（2% 过户与准备金）= **$756,000**；税前净现金流 `$57,048` → **7.55% Cash-on-Cash**（见《[Cap Rate 与 Cash-on-Cash 对比](https://crecalculators.com/zh/guides/cap-rate-vs-cash-on-cash-return/)》）。在 **利率 +100 bps 至 7.50% 且空置升至 10%** 的组合压力下，NOI 降至 `$210,400`，年还贷升至 `$186,226`，DSCR 降至 **1.13x**。点击 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 一键运行完整链条。',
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
        readTime: '7 min de lectura',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'Plantilla T-12 y Normalización del NOI (con Puente Estabilizado)',
        description: 'Descarga gratuita en CSV para auditar gastos, eliminar ajustes del vendedor y proyectar NOI estabilizado.',
        badge: 'Plantilla Gratis',
        readTime: '8 min de lectura',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Retorno Cash-on-Cash: Cuándo Usar Cada Uno',
        description: 'Compare una misma operación de $2.8M al contado, con apalancamiento positivo y bajo estrés de tasas.',
        badge: 'Métricas Clave',
        readTime: '6 min de lectura',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'Cómo Evaluar una Operación Multifamiliar de Principio a Fin',
        description: 'Caso completo de 24 unidades: Rent Roll, T-12, Cap Rate, DSCR, Debt Yield y prueba de estrés.',
        badge: 'Guía Pilar',
        readTime: '12 min de lectura',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Plantilla Rent Roll Comercial y Guía de Auditoría (CSV)',
      metaDescription: 'Descargue gratis nuestra plantilla CSV de Rent Roll comercial sin registro, con ejemplo de 12 unidades, loss-to-lease y señales de alerta.',
      h1: 'Plantilla de Rent Roll Comercial y Cómo Auditarla',
      subtitle: 'Descargue gratis nuestra plantilla CSV sin registro y aprenda a detectar contratos mes a mes, concesiones, loss-to-lease y vencimientos concentrados.',
      sections: [
        {
          title: 'Columnas Esenciales en un Rent Roll Institucional',
          content:
            'Un Rent Roll bien estructurado vincula cada unidad física con su flujo contractual real. Conforme al [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), debe incluir:\n\n- **Unidad / Superficie:** Relaciona el inventario físico con la renta por unidad o pie cuadrado.\n- **Estado de Ocupación:** Distingue contratos anuales vigentes, mes a mes (MTM), avisos de salida y unidades vacantes o en remodelación.\n- **Fechas de Inicio y Vencimiento:** Revela concentraciones trimestrales de renovación.\n- **Renta Contractual vs. Renta de Mercado y Concesiones:** Separa el cobro real de los incentivos temporales.',
        },
        {
          title: 'Ejemplo Hipotético de 12 Unidades y 4 Señales de Alerta',
          content:
            'Extracto hipotético coincidente con nuestra plantilla CSV descargable:\n\n| Unidad | Estado | Vencimiento | Renta Contrato | Renta Mercado | Revisión |\n|---|---|---|---|---|---|\n| 101 | Ocupada | 2026-12-31 | $1,250 | $1,300 | Contrato anual estándar |\n| 103 | Mes a mes (MTM) | MTM | $1,150 | $1,300 | **Alerta MTM:** mayor riesgo de salida |\n| 104 | Vacante - Obra | — | $0 | $1,300 | **Inhabilitada:** presupuestar CapEx |\n| 105 | Ocupada | 2027-04-30 | $1,525 | $1,550 | **Concesión $100/mes:** renta neta $1,425 |\n| 107–108 | Ocupada | Jun 2027 | $1,545 prom | $1,550 | **Concentración:** vencen juntas en Q2 |\n| 111 | Con aviso | 2026-11-30 | $1,675 | $1,725 | **Salida próxima:** modelar vacancia |\n\nCruce siempre estos ingresos con los depósitos reales del T-12 en nuestra calculadora de NOI y [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/).',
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
          title: 'Auditoría de un Estado Operativo T-12',
          content:
            'Siguiendo las pautas del [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), ajuste cuatro partidas clave: 1) normalice la vacancia a promedios de mercado (p. ej. 5.0%); 2) incorpore honorarios de gestión profesional (4%–8% del EGI) si el vendedor autogestionaba; 3) recalcule impuestos prediales tras la compraventa; y 4) separe las reservas de reemplazo exigidas bajo el NOI por programas como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf).',
        },
        {
          title: 'Puente Hipotético: T-12 del Vendedor → NOI Actual → NOI Estabilizado',
          content:
            '| Partida | T-12 Vendedor (Real) | NOI Normalizado Actual | Año 1 Estabilizado (Proyectado) | Supuesto |\n|---|---|---|---|---|\n| Renta Bruta Potencial | $336,000 | $336,000 | $346,080 | +3.0% crecimiento etiquetado |\n| Vacancia y Morosidad | −$6,720 (2.0%) | −$16,800 (5.0%) | −$17,304 (5.0%) | Vacancia normalizada 5.0% |\n| **EGI** | **$329,280** | **$319,200** | **$328,776** | GPI menos vacancia |\n| Gastos Operativos (incl. 5% gestión) | −$76,040 | −$92,000 | −$94,760 | +$15,960 gestión; +3.0% inflación |\n| **NOI** | **$253,240** | **$227,200** | **$234,016** | Oferta basada en $227,200 |\n| Reservas Reemplazo ($250/ud) | $0 | −$6,000 | −$6,000 | Deducción bancaria bajo NOI |\n\nPara casos sin historial contable, consulte también nuestra guía [Cómo Estimar el NOI](https://crecalculators.com/es/guides/how-to-estimate-noi/).',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Cuál es la diferencia entre NOI actual y NOI estabilizado?',
          answer: 'El NOI actual refleja contratos vigentes y gastos normalizados hoy; el NOI estabilizado proyecta mejoras futuras con supuestos explícitos.',
        },
        {
          question: '¿Qué ajustes del vendedor deben rechazarse?',
          answer: 'Deben rechazarse exclusiones de reparaciones recurrentes o la omisión de honorarios de administración de mercado.',
        },
        {
          question: '¿Las reservas de reemplazo reducen el NOI contable?',
          answer: 'No en contabilidad pura, pero prestamistas institucionales como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) las deducen al calcular el DSCR.',
        },
        {
          question: '¿Cómo afectan los impuestos prediales al T-12?',
          answer: 'La compraventa suele activar reevaluaciones fiscales al nuevo precio; ajuste el presupuesto fiscal al valor de compra.',
        },
        {
          question: '¿Por qué es mejor un T-12 completo que un trimestre anualizado?',
          answer: 'Un T-12 captura estacionalidad climática, primas de seguro anuales y pagos semestrales de impuestos.',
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
          title: 'Dos Métricas Complementarias',
          content:
            '- **Cap Rate (`NOI ÷ Precio`):** Mide el retorno sin deuda del **inmueble**, ideal para comparar precios de venta.\n- **Retorno Cash-on-Cash (`Flujo Neto ÷ Efectivo Invertido`):** Mide el rendimiento en efectivo del primer año sobre **su capital aportado** tras pagar intereses y principal.',
        },
        {
          title: 'Misma Operación de $2.8M Bajo Tres Escenarios',
          content:
            'Con precio de **$2,800,000** y **NOI de $227,200** (**Cap Rate = 8.11%**):\n\n| Escenario | Deuda | Servicio Anual | Flujo Neto | Efectivo Total | Cash-on-Cash |\n|---|---|---|---|---|---|\n| **1. Al Contado (0% LTV)** | Sin deuda | $0 | $227,200 | $2,856,000 (incl. 2% cierre) | **7.96%** |\n| **2. Apalancamiento Positivo (75% LTV)** | $2.10M @ 6.50%, 25a | $170,152 | $57,048 | $756,000 | **7.55%** |\n| **3. Choque de Tasas (75% LTV)** | $2.10M @ 8.50%, 25a | $202,917 | $24,283 | $756,000 | **3.21%** |\n\nPara analizar el horizonte completo hasta la venta, revise también la guía [Cash-on-Cash vs. IRR](https://crecalculators.com/es/guides/cash-on-cash-vs-irr/).',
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
          title: 'Paso 1: Auditar Rent Roll y T-12 para Fijar el NOI Real',
          content:
            'En nuestro edificio hipotético de **24 unidades a $2,800,000 ($116,667/unidad)**:\n- **Rent Roll:** 24 × $1,166.67/mes = **$336,000 GPI** (ver [Guía de Rent Roll](https://crecalculators.com/es/guides/rent-roll-template/)).\n- **T-12 Normalizado:** Vacancia del 5.0% (−$16,800) = **$319,200 EGI**; menos **$92,000 OpEx** (incluyendo 5% gestión = $15,960) = **$227,200 NOI** (ver [Guía T-12](https://crecalculators.com/es/guides/t12-operating-statement-noi-normalization/)).',
        },
        {
          title: 'Paso 2: Validar Precio con Cap Rate y Sensibilidad',
          content:
            'Cap Rate de entrada = `$227,200 ÷ $2,800,000 = 8.11%`. Verifique la sensibilidad del valor en la [Calculadora de Cap Rate](https://crecalculators.com/es/calculators/cap-rate/) y la [Guía de Cap Rates](https://crecalculators.com/es/guides/cap-rate-benchmarks-by-city/).',
        },
        {
          title: 'Paso 3: Dimensionar Deuda (LTV, DSCR, Debt Yield y BER)',
          content:
            'Bajo parámetros de [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) y el [OCC Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) al **6.50% / 25 años**:\n- **75% LTV:** `$2,100,000` ($170,152 servicio anual).\n- **DSCR:** `1.34x` (supera 1.25x).\n- **Debt Yield:** `10.82%` (en [Calculadora de Debt Yield](https://crecalculators.com/es/calculators/debt-yield/)).\n- **Break-Even Ratio:** `82.13%` (78.0% ocupación de equilibrio).',
        },
        {
          title: 'Paso 4: Retorno sobre Efectivo y Prueba de Estrés',
          content:
            'Capital total = `$756,000`; flujo neto = `$57,048` (**7.55% CoC**; ver [Cap Rate vs. Cash-on-Cash](https://crecalculators.com/es/guides/cap-rate-vs-cash-on-cash-return/)). Bajo estrés combinado (+100 pbs a 7.50% y 10% vacancia), el NOI cae a `$210,400`, el servicio sube a `$186,226` y el DSCR pasa a **1.13x**. Ejecute el modelo en [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/).',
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
        readTime: '7 min de leitura',
      },
      {
        slug: 't12-operating-statement-noi-normalization',
        title: 'Modelo de T-12 e Normalização do NOI (com Ponte Estabilizada)',
        description: 'Download gratuito em CSV para auditar despesas, remover ajustes do vendedor e projetar NOI estabilizado.',
        badge: 'Modelo Grátis',
        readTime: '8 min de leitura',
      },
      {
        slug: 'cap-rate-vs-cash-on-cash-return',
        title: 'Cap Rate vs. Retorno Cash-on-Cash: Quando Usar Cada Um',
        description: 'Compare um mesmo negócio de $2,8M à vista, com alavancagem positiva e sob estresse de juros.',
        badge: 'Métricas-Chave',
        readTime: '6 min de leitura',
      },
      {
        slug: 'how-to-underwrite-a-multifamily-deal',
        title: 'Como Analisar um Imóvel Multifamiliar de Ponta a Ponta',
        description: 'Estudo completo de 24 unidades: Rent Roll, T-12, Cap Rate, DSCR, Debt Yield e teste de estresse.',
        badge: 'Guia Pilar',
        readTime: '12 min de leitura',
      },
    ],
    rentRollTemplateGuide: {
      metaTitle: 'Modelo de Rent Roll Comercial e Guia de Auditoria (CSV)',
      metaDescription: 'Baixe grátis nosso modelo CSV de Rent Roll comercial sem cadastro, com exemplo de 12 unidades, loss-to-lease e alertas.',
      h1: 'Modelo de Rent Roll Comercial e Como Auditá-lo',
      subtitle: 'Baixe grátis nosso modelo CSV sem cadastro e aprenda a identificar contratos mês a mês, concessões, loss-to-lease e concentração de vencimentos.',
      sections: [
        {
          title: 'Colunas Essenciais em um Rent Roll Institucional',
          content:
            'Um Rent Roll estruturado conecta cada unidade física ao seu fluxo contratual real. Alinhado ao [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), deve registrar:\n\n- **Unidade / Área:** Vincula o inventário físico ao aluguel por unidade ou metro quadrado.\n- **Status de Ocupação:** Separa contratos anuais, mês a mês (MTM), avisos de saída e unidades vagas ou em reforma.\n- **Datas de Início e Término:** Evidencia concentração de renovações.\n- **Aluguel Contratual vs. Mercado e Concessões:** Isola o recebimento líquido real de descontos promocionais.',
        },
        {
          title: 'Exemplo Hipotético de 12 Unidades e 4 Sinais de Alerta',
          content:
            'Recorte hipotético compatível com nosso modelo CSV:\n\n| Unidade | Status | Vencimento | Aluguel Contrato | Aluguel Mercado | Verificação |\n|---|---|---|---|---|---|\n| 101 | Ocupada | 2026-12-31 | $1,250 | $1,300 | Contrato anual padrão |\n| 103 | Mês a mês (MTM) | MTM | $1,150 | $1,300 | **Alerta MTM:** maior risco de saída |\n| 104 | Vaga - Reforma | — | $0 | $1,300 | **Inoperante:** orçar CapEx antes |\n| 105 | Ocupada | 2027-04-30 | $1,525 | $1,550 | **Concessão $100/mês:** líquido $1,425 |\n| 107–108 | Ocupada | Jun 2027 | $1,545 méd | $1,550 | **Concentração:** vencem no mesmo trimestre |\n| 111 | Com aviso | 2026-11-30 | $1,675 | $1,725 | **Saída próxima:** projetar vacância |\n\nCruze sempre os valores com o T-12 na Calculadora de NOI e no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/).',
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
          title: 'Auditoria de um Demonstrativo T-12',
          content:
            'Seguindo o [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html), ajuste quatro pontos: 1) normalize a vacância para o padrão de mercado (ex.: 5,0%); 2) inclua taxa de administração profissional (4%–8% do EGI) se o vendedor fazia autogestão; 3) projete reavaliação de impostos prediais após a compra; e 4) considere reservas de reposição exigidas abaixo do NOI por programas como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf).',
        },
        {
          title: 'Ponte Hipotética: T-12 do Vendedor → NOI Atual → NOI Estabilizado',
          content:
            '| Rubrica | T-12 Vendedor (Real) | NOI Normalizado Atual | Ano 1 Estabilizado (Projetado) | Premissa |\n|---|---|---|---|---|\n| Receita Bruta Potencial | $336,000 | $336,000 | $346,080 | +3,0% crescimento rotulado |\n| Vacância e Inadimplência | −$6,720 (2,0%) | −$16,800 (5,0%) | −$17,304 (5,0%) | Vacância normalizada 5,0% |\n| **EGI** | **$329,280** | **$319,200** | **$328,776** | GPI menos vacância |\n| Despesas Operacionais (incl. 5% gestão) | −$76,040 | −$92,000 | −$94,760 | +$15,960 gestão; +3,0% inflação |\n| **NOI** | **$253,240** | **$227,200** | **$234,016** | Oferta baseada em $227,200 |\n| Reservas Reposição ($250/unid) | $0 | −$6,000 | −$6,000 | Dedução bancária abaixo do NOI |\n\nQuando não houver histórico contábil, combine com nosso guia [Como Estimar o NOI](https://crecalculators.com/pt/guides/how-to-estimate-noi/).',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        {
          question: 'Qual a diferença entre NOI atual e NOI estabilizado?',
          answer: 'O NOI atual reflete contratos vigentes e despesas normalizadas hoje; o NOI estabilizado projeta ganhos futuros com premissas explícitas.',
        },
        {
          question: 'Quais ajustes do vendedor devem ser rejeitados?',
          answer: 'Rejeite exclusões de reparos rotineiros ou a omissão de taxa de administração de mercado em imóveis autogeridos.',
        },
        {
          question: 'Reservas de reposição reduzem o NOI contábil?',
          answer: 'Não na contabilidade pura, mas credores institucionais como [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) as deduzem ao calcular o DSCR.',
        },
        {
          question: 'Como os impostos prediais afetam a normalização do T-12?',
          answer: 'A venda costuma disparar reavaliação fiscal para o novo preço de aquisição; ajuste o orçamento tributário ao valor de compra.',
        },
        {
          question: 'Por que um T-12 completo supera um trimestre anualizado?',
          answer: 'Um T-12 captura sazonalidade climática, renovações anuais de seguro e pagamentos semestrais de impostos.',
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
          title: 'Duas Métricas Complementares',
          content:
            '- **Cap Rate (`NOI ÷ Preço`):** Mede o retorno desalavancado do **imóvel**, ideal para comparar preços de oferta.\n- **Retorno sobre Caixa (`Fluxo Líquido ÷ Caixa Investido`):** Mede o retorno em caixa no 1º ano sobre **o capital desembolsado** após o serviço da dívida.',
        },
        {
          title: 'Mesmo Negócio de $2,8M em Três Cenários',
          content:
            'Com preço de **$2,800,000** e **NOI de $227,200** (**Cap Rate = 8,11%**):\n\n| Cenário | Dívida | Serviço Anual | Fluxo Líquido | Caixa Total | Cash-on-Cash |\n|---|---|---|---|---|---|\n| **1. À Vista (0% LTV)** | Sem dívida | $0 | $227,200 | $2,856,000 (incl. 2% custos) | **7,96%** |\n| **2. Alavancagem Positiva (75% LTV)** | $2,10M @ 6,50%, 25a | $170,152 | $57,048 | $756,000 | **7,55%** |\n| **3. Choque de Juros (75% LTV)** | $2,10M @ 8,50%, 25a | $202,917 | $24,283 | $756,000 | **3,21%** |\n\nPara analisar todo o horizonte até a venda, consulte também o guia [Cash-on-Cash vs. IRR](https://crecalculators.com/pt/guides/cash-on-cash-vs-irr/).',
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
          title: 'Etapa 1: Auditar Rent Roll e T-12 para Definir o NOI Real',
          content:
            'No nosso edifício hipotético de **24 unidades a $2,800,000 ($116,667/unidade)**:\n- **Rent Roll:** 24 × $1,166,67/mês = **$336,000 GPI** (veja [Guia de Rent Roll](https://crecalculators.com/pt/guides/rent-roll-template/)).\n- **T-12 Normalizado:** Vacância de 5,0% (−$16,800) = **$319,200 EGI**; menos **$92,000 OpEx** (incluindo 5% gestão = $15,960) = **$227,200 NOI** (veja [Guia T-12](https://crecalculators.com/pt/guides/t12-operating-statement-noi-normalization/)).',
        },
        {
          title: 'Etapa 2: Validar Preço com Cap Rate e Sensibilidade',
          content:
            'Cap Rate de entrada = `$227,200 ÷ $2,800,000 = 8,11%`. Teste a sensibilidade na [Calculadora de Cap Rate](https://crecalculators.com/pt/calculators/cap-rate/) e no [Guia de Padrões de Cap Rate](https://crecalculators.com/pt/guides/cap-rate-benchmarks-by-city/).',
        },
        {
          title: 'Etapa 3: Dimensionar Dívida (LTV, DSCR, Debt Yield e BER)',
          content:
            'Pelos parâmetros de [Freddie Mac Optigo®](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) e do [OCC Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) a **6,50% / 25 anos**:\n- **75% LTV:** `$2,100,000` ($170,152 serviço anual).\n- **DSCR:** `1,34x` (acima de 1,25x).\n- **Debt Yield:** `10,82%` (na [Calculadora de Debt Yield](https://crecalculators.com/pt/calculators/debt-yield/)).\n- **Break-Even Ratio:** `82,13%` (78,0% ocupação de equilíbrio).',
        },
        {
          title: 'Etapa 4: Retorno sobre Caixa e Teste de Estresse',
          content:
            'Capital total = `$756,000`; fluxo líquido = `$57,048` (**7,55% CoC**; veja [Cap Rate vs. Cash-on-Cash](https://crecalculators.com/pt/guides/cap-rate-vs-cash-on-cash-return/)). Sob estresse combinado (+100 bps para 7,50% e 10% vacância), o NOI cai para `$210,400`, o serviço sobe para `$186,226` e o DSCR recua para **1,13x**. Rode no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/).',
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
