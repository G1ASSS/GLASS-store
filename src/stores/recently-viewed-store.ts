import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

interface RecentlyViewedState {
  items: Product[];
  addItem: (product: Product) => void;
  clearAll: () => void;
}

const MAX_ITEMS = 12;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const current = get().items.filter((p) => p.id !== product.id);
        set({ items: [product, ...current].slice(0, MAX_ITEMS) });
      },

      clearAll: () => set({ items: [] }),
    }),
    { name: "recently-viewed-store" }
  )
);
