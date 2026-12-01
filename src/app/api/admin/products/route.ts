import { NextResponse } from "next/server";
import { connectMongo, getCatalogDb } from "@/lib/db/mongodb";
import { requireAdmin } from "@/lib/auth-guards";
import type { Product } from "@/types/product";

function pickProductFields(body: Record<string, unknown>) {
  const allowedBadge = ["new", "bestseller", "limited", "sale"] as const;
  const badge =
    typeof body.badge === "string" &&
    (allowedBadge as readonly string[]).includes(body.badge)
      ? (body.badge as Product["badge"])
      : undefined;

  return {
    ...(typeof body.title === "string" ? { title: body.title.trim() } : {}),
    ...(typeof body.description === "string"
      ? { description: body.description.trim() }
      : {}),
    ...(typeof body.brand === "string" ? { brand: body.brand.trim() } : {}),
    ...(typeof body.category === "string"
      ? { category: body.category.trim() }
      : {}),
    ...(typeof body.priceUSD === "number" && Number.isFinite(body.priceUSD)
      ? { priceUSD: Math.max(0, body.priceUSD) }
      : {}),
    ...(typeof body.inStock === "boolean" ? { inStock: body.inStock } : {}),
    ...(typeof body.isFeatured === "boolean"
      ? { isFeatured: body.isFeatured }
      : {}),
    ...(typeof body.isPreorder === "boolean"
      ? { isPreorder: body.isPreorder }
      : {}),
    ...(Array.isArray(body.images)
      ? {
          images: body.images.filter(
            (img): img is string => typeof img === "string"
          ),
        }
      : {}),
    ...(Array.isArray(body.tags)
      ? {
          tags: body.tags.filter((t): t is string => typeof t === "string"),
        }
      : {}),
    ...(badge !== undefined ? { badge } : {}),
  };
}

export async function POST(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    await connectMongo();
    const body = (await request.json()) as Record<string, unknown>;
    const fields = pickProductFields(body);

    if (!fields.title || !fields.brand || !fields.category) {
      return NextResponse.json(
        { error: "title, brand, and category are required" },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const product: Product = {
      id: `g1_${Date.now()}`,
      title: fields.title,
      description: fields.description ?? "",
      brand: fields.brand,
      category: fields.category,
      images: fields.images ?? [],
      priceUSD: fields.priceUSD ?? 0,
      rating: 0,
      reviewCount: 0,
      tags: fields.tags ?? [],
      inStock: fields.inStock ?? true,
      isFeatured: fields.isFeatured ?? false,
      ...(fields.isPreorder !== undefined
        ? { isPreorder: fields.isPreorder }
        : {}),
      ...(fields.badge ? { badge: fields.badge } : {}),
      source: "manual",
      createdAt: now,
      updatedAt: now,
    };

    const collection = getCatalogDb().collection<Product>("products");
    await collection.insertOne(product);

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to create product",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    await connectMongo();
    const body = (await request.json()) as Record<string, unknown>;
    const id = typeof body.id === "string" ? body.id.trim() : "";

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const updates = pickProductFields(body);
    const collection = getCatalogDb().collection<Product>("products");
    const result = await collection.updateOne(
      { id },
      { $set: { ...updates, updatedAt: new Date().toISOString() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update product",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    await connectMongo();
    const body = (await request.json()) as Record<string, unknown>;
    const id = typeof body.id === "string" ? body.id.trim() : "";

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const collection = getCatalogDb().collection<Product>("products");
    const result = await collection.deleteOne({ id });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete product",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
