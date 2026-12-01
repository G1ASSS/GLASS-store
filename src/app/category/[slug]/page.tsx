"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ui/product-card";

type SortBy = "relevance" | "price_asc" | "price_desc" | "rating_desc" | "newest";

const categoryTitles: Record<string, string> = {
  electronics: "Electronics",
  fashion: "Fashion",
  beauty: "Beauty",
  accessories: "Accessories",
  home: "Home & Living",
  "home-living": "Home & Living",
  sports: "Sports & Outdoors",
  books: "Books & Media",
  toys: "Toys & Games",
  "toys-games": "Toys & Games",
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [sortBy, setSortBy] = useState<SortBy>("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  const categoryName =
    categoryTitles[slug.toLowerCase()] ||
    slug.charAt(0).toUpperCase() + slug.slice(1);

  const { data: products = [], isLoading } = useCatalog({
    category: slug,
    inStock: inStockOnly || undefined,
    sortBy,
    limit: 20,
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16 pb-24 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          {/* Header */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4"
            >
              <h1 className="text-3xl font-bold text-[var(--g1-text)] md:text-4xl">
                {categoryName}
              </h1>
              <p className="mt-2 text-sm text-[var(--g1-text-subtle)]">
                {products.length} products found
              </p>
            </motion.div>

            {/* Sort Options */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  showFilters || inStockOnly
                    ? "border-[#c8a97e] bg-[#c8a97e]/10 text-[#c8a97e]"
                    : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
                }`}
              >
                <Filter size={16} />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2 text-sm text-[var(--g1-text)] outline-none transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <option value="relevance">Relevance</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating_desc">Rating</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {showFilters && (
              <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--g1-text)]">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-[#c8a97e]"
                  />
                  In stock only
                </label>
                {inStockOnly && (
                  <button
                    type="button"
                    onClick={() => setInStockOnly(false)}
                    className="text-xs text-[#c8a97e] hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]"
                />
              ))}
            </div>
          ) : products.length > 0 ? (
            <motion.div
              key={`${sortBy}-${inStockOnly}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8">
              <SlidersHorizontal size={48} className="mb-4 text-[var(--g1-text-faint)]" />
              <h3 className="mb-2 text-lg font-semibold text-[var(--g1-text)]">
                No products found
              </h3>
              <p className="text-sm text-[var(--g1-text-subtle)]">
                Try adjusting your filters or check back later
              </p>
            </div>
          )}
        </div>
      </main>
      <MobileBottomNav />
    </>
  );
}
