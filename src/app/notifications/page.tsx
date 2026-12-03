"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCheck,
  ChevronRight,
  Copy,
  RotateCcw,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  useNotificationStore,
  type Notification,
} from "@/stores/notification-store";
import { useToastStore } from "@/stores/toast-store";
import { AVAILABLE_PROMOS } from "@/lib/promos";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import {
  NotifDeliveredIcon,
  NotifDeliveryIcon,
  NotifGiftIcon,
  NotifOrderBoxIcon,
  NotifPromoIcon,
  NotifRefundIcon,
  NotifSystemIcon,
  NotifVipIcon,
} from "@/components/ui/notification-icons";
import { cn } from "@/lib/utils";

type FilterType = "all" | Notification["type"];

const FILTER_TABS: Array<{ key: FilterType; label: string }> = [
  { key: "all", label: "All" },
  { key: "delivery", label: "Delivery" },
  { key: "order", label: "Orders" },
  { key: "promo", label: "Offers" },
  { key: "system", label: "Updates" },
];

const DELIVERY_STEPS = ["Confirmed", "Packed", "On the way", "Delivered"];

const LIQUID_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 30,
  mass: 0.72,
};

const emptySubscribe = () => () => {};

function parseRelativeMinutes(ts: string): number {
  const normalized = ts.trim().toLowerCase();
  if (normalized === "just now") return 0;
  const match = normalized.match(/^(\d+)\s*(m|h|d)\s*ago$/);
  if (!match) return 99999;
  const value = Number(match[1]);
  const unit = match[2];
  if (unit === "m") return value;
  if (unit === "h") return value * 60;
  return value * 1440;
}

function extractPromoCode(text: string): string | null {
  const upper = text.toUpperCase();
  const found = AVAILABLE_PROMOS.find((promo) => upper.includes(promo.code));
  return found?.code ?? null;
}

function NotificationAppIcon({
  item,
  className = "h-11 w-11",
}: {
  item: Notification;
  className?: string;
}) {
  const titleLower = item.title.toLowerCase();

  if (titleLower.includes("delivered")) {
    return <NotifDeliveredIcon className={className} />;
  }
  if (item.type === "delivery") {
    return <NotifDeliveryIcon className={className} />;
  }
  if (titleLower.includes("refund")) {
    return <NotifRefundIcon className={className} />;
  }
  if (item.type === "order") {
    return <NotifOrderBoxIcon className={className} />;
  }
  if (titleLower.includes("vip")) {
    return <NotifVipIcon className={className} />;
  }
  if (item.type === "promo") {
    return <NotifPromoIcon className={className} />;
  }
  if (titleLower.includes("welcome")) {
    return <NotifGiftIcon className={className} />;
  }
  return <NotifSystemIcon className={className} />;
}

function getActionLabel(item: Notification): string {
  if (item.type === "delivery") return "Track order";
  if (item.type === "order") return "View order";
  if (item.type === "promo") return "Shop offer";
  if (item.href === "/compare") return "Compare items";
  return "Explore";
}

