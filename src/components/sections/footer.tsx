"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { Globe, CreditCard, Shield, Truck, Mail, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/i18n/use-translation";
import { useUIStore } from "@/stores/ui-store";

const paymentMethods = ["KPay", "AYA Pay", "UAB Pay", "True Money"];

export function Footer() {
  const { t, locale } = useTranslation();
  const setLocale = useUIStore((s) => s.setLocale);

  const footerLinks = {
    shop: {
      title: t("footer.shop.title"),
      links: [
        { label: t("footer.shop.newArrivals"), href: "/search?sort=newest" },
        { label: t("footer.shop.collections"), href: "/search" },
        { label: t("footer.shop.categories"), href: "/search" },
        { label: t("footer.shop.flashDeals"), href: "/deals" },
        { label: t("footer.shop.compare"), href: "/compare" },
      ],
    },
    support: {
      title: t("footer.support.title"),
      links: [
        { label: t("footer.support.helpCenter"), href: "/help" },
        { label: t("footer.support.orderTracking"), href: "/orders" },
        { label: t("footer.support.shippingInfo"), href: "/help" },
        { label: t("footer.support.returns"), href: "/help" },
        { label: t("footer.support.contact"), href: "/contact" },
      ],
    },
    company: {
      title: t("footer.company.title"),
      links: [
        { label: t("footer.company.about"), href: "/about" },
        { label: t("footer.company.careers"), href: "/about" },
        { label: t("footer.company.press"), href: "/contact" },
        { label: t("footer.company.affiliate"), href: "/vip" },
      ],
    },
    legal: {
      title: t("footer.legal.title"),
      links: [
        { label: t("footer.legal.privacy"), href: "/privacy" },
        { label: t("footer.legal.terms"), href: "/terms" },
        { label: t("footer.legal.cookies"), href: "/privacy" },
      ],
    },
  };

  const trustBadges = [
    { icon: Shield, label: t("footer.trust.secure") },
    { icon: Truck, label: t("footer.trust.shipping") },
    { icon: CreditCard, label: t("footer.trust.payments") },
    { icon: Globe, label: t("footer.trust.languages") },
  ];
  return (
    <footer className="relative border-t border-[var(--g1-border)] bg-[var(--g1-bg-deep)]">
      {/* Trust badges */}
      <div className="border-b border-[var(--g1-border)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 py-8 md:justify-between md:px-8">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <Icon size={18} className="text-[#c8a97e]" />
              </div>
              <span className="text-xs font-medium text-[var(--g1-text-muted)]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <NewsletterSignup />

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 inline-block">
              <span className="text-2xl font-bold tracking-[0.16em] text-[var(--g1-text)]">
                G1ASS
              </span>
            </Link>
            <p className="mb-6 max-w-xs text-xs leading-relaxed text-[var(--g1-text-faint)]">
              {t("footer.tagline")}
            </p>

            {/* Language selector */}
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-2">
              <Globe size={14} className="text-[var(--g1-icon)]" />
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value)}
                aria-label="Select language"
                className="bg-transparent text-xs text-[var(--g1-text-muted)] outline-none"
              >
                <option value="en">English</option>
                <option value="mm">Myanmar</option>
                <option value="th">Thai</option>
                <option value="zh">中文</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--g1-text-muted)]">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-[var(--g1-text-faint)] transition-colors hover:text-[var(--g1-text-secondary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--g1-border)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 pb-28 pt-6 md:flex-row md:px-8 md:pb-6">
          <p className="text-[11px] text-[var(--g1-text-ghost)]">
            {t("footer.copyright")}
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2">
            <span className="mr-2 text-[10px] text-[var(--g1-text-ghost)]">{t("footer.weAccept")}</span>
            {paymentMethods.map((pm) => (
              <div
                key={pm}
                className={cn(
                  "flex h-7 items-center justify-center rounded-md border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-2.5",
                  "text-[10px] font-medium text-[var(--g1-text-faint)]"
                )}
              >
                {pm}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { t } = useTranslation();

  const validate = (e: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setErrorMsg("Email is required");
      return;
    }
    if (!validate(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email");
      return;
    }
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <div className="border-b border-[var(--g1-border)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between md:px-8">
        <div className="text-center md:text-left">
          <div className="mb-1 flex items-center justify-center gap-2 md:justify-start">
            <Mail size={16} className="text-[#c8a97e]" />
            <h3 className="text-sm font-bold text-[var(--g1-text)]">
              {t("footer.newsletter.title")}
            </h3>
          </div>
          <p className="text-xs text-[var(--g1-text-faint)]">
            {t("footer.newsletter.subtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
          <div className="relative flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder={t("footer.newsletter.placeholder")}
              className={cn(
                "w-full rounded-xl border bg-[var(--g1-input-bg)] px-4 py-3 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-all",
                status === "error"
                  ? "border-red-500/40"
                  : "border-[var(--g1-border)] focus:border-[#c8a97e]/30"
              )}
            />
            {status === "error" && (
              <p className="absolute -bottom-4 left-0 text-[9px] text-red-400">
                {errorMsg}
              </p>
            )}
          </div>
          <button
            type="submit"
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-xl px-5 py-3 text-xs font-medium transition-all",
              status === "success"
                ? "bg-green-500/10 text-green-400"
                : "bg-[#c8a97e] text-[#09090b] hover:bg-[#b89a6e]"
            )}
          >
            {status === "success" ? (
              <>
                <Check size={14} />
                {t("footer.newsletter.subscribed")}
              </>
            ) : (
              <>
                {t("footer.newsletter.subscribe")}
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
