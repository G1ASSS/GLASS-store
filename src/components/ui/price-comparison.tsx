"use client";

import { motion } from "framer-motion";
import { TrendingDown, ExternalLink, Check, Star } from "lucide-react";

interface PriceSource {
  store: string;
  price: number;
  shipping: number;
  total: number;
  url: string;
  inStock: boolean;
  rating?: number;
}

interface PriceComparisonProps {
  productName: string;
  sources: PriceSource[];
}

export function PriceComparison({ productName, sources }: PriceComparisonProps) {
  const sortedSources = [...sources].sort((a, b) => a.total - b.total);
  const lowestPrice = sortedSources[0]?.total || 0;
  const savings = sortedSources[sortedSources.length - 1]?.total - lowestPrice;

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
          <TrendingDown size={20} className="text-green-400" />
        </div>
        <div>
          <h3 className="font-semibold text-[var(--g1-text)]">Price Comparison</h3>
          <p className="text-xs text-[var(--g1-text-subtle)]">
            Save up to ${savings.toFixed(2)} by choosing the best deal
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {sortedSources.map((source, index) => {
          const isLowest = index === 0;
          const savingsAmount = source.total - lowestPrice;

          return (
            <motion.div
              key={source.store}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl border p-4 transition-all ${
                isLowest
                  ? "border-green-500/30 bg-green-500/5"
                  : "border-[var(--g1-border)] bg-[var(--g1-input-bg)]"
              }`}
            >
              <div className="mb-2 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-[var(--g1-text)]">
                      {source.store}
                    </h4>
                    {isLowest && (
                      <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-[10px] font-bold text-green-400">
                        BEST PRICE
                      </span>
                    )}
                  </div>
                  {source.rating && (
                    <div className="mt-1 flex items-center gap-1 text-xs text-[var(--g1-text-subtle)]">
                      <span className="flex items-center gap-1"><Star size={11} className="fill-[#c8a97e] text-[#c8a97e]" /> {source.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[var(--g1-text)]">
                    ${source.total.toFixed(2)}
                  </div>
                  {savingsAmount > 0 && (
                    <div className="text-xs text-red-400">
                      +${savingsAmount.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-3 flex items-center gap-4 text-xs text-[var(--g1-text-subtle)]">
                <span>Price: ${source.price.toFixed(2)}</span>
                <span>Shipping: ${source.shipping.toFixed(2)}</span>
                <span className={source.inStock ? "text-green-400" : "text-red-400"}>
                  {source.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
              >
                <ExternalLink size={14} />
                View on {source.store}
              </a>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3 text-center text-xs text-[var(--g1-text-faint)]">
        Prices updated in real-time • Last checked: Just now
      </div>
    </div>
  );
}
