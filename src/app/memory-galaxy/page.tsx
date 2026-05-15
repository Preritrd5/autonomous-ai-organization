import MemoryGalaxyScene from "@/components/phase5/3d/MemoryGalaxyScene";
import { Sparkles } from "lucide-react";

export default function MemoryGalaxyPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black">
      <MemoryGalaxyScene />
      
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />
      
      <div className="relative z-20 p-8 pointer-events-none">
        <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          Memory Galaxy
        </h1>
        <p className="text-cyan-400 mt-2 font-mono text-sm tracking-widest uppercase">
          Autonomous AI Civilization Knowledge Graph
        </p>
      </div>

      {/* Floating Holographic Legend */}
      <div className="absolute bottom-8 right-8 z-20 glass p-6 pointer-events-auto">
        <h3 className="text-xs font-mono text-gray-400 tracking-widest mb-4">GALAXY LEGEND</h3>
        <ul className="space-y-3">
          <li className="flex items-center gap-3 text-sm text-white">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00ffff]" />
            Agent Memories
          </li>
          <li className="flex items-center gap-3 text-sm text-white">
            <span className="w-2 h-2 rounded-full bg-magenta-400 shadow-[0_0_8px_#ff00ff]" />
            Neural Constellations
          </li>
          <li className="flex items-center gap-3 text-sm text-white">
            <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#ffffff]" />
            Mission Cores
          </li>
        </ul>
      </div>
    </div>
  );
}
