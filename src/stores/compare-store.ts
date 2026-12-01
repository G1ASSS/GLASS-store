import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

const MAX_COMPARE = 3;

interface CompareState {
  items: Product[];
  addItem: (product: Product) => boolean;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  isInCompare: (productId: string) => boolean;
  isFull: () => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const items = get().items;
        if (items.length >= MAX_COMPARE) return false;
        if (items.some((i) => i.id === product.id)) return false;
        set({ items: [...items, product] });
        return true;
      },

      removeItem: (productId) =>
        set({ items: get().items.filter((i) => i.id !== productId) }),

      clearAll: () => set({ items: [] }),

      isInCompare: (productId) =>
        get().items.some((i) => i.id === productId),

      isFull: () => get().items.length >= MAX_COMPARE,
    }),
    { name: "g1ass-compare" }
  )
);
