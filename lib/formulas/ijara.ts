export function calculateIjara(inputs: {
  assetValue: number;
  annualRentalRatePct: number;
  leaseTermYears: number;
  residualValue: number;
  type: 'operating' | 'finance';
}) {
  const annualRent  = inputs.assetValue * (inputs.annualRentalRatePct / 100);
  const monthlyRent = annualRent / 12;
  const totalRent   = annualRent * inputs.leaseTermYears;
  const totalCost   = totalRent + inputs.residualValue;
  const depreciationPerYear = inputs.type === 'finance'
    ? (inputs.assetValue - inputs.residualValue) / inputs.leaseTermYears
    : 0;

  return { annualRent, monthlyRent, totalRent, totalCost,
           depreciationPerYear, effectiveAnnualCost: totalCost / inputs.leaseTermYears };
}
