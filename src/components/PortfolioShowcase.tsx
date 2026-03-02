
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const categories = ["All", "Printing", "Design", "Notebooks", "Marketing"];

const items = [
  { id: 1, category: "Design", title: "Luxe Brand Identity", img: PlaceHolderImages.find(i => i.id === "portfolio-1")?.imageUrl, size: "tall" },
  { id: 2, category: "Printing", title: "Corporate Brochures", img: PlaceHolderImages.find(i => i.id === "portfolio-3")?.imageUrl, size: "wide" },
  { id: 3, category: "Notebooks", title: "Signature Planners", img: PlaceHolderImages.find(i => i.id === "portfolio-4")?.imageUrl, size: "square" },
  { id: 4, category: "Design", title: "Digital Campaign", img: PlaceHolderImages.find(i => i.id === "portfolio-6")?.imageUrl, size: "square" },
  { id: 5, category: "Marketing", title: "Street Billboard", img: PlaceHolderImages.find(i => i.id === "portfolio-5")?.imageUrl, size: "tall" },
  { id: 6, category: "Printing", title: "Premium Business Cards", img: PlaceHolderImages.find(i => i.id === "portfolio-2")?.imageUrl, size: "square" },
];

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = activeTab === "All" 
    ? items 
    : items.filter(item => item.category === activeTab);

  return (
    <section id="portfolio" className="py-24 px-6 lg:px-12 bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-4">
              Our <span className="text-gradient">Portfolio</span>
            </h2>
            <p className="text-white/50 max-w-md">
              Witness the intersection of creative strategy and technical precision.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all border",
                  activeTab === cat 
                    ? "bg-neon-lime text-deep-charcoal border-neon-lime" 
                    : "bg-white/5 text-white/60 border-white/10 hover:border-white/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={cn(
                "group relative overflow-hidden rounded-3xl cursor-pointer",
                item.size === "tall" ? "row-span-2" : "",
                item.size === "wide" ? "md:col-span-2" : ""
              )}
            >
              <Image
                src={item.img || "https://picsum.photos/seed/port/800/800"}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint="portfolio branding"
              />
              
              <div className="absolute inset-0 bg-deep-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-neon-lime text-sm font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </span>
                <h4 className="text-white text-2xl font-headline font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {item.title}
                </h4>
                <div className="mt-6 flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-deep-charcoal transition-colors">
                    <Search size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-deep-charcoal transition-colors">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
