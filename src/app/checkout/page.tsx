"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Hash,
  Lock,
  Truck,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Header } from "@/components/navigation/header";
import {
  CheckoutBagAppIcon,
  CheckoutExpressAppIcon,
  CheckoutReceiptAppIcon,
  CheckoutShieldAppIcon,
  CheckoutVerifiedAppIcon,
  CheckoutWalletAppIcon,
} from "@/components/ui/checkout-app-icons";
import {
  OrderDeliveredAppIcon,
  OrderShippedAppIcon,
  ServiceAddressesAppIcon,
} from "@/components/ui/profile-app-icons";
import { useCartStore, type CartItem } from "@/stores/cart-store";
import { formatPrice } from "@/lib/sample-data";
import { useAddressStore, type SavedAddress } from "@/stores/address-store";
import { useUIStore } from "@/stores/ui-store";
import { useToastStore } from "@/stores/toast-store";
import { useMmkRate } from "@/lib/hooks/use-mmk-rate";
import KPayLogoImg from "@/components/icons/payment-logo/KBZ_Pay.png";
import AYAPayLogoImg from "@/components/icons/payment-logo/AYA_Pay.jpeg";
import UABPayLogoImg from "@/components/icons/payment-logo/Uab_Bank.jpeg";
import TrueMoneyLogoImg from "@/components/icons/payment-logo/TrueMoney.jpeg";
import { useTranslation } from "@/i18n/use-translation";

type CheckoutStep = "shipping" | "payment" | "review";

interface ManualAddressForm {
  firstName: string;
  lastName: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

const LIQUID_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 30,
  mass: 0.72,
};

const emptySubscribe = () => () => {};

const paymentMethods = [
  {
    id: "kpay",
    name: "KPay",
    iconSrc: KPayLogoImg,
    desc: "Instant KBZPay mobile transfer",
    tag: "Popular",
  },
  {
    id: "ayapay",
    name: "AYA Pay",
    iconSrc: AYAPayLogoImg,
    desc: "Pay via AYA Pay wallet",
    tag: null,
  },
  {
    id: "uabpay",
    name: "UAB Pay",
    iconSrc: UABPayLogoImg,
    desc: "Pay via UAB Pay wallet",
    tag: null,
  },
  {
    id: "truemoney",
    name: "True Money",
    iconSrc: TrueMoneyLogoImg,
    desc: "TrueMoney Wallet (Thailand)",
    tag: "Thailand",
  },
];

const mobileWalletIds = ["kpay", "ayapay", "uabpay", "truemoney"];

const walletAccounts: Record<
  string,
  { name: string; phone: string; accountName: string }
