'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

export function OnboardingOverlay() {
  const [step, setStep] = React.useState(0);
  const [isDismissed, setIsDismissed] = React.useState(true); // Default hidden

  // Only show if not previously onboarded
  React.useEffect(() => {
    const hasOnboarded = localStorage.getItem('meezan_global_onboarded') === 'true';
    if (!hasOnboarded) {
      setIsDismissed(false);
      setStep(1);
    }
  }, []);

  const completeOnboarding = () => {
     localStorage.setItem('meezan_global_onboarded', 'true');
     setIsDismissed(true);
  };

  if (isDismissed) return null;

  return (
      <AnimatePresence>
          <motion.div
             className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg/90 backdrop-blur-md"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
          >
              <div className="bg-surface border border-emerald-700/50 shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden relative">
                 {/* Progress Bar */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-emerald-900/50">
                    <motion.div 
                       className="h-full bg-gold-500" 
                       initial={{ width: '33%' }}
                       animate={{ width: `${(step / 3) * 100}%` }}
                    />
                 </div>

                 {/* Step 1: Welcome & Disclaimers */}
                 {step === 1 && (
                     <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                        className="p-8 pb-6 flex flex-col items-center text-center space-y-6"
                     >
                         <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 mb-2">
                             <BookOpen className="w-8 h-8" />
                         </div>
                         <div>
                             {/* Reem Kufi — Basmala in geometric Kufic */}
                             <p className="font-arabic-decorative text-xl text-gold-500/70 mb-2">بسم الله الرحمن الرحيم</p>
                             <h2 className="text-2xl font-display font-semibold text-gold-400 mb-4">Welcome to Meezan</h2>
                             <p className="text-text-muted leading-relaxed">
                                Each calculator is built on verified Islamic finance sources. Every formula is fully documented at <b className="text-emerald-400 font-medium">/methodology</b>.
                             </p>
                         </div>
                         
                         <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl text-sm text-amber-200/90 w-full mt-4">
                             <AlertTriangle className="w-5 h-5 mx-auto mb-2 text-amber-500" />
                             Results are estimates — not formal fatwas. Always consult a scholar for personal rulings.
                         </div>

                         <div className="w-full grid grid-cols-2 gap-3 pt-4">
                             <Button variant="ghost" onClick={completeOnboarding}>Skip</Button>
                             <Button onClick={() => setStep(2)}>Next →</Button>
                         </div>
                     </motion.div>
                 )}

                 {/* Step 2: How UI works */}
                 {step === 2 && (
                     <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                        className="p-8 pb-6 flex flex-col items-center text-center space-y-6"
                     >
                         <div>
                             <h2 className="text-2xl font-display font-semibold text-gold-400 mb-4">How it works</h2>
                             <p className="text-text-muted leading-relaxed mb-8">
                                We designed this to prevent common calculation errors.
                             </p>
                             
                             <div className="space-y-4 text-left w-full mx-auto">
                                 <div className="flex items-center bg-bg/50 border border-emerald-800/30 p-3 rounded-lg">
                                     <div className="bg-emerald-800 text-gold-400 p-1.5 rounded-full mr-4 shadow-sm border border-emerald-700/50">
                                         <span className="font-bold font-mono px-1">?</span>
                                     </div>
                                     <span className="text-sm font-medium">Tap blue [?] icons to explain any field</span>
                                 </div>
                                 <div className="flex items-center bg-amber-500/5 border border-amber-500/10 p-3 rounded-lg">
                                     <AlertTriangle className="w-5 h-5 text-amber-500 mr-4 flex-shrink-0" />
                                     <span className="text-sm font-medium">Yellow warnings flag common mistakes</span>
                                 </div>
                                 <div className="flex items-center bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-lg">
                                     <div className="w-2 h-2 rounded-full bg-emerald-500 mr-[22px] ml-1.5" />
                                     <span className="text-sm font-medium">Green badges show live auto-filled prices</span>
                                 </div>
                             </div>
                         </div>
                         
                         <div className="w-full grid grid-cols-2 gap-3 pt-4">
                             <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                             <Button onClick={() => setStep(3)}>Next →</Button>
                         </div>
                     </motion.div>
                 )}

                 {/* Step 3: Privacy */}
                 {step === 3 && (
                     <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                        className="p-8 pb-6 flex flex-col items-center text-center space-y-6"
                     >
                         <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                             <ShieldCheck className="w-8 h-8" />
                         </div>
                         <div>
                             <h2 className="text-2xl font-display font-semibold text-gold-400 mb-4">Your Data Stays Private</h2>
                             <p className="text-text-muted leading-relaxed">
                                Absolutely <span className="text-emerald-400 font-semibold">nothing</span> you enter is saved to our servers.<br/>
                                All complex calculations run locally in your browser, and your financial data never leaves your device.
                             </p>
                         </div>
                         
                         <div className="w-full grid grid-cols-2 gap-3 pt-6">
                             <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                             <Button onClick={completeOnboarding} className="bg-gold-500 text-emerald-950 hover:bg-gold-400">Start Calculating</Button>
                         </div>
                     </motion.div>
                 )}
              </div>
          </motion.div>
      </AnimatePresence>
  );
}
