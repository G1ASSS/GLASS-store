import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/postgres";
import { requireSession } from "@/lib/auth-guards";
import { isAdminEmail } from "@/lib/admin-config";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await requireSession();
  if (authResult.error) return authResult.error;
  const { session } = authResult;

  const { id } = await params;

  const initialOrder = await prisma.order.findUnique({
    where: { id },
    include: {
      trackingEvents: {
        orderBy: { timestamp: "desc" },
        take: 1,
      },
    },
  });

  if (!initialOrder) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (
    initialOrder.userId !== session.user.id &&
    !isAdminEmail(session.user.email)
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      let closed = false;
      const timers: { interval?: ReturnType<typeof setInterval> } = {};

      const safeClose = () => {
        if (closed) return;
        closed = true;
        if (timers.interval) clearInterval(timers.interval);
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      };

      const safeEnqueue = (payload: unknown) => {
        if (closed) return;
        try {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
          );
        } catch {
          safeClose();
        }
      };

      safeEnqueue({
        orderId: initialOrder.id,
        status: initialOrder.status,
        paymentStatus: initialOrder.paymentStatus,
        latestEvent: initialOrder.trackingEvents[0] || null,
      });

      timers.interval = setInterval(async () => {
        if (closed) return;
        try {
          const updatedOrder = await prisma.order.findUnique({
            where: { id },
            include: {
              trackingEvents: {
                orderBy: { timestamp: "desc" },
                take: 1,
              },
            },
          });

          if (updatedOrder) {
            safeEnqueue({
              orderId: updatedOrder.id,
              status: updatedOrder.status,
              paymentStatus: updatedOrder.paymentStatus,
              latestEvent: updatedOrder.trackingEvents[0] || null,
              timestamp: new Date().toISOString(),
            });
          }
        } catch (error) {
          console.error("Error polling order:", error);
        }
      }, 5000);

      request.signal.addEventListener("abort", safeClose);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
