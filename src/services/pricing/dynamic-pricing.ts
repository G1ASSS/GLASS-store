/**
 * G1ASS Dynamic Pricing Engine
 * Formula: (Original Price × FX Rate) + International Shipping + Profit Margin = Final Local Price
 */

export interface PricingInput {
  originalPriceUSD: number;
  targetCurrency: string;
  weight?: number;       // kg – affects shipping
  category?: string;     // affects margin rules
  isVIP?: boolean;       // VIP members get reduced margins
}

export interface PricingOutput {
  originalPriceUSD: number;
  fxRate: number;
  convertedPrice: number;
  shippingCost: number;
  profitMargin: number;
  finalPrice: number;
  currency: string;
  breakdown: {
    baseConverted: number;
    shipping: number;
    margin: number;
    total: number;
  };
}

const FX_RATES: Record<string, number> = {
  MMK: 2100,
  THB: 35.5,
  CNY: 7.25,
  USD: 1,
  EUR: 0.92,
};

const SHIPPING_BASE: Record<string, number> = {
  MMK: 15000,
  THB: 250,
  CNY: 45,
  USD: 8,
  EUR: 7,
};

const MARGIN_PERCENT: Record<string, number> = {
  electronics: 0.12,
  fashion: 0.18,
  beauty: 0.20,
  accessories: 0.15,
  default: 0.15,
};

export function calculateDynamicPrice(input: PricingInput): PricingOutput {
  const fxRate = FX_RATES[input.targetCurrency] ?? FX_RATES.USD;
  const baseConverted = input.originalPriceUSD * fxRate;

  const shippingBase = SHIPPING_BASE[input.targetCurrency] ?? SHIPPING_BASE.USD;
  const weightMultiplier = input.weight ? Math.max(1, input.weight / 0.5) : 1;
  const shippingCost = shippingBase * weightMultiplier;

  const marginRate =
    MARGIN_PERCENT[input.category ?? "default"] ?? MARGIN_PERCENT.default;
  const effectiveMarginRate = input.isVIP ? marginRate * 0.7 : marginRate;
  const profitMargin = baseConverted * effectiveMarginRate;

  const finalPrice = Math.ceil(baseConverted + shippingCost + profitMargin);

  return {
    originalPriceUSD: input.originalPriceUSD,
    fxRate,
    convertedPrice: baseConverted,
    shippingCost,
    profitMargin,
    finalPrice,
    currency: input.targetCurrency,
    breakdown: {
      baseConverted: Math.round(baseConverted),
      shipping: Math.round(shippingCost),
      margin: Math.round(profitMargin),
      total: finalPrice,
    },
  };
}
