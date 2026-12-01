# G1ASS Store - Testing Guide

Comprehensive testing strategies and examples for the G1ASS Store platform.

---

## 🧪 Testing Stack (Ready to Add)

```bash
# Install testing dependencies
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D jest jest-environment-jsdom
npm install -D @types/jest
npm install -D vitest @vitest/ui
npm install -D playwright @playwright/test
```

---

## 📋 Test Categories

### 1. Unit Tests
Test individual functions and components in isolation.

### 2. Integration Tests
Test API routes and database interactions.

### 3. E2E Tests
Test complete user flows with Playwright.

### 4. Performance Tests
Test load times and API response times.

---

## 🎯 Unit Testing Examples

### Testing Utility Functions

```typescript
// __tests__/lib/utils.test.ts
import { formatPrice, cn } from "@/lib/utils";

describe("formatPrice", () => {
  it("formats USD correctly", () => {
    expect(formatPrice(1234.56)).toBe("$1,234.56");
  });

  it("handles zero", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("handles large numbers", () => {
    expect(formatPrice(1000000)).toBe("$1,000,000.00");
  });
});

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("text-red", "bg-blue")).toBe("text-red bg-blue");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });
});
```

### Testing React Components

```typescript
// __tests__/components/ui/button.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders children correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    fireEvent.click(screen.getByText("Click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies variant classes", () => {
    render(<Button variant="primary">Primary</Button>);
    const button = screen.getByText("Primary");
    expect(button).toHaveClass("bg-[#c8a97e]");
  });

  it("disables when disabled prop is true", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByText("Disabled")).toBeDisabled();
  });
});
```

### Testing Zustand Stores

```typescript
// __tests__/stores/cart-store.test.ts
import { useCartStore } from "@/stores/cart-store";
import { act } from "@testing-library/react";

describe("Cart Store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("adds item to cart", () => {
    const product = {
      id: "test-1",
      title: "Test Product",
      priceUSD: 100,
      // ... other required fields
    };

    act(() => {
      useCartStore.getState().addItem(product, 2);
    });

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("calculates total correctly", () => {
    const product1 = { id: "1", priceUSD: 100, /* ... */ };
    const product2 = { id: "2", priceUSD: 50, /* ... */ };

    act(() => {
      useCartStore.getState().addItem(product1, 2);
      useCartStore.getState().addItem(product2, 1);
    });

    const total = useCartStore.getState().getTotal();
    expect(total).toBe(250); // (100 * 2) + (50 * 1)
  });

  it("applies promo code correctly", () => {
    act(() => {
      useCartStore.getState().applyPromo("WELCOME10");
    });

    const promo = useCartStore.getState().appliedPromo;
    expect(promo?.code).toBe("WELCOME10");
    expect(promo?.discount).toBe(0.1);
  });
});
```

---

## 🔌 Integration Testing Examples

### Testing API Routes

```typescript
// __tests__/api/catalog.test.ts
import { GET } from "@/app/api/catalog/route";

describe("/api/catalog", () => {
  it("returns products for search query", async () => {
    const request = new Request(
      "http://localhost:3000/api/catalog?q=airpods"
    );
    
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.products).toBeInstanceOf(Array);
    expect(data.products.length).toBeGreaterThan(0);
  });

  it("filters by category", async () => {
    const request = new Request(
      "http://localhost:3000/api/catalog?category=Electronics"
    );
    
    const response = await GET(request);
    const data = await response.json();

    expect(data.products.every((p: any) => p.category === "Electronics")).toBe(true);
  });

  it("returns single product by ID", async () => {
    const request = new Request(
      "http://localhost:3000/api/catalog?id=g1_001"
    );
    
    const response = await GET(request);
    const data = await response.json();

    expect(data.product).toBeDefined();
    expect(data.product.id).toBe("g1_001");
  });
});
```

### Testing Database Operations

```typescript
// __tests__/repositories/order-repository.test.ts
import { createOrder, updateOrderStatus } from "@/lib/repositories/order-repository";
import { prisma } from "@/lib/db/postgres";

describe("Order Repository", () => {
  afterEach(async () => {
    // Clean up test data
    await prisma.order.deleteMany({
      where: { userId: "test-user" },
    });
  });

  it("creates order successfully", async () => {
    const orderData = {
      userId: "test-user",
      subtotal: 100,
      shippingCost: 10,
      total: 110,
      currency: "USD",
      paymentMethod: "stripe",
      items: [
        {
          productId: "g1_001",
          title: "Test Product",
          image: "/test.jpg",
          quantity: 1,
          unitPrice: 100,
          total: 100,
        },
      ],
    };

    const order = await createOrder(orderData);

    expect(order.id).toBeDefined();
    expect(order.total).toBe(110);
    expect(order.status).toBe("pending");
  });

  it("updates order status", async () => {
    const order = await createOrder({
      userId: "test-user",
      total: 100,
      // ... other fields
    });

    const updated = await updateOrderStatus(order.id, "shipped", "Package dispatched");

    expect(updated.status).toBe("shipped");
  });
});
```

---

## 🎭 E2E Testing with Playwright

### Installation

```bash
npm install -D @playwright/test
npx playwright install
```

### Example E2E Tests

