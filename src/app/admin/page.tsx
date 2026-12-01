"use client";

import { AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { ProductForm } from "@/components/admin/product-form";
import type { Product } from "@/types/product";
import { useToastStore } from "@/stores/toast-store";
import { formatPrice } from "@/lib/sample-data";
import { StatsCard } from "@/components/admin/stats-card";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { OrderList } from "@/components/admin/order-list";
import { InventoryAlerts } from "@/components/admin/inventory-alerts";
import { CustomerInsights } from "@/components/admin/customer-insights";
import { AdminAnalytics } from "@/components/admin/admin-analytics";
import { AdminPromotions } from "@/components/admin/admin-promotions";
import { AdminSettings } from "@/components/admin/admin-settings";
import { AdminPaymentVerification } from "@/components/admin/admin-payment-verification";
import { useOrderStore } from "@/stores/order-store";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders" | "customers" | "analytics" | "promotions" | "payments" | "settings">("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  
  const { data: products = [], isLoading, refetch } = useCatalog({ limit: 100 });
  const addToast = useToastStore((s) => s.addToast);
  const pendingPaymentsCount = useOrderStore((s) => s.getPendingCount());
  const allOrders = useOrderStore((s) => s.orders);
  const [liveAnalytics, setLiveAnalytics] = useState<{
    orders: { total: number; growth: string };
    revenue: { total: number; growth: string };
    users: { total: number; growth: string };
    products: { total: number; growth: string };
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/analytics?period=30d")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.analytics) setLiveAnalytics(data.analytics);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: "Total Products",
      value: String(liveAnalytics?.products.total ?? products.length),
      icon: Package,
      change: liveAnalytics?.products.growth ?? "0%",
      positive: true,
    },
    {
      label: "Total Orders",
      value: String(liveAnalytics?.orders.total ?? allOrders.length),
      icon: ShoppingCart,
      change: liveAnalytics?.orders.growth ?? "0%",
      positive: !(liveAnalytics?.orders.growth ?? "").startsWith("-"),
    },
    {
      label: "Total Users",
      value: String(liveAnalytics?.users.total ?? 0),
      icon: Users,
      change: liveAnalytics?.users.growth ?? "0%",
      positive: !(liveAnalytics?.users.growth ?? "").startsWith("-"),
    },
    {
      label: "Revenue",
      value: `$${(liveAnalytics?.revenue.total ?? 0).toLocaleString()}`,
      icon: DollarSign,
      change: liveAnalytics?.revenue.growth ?? "0%",
      positive: !(liveAnalytics?.revenue.growth ?? "").startsWith("-"),
    },
  ];

  const salesData = [
    { label: "Mon", value: 1200 },
    { label: "Tue", value: 1900 },
    { label: "Wed", value: 1500 },
    { label: "Thu", value: 2200 },
    { label: "Fri", value: 2800 },
    { label: "Sat", value: 3200 },
    { label: "Sun", value: 2600 },
  ];

  const ordersData = [
    { label: "Mon", value: 45 },
    { label: "Tue", value: 52 },
    { label: "Wed", value: 38 },
    { label: "Thu", value: 65 },
    { label: "Fri", value: 78 },
    { label: "Sat", value: 92 },
    { label: "Sun", value: 71 },
  ];

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddProduct = () => {
    setEditingProduct(undefined);
    setShowProductForm(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    try {
      const method = editingProduct ? "PUT" : "POST";
      const url = "/api/admin/products";
      
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct ? { ...productData, id: editingProduct.id } : productData),
      });

      if (!response.ok) throw new Error("Failed to save product");

      addToast({
        type: "success",
        title: editingProduct ? "Product updated" : "Product created",
        description: "Changes saved successfully",
      });

      refetch();
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch("/api/admin/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: productId }),
      });

      if (!response.ok) throw new Error("Failed to delete product");

      addToast({
        type: "success",
        title: "Product deleted",
        description: "Product removed successfully",
      });

      refetch();
    } catch {
      addToast({
        type: "error",
        title: "Error",
        description: "Failed to delete product",
      });
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-[var(--g1-text)]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-[var(--g1-text-subtle)]">
              Manage your store, products, and orders
            </p>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex gap-2 overflow-x-auto border-b border-[var(--g1-border)] pb-px">
            {(["overview", "products", "orders", "customers", "analytics", "promotions", "payments", "settings"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-[#c8a97e] text-[var(--g1-text)]"
                    : "text-[var(--g1-text-subtle)] hover:text-[var(--g1-text)]"
                }`}
              >
                {tab}
                {tab === "payments" && pendingPaymentsCount > 0 && (
                  <span className="flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-yellow-400 px-1 text-[9px] font-bold text-[#09090b]">
                    {pendingPaymentsCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                  <StatsCard
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    icon={stat.icon}
                    change={stat.change}
                    positive={stat.positive}
                    index={i}
                  />
                ))}
              </div>

              {/* Analytics Charts */}
              <div className="grid gap-6 lg:grid-cols-2">
                <AnalyticsChart
                  title="Sales This Week"
                  data={salesData}
                  color="#c8a97e"
                  trend={23}
                />
                <AnalyticsChart
                  title="Orders This Week"
                  data={ordersData}
                  color="#3b82f6"
                  trend={18}
                />
              </div>

              {/* Inventory Alerts & Recent Orders */}
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <OrderList />
                </div>
                <div>
                  <InventoryAlerts />
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl">
                <h2 className="mb-4 text-lg font-semibold text-[var(--g1-text)]">
                  Recent Activity
                </h2>
                <div className="space-y-3">
                  {allOrders.length > 0 ? (
                    allOrders.slice(0, 5).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center gap-3 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3"
                      >
                        <div className={`h-2 w-2 rounded-full ${
                          order.status === "confirmed" ? "bg-green-400" :
                          order.status === "rejected" ? "bg-red-400" : "bg-[#c8a97e]"
                        }`} />
                        <span className="flex-1 text-sm text-[var(--g1-text-secondary)]">
                          New order <span className="font-mono text-xs text-[var(--g1-text)]">{order.orderId}</span>
                          {" "}&mdash; {order.paymentMethodName}
                        </span>
                        <span className="text-[10px] text-[var(--g1-text-faint)]">
                          {new Date(order.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-8 text-center">
                      <ShoppingCart size={28} className="text-[var(--g1-text-ghost)]" />
                      <p className="text-xs text-[var(--g1-text-faint)]">No orders yet. Customer orders will appear here.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div className="space-y-6">
              {/* Actions Bar */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2 pl-10 pr-4 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Filter size={16} />
                    Filter
                  </Button>
                  <Button size="sm" onClick={handleAddProduct}>
                    <Plus size={16} />
                    Add Product
                  </Button>
                </div>
              </div>

              {/* Products Table */}
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-20 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]"
                    />
                  ))}
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                  <table className="w-full">
                    <thead className="border-b border-[var(--g1-border)] bg-[var(--g1-badge-bg)]">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                          Stock
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--g1-border)]">
                      {filteredProducts.map((product) => (
                        <tr
                          key={product.id}
                          className="transition-colors hover:bg-[var(--g1-badge-bg)]"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-[var(--g1-badge-bg)]" />
                              <div>
                                <div className="font-medium text-[var(--g1-text)]">
                                  {product.title}
                                </div>
                                <div className="text-xs text-[var(--g1-text-subtle)]">
                                  {product.brand}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-[var(--g1-text-secondary)]">
                            {product.category}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-[var(--g1-text)]">
                            {formatPrice(product.priceUSD)}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                product.inStock
                                  ? "bg-green-400/10 text-green-400"
                                  : "bg-red-400/10 text-red-400"
                              }`}
                            >
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="rounded-lg p-2 text-[var(--g1-text-subtle)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                                title="Edit product"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="rounded-lg p-2 text-[var(--g1-text-subtle)] hover:bg-red-400/10 hover:text-red-400"
                                title="Delete product"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <OrderList />
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              <CustomerInsights />
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <AdminAnalytics />
            </div>
          )}

          {/* Promotions Tab */}
          {activeTab === "promotions" && (
            <div className="space-y-6">
              <AdminPromotions />
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === "payments" && (
            <div className="space-y-6">
              <AdminPaymentVerification />
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <AdminSettings />
            </div>
          )}
        </div>
      </main>

      {/* Product Form Modal */}
      <AnimatePresence>
        {showProductForm && (
          <ProductForm
            product={editingProduct}
            onClose={() => setShowProductForm(false)}
            onSave={handleSaveProduct}
          />
        )}
      </AnimatePresence>
    </>
  );
}
