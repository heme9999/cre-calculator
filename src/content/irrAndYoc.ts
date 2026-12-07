import { CalculatorPageContent } from './types';

export const irrByLocale: Record<'en' | 'zh' | 'es' | 'pt', CalculatorPageContent> = {
  en: {
    metaTitle: 'IRR Calculator — Commercial Real Estate 5-Year Return',
    metaDescription: 'Free CRE IRR calculator: enter initial equity, 5-year cash flows, and sale proceeds to compute Internal Rate of Return, total cash, and profit.',
    h1: 'Commercial Real Estate IRR Calculator',
    subtitle: 'Calculate 5-year Internal Rate of Return (IRR), total cash received, and total dollar profit across operating cash flows and exit sale proceeds.',
    whatIsTitle: 'What Is IRR and How to Read It Alongside Cash-on-Cash',
    whatIsContent:
      'IRR is the discount rate that makes the net present value of all cash flows equal to zero.\n\nUnlike single-year Cash-on-Cash Return, IRR captures the timing of every annual distribution plus your Year-5 sale proceeds in one annualized percentage. However, IRR does not replace Cash-on-Cash Return and does not capture total dollar proceeds on its own—an investment with a high IRR over a short hold can still earn fewer total dollars than a lower-IRR hold, so always read IRR alongside Cash-on-Cash Return and Total Profit.',
    formulaTitle: 'IRR Formula & Cash Flow Variables',
    formulaCode: 'NPV = Σ [CFt ÷ (1 + r)^t] = 0   (for t = 0, 1, 2, 3, 4, 5)',
    formulaVariables: [
      { label: 'NPV', desc: 'Net Present Value of all discounted cash inflows and outflows ($).' },
      { label: 'CF0 (−Initial Investment)', desc: 'Upfront equity outlay at t = 0 ($), entered as a positive amount and treated as a negative outflow.' },
      { label: 'CF1 – CF4 (Years 1–4)', desc: 'Annual pre-tax operating cash flow received at the end of each year ($).' },
      { label: 'CF5 + Sale Proceeds (Year 5)', desc: 'Year-5 operating cash flow plus net sale proceeds at exit ($).' },
      { label: 'r (IRR)', desc: 'Internal Rate of Return (%) solved iteratively so NPV equals zero.' },
    ],
    exampleTitle: 'Hypothetical Example: $100,000 Equity Investment Over 5 Years',
    exampleContent:
      'Hypothetical example (illustrative modeling inputs only):\n\n• Initial Investment (t = 0): $100,000\n• Annual Operating Cash Flows (Years 1–5): $8,000 per year\n• Net Sale Proceeds (End of Year 5): $120,000 (Year-5 total inflow = $8,000 + $120,000 = $128,000)\n\nArithmetic & Output:\n• Total Cash Received = ($8,000 × 4) + $128,000 = $160,000\n• Total Profit = $160,000 − $100,000 = $60,000\n• Solving NPV(r) = −$100,000 + $8,000/(1+r) + $8,000/(1+r)^2 + $8,000/(1+r)^3 + $8,000/(1+r)^4 + $128,000/(1+r)^5 = 0 yields IRR = 11.20% (11.1987%, NPV = $0.00).',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What cash flows are included in the IRR calculation?',
        answer: 'The IRR calculation includes your initial equity outlay at Year 0 (as a negative outflow), annual operating cash flows in Years 1 through 5, and net sale proceeds added to Year 5.',
      },
      {
        question: 'Why can an IRR calculation have no unique answer?',
        answer: 'When cash flows change sign more than once—for example, a negative capital call in Year 3 after positive Year 1–2 distributions—the NPV polynomial can cross zero multiple times, creating multiple IRRs or no unique real root.',
      },
      {
        question: 'How is IRR different from cash-on-cash return?',
        answer: 'Cash-on-Cash Return measures a single year’s cash flow divided by initial cash invested, ignoring future appreciation and loan paydown. IRR is a multi-year time-weighted discount rate that incorporates annual cash flows, timing, and exit sale proceeds.',
      },
      {
        question: 'What is the difference between Unlevered IRR and Levered IRR?',
        answer: 'Unlevered IRR models an all-cash acquisition without mortgage debt, isolating asset-level operating performance. Levered IRR deducts debt service each year and subtracts the remaining loan balance from exit proceeds, amplifying returns when borrowing costs sit below the asset’s unlevered yield.',
      },
      {
        question: 'How sensitive is 5-year IRR to Exit Cap Rate assumptions in Year 5?',
        answer: 'Because net sale proceeds often represent 60%–75% of total 5-year cash inflows, even a +50 bps expansion in the assumed Exit Cap Rate (e.g., 6.50% to 7.00%) can compress 5-year levered IRR by 150–250 bps.',
      },
      {
        question: 'Why should investors read Equity Multiple alongside IRR?',
        answer: 'Equity Multiple (Total Cash Received ÷ Initial Equity) measures total absolute wealth created regardless of hold length. A 1.60x Equity Multiple over 5 years ($160,000 ÷ $100,000) shows how many total dollars return to your pocket, preventing short-hold IRR distortions.',
      },
    ],
    relatedTitle: 'Related Return Tools & Guides',
    relatedCalculators: [
      { title: 'Cash-on-Cash Return Calculator', slug: 'cash-on-cash' },
      { title: 'IRR Glossary: Formula & Benchmarks', slug: '../glossary/irr' },
      { title: 'How to Underwrite a Multifamily Deal', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
      { title: 'Cap Rate vs. Cash-on-Cash Guide', slug: '../guides/cap-rate-vs-cash-on-cash-return' },
    ],
  },
  zh: {
    metaTitle: 'IRR 内部收益率计算器 — 商业地产 5 年回报测算',
    metaDescription: '免费商业地产 IRR 计算器：输入初始投入、第 1–5 年现金流与第 5 年卖出所得，即时计算内部收益率、总回款与总利润。',
    h1: '商业地产 IRR（内部收益率）计算器',
    subtitle: '结合首期出资、1–5 年经营现金流与第 5 年末卖出变现收入，准确测算 5 年期内部收益率 (IRR)、收回现金总额与总利润。',
    whatIsTitle: '什么是 IRR？为什么应结合 Cash-on-Cash 一起读？',
    whatIsContent:
      'IRR（内部收益率）是使所有现金流净现值（NPV）恰好等于零的折现率。\n\n与仅看单年的 Cash-on-Cash Return 不同，IRR 把每一年的现金分配时间价值以及第 5 年卖出收益合并为一个年化百分比。但 IRR 并不能替代 Cash-on-Cash，也无法单独反映总利润金额——短持有期项目可能 IRR 很高但赚到的绝对美元很少，因此务必将 IRR 与 Cash-on-Cash 及总利润并列评估。',
    formulaTitle: 'IRR 计算公式与现金流变量定义',
    formulaCode: 'NPV = Σ [CFt ÷ (1 + r)^t] = 0   (t = 0, 1, 2, 3, 4, 5)',
    formulaVariables: [
      { label: 'NPV（净现值）', desc: '全部折现后现金流入与流出的净现值总额（$）。' },
      { label: 'CF0（初始投入）', desc: '第 0 年投入的自有资金（$），按正数输入、建模为负向现金流出。' },
      { label: 'CF1 – CF4（第 1–4 年）', desc: '第 1 至第 4 年每年年末收到的税前经营现金流（$）。' },
      { label: 'CF5 + 卖出所得（第 5 年）', desc: '第 5 年经营现金流加上第 5 年末物业净卖出所得（$）。' },
      { label: 'r（IRR）', desc: '使 NPV 等于零的年化内部收益率（%）。' },
    ],
    exampleTitle: '假设算例（Hypothetical Example）：$100,000 初始投资 5 年演练',
    exampleContent:
      '假设算例（仅作教学演示）：\n\n• 初始投入 (t = 0)：$100,000\n• 第 1–5 年年度经营现金流：每年 $8,000\n• 第 5 年末卖出净所得：$120,000（第 5 年总流入 = $8,000 + $120,000 = $128,000）\n\n演算与结果：\n• 收回现金总额 = ($8,000 × 4) + $128,000 = $160,000\n• 总利润 = $160,000 − $100,000 = $60,000\n• 求解 NPV(r) = −$100,000 + $8,000/(1+r) + $8,000/(1+r)^2 + $8,000/(1+r)^3 + $8,000/(1+r)^4 + $128,000/(1+r)^5 = 0，得 IRR = 11.20%（精确值 11.1987%，NPV = $0.00）。',
    faqTitle: '常见问题',
    faqs: [
      {
        question: 'IRR 计算包含哪些现金流？',
        answer: 'IRR 计算涵盖第 0 年的初始自有资金流出（负值）、第 1 至第 5 年的年度经营现金流，以及计入第 5 年末的物业净卖出所得。',
      },
      {
        question: '为什么某些现金流序列没有唯一的 IRR 答案？',
        answer: '当现金流正负号改变超过一次（例如第 1–2 年为正，第 3 年出现大额追加出资为负）时，NPV 方程可能多次穿过零点，从而产生多个 IRR 或无唯一实数解。',
      },
      {
        question: 'IRR 与 Cash-on-Cash Return 有何不同？',
        answer: 'Cash-on-Cash 仅衡量单年税前现金流占初始投入的比例，不反映未来升值与卖出；IRR 则把多年现金流的时间分布与退出卖出变现统一折算为年化收益率。',
      },
      {
        question: '无杠杆 IRR（Unlevered）与有杠杆 IRR（Levered）有何区别？',
        answer: '无杠杆 IRR 假设全款收购、不计贷款，用于衡量物业自身基本面回报；有杠杆 IRR 扣除了每年还本付息与期末清偿剩余贷款本金，在正杠杆下放大收益率但同时放大下行风险。',
      },
      {
        question: '5 年期 IRR 对第 5 年退出 Cap Rate（Exit Cap Rate）有多敏感？',
        answer: '由于第 5 年末卖出净所得通常占总回款的 60%–75%，退出 Cap Rate 假设哪怕上调 +50 bps（例如从 6.50% 升至 7.00%），也可能把 5 年有杠杆 IRR 压低 150–250 bps。',
      },
      {
        question: '为什么评估 IRR 时必须同步看权益倍数（Equity Multiple）？',
        answer: '权益倍数（收回总现金 ÷ 初始自有资金）衡量绝对财富增值倍数。例如 5 年收回 $160,000 对应 1.60x 倍数，可避免短期高 IRR 但绝对利润偏低的误导。',
      },
    ],
    relatedTitle: '相关回报测算工具与指南',
    relatedCalculators: [
      { title: 'Cash-on-Cash 现金回报率计算器', slug: 'cash-on-cash' },
      { title: 'IRR 术语定义与行业基准', slug: '../glossary/irr' },
      { title: '多户住宅承销全流程指南', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
      { title: 'Cap Rate 与 Cash-on-Cash 对比指南', slug: '../guides/cap-rate-vs-cash-on-cash-return' },
    ],
  },
  es: {
    metaTitle: 'Calculadora de TIR (IRR) — Retorno Inmobiliario a 5 Años',
    metaDescription: 'Calculadora gratuita de TIR (IRR) comercial: ingrese inversión inicial, flujos de años 1–5 y venta final para obtener TIR, efectivo total y ganancia.',
    h1: 'Calculadora de TIR (IRR) Inmobiliaria Comercial',
    subtitle: 'Calcule la Tasa Interna de Retorno (IRR) a 5 años, el efectivo total recibido y la ganancia neta integrando flujos anuales y venta final.',
    whatIsTitle: '¿Qué Es la TIR (IRR) y Cómo Leerla Junto al Cash-on-Cash?',
    whatIsContent:
      'La TIR (IRR) es la tasa de descuento que hace que el valor presente neto (VAN) de todos los flujos de efectivo sea igual a cero.\n\nA diferencia del retorno Cash-on-Cash anual, la TIR captura el momento de cada distribución anual más el producto de la venta en el año 5. Sin embargo, la TIR no reemplaza al Cash-on-Cash ni refleja por sí sola el monto total en dólares: léala siempre junto con ambos indicadores.',
    formulaTitle: 'Fórmula de la TIR (IRR) y Variables',
    formulaCode: 'NPV = Σ [CFt ÷ (1 + r)^t] = 0   (t = 0, 1, 2, 3, 4, 5)',
    formulaVariables: [
      { label: 'NPV (VAN)', desc: 'Valor Presente Neto de todos los ingresos y egresos descontados ($).' },
      { label: 'CF0 (−Inversión Inicial)', desc: 'Capital inicial desembolsado en t = 0 ($), modelado como flujo negativo.' },
      { label: 'CF1 – CF4 (Años 1–4)', desc: 'Flujo operativo anual antes de impuestos recibido al cierre de cada año ($).' },
      { label: 'CF5 + Venta (Año 5)', desc: 'Flujo operativo del año 5 más el ingreso neto por venta al final del año 5 ($).' },
      { label: 'r (IRR / TIR)', desc: 'Tasa Interna de Retorno (%) que iguala el VAN a cero.' },
    ],
    exampleTitle: 'Ejemplo Hipotético: Inversión de $100,000 a 5 Años',
    exampleContent:
      'Ejemplo hipotético (fines ilustrativos):\n\n• Inversión Inicial (t = 0): $100,000\n• Flujos Operativos Anuales (Años 1–5): $8,000 por año\n• Producto Neto de Venta (Fin del Año 5): $120,000 (flujo total Año 5 = $8,000 + $120,000 = $128,000)\n\nResultados:\n• Efectivo Total Recibido = ($8,000 × 4) + $128,000 = $160,000\n• Ganancia Total = $160,000 − $100,000 = $60,000\n• Resolviendo NPV(r) = 0 se obtiene una TIR (IRR) = 11.20% (11.1987%, VAN = $0.00).',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      {
        question: '¿Qué flujos de efectivo se incluyen en el cálculo de la TIR (IRR)?',
        answer: 'Incluye el desembolso inicial de capital en el Año 0 (flujo negativo), los flujos operativos anuales de los Años 1 a 5 y el ingreso neto por venta añadido al Año 5.',
      },
      {
        question: '¿Por qué un cálculo de TIR (IRR) puede no tener una respuesta única?',
        answer: 'Cuando los flujos cambian de signo más de una vez —por ejemplo, una aportación negativa de capital en el Año 3 tras años positivos—, la curva del VAN puede cruzar cero varias veces y generar múltiples tasas o ninguna solución única.',
      },
      {
        question: '¿En qué se diferencia la TIR (IRR) del retorno Cash-on-Cash?',
        answer: 'El Cash-on-Cash mide el rendimiento en efectivo de un solo año sobre el capital aportado, sin considerar plusvalía ni amortización. La TIR descuenta todos los flujos multianuales incluyendo su calendario y la venta final.',
      },
      {
        question: '¿Cuál es la diferencia entre TIR sin apalancamiento y TIR apalancada?',
        answer: 'La TIR sin apalancamiento evalúa la compra al contado sin deuda; la TIR apalancada descuenta el servicio anual de deuda y el saldo hipotecario pagado al vender, amplificando tanto ganancias como riesgos.',
      },
      {
        question: '¿Qué tan sensible es la TIR a 5 años al Cap Rate de salida?',
        answer: 'Como el ingreso por venta suele representar entre el 60% y el 75% de las entradas totales, subir el Cap Rate de salida en apenas +50 pb puede reducir la TIR apalancada entre 150 y 250 pb.',
      },
      {
        question: '¿Por qué conviene leer el Múltiplo de Capital junto con la TIR?',
        answer: 'El Múltiplo de Capital (Efectivo Total ÷ Capital Inicial, por ejemplo 1.60x) mide el dinero absoluto devuelto al inversionista y evita sesgos por horizontes muy cortos.',
      },
    ],
    relatedTitle: 'Herramientas y Guías Relacionadas',
    relatedCalculators: [
      { title: 'Calculadora Cash-on-Cash', slug: 'cash-on-cash' },
      { title: 'Glosario de TIR (IRR): Fórmula y Referencias', slug: '../glossary/irr' },
      { title: 'Cómo Evaluar un Multifamiliar', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
      { title: 'Cap Rate vs. Cash-on-Cash', slug: '../guides/cap-rate-vs-cash-on-cash-return' },
    ],
  },
  pt: {
    metaTitle: 'Calculadora de TIR (IRR) — Retorno Imobiliário em 5 Anos',
    metaDescription: 'Calculadora gratuita de TIR (IRR) comercial: informe aporte inicial, fluxos dos anos 1–5 e venda final para obter TIR, caixa total e lucro.',
    h1: 'Calculadora de TIR (IRR) Imobiliária Comercial',
    subtitle: 'Calcule a Taxa Interna de Retorno (IRR) em 5 anos, o caixa total recebido e o lucro líquido combinando fluxos anuais e venda na saída.',
    whatIsTitle: 'O Que É TIR (IRR) e Como Ler Junto ao Cash-on-Cash?',
    whatIsContent:
      'A TIR (IRR) é a taxa de desconto que torna o valor presente líquido (VPL) de todos os fluxos de caixa igual a zero.\n\nDiferentemente do Cash-on-Cash anual, a TIR incorpora o calendário de cada distribuição anual mais o valor de venda no 5º ano. Ainda assim, a TIR não substitui o Cash-on-Cash nem expressa sozinha o lucro total em dólares: avalie sempre os três indicadores em conjunto.',
    formulaTitle: 'Fórmula da TIR (IRR) e Variáveis',
    formulaCode: 'NPV = Σ [CFt ÷ (1 + r)^t] = 0   (t = 0, 1, 2, 3, 4, 5)',
    formulaVariables: [
      { label: 'NPV (VPL)', desc: 'Valor Presente Líquido de todas as entradas e saídas descontadas ($).' },
      { label: 'CF0 (−Investimento Inicial)', desc: 'Aporte inicial de capital em t = 0 ($), tratado como saída negativa.' },
      { label: 'CF1 – CF4 (Anos 1–4)', desc: 'Fluxo operacional anual antes de impostos recebido ao fim de cada ano ($).' },
      { label: 'CF5 + Venda (Ano 5)', desc: 'Fluxo operacional do 5º ano somado ao produto líquido da venda no 5º ano ($).' },
      { label: 'r (IRR / TIR)', desc: 'Taxa Interna de Retorno (%) que zera o VPL.' },
    ],
    exampleTitle: 'Exemplo Hipotético: Investimento de $100,000 em 5 Anos',
    exampleContent:
      'Exemplo hipotético (fins ilustrativos):\n\n• Investimento Inicial (t = 0): $100,000\n• Fluxos Operacionais Anuais (Anos 1–5): $8,000 por ano\n• Produto Líquido da Venda (Fim do Ano 5): $120,000 (entrada total Ano 5 = $8,000 + $120,000 = $128,000)\n\nResultados:\n• Caixa Total Recebido = ($8,000 × 4) + $128,000 = $160,000\n• Lucro Total = $160,000 − $100,000 = $60,000\n• Resolvendo NPV(r) = 0 obtém-se TIR (IRR) = 11,20% (11,1987%, VPL = $0,00).',
    faqTitle: 'Perguntas Frequentes',
    faqs: [
      {
        question: 'Quais fluxos de caixa entram no cálculo da TIR (IRR)?',
        answer: 'Entram o aporte inicial de capital no Ano 0 (saída negativa), os fluxos operacionais anuais dos Anos 1 a 5 e o valor líquido de venda somado ao Ano 5.',
      },
      {
        question: 'Por que um cálculo de TIR (IRR) pode não ter resposta única?',
        answer: 'Quando os fluxos mudam de sinal mais de uma vez — por exemplo, uma chamada negativa de capital no Ano 3 após anos positivos —, a função VPL pode cruzar zero múltiplas vezes e gerar várias taxas ou nenhuma raiz única.',
      },
      {
        question: 'Qual a diferença entre TIR (IRR) e retorno Cash-on-Cash?',
        answer: 'O Cash-on-Cash mede o retorno em caixa de um único ano sobre o capital investido, ignorando valorização e amortização. A TIR desconta todos os fluxos plurianuais, considerando prazo e venda na saída.',
      },
      {
        question: 'Qual a diferença entre TIR desalavancada e TIR alavancada?',
        answer: 'A TIR desalavancada avalia a compra à vista sem dívida; a TIR alavancada deduz o serviço anual da dívida e a quitação do saldo devedor na venda, ampliando retornos e riscos.',
      },
      {
        question: 'Quão sensível é a TIR de 5 anos ao Cap Rate de saída?',
        answer: 'Como a receita líquida da venda costuma representar 60%–75% das entradas totais, elevar o Cap Rate de saída em +50 bps pode comprimir a TIR alavancada em 150–250 bps.',
      },
      {
        question: 'Por que ler o Múltiplo de Capital junto com a TIR?',
        answer: 'O Múltiplo de Capital (Caixa Total ÷ Capital Inicial, como 1,60x) mostra quantos dólares retornam ao bolso, evitando distorções de prazos curtos.',
      },
    ],
    relatedTitle: 'Ferramentas e Guias Relacionados',
    relatedCalculators: [
      { title: 'Calculadora Cash-on-Cash', slug: 'cash-on-cash' },
      { title: 'Glossário de TIR (IRR): Fórmula e Referências', slug: '../glossary/irr' },
      { title: 'Como Analisar um Multifamiliar', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
      { title: 'Cap Rate vs. Cash-on-Cash', slug: '../guides/cap-rate-vs-cash-on-cash-return' },
    ],
  },
};

export const yieldOnCostByLocale: Record<'en' | 'zh' | 'es' | 'pt', CalculatorPageContent> = {
  en: {
    metaTitle: 'Yield on Cost Calculator — Development & Value-Add Spread',
    metaDescription: 'Free CRE Yield on Cost calculator: sum acquisition, renovation CapEx, and carry costs against stabilized NOI, and compare spread vs market cap rate.',
    h1: 'Yield on Cost Calculator',
    subtitle: 'Measure stabilized Net Operating Income against your all-in project cost basis and evaluate development or value-add spread over market cap rate.',
    whatIsTitle: 'What Is Yield on Cost and How It Differs From Market Cap Rate',
    whatIsContent:
      'Yield on cost is stabilized NOI divided by total project cost.\n\nWhile Market Cap Rate measures the market’s yield on current stabilized value, Yield on Cost measures the projected yield on YOUR all-in cost basis (acquisition plus renovation CapEx and carry costs). When Yield on Cost exceeds the prevailing Market Cap Rate, that positive development spread is compensation for construction, lease-up, and execution risk—not a guaranteed profit.',
    formulaTitle: 'Yield on Cost & Development Spread Formulas',
    formulaCode:
      'Total Project Cost = Acquisition Cost + Capital Expenditure / Renovation + Carry / Other Costs\nYield on Cost (%) = (Stabilized Annual NOI ÷ Total Project Cost) × 100\nDevelopment Spread (pp) = Yield on Cost (%) − Market Cap Rate (%)',
    formulaVariables: [
      { label: 'Stabilized Annual NOI', desc: 'Projected 12-month Net Operating Income after renovation and lease-up ($).' },
      { label: 'Acquisition Cost', desc: 'Initial purchase price of the property or land ($).' },
      { label: 'Capital Expenditure / Renovation', desc: 'Hard and soft renovation or construction budget ($).' },
      { label: 'Carry / Other Costs', desc: 'Closing costs, interest carry, and lease-up operating deficits ($).' },
      { label: 'Market Cap Rate (Optional)', desc: 'Current market capitalization rate for comparable stabilized assets (%).' },
    ],
    exampleTitle: 'Hypothetical Example: $3,000,000 Value-Add Basis vs. 6.50% Market Cap Rate',
    exampleContent:
      'Hypothetical example (illustrative modeling inputs only):\n\n• Stabilized Annual NOI: $240,000\n• Acquisition Cost: $2,200,000 + Capital Expenditure / Renovation: $650,000 + Carry / Other Costs: $150,000 = Total Project Cost: $3,000,000\n\nArithmetic & Output:\n• Yield on Cost = $240,000 ÷ $3,000,000 = 8.00%\n• If Market Cap Rate = 6.50%, Development Spread = 8.00% − 6.50% = +1.50 percentage points (+150 bps).',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What counts as total project cost?',
        answer: 'Total project cost includes the acquisition purchase price, all hard and soft renovation or construction capital expenditures, and carry or other transaction costs incurred until stabilization.',
      },
      {
        question: 'How is yield on cost different from cap rate?',
        answer: 'Market Cap Rate divides stabilized NOI by current market value or purchase price alone. Yield on Cost divides projected stabilized NOI by your total all-in project cost (purchase plus CapEx and carry), making it the key metric for value-add and ground-up deals.',
      },
      {
        question: 'What Development Spread do sponsors typically screen for?',
        answer: 'Most value-add sponsors and construction lenders target a positive Development Spread (Yield on Cost minus Exit Cap Rate) of +125 to +200 basis points to compensate for construction cost risk, lease-up timing, and interest-rate movement.',
      },
      {
        question: 'Why does excluding interest carry or lease-up deficits overstate Yield on Cost?',
        answer: 'During heavy renovations or ground-up construction, debt interest, property taxes, insurance, and operating shortfalls accumulate before stabilized rent begins. Leaving those carry costs out of the denominator artificially inflates YoC.',
      },
      {
        question: 'How do construction overruns and exit cap-rate expansion erode value-add profit?',
        answer: 'A 15% construction overrun raises total project cost (shrinking YoC), while a +50 bps higher Exit Cap Rate reduces stabilized resale value. Testing both shocks together confirms whether your +150 bps spread can absorb real-world execution friction.',
      },
    ],
    relatedTitle: 'Related Valuation Tools & Guides',
    relatedCalculators: [
      { title: 'NOI Calculator', slug: 'noi' },
      { title: 'Cap Rate Calculator', slug: 'cap-rate' },
      { title: 'How to Underwrite a Multifamily Deal', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
    ],
  },
  zh: {
    metaTitle: 'Yield on Cost 成本收益率计算器 — 增值改造利差测算',
    metaDescription: '免费商业地产 Yield on Cost 计算器：汇总买价、翻新 CapEx 与持有成本并对比稳定后 NOI，测算相对市场 Cap Rate 的利差。',
    h1: '商业地产 Yield on Cost（成本收益率）计算器',
    subtitle: '汇总收购价、翻新改造成本与持有费用，测算稳定后 NOI 相对于总项目成本的收益率，并对比市场 Cap Rate 利差。',
    whatIsTitle: '什么是 Yield on Cost？它与市场 Cap Rate 有何区别？',
    whatIsContent:
      'Yield on Cost（成本收益率）等于稳定期年 NOI 除以总项目成本。\n\n市场 Cap Rate 反映的是市场按当前成交通价衡量的收益率，而 Yield on Cost 衡量的是您个人全口径总成本（买价 + 翻新资本支出 + 持有期费用）上的预期收益率。二者之间的正利差是对您承担施工、招租与执行风险的补偿，而非必然锁定的无风险利润。',
    formulaTitle: '计算公式与输入变量定义',
    formulaCode:
      '总项目成本 = 收购成本 + 资本开支 / 翻新预算 + 持有 / 其他费用\nYield on Cost (%) = (稳定期年 NOI ÷ 总项目成本) × 100\n开发利差 (百分点) = Yield on Cost (%) − 市场 Cap Rate (%)',
    formulaVariables: [
      { label: '稳定期年 NOI', desc: '改造与招租完成后的年度净营业收入预测（$）。' },
      { label: '收购成本', desc: '物业或土地的初始购买价格（$）。' },
      { label: '资本开支 / 翻新预算', desc: '硬装、软装及工程改造总预算（$）。' },
      { label: '持有 / 其他费用', desc: '过户费用、建设期利息及招租过渡亏损（$）。' },
      { label: '市场 Cap Rate（可选）', desc: '同区可比稳定物业的当前市场资本化率（%）。' },
    ],
    exampleTitle: '假设算例（Hypothetical Example）：$3,000,000 总成本对比 6.50% 市场 Cap Rate',
    exampleContent:
      '假设算例（仅作教学演示）：\n\n• 稳定期年 NOI：$240,000\n• 收购成本：$2,200,000 + 翻新资本开支：$650,000 + 持有/其他费用：$150,000 = 总项目成本：$3,000,000\n\n演算与结果：\n• Yield on Cost = $240,000 ÷ $3,000,000 = 8.00%\n• 若市场 Cap Rate 为 6.50%，开发利差 = 8.00% − 6.50% = +1.50 个百分点（+150 bps）。',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '总项目成本（Total Project Cost）包含哪些费用？',
        answer: '总项目成本包括初始收购价格、全部工程与翻新资本支出（CapEx），以及项目达到稳定出租状态前发生的过户、融资利息与持有费用。',
      },
      {
        question: 'Yield on Cost 与 Cap Rate 有什么区别？',
        answer: '市场 Cap Rate 用稳定 NOI 除以当前市场价格或买价；Yield on Cost 则用预计稳定 NOI 除以您的全部总成本（买价 + 翻新 + 持有费），专门用于评估增值改造与新建开发项目。',
      },
      {
        question: '开发商与翻新发起人通常要求多少开发利差（Development Spread）？',
        answer: '多数增值改造项目与建设贷银行会以 +125 至 +200 个基点（YoC 减退出 Cap Rate）作为可行性安全边际，以覆盖工程超支与招租周期风险。',
      },
      {
        question: '为什么漏算建设期利息或招租期亏损会高估 Yield on Cost？',
        answer: '在改造或施工期间，利息支出、房产税、保险与空置期净亏损都会形成真实资金沉淀；若不计入分母总成本，会虚增 YoC 并误判利润空间。',
      },
      {
        question: '工程超支与退出 Cap Rate 上行如何侵蚀改造成果？',
        answer: '造价超支会推高总成本（压低 YoC），而退出 Cap Rate 上行 +50 bps 会直接压低稳定后估值。同步测试两项冲击可验证利差是否足够抗风险。',
      },
    ],
    relatedTitle: '相关估值工具与指南',
    relatedCalculators: [
      { title: 'NOI 净营业收入计算器', slug: 'noi' },
      { title: 'Cap Rate 资本化率计算器', slug: 'cap-rate' },
      { title: '多户住宅承销全流程指南', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
    ],
  },
  es: {
    metaTitle: 'Calculadora de Yield on Cost — Margen sobre Costo Total',
    metaDescription: 'Calculadora gratuita de Yield on Cost: sume adquisición, CapEx de renovación y costos de mantenimiento frente al NOI estabilizado.',
    h1: 'Calculadora de Yield on Cost (Rendimiento sobre Costo)',
    subtitle: 'Compare el NOI estabilizado frente al costo total del proyecto y evalúe el diferencial frente al Cap Rate de mercado.',
    whatIsTitle: '¿Qué Es el Yield on Cost y En Qué Se Diferencia del Cap Rate?',
    whatIsContent:
      'El Yield on Cost es el NOI estabilizado dividido entre el costo total del proyecto.\n\nMientras el Cap Rate de mercado mide el rendimiento sobre el valor de mercado actual, el Yield on Cost mide el rendimiento proyectado sobre SU base total de costo (compra más CapEx de renovación y costos de mantenimiento). Ese diferencial compensa el riesgo de obra y comercialización; no es una ganancia garantizada.',
    formulaTitle: 'Fórmulas de Yield on Cost y Diferencial',
    formulaCode:
      'Costo Total del Proyecto = Adquisición + CapEx / Renovación + Costos de Mantenimiento\nYield on Cost (%) = (NOI Anual Estabilizado ÷ Costo Total) × 100\nDiferencial (pp) = Yield on Cost (%) − Cap Rate de Mercado (%)',
    formulaVariables: [
      { label: 'NOI Anual Estabilizado', desc: 'Ingreso Operativo Neto anual proyectado tras la renovación y estabilización ($).' },
      { label: 'Costo de Adquisición', desc: 'Precio de compra inicial del inmueble o terreno ($).' },
      { label: 'CapEx / Renovación', desc: 'Presupuesto de obra, mejoras de capital y equipamiento ($).' },
      { label: 'Costos de Mantenimiento / Otros', desc: 'Cierre, intereses durante obra y déficits de arrendamiento ($).' },
      { label: 'Cap Rate de Mercado (Opcional)', desc: 'Cap Rate vigente de activos estabilizados comparables (%).' },
    ],
    exampleTitle: 'Ejemplo Hipotético: Costo Total de $3,000,000 vs. Cap Rate del 6.50%',
    exampleContent:
      'Ejemplo hipotético (fines ilustrativos):\n\n• NOI Anual Estabilizado: $240,000\n• Adquisición: $2,200,000 + Renovación CapEx: $650,000 + Mantenimiento/Otros: $150,000 = Costo Total: $3,000,000\n\nResultados:\n• Yield on Cost = $240,000 ÷ $3,000,000 = 8.00%\n• Con un Cap Rate de mercado del 6.50%, el diferencial es 8.00% − 6.50% = +1.50 puntos porcentuales.',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      {
        question: '¿Qué se incluye en el costo total del proyecto?',
        answer: 'Incluye el precio de adquisición, todas las inversiones de capital (CapEx) en obra o renovación y los gastos de cierre, financiamiento y tenencia hasta la estabilización.',
      },
      {
        question: '¿En qué se diferencia el Yield on Cost del Cap Rate?',
        answer: 'El Cap Rate divide el NOI entre el valor de mercado o precio de compra actual. El Yield on Cost divide el NOI estabilizado proyectado entre su costo total acumulado, midiendo el rendimiento de proyectos de valor agregado.',
      },
      {
        question: '¿Qué diferencial de desarrollo suelen exigir los promotores?',
        answer: 'La mayoría de los promotores y bancos buscan un diferencial (Yield on Cost menos Cap Rate de salida) de +125 a +200 puntos base para compensar riesgos de obra y arrendamiento.',
      },
      {
        question: '¿Por qué omitir intereses de obra o déficits iniciales sobreestima el Yield on Cost?',
        answer: 'Los intereses, impuestos y déficits operativos durante la obra forman parte del costo real; excluirlos del denominador infla artificialmente el YoC.',
      },
      {
        question: '¿Cómo erosionan los sobrecostos y un Cap Rate de salida más alto la ganancia?',
        answer: 'Los sobrecostos elevan el costo total y reducen el YoC, mientras un Cap Rate de salida +50 pb mayor recorta el valor final del activo estabilizado.',
      },
    ],
    relatedTitle: 'Herramientas y Guías Relacionadas',
    relatedCalculators: [
      { title: 'Calculadora de NOI', slug: 'noi' },
      { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
      { title: 'Cómo Evaluar un Multifamiliar', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
    ],
  },
  pt: {
    metaTitle: 'Calculadora de Yield on Cost — Spread sobre Custo Total',
    metaDescription: 'Calculadora gratuita de Yield on Cost: some aquisição, CapEx de reforma e custos de carregamento frente ao NOI estabilizado.',
    h1: 'Calculadora de Yield on Cost (Retorno sobre o Custo)',
    subtitle: 'Compare o NOI estabilizado com o custo total do projeto e avalie o spread sobre o Cap Rate de mercado.',
    whatIsTitle: 'O Que É Yield on Cost e Como Difere do Cap Rate de Mercado?',
    whatIsContent:
      'O Yield on Cost é o NOI estabilizado dividido pelo custo total do projeto.\n\nEnquanto o Cap Rate de mercado mede o retorno sobre o valor atual de mercado, o Yield on Cost mede o retorno projetado sobre a SUA base total de custo (aquisição mais CapEx de reforma e custos de carregamento). Esse spread remunera o risco de execução e locação — não representa lucro garantido.',
    formulaTitle: 'Fórmulas de Yield on Cost e Spread',
    formulaCode:
      'Custo Total do Projeto = Aquisição + CapEx / Reforma + Custos de Carregamento\nYield on Cost (%) = (NOI Anual Estabilizado ÷ Custo Total) × 100\nSpread (pp) = Yield on Cost (%) − Cap Rate de Mercado (%)',
    formulaVariables: [
      { label: 'NOI Anual Estabilizado', desc: 'Receita Operacional Líquida anual projetada após reforma e estabilização ($).' },
      { label: 'Custo de Aquisição', desc: 'Preço inicial de compra do imóvel ou terreno ($).' },
      { label: 'CapEx / Reforma', desc: 'Orçamento de obras e melhorias de capital ($).' },
      { label: 'Custos de Carregamento / Outros', desc: 'Fechamento, juros de obra e déficits até estabilizar ($).' },
      { label: 'Cap Rate de Mercado (Opcional)', desc: 'Cap Rate vigente de ativos estabilizados comparáveis (%).' },
    ],
    exampleTitle: 'Exemplo Hipotético: Custo Total de $3,000,000 vs. Cap Rate de 6,50%',
    exampleContent:
      'Exemplo hipotético (fins ilustrativos):\n\n• NOI Anual Estabilizado: $240,000\n• Aquisição: $2,200,000 + Reforma CapEx: $650,000 + Carregamento/Outros: $150,000 = Custo Total: $3,000,000\n\nResultados:\n• Yield on Cost = $240,000 ÷ $3,000,000 = 8,00%\n• Com Cap Rate de mercado de 6,50%, o spread é 8,00% − 6,50% = +1,50 pontos percentuais.',
    faqTitle: 'Perguntas Frequentes',
    faqs: [
      {
        question: 'O que entra no custo total do projeto?',
        answer: 'Inclui o preço de aquisição, todos os investimentos de capital (CapEx) em obras ou reformas e os custos de fechamento, juros e carregamento até a estabilização.',
      },
      {
        question: 'Qual a diferença entre Yield on Cost e Cap Rate?',
        answer: 'O Cap Rate divide o NOI pelo valor atual de mercado ou preço de compra. O Yield on Cost divide o NOI estabilizado projetado pelo custo total acumulado, avaliando projetos de reforma ou desenvolvimento.',
      },
      {
        question: 'Qual spread de desenvolvimento os patrocinadores costumam exigir?',
        answer: 'Em geral busca-se um spread positivo (Yield on Cost menos Cap Rate de saída) de +125 a +200 bps para remunerar o risco de obra, locação e juros.',
      },
      {
        question: 'Por que excluir juros de obra ou déficits de locação superestima o Yield on Cost?',
        answer: 'Juros, impostos e déficits operacionais durante a reforma aumentam o desembolso real; deixá-los fora do denominador infla artificialmente o YoC.',
      },
      {
        question: 'Como estouros de obra e alta no Cap Rate de saída reduzem o lucro?',
        answer: 'Estouros de orçamento elevam o custo total (reduzindo o YoC), enquanto +50 bps no Cap Rate de saída reduzem o valor de revenda do ativo estabilizado.',
      },
    ],
    relatedTitle: 'Ferramentas e Guias Relacionados',
    relatedCalculators: [
      { title: 'Calculadora de NOI', slug: 'noi' },
      { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
      { title: 'Como Analisar um Multifamiliar', slug: '../guides/how-to-underwrite-a-multifamily-deal' },
    ],
  },
};
