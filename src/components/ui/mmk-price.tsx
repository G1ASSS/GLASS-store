"use client";

import { TrendingUp } from "lucide-react";
import { useMmkRate } from "@/lib/hooks/use-mmk-rate";

interface MmkPriceProps {
  priceUSD: number;
  className?: string;
  showRate?: boolean;
  compact?: boolean;
}

export function MmkPrice({ priceUSD, className, showRate = false, compact = false }: MmkPriceProps) {
  const { rate, isLive } = useMmkRate();

  const mmkPrice = Math.ceil(priceUSD * rate);
  const formatted = mmkPrice.toLocaleString("en-US");

  if (compact) {
    return (
      <span className={className}>
        <span className="font-bold text-[var(--g1-text)]">K {formatted}</span>
        {isLive && (
          <span className="ml-1 inline-flex items-center gap-0.5 text-[9px] text-emerald-400/70 font-normal">
            <TrendingUp size={8} />
            live
          </span>
        )}
      </span>
    );
  }

  return (
    <div className={className}>
      <p className="text-sm font-bold text-[var(--g1-text)]">
        K {formatted} <span className="text-[10px] font-normal text-[var(--g1-text-faint)]">MMK</span>
      </p>
      {showRate && (
        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[var(--g1-text-ghost)]">
          {isLive ? (
            <><TrendingUp size={9} className="text-emerald-400" /> Live: 1 USD = K {rate.toLocaleString()}</>
          ) : (
            <>Est: 1 USD = K {rate.toLocaleString()}</>
          )}
        </p>
      )}
    </div>
  );
}
