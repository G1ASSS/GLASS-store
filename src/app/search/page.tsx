"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Suspense,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Flame,
  Clock,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { ProductCard } from "@/components/ui/product-card";
import { useSearchParams } from "next/navigation";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { sampleProducts } from "@/lib/sample-data";
import { useTranslation } from "@/i18n/use-translation";

const CATEGORIES = ["All", "electronics", "fashion", "beauty", "accessories"] as const;
type SortOptionValue =
  | "relevance"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "rating_desc";

const HOT_SEARCHES = [
  { label: "Headphones", hot: true },
  { label: "Smartwatch", hot: true },
  { label: "Ceramic Watch", hot: false },
  { label: "Perfume", hot: false },
  { label: "Leather Tote", hot: false },
  { label: "Tom Ford", hot: false },
  { label: "Apple", hot: false },
  { label: "Dior", hot: false },
];

const QUICK_VISUAL_CATEGORIES = [
  {
    label: "All",
    category: "All",
    image: "/images/hero-showcase.jpg",
  },
  {
    label: "Electronics",
    category: "electronics",
    image: "/images/products/obsidian-headphones.jpg",
  },
  {
    label: "Fashion",
    category: "fashion",
    image: "/images/products/midnight-tote.jpg",
  },
  {
    label: "Beauty",
    category: "beauty",
    image: "/images/products/noir-parfum.jpg",
  },
  {
    label: "Watches",
    category: "accessories",
    image: "/images/products/ceramic-watch.jpg",
  },
  {
    label: "Smart",
    category: "electronics",
    image: "/images/products/crystal-smartwatch.jpg",
  },
];

const RECENT_STORAGE_KEY = "g1ass_recent_searches";
const EMPTY_RECENT: string[] = [];
const recentListeners = new Set<() => void>();
let cachedRecentRaw: string | null | undefined;
let cachedRecentList: string[] = EMPTY_RECENT;

function subscribeRecentSearches(callback: () => void) {
  recentListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === RECENT_STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    recentListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getRecentSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_RECENT;
  const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
  if (raw !== cachedRecentRaw) {
    cachedRecentRaw = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : [];
      cachedRecentList = Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string").slice(0, 8)
        : EMPTY_RECENT;
    } catch {
      cachedRecentList = EMPTY_RECENT;
    }
  }
  return cachedRecentList;
}

function getRecentServerSnapshot(): string[] {
  return EMPTY_RECENT;
}

