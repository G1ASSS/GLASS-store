"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Suspense, useState } from "react";
import Image from "next/image";
import { Search, SlidersHorizontal, X, Star, Heart, ChevronDown, Eye } from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { MmkPrice } from "@/components/ui/mmk-price";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useUIStore } from "@/stores/ui-store";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { useTranslation } from "@/i18n/use-translation";

const categories = ["All", "electronics", "fashion", "beauty", "accessories"];
type SortOptionValue = "relevance" | "newest" | "price_asc" | "price_desc" | "rating_desc";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "All";
  const initialSortParam = searchParams.get("sortBy") || searchParams.get("sort") || "relevance";
  const normalizedInitialSort: SortOptionValue =
    initialSortParam === "rating"
      ? "rating_desc"
      : (["relevance", "newest", "price_asc", "price_desc", "rating_desc"] as const).includes(
          initialSortParam as SortOptionValue
        )
      ? (initialSortParam as SortOptionValue)
      : "relevance";

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOptionValue>(normalizedInitialSort);
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(5000);

  const { t } = useTranslation();

  const sortOptions: Array<{ label: string; value: SortOptionValue }> = [
    { label: t("search.featuredTitle"), value: "relevance" },
    { label: t("search.priceLowHigh"), value: "price_asc" },
    { label: t("search.priceHighLow"), value: "price_desc" },
    { label: t("product.topRated"), value: "rating_desc" },
    { label: t("search.newestTitle"), value: "newest" },
  ];

  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);

  const { data: products = [], isLoading } = useCatalog({
    q: query || undefined,
    category: activeCategory !== "All" ? activeCategory : undefined,
    inStock: inStockOnly || undefined,
    maxPriceUSD: maxPrice < 5000 ? maxPrice : undefined,
    sortBy: sortBy === "relevance" ? undefined : sortBy,
    limit: 50,
  });

  const filteredProducts = products;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className={cn(
                  "w-full rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-4 pl-12 pr-12 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none backdrop-blur-xl",
                  "transition-all focus:border-[#c8a97e]/30 focus:bg-[var(--g1-glass-bg-hover)] focus:ring-1 focus:ring-[#c8a97e]/20"
                )}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </motion.div>

          {/* Category pills + sort */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300",
                    activeCategory === cat
                      ? "bg-[#c8a97e] text-[#09090b]"
                      : "border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-muted)] hover:border-[var(--g1-border-hover)] hover:text-[var(--g1-text)]"
                  )}
                >
                  {cat === "All" ? t("search.allCategories") : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-2 text-xs text-[var(--g1-text-muted)] transition-colors hover:text-[var(--g1-text)] md:hidden"
              >
                <SlidersHorizontal size={14} />
              </button>

              <div className="relative hidden md:block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOptionValue)}
                  className="appearance-none rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2 pr-8 text-xs text-[var(--g1-text-muted)] outline-none transition-colors hover:text-[var(--g1-text)]"
                >
                  {sortOptions.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-[var(--g1-surface)] text-[var(--g1-text)]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
                />
              </div>
            </div>
          </div>

          {/* Unified Filters panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
              >
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                  {/* Max Price */}
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-[var(--g1-text)]">
                      {t("search.priceRange")}: <span className="text-[#c8a97e]">{maxPrice === 5000 ? "Any" : `$${maxPrice}`}</span>
                    </h3>
                    <input
                      type="range"
                      min={0}
                      max={5000}
                      step={50}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#c8a97e]"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[100, 500, 1000, 2000].map((p) => (
                        <button
                          key={p}
                          onClick={() => setMaxPrice(p)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-xs transition-all",
                            maxPrice === p
                              ? "border-[#c8a97e] bg-[#c8a97e]/10 text-[#c8a97e]"
                              : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
                          )}
                        >
                          Under ${p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort By */}
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-[var(--g1-text)]">{t("search.sortBy")}</h3>
                    <div className="flex flex-wrap gap-2">
                      {sortOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSortBy(opt.value)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-xs transition-all",
                            sortBy === opt.value
                              ? "border-[#c8a97e] bg-[#c8a97e]/10 text-[#c8a97e]"
                              : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Availability & Actions */}
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-[var(--g1-text)]">{t("search.filters")}</h3>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3">
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="accent-[#c8a97e]"
                      />
                      <span className="text-sm text-[var(--g1-text)]">{t("common.inStock")}</span>
                    </label>
                    <button
                      onClick={() => { setInStockOnly(false); setMaxPrice(5000); setSortBy("relevance"); }}
                      className="mt-3 w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2 text-xs font-medium text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                    >
                      {t("search.clearFilters")}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop filters row */}
          <div className="mb-4 hidden items-center gap-3 md:flex">
            <label className="flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-2">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#c8a97e]"
              />
              <span className="text-xs text-[var(--g1-text-secondary)]">{t("common.inStock")}</span>
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-2">
              <span className="text-xs text-[var(--g1-text-faint)]">Max:</span>
              <input
                type="range"
                min={0}
                max={5000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-[#c8a97e]"
              />
              <span className="text-xs font-medium text-[var(--g1-text-secondary)]">
                {maxPrice === 5000 ? "Any" : `$${maxPrice}`}
              </span>
            </div>
            {(inStockOnly || maxPrice < 5000) && (
              <button
                onClick={() => { setInStockOnly(false); setMaxPrice(5000); }}
                className="text-[10px] text-[var(--g1-text-faint)] underline transition-colors hover:text-[var(--g1-text)]"
              >
                {t("search.clearFilters")}
              </button>
            )}
          </div>

          {/* Results count */}
          <p className="mb-4 text-xs text-[var(--g1-text-faint)]">
            {t("search.showing")} {filteredProducts.length} {t("search.results")}
            {query && (
              <>
                {" "}
                for &ldquo;
                <span className="text-[var(--g1-text-muted)]">{query}</span>&rdquo;
              </>
            )}
          </p>

          {/* Results grid */}
          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3">
                  <div className="mb-3 aspect-square animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                  <div className="mb-1.5 h-2 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="mb-2 h-3 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, i) => (
                  <SearchProductCard
                    key={product.id}
                    product={product}
                    index={i}
                    isInWishlist={isInWishlist(product.id)}
                    onToggleWishlist={() => toggleWishlist(product)}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <Search size={32} className="text-[var(--g1-text-ghost)]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[var(--g1-text-secondary)]">
                {t("search.noProductsFound")}
              </h3>
              <p className="text-sm text-[var(--g1-text-faint)]">
                {t("search.noProductsFoundDesc")}
              </p>
            </div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--g1-bg)]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#c8a97e]/20 border-t-[#c8a97e]" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}

