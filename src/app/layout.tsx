import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import { AuthProvider } from "@/providers/auth-provider";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { MobileDrawer } from "@/components/navigation/mobile-drawer";
import { ToastContainer } from "@/components/ui/toast-container";
import { SearchOverlay } from "@/components/search/search-overlay";
import { AbandonedCartBanner } from "@/components/ui/abandoned-cart-banner";
import { QuickViewModal } from "@/components/ui/quick-view-modal";
import { BackToTop } from "@/components/ui/back-to-top";
import { CompareTray } from "@/components/ui/compare-tray";
import { LiveChat } from "@/components/ui/live-chat";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://g1ass-store.vercel.app"
  ),
  title: {
    default: "G1ASS Store — Luxury Cross-Border AI Commerce",
    template: "%s | G1ASS Store",
  },
  description:
    "Discover luxury products from around the world, curated by AI and delivered to your door. Premium cross-border shopping, reimagined.",
  keywords: [
    "luxury",
    "e-commerce",
    "cross-border",
    "AI shopping",
    "G1ASS",
    "Myanmar",
  ],
  openGraph: {
    type: "website",
    siteName: "G1ASS Store",
    title: "G1ASS Store — Luxury Cross-Border AI Commerce",
    description:
      "Discover luxury products from around the world, curated by AI and delivered to your door.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "G1ASS Store — Luxury Cross-Border AI Commerce",
    description:
      "Discover luxury products from around the world, curated by AI and delivered to your door.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} antialiased`}
      >
        <AuthProvider>
          <QueryProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
              <ToastContainer />
              <QuickViewModal />
              <CompareTray />
              <BackToTop />
              {children}
              <AuthModal />
              <MobileDrawer />
              <SearchOverlay />
              <AbandonedCartBanner />
              <CookieConsent />
              <ScrollProgress />
              <LiveChat />
            </ThemeProvider>
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
