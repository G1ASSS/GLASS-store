"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Sparkles, Star, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { useRef } from "react";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useCatalog } from "@/lib/hooks/use-catalog";

export function Recommendations() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: products = [], isLoading } = useCatalog({ sortBy: "rating_desc", limit: 12 });

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={14} className="text-[#c8a97e]" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#c8a97e]">
                AI-Powered
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
              Recommended for You
            </h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              onClick={() => scroll("left")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-icon)] transition-all hover:border-[var(--g1-border-hover)] hover:text-[var(--g1-text)]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-icon)] transition-all hover:border-[var(--g1-border-hover)] hover:text-[var(--g1-text)]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Horizontal scroll */}
        {isLoading ? (
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="w-[200px] shrink-0 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 md:w-[220px]">
                <div className="mb-3 aspect-[4/5] animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="mb-1.5 h-2 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="mb-2 h-3 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0"
          >
            {products.map((product, i) => (
              <RecommendedCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RecommendedCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const handleAddToCart = () => {
    addToCart(product);
    addToast({
      type: "cart",
      title: "Added to cart",
      description: product.title,
    });
  };

  const matchPercent = Math.min(99, Math.max(85, Math.round(82 + product.rating * 3.3)));

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.06,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className={cn(
        "group w-[200px] shrink-0 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-400 md:w-[220px]",
        "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)] hover:shadow-[var(--g1-shadow-card)]"
      )}
    >
      <a
        href={`/product/${product.id}`}
        className={cn("relative mb-3 block aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
            <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
          ) : product.images?.[0] ? (
            <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <span className="text-lg font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
          )}
        </div>
        {/* AI match badge */}
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 backdrop-blur-xl">
          <Sparkles size={9} className="text-[#c8a97e]" />
          <span className="text-[9px] font-medium text-[#c8a97e]">
            {matchPercent}% match
          </span>
        </div>
      </a>

      <p className="text-[10px] uppercase tracking-wider text-[var(--g1-text-faint)]">
        {product.brand}
      </p>
      <a
        href={`/product/${product.id}`}
        className="mt-0.5 block text-xs font-medium leading-snug text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)]"
      >
        {product.title}
      </a>
      <div className="mt-1 flex items-center gap-1">
        <Star size={10} className="fill-[#c8a97e] text-[#c8a97e]" />
        <span className="text-[10px] text-[var(--g1-text-subtle)]">{product.rating}</span>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="text-sm font-bold text-[var(--g1-text)]">
          {formatPrice(product.localPrice ?? 0, product.localCurrency)}
        </span>
        <button
          onClick={handleAddToCart}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--g1-badge-bg)] text-[var(--g1-text-faint)] opacity-0 transition-all hover:bg-[#c8a97e] hover:text-[#09090b] group-hover:opacity-100"
        >
          <ShoppingBag size={12} />
        </button>
      </div>
    </motion.div>
  );
}
