"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ServiceSectionProps {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  isReversed?: boolean;
  color: string;
  href?: string;
}

export default function ServiceSection({
  number,
  title,
  description,
  highlights,
  image,
  isReversed,
  color,
  href
}: ServiceSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);

  const buttonClasses = cn(
    "rounded-full px-8 py-6 text-lg font-bold group/btn transition-all duration-500",
    color === "neon-lime" 
      ? "bg-neon-lime text-black hover:bg-neon-lime/90 hover:shadow-[0_0_20px_rgba(198,255,0,0.4)]" 
      : "bg-electric-cyan text-black hover:bg-electric-cyan/90 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]"
  );

  const ActionButtonContent = (
    <>
      Learn More
      <ArrowUpRight className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
    </>
  );

  return (
    <section 
      ref={ref}
      className="min-h-screen py-32 flex items-center relative overflow-hidden px-6 lg:px-12 border-b border-white/5"
    >
      <div className={cn(
        "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center",
        isReversed ? "lg:flex-row-reverse" : ""
      )}>
        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: isReversed ? 100 : -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn(
            "relative z-20 space-y-8",
            isReversed ? "lg:order-2" : "lg:order-1"
          )}
        >
          <div className="flex items-center gap-6">
            <span className={cn(
              "text-7xl lg:text-9xl font-headline font-black opacity-10 leading-none",
              color === "neon-lime" ? "text-neon-lime" : "text-electric-cyan"
            )}>
              {number}
            </span>
            <div className={cn(
              "h-px flex-1",
              color === "neon-lime" ? "bg-neon-lime/20" : "bg-electric-cyan/20"
            )} />
          </div>

          <h2 className="text-4xl lg:text-6xl font-headline font-bold text-white tracking-tight">
            {title}
          </h2>

          <div className="glass-card p-8 lg:p-10 rounded-[2rem] border-white/10 relative group">
            <div className={cn(
              "absolute -top-1 -left-1 w-24 h-24 border-t-2 border-l-2 rounded-tl-[2rem] transition-all duration-500 pointer-events-none z-10",
              color === "neon-lime" ? "border-neon-lime/50 group-hover:w-full group-hover:h-full" : "border-electric-cyan/50 group-hover:w-full group-hover:h-full"
            )} />
            
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              {description}
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center",
                    color === "neon-lime" ? "bg-neon-lime/10 text-neon-lime" : "bg-electric-cyan/10 text-electric-cyan"
                  )}>
                    <Check size={12} />
                  </div>
                  <span className="text-white/80 font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {href ? (
              <Button asChild className={buttonClasses}>
                <Link href={href}>
                  {ActionButtonContent}
                </Link>
              </Button>
            ) : (
              <Button className={buttonClasses}>
                {ActionButtonContent}
              </Button>
            )}
          </div>
        </motion.div>

        {/* Image Side */}
        <motion.div
          style={{ y, scale }}
          className={cn(
            "relative z-10 aspect-[4/5] lg:aspect-square rounded-[3rem] overflow-hidden group shadow-2xl",
            isReversed ? "lg:order-1" : "lg:order-2"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
            data-ai-hint="creative workspace"
          />
          <div className={cn(
            "absolute inset-0 border-[1px] border-white/5 rounded-[3rem] z-20 pointer-events-none group-hover:border-white/20 transition-all"
          )} />
        </motion.div>
      </div>

      {/* Floating Shape */}
      <div className={cn(
        "absolute -z-0 w-[400px] h-[400px] blur-[120px] rounded-full opacity-5 pointer-events-none",
        isReversed ? "top-0 right-0" : "bottom-0 left-0",
        color === "neon-lime" ? "bg-neon-lime" : "bg-electric-cyan"
      )} />
    </section>
  );
}
