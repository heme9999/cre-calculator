import { ArticleGuideContent } from './types';

export interface NewGuidesBundle {
  dscrCompleteGuide: ArticleGuideContent;
  loanAmortizationGuide: ArticleGuideContent;
  cashOnCashVsIrrGuide: ArticleGuideContent;
  buyVsLeaseGuide: ArticleGuideContent;
  creUnderwritingChecklistGuide: ArticleGuideContent;
}

export const enNewGuides: NewGuidesBundle = {
  dscrCompleteGuide: {
    metaTitle: "Complete Guide to DSCR (Debt Service Coverage Ratio)",
    metaDescription: "Master DSCR in commercial real estate: formula, lender thresholds by property type, worked examples, and ways to boost coverage.",
    h1: "The Complete Guide to DSCR (Debt Service Coverage Ratio)",
    subtitle: "If you are buying your first commercial property, one number will decide whether a lender says yes: the debt service coverage ratio, or DSCR. It is the first test most commercial lenders run, and it often matters more than the purchase price, the down payment, or even your credit. This guide explains what DSCR is, how to calculate it, what lenders actually look for, and how to improve it \u2014 with real numbers at every step.",
    disclaimer: "The figures and examples in this guide are estimates for educational purposes only and are not tax, legal, or lending advice; loan terms, thresholds, and requirements vary by lender, property, and market, so confirm the terms that apply to your deal with your lender and your own advisors before making any investment decision.",
    sections: [
      {
        title: "What Is DSCR?",
        content: "DSCR measures whether a property earns enough to pay its mortgage. It compares the property's net operating income (NOI) with its annual debt service \u2014 the total principal and interest payments due on the loan over a year.\n\n**DSCR = Net Operating Income \u00f7 Annual Debt Service**\n\nA DSCR of 1.25x means the property produces $1.25 of operating income for every $1.00 of loan payments. A DSCR of 1.00x means the property earns exactly enough to cover the mortgage, with nothing left over. Below 1.00x, the property does not earn enough from operations to pay its own loan.\n\nTwo inputs matter, and both are easy to get wrong:\n\n- **Net operating income (NOI)** is the property's income after operating expenses \u2014 property taxes, insurance, maintenance, management, and utilities \u2014 but before mortgage payments, income tax, and depreciation. It is not gross rent. If you are unsure how NOI is built, start with our [NOI calculator](https://crecalculators.com/en/calculators/noi/).\n- **Annual debt service** is the full year's mortgage payments: principal plus interest. If your loan has a monthly payment, multiply it by 12. Do not use a monthly payment against annual income, or the ratio will look twelve times better than it is.\n\nLenders care about DSCR because it is a cushion. If a tenant leaves, a roof needs replacing, or rents soften, the cushion is what keeps the loan payments coming. The bigger the cushion, the safer the loan looks to the lender.",
      },
      {
        title: "How to Calculate DSCR: A Worked Example",
        content: "Take a 20-unit apartment building. Here is the calculation, step by step.\n\n**Step 1: Gross potential rental income.**\n20 units \u00d7 $1,500 per month \u00d7 12 months = $360,000 per year.\n\n**Step 2: Subtract a vacancy allowance.**\nNot every unit is full every month. At a 5% vacancy allowance: $360,000 \u00d7 5% = $18,000. Effective gross income is $360,000 \u2212 $18,000 = $342,000.\n\n**Step 3: Subtract operating expenses.**\nSuppose annual operating expenses total $92,000: property tax $28,000, insurance $12,000, maintenance and repairs $18,000, property management $20,000, and utilities $14,000.\n\n**Step 4: Net operating income.**\n$342,000 \u2212 $92,000 = **$250,000 NOI**.\n\n**Step 5: Annual debt service.**\nThe loan requires $15,000 a month, so annual debt service is $15,000 \u00d7 12 = **$180,000**.\n\n**Step 6: Divide.**\nDSCR = $250,000 \u00f7 $180,000 = **1.39x**.\n\nThat means the building produces $1.39 of operating income for every $1.00 of loan payments, leaving a $70,000 annual cushion ($250,000 \u2212 $180,000) before the mortgage is at risk.\n\nTwo quick sensitivity checks show why the cushion matters. If NOI fell 10% \u2014 say a few units sat empty \u2014 NOI would drop to $225,000, and DSCR would fall to $225,000 \u00f7 $180,000 = **1.25x**, right at the threshold many agency multifamily lenders require. And working backwards: if a lender required 1.25x, the most debt service this property could support would be $250,000 \u00f7 1.25 = **$200,000 a year**. The current $180,000 passes with $20,000 of headroom.\n\nTry your own numbers with our [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) \u2014 it runs the same calculation and shows how the ratio changes as income, expenses, or loan terms move.",
      },
      {
        title: "What DSCR Do Lenders Look For?",
        content: "There is no single required DSCR. The minimum depends on the property type, the lender, the market, and the strength of the borrower. But the ranges below are the ones lenders commonly work with for stabilized properties, and they are a good starting point for any first deal.\n\n| Property type | Illustrative screening DSCR |\n|---|---|\n| Multifamily (5+ units) | 1.20x\u20131.25x |\n| Industrial / warehouse | 1.20x\u20131.30x |\n| Retail | 1.25x\u20131.40x |\n| Office | 1.30x\u20131.45x |\n| Hospitality (hotels) | 1.40x\u20131.55x |\n\nMultifamily has the lowest floor because its income is spread across many units and demand is relatively steady. Office and hotels sit at the top because their income is more volatile \u2014 office leases roll over in large blocks, and hotel income can swing with the season and the economy.\n\nA few program benchmarks worth knowing:\n\n- **Agency multifamily ([Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)):** Institutional conventional multifamily term sheets list a minimum 1.25x amortizing DCR, which is why 1.25x is the benchmark you will hear most often in apartment deals.\n- **HUD / FHA insured multifamily ([HUD Section 207/223(f)](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f)):** Commonly modeled around 1.15x\u20131.20x in illustrative multifamily underwriting comparisons.\n- **[SBA 504 Loans](https://www.sba.gov/loans/504-loans/):** For owner-occupied commercial real estate (50/40/10 structure with ~10% borrower injection), participating lenders commonly screen around 1.15x\u20131.25x depending on borrower cash flow and property type.\n\nTreat every number above as a typical range, not a guarantee. A strong sponsor with a long track record can sometimes borrow at a lower DSCR; a weak market, a single-tenant property, or a loan with near-term lease expirations can push the requirement higher. The only number that matters for your deal is the one your lender quotes \u2014 confirm it before you go under contract.",
      },
      {
        title: "How Lenders Actually Use DSCR",
        content: "Knowing the formula is not the same as knowing how a lender applies it. Four things surprise first-time borrowers:\n\n**Lenders use their own NOI, not the seller's.** The seller's numbers are a starting point. An underwriter will strip out one-time income, apply a market vacancy rate instead of the seller's optimistic one, add a management fee even if you plan to self-manage, and deduct replacement reserves for roofs, appliances, and other capital items. The lender's NOI is almost always lower than the seller's \u2014 and the DSCR they calculate is lower too. Expect the gap and underwrite to the lender's version, not the marketing package.\n\n**DSCR and LTV are tested together.** A property can pass the loan-to-value test and still fail on cash flow. Lenders size the loan to whichever test produces the smaller number. If the value supports a $2.5 million loan but the DSCR only supports $2.2 million, the loan is $2.2 million.\n\n**Some lenders stress-test the ratio.** Instead of today's rate and occupancy, they may test DSCR at a higher interest rate, a higher vacancy rate, or both. A deal that passes at 1.30x today but only 1.10x under stress may still get a smaller loan or a higher rate.\n\n**DSCR is often a loan covenant, not just an approval test.** Many commercial mortgages require the borrower to maintain DSCR above a threshold \u2014 often 1.20x or 1.25x \u2014 tested quarterly for the life of the loan. Falling below it can be a technical default even if every payment was made on time, and can let the lender freeze distributions or demand a paydown. Check the covenant language before you sign, not after.\n\nOne more caution: interest-only periods make DSCR look better than it is, because the payment is lower while no principal is being repaid. Agency guidance generally requires DSCR to be calculated on the fully amortizing payment even during an interest-only period. If a deal only works on interest-only payments, it does not really work.",
      },
      {
        title: "How to Improve Your DSCR",
        content: "DSCR has only three levers: raise income, cut expenses, or reduce the debt service. Using the apartment building from the worked example \u2014 NOI $250,000, debt service $180,000, DSCR 1.39x \u2014 here is what each lever does.\n\n**Raise the income.** A $150-per-month rent increase across all 20 units adds $36,000 a year to gross income. After the 5% vacancy allowance, NOI rises by about $34,200, to roughly $284,000. DSCR becomes $284,200 \u00f7 $180,000 = **1.58x**. Rent increases are the most powerful lever, but only if the market supports them \u2014 check comparable rents before assuming the increase sticks, and remember a lender will want to see the higher rents actually collected before crediting them.\n\n**Cut operating expenses.** Reducing expenses by $12,000 a year \u2014 renegotiating insurance, cutting a wasteful service contract, fixing a leak that was driving up water bills \u2014 raises NOI to $262,000. DSCR becomes $262,000 \u00f7 $180,000 = **1.46x**. Expense cuts work immediately, but do not cut maintenance that protects the building's value; deferred maintenance shows up later as capital spending or lower rents.\n\n**Reduce the debt service.** A larger down payment means a smaller loan and a smaller payment. A longer amortization schedule spreads the same loan over more years and lowers the annual payment. Refinancing to a lower rate does the same. For example, if the monthly payment fell from $15,000 to $13,500, annual debt service would drop to $162,000, and DSCR would rise to $250,000 \u00f7 $162,000 = **1.54x**. The trade-off is real: longer amortization means slower equity build-up and more total interest paid, so weigh the higher DSCR against the long-term cost.\n\nThe honest version of \"improving DSCR\" is improving the property or the loan \u2014 not reworking the spreadsheet. Lenders underwrite to their own income assumptions, so a DSCR that only exists in your model will not survive their review.",
      },
      {
        title: "Common DSCR Mistakes",
        content: "First-time buyers make the same errors again and again. Avoid these six:\n\n1. **Using gross income instead of NOI.** Gross rent is not what services the loan. Subtract vacancy and operating expenses first, or the ratio is meaningless.\n2. **Forgetting replacement reserves.** Roofs, HVAC systems, and appliances wear out. Many lenders deduct a reserve \u2014 often a set amount per unit per year \u2014 before calculating NOI. A deal that ignores reserves overstates DSCR.\n3. **Trusting the seller's pro forma.** Seller projections assume full occupancy, no surprises, and the cheapest possible expenses. Underwrite to the trailing twelve months of actuals, then adjust for what you can verify.\n4. **Mixing monthly and annual figures.** The most common arithmetic error in DSCR is dividing annual NOI by a monthly payment. Keep both sides of the formula annual.\n5. **Ignoring the balloon payment.** Many commercial loans amortize over 25 or 30 years but come due in 5, 7, or 10 years. DSCR tells you whether you can make the monthly payments \u2014 it says nothing about whether you can refinance or repay the balloon when it comes due. Check the exit, not just the coverage.\n6. **Treating 1.25x as a universal pass mark.** It is a common floor for stabilized multifamily, not a rule for every property type, lender, or market. Office, retail, and hotels typically need more, and any lender can ask for more on a specific deal.",
      },
      {
        title: "DSCR vs. Other Metrics",
        content: "DSCR is one of several ratios lenders watch, and it answers a different question from each of the others:\n\n- **Loan-to-value (LTV)** asks how much of the property's value is borrowed. It is about the collateral; DSCR is about the cash flow.\n- **Debt yield** (NOI divided by the loan amount) is another cash-flow test, and some lenders prefer it because it does not depend on the interest rate or amortization schedule.\n- **Cash-on-cash return** measures the return on your equity \u2014 the cash left after debt service, divided by the cash you invested. DSCR tells you whether the loan is safe; cash-on-cash tells you whether the deal is worth it to you.\n- **Internal Rate of Return (IRR)** combines annual cash flows, principal paydown, and exit sale proceeds across the full hold; once DSCR clears the lender floor, test multi-year equity returns in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/).\n\nA good deal usually passes all of them. A deal that passes DSCR but fails debt yield, or passes LTV but fails DSCR, is a deal to look at more closely before committing.",
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        question: "What is a good DSCR for commercial real estate?",
        answer: "For most stabilized properties, 1.25x or higher is considered good \u2014 it means the property earns 25% more than its loan payments require. Multifamily deals often close at 1.20x\u20131.25x, while office, retail, and hotels typically need 1.30x or more. The right target depends on the property type, the lender, and the market.",
      },
      {
        question: "Can I get a loan with a DSCR below 1.00x?",
        answer: "Generally not for a stabilized property \u2014 a DSCR below 1.00x means the property cannot pay its own mortgage from operations. Exceptions exist for transitional deals, where a lender may accept a low starting DSCR if the borrower brings significant reserves, a strong business plan, and a credible path to higher income. Expect a smaller loan, a higher rate, and recourse in that case.",
      },
      {
        question: "Does DSCR use NOI or cash flow after taxes?",
        answer: "DSCR uses NOI: income after operating expenses, before mortgage payments, income tax, and depreciation. Some lenders go one step further and use net cash flow after replacement reserves, which produces a slightly lower \u2014 and stricter \u2014 ratio. Ask your lender which definition they use, because the same property can show two different DSCRs depending on the answer.",
      },
      {
        question: "Why is my lender's DSCR lower than the one I calculated?",
        answer: "Because the lender underwrites NOI differently: they apply their own vacancy assumption, add a management fee, deduct replacement reserves, and remove one-time income the seller included. Each adjustment lowers NOI and therefore lowers DSCR. Run your own numbers with conservative assumptions before you submit them, and the gap will be smaller.",
      },
      {
        question: "How do lenders calculate DSCR on an interest-only commercial loan?",
        answer: "Institutional lenders generally size the loan using the full amortizing principal-and-interest payment rather than the lower interest-only payment, as documented in the [Freddie Mac Optigo® Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)."
      },
    ],
    dataSourcesTitle: 'References & Institutional Sources',
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR, 75%–80% max LTV, and up to 30-year amortization.", "HUD Multifamily, [Section 207/223(f) Mortgage Insurance](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f) — multifamily acquisition and refinancing program overview.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — supervisory DSCR underwriting and stress testing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — owner-occupied CRE 50/40/10 financing structure."],
    relatedTitle: 'Related CRE Underwriting Calculators',
    relatedCalculators: [{"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Debt Yield Calculator", "slug": "debt-yield"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  loanAmortizationGuide: {
    metaTitle: "Loan Amortization & Balloon Loans: Schedule & Refinance",
    metaDescription: "Understand commercial loan amortization schedules, balloon payments, prepayment penalties, and refinance timing with step-by-step arithmetic.",
    h1: "Loan Amortization and Balloon Loans: How to Read the Table, Plan for the Balloon, and Time a Refinance",
    subtitle: "If you are buying your first commercial property, the loan paperwork will throw two different clocks at you: the loan term and the amortization period. They sound like the same thing. They are not \u2014 and the gap between them is where the balloon payment lives. This guide explains how amortization works, how to read the table your lender sends you, what happens when a balloon comes due, and when to start planning a refinance. Every number below comes from one worked example, so you can follow the math and run your own figures through our [Commercial Loan Calculator](https://crecalculators.com/en/calculators/loan-payment/).",
    disclaimer: "The figures and examples in this guide are estimates for education only, based on the assumptions stated in the text. They are not tax, legal, or lending advice, and actual loan terms \u2014 including rates, amortization periods, prepayment penalties, and refinance requirements \u2014 vary by lender, program, property, and market conditions. Confirm all terms with your lender and your own advisors before making a decision.",
    sections: [
      {
        title: "Amortization vs. loan term: the two numbers that matter",
        content: "**Amortization** is the schedule your monthly payment is calculated against. **Loan term** is how long the agreement actually lasts before the lender wants its money back. On a home loan the two usually match: borrow over 30 years, repay over 30 years, and the balance hits zero on the last payment. Commercial lending usually separates them.\n\nA typical conventional commercial mortgage runs a term of 5 to 10 years, with payments calculated as though the loan lasted 20 to 25 years. Because the amortization schedule runs longer than the term, only a small part of the principal is paid off by the time the term ends \u2014 and the rest comes due in one lump sum. That lump sum is the **balloon payment**.\n\nLenders write loans this way because a shorter term lets them reprice the risk and re-underwrite the property every few years instead of locking in a rate for decades. Borrowers accept it because the longer amortization keeps the monthly payment lower, which keeps cash flow \u2014 and the debt service coverage ratio \u2014 healthier in the early years. The trade is that the debt is not gone when the term ends: you refinance it, sell the property, or pay it off.\n\nOne exception: SBA-backed loans can amortize fully over up to 25 years with no balloon.",
      },
      {
        title: "How to read an amortization table",
        content: "An amortization table has one row per monthly payment, and every row has the same four numbers:\n\n- **Payment** \u2014 the same every month on a fixed-rate loan.\n- **Interest** \u2014 the current balance multiplied by the monthly interest rate.\n- **Principal** \u2014 whatever is left of the payment after interest.\n- **Remaining balance** \u2014 the old balance minus the principal portion.\n\nThe pattern to look for: the payment never changes, but the split inside it does. Early on almost everything goes to interest, because the balance is at its largest. As the balance falls, the interest portion shrinks and the principal portion grows \u2014 the same payment, gradually buying more principal each month.\n\nHere are the first three months of the worked example below ($1,800,000 at 6.75%, 25-year amortization; monthly rate 6.75% \u00f7 12 = 0.5625%).\n\n| Month | Payment | Interest | Principal | Balance |\n|---:|---:|---:|---:|---:|\n| 1 | $12,436.41 | $10,125.00 | $2,311.41 | $1,797,688.59 |\n| 2 | $12,436.41 | $10,112.00 | $2,324.41 | $1,795,364.18 |\n| 3 | $12,436.41 | $10,098.92 | $2,337.48 | $1,793,026.70 |\n\nCheck the first row yourself: month 1 interest is $1,800,000 \u00d7 0.005625 = $10,125.00. The principal portion is $12,436.41 \u2212 $10,125.00 = $2,311.41, and the balance falls to $1,800,000 \u2212 $2,311.41 = $1,797,688.59. In month 2 the interest is calculated on that smaller balance, so it drops to $10,112.00 and the principal portion rises to $2,324.41. The principal portion grows by only about $13 a month at first \u2014 that slow start is why so little of the loan is repaid in the early years.",
      },
      {
        title: "Worked example: a $1,800,000 loan at 6.75%",
        content: "Suppose you buy a 36-unit apartment building for $2,400,000. You put $600,000 down (25%) and borrow $1,800,000, fixed at 6.75%, amortized over 25 years, with a 10-year term \u2014 a common structure, often written as \"10/25.\"\n\n### Step 1: the monthly payment\n\nThe payment formula is:\n\n**M = P \u00d7 [r(1 + r)^n] \u00f7 [(1 + r)^n \u2212 1]**\n\nwhere P is the loan amount, r is the monthly rate, and n is the number of payments in the amortization schedule.\n\n- P = $1,800,000\n- r = 0.0675 \u00f7 12 = 0.005625\n- n = 25 \u00d7 12 = 300\n\n(1.005625)^300 \u2248 5.3804, so:\n\nM = $1,800,000 \u00d7 0.005625 \u00d7 5.3804 \u00f7 (5.3804 \u2212 1) = $1,800,000 \u00d7 0.0069091 \u2248 **$12,436.41 per month**\n\nAnnual debt service is $12,436.41 \u00d7 12 = **$149,237**. As a sense-check: if the building's net operating income (NOI) is $195,000 a year, the debt service coverage ratio is $195,000 \u00f7 $149,237 \u2248 **1.31x** \u2014 the kind of cushion lenders typically want to see.\n\n### Step 2: the first year \u2014 mostly interest\n\nAdd up the first 12 rows of the table:\n\n- Interest paid in year 1: **$120,625.59**\n- Principal paid in year 1: **$28,611.29**\n- Balance after 12 payments: $1,800,000 \u2212 $28,611.29 = **$1,771,388.71**\n\nRoughly 81 cents of every dollar paid in year 1 went to interest \u2014 normal for a long amortization schedule, and the first thing first-time borrowers get wrong: after a year of payments, you have repaid less than 2% of the loan.\n\n### Step 3: the halfway mark and the balloon\n\nThe remaining balance after any number of payments follows this formula:\n\n**Balance = P(1 + r)^k \u2212 M \u00d7 [((1 + r)^k \u2212 1) \u00f7 r]**\n\nwhere k is the number of payments made. After 5 years (60 payments) the balance is $1,635,586.02 \u2014 you have repaid $164,413.98, about 9% of the loan.\n\nAfter 10 years (120 payments) the term ends, and the balance is:\n\nBalance = $1,800,000 \u00d7 (1.005625)^120 \u2212 $12,436.41 \u00d7 [((1.005625)^120 \u2212 1) \u00f7 0.005625] = **$1,405,387.55**\n\nThat is your balloon payment. The 10-year totals behind it:\n\n- Total paid over 10 years: $12,436.41 \u00d7 120 = **$1,492,368.89**\n- Principal repaid: $1,800,000 \u2212 $1,405,387.55 = **$394,612.45**\n- Interest paid: $1,492,368.89 \u2212 $394,612.45 = **$1,097,756.45**\n\nAfter 10 years of on-time payments you still owe 78% of what you borrowed. That is not a mistake \u2014 it is what a 25-year amortization schedule does on a 10-year term. To run your own numbers, our [Commercial Loan Calculator](https://crecalculators.com/en/calculators/loan-payment/) shows the same payment, principal-versus-interest split, and balloon balance; for a multifamily purchase like this one, the [apartment building mortgage calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/) runs the same math with property-level inputs.",
      },
      {
        title: "What changes the payment: the rate and the amortization length",
        content: "Two choices move the payment more than anything else. First, the rate \u2014 same $1,800,000 loan, same 10-year term, same 25-year amortization:\n\n| Rate | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 6.00% | $11,597.43 | $1,374,335.65 |\n| 6.50% | $12,153.73 | $1,395,204.47 |\n| 6.75% | $12,436.41 | $1,405,387.55 |\n| 7.00% | $12,722.03 | $1,415,401.14 |\n| 7.50% | $13,301.84 | $1,434,915.19 |\n\nA 1.5-point rise in the rate \u2014 from 6.00% to 7.50% \u2014 adds about $1,704 a month, or roughly $20,450 a year, to the same loan. Notice the balloon barely moves: the rate mostly changes how much of each payment is interest, not how much principal you repay.\n\nSecond, the amortization length. Same loan at 6.75%, same 10-year term:\n\n| Amortization | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 20 years | $13,686.55 | $1,191,958.00 |\n| 25 years | $12,436.41 | $1,405,387.55 |\n| 30 years | $11,674.77 | $1,535,417.98 |\n\nStretching the amortization from 20 to 30 years saves about $2,012 a month \u2014 real money against the property's cash flow. But it leaves a balloon about $343,460 larger and costs more total interest. A longer amortization is not free money; it trades today's cash flow for a bigger bill at maturity.",
      },
      {
        title: "How balloon loans work",
        content: "Balloon structures are written as term over amortization: a \"5/25\" is a 5-year term on a 25-year schedule; \"7/25\" and \"10/25\" work the same way. During the term you make ordinary monthly payments, sized as though the loan ran the full amortization period. At maturity the remaining balance comes due in full \u2014 there is no final small payment that clears it.\n\nTwo details catch first-time borrowers out. First, the rate is usually fixed only for the term, so a refinance at maturity reprices at whatever rates are then \u2014 the payment above is the payment for this loan, not a promise about the next one. Second, some balloon loans are interest-only, so the balance never falls and the balloon equals the full original loan amount. Check whether your loan amortizes; the note will say so.",
      },
      {
        title: "What happens at maturity",
        content: "When the term ends, you have three options:\n\n1. **Pay it off.** This works if you have the cash, or if a sale covers the balance with room to spare. Few first-time buyers plan on this, but it is the cleanest exit.\n2. **Refinance.** The most common path: take out a new loan \u2014 usually another 5- to 10-year term on a fresh amortization schedule \u2014 to pay off the balloon. The new loan is underwritten from scratch on the property's current income and value and on current rates, not on the terms you closed with years ago.\n3. **Ask the lender to extend or modify.** Some lenders will extend the term or restructure the loan, particularly if the property is performing. This is a negotiation, not a right, and it is far easier to get when you ask months ahead than when maturity is next week.\n\nWhat can go wrong is also worth naming. If the property's value has fallen, the loan-to-value may be too high for a lender to cover the full balloon. If NOI has slipped, the debt service coverage ratio may fail the new lender's test. If rates have risen, the new payment may exceed what the cash flow supports. A maturing loan is a brand-new underwrite of the property and the borrower as they exist today \u2014 your original closing terms do not carry over.",
      },
      {
        title: "Timing a refinance",
        content: "The single most repeated advice in commercial mortgage broker guides is to start early: generally 6 to 18 months before maturity, with 12 to 18 months the most commonly recommended window. The reason is practical \u2014 the things that fix a refinance file, like re-leasing vacant space or building a clean 12 months of operating results, take months, and a file with a year of runway can fix problems a file with sixty days cannot.\n\nA workable timeline:\n\n- **12 to 18 months out:** pull the note and confirm the maturity date, prepayment terms, and assumability. Run DSCR and loan-to-value at today's rates and value, not the closing numbers.\n- **9 to 12 months out:** talk to lenders or a broker, and fix what the numbers show \u2014 renew a weak lease, cut a controllable expense, hold back a distribution.\n- **3 to 6 months out:** order the appraisal, lock the rate, and close. A complete application generally closes in weeks, but gathering the package takes longer \u2014 do not plan on the last month.\n\nOne timing detail: many commercial loans have an open prepayment window in the final 30 to 90 days before maturity with no penalty. Refinancing earlier can trigger a charge, so the cheapest refinance date is not always the earliest. Read the prepayment section before picking a closing date.",
      },
      {
        title: "Common mistakes",
        content: "- **Confusing the term with the amortization.** A \"10-year loan\" on a 25-year schedule is not paid off in 10 years \u2014 $1,405,387.55 is still owed in the example above.\n- **Ignoring the balloon until year nine.** The balloon is the largest single number in the deal. Model it at closing, not at maturity.\n- **Assuming the same lender refinances on the same terms.** The refinance is a new loan at new rates against a new appraisal.\n- **Underwriting the refinance at the old rate.** Run the next loan at today's rates and today's NOI; the old ones are gone.\n- **Refinancing early without reading the prepayment clause.** An early refinance can cost more in penalties than it saves in rate.",
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        question: "Is the balloon payment the same as the remaining loan balance?",
        answer: "Yes. The balloon is whatever principal is still outstanding when the term ends \u2014 in the worked example, $1,405,387.55 after 120 payments. It is not a separate fee on top of the balance.",
      },
      {
        question: "Can I make extra principal payments to shrink the balloon?",
        answer: "Usually yes \u2014 every extra dollar of principal cuts the balloon by the same amount plus the interest it would have accrued. But check your note first: some loans limit extra payments or charge a prepayment penalty, and on some conduit (CMBS) loans extra principal is restricted.",
      },
      {
        question: "What happens if I cannot refinance or pay the balloon at maturity?",
        answer: "The loan is in default if the balance is not paid or replaced by the maturity date \u2014 which is why starting 12 to 18 months early matters. If the numbers do not work, talk to the current lender well ahead of maturity about an extension or modification, and consider a sale or additional equity. Waiting until the maturity notice arrives leaves almost no options.",
      },
      {
        question: "Is a longer amortization always better?",
        answer: "No. On the example loan, a 30-year amortization instead of 20 cuts the payment by about $2,012 a month but leaves a balloon about $343,460 larger and costs more total interest. Longer amortization buys cash flow today and sends a bigger bill to maturity \u2014 choose the schedule that fits the property's cash flow and your plan for the balloon, not simply the lowest payment.",
      },
      {
        question: "What happens when a commercial balloon loan reaches maturity?",
        answer: "At maturity, the remaining unamortized principal balance becomes due in full — typically paid through refinancing or a property sale, as explained in the [CFPB Balloon Payment Guide](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/)."
      },
    ],
    dataSourcesTitle: 'References & Institutional Sources',
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 5- to 10-year terms with up to 30-year amortization schedules and amortizing DCR sizing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 10-, 20-, and 25-year fixed-rate debentures.", "Consumer Financial Protection Bureau, [What is a balloon payment?](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/) — balloon maturity mechanics and refinancing considerations."],
    relatedTitle: 'Related CRE Underwriting Calculators',
    relatedCalculators: [{"title": "Commercial Loan Calculator", "slug": "loan-payment"}, {"title": "Apartment Building Mortgage Calculator", "slug": "apartment-building-mortgage"}, {"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  cashOnCashVsIrrGuide: {
    metaTitle: "Cash-on-Cash Return vs IRR: CRE Comparison & Traps",
    metaDescription: "Compare cash-on-cash yield with multi-year IRR. Learn what each metric reveals, what it conceals, and how to avoid leverage and exit traps.",
    h1: "Cash-on-Cash Return vs IRR: What Each One Tells You (and What Each One Hides)",
    subtitle: "Two properties can look identical on one return measure and completely different on the other. Cash-on-cash return and IRR answer different questions, and first-time investors get into trouble when they use one to answer the other's question.\n\nBoth are useful; neither is the whole story. This guide explains each one, works the same property through both, and shows the traps that make each number look better than it is.",
    sections: [
      {
        title: "What Cash-on-Cash Return Measures",
        content: "Cash-on-cash return is the annual pre-tax cash flow from a property divided by the total cash you invested. It is a snapshot of one year, usually the first year.\n\n**Cash-on-cash return = annual pre-tax cash flow / total cash invested**\n\nAnnual pre-tax cash flow is net operating income (NOI) minus annual debt service. Total cash invested is your down payment plus closing costs and any other cash you put in at purchase. It is not the purchase price. If you buy with a loan, your cash invested is much smaller than the price, which is exactly why leverage makes this number move so much.\n\nCash-on-cash is a good screening tool because it answers the question most new investors actually have: does this property pay me while I own it? If the number is negative, the property costs you money every month. It does not tell you what the property will be worth when you sell it, how much of the loan you will have paid down, or what happens in year three.\n\nRun the numbers for any property with the [cash-on-cash calculator](https://crecalculators.com/en/calculators/cash-on-cash/).",
      },
      {
        title: "What IRR Measures",
        content: "IRR, the internal rate of return, is the discount rate that makes the net present value (NPV) of all the cash flows from an investment equal to zero. In plain language: it is the annualized rate of return that makes the money going in and the money coming out balance each other when you account for the time value of money. A dollar received in year five is worth less than a dollar received in year one, and IRR builds that into the answer.\n\nUnlike cash-on-cash, IRR looks at the entire hold period: the yearly cash flow plus the money you get back when you sell, minus the loan balance still owed. That makes it the right tool for comparing deals with different hold periods and exit profiles. A property that pays little now but sells for much more can have a high IRR and a low cash-on-cash return. A property that pays well every year but never appreciates can have a solid cash-on-cash return and a modest IRR.\n\nThe trade-off is that IRR depends on assumptions about the future \u2014 the sale price, the rent growth, the holding period \u2014 and small changes in those assumptions move the answer a lot. You will see exactly how much in the example below.",
      },
      {
        title: "The Same Property, Worked Both Ways",
        content: "To see the difference clearly, take one property and run it through both measures. Every number below is shown step by step.\n\n**The property:** a 12-unit apartment building.\n\n**Purchase and financing**\n\n- Purchase price: $400,000\n- Down payment (20%): $80,000\n- Closing costs: $5,000\n- Total cash invested: $80,000 + $5,000 = **$85,000**\n- Loan: $400,000 \u2212 $80,000 = **$320,000**, at 6.5% fixed interest, amortized over 25 years\n- Monthly mortgage payment: **$2,160.66**\n- Annual debt service: $2,160.66 \u00d7 12 = **$25,927.95** (call it $25,928)\n\n**Income and expenses (year one)**\n\n- Gross scheduled rent: $42,000 per year ($3,500 per month)\n- Vacancy allowance, 5%: $42,000 \u00d7 0.05 = $2,100\n- Other income (laundry, pet fees): $1,500\n- Effective gross income: $42,000 \u2212 $2,100 + $1,500 = **$41,400**\n- Operating expenses: $9,203 (property tax $3,400 + insurance $1,800 + maintenance $2,300 + management $1,703)\n- Net operating income (NOI): $41,400 \u2212 $9,203 = **$32,197**\n\n**Cash-on-cash return**\n\n- Annual pre-tax cash flow: NOI \u2212 debt service = $32,197 \u2212 $25,928 = **$6,269**\n- Cash-on-cash return: $6,269 / $85,000 = **7.38%**\n\nSo in year one, this property pays about 7.38% a year on the cash you put in \u2014 and that is the whole cash-on-cash story. It says nothing about what happens next.\n\n**IRR: a five-year hold**\n\nNow hold the same property for five years and sell it. To keep the arithmetic transparent, assume the annual cash flow stays at $6,269 each year \u2014 no rent growth, no expense growth. That is a simplifying assumption, not a forecast.\n\n- Sale price at the end of year 5: $460,000\n- Selling costs, 6% (broker commission and closing costs): $460,000 \u00d7 0.06 = $27,600\n- Net sale proceeds: $460,000 \u2212 $27,600 = **$432,400**\n- Remaining loan balance after 60 monthly payments: **$289,799**\n- Net cash received at sale: $432,400 \u2212 $289,799 = **$142,601**\n\nNow lay out the cash flows:\n\n| Year | Cash flow |\n|------|-----------|\n| 0 (purchase) | \u2212$85,000 |\n| 1 | +$6,269 |\n| 2 | +$6,269 |\n| 3 | +$6,269 |\n| 4 | +$6,269 |\n| 5 | +$6,269 + $142,601 = **+$148,870** |\n\nThe IRR is the discount rate that makes the present value of these inflows equal to the $85,000 outflow. That rate is **about 17.0%**. You can check it: discounting the five inflows at 17% gives a present value of roughly $85,100 \u2014 just above the $85,000 invested \u2014 so the true rate sits just above 17%.\n\n**Side by side**\n\n| Measure | Result | What it captures |\n|---------|--------|------------------|\n| Cash-on-cash return (year 1) | 7.38% | One year's cash flow on cash invested |\n| IRR (5-year hold) | ~17.0% | Yearly cash flow + sale proceeds + loan paydown, adjusted for time |\n\nThe IRR is much higher than the cash-on-cash return, and the reason is visible in the table: most of the money arrives in year 5, at the sale. The $142,601 from the sale is more than twenty times the annual cash flow, and it includes two things cash-on-cash never sees \u2014 the $60,000 of appreciation ($460,000 sale price versus $400,000 purchase price) and the $30,201 of loan principal paid down over five years ($320,000 borrowed minus $289,799 still owed). Cash-on-cash ignores all of that. IRR counts it.",
      },
      {
        title: "When to Look at Each One",
        content: "Use cash-on-cash return when the question is about income: does this property pay me while I hold it, and how does its yearly income compare with another property's? It is the right first screen for a buy-and-hold investor, and the right check when you are deciding whether a property can carry its own mortgage. A property with a negative cash-on-cash return needs you to feed it cash every month, and you should know that before you buy it, not after.\n\nUse IRR when the question is about the whole deal: what do I make overall, and when do I make it? It is the right tool for comparing two deals with different shapes \u2014 one that pays steadily for ten years against one that pays little for three years and then sells at a large gain \u2014 and for judging value-add deals, where most of the return comes from the exit. Lenders and partners also tend to think in IRR terms, so it is the number to have ready when you present a deal.\n\nA practical rule: screen with cash-on-cash, underwrite with IRR. If a deal fails the cash-on-cash screen, you usually do not need the IRR to reject it. If it passes, run the IRR \u2014 and run it under more than one set of exit assumptions before you decide.",
      },
      {
        title: "The Traps in Cash-on-Cash Return",
        content: "Cash-on-cash looks precise, but it is only as honest as the inputs behind it. Four traps show up again and again.\n\n**The vacancy trap.** The example above assumes 5% vacancy. If the building actually runs at 10% vacancy, the math changes fast. Effective gross income falls to $42,000 \u00d7 0.90 + $1,500 = $39,300. NOI falls to $39,300 \u2212 $9,203 = $30,097. Cash flow falls to $30,097 \u2212 $25,928 = $4,169, and the cash-on-cash return drops from 7.38% to 4.90%. A five-point difference in one assumption cuts the headline return by a third. Always ask where the vacancy number came from and what the building's actual vacancy history is.\n\n**The reserves trap.** NOI subtracts operating expenses, but it does not subtract money you should be setting aside for the roof, the HVAC system, or unit turnovers. If you reserve $200 a month \u2014 $2,400 a year \u2014 for future capital items, the real cash flow is $6,269 \u2212 $2,400 = $3,869, and the cash-on-cash return is 4.55%, not 7.38%. A property that looks cash-flow positive on paper can quietly consume its own return in capital spending. If the seller's numbers show no reserve allowance at all, treat the stated return with suspicion.\n\n**It ignores the exit.** Cash-on-cash says nothing about appreciation, loan paydown, or what you will net at sale. A property can pay 8% a year and lose money overall if its value falls, and a property can pay 4% a year and make you rich if it appreciates. One year's number is not a verdict on the deal.\n\n**It ignores time and taxes.** Cash-on-cash is a single-year, pre-tax figure. It does not account for rent growth, expense growth, or the tax effects of depreciation and interest deductions, all of which change the real return over a hold period. Use it as a snapshot, not as a forecast.",
      },
      {
        title: "The Traps in IRR",
        content: "IRR is more complete, but it is also easier to manipulate \u2014 sometimes by accident, sometimes on purpose.\n\n**The exit price dominates the answer.** In the example, about 86% of the total cash received arrives in year 5. So the IRR is mostly a bet on the sale price. Watch what happens when the exit price moves:\n\n| Sale price (end of year 5) | Net cash at sale | IRR |\n|---|---:|---:|\n| $430,000 | $114,401 | ~12.7% |\n| $460,000 | $142,601 | ~17.0% |\n| $490,000 | $170,801 | ~20.7% |\n\nA $30,000 swing in the sale price \u2014 about 6.5% either way \u2014 moves the IRR by roughly four percentage points in each direction. If a deal's IRR looks exciting, ask what sale price it depends on and how that price was justified. An exit assumption is a forecast, and forecasts deserve scrutiny.\n\n**Rent growth compounds silently.** The example assumed flat cash flow for five years. If the model instead assumes rents grow 3% a year, the cash flows and the exit price both rise, and the IRR climbs with them \u2014 but nothing in the IRR itself tells you that assumption was optimistic. Always read the growth assumption before trusting the IRR.\n\n**The reinvestment assumption.** IRR math implicitly assumes that the cash you receive in years one through four gets reinvested at the same IRR \u2014 in this example, at 17%. In practice you will reinvest it at whatever your bank account, your next deal, or your money market fund pays, which is usually much less. That means a realized IRR is often lower than the projected IRR, especially on deals where the interim cash flows are large.\n\n**IRR says nothing about risk or dollars.** A 17% IRR on $85,000 and a 12% IRR on $500,000 are not comparable as investments: the second one makes far more money in dollars. And IRR has no opinion about how risky the path was \u2014 a deal that depends on a single tenant renewing, a zoning change, or a hot market can show the same IRR as a boring, stable one. Always pair IRR with the dollar profit, the hold period, and the risks behind the assumptions.",
      },
      {
        title: "How to Use Both Together",
        content: "Neither number is wrong. The mistake is using only one. A workable routine for a first deal:\n\n1. Screen with cash-on-cash: does the property pay you in year one, under conservative vacancy and reserve assumptions? If not, move on.\n2. Underwrite with IRR: build the five-year cash flows, pick a defensible exit price, and compute the return in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/).\n3. Stress the exit: rerun the IRR with a sale price 10% lower and vacancy 5 points higher. If the deal still works, it is genuinely robust. If it only works at the optimistic exit, the IRR is doing the selling, not the property.\n4. Compare dollars, not just percentages: look at total profit and total cash invested alongside the rates.\n\nThe [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) runs the full chain \u2014 NOI, cap rate, cash-on-cash, DSCR, and break-even \u2014 on one property, so you can check the screening numbers and the underwriting numbers in the same place instead of carrying figures between tools.",
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        question: "Can a property have a high cash-on-cash return but a low IRR?",
        answer: "Yes. If a property pays strong yearly income but its value stays flat or falls, or it needs major capital spending late in the hold, the IRR can be much lower than the year-one cash-on-cash return suggests. High current income and a good total return are two different things.",
      },
      {
        question: "Can IRR be high while cash-on-cash is low or even negative?",
        answer: "Yes, and this is common in value-add deals. A property that needs renovation may lose money in year one \u2014 negative cash-on-cash \u2014 and still produce a high IRR if the renovation lifts rents and the sale price. The IRR is counting the exit. Before accepting that trade, check whether you can fund the negative cash flow years and whether the exit price is realistic.",
      },
      {
        question: "Which one should I use to compare two properties?",
        answer: "It depends on how similar the deals are. If both have the same hold period and similar exit profiles, cash-on-cash is a fair quick comparison. If the holds, the exits, or the timing of the cash flows differ, use IRR \u2014 and compare the total dollar profit too, because a higher percentage on a smaller investment can still mean less money.",
      },
      {
        question: "What is a good cash-on-cash return or a good IRR?",
        answer: "There is no universal number. What counts as good depends on the property type, the market, the leverage, and the risk you are taking. A stable, fully leased building and a vacant building that needs work should not be judged against the same target. Set your own minimum return \u2014 your hurdle rate \u2014 based on what else you could do with the money, and judge every deal against that.",
      },
      {
        question: "How do rising Treasury yields affect commercial IRR and year-one cash yield?",
        answer: "Higher risk-free yields on [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/) typically raise mortgage borrowing costs (compressing year-one cash yield) and push exit cap rates wider (reducing terminal resale proceeds in multi-year IRR models)."
      },
    ],
    dataSourcesTitle: 'References & Institutional Sources',
    dataSources: ["OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — cash flow, debt service, and return underwriting.", "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10-Year U.S. Treasury risk-free benchmark.", "Worked example numbers ($1,000,000 purchase, $250,000 down, 6.25% rate) are hypothetical modeling illustrations."],
    relatedTitle: 'Related CRE Underwriting Calculators',
    relatedCalculators: [{"title": "Cash-on-Cash Calculator", "slug": "cash-on-cash"}, {"title": "IRR Calculator", "slug": "irr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}],
  },
  buyVsLeaseGuide: {
    metaTitle: "Buy vs Lease CRE: 5–10 Year Financial Decision Guide",
    metaDescription: "Compare buying vs leasing commercial property over 5–10 years with step-by-step math, tax impact, and capital flexibility.",
    h1: "Buy vs Lease: A Decision Framework for Commercial Property",
    subtitle: "If your business needs space, sooner or later you face the same question: buy the building or sign a lease? Most people try to answer it by comparing the monthly mortgage payment to the monthly rent. That comparison is misleading. A mortgage payment builds equity and ends; rent rises every year and never comes back. The honest question is not \"which is cheaper this month?\" but \"which costs less over the time I will actually stay \u2014 and what else could the money do?\"\n\nThis guide walks through a full buy-versus-lease comparison with the arithmetic shown step by step, so you can see exactly where the answer flips. You can run the same math with your own numbers in our [buy vs lease calculator](https://crecalculators.com/en/calculators/lease-vs-buy/).",
    sections: [
      {
        title: "The five factors that decide it",
        content: "**1. Hold period.** This is the biggest driver. Buying loads most of its costs into the beginning (down payment, closing costs) and the end (broker commission when you sell). The longer you stay, the more years of rent you avoid and the more mortgage principal you pay down. Short stays punish buyers; long stays reward them.\n\n**2. Total cash in and out.** Compare everything, not just the monthly payment: down payment, purchase costs, mortgage payments, property tax, insurance, and maintenance on the buy side \u2014 against rent on the lease side \u2014 and then subtract what you get back when you sell.\n\n**3. Appreciation and equity.** Ownership pays you back two ways. Principal paydown is slow but certain: every payment shrinks the loan. Price appreciation is faster but uncertain: it can be zero, or negative, for years.\n\n**4. Taxes.** Owners can generally deduct mortgage interest and depreciate the building; tenants can generally deduct rent. Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity and tax situation.\n\n**5. Flexibility and opportunity cost.** Leasing lets you move, expand, or shrink. Buying ties up a large lump sum \u2014 the down payment \u2014 that could otherwise be invested. Both have a price.",
      },
      {
        title: "The worked example: the setup",
        content: "A small business needs a 4,000-square-foot commercial space it will occupy itself. The choice is between buying a comparable space and leasing one.\n\n**Buy side assumptions**\n\n- Purchase price: $1,200,000\n- Purchase costs (legal, title, inspection, loan fees): $36,000 \u2014 3% of the price. Buyer-side closing costs on commercial property commonly run 3% to 5%.\n- Down payment: $300,000 (25%). Conventional commercial loans typically ask for 20% to 30% down.\n- Loan: $900,000 at 7.5% fixed, 25-year amortization\n- Operating costs as owner (property tax, insurance, maintenance): $18,000 per year\n- Selling costs: 6% of the sale price. Broker commissions on commercial sales typically run 3% to 6%, plus closing costs.\n\n**Lease side assumptions**\n\n- Gross rent: $7,500 per month ($90,000 per year), with the landlord covering operating costs inside the rent\n- Annual rent escalation: 3%, compounding. Fixed annual increases of 2% to 3% are typical in US commercial leases.\n- No down payment; a refundable security deposit and moving costs are ignored on both sides to keep the comparison clean.\n\n**Base case:** property prices stay flat (0% appreciation). That is deliberately conservative \u2014 it shows what buying delivers without any help from the market. A sensitivity check later shows what happens if prices rise 2% a year.\n\n**Left out for now:** taxes and opportunity cost. They are added back in a separate step so you can see exactly how much each one moves the answer. All figures are rounded to the nearest dollar.",
      },
      {
        title: "Buying, step by step: five years",
        content: "**Step 1: the monthly payment.** The standard amortization formula is payment = loan \u00d7 monthly rate \u00f7 (1 \u2212 (1 + monthly rate)^\u2212number of payments). With a $900,000 loan at 7.5% over 25 years (300 payments), the monthly rate is 0.625%:\n\n$900,000 \u00d7 0.00625 \u00f7 (1 \u2212 1.00625^\u2212300) = **$6,651 per month**, or $79,811 per year.\n\n**Step 2: cash out over five years.**\n\n| Item | Amount |\n|---|---|\n| Down payment | $300,000 |\n| Purchase costs | $36,000 |\n| Mortgage payments (60 \u00d7 $6,651) | $399,055 |\n| Operating costs (5 \u00d7 $18,000) | $90,000 |\n| **Total cash out** | **$825,055** |\n\n**Step 3: what you own after five years.** After 60 payments the loan balance is $825,593. You have repaid $74,407 of principal and paid $324,648 of interest. The interest is the part that is gone; the principal is the part you keep.\n\n**Step 4: the sale.** The property is still worth $1,200,000 (flat prices). Selling costs are 6%, or $72,000. After paying off the $825,593 loan, the cash back in your hand is:\n\n$1,200,000 \u2212 $72,000 \u2212 $825,593 = **$302,407**\n\n**Step 5: net cost of buying for five years.**\n\n$825,055 cash out \u2212 $302,407 back = **$522,648**",
      },
      {
        title: "Leasing, step by step: five years",
        content: "Rent rises 3% a year, compounding on the prior year's rent:\n\n| Year | Annual rent |\n|---|---|\n| 1 | $90,000 |\n| 2 | $92,700 |\n| 3 | $95,481 |\n| 4 | $98,345 |\n| 5 | $101,296 |\n| **Total** | **$477,822** |\n\nThere is no down payment, no sale, and no equity at the end. The total cost of leasing for five years is **$477,822**.",
      },
      {
        title: "The five-year verdict: lease wins",
        content: "- Cost of buying for five years: $522,648\n- Cost of leasing for five years: $477,822\n- **Leasing wins by $44,826.**\n\nThe reason is transaction costs. Buying costs $36,000 to get in and $72,000 to get out \u2014 $108,000 in total. In five years you only repay $74,407 of loan principal, and with flat prices there is no appreciation to help. Ownership's gains need more time than five years to cover the cost of two transactions.",
      },
      {
        title: "The same decision at ten years",
        content: "Run the identical math to year ten.\n\n**Buy side.** Mortgage payments over 120 months total $798,110. The loan balance falls to $717,458, so you have repaid $182,542 of principal and paid $615,568 of interest. Total cash out is the $300,000 down payment, plus $36,000 of purchase costs, plus $798,110 of mortgage payments, plus $180,000 of operating costs \u2014 **$1,314,110**. Selling at the same flat $1,200,000, less 6% selling costs ($72,000) and the $717,458 payoff, returns **$410,542**. Net cost of buying for ten years:\n\n$1,314,110 \u2212 $410,542 = **$903,568**\n\n**Lease side.** Rent in years 6\u201310 adds $553,927, bringing the ten-year total to **$1,031,749**.\n\n**Ten-year verdict: buying wins by $128,181** ($1,031,749 \u2212 $903,568).\n\nThe flip happens during year 7. At the end of year 6, leasing is still ahead by $19,783. By the end of year 7, buying is ahead by $9,828, and the gap keeps widening. Two forces drive it: principal paydown ($182,542 by year 10) finally exceeds the $108,000 of transaction costs, and rent keeps compounding upward while the mortgage payment stays fixed at $6,651.\n\n| Hold period | Cost of buying | Cost of leasing | Winner |\n|---|---|---|---|\n| 5 years | $522,648 | $477,822 | Lease by $44,826 |\n| 10 years | $903,568 | $1,031,749 | Buy by $128,181 |\n\nIf you want to benchmark the ownership side as a standalone five-year capital investment — factoring in your down payment, annual occupancy savings, and net sale proceeds — model those cash flows in our [IRR Calculator](https://crecalculators.com/en/calculators/irr/).",
      },
      {
        title: "What changes the answer",
        content: "**Appreciation.** This is the most powerful input \u2014 and the least certain. If prices rise 2% a year instead of staying flat, the property is worth $1,324,897 after five years and $1,462,793 after ten. Re-running the sale math, the five-year cost of buying falls to $405,245, so **buying wins even at five years, by $72,577**. At ten years buying wins by $375,207. The lesson: if you are confident prices will rise steadily, buying wins sooner. Never count on appreciation to make a purchase work \u2014 treat it as upside, not as the plan.\n\n**Opportunity cost.** The $300,000 down payment is money that cannot be invested elsewhere. At a 5% annual return it would grow to $382,884 in five years and $488,668 in ten \u2014 that is $82,884 and $188,668 of forgone returns. Add those to the buy side and the picture changes: at five years buying costs $605,532 against leasing at $477,822 (lease wins by $127,710), and at ten years buying costs $1,092,236 against $1,031,749 (lease wins by $60,487). In a flat market with a 5% alternative return, leasing wins at both horizons. Buying needs either rising prices or a low alternative return to come out ahead.\n\n**Interest rate.** The rate quote matters more than most people expect. At 6.5% instead of 7.5%, the monthly payment on this loan falls to about $6,077 \u2014 roughly $574 less per month, or about $6,888 a year. Get real quotes before you decide; a single point on the rate can move the break-even year.\n\n**Down payment.** A smaller down payment means less cash tied up and less opportunity cost. SBA 504 loans let qualifying owner-occupant businesses buy with about 10% down under the standard 50/40/10 structure (bank 50%, SBA-backed debenture 40%, borrower 10%), versus 20% to 30% for a conventional commercial loan. A 10% down payment on this property would be $120,000 instead of $300,000 \u2014 the framework is the same, but rerun the numbers with the smaller upfront sum and the larger loan.",
      },
      {
        title: "Taxes, in brief",
        content: "The worked example ignores taxes, so here is the short version. As an owner, mortgage interest is generally deductible as a business expense, and the building (not the land) is depreciated straight-line over 39 years for nonresidential real property under IRS Publication 946 \u2014 about $30,769 a year on a $1,200,000 building if the full price were allocated to the building, less in practice once land value is split out. When you sell, the depreciation you claimed can be recaptured, which claws back some of the benefit. As a tenant, rent paid for property used in your trade or business is generally deductible as an ordinary business expense (IRS Publication 535, now superseded by Publication 334). Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity type, income, and state \u2014 run your own numbers past a CPA before letting taxes decide it.",
      },
      {
        title: "Flexibility is worth something too",
        content: "Numbers are only half the decision. A lease lets you move, expand, or shrink when the business changes, and the landlord carries the risk of a major repair, depending on the lease. The price is rent that never stops rising and no equity at the end, plus renewal risk when the term expires. Buying gives you control, stable payments, and no landlord \u2014 but selling takes months and about 6% to exit, and a downturn can leave you owning space you no longer need. The practical way to weigh flexibility is to find your break-even year \u2014 in this example, year 7 \u2014 and ask one question: am I confident I will still want this space in that year? If the answer is no, lease. If it is yes, buying deserves a serious look.",
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        question: "How long do I need to stay for buying to win?",
        answer: "It depends on your numbers, not on a fixed rule. In this example the lines cross during year 7 \u2014 leasing is cheaper up to year 6, buying from year 7 onward, assuming flat prices and ignoring taxes. With 2% annual appreciation, buying wins from year 5. Run your own price, rate, and rent through the [buy vs lease calculator](https://crecalculators.com/en/calculators/lease-vs-buy/) to find your break-even year.",
      },
      {
        question: "Does an SBA 504 loan with 10% down change the answer?",
        answer: "Yes, in two directions. Less cash is tied up, so the opportunity cost shrinks \u2014 on this property the down payment would be $120,000 instead of $300,000. But the loan is bigger, so the monthly payment is higher. Whether the net effect helps buying depends on the rate on the SBA-backed portion. Use the same framework with the real loan terms.",
      },
      {
        question: "Do rent increases really matter that much?",
        answer: "Yes. At a 3% annual escalation, ten years of rent totals $1,031,749 versus $900,000 if rent stayed flat \u2014 the increases alone add $131,749. Fixed-percentage bumps of 2% to 3% a year are typical in US commercial leases, so always model the full term, not just year one.",
      },
      {
        question: "What if the lease is triple-net (NNN)?",
        answer: "Then the tenant also pays property tax, insurance, and maintenance on top of base rent. Compare the lease's total occupancy cost \u2014 base rent plus those charges \u2014 against the buy side's mortgage plus operating costs. This example used a gross lease, where operating costs are inside the rent, so the comparison is apples to apples. With a NNN lease, add the pass-through charges to the rent column before comparing.",
      },
      {
        question: "How is commercial owner-occupied real estate depreciated for U.S. federal tax purposes?",
        answer: "Under [IRS Publication 946](https://www.irs.gov/forms-pubs/about-publication-946), nonresidential real property is generally depreciated straight-line over 39 years, while land value is not depreciable."
      },
    ],
    dataSourcesTitle: 'References & Institutional Sources',
    dataSources: ["Internal Revenue Service, [About Publication 946 (How to Depreciate Property)](https://www.irs.gov/forms-pubs/about-publication-946) — 39-year straight-line MACRS for nonresidential real property; land is non-depreciable.", "Internal Revenue Service, [About Publication 334 (Tax Guide for Small Business)](https://www.irs.gov/forms-pubs/about-publication-334) — deductibility of ordinary and necessary business rent.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 50/40/10 owner-occupied commercial real estate financing."],
    relatedTitle: 'Related CRE Underwriting Calculators',
    relatedCalculators: [{"title": "Buy vs Lease Calculator", "slug": "lease-vs-buy"}, {"title": "Commercial Loan Calculator", "slug": "loan-payment"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  creUnderwritingChecklistGuide: {
    metaTitle: "Commercial Real Estate Underwriting Checklist: 7 Gates",
    metaDescription: "A 7-gate commercial real estate underwriting checklist: verify income, expenses, cap rate, DSCR, cash return, and stress limits.",
    h1: "Commercial Real Estate Underwriting Checklist: Verify the Deal Before You Buy",
    subtitle: "Underwriting is not about finding reasons to buy. It is about finding the reason to walk away before your money is committed. Our companion guide, [How to Underwrite a Commercial Real Estate Deal](https://crecalculators.com/en/guides/how-to-underwrite-a-deal/), walks through the six-step framework: build the NOI, price the deal, test the debt, and check the cash. This checklist is the other half of that job. It turns each step into a verification: a document to check, a number to compute, and a bar the number must clear. Work the gates in order. A fail at any gate stops the deal \u2014 you renegotiate the price, restructure the loan, or walk away. You do not average a fail away with passes elsewhere.",
    sections: [
      {
        title: "How to Use This Checklist",
        content: "- **Set your hurdles before you see the numbers.** Write down your minimum cap rate, minimum DSCR, minimum cash-on-cash return, and maximum break-even ratio first. If you set them after seeing the deal, you will set them to make the deal pass.\n- **Use trailing-12-month actuals, not the seller's pro forma.** A pro forma is a claim about the future; actuals are evidence about the past. Where actuals do not exist, say so and treat the number as unverified.\n- **Verify each gate with your own calculation.** Run the numbers in the site's calculators, then confirm the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). If your hand check and the tool disagree, find the input that differs \u2014 do not trust either one blindly.\n- **Record pass or fail at each gate.** One fail means stop. Renegotiate, restructure, or walk.",
      },
      {
        title: "Gate 1 \u2014 Verify the Income",
        content: "Income is where most deals are oversold. The seller's numbers are a starting point, not a fact.\n\n- [ ] **Rent roll matches the leases.** Check the rent roll line by line against signed leases: every unit, every rent, every lease end date. **Pass:** 100% match. **Fail:** any rent on the roll with no lease behind it.\n- [ ] **Vacancy matches reality.** Compare the seller's vacancy assumption with the trailing-12-month actual vacancy. **Pass:** assumed vacancy is at or above the actual trailing-12 vacancy. **Fail:** the seller assumes 3% vacancy when the building actually ran 8%.\n- [ ] **Other income is documented.** Laundry, parking, pet fees, RUBS \u2014 verify from bank deposits or the trailing-12 statement. **Pass:** documented in actuals. **Fail:** \"projected\" income with no history.\n- [ ] **No growth in year one.** Year-one income uses in-place rents only. **Pass:** no rent growth assumed in year one. **Fail:** the pro forma bakes in a rent increase on day one.\n\nThe formula: effective gross income (EGI) = gross potential income + other income \u2212 vacancy and credit loss. Run your numbers in the [NOI calculator](https://crecalculators.com/en/calculators/noi/).",
      },
      {
        title: "Gate 2 \u2014 Verify the Expenses",
        content: "Expenses are where most deals are undersold. A missing expense is worth exactly as much as a fake dollar of income.\n\n- [ ] **Taxes verified with the assessor.** **Pass:** the tax figure matches the assessor's current assessed value times the tax rate, or it includes the reassessment a sale will trigger. **Fail:** the seller uses last year's bill when a reassessment is due.\n- [ ] **Insurance quoted, not copied.** **Pass:** a written quote in hand. **Fail:** the seller's old premium copied forward.\n- [ ] **Management budgeted even if you self-manage.** Management typically runs 6\u201310% of effective gross income. **Pass:** a management line exists in the budget. **Fail:** no management cost because \"I'll manage it myself\" \u2014 your time is not free, and a lender will underwrite the cost anyway.\n- [ ] **Replacement reserves budgeted.** A commonly cited underwriting allowance for multifamily is $250\u2013$300 per unit per year. **Pass:** reserves are deducted before NOI. **Fail:** NOI is computed with no reserves.\n- [ ] **Expenses cross-checked against actuals.** **Pass:** underwritten expenses are within 10% of trailing-12 actuals, or every difference is explained. **Fail:** pro forma expenses are more than 10% below actuals with no reason given.\n- [ ] **No missing category.** Utilities, repairs, administration, legal, turnover costs \u2014 every category has a number, or an explicit zero with a reason.\n\nThe formula: NOI = EGI \u2212 operating expenses. Debt service, income taxes, depreciation, and capital expenditures are not operating expenses.",
      },
      {
        title: "Gate 3 \u2014 Price Check: the Cap Rate",
        content: "Cap rate = NOI \u00f7 price. It is the price check: it tells you what return the property earns at the asking price, before debt.\n\n- [ ] **Computed from your NOI, not the seller's.** **Pass:** the cap rate uses your verified NOI from Gates 1 and 2. **Fail:** the cap rate uses the seller's pro forma NOI.\n- [ ] **At or above your hurdle.** **Pass:** the computed cap rate meets the minimum return you wrote down before underwriting. **Fail:** below your hurdle \u2014 the price is too high for the income.\n- [ ] **Cross-checked against the market.** Implied value = NOI \u00f7 market cap rate. Compare with recent comparable sales and published cap rate surveys (see [The Boulder Group Q3 2026 Net Lease Research Report](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) for single-tenant net lease averages and our Cap Rate Benchmarks Guide for directional sector ranges). **Pass:** the asking price is within about 10% of implied value. **Fail:** the asking price is far above implied value with no reason, such as location, upside, or condition.\n- [ ] **No upside priced in.** **Pass:** the price works on in-place income. **Fail:** the price only works if rents rise or expenses fall.\n\nUse the [cap rate calculator](https://crecalculators.com/en/calculators/cap-rate/) to run the check.",
      },
      {
        title: "Gate 4 \u2014 Debt Check: the DSCR",
        content: "DSCR = NOI \u00f7 annual debt service. It is the test most likely to kill a deal, because the lender applies it, not you. Typical floors vary by lender and property type \u2014 these are the common reference points, not a universal rule: agency multifamily loans (for example, [Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) typically require a 1.25x minimum amortizing DCR; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office and retail typically face 1.25x\u20131.35x; hospitality typically 1.35x and up.\n\n- [ ] **Computed with the real loan terms.** **Pass:** the rate and amortization come from a written quote or term sheet. **Fail:** a teaser rate, or an interest-only assumption that will not survive closing.\n- [ ] **At or above the lender's floor.** **Pass:** DSCR meets the floor for your loan type (1.25x for agency multifamily). **Fail:** below the floor \u2014 the lender will shrink the loan and you will have to add equity.\n- [ ] **Tested on trailing-12 NOI.** **Pass:** DSCR is computed on actuals, not pro forma. **Fail:** DSCR only works on projected income.\n\nUse the [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) to run the check.",
      },
      {
        title: "Gate 5 \u2014 Cash Check: Cash-on-Cash Return",
        content: "Cash-on-cash return = annual pre-tax cash flow \u00f7 initial cash invested. There is no lender rule here \u2014 this is your return test, so your hurdle is personal. Set it before you underwrite.\n\n- [ ] **Cash flow after everything.** **Pass:** cash flow is NOI minus debt service minus reserves, and it is positive. **Fail:** positive only before reserves.\n- [ ] **At or above your hurdle.** **Pass:** cash-on-cash meets the minimum you set \u2014 for example, 5% pre-tax on a stabilized deal. **Fail:** below your hurdle \u2014 the return does not justify tying up the cash.\n- [ ] **Down payment is real money.** **Pass:** initial cash includes the down payment plus closing costs. **Fail:** closing costs are left out, which inflates the return.\n\nUse the [Cash-on-Cash Calculator](https://crecalculators.com/en/calculators/cash-on-cash/) for Year-1 cash yield, and project 5-year total holding returns including exit proceeds with our [IRR Calculator](https://crecalculators.com/en/calculators/irr/).",
      },
      {
        title: "Gate 6 \u2014 Stress Check: the Break-Even Ratio",
        content: "Break-even analysis verifies downside safety against vacancy and rate shocks:\n\n- **Break-Even Ratio (BER)** = (operating expenses + annual debt service) \u00f7 effective gross income (EGI). Most commercial lenders require BER to remain below 85% (below 75% is considered conservative and strong).\n- **Break-Even Occupancy (BEO)** = (operating expenses + annual debt service) \u00f7 gross potential income (GPI). It measures the physical occupancy percentage required to cover all operating costs and debt payments.\n\n- [ ] **Below 85% BER.** **Pass:** BER against EGI is 85% or lower. **Fail:** above 85% \u2014 a small dip in occupancy wipes out cash flow.\n- [ ] **Vacancy stress.** Re-run the numbers with vacancy 5 points higher than your base case. **Pass:** DSCR stays at or above 1.00x. **Fail:** DSCR drops below 1.00x \u2014 the deal cannot survive a normal vacancy swing.\n- [ ] **Rate stress.** Re-run at a 1% higher interest rate. **Pass:** DSCR stays at or above your lender's floor, or at least above 1.00x. **Fail:** a 1% rate move breaks the deal.\n\nUse the [break-even ratio calculator](https://crecalculators.com/en/calculators/break-even-ratio/) to run the check.",
      },
      {
        title: "Gate 7 \u2014 Final Review in the Deal Analyzer",
        content: "Run the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). It chains NOI, cap rate, cash-on-cash, DSCR, and break-even together, so a mistake in one input shows up everywhere.\n\n- [ ] **Five outputs match your hand checks.** Cap rate, cash-on-cash, DSCR, break-even ratio, and NOI \u2014 each within rounding of the numbers you computed gate by gate. **Fail:** any output disagrees \u2014 find the input that differs before you believe either one.\n- [ ] **Every gate recorded pass.** If any gate failed, the answer is renegotiate or walk \u2014 not \"proceed and hope.\"\n- [ ] **Loan terms match the quote.** The rate, amortization, and loan amount in the analyzer are the ones in the lender's written quote.",
      },
      {
        title: "Worked Example: One Property Through All Seven Gates",
        content: "The deal: a 20-unit apartment building, $750 per unit per month, asking price $1,600,000. The buyer sets the hurdles first: cap rate at least 7.00%, DSCR at least 1.25x, cash-on-cash at least 5.00% pre-tax, break-even ratio at most 85%.\n\n**Gate 1 \u2014 income.** Gross potential rent is 20 \u00d7 $750 \u00d7 12 = $180,000. Other income (laundry and fees, verified from the trailing-12 statement) is $6,000, so potential gross income is $186,000. Vacancy and credit loss at 5% \u2014 the trailing-12 actual was 4.6%, so 5% is conservative \u2014 is 0.05 \u00d7 $186,000 = $9,300. Effective gross income is $186,000 \u2212 $9,300 = $176,700. Gate 1: **pass**.\n\n**Gate 2 \u2014 expenses.** Property taxes $18,000 (verified with the assessor); insurance $7,200 (written quote); repairs and maintenance $9,600; management at 8% of EGI = $14,136; owner-paid utilities $6,000; replacement reserves at $250 \u00d7 20 units = $5,000. Total operating expenses: $18,000 + $7,200 + $9,600 + $14,136 + $6,000 + $5,000 = $59,936. NOI is $176,700 \u2212 $59,936 = $116,764. Gate 2: **pass**.\n\n**Gate 3 \u2014 cap rate.** $116,764 \u00f7 $1,600,000 = 7.30%. The hurdle is 7.00%. Gate 3: **pass**.\n\n**Gate 4 \u2014 DSCR.** The loan is 70% loan-to-value, so $1,120,000. Terms from the lender's written quote: 6.25% interest, 25-year amortization, monthly payments. The monthly payment is $7,388.30, so annual debt service is $7,388.30 \u00d7 12 = $88,660. DSCR is $116,764 \u00f7 $88,660 = 1.32x. The hurdle is 1.25x. Gate 4: **pass**.\n\n**Gate 5 \u2014 cash-on-cash.** Initial cash is a $480,000 down payment plus $20,000 of closing costs = $500,000. Annual cash flow is $116,764 \u2212 $88,660 = $28,104. Cash-on-cash is $28,104 \u00f7 $500,000 = 5.62%. The hurdle is 5.00%. Gate 5: **pass**.\n\n**Gate 6 \u2014 break-even.** Annual fixed obligations are OpEx $59,936 + debt service $88,660 = $148,596. Against effective gross income ($176,700), Break-Even Ratio (BER) is $148,596 \u00f7 $176,700 = **84.1%**, passing the lender's 85% ceiling. Against gross potential income ($186,000), Break-Even Occupancy (BEO) is $148,596 \u00f7 $186,000 = **79.9%** (the property covers all obligations as long as physical occupancy stays at or above 79.9%, well below current 95% occupancy). Gate 6: **pass**. Stress tests: at 10% vacancy, EGI falls to $167,400, NOI to $108,208, and DSCR to 1.22x \u2014 below the 1.25x hurdle, but cash flow stays positive at $19,548. At a 7.25% rate, annual debt service rises to $97,145 and DSCR falls to 1.20x. The deal survives a bad year, but the margin against a rate rise is thin \u2014 a rate lock or a price cut is worth negotiating.\n\n**Gate 7 \u2014 Deal Analyzer.** Run the same inputs through the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). The five outputs should read: cap rate 7.30%, cash-on-cash 5.62%, DSCR 1.32x, break-even ratio 84.1% (break-even occupancy 79.9%), NOI $116,764. Verdict: **all seven gates pass**. The deal is financeable at the quoted terms, with a noted watch item on rate margin.",
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        question: "What if a deal fails one gate but passes the rest?",
        answer: "Do not average it away. A single failed gate is a stop: renegotiate the price, restructure the loan with more equity or different terms, or walk away. The gates test different risks \u2014 a strong cap rate does not fix a failing DSCR.",
      },
      {
        question: "Should I underwrite on the seller's pro forma or trailing-12 actuals?",
        answer: "Actuals. A pro forma is the seller's claim about the future; trailing-12 is evidence about the past. If the seller's pro forma is rosier than the actuals, underwrite the actuals and make the seller prove the difference.",
      },
      {
        question: "What DSCR should I aim for?",
        answer: "It depends on the lender and the property type. Agency multifamily loans typically require 1.25x; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office, retail, and hospitality usually face higher floors. The number that matters is the one in your lender's term sheet \u2014 get it in writing before you underwrite.",
      },
      {
        question: "Does this checklist work for property types other than multifamily?",
        answer: "The gates are the same; the bars move. A single-tenant retail deal needs a tenant-credit check this checklist does not cover in detail, and an office deal faces higher DSCR floors. Use the same seven gates and confirm each threshold with your lender for that property type.",
      },
      {
        question: "Why should Break-Even Ratio use Effective Gross Income (EGI) instead of Gross Potential Income?",
        answer: "Using EGI in Break-Even Ratio `(Operating Expenses + Annual Debt Service) ÷ EGI` already accounts for normalized market vacancy, matching supervisory cash-flow underwriting principles in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)."
      },
    ],
    dataSourcesTitle: 'References & Institutional Sources',
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR and 75%–80% LTV sizing.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll verification, stress testing, and physical/environmental due diligence.", "The Boulder Group, [Q3 2026 Net Lease Research Report (Oct 7, 2026)](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) — published STNL net lease cap rate benchmarks."],
    relatedTitle: 'Related CRE Underwriting Calculators',
    relatedCalculators: [{"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}, {"title": "DSCR Calculator", "slug": "dscr"}],
  },
};

export const zhNewGuides: NewGuidesBundle = {
  dscrCompleteGuide: {
    metaTitle: "DSCR (偿债备付率) 商业地产贷款完全指南 | CRE Tools",
    metaDescription: "深度解析商业地产 DSCR 偿债备付率：银行审贷标准、不同物业门槛要求、手算案例与提升贷款额度的实操策略。",
    h1: "DSCR (偿债备付率) 商业地产贷款完全指南",
    subtitle: "商业地产贷款的核心指标 DSCR：如何计算、银行审贷标准、分业态门槛以及提升偿债覆盖率的实用策略。",
    disclaimer: "本指南中的数字与算例仅用于教学建模演示，不构成税务、法律或放贷建议；具体贷款条款、最低门槛与审贷要求因贷款机构、物业类型与所在市场而异，作出任何投资决策前请向您的贷款机构及持牌顾问核实适用条款。",
    sections: [
      {
        title: "什么是 DSCR（偿债备付率 / 偿债覆盖率）？",
        content: "DSCR（Debt Service Coverage Ratio，偿债覆盖率或偿债备付率）衡量一处商业物业的经营收益是否足以按期偿还抵押贷款。它将物业的年度净营业收入（NOI）与年度还贷总额（ADS，即全年应付本金加利息）直接相除：\n\n**DSCR = 净营业收入（NOI）÷ 年度还贷总额（ADS）**\n\nDSCR 为 **1.25x** 意味着物业每产生 $1.25 的净营业收入，只需支付 $1.00 的房贷本息；DSCR 为 **1.00x** 代表物业经营收入恰好打平房贷，没有任何盈余；若低于 **1.00x**，则意味着物业自身产生的经营现金流不足以覆盖按揭月供。\n\n该公式只有两个输入项，但两者都极易算错：\n\n- **净营业收入（NOI）**是物业扣除日常运营费用（房产税、保险、维修保养、物业管理费及房东承担水电费）之后的经营净收入，未扣除房贷本息、所得税与折旧，绝不是毛租金。如果您不确定如何分项核算出 NOI，可先使用我们的 [NOI 净营业收入计算器](https://crecalculators.com/zh/calculators/noi/)。\n- **年度还贷总额（ADS）**是一整年的按揭本金加利息总支出。若银行给出的是月供金额，务必乘以 12 换算为年度口径，切勿拿年度 NOI 直接除以单月月供，否则结果会虚高 12 倍。\n\n贷款机构高度重视 DSCR，因为它本质上是一道安全缓冲垫：当租客退租、屋顶突发大修或区域租金走软时，正是这层超额收入缓冲确保贷款不违约。缓冲垫越厚，贷款在银行眼中越安全。",
      },
      {
        title: "如何计算 DSCR：完整手算案例演练",
        content: "以一栋 20 单元的多户住宅公寓为例，下面按步骤完整推演 DSCR 的计算过程。\n\n**第 1 步：潜在毛租金收入（GPI）**\n20 单元 × $1,500/月 × 12 个月 = 每年 $360,000。\n\n**第 2 步：扣除空置与坏账准备**\n并非每套公寓全年 12 个月都满租。按 5% 空置准备计算：$360,000 × 5% = $18,000。有效毛收入（EGI）= $360,000 − $18,000 = $342,000。\n\n**第 3 步：扣除年度运营费用（OpEx）**\n假设全年运营费用合计 $92,000，包括房产税 $28,000、保险 $12,000、维修保养 $18,000、物业管理费 $20,000 及公共水电 $14,000。\n\n**第 4 步：算出净营业收入（NOI）**\n$342,000 − $92,000 = **$250,000 NOI**。\n\n**第 5 步：算出年度还贷总额（ADS）**\n贷款月供为 $15,000，则年度还贷总额为 $15,000 × 12 = **$180,000**。\n\n**第 6 步：两数相除**\nDSCR = $250,000 ÷ $180,000 = **1.39x**。\n\n这表明该公寓每需要偿还 $1.00 房贷，就能产出 $1.39 的净营业收入，在触及违约红线前拥有每年 $70,000（$250,000 − $180,000）的现金流安全垫。\n\n再做两项快速敏感性检验，就能看清安全垫的价值：若 NOI 下滑 10%（例如几套单元暂时空置），NOI 将降至 $225,000，DSCR 同步降至 $225,000 ÷ $180,000 = **1.25x**，刚好踩在多数机构多户贷款的门槛线上。反推来看：若银行要求最低 1.25x，该物业最多能承受的年度还贷总额为 $250,000 ÷ 1.25 = **$200,000/年**，当前 $180,000 还留有 $20,000/年的余量。\n\n您可以使用 [DSCR 偿债覆盖率计算器](https://crecalculators.com/zh/calculators/dscr/) 代入自己的交易数据，实时查看收入、费用或利率变动对覆盖率的影响。",
      },
      {
        title: "商业银行通常要求多高的 DSCR？",
        content: "行业内并不存在放之四海而皆准的单一 DSCR 数值，具体底线取决于物业业态、贷款机构、区域市场与借款人资信。不过针对稳定运营物业，下表区间是大多数商业贷方常用的初筛参考范围：\n\n| 物业类型 | 常见初筛 DSCR 参考区间 |\n|---|---|\n| 多户住宅公寓（5 套及以上） | 1.20x–1.25x |\n| 工业与物流仓储 | 1.20x–1.30x |\n| 商业零售 | 1.25x–1.40x |\n| 办公写字楼 | 1.30x–1.45x |\n| 酒店旅宿 | 1.40x–1.55x |\n\n多户公寓的门槛最低，因为其租金来源分散在众多住户身上、需求相对稳健；写字楼与酒店处于高端区间，因为写字楼租约常整层集中到期，而酒店收入易受季节与宏观经济波动冲击。\n\n几类主流贷款项目的公开口径参考：\n\n- **机构多户贷款（[Freddie Mac Optigo® 固定利率贷款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）**：常规机构固定利率多户条款表载明最低摊销口径 DCR 为 1.25x，这也是公寓交易中最常听到的核心基准线。\n- **HUD / FHA 担保多户贷款（[HUD Section 207/223(f)](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f)）**：在常规多户融资教学对比中，常按 1.15x–1.20x 左右口径建模。\n- **[SBA 504 贷款](https://www.sba.gov/loans/504-loans/)**：面向企业自用商业地产（典型 50/40/10 结构、借款人约出资 10% 首付），参与银行通常结合企业现金流与物业类型按 1.15x–1.25x 初筛。\n\n请将以上所有区间视作行业参考范围而非批贷承诺。经验丰富的强资质发起人有时能获批略低门槛，而弱市场、单一租户或临近大量租约到期的物业则会被要求更高 DSCR。真正决定放款额的唯一标准是贷款机构给您的书面条款清单（Term Sheet），务必在正式签约前核实确认。",
      },
      {
        title: "银行实际审贷时如何使用 DSCR？",
        content: "看懂公式并不等于掌握银行的实际审贷口径。首次申请商业贷款的买家往往会被以下四个实务规则打个措手不及：\n\n**银行使用自己核定的 NOI，而非卖家报价表。** 卖家提供的财务数据仅是起点。银行承销官会剔除一次性非经常性收入、用市场标准空置率替代卖家过于乐观的假设、即便您打算自行管理也会强行补计第三方管理费，并扣减屋顶、设备与家电的资本重置储备金。银行核定 NOI 几乎总是低于卖家口径，算出的 DSCR 自然也会更低——务必按银行口径提前自测。\n\n**DSCR 与 LTV 实行“双轨取低”限制。** 物业即使通过了贷款成数（LTV）测试，也可能卡在现金流上。银行永远按两项测试中额度较低的那个放款：如果估值支撑 $250 万贷款，但 DSCR 仅支撑 $220 万，最终批贷额就是 $220 万。\n\n**部分银行会对 DSCR 施加压力测试。** 银行可能不按当前报价利率和出租率测算，而是叠加更高的压力利率、更高空置率或双重冲击。一笔当下 DSCR 为 1.30x、但加压后跌至 1.10x 的交易，很可能被缩减放款额或上调利率。\n\n**DSCR 往往还是贷后持续契约条款（Covenant）。** 许多商业按揭合同要求借款人在整个存续期内按季维持 DSCR 高于约定下限（常见 1.20x 或 1.25x）。一旦跌破，即便您每期按时足额还款，也可能构成技术性违约，触发银行冻结分红账户或要求追加本金偿付。签约前务必细读契约条款。\n\n此外还需警惕只还息期（Interest-Only, IO）：IO 期间月供较低会让账面 DSCR 显得更好看，但机构审贷规则通常要求按完全摊销本息（P&I）测算 DSCR。如果一笔交易只有靠 IO 才能勉强过关，说明它本身并不稳健。",
      },
      {
        title: "如何有效提升您的 DSCR？",
        content: "提升 DSCR 只有三个杠杆：提高净收入、压降运营成本或降低年度还贷额。沿用前文 20 单元公寓案例（NOI $250,000、年还贷 $180,000、DSCR 1.39x），具体看看每个杠杆的量化效果：\n\n**提升租金收入。** 若 20 套单元每套月租上调 $150，全年潜在毛收入增加 $36,000；扣除 5% 空置后，NOI 增加约 $34,200 至约 $284,200，DSCR 升至 $284,200 ÷ $180,000 = **1.58x**。涨租威力最大，但前提是周边可比市场确实支撑该租金，而且银行通常要看到新租金实际收讫入账后才会予以认可。\n\n**压缩运营开支。** 通过重新比价保险、精简低效服务合同或修补漏水降低水费，若全年节省运营支出 $12,000，NOI 升至 $262,000，DSCR 随之提升至 $262,000 ÷ $180,000 = **1.46x**。控费立竿见影，但切忌削减维持建筑寿命的必要维护，否则延期维修最终会演变为巨额资本开支或租金下滑。\n\n**降低年度还贷总额。** 提高首付比例可以减少贷款本金；拉长摊销年限能将同一笔贷款分摊到更长周期从而压低月供；争取更低利率亦同理。例如若月供从 $15,000 降至 $13,500，年度还贷额降至 $162,000，DSCR 将升至 $250,000 ÷ $162,000 = **1.54x**。但务必权衡代价：更长摊销期意味着本金归还更慢、累计总利息更高。\n\n真正意义上的“提升 DSCR”是实打实改善物业经营或优化融资结构，而不是美化表格假设——只停留在表格里的虚高 DSCR 绝不可能通过银行承销审查。",
      },
      {
        title: "测算 DSCR 时的六大常见误区",
        content: "首次入手商业地产的投资者最常踩中以下六个坑：\n\n1. **用毛租金代替 NOI。** 用来还贷的是扣除空置和运营支出后的净营业收入，拿毛租金算出的比率毫无参考价值。\n2. **遗漏资本重置储备金。** 屋顶、暖通空调（HVAC）和家电都会老化，许多贷方会在计算 NOI 前按单元扣减年度储备金；忽略储备金会虚高 DSCR。\n3. **轻信卖家预期报表（Pro Forma）。** 卖家预测往往假设满租、零突发维修与极低费用，承销必须立足过去 12 个月实际财务（T-12），只采信可核实调整。\n4. **混用月度与年度口径。** 最常见的算术低级错误是用年度 NOI 除以单月月供，分子分母务必统一为年度。\n5. **忽略到期气球尾款（Balloon Payment）。** 许多商业贷款按 25 或 30 年摊销，却在 5、7 或 10 年到期。DSCR 只能说明您平时还得起月供，无法保证到期时能顺利再融资或还清尾款，必须同步规划退出。\n6. **把 1.25x 当成所有业态的通用及格线。** 1.25x 只是稳定多户公寓的常见底线，办公、零售与酒店通常要求更高，而且任何银行都可以针对特定项目上调要求。",
      },
      {
        title: "DSCR 与其他核心承销指标的关系",
        content: "DSCR 只是贷方评估框架中的一环，每个指标回答的问题各不相同：\n\n- **贷款成数（LTV）**衡量借款占物业估值的比例，关注的是抵押物价值缓冲；DSCR 关注的是现金流覆盖能力。\n- **债务收益率（Debt Yield）**等于 NOI 除以贷款总额，是另一道现金流风控测试；因其不受利率和摊销年限影响，许多机构贷方尤为看重。\n- **现金回报率（Cash-on-Cash Return）**衡量自有资金的首年税前现金收益（还贷后净现金流 ÷ 初始总投入现金）。DSCR 决定银行是否放贷，Cash-on-Cash 决定这笔交易值不值得您自己投钱。\n- **内部收益率（IRR）**把多年经营现金流、贷款本金偿还与退出变现合并为年化复合收益率；在确认 DSCR 满足银行底线后，可使用我们的 [IRR 内部收益率计算器](https://crecalculators.com/zh/calculators/irr/) 检验全周期回报。\n\n优质交易通常能同时通过上述全部测试；若某项目过了 DSCR 却卡在 Debt Yield，或过了 LTV 却没过 DSCR，签约前务必深挖原因。",
      },
    ],
    faqTitle: "常见问题解答 (FAQs)",
    faqs: [
      {
        question: "商业地产达到多少 DSCR 才算理想？",
        answer: "对于多数稳定运营物业，1.25x 及以上通常被视为稳健水平，意味着物业净营业收入比房贷本息高出 25%。多户公寓常见在 1.20x–1.25x 放款，而写字楼、零售与酒店往往需要 1.30x 以上。最终合理目标取决于业态、贷款机构与所在市场。",
      },
      {
        question: "DSCR 低于 1.00x 还能拿到商业贷款吗？",
        answer: "稳定型物业通常无法获批，因为 DSCR 低于 1.00x 意味着物业自身现金流无法覆盖房贷。过渡型增值改造项目存在例外：若借款人具备充足现金储备、扎实的改造增租计划及明确提租路径，部分过桥贷方可能接受较低初始 DSCR，但通常会压低成数、提高利率并要求追索担保。",
      },
      {
        question: "DSCR 使用的是 NOI 还是税后现金流？",
        answer: "DSCR 使用的是 NOI（扣除运营费用后、扣除房贷本息与所得税折旧前的净营业收入）。部分银行会更严格一步，采用扣减资本重置储备金后的净现金流（NCF），算出的比率会略低。务必提前向贷方确认其采用的具体定义口径。",
      },
      {
        question: "为什么银行算出的 DSCR 比我自己算的低？",
        answer: "因为银行会独立重估 NOI：包括采用更高的市场空置率、补计第三方物业管理费、扣减资本重置储备金，并剔除卖家计入的一次性收入。每项调整都会压低 NOI 从而拉低 DSCR。提交申请前按保守口径自测，可大幅缩小与银行的预期落差。",
      },
      {
        question: "带有只还息期（Interest-Only）的商业贷款如何计算 DSCR？",
        answer: "依据 [Freddie Mac Optigo® 固定利率条款表](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) 等机构标准，贷款机构通常仍按完全摊销本息（P&I）月供来核定 DSCR 与最高放款额，而不是按只还息期间较低的月供。",
      },
    ],
    dataSourcesTitle: "参考来源与机构审贷标准",
    dataSources: [
      "Freddie Mac Multifamily，[Optigo® 固定利率贷款条款表（2026 年 4 月）](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 最低 1.25x 摊销口径 DCR、最高 75%–80% LTV 及最长 30 年摊销标准。",
      "HUD 多户住宅项目，[Section 207/223(f) 抵押贷款保险](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f) — 多户公寓收购与再融资担保项目说明。",
      "美国货币监理署（OCC）监理手册，[商业地产信贷手册（第 2.0 版）](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 审慎 DSCR 承销与压力测试监管原则。",
      "美国小企业管理局（SBA），[SBA 504 贷款计划](https://www.sba.gov/loans/504-loans/) — 企业自用商业地产 50/40/10 融资结构。",
    ],
    relatedTitle: "相关商业地产承销工具",
    relatedCalculators: [
      { title: "DSCR 偿债覆盖率计算器", slug: "dscr" },
      { title: "Debt Yield 债务收益率计算器", slug: "debt-yield" },
      { title: "NOI 净营业收入计算器", slug: "noi" },
      { title: "Deal Analyzer 综合尽调工具", slug: "deal-analyzer" },
    ],
  },
  loanAmortizationGuide: {
    metaTitle: "商业贷款摊销与气球贷完全指南：解读还款表与再融资时机 | CRE Tools",
    metaDescription: "深入理解商业地产贷款摊销期与贷款期限差异、气球还款（Balloon Payment）测算、提前还款罚金及再融资窗口规划。",
    h1: "商业贷款摊销与气球贷：解读还款表、应对气球款与规划再融资时机",
    subtitle: "解读商业贷款摊销表细节，掌握贷款期限与摊销期差异、气球贷到期应对策略与再融资关键时间节点。",
    disclaimer: "本指南中的数字与算例仅依据文中假设用于教学演示，不构成税务、法律或放贷建议；实际贷款利率、摊销期限、提前还款罚金及再融资门槛因贷方、产品、物业及市场环境而异，请务必在决策前向您的贷方与专业顾问确认。",
    sections: [
      {
        title: "摊销期与贷款期限：必须分清的两个时钟",
        content: "**摊销期（Amortization）**是计算每月还款额所依据的排期长度；**贷款期限（Loan Term）**则是合同实际存续、银行要求清偿全部余额的到期时间。在普通住宅房贷中，两者通常重合：借 30 年、按 30 年摊销，最后一期还完余额归零。而商业地产贷款几乎总是将两者拆开。\n\n一笔典型的常规商业按揭往往设定 **5 至 10 年贷款期限**，但月供却按 **20 至 25 年摊销期**来计算。由于摊销期远长于实际贷款期限，合同到期时只偿还了一小部分本金，剩余庞大本金会在到期日一次性集中到期——这笔巨额尾款就是**气球还款（Balloon Payment）**。\n\n银行采用这种结构，是为了每隔几年就能重新评估市场利率与物业风险，避免把利率一锁几十年；借款人愿意接受，则是因为更长的摊销期能够压低前期月供，让经营现金流和 DSCR 在持有早期更加健康。代价在于到期时债务并未清零：您必须通过再融资、出售物业或自有资金偿清尾款。\n\n常见例外是 SBA 担保贷款，部分产品支持最长 25 年完全摊销且无气球尾款。",
      },
      {
        title: "如何读懂商业贷款摊销表",
        content: "标准摊销表每一行代表一个月供周期，固定包含四个核心数字：\n\n- **月供总额（Payment）**——固定利率贷款下每个月保持一致。\n- **利息部分（Interest）**——当期期初剩余本金乘以月利率。\n- **本金部分（Principal）**——月供扣除当期利息后余下的归还本金。\n- **期末余额（Balance）**——期初余额减去当期归还本金。\n\n最关键的规律在于：月供总额不变，但内部构成逐月变化。前期本金余额最大，因此绝大部分月供都在还利息；随着本金余额一点点下降，利息占比缩减、归还本金占比逐步放大。\n\n以下为下文算例（$1,800,000 贷款、年利率 6.75%、25 年摊销，月利率 6.75% ÷ 12 = 0.5625%）的前三个月明细：\n\n| 期数（月） | 月供总额 | 利息支出 | 归还本金 | 剩余本金余额 |\n|---:|---:|---:|---:|---:|\n| 1 | $12,436.41 | $10,125.00 | $2,311.41 | $1,797,688.59 |\n| 2 | $12,436.41 | $10,112.00 | $2,324.41 | $1,795,364.18 |\n| 3 | $12,436.41 | $10,098.92 | $2,337.48 | $1,793,026.70 |\n\n您可以手工验算第 1 行：首月利息 = $1,800,000 × 0.005625 = $10,125.00；归还本金 = $12,436.41 − $10,125.00 = $2,311.41；剩余本金 = $1,800,000 − $2,311.41 = $1,797,688.59。第 2 个月利息按缩小后的余额计算，降至 $10,112.00，归还本金升至 $2,324.41。起初每月多还的本金仅约 $13——正是这种缓慢起步导致前几年本金下降极其有限。",
      },
      {
        title: "完整手算案例：$1,800,000 贷款（6.75% 利率，10/25 结构）",
        content: "假设您以 $2,400,000 买下一栋 36 单元公寓，首付 $600,000（25%），借款 $1,800,000，固定利率 6.75%，25 年摊销、10 年到期——即行业常说的“10/25”标准商业贷款结构。\n\n### 第 1 步：计算每月固定月供\n\n等额本息公式为：\n\n**M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1]**\n\n其中 P 为贷款本金，r 为月利率，n 为摊销总期数：\n\n- P = $1,800,000\n- r = 0.0675 ÷ 12 = 0.005625\n- n = 25 × 12 = 300\n\n因 (1.005625)^300 ≈ 5.3804，代入得：\n\nM = $1,800,000 × 0.005625 × 5.3804 ÷ (5.3804 − 1) = $1,800,000 × 0.0069091 ≈ **$12,436.41/月**\n\n年度还贷总额（ADS）为 $12,436.41 × 12 = **$149,237**。顺手校验覆盖率：若该公寓年 NOI 为 $195,000，则 DSCR = $195,000 ÷ $149,237 ≈ **1.31x**，符合银行常规期望的安全缓冲。\n\n### 第 2 步：第 1 年几乎全在还利息\n\n汇总摊销表前 12 行：\n\n- 第 1 年累计利息：**$120,625.59**\n- 第 1 年累计归还本金：**$28,611.29**\n- 第 12 期后剩余本金：$1,800,000 − $28,611.29 = **$1,771,388.71**\n\n首年每还出 1 美元月供，约 81 美分都支付了利息——这在长摊销商业贷中十分正常，也是新手最容易低估的地方：辛苦还满一年，本金降幅不足 2%。\n\n### 第 3 步：第 5 年中点与第 10 年气球尾款\n\n任意第 k 期后的剩余本金公式为：\n\n**Balance = P(1 + r)^k − M × [((1 + r)^k − 1) ÷ r]**\n\n第 5 年末（还满 60 期）余额为 $1,635,586.02，累计仅归还本金 $164,413.98（约占总额 9%）。\n\n第 10 年末（还满 120 期）合同到期，剩余本金余额为：\n\nBalance = $1,800,000 × (1.005625)^120 − $12,436.41 × [((1.005625)^120 − 1) ÷ 0.005625] = **$1,405,387.55**\n\n这就是您到期的气球尾款。10 年汇总账目如下：\n\n- 10 年累计月供总额：$12,436.41 × 120 = **$1,492,368.89**\n- 累计归还本金：$1,800,000 − $1,405,387.55 = **$394,612.45**\n- 累计支付利息：$1,492,368.89 − $394,612.45 = **$1,097,756.45**\n\n按时还款整整十年，您仍欠银行原始本金的 78%——并非算错，而是“10 年到期 / 25 年摊销”结构的必然结果。您可随时使用我们的 [商业贷款月供与气球尾款计算器](https://crecalculators.com/zh/calculators/loan-payment/) 核对本息拆分与气球尾款；针对此类多户公寓收购，也可结合 [公寓大楼商业贷款计算器](https://crecalculators.com/zh/calculators/apartment-building-mortgage/) 同步测算 LTV 与 DSCR 双限额。",
      },
      {
        title: "什么最影响月供：利率与摊销年限对比",
        content: "有两个变量对月供影响最大。首先是**利率**——保持 $1,800,000 本金、10 年到期、25 年摊销不变：\n\n| 年利率 | 每月月供 | 10 年到期气球尾款 |\n|---:|---:|---:|\n| 6.00% | $11,597.43 | $1,374,335.65 |\n| 6.50% | $12,153.73 | $1,395,204.47 |\n| 6.75% | $12,436.41 | $1,405,387.55 |\n| 7.00% | $12,722.03 | $1,415,401.14 |\n| 7.50% | $13,301.84 | $1,434,915.19 |\n\n利率上行 1.5 个百分点（6.00% → 7.50%），同一笔贷款每月多支出约 $1,704（全年多出约 $20,450）。可以看到气球尾款变化相对温和，因为利率主要抬高了每期的利息负担。\n\n其次是**摊销年限**——保持 $1,800,000 本金、6.75% 利率、10 年到期不变：\n\n| 摊销年限 | 每月月供 | 10 年到期气球尾款 |\n|---:|---:|---:|\n| 20 年 | $13,686.55 | $1,191,958.00 |\n| 25 年 | $12,436.41 | $1,405,387.55 |\n| 30 年 | $11,674.77 | $1,535,417.98 |\n\n将摊销从 20 年拉长到 30 年，每月可省下约 $2,012 现金流，但第 10 年到期时的气球尾款会多出约 $343,460，且累计总利息更高。拉长摊销绝非免费午餐，本质是用未来更高的到期账单换取当下的现金流喘息。",
      },
      {
        title: "气球贷（Balloon Loan）的运作机制",
        content: "气球贷通常以“期限/摊销”简写，如“5/25”表示 5 年到期、按 25 年摊销，“7/25”与“10/25”同理。存续期内您正常按摊销表缴纳月供；到期当日剩余全部本金一次性到期，不存在靠最后一笔小额月供结清的情况。\n\n新手常忽略两个细节：第一，固定利率只在当前贷款期限内有效，到期再融资须按届时市场新利率重新定价；第二，部分气球贷全程只还息（Interest-Only），本金一分不减，到期气球尾款等于原始贷款全额。签约前务必核实借款票据（Promissory Note）是否包含本金摊销。",
      },
      {
        title: "气球贷到期时有哪些应对选项？",
        content: "贷款期限届满时，借款人通常有三条出路：\n\n1. **全额结清。** 动用自有现金，或通过出售物业以净回款清偿尾款。虽非多数人的首选，但最为干净彻底。\n2. **再融资（Refinance）。** 最主流的做法：向原银行或新贷方申请一笔新的 5–10 年期商业贷款来置换到期余额。关键在于，新贷款会按**届时**的物业 NOI、新评估值与最新利率从零重新承销，而非沿用多年前的旧条款。\n3. **协商展期或修改条款。** 若物业经营良好，部分原贷方愿意协商展期或重组。但这属于商业谈判而非合同赋予的权利，提前数月沟通的成功率远高于临期前一周。\n\n务必提前预演下行风险：如果到期时物业估值下跌，LTV 可能不足以覆盖全部尾款；若 NOI 下滑，DSCR 可能卡在新银行门槛之外；若市场利率大涨，新月供可能超过现金流承载力。到期再融资是一次全新的独立承销。",
      },
      {
        title: "如何把握再融资窗口期？",
        content: "商业按揭经纪人反复强调的一条铁律是**尽早启动**：一般提前 6 至 18 个月筹备，**提前 12 至 18 个月**是最稳妥的窗口。原因很现实——修复一份再融资申请文件（如填补空置单元、跑出连续 12 个月漂亮的 T-12 报表）需要按月积累，留足一年余地能解决的问题，剩 60 天时往往束手无策。\n\n推荐时间轴：\n\n- **到期前 12–18 个月**：调出借款合同核实精确到期日、提前还款罚金条款与可承接性；按当下市场利率与最新 NOI 重算 DSCR 和 LTV。\n- **到期前 9–12 个月**：对接多家贷方或商业按揭经纪人，并针对短板整改——续签临期租约、压缩可控费用、预留流动性储备。\n- **到期前 3–6 个月**：下单第三方评估、锁定利率并推进交割。资料齐全时审批本身只需数周，但备齐尽调文件往往耗费更久，切忌拖到最后一个月。\n\n还需留意“无罚金开放窗口”：许多商业贷款在到期前最后 30 至 90 天免收提前还款罚金，过早再融资反而可能触发高额违约金，务必先看清条款再定交割日。",
      },
      {
        title: "商业贷款摊销的五大常见错误",
        content: "- **混淆贷款期限与摊销期**：按 25 年摊销的“10 年期贷款”第 10 年并未还清——上例中仍欠 $1,405,387.55。\n- **拖到第 9 年才想起气球尾款**：气球尾款往往是整笔交易最大的一笔现金流出，应在收购交割前就建好模型。\n- **想当然以为原银行会按原条件续贷**：再融资完全按新利率、新评估价和新 NOI 重新审批。\n- **按旧利率估算未来再融资**：测算再融资可行性必须用当下或加压后的新利率与新 NOI。\n- **没读提前还款条款就匆忙转贷**：高额收益维持罚金（Yield Maintenance）或替代担保费用可能吞噬全部降息收益。",
      },
    ],
    faqTitle: "常见问题解答 (FAQs)",
    faqs: [
      {
        question: "气球还款（Balloon Payment）是否就是到期剩余的贷款本金？",
        answer: "是的。气球尾款就是贷款期限届满时尚未偿还的全部本金余额——在文中案例里为还满 120 期后的 $1,405,387.55，它并不是叠加在余额之上的额外手续费。",
      },
      {
        question: "能否通过额外提前归还本金来缩小气球尾款？",
        answer: "通常可以——每多还 1 美元本金，不仅等额减少气球尾款，还能省下它后续本会产生的利息。但务必先核查贷款票据：部分商业贷款限制部分提前还款或收取违约金，某些 CMBS 证券化贷款更是严格锁死提前还款。",
      },
      {
        question: "如果到期无法完成再融资也无力支付气球尾款会怎样？",
        answer: "若到期日未能结清或置换余额，贷款即进入违约状态——这正是必须提前 12–18 个月筹划的原因。如果测算发现再融资缺口较大，应尽早与原贷方协商展期或重组，或提前筹备出售物业与引入新股本，拖到违约通知书送达时几乎已无回旋余地。",
      },
      {
        question: "摊销期是不是越长越好？",
        answer: "并非如此。以文中案例为例，30 年摊销比 20 年摊销每月少付约 $2,012，但第 10 年气球尾款高出约 $343,460 且总利息更多。长摊销是拿未来的大账单换眼前的现金流，应结合物业现金流与退出计划权衡，而不是一味追求最低月供。",
      },
      {
        question: "商业气球贷到期时法律与实务上如何处理？",
        answer: "到期日所有尚未摊销的本金余额须一次性清偿，通常通过再融资或出售物业完成，具体机制亦可参阅 [CFPB 气球还款官方说明](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/)。",
      },
    ],
    dataSourcesTitle: "参考来源与机构审贷标准",
    dataSources: [
      "Freddie Mac Multifamily，[Optigo® 固定利率贷款条款表（2026 年 4 月）](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 5–10 年期限搭配最长 30 年摊销及摊销口径 DCR 审贷标准。",
      "美国小企业管理局（SBA），[SBA 504 贷款计划](https://www.sba.gov/loans/504-loans/) — 10 年、20 年及 25 年固定利率债券结构。",
      "美国消费者金融保护局（CFPB），[什么是气球还款（Balloon Payment）？](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/) — 气球贷到期机制与再融资注意事项。",
    ],
    relatedTitle: "相关商业地产承销工具",
    relatedCalculators: [
      { title: "商业贷款月供与气球尾款计算器", slug: "loan-payment" },
      { title: "公寓大楼商业贷款计算器", slug: "apartment-building-mortgage" },
      { title: "DSCR 偿债覆盖率计算器", slug: "dscr" },
      { title: "Deal Analyzer 综合尽调工具", slug: "deal-analyzer" },
    ],
  },
  cashOnCashVsIrrGuide: {
    metaTitle: "Cash-on-Cash 现金回报率 vs IRR 内部收益率：核心差异与指标陷阱 | CRE Tools",
    metaDescription: "对比第一年现金回报率（CoC）与全周期内部收益率（IRR）：看懂各自的适用场景、杠杆放大效应与潜在退出估值陷阱。",
    h1: "Cash-on-Cash vs IRR：各自告诉你什么，又隐藏了什么",
    subtitle: "两处房产在某一个收益指标上可能完全相同，但在另一个指标上却天壤之别。认清两者的本质与常见误区。",
    sections: [
      {
        title: "Cash-on-Cash（现金回报率）衡量什么？",
        content: "Cash-on-Cash Return（现金回报率，简称 CoC）是指物业年度税前现金流除以您实际投入的自有现金总额，它反映的是单一年份（通常是持有第 1 年）的现金收益快照。\n\n**Cash-on-Cash 现金回报率 = 年度税前现金流 ÷ 初始总投入现金**\n\n年度税前现金流等于净营业收入（NOI）减去年度还贷总额；初始总投入现金则是首付款加上过户费及收购时垫付的其他现金，并非物业总买价。正因为贷款让您实际掏出的现金远小于总买价，财务杠杆会对 CoC 产生极强的放大或压缩效应。\n\nCoC 之所以是极佳的初筛指标，是因为它直击大多数新投资人的首要关切：**持有期间这栋楼能不能给我带来正现金流？** 如果 CoC 为负，意味着每个月都要往里贴钱。但它的局限也很明显：它不反映未来卖出能卖多少钱、期间还掉了多少贷款本金，也看不出第 3 年之后的变化。\n\n可随时使用我们的 [现金回报率 (Cash-on-Cash) 计算器](https://crecalculators.com/zh/calculators/cash-on-cash/) 快速测算任意标的。",
      },
      {
        title: "IRR（内部收益率）衡量什么？",
        content: "IRR（Internal Rate of Return，内部收益率）是使一笔投资全部现金流入与流出的净现值（NPV）恰好等于零的折现率。用通俗语言讲：它是计入“资金时间价值”后，让投入资金与全部产出资金达到平衡的复合年化收益率。第 1 年收到的 1 美元比第 5 年才收到的 1 美元更有价值，IRR 将这一点完整纳入数学计算。\n\n与单年静态的 CoC 不同，IRR 审视整个持有周期：涵括每年的经营现金分红，以及最终出售物业扣除剩余贷款余额后的净回款。这使其非常适合比较持有周期与收益节奏迥异的项目——一处前期分红很少但靠翻新暴涨卖出的增值盘，可能 CoC 很低但 IRR 很高；一处每年稳定分红但房价几乎不涨的收租盘，则可能 CoC 扎实而 IRR 温和。\n\n代价在于，IRR 高度依赖对未来的假设——未来售价、租金增速与持有年限的微小变化都会剧烈撬动最终数字。下文算例将直观展现这种敏感性。",
      },
      {
        title: "同一处物业，用两种指标完整演练",
        content: "为了把差异看透，下面将同一栋 12 单元多户公寓分别用两种指标逐步演算，每一步数字全部透明展示。\n\n**标的物业**：12 单元多户公寓。\n\n**收购与融资假设**\n\n- 收购价格：$400,000\n- 首付比例（20%）：$80,000\n- 过户费用：$5,000\n- 初始总投入现金：$80,000 + $5,000 = **$85,000**\n- 贷款本金：$400,000 − $80,000 = **$320,000**（6.5% 固定利率，25 年摊销）\n- 每月按揭月供：**$2,160.66**\n- 年度还贷总额：$2,160.66 × 12 = **$25,927.95**（取整 $25,928）\n\n**首年收入与运营支出**\n\n- 年度潜在毛租金：$42,000（月租 $3,500）\n- 空置准备（5%）：$42,000 × 0.05 = $2,100\n- 其他杂项收入（洗衣房、宠物费）：$1,500\n- 有效毛收入（EGI）：$42,000 − $2,100 + $1,500 = **$41,400**\n- 年度运营费用：$9,203（房产税 $3,400 + 保险 $1,800 + 维修 $2,300 + 管理费 $1,703）\n- 净营业收入（NOI）：$41,400 − $9,203 = **$32,197**\n\n**测算 Cash-on-Cash 现金回报率**\n\n- 年度税前现金流：NOI − 年还贷 = $32,197 − $25,928 = **$6,269**\n- Cash-on-Cash 现金回报率：$6,269 ÷ $85,000 = **7.38%**\n\n也就是说，第 1 年您投入的自有资金拿到约 7.38% 的现金回报——这就是 CoC 提供的全部信息，至于后面 4 年和卖出如何，它只字未提。\n\n**测算 5 年期 IRR**\n\n现在假设持有 5 年后卖出。为了算术透明，假设每年经营现金流维持在 $6,269（不计租金与费用增长，仅作简化教学假设而非市场预测）：\n\n- 第 5 年末毛售价：$460,000\n- 卖出交易成本（6%，含经纪佣金与过户费）：$460,000 × 0.06 = $27,600\n- 扣除费用后净售价：$460,000 − $27,600 = **$432,400**\n- 还款 60 期后剩余贷款本金：**$289,799**\n- 卖出净到手现金：$432,400 − $289,799 = **$142,601**\n\n整理 5 年全周期现金流序列：\n\n| 年份 | 现金流 |\n|------|-----------|\n| 第 0 年（收购投入） | −$85,000 |\n| 第 1 年 | +$6,269 |\n| 第 2 年 | +$6,269 |\n| 第 3 年 | +$6,269 |\n| 第 4 年 | +$6,269 |\n| 第 5 年 | +$6,269 + $142,601 = **+$148,870** |\n\n求解使上述流入现值恰好抵消 $85,000 初始投入的折现率，得出 **IRR 约 17.0%**（可手工验证：按 17% 折现五笔流入的现值约为 $85,100，略高于 $85,000，说明精确 IRR 略高于 17%）。\n\n**两项指标并列对比**\n\n| 指标 | 结果 | 涵盖范围 |\n|---------|--------|------------------|\n| Cash-on-Cash（第 1 年） | 7.38% | 单年税前现金流占初始现金投入之比 |\n| IRR（5 年持有期） | ~17.0% | 逐年现金流 + 卖出净收益 + 贷款本金偿还（含时间折现） |\n\nIRR 远高于 CoC 的原因一目了然：绝大部分回款都在第 5 年卖出时兑现。$142,601 的净卖出回款是单年现金流的二十余倍，它融合了 CoC 完全看不见的两大财富来源——$60,000 的物业增值（$460,000 减 $400,000）以及 5 年间偿还掉的 $30,201 贷款本金（$320,000 减 $289,799）。",
      },
      {
        title: "什么时候该看哪一个指标？",
        content: "当核心问题是“当期现金流”时看 **Cash-on-Cash**：物业在持有期间能不能自养？年度现金收益相比其他项目如何？它最适合长期收租型买家的初筛，也是检验物业能否靠租金养贷的直接标尺。\n\n当核心问题是“全周期总收益与资金效率”时看 **IRR**：整个项目从买入到退出总共赚多少、钱在什么时候回来？它适合横向比较节奏不同的标的（例如 10 年稳收租 vs 3 年翻新快进快出），也是私募机构、合伙人与增值改造项目普遍使用的沟通语言。\n\n一条久经考验的实战口诀：**用 Cash-on-Cash 做初筛，用 IRR 做深度承销**。首年现金流都通不过的项目通常不必费心算 IRR；通过初筛后再跑 IRR，且务必在多种退出假设下做敏感性测试。",
      },
      {
        title: "Cash-on-Cash 现金回报率的四大陷阱",
        content: "CoC 看似精确，实则完全取决于输入假设是否诚实，以下四个陷阱反复出现：\n\n**空置率陷阱。** 上例假设 5% 空置；若实际空置达 10%，有效毛收入跌至 $42,000 × 0.90 + $1,500 = $39,300，NOI 跌至 $30,097，税前现金流跌至 $4,169，CoC 直接从 7.38% 腰斩至 4.90%。单一项假设差 5 个百分点就砍掉三分之一回报，务必核查历史真实空置。\n\n**资本储备金陷阱。** NOI 虽扣除了日常运营费，但并未预留屋顶、暖通设备或退租大翻新的储备金。若每月预留 $200（全年 $2,400），真实可支配现金流降至 $3,869，CoC 从 7.38% 降至 4.55%。对完全不列储备金的卖家报价务必保持警惕。\n\n**盲视退出端风险。** CoC 看不见资产升贬与本金摊还：一栋楼可以每年分红 8%，却因最终贬值卖出而总账亏损；也可能每年只分 4%，却因稳步增值赚得盆满钵满。\n\n**忽略时间演变与税务。** CoC 只是单年税前快照，不体现租金递增、成本通胀，也不体现折旧与利息抵税效应，应作为起点快照而非长期预测。",
      },
      {
        title: "IRR 内部收益率的四大陷阱",
        content: "IRR 虽更全面，但也更容易被人为“调参美化”：\n\n**退出售价主导一切。** 上例中约 86% 的总回款集中在第 5 年卖出，因此 IRR 很大程度上是在押注 5 年后的售价。看下表灵敏度：\n\n| 第 5 年末毛售价 | 卖出净到手现金 | 5 年期 IRR |\n|---|---:|---:|\n| $430,000 | $114,401 | ~12.7% |\n| $460,000 | $142,601 | ~17.0% |\n| $490,000 | $170,801 | ~20.7% |\n\n售价上下仅浮动 $30,000（约 6.5%），IRR 就双向波动约 4 个百分点。看到诱人的高 IRR 时，第一反应应该是追问：它依赖的退出价与退出 Cap Rate 凭什么成立？\n\n**租金增速假设的复利魔术。** 上例假设租金零增长；若模型悄悄填入每年涨租 3%，每年现金流和退出估值会同步滚雪球，IRR 瞬间蹿升，但 IRR 数字本身并不会提醒你背后的增速假设过于乐观。\n\n**隐含再投资假设。** IRR 的数学公式默认您第 1 至第 4 年拿到的分红能够立刻按同样高昂的 IRR（如 17%）继续复利再投资，而现实中小额年度分红往往只能躺在低息活期或货币基金里，导致真实落袋复合回报常低于模型 IRR。\n\n**不反映绝对利润规模与风险路径。** $85,000 本金跑出 17% IRR 与 $500,000 本金跑出 12% IRR 完全不可仅靠百分比比较，后者赚取的绝对美元多得多。务必将 IRR 与总美元利润（或权益倍数 Equity Multiple）、持有期及底层风险并排审视。",
      },
      {
        title: "如何将两者结合使用？",
        content: "两个指标本身都没有错，错误的是只看其中一个。面向首次实操的稳健四步法：\n\n1. **用 Cash-on-Cash 初筛**：在保守空置率与储备金假设下，首年能否产生正现金流并达到您的最低要求？不达标直接跳过。\n2. **用 IRR 做全周期承销**：列出 5 年经营现金流并选定有依据的退出价格，在我们的 [IRR 内部收益率计算器](https://crecalculators.com/zh/calculators/irr/) 中测算年化回报。\n3. **对退出端做压力测试**：把预计售价下调 10%、空置率上调 5 个百分点后重算 IRR。若依然稳健，才是真好项目；若只有在最乐观退出价下才成立，那是模型在包装项目，而非项目本身优秀。\n4. **同步看绝对美元而非只看百分比**：结合总利润、权益倍数与总投入现金综合拍板。\n\n在 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 中，您可以一次输入跑通 NOI、Cap Rate、Cash-on-Cash、DSCR 与收支平衡全链路，避免在多个工具之间反复抄数出错。",
      },
    ],
    faqTitle: "常见问题解答 (FAQs)",
    faqs: [
      {
        question: "一处物业可能出现高 Cash-on-Cash 但低 IRR 吗？",
        answer: "完全可能。如果物业每年租金现金流很强，但资产长期不升值甚至贬值，或持有后期需要大额翻修资本开支，全周期 IRR 就会显著低于首年 Cash-on-Cash。当期高分红与全周期高总回报是两回事。",
      },
      {
        question: "IRR 很高但 Cash-on-Cash 很低甚至为负常见吗？",
        answer: "在增值改造（Value-Add）项目中非常常见。需要重装翻新的物业第 1 年可能亏损（负 CoC），但改造完成后大幅提租并高价退出，仍可产出极高 IRR。接受这种结构前，必须确认您有充足储备熬过前期负现金流，且退出估值扎实可信。",
      },
      {
        question: "比较两处物业时应该优先用哪一个指标？",
        answer: "取决于两笔交易的结构相似度。若持有期限和退出特征相近，Cash-on-Cash 足以快速横向对比；若持有周期、增值节奏或退出占比差异很大，则必须用 IRR——同时对比总美元利润，避免被小体量高百分比误导。",
      },
      {
        question: "多少 Cash-on-Cash 或 IRR 才算“好项目”？",
        answer: "不存在放之四海而皆准的数字，好坏取决于业态、区域、杠杆率与风险敞口。满租核心物业与半空置待翻新物业绝不能套用同一门槛。您应结合自身资金机会成本设定专属最低门槛（Hurdle Rate），再用它统一衡量每个标的。",
      },
      {
        question: "美债收益率上升如何影响商业地产的 IRR 与首年现金回报？",
        answer: "依据 [美联储 H.15 利率统计](https://www.federalreserve.gov/releases/h15/)，无风险国债收益率走高通常会推高商业按揭利率（压缩首年 Cash-on-Cash），并带动市场退出 Cap Rate 走阔（压低多年期 IRR 模型中的期末出售估值）。",
      },
    ],
    dataSourcesTitle: "参考来源与机构审贷标准",
    dataSources: [
      "美国货币监理署（OCC）监理手册，[商业地产信贷手册（第 2.0 版）](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 现金流、偿债覆盖与收益承销标准。",
      "美联储官网，[H.15 精选利率统计公报](https://www.federalreserve.gov/releases/h15/) — 10 年期美国国债无风险利率基准。",
      "文中演算数字均为用于教学原理演示的假设建模案例。",
    ],
    relatedTitle: "相关商业地产承销工具",
    relatedCalculators: [
      { title: "现金回报率 (Cash-on-Cash) 计算器", slug: "cash-on-cash" },
      { title: "IRR 内部收益率计算器", slug: "irr" },
      { title: "Deal Analyzer 综合尽调工具", slug: "deal-analyzer" },
      { title: "Cap Rate 资本化率计算器", slug: "cap-rate" },
    ],
  },
  buyVsLeaseGuide: {
    metaTitle: "买楼 vs 租楼决策框架：商业地产购置与租赁的全面财务分析 | CRE Tools",
    metaDescription: "企业选址决策模型：对比 5 年期与 10 年期买楼与租楼的总现金流、资产净值积累、税收折旧优惠及资本灵活性。",
    h1: "商业地产买 vs 租：决定企业资产配置的决策框架",
    subtitle: "企业选址决策：买楼还是租楼？绝不能只比月供与月租金。通过完整算例逐步拆解持有期对买租决策的逆转效应，也可在 [租买对比计算器](https://crecalculators.com/zh/calculators/lease-vs-buy/) 中代入自有数字测算。",
    sections: [
      {
        title: "决定买楼还是租楼的五大核心因素",
        content: "**1. 预计持有 / 使用年限。** 这是最具决定性的变量。买楼的摩擦成本高度集中在入场（首付、过户税费）与出场（卖出佣金）；使用时间越长，省下的复利租金越多、还掉的贷款本金也越厚。短持有惩罚买方，长持有奖励买方。\n\n**2. 全周期总现金流入与流出。** 切忌只比月供和月租，必须把买方的首付、过户费、按揭本息、房产税、保险与维护成本打包，减去未来卖出净回款，再与租方的全周期租金总和对比。\n\n**3. 资产增值与本金积累。** 拥有产权通过两条路径回馈企业：本金摊还虽慢却高度确定，每还一期贷款负债就少一分；物业增值弹性大却不确定，可能多年停滞甚至阶段性回调。\n\n**4. 税务影响。** 产权方通常可抵扣贷款利息并按建筑价值计提折旧，租户方则通常将租金作为当期经营费用全额税前扣除。税务往往略微偏向买楼，但具体幅度取决于企业实体架构与税率。\n\n**5. 灵活性与资金机会成本。** 租楼允许业务随增长灵活搬迁、扩租或缩减；买楼则要锁定一大笔首付资金，放弃这笔钱投向主业或其他资产的机会收益。两者皆有明确代价。",
      },
      {
        title: "完整演算案例：基准假设设定",
        content: "一家中小企业需要 4,000 平方英尺的自用商业办公/经营空间，面临“买下同类物业”与“签租约承租”二选一。\n\n**买楼方假设**\n\n- 购买价格：$1,200,000\n- 买方过户成本（律师、产权保险、验房、贷款费）：$36,000（占买价 3%；美国商业买方交割成本常见为 3%–5%）\n- 首付款：$300,000（25%；常规商业贷通常要求 20%–30% 首付）\n- 贷款本金：$900,000（7.5% 固定利率，25 年摊销）\n- 业主自付年度运营成本（房产税、保险、维护）：$18,000/年\n- 未来卖出成本：售价的 6%（商业交易佣金常见 3%–6% 叠加过户费）\n\n**租楼方假设**\n\n- 毛租金（Gross Rent）：$7,500/月（$90,000/年），运营费用已由房东包含在租金内\n- 租金年递增率：3% 复利递增（美国商业租约常见每年固定上调 2%–3%）\n- 无首付；为保持对比简洁，双方的可退还押金与搬迁费均暂不计入\n\n**基准情景**：假设房价零涨幅（0% 增值）。这是刻意的保守设定，用来检验不靠市场上涨红利时买楼本身的底色；后文再做年涨 2% 的敏感性对比。\n\n**先暂剥离税务与机会成本**：后文单独叠加测算，以便您看清每一项究竟把结论撬动了多少。所有数值四舍五入至整数美元。",
      },
      {
        title: "买楼逐项核算：5 年持有期",
        content: "**第 1 步：月供核算。** 按标准摊销公式计算，$900,000 贷款、年利率 7.5%（月利率 0.625%）、25 年（300 期）：\n\n$900,000 × 0.00625 ÷ (1 − 1.00625^−300) = **$6,651/月**，即每年 $79,811。\n\n**第 2 步：5 年累计现金流出**\n\n| 支出项目 | 金额 |\n|---|---|\n| 首付款 | $300,000 |\n| 买方过户成本 | $36,000 |\n| 60 期按揭月供（60 × $6,651） | $399,055 |\n| 5 年运营维护费（5 × $18,000） | $90,000 |\n| **5 年总现金流出** | **$825,055** |\n\n**第 3 步：5 年末产权与负债状态。** 还款 60 期后剩余贷款余额为 $825,593，累计归还本金 $74,407、支付利息 $324,648。利息一去不复返，归还的本金则留在了您的净资产里。\n\n**第 4 步：第 5 年末出售变现。** 物业按平价 $1,200,000 卖出，扣除 6% 卖出成本（$72,000）并清偿 $825,593 贷款余额后，净回款现金为：\n\n$1,200,000 − $72,000 − $825,593 = **$302,407**\n\n**第 5 步：5 年买楼净成本**\n\n$825,055 总流出 − $302,407 卖出净回款 = **$522,648**",
      },
      {
        title: "租楼逐项核算：5 年租赁期",
        content: "租金按每年 3% 复利递增：\n\n| 年份 | 年度租金 |\n|---|---|\n| 第 1 年 | $90,000 |\n| 第 2 年 | $92,700 |\n| 第 3 年 | $95,481 |\n| 第 4 年 | $98,345 |\n| 第 5 年 | $101,296 |\n| **5 年累计总租金** | **$477,822** |\n\n租楼没有首付，到期也没有房产净值可回收，5 年净成本即为 **$477,822**。",
      },
      {
        title: "5 年期结论：租楼胜出",
        content: "- 5 年买楼净成本：$522,648\n- 5 年租楼净成本：$477,822\n- **租楼比买楼省出 $44,826。**\n\n症结在于双边交易摩擦成本：买入花掉 $36,000，卖出又花掉 $72,000，进出合计高达 $108,000。而在短短 5 年内您仅归还了 $74,407 贷款本金，在房价不涨的前提下，所有权积累还不够覆盖一买一卖两道过户费与佣金。",
      },
      {
        title: "把时间拉长到 10 年：结论彻底反转",
        content: "用完全相同的参数延展至第 10 年。\n\n**买楼方。** 120 期按揭累计支付 $798,110，贷款余额降至 $717,458（累计归还本金 $182,542，支付利息 $615,568）。10 年累计总流出为首付 $300,000 + 过户费 $36,000 + 按揭月供 $798,110 + 运营费 $180,000 = **$1,314,110**。仍按平价 $1,200,000 卖出，扣 6% 卖出费（$72,000）与 $717,458 余额后净回款 **$410,542**，10 年买楼净成本为：\n\n$1,314,110 − $410,542 = **$903,568**\n\n**租楼方。** 第 6–10 年租金继续复利递增，额外支出 $553,927，10 年累计租金达 **$1,031,749**。\n\n**10 年期结论：买楼反超胜出 $128,181**（$1,031,749 − $903,568）。\n\n真正的盈亏反转点发生在**第 7 年**：第 6 年末租楼仍领先 $19,783，到第 7 年末买楼正式反超 $9,828，且优势逐年扩大。两股力量共同促成反转：本金归还（10 年达 $182,542）终于甩开了 $108,000 交易摩擦成本，同时租金年年复利上涨而固定利率月供始终锁定在 $6,651。\n\n| 持有年限 | 买楼净成本 | 租楼净成本 | 胜出方案 |\n|---|---|---|---|\n| 5 年 | $522,648 | $477,822 | 租楼省 $44,826 |\n| 10 年 | $903,568 | $1,031,749 | 买楼省 $128,181 |\n\n如果您希望把买楼方案当作一笔独立的 5 年资本投资来核算年化复利回报（计入首付、节省租金与退出净值），也可结合 [IRR 内部收益率计算器](https://crecalculators.com/zh/calculators/irr/) 进一步交叉评估。",
      },
      {
        title: "哪些变量会改写最终结论？",
        content: "**物业升值率。** 这是威力最大也最难预测的输入项。若房价按每年 2% 温和上涨，第 5 年末市值升至 $1,324,897、第 10 年末升至 $1,462,793，则 5 年买楼净成本骤降至 $405,245，**哪怕只拿 5 年买楼也反超胜出 $72,577**，10 年胜出幅度更扩大至 $375,207。实战教训是：把增值当成锦上添花的上行期权，绝不要指望靠涨价去拯救一笔算不过账的收购。\n\n**首付资金的机会成本。** $300,000 首付被锁定在砖头里就无法投向别处。若这笔钱在别处能获得 5% 年化收益，5 年复利增值 $82,884、10 年增值 $188,668。将这部分放弃的收益计入买楼成本后，5 年买楼成本升至 $605,532（租楼胜出 $127,710），10 年升至 $1,092,236（租楼依然胜出 $60,487）。在房价停滞且资金替代回报达 5% 的市场里，租楼在两个周期都能跑赢。\n\n**贷款利率。** 利率报价的影响远超直觉。同样贷款若利率为 6.5% 而非 7.5%，月供降至约 $6,077，每月立省约 $574（全年约 $6,888），1 个百分点的利差就足以把盈亏平衡年提前或推后整整一年。\n\n**首付比例与 SBA 504。** 符合条件的自用企业可通过 SBA 504（标准 50/40/10 结构：银行 50%、SBA 债券 40%、企业 10%）实现约 10% 低首付购楼，大幅降低初期资金占用与机会成本，但也须代入真实综合利率重跑整套框架。",
      },
      {
        title: "税务影响简述",
        content: "前文演算暂未计入所得税。一般而言，业主可将按揭利息作为经营费用抵扣，并依据美国国税局 IRS Publication 946 对非住宅商业建筑部分（不含土地）按 **39 年直线法**计提折旧（例如若全额 $1,200,000 均归属建筑，每年折旧约 $30,769；实务中须先扣除不可折旧的土地价值），但在未来出售时已计提折旧可能触发折旧追回税（Depreciation Recapture）。租户方则通常依据 IRS Publication 334 将经营用房租金全额作为普通营业费用税前扣除。税务总体略偏向买楼，具体节税幅度取决于企业实体性质、边际税率与州税政策，请务必让您的注册会计师（CPA）复核。",
      },
      {
        title: "业务灵活性本身也有真金白银的价值",
        content: "财务数字只占决策的一半。租楼赋予企业随团队扩张或收缩随时换址的自由，且大修风险通常按租约由房东承担，代价是租金持续攀升且无资产沉淀；买楼赋予控制权、稳定月供与长期净值积累，但退出周期动辄数月且需承担约 6% 卖出费，行业下行时还可能留下闲置重资产。最务实的判断法是先算出您的**盈亏平衡年**（本例为第 7 年），然后只问自己一个问题：“7 年后我是否高度确定企业仍然需要这处空间？”若不确定，优先租；若笃定，买楼非常值得深入推进。",
      },
    ],
    faqTitle: "常见问题解答 (FAQs)",
    faqs: [
      {
        question: "企业至少要自用多少年，买楼才比租楼划算？",
        answer: "这取决于您的具体价格、利率与租金，没有固定年数。本例在房价零涨幅且不计税时，盈亏交叉点在第 7 年；若叠加 2% 年增值，第 5 年起买楼就已胜出。请将您自己的报价代入 [租买对比计算器](https://crecalculators.com/zh/calculators/lease-vs-buy/) 测算专属反转年份。",
      },
      {
        question: "采用 10% 首付的 SBA 504 贷款会改变买租结论吗？",
        answer: "会从正反两面同时影响：前期首付从 $300,000 降至 $120,000，大幅减轻资金占用与机会成本；但贷款总额变大导致月供更高。净效果是否更利于买楼，取决于 SBA 债券部分的实际报价利率，请直接用真实报价代入模型验算。",
      },
      {
        question: "商业租约里的年度租金递增真的影响这么大吗？",
        answer: "非常大。按每年 3% 递增，10 年累计租金达 $1,031,749，比租金不变的 $900,000 多花出 $131,749。美国商业租约普遍自带 2%–3% 年递增条款，切忌只拿第 1 年租金做横向对比。",
      },
      {
        question: "如果签的是三网净租约（NNN Lease）该怎么对比？",
        answer: "在 NNN 租约下，租客除基础租金外还需自行承担房产税、保险与维护费。对比时必须把租方“基础租金 + 全部转嫁税保维费用”的总占用成本，拿去与买方“月供 + 运营费用”做同口径（Apples-to-Apples）比较。",
      },
      {
        question: "美国联邦税法对企业自用商业地产按多少年折旧？",
        answer: "依据美国国税局 [IRS Publication 946](https://www.irs.gov/forms-pubs/about-publication-946)，非住宅商业建筑通常按 39 年直线法（MACRS）计提折旧，土地价值不可折旧。",
      },
    ],
    dataSourcesTitle: "参考来源与机构审贷标准",
    dataSources: [
      "美国国税局（IRS），[Publication 946（资产折旧指南）](https://www.irs.gov/forms-pubs/about-publication-946) — 非住宅商业建筑 39 年直线法折旧规则（土地不折旧）。",
      "美国国税局（IRS），[Publication 334（小企业税务指南）](https://www.irs.gov/forms-pubs/about-publication-334) — 正常必要经营租金的税前抵扣规则。",
      "美国小企业管理局（SBA），[SBA 504 贷款计划](https://www.sba.gov/loans/504-loans/) — 企业自用商业地产 50/40/10 融资结构。",
    ],
    relatedTitle: "相关商业地产承销工具",
    relatedCalculators: [
      { title: "租买对比计算器", slug: "lease-vs-buy" },
      { title: "商业贷款月供与气球尾款计算器", slug: "loan-payment" },
      { title: "NOI 净营业收入计算器", slug: "noi" },
      { title: "Deal Analyzer 综合尽调工具", slug: "deal-analyzer" },
    ],
  },
  creUnderwritingChecklistGuide: {
    metaTitle: "商业地产承销核对清单：买楼前必须通过的 7 道检验关卡 | CRE Tools",
    metaDescription: "严谨的 7 关商业地产尽职调查核对清单：核实真实收入、审查隐藏开支、验证 Cap Rate、排查 DSCR 与测算压力抗跌底线。",
    h1: "商业地产承销核对清单：签约前必须通过的 7 道硬性检验",
    subtitle: "承销的本质不是为了找理由买入，而是在资金被锁定前找出足以放弃交易的致命硬伤。配合我们的 [商业地产交易承销全流程指南](https://crecalculators.com/zh/guides/how-to-underwrite-a-deal/)，按顺序逐关验证，任何一关不通过都应暂停——重新谈价、调整融资或果断放弃。",
    sections: [
      {
        title: "如何使用这份 7 关承销核对清单",
        content: "- **看盘前先写下硬门槛**：先书面定好您的最低 Cap Rate、最低 DSCR、最低 Cash-on-Cash 与最高收支平衡比率（BER）。如果看了项目再定标准，您只会下意识迁就项目。\n- **立足过去 12 个月实际账目（T-12），绝不轻信卖家 Pro Forma**：预测报表只是卖家对未来的美好宣称，历史账目才是既成事实；缺乏实际账目的数字一律按未核实处理。\n- **逐关独立复算**：用各单项计算器核验每道关卡，再在 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 中跑通全链路；若手工核算与工具结果有偏差，务必查清差异来源。\n- **每关明确记录“通过”或“不通过”**：一关不通过即停牌，切忌用其他关卡的高分去掩盖致命短板。",
      },
      {
        title: "第 1 关 — 核实真实收入",
        content: "收入端是多数挂牌房源水分最大的地方，卖家报价表只能当作调查线索而非事实。\n\n- [ ] **租约明细表（Rent Roll）与签署合同逐一核对**：逐套核验房号、租金、租期到期日。**通过**：100% 吻合；**不通过**：表上有租金但拿不出有效租约。\n- [ ] **空置率对照历史实际**：将卖家假设空置率与 T-12 实际空置率比对。**通过**：承销空置率等于或高于历史实际；**不通过**：实际空置 8% 却按 3% 测算。\n- [ ] **杂项收入有据可查**：洗衣、停车、宠物费、水电分摊（RUBS）均需核对银行进账流水或 T-12 报表。**通过**：历史实收可溯源；**不通过**：纯属凭空预测的未来收入。\n- [ ] **首年不计租金涨幅**：第 1 年只按在租真实租金建模。**通过**：首年零涨租假设；**不通过**：入场第一天就计入涨租预期。\n\n公式：有效毛收入（EGI）= 潜在毛收入 + 杂项收入 − 空置与坏账损失。可使用 [NOI 净营业收入计算器](https://crecalculators.com/zh/calculators/noi/) 核算。",
      },
      {
        title: "第 2 关 — 核实运营费用",
        content: "费用端是卖家最容易漏报的地方，每漏算 1 美元费用等同于凭空虚造 1 美元假收入。\n\n- [ ] **向税务评估部门核实房产税**：**通过**：税额匹配当前评估值及税率，且计入过户触发的重估增税；**不通过**：直接照搬卖家旧税单却忽略过户重估。\n- [ ] **获取书面保险报价而非沿用旧保单**：**通过**：拿到保险经纪正式报价单；**不通过**：照抄卖家前几年的低价保费。\n- [ ] **即便自管也要计提物业管理费**：市场第三方托管通常占 EGI 的 6%–10%。**通过**：预算已列支管理费；**不通过**：以“自己管”为由填 $0——您的时间有成本，且银行必然补扣。\n- [ ] **计提资本重置储备金**：多户公寓常见承销标准为每单元每年 $250–$300。**通过**：已按行业标准计提储备；**不通过**：完全忽略储备金。\n- [ ] **与 T-12 历史实际支出交叉核对**：**通过**：承销总费用在 T-12 实际值 ±10% 以内，或每项差异有充分书面依据；**不通过**：无理由比历史支出压低超 10%。\n- [ ] **无漏项**：水电、维修、行政、法务与退租翻新每项均有具体数字或明确为零的理由。\n\n公式：NOI = EGI − 运营费用。切记房贷本息、所得税、折旧与大型资本开支不属于运营费用。",
      },
      {
        title: "第 3 关 — 定价检验：Cap Rate（资本化率）",
        content: "Cap Rate = NOI ÷ 买价，用来检验在不含贷款的前提下，挂牌价对应多少无杠杆年化收益。\n\n- [ ] **基于您自己核实的 NOI 计算**：**通过**：使用第 1–2 关核实后的 NOI；**不通过**：沿用卖家 Pro Forma NOI。\n- [ ] **达到或高于您的目标门槛**：**通过**：实际 Cap Rate 不低于预设底线；**不通过**：低于底线，说明要价偏贵。\n- [ ] **对照同区市场基准交叉验证**：隐含估值 = NOI ÷ 市场 Cap Rate，结合周边已成交案例及公开研报比对（单租户净租均值可参阅 [The Boulder Group 2026 Q3 净租报告](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) 与本站 [美国城市 Cap Rate 基准指南](https://crecalculators.com/zh/guides/cap-rate-benchmarks-by-city/)）。**通过**：挂牌价在隐含估值约 10% 以内；**不通过**：无合理溢价支撑却显著高于隐含估值。\n- [ ] **不替未来画饼买单**：**通过**：按当前在租收入就能算过账；**不通过**：必须依赖涨租或降本才能合理。\n\n可使用 [Cap Rate 资本化率计算器](https://crecalculators.com/zh/calculators/cap-rate/) 完成定价检验。",
      },
      {
        title: "第 4 关 — 债务检验：DSCR（偿债覆盖率）",
        content: "DSCR = NOI ÷ 年度还贷总额，这是最容易一票否决交易的关卡，因为裁判是银行而非买家。不同业态常见参考门槛如下：机构多户贷款（如 [Freddie Mac Optigo® 固定利率贷款](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)）通常要求最低 1.25x 摊销口径 DCR；常规银行多户常见 1.20x–1.25x；办公与零售常见 1.25x–1.35x；酒店常需 1.35x 以上。\n\n- [ ] **使用真实书面贷款报价**：**通过**：利率与摊销期来自贷方书面报价单或条款清单；**不通过**：采用诱饵低利率或无法落地的只还息假设。\n- [ ] **达到或超过贷方底线**：**通过**：满足对应产品下限（机构多户 1.25x）；**不通过**：低于下限，贷方必将削减放款额迫使您追加首付。\n- [ ] **基于 T-12 实际 NOI 测算**：**通过**：按历史实际计算；**不通过**：仅在预测收入下勉强过关。\n\n使用 [DSCR 偿债覆盖率计算器](https://crecalculators.com/zh/calculators/dscr/) 进行核验。",
      },
      {
        title: "第 5 关 — 现金检验：Cash-on-Cash 现金回报率",
        content: "Cash-on-Cash = 年度税前现金流 ÷ 初始总投入现金。银行不规定此项，它代表您自己的投资回报底线。\n\n- [ ] **扣除全部费用后的真实正现金流**：**通过**：NOI 减去还贷总额与储备金后依然为正；**不通过**：只有不扣储备金时才勉强为正。\n- [ ] **达到或超过个人回报门槛**：**通过**：达到预置最低目标（例如稳定资产税前 5%）；**不通过**：回报不足以补偿锁定现金与承担风险的代价。\n- [ ] **分母计入全部真实前期现金**：**通过**：首付叠加过户费与初期必备资金；**不通过**：漏算过户费导致回报虚高。\n\n使用 [现金回报率 (Cash-on-Cash) 计算器](https://crecalculators.com/zh/calculators/cash-on-cash/) 测算首年现金收益，并用 [IRR 内部收益率计算器](https://crecalculators.com/zh/calculators/irr/) 检验含退出收益在内的 5 年全周期复合回报。",
      },
      {
        title: "第 6 关 — 抗跌压力检验：收支平衡比率（BER）",
        content: "收支平衡分析用来验证物业对抗空置与加息冲击的底线安全垫：\n\n- **收支平衡比率（BER）**= (运营费用 + 年度还贷总额) ÷ 有效毛收入（EGI）。多数商业贷方要求 BER 不超过 85%（低于 75% 属于非常稳健的保守水平）。\n- **盈亏平衡入住率（BEO）**= (运营费用 + 年度还贷总额) ÷ 潜在毛收入（GPI），衡量覆盖全部运营支出与房贷所需的最低物理出租率。\n\n- [ ] **BER 控制在 85% 以内**：**通过**：BER ≤ 85%；**不通过**：高于 85%，轻微空置波动就会吞光全部现金流。\n- [ ] **空置压力测试**：在基准上把空置率上调 5 个百分点重算。**通过**：DSCR 仍 ≥ 1.00x；**不通过**：跌破 1.00x，说明抗空置能力不足。\n- [ ] **利率压力测试**：利率上调 1% 重算。**通过**：DSCR 守住贷方底线或至少 ≥ 1.00x；**不通过**：加息 1% 即击穿现金流。\n\n使用 [收支平衡比率 (BER / BEO) 计算器](https://crecalculators.com/zh/calculators/break-even-ratio/) 完成压力核验。",
      },
      {
        title: "第 7 关 — 在 Deal Analyzer 中完成全案总复核",
        content: "在 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/) 中跑通完整联动链条（NOI、Cap Rate、Cash-on-Cash、DSCR、BER），任何一处输入偏差都会立即暴露。\n\n- [ ] **五项核心输出与分关手算一致**：Cap Rate、CoC、DSCR、BER 与 NOI 均在舍入误差内吻合；**不通过**：只要有一项对不上，务必查明输入差异。\n- [ ] **七关全部记录“通过”**：只要有一关未过，结论就是重谈价格或果断放弃，绝不抱着侥幸心理硬上。\n- [ ] **融资参数与书面报价完全一致**：工具中填入的利率、摊销期与贷款本金必须严格匹配贷方书面文件。",
      },
      {
        title: "完整实战案例：一处 20 单元公寓连过七关演练",
        content: "标的概况：20 单元多户公寓，单套月租 $750，挂牌要价 $1,600,000。买家预先写下门槛：Cap Rate ≥ 7.00%、DSCR ≥ 1.25x、税前 CoC ≥ 5.00%、BER ≤ 85%。\n\n**第 1 关 — 收入。** 潜在毛租金 = 20 × $750 × 12 = $180,000；核实 T-12 杂项收入（洗衣与杂费）$6,000，总潜在毛收入（GPI）= $186,000。因过去 12 个月实际空置 4.6%，按保守 5% 计提空置损失 = 0.05 × $186,000 = $9,300，有效毛收入（EGI）= $186,000 − $9,300 = $176,700。第 1 关：**通过**。\n\n**第 2 关 — 费用。** 房产税 $18,000（已与税务部门核实）；保险 $7,200（书面报价）；维修保养 $9,600；管理费按 EGI 8% 计 $14,136；房东承担水电 $6,000；资本重置储备金按 $250 × 20 套 = $5,000。总运营费用 = $59,936，NOI = $176,700 − $59,936 = $116,764。第 2 关：**通过**。\n\n**第 3 关 — Cap Rate。** $116,764 ÷ $1,600,000 = 7.30%，高于 7.00% 门槛。第 3 关：**通过**。\n\n**第 4 关 — DSCR。** 按 70% LTV 贷款 $1,120,000，书面报价 6.25% 利率、25 年摊销，月供 $7,388.30，年度还贷总额 = $7,388.30 × 12 = $88,660。DSCR = $116,764 ÷ $88,660 = 1.32x，高于 1.25x 门槛。第 4 关：**通过**。\n\n**第 5 关 — Cash-on-Cash。** 初始投入现金 = 首付 $480,000 + 过户费 $20,000 = $500,000；年度税前现金流 = $116,764 − $88,660 = $28,104；Cash-on-Cash = $28,104 ÷ $500,000 = 5.62%，高于 5.00% 门槛。第 5 关：**通过**。\n\n**第 6 关 — 收支平衡与压力测试。** 年度刚性支出 = OpEx $59,936 + 还贷 $88,660 = $148,596。相对 EGI（$176,700），**BER = 84.1%**（低于 85% 红线）；相对 GPI（$186,000），**BEO = 79.9%**（只要物理出租率不低于 79.9% 即可覆盖全部成本，远低于当前 95% 实租率）。第 6 关：**通过**。叠加压力测试：空置率升至 10% 时，EGI 降至 $167,400、NOI 降至 $108,208、DSCR 降至 1.22x（仍保正现金流 $19,548）；利率升至 7.25% 时，年还贷升至 $97,145、DSCR 降至 1.20x。项目能扛住差年景，但利率安全边际偏薄，谈判时值得争取锁息或微幅议价。\n\n**第 7 关 — Deal Analyzer 复核。** 将全部参数录入 [Deal Analyzer 综合尽调工具](https://crecalculators.com/zh/tools/deal-analyzer/)，五项核验输出一致：Cap Rate 7.30%、CoC 5.62%、DSCR 1.32x、BER 84.1%（BEO 79.9%）、NOI $116,764。最终结论：**七关全部通过**，在当前报价条件下具备融资可行性，但需重点关注利率锁定。",
      },
    ],
    faqTitle: "常见问题解答 (FAQs)",
    faqs: [
      {
        question: "如果一个项目只有一关不通过，其余六关全过，可以买入吗？",
        answer: "切勿拿其余关卡的通过去平均抵消。每一关检验的是不同维度的致命风险——再高的 Cap Rate 也救不了跌破银行底线的 DSCR。只要有一关失败就应停下来重谈买价、重组融资结构或果断放弃。",
      },
      {
        question: "承销应该用卖家的预测报表（Pro Forma）还是过去 12 个月实际账目（T-12）？",
        answer: "一律以实际账目（T-12）为准。Pro Forma 是卖家对未来的口头主张，T-12 才是经过验证的历史事实。若卖家预测远好于实绩，应按实绩出价，让卖家自己证明差额如何落地。",
      },
      {
        question: "我应该以多高的 DSCR 作为安全目标？",
        answer: "取决于贷款机构与业态：机构多户公寓通常要求 1.25x，常规银行多户常见 1.20x–1.25x，办公、零售与酒店往往更高。最可靠的做法是在承销前直接向贷方索取书面条款清单确认底线。",
      },
      {
        question: "这份 7 关核对清单适用于多户公寓以外的商业业态吗？",
        answer: "七道核心关卡通用，但具体阈值须按业态调整。例如单租户净租零售需额外重点审查租户主体信用，写字楼则面临更高 DSCR 与装修补贴（TI）预留要求。请沿用同一套框架并向贷方确认该业态对应门槛。",
      },
      {
        question: "为什么收支平衡比率（BER）要用有效毛收入（EGI）而不是潜在毛收入（GPI）做分母？",
        answer: "BER 公式 `(运营费用 + 年度还贷总额) ÷ EGI` 已提前计入正常化空置折损，更贴合 [OCC 商业地产信贷手册](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) 对审慎现金流承销的要求；而以 GPI 为分母的则是盈亏平衡入住率（BEO）。",
      },
    ],
    dataSourcesTitle: "参考来源与机构审贷标准",
    dataSources: [
      "Freddie Mac Multifamily，[Optigo® 固定利率贷款条款表（2026 年 4 月）](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 最低 1.25x 摊销口径 DCR 与 75%–80% LTV 标准。",
      "美国货币监理署（OCC）监理手册，[商业地产信贷手册（第 2.0 版）](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — 租约核实、压力测试与物理/环境尽调要求。",
      "The Boulder Group，[2026 年三季度净租赁研究报告（2026-10-07）](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) — 公开单租户净租赁 Cap Rate 基准。",
    ],
    relatedTitle: "相关商业地产承销工具",
    relatedCalculators: [
      { title: "Deal Analyzer 综合尽调工具", slug: "deal-analyzer" },
      { title: "NOI 净营业收入计算器", slug: "noi" },
      { title: "Cap Rate 资本化率计算器", slug: "cap-rate" },
      { title: "DSCR 偿债覆盖率计算器", slug: "dscr" },
    ],
  },
};
export const esNewGuides: NewGuidesBundle = {
  dscrCompleteGuide: {
    metaTitle: "Guía Completa de DSCR — Cobertura de Servicio de Deuda",
    metaDescription: "Domine el ratio DSCR en bienes ra\u00edces comerciales: criterios bancarios, requerimientos por tipo de activo, ejemplos pr\u00e1cticos y c\u00f3mo mejorar la cobertura.",
    h1: "La Gu\u00eda Completa de DSCR (Ratio de Cobertura del Servicio de la Deuda)",
    subtitle: "Al adquirir un inmueble comercial, un indicador determina la aprobaci\u00f3n del cr\u00e9dito: el DSCR. Descubra qu\u00e9 es, c\u00f3mo calcularlo y qu\u00e9 exigen los prestamistas.",
    disclaimer: "The figures and examples in this guide are estimates for educational purposes only and are not tax, legal, or lending advice; loan terms, thresholds, and requirements vary by lender, property, and market, so confirm the terms that apply to your deal with your lender and your own advisors before making any investment decision.",
    sections: [
      {
        title: "What Is DSCR?",
        content: "DSCR measures whether a property earns enough to pay its mortgage. It compares the property's net operating income (NOI) with its annual debt service \u2014 the total principal and interest payments due on the loan over a year.\n\n**DSCR = Net Operating Income \u00f7 Annual Debt Service**\n\nA DSCR of 1.25x means the property produces $1.25 of operating income for every $1.00 of loan payments. A DSCR of 1.00x means the property earns exactly enough to cover the mortgage, with nothing left over. Below 1.00x, the property does not earn enough from operations to pay its own loan.\n\nTwo inputs matter, and both are easy to get wrong:\n\n- **Net operating income (NOI)** is the property's income after operating expenses \u2014 property taxes, insurance, maintenance, management, and utilities \u2014 but before mortgage payments, income tax, and depreciation. It is not gross rent. If you are unsure how NOI is built, start with our [NOI calculator](https://crecalculators.com/en/calculators/noi/).\n- **Annual debt service** is the full year's mortgage payments: principal plus interest. If your loan has a monthly payment, multiply it by 12. Do not use a monthly payment against annual income, or the ratio will look twelve times better than it is.\n\nLenders care about DSCR because it is a cushion. If a tenant leaves, a roof needs replacing, or rents soften, the cushion is what keeps the loan payments coming. The bigger the cushion, the safer the loan looks to the lender.",
      },
      {
        title: "How to Calculate DSCR: A Worked Example",
        content: "Take a 20-unit apartment building. Here is the calculation, step by step.\n\n**Step 1: Gross potential rental income.**\n20 units \u00d7 $1,500 per month \u00d7 12 months = $360,000 per year.\n\n**Step 2: Subtract a vacancy allowance.**\nNot every unit is full every month. At a 5% vacancy allowance: $360,000 \u00d7 5% = $18,000. Effective gross income is $360,000 \u2212 $18,000 = $342,000.\n\n**Step 3: Subtract operating expenses.**\nSuppose annual operating expenses total $92,000: property tax $28,000, insurance $12,000, maintenance and repairs $18,000, property management $20,000, and utilities $14,000.\n\n**Step 4: Net operating income.**\n$342,000 \u2212 $92,000 = **$250,000 NOI**.\n\n**Step 5: Annual debt service.**\nThe loan requires $15,000 a month, so annual debt service is $15,000 \u00d7 12 = **$180,000**.\n\n**Step 6: Divide.**\nDSCR = $250,000 \u00f7 $180,000 = **1.39x**.\n\nThat means the building produces $1.39 of operating income for every $1.00 of loan payments, leaving a $70,000 annual cushion ($250,000 \u2212 $180,000) before the mortgage is at risk.\n\nTwo quick sensitivity checks show why the cushion matters. If NOI fell 10% \u2014 say a few units sat empty \u2014 NOI would drop to $225,000, and DSCR would fall to $225,000 \u00f7 $180,000 = **1.25x**, right at the threshold many agencias institucionales multifamily lenders require. And working backwards: if a lender required 1.25x, the most debt service this property could support would be $250,000 \u00f7 1.25 = **$200,000 a year**. The current $180,000 passes with $20,000 of headroom.\n\nTry your own numbers with our [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) \u2014 it runs the same calculation and shows how the ratio changes as income, expenses, or loan terms move.",
      },
      {
        title: "What DSCR Do Lenders Look For?",
        content: "There is no single required DSCR. The minimum depends on the property type, the lender, the market, and the strength of the borrower. But the ranges below are the ones lenders commonly work with for stabilized properties, and they are a good starting point for any first deal.\n\n| Property type | Illustrative screening DSCR |\n|---|---|\n| Multifamily (5+ units) | 1.20x\u20131.25x |\n| Industrial / warehouse | 1.20x\u20131.30x |\n| Retail | 1.25x\u20131.40x |\n| Office | 1.30x\u20131.45x |\n| Hospitality (hotels) | 1.40x\u20131.55x |\n\nMultifamily has the lowest floor because its income is spread across many units and demand is relatively steady. Office and hotels sit at the top because their income is more volatile \u2014 office leases roll over in large blocks, and hotel income can swing with the season and the economy.\n\nA few program benchmarks worth knowing:\n\n- **Agencias Institucionales multifamily ([Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)):** Institutional conventional multifamily term sheets list a minimum 1.25x amortizing DCR, which is why 1.25x is the benchmark you will hear most often in apartment deals.\n- **HUD / FHA insured multifamily ([HUD Section 207/223(f)](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f)):** Commonly modeled around 1.15x\u20131.20x in illustrative multifamily underwriting comparisons.\n- **[SBA 504 Loans](https://www.sba.gov/loans/504-loans/):** For owner-occupied commercial real estate (50/40/10 structure with ~10% borrower injection), participating lenders commonly screen around 1.15x\u20131.25x depending on borrower cash flow and property type.\n\nTreat every number above as a typical range, not a guarantee. A strong sponsor with a long track record can sometimes borrow at a lower DSCR; a weak market, a single-tenant property, or a loan with near-term lease expirations can push the requirement higher. The only number that matters for your deal is the one your lender quotes \u2014 confirm it before you go under contract.",
      },
      {
        title: "How Lenders Actually Use DSCR",
        content: "Knowing the formula is not the same as knowing how a lender applies it. Four things surprise first-time borrowers:\n\n**Lenders use their own NOI, not the seller's.** The seller's numbers are a starting point. An underwriter will strip out one-time income, apply a market vacancy rate instead of the seller's optimistic one, add a management fee even if you plan to self-manage, and deduct replacement reserves for roofs, appliances, and other capital items. The lender's NOI is almost always lower than the seller's \u2014 and the DSCR they calculate is lower too. Expect the gap and underwrite to the lender's version, not the marketing package.\n\n**DSCR and LTV are tested together.** A property can pass the loan-to-value test and still fail on cash flow. Lenders size the loan to whichever test produces the smaller number. If the value supports a $2.5 million loan but the DSCR only supports $2.2 million, the loan is $2.2 million.\n\n**Some lenders stress-test the ratio.** Instead of today's rate and occupancy, they may test DSCR at a higher interest rate, a higher vacancy rate, or both. A deal that passes at 1.30x today but only 1.10x under stress may still get a smaller loan or a higher rate.\n\n**DSCR is often a loan covenant, not just an approval test.** Many commercial mortgages require the borrower to maintain DSCR above a threshold \u2014 often 1.20x or 1.25x \u2014 tested quarterly for the life of the loan. Falling below it can be a technical default even if every payment was made on time, and can let the lender freeze distributions or demand a paydown. Check the covenant language before you sign, not after.\n\nOne more caution: interest-only periods make DSCR look better than it is, because the payment is lower while no principal is being repaid. Agencias Institucionales guidance generally requires DSCR to be calculated on the fully amortizing payment even during an interest-only period. If a deal only works on interest-only payments, it does not really work.",
      },
      {
        title: "How to Improve Your DSCR",
        content: "DSCR has only three levers: raise income, cut expenses, or reduce the debt service. Using the apartment building from the worked example \u2014 NOI $250,000, debt service $180,000, DSCR 1.39x \u2014 here is what each lever does.\n\n**Raise the income.** A $150-per-month rent increase across all 20 units adds $36,000 a year to gross income. After the 5% vacancy allowance, NOI rises by about $34,200, to roughly $284,000. DSCR becomes $284,200 \u00f7 $180,000 = **1.58x**. Rent increases are the most powerful lever, but only if the market supports them \u2014 check comparable rents before assuming the increase sticks, and remember a lender will want to see the higher rents actually collected before crediting them.\n\n**Cut operating expenses.** Reducing expenses by $12,000 a year \u2014 renegotiating insurance, cutting a wasteful service contract, fixing a leak that was driving up water bills \u2014 raises NOI to $262,000. DSCR becomes $262,000 \u00f7 $180,000 = **1.46x**. Expense cuts work immediately, but do not cut maintenance that protects the building's value; deferred maintenance shows up later as capital spending or lower rents.\n\n**Reduce the debt service.** A larger down payment means a smaller loan and a smaller payment. A longer amortization schedule spreads the same loan over more years and lowers the annual payment. Refinancing to a lower rate does the same. For example, if the monthly payment fell from $15,000 to $13,500, annual debt service would drop to $162,000, and DSCR would rise to $250,000 \u00f7 $162,000 = **1.54x**. The trade-off is real: longer amortization means slower equity build-up and more total interest paid, so weigh the higher DSCR against the long-term cost.\n\nThe honest version of \"improving DSCR\" is improving the property or the loan \u2014 not reworking the spreadsheet. Lenders underwrite to their own income assumptions, so a DSCR that only exists in your model will not survive their review.",
      },
      {
        title: "Common DSCR Mistakes",
        content: "First-time buyers make the same errors again and again. Avoid these six:\n\n1. **Using gross income instead of NOI.** Gross rent is not what services the loan. Subtract vacancy and operating expenses first, or the ratio is meaningless.\n2. **Forgetting replacement reserves.** Roofs, HVAC systems, and appliances wear out. Many lenders deduct a reserve \u2014 often a set amount per unit per year \u2014 before calculating NOI. A deal that ignores reserves overstates DSCR.\n3. **Trusting the seller's pro forma.** Seller projections assume full occupancy, no surprises, and the cheapest possible expenses. Underwrite to the trailing twelve months of actuals, then adjust for what you can verify.\n4. **Mixing monthly and annual figures.** The most common arithmetic error in DSCR is dividing annual NOI by a monthly payment. Keep both sides of the formula annual.\n5. **Ignoring the balloon payment.** Many commercial loans amortize over 25 or 30 years but come due in 5, 7, or 10 years. DSCR tells you whether you can make the monthly payments \u2014 it says nothing about whether you can refinance or repay the balloon when it comes due. Check the exit, not just the coverage.\n6. **Treating 1.25x as a universal pass mark.** It is a common floor for stabilized multifamily, not a rule for every property type, lender, or market. Office, retail, and hotels typically need more, and any lender can ask for more on a specific deal.",
      },
      {
        title: "DSCR vs. Other Metrics",
        content: "DSCR is one of several ratios lenders watch, and it answers a different question from each of the others:\n\n- **Loan-to-value (LTV)** asks how much of the property's value is borrowed. It is about the collateral; DSCR is about the cash flow.\n- **Debt yield** (NOI divided by the loan amount) is another cash-flow test, and some lenders prefer it because it does not depend on the interest rate or amortization schedule.\n- **Retorno sobre efectivo** measures the return on your equity \u2014 the cash left after debt service, divided by the cash you invested. DSCR tells you whether the loan is safe; cash-on-cash tells you whether the deal is worth it to you.\n\nA good deal usually passes all of them. A deal that passes DSCR but fails debt yield, or passes LTV but fails DSCR, is a deal to look at more closely before committing.",
      },
    ],
    faqTitle: "Preguntas Frecuentes (FAQs)",
    faqs: [
      {
        question: "What is a good DSCR for commercial real estate?",
        answer: "For most stabilized properties, 1.25x or higher is considered good \u2014 it means the property earns 25% more than its loan payments require. Multifamily deals often close at 1.20x\u20131.25x, while office, retail, and hotels typically need 1.30x or more. The right target depends on the property type, the lender, and the market.",
      },
      {
        question: "Can I get a loan with a DSCR below 1.00x?",
        answer: "Generally not for a stabilized property \u2014 a DSCR below 1.00x means the property cannot pay its own mortgage from operations. Exceptions exist for transitional deals, where a lender may accept a low starting DSCR if the borrower brings significant reserves, a strong business plan, and a credible path to higher income. Expect a smaller loan, a higher rate, and recourse in that case.",
      },
      {
        question: "Does DSCR use NOI or cash flow after taxes?",
        answer: "DSCR uses NOI: income after operating expenses, before mortgage payments, income tax, and depreciation. Some lenders go one step further and use net cash flow after replacement reserves, which produces a slightly lower \u2014 and stricter \u2014 ratio. Ask your lender which definition they use, because the same property can show two different DSCRs depending on the answer.",
      },
      {
        question: "Why is my lender's DSCR lower than the one I calculated?",
        answer: "Because the lender underwrites NOI differently: they apply their own vacancy assumption, add a management fee, deduct replacement reserves, and remove one-time income the seller included. Each adjustment lowers NOI and therefore lowers DSCR. Run your own numbers with conservative assumptions before you submit them, and the gap will be smaller.",
      },
      {
        question: "How do lenders calculate DSCR on an interest-only commercial loan?",
        answer: "Institutional lenders generally size the loan using the full amortizing principal-and-interest payment rather than the lower interest-only payment, as documented in the [Freddie Mac Optigo® Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)."
      },
    ],
    dataSourcesTitle: "Fuentes y Est\u00e1ndares Institucionales",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR, 75%–80% max LTV, and up to 30-year amortization.", "HUD Multifamily, [Section 207/223(f) Mortgage Insurance](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f) — multifamily acquisition and refinancing program overview.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — supervisory DSCR underwriting and stress testing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — owner-occupied CRE 50/40/10 financing structure."],
    relatedTitle: "Herramientas de Evaluaci\u00f3n Financiera",
    relatedCalculators: [{"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Debt Yield Calculator", "slug": "debt-yield"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  loanAmortizationGuide: {
    metaTitle: "Amortización Comercial y Créditos Balloon: Guía CRE",
    metaDescription: "Comprenda tablas de amortizaci\u00f3n comercial, plazos frente a amortizaci\u00f3n, pagos balloon y cu\u00e1ndo refinanciar.",
    h1: "Amortizaci\u00f3n de Pr\u00e9stamos Comerciales y Cr\u00e9ditos Balloon",
    subtitle: "Comprenda la discrepancia entre el plazo del pr\u00e9stamo y el per\u00edodo de amortizaci\u00f3n, c\u00f3mo interpretar la tabla y cu\u00e1ndo planificar un refinanciamiento.",
    disclaimer: "The figures and examples in this guide are estimates for education only, based on the assumptions stated in the text. They are not tax, legal, or lending advice, and actual loan terms \u2014 including rates, amortization periods, prepayment penalties, and refinance requirements \u2014 vary by lender, program, property, and market conditions. Confirm all terms with your lender and your own advisors before making a decision.",
    sections: [
      {
        title: "Amortization vs. loan term: the two numbers that matter",
        content: "**Amortization** is the schedule your monthly payment is calculated against. **Loan term** is how long the agreement actually lasts before the lender wants its money back. On a home loan the two usually match: borrow over 30 years, repay over 30 years, and the balance hits zero on the last payment. Commercial lending usually separates them.\n\nA typical conventional commercial mortgage runs a term of 5 to 10 years, with payments calculated as though the loan lasted 20 to 25 years. Because the amortization schedule runs longer than the term, only a small part of the principal is paid off by the time the term ends \u2014 and the rest comes due in one lump sum. That lump sum is the **balloon payment**.\n\nLenders write loans this way because a shorter term lets them reprice the risk and re-underwrite the property every few years instead of locking in a rate for decades. Borrowers accept it because the longer amortization keeps the monthly payment lower, which keeps cash flow \u2014 and the debt service coverage ratio \u2014 healthier in the early years. The trade is that the debt is not gone when the term ends: you refinance it, sell the property, or pay it off.\n\nOne exception: SBA-backed loans can amortize fully over up to 25 years with no balloon.",
      },
      {
        title: "How to read an amortization table",
        content: "An amortization table has one row per monthly payment, and every row has the same four numbers:\n\n- **Payment** \u2014 the same every month on a fixed-rate loan.\n- **Interest** \u2014 the current balance multiplied by the monthly interest rate.\n- **Principal** \u2014 whatever is left of the payment after interest.\n- **Remaining balance** \u2014 the old balance minus the principal portion.\n\nThe pattern to look for: the payment never changes, but the split inside it does. Early on almost everything goes to interest, because the balance is at its largest. As the balance falls, the interest portion shrinks and the principal portion grows \u2014 the same payment, gradually buying more principal each month.\n\nHere are the first three months of the worked example below ($1,800,000 at 6.75%, 25-year amortization; monthly rate 6.75% \u00f7 12 = 0.5625%).\n\n| Month | Payment | Interest | Principal | Balance |\n|---:|---:|---:|---:|---:|\n| 1 | $12,436.41 | $10,125.00 | $2,311.41 | $1,797,688.59 |\n| 2 | $12,436.41 | $10,112.00 | $2,324.41 | $1,795,364.18 |\n| 3 | $12,436.41 | $10,098.92 | $2,337.48 | $1,793,026.70 |\n\nCheck the first row yourself: month 1 interest is $1,800,000 \u00d7 0.005625 = $10,125.00. The principal portion is $12,436.41 \u2212 $10,125.00 = $2,311.41, and the balance falls to $1,800,000 \u2212 $2,311.41 = $1,797,688.59. In month 2 the interest is calculated on that smaller balance, so it drops to $10,112.00 and the principal portion rises to $2,324.41. The principal portion grows by only about $13 a month at first \u2014 that slow start is why so little of the loan is repaid in the early years.",
      },
      {
        title: "Worked example: a $1,800,000 loan at 6.75%",
        content: "Suppose you buy a 36-unit apartment building for $2,400,000. You put $600,000 down (25%) and borrow $1,800,000, fixed at 6.75%, amortized over 25 years, with a 10-year term \u2014 a common structure, often written as \"10/25.\"\n\n### Step 1: the monthly payment\n\nThe payment formula is:\n\n**M = P \u00d7 [r(1 + r)^n] \u00f7 [(1 + r)^n \u2212 1]**\n\nwhere P is the loan amount, r is the monthly rate, and n is the number of payments in the amortization schedule.\n\n- P = $1,800,000\n- r = 0.0675 \u00f7 12 = 0.005625\n- n = 25 \u00d7 12 = 300\n\n(1.005625)^300 \u2248 5.3804, so:\n\nM = $1,800,000 \u00d7 0.005625 \u00d7 5.3804 \u00f7 (5.3804 \u2212 1) = $1,800,000 \u00d7 0.0069091 \u2248 **$12,436.41 per month**\n\nAnnual debt service is $12,436.41 \u00d7 12 = **$149,237**. As a sense-check: if the building's net operating income (NOI) is $195,000 a year, the debt service coverage ratio is $195,000 \u00f7 $149,237 \u2248 **1.31x** \u2014 the kind of cushion lenders typically want to see.\n\n### Step 2: the first year \u2014 mostly interest\n\nAdd up the first 12 rows of the table:\n\n- Interest paid in year 1: **$120,625.59**\n- Principal paid in year 1: **$28,611.29**\n- Balance after 12 payments: $1,800,000 \u2212 $28,611.29 = **$1,771,388.71**\n\nRoughly 81 cents of every dollar paid in year 1 went to interest \u2014 normal for a long amortization schedule, and the first thing first-time borrowers get wrong: after a year of payments, you have repaid less than 2% of the loan.\n\n### Step 3: the halfway mark and the balloon\n\nThe remaining balance after any number of payments follows this formula:\n\n**Balance = P(1 + r)^k \u2212 M \u00d7 [((1 + r)^k \u2212 1) \u00f7 r]**\n\nwhere k is the number of payments made. After 5 years (60 payments) the balance is $1,635,586.02 \u2014 you have repaid $164,413.98, about 9% of the loan.\n\nAfter 10 years (120 payments) the term ends, and the balance is:\n\nBalance = $1,800,000 \u00d7 (1.005625)^120 \u2212 $12,436.41 \u00d7 [((1.005625)^120 \u2212 1) \u00f7 0.005625] = **$1,405,387.55**\n\nThat is your balloon payment. The 10-year totals behind it:\n\n- Total paid over 10 years: $12,436.41 \u00d7 120 = **$1,492,368.89**\n- Principal repaid: $1,800,000 \u2212 $1,405,387.55 = **$394,612.45**\n- Interest paid: $1,492,368.89 \u2212 $394,612.45 = **$1,097,756.45**\n\nAfter 10 years of on-time payments you still owe 78% of what you borrowed. That is not a mistake \u2014 it is what a 25-year amortization schedule does on a 10-year term. To run your own numbers, our [loan payments calculator](https://crecalculators.com/en/calculators/loan-payment/) shows the same payment, principal-versus-interest split, and balloon balance; for a multifamily purchase like this one, the [apartment building mortgage calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/) runs the same math with property-level inputs.",
      },
      {
        title: "What changes the payment: the rate and the amortization length",
        content: "Two choices move the payment more than anything else. First, the rate \u2014 same $1,800,000 loan, same 10-year term, same 25-year amortization:\n\n| Rate | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 6.00% | $11,597.43 | $1,374,335.65 |\n| 6.50% | $12,153.73 | $1,395,204.47 |\n| 6.75% | $12,436.41 | $1,405,387.55 |\n| 7.00% | $12,722.03 | $1,415,401.14 |\n| 7.50% | $13,301.84 | $1,434,915.19 |\n\nA 1.5-point rise in the rate \u2014 from 6.00% to 7.50% \u2014 adds about $1,704 a month, or roughly $20,450 a year, to the same loan. Notice the balloon barely moves: the rate mostly changes how much of each payment is interest, not how much principal you repay.\n\nSecond, the amortization length. Same loan at 6.75%, same 10-year term:\n\n| Amortization | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 20 years | $13,686.55 | $1,191,958.00 |\n| 25 years | $12,436.41 | $1,405,387.55 |\n| 30 years | $11,674.77 | $1,535,417.98 |\n\nStretching the amortization from 20 to 30 years saves about $2,012 a month \u2014 real money against the property's cash flow. But it leaves a balloon about $343,460 larger and costs more total interest. A longer amortization is not free money; it trades today's cash flow for a bigger bill at maturity.",
      },
      {
        title: "How balloon loans work",
        content: "Balloon structures are written as term over amortization: a \"5/25\" is a 5-year term on a 25-year schedule; \"7/25\" and \"10/25\" work the same way. During the term you make ordinary monthly payments, sized as though the loan ran the full amortization period. At maturity the remaining balance comes due in full \u2014 there is no final small payment that clears it.\n\nTwo details catch first-time borrowers out. First, the rate is usually fixed only for the term, so a refinance at maturity reprices at whatever rates are then \u2014 the payment above is the payment for this loan, not a promise about the next one. Second, some balloon loans are interest-only, so the balance never falls and the balloon equals the full original loan amount. Check whether your loan amortizes; the note will say so.",
      },
      {
        title: "What happens at maturity",
        content: "When the term ends, you have three options:\n\n1. **Pay it off.** This works if you have the cash, or if a sale covers the balance with room to spare. Few first-time buyers plan on this, but it is the cleanest exit.\n2. **Refinance.** The most common path: take out a new loan \u2014 usually another 5- to 10-year term on a fresh amortization schedule \u2014 to pay off the balloon. The new loan is underwritten from scratch on the property's current income and value and on current rates, not on the terms you closed with years ago.\n3. **Ask the lender to extend or modify.** Some lenders will extend the term or restructure the loan, particularly if the property is performing. This is a negotiation, not a right, and it is far easier to get when you ask months ahead than when maturity is next week.\n\nWhat can go wrong is also worth naming. If the property's value has fallen, the loan-to-value may be too high for a lender to cover the full balloon. If NOI has slipped, the debt service coverage ratio may fail the new lender's test. If rates have risen, the new payment may exceed what the cash flow supports. A maturing loan is a brand-new underwrite of the property and the borrower as they exist today \u2014 your original closing terms do not carry over.",
      },
      {
        title: "Timing a refinance",
        content: "The single most repeated advice in commercial mortgage broker guides is to start early: generally 6 to 18 months before maturity, with 12 to 18 months the most commonly recommended window. The reason is practical \u2014 the things that fix a refinance file, like re-leasing vacant space or building a clean 12 months of operating results, take months, and a file with a year of runway can fix problems a file with sixty days cannot.\n\nA workable timeline:\n\n- **12 to 18 months out:** pull the note and confirm the maturity date, prepayment terms, and assumability. Run DSCR and loan-to-value at today's rates and value, not the closing numbers.\n- **9 to 12 months out:** talk to lenders or a broker, and fix what the numbers show \u2014 renew a weak lease, cut a controllable expense, hold back a distribution.\n- **3 to 6 months out:** order the appraisal, lock the rate, and close. A complete application generally closes in weeks, but gathering the package takes longer \u2014 do not plan on the last month.\n\nOne timing detail: many commercial loans have an open prepayment window in the final 30 to 90 days before maturity with no penalty. Refinancing earlier can trigger a charge, so the cheapest refinance date is not always the earliest. Read the prepayment section before picking a closing date.",
      },
      {
        title: "Common mistakes",
        content: "- **Confusing the term with the amortization.** A \"10-year loan\" on a 25-year schedule is not paid off in 10 years \u2014 $1,405,387.55 is still owed in the example above.\n- **Ignoring the balloon until year nine.** The balloon is the largest single number in the deal. Model it at closing, not at maturity.\n- **Assuming the same lender refinances on the same terms.** The refinance is a new loan at new rates against a new appraisal.\n- **Underwriting the refinance at the old rate.** Run the next loan at today's rates and today's NOI; the old ones are gone.\n- **Refinancing early without reading the prepayment clause.** An early refinance can cost more in penalties than it saves in rate.",
      },
    ],
    faqTitle: "Preguntas Frecuentes (FAQs)",
    faqs: [
      {
        question: "Is the balloon payment the same as the remaining loan balance?",
        answer: "Yes. The balloon is whatever principal is still outstanding when the term ends \u2014 in the worked example, $1,405,387.55 after 120 payments. It is not a separate fee on top of the balance.",
      },
      {
        question: "Can I make extra principal payments to shrink the balloon?",
        answer: "Usually yes \u2014 every extra dollar of principal cuts the balloon by the same amount plus the interest it would have accrued. But check your note first: some loans limit extra payments or charge a prepayment penalty, and on some conduit (CMBS) loans extra principal is restricted.",
      },
      {
        question: "What happens if I cannot refinance or pay the balloon at maturity?",
        answer: "The loan is in default if the balance is not paid or replaced by the maturity date \u2014 which is why starting 12 to 18 months early matters. If the numbers do not work, talk to the current lender well ahead of maturity about an extension or modification, and consider a sale or additional equity. Waiting until the maturity notice arrives leaves almost no options.",
      },
      {
        question: "Is a longer amortization always better?",
        answer: "No. On the example loan, a 30-year amortization instead of 20 cuts the payment by about $2,012 a month but leaves a balloon about $343,460 larger and costs more total interest. Longer amortization buys cash flow today and sends a bigger bill to maturity \u2014 choose the schedule that fits the property's cash flow and your plan for the balloon, not simply the lowest payment.",
      },
      {
        question: "What happens when a commercial balloon loan reaches maturity?",
        answer: "At maturity, the remaining unamortized principal balance becomes due in full — typically paid through refinancing or a property sale, as explained in the [CFPB Balloon Payment Guide](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/)."
      },
    ],
    dataSourcesTitle: "Fuentes y Est\u00e1ndares Institucionales",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 5- to 10-year terms with up to 30-year amortization schedules and amortizing DCR sizing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 10-, 20-, and 25-year fixed-rate debentures.", "Consumer Financial Protection Bureau, [What is a balloon payment?](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/) — balloon maturity mechanics and refinancing considerations."],
    relatedTitle: "Herramientas de Evaluaci\u00f3n Financiera",
    relatedCalculators: [{"title": "Loan Payment Calculator", "slug": "loan-payment"}, {"title": "Apartment Building Mortgage Calculator", "slug": "apartment-building-mortgage"}, {"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  cashOnCashVsIrrGuide: {
    metaTitle: "Cash-on-Cash vs TIR (IRR): Comparación y Trampas CRE",
    metaDescription: "Compare el rendimiento en efectivo del primer a\u00f1o (CoC) con la tasa interna de retorno (TIR): cu\u00e1ndo usar cada una y qu\u00e9 trampas evitar.",
    h1: "Retorno Cash-on-Cash vs IRR (TIR): Qu\u00e9 Revela y Qu\u00e9 Oculta Cada M\u00e9trica",
    subtitle: "Dos inmuebles pueden lucir id\u00e9nticos bajo una m\u00e9trica y completamente diferentes bajo la otra. Aprenda a interpretarlas conjuntamente.",
    sections: [
      {
        title: "What Retorno sobre Efectivo Measures",
        content: "Retorno sobre efectivo is the annual pre-tax cash flow from a property divided by the total cash you invested. It is a snapshot of one year, usually the first year.\n\n**Retorno sobre efectivo = annual pre-tax cash flow / total cash invested**\n\nAnnual pre-tax cash flow is net operating income (NOI) minus annual debt service. Total cash invested is your down payment plus closing costs and any other cash you put in at purchase. It is not the purchase price. If you buy with a loan, your cash invested is much smaller than the price, which is exactly why leverage makes this number move so much.\n\nCash-on-cash is a good screening tool because it answers the question most new investors actually have: does this property pay me while I own it? If the number is negative, the property costs you money every month. It does not tell you what the property will be worth when you sell it, how much of the loan you will have paid down, or what happens in year three.\n\nRun the numbers for any property with the [cash-on-cash calculator](https://crecalculators.com/en/calculators/cash-on-cash/).",
      },
      {
        title: "What IRR Measures",
        content: "IRR, the internal rate of return, is the discount rate that makes the net present value (NPV) of all the cash flows from an investment equal to zero. In plain language: it is the annualized rate of return that makes the money going in and the money coming out balance each other when you account for the time value of money. A dollar received in year five is worth less than a dollar received in year one, and IRR builds that into the answer.\n\nUnlike cash-on-cash, IRR looks at the entire hold period: the yearly cash flow plus the money you get back when you sell, minus the loan balance still owed. That makes it the right tool for comparing deals with different hold periods and exit profiles. A property that pays little now but sells for much more can have a high IRR and a low cash-on-cash return. A property that pays well every year but never appreciates can have a solid cash-on-cash return and a modest IRR.\n\nThe trade-off is that IRR depends on assumptions about the future \u2014 the sale price, the rent growth, the holding period \u2014 and small changes in those assumptions move the answer a lot. You will see exactly how much in the example below.",
      },
      {
        title: "The Same Property, Worked Both Ways",
        content: "To see the difference clearly, take one property and run it through both measures. Every number below is shown step by step.\n\n**The property:** a 12-unit apartment building.\n\n**Purchase and financing**\n\n- Purchase price: $400,000\n- Down payment (20%): $80,000\n- Closing costs: $5,000\n- Total cash invested: $80,000 + $5,000 = **$85,000**\n- Loan: $400,000 \u2212 $80,000 = **$320,000**, at 6.5% fixed interest, amortized over 25 years\n- Monthly mortgage payment: **$2,160.66**\n- Annual debt service: $2,160.66 \u00d7 12 = **$25,927.95** (call it $25,928)\n\n**Income and expenses (year one)**\n\n- Gross scheduled rent: $42,000 per year ($3,500 per month)\n- Vacancy allowance, 5%: $42,000 \u00d7 0.05 = $2,100\n- Other income (laundry, pet fees): $1,500\n- Effective gross income: $42,000 \u2212 $2,100 + $1,500 = **$41,400**\n- Operating expenses: $9,203 (property tax $3,400 + insurance $1,800 + maintenance $2,300 + management $1,703)\n- Net operating income (NOI): $41,400 \u2212 $9,203 = **$32,197**\n\n**Retorno sobre efectivo**\n\n- Annual pre-tax cash flow: NOI \u2212 debt service = $32,197 \u2212 $25,928 = **$6,269**\n- Retorno sobre efectivo: $6,269 / $85,000 = **7.38%**\n\nSo in year one, this property pays about 7.38% a year on the cash you put in \u2014 and that is the whole cash-on-cash story. It says nothing about what happens next.\n\n**IRR: a five-year hold**\n\nNow hold the same property for five years and sell it. To keep the arithmetic transparent, assume the annual cash flow stays at $6,269 each year \u2014 no rent growth, no expense growth. That is a simplifying assumption, not a forecast.\n\n- Sale price at the end of year 5: $460,000\n- Selling costs, 6% (broker commission and closing costs): $460,000 \u00d7 0.06 = $27,600\n- Net sale proceeds: $460,000 \u2212 $27,600 = **$432,400**\n- Remaining loan balance after 60 monthly payments: **$289,799**\n- Net cash received at sale: $432,400 \u2212 $289,799 = **$142,601**\n\nNow lay out the cash flows:\n\n| Year | Cash flow |\n|------|-----------|\n| 0 (purchase) | \u2212$85,000 |\n| 1 | +$6,269 |\n| 2 | +$6,269 |\n| 3 | +$6,269 |\n| 4 | +$6,269 |\n| 5 | +$6,269 + $142,601 = **+$148,870** |\n\nThe IRR is the discount rate that makes the present value of these inflows equal to the $85,000 outflow. That rate is **about 17.0%**. You can check it: discounting the five inflows at 17% gives a present value of roughly $85,100 \u2014 just above the $85,000 invested \u2014 so the true rate sits just above 17%.\n\n**Side by side**\n\n| Measure | Result | What it captures |\n|---------|--------|------------------|\n| Retorno sobre efectivo (year 1) | 7.38% | One year's cash flow on cash invested |\n| IRR (5-year hold) | ~17.0% | Yearly cash flow + sale proceeds + loan paydown, adjusted for time |\n\nThe IRR is much higher than the cash-on-cash return, and the reason is visible in the table: most of the money arrives in year 5, at the sale. The $142,601 from the sale is more than twenty times the annual cash flow, and it includes two things cash-on-cash never sees \u2014 the $60,000 of appreciation ($460,000 sale price versus $400,000 purchase price) and the $30,201 of loan principal paid down over five years ($320,000 borrowed minus $289,799 still owed). Cash-on-cash ignores all of that. IRR counts it.",
      },
      {
        title: "When to Look at Each One",
        content: "Use cash-on-cash return when the question is about income: does this property pay me while I hold it, and how does its yearly income compare with another property's? It is the right first screen for a buy-and-hold investor, and the right check when you are deciding whether a property can carry its own mortgage. A property with a negative cash-on-cash return needs you to feed it cash every month, and you should know that before you buy it, not after.\n\nUse IRR when the question is about the whole deal: what do I make overall, and when do I make it? It is the right tool for comparing two deals with different shapes \u2014 one that pays steadily for ten years against one that pays little for three years and then sells at a large gain \u2014 and for judging value-add deals, where most of the return comes from the exit. Lenders and partners also tend to think in IRR terms, so it is the number to have ready when you present a deal.\n\nA practical rule: screen with cash-on-cash, underwrite with IRR. If a deal fails the cash-on-cash screen, you usually do not need the IRR to reject it. If it passes, run the IRR \u2014 and run it under more than one set of exit assumptions before you decide.",
      },
      {
        title: "The Traps in Retorno sobre Efectivo",
        content: "Cash-on-cash looks precise, but it is only as honest as the inputs behind it. Four traps show up again and again.\n\n**The vacancy trap.** The example above assumes 5% vacancy. If the building actually runs at 10% vacancy, the math changes fast. Effective gross income falls to $42,000 \u00d7 0.90 + $1,500 = $39,300. NOI falls to $39,300 \u2212 $9,203 = $30,097. Cash flow falls to $30,097 \u2212 $25,928 = $4,169, and the cash-on-cash return drops from 7.38% to 4.90%. A five-point difference in one assumption cuts the headline return by a third. Always ask where the vacancy number came from and what the building's actual vacancy history is.\n\n**The reserves trap.** NOI subtracts operating expenses, but it does not subtract money you should be setting aside for the roof, the HVAC system, or unit turnovers. If you reserve $200 a month \u2014 $2,400 a year \u2014 for future capital items, the real cash flow is $6,269 \u2212 $2,400 = $3,869, and the cash-on-cash return is 4.55%, not 7.38%. A property that looks cash-flow positive on paper can quietly consume its own return in capital spending. If the seller's numbers show no reserve allowance at all, treat the stated return with suspicion.\n\n**It ignores the exit.** Cash-on-cash says nothing about appreciation, loan paydown, or what you will net at sale. A property can pay 8% a year and lose money overall if its value falls, and a property can pay 4% a year and make you rich if it appreciates. One year's number is not a verdict on the deal.\n\n**It ignores time and taxes.** Cash-on-cash is a single-year, pre-tax figure. It does not account for rent growth, expense growth, or the tax effects of depreciation and interest deductions, all of which change the real return over a hold period. Use it as a snapshot, not as a forecast.",
      },
      {
        title: "The Traps in IRR",
        content: "IRR is more complete, but it is also easier to manipulate \u2014 sometimes by accident, sometimes on purpose.\n\n**The exit price dominates the answer.** In the example, about 86% of the total cash received arrives in year 5. So the IRR is mostly a bet on the sale price. Watch what happens when the exit price moves:\n\n| Sale price (end of year 5) | Net cash at sale | IRR |\n|---|---:|---:|\n| $430,000 | $114,401 | ~12.7% |\n| $460,000 | $142,601 | ~17.0% |\n| $490,000 | $170,801 | ~20.7% |\n\nA $30,000 swing in the sale price \u2014 about 6.5% either way \u2014 moves the IRR by roughly four percentage points in each direction. If a deal's IRR looks exciting, ask what sale price it depends on and how that price was justified. An exit assumption is a forecast, and forecasts deserve scrutiny.\n\n**Rent growth compounds silently.** The example assumed flat cash flow for five years. If the model instead assumes rents grow 3% a year, the cash flows and the exit price both rise, and the IRR climbs with them \u2014 but nothing in the IRR itself tells you that assumption was optimistic. Always read the growth assumption before trusting the IRR.\n\n**The reinvestment assumption.** IRR math implicitly assumes that the cash you receive in years one through four gets reinvested at the same IRR \u2014 in this example, at 17%. In practice you will reinvest it at whatever your bank account, your next deal, or your money market fund pays, which is usually much less. That means a realized IRR is often lower than the projected IRR, especially on deals where the interim cash flows are large.\n\n**IRR says nothing about risk or dollars.** A 17% IRR on $85,000 and a 12% IRR on $500,000 are not comparable as investments: the second one makes far more money in dollars. And IRR has no opinion about how risky the path was \u2014 a deal that depends on a single tenant renewing, a zoning change, or a hot market can show the same IRR as a boring, stable one. Always pair IRR with the dollar profit, the hold period, and the risks behind the assumptions.",
      },
      {
        title: "How to Use Both Together",
        content: "Neither number is wrong. The mistake is using only one. A workable routine for a first deal:\n\n1. Screen with cash-on-cash: does the property pay you in year one, under conservative vacancy and reserve assumptions? If not, move on.\n2. Underwrite with IRR: build the five-year cash flows, pick a defensible exit price, and compute the return in our [5-Year IRR Calculator](https://crecalculators.com/en/calculators/irr/).\n3. Stress the exit: rerun the IRR with a sale price 10% lower and vacancy 5 points higher. If the deal still works, it is genuinely robust. If it only works at the optimistic exit, the IRR is doing the selling, not the property.\n4. Compare dollars, not just percentages: look at total profit and total cash invested alongside the rates.\n\nThe [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) runs the full chain \u2014 NOI, cap rate, cash-on-cash, DSCR, and break-even \u2014 on one property, so you can check the screening numbers and the underwriting numbers in the same place instead of carrying figures between tools.",
      },
    ],
    faqTitle: "Preguntas Frecuentes (FAQs)",
    faqs: [
      {
        question: "Can a property have a high cash-on-cash return but a low IRR?",
        answer: "Yes. If a property pays strong yearly income but its value stays flat or falls, or it needs major capital spending late in the hold, the IRR can be much lower than the year-one cash-on-cash return suggests. High current income and a good total return are two different things.",
      },
      {
        question: "Can IRR be high while cash-on-cash is low or even negative?",
        answer: "Yes, and this is common in value-add deals. A property that needs renovation may lose money in year one \u2014 negative cash-on-cash \u2014 and still produce a high IRR if the renovation lifts rents and the sale price. The IRR is counting the exit. Before accepting that trade, check whether you can fund the negative cash flow years and whether the exit price is realistic.",
      },
      {
        question: "Which one should I use to compare two properties?",
        answer: "It depends on how similar the deals are. If both have the same hold period and similar exit profiles, cash-on-cash is a fair quick comparison. If the holds, the exits, or the timing of the cash flows differ, use IRR \u2014 and compare the total dollar profit too, because a higher percentage on a smaller investment can still mean less money.",
      },
      {
        question: "What is a good cash-on-cash return or a good IRR?",
        answer: "There is no universal number. What counts as good depends on the property type, the market, the leverage, and the risk you are taking. A stable, fully leased building and a vacant building that needs work should not be judged against the same target. Set your own minimum return \u2014 your hurdle rate \u2014 based on what else you could do with the money, and judge every deal against that.",
      },
      {
        question: "How do rising Treasury yields affect commercial IRR and year-one cash yield?",
        answer: "Higher risk-free yields on [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/) typically raise mortgage borrowing costs (compressing year-one cash yield) and push exit cap rates wider (reducing terminal resale proceeds in multi-year IRR models)."
      },
    ],
    dataSourcesTitle: "Fuentes y Est\u00e1ndares Institucionales",
    dataSources: ["OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — cash flow, debt service, and return underwriting.", "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10-Year U.S. Treasury risk-free benchmark.", "Worked example numbers ($1,000,000 purchase, $250,000 down, 6.25% rate) are hypothetical modeling illustrations."],
    relatedTitle: "Herramientas de Evaluaci\u00f3n Financiera",
    relatedCalculators: [{"title": "Cash-on-Cash Calculator", "slug": "cash-on-cash"}, {"title": "IRR Calculator", "slug": "irr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}],
  },
  buyVsLeaseGuide: {
    metaTitle: "Comprar vs Arrendar Inmuebles Comerciales: Marco CRE",
    metaDescription: "Modelo financiero para decidir entre comprar o arrendar espacio comercial: an\u00e1lisis a 5 y 10 a\u00f1os, deducciones fiscales y flexibilidad de capital.",
    h1: "Comprar vs Alquilar: Marco de Decisi\u00f3n para Bienes Ra\u00edces Comerciales",
    subtitle: "Eval\u00fae los factores financieros determinantes: horizonte de permanencia, costos de entrada y salida, acumulaci\u00f3n de patrimonio y costo de oportunidad.",
    sections: [
      {
        title: "The five factors that decide it",
        content: "**1. Hold period.** This is the biggest driver. Buying loads most of its costs into the beginning (down payment, closing costs) and the end (broker commission when you sell). The longer you stay, the more years of rent you avoid and the more mortgage principal you pay down. Short stays punish buyers; long stays reward them.\n\n**2. Total cash in and out.** Compare everything, not just the monthly payment: down payment, purchase costs, mortgage payments, property tax, insurance, and maintenance on the buy side \u2014 against rent on the lease side \u2014 and then subtract what you get back when you sell.\n\n**3. Appreciation and equity.** Ownership pays you back two ways. Principal paydown is slow but certain: every payment shrinks the loan. Price appreciation is faster but uncertain: it can be zero, or negative, for years.\n\n**4. Taxes.** Owners can generally deduct mortgage interest and depreciate the building; tenants can generally deduct rent. Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity and tax situation.\n\n**5. Flexibility and opportunity cost.** Leasing lets you move, expand, or shrink. Buying ties up a large lump sum \u2014 the down payment \u2014 that could otherwise be invested. Both have a price.",
      },
      {
        title: "The worked example: the setup",
        content: "A small business needs a 4,000-square-foot commercial space it will occupy itself. The choice is between buying a comparable space and leasing one.\n\n**Buy side assumptions**\n\n- Purchase price: $1,200,000\n- Purchase costs (legal, title, inspection, loan fees): $36,000 \u2014 3% of the price. Buyer-side closing costs on commercial property commonly run 3% to 5%.\n- Down payment: $300,000 (25%). Conventional commercial loans typically ask for 20% to 30% down.\n- Loan: $900,000 at 7.5% fixed, 25-year amortization\n- Operating costs as owner (property tax, insurance, maintenance): $18,000 per year\n- Selling costs: 6% of the sale price. Broker commissions on commercial sales typically run 3% to 6%, plus closing costs.\n\n**Lease side assumptions**\n\n- Gross rent: $7,500 per month ($90,000 per year), with the landlord covering operating costs inside the rent\n- Annual rent escalation: 3%, compounding. Fixed annual increases of 2% to 3% are typical in US commercial leases.\n- No down payment; a refundable security deposit and moving costs are ignored on both sides to keep the comparison clean.\n\n**Base case:** property prices stay flat (0% appreciation). That is deliberately conservative \u2014 it shows what buying delivers without any help from the market. A sensitivity check later shows what happens if prices rise 2% a year.\n\n**Left out for now:** taxes and opportunity cost. They are added back in a separate step so you can see exactly how much each one moves the answer. All figures are rounded to the nearest dollar.",
      },
      {
        title: "Buying, step by step: five years",
        content: "**Step 1: the monthly payment.** The standard amortization formula is payment = loan \u00d7 monthly rate \u00f7 (1 \u2212 (1 + monthly rate)^\u2212number of payments). With a $900,000 loan at 7.5% over 25 years (300 payments), the monthly rate is 0.625%:\n\n$900,000 \u00d7 0.00625 \u00f7 (1 \u2212 1.00625^\u2212300) = **$6,651 per month**, or $79,811 per year.\n\n**Step 2: cash out over five years.**\n\n| Item | Amount |\n|---|---|\n| Down payment | $300,000 |\n| Purchase costs | $36,000 |\n| Mortgage payments (60 \u00d7 $6,651) | $399,055 |\n| Operating costs (5 \u00d7 $18,000) | $90,000 |\n| **Total cash out** | **$825,055** |\n\n**Step 3: what you own after five years.** After 60 payments the loan balance is $825,593. You have repaid $74,407 of principal and paid $324,648 of interest. The interest is the part that is gone; the principal is the part you keep.\n\n**Step 4: the sale.** The property is still worth $1,200,000 (flat prices). Selling costs are 6%, or $72,000. After paying off the $825,593 loan, the cash back in your hand is:\n\n$1,200,000 \u2212 $72,000 \u2212 $825,593 = **$302,407**\n\n**Step 5: net cost of buying for five years.**\n\n$825,055 cash out \u2212 $302,407 back = **$522,648**",
      },
      {
        title: "Leasing, step by step: five years",
        content: "Rent rises 3% a year, compounding on the prior year's rent:\n\n| Year | Annual rent |\n|---|---|\n| 1 | $90,000 |\n| 2 | $92,700 |\n| 3 | $95,481 |\n| 4 | $98,345 |\n| 5 | $101,296 |\n| **Total** | **$477,822** |\n\nThere is no down payment, no sale, and no equity at the end. The total cost of leasing for five years is **$477,822**.",
      },
      {
        title: "The five-year verdict: lease wins",
        content: "- Cost of buying for five years: $522,648\n- Cost of leasing for five years: $477,822\n- **Leasing wins by $44,826.**\n\nThe reason is transaction costs. Buying costs $36,000 to get in and $72,000 to get out \u2014 $108,000 in total. In five years you only repay $74,407 of loan principal, and with flat prices there is no appreciation to help. Ownership's gains need more time than five years to cover the cost of two transactions.",
      },
      {
        title: "The same decision at ten years",
        content: "Run the identical math to year ten.\n\n**Buy side.** Mortgage payments over 120 months total $798,110. The loan balance falls to $717,458, so you have repaid $182,542 of principal and paid $615,568 of interest. Total cash out is the $300,000 down payment, plus $36,000 of purchase costs, plus $798,110 of mortgage payments, plus $180,000 of operating costs \u2014 **$1,314,110**. Selling at the same flat $1,200,000, less 6% selling costs ($72,000) and the $717,458 payoff, returns **$410,542**. Net cost of buying for ten years:\n\n$1,314,110 \u2212 $410,542 = **$903,568**\n\n**Lease side.** Rent in years 6\u201310 adds $553,927, bringing the ten-year total to **$1,031,749**.\n\n**Ten-year verdict: buying wins by $128,181** ($1,031,749 \u2212 $903,568).\n\nThe flip happens during year 7. At the end of year 6, leasing is still ahead by $19,783. By the end of year 7, buying is ahead by $9,828, and the gap keeps widening. Two forces drive it: principal paydown ($182,542 by year 10) finally exceeds the $108,000 of transaction costs, and rent keeps compounding upward while the mortgage payment stays fixed at $6,651.\n\n| Hold period | Cost of buying | Cost of leasing | Winner |\n|---|---|---|---|\n| 5 years | $522,648 | $477,822 | Lease by $44,826 |\n| 10 years | $903,568 | $1,031,749 | Buy by $128,181 |",
      },
      {
        title: "What changes the answer",
        content: "**Appreciation.** This is the most powerful input \u2014 and the least certain. If prices rise 2% a year instead of staying flat, the property is worth $1,324,897 after five years and $1,462,793 after ten. Re-running the sale math, the five-year cost of buying falls to $405,245, so **buying wins even at five years, by $72,577**. At ten years buying wins by $375,207. The lesson: if you are confident prices will rise steadily, buying wins sooner. Never count on appreciation to make a purchase work \u2014 treat it as upside, not as the plan.\n\n**Opportunity cost.** The $300,000 down payment is money that cannot be invested elsewhere. At a 5% annual return it would grow to $382,884 in five years and $488,668 in ten \u2014 that is $82,884 and $188,668 of forgone returns. Add those to the buy side and the picture changes: at five years buying costs $605,532 against leasing at $477,822 (lease wins by $127,710), and at ten years buying costs $1,092,236 against $1,031,749 (lease wins by $60,487). In a flat market with a 5% alternative return, leasing wins at both horizons. Buying needs either rising prices or a low alternative return to come out ahead.\n\n**Interest rate.** The rate quote matters more than most people expect. At 6.5% instead of 7.5%, the monthly payment on this loan falls to about $6,077 \u2014 roughly $574 less per month, or about $6,888 a year. Get real quotes before you decide; a single point on the rate can move the break-even year.\n\n**Down payment.** A smaller down payment means less cash tied up and less opportunity cost. SBA 504 loans let qualifying owner-occupant businesses buy with about 10% down under the standard 50/40/10 structure (bank 50%, SBA-backed debenture 40%, borrower 10%), versus 20% to 30% for a conventional commercial loan. A 10% down payment on this property would be $120,000 instead of $300,000 \u2014 the framework is the same, but rerun the numbers with the smaller upfront sum and the larger loan.",
      },
      {
        title: "Taxes, in brief",
        content: "The worked example ignores taxes, so here is the short version. As an owner, mortgage interest is generally deductible as a business expense, and the building (not the land) is depreciated straight-line over 39 years for nonresidential real property under IRS Publication 946 \u2014 about $30,769 a year on a $1,200,000 building if the full price were allocated to the building, less in practice once land value is split out. When you sell, the depreciation you claimed can be recaptured, which claws back some of the benefit. As a tenant, rent paid for property used in your trade or business is generally deductible as an ordinary business expense (IRS Publication 535, now superseded by Publication 334). Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity type, income, and state \u2014 run your own numbers past a CPA before letting taxes decide it.",
      },
      {
        title: "Flexibility is worth something too",
        content: "Numbers are only half the decision. A lease lets you move, expand, or shrink when the business changes, and the landlord carries the risk of a major repair, depending on the lease. The price is rent that never stops rising and no equity at the end, plus renewal risk when the term expires. Buying gives you control, stable payments, and no landlord \u2014 but selling takes months and about 6% to exit, and a downturn can leave you owning space you no longer need. The practical way to weigh flexibility is to find your break-even year \u2014 in this example, year 7 \u2014 and ask one question: am I confident I will still want this space in that year? If the answer is no, lease. If it is yes, buying deserves a serious look.",
      },
    ],
    faqTitle: "Preguntas Frecuentes (FAQs)",
    faqs: [
      {
        question: "How long do I need to stay for buying to win?",
        answer: "It depends on your numbers, not on a fixed rule. In this example the lines cross during year 7 \u2014 leasing is cheaper up to year 6, buying from year 7 onward, assuming flat prices and ignoring taxes. With 2% annual appreciation, buying wins from year 5. Run your own price, rate, and rent through the [buy vs lease calculator](https://crecalculators.com/en/calculators/lease-vs-buy/) to find your break-even year.",
      },
      {
        question: "Does an SBA 504 loan with 10% down change the answer?",
        answer: "Yes, in two directions. Less cash is tied up, so the opportunity cost shrinks \u2014 on this property the down payment would be $120,000 instead of $300,000. But the loan is bigger, so the monthly payment is higher. Whether the net effect helps buying depends on the rate on the SBA-backed portion. Use the same framework with the real loan terms.",
      },
      {
        question: "Do rent increases really matter that much?",
        answer: "Yes. At a 3% annual escalation, ten years of rent totals $1,031,749 versus $900,000 if rent stayed flat \u2014 the increases alone add $131,749. Fixed-percentage bumps of 2% to 3% a year are typical in US commercial leases, so always model the full term, not just year one.",
      },
      {
        question: "What if the lease is triple-net (NNN)?",
        answer: "Then the tenant also pays property tax, insurance, and maintenance on top of base rent. Compare the lease's total occupancy cost \u2014 base rent plus those charges \u2014 against the buy side's mortgage plus operating costs. This example used a gross lease, where operating costs are inside the rent, so the comparison is apples to apples. With a NNN lease, add the pass-through charges to the rent column before comparing.",
      },
      {
        question: "How is commercial owner-occupied real estate depreciated for U.S. federal tax purposes?",
        answer: "Under [IRS Publication 946](https://www.irs.gov/forms-pubs/about-publication-946), nonresidential real property is generally depreciated straight-line over 39 years, while land value is not depreciable."
      },
    ],
    dataSourcesTitle: "Fuentes y Est\u00e1ndares Institucionales",
    dataSources: ["Internal Revenue Service, [About Publication 946 (How to Depreciate Property)](https://www.irs.gov/forms-pubs/about-publication-946) — 39-year straight-line MACRS for nonresidential real property; land is non-depreciable.", "Internal Revenue Service, [About Publication 334 (Tax Guide for Small Business)](https://www.irs.gov/forms-pubs/about-publication-334) — deductibility of ordinary and necessary business rent.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 50/40/10 owner-occupied commercial real estate financing."],
    relatedTitle: "Herramientas de Evaluaci\u00f3n Financiera",
    relatedCalculators: [{"title": "Buy vs Lease Calculator", "slug": "lease-vs-buy"}, {"title": "Loan Payment Calculator", "slug": "loan-payment"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  creUnderwritingChecklistGuide: {
    metaTitle: "Checklist de Evaluación Inmobiliaria Comercial: 7 Filtros",
    metaDescription: "Gu\u00eda de debida diligencia en 7 pasos: verifique ingresos, gastos, Cap Rate, DSCR, retorno sobre efectivo y punto de equilibrio.",
    h1: "Checklist de Evaluaci\u00f3n de Bienes Ra\u00edces Comerciales: 7 Puertas Antes de Comprar",
    subtitle: "La evaluaci\u00f3n rigurosa busca la raz\u00f3n para rechazar una mala compra antes de arriesgar su capital. Verifique este checklist paso a paso.",
    sections: [
      {
        title: "How to Use This Checklist",
        content: "- **Set your hurdles before you see the numbers.** Write down your minimum cap rate, minimum DSCR, minimum cash-on-cash return, and maximum break-even ratio first. If you set them after seeing the deal, you will set them to make the deal pass.\n- **Use trailing-12-month actuals, not the seller's pro forma.** A pro forma is a claim about the future; actuals are evidence about the past. Where actuals do not exist, say so and treat the number as unverified.\n- **Verify each gate with your own calculation.** Run the numbers in the site's calculators, then confirm the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). If your hand check and the tool disagree, find the input that differs \u2014 do not trust either one blindly.\n- **Record pass or fail at each gate.** One fail means stop. Renegotiate, restructure, or walk.",
      },
      {
        title: "Gate 1 \u2014 Verify the Income",
        content: "Income is where most deals are oversold. The seller's numbers are a starting point, not a fact.\n\n- [ ] **Rent roll matches the leases.** Check the rent roll line by line against signed leases: every unit, every rent, every lease end date. **Pass:** 100% match. **Fail:** any rent on the roll with no lease behind it.\n- [ ] **Vacancy matches reality.** Compare the seller's vacancy assumption with the trailing-12-month actual vacancy. **Pass:** assumed vacancy is at or above the actual trailing-12 vacancy. **Fail:** the seller assumes 3% vacancy when the building actually ran 8%.\n- [ ] **Other income is documented.** Laundry, parking, pet fees, RUBS \u2014 verify from bank deposits or the trailing-12 statement. **Pass:** documented in actuals. **Fail:** \"projected\" income with no history.\n- [ ] **No growth in year one.** Year-one income uses in-place rents only. **Pass:** no rent growth assumed in year one. **Fail:** the pro forma bakes in a rent increase on day one.\n\nThe formula: effective gross income (EGI) = gross potential income + other income \u2212 vacancy and credit loss. Run your numbers in the [NOI calculator](https://crecalculators.com/en/calculators/noi/).",
      },
      {
        title: "Gate 2 \u2014 Verify the Expenses",
        content: "Expenses are where most deals are undersold. A missing expense is worth exactly as much as a fake dollar of income.\n\n- [ ] **Taxes verified with the assessor.** **Pass:** the tax figure matches the assessor's current assessed value times the tax rate, or it includes the reassessment a sale will trigger. **Fail:** the seller uses last year's bill when a reassessment is due.\n- [ ] **Insurance quoted, not copied.** **Pass:** a written quote in hand. **Fail:** the seller's old premium copied forward.\n- [ ] **Management budgeted even if you self-manage.** Management typically runs 6\u201310% of effective gross income. **Pass:** a management line exists in the budget. **Fail:** no management cost because \"I'll manage it myself\" \u2014 your time is not free, and a lender will underwrite the cost anyway.\n- [ ] **Replacement reserves budgeted.** A commonly cited underwriting allowance for multifamily is $250\u2013$300 per unit per year. **Pass:** reserves are deducted before NOI. **Fail:** NOI is computed with no reserves.\n- [ ] **Expenses cross-checked against actuals.** **Pass:** underwritten expenses are within 10% of trailing-12 actuals, or every difference is explained. **Fail:** pro forma expenses are more than 10% below actuals with no reason given.\n- [ ] **No missing category.** Utilities, repairs, administration, legal, turnover costs \u2014 every category has a number, or an explicit zero with a reason.\n\nThe formula: NOI = EGI \u2212 operating expenses. Debt service, income taxes, depreciation, and capital expenditures are not operating expenses.",
      },
      {
        title: "Gate 3 \u2014 Price Check: the Cap Rate",
        content: "Cap rate = NOI \u00f7 price. It is the price check: it tells you what return the property earns at the asking price, before debt.\n\n- [ ] **Computed from your NOI, not the seller's.** **Pass:** the cap rate uses your verified NOI from Gates 1 and 2. **Fail:** the cap rate uses the seller's pro forma NOI.\n- [ ] **At or above your hurdle.** **Pass:** the computed cap rate meets the minimum return you wrote down before underwriting. **Fail:** below your hurdle \u2014 the price is too high for the income.\n- [ ] **Cross-checked against the market.** Implied value = NOI \u00f7 market cap rate. Compare with recent comparable sales and published cap rate surveys (see [The Boulder Group Q3 2026 Net Lease Research Report](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) for single-tenant net lease averages and our Cap Rate Benchmarks Guide for directional sector ranges). **Pass:** the asking price is within about 10% of implied value. **Fail:** the asking price is far above implied value with no reason, such as location, upside, or condition.\n- [ ] **No upside priced in.** **Pass:** the price works on in-place income. **Fail:** the price only works if rents rise or expenses fall.\n\nUse the [cap rate calculator](https://crecalculators.com/en/calculators/cap-rate/) to run the check.",
      },
      {
        title: "Gate 4 \u2014 Debt Check: the DSCR",
        content: "DSCR = NOI \u00f7 annual debt service. It is the test most likely to kill a deal, because the lender applies it, not you. Typical floors vary by lender and property type \u2014 these are the common reference points, not a universal rule: agencias institucionales multifamily loans (for example, [Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) typically require a 1.25x minimum amortizing DCR; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office and retail typically face 1.25x\u20131.35x; hospitality typically 1.35x and up.\n\n- [ ] **Computed with the real loan terms.** **Pass:** the rate and amortization come from a written quote or term sheet. **Fail:** a teaser rate, or an interest-only assumption that will not survive closing.\n- [ ] **At or above the lender's floor.** **Pass:** DSCR meets the floor for your loan type (1.25x for agencias institucionales multifamily). **Fail:** below the floor \u2014 the lender will shrink the loan and you will have to add equity.\n- [ ] **Tested on trailing-12 NOI.** **Pass:** DSCR is computed on actuals, not pro forma. **Fail:** DSCR only works on projected income.\n\nUse the [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) to run the check.",
      },
      {
        title: "Gate 5 \u2014 Cash Check: Retorno sobre Efectivo",
        content: "Retorno sobre efectivo = annual pre-tax cash flow \u00f7 initial cash invested. There is no lender rule here \u2014 this is your return test, so your hurdle is personal. Set it before you underwrite.\n\n- [ ] **Cash flow after everything.** **Pass:** cash flow is NOI minus debt service minus reserves, and it is positive. **Fail:** positive only before reserves.\n- [ ] **At or above your hurdle.** **Pass:** cash-on-cash meets the minimum you set \u2014 for example, 5% pre-tax on a stabilized deal. **Fail:** below your hurdle \u2014 the return does not justify tying up the cash.\n- [ ] **Down payment is real money.** **Pass:** initial cash includes the down payment plus closing costs. **Fail:** closing costs are left out, which inflates the return.",
      },
      {
        title: "Gate 6 \u2014 Stress Check: the Break-Even Ratio",
        content: "Break-even analysis verifies downside safety against vacancy and rate shocks:\n\n- **Break-Even Ratio (BER)** = (operating expenses + annual debt service) \u00f7 effective gross income (EGI). Most commercial lenders require BER to remain below 85% (below 75% is considered conservative and strong).\n- **Break-Even Occupancy (BEO)** = (operating expenses + annual debt service) \u00f7 gross potential income (GPI). It measures the physical occupancy percentage required to cover all operating costs and debt payments.\n\n- [ ] **Below 85% BER.** **Pass:** BER against EGI is 85% or lower. **Fail:** above 85% \u2014 a small dip in occupancy wipes out cash flow.\n- [ ] **Vacancy stress.** Re-run the numbers with vacancy 5 points higher than your base case. **Pass:** DSCR stays at or above 1.00x. **Fail:** DSCR drops below 1.00x \u2014 the deal cannot survive a normal vacancy swing.\n- [ ] **Rate stress.** Re-run at a 1% higher interest rate. **Pass:** DSCR stays at or above your lender's floor, or at least above 1.00x. **Fail:** a 1% rate move breaks the deal.\n\nUse the [break-even ratio calculator](https://crecalculators.com/en/calculators/break-even-ratio/) to run the check.",
      },
      {
        title: "Gate 7 \u2014 Final Review in the Deal Analyzer",
        content: "Run the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). It chains NOI, cap rate, cash-on-cash, DSCR, and break-even together, so a mistake in one input shows up everywhere.\n\n- [ ] **Five outputs match your hand checks.** Cap rate, cash-on-cash, DSCR, break-even ratio, and NOI \u2014 each within rounding of the numbers you computed gate by gate. **Fail:** any output disagrees \u2014 find the input that differs before you believe either one.\n- [ ] **Every gate recorded pass.** If any gate failed, the answer is renegotiate or walk \u2014 not \"proceed and hope.\"\n- [ ] **Loan terms match the quote.** The rate, amortization, and loan amount in the analyzer are the ones in the lender's written quote.",
      },
      {
        title: "Worked Example: One Property Through All Seven Gates",
        content: "The deal: a 20-unit apartment building, $750 per unit per month, asking price $1,600,000. The buyer sets the hurdles first: cap rate at least 7.00%, DSCR at least 1.25x, cash-on-cash at least 5.00% pre-tax, break-even ratio at most 85%.\n\n**Gate 1 \u2014 income.** Gross potential rent is 20 \u00d7 $750 \u00d7 12 = $180,000. Other income (laundry and fees, verified from the trailing-12 statement) is $6,000, so potential gross income is $186,000. Vacancy and credit loss at 5% \u2014 the trailing-12 actual was 4.6%, so 5% is conservative \u2014 is 0.05 \u00d7 $186,000 = $9,300. Effective gross income is $186,000 \u2212 $9,300 = $176,700. Gate 1: **pass**.\n\n**Gate 2 \u2014 expenses.** Property taxes $18,000 (verified with the assessor); insurance $7,200 (written quote); repairs and maintenance $9,600; management at 8% of EGI = $14,136; owner-paid utilities $6,000; replacement reserves at $250 \u00d7 20 units = $5,000. Total operating expenses: $18,000 + $7,200 + $9,600 + $14,136 + $6,000 + $5,000 = $59,936. NOI is $176,700 \u2212 $59,936 = $116,764. Gate 2: **pass**.\n\n**Gate 3 \u2014 cap rate.** $116,764 \u00f7 $1,600,000 = 7.30%. The hurdle is 7.00%. Gate 3: **pass**.\n\n**Gate 4 \u2014 DSCR.** The loan is 70% loan-to-value, so $1,120,000. Terms from the lender's written quote: 6.25% interest, 25-year amortization, monthly payments. The monthly payment is $7,388.30, so annual debt service is $7,388.30 \u00d7 12 = $88,660. DSCR is $116,764 \u00f7 $88,660 = 1.32x. The hurdle is 1.25x. Gate 4: **pass**.\n\n**Gate 5 \u2014 cash-on-cash.** Initial cash is a $480,000 down payment plus $20,000 of closing costs = $500,000. Annual cash flow is $116,764 \u2212 $88,660 = $28,104. Cash-on-cash is $28,104 \u00f7 $500,000 = 5.62%. The hurdle is 5.00%. Gate 5: **pass**.\n\n**Gate 6 \u2014 break-even.** Annual fixed obligations are OpEx $59,936 + debt service $88,660 = $148,596. Against effective gross income ($176,700), Break-Even Ratio (BER) is $148,596 \u00f7 $176,700 = **84.1%**, passing the lender's 85% ceiling. Against gross potential income ($186,000), Break-Even Occupancy (BEO) is $148,596 \u00f7 $186,000 = **79.9%** (the property covers all obligations as long as physical occupancy stays at or above 79.9%, well below current 95% occupancy). Gate 6: **pass**. Stress tests: at 10% vacancy, EGI falls to $167,400, NOI to $108,208, and DSCR to 1.22x \u2014 below the 1.25x hurdle, but cash flow stays positive at $19,548. At a 7.25% rate, annual debt service rises to $97,145 and DSCR falls to 1.20x. The deal survives a bad year, but the margin against a rate rise is thin \u2014 a rate lock or a price cut is worth negotiating.\n\n**Gate 7 \u2014 Deal Analyzer.** Run the same inputs through the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). The five outputs should read: cap rate 7.30%, cash-on-cash 5.62%, DSCR 1.32x, break-even ratio 84.1% (break-even occupancy 79.9%), NOI $116,764. Verdict: **all seven gates pass**. The deal is financeable at the quoted terms, with a noted watch item on rate margin.",
      },
    ],
    faqTitle: "Preguntas Frecuentes (FAQs)",
    faqs: [
      {
        question: "What if a deal fails one gate but passes the rest?",
        answer: "Do not average it away. A single failed gate is a stop: renegotiate the price, restructure the loan with more equity or different terms, or walk away. The gates test different risks \u2014 a strong cap rate does not fix a failing DSCR.",
      },
      {
        question: "Should I underwrite on the seller's pro forma or trailing-12 actuals?",
        answer: "Actuals. A pro forma is the seller's claim about the future; trailing-12 is evidence about the past. If the seller's pro forma is rosier than the actuals, underwrite the actuals and make the seller prove the difference.",
      },
      {
        question: "What DSCR should I aim for?",
        answer: "It depends on the lender and the property type. Agencias Institucionales multifamily loans typically require 1.25x; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office, retail, and hospitality usually face higher floors. The number that matters is the one in your lender's term sheet \u2014 get it in writing before you underwrite.",
      },
      {
        question: "Does this checklist work for property types other than multifamily?",
        answer: "The gates are the same; the bars move. A single-tenant retail deal needs a tenant-credit check this checklist does not cover in detail, and an office deal faces higher DSCR floors. Use the same seven gates and confirm each threshold with your lender for that property type.",
      },
      {
        question: "Why should Break-Even Ratio use Effective Gross Income (EGI) instead of Gross Potential Income?",
        answer: "Using EGI in Break-Even Ratio `(Operating Expenses + Annual Debt Service) ÷ EGI` already accounts for normalized market vacancy, matching supervisory cash-flow underwriting principles in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)."
      },
    ],
    dataSourcesTitle: "Fuentes y Est\u00e1ndares Institucionales",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR and 75%–80% LTV sizing.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll verification, stress testing, and physical/environmental due diligence.", "The Boulder Group, [Q3 2026 Net Lease Research Report (Oct 7, 2026)](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) — published STNL net lease cap rate benchmarks."],
    relatedTitle: "Herramientas de Evaluaci\u00f3n Financiera",
    relatedCalculators: [{"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}, {"title": "DSCR Calculator", "slug": "dscr"}],
  },
};

export const ptNewGuides: NewGuidesBundle = {
  dscrCompleteGuide: {
    metaTitle: "Guia Completo de DSCR — Cobertura do Serviço da Dívida",
    metaDescription: "Entenda o \u00edndice DSCR no setor imobili\u00e1rio comercial: crit\u00e9rios banc\u00e1rios, exig\u00eancias por tipo de im\u00f3vel, c\u00e1lculos e estrat\u00e9gias de cobertura.",
    h1: "O Guia Completo de DSCR (\u00cdndice de Cobertura do Servi\u00e7o da D\u00edvida)",
    subtitle: "Ao adquirir um im\u00f3vel comercial, o DSCR define se a institui\u00e7\u00e3o financeira aprovar\u00e1 o cr\u00e9dito. Veja como calcular e o que os credores exigem.",
    disclaimer: "The figures and examples in this guide are estimates for educational purposes only and are not tax, legal, or lending advice; loan terms, thresholds, and requirements vary by lender, property, and market, so confirm the terms that apply to your deal with your lender and your own advisors before making any investment decision.",
    sections: [
      {
        title: "What Is DSCR?",
        content: "DSCR measures whether a property earns enough to pay its mortgage. It compares the property's net operating income (NOI) with its annual debt service \u2014 the total principal and interest payments due on the loan over a year.\n\n**DSCR = Net Operating Income \u00f7 Annual Debt Service**\n\nA DSCR of 1.25x means the property produces $1.25 of operating income for every $1.00 of loan payments. A DSCR of 1.00x means the property earns exactly enough to cover the mortgage, with nothing left over. Below 1.00x, the property does not earn enough from operations to pay its own loan.\n\nTwo inputs matter, and both are easy to get wrong:\n\n- **Net operating income (NOI)** is the property's income after operating expenses \u2014 property taxes, insurance, maintenance, management, and utilities \u2014 but before mortgage payments, income tax, and depreciation. It is not gross rent. If you are unsure how NOI is built, start with our [NOI calculator](https://crecalculators.com/en/calculators/noi/).\n- **Annual debt service** is the full year's mortgage payments: principal plus interest. If your loan has a monthly payment, multiply it by 12. Do not use a monthly payment against annual income, or the ratio will look twelve times better than it is.\n\nLenders care about DSCR because it is a cushion. If a tenant leaves, a roof needs replacing, or rents soften, the cushion is what keeps the loan payments coming. The bigger the cushion, the safer the loan looks to the lender.",
      },
      {
        title: "How to Calculate DSCR: A Worked Example",
        content: "Take a 20-unit apartment building. Here is the calculation, step by step.\n\n**Step 1: Gross potential rental income.**\n20 units \u00d7 $1,500 per month \u00d7 12 months = $360,000 per year.\n\n**Step 2: Subtract a vacancy allowance.**\nNot every unit is full every month. At a 5% vacancy allowance: $360,000 \u00d7 5% = $18,000. Effective gross income is $360,000 \u2212 $18,000 = $342,000.\n\n**Step 3: Subtract operating expenses.**\nSuppose annual operating expenses total $92,000: property tax $28,000, insurance $12,000, maintenance and repairs $18,000, property management $20,000, and utilities $14,000.\n\n**Step 4: Net operating income.**\n$342,000 \u2212 $92,000 = **$250,000 NOI**.\n\n**Step 5: Annual debt service.**\nThe loan requires $15,000 a month, so annual debt service is $15,000 \u00d7 12 = **$180,000**.\n\n**Step 6: Divide.**\nDSCR = $250,000 \u00f7 $180,000 = **1.39x**.\n\nThat means the building produces $1.39 of operating income for every $1.00 of loan payments, leaving a $70,000 annual cushion ($250,000 \u2212 $180,000) before the mortgage is at risk.\n\nTwo quick sensitivity checks show why the cushion matters. If NOI fell 10% \u2014 say a few units sat empty \u2014 NOI would drop to $225,000, and DSCR would fall to $225,000 \u00f7 $180,000 = **1.25x**, right at the threshold many ag\u00eancias institucionais multifamily lenders require. And working backwards: if a lender required 1.25x, the most debt service this property could support would be $250,000 \u00f7 1.25 = **$200,000 a year**. The current $180,000 passes with $20,000 of headroom.\n\nTry your own numbers with our [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) \u2014 it runs the same calculation and shows how the ratio changes as income, expenses, or loan terms move.",
      },
      {
        title: "What DSCR Do Lenders Look For?",
        content: "There is no single required DSCR. The minimum depends on the property type, the lender, the market, and the strength of the borrower. But the ranges below are the ones lenders commonly work with for stabilized properties, and they are a good starting point for any first deal.\n\n| Property type | Illustrative screening DSCR |\n|---|---|\n| Multifamily (5+ units) | 1.20x\u20131.25x |\n| Industrial / warehouse | 1.20x\u20131.30x |\n| Retail | 1.25x\u20131.40x |\n| Office | 1.30x\u20131.45x |\n| Hospitality (hotels) | 1.40x\u20131.55x |\n\nMultifamily has the lowest floor because its income is spread across many units and demand is relatively steady. Office and hotels sit at the top because their income is more volatile \u2014 office leases roll over in large blocks, and hotel income can swing with the season and the economy.\n\nA few program benchmarks worth knowing:\n\n- **Agências Institucionais multifamily ([Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)):** Institutional conventional multifamily term sheets list a minimum 1.25x amortizing DCR, which is why 1.25x is the benchmark you will hear most often in apartment deals.\n- **HUD / FHA insured multifamily ([HUD Section 207/223(f)](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f)):** Commonly modeled around 1.15x\u20131.20x in illustrative multifamily underwriting comparisons.\n- **[SBA 504 Loans](https://www.sba.gov/loans/504-loans/):** For owner-occupied commercial real estate (50/40/10 structure with ~10% borrower injection), participating lenders commonly screen around 1.15x\u20131.25x depending on borrower cash flow and property type.\n\nTreat every number above as a typical range, not a guarantee. A strong sponsor with a long track record can sometimes borrow at a lower DSCR; a weak market, a single-tenant property, or a loan with near-term lease expirations can push the requirement higher. The only number that matters for your deal is the one your lender quotes \u2014 confirm it before you go under contract.",
      },
      {
        title: "How Lenders Actually Use DSCR",
        content: "Knowing the formula is not the same as knowing how a lender applies it. Four things surprise first-time borrowers:\n\n**Lenders use their own NOI, not the seller's.** The seller's numbers are a starting point. An underwriter will strip out one-time income, apply a market vacancy rate instead of the seller's optimistic one, add a management fee even if you plan to self-manage, and deduct replacement reserves for roofs, appliances, and other capital items. The lender's NOI is almost always lower than the seller's \u2014 and the DSCR they calculate is lower too. Expect the gap and underwrite to the lender's version, not the marketing package.\n\n**DSCR and LTV are tested together.** A property can pass the loan-to-value test and still fail on cash flow. Lenders size the loan to whichever test produces the smaller number. If the value supports a $2.5 million loan but the DSCR only supports $2.2 million, the loan is $2.2 million.\n\n**Some lenders stress-test the ratio.** Instead of today's rate and occupancy, they may test DSCR at a higher interest rate, a higher vacancy rate, or both. A deal that passes at 1.30x today but only 1.10x under stress may still get a smaller loan or a higher rate.\n\n**DSCR is often a loan covenant, not just an approval test.** Many commercial mortgages require the borrower to maintain DSCR above a threshold \u2014 often 1.20x or 1.25x \u2014 tested quarterly for the life of the loan. Falling below it can be a technical default even if every payment was made on time, and can let the lender freeze distributions or demand a paydown. Check the covenant language before you sign, not after.\n\nOne more caution: interest-only periods make DSCR look better than it is, because the payment is lower while no principal is being repaid. Ag\u00eancias Institucionais guidance generally requires DSCR to be calculated on the fully amortizing payment even during an interest-only period. If a deal only works on interest-only payments, it does not really work.",
      },
      {
        title: "How to Improve Your DSCR",
        content: "DSCR has only three levers: raise income, cut expenses, or reduce the debt service. Using the apartment building from the worked example \u2014 NOI $250,000, debt service $180,000, DSCR 1.39x \u2014 here is what each lever does.\n\n**Raise the income.** A $150-per-month rent increase across all 20 units adds $36,000 a year to gross income. After the 5% vacancy allowance, NOI rises by about $34,200, to roughly $284,000. DSCR becomes $284,200 \u00f7 $180,000 = **1.58x**. Rent increases are the most powerful lever, but only if the market supports them \u2014 check comparable rents before assuming the increase sticks, and remember a lender will want to see the higher rents actually collected before crediting them.\n\n**Cut operating expenses.** Reducing expenses by $12,000 a year \u2014 renegotiating insurance, cutting a wasteful service contract, fixing a leak that was driving up water bills \u2014 raises NOI to $262,000. DSCR becomes $262,000 \u00f7 $180,000 = **1.46x**. Expense cuts work immediately, but do not cut maintenance that protects the building's value; deferred maintenance shows up later as capital spending or lower rents.\n\n**Reduce the debt service.** A larger down payment means a smaller loan and a smaller payment. A longer amortization schedule spreads the same loan over more years and lowers the annual payment. Refinancing to a lower rate does the same. For example, if the monthly payment fell from $15,000 to $13,500, annual debt service would drop to $162,000, and DSCR would rise to $250,000 \u00f7 $162,000 = **1.54x**. The trade-off is real: longer amortization means slower equity build-up and more total interest paid, so weigh the higher DSCR against the long-term cost.\n\nThe honest version of \"improving DSCR\" is improving the property or the loan \u2014 not reworking the spreadsheet. Lenders underwrite to their own income assumptions, so a DSCR that only exists in your model will not survive their review.",
      },
      {
        title: "Common DSCR Mistakes",
        content: "First-time buyers make the same errors again and again. Avoid these six:\n\n1. **Using gross income instead of NOI.** Gross rent is not what services the loan. Subtract vacancy and operating expenses first, or the ratio is meaningless.\n2. **Forgetting replacement reserves.** Roofs, HVAC systems, and appliances wear out. Many lenders deduct a reserve \u2014 often a set amount per unit per year \u2014 before calculating NOI. A deal that ignores reserves overstates DSCR.\n3. **Trusting the seller's pro forma.** Seller projections assume full occupancy, no surprises, and the cheapest possible expenses. Underwrite to the trailing twelve months of actuals, then adjust for what you can verify.\n4. **Mixing monthly and annual figures.** The most common arithmetic error in DSCR is dividing annual NOI by a monthly payment. Keep both sides of the formula annual.\n5. **Ignoring the balloon payment.** Many commercial loans amortize over 25 or 30 years but come due in 5, 7, or 10 years. DSCR tells you whether you can make the monthly payments \u2014 it says nothing about whether you can refinance or repay the balloon when it comes due. Check the exit, not just the coverage.\n6. **Treating 1.25x as a universal pass mark.** It is a common floor for stabilized multifamily, not a rule for every property type, lender, or market. Office, retail, and hotels typically need more, and any lender can ask for more on a specific deal.",
      },
      {
        title: "DSCR vs. Other Metrics",
        content: "DSCR is one of several ratios lenders watch, and it answers a different question from each of the others:\n\n- **Loan-to-value (LTV)** asks how much of the property's value is borrowed. It is about the collateral; DSCR is about the cash flow.\n- **Debt yield** (NOI divided by the loan amount) is another cash-flow test, and some lenders prefer it because it does not depend on the interest rate or amortization schedule.\n- **Retorno sobre caixa** measures the return on your equity \u2014 the cash left after debt service, divided by the cash you invested. DSCR tells you whether the loan is safe; cash-on-cash tells you whether the deal is worth it to you.\n\nA good deal usually passes all of them. A deal that passes DSCR but fails debt yield, or passes LTV but fails DSCR, is a deal to look at more closely before committing.",
      },
    ],
    faqTitle: "Perguntas Frequentes (FAQs)",
    faqs: [
      {
        question: "What is a good DSCR for commercial real estate?",
        answer: "For most stabilized properties, 1.25x or higher is considered good \u2014 it means the property earns 25% more than its loan payments require. Multifamily deals often close at 1.20x\u20131.25x, while office, retail, and hotels typically need 1.30x or more. The right target depends on the property type, the lender, and the market.",
      },
      {
        question: "Can I get a loan with a DSCR below 1.00x?",
        answer: "Generally not for a stabilized property \u2014 a DSCR below 1.00x means the property cannot pay its own mortgage from operations. Exceptions exist for transitional deals, where a lender may accept a low starting DSCR if the borrower brings significant reserves, a strong business plan, and a credible path to higher income. Expect a smaller loan, a higher rate, and recourse in that case.",
      },
      {
        question: "Does DSCR use NOI or cash flow after taxes?",
        answer: "DSCR uses NOI: income after operating expenses, before mortgage payments, income tax, and depreciation. Some lenders go one step further and use net cash flow after replacement reserves, which produces a slightly lower \u2014 and stricter \u2014 ratio. Ask your lender which definition they use, because the same property can show two different DSCRs depending on the answer.",
      },
      {
        question: "Why is my lender's DSCR lower than the one I calculated?",
        answer: "Because the lender underwrites NOI differently: they apply their own vacancy assumption, add a management fee, deduct replacement reserves, and remove one-time income the seller included. Each adjustment lowers NOI and therefore lowers DSCR. Run your own numbers with conservative assumptions before you submit them, and the gap will be smaller.",
      },
      {
        question: "How do lenders calculate DSCR on an interest-only commercial loan?",
        answer: "Institutional lenders generally size the loan using the full amortizing principal-and-interest payment rather than the lower interest-only payment, as documented in the [Freddie Mac Optigo® Fixed-Rate Term Sheet](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)."
      },
    ],
    dataSourcesTitle: "Fontes e Normas Institucionais",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR, 75%–80% max LTV, and up to 30-year amortization.", "HUD Multifamily, [Section 207/223(f) Mortgage Insurance](https://www.hud.gov/program_offices/housing/mfh/progdesc/purchrefi223f) — multifamily acquisition and refinancing program overview.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — supervisory DSCR underwriting and stress testing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — owner-occupied CRE 50/40/10 financing structure."],
    relatedTitle: "Ferramentas de An\u00e1lise Imobili\u00e1ria",
    relatedCalculators: [{"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Debt Yield Calculator", "slug": "debt-yield"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  loanAmortizationGuide: {
    metaTitle: "Amortização Comercial e Empréstimo Balloon: Guia CRE",
    metaDescription: "Compreenda tabelas de amortiza\u00e7\u00e3o imobili\u00e1ria comercial, prazos de pagamento, parcelas balloon e estrat\u00e9gias de refinanciamento.",
    h1: "Amortiza\u00e7\u00e3o de Empr\u00e9stimos Comerciais e Financiamentos Balloon",
    subtitle: "Entenda a diferen\u00e7a entre prazo contratual e per\u00edodo de amortiza\u00e7\u00e3o, como ler o cronograma de parcelas e o momento de refinanciar.",
    disclaimer: "The figures and examples in this guide are estimates for education only, based on the assumptions stated in the text. They are not tax, legal, or lending advice, and actual loan terms \u2014 including rates, amortization periods, prepayment penalties, and refinance requirements \u2014 vary by lender, program, property, and market conditions. Confirm all terms with your lender and your own advisors before making a decision.",
    sections: [
      {
        title: "Amortization vs. loan term: the two numbers that matter",
        content: "**Amortization** is the schedule your monthly payment is calculated against. **Loan term** is how long the agreement actually lasts before the lender wants its money back. On a home loan the two usually match: borrow over 30 years, repay over 30 years, and the balance hits zero on the last payment. Commercial lending usually separates them.\n\nA typical conventional commercial mortgage runs a term of 5 to 10 years, with payments calculated as though the loan lasted 20 to 25 years. Because the amortization schedule runs longer than the term, only a small part of the principal is paid off by the time the term ends \u2014 and the rest comes due in one lump sum. That lump sum is the **balloon payment**.\n\nLenders write loans this way because a shorter term lets them reprice the risk and re-underwrite the property every few years instead of locking in a rate for decades. Borrowers accept it because the longer amortization keeps the monthly payment lower, which keeps cash flow \u2014 and the debt service coverage ratio \u2014 healthier in the early years. The trade is that the debt is not gone when the term ends: you refinance it, sell the property, or pay it off.\n\nOne exception: SBA-backed loans can amortize fully over up to 25 years with no balloon.",
      },
      {
        title: "How to read an amortization table",
        content: "An amortization table has one row per monthly payment, and every row has the same four numbers:\n\n- **Payment** \u2014 the same every month on a fixed-rate loan.\n- **Interest** \u2014 the current balance multiplied by the monthly interest rate.\n- **Principal** \u2014 whatever is left of the payment after interest.\n- **Remaining balance** \u2014 the old balance minus the principal portion.\n\nThe pattern to look for: the payment never changes, but the split inside it does. Early on almost everything goes to interest, because the balance is at its largest. As the balance falls, the interest portion shrinks and the principal portion grows \u2014 the same payment, gradually buying more principal each month.\n\nHere are the first three months of the worked example below ($1,800,000 at 6.75%, 25-year amortization; monthly rate 6.75% \u00f7 12 = 0.5625%).\n\n| Month | Payment | Interest | Principal | Balance |\n|---:|---:|---:|---:|---:|\n| 1 | $12,436.41 | $10,125.00 | $2,311.41 | $1,797,688.59 |\n| 2 | $12,436.41 | $10,112.00 | $2,324.41 | $1,795,364.18 |\n| 3 | $12,436.41 | $10,098.92 | $2,337.48 | $1,793,026.70 |\n\nCheck the first row yourself: month 1 interest is $1,800,000 \u00d7 0.005625 = $10,125.00. The principal portion is $12,436.41 \u2212 $10,125.00 = $2,311.41, and the balance falls to $1,800,000 \u2212 $2,311.41 = $1,797,688.59. In month 2 the interest is calculated on that smaller balance, so it drops to $10,112.00 and the principal portion rises to $2,324.41. The principal portion grows by only about $13 a month at first \u2014 that slow start is why so little of the loan is repaid in the early years.",
      },
      {
        title: "Worked example: a $1,800,000 loan at 6.75%",
        content: "Suppose you buy a 36-unit apartment building for $2,400,000. You put $600,000 down (25%) and borrow $1,800,000, fixed at 6.75%, amortized over 25 years, with a 10-year term \u2014 a common structure, often written as \"10/25.\"\n\n### Step 1: the monthly payment\n\nThe payment formula is:\n\n**M = P \u00d7 [r(1 + r)^n] \u00f7 [(1 + r)^n \u2212 1]**\n\nwhere P is the loan amount, r is the monthly rate, and n is the number of payments in the amortization schedule.\n\n- P = $1,800,000\n- r = 0.0675 \u00f7 12 = 0.005625\n- n = 25 \u00d7 12 = 300\n\n(1.005625)^300 \u2248 5.3804, so:\n\nM = $1,800,000 \u00d7 0.005625 \u00d7 5.3804 \u00f7 (5.3804 \u2212 1) = $1,800,000 \u00d7 0.0069091 \u2248 **$12,436.41 per month**\n\nAnnual debt service is $12,436.41 \u00d7 12 = **$149,237**. As a sense-check: if the building's net operating income (NOI) is $195,000 a year, the debt service coverage ratio is $195,000 \u00f7 $149,237 \u2248 **1.31x** \u2014 the kind of cushion lenders typically want to see.\n\n### Step 2: the first year \u2014 mostly interest\n\nAdd up the first 12 rows of the table:\n\n- Interest paid in year 1: **$120,625.59**\n- Principal paid in year 1: **$28,611.29**\n- Balance after 12 payments: $1,800,000 \u2212 $28,611.29 = **$1,771,388.71**\n\nRoughly 81 cents of every dollar paid in year 1 went to interest \u2014 normal for a long amortization schedule, and the first thing first-time borrowers get wrong: after a year of payments, you have repaid less than 2% of the loan.\n\n### Step 3: the halfway mark and the balloon\n\nThe remaining balance after any number of payments follows this formula:\n\n**Balance = P(1 + r)^k \u2212 M \u00d7 [((1 + r)^k \u2212 1) \u00f7 r]**\n\nwhere k is the number of payments made. After 5 years (60 payments) the balance is $1,635,586.02 \u2014 you have repaid $164,413.98, about 9% of the loan.\n\nAfter 10 years (120 payments) the term ends, and the balance is:\n\nBalance = $1,800,000 \u00d7 (1.005625)^120 \u2212 $12,436.41 \u00d7 [((1.005625)^120 \u2212 1) \u00f7 0.005625] = **$1,405,387.55**\n\nThat is your balloon payment. The 10-year totals behind it:\n\n- Total paid over 10 years: $12,436.41 \u00d7 120 = **$1,492,368.89**\n- Principal repaid: $1,800,000 \u2212 $1,405,387.55 = **$394,612.45**\n- Interest paid: $1,492,368.89 \u2212 $394,612.45 = **$1,097,756.45**\n\nAfter 10 years of on-time payments you still owe 78% of what you borrowed. That is not a mistake \u2014 it is what a 25-year amortization schedule does on a 10-year term. To run your own numbers, our [loan payments calculator](https://crecalculators.com/en/calculators/loan-payment/) shows the same payment, principal-versus-interest split, and balloon balance; for a multifamily purchase like this one, the [apartment building mortgage calculator](https://crecalculators.com/en/calculators/apartment-building-mortgage/) runs the same math with property-level inputs.",
      },
      {
        title: "What changes the payment: the rate and the amortization length",
        content: "Two choices move the payment more than anything else. First, the rate \u2014 same $1,800,000 loan, same 10-year term, same 25-year amortization:\n\n| Rate | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 6.00% | $11,597.43 | $1,374,335.65 |\n| 6.50% | $12,153.73 | $1,395,204.47 |\n| 6.75% | $12,436.41 | $1,405,387.55 |\n| 7.00% | $12,722.03 | $1,415,401.14 |\n| 7.50% | $13,301.84 | $1,434,915.19 |\n\nA 1.5-point rise in the rate \u2014 from 6.00% to 7.50% \u2014 adds about $1,704 a month, or roughly $20,450 a year, to the same loan. Notice the balloon barely moves: the rate mostly changes how much of each payment is interest, not how much principal you repay.\n\nSecond, the amortization length. Same loan at 6.75%, same 10-year term:\n\n| Amortization | Monthly payment | Balloon after 10 years |\n|---:|---:|---:|\n| 20 years | $13,686.55 | $1,191,958.00 |\n| 25 years | $12,436.41 | $1,405,387.55 |\n| 30 years | $11,674.77 | $1,535,417.98 |\n\nStretching the amortization from 20 to 30 years saves about $2,012 a month \u2014 real money against the property's cash flow. But it leaves a balloon about $343,460 larger and costs more total interest. A longer amortization is not free money; it trades today's cash flow for a bigger bill at maturity.",
      },
      {
        title: "How balloon loans work",
        content: "Balloon structures are written as term over amortization: a \"5/25\" is a 5-year term on a 25-year schedule; \"7/25\" and \"10/25\" work the same way. During the term you make ordinary monthly payments, sized as though the loan ran the full amortization period. At maturity the remaining balance comes due in full \u2014 there is no final small payment that clears it.\n\nTwo details catch first-time borrowers out. First, the rate is usually fixed only for the term, so a refinance at maturity reprices at whatever rates are then \u2014 the payment above is the payment for this loan, not a promise about the next one. Second, some balloon loans are interest-only, so the balance never falls and the balloon equals the full original loan amount. Check whether your loan amortizes; the note will say so.",
      },
      {
        title: "What happens at maturity",
        content: "When the term ends, you have three options:\n\n1. **Pay it off.** This works if you have the cash, or if a sale covers the balance with room to spare. Few first-time buyers plan on this, but it is the cleanest exit.\n2. **Refinance.** The most common path: take out a new loan \u2014 usually another 5- to 10-year term on a fresh amortization schedule \u2014 to pay off the balloon. The new loan is underwritten from scratch on the property's current income and value and on current rates, not on the terms you closed with years ago.\n3. **Ask the lender to extend or modify.** Some lenders will extend the term or restructure the loan, particularly if the property is performing. This is a negotiation, not a right, and it is far easier to get when you ask months ahead than when maturity is next week.\n\nWhat can go wrong is also worth naming. If the property's value has fallen, the loan-to-value may be too high for a lender to cover the full balloon. If NOI has slipped, the debt service coverage ratio may fail the new lender's test. If rates have risen, the new payment may exceed what the cash flow supports. A maturing loan is a brand-new underwrite of the property and the borrower as they exist today \u2014 your original closing terms do not carry over.",
      },
      {
        title: "Timing a refinance",
        content: "The single most repeated advice in commercial mortgage broker guides is to start early: generally 6 to 18 months before maturity, with 12 to 18 months the most commonly recommended window. The reason is practical \u2014 the things that fix a refinance file, like re-leasing vacant space or building a clean 12 months of operating results, take months, and a file with a year of runway can fix problems a file with sixty days cannot.\n\nA workable timeline:\n\n- **12 to 18 months out:** pull the note and confirm the maturity date, prepayment terms, and assumability. Run DSCR and loan-to-value at today's rates and value, not the closing numbers.\n- **9 to 12 months out:** talk to lenders or a broker, and fix what the numbers show \u2014 renew a weak lease, cut a controllable expense, hold back a distribution.\n- **3 to 6 months out:** order the appraisal, lock the rate, and close. A complete application generally closes in weeks, but gathering the package takes longer \u2014 do not plan on the last month.\n\nOne timing detail: many commercial loans have an open prepayment window in the final 30 to 90 days before maturity with no penalty. Refinancing earlier can trigger a charge, so the cheapest refinance date is not always the earliest. Read the prepayment section before picking a closing date.",
      },
      {
        title: "Common mistakes",
        content: "- **Confusing the term with the amortization.** A \"10-year loan\" on a 25-year schedule is not paid off in 10 years \u2014 $1,405,387.55 is still owed in the example above.\n- **Ignoring the balloon until year nine.** The balloon is the largest single number in the deal. Model it at closing, not at maturity.\n- **Assuming the same lender refinances on the same terms.** The refinance is a new loan at new rates against a new appraisal.\n- **Underwriting the refinance at the old rate.** Run the next loan at today's rates and today's NOI; the old ones are gone.\n- **Refinancing early without reading the prepayment clause.** An early refinance can cost more in penalties than it saves in rate.",
      },
    ],
    faqTitle: "Perguntas Frequentes (FAQs)",
    faqs: [
      {
        question: "Is the balloon payment the same as the remaining loan balance?",
        answer: "Yes. The balloon is whatever principal is still outstanding when the term ends \u2014 in the worked example, $1,405,387.55 after 120 payments. It is not a separate fee on top of the balance.",
      },
      {
        question: "Can I make extra principal payments to shrink the balloon?",
        answer: "Usually yes \u2014 every extra dollar of principal cuts the balloon by the same amount plus the interest it would have accrued. But check your note first: some loans limit extra payments or charge a prepayment penalty, and on some conduit (CMBS) loans extra principal is restricted.",
      },
      {
        question: "What happens if I cannot refinance or pay the balloon at maturity?",
        answer: "The loan is in default if the balance is not paid or replaced by the maturity date \u2014 which is why starting 12 to 18 months early matters. If the numbers do not work, talk to the current lender well ahead of maturity about an extension or modification, and consider a sale or additional equity. Waiting until the maturity notice arrives leaves almost no options.",
      },
      {
        question: "Is a longer amortization always better?",
        answer: "No. On the example loan, a 30-year amortization instead of 20 cuts the payment by about $2,012 a month but leaves a balloon about $343,460 larger and costs more total interest. Longer amortization buys cash flow today and sends a bigger bill to maturity \u2014 choose the schedule that fits the property's cash flow and your plan for the balloon, not simply the lowest payment.",
      },
      {
        question: "What happens when a commercial balloon loan reaches maturity?",
        answer: "At maturity, the remaining unamortized principal balance becomes due in full — typically paid through refinancing or a property sale, as explained in the [CFPB Balloon Payment Guide](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/)."
      },
    ],
    dataSourcesTitle: "Fontes e Normas Institucionais",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 5- to 10-year terms with up to 30-year amortization schedules and amortizing DCR sizing.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 10-, 20-, and 25-year fixed-rate debentures.", "Consumer Financial Protection Bureau, [What is a balloon payment?](https://www.consumerfinance.gov/ask-cfpb/what-is-a-balloon-payment-when-is-one-allowed-en-104/) — balloon maturity mechanics and refinancing considerations."],
    relatedTitle: "Ferramentas de An\u00e1lise Imobili\u00e1ria",
    relatedCalculators: [{"title": "Loan Payment Calculator", "slug": "loan-payment"}, {"title": "Apartment Building Mortgage Calculator", "slug": "apartment-building-mortgage"}, {"title": "DSCR Calculator", "slug": "dscr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  cashOnCashVsIrrGuide: {
    metaTitle: "Cash-on-Cash vs TIR (IRR): Diferenças e Armadilhas",
    metaDescription: "Compare o retorno de caixa do primeiro ano (CoC) com a taxa interna de retorno (TIR): saiba quando usar cada m\u00e9trica e o que evitar.",
    h1: "Retorno Cash-on-Cash vs IRR (TIR): O Que Cada M\u00e9trica Revela e Oculta",
    subtitle: "Dois im\u00f3veis podem parecer id\u00eanticos sob um indicador e completamente distintos sob outro. Compreenda as respostas de cada c\u00e1lculo.",
    sections: [
      {
        title: "What Retorno sobre Caixa Measures",
        content: "Retorno sobre caixa is the annual pre-tax cash flow from a property divided by the total cash you invested. It is a snapshot of one year, usually the first year.\n\n**Retorno sobre caixa = annual pre-tax cash flow / total cash invested**\n\nAnnual pre-tax cash flow is net operating income (NOI) minus annual debt service. Total cash invested is your down payment plus closing costs and any other cash you put in at purchase. It is not the purchase price. If you buy with a loan, your cash invested is much smaller than the price, which is exactly why leverage makes this number move so much.\n\nCash-on-cash is a good screening tool because it answers the question most new investors actually have: does this property pay me while I own it? If the number is negative, the property costs you money every month. It does not tell you what the property will be worth when you sell it, how much of the loan you will have paid down, or what happens in year three.\n\nRun the numbers for any property with the [cash-on-cash calculator](https://crecalculators.com/en/calculators/cash-on-cash/).",
      },
      {
        title: "What IRR Measures",
        content: "IRR, the internal rate of return, is the discount rate that makes the net present value (NPV) of all the cash flows from an investment equal to zero. In plain language: it is the annualized rate of return that makes the money going in and the money coming out balance each other when you account for the time value of money. A dollar received in year five is worth less than a dollar received in year one, and IRR builds that into the answer.\n\nUnlike cash-on-cash, IRR looks at the entire hold period: the yearly cash flow plus the money you get back when you sell, minus the loan balance still owed. That makes it the right tool for comparing deals with different hold periods and exit profiles. A property that pays little now but sells for much more can have a high IRR and a low cash-on-cash return. A property that pays well every year but never appreciates can have a solid cash-on-cash return and a modest IRR.\n\nThe trade-off is that IRR depends on assumptions about the future \u2014 the sale price, the rent growth, the holding period \u2014 and small changes in those assumptions move the answer a lot. You will see exactly how much in the example below.",
      },
      {
        title: "The Same Property, Worked Both Ways",
        content: "To see the difference clearly, take one property and run it through both measures. Every number below is shown step by step.\n\n**The property:** a 12-unit apartment building.\n\n**Purchase and financing**\n\n- Purchase price: $400,000\n- Down payment (20%): $80,000\n- Closing costs: $5,000\n- Total cash invested: $80,000 + $5,000 = **$85,000**\n- Loan: $400,000 \u2212 $80,000 = **$320,000**, at 6.5% fixed interest, amortized over 25 years\n- Monthly mortgage payment: **$2,160.66**\n- Annual debt service: $2,160.66 \u00d7 12 = **$25,927.95** (call it $25,928)\n\n**Income and expenses (year one)**\n\n- Gross scheduled rent: $42,000 per year ($3,500 per month)\n- Vacancy allowance, 5%: $42,000 \u00d7 0.05 = $2,100\n- Other income (laundry, pet fees): $1,500\n- Effective gross income: $42,000 \u2212 $2,100 + $1,500 = **$41,400**\n- Operating expenses: $9,203 (property tax $3,400 + insurance $1,800 + maintenance $2,300 + management $1,703)\n- Net operating income (NOI): $41,400 \u2212 $9,203 = **$32,197**\n\n**Retorno sobre caixa**\n\n- Annual pre-tax cash flow: NOI \u2212 debt service = $32,197 \u2212 $25,928 = **$6,269**\n- Retorno sobre caixa: $6,269 / $85,000 = **7.38%**\n\nSo in year one, this property pays about 7.38% a year on the cash you put in \u2014 and that is the whole cash-on-cash story. It says nothing about what happens next.\n\n**IRR: a five-year hold**\n\nNow hold the same property for five years and sell it. To keep the arithmetic transparent, assume the annual cash flow stays at $6,269 each year \u2014 no rent growth, no expense growth. That is a simplifying assumption, not a forecast.\n\n- Sale price at the end of year 5: $460,000\n- Selling costs, 6% (broker commission and closing costs): $460,000 \u00d7 0.06 = $27,600\n- Net sale proceeds: $460,000 \u2212 $27,600 = **$432,400**\n- Remaining loan balance after 60 monthly payments: **$289,799**\n- Net cash received at sale: $432,400 \u2212 $289,799 = **$142,601**\n\nNow lay out the cash flows:\n\n| Year | Cash flow |\n|------|-----------|\n| 0 (purchase) | \u2212$85,000 |\n| 1 | +$6,269 |\n| 2 | +$6,269 |\n| 3 | +$6,269 |\n| 4 | +$6,269 |\n| 5 | +$6,269 + $142,601 = **+$148,870** |\n\nThe IRR is the discount rate that makes the present value of these inflows equal to the $85,000 outflow. That rate is **about 17.0%**. You can check it: discounting the five inflows at 17% gives a present value of roughly $85,100 \u2014 just above the $85,000 invested \u2014 so the true rate sits just above 17%.\n\n**Side by side**\n\n| Measure | Result | What it captures |\n|---------|--------|------------------|\n| Retorno sobre caixa (year 1) | 7.38% | One year's cash flow on cash invested |\n| IRR (5-year hold) | ~17.0% | Yearly cash flow + sale proceeds + loan paydown, adjusted for time |\n\nThe IRR is much higher than the cash-on-cash return, and the reason is visible in the table: most of the money arrives in year 5, at the sale. The $142,601 from the sale is more than twenty times the annual cash flow, and it includes two things cash-on-cash never sees \u2014 the $60,000 of appreciation ($460,000 sale price versus $400,000 purchase price) and the $30,201 of loan principal paid down over five years ($320,000 borrowed minus $289,799 still owed). Cash-on-cash ignores all of that. IRR counts it.",
      },
      {
        title: "When to Look at Each One",
        content: "Use cash-on-cash return when the question is about income: does this property pay me while I hold it, and how does its yearly income compare with another property's? It is the right first screen for a buy-and-hold investor, and the right check when you are deciding whether a property can carry its own mortgage. A property with a negative cash-on-cash return needs you to feed it cash every month, and you should know that before you buy it, not after.\n\nUse IRR when the question is about the whole deal: what do I make overall, and when do I make it? It is the right tool for comparing two deals with different shapes \u2014 one that pays steadily for ten years against one that pays little for three years and then sells at a large gain \u2014 and for judging value-add deals, where most of the return comes from the exit. Lenders and partners also tend to think in IRR terms, so it is the number to have ready when you present a deal.\n\nA practical rule: screen with cash-on-cash, underwrite with IRR. If a deal fails the cash-on-cash screen, you usually do not need the IRR to reject it. If it passes, run the IRR \u2014 and run it under more than one set of exit assumptions before you decide.",
      },
      {
        title: "The Traps in Retorno sobre Caixa",
        content: "Cash-on-cash looks precise, but it is only as honest as the inputs behind it. Four traps show up again and again.\n\n**The vacancy trap.** The example above assumes 5% vacancy. If the building actually runs at 10% vacancy, the math changes fast. Effective gross income falls to $42,000 \u00d7 0.90 + $1,500 = $39,300. NOI falls to $39,300 \u2212 $9,203 = $30,097. Cash flow falls to $30,097 \u2212 $25,928 = $4,169, and the cash-on-cash return drops from 7.38% to 4.90%. A five-point difference in one assumption cuts the headline return by a third. Always ask where the vacancy number came from and what the building's actual vacancy history is.\n\n**The reserves trap.** NOI subtracts operating expenses, but it does not subtract money you should be setting aside for the roof, the HVAC system, or unit turnovers. If you reserve $200 a month \u2014 $2,400 a year \u2014 for future capital items, the real cash flow is $6,269 \u2212 $2,400 = $3,869, and the cash-on-cash return is 4.55%, not 7.38%. A property that looks cash-flow positive on paper can quietly consume its own return in capital spending. If the seller's numbers show no reserve allowance at all, treat the stated return with suspicion.\n\n**It ignores the exit.** Cash-on-cash says nothing about appreciation, loan paydown, or what you will net at sale. A property can pay 8% a year and lose money overall if its value falls, and a property can pay 4% a year and make you rich if it appreciates. One year's number is not a verdict on the deal.\n\n**It ignores time and taxes.** Cash-on-cash is a single-year, pre-tax figure. It does not account for rent growth, expense growth, or the tax effects of depreciation and interest deductions, all of which change the real return over a hold period. Use it as a snapshot, not as a forecast.",
      },
      {
        title: "The Traps in IRR",
        content: "IRR is more complete, but it is also easier to manipulate \u2014 sometimes by accident, sometimes on purpose.\n\n**The exit price dominates the answer.** In the example, about 86% of the total cash received arrives in year 5. So the IRR is mostly a bet on the sale price. Watch what happens when the exit price moves:\n\n| Sale price (end of year 5) | Net cash at sale | IRR |\n|---|---:|---:|\n| $430,000 | $114,401 | ~12.7% |\n| $460,000 | $142,601 | ~17.0% |\n| $490,000 | $170,801 | ~20.7% |\n\nA $30,000 swing in the sale price \u2014 about 6.5% either way \u2014 moves the IRR by roughly four percentage points in each direction. If a deal's IRR looks exciting, ask what sale price it depends on and how that price was justified. An exit assumption is a forecast, and forecasts deserve scrutiny.\n\n**Rent growth compounds silently.** The example assumed flat cash flow for five years. If the model instead assumes rents grow 3% a year, the cash flows and the exit price both rise, and the IRR climbs with them \u2014 but nothing in the IRR itself tells you that assumption was optimistic. Always read the growth assumption before trusting the IRR.\n\n**The reinvestment assumption.** IRR math implicitly assumes that the cash you receive in years one through four gets reinvested at the same IRR \u2014 in this example, at 17%. In practice you will reinvest it at whatever your bank account, your next deal, or your money market fund pays, which is usually much less. That means a realized IRR is often lower than the projected IRR, especially on deals where the interim cash flows are large.\n\n**IRR says nothing about risk or dollars.** A 17% IRR on $85,000 and a 12% IRR on $500,000 are not comparable as investments: the second one makes far more money in dollars. And IRR has no opinion about how risky the path was \u2014 a deal that depends on a single tenant renewing, a zoning change, or a hot market can show the same IRR as a boring, stable one. Always pair IRR with the dollar profit, the hold period, and the risks behind the assumptions.",
      },
      {
        title: "How to Use Both Together",
        content: "Neither number is wrong. The mistake is using only one. A workable routine for a first deal:\n\n1. Screen with cash-on-cash: does the property pay you in year one, under conservative vacancy and reserve assumptions? If not, move on.\n2. Underwrite with IRR: build the five-year cash flows, pick a defensible exit price, and compute the return in our [5-Year IRR Calculator](https://crecalculators.com/en/calculators/irr/).\n3. Stress the exit: rerun the IRR with a sale price 10% lower and vacancy 5 points higher. If the deal still works, it is genuinely robust. If it only works at the optimistic exit, the IRR is doing the selling, not the property.\n4. Compare dollars, not just percentages: look at total profit and total cash invested alongside the rates.\n\nThe [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/) runs the full chain \u2014 NOI, cap rate, cash-on-cash, DSCR, and break-even \u2014 on one property, so you can check the screening numbers and the underwriting numbers in the same place instead of carrying figures between tools.",
      },
    ],
    faqTitle: "Perguntas Frequentes (FAQs)",
    faqs: [
      {
        question: "Can a property have a high cash-on-cash return but a low IRR?",
        answer: "Yes. If a property pays strong yearly income but its value stays flat or falls, or it needs major capital spending late in the hold, the IRR can be much lower than the year-one cash-on-cash return suggests. High current income and a good total return are two different things.",
      },
      {
        question: "Can IRR be high while cash-on-cash is low or even negative?",
        answer: "Yes, and this is common in value-add deals. A property that needs renovation may lose money in year one \u2014 negative cash-on-cash \u2014 and still produce a high IRR if the renovation lifts rents and the sale price. The IRR is counting the exit. Before accepting that trade, check whether you can fund the negative cash flow years and whether the exit price is realistic.",
      },
      {
        question: "Which one should I use to compare two properties?",
        answer: "It depends on how similar the deals are. If both have the same hold period and similar exit profiles, cash-on-cash is a fair quick comparison. If the holds, the exits, or the timing of the cash flows differ, use IRR \u2014 and compare the total dollar profit too, because a higher percentage on a smaller investment can still mean less money.",
      },
      {
        question: "What is a good cash-on-cash return or a good IRR?",
        answer: "There is no universal number. What counts as good depends on the property type, the market, the leverage, and the risk you are taking. A stable, fully leased building and a vacant building that needs work should not be judged against the same target. Set your own minimum return \u2014 your hurdle rate \u2014 based on what else you could do with the money, and judge every deal against that.",
      },
      {
        question: "How do rising Treasury yields affect commercial IRR and year-one cash yield?",
        answer: "Higher risk-free yields on [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/) typically raise mortgage borrowing costs (compressing year-one cash yield) and push exit cap rates wider (reducing terminal resale proceeds in multi-year IRR models)."
      },
    ],
    dataSourcesTitle: "Fontes e Normas Institucionais",
    dataSources: ["OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — cash flow, debt service, and return underwriting.", "Federal Reserve Board, [H.15 Selected Interest Rates](https://www.federalreserve.gov/releases/h15/) — 10-Year U.S. Treasury risk-free benchmark.", "Worked example numbers ($1,000,000 purchase, $250,000 down, 6.25% rate) are hypothetical modeling illustrations."],
    relatedTitle: "Ferramentas de An\u00e1lise Imobili\u00e1ria",
    relatedCalculators: [{"title": "Cash-on-Cash Calculator", "slug": "cash-on-cash"}, {"title": "IRR Calculator", "slug": "irr"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}],
  },
  buyVsLeaseGuide: {
    metaTitle: "Comprar vs Alugar Imóveis Comerciais: Modelo CRE",
    metaDescription: "Estrutura financeira para decidir entre compra ou loca\u00e7\u00e3o de im\u00f3veis comerciais: horizontes de 5 e 10 anos, tributos e flexibilidade.",
    h1: "Comprar vs Alugar: O Modelo de Decis\u00e3o para Im\u00f3veis Comerciais",
    subtitle: "Ao decidir a sede da sua empresa, descubra por que a compara\u00e7\u00e3o entre aluguel e presta\u00e7\u00e3o pode induzir a erro e como calcular o custo total.",
    sections: [
      {
        title: "The five factors that decide it",
        content: "**1. Hold period.** This is the biggest driver. Buying loads most of its costs into the beginning (down payment, closing costs) and the end (broker commission when you sell). The longer you stay, the more years of rent you avoid and the more mortgage principal you pay down. Short stays punish buyers; long stays reward them.\n\n**2. Total cash in and out.** Compare everything, not just the monthly payment: down payment, purchase costs, mortgage payments, property tax, insurance, and maintenance on the buy side \u2014 against rent on the lease side \u2014 and then subtract what you get back when you sell.\n\n**3. Appreciation and equity.** Ownership pays you back two ways. Principal paydown is slow but certain: every payment shrinks the loan. Price appreciation is faster but uncertain: it can be zero, or negative, for years.\n\n**4. Taxes.** Owners can generally deduct mortgage interest and depreciate the building; tenants can generally deduct rent. Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity and tax situation.\n\n**5. Flexibility and opportunity cost.** Leasing lets you move, expand, or shrink. Buying ties up a large lump sum \u2014 the down payment \u2014 that could otherwise be invested. Both have a price.",
      },
      {
        title: "The worked example: the setup",
        content: "A small business needs a 4,000-square-foot commercial space it will occupy itself. The choice is between buying a comparable space and leasing one.\n\n**Buy side assumptions**\n\n- Purchase price: $1,200,000\n- Purchase costs (legal, title, inspection, loan fees): $36,000 \u2014 3% of the price. Buyer-side closing costs on commercial property commonly run 3% to 5%.\n- Down payment: $300,000 (25%). Conventional commercial loans typically ask for 20% to 30% down.\n- Loan: $900,000 at 7.5% fixed, 25-year amortization\n- Operating costs as owner (property tax, insurance, maintenance): $18,000 per year\n- Selling costs: 6% of the sale price. Broker commissions on commercial sales typically run 3% to 6%, plus closing costs.\n\n**Lease side assumptions**\n\n- Gross rent: $7,500 per month ($90,000 per year), with the landlord covering operating costs inside the rent\n- Annual rent escalation: 3%, compounding. Fixed annual increases of 2% to 3% are typical in US commercial leases.\n- No down payment; a refundable security deposit and moving costs are ignored on both sides to keep the comparison clean.\n\n**Base case:** property prices stay flat (0% appreciation). That is deliberately conservative \u2014 it shows what buying delivers without any help from the market. A sensitivity check later shows what happens if prices rise 2% a year.\n\n**Left out for now:** taxes and opportunity cost. They are added back in a separate step so you can see exactly how much each one moves the answer. All figures are rounded to the nearest dollar.",
      },
      {
        title: "Buying, step by step: five years",
        content: "**Step 1: the monthly payment.** The standard amortization formula is payment = loan \u00d7 monthly rate \u00f7 (1 \u2212 (1 + monthly rate)^\u2212number of payments). With a $900,000 loan at 7.5% over 25 years (300 payments), the monthly rate is 0.625%:\n\n$900,000 \u00d7 0.00625 \u00f7 (1 \u2212 1.00625^\u2212300) = **$6,651 per month**, or $79,811 per year.\n\n**Step 2: cash out over five years.**\n\n| Item | Amount |\n|---|---|\n| Down payment | $300,000 |\n| Purchase costs | $36,000 |\n| Mortgage payments (60 \u00d7 $6,651) | $399,055 |\n| Operating costs (5 \u00d7 $18,000) | $90,000 |\n| **Total cash out** | **$825,055** |\n\n**Step 3: what you own after five years.** After 60 payments the loan balance is $825,593. You have repaid $74,407 of principal and paid $324,648 of interest. The interest is the part that is gone; the principal is the part you keep.\n\n**Step 4: the sale.** The property is still worth $1,200,000 (flat prices). Selling costs are 6%, or $72,000. After paying off the $825,593 loan, the cash back in your hand is:\n\n$1,200,000 \u2212 $72,000 \u2212 $825,593 = **$302,407**\n\n**Step 5: net cost of buying for five years.**\n\n$825,055 cash out \u2212 $302,407 back = **$522,648**",
      },
      {
        title: "Leasing, step by step: five years",
        content: "Rent rises 3% a year, compounding on the prior year's rent:\n\n| Year | Annual rent |\n|---|---|\n| 1 | $90,000 |\n| 2 | $92,700 |\n| 3 | $95,481 |\n| 4 | $98,345 |\n| 5 | $101,296 |\n| **Total** | **$477,822** |\n\nThere is no down payment, no sale, and no equity at the end. The total cost of leasing for five years is **$477,822**.",
      },
      {
        title: "The five-year verdict: lease wins",
        content: "- Cost of buying for five years: $522,648\n- Cost of leasing for five years: $477,822\n- **Leasing wins by $44,826.**\n\nThe reason is transaction costs. Buying costs $36,000 to get in and $72,000 to get out \u2014 $108,000 in total. In five years you only repay $74,407 of loan principal, and with flat prices there is no appreciation to help. Ownership's gains need more time than five years to cover the cost of two transactions.",
      },
      {
        title: "The same decision at ten years",
        content: "Run the identical math to year ten.\n\n**Buy side.** Mortgage payments over 120 months total $798,110. The loan balance falls to $717,458, so you have repaid $182,542 of principal and paid $615,568 of interest. Total cash out is the $300,000 down payment, plus $36,000 of purchase costs, plus $798,110 of mortgage payments, plus $180,000 of operating costs \u2014 **$1,314,110**. Selling at the same flat $1,200,000, less 6% selling costs ($72,000) and the $717,458 payoff, returns **$410,542**. Net cost of buying for ten years:\n\n$1,314,110 \u2212 $410,542 = **$903,568**\n\n**Lease side.** Rent in years 6\u201310 adds $553,927, bringing the ten-year total to **$1,031,749**.\n\n**Ten-year verdict: buying wins by $128,181** ($1,031,749 \u2212 $903,568).\n\nThe flip happens during year 7. At the end of year 6, leasing is still ahead by $19,783. By the end of year 7, buying is ahead by $9,828, and the gap keeps widening. Two forces drive it: principal paydown ($182,542 by year 10) finally exceeds the $108,000 of transaction costs, and rent keeps compounding upward while the mortgage payment stays fixed at $6,651.\n\n| Hold period | Cost of buying | Cost of leasing | Winner |\n|---|---|---|---|\n| 5 years | $522,648 | $477,822 | Lease by $44,826 |\n| 10 years | $903,568 | $1,031,749 | Buy by $128,181 |",
      },
      {
        title: "What changes the answer",
        content: "**Appreciation.** This is the most powerful input \u2014 and the least certain. If prices rise 2% a year instead of staying flat, the property is worth $1,324,897 after five years and $1,462,793 after ten. Re-running the sale math, the five-year cost of buying falls to $405,245, so **buying wins even at five years, by $72,577**. At ten years buying wins by $375,207. The lesson: if you are confident prices will rise steadily, buying wins sooner. Never count on appreciation to make a purchase work \u2014 treat it as upside, not as the plan.\n\n**Opportunity cost.** The $300,000 down payment is money that cannot be invested elsewhere. At a 5% annual return it would grow to $382,884 in five years and $488,668 in ten \u2014 that is $82,884 and $188,668 of forgone returns. Add those to the buy side and the picture changes: at five years buying costs $605,532 against leasing at $477,822 (lease wins by $127,710), and at ten years buying costs $1,092,236 against $1,031,749 (lease wins by $60,487). In a flat market with a 5% alternative return, leasing wins at both horizons. Buying needs either rising prices or a low alternative return to come out ahead.\n\n**Interest rate.** The rate quote matters more than most people expect. At 6.5% instead of 7.5%, the monthly payment on this loan falls to about $6,077 \u2014 roughly $574 less per month, or about $6,888 a year. Get real quotes before you decide; a single point on the rate can move the break-even year.\n\n**Down payment.** A smaller down payment means less cash tied up and less opportunity cost. SBA 504 loans let qualifying owner-occupant businesses buy with about 10% down under the standard 50/40/10 structure (bank 50%, SBA-backed debenture 40%, borrower 10%), versus 20% to 30% for a conventional commercial loan. A 10% down payment on this property would be $120,000 instead of $300,000 \u2014 the framework is the same, but rerun the numbers with the smaller upfront sum and the larger loan.",
      },
      {
        title: "Taxes, in brief",
        content: "The worked example ignores taxes, so here is the short version. As an owner, mortgage interest is generally deductible as a business expense, and the building (not the land) is depreciated straight-line over 39 years for nonresidential real property under IRS Publication 946 \u2014 about $30,769 a year on a $1,200,000 building if the full price were allocated to the building, less in practice once land value is split out. When you sell, the depreciation you claimed can be recaptured, which claws back some of the benefit. As a tenant, rent paid for property used in your trade or business is generally deductible as an ordinary business expense (IRS Publication 535, now superseded by Publication 334). Taxes usually tilt the answer slightly toward buying, but the size of the tilt depends on your entity type, income, and state \u2014 run your own numbers past a CPA before letting taxes decide it.",
      },
      {
        title: "Flexibility is worth something too",
        content: "Numbers are only half the decision. A lease lets you move, expand, or shrink when the business changes, and the landlord carries the risk of a major repair, depending on the lease. The price is rent that never stops rising and no equity at the end, plus renewal risk when the term expires. Buying gives you control, stable payments, and no landlord \u2014 but selling takes months and about 6% to exit, and a downturn can leave you owning space you no longer need. The practical way to weigh flexibility is to find your break-even year \u2014 in this example, year 7 \u2014 and ask one question: am I confident I will still want this space in that year? If the answer is no, lease. If it is yes, buying deserves a serious look.",
      },
    ],
    faqTitle: "Perguntas Frequentes (FAQs)",
    faqs: [
      {
        question: "How long do I need to stay for buying to win?",
        answer: "It depends on your numbers, not on a fixed rule. In this example the lines cross during year 7 \u2014 leasing is cheaper up to year 6, buying from year 7 onward, assuming flat prices and ignoring taxes. With 2% annual appreciation, buying wins from year 5. Run your own price, rate, and rent through the [buy vs lease calculator](https://crecalculators.com/en/calculators/lease-vs-buy/) to find your break-even year.",
      },
      {
        question: "Does an SBA 504 loan with 10% down change the answer?",
        answer: "Yes, in two directions. Less cash is tied up, so the opportunity cost shrinks \u2014 on this property the down payment would be $120,000 instead of $300,000. But the loan is bigger, so the monthly payment is higher. Whether the net effect helps buying depends on the rate on the SBA-backed portion. Use the same framework with the real loan terms.",
      },
      {
        question: "Do rent increases really matter that much?",
        answer: "Yes. At a 3% annual escalation, ten years of rent totals $1,031,749 versus $900,000 if rent stayed flat \u2014 the increases alone add $131,749. Fixed-percentage bumps of 2% to 3% a year are typical in US commercial leases, so always model the full term, not just year one.",
      },
      {
        question: "What if the lease is triple-net (NNN)?",
        answer: "Then the tenant also pays property tax, insurance, and maintenance on top of base rent. Compare the lease's total occupancy cost \u2014 base rent plus those charges \u2014 against the buy side's mortgage plus operating costs. This example used a gross lease, where operating costs are inside the rent, so the comparison is apples to apples. With a NNN lease, add the pass-through charges to the rent column before comparing.",
      },
      {
        question: "How is commercial owner-occupied real estate depreciated for U.S. federal tax purposes?",
        answer: "Under [IRS Publication 946](https://www.irs.gov/forms-pubs/about-publication-946), nonresidential real property is generally depreciated straight-line over 39 years, while land value is not depreciable."
      },
    ],
    dataSourcesTitle: "Fontes e Normas Institucionais",
    dataSources: ["Internal Revenue Service, [About Publication 946 (How to Depreciate Property)](https://www.irs.gov/forms-pubs/about-publication-946) — 39-year straight-line MACRS for nonresidential real property; land is non-depreciable.", "Internal Revenue Service, [About Publication 334 (Tax Guide for Small Business)](https://www.irs.gov/forms-pubs/about-publication-334) — deductibility of ordinary and necessary business rent.", "U.S. Small Business Administration, [SBA 504 Loans](https://www.sba.gov/loans/504-loans/) — 50/40/10 owner-occupied commercial real estate financing."],
    relatedTitle: "Ferramentas de An\u00e1lise Imobili\u00e1ria",
    relatedCalculators: [{"title": "Buy vs Lease Calculator", "slug": "lease-vs-buy"}, {"title": "Loan Payment Calculator", "slug": "loan-payment"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Deal Analyzer", "slug": "deal-analyzer"}],
  },
  creUnderwritingChecklistGuide: {
    metaTitle: "Checklist de Avaliação Imobiliária Comercial: 7 Portões",
    metaDescription: "Checklist rigoroso de due diligence em 7 etapas: valida\u00e7\u00e3o de receita, auditoria de despesas, confer\u00eancia de Cap Rate, DSCR e estresse.",
    h1: "Checklist de Avalia\u00e7\u00e3o Imobili\u00e1ria Comercial: 7 Port\u00f5es Antes de Comprar",
    subtitle: "A an\u00e1lise criteriosa existe para encontrar motivos concretos para desistir de um mau neg\u00f3cio antes de travar seu capital. Confira os 7 port\u00f5es.",
    sections: [
      {
        title: "How to Use This Checklist",
        content: "- **Set your hurdles before you see the numbers.** Write down your minimum cap rate, minimum DSCR, minimum cash-on-cash return, and maximum break-even ratio first. If you set them after seeing the deal, you will set them to make the deal pass.\n- **Use trailing-12-month actuals, not the seller's pro forma.** A pro forma is a claim about the future; actuals are evidence about the past. Where actuals do not exist, say so and treat the number as unverified.\n- **Verify each gate with your own calculation.** Run the numbers in the site's calculators, then confirm the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). If your hand check and the tool disagree, find the input that differs \u2014 do not trust either one blindly.\n- **Record pass or fail at each gate.** One fail means stop. Renegotiate, restructure, or walk.",
      },
      {
        title: "Gate 1 \u2014 Verify the Income",
        content: "Income is where most deals are oversold. The seller's numbers are a starting point, not a fact.\n\n- [ ] **Rent roll matches the leases.** Check the rent roll line by line against signed leases: every unit, every rent, every lease end date. **Pass:** 100% match. **Fail:** any rent on the roll with no lease behind it.\n- [ ] **Vacancy matches reality.** Compare the seller's vacancy assumption with the trailing-12-month actual vacancy. **Pass:** assumed vacancy is at or above the actual trailing-12 vacancy. **Fail:** the seller assumes 3% vacancy when the building actually ran 8%.\n- [ ] **Other income is documented.** Laundry, parking, pet fees, RUBS \u2014 verify from bank deposits or the trailing-12 statement. **Pass:** documented in actuals. **Fail:** \"projected\" income with no history.\n- [ ] **No growth in year one.** Year-one income uses in-place rents only. **Pass:** no rent growth assumed in year one. **Fail:** the pro forma bakes in a rent increase on day one.\n\nThe formula: effective gross income (EGI) = gross potential income + other income \u2212 vacancy and credit loss. Run your numbers in the [NOI calculator](https://crecalculators.com/en/calculators/noi/).",
      },
      {
        title: "Gate 2 \u2014 Verify the Expenses",
        content: "Expenses are where most deals are undersold. A missing expense is worth exactly as much as a fake dollar of income.\n\n- [ ] **Taxes verified with the assessor.** **Pass:** the tax figure matches the assessor's current assessed value times the tax rate, or it includes the reassessment a sale will trigger. **Fail:** the seller uses last year's bill when a reassessment is due.\n- [ ] **Insurance quoted, not copied.** **Pass:** a written quote in hand. **Fail:** the seller's old premium copied forward.\n- [ ] **Management budgeted even if you self-manage.** Management typically runs 6\u201310% of effective gross income. **Pass:** a management line exists in the budget. **Fail:** no management cost because \"I'll manage it myself\" \u2014 your time is not free, and a lender will underwrite the cost anyway.\n- [ ] **Replacement reserves budgeted.** A commonly cited underwriting allowance for multifamily is $250\u2013$300 per unit per year. **Pass:** reserves are deducted before NOI. **Fail:** NOI is computed with no reserves.\n- [ ] **Expenses cross-checked against actuals.** **Pass:** underwritten expenses are within 10% of trailing-12 actuals, or every difference is explained. **Fail:** pro forma expenses are more than 10% below actuals with no reason given.\n- [ ] **No missing category.** Utilities, repairs, administration, legal, turnover costs \u2014 every category has a number, or an explicit zero with a reason.\n\nThe formula: NOI = EGI \u2212 operating expenses. Debt service, income taxes, depreciation, and capital expenditures are not operating expenses.",
      },
      {
        title: "Gate 3 \u2014 Price Check: the Cap Rate",
        content: "Cap rate = NOI \u00f7 price. It is the price check: it tells you what return the property earns at the asking price, before debt.\n\n- [ ] **Computed from your NOI, not the seller's.** **Pass:** the cap rate uses your verified NOI from Gates 1 and 2. **Fail:** the cap rate uses the seller's pro forma NOI.\n- [ ] **At or above your hurdle.** **Pass:** the computed cap rate meets the minimum return you wrote down before underwriting. **Fail:** below your hurdle \u2014 the price is too high for the income.\n- [ ] **Cross-checked against the market.** Implied value = NOI \u00f7 market cap rate. Compare with recent comparable sales and published cap rate surveys (see [The Boulder Group Q3 2026 Net Lease Research Report](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) for single-tenant net lease averages and our Cap Rate Benchmarks Guide for directional sector ranges). **Pass:** the asking price is within about 10% of implied value. **Fail:** the asking price is far above implied value with no reason, such as location, upside, or condition.\n- [ ] **No upside priced in.** **Pass:** the price works on in-place income. **Fail:** the price only works if rents rise or expenses fall.\n\nUse the [cap rate calculator](https://crecalculators.com/en/calculators/cap-rate/) to run the check.",
      },
      {
        title: "Gate 4 \u2014 Debt Check: the DSCR",
        content: "DSCR = NOI \u00f7 annual debt service. It is the test most likely to kill a deal, because the lender applies it, not you. Typical floors vary by lender and property type \u2014 these are the common reference points, not a universal rule: agências institucionais multifamily loans (for example, [Freddie Mac Optigo\u00ae Fixed-Rate Loans](https://mf.freddiemac.com/docs/product/fixed_rate.pdf)) typically require a 1.25x minimum amortizing DCR; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office and retail typically face 1.25x\u20131.35x; hospitality typically 1.35x and up.\n\n- [ ] **Computed with the real loan terms.** **Pass:** the rate and amortization come from a written quote or term sheet. **Fail:** a teaser rate, or an interest-only assumption that will not survive closing.\n- [ ] **At or above the lender's floor.** **Pass:** DSCR meets the floor for your loan type (1.25x for ag\u00eancias institucionais multifamily). **Fail:** below the floor \u2014 the lender will shrink the loan and you will have to add equity.\n- [ ] **Tested on trailing-12 NOI.** **Pass:** DSCR is computed on actuals, not pro forma. **Fail:** DSCR only works on projected income.\n\nUse the [DSCR calculator](https://crecalculators.com/en/calculators/dscr/) to run the check.",
      },
      {
        title: "Gate 5 \u2014 Cash Check: Retorno sobre Caixa",
        content: "Retorno sobre caixa = annual pre-tax cash flow \u00f7 initial cash invested. There is no lender rule here \u2014 this is your return test, so your hurdle is personal. Set it before you underwrite.\n\n- [ ] **Cash flow after everything.** **Pass:** cash flow is NOI minus debt service minus reserves, and it is positive. **Fail:** positive only before reserves.\n- [ ] **At or above your hurdle.** **Pass:** cash-on-cash meets the minimum you set \u2014 for example, 5% pre-tax on a stabilized deal. **Fail:** below your hurdle \u2014 the return does not justify tying up the cash.\n- [ ] **Down payment is real money.** **Pass:** initial cash includes the down payment plus closing costs. **Fail:** closing costs are left out, which inflates the return.",
      },
      {
        title: "Gate 6 \u2014 Stress Check: the Break-Even Ratio",
        content: "Break-even analysis verifies downside safety against vacancy and rate shocks:\n\n- **Break-Even Ratio (BER)** = (operating expenses + annual debt service) \u00f7 effective gross income (EGI). Most commercial lenders require BER to remain below 85% (below 75% is considered conservative and strong).\n- **Break-Even Occupancy (BEO)** = (operating expenses + annual debt service) \u00f7 gross potential income (GPI). It measures the physical occupancy percentage required to cover all operating costs and debt payments.\n\n- [ ] **Below 85% BER.** **Pass:** BER against EGI is 85% or lower. **Fail:** above 85% \u2014 a small dip in occupancy wipes out cash flow.\n- [ ] **Vacancy stress.** Re-run the numbers with vacancy 5 points higher than your base case. **Pass:** DSCR stays at or above 1.00x. **Fail:** DSCR drops below 1.00x \u2014 the deal cannot survive a normal vacancy swing.\n- [ ] **Rate stress.** Re-run at a 1% higher interest rate. **Pass:** DSCR stays at or above your lender's floor, or at least above 1.00x. **Fail:** a 1% rate move breaks the deal.\n\nUse the [break-even ratio calculator](https://crecalculators.com/en/calculators/break-even-ratio/) to run the check.",
      },
      {
        title: "Gate 7 \u2014 Final Review in the Deal Analyzer",
        content: "Run the full chain in the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). It chains NOI, cap rate, cash-on-cash, DSCR, and break-even together, so a mistake in one input shows up everywhere.\n\n- [ ] **Five outputs match your hand checks.** Cap rate, cash-on-cash, DSCR, break-even ratio, and NOI \u2014 each within rounding of the numbers you computed gate by gate. **Fail:** any output disagrees \u2014 find the input that differs before you believe either one.\n- [ ] **Every gate recorded pass.** If any gate failed, the answer is renegotiate or walk \u2014 not \"proceed and hope.\"\n- [ ] **Loan terms match the quote.** The rate, amortization, and loan amount in the analyzer are the ones in the lender's written quote.",
      },
      {
        title: "Worked Example: One Property Through All Seven Gates",
        content: "The deal: a 20-unit apartment building, $750 per unit per month, asking price $1,600,000. The buyer sets the hurdles first: cap rate at least 7.00%, DSCR at least 1.25x, cash-on-cash at least 5.00% pre-tax, break-even ratio at most 85%.\n\n**Gate 1 \u2014 income.** Gross potential rent is 20 \u00d7 $750 \u00d7 12 = $180,000. Other income (laundry and fees, verified from the trailing-12 statement) is $6,000, so potential gross income is $186,000. Vacancy and credit loss at 5% \u2014 the trailing-12 actual was 4.6%, so 5% is conservative \u2014 is 0.05 \u00d7 $186,000 = $9,300. Effective gross income is $186,000 \u2212 $9,300 = $176,700. Gate 1: **pass**.\n\n**Gate 2 \u2014 expenses.** Property taxes $18,000 (verified with the assessor); insurance $7,200 (written quote); repairs and maintenance $9,600; management at 8% of EGI = $14,136; owner-paid utilities $6,000; replacement reserves at $250 \u00d7 20 units = $5,000. Total operating expenses: $18,000 + $7,200 + $9,600 + $14,136 + $6,000 + $5,000 = $59,936. NOI is $176,700 \u2212 $59,936 = $116,764. Gate 2: **pass**.\n\n**Gate 3 \u2014 cap rate.** $116,764 \u00f7 $1,600,000 = 7.30%. The hurdle is 7.00%. Gate 3: **pass**.\n\n**Gate 4 \u2014 DSCR.** The loan is 70% loan-to-value, so $1,120,000. Terms from the lender's written quote: 6.25% interest, 25-year amortization, monthly payments. The monthly payment is $7,388.30, so annual debt service is $7,388.30 \u00d7 12 = $88,660. DSCR is $116,764 \u00f7 $88,660 = 1.32x. The hurdle is 1.25x. Gate 4: **pass**.\n\n**Gate 5 \u2014 cash-on-cash.** Initial cash is a $480,000 down payment plus $20,000 of closing costs = $500,000. Annual cash flow is $116,764 \u2212 $88,660 = $28,104. Cash-on-cash is $28,104 \u00f7 $500,000 = 5.62%. The hurdle is 5.00%. Gate 5: **pass**.\n\n**Gate 6 \u2014 break-even.** Annual fixed obligations are OpEx $59,936 + debt service $88,660 = $148,596. Against effective gross income ($176,700), Break-Even Ratio (BER) is $148,596 \u00f7 $176,700 = **84.1%**, passing the lender's 85% ceiling. Against gross potential income ($186,000), Break-Even Occupancy (BEO) is $148,596 \u00f7 $186,000 = **79.9%** (the property covers all obligations as long as physical occupancy stays at or above 79.9%, well below current 95% occupancy). Gate 6: **pass**. Stress tests: at 10% vacancy, EGI falls to $167,400, NOI to $108,208, and DSCR to 1.22x \u2014 below the 1.25x hurdle, but cash flow stays positive at $19,548. At a 7.25% rate, annual debt service rises to $97,145 and DSCR falls to 1.20x. The deal survives a bad year, but the margin against a rate rise is thin \u2014 a rate lock or a price cut is worth negotiating.\n\n**Gate 7 \u2014 Deal Analyzer.** Run the same inputs through the [Deal Analyzer](https://crecalculators.com/en/tools/deal-analyzer/). The five outputs should read: cap rate 7.30%, cash-on-cash 5.62%, DSCR 1.32x, break-even ratio 84.1% (break-even occupancy 79.9%), NOI $116,764. Verdict: **all seven gates pass**. The deal is financeable at the quoted terms, with a noted watch item on rate margin.",
      },
    ],
    faqTitle: "Perguntas Frequentes (FAQs)",
    faqs: [
      {
        question: "What if a deal fails one gate but passes the rest?",
        answer: "Do not average it away. A single failed gate is a stop: renegotiate the price, restructure the loan with more equity or different terms, or walk away. The gates test different risks \u2014 a strong cap rate does not fix a failing DSCR.",
      },
      {
        question: "Should I underwrite on the seller's pro forma or trailing-12 actuals?",
        answer: "Actuals. A pro forma is the seller's claim about the future; trailing-12 is evidence about the past. If the seller's pro forma is rosier than the actuals, underwrite the actuals and make the seller prove the difference.",
      },
      {
        question: "What DSCR should I aim for?",
        answer: "It depends on the lender and the property type. Ag\u00eancias Institucionais multifamily loans typically require 1.25x; most commercial lenders look for 1.20x\u20131.25x on stabilized multifamily; office, retail, and hospitality usually face higher floors. The number that matters is the one in your lender's term sheet \u2014 get it in writing before you underwrite.",
      },
      {
        question: "Does this checklist work for property types other than multifamily?",
        answer: "The gates are the same; the bars move. A single-tenant retail deal needs a tenant-credit check this checklist does not cover in detail, and an office deal faces higher DSCR floors. Use the same seven gates and confirm each threshold with your lender for that property type.",
      },
      {
        question: "Why should Break-Even Ratio use Effective Gross Income (EGI) instead of Gross Potential Income?",
        answer: "Using EGI in Break-Even Ratio `(Operating Expenses + Annual Debt Service) ÷ EGI` already accounts for normalized market vacancy, matching supervisory cash-flow underwriting principles in the [OCC Commercial Real Estate Lending Handbook](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html)."
      },
    ],
    dataSourcesTitle: "Fontes e Normas Institucionais",
    dataSources: ["Freddie Mac Multifamily, [Optigo® Fixed-Rate Loans Term Sheet (Apr 2026)](https://mf.freddiemac.com/docs/product/fixed_rate.pdf) — 1.25x minimum amortizing DCR and 75%–80% LTV sizing.", "OCC Comptroller\'s Handbook, [Commercial Real Estate Lending (Version 2.0)](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html) — rent roll verification, stress testing, and physical/environmental due diligence.", "The Boulder Group, [Q3 2026 Net Lease Research Report (Oct 7, 2026)](https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/) — published STNL net lease cap rate benchmarks."],
    relatedTitle: "Ferramentas de An\u00e1lise Imobili\u00e1ria",
    relatedCalculators: [{"title": "Deal Analyzer", "slug": "deal-analyzer"}, {"title": "NOI Calculator", "slug": "noi"}, {"title": "Cap Rate Calculator", "slug": "cap-rate"}, {"title": "DSCR Calculator", "slug": "dscr"}],
  },
};
