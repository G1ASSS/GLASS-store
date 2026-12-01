"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, Plus, Minus } from "lucide-react";
import type { Product } from "@/types/product";

interface QuickAddToCartProps {
  product: Product;
  onAdd: (product: Product, quantity: number) => void;
}

export function QuickAddToCart({ product, onAdd }: QuickAddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    onAdd(product, quantity);
    
    setTimeout(() => {
      setIsAdding(false);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }, 500);
  };

  return (
    <div className="flex items-center gap-2">
      {/* Quantity Selector */}
      <div className="flex items-center gap-1 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)]">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="p-2 transition-colors hover:bg-[var(--g1-badge-bg)]"
          disabled={quantity <= 1}
        >
          <Minus size={14} className="text-[var(--g1-text-subtle)]" />
        </button>
        <span className="min-w-[2rem] text-center text-sm font-medium text-[var(--g1-text)]">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="p-2 transition-colors hover:bg-[var(--g1-badge-bg)]"
        >
          <Plus size={14} className="text-[var(--g1-text-subtle)]" />
        </button>
      </div>

      {/* Add Button */}
      <motion.button
        onClick={handleAdd}
        disabled={isAdding || isAdded || !product.inStock}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 rounded-lg bg-[#c8a97e] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#b8997e] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <AnimatePresence mode="wait">
          {isAdded ? (
            <motion.div
              key="check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Check size={16} />
            </motion.div>
          ) : (
            <motion.div
              key="bag"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <ShoppingBag size={16} />
            </motion.div>
          )}
        </AnimatePresence>
        {isAdded ? "Added!" : "Add"}
      </motion.button>
    </div>
  );
}
