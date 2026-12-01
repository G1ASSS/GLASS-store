import { prisma } from "@/lib/db/postgres";
import type { MembershipTier } from "@/types/user";

export async function getUserById(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    include: {
      addresses: true,
    },
  });
}

export async function upsertUser(input: {
  id?: string;
  email?: string;
  phone?: string;
  name: string;
  avatar?: string;
  locale?: string;
  currency?: string;
  membershipTier?: MembershipTier;
}) {
  if (input.id) {
    return prisma.user.upsert({
      where: { id: input.id },
      update: {
        email: input.email,
        phone: input.phone,
        name: input.name,
        avatar: input.avatar,
        locale: input.locale,
        currency: input.currency,
        membershipTier: input.membershipTier,
      },
      create: {
        id: input.id,
        email: input.email,
        phone: input.phone,
        name: input.name,
        avatar: input.avatar,
        locale: input.locale || "en",
        currency: input.currency || "MMK",
        membershipTier: input.membershipTier || "standard",
      },
    });
  }

  return prisma.user.create({
    data: {
      email: input.email,
      phone: input.phone,
      name: input.name,
      avatar: input.avatar,
      locale: input.locale || "en",
      currency: input.currency || "MMK",
      membershipTier: input.membershipTier || "standard",
    },
  });
}

export async function setDefaultAddress(userId: string, addressId: string) {
  await prisma.address.updateMany({
    where: { userId },
    data: { isDefault: false },
  });

  return prisma.address.update({
    where: { id: addressId },
    data: { isDefault: true },
  });
}
