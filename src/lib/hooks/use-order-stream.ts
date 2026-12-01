import { useEffect, useState } from "react";

interface OrderUpdate {
  orderId: string;
  status: string;
  paymentStatus: string;
  latestEvent: {
    status: string;
    note?: string;
    timestamp: string;
  } | null;
  timestamp?: string;
  error?: string;
}

export function useOrderStream(orderId: string | null) {
  const [orderUpdate, setOrderUpdate] = useState<OrderUpdate | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) return;

    const eventSource = new EventSource(`/api/orders/${orderId}/stream`);

    eventSource.onopen = () => {
      setIsConnected(true);
      setError(null);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.error) {
          setError(data.error);
        } else {
          setOrderUpdate(data);
        }
      } catch (err) {
        console.error("Failed to parse order update:", err);
      }
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      setError("Connection lost");
      eventSource.close();
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [orderId]);

  return { orderUpdate, isConnected, error };
}
