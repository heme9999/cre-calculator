export interface IrrScheduleRow {
  year: number;
  cashFlow: number;
}

export type IrrStatus = 'ok' | 'invalid_initial' | 'no_sign_change' | 'multiple_irr' | 'no_convergence';

export interface IrrResult {
  status: IrrStatus;
  irrPercent: number | null;
  totalCashReceived: number;
  totalProfit: number;
  schedule: IrrScheduleRow[];
}

export function computeNpv(cashFlows: number[], rate: number): number {
  let npv = 0;
  for (let t = 0; t < cashFlows.length; t++) {
    npv += cashFlows[t] / Math.pow(1 + rate, t);
  }
  return npv;
}

function computeNpvDerivative(cashFlows: number[], rate: number): number {
  let d = 0;
  for (let t = 1; t < cashFlows.length; t++) {
    d -= (t * cashFlows[t]) / Math.pow(1 + rate, t + 1);
  }
  return d;
}

/**
 * Solve 5-year IRR using Newton-Raphson (tol 1e-6, max 100 iterations)
 * with bisection fallback. Rejects flows with 0 or >1 sign changes cleanly.
 */
export function solveIrr(
  initialInvestment: number,
  annualCashFlows: number[],
  saleProceeds: number
): IrrResult {
  const cf = [0, 1, 2, 3, 4].map((i) => Number(annualCashFlows[i]) || 0);
  const sale = Number(saleProceeds) || 0;
  const init = Number(initialInvestment) || 0;

  const year5Total = cf[4] + sale;
  const schedule: IrrScheduleRow[] = [
    { year: 0, cashFlow: -init },
    { year: 1, cashFlow: cf[0] },
    { year: 2, cashFlow: cf[1] },
    { year: 3, cashFlow: cf[2] },
    { year: 4, cashFlow: cf[3] },
    { year: 5, cashFlow: year5Total },
  ];

  const totalCashReceived = cf[0] + cf[1] + cf[2] + cf[3] + year5Total;
  const totalProfit = totalCashReceived - init;

  if (!Number.isFinite(init) || init <= 0) {
    return {
      status: 'invalid_initial',
      irrPercent: null,
      totalCashReceived,
      totalProfit,
      schedule,
    };
  }

  const flows = schedule.map((r) => r.cashFlow);
  const nonZeroFlows = flows.filter((v) => Math.abs(v) > 1e-9);
  let signChanges = 0;
  for (let i = 1; i < nonZeroFlows.length; i++) {
    if ((nonZeroFlows[i - 1] < 0 && nonZeroFlows[i] > 0) || (nonZeroFlows[i - 1] > 0 && nonZeroFlows[i] < 0)) {
      signChanges++;
    }
  }

  if (signChanges === 0) {
    return {
      status: 'no_sign_change',
      irrPercent: null,
      totalCashReceived,
      totalProfit,
      schedule,
    };
  }

  if (signChanges > 1) {
    return {
      status: 'multiple_irr',
      irrPercent: null,
      totalCashReceived,
      totalProfit,
      schedule,
    };
  }

  const TOL = 1e-6;
  const MAX_ITER = 100;

  // 1. Newton-Raphson attempt
  let r = 0.1;
  for (let iter = 0; iter < MAX_ITER; iter++) {
    if (r <= -0.9999 || !Number.isFinite(r)) break;
    const f = computeNpv(flows, r);
    if (Math.abs(f) < TOL) {
      return {
        status: 'ok',
        irrPercent: r * 100,
        totalCashReceived,
        totalProfit,
        schedule,
      };
    }
    const df = computeNpvDerivative(flows, r);
    if (Math.abs(df) < 1e-12) break;
    const nextR = r - f / df;
    if (!Number.isFinite(nextR) || nextR <= -0.9999) break;
    if (Math.abs(nextR - r) < TOL && Math.abs(computeNpv(flows, nextR)) < 1e-4) {
      return {
        status: 'ok',
        irrPercent: nextR * 100,
        totalCashReceived,
        totalProfit,
        schedule,
      };
    }
    r = nextR;
  }

  // 2. Bisection fallback on (-0.999, high)
  let low = -0.999;
  let high = 10.0;
  let fLow = computeNpv(flows, low);
  let fHigh = computeNpv(flows, high);

  while (fLow * fHigh > 0 && high < 1000) {
    high *= 2;
    fHigh = computeNpv(flows, high);
  }

  if (!Number.isFinite(fLow) || !Number.isFinite(fHigh) || fLow * fHigh > 0) {
    return {
      status: 'no_convergence',
      irrPercent: null,
      totalCashReceived,
      totalProfit,
      schedule,
    };
  }

  for (let iter = 0; iter < MAX_ITER; iter++) {
    const mid = (low + high) / 2;
    const fMid = computeNpv(flows, mid);
    if (Math.abs(fMid) < TOL || Math.abs(high - low) < TOL) {
      return {
        status: 'ok',
        irrPercent: mid * 100,
        totalCashReceived,
        totalProfit,
        schedule,
      };
    }
    if (fLow * fMid <= 0) {
      high = mid;
      fHigh = fMid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }

  return {
    status: 'no_convergence',
    irrPercent: null,
    totalCashReceived,
    totalProfit,
    schedule,
  };
}
