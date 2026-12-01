import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";
import { validatePromoCode, type PromoCode } from "@/lib/promos";

export type { PromoCode };

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  appliedPromo: PromoCode | null;
  promoError: string | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  getDiscount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.product.id === product.id);

        if (existing) {
          set({
            items: items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({ items: [...items, { product, quantity }] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((i) => i.product.id !== productId) });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        });
      },

      clearCart: () => set({ items: [], appliedPromo: null, promoError: null }),

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      getSubtotal: () =>
        get().items.reduce(
          (sum, i) => sum + i.product.priceUSD * i.quantity,
          0
        ),

      appliedPromo: null,
      promoError: null,

      applyPromo: (code) => {
        const subtotal = get().getSubtotal();
        const result = validatePromoCode(code, subtotal);
        if (!result.promo) {
          set({ promoError: result.error, appliedPromo: null });
          return false;
        }
        set({ appliedPromo: result.promo, promoError: null });
        return true;
      },

      removePromo: () => set({ appliedPromo: null, promoError: null }),

      getDiscount: () => {
        const promo = get().appliedPromo;
        if (!promo) return 0;
        const subtotal = get().getSubtotal();
        if (promo.type === "percent") {
          return Math.round(((subtotal * promo.value) / 100) * 100) / 100;
        }
        return Math.min(promo.value, subtotal);
      },
    }),
    { name: "g1ass-cart" }
  )
);
