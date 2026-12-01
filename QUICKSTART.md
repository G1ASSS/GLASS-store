# G1ASS Store - Quick Start Guide

Get your luxury e-commerce platform running in 5 minutes!

---

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
cd g1ass-store
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env.local
```

**Minimum required variables:**

```bash
# PostgreSQL (get free tier from Supabase or Neon)
DATABASE_URL="postgresql://user:password@host:5432/g1ass_store"

# MongoDB Atlas (free tier available)
MONGODB_URI="mongodb+srv://user:password@cluster.mongodb.net/"
MONGODB_DB_NAME=g1ass_catalog
MONGODB_CATALOG_COLLECTION=products

# NextAuth (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000
```

### 3. Initialize Databases

**PostgreSQL:**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

**MongoDB:**
```bash
npm run seed:catalog
```

### 4. Start Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🎯 What You Get Out of the Box

### Frontend Features
- ✅ 12 luxury products ready to browse
- ✅ Full shopping cart with promo codes
- ✅ Wishlist functionality
- ✅ Product search and filters
- ✅ Dark/Light mode
- ✅ 6 languages (EN, MM, TH, ZH, ES, FR)
- ✅ Mobile-responsive design

### Backend Features
- ✅ MongoDB product catalog API
- ✅ PostgreSQL user/order management
- ✅ Cart/Wishlist persistence
- ✅ Order tracking system
- ✅ Payment integration stubs
- ✅ Admin dashboard

---

## 📱 Test the App

### Browse Products
1. Visit homepage at http://localhost:3000
2. Click "Shop Now" or scroll to Featured Collection
3. Click any product to view details

### Search & Filter
1. Click search icon in header
2. Type "airpods" or "nike"
3. See live results
4. Or visit `/search` for advanced filters

### Shopping Cart
1. Add products to cart
2. Try promo codes: `WELCOME10`, `GLASS20`, `FREESHIP`
3. Proceed to checkout (3-step flow)

### Admin Dashboard
Visit http://localhost:3000/admin to see:
- Product management
- Analytics dashboard
- Inventory tracking

---

## 🔧 Optional Integrations

### Add OAuth Authentication

**Google:**
1. Create OAuth app at https://console.cloud.google.com
2. Add to `.env.local`:
```bash
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```

**Facebook:**
1. Create app at https://developers.facebook.com
2. Add to `.env.local`:
```bash
FACEBOOK_CLIENT_ID=your-app-id
FACEBOOK_CLIENT_SECRET=your-app-secret
```

### Add Payment Processing

**Stripe:**
```bash
npm install stripe
```
Add to `.env.local`:
```bash
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

**KPay/WavePay (Myanmar):**
Contact providers for API credentials and add to `.env.local`

---

## 📊 Database Tools

### Prisma Studio (PostgreSQL GUI)
```bash
npm run prisma:studio
```
Opens at http://localhost:5555

### MongoDB Compass
Download from https://www.mongodb.com/products/compass
Connect using your `MONGODB_URI`

---

## 🎨 Customization

### Change Brand Colors
Edit `src/app/globals.css`:
```css
--g1-gold: #c8a97e;  /* Your brand color */
```

### Add Products
1. Use admin dashboard at `/admin`
2. Or seed more via `scripts/seed-catalog.ts`
3. Or use API: `POST /api/admin/products`

### Modify Promo Codes
Edit `src/stores/cart-store.ts`:
```typescript
export const AVAILABLE_PROMOS: PromoCode[] = [
  { code: "YOURCODE", discount: 0.15, type: "percentage" },
  // Add more...
];
```

---

## 🐛 Troubleshooting

**"Cannot find module '@prisma/client'"**
```bash
npx prisma generate
```

**"MongoDB connection failed"**
- Check IP whitelist in MongoDB Atlas
- Verify connection string format

**"Port 3000 already in use"**
```bash
lsof -ti:3000 | xargs kill
npm run dev
```

**TypeScript errors**
```bash
npm run build
```
Only 1 expected error (ThemeProvider type from next-themes)

---

## 📚 Next Steps

1. **Read FEATURES.md** - See all 150+ features
2. **Read DEPLOYMENT.md** - Deploy to production
3. **Read README.md** - Full architecture details
4. **Explore `/admin`** - Manage your store
5. **Check API routes** - Build integrations

---

## 🆘 Need Help?

- Check `README.md` for architecture details
- See `DEPLOYMENT.md` for production setup
- Review `FEATURES.md` for complete feature list
- Inspect API routes in `src/app/api/`

---

**You're all set! Happy building! 🚀**
