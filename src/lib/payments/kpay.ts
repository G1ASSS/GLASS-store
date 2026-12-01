export interface KPayPaymentRequest {
  merchantId: string;
  amount: number;
  currency: string;
  orderId: string;
  callbackUrl: string;
}

export interface KPayPaymentResponse {
  transactionId: string;
  status: "pending" | "success" | "failed";
  paymentUrl?: string;
}

export async function createKPayPayment(
  request: KPayPaymentRequest
): Promise<KPayPaymentResponse> {
  void request;
  // TODO: Integrate with KPay API
  // const response = await fetch("https://api.kbzpay.com/payment", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     "Authorization": `Bearer ${process.env.KPAY_API_KEY}`,
  //   },
  //   body: JSON.stringify(request),
  // });
  
  // Stub implementation
  return {
    transactionId: `kpay_${Date.now()}`,
    status: "pending",
    paymentUrl: `https://kbzpay.com/pay/${Date.now()}`,
  };
}

export async function verifyKPayPayment(
  transactionId: string
): Promise<KPayPaymentResponse> {
  // TODO: Integrate with KPay API
  // const response = await fetch(`https://api.kbzpay.com/payment/${transactionId}`, {
  //   headers: {
  //     "Authorization": `Bearer ${process.env.KPAY_API_KEY}`,
  //   },
  // });
  
  // Stub implementation
  return {
    transactionId,
    status: "success",
  };
}
