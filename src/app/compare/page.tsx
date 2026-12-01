"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowLeft,
  Scale,
  Star,
  Trash2,
  ShoppingBag,
  Plus,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useCompareStore } from "@/stores/compare-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { formatPrice } from "@/lib/sample-data";

const comparisonRows = [
  { key: "brand", label: "Brand" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price" },
  { key: "rating", label: "Rating" },
  { key: "reviews", label: "Reviews" },
  { key: "shipping", label: "Shipping" },
  { key: "source", label: "Source" },
] as const;

export default function ComparePage() {
  const items = useCompareStore((s) => s.items);
  const removeItem = useCompareStore((s) => s.removeItem);
  const clearAll = useCompareStore((s) => s.clearAll);
  const addToCart = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const handleAddToCart = (product: (typeof items)[0]) => {
    addToCart(product);
    addToast({ type: "cart", title: "Added to cart", description: product.title });
  };

  const getCellValue = (product: (typeof items)[0], key: string) => {
    switch (key) {
      case "brand":
        return product.brand;
      case "category":
        return product.category.charAt(0).toUpperCase() + product.category.slice(1);
      case "price":
        return formatPrice(product.localPrice ?? 0, product.localCurrency);
      case "rating":
        return `${product.rating} / 5`;
      case "reviews":
        return product.reviewCount.toLocaleString();
      case "shipping":
        return product.tags.includes("free-shipping") ? "Free" : "Standard";
      case "source":
        return product.source ?? "International";
      default:
        return "—";
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => history.back()}
              className="mb-4 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale size={18} className="text-[#c8a97e]" />
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Compare Products
                </h1>
              </div>
              {items.length > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
                >
                  Clear All
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
              {items.length} of 3 products selected
            </p>
          </motion.div>

          {items.length < 2 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center py-20"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <Scale size={32} className="text-[var(--g1-text-ghost)]" />
              </div>
              <h2 className="mb-2 text-lg font-bold text-[var(--g1-text-secondary)]">
                Add more products
              </h2>
              <p className="mb-6 text-xs text-[var(--g1-text-faint)]">
                Select at least 2 products to compare
              </p>
              <Button
                variant="primary"
                onClick={() => (window.location.href = "/search")}
              >
                <Plus size={16} />
                Browse Products
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-x-auto"
            >
              <table className="w-full min-w-[500px] border-collapse">
                {/* Product header row */}
                <thead>
                  <tr>
                    <th className="w-32 p-3" />
                    {items.map((product, i) => (
                      <th key={product.id} className="p-3 text-center">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4"
                        >
                          <div className="relative mx-auto mb-3 aspect-square w-24 rounded-xl bg-gradient-to-br from-white/[0.04] to-transparent">
                            <div className="flex h-full items-center justify-center">
                              {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                                <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                              ) : product.images?.[0] ? (
                                <Image src={product.images[0]} alt={product.title} fill className="object-cover" />
                              ) : (
                                <span className="text-sm font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                              )}
                            </div>
                            <button
                              onClick={() => removeItem(product.id)}
                              className="absolute -right-1 -top-1 rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-1 text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
                            >
                              <Trash2 size={10} />
                            </button>
                          </div>
                          <p className="text-[9px] uppercase tracking-wider text-[#c8a97e]">
                            {product.brand}
                          </p>
                          <a
                            href={`/product/${product.id}`}
                            className="mt-1 block text-xs font-medium text-[var(--g1-text)] line-clamp-2 hover:text-[#c8a97e] transition-colors"
                          >
                            {product.title}
                          </a>
                          <p className="mt-2 text-sm font-bold text-[var(--g1-text)]">
                            {formatPrice(product.localPrice ?? 0, product.localCurrency)}
                          </p>
                          <Button
                            variant="primary"
                            size="sm"
                            className="mt-3 w-full text-[10px]"
                            onClick={() => handleAddToCart(product)}
                          >
                            <ShoppingBag size={12} />
                            Add to Cart
                          </Button>
                        </motion.div>
                      </th>
                    ))}
                    {/* Empty slot(s) */}
                    {Array.from({ length: 3 - items.length }).map((_, i) => (
                      <th key={`empty-${i}`} className="p-3 text-center">
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--g1-border)] py-16">
                          <Plus size={20} className="mb-2 text-[var(--g1-text-ghost)]" />
                          <a
                            href="/search"
                            className="text-[10px] text-[var(--g1-text-faint)] hover:text-[#c8a97e] transition-colors"
                          >
                            Add product
                          </a>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Comparison rows */}
                <tbody>
                  {comparisonRows.map((row, ri) => (
                    <tr
                      key={row.key}
                      className={cn(
                        ri % 2 === 0 ? "bg-[var(--g1-card-bg)]" : "bg-transparent"
                      )}
                    >
                      <td className="rounded-l-xl p-3 text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                        {row.label}
                      </td>
                      {items.map((product) => {
                        const val = getCellValue(product, row.key);
                        return (
                          <td
                            key={product.id}
                            className="p-3 text-center text-xs text-[var(--g1-text-secondary)]"
                          >
                            {row.key === "rating" ? (
                              <span className="inline-flex items-center gap-1">
                                <Star size={10} className="fill-[#c8a97e] text-[#c8a97e]" />
                                {val}
                              </span>
                            ) : row.key === "shipping" && val === "Free" ? (
                              <span className="text-green-400">{val}</span>
                            ) : row.key === "price" ? (
                              <span className="font-semibold text-[var(--g1-text)]">{val}</span>
                            ) : (
                              val
                            )}
                          </td>
                        );
                      })}
                      {Array.from({ length: 3 - items.length }).map((_, i) => (
                        <td key={`empty-${i}`} className="rounded-r-xl p-3 text-center text-xs text-[var(--g1-text-ghost)]">
                          —
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
