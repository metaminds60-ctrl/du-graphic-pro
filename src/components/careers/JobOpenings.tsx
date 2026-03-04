
"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const jobs = [
  {
    id: 1,
    title: "Senior Graphic Designer",
    location: "Faisalabad / Hybrid",
    experience: "3-5 Years",
    type: "Full Time",
    desc: "Lead branding projects and create high-impact visual identities for corporate clients."
  },
  {
    id: 2,
    title: "Printing Machine Operator",
    location: "Lahore HQ",
    experience: "1-3 Years",
    type: "Full Time",
    desc: "Operate high-end offset and digital printing machinery with precision and care."
  },
  {
    id: 3,
    title: "Social Media Manager",
    location: "Remote / Hybrid",
    experience: "2-4 Years",
    type: "Full Time",
    desc: "Grow our digital presence and manage creative content strategies across all platforms."
  },
  {
    id: 4,
    title: "Sales Executive",
    location: "Lahore",
    experience: "2+ Years",
    type: "Full Time",
    desc: "Build relationships with new business partners and manage corporate print accounts."
  },
  {
    id: 5,
    title: "Marketing Specialist",
    location: "Faisalabad",
    experience: "3+ Years",
    type: "Full Time",
    desc: "Develop and execute strategic marketing campaigns to drive brand visibility and growth."
  }
];

export default function JobOpenings() {
  const scrollToApply = () => {
    const element = document.getElementById("apply");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="positions" className="py-32 px-6 lg:px-12 relative bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <span className="text-neon-lime font-bold tracking-widest uppercase text-sm mb-4 block">Opportunities</span>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-white">
              Open <span className="text-gradient">Positions</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-md text-right hidden md:block">
            Find your place in a team that values precision, creativity, and technical mastery.
          </p>
        </div>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 md:p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all group"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl md:text-3xl font-headline font-bold text-white group-hover:text-neon-lime transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-6 text-white/50 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-neon-lime" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-neon-lime" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} className="text-neon-lime" />
                      {job.experience}
                    </div>
                  </div>
                  <p className="text-white/40 max-w-2xl text-sm leading-relaxed">
                    {job.desc}
                  </p>
                </div>
                
                <Button 
                  onClick={scrollToApply}
                  variant="outline" 
                  className="rounded-full px-8 py-6 border-white/10 text-white hover:bg-neon-lime hover:text-black hover:border-neon-lime transition-all group/btn"
                >
                  Apply Now
                  <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
