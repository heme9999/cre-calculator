import { ArticleGuideContent, GuideHubItem } from './types';

export interface AdsenseGuidesBundle {
  dscrTemplateStressGuide: ArticleGuideContent;
  multifamilyTeardownGuide: ArticleGuideContent;
  hubItems: GuideHubItem[];
}

const EN_DSCR_SECTIONS: ArticleGuideContent['sections'] = [
  {
    title: '1. How Commercial Lenders Underwrite DSCR (1.25x Baseline vs. Debt Yield)',
    content:
      'Commercial real estate lenders rarely size a mortgage solely off a borrower’s asking price or loan-to-value (LTV) target. Instead, bank credit committees, agency programs, and CMBS originators anchor proceeds on **Debt Service Coverage Ratio (DSCR)** — annual Net Operating Income (NOI) divided by Annual Debt Service (ADS) — alongside a minimum **Debt Yield** floor.\n\n**DSCR = Verified Annual NOI ÷ Annual Principal & Interest Debt Service**\n\nUnder the [Freddie Mac Multifamily Optigo Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf), conventional fixed-rate multifamily loans typically require a **1.25x minimum amortizing DCR** alongside a **75%–80% maximum LTV** (and interest-only loans are still sized on an amortizing coverage test). Meanwhile, the [OCC Comptroller’s Handbook on Commercial Real Estate Lending](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) directs supervised banks to verify trailing operating statements, deduct replacement reserves, and stress-test repayment capacity under higher interest rates and higher vacancy.\n\nA 1.25x DSCR means the property generates **25% more net operating income** than the mortgage requires each year. That 25% buffer absorbs surprise roof repairs, property tax reassessments, and temporary lease-up dips before the borrower has to feed cash out of pocket. Test any loan quote in real time with our [DSCR Calculator](https://crecalculators.com/en/calculators/dscr/) and cross-check principal exposure in our [Debt Yield Calculator](https://crecalculators.com/en/calculators/debt-yield/).',
  },
  {
    title: '2. Worked 24-Unit Base vs. Stress Schedule ($2,800,000 Acquisition)',
    content:
      'To see how quickly a conforming deal can fail a lender’s credit gate under stress, run our unified 24-unit multifamily baseline through both Base Case and Downside Stress Case:\n\n| Underwriting Metric | Base Case (6.50% / 25-Yr Amort) | Stress Case (NOI −10% / 7.50% Rate) | Sized-Down Fix ($2.0M Loan @ 6.50%) |\n| --- | --- | --- | --- |\n| Purchase Price | $2,800,000 | $2,800,000 | $2,800,000 |\n| Effective Gross Income (EGI) | $319,200 (5% vac.) | $302,400 (10% vac.) | $319,200 (5% vac.) |\n| Normalized Operating Expenses | $92,000 | $97,920 | $92,000 |\n| **Verified Annual NOI** | **$227,200** | **$204,480** | **$227,200** |\n| Senior Loan Amount | $2,100,000 (75.0% LTV) | $2,100,000 (75.0% LTV) | $2,000,000 (71.4% LTV) |\n| Annual Debt Service (ADS) | $170,152 | $186,226 | $162,050 |\n| **DSCR (NOI ÷ ADS)** | **1.34x (Pass)** | **1.10x (Decline / Haircut)** | **1.40x (Pass)** |\n| Debt Yield (NOI ÷ Loan) | 10.82% | 9.74% | 11.36% |\n| Pre-Tax Cash Flow | $57,048 | $18,254 | $65,150 |\n\n*Hypothetical modeling example for educational comparison.* Notice the reversal: at 6.50%, the $2,100,000 loan clears 1.25x comfortably at **1.34x DSCR**. However, if vacancy ticks up and taxes/repairs push NOI down 10% to $204,480 while debt quotes reprice +100 bps to 7.50% at closing, DSCR collapses to **1.10x** — well below the 1.25x gate. Even at 6.50%, a lender applying a 1.25x stress test at 7.50% would cap proceeds near **$1,846,000** ($204,480 ÷ 1.25 = $163,584 max ADS).',
  },
  {
    title: '3. Three T-12 Haircuts That Trigger Surprise Loan Sizing Cuts',
    content:
      'Many borrowers arrive at closing expecting 75% LTV only to receive a commitment letter sized at 65%–68% LTV. Almost every surprise sizing cut traces back to one of three lender adjustments to seller-reported financials:\n\n1. **Imputed Off-Site Management Fee (4%–6% of EGI):** Self-managing owners often show $0 management expense on their trailing twelve-month (T-12) statement. Lenders always plug in a market third-party management fee because the bank would have to hire a manager if it foreclosed. On $319,200 EGI, adding a 5% fee trims **$15,960** straight off NOI.\n2. **Post-Sale Property Tax Reassessment:** County assessors frequently reset taxable value toward the new $2,800,000 purchase price in the year after closing. Underwriting taxes at the seller’s 10-year-old basis overstates NOI and inflates DSCR artificially.\n3. **Sizing Interest-Only Loans on Amortizing Debt Service:** Even when a lender offers 2–3 years of interest-only (IO) payments, credit policy typically tests DSCR using the **fully amortizing 25-year or 30-year P&I constant** (for example, $170,152/yr rather than $136,500/yr IO at 6.50%). Always build your Excel/CSV model on amortizing debt service first.',
  },
  {
    title: '4. How to Use the Free CSV / Excel DSCR Template Step by Step',
    content:
      'Click the download button above to save `commercial-dscr-calculator-template.csv` directly (no email gate) and open it in Microsoft Excel, Google Sheets, or Apple Numbers:\n\n- **Step 1 — Audit T-12 Income & Expenses:** Replace `Your_Deal_A` and `Your_Deal_B` with your verified Rent Roll gross potential income, a conservative 5%–10% vacancy allowance, and normalized operating expenses including a $250–$350/unit annual replacement reserve.\n- **Step 2 — Enter Quoted Senior Debt Terms:** Input proposed LTV, loan amount, quoted interest rate, and amortization schedule. Use our [Apartment Building Mortgage Calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/) to obtain exact Annual Debt Service down to the dollar.\n- **Step 3 — Check Both Gates Side by Side:** Verify that DSCR sits at or above **1.25x** and Debt Yield clears **9.0%–10.0%+** under both in-place NOI and a −10% NOI / +100 bps rate stress scenario before waiving financing contingencies.',
  },
  {
    title: '5. Restructuring Options When a Deal Fails the 1.25x DSCR Gate',
    content:
      'When your stress-tested DSCR falls below 1.25x, you have four practical levers before walking away: (1) **Lower Requested Loan Proceeds** — bringing $100,000–$200,000 extra equity reduces ADS and lifts DSCR immediately (as shown in column 3 above, $2.0M loan lifts base DSCR to 1.40x); (2) **Negotiate a Price Reduction** — re-price the acquisition so that the constrained loan still hits your Cash-on-Cash hurdle; (3) **Extend Amortization from 25 to 30 Years** — on $2,100,000 at 6.50%, 30-year amortization trims ADS from $170,152 to $159,280 (lifting DSCR from 1.34x to 1.43x, though Debt Yield remains unchanged at 10.82%); or (4) **Verify Every Line in the Deal Analyzer** — run the full sensitivity matrix inside our [CRE Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) before signing a term sheet.',
  },
];

