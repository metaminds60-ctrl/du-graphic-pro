
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";

export default function AboutPage() {
  return (
    <main className="pt-20">
      <div className="py-24 px-6 text-center">
        <span className="text-neon-lime font-bold tracking-[0.3em] uppercase text-sm mb-6 block">The Agency</span>
        <h1 className="text-[clamp(3.5rem,8vw,6rem)] font-headline font-extrabold leading-[0.9] tracking-tighter text-white">
          Beyond <span className="text-gradient">Boundaries</span>
        </h1>
      </div>
      <AboutSection />
      <StatsSection />
    </main>
  );
}
