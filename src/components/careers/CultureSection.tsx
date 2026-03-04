
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CultureSection() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <span className="text-neon-lime font-bold tracking-widest uppercase text-sm block">How We Work</span>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
              Our Work <span className="text-gradient">Culture</span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
              <p>
                At <span className="text-white font-medium">DU Graphics Printers</span>, we believe creativity grows in a collaborative environment. Our team works together to create impactful branding and high-quality printing solutions for businesses.
              </p>
              <p>
                We foster a culture of constant learning. Whether you're a seasoned designer or a junior operator, your growth is our priority. We celebrate wins together and tackle challenges as a single creative unit.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden group shadow-2xl"
          >
            <Image
              src="https://picsum.photos/seed/culture/1000/1000"
              alt="DU Graphics Work Culture"
              fill
              className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              data-ai-hint="creative workspace"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
