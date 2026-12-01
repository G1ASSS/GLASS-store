"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NotificationBell } from "@/components/ui/notification-dropdown";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useCartStore } from "@/stores/cart-store";
import { useUIStore } from "@/stores/ui-store";
import { useTranslation } from "@/i18n/use-translation";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const router = useRouter();
  const rawCartCount = useCartStore((s) => s.getItemCount());
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cartCount = mounted ? rawCartCount : 0;
  const setDrawerOpen = useUIStore((s) => s.setMobileMenuOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const { t } = useTranslation();

  const desktopNav = [
    { label: t("nav.newArrivals"), href: "/search?sortBy=newest" },
    { label: t("nav.collections"), href: "/collections" },
    { label: t("nav.categories"), href: "/search" },
    { label: t("nav.deals"), href: "/deals" },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
        isScrolled
          ? "bg-[var(--g1-nav-bg)] backdrop-blur-[40px] backdrop-saturate-[180%] border-b border-[var(--g1-border)] shadow-[var(--g1-shadow-nav)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        {/* Left: Menu (mobile) + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="rounded-xl p-2 text-[var(--g1-icon)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-icon-hover)] md:hidden"
          >
            <Menu size={20} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-[0.16em] text-[var(--g1-text)]">
              G1ASS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--g1-text-faint)]">
              Store
            </span>
          </Link>
        </div>

        {/* Center: Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {desktopNav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-xl px-4 py-2 text-sm font-medium text-[var(--g1-text-muted)] transition-all duration-300 hover:bg-[var(--g1-glass-bg)] hover:text-[var(--g1-text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <div className="hidden md:block">
            <NotificationBell />
          </div>
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="rounded-xl p-2.5 text-[var(--g1-icon)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-icon-hover)]"
          >
            <Search size={18} className="scale-110" />
          </button>
          <button
            onClick={() => router.push("/cart")}
            aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
            className="relative rounded-xl p-2.5 text-[var(--g1-icon)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-icon-hover)]"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c8a97e] px-1 text-[9px] font-bold text-[#09090b]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#c8a97e]" />
            )}
          </button>
          <button
            onClick={() => router.push("/profile")}
            aria-label="Profile"
            className="hidden rounded-xl p-2.5 text-[var(--g1-icon)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-icon-hover)] md:block"
          >
            <User size={18} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
