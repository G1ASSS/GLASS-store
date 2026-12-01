import { NextResponse } from "next/server";
import { connectMongo, getCatalogDb } from "@/lib/db/mongodb";
import { requireAdmin } from "@/lib/auth-guards";

export async function GET(request: Request) {
  try {
    await connectMongo();
    const { searchParams } = new URL(request.url);
    const thresholdParam = Number(searchParams.get("threshold") || "10");
    const threshold = Number.isFinite(thresholdParam) ? thresholdParam : 10;

    const collection = getCatalogDb().collection("products");

    const lowStockItems = await collection
      .find({
        inStock: true,
        $or: [
          { stockQuantity: { $lte: threshold } },
          { stockQuantity: { $exists: false } },
        ],
      })
      .toArray();

    const outOfStockItems = await collection
      .find({ inStock: false })
      .toArray();

    const stockByCategory = await collection
      .aggregate([
        {
          $group: {
            _id: "$category",
            totalProducts: { $sum: 1 },
            inStock: {
              $sum: { $cond: [{ $eq: ["$inStock", true] }, 1, 0] },
            },
            outOfStock: {
              $sum: { $cond: [{ $eq: ["$inStock", false] }, 1, 0] },
            },
          },
        },
      ])
      .toArray();

    return NextResponse.json({
      lowStock: lowStockItems.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        inStock: item.inStock,
      })),
      outOfStock: outOfStockItems.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
      })),
      byCategory: stockByCategory.map((cat) => ({
        category: cat._id,
        total: cat.totalProducts,
        inStock: cat.inStock,
        outOfStock: cat.outOfStock,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch inventory",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    await connectMongo();
    const body = (await request.json()) as {
      productId?: string;
      inStock?: boolean;
      stockQuantity?: number;
    };
    const { productId, inStock, stockQuantity } = body;

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const collection = getCatalogDb().collection("products");
    const updates: {
      updatedAt: string;
      inStock?: boolean;
      stockQuantity?: number;
    } = { updatedAt: new Date().toISOString() };

    if (typeof inStock === "boolean") {
      updates.inStock = inStock;
    }

    if (typeof stockQuantity === "number" && Number.isFinite(stockQuantity) && stockQuantity >= 0) {
      updates.stockQuantity = stockQuantity;
    }

    const result = await collection.updateOne(
      { id: productId },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update inventory",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
