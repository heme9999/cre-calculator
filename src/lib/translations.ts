export type Locale = 'en' | 'zh' | 'es' | 'pt';

export interface UiTranslations {
  home: {
    heroTag: string;
    cocLeadIn: string;
    cocLinkText: string;
    ctaDealAnalyzer: string;
    ctaCapRate: string;
    trustText: string;
    onboardingNavAria: string;
    onboardingTitle: string;
    onboardingSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    launchCalculator: string;
    dealAnalyzerHubTitle: string;
    dealAnalyzerHubDesc: string;
    runAnalysis: string;
    viewAllGuides: string;
    whyUsSubtitle: string;
  };
  preview: {
    title: string;
    sampleBadge: string;
    sampleSubtitle: string;
    scenarioAria: string;
    baseCaseBtn: string;
    stressCaseBtn: string;
    baseAssumption: string;
    stressAssumption: string;
    diagnosticLabel: string;
    purchasePrice: string;
    annualNoi: string;
    dscrLabel: string;
    dscrFormula: string;
    berLabel: string;
    beoLabel: string;
    ctaAria: string;
    ctaText: string;
    figcaption: string;
  };
  footer: {
    brandDesc: string;
    calculatorsHeader: string;
    fullUnderwriting: string;
    guidesHeader: string;
    glossaryLink: string;
    benchmarksLink: string;
    estimateNoiLink: string;
    exchange1031Link: string;
    underwriteLink: string;
    companyHeader: string;
    aboutUs: string;
    methodology: string;
    editorialLink: string;
    contactUs: string;
    privacy: string;
    terms: string;
    disclaimerLink: string;
    authorsLink: string;
    sitemapLink: string;
    cookieSettings: string;
    shortDisclaimer: string;
    disclaimer: string;
  };
  capRateCalc: {
    interactiveBadge: string;
    title: string;
    subtitle: string;
    modeGroupAria: string;
    modeForward: string;
    modeReverse: string;
    priceLabel: string;
    noiLabel: string;
    noiHelp: string;
    noiHelpLink: string;
    targetCapRateLabel: string;
    listingPriceLabel: string;
    summaryTitle: string;
    shareDeal: string;
    copied: string;
    copyTitle: string;
    capRateResultLabel: string;
    purchasePriceRow: string;
    annualNoiRow: string;
    monthlyNoiRow: string;
    marketInsightTitle: string;
    marketInsightHigh: string;
    marketInsightCorePlus: string;
    marketInsightPrime: string;
    maxPriceLabel: string;
    listingPriceRow: string;
    differenceRow: string;
    overpricedBy: string;
    underpricedBy: string;
    targetAlert: (target: number, maxPriceFormatted: string) => string;
    nextStepLabel: string;
    nextStepCta: string;
  };
  dscrCalc: {
    toolBadge: string;
    title: string;
    subtitle: string;
    noiLabel: string;
    debtModeLabel: string;
    annualMode: string;
    monthlyMode: string;
    annualHelp: string;
    monthlyHelp: (annualDebtFormatted: string) => string;
    benchmarkHeader: string;
    benchmarkTier1: string;
    benchmarkTier2: string;
    benchmarkTier3: string;
    summaryTitle: string;
    shareDeal: string;
    copied: string;
    copyTitle: string;
    dscrCardTitle: string;
    annualNoiRow: string;
    annualDebtRow: string;
    cashCushionRow: string;
    maxDebtRow: string;
    maxDebtNote: string;
    tipText: string;
    sizingBadge: string;
    sizingTitle: string;
    sizingSubtitle: string;
    propertyValueLabel: string;
    interestRateLabel: string;
    amortizationYearsLabel: string;
    targetLtvLabel: string;
    targetDebtYieldLabel: string;
    targetDscrLabel: string;
    ltvConstraintRow: string;
    dyConstraintRow: string;
    dscrConstraintRow: string;
    bindingConstraintTitle: string;
    bindingReason: (constraintName: string, maxLoanFormatted: string) => string;
    sizingAssumption: (years: number, rate: number) => string;
    rateSensitivityTitle: string;
    rateSensitivityDesc: (oldMaxFormatted: string, newMaxFormatted: string, dropFormatted: string, newRate: number, newBinding: string) => string;
    nextStepCoc: string;
    nextStepAnalyzer: string;
    leadBadge: string;
    leadHeading: string;
    leadSubtitle: (dscrFormatted: string) => string;
    leadSuccessTitle: string;
    leadSuccessSubtitle: string;
    leadPropertyTypeLabel: string;
    leadLoanAmountLabel: string;
    leadEmailLabel: string;
    leadSubmitBtn: string;
    leadTrustNotes: string;
  };
}

