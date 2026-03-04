
import React from "react";
import TermsHero from "@/components/terms/TermsHero";
import TermsContent from "@/components/terms/TermsContent";

export const metadata = {
  title: 'Terms & Conditions | DU Graphics Printers',
  description: 'Read the official terms and conditions for DU Graphics Printers services, including policies related to design, printing, payments, and responsibilities.',
};

export default function TermsPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <TermsHero />
      <TermsContent />
    </main>
  );
}
