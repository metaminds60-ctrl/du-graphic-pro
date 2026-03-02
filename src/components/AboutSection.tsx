
"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const skills = [
  { name: "Design Expertise", level: 95 },
  { name: "Printing Quality", level: 98 },
  { name: "Client Satisfaction", level: 100 },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-deep-charcoal relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric-cyan/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square">
            <Image
              src={PlaceHolderImages.find(i => i.id === "service-design")?.imageUrl || "https://picsum.photos/seed/about/800/1000"}
              alt="DU Graphics Printers Studio"
              fill
              className="object-cover"
              data-ai-hint="creative office"
            />
          </div>
          {/* Decorative Box */}
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-neon-lime/10 border border-neon-lime/20 rounded-3xl -z-0 hidden md:block" />
          
          <div className="absolute top-10 -left-10 glass-card p-6 rounded-2xl hidden lg:block animate-bounce duration-3000">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-neon-lime rounded-full flex items-center justify-center text-deep-charcoal">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-white font-bold">10+ Years</p>
                <p className="text-white/60 text-sm">Of Excellence</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-8">
            Pioneering the Future of <span className="text-gradient">Visual Excellence</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8">
            Founded with a vision to redefine the boundaries of print and digital design, DU Graphics Printers has grown into an industry leader. We don&apos;t just print; we craft experiences that resonate with your audience and elevate your brand identity to global standards.
          </p>

          <div className="space-y-6 mb-12">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-bold">{skill.name}</span>
                  <span className="text-neon-lime font-bold">{skill.level}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-neon-lime to-electric-cyan rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-neon-lime" size={20} />
              <span className="text-white/80 font-medium">Sustainable Practices</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-neon-lime" size={20} />
              <span className="text-white/80 font-medium">Cutting-edge Tech</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
