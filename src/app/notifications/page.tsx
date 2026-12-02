"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Package,
  Truck,
  Check,
  Trash2,
  Sparkles,
  BellOff,
  CheckCheck,
  Copy,
  X,
  ChevronRight,
  Flame,
  Zap,
  Tag,
} from "lucide-react";
import {
  useNotificationStore,
  type Notification,
} from "@/stores/notification-store";
import { useToastStore } from "@/stores/toast-store";
import { AVAILABLE_PROMOS } from "@/lib/promos";
import { sampleProducts } from "@/lib/sample-data";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { ProductCard } from "@/components/ui/product-card";
import { cn } from "@/lib/utils";
import { useMemo, useState, useSyncExternalStore } from "react";

type FilterType = "all" | Notification["type"];

const CHANNEL_ICONS: Array<{
  key: Notification["type"];
  label: string;
  icon: typeof Bell;
  gradient: string;
}> = [
  {
    key: "delivery",
    label: "Logistics",
    icon: Truck,
    gradient: "from-emerald-500 to-teal-600 text-white shadow-emerald-500/25",
  },
  {
    key: "order",
    label: "Orders",
    icon: Package,
    gradient: "from-[#c8a97e] to-[#9a7340] text-[#09090b] shadow-[#c8a97e]/30",
  },
  {
    key: "promo",
    label: "Promos",
    icon: Flame,
    gradient: "from-[#fa5238] to-[#f97316] text-white shadow-[#fa5238]/30",
  },
  {
    key: "system",
    label: "Updates",
    icon: Sparkles,
    gradient: "from-sky-500 to-indigo-600 text-white shadow-sky-500/25",
  },
];

const PROMO_BANNER_IMAGES: Record<string, string> = {
  n2: "/images/products/obsidian-headphones.jpg",
  n6: "/images/products/ceramic-watch.jpg",
  n10: "/images/products/midnight-tote.jpg",
  default: "/images/products/noir-parfum.jpg",
};

const ORDER_THUMB_IMAGES: Record<string, string> = {
  n1: "/images/products/crystal-smartwatch.jpg",
  n3: "/images/products/obsidian-headphones.jpg",
  n5: "/images/products/midnight-tote.jpg",
  n7: "/images/products/noir-parfum.jpg",
  n8: "/images/products/ceramic-watch.jpg",
  default: "/luxury_hero_bg.png",
};

const emptySubscribe = () => () => {};