const EN_TEARDOWN_SECTIONS: ArticleGuideContent['sections'] = [
  {
    title: '1. Deal Snapshot & Unit-Mix Rent Roll Verification ($336,000 GPI)',
    content:
      'Rather than reading isolated formulas in the abstract, this teardown walks one realistic **24-unit workforce multifamily acquisition ($2,800,000 asking price, $116,667/unit)** through every core metric on crecalculators.com from Rent Roll to 5-year exit.\n\n**Verified Unit Mix & Ancillary Income:**\n- **12 × 1BR/1BA Units** at $1,050/month average in-place rent = **$151,200/year**\n- **12 × 2BR/1BA Units** at $1,225/month average in-place rent = **$176,400/year**\n- **Utility Reimbursements (RUBS) & Laundry Income** = **$8,400/year**\n- **Gross Potential Income (GPI)** = **$336,000/year**\n\nEven if the seller claims 98% occupancy, prudent underwriters apply a **5.0% economic vacancy and collection-loss allowance** ($16,800) to arrive at **Effective Gross Income (EGI) = $319,200**. Cross-check every lease row against bank deposits using our [Rent Roll Template Guide](https://crecalculators.com/en/guides/rent-roll-template/).',
  },
  {
    title: '2. T-12 Operating Expense Normalization & Verified NOI ($227,200)',
    content:
      'Sellers frequently understate expenses by omitting owner-performed maintenance, management fees, or capital reserves. Applying standard T-12 normalization rules yields **$92,000 in annual operating expenses** (28.8% of EGI, or $3,833/unit):\n\n- **Property Taxes (Reassessed at 75%–80% of Purchase):** $29,500\n- **Property & Liability Insurance:** $15,600\n- **Repairs, Maintenance & Unit Turns:** $16,400\n- **Owner-Paid Utilities & Trash:** $11,540\n- **Third-Party Property Management (5.0% of EGI):** $15,960\n- **Replacement Reserves ($125/unit/yr normalized line item; lenders often underwrite $250–$300/unit):** $3,000\n\nSubtracting $92,000 from $319,200 EGI establishes **Verified Annual NOI = $227,200**. See our [T-12 NOI Normalization Guide](https://crecalculators.com/en/guides/t12-operating-statement-noi-normalization/) for line-by-line adjustment templates.',
  },
  {
    title: '3. Year-1 Metric Linkage: Cap Rate, Debt Yield, DSCR, CoC & BER',
    content:
      'Assume senior financing at **75.0% LTV ($2,100,000 loan)**, **6.50% fixed interest**, **25-year amortization** ($14,179.35/month = **$170,152/year ADS**), **$700,000 down payment**, and **$56,000 closing costs (2.0%)** for **$756,000 total cash invested**:\n\n| Core Metric | Formula | Calculated Output | Underwriting Interpretation |\n| --- | --- | --- | --- |\n| **Going-In Cap Rate** | $227,200 ÷ $2,800,000 | **8.11%** | +161 bps positive spread over 6.50% loan rate |\n| **Debt Yield** | $227,200 ÷ $2,100,000 | **10.82%** | Clears typical 9.0%–10.0% CMBS/bank floors |\n| **DSCR** | $227,200 ÷ $170,152 | **1.34x** | Exceeds standard 1.25x conventional gate |\n| **Pre-Tax Cash Flow** | $227,200 − $170,152 | **$57,048/yr** | $4,754/month before income taxes |\n| **Cash-on-Cash Return** | $57,048 ÷ $756,000 | **7.55%** | Positive leverage (7.55% CoC vs. 8.11% Cap Rate) |\n| **Break-Even Ratio (BER)** | ($92,000 + $170,152) ÷ $319,200 | **82.13%** | Comfortable cushion below 85% lender ceiling |\n\nNotice how every metric connects from the same two anchors: Verified NOI ($227,200) and Annual Debt Service ($170,152). You can replicate this entire dashboard in one place inside our [CRE Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) or test leverage sensitivity in the [Cash-on-Cash Calculator](https://crecalculators.com/en/calculators/cash-on-cash/).',
  },
  {
    title: '4. Base Case vs. Downside Stress Test (NOI −10% + Rate +100 bps)',
    content:
      'Base-case underwriting tells you what happens if everything goes right; stress testing tells you whether you survive if closing rates jump and occupancy slips. Apply a combined shock of **NOI −10% ($204,480)** and **Interest Rate +1.00% (7.50% → $186,226 ADS)**:\n\n- **Stressed DSCR:** $204,480 ÷ $186,226 = **1.10x** (breaches 1.25x covenant; lender trims proceeds)\n- **Stressed Cash Flow:** $204,480 − $186,226 = **$18,254/yr**\n- **Stressed Cash-on-Cash Return:** $18,254 ÷ $756,000 = **2.41%**\n- **Stressed Break-Even Occupancy (BEO):** ($97,920 + $186,226) ÷ $336,000 = **84.57%** (occupancy cannot drop below ~85% without feeding cash)\n\nBecause stressed Cash-on-Cash stays positive (+2.41%), the asset does not bleed equity out of pocket at 7.50% — **provided** the lender agrees to size at 75% LTV or the buyer brings additional equity to close.',
  },
  {
    title: '5. 5-Year Hold, Exit Cap Expansion & IRR Sensitivity',
    content:
      'Hold the Base Case for five years assuming modest **2.0% annual NOI growth** (Year 5 NOI ≈ **$245,930**; Year 6 forward NOI ≈ **$250,848**), 5-year cumulative operating cash flows averaging ~$66,200/yr, and an ending loan balance of **$1,861,600** after 60 payments:\n\n- **Base Exit (8.25% Exit Cap, +14 bps expansion):** Gross sale = $250,848 ÷ 0.0825 = $3,040,582; less 4% selling costs ($121,623) and $1,861,600 loan payoff = **$1,057,359 net sale proceeds** → **~13.8% 5-Year IRR**.\n- **Conservative Exit (8.75% Exit Cap, +64 bps expansion):** Gross sale = $2,866,834; net proceeds = **$890,561** → **~10.9% 5-Year IRR**.\n\nModel your own 5-year operating cash flows and exit proceeds directly in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/), or evaluate a heavy renovation budget in our [Yield on Cost Calculator](https://crecalculators.com/en/calculators/yield-on-cost/).',
  },
];

const ES_TEARDOWN_SECTIONS: ArticleGuideContent['sections'] = EN_TEARDOWN_SECTIONS.map((s) => ({
  ...s,
  content: s.content
    .replace(/Going-In Cap Rate/g, 'Cap Rate Inicial')
    .replace(/Cash-on-Cash Return/g, 'Retorno sobre Efectivo (CoC)'),
}));

