import type { GlossaryTerm } from './glossary';

export type Round3GlossarySlug = 'cash-on-cash' | 'yield-on-cost' | '1031-exchange' | 'lease-vs-buy';

export const round3GlossaryByLocale: Record<'en' | 'zh' | 'es' | 'pt', Record<Round3GlossarySlug, GlossaryTerm>> = {
  en: {
    'cash-on-cash': {
      slug: 'cash-on-cash',
      term: 'Cash-on-Cash',
      fullName: 'Cash-on-Cash Return (CoC)',
      metaTitle: 'What is Cash-on-Cash Return? Formula & Example | CRE',
      metaDescription: 'Learn Cash-on-Cash Return (CoC) in commercial real estate: formula, worked 24-unit example, and free Cash-on-Cash calculator.',
      h1: 'Cash-on-Cash Return (CoC): Definition, Formula & Worked Example',
      shortDefinition:
        'Cash-on-Cash Return measures annual pre-tax cash flow divided by total actual cash invested (down payment, closing costs, and upfront capex).',
      fullDefinition:
        'In leveraged commercial real estate acquisitions, Cash-on-Cash Return (also called the equity dividend rate) isolates the annual pre-tax cash yield earned specifically on the equity dollars an investor writes a check for at closing. Unlike Cap Rate—which assumes an all-cash purchase and ignores loan terms—Cash-on-Cash Return incorporates senior debt service, loan-to-value (LTV), interest rate, and amortization schedule. Because it focuses strictly on Year-1 or stabilized annual cash flow rather than multi-year appreciation or principal paydown, investors pair it with IRR when comparing stabilized income deals against value-add projects.',
      whyItMatters:
        'Two properties with identical 8.11% Cap Rates can produce dramatically different equity returns depending on financing. When borrowing costs sit below the Cap Rate, positive leverage lifts Cash-on-Cash Return above Cap Rate; when debt costs exceed the Cap Rate (negative leverage), Cash-on-Cash drops below the unlevered yield.',
      formula: 'Cash-on-Cash Return = ((Annual NOI − Annual Debt Service) ÷ Total Cash Invested) × 100%',
      variables: [
        { name: 'Annual NOI', desc: 'Effective Gross Income minus normalized operating expenses before debt service.' },
        { name: 'Annual Debt Service', desc: 'Twelve months of scheduled principal and interest payments on all property loans.' },
        { name: 'Total Cash Invested', desc: 'Down payment plus loan/closing costs, legal fees, and immediate upfront renovation reserves.' },
      ],
      example: {
        title: 'Worked Example: $2.8M 24-Unit Multifamily',
        scenario: 'A $2,800,000 apartment building generates $227,200 NOI. A 75% LTV loan ($2,100,000 at 6.50%, 25-year amortization) carries $170,152 annual debt service. Down payment ($700,000) plus $56,000 closing costs equals $756,000 cash invested.',
        calculation: '($227,200 − $170,152) ÷ $756,000 = $57,048 ÷ $756,000 = 7.55%',
        interpretation: 'The investor earns a 7.55% Year-1 pre-tax cash yield on $756,000 equity, slightly below the 8.11% unlevered Cap Rate due to 25-year principal amortization.',
      },
      benchmarks: [
        '6.0%–8.0%: Typical stabilized core-plus multifamily Year-1 Cash-on-Cash target.',
        '8.0%–11.0%+: Value-add commercial or higher-leverage retail/industrial screening target.',
        'Negative CoC: Signals negative leverage or lease-up cash burn requiring upfront reserves.',
      ],
      calculatorCta: {
        title: 'Calculate Cash-on-Cash Return & Leverage Impact',
        desc: 'Model pre-tax cash flow, total cash invested, and positive vs. negative leverage in your browser.',
        url: 'calculators/cash-on-cash',
        anchorText: 'Launch Free Cash-on-Cash Calculator',
      },
      faqs: [
        {
          question: 'What is the difference between Cap Rate and Cash-on-Cash Return?',
          answer: 'Cap Rate (NOI ÷ Price) ignores debt and measures unlevered property yield. Cash-on-Cash Return ((NOI − Debt Service) ÷ Total Cash Invested) measures actual pre-tax cash yield on your equity after loan payments.',
        },
        {
          question: 'Does Cash-on-Cash Return include property appreciation or tax benefits?',
          answer: 'No. Cash-on-Cash measures only before-tax annual operating cash flow divided by cash invested. Use IRR to capture multi-year appreciation, loan paydown, and sale proceeds.',
        },
      ],
    },
    'yield-on-cost': {
      slug: 'yield-on-cost',
      term: 'Yield on Cost',
      fullName: 'Yield on Cost (YoC) / Development Yield',
      metaTitle: 'What is Yield on Cost (YoC)? Formula & Spread | CRE',
      metaDescription: 'Understand Yield on Cost (YoC) in commercial real estate development and value-add deals: formula, development spread, and free YoC calculator.',
      h1: 'Yield on Cost (YoC): Definition, Development Spread & Calculator',
      shortDefinition:
        'Yield on Cost (YoC) measures stabilized annual Net Operating Income divided by the all-in cost to acquire, build, or renovate a property.',
      fullDefinition:
        'Yield on Cost—often called Development Yield or Return on Cost—is the primary feasibility metric for ground-up commercial developments and heavy value-add renovations. Rather than dividing NOI by an asking price, YoC divides projected stabilized Year-1 NOI by total project cost (land or initial purchase price, hard construction costs, soft architectural/permitting fees, and construction-period carry). Developers compare YoC directly against prevailing market Exit Cap Rates: the difference (YoC minus Exit Cap Rate) is the Development Spread, which compensates the sponsor for construction, lease-up, and market-timing risk.',
      whyItMatters:
        'If a project delivers a 6.25% Yield on Cost in a market where stabilized assets trade at a 6.25% Cap Rate, the developer takes two years of construction risk for zero value creation. Most institutional sponsors target at least +125 to +200 basis points of Development Spread above the Exit Cap Rate.',
      formula: 'Yield on Cost = (Stabilized Annual NOI ÷ Total All-In Project Cost) × 100%',
      variables: [
        { name: 'Stabilized Annual NOI', desc: 'Projected annual NOI once construction finishes and occupancy reaches stabilized market levels (e.g., 93%–95%).' },
        { name: 'Total Project Cost', desc: 'Land or acquisition price plus hard construction, soft costs, tenant improvements, and interest carry.' },
      ],
      example: {
        title: 'Worked Example: Value-Add Multifamily Renovation',
        scenario: 'An investor acquires an older building for $2,200,000 and invests $400,000 in unit renovations and soft costs ($2,600,000 all-in cost). Stabilized annual NOI reaches $208,000, and market Exit Cap Rate is 6.50%.',
        calculation: 'YoC = $208,000 ÷ $2,600,000 = 8.00% | Development Spread = 8.00% − 6.50% = +150 bps',
        interpretation: 'At an 8.00% YoC vs. a 6.50% Exit Cap Rate, the stabilized property is worth ~$3,200,000 ($208,000 ÷ 6.50%), creating $600,000 in gross equity value above cost.',
      },
      benchmarks: [
        '+125 to +200 bps spread over Exit Cap Rate: Typical minimum feasibility margin for value-add or ground-up CRE.',
        'Below +75 bps spread: Thin margin; small construction overruns or cap-rate expansion can erase equity profit.',
      ],
      calculatorCta: {
        title: 'Calculate Yield on Cost & Development Spread',
        desc: 'Benchmark stabilized NOI against all-in project cost and exit cap rates instantly.',
        url: 'calculators/yield-on-cost',
        anchorText: 'Launch Free Yield on Cost Calculator',
      },
      faqs: [
        {
          question: 'How does Yield on Cost differ from Going-In Cap Rate?',
          answer: 'Going-In Cap Rate divides Day-1 NOI by purchase price. Yield on Cost divides post-renovation or post-construction stabilized NOI by total all-in project cost.',
        },
        {
          question: 'What is a healthy Development Spread (YoC minus Exit Cap Rate)?',
          answer: 'Most developers and construction lenders look for +125 to +200 basis points of spread above market exit cap rates to justify execution and lease-up risk.',
        },
      ],
    },
    '1031-exchange': {
      slug: '1031-exchange',
      term: '1031 Exchange',
      fullName: 'IRS Section 1031 Like-Kind Exchange',
      metaTitle: 'What is a 1031 Exchange? 45/180-Day Rules | CRE Glossary',
      metaDescription: 'Learn how an IRS Section 1031 Like-Kind Exchange defers capital gains taxes in commercial real estate, including the 45-day and 180-day deadlines.',
      h1: '1031 Exchange: Definition, 45/180-Day Rules & Boot Explained',
      shortDefinition:
        'An IRS Section 1031 Like-Kind Exchange allows real estate investors to defer federal capital gains and depreciation-recapture taxes by reinvesting sale proceeds into qualifying replacement property.',
      fullDefinition:
        'Under Internal Revenue Code Section 1031 (as modified by the 2017 Tax Cuts and Jobs Act), real property held for productive use in a trade or business or for investment can be exchanged for other "like-kind" U.S. real property without triggering immediate capital gains or Section 1250 depreciation-recapture taxes. Any commercial, multifamily, industrial, retail, or raw investment land in the United States is generally like-kind to any other U.S. investment real estate. To preserve 100% tax deferral, a Qualified Intermediary (QI) must hold the sale proceeds between closings, and the investor must trade equal-or-up in both property value and debt/equity.',
      whyItMatters:
        'Deferring 20%–35%+ in combined federal and state capital gains and depreciation-recapture taxes lets CRE investors compound 100% of their gross equity into larger, higher-yielding assets rather than losing a quarter of their net worth on every portfolio trade.',
      formula: 'Taxable Boot = Cash Retained + Net Mortgage Relief (Debt Sold − Debt Replaced)',
      variables: [
        { name: '45-Day Identification Window', desc: 'Calendar days from relinquished closing to formally identify up to 3 (or 200% rule) replacement properties in writing.' },
        { name: '180-Day Exchange Period', desc: 'Calendar days from relinquished closing (or tax return due date, if earlier) to close on the replacement property.' },
        { name: 'Boot (Taxable Portion)', desc: 'Any cash not reinvested or net reduction in mortgage debt, which becomes taxable up to the realized gain.' },
      ],
      example: {
        title: 'Worked Example: Trading Up Without Boot',
        scenario: 'An investor sells a small retail asset for $1,500,000 (adjusted basis $900,000, existing loan $700,000) and uses a Qualified Intermediary to acquire a $2,100,000 multifamily property.',
        calculation: 'Minimum Replacement Price ≥ $1,500,000 | Minimum Replacement Debt ≥ $700,000 | Reinvested Equity = $800,000',
        interpretation: 'Because the investor trades up in value ($2.1M vs. $1.5M) and replaces at least $700,000 of debt, taxable boot is $0 and the $600,000 capital gain is deferred.',
      },
      benchmarks: [
        'Day 45 & Day 180: Strict statutory calendar deadlines with no extensions for weekends or holidays.',
        '3-Property Rule: Most common identification method—name up to three replacement candidates regardless of value.',
      ],
      calculatorCta: {
        title: 'Model 1031 Exchange Equity, Debt & Tax Deferral',
        desc: 'Check capital gains exposure, required replacement value, and potential taxable boot.',
        url: 'calculators/1031-exchange',
        anchorText: 'Launch Free 1031 Exchange Calculator',
      },
      faqs: [
        {
          question: 'Can I touch the sale proceeds before buying the replacement property?',
          answer: 'No. Constructive receipt of sale proceeds disqualifies the 1031 exchange. A Qualified Intermediary must hold the funds in escrow from the first closing until the replacement closing.',
        },
        {
          question: 'What happens if my new loan is smaller than my old loan?',
          answer: 'Unless you add fresh cash out of pocket to offset the loan reduction, the net debt relief is treated as "mortgage boot" and may be taxed.',
        },
      ],
    },
    'lease-vs-buy': {
      slug: 'lease-vs-buy',
      term: 'Lease vs. Buy',
      fullName: 'Commercial Lease vs. Buy Analysis',
      metaTitle: 'Commercial Lease vs. Buy Analysis: NPV & Break-Even | CRE',
      metaDescription: 'Compare leasing vs. buying commercial real estate for your business: after-tax cash outflows, mortgage amortization, and break-even holding period.',
      h1: 'Commercial Lease vs. Buy: Net Present Value & Holding Period Analysis',
      shortDefinition:
        'A Lease vs. Buy analysis compares the total after-tax cost of leasing commercial space against the net cost of purchasing, financing, operating, and eventually selling the property.',
      fullDefinition:
        'Owner-occupants—such as medical practices, logistics operators, manufacturers, and growing offices—frequently face the capital-allocation decision of whether to renew a commercial lease or purchase a building using an SBA 504, SBA 7(a), or conventional commercial mortgage. A rigorous Lease vs. Buy model evaluates two competing cash-flow streams over a 5-to-15-year horizon: (1) annual lease rent, NNN operating pass-throughs, and annual escalations (typically 2.5%–3.5%/year), versus (2) down payment opportunity cost, mortgage principal and interest, property taxes, maintenance reserves, depreciation tax shields, equity buildup from loan paydown, and estimated net sale proceeds at exit.',
      whyItMatters:
        'Buying typically requires higher upfront cash (10%–25% down payment plus closing costs) and ties up working capital, but fixes occupancy costs and builds long-term equity. Leasing preserves liquidity for core business growth yet exposes the company to uncapped rent resets at lease expiration.',
      formula: 'Net Buy Advantage = PV(After-Tax Lease Outflows) − PV(After-Tax Buy Outflows − Net Exit Equity)',
      variables: [
        { name: 'Annual Rent Escalation', desc: 'Contractual annual percentage increase in base lease rent (commonly 2.5%–3.5%).' },
        { name: 'Discount / Opportunity Rate', desc: 'Return the business could otherwise earn by deploying the down payment into core operations.' },
        { name: 'Holding Period', desc: 'Expected years occupying the building; longer horizons favor buying as closing costs amortize.' },
      ],
      example: {
        title: 'Worked Example: 10-Year Medical Office Occupancy',
        scenario: 'A clinic pays $180,000/year NNN rent escalating 3.0%/year, vs. buying a $2,000,000 building with 15% down ($300,000), 6.50% interest over 25 years ($137,742/year debt service), and 2.5% annual appreciation.',
        calculation: 'Year-10 cumulative rent ≈ $2,063,500 | Buy equity at Year 10 (paydown + appreciation) ≈ $1,085,000+',
        interpretation: 'Although buying ties up $300,000+ upfront, fixed mortgage payments plus principal amortization and appreciation typically cross the break-even holding period around Years 5–7.',
      },
      benchmarks: [
        'Under 3–4 years horizon: Leasing usually wins because 3%–6% buy/sell transaction costs dominate.',
        '7–10+ years stable occupancy: Buying often outperforms on net worth if business capital returns are moderate.',
      ],
      calculatorCta: {
        title: 'Compare Commercial Leasing vs. Buying',
        desc: 'Model rent escalations, SBA/commercial loan terms, equity buildup, and break-even year.',
        url: 'calculators/lease-vs-buy',
        anchorText: 'Launch Free Lease vs. Buy Calculator',
      },
      faqs: [
        {
          question: 'How long should a business plan to stay before buying commercial property makes sense?',
          answer: 'In most markets, a minimum 5-to-7-year occupancy horizon is needed to recover upfront loan/closing costs and eventual brokerage commissions.',
        },
        {
          question: 'What is the biggest hidden cost when comparing buying vs. leasing?',
          answer: 'Opportunity cost of the down payment—if your operating business earns 20%+ return on working capital, locking $300,000–$500,000 into building equity can slow growth.',
        },
      ],
    },
  },
  zh: {
    'cash-on-cash': {
      slug: 'cash-on-cash',
      term: 'Cash-on-Cash',
      fullName: '现金回报率 (Cash-on-Cash Return, CoC)',
      metaTitle: '什么是现金回报率 (Cash-on-Cash)？公式与案例 | CRE',
      metaDescription: '详解商业地产现金回报率（CoC）的定义、计算公式、24 户多户住宅实例及正负杠杆判断，附免费 CoC 计算器。',
      h1: '现金回报率 (Cash-on-Cash Return)：定义、公式与实操案例',
      shortDefinition:
        '现金回报率衡量商业地产每年产生的税前净现金流，占投资者实际投入总现金（首付 + 过户费 + 初期改造款）的百分比。',
      fullDefinition:
        '在带杠杆的商业地产收购中，现金回报率（又称股本分红率）专门测算投资者掏出的每一块钱自有现金在第一年或稳定期赚取的税前现金收益。与不考虑贷款的 Cap Rate 不同，Cash-on-Cash Return 完整纳入了贷款比例（LTV）、利率与摊销年限带来的还本付息压力。由于它聚焦单年现金流而未计入长期房产增值与本金偿还，实务中常与 IRR 配合使用。',
      whyItMatters:
        '两栋同样 8.11% Cap Rate 的物业，因贷款利率与摊销期不同，最终落入投资者口袋的现金回报率可能大相径庭。当贷款成本低于 Cap Rate 时，正杠杆会放大现金回报；反之则形成负杠杆拖累现金流。',
      formula: 'Cash-on-Cash = ((年度 NOI − 年度还本付息额) ÷ 实际投入总现金) × 100%',
      variables: [
        { name: '年度 NOI', desc: '有效毛收入减去正常化运营支出后的净运营收入。' },
        { name: '年度还本付息额 (ADS)', desc: '全年 12 个月支付给银行的本金与利息总额。' },
        { name: '实际投入总现金', desc: '首付款加上贷款费用、过户律师费及交割即需投入的翻新准备金。' },
      ],
      example: {
        title: '实操案例：$280 万 24 户多户住宅',
        scenario: '物业成交价 $2,800,000，年度 NOI $227,200。申请 75% LTV 贷款（$2,100,000、6.50% 利率、25 年摊销），年还本付息 $170,152。首付 $700,000 加 $56,000 过户费，总投入现金 $756,000。',
        calculation: '($227,200 − $170,152) ÷ $756,000 = $57,048 ÷ $756,000 = 7.55%',
        interpretation: '投资者在 $756,000 自有资金上获得 7.55% 的首年税前现金回报，略低于 8.11% 的无杠杆 Cap Rate（因 25 年本金摊销较快）。',
      },
      benchmarks: [
        '6.0%–8.0%：稳健型核心增益（Core-Plus）多户住宅常见首年 CoC 目标区间。',
        '8.0%–11.0%+：增值改造（Value-Add）商业或工业物流项目常见筛选目标。',
        '负 CoC：表明存在负杠杆或爬坡期现金流缺口，需预留充足准备金。',
      ],
      calculatorCta: {
        title: '立即测算现金回报率与杠杆效应',
        desc: '在浏览器中实时对比不同首付比例与利率下的税前现金流与 CoC。',
        url: 'calculators/cash-on-cash',
        anchorText: '打开现金回报率计算器',
      },
      faqs: [
        {
          question: 'Cap Rate 与 Cash-on-Cash 有什么核心区别？',
          answer: 'Cap Rate（NOI ÷ 房价）假设全款购买、不看贷款；Cash-on-Cash（(NOI − 还贷额) ÷ 总投入现金）衡量扣除银行月供后，自有现金的实际税前收益。',
        },
        {
          question: 'Cash-on-Cash 是否包含物业升值与折旧抵税？',
          answer: '不包含。CoC 仅衡量税前年度现金流回报；如需把多年升值、贷款本金摊还与卖出变现算在一起，请使用 IRR 指标。',
        },
      ],
    },
    'yield-on-cost': {
      slug: 'yield-on-cost',
      term: 'Yield on Cost',
      fullName: '成本收益率 (Yield on Cost, YoC)',
      metaTitle: '什么是成本收益率 (Yield on Cost)？公式与利差 | CRE',
      metaDescription: '解析商业地产开发与翻新核心指标 Yield on Cost（YoC）：计算公式、开发利差（Development Spread）与免费 YoC 计算器。',
      h1: '成本收益率 (Yield on Cost)：定义、开发利差与实操计算',
      shortDefinition:
        '成本收益率（YoC）衡量项目建成或翻新稳定后的年度净运营收入（NOI），占项目全部投入总成本（土地/买价 + 建安硬软成本）的百分比。',
      fullDefinition:
        'Yield on Cost（又称开发收益率）是商业地产新建开发与重度翻新（Value-Add）项目的核心可行性标尺。它用预测的稳定期第一年 NOI 除以全部项目总成本（含拿地或收购价、建安硬成本、设计报建软成本及建设期利息）。开发商通常将 YoC 与市场退出 Cap Rate 直接对比：两者的差值（YoC − 退出 Cap Rate）称为开发利差（Development Spread），用来补偿施工、招租与周期风险。',
      whyItMatters:
        '如果一个新建项目冒着两年施工和招租风险，最终 YoC 只有 6.25%，而市场上现成稳定物业也按 6.25% Cap Rate 交易，那么开发就没有任何超额价值创造。机构开发商通常要求 YoC 至少高出退出 Cap Rate 125 至 200 个基点。',
      formula: 'Yield on Cost = (稳定期年度 NOI ÷ 项目全部投入总成本) × 100%',
      variables: [
        { name: '稳定期年度 NOI', desc: '项目竣工并达到市场正常出租率（如 93%–95%）后的年度净运营收入。' },
        { name: '项目总成本', desc: '拿地/买楼成本 + 施工硬成本 + 报建设计软成本 + 租户装修与建设期利息。' },
      ],
      example: {
        title: '实操案例：老旧公寓翻新改造',
        scenario: '投资者以 $2,200,000 收购老旧公寓，另投入 $400,000 进行室内翻新与软成本支出（总成本 $2,600,000）。翻新稳定后年化 NOI 达 $208,000，市场退出 Cap Rate 为 6.50%。',
        calculation: 'YoC = $208,000 ÷ $2,600,000 = 8.00% | 开发利差 = 8.00% − 6.50% = +150 bps',
        interpretation: '8.00% 的 YoC 相比 6.50% 退出 Cap Rate 拥有 +150 bps 安全利差，稳定后估值约 $3,200,000，创造约 $600,000 毛增值空间。',
      },
      benchmarks: [
        '高于退出 Cap Rate +125 至 +200 bps：新建开发或重度翻新的常见可行性安全边际。',
        '利差低于 +75 bps：容错极低，造价超支或 Cap Rate 上行即可能吞噬利润。',
      ],
      calculatorCta: {
        title: '测算 Yield on Cost 与开发利差',
        desc: '快速对比稳定期 NOI、全部开发成本与退出 Cap Rate 的价值创造空间。',
        url: 'calculators/yield-on-cost',
        anchorText: '打开 Yield on Cost 计算器',
      },
      faqs: [
        {
          question: 'Yield on Cost 与买入 Cap Rate（Going-In Cap Rate）有何不同？',
          answer: '买入 Cap Rate 用交割当天的现状 NOI 除以买价；YoC 用翻新或建成稳定后的 NOI 除以全部总投入成本。',
        },
        {
          question: '多少开发利差（YoC 减退出 Cap Rate）才算安全？',
          answer: '多数开发商与建设贷银行希望看到至少 +125 至 +200 个基点的正利差，以覆盖工期延误与市场利率波动风险。',
        },
      ],
    },
    '1031-exchange': {
      slug: '1031-exchange',
      term: '1031 Exchange',
      fullName: '美国税法第 1031 条款同类资产置换',
      metaTitle: '什么是 1031 Exchange？45/180 天规则与补税 | CRE',
      metaDescription: '详解美国商业地产 1031 Exchange 延税置换规则：45 天选房期、180 天交割期、合格中介（QI）与应税 Boot 计算。',
      h1: '1031 Exchange 同类置换：核心规则、45/180 天节点与 Boot 详解',
      shortDefinition:
        '依据美国国内税收法典第 1031 条，投资者可将出售商业或投资性不动产的全部所得，通过合格中介再投资于其他美国境内投资性不动产，从而递延资本利得税与折旧追回税。',
      fullDefinition:
        '在 2017 年《减税与就业法案》修订后，1031 条款仅适用于不动产置换。美国境内的任何投资性或经营性不动产（如多户公寓、商业零售、工业仓库、写字楼或投资土地）原则上均互为“同类资产（Like-Kind）”。要实现 100% 递延纳税，卖房款必须全程由第三方合格中介（Qualified Intermediary, QI）托管，不得经手卖方账户，且新购资产的价值与负债均需不低于原出售资产。',
      whyItMatters:
        '通过递延原本高达 20%–35%+ 的联邦与州资本利得税及折旧追回税，投资者得以将 100% 的税前净权益复利滚投入更大规模的优质物业中，避免每次调仓换股都被税负削减四分之一净资产。',
      formula: '应税差额 (Boot) = 留存未投现金 + 净负债减少额 (原贷款 − 新贷款)',
      variables: [
        { name: '45 天书面指定期', desc: '自原物业交割日起 45 个自然日内，向 QI 书面提交最多 3 处（或符合 200% 规则）候选物业。' },
        { name: '180 天完成交割期', desc: '自原物业交割日起 180 个自然日内（或当年报税截止日前，取较早者）完成新物业过户。' },
        { name: '应税补价 (Boot)', desc: '未全额再投资的现金或新贷款低于原贷款的差额，需在当期按利得比例缴税。' },
      ],
      example: {
        title: '实操案例：无 Boot 升级置换',
        scenario: '投资者以 $1,500,000 出售一处小型商铺（调整后计税基础 $900,000，原贷款 $700,000），通过 QI 置换购买一栋 $2,100,000 的多户公寓。',
        calculation: '新物业买价 ≥ $1,500,000 | 新贷款 ≥ $700,000 | 净权益 $800,000 全额转入',
        interpretation: '由于买价与贷款额均高于原物业，应税 Boot 为 $0，$600,000 资本利得全额实现递延。',
      },
      benchmarks: [
        '第 45 天与第 180 天：法定自然日死线，遇周末或节假日亦不顺延。',
        '三物业规则（3-Property Rule）：最常用的指定方式，可不受总价限制列出最多 3 个候选标的。',
      ],
      calculatorCta: {
        title: '测算 1031 置换资金、贷款与延税额度',
        desc: '快速核对新物业最低买价、最低贷款要求以及潜在应税 Boot。',
        url: 'calculators/1031-exchange',
        anchorText: '打开 1031 Exchange 计算器',
      },
      faqs: [
        {
          question: '卖房款可以先打入我自己的银行账户再买新房吗？',
          answer: '绝对不行。一旦卖方实际控制或收到资金即丧失 1031 资格，必须在过户前委托合格中介（QI）全程托管。',
        },
        {
          question: '如果新买的物业贷款比原来的少，会产生税款吗？',
          answer: '除非您额外掏出自有现金补足贷款缺口，否则减少的负债额将被视为“债务 Boot”，需按资本利得纳税。',
        },
      ],
    },
    'lease-vs-buy': {
      slug: 'lease-vs-buy',
      term: 'Lease vs. Buy',
      fullName: '商业物业租买对比分析 (Lease vs. Buy)',
      metaTitle: '商业地产租买对比 (Lease vs. Buy)：NPV 与盈亏平衡 | CRE',
      metaDescription: '对比企业自用商业物业“长期租赁”与“按揭购买”的税后净成本、现金流占用、本金积累及持有年限盈亏平衡点。',
      h1: '商业物业租买对比分析：净现值（NPV）与持有年限决策',
      shortDefinition:
        '租买对比分析用于在相同持有期内，定量比较持续支付递增租金与贷款购买物业（含首付机会成本、月供、折旧节税及期末净权益）的综合经济成本。',
      fullDefinition:
        '诊所、律所、物流及制造企业常面临续租还是自购办公/厂房的资本配置决策。严谨的租买模型会在 5 至 15 年周期内对比两条现金流：（1）租赁方案下的年租金、NNN 物业分摊及每年 2.5%–3.5% 的租金递增；（2）购买方案下的首付机会成本、贷款本息支出、房产税与维修准备金、折旧抵税盾，以及持有期末还贷积累和房产增值带来的净权益。',
      whyItMatters:
        '买楼虽然锁定长期占用成本并积累净资产，但需要一次性占用 10%–25% 的首付与过户资金；租楼保留了企业核心业务扩张所需的营运现金，但面临租约到期后租金大幅跳涨的风险。',
      formula: '买房净优势 = PV(税后累计租金支出) − PV(税后买房净流出 − 期末净退出权益)',
      variables: [
        { name: '年租金递增率', desc: '商业租约中约定的年均租金涨幅，通常为 2.5%–3.5%。' },
        { name: '资金机会成本率', desc: '若将首付现金投入企业主营业务本可获得的年化回报率。' },
        { name: '计划持有年限', desc: '预期自用年数；持有越久越容易摊薄买进卖出的交易摩擦成本。' },
      ],
      example: {
        title: '实操案例：10 年期诊所物业决策',
        scenario: '某诊所当前 NNN 年租金 $180,000（每年递增 3.0%），对比以 $2,000,000 买下物业（首付 15% 即 $300,000、6.50% 利率 25 年期年供 $137,742、年增值 2.5%）。',
        calculation: '10 年累计租金约 $2,063,500 | 第 10 年末房产净权益（还本 + 增值）约 $1,085,000+',
        interpretation: '尽管买楼期初占用 $300,000+ 现金，但固定月供与资产积累通常在第 5–7 年左右越过租买盈亏平衡点。',
      },
      benchmarks: [
        '持有期不足 3–4 年：通常租楼更划算，因为买卖双边 3%–6% 交易税费难以摊平。',
        '稳定自用 7–10 年以上：若企业资金机会成本适中，买楼往往在净资产维度显著胜出。',
      ],
      calculatorCta: {
        title: '测算企业租楼与买楼净成本对比',
        desc: '代入租金涨幅、商业按揭条款与预期持有年限，找出盈亏平衡年份。',
        url: 'calculators/lease-vs-buy',
        anchorText: '打开租买对比计算器',
      },
      faqs: [
        {
          question: '企业预计自用多少年以上才适合买商业物业？',
          answer: '在多数市场中，至少需要 5 至 7 年的稳定自用周期，才能消化期初贷款过户费与未来卖出的经纪佣金成本。',
        },
        {
          question: '做租买对比时最容易被忽视的隐性成本是什么？',
          answer: '首付资金的机会成本。如果您的主营业务投入回报率高达 20% 以上，把 $300,000–$500,000 锁在房产里反而可能拖累业务扩张。',
        },
      ],
    },
  },
  es: {
    'cash-on-cash': {
      slug: 'cash-on-cash',
      term: 'Cash-on-Cash',
      fullName: 'Retorno sobre Efectivo (Cash-on-Cash / CoC)',
      metaTitle: '¿Qué es el Retorno Cash-on-Cash? Fórmula y Ejemplo | CRE',
      metaDescription: 'Aprenda qué es el retorno Cash-on-Cash (CoC) en bienes raíces comerciales: fórmula, ejemplo práctico y calculadora gratuita.',
      h1: 'Retorno sobre Efectivo (Cash-on-Cash): Definición, Fórmula y Ejemplo',
      shortDefinition:
        'El retorno Cash-on-Cash mide el flujo de caja anual antes de impuestos dividido entre el efectivo total invertido al cierre.',
      fullDefinition:
        'En adquisiciones inmobiliarias comerciales apalancadas, el retorno Cash-on-Cash (CoC) aísla el rendimiento anual en efectivo obtenido específicamente sobre el capital propio desembolsado por el inversionista. A diferencia del Cap Rate —que asume compra al contado e ignora el financiamiento—, el CoC incorpora el servicio de deuda, el LTV, la tasa de interés y el plazo de amortización. Como evalúa el flujo de un solo año sin incluir plusvalía ni amortización de capital, suele complementarse con la TIR (IRR) en análisis plurianuales.',
      whyItMatters:
        'Dos propiedades con el mismo Cap Rate de 8.11% pueden generar retornos muy distintos sobre el capital según las condiciones del préstamo. Cuando la tasa de deuda es inferior al Cap Rate, el apalancamiento positivo eleva el retorno; en caso contrario, genera apalancamiento negativo.',
      formula: 'Cash-on-Cash = ((NOI Anual − Servicio Anual de Deuda) ÷ Efectivo Total Invertido) × 100%',
      variables: [
        { name: 'NOI Anual', desc: 'Ingreso Bruto Efectivo menos gastos operativos normalizados antes de deuda.' },
        { name: 'Servicio Anual de Deuda', desc: 'Doce cuotas mensuales de capital e intereses sobre todos los préstamos.' },
        { name: 'Efectivo Total Invertido', desc: 'Enganche más costos de cierre, honorarios legales y reservas iniciales de renovación.' },
      ],
      example: {
        title: 'Ejemplo Práctico: Edificio Multifamiliar de $2.8M',
        scenario: 'Un edificio de $2,800,000 genera $227,200 de NOI. Un préstamo al 75% LTV ($2,100,000 al 6.50%, 25 años) cuesta $170,152 anuales. Enganche ($700,000) más $56,000 de cierre suman $756,000 invertidos.',
        calculation: '($227,200 − $170,152) ÷ $756,000 = $57,048 ÷ $756,000 = 7.55%',
        interpretation: 'El inversionista obtiene un rendimiento en efectivo del 7.55% en el Año 1 sobre $756,000 de capital propio.',
      },
      benchmarks: [
        '6.0%–8.0%: Rango habitual de retorno Cash-on-Cash inicial en activos multifamiliares estabilizados.',
        '8.0%–11.0%+: Objetivo frecuente en proyectos de valor agregado o industriales con mayor rendimiento.',
      ],
      calculatorCta: {
        title: 'Calcule su Retorno Cash-on-Cash',
        desc: 'Evalúe flujo de caja antes de impuestos y sensibilidad al apalancamiento en su navegador.',
        url: 'calculators/cash-on-cash',
        anchorText: 'Abrir Calculadora Cash-on-Cash',
      },
      faqs: [
        {
          question: '¿Cuál es la diferencia entre Cap Rate y Cash-on-Cash?',
          answer: 'El Cap Rate (NOI ÷ Precio) ignora la deuda y mide el rendimiento sin apalancamiento; el Cash-on-Cash mide el flujo real sobre el efectivo invertido después de pagar el préstamo.',
        },
        {
          question: '¿Incluye el Cash-on-Cash la plusvalía o beneficios fiscales?',
          answer: 'No. Solo mide el flujo operativo anual antes de impuestos frente al efectivo invertido. Use la TIR (IRR) para modelar venta futura y amortización.',
        },
      ],
    },
    'yield-on-cost': {
      slug: 'yield-on-cost',
      term: 'Yield on Cost',
      fullName: 'Rendimiento sobre Costo (Yield on Cost / YoC)',
      metaTitle: '¿Qué es Yield on Cost (YoC)? Fórmula y Diferencial | CRE',
      metaDescription: 'Comprenda el Yield on Cost (YoC) en desarrollos y renovaciones comerciales: fórmula, diferencial de desarrollo y calculadora gratuita.',
      h1: 'Yield on Cost (YoC): Definición, Margen de Desarrollo y Cálculo',
      shortDefinition:
        'El Yield on Cost (YoC) divide el NOI anual estabilizado entre el costo total acumulado para adquirir, construir o renovar un inmueble.',
      fullDefinition:
        'El Yield on Cost —también llamado rendimiento de desarrollo— es la métrica principal de viabilidad para proyectos nuevos y renovaciones intensivas. En lugar de dividir el NOI entre un precio de oferta, el YoC divide el NOI estabilizado proyectado entre el costo total del proyecto (terreno o compra inicial, costos duros de obra, costos blandos de permisos/diseño e intereses de construcción). La diferencia entre el YoC y el Cap Rate de salida de mercado se denomina Development Spread.',
      whyItMatters:
        'Si un proyecto rinde 6.25% de YoC en un mercado donde los activos estabilizados cotizan al 6.25% de Cap Rate, el desarrollador asume riesgo de obra sin crear valor neto. Los promotores suelen buscar un diferencial de +125 a +200 puntos base.',
      formula: 'Yield on Cost = (NOI Anual Estabilizado ÷ Costo Total del Proyecto) × 100%',
      variables: [
        { name: 'NOI Anual Estabilizado', desc: 'NOI proyectado una vez terminada la obra y alcanzada la ocupación de mercado.' },
        { name: 'Costo Total del Proyecto', desc: 'Terreno o adquisición más costos duros, blandos, adecuaciones y carga financiera.' },
      ],
      example: {
        title: 'Ejemplo Práctico: Renovación Multifamiliar',
        scenario: 'Compra de un edificio por $2,200,000 más $400,000 de renovación ($2,600,000 total). El NOI estabilizado alcanza $208,000 y el Cap Rate de salida es 6.50%.',
        calculation: 'YoC = $208,000 ÷ $2,600,000 = 8.00% | Diferencial = 8.00% − 6.50% = +150 pb',
        interpretation: 'Con un 8.00% de YoC frente a un 6.50% de salida, el valor estabilizado ronda $3,200,000, generando $600,000 de valor bruto.',
      },
      benchmarks: [
        '+125 a +200 pb sobre el Cap Rate de salida: Margen mínimo habitual para proyectos con riesgo de ejecución.',
        'Menor a +75 pb: Margen estrecho vulnerable a sobrecostos de obra.',
      ],
      calculatorCta: {
        title: 'Calcule el Yield on Cost y Margen',
        desc: 'Compare el NOI estabilizado frente al costo total del proyecto y el Cap Rate de salida.',
        url: 'calculators/yield-on-cost',
        anchorText: 'Abrir Calculadora de Yield on Cost',
      },
      faqs: [
        {
          question: '¿En qué se diferencia el Yield on Cost del Cap Rate inicial?',
          answer: 'El Cap Rate inicial divide el NOI actual entre el precio de compra; el YoC divide el NOI estabilizado futuro entre el costo total todo incluido.',
        },
        {
          question: '¿Qué diferencial de desarrollo se considera saludable?',
          answer: 'Generalmente entre +125 y +200 puntos base por encima del Cap Rate de salida para compensar el riesgo de construcción y estabilización.',
        },
      ],
    },
    '1031-exchange': {
      slug: '1031-exchange',
      term: '1031 Exchange',
      fullName: 'Intercambio Diferido Sección 1031 del IRS',
      metaTitle: '¿Qué es un Intercambio 1031? Reglas 45/180 Días | CRE',
      metaDescription: 'Cómo funciona el intercambio Sección 1031 del IRS para diferir impuestos en bienes raíces comerciales de EE. UU.: plazos de 45 y 180 días y boot.',
      h1: 'Intercambio 1031: Definición, Plazos de 45/180 Días y Boot Fiscal',
      shortDefinition:
        'Un intercambio Sección 1031 del IRS permite diferir impuestos federales sobre ganancias de capital al reinvertir el producto de venta en otro inmueble de inversión en EE. UU.',
      fullDefinition:
        'Bajo la Sección 1031 del Código de Rentas Internas de EE. UU., los bienes raíces mantenidos para inversión o uso comercial pueden intercambiarse por otras propiedades inmobiliarias "de naturaleza similar" (like-kind) dentro de EE. UU. sin tributar de inmediato por la ganancia de capital ni por la recuperación de depreciación. Para lograr el diferimiento total, un Intermediario Calificado (QI) debe custodiar los fondos de la venta y el inversionista debe adquirir un inmueble de igual o mayor valor y deuda.',
      whyItMatters:
        'Diferir entre 20% y 35%+ en impuestos combinados permite reinvertir el 100% del patrimonio bruto en activos de mayor escala y flujo.',
      formula: 'Boot Gravable = Efectivo Retenido + Reducción Neta de Deuda (Deuda Vendida − Deuda Nueva)',
      variables: [
        { name: 'Plazo de 45 Días', desc: 'Días calendario desde el cierre de venta para identificar por escrito hasta 3 propiedades candidatas.' },
        { name: 'Plazo de 180 Días', desc: 'Días calendario para escriturar la compra de la propiedad de reemplazo.' },
        { name: 'Boot Gravable', desc: 'Efectivo no reinvertido o reducción neta de hipoteca sujeta a impuestos.' },
      ],
      example: {
        title: 'Ejemplo Práctico: Reinversión Sin Boot',
        scenario: 'Venta de local comercial en $1,500,000 (deuda previa $700,000) y compra mediante QI de edificio multifamiliar en $2,100,000.',
        calculation: 'Precio Reemplazo ≥ $1,500,000 | Deuda Nueva ≥ $700,000 | Patrimonio Reinvertido = $800,000',
        interpretation: 'Al subir de valor y mantener al menos $700,000 de deuda, el boot gravable es $0 y se difiere toda la ganancia.',
      },
      benchmarks: [
        'Día 45 y Día 180: Plazos calendario estrictos sin prórroga por fines de semana o festivos.',
        'Regla de las 3 Propiedades: Permite designar hasta tres candidatas sin límite de valor.',
      ],
      calculatorCta: {
        title: 'Modele su Intercambio 1031 y Deuda Mínima',
        desc: 'Verifique el valor de reemplazo requerido y posibles montos de boot gravable.',
        url: 'calculators/1031-exchange',
        anchorText: 'Abrir Calculadora 1031 Exchange',
      },
      faqs: [
        {
          question: '¿Puedo recibir el dinero de la venta en mi cuenta antes de comprar?',
          answer: 'No. Si el vendedor recibe los fondos directamente, se anula el intercambio 1031. Un Intermediario Calificado (QI) debe mantenerlos en custodia.',
        },
        {
          question: '¿Qué ocurre si mi nueva hipoteca es menor que la anterior?',
          answer: 'Salvo que aporte efectivo adicional para compensar la diferencia, la reducción neta de deuda constituye "mortgage boot" gravable.',
        },
      ],
    },
    'lease-vs-buy': {
      slug: 'lease-vs-buy',
      term: 'Lease vs. Buy',
      fullName: 'Análisis Comparativo de Arrendamiento vs. Compra',
      metaTitle: 'Arrendamiento vs. Compra Comercial: VPN y Equilibrio | CRE',
      metaDescription: 'Compare el costo neto después de impuestos de arrendar frente a comprar un inmueble comercial para su empresa, incluido el horizonte de equilibrio.',
      h1: 'Arrendamiento vs. Compra Comercial: Análisis de VPN y Horizonte',
      shortDefinition:
        'El análisis de arrendamiento frente a compra compara el costo total después de impuestos de rentar un espacio comercial frente a financiarlo, operarlo y acumular patrimonio.',
      fullDefinition:
        'Las empresas ocupantes —clínicas, operadores logísticos u oficinas— evalúan frecuentemente si conviene renovar un contrato de arrendamiento o comprar un inmueble propio. El modelo compara dos flujos en horizontes de 5 a 15 años: (1) renta anual y aumentos contractuales (2.5%–3.5%/año) frente a (2) costo de oportunidad del enganche, servicio de hipoteca, impuestos, mantenimiento, escudo fiscal por depreciación y valor neto de venta al final del período.',
      whyItMatters:
        'Comprar exige mayor capital inicial (10%–25% de enganche), pero fija los pagos de deuda y construye patrimonio a largo plazo; arrendar preserva liquidez operativa pero expone al negocio a alzas de renta.',
      formula: 'Ventaja Neta de Compra = VP(Flujos de Renta) − VP(Flujos de Compra − Patrimonio Neto Final)',
      variables: [
        { name: 'Incremento Anual de Renta', desc: 'Ajuste porcentual anual pactado en el contrato de arrendamiento.' },
        { name: 'Tasa de Costo de Oportunidad', desc: 'Rendimiento que obtendría la empresa invirtiendo el enganche en su operación.' },
        { name: 'Horizonte de Tenencia', desc: 'Años previstos de ocupación; plazos largos amortizan mejor los costos de cierre.' },
      ],
      example: {
        title: 'Ejemplo Práctico: Clínica a 10 Años',
        scenario: 'Renta inicial de $180,000/año con alza del 3.0% anual frente a compra de $2,000,000 con 15% de enganche ($300,000) al 6.50% a 25 años ($137,742/año).',
        calculation: 'Renta acumulada 10 años ≈ $2,063,500 | Patrimonio acumulado Año 10 ≈ $1,085,000+',
        interpretation: 'Con ocupación estable, el punto de equilibrio financiero suele alcanzarse entre los años 5 y 7.',
      },
      benchmarks: [
        'Menos de 3–4 años: Arrendar suele ser más rentable por los costos de transacción de compra y venta.',
        '7–10+ años de permanencia: Comprar suele generar mayor patrimonio neto.',
      ],
      calculatorCta: {
        title: 'Compare Arrendamiento vs. Compra Comercial',
        desc: 'Simule incrementos de renta, términos hipotecarios y año de equilibrio.',
        url: 'calculators/lease-vs-buy',
        anchorText: 'Abrir Calculadora Arrendamiento vs. Compra',
      },
      faqs: [
        {
          question: '¿Cuántos años conviene permanecer para justificar la compra?',
          answer: 'En la mayoría de los mercados se requiere un horizonte mínimo de 5 a 7 años para recuperar los gastos de cierre y comisiones.',
        },
        {
          question: '¿Cuál es el principal costo oculto al comprar un inmueble comercial?',
          answer: 'El costo de oportunidad del enganche: inmovilizar capital en ladrillos cuando el negocio operativo genera retornos superiores al 20%.',
        },
      ],
    },
  },
  pt: {
    'cash-on-cash': {
      slug: 'cash-on-cash',
      term: 'Cash-on-Cash',
      fullName: 'Retorno sobre Caixa (Cash-on-Cash / CoC)',
      metaTitle: 'O que é Retorno Cash-on-Cash? Fórmula e Exemplo | CRE',
      metaDescription: 'Entenda o retorno Cash-on-Cash (CoC) em imóveis comerciais: fórmula, exemplo prático em 24 unidades e calculadora gratuita.',
      h1: 'Retorno sobre Caixa (Cash-on-Cash): Definição, Fórmula e Exemplo',
      shortDefinition:
        'O retorno Cash-on-Cash mede o fluxo de caixa anual antes dos impostos dividido pelo caixa total efetivamente investido no fechamento.',
      fullDefinition:
        'Em aquisições imobiliárias comerciais alavancadas, o retorno Cash-on-Cash (CoC) isola o rendimento anual em caixa obtido especificamente sobre o capital próprio desembolsado pelo investidor. Diferente do Cap Rate — que presume compra à vista e ignora financiamento —, o CoC incorpora o serviço da dívida, LTV, taxa de juros e prazo de amortização. Como foca o fluxo anual sem incluir valorização futura ou amortização do principal, costuma ser combinado com a TIR (IRR).',
      whyItMatters:
        'Dois imóveis com o mesmo Cap Rate de 8,11% podem gerar retornos sobre o caixa bem diferentes conforme a estrutura de financiamento. Quando o custo da dívida é menor que o Cap Rate, há alavancagem positiva; no caso inverso, ocorre alavancagem negativa.',
      formula: 'Cash-on-Cash = ((NOI Anual − Serviço Anual da Dívida) ÷ Caixa Total Investido) × 100%',
      variables: [
        { name: 'NOI Anual', desc: 'Receita Bruta Efetiva menos despesas operacionais normalizadas antes da dívida.' },
        { name: 'Serviço Anual da Dívida', desc: 'Doze parcelas mensais de principal e juros de todos os financiamentos.' },
        { name: 'Caixa Total Investido', desc: 'Entrada mais custos de fechamento, taxas jurídicas e reservas iniciais de reforma.' },
      ],
      example: {
        title: 'Exemplo Prático: Multifamiliar de $2,8M (24 Unidades)',
        scenario: 'Um edifício de $2,800,000 gera $227,200 de NOI. Financiamento de 75% LTV ($2,100,000 a 6,50%, 25 anos) exige $170,152/ano. Entrada ($700,000) mais $56,000 de fechamento somam $756,000 investidos.',
        calculation: '($227,200 − $170,152) ÷ $756,000 = $57,048 ÷ $756,000 = 7,55%',
        interpretation: 'O investidor obtém 7,55% de rendimento em caixa no Ano 1 antes dos impostos sobre $756,000 de capital próprio.',
      },
      benchmarks: [
        '6,0%–8,0%: Faixa típica de retorno Cash-on-Cash inicial em ativos multifamiliares estabilizados.',
        '8,0%–11,0%+: Meta comum em imóveis de valor agregado ou galpões industriais.',
      ],
      calculatorCta: {
        title: 'Calcule seu Retorno Cash-on-Cash',
        desc: 'Simule fluxo de caixa antes dos impostos e impacto da alavancagem no navegador.',
        url: 'calculators/cash-on-cash',
        anchorText: 'Abrir Calculadora Cash-on-Cash',
      },
      faqs: [
        {
          question: 'Qual a diferença entre Cap Rate e Cash-on-Cash?',
          answer: 'O Cap Rate (NOI ÷ Preço) ignora dívida e mede o retorno sem alavancagem; o Cash-on-Cash mede o rendimento real em caixa sobre o capital próprio após pagar a dívida.',
        },
        {
          question: 'O Cash-on-Cash inclui valorização do imóvel ou benefícios fiscais?',
          answer: 'Não. Mede apenas o fluxo operacional anual antes dos impostos dividido pelo caixa investido. Use a TIR (IRR) para modelar venda futura.',
        },
      ],
    },
    'yield-on-cost': {
      slug: 'yield-on-cost',
      term: 'Yield on Cost',
      fullName: 'Rendimento sobre Custo (Yield on Cost / YoC)',
      metaTitle: 'O que é Yield on Cost (YoC)? Fórmula e Spread | CRE',
      metaDescription: 'Entenda o Yield on Cost (YoC) em incorporações e reformas comerciais: fórmula, spread de desenvolvimento e calculadora gratuita.',
      h1: 'Yield on Cost (YoC): Definição, Spread de Desenvolvimento e Cálculo',
      shortDefinition:
        'O Yield on Cost (YoC) divide o NOI anual estabilizado pelo custo total acumulado para adquirir, construir ou reformar um imóvel.',
      fullDefinition:
        'O Yield on Cost — também chamado de rendimento de desenvolvimento — é a métrica principal de viabilidade para novos empreendimentos e reformas profundas. Em vez de dividir o NOI por um preço de venda, o YoC divide o NOI estabilizado projetado pelo custo total do projeto (terreno ou compra inicial, custos diretos de obra, custos indiretos de projetos/licenças e juros da construção). A diferença entre o YoC e o Cap Rate de saída é o Development Spread.',
      whyItMatters:
        'Se um projeto entrega 6,25% de YoC em um mercado onde imóveis prontos negociam a 6,25% de Cap Rate, o incorporador assume risco de obra sem criar valor líquido. Patrocinadores costumam exigir spread de +125 a +200 bps.',
      formula: 'Yield on Cost = (NOI Anual Estabilizado ÷ Custo Total do Projeto) × 100%',
      variables: [
        { name: 'NOI Anual Estabilizado', desc: 'NOI projetado após conclusão da obra e estabilização da ocupação.' },
        { name: 'Custo Total do Projeto', desc: 'Terreno/aquisição mais custos diretos, indiretos, adequações e encargos financeiros.' },
      ],
      example: {
        title: 'Exemplo Prático: Reforma Multifamiliar',
        scenario: 'Compra de edifício por $2,200,000 mais $400,000 de reforma ($2,600,000 total). O NOI estabilizado atinge $208,000 e o Cap Rate de saída é 6,50%.',
        calculation: 'YoC = $208,000 ÷ $2,600,000 = 8,00% | Spread = 8,00% − 6,50% = +150 bps',
        interpretation: 'Com 8,00% de YoC diante de 6,50% de saída, o valor estabilizado é ~$3,200,000, gerando $600,000 de ganho bruto.',
      },
      benchmarks: [
        '+125 a +200 bps acima do Cap Rate de saída: Margem mínima usual para projetos com risco de execução.',
        'Abaixo de +75 bps: Margem estreita, vulnerável a estouros de orçamento.',
      ],
      calculatorCta: {
        title: 'Calcule Yield on Cost e Spread',
        desc: 'Compare o NOI estabilizado contra o custo total do projeto e o Cap Rate de saída.',
        url: 'calculators/yield-on-cost',
        anchorText: 'Abrir Calculadora de Yield on Cost',
      },
      faqs: [
        {
          question: 'Qual a diferença entre Yield on Cost e Cap Rate inicial?',
          answer: 'O Cap Rate inicial divide o NOI atual pelo preço de compra; o YoC divide o NOI estabilizado futuro pelo custo total completo do projeto.',
        },
        {
          question: 'Qual spread de desenvolvimento é considerado saudável?',
          answer: 'Normalmente entre +125 e +200 pontos-base acima do Cap Rate de saída para compensar riscos de obra e locação.',
        },
      ],
    },
    '1031-exchange': {
      slug: '1031-exchange',
      term: '1031 Exchange',
      fullName: 'Troca Diferida Seção 1031 do IRS',
      metaTitle: 'O que é uma Troca 1031? Regras de 45/180 Dias | CRE',
      metaDescription: 'Como funciona a troca Seção 1031 do IRS para diferir ganhos de capital em imóveis comerciais nos EUA: prazos de 45 e 180 dias e boot.',
      h1: 'Troca 1031: Definição, Prazos de 45/180 Dias e Boot Tributável',
      shortDefinition:
        'Uma troca Seção 1031 do IRS permite diferir impostos federais sobre ganho de capital ao reinvestir o valor da venda em outro imóvel de investimento nos EUA.',
      fullDefinition:
        'Pela Seção 1031 do Código Tributário dos EUA, imóveis mantidos para investimento ou uso comercial podem ser trocados por outros imóveis de natureza similar (like-kind) nos EUA sem tributação imediata de ganho de capital ou recuperação de depreciação. Para preservar 100% do diferimento, um Intermediário Qualificado (QI) deve manter os recursos da venda sob custódia e o investidor deve comprar um imóvel de valor e dívida iguais ou superiores.',
      whyItMatters:
        'Diferir de 20% a 35%+ em impostos combinados permite reinvestir 100% do patrimônio bruto em ativos maiores e com maior geração de renda.',
      formula: 'Boot Tributável = Caixa Retido + Redução Líquida da Dívida (Dívida Antiga − Dívida Nova)',
      variables: [
        { name: 'Prazo de 45 Dias', desc: 'Dias corridos desde o fechamento da venda para indicar por escrito até 3 imóveis candidatos.' },
        { name: 'Prazo de 180 Dias', desc: 'Dias corridos para concluir a escritura do imóvel substituto.' },
        { name: 'Boot Tributável', desc: 'Caixa não reinvestido ou redução líquida de financiamento sujeita a imposto.' },
      ],
      example: {
        title: 'Exemplo Prático: Reinvestimento Sem Boot',
        scenario: 'Venda de loja por $1,500,000 (dívida anterior $700,000) e compra via QI de edifício multifamiliar de $2,100,000.',
        calculation: 'Preço Substituto ≥ $1,500,000 | Dívida Nova ≥ $700,000 | Patrimônio Reinvestido = $800,000',
        interpretation: 'Ao subir de valor e manter ao menos $700,000 de dívida, o boot tributável é $0 e todo o ganho é diferido.',
      },
      benchmarks: [
        'Dia 45 e Dia 180: Prazos corridos rígidos sem prorrogação por feriados ou fins de semana.',
        'Regra dos 3 Imóveis: Permite indicar até três candidatos independentemente do valor.',
      ],
      calculatorCta: {
        title: 'Modele sua Troca 1031 e Dívida Mínima',
        desc: 'Confira o valor mínimo de reposição e eventuais valores de boot tributável.',
        url: 'calculators/1031-exchange',
        anchorText: 'Abrir Calculadora 1031 Exchange',
      },
      faqs: [
        {
          question: 'Posso receber o dinheiro da venda na minha conta antes da nova compra?',
          answer: 'Não. O recebimento direto desqualifica a troca 1031. Um Intermediário Qualificado (QI) deve reter os recursos em conta custódia.',
        },
        {
          question: 'O que acontece se o novo financiamento for menor que o antigo?',
          answer: 'A menos que você aporte caixa próprio para cobrir a diferença, a redução líquida da dívida gera "mortgage boot" tributável.',
        },
      ],
    },
    'lease-vs-buy': {
      slug: 'lease-vs-buy',
      term: 'Lease vs. Buy',
      fullName: 'Análise Comparativa de Locação vs. Compra',
      metaTitle: 'Locação vs. Compra Comercial: VPL e Equilíbrio | CRE',
      metaDescription: 'Compare o custo líquido após impostos de locar versus comprar um imóvel comercial para sua empresa, incluindo o prazo de equilíbrio.',
      h1: 'Locação vs. Compra Comercial: Análise de VPL e Horizonte',
      shortDefinition:
        'A análise de locação versus compra compara o custo total após impostos de pagar aluguel comercial contra financiar, operar e acumular patrimônio com a compra.',
      fullDefinition:
        'Empresas ocupantes — clínicas, operadoras logísticas ou escritórios — avaliam frequentemente se vale renovar a locação ou adquirir sede própria. O modelo compara dois fluxos em horizontes de 5 a 15 anos: (1) aluguel anual com reajustes contratuais (2,5%–3,5%/ano) versus (2) custo de oportunidade da entrada, parcelas do financiamento, impostos, manutenção, benefício fiscal de depreciação e valor líquido de revenda ao final do período.',
      whyItMatters:
        'Comprar exige maior desembolso inicial (10%–25% de entrada), mas trava parcelas e forma patrimônio no longo prazo; locar preserva liquidez para o negócio principal, porém expõe a empresa a reajustes futuros.',
      formula: 'Vantagem Líquida da Compra = VP(Saídas de Locação) − VP(Saídas de Compra − Patrimônio Final)',
      variables: [
        { name: 'Reajuste Anual de Locação', desc: 'Percentual anual de correção previsto no contrato de locação.' },
        { name: 'Taxa de Custo de Oportunidade', desc: 'Retorno que a empresa obteria aplicando a entrada na própria operação.' },
        { name: 'Horizonte de Ocupação', desc: 'Anos previstos no imóvel; prazos maiores diluem custos de escritura e corretagem.' },
      ],
      example: {
        title: 'Exemplo Prático: Clínica em Horizonte de 10 Anos',
        scenario: 'Locação inicial de $180,000/ano com reajuste de 3,0%/ano contra compra de $2,000,000 com 15% de entrada ($300,000) a 6,50% em 25 anos ($137,742/ano).',
        calculation: 'Locação acumulada 10 anos ≈ $2,063,500 | Patrimônio no Ano 10 ≈ $1,085,000+',
        interpretation: 'Com ocupação estável, o ponto de equilíbrio financeiro costuma ocorrer entre os anos 5 e 7.',
      },
      benchmarks: [
        'Abaixo de 3–4 anos: Locar tende a vencer devido aos custos de transação na compra e venda.',
        '7–10+ anos de permanência: Comprar costuma gerar maior patrimônio líquido.',
      ],
      calculatorCta: {
        title: 'Compare Locação vs. Compra Comercial',
        desc: 'Simule reajustes de aluguel, condições de financiamento e ano de equilíbrio.',
        url: 'calculators/lease-vs-buy',
        anchorText: 'Abrir Calculadora de Locação vs. Compra',
      },
      faqs: [
        {
          question: 'Quantos anos de permanência justificam comprar o imóvel comercial?',
          answer: 'Na maioria dos mercados, recomenda-se um horizonte mínimo de 5 a 7 anos para compensar custos de financiamento e comissões.',
        },
        {
          question: 'Qual é o maior custo oculto ao comparar compra e locação?',
          answer: 'O custo de oportunidade da entrada: imobilizar capital no imóvel quando a operação da empresa gera retornos acima de 20%.',
        },
      ],
    },
  },
};
