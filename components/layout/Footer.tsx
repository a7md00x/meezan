import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-gold-500/10 bg-emerald-900 py-10 md:py-24 mt-16 md:mt-24 relative overflow-hidden">
      {/* Decorative top glow lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[30px] bg-gold-500/10 blur-2xl rounded-full"></div>
      
      <div className="container mx-auto px-4 max-w-6xl w-full relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-display font-semibold text-2xl text-gold-400 mb-4 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-gold-400">
                    <path d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
                Meezan
            </h4>
            <p className="text-text-muted text-sm leading-relaxed mb-6 max-w-md">
              Precision Islamic Finance Calculators built on primary scholarly sources and institutional standards. Accurate, transparent, and built for the way Muslims actually live.
            </p>
            <div className="flex gap-2">
               <span className="text-xs text-text-muted">© {new Date().getFullYear()} Meezan.</span>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-text mb-4">Calculators</h5>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><Link href="/calculator/zakat" className="hover:text-gold transition-colors text-ellipsis">Zakat</Link></li>
              <li><Link href="/calculator/nisab" className="hover:text-gold transition-colors text-ellipsis">Nisab</Link></li>
              <li><Link href="/calculator/murabaha" className="hover:text-gold transition-colors text-ellipsis">Murabaha</Link></li>
              <li><Link href="/calculator/ijara" className="hover:text-gold transition-colors text-ellipsis">Ijara</Link></li>
              <li><Link href="/calculator/musharaka" className="hover:text-gold transition-colors text-ellipsis">Musharaka</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-text mb-4">Resources</h5>
            <ul className="space-y-3 text-sm text-text-muted flex flex-col items-start text-start">
               <li><Link href="/methodology" className="hover:text-gold transition-colors">Methodology</Link></li>
               <li><Link href="/learn" className="hover:text-gold transition-colors">Learn center</Link></li>
               <li><Link href="/about" className="hover:text-gold transition-colors">About us</Link></li>
               <li><Link href="/disclaimer" className="hover:text-gold transition-colors">Disclaimer</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-emerald-800 text-center text-xs text-text-muted/60">
            Meezan is an estimation and educational tool. Results are not a fatwa. We strongly recommend consulting a qualified Islamic scholar or your local Zakat authority for personal rulings.
        </div>
      </div>
    </footer>
  );
}
