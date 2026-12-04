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
  });
});
