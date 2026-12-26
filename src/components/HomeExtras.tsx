"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Notebook, IdCard, Award, FileText, Flag, CreditCard, Newspaper,
  MessageCircle, Palette, Printer, Truck, Star, Gem, Clock, Wallet, MapPin,
  ChevronDown, ArrowUpRight,
} from "lucide-react";

const wa = (msg: string) =>
  `https://wa.me/923194007041?text=${encodeURIComponent(msg)}`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

/* ---------- 4. Google rating banner ---------- */
export function GoogleRatingBanner() {
  return (
    <section className="relative bg-deep-charcoal px-6 py-8 lg:px-12">
      <motion.a
        {...fadeUp}
        transition={{ duration: 0.6 }}
        href="https://www.google.com/maps/place/Du+Graphics+%26+Printers/@31.5756621,74.3086131,17z/data=!3m1!4b1!4m6!3m5!1s0x39191d43bc2d4321:0x8ccc8c9ea6108722!8m2!3d31.5756576!4d74.311188!16s%2Fg%2F11vr541fyr"
        target="_blank"
        rel="noopener noreferrer"
        className="group mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-neon-lime/30 bg-white/[0.03] px-8 py-4 text-center backdrop-blur transition hover:border-neon-lime/70 hover:shadow-[0_0_35px_rgba(198,255,0,0.18)]"
      >
        <span className="flex gap-1 text-neon-lime">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={20} fill="currentColor" />
          ))}
        </span>
        <span className="font-headline text-lg font-bold text-white">
          4.8 Rated on Google
        </span>
        <span className="text-sm text-white/60">25 customer reviews — Anarkali Bazaar, Lahore</span>
        <span className="flex items-center gap-1 text-sm font-semibold text-neon-lime">
          Read reviews <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </motion.a>
    </section>
  );
}

/* ---------- 1. Products for schools / offices / businesses ---------- */
const products = [
  { icon: BookOpen, title: "Prospectus", desc: "School & college prospectus with premium finishing" },
  { icon: Notebook, title: "Diaries & Notebooks", desc: "Custom diaries, planners and school notebooks" },
  { icon: IdCard, title: "ID Cards", desc: "Student & staff ID cards with lanyards" },
  { icon: Award, title: "Certificates", desc: "Award and appreciation certificates" },
  { icon: FileText, title: "Letterheads", desc: "Corporate letterheads and envelopes" },
  { icon: Flag, title: "Banners & Standees", desc: "Flex banners, standees and backdrops" },
  { icon: CreditCard, title: "Business Cards", desc: "Premium cards with matte, gloss & foil options" },
  { icon: Newspaper, title: "Brochures & Flyers", desc: "Marketing brochures, flyers and posters" },
];