function writeRecentSearches(next: string[]) {
  if (typeof window === "undefined") return;
  const normalized = next.slice(0, 8);
  const serialized = JSON.stringify(normalized);
  window.localStorage.setItem(RECENT_STORAGE_KEY, serialized);
  cachedRecentRaw = serialized;
  cachedRecentList = normalized;
  recentListeners.forEach((listener) => listener());
}

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategoryRaw = searchParams.get("category") || "All";
  const initialCategory = CATEGORIES.find(
    (c) => c.toLowerCase() === initialCategoryRaw.toLowerCase()
  )
    ? (CATEGORIES.find(
        (c) => c.toLowerCase() === initialCategoryRaw.toLowerCase()
      ) as string)
    : "All";
  const initialSortParam =
    searchParams.get("sortBy") || searchParams.get("sort") || "relevance";
  const normalizedInitialSort: SortOptionValue =
    initialSortParam === "rating"
      ? "rating_desc"
      : (
          [
            "relevance",
            "newest",
            "price_asc",
            "price_desc",
            "rating_desc",
          ] as const
        ).includes(initialSortParam as SortOptionValue)
      ? (initialSortParam as SortOptionValue)
      : "relevance";

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOptionValue>(normalizedInitialSort);
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [preorderOnly, setPreorderOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(5000);

  const recentSearches = useSyncExternalStore(
    subscribeRecentSearches,
    getRecentSnapshot,
    getRecentServerSnapshot
  );

  const { t } = useTranslation();

  const sortOptions: Array<{ label: string; value: SortOptionValue }> = [
    { label: t("search.featuredTitle"), value: "relevance" },
    { label: t("product.topRated"), value: "rating_desc" },
    { label: t("search.priceLowHigh"), value: "price_asc" },
    { label: t("search.priceHighLow"), value: "price_desc" },
    { label: t("search.newestTitle"), value: "newest" },
  ];

  const { data: liveCatalog, isLoading, isError } = useCatalog({
    q: query.trim() || undefined,
    category: activeCategory !== "All" ? activeCategory : undefined,
    inStock: inStockOnly ? true : undefined,
    maxPriceUSD: maxPrice < 5000 ? maxPrice : undefined,
    sortBy: sortBy === "relevance" ? undefined : sortBy,
    limit: 50,
  });

  // Fallback locally over sampleProducts whenever live DB is unavailable
  const fallbackFiltered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const list = sampleProducts.filter((product) => {
      if (
        activeCategory !== "All" &&
        product.category.toLowerCase() !== activeCategory.toLowerCase()
      ) {
        return false;
      }
      if (inStockOnly && !product.inStock) return false;
      if (preorderOnly && !(!product.inStock && product.isPreorder)) return false;
      if (onSaleOnly && product.badge !== "sale") return false;
      if (maxPrice < 5000 && product.priceUSD > maxPrice) return false;
      if (qLower) {
        const haystack = [
          product.title,
          product.brand,
          product.description,
          product.category,
          ...(product.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }
      return true;
    });

    const sorted = list.slice();
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.priceUSD - a.priceUSD);
    } else if (sortBy === "rating_desc") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      sorted.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    } else {
      // Relevance/featured: show studio-photographed and featured picks first
      sorted.sort((a, b) => {
        const aScore = (a.images?.length ? 2 : 0) + (a.isFeatured ? 1 : 0);
        const bScore = (b.images?.length ? 2 : 0) + (b.isFeatured ? 1 : 0);
        return bScore - aScore;
      });
    }
    return sorted;
  }, [
    query,
    activeCategory,
    inStockOnly,
    preorderOnly,
    onSaleOnly,
    maxPrice,
    sortBy,
  ]);

  const products = useMemo(() => {
    if (liveCatalog && !isError) {
      return liveCatalog.filter((product) => {
        if (preorderOnly && !(!product.inStock && product.isPreorder))
          return false;
        if (onSaleOnly && product.badge !== "sale") return false;
        return true;
      });
    }
    return fallbackFiltered;
  }, [liveCatalog, isError, preorderOnly, onSaleOnly, fallbackFiltered]);

  const saveSearchTerm = useCallback(
    (term: string) => {
      const cleaned = term.trim();
      if (!cleaned) return;
      const deduped = [
        cleaned,
        ...recentSearches.filter(
          (item) => item.toLowerCase() !== cleaned.toLowerCase()
        ),
      ];
      writeRecentSearches(deduped);
    },
    [recentSearches]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSearchTerm(query);
  };

  const handleSelectSuggestion = (term: string) => {
    setQuery(term);
    saveSearchTerm(term);
  };

  const handleResetAll = () => {
    setQuery("");
    setActiveCategory("All");
    setSortBy("relevance");
    setInStockOnly(false);
    setPreorderOnly(false);
    setOnSaleOnly(false);
    setMaxPrice(5000);
  };

  const activeFilterCount =
    (inStockOnly ? 1 : 0) +
    (preorderOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0) +
    (maxPrice < 5000 ? 1 : 0);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        {/* Sticky SHEIN × G1ASS Pro Search Bar & Category Strip */}
        <div className="sticky top-16 z-30 border-b border-[var(--g1-border)] bg-[var(--g1-bg)]/90 backdrop-blur-2xl">
          <div className="mx-auto max-w-7xl px-3 py-3 sm:px-6 md:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-subtle)]"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("search.placeholder")}
                  aria-label={t("search.placeholder")}
                  className={cn(
                    "w-full rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] py-2.5 pl-11 pr-24 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-all sm:py-3",
                    "focus:border-[#c8a97e] focus:ring-2 focus:ring-[#c8a97e]/20 dark:bg-white/[0.04]"
                  )}
                />

                {query && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setQuery("")}
                    className="absolute right-[72px] top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--g1-text-faint)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                  >
                    <X size={14} />
                  </button>
                )}

                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#09090b] to-[#27272a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white transition-transform active:scale-95 dark:from-[#c8a97e] dark:to-[#ebd4b4] dark:text-[#09090b]"
                >
                  Search
                </button>
              </div>

              <button
                type="button"
                aria-label="Toggle filters"
                onClick={() => setShowFilters((v) => !v)}
                className={cn(
                  "relative flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-all sm:h-11",
                  showFilters || activeFilterCount > 0
                    ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                    : "border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-text)] hover:border-[#c8a97e]/45"
                )}
              >
                <SlidersHorizontal size={14} />
                <span className="hidden sm:inline">{t("search.filters")}</span>
                {activeFilterCount > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#fa5238] px-1 text-[9px] font-black text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </form>

            {/* Category Pill Bar + Sort Control */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                        isActive
                          ? "text-white dark:text-[#09090b]"
                          : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="search-cat-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#09090b] dark:bg-gradient-to-tr dark:from-[#dfc5a4] dark:to-[#c8a97e]"
                        />
                      )}
                      <span className="relative z-10">
                        {cat === "All"
                          ? t("search.allCategories")
                          : cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative hidden shrink-0 md:block">
                <select
                  aria-label={t("search.sortBy")}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOptionValue)}
                  className="appearance-none rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-3.5 py-1.5 pr-8 text-xs font-bold text-[var(--g1-text)] outline-none transition-colors hover:border-[#c8a97e]/50"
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
        </div>

        <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 md:px-8 md:py-6">
          {/* Expandable Glass Filter Drawer */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-5 overflow-hidden rounded-2xl border border-[#c8a97e]/25 bg-[var(--g1-surface)] p-4 shadow-md sm:p-5"
              >
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {/* Max Price Slider & Presets */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--g1-text)]">
                        {t("search.priceRange")}
                      </h3>
                      <span className="text-xs font-bold text-[#fa5238]">
                        {maxPrice === 5000 ? "Any Price" : `Up to $${maxPrice}`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={5000}
                      step={50}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#c8a97e]"
                    />
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {[150, 300, 500, 1000, 5000].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setMaxPrice(p)}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all",
                            maxPrice === p
                              ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                              : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                          )}
                        >
                          {p === 5000 ? "Any" : `< $${p}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort Presets */}
                  <div>
                    <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--g1-text)]">
                      {t("search.sortBy")}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {sortOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSortBy(opt.value)}
                          className={cn(
                            "rounded-full border px-3 py-1 text-[11px] font-bold transition-all",
                            sortBy === opt.value
                              ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                              : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Availability Switches & Reset */}
                  <div className="flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--g1-text)]">
                        Availability &amp; Offers
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setInStockOnly((v) => !v)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-bold transition-all",
                            inStockOnly
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                              : "border-[var(--g1-border)] text-[var(--g1-text-secondary)]"
                          )}
                        >
                          {t("common.inStock")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreorderOnly((v) => !v)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-bold transition-all",
                            preorderOnly
                              ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                              : "border-[var(--g1-border)] text-[var(--g1-text-secondary)]"
                          )}
                        >
                          {t("common.preorder")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setOnSaleOnly((v) => !v)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-bold transition-all",
                            onSaleOnly
                              ? "border-[#fa5238] bg-[#fa5238]/15 text-[#fa5238]"
                              : "border-[var(--g1-border)] text-[var(--g1-text-secondary)]"
                          )}
                        >
                          Flash Sale
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2 text-xs font-bold text-[var(--g1-text-subtle)] transition-colors hover:text-[var(--g1-text)]"
                    >
                      <RotateCcw size={12} />
                      {t("search.clearFilters")}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Discovery Panel: Quick Visual Categories + Hot Searches + Recent Searches */}
          {!query && (
            <div className="mb-5 space-y-4">
              {/* Compact Visual Category Circle Shortcuts */}
              <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-1">
                {QUICK_VISUAL_CATEGORIES.map((item) => {
                  const isSelected = activeCategory === item.category && item.label !== "Smart";
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveCategory(item.category)}
                      className="group flex shrink-0 flex-col items-center gap-1.5"
                    >
                      <div
                        className={cn(
                          "relative h-14 w-14 overflow-hidden rounded-full border-2 transition-all sm:h-16 sm:w-16",
                          isSelected
                            ? "border-[#fa5238] scale-105 shadow-md"
                            : "border-[var(--g1-border)] group-hover:border-[#c8a97e]"
                        )}
                      >
                        <Image
                          src={item.image}
                          alt={item.label}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <span
                        className={cn(
                          "text-[11px] font-bold",
                          isSelected
                            ? "text-[#fa5238]"
                            : "text-[var(--g1-text-secondary)]"
                        )}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Hot & Recent Searches Box */}
              <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] p-3.5 sm:p-4">
                {recentSearches.length > 0 && (
                  <div className="mb-3.5 border-b border-[var(--g1-border)] pb-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--g1-text-secondary)]">
                        <Clock size={12} className="text-[#c8a97e]" />
                        Recent Searches
                      </span>
                      <button
                        type="button"
                        onClick={() => writeRecentSearches([])}
                        className="text-[11px] font-semibold text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recentSearches.map((term) => (
                        <div
                          key={term}
                          className="inline-flex items-center overflow-hidden rounded-full border border-[var(--g1-border)] bg-[var(--g1-badge-bg)]"
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectSuggestion(term)}
                            className="px-3 py-1 text-xs font-medium text-[var(--g1-text)] hover:text-[#c8a97e]"
                          >
                            {term}
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${term}`}
                            onClick={() =>
                              writeRecentSearches(
                                recentSearches.filter((x) => x !== term)
                              )
                            }
                            className="pr-2.5 text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]"
                          >
                            <X size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--g1-text)]">
                      <Flame size={12} className="fill-[#fa5238] text-[#fa5238]" />
                      Hot Searches
                    </span>
                    <Link
                      href="/deals"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#fa5238] hover:underline"
                    >
                      <Sparkles size={11} />
                      Flash Deals
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {HOT_SEARCHES.map((tag) => (
                      <button
                        key={tag.label}
                        type="button"
                        onClick={() => handleSelectSuggestion(tag.label)}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-all hover:-translate-y-0.5",
                          tag.hot
                            ? "border-[#fa5238]/30 bg-[#fa5238]/10 text-[#fa5238]"
                            : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text-secondary)] hover:border-[#c8a97e] hover:text-[var(--g1-text)]"
                        )}
                      >
                        {tag.hot && <Flame size={10} className="fill-current" />}
                        {tag.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Inline Filter Chips + Result Counter */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => setInStockOnly((v) => !v)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition-all",
                  inStockOnly
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                    : "border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-text-secondary)]"
                )}
              >
                In Stock
              </button>
              <button
                type="button"
                onClick={() => setPreorderOnly((v) => !v)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition-all",
                  preorderOnly
                    ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                    : "border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-text-secondary)]"
                )}
              >
                Pre-Order
              </button>
              <button
                type="button"
                onClick={() => setMaxPrice((p) => (p === 300 ? 5000 : 300))}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition-all",
                  maxPrice === 300
                    ? "border-[#c8a97e] bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]"
                    : "border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-text-secondary)]"
                )}
              >
                Under $300
              </button>
              {(activeFilterCount > 0 || query || activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="shrink-0 text-[11px] font-bold text-[#fa5238] underline"
                >
                  Reset
                </button>
              )}
            </div>

            <p className="text-xs font-medium text-[var(--g1-text-faint)]">
              {t("search.showing")}{" "}
              <span className="font-bold text-[var(--g1-text)]">
                {products.length}
              </span>{" "}
              {t("search.results")}
              {query && (
                <>
                  {" "}
                  for &ldquo;
                  <span className="font-semibold text-[var(--g1-text)]">
                    {query}
                  </span>
                  &rdquo;
                </>
              )}
            </p>
          </div>

          {/* Dense SHEIN × G1ASS Results Grid */}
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
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-surface)] px-6 py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-badge-bg)]">
                <Search size={26} className="text-[var(--g1-text-subtle)]" />
              </div>
              <h3 className="mb-1.5 text-lg font-bold text-[var(--g1-text)]">
                {t("search.noProductsFound")}
              </h3>
              <p className="mb-5 max-w-sm text-xs text-[var(--g1-text-subtle)] sm:text-sm">
                {t("search.noProductsFoundDesc")}
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#09090b] shadow"
              >
                Show All Products
              </button>
            </div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}

function SearchContentWrapper() {
  const searchParams = useSearchParams();
  return <SearchContent key={searchParams.toString()} />;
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
      <SearchContentWrapper />
    </Suspense>
  );
}
