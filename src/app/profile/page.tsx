"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  LogIn,
  LogOut,
  ShoppingBag,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { ProductCard } from "@/components/ui/product-card";
import {
  OrderDeliveredAppIcon,
  OrderPendingAppIcon,
  OrderProcessingAppIcon,
  OrderShippedAppIcon,
  PrefGlobeAppIcon,
  PrefShieldAppIcon,
  ProfileAvatarAppIcon,
  ServiceAddressesAppIcon,
  ServiceCompareAppIcon,
  ServiceCouponsAppIcon,
  ServiceInboxAppIcon,
  ServicePaymentsAppIcon,
  ServiceSupportAppIcon,
  ServiceVipAppIcon,
  ServiceWishlistAppIcon,
} from "@/components/ui/profile-app-icons";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { useNotificationStore } from "@/stores/notification-store";
import { useUIStore } from "@/stores/ui-store";
import { useOrderStore } from "@/stores/order-store";
import { useToastStore } from "@/stores/toast-store";
import { AVAILABLE_PROMOS } from "@/lib/promos";
import { sampleProducts } from "@/lib/sample-data";
import { SUPPORTED_LOCALES } from "@/i18n/use-translation";
import { useSession, signOut } from "next-auth/react";
import { useMemo, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  confirmed: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  processing: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  shipped: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  out_for_delivery: "bg-[#fa5238]/15 text-[#d63b22] dark:text-[#ff7862]",
  delivered: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  cancelled: "bg-red-500/15 text-red-600 dark:text-red-400",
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
  const rawUnreadNotifs = useNotificationStore((s) => s.getUnreadCount());
  const rawOrders = useOrderStore((s) => s.orders);

  const cartCount = mounted ? rawCartCount : 0;
  const wishlistCount = mounted ? rawWishlistCount : 0;
  const recentCount = mounted ? rawRecentCount : 0;
  const unreadNotifs = mounted ? rawUnreadNotifs : 0;
  const orders = useMemo(() => (mounted ? rawOrders : []), [mounted, rawOrders]);
  const recentOrders = orders.slice(0, 2);

  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const setAuthModalView = useUIStore((s) => s.setAuthModalView);
  const rawLocale = useUIStore((s) => s.activeLocale);
  const rawCurrency = useUIStore((s) => s.activeCurrency);
  const activeLocale = mounted ? rawLocale : "en";
  const activeCurrency = mounted ? rawCurrency : "MMK";

  const localeLabel =
    SUPPORTED_LOCALES.find((l) => l.code === activeLocale)?.label ?? "English";

  const orderStatusBuckets = useMemo(
    () => [
      {
        label: "Pending",
        icon: <OrderPendingAppIcon className="h-11 w-11 shadow-sm" />,
        count: orders.filter((o) => o.orderStatus === "pending").length,
        href: "/orders",
      },
      {
        label: "Processing",
        icon: <OrderProcessingAppIcon className="h-11 w-11 shadow-sm" />,
        count: orders.filter(
          (o) =>
            o.orderStatus === "confirmed" || o.orderStatus === "processing"
        ).length,
        href: "/orders",
      },
      {
        label: "Shipped",
        icon: <OrderShippedAppIcon className="h-11 w-11 shadow-sm" />,
        count: orders.filter(
          (o) =>
            o.orderStatus === "shipped" || o.orderStatus === "out_for_delivery"
        ).length,
        href: "/orders",
      },
      {
        label: "Delivered",
        icon: <OrderDeliveredAppIcon className="h-11 w-11 shadow-sm" />,
        count: orders.filter((o) => o.orderStatus === "delivered").length,
        href: "/orders",
      },
    ],
    [orders]
  );

  const serviceTiles = useMemo(
    () => [
      {
        label: "Coupons",
        icon: <ServiceCouponsAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/deals",
        badge: `${AVAILABLE_PROMOS.length}`,
      },
      {
        label: "Addresses",
        icon: <ServiceAddressesAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/addresses",
      },
      {
        label: "Payments",
        icon: <ServicePaymentsAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/payments",
      },
      {
        label: "Wishlist",
        icon: <ServiceWishlistAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/wishlist",
        badge: wishlistCount > 0 ? `${wishlistCount}` : undefined,
      },
      {
        label: "Compare",
        icon: <ServiceCompareAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/compare",
      },
      {
        label: "VIP Club",
        icon: <ServiceVipAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/vip",
      },
      {
        label: "Inbox",
        icon: <ServiceInboxAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/notifications",
        badge: unreadNotifs > 0 ? `${unreadNotifs}` : undefined,
      },
      {
        label: "Support",
        icon: <ServiceSupportAppIcon className="h-11 w-11 shadow-sm" />,
        href: "/help",
      },
    ],
    [wishlistCount, unreadNotifs]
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
          <div className="absolute -right-24 top-32 h-80 w-80 rounded-full bg-sky-300/24 blur-[110px] dark:bg-[#7dd3fc]/12" />
          <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-rose-300/16 blur-[110px] dark:bg-[#fa5238]/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-4 px-3.5 pt-4 sm:px-6">
          {/* Top Liquid Glass Identity & Quick Stats Card */}
          <section className="ios-liquid-card rounded-[26px] p-4 sm:p-6">
            {/* Avatar + Member Details */}
            <div className="relative z-10 flex min-w-0 items-center gap-3.5">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c8a97e]/45 bg-gradient-to-br from-[#c8a97e]/20 to-black/10 shadow-[0_6px_18px_-4px_rgba(200,169,126,0.35)] dark:from-[#c8a97e]/25 dark:to-white/5">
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
                    <span className="text-lg font-black text-[#966f38] dark:text-[#ebd4b4]">
                      {initials}
                    </span>
                  ) : (
                    <ProfileAvatarAppIcon className="h-9 w-9" />
                  )}
                </div>

                <div className="min-w-0">
                  {isLoggedIn ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="truncate text-lg font-bold tracking-tight text-[var(--g1-text)] sm:text-2xl">
                          {user?.name ?? "G1ASS Member"}
                        </h1>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d4af7a] to-[#9a6f37] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-xs">
                          VIP
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[var(--g1-text-muted)]">
                        {user?.email ?? ""}
                      </p>
                    </>
                  ) : (
                    <>
                      <h1 className="text-lg font-bold tracking-tight text-[var(--g1-text)] sm:text-2xl">
                        Welcome to G1ASS
                      </h1>
                      <p className="mt-0.5 text-xs text-[var(--g1-text-muted)]">
                        Sign in to sync orders, wishlist &amp; VIP rewards
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthModalView("signIn");
                            setAuthModalOpen(true);
                          }}
                          className="ios-liquid-tab-active relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-transform active:scale-95"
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
                          className="ios-liquid-glass inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold text-[var(--g1-text)] transition-transform active:scale-95"
                        >
                          <span className="relative z-10">Register</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
            </div>

            {/* 4-Column Frosted Asset Strip */}
            <div className="relative z-10 mt-5 grid grid-cols-4 rounded-2xl border border-white/60 bg-black/[0.035] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] dark:border-white/10 dark:bg-white/[0.05] dark:shadow-none">
              <Link
                href="/deals"
                className="flex flex-col items-center py-0.5 text-center transition-opacity hover:opacity-75"
              >
                <span className="text-base font-bold tabular-nums text-[#966f38] dark:text-[#ebd4b4] sm:text-lg">
                  {AVAILABLE_PROMOS.length}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-muted)]">
                  Coupons
                </span>
              </Link>
              <Link
                href="/cart"
                className="flex flex-col items-center border-l border-black/[0.07] py-0.5 text-center transition-opacity hover:opacity-75 dark:border-white/10"
              >
                <span className="text-base font-bold tabular-nums text-[var(--g1-text)] sm:text-lg">
                  {cartCount}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-muted)]">
                  In Cart
                </span>
              </Link>
              <Link
                href="/wishlist"
                className="flex flex-col items-center border-l border-black/[0.07] py-0.5 text-center transition-opacity hover:opacity-75 dark:border-white/10"
              >
                <span className="text-base font-bold tabular-nums text-[var(--g1-text)] sm:text-lg">
                  {wishlistCount}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-muted)]">
                  Wishlist
                </span>
              </Link>
              <Link
                href="/search"
                className="flex flex-col items-center border-l border-black/[0.07] py-0.5 text-center transition-opacity hover:opacity-75 dark:border-white/10"
              >
                <span className="text-base font-bold tabular-nums text-[var(--g1-text)] sm:text-lg">
                  {recentCount}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-muted)]">
                  Viewed
                </span>
              </Link>
            </div>
          </section>

          {/* Liquid Glass VIP Club Strip */}
          <Link
            href="/vip"
            className="ios-liquid-card group block rounded-[22px] p-4 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <ServiceVipAppIcon className="h-10 w-10 shrink-0 rounded-[12px] shadow-sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--g1-text)]">
                    G1ASS VIP Club
                  </p>
                  <p className="truncate text-xs text-[var(--g1-text-muted)]">
                    Priority international shipping &amp; promo code VIP50
                  </p>
                </div>
              </div>
              <span className="ios-liquid-tab-active inline-flex shrink-0 items-center gap-0.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
                Perks
                <ChevronRight size={13} />
              </span>
            </div>
          </Link>

          {/* My Orders Liquid Glass Card */}
          <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
            <div className="relative z-10">
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="text-sm font-bold tracking-tight text-[var(--g1-text)] sm:text-base">
                  My Orders
                </h2>
                <Link
                  href="/orders"
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#966f38] hover:underline dark:text-[#dfc5a4]"
                >
                  View all
                  <ChevronRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {orderStatusBuckets.map((bucket) => (
                  <Link
                    key={bucket.label}
                    href={bucket.href}
                    className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  >
                    <div className="relative transition-transform duration-200 group-hover:scale-105">
                      {bucket.icon}
                      {bucket.count > 0 && (
                        <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#fa5238] px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white/80 dark:ring-[#121216]">
                          {bucket.count}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-[var(--g1-text-secondary)]">
                      {bucket.label}
                    </span>
                  </Link>
                ))}
              </div>

              {recentOrders.length > 0 && (
                <div className="mt-3.5 space-y-2 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.08]">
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
                        className="flex items-center justify-between gap-3 rounded-2xl border border-white/55 bg-black/[0.025] px-3.5 py-2.5 transition-colors hover:border-[#c8a97e]/45 dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-mono text-xs font-bold text-[var(--g1-text)]">
                              {order.orderId}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-bold",
                                statusCls
                              )}
                            >
                              {statusLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--g1-text-muted)]">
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
                          className="shrink-0 text-[var(--g1-text-muted)]"
                        />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Services Grid Liquid Glass Card (4x2 Real Glossy App Icons) */}
          <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
            <div className="relative z-10">
              <h2 className="mb-3 text-sm font-bold tracking-tight text-[var(--g1-text)] sm:text-base">
                Services
              </h2>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {serviceTiles.map((tile) => (
                  <Link
                    key={tile.label}
                    href={tile.href}
                    className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 text-center transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  >
                    <div className="relative transition-transform duration-200 group-hover:scale-105">
                      {tile.icon}
                      {tile.badge && (
                        <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#09090b] px-1 text-[9px] font-bold text-[#ebd4b4] shadow-sm ring-2 ring-white/80 dark:bg-white dark:text-[#09090b] dark:ring-[#121216]">
                          {tile.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-[var(--g1-text)]">
                      {tile.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Preferences Liquid Glass Card */}
          <section className="ios-liquid-card overflow-hidden rounded-[24px]">
            <div className="relative z-10 divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              <Link
                href="/settings?section=language"
                className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04] sm:px-5"
              >
                <div className="flex items-center gap-3">
                  <PrefGlobeAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--g1-text)]">
                      Language &amp; Currency
                    </p>
                    <p className="text-xs text-[var(--g1-text-muted)]">
                      {localeLabel} · {activeCurrency}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-[var(--g1-text-muted)]"
                />
              </Link>

              <Link
                href="/settings?section=notifications"
                className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04] sm:px-5"
              >
                <div className="flex items-center gap-3">
                  <ServiceInboxAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--g1-text)]">
                      Alert Preferences
                    </p>
                    <p className="text-xs text-[var(--g1-text-muted)]">
                      Order status &amp; drop notifications
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-[var(--g1-text-muted)]"
                />
              </Link>

              <Link
                href="/settings?section=account"
                className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04] sm:px-5"
              >
                <div className="flex items-center gap-3">
                  <PrefShieldAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--g1-text)]">
                      Account &amp; Security
                    </p>
                    <p className="text-xs text-[var(--g1-text-muted)]">
                      Profile details, password &amp; privacy
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-[var(--g1-text-muted)]"
                />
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
                  className="flex w-full items-center justify-center gap-2 bg-red-500/[0.05] py-3.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              )}
            </div>
          </section>

          {/* Recommended For You */}
          <section className="pt-2">
            <div className="mb-3 flex items-center justify-between px-0.5">
              <h2 className="text-sm font-bold tracking-tight text-[var(--g1-text)] sm:text-base">
                Recommended For You
              </h2>
              <div className="flex items-center gap-3.5">
                <Link
                  href="/cart"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--g1-text-secondary)] hover:text-[var(--g1-text)]"
                >
                  <ShoppingBag size={13} />
                  Bag
                </Link>
                <Link
                  href="/search"
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#966f38] hover:underline dark:text-[#dfc5a4]"
                >
                  Explore
                  <ChevronRight size={13} />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profilePicks.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
