
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Palette, Award, Cpu, Users, Zap, Heart } from "lucide-react";

const benefits = [
  {
    title: "Creative Environment",
    desc: "Work in a studio that values wild ideas and visual storytelling above all else.",
    icon: Palette,
  },
  {
    title: "Career Growth",
    desc: "We invest in our people with training, mentorship, and clear promotion paths.",
    icon: Award,
  },
  {
    title: "Modern Technology",
    desc: "Access the latest high-end digital printers and cutting-edge design software.",
    icon: Cpu,
  },
  {
    title: "Collaborative Culture",
    desc: "No silos here. We work across teams to deliver massive impact for our clients.",
    icon: Users,
  },
  {
    title: "Industry Experience",
    desc: "Get hands-on with high-profile branding and large-scale manufacturing projects.",
    icon: Zap,
  },
  {
    title: "Work-Life Balance",
    desc: "We believe the best work happens when you have time to recharge and live life.",
    icon: Heart,
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center lg:text-left">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">The Perks</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            Why Join <span className="text-gradient">DU Graphics?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-10 rounded-3xl border-white/5 hover:border-neon-lime/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-lime mb-6 group-hover:bg-neon-lime group-hover:text-black transition-all duration-500">
                <benefit.icon size={24} />
              </div>
              <h4 className="text-white text-xl font-headline font-bold mb-4">{benefit.title}</h4>
              <p className="text-white/40 leading-relaxed font-light text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
