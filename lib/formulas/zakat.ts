export interface ZakatInputs {
  cashInHand: number;
  bankBalance: number;
  goldWeightGrams: number;
  goldKarat: 24 | 22 | 21 | 18 | 14 | 9;
  goldPricePerGram: number;
  silverWeightGrams: number;
  silverPricePerGram: number;
  goldValueDirect: number;    // if user enters $ value directly
  silverValueDirect: number;
  stocks: number;
  stockIntent: 'trading' | 'investment';
  businessInventory: number;
  receivables: number;
  rentalIncome: number;
  otherAssets: number;
  debts: number;
  nisabSource: 'gold' | 'silver';  // school preference
  goldPriceForNisab: number;
  silverPriceForNisab: number;
  schoolOfThought: 'hanafi' | 'maliki' | 'shafii' | 'hanbali';
  jewelryExempt: boolean;  // set by school: false=Hanafi, true=others
  hawlConfirmed: boolean;
  currency: string;
}

export interface ZakatResult {
  error?: string;
  zakatDue?: boolean;
  zakatAmount?: number;
  zakatAmountHijriAdjusted?: number;
  netWealth?: number;
  totalAssets?: number;
  totalDebts?: number;
  nisabThreshold?: number;
  nisabGold?: number;
  nisabSilver?: number;
  monthlyEquivalent?: number;
  breakdown?: {
    cash: number;
    gold: number;
    silver: number;
    stocks: number;
    business: number;
    receivables: number;
    rental: number;
    other: number;
  };
}


export function calculateZakat(inputs: ZakatInputs): ZakatResult {
  if (!inputs.hawlConfirmed) return { error: 'HAWL_NOT_CONFIRMED' };

  const pureGold = inputs.goldWeightGrams * (inputs.goldKarat / 24);
  const goldValue = inputs.jewelryExempt ? 0 : (pureGold * inputs.goldPricePerGram) + inputs.goldValueDirect;
  const silverValue = (inputs.silverWeightGrams * inputs.silverPricePerGram) + inputs.silverValueDirect;
  const zakatableStocks = inputs.stockIntent === 'trading'
    ? inputs.stocks
    : inputs.stocks * 0.30; // 30% liquid asset approximation for long-term investments

  const totalAssets = inputs.cashInHand + inputs.bankBalance + goldValue + silverValue
    + zakatableStocks + inputs.businessInventory + inputs.receivables
    + inputs.rentalIncome + inputs.otherAssets;

  const nisabGold   = 85 * inputs.goldPriceForNisab;
  const nisabSilver = 595 * inputs.silverPriceForNisab;
  const nisabThreshold = inputs.nisabSource === 'gold' ? nisabGold : nisabSilver;

  const netWealth = Math.max(0, totalAssets - inputs.debts);
  const zakatDue  = netWealth >= nisabThreshold;
  const zakatAmount = zakatDue ? netWealth * 0.025 : 0;

  // Hijri calendar adjustment note
  const hijriAdjustedRate = 0.025 * (365 / 354);

  return {
    zakatDue,
    zakatAmount,
    zakatAmountHijriAdjusted: zakatDue ? netWealth * hijriAdjustedRate : 0,
    netWealth,
    totalAssets,
    totalDebts: inputs.debts,
    nisabThreshold,
    nisabGold,
    nisabSilver,
    monthlyEquivalent: zakatAmount / 12,
    breakdown: {
      cash: inputs.cashInHand + inputs.bankBalance,
      gold: goldValue,
      silver: silverValue,
      stocks: zakatableStocks,
      business: inputs.businessInventory,
      receivables: inputs.receivables,
      rental: inputs.rentalIncome,
      other: inputs.otherAssets,
    }
  };
}