export function ProductsSection() {
  return (
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-neon-lime">
            Everything Under One Roof
          </span>
          <h2 className="mb-6 font-headline text-4xl font-bold text-white md:text-5xl">
            One Place for Schools, Colleges,{" "}
            <span className="text-gradient">Offices & Businesses</span>
          </h2>
          <p className="mx-auto max-w-2xl text-white/60">
            From school prospectuses to corporate stationery, DU Graphics & Printers in Lahore designs and prints everything your institution or business needs. Tap any product to get an instant quote on WhatsApp.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <motion.a
              key={p.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              href={wa(`Hello DU Graphics & Printers, I would like a quote for ${p.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:-translate-y-1.5 hover:border-neon-lime/60 hover:shadow-[0_15px_45px_rgba(198,255,0,0.14)]"
            >
              <div className={`mb-5 inline-flex rounded-2xl p-3.5 ${i % 2 ? "bg-electric-cyan/10 text-electric-cyan" : "bg-neon-lime/10 text-neon-lime"}`}>
                <p.icon size={28} />
              </div>
              <h3 className="mb-2 font-headline text-lg font-bold text-white">{p.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-white/55">{p.desc}</p>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-[#25D366]">
                <MessageCircle size={16} /> Get quote on WhatsApp
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. How it works ---------- */
const steps = [
  { icon: MessageCircle, title: "Order on WhatsApp", desc: "Share your requirement — product, quantity and design idea — and get a quick quote." },
  { icon: Palette, title: "Design Approval", desc: "We create the design and send it for your approval before printing begins." },
  { icon: Printer, title: "Premium Printing", desc: "Precise, high-quality offset and digital printing in Lahore." },
  { icon: Truck, title: "Delivery Across Pakistan", desc: "Safe, on-time delivery from Lahore to clients across Pakistan." },
];

export function HowItWorks() {
  return (
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-electric-cyan">
            Simple Process
          </span>
          <h2 className="font-headline text-4xl font-bold text-white md:text-5xl">
            From Design to Delivery in <span className="text-gradient">4 Simple Steps</span>
          </h2>
        </motion.div>
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-neon-lime/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              {...fadeUp}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-neon-lime/40 bg-deep-charcoal text-neon-lime shadow-[0_0_30px_rgba(198,255,0,0.15)]">
                <s.icon size={32} />
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-neon-lime font-headline text-sm font-bold text-deep-charcoal">
                  {i + 1}
                </span>
              </div>
              <h3 className="mb-2 font-headline text-lg font-bold text-white">{s.title}</h3>
              <p className="mx-auto max-w-xs text-sm leading-relaxed text-white/55">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Why choose us ---------- */
const reasons = [
  { icon: Gem, title: "Premium Quality", desc: "Fine paper, sharp colours and neat finishing on every single order." },
  { icon: Clock, title: "On-Time Delivery", desc: "Your printing orders are completed and delivered on schedule, every time." },
  { icon: Wallet, title: "Affordable Rates", desc: "Premium print quality at competitive, transparent prices with no hidden charges." },
  { icon: MapPin, title: "Serving All Pakistan", desc: "Based in Anarkali Bazaar, Lahore, serving schools, colleges and businesses nationwide." },
];

export function WhyChooseUs() {
  return (
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-neon-lime">
            Why DU Graphics
          </span>
          <h2 className="font-headline text-4xl font-bold text-white md:text-5xl">
            Why Customers <span className="text-gradient">Choose DU Graphics</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8 text-center backdrop-blur transition hover:-translate-y-1.5 hover:border-electric-cyan/60 hover:shadow-[0_15px_45px_rgba(0,255,255,0.12)]"
            >
              <div className={`mx-auto mb-5 inline-flex rounded-full p-4 ${i % 2 ? "bg-neon-lime/10 text-neon-lime" : "bg-electric-cyan/10 text-electric-cyan"}`}>
                <r.icon size={30} />
              </div>
              <h3 className="mb-2 font-headline text-lg font-bold text-white">{r.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. FAQs ---------- */
const faqs = [
  {
    q: "How can I place a printing order?",
    a: "The easiest way is WhatsApp — tap the chat button, share your requirement (product, quantity and size), and we will guide you with a quote and the design process. You can also visit our shop in Anarkali Bazaar, Lahore.",
  },
  {
    q: "Do you also provide graphic design services?",
    a: "Yes, graphic design is our core service in Lahore — logos, brochures, prospectuses, banners and complete brand identities. Every design is sent to you for approval before printing.",
  },
  {
    q: "Can I order printing from another city in Pakistan?",
    a: "Absolutely. We serve clients across Pakistan — confirm your order on WhatsApp and your printed material is delivered safely to your city.",
  },
  {
    q: "How are printing rates calculated?",
    a: "Rates depend on the product, quantity, paper quality and finishing. Send your requirement on WhatsApp for a competitive quote with no hidden charges.",
  },
  {
    q: "Do you manufacture custom notebooks and diaries?",
    a: "Yes, we are custom notebook manufacturers in Lahore — school notebooks, college diaries and corporate planners are produced with your logo and custom design.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-14 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-electric-cyan">
            FAQs
          </span>
          <h2 className="font-headline text-4xl font-bold text-white md:text-5xl">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </motion.div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              {...fadeUp}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className={`overflow-hidden rounded-3xl border backdrop-blur transition ${open === i ? "border-neon-lime/50 bg-white/[0.04]" : "border-white/10 bg-white/[0.02]"}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-headline text-base font-bold text-white md:text-lg">{f.q}</span>
                <ChevronDown
                  size={22}
                  className={`shrink-0 text-neon-lime transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <p className="px-7 pb-6 text-sm leading-relaxed text-white/60 md:text-base">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
