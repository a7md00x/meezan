export const NISAB_GOLD_GRAMS   = 85;     // 85g pure 24K gold
export const NISAB_SILVER_GRAMS = 595;    // 595g pure silver
export const GRAM_PER_TOLA      = 11.664; // 1 tola = 11.664g

export function calculateNisab(goldPerGram: number, silverPerGram: number, currency: string, exchangeRate: number) {
  const goldNisabUSD   = NISAB_GOLD_GRAMS * goldPerGram;
  const silverNisabUSD = NISAB_SILVER_GRAMS * silverPerGram;
  return {
    goldNisab:        goldNisabUSD * exchangeRate,
    silverNisab:      silverNisabUSD * exchangeRate,
    goldNisabTola:    7.5 * GRAM_PER_TOLA * goldPerGram * exchangeRate,
    silverNisabTola:  52.5 * GRAM_PER_TOLA * silverPerGram * exchangeRate,
    currency,
    goldPerGram:      goldPerGram * exchangeRate,
    silverPerGram:    silverPerGram * exchangeRate,
    recommendedThreshold: silverNisabUSD * exchangeRate, // silver recommended (Qaradawi)
  };
}
