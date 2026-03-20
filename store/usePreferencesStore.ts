import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Lang } from '@/i18n';

interface PreferencesState {
  language: Lang;
  currency: string;
  schoolOfThought: 'hanafi' | 'maliki' | 'shafii' | 'hanbali';
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  setLanguage: (lang: Lang) => void;
  setCurrency: (currency: string) => void;
  setSchoolOfThought: (school: 'hanafi' | 'maliki' | 'shafii' | 'hanbali') => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      language: 'en',
      currency: 'USD',
      schoolOfThought: 'hanafi',
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
      setLanguage: (lang) => set({ language: lang }),
      setCurrency: (currency) => set({ currency }),
      setSchoolOfThought: (school) => set({ schoolOfThought: school }),
    }),
    {
      name: 'meezan-preferences',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
