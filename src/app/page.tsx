import HeroSection from "@/components/HeroSection";
import AuditForm from "@/components/AuditForm";
import InteractiveGridBackground from "@/components/InteractiveGridBackground";

export default function Home() {
  return (
    <InteractiveGridBackground
      gridSize={50}
      darkGridColor="rgba(255,255,255,0.06)"
      darkEffectColor="rgba(16, 185, 129, 0.55)"
      trailLength={4}
      idleSpeed={0.15}
      glow
      glowRadius={28}
      fadeIntensity={30}
      idleRandomCount={3}
      className="bg-zinc-950"
    >
      <main className="relative min-h-screen">
        <HeroSection />
        <AuditForm />
      </main>
    </InteractiveGridBackground>
  );
}
