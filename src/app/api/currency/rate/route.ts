import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/postgres";

export const dynamic = "force-dynamic";
// Cache for 1 min on Vercel edge to allow manual rate updates
export const revalidate = 60;

export async function GET() {
  try {
    // Free exchange rate API - no key needed
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD", {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error("Exchange rate API failed");

    const data = await res.json();
    const myrRate = data.rates?.MYR;
    const thbRate = data.rates?.THB || 35.5;
    const sgdRate = data.rates?.SGD;

    // Check if we have a manual THB -> MMK rate override in DB
    let manualThbToMmkRate = 95; // Default fallback
    try {
      const dbSetting = await prisma.storeSetting.findUnique({
        where: { key: "MANUAL_THB_MMK_RATE" },
      });
      if (dbSetting) {
        manualThbToMmkRate = Number(dbSetting.value);
      }
    } catch (dbErr) {
      console.error("Failed to fetch manual rate from DB:", dbErr);
    }

    // New logic: USD to MMK = (USD to THB) * (THB to MMK manual rate)
    const mmkRate = thbRate * manualThbToMmkRate;

    return NextResponse.json({
      base: "USD",
      rates: {
        MMK: mmkRate,
        MYR: myrRate || 4.7,
        THB: thbRate || 35.5,
        SGD: sgdRate || 1.35,
        USD: 1,
      },
      updatedAt: data.date,
    });
  } catch {
    // Fallback rates if API fails
    let manualThbToMmkRate = 95;
    try {
      const dbSetting = await prisma.storeSetting.findUnique({
        where: { key: "MANUAL_THB_MMK_RATE" },
      });
      if (dbSetting) {
        manualThbToMmkRate = Number(dbSetting.value);
      }
    } catch {
      // ignore DB fallback failure
    }

    const thbRate = 35.5; // fallback USD to THB
    const mmkRate = thbRate * manualThbToMmkRate;

    return NextResponse.json({
      base: "USD",
      rates: {
        MMK: mmkRate,
        MYR: 4.7,
        THB: thbRate,
        SGD: 1.35,
        USD: 1,
      },
      updatedAt: null,
      fallback: true,
    });
  }
}
