export function calculateSukukYield(inputs: {
  faceValue: number;
  purchasePrice: number;
  annualProfitRatePct: number;
  maturityYears: number;
  units: number;
}) {
  const annualProfit   = inputs.faceValue * (inputs.annualProfitRatePct / 100) * inputs.units;
  const totalInvestment= inputs.purchasePrice * inputs.units;
  const totalFaceValue = inputs.faceValue * inputs.units;
  const capitalGain    = totalFaceValue - totalInvestment;
  const totalReturn    = annualProfit * inputs.maturityYears + capitalGain;
  const currentYield   = (annualProfit / totalInvestment) * 100;

  // YTM via Newton-Raphson (50 iterations)
  let ytm = inputs.annualProfitRatePct / 100;
  const fv = inputs.faceValue, p = inputs.purchasePrice, c = fv * (inputs.annualProfitRatePct / 100), n = inputs.maturityYears;
  for (let i = 0; i < 50; i++) {
    let pv = 0, dpv = 0;
    for (let t = 1; t <= n; t++) { pv += c / (1 + ytm) ** t; dpv -= t * c / (1 + ytm) ** (t + 1); }
    pv += fv / (1 + ytm) ** n; dpv -= n * fv / (1 + ytm) ** (n + 1);
    const diff = pv - p; if (Math.abs(diff) < 0.0001) break;
    ytm -= diff / dpv;
  }

  return { annualProfit, totalInvestment, capitalGain, totalReturn, currentYield, ytmPct: ytm * 100 };
}
