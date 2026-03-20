'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { calculateIjara } from '@/lib/formulas/ijara';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { CalculatorField } from '@/components/ui/CalculatorField';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResultBox } from '@/components/ui/ResultBox';
import { useTranslation } from '@/hooks/useTranslation';
import { Key } from 'lucide-react';

interface IjaraForm {
  assetValue: number;
  annualRentalRatePct: number;
  leaseTermYears: number;
  residualValue: number;
  type: 'operating' | 'finance';
}

export function IjaraCalculator() {
  const { t } = useTranslation();
  const [result, setResult] = useState<ReturnType<typeof calculateIjara> | null>(null);

  const form = useForm<IjaraForm>({
    defaultValues: {
      assetValue: 50000,
      annualRentalRatePct: 7,
      leaseTermYears: 5,
      residualValue: 0,
      type: 'finance',
    },
  });

  const onSubmit = (values: IjaraForm) => {
    setResult(calculateIjara(values));
  };
  
  return (
    <CalculatorShell
       calculatorId="ijara"
       title={t.ijara.title}
       arabicTitle="حساب الإجارة"
       description={t.ijara.subtitle}
       methodologyHref="/methodology/ijara"
       sources={['AAOIFI Standard No. 9', 'Islamic Lease Standards']}
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 mt-8">
        <div className="space-y-6">
            <SectionHeader 
               title="Lease Details" 
               arabicTitle="تفاصيل التأجير"
               icon={<Key className="w-5 h-5" />}
               sectionNumber={1}
               totalSections={1}
               description="Specify the lease type and asset value. Ijara Muntahia Bittamleek is a lease ending with ownership transfer."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <div className="col-span-1 md:col-span-2">
                    <CalculatorField 
                       id="type" name="type" type="select"
                       label="Lease Type" labelAr="نوع الإجارة"
                       tooltip="Operating lease is a standard rental. Ijara Muntahia Bittamleek includes a promise to transfer ownership at the end."
                       options={[
                         { value: "finance", label: "Ijara Muntahia Bittamleek (Lease to Own)" },
                         { value: "operating", label: "Operating Ijara (Standard Lease)" }
                       ]}
                       control={form.control}
                    />
                </div>
                <CalculatorField 
                   id="assetValue" name="assetValue" type="currency" prefix="$"
                   label={t.ijara.assetValue} labelAr="قيمة الأصل"
                   tooltip="The total market value of the asset being leased."
                   placeholder="e.g. 50000"
                   control={form.control}
                />
                <CalculatorField 
                   id="residualValue" name="residualValue" type="currency" prefix="$"
                   label={t.ijara.residualValue} labelAr="القيمة المتبقية"
                   tooltip="The estimated value of the asset at the end of the lease term (buyout amount)."
                   placeholder="e.g. 0"
                   control={form.control}
                />
                <CalculatorField 
                   id="annualRentalRatePct" name="annualRentalRatePct" type="percent" suffix="%"
                   label={t.ijara.profitRate} labelAr="معدل الربح السنوي"
                   tooltip="The annual rental rate applied to the asset value."
                   placeholder="e.g. 7"
                   control={form.control}
                />
                <CalculatorField 
                   id="leaseTermYears" name="leaseTermYears" type="number" suffix="years"
                   label={t.ijara.leaseTerm} labelAr="مدة الإيجار"
                   tooltip="The total duration of the lease in years."
                   placeholder="e.g. 5"
                   control={form.control}
                />
            </div>
        </div>

        <button 
           type="submit" 
           className="w-full text-xl h-16 rounded-xl font-semibold bg-gold-500 text-bg hover:bg-gold-400 hover:scale-[1.01] shadow-lg transition-all"
        >
           Calculate Lease
        </button>
      </form>

      {result && (
         <div className="pt-8" id="results">
             <ResultBox 
                title={t.ijara.monthlyRent}
                amount={result.monthlyRent}
                isPositive={true}
                currencyPrefix="$ "
                statusText={`Annual Rent: $ ${result.annualRent.toLocaleString(undefined, {maximumFractionDigits: 2})}`}
             >
                 <div className="space-y-4">
                     <div className="space-y-2 text-sm mt-4">
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">{t.ijara.totalRent}</span>
                            <span className="font-mono">$ {(result.totalRent).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">Total Cost including Residual</span>
                            <span className="font-mono">$ {(result.totalCost).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        {form.watch('type') === 'finance' && (
                           <div className="flex justify-between py-1 border-b border-emerald-700/50">
                               <span className="text-text-muted">Avg. Depreciation per Year</span>
                               <span className="font-mono">$ {(result.depreciationPerYear).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                           </div>
                        )}
                        <div className="flex justify-between py-1 border-b border-emerald-700/50">
                            <span className="text-text-muted">Effective Annual Cost</span>
                            <span className="font-mono">$ {(result.effectiveAnnualCost).toLocaleString(undefined, {maximumFractionDigits: 2})}/yr</span>
                        </div>
                     </div>
                 </div>
             </ResultBox>
         </div>
      )}
    </CalculatorShell>
  );
}
