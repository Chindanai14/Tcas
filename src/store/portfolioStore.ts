// src/store/portfolioStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Portfolio } from '@/lib/schema'

interface PortfolioStore {
  portfolios: Portfolio[]
  addPortfolio: (portfolio: Portfolio) => void
  updatePortfolio: (index: number, portfolio: Portfolio) => void
  removePortfolio: (index: number) => void
  clearPortfolios: () => void
}

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set) => ({
      portfolios: [],
      addPortfolio: (portfolio) =>
        set((state) => ({ portfolios: [...state.portfolios, portfolio] })),
      updatePortfolio: (index, portfolio) =>
        set((state) => {
          const next = [...state.portfolios]
          if (index >= 0 && index < next.length) {
            next[index] = portfolio
          }
          return { portfolios: next }
        }),
      removePortfolio: (index) =>
        set((state) => ({
          portfolios: state.portfolios.filter((_, i) => i !== index),
        })),
      clearPortfolios: () => set({ portfolios: [] }),
    }),
    {
      name: 'portfolio-storage',
    }
  )
)
