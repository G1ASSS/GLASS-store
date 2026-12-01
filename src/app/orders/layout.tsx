import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders",
  description:
    "Track and manage your G1ASS Store orders — view order status, shipping updates, and delivery details.",
};

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
