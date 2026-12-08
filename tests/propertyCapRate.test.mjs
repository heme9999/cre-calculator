import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MULTIFAMILY_DEFAULTS,
  INDUSTRIAL_DEFAULTS,
  NNN_DEFAULTS,
  SELF_STORAGE_DEFAULTS,
  calculateMultifamilyCapRate,
  calculateIndustrialCapRate,
  calculateNnnCapRate,
  calculateSelfStorageCapRate,
} from '../src/lib/propertyCapRateCalculations.ts';

test('Property-Type Sector Cap Rate Calculation Engine', async (t) => {
  await t.test('Multifamily Cap Rate matches 32-unit $3.5M worked example', () => {
    const res = calculateMultifamilyCapRate(MULTIFAMILY_DEFAULTS);
    assert.ok(Math.abs(res.annualGpi - 385000) < 5, `Expected GPI ~385,000, got ${res.annualGpi}`);
    assert.ok(Math.abs(res.egi - 365750) < 5, `Expected EGI ~365,750, got ${res.egi}`);
    assert.ok(Math.abs(res.annualNoi - 218750) < 10, `Expected NOI ~218,750, got ${res.annualNoi}`);
    assert.equal(res.goingInCapRate.toFixed(2), '6.25');
    assert.equal(Math.round(res.pricePerUnit), 109375);
    assert.equal(res.grm.toFixed(2), '9.09');
  });

  await t.test('Industrial Cap Rate matches 60,000 SF $8.0M worked example', () => {
    const res = calculateIndustrialCapRate(INDUSTRIAL_DEFAULTS);
    assert.equal(res.grossBaseRent, 504000);
    assert.equal(res.vacancyLoss, 20160);
    assert.equal(res.annualUnreimbursedReserve, 12000);
    assert.equal(res.effectiveNoi, 471840);
    assert.equal(res.goingInCapRate.toFixed(2), '5.90');
    assert.equal(res.pricePerSf.toFixed(2), '133.33');
    assert.equal(res.reserveImpactBps.toFixed(1), '15.0');
  });

  await t.test('NNN Lease Cap Rate matches $182k / $2.8M / 15-yr worked example', () => {
    const res = calculateNnnCapRate(NNN_DEFAULTS);
    assert.equal(res.goingInCapRate.toFixed(2), '6.50');
    assert.equal(Math.round(res.spreadOverTreasuryBps), 225);
    assert.equal(res.year5EffectiveCapRate.toFixed(2), '7.04');
    assert.equal(res.averageCapRateOverTerm.toFixed(2), '7.49');
  });

  await t.test('Self-Storage Cap Rate matches 55,000 NRSF $4.2M worked example', () => {
    const res = calculateSelfStorageCapRate(SELF_STORAGE_DEFAULTS);
    assert.equal(res.grossPotentialRent, 475200);
    assert.ok(Math.abs(res.effectiveGrossRevenue - 415933) < 5);
    assert.ok(Math.abs(res.annualNoi - 273060) < 10);
    assert.equal(res.goingInCapRate.toFixed(2), '6.50');
    assert.equal(res.valuePerNrsf.toFixed(2), '76.36');
  });

  await t.test('Edge cases (zero price, zero units/SF, 0% escalation, 100% vacancy) never produce NaN/Infinity', () => {
    const mfZero = calculateMultifamilyCapRate({ unitCount: 0, avgMonthlyRent: 0, vacancyRate: 100, opexRatio: 50, purchasePrice: 0 });
    assert.equal(mfZero.goingInCapRate, 0);
    assert.equal(mfZero.pricePerUnit, 0);
    assert.equal(mfZero.grm, 0);

    const indZero = calculateIndustrialCapRate({ rentableSf: 0, baseNnnRentPerSf: 10, vacancyRate: 0, structuralReservePerSf: 0.25, purchasePrice: 0 });
    assert.equal(indZero.goingInCapRate, 0);
    assert.equal(indZero.pricePerSf, 0);
    assert.equal(indZero.reserveImpactBps, 0);

    const nnnFlat = calculateNnnCapRate({ year1BaseRent: 100000, remainingLeaseTerm: 10, annualEscalation: 0, treasury10Y: 7.0, purchasePrice: 2000000 });
    assert.equal(nnnFlat.goingInCapRate.toFixed(2), '5.00');
    assert.equal(nnnFlat.year5EffectiveCapRate.toFixed(2), '5.00');
    assert.equal(nnnFlat.averageCapRateOverTerm.toFixed(2), '5.00');
    assert.equal(Math.round(nnnFlat.spreadOverTreasuryBps), -200);

    const ssZero = calculateSelfStorageCapRate({ nrsf: 0, economicOccupancy: 0, avgMonthlyRatePerSf: 0, ancillaryIncomePct: 0, opexRatio: 0, purchasePrice: 0 });
    assert.equal(ssZero.goingInCapRate, 0);
    assert.equal(ssZero.valuePerNrsf, 0);
  });
});
