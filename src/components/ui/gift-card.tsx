"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const giftCardAmounts = [50, 100, 200, 500, 1000];

export function GiftCardSelector() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");

  const handlePurchase = () => {
    const amount = selectedAmount || Number(customAmount);
    console.log("Purchasing gift card:", { amount, recipientEmail, message });
    // Handle purchase logic
  };

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#c8a97e]/20 to-[#c8a97e]/10">
          <Gift size={24} className="text-[#c8a97e]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--g1-text)]">Gift Card</h2>
          <p className="text-sm text-[var(--g1-text-subtle)]">
            Give the gift of choice
          </p>
        </div>
      </div>

      {/* Amount Selection */}
      <div className="mb-6">
        <label className="mb-3 block text-sm font-semibold text-[var(--g1-text)]">
          Select Amount
        </label>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-5">
          {giftCardAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setSelectedAmount(amount);
                setCustomAmount("");
              }}
              className={cn(
                "rounded-lg border p-3 text-center transition-all",
                selectedAmount === amount
                  ? "border-[#c8a97e] bg-[#c8a97e] text-white shadow-lg"
                  : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
              )}
            >
              <div className="text-lg font-bold">${amount}</div>
            </button>
          ))}
        </div>

        <div className="mt-3">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
            }}
            placeholder="Custom amount"
            className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
          />
        </div>
      </div>

      {/* Recipient Email */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold text-[var(--g1-text)]">
          Recipient Email
        </label>
        <input
          type="email"
          value={recipientEmail}
          onChange={(e) => setRecipientEmail(e.target.value)}
          placeholder="recipient@example.com"
          className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
        />
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-semibold text-[var(--g1-text)]">
          Personal Message (Optional)
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Add a personal message..."
          rows={3}
          className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
        />
      </div>

      {/* Purchase Button */}
      <button
        onClick={handlePurchase}
        disabled={!recipientEmail || (!selectedAmount && !customAmount)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8a97e] px-6 py-3 font-semibold text-white transition-all hover:bg-[#b8997e] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Gift size={18} />
        Purchase Gift Card
      </button>
    </div>
  );
}
