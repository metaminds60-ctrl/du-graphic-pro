
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function TermsHero() {
  return (
    <section className="relative py-24 flex flex-col justify-center items-center px-6 text-center overflow-hidden border-b border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.02)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Animated Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-lime/10 blur-[150px] rounded-full"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-neon-lime font-bold tracking-[0.4em] uppercase text-[10px] mb-8 block">Legal Documentation</span>
          <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-headline font-extrabold leading-[0.95] tracking-tighter mb-8 text-white">
            Terms & <span className="text-gradient">Conditions</span>
          </h1>
          
          <motion.div 
            className="h-1 bg-gradient-to-r from-neon-lime to-transparent mx-auto mb-10"
            initial={{ width: 0 }}
            animate={{ width: "120px" }}
            transition={{ delay: 0.6, duration: 1 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light"
        >
          Please read our terms and conditions carefully before using our services. These terms govern the use of our website and services provided by DU Graphics Printers.
        </motion.p>
      </div>
    </section>
  );
}
