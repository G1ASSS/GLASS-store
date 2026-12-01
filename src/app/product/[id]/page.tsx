"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { use, useState, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Share2,
  Minus,
  Plus,
  Check,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Header } from "@/components/navigation/header";
import { formatPrice } from "@/lib/sample-data";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useToastStore } from "@/stores/toast-store";
import { CurrencyConverter } from "@/components/ui/currency-converter";
import { MmkPrice } from "@/components/ui/mmk-price";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { ProductReviews } from "@/components/sections/product-reviews";
import { ImageGallery } from "@/components/ui/image-gallery";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ShareModal } from "@/components/ui/share-modal";
import { useCompareStore } from "@/stores/compare-store";
import { getCategoryGradient } from "@/lib/category-gradients";
import { useProduct, useCatalog } from "@/lib/hooks/use-catalog";
import { useSession } from "next-auth/react";
import { useUIStore } from "@/stores/ui-store";
import { useTranslation } from "@/i18n/use-translation";
import { Product } from "@/types/product";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: product, isLoading } = useProduct(id);
  const { data: session } = useSession();
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const { t } = useTranslation();
  
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);
  const addToast = useToastStore((s) => s.addToast);
  const addRecentlyViewed = useRecentlyViewedStore((s) => s.addItem);
  const addToCompare = useCompareStore((s) => s.addItem);
  const isInCompare = useCompareStore((s) => s.isInCompare);

  useEffect(() => {
    if (product) addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
              <div className="space-y-3">
                <div className="aspect-square animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]" />
                <div className="flex gap-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="aspect-square flex-1 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-6 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-8 w-3/4 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-10 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-20 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            </div>
          </div>
        </main>
        <MobileBottomNav />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="flex min-h-screen items-center justify-center bg-[var(--g1-bg)]">
          <div className="text-center">
            <h1 className="mb-2 text-2xl font-bold text-[var(--g1-text)]">
              {t("product.productNotFound")}
            </h1>
            <p className="mb-6 text-sm text-[var(--g1-text-subtle)]">
              {t("product.productNotFoundDesc")}
            </p>
            <Button variant="secondary" onClick={() => history.back()}>
              <ArrowLeft size={16} />
              {t("product.goBack")}
            </Button>
          </div>
        </div>
        <MobileBottomNav />
      </>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    addToast({ type: "cart", title: `Added ${quantity} to cart`, description: product.title });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!session?.user) {
      addToast({ type: "info", title: "Authentication Required", description: "Please log in to purchase items directly." });
      setAuthModalOpen(true);
      return;
    }
    
    addItem(product, quantity);
    addToast({ type: "success", title: t("product.proceedingToCheckout"), description: product.title });
    window.location.href = "/checkout";
  };

  const isPreorder = !product.inStock && product.isPreorder;
  const isAvailable = product.inStock || isPreorder;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-12">
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: t("common.search"), href: "/search" },
              {
                label: product.category.charAt(0).toUpperCase() + product.category.slice(1),
                href: `/search?category=${product.category}`,
              },
              { label: product.title },
            ]}
          />

          <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
            {/* Left: Product Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <ImageGallery
                images={product.images}
                alt={product.title}
                category={product.category}
                badges={
                  product.tags.includes("top-rated") ? (
                    <span className="rounded-full bg-[#c8a97e]/90 px-3 py-1 text-[10px] font-bold text-[#09090b]">
                      {t("product.topRated").toUpperCase()}
                    </span>
                  ) : undefined
                }
                actions={
                  <div className="absolute right-4 top-4 flex flex-col gap-2">
                    <button
                      onClick={() => setShareOpen(true)}
                      className="rounded-full border border-[var(--g1-border)] bg-black/40 p-2.5 text-[var(--g1-icon)] backdrop-blur-xl transition-all hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
                    >
                      <Share2 size={16} />
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={cn(
                        "rounded-full border border-[var(--g1-border)] bg-black/40 p-2.5 backdrop-blur-xl transition-all hover:bg-[var(--g1-glass-bg-hover)]",
                        inWishlist
                          ? "text-red-400"
                          : "text-[var(--g1-icon)] hover:text-[var(--g1-text)]"
                      )}
                    >
                      <Heart
                        size={16}
                        fill={inWishlist ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                }
              />
            </motion.div>

            {/* Right: Product Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="flex flex-col"
            >
              {/* Brand + Badge */}
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#c8a97e]">
                  {product.brand}
                </span>
                {product.badge === "new" && (
                  <span className="rounded-full bg-blue-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.new").toUpperCase()}</span>
                )}
                {product.badge === "bestseller" && (
                  <span className="rounded-full bg-[#c8a97e]/90 px-2 py-0.5 text-[9px] font-semibold text-[#09090b]">{t("product.bestseller").toUpperCase()}</span>
                )}
                {product.badge === "limited" && (
                  <span className="rounded-full bg-purple-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.limited").toUpperCase()}</span>
                )}
                {product.badge === "sale" && (
                  <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-semibold text-white">{t("product.sale").toUpperCase()}</span>
                )}
              </div>

              {/* Title */}
              <h1 className="mb-4 text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl lg:text-4xl">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="mb-6 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-[#c8a97e] text-[#c8a97e]"
                          : "text-[var(--g1-text-ghost)]"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm text-[var(--g1-text-muted)]">
                  {product.rating}
                </span>
                <span className="text-xs text-[var(--g1-text-faint)]">
                  ({product.reviewCount.toLocaleString()} {t("product.reviewsCount")})
                </span>
              </div>

              {/* Price */}
              <div className="mb-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[var(--g1-text)]">
                  {formatPrice(product.localPrice ?? 0, product.localCurrency)}
                </span>
                <span className="text-sm text-[var(--g1-text-faint)]">
                  ~{formatPrice(product.priceUSD, "USD")}
                </span>
              </div>

              {/* Stock & Delivery */}
              <div className="mb-6 space-y-2">
                <div className="flex items-center gap-2">
                  {product.inStock ? (
                    <>
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      <span className="text-xs font-medium text-green-400">{t("common.inStock")}</span>
                    </>
                  ) : isPreorder ? (
                    <>
                      <span className="h-2 w-2 rounded-full bg-[#c8a97e] animate-pulse" />
                      <span className="text-xs font-medium text-[#c8a97e]">{t("product.preorderAvailable")}</span>
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="text-xs font-medium text-red-400">{t("common.outOfStock")}</span>
                    </>
                  )}
                </div>
                {isAvailable && (
                  <div className="flex items-center gap-4 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <Truck size={13} className={isPreorder ? "text-[#c8a97e]" : "text-[var(--g1-text-faint)]"} />
                      <span className="text-[11px] text-[var(--g1-text-subtle)]">
                        {isPreorder ? (
                          <>{t("product.shipsSecurelyBy")} <span className="font-medium text-[#c8a97e]">{new Date(product.preorderReleaseDate || "").toLocaleDateString()}</span></>
                        ) : (
                          <>{t("product.deliveryTime")}</>
                        )}
                      </span>
                    </div>
                    {!isPreorder && (
                      <>
                        <span className="text-[var(--g1-border)]">|</span>
                        <span className="text-[11px] text-[var(--g1-text-subtle)]">
                          {t("product.freeShippingOver")} <span className="font-medium text-green-400">$200</span>
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="mb-6 text-sm leading-relaxed text-[var(--g1-text-subtle)]">
                {product.description}
              </p>

              {/* Variant / Size selector */}
              {product.category === "fashion" && (
                <VariantSelector
                  label={t("product.size")}
                  options={["XS", "S", "M", "L", "XL"]}
                  unavailable={["XS"]}
                />
              )}
              {product.category === "electronics" && (
                <VariantSelector
                  label={t("product.color")}
                  options={["Obsidian Black", "Arctic White", "Gold"]}
                />
              )}
              {product.category === "accessories" && (
                <VariantSelector
                  label={t("product.size")}
                  options={["One Size"]}
                />
              )}
              {product.category === "beauty" && (
                <VariantSelector
                  label={t("product.size")}
                  options={["30ml", "50ml", "100ml"]}
                />
              )}

              {/* Quantity selector */}
              <div className="mb-6">
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                  {t("cart.quantity")}
                </label>
                <div className="inline-flex items-center gap-0 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-11 w-11 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="flex h-11 w-12 items-center justify-center border-x border-[var(--g1-border)] text-sm font-medium text-[var(--g1-text)]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-11 w-11 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mb-8 grid grid-cols-2 gap-3 sm:flex sm:flex-row">
                <Button
                  variant="primary"
                  size="lg"
                  className="col-span-2 sm:flex-1"
                  onClick={handleAddToCart}
                  disabled={!isAvailable}
                >
                  {!isAvailable ? (
                    <>
                      <ShoppingBag size={18} />
                      {t("common.outOfStock")}
                    </>
                  ) : addedToCart ? (
                    <>
                      <Check size={18} />
                      {isPreorder ? t("product.preorderAdded") : t("product.addedToCart")}
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      {isPreorder ? t("common.preorder") : t("common.addToCart")}
                    </>
                  )}
                </Button>
                <Button
                  variant="glass"
                  size="lg"
                  className="col-span-1 border-[var(--g1-border)] px-1 text-sm sm:flex-1 sm:border-transparent sm:px-8 sm:text-base"
                  onClick={handleBuyNow}
                  disabled={!isAvailable}
                >
                  {t("common.buyNow")}
                </Button>
                <Button
                  variant="glass"
                  size="lg"
                  onClick={() => {
                    if (!isInCompare(product.id)) {
                      const added = addToCompare(product);
                      if (added) {
                        addToast({ type: "success", title: t("product.addedToCompare"), description: product.title });
                      } else {
                        addToast({ type: "error", title: t("product.compareFull"), description: t("product.compareLimitReached") });
                      }
                    }
                  }}
                  className={cn(
                    "col-span-1 border-[var(--g1-border)] px-1 text-sm sm:border-transparent sm:px-8 sm:text-base",
                    isInCompare(product.id) ? "text-[#c8a97e]" : ""
                  )}
                >
                  <Scale size={16} />
                  {isInCompare(product.id) ? t("product.comparing") : t("product.compareStr")}
                </Button>
              </div>

              {/* Live MMK Price */}
              <div className="mb-6 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">Price in Myanmar Kyat</p>
                <MmkPrice priceUSD={product.priceUSD} showRate className="" />
              </div>

              {/* Trust indicators */}
              <div className="space-y-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
                {[
                  {
                    icon: Truck,
                    label: t("product.freeIntlShipping"),
                    desc: t("product.estimatedTime"),
                  },
                  {
                    icon: Shield,
                    label: t("product.buyerProtection"),
                    desc: t("product.refundDesc"),
                  },
                  {
                    icon: RotateCcw,
                    label: t("product.easyReturns"),
                    desc: t("product.returnPolicy"),
                  },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--g1-input-bg)]">
                      <Icon size={14} className="text-[#c8a97e]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--g1-text-secondary)]">
                        {label}
                      </p>
                      <p className="text-[11px] text-[var(--g1-text-faint)]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Product Tabs: Description / Specifications / Reviews */}
          <ProductTabs product={product} />

          {/* Recently Viewed */}
          <RecentlyViewedInline currentProductId={product.id} />

          {/* Related products */}
          <div className="mt-16 md:mt-24">
            <h2 className="mb-6 text-xl font-bold tracking-tight text-[var(--g1-text)]">
              {t("product.youMayAlsoLike")}
            </h2>
            <RelatedProducts category={product.category} currentId={product.id} />
          </div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={product.title}
        url={`/product/${product.id}`}
      />
    </>
  );
}

function RecentlyViewedInline({ currentProductId }: { currentProductId: string }) {
  const recentItems = useRecentlyViewedStore((s) => s.items);
  const filtered = recentItems.filter((p) => p.id !== currentProductId).slice(0, 6);
  const { t } = useTranslation();

  if (filtered.length === 0) return null;

  return (
    <div className="mt-16 md:mt-24">
      <h2 className="mb-6 text-xl font-bold tracking-tight text-[var(--g1-text)]">
        {t("product.recentlyViewed")}
      </h2>
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-6 md:overflow-visible md:px-0">
        {filtered.map((p) => (
          <a
            key={p.id}
            href={`/product/${p.id}`}
            className="group w-32 shrink-0 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2.5 transition-all duration-300 hover:border-[var(--g1-border-hover)] md:w-auto"
          >
            <div className={cn("mb-2 aspect-square rounded-xl bg-gradient-to-br", getCategoryGradient(p.category))} />
            <p className="text-[9px] uppercase tracking-wider text-[var(--g1-text-faint)]">
              {p.brand}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-secondary)] line-clamp-1 group-hover:text-[var(--g1-text)]">
              {p.title}
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--g1-text)]">
              {formatPrice(p.localPrice ?? 0, p.localCurrency)}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

function ProductTabs({ product }: { product: import("@/types/product").Product }) {
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description");
  const { t } = useTranslation();

  const specs: { label: string; value: string }[] = [
    { label: t("product.brandItem"), value: product.brand },
    { label: t("product.categoryItem"), value: product.category.charAt(0).toUpperCase() + product.category.slice(1) },
    { label: t("product.sourceItem"), value: product.source ?? t("product.directMsg") },
    { label: t("product.shippingItem"), value: t("product.internationalShipping") },
    { label: t("product.ratingItem"), value: `${product.rating} / 5 (${product.reviewCount} ${t("product.reviewsCount")})` },
    { label: t("product.availabilityItem"), value: product.inStock ? t("common.inStock") : product.isPreorder ? `${t("product.preorderShips")} ${new Date(product.preorderReleaseDate || "").toLocaleDateString()})` : t("common.outOfStock") },
  ];

  return (
    <div className="mt-16 md:mt-24">
      {/* Tab buttons */}
      <div className="mb-6 flex gap-1 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-1">
        {([
          { key: "description" as const, label: t("product.description") },
          { key: "specs" as const, label: t("product.specifications") },
          { key: "reviews" as const, label: `${t("product.reviews")} (${product.reviewCount})` },
        ]).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "flex-1 rounded-xl px-4 py-3 text-xs font-medium transition-all",
              activeTab === tab.key
                ? "bg-[#c8a97e]/10 text-[#c8a97e] border border-[#c8a97e]/20"
                : "text-[var(--g1-text-faint)] hover:text-[var(--g1-text-secondary)] border border-transparent"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === "description" && (
          <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
            <p className="mb-4 text-sm leading-relaxed text-[var(--g1-text-subtle)]">
              {product.description}
            </p>
            <div className="space-y-3 border-t border-[var(--g1-border)] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Highlights
              </h3>
              <ul className="space-y-2">
                {[
                  "Premium quality materials sourced globally",
                  "Authenticated and verified before shipping",
                  "Eco-friendly packaging with minimal waste",
                  "Includes manufacturer warranty",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[var(--g1-text-subtle)]">
                    <Check size={12} className="mt-0.5 shrink-0 text-[#c8a97e]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "specs" && (
          <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] overflow-hidden">
            {specs.map((spec, i) => (
              <div
                key={spec.label}
                className={cn(
                  "flex items-center justify-between px-6 py-3.5",
                  i < specs.length - 1 && "border-b border-[var(--g1-border)]",
                  i % 2 === 0 && "bg-[var(--g1-input-bg)]"
                )}
              >
                <span className="text-xs text-[var(--g1-text-faint)]">{spec.label}</span>
                <span className="text-xs font-medium text-[var(--g1-text-secondary)]">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <ProductReviews
            productRating={product.rating}
            reviewCount={product.reviewCount}
          />
        )}
      </motion.div>
    </div>
  );
}

function RelatedProducts({ category, currentId }: { category: string; currentId: string }) {
  const { data: related = [] } = useCatalog({ category, limit: 5 });
  const filtered = related.filter((p) => p.id !== currentId).slice(0, 4);

  if (filtered.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
      {filtered.map((p) => (
        <a
          key={p.id}
          href={`/product/${p.id}`}
          className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all duration-300 hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
        >
          <div className={cn("mb-3 aspect-square rounded-xl bg-gradient-to-br", getCategoryGradient(p.category))} />
          <p className="text-[10px] uppercase tracking-wider text-[var(--g1-text-faint)]">
            {p.brand}
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--g1-text-secondary)] line-clamp-2 group-hover:text-[var(--g1-text)]">
            {p.title}
          </p>
          <p className="mt-2 text-sm font-bold text-[var(--g1-text)]">
            {formatPrice(p.localPrice ?? 0, p.localCurrency)}
          </p>
        </a>
      ))}
    </div>
  );
}

function VariantSelector({
  label,
  options,
  unavailable = [],
}: {
  label: string;
  options: string[];
  unavailable?: string[];
}) {
  const [selected, setSelected] = useState(
    options.find((o) => !unavailable.includes(o)) ?? options[0]
  );

  return (
    <div className="mb-6">
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
        {label}: <span className="normal-case text-[var(--g1-text-secondary)]">{selected}</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isUnavailable = unavailable.includes(option);
          const isSelected = selected === option;
          return (
            <button
              key={option}
              onClick={() => !isUnavailable && setSelected(option)}
              disabled={isUnavailable}
              className={cn(
                "relative rounded-xl border px-4 py-2.5 text-xs font-medium transition-all",
                isSelected
                  ? "border-[#c8a97e]/40 bg-[#c8a97e]/10 text-[#c8a97e]"
                  : isUnavailable
                    ? "cursor-not-allowed border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-ghost)] line-through"
                    : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-secondary)] hover:border-[var(--g1-border-hover)]"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
