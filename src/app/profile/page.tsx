"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Bell,
  Globe,
  ChevronRight,
  LogIn,
  Settings,
  LogOut,
  ShoppingBag,
  Sun,
  Moon,
  Flame,
  Eye,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { ProductCard } from "@/components/ui/product-card";
import {
  AddressPinIcon,
  AvatarSolidIcon,
  CompareScaleIcon,
  CouponTicketIcon,
  DeliveredOrderIcon,
  InboxBellIcon,
  PaymentCardIcon,
  PendingOrderIcon,
  ProcessingOrderIcon,
  SupportHeadsetIcon,
  TransitOrderIcon,
  VipCrownIcon,
  WishlistHeartIcon,
} from "@/components/ui/profile-icons";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { useUIStore } from "@/stores/ui-store";
import { useOrderStore } from "@/stores/order-store";
import { useToastStore } from "@/stores/toast-store";
import { AVAILABLE_PROMOS } from "@/lib/promos";
import { sampleProducts } from "@/lib/sample-data";
import { SUPPORTED_LOCALES } from "@/i18n/use-translation";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import { useMemo, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  confirmed: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  processing: "bg-violet-500/15 text-violet-600 dark:text-violet-300",
  shipped: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300",
  out_for_delivery: "bg-[#fa5238]/15 text-[#fa5238]",
  delivered: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  cancelled: "bg-red-500/15 text-red-500",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function ProfilePage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;
  const user = session?.user;

  const rawCartCount = useCartStore((s) => s.getItemCount());
  const rawWishlistCount = useWishlistStore((s) => s.items.length);
  const rawRecentCount = useRecentlyViewedStore((s) => s.items.length);
  const rawOrders = useOrderStore((s) => s.orders);

  const cartCount = mounted ? rawCartCount : 0;
  const wishlistCount = mounted ? rawWishlistCount : 0;
  const recentCount = mounted ? rawRecentCount : 0;
  const orders = useMemo(() => (mounted ? rawOrders : []), [mounted, rawOrders]);
  const recentOrders = orders.slice(0, 2);

  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const setAuthModalView = useUIStore((s) => s.setAuthModalView);
  const rawLocale = useUIStore((s) => s.activeLocale);
  const rawCurrency = useUIStore((s) => s.activeCurrency);
  const activeLocale = mounted ? rawLocale : "en";
  const activeCurrency = mounted ? rawCurrency : "MMK";

  const { theme, setTheme } = useTheme();
  const currentTheme = mounted ? theme : "light";
  const localeLabel =
    SUPPORTED_LOCALES.find((l) => l.code === activeLocale)?.label ?? "English";
  const ThemeIcon = currentTheme === "dark" ? Moon : Sun;

  const orderStatusBuckets = useMemo(
    () => [
      {
        label: "Pending",
        icon: PendingOrderIcon,
        tint: "bg-amber-500/12 text-amber-600 dark:text-amber-300",
        count: orders.filter((o) => o.orderStatus === "pending").length,
        href: "/orders",
      },
      {
        label: "Processing",
        icon: ProcessingOrderIcon,
        tint: "bg-sky-500/12 text-sky-600 dark:text-sky-300",
        count: orders.filter(
          (o) =>
            o.orderStatus === "confirmed" || o.orderStatus === "processing"
        ).length,
        href: "/orders",
      },
      {
        label: "Shipped",
        icon: TransitOrderIcon,
        tint: "bg-[#fa5238]/12 text-[#fa5238] dark:text-[#fb7185]",
        count: orders.filter(
          (o) =>
            o.orderStatus === "shipped" || o.orderStatus === "out_for_delivery"
        ).length,
        href: "/orders",
      },
      {
        label: "Delivered",
        icon: DeliveredOrderIcon,
        tint: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
        count: orders.filter((o) => o.orderStatus === "delivered").length,
        href: "/orders",
      },
    ],
    [orders]
  );

  const profilePicks = useMemo(
    () =>
      sampleProducts
        .filter((p) => p.images && p.images.length > 0)
        .slice(0, 4),
    []
  );

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.[0]?.toUpperCase() ?? "G";

  const serviceTiles = [
    {
      icon: CouponTicketIcon,
      label: "Coupons",
      gradient:
        "bg-gradient-to-br from-[#fa5238] to-[#f97316] text-white shadow-[#fa5238]/25",
      href: "/deals",
      badge: `${AVAILABLE_PROMOS.length}`,
    },
    {
      icon: AddressPinIcon,
      label: "Addresses",
      gradient:
        "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sky-500/25",
      href: "/addresses",
    },
    {
      icon: PaymentCardIcon,
      label: "Payments",
      gradient:
        "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/25",
      href: "/payments",
    },
    {
      icon: WishlistHeartIcon,
      label: "Wishlist",
      gradient:
        "bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-500/25",
      href: "/wishlist",
    },
    {
      icon: CompareScaleIcon,
      label: "Compare",
      gradient:
        "bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-violet-500/25",
      href: "/compare",
    },
    {
      icon: VipCrownIcon,
      label: "VIP Club",
      gradient:
        "bg-gradient-to-br from-[#ebd4b4] via-[#c8a97e] to-[#9a7340] text-[#09090b] shadow-[#c8a97e]/30",
      href: "/vip",
    },
    {
      icon: InboxBellIcon,
      label: "Inbox",
      gradient:
        "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-amber-500/25",
      href: "/notifications",
    },
    {
      icon: SupportHeadsetIcon,
      label: "Support",
      gradient:
        "bg-gradient-to-br from-indigo-500 to-blue-700 text-white shadow-indigo-500/25",
      href: "/help",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        {/* Top SHEIN Pro Profile Header Card */}
        <div className="bg-gradient-to-br from-[#0e0f14] via-[#191614] to-[#231915] text-white">
          <div className="mx-auto max-w-5xl px-4 pb-6 pt-5 sm:px-6 md:px-8">
            <div className="flex items-center justify-between gap-3">
              {/* Avatar + Account Summary */}
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#dfc5a4]/70 bg-gradient-to-br from-[#c8a97e]/35 to-white/10 shadow-md sm:h-16 sm:w-16">
                  {isLoggedIn && user?.image ? (
                    <Image
                      src={user.image}
                      alt={user.name ?? "Avatar"}
                      fill
                      sizes="64px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : isLoggedIn ? (
                    <span className="text-lg font-black text-[#dfc5a4]">
                      {initials}
                    </span>
                  ) : (
                    <AvatarSolidIcon className="h-7 w-7 text-[#ebd4b4]" />
                  )}
                </div>

                <div className="min-w-0">
                  {isLoggedIn ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="truncate text-lg font-black tracking-tight text-white sm:text-xl">
                          {user?.name ?? "G1ASS Member"}
                        </h1>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#09090b]">
                          <VipCrownIcon className="h-2.5 w-2.5" />
                          VIP Member
                        </span>
                      </div>
                      <p className="truncate text-xs text-white/70">
                        {user?.email ?? ""}
                      </p>
                    </>
                  ) : (
                    <>
                      <h1 className="text-lg font-black tracking-tight text-white sm:text-xl">
                        Hi, Welcome to G1ASS
                      </h1>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthModalView("signIn");
                            setAuthModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] px-4 py-1 text-xs font-extrabold text-[#09090b] shadow transition-transform active:scale-95"
                        >
                          <LogIn size={12} />
                          Sign In
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthModalView("signUp");
                            setAuthModalOpen(true);
                          }}
                          className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                        >
                          Register
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Top-right Utility Controls */}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Toggle color theme"
                  onClick={() =>
                    setTheme(currentTheme === "dark" ? "light" : "dark")
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <ThemeIcon size={16} />
                </button>
                <Link
                  href="/settings"
                  aria-label="Settings"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <Settings size={16} />
                </Link>
              </div>
            </div>

            {/* 4-Column Quick Asset Strip (SHEIN Account Bar) */}
            <div className="mt-5 grid grid-cols-4 gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
              <Link
                href="/deals"
                className="flex flex-col items-center text-center transition-opacity hover:opacity-80"
              >
                <span className="text-base font-black text-[#dfc5a4] sm:text-lg">
                  {AVAILABLE_PROMOS.length}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold text-white/75">
                  Coupons
                </span>
              </Link>
              <Link
                href="/cart"
                className="flex flex-col items-center border-l border-white/10 text-center transition-opacity hover:opacity-80"
              >
                <span className="text-base font-black text-white sm:text-lg">
                  {cartCount}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold text-white/75">
                  In Cart
                </span>
              </Link>
              <Link
                href="/wishlist"
                className="flex flex-col items-center border-l border-white/10 text-center transition-opacity hover:opacity-80"
              >
                <span className="text-base font-black text-white sm:text-lg">
                  {wishlistCount}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold text-white/75">
                  Wishlist
                </span>
              </Link>
              <Link
                href="/search"
                className="flex flex-col items-center border-l border-white/10 text-center transition-opacity hover:opacity-80"
              >
                <span className="text-base font-black text-white sm:text-lg">
                  {recentCount}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold text-white/75">
                  Viewed
                </span>
              </Link>
            </div>

            {/* Embedded G1ASS VIP Club Banner */}
            <Link
              href="/vip"
              className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#c8a97e]/40 bg-gradient-to-r from-[#c8a97e]/25 via-[#c8a97e]/15 to-[#fa5238]/20 px-4 py-3 transition-transform hover:scale-[1.01]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] text-[#09090b] shadow-sm">
                  <VipCrownIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-black uppercase tracking-wider text-[#f4dec0]">
                    G1ASS VIP Club · Silver / Gold / Platinum
                  </p>
                  <p className="truncate text-[11px] text-white/75">
                    Priority international shipping &amp; VIP promo code VIP50
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#c8a97e] px-3 py-1 text-[10px] font-black uppercase text-[#09090b]">
                Perks
                <ChevronRight size={11} />
              </span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-4 px-3 py-4 sm:px-6 md:px-8">
          {/* SHEIN 4-Status "My Orders" Panel with Real Duotone Icons */}
          <section className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] p-4 shadow-sm">
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="text-sm font-black uppercase tracking-tight text-[var(--g1-text)]">
                My Orders
              </h2>
              <Link
                href="/orders"
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[var(--g1-text-subtle)] hover:text-[#fa5238]"
              >
                View All
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {orderStatusBuckets.map((bucket) => {
                const Icon = bucket.icon;
                return (
                  <Link
                    key={bucket.label}
                    href={bucket.href}
                    className="group flex flex-col items-center gap-1.5 rounded-xl py-2 transition-colors hover:bg-[var(--g1-badge-bg)]"
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform group-hover:scale-105",
                          bucket.tint
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {bucket.count > 0 && (
                        <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#fa5238] px-1 text-[9px] font-black text-white shadow">
                          {bucket.count}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--g1-text-secondary)]">
                      {bucket.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {recentOrders.length > 0 && (
              <div className="mt-3 space-y-2 border-t border-[var(--g1-border)] pt-3">
                {recentOrders.map((order) => {
                  const statusCls =
                    STATUS_COLORS[order.orderStatus] ??
                    "bg-zinc-500/15 text-zinc-500";
                  const statusLabel =
                    STATUS_LABELS[order.orderStatus] ?? order.orderStatus;

                  return (
                    <Link
                      key={order.id}
                      href="/orders"
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-bg)]/50 px-3 py-2.5 transition-colors hover:border-[#c8a97e]/50"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-mono text-xs font-bold text-[var(--g1-text)]">
                            {order.orderId}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase",
                              statusCls
                            )}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--g1-text-subtle)]">
                          {order.submittedAt
                            ? new Date(order.submittedAt).toLocaleDateString(
                                "en-US",
                                { month: "short", day: "numeric" }
                              )
                            : "—"}
                          {" · "}
                          {order.items?.length ?? 0} item
                          {(order.items?.length ?? 0) !== 1 ? "s" : ""}
                          {" · "}
                          {(order.totalMMK ?? 0).toLocaleString()} MMK
                        </p>
                      </div>
                      <ChevronRight
                        size={15}
                        className="shrink-0 text-[var(--g1-text-faint)]"
                      />
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* SHEIN 4x2 More Services Quick Grid with Glossy App Icons */}
          <section className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-black uppercase tracking-tight text-[var(--g1-text)]">
              More Services
            </h2>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {serviceTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <Link
                    key={tile.label}
                    href={tile.href}
                    className="group flex flex-col items-center gap-1.5 rounded-xl py-2 text-center transition-colors hover:bg-[var(--g1-badge-bg)]"
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-[16px] shadow-md transition-transform group-hover:scale-105",
                          "shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.45)]",
                          tile.gradient
                        )}
                      >
                        <Icon className="h-[22px] w-[22px]" />
                      </div>
                      {tile.badge && (
                        <span className="absolute -right-1.5 -top-1 rounded-full border-2 border-[var(--g1-surface)] bg-[#09090b] px-1.5 py-0.2 text-[9px] font-black text-[#dfc5a4] shadow">
                          {tile.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-[var(--g1-text)]">
                      {tile.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Compact Account Preferences Card */}
          <section className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] shadow-sm">
            <Link
              href="/settings?section=language"
              className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c8a97e]/15 text-[#966f38] dark:text-[#dfc5a4]">
                  <Globe size={17} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[var(--g1-text)]">
                    Language &amp; Currency
                  </p>
                  <p className="text-[11px] text-[var(--g1-text-subtle)]">
                    {localeLabel} · {activeCurrency}
                  </p>
                </div>
              </div>
              <ChevronRight size={15} className="text-[var(--g1-text-faint)]" />
            </Link>

            <Link
              href="/settings?section=notifications"
              className="flex items-center justify-between gap-3 border-t border-[var(--g1-border)] px-4 py-3.5 transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300">
                  <Bell size={17} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[var(--g1-text)]">
                    Alert Preferences
                  </p>
                  <p className="text-[11px] text-[var(--g1-text-subtle)]">
                    Order status &amp; drop notifications
                  </p>
                </div>
              </div>
              <ChevronRight size={15} className="text-[var(--g1-text-faint)]" />
            </Link>

            <Link
              href="/settings?section=account"
              className="flex items-center justify-between gap-3 border-t border-[var(--g1-border)] px-4 py-3.5 transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--g1-badge-bg)] text-[var(--g1-icon)]">
                  <Settings size={17} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[var(--g1-text)]">
                    Account &amp; Security
                  </p>
                  <p className="text-[11px] text-[var(--g1-text-subtle)]">
                    Profile info, password, privacy
                  </p>
                </div>
              </div>
              <ChevronRight size={15} className="text-[var(--g1-text-faint)]" />
            </Link>

            {isLoggedIn && (
              <button
                type="button"
                onClick={() => {
                  useToastStore.getState().addToast({
                    type: "info",
                    title: "Signed Out",
                    description: "See you next time!",
                    duration: 3000,
                  });
                  setTimeout(() => signOut({ callbackUrl: "/" }), 800);
                }}
                className="flex w-full items-center justify-center gap-2 border-t border-[var(--g1-border)] bg-red-500/[0.04] py-3.5 text-sm font-bold text-red-500 transition-colors hover:bg-red-500/10"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            )}
          </section>

          {/* Shoppable "Recommended For You" Grid */}
          <section className="pt-2">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Flame size={16} className="fill-[#fa5238] text-[#fa5238]" />
                <h2 className="text-sm font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-base">
                  Recommended For You
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/cart"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--g1-text-secondary)] hover:text-[#fa5238]"
                >
                  <ShoppingBag size={12} />
                  Bag
                </Link>
                <Link
                  href="/search"
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-[#fa5238] hover:underline"
                >
                  <Eye size={12} className="mr-0.5" />
                  Explore
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
              {profilePicks.map((product, i) => (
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
