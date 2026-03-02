
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NavLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12",
        isScrolled
          ? "py-4 bg-deep-charcoal/80 backdrop-blur-xl border-b border-white/10"
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-neon-lime rounded-lg flex items-center justify-center font-headline font-bold text-deep-charcoal transition-transform group-hover:scale-110">
            DU
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-white group-hover:text-neon-lime transition-colors">
            Graphics Printers
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NavLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-neon-lime transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-lime transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Button className="bg-neon-lime text-deep-charcoal hover:bg-neon-lime/90 font-bold rounded-full px-6 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-neon-lime/20">
            Get Quote
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 top-[72px] bg-deep-charcoal/95 backdrop-blur-2xl z-40 md:hidden transition-all duration-500 flex flex-col items-center justify-center gap-8 p-12",
          mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        )}
      >
        {NavLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-headline font-semibold text-white hover:text-neon-lime transition-colors"
          >
            {link.name}
          </Link>
        ))}
        <Button className="bg-neon-lime text-deep-charcoal hover:bg-neon-lime/90 font-bold rounded-full w-full py-6 text-lg">
          Get Quote
        </Button>
      </div>
    </nav>
  );
}
