import React from "react";
import { Code, Smartphone, Globe, Rocket, Zap, Search, Layout } from "lucide-react";
import UniversalServiceHero from "@/components/services/detail/UniversalServiceHero";
import UniversalServiceIntro from "@/components/services/detail/UniversalServiceIntro";
import UniversalServiceFeatures from "@/components/services/detail/UniversalServiceFeatures";
import UniversalServiceProcess from "@/components/services/detail/UniversalServiceProcess";
import DesignWhyChooseUs from "@/components/services/graphic-design/DesignWhyChooseUs";
import DesignPortfolioPreview from "@/components/services/graphic-design/DesignPortfolioPreview";
import UniversalServiceCTA from "@/components/services/detail/UniversalServiceCTA";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Web Development Services | DU Graphics Printers',
  description: 'Premium web development services in Pakistan. We build modern, fast, and conversion-focused websites for businesses and e-commerce stores.',
};

export default function WebDevelopmentPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <UniversalServiceHero 
        title="Modern Websites That Drive Results"
        subtitle="Digital Engineering"
        description="We build blazing-fast, responsive, and conversion-focused websites that serve as high-performance digital homes for your brand."
        icon={Code}
      />
      
      <UniversalServiceIntro 
        title="Websites That Actually Work"
        description={[
          "A website is more than just a digital brochure—it's a powerful tool for growth. At DU Graphics Printers, we blend our creative design DNA with cutting-edge web technologies.",
          "Our development team focuses on creating seamless user experiences, lightning-fast performance, and high search engine visibility to ensure your brand stands out online."
        ]}
        highlights={[
          "Business Websites",
          "E-commerce Platforms",
          "Custom Web Applications",
          "Responsive Design",
          "SEO Optimization",
          "Performance Engineering"
        ]}
        image={PlaceHolderImages.find(i => i.id === "service-web")?.imageUrl || "https://picsum.photos/seed/web/1000/1200"}
        imageHint="web development studio"
      />

      <UniversalServiceFeatures 
        title="Our Tech Stack & Capabilities"
        subtitle="Built for Scale"
        description="We use modern tools and best practices to ensure your website is secure, fast, and future-proof."
        features={[
          { title: "Next.js & React", description: "State-of-the-art frameworks for ultra-fast, dynamic user experiences.", icon: Zap, color: "neon-lime" },
          { title: "E-commerce", description: "Scalable online stores built with Shopify, WooCommerce, or Custom solutions.", icon: Smartphone, color: "electric-cyan" },
          { title: "Responsive Web", description: "Perfect display across all devices, from massive 4K monitors to smartphones.", icon: Globe, color: "neon-lime" },
          { title: "SEO Driven", description: "Technical SEO integrated from day one to help you rank on Google.", icon: Search, color: "electric-cyan" },
          { title: "Speed Optimized", description: "Aggressive performance tuning for the highest Core Web Vitals scores.", icon: Rocket, color: "neon-lime" },
          { title: "CMS Solutions", description: "Easy-to-manage backends that give you full control over your content.", icon: Code, color: "electric-cyan" }
        ]}
      />

      <UniversalServiceProcess 
        title="Our Development Lifecycle"
        subtitle="From Blueprint to Launch"
        steps={[
          { num: "01", title: "Discovery", desc: "Understanding your goals, user personas, and technical requirements.", icon: Search, color: "neon-lime" },
          { num: "02", title: "UI/UX Design", desc: "Creating high-fidelity prototypes that define the visual and interactive journey.", icon: Layout, color: "electric-cyan" },
          { num: "03", title: "Development", desc: "Clean, robust coding with a focus on performance and security.", icon: Code, color: "neon-lime" },
          { num: "04", title: "Launch & Support", desc: "Thorough testing and deployment, followed by ongoing technical support.", icon: Rocket, color: "electric-cyan" }
        ]}
      />

      <DesignWhyChooseUs />
      <DesignPortfolioPreview />
      
      <UniversalServiceCTA 
        title="Ready to Build Your Digital Home?"
        description="Let's collaborate to create a website that elevates your brand and converts visitors into customers."
        buttonText="Get Web Project Quote"
      />
    </main>
  );
}