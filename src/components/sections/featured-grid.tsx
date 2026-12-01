"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Heart, Star, ShoppingBag, Eye } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { useUIStore } from "@/stores/ui-store";
import type { Product } from "@/types/product";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { ProductCard } from "@/components/ui/product-card";

export function FeaturedGrid() {
  const { data: products = [], isLoading } = useCatalog({ featuredOnly: true, limit: 6 });

  return (
    <section className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mb-12 text-center"
        >
          <span className="mb-3 block text-xs font-medium uppercase tracking-[0.16em] text-[#c8a97e]">
            Curated for You
          </span>
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[var(--g1-text)] md:text-4xl">
            Featured Collection
          </h2>
        </motion.div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
                <div className="mb-4 aspect-square animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="mb-2 h-2 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="mb-2 h-4 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-4 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


