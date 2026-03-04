
import React from "react";
import PrivacyHero from "@/components/privacy/PrivacyHero";
import PrivacyContent from "@/components/privacy/PrivacyContent";

export const metadata = {
  title: 'Privacy Policy | DU Graphics Printers',
  description: 'Read the Privacy Policy of DU Graphics Printers to understand how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <PrivacyHero />
      <PrivacyContent />
    </main>
  );
}
