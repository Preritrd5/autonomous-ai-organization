import { Telescope, Brain } from "lucide-react";

export default function ObservatoryPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black p-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-grow flex flex-col">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
            <Telescope className="w-8 h-8 text-amber-400" />
            Intelligence Observatory
          </h1>
          <p className="text-amber-400 mt-2 font-mono text-sm tracking-widest uppercase">
            Realtime Analytics of the Autonomous Neural Graph
          </p>
        </header>

        <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-8 border-amber-400/30">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-amber-400" />
              COGNITIVE COMPLEXITY
            </h2>
            <div className="w-full h-48 bg-black/50 border border-white/5 rounded-xl flex items-center justify-center">
              <span className="text-amber-400 font-mono text-xs">RADAR CHART RENDERING...</span>
            </div>
          </div>
          
          <div className="glass p-8 border-amber-400/30">
            <h2 className="text-xl font-bold text-white mb-6">CONSENSUS EFFICIENCY</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-2">
                  <span>RESOLUTION SPEED</span>
                  <span>1.4s</span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 w-[85%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-2">
                  <span>CONFLICT FREQUENCY</span>
                  <span>12%</span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-[12%]" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
