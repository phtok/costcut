"use client";

import { create } from "zustand";
import { Category, CostItem, CostStatus, ScanStep } from "./types";
import { getSuggestedItemsForCategories } from "./data";

interface ScanStore {
  step: ScanStep;
  selectedCategories: Category[];
  items: CostItem[];
  monthlyIncome: number | null;

  setStep: (step: ScanStep) => void;
  toggleCategory: (cat: Category) => void;
  confirmCategories: () => void;
  updateItemAmount: (id: string, amount: number) => void;
  updateItemStatus: (id: string, status: CostStatus) => void;
  addCustomItem: (item: Omit<CostItem, "status">) => void;
  removeItem: (id: string) => void;
  setMonthlyIncome: (income: number | null) => void;
  reset: () => void;
}

const INITIAL: Pick<ScanStore, "step" | "selectedCategories" | "items" | "monthlyIncome"> = {
  step: "landing",
  selectedCategories: [],
  items: [],
  monthlyIncome: null,
};

export const useScanStore = create<ScanStore>((set, get) => ({
  ...INITIAL,

  setStep: (step) => set({ step }),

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
    set({ items: suggested, step: "costs" });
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
}));
