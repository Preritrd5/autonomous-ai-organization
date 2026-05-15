import { ReplayController, ReplayTimeline } from "@/components/phase5/ui/ReplayComponents";
import { PlaySquare } from "lucide-react";

export default function ReplayTheaterPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black p-8">
      {/* Cinematic letterboxing */}
      <div className="absolute top-0 left-0 w-full h-16 bg-black z-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-16 bg-black z-30 pointer-events-none" />
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full max-w-6xl mx-auto flex-grow flex flex-col pt-16 pb-16">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
              <PlaySquare className="w-8 h-8 text-cyan-400" />
              Replay Theater
            </h1>
            <p className="text-cyan-400 mt-2 font-mono text-sm tracking-widest uppercase">
              AI Black Box Recorder & Cinematic Timeline
            </p>
          </div>
          <div className="glass px-4 py-2 font-mono text-xs text-red-500 animate-pulse border-red-500/50">
            REC ●
          </div>
        </header>

        <main className="flex-grow flex flex-col justify-end gap-8">
          <div className="w-full h-64 border border-white/10 rounded-2xl bg-black/50 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb')] bg-cover bg-center opacity-20 group-hover:scale-105 transition-transform duration-1000" />
            <div className="text-gray-500 font-mono tracking-widest z-10">3D REPLAY FEED UNAVAILABLE</div>
          </div>
          
          <ReplayTimeline />
          <ReplayController />
        </main>
      </div>
    </div>
  );
}
