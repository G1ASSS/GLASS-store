import { NextResponse } from "next/server";
import { getUserById } from "@/lib/repositories/user-repository";
import { prisma } from "@/lib/db/postgres";
import { requireSession } from "@/lib/auth-guards";

export async function GET(request: Request) {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const { session } = authResult;

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || session.user.id;

    if (userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const user = await getUserById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { password: _password, ...safeUser } = user;
    void _password;
    return NextResponse.json({ user: safeUser });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch user",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const { session } = authResult;

    const body = (await request.json()) as {
      id?: string;
      name?: string;
      phone?: string;
      avatar?: string;
      locale?: string;
      currency?: string;
    };

    if (body.id && body.id !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Never allow client updates to email or membershipTier directly
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        ...(typeof body.name === "string" && body.name.trim()
          ? { name: body.name.trim() }
          : {}),
        ...(typeof body.phone === "string" ? { phone: body.phone.trim() || null } : {}),
        ...(typeof body.avatar === "string" ? { avatar: body.avatar.trim() || null } : {}),
        ...(typeof body.locale === "string" ? { locale: body.locale.trim() } : {}),
        ...(typeof body.currency === "string" ? { currency: body.currency.trim() } : {}),
      },
    });

    const { password: _password, ...safeUser } = updatedUser;
    void _password;
    return NextResponse.json({ user: safeUser });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update user",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const userId = authResult.session.user.id;

    await prisma.$transaction([
      prisma.cartItem.deleteMany({ where: { userId } }),
      prisma.wishlistItem.deleteMany({ where: { userId } }),
      prisma.user.delete({ where: { id: userId } }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete account",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
