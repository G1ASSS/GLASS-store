"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  HelpCircle,
  ChevronDown,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Shield,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { useUIStore } from "@/stores/ui-store";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

const faqCategories = [
  {
    id: "orders",
    icon: Package,
    label: "Orders",
    questions: [
      {
        q: "How do I track my order?",
        a: "Go to My Orders in your profile. Each order has a live tracking timeline showing the current status, from confirmation through international shipping to local delivery.",
      },
      {
        q: "Can I cancel my order?",
        a: "Orders can be cancelled within 2 hours of placement, before they enter processing. After that, you'll need to wait for delivery and initiate a return.",
      },
      {
        q: "How long does delivery take?",
        a: "Standard international shipping takes 7-14 business days. Express shipping is 3-5 business days. Local delivery in Myanmar typically adds 1-2 business days.",
      },
    ],
  },
  {
    id: "payments",
    icon: CreditCard,
    label: "Payments",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept KBZ Pay, WavePay, CB Pay, Visa/Mastercard/JCB credit/debit cards, and PayPal. Mobile wallets are the most popular option in Myanmar.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. All transactions are encrypted with 256-bit SSL. We never store your full card details. Payment processing is handled by certified PCI-DSS compliant providers.",
      },
      {
        q: "Can I pay in installments?",
        a: "We offer installment payments through KBZ Pay and CB Pay for orders over 500,000 MMK. Choose the installment option at checkout.",
      },
    ],
  },
  {
    id: "shipping",
    icon: Truck,
    label: "Shipping",
    questions: [
      {
        q: "Do you ship internationally?",
        a: "We ship to Myanmar, Thailand, Singapore, and Malaysia. We source products internationally from the US, Japan, South Korea, and Europe.",
      },
      {
        q: "Is shipping free?",
        a: "Standard shipping is free for orders over $200 (or equivalent in local currency). Express shipping is available at an additional cost of $15.",
      },
      {
        q: "How are customs and import duties handled?",
        a: "All prices on G1ASS include estimated import duties and taxes. You won't be surprised by additional charges at delivery.",
      },
    ],
  },
  {
    id: "returns",
    icon: RotateCcw,
    label: "Returns",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day return window for most products in their original packaging. Electronics have a 14-day return window. Beauty products cannot be returned once opened.",
      },
      {
        q: "How do I initiate a return?",
        a: "Go to My Orders, select the order, and tap 'Request Return'. Our team will review your request within 24 hours and provide a prepaid return label.",
      },
      {
        q: "How long do refunds take?",
        a: "Refunds are processed within 3-5 business days after we receive and inspect the returned item. Mobile wallet refunds are typically instant; card refunds may take 5-10 business days.",
      },
    ],
  },
  {
    id: "account",
    icon: Shield,
    label: "Account & VIP",
    questions: [
      {
        q: "How does VIP membership work?",
        a: "VIP tiers are based on total spend: Silver ($500+), Gold ($2,000+), Platinum ($5,000+). Higher tiers unlock reduced margins, priority shipping, and early access to flash deals.",
      },
      {
        q: "How do I reset my password?",
        a: "Tap 'Forgot Password' on the sign-in screen. We'll send a reset link to your registered email or a verification code to your phone number.",
      },
      {
        q: "Can I delete my account?",
        a: "Yes. Go to Account Settings > Privacy > Delete Account. This action is irreversible and will remove all your data, order history, and VIP status.",
      },
    ],
  },
];

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState("orders");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const setLiveChatOpen = useUIStore((s) => s.setLiveChatOpen);

  const activeFaqs = faqCategories.find((c) => c.id === activeCategory);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => history.back()}
              className="mb-4 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                <HelpCircle size={20} className="text-[#c8a97e]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Help Center
                </h1>
                <p className="text-sm text-[var(--g1-text-faint)]">
                  Find answers to common questions
                </p>
              </div>
            </div>
          </motion.div>

          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="no-scrollbar mb-8 -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0"
          >
            {faqCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenQuestion(null);
                  }}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all",
                    activeCategory === cat.id
                      ? "border border-[#c8a97e]/20 bg-[#c8a97e]/10 text-[#c8a97e]"
                      : "border border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-subtle)] hover:border-[var(--g1-border-hover)]"
                  )}
                >
                  <Icon size={14} />
                  {cat.label}
                </button>
              );
            })}
          </motion.div>

          {/* FAQ accordion */}
          <div className="space-y-2">
            <AnimatePresence mode="wait">
              {activeFaqs?.questions.map((faq, i) => {
                const key = `${activeCategory}-${i}`;
                const isOpen = openQuestion === key;
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                  >
                    <button
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : key)
                      }
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="pr-4 text-sm font-medium text-[var(--g1-text-secondary)]">
                        {faq.q}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown
                          size={16}
                          className="shrink-0 text-[var(--g1-text-faint)]"
                        />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p className="border-t border-[var(--g1-border)] px-5 py-4 text-xs leading-relaxed text-[var(--g1-text-subtle)]">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Contact support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br from-[#c8a97e]/[0.04] to-transparent p-6 text-center"
          >
            <MessageCircle size={24} className="mx-auto mb-3 text-[#c8a97e]" />
            <h3 className="mb-1 text-sm font-bold text-[var(--g1-text)]">
              Still need help?
            </h3>
            <p className="mb-4 text-xs text-[var(--g1-text-faint)]">
              Our support team is available 24/7 via chat
            </p>
            <button
              onClick={() => setLiveChatOpen(true)}
              className="rounded-xl bg-[#c8a97e]/10 px-6 py-2.5 text-xs font-medium text-[#c8a97e] transition-colors hover:bg-[#c8a97e]/20"
            >
              Start Live Chat
            </button>
          </motion.div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
