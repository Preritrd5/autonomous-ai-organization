import DecisionTimeline from "@/components/debate/DecisionTimeline";

export default function TimelinePage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex-grow flex flex-col">
        <header className="px-8 py-6">
          <h1 className="text-3xl font-bold tracking-widest text-white uppercase">Decision Timeline</h1>
          <p className="text-amber-400 mt-2 font-mono text-sm tracking-widest">CINEMATIC REPLAY ENGINE</p>
        </header>

        <main className="flex-grow">
          <DecisionTimeline />
        </main>
      </div>
    </div>
  );
}
