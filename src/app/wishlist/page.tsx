"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowLeft, Star, ShoppingCart, Share2, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { formatPrice } from "@/lib/sample-data";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useState, useMemo } from "react";
import { useTranslation } from "@/i18n/use-translation";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useTranslation();

  const [sortBy, setSortBy] = useState<"added" | "price-asc" | "price-desc" | "name">("added");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const cats = new Set(items.map((i) => i.category));
    return ["all", ...Array.from(cats)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const result = filterCategory === "all" ? items : items.filter((i) => i.category === filterCategory);
    switch (sortBy) {
      case "price-asc":
        return [...result].sort((a, b) => a.priceUSD - b.priceUSD);
      case "price-desc":
        return [...result].sort((a, b) => b.priceUSD - a.priceUSD);
      case "name":
        return [...result].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return result;
    }
  }, [items, sortBy, filterCategory]);

  const handleMoveToCart = (productId: string) => {
    const product = items.find((i) => i.id === productId);
    if (product) {
      if (!product.inStock && !product.isPreorder) {
        addToast({ type: "error", title: "Out of stock", description: product.title });
        return;
      }
      addToCart(product);
      removeItem(productId);
      addToast({ type: "cart", title: t("cart.item") + " moved", description: product.title });
    }
  };

  const handleMoveAllToCart = () => {
    const availableItems = items.filter((i) => i.inStock || i.isPreorder);
    availableItems.forEach((product) => {
      addToCart(product);
      removeItem(product.id);
    });
    addToast({ type: "cart", title: `${availableItems.length} items moved to cart` });
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                {t("wishlist.title")}
              </h1>
              <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
                {items.length} {items.length !== 1 ? t("wishlist.savedItems") : t("wishlist.savedItem")}
              </p>
            </div>
            {items.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const text = `My G1ASS Wishlist:\n${items.map((p) => `• ${p.title} - ${formatPrice(p.localPrice ?? 0, p.localCurrency)}`).join("\n")}`;
                    if (navigator.share) {
                      navigator.share({ title: "My G1ASS Wishlist", text });
                    } else {
                      navigator.clipboard.writeText(text);
                      addToast({ type: "success", title: "Wishlist copied to clipboard" });
                    }
                  }}
                  className="flex items-center gap-1.5 text-xs font-medium text-[var(--g1-text-subtle)] transition-colors hover:text-[var(--g1-text)]"
                >
                  <Share2 size={13} />
                  {t("common.share")}
                </button>
                <button
                  onClick={handleMoveAllToCart}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#c8a97e] transition-colors hover:text-[#dfc5a4]"
                >
                  <ShoppingCart size={13} />
                  {t("wishlist.moveAllToCart")}
                </button>
                <button
                  onClick={clearWishlist}
                  className="text-xs text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
                >
                  {t("wishlist.clearAll")}
                </button>
              </div>
            )}
          </motion.div>

          {items.length > 0 ? (
            <>
              {/* Sort & Filter bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="mb-4 flex flex-wrap items-center gap-2"
              >
                {/* Category filter */}
                <div className="flex items-center gap-1.5">
                  <SlidersHorizontal size={12} className="text-[var(--g1-text-faint)]" />
                  <div className="flex gap-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={cn(
                          "rounded-lg px-2.5 py-1.5 text-[10px] font-medium capitalize transition-all",
                          filterCategory === cat
                            ? "bg-[#c8a97e]/10 text-[#c8a97e] border border-[#c8a97e]/20"
                            : "text-[var(--g1-text-faint)] hover:text-[var(--g1-text-secondary)] border border-transparent"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ml-auto flex items-center gap-1.5">
                  <ArrowUpDown size={12} className="text-[var(--g1-text-faint)]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-2.5 py-1.5 text-[10px] text-[var(--g1-text-secondary)] outline-none"
                  >
                    <option value="added">{t("wishlist.sort.dateAdded")}</option>
                    <option value="price-asc">{t("wishlist.sort.priceLowHigh")}</option>
                    <option value="price-desc">{t("wishlist.sort.priceHighLow")}</option>
                    <option value="name">{t("wishlist.sort.nameAZ")}</option>
                  </select>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      delay: i * 0.04,
                      duration: 0.35,
                    }}
                    className={cn(
                      "group relative rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-300 md:p-4",
                      "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
                    )}
                  >
                    {/* Image */}
                    <a
                      href={`/product/${product.id}`}
                      className={cn("relative mb-3 block aspect-square overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-[var(--g1-text-ghost)]">
                          G1ASS
                        </span>
                      </div>
                      {/* Badges */}
                      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
                        {product.badge === "new" && (
                          <span className="rounded-full bg-blue-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">NEW</span>
                        )}
                        {product.badge === "bestseller" && (
                          <span className="rounded-full bg-[#c8a97e]/90 px-2 py-0.5 text-[9px] font-semibold text-[#09090b]">BESTSELLER</span>
                        )}
                        {product.badge === "limited" && (
                          <span className="rounded-full bg-purple-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">LIMITED</span>
                        )}
                        {product.badge === "sale" && (
                          <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">SALE</span>
                        )}
                        {!product.inStock && (
                          <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">OUT OF STOCK</span>
                        )}
                      </div>
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
                      )}
                    </a>

                    {/* Info */}
                    <p className="text-[10px] uppercase tracking-wider text-[#c8a97e]">
                      {product.brand}
                    </p>
                    <a
                      href={`/product/${product.id}`}
                      className="mt-1 block text-xs font-medium text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)] md:text-sm"
                    >
                      {product.title}
                    </a>
                    <div className="mt-1 flex items-center gap-1">
                      <Star
                        size={10}
                        className="fill-[#c8a97e] text-[#c8a97e]"
                      />
                      <span className="text-[10px] text-[var(--g1-text-subtle)]">
                        {product.rating}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[var(--g1-text)]">
                      {formatPrice(
                        product.localPrice ?? 0,
                        product.localCurrency
                      )}
                    </p>

                    {/* Actions */}
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => handleMoveToCart(product.id)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#c8a97e] py-2 text-[11px] font-semibold text-[#09090b] transition-colors hover:bg-[#dfc5a4]"
                      >
                        <ShoppingBag size={12} />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-faint)] transition-colors hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>

              {filteredItems.length === 0 && items.length > 0 && (
                <p className="py-12 text-center text-sm text-[var(--g1-text-faint)]">
                  {t("wishlist.noItemsFilter")}
                </p>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <Heart size={40} className="text-[var(--g1-text-ghost)]" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-[var(--g1-text-secondary)]">
                {t("wishlist.empty")}
              </h2>
              <p className="mb-8 text-sm text-[var(--g1-text-faint)]">
                {t("wishlist.emptyDesc")}
              </p>
              <Button
                variant="primary"
                onClick={() => (window.location.href = "/search")}
              >
                <ArrowLeft size={16} />
                {t("wishlist.exploreProducts")}
              </Button>
            </motion.div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
