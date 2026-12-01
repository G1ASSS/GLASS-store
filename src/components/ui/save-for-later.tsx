"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, ShoppingCart, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import type { Product } from "@/types/product";

interface SavedItem {
  id: string;
  product: Product;
  savedAt: Date;
}

export function SaveForLater() {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [nowMs] = useState(() => Date.now());

  const handleMoveToCart = (id: string) => {
    console.log("Moving to cart:", id);
    setSavedItems(savedItems.filter(item => item.id !== id));
  };

  const handleRemove = (id: string) => {
    setSavedItems(savedItems.filter(item => item.id !== id));
  };

  if (savedItems.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--g1-badge-bg)]">
            <Clock size={32} className="text-[var(--g1-text-faint)]" />
          </div>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-[var(--g1-text)]">
          No Saved Items
        </h3>
        <p className="text-sm text-[var(--g1-text-subtle)]">
          Items you save for later will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
          <Clock size={20} className="text-orange-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[var(--g1-text)]">
            Saved for Later
          </h3>
          <p className="text-xs text-[var(--g1-text-subtle)]">
            {savedItems.length} {savedItems.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {savedItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex gap-4 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
          >
            <div className="relative flex h-20 w-20 shrink-0 overflow-hidden items-center justify-center rounded-lg bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
              {item.product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                <video src={item.product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
              ) : item.product.images?.[0] ? (
                <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" />
              ) : (
                <span className="text-xs font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="mb-1 font-semibold text-[var(--g1-text)] line-clamp-1">
                {item.product.title}
              </h4>
              <p className="mb-2 text-sm text-[var(--g1-text-subtle)]">
                {formatPrice(item.product.priceUSD)}
              </p>
              <p className="text-xs text-[var(--g1-text-faint)]">
                Saved {Math.max(0, Math.floor((nowMs - item.savedAt.getTime()) / 86400000))} days ago
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2">
              <button
                onClick={() => handleMoveToCart(item.id)}
                className="flex items-center gap-2 rounded-lg bg-[#c8a97e] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#b8997e]"
              >
                <ShoppingCart size={14} />
                Move to Cart
              </button>
              <button
                onClick={() => handleRemove(item.id)}
                className="flex items-center gap-2 rounded-lg border border-[var(--g1-border)] px-3 py-2 text-xs font-medium text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
