"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Copy,
  Check,
  MessageCircle,
  Send,
  Link2,
} from "lucide-react";
import { useState } from "react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
}

export function ShareModal({ isOpen, onClose, title, url }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${url}` : url;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const input = document.createElement("input");
      input.value = fullUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareLinks = [
    {
      label: "WhatsApp",
      icon: MessageCircle,
      color: "text-green-400 bg-green-400/10",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} — ${fullUrl}`)}`,
    },
    {
      label: "Telegram",
      icon: Send,
      color: "text-blue-400 bg-blue-400/10",
      href: `https://t.me/share/url?url=${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(title)}`,
    },
    {
      label: "Facebook",
      icon: () => (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
      ),
      color: "text-blue-500 bg-blue-500/10",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`,
    },
  ];

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: fullUrl });
        onClose();
      } catch {
        // User cancelled
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--g1-overlay)] backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative z-10 w-full max-w-sm rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] p-6 backdrop-blur-3xl shadow-[var(--g1-shadow-card)]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
            >
              <X size={16} />
            </button>

            <h3 className="mb-1 text-sm font-bold text-[var(--g1-text)]">
              Share Product
            </h3>
            <p className="mb-5 text-[11px] text-[var(--g1-text-faint)] line-clamp-1">
              {title}
            </p>

            {/* Share buttons */}
            <div className="mb-5 flex gap-3">
              {shareLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex flex-1 flex-col items-center gap-1.5 rounded-xl py-3 transition-all hover:scale-105",
                      link.color
                    )}
                  >
                    <Icon />
                    <span className="text-[9px] font-medium">{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Copy link */}
            <div className="flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-2">
              <Link2 size={14} className="shrink-0 text-[var(--g1-text-faint)]" />
              <span className="flex-1 truncate text-[11px] text-[var(--g1-text-subtle)]">
                {fullUrl}
              </span>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-medium transition-all",
                  copied
                    ? "bg-green-500/10 text-green-400"
                    : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-secondary)] hover:bg-[var(--g1-glass-bg-hover)]"
                )}
              >
                {copied ? <Check size={10} /> : <Copy size={10} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            {/* Native share (mobile) */}
            {typeof navigator !== "undefined" && "share" in navigator && (
              <button
                onClick={handleNativeShare}
                className="mt-3 w-full rounded-xl bg-[#c8a97e]/10 py-2.5 text-xs font-medium text-[#c8a97e] transition-colors hover:bg-[#c8a97e]/20"
              >
                More sharing options...
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
