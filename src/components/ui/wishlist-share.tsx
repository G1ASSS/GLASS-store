"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Copy, Check, Mail, MessageCircle, Facebook } from "lucide-react";
import { cn } from "@/lib/utils";

interface WishlistShareProps {
  wishlistId: string;
  itemCount: number;
}

export function WishlistShare({ wishlistId, itemCount }: WishlistShareProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/wishlist/shared/${wishlistId}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      name: "Copy Link",
      icon: copied ? Check : Copy,
      color: "text-[#c8a97e]",
      action: handleCopy,
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      color: "text-green-400",
      action: () => window.open(`https://wa.me/?text=Check out my wishlist: ${shareUrl}`, '_blank'),
    },
    {
      name: "Email",
      icon: Mail,
      color: "text-blue-400",
      action: () => window.location.href = `mailto:?subject=My Wishlist&body=Check out my wishlist: ${shareUrl}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "text-blue-500",
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank'),
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
      >
        <Share2 size={16} />
        Share Wishlist
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 shadow-xl backdrop-blur-xl"
            >
              <div className="mb-3">
                <h3 className="mb-1 text-sm font-semibold text-[var(--g1-text)]">
                  Share Your Wishlist
                </h3>
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} in your wishlist
                </p>
              </div>

              <div className="space-y-2">
                {shareOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.name}
                      onClick={option.action}
                      className="flex w-full items-center gap-3 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3 text-left transition-all hover:bg-[var(--g1-badge-bg)]"
                    >
                      <Icon size={18} className={option.color} />
                      <span className="text-sm font-medium text-[var(--g1-text)]">
                        {option.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
