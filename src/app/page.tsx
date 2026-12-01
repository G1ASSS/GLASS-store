import { Header } from "@/components/navigation/header";
import { Hero } from "@/components/sections/hero";
import { Categories } from "@/components/sections/categories";
import { FeaturedGrid } from "@/components/sections/featured-grid";
import { DealsBanner } from "@/components/sections/deals-banner";
import { Recommendations } from "@/components/sections/recommendations";
import { RecentlyViewed } from "@/components/sections/recently-viewed";
import { Testimonials } from "@/components/sections/testimonials";
import { PromoBanner } from "@/components/ui/promo-banner";
import { FlashSale } from "@/components/sections/flash-sale";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { WelcomeBanner } from "@/components/ui/welcome-banner";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="relative min-h-screen bg-[var(--g1-bg)]">
        <WelcomeBanner />
        <Hero />
        
        {/* Promotional Banner */}
        <div className="mx-auto max-w-7xl px-4 py-4 md:px-8">
          <PromoBanner
            message="Welcome! Get 10% off your first order"
            code="WELCOME10"
            discount="No minimum purchase"
            type="promo"
          />
        </div>

        <Categories />
        <FeaturedGrid />
        <FlashSale />
        <DealsBanner />
        <Recommendations />
        <Testimonials />
        <RecentlyViewed />
        {/* Bottom padding for mobile nav */}
        <div className="h-24 md:hidden" />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
