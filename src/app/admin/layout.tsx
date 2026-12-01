import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { isAdminEmail } from "@/lib/admin-config";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage your G1ASS Store products, orders, and analytics",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Redirect unauthenticated users or non-admins to home (fail closed if ADMIN_EMAIL is unset)
  if (!session?.user || !isAdminEmail(session.user.email)) {
    redirect("/");
  }

  return children;
}
