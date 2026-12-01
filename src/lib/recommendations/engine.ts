import type { Filter } from "mongodb";
import { connectMongo, getCatalogDb } from "@/lib/db/mongodb";
import type { Product } from "@/types/product";

export interface RecommendationOptions {
  userId?: string;
  productId?: string;
  category?: string;
  limit?: number;
}

export async function getRecommendations(
  options: RecommendationOptions
): Promise<Product[]> {
  await connectMongo();
  const collection = getCatalogDb().collection<Product>("products");

  if (options.productId) {
    const product = await collection.findOne({ id: options.productId });
    if (product) {
      return collection
        .find({
          category: product.category,
          brand: { $ne: product.brand },
          inStock: true,
          id: { $ne: product.id },
        })
        .sort({ rating: -1 })
        .limit(options.limit || 6)
        .toArray();
    }
  }

  if (options.category) {
    return collection
      .find({
        category: options.category,
        inStock: true,
      })
      .sort({ rating: -1, reviewCount: -1 })
      .limit(options.limit || 6)
      .toArray();
  }

  return collection
    .find({ inStock: true })
    .sort({ reviewCount: -1, rating: -1 })
    .limit(options.limit || 6)
    .toArray();
}

export async function getCollaborativeRecommendations(
  _userId: string,
  limit: number = 6
): Promise<Product[]> {
  return getRecommendations({ limit });
}

export async function getContentBasedRecommendations(
  productId: string,
  limit: number = 6
): Promise<Product[]> {
  await connectMongo();
  const collection = getCatalogDb().collection<Product>("products");

  const product = await collection.findOne({ id: productId });
  if (!product) {
    return [];
  }

  return collection
    .find({
      $or: [
        { tags: { $in: product.tags } },
        { category: product.category },
      ],
      id: { $ne: productId },
      inStock: true,
    })
    .sort({ rating: -1 })
    .limit(limit)
    .toArray();
}

export async function getPersonalizedRecommendations(
  _userId: string,
  preferences: {
    categories?: string[];
    brands?: string[];
    priceRange?: { min: number; max: number };
  },
  limit: number = 6
): Promise<Product[]> {
  await connectMongo();
  const collection = getCatalogDb().collection<Product>("products");

  const query: Filter<Product> = { inStock: true };

  if (preferences.categories?.length) {
    query.category = { $in: preferences.categories };
  }

  if (preferences.brands?.length) {
    query.brand = { $in: preferences.brands };
  }

  if (preferences.priceRange) {
    query.priceUSD = {
      $gte: preferences.priceRange.min,
      $lte: preferences.priceRange.max,
    };
  }

  return collection
    .find(query)
    .sort({ rating: -1, reviewCount: -1 })
    .limit(limit)
    .toArray();
}
