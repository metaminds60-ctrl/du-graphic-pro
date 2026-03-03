
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const contactDetails = [
  {
    title: "Phone Numbers",
    icon: Phone,
    details: ["+92-3194007041", "+92-3072039345", "042-37206460"],
    action: "tel:+923194007041",
    color: "neon-lime"
  },
  {
    title: "Email Address",
    icon: Mail,
    details: ["info@dugraphicsprinters.com"],
    action: "mailto:info@dugraphicsprinters.com",
    color: "electric-cyan"
  },
  {
    title: "Office Address",
    icon: MapPin,
    details: ["Ahata Chuni Lal, Street #2 Cattle Park Road.", "Anarkali Bazaar Lahore, Punjab, Pakistan."],
    action: "https://maps.google.com/?q=Ahata+Chuni+Lal+Anarkali+Bazaar+Lahore",
    color: "neon-lime"
  }
];

export default function ContactInfo() {
  return (
    <div className="grid grid-cols-1 gap-6">
      {contactDetails.map((item, idx) => (
        <motion.a
          key={idx}
          href={item.action}
          target={item.action.startsWith('http') ? "_blank" : undefined}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="group relative glass-card p-8 rounded-3xl border-white/5 hover:border-neon-lime/20 transition-all duration-500 overflow-hidden flex items-start gap-6"
        >
          {/* Background Glow */}
          <div className={cn(
            "absolute -right-10 -bottom-10 w-32 h-32 blur-3xl rounded-full transition-opacity opacity-0 group-hover:opacity-20",
            item.color === "neon-lime" ? "bg-neon-lime" : "bg-electric-cyan"
          )} />
          
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
            item.color === "neon-lime" ? "bg-neon-lime/10 text-neon-lime" : "bg-electric-cyan/10 text-electric-cyan"
          )}>
            <item.icon size={28} />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-bold text-lg">{item.title}</h4>
              <ExternalLink size={14} className="text-white/20 group-hover:text-neon-lime transition-colors" />
            </div>
            <div className="space-y-1">
              {item.details.map((detail, i) => (
                <p key={i} className="text-white/50 font-light group-hover:text-white/80 transition-colors">
                  {detail}
                </p>
              ))}
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
