export interface PromoCode {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder: number;
  description: string;
}

export const AVAILABLE_PROMOS: PromoCode[] = [
  { code: "WELCOME10", type: "percent", value: 10, minOrder: 0, description: "10% off your first order" },
  { code: "GLASS20", type: "percent", value: 20, minOrder: 100, description: "20% off orders over $100" },
  { code: "FREESHIP", type: "fixed", value: 8, minOrder: 50, description: "Free shipping on orders over $50" },
  { code: "VIP50", type: "fixed", value: 50, minOrder: 300, description: "$50 off VIP orders over $300" },
];

export function validatePromoCode(code: string, subtotalUSD: number): {
  promo: PromoCode | null;
  discountUSD: number;
  error: string | null;
} {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { promo: null, discountUSD: 0, error: "Invalid promo code" };
  }

  const promo = AVAILABLE_PROMOS.find((p) => p.code === normalized);
  if (!promo) {
    return { promo: null, discountUSD: 0, error: "Invalid promo code" };
  }

  if (subtotalUSD < promo.minOrder) {
    return {
      promo: null,
      discountUSD: 0,
      error: `Minimum order $${promo.minOrder} required`,
    };
  }

  const discountUSD =
    promo.type === "percent"
      ? Math.round(((subtotalUSD * promo.value) / 100) * 100) / 100
      : Math.min(promo.value, subtotalUSD);

  return { promo, discountUSD, error: null };
}
