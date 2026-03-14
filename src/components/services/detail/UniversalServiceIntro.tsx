"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface UniversalServiceIntroProps {
  title: string;
  description: string[];
  highlights: string[];
  image: string;
  imageHint?: string;
}

export default function UniversalServiceIntro({
  title,
  description,
  highlights,
  image,
  imageHint = "service workspace"
}: UniversalServiceIntroProps) {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl group"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
            data-ai-hint={imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-60" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm block">Overview</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
            {title}
          </h2>
          
          <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
            {description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {highlights.map((item, i) => (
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
