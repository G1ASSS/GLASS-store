"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import Image from "next/image";
import { formatPrice } from "@/lib/sample-data";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { motion } from "framer-motion";
import { Sparkles, Star, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useUIStore } from "@/stores/ui-store";
import type { Product } from "@/types/product";

const collections: Array<{
  id: string;
  name: string;
  badge?: "new" | "bestseller" | "limited" | "sale";
}> = [
  { id: "all", name: "All Products", badge: undefined },
  { id: "bestsellers", name: "Best Sellers", badge: "bestseller" },
  { id: "new", name: "New Arrivals", badge: "new" },
  { id: "limited", name: "Limited Edition", badge: "limited" },
  { id: "sale", name: "On Sale", badge: "sale" },
];

function CollectionProductCard({ product, index }: { product: Product; index: number }) {
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <a
        href={`/product/${product.id}`}
        className={cn(
          "group relative block rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-300 md:p-4",
          "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
        )}
      >
        <div className={cn("relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}>
          <div className="absolute inset-0 flex items-center justify-center">
            {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
              <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
            ) : product.images?.[0] ? (
              <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            ) : (
              <span className="text-lg font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
            )}
          </div>
          <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
            {product.badge === "new" && <span className="rounded-full bg-blue-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">NEW</span>}
            {product.badge === "bestseller" && <span className="rounded-full bg-[#c8a97e]/90 px-2 py-0.5 text-[9px] font-semibold text-[#09090b]">BESTSELLER</span>}
            {product.badge === "limited" && <span className="rounded-full bg-purple-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">LIMITED</span>}
            {product.badge === "sale" && <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">SALE</span>}
            {!product.inStock && <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">OUT OF STOCK</span>}
          </div>
          {!product.inStock && <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />}
          <div className="absolute right-2 top-2 flex flex-col gap-1">
            <button
              onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
              className={cn(
                "rounded-full bg-black/40 p-2 backdrop-blur-xl transition-all",
                "opacity-0 group-hover:opacity-100",
                isInWishlist ? "text-red-400 opacity-100" : "text-[var(--g1-icon)] hover:text-[var(--g1-text)]"
              )}
            >
              <Heart size={14} fill={isInWishlist ? "currentColor" : "none"} />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); useUIStore.getState().setQuickViewProduct(product.id); }}
              className="rounded-full bg-black/40 p-2 text-[var(--g1-icon)] opacity-0 backdrop-blur-xl transition-all hover:text-[var(--g1-text)] group-hover:opacity-100"
            >
              <Eye size={14} />
            </button>
          </div>
        </div>
        <p className="text-[10px] uppercase tracking-wider text-[var(--g1-text-faint)]">{product.brand}</p>
        <h3 className="mt-1 text-xs font-medium text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)] md:text-sm">
          {product.title}
        </h3>
        <div className="mt-1 flex items-center gap-1">
          <Star size={10} className="fill-[#c8a97e] text-[#c8a97e]" />
          <span className="text-[10px] text-[var(--g1-text-subtle)]">{product.rating}</span>
          <span className="text-[10px] text-[var(--g1-text-faint)]">({product.reviewCount.toLocaleString()})</span>
        </div>
        <p className="mt-2 text-sm font-bold text-[var(--g1-text)]">
          {formatPrice(product.localPrice ?? product.priceUSD, product.localCurrency)}
        </p>
      </a>
    </motion.div>
  );
}

export default function CollectionsPage() {
  const [activeCollection, setActiveCollection] = useState(collections[0]);
  
  const { data: products = [], isLoading } = useCatalog({
    badge: activeCollection.badge,
    limit: 20,
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16 pb-24 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="mb-6">
              <h1 className="mb-2 text-3xl font-bold text-[var(--g1-text)] md:text-4xl">
                Collections
              </h1>
              <p className="text-sm text-[var(--g1-text-subtle)]">
                Curated selections of our finest products
              </p>
            </div>

            {/* Collection Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {collections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setActiveCollection(collection)}
                  className={`whitespace-nowrap rounded-xl px-6 py-3 text-sm font-medium transition-all ${
                    activeCollection.id === collection.id
                      ? "bg-[#c8a97e] text-white shadow-lg"
                      : "border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
                  }`}
                >
                  {collection.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]"
                />
              ))}
            </div>
          ) : products.length > 0 ? (
            <motion.div
              key={activeCollection.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {products.map((product, i) => (
                <CollectionProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8">
              <Sparkles size={48} className="mb-4 text-[var(--g1-text-faint)]" />
              <h3 className="mb-2 text-lg font-semibold text-[var(--g1-text)]">
                No products in this collection yet
              </h3>
              <p className="text-sm text-[var(--g1-text-subtle)]">
                Check back soon for new additions
              </p>
            </div>
          )}
        </div>
      </main>
      <MobileBottomNav />
    </>
  );
}
