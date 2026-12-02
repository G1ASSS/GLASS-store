import { useQuery } from "@tanstack/react-query";
import type { Product } from "@/types/product";

interface CatalogParams {
  q?: string;
  category?: string;
  tags?: string[];
  inStock?: boolean;
  minPriceUSD?: number;
  maxPriceUSD?: number;
  source?: "manual";
  badge?: "new" | "bestseller" | "limited" | "sale";
  featuredOnly?: boolean;
  sortBy?: "relevance" | "newest" | "price_asc" | "price_desc" | "rating_desc";
  limit?: number;
  offset?: number;
}

async function fetchCatalog(params: CatalogParams): Promise<Product[]> {
  const searchParams = new URLSearchParams();

  if (params.q) searchParams.set("q", params.q);
  if (params.category) searchParams.set("category", params.category);
  if (params.source) searchParams.set("source", params.source);
  if (params.badge) searchParams.set("badge", params.badge);
  if (typeof params.inStock === "boolean")
    searchParams.set("inStock", String(params.inStock));
  if (params.minPriceUSD)
    searchParams.set("minPriceUSD", String(params.minPriceUSD));
  if (params.maxPriceUSD)
    searchParams.set("maxPriceUSD", String(params.maxPriceUSD));
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.offset) searchParams.set("offset", String(params.offset));
  if (params.featuredOnly) searchParams.set("featuredOnly", "true");
  if (params.tags?.length) {
    params.tags.forEach((tag) => searchParams.append("tag", tag));
  }
  
  // Cache Buster to bypass stubborn Vercel edge cache
  searchParams.set("t", Date.now().toString());

  const res = await fetch(`/api/catalog?${searchParams.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch catalog");
  const data = await res.json();
  return data.products || [];
}

async function fetchProductById(id: string): Promise<Product | null> {
  const res = await fetch(`/api/catalog?id=${id}&t=${Date.now()}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.product || null;
}

export function useCatalog(params: CatalogParams) {
  return useQuery({
    queryKey: ["catalog", params],
    queryFn: () => fetchCatalog(params),
    enabled: true,
    retry: false,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });
}
