"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Package,
  Info,
  Truck,
  Check,
  Trash2,
  Sparkles,
  ChevronRight,
  BellOff,
  ArrowLeft,
  CheckCheck,
} from "lucide-react";
import { useNotificationStore } from "@/stores/notification-store";
import type { Notification } from "@/stores/notification-store";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { cn } from "@/lib/utils";
import { useState } from "react";

const typeConfig: Record<Notification["type"], { icon: typeof Package; accent: string; dot: string; iconBg: string; glowBg: string }> = {
  order: {
    icon: Package,
    accent: "text-[#c8a97e]",
    dot: "bg-[#c8a97e]",
    iconBg: "bg-[#c8a97e]/10 border-[#c8a97e]/15",
    glowBg: "shadow-[0_0_20px_rgba(200,169,126,0.15)]",
  },
  promo: {
    icon: Sparkles,
    accent: "text-violet-400",
    dot: "bg-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/15",
    glowBg: "shadow-[0_0_20px_rgba(139,92,246,0.15)]",
  },
  system: {
    icon: Info,
    accent: "text-sky-400",
    dot: "bg-sky-400",
    iconBg: "bg-sky-500/10 border-sky-500/15",
    glowBg: "shadow-[0_0_20px_rgba(56,189,248,0.15)]",
  },
  delivery: {
    icon: Truck,
    accent: "text-emerald-400",
    dot: "bg-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/15",
    glowBg: "shadow-[0_0_20px_rgba(52,211,153,0.15)]",
  },
};

type FilterType = "all" | Notification["type"];

export default function NotificationsPage() {
  const notifications = useNotificationStore((s) => s.notifications);
  const markAsRead = useNotificationStore((s) => s.markAsRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const clearAll = useNotificationStore((s) => s.clearAll);
  const [filter, setFilter] = useState<FilterType>("all");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered = filter === "all" ? notifications : notifications.filter((n) => n.type === filter);

  const filters: { key: FilterType; label: string; icon: typeof Package }[] = [
    { key: "all", label: "All", icon: Bell },
    { key: "order", label: "Orders", icon: Package },
    { key: "delivery", label: "Shipping", icon: Truck },
    { key: "promo", label: "Offers", icon: Sparkles },
    { key: "system", label: "System", icon: Info },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="mx-auto max-w-2xl px-4 md:px-8">

          {/* Back + Title */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => history.back()}
              className="mb-4 hidden items-center gap-2 text-sm text-[var(--g1-text-faint)] transition-colors hover:text-[var(--g1-text)] md:flex"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                    Notifications
                  </h1>
                  {unreadCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#c8a97e] px-2 text-[10px] font-bold text-[#09090b]"
                    >
                      {unreadCount}
                    </motion.span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
                  {unreadCount > 0
                    ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
                    : "You're all caught up"}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1.5">
                {unreadCount > 0 && (
                  <motion.button
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={markAllRead}
                    className="flex items-center gap-1.5 rounded-xl border border-[#c8a97e]/20 bg-[#c8a97e]/5 px-3 py-2 text-[11px] font-semibold text-[#c8a97e] transition-all hover:bg-[#c8a97e]/10"
                  >
                    <CheckCheck size={13} />
                    Read all
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {filters.map((f) => {
              const count = f.key === "all"
                ? notifications.length
                : notifications.filter((n) => n.type === f.key).length;
              const FilterIcon = f.icon;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "relative flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2.5 text-[11px] font-semibold transition-all duration-200 cursor-pointer",
                    filter === f.key
                      ? "border-[#c8a97e]/30 bg-[#c8a97e]/10 text-[#c8a97e] shadow-sm"
                      : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-faint)] hover:border-[var(--g1-border-hover)] hover:text-[var(--g1-text-muted)] hover:shadow-sm"
                  )}
                >
                  <FilterIcon size={13} className={filter === f.key ? "text-[#c8a97e]" : "text-[var(--g1-text-ghost)]"} />
                  {f.label}
                  {count > 0 && (
                    <span className={cn(
                      "flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold",
                      filter === f.key
                        ? "bg-[#c8a97e]/20 text-[#c8a97e]"
                        : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-ghost)]"
                    )}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Empty state */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--g1-border)] px-8 py-20 text-center"
            >
              <div className="relative mb-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--g1-card-bg)] border border-[var(--g1-border)] shadow-sm">
                  <BellOff size={28} className="text-[var(--g1-text-faint)]" />
                </div>
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--g1-card-bg)] border border-[var(--g1-border)] shadow-sm">
                  <Check size={12} className="text-[#c8a97e]" />
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--g1-text)]">
                {filter === "all" ? "All clear!" : `No ${filter} updates`}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--g1-text-faint)]">
                {filter === "all"
                  ? "You don't have any notifications yet. We'll let you know when something arrives."
                  : `You don't have any ${filter} notifications right now.`}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-2.5"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((notification, i) => {
                  const config = typeConfig[notification.type];
                  const Icon = config.icon;

                  return (
                    <motion.a
                      key={notification.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -5 }}
                      transition={{ delay: i * 0.04, type: "spring", stiffness: 500, damping: 35 }}
                      href={notification.href ?? "#"}
                      onClick={() => markAsRead(notification.id)}
                      className={cn(
                        "group relative flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300",
                        !notification.read
                          ? "border-[#c8a97e]/15 bg-[#c8a97e]/[0.03] hover:bg-[#c8a97e]/[0.06] hover:border-[#c8a97e]/25"
                          : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:bg-[var(--g1-card-bg-hover)] hover:border-[var(--g1-border-hover)]"
                      )}
                    >
                      {/* Icon */}
                      <div className={cn(
                        "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-[1.08]",
                        config.iconBg,
                        !notification.read && config.glowBg
                      )}>
                        <Icon size={18} className={config.accent} />
                        {!notification.read && (
                          <span className={cn(
                            "absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--g1-bg)]",
                            config.dot
                          )} />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 py-0.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className={cn(
                              "text-sm leading-snug",
                              !notification.read
                                ? "font-semibold text-[var(--g1-text)]"
                                : "font-medium text-[var(--g1-text-secondary)]"
                            )}>
                              {notification.title}
                            </h3>
                            <p className={cn(
                              "mt-1 text-[12px] leading-relaxed line-clamp-2",
                              !notification.read
                                ? "text-[var(--g1-text-muted)]"
                                : "text-[var(--g1-text-faint)]"
                            )}>
                              {notification.description}
                            </p>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-2">
                            <span className="text-[10px] font-medium text-[var(--g1-text-ghost)]">
                              {notification.timestamp}
                            </span>
                            {notification.href && (
                              <ChevronRight size={14} className="text-[var(--g1-text-ghost)] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5" />
                            )}
                          </div>
                        </div>

                        {/* Type tag */}
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className={cn(
                            "inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest",
                            config.iconBg, config.accent
                          )}>
                            <Icon size={8} />
                            {notification.type}
                          </span>
                          {!notification.read && (
                            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#c8a97e]/60">
                              New
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>
      <MobileBottomNav />
    </>
  );
}
