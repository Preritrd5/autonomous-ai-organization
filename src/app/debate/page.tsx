import DebateArena from "@/components/debate/DebateArena";

export default function DebateChamberPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black">
      {/* Background ambient light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex-grow flex flex-col">
        <header className="px-8 py-6">
          <h1 className="text-3xl font-bold tracking-widest text-white uppercase">Debate Chamber</h1>
          <p className="text-cyan-400 mt-2 font-mono text-sm tracking-widest">MISSION: LAUNCH STUDENT AI STARTUP</p>
        </header>

        <main className="flex-grow">
          <DebateArena />
        </main>
      </div>
    </div>
  );
}
