import { debtYieldByLocale, enrichmentGuidesByLocale } from './enrichmentGuides';
import { irrByLocale, yieldOnCostByLocale } from './irrAndYoc';
import { adsenseGuidesByLocale } from './adsenseGuides';
import { round3GuidesByLocale } from './round3Guides';
import { round4GuidesByLocale } from './round4Guides';
import { LocaleContent } from './types';
import { zhNewGuides } from './newGuides';

export const zhContent: LocaleContent = {
  ...zhNewGuides,
  nav: {
    brandName: '商业地产投资计算器',
    calculators: '计算器总览',
    dealAnalyzer: 'Deal Analyzer 综合尽调',
    capRate: '资本化率 (Cap Rate)',
    noi: '净营业收入 (NOI)',
    cashOnCash: '现金回报率 (Cash-on-Cash)',
    loanPayment: '贷款月供 (Loan Payment)',
    apartmentBuildingMortgage: '公寓楼房贷 (Apartment Mortgage)',
    freeRentalProperty: '出租物业现金流 (Rental Property)',
    dscr: '偿债覆盖率 (DSCR)',
    debtYield: 'Debt Yield (债务收益率)',
    irr: '内部收益率 (IRR)',
    yieldOnCost: '成本收益率 (Yield on Cost)',
    exchange1031: '1031 Exchange (递延税)',
    leaseVsBuy: 'Lease vs Buy (租买对比)',
    breakEvenRatio: 'Break-Even Ratio (收支平衡比)',
    guides: '基准数据与指南',
    about: '关于本站',
    switchLangLabel: 'English',
    switchLangTarget: 'en',
    switchLangCode: 'en',
  },
  home: {
    metaTitle: '商业地产投资计算器 | 美国商业地产决策工具站',
    metaDescription: '专为在美华人投资者与经纪人打造的商业地产投资决策计算工具，支持 Cap Rate、NOI、Cash-on-Cash Return、贷款月供、DSCR 偿债覆盖率实时计算与公式解读。',
    heroH1: '商业地产投资计算器与交易分析工具',
    heroSubtitle: '提供实时、精准的商业地产财务计算器，辅以公式讲解、演算示例与行业基准数据，助您快速评估项目价值。',
    featuredTitle: '核心商业地产计算器',
    featuredDesc: '基于纯前端实时计算，无须注册，即刻评估收益率、净现金流与还款摊销。',
    calculators: [
      {
        slug: 'cap-rate',
        title: '资本化率 (Cap Rate) 计算器',
        description: '完全免费无须注册的 Cap Rate 计算器。快速算出商业地产资本化率，支持场景压力测试与 PDF/CSV 数据导出。',
        badge: '核心指标',
      },
      {
        slug: 'noi',
        title: '净营业收入 (NOI) 计算器',
        description: '免费的净营业收入 NOI 计算器，无须注册。精准计算商业地产 NOI，支持压力测试与分析报告导出。',
        badge: '基础必备',
      },
      {
        slug: 'cash-on-cash',
        title: '现金回报率 (Cash-on-Cash) 计算器',
        description: '算出你实际投入的现金——在加了贷款杠杆之后——真正的税前年化现金回报率。',
        badge: '杠杆分析',
      },
      {
        slug: 'loan-payment',
        title: '贷款月供 (Loan Payment) 计算器',
        description: '计算每月本息还款额、利息成本、气球尾款金额及还款摊销表。',
        badge: '融资还款',
      },
      {
        slug: 'dscr',
        title: '偿债覆盖率 (DSCR — Debt Service Coverage Ratio) 计算器',
        description: '免费的商业地产 DSCR（偿债覆盖率，Debt Service Coverage Ratio）计算器。评估物业净营业收入 (NOI) 够付几倍年房贷本息，支持压力测试与 PDF/CSV 导出。',
        badge: '风控审核',
      },
      {
        slug: '1031-exchange',
        title: '1031 Exchange 递延税计算器',
        description: '估算出售商业地产时通过同类置换 (Like-Kind Exchange) 可延迟缴纳的资本利得税及再投资门槛。',
        badge: '税务规划',
      },
      {
        slug: 'lease-vs-buy',
        title: 'Lease vs Buy (租买对比) 计算器',
        description: '对比商业地产租赁与购买方案在 5-15 年持有期内的总现金支出与退出净资产积累。',
        badge: '租买决策',
      },
      {
        slug: 'break-even-ratio',
        title: '收支平衡比率 (BER — Break-Even Ratio) 计算器',
        description: '测算收支平衡比率（BER，即日常运营支出加年房贷占有效毛收入的比例），并同步估算覆盖刚性支出与房贷所需的盈亏平衡入住率 (BEO)。',
        badge: '风控安全',
      },
      {
        slug: 'free-rental-property-calculator',
        title: '免费出租物业投资回报与现金流计算器',
        description: '一站式测算出租物业税前净现金流、NOI、Cap Rate、Cash-on-Cash、DSCR 与保本出租率 (BEO)，无须注册。',
        badge: '租金现金流',
      },
      {
        slug: 'apartment-building-mortgage',
        title: '多户公寓楼商业房贷计算器 (Apartment Mortgage)',
        description: '针对 5 单元以上公寓楼对比 Agency、商业银行与 HUD 223(f) 融资方案，自动测算 LTV 与 DSCR 双重约束下的最高贷款额。',
        badge: '多户信贷',
      },
    ],
    whyUsTitle: '专为商业地产投资者与经纪人设计',
    whyUsItems: [
      {
        title: '纯前端实时响应',
        desc: '输入参数即刻显示计算结果与图表分析，零延迟，保障隐私安全。',
      },
      {
        title: '透明公式与场景化解读',
        desc: '拒绝黑盒计算。提供完整公式推导、实际案例与常见问题解答。',
      },
      {
        title: '深耕美国商业地产市场',
        desc: '全面适配美国商业地产市场习惯（USD / sq ft），提供专业术语对照。',
      },
    ],

    underwritingHub: {
      title: '精准评估商业地产项目投资收益与杠杆安全',
      subtitle: '提供符合美国商业地产机构审贷标准的中文计算工具，无须注册即可直接测算：',
      label: '核心指标承销闭环',
      calculators: [
        {
          key: 'cap-rate',
          title: 'Cap Rate 资本化率计算器',
          desc: '快速计算商业地产无杠杆资产收益率，支持根据目标回报率反向推导最高买入价格。',
          cta: '测算 Cap Rate'
        },
        {
          key: 'noi',
          title: 'NOI 净营业收入计算器',
          desc: '扣除空置损失与日常运营开支，还原物业实际运营创收能力，为所有估值与信贷测算提供基石。',
          cta: '测算 NOI'
        },
        {
          key: 'cash-on-cash',
          title: 'Cash-on-Cash 现金回报率计算器',
          desc: '评估物业实际产生的税前现金流相对于您初始投入总资金（含首付及过户费）的真实收益比例。',
          cta: '测算 Cash-on-Cash'
        },
        {
          key: 'dscr',
          title: 'DSCR 偿债覆盖率 (Debt Service Coverage Ratio) 计算器',
          desc: '检验物业净营业收入 (NOI) 够付几倍年房贷本息（NOI ÷ 年还贷本息），对照商业贷款常见的 1.20x–1.25x 审贷参考线。',
          cta: '测算 DSCR'
        },
        {
          key: 'break-even-ratio',
          title: 'BER 收支平衡比率 (Break-Even Ratio) 计算器',
          desc: '计算日常运营开支与年房贷合计占有效毛收入的负担比例 (BER)，并按满租潜在收入估算盈亏平衡入住率 (BEO)。',
          cta: '测算 Break-Even'
        }
      ],
      guidesLabel: '实操指南',
      guidesTitle: '商业地产实操框架与分析指南',
      guidesDesc: '全面解析从前期尽调、财务重构到税务筹划的实操知识库：',
      guides: [
        {
          key: 'how-to-underwrite-a-deal',
          label: '尽调实战',
          title: '商业地产尽调与测算全流程指南',
          desc: '深入理解机构级商业地产交易承销的数学逻辑。'
        },
        {
          key: 'how-to-estimate-noi',
          label: '现金流尽调',
          title: '如何在没有历史财务数据的情况下估算 NOI',
          desc: '掌握重新构建准确运营收入与支出报表的实用方法。'
        },
        {
          key: 'cap-rate-benchmarks-by-city',
          label: '市场基准',
          title: '2026 年美国 Cap Rate 基准数据（按市场层级与物业类型）',
          desc: '洞察最新北美市场估值趋势与主要都市圈层级商业资产收益率参考区间。'
        },
        {
          key: '1031-exchange-process',
          label: '税务筹划',
          title: '1031 Exchange 递延税操作指南',
          desc: '解析如何利用 IRC 1031 条款合规置换物业，实现资本利得税100%合法递延。'
        }
      ]
    },
  },
  dealAnalyzer: {
    metaTitle: '商业地产综合尽调计算器 | CRE Deal Analyzer',
    metaDescription: '免费的商业地产投资分析计算器。无须注册，即可一站式计算收益、进行压力测试，并支持将报告导出为 PDF 与 CSV。',
    h1: '商业地产综合尽调计算器 (Deal Analyzer)',
    subtitle: '基于统一的输入假设，同时评估商业地产投资的综合现金流回报、债务覆盖能力与盈亏平衡点。',
    whatIsTitle: '这个工具能帮你做什么',
    whatIsContent: '真正尽调一笔交易，需要将多项绩效指标放在一起综合考量。此综合计算器只需要你输入一组数据，即可同时得出所有的核心指标：Cap Rate (资本化率)、DSCR (偿债覆盖率)、Cash-on-Cash Return (现金回报率) 和 Break-Even Ratio (收支平衡比率) 与 Break-Even Occupancy (盈亏入住率)。请注意：Cash-on-Cash Return 会将首付和过户费等实际投入资本计入分母，而 NOI 的计算明确不包含任何债务偿付。你可以先建立基准情景，然后再叠加空置率与贷款利率压力测试进行下行风险分析。',
    formulaTitle: '核心尽调指标与计算公式',
    formulaCode: '• NOI = 有效毛收入 (EGI) - 运营支出 (OpEx)\n• Cap Rate = NOI / 购买价格 × 100%\n• Cash-on-Cash Return = (NOI - 年还贷本息) / (首付款 + 过户成本) × 100%\n• DSCR = NOI / 年还贷本息\n• Break-Even Ratio = (运营支出 + 年度还贷总额) / 有效毛收入 (EGI) × 100%\n• Break-Even Occupancy = (运营支出 + 年度还贷总额) / 潜在毛收入 (GPI) × 100%',
    formulaVariables: [
      { label: 'NOI', desc: '物业每年产生的净营业收入。' },
      { label: 'Cap Rate', desc: '无杠杆全款购买下的静态年化回报率。' },
      { label: 'Cash-on-Cash Return', desc: '扣除房贷与初始投入现金后的真实杠杆现金流回报率。' },
      { label: 'DSCR 偿债覆盖率', desc: '净营业收入对每年房贷还款本息的覆盖倍数。' },
      { label: 'Break-Even Ratio', desc: '运营费用和债务偿付相对于有效总收入的负担比例；比例越低，收入缓冲越大。' },
      { label: 'Break-Even Occupancy', desc: '单独针对潜在毛收入计算的简化指标，估算覆盖刚性支出所需的入住水平。' },
    ],
    exampleTitle: '演算示例',
    exampleContent: '一处购买价280万美元的物业，总潜在年收入33.6万美元，空置率5%，年运营支出9.2万美元：\n\n• NOI：$227,200 → Cap Rate：8.11%\n• 融资方案：首付25%（$700,000）加过户成本2%，贷款$2,100,000，利率6.5%，25年摊销\n• Cash-on-Cash Return：7.55% · DSCR：1.34x\n• Break-Even Ratio：82.13% · 盈亏平衡入住率：78.02%\n• Deal Health：示例稳健 —— DSCR 与 Break-Even Ratio 均符合本站示例风险规则（测算假定 DSCR ≥ 1.25x 且 BER ≤ 85%；实际贷款审批门槛因机构及具体产品而异）\n\n现在做个压力测试（空置率升到10%，利率升到7.5%）：\n\n• DSCR降到1.13x —— 已经压到大多数贷款机构最低门槛的边缘\n• Break-Even Ratio升至92.01% (BEO升至82.81%) —— 进入高风险警示区间\n\n这正是压力测试的意义：一笔在基础情景下看起来相当健康的交易，在一个只是"适度更艰难"（并不是极端情景）的假设下，安全垫可能会大幅缩水。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '这个算出来的数字，会和我单独用各个计算器算的不一样吗？',
        answer: '不应该——Deal Analyzer用的是和我们独立的Cap Rate、NOI、Cash-on-Cash、DSCR、Break-Even Ratio计算器完全相同的计算逻辑。这里的优势是你只需要输入一次数据，而不是分别在五个页面各输入一次，这也避免了在不同工具之间不小心用了略有差异的输入数字这种风险。',
      },
      {
        question: '压力测试用的是什么假设？我能自己调整吗？',
        answer: '默认的压力测试假设是空置率+5个百分点、利率+100个基点——这是一个适度的（不是最坏情况的）压力情景，和我们如何完整尽调一笔交易指南里描述的压力测试方法是一致的。自定义压力测试情景可能会在未来的更新里加入。',
      },
      {
        question: '导出的PDF能直接用于正式贷款申请吗？',
        answer: '不能——请把它当作你自己分析用的工作摘要，或者和合伙人/贷款经纪人做非正式讨论时用的材料，不能替代贷款机构要求的正式核保材料包（经核实的财务报表、评估报告等）。',
      },
    ],
    relatedTitle: '相关工具与指南',
    relatedCalculators: [
      { title: 'Cap Rate 计算器', slug: 'cap-rate' },
      { title: 'DSCR 计算器', slug: 'dscr' },
      { title: '收支平衡比率计算器', slug: 'break-even-ratio' },
      { title: '如何完整尽调一笔交易 指南', slug: '../../guides/how-to-underwrite-a-deal' },
    ],
  },
  capRate: {
    metaTitle: 'Cap Rate 计算器 — 商业地产资本化率在线计算工具',
    metaDescription: '输入物业价格和净营业收入（NOI），几秒钟算出Cap Rate；也可以反过来输入目标Cap Rate，算出你能接受的最高购买价格。',
    h1: '资本化率 (Cap Rate) 计算器',
    subtitle: '快速算出任意商业地产的资本化率，或者反向推算你能接受的最高购买价。',
    whatIsTitle: 'Cap Rate 是什么，为什么重要',
    whatIsContent: 'Cap Rate（资本化率）是商业地产投资者最常用的快速对比指标。它反映的是：如果你全款买下这个物业，单纯基于净营业收入和购买价格，每年能有多少回报率。它不是你实际回报的全貌——不考虑贷款、税务、未来增值这些因素——但它是快速对比两个物业、或者判断一个挂牌价格是否合理最直接的方法。',
    formulaTitle: '计算公式',
    formulaCode: 'Cap Rate = 净营业收入(NOI) / 购买价格 × 100%',
    formulaVariables: [
      { label: 'NOI', desc: '扣除运营支出之后、但在还贷和缴税之前的年收入' },
      { label: '购买价格', desc: '物业的购买价（如果是评估自己已持有的物业，可以用当前市场估值代替）' },
    ],
    exampleTitle: '演算示例',
    exampleContent: '假设你在看一处小型零售商铺，挂牌价240万美元，年NOI是16.8万美元。\n\nCap Rate = $168,000 / $2,400,000 = 7.0%\n\n如果你的目标Cap Rate是7.5%，NOI固定是16.8万美元，可以反向推算：最高可接受购买价 = $168,000 / 0.075 = $224万——也就是说，这个挂牌价其实比按7.5%目标应有的价格更贵。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '商业地产的Cap Rate多少算合理？',
        answer: '这个高度取决于资产类型和地段。核心城市的多户住宅可能在4-5%左右交易，而次级市场的单租户净租赁物业可能在7-9%左右。Cap Rate越低，通常意味着市场认为风险越低（收益也越低）；Cap Rate越高，通常意味着风险或收益更高。',
      },
      {
        question: 'Cap Rate 和 Cash-on-Cash Return 有什么区别？',
        answer: 'Cap Rate假设你是全款购买，不考虑贷款；Cash-on-Cash Return则是基于你贷款后实际投入的现金计算，反映的是加了杠杆之后的真实回报率。可以参考我们的现金回报率 (Cash-on-Cash) 计算器。',
      },
      {
        question: 'Cap Rate 会把贷款因素算进去吗？',
        answer: '不会。Cap Rate的计算和融资方式完全无关，这正是它的优势——不管每个买家的贷款条件如何，都能做到"同一把尺子"横向对比。',
      },
      {
        question: '我能用Cap Rate给自己已持有的物业估值吗？',
        answer: '可以。把你物业当前的NOI，以及一个估计的市场价值（可以找经纪人要同类成交案例作参考）代入公式，就能大致判断你的Cap Rate相对市场处在什么水平。',
      },
      {
        question: 'NOI 中包含哪些收入与支出项目？',
        answer: 'NOI 等于有效总收入（毛租金与杂项收入减去空置和坏账损失）减去经常性运营开支，例如房产税、保险、公共水电、日常维修和物业管理费；不包含贷款本息、资本性支出（CapEx）、折旧与所得税。',
      },
      {
        question: '调整购买价格会如何影响 Cap Rate？',
        answer: '在年度 NOI 保持不变的情况下，购买价格越高，Cap Rate 越低；购买价格越低，Cap Rate 越高。例如年 NOI 为 $168,000 时，按 $2,400,000 成交对应 7.00% Cap Rate，若涨价到 $2,800,000 则会被压缩至 6.00%。',
      },
      {
        question: '进场 Cap Rate（Going-In）与退出 Cap Rate（Exit）有何区别？',
        answer: '进场 Cap Rate 用首年 NOI 除以收购价格，而退出 Cap Rate 用于估算持有期末的转售估值（期末 NOI ÷ 退出 Cap Rate）。稳健的承销模型通常会在进场 Cap Rate 基础上加 25 至 75 个基点作为退出假设，以反映楼龄增加与利率周期波动。',
      },
      {
        question: '在 7.00% Cap Rate 下，每增加 $10,000 年化 NOI 能提升多少物业估值？',
        answer: '用 $10,000 除以 7.00%，对应约 $142,857 的隐含估值提升（$10,000 ÷ 0.07）。商业地产按净收益倍数定价，因此核实后的降本或涨租能直接放大净资产价值。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
      { title: '1031 Exchange 递延税计算器', slug: '1031-exchange' },
      { title: '收支平衡比率 (Break-Even Ratio) 计算器', slug: 'break-even-ratio' },
    ],
  },
  noi: {
    metaTitle: 'NOI 计算器 — 商业地产净营业收入在线计算工具',
    metaDescription: '输入总收入、空置损失和运营支出，计算商业地产的净营业收入（NOI），这是几乎所有商业地产其他指标的计算基础。',
    h1: '净营业收入 (NOI) 计算器',
    subtitle: '算出你物业的净营业收入——几乎所有其他商业地产指标都是从这个数字出发的。',
    whatIsTitle: 'NOI 是什么，为什么重要',
    whatIsContent: 'NOI是商业地产投资里最基础的指标。几乎所有其他计算——Cap Rate、Cash-on-Cash Return、贷款月供——都是从NOI开始算的。它反映的是一个物业单纯从运营中产生的收入，还没算进你的房贷或所得税。贷款机构、评估师、买家都会先看NOI，因为它把物业本身的表现，和某个具体业主选择的融资方式区分开来了。',
    formulaTitle: '计算公式',
    formulaCode: 'NOI = 有效毛收入(EGI) − 运营支出\nEGI = 总收入 − 空置及坏账损失',
    formulaVariables: [
      { label: '有效毛收入 (EGI)', desc: '潜在年租金总收入减去预期的空置及坏账损失' },
      { label: '运营支出', desc: '包括物业税、保险、维修保养、物业管理费、房东承担的水电费等。不包括房贷还款、资本性改造或所得税。' },
    ],
    exampleTitle: '演算示例',
    exampleContent: '一栋12户的公寓楼，年租金总收入31.2万美元。你估计空置损失约5%（1.56万美元），运营支出（税、保险、维护、管理费）一年是9.4万美元。\n\nEGI = $312,000 − $15,600 = $296,400\nNOI = $296,400 − $94,000 = $202,400/年（约合每月$16,867）\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: 'NOI 包括房贷还款吗？',
        answer: '不包括。NOI是在还贷之前计算的。房贷还款是在算现金流的时候才扣除，不是在算NOI的时候扣除。',
      },
      {
        question: '哪些算运营支出？',
        answer: '物业税、保险、维修保养、物业管理费、房东承担的水电费，以及更新储备金。资本性改造（比如换屋顶）和房贷还款不算在内。',
      },
      {
        question: '为什么贷款机构这么看重NOI？',
        answer: '贷款机构会用NOI来算偿债覆盖率 (DSCR)——也就是判断这个物业产生的收入，能不能舒服地覆盖贷款还款。NOI偏低或者在下滑，在贷款审核里是一个警示信号。',
      },
      {
        question: 'NOI 和现金流有什么区别？',
        answer: 'NOI是还贷之前的数字，现金流是还贷之后的数字。现金流 = NOI − 年度还贷总额（有时还要再减掉资本储备金）。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '收支平衡比率 (Break-Even Ratio) 计算器', slug: 'break-even-ratio' },
      { title: '1031 Exchange 递延税计算器', slug: '1031-exchange' },
    ],
  },
  cashOnCash: {
    metaTitle: '商业地产 Cash-on-Cash 现金回报率计算器',
    metaDescription: '免费商业地产投资回报计算器。通过年税前现金流和实际投入现金，准确评估加杠杆后的商业地产现金收益率 (Cash on Cash Return)。',
    h1: '现金回报率 (Cash on Cash) 计算器',
    subtitle: '计算你实际投入的真金白银——在加了贷款杠杆之后——每年的真实回报率。',
    whatIsTitle: 'Cash-on-Cash Return 是什么？',
    whatIsContent: 'Cash-on-Cash Return (现金回报率) 衡量的是你每年获得的税前现金流相对于你实际投入的总现金的比率。与不考虑债务的 Cap Rate (资本化率) 不同，Cash-on-Cash 明确反映了你的融资杠杆结构。"实际投入现金总额" 应包含你的首付、过户费、贷款费用以及任何即时的资本性改造支出。而 "年税前现金流" 则是你的 NOI 减去每年的还贷本息 (Debt Service)。注意：该指标评估的是第一年的到手现金，它不等于 IRR (内部收益率)，也不包含物业未来的升值或贷款本金积累。',
    formulaTitle: '计算公式',
    formulaCode: 'Cash-on-Cash Return = 年税前现金流 / 实际投入现金总额 × 100%',
    formulaVariables: [
      { label: '年现金流', desc: 'NOI减去年度还贷总额（贷款本息）' },
      { label: '实际投入现金总额', desc: '首付 + 过户成本 + 前期即时的资本性支出——不是物业的全部购买价' },
    ],
    exampleTitle: '演算示例',
    exampleContent: '你以120万美元买下一处物业，首付25%（30万美元），加上3万美元的过户成本和即时维修，实际投入现金总额是33万美元。年NOI是8.4万美元，年度还贷（本息）是5.4万美元。\n\n年现金流 = $84,000 − $54,000 = $30,000\nCash-on-Cash Return = $30,000 / $330,000 = 9.1%\n\n对比这个物业的Cap Rate（$84,000 / $1,200,000 = 7.0%）——在此贷款结构下，首年现金回报率 (9.1%) 高于无杠杆 Cap Rate，因为年还贷支出相对于物业净收入留出了较高的自有现金分配空间。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '为什么Cash-on-Cash Return通常和Cap Rate不一样？',
        answer: 'Cap Rate 评估的是不带贷款的物业本身净收益率（Cap Rate = NOI / 购买价格）；Cash-on-Cash Return 衡量的是实际自有现金投入扣除还贷后的到手现金回报（CoC = (NOI - 年度还贷总额) / (首付 + 过户费用 + 即时 CapEx)）。本金摊销减少首年可分配现金流，前期费用增加实际现金投入，两者会影响首年现金回报率；但其是否低于 Cap Rate，须按上述公式结合具体输入计算，不能仅凭贷款名义利率判断。还贷中本金偿还形成的权益积累将在中长期或退出时体现，与首年现金到账收益不是同一维度的指标。',
      },
      {
        question: '什么算"投入现金"？',
        answer: '首付、过户成本、贷款手续费，以及物业出租前需要的即时维修或升级支出。不包括购买价里通过贷款融资的部分。',
      },
      {
        question: 'Cash-on-Cash Return 是不是越高越好？',
        answer: '不一定——非常高的Cash-on-Cash Return也可能意味着高杠杆、高风险（相对较小的首付、较大的贷款）。建议结合月供还款额一起看，了解你的风险缓冲空间有多大。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '收支平衡比率 (Break-Even Ratio) 计算器', slug: 'break-even-ratio' },
      { title: '1031 Exchange 递延税计算器', slug: '1031-exchange' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
    ],
  },
  loanPayment: {
    metaTitle: '商业地产贷款月供计算器 — 等额本息与等额本金还款与气球尾款计算',
    metaDescription: '对比商业地产贷款等额本息与等额本金两种还款方式，计算每月本息还款额、利息成本支出、到期气球尾款（Balloon Payment）金额及前12个月还款摊销表。',
    h1: '商业地产贷款月供 (Loan Payment) 计算器',
    subtitle: '支持等额本息与等额本金两种还款模式切换，精准计算每月供款、利息开支及到期气球尾款。',
    whatIsTitle: '商业地产贷款还款方式与气球尾款解析',
    whatIsContent: '商业地产贷款通常采用较短的到期年限（Maturity Term，如5年、7年或10年），搭配较长的摊销年限（Amortization Term，如25年或30年）。在贷款到期日，未还清的剩余本金余额必须通过一次性“气球尾款（Balloon Payment）”偿还或重新办理再融资（Refinance）。\n\n商业贷款常见的两种还款方式：\n1. 等额本息 (Equal Installment)：每月还款总额固定不变。前期还款中利息占比较高、本金较少，因此在到期日剩余的气球尾款余额较高。\n2. 等额本金 (Equal Principal)：每月偿还固定数额的本金，利息随剩余本金减少而逐月递减，因此月供逐月下降。由于前期偿还本金速度更快，贷款到期时的气球尾款余额显著低于等额本息。',
    formulaTitle: '计算公式',
    formulaCode: '【等额本息模式】\n每月固定的本息还款额 M = P × [ r(1 + r)^n ] / [ (1 + r)^n − 1 ]\n\n【等额本金模式】\n第 m 个月的月供 M_m = (P / n) + [ P − (m − 1) × (P / n) ] × r\n每月固定偿还本金 = P / n',
    formulaVariables: [
      { label: 'P', desc: '贷款本金总额 ($)' },
      { label: 'r', desc: '月利率 (年利率 / 12)' },
      { label: 'n', desc: '总摊销期数 (摊销年限 × 12)' },
      { label: 'm', desc: '当前还款期数 (第 1 至 n 个月)' },
    ],
    exampleTitle: '对比演算示例 ($210万贷款, 6.5%利率, 25年摊销, 10年到期)',
    exampleContent: '\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '商业地产贷款中，等额本息与等额本金有什么主要区别？',
        answer: '主要区别在于本金还款速度与月供压力。等额本息每月还款金额固定，前期还款压力较小，但本金下降较慢，到期气球尾款较高；等额本金首月还款额最高、之后逐月下降，虽然前期现金流压力较大，但能更快偿还本金、大幅节省总利息支出，并显著降低到期时的再融资气球尾款金额。',
      },
      {
        question: '什么是气球尾款 (Balloon Payment)？',
        answer: '气球尾款是指贷款的实际到期年限（例如10年）短于其月供计算的摊销年限（例如25年），在贷款到期日需要一次性偿还的剩余未还清本金余额。商业地产投资者通常会在气球尾款到期前选择重新办理贷款（Refinance）或出售物业结清。',
      },
      {
        question: '商业地产贷款常见的摊销年限与到期年限是多少？',
        answer: '绝大多数商业地产贷款采用 25 年摊销年限（Amortization Term）来计算每月供款；而实际到期年限（Maturity Term）通常为 5 年、7 年或 10 年。优质核心城市的标杆资产可能争取到 30 年摊销。',
      },
      {
        question: '投资者应该如何选择还款方式？',
        answer: '如果项目前期现金流较紧、希望保持稳定的月度支出预算，通常选择【等额本息】；如果项目净营业收入（NOI）非常充沛、希望最大程度节省利息成本并降低未来到期再融资风险，选择【等额本金】更为有利。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: 'Lease vs Buy (租买对比) 计算器', slug: 'lease-vs-buy' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
    ],
  },
  apartmentBuildingMortgage: {
    metaTitle: '公寓与多户住宅商业贷款测算器 — Multifamily 贷款额度与包销测算',
    metaDescription: '依据 Agency（房利美/房地美）、商业银行、HUD 223(f) 等主流多户住宅商业贷款包销标准，双重检验 LTV 与 DSCR 约束上限，推算最高放贷金额、月供、税前现金流与现金回报率。',
    h1: '公寓与多户住宅商业贷款测算器',
    subtitle: '多户住宅（5单元以上）商业贷款测算工具。对比房利美/房地美（Agency）、商业银行与 HUD 223(f) 贷款产品，双重测算 LTV 与 DSCR 约束，推算最高可贷本金、每月还款与投资现金回报。',
    whatIsTitle: '多户住宅商业房贷如何推算放贷额度',
    whatIsContent: '多户住宅商业房贷（5 单元及以上公寓楼）与 1–4 单元的普通住宅房贷有本质区别。商业多户住宅贷款不审查投资人个人的工资 W-2 收入，而是将物业本身视为独立的经营主体，通过两个核心财务约束进行双重检验放贷额度：\n\n1. LTV 价值比率约束（Loan-to-Value）：限制最高放贷本金不得超过物业购买价格或评估值的特定百分比（商业银行通常为 70%–75%，Agency 房利美/房地美为 80%，HUD 223(f) 最高可达 87%）。\n2. DSCR 偿债覆盖率约束（Debt Service Coverage Ratio）：确保物业产生的年净营业收入（NOI）必须至少达到年度还本付息总额（ADS）的特定倍数（通常要求最低 1.25x，HUD 223(f) 教学模型常设为 1.15x）。\n\n银行或贷款机构最终批准的贷款额度，永远取【LTV 约束上限】与【DSCR 约束上限】两者的较小值（取最小者，严守风控红线）。在低 Cap Rate 市场或高利率环境下，DSCR 往往会成为限制最高贷款额的实质瓶颈。',
    formulaTitle: '放贷额度推算公式',
    formulaCode: '[1. 按 LTV 价值比率推算最高贷款额]\nMax Loan_LTV = 物业购买价格 × 最高允许 LTV 比率\n\n[2. 按最低 DSCR 门槛推算最高允许年还本付息额]\nMax ADS_DSCR = 净营业收入 (NOI) ÷ 最低允许 DSCR\n\n[3. 按 DSCR 倒推最高贷款本金]\nMax Loan_DSCR = Max ADS_DSCR ÷ 贷款常数 (Loan Constant)\n其中贷款常数 = 12 × [ r(1 + r)^n ] ÷ [ (1 + r)^n − 1 ]\n\n[4. 最终审定最高贷款额度]\n审批额度 = min( Max Loan_LTV, Max Loan_DSCR )',
    formulaVariables: [
      { label: '物业购买价格', desc: '买卖合同购买价格或独立第三方评估公允价值 ($)' },
      { label: '净营业收入 (NOI)', desc: '有效总收入（EGI）扣除运营费用（OpEx）后的真实经营结余' },
      { label: 'DSCR 审核门槛', desc: '贷款机构规定的最低覆盖倍数（如商业银行/Agency 1.25x，HUD 1.15x）' },
      { label: '贷款常数', desc: '每一美元贷款在指定利率与摊销期下每年需支付的本息比率' },
    ],
    exampleTitle: '36 单元郊区多户公寓商业贷款测算案例（总价 450 万美元，NOI $346,788）',
    exampleContent: '评估一处 36 单元郊区花园洋房式多户公寓（购买价 $4,500,000，每套月租 $1,300，GPI $561,600，空置率 5%（$28,080），OpEx $186,732，净营业收入 NOI 为 $346,788，进场 Cap Rate 为 7.71%）：\n\n• 商业银行方案（75% LTV, 1.25x DSCR, 6.50% 利率, 25年全摊销）：\n  - LTV 允许最高贷款额 (75%): $3,375,000\n  - 1.25x DSCR 允许最高年还贷额: $346,788 ÷ 1.25 = $277,430 / 年\n  - DSCR 允许最高贷款本金: $3,424,016\n  - 最终审定额度: $3,375,000（受限于 75% LTV，DSCR 具备充足安全垫）\n  - 每月还本付息: $22,788（年还贷 $273,459）\n  - 实际 DSCR: 1.27x（高于 1.25x 银行审核基准）\n  - 税前净现金流: $73,329 / 年\n  - 首付现金回报率 (CoC): 6.52%（基于 $1,125,000 首付本金）\n\n• Agency 房利美 / 房地美方案（80% LTV, 1.25x DSCR, 6.25% 利率, 30年全摊销）：\n  - LTV 允许最高贷款额 (80%): $3,600,000\n  - DSCR 允许最高贷款本金: $3,754,841\n  - 最终审定额度: $3,600,000（受限于 80% LTV）\n  - 每月供款: $22,166（年还贷 $265,990）\n  - 税前净现金流: $80,798 / 年（基于 $900,000 首付现金回报率达 8.98%）\n\n*注：本案例为多户公寓商业贷款标准教学模型，用于说明 LTV 与 DSCR 双重约束机制。*',
    faqTitle: '多户住宅商业贷款常见问答 (FAQ)',
    faqs: [
      {
        question: '什么样的房产在贷款上属于多户住宅商业贷款（Commercial Multifamily）？',
        answer: '在美国及国际商业地产融资中，凡是拥有 5 个及以上独立居住单元（5+ residential units）的物业均被归类为商业地产多户住宅。1 到 4 单元属于普通居民住房贷款（Residential Mortgages）。商业多户贷款主要基于物业自身的租金现金流与经营收益（NOI）进行承销，而非借款人的个人所得税表。',
      },
      {
        question: '为什么银行同时审核 LTV 和 DSCR 两个指标？',
        answer: 'LTV 从资产价值角度防范跌价违约风险（强制投资人投入自有资本作为缓冲）；DSCR 从经营现金流角度防范月供逾期风险（确保物业租金足以支付房贷）。两者取低，确保放贷风控。在高利率周期，由于贷款还本付息金额显著上升，DSCR 往往比 LTV 更早触发上限。',
      },
      {
        question: 'Agency 贷款（房利美/房地美）与商业银行（Bank）贷款有何差异？',
        answer: 'Agency 贷款（Fannie Mae DUS / Freddie Mac Optigo）通常为非追索权（Non-recourse）、提供 30 年摊销、最高 80% LTV，且中长期固定利率极具竞争力，但提前还款违约金规则较为严格（通常为收益维持法 Yield Maintenance 或 Defeasance）。商业银行通常为自营资产负债表贷款，提前还款规则灵活（阶梯式违约金），但通常要求无限连带担保（Recourse）、摊销期为 20–25 年，LTV 上限多为 70%–75%。',
      },
      {
        question: '什么是 HUD / FHA 223(f) 商业贷款？',
        answer: 'HUD 223(f) 是美国联邦住房管理局（FHA）为 5 单元以上现有多户公寓收购或再融资提供的政府保险贷款。其具备全行业最高的杠杆率（最高 87% LTV）、最低的 DSCR 要求（1.15x）、最长的 35 年全额摊销无气球尾款，且完全非追索权。缺点在于前期办理手续费较高、需缴纳年度房贷保险费（MIP），且审批与交割周期通常长达 4–6 个月。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '商业地产贷款月供 (Loan Payment) 计算器', slug: 'loan-payment' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
      { title: '多户住宅资本化率 (Multifamily Cap Rate) 计算器', slug: 'multifamily-cap-rate' },
    ],
  },
  freeRentalPropertyCalculator: {
    metaTitle: '免费出租物业收益分析计算器 — 商业多户与租赁现金流全案测算',
    metaDescription: '专业级多户住宅与商业出租物业收益测算工具。一站式计算租金现金流、净营业收入 (NOI)、资本化率 (Cap Rate)、偿债覆盖率 (DSCR) 与现金回报率 (CoC)。100% 免费无注册。',
    h1: '免费出租物业收益分析计算器',
    subtitle: '多户公寓与商业租赁物业投资全案测算工具。涵盖租金收入、空置损失、运营开支、房贷偿付与投资回报率测算。完全免费，无需注册账号或订阅。',
    whatIsTitle: '出租物业现金流与投资回报如何推导',
    whatIsContent: '专业的出租物业财务分析遵循三层收益递进逻辑：\n\n1. 顶层物业运营收益：总潜在租金（GPI）加上停车位/洗衣房等杂项收入，扣除正常化空置与坏账损失，得出有效总收入（EGI）。再扣减实际运营开支（房产税、保险、维修维护、物业管理、公共能耗与储备金），锁定净营业收入（NOI）。\n\n2. 债务偿付与覆盖：从 NOI 中扣除年度房贷本息偿付额（ADS），即为投资人实际落袋的税前净现金流。贷款银行依据 DSCR（NOI ÷ ADS）检验现金流防违约安全边际（通常要求 ≥ 1.25x）。\n\n3. 投资人实际回报率：无杠杆资产收益由资本化率衡量（Cap Rate = NOI ÷ 购买价）；自有出资资金的杠杆收益由现金回报率衡量（CoC = 年现金流 ÷ 实际自付总现金）。',
    formulaTitle: '核心计算公式',
    formulaCode: '[1. 净营业收入 (NOI)]\nNOI = 有效毛收入 (EGI) − 运营支出 (OpEx)\n\n[2. 税前年净现金流]\n现金流 = NOI − 年度还贷总额 (ADS)\n\n[3. 资产回报率 (Cap Rate)]\nCap Rate = (NOI ÷ 购买总价) × 100%\n\n[4. 杠杆现金回报率 (Cash-on-Cash)]\nCash-on-Cash = (税前现金流 ÷ 实际自付总现金) × 100%\n\n[5. 偿债覆盖率 (DSCR)]\nDSCR = NOI ÷ 年度还贷总额',
    formulaVariables: [
      { label: '有效毛收入 (EGI)', desc: '潜在租金总额加其他杂项收益扣减空置与坏账损失' },
      { label: '运营支出 (OpEx)', desc: '房产税、房屋保险、日常维修、第三方管理费、公共水电及资本置换储备金' },
      { label: '年度还贷总额 (ADS)', desc: '12 个月的房贷本息偿付总和' },
      { label: '实际自付总现金', desc: '首付现金加上过户交易杂费与初期流动性储备金' },
    ],
    exampleTitle: '4 单元独栋连体出租物业实操测算（总价 70 万美元，NOI $45,500）',
    exampleContent: '评估一处 4 单元居住型出租物业（购买价 $700,000，4 套单元月租 $1,500/套，年毛租金 $72,000，空置率 5%（$3,600），OpEx $22,900）：\n\n• 顶层运营收益：\n  - 潜在租金总额 (GPI): $72,000\n  - 空置与坏账扣除 (5.0%): $3,600\n  - 有效总收入 (EGI): $68,400\n  - 运营开支 (占比 33.48%): $22,900（房产税 $8,800，保险 $3,200，维护 $5,400，管理费 $3,600，置换储备 $1,900）\n  - 就位净营业收入 (NOI): $45,500\n  - 无杠杆资本化率 (Cap Rate): 6.50%（$45,500 ÷ $700,000）\n\n• 抵押贷款融资（70% LTV, 6.50% 利率, 30年全摊销）：\n  - 贷款总额: $490,000\n  - 自有首付 (30%): $210,000\n  - 交易过户杂费 (2%): $14,000\n  - 实际自付总现金: $224,000\n  - 每月还本付息: $3,097\n  - 年度还贷总额 (ADS): $37,166\n  - 偿债覆盖率 (DSCR): 1.22x（$45,500 ÷ $37,166）\n\n• 底层净现金流与投资回报：\n  - 税前年净现金流: $45,500 − $37,166 = $8,334（约合每月 $694.50）\n  - 全额自付现金回报率 (All-In CoC): 3.72%（基于 $224,000 总投入现金）\n  - 首付现金回报率 (Down-Payment CoC): 3.97%（基于 $210,000 首付款）\n  - 收支平衡比率 (BER): 87.82% [($22,900 + $37,166) ÷ $68,400]\n\n*注：本案例为标准居住型出租物业教学测算模型，用于说明小户型物业的现金流承销原理。*',
    faqTitle: '出租物业收益分析常见问答 (FAQ)',
    faqs: [
      {
        question: '为什么这个出租物业计算器完全免费且不强制注册？',
        answer: '市面上大多数商业地产或多户住宅分析软件通常要求提供商业邮箱甚至设立付费墙。我们认为基础的商业地产数学计算与包销逻辑应当对所有投资者、经纪人与分析师公开透明。本工具 100% 在您的本地浏览器运行，不搜集隐私数据。',
      },
      {
        question: 'Cap Rate 与 Cash-on-Cash Return 有何本质区别？',
        answer: 'Cap Rate 衡量的是不考虑任何贷款、全款买下时的资产内在运营回报率（NOI ÷ 购买价），便于横向比较不同城市或物业；Cash-on-Cash 衡量的是您实际自掏腰包的真金白银（首付与交易费）在偿还完房贷之后的现金回报效率。',
      },
      {
        question: '运营支出（OpEx）应该包含哪些项目，不包含哪些？',
        answer: 'OpEx 必须包含房产税、灾害与责任险、日常维修保养、专业物业管理费、公摊水电以及未来资本性改造的置换储备金（Replacement Reserves）。OpEx 严禁包含房贷本息偿还、折旧摊销以及业主的个人所得税。',
      },
      {
        question: '贷款机构如何通过 DSCR 约束出租物业的贷款额度？',
        answer: '商业银行与 Agency（房利美/房地美）要求 DSCR 至少达到 1.20x 至 1.25x。这意味着物业产生的净收入必须超出年度房贷还款 20% 到 25% 以上，确保在租客退租或市场波动时不会出现资金链断裂断供。',
      },
    ],
    relatedTitle: '相关出租物业与商业地产工具',
    relatedCalculators: [
      { title: '公寓与多户住宅商业贷款测算器', slug: 'apartment-building-mortgage' },
      { title: 'Deal Analyzer (综合承销与压力测试)', slug: 'deal-analyzer' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
    ],
  },
  dscr: {
    metaTitle: 'DSCR 计算器 — 商业地产偿债覆盖率在线计算与贷款风险评估',
    metaDescription: '输入年净营业收入（NOI）与年度还贷总额（本金+利息），在线计算商业地产偿债覆盖率（DSCR），评估贷款安全边际与商业银行放贷审核标准。',
    h1: '偿债覆盖率 (DSCR) 计算器',
    subtitle: '评估你物业产生的净营业收入（NOI）能否充足覆盖年度房贷还款，了解商业地产贷款机构的审核门槛。',
    whatIsTitle: 'DSCR 是什么，为什么重要',
    whatIsContent: '偿债覆盖率 (Debt Service Coverage Ratio, DSCR) 是商业地产贷款审核中最核心的风险衡量指标。它用物业的年净营业收入 (NOI) 除以年度还贷总额（贷款本金与利息之和），直接反映物业靠自身运营产生的现金流偿还房贷的“安全边际”。\n\n商业银行和机构贷款人普遍要求 DSCR 至少达到 1.20 至 1.25x。这意味着物业不仅要能全额还清房贷，还要保留 20%-25% 的净收入作为应对空置率上升、租金下跌或运营成本增加的风险缓冲区。',
    formulaTitle: '计算公式',
    formulaCode: 'DSCR = 年净营业收入 (NOI) / 年度还贷总额 (Annual Debt Service)',
    formulaVariables: [
      { label: '年净营业收入 (NOI)', desc: '有效毛收入减去运营支出后的净收益（未扣除房贷本息与所得税）' },
      { label: '年度还贷总额 (Annual Debt Service)', desc: '一年内支付的贷款本金与利息总和（12 个月月供之和）' },
    ],
    exampleTitle: '演算示例 ($200万商业办公楼)',
    exampleContent: '假设你拟购入一栋小型商业办公楼，购买价 200 万美元，申请贷款 150 万美元。该物业年有效毛收入 22 万美元，运营支出 7 万美元，因此年净营业收入 (NOI) 为 $150,000。\n\n按照 6.5% 利率、25 年摊销计算，每月供款为 $10,128，年度还贷总额 (Annual Debt Service) 为 $121,536。\n\nDSCR = $150,000 / $121,536 = 1.23x\n\n【结果解读】：1.23x 处在多数商业银行最低门槛 (1.20 - 1.25x) 附近。贷款机构可能会要求增加首付以降低贷款金额，或要求设立额外的还贷储备金。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '商业地产贷款常见的 DSCR 门槛是多少？',
        answer: '绝大多数商业银行、CMBS 及机构贷款人要求的最低 DSCR 门槛在 1.20x 至 1.25x 之间。优质核心资产或稳定租客的单租户 NNN 物业门槛可能放宽至 1.15x，而高风险资产（如酒店或老旧未改造物业）要求通常升至 1.35x - 1.50x。',
      },
      {
        question: '如果 DSCR 低于 1.0 会发生什么？',
        answer: 'DSCR 低于 1.0x 意味着物业产生的净收益不足以支付房贷（即出现经营性现金流缺口）。在申请新贷款时，传统商业贷款机构通常难以按常规标准通过审批，能否获批取决于具体贷款产品、借款人整体财务实力与外部现金流补充能力、增信担保措施以及贷方的承销标准（例如过渡性过桥贷款或设有充足利息储备金的方案）；在现有贷款存续期内，是否构成违约及具体后果（如启动现金流截留 Cash Sweep、要求追加保证金或构成技术性违约 Technical Default）取决于贷款合同约定的契约条款与救济机制。',
      },
      {
        question: '如何提高物业的 DSCR 以符合贷款条件？',
        answer: '主要有两种方式：一是提高 NOI（通过提升租金、降低空置率或削减运营支出）；二是降低年度还贷总额（增加首付比例以减少贷款本金、争取更低利率，或延长摊销年限）。',
      },
      {
        question: 'DSCR 和 NOI、Cap Rate 有什么关系？',
        answer: 'NOI 是计算 DSCR 的分子。在给定且可持续的 NOI、市场适用 Cap Rate 及其他交易条件下，可用 NOI ÷ Cap Rate 作估值参考（成交价并非仅由 Cap Rate 决定，还受市场流动性、买卖双方博弈与资本成本影响）；而 DSCR 则决定了在给定的 NOI 下，物业现金流在满足贷方安全边际要求的前提下最多能支持多少还贷额（进而约束最大可支持贷款规模）。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '贷款月供 (Loan Payment) 计算器', slug: 'loan-payment' },
      { title: '1031 Exchange 递延税计算器', slug: '1031-exchange' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
    ],
  },
  exchange1031: {
    metaTitle: '1031 Exchange 递延税计算器 — 商业地产资本利得税延税估算工具',
    metaDescription: '输入拟出售售价、原始成本基准、交易费用及预计综合税率，在线估算商业地产 1031 Like-Kind Exchange 置换可延迟缴纳的资本利得税及再投资目标。',
    h1: '1031 Exchange 递延税计算器',
    subtitle: '估算出售商业地产时通过 1031 同类置换（Like-Kind Exchange）可延迟缴纳的资本利得税与再投资门槛。',
    whatIsTitle: '1031 Exchange 是什么，为什么重要',
    whatIsContent: '根据美国国内税收法典第 1031 条款（IRC Section 1031），商业地产或投资性地产业主在出售物业时，只要将变现资金按规定重新投资于“同类资产（Like-Kind Property）”，即可暂缓缴纳全部或大部分资本利得税及折旧追回税。\n\n1031 Exchange 是商业地产投资者积累财富的核心税务工具，能将原本需要缴给税务局的资金留在投资组合中继续产生杠杆与收益。要实现 100% 全额延税，需满足两大规则：\n1. 新购买的目标物业总买价必须大于或等于原物业的卖出净额（Sale Price minus Selling Expenses）。\n2. 原物业出售结清后的全部净现金（Equity）必须全额投入到新物业中。',
    formulaTitle: '1031 税务拆解计算公式',
    formulaCode: '调整后基准 (Adjusted Basis) = 原始购入基准 − 累计已提折旧\n出售净所得 (Net Proceeds) = 售价 − 经纪佣金与过户费用\n变现资本利得总额 (Total Realized Gain) = 出售净所得 − 调整后基准\n§1250 折旧追回额 = min( 变现资本利得总额, 累计已提折旧 )\n剩余长期资本利得 = 变现资本利得总额 − §1250 折旧追回额\n\n应纳税款总计 = (§1250 追回额 × 25%) + (剩余利得 × 联邦长期税率 %) + (总收益 × 3.8% NIIT) + (总收益 × 州税率 %)',
    formulaVariables: [
      { label: '售价 (Sale Price)', desc: '拟出售物业的合同总销售价格（算例中为 $875,000）' },
      { label: '调整后成本基准 (Adjusted Basis)', desc: '原始购入价（$565,000）扣减持有期内累计计提的折旧总额（$132,000）= $433,000' },
      { label: '交易与经纪费用', desc: '经纪佣金、产权过户费、律师费及托管费（$52,500）' },
      { label: '§1250 折旧追回', desc: '按 25% 固定税率纳税的折旧追回部分（取总收益与累计折旧的较小者，引 IRS Topic No. 409 准则）' },
      { label: '联邦长期资本利得税率', desc: '根据 2026 年 IRS Rev. Proc. 2025-32 通告标准通常为 15%（高收入档为 20%）' },
      { label: '净投资所得税 NIIT (3.8%)', desc: '依据 IRC §1411 对投资收益开征的 3.8% 附加税' },
      { label: '州资本利得税率', desc: '各州地方所得税（全美约 0%–13.3%，本算例以 5.0% 作为参考示意）' },
    ],
    exampleTitle: '1031 置换与四项税款拆解实操案例 ($875,000 商业物业出售)',
    exampleContent: '假设以 $875,000 出售一处商业物业，过户税费与佣金为 $52,500。该物业原始买入价为 $565,000，持有期间已累计计提折旧 $132,000（适用于申报身份为 Single 单身或 Married Filing Jointly 夫妻联合申报的个人投资者，其 $389,500 变现收益已超过法定的 $200k / $250k NIIT 门槛）：\n\n1. 调整后成本基准：$565,000 原值 − $132,000 累计折旧 = $433,000。\n2. 卖出净所得：$875,000 售价 − $52,500 交易费用 = $822,500。\n3. 变现资本利得总额：$822,500 净所得 − $433,000 调整后基准 = $389,500。\n\n四项具体税款明细（若不进行 1031 置换直接交税）：\n• §1250 折旧追回税（$132,000 × 25%）：$33,000\n• 联邦长期资本利得税（剩余 $257,500 × 15%）：$38,625\n• 净投资所得税 NIIT（IRC §1411）：按 min(变现利得, MAGI − 法定门槛) 的 3.8% 征收。基准算例假定投资人年 MAGI 为 $650,000（超出 Single $200k / MFJ $250k 门槛部分大于本次收益），全额 $389,500 均适用 NIIT：$14,801。若收入刚过门槛，NIIT 适用基数将按实际超出额相应减少。\n• 州资本利得税（$389,500 × 示例 5.0%）：$19,475\n• 应纳税款总计：$33,000 + $38,625 + $14,801 + $19,475 = $105,901（占总收益的 27.19%）。\n\n【1031 置换结果】：通过合格中介人 (QI) 办理 1031 Exchange，可全额延迟缴纳全部 $105,901 税款。你需买入售价 ≥ $875,000 的新物业并将全部 $822,500 净现金转入新项目。\n\n【Boot 资金与税务口径】：若投资人选择留存 $50,000 现金不出资（或产生 $50,000 债务净减少），该 $50,000 构成应税 Boot。Boot 按照上述税率优先计税，对其缴纳相应税款，而剩余的 $339,500 资本利得仍继续享受全额延税。\n\n*税法来源：IRS Rev. Proc. 2025-32；IRC §1250；IRS Topic No. 409。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '1031 Exchange 的 45 天与 180 天时间节点是如何计算的？',
        answer: '两个时间窗口均从原物业过户交割日（Closing Date）当天开始起算：1. 必须在 45 天内向合格中介人 (QI) 书面指定拟购买的目标备选物业（最多可指定 3 处）；2. 必须在 180 天内（或递交当年所得税申报表截止日前，以较早者为准）完成目标物业的产权交割。这两个时间节点极其严格，没有任何宽限期。',
      },
      {
        question: '什么是合格中介人 (Qualified Intermediary, QI)？',
        answer: '根据 IRS 规定，卖家在交易过程中绝对不能亲手触碰出售原物业所得的任何现金。必须聘请独立合规的 QI 设立托管账户接收出售资金，并在购入新物业时由 QI 直接将资金划拨至过户公司。若卖家提前或自行触碰资金，1031 Exchange 将立即失效。',
      },
      {
        question: '如果新买的物业价格低于原出售净额会怎样（Boot）？',
        answer: '如果新物业买价低于原出售净额，或未将出售净现金全部投入新项目，差额部分将被 IRS 认定为“Boot”（非同类所得），该 Boot 部分需要按规定缴纳资本利得税。',
      },
      {
        question: '1031 Exchange 可以用于个人自住所吗？',
        answer: '不可以。1031 Exchange 严格限定于“用于商业运营或投资目的的不动产（Held for Productive Use in a Trade or Business or for Investment）”。个人自住主用住宅不适用 1031 条款（自住房免税适用 IRC Section 121 条款）。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
    ],
  },
  leaseVsBuy: {
    metaTitle: 'Lease vs Buy 对比工具 — 商业地产租买决策与全周期成本分析',
    metaDescription: '输入租赁租金、递增率与购买价格、首付、贷款利率、升值预估，对比商业企业或投资者 5-15 年持有周期内的租赁与自购总成本及净资产积累。',
    h1: 'Lease vs Buy (租买对比) 计算器',
    subtitle: '对比商业地产租赁方案与购买自用方案的全周期财务成本、现金流支出与资产增值收益。',
    whatIsTitle: 'Lease vs Buy 是什么，为什么重要',
    whatIsContent: 'Lease vs Buy（租赁与购买对比）分析是商业企业（Owner-Occupier）与商业地产投资者在确定办公楼、零售门面或仓储物流空间时的核心财务决策工具。\n\n租赁方案前期资金占用少、灵活度高，但付出的所有租金均为纯开支，期末无法积累任何资产权益；购买方案虽然需要支付前期首付（Down Payment）与按揭还款，但每月还贷中的本金部分（Principal Paydown）转化为硬性资产储备，且能享受物业长期增值的红利。本计算器将两者的全周期现金流支出与退出变现净收益放在同一标准下进行并排对比。\n\n假设边界说明：本交互计算器在“运营费用中性”（等效于 NNN 净租约）的口径下，对比房贷本息支出与基础租金；若您对比的是房东承担房产税、保险与维修的毛租约（Gross Lease），请结合《买房 vs 租房决策指南》计入持有期运营费用。',
    formulaTitle: '计算公式',
    formulaCode: '租赁方案总支出 = 逐年累加 [ 年租金 × (1 + 租金年涨幅)^年数 ]\n购买方案净成本 = 首付 + 累计还贷总额 − 退出时卖出净变现所得\n退出时卖出净变现 = 购买价格 × (1 + 预估增值率)^年数 × (1 − 卖出成本%) − 剩余贷款余额',
    formulaVariables: [
      { label: '月租金与递增率', desc: '首年基础月租金及合同约定的年租金递增比例 (通常为 2.5% - 3.5%)' },
      { label: '购买价格与首付', desc: '物业买价及首付款比例 (商业自用贷款如 SBA 504/7(a) 首付低至 10%-20%，常规商业贷款为 25%)' },
      { label: '退出增值与卖出成本', desc: '持有期末预估的年均资产增值率及卖出时支付的经纪佣金与过户费 (通常为 5%-6%)' },
    ],
    exampleTitle: '10 年期租买对比演算示例 ($180万买价 vs $1万月租)',
    exampleContent: '假设一家商业企业计划使用一处办公空间 10 年：\n- 方案 A (租赁)：首年月租金 $10,000，年递增率 3.0%。10 年累计支付租金总额为 $1,375,666。\n- 方案 B (购买)：买价 $1,800,000，首付 25% ($450,000)，贷款 $1,350,000 (利率 6.5%, 25 年等额本息摊销)。年均增值 3.0%，第 10 年卖出佣金成本 5%。\n  - 10 年累计支付贷款本息总额（基于 25 年等额本息摊销计划，每月还款 $9,115.30 × 120 个月）：$1,093,836\n  - 第 10 年物业估值升至 $2,419,049，扣除卖出成本及剩余贷款余额 ($1,046,403) 后，净变现拿回现金：$1,251,694\n  - 购买方案 10 年实际净成本 = $450,000 + $1,093,836 − $1,251,694 = $292,142\n\n【对比结论】：在该场景下，10 年持有期内购买方案相比租赁方案可节省现金成本约 $1,083,524。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '企业在什么情况下应该选择租赁而非购买？',
        answer: '如果企业处于初创或爆发式扩张期、现金流需要优先投向主营业务扩张，或者业务地点具有不确定性（未来 3-5 年可能需要扩租或搬迁），选择【租赁】更为明智，可避免沉淀大量资本于房地产中。',
      },
      {
        question: '自用企业购买商业地产有什么特殊的贷款优惠？',
        answer: '在美自用企业（占用面积超过 51%）可以申请美国小企业管理局 (SBA) 提供的 SBA 504 或 SBA 7(a) 贷款。这类贷款首付比例低至 10%，且提供长达 25 年的固定利率长周期融资，大幅降低了购买门槛。',
      },
      {
        question: '购买方案中的“净成本”是如何算出来的？',
        answer: '购买方案的净成本考虑了变现所得：净成本 =（首付款 + 持有期内付出的全部房贷本息）减去（持有期末卖掉物业拿回的净现金）。因为卖掉物业时拿回的现金远远超过了付出的本金，所以长期来看购买的净成本通常显著低于租赁。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '贷款月供 (Loan Payment) 计算器', slug: 'loan-payment' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
    ],
  },
  breakEvenRatio: {
    metaTitle: '收支平衡比率 (Break-Even Ratio) 计算器 — 商业地产空置与抗风险能力评估',
    metaDescription: '在线计算商业地产收支平衡比率 (Break-Even Ratio) 与盈亏入住率 (Break-Even Occupancy)，评估物业固定支出负担与商业银行风控标准。',
    h1: '收支平衡比率 (Break-Even Ratio) 计算器',
    subtitle: '评估商业地产的固定支出负担比例，并估算覆盖所有运营支出与房贷所需的盈亏入住率。',
    whatIsTitle: 'Break-Even Ratio 是什么，为什么重要',
    whatIsContent: '收支平衡比率（Break-Even Ratio，BER）衡量物业运营支出与年度还贷总额占当前有效毛收入（EGI）的比例。BER 是收入负担比率，不是出租率。BER 越低，说明当前有效收入对固定支出的覆盖缓冲越大。在商业地产承销中放贷机构的风险偏好差异极大，本站示例测算参考 ≤85% 规则，但需注意这并非通用的法定或银行硬性审批门槛。\n\n盈亏入住率（Break-Even Occupancy，BEO）是另一个使用潜在毛收入（GPI）计算的简化指标，用于估算覆盖运营支出和债务偿付所需的入住水平。\n\n需要注意的是，BEO 是简化估算，假设收入随入住率同比变化，且未单独建模其他收入、不同租金、租户结构及随入住率变化的运营费用，因此不能代替完整现金流模型。',
    formulaTitle: '计算公式',
    formulaCode: 'Break-Even Ratio (收支平衡比率) = (运营支出 + 年度还贷总额) / 年有效毛收入 (EGI) × 100%\nBreak-Even Occupancy (盈亏入住率) = (运营支出 + 年度还贷总额) / 潜在毛收入 (GPI) × 100%',
    formulaVariables: [
      { label: '年度运营支出 (Operating Expenses)', desc: '物业维持日常运营所需的全部固定与变动开支（房产税、保险、管理费、维修等）' },
      { label: '年度还贷总额 (Annual Debt Service)', desc: '物业按揭贷款全年的本金与利息还款总额 (12 × 月供)' },
      { label: '年有效毛收入 (Effective Gross Income)', desc: '潜在租金总收入扣除预期空置与欠租损失后的实际毛收入 (EGI)' },
    ],
    exampleTitle: '24户多户住宅盈亏平衡演算示例',
    exampleContent: '假设你评估一处潜在毛收入 (GPI) 为 $336,000 的24户多家族商业物业。在扣除 5% 空置损失后，有效毛收入 (EGI) 为 $319,200。年度运营支出为 $92,000，按揭贷款年度还贷总额为 $170,152：\n\n刚性固定支出总额 = $92,000 + $170,152 = $262,152\n收支平衡比率 (BER) = ($262,152 / $319,200) × 100% = 82.13%\n盈亏入住率 (BEO) = ($262,152 / $336,000) × 100% = 78.02%\n\n【结果解读】：BER 为 82.13%，满足本站示例设定的 ≤85% 风险参考规则；需明确这并非所有贷款机构适用的通用审批标准，实际承销门槛因具体放贷机构、贷款产品及物业资质而异。BEO 显示该物业在简化假设下需要维持约 78.02% 的入住率才能覆盖账面刚性支出。注：BEO 是简化估算，假设物业收入随入住率同比变化，且未单独建模其他收入和随入住率变化的运营费用。\n\n*注：此为演示计算逻辑的假设演算示例，不代表真实挂牌、成交或投资建议。*',
    faqTitle: '常见问题',
    faqs: [
      {
        question: '商业地产放贷机构对 Break-Even Ratio 有统一的审批门槛吗？',
        answer: '没有全行业通用的法定或统一标准。放贷机构对 Break-Even Ratio 的考量因贷款类型（机构贷款、CMBS、过桥贷款等）、资产类型与借款人增信而异。部分常规商业贷款在承销经验上常以 80% 至 85% 作为参考区间，但本站示例中的 ≤85% 仅作为教学测算示意规则，实际能否获批取决于贷方的全盘核保。',
      },
      {
        question: 'Break-Even Ratio、Break-Even Occupancy 和 DSCR 有什么区别与联系？',
        answer: 'DSCR = NOI / Debt Service，关注净营业收入覆盖还贷的倍数；\nBER = (Operating Expenses + Debt Service) / EGI，衡量固定支出占当前有效毛收入的比例；\nBEO = (Operating Expenses + Debt Service) / GPI，才是简化的保本入住率估算。\n这三个指标从不同角度评估偿债能力与下行风险，切勿将 BER 与 BEO 混为一谈。',
      },
      {
        question: '如何有效降低物业的收支平衡比率？',
        answer: '主要途径有三：1. 降低贷款债务（增加首付比例、争取更低利率或延长摊销年限）；2. 优化运营成本（重新竞标物业保险、申请房产税减免）；3. 提升毛收入（增设停车场/广告牌等额外收入来源）。',
      },
    ],
    relatedTitle: '相关计算器',
    relatedCalculators: [
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
    ],
  },
  capRateBenchmarksGuide: {
    metaTitle: '全美 Cap Rate 示意区间指南 — 市场层级与物业类型 (教学参考)',
    metaDescription: '教学参考：全美一二三四级市场层级及多户住宅、工业、办公、零售、酒店、自存仓等商业地产的 Cap Rate 收益率示意区间与定价逻辑。',
    h1: 'Cap Rate 示意区间指南：市场层级 × 物业类型',
    subtitle: '基于商业地产估值逻辑与机构定性框架，整理主要商业资产与市场层级的 Cap Rate 教学测算示意区间。',
    disclaimer: 'Cap Rate 会随资本市场行情与利率环境波动。除明确标注援引 The Boulder Group《2026年三季度净租金研究报告》（2026年10月7日发布）的数据外，本页其余区间均为用于教学建模的假设方向性参考基准，不代表实时报价——做投资决策前，请务必核实最新可比成交数据。',
    propertyTypeTitle: '按物业类型的全美 Cap Rate 参考区间（教学测算示意）',
    propertyTypeTableHeader: {
      type: '物业类型 / 细分分类',
      range: '方向性参考区间（教学测算示意）',
      notes: '说明与市场交易特征',
    },
    propertyTypes: [
      { propertyType: '多户住宅（Multifamily）— Class A，核心市场', range: '4.50% – 5.25% (示意区间)', notes: '所有资产类型里最紧俏的，机构资金最青睐这个赛道' },
      { propertyType: '多户住宅 — Class B，次级市场', range: '5.50% – 6.50% (示意区间)', notes: '典型的增值型（value-add）多户住宅交易最常见的区间' },
      { propertyType: '多户住宅 — Class C，三级市场', range: '6.50% – 7.00% (示意区间)', notes: '收益更高但运营与空置风险上升，处于多户 4.50%–7.00% 全美基准内' },
      { propertyType: '工业地产（Industrial）— Class A / 大宗物流仓储', range: '5.00% – 6.25% (示意区间)', notes: '2022年加息周期后表现最抗跌的资产类型之一' },
      { propertyType: '工业地产 — 单租户净租赁（Net Lease）', range: '5.25% – 6.00% (示意区间)', notes: '工业地产里最紧俏的细分类型，主要看租户信用等级与租期' },
      { propertyType: '工业灵活空间（Flex）/ 户外储存（IOS）', range: '6.50% – 7.50% (示意区间)', notes: '符合工业 5.00%–7.50% 总体基准，区间反映租户和租期差异' },
      { propertyType: '办公楼（Office）— Class A (CBD 地标)', range: '5.75% – 7.50% (示意区间)', notes: '优质租户向高质量资产集中的地标办公楼，具备长期租约与较优抗跌性' },
      { propertyType: '办公楼 — Class B (郊区办公)', range: '7.50% – 9.50% (示意区间)', notes: '租户议价空间大，再招租难度与后续资本开支 (CapEx) 推高资本化率' },
      { propertyType: '办公楼 — Class C (次级/改造物业)', range: '9.50% – 11.25% (示意区间)', notes: '次级与三级市场折价明显，处于办公 5.75%–11.25% 风险定价高位' },
      { propertyType: '零售（Retail）— 有超市锚定的社区商业中心', range: '5.75% – 6.50% (示意区间)', notes: '日常刚需客流稳定，目前零售细分类型里需求最旺的一类' },
      { propertyType: '零售 — 无锚定的小型商铺（Strip Center）', range: '7.00% – 9.00% (示意区间)', notes: '区间在零售 5.50%–9.25% 基准内，取决于租户组合和租约条款' },
      { propertyType: '单租户净租赁 (NNN) — 投资级企业租户', range: '6.00% – 6.75% (示意区间)', notes: '投资级信用示例区间（6.00%–6.75%）；The Boulder Group 2026 Q3 净租金报告（2026-10-07）统计全国单租户净租金综合均值为 6.92%（Retail 6.69%、Industrial 7.28%、Office 8.00%）' },
      { propertyType: '单租户净租赁 (NNN) — 非投资级 / 加盟商', range: '7.00% – 8.00% (示意区间)', notes: '加盟商或未评级租户担保，承担相应风险溢价（7.00%–8.00% 细分区间，处于全美 NNN 6.00%–8.00% 总体高位）' },
      { propertyType: '酒店 — 豪华/全服务型', range: '6.50% – 7.50% (示意区间)', notes: '高端旅游及休闲需求支撑溢价，受地段与品牌壁垒保护' },
      { propertyType: '酒店 — 郊区/精选服务型', range: '7.50% – 9.50% (示意区间)', notes: '区域型中端连锁酒店教学建模示例区间' },
      { propertyType: '酒店 — 经济型/有限服务型', range: '9.50% – 11.50% (示意区间)', notes: '以更高名义回报补偿日常运营维护与折旧重置储备金需求，在酒店 6.50%–11.50% 总体基准内' },
      { propertyType: '自存仓（Self-Storage）— Class A，核心市场', range: '5.00% – 6.00% (示意区间)', notes: '优质资产的Cap Rate已经压缩到接近多户住宅的水平' },
      { propertyType: '自存仓 — Class B，次级市场', range: '6.00% – 7.50% (示意区间)', notes: '现金流稳定，具备运营提升空间' },
      { propertyType: '自存仓 — Class C，三级市场', range: '7.50% – 9.00% (示意区间)', notes: '在自存仓 5.00%–9.00% 基准内，高收益率补偿偏小的人口腹地风险' },
      { propertyType: '医疗办公楼（Medical Office）', range: '6.00% – 7.50% (示意区间)', notes: '长租约和优质租户信用支撑了定价' },
      { propertyType: '数据中心（Data Centers）', range: '4.50% – 5.50% (示意区间)', notes: '受AI/云计算基础设施需求推动大幅压缩，是目前商业地产最紧俏的类型之一' },
    ],
    marketTierTitle: '按城市/都市圈市场层级的调整幅度',
    marketTierIntro: '行业普遍用“市场层级（Market Tier）”来描述不同城市相对全美平均水平的定价差异，而不是给每个城市单独定一个精确数字。核心/门户市场比三级市场通常紧俏 75-150 个基点 (0.75%-1.5%)。',
    marketTierTableHeader: {
      tier: '层级',
      metros: '代表都市圈',
      pricing: '相对全美平均定价水平',
    },
    marketTiers: [
      {
        tier: '一级 — 核心门户市场',
        metros: '纽约、洛杉矶、旧金山湾区、波士顿、华盛顿特区、芝加哥、西雅图、圣地亚哥、迈阿密',
        pricing: '比三级市场紧俏75-150个基点（0.75%-1.5%）；资金池最深、进入门槛最高',
      },
      {
        tier: '二级 — 主要次级市场',
        metros: '奥斯汀、达拉斯-沃斯堡、休斯顿、亚特兰大、丹佛、凤凰城、纳什维尔、夏洛特、明尼阿波利斯、费城、波特兰（俄勒冈州）',
        pricing: '大致持平或略高于全美平均水平；流动性强，阳光地带（Sunbelt）市场持续吸引机构资金流入',
      },
      {
        tier: '三级 — 成长型/新兴次级市场',
        metros: '罗利-达勒姆、奥兰多、坦帕、盐湖城、圣安东尼奥、萨克拉门托、拉斯维加斯、哥伦布、印第安纳波利斯、堪萨斯城',
        pricing: '比二级市场略宽，通常高出全美平均水平25-75个基点',
      },
      {
        tier: '四级 — 三级/较小市场',
        metros: '上表未列出的较小都市圈（例如孟菲斯、路易维尔、俄克拉荷马城、弗雷斯诺、阿尔伯克基）',
        pricing: '通常比一级门户市场宽150-250个基点以上；流动性较弱，招租周期更长',
      },
    ],
    chineseInvestorTitle: '给在美华人投资者的补充说明',
    chineseInvestorContent: '在美华人投资者比较集中的几个市场——洛杉矶、旧金山湾区、纽约、西雅图、休斯顿——大多属于上表里的一级或二级市场，Cap Rate普遍偏紧（意味着买入价格相对更高、租金回报率相对更低），但对应的是更强的流动性和更稳定的资产保值能力。如果你更看重现金流回报率而不是长期保值，可以考虑把目光放到二级、三级市场（比如亚特兰大、拉斯维加斯、萨克拉门托这类城市），Cap Rate通常能高出1-2个百分点，但需要更仔细评估当地的人口和就业增长趋势、以及自己是否有能力做远程资产管理。',
    faqTitle: '常见问题 FAQ',
    faqs: [
      {
        question: '为什么不给我所在城市一个精确的 Cap Rate 数字？',
        answer: '具体城市与细分商圈的成交 Cap Rate 高度依赖近期可比成交案例、租户信用、剩余租期与物业成色。本指南提供用于建模练习的假设方向性区间；实操交易前，请结合当地经纪人的近期成交案例及县级房产税评估记录进行校准。',
      },
      {
        question: '2026 年三季度公开的单租户净租金（NNN）平均 Cap Rate 是多少？',
        answer: '根据 [The Boulder Group 2026 年三季度净租金研究报告](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/)（2026 年 10 月 7 日发布），全美单租户净租金（STNL）综合平均 Cap Rate 为 **6.92%**（环比上升 10 个基点），其中零售 **6.69%**、工业 **7.28%**、办公 **8.00%**。',
      },
      {
        question: '10 年期美国国债收益率如何影响商业地产 Cap Rate？',
        answer: '机构承销通常将 Cap Rate 拆解为无风险基准利率（[美联储 H.15 10 年期美国国债收益率](https://www.federalreserve.gov/releases/h15/)）加上物业风险溢价。当国债收益率与融资成本上升时，买方通常需要更高的进场 Cap Rate 以避免负杠杆拖累现金流。',
      },
      {
        question: '市场 Cap Rate 多久变化一次？',
        answer: 'Cap Rate 随基准利率、信用利差与本地供需关系持续波动。请将本指南区间视为教学方向性参考基准，并在正式出价前向当地商业经纪索取过去 3–6 个月的实际成交案例。',
      },
      {
        question: '为什么办公楼（Office）的区间比其他物业类型宽得多？',
        answer: '2020 年以来远程办公趋势造成了办公市场显著分化：拥有长期高信用租约的核心甲级写字楼仍能维持较低 Cap Rate，而老旧郊区办公楼因高空置率与高额装修免租补贴，交易 Cap Rate 大幅走阔。',
      },
      {
        question: '投资者应与谁合作，将进场 Cap Rate 与近期可比成交案例进行对标？',
        answer: '投资者应向当地商业地产投资经纪人、持有 MAI 资质的评估师索取过去 3–6 个月的实际成交案例，并结合县级交易与税务评估记录，同时参考如 [The Boulder Group 净租赁研报](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) 等公开行业报告。',
      },
      {
        question: '跨资产类别对比 Cap Rate 与收益率时，最规范的基准方法论是什么？',
        answer: '机构标准做法是将经过 T-12 正常化调整后的年 NOI 除以收购总价计算进场 Cap Rate，再对照 [美联储 H.15 10 年期美国国债收益率](https://www.federalreserve.gov/releases/h15/) 计算风险利差，并结合增值改造的 Yield on Cost 与银行审贷的 Debt Yield 综合比较。',
      },
      {
        question: '阳光地带与中西部都会区的 Cap Rate 与东西海岸核心门户城市有何差异？',
        answer: '东西海岸一线门户城市因机构流动性高，Cap Rate 通常更紧；而凤凰城（Phoenix）、奥斯汀（Austin）、拉斯维加斯（Las Vegas）、亚特兰大（Atlanta）、印第安纳波利斯（Indianapolis）、哥伦布（Columbus）、堪萨斯城（Kansas City）、费城（Philadelphia）及斯托克顿（Stockton）等二三级都会区，通常存在约 50–150+ 个基点的示意收益率溢价。',
      },
    ],
    dataSourcesTitle: '已核验一手来源与参考出处',
    methodologyTitle: '方法论与数据边界说明',
    methodologyContent: '上表前 6 类物业区间为用于承销建模练习的方向性参考基准（教学假设），第 7 类单租户净租金（NNN）均值直接援引 The Boulder Group 2026 年 Q3 公开研报。实盘承销前请核实最新美债利率、县级税务重估及当地可比成交。',
    dataSources: [
      { org: 'The Boulder Group', reportName: 'Q3 2026 净租金研究报告（全美综合 6.92%：零售 6.69%、工业 7.28%、办公 8.00%）', date: '2026-10-07', url: 'https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/', accessed: '2026-11-29' },
      { org: 'Federal Reserve Board', reportName: 'H.15 每日基准利率发布（10年期美国国债收益率）', date: '2026-11-27', url: 'https://www.federalreserve.gov/releases/h15/', accessed: '2026-11-29' }
    ],
    relatedTitle: '相关计算器与工具',
    relatedCalculators: [
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
    ],
  },
  howToEstimateNoiGuide: {
    metaTitle: '怎么估算NOI（没有历史财务数据时的实用方法）',
    metaDescription: '卖家不愿意提供财务数据、或者你在评估新建物业/场外交易时，怎么自己重新估算一个物业的净营业收入(NOI)。',
    h1: '怎么估算NOI（哪怕没有历史财务数据）',
    subtitle: '当卖家的数字不完整、被美化过、或者干脆没有的时候，一套实用的NOI重新测算方法。',
    sections: [
      {
        title: '为什么不能直接相信卖家给的NOI',
        content: '卖家有充分的动机把NOI做得尽可能好看——有时候甚至好看到站不住脚。常见的美化手法包括：加回一些换了新业主之后根本不成立的支出项（比如业主自己管理、没有真实的管理费支出）、还没体现在支出里的延期维护、或者刚好挑了一段异常强劲的12个月做trailing-12。除此之外，很多交易——场外物业、新建物业、"原样出售"的困境资产——本身就几乎没有可验证的财务历史。这两种情况下，你都需要有能力从零开始自己搭一个NOI估算，而不是照单全收对方给的数字。',
      },
      {
        title: '方法一：完全按市场数据重新测算（没有任何财务数据可用）',
        content: '当你手头没有任何卖家提供的数字可参考时——常见于场外交易、新建物业，或者卖家干脆不愿意给账本的情况——按市场数据搭一份Pro Forma（预测财务表）：\n\n1. 估算总潜在收入：从附近同类物业最近的租约里拉可比租金（当地经纪人的租金对比数据，或者公开挂牌数据里的户型信息），乘以户数/面积。\n2. 套用市场空置和坏账假设：参照美国货币监理署 [OCC《商业地产信贷手册》](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 规范，采用子市场真实空置率，切勿假设 0% 空置。\n3. 套用符合行业标准的支出比率：运营支出占有效毛收入的比例因物业类型而异——多户住宅通常在有效毛收入的35%-45%左右，而净租赁的工业地产或零售物业可能低很多（10%-20%），因为大部分运营成本由租户承担。用适合你这个具体物业类型和租约结构的比率，不要不分类型套用一个通用经验值。\n4. 相减得到NOI：有效毛收入减去估算的运营支出。\n\n这个方法不会精确到分毫，但能给你一个站得住脚的区间去做尽调——更重要的是，这是你自己算出来的数字，不是一个卖家有动机美化的数字。',
      },
      {
        title: '方法二：从Trailing-12（近12个月）或租约清单重新测算',
        content: '如果你确实拿到了一些财务文件，不要直接采信最终的NOI数字，而是逐项重新核算：\n\n- 拿租约清单对照Trailing-12的实际收款：实际收到的租金和租约清单上声称"已出租"的数字对得上吗？如果对不上，通常说明存在租金减免、拖欠，或者有单元实际空置的时间比披露的更长。\n- 把管理费调整到市场水平：如果卖家是自己管理，需要按市场费率（通常是已收租金的3%-8%，因物业类型而异）加回一笔管理费，而不是采信一个$0或者低于市场水平的支出项——你自己接手之后大概率是需要付管理费的。\n- 仔细审查加回项（Add-backs）：一次性的项目（比如一次大额维修、一次性的法律和解费用）合理加回没问题。但如果一些经常性支出被包装成"一次性"，这就是个危险信号。\n- 核查重置准备金与延迟维护：如 [Freddie Mac Optigo® 固定利率贷款条款表](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 所示，机构放贷通常要求预提重置准备金（Replacement Reserves）；若维修保养支出明显偏低，通常意味着延期维护——这些成本很可能在你接手后不久就会体现在你自己的预算里，哪怕它们从来没出现在卖家的历史NOI里。',
      },
      {
        title: '演算示例：24 单元多户住宅真实重构过程',
        content: '你在评估一栋挂牌价 $2,800,000（每单元 $116,667）的 24 单元多户公寓。宣传册声称年 NOI 为 $250,000（名义 Cap Rate 8.93%）。通过核查 T-12 报表与实际租约清单：\n\n- 潜在总收入 (GPI)：24 单元 × 月均 $1,166.67 = $336,000/年。\n- 正常化空置与坏账：卖家报表仅计入 2% 的历史空置，但该子市场实际空置中位数为 5.0%。按审慎原则扣除 5% 空置损失 −$16,800，得到有效总收入 (EGI) $319,200。\n- 补全专业管理费：原业主自行打理物业未计管理费，按第三方专业托管标准补提 5% 管理费支出：−$15,960。\n- 正常化运营支出：物业税（$35,000）、房屋保险（$16,000）、常规维护与翻新（$20,000）、物业管理费（$15,960）、公共能耗与杂费（$5,040），合计运营支出 (OpEx) 为 $92,000/年（占有效毛收入的 28.8%）。\n\n调整后真实 NOI = $319,200 (EGI) − $92,000 (OpEx) = $227,200。\n\n核心启示：卖家宣传的表面 NOI 虚高了 $22,800 (+10.0%)。该资产真实的进场资本化率 (Cap Rate) 为 8.11%（$227,200 ÷ $2,800,000），而非 8.93%。将此真实的 $227,200 NOI 带入我们的 Cap Rate、DSCR 贷款测算及 Deal Analyzer 工具中，方能得到可落地的融资额度与权益真实回报。',
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        question: '如果完全没有可比数据，运营支出比率（OpEx Ratio）通常如何估算？',
        answer: '作为教学建模起点（不可替代当地真实数据）：多户住宅常假设占有效毛收入（EGI）的 35%–45%，零售视净租或毛租约为 15%–35%，办公楼约 30%–45%，单租户 NNN 工业物业约为 10%–25%。具体比率取决于租约中谁承担税费与维修。',
      },
      {
        question: '如果卖家声称过去 12 个月 0% 空置，我该如何估算空置率？',
        answer: '对任何宣称长期 0% 空置的财务报表都要保持谨慎。按照 [OCC 商业地产信贷指南](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的审慎原则，应采用子市场常规空置率与信用损失假设（如 5%）进行压力测试。',
      },
      {
        question: '估算收入时应该用“当前合同租金”还是“市场潜力租金”？',
        answer: '基准承销必须使用当前已签约并实际收取的合同租金（In-Place Rents）。市场潜力租金只适用于后续增值改造（Value-Add）情景测算，不能当作首日放贷依据。',
      },
      {
        question: '资本性支出（CapEx）和房贷月供是否计入 NOI？',
        answer: '不计入。NOI 等于有效毛收入减去日常运营费用（房产税、保险、物业管理、水电与日常维修）。房贷本息、所得税及大型资本性支出均在 NOI 之后扣除，但机构贷款常在测算放贷时先扣除重置准备金（见 [Freddie Mac Optigo® 条款表](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）。',
      },
      {
        question: '重构 NOI 时为什么不能直接照抄卖家的历史房产税账单？',
        answer: '在许多美国州份（如得州、佛州），物业过户会触发按新成交价进行的房产税重估。务必查询当地县评估区最新税率并按成交价重算过户后税负。',
      },
    ],
    dataSourcesTitle: '主要承销参考出处',
    dataSources: [
      '美国货币监理署 OCC，[《商业地产信贷监理手册 (2.0版)》](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 租约核实、运营报表重构、空置损失与准备金规范。',
      'Freddie Mac Multifamily，[Optigo® 固定利率贷款条款表 (2026年4月)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 税费托管、重置准备金要求与 1.25x 摊销口径 DCR。',
      '文中 24 单元公寓案例（$2,800,000 挂牌价 / $227,200 NOI）为教学假设示例。核实 NOI 后可在 [Cap Rate 计算器](https://crecalculators.com/zh/calculators/cap-rate/) 测算估值，并对照 [美国 Cap Rate 基准指南](https://crecalculators.com/zh/guides/cap-rate-benchmarks-by-city/)。'
    ],
    relatedTitle: '相关工具',
    relatedCalculators: [
      { title: '净营业收入 (NOI) 计算器', slug: 'noi' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
    ],
  },
  exchange1031ProcessGuide: {
    metaTitle: '1031 Exchange 完整操作流程 — 45/180天时限详解',
    metaDescription: '一步步讲解1031 Exchange的完整操作流程——怎么安排卖房交易、怎么找合格中介、怎么在45天确定置换物业、180天内完成交割。',
    h1: '1031 Exchange 完整操作流程，一步步讲解',
    subtitle: '怎么正确安排一次1031 Exchange——从找合格中介，到45天和180天两个硬时限。',
    sections: [
      {
        title: '6个操作步骤',
        content: '1. 找一个合格中介（Qualified Intermediary，QI）——必须在卖房交易交割之前完成。 这是整个流程里时间最敏感的一步：你的置换结构必须在原物业卖出交割之前就搭建好。如果你先完成交割，之后再想设置置换结构，就已经晚了——这次置换会直接失效。\n2. 卖出你的原物业（relinquished property）。 交割时，卖房所得会直接进到QI手里。你绝对不能实际或"推定"（constructive）接触到这笔钱——哪怕资金只是短暂地进过你自己的账户，这次置换也会失败。\n3. 在45个自然日内，以书面形式确定置换物业。 计时从原物业交割那天开始（不是你决定要做置换的那天）。这份书面确认必须签字，交付给你的QI——只是口头跟经纪人提一句是不算数的。\n4. 在180个自然日内完成置换物业的交割。 这和第3步是同一个计时周期——不是45天再加一个独立的180天，180天的期限是从同一个起点开始同步计算的。如果你当年的报税截止日期在第180天之前到来（而且你没有申请延期），那就以更早的这个日期为准。\n5. QI把资金转过去完成置换物业的交割。 卖出原物业的必须是同一个纳税主体（同一个人或同一个实体）来收购置换物业——这叫"同一纳税人"规则。\n6. 在报税表上申报这次置换（[IRS Form 8824](https://www.irs.gov/forms-pubs/about-form-8824)）。 你的CPA需要两笔交易各自的交割结算单（closing statement）。',
      },
      {
        title: '45天确认期的三种识别规则',
        content: '你不需要只锁定一个置换物业。IRS允许用以下任意一种方式来确定候选物业：\n\n- 三处物业规则（3-Property Rule）：最多确定三处候选置换物业，不管它们加起来的总价值是多少。\n- 200%规则：确定超过三处物业，只要它们加起来的公允市场价值不超过你卖出物业价值的200%。\n- 95%规则：确定任意数量、任意价值的物业，只要你最终实际收购的部分达到所确定总价值的至少95%。\n\n大多数投资者用"三处物业规则"——锁定一个主要目标，再加一到两个备选，防止主目标在尽调阶段出问题。',
      },
      {
        title: '怎么选合格中介（QI）',
        content: 'QI要在整个置换周期里持有你的卖房所得，所以这不是一个只看价格就能做的决定。几个值得核实的点：\n\n- 哪些人法律上不能做你的QI：过去两年内为你服务过的律师、CPA、房产经纪人，你的直系亲属，或者任何你和家人合计控股超过10%的实体——这些人都不能担任你的QI。\n- 你的资金怎么被持有：具体问清楚，资金是放在独立的合格托管账户（qualified escrow account，更安全），还是和QI公司自己的日常运营资金混在一起（如果QI自己出现财务问题，风险更大）。\n- 诚信担保金（Fidelity Bond）和职业责任保险（E&O Insurance）：靠谱的QI公司这两样都会有——要对方提供证明，不要只听口头承诺。',
      },
      {
        title: '容易把整个置换搞砸的常见错误',
        content: '- 交割之后才去找QI——最常见、也最致命的错误；一旦发生，事后没有任何补救办法。\n- 哪怕短暂接触卖房所得——这会立刻导致置换失效（术语叫"推定接收"，constructive receipt）。\n- 以为45天或180天的期限可以延长——一般是不能延长的，除非是联邦宣布的灾区。\n- 等交割完成之后才开始找置换物业——45天过得很快，尤其是在竞争激烈的市场；应该在挂牌卖出原物业的同时就开始并行寻找置换物业，而不是等卖出去之后再找。\n- 只确定一处物业、没有备选——如果这单交易在尽调阶段黄了，你可能没有足够的时间在45天窗口内重新确定别的置换物业。',
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        question: '我可以用 1031 Exchange 置换美国境外的物业吗？',
        answer: '不可以。根据 [IRS 1031 官方规则](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)，美国境内的不动产只能与美国境内的其他不动产构成“同类（Like-Kind）”置换，不能置换成境外物业。',
      },
      {
        question: '如果没能在 45 天内锁定或 180 天内交割怎么办？',
        answer: '依据 [26 U.S.C. § 1031](https://www.law.cornell.edu/uscode/text/26/1031)，45 天识别期与 180 天交割期为法定硬性期限（仅联邦灾难公告区等极少数法定情形可获延期）。逾期未完成则置换失效，需按正常应税出售缴纳资本利得税。',
      },
      {
        question: '我可以买一个价格更低的替代物业吗？',
        answer: '可以，但为了实现 100% 延税，新物业买价通常须等于或高于原物业，且须将全部净卖房款重新投入并替代等额债务。拿走现金或净减少负债会产生应税“补价（Boot）”，并按 [IRS Topic No. 409](https://www.irs.gov/taxtopics/tc409) 优先计税。',
      },
      {
        question: '设备、车辆或无形资产可以做 1031 延税置换吗？',
        answer: '不能。现行 [26 U.S.C. § 1031](https://www.law.cornell.edu/uscode/text/26/1031) 仅适用于商业或投资用途的不动产（Real Property），动产与无形资产已不再适用。',
      },
      {
        question: '哪些人不能担任我的合格中介人（QI）？',
        answer: '过去两年内为您代理过事务的律师、注册会计师（CPA）、房产经纪人、雇员以及近亲属或受控关联实体通常被依法排除（见 [IRS Form 8824 说明](https://www.irs.gov/forms-pubs/about-form-8824)）。',
      },
    ],
    dataSourcesTitle: 'IRS 与美国法典官方出处',
    dataSources: [
      '美国国税局 IRS，[《不动产同类置换税务指南 (1031)》](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips) — 45/180 天期限、合格中介人及 Boot 规则。',
      'Cornell LII，[26 U.S.C. § 1031 法典原文](https://www.law.cornell.edu/uscode/text/26/1031) — 不动产适用范围与法定时限。',
      '美国国税局 IRS，[关于 Form 8824 申报表](https://www.irs.gov/forms-pubs/about-form-8824) — 置换申报、应税利得与税基结转。',
      '美国国税局 IRS，[Topic No. 409 资本利得税](https://www.irs.gov/taxtopics/tc409) — 长期资本利得税率与 25% §1250 折旧追回税率。'
    ],
    relatedTitle: '相关工具',
    relatedCalculators: [
      { title: '1031 Exchange 递延税计算器', slug: '1031-exchange' },
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
    ],
  },
  howToUnderwriteDealGuide: {
    metaTitle: '怎么完整尽调一笔商业地产交易 — 从拿到Listing到决定要不要报价',
    metaDescription: '一套实用的分步框架，帮你从拿到一份商业地产挂牌信息，到最终决定要不要报价（或者为什么应该放弃），涵盖投资者实际会核查的关键指标。',
    h1: '怎么完整尽调一笔商业地产交易，分步讲解',
    subtitle: '一套实用框架，帮你从"这里有个挂牌"走到"这是我的报价"——或者"这是我放弃的理由"。',
    sections: [
      {
        title: '第一步：初步筛选（5分钟，先别浪费任何人的时间）',
        content: '在你要求财务数据、或者安排看房之前，先用挂牌信息里现成的数字做个快速核查：\n\n- 每单元/每平方英尺价格：和同一子市场最近的可比成交案例（comps，即 comparable sales，指附近条件相近物业近期真实成交或出租的价格参考）相比怎么样？明显高于可比案例（comps），需要有很强的理由支撑（增值空间、不可替代的地段）；明显低于可比案例，往往是危险信号（延期维护、法律纠纷、卖家资金紧张）。\n- 按挂牌价倒推出的隐含Cap Rate：如果挂牌信息给了NOI，倒推出来的Cap Rate对这个物业类型、这个市场层级来说合理吗？（参考我们的Cap Rate基准数据指南看典型区间）\n\n如果这一轮快速筛查过了关，再继续往下走。如果没过关，就不要在一笔明显定价不合理的交易上浪费时间要完整财务资料了。',
      },
      {
        title: '第二步：要来财务数据，并重新核算',
        content: '向卖家/经纪人要一份 Trailing-12（简称 T-12，即过去连续 12 个月逐月记录实际租金收入与运营支出的损益表）、当前租约清单（rent roll，即逐户或逐铺位列出租客、租期、合同租金及空置状态的明细表），理想情况下再要 2-3 年的历史运营报表。拿到之后不要直接采信最终NOI数字——按照我们怎么估算NOI指南里的方法重新核算，调整业主的加回项、低于市场水平的管理费，以及租约清单和实际收款之间的差距。',
      },
      {
        title: '第三步：跑核心尽调指标',
        content: '拿到一个站得住脚的NOI之后，跑真正决定你要不要做这单交易的几个数字：\n\n- Cap Rate：按这个价格进场的收益率，对这个资产类型、这个市场层级来说合理吗？\n- Cash-on-Cash Return：结合你实际能拿到的贷款条件，你投入现金的真实回报率是多少？\n- DSCR：按你目标贷款额度，能不能达到贷款机构的最低门槛（例如 [Freddie Mac Optigo® 固定利率贷款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 规定的 1.25x）——还是说这笔交易只有在贷款额度小到不现实的情况下才能成立？\n- 收支平衡比率：在空置率上升或支出增加把你拖入亏损之前，你还有多少安全垫？\n\n如果这几个指标算出来都比较紧张，不代表这笔交易一定要放弃——但它能清楚告诉你风险集中在哪里、需要在哪个方面改善（价格、贷款条件，还是运营提升空间）这笔交易才能成立。',
      },
      {
        title: '第四步：给数字做压力测试',
        content: '在一个不那么理想的情景下，把关键指标重新跑一遍——空置率比基础情景高3-5个百分点，运营支出适度上涨，（如果你没锁定固定利率）利率比今天的报价再高50-100个基点（bps，即 basis points，100 bps = 1.00 个百分点）。如果在压力情景下这笔交易依然大致“算得过账”（英文行话叫 the deal still pencils，指把各项收入、开支和贷款代入表格测算后，现金流与偿债指标依然能跑通并达到目标门槛），这比一笔"只有在一切都按计划进行才能成立"的交易，信号要强得多。',
      },
      {
        title: '第五步：全流程实战案例（24 单元多户公寓深度核算）',
        content: '为了理解各项指标如何环环相扣，我们以 NOI 估算指南中的 24 单元多户住宅案例进行完整的财务闭环推演：\n\n- 收购参数：挂牌价格 $2,800,000（每单元 $116,667）。\n- 核实后净营业收入 (NOI)：年潜在租金 $336,000 扣除 5.0% 正常化空置损失 ($16,800) 后有效总收入为 $319,200；扣减已核实运营支出 $92,000，锁定就位年 NOI 为 $227,200。\n- 进场资产回报率 (Cap Rate)：$227,200 ÷ $2,800,000 = 8.11%（符合 Class B 多户住宅基准水平）。\n- 商业抵押贷款测算：按 75% LTV 计算贷款额度为 $2,100,000，利率 6.50%，25 年按月等额本息摊销。每月月供 $14,179，年度偿债总额 (ADS) 为 $170,152。\n- 银行偿债合规审查 (DSCR)：$227,200 NOI ÷ $170,152 ADS = 1.34x，高于放款机构 1.25x 的风控标准线。\n- 实际出资与现金回报率 (Cash-on-Cash)：首付 25% ($700,000) 加上交易杂费与初期准备金 $56,000（买价的 2.0%），合计投入现金 $756,000。首年税前净现金流 = $227,200 − $170,152 = $57,048。首年现金回报率 = $57,048 ÷ $756,000 = 7.55%（与 Deal Analyzer 基准完全一致）。\n- 收支平衡安全垫 (Break-Even Ratio)：(OpEx $92,000 + ADS $170,152) ÷ $319,200 EGI = 82.13%（盈亏平衡入住率为 78.0% GPI）。出租率只要维持在 78% 以上，物业即可自负盈亏不出现违约。\n- 利率敏感度压力测试 (+100 bps 冲击)：若贷款利率上升至 7.50%，月供增至 $15,519（年偿债额 $186,226）；DSCR 收紧至 1.22x；净现金流收窄至 $40,974 (CoC 5.42%)。该资产在加息冲击下仍能维持健康正现金流，具备优良的抗周期韧性（注：此为保持 5% 基准空置率的纯利率压力测试；若空置率同步上升至 10%，NOI 将压减至 $210,400，DSCR 将降至 1.13x，与本站 Deal Analyzer 复合压力模型一致）。',
      },
      {
        title: '第六步：物理和法律层面的尽调',
        content: '光有数字并不能让你安全地完成一笔交易——还要核实资产的物理和法律状态：\n\n- 物业状况评估：依据 [OCC《商业地产信贷手册》](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 的尽调规范，请专业机构做检查，覆盖屋顶、空调系统、结构和主要设备——对任何被标记为"接近使用寿命末期"的部分预留预算。\n- 产权审查：确认没有留置权、地役权，或者会给交割或未来转售带来麻烦的产权瑕疵。\n- 环境评估（Phase I ESA）：对工业地产和有过燃油存储、干洗、制造业使用历史的老旧商业物业尤其重要。\n- 分区和许可合规性：确认现在的用途在法律上是被允许的，任何计划中的改造或扩建在现行分区规定下确实可行。\n- 逐份审查租约：对于多租户物业，要实际读（或者请律师读）每份底层租约——不要只依赖一份摘要式的租约清单，那种清单容易漏掉提前解约权、低于市场水平的续租选项，或者对租户有利的共存条款（co-tenancy clause）。',
      },
      {
        title: '第七步：锁定融资',
        content: '在流程走得太深之前，找贷款机构要一份真正的贷款条款清单（term sheet），而不只是一个粗略的利率报价——你实际能拿到的DSCR门槛、贷款成数（LTV）、摊销年限这些具体条款，可能会明显改变第三步里算出来的Cash-on-Cash和收支平衡比率数字。',
      },
      {
        title: '第八步：做出"做还是不做"的决定',
        content: '把所有信息汇总到一起：结合尽调过程中发现的问题，以及你实际能拿到的融资条件，这笔交易调整风险后的回报，能不能支撑这个价格？如果一笔交易在初步筛选时看起来不错，但在尽调过程中暴露出实质性问题，应该重新谈价格，或者干脆放弃——不要因为已经投入了时间就硬着头皮往下走。',
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        question: '尽调一笔商业地产交易通常需要多长时间？',
        answer: '拿到财务资料后，初步桌面筛选（第 1–3 步）通常几小时即可完成；而包含工程勘验、环境评估（Phase I ESA）、产权核查与正式批贷的完整尽调期通常需要 30–45 天。',
      },
      {
        question: '如果卖家在报价前不愿提供完整财务报表怎么办？',
        answer: '这在竞争激烈的市场很常见。可先用 NOI 指南中的市场重构法估算初步报价，并在购买意向书或合同中约定 30–45 天的尽调核实条款（Due Diligence Contingency），待拿到真实 T-12 与租约后再确认或重新议价。',
      },
      {
        question: '报价应基于当前实际 NOI 还是改造后的预期 Pro Forma？',
        answer: '基准报价务必基于已核实的现状实际 NOI（In-Place NOI），不要为尚未落地的租金上涨或费用节省提前买单。',
      },
      {
        question: '出价前应做哪些核心压力测试？',
        answer: '建议同步测试空置率上升（如 +5 个百分点）与贷款利率上浮（如 +100 bps），观察 DSCR 是否仍高于 1.00x 盈亏线及机构门槛（如 [Freddie Mac Optigo® 1.25x](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）。',
      },
      {
        question: '商业地产尽调阶段通常需要哪些第三方报告？',
        answer: '参照 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)，标准尽调报告包括独立第三方估值（Appraisal）、物业工程状况评估（PCA）、一期环境评估（Phase I ESA）、产权与测绘核查以及租约摘要审阅。',
      },
    ],
    dataSourcesTitle: '主要承销参考出处',
    dataSources: [
      '美国货币监理署 OCC，[《商业地产信贷监理手册 (2.0版)》](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 承销核查、压力测试与实物/环境尽调规范。',
      'Freddie Mac Multifamily，[Optigo® 固定利率贷款条款表 (2026年4月)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x 最低摊销口径 DCR 与 75%–80% LTV 标准。',
      '第 5 步 24 单元公寓全流程案例（$2,800,000）为教学假设模型。'
    ],
    relatedTitle: '相关工具',
    relatedCalculators: [
      { title: '资本化率 (Cap Rate) 计算器', slug: 'cap-rate' },
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '收支平衡比率 (Break-Even Ratio) 计算器', slug: 'break-even-ratio' },
    ],
  },
  dscrLoanGuideChineseInvestorsGuide: {
    metaTitle: 'DSCR贷款完整指南 — 没有美国信用记录的华人投资者怎么贷款买商业地产',
    metaDescription: '不管你是刚登陆美国还没建立信用记录，还是人在海外的境外投资者，这篇指南讲清楚DSCR贷款怎么申请、需要准备什么材料、首付和利率大概是什么水平。',
    h1: 'DSCR贷款指南：没有美国信用记录，也能贷款买商业地产',
    subtitle: '不看你的W-2收入、不看美国信用分数，DSCR贷款按物业本身的租金收入放贷——这是很多华人投资者进入美国商业地产市场最现实的一条路。',
    disclaimer: '重要提醒：本文仅为一般性信息整理，不构成贷款、法律或税务建议。具体贷款条件因贷款机构、物业类型、借款人身份而异，请与持牌贷款经纪人或贷款机构核实最新的具体方案。',
    sections: [
      {
        title: '先分清楚你属于哪种情况',
        content: '"没有美国信用记录"其实包含两种很不一样的情况，贷款方案和门槛也不太一样：\n\n1. 真正的境外投资者（Foreign National）：人在中国或其他海外地区，没有美国身份、没有SSN（社会安全号）、也没有任何美国信用记录，想远程投资美国商业地产。\n2. 已经在美国生活，但信用记录较薄（Thin Credit File）：持有工作签证、学生签证、绿卡等身份，人已经在美国，有SSN，但因为刚落地不久，还没建立起足够长的信用历史，传统贷款机构的自动审批系统可能因此拒贷或给出不理想的条件。\n\n这两种情况都可以考虑DSCR贷款，但具体要求（首付比例、需要的材料）会有差异，下面分别说明。',
      },
      {
        title: '什么是DSCR贷款，为什么适合这两种情况',
        content: 'DSCR贷款（Debt Service Coverage Ratio Loan）的核心逻辑是：贷款机构主要看物业本身的租金收入能不能覆盖贷款还款，而不是看你个人的W-2工资单、美国报税记录、或者美国信用分数。这正好绕开了传统贷款最卡华人投资者的两个门槛——没有美国收入证明、没有足够长的美国信用历史。',
      },
      {
        title: '典型贷款条件（因贷款机构而异，仅供参考）',
        content: '境外投资者（Foreign National）常见条件：\n- 首付比例：通常25%-30%（部分优质资质的借款人可以做到更低）\n- 现金储备要求：通常需要6-12个月的PITIA（本金+利息+物业税+保险+HOA）作为储备金，可以是海外银行账户里的资金，但需要能提供验证材料\n- 最低DSCR门槛：多数项目要求1.0以上，DSCR越高（比如1.25以上），能拿到的利率和贷款条件通常越好\n- 不需要提供的材料：不需要美国报税记录、不需要W-2、不需要美国SSN（部分项目需要申请ITIN个人纳税识别号）\n- 需要的材料：护照、签证状态（如适用）、海外银行流水（通常6-12个月）、首付资金来源证明、物业购买合同\n\n已在美但信用记录较薄的借款人：\n- 首付比例：部分项目可以做到20%-25%，比纯境外投资者的门槛略低，因为你已经有SSN、部分本地资信记录可以佐证\n- 可以尝试用境外信用记录（比如中国的信用记录）作为补充材料，部分贷款机构接受"替代性信用证明"（alternative credit documentation）\n- 现金储备要求通常也在6-12个月左右，但部分项目可能降到3-6个月',
      },
      {
        title: '申请流程大致是怎样的',
        content: '1. 先确认自己的身份属于哪一类，找一家明确做境外投资者/无美国信用记录借款人DSCR贷款的贷款机构或经纪人——不是所有贷款机构都做这类业务，找对渠道很重要\n2. 准备物业的租金证明材料：如果物业已经出租，提供租约；如果是新购置、还没出租，贷款机构通常会用估价师提供的市场租金估算（有时会参考短租平台如AirDNA的数据，如果你打算做短租）\n3. 提交身份和资金证明材料：护照、签证/身份证明、海外银行流水、首付资金来源证明\n4. 贷款机构核算DSCR：用估算或实际租金收入除以预计的月供（PITIA），判断是否达到最低门槛\n5. 走评估、核保流程：这一步和普通贷款类似，会有物业估价、产权审查等环节\n6. 交割：确认贷款条款、签署文件、完成资金交割\n\n整个流程从申请到交割，通常需要3-6周左右，具体因贷款机构和物业复杂程度而异，建议预留充足时间。',
      },
      {
        title: '常见的坑，提前避开',
        content: '- 低估实际需要的现金：境外投资者的DSCR贷款首付比例通常比普通DSCR贷款（20%-25%）更高（25%-30%甚至更高），很多人一开始按普通DSCR贷款的首付比例做预算，实际申请时才发现缺口\n- 国际汇款和资金到账的时间：从中国或其他海外账户往美国转首付款，涉及汇率兑换、合规审查（尤其是大额资金），这个环节经常比想象中花更久，一定要提前规划，不要卡着交割日期最后才转账\n- 用个人名义 vs 用LLC持有物业：很多境外/华人投资者会考虑用美国LLC来持有物业（涉及责任隔离、税务规划等考量），但用LLC持有会影响贷款机构对借款主体的审核方式，建议提前和贷款经纪人、以及处理跨境税务的CPA一起确认清楚，不要等到申请贷款时才发现这个决定带来的额外复杂度\n- 短租收入的认定：如果你打算把物业做Airbnb这类短租用途，不是所有DSCR贷款项目都认可短租收入，或者认可的方式和长租不一样（比如需要用第三方短租数据平台的估算，还可能打折扣），申请前一定要确认清楚',
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        question: '我需要先有美国的银行账户才能申请DSCR贷款吗？',
        answer: '大多数境外投资者项目不强制要求申请贷款时就有美国银行账户，境外银行账户的资金通常可以接受，但完成贷款服务（比如后续还款扣款）阶段，多数贷款机构会要求你开一个美国银行账户。',
      },
      {
        question: 'DSCR贷款的利率会比普通贷款高吗？',
        answer: '通常会略高一些，尤其是境外投资者项目，因为贷款机构承担的文件核实、合规、资金流动方面的风险相对更高。具体利率取决于你的DSCR比率、首付比例、物业所在市场层级等因素，建议多比较几家贷款机构的报价。',
      },
      {
        question: '我是不是必须用LLC才能申请这类贷款？',
        answer: '不是必须的，个人名义和LLC名义都有对应的DSCR贷款项目，但两者在责任隔离、税务处理、贷款条件上会有差异，具体选哪种建议结合你自己的整体资产规划，和CPA、贷款经纪人一起商量决定，这篇指南不能替代你的专业顾问给出的具体建议。',
      },
    ],
    dataSourcesTitle: '数据来源与参考资料',
    dataSources: [
      'America Mortgages, 2026 Foreign National Mortgage Handbook',
      'America Mortgages, The Complete 2026 DSCR Loan Guide for Non-US Residents',
      'HomeAbroad, DSCR Loan Requirements for Investment Property in 2026',
      'LoanGuys, DSCR Loans for Foreign Nationals: 2026 Verdict',
      '以上数据均为2026年发布的行业公开资料综合整理，具体贷款条件请以贷款机构最新报价为准',
    ],
    relatedTitle: '相关工具',
    relatedCalculators: [
      { title: '偿债覆盖率 (DSCR) 计算器', slug: 'dscr' },
      { title: '贷款月供 (Loan Payment) 计算器', slug: 'loan-payment' },
      { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
    ],
  },
  debtYield: debtYieldByLocale.zh,
  irr: irrByLocale.zh,
  yieldOnCost: yieldOnCostByLocale.zh,
  rentRollTemplateGuide: enrichmentGuidesByLocale.zh.rentRollTemplateGuide,
  t12NoiNormalizationGuide: enrichmentGuidesByLocale.zh.t12NoiNormalizationGuide,
  capRateVsCashOnCashGuide: enrichmentGuidesByLocale.zh.capRateVsCashOnCashGuide,
  multifamilyUnderwritingGuide: enrichmentGuidesByLocale.zh.multifamilyUnderwritingGuide,
  dscrTemplateStressGuide: adsenseGuidesByLocale.zh.dscrTemplateStressGuide,
  multifamilyTeardownGuide: adsenseGuidesByLocale.zh.multifamilyTeardownGuide,
  breakEvenVsOccupancyGuide: round3GuidesByLocale.zh.breakEvenVsOccupancyGuide,
  dscrThreePathsGuide: round3GuidesByLocale.zh.dscrThreePathsGuide,
  propertyTypeBenchmarksGuide: round4GuidesByLocale.zh.propertyTypeBenchmarksGuide,
  agencyVsBankMortgagesGuide: round4GuidesByLocale.zh.agencyVsBankMortgagesGuide,
  exchange1031BootCaseStudyGuide: round4GuidesByLocale.zh.exchange1031BootCaseStudyGuide,
  guidesHub: {
    metaTitle: '商业地产投资指南与实操框架 | CRE Tools',
    metaDescription: '全面的商业地产尽调、NOI重新估算、1031 Exchange流程、全美Cap Rate基准及DSCR华人贷款指南。',
    h1: '商业地产实操指南与分析框架',
    subtitle: '为商业地产投资者、经纪人与测算分析师打造的深度实操指南。',
    guides: [
      {
        slug: 'cap-rate-benchmarks-by-city',
        title: 'Cap Rate 示意区间指南：市场层级 × 全部物业类型',
        description: '结合商业地产估值框架与市场层级规律，整理全美各类商业资产与都市圈层级的 Cap Rate 教学测算示意区间。',
        badge: '测算参考',
        readTime: '8 分钟阅读',
      },
      {
        slug: 'how-to-estimate-noi',
        title: '怎么估算 NOI（哪怕没有历史财务数据）',
        description: '当卖家的数字不完整、被美化过、或者干脆没有的时候，一套实用的 NOI 重新测算方法。',
        badge: '财务测算',
        readTime: '6 分钟阅读',
      },
      {
        slug: '1031-exchange-process',
        title: '1031 Exchange 完整操作流程，一步步讲解',
        description: '怎么正确安排一次 1031 Exchange——从找合格中介，到 45 天和 180 天两个硬时限。',
        badge: '递延税策略',
        readTime: '7 分钟阅读',
      },
      {
        slug: 'how-to-underwrite-a-deal',
        title: '怎么完整尽调一笔商业地产交易，分步讲解',
        description: '一套实用框架，帮你从"这里有个挂牌"走到"这是我的报价"——或者"这是我放弃的理由"。',
        badge: '交易尽调',
        readTime: '10 分钟阅读',
      },
      {
        slug: 'dscr-complete-guide',
        title: 'DSCR (偿债备付率) 商业地产贷款完全指南',
        description: '商业地产贷款核心指标 DSCR：如何计算、银行审贷标准、分业态门槛以及提升偿债覆盖率的实用策略。',
        badge: '融资承销',
        readTime: '11 分钟阅读',
      },
      {
        slug: 'loan-amortization-and-balloon-loans',
        title: '商业贷款摊销与气球贷：解读还款表、应对气球款与规划再融资时机',
        description: '解读商业贷款摊销表细节，掌握贷款期限与摊销期差异、气球贷到期应对策略与再融资关键时间节点。',
        badge: '商业信贷',
        readTime: '12 分钟阅读',
      },
      {
        slug: 'cash-on-cash-vs-irr',
        title: 'Cash-on-Cash vs IRR：各自告诉你什么，又隐藏了什么',
        description: '两处房产在某一个收益指标上可能完全相同，但在另一个指标上却天壤之别。认清两者的本质与常见误区。',
        badge: '收益分析',
        readTime: '12 分钟阅读',
      },
      {
        slug: 'buy-vs-lease-decision-framework',
        title: '商业地产买 vs 租：决定企业资产配置的决策框架',
        description: '企业选址决策：买楼还是租楼？绝不能只比月供与月租金。通过完整算例逐步拆解持有期对买租决策的逆转效应。',
        badge: '资本配置',
        readTime: '11 分钟阅读',
      },
      {
        slug: 'commercial-real-estate-underwriting-checklist',
        title: '商业地产承销核对清单：签约前必须通过的 7 道硬性检验',
        description: '承销的本质不是为了找理由买入，而是在资金被锁定前找出足以放弃交易的致命硬伤。7 道严谨检验关卡。',
        badge: '交易尽调',
        readTime: '11 分钟阅读',
      },
      ...enrichmentGuidesByLocale.zh.hubItems,
      ...adsenseGuidesByLocale.zh.hubItems,
      ...round3GuidesByLocale.zh.hubItems,
      ...round4GuidesByLocale.zh.hubItems,
    ],
  },
};
