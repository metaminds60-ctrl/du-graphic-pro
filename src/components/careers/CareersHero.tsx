"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function CareersHero() {
  const scrollToPositions = () => {
    const element = document.getElementById("positions");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[80vh] flex flex-col justify-center items-center px-6 text-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      
      {/* Animated Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-neon-lime/10 blur-[120px] rounded-full"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-neon-lime font-bold tracking-[0.5em] uppercase text-xs mb-8 block">Join Our Legacy</span>
          <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-headline font-extrabold leading-[0.9] tracking-tighter mb-10 text-white">
            Build Your Career With <br />
            <span className="text-gradient">DU Graphics Printers</span>
          </h1>
          
          <motion.div 
            className="h-1 bg-gradient-to-r from-neon-lime to-transparent mx-auto mb-12"
            initial={{ width: 0 }}
            animate={{ width: "240px" }}
            transition={{ delay: 0.8, duration: 1.5 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
          className="text-white/50 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-light mb-12"
        >
          Join a creative team passionate about <span className="text-white font-medium underline decoration-neon-lime/30">design</span>, <span className="text-white font-medium underline decoration-electric-cyan/30">printing excellence</span>, and innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <Button 
            onClick={scrollToPositions}
            size="lg" 
            className="bg-neon-lime text-black hover:bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-500 font-bold px-10 py-8 text-lg rounded-full shadow-2xl shadow-neon-lime/20 group"
          >
            View Open Positions
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Link href="#apply">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/10 text-white hover:bg-neon-lime hover:text-black hover:border-neon-lime hover:shadow-[0_0_20px_rgba(198,255,0,0.4)] transition-all duration-300 font-bold px-10 py-8 text-lg rounded-full w-full sm:w-auto"
            >
              Submit Your Resume
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 flex flex-col items-center gap-4 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToPositions}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/20">Explore Roles</span>
        <ChevronDown size={20} className="text-neon-lime/40" />
      </motion.div>
    </section>
  );
}
