"use client";

import { useEffect, useState } from "react";
import { useDemoStore, DemoStep } from "@/lib/store/demo-store";
import NeuralPulse from "@/components/animated/NeuralPulse";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Cpu, ShieldAlert, CheckCircle2, Play, ChevronRight } from "lucide-react";
import Link from "next/link";

// Import existing components that will be reused in the presentation
import MissionControl from "@/components/dashboard/MissionControl";
import ConflictHeatmap from "@/components/debate/ConflictHeatmap";
import DebateArena from "@/components/debate/DebateArena";
import MemoryGalaxyScene from "@/components/phase5/3d/MemoryGalaxyScene";
import { useDebateEngine } from "@/lib/debateEngine";

export default function PresentationLayout() {
  const { currentStep, nextStep, setStep, userInput, setUserInput } = useDemoStore();
  const { thoughts, consensus, conflictLevel, isActive, startMission } = useDebateEngine();
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Auto-progression logic for certain steps
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (currentStep === "BOOT") {
      timer = setTimeout(() => nextStep(), 6000);
    } else if (currentStep === "MISSION_INTRO") {
      timer = setTimeout(() => nextStep(), 5000);
    } else if (currentStep === "ACTIVATION") {
      timer = setTimeout(() => nextStep(), 4000);
    } else if (currentStep === "RECOVERY") {
      timer = setTimeout(() => nextStep(), 5000);
    }
    
    // NEW: Real-time autonomous progression
    if (currentStep === "DEBATE") {
      if (conflictLevel > 60) {
        setStep("CONFLICT");
      } else if (!isActive && consensus === 100 && thoughts.length > 0) {
        timer = setTimeout(() => setStep("STRATEGY"), 3000);
      }
    }
    
    return () => clearTimeout(timer);
  }, [currentStep, nextStep, setStep, conflictLevel, consensus, isActive, thoughts.length]);

  const renderStep = () => {
    switch (currentStep) {
      case "BOOT":
        return <NeuralPulse />;
      
      case "MISSION_INTRO":
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center p-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter"
            >
              &quot;What if autonomous AI organizations could <span className="text-cyan-400">think, debate, and evolve</span> like real civilizations?&quot;
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-gray-500 font-mono text-sm tracking-widest uppercase"
            >
              MISSION PARAMETERS INITIALIZING
            </motion.div>
          </div>
        );

      case "USER_INPUT":
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-black p-6">
            <div className="glass p-12 max-w-2xl w-full border-cyan-500/30">
              <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Define Civilization Purpose</h2>
              <p className="text-gray-400 mb-8">Enter a core mission for the AI civilization to architect.</p>
              
              <div className="relative group">
                <input 
                  type="text" 
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="e.g. Build a startup idea for students..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/20 outline-none focus:border-cyan-500 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && nextStep()}
                />
                <button 
                  onClick={() => {
                    startMission(userInput);
                    nextStep();
                  }}
                  className="absolute right-2 top-2 p-2 bg-cyan-500 rounded-md text-black hover:bg-cyan-400 transition-colors"
                >
                  <ChevronRight />
                </button>
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {["Colonize Mars", "Global Carbon Credit System", "AI Venture Studio"].map(suggestion => (
                  <button 
                    key={suggestion}
                    onClick={() => setUserInput(suggestion)}
                    className="text-[10px] font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/40 hover:text-cyan-400 hover:border-cyan-400/50 transition-all whitespace-nowrap"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "ACTIVATION":
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center p-10">
             <div className="relative">
                <Cpu className="w-32 h-32 text-cyan-400 mb-8 animate-pulse" />
                <motion.div 
                  className="absolute inset-0 border-2 border-cyan-500 rounded-full"
                  animate={{ scale: [1, 2], opacity: [1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
             </div>
             <h2 className="text-3xl font-bold text-white uppercase tracking-[0.4em]">Agents Awakening</h2>
             <p className="text-cyan-500/50 font-mono mt-4">HOLOGRAPHIC MATERIALIZATION IN PROGRESS</p>
          </div>
        );

      case "DEBATE":
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <header className="p-6 border-b border-white/5 flex justify-between items-center bg-black/50 backdrop-blur-md sticky top-0 z-20">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
                <h2 className="font-bold text-white uppercase tracking-widest">Live Civilization Debate</h2>
              </div>
              <button 
                onClick={nextStep}
                className="px-4 py-2 bg-red-500/20 text-red-500 border border-red-500/50 text-xs font-bold rounded hover:bg-red-500 hover:text-white transition-all"
              >
                TRIGGER CONFLICT
              </button>
            </header>
            <div className="flex-grow p-6">
              <DebateArena />
            </div>
          </div>
        );

      case "CONFLICT":
        return (
          <div className="flex flex-col min-h-screen bg-red-950/20 transition-colors duration-1000">
             <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div 
                   initial={{ opacity: 0, scale: 0 }}
                   animate={{ opacity: [0, 1, 0], scale: [0, 2] }}
                   transition={{ duration: 1 }}
                   className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-red-600/30 rounded-full blur-[120px]"
                />
             </div>
             <header className="p-6 border-b border-red-500/20 flex justify-between items-center bg-black/50 backdrop-blur-md sticky top-0 z-20">
              <div className="flex items-center gap-4">
                <ShieldAlert className="w-5 h-5 text-red-500 animate-bounce" />
                <h2 className="font-bold text-red-500 uppercase tracking-widest">Critical Reasoning Conflict</h2>
              </div>
              <button 
                onClick={nextStep}
                className="px-4 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 text-xs font-bold rounded hover:bg-cyan-500 hover:text-black transition-all"
              >
                AUTONOMOUS RECOVERY
              </button>
            </header>
            <div className="flex-grow p-6 relative z-10">
              <ConflictHeatmap />
            </div>
          </div>
        );

      case "RECOVERY":
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center p-10">
             <div className="relative">
                <CheckCircle2 className="w-32 h-32 text-cyan-400 mb-8" />
                <motion.div 
                  className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
             </div>
             <h2 className="text-3xl font-bold text-white uppercase tracking-[0.4em]">Autonomous Recovery</h2>
             <p className="text-cyan-500 font-mono mt-4">REPAIRING REASONING CHAINS... 100%</p>
             <p className="text-gray-500 mt-2 text-sm">RE-ESTABLISHING MISSION CONSENSUS</p>
          </div>
        );

      case "STRATEGY":
        return (
          <div className="flex flex-col min-h-screen bg-black p-10 items-center justify-center">
            <div className="max-w-4xl w-full">
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-10 border-cyan-500/50"
               >
                  <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter uppercase">Final Strategy Output</h1>
                  <div className="h-1 w-20 bg-cyan-500 mb-8" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    <div>
                      <h3 className="text-cyan-400 font-mono text-xs uppercase mb-4 tracking-[0.2em]">01. DEBATE OUTCOME</h3>
                      <p className="text-white/80 leading-relaxed italic">
                        &quot;{thoughts[thoughts.length - 1]?.text || "Consensus finalized."}&quot;
                      </p>
                    </div>
                    <div>
                      <h3 className="text-cyan-400 font-mono text-xs uppercase mb-4 tracking-[0.2em]">02. MISSION STATUS</h3>
                      <p className="text-white/80 leading-relaxed">
                        The Sovereign Council has reached 100% consensus. 
                        The mission parameters for &quot;{userInput}&quot; are now being archived in the Memory Galaxy.
                      </p>
                    </div>
                  </div>

                  <div className="mt-12 flex justify-center">
                    <button 
                      onClick={nextStep}
                      className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-cyan-400 transition-all flex items-center gap-3"
                    >
                      VIEW MEMORY GALAXY <BrainCircuit className="w-5 h-5" />
                    </button>
                  </div>
               </motion.div>
            </div>
          </div>
        );

      case "GALAXY_REPLAY":
        return (
          <div className="flex flex-col min-h-screen bg-black overflow-hidden relative">
            <div className="absolute inset-0 z-0">
               <MemoryGalaxyScene />
            </div>
            
            <div className="relative z-10 flex flex-col items-center justify-center flex-grow p-10 text-center">
               <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
               >
                 <BrainCircuit className="w-24 h-24 text-cyan-400 mb-8 mx-auto" />
                 <h1 className="text-6xl font-bold text-white mb-6 tracking-tighter uppercase">Memory Galaxy</h1>
                 <p className="text-xl text-gray-400 max-w-2xl mb-12">
                   Every thought. Every decision. Every evolution. 
                   Stored forever in the neural fabric of Autonomous AI Organization.
                 </p>
                 
                 <div className="flex gap-6 justify-center">
                    <Link href="/">
                      <button className="px-8 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all">
                        EXIT DEMO
                      </button>
                    </Link>
                    <button 
                      onClick={() => setStep("BOOT")}
                      className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-all"
                    >
                      RESTART JOURNEY
                    </button>
                 </div>
               </motion.div>
            </div>

            <div className="absolute bottom-10 left-10 text-[10px] font-mono text-white/30 tracking-[0.5em] uppercase">
              End of Presentation // Future of Work v.0.1
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8 }}
          className="min-h-screen"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      {/* Manual Control HUD (Hidden by default, visible on hover) */}
      <div className="fixed bottom-6 right-6 z-50 opacity-0 hover:opacity-100 transition-opacity">
        <div className="glass p-2 flex gap-2 rounded-full border-white/10 bg-black/40 backdrop-blur-xl">
           <button 
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`p-2 rounded-full ${isAutoPlaying ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/40'}`}
           >
             <Play className="w-4 h-4" />
           </button>
           <div className="flex gap-1 px-2 items-center">
             {(["BOOT", "MISSION_INTRO", "USER_INPUT", "ACTIVATION", "DEBATE", "CONFLICT", "RECOVERY", "STRATEGY", "GALAXY_REPLAY"] as DemoStep[]).map((s, i) => (
               <button 
                key={s}
                onClick={() => setStep(s)}
                className={`w-2 h-2 rounded-full transition-all ${currentStep === s ? 'bg-cyan-400 w-4' : 'bg-white/20'}`}
                title={s}
               />
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
