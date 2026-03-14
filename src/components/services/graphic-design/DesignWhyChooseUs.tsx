"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Palette, 
  Users, 
  Zap, 
  Target, 
  Cpu, 
  ShieldCheck 
} from "lucide-react";

const features = [
  {
    title: "Creative Expertise",
    desc: "Years of experience crafting identities for diverse industries.",
    icon: Palette
  },
  {
    title: "Professional Designers",
    desc: "A dedicated team of artists focused on visual excellence.",
    icon: Users
  },
  {
    title: "Fast Delivery",
    desc: "Efficient workflows ensure your projects stay on schedule.",
    icon: Zap
  },
  {
    title: "Brand-Focused Design",
    desc: "Strategies built around your unique market position.",
    icon: Target
  },
  {
    title: "Modern Tools",
    desc: "We use the latest high-end software and creative tech.",
    icon: Cpu
  },
  {
    title: "Client Satisfaction",
    desc: "Proven track record with hundreds of happy partners.",
    icon: ShieldCheck
  }
];

export default function DesignWhyChooseUs() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">The DU Advantage</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-6">
            Why Partner <span className="text-gradient">With Us?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-10 rounded-3xl border-white/5 hover:border-neon-lime/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-lime mb-6 group-hover:bg-neon-lime group-hover:text-black transition-all duration-500">
                <f.icon size={24} />
              </div>
              <h4 className="text-white text-xl font-headline font-bold mb-4">{f.title}</h4>
              <p className="text-white/40 leading-relaxed font-light text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
