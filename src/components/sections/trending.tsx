"use client";

import { motion } from "framer-motion";
import { TrendingUp, Star } from "lucide-react";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { formatPrice } from "@/lib/sample-data";
import { getCategoryGradient } from "@/lib/category-gradients";
import { cn } from "@/lib/utils";

export function Trending() {
  const { data: products = [] } = useCatalog({ sortBy: "rating_desc", limit: 6 });

  if (products.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8a97e]/10">
              <TrendingUp size={16} className="text-[#c8a97e]" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c8a97e]">
              Trending Now
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
            Most Popular Products
          </h2>
          <p className="mt-2 text-sm text-[var(--g1-text-subtle)]">
            Top-rated items loved by our customers
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {products.map((product, i) => (
            <motion.a
              key={product.id}
              href={`/product/${product.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all hover:border-[var(--g1-border-hover)] hover:shadow-[var(--g1-shadow-card)]"
            >
              {/* Rank Badge */}
              <div className="relative mb-3">
                <div
                  className={cn(
                    "aspect-square overflow-hidden rounded-xl bg-gradient-to-br",
                    getCategoryGradient(product.category)
                  )}
                >
                  <div className="flex h-full items-center justify-center">
                    <span className="text-xl font-bold text-[var(--g1-text-ghost)]">
                      G1ASS
                    </span>
                  </div>
                </div>
                <div className="absolute -left-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#c8a97e] text-xs font-bold text-white shadow-lg">
                  #{i + 1}
                </div>
              </div>

              <div className="mb-1 text-[9px] uppercase tracking-wider text-[#c8a97e]">
                {product.brand}
              </div>
              <h3 className="mb-2 text-xs font-medium text-[var(--g1-text)] line-clamp-2">
                {product.title}
              </h3>

              {/* Rating */}
              <div className="mb-2 flex items-center gap-1">
                <Star size={12} className="fill-[#c8a97e] text-[#c8a97e]" />
                <span className="text-xs font-semibold text-[var(--g1-text)]">
                  {product.rating}
                </span>
                <span className="text-[10px] text-[var(--g1-text-faint)]">
                  ({product.reviewCount})
                </span>
              </div>

              <div className="text-sm font-bold text-[var(--g1-text)]">
                {formatPrice(product.priceUSD)}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
