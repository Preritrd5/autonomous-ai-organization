"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemoStore } from "@/lib/store/demo-store";

export default function OmiumTraceVisualizer() {
  const [traces, setTraces] = useState<{id: number, text: string}[]>([
    { id: 1, text: "[SYSTEM] OMIUM Observability Layer Active." },
    { id: 2, text: "[NETWORK] Neural nodes synced." }
  ]);
  const lastThoughtTime = useDemoStore(state => state.lastThoughtTime);

  useEffect(() => {
    if (lastThoughtTime === 0) return;
    
    const newTrace = {
      id: Date.now(),
      text: `[OMIUM_${Math.random().toString(36).substring(4).toUpperCase()}] TRACE CAPTURED: Council Step Validated.`
    };
    setTraces(prev => [...prev.slice(-3), newTrace]);
  }, [lastThoughtTime]);

  return (
    <div className="fixed top-20 right-6 z-40 pointer-events-none w-64">
      <div className="glass bg-black/40 p-3 border-r-2 border-r-blue-500/50">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-3 h-3 text-blue-400" />
          <span className="text-[10px] font-mono text-gray-400 tracking-widest">OMIUM OBSERVABILITY</span>
        </div>
        
        <div className="space-y-2 h-16 overflow-hidden">
          <AnimatePresence>
            {traces.map(trace => (
              <motion.div
                key={trace.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="text-[9px] font-mono text-blue-300 break-words leading-tight"
              >
                {trace.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
