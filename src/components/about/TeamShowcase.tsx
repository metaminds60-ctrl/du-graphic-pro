
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const team = [
  {
    name: "Ayesha Malik",
    role: "Creative Director",
    bio: "Visionary designer with 8+ years experience in global branding and identity.",
    img: "https://picsum.photos/seed/team1/400/500",
    isCEO: false
  },
  {
    name: "Usman Ahmed",
    role: "CEO & Founder",
    bio: "Pioneering the printing industry in Pakistan with a focus on innovation and precision.",
    img: "https://picsum.photos/seed/ceo/500/600",
    isCEO: true
  },
  {
    name: "Zainab Khan",
    role: "Head of Operations",
    bio: "Ensuring nationwide delivery and impeccable quality control across all print projects.",
    img: "https://picsum.photos/seed/team2/400/500",
    isCEO: false
  }
];

export default function TeamShowcase() {
  return (
    <section className="py-32 px-6 lg:px-12 relative overflow-hidden bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">The Leadership</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            Meet The <span className="text-gradient">Creative Minds</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg font-light">
            Dedicated professionals committed to pushing the boundaries of what's possible in design and print.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className={`group relative w-full ${member.isCEO ? 'lg:max-w-md lg:-translate-y-6' : 'lg:max-w-sm'}`}
            >
              <div className="glass-card rounded-[3rem] overflow-hidden border-white/5 group-hover:border-neon-lime/30 transition-all duration-500 p-2">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                    data-ai-hint="portrait"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>
                
                <div className="p-8 text-center">
                  <h4 className="text-white text-2xl font-headline font-bold mb-1">{member.name}</h4>
                  <p className="text-neon-lime text-xs font-bold uppercase tracking-widest mb-4">{member.role}</p>
                  <p className="text-white/40 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>

              {/* Glow Border Effect */}
              <div className="absolute inset-0 border-2 border-neon-lime/0 rounded-[3rem] group-hover:border-neon-lime/20 transition-all duration-500 -z-10 pointer-events-none" />
              {member.isCEO && (
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon-lime/5 blur-[50px] rounded-full animate-pulse" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
