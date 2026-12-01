# G1ASS Store

> **Where Obsidian Meets Glass** — Luxury Cross-Border AI-Driven E-Commerce

A premium, glassmorphism-themed e-commerce platform with AI-powered product curation, dynamic pricing, and multi-language support.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS v4 |
| **UI** | Framer Motion, Lucide Icons, Glassmorphism Design System |
| **Catalog DB** | MongoDB (flexible product schemas) |
| **Transactions DB** | PostgreSQL (ACID-compliant orders & users) |
| **Search** | Elasticsearch (multi-language fuzzy search) |
| **Cache** | Redis (sessions, rate limiting, cart state) |
| **Storage** | AWS S3 + Cloudflare CDN |
| **AI** | OpenAI GPT-4 (auto-translation, recommendations) |
| **Payments** | Stripe, KPay, WavePay, CBPay |
| **Auth** | NextAuth.js / Clerk (Google, Facebook, Phone OTP) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Multi-Database Setup (Implemented)

This project now uses a split data architecture:

- **MongoDB Atlas** for product catalog (flexible metadata for Amazon/AliExpress ingestion)
- **PostgreSQL (Supabase/Neon compatible)** for users, addresses, orders, tracking, and transactions

### 1) Configure environment

Set these values in `.env.local`:

- `DATABASE_URL`
- `DATABASE_DIRECT_URL`
- `MONGODB_URI`
- `MONGODB_DB_NAME` (default: `g1ass_catalog`)
- `MONGODB_CATALOG_COLLECTION` (default: `products`)

### 2) Install and generate Prisma client

```bash
npm install
npx prisma generate
```

### 3) Run PostgreSQL migrations

```bash
npx prisma migrate dev --name init_multi_db
```

### 4) Indexing strategy

- **MongoDB indexes** are created by `ensureCatalogIndexes()` in `@src/lib/db/catalog-indexes.ts`
  - Text index: `title, description, brand, category, tags`
  - Filter index: `category, inStock, priceUSD, rating`
  - Source sync index: `source + externalId` (unique/sparse)
  - Badge/feed index: `badge, isFeatured, updatedAt`
- **PostgreSQL indexes** are defined in `prisma/schema.prisma`
  - `User`: membership and createdAt
  - `Order`: userId+createdAt, status+createdAt, paymentStatus+createdAt
  - `Transaction`: provider/providerRef, status+createdAt, userId+createdAt
  - `Address`, `OrderItem`, and `TrackingEvent` query-focused indexes

### 5) API boundaries

**Catalog (MongoDB)**
- `GET /api/catalog` - Search/filter products with query params
- `GET /api/catalog?id=X` - Get single product by ID

**Orders (PostgreSQL via Prisma)**
- `GET /api/orders?userId=X` - List user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details with tracking
- `PATCH /api/orders/[id]` - Update order status or payment status

**Cart & Wishlist (PostgreSQL)**
- `GET /api/cart?userId=X` - Get user cart items
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart?userId=X&productId=Y` - Remove from cart
- `GET /api/wishlist?userId=X` - Get wishlist items
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist?userId=X&productId=Y` - Remove from wishlist

**Checkout**
- `POST /api/checkout` - Process checkout and create order

**User Management**
- `GET /api/user?userId=X` - Get user profile
- `PUT /api/user` - Update user profile

**Authentication**
- NextAuth.js at `/api/auth/[...nextauth]`
- Supports Google, Facebook OAuth

---

## Frontend Integration

### React Query Hooks

**Catalog**
```typescript
import { useCatalog, useProduct } from "@/lib/hooks/use-catalog";

// Search/filter products
const { data: products, isLoading } = useCatalog({
  q: "headphones",
  category: "Electronics",
  inStock: true,
  sortBy: "price_asc",
  limit: 24
});

// Get single product
const { data: product, isLoading } = useProduct("g1_001");
```

### Pages Using Catalog API

- **Search Page** (`/search`) - Live search with filters
- **Product Detail** (`/product/[id]`) - Single product fetch
- **Featured Grid** (Homepage) - Featured products
- **Recommendations** (Homepage) - Top-rated products
- **Search Overlay** (Header) - Live search results

---

## Seeding Data

### Seed MongoDB Catalog

```bash
npm run seed:catalog
```

This populates MongoDB with 12 sample products including:
- Apple AirPods Pro, iPhone cases
- Nike sneakers, Hermès bags
- Dior foundation, Tom Ford perfume
- MacBook Pro, Sony headphones
- Rolex watches, Dyson Airwrap

### Run PostgreSQL Migrations

```bash
npx prisma migrate dev --name init_multi_db
```

This creates tables for:
- Users, Accounts, Sessions (NextAuth)
- Addresses, Orders, OrderItems, TrackingEvents
- Transactions, CartItems, WishlistItems

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── navigation/         # Header, Mobile Bottom Nav (iOS 26)
│   ├── sections/           # Hero, Featured Grid, etc.
│   └── ui/                 # Button, GlassCard, Skeleton, ErrorOverlay
├── config/                 # Site configuration
├── i18n/
│   └── locales/            # EN, MM, TH, ZH, ES, FR translations
├── lib/                    # Utilities, design tokens
├── providers/              # Theme, Auth providers
├── services/
│   ├── ai/                 # GPT-4 translation & brand voice
│   ├── auth/               # Authentication config
│   ├── payments/           # KPay, WavePay, Stripe, PayPal
│   ├── pricing/            # Dynamic pricing engine
│   ├── scraper/            # Amazon/AliExpress ingestion
│   ├── search/             # Elasticsearch integration
│   └── storage/            # AWS S3 / CDN
└── types/                  # TypeScript type definitions
```

## Design System

- **Theme**: Luxury Minimalist — Obsidian & Glass (Glassmorphism)
- **Primary Mode**: Deep Dark (`#09090b` base)
- **Secondary Mode**: Elegant Light (`#fafafa` base)
- **Brand Gold**: `#c8a97e`
- **Glass Effects**: Multi-layer blur with subtle borders and shadow depth

## Dynamic Pricing Formula

```
Final Price = (Original Price × FX Rate) + International Shipping + Profit Margin
```

## Supported Languages

🇬🇧 English · 🇲🇲 Myanmar · 🇹🇭 Thai · 🇨🇳 Chinese · 🇪🇸 Spanish · 🇫🇷 French
