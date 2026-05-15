import ConflictHeatmap from "@/components/debate/ConflictHeatmap";

export default function ConflictPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex-grow flex flex-col">
        <header className="px-8 py-6">
          <h1 className="text-3xl font-bold tracking-widest text-white uppercase">Conflict Resolution Center</h1>
          <p className="text-red-500 mt-2 font-mono text-sm tracking-widest">CONTRADICTORY REASONING DETECTED</p>
        </header>

        <main className="flex-grow">
          <ConflictHeatmap />
        </main>
      </div>
    </div>
  );
}
