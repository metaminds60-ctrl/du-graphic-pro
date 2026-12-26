
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Instagram, Facebook, Twitter, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { emailInquiry } from "@/lib/inquiry";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Process", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Careers", href: "/careers" },
  ],
  services: [
    { name: "Graphic Design", href: "/services/graphic-design" },
    { name: "Bulk Printing", href: "/services/printing-services" },
    { name: "Notebooks", href: "/services/notebook-manufacturing" },
    { name: "Web Development", href: "/services/web-development" },
  ],
  legal: [
    { name: "Terms", href: "/terms" },
    { name: "Privacy", href: "/privacy" },
    { name: "Cookies", href: "/cookies" },
  ],
};

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) return;
    await emailInquiry("New Newsletter Subscriber — DU Graphics & Printers", [
      { label: "Subscriber Email", value: newsletterEmail },
    ]);
    setSubscribed(true);
  };
  return (
    <footer className="bg-deep-charcoal border-t border-white/5 pt-24 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-8" aria-label="DU Graphics & Printers home">
              <img
                src="/logo-final.png"
                alt="DU Graphics & Printers logo"
                className="h-14 w-auto object-contain"
              />
              <span className="font-headline font-bold text-xl tracking-tight text-white">
                Graphics Printers
              </span>
            </Link>
            <p className="text-white/40 leading-relaxed mb-8">
              Empowering brands through cutting-edge design and premium printing technology. We turn your imagination into tangible excellence.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <Link
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-neon-lime hover:text-deep-charcoal transition-all"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:col-span-2 gap-8">
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/40 hover:text-neon-lime transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/40 hover:text-neon-lime transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:block">
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/40 hover:text-neon-lime transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-white/40 mb-6">Subscribe to get the latest creative insights and offers.</p>
            {subscribed ? (
              <p className="text-neon-lime font-semibold">Thank you for subscribing!</p>
            ) : (
            <div className="flex gap-2">
              <Input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && subscribe()}
                placeholder="Email address"
                aria-label="Email address for newsletter"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-full px-6 focus:ring-neon-lime"
              />
              <Button onClick={subscribe} aria-label="Subscribe to newsletter" className="rounded-full w-12 h-10 p-0 bg-neon-lime text-deep-charcoal hover:bg-neon-lime/90">
                <Send size={18} />
              </Button>
            </div>
            )}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/20">
          <p>© {new Date().getFullYear()} DU Graphics & Printers. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
