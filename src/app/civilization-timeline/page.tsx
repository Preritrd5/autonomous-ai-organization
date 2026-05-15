import { CivilizationTimelineUI } from "@/components/phase5/ui/CivilizationTimelineUI";
import { History } from "lucide-react";

export default function CivilizationTimelinePage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black p-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-magenta-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-grow flex flex-col">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
            <History className="w-8 h-8 text-magenta-400" />
            Civilization Timeline
          </h1>
          <p className="text-magenta-400 mt-2 font-mono text-sm tracking-widest uppercase">
            Evolutionary History of the Autonomous Organization
          </p>
        </header>

        <main className="flex-grow">
          <CivilizationTimelineUI />
        </main>
      </div>
    </div>
  );
}
