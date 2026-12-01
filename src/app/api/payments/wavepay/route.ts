import { NextResponse } from "next/server";
import { createWavePayPayment, verifyWavePayPayment } from "@/lib/payments/wavepay";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "create") {
      const { merchantId, amount, currency, orderId, phone } = body;
      const payment = await createWavePayPayment({
        merchantId,
        amount,
        currency,
        orderId,
        phone,
      });
      return NextResponse.json({ payment });
    }

    if (action === "verify") {
      const { transactionId } = body;
      const payment = await verifyWavePayPayment(transactionId);
      return NextResponse.json({ payment });
    }

    return NextResponse.json(
      { error: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "WavePay payment processing failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
