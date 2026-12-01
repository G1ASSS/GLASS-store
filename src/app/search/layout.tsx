import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Products",
  description:
    "Browse and search thousands of luxury products across electronics, fashion, beauty, and more at G1ASS Store.",
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
