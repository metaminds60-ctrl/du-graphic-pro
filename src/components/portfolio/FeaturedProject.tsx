"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FeaturedProject() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Project Image */}
        <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group">
          <motion.div style={{ y }} className="absolute inset-0 scale-110">
            <Image
              src="https://picsum.photos/seed/featured/1200/1500"
              alt="Featured Case Study"
              fill
              className="object-cover"
              data-ai-hint="premium branding"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10">
            <span className="bg-neon-lime text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 inline-block">
              Case Study
            </span>
            <h3 className="text-white text-3xl font-headline font-bold">Lumina Global Rebranding</h3>
          </div>
        </div>

        {/* Project Details */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Featured Excellence</span>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6 leading-tight">
              A Symphony of <span className="text-gradient">Identity & Print</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We partnered with Lumina Global to redefine their entire visual presence. From a minimalist digital-first logo to high-end tactile corporate stationery, we ensured brand consistency across all touchpoints.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                "Strategic Brand Identity",
                "Custom Typography",
                "Premium Notebook Set",
                "Interactive Web Presence"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-neon-lime" size={20} />
                  <span className="text-white/80 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-neon-lime text-black hover:bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-500 font-bold px-10 py-8 text-xl rounded-full shadow-2xl shadow-neon-lime/20 group">
              View Full Project
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
