
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NavLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-12",
        isScrolled
          ? "py-3 bg-deep-charcoal/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/20"
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-neon-lime rounded-lg flex items-center justify-center font-headline font-bold text-deep-charcoal transition-all group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-neon-lime/20">
            DU
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-white group-hover:text-neon-lime transition-colors">
            Graphics Printers
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {NavLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all relative group",
                pathname === link.href ? "text-neon-lime" : "text-white/70 hover:text-neon-lime"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-neon-lime transition-all duration-300",
                pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          <Button asChild className="bg-neon-lime text-deep-charcoal hover:bg-neon-lime/90 font-bold rounded-full px-6 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-neon-lime/20 border-none">
            <Link href="/get-quote">
              Get Quote
            </Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-full transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 top-0 h-screen w-screen bg-deep-charcoal/98 backdrop-blur-2xl z-[60] md:hidden transition-all duration-500 ease-in-out flex flex-col items-center justify-center gap-8 p-12",
          mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        )}
      >
        <button
          className="absolute top-6 right-6 text-white p-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        
        {NavLinks.map((link, idx) => (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "text-3xl font-headline font-semibold transition-all transform",
              pathname === link.href ? "text-neon-lime" : "text-white hover:text-neon-lime",
              mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            {link.name}
          </Link>
        ))}
        <Button 
          asChild
          className="bg-neon-lime text-deep-charcoal hover:bg-neon-lime/90 font-bold rounded-full w-full max-w-xs py-7 text-xl shadow-xl shadow-neon-lime/20 mt-4 border-none"
        >
          <Link href="/get-quote">
            Get Quote
          </Link>
        </Button>
      </div>
    </header>
  );
}
