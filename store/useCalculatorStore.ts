import { create } from 'zustand';

interface MetalPricesState {
  goldPricePerGram: number;
  silverPricePerGram: number;
  fetchedAt: string | null;
  setPrices: (gold: number, silver: number, fetchedAt: string) => void;
}

export const useMetalPricesStore = create<MetalPricesState>((set) => ({
  goldPricePerGram: 0,
  silverPricePerGram: 0,
  fetchedAt: null,
  setPrices: (gold, silver, fetchedAt) => set({ goldPricePerGram: gold, silverPricePerGram: silver, fetchedAt }),
}));
