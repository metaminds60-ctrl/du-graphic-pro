import React from "react";
import { Megaphone, Layout, Share2, Layers, Move, Star, FileText, Search, PenTool, Printer, Rocket } from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Marketing Materials Printing | DU Graphics Printers',
  description: 'Premium marketing collateral printing in Pakistan. We specialize in roll-up banners, flex printing, event branding, and promotional materials.',
};

export default function MarketingMaterialsPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <UniversalServiceHero 
        title="Powerful Marketing Materials"
        subtitle="Visibility & Growth"
        description="Command attention and drive results with high-impact physical marketing collateral. Designed strategically to elevate your brand presence at any scale."
        icon={Megaphone}
      />
      
      <UniversalServiceIntro 
        title="Materials That Drive Engagement"
        description={[
          "In a digital world, physical marketing materials remain a powerful way to connect with your audience. At DU Graphics Printers, we create collateral that demands to be seen.",
          "From exhibition stands to high-quality brochures, our production team in Lahore ensures that your marketing assets are printed with vibrant colors and durable finishes."
        ]}
        highlights={[
          "Roll-up & X-Banners",
          "Flex & Vinyl Printing",
          "Event Branding Kits",
          "Promotional Gift Items",
          "Point of Sale (POS) Displays",
          "Exhibition Stand Materials"
        ]}
        image={PlaceHolderImages.find(i => i.id === "portfolio-5")?.imageUrl || "https://picsum.photos/seed/marketing/1000/1200"}
        imageHint="marketing collateral"
      />

      <UniversalServiceFeatures 
        title="Collateral Solutions"
        subtitle="Full Impact"
        description="Comprehensive marketing tools designed to boost your visibility and communicate your message effectively."
        features={[
          { title: "Banners & Flex", description: "Large format flex and vinyl prints for indoor and outdoor use.", icon: Move, color: "neon-lime" },
          { title: "Event Branding", description: "Complete kits including backdrops, standees, and attendee passes.", icon: Star, color: "electric-cyan" },
          { title: "POS Materials", description: "Custom point-of-sale displays that drive impulsive purchasing.", icon: Layout, color: "neon-lime" },
          { title: "Promotional Gifts", description: "Branded pens, mugs, and keychains for corporate giveaways.", icon: Share2, color: "electric-cyan" },
          { title: "Flyers & Menus", description: "High-quality offset printing for food, retail, and service sectors.", icon: FileText, color: "neon-lime" },
          { title: "Stickers & Labels", description: "Custom die-cut stickers for product packaging and marketing.", icon: Layers, color: "electric-cyan" }
        ]}
      />

      <UniversalServiceProcess 
        title="Marketing Production Workflow"
        subtitle="Strategic Delivery"
        steps={[
          { num: "01", title: "Strategy", desc: "Identifying the goal of your material—whether it's awareness or direct conversion.", icon: Search, color: "neon-lime" },
          { num: "02", title: "Visual Design", desc: "Creating bold, high-contrast visuals optimized for the specific medium.", icon: PenTool, color: "electric-cyan" },
          { num: "03", title: "Printing", desc: "Utilizing large format and digital machinery for vibrant color output.", icon: Printer, color: "neon-lime" },
          { num: "04", title: "Delivery", desc: "Safe packaging and nationwide logistics from our Lahore headquarters.", icon: Rocket, color: "electric-cyan" }
        ]}
      />

      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      
      <UniversalServiceCTA 
        title="Ready to Capture Attention?"
        description="Let's build marketing collateral that gets noticed and grows your business."
        buttonText="Get Marketing Material Quote"
      />
    </main>
  );
}