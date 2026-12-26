
"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Du+Graphics+%26+Printers/@31.5756621,74.3086131,17z/data=!3m1!4b1!4m6!3m5!1s0x39191d43bc2d4321:0x8ccc8c9ea6108722!8m2!3d31.5756576!4d74.311188!16s%2Fg%2F11vr541fyr";

// Real reviews from the DU Graphics & Printers Google Business listing
// (4.8 stars, 25 reviews as of December 2026).
const testimonials = [
  {
    name: "Muqaddas Sheikh",
    role: "Google Review",
    content: "Outstanding graphic design services! Daniyal shop delivers top-quality posters, flyers, and prints with creativity and precision. Highly recommended!",
    stars: 5,
  },
  {
    name: "Sadia butt",
    role: "Google Review",
    content: "Mashallah! Great work... He is very honest and hard working, .. May the blessings of ALLAH upon you and your work ( ameen)",
    stars: 5,
  },
  {
    name: "hassan farhan",
    role: "Google Review",
    content: "I Print this cap From Daniyal Bhai. Good work satisfied Work. Nice Designer. Time to Time Work. Highly Recommended",
    stars: 5,
  },
  {
    name: "muhammad fakhar",
    role: "Google Review",
    content: "Thanks, for giving me full satisfaction. your all work will be very neat, good graphics, fine papers, good quality & good printing. all work very good, satisfied",
    stars: 5,
  },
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
            Rated 4.8 stars on Google from 25 customer reviews.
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
        <div className="text-center mt-12">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-lime font-bold hover:text-electric-cyan transition-colors"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
