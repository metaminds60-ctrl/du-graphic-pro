
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pb-32 text-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      
      {/* Animated Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-neon-lime/10 blur-[120px] rounded-full"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-neon-lime font-bold tracking-[0.5em] uppercase text-xs mb-8 block">Our Legacy & Vision</span>
          <h1 className="text-[clamp(3.5rem,10vw,8.5rem)] font-headline font-extrabold leading-[0.85] tracking-tighter mb-10 text-white">
            Driven by <span className="text-gradient">Creativity.</span> <br />
            Powered by <span className="text-white/40">Precision.</span>
          </h1>
          
          <motion.div 
            className="h-1 bg-gradient-to-r from-neon-lime via-electric-cyan to-transparent mx-auto mb-12"
            initial={{ width: 0 }}
            animate={{ width: "240px" }}
            transition={{ delay: 0.8, duration: 1.5 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
          className="text-white/50 text-xl md:text-3xl max-w-3xl mx-auto leading-relaxed font-light"
        >
          From the heart of <span className="text-white font-medium underline decoration-neon-lime/30">Lahore</span> to all across <span className="text-white font-medium underline decoration-electric-cyan/30">Pakistan</span> — we craft impactful design and printing solutions that redefine excellence.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/20">Scroll to Story</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-neon-lime to-transparent" />
      </motion.div>
    </section>
  );
}
