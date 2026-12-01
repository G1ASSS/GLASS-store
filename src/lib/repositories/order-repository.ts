import { prisma } from "@/lib/db/postgres";
import type { Prisma } from "@prisma/client";
import type { MembershipTier } from "@/types/user";
import type { OrderStatus, PaymentStatus } from "@/types/order";

export interface CreateOrderInput {
  userId: string;
  shippingAddressId?: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  currency: string;
  paymentMethod: string;
  promoCode?: string;
  items: Array<{
    productId: string;
    title: string;
    image: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
}

export async function createOrder(input: CreateOrderInput) {
  return prisma.order.create({
    data: {
      userId: input.userId,
      shippingAddressId: input.shippingAddressId,
      subtotal: input.subtotal,
      shippingCost: input.shippingCost,
      total: input.total,
      currency: input.currency,
      paymentMethod: input.paymentMethod,
      promoCode: input.promoCode,
      items: {
        create: input.items.map((item) => ({
          productId: item.productId,
          title: item.title,
          image: item.image,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          total: item.total,
        })),
      },
    },
    include: {
      items: true,
      trackingEvents: true,
    },
  });
}

export async function listOrdersByUser(userId: string, limit = 20) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: true,
      trackingEvents: {
        orderBy: { timestamp: "desc" },
      },
      transactions: true,
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(limit, 100),
  });
}

export async function listAllOrders(limit = 50) {
  return prisma.order.findMany({
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
      items: true,
      trackingEvents: {
        orderBy: { timestamp: "desc" },
      },
      transactions: true,
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(limit, 100),
  });
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  note?: string
) {
  const updated = await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });

  await prisma.trackingEvent.create({
    data: {
      orderId,
      status,
      note,
    },
  });

  return updated;
}

export async function updatePaymentStatus(
  orderId: string,
  paymentStatus: PaymentStatus
) {
  return prisma.order.update({
    where: { id: orderId },
    data: { paymentStatus },
  });
}

export async function createTransaction(input: {
  userId: string;
  orderId?: string;
  provider: string;
  providerRef?: string;
  amount: number;
  currency: string;
  status?: PaymentStatus;
  metadata?: Prisma.InputJsonValue;
}) {
  return prisma.transaction.create({
    data: {
      userId: input.userId,
      orderId: input.orderId,
      provider: input.provider,
      providerRef: input.providerRef,
      amount: input.amount,
      currency: input.currency,
      status: input.status,
      metadata: input.metadata,
    },
  });
}

export async function updateUserMembershipTier(
  userId: string,
  membershipTier: MembershipTier
) {
  return prisma.user.update({
    where: { id: userId },
    data: { membershipTier },
  });
}
