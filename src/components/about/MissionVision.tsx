
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const goals = [
  {
    title: "Our Mission",
    icon: Target,
    content: "To deliver creative excellence with precision printing and digital innovation, ensuring every brand we touch achieves its maximum visual impact through high-quality manufacturing.",
    color: "neon-lime"
  },
  {
    title: "Our Vision",
    icon: Eye,
    content: "To become Pakistan’s leading creative design and printing partner, recognized globally for our commitment to quality, innovation, and customer-centric storytelling.",
    color: "electric-cyan"
  }
];

export default function MissionVision() {
  return (
    <section className="py-32 px-6 lg:px-12 relative bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {goals.map((goal, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="group relative glass-card p-12 lg:p-16 rounded-[3rem] border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden"
            >
              {/* Animated Glow Overlay */}
              <div className={`absolute -top-1/2 -left-1/2 w-full h-full opacity-0 group-hover:opacity-10 transition-opacity duration-1000 rounded-full blur-[100px] ${goal.color === 'neon-lime' ? 'bg-neon-lime' : 'bg-electric-cyan'}`} />
              
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${goal.color === 'neon-lime' ? 'bg-neon-lime/10 text-neon-lime' : 'bg-electric-cyan/10 text-electric-cyan'}`}>
                <goal.icon size={32} />
              </div>

              <h3 className="text-3xl md:text-4xl font-headline font-bold text-white mb-6">
                {goal.title}
              </h3>
              
              <p className="text-white/50 text-xl leading-relaxed font-light">
                {goal.content}
              </p>

              {/* Decorative Corner */}
              <div className={`absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 opacity-20 group-hover:opacity-100 transition-all duration-500 rounded-br-2xl ${goal.color === 'neon-lime' ? 'border-neon-lime' : 'border-electric-cyan'}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
