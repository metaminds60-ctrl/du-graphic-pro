
import HeroSlider from "@/components/HeroSlider";
import ServicesGrid from "@/components/ServicesGrid";
import StatsSection from "@/components/StatsSection";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-deep-charcoal pt-0">
      <HeroSlider />
      <ServicesGrid />
      <StatsSection />
      <PortfolioShowcase />
      <AboutSection />
      <Testimonials />
      <ContactCTA />
    </main>
  );
}
