"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowLeft,
  Flame,
  Zap,
  Tag,
  Clock,
  Star,
  ArrowRight,
  Percent,
  Gift,
} from "lucide-react";
import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { formatPrice } from "@/lib/sample-data";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useToastStore } from "@/stores/toast-store";
import { AVAILABLE_PROMOS } from "@/lib/promos";

const promoStyleByCode: Record<string, { icon: typeof Gift; color: string }> = {
  WELCOME10: {
    icon: Gift,
    color: "from-green-500/10 to-green-500/5 border-green-500/20 text-green-400",
  },
  GLASS20: {
    icon: Percent,
    color: "from-blue-500/10 to-blue-500/5 border-blue-500/20 text-blue-400",
  },
  FREESHIP: {
    icon: Tag,
    color: "from-purple-500/10 to-purple-500/5 border-purple-500/20 text-purple-400",
  },
  VIP50: {
    icon: Star,
    color: "from-[#c8a97e]/10 to-[#c8a97e]/5 border-[#c8a97e]/20 text-[#c8a97e]",
  },
};

const promoCodes = AVAILABLE_PROMOS.map((promo) => ({
  code: promo.code,
  discount:
    promo.type === "percent"
      ? `${promo.value}% Off`
      : promo.code === "FREESHIP"
      ? "Free Shipping"
      : `$${promo.value} Off`,
  desc: promo.description,
  minSpend: `$${promo.minOrder}`,
  icon: promoStyleByCode[promo.code]?.icon ?? Tag,
  color:
    promoStyleByCode[promo.code]?.color ??
    "from-[#c8a97e]/10 to-[#c8a97e]/5 border-[#c8a97e]/20 text-[#c8a97e]",
}));

const categories = [
  { label: "Electronics", discount: "Up to 30% off", count: 24 },
  { label: "Fashion", discount: "Up to 40% off", count: 18 },
  { label: "Beauty", discount: "Up to 25% off", count: 32 },
  { label: "Home", discount: "Up to 20% off", count: 15 },
];

export default function DealsPage() {
  const addToast = useToastStore((s) => s.addToast);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [flashEndDate] = useState(() => new Date(Date.now() + 24 * 60 * 60 * 1000));
  const { data: products = [] } = useCatalog({ inStock: true, limit: 4 });
  const flashDeals = products;

  const handleCopyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast({ type: "success", title: `Code "${code}" copied!`, description: "Paste it at checkout" });
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => history.back()}
              className="mb-6 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10">
                <Flame size={20} className="text-red-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Deals & Promotions
                </h1>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  Limited-time offers on premium products
                </p>
              </div>
            </div>
          </motion.div>

          {/* Flash Sale Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10 overflow-hidden rounded-3xl border border-red-500/10 bg-gradient-to-br from-red-500/[0.06] via-transparent to-orange-500/[0.04] p-6 md:p-8"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Zap size={16} className="text-red-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                    Flash Sale
                  </span>
                </div>
                <h2 className="mb-1 text-xl font-bold text-[var(--g1-text)] md:text-2xl">
                  Up to 50% Off Select Items
                </h2>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  Hurry — these prices won&apos;t last forever
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={14} className="text-red-400" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                  Ends in
                </span>
                <CountdownTimer targetDate={flashEndDate} />
              </div>
            </div>
          </motion.div>

          {/* Flash Deal Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-12"
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-faint)]">
              Flash Deal Products
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {flashDeals.map((product, i) => (
                <motion.a
                  key={product.id}
                  href={`/product/${product.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all hover:border-[var(--g1-border-hover)]"
                >
                  <div className={cn("relative mb-3 aspect-square rounded-xl bg-gradient-to-br", getCategoryGradient(product.category))}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                        <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                      ) : product.images?.[0] ? (
                        <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="text-lg font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                      )}
                    </div>
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-bold text-white">
                      -30%
                    </span>
                  </div>
                  <p className="text-[9px] uppercase tracking-wider text-[#c8a97e]">
                    {product.brand}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)]">
                    {product.title}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-[var(--g1-text)]">
                      {formatPrice(Math.round((product.localPrice ?? 0) * 0.7), product.localCurrency)}
                    </span>
                    <span className="text-[10px] text-[var(--g1-text-faint)] line-through">
                      {formatPrice(product.localPrice ?? 0, product.localCurrency)}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Promo Codes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-faint)]">
              Promo Codes
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {promoCodes.map((promo, i) => {
                const Icon = promo.icon;
                return (
                  <motion.div
                    key={promo.code}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={cn(
                      "flex items-center gap-4 rounded-2xl border bg-gradient-to-r p-4",
                      promo.color
                    )}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold">{promo.discount}</p>
                      <p className="text-[10px] text-[var(--g1-text-faint)]">
                        {promo.desc} · Min. {promo.minSpend}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopyCode(promo.code)}
                      className="shrink-0 rounded-lg border border-current/20 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold tracking-wider transition-all hover:bg-white/[0.08]"
                    >
                      {copiedCode === promo.code ? "Copied!" : promo.code}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Category Deals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-faint)]">
              Deals by Category
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {categories.map((cat, i) => (
                <motion.a
                  key={cat.label}
                  href="/search"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 text-center transition-all hover:border-[var(--g1-border-hover)]"
                >
                  <p className="text-sm font-semibold text-[var(--g1-text-secondary)] group-hover:text-[var(--g1-text)]">
                    {cat.label}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#c8a97e]">
                    {cat.discount}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--g1-text-faint)]">
                    {cat.count} products
                  </p>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => (window.location.href = "/search")}
            >
              Browse All Products
              <ArrowRight size={16} />
            </Button>
          </motion.div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
