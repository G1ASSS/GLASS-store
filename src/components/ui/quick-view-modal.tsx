"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  Shield,
  ExternalLink,
  Check,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useUIStore } from "@/stores/ui-store";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useToastStore } from "@/stores/toast-store";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { getProductById, formatPrice } from "@/lib/sample-data";
import { useProduct } from "@/lib/hooks/use-catalog";
import { Button } from "@/components/ui/button";
import { getCategoryGradient } from "@/lib/category-gradients";
import type { Product } from "@/types/product";

export function QuickViewModal() {
  const productId = useUIStore((s) => s.quickViewProductId);
  const setQuickView = useUIStore((s) => s.setQuickViewProduct);

  const { data: fetchedProduct } = useProduct(productId ?? "");
  const product = productId
    ? fetchedProduct ?? getProductById(productId) ?? null
    : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickView(null);
    };
    if (productId) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [productId, setQuickView]);

  return (
    <AnimatePresence>
      {productId && product && (
        <QuickViewContent
          key={product.id}
          product={product}
          onClose={() => setQuickView(null)}
        />
      )}
    </AnimatePresence>
  );
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);
  const addToast = useToastStore((s) => s.addToast);
  const addRecentlyViewed = useRecentlyViewedStore((s) => s.addItem);

  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const inWishlist = isInWishlist(product.id);

  useEffect(() => {
    addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    addToast({
      type: "cart",
      title: `Added ${quantity} to cart`,
      description: product.title,
    });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    addToast({
      type: inWishlist ? "info" : "success",
      title: inWishlist ? "Removed from wishlist" : "Added to wishlist",
      description: product.title,
    });
  };

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[var(--g1-overlay)] backdrop-blur-md"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl",
          "border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl",
          "shadow-[var(--g1-shadow-card)]",
          "max-h-[90vh] overflow-y-auto"
        )}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full p-2 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Left: Image gallery */}
          <div className="relative p-6 pb-2 md:pb-6">
            <div className={cn("relative aspect-square overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br", getCategoryGradient(product.category))}>
              <div className="absolute inset-0 flex items-center justify-center">
                {product.images?.[activeImage]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                  <video src={product.images[activeImage]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                ) : product.images?.[activeImage] ? (
                  <Image src={product.images[activeImage]} alt={product.title} fill className="object-cover" />
                ) : (
                  <span className="text-4xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                )}
              </div>

              <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                {product.badge === "new" && (
                  <span className="rounded-full bg-blue-500/90 px-2.5 py-0.5 text-[9px] font-bold text-white">NEW</span>
                )}
                {product.badge === "bestseller" && (
                  <span className="rounded-full bg-[#c8a97e]/90 px-2.5 py-0.5 text-[9px] font-bold text-[#09090b]">BESTSELLER</span>
                )}
                {product.badge === "limited" && (
                  <span className="rounded-full bg-purple-500/90 px-2.5 py-0.5 text-[9px] font-bold text-white">LIMITED</span>
                )}
                {product.badge === "sale" && (
                  <span className="rounded-full bg-red-500/90 px-2.5 py-0.5 text-[9px] font-bold text-white">SALE</span>
                )}
                {!product.inStock && (
                  <span className="rounded-full bg-red-500/90 px-2.5 py-0.5 text-[9px] font-bold text-white">OUT OF STOCK</span>
                )}
              </div>

              <button
                onClick={handleToggleWishlist}
                className={cn(
                  "absolute right-3 top-3 rounded-full border border-[var(--g1-border)] bg-black/40 p-2 backdrop-blur-xl transition-all hover:bg-[var(--g1-glass-bg-hover)]",
                  inWishlist
                    ? "text-red-400"
                    : "text-[var(--g1-icon)] hover:text-[var(--g1-text)]"
                )}
              >
                <Heart
                  size={16}
                  fill={inWishlist ? "currentColor" : "none"}
                />
              </button>
            </div>

            {product.images && product.images.length > 1 && (
              <div className="mt-3 flex justify-center gap-1.5">
                {product.images.slice(0, 5).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === activeImage
                        ? "w-6 bg-[#c8a97e]"
                        : "w-1.5 bg-[var(--g1-border-hover)]"
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col p-6 pt-2 md:pt-6">
            <span className="mb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#c8a97e]">
              {product.brand}
            </span>

            <h2 className="mb-3 text-lg font-bold tracking-tight text-[var(--g1-text)] md:text-xl">
              {product.title}
            </h2>

            <div className="mb-4 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-[#c8a97e] text-[#c8a97e]"
                        : "text-[var(--g1-text-ghost)]"
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-[var(--g1-text-muted)]">
                {product.rating}
              </span>
              <span className="text-[10px] text-[var(--g1-text-faint)]">
                ({product.reviewCount.toLocaleString()})
              </span>
            </div>

            <div className="mb-4 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[var(--g1-text)]">
                {formatPrice(
                  product.localPrice ?? product.priceUSD,
                  product.localPrice ? product.localCurrency : "USD"
                )}
              </span>
              {product.localPrice && (
                <span className="text-xs text-[var(--g1-text-faint)]">
                  ~{formatPrice(product.priceUSD, "USD")}
                </span>
              )}
            </div>

            <p className="mb-5 text-xs leading-relaxed text-[var(--g1-text-subtle)] line-clamp-3">
              {product.description}
            </p>

            <div className="mb-5 flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Truck size={12} className="text-[#c8a97e]" />
                <span className="text-[10px] text-[var(--g1-text-faint)]">
                  Free Shipping
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={12} className="text-[#c8a97e]" />
                <span className="text-[10px] text-[var(--g1-text-faint)]">
                  Buyer Protection
                </span>
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                Quantity
              </label>
              <div className="inline-flex items-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-9 w-9 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                >
                  <Minus size={14} />
                </button>
                <span className="flex h-9 w-10 items-center justify-center border-x border-[var(--g1-border)] text-xs font-medium text-[var(--g1-text)]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={handleAddToCart}
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    Add to Cart
                  </>
                )}
              </Button>
              <a
                href={`/product/${product.id}`}
                onClick={onClose}
                className="flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium text-[var(--g1-text-subtle)] transition-colors hover:text-[var(--g1-text)]"
              >
                <ExternalLink size={12} />
                View Full Details
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
