"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Heart, Star, ShoppingBag, Eye, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/sample-data";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { useUIStore } from "@/stores/ui-store";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { ProductMedia } from "@/components/ui/product-media";
import { useTranslation } from "@/i18n/use-translation";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const SWATCHES = [
  { name: "Obsidian", hex: "#09090b" },
  { name: "Champagne", hex: "#c8a97e" },
  { name: "Silver", hex: "#9ca3af" },
];

const emptySubscribe = () => () => {};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);
  const inWishlist = mounted ? isInWishlist(product.id) : false;
  const { t } = useTranslation();

  const isPreorder = !product.inStock && product.isPreorder;
  const isAvailable = product.inStock || isPreorder;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAvailable) return;

    addToCart(product);
    addToast({
      type: "cart",
      title: isPreorder ? t("product.preorderAdded") : t("product.addedToCart"),
      description: product.title,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const wasInWishlist = inWishlist;
    toggleWishlist(product);
    addToast({
      type: wasInWishlist ? "info" : "success",
      title: wasInWishlist
        ? t("product.removedFromWishlist")
        : t("product.savedToWishlist"),
      description: product.title,
    });
  };

  const discountLabel =
    product.badge === "sale"
      ? "-30%"
      : index % 3 === 0
        ? "-15%"
        : null;

  return (
    <div className="group relative flex flex-col">
      {/* Edge-to-Edge 3:4 Retail Card Photo */}
      <Link
        href={`/product/${product.id}`}
        className={cn(
          "relative block aspect-[3/4] overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br bg-[var(--g1-surface-elevated)] transition-all duration-300 group-hover:border-[#c8a97e]/50 group-hover:shadow-md",
          getCategoryGradient(product.category)
        )}
      >
        <div className="absolute inset-0">
          <ProductMedia product={product} />
        </div>

        {/* Top-left Micro Tags */}
        <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
          {discountLabel && (
            <span className="rounded-md bg-gradient-to-r from-[#fa5238] to-[#f97316] px-1.5 py-0.5 text-[10px] font-black text-white shadow-sm">
              {discountLabel}
            </span>
          )}
          {isPreorder && (
            <span className="rounded-md bg-black/80 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#dfc5a4] backdrop-blur-sm">
              {t("common.preorder")}
            </span>
          )}
          {!isPreorder && product.badge === "new" && (
            <span className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white">
              {t("common.new")}
            </span>
          )}
          {!isPreorder && product.badge === "bestseller" && (
            <span className="rounded-md bg-[#09090b]/85 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#dfc5a4] backdrop-blur-sm">
              TOP
            </span>
          )}
          {product.badge === "limited" && (
            <span className="rounded-md bg-purple-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white">
              {t("common.limited")}
            </span>
          )}
          {!product.inStock && !product.isPreorder && (
            <span className="rounded-md bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-white">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Top-right Quick Wishlist Heart */}
        <button
          type="button"
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          onClick={handleToggleWishlist}
          className={cn(
            "absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition-all",
            inWishlist
              ? "bg-white/95 text-[#fa5238] shadow-sm dark:bg-black/75"
              : "bg-white/80 text-zinc-700 hover:scale-105 dark:bg-black/55 dark:text-white/80"
          )}
        >
          <Heart size={13} fill={inWishlist ? "currentColor" : "none"} />
        </button>

        {/* Bottom-right Frosted Action Dock */}
        <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Quick view"
            onClick={(e) => {
              e.preventDefault();
              useUIStore.getState().setQuickViewProduct(product.id);
            }}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all hover:scale-105 group-hover:opacity-100 md:flex"
          >
            <Eye size={14} />
          </button>

          <button
            type="button"
            aria-label={isPreorder ? "Preorder item" : "Add to cart"}
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all active:scale-90",
              isAvailable
                ? isPreorder
                  ? "bg-[#c8a97e] text-[#09090b] hover:bg-[#dfc5a4]"
                  : "bg-white/95 text-[#09090b] hover:bg-[#fa5238] hover:text-white"
                : "cursor-not-allowed bg-zinc-400/60 text-zinc-200"
            )}
          >
            {isPreorder ? <Clock size={14} /> : <ShoppingBag size={14} />}
          </button>
        </div>

        {/* Out of stock overlay */}
        {!product.inStock && !product.isPreorder && (
          <div className="absolute inset-0 bg-black/35" />
        )}
      </Link>

      {/* Compact Info Block */}
      <div className="space-y-1 px-0.5 pt-2">
        {/* Interactive Finish Swatches + Brand */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5">
            {SWATCHES.map((swatch, idx) => (
              <button
                key={swatch.name}
                type="button"
                aria-label={`${swatch.name} finish`}
                onClick={() => setSelectedSwatch(idx)}
                className={cn(
                  "h-2.5 w-2.5 rounded-full border transition-transform",
                  selectedSwatch === idx
                    ? "scale-110 ring-1 ring-[#c8a97e] ring-offset-1 ring-offset-[var(--g1-bg)] border-transparent"
                    : "border-black/20 opacity-75 hover:opacity-100 dark:border-white/25"
                )}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
          <span className="truncate text-[10px] font-bold uppercase tracking-wide text-[#a88a5e] dark:text-[#dfc5a4]">
            {product.brand}
          </span>
        </div>

        {/* Title */}
        <Link
          href={`/product/${product.id}`}
          className="block text-xs font-medium leading-snug text-[var(--g1-text)] line-clamp-1 hover:underline sm:text-[13px]"
        >
          {product.title}
        </Link>

        {/* Price + Rating Row */}
        <div className="flex flex-wrap items-baseline justify-between gap-1 pt-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-black text-[var(--g1-text)] sm:text-[15px]">
              {formatPrice(product.localPrice ?? 0, product.localCurrency)}
            </span>
            {discountLabel && (
              <span className="rounded bg-[#fa5238]/12 px-1 text-[10px] font-bold text-[#fa5238]">
                {discountLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 text-[10px] text-[var(--g1-text-subtle)]">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-[var(--g1-text-faint)]">
              ({product.reviewCount >= 1000
                ? `${(product.reviewCount / 1000).toFixed(1)}k`
                : product.reviewCount})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
