export interface MultifamilyCapRateInputs {
  unitCount: number;
  avgMonthlyRent: number;
  vacancyRate: number; // %
  opexRatio: number; // % of EGI (incl. reserves)
  purchasePrice: number;
}

export interface MultifamilyCapRateOutputs {
  annualGpi: number;
  vacancyLoss: number;
  egi: number;
  operatingExpenses: number;
  annualNoi: number;
  goingInCapRate: number; // %
  pricePerUnit: number;
  grm: number;
}

export const MULTIFAMILY_DEFAULTS: MultifamilyCapRateInputs = {
  unitCount: 32,
  avgMonthlyRent: 1002.6,
  vacancyRate: 5.0,
  opexRatio: 40.19,
  purchasePrice: 3500000,
};

export function calculateMultifamilyCapRate(
  inputs: MultifamilyCapRateInputs
): MultifamilyCapRateOutputs {
  const unitCount = Math.max(0, Number(inputs.unitCount) || 0);
  const avgMonthlyRent = Math.max(0, Number(inputs.avgMonthlyRent) || 0);
  const vacancyRate = Math.min(100, Math.max(0, Number(inputs.vacancyRate) || 0));
  const opexRatio = Math.min(100, Math.max(0, Number(inputs.opexRatio) || 0));
  const purchasePrice = Math.max(0, Number(inputs.purchasePrice) || 0);

  const annualGpi = unitCount * avgMonthlyRent * 12;
  const vacancyLoss = annualGpi * (vacancyRate / 100);
  const egi = annualGpi - vacancyLoss;
  const operatingExpenses = egi * (opexRatio / 100);
  const annualNoi = egi - operatingExpenses;
  const goingInCapRate = purchasePrice > 0 ? (annualNoi / purchasePrice) * 100 : 0;
  const pricePerUnit = unitCount > 0 ? purchasePrice / unitCount : 0;
  const grm = annualGpi > 0 ? purchasePrice / annualGpi : 0;

  return {
    annualGpi,
    vacancyLoss,
    egi,
    operatingExpenses,
    annualNoi,
    goingInCapRate,
    pricePerUnit,
    grm,
  };
}

export interface IndustrialCapRateInputs {
  rentableSf: number;
  baseNnnRentPerSf: number; // $/SF/Yr
  vacancyRate: number; // %
  structuralReservePerSf: number; // $/SF/Yr non-reimbursable CapEx / reserve
  purchasePrice: number;
}

export interface IndustrialCapRateOutputs {
  grossBaseRent: number;
  vacancyLoss: number;
  effectiveBaseRent: number;
  annualUnreimbursedReserve: number;
  effectiveNoi: number;
  goingInCapRate: number; // %
  pricePerSf: number;
  reserveImpactBps: number; // basis points drag on Cap Rate
}

export const INDUSTRIAL_DEFAULTS: IndustrialCapRateInputs = {
  rentableSf: 60000,
  baseNnnRentPerSf: 8.4,
  vacancyRate: 4.0,
  structuralReservePerSf: 0.2,
  purchasePrice: 8000000,
};

export function calculateIndustrialCapRate(
  inputs: IndustrialCapRateInputs
): IndustrialCapRateOutputs {
  const rentableSf = Math.max(0, Number(inputs.rentableSf) || 0);
  const baseNnnRentPerSf = Math.max(0, Number(inputs.baseNnnRentPerSf) || 0);
  const vacancyRate = Math.min(100, Math.max(0, Number(inputs.vacancyRate) || 0));
  const structuralReservePerSf = Math.max(0, Number(inputs.structuralReservePerSf) || 0);
  const purchasePrice = Math.max(0, Number(inputs.purchasePrice) || 0);

  const grossBaseRent = rentableSf * baseNnnRentPerSf;
  const vacancyLoss = grossBaseRent * (vacancyRate / 100);
  const effectiveBaseRent = grossBaseRent - vacancyLoss;
  const annualUnreimbursedReserve = rentableSf * structuralReservePerSf;
  const effectiveNoi = effectiveBaseRent - annualUnreimbursedReserve;
  const goingInCapRate = purchasePrice > 0 ? (effectiveNoi / purchasePrice) * 100 : 0;
  const pricePerSf = rentableSf > 0 ? purchasePrice / rentableSf : 0;
  const reserveImpactBps =
    purchasePrice > 0 ? (annualUnreimbursedReserve / purchasePrice) * 10000 : 0;

  return {
    grossBaseRent,
    vacancyLoss,
    effectiveBaseRent,
    annualUnreimbursedReserve,
    effectiveNoi,
    goingInCapRate,
    pricePerSf,
    reserveImpactBps,
  };
}

export interface NnnCapRateInputs {
  year1BaseRent: number;
  remainingLeaseTerm: number; // Years
  annualEscalation: number; // % per year
  treasury10Y: number; // %
  purchasePrice: number;
}

