
import ContactCTA from "@/components/ContactCTA";

export default function ContactPage() {
  return (
    <main className="pt-20">
      <div className="py-24 px-6 text-center">
        <span className="text-neon-lime font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Get In Touch</span>
        <h1 className="text-[clamp(3.5rem,8vw,6rem)] font-headline font-extrabold leading-[0.9] tracking-tighter text-white">
          Start Your <span className="text-gradient">Legacy</span>
        </h1>
      </div>
      <ContactCTA />
    </main>
  );
}
