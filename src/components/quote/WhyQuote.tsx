
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Palette, Layers, BarChart, Settings } from "lucide-react";

const benefits = [
  {
    icon: Palette,
    title: "Personalized Consult",
    desc: "Our creative directors review every quote to ensure design feasibility."
  },
  {
    icon: Layers,
    title: "Material Samples",
    desc: "Get access to our premium paper and finish inventory for your project."
  },
  {
    icon: BarChart,
    title: "Volume Optimization",
    desc: "Strategic costing advice for bulk orders to maximize your ROI."
  },
  {
    icon: Settings,
    title: "Technical Support",
    desc: "Expert guidance on print techniques, bindery, and digital specs."
  }
];

export default function WhyQuote() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white/[0.01] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-headline font-bold text-white mb-4">Precision is Our Promise</h2>
          <p className="text-white/40 max-w-xl mx-auto">Every project is unique. Our custom quote system ensures you get exactly what you need without paying for what you don't.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-lime mx-auto mb-6">
                <benefit.icon size={28} />
              </div>
              <h4 className="text-white font-bold mb-3">{benefit.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed font-light">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
