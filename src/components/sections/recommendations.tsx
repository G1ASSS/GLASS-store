"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Star,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Crown,
} from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { formatPrice, sampleProducts } from "@/lib/sample-data";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { ProductMedia } from "@/components/ui/product-media";
import { useCatalog } from "@/lib/hooks/use-catalog";

export function Recommendations() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data, isLoading, isError } = useCatalog({
    sortBy: "rating_desc",
    limit: 12,
  });

  const fallbackProducts = sampleProducts
    .slice()
    .sort((a, b) => {
      const aHasPhoto = a.images?.length ? 1 : 0;
      const bHasPhoto = b.images?.length ? 1 : 0;
      if (aHasPhoto !== bHasPhoto) return bHasPhoto - aHasPhoto;
      return b.rating - a.rating;
    })
    .slice(0, 8);
  const products =
    data && data.length > 0
      ? data
      : isLoading && !isError
        ? []
        : fallbackProducts;

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative bg-[var(--g1-bg)] py-5 sm:py-8">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex items-center justify-between gap-4"
        >
          <div>
            <div className="mb-0.5 flex items-center gap-1.5">
              <Crown size={13} className="text-[#c8a97e]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#a88a5e] dark:text-[#dfc5a4]">
                Bestseller Ranking
              </span>
            </div>
            <h2 className="text-base font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-xl">
              Most Wanted Right Now
            </h2>
          </div>

          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Scroll recommendations left"
              onClick={() => scroll("left")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-icon)] transition-all hover:border-[#c8a97e]/45 hover:text-[var(--g1-text)]"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              aria-label="Scroll recommendations right"
              onClick={() => scroll("right")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-icon)] transition-all hover:border-[#c8a97e]/45 hover:text-[var(--g1-text)]"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </motion.div>

        {/* Horizontal scroll */}
        {isLoading && !isError ? (
          <div className="no-scrollbar -mx-3 flex gap-3 overflow-x-auto px-3 pb-2 sm:mx-0 sm:gap-3.5 sm:px-0">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-[175px] shrink-0 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2.5 sm:w-[205px]"
              >
                <div className="mb-2.5 aspect-[3/4] animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="mb-1.5 h-2 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="no-scrollbar -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 sm:mx-0 sm:gap-3.5 sm:px-0"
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

  const matchPercent = Math.min(
    99,
    Math.max(85, Math.round(82 + product.rating * 3.3))
  );

  const rankColors =
    index === 0
      ? "bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] text-[#09090b]"
      : index === 1
        ? "bg-zinc-200 text-[#09090b]"
        : index === 2
          ? "bg-amber-700 text-white"
          : "bg-black/75 text-white";

  return (
    <div className="group flex w-[170px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8a97e]/45 hover:shadow-md sm:w-[205px] sm:p-2.5">
      <div>
        <Link
          href={`/product/${product.id}`}
          className={cn(
            "relative mb-2.5 block aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br",
            getCategoryGradient(product.category)
          )}
        >
          <div className="absolute inset-0">
            <ProductMedia product={product} />
          </div>

          {/* Rank Badge */}
          <span
            className={cn(
              "absolute left-2 top-2 z-10 inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[10px] font-black shadow",
              rankColors
            )}
          >
            TOP {index + 1}
          </span>

          {/* AI Match */}
          <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 backdrop-blur-md">
            <Sparkles size={9} className="text-[#dfc5a4]" />
            <span className="text-[9px] font-bold text-[#dfc5a4]">
              {matchPercent}%
            </span>
          </div>
        </Link>

        <div className="flex items-center justify-between gap-1">
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#a88a5e] dark:text-[#dfc5a4]">
            {product.brand}
          </p>
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            <span className="text-[10px] font-semibold text-[var(--g1-text-subtle)]">
              {product.rating}
            </span>
          </div>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mt-0.5 block text-xs font-medium leading-snug text-[var(--g1-text)] line-clamp-1 hover:underline"
        >
          {product.title}
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-sm font-black text-[var(--g1-text)]">
          {formatPrice(product.localPrice ?? 0, product.localCurrency)}
        </span>
        <button
          type="button"
          aria-label={`Add ${product.title} to cart`}
          onClick={handleAddToCart}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-badge-bg)] text-[var(--g1-text)] transition-all hover:border-[#c8a97e] hover:bg-[#c8a97e] hover:text-[#09090b]"
        >
          <ShoppingBag size={12} />
        </button>
      </div>
    </div>
  );
}
