
import HeroSlider from "@/components/HeroSlider";
import ServicesGrid from "@/components/ServicesGrid";
import StatsSection from "@/components/StatsSection";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import {
  GoogleRatingBanner,
  ProductsSection,
  HowItWorks,
  WhyChooseUs,
  FaqSection,
} from "@/components/HomeExtras";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-deep-charcoal pt-0">
      <HeroSlider />
      <GoogleRatingBanner />
      <ServicesGrid />
      <ProductsSection />
      <StatsSection />
      <PortfolioShowcase />
      <HowItWorks />
      <AboutSection />
      <WhyChooseUs />
      <Testimonials />
      <FaqSection />
      <ContactCTA />
    </main>
  );
}
