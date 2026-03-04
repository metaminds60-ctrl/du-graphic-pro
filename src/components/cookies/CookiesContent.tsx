
"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Info, 
  Cookie, 
  Settings, 
  ShieldCheck, 
  MousePointer2, 
  RefreshCw, 
  Mail,
  Layers
} from "lucide-react";

const sections = [
  {
    title: "Introduction",
    icon: Info,
    content: "This Cookies Policy explains how DU Graphics Printers uses cookies and similar technologies to improve user experience, analyze website traffic, and understand how visitors interact with the website.",
    color: "neon-lime"
  },
  {
    title: "What Are Cookies?",
    icon: Cookie,
    content: "Cookies are small text files stored on your device when you visit a website. They help websites remember user preferences, improve functionality, and provide a better browsing experience.",
    color: "electric-cyan"
  },
  {
    title: "How We Use Cookies",
    icon: Settings,
    points: [
      "To improve website functionality and user experience.",
      "To analyze website traffic and visitor behavior.",
      "To remember user preferences and settings.",
      "To ensure the website works properly across devices and browsers."
    ],
    color: "neon-lime"
  },
  {
    title: "Types of Cookies We Use",
    icon: Layers,
    subsections: [
      {
        subtitle: "Essential Cookies",
        desc: "These cookies are necessary for the website to function properly and cannot be switched off in our systems."
      },
      {
        subtitle: "Analytics Cookies",
        desc: "These cookies help us understand how visitors interact with our website so we can improve performance and design."
      },
      {
        subtitle: "Functional Cookies",
        desc: "These cookies remember user preferences and settings to provide a more personalized browsing experience."
      }
    ],
    color: "electric-cyan"
  },
  {
    title: "How to Manage Cookies",
    icon: MousePointer2,
    content: "Users can control or disable cookies through their browser settings. Most browsers allow users to block or delete cookies if they prefer. Please note that disabling cookies may affect certain website features and functionality.",
    color: "neon-lime"
  },
  {
    title: "Third-Party Cookies",
    icon: ShieldCheck,
    content: "Some third-party services used on the website, such as analytics tools or embedded maps, may also place cookies on user devices. These cookies are controlled by the respective third-party providers according to their own policies.",
    color: "electric-cyan"
  },
  {
    title: "Updates to This Cookies Policy",
    icon: RefreshCw,
    content: "We may update this Cookies Policy from time to time to reflect changes in technology or regulations. Any updates will be posted on this page with the latest revision date.",
    color: "neon-lime"
  },
  {
    title: "Contact Us",
    icon: Mail,
    content: "If you have any questions about this Cookies Policy, please contact us through the website contact page or via email at info@dugraphicsprinters.com.",
    color: "electric-cyan"
  }
];

export default function CookiesContent() {
  return (
    <section className="py-24 px-6 lg:px-12 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-10 rounded-[2.5rem] border-white/5 group hover:border-white/10 transition-all duration-500"
          >
            <div className="flex items-start gap-6">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-all duration-500 ${section.color === 'neon-lime' ? 'text-neon-lime' : 'text-electric-cyan'}`}>
                <section.icon size={24} />
              </div>
              <div className="space-y-4 flex-1">
                <h2 className="text-2xl font-headline font-bold text-white">{section.title}</h2>
                {section.content && (
                  <p className="text-white/60 leading-relaxed font-light text-lg">
                    {section.content}
                  </p>
                )}
                {section.points && (
                  <ul className="space-y-3">
                    {section.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-white/60 font-light text-lg">
                        <span className={`font-bold ${section.color === 'neon-lime' ? 'text-neon-lime' : 'text-electric-cyan'}`}>•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {section.subsections && (
                  <div className="space-y-6 pt-2">
                    {section.subsections.map((sub, i) => (
                      <div key={i} className="space-y-2">
                        <h4 className={`font-bold text-sm uppercase tracking-wider ${section.color === 'neon-lime' ? 'text-neon-lime' : 'text-electric-cyan'}`}>
                          {sub.subtitle}
                        </h4>
                        <p className="text-white/50 text-base font-light">{sub.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