export default function NotificationsPage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const rawNotifications = useNotificationStore((s) => s.notifications);
  const markAsRead = useNotificationStore((s) => s.markAsRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const removeNotification = useNotificationStore((s) => s.removeNotification);
  const clearAll = useNotificationStore((s) => s.clearAll);
  const restoreDefaults = useNotificationStore((s) => s.restoreDefaults);
  const addToast = useToastStore((s) => s.addToast);

  const [filter, setFilter] = useState<FilterType>("all");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const notifications = useMemo(
    () => (mounted ? rawNotifications : []),
    [mounted, rawNotifications]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const unreadByType = useMemo(() => {
    const counts: Record<FilterType, number> = {
      all: unreadCount,
      delivery: 0,
      order: 0,
      promo: 0,
      system: 0,
    };
    for (const n of notifications) {
      if (!n.read) counts[n.type] += 1;
    }
    return counts;
  }, [notifications, unreadCount]);

  const filteredSorted = useMemo(() => {
    return notifications
      .filter((item) => {
        if (filter !== "all" && item.type !== filter) return false;
        if (unreadOnly && item.read) return false;
        return true;
      })
      .sort(
        (a, b) =>
          parseRelativeMinutes(a.timestamp) - parseRelativeMinutes(b.timestamp)
      );
  }, [notifications, filter, unreadOnly]);

  const groups = useMemo(() => {
    const today = filteredSorted.filter(
      (n) => parseRelativeMinutes(n.timestamp) < 1440
    );
    const earlier = filteredSorted.filter(
      (n) => parseRelativeMinutes(n.timestamp) >= 1440
    );
    const list: Array<{ label: string; items: Notification[] }> = [];
    if (today.length > 0) list.push({ label: "Today", items: today });
    if (earlier.length > 0) list.push({ label: "Earlier", items: earlier });
    return list;
  }, [filteredSorted]);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    markAsRead(id);
    setCopiedId(id);
    addToast({
      type: "success",
      title: `Code ${code} copied`,
      description: "Apply at checkout to claim savings.",
    });
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <>
      <Header />
      <main
        id="main-content"
        className="relative min-h-screen bg-[var(--g1-bg)] pb-28 pt-16 md:pb-14"
      >
        {/* Ambient Chromatic Depth Orbs for Authentic Liquid Glass Refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-14 h-80 w-80 rounded-full bg-[#c8a97e]/22 blur-[100px] dark:bg-[#c8a97e]/14" />
          <div className="absolute -right-24 top-28 h-80 w-80 rounded-full bg-sky-300/24 blur-[110px] dark:bg-[#7dd3fc]/12" />
          <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-rose-300/16 blur-[110px] dark:bg-[#fa5238]/10" />
        </div>

        {/* Clean Title Header + Mobile-Only Utility Controls (scroll away smoothly on scroll) */}
        <div className="relative z-10 mx-auto max-w-3xl px-3.5 pb-1.5 pt-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] sm:text-[28px]">
                Notifications
              </h1>
              <p className="mt-0.5 text-xs font-medium text-[var(--g1-text-muted)]">
                {unreadCount > 0
                  ? `${unreadCount} unread update${unreadCount === 1 ? "" : "s"}`
                  : "You're all caught up"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/settings?section=notifications"
                aria-label="Notification preferences"
                className="ios-liquid-glass flex h-9 w-9 items-center justify-center rounded-full text-[var(--g1-text)] transition-transform active:scale-95"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Settings size={15} />
                </span>
              </Link>

              {notifications.length > 0 && (
                <button
                  type="button"
                  aria-label="Clear all notifications"
                  onClick={() => {
                    clearAll();
                    addToast({ type: "info", title: "Notifications cleared" });
                  }}
                  className="ios-liquid-glass flex h-9 w-9 items-center justify-center rounded-full text-[var(--g1-text-secondary)] transition-transform hover:text-red-500 active:scale-95"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <Trash2 size={14} />
                  </span>
                </button>
              )}
            </div>
          </div>

          <NotificationUtilityBar
            unreadOnly={unreadOnly}
            unreadCount={unreadCount}
            onToggleUnread={() => setUnreadOnly((v) => !v)}
            onMarkAllRead={() => {
              markAllRead();
              addToast({
                type: "info",
                title: "All notifications marked read",
              });
            }}
            className="mt-3 flex items-center justify-between gap-2 sm:hidden"
          />
        </div>

        {/* Sticky Floating iOS 26 Liquid Glass Controls */}
        <div className="sticky top-16 z-30 pointer-events-none">
          <div className="pb-2.5 pt-2">
            <div className="pointer-events-auto mx-auto max-w-3xl px-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                {/* Floating Liquid Glass 5-Tab Segmented Capsule */}
                <div className="ios-liquid-glass grid w-full grid-cols-5 gap-0.5 rounded-full p-[4px] sm:flex-1 sm:gap-1">
                  {FILTER_TABS.map((tab) => {
                    const isSelected = filter === tab.key;
                    const count = unreadByType[tab.key];

                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setFilter(tab.key)}
                        className={cn(
                          "relative inline-flex min-w-0 items-center justify-center gap-1 rounded-full px-1 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors sm:px-2.5 sm:py-1.5 sm:text-xs",
                          isSelected
                            ? "text-white"
                            : "text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                        )}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="notif-liquid-pill"
                            transition={LIQUID_SPRING}
                            aria-hidden="true"
                            className="ios-liquid-tab-active pointer-events-none absolute inset-0 z-[2] rounded-full"
                          />
                        )}
                        <span className="relative z-10 truncate">
                          {tab.label}
                        </span>
                        {count > 0 && (
                          <span
                            className={cn(
                              "relative z-10 shrink-0 rounded-full px-1 py-[1px] text-[9.5px] font-bold leading-none sm:px-1.5 sm:text-[10px]",
                              isSelected
                                ? "bg-white/22 text-white"
                                : "bg-black/[0.08] text-[var(--g1-text)] dark:bg-white/14 dark:text-white/90"
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <NotificationUtilityBar
                  unreadOnly={unreadOnly}
                  unreadCount={unreadCount}
                  onToggleUnread={() => setUnreadOnly((v) => !v)}
                  onMarkAllRead={() => {
                    markAllRead();
                    addToast({
                      type: "info",
                      title: "All notifications marked read",
                    });
                  }}
                  className="hidden sm:flex sm:items-center sm:justify-end sm:gap-2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Liquid Glass Notification Feed */}
        <div className="relative z-10 mx-auto max-w-3xl px-3.5 pt-2 sm:px-6">
          {filteredSorted.length === 0 ? (
            <div className="ios-liquid-card flex flex-col items-center justify-center rounded-[26px] px-6 py-14 text-center">
              <div className="relative z-10 flex flex-col items-center">
                <NotifSystemIcon className="mb-3.5 h-12 w-12 drop-shadow-sm" />
                <h2 className="text-base font-bold text-[var(--g1-text)]">
                  {notifications.length > 0
                    ? "No matching notifications"
                    : "No notifications yet"}
                </h2>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-[var(--g1-text-muted)]">
                  {notifications.length > 0
                    ? "Try switching category tabs or turning off the unread filter."
                    : "Order updates, live delivery tracking, and exclusive offers will show up here."}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  {notifications.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setFilter("all");
                        setUnreadOnly(false);
                      }}
                      className="ios-liquid-glass rounded-full px-4 py-2 text-xs font-semibold text-[var(--g1-text)] transition-transform active:scale-95"
                    >
                      <span className="relative z-10">Show all updates</span>
                    </button>
                  ) : (
                    <>
                      <Link
                        href="/deals"
                        className="inline-flex items-center gap-1 rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 dark:bg-white dark:text-[#09090b]"
                      >
                        Browse deals
                        <ChevronRight size={13} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          restoreDefaults();
                          addToast({
                            type: "success",
                            title: "Sample alerts restored",
                          });
                        }}
                        className="ios-liquid-glass inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-[var(--g1-text)] transition-transform active:scale-95"
                      >
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          <RotateCcw size={12} />
                          Restore alerts
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {groups.map((group) => (
                <section key={group.label}>
                  <h2 className="mb-2.5 px-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--g1-text-muted)]">
                    {group.label}
                  </h2>

                  <div className="space-y-3">
                    <AnimatePresence initial={false}>
                      {group.items.map((item) => (
                        <LiquidNotificationCard
                          key={item.id}
                          item={item}
                          copied={copiedId === item.id}
                          onRead={() => markAsRead(item.id)}
                          onDismiss={() => removeNotification(item.id)}
                          onCopyCode={(code) => handleCopyCode(item.id, code)}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}

function LiquidNotificationCard({
  item,
  copied,
  onRead,
  onDismiss,
  onCopyCode,
}: {
  item: Notification;
  copied: boolean;
  onRead: () => void;
  onDismiss: () => void;
  onCopyCode: (code: string) => void;
}) {
  const promoCode = extractPromoCode(`${item.title} ${item.description}`);
  const isOutForDelivery =
    item.type === "delivery" &&
    item.title.toLowerCase().includes("out for delivery");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={cn(
        "ios-liquid-card group rounded-[24px] p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-[18px]",
        !item.read &&
          "ring-1 ring-[#c8a97e]/35 shadow-[0_12px_32px_-8px_rgba(200,169,126,0.22)]"
      )}
    >
      <div className="relative z-10 flex items-start gap-3.5">
        {/* Real Multi-Layer Glossy App Icon */}
        <Link
          href={item.href ?? "/notifications"}
          onClick={onRead}
          tabIndex={-1}
          aria-hidden="true"
          className="shrink-0 pt-0.5 transition-transform duration-200 group-hover:scale-[1.04]"
        >
          <NotificationAppIcon
            item={item}
            className="h-11 w-11 rounded-[13px] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.22)]"
          />
        </Link>

        {/* Content Area */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={item.href ?? "/notifications"}
              onClick={onRead}
              className="flex min-w-0 items-center gap-2 focus:outline-none"
            >
              <h3 className="text-[15px] font-semibold leading-snug text-[var(--g1-text)] group-hover:text-[#966f38] dark:group-hover:text-[#dfc5a4]">
                {item.title}
              </h3>
              {!item.read && (
                <span
                  aria-label="Unread"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#fa5238] shadow-[0_0_8px_rgba(250,82,56,0.65)]"
                />
              )}
            </Link>

            <div className="flex shrink-0 items-center gap-1">
              <span className="text-[11px] font-medium text-[var(--g1-text-muted)]">
                {item.timestamp}
              </span>
              <button
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={onDismiss}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--g1-text-muted)] transition-colors hover:bg-black/[0.06] hover:text-[var(--g1-text)] dark:hover:bg-white/10"
              >
                <X size={13} />
              </button>
            </div>
          </div>

          <Link
            href={item.href ?? "/notifications"}
            onClick={onRead}
            className="mt-1 block text-[13px] leading-relaxed text-[var(--g1-text-secondary)]"
          >
            {item.description}
          </Link>

          {/* Frosted Recessed Courier Progress Strip */}
          {isOutForDelivery && (
            <div className="mt-3 rounded-2xl border border-white/55 bg-black/[0.035] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              <div className="grid grid-cols-4 gap-1.5">
                {DELIVERY_STEPS.map((step, idx) => {
                  const done = idx <= 2;
                  const active = idx === 2;
                  return (
                    <div key={step} className="space-y-1">
                      <div
                        className={cn(
                          "h-1.5 rounded-full",
                          active
                            ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                            : done
                              ? "bg-emerald-500/55"
                              : "bg-black/10 dark:bg-white/15"
                        )}
                      />
                      <p
                        className={cn(
                          "truncate text-[10px] font-medium",
                          active
                            ? "font-semibold text-emerald-600 dark:text-emerald-400"
                            : "text-[var(--g1-text-muted)]"
                        )}
                      >
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Liquid Action Row */}
          {(promoCode || item.href) && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {promoCode && (
                <button
                  type="button"
                  onClick={() => onCopyCode(promoCode)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-md transition-all active:scale-95",
                    copied
                      ? "border-emerald-500/50 bg-emerald-600 text-white shadow-sm"
                      : "border-[#c8a97e]/45 bg-white/60 text-[#8a6532] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/90 dark:bg-white/[0.08] dark:text-[#ebd4b4] dark:shadow-none dark:hover:bg-white/15"
                  )}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? `Copied ${promoCode}` : `Copy ${promoCode}`}
                </button>
              )}

              {item.href && (
                <Link
                  href={item.href}
                  onClick={onRead}
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#966f38] hover:underline dark:text-[#dfc5a4]"
                >
                  {getActionLabel(item)}
                  <ChevronRight size={13} />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function NotificationUtilityBar({
  unreadOnly,
  unreadCount,
  onToggleUnread,
  onMarkAllRead,
  className,
}: {
  unreadOnly: boolean;
  unreadCount: number;
  onToggleUnread: () => void;
  onMarkAllRead: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={onToggleUnread}
        className={cn(
          "relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-transform active:scale-95 sm:text-xs",
          unreadOnly
            ? "ios-liquid-tab-active text-white"
            : "ios-liquid-glass text-[var(--g1-text)]"
        )}
      >
        <span className="relative z-10 inline-flex items-center gap-1.5">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              unreadOnly
                ? "bg-[#fa5238] shadow-[0_0_6px_#fa5238]"
                : "bg-[var(--g1-text-muted)]"
            )}
          />
          Unread only
        </span>
      </button>

      <button
        type="button"
        onClick={onMarkAllRead}
        disabled={unreadCount === 0}
        className={cn(
          "ios-liquid-glass inline-flex shrink-0 items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[var(--g1-text)] transition-all sm:text-xs",
          unreadCount === 0
            ? "cursor-default opacity-50"
            : "active:scale-95"
        )}
      >
        <span className="relative z-10 inline-flex items-center gap-1.5">
          <CheckCheck
            size={13}
            className="text-[#966f38] dark:text-[#dfc5a4]"
          />
          Mark all read
        </span>
      </button>
    </div>
  );
}
