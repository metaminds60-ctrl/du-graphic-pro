import type { Metadata } from "next";

import AboutHero from "@/components/about/AboutHero";
import BrandStory from "@/components/about/BrandStory";
import MissionVision from "@/components/about/MissionVision";
import TeamShowcase from "@/components/about/TeamShowcase";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import ImpactStrip from "@/components/about/ImpactStrip";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <AboutHero />
      <ImpactStrip />
      <BrandStory />
      <MissionVision />
      <WhyChooseUs />
      <TeamShowcase />
      <AboutCTA />
    </main>
  );
}


export const metadata: Metadata = {
  title: "About Us | DU Graphics & Printers Lahore",
  description: "DU Graphics & Printers — graphic design, expert printing and custom stationery from Anarkali Bazaar, Lahore, serving clients across Pakistan.",
};
