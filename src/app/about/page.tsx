"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Globe,
  Sparkles,
  Shield,
  Truck,
  Heart,
  Zap,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

const values = [
  {
    icon: Globe,
    title: "Global Curation",
    desc: "We source the world's finest products from Japan, South Korea, Europe, and the US — delivering them directly to Southeast Asia.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Discovery",
    desc: "Our recommendation engine learns your taste, surfacing products you'll love before you even search for them.",
  },
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    desc: "Every product is verified authentic. We work only with authorized distributors and brands.",
  },
  {
    icon: Truck,
    title: "Seamless Delivery",
    desc: "Customs, duties, and local delivery — we handle everything so your order arrives hassle-free.",
  },
  {
    icon: Heart,
    title: "Customer First",
    desc: "24/7 support, easy returns, and a VIP program that rewards your loyalty with exclusive perks.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Express international shipping in 3-5 days. Standard delivery in 7-14 days with full tracking.",
  },
];

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "12K+", label: "Products" },
  { value: "25+", label: "Countries Sourced" },
  { value: "99.2%", label: "Satisfaction Rate" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-[var(--g1-bg)] pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[#c8a97e]/[0.04] blur-[100px]" />
          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#7dd3fc]/[0.03] blur-[100px]" />

          <div className="relative mx-auto max-w-3xl px-4 text-center md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <button
                onClick={() => history.back()}
                className="mx-auto mb-8 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
              >
                <ArrowLeft size={16} />
                Back
              </button>

              <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.16em] text-[#c8a97e]">
                Our Story
              </span>
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-[var(--g1-text)] md:text-6xl">
                Luxury Without{" "}
                <span className="text-gradient-gold">Borders</span>
              </h1>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--g1-text-subtle)] md:text-lg">
                G1ASS was born from a simple belief: everyone deserves access to
                the world&apos;s best products, regardless of geography. We bridge the
                gap between global luxury brands and Southeast Asian shoppers.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
          <div className="mx-auto grid max-w-5xl grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={cn(
                  "flex flex-col items-center py-8",
                  i < stats.length - 1 && "border-r border-[var(--g1-border)]",
                  i === 1 && "border-r-0 md:border-r",
                  i < 2 && "border-b border-[var(--g1-border)] md:border-b-0"
                )}
              >
                <span className="text-2xl font-bold text-[#c8a97e] md:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] text-[var(--g1-text-faint)]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <span className="mb-3 block text-xs font-medium uppercase tracking-[0.16em] text-[#c8a97e]">
                Our Mission
              </span>
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                Making Global Luxury Accessible
              </h2>
              <p className="text-sm leading-relaxed text-[var(--g1-text-subtle)]">
                We leverage AI and smart logistics to eliminate the pain of
                cross-border shopping. No hidden fees, no customs surprises, no
                weeks of uncertain waiting. Just the products you love, delivered
                with care.
              </p>
            </motion.div>

            {/* Values grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 transition-all hover:border-[var(--g1-border-hover)]"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                      <Icon size={16} className="text-[#c8a97e]" />
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-[var(--g1-text-secondary)]">
                      {v.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-[var(--g1-text-faint)]">
                      {v.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 md:pb-32">
          <div className="mx-auto max-w-lg px-4 text-center md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-[var(--g1-border)] bg-gradient-to-br from-[#c8a97e]/[0.06] via-transparent to-[#7dd3fc]/[0.03] p-8 backdrop-blur-2xl"
            >
              <h2 className="mb-2 text-xl font-bold text-[var(--g1-text)] md:text-2xl">
                Ready to shop global?
              </h2>
              <p className="mb-6 text-xs text-[var(--g1-text-faint)]">
                Join 50,000+ customers who trust G1ASS for luxury cross-border shopping.
              </p>
              <a
                href="/search"
                className="inline-flex items-center gap-2 rounded-xl bg-[#c8a97e] px-6 py-3 text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#dfc5a4]"
              >
                <Sparkles size={16} />
                Explore Products
              </a>
            </motion.div>
          </div>
        </section>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
