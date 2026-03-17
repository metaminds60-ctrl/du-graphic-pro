"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";
import Link from "next/link";

interface UniversalServiceHeroProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  accentColor?: "neon-lime" | "electric-cyan";
}

export default function UniversalServiceHero({
  title,
  subtitle,
  description,
  icon: Icon,
  accentColor = "neon-lime"
}: UniversalServiceHeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 md:py-32 text-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-1/4 left-1/4 w-[400px] h-[400px] blur-[120px] rounded-full pointer-events-none ${accentColor === 'neon-lime' ? 'bg-neon-lime/10' : 'bg-electric-cyan/10'}`}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-neon-lime">
              <Icon size={24} />
            </div>
            <span className="text-neon-lime font-bold tracking-[0.4em] uppercase text-xs">{subtitle}</span>
          </div>

          <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-headline font-extrabold leading-[0.9] tracking-tighter mb-10 text-white">
            {title.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {i === title.split(' ').length - 1 ? <span className="text-gradient">{word}</span> : word + ' '}
              </React.Fragment>
            ))}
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
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <Link href="/get-quote">
            <Button size="lg" className="bg-neon-lime text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 font-bold px-10 py-8 text-lg rounded-full shadow-2xl shadow-neon-lime/20 group">
              Request a Quote
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/portfolio">
            <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-electric-cyan hover:text-black hover:border-electric-cyan hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 font-bold px-10 py-8 text-lg rounded-full w-full sm:w-auto">
              View Portfolio
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
