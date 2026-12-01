"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Home,
  Search,
  Tag,
  Layers,
  Flame,
  Package,
  Globe,
  Crown,
  ChevronRight,
  Settings,
  HelpCircle,
  MapPin,
  Scale,
  User,
} from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { useEffect } from "react";
import { useTranslation } from "@/i18n/use-translation";

export function MobileDrawer() {
  const isOpen = useUIStore((s) => s.isMobileMenuOpen);
  const setOpen = useUIStore((s) => s.setMobileMenuOpen);
  const locale = useUIStore((s) => s.activeLocale);
  const setLocale = useUIStore((s) => s.setLocale);
  const { t } = useTranslation();

  const menuItems = [
    { icon: Home, label: t("common.home"), href: "/" },
    { icon: Search, label: t("common.search"), href: "/search" },
    { icon: Tag, label: t("nav.newArrivals"), href: "/search?sort=newest" },
    { icon: Layers, label: t("nav.collections"), href: "/search" },
    { icon: Flame, label: t("nav.flashDeals"), href: "/deals" },
    { icon: Package, label: t("nav.myOrders"), href: "/orders" },
    { icon: Scale, label: t("nav.compare"), href: "/compare" },
    { icon: MapPin, label: t("nav.addresses"), href: "/addresses" },
    { icon: Settings, label: t("nav.settings"), href: "/settings" },
    { icon: HelpCircle, label: t("nav.helpCenter"), href: "/help" },
  ];

  const languages = [
    { code: "en", label: "English" },
    { code: "mm", label: "မြန်မာ" },
    { code: "th", label: "Thai" },
    { code: "zh", label: "中文" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
  ];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, setOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[55] bg-[var(--g1-overlay)] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className={cn(
              "fixed left-0 top-0 z-[56] flex h-full w-[300px] flex-col",
              "border-r border-[var(--g1-border)] bg-[var(--g1-drawer-bg)] backdrop-blur-3xl"
            )}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between p-6 pb-4">
              <span className="text-lg font-bold tracking-[0.16em] text-[var(--g1-text)]">
                G1ASS
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-xl p-2 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable area */}
            <div className="flex-1 overflow-y-auto pb-6">
              {/* User greeting */}
              <div className="mx-4 mb-3 flex items-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8a97e]/10">
                  <User size={18} className="text-[#c8a97e]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--g1-text-secondary)]">{t("common.welcomeBack")}</p>
                  <p className="text-[10px] text-[var(--g1-text-faint)]">{t("nav.exploreWorld")}</p>
                </div>
              </div>

              {/* VIP banner */}
              <a
                href="/vip"
                onClick={() => setOpen(false)}
                className="mx-4 mb-4 block rounded-2xl border border-[#c8a97e]/10 bg-gradient-to-r from-[#c8a97e]/[0.08] to-transparent p-4 transition-all hover:border-[#c8a97e]/20"
              >
                <div className="flex items-center gap-2">
                  <Crown size={16} className="text-[#c8a97e]" />
                  <span className="text-xs font-semibold text-[#c8a97e]">
                    {t("nav.vipMembership")}
                  </span>
                  <ChevronRight size={12} className="ml-auto text-[#c8a97e]/50" />
                </div>
                <p className="mt-1 text-[11px] text-[var(--g1-text-faint)]">
                  {t("nav.vipDesc")}
                </p>
              </a>

              {/* Menu items */}
              <nav className="px-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[var(--g1-text-muted)] transition-all hover:bg-[var(--g1-glass-bg)] hover:text-[var(--g1-text)]"
                    >
                      <Icon size={18} />
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight size={14} className="text-[var(--g1-text-ghost)]" />
                    </a>
                  );
                })}
              </nav>

              {/* Language selector */}
              <div className="mt-4 border-t border-[var(--g1-border)] px-6 pt-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[var(--g1-text-faint)]">
                  <Globe size={14} />
                  {t("nav.language")}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLocale(lang.code)}
                      className={cn(
                        "rounded-lg px-3 py-2 text-xs transition-all",
                        locale === lang.code
                          ? "bg-[#c8a97e]/10 text-[#c8a97e] border border-[#c8a97e]/20"
                          : "text-[var(--g1-text-subtle)] hover:bg-[var(--g1-glass-bg)] hover:text-[var(--g1-text-muted)] border border-transparent"
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom */}
            <div className="shrink-0 border-t border-[var(--g1-border)] p-4 bg-[var(--g1-drawer-bg)]">
              <p className="text-[10px] text-center text-[var(--g1-text-ghost)]">
                G1ASS Store v0.1.0
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
