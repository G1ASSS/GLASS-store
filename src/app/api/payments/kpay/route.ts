import { NextResponse } from "next/server";
import { createKPayPayment, verifyKPayPayment } from "@/lib/payments/kpay";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "create") {
      const { merchantId, amount, currency, orderId, callbackUrl } = body;
      const payment = await createKPayPayment({
        merchantId,
        amount,
        currency,
        orderId,
        callbackUrl,
      });
      return NextResponse.json({ payment });
    }

    if (action === "verify") {
      const { transactionId } = body;
      const payment = await verifyKPayPayment(transactionId);
      return NextResponse.json({ payment });
    }

    return NextResponse.json(
      { error: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "KPay payment processing failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
