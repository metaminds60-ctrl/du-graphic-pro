"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Calendar, User, Layout, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const categories = ["All", "Graphic Design", "Printing Projects", "Notebook Production", "Web Development", "Marketing Materials"];

const projects = [
  { 
    id: 1, 
    category: "Graphic Design", 
    title: "Vanguard Tech Identity", 
    img: "https://picsum.photos/seed/port1/800/1000", 
    size: "tall",
    description: "A complete visual overhaul for a silicon-valley based fintech firm, focusing on trust and innovation.",
    services: ["Logo Design", "Brand Guidelines", "Visual Strategy"],
    client: "Vanguard Technologies"
  },
  { 
    id: 2, 
    category: "Printing Projects", 
    title: "Eco-Friendly Catalogs", 
    img: "https://picsum.photos/seed/port2/1000/800", 
    size: "wide",
    description: "High-end product catalogs printed on sustainable recycled materials for a global fashion brand.",
    services: ["Offset Printing", "Recycled Paper", "Eco-Soy Inks"],
    client: "Green Threads"
  },
  { 
    id: 3, 
    category: "Notebook Production", 
    title: "The Creator Series", 
    img: "https://picsum.photos/seed/port3/800/800", 
    size: "square",
    description: "Custom manufactured linen-bound journals for a limited edition creative workshop series.",
    services: ["Linen Binding", "Foil Stamping", "Bespoke Covers"],
    client: "Workshop Collective"
  },
  { 
    id: 4, 
    category: "Web Development", 
    title: "Archway Digital Portal", 
    img: "https://picsum.photos/seed/port4/800/800", 
    size: "square",
    description: "A high-performance e-commerce platform built for speed and seamless user experience.",
    services: ["Next.js", "Shopify Integration", "UI/UX Design"],
    client: "Archway Imports"
  },
  { 
    id: 5, 
    category: "Marketing Materials", 
    title: "Metro Transit Campaign", 
    img: "https://picsum.photos/seed/port5/800/1200", 
    size: "tall",
    description: "Large format banners and digital out-of-home creatives for a major city infrastructure project.",
    services: ["Large Format Printing", "Outdoor Ads", "Motion Graphics"],
    client: "City Council"
  },
  { 
    id: 6, 
    category: "Graphic Design", 
    title: "Nectar Brand Suite", 
    img: "https://picsum.photos/seed/port6/800/800", 
    size: "square",
    description: "Premium packaging and brand collateral for an organic skincare line.",
    services: ["Packaging Design", "Illustration", "Brand Strategy"],
    client: "Nectar Organics"
  },
];

export default function PortfolioGallery() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section className="py-24 px-6 lg:px-12 bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        {/* Filter System */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border relative group overflow-hidden",
                activeTab === cat 
                  ? "bg-neon-lime text-black border-neon-lime" 
                  : "bg-white/5 text-white/40 border-white/10 hover:border-white/20 hover:text-white"
              )}
            >
              <span className="relative z-10">{cat}</span>
              {activeTab === cat && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-neon-lime z-0"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[350px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "group relative overflow-hidden rounded-[2.5rem] cursor-pointer",
                  project.size === "tall" ? "row-span-2" : "",
                  project.size === "wide" ? "md:col-span-2" : ""
                )}
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-neon-lime text-xs font-bold uppercase tracking-widest mb-3 block">
                      {project.category}
                    </span>
                    <h4 className="text-white text-3xl font-headline font-bold mb-6">
                      {project.title}
                    </h4>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-neon-lime hover:text-black hover:border-neon-lime transition-all">
                        <Search size={20} />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Premium Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            
            <motion.div 
              layoutId={`project-${selectedProject.id}`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="relative w-full max-w-6xl h-full max-h-[90vh] bg-deep-charcoal border border-white/10 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 z-50 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <X size={24} />
              </button>

              <div className="relative flex-1 h-[40vh] lg:h-full">
                <Image
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 p-10 lg:p-16 overflow-y-auto">
                <span className="text-neon-lime font-bold uppercase tracking-widest text-xs mb-4 block">
                  Project Details
                </span>
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-8">
                  {selectedProject.title}
                </h2>
                <p className="text-white/60 text-lg leading-relaxed mb-10">
                  {selectedProject.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/40">
                      <User size={18} />
                      <span className="text-sm font-bold uppercase tracking-widest">Client</span>
                    </div>
                    <p className="text-white font-medium">{selectedProject.client}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/40">
                      <Layout size={18} />
                      <span className="text-sm font-bold uppercase tracking-widest">Category</span>
                    </div>
                    <p className="text-white font-medium">{selectedProject.category}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs">Services Delivered</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.services.map((s: string, i: number) => (
                      <span key={i} className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5">
                  <Button className="w-full lg:w-auto bg-neon-lime text-black hover:bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-500 font-bold px-10 py-8 text-lg rounded-full">
                    Discuss Similar Project
                    <ArrowRight className="ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
