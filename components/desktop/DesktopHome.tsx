import { MagneticButton } from "@/components/ui/MagneticButton";
import { PumpTicker } from "@/components/ui/PumpTicker";
import { Navbar } from "@/components/ui/Navbar";
import { ArrowRight, Zap } from "lucide-react";

export const DesktopHome = () => {
  return (
    <main className="relative min-h-screen bg-background flex flex-col items-center overflow-x-hidden">
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Ticker Layer */}
        <div className="absolute inset-0 z-0">
          <PumpTicker />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto space-y-8 mt-20">

          {/* Pre-header */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md animate-fade-in-up md:animate-delay-100">
            <div className="w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_10px_#00F0FF]" />
            <span className="text-xs font-mono text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-sm">V1.0 ALPHA</span>
            <span className="text-xs text-muted-foreground">LIVE ON BASE</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 animate-fade-in-up md:animate-delay-200">
            Stack Plates.<br />
            <span className="text-stroke-white text-transparent">Rack Cash.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground py-4 max-w-xl font-body font-light animate-fade-in-up md:animate-delay-300">
            The first <span className="text-white font-medium">social prediction market</span> for fitness.
            Bet on your gains. Monetize your discipline.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 animate-fade-in-up md:animate-delay-400">
            <MagneticButton variant="primary" strength={0.3} className="border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/10">
              Start Challenge <Zap className="w-4 h-4 ml-2" />
            </MagneticButton>
            <MagneticButton variant="outline" strength={0.2}>
              Explore Feed <ArrowRight className="w-4 h-4 ml-2" />
            </MagneticButton>
          </div>
        </div>

        {/* Footer / Stats */}
        <div className="absolute bottom-12 w-full px-8 flex justify-between items-end text-xs font-mono text-muted-foreground opacity-50 z-20">
          <div className="hidden md:block">
            SECURED BY<br />
            <span className="text-white">BASE L2</span>
          </div>
          <div className="flex gap-8">
            <div>
              <span className="block text-brand-acid text-lg font-display">$142,039</span>
              TVL LOCKED
            </div>
            <div>
              <span className="block text-white text-lg font-display">2,401</span>
              CHALLENGES
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
