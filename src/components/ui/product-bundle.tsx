"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Package, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import type { Product } from "@/types/product";

interface ProductBundleProps {
  mainProduct: Product;
  bundleProducts: Product[];
  discount: number; // percentage
}

export function ProductBundle({ mainProduct, bundleProducts, discount }: ProductBundleProps) {
  const totalPrice = [mainProduct, ...bundleProducts].reduce(
    (sum, p) => sum + p.priceUSD,
    0
  );
  const bundlePrice = totalPrice * (1 - discount / 100);
  const savings = totalPrice - bundlePrice;

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br from-[#c8a97e]/5 to-transparent p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
          <Package size={20} className="text-[#c8a97e]" />
        </div>
        <div>
          <h3 className="font-semibold text-[var(--g1-text)]">Bundle & Save</h3>
          <p className="text-xs text-[var(--g1-text-subtle)]">
            Save {discount}% when you buy together
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="mb-4 space-y-3">
        {[mainProduct, ...bundleProducts].map((product, index) => (
          <div key={product.id}>
            <div className="flex items-center gap-3">
              <div className="relative flex h-16 w-16 shrink-0 overflow-hidden items-center justify-center rounded-lg bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
                {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                  <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                ) : product.images?.[0] ? (
                  <Image src={product.images[0]} alt={product.title} fill className="object-cover" />
                ) : (
                  <span className="text-xs font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-[var(--g1-text)] line-clamp-1">
                  {product.title}
                </h4>
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  {formatPrice(product.priceUSD)}
                </p>
              </div>
            </div>
            {index < bundleProducts.length && (
              <div className="my-2 flex justify-center">
                <Plus size={16} className="text-[var(--g1-text-faint)]" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="mb-4 space-y-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--g1-text-subtle)]">Regular Price</span>
          <span className="text-[var(--g1-text-subtle)] line-through">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-green-400">Bundle Discount ({discount}%)</span>
          <span className="text-green-400">-{formatPrice(savings)}</span>
        </div>
        <div className="border-t border-[var(--g1-border)] pt-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--g1-text)]">
              Bundle Price
            </span>
            <span className="text-xl font-bold text-[#c8a97e]">
              {formatPrice(bundlePrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8a97e] px-6 py-3 font-semibold text-white transition-all hover:bg-[#b8997e]">
        <ShoppingBag size={18} />
        Add Bundle to Cart
      </button>

      <p className="mt-3 text-center text-xs text-[var(--g1-text-faint)]">
        You save {formatPrice(savings)} with this bundle
      </p>
    </div>
  );
}
