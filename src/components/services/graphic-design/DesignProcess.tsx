"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Lightbulb, PenTool, CheckCircle2 } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Research & Strategy",
    desc: "We analyze your market, competitors, and target audience to build a solid creative foundation.",
    icon: Search,
    color: "neon-lime"
  },
  {
    num: "02",
    title: "Creative Concept",
    desc: "Our team develops unique design concepts that align with your strategic brand goals.",
    icon: Lightbulb,
    color: "electric-cyan"
  },
  {
    num: "03",
    title: "Design Development",
    desc: "We refine the chosen concept, perfecting every detail from typography to color theory.",
    icon: PenTool,
    color: "neon-lime"
  },
  {
    num: "04",
    title: "Final Delivery",
    desc: "You receive high-resolution, print-ready files and digital assets for all platforms.",
    icon: CheckCircle2,
    color: "electric-cyan"
  }
];

export default function DesignProcess() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">The Workflow</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            Our Design <span className="text-gradient">Process</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 hidden lg:block -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                className="group text-center"
              >
                <div className="relative mb-8 inline-block">
                  <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 bg-white/5 border border-white/10 group-hover:border-${step.color}/30`}>
                    <step.icon size={32} className={`text-${step.color}`} />
                  </div>
                  <span className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-deep-charcoal border border-white/10 flex items-center justify-center text-sm font-black text-white group-hover:border-neon-lime group-hover:text-neon-lime transition-colors">
                    {step.num}
                  </span>
                </div>

                <h4 className="text-2xl font-headline font-bold text-white mb-4 group-hover:text-neon-lime transition-colors">
                  {step.title}
                </h4>
                <p className="text-white/40 text-sm leading-relaxed font-light">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
