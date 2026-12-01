import { NextResponse } from "next/server";
import {
  getRecommendations,
  getContentBasedRecommendations,
  getPersonalizedRecommendations,
} from "@/lib/recommendations/engine";
import { getCached } from "@/lib/cache/redis";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const productId = searchParams.get("productId");
    const category = searchParams.get("category");
    const type = searchParams.get("type") || "general";
    const limit = Number(searchParams.get("limit") || "6");

    const cacheKey = `recommendations:${type}:${userId || productId || category}:${limit}`;

    const recommendations = await getCached(
      cacheKey,
      async () => {
        switch (type) {
          case "similar":
            if (!productId) {
              throw new Error("productId required for similar recommendations");
            }
            return getContentBasedRecommendations(productId, limit);

          case "personalized":
            if (!userId) {
              throw new Error("userId required for personalized recommendations");
            }
            // TODO: Get user preferences from database
            return getPersonalizedRecommendations(userId, {}, limit);

          case "general":
          default:
            return getRecommendations({
              userId: userId || undefined,
              productId: productId || undefined,
              category: category || undefined,
              limit,
            });
        }
      },
      { ttl: 300 } // Cache for 5 minutes
    );

    return NextResponse.json({ recommendations });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch recommendations",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
