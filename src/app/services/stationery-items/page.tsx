import React from "react";
import { Briefcase, Mail, FileText, CheckCircle2, Layout, PenTool, Search, Layers, Printer } from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Corporate Stationery Items | DU Graphics Printers',
  description: 'Professional corporate stationery printing in Pakistan. We provide letterheads, envelopes, business cards, and office files for consistent branding.',
};

export default function StationeryItemsPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <UniversalServiceHero 
        title="Professional Corporate Stationery"
        subtitle="Identity Suite"
        description="Ensure brand consistency across every physical touchpoint. We craft premium stationery sets that project professional excellence and authority."
        icon={Briefcase}
      />
      
      <UniversalServiceIntro 
        title="Your Brand, Tangible"
        description={[
          "At DU Graphics Printers, we understand that every document you send is a reflection of your brand's standards. Our corporate stationery solutions are designed to leave a lasting impression of quality and reliability.",
          "From the texture of your letterhead to the finish of your envelopes, we provide a complete ecosystem of branded materials that speak to your attention to detail."
        ]}
        highlights={[
          "Premium Letterheads",
          "Standard & Custom Envelopes",
          "Business Card Suites",
          "Branded Files & Folders",
          "Official Invoices & Slips",
          "Corporate Office Kits"
        ]}
        image={PlaceHolderImages.find(i => i.id === "portfolio-3")?.imageUrl || "https://picsum.photos/seed/stationery/1000/1200"}
        imageHint="corporate stationery set"
      />

      <UniversalServiceFeatures 
        title="Our Stationery Solutions"
        subtitle="Complete Branding"
        description="A full suite of professional materials designed to maintain your brand's integrity in the office and the marketplace."
        features={[
          { title: "Business Cards", description: "Spot UV, soft touch, or classic finishes that demand respect.", icon: CheckCircle2, color: "neon-lime" },
          { title: "Letterheads", description: "Crisp, high-grade paper stock that runs perfectly in any printer.", icon: FileText, color: "electric-cyan" },
          { title: "Branded Envelopes", description: "Available in all standard sizes with premium peel-and-seal options.", icon: Mail, color: "neon-lime" },
          { title: "Presentation Folders", description: "Custom die-cut folders to organize your proposals and documents.", icon: Briefcase, color: "electric-cyan" },
          { title: "Note Pads", description: "Professional branded pads for internal use or as client gifts.", icon: PenTool, color: "neon-lime" },
          { title: "Official Slips", description: "Customized cash memos, vouchers, and official receipt books.", icon: FileText, color: "electric-cyan" }
        ]}
      />

      <UniversalServiceProcess 
        title="Stationery Production Cycle"
        subtitle="Precision Branding"
        steps={[
          { num: "01", title: "Identity Audit", desc: "Reviewing your brand colors and typography for print consistency.", icon: Search, color: "neon-lime" },
          { num: "02", title: "Layout Design", desc: "Optimizing the layout for all stationery items to ensure visual harmony.", icon: Layout, color: "electric-cyan" },
          { num: "03", title: "Material Selection", desc: "Choosing the right paper GSM, texture, and finish for each item.", icon: Layers, color: "neon-lime" },
          { num: "04", title: "Bulk Production", desc: "Printing and nationwide delivery from our Lahore manufacturing hub.", icon: Printer, color: "electric-cyan" }
        ]}
      />

      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      
      <UniversalServiceCTA 
        title="Ready to Upgrade Your Office?"
        description="Request a quote for a complete corporate stationery kit tailored to your business needs."
        buttonText="Request Stationery Quote"
      />
    </main>
  );
}