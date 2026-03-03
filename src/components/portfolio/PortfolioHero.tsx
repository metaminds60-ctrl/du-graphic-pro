
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PortfolioHero() {
  return (
    <section className="relative h-[80vh] flex flex-col justify-center items-center px-6 text-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      
      {/* Floating Elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-64 h-64 bg-neon-lime/10 blur-[100px] rounded-full"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-electric-cyan/10 blur-[120px] rounded-full"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-neon-lime font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Our Creative Legacy</span>
          <h1 className="text-[clamp(3rem,10vw,7rem)] font-headline font-extrabold leading-[0.9] tracking-tighter mb-8 text-white">
            Crafting Visual <br />
            <span className="text-gradient">Excellence</span>
          </h1>
          <motion.div 
            className="h-1 bg-gradient-to-r from-neon-lime to-transparent mx-auto mb-10"
            initial={{ width: 0 }}
            animate={{ width: "160px" }}
            transition={{ delay: 0.6, duration: 1.2 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="text-white/50 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-light"
        >
          Explore our intersection of creative strategy and technical precision. Every pixel, every print, every line of code is a testament to our dedication.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-lime to-transparent" />
      </motion.div>
    </section>
  );
}
