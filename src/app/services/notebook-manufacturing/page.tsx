import React from "react";
import { Book, Bookmark, PenTool, Layout, Layers, Package, FileText, Printer } from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Notebook Manufacturing | DU Graphics Printers',
  description: 'Custom notebook manufacturers in Pakistan. We specialize in corporate diaries, school journals, and premium branded notebooks with bulk production.',
};

export default function NotebookManufacturingPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <UniversalServiceHero 
        title="Custom Notebook Manufacturing"
        subtitle="Bespoke Stationery"
        description="Premium journals, planners, and corporate diaries crafted with fine materials and precision binding. Designed for modern brands and creative thinkers."
        icon={Book}
      />
      
      <UniversalServiceIntro 
        title="Stationery with a Soul"
        description={[
          "DU Graphics & Printers is a leading manufacturer of high-quality notebooks in Pakistan. We combine traditional craftsmanship with industrial speed to deliver exceptional stationery solutions.",
          "Our notebooks are more than just paper; they are a canvas for your brand's story, featuring customizable covers, premium paper stock, and durable binding options."
        ]}
        highlights={[
          "Corporate Diaries",
          "School & College Notebooks",
          "Luxury Journals",
          "Custom Branded Planners",
          "Bulk Production Capacity",
          "Foil Stamping & Embossing"
        ]}
        image={PlaceHolderImages.find(i => i.id === "hero-notebook")?.imageUrl || "https://picsum.photos/seed/notebook/1000/1200"}
        imageHint="custom notebooks"
      />

      <UniversalServiceFeatures 
        title="Craftsmanship Details"
        subtitle="Excellence in Every Page"
        description="We offer a wide range of customization options to create the perfect notebook for your school, office, or retail brand."
        features={[
          { title: "Custom Covers", description: "Hardcover, softbound, or linen-bound options with your branding.", icon: Bookmark, color: "neon-lime" },
          { title: "Inner Layouts", description: "Ruled, grid, dotted, or completely custom layouts for your specific needs.", icon: Layout, color: "electric-cyan" },
          { title: "Luxury Finishing", description: "Gold/silver foil stamping, spot UV, and debossing for a premium feel.", icon: Layers, color: "neon-lime" },
          { title: "Premium Paper", description: "A variety of GSM options and paper textures including recycled stock.", icon: FileText, color: "electric-cyan" },
          { title: "Secure Binding", description: "Thread-sewn, perfect bound, or spiral options for maximum durability.", icon: Book, color: "neon-lime" },
          { title: "Bulk Shipping", description: "Nationwide delivery from Lahore HQ to all cities across Pakistan.", icon: Package, color: "electric-cyan" }
        ]}
      />

      <UniversalServiceProcess 
        title="How We Build Your Notebooks"
        subtitle="From Concept to Catalog"
        steps={[
          { num: "01", title: "Specification", desc: "Choose your size, binding style, paper quality, and cover finish.", icon: FileText, color: "neon-lime" },
          { num: "02", title: "Cover Design", desc: "Our design team creates a mock-up of your branded cover for approval.", icon: PenTool, color: "electric-cyan" },
          { num: "03", title: "Bulk Printing", desc: "We move into mass production using high-speed offset machinery.", icon: Printer, color: "neon-lime" },
          { num: "04", title: "Binding & QC", desc: "Each unit is precisely bound and inspected for quality before packing.", icon: Book, color: "electric-cyan" }
        ]}
      />

      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      
      <UniversalServiceCTA 
        title="Start Your Bulk Order Today"
        description="Custom notebooks for your team, students, or customers. Request a volume quote now."
        buttonText="Get Bulk Quote"
      />
    </main>
  );
}