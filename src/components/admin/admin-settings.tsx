"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Store, CreditCard, Truck, Bell, Shield, Globe, AlertTriangle } from "lucide-react";

interface SettingsSection {
  id: string;
  label: string;
  icon: typeof Store;
}

const sections: SettingsSection[] = [
  { id: "general", label: "General", icon: Store },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "localization", label: "Localization", icon: Globe },
];

export function AdminSettings() {
  const [activeSection, setActiveSection] = useState("general");
  const [saved, setSaved] = useState(false);

  const [general, setGeneral] = useState({
    storeName: "G1ASS Store",
    storeEmail: "support@g1assstore.com",
    storePhone: "+95 9 123 456 789",
    storeAddress: "Yangon, Myanmar",
    currency: "USD",
    taxRate: "8",
    maintenanceMode: false,
  });

  const [shipping, setShipping] = useState({
    freeShippingThreshold: "100",
    standardShipping: "5.99",
    expressShipping: "12.99",
    overnightShipping: "24.99",
    internationalShipping: "29.99",
    processingDays: "1",
  });

  const [notifications, setNotifications] = useState({
    orderConfirmation: true,
    orderShipped: true,
    orderDelivered: true,
    lowStockAlert: true,
    newReview: false,
    newUser: true,
    marketingEmails: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    loginNotifications: true,
    sessionTimeout: false,
    ipAllowlist: false,
  });

  const [payments, setPayments] = useState({
    stripeEnabled: true,
    kpayEnabled: true,
    wavepayEnabled: true,
    codEnabled: false,
    stripeLive: false,
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.config) return;
        if (data.config.general) setGeneral((prev) => ({ ...prev, ...data.config.general }));
        if (data.config.shipping) setShipping((prev) => ({ ...prev, ...data.config.shipping }));
        if (data.config.notifications) setNotifications((prev) => ({ ...prev, ...data.config.notifications }));
        if (data.config.security) setSecurity((prev) => ({ ...prev, ...data.config.security }));
        if (data.config.payments) setPayments((prev) => ({ ...prev, ...data.config.payments }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          config: { general, shipping, notifications, security, payments },
        }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40";
  const labelClass = "mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]";

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <div className="w-48 shrink-0">
        <div className="sticky top-6 space-y-1 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  activeSection === section.id
                    ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                    : "text-[var(--g1-text-subtle)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                }`}
              >
                <Icon size={16} />
                {section.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-6">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6"
        >
          {/* General Settings */}
          {activeSection === "general" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">General Settings</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={labelClass}>Store Name</label>
                  <input value={general.storeName} onChange={e => setGeneral({ ...general, storeName: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Support Email</label>
                  <input type="email" value={general.storeEmail} onChange={e => setGeneral({ ...general, storeEmail: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Phone Number</label>
                  <input value={general.storePhone} onChange={e => setGeneral({ ...general, storePhone: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Store Address</label>
                  <input value={general.storeAddress} onChange={e => setGeneral({ ...general, storeAddress: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Default Currency</label>
                  <select value={general.currency} onChange={e => setGeneral({ ...general, currency: e.target.value })} className={inputClass}>
                    {["USD", "EUR", "GBP", "MMK", "THB", "SGD"].map(c => <option key={c}>{c}</option>)}
                  </select></div>
                <div><label className={labelClass}>Tax Rate (%)</label>
                  <input type="number" value={general.taxRate} onChange={e => setGeneral({ ...general, taxRate: e.target.value })} className={inputClass} /></div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-[var(--g1-text)]">Maintenance Mode</div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">Temporarily disable the store for visitors</div>
                </div>
                <button
                  onClick={() => setGeneral({ ...general, maintenanceMode: !general.maintenanceMode })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${general.maintenanceMode ? "bg-[#c8a97e]" : "bg-[var(--g1-badge-bg)]"}`}
                >
                  <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${general.maintenanceMode ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            </div>
          )}

          {/* Payment Settings */}
          {activeSection === "payments" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">Payment Settings</h3>
              {[
                { key: "stripeEnabled", label: "Stripe", desc: "Credit/Debit cards via Stripe" },
                { key: "kpayEnabled", label: "KBZPay (KPay)", desc: "Myanmar mobile payment" },
                { key: "wavepayEnabled", label: "WavePay", desc: "Myanmar Wave Money" },
                { key: "codEnabled", label: "Cash on Delivery", desc: "Pay when you receive" },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3">
                  <div>
                    <div className="text-sm font-medium text-[var(--g1-text)]">{item.label}</div>
                    <div className="text-xs text-[var(--g1-text-subtle)]">{item.desc}</div>
                  </div>
                  <button
                    onClick={() => setPayments({ ...payments, [item.key]: !payments[item.key as keyof typeof payments] })}
                    className={`relative h-6 w-11 rounded-full transition-colors ${payments[item.key as keyof typeof payments] ? "bg-[#c8a97e]" : "bg-[var(--g1-badge-bg)]"}`}
                  >
                    <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${payments[item.key as keyof typeof payments] ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-xl border border-yellow-500/20 bg-yellow-500/5 px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-[var(--g1-text)]">Stripe Live Mode</div>
                  <div className="flex items-center gap-1 text-xs text-yellow-500"><AlertTriangle size={11} className="shrink-0" /> Enable only in production</div>
                </div>
                <button
                  onClick={() => setPayments({ ...payments, stripeLive: !payments.stripeLive })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${payments.stripeLive ? "bg-yellow-500" : "bg-[var(--g1-badge-bg)]"}`}
                >
                  <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${payments.stripeLive ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            </div>
          )}

          {/* Shipping Settings */}
          {activeSection === "shipping" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">Shipping Settings</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={labelClass}>Free Shipping Threshold ($)</label>
                  <input type="number" value={shipping.freeShippingThreshold} onChange={e => setShipping({ ...shipping, freeShippingThreshold: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Processing Days</label>
                  <input type="number" value={shipping.processingDays} onChange={e => setShipping({ ...shipping, processingDays: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Standard Shipping ($)</label>
                  <input type="number" value={shipping.standardShipping} onChange={e => setShipping({ ...shipping, standardShipping: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Express Shipping ($)</label>
                  <input type="number" value={shipping.expressShipping} onChange={e => setShipping({ ...shipping, expressShipping: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>Overnight Shipping ($)</label>
                  <input type="number" value={shipping.overnightShipping} onChange={e => setShipping({ ...shipping, overnightShipping: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}>International Shipping ($)</label>
                  <input type="number" value={shipping.internationalShipping} onChange={e => setShipping({ ...shipping, internationalShipping: e.target.value })} className={inputClass} /></div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeSection === "notifications" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">Notification Settings</h3>
              <div className="space-y-3">
                {[
                  { key: "orderConfirmation", label: "Order Confirmation", desc: "Email when new order placed" },
                  { key: "orderShipped", label: "Order Shipped", desc: "Email when order ships" },
                  { key: "orderDelivered", label: "Order Delivered", desc: "Email when order delivered" },
                  { key: "lowStockAlert", label: "Low Stock Alert", desc: "Notify when product stock is low" },
                  { key: "newReview", label: "New Review", desc: "Notify when customer leaves a review" },
                  { key: "newUser", label: "New User Registration", desc: "Notify when new customer registers" },
                  { key: "marketingEmails", label: "Marketing Emails", desc: "Send promotional emails to customers" },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-[var(--g1-text)]">{item.label}</div>
                      <div className="text-xs text-[var(--g1-text-subtle)]">{item.desc}</div>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key as keyof typeof notifications] })}
                      className={`relative h-6 w-11 rounded-full transition-colors ${notifications[item.key as keyof typeof notifications] ? "bg-[#c8a97e]" : "bg-[var(--g1-badge-bg)]"}`}
                    >
                      <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${notifications[item.key as keyof typeof notifications] ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">Security Settings</h3>
              <div className="space-y-3">
                {([
                  { key: "twoFactor", label: "Two-Factor Authentication", desc: "Require 2FA for admin login" },
                  { key: "loginNotifications", label: "Login Notifications", desc: "Email alert on new admin login" },
                  { key: "sessionTimeout", label: "Session Timeout (30 min)", desc: "Auto-logout after inactivity" },
                  { key: "ipAllowlist", label: "IP Allowlist", desc: "Restrict admin access by IP" },
                ] as const).map((item) => (
                  <div key={item.key} className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-[var(--g1-text)]">{item.label}</div>
                      <div className="text-xs text-[var(--g1-text-subtle)]">{item.desc}</div>
                    </div>
                    <button
                      onClick={() => setSecurity({ ...security, [item.key]: !security[item.key] })}
                      className={`relative h-6 w-11 rounded-full transition-colors ${security[item.key] ? "bg-[#c8a97e]" : "bg-[var(--g1-badge-bg)]"}`}
                    >
                      <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${security[item.key] ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Localization Settings */}
          {activeSection === "localization" && (
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-[var(--g1-text)]">Localization</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={labelClass}>Default Language</label>
                  <select className={inputClass}>
                    {["English", "Myanmar (Burmese)", "Thai", "Chinese", "Spanish", "French"].map(l => <option key={l}>{l}</option>)}
                  </select></div>
                <div><label className={labelClass}>Timezone</label>
                  <select className={inputClass}>
                    {["Asia/Rangoon (UTC+6:30)", "Asia/Bangkok (UTC+7)", "Asia/Singapore (UTC+8)", "UTC"].map(t => <option key={t}>{t}</option>)}
                  </select></div>
                <div><label className={labelClass}>Date Format</label>
                  <select className={inputClass}>
                    {["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"].map(f => <option key={f}>{f}</option>)}
                  </select></div>
                <div><label className={labelClass}>Weight Unit</label>
                  <select className={inputClass}>
                    {["kg", "lb", "g"].map(u => <option key={u}>{u}</option>)}
                  </select></div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition-all disabled:opacity-60 ${
              saved ? "bg-green-500" : "bg-[#c8a97e] hover:bg-[#b8997e]"
            }`}
          >
            <Save size={18} />
            {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
