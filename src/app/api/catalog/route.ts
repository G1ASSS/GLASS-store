import { NextResponse } from "next/server";
import { getCatalogProductById, searchCatalog } from "@/lib/repositories/catalog-repository";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const product = await getCatalogProductById(id);
      if (!product) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }
      return NextResponse.json({ product });
    }

    const q = searchParams.get("q") || undefined;
    const category = searchParams.get("category") || undefined;
    const source =
      (searchParams.get("source") as "manual" | null) ||
      undefined;
    const badge =
      (searchParams.get("badge") as "new" | "bestseller" | "limited" | "sale" | null) ||
      undefined;
    const inStockRaw = searchParams.get("inStock");
    const inStock =
      inStockRaw === null ? undefined : inStockRaw === "true" ? true : false;

    const minPriceUSD = searchParams.get("minPriceUSD");
    const maxPriceUSD = searchParams.get("maxPriceUSD");
    const limit = Number(searchParams.get("limit") || "24");
    const offset = Number(searchParams.get("offset") || "0");

    const products = await searchCatalog({
      q,
      category,
      source,
      badge,
      inStock,
      minPriceUSD: minPriceUSD ? Number(minPriceUSD) : undefined,
      maxPriceUSD: maxPriceUSD ? Number(maxPriceUSD) : undefined,
      sortBy:
        (searchParams.get("sortBy") as
          | "relevance"
          | "newest"
          | "price_asc"
          | "price_desc"
          | "rating_desc"
          | null) || undefined,
      tags: searchParams.getAll("tag"),
      featuredOnly: searchParams.get("featuredOnly") === "true",
      limit,
      offset,
    });

    return NextResponse.json({ products, count: products.length });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch catalog",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
