import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Header 5-item top navigation, grouped calculators & about disclosure accessibility in static HTML (EN & ZH)', () => {
  for (const locale of ['en', 'zh']) {
    const htmlPath = path.resolve(process.cwd(), `out/${locale}/index.html`);
    assert.ok(fs.existsSync(htmlPath), `out/${locale}/index.html must exist`);
    const html = fs.readFileSync(htmlPath, 'utf-8');

    // 1. Native trigger buttons retain aria-expanded="false" and aria-controls
    assert.match(html, /aria-controls=["']calculators-navigation["']/, `Button must control calculators-navigation (${locale})`);
    assert.match(html, /aria-controls=["']about-navigation["']/, `Button must control about-navigation (${locale})`);
    assert.match(html, /aria-expanded=["']false["']/, `Buttons must default to aria-expanded="false" (${locale})`);

    // 2. Must NOT use menu/menuitem roles or aria-haspopup="menu"
    assert.doesNotMatch(html, /aria-haspopup=["']menu["']/, `Button must NOT have aria-haspopup="menu" (${locale})`);
    assert.doesNotMatch(html, /role=["']menu["']/, `Dropdown must NOT have role="menu" (${locale})`);
    assert.doesNotMatch(html, /role=["']menuitem["']/, `Dropdown links must NOT have role="menuitem" (${locale})`);

    // 3. Closed calculator links in initial static HTML must not be in focus order (tabindex="-1")
    const navMatch = html.match(/id=["']calculators-navigation["'][^>]*>([\s\S]*?)<\/div>/);
    assert.ok(navMatch, `#calculators-navigation container must exist (${locale})`);
    const navInner = navMatch[1];
    const linkMatches = navInner.match(/<a\s[^>]*>/g) || [];
    assert.equal(linkMatches.length, 14, `Expected 14 links (13 core calculators + /calculators/ hub) inside #calculators-navigation (${locale})`);
    for (const linkTag of linkMatches) {
      assert.match(linkTag, /tabindex=["']-1["']/, `Closed disclosure link must have tabindex="-1" (${locale}): ${linkTag}`);
    }

    // 4. Verify grouped headings & all 13 calculators + /calculators/ hub are present in the dropdown
    const expectedGroups =
      locale === 'zh'
        ? ['核心回报', '债务与承销', '策略与税务']
        : ['Core Returns', 'Debt &amp; Underwriting', 'Strategy &amp; Tax'];
    for (const grp of expectedGroups) {
      assert.ok(navInner.includes(grp), `Calculators dropdown must include group heading "${grp}" (${locale})`);
    }

    const expectedCalculators = [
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
      `/${locale}/calculators/`,
    ];
    for (const calc of expectedCalculators) {
      assert.ok(navInner.includes(`href="${calc}"`), `Dropdown must include ${calc}`);
    }

    // 5. Verify #about-navigation contains About, Methodology, Authors, Editorial, Contact with tabindex="-1"
    const aboutMatch = html.match(/id=["']about-navigation["'][^>]*>([\s\S]*?)<\/div>/);
    assert.ok(aboutMatch, `#about-navigation container must exist (${locale})`);
    const aboutInner = aboutMatch[1];
    const aboutLinks = aboutInner.match(/<a\s[^>]*>/g) || [];
    assert.equal(aboutLinks.length, 5, `Expected 5 links inside #about-navigation (${locale})`);
    for (const linkTag of aboutLinks) {
      assert.match(linkTag, /tabindex=["']-1["']/, `Closed about link must have tabindex="-1" (${locale}): ${linkTag}`);
    }
    for (const slug of ['about', 'methodology', 'authors', 'editorial', 'contact']) {
      assert.ok(aboutInner.includes(`href="/${locale}/${slug}/"`), `#about-navigation must include /${locale}/${slug}/`);
    }
  }
});
