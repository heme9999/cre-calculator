import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const outDir = path.join(rootDir, 'out');
const LOCALES = ['en', 'zh', 'es', 'pt'];

function extractVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

test('Homepage A+ On-Page SEO & Interactive Preview Regression Tests', async (t) => {
  await t.test('1. Workflow SVG graphic exists in public/ and out/', () => {
    const publicSvg = path.join(rootDir, 'public/images/cre-underwriting-workflow.svg');
    const outSvg = path.join(outDir, 'images/cre-underwriting-workflow.svg');
    assert.ok(fs.existsSync(publicSvg), 'public/images/cre-underwriting-workflow.svg must exist');
    assert.ok(fs.existsSync(outSvg), 'out/images/cre-underwriting-workflow.svg must be copied to build output');
    const svgText = fs.readFileSync(outSvg, 'utf8');
    assert.ok(svgText.includes('<svg') && svgText.includes('NOI') && svgText.includes('DSCR'), 'SVG must contain valid workflow markup');
  });

  await t.test('2. All 4 locale homepages have zero heading-level skips', () => {
    for (const locale of LOCALES) {
      const html = fs.readFileSync(path.join(outDir, locale, 'index.html'), 'utf8');
      const noScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');
      const headings = [...noScripts.matchAll(/<(h[1-6])\b[^>]*>/gi)].map((m) => Number(m[1][1]));
      assert.ok(headings.length >= 10, `/${locale}/ must have semantic headings`);
      assert.strictEqual(headings[0], 1, `/${locale}/ first heading must be h1`);
      for (let i = 1; i < headings.length; i++) {
        assert.ok(
          headings[i] - headings[i - 1] <= 1,
          `/${locale}/ heading skip detected: h${headings[i - 1]} -> h${headings[i]} at index ${i}`
        );
      }
    }
  });

  await t.test('3. All 4 locale homepages render interactive quick-deal inputs and baseline metrics', () => {
    for (const locale of LOCALES) {
      const html = fs.readFileSync(path.join(outDir, locale, 'index.html'), 'utf8');
      assert.ok(html.includes('name="purchasePrice"'), `/${locale}/ must include purchasePrice input`);
      assert.ok(html.includes('name="grossPotentialIncome"'), `/${locale}/ must include grossPotentialIncome input`);
      assert.ok(html.includes('name="operatingExpenses"'), `/${locale}/ must include operatingExpenses input`);
      assert.ok(html.includes('name="interestRate"'), `/${locale}/ must include interestRate input`);
      assert.ok(html.includes('data-testid="base-noi">$227,200<'), `/${locale}/ baseline NOI must remain $227,200`);
      assert.ok(html.includes('data-testid="base-cap-rate">8.11%<'), `/${locale}/ baseline Cap Rate must remain 8.11%`);
      assert.match(html, /data-testid="base-dscr">1\.34(?:<!--\s*-->)?x</, `/${locale}/ baseline DSCR must remain 1.34x`);
    }
  });

  await t.test('4. All 4 locale homepages render workflow <img> with alt/dimensions and 3 primary-source external links', () => {
    const requiredRefs = [
      'https://www.federalreserve.gov/releases/h15/',
      'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
      'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
    ];
    for (const locale of LOCALES) {
      const html = fs.readFileSync(path.join(outDir, locale, 'index.html'), 'utf8');
      const imgMatch = html.match(/<img[^>]+src="\/images\/cre-underwriting-workflow\.svg"[^>]*>/i);
      assert.ok(imgMatch, `/${locale}/ must render workflow <img>`);
      assert.ok(/alt="[^"]{20,}"/i.test(imgMatch[0]), `/${locale}/ workflow <img> must have descriptive alt text`);
      assert.ok(/width="960"/i.test(imgMatch[0]) && /height="220"/i.test(imgMatch[0]), `/${locale}/ workflow <img> must declare width & height`);

      for (const href of requiredRefs) {
        assert.ok(html.includes(`href="${href}"`), `/${locale}/ must link to authoritative source ${href}`);
      }
      assert.ok(html.includes('rel="noopener noreferrer"'), `/${locale}/ external links must use rel="noopener noreferrer"`);
    }
  });

  await t.test('5. EN homepage deduplicates boilerplate phrases and freezes TDH exactly', () => {
    const html = fs.readFileSync(path.join(outDir, 'en', 'index.html'), 'utf8');
    const visibleText = extractVisibleText(html).toLowerCase();

    const coversCount = (visibleText.match(/covers annual loan/g) || []).length;
    const browserCount = (visibleText.match(/in your browser/g) || []).length;

    assert.ok(coversCount <= 1, `Expected "covers annual loan" <= 1 on /en/, found ${coversCount}`);
    assert.ok(browserCount <= 1, `Expected "in your browser" <= 1 on /en/, found ${browserCount}`);

    // TDH freeze verification
    assert.ok(
      html.includes('<title>Commercial Real Estate Calculators | CRE Tools</title>'),
      '/en/ metaTitle must remain frozen'
    );
    assert.ok(
      html.includes('content="Free commercial real estate calculators for cap rate, NOI, cash-on-cash return, loan payments, DSCR and complete deal underwriting."'),
      '/en/ metaDescription must remain frozen'
    );
    assert.ok(
      html.includes('>Commercial Real Estate Calculators &amp; Deal Analyzer</h1>'),
      '/en/ H1 must remain frozen'
    );
    assert.ok(
      html.includes('Essential Commercial Real Estate Calculators</h2>'),
      '/en/ first H2 must spell out Essential Commercial Real Estate Calculators'
    );
    const consumedCount = (visibleText.match(/consumed by operating expenses/g) || []).length;
    assert.ok(consumedCount <= 1, `Expected "consumed by operating expenses" <= 1 on /en/, found ${consumedCount}`);
  });

  await t.test('6. Core calculator pages target high-volume keywords and CTR hooks', () => {
    const loanHtml = fs.readFileSync(path.join(outDir, 'en/calculators/loan-payment/index.html'), 'utf8');
    assert.ok(loanHtml.includes('<title>Commercial Loan Calculator — Mortgage &amp; Balloon Payment</title>'), 'loan-payment Title targets commercial loan calculator');
    assert.ok(loanHtml.includes('>Commercial Loan Calculator (Mortgage, Payment &amp; Balloon)</h1>'), 'loan-payment H1 targets commercial loan calculator');
    assert.ok(loanHtml.includes('Free commercial loan calculator and commercial mortgage calculator:'), 'loan-payment Description targets both commercial loan calculator and commercial mortgage calculator');
    const loanText = extractVisibleText(loanHtml).toLowerCase();
    assert.ok((loanText.match(/commercial loan calculator/g) || []).length >= 4, 'loan-payment body must naturally include commercial loan calculator >= 4 times');
    assert.ok((loanText.match(/commercial mortgage calculator/g) || []).length >= 2, 'loan-payment body must naturally cover commercial mortgage calculator >= 2 times');

    const dscrHtml = fs.readFileSync(path.join(outDir, 'en/calculators/dscr/index.html'), 'utf8');
    assert.ok(dscrHtml.includes('<title>Free DSCR Calculator — Coverage Ratio &amp; Max Loan Sizing</title>'), 'dscr Title includes Free + Max Loan Sizing CTR hook');
    assert.ok(dscrHtml.includes('Free commercial DSCR calculator.'), 'dscr Description includes dscr calculator');

    const capHtml = fs.readFileSync(path.join(outDir, 'en/calculators/cap-rate/index.html'), 'utf8');
    assert.ok(capHtml.includes('<title>Cap Rate Calculator — Free CRE Yield &amp; Max Price Tool</title>'), 'cap-rate Title includes CTR hook');
    assert.ok(capHtml.includes('Free commercial cap rate calculator.'), 'cap-rate Description includes cap rate calculator');
    assert.ok(!capHtml.includes('Worked Example 2: Single-Tenant'), 'cap-rate must not repeat Worked Example 2');
    assert.ok(capHtml.includes('Worked Example 3: Single-Tenant'), 'cap-rate NNN example must be Worked Example 3');

    const cocHtml = fs.readFileSync(path.join(outDir, 'en/calculators/cash-on-cash/index.html'), 'utf8');
    assert.ok(cocHtml.includes('How to Use This Cash on Cash Return Calculator</h2>'), 'cash-on-cash H2 includes Cash on Cash Return Calculator');
  });

  await t.test('7. Sitewide calculator inventory is unified at 17 calculators (13 core + 4 property-type) + Deal Analyzer (18 tools)', () => {
    const ALL_17_CALCULATOR_SLUGS = [
      'cap-rate',
      'noi',
      'cash-on-cash',
      'loan-payment',
      'apartment-building-mortgage',
      'free-rental-property-calculator',
      'dscr',
      'debt-yield',
      'irr',
      'yield-on-cost',
      '1031-exchange',
      'lease-vs-buy',
      'break-even-ratio',
      'multifamily-cap-rate',
      'industrial-cap-rate',
      'self-storage-cap-rate',
      'nnn-lease-cap-rate',
    ];

    for (const locale of LOCALES) {
      const aboutHtml = fs.readFileSync(path.join(outDir, locale, 'about/index.html'), 'utf8');
      assert.ok(!aboutHtml.includes('16 specialized') && !aboutHtml.includes('16 个专项') && !aboutHtml.includes('16 calculadoras'), `/${locale}/about/ must not contain outdated count 16`);
      assert.ok(aboutHtml.includes('17') && aboutHtml.includes('18'), `/${locale}/about/ must state 17 calculators / 18 interactive tools`);

      const calcHubHtml = fs.readFileSync(path.join(outDir, locale, 'calculators/index.html'), 'utf8');
      for (const slug of ALL_17_CALCULATOR_SLUGS) {
        assert.ok(calcHubHtml.includes(`href="/${locale}/calculators/${slug}/"`), `/${locale}/calculators/ must list /${locale}/calculators/${slug}/`);
      }
      assert.ok(calcHubHtml.includes(`href="/${locale}/tools/deal-analyzer/"`), `/${locale}/calculators/ must link Deal Analyzer`);
      const ldMatch = calcHubHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(ldMatch, `/${locale}/calculators/ must emit JSON-LD`);
      const ld = JSON.parse(ldMatch[1]);
      assert.strictEqual(ld?.mainEntity?.itemListElement?.length, 17, `/${locale}/calculators/ ItemList must contain 17 calculators`);

      const homeHtml = fs.readFileSync(path.join(outDir, locale, 'index.html'), 'utf8');
      const footerMatch = homeHtml.match(/<footer\b[\s\S]*?<\/footer>/i);
      assert.ok(footerMatch, `/${locale}/ must render <footer>`);
      for (const slug of ALL_17_CALCULATOR_SLUGS) {
        assert.ok(footerMatch[0].includes(`href="/${locale}/calculators/${slug}/"`), `/${locale}/ footer must link /${locale}/calculators/${slug}/`);
      }
      assert.ok(footerMatch[0].includes(`href="/${locale}/tools/deal-analyzer/"`), `/${locale}/ footer must link Deal Analyzer`);
    }
  });

  await t.test('8. IRR bidirectional internal-link loop, >= 6 EN guide anchors, city-guide Cap Rate CTA, and clean 404 header', () => {
    // 8a. Glossary/irr <-> Calculators/irr bidirectional loop across all 4 locales
    for (const locale of LOCALES) {
      const glossaryIrrHtml = fs.readFileSync(path.join(outDir, locale, 'glossary/irr/index.html'), 'utf8');
      assert.ok(
        glossaryIrrHtml.includes(`href="/${locale}/calculators/irr/"`),
        `/${locale}/glossary/irr/ must link to /${locale}/calculators/irr/`
      );
      assert.ok(
        !glossaryIrrHtml.includes('rather than multi-year discounted cash flow engines') &&
        !glossaryIrrHtml.includes('暂不包含多年期折现现金流模型') &&
        !glossaryIrrHtml.includes('no en modelos de flujos descontados multianuales') &&
        !glossaryIrrHtml.includes('não possui motor de fluxo de caixa descontado plurianual'),
        `/${locale}/glossary/irr/ must not claim the site lacks multi-year IRR modeling`
      );

      const calcIrrHtml = fs.readFileSync(path.join(outDir, locale, 'calculators/irr/index.html'), 'utf8');
      assert.ok(
        calcIrrHtml.includes(`href="/${locale}/glossary/irr/"`),
        `/${locale}/calculators/irr/ must link back to /${locale}/glossary/irr/`
      );
    }

    const enGlossaryIrrHtml = fs.readFileSync(path.join(outDir, 'en/glossary/irr/index.html'), 'utf8');
    assert.ok(
      />IRR Calculator</.test(enGlossaryIrrHtml) || enGlossaryIrrHtml.includes('<span>IRR Calculator</span>'),
      '/en/glossary/irr/ must use exact anchor "IRR Calculator"'
    );

    // 8b. At least 6 EN guides link to /en/calculators/irr/ with exact anchor "IRR Calculator"
    const enGuidesDir = path.join(outDir, 'en/guides');
    const enGuideSlugs = fs
      .readdirSync(enGuidesDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);
    const guidesLinkingIrr = [];
    for (const slug of enGuideSlugs) {
      const p = path.join(enGuidesDir, slug, 'index.html');
      if (!fs.existsSync(p)) continue;
      const html = fs.readFileSync(p, 'utf8');
      const mainHtml = (html.match(/<main\b[\s\S]*?<\/main>/i) || [html])[0];
      if (/<a[^>]+href="(?:https:\/\/crecalculators\.com)?\/en\/calculators\/irr\/"[^>]*>(?:<span[^>]*>)?IRR Calculator(?:<\/span>)?/i.test(mainHtml)) {
        guidesLinkingIrr.push(slug);
      }
    }
    assert.ok(
      guidesLinkingIrr.length >= 6,
      `Expected >= 6 EN guides linking to /en/calculators/irr/ with exact anchor "IRR Calculator", found ${guidesLinkingIrr.length}: ${guidesLinkingIrr.join(', ')}`
    );

    // 8c. City cap rate benchmarks guide has above-the-fold Cap Rate Calculator CTA and keeps TDH intact
    const cityGuideHtml = fs.readFileSync(path.join(outDir, 'en/guides/cap-rate-benchmarks-by-city/index.html'), 'utf8');
    const mainStart = cityGuideHtml.indexOf('<main');
    const firstTableIdx = cityGuideHtml.indexOf('<table', mainStart);
    const capRateCtaIdx = cityGuideHtml.indexOf('href="/en/calculators/cap-rate/"', mainStart);
    assert.ok(
      capRateCtaIdx > mainStart && capRateCtaIdx < firstTableIdx,
      '/en/guides/cap-rate-benchmarks-by-city/ must link /en/calculators/cap-rate/ above the first table'
    );
    assert.ok(
      cityGuideHtml.slice(mainStart, firstTableIdx).includes('Cap Rate Calculator'),
      '/en/guides/cap-rate-benchmarks-by-city/ top CTA must use exact anchor "Cap Rate Calculator"'
    );

    // 8d. 404.html header language switcher must not emit broken /{locale}/_not-found/ links
    const notFoundHtml = fs.readFileSync(path.join(outDir, '404.html'), 'utf8');
    assert.ok(!notFoundHtml.includes('/_not-found/'), '404.html must not contain broken /_not-found/ links');
  });
});
