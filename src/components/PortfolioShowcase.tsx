
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, Share2, X, MessageCircle, Facebook, Linkedin, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const categories = ["All", "Printing", "Design", "Notebooks", "Marketing"];

const items = [
  { id: 1, category: "Design", title: "Luxe Brand Identity", img: PlaceHolderImages.find(i => i.id === "portfolio-1")?.imageUrl, size: "tall", href: "/portfolio" },
  { id: 2, category: "Printing", title: "Corporate Brochures", img: PlaceHolderImages.find(i => i.id === "portfolio-3")?.imageUrl, size: "wide", href: "/portfolio" },
  { id: 3, category: "Notebooks", title: "Signature Planners", img: PlaceHolderImages.find(i => i.id === "portfolio-4")?.imageUrl, size: "square", href: "/portfolio" },
  { id: 4, category: "Design", title: "Digital Campaign", img: PlaceHolderImages.find(i => i.id === "portfolio-6")?.imageUrl, size: "square", href: "/portfolio" },
  { id: 5, category: "Marketing", title: "Street Billboard", img: PlaceHolderImages.find(i => i.id === "portfolio-5")?.imageUrl, size: "tall", href: "/portfolio" },
  { id: 6, category: "Printing", title: "Premium Business Cards", img: PlaceHolderImages.find(i => i.id === "portfolio-2")?.imageUrl, size: "square", href: "/portfolio" },
];

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeShareId, setActiveShareId] = useState<number | null>(null);
  const { toast } = useToast();

  const filteredItems = activeTab === "All" 
    ? items 
    : items.filter(item => item.category === activeTab);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Close share popup on click outside
  useEffect(() => {
    const handleClickOutside = () => setActiveShareId(null);
    if (activeShareId !== null) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [activeShareId]);

  const handleShare = (e: React.MouseEvent, platform: string, item: any) => {
    e.stopPropagation();
    const shareUrl = typeof window !== 'undefined' 
      ? `${window.location.origin}${item.href || '#portfolio'}` 
      : '';
    const text = encodeURIComponent(`Check out this project by DU Graphics: ${item.title}`);

    switch (platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${text}%20${shareUrl}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Link Copied!",
          description: "Project URL has been copied to your clipboard.",
        });
        break;
    }
    setActiveShareId(null);
  };

  const openLightbox = (e: React.MouseEvent, img: string) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedImage(img);
  };

  const toggleShare = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveShareId(activeShareId === id ? null : id);
  };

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
                "group relative overflow-hidden rounded-3xl cursor-pointer select-none",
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
                <div className="mt-6 flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200 relative">
                  <div 
                    onClick={(e) => openLightbox(e, item.img || "")}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-deep-charcoal transition-colors cursor-pointer"
                  >
                    <Search size={18} />
                  </div>
                  <div 
                    onClick={(e) => toggleShare(e, item.id)}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-deep-charcoal transition-colors relative cursor-pointer"
                  >
                    <Share2 size={18} />
                    
                    {/* Share Popup */}
                    <AnimatePresence>
                      {activeShareId === item.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: 10 }}
                          className="absolute bottom-full left-0 mb-4 glass-card p-3 rounded-2xl flex flex-col gap-2 min-w-[160px] z-[60] border-white/20"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button 
                            onClick={(e) => handleShare(e, 'whatsapp', item)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-neon-lime transition-all text-sm font-bold"
                          >
                            <MessageCircle size={16} /> WhatsApp
                          </button>
                          <button 
                            onClick={(e) => handleShare(e, 'facebook', item)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-neon-lime transition-all text-sm font-bold"
                          >
                            <Facebook size={16} /> Facebook
                          </button>
                          <button 
                            onClick={(e) => handleShare(e, 'linkedin', item)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-neon-lime transition-all text-sm font-bold"
                          >
                            <Linkedin size={16} /> LinkedIn
                          </button>
                          <div className="h-px bg-white/10 mx-2" />
                          <button 
                            onClick={(e) => handleShare(e, 'copy', item)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-neon-lime transition-all text-sm font-bold"
                          >
                            <Link2 size={16} /> Copy Link
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-neon-lime hover:text-deep-charcoal transition-all z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </motion.button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full h-full max-w-7xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full">
                <Image
                  src={selectedImage}
                  alt="Full resolution preview"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
