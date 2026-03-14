import React from "react";
import GraphicDesignHero from "@/components/services/graphic-design/GraphicDesignHero";
import DesignIntro from "@/components/services/graphic-design/DesignIntro";
import DesignServicesGrid from "@/components/services/graphic-design/DesignServicesGrid";
import DesignProcess from "@/components/services/graphic-design/DesignProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import DesignCTA from "@/components/services/graphic-design/DesignCTA";

export const metadata = {
  title: 'Graphic Designing Services | DU Graphics Printers',
  description: 'Premium graphic design services in Pakistan. We specialize in brand identity, logo design, packaging, and corporate branding to elevate your business.',
};

export default function GraphicDesignPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <GraphicDesignHero />
      <DesignIntro />
      <DesignServicesGrid />
      <DesignProcess />
      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      <DesignCTA />
    </main>
  );
}
