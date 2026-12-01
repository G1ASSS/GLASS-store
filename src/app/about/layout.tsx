import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about G1ASS — the luxury cross-border e-commerce platform bridging global brands and Southeast Asian shoppers with AI-powered discovery.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
