"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Category, CheckStep, CostItem, CostStatus } from "./types";
import { getSuggestedItemsForCategories } from "./data";

interface ScanStore {
  checkStep: CheckStep;
  selectedCategories: Category[];
  items: CostItem[];
  monthlyIncome: number | null;

  setCheckStep: (step: CheckStep) => void;
  toggleCategory: (cat: Category) => void;
  confirmCategories: () => void;
  updateItemAmount: (id: string, amount: number) => void;
  updateItemStatus: (id: string, status: CostStatus) => void;
  addCustomItem: (item: Omit<CostItem, "status">) => void;
  removeItem: (id: string) => void;
  setMonthlyIncome: (income: number | null) => void;
  reset: () => void;
}

const INITIAL = {
  checkStep: "intro" as CheckStep,
  selectedCategories: [] as Category[],
  items: [] as CostItem[],
  monthlyIncome: null as number | null,
};

export const useScanStore = create<ScanStore>()(
  persist(
    (set, get) => ({
      ...INITIAL,

      setCheckStep: (checkStep) => set({ checkStep }),

      toggleCategory: (cat) => {
        const cats = get().selectedCategories;
        set({
          selectedCategories: cats.includes(cat)
            ? cats.filter((c) => c !== cat)
            : [...cats, cat],
        });
      },

      confirmCategories: () => {
        const suggested = getSuggestedItemsForCategories(get().selectedCategories);
        set({ items: suggested, checkStep: "costs" });
      },

      updateItemAmount: (id, amount) =>
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, amount } : i)),
        }),

      updateItemStatus: (id, status) =>
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, status } : i)),
        }),

      addCustomItem: (item) =>
        set({
          items: [...get().items, { ...item, status: "keep", isCustom: true }],
        }),

      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),

      setMonthlyIncome: (income) => set({ monthlyIncome: income }),

      reset: () => set({ ...INITIAL }),
    }),
    {
      name: "costleak-scan",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? sessionStorage : localStorage
      ),
    }
  )
);
