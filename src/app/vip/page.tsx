"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Crown,
  ArrowLeft,
  Star,
  Percent,
  Truck,
  Zap,
  Gift,
  ShieldCheck,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";
import { useMemo } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useOrderStore } from "@/stores/order-store";
import { useMmkRate } from "@/lib/hooks/use-mmk-rate";

const tiers = [
  {
    name: "Silver",
    minSpend: "$500",
    color: "from-zinc-400 to-zinc-300",
    textColor: "text-zinc-300",
    borderColor: "border-zinc-500/20",
    bgColor: "bg-zinc-400/[0.06]",
    benefits: [
      { icon: Percent, text: "2% reduced margins on all products" },
      { icon: Truck, text: "Priority standard shipping" },
      { icon: Gift, text: "Birthday discount coupon" },
    ],
  },
  {
    name: "Gold",
    minSpend: "$2,000",
    color: "from-[#c8a97e] to-[#e8d5b7]",
    textColor: "text-[#c8a97e]",
    borderColor: "border-[#c8a97e]/20",
    bgColor: "bg-[#c8a97e]/[0.06]",
    featured: true,
    benefits: [
      { icon: Percent, text: "5% reduced margins on all products" },
      { icon: Truck, text: "Free express international shipping" },
      { icon: Zap, text: "Early access to flash deals (2hr head start)" },
      { icon: Gift, text: "Monthly surprise gift with orders" },
      { icon: ShieldCheck, text: "Extended 60-day return policy" },
    ],
  },
  {
    name: "Platinum",
    minSpend: "$5,000",
    color: "from-violet-300 to-fuchsia-300",
    textColor: "text-violet-300",
    borderColor: "border-violet-500/20",
    bgColor: "bg-violet-400/[0.06]",
    benefits: [
      { icon: Percent, text: "10% reduced margins on all products" },
      { icon: Truck, text: "Free priority express shipping worldwide" },
      { icon: Zap, text: "Exclusive pre-launch product access" },
      { icon: Gift, text: "Quarterly luxury gift box ($50+ value)" },
      { icon: ShieldCheck, text: "Extended 90-day return policy" },
      { icon: BadgeCheck, text: "Dedicated personal shopper via chat" },
      { icon: Star, text: "Invitation to exclusive VIP events" },
    ],
  },
];

const faq = [
  {
    q: "How do I qualify for a VIP tier?",
    a: "Your VIP tier is automatically determined by your total spending within the last 12 months. As soon as you reach the threshold, your benefits activate immediately.",
  },
  {
    q: "Can I lose my VIP status?",
    a: "VIP status is reviewed annually. If your spending falls below the tier threshold in the next 12-month period, you'll be moved to the appropriate tier. We'll always notify you 30 days in advance.",
  },
  {
    q: "How do reduced margins work?",
    a: "Instead of standard markup, VIP members get products at lower margins. This means the final price you see is already discounted — no coupon needed.",
  },
  {
    q: "Can I combine VIP benefits with flash deals?",
    a: "Yes! VIP margin reductions stack with flash deal prices, giving you the best possible price on every purchase.",
  },
];

