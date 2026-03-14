"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const designProjects = [
  { id: 1, title: "Brand Identity", img: PlaceHolderImages.find(i => i.id === "portfolio-1")?.imageUrl },
  { id: 2, title: "Digital Campaign", img: PlaceHolderImages.find(i => i.id === "portfolio-6")?.imageUrl },
  { id: 3, title: "Modern Logo", img: PlaceHolderImages.find(i => i.id === "portfolio-2")?.imageUrl },
];

export default function DesignPortfolioPreview() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-16">
          <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Case Studies</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6">
            Design <span className="text-gradient">Showcase</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {designProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer"
            >
              <Image
                src={project.img || "https://picsum.photos/seed/design/800/1000"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8">
                <Search className="text-neon-lime mb-4" size={40} />
                <h4 className="text-white text-2xl font-headline font-bold">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        <Link href="/portfolio">
          <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-neon-lime hover:text-black hover:border-neon-lime font-bold px-10 py-8 text-xl rounded-full transition-all duration-500 group">
            View Full Portfolio
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
