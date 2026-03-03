
import ContactHero from "@/components/contact/ContactHero";
import ContactGrid from "@/components/contact/ContactGrid";
import ContactTrust from "@/components/contact/ContactTrust";

export const metadata = {
  title: 'Contact Us | DU Graphics Printers Lahore',
  description: 'Get in touch with DU Graphics Printers in Lahore. We provide premium printing and design services across Pakistan.',
};

export default function ContactPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-hidden pt-20">
      <ContactHero />
      <ContactGrid />
      <ContactTrust />
    </main>
  );
}
