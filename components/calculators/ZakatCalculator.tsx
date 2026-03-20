'use client';

import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { calculateZakat, ZakatInputs, ZakatResult } from '@/lib/formulas/zakat';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { useMetalPricesStore } from '@/store/useCalculatorStore';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { CalculatorField } from '@/components/ui/CalculatorField';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResultBox } from '@/components/ui/ResultBox';
import { en, ar } from '@/i18n';
import { RefreshCw, Coins, HandCoins, Building2, Receipt, AlertTriangle } from 'lucide-react';

const formSchema = z.object({
  cashInHand: z.number().min(0).default(0),
  bankBalance: z.number().min(0).default(0),
  goldWeightGrams: z.number().min(0).default(0),
  goldKarat: z.union([z.literal(24), z.literal(22), z.literal(21), z.literal(18), z.literal(14), z.literal(9)]).default(24),
  silverWeightGrams: z.number().min(0).default(0),
  stocks: z.number().min(0).default(0),
  stockIntent: z.enum(['trading', 'investment']).default('trading'),
  businessInventory: z.number().min(0).default(0),
  receivables: z.number().min(0).default(0),
  rentalIncome: z.number().min(0).default(0),
  otherAssets: z.number().min(0).default(0),
  debts: z.number().min(0).default(0),
  hawlConfirmed: z.boolean().refine(val => val === true, {
    message: "Must confirm Hawl to calculate Zakat"
  }),
});

