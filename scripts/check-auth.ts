import { prisma } from "../src/lib/db/postgres";

async function main() {
  console.log("\n=== USERS (last 5) ===");
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: { id: true, email: true, name: true, createdAt: true },
  });
  console.table(users);

  console.log("\n=== ACCOUNTS (OAuth links) ===");
  const accounts = await prisma.account.findMany({
    orderBy: { id: "desc" },
    take: 5,
    select: { provider: true, userId: true, type: true },
  });
  console.table(accounts);

  console.log("\n=== SESSIONS (DB sessions) ===");
  const sessions = await prisma.session.findMany({
    orderBy: { expires: "desc" },
    take: 5,
    select: { sessionToken: true, userId: true, expires: true },
  });
  console.table(sessions);
}

main().catch(console.error).finally(() => prisma.$disconnect());
