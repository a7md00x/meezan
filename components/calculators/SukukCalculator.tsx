'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { calculateSukukYield } from '@/lib/formulas/sukuk';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { CalculatorField } from '@/components/ui/CalculatorField';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResultBox } from '@/components/ui/ResultBox';
import { useTranslation } from '@/hooks/useTranslation';
import { BarChart3 } from 'lucide-react';

interface SukukForm {
  faceValue: number;
  purchasePrice: number;
  annualProfitRatePct: number;
  maturityYears: number;
  units: number;
}

export function SukukCalculator() {
  const { t } = useTranslation();
  const [result, setResult] = useState<ReturnType<typeof calculateSukukYield> | null>(null);

  const form = useForm<SukukForm>({
    defaultValues: {
      faceValue: 1000,
      purchasePrice: 950,
      annualProfitRatePct: 5.5,
      maturityYears: 5,
      units: 10,
    },
  });

  const onSubmit = (values: SukukForm) => {
    setResult(calculateSukukYield(values));
  };
  
  return (
    <CalculatorShell
       calculatorId="sukuk"
       title={t.sukuk.title}
       arabicTitle="حساب الصكوك"
       description={t.sukuk.subtitle}
       methodologyHref="/methodology/sukuk"
       sources={['AAOIFI Standard No. 17', 'Islamic Financial Benchmarks']}
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 mt-8">
        <div className="space-y-6">
            <SectionHeader 
               title="Sukuk Pricing Details" 
               arabicTitle="تفاصيل تسعير الصكوك"
               icon={<BarChart3 className="w-5 h-5" />}
               sectionNumber={1}
               totalSections={1}
               description="Sukuk returns are derived from underlying assets. Enter the face value, purchase price, and profit rate to calculate yields."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="faceValue" name="faceValue" type="currency" prefix="$"
                   label={t.sukuk.faceValue} labelAr="القيمة الاسمية"
                   tooltip="The principal value of the sukuk unit as stated on the certificate."
                   placeholder="e.g. 1000"
                   control={form.control}
                />
                <CalculatorField 
                   id="purchasePrice" name="purchasePrice" type="currency" prefix="$"
                   label={t.sukuk.purchasePrice} labelAr="سعر الشراء"
                   tooltip="The actual price you paid for each sukuk unit in the secondary market."
                   placeholder="e.g. 950"
                   control={form.control}
                />
                <CalculatorField 
                   id="annualProfitRatePct" name="annualProfitRatePct" type="percent" suffix="%"
                   label={t.sukuk.profitRate} labelAr="نسبة الربح السنوي"
                   tooltip="The annual profit share (coupon) paid by the sukuk issuer."
                   placeholder="e.g. 5.5"
                   control={form.control}
                />
                <CalculatorField 
                   id="maturityYears" name="maturityYears" type="number" suffix="years"
                   label={t.sukuk.yearsToMaturity} labelAr="سنوات الاستحقاق"
                   tooltip="The remaining duration until the sukuk reaches maturity and the face value is returned."
                   placeholder="e.g. 5"
                   control={form.control}
                />
                <div className="col-span-1 md:col-span-2 md:w-1/2 md:pr-3">
                    <CalculatorField 
                       id="units" name="units" type="number"
                       label="Number of Units Purchased" labelAr="عدد الوحدات"
                       tooltip="The total quantity of sukuk certificates you hold."
                       placeholder="e.g. 10"
                       control={form.control}
                    />
                </div>
            </div>
        </div>

        <button 
           type="submit" 
           className="w-full text-xl h-16 rounded-xl font-semibold bg-gold-500 text-bg hover:bg-gold-400 hover:scale-[1.01] shadow-lg transition-all"
        >
           Calculate Yields
        </button>
      </form>

      {result && (
         <div className="pt-8 space-y-8" id="results">
             <ResultBox 
                title={t.sukuk.yieldToMaturity}
                amount={result.ytmPct}
                isPositive={true}
                currencyPrefix=""
                statusText={`Current Yield: ${(result.currentYield).toFixed(2)}%`}
             >
                 <div className="space-y-4">
                     <div className="space-y-2 text-sm mt-4">
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">Total Initial Investment</span>
                            <span className="font-mono">$ {(result.totalInvestment).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-emerald-400">Total Profit Payments Received</span>
                            <span className="font-mono text-emerald-400">+$ {(result.annualProfit * form.watch('maturityYears')).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className={result.capitalGain >= 0 ? "text-emerald-400" : "text-error"}>
                                {t.sukuk.capitalGain}
                            </span>
                            <span className={`font-mono ${result.capitalGain >= 0 ? "text-emerald-400" : "text-error"}`}>
                                {result.capitalGain >= 0 ? '+' : ''}$ {(result.capitalGain).toLocaleString(undefined, {maximumFractionDigits: 2})}
                            </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-gold-400 font-semibold text-lg">Total Absolute Return</span>
                            <span className="font-mono font-bold text-gold-400 text-lg">$ {(result.totalReturn).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                     </div>
                 </div>
             </ResultBox>
         </div>
      )}
    </CalculatorShell>
  );
}
