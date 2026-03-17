import React from "react";
import { 
  Printer, 
  FileText, 
  Monitor, 
  BookOpen, 
  Briefcase, 
  Settings,
  Search,
  PenTool,
  CheckSquare,
  Contact
} from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Professional Printing Services | DU Graphics Printers',
  description: 'High-quality offset and digital printing solutions in Lahore. We specialize in business cards, brochures, and large format printing with surgical precision and vibrant color accuracy.',
};

export default function PrintingServicesPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      {/* 1. HERO SECTION */}
      <UniversalServiceHero 
        title="High-Precision Printing That Defines Your Brand"
        subtitle="Precision Production"
        description="Transforming digital vision into tactile excellence. Our facility combines state-of-the-art machinery with expert craftsmanship to deliver unmatched print quality for modern business needs."
        icon={Printer}
      />
      
      {/* 2. SERVICE OVERVIEW */}
      <UniversalServiceIntro 
        title="Excellence in Every Impression"
        description={[
          "At DU Graphics Printers, we understand that the tactile quality of your printed materials is a direct reflection of your brand's standards. Our facility in Lahore is engineered to deliver visual experiences that leave a lasting impact on your audience.",
          "Whether you need high-volume corporate catalogs or specialized premium business cards, our team manages every project with surgical precision, from color calibration to the final professional finish."
        ]}
        highlights={[
          "Premium Material Sourcing",
          "Advanced Color Calibration",
          "Industrial Scale Capacity",
          "Rapid Turnaround Times",
          "Sustainable Print Practices",
          "Nationwide Logistics Hub"
        ]}
        image={PlaceHolderImages.find(i => i.id === "service-print")?.imageUrl || "https://picsum.photos/seed/print/1000/1200"}
        imageHint="printing press machine"
      />

      {/* 3. PRINTING SOLUTIONS GRID */}
      <UniversalServiceFeatures 
        title="Printing Solutions"
        subtitle="Full Spectrum"
        description="A comprehensive suite of professional printing services engineered to boost your brand presence and communicate authority across every medium."
        features={[
          { title: "Premium Business Cards", description: "Suede, spot UV, and luxury embossed finishes that command immediate respect.", icon: Contact, color: "neon-lime" },
          { title: "Marketing Collateral", description: "Flyers, brochures, and catalogs that tell your brand story with vibrant clarity.", icon: FileText, color: "electric-cyan" },
          { title: "Large Format Prints", description: "High-impact billboards, roll-up banners, and indoor signage designed for maximum visibility.", icon: Monitor, color: "neon-lime" },
          { title: "Multi-page Publications", description: "Perfect-bound magazines and reports with professional layouts and superior durability.", icon: BookOpen, color: "electric-cyan" },
          { title: "Corporate Stationery", description: "Unified letterheads and envelopes that maintain brand identity across every touchpoint.", icon: Briefcase, color: "neon-lime" },
          { title: "Specialty Print Projects", description: "Custom die-cutting, foil stamping, and bespoke packaging solutions for unique needs.", icon: Settings, color: "electric-cyan" }
        ]}
      />

      {/* 4. PRINTING PROCESS SECTION */}
      <UniversalServiceProcess 
        title="The Production Journey"
        subtitle="Efficiency & Quality"
        steps={[
          { num: "01", title: "Specification", desc: "Rigorous file audit and material selection to ensure technical compatibility and vision alignment.", icon: Search, color: "neon-lime" },
          { num: "02", title: "Visual Prototyping", desc: "Digital and physical proofing for color accuracy and finish approval before industrial production.", icon: PenTool, color: "electric-cyan" },
          { num: "03", title: "Industrial Printing", desc: "High-speed execution using our fleet of industrial-grade offset and digital machinery.", icon: Printer, color: "neon-lime" },
          { num: "04", title: "QC & Fulfillment", desc: "Comprehensive final inspection and secure packaging before nationwide delivery from our Lahore hub.", icon: CheckSquare, color: "electric-cyan" }
        ]}
      />

      {/* 5. PORTFOLIO PREVIEW */}
      <DesignPortfolioPreview />
      
      {/* 6. FINAL CTA SECTION */}
      <UniversalServiceCTA 
        title="Ready to Capture Attention?"
        description="Let's build printed materials that get noticed and grow your business. Request your tailored quote now."
        buttonText="Request Your Custom Quote"
      />
    </main>
  );
}
