
"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BrandStory() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-12 relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm block">The DU Journey</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
            Crafting Tangible <span className="text-gradient">Excellence</span> Since Inception
          </h2>
          
          <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
            <p>
              Founded in the vibrant industrial hub of <span className="text-white font-medium">Lahore</span>, DU Graphics & Printers was born out of a raw passion for visual storytelling and technical perfection. What started as a small creative studio has evolved into one of Pakistan's most trusted partners for premium design and printing.
            </p>
            <p>
              We believe that every brand has a soul, and our mission is to make that soul visible through high-precision printing, innovative packaging, and bespoke stationery. Our journey is fueled by a relentless commitment to quality and a vision to serve businesses <span className="text-white font-medium">nationwide</span>.
            </p>
            <p>
              Today, we are proud to serve a diverse portfolio of clients across all major cities of Pakistan, delivering creative solutions that don't just look good—they resonate.
            </p>
          </div>

          <div className="pt-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-[1px] bg-neon-lime" />
              <p className="text-white font-headline italic text-xl">"Quality is our Signature."</p>
            </div>
          </div>
        </motion.div>

        {/* Visual Element */}
        <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden group shadow-2xl">
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image
              src="https://picsum.photos/seed/story/1000/1250"
              alt="DU Graphics Creative Studio"
              fill
              className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000"
              data-ai-hint="creative office"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent z-10" />
          
          <div className="absolute bottom-10 left-10 z-20">
            <div className="glass-card p-6 rounded-2xl border-white/10">
              <p className="text-neon-lime font-black text-4xl mb-1">10+</p>
              <p className="text-white/60 text-xs uppercase tracking-widest">Years of Craftsmanship</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
