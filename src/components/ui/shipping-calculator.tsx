"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Truck, MapPin, Package, Clock } from "lucide-react";

interface ShippingOption {
  id: string;
  name: string;
  price: number;
  estimatedDays: string;
  icon: typeof Truck;
}

const shippingOptions: ShippingOption[] = [
  {
    id: "standard",
    name: "Standard Shipping",
    price: 5.99,
    estimatedDays: "5-7 business days",
    icon: Package,
  },
  {
    id: "express",
    name: "Express Shipping",
    price: 12.99,
    estimatedDays: "2-3 business days",
    icon: Truck,
  },
  {
    id: "overnight",
    name: "Overnight Delivery",
    price: 24.99,
    estimatedDays: "Next business day",
    icon: Clock,
  },
];

export function ShippingCalculator() {
  const [zipCode, setZipCode] = useState("");
  const [country, setCountry] = useState("US");
  const [calculated, setCalculated] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode) return;
    setCalculated(true);
  };

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
          <Truck size={20} className="text-green-400" />
        </div>
        <div>
          <h3 className="font-semibold text-[var(--g1-text)]">
            Calculate Shipping
          </h3>
          <p className="text-xs text-[var(--g1-text-subtle)]">
            Enter your location to see delivery options
          </p>
        </div>
      </div>

      <form onSubmit={handleCalculate} className="mb-4 space-y-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">
            Country
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
          >
            <option value="US">United States</option>
            <option value="MM">Myanmar</option>
            <option value="TH">Thailand</option>
            <option value="SG">Singapore</option>
            <option value="GB">United Kingdom</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">
            ZIP / Postal Code
          </label>
          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
            />
            <input
              type="text"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              placeholder="Enter ZIP code"
              className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#c8a97e] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8997e]"
        >
          Calculate Shipping
        </button>
      </form>

      {calculated && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="space-y-2 overflow-hidden"
        >
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-subtle)]">
            Available Options
          </div>
          {shippingOptions.map((option, index) => {
            const Icon = option.icon;
            const isSelected = selectedOption === option.id;

            return (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedOption(option.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[#c8a97e] bg-[#c8a97e]/10"
                    : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] hover:bg-[var(--g1-badge-bg)]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isSelected ? "bg-[#c8a97e]" : "bg-[var(--g1-badge-bg)]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={isSelected ? "text-white" : "text-[var(--g1-text-subtle)]"}
                  />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-[var(--g1-text)]">
                    {option.name}
                  </div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">
                    {option.estimatedDays}
                  </div>
                </div>
                <div className="text-lg font-bold text-[var(--g1-text)]">
                  ${option.price.toFixed(2)}
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
