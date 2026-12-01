export interface WavePayPaymentRequest {
  merchantId: string;
  amount: number;
  currency: string;
  orderId: string;
  phone: string;
}

export interface WavePayPaymentResponse {
  transactionId: string;
  status: "pending" | "success" | "failed";
  message?: string;
}

export async function createWavePayPayment(
  request: WavePayPaymentRequest
): Promise<WavePayPaymentResponse> {
  void request;
  // TODO: Integrate with WavePay API
  // const response = await fetch("https://api.wavemoney.io/payment", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     "X-API-Key": process.env.WAVEPAY_API_KEY!,
  //   },
  //   body: JSON.stringify(request),
  // });
  
  // Stub implementation
  return {
    transactionId: `wave_${Date.now()}`,
    status: "pending",
    message: "Payment initiated. Please check your phone.",
  };
}

export async function verifyWavePayPayment(
  transactionId: string
): Promise<WavePayPaymentResponse> {
  // TODO: Integrate with WavePay API
  // const response = await fetch(`https://api.wavemoney.io/payment/${transactionId}`, {
  //   headers: {
  //     "X-API-Key": process.env.WAVEPAY_API_KEY!,
  //   },
  // });
  
  // Stub implementation
  return {
    transactionId,
    status: "success",
    message: "Payment completed successfully",
  };
}
