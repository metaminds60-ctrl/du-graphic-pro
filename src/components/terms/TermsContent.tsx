
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Scale, Shield, CreditCard, UserCheck, FileText, AlertCircle, Info, Mail } from "lucide-react";

const sections = [
  {
    title: "Introduction",
    icon: Info,
    content: "Welcome to DU Graphics Printers. By accessing or using our website and services, you agree to comply with the following terms and conditions. These terms outline the rules and regulations for using our printing and design services."
  },
  {
    title: "Services",
    icon: FileText,
    content: "DU Graphics Printers provides professional printing, design, and branding services. All services are subject to availability and project requirements. We reserve the right to modify or discontinue services without prior notice."
  },
  {
    title: "Client Responsibilities",
    icon: UserCheck,
    points: [
      "Clients must provide accurate information and project requirements.",
      "Clients are responsible for reviewing and approving designs before printing.",
      "DU Graphics Printers is not responsible for errors approved by the client before production."
    ]
  },
  {
    title: "Payments & Pricing",
    icon: CreditCard,
    points: [
      "Pricing for services will be clearly communicated before project confirmation.",
      "Full or partial payment may be required before starting certain projects.",
      "Payments once confirmed may not be refundable depending on project progress."
    ]
  },
  {
    title: "Intellectual Property",
    icon: Shield,
    content: "All design work created by DU Graphics Printers remains the intellectual property of the company until full payment is completed. Once payment is completed, ownership rights may transfer to the client depending on the project agreement."
  },
  {
    title: "Limitation of Liability",
    icon: AlertCircle,
    content: "DU Graphics Printers will not be held liable for any indirect, incidental, or consequential damages arising from the use of our services or website."
  },
  {
    title: "Updates to These Terms",
    icon: Scale,
    content: "We reserve the right to modify or update these terms at any time. Changes will be posted on this page and will become effective immediately."
  },
  {
    title: "Contact Us",
    icon: Mail,
    content: "If you have any questions about these Terms & Conditions, please contact us through the website contact page."
  }
];

export default function TermsContent() {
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
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-neon-lime shrink-0 group-hover:bg-neon-lime group-hover:text-black transition-all duration-500">
                <section.icon size={24} />
              </div>
              <div className="space-y-4">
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
                        <span className="text-neon-lime font-bold">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
