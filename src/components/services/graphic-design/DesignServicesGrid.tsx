"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Palette, 
  Fingerprint, 
  Share2, 
  Printer, 
  Package, 
  Briefcase 
} from "lucide-react";
import { cn } from "@/lib/utils";

const designServices = [
  {
    title: "Logo Design",
    description: "Iconic and memorable logos that define your brand's unique character at first glance.",
    icon: Fingerprint,
    color: "neon-lime"
  },
  {
    title: "Brand Identity",
    description: "Comprehensive visual systems including color palettes, typography, and brand guidelines.",
    icon: Palette,
    color: "electric-cyan"
  },
  {
    title: "Social Media Graphics",
    description: "High-impact creatives optimized for engagement across all digital social platforms.",
    icon: Share2,
    color: "neon-lime"
  },
  {
    title: "Print Design",
    description: "Sophisticated layouts for brochures, catalogs, and flyers that command physical presence.",
    icon: Printer,
    color: "electric-cyan"
  },
  {
    title: "Packaging Design",
    description: "Innovative product packaging that pops off the shelf and enhances user experience.",
    icon: Package,
    color: "neon-lime"
  },
  {
    title: "Corporate Branding",
    description: "End-to-end stationery and internal branding that project professional excellence.",
    icon: Briefcase,
    color: "electric-cyan"
  }
];

export default function DesignServicesGrid() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            Our Design <span className="text-gradient">Services</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            We offer a comprehensive suite of creative solutions tailored to the modern marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {designServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative glass-card p-10 rounded-3xl border-white/5 hover:border-neon-lime/30 transition-all duration-500"
            >
              {/* Card Glow */}
              <div className={cn(
                "absolute -top-10 -right-10 w-32 h-32 blur-3xl rounded-full transition-colors opacity-0 group-hover:opacity-20",
                service.color === "neon-lime" ? "bg-neon-lime" : "bg-electric-cyan"
              )} />
              
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
                service.color === "neon-lime" ? "bg-neon-lime/10 text-neon-lime" : "bg-electric-cyan/10 text-electric-cyan"
              )}>
                <service.icon size={28} />
              </div>

              <h3 className="text-2xl font-headline font-bold text-white mb-4 group-hover:text-neon-lime transition-colors">
                {service.title}
              </h3>
              <p className="text-white/40 leading-relaxed font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