```typescript
// e2e/shopping-flow.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Shopping Flow", () => {
  test("complete purchase flow", async ({ page }) => {
    // 1. Visit homepage
    await page.goto("http://localhost:3000");
    await expect(page).toHaveTitle(/G1ASS Store/);

    // 2. Search for product
    await page.click('[aria-label="Search"]');
    await page.fill('input[placeholder*="Search"]', "airpods");
    await page.press('input[placeholder*="Search"]', "Enter");

    // 3. Click first product
    await page.click(".product-card:first-child");
    await expect(page).toHaveURL(/\/product\//);

    // 4. Add to cart
    await page.click('button:has-text("Add to Cart")');
    await expect(page.locator(".toast")).toContainText("Added to cart");

    // 5. Go to cart
    await page.click('[aria-label="Cart"]');
    await expect(page).toHaveURL("/cart");

    // 6. Proceed to checkout
    await page.click('button:has-text("Checkout")');
    await expect(page).toHaveURL("/checkout");

    // 7. Fill shipping info
    await page.fill('input[name="fullName"]', "John Doe");
    await page.fill('input[name="phone"]', "+1234567890");
    await page.fill('input[name="addressLine1"]', "123 Main St");
    await page.fill('input[name="city"]', "New York");

    // 8. Continue to payment
    await page.click('button:has-text("Continue")');

    // 9. Select payment method
    await page.click('input[value="stripe"]');

    // 10. Place order
    await page.click('button:has-text("Place Order")');
    await expect(page).toHaveURL(/\/orders\//);
  });

  test("add to wishlist", async ({ page }) => {
    await page.goto("http://localhost:3000");
    
    // Click wishlist button on first product
    await page.click(".product-card:first-child [aria-label*=\"wishlist\"]");
    
    // Go to wishlist page
    await page.click('[href="/wishlist"]');
    await expect(page).toHaveURL("/wishlist");
    
    // Verify product is in wishlist
    const items = await page.locator(".wishlist-item").count();
    expect(items).toBeGreaterThan(0);
  });
});
```

### Visual Regression Testing

```typescript
// e2e/visual.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Visual Regression", () => {
  test("homepage matches snapshot", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page).toHaveScreenshot("homepage.png");
  });

  test("product page matches snapshot", async ({ page }) => {
    await page.goto("http://localhost:3000/product/g1_001");
    await expect(page).toHaveScreenshot("product-page.png");
  });

  test("cart page matches snapshot", async ({ page }) => {
    await page.goto("http://localhost:3000/cart");
    await expect(page).toHaveScreenshot("cart-page.png");
  });
});
```

---

## ⚡ Performance Testing

### API Response Time Test

```typescript
// __tests__/performance/api.test.ts
describe("API Performance", () => {
  it("catalog search responds within 500ms", async () => {
    const start = Date.now();
    
    const response = await fetch(
      "http://localhost:3000/api/catalog?q=airpods"
    );
    
    const duration = Date.now() - start;
    
    expect(response.ok).toBe(true);
    expect(duration).toBeLessThan(500);
  });

  it("handles concurrent requests", async () => {
    const requests = Array.from({ length: 10 }, () =>
      fetch("http://localhost:3000/api/catalog?limit=10")
    );

    const start = Date.now();
    const responses = await Promise.all(requests);
    const duration = Date.now() - start;

    expect(responses.every((r) => r.ok)).toBe(true);
    expect(duration).toBeLessThan(2000); // All 10 requests in < 2s
  });
});
```

### Load Testing with k6

```javascript
// k6/load-test.js
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 20 },  // Ramp up to 20 users
    { duration: "1m", target: 20 },   // Stay at 20 users
    { duration: "30s", target: 0 },   // Ramp down
  ],
};

export default function () {
  const res = http.get("http://localhost:3000/api/catalog?limit=10");
  
  check(res, {
    "status is 200": (r) => r.status === 200,
    "response time < 500ms": (r) => r.timings.duration < 500,
  });

  sleep(1);
}
```

Run with: `k6 run k6/load-test.js`

---

## 🔍 Testing Checklist

### Before Deployment

- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] E2E tests cover critical flows
- [ ] API response times < 500ms
- [ ] No console errors in browser
- [ ] Mobile responsiveness tested
- [ ] Dark/light mode works
- [ ] All forms validate correctly
- [ ] Payment flow tested (sandbox)
- [ ] Email templates render correctly
- [ ] Database migrations run successfully
- [ ] Environment variables documented
- [ ] Rate limiting works
- [ ] Webhooks tested
- [ ] Image uploads work
- [ ] Search autocomplete works
- [ ] Real-time updates work

---

## 📊 Test Coverage Goals

- **Unit Tests**: 80%+ coverage
- **Integration Tests**: All API routes
- **E2E Tests**: All critical user flows
- **Performance**: < 500ms API response
- **Load**: Handle 100+ concurrent users

---

## 🛠️ Running Tests

```bash
# Unit tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage

# E2E tests
npx playwright test

# E2E with UI
npx playwright test --ui

# Specific test file
npm test -- cart-store.test.ts

# Performance tests
npm run test:performance

# Load tests
k6 run k6/load-test.js
```

---

## 🐛 Debugging Tests

### Enable Debug Mode

```bash
# Jest
DEBUG=* npm test

# Playwright
PWDEBUG=1 npx playwright test
```

### VS Code Configuration

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Jest Tests",
      "program": "${workspaceFolder}/node_modules/.bin/jest",
      "args": ["--runInBand"],
      "console": "integratedTerminal"
    }
  ]
}
```

---

**Testing is crucial for production readiness. Start with critical flows and expand coverage over time!** 🧪
