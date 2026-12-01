"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Star, ShoppingBag, Eye, Clock } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { useUIStore } from "@/stores/ui-store";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useTranslation } from "@/i18n/use-translation";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);
  const inWishlist = isInWishlist(product.id);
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
      description: product.title 
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const wasInWishlist = inWishlist;
    toggleWishlist(product);
    addToast({
      type: wasInWishlist ? "info" : "success",
      title: wasInWishlist ? t("product.removedFromWishlist") : t("product.savedToWishlist"),
      description: product.title,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "group relative rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-500 md:p-4",
        "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)] hover:shadow-[var(--g1-shadow-card)]"
      )}
    >
      {/* Image Block */}
      <a
        href={`/product/${product.id}`}
        className={cn("relative block aspect-square overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
            <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
          ) : product.images?.[0] ? (
            <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <span className="text-2xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
          )}
        </div>

        {/* Badges / Tags */}
        <div className="absolute left-2 top-2 flex flex-col gap-1 z-10">
          {isPreorder && (
            <span className="rounded-full bg-gradient-to-r from-[#c8a97e] to-[#a88a5e] px-2.5 py-0.5 text-[10px] font-bold text-[#09090b] shadow-sm">
              {t("common.preorder").toUpperCase()}
            </span>
          )}
          {!isPreorder && product.badge === "new" && (
            <span className="rounded-full bg-blue-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              {t("common.new").toUpperCase()}
            </span>
          )}
          {!isPreorder && product.badge === "bestseller" && (
            <span className="rounded-full bg-[var(--g1-text)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--g1-bg)]">
              {t("common.bestseller").toUpperCase()}
            </span>
          )}
          {product.badge === "limited" && (
            <span className="rounded-full bg-purple-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              {t("common.limited").toUpperCase()}
            </span>
          )}
          {product.badge === "sale" && (
            <span className="rounded-full bg-red-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              {t("common.sale").toUpperCase()}
            </span>
          )}
          {!product.inStock && !product.isPreorder && (
            <span className="rounded-full bg-red-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              {t("common.outOfStock").toUpperCase()}
            </span>
          )}
        </div>

        {/* Out of stock overlay (if not preorder) */}
        {!product.inStock && !product.isPreorder && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        )}
      </a>

      {/* Quick Actions (Wishlist & QuickView) */}
      <div className="absolute right-5 top-5 z-20 flex flex-col gap-1.5 md:right-6 md:top-6">
        <button
          onClick={handleToggleWishlist}
          className={cn(
            "rounded-full bg-[var(--g1-surface)]/80 p-2 backdrop-blur-xl border border-[var(--g1-border)] transition-all duration-300",
            inWishlist
              ? "text-red-400 opacity-100"
              : "text-[var(--g1-icon)] opacity-0 hover:text-[var(--g1-text)] group-hover:opacity-100"
          )}
        >
          <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            useUIStore.getState().setQuickViewProduct(product.id);
          }}
          className="rounded-full bg-[var(--g1-surface)]/80 border border-[var(--g1-border)] p-2 text-[var(--g1-icon)] opacity-0 backdrop-blur-xl transition-all duration-300 hover:text-[var(--g1-text)] group-hover:opacity-100"
        >
          <Eye size={16} />
        </button>
      </div>

      {/* Info Section */}
      <div className="mt-3 space-y-1 relative z-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--g1-text-faint)]">
          {product.brand}
        </p>
        <a
          href={`/product/${product.id}`}
          className="block text-sm font-medium leading-snug text-[var(--g1-text-secondary)] transition-colors group-hover:text-[var(--g1-text)] line-clamp-2"
        >
          {product.title}
        </a>
        <div className="flex items-center gap-1">
          <Star size={11} className="fill-[#c8a97e] text-[#c8a97e]" />
          <span className="text-[11px] text-[var(--g1-text-subtle)]">{product.rating}</span>
          <span className="text-[10px] text-[var(--g1-text-faint)]">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>
        
        {/* Price & Cart Actions */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-semibold text-[var(--g1-text)]">
            {formatPrice(product.localPrice ?? 0, product.localCurrency)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
              isAvailable
                ? isPreorder
                  ? "bg-[#c8a97e]/10 text-[#c8a97e] opacity-100 border border-[#c8a97e]/30 hover:bg-[#c8a97e] hover:text-[#09090b]"
                  : "bg-[var(--g1-badge-bg)] text-[var(--g1-icon)] opacity-0 hover:bg-[var(--g1-text)] hover:text-[var(--g1-bg)] group-hover:opacity-100"
                : "cursor-not-allowed bg-[var(--g1-badge-bg)] text-[var(--g1-text-ghost)] opacity-50"
            )}
          >
            {isPreorder ? <Clock size={14} /> : <ShoppingBag size={14} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
