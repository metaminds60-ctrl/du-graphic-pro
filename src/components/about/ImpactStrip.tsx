
"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Years Experience", value: 10, suffix: "+" },
  { label: "Completed Projects", value: 1000, suffix: "+" },
  { label: "Happy Clients", value: 500, suffix: "+" },
  { label: "Serving Pakistan", value: 100, suffix: "%" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [value, isInView]);

  return (
    <span ref={ref} className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter">
      {count}{suffix}
    </span>
  );
}

export default function ImpactStrip() {
  return (
    <section className="relative z-10 py-24 bg-white/5 backdrop-blur-md border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-4"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-neon-lime font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
