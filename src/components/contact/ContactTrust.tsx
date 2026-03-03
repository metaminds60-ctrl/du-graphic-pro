
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Clock, Users, ShieldCheck } from "lucide-react";

const trustItems = [
  { label: "Serving All Pakistan", icon: Zap },
  { label: "Fast Response Time", icon: Clock },
  { label: "Professional Team", icon: Users },
  { label: "Reliable Partner", icon: ShieldCheck },
];

export default function ContactTrust() {
  return (
    <section className="py-24 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {trustItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-neon-lime/10 flex items-center justify-center text-neon-lime">
                <item.icon size={24} />
              </div>
              <p className="text-white/60 font-bold uppercase tracking-[0.2em] text-[10px]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
