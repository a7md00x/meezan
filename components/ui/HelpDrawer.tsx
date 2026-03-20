'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, X, BookOpen, GraduationCap, Scale, MessageCircleQuestion } from 'lucide-react';
import Link from 'next/link';

interface FAQ {
  q: string;
  a: string;
}

const faqs: FAQ[] = [
  { q: "What is the Hawl?", a: "The Hawl is one complete Islamic lunar year (354 days). Your wealth must remain continuously above the Nisab threshold for this entire period before Zakat becomes due." },
  { q: "Should I use Gold or Silver Nisab?", a: "The Silver Nisab ($714 approx) is much lower than the Gold Nisab ($8,000+). Most scholars recommend using the Silver Nisab because it encourages more charity and benefits more recipients. The Hanafi school specifically prefers silver." },
  { q: "How do I enter gold jewelry?", a: "Weigh your gold and select its karat purity (e.g., 22K or 18K). If you follow the Shafi'i, Maliki, or Hanbali school, jewelry worn regularly for personal use is exempt from Zakat. If you follow Hanafi, all gold is zakatable." },
  { q: "What debts can I deduct?", a: "You can only deduct debts that are due to be paid within the next 12 months. Do not deduct the full balance of a 25-year mortgage — only deduct this year's installment payments." },
  { q: "My result seems unusually high or low", a: "The most common errors are: (1) Forgetting to select the correct karat for gold, (2) Deducting a full mortgage balance instead of just 12 months, or (3) Applying 100% of the value of long-term stock investments instead of the 30% scholarly approximation." }
];

export function HelpDrawer() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [expandedFaq, setExpandedFaq] = React.useState<number | null>(null);

  // Close shortcut
  React.useEffect(() => {
     const handleEsc = (e: KeyboardEvent) => {
         if (e.key === 'Escape') setIsOpen(false);
     };
     window.addEventListener('keydown', handleEsc);
     return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 bg-gold-500 text-bg p-4 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:bg-gold-400 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Open global Help menu"
      >
        <HelpCircle className="w-7 h-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 font-semibold uppercase tracking-wider text-sm">
            Help
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsOpen(false)}
               className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 cursor-pointer"
            />
            
            {/* Drawer */}
            <motion.div
               initial={{ y: '100%' }}
               animate={{ y: 0 }}
               exit={{ y: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="fixed bottom-0 left-0 right-0 md:left-auto md:right-4 md:bottom-4 md:w-[450px] md:rounded-2xl max-h-[85vh] bg-surface border border-emerald-800/50 shadow-2xl z-50 overflow-hidden flex flex-col"
               role="dialog"
               aria-modal="true"
            >
               <div className="flex justify-between items-center p-5 border-b border-emerald-800/50 bg-emerald-900/10">
                   <h2 className="flex items-center text-lg font-semibold text-gold-400">
                       <MessageCircleQuestion className="w-5 h-5 mr-2" />
                       How can we help?
                   </h2>
                   <button 
                      onClick={() => setIsOpen(false)}
                      className="p-2 text-text-muted hover:text-text hover:bg-emerald-800/50 rounded-full transition-colors"
                      aria-label="Close help"
                   >
                       <X className="w-5 h-5" />
                   </button>
               </div>

               <div className="overflow-y-auto p-5 space-y-8 pb-10">
                   
                   {/* Quick Answers */}
                   <div className="space-y-3">
                       <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">Quick Answers</h3>
                       {faqs.map((faq, idx) => (
                           <div key={idx} className="border border-emerald-800/30 rounded-lg bg-bg/30 overflow-hidden">
                               <button 
                                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                                  className="w-full flex justify-between items-center p-4 text-left font-medium text-emerald-100 hover:text-gold-400 transition-colors"
                               >
                                   <span className="flex items-center">
                                       <span className="text-gold-500 mr-2 text-sm">?</span>
                                       {faq.q}
                                   </span>
                               </button>
                               <AnimatePresence>
                                   {expandedFaq === idx && (
                                       <motion.div
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: 'auto', opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          className="px-4 pb-4 text-sm text-text-muted leading-relaxed"
                                       >
                                           {faq.a}
                                       </motion.div>
                                   )}
                               </AnimatePresence>
                           </div>
                       ))}
                   </div>

                   {/* Full Guides */}
                   <div className="pt-4 border-t border-emerald-800/30">
                       <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">Full Guides</h3>
                       <div className="grid gap-2">
                           <Link href="/methodology/zakat" onClick={() => setIsOpen(false)} className="flex items-center justify-between p-3 rounded-lg hover:bg-emerald-800/20 text-text transition-colors group">
                               <span className="flex items-center font-medium"><BookOpen className="w-4 h-4 mr-3 text-gold-500" /> Zakat Methodology</span>
                               <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-gold-400" />
                           </Link>
                           <Link href="/methodology" onClick={() => setIsOpen(false)} className="flex items-center justify-between p-3 rounded-lg hover:bg-emerald-800/20 text-text transition-colors group">
                               <span className="flex items-center font-medium"><GraduationCap className="w-4 h-4 mr-3 text-gold-500" /> All Calculators Explained</span>
                               <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-gold-400" />
                           </Link>
                           <Link href="/methodology#schools-of-thought" onClick={() => setIsOpen(false)} className="flex items-center justify-between p-3 rounded-lg hover:bg-emerald-800/20 text-text transition-colors group">
                               <span className="flex items-center font-medium"><Scale className="w-4 h-4 mr-3 text-gold-500" /> Schools of Thought Guidance</span>
                               <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-gold-400" />
                           </Link>
                       </div>
                   </div>

               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Needed for ChevronRight since it's not imported at top
function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
