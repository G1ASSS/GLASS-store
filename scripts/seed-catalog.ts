import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI environment variable is required");
}

const sampleProducts = [
  {
    id: "g1_001",
    externalId: "B08N5WRWNW",
    source: "amazon" as const,
    title: "Apple AirPods Pro (2nd Generation)",
    description: "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio with dynamic head tracking",
    brand: "Apple",
    category: "Electronics",
    images: ["/placeholder-product.jpg"],
    priceUSD: 249.0,
    rating: 4.8,
    reviewCount: 12847,
    tags: ["wireless", "noise-cancelling", "premium"],
    inStock: true,
    isFeatured: true,
    badge: "bestseller" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_002",
    externalId: "B0BSHF7WHW",
    source: "amazon" as const,
    title: "iPhone 15 Pro Max Silicone Case",
    description: "Premium silicone case with MagSafe compatibility and microfiber lining",
    brand: "Apple",
    category: "Accessories",
    images: ["/placeholder-product.jpg"],
    priceUSD: 49.0,
    rating: 4.6,
    reviewCount: 3421,
    tags: ["protective", "magsafe", "premium"],
    inStock: true,
    isFeatured: true,
    badge: "new" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_003",
    source: "manual" as const,
    title: "Nike Air Max 270 React",
    description: "Lifestyle sneakers with React foam cushioning and Max Air unit",
    brand: "Nike",
    category: "Fashion",
    images: ["/placeholder-product.jpg"],
    priceUSD: 150.0,
    rating: 4.7,
    reviewCount: 8934,
    tags: ["sneakers", "comfort", "lifestyle"],
    inStock: true,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_004",
    externalId: "3348901419635",
    source: "aliexpress" as const,
    title: "Dior Forever Skin Glow Foundation",
    description: "24h wear radiant foundation with 86% skincare base",
    brand: "Dior",
    category: "Beauty",
    images: ["/placeholder-product.jpg"],
    priceUSD: 52.0,
    rating: 4.9,
    reviewCount: 2156,
    tags: ["makeup", "luxury", "skincare"],
    inStock: true,
    isFeatured: true,
    badge: "limited" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_005",
    source: "manual" as const,
    title: "Tom Ford Oud Wood Eau de Parfum",
    description: "Rare oud wood with exotic spices and sensual amber",
    brand: "Tom Ford",
    category: "Beauty",
    images: ["/placeholder-product.jpg"],
    priceUSD: 240.0,
    rating: 4.8,
    reviewCount: 1543,
    tags: ["fragrance", "luxury", "unisex"],
    inStock: true,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_006",
    externalId: "B0CX23V2ZK",
    source: "amazon" as const,
    title: "MacBook Pro 16-inch M3 Max",
    description: "Apple M3 Max chip, 36GB RAM, 1TB SSD, Liquid Retina XDR display",
    brand: "Apple",
    category: "Electronics",
    images: ["/placeholder-product.jpg"],
    priceUSD: 3499.0,
    rating: 4.9,
    reviewCount: 892,
    tags: ["laptop", "professional", "performance"],
    inStock: true,
    isFeatured: true,
    badge: "new" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_007",
    source: "manual" as const,
    title: "Hermès Birkin 30 Togo Leather",
    description: "Iconic handbag in supple Togo leather with palladium hardware",
    brand: "Hermès",
    category: "Fashion",
    images: ["/placeholder-product.jpg"],
    priceUSD: 12000.0,
    rating: 5.0,
    reviewCount: 47,
    tags: ["luxury", "handbag", "investment"],
    inStock: false,
    isFeatured: true,
    badge: "limited" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_008",
    externalId: "B09V3KXJPB",
    source: "amazon" as const,
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation with 30-hour battery life",
    brand: "Sony",
    category: "Electronics",
    images: ["/placeholder-product.jpg"],
    priceUSD: 399.0,
    rating: 4.7,
    reviewCount: 15234,
    tags: ["wireless", "noise-cancelling", "premium"],
    inStock: true,
    isFeatured: false,
    badge: "bestseller" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_009",
    source: "manual" as const,
    title: "Rolex Submariner Date 41mm",
    description: "Iconic dive watch in Oystersteel with black Cerachrom bezel",
    brand: "Rolex",
    category: "Accessories",
    images: ["/placeholder-product.jpg"],
    priceUSD: 14300.0,
    rating: 5.0,
    reviewCount: 234,
    tags: ["luxury", "watch", "investment"],
    inStock: false,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_010",
    externalId: "B0BSHF8JVQ",
    source: "amazon" as const,
    title: "Dyson Airwrap Complete",
    description: "Multi-styler with Coanda technology for curling, smoothing, and drying",
    brand: "Dyson",
    category: "Beauty",
    images: ["/placeholder-product.jpg"],
    priceUSD: 599.0,
    rating: 4.6,
    reviewCount: 4521,
    tags: ["hair-styling", "technology", "premium"],
    inStock: false,
    isFeatured: false,
    badge: "sale" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_011",
    source: "manual" as const,
    title: "Chanel No. 5 Eau de Parfum",
    description: "Timeless floral aldehyde fragrance in iconic bottle",
    brand: "Chanel",
    category: "Beauty",
    images: ["/placeholder-product.jpg"],
    priceUSD: 138.0,
    rating: 4.8,
    reviewCount: 8765,
    tags: ["fragrance", "luxury", "classic"],
    inStock: true,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "g1_012",
    externalId: "B0CWNQT3C7",
    source: "amazon" as const,
    title: "Samsung Galaxy S24 Ultra",
    description: "AI-powered smartphone with 200MP camera and S Pen",
    brand: "Samsung",
    category: "Electronics",
    images: ["/placeholder-product.jpg"],
    priceUSD: 1299.0,
    rating: 4.7,
    reviewCount: 6543,
    tags: ["smartphone", "flagship", "camera"],
    inStock: true,
    isFeatured: true,
    badge: "new" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function seedCatalog() {
  const client = new MongoClient(uri!);

  try {
    await client.connect();
    console.log("✓ Connected to MongoDB");

    const db = client.db(process.env.MONGODB_DB_NAME || "g1ass_catalog");
    const collection = db.collection(
      process.env.MONGODB_CATALOG_COLLECTION || "products"
    );

    await collection.deleteMany({});
    console.log("✓ Cleared existing products");

    const result = await collection.insertMany(sampleProducts);
    console.log(`✓ Inserted ${result.insertedCount} products`);

    await collection.createIndex(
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
    );
    console.log("✓ Created text search index");

    await collection.createIndex(
      { category: 1, inStock: 1, priceUSD: 1, rating: -1 },
      { name: "filter_category_stock_price_rating_idx" }
    );
    console.log("✓ Created filter index");

    await collection.createIndex(
      { source: 1, externalId: 1 },
      {
        name: "source_external_id_idx",
        unique: true,
        partialFilterExpression: { externalId: { $exists: true, $type: "string" } },
      }
    );
    console.log("✓ Created source sync index");

    console.log("\n🎉 Catalog seeding complete!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

seedCatalog();
