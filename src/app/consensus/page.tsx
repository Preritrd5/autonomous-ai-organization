import ConsensusEngine from "@/components/debate/ConsensusEngine";

export default function ConsensusPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex-grow flex flex-col">
        <header className="px-8 py-6">
          <h1 className="text-3xl font-bold tracking-widest text-white uppercase">Consensus Engine</h1>
          <p className="text-purple-400 mt-2 font-mono text-sm tracking-widest">REALTIME DECISION CONVERGENCE</p>
        </header>

        <main className="flex-grow">
          <ConsensusEngine />
        </main>
      </div>
    </div>
  );
}
