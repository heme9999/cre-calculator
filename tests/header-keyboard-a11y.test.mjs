import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Header 5-item top navigation, lean SSR DOM, and active-locale switcher in static HTML (EN & ZH)', () => {
  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/layout/Header.tsx'),
    'utf-8'
  );

  // Header source must filter visible languages through INDEXABLE_LOCALES and mount dropdowns on demand
  assert.ok(headerSrc.includes('INDEXABLE_LOCALES'), 'Header must derive visible locales from INDEXABLE_LOCALES');
  assert.ok(headerSrc.includes('{calcMenuOpen && ('), 'Calculators dropdown must render on demand to avoid SSR header link bloat');
  assert.ok(headerSrc.includes('{aboutMenuOpen && ('), 'About dropdown must render on demand to avoid SSR header link bloat');
  assert.ok(headerSrc.includes('{langMenuOpen && ('), 'Language dropdown must render on demand');

  for (const locale of ['en', 'zh']) {
    const htmlPath = path.resolve(process.cwd(), `out/${locale}/index.html`);
    assert.ok(fs.existsSync(htmlPath), `out/${locale}/index.html must exist`);
    const html = fs.readFileSync(htmlPath, 'utf-8');

    const headerMatch = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i);
    assert.ok(headerMatch, `<header> must exist (${locale})`);
    const headerHtml = headerMatch[1];

    // 1. Native disclosure buttons retain aria-expanded="false" and aria-controls
    assert.match(headerHtml, /aria-controls=["']calculators-navigation["']/, `Button must control calculators-navigation (${locale})`);
    assert.match(headerHtml, /aria-controls=["']about-navigation["']/, `Button must control about-navigation (${locale})`);
    assert.match(headerHtml, /aria-controls=["']languages-navigation["']/, `Button must control languages-navigation (${locale})`);
    assert.match(headerHtml, /aria-expanded=["']false["']/, `Buttons must default to aria-expanded="false" (${locale})`);

    // 2. Must NOT use menu/menuitem roles or aria-haspopup="menu"
    assert.doesNotMatch(headerHtml, /aria-haspopup=["']menu["']/, `Button must NOT have aria-haspopup="menu" (${locale})`);
    assert.doesNotMatch(headerHtml, /role=["']menu["']/, `Dropdown must NOT have role="menu" (${locale})`);
    assert.doesNotMatch(headerHtml, /role=["']menuitem["']/, `Dropdown links must NOT have role="menuitem" (${locale})`);

    // 3. Initial SSR <header> must stay lean (<= 5 <a> links, no hidden 27-link soup)
    const headerLinks = headerHtml.match(/<a\s[^>]*>/gi) || [];
    assert.ok(
      headerLinks.length >= 4 && headerLinks.length <= 5,
      `Expected 4-5 <a> links in initial SSR <header> (${locale}), got ${headerLinks.length}`
    );

    // 4. Disabled locales (es/pt) must NOT appear in /en/ or /zh/ homepage HTML
    assert.ok(!html.includes('Español'), `/${locale}/ HTML must not expose Español while es is noindex`);
    assert.ok(!html.includes('Português'), `/${locale}/ HTML must not expose Português while pt is noindex`);

    // 5. All core calculators and /sitemap.xml remain crawlable in SSR <footer>
    const footerMatch = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);
    assert.ok(footerMatch, `<footer> must exist (${locale})`);
    const footerHtml = footerMatch[1];
    assert.ok(footerHtml.includes('href="/sitemap.xml"'), `Footer must link to /sitemap.xml (${locale})`);
    assert.ok(!footerHtml.includes(`href="/${locale}/sitemap/"`), `Footer must never link to 404 /${locale}/sitemap/`);

    for (const calc of [
      `/${locale}/calculators/cap-rate/`,
      `/${locale}/calculators/noi/`,
      `/${locale}/calculators/cash-on-cash/`,
      `/${locale}/calculators/loan-payment/`,
      `/${locale}/calculators/apartment-building-mortgage/`,
      `/${locale}/calculators/free-rental-property-calculator/`,
      `/${locale}/calculators/dscr/`,
      `/${locale}/calculators/debt-yield/`,
      `/${locale}/calculators/irr/`,
      `/${locale}/calculators/yield-on-cost/`,
      `/${locale}/calculators/1031-exchange/`,
      `/${locale}/calculators/lease-vs-buy/`,
      `/${locale}/calculators/break-even-ratio/`,
    ]) {
      assert.ok(footerHtml.includes(`href="${calc}"`), `Footer must include ${calc}`);
    }
  }
});
