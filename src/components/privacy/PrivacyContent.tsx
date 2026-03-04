
"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Info, 
  Database, 
  Settings, 
  ShieldCheck, 
  Cookie, 
  Share2, 
  User, 
  Clock, 
  Mail,
  Lock
} from "lucide-react";

const sections = [
  {
    title: "Introduction",
    icon: Info,
    content: "At DU Graphics Printers, we respect your privacy and are committed to protecting your personal information. This privacy policy explains how information is collected, used, and safeguarded when users interact with our website and services.",
    color: "neon-lime"
  },
  {
    title: "Information We Collect",
    icon: Database,
    points: [
      "Personal information such as name, email address, and phone number when submitted through forms.",
      "Project details or messages submitted through contact forms.",
      "Technical data such as browser type, device type, and IP address for analytics purposes."
    ],
    color: "electric-cyan"
  },
  {
    title: "How We Use Your Information",
    icon: Settings,
    points: [
      "To respond to customer inquiries and provide support.",
      "To provide high-quality printing and design services.",
      "To improve website performance and tailor user experiences.",
      "To communicate regarding project updates, services, or technical support."
    ],
    color: "neon-lime"
  },
  {
    title: "How We Protect Your Data",
    icon: Lock,
    content: "We implement appropriate technical and organizational security measures to protect user data from unauthorized access, misuse, or disclosure. Our internal systems are regularly audited for security compliance.",
    color: "electric-cyan"
  },
  {
    title: "Cookies",
    icon: Cookie,
    content: "Our website may use cookies and analytics technologies to improve user experience, analyze performance, and understand visitor behavior. Users can disable cookies through their browser settings if they prefer.",
    color: "neon-lime"
  },
  {
    title: "Third-Party Services",
    icon: Share2,
    content: "Our website may use trusted third-party tools such as analytics or communication services to help improve the website experience. These services may collect limited technical data according to their own privacy policies.",
    color: "electric-cyan"
  },
  {
    title: "Your Privacy Rights",
    icon: User,
    content: "Users have the right to request access, correction, or deletion of their personal information submitted through the website. Contact us directly to exercise these rights.",
    color: "neon-lime"
  },
  {
    title: "Updates to This Privacy Policy",
    icon: Clock,
    content: "We may update this Privacy Policy from time to time. Any updates will be posted on this page with the latest revision date indicated at the top.",
    color: "electric-cyan"
  },
  {
    title: "Contact Us",
    icon: Mail,
    content: "If you have any questions about this Privacy Policy, please contact us through the website contact page or email us at info@dugraphicsprinters.com.",
    color: "neon-lime"
  }
];

export default function PrivacyContent() {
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
                        <span className={`font-bold ${section.color === 'neon-lime' ? 'text-neon-lime' : 'text-electric-cyan'}`}>•</span>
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
