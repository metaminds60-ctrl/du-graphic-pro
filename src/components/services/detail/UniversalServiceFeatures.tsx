"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "neon-lime" | "electric-cyan";
}

interface UniversalServiceFeaturesProps {
  title: string;
  subtitle: string;
  description: string;
  features: Feature[];
}

export default function UniversalServiceFeatures({
  title,
  subtitle,
  description,
  features
}: UniversalServiceFeaturesProps) {
  return (
    <section className="py-32 px-6 lg:px-12 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">{subtitle}</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative glass-card p-10 rounded-3xl border-white/5 hover:border-neon-lime/30 transition-all duration-500"
            >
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
