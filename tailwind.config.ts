import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          900: 'var(--color-emerald-900)',
          800: 'var(--color-emerald-800)',
          700: 'var(--color-emerald-700)',
          600: 'var(--color-emerald-600)',
          500: 'var(--color-emerald-500)',
          400: 'var(--color-emerald-400)',
          300: 'var(--color-emerald-300)',
        },
        gold: {
          600: 'var(--color-gold-600)',
          500: 'var(--color-gold-500)',
          400: 'var(--color-gold-400)',
          300: 'var(--color-gold-300)',
          100: 'var(--color-gold-100)',
        },
        beige: {
          900: 'var(--color-beige-900)',
          100: 'var(--color-beige-100)',
          50: 'var(--color-beige-50)',
        },
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
        arabic: ['var(--font-arabic)', 'sans-serif'],
        'arabic-display': ['var(--font-arabic-display)', 'serif'],
        'arabic-decorative': ['var(--font-arabic-decorative)', 'sans-serif'],
      },
      fontSize: {
        xs: 'var(--text-xs)',
        sm: 'var(--text-sm)',
        base: 'var(--text-base)',
        md: 'var(--text-md)',
        lg: 'var(--text-lg)',
        xl: 'var(--text-xl)',
        '2xl': 'var(--text-2xl)',
        '3xl': 'var(--text-3xl)',
        '4xl': 'var(--text-4xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
    },
  },
  plugins: [],
};
export default config;
