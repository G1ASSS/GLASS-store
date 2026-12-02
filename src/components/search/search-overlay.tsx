"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp, Clock, ArrowRight, Star } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { useUIStore } from "@/stores/ui-store";
import { formatPrice, sampleProducts } from "@/lib/sample-data";
import { useRouter } from "next/navigation";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { ProductMedia } from "@/components/ui/product-media";
import Link from "next/link";

const trendingSearches = [
  "AirPods Pro",
  "iPhone 16 Case",
  "Nike Air Max",
  "Dior Foundation",
  "Tom Ford Perfume",
  "MacBook Pro",
];

const recentSearches = [
  "wireless headphones",
  "smartwatch",
  "leather bag",
];

export function SearchOverlay() {
  const isOpen = useUIStore((s) => s.isSearchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const closeOverlay = useCallback(() => {
    setQuery("");
    setOpen(false);
  }, [setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 100);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeOverlay();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, closeOverlay]);

  const { data: searchResults = [], isError } = useCatalog({
    q: query && query.length >= 2 ? query : undefined,
    limit: 5,
  });

  const liveResults =
    searchResults.length > 0 && !isError
      ? searchResults
      : query.trim().length >= 2
        ? sampleProducts
            .filter((p) => {
              const qLower = query.trim().toLowerCase();
              return (
                p.title.toLowerCase().includes(qLower) ||
                p.brand.toLowerCase().includes(qLower) ||
                p.category.toLowerCase().includes(qLower) ||
                (p.tags || []).some((tag) => tag.toLowerCase().includes(qLower))
              );
            })
            .slice(0, 5)
        : [];

  const handleSubmit = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      closeOverlay();
    }
  };

  const handleSuggestionClick = (term: string) => {
    router.push(`/search?q=${encodeURIComponent(term)}`);
    closeOverlay();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center pt-[10vh] px-4">
          {/* Theme-aware Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeOverlay}
            className="absolute inset-0 bg-[var(--g1-overlay)] backdrop-blur-md"
          />

          {/* Search container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-2xl origin-top"
          >
            {/* Input Wrapper */}
            <div className="relative overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] shadow-[var(--g1-shadow-card)] transition-all focus-within:border-[#c8a97e]/60 focus-within:shadow-[0_0_30px_rgba(200,169,126,0.15)]">
              <div className="flex items-center px-6 py-4">
                <Search size={22} className="text-[#c8a97e] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="Search products, brands, categories..."
                  className="w-full bg-transparent px-4 text-lg md:text-xl font-light tracking-wide text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none"
                />
                <button
                  onClick={closeOverlay}
                  className="rounded-full p-2 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg)] hover:text-[var(--g1-text)] shrink-0"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Results container */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="mt-4 overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] shadow-[var(--g1-shadow-dropdown)] backdrop-blur-3xl"
            >
              <div className="p-4 sm:p-6">
                {liveResults.length > 0 ? (
                  <div className="space-y-4">
                    <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--g1-text-ghost)]">
                      Top Products
                    </p>
                    <div className="space-y-1">
                      {liveResults.map((product) => (
                        <Link
                           key={product.id}
                           href={`/product/${product.id}`}
                           onClick={closeOverlay}
                           className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[var(--g1-glass-bg-hover)]"
                        >
                           <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[var(--g1-border)] bg-[var(--g1-glass-bg)] transition-colors group-hover:border-[#c8a97e]/40">
                             <ProductMedia product={product} compact />
                           </div>
                           <div className="flex-1 min-w-0">
                             <p className="text-sm md:text-base font-medium text-[var(--g1-text)] truncate group-hover:text-[#c8a97e] transition-colors">
                               {product.title}
                             </p>
                             <p className="text-[11px] text-[var(--g1-text-faint)] tracking-wider uppercase mt-0.5">{product.brand}</p>
                           </div>
                           <div className="text-right shrink-0">
                             <p className="text-sm font-bold text-[var(--g1-text)] tracking-wide">
                               {formatPrice(product.localPrice ?? 0, product.localCurrency)}
                             </p>
                             <div className="flex justify-end items-center gap-1 mt-0.5">
                               <Star size={10} className="fill-[#c8a97e] text-[#c8a97e]" />
                               <span className="text-[11px] text-[var(--g1-text-faint)]">{product.rating}</span>
                             </div>
                           </div>
                        </Link>
                      ))}
                    </div>
                    
                    <div className="pt-2 border-t border-[var(--g1-border)]">
                      <button
                        onClick={handleSubmit}
                        className="group flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[var(--g1-text-muted)] transition-all hover:bg-[#c8a97e] hover:text-[#09090b]"
                      >
                        <span className="group-hover:text-[#09090b]">View all search results for &ldquo;{query}&rdquo;</span>
                        <ArrowRight size={16} className="text-[#c8a97e] transition-transform group-hover:translate-x-1 group-hover:text-[#09090b]" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-8 sm:grid-cols-2">
                    {/* Recent searches */}
                    {recentSearches.length > 0 && (
                      <div>
                        <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--g1-text-ghost)]">
                          <Clock size={12} className="text-[#c8a97e]" />
                          Recent Searches
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              onClick={() => handleSuggestionClick(term)}
                              className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-glass-bg)] px-4 py-2 text-xs md:text-sm font-medium text-[var(--g1-text-muted)] transition-all hover:border-[#c8a97e]/50 hover:bg-[#c8a97e]/10 hover:text-[var(--g1-text)]"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trending searches */}
                    <div>
                      <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--g1-text-ghost)]">
                        <TrendingUp size={12} className="text-[#c8a97e]" />
                        Trending Now
                      </p>
                      <div className="space-y-1">
                        {trendingSearches.map((term, i) => (
                          <button
                            key={term}
                            onClick={() => handleSuggestionClick(term)}
                            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--g1-glass-bg-hover)]"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--g1-input-bg)] text-[10px] font-bold text-[var(--g1-text-faint)] group-hover:bg-[#c8a97e]/20 group-hover:text-[#c8a97e] transition-colors border border-[var(--g1-border)]">
                              {i + 1}
                            </span>
                            <span className="text-sm font-medium text-[var(--g1-text-muted)] group-hover:text-[var(--g1-text)] transition-colors">
                              {term}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
