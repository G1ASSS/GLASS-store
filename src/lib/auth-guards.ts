import { NextResponse } from "next/server";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { isAdminEmail } from "@/lib/admin-config";

type AuthSuccess = { session: Session & { user: NonNullable<Session["user"]> & { id: string } }; error?: never };
type AuthFailure = { session?: never; error: NextResponse };

/** Require a valid authenticated user session with a user ID. */
export async function requireSession(): Promise<AuthSuccess | AuthFailure> {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      error: NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      ),
    };
  }
  return {
    session: session as AuthSuccess["session"],
  };
}

/** Require an authenticated admin user matching ADMIN_EMAIL. */
export async function requireAdmin(): Promise<AuthSuccess | AuthFailure> {
  const result = await requireSession();
  if (result.error) return result;

  if (!isAdminEmail(result.session.user.email)) {
    return {
      error: NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      ),
    };
  }

  return result;
}
