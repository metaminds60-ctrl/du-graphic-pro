
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center px-6 text-center overflow-hidden">
      {/* Abstract Animated Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-lime/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-electric-cyan/10 blur-[150px] rounded-full animate-pulse delay-1000" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-neon-lime font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Our Expertise</span>
          <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-headline font-extrabold leading-[0.9] tracking-tighter mb-8">
            Services That <br />
            <span className="text-gradient">Inspire</span>
          </h1>
          <motion.div 
            className="h-1 bg-neon-lime mx-auto mb-10"
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-white/60 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-light"
        >
          We craft design, print, and digital experiences that elevate brands and create lasting impact through technical excellence and creative mastery.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 flex flex-col items-center gap-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/30">Scroll to Explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-neon-lime to-transparent" />
      </motion.div>
    </section>
  );
}
