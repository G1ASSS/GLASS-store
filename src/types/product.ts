export interface Product {
  id: string;
  externalId?: string;
  source?: "manual";
  title: string;
  description: string;
  brand: string;
  category: string;
  images: string[];
  priceUSD: number;
  localPrice?: number;
  localCurrency?: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  weight?: number;
  specifications?: Record<string, string>;
  inStock: boolean;
  stockQuantity?: number;
  isPreorder?: boolean;
  preorderReleaseDate?: string;
  isFeatured: boolean;
  badge?: "new" | "bestseller" | "limited" | "sale";
  translations?: Record<string, ProductTranslation>;
  createdAt: string;
  updatedAt: string;
}

export interface ProductTranslation {
  title: string;
  description: string;
  locale: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  parentId?: string;
  productCount: number;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}
