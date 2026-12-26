import type { Metadata } from "next";

import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import FeaturedProject from "@/components/portfolio/FeaturedProject";
import ImpactStats from "@/components/portfolio/ImpactStats";
import PortfolioCTA from "@/components/portfolio/PortfolioCTA";

export default function PortfolioPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <PortfolioHero />
      <ImpactStats />
      <FeaturedProject />
      <PortfolioGallery />
      <PortfolioCTA />
    </main>
  );
}


export const metadata: Metadata = {
  title: "Portfolio | DU Graphics & Printers",
  description: "Explore graphic design, printing, notebook, stationery and marketing material work by DU Graphics & Printers, Lahore.",
};
