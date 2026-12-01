# G1ASS Store - API Examples

Complete examples for all API endpoints with request/response samples.

---

## 📦 Catalog API

### Search Products

**Request:**
```bash
GET /api/catalog?q=airpods&category=Electronics&inStock=true&sortBy=price_asc&limit=10
```

**Response:**
```json
{
  "products": [
    {
      "id": "g1_001",
      "title": "Apple AirPods Pro (2nd Generation)",
      "brand": "Apple",
      "category": "Electronics",
      "priceUSD": 249.0,
      "rating": 4.8,
      "reviewCount": 12847,
      "inStock": true,
      "images": ["/placeholder-product.jpg"],
      "badge": "bestseller"
    }
  ],
  "total": 1
}
```

### Get Single Product

**Request:**
```bash
GET /api/catalog?id=g1_001
```

**Response:**
```json
{
  "product": {
    "id": "g1_001",
    "title": "Apple AirPods Pro (2nd Generation)",
    "description": "Active Noise Cancellation...",
    "brand": "Apple",
    "category": "Electronics",
    "priceUSD": 249.0,
    "rating": 4.8,
    "reviewCount": 12847,
    "tags": ["wireless", "noise-cancelling", "premium"],
    "inStock": true,
    "isFeatured": true,
    "badge": "bestseller",
    "source": "amazon",
    "externalId": "B08N5WRWNW"
  }
}
```

---

## 🛒 Cart API

### Get Cart

**Request:**
```bash
GET /api/cart?userId=user_123
```

**Response:**
```json
{
  "items": [
    {
      "id": "cart_001",
      "userId": "user_123",
      "productId": "g1_001",
      "quantity": 2,
      "productData": {
        "title": "Apple AirPods Pro",
        "priceUSD": 249.0,
        "image": "/placeholder-product.jpg"
      },
      "createdAt": "2026-03-16T06:00:00.000Z"
    }
  ]
}
```

### Add to Cart

**Request:**
```bash
POST /api/cart
Content-Type: application/json

{
  "userId": "user_123",
  "productId": "g1_001",
  "quantity": 1,
  "productData": {
    "title": "Apple AirPods Pro",
    "priceUSD": 249.0,
    "image": "/placeholder-product.jpg"
  }
}
```

**Response:**
```json
{
  "item": {
    "id": "cart_001",
    "userId": "user_123",
    "productId": "g1_001",
    "quantity": 1,
    "createdAt": "2026-03-16T06:00:00.000Z"
  }
}
```

### Remove from Cart

**Request:**
```bash
DELETE /api/cart?userId=user_123&productId=g1_001
```

**Response:**
```json
{
  "success": true
}
```

---

## ❤️ Wishlist API

### Get Wishlist

**Request:**
```bash
GET /api/wishlist?userId=user_123
```

**Response:**
```json
{
  "items": [
    {
      "id": "wish_001",
      "userId": "user_123",
      "productId": "g1_007",
      "productData": {
        "title": "Hermès Birkin 30",
        "priceUSD": 12000.0
      },
      "createdAt": "2026-03-16T06:00:00.000Z"
    }
  ]
}
```

### Add to Wishlist

**Request:**
```bash
POST /api/wishlist
Content-Type: application/json

{
  "userId": "user_123",
  "productId": "g1_007",
  "productData": {
    "title": "Hermès Birkin 30",
    "priceUSD": 12000.0,
    "image": "/placeholder-product.jpg"
  }
}
```

---

## 🛍️ Orders API

### Create Order

**Request:**
```bash
POST /api/orders
Content-Type: application/json

{
  "userId": "user_123",
  "shippingAddressId": "addr_001",
  "subtotal": 498.0,
  "shippingCost": 15.0,
  "total": 513.0,
  "currency": "USD",
  "paymentMethod": "stripe",
  "items": [
    {
      "productId": "g1_001",
      "title": "Apple AirPods Pro",
      "image": "/placeholder-product.jpg",
      "quantity": 2,
      "unitPrice": 249.0,
      "total": 498.0
    }
  ]
}
```

**Response:**
```json
{
  "order": {
    "id": "order_123",
    "userId": "user_123",
    "status": "pending",
    "paymentStatus": "pending",
    "subtotal": 498.0,
    "shippingCost": 15.0,
    "total": 513.0,
    "currency": "USD",
    "createdAt": "2026-03-16T06:00:00.000Z"
  }
}
```

### Get Order Details

**Request:**
```bash
GET /api/orders/order_123
```

**Response:**
```json
{
  "order": {
    "id": "order_123",
    "status": "shipped",
    "paymentStatus": "paid",
    "items": [...],
    "trackingEvents": [
      {
        "status": "shipped",
        "note": "Package dispatched",
        "timestamp": "2026-03-16T08:00:00.000Z"
      }
    ],
    "shippingAddress": {...}
  }
}
```