export const uiTranslations: Record<Locale, UiTranslations> = {
  en: {
    home: {
      heroTag: 'US Commercial Real Estate Underwriting Suite',
      cocLeadIn: 'Looking to measure your leveraged equity return? Jump straight to our ',
      cocLinkText: 'Cash-on-Cash Return Calculator',
      ctaDealAnalyzer: 'Run a Free Deal Analysis',
      ctaCapRate: 'Cap Rate Calculator',
      trustText: 'Free · No signup · Calculations run in your browser · PDF & CSV export',
      onboardingNavAria: 'New to CRE starter path',
      onboardingTitle: 'New to CRE? Start here',
      onboardingSubtitle: '3 steps to analyze your first deal',
      step1Title: '1. Understand NOI',
      step1Desc: 'Net Operating Income: property rent minus vacancy and operating expenses, before any loan payments.',
      step2Title: '2. Compare with Cap Rate',
      step2Desc: 'Capitalization Rate (NOI ÷ Price): unleveraged all-cash annual yield to compare price and return across deals.',
      step3Title: '3. Test Financing in Deal Analyzer',
      step3Desc: 'Model loan terms and stress scenarios to check DSCR (Debt Service Coverage Ratio: how many times NOI covers annual loan payments) and BER (Break-Even Ratio: share of effective gross income consumed by operating expenses and debt service).',
      launchCalculator: 'Launch Calculator',
      dealAnalyzerHubTitle: 'Comprehensive Deal Analyzer',
      dealAnalyzerHubDesc: 'Combine all calculations into one master view with stress testing.',
      runAnalysis: 'Run Analysis',
      viewAllGuides: 'View All Guides',
      whyUsSubtitle: 'Built around numbers, transparent calculations, and market clarity.',
    },
    preview: {
      title: 'Deal Analyzer Preview',
      sampleBadge: 'Sample',
      sampleSubtitle: 'Benchmark Model: Multifamily Property ($2.8M Portfolio)',
      scenarioAria: 'Scenario switcher',
      baseCaseBtn: 'Base Case',
      stressCaseBtn: 'Stress Case',
      baseAssumption: '6.5% interest · 25-year amortization · 5% vacancy',
      stressAssumption: '+5 percentage points vacancy and +100 bps interest rate (7.5% interest · 10% vacancy)',
      diagnosticLabel: 'Illustrative Rule Evaluation',
      purchasePrice: 'Purchase Price',
      annualNoi: 'Annual NOI',
      dscrLabel: 'DSCR (Debt Coverage)',
      dscrFormula: 'NOI ÷ Annual Debt',
      berLabel: 'Break-Even Ratio (BER)',
      beoLabel: 'Occupancy (BEO)',
      ctaAria: 'Launch Full Deal Analyzer Suite',
      ctaText: 'Launch Full Deal Analyzer',
      figcaption: 'Deal Analyzer preview displaying unified base and stress case scenario modeling with +5 percentage points vacancy and +100 bps interest rate.',
    },
    footer: {
      brandDesc: 'Commercial real estate investment calculation tools for investors, brokers, and CRE professionals.',
      calculatorsHeader: 'Calculators',
      fullUnderwriting: 'Full Underwriting',
      guidesHeader: 'Guides',
      glossaryLink: 'CRE Glossary & Formulas',
      benchmarksLink: 'Cap Rate Benchmarks',
      estimateNoiLink: 'How to Estimate NOI',
      exchange1031Link: '1031 Exchange Process',
      underwriteLink: 'How to Underwrite a Deal',
      companyHeader: 'Company & Legal',
      aboutUs: 'About Us',
      methodology: 'Methodology',
      editorialLink: 'Editorial Standards',
      contactUs: 'Contact Us',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      disclaimerLink: 'Disclaimer',
      authorsLink: 'Authors',
      sitemapLink: 'Sitemap',
      cookieSettings: 'Cookie Settings',
      shortDisclaimer: 'Results are estimates for education and screening only — not investment, lending, or tax advice.',
      disclaimer: 'Disclaimer: The tools and information on this site are provided for financial estimation purposes only and do not constitute legal, tax, or professional investment advice. Always consult a qualified CPA or licensed real estate attorney before executing transactions.',
    },
    capRateCalc: {
      interactiveBadge: 'Interactive Tool',
      title: 'Cap Rate Calculator',
      subtitle: 'Select mode and enter values for instant results',
      modeGroupAria: 'Calculation mode switcher',
      modeForward: 'Calculate Cap Rate',
      modeReverse: 'Reverse Purchase Price',
      priceLabel: 'Property Purchase Price ($)',
      noiLabel: 'Annual Net Operating Income (NOI)',
      noiHelp: 'NOI = Effective Gross Income (EGI) minus operating expenses (property tax, insurance, maintenance, management), before loan payments and income taxes.',
      noiHelpLink: 'How to calculate NOI (step-by-step calculator)',
      targetCapRateLabel: 'Target Cap Rate (%)',
      listingPriceLabel: 'Listing Price for Comparison (Optional)',
      summaryTitle: 'Calculation Summary',
      shareDeal: 'Share Deal',
      copied: 'Link Copied!',
      copyTitle: 'Copy link with parameters',
      capRateResultLabel: 'Capitalization Rate',
      purchasePriceRow: 'Purchase Price:',
      annualNoiRow: 'Annual NOI:',
      monthlyNoiRow: 'Monthly NOI:',
      marketInsightTitle: 'Market Insight:',
      marketInsightHigh: 'High yield tier (typically secondary markets or higher-risk profile assets).',
      marketInsightCorePlus: 'Standard core-plus commercial range for primary/secondary markets.',
      marketInsightPrime: 'Prime core tier with lower immediate yield, focusing on stability & appreciation.',
      maxPriceLabel: 'Max Acceptable Purchase Price',
      listingPriceRow: 'Listing Price:',
      differenceRow: 'Price Difference:',
      overpricedBy: 'Overpriced by ',
      underpricedBy: 'Underpriced by ',
      targetAlert: (target, maxPrice) => `To achieve a ${target}% cap rate, your maximum purchase price should not exceed ${maxPrice}.`,
      nextStepLabel: 'Next step: Add loan terms & stress tests',
      nextStepCta: 'Test Financing in Deal Analyzer',
    },
    dscrCalc: {
      toolBadge: 'DSCR Underwriting Tool',
      title: 'Debt Service Coverage Ratio (DSCR) Calculator',
      subtitle: 'Evaluate net operating income against annual loan payments',
      noiLabel: 'Annual Net Operating Income (NOI)',
      debtModeLabel: 'Debt Service Input Mode',
      annualMode: 'Annual',
      monthlyMode: 'Monthly',
      annualHelp: 'Total annual principal and interest payments',
      monthlyHelp: (amt) => `Equivalent Annual Debt Service: ${amt} / year`,
      benchmarkHeader: 'Standard Commercial Bank Underwriting Tiers:',
      benchmarkTier1: 'Standard Commercial Bank Minimum Threshold',
      benchmarkTier2: 'Acceptable for prime Long-term Net Lease/Government tenants',
      benchmarkTier3: 'Distressed / Negative Cash Flow',
      summaryTitle: 'Underwriting Analysis',
      shareDeal: 'Share Deal',
      copied: 'Link Copied!',
      copyTitle: 'Copy link with parameters',
      dscrCardTitle: 'Debt Service Coverage Ratio (DSCR)',
      annualNoiRow: 'Annual NOI:',
      annualDebtRow: 'Annual Debt Service:',
      cashCushionRow: 'Annual Pre-Tax Cushion:',
      maxDebtRow: 'Max Annual Debt Service for 1.25x:',
      maxDebtNote: 'This is the maximum annual debt service, not a loan amount. A loan principal needs rate, term and property value.',
      tipText: 'Tip: Higher DSCR reflects a larger income cushion against tenant vacancy or rate increases.',
      sizingBadge: 'Commercial Underwriting Engine',
      sizingTitle: '3-Way Maximum Loan Sizing (LTV vs Debt Yield vs DSCR)',
      sizingSubtitle: 'Lenders evaluate commercial loan capacity across three distinct risk metrics and advance the lowest (most restrictive) amount.',
      propertyValueLabel: 'Property Valuation ($)',
      interestRateLabel: 'Interest Rate (%)',
      amortizationYearsLabel: 'Amortization Period (Years)',
      targetLtvLabel: 'Target Max LTV (%)',
      targetDebtYieldLabel: 'Target Min Debt Yield (%)',
      targetDscrLabel: 'Target Min DSCR (x)',
      ltvConstraintRow: 'Max Loan by LTV',
      dyConstraintRow: 'Max Loan by Debt Yield',
      dscrConstraintRow: 'Max Loan by DSCR',
      bindingConstraintTitle: 'Governing (Binding) Loan Constraint',
      bindingReason: (name, maxLoan) => `This loan is strictly constrained by ${name}. The maximum allowable loan principal is ${maxLoan}.`,
      sizingAssumption: (years, rate) => `Sizing models monthly principal & interest payments on a ${years}-year full amortization schedule at ${rate.toFixed(2)}% fixed interest.`,
      rateSensitivityTitle: 'Interest Rate Sensitivity (+100 bps Stress)',
      rateSensitivityDesc: (oldMax, newMax, drop, newRate, newBinding) => `If interest rates rise by 100 bps (to ${newRate.toFixed(2)}%), the DSCR-supported loan capacity shrinks from ${oldMax} to ${newMax} (-${drop}). The governing constraint is ${newBinding}.`,
      nextStepCoc: 'Send Loan Terms to Cash-on-Cash Calculator',
      nextStepAnalyzer: 'Send to Deal Analyzer for Full Underwriting & Stress Testing',
      leadBadge: 'Independent Underwriting & Privacy Notice',
      leadHeading: 'Client-Side CRE Underwriting & Ratio Analysis',
      leadSubtitle: (dscr) => `Your calculated DSCR is ${dscr}x. crecalculators.com is an independent calculation tool, not a loan broker, lender, or financial intermediary. Every financial calculation runs 100% locally in your browser — no account required, and your financial inputs stay in your browser and are never uploaded to our servers.`,
      leadSuccessTitle: 'Independent Tool Notice',
      leadSuccessSubtitle: 'Your financial inputs stay in your browser and are never uploaded to our servers.',
      leadPropertyTypeLabel: 'Property Type',
      leadLoanAmountLabel: 'Estimated Loan Amount ($)',
      leadEmailLabel: 'Business Email',
      leadSubmitBtn: 'Read Complete DSCR Guide',
      leadTrustNotes: '100% Client-Side Calculation · Your financial inputs stay in your browser and are never uploaded to our servers.',
    },
  },
  zh: {
    home: {
      heroTag: '美国商业地产 (CRE) 专业投资决策工具',
      cocLeadIn: '正在分析加杠杆后的真实回报？直接使用我们的 ',
      cocLinkText: 'Cash-on-Cash 现金回报率计算器',
      ctaDealAnalyzer: '免费分析一笔交易',
      ctaCapRate: 'Cap Rate 计算器',
      trustText: '免费使用 · 无需注册 · 数据在浏览器本地计算 · 支持 PDF 与 CSV 导出',
      onboardingNavAria: '商业地产新手入门路径',
      onboardingTitle: '商业地产新手？从这里开始 (New to CRE? Start here)',
      onboardingSubtitle: '3 步看懂第一笔商业地产交易',
      step1Title: '1. 先认识 NOI',
      step1Desc: '净营业收入 (Net Operating Income)：租金扣除空置与日常运营支出后、还房贷前的真实物业年收入。',
      step2Title: '2. 用 Cap Rate 比价格与收益',
      step2Desc: '资本化率 (Capitalization Rate = NOI ÷ 购买价)：假设全款买下时的无杠杆年收益率，横向对比价格与收益。',
      step3Title: '3. 用 Deal Analyzer 看融资与压力情景',
      step3Desc: '加入贷款与压力情景，检验 DSCR（偿债覆盖率，Debt Service Coverage Ratio：NOI 够付几倍年房贷）与 BER（收支平衡比率，Break-Even Ratio：运营支出加房贷占有效毛收入的比例）。',
      launchCalculator: '立即开始计算',
      dealAnalyzerHubTitle: '综合交易分析',
      dealAnalyzerHubDesc: '在一个工具中合并所有测算并进行压力测试。',
      runAnalysis: '运行分析',
      viewAllGuides: '查看所有指南',
      whyUsSubtitle: '不写泛泛攻略，只做专业可执行的判断工具',
    },
    preview: {
      title: 'Deal Analyzer 预览',
      sampleBadge: 'Sample',
      sampleSubtitle: '基准测算模型：多户型公寓资产 (280万美元投资组合)',
      scenarioAria: '情景切换',
      baseCaseBtn: '基准情景',
      stressCaseBtn: '压力情景',
      baseAssumption: '6.5% 利率 · 25 年摊销 · 5% 空置率',
      stressAssumption: '空置率增加5个百分点，贷款利率增加100个基点 (7.5% 利率 / 10% 空置率)',
      diagnosticLabel: '全案示例规则诊断',
      purchasePrice: '购买价格',
      annualNoi: '净营业收入 NOI',
      dscrLabel: 'DSCR 偿债覆盖率',
      dscrFormula: 'NOI ÷ 年房贷本息 (NOI ÷ Annual Debt)',
      berLabel: '收支平衡比 BER (Break-Even Ratio)',
      beoLabel: '盈亏入住率 BEO',
      ctaAria: '打开完整 Deal Analyzer 工具',
      ctaText: '进入 Deal Analyzer 完整实测',
      figcaption: 'Deal Analyzer 商业地产综合尽调工具预览：通过统一计算核心呈现基准情景与压力情景对比（压力情景：空置率增加5个百分点，利率增加100个基点）。',
    },
    footer: {
      brandDesc: '专注于美国商业地产 (CRE) 投资决策的数字分析与计算工具站，帮助投资者与经纪人快速做数字判断。',
      calculatorsHeader: '计算器导航',
      fullUnderwriting: '综合尽调',
      guidesHeader: '实操指南',
      glossaryLink: 'CRE 核心指标词汇表',
      benchmarksLink: 'Cap Rate全美基准',
      estimateNoiLink: '怎么估算NOI',
      exchange1031Link: '1031 Exchange流程',
      underwriteLink: '商业地产交易尽调',
      companyHeader: '关于与条款',
      aboutUs: '关于我们',
      methodology: '公式与方法论',
      editorialLink: '编辑与审核标准',
      contactUs: '联系我们',
      privacy: '隐私政策',
      terms: '服务条款',
      disclaimerLink: '免责声明',
      authorsLink: '作者与编审',
      sitemapLink: '网站地图',
      cookieSettings: 'Cookie 设置',
      shortDisclaimer: '计算结果仅供教学演示与初步筛选估算，不构成任何投资、放贷或税务建议。',
      disclaimer: '免责声明：本站所有计算器与示例仅供财务估算与参考，不构成任何法律、税务或专业投资建议。商业地产投资具有风险，决策前请咨询注册会计师（CPA）及专业执业律师。',
    },
    capRateCalc: {
      interactiveBadge: '实时交互工具',
      title: 'Cap Rate 实时计算器',
      subtitle: '选择计算方向，输入数字实时出结果',
      modeGroupAria: '计算模式切换',
      modeForward: '正算 Cap Rate',
      modeReverse: '反算购买价',
      priceLabel: '物业购买价格',
      noiLabel: '年净营业收入',
      noiHelp: 'NOI = 有效毛收入 (EGI) − 日常运营支出（地税、保险、维修、物业管理费等），不扣除房贷月供与所得税。',
      noiHelpLink: '不知道如何计算 NOI？用 NOI 计算器分步算出',
      targetCapRateLabel: '目标 Cap Rate (%)',
      listingPriceLabel: '对比：卖方挂牌价格（选填）',
      summaryTitle: '计算结果分析',
      shareDeal: '分享测算',
      copied: '链接已复制！',
      copyTitle: '复制带参数的测算链接',
      capRateResultLabel: '资本化率 (Cap Rate)',
      purchasePriceRow: '购买价格:',
      annualNoiRow: '年 NOI:',
      monthlyNoiRow: '月平均 NOI:',
      marketInsightTitle: '市场快评：',
      marketInsightHigh: '高收益率区间（通常对应次级市场或高风险/更高现金流资产）。',
      marketInsightCorePlus: '稳健主流商业地产区间（核心与次核心城市常见交割水平）。',
      marketInsightPrime: '核心低收益率区间（核心城市Prime location，注重资产保值）。',
      maxPriceLabel: '最高可接受购买价格',
      listingPriceRow: '卖方挂牌价格:',
      differenceRow: '价格额度差距:',
      overpricedBy: '高出 ',
      underpricedBy: '低于 ',
      targetAlert: (target, maxPrice) => `若要达到 ${target}% 的目标Cap Rate，最高出价不应超过 ${maxPrice}。`,
      nextStepLabel: '下一步：加入贷款与压力情景',
      nextStepCta: '进入 Deal Analyzer 测融资',
    },
    dscrCalc: {
      toolBadge: '偿债覆盖率计算',
      title: 'DSCR (偿债覆盖率) 实时计算器',
      subtitle: '对照商业银行审核标准，评估物业净收入对债务本息的覆盖安全度',
      noiLabel: '年净营业收入',
      debtModeLabel: '还贷计算方式',
      annualMode: '按年输入',
      monthlyMode: '按月输入',
      annualHelp: '包含本金及利息的全年偿债总额 (Annual Principal & Interest)',
      monthlyHelp: (amt) => `折算年度还贷: ${amt} / 年`,
      benchmarkHeader: '商业银行通用审核标准 (Lender Benchmarks):',
      benchmarkTier1: '常规商业银行标准批准线',
      benchmarkTier2: '优质长期单租户 (NNN) 或政府租户特别批准',
      benchmarkTier3: '入不敷出 (无法通过常规审核)',
      summaryTitle: '偿债能力分析',
      shareDeal: '分享测算',
      copied: '链接已复制！',
      copyTitle: '复制带参数的测算链接',
      dscrCardTitle: 'DSCR 偿债覆盖率',
      annualNoiRow: '年 NOI:',
      annualDebtRow: '年度还贷总额:',
      cashCushionRow: '年税前现金缓冲 (Cash Cushion):',
      maxDebtRow: '按 1.25x 标准推算最高允许年还贷:',
      maxDebtNote: '此项为最高年度还贷总额，非贷款本金总额；推算贷款本金还需结合利率、还款期限及物业估值。',
      tipText: '提示：DSCR 越高，表明物业抵御租客空置和利息上升的能力越强，银行给予的利率优惠也通常更大。',
      sizingBadge: '商业贷款承销联动引擎',
      sizingTitle: '三大维度最高可贷额度联动测算 (LTV vs 债务收益率 vs DSCR)',
      sizingSubtitle: '商业贷款机构会从价值比 (LTV)、债务收益率 (Debt Yield)、偿债覆盖率 (DSCR) 三个维度独立测算贷款上限，并以最严格（金额最低）的一项作为实际放贷额度。',
      propertyValueLabel: '物业估值 / 购买价格 ($)',
      interestRateLabel: '贷款年利率 (%)',
      amortizationYearsLabel: '还款摊销期限 (年)',
      targetLtvLabel: '目标最高 LTV (%)',
      targetDebtYieldLabel: '目标最低债务收益率 Debt Yield (%)',
      targetDscrLabel: '目标最低 DSCR 门槛 (x)',
      ltvConstraintRow: '按 LTV 价值比推算上限',
      dyConstraintRow: '按 Debt Yield 债务收益率推算上限',
      dscrConstraintRow: '按 DSCR 偿债覆盖推算上限',
      bindingConstraintTitle: '当前最终限制性约束 (Binding Constraint)',
      bindingReason: (name, maxLoan) => `本次贷款额度受【${name}】严格约束，最高可贷本金为 ${maxLoan}（因其低于其余两项约束额度）。`,
      sizingAssumption: (years, rate) => `测算基于 ${years} 年完全摊销、按月等额本息还款、${rate.toFixed(2)}% 固定年利率假设。`,
      rateSensitivityTitle: '利率敏感性测算 (基准利率 +100 bps 压力测试)',
      rateSensitivityDesc: (oldMax, newMax, drop, newRate, newBinding) => `若年利率上浮 100 bps（升至 ${newRate.toFixed(2)}%），DSCR 允许的借贷本金将从 ${oldMax} 压缩至 ${newMax}（减少 ${drop}）；此时主导约束为【${newBinding}】。`,
      nextStepCoc: '将此贷款方案带入 Cash-on-Cash 计算器',
      nextStepAnalyzer: '带入 Deal Analyzer 进行全面承销与压力测试',
      leadBadge: '独立承销工具与隐私承诺',
      leadHeading: '自主商业地产承销与纯本地浏览器测算',
      leadSubtitle: (dscr) => `您当前测算的偿债覆盖率为 ${dscr}x。crecalculators.com 是独立的商业地产分析计算工具，不是贷款经纪公司、放贷机构或金融中介。所有财务测算 100% 在您的浏览器本地运行，您的财务测算数据绝不上传至服务器，亦不向第三方放贷机构发送交易参数。`,
      leadSuccessTitle: '独立计算工具说明',
      leadSuccessSubtitle: '所有财务测算 100% 在浏览器本地运行，您的测算输入绝不上传至服务器。',
      leadPropertyTypeLabel: '物业类型',
      leadLoanAmountLabel: '预计贷款金额 ($)',
      leadEmailLabel: '工作邮箱',
      leadSubmitBtn: '阅读 DSCR 完整指南',
      leadTrustNotes: '100% 浏览器本地计算 · 您的财务测算数据仅在本地运行，绝不上传至服务器。',
    },
  },
  es: {
    home: {
      heroTag: 'Suite Profesional de Análisis en Bienes Raíces Comerciales (CRE)',
      cocLeadIn: '¿Desea medir el retorno de su capital con apalancamiento? Acceda a nuestra ',
      cocLinkText: 'Calculadora de Retorno sobre Efectivo (CoC)',
      ctaDealAnalyzer: 'Analizar una Propiedad Gratis',
      ctaCapRate: 'Calculadora de Cap Rate',
      trustText: '100% Gratuito · Sin registro · Cálculos en su navegador · Exportación en PDF y CSV',
      onboardingNavAria: 'Ruta de iniciación en bienes raíces comerciales',
      onboardingTitle: '¿Nuevo en Bienes Raíces Comerciales? Comience aquí',
      onboardingSubtitle: '3 pasos para analizar su primera inversión',
      step1Title: '1. Entender el NOI',
      step1Desc: 'Ingreso Operativo Neto (NOI): ingresos por rentas menos pérdidas por vacancia y gastos operativos, antes de la hipoteca.',
      step2Title: '2. Comparar con Cap Rate',
      step2Desc: 'Tasa de Capitalización (NOI ÷ Precio): rendimiento anual sin deuda pagado al contado para comparar precios y rentabilidad entre inmuebles.',
      step3Title: '3. Evaluar Financiamiento en Deal Analyzer',
      step3Desc: 'Modele términos del préstamo y escenarios de estrés para verificar el DSCR (cobertura del servicio de la deuda) y el BER (ratio de cobertura de gastos y deuda).',
      launchCalculator: 'Abrir Calculadora',
      dealAnalyzerHubTitle: 'Análisis Integral de Inversión',
      dealAnalyzerHubDesc: 'Combine todos los cálculos en un único panel maestro con pruebas de estrés financiero.',
      runAnalysis: 'Iniciar Análisis',
      viewAllGuides: 'Ver Todas las Guías',
      whyUsSubtitle: 'Diseñado con rigor numérico, cálculos transparentes y parámetros del mercado.',
    },
    preview: {
      title: 'Vista Previa de Deal Analyzer',
      sampleBadge: 'Ejemplo',
      sampleSubtitle: 'Modelo de Referencia: Inmueble Multifamiliar ($2.8M)',
      scenarioAria: 'Cambiar escenario',
      baseCaseBtn: 'Caso Base',
      stressCaseBtn: 'Escenario de Estrés',
      baseAssumption: '6.5% interés · 25 años de amortización · 5% vacancia',
      stressAssumption: '+5 puntos porcentuales de vacancia y +100 pb en tasa de interés (7.5% interés · 10% vacancia)',
      diagnosticLabel: 'Evaluación de Reglas de Muestra',
      purchasePrice: 'Precio de Compra',
      annualNoi: 'NOI Anual (Ingreso Neto)',
      dscrLabel: 'DSCR (Cobertura de Deuda)',
      dscrFormula: 'NOI ÷ Servicio Anual de Deuda',
      berLabel: 'Punto de Equilibrio (BER)',
      beoLabel: 'Ocupación Mínima (BEO)',
      ctaAria: 'Abrir Suite Completa de Deal Analyzer',
      ctaText: 'Abrir Deal Analyzer Completo',
      figcaption: 'Vista previa de Deal Analyzer con modelado de caso base y escenario de estrés (+5 puntos porcentuales de vacancia y +100 pb en tasa).',
    },
    footer: {
      brandDesc: 'Herramientas profesionales de análisis y cálculo para inversiones en bienes raíces comerciales (CRE), diseñadas para inversionistas y corredores.',
      calculatorsHeader: 'Calculadoras',
      fullUnderwriting: 'Análisis Completo',
      guidesHeader: 'Guías y Metodología',
      glossaryLink: 'Glosario y Fórmulas CRE',
      benchmarksLink: 'Puntos de Referencia Cap Rate',
      estimateNoiLink: 'Cómo Estimar el NOI',
      exchange1031Link: 'Proceso de Intercambio 1031',
      underwriteLink: 'Cómo Evaluar una Inversión Inmobiliaria',
      companyHeader: 'Empresa y Legal',
      aboutUs: 'Acerca de Nosotros',
      methodology: 'Metodología y Fórmulas',
      editorialLink: 'Estándares Editoriales',
      contactUs: 'Contacto',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Uso',
      disclaimerLink: 'Aviso Legal',
      authorsLink: 'Autores',
      sitemapLink: 'Mapa del Sitio',
      cookieSettings: 'Configuración de Cookies',
      shortDisclaimer: 'Los resultados son estimaciones solo para fines educativos y de análisis preliminar; no constituyen asesoramiento de inversión, crédito o fiscal.',
      disclaimer: 'Descargo de responsabilidad: Todas las calculadoras y ejemplos en este sitio se ofrecen únicamente con fines de estimación financiera y no constituyen asesoramiento legal, fiscal o de inversión profesional. Siempre consulte a un contador público certificado (CPA) o abogado calificado antes de tomar decisiones.',
    },
    capRateCalc: {
      interactiveBadge: 'Herramienta Interactiva',
      title: 'Calculadora de Cap Rate en Tiempo Real',
      subtitle: 'Seleccione el modo e ingrese valores para ver resultados al instante',
      modeGroupAria: 'Cambiar modo de cálculo',
      modeForward: 'Calcular Cap Rate',
      modeReverse: 'Calcular Precio Máximo',
      priceLabel: 'Precio de Compra de la Propiedad ($)',
      noiLabel: 'Ingreso Operativo Neto Anual (NOI)',
      noiHelp: 'NOI = Ingreso Efectivo Bruto (EGI) menos gastos operativos (impuestos sobre la propiedad, seguros, mantenimiento, administración), antes del pago de préstamos e impuestos sobre la renta.',
      noiHelpLink: '¿No sabe cómo calcular el NOI? Utilice la Calculadora de NOI paso a paso',
      targetCapRateLabel: 'Cap Rate Objetivo (%)',
      listingPriceLabel: 'Precio de Lista del Vendedor para Comparación (Opcional)',
      summaryTitle: 'Resumen del Cálculo',
      shareDeal: 'Compartir Análisis',
      copied: '¡Enlace copiado!',
      copyTitle: 'Copiar enlace con parámetros',
      capRateResultLabel: 'Tasa de Capitalización (Cap Rate)',
      purchasePriceRow: 'Precio de Compra:',
      annualNoiRow: 'NOI Anual:',
      monthlyNoiRow: 'NOI Mensual Promedio:',
      marketInsightTitle: 'Perspectiva de Mercado:',
      marketInsightHigh: 'Rango de alto rendimiento (comúnmente mercados secundarios o activos de mayor perfil de riesgo).',
      marketInsightCorePlus: 'Rango institucional estándar para mercados primarios y secundarios.',
      marketInsightPrime: 'Ubicaciones prime con menor rendimiento inmediato, enfocadas en preservación de capital y plusvalía.',
      maxPriceLabel: 'Precio Máximo de Compra Aceptable',
      listingPriceRow: 'Precio de Lista:',
      differenceRow: 'Diferencia de Precio:',
      overpricedBy: 'Sobrevaluado por ',
      underpricedBy: 'Con descuento de ',
      targetAlert: (target, maxPrice) => `Para alcanzar un Cap Rate objetivo del ${target}%, su oferta máxima no debe exceder ${maxPrice}.`,
      nextStepLabel: 'Siguiente paso: Añadir financiamiento y pruebas de estrés',
      nextStepCta: 'Probar Financiamiento en Deal Analyzer',
    },
    dscrCalc: {
      toolBadge: 'Herramienta de Cobertura DSCR',
      title: 'Calculadora de Cobertura de Deuda (DSCR)',
      subtitle: 'Evalúe los ingresos operativos frente al servicio anual de la deuda según parámetros bancarios',
      noiLabel: 'Ingreso Operativo Neto Anual (NOI)',
      debtModeLabel: 'Modo de Ingreso de Deuda',
      annualMode: 'Anual',
      monthlyMode: 'Mensual',
      annualHelp: 'Pagos totales anuales de capital e intereses',
      monthlyHelp: (amt) => `Servicio Anual de Deuda Equivalente: ${amt} / año`,
      benchmarkHeader: 'Parámetros Estándar de Bancos Comerciales:',
      benchmarkTier1: 'Umbral mínimo estándar de aprobación bancaria',
      benchmarkTier2: 'Aceptable para inquilinos con contratos Net Lease (NNN) a largo plazo o gubernamentales',
      benchmarkTier3: 'Flujo de caja negativo / Riesgo alto de impago',
      summaryTitle: 'Análisis de Cobertura',
      shareDeal: 'Compartir Análisis',
      copied: '¡Enlace copiado!',
      copyTitle: 'Copiar enlace con parámetros',
      dscrCardTitle: 'Ratio de Cobertura de Deuda (DSCR)',
      annualNoiRow: 'NOI Anual:',
      annualDebtRow: 'Servicio Anual de la Deuda:',
      cashCushionRow: 'Colchón de Flujo Libre Antes de Impuestos:',
      maxDebtRow: 'Servicio Anual Máximo de la Deuda para 1.25x:',
      maxDebtNote: 'Este es el servicio anual máximo de la deuda, no el monto del préstamo. El capital requiere tasa, plazo y valor del inmueble.',
      tipText: 'Consejo: Un DSCR más alto refleja un mayor colchón de ingresos frente a desocupación o aumentos en tasas de interés.',
      sizingBadge: 'Motor de Suscripción Comercial',
      sizingTitle: 'Cálculo de Préstamo Máximo por 3 Restricciones (LTV vs Debt Yield vs DSCR)',
      sizingSubtitle: 'Los prestamistas comerciales evalúan la capacidad crediticia a través de tres métricas y otorgan el monto menor (más restrictivo).',
      propertyValueLabel: 'Valoración de la Propiedad ($)',
      interestRateLabel: 'Tasa de Interés (%)',
      amortizationYearsLabel: 'Amortización (Años)',
      targetLtvLabel: 'LTV Máximo Objetivo (%)',
      targetDebtYieldLabel: 'Debt Yield Mínimo Objetivo (%)',
      targetDscrLabel: 'DSCR Mínimo Objetivo (x)',
      ltvConstraintRow: 'Préstamo Máximo por LTV',
      dyConstraintRow: 'Préstamo Máximo por Debt Yield',
      dscrConstraintRow: 'Préstamo Máximo por DSCR',
      bindingConstraintTitle: 'Restricción Vinculante Definitiva',
      bindingReason: (name, maxLoan) => `El préstamo está estrictamente limitado por ${name}. El financiamiento máximo permitido es ${maxLoan}.`,
      sizingAssumption: (years, rate) => `Cálculo basado en cuotas mensuales (P&I) con amortización a ${years} años y tasa fija del ${rate.toFixed(2)}%.`,
      rateSensitivityTitle: 'Sensibilidad a Tasas (+100 bps Estrés)',
      rateSensitivityDesc: (oldMax, newMax, drop, newRate, newBinding) => `Si las tasas suben 100 bps (al ${newRate.toFixed(2)}%), la capacidad del préstamo por DSCR se reduce de ${oldMax} a ${newMax} (-${drop}). La restricción vinculante es ${newBinding}.`,
      nextStepCoc: 'Llevar este Financiamiento a la Calculadora Cash-on-Cash',
      nextStepAnalyzer: 'Llevar a Deal Analyzer para Análisis Integral y Pruebas de Estrés',
      leadBadge: 'Aviso de Suscripción Independiente y Privacidad',
      leadHeading: 'Suscripción Inmobiliaria Autónoma y Cálculos Locales',
      leadSubtitle: (dscr) => `Su ratio DSCR calculado es de ${dscr}x. crecalculators.com es una herramienta de cálculo independiente, no una agencia inmobiliaria ni prestamista. Todos los cálculos financieros se ejecutan 100% localmente en su navegador y sus cifras nunca se suben a nuestros servidores.`,
      leadSuccessTitle: 'Aviso de Herramienta Independiente',
      leadSuccessSubtitle: 'Sus parámetros financieros permanecen en su navegador y nunca se suben a nuestros servidores.',
      leadPropertyTypeLabel: 'Tipo de Propiedad',
      leadLoanAmountLabel: 'Monto Estimado del Préstamo ($)',
      leadEmailLabel: 'Correo Electrónico',
      leadSubmitBtn: 'Leer la Guía Completa de DSCR',
      leadTrustNotes: 'Cálculo 100% en su navegador · Sus cifras financieras permanecen localmente y nunca se suben a nuestros servidores.',
    },
  },
  pt: {
    home: {
      heroTag: 'Suite Profissional de Investimento Imobiliário Comercial (CRE)',
      cocLeadIn: 'Deseja calcular o retorno do capital próprio alavancado? Acesse nossa ',
      cocLinkText: 'Calculadora de Retorno Cash-on-Cash',
      ctaDealAnalyzer: 'Analisar um Imóvel Grátis',
      ctaCapRate: 'Calculadora de Cap Rate',
      trustText: '100% Gratuito · Sem cadastro · Cálculos no navegador · Exportação em PDF e CSV',
      onboardingNavAria: 'Trilha para iniciantes em imóveis comerciais',
      onboardingTitle: 'Novo em Imóveis Comerciais? Comece aqui',
      onboardingSubtitle: '3 passos para analisar seu primeiro investimento',
      step1Title: '1. Entender o NOI',
      step1Desc: 'Receita Operacional Líquida (NOI): aluguéis menos vacância e despesas operacionais, antes de pagar a dívida.',
      step2Title: '2. Comparar com Cap Rate',
      step2Desc: 'Taxa de Capitalização (NOI ÷ Preço): rentabilidade anual à vista sem alavancagem para comparar preço e retorno entre imóveis.',
      step3Title: '3. Testar Financiamento no Deal Analyzer',
      step3Desc: 'Modele financiamento e cenários de estresse para checar o DSCR (cobertura do serviço da dívida pelo NOI) e o BER (proporção da receita absorvida por despesas e dívida).',
      launchCalculator: 'Abrir Calculadora',
      dealAnalyzerHubTitle: 'Análise Abrangente de Investimento',
      dealAnalyzerHubDesc: 'Combine todos os cálculos em uma única visão mestre com testes de estresse.',
      runAnalysis: 'Iniciar Análise',
      viewAllGuides: 'Ver Todos os Guias',
      whyUsSubtitle: 'Desenvolvido com rigor financeiro, cálculos transparentes e clareza de mercado.',
    },
    preview: {
      title: 'Prévia do Deal Analyzer',
      sampleBadge: 'Exemplo',
      sampleSubtitle: 'Modelo de Referência: Imóvel Multifamiliar ($2,8M)',
      scenarioAria: 'Alternar cenário',
      baseCaseBtn: 'Cenário Base',
      stressCaseBtn: 'Cenário de Estresse',
      baseAssumption: '6,5% juros · 25 anos de amortização · 5% vacância',
      stressAssumption: '+5 pontos percentuais de vacância e +100 bps de taxa (7,5% juros · 10% vacância)',
      diagnosticLabel: 'Avaliação de Regras Demonstrativas',
      purchasePrice: 'Preço de Compra',
      annualNoi: 'NOI Anual (Receita Líquida)',
      dscrLabel: 'DSCR (Cobertura da Dívida)',
      dscrFormula: 'NOI ÷ Serviço Anual da Dívida',
      berLabel: 'Ponto de Equilíbrio (BER)',
      beoLabel: 'Ocupação Mínima (BEO)',
      ctaAria: 'Abrir Suite Completa de Deal Analyzer',
      ctaText: 'Abrir Deal Analyzer Completo',
      figcaption: 'Prévia do Deal Analyzer exibindo modelagem unificada de cenário base e estresse (+5 pontos percentuais de vacância e +100 bps de taxa).',
    },
    footer: {
      brandDesc: 'Ferramentas profissionais de análise e cálculo para investimentos em imóveis comerciais (CRE), projetadas para investidores e corretores.',
      calculatorsHeader: 'Calculadoras',
      fullUnderwriting: 'Análise Completa',
      guidesHeader: 'Guias e Metodologia',
      glossaryLink: 'Glossário e Fórmulas CRE',
      benchmarksLink: 'Padrões de Mercado Cap Rate',
      estimateNoiLink: 'Como Estimar o NOI',
      exchange1031Link: 'Troca 1031 (Diferimento Fiscal)',
      underwriteLink: 'Como Analisar um Investimento Imobiliário',
      companyHeader: 'Empresa e Termos Legais',
      aboutUs: 'Sobre Nós',
      methodology: 'Metodologia e Fórmulas',
      editorialLink: 'Padrões Editoriais',
      contactUs: 'Contato',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
      disclaimerLink: 'Aviso Legal',
      authorsLink: 'Autores',
      sitemapLink: 'Mapa do Site',
      cookieSettings: 'Configurações de Cookies',
      shortDisclaimer: 'Os resultados são estimativas apenas para fins educacionais e de triagem — não constituem aconselhamento de investimento, crédito ou tributário.',
      disclaimer: 'Aviso Legal: Todas as calculadoras e exemplos neste site são fornecidos apenas para fins de estimativa financeira e não constituem consultoria jurídica, tributária ou de investimento profissional. Sempre consulte um contador certificado (CPA) ou advogado antes de fechar negócios.',
    },
    capRateCalc: {
      interactiveBadge: 'Ferramenta Interativa',
      title: 'Calculadora de Cap Rate em Tempo Real',
      subtitle: 'Selecione o modo e insira os valores para ver resultados em tempo real',
      modeGroupAria: 'Alternar modo de cálculo',
      modeForward: 'Calcular Cap Rate',
      modeReverse: 'Calcular Preço Máximo',
      priceLabel: 'Preço de Aquisição do Imóvel ($)',
      noiLabel: 'Receita Operacional Líquida Anual (NOI)',
      noiHelp: 'NOI = Receita Bruta Efetiva (EGI) menos despesas operacionais (IPTU/taxas, seguros, manutenção, gestão predial), antes do pagamento de dívidas e impostos.',
      noiHelpLink: 'Não sabe como calcular o NOI? Use a Calculadora de NOI passo a passo',
      targetCapRateLabel: 'Cap Rate Alvo (%)',
      listingPriceLabel: 'Preço Anunciado pelo Vendedor para Comparação (Opcional)',
      summaryTitle: 'Resumo do Cálculo',
      shareDeal: 'Compartilhar Análise',
      copied: 'Link copiado!',
      copyTitle: 'Copiar link com parâmetros',
      capRateResultLabel: 'Taxa de Capitalização (Cap Rate)',
      purchasePriceRow: 'Preço de Compra:',
      annualNoiRow: 'NOI Anual:',
      monthlyNoiRow: 'NOI Mensal Médio:',
      marketInsightTitle: 'Visão de Mercado:',
      marketInsightHigh: 'Faixa de alto rendimento (comumente mercados secundários ou ativos de maior risco/maior fluxo de caixa).',
      marketInsightCorePlus: 'Faixa institucional padrão para mercados primários e secundários.',
      marketInsightPrime: 'Localizações prime com menor rendimento imediato, com foco na preservação patrimonial e valorização.',
      maxPriceLabel: 'Preço Máximo de Aquisição Recomendado',
      listingPriceRow: 'Preço de Lista:',
      differenceRow: 'Diferença de Preço:',
      overpricedBy: 'Acima do valor por ',
      underpricedBy: 'Abaixo do valor por ',
      targetAlert: (target, maxPrice) => `Para atingir um Cap Rate alvo de ${target}%, sua proposta máxima não deve exceder ${maxPrice}.`,
      nextStepLabel: 'Próximo passo: Adicionar financiamento e testes de estresse',
      nextStepCta: 'Testar Financiamento no Deal Analyzer',
    },
    dscrCalc: {
      toolBadge: 'Ferramenta de Cobertura DSCR',
      title: 'Calculadora de Cobertura da Dívida (DSCR)',
      subtitle: 'Avalie a receita operacional líquida contra o serviço anual da dívida bancária',
      noiLabel: 'Receita Operacional Líquida Anual (NOI)',
      debtModeLabel: 'Modo de Entrada da Dívida',
      annualMode: 'Anual',
      monthlyMode: 'Mensal',
      annualHelp: 'Total de pagamentos anuais de principal e juros',
      monthlyHelp: (amt) => `Serviço Anual de Dívida Equivalente: ${amt} / ano`,
      benchmarkHeader: 'Parâmetros Padrão de Bancos Comerciais:',
      benchmarkTier1: 'Limite mínimo padrão para aprovação bancária',
      benchmarkTier2: 'Aceitável para inquilinos corporativos com contratos Net Lease (NNN) ou órgãos públicos',
      benchmarkTier3: 'Fluxo de caixa negativo / Alto risco de inadimplência',
      summaryTitle: 'Análise de Cobertura',
      shareDeal: 'Compartilhar Análise',
      copied: 'Link copiado!',
      copyTitle: 'Copiar link com parâmetros',
      dscrCardTitle: 'Índice de Cobertura do Serviço da Dívida (DSCR)',
      annualNoiRow: 'NOI Anual:',
      annualDebtRow: 'Serviço Anual da Dívida:',
      cashCushionRow: 'Margem de Fluxo de Caixa Antes dos Impostos:',
      maxDebtRow: 'Serviço Anual Máximo da Dívida para 1.25x:',
      maxDebtNote: 'Este é o serviço anual máximo da dívida, não o valor do empréstimo. O principal exige taxa, prazo e valor do imóvel.',
      tipText: 'Dica: Um DSCR mais alto reflete uma maior margem de segurança contra vacância de inquilinos ou aumentos na taxa de juros.',
      sizingBadge: 'Motor de Subscrição Comercial',
      sizingTitle: 'Dimensionamento de Empréstimo por 3 Restrições (LTV vs Debt Yield vs DSCR)',
      sizingSubtitle: 'Os credores comerciais avaliam a capacidade de crédito por meio de três métricas e concedem o menor montante (mais restritivo).',
      propertyValueLabel: 'Avaliação do Imóvel ($)',
      interestRateLabel: 'Taxa de Juros (%)',
      amortizationYearsLabel: 'Amortização (Anos)',
      targetLtvLabel: 'LTV Máximo Alvo (%)',
      targetDebtYieldLabel: 'Debt Yield Mínimo Alvo (%)',
      targetDscrLabel: 'DSCR Mínimo Alvo (x)',
      ltvConstraintRow: 'Empréstimo Máximo por LTV',
      dyConstraintRow: 'Empréstimo Máximo por Debt Yield',
      dscrConstraintRow: 'Empréstimo Máximo por DSCR',
      bindingConstraintTitle: 'Restrição Vinculante Principal',
      bindingReason: (name, maxLoan) => `O empréstimo é estritamente limitado por ${name}. O financiamento máximo permitido é ${maxLoan}.`,
      sizingAssumption: (years, rate) => `Cálculo baseado em parcelas mensais (P&I) com amortização em ${years} anos e taxa fixa de ${rate.toFixed(2)}%.`,
      rateSensitivityTitle: 'Sensibilidade a Juros (+100 bps Estresse)',
      rateSensitivityDesc: (oldMax, newMax, drop, newRate, newBinding) => `Se as taxas de juros subirem 100 bps (para ${newRate.toFixed(2)}%), o valor financiado suportado pelo DSCR cai de ${oldMax} para ${newMax} (-${drop}). A restrição limitante passa a ser ${newBinding}.`,
      nextStepCoc: 'Levar este Financiamento para a Calculadora Cash-on-Cash',
      nextStepAnalyzer: 'Levar ao Deal Analyzer para Análise Completa e Testes de Estresse',
      leadBadge: 'Aviso de Subscrição Independente e Privacidade',
      leadHeading: 'Subscrição Imobiliária Autônoma e Cálculos Locais',
      leadSubtitle: (dscr) => `Seu índice DSCR calculado é de ${dscr}x. O crecalculators.com é uma ferramenta de cálculo independente, não uma intermediária ou credora. Todos os cálculos financeiros rodam 100% localmente no seu navegador e seus números nunca são enviados aos nossos servidores.`,
      leadSuccessTitle: 'Aviso de Ferramenta Independente',
      leadSuccessSubtitle: 'Seus parâmetros financeiros permanecem no seu navegador e nunca são enviados aos nossos servidores.',
      leadPropertyTypeLabel: 'Tipo de Imóvel',
      leadLoanAmountLabel: 'Valor Estimado do Empréstimo ($)',
      leadEmailLabel: 'E-mail',
      leadSubmitBtn: 'Ler o Guia Completo de DSCR',
      leadTrustNotes: 'Cálculo 100% local no navegador · Seus dados financeiros ficam apenas no navegador e nunca são enviados aos nossos servidores.',
    },
  },
};

export function getUiTranslations(locale: string): UiTranslations {
  if (locale === 'zh') return uiTranslations.zh;
  if (locale === 'es') return uiTranslations.es;
  if (locale === 'pt') return uiTranslations.pt;
  return uiTranslations.en;
}
