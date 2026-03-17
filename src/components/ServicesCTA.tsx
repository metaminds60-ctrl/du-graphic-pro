"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesCTA() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
      {/* Dynamic Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-neon-lime/[0.03] to-electric-cyan/[0.03]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.05)_0%,transparent_70%)] animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-card p-16 md:p-24 rounded-[4rem] text-center border-white/5 relative group overflow-hidden"
        >
          {/* Animated Glow Overlay */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-neon-lime/5 blur-[120px] rounded-full group-hover:bg-neon-lime/10 transition-all duration-1000" />
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-electric-cyan/5 blur-[120px] rounded-full group-hover:bg-electric-cyan/10 transition-all duration-1000" />

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-headline font-extrabold text-white mb-8 tracking-tighter"
          >
            Ready to <span className="text-gradient">Transform Your Brand?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto mb-16 font-light leading-relaxed"
          >
            Let&apos;s collaborate to create something extraordinary that defines your future in the market.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link href="/get-quote">
              <Button size="lg" className="bg-neon-lime text-black hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-500 font-bold px-12 py-9 text-2xl rounded-full shadow-2xl shadow-neon-lime/20 group/cta">
                Request a Custom Quote
                <ArrowRight className="ml-3 group-hover/cta:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Decorative Corner Lines */}
          <div className="absolute top-10 left-10 w-20 h-px bg-white/20" />
          <div className="absolute top-10 left-10 w-px h-20 bg-white/20" />
          <div className="absolute bottom-10 right-10 w-20 h-px bg-white/20" />
          <div className="absolute bottom-10 right-10 w-px h-20 bg-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
