import type { Metadata } from "next";
import ServiceSection from "@/components/ServiceSection";
import ServicesHero from "@/components/ServicesHero";
import ServicesCTA from "@/components/ServicesCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const servicesData = [
  {
    number: "01",
    title: "Graphic Designing",
    description: "We craft captivating visual identities and high-impact branding that set your business apart in a crowded marketplace. Our design philosophy blends creative strategy with technical precision.",
    highlights: ["Logo & Brand Identity", "Packaging Design", "Social Media Creatives", "Print Design"],
    image: PlaceHolderImages.find(i => i.id === "service-design")?.imageUrl || "https://picsum.photos/seed/design/1200/800",
    color: "neon-lime",
    href: "/services/graphic-design"
  },
  {
    number: "02",
    title: "Printing Services",
    description: "Experience high-precision digital and offset printing. We utilize cutting-edge machinery to deliver exceptional color accuracy and finishing for all your corporate and personal requirements.",
    highlights: ["Business Cards", "Flyers & Brochures", "Large Format Printing", "Custom Print Solutions"],
    image: PlaceHolderImages.find(i => i.id === "service-print")?.imageUrl || "https://picsum.photos/seed/print/1200/800",
    color: "electric-cyan",
    href: "/services/printing-services"
  },
  {
    number: "03",
    title: "Notebook Manufacturers",
    description: "Premium custom notebook manufacturing for schools, offices, and global brands. We specialize in high-quality materials, bespoke cover finishes, and durable binding solutions.",
    highlights: ["Custom Covers", "Bulk Production", "Branded Notebooks", "School & Corporate Orders"],
    image: PlaceHolderImages.find(i => i.id === "hero-notebook")?.imageUrl || "https://picsum.photos/seed/notebook/1200/800",
    color: "neon-lime",
    href: "/services/notebook-manufacturing"
  },
  {
    number: "04",
    title: "Web Development",
    description: "Modern, blazing-fast, and conversion-focused websites engineered with the latest technologies. We build digital homes that are as functional as they are beautiful.",
    highlights: ["Business Websites", "E-commerce", "Landing Pages", "Performance Optimization"],
    image: PlaceHolderImages.find(i => i.id === "service-web")?.imageUrl || "https://picsum.photos/seed/service3/800/600",
    color: "electric-cyan",
    href: "/services/web-development"
  },
  {
    number: "05",
    title: "Stationery Items",
    description: "Complete corporate stationery suites that maintain brand consistency across every touchpoint. From letterheads to custom office kits, we ensure your identity is flawlessly represented.",
    highlights: ["Letterheads", "Envelopes", "Files & Folders", "Custom Office Kits"],
    image: PlaceHolderImages.find(i => i.id === "portfolio-3")?.imageUrl || "https://picsum.photos/seed/stationery/1200/800",
    color: "neon-lime",
    href: "/services/stationery-items"
  },
  {
    number: "06",
    title: "Marketing Materials",
    description: "Strategic marketing collateral designed to drive visibility and growth. We create impactful physical and digital materials that demand attention and deliver results.",
    highlights: ["Banners & Flex", "Event Branding", "POS Materials", "Promotional Items"],
    image: PlaceHolderImages.find(i => i.id === "portfolio-5")?.imageUrl || "https://picsum.photos/seed/marketing/1200/800",
    color: "electric-cyan",
    href: "/services/marketing-materials"
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden">
      <ServicesHero />
      <section className="relative z-10">
        {servicesData.map((service, idx) => (
          <ServiceSection 
            key={service.number} 
            {...service} 
            isReversed={idx % 2 !== 0} 
          />
        ))}
      </section>
      <ServicesCTA />
    </main>
  );
}


export const metadata: Metadata = {
  title: "Services | DU Graphics & Printers Lahore",
  description: "Graphic design, printing, custom notebook manufacturing, stationery, marketing materials and web development from DU Graphics & Printers, Lahore.",
};
