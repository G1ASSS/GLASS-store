"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CreditCard,
  Plus,
  Trash2,
  Smartphone,
  Building,
  Wallet,
  Shield,
  Star,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

interface PaymentMethod {
  id: string;
  type: "card" | "kpay" | "wave" | "cbpay" | "paypal";
  label: string;
  detail: string;
  isDefault: boolean;
  icon: typeof CreditCard;
  color: string;
}

const initialMethods: PaymentMethod[] = [
  {
    id: "1",
    type: "kpay",
    label: "KBZ Pay",
    detail: "+95 9123 456 789",
    isDefault: true,
    icon: Smartphone,
    color: "text-blue-400 bg-blue-400/10",
  },
  {
    id: "2",
    type: "card",
    label: "Visa Card",
    detail: "•••• •••• •••• 4242",
    isDefault: false,
    icon: CreditCard,
    color: "text-[#c8a97e] bg-[#c8a97e]/10",
  },
];

const addableTypes: Array<{
  id: PaymentMethod["type"];
  label: string;
  icon: typeof CreditCard;
  desc: string;
}> = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard, desc: "Visa, Mastercard, JCB" },
  { id: "kpay", label: "KBZ Pay", icon: Smartphone, desc: "Myanmar mobile wallet" },
  { id: "wave", label: "WavePay", icon: Smartphone, desc: "Wave Money wallet" },
  { id: "cbpay", label: "CB Pay", icon: Building, desc: "CB Bank mobile banking" },
  { id: "paypal", label: "PayPal", icon: Wallet, desc: "International payments" },
];

export default function PaymentsPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>(initialMethods);
  const [showAdd, setShowAdd] = useState(false);

  const setDefault = (id: string) => {
    setMethods(methods.map((m) => ({ ...m, isDefault: m.id === id })));
  };

  const removeMethod = (id: string) => {
    setMethods(methods.filter((m) => m.id !== id));
  };

  const addMethod = (type: typeof addableTypes[number]) => {
    const newMethod: PaymentMethod = {
      id: crypto.randomUUID(),
      type: type.id,
      label: type.label,
      detail: type.id === "card" ? "•••• •••• •••• ****" : "Not linked",
      isDefault: methods.length === 0,
      icon: type.icon,
      color: "text-purple-400 bg-purple-400/10",
    };
    setMethods([...methods, newMethod]);
    setShowAdd(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-2xl px-4 py-6 md:px-8 md:py-10">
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
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                  <CreditCard size={20} className="text-[#c8a97e]" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Payment Methods
                </h1>
              </div>
              <button
                onClick={() => setShowAdd(!showAdd)}
                className="flex items-center gap-2 rounded-xl bg-[#c8a97e] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#b8997e]"
              >
                <Plus size={16} />
                Add New
              </button>
            </div>
          </motion.div>

          {/* Add Payment Method Panel */}
          <AnimatePresence>
            {showAdd && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 overflow-hidden rounded-2xl border border-[#c8a97e]/20 bg-[var(--g1-card-bg)] p-5"
              >
                <h3 className="mb-4 text-sm font-semibold text-[var(--g1-text)]">
                  Select Payment Type
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {addableTypes.map((type) => {
                    const Icon = type.icon;
                    const alreadyAdded = methods.some((m) => m.type === type.id);
                    return (
                      <button
                        key={type.id}
                        onClick={() => !alreadyAdded && addMethod(type)}
                        disabled={alreadyAdded}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                          alreadyAdded
                            ? "cursor-not-allowed border-[var(--g1-border)] opacity-40"
                            : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] hover:border-[#c8a97e]/30 hover:bg-[#c8a97e]/5"
                        }`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--g1-badge-bg)]">
                          <Icon size={18} className="text-[var(--g1-text-subtle)]" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[var(--g1-text)]">
                            {type.label}
                          </div>
                          <div className="text-xs text-[var(--g1-text-subtle)]">
                            {alreadyAdded ? "Already added" : type.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved Methods */}
          <div className="space-y-3">
            {methods.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] py-16"
              >
                <CreditCard size={40} className="mb-4 text-[var(--g1-text-ghost)]" />
                <p className="mb-1 text-sm font-semibold text-[var(--g1-text)]">
                  No payment methods saved
                </p>
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  Add a payment method to speed up checkout
                </p>
              </motion.div>
            ) : (
              methods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.div
                    key={method.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className={`flex items-center gap-4 rounded-2xl border p-5 transition-all ${
                      method.isDefault
                        ? "border-[#c8a97e]/30 bg-[#c8a97e]/[0.04]"
                        : "border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                    }`}
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${method.color}`}>
                      <Icon size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[var(--g1-text)]">{method.label}</p>
                        {method.isDefault && (
                          <span className="rounded-full bg-[#c8a97e]/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#c8a97e]">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--g1-text-subtle)]">{method.detail}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!method.isDefault && (
                        <button
                          onClick={() => setDefault(method.id)}
                          className="flex items-center gap-1.5 rounded-lg border border-[var(--g1-border)] px-3 py-1.5 text-xs font-medium text-[var(--g1-text-subtle)] transition-all hover:bg-[var(--g1-badge-bg)]"
                        >
                          <Star size={12} />
                          Set Default
                        </button>
                      )}
                      <button
                        onClick={() => removeMethod(method.id)}
                        className="rounded-lg p-2 text-[var(--g1-text-subtle)] transition-all hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
          >
            <Shield size={18} className="mt-0.5 shrink-0 text-green-400" />
            <div>
              <p className="text-sm font-medium text-[var(--g1-text)]">
                Your payment info is secure
              </p>
              <p className="text-xs text-[var(--g1-text-subtle)]">
                All payment details are encrypted using 256-bit SSL. We never store full card numbers.
              </p>
            </div>
          </motion.div>
        </div>
        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
