
"use client";

import React from "react";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import ContactMap from "./ContactMap";

export default function ContactGrid() {
  return (
    <section className="py-24 px-6 lg:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side: Contact Info & Map */}
          <div className="lg:col-span-5 space-y-12">
            <ContactInfo />
            <div className="pt-8">
              <h3 className="text-2xl font-headline font-bold text-white mb-6">Our Location</h3>
              <ContactMap />
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 md:p-12 rounded-[3rem] border-white/5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-neon-lime/20 to-electric-cyan/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">Send a Message</h2>
                <p className="text-white/40">Fill out the form below and our team will get back to you within 24 hours.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
