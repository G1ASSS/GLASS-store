import { create } from "zustand";

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isAuthModalOpen: boolean;
  authModalView: "signIn" | "signUp" | "otp";
  activeLocale: string;
  activeCurrency: string;
  quickViewProductId: string | null;
  liveChatOpen: boolean;

  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setAuthModalOpen: (open: boolean) => void;
  setAuthModalView: (view: "signIn" | "signUp" | "otp") => void;
  setLocale: (locale: string) => void;
  setCurrency: (currency: string) => void;
  setQuickViewProduct: (id: string | null) => void;
  setLiveChatOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isAuthModalOpen: false,
  authModalView: "signIn",
  activeLocale: "en",
  activeCurrency: "MMK",
  quickViewProductId: null,
  liveChatOpen: false,

  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
  setAuthModalView: (view) => set({ authModalView: view }),
  setLocale: (locale) => set({ activeLocale: locale }),
  setCurrency: (currency) => set({ activeCurrency: currency }),
  setQuickViewProduct: (id) => set({ quickViewProductId: id }),
  setLiveChatOpen: (open) => set({ liveChatOpen: open }),
}));
