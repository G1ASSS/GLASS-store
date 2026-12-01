import crypto from "crypto";
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { updatePaymentStatus } from "@/lib/repositories/order-repository";

function verifyStripeSignature(
  payload: string,
  signatureHeader: string,
  secret: string
): boolean {
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((kv) => {
      const [k, v] = kv.split("=");
      return [k?.trim(), v?.trim()];
    })
  );

  const timestamp = parts.t;
  const v1 = parts.v1;
  if (!timestamp || !v1) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${payload}`, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const sigBuf = Buffer.from(v1, "hex");
  if (expectedBuf.length !== sigBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, sigBuf);
}

export async function POST(request: Request) {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: "Stripe webhook secret is not configured" },
        { status: 501 }
      );
    }

    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get("stripe-signature");

    if (!signature || !verifyStripeSignature(body, signature, webhookSecret)) {
      return NextResponse.json(
        { error: "Invalid stripe signature" },
        { status: 401 }
      );
    }

    const event = JSON.parse(body) as {
      type: string;
      data?: { object?: { metadata?: { orderId?: string } } };
    };

    const orderId = event.data?.object?.metadata?.orderId;

    switch (event.type) {
      case "payment_intent.succeeded": {
        if (orderId) {
          await updatePaymentStatus(orderId, "paid");
        }
        break;
      }
      case "payment_intent.payment_failed": {
        if (orderId) {
          await updatePaymentStatus(orderId, "failed");
        }
        break;
      }
      case "charge.refunded": {
        if (orderId) {
          await updatePaymentStatus(orderId, "refunded");
        }
        break;
      }
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Webhook] Error:", error);
    return NextResponse.json(
      {
        error: "Webhook processing failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
