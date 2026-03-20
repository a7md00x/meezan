'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Calculator, Coins, Landmark, Briefcase, FileText, HeartHandshake, TrendingUp } from 'lucide-react';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { en, ar } from '@/i18n';
import { motion, Variants } from 'framer-motion';

export default function Home() {
  const { language } = usePreferencesStore();
  const t = language === 'ar' ? ar : en;

  const tools = [
    {
      title: t.nav.zakat,
      description: t.home.tools.zakat.desc,
      href: '/calculator/zakat',
      icon: <Calculator className="w-6 h-6 text-gold-400" />,
      color: 'bg-emerald-800/80 hover:bg-emerald-800'
    },
    {
      title: t.nav.nisab,
      description: t.home.tools.nisab.desc,
      href: '/calculator/nisab',
      icon: <Coins className="w-6 h-6 text-silver-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    },
    {
      title: t.nav.murabaha,
      description: t.home.tools.murabaha.desc,
      href: '/calculator/murabaha',
      icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    },
    {
      title: t.nav.ijara,
      description: t.home.tools.ijara.desc,
      href: '/calculator/ijara',
      icon: <Landmark className="w-6 h-6 text-blue-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    },
    {
      title: t.nav.musharaka,
      description: t.home.tools.musharaka.desc,
      href: '/calculator/musharaka',
      icon: <HeartHandshake className="w-6 h-6 text-rose-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    },
    {
      title: t.nav.sukuk,
      description: t.home.tools.sukuk.desc,
      href: '/calculator/sukuk',
      icon: <TrendingUp className="w-6 h-6 text-purple-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    },
    {
      title: t.nav.sadaqah,
      description: t.home.tools.sadaqah.desc,
      href: '/calculator/sadaqah',
      icon: <FileText className="w-6 h-6 text-orange-400" />,
      color: 'bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800/50'
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 space-y-16 relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-900/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* Hero Section */}
      <motion.section 
        className="text-center space-y-6 max-w-3xl mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-7xl font-display font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 pb-2">
          {t.home.hero.title}
        </h1>
        <p className="text-lg md:text-xl text-text-muted leading-relaxed">
          {t.home.hero.subtitle}
        </p>
      </motion.section>

      {/* Tools Grid */}
      <motion.section 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {tools.map((tool) => (
          <motion.div key={tool.title} variants={itemVariants}>
            <Link href={tool.href}>
              <Card className={`h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold-900/20 hover:border-gold-500/50 cursor-pointer backdrop-blur-md ${tool.color}`}>
                <CardHeader className="pb-3 flex flex-row items-center gap-4 space-y-0">
                  <div className="p-3 bg-emerald-950 rounded-lg shadow-inner ring-1 ring-white/5">
                     {tool.icon}
                  </div>
                  <CardTitle className="text-xl text-emerald-50">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-muted leading-relaxed text-sm">
                    {tool.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.section>

      {/* Methodology Promo */}
      <motion.section 
        className="mt-20 border-t border-emerald-800 pt-16 pb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-gradient-to-br from-emerald-900/80 to-emerald-900/30 rounded-2xl p-5 sm:p-8 md:p-12 border border-emerald-700/50 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm shadow-xl text-center md:text-left">
            <div className="space-y-4 flex-1">
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-emerald-100">{t.home.methodologyPromo.title}</h2>
                <p className="text-text-muted max-w-xl leading-relaxed">
                   {t.home.methodologyPromo.desc}
                </p>
            </div>
            <Link href="/methodology" className="shrink-0">
               <div className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-emerald-800 text-emerald-100 hover:bg-emerald-700 border border-emerald-600 h-12 px-6 py-2 transition-all hover:scale-105 active:scale-95 shadow-md">
                  {t.common.readMethodology}
               </div>
            </Link>
        </div>
      </motion.section>

    </div>
  );
}
