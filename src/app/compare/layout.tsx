import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Products",
  description:
    "Compare up to 3 products side-by-side — brand, price, rating, shipping, and more at G1ASS Store.",
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
