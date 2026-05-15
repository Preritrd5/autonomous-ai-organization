"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Play, Square, FastForward, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DemoController() {
  const [isOpen, setIsOpen] = useState(false);
  const [demoState, setDemoState] = useState("IDLE");
  const router = useRouter();

  const runDemoSequence = async () => {
    setDemoState("LAUNCHING");
    router.push("/dashboard");
    
    // Simulate flow
    await new Promise(r => setTimeout(r, 3000));
    setDemoState("AI_ACTIVATION");
    router.push("/debate");
    
    await new Promise(r => setTimeout(r, 4000));
    setDemoState("CONFLICT");
    router.push("/conflict");
    
    await new Promise(r => setTimeout(r, 3000));
    setDemoState("CONSENSUS");
    router.push("/consensus");
    
    await new Promise(r => setTimeout(r, 3000));
    setDemoState("REPLAY");
    router.push("/memory-galaxy");
    
    await new Promise(r => setTimeout(r, 3000));
    setDemoState("IDLE");
  };

  return (
    <div className="fixed bottom-6 left-6 z-[90]">
      <motion.div 
        layout
        className={`glass overflow-hidden flex flex-col ${isOpen ? 'p-4 w-64' : 'p-2 w-12 cursor-pointer items-center justify-center'}`}
        onClick={() => !isOpen && setIsOpen(true)}
      >
        <AnimatePresence>
          {!isOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ChevronRight className="w-6 h-6 text-cyan-400" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }}
              className="w-full flex flex-col gap-4"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-cyan-400 tracking-widest">CINEMATIC DEMO</span>
                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="text-gray-500 hover:text-white">✕</button>
              </div>
              
              <div className="text-[10px] font-mono text-gray-400 uppercase bg-black/50 p-2 rounded border border-white/5">
                STATUS: <span className={demoState !== "IDLE" ? "text-cyan-400 animate-pulse" : ""}>{demoState}</span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={runDemoSequence}
                  disabled={demoState !== "IDLE"}
                  className="flex-1 bg-cyan-400 text-black font-bold text-xs py-2 rounded shadow-[0_0_10px_#00ffff] hover:bg-cyan-300 disabled:opacity-50 transition-colors flex justify-center items-center gap-1"
                >
                  <Play className="w-3 h-3" /> START
                </button>
                <button 
                  onClick={() => setDemoState("IDLE")}
                  disabled={demoState === "IDLE"}
                  className="flex-none bg-red-500/20 text-red-500 border border-red-500/50 text-xs p-2 rounded hover:bg-red-500/40 disabled:opacity-50 transition-colors"
                >
                  <Square className="w-3 h-3" />
                </button>
                <button className="flex-none bg-white/5 text-gray-400 border border-white/10 text-xs p-2 rounded hover:text-white transition-colors">
                  <FastForward className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
