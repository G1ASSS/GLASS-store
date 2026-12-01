"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Settings,
  Sun,
  Moon,
  Globe,
  DollarSign,
  Bell,
  Eye,
  Trash2,
  Monitor,
  Lock,
  User,
  Save,
  LogIn,
} from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { useUIStore } from "@/stores/ui-store";
import { useTheme } from "next-themes";
import { SUPPORTED_LOCALES } from "@/i18n/use-translation";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";
import { useToastStore } from "@/stores/toast-store";
import { useSession, signOut } from "next-auth/react";

const currencies = [
  { code: "MMK", label: "Myanmar Kyat (MMK)" },
  { code: "USD", label: "US Dollar (USD)" },
  { code: "THB", label: "Thai Baht (THB)" },
  { code: "CNY", label: "Chinese Yuan (CNY)" },
  { code: "EUR", label: "Euro (EUR)" },
];

const NOTIF_STORAGE_KEY = "g1ass-notification-prefs";
const DEFAULT_NOTIF_PREFS = {
  orders: true,
  promotions: true,
  delivery: true,
  system: false,
};

function SettingsContent() {
  const { theme, setTheme } = useTheme();
  const locale = useUIStore((s) => s.activeLocale);
  const setLocale = useUIStore((s) => s.setLocale);
  const currency = useUIStore((s) => s.activeCurrency);
  const setCurrency = useUIStore((s) => s.setCurrency);
  const setAuthModalOpen = useUIStore((s) => s.setAuthModalOpen);
  const clearRecentlyViewed = useRecentlyViewedStore((s) => s.clearAll);
  const [cleared, setCleared] = useState(false);
  const addToast = useToastStore((s) => s.addToast);
  const { data: session, status, update } = useSession();
  const isLoggedIn = status === "authenticated";

  // Account state
  const [displayName, setDisplayName] = useState(session?.user?.name || "");
  const [nameSaving, setNameSaving] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);

  const [notifications, setNotifications] = useState<typeof DEFAULT_NOTIF_PREFS>(() => {
    if (typeof window === "undefined") return DEFAULT_NOTIF_PREFS;
    try {
      const saved = localStorage.getItem(NOTIF_STORAGE_KEY);
      return saved ? { ...DEFAULT_NOTIF_PREFS, ...JSON.parse(saved) } : DEFAULT_NOTIF_PREFS;
    } catch {
      return DEFAULT_NOTIF_PREFS;
    }
  });

  const handleToggleNotification = (key: keyof typeof DEFAULT_NOTIF_PREFS) => {
    setNotifications((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (typeof window !== "undefined") {
        localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    });
  };

  const handleSaveName = async () => {
    if (!displayName.trim()) return;
    setNameSaving(true);
    try {
      const res = await fetch("/api/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: displayName.trim() }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to update name");
      await update({ name: displayName.trim() });
      addToast({ type: "success", title: "Name Updated", description: "Your display name has been saved." });
    } catch (err) {
      addToast({
        type: "error",
        title: "Update Failed",
        description: err instanceof Error ? err.message : "Failed to update name",
      });
    } finally {
      setNameSaving(false);
    }
  };

  const handleChangePassword = async () => {
    setPasswordError("");
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to update password");
      addToast({ type: "success", title: "Password Changed", description: "Your password has been updated successfully." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      addToast({
        type: "error",
        title: "Update Failed",
        description: err instanceof Error ? err.message : "Failed to update password",
      });
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleClearData = () => {
    clearRecentlyViewed();
    if (typeof window !== "undefined") {
      localStorage.removeItem("g1ass-search-history");
    }
    setCleared(true);
    setTimeout(() => setCleared(false), 2000);
  };

  const handleDeleteAccount = async () => {
    if (!isLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (!window.confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
      return;
    }
    setDeletingAccount(true);
    try {
      const res = await fetch("/api/user", { method: "DELETE" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to delete account");
      addToast({ type: "success", title: "Account Deleted", description: "Your account has been permanently removed." });
      await signOut({ callbackUrl: "/" });
    } catch (err) {
      addToast({
        type: "error",
        title: "Deletion Failed",
        description: err instanceof Error ? err.message : "Could not delete account",
      });
    } finally {
      setDeletingAccount(false);
    }
  };

  const router = useRouter();
  const searchParams = useSearchParams();
  const section = searchParams.get("section");

  useEffect(() => {
    if (!section) {
      router.replace("/settings?section=appearance");
    }
  }, [section, router]);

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
            {section ? (
              <button
                onClick={() => router.back()}
                className="mb-4 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : null}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                <Settings size={20} className="text-[#c8a97e]" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                Settings
              </h1>
            </div>
          </motion.div>

          <div className="space-y-6">
            {section === "appearance" && (
              <SettingsSection title="Appearance" icon={Sun} delay={0}>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "light", label: "Light", icon: Sun },
                    { value: "dark", label: "Dark", icon: Moon },
                    { value: "system", label: "System", icon: Monitor },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => setTheme(opt.value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border p-4 transition-all",
                          theme === opt.value
                            ? "border-[#c8a97e]/30 bg-[#c8a97e]/[0.06] text-[#c8a97e]"
                            : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-subtle)] hover:border-[var(--g1-border-hover)]"
                        )}
                      >
                        <Icon size={18} />
                        <span className="text-[10px] font-medium">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </SettingsSection>
            )}

            {section === "language" && (
              <>
                <SettingsSection title="Language" icon={Globe} delay={0}>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {SUPPORTED_LOCALES.map((loc) => (
                      <button
                        key={loc.code}
                        onClick={() => setLocale(loc.code)}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-3 py-3 transition-all",
                          locale === loc.code
                            ? "border-[#c8a97e]/30 bg-[#c8a97e]/[0.06]"
                            : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)]"
                        )}
                      >
                        <span className="text-sm">{loc.flag}</span>
                        <span
                          className={cn(
                            "text-xs font-medium",
                            locale === loc.code
                              ? "text-[#c8a97e]"
                              : "text-[var(--g1-text-secondary)]"
                          )}
                        >
                          {loc.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </SettingsSection>

                <SettingsSection title="Currency" icon={DollarSign} delay={0.1}>
                  <div className="space-y-1.5">
                    {currencies.map((cur) => (
                      <button
                        key={cur.code}
                        onClick={() => setCurrency(cur.code)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-all",
                          currency === cur.code
                            ? "border-[#c8a97e]/30 bg-[#c8a97e]/[0.06]"
                            : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] hover:border-[var(--g1-border-hover)]"
                        )}
                      >
                        <span
                          className={cn(
                            "text-xs font-medium",
                            currency === cur.code
                              ? "text-[#c8a97e]"
                              : "text-[var(--g1-text-secondary)]"
                          )}
                        >
                          {cur.label}
                        </span>
                        {currency === cur.code && (
                          <span className="h-2 w-2 rounded-full bg-[#c8a97e]" />
                        )}
                      </button>
                    ))}
                  </div>
                </SettingsSection>
              </>
            )}

            {section === "notifications" && (
              <SettingsSection title="Notifications" icon={Bell} delay={0}>
                <div className="space-y-3">
                  {[
                    { key: "orders" as const, label: "Order updates", desc: "Shipping, delivery, and status changes" },
                    { key: "promotions" as const, label: "Promotions", desc: "Flash deals, new promos, and VIP offers" },
                    { key: "delivery" as const, label: "Delivery alerts", desc: "Real-time delivery tracking updates" },
                    { key: "system" as const, label: "System notices", desc: "Maintenance and app updates" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-3"
                    >
                      <div>
                        <p className="text-xs font-medium text-[var(--g1-text-secondary)]">
                          {item.label}
                        </p>
                        <p className="text-[10px] text-[var(--g1-text-faint)]">
                          {item.desc}
                        </p>
                      </div>
                      <button
                        onClick={() => handleToggleNotification(item.key)}
                        className={cn(
                          "relative h-6 w-11 rounded-full transition-colors",
                          notifications[item.key]
                            ? "bg-[#c8a97e]"
                            : "bg-[var(--g1-badge-bg)]"
                        )}
                      >
                        <span
                          className={cn(
                            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                            notifications[item.key]
                              ? "translate-x-5"
                              : "translate-x-0.5"
                          )}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </SettingsSection>
            )}

            {section === "account" && (
              isLoggedIn ? (
                <SettingsSection title="Account" icon={User} delay={0}>
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
                      <label className="mb-2 block text-xs font-semibold text-[var(--g1-text-secondary)]">
                        Display Name
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={displayName || session?.user?.name || ""}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Your name"
                          className="flex-1 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30"
                        />
                        <button
                          onClick={handleSaveName}
                          disabled={nameSaving || !displayName.trim() || displayName === session?.user?.name}
                          className="flex items-center gap-1.5 rounded-xl bg-[#c8a97e] px-4 py-2.5 text-xs font-semibold text-[#09090b] transition-all hover:bg-[#b89a6e] disabled:opacity-40 disabled:pointer-events-none"
                        >
                          {nameSaving ? (
                            <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#09090b]/20 border-t-[#09090b]" />
                          ) : (
                            <Save size={13} />
                          )}
                          Save
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 space-y-3">
                      <label className="block text-xs font-semibold text-[var(--g1-text-secondary)]">
                        Change Password
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => { setCurrentPassword(e.target.value); setPasswordError(""); }}
                        placeholder="Current password"
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30"
                      />
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => { setNewPassword(e.target.value); setPasswordError(""); }}
                        placeholder="New password"
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30"
                      />
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value); setPasswordError(""); }}
                        placeholder="Confirm new password"
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2.5 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30"
                      />
                      {passwordError && (
                        <p className="text-[11px] text-red-400">{passwordError}</p>
                      )}
                      <button
                        onClick={handleChangePassword}
                        disabled={passwordSaving || !currentPassword || !newPassword || !confirmPassword}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2.5 text-xs font-semibold text-[var(--g1-text-secondary)] transition-all hover:border-[var(--g1-border-hover)] hover:text-[var(--g1-text)] disabled:opacity-40 disabled:pointer-events-none"
                      >
                        {passwordSaving ? (
                          <span className="h-3 w-3 animate-spin rounded-full border-2 border-[var(--g1-text-faint)] border-t-[var(--g1-text-secondary)]" />
                        ) : (
                          <Lock size={13} />
                        )}
                        Update Password
                      </button>
                    </div>
                  </div>
                </SettingsSection>
              ) : (
                <SettingsSection title="Account" icon={User} delay={0}>
                  <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 text-center">
                    <p className="mb-4 text-sm text-[var(--g1-text-muted)]">
                      Sign in to manage your display name, password, and account settings.
                    </p>
                    <button
                      onClick={() => setAuthModalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#c8a97e] px-5 py-2.5 text-xs font-semibold text-[#09090b] transition-all hover:bg-[#b89a6e]"
                    >
                      <LogIn size={14} />
                      Sign In
                    </button>
                  </div>
                </SettingsSection>
              )
            )}

            {section === "privacy" && (
              <SettingsSection title="Data & Privacy" icon={Eye} delay={0}>
                <div className="space-y-2">
                  <button onClick={handleClearData} className="flex w-full items-center gap-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-3 text-left transition-all hover:border-[var(--g1-border-hover)]">
                    <Trash2 size={14} className={cleared ? "text-green-400" : "text-[var(--g1-text-faint)]"} />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-[var(--g1-text-secondary)]">
                        {cleared ? "Data cleared!" : "Clear browsing data"}
                      </p>
                      <p className="text-[10px] text-[var(--g1-text-faint)]">
                        Remove recently viewed and search history
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    disabled={deletingAccount}
                    className="flex w-full items-center gap-3 rounded-xl border border-red-500/10 bg-red-500/[0.03] px-4 py-3 text-left transition-all hover:border-red-500/20 disabled:opacity-50"
                  >
                    <Trash2 size={14} className="text-red-400" />
                    <div>
                      <p className="text-xs font-medium text-red-400">
                        {deletingAccount ? "Deleting account..." : "Delete account"}
                      </p>
                      <p className="text-[10px] text-[var(--g1-text-faint)]">
                        Permanently remove your account and data
                      </p>
                    </div>
                  </button>
                </div>
              </SettingsSection>
            )}
          </div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--g1-bg)]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#c8a97e]/20 border-t-[#c8a97e]" />
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}

function SettingsSection({
  title,
  icon: Icon,
  delay,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mb-3 flex items-center gap-2">
        <Icon size={14} className="text-[var(--g1-text-faint)]" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
          {title}
        </h2>
      </div>
      {children}
    </motion.div>
  );
}
