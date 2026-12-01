"use client";

import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

interface StockIndicatorProps {
  inStock: boolean;
  quantity?: number;
  lowStockThreshold?: number;
  showQuantity?: boolean;
}

export function StockIndicator({
  inStock,
  quantity = 0,
  lowStockThreshold = 5,
  showQuantity = false,
}: StockIndicatorProps) {
  if (!inStock) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400"
      >
        <AlertCircle size={12} />
        Out of Stock
      </motion.div>
    );
  }

  const isLowStock = quantity > 0 && quantity <= lowStockThreshold;

  if (isLowStock) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-400"
      >
        <Clock size={12} />
        {showQuantity ? `Only ${quantity} left` : "Low Stock"}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400"
    >
      <CheckCircle size={12} />
      In Stock
      {showQuantity && quantity > 0 && ` (${quantity})`}
    </motion.div>
  );
}