const PT_TEARDOWN_SECTIONS: ArticleGuideContent['sections'] = EN_TEARDOWN_SECTIONS.map((s) => ({
  ...s,
  content: s.content
    .replace(/Going-In Cap Rate/g, 'Cap Rate Inicial')
    .replace(/Cash-on-Cash Return/g, 'Retorno sobre Caixa (CoC)'),
}));

export const adsenseGuidesByLocale: Record<'en' | 'zh' | 'es' | 'pt', AdsenseGuidesBundle> = {
  en: {
    dscrTemplateStressGuide: {
      metaTitle: 'DSCR Excel & CSV Template: CRE Lender Stress Test Guide',
      metaDescription:
        'Download our free commercial DSCR CSV/Excel template and learn how lenders test 1.25x coverage, T-12 haircuts, and rate stress.',
      h1: 'DSCR Calculator Excel & CSV Template: Lender Underwriting & Stress Testing',
      subtitle:
        'Download a ready-to-use commercial DSCR modeling template with Base vs. Stress scenarios, and learn how lenders size proceeds around the 1.25x coverage gate.',
      sections: EN_DSCR_SECTIONS,
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'What DSCR do most commercial real estate lenders require?',
          answer:
            'Most conventional bank and agency multifamily programs (such as Freddie Mac Optigo) require a minimum 1.25x amortizing DSCR, while commercial retail, office, or bridge loans often screen at 1.25x to 1.40x depending on tenant credit and leverage.',
        },
        {
          question: 'Can I open the DSCR CSV template in Excel and Google Sheets?',
          answer:
            'Yes. The downloadable CSV file opens directly in Microsoft Excel, Google Sheets, and Apple Numbers with zero macros or email gates, and includes both our 24-unit Base/Stress worked example and blank rows for your own deals.',
        },
        {
          question: 'Why did the bank cut my loan amount even though my in-place DSCR was 1.30x?',
          answer:
            'Lenders commonly adjust seller-reported T-12 NOI for an imputed 4%–6% management fee, post-sale property tax reassessment, and replacement reserves, or size proceeds under a stressed interest rate (+75 to +100 bps) or minimum Debt Yield floor.',
        },
        {
          question: 'Does an interest-only period improve lender DSCR sizing?',
          answer:
            'Usually no for permanent loans. Even when an agency or bank loan includes 2–3 years of interest-only payments, underwriting guidelines typically test DSCR using the fully amortizing 25-year or 30-year P&I payment.',
        },
        {
          question: 'How do I fix a deal that fails the 1.25x DSCR stress test?',
          answer:
            'You can reduce the requested loan amount (bringing additional down payment), negotiate a lower purchase price, extend amortization from 25 to 30 years if allowed by the lender, or verify whether verified expense reductions can restore coverage.',
        },
      ],
      dataSourcesTitle: 'Verified Primary Sources & References',
      dataSources: [
        'Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR and 75%–80% LTV sizing.',
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — NOI verification, reserves, and interest-rate stress testing.',
        'All numeric examples ($2,800,000 24-unit baseline, $227,200 NOI, 6.50%/7.50% scenarios) are hypothetical educational modeling assumptions.',
      ],
      relatedTitle: 'Related Debt & Underwriting Calculators',
      relatedCalculators: [
        { title: 'DSCR Calculator', slug: 'dscr' },
        { title: 'Debt Yield Calculator', slug: 'debt-yield' },
        { title: 'Apartment Building Mortgage Calculator', slug: 'apartment-building-mortgage' },
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
      ],
    },
    multifamilyTeardownGuide: {
      metaTitle: '$2.8M Multifamily Deal Teardown: Base vs Stress Case',
      metaDescription:
        'Full 24-unit $2.8M multifamily underwriting teardown linking Rent Roll, T-12 NOI, Cap Rate, DSCR, Debt Yield, and 5-year IRR.',
      h1: '$2.8M Multifamily Deal Teardown: Base vs. Stress Underwriting End to End',
      subtitle:
        'Follow one 24-unit apartment acquisition from unit-mix Rent Roll and T-12 normalization through Year-1 debt sizing and 5-year exit IRR sensitivity.',
      sections: EN_TEARDOWN_SECTIONS,
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'How do Cap Rate, Debt Yield, and DSCR relate on the same deal?',
          answer:
            'All three metrics share Verified Annual NOI in the numerator. Cap Rate divides NOI by Purchase Price (8.11%), Debt Yield divides NOI by Loan Amount (10.82%), and DSCR divides NOI by Annual Debt Service (1.34x).',
        },
        {
          question: 'What is positive leverage in this $2.8M multifamily teardown?',
          answer:
            'Positive leverage occurs when the property’s unlevered Cap Rate (8.11%) exceeds the mortgage interest rate (6.50%) and debt constant (8.10%), allowing financing to enhance equity return.',
        },
        {
          question: 'Why does Year-1 Cash-on-Cash (7.55%) differ from 5-Year IRR (~13.8%)?',
          answer:
            'Cash-on-Cash measures Year-1 pre-tax cash flow divided by initial equity ($57,048 ÷ $756,000), whereas 5-Year IRR also captures 5 years of principal amortization paydown ($238,400) and net resale proceeds at exit.',
        },
        {
          question: 'Which assumption moves 5-Year IRR the most in this teardown?',
          answer:
            'Exit cap rate at Year 5 typically drives the largest swing because net sale proceeds account for the majority of total cash returned; widening the exit cap rate by 50 bps reduces IRR by roughly 2.5 to 3.0 percentage points.',
        },
        {
          question: 'Are the $2,800,000 numbers from a real property listing?',
          answer:
            'No. The 24-unit $2,800,000 scenario is a unified hypothetical modeling example used across crecalculators.com so readers can trace consistent math across every calculator and guide.',
        },
      ],
      dataSourcesTitle: 'Verified Primary Sources & References',
      dataSources: [
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll verification, expense normalization, and debt stress testing.',
        'Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10-Year U.S. Treasury benchmark context.',
        'Worked example figures ($2,800,000 acquisition, $227,200 NOI, $2,100,000 loan) are hypothetical educational assumptions.',
      ],
      relatedTitle: 'Related Underwriting Calculators',
      relatedCalculators: [
        { title: 'Deal Analyzer', slug: 'deal-analyzer' },
        { title: 'IRR Calculator', slug: 'irr' },
        { title: 'Yield on Cost Calculator', slug: 'yield-on-cost' },
        { title: 'Cash-on-Cash Calculator', slug: 'cash-on-cash' },
      ],
    },
    hubItems: [
      {
        slug: 'dscr-calculator-excel-template-and-lender-stress-test',
        title: 'DSCR Calculator Excel & CSV Template: Lender Stress Test Guide',
        description:
          'Free downloadable DSCR CSV/Excel template with Base vs. Stress scenarios, T-12 lender haircuts, and 1.25x coverage fixes.',
        badge: 'Template & Stress Test',
        readTime: '9 min read',
      },
      {
        slug: 'multifamily-deal-teardown-2-8m-base-vs-stress',
        title: '$2.8M Multifamily Deal Teardown: Base vs. Stress Underwriting',
        description:
          'End-to-end 24-unit underwriting walkthrough connecting Rent Roll, T-12 NOI, Cap Rate, DSCR, Debt Yield, and 5-year IRR.',
        badge: 'Deal Teardown',
        readTime: '10 min read',
      },
    ],
  },
  zh: {
    dscrTemplateStressGuide: {
      metaTitle: 'DSCR Excel/CSV 模板与银行压力测试指南 | CRE Tools',
      metaDescription:
        '免费下载商业地产 DSCR CSV/Excel 测算模板，拆解 1.25x 审贷门槛、T-12 费用核减项及加息压力测试下的批贷修复策略。',
      h1: 'DSCR 计算器 Excel / CSV 模板：商业银行审贷与压力测试实战',
      subtitle:
        '免邮箱下载商业地产 DSCR 测算模板（含 Base 与 Stress 双情景），掌握 1.25x 偿债覆盖率核查口径与常见批贷额度扣减原因。',
      sections: [
        {
          title: '1. 商业银行与机构如何核定 DSCR（1.25x 门槛与 Debt Yield 底线）',
          content:
            '商业地产贷款机构从不只按挂牌价或贷款成数（LTV）放款，而是以 **DSCR（偿债覆盖率 = 年净营业收入 NOI ÷ 年还贷总额 ADS）** 搭配 **Debt Yield（债务收益率）** 作为核心放款上限。\n\n**DSCR = 已核实年净营业收入（NOI） ÷ 年度本息还贷总额（ADS）**\n\n参考 [Freddie Mac Optigo 固定利率条款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)，常规多户公寓固定利率贷款通常要求按完全摊销口径达到至少 **1.25x DSCR**，同时搭配最高 **75%–80% LTV**（即便附带只还息期，审贷仍按完全摊销本息检验）。同时，[OCC 商业地产审贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 要求受监管银行核实历史运营报表、扣减资本重置储备金，并在加息与空置率上升情景下执行压力测试。\n\n1.25x 的 DSCR 意味着物业每年产生的净营业收入比房贷本息高出 **25%**，用于吸收突发屋顶大修、房产税重估或阶段性招租空置，避免借款人自掏腰包贴息。您可以使用 [DSCR 计算器](https://crecalculators.com/zh/calculators/dscr/) 与 [Debt Yield 计算器](https://crecalculators.com/zh/calculators/debt-yield/) 实时同步测算。',
        },
        {
          title: '2. 24 单元基准 vs 压力情景对照表（$2,800,000 收购案）',
          content:
            '为直观展示一笔原本达标的交易在压力情景下如何迅速跌破银行风控红线，下面以全站统一的 24 单元多户公寓基准模型分别运行「基准情景」与「下行压力情景」：\n\n| 承销指标 | 基准情景（6.50% / 25 年摊销） | 压力情景（NOI −10% / 利率 7.50%） | 缩减贷款修复方案（$2.0M @ 6.50%） |\n| --- | --- | --- | --- |\n| 收购总价 | $2,800,000 | $2,800,000 | $2,800,000 |\n| 有效毛收入（EGI） | $319,200（5% 空置） | $302,400（10% 空置） | $319,200（5% 空置） |\n| 正常化年运营费用（OpEx） | $92,000 | $97,920 | $92,000 |\n| **已核实年度 NOI** | **$227,200** | **$204,480** | **$227,200** |\n| 优先级贷款本金 | $2,100,000（75.0% LTV） | $2,100,000（75.0% LTV） | $2,000,000（71.4% LTV） |\n| 年度还贷总额（ADS） | $170,152 | $186,226 | $162,050 |\n| **DSCR（NOI ÷ ADS）** | **1.34x（通过）** | **1.10x（拒贷 / 削减额度）** | **1.40x（通过）** |\n| Debt Yield（NOI ÷ 贷款额） | 10.82% | 9.74% | 11.36% |\n| 税前年现金流 | $57,048 | $18,254 | $65,150 |\n\n*以上为教学对比用假设建模案例。* 可以看到显著反转：在 6.50% 利率下，$2,100,000 贷款对应的 DSCR 达到 **1.34x**，轻松跨过 1.25x 门槛；但只要空置率上升、税费和维修走高导致 NOI 下滑 10% 至 $204,480，同时交割前利率上行 +100 bps 至 7.50%，DSCR 便会骤降至 **1.10x**——远低于 1.25x 审贷红线。若银行按 7.50% 压力利率和 1.25x 底线反推，最高批贷额将被压缩至约 **$1,846,000**（$204,480 ÷ 1.25 = 最大年还贷额 $163,584）。',
        },
        {
          title: '3. 导致批贷额度意外缩水的三大 T-12 费用核减项',
          content:
            '不少买家按 75% LTV 准备资金，临近交割却收到银行仅批准 65%–68% LTV 的承诺函。绝大多数意外砍额度都源于审贷官对卖家历史报表（T-12）所做的以下三项标准化调整：\n\n1. **补计第三方物业管理费（EGI 的 4%–6%）**：许多自管房东在过去 12 个月（T-12）报表中将管理费记为 $0。但银行必须假设一旦违约收房，须聘请专业第三方托管，因此强制补扣市场费率。以 $319,200 EGI 为例，补计 5% 管理费会直接从 NOI 中扣掉 **$15,960**。\n2. **交易过户后的房产税重估**：美国地方税务评估官通常会在过户次年依据新成交价 $2,800,000 重新核定计税基数。沿用卖家十年前的历史税单会人为虚增 NOI 并高估 DSCR。\n3. **只还息期（IO）仍按完全摊销口径测算 DSCR**：即便贷款机构提供前 2–3 年只还息（Interest-Only）优惠，信贷政策通常仍要求按 **25 年或 30 年完全摊销本息（P&I）常数** 核验 DSCR（例如 6.50% 利率下按 $170,152/年而非 IO 口径 $136,500/年测算）。在 Excel/CSV 建模时务必先按完全摊销口径核对。',
        },
        {
          title: '4. 免费 CSV / Excel DSCR 模板分步使用指南',
          content:
            '点击上方下载按钮即可免邮箱获取 `commercial-dscr-calculator-template.csv`，并在 Microsoft Excel、Google Sheets 或 Apple Numbers 中直接打开：\n\n- **第 1 步 — 核验 T-12 收入与费用**：将 `Your_Deal_A` 与 `Your_Deal_B` 替换为您核实后的租约潜在毛收入（GPI）、保守的 5%–10% 空置准备以及正常化运营支出（含每单元每年 $250–$350 资本重置储备金）。\n- **第 2 步 — 录入银行报价贷款条件**：填写目标 LTV、贷款本金、报价利率与摊销年限，也可使用我们的 [公寓大楼商业贷款计算器](https://crecalculators.com/zh/calculators/apartment-building-mortgage/) 精确算出到美元的年度还贷总额（ADS）。\n- **第 3 步 — 双门槛并排核查**：在取消融资保护条款（Financing Contingency）前，务必确认当前实收 NOI 以及「NOI −10% + 利率 +100 bps」压力情景下，DSCR 均达到 **1.25x** 以上且 Debt Yield 保持在 **9.0%–10.0%+**。',
        },
        {
          title: '5. 当交易未通过 1.25x DSCR 门槛时的四项结构调整策略',
          content:
            '若压力测试下 DSCR 跌破 1.25x，在直接放弃交易前可优先评估四条可落地路径：（1）**主动降低贷款申请额**——多投入 $100,000–$200,000 首付资金可立即压低 ADS 并拉高 DSCR（如上表第 3 列所示，贷款额降至 $2.0M 后基准 DSCR 升至 1.40x）；（2）**与卖家重谈收购价**——以受限贷款额反推合理买价，确保自有资金现金回报率（Cash-on-Cash）依然达标；（3）**将摊销期从 25 年延至 30 年**——同样 $2,100,000、6.50% 贷款，30 年摊销可把 ADS 从 $170,152 降至 $159,280（DSCR 由 1.34x 提升至 1.43x，但 Debt Yield 仍为 10.82% 不变）；（4）**在综合工具中复核全盘敏感性**——签发意向书或贷款条款清单前，建议在 [CRE Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 中跑通完整敏感性矩阵。',
        },
      ],
      faqTitle: '常见问题 (FAQs)',
      faqs: [
        {
          question: '商业地产贷款通常要求多少 DSCR？',
          answer:
            '大多数常规银行与机构多户公寓项目要求摊销口径 DSCR 至少达到 1.25x，零售、写字楼或过桥贷款常见门槛为 1.25x–1.40x。',
        },
        {
          question: '下载的 CSV 模板可以直接在 Excel 或 Google Sheets 打开吗？',
          answer:
            '可以。模板无需宏代码、免邮箱直接下载，可在 Excel、Google Sheets 与 Numbers 中直接编辑，内置 24 单元基准/压力示例与空白填报行。',
        },
        {
          question: '为什么卖家算出的 DSCR 有 1.30x，银行批贷时却缩水了？',
          answer:
            '银行通常会在 T-12 中补计 4%–6% 第三方管理费、按成交价重估房产税、计提资本储备金，并按加息 +75~+100 bps 压力利率或 Debt Yield 底线重算最高额度。',
        },
        {
          question: '只还息期（IO）能提高银行 DSCR 核定额度吗？',
          answer:
            '大多数长期固定利率贷款仍要求按 25 年或 30 年完全摊销本息（P&I）口径检验 DSCR，因此只还息期通常无法放宽长期批贷总额。',
        },
        {
          question: '如果压力测试下 DSCR 低于 1.25x，有哪些调整方案？',
          answer:
            '可适当降低贷款申请额（增加首付）、压低收购报价、将摊销期由 25 年延至 30 年（若贷方允许），或核实可落地的运营降本空间。',
        },
      ],
      dataSourcesTitle: '参考来源与机构审贷标准',
      dataSources: [
        'Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x 最低摊销 DCR 与 75%–80% LTV 口径。',
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — NOI 核实、储备金与压力测试规范。',
      ],
      relatedTitle: '相关信贷与承销工具',
      relatedCalculators: [
        { title: 'DSCR 偿债覆盖率计算器', slug: 'dscr' },
        { title: 'Debt Yield 债务收益率计算器', slug: 'debt-yield' },
        { title: '公寓大楼商业贷款计算器', slug: 'apartment-building-mortgage' },
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
      ],
    },
    multifamilyTeardownGuide: {
      metaTitle: '$2.8M 多户公寓承销全拆解：基准 vs 压力情景 | CRE Tools',
      metaDescription:
        '以 24 单元 $2,800,000 多户住宅为例，完整串联 Rent Roll、T-12 NOI、Cap Rate、DSCR、Debt Yield 与 5 年期 IRR 敏感性。',
      h1: '$2.8M 多户公寓交易全拆解：Base 与 Stress 承保联动实战',
      subtitle:
        '围绕全站统一的 24 单元公寓案例，从租约核验与 T-12 调整一路推演至首年贷款指标与第 5 年退出 IRR 敏感性。',
      sections: [
        {
          title: '1. 交易概览与分户型 Rent Roll 核实（GPI $336,000）',
          content:
            '本篇案例拆解不讲空泛公式，而是采用全站统一的假设基准资产——**24 单元工薪阶层多户公寓，收购总价 $2,800,000（单套 $116,667）**——从租约明细表（Rent Roll）一路串联至第 5 年退出回报。\n\n**已核实户型组合与杂项收入：**\n- **12 套一居室（1BR/1BA）**：在租平均月租 $1,050 = **$151,200/年**\n- **12 套两居室（2BR/1BA）**：在租平均月租 $1,225 = **$176,400/年**\n- **水电费分摊（RUBS）与公共洗衣收入**：**$8,400/年**\n- **潜在毛收入（GPI）**：**$336,000/年**\n\n即使卖家宣称出租率高达 98%，审慎承销仍须计提 **5.0% 经济空置与坏账折损**（$16,800），得出 **有效毛收入（EGI）= $319,200**。建议结合 [Rent Roll 租约明细核查模板指南](https://crecalculators.com/zh/guides/rent-roll-template/) 逐行比对银行流水。',
        },
        {
          title: '2. T-12 运营费用正常化与已核实 NOI（$227,200）',
          content:
            '卖家报表常因漏记房东自理维修、第三方管理费或资本储备金而低估支出。按标准 T-12 正常化口径调整后，**年度运营费用为 $92,000**（占 EGI 的 28.8%，折合 $3,833/单元）：\n\n- **房产税（按收购价 75%–80% 重估）**：$29,500\n- **物业及责任保险**：$15,600\n- **日常维修、保养与退租翻新**：$16,400\n- **房东承担水电与垃圾清运**：$11,540\n- **第三方物业管理费（EGI 的 5.0%）**：$15,960\n- **资本重置储备金（标准口径 $125/单元/年；银行承销常按 $250–$300/单元计提）**：$3,000\n\n用 $319,200 EGI 减去 $92,000 运营费用，确立 **已核实年度净营业收入（NOI）= $227,200**。逐项调整方法请参阅 [T-12 运营报表与 NOI 正常化指南](https://crecalculators.com/zh/guides/t12-operating-statement-noi-normalization/)。',
        },
        {
          title: '3. 首年核心指标联动：Cap Rate、Debt Yield、DSCR、CoC 与 BER',
          content:
            '假设优先级融资条件为 **75.0% LTV（贷款 $2,100,000）**、**6.50% 固定利率**、**25 年摊销**（月供 $14,179.35 = **年还贷总额 ADS $170,152**），首付 **$700,000** 外加过户费 **$56,000（2.0%）**，**初始总投入现金为 $756,000**：\n\n| 核心指标 | 计算公式 | 测算结果 | 承销解读 |\n| --- | --- | --- | --- |\n| **入场 Cap Rate（资本化率）** | $227,200 ÷ $2,800,000 | **8.11%** | 较 6.50% 贷款利率高出 +161 bps 正利差 |\n| **Debt Yield（债务收益率）** | $227,200 ÷ $2,100,000 | **10.82%** | 高于常规 CMBS/银行 9.0%–10.0% 底线 |\n| **DSCR（偿债覆盖率）** | $227,200 ÷ $170,152 | **1.34x** | 稳健超过 1.25x 常规审贷红线 |\n| **税前年现金流** | $227,200 − $170,152 | **$57,048/年** | 税前每月净现金流 $4,754 |\n| **Cash-on-Cash 现金回报率** | $57,048 ÷ $756,000 | **7.55%** | 融资结构稳健（7.55% CoC 对比 8.11% Cap Rate） |\n| **收支平衡比率（BER）** | ($92,000 + $170,152) ÷ $319,200 | **82.13%** | 低于 85% 银行警戒线，具备安全缓冲 |\n\n可以看到，全部指标都锚定在同一对基石上：已核实 NOI（$227,200）与年度还贷总额（$170,152）。您可以在 [CRE Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 中一键复现整张仪表盘，或在 [现金回报率 (Cash-on-Cash) 计算器](https://crecalculators.com/zh/calculators/cash-on-cash/) 中单独测试杠杆敏感性。',
        },
        {
          title: '4. 基准情景 vs 下行压力测试（NOI −10% + 利率 +100 bps）',
          content:
            '基准测算反映一切顺利时的表现，而压力测试决定交割利率跳升且出租率下滑时项目能否扛住。叠加施加 **NOI −10%（$204,480）** 与 **利率 +1.00%（7.50% → ADS $186,226）** 的双重冲击：\n\n- **压力 DSCR**：$204,480 ÷ $186,226 = **1.10x**（跌破 1.25x 贷款契约线，银行将削减放款额）\n- **压力税前现金流**：$204,480 − $186,226 = **$18,254/年**\n- **压力 Cash-on-Cash 现金回报率**：$18,254 ÷ $756,000 = **2.41%**\n- **压力盈亏平衡入住率（BEO）**：($97,920 + $186,226) ÷ $336,000 = **84.57%**（物理入住率不可跌破约 85%，否则需倒贴现金）\n\n由于压力情景下现金回报率仍为正值（+2.41%），即便利率升至 7.50%，物业本身仍可维持正向现金流——前提是贷方接受对应成数或买家按银行削减后的额度补足首付。',
        },
        {
          title: '5. 5 年持有期、退出 Cap Rate 走阔与 IRR 敏感性分析',
          content:
            '按基准情景持有 5 年，假设保守的 **年均 NOI 增长 2.0%**（第 5 年 NOI 约 **$245,930**，第 6 年远期 NOI 约 **$250,848**），5 年累计年度经营现金流平均约 $66,200/年，且还款 60 期后剩余贷款本金为 **$1,861,600**：\n\n- **基准退出（退出 Cap Rate 8.25%，走阔 +14 bps）**：毛售价 = $250,848 ÷ 0.0825 = $3,040,582；扣除 4% 交易卖出费用（$121,623）及 $1,861,600 贷款清偿后，**净卖出回款 = $1,057,359** → **5 年期 IRR 约 13.8%**。\n- **保守退出（退出 Cap Rate 8.75%，走阔 +64 bps）**：毛售价 = $2,866,834；净卖出回款 = **$890,561** → **5 年期 IRR 约 10.9%**。\n\n欢迎直接打开 [IRR 内部收益率计算器](https://crecalculators.com/zh/calculators/irr/) 录入您自己的 5 年现金流与退出报价；若计划实施大规模装修改造，可使用 [Yield on Cost 成本收益率计算器](https://crecalculators.com/zh/calculators/yield-on-cost/) 检验改造成本与稳定后 NOI 的利差。',
        },
      ],
      faqTitle: '常见问题 (FAQs)',
      faqs: [
        {
          question: 'Cap Rate、Debt Yield 与 DSCR 在同一笔交易中如何联动？',
          answer:
            '三者分子均为已核实年度 NOI（$227,200）：Cap Rate 除以收购价（8.11%），Debt Yield 除以贷款本金（10.82%），DSCR 除以年还贷额（1.34x）。',
        },
        {
          question: '这笔 $2.8M 案例中的正杠杆体现在哪里？',
          answer:
            '物业无杠杆 Cap Rate（8.11%）高于 6.50% 贷款利率及对应债务常数（8.10%），使借贷后首年现金回报率稳健维持在 7.55% 左右。',
        },
        {
          question: '为什么首年 Cash-on-Cash（7.55%）和 5 年期 IRR（约 13.8%）差距较大？',
          answer:
            'Cash-on-Cash 仅衡量首年税前现金流占初始权益比例，而 5 年期 IRR 同时计入了 5 年内偿还的本金积累（$238,400）与第 5 年净卖出回款。',
        },
        {
          question: '5 年期 IRR 对哪项假设最敏感？',
          answer:
            '第 5 年退出 Cap Rate 影响最大，因为卖出回款占总现金流入大头；退出 Cap Rate 每走阔 50 bps，5 年期 IRR 约下降 2.5 至 3.0 个百分点。',
        },
        {
          question: '文中的 $2,800,000 算例是否为真实挂牌房源？',
          answer:
            '不是。该 24 单元算例为全站统一的教学假设模型，便于读者在不同计算器与指南间交叉验证同一套数值逻辑。',
        },
      ],
      dataSourcesTitle: '参考来源与机构审贷标准',
      dataSources: [
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 租约核验、费用正常化与压力测试。',
        'Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10 年期美国国债基准利率参考。',
      ],
      relatedTitle: '相关承销与回报工具',
      relatedCalculators: [
        { title: 'Deal Analyzer 综合尽调工具', slug: 'deal-analyzer' },
        { title: '5 年期 IRR 内部收益率计算器', slug: 'irr' },
        { title: 'Yield on Cost 成本收益率计算器', slug: 'yield-on-cost' },
        { title: '现金回报率 (Cash-on-Cash) 计算器', slug: 'cash-on-cash' },
      ],
    },
    hubItems: [
      {
        slug: 'dscr-calculator-excel-template-and-lender-stress-test',
        title: 'DSCR Excel/CSV 模板与银行压力测试实战指南',
        description: '免费下载商业地产 DSCR CSV 模板，拆解 1.25x 审贷门槛、T-12 核减项与加息压力测试策略。',
        badge: '模板与压力测试',
        readTime: '9 分钟阅读',
      },
      {
        slug: 'multifamily-deal-teardown-2-8m-base-vs-stress',
        title: '$2.8M 多户公寓承销全拆解：基准与压力情景对比',
        description: '从 Rent Roll、T-12 NOI 到 Cap Rate、DSCR、Debt Yield 与 5 年期 IRR 的端到端案例推演。',
        badge: '案例全拆解',
        readTime: '10 分钟阅读',
      },
    ],
  },
  es: {
    dscrTemplateStressGuide: {
      metaTitle: 'Plantilla DSCR Excel/CSV y Estrés Bancario | CRE Tools',
      metaDescription:
        'Descargue gratis nuestra plantilla CSV/Excel de DSCR comercial y analice pruebas de estrés con cobertura mínima de 1.25x.',
      h1: 'Plantilla DSCR en Excel y CSV: Evaluación Bancaria y Pruebas de Estrés',
      subtitle:
        'Descargue un modelo CSV de DSCR listo para usar con escenarios base y de estrés, y comprenda cómo dimensionan los bancos el umbral 1.25x.',
      sections: EN_DSCR_SECTIONS,
      faqTitle: 'Preguntas Frecuentes (FAQs)',
      faqs: [
        {
          question: '¿Qué DSCR mínimo exigen habitualmente los bancos comerciales?',
          answer:
            'La mayoría de los bancos y programas multifamiliares como Freddie Mac Optigo exigen un DSCR amortizable mínimo de 1.25x, mientras que locales comerciales, oficinas o préstamos puente suelen pedir 1.25x–1.40x.',
        },
        {
          question: '¿Puedo abrir la plantilla CSV de DSCR en Excel y Google Sheets?',
          answer:
            'Sí. El archivo CSV se abre directamente en Microsoft Excel, Google Sheets y Apple Numbers sin macros ni registro por correo, e incluye el ejemplo base/estrés de 24 unidades y filas en blanco.',
        },
        {
          question: '¿Por qué el banco redujo el préstamo si mi DSCR actual era 1.30x?',
          answer:
            'Los bancos ajustan el T-12 del vendedor imputando un 4%–6% de comisión de gestión, revaluación del impuesto predial y reservas de capital, o aplican tasas estresadas (+75 a +100 pb) y pisos de Debt Yield.',
        },
        {
          question: '¿El período solo intereses (IO) aumenta el monto máximo del préstamo?',
          answer:
            'Generalmente no en préstamos permanentes: las políticas de crédito evalúan el DSCR usando la cuota totalmente amortizable a 25 o 30 años.',
        },
        {
          question: '¿Cómo corregir una operación que falla la prueba de estrés de 1.25x?',
          answer:
            'Puede reducir el monto solicitado aportando más enganche, negociar un precio de compra menor, ampliar la amortización de 25 a 30 años si el banco lo permite o validar ahorros operativos reales.',
        },
      ],
      dataSourcesTitle: 'Fuentes Primarias Verificadas y Referencias',
      dataSources: [
        'Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — DCR mínimo 1.25x y LTV 75%–80%.',
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — verificación de NOI, reservas y pruebas de estrés.',
      ],
      relatedTitle: 'Calculadoras de Crédito Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de DSCR', slug: 'dscr' },
        { title: 'Calculadora de Debt Yield', slug: 'debt-yield' },
        { title: 'Calculadora Hipotecaria Multifamiliar', slug: 'apartment-building-mortgage' },
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
      ],
    },
    multifamilyTeardownGuide: {
      metaTitle: 'Caso Multifamiliar $2.8M: Base vs Estrés CRE | CRE Tools',
      metaDescription:
        'Análisis completo de un edificio multifamiliar de 24 unidades ($2.8M) conectando Rent Roll, NOI T-12, Cap Rate, DSCR, Debt Yield y TIR.',
      h1: 'Desglose Multifamiliar de $2.8M: Escenario Base frente a Estrés',
      subtitle:
        'Recorra paso a paso una adquisición multifamiliar de 24 unidades desde el Rent Roll y el NOI T-12 hasta el dimensionamiento de deuda y la TIR a 5 años.',
      sections: ES_TEARDOWN_SECTIONS,
      faqTitle: 'Preguntas Frecuentes (FAQs)',
      faqs: [
        {
          question: '¿Cómo se conectan Cap Rate, Debt Yield y DSCR en esta operación?',
          answer:
            'Los tres comparten el NOI anual verificado ($227,200): Cap Rate divide entre el precio (8.11%), Debt Yield entre el préstamo (10.82%) y DSCR entre el servicio anual de deuda (1.34x).',
        },
        {
          question: '¿Dónde se refleja el apalancamiento positivo en este caso de $2.8M?',
          answer:
            'El Cap Rate del activo (8.11%) supera la tasa de interés del préstamo (6.50%) y la constante de deuda (8.10%), permitiendo sostener un retorno sobre efectivo del 7.55%.',
        },
        {
          question: '¿Por qué difieren el Cash-on-Cash del año 1 (7.55%) y la TIR a 5 años (~13.8%)?',
          answer:
            'El Cash-on-Cash mide solo el flujo neto del primer año frente al capital inicial, mientras que la TIR a 5 años incluye la amortización de principal ($238,400) y el producto neto de la venta final.',
        },
        {
          question: '¿Qué variable mueve más la TIR a 5 años en este desglose?',
          answer:
            'El Cap Rate de salida en el año 5 es el factor más sensible porque la venta concentra la mayor parte del retorno; subir 50 pb el Cap Rate de salida reduce la TIR entre 2.5 y 3.0 puntos.',
        },
        {
          question: '¿Las cifras de $2,800,000 corresponden a un inmueble real en venta?',
          answer:
            'No. Es un caso hipotético unificado que utilizamos en todo crecalculators.com para ilustrar la consistencia matemática entre calculadoras y guías.',
        },
      ],
      dataSourcesTitle: 'Fuentes Primarias Verificadas y Referencias',
      dataSources: [
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — verificación de rentas, gastos y pruebas de estrés.',
        'Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — referencia de tasas del Tesoro a 10 años.',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Integral', slug: 'deal-analyzer' },
        { title: 'Calculadora de TIR (IRR a 5 Años)', slug: 'irr' },
        { title: 'Calculadora de Yield on Cost', slug: 'yield-on-cost' },
        { title: 'Calculadora de Cash-on-Cash', slug: 'cash-on-cash' },
      ],
    },
    hubItems: [
      {
        slug: 'dscr-calculator-excel-template-and-lender-stress-test',
        title: 'Plantilla DSCR en Excel/CSV y Guía de Estrés Bancario',
        description:
          'Descargue gratis el modelo CSV de DSCR con escenarios base y de estrés, ajustes T-12 y soluciones bajo 1.25x.',
        badge: 'Plantilla y Estrés',
        readTime: '9 min',
      },
      {
        slug: 'multifamily-deal-teardown-2-8m-base-vs-stress',
        title: 'Desglose Multifamiliar de $2.8M: Escenario Base vs. Estrés',
        description:
          'Caso integral de 24 unidades conectando Rent Roll, NOI T-12, Cap Rate, DSCR, Debt Yield y TIR a 5 años.',
        badge: 'Caso Práctico',
        readTime: '10 min',
      },
    ],
  },
  pt: {
    dscrTemplateStressGuide: {
      metaTitle: 'Planilha DSCR Excel/CSV e Estresse Bancário | CRE Tools',
      metaDescription:
        'Baixe gratuitamente nossa planilha CSV/Excel de DSCR comercial e entenda testes de estresse com cobertura mínima de 1,25x.',
      h1: 'Planilha DSCR em Excel e CSV: Avaliação de Crédito e Teste de Estresse',
      subtitle:
        'Baixe um modelo CSV de DSCR pronto com cenários base e de estresse, e veja como os credores dimensionam o piso de cobertura de 1,25x.',
      sections: EN_DSCR_SECTIONS,
      faqTitle: 'Perguntas Frequentes (FAQs)',
      faqs: [
        {
          question: 'Qual DSCR mínimo os credores comerciais costumam exigir?',
          answer:
            'A maioria dos bancos e programas multifamiliares como o Freddie Mac Optigo exige DSCR amortizável mínimo de 1,25x, enquanto varejo, escritórios ou empréstimos-ponte costumam exigir 1,25x–1,40x.',
        },
        {
          question: 'Posso abrir o modelo CSV de DSCR no Excel e no Google Sheets?',
          answer:
            'Sim. O arquivo CSV abre diretamente no Microsoft Excel, Google Sheets e Apple Numbers sem macros ou cadastro, incluindo o exemplo de 24 unidades e linhas em branco.',
        },
        {
          question: 'Por que o banco reduziu o financiamento mesmo com DSCR atual de 1,30x?',
          answer:
            'Credores ajustam o T-12 do vendedor inserindo 4%–6% de taxa de administração, reavaliação de imposto predial e reservas de capital, ou testam o crédito sob juros estressados (+75 a +100 bps) e piso de Debt Yield.',
        },
        {
          question: 'O período de carência só de juros (IO) aumenta o valor liberado?',
          answer:
            'Em financiamentos permanentes, geralmente não: as diretrizes de crédito testam o DSCR com base na prestação totalmente amortizável em 25 ou 30 anos.',
        },
        {
          question: 'Como ajustar um negócio que reprova no teste de estresse de 1,25x?',
          answer:
            'Você pode reduzir o valor financiado aumentando a entrada, negociar um preço de compra menor, estender a amortização de 25 para 30 anos se permitido pelo credor ou comprovar reduções operacionais reais.',
        },
      ],
      dataSourcesTitle: 'Fontes Primárias Verificadas e Referências',
      dataSources: [
        'Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — DCR mínimo de 1,25x e LTV de 75%–80%.',
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — verificação de NOI, reservas e testes de estresse.',
      ],
      relatedTitle: 'Calculadoras de Crédito Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de DSCR', slug: 'dscr' },
        { title: 'Calculadora de Debt Yield', slug: 'debt-yield' },
        { title: 'Calculadora de Financiamento Multifamiliar', slug: 'apartment-building-mortgage' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    multifamilyTeardownGuide: {
      metaTitle: 'Estudo Multifamiliar $2.8M: Base vs Estresse | CRE Tools',
      metaDescription:
        'Análise completa de edifício multifamiliar de 24 unidades ($2,800,000) ligando Rent Roll, NOI T-12, Cap Rate, DSCR, Debt Yield e TIR.',
      h1: 'Estudo de Caso Multifamiliar de $2.8M: Cenário Base vs. Estresse',
      subtitle:
        'Acompanhe uma aquisição multifamiliar de 24 unidades do Rent Roll e normalização T-12 até o dimensionamento de dívida e sensibilidade da TIR em 5 anos.',
      sections: PT_TEARDOWN_SECTIONS,
      faqTitle: 'Perguntas Frequentes (FAQs)',
      faqs: [
        {
          question: 'Como Cap Rate, Debt Yield e DSCR se conectam nesta operação?',
          answer:
            'Os três usam o mesmo NOI anual verificado ($227,200): Cap Rate divide pelo preço (8,11%), Debt Yield pelo empréstimo (10,82%) e DSCR pelo serviço anual da dívida (1,34x).',
        },
        {
          question: 'Onde aparece a alavancagem positiva neste caso de $2.8M?',
          answer:
            'O Cap Rate do imóvel (8,11%) supera a taxa de juros do financiamento (6,50%) e a constante da dívida (8,10%), sustentando um retorno sobre caixa de 7,55% no primeiro ano.',
        },
        {
          question: 'Por que o Cash-on-Cash do ano 1 (7,55%) difere da TIR em 5 anos (~13,8%)?',
          answer:
            'O Cash-on-Cash mede apenas o fluxo líquido do primeiro ano sobre o capital inicial, enquanto a TIR em 5 anos incorpora a amortização de principal ($238,400) e o produto líquido da venda final.',
        },
        {
          question: 'Qual premissa mais altera a TIR em 5 anos neste estudo?',
          answer:
            'O Cap Rate de saída no ano 5 gera o maior impacto porque a venda concentra a maior parte do retorno; abrir o Cap Rate de saída em 50 bps reduz a TIR em cerca de 2,5 a 3,0 pontos percentuais.',
        },
        {
          question: 'Os números de $2,800,000 são de um imóvel real anunciado?',
          answer:
            'Não. Trata-se de um cenário hipotético unificado usado em todo o crecalculators.com para demonstrar consistência matemática entre calculadoras e guias.',
        },
      ],
      dataSourcesTitle: 'Fontes Primárias Verificadas e Referências',
      dataSources: [
        'OCC Comptroller’s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — verificação de aluguéis, despesas e testes de estresse.',
        'Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — referência das taxas do Tesouro dos EUA de 10 anos.',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
        { title: 'Calculadora de TIR (IRR em 5 Anos)', slug: 'irr' },
        { title: 'Calculadora de Yield on Cost', slug: 'yield-on-cost' },
        { title: 'Calculadora de Cash-on-Cash', slug: 'cash-on-cash' },
      ],
    },
    hubItems: [
      {
        slug: 'dscr-calculator-excel-template-and-lender-stress-test',
        title: 'Planilha DSCR em Excel/CSV e Guia de Estresse Bancário',
        description:
          'Baixe grátis o modelo CSV de DSCR com cenários base e de estresse, ajustes T-12 e soluções abaixo de 1,25x.',
        badge: 'Planilha e Estresse',
        readTime: '9 min',
      },
      {
        slug: 'multifamily-deal-teardown-2-8m-base-vs-stress',
        title: 'Estudo Multifamiliar de $2.8M: Cenário Base vs. Estresse',
        description:
          'Caso completo de 24 unidades ligando Rent Roll, NOI T-12, Cap Rate, DSCR, Debt Yield e TIR em 5 anos.',
        badge: 'Estudo de Caso',
        readTime: '10 min',
      },
    ],
  },
};
