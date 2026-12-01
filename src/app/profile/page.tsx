"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  User,
  Package,
  MapPin,
  CreditCard,
  Bell,
  Globe,
  ChevronRight,
  LogIn,
  Crown,
  Settings,
  HelpCircle,
  LogOut,
  Heart,
  ShoppingBag,
  Sparkles,
  Clock,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { useUIStore } from "@/stores/ui-store";
import { useOrderStore } from "@/stores/order-store";
import { useToastStore } from "@/stores/toast-store";
import { SUPPORTED_LOCALES } from "@/i18n/use-translation";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import Image from "next/image";


export default function ProfilePage() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;
  const user = session?.user;
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const recentCount = useRecentlyViewedStore((s) => s.items.length);
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const setAuthModalView = useUIStore((s) => s.setAuthModalView);
  const activeLocale = useUIStore((s) => s.activeLocale);
  const activeCurrency = useUIStore((s) => s.activeCurrency);
  const recentOrders = useOrderStore((s) => s.orders).slice(0, 2);
  const { theme } = useTheme();
  const localeLabel = SUPPORTED_LOCALES.find((l) => l.code === activeLocale)?.label ?? "English";

  const themeLabel = theme === "dark" ? "Dark" : theme === "light" ? "Light" : "System";
  const ThemeIcon = theme === "dark" ? Moon : Sun;

  const menuSections = [
    {
      title: "Orders",
      items: [
        {
          icon: Package,
          label: "My Orders",
          desc: "Track and manage orders",
          href: "/orders",
        },
        {
          icon: MapPin,
          label: "Addresses",
          desc: "Manage shipping addresses",
          href: "/addresses",
        },
        {
          icon: CreditCard,
          label: "Payment Methods",
          desc: "Cards and mobile banking",
          href: "/payments",
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: ThemeIcon,
          label: "Theme",
          desc: `${themeLabel} mode`,
          href: "/settings?section=appearance",
        },
        {
          icon: Bell,
          label: "Notifications",
          desc: "Push & email preferences",
          href: "/settings?section=notifications",
        },
        {
          icon: Globe,
          label: "Language & Currency",
          desc: `${localeLabel} · ${activeCurrency}`,
          href: "/settings?section=language",
        },
        {
          icon: Settings,
          label: "Account Settings",
          desc: "Privacy, security, data",
          href: "/settings?section=account",
        },
      ],
    },
    {
      title: "Help",
      items: [
        {
          icon: HelpCircle,
          label: "Help Center",
          desc: "FAQs and support",
          href: "/help",
        },
      ],
    },
  ];

  // Get user initials for avatar fallback
  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() ?? "?";

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-2xl px-4 py-6 md:px-8 md:py-10">
          {/* Profile header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="relative h-16 w-16 shrink-0 rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br from-[#c8a97e]/20 to-[#c8a97e]/5 overflow-hidden">
                  {user?.image ? (
                    <Image src={user.image} alt={user.name ?? "Avatar"} fill className="object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-lg font-bold text-[#c8a97e]">{initials}</span>
                    </div>
                  )}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[var(--g1-text)]">{user?.name ?? "G1ASS Member"}</h1>
                  <p className="text-sm text-[var(--g1-text-subtle)]">{user?.email ?? ""}</p>
                  <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#c8a97e]/10 px-2.5 py-0.5">
                    <Crown size={10} className="text-[#c8a97e]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#c8a97e]">
                      Member
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 text-center backdrop-blur-2xl">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)]">
                  <User size={36} className="text-[var(--g1-text-ghost)]" />
                </div>
                <h2 className="mb-2 text-lg font-bold text-[var(--g1-text)]">
                  Welcome to G1ASS
                </h2>
                <p className="mb-6 text-sm text-[var(--g1-text-faint)]">
                  Sign in to access orders, wishlist, and exclusive VIP perks
                </p>
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <Button variant="primary" className="min-w-[160px]" onClick={() => { setAuthModalView("signIn"); setAuthModalOpen(true); }}>
                    <LogIn size={16} />
                    Sign In
                  </Button>
                  <Button variant="secondary" className="min-w-[160px]" onClick={() => { setAuthModalView("signUp"); setAuthModalOpen(true); }}>
                    Create Account
                  </Button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            className="mb-8 grid grid-cols-3 gap-3"
          >
            {[
              {
                icon: ShoppingBag,
                label: "In Cart",
                value: cartCount,
                color: "text-blue-400 bg-blue-400/10",
                href: "/cart",
              },
              {
                icon: Heart,
                label: "Wishlist",
                value: wishlistCount,
                color: "text-red-400 bg-red-400/10",
                href: "/wishlist",
              },
              {
                icon: Sparkles,
                label: "Viewed",
                value: recentCount,
                color: "text-[#c8a97e] bg-[#c8a97e]/10",
                href: "/",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <a
                  key={stat.label}
                  href={stat.href}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)]"
                >
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", stat.color)}>
                    <Icon size={16} />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-[var(--g1-text)]">{stat.value}</p>
                    <p className="text-[9px] uppercase tracking-wider text-[var(--g1-text-faint)]">{stat.label}</p>
                  </div>
                </a>
              );
            })}
          </motion.div>

          {/* Recent Orders Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="mb-8"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-faint)]">
                Recent Orders
              </h3>
              <Link
                href="/orders"
                className="flex items-center gap-1 text-[10px] font-medium text-[#c8a97e] hover:underline"
              >
                View All <ArrowRight size={10} />
              </Link>
            </div>
            {recentOrders.length > 0 ? (
              <div className="space-y-2">
                {recentOrders.map((order) => {
                  const statusColorMap: Record<string, string> = {
                    pending: "text-yellow-400 bg-yellow-400/10",
                    confirmed: "text-blue-400 bg-blue-400/10",
                    processing: "text-purple-400 bg-purple-400/10",
                    shipped: "text-cyan-400 bg-cyan-400/10",
                    out_for_delivery: "text-orange-400 bg-orange-400/10",
                    delivered: "text-green-400 bg-green-400/10",
                    cancelled: "text-red-400 bg-red-400/10",
                  };
                  const statusLabelMap: Record<string, string> = {
                    pending: "Pending",
                    confirmed: "Confirmed",
                    processing: "Processing",
                    shipped: "Shipped",
                    out_for_delivery: "Out for Delivery",
                    delivered: "Delivered",
                    cancelled: "Cancelled",
                  };
                  const sc = statusColorMap[order.orderStatus] ?? "text-gray-400 bg-gray-400/10";
                  const sl = statusLabelMap[order.orderStatus] ?? order.orderStatus;
                  return (
                    <Link
                      key={order.id}
                      href="/orders"
                      className="flex items-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3.5 transition-all hover:border-[var(--g1-border-hover)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--g1-input-bg)]">
                        <Package size={16} className="text-[var(--g1-icon)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-mono text-[10px] font-medium text-[var(--g1-text-secondary)]">
                            {order.orderId}
                          </p>
                          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold", sc)}>
                            {sl}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[10px] text-[var(--g1-text-faint)]">
                          <Clock size={9} />
                          {order.submittedAt ? new Date(order.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—"}
                          {" · "}{order.items?.length ?? 0} item{(order.items?.length ?? 0) !== 1 ? "s" : ""}
                          {" · "}{(order.totalMMK ?? 0).toLocaleString()} MMK
                        </div>
                      </div>
                      <ChevronRight size={14} className="shrink-0 text-[var(--g1-text-ghost)]" />
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] py-8 text-center">
                <Package size={28} className="text-[var(--g1-text-ghost)]" />
                <p className="text-xs text-[var(--g1-text-faint)]">No orders placed yet</p>
                <a href="/search" className="mt-1 text-[10px] font-medium text-[#c8a97e] hover:underline">Browse Products</a>
              </div>
            )}
          </motion.div>

          {/* VIP Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-8"
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-3xl p-6",
                "bg-gradient-to-br from-[#c8a97e]/[0.12] via-white/[0.03] to-[#c8a97e]/[0.06]",
                "border border-[#c8a97e]/10"
              )}
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#c8a97e]/[0.06] blur-[40px]" />
              <div className="relative">
                <div className="mb-1 flex items-center gap-2">
                  <Crown size={16} className="text-[#c8a97e]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#c8a97e]">
                    VIP Membership
                  </span>
                </div>
                <h3 className="mb-1 text-lg font-bold text-[var(--g1-text)]">
                  Unlock Exclusive Benefits
                </h3>
                <p className="mb-4 text-xs text-[var(--g1-text-faint)]">
                  Get reduced margins, priority shipping, and early access to
                  flash deals.
                </p>
                <div className="flex gap-6 text-center">
                  {[
                    { tier: "Silver", req: "$500+" },
                    { tier: "Gold", req: "$2,000+" },
                    { tier: "Platinum", req: "$5,000+" },
                  ].map((t) => (
                    <div key={t.tier}>
                      <p className="text-xs font-semibold text-[var(--g1-text-muted)]">
                        {t.tier}
                      </p>
                      <p className="text-[10px] text-[var(--g1-text-faint)]">{t.req}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Menu sections */}
          {menuSections.map((section, si) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15 + si * 0.08,
                duration: 0.5,
              }}
              className="mb-6"
            >
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-faint)]">
                {section.title}
              </h3>
              <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                {section.items.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-[var(--g1-glass-bg)]",
                        i > 0 && "border-t border-[var(--g1-border)]"
                      )}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--g1-input-bg)]">
                        <Icon size={16} className="text-[var(--g1-icon)]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[var(--g1-text-secondary)]">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[var(--g1-text-faint)]">
                          {item.desc}
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-[var(--g1-text-ghost)]" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Sign out */}
          {isLoggedIn && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => {
                useToastStore.getState().addToast({ type: "info", title: "Signed Out", description: "See you next time!", duration: 3000 });
                setTimeout(() => signOut({ callbackUrl: "/" }), 1000);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/10 bg-red-500/5 py-3.5 text-sm font-medium text-red-400/70 transition-colors hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={16} />
              Sign Out
            </motion.button>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
