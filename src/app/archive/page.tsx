import { Database } from "lucide-react";

export default function NeuralArchivePage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden bg-black p-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-grow flex flex-col">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-widest text-white uppercase flex items-center gap-3">
            <Database className="w-8 h-8 text-blue-400" />
            Neural Archive
          </h1>
          <p className="text-blue-400 mt-2 font-mono text-sm tracking-widest uppercase">
            Immutable Storage of Past Reasoning Chains
          </p>
        </header>

        <main className="flex-grow flex items-center justify-center">
          <div className="glass p-12 text-center border-blue-400/50">
            <h2 className="text-2xl font-bold text-white mb-4">ARCHIVE INITIALIZING</h2>
            <p className="text-blue-400 font-mono tracking-widest">CONNECTING TO OMIUM TRACE BACKEND...</p>
          </div>
        </main>
      </div>
    </div>
  );
}
