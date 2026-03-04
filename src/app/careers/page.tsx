
import React from "react";
import CareersHero from "@/components/careers/CareersHero";
import BenefitsSection from "@/components/careers/BenefitsSection";
import JobOpenings from "@/components/careers/JobOpenings";
import ApplicationForm from "@/components/careers/ApplicationForm";
import CultureSection from "@/components/careers/CultureSection";
import CareersCTA from "@/components/careers/CareersCTA";

export const metadata = {
  title: 'Careers at DU Graphics Printers | Join Our Creative Team',
  description: 'Explore career opportunities at DU Graphics Printers. Join our creative team of designers, marketing specialists, and printing professionals.',
};

export default function CareersPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <CareersHero />
      <BenefitsSection />
      <JobOpenings />
      
      <section id="apply" className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Form Section */}
            <div className="lg:col-span-8">
              <div className="glass-card p-8 md:p-12 rounded-[3rem] border-white/5 relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-neon-lime/10 to-electric-cyan/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">Join the Team</h2>
                  <p className="text-white/40 text-lg">Submit your details and we'll be in touch if there's a match.</p>
                </div>
                <ApplicationForm />
              </div>
            </div>

            {/* Side Info Panel */}
            <div className="lg:col-span-4 sticky top-32">
              <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-8">
                <div>
                  <h3 className="text-white font-bold text-xl mb-4">Application Tips</h3>
                  <ul className="space-y-4 text-white/50 text-sm">
                    <li className="flex gap-3">
                      <span className="text-neon-lime font-bold">•</span>
                      Showcase your best creative work in your portfolio.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-neon-lime font-bold">•</span>
                      Tell us why you're passionate about printing & design.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-neon-lime font-bold">•</span>
                      Ensure your resume is in PDF format.
                    </li>
                  </ul>
                </div>
                <div className="h-px bg-white/10" />
                <div>
                  <h3 className="text-white font-bold text-xl mb-4">Our Process</h3>
                  <div className="space-y-6">
                    {[
                      { step: "01", title: "Apply", desc: "Submit your form online" },
                      { step: "02", title: "Review", desc: "Our team evaluates your skills" },
                      { step: "03", title: "Interview", desc: "Meet the creative leads" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <span className="text-neon-lime font-black opacity-30 text-2xl">{item.step}</span>
                        <div>
                          <h4 className="text-white font-bold text-sm">{item.title}</h4>
                          <p className="text-white/40 text-xs">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CultureSection />
      <CareersCTA />
    </main>
  );
}
