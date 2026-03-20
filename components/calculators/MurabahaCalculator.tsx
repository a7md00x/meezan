'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { calculateMurabaha } from '@/lib/formulas/murabaha';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { CalculatorField } from '@/components/ui/CalculatorField';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResultBox } from '@/components/ui/ResultBox';
import { useTranslation } from '@/hooks/useTranslation';
import { Calculator } from 'lucide-react';

interface MurabahaForm {
  assetCost: number;
  profitRatePct: number;
  termMonths: number;
  downPayment: number;
}

export function MurabahaCalculator() {
  const { t } = useTranslation();
  const [result, setResult] = useState<ReturnType<typeof calculateMurabaha> | null>(null);

  const form = useForm<MurabahaForm>({
    defaultValues: {
      assetCost: 10000,
      profitRatePct: 5,
      termMonths: 36,
      downPayment: 2000,
    },
  });

  const onSubmit = (values: MurabahaForm) => {
    setResult(calculateMurabaha(values));
  };
  
  return (
    <CalculatorShell
       calculatorId="murabaha"
       title={t.murabaha.title}
       arabicTitle="حساب المرابحة"
       description={t.murabaha.subtitle}
       methodologyHref="/methodology/murabaha"
       sources={['AAOIFI Standard No. 8', 'IFRS 15 Adaptation']}
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 mt-8">
        <div className="space-y-6">
            <SectionHeader 
               title="Financing Details" 
               arabicTitle="تفاصيل التمويل"
               icon={<Calculator className="w-5 h-5" />}
               sectionNumber={1}
               totalSections={1}
               description="Enter the asset cost and your desired financing terms. Murabaha is a cost-plus profit arrangement."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="assetCost" name="assetCost" type="currency" prefix="$"
                   label={t.murabaha.assetCost} labelAr="تكلفة الأصل"
                   tooltip="The total purchase price of the asset (e.g., car, equipment) before any down payment."
                   placeholder="e.g. 10000"
                   control={form.control}
                />
                <CalculatorField 
                   id="downPayment" name="downPayment" type="currency" prefix="$"
                   label={t.murabaha.downPayment} labelAr="الدفعة المقدمة"
                   tooltip="The amount you are paying upfront from your own funds."
                   placeholder="e.g. 2000"
                   control={form.control}
                />
                <CalculatorField 
                   id="profitRatePct" name="profitRatePct" type="percent" suffix="%"
                   label={t.murabaha.profitRate} labelAr="نسبة الربح"
                   tooltip="The annual profit rate agreed upon with the financier."
                   placeholder="e.g. 5"
                   control={form.control}
                />
                <CalculatorField 
                   id="termMonths" name="termMonths" type="number" suffix="months"
                   label={t.murabaha.financingTerm} labelAr="مدة التمويل"
                   tooltip="The total duration of the financing arrangement in months."
                   placeholder="e.g. 36"
                   control={form.control}
                />
            </div>
        </div>

        <button 
           type="submit" 
           className="w-full text-xl h-16 rounded-xl font-semibold bg-gold-500 text-bg hover:bg-gold-400 hover:scale-[1.01] shadow-lg transition-all"
        >
           Calculate Financing
        </button>
      </form>

      {result && (
         <div className="pt-8" id="results">
             <ResultBox 
                title={t.murabaha.monthlyInstallment}
                amount={result.installment}
                isPositive={true}
                currencyPrefix="$ "
                statusText={`Total Sale Price: $ ${result.salePrice.toLocaleString(undefined, {maximumFractionDigits: 2})}`}
             >
                 <div className="space-y-4">
                     <div className="space-y-2 text-sm mt-4">
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">Total Financed Amount</span>
                            <span className="font-mono">$ {(result.financed).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">{t.murabaha.totalProfit}</span>
                            <span className="font-mono">$ {(result.profitAmount).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">Effective Cost Ratio</span>
                            <span className="font-mono">{(result.effectiveCostRatio).toFixed(3)}x</span>
                        </div>
                     </div>
                 </div>
             </ResultBox>
         </div>
      )}
    </CalculatorShell>
  );
}
