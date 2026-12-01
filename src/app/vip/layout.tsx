import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VIP Membership",
  description:
    "Unlock exclusive benefits with G1ASS VIP — reduced prices, priority shipping, early access to deals, and luxury gift boxes.",
};

export default function VIPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
