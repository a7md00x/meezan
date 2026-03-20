'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalculatorNav } from './CalculatorNav';
import { Menu, Globe, ChevronDown, X, Calculator, Coins, Landmark, Briefcase, FileText, HeartHandshake, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound' },
  { code: 'SAR', flag: '🇸🇦', name: 'Saudi Riyal' },
  { code: 'AED', flag: '🇦🇪', name: 'UAE Dirham' },
  { code: 'QAR', flag: '🇶🇦', name: 'Qatari Riyal' },
  { code: 'KWD', flag: '🇰🇼', name: 'Kuwaiti Dinar' },
  { code: 'BHD', flag: '🇧🇭', name: 'Bahraini Dinar' },
  { code: 'OMR', flag: '🇴🇲', name: 'Omani Rial' },
  { code: 'DZD', flag: '🇩🇿', name: 'Algerian Dinar' },
  { code: 'MAD', flag: '🇲🇦', name: 'Moroccan Dirham' },
  { code: 'EGP', flag: '🇪🇬', name: 'Egyptian Pound' },
  { code: 'TRY', flag: '🇹🇷', name: 'Turkish Lira' },
  { code: 'PKR', flag: '🇵🇰', name: 'Pakistani Rupee' },
  { code: 'INR', flag: '🇮🇳', name: 'Indian Rupee' },
  { code: 'IDR', flag: '🇮🇩', name: 'Indonesian Rupiah' },
  { code: 'MYR', flag: '🇲🇾', name: 'Malaysian Ringgit' },
];

const NAV_LINKS = [
  { href: '/calculator/zakat',     label: 'Zakat',             arLabel: 'الزكاة',    Icon: Calculator },
  { href: '/calculator/nisab',     label: 'Nisab',             arLabel: 'النصاب',    Icon: Coins },
  { href: '/calculator/murabaha',  label: 'Murabaha',          arLabel: 'المرابحة',  Icon: Briefcase },
  { href: '/calculator/ijara',     label: 'Ijara',             arLabel: 'الإجارة',   Icon: Landmark },
  { href: '/calculator/musharaka', label: 'Musharaka',         arLabel: 'المشاركة',  Icon: HeartHandshake },
  { href: '/calculator/sukuk',     label: 'Sukuk Form/Yield',  arLabel: 'الصكوك',   Icon: TrendingUp },
  { href: '/calculator/sadaqah',   label: 'Sadaqah',           arLabel: 'الصدقة',   Icon: FileText },
];

