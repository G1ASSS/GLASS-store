"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, Star, ShoppingBag, Eye, X } from "lucide-react";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { useUIStore } from "@/stores/ui-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { formatPrice } from "@/lib/sample-data";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function RecentlyViewed() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const rawItems = useRecentlyViewedStore((s) => s.items);
  const items = mounted ? rawItems : [];
  const clearAll = useRecentlyViewedStore((s) => s.clearAll);

  if (items.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Clock size={14} className="text-[#c8a97e]" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#c8a97e]">
                Recently Viewed
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
              Pick Up Where You Left Off
            </h2>
          </div>
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-medium text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text-subtle)]"
          >
            <X size={10} />
            Clear
          </button>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {items.slice(0, 6).map((product, i) => (
            <RecentCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const setQuickView = useUIStore((s) => s.setQuickViewProduct);
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuickView(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    addToast({
      type: "cart",
      title: "Added to cart",
      description: product.title,
    });
  };

  return (
    <motion.a
      href={`/product/${product.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.05,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className={cn(
        "group relative rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-300",
        "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)] hover:shadow-[var(--g1-shadow-card)]"
      )}
    >
      {/* Image */}
      <div className={cn("relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}>
        <div className="absolute inset-0 flex items-center justify-center">
          {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
            <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
          ) : product.images?.[0] ? (
            <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <span className="text-sm font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
          )}
        </div>

        {/* Badges */}
        {product.badge && (
          <div className="absolute left-1.5 top-1.5 z-10">
            {product.badge === "new" && (
              <span className="rounded-full bg-blue-500/90 px-1.5 py-0.5 text-[8px] font-semibold text-white">NEW</span>
            )}
            {product.badge === "bestseller" && (
              <span className="rounded-full bg-[#c8a97e]/90 px-1.5 py-0.5 text-[8px] font-semibold text-[#09090b]">BEST</span>
            )}
            {product.badge === "limited" && (
              <span className="rounded-full bg-purple-500/90 px-1.5 py-0.5 text-[8px] font-semibold text-white">LTD</span>
            )}
            {product.badge === "sale" && (
              <span className="rounded-full bg-red-500/90 px-1.5 py-0.5 text-[8px] font-semibold text-white">SALE</span>
            )}
          </div>
        )}

        {/* Quick actions overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
          <button
            onClick={handleQuickView}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur-xl transition-all hover:bg-[#c8a97e] hover:text-[#09090b]"
          >
            <Eye size={14} />
          </button>
          <button
            onClick={handleAddToCart}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur-xl transition-all hover:bg-[#c8a97e] hover:text-[#09090b]"
          >
            <ShoppingBag size={12} />
          </button>
        </div>
      </div>

      {/* Info */}
      <p className="text-[9px] uppercase tracking-wider text-[var(--g1-text-faint)]">
        {product.brand}
      </p>
      <p className="mt-0.5 text-[11px] font-medium leading-snug text-[var(--g1-text-secondary)] line-clamp-1 group-hover:text-[var(--g1-text)]">
        {product.title}
      </p>
      <div className="mt-1 flex items-center gap-1">
        <Star size={9} className="fill-[#c8a97e] text-[#c8a97e]" />
        <span className="text-[9px] text-[var(--g1-text-subtle)]">
          {product.rating}
        </span>
      </div>
      <p className="mt-1.5 text-xs font-bold text-[var(--g1-text)]">
        {formatPrice(product.localPrice ?? 0, product.localCurrency)}
      </p>
    </motion.a>
  );
}
