import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Addresses",
  description:
    "Manage your saved shipping addresses for faster checkout at G1ASS Store.",
};

export default function AddressesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
