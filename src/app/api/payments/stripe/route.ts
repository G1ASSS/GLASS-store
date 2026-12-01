import { NextResponse } from "next/server";
import { createStripePaymentIntent, confirmStripePayment } from "@/lib/payments/stripe";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, currency, action } = body;

    if (action === "create") {
      const paymentIntent = await createStripePaymentIntent(amount, currency);
      return NextResponse.json({ paymentIntent });
    }

    if (action === "confirm") {
      const { paymentIntentId } = body;
      const paymentIntent = await confirmStripePayment(paymentIntentId);
      return NextResponse.json({ paymentIntent });
    }

    return NextResponse.json(
      { error: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Payment processing failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
