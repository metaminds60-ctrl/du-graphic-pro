import React from "react";
import { 
  Printer, 
  FileText, 
  Layers, 
  Scan, 
  Move, 
  Layout, 
  CheckCircle2, 
  Search, 
  PenTool, 
  CheckSquare, 
  Truck,
  Monitor,
  BookOpen,
  Briefcase,
  Settings,
  Zap,
  Cpu,
  ShieldCheck
} from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Professional Printing Services | DU Graphics Printers',
  description: 'High-quality offset and digital printing solutions in Lahore. We specialize in business cards, brochures, posters, and large format printing with precision and speed.',
};

export default function PrintingServicesPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      {/* 1. HERO SECTION */}
      <UniversalServiceHero 
        title="Professional Printing Services That Deliver Impact"
        subtitle="Precision Production"
        description="High-quality printing solutions designed to bring your brand, marketing materials, and business communications to life with exceptional precision."
        icon={Printer}
      />
      
      {/* 2. PRINTING SERVICE OVERVIEW */}
      <UniversalServiceIntro 
        title="Expertise in Every Impression"
        description={[
          "At DU Graphics Printers, we understand that the tactile quality of your printed materials speaks volumes about your brand. Our facility in Lahore is equipped with modern offset and digital printing technology to ensure vibrant colors and crisp details on every project.",
          "Whether you need high-volume corporate catalogs or quick-turnaround digital prints, our team manages every project with extreme precision, from color calibration to the final professional finish."
        ]}
        highlights={[
          "Business Card Printing",
          "Flyer & Brochure Printing",
          "Poster & Banner Printing",
          "Catalogue & Magazine Printing",
          "Corporate Print Materials",
          "Custom Printing Projects"
        ]}
        image={PlaceHolderImages.find(i => i.id === "service-print")?.imageUrl || "https://picsum.photos/seed/print/1000/1200"}
        imageHint="printing press machine"
      />

      {/* 3. PRINTING SOLUTIONS GRID */}
      <UniversalServiceFeatures 
        title="Printing Solutions"
        subtitle="Full Spectrum"
        description="We provide a comprehensive range of printing services tailored to meet the demands of modern business communication and marketing."
        features={[
          { title: "Business Cards", description: "Premium cards with spot UV, soft touch, or classic linen finishes that demand respect.", icon: ContactIcon, color: "neon-lime" },
          { title: "Flyers & Brochures", description: "High-impact marketing collateral designed for retail, corporate events, and promotions.", icon: FileText, color: "electric-cyan" },
          { title: "Posters & Banners", description: "Large format prints and indoor/outdoor signage that command attention from a distance.", icon: Monitor, color: "neon-lime" },
          { title: "Catalogues & Magazines", description: "Multi-page publications with professional perfect binding or saddle-stitch options.", icon: BookOpen, color: "electric-cyan" },
          { title: "Corporate Materials", description: "Branded letterheads, envelopes, and internal documentation for a consistent identity.", icon: Briefcase, color: "neon-lime" },
          { title: "Custom Print Projects", description: "Bespoke printing solutions, including die-cutting and specialized finishes for unique needs.", icon: Settings, color: "electric-cyan" }
        ]}
      />

      {/* 4. PRINTING PROCESS SECTION */}
      <UniversalServiceProcess 
        title="The Printing Workflow"
        subtitle="Efficiency & Quality"
        steps={[
          { num: "01", title: "File Preparation", desc: "Digital file optimization, color correction, and resolution checks for maximum sharpness.", icon: PenTool, color: "neon-lime" },
          { num: "02", title: "Proofing", desc: "Physical or digital proofs provided for client approval to ensure perfect color accuracy.", icon: Search, color: "electric-cyan" },
          { num: "03", title: "Production", desc: "High-speed printing using our state-of-the-art offset and digital machinery.", icon: Printer, color: "neon-lime" },
          { num: "04", title: "QC & Delivery", desc: "Final inspection, precision cutting, and safe packaging before nationwide delivery.", icon: CheckSquare, color: "electric-cyan" }
        ]}
      />

      {/* 5. WHY CHOOSE OUR PRINTING SERVICES */}
      <section className="py-32 px-6 lg:px-12 relative overflow-hidden bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">The DU Advantage</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-6">
              Why Partner <span className="text-gradient">With Us?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { title: "High-Resolution", desc: "Vibrant colors and razor-sharp text using the latest machine technology.", icon: Zap },
              { title: "Premium Paper", desc: "A wide selection of paper stocks, GSMs, and luxury finishes to choose from.", icon: Layers },
              { title: "Modern Equipment", desc: "Access to industrial-grade offset and digital printers for any scale.", icon: Cpu },
              { title: "Fast Turnaround", desc: "Efficient production cycles that respect your tightest deadlines.", icon: Zap },
              { title: "Nationwide Delivery", desc: "Reliable logistics from our Lahore hub to any city in Pakistan.", icon: Truck },
              { title: "Professional Finishing", desc: "Expert lamination, UV coating, and die-cutting for a high-end feel.", icon: ShieldCheck }
            ].map((f, i) => (
              <div key={i} className="glass-card p-10 rounded-3xl border-white/5 hover:border-neon-lime/20 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-lime mb-6 group-hover:bg-neon-lime group-hover:text-black transition-all duration-500">
                  <f.icon size={24} />
                </div>
                <h4 className="text-white text-xl font-headline font-bold mb-4">{f.title}</h4>
                <p className="text-white/40 leading-relaxed font-light text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO PREVIEW */}
      <DesignPortfolioPreview />
      
      {/* 7. FINAL CTA SECTION */}
      <UniversalServiceCTA 
        title="Need Professional Printing for Your Business?"
        description="Get high-quality printing solutions tailored to your brand and business needs. Let's create something extraordinary."
        buttonText="Request Your Custom Quote"
      />
    </main>
  );
}

// Inline helper for contact icon to avoid import issues if not explicitly defined
function ContactIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}
