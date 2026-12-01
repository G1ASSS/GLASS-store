# 🗄️ Database Setup Guide - MongoDB Atlas & PostgreSQL

Complete step-by-step guide to set up both databases for G1ASS Store.

---

## 📊 Part 1: MongoDB Atlas Setup (Product Catalog)

### **Step 1: Create MongoDB Atlas Account**

1. **Visit MongoDB Atlas**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Click "Try Free" or "Start Free"

2. **Sign Up**
   - Use Google/GitHub account (fastest)
   - OR create account with email
   - Verify your email if required

3. **Complete Profile** (if prompted)
   - Select "I'm learning MongoDB"
   - Choose "Node.js" as your preferred language
   - Click "Finish"

---

### **Step 2: Create a Free Cluster**

1. **Choose Deployment Type**
   - Click "Create" or "Build a Database"
   - Select **"M0 FREE"** tier (512MB storage, perfect for development)

2. **Select Cloud Provider & Region**
   - **Provider:** AWS (recommended) or Google Cloud
   - **Region:** Choose closest to you (e.g., Singapore, Tokyo, US East)
   - Click "Create Deployment" or "Create Cluster"

3. **Security Setup**
   
   **A. Create Database User:**
   - Username: `g1ass_admin` (or your choice)
   - Password: Click "Autogenerate Secure Password" and **COPY IT**
   - OR create your own strong password
   - Click "Create Database User"
   
   **B. Add IP Address:**
   - Click "Add My Current IP Address"
   - OR click "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Click "Add Entry"
   - Click "Finish and Close"

4. **Wait for Cluster Creation**
   - Takes 1-3 minutes
   - You'll see "Cluster0" (or your cluster name) with a green status

---

### **Step 3: Get Connection String**

1. **Click "Connect"** on your cluster
2. **Choose Connection Method:**
   - Select "Drivers"
   - Driver: **Node.js**
   - Version: **6.8 or later**

3. **Copy Connection String**
   ```
   mongodb+srv://g1ass_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

4. **Replace `<password>`** with your actual password
   ```
   mongodb+srv://g1ass_admin:YourActualPassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

5. **Save this connection string** - you'll need it for `.env.local`

---

### **Step 4: Create Database and Collection**

1. **Go to "Browse Collections"**
   - Click "Browse Collections" button
   - Click "Add My Own Data"

2. **Create Database:**
   - Database name: `g1ass_catalog`
   - Collection name: `products`
   - Click "Create"

3. **Done!** Your MongoDB is ready.

---

## 🐘 Part 2: PostgreSQL Setup (Supabase)

### **Step 1: Create Supabase Account**

1. **Visit Supabase**
   - Go to: https://supabase.com
   - Click "Start your project"

2. **Sign Up**
   - Use GitHub account (recommended)
   - OR use email/password
   - Authorize Supabase if using GitHub

---

### **Step 2: Create New Project**

1. **Click "New Project"**
   - Organization: Select or create one
   - Project name: `g1ass-store`
   - Database Password: **Generate a strong password and SAVE IT**
   - Region: Choose closest to you
   - Pricing Plan: **Free** (500MB database, perfect for development)

2. **Click "Create new project"**
   - Wait 2-3 minutes for setup

---

### **Step 3: Get Database Connection Strings**

1. **Go to Project Settings**
   - Click the gear icon (⚙️) in sidebar
   - Click "Database" in the left menu

2. **Find Connection Strings**
   - Scroll to "Connection string" section
   - You'll see multiple formats

3. **Copy These Two Strings:**

   **A. Connection Pooling (for Prisma):**
   - Mode: **Transaction**
   - Copy the URI that looks like:
   ```
   postgresql://postgres.xxxxx:password@aws-0-region.pooler.supabase.com:6543/postgres
   ```
   - This is your `DATABASE_URL`

   **B. Direct Connection:**
   - Mode: **Session**
   - Copy the URI that looks like:
   ```
   postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres
   ```
   - This is your `DATABASE_DIRECT_URL`

4. **Replace `[YOUR-PASSWORD]`** in both strings with your actual database password

---

## 🔐 Part 3: Configure Environment Variables

### **Step 1: Create `.env.local` File**

In your project root (`/Users/user/Desktop/G1ASS Store/g1ass-store/`), create a file named `.env.local`:

```bash
# ── Database: MongoDB (Product Catalog) ──
MONGODB_URI=mongodb+srv://g1ass_admin:YourPassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=g1ass_catalog
MONGODB_CATALOG_COLLECTION=products

# ── Database: PostgreSQL (Users, Orders, Transactions) ──
DATABASE_URL=postgresql://postgres.xxxxx:YourPassword@aws-0-region.pooler.supabase.com:6543/postgres
DATABASE_DIRECT_URL=postgresql://postgres:YourPassword@db.xxxxx.supabase.co:5432/postgres

# ── Authentication (NextAuth) ──
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here-generate-with-openssl

# ── Optional: OAuth Providers (can add later) ──
# GOOGLE_CLIENT_ID=
# GOOGLE_CLIENT_SECRET=
# FACEBOOK_CLIENT_ID=
# FACEBOOK_CLIENT_SECRET=
```

### **Step 2: Generate NEXTAUTH_SECRET**

Run this command in your terminal:
```bash
openssl rand -base64 32
```

Copy the output and paste it as `NEXTAUTH_SECRET` value.

---

## 🚀 Part 4: Initialize Databases

### **Step 1: Install Dependencies** (if not done)
```bash
cd "/Users/user/Desktop/G1ASS Store/g1ass-store"
npm install
```

### **Step 2: Generate Prisma Client**
```bash
npx prisma generate
```

### **Step 3: Run Database Migrations**
```bash
npx prisma migrate dev --name init
```

This will:
- Create all tables in PostgreSQL
- Set up relationships
- Create indexes

### **Step 4: Seed MongoDB Catalog**
```bash
npm run seed:catalog
```

This will:
- Connect to MongoDB
- Create indexes for search
- Insert 12 sample luxury products

---

## ✅ Part 5: Verify Setup

### **Check MongoDB:**
1. Go to MongoDB Atlas
2. Click "Browse Collections"
3. You should see `g1ass_catalog` > `products` with 12 documents

### **Check PostgreSQL:**
1. Go to Supabase Dashboard
2. Click "Table Editor" in sidebar
3. You should see tables: User, Account, Session, Order, etc.

### **Test the Application:**
```bash
npm run dev
```

Visit http://localhost:3000 and:
- Homepage should show products
- Search should work
- Product pages should load
- No more 500 errors!

---

## 🔧 Troubleshooting

### **MongoDB Connection Issues:**

**Error: "MongoServerError: bad auth"**
- Check your password in `MONGODB_URI`
- Make sure you replaced `<password>` with actual password
- Password should NOT contain special characters like `@`, `#`, `:` (or URL encode them)

**Error: "Could not connect to any servers"**
- Check IP whitelist in MongoDB Atlas
- Go to Network Access and add your IP or use 0.0.0.0/0

### **PostgreSQL Connection Issues:**

**Error: "Connection refused"**
- Check `DATABASE_URL` is correct
- Make sure you're using the **Transaction mode** pooling URL
- Verify password is correct

**Error: "SSL connection required"**
- Supabase requires SSL - this is already handled by Prisma

### **Prisma Migration Issues:**

**Error: "Environment variable not found"**
- Make sure `.env.local` exists in project root
- Restart your terminal/IDE after creating `.env.local`

**Error: "Schema is not in sync"**
- Run: `npx prisma generate`
- Then: `npx prisma migrate dev`

---

## 📝 Quick Reference

### **MongoDB Atlas Dashboard:**
https://cloud.mongodb.com

### **Supabase Dashboard:**
https://supabase.com/dashboard

### **Useful Commands:**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Open Prisma Studio (database GUI)
npx prisma studio

# Seed MongoDB
npm run seed:catalog

# Start dev server
npm run dev
```

---

## 🎉 Next Steps After Setup

1. ✅ Both databases connected
2. ✅ Tables created in PostgreSQL
3. ✅ Sample products in MongoDB
4. ✅ Environment variables configured
5. 🚀 **Application fully functional!**

You can now:
- Browse products
- Add to cart/wishlist
- Create orders
- Use admin dashboard
- Test all features

---

## 💡 Tips

- **Free Tier Limits:**
  - MongoDB: 512MB storage
  - Supabase: 500MB database, 2GB bandwidth/month
  - Perfect for development and small projects!

- **Security:**
  - Never commit `.env.local` to Git (already in `.gitignore`)
  - Use strong passwords
  - Restrict IP access in production

- **Backups:**
  - MongoDB Atlas: Automatic backups on paid tiers
  - Supabase: Point-in-time recovery on paid tiers
  - Export data regularly during development

---

**Need help? Check the error messages and refer to the Troubleshooting section above!**
