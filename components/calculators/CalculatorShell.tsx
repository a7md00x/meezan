'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronRight, AlertTriangle, BookOpen, GraduationCap } from 'lucide-react';
import Link from 'next/link';

interface CalculatorShellProps {
  calculatorId: string;
  title: string;
  arabicTitle: string;
  description: string;
  methodologyHref: string;
  learnHref?: string;
  lastUpdated?: string;
  sources: string[];
  children: React.ReactNode;
}

export function CalculatorShell({
  calculatorId,
  title,
  arabicTitle,
  description,
  methodologyHref,
  learnHref,
  lastUpdated,
  sources,
  children
}: CalculatorShellProps) {
  const [isBeforeYouStartExpanded, setIsBeforeYouStartExpanded] = React.useState(true);

  // Load initial state from local storage and sync
  React.useEffect(() => {
    const key = `meezan_${calculatorId}_before_start_dismissed`;
    const isDismissed = localStorage.getItem(key) === 'true';
    if (isDismissed) {
      setIsBeforeYouStartExpanded(false);
    }
  }, [calculatorId]);

  // Provide a way for children to collapse the banner (via context or simple event bubbling listener in a real app)
  const handleInteract = () => {
     if (isBeforeYouStartExpanded) {
         setIsBeforeYouStartExpanded(false);
         localStorage.setItem(`meezan_${calculatorId}_before_start_dismissed`, 'true');
     }
  };

  return (
    <div 
        className="max-w-3xl mx-auto space-y-10 pb-40 w-full px-4 sm:px-6 md:px-8"
        onFocusCapture={handleInteract}
        onClickCapture={handleInteract}
    >
      {/* Shell Header */}
      <div className="text-center space-y-5 mb-12 mt-10 md:mt-14">
        {/* Reem Kufi — geometric Kufic for the small decorative Arabic label */}
        <h3 className="text-base md:text-lg font-arabic-decorative font-medium text-gold-500/80 tracking-widest">{arabicTitle}</h3>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-gold-400 leading-tight">
           {title}
        </h1>
        <p className="text-text-muted max-w-xl mx-auto leading-relaxed text-base md:text-lg">{description}</p>
        
        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 pt-4 text-sm font-medium">
            <Link href={methodologyHref} className="flex items-center text-text-muted hover:text-gold-400 transition-colors gap-2">
                <BookOpen className="w-4 h-4" />
                Methodology
            </Link>
            {learnHref && (
                <Link href={learnHref} className="flex items-center text-text-muted hover:text-gold-400 transition-colors gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Learn
                </Link>
            )}
            <Link href="/disclaimer" className="flex items-center text-text-muted hover:text-gold-400 transition-colors gap-2">
                <AlertTriangle className="w-4 h-4" />
                Disclaimer
            </Link>
        </div>
      </div>

      {/* Before You Start Box */}
      <AnimatePresence>
        {isBeforeYouStartExpanded && (
            <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
               transition={{ duration: 0.3, ease: 'easeInOut' }}
               className="border-2 border-amber-500/30 bg-amber-500/5 rounded-2xl p-6 md:p-8 relative"
            >
                <div className="flex justify-between items-start mb-3">
                    <h4 className="flex items-center font-semibold text-amber-500 text-lg gap-2">
                        <HelpCircle className="w-5 h-5" />
                        Before you start
                    </h4>
                    <button 
                       onClick={() => setIsBeforeYouStartExpanded(false)}
                       className="text-text-muted hover:text-text transition-colors text-sm underline-offset-4 hover:underline"
                    >
                        Dismiss
                    </button>
                </div>
                
                {calculatorId === 'zakat' && (
                    <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                        Gather your bank statements, total gold/silver weight, and a list of any debts due within the next 12 months. Ensure you know exactly what is liquid vs illiquid.
                    </p>
                )}
                {calculatorId === 'murabaha' && (
                    <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                        Murabaha is a purchase, not a loan. The bank buys the asset and sells it to you at a fixed profit margin agreed upfront. You need: the asset price, the bank's profit rate, and the term.
                    </p>
                )}
                {calculatorId === 'ijara' && (
                    <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                        Ijara is a lease, not a purchase. You pay rent to use an asset the bank owns. In lease-to-own (Ijara wa Iqtina), you agree to buy the asset at the end. You need: the asset value, the rental rate, the term, and whether ownership transfers.
                    </p>
                )}
                {calculatorId === 'musharaka' && (
                  <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                      Musharaka is a partnership. Both you and the bank invest capital and share profits and losses. In diminishing Musharaka, you gradually buy out the bank's share until you own the asset fully.
                  </p>
                )}
                {calculatorId === 'sukuk' && (
                  <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                      Sukuk are Islamic investment certificates. Unlike bonds, you own a share of the underlying asset — not a debt. Your return is profit from that asset, not interest. You need: the face value, what you paid, the profit rate, and maturity.
                  </p>
                )}
                {calculatorId === 'sadaqah' && (
                  <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                      This calculator covers three different types of Islamic financial obligation: Kaffarah (expiation for wrongdoing), Fidya (compensation for missed fasts), and Sadaqah planning (voluntary giving). They are separate — calculate only the ones that apply to you.
                  </p>
                )}
                {calculatorId === 'nisab' && (
                  <p className="text-amber-100/90 leading-relaxed max-w-2xl">
                      The Nisab is not a fixed dollar figure — it changes every day with gold and silver prices. This calculator shows you today's threshold in your currency based on live market spot prices.
                  </p>
                )}
            </motion.div>
        )}
      </AnimatePresence>

      {/* Main Calculator Content */}
      <div className="space-y-8 lg:space-y-12 w-full">
         {children}
      </div>

      {/* Shell Footer */}
      <div className="mt-20 pt-10 border-t border-emerald-800/50 text-sm text-text-muted space-y-6">
         <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
             <div className="space-y-2">
                 {sources.length > 0 && (
                     <p className="font-medium text-text-muted/80">
                         Based on: <span className="text-emerald-400">{sources.join(' · ')}</span>
                     </p>
                 )}
                 <Link href={methodologyHref} className="inline-flex items-center text-gold-500 hover:text-gold-400 group transition-colors gap-1">
                     Read full methodology details
                     <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
             </div>
             {lastUpdated && (
                 <p className="opacity-60 font-mono text-xs">Updated: {lastUpdated}</p>
             )}
         </div>
         
         <div className="bg-surface/50 p-5 rounded-xl flex gap-4 border border-emerald-800/30">
             <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
             <p className="leading-relaxed">
                This calculation is an estimate intended for educational and budgeting purposes. It does not constitute a formal Fatwa or bespoke financial advice. Please consult a qualified, local Islamic scholar for rulings specific to your personal circumstances.
             </p>
         </div>
      </div>
    </div>
  );
}
