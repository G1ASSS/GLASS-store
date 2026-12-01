import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SearchHistoryStore {
  history: string[];
  addSearch: (query: string) => void;
  clearHistory: () => void;
  removeSearch: (query: string) => void;
}

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  persist(
    (set) => ({
      history: [],

      addSearch: (query) =>
        set((state) => {
          const trimmed = query.trim();
          if (!trimmed || trimmed.length < 2) return state;

          const filtered = state.history.filter((q) => q !== trimmed);
          return {
            history: [trimmed, ...filtered].slice(0, 10),
          };
        }),

      clearHistory: () => set({ history: [] }),

      removeSearch: (query) =>
        set((state) => ({
          history: state.history.filter((q) => q !== query),
        })),
    }),
    {
      name: "g1ass-search-history",
    }
  )
);
