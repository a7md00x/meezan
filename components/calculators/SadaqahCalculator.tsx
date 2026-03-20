'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { calculateSadaqah } from '@/lib/formulas/sadaqah';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';
import { CalculatorField } from '@/components/ui/CalculatorField';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResultBox } from '@/components/ui/ResultBox';
import { Card } from '@/components/ui/Card';
import { useTranslation } from '@/hooks/useTranslation';
import { Heart, Scale, Utensils } from 'lucide-react';

interface SadaqahForm {
  kaffarahType: 'oath' | 'zihar' | 'fast';
  dailyMealCost: number;
  missedFasts: number;
  mealsPerDay: number;
  fidyaPerFast: number;
  monthlyIncome: number;
  charityGoalPct: number;
}

export function SadaqahCalculator() {
  const { t } = useTranslation();
  const [result, setResult] = useState<ReturnType<typeof calculateSadaqah> | null>(null);

  const form = useForm<SadaqahForm>({
    defaultValues: {
      kaffarahType: 'oath',
      dailyMealCost: 8,
      mealsPerDay: 2, 
      missedFasts: 0,
      fidyaPerFast: 15, 
      monthlyIncome: 4000,
      charityGoalPct: 2.5,
    },
  });

  const onSubmit = (values: SadaqahForm) => {
    setResult(calculateSadaqah(values));
  };
  
  return (
    <CalculatorShell
       calculatorId="sadaqah"
       title={t.sadaqah.title}
       arabicTitle="حساب الصدقة والكفارة"
       description={t.sadaqah.subtitle}
       methodologyHref="/methodology/sadaqah"
       sources={['Islamic jurisprudence on Expiation', 'Quran 5:89 (Oaths)']}
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 mt-8">
        
        {/* Kaffarah */}
        <div className="space-y-6">
            <SectionHeader 
               title="Expiation (Kaffarah)" 
               arabicTitle="الكفارة"
               icon={<Scale className="w-5 h-5" />}
               sectionNumber={1}
               totalSections={3}
               description="Kaffarah is required for specific violations such as broken oaths or intentional fast breaks."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <div className="col-span-1 md:col-span-2">
                    <CalculatorField 
                       id="kaffarahType" name="kaffarahType" type="select"
                       label="Reason for Expiation" labelAr="سبب الكفارة"
                       tooltip="Each type has a specific number of people to feed per Islamic law. Oath: 10 people. Fast/Zihar: 60 people."
                       options={[
                         { value: "oath", label: "Broken Oath (Feed 10 people)" },
                         { value: "fast", label: "Intentional fast break (Feed 60 people)" },
                         { value: "zihar", label: "Zihar (Feed 60 people)" }
                       ]}
                       control={form.control}
                    />
                </div>
                <CalculatorField 
                   id="dailyMealCost" name="dailyMealCost" type="currency" prefix="$"
                   label={t.sadaqah.mealCost} labelAr="تكلفة الوجبة"
                   tooltip="The average cost of a simple meal in your locality. This will be doubled for two meals per person."
                   placeholder="e.g. 8"
                   control={form.control}
                />
            </div>
        </div>

        {/* Fidya */}
        <div className="space-y-6">
            <SectionHeader 
               title="Missed Fasts (Fidya)" 
               arabicTitle="الفدية"
               icon={<Utensils className="w-5 h-5" />}
               sectionNumber={2}
               totalSections={3}
               description="Fidya is due for fasts missed with a valid reason (e.g. chronic illness, old age) by those unable to make them up."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="missedFasts" name="missedFasts" type="number"
                   label={t.sadaqah.missedFasts} labelAr="عدد الأيام"
                   tooltip="The total number of fasts missed that require Fidya compensation."
                   placeholder="e.g. 30"
                   control={form.control}
                />
                <CalculatorField 
                   id="fidyaPerFast" name="fidyaPerFast" type="currency" prefix="$"
                   label="Fidya Cost per Fast" labelAr="تكلفة فدية اليوم"
                   tooltip="The cost of feeding one person for each missed fast."
                   placeholder="e.g. 15"
                   control={form.control}
                />
            </div>
        </div>
        
        {/* Voluntary Sadaqah Planner */}
        <div className="space-y-6">
            <SectionHeader 
               title="Voluntary Charity Goal" 
               arabicTitle="الصدقة التطوعية"
               icon={<Heart className="w-5 h-5" />}
               sectionNumber={3}
               totalSections={3}
               description="Establish a regular giving habit based on your monthly income goals."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface p-6 md:p-8 rounded-2xl border border-emerald-800 shadow-sm relative overflow-visible">
                <CalculatorField 
                   id="monthlyIncome" name="monthlyIncome" type="currency" prefix="$"
                   label={t.sadaqah.monthlyIncome} labelAr="الدخل الشهري"
                   tooltip="Your total net monthly income after taxes."
                   placeholder="e.g. 4000"
                   control={form.control}
                />
                <CalculatorField 
                   id="charityGoalPct" name="charityGoalPct" type="percent" suffix="%"
                   label={t.sadaqah.charityGoal} labelAr="هدف الصدقة"
                   tooltip="The percentage of your monthly income you wish to allocate to voluntary charity."
                   placeholder="e.g. 2.5"
                   control={form.control}
                />
            </div>
        </div>

        <button 
           type="submit" 
           className="w-full text-xl h-16 rounded-xl font-semibold bg-gold-500 text-bg hover:bg-gold-400 hover:scale-[1.01] shadow-lg transition-all"
        >
           Calculate Totals
        </button>
      </form>

      {result && (
         <div className="pt-8 space-y-8" id="results">
             <ResultBox 
                title="Total Kaffarah & Fidya Due"
                amount={result.kaffarahAmount + result.fidyaAmount}
                isPositive={false}
                currencyPrefix="$ "
                statusText="Obligatory feeding obligations that must be dispersed"
             >
                 <div className="space-y-2 text-sm mt-4">
                    <div className="flex justify-between py-1 border-b border-emerald-700/50">
                        <span className="text-text-muted">Expiation (Feeding {result.kaffarahPersons} people)</span>
                        <span className="font-mono">$ {(result.kaffarahAmount).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-emerald-700/50">
                        <span className="text-text-muted">Missed Fast Fidya</span>
                        <span className="font-mono">$ {(result.fidyaAmount).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                    </div>
                 </div>
             </ResultBox>

             <Card className="p-8 border-gold-500/30 bg-emerald-900/40 shadow-xl border-l-4 border-l-gold-500">
                <h3 className="font-display font-semibold text-2xl text-gold-400 mb-6 flex items-center gap-3">
                   <Heart className="w-6 h-6" />
                   Voluntary Charity Planner
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-emerald-950/40 p-5 rounded-xl border border-emerald-800/50">
                        <div className="text-sm text-text-muted mb-2 uppercase tracking-wider font-semibold">Monthly Goal</div>
                        <div className="font-mono text-3xl font-bold text-text">$ {result.monthlyGoal.toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                    </div>
                    <div className="bg-emerald-950/40 p-5 rounded-xl border border-emerald-800/50">
                        <div className="text-sm text-text-muted mb-2 uppercase tracking-wider font-semibold">Annual Total</div>
                        <div className="font-mono text-3xl font-bold text-text">$ {result.annualGoal.toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                    </div>
                </div>
                <p className="mt-6 text-sm text-emerald-100/70 italic leading-relaxed">
                   "The most beloved of deeds to Allah are those that are most consistent, even if they are small." (Sahih Bukhari)
                </p>
             </Card>
         </div>
      )}
    </CalculatorShell>
  );
}
