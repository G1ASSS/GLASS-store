import { prisma } from "../src/lib/db/postgres";

async function main() {
  try {
    console.log("Testing Prisma Connection...");
    const count = await prisma.user.count();
    console.log("Users count:", count);
    
    // Optional: test finding a specific user
    const users = await prisma.user.findMany({ take:  1 });
    console.log("Sample user:", users);
    console.log("Connection successful!");
  } catch (err) {
    console.error("Connection failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}
main();
