
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative w-full aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 group"
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.123456789012!2d74.31234567890123!3d31.57123456789012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191b123456789%3A0x1234567890abcdef!2sAnarkali%20Bazaar%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="opacity-70 group-hover:opacity-100 transition-opacity duration-700"
      ></iframe>
      <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 rounded-[2.5rem] z-10 group-hover:border-neon-lime/30 transition-all duration-500" />
    </motion.div>
  );
}
