"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Copy, Check, ToggleLeft, ToggleRight } from "lucide-react";

interface PromoCode {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  active: boolean;
}

const initialCodes: PromoCode[] = [
  { id: "1", code: "WELCOME10", type: "percentage", value: 10, minOrder: 0, usageLimit: 1000, usedCount: 342, expiresAt: "2026-12-31", active: true },
  { id: "2", code: "GLASS20", type: "percentage", value: 20, minOrder: 100, usageLimit: 500, usedCount: 187, expiresAt: "2026-06-30", active: true },
  { id: "3", code: "FREESHIP", type: "fixed", value: 15, minOrder: 50, usageLimit: 2000, usedCount: 891, expiresAt: "2026-12-31", active: true },
  { id: "4", code: "VIP50", type: "percentage", value: 50, minOrder: 200, usageLimit: 100, usedCount: 23, expiresAt: "2026-03-31", active: false },
];

export function AdminPromotions() {
  const [codes, setCodes] = useState<PromoCode[]>(initialCodes);
  const [showForm, setShowForm] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [form, setForm] = useState({
    code: "",
    type: "percentage" as "percentage" | "fixed",
    value: "",
    minOrder: "",
    usageLimit: "",
    expiresAt: "",
  });

  const handleCopy = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggle = (id: string) => {
    setCodes(codes.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const handleDelete = (id: string) => {
    setCodes(codes.filter(c => c.id !== id));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newCode: PromoCode = {
      id: Date.now().toString(),
      code: form.code.toUpperCase(),
      type: form.type,
      value: Number(form.value),
      minOrder: Number(form.minOrder) || 0,
      usageLimit: Number(form.usageLimit) || 999999,
      usedCount: 0,
      expiresAt: form.expiresAt || "2027-12-31",
      active: true,
    };
    setCodes([...codes, newCode]);
    setForm({ code: "", type: "percentage", value: "", minOrder: "", usageLimit: "", expiresAt: "" });
    setShowForm(false);
  };

  const inputClass = "w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[var(--g1-text)]">Promotions & Promo Codes</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-xl bg-[#c8a97e] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#b8997e]"
        >
          <Plus size={16} />
          New Promo Code
        </button>
      </div>

      {/* Create Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreate}
            className="overflow-hidden rounded-2xl border border-[#c8a97e]/30 bg-[var(--g1-card-bg)] p-6"
          >
            <h3 className="mb-4 font-semibold text-[var(--g1-text)]">Create New Promo Code</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">Code *</label>
                <input required value={form.code} onChange={e => setForm({ ...form, code: e.target.value })}
                  placeholder="e.g. SUMMER25" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">Type</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value as "percentage" | "fixed" })} className={inputClass}>
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ($)</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">
                  Value * ({form.type === "percentage" ? "%" : "$"})
                </label>
                <input required type="number" value={form.value} onChange={e => setForm({ ...form, value: e.target.value })}
                  placeholder={form.type === "percentage" ? "10" : "15"} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">Min Order ($)</label>
                <input type="number" value={form.minOrder} onChange={e => setForm({ ...form, minOrder: e.target.value })}
                  placeholder="0" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">Usage Limit</label>
                <input type="number" value={form.usageLimit} onChange={e => setForm({ ...form, usageLimit: e.target.value })}
                  placeholder="Unlimited" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--g1-text-subtle)]">Expires At</label>
                <input type="date" value={form.expiresAt} onChange={e => setForm({ ...form, expiresAt: e.target.value })}
                  className={inputClass} />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" className="rounded-lg bg-[#c8a97e] px-6 py-2 text-sm font-semibold text-white hover:bg-[#b8997e]">
                Create Code
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="rounded-lg border border-[var(--g1-border)] px-6 py-2 text-sm font-medium text-[var(--g1-text-subtle)] hover:bg-[var(--g1-badge-bg)]">
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Codes Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
        <table className="w-full">
          <thead className="border-b border-[var(--g1-border)] bg-[var(--g1-badge-bg)]">
            <tr>
              {["Code", "Discount", "Min Order", "Usage", "Expires", "Status", "Actions"].map(h => (
                <th key={h} className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--g1-border)]">
            {codes.map((code, i) => (
              <motion.tr
                key={code.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[var(--g1-badge-bg)] px-2.5 py-1 font-mono text-sm font-semibold text-[#c8a97e]">
                      {code.code}
                    </span>
                    <button onClick={() => handleCopy(code.code, code.id)}
                      className="rounded p-1 text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]">
                      {copiedId === code.id ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                    </button>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm font-semibold text-[var(--g1-text)]">
                  {code.type === "percentage" ? `${code.value}% off` : `$${code.value} off`}
                </td>
                <td className="px-5 py-4 text-sm text-[var(--g1-text-subtle)]">
                  {code.minOrder > 0 ? `$${code.minOrder}` : "None"}
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm text-[var(--g1-text)]">{code.usedCount} / {code.usageLimit}</div>
                  <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-[var(--g1-badge-bg)]">
                    <div
                      className="h-full rounded-full bg-[#c8a97e]"
                      style={{ width: `${Math.min((code.usedCount / code.usageLimit) * 100, 100)}%` }}
                    />
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-[var(--g1-text-subtle)]">
                  {new Date(code.expiresAt).toLocaleDateString()}
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    code.active ? "bg-green-400/10 text-green-400" : "bg-gray-400/10 text-gray-400"
                  }`}>
                    {code.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleToggle(code.id)}
                      className="rounded-lg p-1.5 text-[var(--g1-text-subtle)] hover:bg-[var(--g1-badge-bg)]">
                      {code.active ? <ToggleRight size={18} className="text-green-400" /> : <ToggleLeft size={18} />}
                    </button>
                    <button onClick={() => handleDelete(code.id)}
                      className="rounded-lg p-1.5 text-[var(--g1-text-subtle)] hover:bg-red-500/10 hover:text-red-400">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