export function ZakatCalculator() {
  const { language, currency, schoolOfThought, setSchoolOfThought } = usePreferencesStore();
  const { goldPricePerGram, silverPricePerGram, setPrices } = useMetalPricesStore();
  const [result, setResult] = useState<ZakatResult | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [zakatDebtsError, setZakatDebtsError] = useState<string | null>(null);

  // Use the appropriate language dictionary
  const t = language === 'ar' ? ar : en;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      cashInHand: 0,
      bankBalance: 0,
      goldWeightGrams: 0,
      goldKarat: 24,
      silverWeightGrams: 0,
      stocks: 0,
      stockIntent: 'trading',
      businessInventory: 0,
      receivables: 0,
      rentalIncome: 0,
      otherAssets: 0,
      debts: 0,
      hawlConfirmed: false,
    },
  });

  const fetchPrices = async (force = false) => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/metal-prices${force ? '?refresh=true' : ''}`);
      const data = await res.json();
      if (!data.error) {
         setPrices(data.gold_per_gram, data.silver_per_gram, data.fetched_at);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (goldPricePerGram === 0) fetchPrices();
  }, []);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // School-specific settings
    const isJewelryExempt = schoolOfThought !== 'hanafi';
    const nisabSource = schoolOfThought === 'hanafi' ? 'silver' : 'gold';

    const inputs: ZakatInputs = {
      ...values,
      goldKarat: values.goldKarat as 24|22|21|18|14|9,
      goldPricePerGram,
      silverPricePerGram,
      goldValueDirect: 0,
      silverValueDirect: 0,
      nisabSource,
      goldPriceForNisab: goldPricePerGram,
      silverPriceForNisab: silverPricePerGram,
      schoolOfThought,
      jewelryExempt: isJewelryExempt,
      currency,
    };

    setZakatDebtsError(null);
    if (inputs.debts > (inputs.cashInHand + inputs.bankBalance + inputs.goldWeightGrams * goldPricePerGram + inputs.stocks)) {
       setZakatDebtsError(`Your total debts are exceptionally high compared to your assets. Double-check you haven't entered a full mortgage balance — only enter this year's installments.`);
    }

    setResult(calculateZakat(inputs));
  };
  
  return (
    <CalculatorShell
       calculatorId="zakat"
       title={t.zakat.title}
       arabicTitle={t.zakat.arabicName}
       description={t.zakat.subtitle}
       methodologyHref="/methodology/zakat"
       sources={['AAOIFI Standard No. 35', 'Al-Qaradawi — Fiqh al-Zakah']}
    >
      <div className="grid grid-cols-1 gap-6 md:gap-8">
         {/* Live Prices Badge */}
         <div className="bg-emerald-900/20 border border-emerald-800/50 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex items-center gap-4 text-sm">
                <div>
                   <span className="text-text-muted">Gold </span> 
                   <span className="font-mono text-gold-400">{(goldPricePerGram).toFixed(2)}/g</span>
                </div>
                <div className="w-px h-4 bg-emerald-700"></div>
                <div>
                   <span className="text-text-muted">Silver </span> 
                   <span className="font-mono text-silver-400 font-medium">{(silverPricePerGram).toFixed(2)}/g</span>
                </div>
             </div>
             <button 
                type="button"
                onClick={() => fetchPrices(true)} 
                className={`flex items-center text-sm font-medium ${isRefreshing ? 'text-emerald-500' : 'text-text-muted hover:text-gold-400'} transition-colors`}
             >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} /> 
                Live Market
             </button>
         </div>

         {/* School of Thought Selector */}
         <div className="bg-surface border-2 border-emerald-800 rounded-2xl p-6 shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div>
                   <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-1">School of Thought</h3>
                   <span className="text-xs font-arabic text-text-muted">المذهب الفقهي</span>
                   <p className="text-sm text-text-muted mt-2">Your school affects gold jewelry and Nisab calculation.</p>
                </div>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                 {(['hanafi', 'maliki', 'shafii', 'hanbali'] as const).map(school => (
                    <button
                       type="button"
                       key={school}
                       onClick={() => setSchoolOfThought(school)}
                       className={`flex-1 min-w-[80px] text-sm py-2 px-3 rounded-sm transition-all text-center capitalize ${
                         schoolOfThought === school 
                           ? 'bg-emerald-600 font-semibold text-gold-100 shadow-md transform scale-[1.02]' 
                           : 'bg-emerald-900/30 border border-emerald-800/50 text-text-muted hover:text-text hover:bg-emerald-800/80 hover:border-emerald-600'
                       }`}
                    >
                       {school} {schoolOfThought === school && '✓'}
                    </button>
                 ))}
             </div>
             <div className="mt-4 pt-4 border-t border-emerald-800/50 text-sm text-emerald-100/90 flex items-start bg-emerald-900/20 p-3 rounded-lg">
                <span className="text-emerald-400 font-bold mr-2">✓</span>
                {schoolOfThought === 'hanafi' ? (
                    <span>Hanafi selected: Gold jewelry is zakatable · Silver Nisab standard applied</span>
                ) : (
                    <span>{schoolOfThought.charAt(0).toUpperCase() + schoolOfThought.slice(1)} selected: Gold jewelry in regular use is exempt · Gold Nisab standard applied</span>
                )}
             </div>
         </div>
      </div>
      
      {/* Main Form */}
      <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-10 mt-8">
          
        <div className="space-y-6">
            <SectionHeader 
               title="Liquid Assets" 
               arabicTitle="الأصول السائلة"
               icon={<Coins className="w-5 h-5" />}
               sectionNumber={1}
               totalSections={4}
               description="Count all cash you own freely. Do not include money held in trust for others, but do include your proportional share of joint accounts."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="cashInHand" name="cashInHand" type="currency" prefix={currency || '$'}
                   label={t.zakat.fields.cashInHand} labelAr="نقد في اليد"
                   tooltip="Include physical cash at home, in your wallet, or in a safe. Do not include money you have mentally earmarked for an immediate bill — only liquid cash you freely own."
                   placeholder="e.g. 500"
                   control={form.control}
                />
                <CalculatorField 
                   id="bankBalance" name="bankBalance" type="currency" prefix={currency || '$'}
                   label={t.zakat.fields.bankBalance} labelAr="رصيد البنك"
                   tooltip="All savings accounts, current accounts, and fixed deposits. Include fixed deposits even if locked — you still legally own that money."
                   commonMistake="Fixed deposits count even if you can't access them until maturity. The money is still yours."
                   placeholder="e.g. 15000"
                   control={form.control}
                />
            </div>
        </div>

        <div className="space-y-6">
            <SectionHeader 
               title="Gold & Silver" 
               arabicTitle="الذهب والفضة"
               icon={<HandCoins className="w-5 h-5" />}
               sectionNumber={2}
               totalSections={4}
               description="Enter all gold and silver you own. Weight and purity both matter — the calculator converts to pure gold equivalent."
               tip="Unsure of your gold's weight? Most jewelers will weigh it free of charge."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="goldWeightGrams" name="goldWeightGrams" type="number" suffix="g"
                   label={t.zakat.fields.goldGrams} labelAr="جرامات الذهب"
                   tooltip="Weigh all gold items together or separately. If you have a receipt showing gram weight, use that."
                   placeholder="e.g. 85"
                   control={form.control}
                />
                <CalculatorField 
                   id="goldKarat" name="goldKarat" type="select"
                   label={t.zakat.fields.goldKarat} labelAr="عيار الذهب"
                   tooltip="Karat measures gold purity. 24K is pure gold. 22K is 91.7% pure. 18K is 75% pure. You can find the karat stamped on most gold jewelry."
                   commonMistake="Entering weight without karat would apply the calculation to pure gold — which overstates your Zakat if your jewelry is 18K or 22K."
                   warning="Check for a stamp. If unsure, 18K is the safest conservative estimate for typical Western jewelry, 22K for South Asian."
                   options={[
                     { value: 24, label: "24k (Pure Gold)" },
                     { value: 22, label: "22k (91.6% Pure)" },
                     { value: 21, label: "21k (87.5% Pure)" },
                     { value: 18, label: "18k (75.0% Pure)" },
                     { value: 14, label: "14k (58.3% Pure)" },
                   ]}
                   control={form.control}
                />
                
                {schoolOfThought !== 'hanafi' && form.watch('goldWeightGrams') > 0 && (
                    <div className="col-span-1 md:col-span-2 bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 mt-2">
                        <label className="flex items-start gap-3 cursor-pointer">
                            <input 
                               type="checkbox" 
                               className="mt-1 w-5 h-5 rounded border-amber-600 bg-amber-900/50 focus:ring-amber-500 checked:bg-amber-500 text-amber-500"
                               defaultChecked={true} // In Shafi/Maliki/Hanbali, default assume it's jewelry 
                            />
                            <div>
                                <span className="font-semibold text-amber-500 block">Is this gold jewelry used for regular personal wear?</span>
                                <p className="text-sm text-amber-200/80 mt-1 leading-relaxed">
                                    Per the {schoolOfThought.charAt(0).toUpperCase().concat(schoolOfThought.slice(1))} school, gold worn regularly as jewelry is exempt from Zakat. Gold stored, held as investment, or not in regular personal use remains zakatable.
                                </p>
                            </div>
                        </label>
                    </div>
                )}

                <CalculatorField 
                   id="silverWeightGrams" name="silverWeightGrams" type="number" suffix="g"
                   label={t.zakat.fields.silverGrams} labelAr="جرامات الفضة"
                   tooltip="Most silver items are 925 sterling (92.5% pure) or 999 (99.9% pure). The calculator applies the full weight for simplicity, which is the accepted scholarly practice."
                   placeholder="e.g. 200"
                   control={form.control}
                />
            </div>
        </div>
        
        <div className="space-y-6">
            <SectionHeader 
               title="Investments & Business" 
               arabicTitle="الاستثمارات والتجارة"
               icon={<Building2 className="w-5 h-5" />}
               sectionNumber={3}
               totalSections={4}
               description="Include stocks, business inventory, and money owed to you. For stocks, your intent matters (trading vs holding)."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                 <CalculatorField 
                   id="stockIntent" name="stockIntent" type="select"
                   label={t.zakat.fields.stockIntent} labelAr="نية الأسهم"
                   tooltip="For shares you trade actively, the full market value is zakatable. For long-term investments, scholars (including Qaradawi) accept 30% of market value as a standard approximation for the zakatable portion of the company."
                   options={[
                     { value: "trading", label: "📈 Active Trading (100% Value)" },
                     { value: "investment", label: "🌱 Long-term Hold (30% Value)" }
                   ]}
                   control={form.control}
                />
                
                <CalculatorField 
                   id="stocks" name="stocks" type="currency" prefix={currency || '$'}
                   label={t.zakat.fields.stocks} labelAr="الأسهم"
                   tooltip="Total current market value of your portfolio. Using an Islamic fund? Some halal funds distribute Zakat on investors' behalf. Check your fund documentation before including this value."
                   placeholder="e.g. 25000"
                   control={form.control}
                />

                <CalculatorField 
                   id="businessInventory" name="businessInventory" type="currency" prefix={currency || '$'}
                   label={t.zakat.fields.businessInventory} labelAr="عروض التجارة"
                   tooltip="The current wholesale or cost value (not retail price) of goods you intend to sell."
                   placeholder="e.g. 5000"
                   control={form.control}
                />

                <CalculatorField 
                   id="rentalIncome" name="rentalIncome" type="currency" prefix={currency || '$'}
                   label={t.zakat.fields.rentalIncome} labelAr="إيرادات الإيجار"
                   tooltip="Only include net rental income you currently hold on your Zakat anniversary date. Do not include the value of the property itself, and do not include income you have already spent."
                   placeholder="e.g. 1200"
                   control={form.control}
                />

                <CalculatorField 
                   id="receivables" name="receivables" type="currency" prefix={currency || '$'}
                   label="Money Owed To You" labelAr="ديون لك"
                   tooltip="Only include money owed to you that you are highly confident will be repaid. If it is a bad debt, do not pay Zakat until you actually receive it."
                   placeholder="e.g. 800"
                   control={form.control}
                />
            </div>
        </div>

        <div className="space-y-6">
            <SectionHeader 
               title="Debts & Deductions" 
               arabicTitle="الديون والخصومات"
               icon={<Receipt className="w-5 h-5" />}
               sectionNumber={4}
               totalSections={4}
               description="You may deduct debts due within the next 12 months. This section requires care to ensure you don't over-deduct."
            />
            <div className="bg-error/5 border border-error/30 p-6 md:p-8 rounded-2xl shadow-sm relative overflow-visible">
                
                <div className="mb-8 flex items-start bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-amber-200/90 leading-relaxed font-medium">
                    <AlertTriangle className="w-6 h-6 mr-3 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p>
                        <span className="text-amber-400 font-bold block mb-1">⚠ Critical Rule</span>
                        Only deduct debts due within the next 12 months. A 25-year mortgage does not allow you to deduct the full balance — only this year's payments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <CalculatorField 
                       id="debts" name="debts" type="currency" prefix={currency || '$'}
                       label={t.zakat.fields.debts} labelAr="الديون المستحقة"
                       tooltip="Mortgage (current year only), Car finance (current year only), Credit card balances you intend to pay, Personal loans (installments only), and immediate unpaid bills."
                       commonMistake="Deducting a full 30-year mortgage balance. You can only deduct the 12 months of payments coming up."
                       placeholder="e.g. 2400"
                       control={form.control}
                       error={zakatDebtsError || undefined}
                    />
                </div>
            </div>
        </div>

        {/* Hawl Confirmation */}
        <div className="flex items-start gap-4 p-6 border-2 border-emerald-700 bg-emerald-900/40 rounded-2xl shadow-inner mt-12">
            <input 
                type="checkbox" 
                id="hawl" 
                className="mt-1 w-6 h-6 shrink-0 rounded border-emerald-600 bg-emerald-900 focus:ring-gold-500 checked:bg-gold-500 cursor-pointer"
                {...form.register('hawlConfirmed')}
            />
            <div className="grid gap-1.5 flex-1">
               <label htmlFor="hawl" className="text-lg font-medium text-text cursor-pointer leading-snug flex items-center">
                  I confirm that one lunar year (Hawl) has passed since my wealth first reached the Nisab threshold.
               </label>
               <a href="/methodology/zakat#hawl" className="text-sm text-gold-500 hover:text-gold-400 w-max">
                  What is Hawl? →
               </a>
            </div>
        </div>

        {/* Live Nisab Reference pinned above calculate button */}
        <div className="border border-emerald-800/50 bg-bg/50 p-5 rounded-xl flex flex-col md:flex-row justify-between items-center text-sm gap-4">
            <div>
               <h4 className="font-semibold text-gold-400 mb-1">Nisab Threshold (Live)</h4>
               <p className="text-text-muted">Using: {schoolOfThought === 'hanafi' ? 'Silver standard' : 'Gold standard'} for the {schoolOfThought} school.</p>
            </div>
            <div className="text-right">
                <div className="font-mono text-lg text-gold-500 bg-emerald-950 px-3 py-1 rounded-md border border-emerald-800">
                    {currency} {((schoolOfThought === 'hanafi' ? silverPricePerGram : goldPricePerGram) * (schoolOfThought === 'hanafi' ? 595 : 85)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
            </div>
        </div>

        <button 
           type="submit" 
           className={`w-full text-xl h-16 rounded-xl font-semibold shadow-lg transition-all 
             ${!form.watch('hawlConfirmed') 
               ? 'bg-emerald-900 text-emerald-700 hover:bg-emerald-900 cursor-not-allowed border border-emerald-800' 
               : 'bg-gold-500 text-bg hover:bg-gold-400 hover:scale-[1.01]'}`}
           disabled={!form.watch('hawlConfirmed')}
        >
           {t.common.calculate}
        </button>
        
        {!form.watch('hawlConfirmed') && (
            <p className="text-center text-amber-500/80 text-sm mt-3 animate-pulse">
                Tick the Hawl confirmation above to continue — Zakat is only due after one complete lunar year.
            </p>
        )}
      </form>

      {/* Results Box display */}
      {result && result.error !== 'HAWL_NOT_CONFIRMED' && (
         <div className="pt-8" id="results">
             <ResultBox 
                title={result.zakatDue ? t.zakat.results.due : t.zakat.results.notDue}
                amount={result.zakatAmount || 0}
                isPositive={result.zakatDue}
                statusText={result.zakatDue ? t.zakat.results.rate : `Nisab threshold: ${currency} ${result.nisabThreshold?.toLocaleString(undefined, {maximumFractionDigits: 2})}`}
             >
                 {result.zakatDue && (
                     <div className="space-y-4">
                         <div className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-2">
                            {t.zakat.results.breakdown}
                         </div>
                         <div className="space-y-2 text-sm">
                             <div className="flex justify-between py-1 border-b border-emerald-700/50">
                                 <span className="text-text-muted">Total Eligible Assets</span>
                                 <span className="font-mono">{currency} {(result.totalAssets||0).toLocaleString()}</span>
                             </div>
                             <div className="flex justify-between py-1 border-b border-emerald-700/50">
                                 <span className="text-error/80">Total Deductions</span>
                                 <span className="font-mono text-error/80">-{currency} {(result.totalDebts||0).toLocaleString()}</span>
                             </div>
                             <div className="flex justify-between py-1 border-b border-emerald-700/50">
                                 <span className="font-medium">Net Zakatable Wealth</span>
                                 <span className="font-mono font-medium">{currency} {(result.netWealth||0).toLocaleString()}</span>
                             </div>
                             
                             <div className="mt-6 pt-4 border-t border-emerald-800/50">
                                <h4 className="text-xs uppercase tracking-wider text-text-muted mb-3 font-semibold">Asset Breakdown</h4>
                                 <ul className="space-y-2 text-text-muted text-sm">
                                    {result.breakdown && Object.entries(result.breakdown).map(([key, value], idx) => {
                                        if (value === 0) return null;
                                        const labels: Record<string, string> = {
                                            cash: 'Cash & Bank',
                                            gold: 'Gold',
                                            silver: 'Silver',
                                            stocks: 'Stocks/Shares',
                                            business: 'Business Inventory',
                                            receivables: 'Money Owed To You',
                                            rental: 'Rental Income',
                                            other: 'Other Assets'
                                        };
                                        return (
                                           <li key={idx} className="flex justify-between items-center bg-bg/30 px-3 py-2 rounded-md">
                                              <span>• {labels[key] || key}</span>
                                              <span className="font-mono text-gold-400">{currency} {value.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                                           </li>
                                        );
                                    })}
                                </ul>
                             </div>
                             
                             <div className="mt-6">
                                <p className="text-xs text-text-muted italic opacity-80">
                                   *Hijri-adjusted figure: {currency} {((result.zakatAmount ?? 0) * (365.25 / 354)).toLocaleString(undefined, {maximumFractionDigits: 2})} (2.577%). Standard is 2.5% — this is for reference only if you pay Zakat based on a solar (Gregorian) calendar year.
                                </p>
                             </div>
                         </div>
                     </div>
                 )}
              </ResultBox>
              
              {!result.zakatDue && (
                  <div className="mt-4 p-4 bg-emerald-900/40 border border-emerald-800/50 rounded-xl flex items-center justify-between border-l-4 border-l-gold-500">
                     <p className="text-sm text-emerald-100">Voluntary charity (Sadaqah) carries great reward even when Zakat is not obligatory.</p>
                     <a href="/calculator/sadaqah" className="text-sm text-gold-500 hover:text-gold-400 font-medium whitespace-nowrap ml-4">Open Sadaqah Calululator →</a>
                  </div>
              )}
          </div>
      )}

    </CalculatorShell>
  );
}