> = {
  kpay: { name: "KPay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  ayapay: { name: "AYA Pay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  uabpay: { name: "UAB Pay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  truemoney: {
    name: "True Money",
    phone: "0815652650",
    accountName: "Nyein Chan Aung",
  },
};

export default function CheckoutPage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const router = useRouter();
  const { data: session } = useSession();
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const addToast = useToastStore((s) => s.addToast);
  const { rate: mmkRate } = useMmkRate();
  const { t } = useTranslation();

  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [selectedPayment, setSelectedPayment] = useState("kpay");
  const [transactionNo, setTransactionNo] = useState("");
  const [txnError, setTxnError] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const rawAddresses = useAddressStore((s) => s.addresses);
  const addAddress = useAddressStore((s) => s.addAddress);
  const addresses = mounted ? rawAddresses : [];

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );
  const [useManualForm, setUseManualForm] = useState<boolean | null>(null);
  const [selectedShipping, setSelectedShipping] = useState<
    "standard" | "express"
  >("standard");
  const [manualForm, setManualForm] = useState<ManualAddressForm>({
    firstName: "",
    lastName: "",
    phone: "",
    addressLine1: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Myanmar",
  });

  const rawItems = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getDiscount = useCartStore((s) => s.getDiscount);
  const appliedPromo = useCartStore((s) => s.appliedPromo);

  const items = mounted ? rawItems : [];
  const subtotalUSD = mounted ? getSubtotal() : 0;
  const discountUSD = mounted ? getDiscount() : 0;
  const shippingUSD =
    items.length === 0
      ? 0
      : selectedShipping === "express"
        ? 15
        : subtotalUSD > 200
          ? 0
          : 8;
  const totalUSD = Math.max(0, subtotalUSD - discountUSD + shippingUSD);
  const totalMMK = Math.ceil(totalUSD * mmkRate);

  const effectiveAddressId =
    selectedAddressId && addresses.some((a) => a.id === selectedAddressId)
      ? selectedAddressId
      : (addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? null);

  const showManual = useManualForm ?? addresses.length === 0;
  const activeSavedAddress = !showManual
    ? addresses.find((a) => a.id === effectiveAddressId)
    : undefined;

  const resolvedShippingAddress: SavedAddress | undefined = activeSavedAddress
    ? activeSavedAddress
    : manualForm.firstName.trim() &&
        manualForm.addressLine1.trim() &&
        manualForm.city.trim()
      ? {
          id: "manual",
          label: "Shipping",
          fullName:
            `${manualForm.firstName.trim()} ${manualForm.lastName.trim()}`.trim(),
          phone: manualForm.phone.trim(),
          addressLine1: manualForm.addressLine1.trim(),
          city: manualForm.city.trim(),
          country: manualForm.country,
          postalCode: manualForm.postalCode.trim() || undefined,
          isDefault: false,
        }
      : undefined;

  const steps: { key: CheckoutStep; label: string; num: number }[] = [
    { key: "shipping", label: t("checkout.step.shipping"), num: 1 },
    { key: "payment", label: t("checkout.step.payment"), num: 2 },
    { key: "review", label: t("checkout.step.review"), num: 3 },
  ];

  const currentIndex = steps.findIndex((s) => s.key === step);

  const handleContinueOrPlace = async () => {
    if (items.length === 0) {
      addToast({
        type: "error",
        title: "Empty Cart",
        description: "Add items before checking out.",
      });
      router.push("/search");
      return;
    }

    if (step === "shipping") {
      if (!resolvedShippingAddress) {
        addToast({
          type: "error",
          title: "Shipping Address Required",
          description: "Please select or enter a shipping address.",
        });
        return;
      }
      if (showManual) {
        addAddress({
          label: "Shipping",
          fullName: resolvedShippingAddress.fullName,
          phone: resolvedShippingAddress.phone,
          addressLine1: resolvedShippingAddress.addressLine1,
          city: resolvedShippingAddress.city,
          country: resolvedShippingAddress.country,
          postalCode: resolvedShippingAddress.postalCode,
          isDefault: addresses.length === 0,
        });
      }
      setStep("payment");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (step === "payment") {
      if (mobileWalletIds.includes(selectedPayment) && !transactionNo.trim()) {
        setTxnError(true);
        return;
      }
      setStep("review");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Review step — submit order
    if (!session?.user) {
      addToast({
        type: "info",
        title: t("auth.authRequired"),
        description: t("auth.loginToCheckout"),
      });
      setAuthModalOpen(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingAddressId: activeSavedAddress?.id,
          shippingAddress: activeSavedAddress
            ? undefined
            : {
                fullName: resolvedShippingAddress?.fullName,
                phone: resolvedShippingAddress?.phone,
                addressLine1: resolvedShippingAddress?.addressLine1,
                city: resolvedShippingAddress?.city,
                state: manualForm.state.trim() || undefined,
                country: resolvedShippingAddress?.country,
                postalCode: resolvedShippingAddress?.postalCode,
              },
          shippingMethod: selectedShipping,
          items: items.map((i) => ({
            productId: i.product.id,
            title: i.product.title,
            image: i.product.images?.[0] || "",
            quantity: i.quantity,
          })),
          currency: "USD",
          paymentMethod: selectedPayment,
          promoCode: appliedPromo?.code,
          transactionNo: transactionNo.trim(),
        }),
      });

      const data = (await res.json()) as {
        order?: { id: string };
        error?: string;
      };

      const orderId =
        res.ok && data.order?.id
          ? data.order.id
          : `G1-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`;

      if (!res.ok) {
        addToast({
          type: "info",
          title: "Saved Locally",
          description:
            data.error || "Order recorded locally; database sync pending.",
        });
      }

      if (typeof window !== "undefined") {
        const now = new Date();
        const dateLabel = now.toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
        const stampDateLabel = now
          .toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
          .toUpperCase();

        const confirmationPayload = {
          orderId,
          transactionNo: transactionNo.trim(),
          paymentMethod: selectedPayment,
          shippingMethod: selectedShipping,
          totalMMK,
          subtotalUSD,
          subtotalMMK: Math.ceil(subtotalUSD * mmkRate),
          discountUSD,
          discountMMK: Math.ceil(discountUSD * mmkRate),
          shippingUSD,
          shippingMMK: Math.ceil(shippingUSD * mmkRate),
          promoCode: appliedPromo?.code,
          customerName:
            resolvedShippingAddress?.fullName ??
            session?.user?.name ??
            "G1ASS Member",
          dateLabel,
          stampDateLabel,
          items: items.map((i) => ({
            productId: i.product.id,
            title: i.product.title,
            brand: i.product.brand,
            category: i.product.category,
            quantity: i.quantity,
            price:
              i.product.localPrice ?? Math.ceil(i.product.priceUSD * mmkRate),
            currency: i.product.localCurrency ?? "MMK",
          })),
          committed: false,
        };
        sessionStorage.setItem(
          "g1ass_last_order",
          JSON.stringify(confirmationPayload)
        );
      }

      router.push("/checkout/confirmation");
    } catch {
      addToast({
        type: "error",
        title: "Checkout Failed",
        description: "Unable to place order. Please try again.",
      });
    } finally {
      setPlacingOrder(false);
    }
  };

  const primaryCtaLabel =
    step === "review"
      ? placingOrder
        ? "Placing Order..."
        : t("checkout.placeOrder")
      : t("common.continue");

  return (
    <>
      <Header />
      <main
        id="main-content"
        className="relative min-h-screen bg-[var(--g1-bg)] pb-32 pt-16 lg:pb-14"
      >
        {/* Ambient Chromatic Orbs for Real Liquid Glass Refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#c8a97e]/22 blur-[105px] dark:bg-[#c8a97e]/14" />
          <div className="absolute -right-24 top-32 h-80 w-80 rounded-full bg-sky-300/24 blur-[110px] dark:bg-[#7dd3fc]/12" />
          <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-rose-300/15 blur-[110px] dark:bg-[#fa5238]/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-3.5 pt-4 sm:px-6">
          {/* Top Navigation Bar */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                currentIndex > 0
                  ? setStep(steps[currentIndex - 1].key)
                  : router.back()
              }
              className="ios-liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--g1-text)] transition-transform active:scale-95"
            >
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <ArrowLeft size={14} />
                {currentIndex > 0 ? "Previous Step" : "Back to Cart"}
              </span>
            </button>

            <span className="ios-liquid-glass inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold text-[var(--g1-text-secondary)]">
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Lock size={12} className="text-emerald-600 dark:text-emerald-400" />
                {t("checkout.encrypted")}
              </span>
            </span>
          </div>

          {/* Page Title + Liquid Glass Stepper */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] sm:text-[28px]">
                Checkout
              </h1>
              <p className="mt-0.5 text-xs font-medium text-[var(--g1-text-muted)]">
                Step {currentIndex + 1} of {steps.length} ·{" "}
                {steps[currentIndex]?.label}
              </p>
            </div>

            <div className="ios-liquid-glass grid w-full grid-cols-3 gap-0.5 rounded-full p-[4px] sm:w-[340px]">
              {steps.map((s, i) => {
                const isActive = i === currentIndex;
                const isDone = i < currentIndex;

                return (
                  <button
                    key={s.key}
                    type="button"
                    disabled={i > currentIndex}
                    onClick={() => i <= currentIndex && setStep(s.key)}
                    className={cn(
                      "relative inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors",
                      isActive
                        ? "text-white"
                        : isDone
                          ? "text-[var(--g1-text)]"
                          : "cursor-default text-[var(--g1-text-muted)] opacity-60"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="checkout-step-pill"
                        transition={LIQUID_SPRING}
                        aria-hidden="true"
                        className="ios-liquid-tab-active pointer-events-none absolute inset-0 z-[2] rounded-full"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isDone ? (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                          <Check size={10} />
                        </span>
                      ) : (
                        <span
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold",
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-black/[0.08] text-[var(--g1-text-muted)] dark:bg-white/15 dark:text-white/80"
                          )}
                        >
                          {s.num}
                        </span>
                      )}
                      <span>{s.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Main Checkout Steps */}
            <div className="lg:col-span-7">
              {step === "shipping" && (
                <ShippingStep
                  addresses={addresses}
                  selectedAddressId={effectiveAddressId}
                  onSelectAddress={(id) => {
                    setSelectedAddressId(id);
                    setUseManualForm(false);
                  }}
                  showManual={showManual}
                  onToggleManual={(val) => setUseManualForm(val)}
                  manualForm={manualForm}
                  setManualForm={setManualForm}
                  selectedShipping={selectedShipping}
                  onSelectShipping={setSelectedShipping}
                />
              )}
              {step === "payment" && (
                <PaymentStep
                  selected={selectedPayment}
                  onSelect={(id) => {
                    setSelectedPayment(id);
                    setTransactionNo("");
                    setTxnError(false);
                  }}
                  transactionNo={transactionNo}
                  setTransactionNo={(v) => {
                    setTransactionNo(v);
                    setTxnError(false);
                  }}
                  totalMMK={totalMMK}
                  txnError={txnError}
                />
              )}
              {step === "review" && (
                <ReviewStep
                  items={items}
                  selectedPayment={selectedPayment}
                  selectedShipping={selectedShipping}
                  totalMMK={totalMMK}
                  transactionNo={transactionNo}
                  shippingAddress={resolvedShippingAddress}
                  onEditShipping={() => setStep("shipping")}
                  onEditPayment={() => setStep("payment")}
                />
              )}
            </div>

            {/* Right: Liquid Glass Order Summary */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="ios-liquid-card rounded-[26px] p-5 sm:p-6">
                <div className="relative z-10">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckoutBagAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                      <div>
                        <h3 className="text-sm font-bold text-[var(--g1-text)]">
                          {t("checkout.orderSummary")}
                        </h3>
                        <p className="text-[11px] text-[var(--g1-text-muted)]">
                          {items.length} item{items.length === 1 ? "" : "s"}
                        </p>
                      </div>
                    </div>

                    <CheckoutShieldAppIcon className="h-8 w-8 shrink-0 opacity-90" />
                  </div>

                  {/* Items Preview */}
                  {items.length > 0 ? (
                    <div className="mb-4 max-h-48 space-y-2.5 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center gap-3 rounded-xl border border-white/50 bg-black/[0.025] p-2 dark:border-white/10 dark:bg-white/[0.04]"
                        >
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-black/5 dark:bg-white/5">
                            {item.product.images?.[0]?.match(
                              /\.(mp4|webm|ogg|mov)$/i
                            ) ? (
                              <video
                                src={item.product.images[0]}
                                className="h-full w-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                              />
                            ) : item.product.images?.[0] ? (
                              <Image
                                src={item.product.images[0]}
                                alt={item.product.title}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            ) : (
                              <span className="flex h-full w-full items-center justify-center text-[8px] font-bold text-[var(--g1-text-muted)]">
                                G1ASS
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[var(--g1-text)]">
                              {item.product.title}
                            </p>
                            <p className="text-[11px] text-[var(--g1-text-muted)]">
                              Qty {item.quantity}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-bold tabular-nums text-[var(--g1-text)]">
                            {formatPrice(
                              item.product.priceUSD * item.quantity,
                              "USD"
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mb-4 rounded-xl border border-dashed border-[var(--g1-border)] p-4 text-center text-xs text-[var(--g1-text-muted)]">
                      Your cart is currently empty.{" "}
                      <Link
                        href="/search"
                        className="font-semibold text-[#966f38] hover:underline dark:text-[#dfc5a4]"
                      >
                        Browse products
                      </Link>
                    </div>
                  )}

                  {/* Pricing Breakdown */}
                  <div className="space-y-2 border-t border-black/[0.07] pt-3.5 dark:border-white/10">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--g1-text-muted)]">
                        {t("checkout.subtotal")}
                      </span>
                      <span className="font-medium tabular-nums text-[var(--g1-text)]">
                        ~{formatPrice(subtotalUSD, "USD")}
                      </span>
                    </div>

                    {discountUSD > 0 && (
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-[#966f38] dark:text-[#dfc5a4]">
                          Discount{" "}
                          {appliedPromo ? `(${appliedPromo.code})` : ""}
                        </span>
                        <span className="font-semibold tabular-nums text-[#966f38] dark:text-[#dfc5a4]">
                          -{formatPrice(discountUSD, "USD")}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--g1-text-muted)]">
                        {t("checkout.shipping")}
                      </span>
                      <span
                        className={cn(
                          "font-semibold tabular-nums",
                          shippingUSD === 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-[var(--g1-text)]"
                        )}
                      >
                        {shippingUSD === 0
                          ? t("checkout.free")
                          : formatPrice(shippingUSD, "USD")}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-black/[0.07] pt-3 dark:border-white/10">
                      <span className="text-sm font-bold text-[var(--g1-text)]">
                        {t("checkout.total")}
                      </span>
                      <div className="text-right">
                        <p className="text-xl font-bold tabular-nums text-[var(--g1-text)]">
                          {formatPrice(totalMMK, "MMK")}
                        </p>
                        <p className="text-[11px] font-medium tabular-nums text-[var(--g1-text-muted)]">
                          ~{formatPrice(totalUSD, "USD")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Primary Action Button */}
                  <button
                    type="button"
                    disabled={placingOrder}
                    onClick={handleContinueOrPlace}
                    className="ios-liquid-tab-active group relative mt-5 hidden w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-60 lg:flex"
                  >
                    {step === "review" ? (
                      <>
                        <Lock size={15} />
                        <span>{primaryCtaLabel}</span>
                      </>
                    ) : (
                      <>
                        <span>{primaryCtaLabel}</span>
                        <ChevronRight
                          size={16}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>

                  <div className="mt-3.5 flex items-center justify-center gap-4 text-[11px] font-medium text-[var(--g1-text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Lock size={11} className="text-emerald-600 dark:text-emerald-400" />
                      {t("checkout.encrypted")}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Truck size={11} className="text-[#966f38] dark:text-[#dfc5a4]" />
                      {t("checkout.tracked")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Floating Liquid Glass Bottom Action Bar */}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom,0px)+10px)] lg:hidden">
          <div className="ios-liquid-glass pointer-events-auto mx-auto flex max-w-lg items-center justify-between gap-3 rounded-full px-4 py-2.5">
            <div className="relative z-10 min-w-0 pl-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-muted)]">
                {t("checkout.total")}
              </p>
              <p className="truncate text-sm font-bold tabular-nums text-[var(--g1-text)]">
                {formatPrice(totalMMK, "MMK")}
              </p>
            </div>

            <button
              type="button"
              disabled={placingOrder}
              onClick={handleContinueOrPlace}
              className="ios-liquid-tab-active relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white transition-transform active:scale-95 disabled:opacity-60"
            >
              {step === "review" ? (
                <>
                  <Lock size={13} />
                  <span>{primaryCtaLabel}</span>
                </>
              ) : (
                <>
                  <span>{primaryCtaLabel}</span>
                  <ChevronRight size={14} />
                </>
              )}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

function ShippingStep({
  addresses,
  selectedAddressId,
  onSelectAddress,
  showManual,
  onToggleManual,
  manualForm,
  setManualForm,
  selectedShipping,
  onSelectShipping,
}: {
  addresses: SavedAddress[];
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
  showManual: boolean;
  onToggleManual: (val: boolean) => void;
  manualForm: ManualAddressForm;
  setManualForm: React.Dispatch<React.SetStateAction<ManualAddressForm>>;
  selectedShipping: "standard" | "express";
  onSelectShipping: (method: "standard" | "express") => void;
}) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Address Selection Card */}
      <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
        <div className="relative z-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <ServiceAddressesAppIcon className="h-10 w-10 shrink-0 shadow-xs" />
              <div>
                <h2 className="text-base font-bold text-[var(--g1-text)]">
                  {t("checkout.shipping_title")}
                </h2>
                <p className="text-xs text-[var(--g1-text-muted)]">
                  Select a saved destination or add a new address
                </p>
              </div>
            </div>

            {addresses.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleManual(!showManual)}
                  className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-3 py-1 text-xs font-semibold text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  {showManual ? "Use Saved" : "New Address"}
                </button>
                <Link
                  href="/addresses"
                  className="text-xs font-semibold text-[#966f38] hover:underline dark:text-[#dfc5a4]"
                >
                  Manage
                </Link>
              </div>
            )}
          </div>

          {addresses.length > 0 && !showManual && (
            <div className="space-y-2.5">
              {addresses.map((addr) => {
                const isSelected = selectedAddressId === addr.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => onSelectAddress(addr.id)}
                    className={cn(
                      "flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all",
                      isSelected
                        ? "border-[#c8a97e]/60 bg-[#c8a97e]/[0.08] ring-1 ring-[#c8a97e]/30"
                        : "border-white/55 bg-black/[0.025] hover:border-[#c8a97e]/40 dark:border-white/10 dark:bg-white/[0.04]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        isSelected
                          ? "border-[#09090b] bg-[#09090b] text-white dark:border-[#c8a97e] dark:bg-[#c8a97e] dark:text-[#09090b]"
                          : "border-[var(--g1-border)] bg-transparent"
                      )}
                    >
                      {isSelected && <Check size={12} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[var(--g1-text)]">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="rounded-full bg-[#c8a97e]/18 px-2 py-0.5 text-[10px] font-bold text-[#8a6532] dark:text-[#ebd4b4]">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[var(--g1-text-secondary)]">
                        {addr.fullName} · {addr.phone}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--g1-text-muted)]">
                        {addr.addressLine1}, {addr.city}, {addr.country}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {showManual && (
            <div className="space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <InputField
                  label="First Name"
                  placeholder="John"
                  value={manualForm.firstName}
                  onChange={(v) => setManualForm((p) => ({ ...p, firstName: v }))}
                />
                <InputField
                  label="Last Name"
                  placeholder="Doe"
                  value={manualForm.lastName}
                  onChange={(v) => setManualForm((p) => ({ ...p, lastName: v }))}
                />
              </div>
              <InputField
                label="Phone Number"
                placeholder="09 7XX XXX XXX"
                value={manualForm.phone}
                onChange={(v) => setManualForm((p) => ({ ...p, phone: v }))}
              />
              <InputField
                label="Street Address"
                placeholder="123 Pyay Road"
                value={manualForm.addressLine1}
                onChange={(v) =>
                  setManualForm((p) => ({ ...p, addressLine1: v }))
                }
              />
              <div className="grid gap-3.5 sm:grid-cols-2">
                <InputField
                  label="City"
                  placeholder="Yangon"
                  value={manualForm.city}
                  onChange={(v) => setManualForm((p) => ({ ...p, city: v }))}
                />
                <InputField
                  label="State / Region"
                  placeholder="Yangon Region"
                  value={manualForm.state}
                  onChange={(v) => setManualForm((p) => ({ ...p, state: v }))}
                />
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <InputField
                  label="Postal Code"
                  placeholder="11221"
                  value={manualForm.postalCode}
                  onChange={(v) =>
                    setManualForm((p) => ({ ...p, postalCode: v }))
                  }
                />
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--g1-text-secondary)]">
                    Country
                  </label>
                  <select
                    value={manualForm.country}
                    onChange={(e) =>
                      setManualForm((p) => ({ ...p, country: e.target.value }))
                    }
                    className="w-full rounded-xl border border-black/[0.08] bg-black/[0.03] px-3.5 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-all focus:border-[#c8a97e]/60 dark:border-white/12 dark:bg-white/[0.05]"
                  >
                    <option
                      value="Myanmar"
                      className="bg-[var(--g1-surface)] text-[var(--g1-text)]"
                    >
                      Myanmar
                    </option>
                    <option
                      value="Thailand"
                      className="bg-[var(--g1-surface)] text-[var(--g1-text)]"
                    >
                      Thailand
                    </option>
                    <option
                      value="China"
                      className="bg-[var(--g1-surface)] text-[var(--g1-text)]"
                    >
                      China
                    </option>
                    <option
                      value="United States"
                      className="bg-[var(--g1-surface)] text-[var(--g1-text)]"
                    >
                      United States
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Shipping Speed Card */}
      <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
        <div className="relative z-10">
          <h3 className="mb-3.5 text-sm font-bold text-[var(--g1-text)]">
            {t("checkout.shippingMethod")}
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onSelectShipping("standard")}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border p-4 text-left transition-all",
                selectedShipping === "standard"
                  ? "border-[#c8a97e]/60 bg-[#c8a97e]/[0.08] ring-1 ring-[#c8a97e]/30"
                  : "border-white/55 bg-black/[0.025] hover:border-[#c8a97e]/40 dark:border-white/10 dark:bg-white/[0.04]"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <OrderShippedAppIcon className="h-10 w-10 shadow-xs" />
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border-2",
                    selectedShipping === "standard"
                      ? "border-[#09090b] bg-[#09090b] text-white dark:border-[#c8a97e] dark:bg-[#c8a97e] dark:text-[#09090b]"
                      : "border-[var(--g1-border)]"
                  )}
                >
                  {selectedShipping === "standard" && <Check size={12} />}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--g1-text)]">
                  Standard International
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--g1-text-muted)]">
                    7–14 business days
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    Free $200+
                  </span>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectShipping("express")}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border p-4 text-left transition-all",
                selectedShipping === "express"
                  ? "border-[#c8a97e]/60 bg-[#c8a97e]/[0.08] ring-1 ring-[#c8a97e]/30"
                  : "border-white/55 bg-black/[0.025] hover:border-[#c8a97e]/40 dark:border-white/10 dark:bg-white/[0.04]"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <CheckoutExpressAppIcon className="h-10 w-10 shadow-xs" />
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border-2",
                    selectedShipping === "express"
                      ? "border-[#09090b] bg-[#09090b] text-white dark:border-[#c8a97e] dark:bg-[#c8a97e] dark:text-[#09090b]"
                      : "border-[var(--g1-border)]"
                  )}
                >
                  {selectedShipping === "express" && <Check size={12} />}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--g1-text)]">
                  Express Air Priority
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--g1-text-muted)]">
                    3–5 business days
                  </span>
                  <span className="text-xs font-bold text-[#966f38] dark:text-[#dfc5a4]">
                    +$15.00
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function PaymentStep({
  selected,
  onSelect,
  transactionNo,
  setTransactionNo,
  totalMMK,
  txnError,
}: {
  selected: string;
  onSelect: (id: string) => void;
  transactionNo: string;
  setTransactionNo: (v: string) => void;
  totalMMK: number;
  txnError: boolean;
}) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const isMobileWallet = mobileWalletIds.includes(selected);
  const wallet = walletAccounts[selected];
  const selectedMethod = paymentMethods.find((m) => m.id === selected);
  const { t } = useTranslation();

  const handleCopyPhone = () => {
    if (wallet) {
      navigator.clipboard?.writeText(wallet.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Wallet Picker */}
      <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-3">
            <CheckoutWalletAppIcon className="h-10 w-10 shrink-0 shadow-xs" />
            <div>
              <h2 className="text-base font-bold text-[var(--g1-text)]">
                {t("checkout.payment_title")}
              </h2>
              <p className="text-xs text-[var(--g1-text-muted)]">
                Select a wallet to view transfer account details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {paymentMethods.map((method) => {
              const isSelected = selected === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onSelect(method.id)}
                  className={cn(
                    "flex flex-col justify-between gap-2.5 rounded-2xl border p-3 text-left transition-all sm:p-4",
                    isSelected
                      ? "border-[#c8a97e]/70 bg-[#c8a97e]/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_8px_20px_-6px_rgba(200,169,126,0.28)] ring-1 ring-[#c8a97e]/35 dark:shadow-[0_8px_20px_-6px_rgba(200,169,126,0.22)]"
                      : "border-white/55 bg-black/[0.025] hover:border-[#c8a97e]/45 dark:border-white/10 dark:bg-white/[0.04]"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="relative h-9 w-11 overflow-hidden rounded-xl bg-white p-1 shadow-xs ring-1 ring-black/8 sm:h-10 sm:w-12">
                      <Image
                        src={method.iconSrc}
                        alt={method.name}
                        fill
                        sizes="48px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        isSelected
                          ? "border-[#09090b] bg-[#09090b] text-white dark:border-[#c8a97e] dark:bg-[#c8a97e] dark:text-[#09090b]"
                          : "border-[var(--g1-border)]"
                      )}
                    >
                      {isSelected && <Check size={12} />}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-[var(--g1-text)] sm:text-sm">
                        {method.name}
                      </span>
                      {method.tag && (
                        <span className="rounded-full bg-[#c8a97e]/18 px-1.5 py-0.5 text-[9px] font-bold text-[#8a6532] dark:text-[#ebd4b4]">
                          {method.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--g1-text-muted)]">
                      {method.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transfer Instructions + Transaction Ref */}
      {isMobileWallet && wallet && (
        <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4 dark:border-white/10">
              <div className="flex items-center gap-3">
                {selectedMethod && (
                  <div className="relative h-11 w-14 overflow-hidden rounded-xl bg-white p-1 shadow-xs ring-1 ring-black/8">
                    <Image
                      src={selectedMethod.iconSrc}
                      alt={wallet.name}
                      fill
                      sizes="56px"
                      className="object-contain p-0.5"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[var(--g1-text)]">
                    {t("checkout.payVia")} {wallet.name}
                  </p>
                  <p className="text-xs text-[var(--g1-text-muted)]">
                    {t("checkout.followInstructions")}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#c8a97e]/35 bg-[#c8a97e]/12 px-3 py-1.5 text-left sm:text-right">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8a6532] dark:text-[#dfc5a4]">
                  {t("checkout.amountDue")}
                </span>
                <span className="text-base font-bold tabular-nums text-[var(--g1-text)] sm:text-lg">
                  {formatPrice(totalMMK, "MMK")}
                </span>
              </div>
            </div>

            {/* Account Box */}
            <div className="divide-y divide-black/[0.06] rounded-2xl border border-white/55 bg-black/[0.025] px-4 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between py-3">
                <span className="text-xs text-[var(--g1-text-muted)]">
                  {t("checkout.accountName")}
                </span>
                <span className="text-xs font-bold text-[var(--g1-text)]">
                  {wallet.accountName}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div>
                  <span className="block text-[11px] text-[var(--g1-text-muted)]">
                    {wallet.name} Number
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--g1-text)]">
                    {wallet.phone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95",
                    copiedPhone
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "ios-liquid-tab-active text-white"
                  )}
                >
                  {copiedPhone ? <Check size={12} /> : <Copy size={12} />}
                  {copiedPhone ? t("common.copied") : t("common.copy")}
                </button>
              </div>
            </div>

            {/* Compact Steps */}
            <div className="rounded-2xl border border-white/50 bg-black/[0.02] p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
                {t("checkout.howToPay")}
              </p>
              <ol className="space-y-1.5">
                {[
                  t("checkout.openApp").replace(
                    "your app",
                    `your ${wallet.name} app`
                  ),
                  `${t("checkout.sendAmount")} ${formatPrice(totalMMK, "MMK")} to ${wallet.phone}`,
                  t("checkout.copyLastFive"),
                  t("checkout.pasteBelow"),
                ].map((stepLabel, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-[var(--g1-text-secondary)]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#c8a97e]/22 text-[10px] font-bold text-[#8a6532] dark:text-[#ebd4b4]">
                      {i + 1}
                    </span>
                    {stepLabel}
                  </li>
                ))}
              </ol>
            </div>

            {/* Transaction Number Input */}
            <div className="rounded-2xl border border-white/55 bg-black/[0.025] p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs font-bold text-[var(--g1-text)]">
                  <CheckoutReceiptAppIcon className="h-7 w-7 shrink-0 rounded-[9px]" />
                  <span>
                    {t("checkout.transactionLastFive")}{" "}
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                {transactionNo.length === 5 && !txnError && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Check size={10} /> Ready
                  </span>
                )}
              </div>

              <div className="relative">
                <Hash
                  size={14}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--g1-text-muted)]"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={transactionNo}
                  onChange={(e) =>
                    setTransactionNo(
                      e.target.value.replace(/[^0-9]/g, "").slice(0, 5)
                    )
                  }
                  placeholder={t("checkout.transactionPlaceholder")}
                  className={cn(
                    "w-full rounded-xl border bg-[var(--g1-surface)] py-3 pl-9 pr-10 font-mono text-base font-bold tracking-[0.22em] text-[var(--g1-text)] placeholder:font-sans placeholder:text-xs placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--g1-text-muted)] outline-none transition-all",
                    txnError
                      ? "border-red-500/60 ring-2 ring-red-500/20"
                      : transactionNo
                        ? "border-emerald-500/50 ring-1 ring-emerald-500/20"
                        : "border-black/[0.08] focus:border-[#c8a97e]/60 dark:border-white/12"
                  )}
                />
                {transactionNo && !txnError && (
                  <Check
                    size={15}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500"
                  />
                )}
              </div>
              {txnError && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-500">
                  <AlertCircle size={12} />
                  Please enter the last 5 digits from your{" "}
                  {wallet.name} receipt.
                </p>
              )}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}

function ReviewStep({
  items,
  selectedPayment,
  selectedShipping,
  totalMMK,
  transactionNo,
  shippingAddress,
  onEditShipping,
  onEditPayment,
}: {
  items: CartItem[];
  selectedPayment: string;
  selectedShipping: "standard" | "express";
  totalMMK: number;
  transactionNo: string;
  shippingAddress?: SavedAddress;
  onEditShipping: () => void;
  onEditPayment: () => void;
}) {
  const method = paymentMethods.find((m) => m.id === selectedPayment);
  const isMobileWallet = mobileWalletIds.includes(selectedPayment);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Review Overview Card */}
      <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CheckoutReceiptAppIcon className="h-10 w-10 shrink-0 shadow-xs" />
            <div>
              <h2 className="text-base font-bold text-[var(--g1-text)]">
                Review Your Order
              </h2>
              <p className="text-xs text-[var(--g1-text-muted)]">
                Confirm destination, payment ref &amp; items before placing
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c8a97e]/35 bg-[#c8a97e]/12 px-3.5 py-1.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8a6532] dark:text-[#dfc5a4]">
              Total Due
            </span>
            <span className="text-base font-bold tabular-nums text-[var(--g1-text)]">
              {formatPrice(totalMMK, "MMK")}
            </span>
          </div>
        </div>
      </section>

      {/* Shipping & Payment Two-Card Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Shipping Review Card */}
        <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
          <div className="relative z-10 flex h-full flex-col justify-between gap-3">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <ServiceAddressesAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
                    Delivery To
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onEditShipping}
                  className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  Edit
                </button>
              </div>
              <p className="text-sm font-bold text-[var(--g1-text)]">
                {shippingAddress?.fullName ?? "No address selected"}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--g1-text-secondary)]">
                {shippingAddress
                  ? `${shippingAddress.addressLine1}, ${shippingAddress.city}, ${shippingAddress.country}${shippingAddress.postalCode ? ` ${shippingAddress.postalCode}` : ""}`
                  : "Please go back and enter an address"}
              </p>
              {shippingAddress?.phone && (
                <p className="mt-1 text-xs font-medium text-[var(--g1-text-muted)]">
                  {shippingAddress.phone}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/50 bg-black/[0.025] px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
              {selectedShipping === "express" ? (
                <CheckoutExpressAppIcon className="h-6 w-6 shrink-0 rounded-[7px]" />
              ) : (
                <OrderShippedAppIcon className="h-6 w-6 shrink-0 rounded-[7px]" />
              )}
              <span className="text-xs font-semibold text-[var(--g1-text)]">
                {selectedShipping === "express"
                  ? "Express Air · 3–5 days"
                  : "Standard · 7–14 days"}
              </span>
            </div>
          </div>
        </section>

        {/* Payment Review Card */}
        <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
          <div className="relative z-10 flex h-full flex-col justify-between gap-3">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {method ? (
                    <div className="relative h-9 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-xs ring-1 ring-black/8">
                      <Image
                        src={method.iconSrc}
                        alt={method.name}
                        fill
                        sizes="44px"
                        className="object-contain p-0.5"
                      />
                    </div>
                  ) : (
                    <OrderDeliveredAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
                  )}
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
                    Payment
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onEditPayment}
                  className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  Edit
                </button>
              </div>
              <p className="text-sm font-bold text-[var(--g1-text)]">
                {method?.name ?? "Mobile Wallet"}
              </p>
              <p className="mt-0.5 text-xs text-[var(--g1-text-muted)]">
                {method?.desc}
              </p>
            </div>

            {isMobileWallet && transactionNo && (
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-2.5">
                <CheckoutVerifiedAppIcon className="h-7 w-7 shrink-0 rounded-[9px]" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Reference Registered
                  </p>
                  <p className="font-mono text-xs font-bold text-[var(--g1-text)]">
                    Last 5 digits: {transactionNo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Items & Buyer Protection Card */}
      <section className="ios-liquid-card rounded-[24px] p-4 sm:p-5">
        <div className="relative z-10">
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckoutBagAppIcon className="h-9 w-9 shrink-0 shadow-xs" />
              <h3 className="text-sm font-bold text-[var(--g1-text)]">
                Order Items ({items.length})
              </h3>
            </div>
            <span className="text-sm font-bold tabular-nums text-[#966f38] dark:text-[#dfc5a4]">
              {formatPrice(totalMMK, "MMK")}
            </span>
          </div>

          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 rounded-2xl border border-white/55 bg-black/[0.025] p-2.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-black/5 dark:bg-white/5">
                  {item.product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                    <video
                      src={item.product.images[0]}
                      className="h-full w-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : item.product.images?.[0] ? (
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-[9px] font-bold text-[var(--g1-text-muted)]">
                      G1ASS
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[var(--g1-text)]">
                    {item.product.title}
                  </p>
                  <p className="text-[11px] text-[var(--g1-text-muted)]">
                    {item.product.brand} · Qty {item.quantity}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-bold tabular-nums text-[var(--g1-text)]">
                  {formatPrice(
                    (item.product.localPrice ?? item.product.priceUSD) *
                      item.quantity,
                    item.product.localPrice ? item.product.localCurrency : "USD"
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-black/[0.025] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-2.5">
              <CheckoutShieldAppIcon className="h-7 w-7 shrink-0 rounded-[9px]" />
              <span className="text-xs font-medium text-[var(--g1-text-secondary)]">
                Encrypted checkout &amp; tracked delivery
              </span>
            </div>
            <span className="shrink-0 text-xs font-bold tabular-nums text-[var(--g1-text)]">
              {formatPrice(totalMMK, "MMK")}
            </span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function InputField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-[var(--g1-text-secondary)]">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-black/[0.08] bg-black/[0.03] px-3.5 py-2.5 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-muted)] outline-none transition-all focus:border-[#c8a97e]/60 dark:border-white/12 dark:bg-white/[0.05]"
      />
    </div>
  );
}
