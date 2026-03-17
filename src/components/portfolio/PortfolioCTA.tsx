"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function PortfolioCTA() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-neon-lime/[0.03] to-[#0a0a0a]" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_center,rgba(198,255,0,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-card p-16 md:p-24 rounded-[4rem] text-center border-white/5 relative group overflow-hidden"
        >
          {/* Decorative Corner Glows */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-neon-lime/5 blur-[120px] rounded-full group-hover:bg-neon-lime/10 transition-all duration-1000" />
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-headline font-extrabold text-white mb-8 tracking-tighter"
          >
            Have a <span className="text-gradient">Project in Mind?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto mb-16 font-light leading-relaxed"
          >
            Let’s collaborate to turn your vision into a visual masterpiece that resonates and delivers results.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button size="lg" className="bg-neon-lime text-black hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-500 font-bold px-12 py-9 text-2xl rounded-full shadow-2xl shadow-neon-lime/20 group/cta">
              Start Your Project
              <ArrowRight className="ml-3 group-hover/cta:translate-x-2 transition-transform" />
            </Button>
          </motion.div>

          {/* Abstract Lines */}
          <div className="absolute top-10 left-10 w-24 h-[1px] bg-white/20" />
          <div className="absolute top-10 left-10 w-[1px] h-24 bg-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