export interface NnnCapRateOutputs {
  goingInCapRate: number; // %
  spreadOverTreasuryBps: number; // bps
  year5Rent: number;
  year5EffectiveCapRate: number; // %
  averageCapRateOverTerm: number; // %
  totalScheduledRentOverTerm: number;
}

export const NNN_DEFAULTS: NnnCapRateInputs = {
  year1BaseRent: 182000,
  remainingLeaseTerm: 15,
  annualEscalation: 2.0,
  treasury10Y: 4.25,
  purchasePrice: 2800000,
};

export function calculateNnnCapRate(inputs: NnnCapRateInputs): NnnCapRateOutputs {
  const year1BaseRent = Math.max(0, Number(inputs.year1BaseRent) || 0);
  const remainingLeaseTerm = Math.max(1, Math.min(50, Math.round(Number(inputs.remainingLeaseTerm) || 1)));
  const annualEscalation = Math.max(0, Math.min(25, Number(inputs.annualEscalation) || 0));
  const treasury10Y = Math.max(0, Math.min(25, Number(inputs.treasury10Y) || 0));
  const purchasePrice = Math.max(0, Number(inputs.purchasePrice) || 0);

  const g = annualEscalation / 100;
  const goingInCapRate = purchasePrice > 0 ? (year1BaseRent / purchasePrice) * 100 : 0;
  const spreadOverTreasuryBps = (goingInCapRate - treasury10Y) * 100;

  // Year 5 reflects 4 annual escalations from Year 1
  const year5Rent = year1BaseRent * Math.pow(1 + g, 4);
  const year5EffectiveCapRate = purchasePrice > 0 ? (year5Rent / purchasePrice) * 100 : 0;

  let totalScheduledRentOverTerm = 0;
  for (let yr = 0; yr < remainingLeaseTerm; yr++) {
    totalScheduledRentOverTerm += year1BaseRent * Math.pow(1 + g, yr);
  }
  const avgAnnualRent = totalScheduledRentOverTerm / remainingLeaseTerm;
  const averageCapRateOverTerm = purchasePrice > 0 ? (avgAnnualRent / purchasePrice) * 100 : 0;

  return {
    goingInCapRate,
    spreadOverTreasuryBps,
    year5Rent,
    year5EffectiveCapRate,
    averageCapRateOverTerm,
    totalScheduledRentOverTerm,
  };
}

export interface SelfStorageCapRateInputs {
  nrsf: number; // Net Rentable Square Feet
  economicOccupancy: number; // %
  avgMonthlyRatePerSf: number; // $/SF/Mo
  ancillaryIncomePct: number; // % of effective rental revenue (insurance/late fees)
  opexRatio: number; // % of Effective Gross Revenue
  purchasePrice: number;
}

export interface SelfStorageCapRateOutputs {
  grossPotentialRent: number;
  effectiveRentalRevenue: number;
  ancillaryIncome: number;
  effectiveGrossRevenue: number;
  operatingExpenses: number;
  annualNoi: number;
  goingInCapRate: number; // %
  valuePerNrsf: number;
}

export const SELF_STORAGE_DEFAULTS: SelfStorageCapRateInputs = {
  nrsf: 55000,
  economicOccupancy: 84.0,
  avgMonthlyRatePerSf: 0.72,
  ancillaryIncomePct: 4.2,
  opexRatio: 34.35,
  purchasePrice: 4200000,
};

export function calculateSelfStorageCapRate(
  inputs: SelfStorageCapRateInputs
): SelfStorageCapRateOutputs {
  const nrsf = Math.max(0, Number(inputs.nrsf) || 0);
  const economicOccupancy = Math.min(100, Math.max(0, Number(inputs.economicOccupancy) || 0));
  const avgMonthlyRatePerSf = Math.max(0, Number(inputs.avgMonthlyRatePerSf) || 0);
  const ancillaryIncomePct = Math.max(0, Math.min(100, Number(inputs.ancillaryIncomePct) || 0));
  const opexRatio = Math.min(100, Math.max(0, Number(inputs.opexRatio) || 0));
  const purchasePrice = Math.max(0, Number(inputs.purchasePrice) || 0);

  const grossPotentialRent = nrsf * avgMonthlyRatePerSf * 12;
  const effectiveRentalRevenue = grossPotentialRent * (economicOccupancy / 100);
  const ancillaryIncome = effectiveRentalRevenue * (ancillaryIncomePct / 100);
  const effectiveGrossRevenue = effectiveRentalRevenue + ancillaryIncome;
  const operatingExpenses = effectiveGrossRevenue * (opexRatio / 100);
  const annualNoi = effectiveGrossRevenue - operatingExpenses;
  const goingInCapRate = purchasePrice > 0 ? (annualNoi / purchasePrice) * 100 : 0;
  const valuePerNrsf = nrsf > 0 ? purchasePrice / nrsf : 0;

  return {
    grossPotentialRent,
    effectiveRentalRevenue,
    ancillaryIncome,
    effectiveGrossRevenue,
    operatingExpenses,
    annualNoi,
    goingInCapRate,
    valuePerNrsf,
  };
}
