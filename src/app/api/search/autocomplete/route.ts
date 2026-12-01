import { NextResponse } from "next/server";
import { connectMongo, getCatalogDb } from "@/lib/db/mongodb";
import { escapeRegex } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();

    if (!query || query.length < 2) {
      return NextResponse.json({
        suggestions: { products: [], brands: [], categories: [] },
      });
    }

    await connectMongo();
    const collection = getCatalogDb().collection("products");
    const safePattern = new RegExp(escapeRegex(query), "i");

    const [titleSuggestions, brandSuggestions, categorySuggestions] =
      await Promise.all([
        collection
          .find(
            {
              $or: [{ title: safePattern }, { brand: safePattern }],
            },
            {
              projection: {
                id: 1,
                title: 1,
                brand: 1,
                category: 1,
                priceUSD: 1,
                images: 1,
              },
            }
          )
          .limit(5)
          .toArray(),
        collection
          .aggregate([
            { $match: { brand: safePattern } },
            { $group: { _id: "$brand" } },
            { $limit: 3 },
          ])
          .toArray(),
        collection
          .aggregate([
            { $match: { category: safePattern } },
            { $group: { _id: "$category" } },
            { $limit: 3 },
          ])
          .toArray(),
      ]);

    return NextResponse.json({
      suggestions: {
        products: titleSuggestions.map((p) => ({
          id: p.id,
          title: p.title,
          brand: p.brand,
          category: p.category,
          price: p.priceUSD,
          image: Array.isArray(p.images) ? p.images[0] : undefined,
        })),
        brands: brandSuggestions.map((b) => b._id),
        categories: categorySuggestions.map((c) => c._id),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch autocomplete suggestions",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
