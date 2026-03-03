
"use client";

import React from "react";
import { ShieldCheck, Truck, Clock, Zap, MapPin } from "lucide-react";

const trustItems = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Seamless logistics from Lahore to all major cities in Pakistan."
  },
  {
    icon: ShieldCheck,
    title: "Secure & Confidential",
    desc: "Your proprietary designs and branding materials are safe with us."
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "Dedicated project managers ensure your deadlines are met with precision."
  },
  {
    icon: Zap,
    title: "Custom Pricing",
    desc: "Optimized cost solutions based on volume and material complexity."
  },
  {
    icon: MapPin,
    title: "Based in Lahore",
    desc: "Visit our HQ for physical material selection and quality checks."
  }
];

export default function TrustPanel() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-8 rounded-[2.5rem] border-white/5 overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-lime/5 blur-[60px] rounded-full pointer-events-none" />
        
        <h3 className="text-xl font-headline font-bold text-white mb-8">Why Work With Us?</h3>
        
        <div className="space-y-8">
          {trustItems.map((item, idx) => (
            <div key={idx} className="flex gap-4 group/item">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-neon-lime group-hover/item:bg-neon-lime group-hover/item:text-black transition-all duration-500">
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                <p className="text-white/40 text-xs leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="bg-neon-lime/10 p-4 rounded-2xl border border-neon-lime/20">
            <p className="text-[10px] text-neon-lime font-bold uppercase tracking-widest mb-1">Response Time</p>
            <p className="text-white text-sm font-medium">Inquiries answered within 24 hours.</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 rounded-[2rem] border-white/5 text-center">
        <p className="text-white/40 text-xs mb-1">Trusted by Pakistan's Leading Brands</p>
        <div className="h-px w-12 bg-neon-lime/20 mx-auto mt-4" />
      </div>
    </div>
  );
}
