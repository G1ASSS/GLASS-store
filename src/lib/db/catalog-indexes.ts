import type { Document } from "mongodb";
import { getCatalogDb } from "@/lib/db/mongodb";

export async function ensureCatalogIndexes() {
  const collectionName = process.env.MONGODB_CATALOG_COLLECTION || "products";
  const products = getCatalogDb().collection<Document>(collectionName);

  try {
    // Check if indexes already exist before creating them
    const existingIndexes = await products.listIndexes().toArray();
    const indexNames = existingIndexes.map((idx) => idx.name);

    const indexesToCreate = [];

    // Only create text search index if it doesn't exist
    if (!indexNames.includes("catalog_text_search_idx")) {
      indexesToCreate.push(
        products.createIndex(
          {
            title: "text",
            description: "text",
            brand: "text",
            category: "text",
            tags: "text",
          },
          {
            name: "catalog_text_search_idx",
            weights: { title: 10, brand: 5, category: 3, tags: 2, description: 1 },
          }
        )
      );
    }

    // Create other indexes if they don't exist
    if (!indexNames.includes("filter_category_stock_price_rating_idx")) {
      indexesToCreate.push(
        products.createIndex(
          { category: 1, inStock: 1, priceUSD: 1, rating: -1 },
          { name: "filter_category_stock_price_rating_idx" }
        )
      );
    }

    if (!indexNames.includes("source_external_id_idx")) {
      indexesToCreate.push(
        products.createIndex(
          { source: 1, externalId: 1 },
          { name: "source_external_id_idx", unique: true, sparse: true }
        )
      );
    }

    if (!indexNames.includes("badge_featured_updated_idx")) {
      indexesToCreate.push(
        products.createIndex(
          { badge: 1, isFeatured: 1, updatedAt: -1 },
          { name: "badge_featured_updated_idx" }
        )
      );
    }

    if (!indexNames.includes("category_tags_idx")) {
      indexesToCreate.push(
        products.createIndex(
          { category: 1, tags: 1 },
          { name: "category_tags_idx" }
        )
      );
    }

    if (indexesToCreate.length > 0) {
      await Promise.all(indexesToCreate);
    }
  } catch (error) {
    console.error("Error ensuring catalog indexes:", error);
    // Don't throw - allow the app to continue even if index creation fails
  }
}
