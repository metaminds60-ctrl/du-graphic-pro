
"use client";

import React from "react";
import Link from "next/link";
import { 
  Palette, 
  Printer, 
  Notebook, 
  Code, 
  Briefcase, 
  Megaphone,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Graphic Designing",
    description: "Captivating visual identities and branding that set you apart in a crowded marketplace.",
    icon: Palette,
    num: "01",
    color: "neon-lime"
  },
  {
    title: "Printing Services",
    description: "High-precision digital and offset printing for all your corporate and personal needs.",
    icon: Printer,
    num: "02",
    color: "electric-cyan"
  },
  {
    title: "Notebook Manufacturers",
    description: "Custom premium journals, planners, and corporate diaries crafted with fine materials.",
    icon: Notebook,
    num: "03",
    color: "neon-lime"
  },
  {
    title: "Web Development",
    description: "Cutting-edge web solutions that blend aesthetic beauty with robust performance.",
    icon: Code,
    num: "04",
    color: "electric-cyan"
  },
  {
    title: "Stationery Items",
    description: "Complete corporate stationery suites including letterheads, business cards, and envelopes.",
    icon: Briefcase,
    num: "05",
    color: "neon-lime"
  },
  {
    title: "Marketing Materials",
    description: "Impactful marketing collateral, brochures, and banners designed to drive results.",
    icon: Megaphone,
    num: "06",
    color: "electric-cyan"
  }
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-24 px-6 lg:px-12 bg-deep-charcoal relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-6">
            Comprehensive <span className="text-gradient">Creative Solutions</span>
          </h2>
          <p className="text-white/60 max-w-2xl text-lg">
            We merge traditional craftsmanship with modern technology to deliver stunning results across all design and print mediums.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative glass-card p-10 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:border-neon-lime/30 overflow-hidden"
            >
              {/* Card Glow Effect */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-lime/5 blur-3xl rounded-full group-hover:bg-neon-lime/20 transition-colors" />
              
              <div className="flex justify-between items-start mb-8">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6",
                  service.color === "neon-lime" ? "bg-neon-lime/10 text-neon-lime" : "bg-electric-cyan/10 text-electric-cyan"
                )}>
                  <service.icon size={30} />
                </div>
                <span className="text-4xl font-headline font-black text-white/5 group-hover:text-white/10 transition-colors">
                  {service.num}
                </span>
              </div>

              <h3 className="text-2xl font-headline font-bold text-white mb-4 group-hover:text-neon-lime transition-colors">
                {service.title}
              </h3>
              <p className="text-white/50 leading-relaxed mb-8">
                {service.description}
              </p>

              <Link href="/services" className="flex items-center gap-2 text-sm font-bold text-white/40 group-hover:text-neon-lime transition-all">
                Learn More <ArrowUpRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
