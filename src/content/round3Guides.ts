import { ArticleGuideContent, GuideHubItem } from './types';

export interface Round3GuidesBundle {
  breakEvenVsOccupancyGuide: ArticleGuideContent;
  dscrThreePathsGuide: ArticleGuideContent;
  hubItems: GuideHubItem[];
}

export const round3GuidesByLocale: Record<'en' | 'zh' | 'es' | 'pt', Round3GuidesBundle> = {
  en: {
    breakEvenVsOccupancyGuide: {
      metaTitle: 'Break-Even Ratio vs. Break-Even Occupancy | CRE',
      metaDescription:
        'Why 82.13% Break-Even Ratio is not an occupancy rate, how EGI vs. GPI changes the denominator, and how to read BEO on a 24-unit deal.',
      h1: 'Break-Even Ratio vs. Break-Even Occupancy: Why 82.13% Is Not an Occupancy Rate',
      subtitle:
        'A side-by-side underwriting walkthrough of the two denominators (EGI vs. GPI) using our benchmark 24-unit multifamily acquisition.',
      sections: [
        {
          title: '1. The Core Distinction: EGI vs. GPI',
          content:
            'In commercial real estate underwriting, **Break-Even Ratio (BER)** and **Break-Even Occupancy (BEO)** use the exact same numerator—total annual operating expenses plus annual debt service—but divide by two different income lines. That single difference in the denominator explains why BER is **not an occupancy percentage**, and why treating `100% − BER` as a vacancy cushion causes costly underwriting errors.\n\n' +
            '- **Break-Even Ratio (BER):** `(Operating Expenses + Annual Debt Service) ÷ Effective Gross Income (EGI)`. BER measures what share of *actual collected revenue* is consumed by fixed operating costs and mandatory mortgage payments.\n' +
            '- **Break-Even Occupancy (BEO):** `(Operating Expenses + Annual Debt Service) ÷ Gross Potential Income (GPI)`. BEO measures the minimum physical or economic occupancy rate required for a property to generate enough cash to cover operating expenses and debt service with zero pre-tax cash flow left over.\n\n' +
            'Because EGI already reflects normalized vacancy and collection loss (`EGI = GPI − Vacancy + Other Income`), EGI is smaller than GPI whenever vacancy is above zero. Dividing the same dollar obligation by a smaller denominator makes BER numerically higher than BEO on virtually every stabilized asset.',
        },
        {
          title: '2. Worked 24-Unit Multifamily Teardown: 82.13% BER vs. 78.02% BEO',
          content:
            'To see both formulas in action, take our benchmark **$2,800,000** 24-unit multifamily acquisition (modeled across our [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) and [Break-Even Ratio Calculator](https://crecalculators.com/en/calculators/break-even-ratio/)). The property generates **$336,000** in Gross Potential Income (GPI) at $1,167/unit/month. After subtracting a standard **5.0% vacancy allowance** ($16,800), Effective Gross Income (EGI) equals **$319,200**.\n\n' +
            'Normalized annual operating expenses total **$92,000** ($3,833/unit/year), leaving **$227,200** of Net Operating Income (NOI). Senior financing at 75.0% LTV ($2,100,000 loan, 6.50% fixed interest, 25-year amortization) requires **$170,152** in annual debt service ($14,179.35/month).\n\n' +
            '| Metric | Numerator (OpEx + Debt Service) | Denominator | Formula Result | Underwriting Meaning |\n' +
            '|---|---|---|---|---|\n' +
            '| **Break-Even Ratio (BER)** | `$92,000 + $170,152 = $262,152` | `$319,200` (EGI) | **82.13%** | 82.13% of collected EGI goes to expenses and debt; 17.87% (`$57,048`) remains as pre-tax cash flow. |\n' +
            '| **Break-Even Occupancy (BEO)** | `$92,000 + $170,152 = $262,152` | `$336,000` (GPI) | **78.02%** | Property needs 78.02% of gross rent potential to break even (a 21.98% economic vacancy tolerance from 100% GPI). |\n\n' +
            'Look closely at that **4.11 percentage-point gap** (`82.13%` vs. `78.02%`). An analyst who misreads `82.13%` BER as "break-even occupancy" underestimates the property’s true occupancy cushion by more than 4 points—nearly one full apartment unit out of 24.',
        },
        {
          title: '3. Why You Cannot Subtract BER From 100% to Estimate Vacancy Cushion',
          content:
            'A common shortcut error is claiming that an `82.13%` BER means the building can survive `100% − 82.13% = 17.87%` vacancy. That interpretation conflates revenue margin with physical occupancy. Here is what `17.87%` actually represents: **$57,048 ÷ $319,200 = 17.87%**, which is the share of *current EGI* remaining as before-tax cash flow after paying OpEx and debt.\n\n' +
            'If physical occupancy drops by **17.87 percentage points** from the current 95.0% occupied baseline (down to **77.13% occupancy**), collected rent falls to `$336,000 × 77.13% = $259,157`. Assuming fixed operating expenses remain `$92,000` and debt service stays `$170,152`, total cash obligations of `$262,152` exceed collected revenue by **$2,995** (`DSCR = 0.98x`). In other words, the building actually hits zero cash flow at **78.02% occupancy** (BEO), which is a **16.98 percentage-point** drop from the 95.0% starting occupancy—not 17.87%.\n\n' +
            'Conversely, when a property carries **zero vacancy** (100% economic occupancy and no other income), `EGI = GPI`, so BER and BEO converge to the exact same number. Whenever vacancy, concessions, bad debt, or ancillary income (laundry, parking, pet fees) are present, EGI and GPI diverge—and BER and BEO must be tracked separately.',
        },
        {
          title: '4. How Other Income and Variable Expenses Shift BER vs. BEO',
          content:
            'Two real-world line items widen or narrow the spread between BER and BEO:\n\n' +
            '- **Ancillary (Other) Income:** Suppose the 24-unit building also collects `$12,000/year` from covered parking and laundry. EGI rises from `$319,200` to `$331,200`, compressing BER from `82.13%` down to **79.15%** (`$262,152 ÷ $331,200`). Meanwhile, if BEO is computed strictly against Gross Potential Rent (`$336,000`), BEO stays at `78.02%`; if computed against Total Gross Potential Revenue (`$348,000`), BEO drops to `75.33%`. Always verify whether a lender’s underwriting template places ancillary income inside the BEO denominator.\n' +
            '- **Variable Operating Expenses:** Our simplified formula holds `$92,000` of operating expenses constant as occupancy falls. In practice, management fees (typically 4%–6% of EGI), utility reimbursements, and turn costs vary slightly with occupancy. Lower variable expenses during higher vacancy mean true cash-flow break-even occupancy can sit 1%–2% lower than static BEO, though deferred maintenance and unit turn expenses during a downturn often offset that savings.',
        },
        {
          title: '5. How Lenders Use Both Ratios in Loan Sizing',
          content:
            'Commercial lenders—including regional banks, credit unions, and agency lenders such as Freddie Mac Optigo—use BER and BEO as secondary credit screens alongside **DSCR** (`NOI ÷ ADS`) and **Debt Yield** (`NOI ÷ Loan`).\n\n' +
            'Most conventional multifamily lenders look for a **Break-Even Ratio ≤ 85.0%** on stabilized acquisitions. Why 85%? Because once OpEx and debt service consume more than 85% of EGI, a routine 5%–8% dip in collections or an unexpected insurance and property-tax reassessment pushes pre-tax cash flow toward zero. Notice how our 24-unit benchmark at **82.13% BER** clears the illustrative 85% screen, yet leaves only `$57,048` of annual cash cushion.\n\n' +
            'In volatile submarkets with high concessions or single-tenant commercial properties where tenant rollover is binary, lenders focus heavily on **BEO** rather than BER alone. A single-tenant retail asset has either 100% or 0% occupancy, whereas a 24-unit apartment building can absorb 3 to 5 vacant units before hitting its **78.02% BEO** floor (roughly 18.7 occupied units out of 24).',
        },
        {
          title: '6. Practical Stress-Test Checklist Before Making an Offer',
          content:
            'Before locking acquisition pricing, run three quick checks in our [Break-Even Ratio Calculator](https://crecalculators.com/en/calculators/break-even-ratio/) and [DSCR Calculator](https://crecalculators.com/en/calculators/dscr/):\n\n' +
            '1. **Verify OpEx Normalization:** Strip one-time seller expenses and re-underwrite property taxes at the post-sale assessed value (see our [T-12 NOI Normalization Guide](https://crecalculators.com/en/guides/t12-operating-statement-noi-normalization/)). Understated taxes artificially depress both BER and BEO.\n' +
            '2. **Check Unit Count at BEO:** Convert BEO percentage into physical units (`24 units × 78.02% = 18.7 units`, so 19 occupied units keeps the deal cash-flow positive).\n' +
            '3. **Test +100 bps Debt Rate Shock:** At 7.50% interest, ADS rises from `$170,152` to `$186,226`, pushing BER from `82.13%` to **87.16%** (`$278,226 ÷ $319,200`) and BEO to **82.81%**. Knowing that rate move before bidding protects your equity.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Why is Break-Even Ratio (BER) higher than Break-Even Occupancy (BEO)?',
          answer:
            'Both metrics share the same numerator (Operating Expenses + Annual Debt Service), but BER divides by Effective Gross Income (EGI, after vacancy) while BEO divides by Gross Potential Income (GPI, before vacancy). Whenever vacancy is above 0%, EGI is smaller than GPI, making BER higher than BEO.',
        },
        {
          question: 'Is an 82.13% Break-Even Ratio considered safe for multifamily?',
          answer:
            'Many conventional lenders treat ≤ 85% BER as a standard stabilized screen. An 82.13% BER leaves 17.87% of EGI ($57,048 on a $319,200 EGI building) as pre-tax cash flow, though buyers should still check BEO (78.02%) and run a rate/vacancy stress test.',
        },
        {
          question: 'Why is subtracting BER from 100% not an occupancy cushion like BEO?',
          answer:
            'No. 100% minus BER measures the percentage of current EGI remaining as pre-tax cash flow, not an occupancy percentage. To measure how far occupancy can fall from 100% GPI before cash flow turns negative, use Break-Even Occupancy (BEO = (OpEx + Debt Service) ÷ GPI).',
        },
      ],
      dataSourcesTitle: 'Data Sources & Methodology References',
      dataSources: [
        'CRE Calculators Benchmark 24-Unit Multifamily Model ($2,800,000 Purchase Price, $336,000 GPI, $319,200 EGI, $92,000 OpEx, $227,200 NOI)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Underwriting Conventions (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Related Calculators & Guides',
      relatedCalculators: [
        { title: 'Break-Even Ratio Calculator', slug: 'break-even-ratio' },
        { title: 'Full CRE Deal Analyzer', slug: 'deal-analyzer' },
        { title: 'DSCR Calculator & Loan Sizing', slug: 'dscr' },
      ],
    },
    dscrThreePathsGuide: {
      metaTitle: 'DSCR Stress Test: 3 Paths to 1.15x | CRE Calculators',
      metaDescription:
        'Starting from $227,200 NOI and 1.34x DSCR ($169,552 ADS), see the exact NOI drop (-14.2%), rate shock (+16.5% ADS), or dual shock that hits 1.15x.',
      h1: 'DSCR Stress Testing: Three Paths From 1.34x Down to 1.15x',
      subtitle:
        'Quantifying exact NOI compression, interest-rate shock, and combined downside scenarios on a $227,200 NOI multifamily loan.',
      sections: [
        {
          title: '1. Why Lenders Stress-Test Toward 1.15x DSCR',
          content:
            'A base-case **1.34x Debt Service Coverage Ratio (DSCR)** looks comfortable on Day 1: the property generates 34% more Net Operating Income than required to pay annual principal and interest. Yet commercial real estate loans rarely default in a base case—they run into trouble when rent growth stalls, insurance or property taxes jump, or floating-rate debt resets higher.\n\n' +
            'Across regional banks and agency lenders, **1.15x DSCR** is a critical watch-list or cash-sweep threshold (while **1.20x–1.25x** is a typical origination minimum). Rather than guessing whether a deal feels "safe," disciplined underwriters reverse-solve the exact dollar and percentage shocks that push a 1.34x deal down to 1.15x.\n\n' +
            'Using our baseline multifamily profile—**$227,200** annual NOI and **$169,552** Annual Debt Service (ADS)—the starting DSCR is `$227,200 ÷ $169,552 = 1.34x` (`$57,648` annual cash cushion before taxes). Below are the three mathematical paths from **1.34x** to **1.15x**.',
        },
        {
          title: '2. Path 1 — Pure NOI Compression (−$32,215 / −14.2%)',
          content:
            'Holding Annual Debt Service fixed at **$169,552** (for example, on a 5-year or 7-year fixed-rate loan), what is the exact NOI where DSCR reaches **1.15x**?\n\n' +
            '`Required NOI at 1.15x = 1.15 × $169,552 = $194,985`\n\n' +
            'Subtracting `$194,985` from our starting **$227,200** NOI reveals an allowable NOI decline of **$32,215**, or **−14.2%** (`−$32,215 ÷ $227,200 = −14.18%`). At `$194,985` NOI, annual pre-tax cash flow drops from `$57,648` to **$25,433**—more than half of the equity cash flow vanishes before DSCR even breaches 1.15x.\n\n' +
            'In operating terms on a `$336,000` GPI building, a `$32,215` NOI drop can happen from a **9.6 percentage-point** rise in vacancy/concessions alone, or from a smaller **5% vacancy increase** (`−$16,800`) paired with a **$15,415** jump in property taxes, insurance, and repairs.\n\n' +
            'Notice how amortization structure changes that margin. If the same `$2,092,500` loan had been structured on a 30-year schedule rather than 25 years, annual debt service would be lower, widening the NOI cushion slightly; conversely, an interest-only (IO) period masks principal pressure during Years 1–2 and causes a sharper DSCR cliff when amortization begins.',
        },
        {
          title: '3. Path 2 — Pure Debt-Service Shock (+$28,013 / +16.5% ADS)',
          content:
            'Now hold NOI steady at **$227,200** and test financing risk—such as a floating-rate bridge loan without an interest rate cap, or a 5-year fixed loan maturing into a higher-rate refinance environment. What Annual Debt Service compresses `$227,200` NOI to **1.15x DSCR**?\n\n' +
            '`Threshold ADS at 1.15x = $227,200 ÷ 1.15 = $197,565`\n\n' +
            'That represents an increase of **+$28,013/year** (`$197,565 − $169,552`), or **+16.5%** higher debt service (`+$28,013 ÷ $169,552 = +16.52%`). On a 25-year amortizing `$2,092,500` loan originally priced at 6.50%, a **+16.5%** jump in annual debt service corresponds to roughly **+175 to +185 basis points** higher interest rate (moving from ~6.50% to ~8.30%).\n\n' +
            'At `$197,565` ADS, annual pre-tax cash flow falls to **$29,635** (`$227,200 − $197,565`), leaving little margin for unexpected capital repairs. At refinance maturity, lenders also cross-check **Debt Yield** (`$227,200 ÷ $2,092,500 = 10.86%` before principal paydown), so a borrower facing an 8.30% refinance rate may still need to pay down principal if the new lender sizes strictly to a 1.25x DSCR (`$181,760` max ADS) rather than 1.15x.',
        },
        {
          title: '4. Path 3 — Combined Dual Shock (Moderate NOI Dip + Rate Hike)',
          content:
            'Real-world downturns rarely isolate a single variable. Rising interest rates often coincide with slower rent growth, higher concessions, and rising insurance premiums. Suppose NOI declines by half of Path 1’s shock (**−7.1%**, or `−$16,108` down to **$211,092**) while Annual Debt Service rises by half of Path 2’s shock (**+8.3%**, or `+$14,007` up to **$183,559**).\n\n' +
            '`Dual-Shock DSCR = $211,092 ÷ $183,559 = 1.1500x → 1.15x`\n\n' +
            'Notice how quickly the two moderate shocks compound: neither a 7.1% NOI dip nor an 8.3% debt-service increase looks dramatic in isolation, yet together they push a 1.34x deal right onto the **1.15x** threshold and cut pre-tax cash flow to **$27,533**. In practice, a +90 bps interest-rate move combined with one extra vacant unit and a 12% insurance renewal increase is enough to reproduce this exact 1.15x outcome.',
        },
        {
          title: '5. Side-by-Side Comparison of All Three Paths',
          content:
            'The table below summarizes all three stress paths from the **$227,200 NOI / $169,552 ADS (1.34x)** baseline:\n\n' +
            '| Scenario | Annual NOI | Annual Debt Service (ADS) | Resulting DSCR | Pre-Tax Cash Flow | Primary Risk Driver |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Base Case** | `$227,200` | `$169,552` | **1.34x** | `$57,648` | Starting underwritten baseline |\n' +
            '| **Path 1: NOI Compression** | `$194,985` (`−14.2%`) | `$169,552` (`0.0%`) | **1.15x** | `$25,433` | Vacancy, concessions, or tax/insurance spike |\n' +
            '| **Path 2: Debt-Service Shock** | `$227,200` (`0.0%`) | `$197,565` (`+16.5%`) | **1.15x** | `$29,635` | Unhedged floating rate or high-rate refinance |\n' +
            '| **Path 3: Combined Dual Shock** | `$211,092` (`−7.1%`) | `$183,559` (`+8.3%`) | **1.15x** | `$27,533` | Simultaneous softening rents + +90 bps rate |\n\n' +
            'You can test your own property’s exact NOI, loan amount, interest rate, and amortization in our [DSCR Calculator](https://crecalculators.com/en/calculators/dscr/) or model multi-variable shocks inside the [CRE Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/).',
        },
        {
          title: '6. How to Build Margin Against Each Path Before Closing',
          content:
            'Once you know which path breaks your deal first, you can mitigate the specific risk before closing:\n\n' +
            '- **Defending Path 1 (NOI):** Verify T-12 bank deposits, re-underwrite post-closing property taxes, and fund an operating reserve equal to 3–6 months of debt service (`$42,000–$85,000` on this loan). If DSCR ever triggers a 1.15x cash-sweep covenant, excess cash flow is trapped in a lender-controlled reserve account until trailing 12-month DSCR recovers above 1.20x–1.25x for two consecutive quarters.\n' +
            '- **Defending Path 2 (Rates):** Favor 7-to-10-year fixed-rate debt over unhedged floating bridge debt, or budget the upfront cost of an interest-rate cap so ADS cannot jump +16.5% overnight.\n' +
            '- **Defending Path 3 (Dual Shock):** If your base DSCR is 1.34x but your submarket faces new apartment supply, consider trimming leverage from 75% LTV to 70% LTV so your starting DSCR rises above 1.43x and leaves room for both soft rents and higher refinance rates.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'How much can NOI fall before a 1.34x DSCR deal hits 1.15x?',
          answer:
            'Starting from $227,200 NOI and $169,552 annual debt service (1.34x DSCR), NOI can fall by $32,215 (-14.2%) to $194,985 before DSCR compresses to 1.15x.',
        },
        {
          question: 'How much can debt service rise before a 1.34x DSCR deal hits 1.15x?',
          answer:
            'With NOI fixed at $227,200, annual debt service can increase by $28,013 (+16.5%) from $169,552 to $197,565 before DSCR drops to 1.15x.',
        },
        {
          question: 'Why do lenders care about 1.15x DSCR if 1.00x is break-even?',
          answer:
            'At 1.00x DSCR, zero cash flow remains for capital expenditures, leasing commissions, or sudden tax hikes. Lenders set 1.15x as a watch-list or cash-sweep trigger to intervene before the borrower misses a payment.',
        },
      ],
      dataSourcesTitle: 'Data Sources & Methodology References',
      dataSources: [
        'Federal Reserve Statistical Release H.15 — Selected Interest Rates (https://www.federalreserve.gov/releases/h15/)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Underwriting Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Related Calculators & Guides',
      relatedCalculators: [
        { title: 'DSCR Calculator & Loan Sizing', slug: 'dscr' },
        { title: 'Break-Even Ratio Calculator', slug: 'break-even-ratio' },
        { title: 'Full CRE Deal Analyzer', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'break-even-ratio-vs-occupancy',
        title: 'Break-Even Ratio vs. Break-Even Occupancy: Why 82.13% Is Not an Occupancy Rate',
        description: 'Side-by-side EGI vs. GPI denominator walkthrough using our 24-unit multifamily benchmark (82.13% BER vs. 78.02% BEO).',
        badge: 'Risk & Cushion',
        readTime: '7 min read',
      },
      {
        slug: 'dscr-stress-three-paths-to-1-15x',
        title: 'DSCR Stress Testing: Three Paths From 1.34x Down to 1.15x',
        description: 'Exact NOI drop (-14.2%), debt-service shock (+16.5%), and combined downside scenarios on a $227,200 NOI loan.',
        badge: 'Debt Sizing',
        readTime: '7 min read',
      },
    ],
  },
  zh: {
    breakEvenVsOccupancyGuide: {
      metaTitle: '收支平衡比 BER 与盈亏入住率 BEO 辨析 | CRE Calculators',
      metaDescription:
        '为什么 82.13% 的收支平衡比（BER）不是入住率？结合 24 户多户住宅拆解 EGI 与 GPI 两个分母的差异与实操含义。',
      h1: '收支平衡比（BER）与盈亏入住率（BEO）：为何 82.13% 并非入住率',
      subtitle:
        '以基准 24 户多户住宅收购案为例，逐项拆解 EGI 与 GPI 两个分母差异及银行风控含义。',
      sections: [
        {
          title: '1. 核心区别：分母是 EGI 还是 GPI',
          content:
            '在商业地产承销中，**收支平衡比（Break-Even Ratio，简称 BER）**与**盈亏平衡入住率（Break-Even Occupancy，简称 BEO）**使用完全相同的分子（年度运营支出 + 年度还本付息额），但除以两个完全不同的收入分母。正是这个分母差异，决定了 BER **并不是入住率百分比**，也绝不能简单用 `100% − BER` 来估算空置缓冲空间。\n\n' +
            '- **收支平衡比（BER）：** `(运营支出 + 年度还贷额) ÷ 有效毛收入 (EGI)`。它衡量的是*实际收到的有效收入*中，有多大比例被固定运营成本和刚性银行月供消耗掉。\n' +
            '- **盈亏入住率（BEO）：** `(运营支出 + 年度还贷额) ÷ 潜在毛租金收入 (GPI)`。它衡量的是物业至少需要维持多高的物理或经济入住率，才能刚好覆盖运营支出与还贷，此时税前净现金流为零。\n\n' +
            '由于有效毛收入 EGI 已经扣除了正常空置与坏账损失（`EGI = GPI − 空置损失 + 其他收入`），只要存在空置率，EGI 就必然小于 GPI。用相同的固定支出除以更小的分母，BER 在绝大多数稳健运营资产中都会高于 BEO。',
        },
        {
          title: '2. 24 户多户住宅拆解：82.13% BER 对比 78.02% BEO',
          content:
            '以本站 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 与 [收支平衡比计算器](https://crecalculators.com/zh/calculators/break-even-ratio/) 中的 **$2,800,000** 24 户多户住宅基准案例为例：物业潜在毛租金（GPI）为 **$336,000**（月均 $1,167/户）。扣除 **5.0% 标准空置率**（$16,800）后，有效毛收入（EGI）为 **$319,200**。\n\n' +
            '正常化年度运营支出为 **$92,000**（$3,833/户/年），得出净运营收入（NOI）为 **$227,200**。按 75.0% LTV 申请优先贷款（贷款额 $2,100,000、固定利率 6.50%、25 年摊销），年度还本付息额（ADS）为 **$170,152**（月供 $14,179.35）。\n\n' +
            '| 指标 | 分子（运营支出 + 还贷额） | 分母 | 计算结果 | 承销含义 |\n' +
            '|---|---|---|---|---|\n' +
            '| **收支平衡比 (BER)** | `$92,000 + $170,152 = $262,152` | `$319,200` (EGI) | **82.13%** | 已收 EGI 的 82.13% 用于支出与还贷；剩余 17.87%（`$57,048`）为税前现金流。 |\n' +
            '| **盈亏入住率 (BEO)** | `$92,000 + $170,152 = $262,152` | `$336,000` (GPI) | **78.02%** | 物业需维持 78.02% 入住率即可保本（距 100% 满租有 21.98% 容错空间）。 |\n\n' +
            '请注意二者之间 **4.11 个百分点的差距**（`82.13%` 对比 `78.02%`）。如果分析人员误把 `82.13%` 的 BER 当作盈亏入住率（BEO），并非真实入住率安全垫，就会低估超过 4 个百分点的出租率余量——在 24 户公寓中相当于误判整整 1 套房源的缓冲空间。',
        },
        {
          title: '3. 为什么不能用 100% 扣除收支平衡比来估算空置安全垫',
          content:
            '新手常见的误区是认为 `82.13%` 的 BER 意味着物业能承受 `100% − 82.13% = 17.87%` 的空置率（BEO 才是衡量入住率安全垫的指标）。这种算法混淆了“收入利润率”与“物理入住率”。`17.87%` 真正代表的是 **$57,048 ÷ $319,200 = 17.87%**，即当前 EGI 中扣除运营支出与还贷后留存的税前现金流比例。\n\n' +
            '假设实际入住率从当前 95.0% 下滑 **17.87 个百分点**（跌至 **77.13% 入住率**），实收租金将降至 `$336,000 × 77.13% = $259,157`。若固定运营支出仍为 `$92,000` 且还贷额为 `$170,152`，总刚性支出 `$262,152` 将超出实收租金 **$2,995**（`DSCR = 0.98x`）。事实上，该物业在 **78.02% 入住率**（BEO）时就已触及零现金流红线，即只能承受从 95.0% 跌落 **16.98 个百分点**，而不是 17.87 个百分点。\n\n' +
            '只有在零空置且无其他杂项收入（100% 满租）的极端假设下，`EGI = GPI`，BER 才会与 BEO 完全相等。',
        },
        {
          title: '4. 其他收入与变动费用如何拉大或缩小两者差距',
          content:
            '实际运营中有两项科目会影响 BER 与 BEO 的差值：\n\n' +
            '- **其他杂项收入（停车费、洗衣房等）：** 若该 24 户公寓每年额外收取 `$12,000` 停车与洗衣收入，EGI 将升至 `$331,200`，BER 随之下探至 **79.15%**（`$262,152 ÷ $331,200`）。此时 BEO 若仅按潜在毛租金计算仍为 `78.02%`，若按总潜在毛收入计算则降至 `75.33%`。\n' +
            '- **变动运营费用：** 上述简化公式假设空置上升时 `$92,000` 运营支出保持不变。现实中物业管理费（通常按 EGI 的 4%–6% 计提）会随实收租金小幅下降，但空置期增加的翻新招租费用往往会抵消这部分节省。',
        },
        {
          title: '5. 放贷机构如何在授信审批中同时考察两项指标',
          content:
            '美国商业银行、信用社以及 Freddie Mac Optigo 等机构放贷方，通常在 **DSCR** 与 **Debt Yield** 之外，将 BER 与 BEO 作为辅助风控门槛。多数传统多户住宅银行要求稳定期资产的 **BER ≤ 85.0%**。当 BER 超过 85% 时，哪怕 5%–8% 的租金波动或保险、房产税跳涨都可能迅速吞噬全部现金流。本案 **82.13% BER** 虽通过 85% 门槛，但税前现金流缓冲仅 `$57,048`。\n\n' +
            '对于租户集中的单租户商业物业，银行更看重 **BEO**；而对于 24 户公寓而言，`78.02%` 的 BEO 意味着即便空出 5 套房源（保留 19 套在租），物业依然能够按期足额偿还贷款。',
        },
        {
          title: '6. 出价签约前的三步快速自检',
          content:
            '在锁定收购报价前，建议结合 [收支平衡比计算器](https://crecalculators.com/zh/calculators/break-even-ratio/) 与 [DSCR 计算器](https://crecalculators.com/zh/calculators/dscr/) 完成三项核验：\n\n' +
            '1. **核验正常化运营支出：** 剔除卖方一次性费用并按交易后重估税率计提房产税（参见 [T-12 NOI 正常化指南](https://crecalculators.com/zh/guides/t12-operating-statement-noi-normalization/)）。\n' +
            '2. **换算保本在租套数：** 将 BEO 乘以总户数（`24 × 78.02% = 18.7 户`，即至少保持 19 户在租）。\n' +
            '3. **测试 +100 bps 利率冲击：** 若贷款利率升至 7.50%，年度还贷额升至 `$186,226`，BER 将攀升至 **87.16%**，BEO 升至 **82.81%**。提前看清这层边界有助于守住出价纪律。',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          question: '为什么收支平衡比（BER）通常会高于盈亏入住率（BEO）？',
          answer:
            '两者分子均为（运营支出 + 年度还贷额），但 BER 以扣除空置后的有效毛收入（EGI）为分母，BEO 以满租潜在毛租金（GPI）为分母。只要存在空置率，EGI 小于 GPI，BER 就会高于 BEO。',
        },
        {
          question: '82.13% 的收支平衡比在多户住宅中算安全吗？',
          answer:
            '许多传统商业银行将 BER ≤ 85% 视为稳健资产的参考线。82.13% 表示 EGI 中仍有 17.87%（约 $57,048）留作税前现金流，但仍需结合 78.02% 的 BEO 与加息压力测试综合判断。',
        },
        {
          question: '为什么不能用 100% 扣除收支平衡比（BER）来表示盈亏入住率（BEO）？',
          answer:
            '不能用 100% 扣除该负担比率来代表入住率安全垫。它反映的是当前 EGI 中税前现金流的占比，并非物理入住率缓冲。要衡量从满租状态最多可下跌多少入住率，必须使用盈亏入住率（BEO = (运营支出 + 还贷额) ÷ GPI）。',
        },
      ],
      dataSourcesTitle: '数据来源与方法论依据',
      dataSources: [
        'CRE Calculators 24 户多户住宅基准模型（收购价 $2,800,000、GPI $336,000、EGI $319,200、OpEx $92,000、NOI $227,200）',
        'Freddie Mac Optigo 多户住宅固定利率承销规范 (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        '美国货币监理署 (OCC) 商业地产贷款手册 (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: '相关计算器与指南',
      relatedCalculators: [
        { title: '收支平衡比 (BER) 计算器', slug: 'break-even-ratio' },
        { title: '综合交易分析器 Deal Analyzer', slug: 'deal-analyzer' },
        { title: 'DSCR 计算器与贷款定额', slug: 'dscr' },
      ],
    },
    dscrThreePathsGuide: {
      metaTitle: 'DSCR 压力测试：跌至 1.15x 的三条路径 | CRE Calculators',
      metaDescription:
        '基于 $227,200 NOI 与 1.34x DSCR（年偿债 $169,552），精确推导 NOI 下滑 -14.2%、偿债额上升 +16.5% 与复合冲击如何触及 1.15x。',
      h1: 'DSCR 压力测试：从 1.34x 压缩至 1.15x 的三条数学路径',
      subtitle:
        '以 $227,200 NOI 与 $169,552 年偿债额为起点，定量反推净收入下跌、利率冲击与双重下行何时触碰 1.15x 银行警戒线。',
      sections: [
        {
          title: '1. 为什么银行紧盯 1.15x DSCR 警戒线',
          content:
            '基准情景下 **1.34x 的偿债备付率（DSCR）**看似宽裕：物业每年产生的净运营收入（NOI）比应还本付息额高出 34%。然而商业地产贷款极少在基准情景中违约，真正的风险源于租金停滞、保险与房产税跳涨，或浮动利率重置上行。\n\n' +
            '在多数区域性银行与机构放贷条款中，**1.20x–1.25x** 是常规放款门槛，而 **1.15x DSCR** 则是触发银行重点监控（Watch-list）或现金流留存（Cash Sweep）的关键警戒线。\n\n' +
            '以我们的基准多户住宅模型为例——年化 **NOI 为 $227,200**，年度还本付息额（**ADS**）为 **$169,552**——初始 DSCR 为 `$227,200 ÷ $169,552 = 1.34x`（税前现金流缓冲 **$57,648**）。下面逐一推导从 **1.34x** 压缩至 **1.15x** 的三条精确路径。',
        },
        {
          title: '2. 路径一：纯 NOI 下滑（−$32,215 / −14.2%）',
          content:
            '假设年度还本付息额锁定在 **$169,552** 不变（例如 5 年或 7 年期固定利率贷款），NOI 跌至多少会触及 **1.15x DSCR**？\n\n' +
            '`1.15x 对应临界 NOI = 1.15 × $169,552 = $194,985`\n\n' +
            '与初始 **$227,200** NOI 相比，允许的最大 NOI 跌幅为 **$32,215**，即 **−14.2%**（`−$32,215 ÷ $227,200 = −14.18%`）。当 NOI 跌至 `$194,985` 时，年度税前现金流从 `$57,648` 骤降至 **$25,433**——在 DSCR 尚未跌破 1.15x 之前，超过一半的股权现金流已经蒸发。\n\n' +
            '对应到 `$336,000` 潜在毛租金的物业上，`$32,215` 的 NOI 缺口可能源于空置率与免租优惠单独上升 **9.6 个百分点**，或空置率上升 **5%**（减少 `$16,800`）叠加房产税与保险上涨 **$15,415**。',
        },
        {
          title: '3. 路径二：纯偿债额冲击（+$28,013 / +16.5% ADS）',
          content:
            '现在假设 NOI 保持 **$227,200** 不变，单独测试融资端风险——例如无利率上限保护的浮动利率过桥贷款，或固定利率到期后在高息环境下再融资。年度还本付息额升至多少会将 DSCR 压至 **1.15x**？\n\n' +
            '`1.15x 对应临界 ADS = $227,200 ÷ 1.15 = $197,565`\n\n' +
            '这意味着年度偿债额增加了 **+$28,013**（`$197,565 − $169,552`），增幅为 **+16.5%**（`+$28,013 ÷ $169,552 = +16.52%`）。按 25 年摊销、初始利率 6.50% 的约 `$2,092,500` 贷款测算，偿债额上升 16.5% 大致对应融资利率跳升 **+175 至 +185 个基点**（约从 6.50% 升至 8.30%）。此时税前现金流缩水至 **$29,635**。',
        },
        {
          title: '4. 路径三：双重复合冲击（温和 NOI 下滑 + 利率上行）',
          content:
            '现实周期下行往往同时打击收入与融资成本。假设 NOI 出现路径一半幅度的下跌（**−7.1%**，即减少 `$16,108` 至 **$211,092**），同时年度偿债额出现路径二半幅度的上涨（**+8.3%**，即增加 `$14,007` 至 **$183,559**）：\n\n' +
            '`复合冲击 DSCR = $211,092 ÷ $183,559 = 1.1500x → 1.15x`\n\n' +
            '可见中等幅度的双重冲击叠加后极具杀伤力：单独看 7.1% 的 NOI 回调或 8.3% 的月供上升都不算极端，但两者同时发生便会把 1.34x 的交易直接推至 **1.15x** 警戒线，税前现金流降至 **$27,533**。',
        },
        {
          title: '5. 三条路径横向对比表',
          content:
            '下表汇总了从 **$227,200 NOI / $169,552 ADS（1.34x）**出发的三条压力路径：\n\n' +
            '| 情景 | 年化 NOI | 年度还本付息额 (ADS) | 压力后 DSCR | 税前现金流 | 核心风险驱动因素 |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **基准情景** | `$227,200` | `$169,552` | **1.34x** | `$57,648` | 初始承销基准 |\n' +
            '| **路径一：NOI 下滑** | `$194,985` (`−14.2%`) | `$169,552` (`0.0%`) | **1.15x** | `$25,433` | 空置扩大、免租或税费保险暴涨 |\n' +
            '| **路径二：利率冲击** | `$227,200` (`0.0%`) | `$197,565` (`+16.5%`) | **1.15x** | `$29,635` | 浮动利率失控或高息再融资 |\n' +
            '| **路径三：双重冲击** | `$211,092` (`−7.1%`) | `$183,559` (`+8.3%`) | **1.15x** | `$27,533` | 租金走软叠加约 +90 bps 利率上行 |\n\n' +
            '您可前往 [DSCR 计算器](https://crecalculators.com/zh/calculators/dscr/) 或 [Deal Analyzer 综合分析器](https://crecalculators.com/zh/tools/deal-analyzer/) 代入自有项目参数进行实时敏感性测算。',
        },
        {
          title: '6. 交割前针对三条路径的防线设计',
          content:
            '明确哪条路径最脆弱后，可在签约前采取针对性风控措施：\n\n' +
            '- **防范路径一（NOI）：** 核对 T-12 银行流水，按成交价重估房产税，并预留相当于 3–6 个月还贷额的运营准备金（约 `$42,000–$85,000`）。\n' +
            '- **防范路径二（利率）：** 优先锁定 7–10 年固定利率，若使用浮动过桥贷，务必将利率上限期权（Rate Cap）计入期初总成本。\n' +
            '- **防范路径三（双重冲击）：** 若区域新增供应较大，可主动将杠杆从 75% LTV 降至 70% LTV，把初始 DSCR 垫高至 1.43x 以上。',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          question: '初始 1.34x DSCR 的物业，NOI 最多下跌多少会触及 1.15x？',
          answer:
            '以 $227,200 NOI 与 $169,552 年偿债额（1.34x）为基准，当 NOI 下跌 $32,215（-14.2%）至 $194,985 时，DSCR 会压缩至 1.15x。',
        },
        {
          question: '如果 NOI 不变，年度还贷额上升多少会把 1.34x 压到 1.15x？',
          answer:
            '在 NOI 维持 $227,200 不变的前提下，年度还本付息额上升 $28,013（+16.5%）至 $197,565 时，DSCR 将降至 1.15x。',
        },
        {
          question: '既然 1.00x 才刚好还不起贷款，为什么银行在 1.15x 就设警戒线？',
          answer:
            '1.00x DSCR 时没有任何余量支付资本性维修（CapEx）、招租佣金或税费波动。银行通常把 1.15x 设为预警或现金流监管（Cash Sweep）触发线，以便在违约发生前提前介入。',
        },
      ],
      dataSourcesTitle: '数据来源与方法论依据',
      dataSources: [
        '美联储 H.15 利率统计公报 (https://www.federalreserve.gov/releases/h15/)',
        'Freddie Mac Optigo 多户住宅固定利率承销规范 (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        '美国货币监理署 (OCC) 商业地产贷款手册 (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: '相关计算器与指南',
      relatedCalculators: [
        { title: 'DSCR 计算器与贷款定额', slug: 'dscr' },
        { title: '收支平衡比 (BER) 计算器', slug: 'break-even-ratio' },
        { title: 'Deal Analyzer 综合分析器', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'break-even-ratio-vs-occupancy',
        title: '收支平衡比（BER）与盈亏入住率（BEO）：为何 82.13% 并非入住率',
        description: '基于 24 户多户住宅基准案例，拆解 EGI 与 GPI 两个分母差异（82.13% BER 对比 78.02% BEO）。',
        badge: '风险缓冲',
        readTime: '7 分钟阅读',
      },
      {
        slug: 'dscr-stress-three-paths-to-1-15x',
        title: 'DSCR 压力测试：从 1.34x 压缩至 1.15x 的三条数学路径',
        description: '定量推导 NOI 下滑 -14.2%、偿债额上升 +16.5% 与复合冲击对 $227,200 NOI 贷款的影响。',
        badge: '贷款风控',
        readTime: '7 分钟阅读',
      },
    ],
  },
  es: {
    breakEvenVsOccupancyGuide: {
      metaTitle: 'Ratio BER vs. Ocupación de Equilibrio | CRE Calculators',
      metaDescription:
        'Por qué un BER de 82.13% no es una tasa de ocupación, cómo cambian los denominadores EGI y GPI y cómo leer el BEO en un edificio de 24 unidades.',
      h1: 'Ratio de Punto de Equilibrio (BER) vs. Ocupación de Equilibrio (BEO): Por qué 82.13% No Es Ocupación',
      subtitle:
        'Comparativa paso a paso de los dos denominadores (EGI frente a GPI) utilizando nuestra propiedad multifamiliar de referencia de 24 unidades.',
      sections: [
        {
          title: '1. La Diferencia Fundamental: EGI frente a GPI',
          content:
            'En la evaluación de bienes raíces comerciales, el **Ratio de Punto de Equilibrio (BER)** y la **Ocupación de Equilibrio (BEO)** comparten exactamente el mismo numerador —gastos operativos anuales más servicio anual de la deuda—, pero dividen entre dos líneas de ingresos distintas. Esa diferencia en el denominador explica por qué el BER **no es un porcentaje de ocupación**, y por qué restar `100% − BER` induce errores de análisis.\n\n' +
            '- **Ratio de Punto de Equilibrio (BER):** `(Gastos Operativos + Servicio Anual de Deuda) ÷ Ingreso Bruto Efectivo (EGI)`. Mide qué proporción del *ingreso efectivamente cobrado* se destina a costos operativos y pagos obligatorios de hipoteca.\n' +
            '- **Ocupación de Equilibrio (BEO):** `(Gastos Operativos + Servicio Anual de Deuda) ÷ Ingreso Bruto Potencial (GPI)`. Mide la ocupación mínima necesaria para cubrir gastos operativos y servicio de deuda con flujo de caja antes de impuestos igual a cero.\n\n' +
            'Como el EGI ya descuenta la vacancia normalizada (`EGI = GPI − Vacancia + Otros Ingresos`), el EGI es menor que el GPI siempre que exista vacancia, haciendo que el BER sea numéricamente mayor que el BEO.',
        },
        {
          title: '2. Caso Práctico Multifamiliar de 24 Unidades: 82.13% BER vs. 78.02% BEO',
          content:
            'Tomemos nuestra adquisición multifamiliar de referencia de **$2,800,000** y 24 unidades (modelada en nuestro [Deal Analyzer](https://crecalculators.com/es/tools/deal-analyzer/) y la [Calculadora de BER](https://crecalculators.com/es/calculators/break-even-ratio/)). La propiedad genera **$336,000** de Ingreso Bruto Potencial (GPI). Tras descontar una **vacancia estándar del 5.0%** ($16,800), el Ingreso Bruto Efectivo (EGI) es de **$319,200**.\n\n' +
            'Los gastos operativos normalizados ascienden a **$92,000** anuales, dejando **$227,200** de NOI. Con financiamiento senior al 75.0% LTV (préstamo de $2,100,000 al 6.50% fijo a 25 años), el servicio anual de deuda (ADS) es de **$170,152**.\n\n' +
            '| Métrica | Numerador (OpEx + Deuda) | Denominador | Resultado | Significado Financiero |\n' +
            '|---|---|---|---|---|\n' +
            '| **Ratio de Punto de Equilibrio (BER)** | `$92,000 + $170,152 = $262,152` | `$319,200` (EGI) | **82.13%** | El 82.13% del EGI cobrado cubre gastos y deuda; el 17.87% (`$57,048`) queda como flujo antes de impuestos. |\n' +
            '| **Ocupación de Equilibrio (BEO)** | `$92,000 + $170,152 = $262,152` | `$336,000` (GPI) | **78.02%** | El edificio requiere 78.02% de ocupación para cubrir costos y deuda (margen de 21.98% desde el 100% GPI). |\n\n' +
            'Esa brecha de **4.11 puntos porcentuales** (`82.13%` frente a `78.02%`) equivale prácticamente a una unidad completa de las 24 del edificio.',
        },
        {
          title: '3. Por qué No Debe Calcular el Margen de Vacancia como 100% Menos BER',
          content:
            'Un error frecuente es suponer que un BER de `82.13%` significa que el edificio soporta `100% − 82.13% = 17.87%` de vacancia. Ese porcentaje de `17.87%` representa en realidad el margen de flujo de caja sobre el EGI actual (`$57,048 ÷ $319,200 = 17.87%`), no un porcentaje de ocupación física.\n\n' +
            'Si la ocupación cayera 17.87 puntos desde el 95.0% actual hasta **77.13%**, la renta cobrada bajaría a `$259,157`, insuficiente frente a `$262,152` de obligaciones fijas (`DSCR = 0.98x`). El punto exacto de equilibrio de ocupación es **78.02%** (BEO).',
        },
        {
          title: '4. Cómo Afectan Otros Ingresos y Gastos Variables',
          content:
            'Dos partidas reales modifican la diferencia entre BER y BEO:\n\n' +
            '- **Ingresos Complementarios (Estacionamiento, Lavandería):** Si el edificio recauda `$12,000` adicionales al año, el EGI sube a `$331,200` y el BER baja a **79.15%** (`$262,152 ÷ $331,200`).\n' +
            '- **Gastos Variables:** La fórmula simplificada mantiene `$92,000` de OpEx fijos al bajar la ocupación. En la práctica, los honorarios de administración (4%–6% del EGI) bajan levemente con menor cobranza, aunque los costos de rotación de inquilinos suelen compensar ese ahorro.',
        },
        {
          title: '5. Uso de Ambas Métricas por los Bancos e Inversionistas',
          content:
            'Los prestamistas comerciales suelen establecer un límite orientativo de **BER ≤ 85.0%** para activos multifamiliares estabilizados junto con el **DSCR** y el **Debt Yield**. En propiedades multifamiliares de 24 unidades, un **78.02% de BEO** implica que el inmueble puede absorber hasta 5 departamentos vacíos (manteniendo 19 ocupados) antes de registrar flujo negativo.\n\n' +
            'Nota regional: Este análisis aplica convenciones estándar de bienes raíces comerciales de EE. UU. (moneda USD y umbrales bancarios estadounidenses); en mercados de habla hispana con contratos indexados a inflación o moneda local, ajuste los ingresos y gastos a su estructura tributaria local.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Por qué el Ratio BER es más alto que la Ocupación de Equilibrio (BEO)?',
          answer:
            'Ambos usan el mismo numerador (Gastos Operativos + Deuda Anual), pero el BER divide entre el Ingreso Bruto Efectivo (EGI, tras vacancia) y el BEO divide entre el Ingreso Bruto Potencial (GPI). Con vacancia positiva, EGI < GPI, por lo que BER > BEO.',
        },
        {
          question: '¿Un BER del 82.13% es saludable para un edificio multifamiliar?',
          answer:
            'Muchos bancos utilizan ≤ 85% de BER como referencia para propiedades estabilizadas. Un 82.13% deja 17.87% del EGI ($57,048) como flujo antes de impuestos, aunque conviene revisar también el BEO (78.02%) y hacer pruebas de estrés.',
        },
        {
          question: '¿Puedo calcular el margen de vacancia restando BER de 100%?',
          answer:
            'No. 100% menos BER indica el porcentaje del EGI actual que queda como flujo antes de impuestos, no un porcentaje de ocupación. Use el BEO ((OpEx + Deuda) ÷ GPI) para medir la ocupación mínima requerida.',
        },
      ],
      dataSourcesTitle: 'Fuentes y Referencias Metodológicas',
      dataSources: [
        'Modelo Multifamiliar de Referencia de 24 Unidades CRE Calculators ($2,800,000, GPI $336,000, EGI $319,200, OpEx $92,000, NOI $227,200)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Calculadoras y Guías Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de Ratio de Punto de Equilibrio', slug: 'break-even-ratio' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    dscrThreePathsGuide: {
      metaTitle: 'Prueba de Estrés DSCR: 3 Caminos a 1.15x | CRE Calculators',
      metaDescription:
        'Partiendo de $227,200 de NOI y 1.34x DSCR ($169,552 de deuda anual), vea la caída de NOI (-14.2%), alza de tasa (+16.5%) o choque dual hacia 1.15x.',
      h1: 'Pruebas de Estrés DSCR: Tres Caminos Desde 1.34x Hasta 1.15x',
      subtitle:
        'Cuantificación exacta de la compresión del NOI, choque de tasas de interés y escenario combinado sobre un préstamo con $227,200 de NOI.',
      sections: [
        {
          title: '1. Por qué los Bancos Vigilan el Umbral de 1.15x DSCR',
          content:
            'Un **DSCR base de 1.34x** parece holgado el día del cierre: la propiedad genera un 34% más de NOI del necesario para cubrir capital e intereses. Sin embargo, los préstamos comerciales rara vez fallan en el escenario base; las tensiones surgen cuando se estancan los alquileres, suben los seguros o impuestos, o se refinancia deuda a tasas más altas.\n\n' +
            'Mientras **1.20x–1.25x** suele ser el mínimo de originación, **1.15x DSCR** actúa frecuentemente como umbral de vigilancia bancaria o retención de caja (*cash sweep*). Partiendo de **$227,200** de NOI anual y **$169,552** de Servicio Anual de Deuda (ADS), el DSCR inicial es `1.34x` (`$57,648` de flujo antes de impuestos). Veamos los tres caminos exactos hasta **1.15x**.',
        },
        {
          title: '2. Camino 1 — Compresión Pura del NOI (−$32,215 / −14.2%)',
          content:
            'Con el servicio de deuda fijo en **$169,552**, el NOI crítico para alcanzar **1.15x DSCR** es:\n\n' +
            '`NOI requerido a 1.15x = 1.15 × $169,552 = $194,985`\n\n' +
            'Esto equivale a una caída máxima de **$32,215**, o **−14.2%** respecto a los `$227,200` iniciales. El flujo de caja antes de impuestos se reduce a **$25,433**, perdiendo más de la mitad del colchón de efectivo antes de llegar a 1.15x.',
        },
        {
          title: '3. Camino 2 — Choque Puro del Servicio de Deuda (+$28,013 / +16.5% ADS)',
          content:
            'Manteniendo el NOI constante en **$227,200**, el servicio anual de deuda que comprime el DSCR a **1.15x** es:\n\n' +
            '`ADS límite a 1.15x = $227,200 ÷ 1.15 = $197,565`\n\n' +
            'Esto representa un aumento de **+$28,013/año** (**+16.5%** sobre `$169,552`), equivalente a una subida aproximada de **+175 a +185 puntos base** en tasa de interés sobre un préstamo amortizable a 25 años desde el 6.50% al ~8.30%. El flujo antes de impuestos baja a **$29,635**.',
        },
        {
          title: '4. Camino 3 — Choque Dual Combinado (−7.1% NOI y +8.3% ADS)',
          content:
            'En desaceleraciones reales, ambos factores se combinan. Si el NOI cae la mitad del Camino 1 (**−7.1%**, hasta **$211,092**) y la deuda sube la mitad del Camino 2 (**+8.3%**, hasta **$183,559**), el resultado es:\n\n' +
            '`DSCR Dual = $211,092 ÷ $183,559 = 1.15x`\n\n' +
            'Ninguno de los dos choques por separado parece extremo, pero juntos llevan un proyecto de 1.34x exactamente al umbral de **1.15x**, dejando **$27,533** de flujo anual.',
        },
        {
          title: '5. Tabla Comparativa de los Tres Escenarios',
          content:
            '| Escenario | NOI Anual | Servicio de Deuda (ADS) | DSCR Resultante | Flujo Antes de Impuestos | Factor Principal |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Caso Base** | `$227,200` | `$169,552` | **1.34x** | `$57,648` | Línea base inicial |\n' +
            '| **Camino 1: Caída de NOI** | `$194,985` (`−14.2%`) | `$169,552` (`0.0%`) | **1.15x** | `$25,433` | Vacancia o alza de impuestos/seguros |\n' +
            '| **Camino 2: Choque de Deuda** | `$227,200` (`0.0%`) | `$197,565` (`+16.5%`) | **1.15x** | `$29,635` | Tasa variable o refinanciamiento caro |\n' +
            '| **Camino 3: Choque Dual** | `$211,092` (`−7.1%`) | `$183,559` (`+8.3%`) | **1.15x** | `$27,533` | Menor renta + subida moderada de tasa |\n\n' +
            'Nota regional: Los umbrales DSCR de 1.15x–1.25x y la amortización mensual en USD reflejan prácticas bancarias estadounidenses; para financiamientos en Latinoamérica o España, adapte las tasas base y coberturas exigidas por su entidad financiera local.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Cuánto puede caer el NOI antes de que un préstamo de 1.34x DSCR baje a 1.15x?',
          answer:
            'Partiendo de $227,200 de NOI y $169,552 de servicio de deuda (1.34x), el NOI puede caer $32,215 (-14.2%) hasta $194,985 antes de llegar a 1.15x DSCR.',
        },
        {
          question: '¿Cuánto puede subir la deuda anual antes de alcanzar 1.15x DSCR?',
          answer:
            'Con el NOI fijo en $227,200, el servicio anual de deuda puede subir $28,013 (+16.5%) hasta $197,565 antes de comprimir el DSCR a 1.15x.',
        },
        {
          question: '¿Por qué importa 1.15x DSCR si el equilibrio es 1.00x?',
          answer:
            'A 1.00x no queda margen para gastos de capital (CapEx) ni imprevistos. Los bancos fijan 1.15x como alerta temprana o activación de retención de caja antes de un incumplimiento.',
        },
      ],
      dataSourcesTitle: 'Fuentes y Referencias Metodológicas',
      dataSources: [
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Calculadoras y Guías Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora de DSCR y Dimensionamiento', slug: 'dscr' },
        { title: 'Calculadora de Ratio BER', slug: 'break-even-ratio' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'break-even-ratio-vs-occupancy',
        title: 'Ratio de Punto de Equilibrio (BER) vs. Ocupación de Equilibrio (BEO)',
        description: 'Comparativa de EGI vs. GPI en un edificio de 24 unidades (82.13% BER vs. 78.02% BEO).',
        badge: 'Riesgo y Margen',
        readTime: '7 min de lectura',
      },
      {
        slug: 'dscr-stress-three-paths-to-1-15x',
        title: 'Pruebas de Estrés DSCR: Tres Caminos Desde 1.34x Hasta 1.15x',
        description: 'Caída exacta de NOI (-14.2%), alza de deuda (+16.5%) y choque dual sobre $227,200 de NOI.',
        badge: 'Financiamiento',
        readTime: '7 min de lectura',
      },
    ],
  },
  pt: {
    breakEvenVsOccupancyGuide: {
      metaTitle: 'Índice BER vs. Ocupação de Equilíbrio | CRE Calculators',
      metaDescription:
        'Por que 82.13% de BER não é taxa de ocupação, como EGI e GPI mudam o denominador e como ler o BEO em um imóvel de 24 unidades.',
      h1: 'Índice de Ponto de Equilíbrio (BER) vs. Ocupação de Equilíbrio (BEO): Por que 82.13% Não É Ocupação',
      subtitle:
        'Análise lado a lado dos dois denominadores (EGI vs. GPI) usando nosso edifício multifamiliar de referência com 24 unidades.',
      sections: [
        {
          title: '1. A Diferença Central: EGI vs. GPI',
          content:
            'Na análise de imóveis comerciais, o **Índice de Ponto de Equilíbrio (BER)** e a **Ocupação de Equilíbrio (BEO)** usam exatamente o mesmo numerador — despesas operacionais anuais mais serviço anual da dívida —, mas dividem por duas linhas de receita diferentes. Essa diferença no denominador explica por que o BER **não é um percentual de ocupação**, e por que subtrair `100% − BER` gera erros de avaliação.\n\n' +
            '- **Índice de Ponto de Equilíbrio (BER):** `(Despesas Operacionais + Serviço Anual da Dívida) ÷ Receita Bruta Efetiva (EGI)`. Mede qual parcela da *receita efetivamente recebida* é consumida por despesas operacionais e parcelas obrigatórias da dívida.\n' +
            '- **Ocupação de Equilíbrio (BEO):** `(Despesas Operacionais + Serviço Anual da Dívida) ÷ Receita Potencial Bruta (GPI)`. Mede a ocupação mínima necessária para cobrir despesas e dívida com fluxo de caixa antes dos impostos igual a zero.\n\n' +
            'Como a EGI já desconta a vacância normalizada (`EGI = GPI − Vacância + Outras Receitas`), a EGI é menor que o GPI sempre que há vacância, tornando o BER numericamente superior ao BEO.',
        },
        {
          title: '2. Estudo de 24 Unidades: 82.13% BER vs. 78.02% BEO',
          content:
            'Considere nossa aquisição multifamiliar de referência de **$2,800,000** e 24 unidades (modelada no [Deal Analyzer](https://crecalculators.com/pt/tools/deal-analyzer/) e na [Calculadora de BER](https://crecalculators.com/pt/calculators/break-even-ratio/)). O imóvel gera **$336,000** de Receita Potencial Bruta (GPI). Deduzindo **5.0% de vacância padrão** ($16,800), a Receita Bruta Efetiva (EGI) é de **$319,200**.\n\n' +
            'As despesas operacionais normalizadas somam **$92,000** ao ano, resultando em **$227,200** de NOI. Com financiamento sênior de 75.0% LTV (empréstimo de $2,100,000 a 6.50% ao ano em 25 anos), o serviço anual da dívida (ADS) é **$170,152**.\n\n' +
            '| Métrica | Numerador (OpEx + Dívida) | Denominador | Resultado | Significado na Análise |\n' +
            '|---|---|---|---|---|\n' +
            '| **Índice de Ponto de Equilíbrio (BER)** | `$92,000 + $170,152 = $262,152` | `$319,200` (EGI) | **82.13%** | 82.13% da EGI cobre despesas e dívida; 17.87% (`$57,048`) sobra como fluxo antes dos impostos. |\n' +
            '| **Ocupação de Equilíbrio (BEO)** | `$92,000 + $170,152 = $262,152` | `$336,000` (GPI) | **78.02%** | O imóvel precisa de 78.02% de ocupação para empatar (margem de 21.98% desde 100% do GPI). |\n\n' +
            'Essa diferença de **4.11 pontos percentuais** (`82.13%` contra `78.02%`) representa quase uma unidade inteira das 24 do edifício.',
        },
        {
          title: '3. Por que Não Calcular a Margem de Vacância como 100% Menos BER',
          content:
            'Um erro comum é afirmar que um BER de `82.13%` significa que o prédio suporta `100% − 82.13% = 17.87%` de vacância. Na realidade, `17.87%` representa a margem de fluxo de caixa sobre a EGI atual (`$57,048 ÷ $319,200 = 17.87%`), e não um percentual de ocupação física.\n\n' +
            'Se a ocupação caísse 17.87 pontos desde 95.0% até **77.13%**, a receita arrecadada cairia para `$259,157`, ficando abaixo dos `$262,152` de obrigações fixas (`DSCR = 0.98x`). O ponto exato de equilíbrio de ocupação é **78.02%** (BEO).',
        },
        {
          title: '4. Como Outras Receitas e Despesas Variáveis Alteram a Diferença',
          content:
            'Dois itens práticos ampliam ou reduzem a distância entre BER e BEO:\n\n' +
            '- **Receitas Acessórias (Estacionamento, Lavanderia):** Se o prédio arrecadar `$12,000` extras ao ano, a EGI sobe para `$331,200` e o BER cai para **79.15%** (`$262,152 ÷ $331,200`).\n' +
            '- **Despesas Variáveis:** A fórmula simplificada mantém `$92,000` de OpEx fixos quando a ocupação cai. Na prática, taxas de administração (4%–6% da EGI) recuam levemente com menor receita, embora custos de giro de inquilinos costumem compensar essa economia.',
        },
        {
          title: '5. Como Bancos e Investidores Usam os Dois Índices',
          content:
            'Bancos comerciais costumam usar **BER ≤ 85.0%** como triagem para imóveis multifamiliares estabilizados ao lado do **DSCR** e do **Debt Yield**. Em um edifício de 24 unidades, um **BEO de 78.02%** mostra que o ativo suporta até 5 apartamentos vagos (mantendo 19 ocupados) antes de gerar fluxo de caixa negativo.\n\n' +
            'Nota regional: Esta análise segue convenções padrão de imóveis comerciais dos EUA (moeda USD e limites bancários norte-americanos); para operações no Brasil ou em Portugal, ajuste os fluxos para indexadores de inflação e tributação locais.',
        },
      ],
      faqTitle: 'Dúvidas Frequentes',
      faqs: [
        {
          question: 'Por que o Índice BER é maior que a Ocupação de Equilíbrio (BEO)?',
          answer:
            'Ambos têm o mesmo numerador (Despesas Operacionais + Serviço Anual da Dívida), mas o BER divide pela Receita Bruta Efetiva (EGI, após vacância) enquanto o BEO divide pela Receita Potencial Bruta (GPI). Com vacância acima de 0%, EGI < GPI, logo BER > BEO.',
        },
        {
          question: 'Um BER de 82.13% é considerado seguro para multifamiliar?',
          answer:
            'Muitos bancos adotam ≤ 85% de BER como referência para imóveis estabilizados. Um BER de 82.13% deixa 17.87% da EGI ($57,048) como fluxo antes dos impostos, devendo ser avaliado junto ao BEO (78.02%) e testes de estresse.',
        },
        {
          question: 'Posso calcular a folga de vacância subtraindo o BER de 100%?',
          answer:
            'Não. 100% menos BER mede a parcela da EGI atual que sobra como fluxo antes dos impostos, não um percentual de ocupação. Use o BEO ((OpEx + Dívida) ÷ GPI) para medir a ocupação mínima.',
        },
      ],
      dataSourcesTitle: 'Fontes e Referências Metodológicas',
      dataSources: [
        'Modelo Multifamiliar de Referência de 24 Unidades CRE Calculators ($2,800,000, GPI $336,000, EGI $319,200, OpEx $92,000, NOI $227,200)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Calculadoras e Guias Relacionados',
      relatedCalculators: [
        { title: 'Calculadora de Ponto de Equilíbrio (BER)', slug: 'break-even-ratio' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    dscrThreePathsGuide: {
      metaTitle: 'Teste de Estresse DSCR: 3 Caminhos a 1.15x | CRE Calculators',
      metaDescription:
        'Partindo de $227,200 de NOI e 1.34x DSCR ($169,552 de dívida anual), veja a queda de NOI (-14.2%), alta de juros (+16.5%) ou choque duplo até 1.15x.',
      h1: 'Testes de Estresse DSCR: Três Caminhos de 1.34x Até 1.15x',
      subtitle:
        'Quantificando a compressão exata do NOI, o choque de taxa de juros e o cenário combinado em um financiamento com $227,200 de NOI.',
      sections: [
        {
          title: '1. Por que os Bancos Monitoram o Limite de 1.15x DSCR',
          content:
            'Um **DSCR base de 1.34x** parece confortável no primeiro dia: o imóvel gera 34% mais NOI do que o necessário para pagar principal e juros anuais. Porém, financiamentos imobiliários comerciais raramente falham no cenário base; o risco surge quando o crescimento dos aluguéis desacelera, seguros e impostos sobem ou dívidas pós-fixadas são reprecificadas.\n\n' +
            'Enquanto **1.20x–1.25x** costuma ser o piso na originação, **1.15x DSCR** funciona com frequência como gatilho de lista de observação ou retenção de caixa (*cash sweep*). Partindo de **$227,200** de NOI anual e **$169,552** de Serviço Anual da Dívida (ADS), o DSCR inicial é `1.34x` (`$57,648` de fluxo antes dos impostos). Veja os três caminhos exatos até **1.15x**.',
        },
        {
          title: '2. Caminho 1 — Compressão Pura do NOI (−$32,215 / −14.2%)',
          content:
            'Mantendo o serviço da dívida fixo em **$169,552**, o NOI crítico em **1.15x DSCR** é:\n\n' +
            '`NOI necessário a 1.15x = 1.15 × $169,552 = $194,985`\n\n' +
            'Isso representa uma queda máxima de **$32,215**, ou **−14.2%** sobre os `$227,200` iniciais. O fluxo de caixa antes dos impostos cai para **$25,433**, eliminando mais da metade da folga de caixa antes de atingir 1.15x.',
        },
        {
          title: '3. Caminho 2 — Choque Puro do Serviço da Dívida (+$28,013 / +16.5% ADS)',
          content:
            'Mantendo o NOI estável em **$227,200**, o serviço anual da dívida que leva o DSCR a **1.15x** é:\n\n' +
            '`ADS limite a 1.15x = $227,200 ÷ 1.15 = $197,565`\n\n' +
            'Isso equivale a um aumento de **+$28,013/ano** (**+16.5%** sobre `$169,552`), correspondendo a cerca de **+175 a +185 bps** na taxa de juros de um financiamento amortizado em 25 anos (de ~6.50% para ~8.30%). O fluxo antes dos impostos recua para **$29,635**.',
        },
        {
          title: '4. Caminho 3 — Choque Duplo Combinado (−7.1% NOI e +8.3% ADS)',
          content:
            'Em ciclos adversos reais, receita e custo financeiro pioram juntos. Se o NOI cair metade do Caminho 1 (**−7.1%**, para **$211,092**) e o serviço da dívida subir metade do Caminho 2 (**+8.3%**, para **$183,559**):\n\n' +
            '`DSCR Duplo = $211,092 ÷ $183,559 = 1.15x`\n\n' +
            'Isoladamente nenhum dos choques parece severo, mas juntos levam o negócio de 1.34x exatamente ao patamar de **1.15x**, com fluxo anual de **$27,533**.',
        },
        {
          title: '5. Tabela Comparativa dos Três Cenários',
          content:
            '| Cenário | NOI Anual | Serviço da Dívida (ADS) | DSCR Resultante | Fluxo Antes dos Impostos | Principal Fator de Risco |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Cenário Base** | `$227,200` | `$169,552` | **1.34x** | `$57,648` | Linha de base inicial |\n' +
            '| **Caminho 1: Queda de NOI** | `$194,985` (`−14.2%`) | `$169,552` (`0.0%`) | **1.15x** | `$25,433` | Vacância ou alta de impostos/seguros |\n' +
            '| **Caminho 2: Choque de Juros** | `$227,200` (`0.0%`) | `$197,565` (`+16.5%`) | **1.15x** | `$29,635` | Taxa variável ou refinanciamento caro |\n' +
            '| **Caminho 3: Choque Duplo** | `$211,092` (`−7.1%`) | `$183,559` (`+8.3%`) | **1.15x** | `$27,533` | Queda moderada de renda + alta de juros |\n\n' +
            'Nota regional: Os limites de DSCR de 1.15x–1.25x e a amortização mensal em USD refletem práticas bancárias norte-americanas; em financiamentos no Brasil ou em Portugal, ajuste as taxas de juros e exigências de cobertura da sua instituição financeira local.',
        },
      ],
      faqTitle: 'Dúvidas Frequentes',
      faqs: [
        {
          question: 'Quanto o NOI pode cair antes que um financiamento de 1.34x DSCR chegue a 1.15x?',
          answer:
            'Partindo de $227,200 de NOI e $169,552 de serviço da dívida (1.34x), o NOI pode cair $32,215 (-14.2%) até $194,985 antes de atingir 1.15x DSCR.',
        },
        {
          question: 'Quanto a dívida anual pode subir antes de comprimir o DSCR para 1.15x?',
          answer:
            'Com o NOI fixo em $227,200, o serviço anual da dívida pode subir $28,013 (+16.5%) até $197,565 antes de reduzir o DSCR para 1.15x.',
        },
        {
          question: 'Por que 1.15x DSCR importa se o equilíbrio é 1.00x?',
          answer:
            'Em 1.00x não sobra margem para investimentos de capital (CapEx) ou imprevistos. Os bancos definem 1.15x como gatilho preventivo ou retenção de caixa antes da inadimplência.',
        },
      ],
      dataSourcesTitle: 'Fontes e Referências Metodológicas',
      dataSources: [
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Calculadoras e Guias Relacionados',
      relatedCalculators: [
        { title: 'Calculadora de DSCR e Dimensionamento', slug: 'dscr' },
        { title: 'Calculadora de Ponto de Equilíbrio (BER)', slug: 'break-even-ratio' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'break-even-ratio-vs-occupancy',
        title: 'Índice de Ponto de Equilíbrio (BER) vs. Ocupação de Equilíbrio (BEO)',
        description: 'Comparação de EGI vs. GPI em um imóvel de 24 unidades (82.13% BER vs. 78.02% BEO).',
        badge: 'Risco e Margem',
        readTime: '7 min de leitura',
      },
      {
        slug: 'dscr-stress-three-paths-to-1-15x',
        title: 'Testes de Estresse DSCR: Três Caminhos de 1.34x Até 1.15x',
        description: 'Queda exata de NOI (-14.2%), alta da dívida (+16.5%) e choque duplo sobre $227,200 de NOI.',
        badge: 'Financiamento',
        readTime: '7 min de leitura',
      },
    ],
  },
};
