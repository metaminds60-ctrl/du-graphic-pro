
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import ServicesGrid from "@/components/ServicesGrid";
import StatsSection from "@/components/StatsSection";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-deep-charcoal">
      <Navbar />
      <HeroSlider />
      <ServicesGrid />
      <StatsSection />
      <PortfolioShowcase />
      <AboutSection />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </main>
  );
}
