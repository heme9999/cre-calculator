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

  await t.test('9. Multi-locale AdSense readiness: zero EN body fallback or /en/ links on /zh/, and DISABLED_INDEX_LOCALES isolates /es/ and /pt/', () => {
    // 9a. Sitemap must exclude disabled locales (es, pt) and retain en + zh (122 URLs)
    const sitemapXml = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8');
    const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.strictEqual(sitemapLocs.length, 122, `Expected 122 sitemap URLs (en + zh), got ${sitemapLocs.length}`);
    assert.ok(!sitemapLocs.some((u) => u.includes('/es/') || u.includes('/pt/')), 'sitemap.xml must exclude /es/ and /pt/ while DISABLED_INDEX_LOCALES includes them');

    // 9b. Every /es/ and /pt/ page must emit noindex, follow and zero hreflang alternates
    function walkHtml(dir) {
      const files = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files.push(...walkHtml(full));
        else if (entry.name.endsWith('.html')) files.push(full);
      }
      return files;
    }

    for (const disabledLoc of ['es', 'pt']) {
      const htmlFiles = walkHtml(path.join(outDir, disabledLoc));
      assert.ok(htmlFiles.length >= 60, `Expected >= 60 built /${disabledLoc}/ pages`);
      for (const file of htmlFiles) {
        const html = fs.readFileSync(file, 'utf8');
        assert.match(
          html,
          /<meta\s+name="robots"\s+content="noindex,\s*follow"\s*\/?>/i,
          `${path.relative(outDir, file)} must emit noindex, follow`
        );
        assert.ok(
          !/rel="alternate"\s+hreflang="/i.test(html),
          `${path.relative(outDir, file)} (noindex) must not emit hreflang alternates`
        );
      }
    }

    // 9c. Active /en/ and /zh/ core pages must omit es/pt hreflang and keep en-US + zh-Hans + x-default
    for (const samplePath of ['en/index.html', 'zh/index.html', 'en/calculators/dscr/index.html', 'zh/calculators/dscr/index.html']) {
      const html = fs.readFileSync(path.join(outDir, samplePath), 'utf8');
      assert.ok(html.includes('hrefLang="en-US"') || html.includes('hreflang="en-US"'), `${samplePath} must include en-US hreflang`);
      assert.ok(html.includes('hrefLang="zh-Hans"') || html.includes('hreflang="zh-Hans"'), `${samplePath} must include zh-Hans hreflang`);
      assert.ok(html.includes('hrefLang="x-default"') || html.includes('hreflang="x-default"'), `${samplePath} must include x-default hreflang`);
      assert.ok(!/hreflang="es"/i.test(html) && !/hreflang="pt"/i.test(html), `${samplePath} must not emit disabled es/pt hreflang`);
    }

    // 9d. Every /zh/ page must have ZERO /en/ links inside <main> and zero untranslated English paragraphs
    const zhFiles = walkHtml(path.join(outDir, 'zh'));
    const enStopwords = new Set([
      'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'you', 'are', 'is',
      'to', 'of', 'in', 'on', 'or', 'not', 'can', 'will', 'how', 'what', 'when', 'if',
      'does', 'have', 'should', 'would', 'could', 'their', 'they', 'which', 'where',
    ]);
    for (const file of zhFiles) {
      const rel = path.relative(outDir, file);
      const html = fs.readFileSync(file, 'utf8');
      const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
      const mainHtml = mainMatch ? mainMatch[1] : html;
      const enLinks = mainHtml.match(/href="(?:https:\/\/crecalculators\.com)?\/en\/[^"]+"/g) || [];
      assert.strictEqual(
        enLinks.length,
        0,
        `${rel} contains /en/ internal link(s) inside <main>: ${enLinks.join(', ')}`
      );

      // Check for untranslated English sentences (>= 8 words, mostly English with >= 3 English stopwords)
      const cleaned = mainHtml
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ');
      const chunks = cleaned.split(/<[^>]+>/).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
      for (const chunk of chunks) {
        const cjkCount = (chunk.match(/[\u4e00-\u9fff]/g) || []).length;
        const words = chunk.match(/[A-Za-z][A-Za-z'-]*/g) || [];
        if (words.length >= 8 && cjkCount < words.length) {
          const stopHits = words.filter((w) => enStopwords.has(w.toLowerCase())).length;
          // Exclude official English citation titles (e.g., America Mortgages guide title on noindex legacy page)
          if (stopHits >= 3 && !chunk.includes('America Mortgages') && !chunk.includes('Freddie Mac') && !chunk.includes('The Boulder Group')) {
            assert.fail(`${rel} contains untranslated English sentence: "${chunk.slice(0, 120)}"`);
          }
        }
      }
    }

    // 9e. Specific regression check on previously mixed /zh/ pages & UI remnants
    const zhDscrStress = fs.readFileSync(path.join(outDir, 'zh/guides/dscr-calculator-excel-template-and-lender-stress-test/index.html'), 'utf8');
    assert.ok(!zhDscrStress.includes('To see how quickly a conforming deal'), 'zh DSCR stress guide must be fully translated');
    assert.ok(!zhDscrStress.includes('Three T-12 Haircuts'), 'zh DSCR stress guide section 3 must be translated');

    const zhContact = fs.readFileSync(path.join(outDir, 'zh/contact/index.html'), 'utf8');
    assert.ok(!zhContact.includes('>Open in Mail App<'), 'zh ContactForm must localize Open in Mail App');
    assert.ok(!zhContact.includes('>Verified<'), 'zh Contact page must localize Verified badge');

    const zhAuthors = fs.readFileSync(path.join(outDir, 'zh/authors/index.html'), 'utf8');
    const enAuthors = fs.readFileSync(path.join(outDir, 'en/authors/index.html'), 'utf8');
    const enEditorial = fs.readFileSync(path.join(outDir, 'en/editorial/index.html'), 'utf8');
    const zhEditorial = fs.readFileSync(path.join(outDir, 'zh/editorial/index.html'), 'utf8');
    for (const [label, html] of [
      ['en/authors', enAuthors],
      ['zh/authors', zhAuthors],
      ['en/editorial', enEditorial],
      ['zh/editorial', zhEditorial],
    ]) {
      assert.ok(
        !/Spanish|Portuguese|西班牙语|葡萄牙语/i.test(html),
        `${label} must converge to bilingual EN/ZH and not claim Spanish/Portuguese support`
      );
    }
    assert.ok(enAuthors.includes('English (en) and Simplified Chinese (zh)'), 'en/authors/ must state bilingual EN & ZH review');
    assert.ok(zhAuthors.includes('英文（en）与简体中文（zh）'), 'zh/authors/ must state bilingual EN & ZH review');
    assert.ok(enEditorial.includes('English (en) and Simplified Chinese (zh)'), 'en/editorial/ must state bilingual EN & ZH review');
    assert.ok(zhEditorial.includes('英文（en）与简体中文（zh）'), 'zh/editorial/ must state bilingual EN & ZH review');
  });

  await t.test('10. AdSense Privacy Policy, GDPR/CCPA disclosures, consistent client-side microcopy, robots.txt & ads.txt', () => {
    const sitemapXml = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8');

    // 10a. /en/privacy/ and /zh/privacy/ are indexable, in sitemap, linked in footer, with clickable opt-out URLs
    for (const loc of ['en', 'zh']) {
      assert.ok(sitemapXml.includes(`<loc>https://crecalculators.com/${loc}/privacy/</loc>`), `sitemap.xml must include /${loc}/privacy/`);

      const privHtml = fs.readFileSync(path.join(outDir, loc, 'privacy/index.html'), 'utf8');
      assert.ok(!/name="robots"[^>]*noindex/i.test(privHtml), `/${loc}/privacy/ must NOT be noindex`);
      assert.ok(privHtml.includes('Google AdSense'), `/${loc}/privacy/ must disclose Google AdSense`);
      assert.ok(privHtml.includes('href="https://adssettings.google.com"'), `/${loc}/privacy/ must have clickable Google Ads Settings opt-out link`);
      assert.ok(privHtml.includes('href="https://www.aboutads.info/choices/"'), `/${loc}/privacy/ must have clickable aboutads.info/choices/ opt-out link`);
      assert.ok(privHtml.includes('GDPR') && privHtml.includes('CCPA'), `/${loc}/privacy/ must disclose GDPR and CCPA rights`);
      assert.ok(privHtml.includes('data-cookie-settings-trigger="true"'), `/${loc}/privacy/ footer must render interactive Cookie Settings trigger button`);
      assert.ok(!privHtml.includes('javascript:googlefc'), `/${loc}/privacy/ footer must not use dead javascript:googlefc pseudo-link`);

      // Footer entry check from homepage
      const homeHtml = fs.readFileSync(path.join(outDir, loc, 'index.html'), 'utf8');
      const footer = (homeHtml.match(/<footer\b[\s\S]*?<\/footer>/i) || [''])[0];
      assert.ok(footer.includes(`href="/${loc}/privacy/"`), `/${loc}/ footer must link to /${loc}/privacy/`);
    }

    // 10b. Zero contradictory "No Data Collected" / "zero data tracking" microcopy across all built EN/ZH HTML
    const forbiddenMicrocopy = [
      'No Data Collected or Transmitted',
      'No Data Collected',
      'zero data tracking',
      '不收集或传输任何数据',
      '不收集任何数据',
      '无网络数据跟踪',
    ];
    function walkHtml(dir) {
      const files = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files.push(...walkHtml(full));
        else if (entry.name.endsWith('.html')) files.push(full);
      }
      return files;
    }
    for (const loc of ['en', 'zh']) {
      for (const file of walkHtml(path.join(outDir, loc))) {
        const html = fs.readFileSync(file, 'utf8');
        for (const phrase of forbiddenMicrocopy) {
          assert.ok(
            !html.includes(phrase),
            `${path.relative(outDir, file)} must not contain contradictory microcopy "${phrase}"`
          );
        }
      }
    }

    // 10c. robots.txt allows Googlebot / Mediapartners-Google / Google-Display-Ads-Bot and declares sitemap
    const robotsTxt = fs.readFileSync(path.join(outDir, 'robots.txt'), 'utf8');
    assert.match(robotsTxt, /User-Agent:\s*\*/i, 'robots.txt must target *');
    assert.match(robotsTxt, /Allow:\s*\//i, 'robots.txt must allow /');
    assert.ok(!/Disallow:\s*\//i.test(robotsTxt), 'robots.txt must not disallow / or Google ads bots');
    assert.ok(robotsTxt.includes('Sitemap: https://crecalculators.com/sitemap.xml'), 'robots.txt must declare sitemap URL');

    // 10d. ads.txt exists in out/ with real Publisher ID matching meta google-adsense-account
    const adsTxt = fs.readFileSync(path.join(outDir, 'ads.txt'), 'utf8').trim();
    assert.strictEqual(
      adsTxt,
      'google.com, pub-5365178989588106, DIRECT, f08c47fec0942fa0',
      'out/ads.txt must declare verified Google AdSense publisher entry'
    );
  });

  await t.test('11. Four sector Cap Rate calculators render dedicated models and remove generic formula disclaimer', () => {
    const sectorChecks = [
      {
        slug: 'multifamily-cap-rate',
        requiredTokens: ['id="mf-units"', 'id="mf-rent"', 'id="mf-vacancy"', 'id="mf-opex-ratio"', 'data-testid="mf-egi"', 'data-testid="mf-price-per-unit"', '$109,375', 'data-testid="mf-grm"', '9.09x', '6.25%'],
      },
      {
        slug: 'industrial-cap-rate',
        requiredTokens: ['id="ind-sf"', 'id="ind-rent-sf"', 'id="ind-vacancy"', 'id="ind-reserve-sf"', 'data-testid="ind-noi"', 'data-testid="ind-price-per-sf"', '$133.33', 'data-testid="ind-reserve-bps"', '-15.0 bps', '5.90%'],
      },
      {
        slug: 'nnn-lease-cap-rate',
        requiredTokens: ['id="nnn-rent"', 'id="nnn-term"', 'id="nnn-escalation"', 'id="nnn-treasury"', 'data-testid="nnn-spread-bps"', '+225 bps', 'data-testid="nnn-yr5-cap"', '7.04%', 'data-testid="nnn-avg-cap"', '7.49%', '6.50%'],
      },
      {
        slug: 'self-storage-cap-rate',
        requiredTokens: ['id="ss-nrsf"', 'id="ss-occ"', 'id="ss-rate"', 'id="ss-ancillary"', 'id="ss-opex"', 'data-testid="ss-egr"', 'data-testid="ss-noi"', 'data-testid="ss-value-per-nrsf"', '$76.36', '6.50%'],
      },
    ];

    const forbiddenOldNotice = [
      'does not apply separate built-in asset expense models',
      '不内置特定资产类别的自动费用扣除模型',
      'no aplica deducciones automáticas de gastos por tipo de activo',
      'não aplica deduções automáticas de despesas por classe de ativo',
    ];

    for (const loc of ['en', 'zh', 'es', 'pt']) {
      for (const { slug, requiredTokens } of sectorChecks) {
        const html = fs.readFileSync(path.join(outDir, loc, 'calculators', slug, 'index.html'), 'utf8');
        for (const phrase of forbiddenOldNotice) {
          assert.ok(
            !html.includes(phrase),
            `/${loc}/calculators/${slug}/ must not contain old generic disclaimer "${phrase}"`
          );
        }
        for (const token of requiredTokens) {
          assert.ok(
            html.includes(token),
            `/${loc}/calculators/${slug}/ must render sector-specific token "${token}"`
          );
        }
      }
    }
  });

  await t.test('12. Pre-AdSense P0/P1 polish: 1031 ZH options, ZH sector pages, Cookie modal, Contact honesty & Deal Analyzer grammar', () => {
    // 12a. /zh/calculators/1031-exchange/ must localize all <option> labels & effective tax rate line
    const zh1031 = fs.readFileSync(path.join(outDir, 'zh/calculators/1031-exchange/index.html'), 'utf8');
    for (const forbidden of [
      'Single ($200k NIIT)',
      'Married Filing',
      'Head of Household ($200k NIIT)',
      'High Income Bracket',
      'Low Income Exemption',
      '% of realized gain',
      '45-Day Identification Window',
      '180-Day Exchange Deadline',
    ]) {
      assert.ok(!zh1031.includes(forbidden), `/zh/calculators/1031-exchange/ must not contain English remnant "${forbidden}"`);
    }
    assert.ok(zh1031.includes('单身（$200k NIIT 起征点）'), '1031 ZH must localize Single option');
    assert.ok(zh1031.includes('夫妻联合申报（$250k NIIT 起征点）'), '1031 ZH must localize Married Filing Jointly option');
    assert.ok(zh1031.includes('占已变现利得的'), '1031 ZH must localize effective tax rate caption');

    // 12b. 4 ZH sector Cap Rate pages must not contain "通用公式"
    for (const slug of ['multifamily-cap-rate', 'industrial-cap-rate', 'nnn-lease-cap-rate', 'self-storage-cap-rate']) {
      const zhHtml = fs.readFileSync(path.join(outDir, 'zh/calculators', slug, 'index.html'), 'utf8');
      assert.ok(!zhHtml.includes('通用公式'), `/zh/calculators/${slug}/ must not mention 通用公式`);
    }

    // 12c. Deal Analyzer EN grammar fix
    const enDealAnalyzer = fs.readFileSync(path.join(outDir, 'en/tools/deal-analyzer/index.html'), 'utf8');
    assert.ok(
      !enDealAnalyzer.includes('>underwrite a commercial real estate deal<'),
      '/en/tools/deal-analyzer/ must fix "comprehensive underwrite a commercial real estate deal" grammar'
    );
    assert.ok(
      enDealAnalyzer.includes('commercial real estate deal underwriting'),
      '/en/tools/deal-analyzer/ must render grammatical anchor text'
    );

    // 12d. PrivacyConsentButton supports both interactive modal and Google CMP hook
    const consentSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/common/PrivacyConsentButton.tsx'), 'utf8');
    assert.ok(consentSrc.includes('role="dialog"'), 'PrivacyConsentButton must provide interactive cookie preferences modal');
    assert.ok(consentSrc.includes('showRevocationMessage'), 'PrivacyConsentButton must still support Google CMP revocation when available');
    assert.ok(consentSrc.includes("window.gtag('consent', 'update'"), 'PrivacyConsentButton must update gtag consent state');
  });
});