export default function VIPPage() {
  const orders = useOrderStore((s) => s.orders);
  const { rate: mmkRate } = useMmkRate();

  const { totalSpent, currentTier, nextTier, progress, nextThreshold } = useMemo(() => {
    const vipSilverMmk = Math.ceil(500 * mmkRate);
    const vipGoldMmk = Math.ceil(2000 * mmkRate);
    const vipPlatMmk = Math.ceil(5000 * mmkRate);
    const spent = orders.reduce((sum, o) => sum + (o.totalMMK ?? 0), 0);
    let currentTier = "None";
    let nextTier = "Silver";
    let nextThreshold = vipSilverMmk;
    let progress = Math.min((spent / vipSilverMmk) * 100, 100);

    if (spent >= vipPlatMmk) {
      currentTier = "Platinum"; nextTier = "Max"; nextThreshold = vipPlatMmk;
      progress = 100;
    } else if (spent >= vipGoldMmk) {
      currentTier = "Gold"; nextTier = "Platinum"; nextThreshold = vipPlatMmk;
      progress = ((spent - vipGoldMmk) / (vipPlatMmk - vipGoldMmk)) * 100;
    } else if (spent >= vipSilverMmk) {
      currentTier = "Silver"; nextTier = "Gold"; nextThreshold = vipGoldMmk;
      progress = ((spent - vipSilverMmk) / (vipGoldMmk - vipSilverMmk)) * 100;
    }

    return { totalSpent: spent, currentTier, nextTier, progress, nextThreshold };
  }, [orders, mmkRate]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-10">
          {/* Back */}
          <button
            onClick={() => history.back()}
            className="mb-6 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c8a97e]/20 bg-gradient-to-br from-[#c8a97e]/[0.12] to-[#c8a97e]/[0.04]">
              <Crown size={28} className="text-[#c8a97e]" />
            </div>
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-[var(--g1-text)] md:text-4xl">
              VIP Membership
            </h1>
            <p className="mx-auto max-w-md text-sm text-[var(--g1-text-faint)]">
              Unlock exclusive benefits, reduced prices, and priority access.
              The more you shop, the more you save.
            </p>
          </motion.div>

          {/* Progress bar (current user) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[var(--g1-text-subtle)]">
                  Your Progress
                </span>
                {currentTier !== "None" && (
                  <span className="rounded-full bg-[#c8a97e]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c8a97e]">
                    {currentTier}
                  </span>
                )}
              </div>
              <span className="text-xs text-[var(--g1-text-faint)]">
                {totalSpent.toLocaleString()} / {nextThreshold.toLocaleString()} MMK
              </span>
            </div>
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-[var(--g1-badge-bg)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#c8a97e] to-[#e8d5b7]"
              />
            </div>
            <p className="text-xs text-[var(--g1-text-faint)]">
              {currentTier === "None"
                ? <>Start shopping to unlock <span className="font-semibold text-zinc-300">Silver</span> tier benefits</>  
                : currentTier === "Platinum"
                ? <span className="font-semibold text-violet-300">You&apos;ve reached the highest Platinum tier!</span>
                : <>{(nextThreshold - totalSpent).toLocaleString()} MMK more to reach <span className="font-semibold text-[#c8a97e]">{nextTier}</span></> 
              }
            </p>
          </motion.div>

          {/* Tier cards */}
          <div className="mb-16 grid gap-6 md:grid-cols-3">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + i * 0.1,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
                className={cn(
                  "relative rounded-3xl border p-6 transition-all",
                  tier.featured
                    ? "border-[#c8a97e]/20 bg-[#c8a97e]/[0.04] shadow-[0_0_40px_rgba(200,169,126,0.06)]"
                    : "border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#c8a97e] px-4 py-1 text-[10px] font-bold text-[#09090b]">
                    MOST POPULAR
                  </span>
                )}

                {/* Tier header */}
                <div className="mb-5 text-center">
                  <div
                    className={cn(
                      "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border",
                      tier.borderColor,
                      tier.bgColor
                    )}
                  >
                    <Crown size={22} className={tier.textColor} />
                  </div>
                  <h3
                    className={cn(
                      "text-xl font-bold",
                      tier.textColor
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--g1-text-faint)]">
                    Spend {tier.minSpend}+ in 12 months
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  {tier.benefits.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-2.5">
                      <div
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                          tier.bgColor
                        )}
                      >
                        <Icon size={12} className={tier.textColor} />
                      </div>
                      <span className="text-xs leading-relaxed text-[var(--g1-text-muted)]">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Comparison highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="mb-8 text-center text-2xl font-bold text-[var(--g1-text)]">
              Why Go VIP?
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {[
                { icon: Percent, title: "Up to 10% Off", desc: "Reduced margins on every product" },
                { icon: Truck, title: "Free Express", desc: "Priority international shipping" },
                { icon: Zap, title: "Early Access", desc: "Shop flash deals before anyone" },
                { icon: Gift, title: "Luxury Gifts", desc: "Quarterly surprise gift boxes" },
              ].map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 text-center transition-all hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                    <Icon size={18} className="text-[#c8a97e]" />
                  </div>
                  <h4 className="text-sm font-semibold text-[var(--g1-text-secondary)]">
                    {title}
                  </h4>
                  <p className="mt-1 text-[11px] text-[var(--g1-text-faint)]">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="mb-6 text-center text-xl font-bold text-[var(--g1-text)]">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-2xl space-y-3">
              {faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] transition-all open:bg-[var(--g1-card-bg-hover)]"
                >
                  <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-[var(--g1-text-secondary)] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronRight
                      size={16}
                      className="shrink-0 text-[var(--g1-text-ghost)] transition-transform group-open:rotate-90"
                    />
                  </summary>
                  <p className="px-5 pb-4 text-xs leading-relaxed text-[var(--g1-text-faint)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => (window.location.href = "/search")}
            >
              Start Shopping & Earn VIP Status
              <ChevronRight size={16} />
            </Button>
          </motion.div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
