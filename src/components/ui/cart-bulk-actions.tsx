"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckSquare, 
  Square, 
  Trash2, 
  Heart, 
  ShoppingBag,
  Clock
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
}

interface CartBulkActionsProps {
  items: CartItem[];
  onDelete: (ids: string[]) => void;
  onMoveToWishlist: (ids: string[]) => void;
  onSaveForLater: (ids: string[]) => void;
}

export function CartBulkActions({
  items,
  onDelete,
  onMoveToWishlist,
  onSaveForLater,
}: CartBulkActionsProps) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showActions, setShowActions] = useState(false);

  const toggleItem = (id: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
    setShowActions(newSelected.size > 0);
  };

  const toggleAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
      setShowActions(false);
    } else {
      setSelectedItems(new Set(items.map(item => item.id)));
      setShowActions(true);
    }
  };

  const handleAction = (action: (ids: string[]) => void) => {
    action(Array.from(selectedItems));
    setSelectedItems(new Set());
    setShowActions(false);
  };

  const allSelected = selectedItems.size === items.length && items.length > 0;

  return (
    <div className="space-y-4">
      {/* Select All */}
      <div className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
        <button
          onClick={toggleAll}
          className="flex items-center gap-2 text-sm font-medium text-[var(--g1-text)] transition-colors hover:text-[#c8a97e]"
        >
          {allSelected ? (
            <CheckSquare size={18} className="text-[#c8a97e]" />
          ) : (
            <Square size={18} />
          )}
          Select All ({items.length} items)
        </button>

        {selectedItems.size > 0 && (
          <span className="text-sm text-[var(--g1-text-subtle)]">
            {selectedItems.size} selected
          </span>
        )}
      </div>

      {/* Item List with Checkboxes */}
      <div className="space-y-2">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="shrink-0"
            >
              {selectedItems.has(item.id) ? (
                <CheckSquare size={20} className="text-[#c8a97e]" />
              ) : (
                <Square size={20} className="text-[var(--g1-text-subtle)]" />
              )}
            </button>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
              <ShoppingBag size={20} className="text-[var(--g1-text-ghost)]" />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-[var(--g1-text)] line-clamp-1">
                {item.name}
              </h4>
              <p className="text-sm text-[var(--g1-text-subtle)]">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bulk Actions Bar */}
      <AnimatePresence>
        {showActions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[var(--g1-text)]">
                {selectedItems.size} selected
              </span>
              <div className="h-6 w-px bg-[var(--g1-border)]" />
              
              <button
                onClick={() => handleAction(onMoveToWishlist)}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <Heart size={16} />
                Move to Wishlist
              </button>

              <button
                onClick={() => handleAction(onSaveForLater)}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <Clock size={16} />
                Save for Later
              </button>

              <button
                onClick={() => handleAction(onDelete)}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
