# G1ASS Store Deployment Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier works)
- PostgreSQL database (Supabase/Neon/Railway)
- Google/Facebook OAuth apps (optional, for auth)

---

## Step 1: Clone and Install

```bash
cd g1ass-store
npm install
```

---

## Step 2: Environment Setup

Create `.env.local` with the following variables:

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_DEFAULT_CURRENCY=MMK

# PostgreSQL (Supabase/Neon)
DATABASE_URL="postgresql://user:password@host:5432/g1ass_store"
DATABASE_DIRECT_URL="postgresql://user:password@host:5432/g1ass_store"

# MongoDB Atlas
MONGODB_URI="mongodb+srv://user:password@cluster.mongodb.net/?retryWrites=true&w=majority"
MONGODB_DB_NAME=g1ass_catalog
MONGODB_CATALOG_COLLECTION=products

# NextAuth (optional)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret

# OpenAI (optional, for AI features)
OPENAI_API_KEY=sk-...
```

---

## Step 3: Database Setup

### PostgreSQL Migration

```bash
npx prisma generate
npx prisma migrate dev --name init_multi_db
```

This creates all required tables for users, orders, cart, wishlist, etc.

### MongoDB Catalog Seeding

```bash
npm run seed:catalog
```

This populates MongoDB with 12 sample products and creates optimized indexes.

---

## Step 4: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Step 5: Production Build

```bash
npm run build
npm start
```

---

## Deployment Platforms

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Railway

1. Create new project
2. Add PostgreSQL service
3. Connect GitHub repo
4. Add environment variables
5. Deploy

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Post-Deployment Checklist

- [ ] Run Prisma migrations on production database
- [ ] Seed MongoDB catalog with products
- [ ] Configure OAuth redirect URIs
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Enable CDN for static assets
- [ ] Configure domain and SSL
- [ ] Test checkout flow end-to-end
- [ ] Set up backup strategy for databases

---

## Troubleshooting

**Prisma Client errors**
```bash
npx prisma generate
```

**MongoDB connection issues**
- Check IP whitelist in MongoDB Atlas
- Verify connection string format

**NextAuth errors**
- Ensure NEXTAUTH_SECRET is set
- Verify OAuth redirect URIs match

**Build failures**
- Clear `.next` folder
- Delete `node_modules` and reinstall
