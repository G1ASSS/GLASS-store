import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/postgres";
import { getCatalogDb, connectMongo } from "@/lib/db/mongodb";
import { requireAdmin } from "@/lib/auth-guards";

function calcGrowth(current: number, previous: number): string {
  if (previous <= 0) return current > 0 ? "+100%" : "0%";
  const pct = Math.round(((current - previous) / previous) * 100);
  return `${pct >= 0 ? "+" : ""}${pct}%`;
}

export async function GET(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "30d";

    const daysAgo = period === "7d" ? 7 : period === "90d" ? 90 : period === "1y" ? 365 : 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);
    const prevStartDate = new Date(startDate);
    prevStartDate.setDate(prevStartDate.getDate() - daysAgo);

    const [
      totalOrders,
      prevOrders,
      totalRevenue,
      prevRevenue,
      ordersByStatus,
      recentOrders,
      topItems,
    ] = await Promise.all([
      prisma.order.count({ where: { createdAt: { gte: startDate } } }),
      prisma.order.count({
        where: { createdAt: { gte: prevStartDate, lt: startDate } },
      }),
      prisma.order.aggregate({
        where: { createdAt: { gte: startDate }, paymentStatus: "paid" },
        _sum: { total: true },
      }),
      prisma.order.aggregate({
        where: {
          createdAt: { gte: prevStartDate, lt: startDate },
          paymentStatus: "paid",
        },
        _sum: { total: true },
      }),
      prisma.order.groupBy({
        by: ["status"],
        where: { createdAt: { gte: startDate } },
        _count: true,
      }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { name: true, email: true } },
          items: { select: { title: true, quantity: true } },
        },
      }),
      prisma.orderItem.groupBy({
        by: ["productId", "title"],
        _sum: { quantity: true, total: true },
        orderBy: { _sum: { total: "desc" } },
        take: 5,
      }),
    ]);

    await connectMongo();
    const productsCollection = getCatalogDb().collection("products");
    const [totalProducts, inStockCount, outOfStockCount] = await Promise.all([
      productsCollection.countDocuments(),
      productsCollection.countDocuments({ inStock: true }),
      productsCollection.countDocuments({ inStock: false }),
    ]);

    const [totalUsers, newUsers, prevNewUsers] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { createdAt: { gte: startDate } } }),
      prisma.user.count({
        where: { createdAt: { gte: prevStartDate, lt: startDate } },
      }),
    ]);

    const revenueNum = totalRevenue._sum.total?.toNumber() || 0;
    const prevRevenueNum = prevRevenue._sum.total?.toNumber() || 0;

    const analytics = {
      orders: {
        total: totalOrders,
        growth: calcGrowth(totalOrders, prevOrders),
        byStatus: ordersByStatus.map((s) => ({
          status: s.status,
          count: s._count,
        })),
      },
      revenue: {
        total: revenueNum,
        growth: calcGrowth(revenueNum, prevRevenueNum),
        currency: "USD",
      },
      products: {
        total: totalProducts,
        inStock: inStockCount,
        outOfStock: outOfStockCount,
        growth: "0%",
      },
      users: {
        total: totalUsers,
        new: newUsers,
        growth: calcGrowth(newUsers, prevNewUsers),
      },
      topProducts: topItems.map((item) => ({
        productId: item.productId,
        name: item.title,
        sales: item._sum.quantity || 0,
        revenue: item._sum.total?.toNumber() || 0,
      })),
      recentOrders: recentOrders.map((o) => ({
        id: o.id,
        customerName: o.user?.name || "Customer",
        customerEmail: o.user?.email || "",
        total: o.total.toNumber(),
        currency: o.currency,
        status: o.status,
        paymentStatus: o.paymentStatus,
        createdAt: o.createdAt.toISOString(),
      })),
    };

    return NextResponse.json({ analytics });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch analytics",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
