import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/postgres";
import { requireAdmin } from "@/lib/auth-guards";

const STORE_CONFIG_KEY = "ADMIN_STORE_SETTINGS";

export async function GET() {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    const [rateSetting, configSetting] = await Promise.all([
      prisma.storeSetting.findUnique({
        where: { key: "MANUAL_THB_MMK_RATE" },
      }),
      prisma.storeSetting.findUnique({
        where: { key: STORE_CONFIG_KEY },
      }),
    ]);

    const rate = rateSetting ? Number(rateSetting.value) : 95;
    let config: Record<string, unknown> | null = null;
    if (configSetting?.value) {
      try {
        config = JSON.parse(configSetting.value) as Record<string, unknown>;
      } catch {
        config = null;
      }
    }

    return NextResponse.json({ rate, config });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load settings" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    const body = (await request.json()) as {
      rate?: unknown;
      config?: unknown;
    };

    let updatedRate: number | undefined;

    if (body.rate !== undefined) {
      if (typeof body.rate !== "number" || !Number.isFinite(body.rate) || body.rate <= 0) {
        return NextResponse.json({ error: "Invalid rate" }, { status: 400 });
      }
      const updated = await prisma.storeSetting.upsert({
        where: { key: "MANUAL_THB_MMK_RATE" },
        update: { value: String(body.rate) },
        create: { key: "MANUAL_THB_MMK_RATE", value: String(body.rate) },
      });
      updatedRate = Number(updated.value);
    }

    if (body.config !== undefined) {
      if (typeof body.config !== "object" || body.config === null) {
        return NextResponse.json({ error: "Invalid settings config" }, { status: 400 });
      }
      await prisma.storeSetting.upsert({
        where: { key: STORE_CONFIG_KEY },
        update: { value: JSON.stringify(body.config) },
        create: { key: STORE_CONFIG_KEY, value: JSON.stringify(body.config) },
      });
    }

    if (body.rate === undefined && body.config === undefined) {
      return NextResponse.json({ error: "No settings provided" }, { status: 400 });
    }

    return NextResponse.json({ success: true, ...(updatedRate !== undefined ? { rate: updatedRate } : {}) });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
