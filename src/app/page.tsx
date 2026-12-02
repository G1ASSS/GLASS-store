import { Header } from "@/components/navigation/header";
import {
  Hero,
  HomePromoTicker,
  StickyCategoryNav,
} from "@/components/sections/hero";
import { Categories } from "@/components/sections/categories";
import { FlashSale } from "@/components/sections/flash-sale";
import { EditorialShowcase } from "@/components/sections/editorial-showcase";
import { FeaturedGrid } from "@/components/sections/featured-grid";
import { Recommendations } from "@/components/sections/recommendations";
import { Testimonials } from "@/components/sections/testimonials";
import { RecentlyViewed } from "@/components/sections/recently-viewed";
import { Footer } from "@/components/sections/footer";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { WelcomeBanner } from "@/components/ui/welcome-banner";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="relative min-h-screen bg-[var(--g1-bg)]">
        <WelcomeBanner />
        <HomePromoTicker />
        <StickyCategoryNav />
        <Hero />
        <Categories />
        <FlashSale />
        <EditorialShowcase />
        <FeaturedGrid />
        <Recommendations />
        <Testimonials />
        <RecentlyViewed />

        {/* Bottom breathing room above floating iOS Liquid Glass dock */}
        <div className="h-24 md:hidden" />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
