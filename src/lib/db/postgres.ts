import { PrismaClient } from "@prisma/client";

declare global {
  var __g1assPrisma: PrismaClient | undefined;
}

export const prisma =
  global.__g1assPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__g1assPrisma = prisma;
}
