"use client";

import { useEffect, useState } from "react";

let cachedRate: number | null = null;
let cacheTime = 0;
const CACHE_TTL = 60 * 1000;
const FALLBACK_MMK_RATE = 2100;

export async function getLiveMmkRate(): Promise<number> {
  const now = Date.now();
  if (cachedRate && now - cacheTime < CACHE_TTL) {
    return cachedRate;
  }

  try {
    const res = await fetch("/api/currency/rate");
    if (!res.ok) throw new Error("Rate fetch failed");
    const data = (await res.json()) as { rates?: { MMK?: number } };
    if (typeof data.rates?.MMK === "number" && data.rates.MMK > 0) {
      cachedRate = data.rates.MMK;
      cacheTime = now;
      return cachedRate;
    }
  } catch {
    // Use fallback
  }
  return cachedRate ?? FALLBACK_MMK_RATE;
}

export function useMmkRate() {
  const [rate, setRate] = useState<number>(FALLBACK_MMK_RATE);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    getLiveMmkRate().then((r) => {
      if (!active) return;
      setRate(r);
      setIsLive(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return { rate, isLive };
}
