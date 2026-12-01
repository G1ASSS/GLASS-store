"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/ui-store";
import { signIn } from "next-auth/react";
import { useToastStore } from "@/stores/toast-store";
import { useTranslation } from "@/i18n/use-translation";

export function AuthModal() {
  const isOpen = useUIStore((s) => s.isAuthModalOpen);
  const setOpen = useUIStore((s) => s.setAuthModalOpen);
  const view = useUIStore((s) => s.authModalView);
  const setView = useUIStore((s) => s.setAuthModalView);
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    },
    [setOpen]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, handleEscape]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (view === "signUp") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name }),
        });
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.message || "Registration failed");
        }
        
        // Auto sign-in after registration
        const signInRes = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (signInRes?.error) {
          throw new Error("Could not log in after registration");
        }
        
        addToast({ type: "success", title: "Account Created", description: "Welcome to G1ASS Store!", duration: 4000 });
        setOpen(false);
        setTimeout(() => window.location.reload(), 1500);
      } else {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.error) {
          throw new Error("Invalid email or password");
        }
        
        addToast({ type: "success", title: "Logged In", description: "Welcome back!", duration: 4000 });
        setOpen(false);
        setTimeout(() => window.location.reload(), 1500);
      }
    } catch (error) {
      addToast({
        type: "error",
        title: "Authentication Failed",
        description: error instanceof Error ? error.message : "Authentication failed",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const socialLogin = (provider: string) => {
    signIn(provider, { callbackUrl: window.location.href });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Authentication">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[var(--g1-overlay)] backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn(
              "relative z-10 w-full max-w-md overflow-hidden rounded-3xl",
              "border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl",
              "shadow-[var(--g1-shadow-card)]"
            )}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full p-2 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
            >
              <X size={18} />
            </button>

            <div className="p-8 max-h-[90vh] overflow-y-auto no-scrollbar">
              <div className="mb-8 text-center">
                <span className="text-2xl font-bold tracking-[0.16em] text-[var(--g1-text)]">
                  G1ASS
                </span>
                <p className="mt-2 text-xs text-[var(--g1-text-faint)]">
                  {view === "signIn" ? t("common.welcomeBack") : t("auth.signUp")}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {/* Social buttons */}
                <div className="space-y-3">
                  <button onClick={() => socialLogin("google")} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-glass-bg-hover)]">
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    {t("auth.continueWithGoogle")}
                  </button>

                  <button onClick={() => socialLogin("facebook")} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-glass-bg-hover)]">
                    <svg className="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    {t("auth.continueWithFacebook")}
                  </button>
                </div>

                <div className="my-6 flex items-center gap-4">
                  <div className="h-px flex-1 bg-[var(--g1-border)]" />
                  <span className="text-[11px] uppercase tracking-wider text-[var(--g1-text-ghost)]">{t("auth.orContinueWith")} {t("auth.email")}</span>
                  <div className="h-px flex-1 bg-[var(--g1-border)]" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {view === "signUp" && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-[var(--g1-text-subtle)]">Full Name</label>
                      <div className="relative">
                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]" />
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3.5 pl-11 pr-4 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30 focus:ring-1 focus:ring-[#c8a97e]/20" required={view === "signUp"} />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--g1-text-subtle)]">{t("auth.email")}</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]" />
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@example.com" className="w-full rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3.5 pl-11 pr-4 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30 focus:ring-1 focus:ring-[#c8a97e]/20" required />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--g1-text-subtle)]">{t("auth.password")}</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]" />
                      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3.5 pl-11 pr-4 text-sm text-[var(--g1-text)] placeholder-[var(--g1-text-ghost)] outline-none transition-all focus:border-[#c8a97e]/30 focus:ring-1 focus:ring-[#c8a97e]/20" required minLength={6} />
                    </div>
                  </div>

                  <Button variant="primary" size="lg" className="w-full mt-2" type="submit" disabled={isLoading || !email || !password}>
                    {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
                    {view === "signIn" ? t("auth.signIn") : t("auth.signUp")}
                    {!isLoading && <ArrowRight size={16} />}
                  </Button>
                </form>

                <p className="mt-6 text-center text-xs text-[var(--g1-text-faint)]">
                  {view === "signIn" ? t("auth.noAccount") : t("auth.hasAccount")}{" "}
                  <button onClick={() => setView(view === "signIn" ? "signUp" : "signIn")} className="font-medium text-[#c8a97e] transition-colors hover:text-[#dfc5a4]">
                    {view === "signIn" ? t("auth.signUp") : t("auth.signIn")}
                  </button>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
