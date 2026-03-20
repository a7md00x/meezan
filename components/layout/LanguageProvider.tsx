'use client';

import { useEffect } from 'react';
import { usePreferencesStore } from '@/store/usePreferencesStore';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { language, _hasHydrated } = usePreferencesStore();

  useEffect(() => {
    if (!_hasHydrated) return;
    
    // Set direction and lang ONLY after client finishes hydrating local storage
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Toggle the Arabic font class on body/html
    if (language === 'ar') {
      document.documentElement.classList.add('ar-layout');
    } else {
      document.documentElement.classList.remove('ar-layout');
    }
  }, [language, _hasHydrated]);

  // Wait for client to hydrate local storage before rendering layout logic to avoid mismatches
  if (!_hasHydrated) {
      return <div className="min-h-screen bg-bg"></div>; 
  }

  return <>{children}</>;
}