export function Header() {
  const { language, setLanguage, currency, setCurrency } = usePreferencesStore();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [isMobileCurrencyOpen, setIsMobileCurrencyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  // Close desktop currency dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsCurrencyOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isDrawerOpen]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const selected = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gold-500/20 bg-surface/90 backdrop-blur shadow-[0_0_30px_rgba(245,158,11,0.05)]">
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 md:px-8 w-full h-16 md:h-20 flex items-center justify-between relative z-10">

          {/* Left Side: Mobile Menu + Logo */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isDrawerOpen}
              onClick={() => setIsDrawerOpen(true)}
            >
              <Menu className="h-5 w-5 text-gold-400" />
            </Button>
            <Link href="/" className="flex items-center gap-2" aria-label="Meezan Home" onClick={closeDrawer}>
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 md:w-8 md:h-8 text-gold-400">
                <path d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="3" fill="currentColor"/>
              </svg>
              <span className="font-display font-semibold text-xl md:text-2xl text-gold-400">
                Meezan
              </span>
            </Link>
          </div>

          {/* Center: Desktop Calculator Nav */}
          <div className="hidden md:flex flex-1 mx-8 overflow-hidden items-center justify-center">
            <CalculatorNav />
          </div>

          {/* Right Side: Desktop Options */}
          <div className="flex items-center gap-3">
            {mounted && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex w-24"
                  onClick={toggleLanguage}
                  title="Toggle Language"
                >
                  <Globe className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0"/>
                  {language === 'en' ? 'EN | ع' : 'ع | EN'}
                </Button>

                {/* Desktop Currency Dropdown */}
                <div ref={dropdownRef} className="relative hidden sm:block">
                  <button
                    id="currency-selector"
                    onClick={() => setIsCurrencyOpen((prev) => !prev)}
                    className="flex items-center gap-2 text-sm font-medium text-text bg-emerald-800/70 px-3 py-2 rounded-lg border border-emerald-700/60 outline-none cursor-pointer hover:bg-emerald-700/80 transition-colors"
                    aria-haspopup="listbox"
                    aria-expanded={isCurrencyOpen}
                    aria-label="Select currency"
                  >
                    <span className="text-lg leading-none" aria-hidden="true">{selected.flag}</span>
                    <span>{selected.code}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-text-muted transition-transform duration-200 ${isCurrencyOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isCurrencyOpen && (
                    <div
                      role="listbox"
                      aria-label="Currency options"
                      className="absolute right-0 mt-2 w-56 max-h-80 overflow-y-auto bg-emerald-900 border border-emerald-700/60 rounded-xl shadow-2xl z-50 py-1"
                    >
                      {CURRENCIES.map((c) => (
                        <button
                          key={c.code}
                          role="option"
                          aria-selected={c.code === currency}
                          onClick={() => { setCurrency(c.code); setIsCurrencyOpen(false); }}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors hover:bg-emerald-800 ${
                            c.code === currency
                              ? 'bg-emerald-800/60 text-gold-400 font-semibold'
                              : 'text-text'
                          }`}
                        >
                          <span className="text-xl leading-none w-7 text-center" aria-hidden="true">{c.flag}</span>
                          <span className="font-mono font-medium w-10 flex-shrink-0">{c.code}</span>
                          <span className="text-text-muted text-xs truncate">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ─── Mobile Navigation Drawer ─── */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-[60] bg-bg/80 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              key="drawer-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 left-0 bottom-0 z-[70] w-[85vw] max-w-sm bg-surface border-r border-emerald-700/40 shadow-2xl flex flex-col md:hidden overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-emerald-800/60 bg-emerald-900/50 flex-shrink-0">
                <Link href="/" onClick={closeDrawer} className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-gold-400">
                    <path d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="3" fill="currentColor"/>
                  </svg>
                  <span className="font-display font-semibold text-lg text-gold-400">Meezan</span>
                </Link>
                <button
                  onClick={closeDrawer}
                  className="p-2 rounded-full text-text-muted hover:text-text hover:bg-emerald-800/50 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto scroll-touch py-4 px-3 space-y-1">
                {/* Section: Calculators */}
                <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-text-muted/60">
                  Calculators
                </p>
                {NAV_LINKS.map(({ href, label, arLabel, Icon }) => {
                  const isActive = pathname?.startsWith(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={closeDrawer}
                      className={cn(
                        'flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-emerald-800 text-gold-300 border border-gold-400/30'
                          : 'text-text-muted hover:text-text hover:bg-emerald-800/50'
                      )}
                    >
                      <div className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                        isActive ? 'bg-emerald-700 text-gold-400' : 'bg-emerald-900/60 text-text-muted'
                      )}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{label}</div>
                        <div className="text-xs font-arabic text-text-muted/60">{arLabel}</div>
                      </div>
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />}
                    </Link>
                  );
                })}

                {/* Divider */}
                <div className="h-px bg-emerald-800/50 my-3 mx-2" />

                {/* Section: Settings */}
                <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-text-muted/60">
                  Settings
                </p>

                {/* Language Toggle */}
                {mounted && (
                  <button
                    onClick={() => { toggleLanguage(); }}
                    className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium text-text-muted hover:text-text hover:bg-emerald-800/50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-900/60">
                      <Globe className="w-4 h-4 text-text-muted" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">Language</div>
                      <div className="text-xs text-text-muted/60">{language === 'en' ? 'English' : 'عربي'}</div>
                    </div>
                    <span className="text-xs bg-emerald-800 text-text-muted px-2 py-1 rounded-md font-mono">
                      {language === 'en' ? 'EN → ع' : 'ع → EN'}
                    </span>
                  </button>
                )}

                {/* Mobile Currency Selector */}
                {mounted && (
                  <div>
                    <button
                      onClick={() => setIsMobileCurrencyOpen(prev => !prev)}
                      className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium text-text-muted hover:text-text hover:bg-emerald-800/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-900/60 text-lg leading-none">
                        {selected.flag}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold">Currency</div>
                        <div className="text-xs text-text-muted/60">{selected.name}</div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-200 ${isMobileCurrencyOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isMobileCurrencyOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mx-3 mt-1 mb-2 bg-bg/60 rounded-xl border border-emerald-800/40 overflow-hidden max-h-56 overflow-y-auto scroll-touch">
                            {CURRENCIES.map((c) => (
                              <button
                                key={c.code}
                                onClick={() => { setCurrency(c.code); setIsMobileCurrencyOpen(false); }}
                                className={cn(
                                  'w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors',
                                  c.code === currency
                                    ? 'bg-emerald-800/60 text-gold-400 font-semibold'
                                    : 'text-text hover:bg-emerald-800/30'
                                )}
                              >
                                <span className="text-lg leading-none w-6 text-center" aria-hidden="true">{c.flag}</span>
                                <span className="font-mono font-medium w-10 flex-shrink-0">{c.code}</span>
                                <span className="text-text-muted text-xs truncate">{c.name}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Divider */}
                <div className="h-px bg-emerald-800/50 my-3 mx-2" />

                {/* Quick Links */}
                <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-text-muted/60">
                  Resources
                </p>
                {[
                  { href: '/methodology', label: 'Methodology' },
                  { href: '/about', label: 'About' },
                  { href: '/disclaimer', label: 'Disclaimer' },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeDrawer}
                    className="flex items-center gap-4 px-3 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-text hover:bg-emerald-800/50 transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              {/* Drawer Footer */}
              <div className="flex-shrink-0 px-5 py-4 border-t border-emerald-800/60 bg-emerald-900/30">
                <p className="text-xs text-text-muted/50 text-center">
                  Estimates only — not a fatwa. Consult a scholar.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
