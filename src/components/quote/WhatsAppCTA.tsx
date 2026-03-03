
"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppCTA() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "923194007041";
    const message = encodeURIComponent("Hello DU Graphics & Printers, I would like to request a custom quote for my project.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="glass-card p-8 rounded-[2.5rem] border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative group">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="flex items-center gap-6 relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500">
          <MessageSquare size={32} />
        </div>
        <div>
          <h4 className="text-white text-xl font-bold mb-1">Prefer instant communication?</h4>
          <p className="text-white/40 text-sm font-light">Chat with our project coordinator directly on WhatsApp.</p>
        </div>
      </div>

      <Button 
        onClick={handleWhatsAppClick}
        className="bg-green-500 text-white hover:bg-green-600 font-bold px-8 py-6 rounded-2xl transition-all duration-300 relative z-10"
      >
        Chat on WhatsApp
      </Button>
    </div>
  );
}
