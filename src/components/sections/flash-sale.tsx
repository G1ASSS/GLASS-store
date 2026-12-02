"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ShoppingBag, Zap } from "lucide-react";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { ProductMedia } from "@/components/ui/product-media";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { formatPrice, sampleProducts } from "@/lib/sample-data";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";

const DISCOUNT_PERCENTS = [40, 35, 30, 25, 30];
const CLAIMED_PERCENTS = [86, 74, 91, 68, 82];

export function FlashSale() {
  const { data } = useCatalog({ badge: "sale", limit: 5 });
  const [endDate] = useState(() => new Date(Date.now() + 6 * 60 * 60 * 1000));
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const fallbackSaleItems = [
    sampleProducts[0],
    sampleProducts[1],
    sampleProducts[2],
    sampleProducts[4],
    sampleProducts[8],
  ].filter(Boolean);

  const products = data && data.length > 0 ? data : fallbackSaleItems;

  return (
    <section className="bg-[var(--g1-bg)] py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#fa5238]/20 bg-gradient-to-br from-[#fa5238]/[0.06] via-[var(--g1-surface)] to-[#c8a97e]/[0.06] p-3.5 shadow-sm sm:p-5 dark:via-[#121216]">
          {/* Header Row */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-[#fa5238] to-[#f97316] text-white shadow">
                  <Zap size={14} className="fill-current" />
                </span>
                <h2 className="text-base font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-lg">
                  Flash Sale
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--g1-text-subtle)]">
                  Ends in
                </span>
                <CountdownTimer targetDate={endDate} />
              </div>
            </div>

            <Link
              href="/deals"
              className="inline-flex items-center gap-0.5 rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)]/80 px-3 py-1 text-[11px] font-bold text-[var(--g1-text)] transition-colors hover:border-[#fa5238] hover:text-[#fa5238]"
            >
              View All
              <ChevronRight size={13} />
            </Link>
          </div>

          {/* Horizontal Scroll on Mobile / 5-Col Row on Desktop */}
          <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 md:grid md:grid-cols-5 md:gap-3.5 md:overflow-visible">
            {products.slice(0, 5).map((product, i) => {
              const discountPct = DISCOUNT_PERCENTS[i % DISCOUNT_PERCENTS.length];
              const claimedPct = CLAIMED_PERCENTS[i % CLAIMED_PERCENTS.length];
              const salePrice = Math.round(
                product.priceUSD * (1 - discountPct / 100)
              );

              return (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group block w-[142px] shrink-0 sm:w-[166px] md:w-auto"
                >
                  {/* Full-bleed image container */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-black/5 bg-[var(--g1-surface-elevated)] dark:border-white/10">
                    <ProductMedia product={product} compact />

                    {/* Urgent discount badge */}
                    <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-md bg-gradient-to-r from-[#fa5238] to-[#f97316] px-1.5 py-0.5 text-[10px] font-black text-white shadow">
                      <Zap size={9} className="fill-current" />-{discountPct}%
                    </span>

                    {/* Quick 1-Tap Cart Button */}
                    <button
                      type="button"
                      aria-label={`Add ${product.title} to cart`}
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                        addToast({
                          type: "cart",
                          title: "Added Flash Deal!",
                          description: product.title,
                        });
                      }}
                      className="absolute bottom-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#09090b] shadow-md transition-transform hover:scale-110 hover:bg-[#fa5238] hover:text-white active:scale-90"
                    >
                      <ShoppingBag size={12} />
                    </button>
                  </div>

                  {/* Compact pricing + claimed progress bar */}
                  <div className="pt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-black text-[#fa5238] sm:text-base">
                        {formatPrice(salePrice, "USD")}
                      </span>
                      <span className="text-[11px] text-[var(--g1-text-faint)] line-through">
                        {formatPrice(product.priceUSD, "USD")}
                      </span>
                    </div>

                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#fa5238]/15">
                      <div
                        className="relative h-full rounded-full bg-gradient-to-r from-[#fa5238] to-[#fbbf24]"
                        style={{ width: `${claimedPct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] font-semibold text-[var(--g1-text-subtle)]">
                      {claimedPct}% claimed · Almost gone
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
