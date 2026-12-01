import crypto from "crypto";
import { NextResponse } from "next/server";
import { updatePaymentStatus } from "@/lib/repositories/order-repository";

function verifyKPaySignature(
  rawBody: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("hex");

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature.trim(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  try {
    const webhookSecret = process.env.KPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: "KPay webhook secret is not configured" },
        { status: 501 }
      );
    }

    const rawBody = await request.text();
    const signature = request.headers.get("x-kpay-signature");
    if (!verifyKPaySignature(rawBody, signature, webhookSecret)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const body = JSON.parse(rawBody) as {
      orderId?: string;
      status?: string;
      transactionId?: string;
    };

    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const paymentStatusMap: Record<string, "pending" | "paid" | "failed" | "refunded"> = {
      success: "paid",
      failed: "failed",
      pending: "pending",
      refunded: "refunded",
    };

    const paymentStatus = paymentStatusMap[status] || "pending";
    await updatePaymentStatus(orderId, paymentStatus);

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[KPay Webhook] Error:", error);
    return NextResponse.json(
      {
        error: "Webhook processing failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
