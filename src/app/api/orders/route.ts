import { NextResponse } from "next/server";
import {
  listAllOrders,
  listOrdersByUser,
} from "@/lib/repositories/order-repository";
import { requireSession } from "@/lib/auth-guards";
import { isAdminEmail } from "@/lib/admin-config";

export async function GET(request: Request) {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const { session } = authResult;

    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");
    const requestedUserId = searchParams.get("userId");
    const limitParam = Number(searchParams.get("limit") || "20");
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 100) : 20;

    if (scope === "all") {
      if (!isAdminEmail(session.user.email)) {
        return NextResponse.json({ error: "Admin access required" }, { status: 403 });
      }
      const orders = await listAllOrders(limit);
      return NextResponse.json({ orders, count: orders.length });
    }

    const userId = requestedUserId || session.user.id;
    if (userId !== session.user.id && !isAdminEmail(session.user.email)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const orders = await listOrdersByUser(userId, limit);
    return NextResponse.json({ orders, count: orders.length });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to load orders",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
