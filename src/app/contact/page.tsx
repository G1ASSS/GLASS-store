"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Check,
} from "lucide-react";
import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "support@g1ass.store",
    href: "mailto:support@g1ass.store",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+95 9 123 456 789",
    href: "tel:+959123456789",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Yangon, Myanmar",
    href: null,
  },
  {
    icon: Clock,
    title: "Hours",
    value: "Mon-Sat, 9AM - 9PM (MMT)",
    href: null,
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormState({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-4xl px-4 py-10 md:px-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => history.back()}
              className="mb-6 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="mb-10 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                <MessageSquare size={20} className="text-[#c8a97e]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Contact Us
                </h1>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  We&apos;d love to hear from you
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-5">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-4 md:col-span-2"
            >
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                const Wrapper = item.href ? "a" : "div";
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                  >
                    <Wrapper
                      {...(item.href ? { href: item.href } : {})}
                      className="flex items-start gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                        <Icon size={15} className="text-[#c8a97e]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                          {item.title}
                        </p>
                        <p className="text-xs font-medium text-[var(--g1-text-secondary)]">
                          {item.value}
                        </p>
                      </div>
                    </Wrapper>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br from-[#c8a97e]/[0.04] to-transparent p-4"
              >
                <p className="text-[11px] leading-relaxed text-[var(--g1-text-faint)]">
                  For urgent issues, use our{" "}
                  <a href="/help" className="font-medium text-[#c8a97e] hover:underline">
                    Help Center
                  </a>{" "}
                  for instant answers to common questions.
                </p>
              </motion.div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="md:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6"
              >
                <h2 className="mb-5 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                  Send a Message
                </h2>

                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-all focus:border-[#c8a97e]/30"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-all focus:border-[#c8a97e]/30"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                      Subject
                    </label>
                    <select
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, subject: e.target.value }))
                      }
                      required
                      className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-xs text-[var(--g1-text)] outline-none transition-all focus:border-[#c8a97e]/30"
                    >
                      <option value="">Select a topic</option>
                      <option value="order">Order Issue</option>
                      <option value="shipping">Shipping & Delivery</option>
                      <option value="returns">Returns & Refunds</option>
                      <option value="payment">Payment Issue</option>
                      <option value="product">Product Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      className="w-full resize-none rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-3 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none transition-all focus:border-[#c8a97e]/30"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold transition-all",
                      status === "sent"
                        ? "bg-green-500/10 text-green-400"
                        : status === "sending"
                        ? "bg-[#c8a97e]/50 text-[#09090b]"
                        : "bg-[#c8a97e] text-[#09090b] hover:bg-[#dfc5a4]"
                    )}
                  >
                    {status === "sent" ? (
                      <>
                        <Check size={14} />
                        Message Sent!
                      </>
                    ) : status === "sending" ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send size={14} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
