import React from "react";
import { Printer, FileText, Layers, Scan, Move, Layout, CheckCircle2 } from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Printing Services | DU Graphics Printers',
  description: 'High-quality offset and digital printing solutions in Lahore. We specialize in business cards, brochures, posters, and large format printing.',
};

export default function PrintingServicesPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <UniversalServiceHero 
        title="High-Quality Printing Solutions"
        subtitle="Precision Production"
        description="Experience the pinnacle of print quality with our state-of-the-art offset and digital printing technology. From corporate stationery to large-scale marketing collateral."
        icon={Printer}
      />
      
      <UniversalServiceIntro 
        title="Print That Makes an Impact"
        description={[
          "At DU Graphics Printers, we believe that the tactile quality of your printed materials speaks volumes about your brand. Our facility in Lahore is equipped with the latest machinery to ensure vibrant colors and crisp details.",
          "Whether you need high-volume offset printing or quick-turnaround digital prints, our team manages every project with extreme precision and attention to detail."
        ]}
        highlights={[
          "Business Cards",
          "Brochures & Flyers",
          "Posters & Banners",
          "Corporate Stationery",
          "Large Format Printing",
          "Custom Die-Cutting"
        ]}
        image={PlaceHolderImages.find(i => i.id === "service-print")?.imageUrl || "https://picsum.photos/seed/print/1000/1200"}
        imageHint="printing press"
      />

      <UniversalServiceFeatures 
        title="Our Printing Capabilities"
        subtitle="Full Spectrum"
        description="We offer a comprehensive range of printing services tailored to meet the demands of modern business communication."
        features={[
          { title: "Offset Printing", description: "Cost-effective, high-quality printing for large volume corporate projects.", icon: Layers, color: "neon-lime" },
          { title: "Digital Printing", description: "Fast and flexible printing for short runs and personalized marketing materials.", icon: Scan, color: "electric-cyan" },
          { title: "Large Format", description: "Striking banners, flex, and vinyl prints that command attention from a distance.", icon: Move, color: "neon-lime" },
          { title: "Premium Finishing", description: "Lamination, spot UV, and foil stamping to give your prints a luxury feel.", icon: Layout, color: "electric-cyan" },
          { title: "Custom Solutions", description: "Bespoke printing projects tailored to your unique specifications.", icon: FileText, color: "neon-lime" },
          { title: "Direct to Media", description: "Printing on a wide variety of surfaces including plastic, wood, and metal.", icon: Printer, color: "electric-cyan" }
        ]}
      />

      <UniversalServiceProcess 
        title="The Printing Workflow"
        subtitle="Efficiency & Quality"
        steps={[
          { num: "01", title: "Pre-Press", desc: "Digital file optimization and color calibration for maximum accuracy.", icon: Scan, color: "neon-lime" },
          { num: "02", title: "Proofing", desc: "Physical or digital proofs provided for client approval before production.", icon: FileText, color: "electric-cyan" },
          { num: "03", title: "Production", desc: "High-speed printing using our advanced offset and digital machinery.", icon: Printer, color: "neon-lime" },
          { num: "04", title: "Quality Check", desc: "Final inspection and precision cutting before nationwide delivery.", icon: CheckCircle2, color: "electric-cyan" }
        ]}
      />

      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      
      <UniversalServiceCTA 
        title="Ready to Print Your Vision?"
        description="Get in touch today for a tailored quote on your next printing project."
        buttonText="Request Printing Quote"
      />
    </main>
  );
}