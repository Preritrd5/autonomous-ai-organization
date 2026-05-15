import { EvolutionGraph, EvolutionTracker } from "@/components/phase5/ui/EvolutionComponents";
import { TrendingUp } from "lucide-react";

export default function EvolutionChamberPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black p-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-grow flex flex-col">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-teal-400" />
            Evolution Chamber
          </h1>
          <p className="text-teal-400 mt-2 font-mono text-sm tracking-widest uppercase">
            Autonomic Intelligence Growth & Adaptation
          </p>
        </header>

        <main className="flex-grow flex flex-col gap-12">
          <section>
            <h2 className="text-xl font-bold tracking-widest text-white mb-6">INTELLIGENCE VELOCITY</h2>
            <EvolutionGraph />
          </section>
          
          <section>
            <h2 className="text-xl font-bold tracking-widest text-white mb-6">ADAPTATION METRICS</h2>
            <EvolutionTracker />
          </section>
        </main>
      </div>
    </div>
  );
}
