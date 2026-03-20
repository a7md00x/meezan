export function calculateMusharaka(inputs: {
  totalValue: number;
  clientContribution: number;
  annualProfitRatePct: number;
  clientProfitSharePct: number;
  termYears: number;
  type: 'fixed' | 'diminishing';
}) {
  const bankContribution  = inputs.totalValue - inputs.clientContribution;
  const bankSharePct      = bankContribution / inputs.totalValue;
  const clientSharePct    = inputs.clientContribution / inputs.totalValue;
  const bankProfitSharePct = 1 - (inputs.clientProfitSharePct / 100);
  const totalAnnualProfit  = inputs.totalValue * (inputs.annualProfitRatePct / 100);
  const clientAnnualProfit = totalAnnualProfit * (inputs.clientProfitSharePct / 100);
  const bankAnnualProfit   = totalAnnualProfit * bankProfitSharePct;
  const clientROI          = inputs.clientContribution > 0
    ? (clientAnnualProfit / inputs.clientContribution) * 100 : 0;

  // Diminishing Musharaka: bank share reduces each year
  const diminishingSchedule = inputs.type === 'diminishing'
    ? Array.from({ length: inputs.termYears }, (_, y) => {
        const remainingBankShare = bankContribution - (bankContribution / inputs.termYears) * y;
        const yearRent = remainingBankShare * (inputs.annualProfitRatePct / 100);
        const buyout   = bankContribution / inputs.termYears;
        return { year: y + 1, remainingBankShare, yearRent, buyout, totalPayment: yearRent + buyout };
      })
    : [];

  return { bankContribution, bankSharePct, clientSharePct, totalAnnualProfit,
           clientAnnualProfit, bankAnnualProfit, clientROI, diminishingSchedule };
}
