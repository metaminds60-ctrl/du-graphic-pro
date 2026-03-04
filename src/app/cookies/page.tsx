
import React from "react";
import CookiesHero from "@/components/cookies/CookiesHero";
import CookiesContent from "@/components/cookies/CookiesContent";

export const metadata = {
  title: 'Cookies Policy | DU Graphics Printers',
  description: 'Read the Cookies Policy of DU Graphics Printers to understand how cookies and tracking technologies are used on our website.',
};

export default function CookiesPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <CookiesHero />
      <CookiesContent />
    </main>
  );
}
