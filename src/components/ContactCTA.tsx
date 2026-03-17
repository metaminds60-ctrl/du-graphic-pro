"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 px-6 lg:px-12 relative overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-charcoal via-neon-lime/5 to-deep-charcoal" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="glass-card p-12 md:p-20 rounded-[3rem] overflow-hidden border-neon-lime/20 text-center">
          {/* Decorative Glow */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-neon-lime/5 blur-[120px] rounded-full" />
          
          <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-white mb-8">
            Ready to <span className="text-gradient">Elevate Your Brand?</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            Let&apos;s turn your vision into reality with our premium design and printing services. Contact us today for a free consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link href="/contact">
              <Button size="lg" className="bg-neon-lime text-deep-charcoal hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 font-bold px-10 py-8 text-xl rounded-full shadow-2xl shadow-neon-lime/20 w-full sm:w-auto">
                Request Free Quote
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-electric-cyan hover:text-black hover:border-electric-cyan hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 font-bold px-10 py-8 text-xl rounded-full w-full sm:w-auto">
                View Portfolio
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div className="flex items-center justify-center gap-3 text-white/60 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-lime">
                <Mail size={20} />
              </div>
              <span className="font-medium">hello@dugraphics.com</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/60 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-lime">
                <Phone size={20} />
              </div>
              <span className="font-medium">+1 (234) 567-890</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/60 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-lime">
                <MapPin size={20} />
              </div>
              <span className="font-medium">Design District, NY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
