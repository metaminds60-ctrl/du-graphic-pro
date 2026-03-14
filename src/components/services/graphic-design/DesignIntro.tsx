"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const introHighlights = [
  "Logo Design",
  "Brand Identity Design",
  "Social Media Graphics",
  "Marketing Materials",
  "Packaging Design",
  "Corporate Branding"
];

export default function DesignIntro() {
  const designImage = PlaceHolderImages.find(i => i.id === "service-design")?.imageUrl || "https://picsum.photos/seed/design/1000/1200";

  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Visual Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl group"
        >
          <Image
            src={designImage}
            alt="Graphic Design Studio"
            fill
            className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
            data-ai-hint="graphic design studio"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-60" />
        </motion.div>

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm block">Visual Storytelling</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
            Design That Drives <br />
            <span className="text-gradient">Recognition</span>
          </h2>
          
          <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
            <p>
              At <span className="text-white font-medium">DU Graphics Printers</span>, we understand that great design is more than just aesthetics—it's a strategic tool for growth. Our professional graphic design services are tailored to help your brand stand out and connect with your audience.
            </p>
            <p>
              Our creative branding approach blends artistic vision with market insights, ensuring that every element of your visual identity serves a purpose and reinforces your core values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {introHighlights.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-neon-lime" size={20} />
                <span className="text-white/80 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
