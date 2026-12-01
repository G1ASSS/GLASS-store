import type { Filter, Sort, WithId } from "mongodb";
import { connectMongo, getCatalogDb } from "@/lib/db/mongodb";
import { escapeRegex } from "@/lib/utils";
import type { Product } from "@/types/product";

export interface CatalogQuery {
  q?: string;
  category?: string;
  tags?: string[];
  inStock?: boolean;
  minPriceUSD?: number;
  maxPriceUSD?: number;
  source?: Product["source"];
  badge?: Product["badge"];
  featuredOnly?: boolean;
  sortBy?: "relevance" | "newest" | "price_asc" | "price_desc" | "rating_desc";
  limit?: number;
  offset?: number;
}

function getCollection() {
  const collectionName = (process.env.MONGODB_CATALOG_COLLECTION || "products").trim();
  return getCatalogDb().collection<Product>(collectionName);
}

function mapDoc(doc: WithId<Product>): Product {
  const { _id: _mongoId, ...rest } = doc;
  void _mongoId;
  return rest;
}

const CATEGORY_ALIASES: Record<string, string[]> = {
  "home-living": ["home-living", "home & living", "home"],
  "home & living": ["home-living", "home & living", "home"],
  "home": ["home-living", "home & living", "home"],
  "toys-games": ["toys-games", "toys & games", "toys"],
  "toys & games": ["toys-games", "toys & games", "toys"],
  "sports & outdoors": ["sports & outdoors", "sports"],
  "books & media": ["books & media", "books"],
};

export async function searchCatalog(query: CatalogQuery): Promise<Product[]> {
  await connectMongo();
  const collection = getCollection();

  const filter: Filter<Product> = {};

  if (query.category) {
    const normalized = query.category.trim().toLowerCase();
    const aliases = CATEGORY_ALIASES[normalized] ?? [normalized];
    filter.category = {
      $regex: new RegExp(`^(${aliases.map(escapeRegex).join("|")})$`, "i"),
    };
  }
  if (typeof query.inStock === "boolean") filter.inStock = query.inStock;
  if (query.source) filter.source = query.source;
  if (query.badge) filter.badge = query.badge;
  if (query.featuredOnly) filter.isFeatured = true;
  if (query.tags?.length) filter.tags = { $in: query.tags };

  if (
    typeof query.minPriceUSD === "number" ||
    typeof query.maxPriceUSD === "number"
  ) {
    filter.priceUSD = {
      ...(typeof query.minPriceUSD === "number"
        ? { $gte: query.minPriceUSD }
        : {}),
      ...(typeof query.maxPriceUSD === "number"
        ? { $lte: query.maxPriceUSD }
        : {}),
    };
  }

  let sort: Sort = { updatedAt: -1 };
  if (query.sortBy === "price_asc") {
    sort = { priceUSD: 1 };
  } else if (query.sortBy === "price_desc") {
    sort = { priceUSD: -1 };
  } else if (query.sortBy === "rating_desc") {
    sort = { rating: -1 };
  } else if (query.sortBy === "newest") {
    sort = { updatedAt: -1 };
  }

  if (query.q) {
    const searchRegex = new RegExp(escapeRegex(query.q.trim()), "i");
    filter.$or = [
      { title: searchRegex },
      { description: searchRegex },
      { brand: searchRegex },
      { category: searchRegex },
      { tags: searchRegex },
    ];
  }

  const docs = await collection
    .find(filter)
    .sort(sort)
    .skip(query.offset ?? 0)
    .limit(Math.min(query.limit ?? 24, 100))
    .toArray();

  return docs.map(mapDoc);
}

export async function getCatalogProductById(id: string): Promise<Product | null> {
  await connectMongo();
  const collection = getCollection();
  const doc = await collection.findOne({ id });
  return doc ? mapDoc(doc as WithId<Product>) : null;
}
