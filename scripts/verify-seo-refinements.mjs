import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';
import {
  setupAnalyticsBlocker
} from './lib/puppeteer-analytics-blocker.mjs';
import {
  verifyPostBuildDealAnalyzerArtifacts,
  verifyDealAnalyzerClickNavigation
} from './lib/deal-analyzer-link-validator.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.join(__dirname, '..', 'out');
const ogDir = path.join(__dirname, '..', 'public', 'og');
const publicDir = path.join(__dirname, '..', 'public');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
};

function readStaticRedirects() {
  return fs.readFileSync(path.join(publicDir, '_redirects'), 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [source, destination, status = '302'] = line.split(/\s+/);
      return { source, destination, status: Number(status) };
    });
}

const staticRedirects = readStaticRedirects();

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  const redirect = staticRedirects.find((rule) => rule.source === reqPath);
  if (redirect) {
    res.writeHead(redirect.status, { Location: redirect.destination });
    res.end();
    return;
  }
  if (reqPath.endsWith('/')) {
    reqPath += 'index.html';
  }
  let filePath = path.join(outDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
    filePath = path.join(filePath, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

// Discover all static HTML pages in out/
function getAllHtmlRoutes(dir, base = '') {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.join(base, entry.name);

    if (entry.isDirectory()) {
      results = results.concat(getAllHtmlRoutes(fullPath, relPath));
    } else if (entry.name === 'index.html') {
      const route = '/' + base.replace(/\\/g, '/');
      const normalized = route === '/' ? '/' : (route.endsWith('/') ? route : route + '/');
      results.push(normalized);
    }
  }
  return results;
}

const MULTILINGUAL_CORE_PATHS = new Set([
  '/',
  '/calculators/cap-rate/',
  '/calculators/noi/',
  '/calculators/cash-on-cash/',
  '/calculators/loan-payment/',
  '/calculators/apartment-building-mortgage/',
  '/calculators/free-rental-property-calculator/',
  '/calculators/dscr/',
  '/calculators/debt-yield/',
  '/calculators/irr/',
  '/calculators/yield-on-cost/',
  '/calculators/1031-exchange/',
  '/calculators/lease-vs-buy/',
  '/calculators/break-even-ratio/',
  '/tools/deal-analyzer/',
  '/guides/',
  '/guides/cap-rate-benchmarks-by-city/',
  '/guides/how-to-estimate-noi/',
  '/guides/1031-exchange-process/',
  '/guides/how-to-underwrite-a-deal/',
  '/guides/dscr-complete-guide/',
  '/guides/loan-amortization-and-balloon-loans/',
  '/guides/cash-on-cash-vs-irr/',
  '/guides/buy-vs-lease-decision-framework/',
  '/guides/commercial-real-estate-underwriting-checklist/',
  '/guides/rent-roll-template/',
  '/guides/t12-operating-statement-noi-normalization/',
  '/guides/cap-rate-vs-cash-on-cash-return/',
  '/guides/how-to-underwrite-a-multifamily-deal/',
  '/guides/dscr-calculator-excel-template-and-lender-stress-test/',
  '/guides/multifamily-deal-teardown-2-8m-base-vs-stress/',
  '/calculators/multifamily-cap-rate/',
  '/calculators/industrial-cap-rate/',
  '/calculators/self-storage-cap-rate/',
  '/calculators/nnn-lease-cap-rate/',
  '/glossary/',
  '/glossary/noi/',
  '/glossary/cap-rate/',
  '/glossary/dscr/',
  '/glossary/ber/',
  '/glossary/beo/',
  '/glossary/irr/',
  '/glossary/grm/',
  '/glossary/debt-yield/',
  '/glossary/cash-on-cash/',
  '/glossary/yield-on-cost/',
  '/glossary/1031-exchange/',
  '/glossary/lease-vs-buy/',
  '/guides/break-even-ratio-vs-occupancy/',
  '/guides/dscr-stress-three-paths-to-1-15x/',
  '/guides/cap-rate-and-dscr-by-property-type/',
  '/guides/agency-vs-bank-commercial-mortgages/',
  '/guides/1031-exchange-boot-and-timeline-case-study/',
  '/about/',
  '/privacy/',
  '/contact/',
  '/editorial/',
  '/methodology/',
  '/terms/',
  '/disclaimer/',
  '/authors/',
]);

// Read toggleable DISABLED_INDEX_LOCALES straight from src/lib/constants.ts
const constantsSrc = fs.readFileSync(path.join(__dirname, '../src/lib/constants.ts'), 'utf8');
const disabledLocalesMatch = constantsSrc.match(/DISABLED_INDEX_LOCALES[^=]*=\s*\[([^\]]*)\]/);
const DISABLED_INDEX_LOCALES = disabledLocalesMatch
  ? [...disabledLocalesMatch[1].matchAll(/['"]([a-z]{2})['"]/g)].map((m) => m[1])
  : [];
const ACTIVE_INDEX_LOCALES = ['en', 'zh', 'es', 'pt'].filter(
  (loc) => !DISABLED_INDEX_LOCALES.includes(loc)
);
const LOCALE_TO_HREFLANG = { en: 'en-US', zh: 'zh-Hans', es: 'es', pt: 'pt' };

const APPROVED_SITEMAP_URLS = new Set(
  ACTIVE_INDEX_LOCALES.flatMap((loc) =>
    [...MULTILINGUAL_CORE_PATHS].map((subPath) => `https://crecalculators.com/${loc}${subPath}`)
  )
);

const PRIORITY_ROUTES = [
  '/en/calculators/cap-rate/',
  '/en/calculators/noi/',
  '/en/calculators/dscr/',
  '/en/calculators/cash-on-cash/',
  '/en/tools/deal-analyzer/',
];

async function runVerification() {
  await new Promise((resolve) => server.listen(3459, resolve));
  console.log('Static test server listening on http://localhost:3459');

  let totalErrors = 0;

  // 1. Verify Sitemap XML
  console.log('\n==================================================');
  console.log('1. Checking Sitemap Structure & URL Count (out/sitemap.xml)');
  console.log('==================================================');
  const sitemapPath = path.join(outDir, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('❌ out/sitemap.xml does not exist!');
    totalErrors++;
  } else {
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const locMatches = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    const uniqueLocs = new Set(locMatches);
    console.log(`Found ${locMatches.length} URLs in sitemap.xml (Expected: ${APPROVED_SITEMAP_URLS.size})`);

    if (locMatches.length !== APPROVED_SITEMAP_URLS.size) {
      console.error(`❌ Sitemap URL count mismatch: got ${locMatches.length}, expected ${APPROVED_SITEMAP_URLS.size}`);
      totalErrors++;
    }
    if (uniqueLocs.size !== locMatches.length) {
      console.error('❌ Sitemap contains duplicate URLs');
      totalErrors++;
    }

    // Check for uniform weekly/0.9
    if (sitemapContent.includes('<changefreq>weekly</changefreq>')) {
      console.error('❌ Sitemap contains arbitrary <changefreq>weekly</changefreq>');
      totalErrors++;
    }
    if (sitemapContent.includes('<priority>0.9</priority>')) {
      console.error('❌ Sitemap contains uniform <priority>0.9</priority>');
      totalErrors++;
    }

    for (const url of locMatches) {
      if (!APPROVED_SITEMAP_URLS.has(url)) {
        console.error(`❌ Non-approved URL found in sitemap: ${url}`);
        totalErrors++;
      } else {
        console.log(`  ✅ Approved sitemap URL: ${url}`);
      }
    }
    for (const expectedUrl of APPROVED_SITEMAP_URLS) {
      if (!uniqueLocs.has(expectedUrl)) {
        console.error(`❌ Approved URL missing from sitemap: ${expectedUrl}`);
        totalErrors++;
      }
    }
  }

  const rootRedirect = staticRedirects.find((rule) => rule.source === '/');
  if (!rootRedirect || rootRedirect.destination !== '/en/' || rootRedirect.status !== 308) {
    console.error('❌ public/_redirects must define a direct 308 from / to /en/');
    totalErrors++;
  }

  const headersContent = fs.readFileSync(path.join(publicDir, '_headers'), 'utf8');
  if (!headersContent.includes('Cache-Control: public, max-age=0, must-revalidate')) {
    console.error('❌ HTML cache policy must revalidate after each deployment');
    totalErrors++;
  }
  if (!headersContent.includes('Cache-Control: public, max-age=31536000, immutable')) {
    console.error('❌ Hashed Next.js assets are missing immutable caching');
    totalErrors++;
  }
  if (/s-maxage[^\n]*stale-while-revalidate/.test(headersContent)) {
    console.error('❌ Cloudflare ignores stale-while-revalidate when s-maxage is present');
    totalErrors++;
  }

  // 2. Verify Robots.txt
  console.log('\n==================================================');
  console.log('2. Checking robots.txt (out/robots.txt)');
  console.log('==================================================');
  const robotsPath = path.join(outDir, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    console.error('❌ out/robots.txt does not exist!');
    totalErrors++;
  } else {
    const robotsContent = fs.readFileSync(robotsPath, 'utf8');
    if (!robotsContent.includes('Allow: /') || !robotsContent.includes('Sitemap: https://crecalculators.com/sitemap.xml')) {
      console.error('❌ Invalid robots.txt content:\n', robotsContent);
      totalErrors++;
    } else {
      console.log('✅ robots.txt verified');
    }
  }

  // 3. Verify OG Images on Disk
  console.log('\n==================================================');
  console.log('3. Checking OG Image Assets (public/og/)');
  console.log('==================================================');
  const expectedOgImages = [
    'cre-calculators-default.png',
    'cre-calculators-default-zh.png',
    'deal-analyzer.png',
    'deal-analyzer-zh.png',
    'cap-rate-calculator.png',
    'cap-rate-calculator-zh.png',
    'dscr-calculator.png',
    'dscr-calculator-zh.png',
    '1031-exchange.png',
    '1031-exchange-zh.png',
    'cre-guides.png',
    'cre-guides-zh.png',
  ];

  for (const imgName of expectedOgImages) {
    const imgPath = path.join(ogDir, imgName);
    if (!fs.existsSync(imgPath)) {
      console.error(`❌ Missing OG image: ${imgName}`);
      totalErrors++;
    } else {
      const stats = fs.statSync(imgPath);
      const sizeKb = stats.size / 1024;
      console.log(`✅ OG image OK: ${imgName} (${sizeKb.toFixed(1)} KB)`);
    }
  }

  // 3.5. Strict Post-Build Static HTML Artifact Verification
  console.log('\n==================================================');
  console.log('3.5. Strict Post-Build Static HTML Artifact Verification');
  console.log('==================================================');

  const artifactCheck = verifyPostBuildDealAnalyzerArtifacts(outDir, ['en', 'zh', 'es', 'pt'], ['es', 'pt']);
  for (const passedMsg of artifactCheck.passed) {
    console.log(`  ✅ ${passedMsg}`);
  }
  for (const errMsg of artifactCheck.errors) {
    console.error(`❌ ${errMsg}`);
    totalErrors++;
  }

  // 4. Scan and Test ALL HTML routes via Headless Browser
  const allRoutes = getAllHtmlRoutes(outDir).filter(r => r.startsWith('/en/') || r.startsWith('/zh/') || r.startsWith('/es/') || r.startsWith('/pt/'));
  console.log(`\n==================================================`);
  console.log(`4. Headless Browser Verification across All ${allRoutes.length} Routes`);
  console.log(`==================================================`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let verifiedCount = 0;
  const uniqueTitles = new Set();
  const uniqueDescriptions = new Set();

  for (const route of allRoutes) {
    const isZh = route.startsWith('/zh/');
    const isEs = route.startsWith('/es/');
    const isPt = route.startsWith('/pt/');
    let expectedLang = 'en-US';
    if (isZh) expectedLang = 'zh-Hans';
    else if (isEs) expectedLang = 'es';
    else if (isPt) expectedLang = 'pt';
    const testUrl = `http://localhost:3459${route}`;
    const fullCanonicalUrl = `https://crecalculators.com${route}`;
    const isSitemapApproved = APPROVED_SITEMAP_URLS.has(fullCanonicalUrl);

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const blocker = await setupAnalyticsBlocker(page, { silent: true });
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        if (!blocker.isExpectedBlockError(msg)) {
          consoleErrors.push(msg.text());
        }
      }
    });
    page.on('pageerror', err => {
      consoleErrors.push(err.toString());
    });

    const response = await page.goto(testUrl, { waitUntil: 'networkidle0' });

    const evaluated = await page.evaluate(() => {
      const isNextError = !!document.getElementById('__next_error__') || document.documentElement.id === '__next_error__';
      const htmlLang = document.documentElement.getAttribute('lang');
      const title = document.title;
      const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const robotsMeta = document.querySelector('meta[name="robots"]')?.getAttribute('content');
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
      const h1Count = document.querySelectorAll('h1').length;
      const h1Text = document.querySelector('h1')?.textContent?.trim();
      const inBodyLinks = Array.from(document.querySelectorAll('main a, article a')).map(a => a.getAttribute('href'));
      const bodyText = document.body.textContent || '';
      const visibleBreadcrumb = Array.from(document.querySelectorAll('main header nav a, main header nav span'))
        .map((el) => el.textContent?.trim())
        .filter((text) => text && text !== '/');

      // Hreflang alternates
      const hreflangs = {};
      document.querySelectorAll('link[rel="alternate"]').forEach(el => {
        const lang = el.getAttribute('hreflang');
        const href = el.getAttribute('href');
        if (lang && href) hreflangs[lang] = href;
      });

      const jsonLdElements = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      const jsonLdErrors = [];
      const jsonLdData = jsonLdElements.map(el => {
        try {
          return JSON.parse(el.textContent || '');
        } catch (e) {
          jsonLdErrors.push(e.message);
          return null;
        }
      });

      const adSlotCount = document.querySelectorAll('[data-testid="adsense-ad-container"]').length;
      const adsbygoogleInsCount = document.querySelectorAll('ins.adsbygoogle').length;
      const defaultSlotCount = document.body.innerHTML.includes('default-slot') ? 1 : 0;

      return {
        isNextError,
        htmlLang,
        title,
        metaDesc,
        robotsMeta,
        canonical,
        h1Count,
        h1Text,
        inBodyLinksCount: inBodyLinks.length,
        bodyText,
        visibleBreadcrumb,
        hreflangs,
        jsonLdErrors,
        jsonLdData,
        adSlotCount,
        adsbygoogleInsCount,
        defaultSlotCount,
      };
    });

    let routeErrors = 0;

    if (response?.status() !== 200) {
      console.error(`❌ [${route}] Expected HTTP 200, got ${response?.status()}`);
      routeErrors++;
    }
    if (new URL(page.url()).pathname !== route) {
      console.error(`❌ [${route}] Unexpected redirect to ${page.url()}`);
      routeErrors++;
    }

    // Strict Check 1: Must not be Next.js error shell
    if (evaluated.isNextError) {
      console.error(`❌ [${route}] Detected Next.js __next_error__ shell!`);
      routeErrors++;
    }

    // Strict Check 2: HTML Lang
    if (evaluated.htmlLang !== expectedLang) {
      console.error(`❌ [${route}] Lang mismatch: got "${evaluated.htmlLang}", expected "${expectedLang}"`);
      routeErrors++;
    }

    // Strict Check 3: Canonical self-referencing
    if (evaluated.canonical !== fullCanonicalUrl) {
      console.error(`❌ [${route}] Canonical mismatch: got "${evaluated.canonical}", expected "${fullCanonicalUrl}"`);
      routeErrors++;
    }

    // Strict Check 4: Exactly one H1
    if (evaluated.h1Count !== 1) {
      console.error(`❌ [${route}] Invalid H1 count: ${evaluated.h1Count}`);
      routeErrors++;
    }

    // Strict Check 5: Robots meta index / noindex
    if (isSitemapApproved) {
      if (evaluated.robotsMeta && evaluated.robotsMeta.includes('noindex')) {
        console.error(`❌ [${route}] Approved core page has unintended NOINDEX!`);
        routeErrors++;
      }
    } else {
      if (!evaluated.robotsMeta || !evaluated.robotsMeta.includes('noindex') || !evaluated.robotsMeta.includes('follow')) {
        console.error(`❌ [${route}] Excluded low-value page missing NOINDEX! Got: "${evaluated.robotsMeta}"`);
        routeErrors++;
      }
    }

    // Strict Check 5b: Zero empty AdSense slot containers
    if (evaluated.adSlotCount > 0 || evaluated.adsbygoogleInsCount > 0 || evaluated.defaultSlotCount > 0) {
      console.error(`❌ [${route}] Found leftover AdSlot / adsbygoogle <ins> / default-slot!`);
      routeErrors++;
    }

    // Strict Check 6: Hreflang rules
    if (isSitemapApproved) {
      const cleanSubPath = route.replace(/^\/(en|zh|es|pt)/, '');
      const isMultilingualCore = MULTILINGUAL_CORE_PATHS.has(cleanSubPath);

      if (isMultilingualCore) {
        const expectedHreflangs = [
          ...ACTIVE_INDEX_LOCALES.map((loc) => LOCALE_TO_HREFLANG[loc]),
          'x-default',
        ];
        const forbiddenHreflangs = DISABLED_INDEX_LOCALES.map((loc) => LOCALE_TO_HREFLANG[loc]);
        for (const hl of expectedHreflangs) {
          if (!evaluated.hreflangs[hl]) {
            console.error(`❌ [${route}] Multilingual route missing expected hreflang "${hl}":`, evaluated.hreflangs);
            routeErrors++;
          }
        }
        for (const hl of forbiddenHreflangs) {
          if (evaluated.hreflangs[hl]) {
            console.error(`❌ [${route}] Multilingual route unexpectedly declared disabled-locale hreflang "${hl}":`, evaluated.hreflangs);
            routeErrors++;
          }
        }
      } else {
        // English-only indexable
        if (evaluated.hreflangs['zh-Hans'] || evaluated.hreflangs['es'] || evaluated.hreflangs['pt']) {
          console.error(`❌ [${route}] English-only route unexpectedly declared non-EN alternate!`, evaluated.hreflangs);
          routeErrors++;
        }
        if (!evaluated.hreflangs['en-US'] || !evaluated.hreflangs['x-default']) {
          console.error(`❌ [${route}] English route missing en-US or x-default:`, evaluated.hreflangs);
          routeErrors++;
        }
      }
    } else if (Object.keys(evaluated.hreflangs).length > 0) {
      console.error(`❌ [${route}] noindex route unexpectedly declared hreflang alternates:`, evaluated.hreflangs);
      routeErrors++;
    }

    // Strict Check 7: Priority Pages Deep Validation
    if (PRIORITY_ROUTES.includes(route)) {
      if (uniqueTitles.has(evaluated.title)) {
        console.error(`❌ [${route}] Duplicate title detected: "${evaluated.title}"`);
        routeErrors++;
      }
      uniqueTitles.add(evaluated.title);

      if (uniqueDescriptions.has(evaluated.metaDesc)) {
        console.error(`❌ [${route}] Duplicate meta description detected: "${evaluated.metaDesc}"`);
        routeErrors++;
      }
      uniqueDescriptions.add(evaluated.metaDesc);

      if (evaluated.inBodyLinksCount === 0) {
        console.error(`❌ [${route}] Missing in-body contextual links!`);
        routeErrors++;
      }

      // Check JSON-LD for WebPage, FAQPage, BreadcrumbList
      const schemas = evaluated.jsonLdData.flat();
      const hasWebPage = schemas.some(s => {
        const type = s?.['@type'];
        return type === 'WebPage' || (Array.isArray(type) && type.includes('WebPage'));
      });
      const hasFaq = schemas.some(s => s?.['@type'] === 'FAQPage');
      const hasBreadcrumb = schemas.some(s => s?.['@type'] === 'BreadcrumbList');

      if (!hasWebPage || !hasFaq || !hasBreadcrumb) {
        console.error(`❌ [${route}] Missing required schema (hasWebPage: ${hasWebPage}, hasFaq: ${hasFaq}, hasBreadcrumb: ${hasBreadcrumb})`);
        routeErrors++;
      }

      const faqSchema = schemas.find(s => s?.['@type'] === 'FAQPage');
      const faqQuestions = faqSchema?.mainEntity?.map((item) => item.name) || [];
      if (faqQuestions.length < 3 || faqQuestions.some((question) => !evaluated.bodyText.includes(question))) {
        console.error(`❌ [${route}] FAQ schema does not match visible FAQ content`);
        routeErrors++;
      }

      const breadcrumbSchema = schemas.find(s => s?.['@type'] === 'BreadcrumbList');
      const schemaBreadcrumb = breadcrumbSchema?.itemListElement?.map((item) => item.name) || [];
      if (JSON.stringify(schemaBreadcrumb) !== JSON.stringify(evaluated.visibleBreadcrumb)) {
        console.error(`❌ [${route}] Breadcrumb schema differs from visible breadcrumb`, { schemaBreadcrumb, visible: evaluated.visibleBreadcrumb });
        routeErrors++;
      }
    }

    // Strict Check 8: Zero console errors
    if (consoleErrors.length > 0) {
      console.error(`❌ [${route}] Console errors:`, consoleErrors);
      routeErrors++;
    }

    // Strict Check 9: Market Data Claim & ES/PT Localization Integrity
    if (
      evaluated.bodyText.includes('Current 2026') ||
      evaluated.bodyText.includes('2026 Calibrated') ||
      evaluated.bodyText.includes('2026 最新校准') ||
      evaluated.title.includes('Current 2026')
    ) {
      console.error(`❌ [${route}] Overclaiming market benchmark phrase found in title or body!`);
      routeErrors++;
    }

    if (isEs || isPt) {
      const forbiddenEnglishHeadings = [
        'Privacy Policy | CRE Calculators',
        'Terms of Use & Financial Disclaimer',
        'Underwriting Standards & Calculation Formulas',
        'Commercial Real Estate Overview',
        'Core Regional Economic Drivers',
        'Vacancy Loss:',
        'Going-In Cap Rate',
        'Cash-on-Cash (All-In):',
        'Cash-on-Cash (Down Payment):',
        '100% Free & Unrestricted',
        'Cash-on-Cash Return',
        'Agency',
      ];
      for (const phrase of forbiddenEnglishHeadings) {
        if (evaluated.bodyText.includes(phrase) || evaluated.title.includes(phrase)) {
          console.error(`❌ [${route}] Unlocalized English fallback phrase "${phrase}" detected on ${isEs ? 'ES' : 'PT'} page!`);
          routeErrors++;
        }
      }
    }

    // Special Check 1: Free Rental Property Calculator Deal Analyzer card click navigation
    if (route.endsWith('/calculators/free-rental-property-calculator/')) {
      const routeLocale = isZh ? 'zh' : isEs ? 'es' : isPt ? 'pt' : 'en';
      const cardSelector = `section.bg-slate-100 a[href="/${routeLocale}/tools/deal-analyzer/"]`;
      const clickResult = await verifyDealAnalyzerClickNavigation(page, {
        route,
        locale: routeLocale,
        cardSelector,
        baseUrl: 'http://localhost:3459',
      });
      for (const errMsg of clickResult.errors) {
        console.error(`❌ ${errMsg}`);
        routeErrors++;
      }
    }

    // Special Check 2: ES & PT Homepage Underwriting Hub Deal Analyzer click navigation
    if (route === '/es/' || route === '/pt/') {
      const homeLocale = isEs ? 'es' : 'pt';
      const hubCardSelector = `main .bg-slate-50 a[href="/${homeLocale}/tools/deal-analyzer/"]`;
      const clickResult = await verifyDealAnalyzerClickNavigation(page, {
        route,
        locale: homeLocale,
        cardSelector: hubCardSelector,
        baseUrl: 'http://localhost:3459',
      });
      for (const errMsg of clickResult.errors) {
        console.error(`❌ ${errMsg}`);
        routeErrors++;
      }
    }

    if (routeErrors === 0) {
      verifiedCount++;
    } else {
      totalErrors += routeErrors;
    }

    await page.close();
  }

  await browser.close();
  server.close();

  console.log(`\n==================================================`);
  console.log(`Verification Summary: ${verifiedCount}/${allRoutes.length} static routes verified with 0 errors`);
  console.log(`==================================================`);

  if (totalErrors > 0) {
    console.error(`\n❌ Full verification finished with ${totalErrors} error(s).`);
    process.exit(1);
  } else {
    console.log(`\n🎉 100% OF ALL ${allRoutes.length} STATIC ROUTES PASSED ALL STRICT CHECKS!`);
  }
}

runVerification().catch(err => {
  console.error('Fatal error during verification:', err);
  process.exit(1);
});
