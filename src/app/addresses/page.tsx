"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Plus,
  Trash2,
  Edit3,
  Check,
  Star,
  Phone,
  X,
  ChevronDown,
  Globe,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useAddressStore } from "@/stores/address-store";
import type { SavedAddress } from "@/stores/address-store";
import { useToastStore } from "@/stores/toast-store";

export default function AddressesPage() {
  const addresses = useAddressStore((s) => s.addresses);
  const removeAddress = useAddressStore((s) => s.removeAddress);
  const setDefault = useAddressStore((s) => s.setDefault);
  const addAddress = useAddressStore((s) => s.addAddress);
  const updateAddress = useAddressStore((s) => s.updateAddress);
  const addToast = useToastStore((s) => s.addToast);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleEdit = (address: SavedAddress) => {
    setEditingId(address.id);
    setShowForm(true);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-2xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => history.back()}
              className="mb-4 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Saved Addresses
                </h1>
                <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
                  {addresses.length} address{addresses.length !== 1 ? "es" : ""} saved
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingId(null);
                  setShowForm(true);
                }}
              >
                <Plus size={14} />
                Add New
              </Button>
            </div>
          </motion.div>

          {/* Address cards */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {addresses.map((address, i) => (
                <motion.div
                  key={address.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className={cn(
                    "rounded-2xl border p-4 transition-all md:p-5",
                    address.isDefault
                      ? "border-[#c8a97e]/20 bg-[#c8a97e]/[0.03]"
                      : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)]"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg",
                          address.isDefault
                            ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                            : "bg-[var(--g1-badge-bg)] text-[var(--g1-icon)]"
                        )}
                      >
                        <MapPin size={14} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[var(--g1-text)]">
                            {address.label}
                          </span>
                          {address.isDefault && (
                            <span className="rounded-full bg-[#c8a97e]/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#c8a97e]">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[var(--g1-text-faint)]">
                          {address.fullName}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      {!address.isDefault && (
                        <button
                          onClick={() => { setDefault(address.id); addToast({ type: "success", title: "Default Updated", description: `${address.label} is now your default address` }); }}
                          className="rounded-lg p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-[#c8a97e]/10 hover:text-[#c8a97e]"
                          title="Set as default"
                        >
                          <Star size={12} />
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(address)}
                        className="rounded-lg p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
                      >
                        <Edit3 size={12} />
                      </button>
                      <button
                        onClick={() => { removeAddress(address.id); addToast({ type: "info", title: "Address Removed", description: `${address.label} has been deleted` }); }}
                        className="rounded-lg p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-0.5 pl-10">
                    <p className="text-xs text-[var(--g1-text-secondary)]">
                      {address.addressLine1}
                    </p>
                    {address.addressLine2 && (
                      <p className="text-xs text-[var(--g1-text-subtle)]">
                        {address.addressLine2}
                      </p>
                    )}
                    <p className="text-xs text-[var(--g1-text-subtle)]">
                      {address.city}, {address.country}
                      {address.postalCode ? ` ${address.postalCode}` : ""}
                    </p>
                    <div className="flex items-center gap-1 pt-1">
                      <Phone size={10} className="text-[var(--g1-text-faint)]" />
                      <span className="text-[10px] text-[var(--g1-text-faint)]">
                        {address.phone}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {addresses.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center py-16"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
                  <MapPin size={28} className="text-[var(--g1-text-ghost)]" />
                </div>
                <p className="mb-1 text-sm font-medium text-[var(--g1-text-secondary)]">
                  No addresses saved
                </p>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  Add a shipping address to speed up checkout
                </p>
              </motion.div>
            )}
          </div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />

      {/* Add/Edit Address Modal */}
      <AddressFormModal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingId(null);
        }}
        editingAddress={
          editingId ? addresses.find((a) => a.id === editingId) : undefined
        }
        onSave={(data) => {
          if (editingId) {
            updateAddress(editingId, data);
            addToast({ type: "success", title: "Address Updated", description: `${data.label} has been updated` });
          } else {
            addAddress({ ...data, isDefault: addresses.length === 0 });
            addToast({ type: "success", title: "Address Added", description: `${data.label} has been saved` });
          }
          setShowForm(false);
          setEditingId(null);
        }}
      />
    </>
  );
}

function AddressFormModal({
  isOpen,
  onClose,
  editingAddress,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  editingAddress?: SavedAddress;
  onSave: (data: Omit<SavedAddress, "id">) => void;
}) {
  const [label, setLabel] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Myanmar");
  const [postalCode, setPostalCode] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  // Populate form when editing
  const populate = () => {
    if (editingAddress) {
      setLabel(editingAddress.label);
      setFullName(editingAddress.fullName);
      setPhone(editingAddress.phone);
      setLine1(editingAddress.addressLine1);
      setLine2(editingAddress.addressLine2 ?? "");
      setCity(editingAddress.city);
      setCountry(editingAddress.country);
      setPostalCode(editingAddress.postalCode ?? "");
    } else {
      setLabel("");
      setFullName("");
      setPhone("");
      setLine1("");
      setLine2("");
      setCity("");
      setCountry("Myanmar");
      setPostalCode("");
    }
    setErrors({});
  };

  const handleSubmit = () => {
    const newErrors: Record<string, boolean> = {};
    if (!label.trim()) newErrors.label = true;
    if (!fullName.trim()) newErrors.fullName = true;
    if (!phone.trim()) newErrors.phone = true;
    if (!line1.trim()) newErrors.line1 = true;
    if (!city.trim()) newErrors.city = true;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onSave({
      label,
      fullName,
      phone,
      addressLine1: line1,
      addressLine2: line2 || undefined,
      city,
      country,
      postalCode: postalCode || undefined,
      isDefault: editingAddress?.isDefault ?? false,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--g1-overlay)] backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onAnimationComplete={() => populate()}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] p-6 backdrop-blur-3xl shadow-[var(--g1-shadow-card)] max-h-[85vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full p-1.5 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
            >
              <X size={16} />
            </button>

            <h3 className="mb-5 text-sm font-bold text-[var(--g1-text)]">
              {editingAddress ? "Edit Address" : "Add New Address"}
            </h3>

            <div className="space-y-3">
              <FormField label="Label" value={label} onChange={(v) => { setLabel(v); setErrors((e) => ({ ...e, label: false })); }} placeholder="e.g. Home, Office" error={errors.label} />
              <FormField label="Full Name" value={fullName} onChange={(v) => { setFullName(v); setErrors((e) => ({ ...e, fullName: false })); }} placeholder="Recipient name" error={errors.fullName} />
              <FormField label="Phone" value={phone} onChange={(v) => { setPhone(v.replace(/[^0-9+\s]/g, "")); setErrors((e) => ({ ...e, phone: false })); }} placeholder="+95 9 xxx xxx xxx" type="tel" error={errors.phone} />
              <FormField label="Address Line 1" value={line1} onChange={(v) => { setLine1(v); setErrors((e) => ({ ...e, line1: false })); }} placeholder="Street address" error={errors.line1} />
              <FormField label="Address Line 2" value={line2} onChange={setLine2} placeholder="Apartment, floor (optional)" />
              <div className="grid grid-cols-2 gap-3">
                <FormField label="City" value={city} onChange={(v) => { setCity(v); setErrors((e) => ({ ...e, city: false })); }} placeholder="City" error={errors.city} />
                <FormField label="Postal Code" value={postalCode} onChange={setPostalCode} placeholder="Optional" />
              </div>
              <CountrySelect value={country} onChange={setCountry} />
            </div>

            <div className="mt-6 flex gap-2">
              <Button variant="glass" size="sm" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSubmit} className="flex-1">
                <Check size={14} />
                {editingAddress ? "Update" : "Save"}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  error?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
        {label}
      </label>
      <input
        type={type}
        inputMode={type === "tel" ? "tel" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-[var(--g1-input-bg)] px-3 py-2.5 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-colors ${
          error
            ? "border-red-500/60 ring-1 ring-red-500/20"
            : "border-[var(--g1-border)] focus:border-[#c8a97e]/30"
        }`}
      />
      {error && (
        <p className="mt-1 text-[10px] text-red-400">{label} is required</p>
      )}
    </div>
  );
}

const countries = [
  { value: "Myanmar", flag: "🇲🇲" },
  { value: "Thailand", flag: "🇹🇭" },
  { value: "China", flag: "🇨🇳" },
  { value: "Singapore", flag: "🇸🇬" },
  { value: "Malaysia", flag: "🇲🇾" },
  { value: "Japan", flag: "🇯🇵" },
  { value: "South Korea", flag: "🇰🇷" },
  { value: "United States", flag: "🇺🇸" },
  { value: "United Kingdom", flag: "🇬🇧" },
];

function CountrySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = countries.find((c) => c.value === value) ?? countries[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <label className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
        Country
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex w-full items-center justify-between rounded-xl border bg-[var(--g1-input-bg)] px-3 py-2.5 text-xs text-[var(--g1-text)] outline-none transition-all",
          open ? "border-[#c8a97e]/40 ring-1 ring-[#c8a97e]/20" : "border-[var(--g1-border)] hover:border-[var(--g1-border-hover)]"
        )}
      >
        <span className="flex items-center gap-2">
          <span className="text-base">{selected.flag}</span>
          {selected.value}
        </span>
        <ChevronDown size={14} className={cn("text-[var(--g1-text-faint)] transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] shadow-lg backdrop-blur-xl"
          >
            {countries.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => { onChange(c.value); setOpen(false); }}
                className={cn(
                  "flex w-full items-center gap-2.5 px-3 py-2.5 text-xs transition-colors",
                  c.value === value
                    ? "bg-[#c8a97e]/10 text-[#c8a97e] font-semibold"
                    : "text-[var(--g1-text)] hover:bg-[var(--g1-glass-bg-hover)]"
                )}
              >
                <span className="text-base">{c.flag}</span>
                {c.value}
                {c.value === value && <Check size={12} className="ml-auto text-[#c8a97e]" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
