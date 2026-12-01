"use client";

import { motion } from "framer-motion";
import { Star, Gift, TrendingUp, Award } from "lucide-react";

interface LoyaltyPointsProps {
  points: number;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  nextTierPoints?: number;
}

export function LoyaltyPoints({ points, tier, nextTierPoints }: LoyaltyPointsProps) {
  const tierColors = {
    Bronze: "from-orange-600/20 to-orange-400/10 border-orange-500/20 text-orange-400",
    Silver: "from-gray-400/20 to-gray-300/10 border-gray-400/20 text-gray-300",
    Gold: "from-[#c8a97e]/20 to-[#c8a97e]/10 border-[#c8a97e]/20 text-[#c8a97e]",
    Platinum: "from-purple-500/20 to-purple-400/10 border-purple-500/20 text-purple-400",
  };

  const tierIcons = {
    Bronze: Award,
    Silver: Star,
    Gold: Gift,
    Platinum: TrendingUp,
  };

  const TierIcon = tierIcons[tier];
  const progress = nextTierPoints ? (points / nextTierPoints) * 100 : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border bg-gradient-to-r p-6 ${tierColors[tier]}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <TierIcon size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">
              {tier} Member
            </span>
          </div>
          <div className="text-3xl font-bold">{points.toLocaleString()}</div>
          <div className="text-xs opacity-80">Loyalty Points</div>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
          <TierIcon size={32} />
        </div>
      </div>

      {nextTierPoints && (
        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="opacity-80">Progress to next tier</span>
            <span className="font-semibold">
              {nextTierPoints - points} points to go
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-white/40"
            />
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-lg font-bold">{Math.floor(points / 100)}</div>
          <div className="text-[10px] opacity-80">Rewards Available</div>
        </div>
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-lg font-bold">5%</div>
          <div className="text-[10px] opacity-80">Cashback Rate</div>
        </div>
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-lg font-bold">12</div>
          <div className="text-[10px] opacity-80">Orders</div>
        </div>
      </div>
    </motion.div>
  );
}
