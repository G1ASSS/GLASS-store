"use client";

import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing and using G1ASS Store, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.",
  },
  {
    title: "2. Products & Pricing",
    content:
      "All products listed on G1ASS Store are subject to availability. Prices are displayed in multiple currencies for convenience; the final charge will be in your selected currency at checkout. We reserve the right to modify prices without prior notice. Cross-border pricing includes estimated duties and taxes where applicable.",
  },
  {
    title: "3. Orders & Payment",
    content:
      "When you place an order, you are making an offer to purchase. We reserve the right to refuse or cancel any order for any reason. Payment is processed securely through our partnered payment providers (KBZ Pay, Wave, PayPal, Stripe, Visa, Mastercard). Your payment information is never stored on our servers.",
  },
  {
    title: "4. Shipping & Delivery",
    content:
      "G1ASS facilitates cross-border shipping from international sellers to your local address. Estimated delivery times are 7-14 business days for standard shipping and 3-5 days for express. Delivery times may vary due to customs processing. We are not responsible for delays caused by customs authorities.",
  },
  {
    title: "5. Returns & Refunds",
    content:
      "We offer a 30-day return policy for most items in their original, unused condition. Certain categories (beauty, intimate apparel) may have restrictions. Refunds are processed within 5-7 business days after we receive and inspect the returned item. Return shipping costs may apply for non-defective items.",
  },
  {
    title: "6. Intellectual Property",
    content:
      "All content on G1ASS Store, including text, graphics, logos, images, and software, is the property of G1ASS or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or create derivative works without express written consent.",
  },
  {
    title: "7. Limitation of Liability",
    content:
      "G1ASS Store shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services. Our total liability shall not exceed the amount paid by you for the specific product or service giving rise to the claim.",
  },
  {
    title: "8. Governing Law",
    content:
      "These terms shall be governed by and construed in accordance with the laws of the Republic of the Union of Myanmar, without regard to its conflict of law provisions.",
  },
];

export default function TermsPage() {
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
                <FileText size={20} className="text-[#c8a97e]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
                  Terms of Service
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
            If you have questions about these Terms, please contact us at{" "}
            <a href="mailto:legal@g1ass.store" className="text-[#c8a97e] hover:underline">
              legal@g1ass.store
            </a>
          </motion.p>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
