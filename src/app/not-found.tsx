"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Home, Search, ShoppingBag, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--g1-bg)] pt-16">
        {/* Background glows */}
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a97e]/[0.03] blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[300px] w-[400px] rounded-full bg-[#7dd3fc]/[0.02] blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-lg px-4 text-center">
          {/* 404 number */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mb-2 text-[120px] font-bold leading-none tracking-tighter md:text-[180px]">
              <span className="bg-gradient-to-b from-[var(--g1-text)] via-[var(--g1-text-subtle)] to-[var(--g1-text-ghost)] bg-clip-text text-transparent">
                4
              </span>
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#c8a97e] via-[#dfc5a4] to-[#c8a97e] bg-clip-text text-transparent">
                  0
                </span>
                <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#c8a97e]/10 to-transparent blur-3xl" />
              </span>
              <span className="bg-gradient-to-b from-[var(--g1-text)] via-[var(--g1-text-subtle)] to-[var(--g1-text-ghost)] bg-clip-text text-transparent">
                4
              </span>
            </h1>
          </motion.div>

          {/* Glass card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 backdrop-blur-2xl"
          >
            <h2 className="mb-2 text-xl font-bold text-[var(--g1-text)]">
              Page Not Found
            </h2>
            <p className="mb-8 text-sm text-[var(--g1-text-faint)]">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back on track.
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                variant="primary"
                onClick={() => (window.location.href = "/")}
                className="min-w-[140px]"
              >
                <Home size={16} />
                Go Home
              </Button>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "/search")}
                className="min-w-[140px]"
              >
                <Search size={16} />
                Browse Store
              </Button>
            </div>

            {/* Quick links */}
            <div className="mt-6 border-t border-[var(--g1-border)] pt-5">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-ghost)]">
                Popular Destinations
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { href: "/deals", label: "Deals", icon: ShoppingBag },
                  { href: "/collections", label: "Collections", icon: ShoppingBag },
                  { href: "/help", label: "Help Center", icon: HelpCircle },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-1.5 text-[11px] font-medium text-[var(--g1-text-subtle)] transition-all hover:border-[#c8a97e]/30 hover:text-[#c8a97e]"
                  >
                    <link.icon size={12} />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Decorative glass orbs */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-16 top-8 h-24 w-24 rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)] opacity-40 backdrop-blur-xl"
          />
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-12 bottom-0 h-16 w-16 rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)] opacity-30 backdrop-blur-xl"
          />
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