### Update Order Status

**Request:**
```bash
PATCH /api/orders/order_123
Content-Type: application/json

{
  "status": "shipped",
  "note": "Package dispatched from warehouse"
}
```

---

## 💳 Checkout API

### Process Checkout

**Request:**
```bash
POST /api/checkout
Content-Type: application/json

{
  "userId": "user_123",
  "shippingAddressId": "addr_001",
  "items": [
    {
      "productId": "g1_001",
      "title": "Apple AirPods Pro",
      "image": "/placeholder-product.jpg",
      "quantity": 2,
      "unitPrice": 249.0,
      "total": 498.0
    }
  ],
  "subtotal": 498.0,
  "shippingCost": 15.0,
  "total": 513.0,
  "currency": "USD",
  "paymentMethod": "stripe",
  "promoCode": "WELCOME10",
  "paymentDetails": {
    "transactionId": "pi_123456",
    "status": "success"
  }
}
```

**Response:**
```json
{
  "order": {
    "id": "order_123",
    "userId": "user_123",
    "status": "pending",
    "paymentStatus": "paid",
    "total": 513.0
  }
}
```

---

## 💰 Payment APIs

### Stripe Payment Intent

**Request:**
```bash
POST /api/payments/stripe
Content-Type: application/json

{
  "action": "create",
  "amount": 513.0,
  "currency": "usd"
}
```

**Response:**
```json
{
  "paymentIntent": {
    "id": "pi_1234567890",
    "amount": 513.0,
    "currency": "usd",
    "status": "pending",
    "clientSecret": "pi_1234567890_secret_abc123"
  }
}
```

### KPay Payment

**Request:**
```bash
POST /api/payments/kpay
Content-Type: application/json

{
  "action": "create",
  "merchantId": "merchant_123",
  "amount": 513.0,
  "currency": "MMK",
  "orderId": "order_123",
  "callbackUrl": "https://g1ass.store/payment/callback"
}
```

**Response:**
```json
{
  "payment": {
    "transactionId": "kpay_1234567890",
    "status": "pending",
    "paymentUrl": "https://kbzpay.com/pay/1234567890"
  }
}
```

---

## 👤 User API

### Get User Profile

**Request:**
```bash
GET /api/user?userId=user_123
```

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe",
    "membershipTier": "gold",
    "locale": "en",
    "currency": "USD",
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
}
```

### Update User Profile

**Request:**
```bash
PUT /api/user
Content-Type: application/json

{
  "id": "user_123",
  "name": "John Smith",
  "locale": "mm",
  "currency": "MMK"
}
```

---

## 📊 Admin APIs

### Get Analytics

**Request:**
```bash
GET /api/analytics?period=30d
```

**Response:**
```json
{
  "analytics": {
    "orders": {
      "total": 1234,
      "growth": "+23%",
      "byStatus": [
        { "status": "pending", "count": 45 },
        { "status": "shipped", "count": 789 }
      ]
    },
    "revenue": {
      "total": 124592.0,
      "growth": "+32%",
      "currency": "USD"
    },
    "products": {
      "total": 12,
      "inStock": 10,
      "outOfStock": 2,
      "growth": "+12%"
    },
    "users": {
      "total": 8492,
      "new": 234,
      "growth": "+18%"
    }
  }
}
```

### Create Product (Admin)

**Request:**
```bash
POST /api/admin/products
Content-Type: application/json

{
  "title": "New Product",
  "brand": "Brand Name",
  "category": "Electronics",
  "priceUSD": 299.0,
  "description": "Product description",
  "images": ["/image.jpg"],
  "inStock": true,
  "isFeatured": false,
  "tags": ["new", "tech"]
}
```

### Get Inventory Status

**Request:**
```bash
GET /api/inventory?threshold=10
```

**Response:**
```json
{
  "lowStock": [],
  "outOfStock": [
    {
      "id": "g1_009",
      "title": "Rolex Submariner",
      "category": "Accessories"
    }
  ],
  "byCategory": [
    {
      "category": "Electronics",
      "total": 5,
      "inStock": 5,
      "outOfStock": 0
    }
  ]
}
```

---

## 🧪 Testing with cURL

### Quick Test - Search Products
```bash
curl http://localhost:3000/api/catalog?q=airpods
```

### Quick Test - Get Cart
```bash
curl http://localhost:3000/api/cart?userId=test_user
```

### Quick Test - Add to Cart
```bash
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test_user",
    "productId": "g1_001",
    "quantity": 1,
    "productData": {"title": "Test Product", "priceUSD": 100}
  }'
```

---

## 📝 Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "details": "Detailed error information"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (missing parameters)
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

**Ready to integrate? Start with the catalog API and build from there!** 🚀
