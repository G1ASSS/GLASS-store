"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, AlertTriangle, Info, ShoppingBag } from "lucide-react";
import { useToastStore, type Toast } from "@/stores/toast-store";

const icons = {
  success: Check,
  error: AlertTriangle,
  info: Info,
  cart: ShoppingBag,
};

const iconColors = {
  success: "text-green-400",
  error: "text-red-400",
  info: "text-blue-400",
  cart: "text-[#c8a97e]",
};

const pillAccent = {
  success: "bg-green-400",
  error: "bg-red-400",
  info: "bg-blue-400",
  cart: "bg-[#c8a97e]",
};

const desktopColors = {
  success: "border-green-500/20 bg-green-500/10 text-green-400",
  error: "border-red-500/20 bg-red-500/10 text-red-400",
  info: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  cart: "border-[#c8a97e]/20 bg-[#c8a97e]/10 text-[#c8a97e]",
};

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const removeToast = useToastStore((s) => s.removeToast);

  return (
    <>
      {/* ── MOBILE: iOS 28-style pill from top-center ── */}
      <div className="md:hidden fixed top-0 inset-x-0 z-[70] flex flex-col items-center gap-2 pt-3 px-4 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <MobilePillToast
              key={toast.id}
              toast={toast}
              onDismiss={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* ── DESKTOP: existing right-side card ── */}
      <div className="hidden md:flex fixed right-8 top-20 z-[70] flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <DesktopToastItem
              key={toast.id}
              toast={toast}
              onDismiss={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ─── Mobile: iOS 28 Dynamic-Island pill ─── */
function MobilePillToast({
  toast,
  onDismiss,
}: {
  toast: Toast;
  onDismiss: () => void;
}) {
  const Icon = icons[toast.type];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -60, scaleX: 0.4, scaleY: 0.6 }}
      animate={{ opacity: 1, y: 0, scaleX: 1, scaleY: 1 }}
      exit={{ opacity: 0, y: -60, scaleX: 0.4, scaleY: 0.6 }}
      transition={{ type: "spring", stiffness: 460, damping: 36 }}
      onClick={onDismiss}
      className={cn(
        "pointer-events-auto relative flex items-center gap-3",
        "rounded-full px-4 py-3 shadow-2xl cursor-pointer",
        "bg-[#111]/90 backdrop-blur-2xl border border-white/10",
        "max-w-[90vw] w-fit min-w-[220px]"
      )}
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      {/* Coloured dot */}
      <span
        className={cn(
          "h-2 w-2 shrink-0 rounded-full animate-pulse",
          pillAccent[toast.type]
        )}
      />

      {/* Icon */}
      <Icon
        size={14}
        className={cn("shrink-0", iconColors[toast.type])}
      />

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-semibold text-white leading-tight truncate">
          {toast.title}
        </p>
        {toast.description && (
          <p className="text-[11px] text-white/55 leading-tight truncate mt-0.5">
            {toast.description}
          </p>
        )}
      </div>

      {/* Progress bar at bottom of pill */}
      <motion.span
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{
          duration: (toast.duration ?? 3000) / 1000,
          ease: "linear",
        }}
        style={{ transformOrigin: "left", originX: 0 }}
        className={cn(
          "absolute bottom-0 left-4 right-4 h-[2px] rounded-full opacity-50",
          pillAccent[toast.type]
        )}
      />
    </motion.div>
  );
}

/* ─── Desktop: original card style (unchanged) ─── */
function DesktopToastItem({
  toast,
  onDismiss,
}: {
  toast: Toast;
  onDismiss: () => void;
}) {
  const Icon = icons[toast.type];
  const colorClass = desktopColors[toast.type];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "relative w-80 overflow-hidden rounded-2xl border bg-[var(--g1-modal-bg)] backdrop-blur-3xl",
        "border-[var(--g1-border)] shadow-[var(--g1-shadow-card)]"
      )}
    >
      <div className="flex items-start gap-3 p-4">
        <div
          className={cn(
            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border",
            colorClass
          )}
        >
          <Icon size={14} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[var(--g1-text)]">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 text-xs text-[var(--g1-text-subtle)] line-clamp-2">
              {toast.description}
            </p>
          )}
        </div>
        <button
          onClick={onDismiss}
          className="shrink-0 rounded-lg p-1 text-[var(--g1-text-ghost)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text-muted)]"
        >
          <X size={14} />
        </button>
      </div>

      {/* Progress bar */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: (toast.duration ?? 3000) / 1000, ease: "linear" }}
        style={{ transformOrigin: "left" }}
        className={cn(
          "h-0.5",
          toast.type === "cart"
            ? "bg-[#c8a97e]/40"
            : toast.type === "success"
            ? "bg-green-500/40"
            : toast.type === "error"
            ? "bg-red-500/40"
            : "bg-blue-500/40"
        )}
      />
    </motion.div>
  );
}
