'use client';

import React, { useState, useEffect } from 'react';
import { calculateNisab } from '@/lib/formulas/nisab';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { useMetalPricesStore } from '@/store/useCalculatorStore';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ResultBox } from '@/components/ui/ResultBox';
import { InfoTooltip } from '@/components/ui/Tooltip';
import { useTranslation } from '@/hooks/useTranslation';
import { RefreshCw, Coins, TrendingUp } from 'lucide-react';

export function NisabCalculator() {
  const { language, currency } = usePreferencesStore();
  const { goldPricePerGram, silverPricePerGram, setPrices } = useMetalPricesStore();
  const { t } = useTranslation();
  const [exchangeRate, setExchangeRate] = useState(1);
  const [result, setResult] = useState<ReturnType<typeof calculateNisab> | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const [metalRes, ratesRes] = await Promise.all([
        fetch('/api/metal-prices'),
        fetch('/api/exchange-rates')
      ]);
      const metalData = await metalRes.json();
      const ratesData = await ratesRes.json();

      if (!metalData.error) {
        setPrices(metalData.gold_per_gram, metalData.silver_per_gram, metalData.fetched_at);
      }
      if (!ratesData.error && ratesData.rates && ratesData.rates[currency]) {
        setExchangeRate(ratesData.rates[currency]);
      } else if (currency === 'USD') {
        setExchangeRate(1);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currency]);

  useEffect(() => {
      if (goldPricePerGram > 0 && silverPricePerGram > 0) {
          setResult(calculateNisab(goldPricePerGram, silverPricePerGram, currency, exchangeRate));
      }
  }, [goldPricePerGram, silverPricePerGram, currency, exchangeRate]);

  return (
    <CalculatorShell
       calculatorId="nisab"
       title={t.nisab.title}
       arabicTitle="حساب النصاب"
       description={t.nisab.subtitle}
       methodologyHref="/methodology/nisab"
       sources={['LBMA London Spot Fix', 'OANDA Exchange Rates']}
    >
        <div className="space-y-10 mt-8">
            {/* Market Prices Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-display font-semibold text-emerald-100 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-gold-500" />
                        Live Market Prices
                    </h2>
                    <Button 
                       variant="ghost" 
                       size="sm" 
                       onClick={() => fetchData()} 
                       isLoading={isRefreshing}
                       className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900/40"
                    >
                        <RefreshCw className="w-4 h-4 mr-2" /> Refresh
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                    <Card className="p-6 bg-surface/40 border-emerald-800 flex items-center justify-between hover:border-gold-500/30 transition-colors group">
                        <div className="space-y-1">
                            <div className="text-sm text-text-muted flex items-center gap-1.5 font-medium">
                                <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                                Gold Price (24k)
                            </div>
                            <div className="text-2xl font-mono font-bold text-text group-hover:text-gold-400 transition-colors">
                                {currency} {(goldPricePerGram * exchangeRate).toFixed(2)}<span className="text-xs text-text-muted font-normal ml-1">/g</span>
                            </div>
                        </div>
                        <div className="p-3 rounded-full bg-gold-500/10 text-gold-500">
                            <Coins className="w-6 h-6" />
                        </div>
                    </Card>

                    <Card className="p-6 bg-surface/40 border-emerald-800 flex items-center justify-between hover:border-silver-400/30 transition-colors group">
                        <div className="space-y-1">
                            <div className="text-sm text-text-muted flex items-center gap-1.5 font-medium">
                                <div className="w-2 h-2 rounded-full bg-silver-400 animate-pulse" />
                                Silver Price
                            </div>
                            <div className="text-2xl font-mono font-bold text-text group-hover:text-silver-400 transition-colors">
                                {currency} {(silverPricePerGram * exchangeRate).toFixed(2)}<span className="text-xs text-text-muted font-normal ml-1">/g</span>
                            </div>
                        </div>
                        <div className="p-3 rounded-full bg-silver-400/10 text-silver-400">
                            <Coins className="w-6 h-6" />
                        </div>
                    </Card>
                </div>
            </div>

            {/* Threshold Results */}
            {result && (
                <div className="space-y-6">
                    <h2 className="text-xl font-display font-semibold text-emerald-100 flex items-center gap-2">
                        <Scale className="w-5 h-5 text-gold-500" />
                        Nisab Thresholds
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ResultBox 
                            title={(
                                <div className="flex items-center gap-2">
                                    {t.nisab.goldStandard}
                                    <InfoTooltip content={t.nisab.tooltips.goldStandard} />
                                </div>
                            )}
                            amount={result.goldNisab}
                            isPositive={true}
                            currencyPrefix={currency + ' '}
                            statusText="Primary standard (85g Gold)"
                        >
                            <div className="flex justify-between py-1 border-b border-emerald-700/50 text-sm">
                                <span className="text-text-muted">Equivalent in Tola (7.5)</span>
                                <span className="font-mono text-emerald-100">{currency} {(result.goldNisabTola).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                            </div>
                        </ResultBox>

                        <ResultBox 
                            title={(
                                <div className="flex items-center gap-2">
                                    {t.nisab.silverStandard}
                                    <InfoTooltip content={t.nisab.tooltips.silverStandard} />
                                </div>
                            )}
                            amount={result.silverNisab}
                            isPositive={true}
                            currencyPrefix={currency + ' '}
                            statusText="Conservative standard (595g Silver)"
                        >
                            <div className="flex justify-between py-1 border-b border-emerald-700/50 text-sm">
                                <span className="text-text-muted">Equivalent in Tola (52.5)</span>
                                <span className="font-mono text-emerald-100">{currency} {(result.silverNisabTola).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                            </div>
                        </ResultBox>
                    </div>

                    <div className="p-5 bg-emerald-950/30 border border-emerald-800 rounded-xl">
                        <p className="text-sm text-text-muted leading-relaxed italic">
                            Notice: Zakat becomes obligatory if your qualifying wealth remains above the Nisab for one lunar year (Hawl). While the Gold Nisab is the primary standard, many scholars recommend the Silver Nisab for modern currencies to ensure more benefit for recipients.
                        </p>
                    </div>
                </div>
            )}
        </div>
    </CalculatorShell>
  );
}

import { Scale } from 'lucide-react';
