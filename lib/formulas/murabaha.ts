export function calculateMurabaha(inputs: {
  assetCost: number;
  profitRatePct: number;
  termMonths: number;
  downPayment: number;
}) {
  const profitRate   = inputs.profitRatePct / 100;
  const profitAmount = inputs.assetCost * profitRate * (inputs.termMonths / 12);
  const salePrice    = inputs.assetCost + profitAmount;
  const financed     = salePrice - inputs.downPayment;
  const installment  = financed / inputs.termMonths;

  // Generate monthly schedule
  const schedule = Array.from({ length: inputs.termMonths }, (_, i) => ({
    month: i + 1,
    payment: installment,
    balance: financed - installment * (i + 1),
  }));

  return { profitAmount, salePrice, financed, installment, schedule,
           effectiveCostRatio: salePrice / inputs.assetCost };
}
