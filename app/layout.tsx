import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond, JetBrains_Mono, Tajawal, Amiri, Reem_Kufi } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LanguageProvider } from '@/components/layout/LanguageProvider';
import { HelpDrawer } from '@/components/ui/HelpDrawer';
import { OnboardingOverlay } from '@/components/ui/OnboardingOverlay';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

/** Tajawal — clean, modern Arabic UI font for body copy */
const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-arabic',
});

/** Amiri — classical Naskh, inspired by Ottoman-era calligraphy. Used for hero Arabic headings */
const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-arabic-display',
});

/** Reem Kufi — bold geometric Kufic style. Used for decorative badges and section labels */
const reemKufi = Reem_Kufi({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-decorative',
});

export const metadata: Metadata = {
  title: 'Meezan — Precision Islamic Finance Calculators',
  description: 'Make Shariah-compliant financial calculations accurate, transparent, and accessible.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable} ${jetbrains.variable} ${tajawal.variable} ${amiri.variable} ${reemKufi.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg text-text selection:bg-gold-500/30 font-body relative overflow-x-hidden">
        
        {/* Intricate Islamic Geometric Pattern Background */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.06] z-[-1]" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cpath fill='%23fbbf24' fill-rule='evenodd' d='M60 0L74.8 15.2L91.4 5.9L96.2 24.3L114.1 24.3L105.9 40.9L120 55.7L105.9 70.6L114.1 87.2L96.2 87.2L91.4 105.6L74.8 96.3L60 111.5L45.2 96.3L28.6 105.6L23.8 87.2L5.9 87.2L14.1 70.6L0 55.7L14.1 40.9L5.9 24.3L23.8 24.3L28.6 5.9L45.2 15.2L60 0Zm0 21.5L48.2 33.3L31.6 24L36.4 42.4L18.5 42.4L26.7 59L12.6 73.8L26.7 88.7L18.5 105.3L36.4 105.3L31.6 123.7L48.2 114.4L63 129.6L77.8 114.4L94.4 123.7L89.6 105.3L107.5 105.3L99.3 88.7L113.4 73.8L99.3 59L107.5 42.4L89.6 42.4L94.4 24L77.8 33.3L63 18.1L60 21.5ZM60 43L71.8 54.8L88.4 45.5L83.6 63.9L101.5 63.9L93.3 80.5L107.4 95.3L93.3 110.2L101.5 126.8L83.6 126.8L88.4 145.2L71.8 135.9L57 151.1L42.2 135.9L25.6 145.2L30.4 126.8L12.5 126.8L20.7 110.2L6.6 95.3L20.7 80.5L12.5 63.9L30.4 63.9L25.6 45.5L42.2 54.8L60 43Z'/%3E%3C/svg%3E")`,
               backgroundSize: '150px 150px'
             }} 
        />

        <LanguageProvider>
          <OnboardingOverlay />
          <Header />
          <main className="flex-1 flex flex-col relative z-0 py-4 md:py-16 gap-8">
              {children}
          </main>
          <Footer />
          <HelpDrawer />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
