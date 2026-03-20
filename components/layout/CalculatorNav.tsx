'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = [
  { href: '/calculator/zakat', label: 'Zakat', arLabel: 'الزكاة' },
  { href: '/calculator/nisab', label: 'Nisab', arLabel: 'النصاب' },
  { href: '/calculator/murabaha', label: 'Murabaha', arLabel: 'المرابحة' },
  { href: '/calculator/ijara', label: 'Ijara', arLabel: 'الإجارة' },
  { href: '/calculator/musharaka', label: 'Musharaka', arLabel: 'المشاركة' },
  { href: '/calculator/sukuk', label: 'Sukuk Form/Yield', arLabel: 'الصكوك' },
  { href: '/calculator/sadaqah', label: 'Sadaqah', arLabel: 'الصدقة' },
];

export function CalculatorNav() {
  const pathname = usePathname();

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2 scroll-touch" style={{ scrollSnapType: 'x proximity' }}>
      <div className="flex gap-2 min-w-max items-center px-1">
        {links.map((link) => {
          const isActive = pathname?.startsWith(link.href) || pathname === '/';
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{ scrollSnapAlign: 'start' }}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors border",
                isActive 
                  ? "bg-emerald-800 border-gold-400/50 text-gold-300 shadow-sm"
                  : "bg-transparent border-transparent text-text-muted hover:text-text hover:bg-emerald-800/50 hover:border-emerald-700"
              )}
            >
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
