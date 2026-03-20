'use client';

import { usePreferencesStore } from '@/store/usePreferencesStore';
import { en, ar, Translations } from '@/i18n';

export function useTranslation() {
  const { language } = usePreferencesStore();
  const t: Translations = language === 'ar' ? ar : en;
  const isRtl = language === 'ar';
  
  return { t, language, isRtl };
}
