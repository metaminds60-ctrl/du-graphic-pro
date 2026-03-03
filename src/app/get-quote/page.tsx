
import React from "react";
import QuoteHero from "@/components/quote/QuoteHero";
import QuoteForm from "@/components/quote/QuoteForm";
import TrustPanel from "@/components/quote/TrustPanel";
import WhyQuote from "@/components/quote/WhyQuote";
import WhatsAppCTA from "@/components/quote/WhatsAppCTA";

export const metadata = {
  title: 'Request a Custom Quote | DU Graphics Printers',
  description: 'Get a tailored quote for your design, printing, or manufacturing project from Pakistan’s premium partner.',
};

export default function GetQuotePage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <QuoteHero />
      
      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Form Section */}
            <div className="lg:col-span-8">
              <div className="glass-card p-8 md:p-12 rounded-[3rem] border-white/5 relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-neon-lime/10 to-electric-cyan/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">Project Details</h2>
                  <p className="text-white/40">Provide as much detail as possible for a highly accurate estimation.</p>
                </div>
                <QuoteForm />
              </div>
              <div className="mt-8">
                <WhatsAppCTA />
              </div>
            </div>

            {/* Side Trust Panel */}
            <div className="lg:col-span-4 sticky top-32">
              <TrustPanel />
            </div>
          </div>
        </div>
      </section>

      <WhyQuote />
    </main>
  );
}