function SearchProductCard({
  product,
  index,
  isInWishlist,
  onToggleWishlist,
}: {
  product: Product;
  index: number;
  isInWishlist: boolean;
  onToggleWishlist: () => void;
}) {
  const { t } = useTranslation();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <a
        href={`/product/${product.id}`}
        className={cn(
          "group relative block rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-300 md:p-4",
          "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
        )}
      >
        <div className={cn("relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}>
          <div className="absolute inset-0 flex items-center justify-center">
            {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
              <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
            ) : product.images?.[0] ? (
              <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            ) : (
              <span className="text-lg font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
            )}
          </div>
          {/* Badges */}
          <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
            {product.badge === "new" && (
              <span className="rounded-full bg-blue-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.new").toUpperCase()}</span>
            )}
            {product.badge === "bestseller" && (
              <span className="rounded-full bg-[#c8a97e]/90 px-2 py-0.5 text-[9px] font-semibold text-[#09090b]">{t("product.bestseller").toUpperCase()}</span>
            )}
            {product.badge === "limited" && (
              <span className="rounded-full bg-purple-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.limited").toUpperCase()}</span>
            )}
            {product.badge === "sale" && (
              <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.sale").toUpperCase()}</span>
            )}
            {!product.inStock && (
              <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("common.outOfStock").toUpperCase()}</span>
            )}
          </div>
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
          )}
          <div className="absolute right-2 top-2 flex flex-col gap-1">
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleWishlist();
              }}
              className={cn(
                "rounded-full bg-black/40 p-2 backdrop-blur-xl transition-all",
                "opacity-0 group-hover:opacity-100",
                isInWishlist
                  ? "text-red-400 opacity-100"
                  : "text-[var(--g1-icon)] hover:text-[var(--g1-text)]"
              )}
            >
              <Heart
                size={14}
                fill={isInWishlist ? "currentColor" : "none"}
              />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                useUIStore.getState().setQuickViewProduct(product.id);
              }}
              className="rounded-full bg-black/40 p-2 text-[var(--g1-icon)] opacity-0 backdrop-blur-xl transition-all hover:text-[var(--g1-text)] group-hover:opacity-100"
            >
              <Eye size={14} />
            </button>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-wider text-[var(--g1-text-faint)]">
          {product.brand}
        </p>
        <h3 className="mt-1 text-xs font-medium text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)] md:text-sm">
          {product.title}
        </h3>
        <div className="mt-1 flex items-center gap-1">
          <Star size={10} className="fill-[#c8a97e] text-[#c8a97e]" />
          <span className="text-[10px] text-[var(--g1-text-subtle)]">{product.rating}</span>
          <span className="text-[10px] text-[var(--g1-text-faint)]">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>
        <MmkPrice priceUSD={product.priceUSD} compact showRate={false} className="mt-2" />
      </a>
    </motion.div>
  );
}
