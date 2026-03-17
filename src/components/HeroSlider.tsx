"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const slides = [
  {
    image: PlaceHolderImages.find(img => img.id === "hero-printing")?.imageUrl,
    hint: "premium printing press",
    title: "Premium Graphic & Printing Solutions",
    subtitle: "From creative branding to high-quality printing — we bring your ideas to life with precision and flair.",
    cta1: "Contact Us",
    cta1Href: "/contact",
    cta2: "View Services",
    cta2Href: "/services"
  },
  {
    image: PlaceHolderImages.find(img => img.id === "hero-notebook")?.imageUrl,
    hint: "premium notebooks stationery",
    title: "Custom Notebook Manufacturing",
    subtitle: "Exceptional stationery solutions designed for modern brands, startups, and creative thinkers.",
    cta1: "Bulk Order",
    cta1Href: "/contact",
    cta2: "Explore Stationery",
    cta2Href: "/services"
  },
  {
    image: PlaceHolderImages.find(img => img.id === "hero-design")?.imageUrl,
    hint: "digital marketing branding",
    title: "Marketing & Web Development",
    subtitle: "End-to-end digital experiences that convert browsers into lifelong customers through design and strategy.",
    cta1: "Start Project",
    cta1Href: "/contact",
    cta2: "Our Work",
    cta2Href: "/portfolio"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-deep-charcoal">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Background Image with Zoom Animation */}
          <div className={cn(
            "absolute inset-0 transition-transform duration-[10000ms] ease-linear",
            idx === current ? "scale-110" : "scale-100"
          )}>
            <Image
              src={slide.image || "https://picsum.photos/seed/bg/1920/1080"}
              alt={slide.title}
              fill
              priority={idx === 0}
              className="object-cover opacity-40"
              data-ai-hint={slide.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/40 to-transparent" />
          </div>

          {/* Content Wrapper with responsive padding to clear fixed navbar */}
          <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6 pt-24 md:pt-32 lg:pt-40 max-w-7xl mx-auto">
            <h1 className={cn(
              "font-headline font-extrabold text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.1] tracking-tighter mb-6 transition-all duration-700 delay-300",
              idx === current ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              <span className="text-white">Your Trusted </span>
              <span className="text-gradient">Partner</span>
              <br />
              <span className="text-white">for {slide.title.split('for')[1] || slide.title}</span>
            </h1>
            
            <p className={cn(
              "text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 transition-all duration-700 delay-500",
              idx === current ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              {slide.subtitle}
            </p>
            
            <div className={cn(
              "flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-700",
              idx === current ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              <Link href={slide.cta1Href}>
                <Button size="lg" className="bg-neon-lime text-deep-charcoal hover:bg-electric-cyan hover:text-black hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 font-bold px-8 py-7 text-lg rounded-full group w-full sm:w-auto border-none">
                  {slide.cta1}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href={slide.cta2Href}>
                <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 font-bold px-8 py-7 text-lg rounded-full w-full sm:w-auto">
                  {slide.cta2}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Floating Shapes */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-neon-lime/10 blur-[100px] animate-pulse rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-electric-cyan/10 blur-[120px] animate-pulse rounded-full pointer-events-none" />

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={cn(
              "h-1.5 transition-all duration-300 rounded-full",
              idx === current ? "w-12 bg-neon-lime" : "w-6 bg-white/20 hover:bg-white/40"
            )}
          />
        ))}
      </div>
    </section>
  );
}
