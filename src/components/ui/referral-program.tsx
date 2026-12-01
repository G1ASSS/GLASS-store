"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Copy, Check, Gift, Share2 } from "lucide-react";

interface ReferralProgramProps {
  referralCode: string;
  referralsCount: number;
  earnedRewards: number;
}

export function ReferralProgram({
  referralCode,
  referralsCount,
  earnedRewards,
}: ReferralProgramProps) {
  const [copied, setCopied] = useState(false);

  const referralUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/ref/${referralCode}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      name: "WhatsApp",
      action: () => window.open(`https://wa.me/?text=Join G1ASS Store and get $10 off! ${referralUrl}`, '_blank'),
    },
    {
      name: "Facebook",
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${referralUrl}`, '_blank'),
    },
    {
      name: "Twitter",
      action: () => window.open(`https://twitter.com/intent/tweet?text=Join G1ASS Store and get $10 off!&url=${referralUrl}`, '_blank'),
    },
  ];

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20">
          <Users size={24} className="text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--g1-text)]">
            Refer & Earn
          </h2>
          <p className="text-sm text-[var(--g1-text-subtle)]">
            Give $10, Get $10
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 text-center">
          <div className="mb-1 text-2xl font-bold text-[var(--g1-text)]">
            {referralsCount}
          </div>
          <div className="text-xs text-[var(--g1-text-subtle)]">
            Friends Referred
          </div>
        </div>
        <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 text-center">
          <div className="mb-1 text-2xl font-bold text-purple-400">
            ${earnedRewards}
          </div>
          <div className="text-xs text-[var(--g1-text-subtle)]">
            Rewards Earned
          </div>
        </div>
      </div>

      {/* Referral Code */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold text-[var(--g1-text)]">
          Your Referral Link
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={referralUrl}
            readOnly
            className="flex-1 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none"
          />
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Share Buttons */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-semibold text-[var(--g1-text)]">
          Share via
        </label>
        <div className="flex gap-2">
          {shareOptions.map((option) => (
            <button
              key={option.name}
              onClick={option.action}
              className="flex-1 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
            >
              {option.name}
            </button>
          ))}
        </div>
      </div>

      {/* How it Works */}
      <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--g1-text)]">
          <Gift size={16} />
          How It Works
        </h3>
        <ol className="space-y-2 text-xs text-[var(--g1-text-subtle)]">
          <li className="flex gap-2">
            <span className="font-semibold">1.</span>
            <span>Share your unique referral link with friends</span>
          </li>
          <li className="flex gap-2">
            <span className="font-semibold">2.</span>
            <span>They get $10 off their first purchase</span>
          </li>
          <li className="flex gap-2">
            <span className="font-semibold">3.</span>
            <span>You earn $10 credit when they make a purchase</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
