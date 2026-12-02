import { ArticleGuideContent, GuideHubItem } from './types';

export interface Round4GuidesBundle {
  propertyTypeBenchmarksGuide: ArticleGuideContent;
  agencyVsBankMortgagesGuide: ArticleGuideContent;
  exchange1031BootCaseStudyGuide: ArticleGuideContent;
  hubItems: GuideHubItem[];
}

export const round4GuidesByLocale: Record<'en' | 'zh' | 'es' | 'pt', Round4GuidesBundle> = {
  en: {
    propertyTypeBenchmarksGuide: {
      metaTitle: 'Cap Rate, DSCR & LTV by Property Type | CRE Calculators',
      metaDescription:
        'Compare Multifamily, Industrial, Retail, and Self-Storage underwriting benchmarks: cap-rate spreads, lender DSCR floors, Debt Yield, and max LTV.',
      h1: 'Cap Rate, DSCR & LTV Benchmarks by Commercial Property Type',
      subtitle:
        'How underwriting thresholds, cap-rate spreads over the 10-Year Treasury, and binding debt constraints differ across four core CRE sectors.',
      sections: [
        {
          title: '1. Why Underwriting Thresholds Diverge Across Asset Classes',
          content:
            'Commercial real estate lenders and equity investors never apply a single Cap Rate or DSCR hurdle across every building type. A **1.20x DSCR** that clears underwriting on a 100-unit suburban apartment community would be rejected by the same credit committee on a multi-tenant strip center or single-tenant industrial warehouse.\n\n' +
            'Three structural drivers explain why pricing and leverage vary by sector:\n\n' +
            '- **Tenant Granularity & Rollover Risk:** A 24-unit or 100-unit multifamily building spreads income across dozens of households on staggered 12-month leases, whereas a single-tenant retail or industrial building faces binary 100%-to-0% occupancy risk at lease expiration.\n' +
            '- **Capital Expenditure & Leasing Drag (TI/LC):** Apartments require modest unit turns between tenants, while office and retail leases often demand heavy Tenant Improvement (TI) allowances and Leasing Commissions (LC) that reduce true net cash flow below accounting NOI.\n' +
            '- **Liquidity & Agency Backstops:** Multifamily properties benefit from Freddie Mac Optigo and Fannie Mae liquidity, compressing cap rates and allowing higher leverage than commercial sectors reliant solely on regional banks or CMBS.',
        },
        {
          title: '2. Cross-Sector Benchmark Matrix: Multifamily, Industrial, Retail & Self-Storage',
          content:
            'The table below summarizes illustrative U.S. stabilized screening ranges anchored against public Federal Reserve H.15 Treasury benchmarks and OCC/agency lending conventions (actual quotes vary by market tier, vintage, and sponsor strength):\n\n' +
            '| Property Type | Illustrative Cap Rate Spread vs. 10Y UST | Typical Lender Min DSCR | Typical Max LTV | Typical Min Debt Yield | Key Underwriting Focus |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Multifamily (Class B/C)** | +150 to +275 bps | **1.20x – 1.25x** | **70% – 75%** | **8.5% – 9.5%** | T-12 collections, tax reassessment, $250–$350/unit reserves |\n' +
            '| **Industrial / Logistics** | +175 to +300 bps | **1.25x – 1.30x** | **65% – 70%** | **9.0% – 10.0%** | Tenant credit, WALT (weighted average lease term), clear height |\n' +
            '| **Anchored / NNN Retail** | +225 to +350 bps | **1.25x – 1.35x** | **60% – 70%** | **9.5% – 11.0%** | Co-tenancy clauses, TI/LC reserves, sales-per-sq-ft health |\n' +
            '| **Self-Storage** | +200 to +325 bps | **1.25x – 1.35x** | **65% – 70%** | **9.5% – 10.5%** | Month-to-month street-rate volatility, 3-mile supply pipeline |\n\n' +
            'Use our sector-specific tools—[Multifamily Cap Rate Calculator](https://crecalculators.com/en/calculators/multifamily-cap-rate/), [Industrial Cap Rate Calculator](https://crecalculators.com/en/calculators/industrial-cap-rate/), [NNN Lease Cap Rate Calculator](https://crecalculators.com/en/calculators/nnn-lease-cap-rate/), and [Self-Storage Cap Rate Calculator](https://crecalculators.com/en/calculators/self-storage-cap-rate/)—to benchmark individual deals.',
        },
        {
          title: '3. Worked $3,000,000 Cross-Sector Loan Sizing Comparison',
          content:
            'Suppose an investor evaluates four stabilized **$3,000,000** acquisitions, each generating **$210,000** of verified annual NOI (**7.00%** Going-In Cap Rate). Assume a 25-year amortizing commercial loan at **6.75%** fixed interest (annual debt constant = **8.291%**). Notice how sector-specific LTV, DSCR, and Debt Yield caps produce very different maximum loan proceeds:\n\n' +
            '| Sector Scenario | Max LTV Cap | Max LTV Loan | Min DSCR Cap | Max DSCR Loan | Min Debt Yield Cap | Max DY Loan | Binding Loan Proceeds |\n' +
            '|---|---|---|---|---|---|---|---|\n' +
            '| **Multifamily** | 75% | `$2,250,000` | 1.25x | `$2,026,294` | 9.0% | `$2,333,333` | **$2,026,294 (DSCR binds)** |\n' +
            '| **Industrial** | 70% | `$2,100,000` | 1.25x | `$2,026,294` | 9.5% | `$2,210,526` | **$2,026,294 (DSCR binds)** |\n' +
            '| **Retail (Multi-Tenant)** | 65% | `$1,950,000` | 1.30x | `$1,948,359` | 10.0% | `$2,100,000` | **$1,948,359 (DSCR binds)** |\n' +
            '| **Self-Storage** | 65% | `$1,950,000` | 1.30x | `$1,948,359` | 10.5% | `$2,000,000` | **$1,948,359 (DSCR binds)** |\n\n' +
            'Notice that even though LTV headlines say "up to 75% LTV," a **7.00%** Cap Rate at **6.75%** interest cannot support 75% LTV under a 1.25x DSCR covenant—DSCR trims proceeds by **$223,706** (`$2,250,000 − $2,026,294`). You can run this exact 3-way constraint check live in our [DSCR & Loan Sizing Calculator](https://crecalculators.com/en/calculators/dscr/).',
        },
        {
          title: '4. Adjusting NOI for Sector-Specific Expenses & Reserves',
          content:
            'Headline NOI on a broker offering memorandum often omits capital items that lenders deduct before sizing debt:\n\n' +
            '- **Multifamily:** Lenders deduct **$250–$350/unit/year** in replacement reserves (appliances, roofs, parking lots) and re-underwrite property taxes at the post-sale purchase price.\n' +
            '- **Industrial & Retail:** Even under Triple-Net (NNN) leases where tenants reimburse taxes, insurance, and CAM, lenders underwrite a **5%–8% structural vacancy factor** and deduct recurring **TI/LC reserves** (`$0.50–$1.50/sq ft/year`) on multi-tenant rollover.\n' +
            '- **Self-Storage:** Because storage operates like a high-margin retail business with month-to-month leases, underwriters scrutinize digital marketing spend, on-site manager payroll, and credit-card processing fees, plus **35%–40%** typical operating expense ratios.',
        },
        {
          title: '5. How to Use Sector Benchmarks Without Overpaying',
          content:
            'Before submitting a letter of intent, run three checks: (1) compare your deal’s going-in Cap Rate against current 10-Year Treasury yields in the [Federal Reserve H.15 release](https://www.federalreserve.gov/releases/h15/) to verify positive risk spread; (2) size debt using the strictest of LTV, DSCR, and Debt Yield; and (3) model a +100 bps rate and +5% vacancy stress test in our [CRE Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) to confirm DSCR stays above 1.10x–1.15x.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Why does Multifamily typically trade at lower cap rates than Retail or Self-Storage?',
          answer: 'Multifamily income is diversified across many short-term residential leases and backed by deep Freddie Mac and Fannie Mae agency debt markets, reducing default and liquidity risk compared with commercial sectors.',
        },
        {
          question: 'Which constraint usually limits loan proceeds first in a 7.00% cap rate market?',
          answer: 'When borrowing rates sit near 6.50%–7.00%, DSCR (1.25x–1.30x) almost always binds before headline 70%–75% LTV caps.',
        },
        {
          question: 'Do NNN industrial or retail properties require replacement reserves in lender NOI?',
          answer: 'Yes. Even on NNN leases, lenders commonly deduct roof/structural reserves and Tenant Improvement / Leasing Commission (TI/LC) allowances when calculating underwritten cash flow.',
        },
      ],
      dataSourcesTitle: 'Data Sources & Underwriting References',
      dataSources: [
        'Federal Reserve Statistical Release H.15 — 10-Year Treasury Constant Maturity (https://www.federalreserve.gov/releases/h15/)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
        'Freddie Mac Optigo Multifamily Fixed-Rate Underwriting Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
      ],
      relatedTitle: 'Related Sector Calculators',
      relatedCalculators: [
        { title: 'Multifamily Cap Rate Calculator', slug: 'multifamily-cap-rate' },
        { title: 'Industrial Cap Rate Calculator', slug: 'industrial-cap-rate' },
        { title: 'DSCR & Loan Sizing Calculator', slug: 'dscr' },
      ],
    },
    agencyVsBankMortgagesGuide: {
      metaTitle: 'Agency vs. Bank Multifamily Loans Compared | CRE',
      metaDescription:
        'Compare Freddie Mac/Fannie Mae GSE loans against regional bank mortgages on a $2.8M 24-unit deal: 30y vs 25y amortization, recourse, prepayment, and DSCR.',
      h1: 'Agency (GSE) vs. Bank Commercial Mortgages: Full Underwriting Comparison',
      subtitle:
        'Evaluating 30-year non-recourse GSE debt against 25-year regional bank financing on our benchmark $2,800,000 ($227,200 NOI) multifamily asset.',
      sections: [
        {
          title: '1. Two Distinct Multifamily Debt Channels',
          content:
            'When financing a stabilized apartment property—typically **$1,000,000 to $10,000,000+** in loan size—borrowers generally choose between two institutional channels:\n\n' +
            '- **Agency (GSE) Multifamily Loans (Freddie Mac Optigo® Small Balance / Fannie Mae Small Loans):** Securitized or agency-backed permanent loans offering **non-recourse** execution (subject to standard "bad-boy" carve-outs), **30-year amortization**, and fixed terms of 5, 7, or 10 years.\n' +
            '- **Regional Bank & Credit Union Balance-Sheet Loans:** Portfolio loans held directly on the bank’s balance sheet, typically structured with **20-to-25-year amortization**, **full or partial personal recourse**, 5-year rate resets, and flexible step-down prepayment penalties.',
        },
        {
          title: '2. Quantitative Impact on a $2,800,000 ($227,200 NOI) Deal',
          content:
            'To isolate how loan structure—not just interest rate—changes buyer returns, compare two **$2,100,000** senior loans (75% LTV on **$2,800,000**, **$227,200** NOI, **$756,000** total cash invested) at the exact same **6.50%** interest rate:\n\n' +
            '| Underwriting Metric | Regional Bank (25-Year Amort., 6.50%) | GSE Multifamily (30-Year Amort., 6.50%) | Difference |\n' +
            '|---|---|---|---|\n' +
            '| **Monthly Payment (P&I)** | `$14,179.35` | `$13,273.43` | **−$905.92 / mo** |\n' +
            '| **Annual Debt Service (ADS)** | `$170,152` | `$159,281` | **−$10,871 / yr** |\n' +
            '| **DSCR (`$227,200 ÷ ADS`)** | **1.34x** | **1.43x** | **+0.09x higher coverage** |\n' +
            '| **Pre-Tax Cash Flow** | `$57,048` | `$67,919` | **+$10,871 / yr** |\n' +
            '| **Year-1 Cash-on-Cash** | **7.55%** | **8.98%** | **+143 bps higher yield** |\n' +
            '| **Loan Balance at Year 5** | `$1,904,132` | `$1,960,814` | `+$56,682` slower paydown |\n\n' +
            'Extending amortization from 25 years to 30 years boosts Year-1 Cash-on-Cash by **+143 basis points** (`8.98%` vs. `7.55%`) and lifts DSCR from **1.34x** to **1.43x**, though the borrower pays down `$56,682` less principal over the first five years. Model your own amortization terms in our [Commercial Loan Payment Calculator](https://crecalculators.com/en/calculators/loan-payment/) and [Apartment Mortgage Calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/).',
        },
        {
          title: '3. Recourse, Net Worth & Liquidity Requirements',
          content:
            'Beyond monthly payments, credit structure determines personal balance-sheet risk:\n\n' +
            '- **Recourse vs. Non-Recourse:** Regional banks usually require personal guarantees (full recourse or 25%–50% burn-off recourse) from principals owning ≥ 20% of the borrowing entity. GSE loans are non-recourse to the borrower’s personal assets except for fraud, environmental contamination, or unauthorized transfers.\n' +
            '- **Sponsor Net Worth & Post-Closing Liquidity:** Both channels generally look for sponsor net worth ≥ 1.0x the loan amount (`$2.1M+`) and post-closing liquid reserves equal to 9–12 months of debt service (`$120k–$160k`), though local relationship banks may show more flexibility for experienced local operators.',
        },
        {
          title: '4. Prepayment Penalties, Escrows & Closing Friction',
          content:
            'Why doesn’t every buyer automatically choose a 30-year GSE loan? Two trade-offs matter:\n\n' +
            '- **Prepayment Flexibility:** Bank loans commonly offer simple **step-down penalties** (e.g., `3%-2%-1%` or `5%-4%-3%-2%-1%` of unpaid balance), making an early refinance or Year-3 value-add sale predictable. Long-term GSE fixed loans often carry **yield maintenance** or defeasance, which can cost 5%–15% of loan balance if Treasury yields fall before exit.\n' +
            '- **Upfront Costs & Timelines:** GSE loans require third-party PCA/environmental reports, tax/insurance/replacement-reserve escrows, and 45–60+ days to close, with higher legal/origination fees—often making bank debt more economical on smaller deals under `$1.0M–$1.5M` or short 2–3 year value-add holds.',
        },
        {
          title: '5. Decision Framework: Picking the Right Debt for Your Hold Period',
          content:
            'Choose **Bank / Credit Union Debt** when the property needs 12–24 months of lease-up or renovations before refinancing, when loan size sits below `$1.0M–$1.5M`, or when you expect to sell within 3–4 years. Choose **Freddie Mac / Fannie Mae GSE Debt** when the asset is already stabilized (≥ 90% physical occupancy for 90+ days), loan size exceeds `$1.0M–$1.5M`, and you plan a 7-to-10-year cash-flow hold where non-recourse protection and 30-year amortization maximize DSCR.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'How much does 30-year vs. 25-year amortization improve DSCR at 6.50% interest?',
          answer: 'On a $2,100,000 loan with $227,200 NOI at 6.50%, 30-year amortization lowers annual debt service by $10,871 (from $170,152 to $159,281), raising DSCR from 1.34x to 1.43x.',
        },
        {
          question: 'What does "non-recourse with bad-boy carve-outs" mean?',
          answer: 'In a normal market downturn or foreclosure, the lender can only seize the property—not the borrower’s personal assets—unless the borrower commits specific "bad-boy" acts such as fraud, misappropriation of rents, or voluntary bankruptcy.',
        },
        {
          question: 'When is a regional bank loan better than a GSE loan?',
          answer: 'Bank loans are often preferable for smaller deals under $1.0M–$1.5M, transitional value-add properties below 90% occupancy, or short hold periods where yield-maintenance prepayment would be too expensive.',
        },
      ],
      dataSourcesTitle: 'Data Sources & Lending References',
      dataSources: [
        'Freddie Mac Multifamily — Optigo® Fixed-Rate & Small Balance Loan Term Sheets (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'Federal Reserve Statistical Release H.15 — Selected Interest Rates (https://www.federalreserve.gov/releases/h15/)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: 'Related Debt & Underwriting Tools',
      relatedCalculators: [
        { title: 'Apartment Building Mortgage Calculator', slug: 'apartment-building-mortgage' },
        { title: 'Commercial Loan Payment Calculator', slug: 'loan-payment' },
        { title: 'DSCR & Loan Sizing Calculator', slug: 'dscr' },
      ],
    },
    exchange1031BootCaseStudyGuide: {
      metaTitle: '1031 Exchange Boot & 45/180-Day Case Study | CRE',
      metaDescription:
        'Step-by-step IRS Section 1031 case study: $1.8M sale, $780k debt replacement, Cash Boot vs. Mortgage Boot math, and strict 45-day / 180-day deadlines.',
      h1: 'IRS Section 1031 Exchange Case Study: Boot Math, Debt Replacement & 45/180-Day Rules',
      subtitle:
        'Walking through a complete $1,800,000 commercial sale into two replacement scenarios to show exactly how Cash Boot and Mortgage Boot trigger taxes.',
      sections: [
        {
          title: '1. The Two Golden Rules of 100% Tax Deferral',
          content:
            'Under [IRS Section 1031](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips), investors can defer federal capital gains and Section 1250 depreciation-recapture taxes when exchanging U.S. investment or business real estate for other U.S. investment real estate. However, deferring **100%** of the gain requires satisfying two strict financial tests simultaneously:\n\n' +
            '1. **Equal-or-Up Purchase Price:** Net replacement property price (after qualified closing costs) must equal or exceed the net sales price of the relinquished property.\n' +
            '2. **Equal-or-Up Equity & Debt:** All net cash proceeds held by the Qualified Intermediary (QI) must be reinvested, AND the new mortgage debt (plus any fresh out-of-pocket cash added) must equal or exceed the debt paid off on the old property.\n\n' +
            'Any shortfall in cash reinvested is **Cash Boot**; any net reduction in mortgage debt not offset by fresh cash is **Mortgage Boot**. Both are taxable up to your total realized gain.',
        },
        {
          title: '2. Relinquished Property Baseline: $1,800,000 Sale',
          content:
            'Assume an investor sells a small multi-tenant warehouse held for seven years with the following closing statement:\n\n' +
            '- **Gross Sale Price:** `$1,800,000`\n' +
            '- **Selling Expenses (Brokerage, Title, Transfer Tax — 6.0%):** `−$108,000`\n' +
            '- **Net Exchange Value (Minimum Reinvestment Target):** **$1,692,000**\n' +
            '- **Existing Senior Mortgage Paid Off at Closing:** `−$780,000`\n' +
            '- **Net Cash Equity Wired to Qualified Intermediary:** **$912,000**\n' +
            '- **Adjusted Tax Basis (Original Cost − Accumulated Depreciation):** `$1,050,000`\n' +
            '- **Total Realized Gain (`$1,692,000 − $1,050,000`):** **$642,000**',
        },
        {
          title: '3. Scenario A (Full Deferral) vs. Scenario B (Cash & Mortgage Boot)',
          content:
            'Now compare two replacement acquisitions closed within the 180-day window:\n\n' +
            '| Exchange Line Item | Scenario A: Full Tax Deferral | Scenario B: Partial Boot Exposure |\n' +
            '|---|---|---|\n' +
            '| **Replacement Purchase Price** | **$2,400,000** | **$1,562,000** |\n' +
            '| **QI Cash Equity Applied** | `$912,000` (100% used) | `$862,000` (`$50,000` kept by seller) |\n' +
            '| **New Replacement Mortgage** | `$1,488,000` | `$700,000` |\n' +
            '| **Cash Boot (`$912,000 − $862,000`)** | **$0** | **$50,000** |\n' +
            '| **Mortgage Boot (`$780,000 − $700,000`)** | **$0** | **$80,000** |\n' +
            '| **Total Taxable Boot** | **$0** | **$130,000** |\n' +
            '| **Deferred Capital Gain** | **$642,000 (100% deferred)** | **$512,000 deferred (`$130,000` taxed)** |\n\n' +
            'In **Scenario A**, buying at `$2,400,000` with `$912,000` QI equity and `$1,488,000` new debt exceeds both the `$1,692,000` net sale price and `$780,000` old debt, yielding **$0 taxable boot**. In **Scenario B**, pocketing `$50,000` cash AND taking a smaller `$700,000` loan triggers **$130,000** in combined taxable boot (`$50,000` Cash Boot + `$80,000` Mortgage Boot). Model your own trade-up numbers in our [1031 Exchange Calculator](https://crecalculators.com/en/calculators/1031-exchange/).',
        },
        {
          title: '4. Strict 45-Day Identification & 180-Day Closing Calendar',
          content:
            'The IRS enforces two statutory calendar-day clocks starting on **Day 0** (the date the relinquished property deed records/closes)—with **zero extensions** for weekends or federal holidays:\n\n' +
            '- **Day 45 — Written Identification Deadline:** By midnight on Day 45, the investor must deliver an unambiguous, signed written identification of replacement candidates to the Qualified Intermediary. Most investors use the **3-Property Rule** (identify up to 3 properties of any total value) or the **200% Rule** (identify ≥ 4 properties whose aggregate fair market value does not exceed 200% of the `$1,800,000` relinquished sale price = `$3,600,000`).\n' +
            '- **Day 180 — Exchange Completion Deadline:** You must close on the identified replacement property by the *earlier* of Day 180 or the due date (including extensions) of your federal income tax return for the year of the sale. If you sell in November or December, filing a tax-return extension (Form 4868 / 7004) is often essential to preserve the full 180-day closing window.',
        },
        {
          title: '5. Five Common Pitfalls That Disqualify a 1031 Exchange',
          content:
            '1. **Constructive Receipt:** Having closing proceeds wired to your personal or LLC operating account—even for one hour—voids the exchange. The QI must be engaged *before* the relinquished closing.\n' +
            '2. **Entity Mismatch:** The exact same taxpayer (SSN or single-member LLC / partnership EIN) that sold the old property must take title to the replacement property.\n' +
            '3. **Non-Like-Kind Personal Property:** Financing loan origination points, escrow reserves, or FF&E out of QI exchange funds can create unexpected boot.\n' +
            '4. **Missing the 45-Day Backup:** Identifying only one property that later fails inspection leaves you zero alternatives after Day 45.\n' +
            '5. **Unplanned Debt Paydown:** Forgetting that paying down mortgage principal on the replacement deal without adding fresh cash creates taxable Mortgage Boot.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Can I offset Mortgage Boot by adding fresh cash out of pocket?',
          answer: 'Yes. Under IRS 1031 netting rules, adding fresh cash at the replacement closing offsets a smaller new mortgage dollar-for-dollar, whereas receiving cash out cannot be offset by taking on a larger mortgage.',
        },
        {
          question: 'Do the 45-day and 180-day deadlines run consecutively or concurrently?',
          answer: 'Concurrently. Both clocks start on Day 0 (the relinquished property closing date), so after Day 45 you have 135 calendar days remaining to close by Day 180.',
        },
        {
          question: 'What happens if I sell a property in November without filing a tax extension?',
          answer: 'The 180-day clock is cut short by the April 15 tax filing deadline unless you timely file an automatic tax return extension before April 15.',
        },
      ],
      dataSourcesTitle: 'Official Tax & Regulatory References',
      dataSources: [
        'IRS Like-Kind Exchanges — Real Estate Tax Tips (https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
        'IRS Form 8824 Instructions — Like-Kind Exchanges (https://www.irs.gov/forms-pubs/about-form-8824)',
      ],
      relatedTitle: 'Related 1031 & Valuation Calculators',
      relatedCalculators: [
        { title: '1031 Exchange Calculator', slug: '1031-exchange' },
        { title: 'Cap Rate Calculator', slug: 'cap-rate' },
        { title: 'CRE Deal Analyzer', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'cap-rate-and-dscr-by-property-type',
        title: 'Cap Rate, DSCR & LTV Benchmarks by Commercial Property Type',
        description: 'Cross-sector underwriting comparison across Multifamily, Industrial, Retail, and Self-Storage on a $3.0M loan-sizing case.',
        badge: 'Sector Benchmarks',
        readTime: '7 min read',
      },
      {
        slug: 'agency-vs-bank-commercial-mortgages',
        title: 'Agency (GSE) vs. Bank Commercial Mortgages: Full Underwriting Comparison',
        description: '30-year non-recourse GSE debt vs. 25-year bank loans on a $2.8M 24-unit deal: DSCR, Cash-on-Cash, and prepayment.',
        badge: 'Debt Strategy',
        readTime: '7 min read',
      },
      {
        slug: '1031-exchange-boot-and-timeline-case-study',
        title: 'IRS Section 1031 Exchange Case Study: Boot Math & 45/180-Day Rules',
        description: 'Worked $1.8M commercial sale contrasting full deferral vs. $50k Cash Boot + $80k Mortgage Boot.',
        badge: 'Tax Deferral',
        readTime: '7 min read',
      },
    ],
  },
  zh: {
    propertyTypeBenchmarksGuide: {
      metaTitle: '分物业类型 Cap Rate、DSCR 与 LTV 基准 | CRE Calculators',
      metaDescription: '横向对比多户住宅、工业仓储、商业零售与自助仓储的 Cap Rate 利差、银行最低 DSCR、Debt Yield 与最高 LTV 承销门槛。',
      h1: '分商业地产类型的 Cap Rate、DSCR 与 LTV 承销基准对比',
      subtitle: '拆解四大核心业态在 10 年期美债利差、租约颗粒度、资本性开支（TI/LC）与贷款定额约束上的核心差异。',
      sections: [
        {
          title: '1. 为什么不同商业地产业态的银行门槛差异巨大',
          content:
            '商业地产放贷机构与股权买家从不套用单一的 Cap Rate 或 DSCR 标准。同样是 **1.20x DSCR**，在 100 户郊区公寓项目中可能顺利过会，但在多租户零售街铺或单一租户工业仓库中往往会被风控委员会驳回。\n\n' +
            '背后主要由三大结构性因素决定：\n\n' +
            '- **租户分散度与续租风险：** 多户公寓将租金分散给数十个家庭（12 个月错峰租约），而单租户工业或零售物业一旦退租即面临 100% 跌至 0% 的断崖风险。\n' +
            '- **资本开支与招租成本（TI/LC）：** 公寓仅需常规翻新周转，而写字楼与零售商铺往往需要高额租户装修补贴（TI）与佣金（LC），大幅削减真实可用现金流。\n' +
            '- **机构流动性支持：** 多户住宅拥有 Freddie Mac Optigo 与 Fannie Mae 机构资金托底，因此 Cap Rate 更低、可获杠杆上限更高。',
        },
        {
          title: '2. 四大业态承销基准对比矩阵',
          content:
            '下表结合美联储 H.15 国债基准与 OCC / 机构审贷惯例，汇总美国四大稳健业态的典型参考区间：\n\n' +
            '| 物业类型 | 相对 10 年美债典型利差 | 典型最低 DSCR | 典型最高 LTV | 典型最低 Debt Yield | 承销核查重点 |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **多户住宅 (B/C 级)** | +150 至 +275 bps | **1.20x – 1.25x** | **70% – 75%** | **8.5% – 9.5%** | T-12 实收流水、成交后房产税重估、储备金 |\n' +
            '| **工业 / 物流仓储** | +175 至 +300 bps | **1.25x – 1.30x** | **65% – 70%** | **9.0% – 10.0%** | 租户信用评级、加权剩余租期 (WALT)、净高 |\n' +
            '| **主力店 / NNN 零售** | +225 至 +350 bps | **1.25x – 1.35x** | **60% – 70%** | **9.5% – 11.0%** | 同业共生条款、TI/LC 准备金、坪效健康度 |\n' +
            '| **自助仓储 (Self-Storage)** | +200 至 +325 bps | **1.25x – 1.35x** | **65% – 70%** | **9.5% – 10.5%** | 按月短租报价波动、3 英里内新增竞争供给 |\n\n' +
            '您可使用对应的 [多户住宅 Cap Rate 计算器](https://crecalculators.com/zh/calculators/multifamily-cap-rate/)、[工业仓储计算器](https://crecalculators.com/zh/calculators/industrial-cap-rate/)、[NNN 净租赁计算器](https://crecalculators.com/zh/calculators/nnn-lease-cap-rate/) 与 [自助仓储计算器](https://crecalculators.com/zh/calculators/self-storage-cap-rate/) 逐项测算。',
        },
        {
          title: '3. $3,000,000 同等规模跨业态贷款定额实测',
          content:
            '假设四个业态均为 **$3,000,000** 买价、已核实年度 NOI 均为 **$210,000**（进场 Cap Rate 同为 **7.00%**），贷款条件为 25 年摊销、固定利率 **6.75%**（年偿债常数 **8.291%**）：\n\n' +
            '| 业态情景 | 最高 LTV | LTV 上限贷款 | 最低 DSCR | DSCR 上限贷款 | 最低 Debt Yield | DY 上限贷款 | 最终受限放款额 |\n' +
            '|---|---|---|---|---|---|---|---|\n' +
            '| **多户住宅** | 75% | `$2,250,000` | 1.25x | `$2,026,294` | 9.0% | `$2,333,333` | **$2,026,294（DSCR 封顶）** |\n' +
            '| **工业仓储** | 70% | `$2,100,000` | 1.25x | `$2,026,294` | 9.5% | `$2,210,526` | **$2,026,294（DSCR 封顶）** |\n' +
            '| **多租户零售** | 65% | `$1,950,000` | 1.30x | `$1,948,359` | 10.0% | `$2,100,000` | **$1,948,359（DSCR 封顶）** |\n' +
            '| **自助仓储** | 65% | `$1,950,000` | 1.30x | `$1,948,359` | 10.5% | `$2,000,000` | **$1,948,359（DSCR 封顶）** |\n\n' +
            '即使名义 LTV 写着“最高 75%”，在 7.00% Cap Rate 与 6.75% 利率下，1.25x DSCR 仍会将放款额削减 **$223,706**。可在 [DSCR 与贷款定额计算器](https://crecalculators.com/zh/calculators/dscr/) 中直接复现该约束检验。',
        },
        {
          title: '4. 按业态扣减隐性储备金以还原真实 NOI',
          content:
            '卖方售楼书中的 NOI 往往遗漏了银行必定扣减的储备科目：多户住宅需按每户每年 `$250–$350` 扣减重置储备金并重估房产税；工业与零售物业即使为 NNN 净租赁，银行也常按 5%–8% 计提结构性空置与每平方英尺 `$0.50–$1.50` 的 TI/LC 准备金；自助仓储则需重点核验线上获客广告费与 35%–40% 的常规运营费用率。',
        },
        {
          title: '5. 出价前的三步跨业态自检',
          content:
            '出价前建议对照 [美联储 H.15 公报](https://www.federalreserve.gov/releases/h15/) 核验 Cap Rate 相对 10 年期国债的正利差，取 LTV / DSCR / Debt Yield 三者最小值确定真实贷款额，并在 [Deal Analyzer](https://crecalculators.com/zh/tools/deal-analyzer/) 中施加 +100 bps 利率与 +5% 空置压力测试，确认压力后 DSCR 仍高于 1.10x–1.15x。',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          question: '为什么多户住宅的 Cap Rate 通常低于商业零售或自助仓储？',
          answer: '多户住宅租金分散在大量短租家庭中，且有 Freddie Mac 与 Fannie Mae 机构资金长期支持，违约率与流动性风险均低于商业物业。',
        },
        {
          question: '在 7.00% Cap Rate 环境下，通常哪项指标最先卡住贷款额度？',
          answer: '当贷款利率处于 6.50%–7.00% 区间时，1.25x–1.30x 的 DSCR 门槛几乎总是先于 70%–75% LTV 上限成为约束条件。',
        },
        {
          question: 'NNN 净租赁工业或零售物业还需要扣减储备金吗？',
          answer: '需要。即便日常税费与保险由租户承担，银行在计算承销 NOI 时仍常扣减屋顶/结构维护与租户装修/佣金（TI/LC）储备金。',
        },
      ],
      dataSourcesTitle: '数据来源与承销依据',
      dataSources: [
        '美联储 H.15 利率统计公报 (https://www.federalreserve.gov/releases/h15/)',
        '美国货币监理署 (OCC) 商业地产贷款手册 (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
        'Freddie Mac Optigo 多户住宅固定利率承销规范 (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
      ],
      relatedTitle: '相关分业态计算器',
      relatedCalculators: [
        { title: '多户住宅 Cap Rate 计算器', slug: 'multifamily-cap-rate' },
        { title: '工业地产 Cap Rate 计算器', slug: 'industrial-cap-rate' },
        { title: 'DSCR 与贷款定额计算器', slug: 'dscr' },
      ],
    },
    agencyVsBankMortgagesGuide: {
      metaTitle: 'Agency 机构贷 vs 商业银行按揭对比 | CRE Calculators',
      metaDescription: '基于 $2.8M（$227,200 NOI）24 户多户住宅案例，定量对比 30 年无追索 Agency 机构贷与 25 年区域银行贷款的 DSCR、CoC 与提前还款条款。',
      h1: 'Agency 机构贷款（GSE）vs. 商业银行按揭：多户住宅融资全维对比',
      subtitle: '以 $2,800,000（$227,200 NOI）24 户公寓为基准，拆解 30 年无追索机构贷与 25 年银行表内贷款的真实回报差距。',
      sections: [
        {
          title: '1. 多户住宅的两大主流债权渠道',
          content:
            '对于 **$1,000,000 至 $10,000,000+** 的稳健期多户公寓收购，买方通常在两类融资渠道间抉择：\n\n' +
            '- **Agency (GSE) 机构贷款（Freddie Mac Optigo® / Fannie Mae 小额贷）：** 证券化或机构背书的长期固定贷款，核心优势是**无个人追索权（Non-Recourse，仅保留恶意违约追索条款）**以及 **30 年超长摊销**。\n' +
            '- **区域性商业银行与信用社表内贷款：** 银行自有资产负债表持有，通常采用 **20–25 年摊销**、**全额或部分个人连带担保（Recourse）**、5 年期重定价与递减式提前还款违约金。',
        },
        {
          title: '2. $2,800,000（$227,200 NOI）案例定量对比',
          content:
            '保持贷款额 **$2,100,000**（75% LTV）、总投入现金 **$756,000** 与利率 **6.50%** 完全相同，仅将摊销年限从 25 年延至 30 年：\n\n' +
            '| 承销指标 | 商业银行（25 年摊销，6.50%） | GSE 机构贷（30 年摊销，6.50%） | 差异对比 |\n' +
            '|---|---|---|---|\n' +
            '| **月供（本金 + 利息）** | `$14,179.35` | `$13,273.43` | **每月省 $905.92** |\n' +
            '| **年度偿债额 (ADS)** | `$170,152` | `$159,281` | **每年省 $10,871** |\n' +
            '| **DSCR（`$227,200 ÷ ADS`）** | **1.34x** | **1.43x** | **覆盖倍数高出 +0.09x** |\n' +
            '| **税前年度现金流** | `$57,048` | `$67,919` | **多留存 $10,871/年** |\n' +
            '| **首年 Cash-on-Cash** | **7.55%** | **8.98%** | **现金回报高出 +143 bps** |\n' +
            '| **第 5 年末剩余本金** | `$1,904,132` | `$1,960,814` | 本金偿还少 `$56,682` |\n\n' +
            '30 年摊销直接把首年现金回报率推高 **+143 bps**，DSCR 抬升至 **1.43x**。可在 [商业贷款月供计算器](https://crecalculators.com/zh/calculators/loan-payment/) 与 [公寓楼按揭计算器](https://crecalculators.com/zh/calculators/apartment-building-mortgage/) 中自行测算。',
        },
        {
          title: '3. 追索权、净资产与流动性门槛',
          content:
            '区域银行通常要求持股 ≥ 20% 的发起人签署个人无限连带担保；而 Agency 机构贷仅对欺诈、挪用租金或环保违规保留“Bad-Boy”追索权。两类渠道一般均要求发起人净资产 ≥ 贷款额 1.0 倍（`$2.1M+`）及交割后留存 9–12 个月还贷现金储备。',
        },
        {
          title: '4. 提前还款罚金、托管账户与交割周期',
          content:
            '银行贷款常采用清晰的阶梯罚金（如 `3%-2%-1%`），适合 2–4 年内翻新退出或再融资；而长期固定利率 GSE 贷款常绑定收益率维护（Yield Maintenance），若中途利率下行提前解约成本极高，且需 45–60 天完成工程与环境尽调。',
        },
        {
          title: '5. 按持有周期选择最佳债权方案',
          content:
            '若贷款规模低于 `$1.0M–$1.5M`、物业处于翻新爬坡期（入住率低于 90%）或计划 3 年内转手，优选**商业银行贷款**；若物业已稳定满租且计划持有 7–10 年，**GSE 机构贷**的无追索保护与 30 年摊销能显著提升现金流安全垫。',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          question: '在 6.50% 利率下，30 年摊销比 25 年摊销能把 DSCR 提高多少？',
          answer: '在 $2,100,000 贷款与 $227,200 NOI 条件下，30 年摊销每年减少 $10,871 还贷支出，使 DSCR 从 1.34x 升至 1.43x。',
        },
        {
          question: '什么是“带恶意违约追索条款的无追索贷款”？',
          answer: '正常市场下行违约时，贷方只能处置抵押物业而不能追索借款人个人资产；仅当发生欺诈、挪用租金或恶意破产等行为时才触发个人追索。',
        },
        {
          question: '什么时候选本地商业银行比选 Agency 机构贷更划算？',
          answer: '贷款额低于 $100 万–$150 万、需要重度翻新招租或计划 2–4 年短线退出时，银行阶梯式提前还款罚金更灵活、前期费用更低。',
        },
      ],
      dataSourcesTitle: '数据来源与放款指引',
      dataSources: [
        'Freddie Mac Multifamily — Optigo® Fixed-Rate & Small Balance Terms (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        '美联储 H.15 利率统计公报 (https://www.federalreserve.gov/releases/h15/)',
        'OCC 商业地产贷款手册 (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
      ],
      relatedTitle: '相关贷款与承销计算器',
      relatedCalculators: [
        { title: '公寓楼按揭计算器', slug: 'apartment-building-mortgage' },
        { title: '商业贷款月供计算器', slug: 'loan-payment' },
        { title: 'DSCR 与贷款定额计算器', slug: 'dscr' },
      ],
    },
    exchange1031BootCaseStudyGuide: {
      metaTitle: '1031 Exchange 应税 Boot 与 45/180 天案例 | CRE',
      metaDescription: '拆解 $1.8M 商业物业 1031 延税置换实操案例：净置换额、Cash Boot 与 Mortgage Boot 精确计算，以及 45 天/180 天自然日死线。',
      h1: 'IRS 第 1031 条款置换实战案例：Cash Boot、债务 Boot 与 45/180 天规则',
      subtitle: '以 $1,800,000 仓库出售案对比全额延税与部分 Boot 应税两种置换路径，看清每一美元的税务边界。',
      sections: [
        {
          title: '1. 实现 100% 延税的两条铁律',
          content:
            '依据 [IRS 第 1031 条款](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)，实现 100% 资本利得与折旧追回税递延必须同时满足：（1）**买价等值或向上置换**：新物业净买价不低于原物业净卖价；（2）**权益与负债双达标**：合格中介（QI）托管的全部净现金必须全额再投入，且新贷款（或额外补入的自有现金）不低于原清偿贷款。否则即产生应税 **Cash Boot** 或 **Mortgage Boot**。',
        },
        {
          title: '2. 原出售物业交割基线（$1,800,000）',
          content:
            '- **总成交价：** `$1,800,000`\n' +
            '- **卖方交易税费（经纪佣金、过户税等 6.0%）：** `−$108,000`\n' +
            '- **净置换基数（最低再投资门槛）：** **$1,692,000**\n' +
            '- **交割时清偿的原优先贷款：** `−$780,000`\n' +
            '- **转入合格中介（QI）的净现金权益：** **$912,000**\n' +
            '- **调整后计税基础：** `$1,050,000` → **总实现资本利得：** **$642,000**',
        },
        {
          title: '3. 情景 A（全额延税）对比 情景 B（产生 $130,000 应税 Boot）',
          content:
            '| 置换核对科目 | 情景 A：100% 全额延税 | 情景 B：触发双重 Boot |\n' +
            '|---|---|---|\n' +
            '| **新购置物业价格** | **$2,400,000** | **$1,562,000** |\n' +
            '| **投入的 QI 现金权益** | `$912,000`（100% 用尽） | `$862,000`（卖方自留 `$50,000`） |\n' +
            '| **新物业按揭贷款额** | `$1,488,000` | `$700,000` |\n' +
            '| **Cash Boot（`$912,000 − $862,000`）** | **$0** | **$50,000** |\n' +
            '| **Mortgage Boot（`$780,000 − $700,000`）** | **$0** | **$80,000** |\n' +
            '| **合计应税 Boot** | **$0** | **$130,000** |\n' +
            '| **成功递延利得** | **$642,000（全额延税）** | **$512,000 延税（`$130,000` 需缴税）** |\n\n' +
            '可在 [1031 Exchange 计算器](https://crecalculators.com/zh/calculators/1031-exchange/) 中代入您的卖价、计税基础与新贷款金额核验应税缺口。',
        },
        {
          title: '4. 45 天书面指定与 180 天交割的法定日历',
          content:
            '自原物业过户日（Day 0）起算，两项自然日死线**同步开始计算**，周末或联邦节假日均不顺延：第 45 天前须向 QI 书面提交候选名单（常用三物业规则或不超过原卖价 200% 即 `$3,600,000` 的 200% 规则）；第 180 天前（或当年报税截止日前，取较早者）必须完成新物业过户。若在 11–12 月卖出物业，通常需申请报税延期（Form 4868 / 7004）以保住完整 180 天窗口。',
        },
        {
          title: '5. 导致 1031 置换失效的五大常见失误',
          content:
            '1. **实际控制资金（Constructive Receipt）：** 卖房款哪怕短暂打入个人或公司账户也会直接丧失延税资格。\n' +
            '2. **纳税主体不一致：** 买方与卖方必须为同一纳税实体。\n' +
            '3. **用置换款支付非同类费用：** 将贷款点数、押金或动产设备计入置换款可能形成应税 Boot。\n' +
            '4. **第 45 天未留备选：** 只填报 1 个标的，一旦尽调失败即无退路。\n' +
            '5. **忽略贷款缺口：** 新贷款少于原贷款且未自掏现金补齐，直接产生 Mortgage Boot。',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          question: '如果新贷款比原贷款少，可以用自有现金补齐来消除 Mortgage Boot 吗？',
          answer: '可以。依据 IRS 净额规则，交割时额外注入自有现金可等额抵消贷款减少额；但反过来，多借贷款不能抵消提现产生的 Cash Boot。',
        },
        {
          question: '45 天和 180 天是相加（共 225 天）还是同时计算？',
          answer: '同时从 Day 0 起算。第 45 天截止选房后，仅剩 135 个自然日完成第 180 天交割。',
        },
        {
          question: '11 月卖出物业如果不办报税延期会怎样？',
          answer: '由于 180 天期限不得晚于次年 4 月 15 日报税截止日，未申请延期的投资者实际上会提前失去部分交割天数。',
        },
      ],
      dataSourcesTitle: '官方税务文献出处',
      dataSources: [
        'IRS Like-Kind Exchanges — Real Estate Tax Tips (https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
        'IRS Form 8824 Instructions — Like-Kind Exchanges (https://www.irs.gov/forms-pubs/about-form-8824)',
      ],
      relatedTitle: '相关 1031 与估值工具',
      relatedCalculators: [
        { title: '1031 Exchange 延税计算器', slug: '1031-exchange' },
        { title: 'Cap Rate 资本化率计算器', slug: 'cap-rate' },
        { title: 'Deal Analyzer 综合分析器', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'cap-rate-and-dscr-by-property-type',
        title: '分商业地产类型的 Cap Rate、DSCR 与 LTV 承销基准对比',
        description: '横向对比多户住宅、工业仓储、商业零售与自助仓储的利差及 $3.0M 贷款定额约束。',
        badge: '业态基准',
        readTime: '7 分钟阅读',
      },
      {
        slug: 'agency-vs-bank-commercial-mortgages',
        title: 'Agency 机构贷款（GSE）vs. 商业银行按揭全维对比',
        description: '30 年无追索机构贷与 25 年银行贷款在 $2.8M 公寓案例上的 DSCR 与回报差异。',
        badge: '融资策略',
        readTime: '7 分钟阅读',
      },
      {
        slug: '1031-exchange-boot-and-timeline-case-study',
        title: 'IRS 1031 置换实战案例：Boot 计算与 45/180 天规则',
        description: '$1.8M 商业出售案对比全额延税与 $50k Cash Boot + $80k Mortgage Boot。',
        badge: '税务递延',
        readTime: '7 分钟阅读',
      },
    ],
  },
  es: {
    propertyTypeBenchmarksGuide: {
      metaTitle: 'Cap Rate, DSCR y LTV por Tipo de Inmueble | CRE',
      metaDescription:
        'Compare umbrales de suscripción en multifamiliar, industrial, comercial minorista y autoalmacenamiento: diferenciales Cap Rate, DSCR, Debt Yield y LTV.',
      h1: 'Referencias de Cap Rate, DSCR y LTV por Tipo de Propiedad Comercial',
      subtitle:
        'Cómo varían los diferenciales frente al Tesoro a 10 años, la cobertura DSCR exigida y el límite de crédito en cuatro sectores CRE.',
      sections: [
        {
          title: '1. Por qué Cambian los Umbrales Según el Sector',
          content:
            'Los bancos e inversionistas institucionales no aplican el mismo DSCR o Cap Rate a todos los activos. Un **1.20x DSCR** aceptable en un edificio residencial multifamiliar puede ser rechazado en un local comercial o nave industrial de un solo inquilino debido a la concentración de contratos y los costos de adecuación (TI/LC).\n\n' +
            'Además, el sector multifamiliar en EE. UU. cuenta con liquidez permanente de Freddie Mac Optigo y Fannie Mae, lo que comprime los Cap Rates y permite mayor apalancamiento.',
        },
        {
          title: '2. Matriz Comparativa de los Cuatro Sectores',
          content:
            '| Tipo de Propiedad | Diferencial vs. Bono 10A EE. UU. | DSCR Mínimo Típico | LTV Máximo Típico | Debt Yield Mínimo | Enfoque Principal |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Multifamiliar (Clase B/C)** | +150 a +275 pb | **1.20x – 1.25x** | **70% – 75%** | **8.5% – 9.5%** | Cobranza T-12, reevaluación predial, reservas |\n' +
            '| **Industrial / Logístico** | +175 a +300 pb | **1.25x – 1.30x** | **65% – 70%** | **9.0% – 10.0%** | Solvencia del inquilino, plazo remanente (WALT) |\n' +
            '| **Retail / NNN** | +225 a +350 pb | **1.25x – 1.35x** | **60% – 70%** | **9.5% – 11.0%** | Cláusulas de co-ocupación, reservas TI/LC |\n' +
            '| **Autoalmacenamiento** | +200 a +325 pb | **1.25x – 1.35x** | **65% – 70%** | **9.5% – 10.5%** | Volatilidad de tarifas mensuales y oferta local |\n\n' +
            'Pruebe cada sector en nuestras calculadoras especializadas de [Cap Rate Multifamiliar](https://crecalculators.com/es/calculators/multifamily-cap-rate/), [Industrial](https://crecalculators.com/es/calculators/industrial-cap-rate/), [NNN](https://crecalculators.com/es/calculators/nnn-lease-cap-rate/) y [Autoalmacenamiento](https://crecalculators.com/es/calculators/self-storage-cap-rate/).',
        },
        {
          title: '3. Caso Comparativo de Dimensionamiento ($3,000,000 / $210,000 NOI)',
          content:
            'Con un precio de **$3,000,000** y **$210,000** de NOI (**7.00%** Cap Rate) financiado al **6.75%** a 25 años (constante anual **8.291%**):\n\n' +
            '- **Multifamiliar (75% LTV / 1.25x DSCR / 9.0% DY):** El límite por DSCR restringe el préstamo a **$2,026,294** (`$223,706` por debajo del 75% LTV).\n' +
            '- **Industrial (70% LTV / 1.25x DSCR / 9.5% DY):** El DSCR vuelve a limitar el crédito en **$2,026,294**.\n' +
            '- **Retail y Autoalmacenamiento (65% LTV / 1.30x DSCR):** El DSCR de 1.30x limita el préstamo máximo a **$1,948,359**.\n\n' +
            'Nota regional: Estos diferenciales frente al Tesoro de EE. UU. y umbrales DSCR en USD reflejan prácticas bancarias norteamericanas; en mercados de España o Latinoamérica deben ajustarse a la tasa libre de riesgo local y a la moneda del crédito.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Por qué el sector multifamiliar opera con Cap Rates más bajos que el comercial minorista?',
          answer: 'Porque diversifica el ingreso entre decenas de viviendas y dispone de liquidez institucional de Freddie Mac y Fannie Mae.',
        },
        {
          question: '¿Qué restricción suele limitar primero el préstamo en un Cap Rate del 7.00%?',
          answer: 'Con tasas de interés cercanas al 6.50%–7.00%, el DSCR mínimo (1.25x–1.30x) casi siempre limita antes que el LTV máximo.',
        },
      ],
      dataSourcesTitle: 'Fuentes y Referencias',
      dataSources: [
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
        'Freddie Mac Optigo Multifamily Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora Cap Rate Multifamiliar', slug: 'multifamily-cap-rate' },
        { title: 'Calculadora Cap Rate Industrial', slug: 'industrial-cap-rate' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    agencyVsBankMortgagesGuide: {
      metaTitle: 'Préstamos Agencias GSE vs. Banca Comercial | CRE',
      metaDescription:
        'Compare financiamiento GSE a 30 años sin recurso frente a préstamos bancarios a 25 años en un activo de $2.8M ($227,200 NOI): DSCR, flujo y prepago.',
      h1: 'Financiamiento de Agencias GSE vs. Banca Comercial: Comparativa Completa',
      subtitle:
        'Análisis cuantitativo de amortización a 30 años frente a 25 años, recurso personal y penalizaciones por prepago sobre nuestro edificio de $2,800,000.',
      sections: [
        {
          title: '1. Dos Canales Distintos para Activos Multifamiliares',
          content:
            'Al financiar edificios multifamiliares estabilizados en EE. UU., los compradores suelen comparar entre **Agencias GSE (Freddie Mac Optigo® / Fannie Mae)** —que ofrecen préstamos **sin recurso personal** y amortización a **30 años**— y **bancos regionales**, que otorgan créditos en balance a **20–25 años** con garantía personal y prepago escalonado.',
        },
        {
          title: '2. Impacto Cuantitativo sobre $2,800,000 ($227,200 NOI)',
          content:
            'Con un préstamo idéntico de **$2,100,000** al **6.50%** y **$756,000** de efectivo invertido:\n\n' +
            '| Métrica | Banco Regional (25 Años, 6.50%) | Agencias GSE (30 Años, 6.50%) | Diferencia |\n' +
            '|---|---|---|---|\n' +
            '| **Cuota Mensual** | `$14,179.35` | `$13,273.43` | **−$905.92 / mes** |\n' +
            '| **Servicio Anual (ADS)** | `$170,152` | `$159,281` | **−$10,871 / año** |\n' +
            '| **DSCR** | **1.34x** | **1.43x** | **+0.09x** |\n' +
            '| **Flujo Antes de Impuestos** | `$57,048` | `$67,919` | **+$10,871 / año** |\n' +
            '| **Retorno sobre Efectivo (Año 1)** | **7.55%** | **8.98%** | **+143 pb** |\n\n' +
            'Simule ambos plazos en nuestra [Calculadora de Préstamo Comercial](https://crecalculators.com/es/calculators/loan-payment/) y [Calculadora de Hipoteca Multifamiliar](https://crecalculators.com/es/calculators/apartment-building-mortgage/).',
        },
        {
          title: '3. Recurso, Prepago y Criterio de Selección',
          content:
            'Los préstamos bancarios facilitan salidas tempranas (años 2–4) con penalizaciones simples (`3%-2%-1%`), mientras que los préstamos GSE brillan en tenencias de 7–10 años donde el financiamiento sin recurso y la amortización a 30 años maximizan el DSCR.\n\n' +
            'Nota regional: Los programas Freddie Mac y Fannie Mae aplican exclusivamente a inmuebles multifamiliares ubicados en Estados Unidos; en España o Latinoamérica los plazos habituales de banca comercial oscilan entre 10 y 20 años.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Cuánto mejora el DSCR pasar de 25 a 30 años de amortización al 6.50%?',
          answer: 'En un préstamo de $2,100,000 con $227,200 de NOI, la amortización a 30 años reduce el pago anual en $10,871 y eleva el DSCR de 1.34x a 1.43x.',
        },
        {
          question: '¿Cuándo conviene más un banco regional que un préstamo GSE?',
          answer: 'En préstamos menores a $1.0M–$1.5M, proyectos en renovación con ocupación inferior al 90% o ventas previstas en 2 a 4 años.',
        },
      ],
      dataSourcesTitle: 'Fuentes y Referencias',
      dataSources: [
        'Freddie Mac Optigo® Multifamily Term Sheet (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Hipoteca para Edificios Multifamiliares', slug: 'apartment-building-mortgage' },
        { title: 'Calculadora de Préstamo Comercial', slug: 'loan-payment' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    exchange1031BootCaseStudyGuide: {
      metaTitle: 'Caso Práctico 1031 Exchange: Boot y 45/180 Días | CRE',
      metaDescription:
        'Ejemplo numérico completo de intercambio Sección 1031 del IRS: venta de $1.8M, deuda de $780k, cálculo de Cash Boot y Mortgage Boot y plazos 45/180.',
      h1: 'Caso Práctico de Intercambio 1031: Cálculo de Boot y Plazos de 45/180 Días',
      subtitle:
        'Comparativa entre diferimiento total y exposición a Boot gravable tras una venta comercial de $1,800,000 en Estados Unidos.',
      sections: [
        {
          title: '1. Las Dos Reglas de Oro del Diferimiento Total',
          content:
            'Según la [guía del IRS sobre Sección 1031](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips), para diferir el 100% de la ganancia de capital debe comprar por un valor neto igual o superior y reemplazar tanto el efectivo neto en custodia del Intermediario Calificado (QI) como la deuda hipotecaria cancelada.',
        },
        {
          title: '2. Venta Inicial ($1,800,000) vs. Dos Escenarios de Reemplazo',
          content:
            'Partiendo de una venta de **$1,800,000** (`−$108,000` gastos = **$1,692,000** valor neto; `$780,000` hipoteca pagada; **$912,000** efectivo neto al QI; ganancia realizada de **$642,000**):\n\n' +
            '| Concepto | Escenario A: Diferimiento Total | Escenario B: Con Boot Gravable |\n' +
            '|---|---|---|\n' +
            '| **Precio de Reemplazo** | **$2,400,000** | **$1,562,000** |\n' +
            '| **Efectivo del QI Aplicado** | `$912,000` | `$862,000` (`$50,000` retirados) |\n' +
            '| **Nueva Hipoteca** | `$1,488,000` | `$700,000` |\n' +
            '| **Cash Boot / Mortgage Boot** | `$0` / `$0` | `$50,000` / `$80,000` |\n' +
            '| **Total Boot Gravable** | **$0** | **$130,000** |\n\n' +
            'Verifique sus propios números en la [Calculadora de Intercambio 1031](https://crecalculators.com/es/calculators/1031-exchange/).',
        },
        {
          title: '3. Calendario Estricto de 45 y 180 Días',
          content:
            'Ambos plazos corren simultáneamente en días calendario desde el cierre de la venta (Día 0), sin prórroga por festivos ni fines de semana: identificación escrita hasta el **Día 45** (regla de 3 propiedades o 200%) y escrituración hasta el **Día 180** (o fecha de declaración fiscal, lo que ocurra primero).\n\n' +
            'Nota regional: La Sección 1031 aplica exclusivamente a bienes raíces situados en Estados Unidos bajo el Código Tributario del IRS.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          question: '¿Puedo compensar el Mortgage Boot aportando efectivo propio?',
          answer: 'Sí. El efectivo adicional aportado al cierre compensa dólar por dólar una hipoteca menor, pero una hipoteca mayor no compensa efectivo retirado (Cash Boot).',
        },
        {
          question: '¿Los plazos de 45 y 180 días se suman o corren en paralelo?',
          answer: 'Corren en paralelo desde el Día 0, por lo que tras el Día 45 quedan 135 días calendario hasta el Día 180.',
        },
      ],
      dataSourcesTitle: 'Referencias Fiscales Oficiales',
      dataSources: [
        'IRS Like-Kind Exchanges — Real Estate Tax Tips (https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
        'IRS Form 8824 Instructions (https://www.irs.gov/forms-pubs/about-form-8824)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora 1031 Exchange', slug: '1031-exchange' },
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'cap-rate-and-dscr-by-property-type',
        title: 'Referencias de Cap Rate, DSCR y LTV por Tipo de Propiedad',
        description: 'Comparativa multifamiliar, industrial, retail y autoalmacenamiento sobre un caso de $3.0M.',
        badge: 'Referencias',
        readTime: '6 min de lectura',
      },
      {
        slug: 'agency-vs-bank-commercial-mortgages',
        title: 'Financiamiento de Agencias GSE vs. Banca Comercial',
        description: 'Impacto de 30 años vs. 25 años en DSCR y retorno sobre efectivo en $2.8M.',
        badge: 'Financiamiento',
        readTime: '6 min de lectura',
      },
      {
        slug: '1031-exchange-boot-and-timeline-case-study',
        title: 'Caso Práctico 1031 Exchange: Boot y Plazos 45/180 Días',
        description: 'Venta de $1.8M contrastando diferimiento total frente a $130k de Boot gravable.',
        badge: 'Fiscalidad EE. UU.',
        readTime: '6 min de lectura',
      },
    ],
  },
  pt: {
    propertyTypeBenchmarksGuide: {
      metaTitle: 'Cap Rate, DSCR e LTV por Tipo de Imóvel | CRE',
      metaDescription:
        'Compare parâmetros de subscrição em multifamiliar, logístico, varejo e self-storage: spreads de Cap Rate, DSCR mínimo, Debt Yield e LTV.',
      h1: 'Parâmetros de Cap Rate, DSCR e LTV por Tipo de Imóvel Comercial',
      subtitle:
        'Como variam os spreads sobre o Tesouro de 10 anos dos EUA, a cobertura DSCR exigida e os limites de crédito entre quatro setores CRE.',
      sections: [
        {
          title: '1. Por que os Limites Variam Entre Setores',
          content:
            'Bancos comerciais e investidores institucionais não aplicam o mesmo DSCR ou Cap Rate a todos os imóveis. Um **1.20x DSCR** aceito em um edifício residencial multifamiliar pode ser recusado em um galpão logístico ou loja de varejo de inquilino único devido à concentração de receita e custos de adequação (TI/LC).\n\n' +
            'Além disso, o setor multifamiliar nos EUA conta com liquidez permanente das Agências GSE (Freddie Mac Optigo e Fannie Mae), comprimindo o Cap Rate e ampliando a alavancagem.',
        },
        {
          title: '2. Matriz Comparativa dos Quatro Setores',
          content:
            '| Tipo de Imóvel | Spread sobre Tesouro 10A EUA | DSCR Mínimo Típico | LTV Máximo Típico | Debt Yield Mínimo | Foco da Análise |\n' +
            '|---|---|---|---|---|---|\n' +
            '| **Multifamiliar (Classe B/C)** | +150 a +275 bps | **1.20x – 1.25x** | **70% – 75%** | **8.5% – 9.5%** | Recebimentos T-12, reavaliação predial, reservas |\n' +
            '| **Industrial / Logístico** | +175 a +300 bps | **1.25x – 1.30x** | **65% – 70%** | **9.0% – 10.0%** | Crédito do inquilino, prazo remanescente (WALT) |\n' +
            '| **Varejo / NNN** | +225 a +350 bps | **1.25x – 1.35x** | **60% – 70%** | **9.5% – 11.0%** | Cláusulas de co-locação, reservas TI/LC |\n' +
            '| **Self-Storage** | +200 a +325 bps | **1.25x – 1.35x** | **65% – 70%** | **9.5% – 10.5%** | Volatilidade de diárias mensais e oferta local |\n\n' +
            'Teste cada setor em nossas calculadoras dedicadas de [Cap Rate Multifamiliar](https://crecalculators.com/pt/calculators/multifamily-cap-rate/), [Industrial](https://crecalculators.com/pt/calculators/industrial-cap-rate/), [NNN](https://crecalculators.com/pt/calculators/nnn-lease-cap-rate/) e [Self-Storage](https://crecalculators.com/pt/calculators/self-storage-cap-rate/).',
        },
        {
          title: '3. Simulação de Dimensionamento ($3,000,000 / $210,000 NOI)',
          content:
            'Considerando compra de **$3,000,000** e NOI anual de **$210,000** (**7.00%** Cap Rate) financiado a **6.75%** em 25 anos (constante anual **8.291%**):\n\n' +
            '- **Multifamiliar (75% LTV / 1.25x DSCR / 9.0% DY):** O limite por DSCR restringe o empréstimo a **$2,026,294** (`$223,706` abaixo de 75% LTV).\n' +
            '- **Industrial (70% LTV / 1.25x DSCR / 9.5% DY):** O DSCR novamente limita o crédito em **$2,026,294**.\n' +
            '- **Varejo e Self-Storage (65% LTV / 1.30x DSCR):** O DSCR de 1.30x fixa o teto em **$1,948,359**.\n\n' +
            'Nota regional: Os spreads sobre o Tesouro norte-americano e limites de DSCR em USD refletem práticas bancárias dos EUA; operações no Brasil ou em Portugal devem ajustar o custo de captação à taxa básica e à moeda local.',
        },
      ],
      faqTitle: 'Dúvidas Frequentes',
      faqs: [
        {
          question: 'Por que o setor multifamiliar negocia a Cap Rates menores que o varejo?',
          answer: 'Porque a receita é pulverizada entre dezenas de famílias e conta com liquidez institucional de Freddie Mac e Fannie Mae.',
        },
        {
          question: 'Qual restrição costuma limitar o financiamento primeiro em um Cap Rate de 7,00%?',
          answer: 'Com juros próximos de 6,50%–7,00%, o DSCR mínimo (1.25x–1.30x) quase sempre limita antes do teto de 70%–75% LTV.',
        },
      ],
      dataSourcesTitle: 'Fontes e Referências',
      dataSources: [
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
        'OCC Comptroller’s Handbook: Commercial Real Estate Lending (https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)',
        'Freddie Mac Optigo Multifamily Guidelines (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora Cap Rate Multifamiliar', slug: 'multifamily-cap-rate' },
        { title: 'Calculadora Cap Rate Industrial', slug: 'industrial-cap-rate' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    agencyVsBankMortgagesGuide: {
      metaTitle: 'Financiamento Agências GSE vs. Bancos Comerciais | CRE',
      metaDescription:
        'Compare crédito GSE de 30 anos sem recurso pessoal contra empréstimos bancários de 25 anos em um ativo de $2,8M ($227,200 NOI): DSCR e retorno em caixa.',
      h1: 'Financiamento de Agências GSE vs. Bancos Comerciais: Comparativo Completo',
      subtitle:
        'Análise quantitativa de amortização em 30 anos contra 25 anos, garantia pessoal e multas de pré-pagamento sobre nosso edifício de $2,800,000.',
      sections: [
        {
          title: '1. Dois Canais Distintos para Imóveis Multifamiliares',
          content:
            'Ao financiar edifícios multifamiliares estabilizados nos EUA, compradores costumam escolher entre **Agências GSE (Freddie Mac Optigo® / Fannie Mae)** — que oferecem crédito **sem recurso pessoal** e amortização em **30 anos** — e **bancos regionais**, que financiam em balanço por **20–25 anos** com garantia pessoal e pré-pagamento escalonado.',
        },
        {
          title: '2. Impacto Quantitativo sobre $2,800,000 ($227,200 NOI)',
          content:
            'Mantendo o empréstimo idêntico de **$2,100,000** a **6.50%** e **$756,000** de caixa investido:\n\n' +
            '| Métrica | Banco Regional (25 Anos, 6.50%) | Agências GSE (30 Anos, 6.50%) | Diferença |\n' +
            '|---|---|---|---|\n' +
            '| **Parcela Mensal** | `$14,179.35` | `$13,273.43` | **−$905.92 / mês** |\n' +
            '| **Serviço Anual (ADS)** | `$170,152` | `$159,281` | **−$10,871 / ano** |\n' +
            '| **DSCR** | **1.34x** | **1.43x** | **+0.09x** |\n' +
            '| **Fluxo Antes dos Impostos** | `$57,048` | `$67,919` | **+$10,871 / ano** |\n' +
            '| **Retorno sobre Caixa (Ano 1)** | **7.55%** | **8.98%** | **+143 bps** |\n\n' +
            'Simule ambos os prazos em nossa [Calculadora de Financiamento Comercial](https://crecalculators.com/pt/calculators/loan-payment/) e [Calculadora de Hipoteca Multifamiliar](https://crecalculators.com/pt/calculators/apartment-building-mortgage/).',
        },
        {
          title: '3. Garantia, Pré-Pagamento e Critério de Escolha',
          content:
            'Empréstimos bancários facilitam saídas antecipadas (anos 2–4) com multas simples (`3%-2%-1%`), enquanto linhas GSE se destacam em posses de 7–10 anos onde a proteção sem recurso e os 30 anos de amortização maximizam o DSCR.\n\n' +
            'Nota regional: Os programas Freddie Mac e Fannie Mae aplicam-se exclusivamente a imóveis multifamiliares nos Estados Unidos; no Brasil ou em Portugal, prazos usuais de crédito comercial variam entre 10 e 20 anos.',
        },
      ],
      faqTitle: 'Dúvidas Frequentes',
      faqs: [
        {
          question: 'Quanto a amortização em 30 anos melhora o DSCR frente a 25 anos a 6,50%?',
          answer: 'Em um financiamento de $2,100,000 com $227,200 de NOI, o prazo de 30 anos reduz a parcela anual em $10,871 e eleva o DSCR de 1.34x para 1.43x.',
        },
        {
          question: 'Quando um banco regional supera o financiamento GSE?',
          answer: 'Em operações abaixo de $1,0M–$1,5M, imóveis em reforma com ocupação abaixo de 90% ou venda planejada em 2 a 4 anos.',
        },
      ],
      dataSourcesTitle: 'Fontes e Referências',
      dataSources: [
        'Freddie Mac Optigo® Multifamily Term Sheet (https://mf.freddiemac.com/docs/product/fixed_rate.pdf)',
        'Federal Reserve Statistical Release H.15 (https://www.federalreserve.gov/releases/h15/)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Hipoteca para Edifícios Multifamiliares', slug: 'apartment-building-mortgage' },
        { title: 'Calculadora de Financiamento Comercial', slug: 'loan-payment' },
        { title: 'Calculadora de DSCR', slug: 'dscr' },
      ],
    },
    exchange1031BootCaseStudyGuide: {
      metaTitle: 'Estudo de Caso 1031 Exchange: Boot e 45/180 Dias | CRE',
      metaDescription:
        'Exemplo numérico completo de troca Seção 1031 do IRS: venda de $1,8M, dívida de $780k, cálculo de Cash Boot e Mortgage Boot e prazos de 45/180 dias.',
      h1: 'Estudo de Caso 1031 Exchange: Cálculo de Boot e Prazos de 45/180 Dias',
      subtitle:
        'Comparando diferimento integral e exposição a Boot tributável após uma venda comercial de $1,800,000 nos Estados Unidos.',
      sections: [
        {
          title: '1. As Duas Regras de Ouro do Diferimento Total',
          content:
            'Conforme a [orientação do IRS sobre a Seção 1031](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips), para diferir 100% do ganho de capital é obrigatório comprar por valor líquido igual ou superior e reinvestir tanto o caixa sob custódia do Intermediário Qualificado (QI) quanto a dívida quitada.',
        },
        {
          title: '2. Venda Inicial ($1,800,000) vs. Dois Cenários de Reposição',
          content:
            'Partindo de venda de **$1,800,000** (`−$108,000` despesas = **$1,692,000** valor líquido; `$780,000` dívida quitada; **$912,000** caixa ao QI; ganho realizado de **$642,000**):\n\n' +
            '| Item | Cenário A: Diferimento Total | Cenário B: Com Boot Tributável |\n' +
            '|---|---|---|\n' +
            '| **Preço de Reposição** | **$2,400,000** | **$1,562,000** |\n' +
            '| **Caixa do QI Aplicado** | `$912,000` | `$862,000` (`$50,000` retidos) |\n' +
            '| **Nova Hipoteca** | `$1,488,000` | `$700,000` |\n' +
            '| **Cash Boot / Mortgage Boot** | `$0` / `$0` | `$50,000` / `$80,000` |\n' +
            '| **Total Boot Tributável** | **$0** | **$130,000** |\n\n' +
            'Simule seus próprios valores na [Calculadora 1031 Exchange](https://crecalculators.com/pt/calculators/1031-exchange/).',
        },
        {
          title: '3. Calendário Rígido de 45 e 180 Dias',
          content:
            'Ambos os prazos correm simultaneamente em dias corridos a partir do fechamento da venda (Dia 0), sem prorrogação por feriados: indicação por escrito até o **Dia 45** (regra dos 3 imóveis ou 200%) e escritura até o **Dia 180** (ou prazo da declaração de imposto, o que ocorrer primeiro).\n\n' +
            'Nota regional: A Seção 1031 aplica-se exclusivamente a imóveis localizados nos Estados Unidos sob o Código Tributário do IRS.',
        },
      ],
      faqTitle: 'Dúvidas Frequentes',
      faqs: [
        {
          question: 'Posso compensar o Mortgage Boot aportando caixa próprio?',
          answer: 'Sim. Caixa adicional aportado no fechamento compensa dólar por dólar uma hipoteca menor, mas uma hipoteca maior não compensa caixa retido (Cash Boot).',
        },
        {
          question: 'Os prazos de 45 e 180 dias são somados ou simultâneos?',
          answer: 'Simultâneos a partir do Dia 0; após o Dia 45 restam 135 dias corridos até o Dia 180.',
        },
      ],
      dataSourcesTitle: 'Referências Fiscais Oficiais',
      dataSources: [
        'IRS Like-Kind Exchanges — Real Estate Tax Tips (https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
        'IRS Form 8824 Instructions (https://www.irs.gov/forms-pubs/about-form-8824)',
      ],
      relatedTitle: 'Calculadoras Relacionadas',
      relatedCalculators: [
        { title: 'Calculadora 1031 Exchange', slug: '1031-exchange' },
        { title: 'Calculadora de Cap Rate', slug: 'cap-rate' },
        { title: 'Deal Analyzer Completo', slug: 'deal-analyzer' },
      ],
    },
    hubItems: [
      {
        slug: 'cap-rate-and-dscr-by-property-type',
        title: 'Parâmetros de Cap Rate, DSCR e LTV por Tipo de Imóvel',
        description: 'Comparativo multifamiliar, industrial, varejo e self-storage em simulação de $3,0M.',
        badge: 'Parâmetros',
        readTime: '6 min de leitura',
      },
      {
        slug: 'agency-vs-bank-commercial-mortgages',
        title: 'Financiamento de Agências GSE vs. Bancos Comerciais',
        description: 'Impacto de 30 anos contra 25 anos no DSCR e retorno sobre caixa em $2,8M.',
        badge: 'Financiamento',
        readTime: '6 min de leitura',
      },
      {
        slug: '1031-exchange-boot-and-timeline-case-study',
        title: 'Estudo de Caso 1031 Exchange: Boot e Prazos 45/180 Dias',
        description: 'Venda de $1,8M comparando diferimento total e $130k de Boot tributável.',
        badge: 'Tributação EUA',
        readTime: '6 min de leitura',
      },
    ],
  },
};
