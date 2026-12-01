import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/postgres";
import { updateOrderStatus, updatePaymentStatus } from "@/lib/repositories/order-repository";
import { requireAdmin, requireSession } from "@/lib/auth-guards";
import { isAdminEmail } from "@/lib/admin-config";
import type { OrderStatus, PaymentStatus } from "@/types/order";

const VALID_ORDER_STATUSES: ReadonlySet<OrderStatus> = new Set([
  "pending",
  "confirmed",
  "processing",
  "shipped_international",
  "at_warehouse",
  "shipped_local",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "refunded",
]);

const VALID_PAYMENT_STATUSES: ReadonlySet<PaymentStatus> = new Set([
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const { session } = authResult;

    const { id } = await params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        trackingEvents: {
          orderBy: { timestamp: "desc" },
        },
        shippingAddress: true,
        transactions: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.userId !== session.user.id && !isAdminEmail(session.user.email)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch order",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    const { id } = await params;
    const body = (await request.json()) as {
      status?: string;
      note?: string;
      paymentStatus?: string;
    };

    if (body.status) {
      if (!VALID_ORDER_STATUSES.has(body.status as OrderStatus)) {
        return NextResponse.json({ error: "Invalid order status" }, { status: 400 });
      }
      const order = await updateOrderStatus(
        id,
        body.status as OrderStatus,
        body.note
      );
      return NextResponse.json({ order });
    }

    if (body.paymentStatus) {
      if (!VALID_PAYMENT_STATUSES.has(body.paymentStatus as PaymentStatus)) {
        return NextResponse.json({ error: "Invalid payment status" }, { status: 400 });
      }
      const order = await updatePaymentStatus(
        id,
        body.paymentStatus as PaymentStatus
      );
      return NextResponse.json({ order });
    }

    return NextResponse.json(
      { error: "Either status or paymentStatus is required" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update order",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
