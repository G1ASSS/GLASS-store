"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  ChevronRight,
  Check,
  Hash,
  Copy,
  AlertCircle,
  BadgeCheck,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Header } from "@/components/navigation/header";
import { Button } from "@/components/ui/button";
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

const paymentMethods = [
  {
    id: "kpay",
    name: "KPay",
    iconSrc: KPayLogoImg,
    desc: "Pay with KPay mobile wallet",
    tag: "Popular",
  },
  {
    id: "ayapay",
    name: "AYA Pay",
    iconSrc: AYAPayLogoImg,
    desc: "Pay with AYA Pay mobile wallet",
    tag: null,
  },
  {
    id: "uabpay",
    name: "UAB Pay",
    iconSrc: UABPayLogoImg,
    desc: "Pay with UAB Pay mobile wallet",
    tag: null,
  },
  {
    id: "truemoney",
    name: "True Money",
    iconSrc: TrueMoneyLogoImg,
    desc: "True Money (Thailand)",
    tag: "Thailand",
  },
];

const mobileWalletIds = ["kpay", "ayapay", "uabpay", "truemoney"];

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const addToast = useToastStore((s) => s.addToast);
  const { rate: mmkRate } = useMmkRate();

  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [selectedPayment, setSelectedPayment] = useState("kpay");
  const [transactionNo, setTransactionNo] = useState("");
  const [txnError, setTxnError] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const addresses = useAddressStore((s) => s.addresses);
  const addAddress = useAddressStore((s) => s.addAddress);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [useManualForm, setUseManualForm] = useState<boolean | null>(null);
  const [selectedShipping, setSelectedShipping] = useState<"standard" | "express">("standard");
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

  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getDiscount = useCartStore((s) => s.getDiscount);
  const appliedPromo = useCartStore((s) => s.appliedPromo);
  const { t } = useTranslation();

  const effectiveAddressId =
    selectedAddressId && addresses.some((a) => a.id === selectedAddressId)
      ? selectedAddressId
      : addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? null;

  const showManual = useManualForm ?? addresses.length === 0;
  const activeSavedAddress = !showManual
    ? addresses.find((a) => a.id === effectiveAddressId)
    : undefined;

  const resolvedShippingAddress: SavedAddress | undefined = activeSavedAddress
    ? activeSavedAddress
    : manualForm.firstName.trim() && manualForm.addressLine1.trim() && manualForm.city.trim()
    ? {
        id: "manual",
        label: "Shipping",
        fullName: `${manualForm.firstName.trim()} ${manualForm.lastName.trim()}`.trim(),
        phone: manualForm.phone.trim(),
        addressLine1: manualForm.addressLine1.trim(),
        city: manualForm.city.trim(),
        country: manualForm.country,
        postalCode: manualForm.postalCode.trim() || undefined,
        isDefault: false,
      }
    : undefined;

  const subtotalUSD = getSubtotal();
  const discountUSD = getDiscount();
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

  const steps: { key: CheckoutStep; label: string; num: number }[] = [
    { key: "shipping", label: t("checkout.step.shipping"), num: 1 },
    { key: "payment", label: t("checkout.step.payment"), num: 2 },
    { key: "review", label: t("checkout.step.review"), num: 3 },
  ];

  const currentIndex = steps.findIndex((s) => s.key === step);

  const handleContinueOrPlace = async () => {
    if (items.length === 0) {
      addToast({ type: "error", title: "Empty Cart", description: "Add items before checking out." });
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
      return;
    }

    if (step === "payment") {
      if (mobileWalletIds.includes(selectedPayment) && !transactionNo.trim()) {
        setTxnError(true);
        return;
      }
      setStep("review");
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
          shippingAddress: activeSavedAddress ? undefined : {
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
          description: data.error || "Order recorded locally; database sync pending.",
        });
      }

      if (typeof window !== "undefined") {
        const confirmationPayload = {
          orderId,
          transactionNo: transactionNo.trim(),
          paymentMethod: selectedPayment,
          totalMMK,
          items: items.map((i) => ({
            productId: i.product.id,
            title: i.product.title,
            brand: i.product.brand,
            category: i.product.category,
            quantity: i.quantity,
            price: i.product.localPrice ?? Math.ceil(i.product.priceUSD * mmkRate),
            currency: i.product.localCurrency ?? "MMK",
          })),
          committed: false,
        };
        sessionStorage.setItem("g1ass_last_order", JSON.stringify(confirmationPayload));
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

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-10 md:py-16">
          {/* Back */}
          <button
            onClick={() =>
              currentIndex > 0
                ? setStep(steps[currentIndex - 1].key)
                : router.back()
            }
            className="mb-6 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
          >
            <ArrowLeft size={16} />
            {currentIndex > 0 ? "Previous Step" : "Back to Cart"}
          </button>

          {/* Step indicator */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center justify-center gap-0">
              {steps.map((s, i) => (
                <div key={s.key} className="flex flex-1 items-center justify-center">
                  <button
                    onClick={() => i <= currentIndex && setStep(s.key)}
                    className="group relative flex w-full flex-col items-center gap-3 md:flex-row md:justify-center"
                  >
                    <div
                      className={cn(
                        "z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold shadow-sm transition-all duration-300 md:h-12 md:w-12",
                        i < currentIndex
                          ? "border-[#c8a97e] bg-[#c8a97e] text-[#09090b] shadow-[#c8a97e]/20"
                          : i === currentIndex
                          ? "border-[#c8a97e] bg-[var(--g1-bg)] text-[#c8a97e] shadow-md ring-4 ring-[#c8a97e]/10"
                          : "border-[var(--g1-border)] bg-[var(--g1-surface)] text-[var(--g1-text-faint)] group-hover:border-[var(--g1-border-hover)]"
                      )}
                    >
                      {i < currentIndex ? <Check size={18} /> : s.num}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-semibold tracking-wide transition-colors duration-300 md:text-sm",
                        i <= currentIndex ? "text-[var(--g1-text-secondary)]" : "text-[var(--g1-text-faint)]"
                      )}
                    >
                      {s.label}
                    </span>
                  </button>
                  {i < steps.length - 1 && (
                    <div className="relative mx-2 hidden h-px flex-1 md:block">
                      <div className="absolute inset-0 bg-[var(--g1-border)]" />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#c8a97e] transition-all duration-500 ease-out"
                        style={{ width: i < currentIndex ? "100%" : "0%" }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: step content */}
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
                  onSelect={(id) => { setSelectedPayment(id); setTransactionNo(""); setTxnError(false); }}
                  transactionNo={transactionNo}
                  setTransactionNo={(v) => { setTransactionNo(v); setTxnError(false); }}
                  totalMMK={totalMMK}
                  txnError={txnError}
                />
              )}
              {step === "review" && (
                <ReviewStep
                  items={items}
                  selectedPayment={selectedPayment}
                  totalMMK={totalMMK}
                  transactionNo={transactionNo}
                  shippingAddress={resolvedShippingAddress}
                />
              )}
            </div>

            {/* Right: order summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 backdrop-blur-2xl">
                <h3 className="mb-4 text-sm font-bold text-[var(--g1-text)]">
                  {t("checkout.orderSummary")}
                </h3>

                {/* Items */}
                <div className="mb-4 max-h-40 space-y-2 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-2"
                    >
                      <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-[var(--g1-input-bg)]">
                        <div className="absolute inset-0 flex items-center justify-center">
                          {item.product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                            <video src={item.product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                          ) : item.product.images?.[0] ? (
                            <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" />
                          ) : (
                            <span className="text-[8px] font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                          )}
                        </div>
                      </div>
                      <p className="flex-1 text-[11px] text-[var(--g1-text-muted)] truncate">
                        {item.product.title}
                      </p>
                      <span className="text-[11px] text-[var(--g1-text-faint)]">
                        ×{item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t border-[var(--g1-border)] pt-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--g1-text-subtle)]">{t("checkout.subtotal")}</span>
                    <span className="text-[var(--g1-text-muted)]">
                      ~{formatPrice(subtotalUSD, "USD")}
                    </span>
                  </div>
                  {discountUSD > 0 && (
                    <div className="flex justify-between text-xs">
                      <span className="text-[#c8a97e]">
                        Discount {appliedPromo ? `(${appliedPromo.code})` : ""}
                      </span>
                      <span className="text-[#c8a97e]">
                        -{formatPrice(discountUSD, "USD")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--g1-text-subtle)]">{t("checkout.shipping")}</span>
                    <span
                      className={cn(
                        "text-[var(--g1-text-muted)]",
                        shippingUSD === 0 && "text-green-400"
                      )}
                    >
                      {shippingUSD === 0
                        ? t("checkout.free")
                        : formatPrice(shippingUSD, "USD")}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--g1-border)] pt-2">
                    <span className="text-sm font-medium text-[var(--g1-text-muted)]">
                      {t("checkout.total")}
                    </span>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[var(--g1-text)]">
                        {formatPrice(totalMMK, "MMK")}
                      </p>
                      <p className="text-[10px] text-[var(--g1-text-faint)]">
                        ~{formatPrice(totalUSD, "USD")}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  disabled={placingOrder}
                  className="mt-5 w-full group"
                  onClick={handleContinueOrPlace}
                >
                  {step === "review" ? (
                    <>
                      <Shield size={16} />
                      {placingOrder ? "Placing Order..." : t("checkout.placeOrder")}
                    </>
                  ) : (
                    <>
                      {t("common.continue")}
                      <ChevronRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </Button>

                <div className="mt-3 flex items-center justify-center gap-3 text-[10px] text-[var(--g1-text-ghost)]">
                  <span className="flex items-center gap-1">
                    <Shield size={10} /> {t("checkout.encrypted")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Truck size={10} /> {t("checkout.tracked")}
                  </span>
                </div>
              </div>
            </div>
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
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="mb-6 text-xl font-bold text-[var(--g1-text)]">{t("checkout.shipping_title")}</h2>

      {/* Saved addresses */}
      {addresses.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              Saved Addresses
            </h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleManual(!showManual)}
                className="text-[10px] text-[var(--g1-text-subtle)] hover:text-[var(--g1-text)]"
              >
                {showManual ? "Use Saved Address" : "Enter New Address"}
              </button>
              <a
                href="/addresses"
                className="text-[10px] text-[#c8a97e] hover:underline"
              >
                Manage
              </a>
            </div>
          </div>
          {!showManual && (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  onClick={() => onSelectAddress(addr.id)}
                  className={cn(
                    "group relative flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition-all duration-300",
                    selectedAddressId === addr.id
                      ? "border-[#c8a97e]/40 bg-[#c8a97e]/[0.08] shadow-[0_4px_20px_-4px_rgba(200,169,126,0.1)]"
                      : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
                  )}
                >
                  <div className="flex h-5 items-center justify-center pt-0.5">
                    <div className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-300",
                      selectedAddressId === addr.id
                        ? "border-[#c8a97e] bg-[#c8a97e]"
                        : "border-[var(--g1-border-hover)] bg-[var(--g1-bg)] group-hover:border-[#c8a97e]/50"
                    )}>
                      {selectedAddressId === addr.id && <Check size={12} className="text-[#09090b]" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--g1-text)]">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="rounded-full border border-[#c8a97e]/20 bg-[#c8a97e]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#c8a97e]">
                            Default
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mb-0.5 text-xs text-[var(--g1-text-secondary)]">
                      {addr.fullName} <span className="mx-1 text-[var(--g1-text-faint)]">·</span> {addr.phone}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--g1-text-muted)]">
                      {addr.addressLine1}, {addr.city}, {addr.country}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Manual form */}
      {showManual && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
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
            onChange={(v) => setManualForm((p) => ({ ...p, addressLine1: v }))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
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
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField
              label="Postal Code"
              placeholder="11221"
              value={manualForm.postalCode}
              onChange={(v) => setManualForm((p) => ({ ...p, postalCode: v }))}
            />
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">
                Country
              </label>
              <select
                value={manualForm.country}
                onChange={(e) => setManualForm((p) => ({ ...p, country: e.target.value }))}
                className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-sm text-[var(--g1-text)] outline-none transition-all focus:border-[#c8a97e]/30"
              >
                <option value="Myanmar" className="bg-[var(--g1-surface-elevated)]">Myanmar</option>
                <option value="Thailand" className="bg-[var(--g1-surface-elevated)]">Thailand</option>
                <option value="China" className="bg-[var(--g1-surface-elevated)]">China</option>
                <option value="United States" className="bg-[var(--g1-surface-elevated)]">United States</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Shipping methods */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold text-[var(--g1-text-muted)]">
          {t("checkout.shippingMethod")}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              id: "standard" as const,
              name: "Standard International",
              time: "7-14 business days",
              price: "Free over $200",
              icon: Truck,
            },
            {
              id: "express" as const,
              name: "Express International",
              time: "3-5 business days",
              price: "+$15.00",
              icon: Truck,
            },
          ].map((method) => (
            <label
              key={method.id}
              onClick={() => onSelectShipping(method.id)}
              className={cn(
                "group relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-5 transition-all duration-300",
                selectedShipping === method.id
                  ? "border-[#c8a97e]/40 bg-[#c8a97e]/[0.04]"
                  : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--g1-input-bg)] text-[var(--g1-text-faint)] group-hover:text-[var(--g1-text-secondary)] transition-colors">
                  <method.icon size={20} />
                </div>
                <div className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                  selectedShipping === method.id
                    ? "border-[#c8a97e] bg-[#c8a97e]"
                    : "border-[var(--g1-border-hover)] bg-[var(--g1-bg)] group-hover:border-[#c8a97e]/50"
                )}>
                  {selectedShipping === method.id && <Check size={12} className="text-[#09090b]" />}
                </div>
              </div>
              <div className="mt-2">
                <p className="text-sm font-semibold text-[var(--g1-text)]">
                  {method.name}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-xs text-[var(--g1-text-faint)]">{method.time}</p>
                  <span className="text-xs font-bold text-[#c8a97e]">
                    {method.price}
                  </span>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const walletAccounts: Record<string, { name: string; phone: string; accountName: string }> = {
  kpay: { name: "KPay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  ayapay: { name: "AYA Pay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  uabpay: { name: "UAB Pay", phone: "09798033450", accountName: "Nyein Chan Aung" },
  truemoney: { name: "True Money", phone: "0815652650", accountName: "Nyein Chan Aung" },
};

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
  const { t } = useTranslation();

  const handleCopyPhone = () => {
    if (wallet) {
      navigator.clipboard.writeText(wallet.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="mb-6 text-xl font-bold text-[var(--g1-text)]">{t("checkout.payment_title")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={cn(
              "group relative flex cursor-pointer flex-col gap-4 rounded-2xl border p-5 text-left transition-all duration-300",
              selected === method.id
                ? "border-[#c8a97e]/40 bg-[#c8a97e]/[0.06] shadow-[0_4px_20px_-4px_rgba(200,169,126,0.1)]"
                : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-card-bg-hover)]"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
                <Image src={method.iconSrc} alt={method.name} fill className="object-contain p-1" />
              </div>
              <div
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300",
                  selected === method.id
                    ? "border-[#c8a97e] bg-[#c8a97e]"
                    : "border-[var(--g1-border-hover)] bg-[var(--g1-bg)] group-hover:border-[#c8a97e]/50"
                )}
              >
                {selected === method.id && (
                  <Check size={12} className="text-[#09090b]" />
                )}
              </div>
            </div>
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-[var(--g1-text)]">
                  {method.name}
                </p>
                {method.tag && (
                  <span className="rounded-full bg-[var(--g1-badge-bg)] px-2 py-0.5 text-[9px] font-medium text-[var(--g1-text-faint)]">
                    {method.tag}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[var(--g1-text-faint)]">{method.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile wallet payment instructions */}
      {isMobileWallet && wallet && (
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-5 overflow-hidden rounded-2xl border border-[#c8a97e]/20 bg-[#c8a97e]/[0.04]"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#c8a97e]/10 px-6 py-5">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-white p-1 shadow-sm ring-1 ring-black/5">
                {(() => {
                  const SelectedIconSrc = paymentMethods.find((m) => m.id === selected)?.iconSrc;
                  return SelectedIconSrc ? <Image src={SelectedIconSrc} alt={wallet.name} fill className="object-contain" /> : null;
                })()}
              </div>
              <div>
                <p className="text-base font-bold text-[var(--g1-text)]">
                  {t("checkout.payVia")} {wallet.name}
                </p>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  {t("checkout.followInstructions")}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start sm:items-end">
              <span className="text-xs text-[var(--g1-text-subtle)]">
                {t("checkout.amountDue")}
              </span>
              <span className="text-xl font-bold text-[#c8a97e]">
                {formatPrice(totalMMK, "MMK")}
              </span>
            </div>
          </div>

          <div className="grid gap-0 divide-y divide-[#c8a97e]/10 px-6">
            <div className="flex items-center justify-between py-3.5">
              <div>
                <span className="text-xs text-[var(--g1-text-subtle)]">{t("checkout.accountName")}</span>
                <p className="text-xs font-semibold text-[var(--g1-text)]">{wallet.accountName}</p>
              </div>
            </div>

            <div className="flex items-center justify-between py-3.5">
              <div>
                <span className="text-xs text-[var(--g1-text-subtle)]">{wallet.name} Number</span>
                <p className="font-mono text-sm font-bold text-[var(--g1-text)]">{wallet.phone}</p>
              </div>
              <button
                onClick={handleCopyPhone}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                  copiedPhone
                    ? "bg-green-500/10 text-green-400"
                    : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-subtle)] hover:bg-[#c8a97e]/10 hover:text-[#c8a97e]"
                )}
              >
                {copiedPhone ? <Check size={12} /> : <Copy size={12} />}
                {copiedPhone ? t("common.copied") : t("common.copy")}
              </button>
            </div>
          </div>

          <div className="border-t border-[#c8a97e]/10 bg-[#c8a97e]/[0.03] px-5 py-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              {t("checkout.howToPay")}
            </p>
            <ol className="space-y-1">
              {[
                t("checkout.openApp").replace("your app", `your ${wallet.name} app`),
                `${t("checkout.sendAmount")} ${formatPrice(totalMMK, "MMK")} to ${wallet.phone}`,
                t("checkout.copyLastFive"),
                t("checkout.pasteBelow"),
              ].map((stepLabel, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-[var(--g1-text-subtle)]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#c8a97e]/20 text-[9px] font-bold text-[#c8a97e]">
                    {i + 1}
                  </span>
                  {stepLabel}
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      )}

      {/* Transaction No. input for mobile wallets */}
      {isMobileWallet && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4"
        >
          <label className="mb-1.5 block text-xs font-semibold text-[var(--g1-text-subtle)]">
            <span className="flex items-center gap-1.5">
              <Hash size={12} className="text-[#c8a97e]" />
              {t("checkout.transactionLastFive")}
              <span className="text-red-400">*</span>
            </span>
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={transactionNo}
              onChange={(e) => setTransactionNo(e.target.value.replace(/[^0-9]/g, "").slice(0, 5))}
              placeholder={t("checkout.transactionPlaceholder")}
              className={cn(
                "w-full rounded-xl border bg-[var(--g1-input-bg)] px-4 py-3.5 font-mono text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all",
                txnError
                  ? "border-red-500/50 ring-1 ring-red-500/20 focus:border-red-500/50"
                  : transactionNo
                  ? "border-green-500/40 ring-1 ring-green-500/10 focus:border-green-500/40"
                  : "border-[var(--g1-border)] focus:border-[#c8a97e]/40 focus:ring-1 focus:ring-[#c8a97e]/20"
              )}
            />
            {transactionNo && !txnError && (
              <Check
                size={14}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400"
              />
            )}
          </div>
          {txnError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400"
            >
              <AlertCircle size={11} />
              Please enter the Transaction last 5 digit from your {wallet?.name ?? "wallet"} app to continue.
            </motion.p>
          )}
          <p className="mt-1.5 text-[10px] text-[var(--g1-text-faint)]">
            Found in your {wallet?.name ?? "wallet"} app under transaction history after payment.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

function ReviewStep({
  items,
  selectedPayment,
  totalMMK,
  transactionNo,
  shippingAddress,
}: {
  items: CartItem[];
  selectedPayment: string;
  totalMMK: number;
  transactionNo: string;
  shippingAddress?: SavedAddress;
}) {
  const method = paymentMethods.find((m) => m.id === selectedPayment);
  const isMobileWallet = mobileWalletIds.includes(selectedPayment);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="mb-6 text-xl font-bold text-[var(--g1-text)]">Review Order</h2>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 transition-all hover:border-[var(--g1-border-hover)]">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8a97e]/10">
              <MapPin size={16} className="text-[#c8a97e]" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
              Shipping Context
            </span>
          </div>
          <div className="ml-[2.5rem]">
            <p className="mb-1 text-sm font-semibold text-[var(--g1-text)]">
              {shippingAddress?.fullName ?? "No address selected"}
            </p>
            <p className="text-xs leading-relaxed text-[var(--g1-text-faint)]">
              {shippingAddress
                ? `${shippingAddress.addressLine1}${shippingAddress.addressLine2 ? `, ${shippingAddress.addressLine2}` : ""}\n${shippingAddress.city}, ${shippingAddress.country}${shippingAddress.postalCode ? ` ${shippingAddress.postalCode}` : ""}`
                : "Please go back and select a shipping address"}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[var(--g1-text-subtle)]">
              {shippingAddress?.phone ?? ""}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 transition-all hover:border-[var(--g1-border-hover)]">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8a97e]/10">
              <CreditCard size={16} className="text-[#c8a97e]" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
              Payment Allocation
            </span>
          </div>
          <div className="ml-[2.5rem]">
            <p className="mb-1 text-sm font-semibold text-[var(--g1-text)]">{method?.name ?? "KBZ Pay"}</p>
            <p className="text-xs text-[var(--g1-text-faint)]">{method?.desc}</p>

            {isMobileWallet && transactionNo && (
              <div className="mt-4 overflow-hidden rounded-xl border border-green-500/20 bg-green-500/[0.04]">
                <div className="flex items-center gap-2 border-b border-green-500/10 bg-green-500/10 px-3 py-2">
                  <BadgeCheck size={14} className="text-green-500" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green-500">
                    Payment Registered
                  </span>
                </div>
                <div className="px-3 py-2.5">
                  <span className="block text-[10px] uppercase text-[var(--g1-text-faint)]">Transaction last 5 digit</span>
                  <span className="font-mono text-sm font-bold text-[var(--g1-text)]">{transactionNo}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
        <p className="mb-3 text-xs font-medium text-[var(--g1-text-muted)]">
          Items ({items.length})
        </p>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.product.id} className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[var(--g1-input-bg)] shadow-[inset_0_0_0_1px_var(--g1-border)]">
                <div className="absolute inset-0 flex items-center justify-center">
                  {item.product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                    <video src={item.product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                  ) : item.product.images?.[0] ? (
                    <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" />
                  ) : (
                    <span className="text-[10px] font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                  )}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[var(--g1-text-secondary)] truncate">
                  {item.product.title}
                </p>
                <p className="text-[10px] text-[var(--g1-text-faint)]">
                  {item.product.brand} × {item.quantity}
                </p>
              </div>
              <span className="text-xs font-bold text-[var(--g1-text)]">
                {formatPrice(
                  (item.product.localPrice ?? item.product.priceUSD) * item.quantity,
                  item.product.localPrice ? item.product.localCurrency : "USD"
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[#c8a97e]/10 bg-[#c8a97e]/[0.04] p-5 text-center">
        <p className="text-xs text-[#c8a97e]/60">Total to Pay</p>
        <p className="text-2xl font-bold text-[var(--g1-text)]">
          {formatPrice(totalMMK, "MMK")}
        </p>
      </div>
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
      <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none",
          "transition-all focus:border-[#c8a97e]/30 focus:ring-1 focus:ring-[#c8a97e]/20"
        )}
      />
    </div>
  );
}
