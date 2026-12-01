"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Tag,
  Truck,
  Shield,
  X,
  Check,
  Sparkles,
  Heart,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { getCategoryGradient } from "@/lib/category-gradients";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useCartStore, type CartItem } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useToastStore } from "@/stores/toast-store";
import { formatPrice } from "@/lib/sample-data";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useUIStore } from "@/stores/ui-store";
import { useTranslation } from "@/i18n/use-translation";
import { useMmkRate } from "@/lib/hooks/use-mmk-rate";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getItemCount = useCartStore((s) => s.getItemCount);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const removePromo = useCartStore((s) => s.removePromo);
  const appliedPromo = useCartStore((s) => s.appliedPromo);
  const promoError = useCartStore((s) => s.promoError);
  const getDiscount = useCartStore((s) => s.getDiscount);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist);
  const addToast = useToastStore((s) => s.addToast);
  const { data: session } = useSession();
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const { t } = useTranslation();

  const handleCheckout = () => {
    if (!session?.user) {
      addToast({ type: "info", title: t("auth.authRequired"), description: t("auth.loginToCheckout") });
      setAuthModalOpen(true);
      return;
    }
    window.location.href = "/checkout";
  };

  const handleMoveToWishlist = (item: CartItem) => {
    toggleWishlist(item.product);
    removeItem(item.product.id);
    addToast({ type: "success", title: "Moved to wishlist", description: item.product.title });
  };

  const [promoCode, setPromoCode] = useState("");
  const [promoSuccess, setPromoSuccess] = useState(false);
  const { rate: mmkRate } = useMmkRate();

  const subtotalUSD = getSubtotal();
  const discountUSD = getDiscount();
  const shippingUSD = subtotalUSD > 200 ? 0 : 8;
  const totalUSD = Math.max(0, subtotalUSD - discountUSD + shippingUSD);
  const estimatedMMK = Math.ceil(totalUSD * mmkRate);

  const handleApplyPromo = () => {
    const success = applyPromo(promoCode);
    if (success) {
      setPromoSuccess(true);
      setTimeout(() => setPromoSuccess(false), 2000);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                {t("cart.title")}
              </h1>
              <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
                {getItemCount()} {getItemCount() !== 1 ? t("cart.items") : t("cart.item")}
              </p>
            </div>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
              >
                {t("cart.clearCart")}
              </button>
            )}
          </motion.div>

          {items.length > 0 ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Cart items */}
              <div className="lg:col-span-2">
                <AnimatePresence mode="popLayout">
                  {items.map((item, i) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{
                        delay: i * 0.05,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                      }}
                      className="mb-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)] md:p-5"
                    >
                      <div className="flex gap-4">
                        {/* Image */}
                        <a
                          href={`/product/${item.product.id}`}
                          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.04] to-transparent md:h-28 md:w-28"
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            {item.product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                              <video src={item.product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                            ) : item.product.images?.[0] ? (
                              <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" />
                            ) : (
                              <span className="text-xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                            )}
                          </div>
                        </a>

                        {/* Info */}
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-[10px] uppercase tracking-wider text-[#c8a97e]">
                                {item.product.brand}
                              </p>
                              {!item.product.inStock && item.product.isPreorder && (
                                <span className="rounded bg-[#c8a97e]/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest text-[#c8a97e]">
                                  {t("common.preorder")}
                                </span>
                              )}
                            </div>
                            <a
                              href={`/product/${item.product.id}`}
                              className="mt-0.5 text-sm font-medium text-[var(--g1-text-secondary)] transition-colors hover:text-[var(--g1-text)] line-clamp-2"
                            >
                              {item.product.title}
                            </a>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            {/* Quantity */}
                            <div className="flex items-center gap-0 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="flex h-8 w-8 items-center justify-center border-x border-[var(--g1-border)] text-xs font-medium text-[var(--g1-text)]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            {/* Price + actions */}
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-[var(--g1-text)]">
                                {formatPrice(
                                  (item.product.localPrice ?? 0) *
                                    item.quantity,
                                  item.product.localCurrency
                                )}
                              </span>
                              <button
                                onClick={() => handleMoveToWishlist(item)}
                                title="Move to wishlist"
                                className={`rounded-lg p-1.5 transition-colors hover:bg-[#c8a97e]/10 ${
                                  isInWishlist(item.product.id)
                                    ? "text-[#c8a97e]"
                                    : "text-[var(--g1-text-faint)] hover:text-[#c8a97e]"
                                }`}
                              >
                                <Heart size={14} className={isInWishlist(item.product.id) ? "fill-[#c8a97e]" : ""} />
                              </button>
                              <button
                                onClick={() => removeItem(item.product.id)}
                                className="rounded-lg p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-red-500/10 hover:text-red-400"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-fit"
              >
                <div className="rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-2xl">
                              <h2 className="mb-5 text-lg font-bold text-[var(--g1-text)]">
                    {t("cart.orderSummary")}
                  </h2>

                  {/* Promo code */}
                  <div className="mb-5">
                    {appliedPromo ? (
                      <div className="flex items-center gap-2 rounded-xl border border-[#c8a97e]/20 bg-[#c8a97e]/[0.06] px-3 py-2.5">
                        <Sparkles size={14} className="shrink-0 text-[#c8a97e]" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#c8a97e]">
                            {appliedPromo.code}
                          </p>
                          <p className="text-[10px] text-[var(--g1-text-faint)]">
                            {appliedPromo.description}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            removePromo();
                            setPromoCode("");
                          }}
                          className="shrink-0 rounded-full p-1 text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Tag
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
                            />
                            <input
                              type="text"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                              placeholder={t("cart.promoCode")}
                              className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2.5 pl-9 pr-3 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none focus:border-[#c8a97e]/30"
                            />
                          </div>
                          <Button variant="glass" size="sm" onClick={handleApplyPromo}>
                            {promoSuccess ? <Check size={14} /> : t("cart.apply")}
                          </Button>
                        </div>
                        {promoError && (
                          <p className="mt-1.5 text-[10px] text-red-400">{promoError}</p>
                        )}
                      </>
                    )}
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-3 border-t border-[var(--g1-border)] pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--g1-text-subtle)]">{t("cart.subtotal")}</span>
                      <span className="text-[var(--g1-text-secondary)]">
                        ~{formatPrice(subtotalUSD, "USD")}
                      </span>
                    </div>
                    {discountUSD > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[#c8a97e]">Discount</span>
                        <span className="text-[#c8a97e]">-{formatPrice(discountUSD, "USD")}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--g1-text-subtle)]">{t("cart.shipping")}</span>
                      <span
                        className={cn(
                          "text-[var(--g1-text-secondary)]",
                          shippingUSD === 0 && "text-green-400"
                        )}
                      >
                        {shippingUSD === 0
                          ? t("cart.free")
                          : formatPrice(shippingUSD, "USD")}
                      </span>
                    </div>
                    {shippingUSD > 0 && (
                      <p className="text-[10px] text-[var(--g1-text-faint)]">
                        {t("cart.shipping_free_msg")}
                      </p>
                    )}

                    <div className="border-t border-[var(--g1-border)] pt-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-[var(--g1-text-muted)]">
                          {t("cart.total")}
                        </span>
                        <div className="text-right">
                          <p className="text-lg font-bold text-[var(--g1-text)]">
                            {formatPrice(estimatedMMK, "MMK")}
                          </p>
                          <p className="text-[11px] text-[var(--g1-text-faint)]">
                            ~{formatPrice(totalUSD, "USD")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    className="mt-6 w-full group"
                    onClick={handleCheckout}
                  >
                    {t("cart.proceedToCheckout")}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Button>

                  {/* Trust */}
                  <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-[var(--g1-text-faint)]">
                    <span className="flex items-center gap-1">
                      <Shield size={10} /> {t("checkout.encrypted")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Truck size={10} /> {t("checkout.tracked")}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : null}

          {/* Saved for Later (wishlist items) */}
          <SavedForLater />

          {items.length === 0 && (
            /* Empty cart */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                <ShoppingBag size={40} className="text-[var(--g1-text-ghost)]" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-[var(--g1-text-secondary)]">
                {t("cart.empty")}
              </h2>
              <p className="mb-8 text-sm text-[var(--g1-text-faint)]">
                {t("common.explore")}
              </p>
              <Button
                variant="primary"
                onClick={() => (window.location.href = "/search")}
              >
                <ArrowLeft size={16} />
                {t("cart.continueShopping")}
              </Button>
            </motion.div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}

function SavedForLater() {
  const wishlistItems = useWishlistStore((s) => s.items);
  const removeFromWishlist = useWishlistStore((s) => s.toggleItem);
  const addToCart = useCartStore((s) => s.addItem);

  if (wishlistItems.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-12"
    >
      <div className="mb-4 flex items-center gap-2">
        <Heart size={16} className="text-[#c8a97e]" />
        <h2 className="text-lg font-bold text-[var(--g1-text)]">
          Saved for Later
        </h2>
        <span className="text-xs text-[var(--g1-text-faint)]">
          ({wishlistItems.length})
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {wishlistItems.slice(0, 5).map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 transition-all hover:border-[var(--g1-border-hover)]"
          >
            <a
              href={`/product/${item.id}`}
              className={cn("mb-2 block aspect-square rounded-xl bg-gradient-to-br", getCategoryGradient(item.category))}
            />
            <p className="text-[9px] uppercase tracking-wider text-[#c8a97e]">
              {item.brand}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-secondary)] line-clamp-1">
              {item.title}
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--g1-text)]">
              {formatPrice(item.localPrice ?? 0, item.localCurrency)}
            </p>
            <div className="mt-2 flex gap-1.5">
              <button
                onClick={() => {
                  if (item.inStock || (!item.inStock && item.isPreorder)) {
                    addToCart(item, 1);
                    removeFromWishlist(item);
                  }
                }}
                disabled={!item.inStock && !item.isPreorder}
                className={cn(
                  "flex-1 rounded-lg py-1.5 text-[10px] font-medium transition-all",
                  (item.inStock || (!item.inStock && item.isPreorder))
                    ? "bg-[#c8a97e] text-[#09090b] hover:bg-[#dfc5a4]"
                    : "cursor-not-allowed bg-[var(--g1-badge-bg)] text-[var(--g1-text-ghost)]"
                )}
              >
                {item.inStock ? "Add to Cart" : item.isPreorder ? "Preorder" : "Out of Stock"}
              </button>
              <button
                onClick={() => removeFromWishlist(item)}
                className="rounded-lg border border-[var(--g1-border)] px-2 py-1.5 text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
              >
                <Trash2 size={10} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {wishlistItems.length > 5 && (
        <a
          href="/wishlist"
          className="mt-3 block text-center text-xs text-[#c8a97e] hover:underline"
        >
          View all {wishlistItems.length} saved items
        </a>
      )}
    </motion.div>
  );
}
