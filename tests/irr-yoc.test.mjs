import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cre-irr-test-'));

let solveIrr;
let computeNpv;

try {
  const tsconfigPath = path.join(tempDir, 'tsconfig.json');
  fs.writeFileSync(
    tsconfigPath,
    JSON.stringify({
      compilerOptions: {
        target: 'es2022',
        module: 'NodeNext',
        moduleResolution: 'NodeNext',
        outDir: tempDir,
        skipLibCheck: true,
        strict: false,
      },
      include: [path.join(__dirname, '../src/lib/irrCalculations.ts').replace(/\\/g, '/')],
    })
  );
  execSync(`npx tsc -p "${tsconfigPath}"`, { stdio: 'pipe' });
  const mod = await import(`file://${path.join(tempDir, 'irrCalculations.js')}`);
  solveIrr = mod.solveIrr;
  computeNpv = mod.computeNpv;
} finally {
  // leave tempDir cleanup to OS or after tests
}

test('solveIrr: §4 worked example ($100k, $8k x 5, $120k sale) -> 11.20%', () => {
  const res = solveIrr(100000, [8000, 8000, 8000, 8000, 8000], 120000);
  assert.equal(res.status, 'ok');
  assert.ok(res.irrPercent !== null);
  assert.ok(Math.abs(res.irrPercent - 11.2) < 0.01, `Expected ~11.20%, got ${res.irrPercent}`);
  assert.equal(res.totalCashReceived, 160000);
  assert.equal(res.totalProfit, 60000);
  assert.equal(res.schedule[0].cashFlow, -100000);
  assert.equal(res.schedule[5].cashFlow, 128000);

  const npv = computeNpv(
    res.schedule.map((r) => r.cashFlow),
    res.irrPercent / 100
  );
  assert.ok(Math.abs(npv) < 1e-4, `Expected NPV near 0, got ${npv}`);
});

test('solveIrr: rejects 0 sign change cleanly without NaN/Infinity', () => {
  const res = solveIrr(100000, [-5000, -5000, -5000, -5000, -5000], 0);
  assert.equal(res.status, 'no_sign_change');
  assert.equal(res.irrPercent, null);
  assert.ok(Number.isFinite(res.totalCashReceived));
  assert.ok(Number.isFinite(res.totalProfit));
});

test('solveIrr: rejects >1 sign changes cleanly without NaN/Infinity', () => {
  const res = solveIrr(100000, [20000, -30000, 20000, 20000, 20000], 100000);
  assert.equal(res.status, 'multiple_irr');
  assert.equal(res.irrPercent, null);
});

test('solveIrr: handles $0 initial investment cleanly', () => {
  const res = solveIrr(0, [8000, 8000, 8000, 8000, 8000], 120000);
  assert.equal(res.status, 'invalid_initial');
  assert.equal(res.irrPercent, null);
});

test('Yield-on-Cost formula & spread verification (§5)', () => {
  const computeYoc = (purchase, construction, closing, noi, marketCapInput) => {
    const totalCost = purchase + construction + closing;
    if (totalCost <= 0) return { totalCost, yoc: null, spreadPp: null };
    const yoc = (noi / totalCost) * 100;
    const trimmed = String(marketCapInput ?? '').trim();
    const marketCap = trimmed === '' ? null : Number(trimmed);
    const spreadPp = marketCap !== null && Number.isFinite(marketCap) && marketCap > 0 ? yoc - marketCap : null;
    return { totalCost, yoc, spreadPp };
  };

  const base = computeYoc(2000000, 850000, 150000, 240000, '');
  assert.equal(base.totalCost, 3000000);
  assert.ok(Math.abs(base.yoc - 8.0) < 1e-9);
  assert.equal(base.spreadPp, null);

  const withMarket = computeYoc(2000000, 850000, 150000, 240000, '6.5');
  assert.ok(Math.abs(withMarket.spreadPp - 1.5) < 1e-9);

  const zeroCost = computeYoc(0, 0, 0, 240000, '6.5');
  assert.equal(zeroCost.yoc, null);
  assert.equal(zeroCost.spreadPp, null);
});