function extractPromoCode(text: string): string | null {
  const upper = text.toUpperCase();
  const found = AVAILABLE_PROMOS.find((promo) => upper.includes(promo.code));
  return found?.code ?? null;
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

  const filtered = useMemo(() => {
    return notifications.filter((item) => {
      if (filter !== "all" && item.type !== filter) return false;
      if (unreadOnly && item.read) return false;
      return true;
    });
  }, [notifications, filter, unreadOnly]);

  const promoHighlights = useMemo(
    () =>
      sampleProducts
        .filter((p) => p.images && p.images.length > 0)
        .slice(0, 4),
    []
  );

  const handleCopyCode = (
    e: React.MouseEvent,
    id: string,
    code: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(code);
    markAsRead(id);
    setCopiedId(id);
    addToast({
      type: "success",
      title: `Coupon ${code} collected!`,
      description: "Apply at checkout for instant savings.",
    });
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        {/* Sticky Top SHEIN Pro Bar */}
        <div className="border-b border-[var(--g1-border)] bg-[var(--g1-surface)] shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="mx-auto max-w-5xl px-3 pb-4 pt-4 sm:px-6 md:px-8">
            {/* Title + Actions */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-2xl">
                  Messages
                </h1>
                {unreadCount > 0 && (
                  <span className="rounded-full bg-[#fa5238] px-2 py-0.5 text-[10px] font-black text-white">
                    {unreadCount} NEW
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUnreadOnly((v) => !v)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-bold transition-all",
                    unreadOnly
                      ? "border-[#fa5238] bg-[#fa5238]/12 text-[#fa5238]"
                      : "border-[var(--g1-border)] bg-[var(--g1-bg)] text-[var(--g1-text-secondary)]"
                  )}
                >
                  Unread
                </button>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="inline-flex items-center gap-1 rounded-full bg-[#09090b] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#fa5238] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#dfc5a4]"
                  >
                    <CheckCheck size={12} />
                    <span className="hidden xs:inline">Read All</span>
                  </button>
                )}

                {notifications.length > 0 && (
                  <button
                    type="button"
                    aria-label="Clear all alerts"
                    onClick={clearAll}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--g1-border)] text-[var(--g1-text-subtle)] transition-colors hover:border-red-500/40 hover:text-red-500"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            </div>

            {/* 4 Vibrant SHEIN App-Style Channel Icons */}
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
              {CHANNEL_ICONS.map((channel) => {
                const Icon = channel.icon;
                const badgeCount = notifications.filter(
                  (n) => n.type === channel.key && !n.read
                ).length;
                const isSelected = filter === channel.key;

                return (
                  <button
                    key={channel.key}
                    type="button"
                    onClick={() =>
                      setFilter((prev) =>
                        prev === channel.key ? "all" : channel.key
                      )
                    }
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br shadow-md transition-all duration-200 sm:h-14 sm:w-14",
                          channel.gradient,
                          isSelected
                            ? "scale-105 ring-2 ring-[var(--g1-text)] ring-offset-2 ring-offset-[var(--g1-surface)]"
                            : "opacity-90 group-hover:scale-105 group-hover:opacity-100"
                        )}
                      >
                        <Icon size={21} strokeWidth={2.1} />
                      </div>

                      {badgeCount > 0 && (
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[var(--g1-surface)] bg-[#fa5238] px-1 text-[9px] font-black text-white shadow">
                          {badgeCount}
                        </span>
                      )}
                    </div>

                    <span
                      className={cn(
                        "text-[11px] font-bold transition-colors",
                        isSelected
                          ? "text-[#fa5238]"
                          : "text-[var(--g1-text)]"
                      )}
                    >
                      {channel.label}
                    </span>

                    {isSelected && (
                      <span className="h-1 w-4 rounded-full bg-[#fa5238]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-6 px-3 py-5 sm:px-6 md:px-8">
          {/* Active Filter Status Chip */}
          {(filter !== "all" || unreadOnly) && (
            <div className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-surface)] px-3.5 py-2 text-xs">
              <span className="font-semibold text-[var(--g1-text-secondary)]">
                Showing{" "}
                <span className="font-black text-[var(--g1-text)]">
                  {filtered.length}
                </span>{" "}
                {filter !== "all" ? `${filter} ` : ""}
                {unreadOnly ? "unread " : ""}
                messages
              </span>
              <button
                type="button"
                onClick={() => {
                  setFilter("all");
                  setUnreadOnly(false);
                }}
                className="font-bold text-[#fa5238] hover:underline"
              >
                Show All
              </button>
            </div>
          )}

          {/* Visual Messages & Deals Feed */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] px-6 py-14 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--g1-badge-bg)]">
                <BellOff size={24} className="text-[var(--g1-text-subtle)]" />
              </div>
              <h2 className="text-base font-extrabold text-[var(--g1-text)]">
                No messages here right now
              </h2>
              <p className="mt-1 max-w-xs text-xs text-[var(--g1-text-subtle)]">
                Explore today&apos;s Flash Deals and new arrivals below.
              </p>
              <Link
                href="/deals"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#fa5238] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow"
              >
                <Zap size={13} className="fill-current" />
                Go to Flash Sale
              </Link>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((item) => {
                  const promoCode = extractPromoCode(
                    `${item.title} ${item.description}`
                  );

                  if (item.type === "promo") {
                    const bannerImg =
                      PROMO_BANNER_IMAGES[item.id] ?? PROMO_BANNER_IMAGES.default;
                    return (
                      <PromoVisualCard
                        key={item.id}
                        item={item}
                        bannerImage={bannerImg}
                        promoCode={promoCode}
                        copied={copiedId === item.id}
                        onRead={() => markAsRead(item.id)}
                        onDismiss={() => removeNotification(item.id)}
                        onCopyCode={handleCopyCode}
                      />
                    );
                  }

                  const thumbImg =
                    ORDER_THUMB_IMAGES[item.id] ?? ORDER_THUMB_IMAGES.default;
                  return (
                    <OrderActivityCard
                      key={item.id}
                      item={item}
                      thumbImage={thumbImg}
                      promoCode={promoCode}
                      copied={copiedId === item.id}
                      onRead={() => markAsRead(item.id)}
                      onDismiss={() => removeNotification(item.id)}
                      onCopyCode={handleCopyCode}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Shoppable Hot Picks Strip (Classic SHEIN Messages Bottom Feed) */}
          <section className="pt-2">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Flame size={16} className="fill-[#fa5238] text-[#fa5238]" />
                <h2 className="text-sm font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-base">
                  Deals You Might Have Missed
                </h2>
              </div>
              <Link
                href="/deals"
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#fa5238] hover:underline"
              >
                More Deals
                <ChevronRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
              {promoHighlights.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </section>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}

function PromoVisualCard({
  item,
  bannerImage,
  promoCode,
  copied,
  onRead,
  onDismiss,
  onCopyCode,
}: {
  item: Notification;
  bannerImage: string;
  promoCode: string | null;
  copied: boolean;
  onRead: () => void;
  onDismiss: () => void;
  onCopyCode: (e: React.MouseEvent, id: string, code: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-[var(--g1-surface)] shadow-sm transition-all",
        !item.read
          ? "border-[#fa5238]/35 ring-1 ring-[#fa5238]/15"
          : "border-[var(--g1-border)]"
      )}
    >
      <Link
        href={item.href ?? "/deals"}
        onClick={onRead}
        className="block"
      >
        {/* Top Visual Deal Banner */}
        <div className="relative h-32 w-full overflow-hidden bg-black sm:h-36">
          <Image
            src={bannerImage}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />

          <div className="absolute left-3 right-3 top-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fa5238] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow">
              <Zap size={10} className="fill-current" />
              Flash Promo
            </span>

            <div className="flex items-center gap-1.5">
              {!item.read && (
                <span className="h-2 w-2 rounded-full bg-[#fa5238] ring-2 ring-black/60" />
              )}
              <button
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDismiss();
                }}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white/80 hover:bg-black hover:text-white"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          <div className="absolute inset-x-3.5 bottom-2.5">
            <h3 className="text-base font-black leading-tight text-white">
              {item.title}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
              {item.description}
            </p>
          </div>
        </div>
      </Link>

      {/* Bottom Voucher Strip */}
      <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#fa5238]/[0.06] to-[#c8a97e]/[0.06] px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--g1-text-subtle)]">
          <Tag size={12} className="text-[#fa5238]" />
          <span>{item.timestamp}</span>
        </div>

        <div className="flex items-center gap-2">
          {promoCode && (
            <button
              type="button"
              onClick={(e) => onCopyCode(e, item.id, promoCode)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider transition-all",
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-[#09090b] text-white hover:bg-[#fa5238] dark:bg-[#c8a97e] dark:text-[#09090b]"
              )}
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              {copied ? "Saved" : `Code: ${promoCode}`}
            </button>
          )}
          <Link
            href={item.href ?? "/deals"}
            onClick={onRead}
            className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#fa5238] hover:underline"
          >
            Shop
            <ChevronRight size={13} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function OrderActivityCard({
  item,
  thumbImage,
  promoCode,
  copied,
  onRead,
  onDismiss,
  onCopyCode,
}: {
  item: Notification;
  thumbImage: string;
  promoCode: string | null;
  copied: boolean;
  onRead: () => void;
  onDismiss: () => void;
  onCopyCode: (e: React.MouseEvent, id: string, code: string) => void;
}) {
  const isDelivery = item.type === "delivery";
  const isSystem = item.type === "system";

  const statusTag = isDelivery
    ? { label: "LOGISTICS", cls: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" }
    : isSystem
      ? { label: "G1ASS NEWS", cls: "bg-sky-500/15 text-sky-600 dark:text-sky-300" }
      : { label: "ORDER", cls: "bg-[#c8a97e]/20 text-[#966f38] dark:text-[#dfc5a4]" };

  const content = (
    <div className="flex gap-3 p-3.5">
      {/* Product/Activity Visual Thumbnail */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--g1-border)] bg-black">
        <Image
          src={thumbImage}
          alt={item.title}
          fill
          sizes="80px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!item.read && (
          <span className="absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#fa5238] ring-2 ring-black/60" />
        )}
      </div>

      {/* Right Info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider",
                statusTag.cls
              )}
            >
              {statusTag.label}
            </span>

            <div className="flex items-center gap-1">
              <span className="text-[10px] font-medium text-[var(--g1-text-faint)]">
                {item.timestamp}
              </span>
              <button
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDismiss();
                }}
                className="rounded-full p-0.5 text-[var(--g1-text-faint)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          <h3 className="mt-1 truncate text-sm font-extrabold text-[var(--g1-text)]">
            {item.title}
          </h3>

          <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[var(--g1-text-subtle)]">
            {item.description}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          {promoCode ? (
            <button
              type="button"
              onClick={(e) => onCopyCode(e, item.id, promoCode)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider",
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-[#c8a97e]/20 text-[#966f38] dark:text-[#dfc5a4]"
              )}
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              {copied ? "Copied" : `Code: ${promoCode}`}
            </button>
          ) : isDelivery ? (
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              ● Live Courier Tracking
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-[var(--g1-text-faint)]">
              Verified G1ASS Order
            </span>
          )}

          {item.href && (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[var(--g1-text)] group-hover:text-[#fa5238]">
              View
              <ChevronRight size={12} />
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={cn(
        "group overflow-hidden rounded-2xl border bg-[var(--g1-surface)] transition-all hover:shadow-md",
        !item.read
          ? "border-[#c8a97e]/45 ring-1 ring-[#c8a97e]/15"
          : "border-[var(--g1-border)]"
      )}
    >
      {item.href ? (
        <Link href={item.href} onClick={onRead} className="block">
          {content}
        </Link>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={onRead}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onRead();
            }
          }}
          className="cursor-pointer"
        >
          {content}
        </div>
      )}
    </motion.div>
  );
}
