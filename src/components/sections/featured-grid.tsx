"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { sampleProducts } from "@/lib/sample-data";
import { ProductCard } from "@/components/ui/product-card";

const FEED_TABS = [
  { id: "recommend", label: "Recommend" },
  { id: "top-rated", label: "Best Sellers" },
  { id: "electronics", label: "Electronics" },
  { id: "fashion", label: "Fashion" },
  { id: "beauty", label: "Beauty" },
  { id: "accessories", label: "Watches & Acc" },
  { id: "preorder", label: "Pre-Order" },
];

type SortMode = "featured" | "rating" | "price_asc" | "price_desc";

export function FeaturedGrid() {
  const [activeTab, setActiveTab] = useState("recommend");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const { data, isLoading, isError } = useCatalog({
    limit: 12,
    sortBy: "rating_desc",
  });

  const baseCatalog = useMemo(() => {
    if (data && data.length > 0) return data;
    if (isLoading && !isError) return [];
    return sampleProducts.slice().sort((a, b) => {
      const aImg = a.images?.length ? 1 : 0;
      const bImg = b.images?.length ? 1 : 0;
      return bImg - aImg;
    });
  }, [data, isLoading, isError]);

  const products = useMemo(() => {
    let list = baseCatalog;
    if (activeTab === "top-rated") {
      list = baseCatalog.slice().sort((a, b) => b.rating - a.rating);
    } else if (activeTab === "preorder") {
      list = baseCatalog.filter((p) => !p.inStock && p.isPreorder);
    } else if (activeTab !== "recommend") {
      list = baseCatalog.filter((p) => p.category.toLowerCase() === activeTab);
    }

    const sorted = list.slice();
    if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.priceUSD - a.priceUSD);
    }

    return sorted.slice(0, 10);
  }, [baseCatalog, activeTab, sortBy]);

  return (
    <section className="bg-[var(--g1-bg)] py-5 sm:py-8">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        {/* Section Title */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame size={17} className="fill-[#fa5238] text-[#fa5238]" />
            <h2 className="text-lg font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-xl">
              For You
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="for-you-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="for-you-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-3 py-1 text-[11px] font-bold text-[var(--g1-text)] focus:border-[#c8a97e] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>

            <Link
              href="/search"
              className="hidden items-center gap-1 text-xs font-bold text-[var(--g1-text-secondary)] hover:text-[#fa5238] sm:inline-flex"
            >
              See All
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Interactive Animated Filter Tab Row */}
        <div className="no-scrollbar -mx-3 mb-4 flex gap-1.5 overflow-x-auto border-b border-[var(--g1-border)] px-3 pb-2.5 sm:mx-0 sm:px-0">
          {FEED_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  isActive
                    ? "text-white dark:text-[#09090b]"
                    : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="shein-feed-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#09090b] dark:bg-gradient-to-tr dark:from-[#dfc5a4] dark:to-[#c8a97e]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dense 2-Col Mobile / 5-Col Desktop Product Grid */}
        {isLoading && !isError ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-[3/4] animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]" />
                <div className="h-3 w-3/4 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-3.5 w-1/2 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        {/* View All CTA */}
        <div className="mt-7 text-center">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-8 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--g1-text)] shadow-sm transition-all hover:border-[#c8a97e] hover:text-[#b58749] dark:hover:text-[#dfc5a4]"
          >
            View Full Catalog
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
