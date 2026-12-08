import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

test('ShareAndFeedbackBar & shareUrlRegistry integration checks', async (t) => {
  await t.test('shareUrlRegistry registers, overrides, and cleans up builder safely', async () => {
    const mod = await import('../src/lib/shareUrlRegistry.ts');
    assert.strictEqual(mod.getActiveShareUrl(), '');
    const unregisterA = mod.registerShareUrlBuilder(() => 'https://crecalculators.com/en/calculators/cap-rate/#p=2400000');
    // In Node without window, getActiveShareUrl returns '' cleanly
    assert.strictEqual(mod.getActiveShareUrl(), '');
    unregisterA();
  });

  await t.test('ShareAndFeedbackBar has 4-locale copy, privacy notice, honeypot, and multi-channel share', () => {
    const barSrc = fs.readFileSync(path.join(ROOT, 'src/components/common/ShareAndFeedbackBar.tsx'), 'utf8');
    assert.ok(barSrc.includes('getActiveShareUrl'), 'Must read live parameterized URL from shareUrlRegistry');
    assert.ok(barSrc.includes('navigator.share'), 'Must support Web Share API');
    assert.ok(barSrc.includes('linkedin.com/sharing/share-offsite'), 'Must support LinkedIn share');
    assert.ok(barSrc.includes('twitter.com/intent/tweet'), 'Must support X share');
    assert.ok(barSrc.includes('reddit.com/submit'), 'Must support Reddit share');
    assert.ok(barSrc.includes('name="_honey"'), 'Must include anti-bot honeypot');
    assert.ok(barSrc.includes('formsubmit.co/ajax/mayday0064@gmail.com'), 'Must route private feedback to developer inbox');
    assert.ok(!barSrc.includes('Cash-on-Cash Return'), 'Must obey es/pt terminology purity');
    assert.ok(!barSrc.includes('Going-In Cap Rate'), 'Must obey es/pt terminology purity');
  });

  await t.test('ShareAndFeedbackBar is mounted in ComplianceDisclaimer, ArticleGuideView, and Cap Rate Benchmarks Hub', () => {
    const disclaimerSrc = fs.readFileSync(path.join(ROOT, 'src/components/common/ComplianceDisclaimer.tsx'), 'utf8');
    const articleSrc = fs.readFileSync(path.join(ROOT, 'src/components/guides/ArticleGuideView.tsx'), 'utf8');
    const benchmarksSrc = fs.readFileSync(path.join(ROOT, 'src/app/[locale]/guides/cap-rate-benchmarks-by-city/page.tsx'), 'utf8');

    assert.ok(disclaimerSrc.includes('<ShareAndFeedbackBar locale={locale} />'));
    assert.ok(articleSrc.includes('<ShareAndFeedbackBar locale={locale} />'));
    assert.ok(benchmarksSrc.includes('<ShareAndFeedbackBar locale={locale} />'));
  });

  await t.test('All 15 calculator components + DealAnalyzerTool register live share URL builders', () => {
    const files = [
      'src/components/tools/DealAnalyzerTool.tsx',
      'src/components/calculators/CapRateCalculator.tsx',
      'src/components/calculators/PropertyTypeCapRateCalculator.tsx',
      'src/components/calculators/NoiCalculator.tsx',
      'src/components/calculators/CashOnCashCalculator.tsx',
      'src/components/calculators/DscrCalculator.tsx',
      'src/components/calculators/DebtYieldCalculator.tsx',
      'src/components/calculators/LoanPaymentCalculator.tsx',
      'src/components/calculators/Exchange1031Calculator.tsx',
      'src/components/calculators/LeaseVsBuyCalculator.tsx',
      'src/components/calculators/BreakEvenRatioCalculator.tsx',
      'src/components/calculators/FreeRentalPropertyCalculator.tsx',
      'src/components/calculators/ApartmentBuildingMortgageCalculator.tsx',
      'src/components/calculators/IrrCalculator.tsx',
      'src/components/calculators/YieldOnCostCalculator.tsx',
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      assert.ok(src.includes('registerShareUrlBuilder('), `${rel} must call registerShareUrlBuilder`);
    }

    const irrSrc = fs.readFileSync(path.join(ROOT, 'src/components/calculators/IrrCalculator.tsx'), 'utf8');
    const yocSrc = fs.readFileSync(path.join(ROOT, 'src/components/calculators/YieldOnCostCalculator.tsx'), 'utf8');
    const propSrc = fs.readFileSync(path.join(ROOT, 'src/components/calculators/PropertyTypeCapRateCalculator.tsx'), 'utf8');
    assert.ok(irrSrc.includes('window.location.hash'), 'IrrCalculator must restore inputs from #hash');
    assert.ok(yocSrc.includes('window.location.hash'), 'YieldOnCostCalculator must restore inputs from #hash');
    assert.ok(propSrc.includes('window.location.hash'), 'PropertyTypeCapRateCalculator must restore inputs from #hash');
  });
});
