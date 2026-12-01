import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deals & Promotions",
  description:
    "Discover limited-time flash sales, promo codes, and category deals on luxury products at G1ASS Store.",
};

export default function DealsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
