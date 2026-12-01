"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "We collect information you provide directly: name, email, phone number, shipping address, and payment details during checkout. We also automatically collect device information, IP address, browser type, and browsing behavior through cookies and analytics tools.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "Your information is used to process orders, provide customer support, personalize your shopping experience, send order updates, and improve our services. Our AI recommendation engine uses anonymized browsing data to suggest products you may like.",
  },
  {
    title: "3. Information Sharing",
    content:
      "We share your information with payment processors, shipping partners, and customs authorities as necessary to fulfill your orders. We never sell your personal data to third parties for marketing purposes. We may share anonymized, aggregated data with analytics partners.",
  },
  {
    title: "4. Data Security",
    content:
      "We implement industry-standard encryption (TLS 1.3) for all data transmission. Payment information is tokenized and never stored on our servers. We conduct regular security audits and maintain strict access controls for employee data access.",
  },
  {
    title: "5. Cookies & Tracking",
    content:
      "We use essential cookies for cart functionality and session management. Analytics cookies help us understand site usage. Marketing cookies enable personalized recommendations. You can manage cookie preferences through our cookie consent banner or browser settings.",
  },
  {
    title: "6. Your Rights",
    content:
      "You have the right to access, correct, or delete your personal data. You can request a copy of all data we hold about you. You can opt out of marketing communications at any time. To exercise these rights, contact us at privacy@g1ass.store.",
  },
  {
    title: "7. Data Retention",
    content:
      "We retain your account data as long as your account is active. Order history is kept for 7 years for legal and tax purposes. You can request account deletion at any time, and we will remove your data within 30 days, except where retention is required by law.",
  },
  {
    title: "8. International Data Transfers",
    content:
      "As a cross-border platform, your data may be processed in countries where our partners operate. We ensure all transfers comply with applicable data protection laws and maintain adequate safeguards for your information.",
  },
  {
    title: "9. Children's Privacy",
    content:
      "G1ASS Store is not intended for users under 16 years of age. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us immediately.",
  },
  {
    title: "10. Changes to This Policy",
    content:
      "We may update this Privacy Policy periodically. We will notify you of significant changes via email or a prominent notice on our platform. Your continued use of G1ASS Store after changes constitutes acceptance of the updated policy.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-16">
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
                <Shield size={20} className="text-[#c8a97e]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Privacy Policy
                </h1>
                <p className="text-xs text-[var(--g1-text-faint)]">
                  Last updated: March 1, 2026
                </p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <h2 className="mb-2 text-sm font-bold text-[var(--g1-text-secondary)]">
                  {section.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--g1-text-subtle)]">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-[11px] text-[var(--g1-text-faint)]"
          >
            For privacy-related inquiries, contact us at{" "}
            <a href="mailto:privacy@g1ass.store" className="text-[#c8a97e] hover:underline">
              privacy@g1ass.store
            </a>
          </motion.p>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
