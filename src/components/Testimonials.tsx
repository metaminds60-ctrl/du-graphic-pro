
"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechFlow",
    content: "The branding and printing quality delivered by DU Graphics exceeded our wildest expectations. Their attention to detail is truly unparalleled in the industry.",
    stars: 5,
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    name: "Michael Chen",
    role: "Marketing Director, NovaSoft",
    content: "Working with them for our custom notebooks was a game-changer. The final product felt premium and truly represented our brand values.",
    stars: 5,
    avatar: "https://picsum.photos/seed/user2/100/100"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, Bloom Studio",
    content: "Fast, reliable, and incredibly creative. They helped us launch our digital campaign with stunning graphics that actually converted.",
    stars: 5,
    avatar: "https://picsum.photos/seed/user3/100/100"
  }
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });

  return (
    <section className="py-24 px-6 lg:px-12 bg-deep-charcoal relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Trusted by thousands of innovative brands across the globe.
          </p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, idx) => (
              <div key={idx} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4">
                <div className="glass-card p-10 rounded-3xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.stars)].map((_, i) => (
                        <Star key={i} size={16} className="fill-neon-lime text-neon-lime" />
                      ))}
                    </div>
                    <Quote className="text-neon-lime/20 mb-4" size={40} />
                    <p className="text-white/70 italic text-lg leading-relaxed mb-8">
                      &quot;{t.content}&quot;
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 border border-neon-lime/20">
                      <AvatarImage src={t.avatar} alt={t.name} />
                      <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="text-white font-bold">{t.name}</h4>
                      <p className="text-white/40 text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
