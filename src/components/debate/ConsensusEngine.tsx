"use client";

import { motion } from "framer-motion";
import { agents } from "@/lib/debateEngine";
import { Network, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function ConsensusEngine() {
  const [probabilities, setProbabilities] = useState<Record<string, number>>({});

  useEffect(() => {
    // Mock shifting probabilities over time
    const interval = setInterval(() => {
      const newProbs: Record<string, number> = {};
      let remaining = 100;
      
      agents.forEach((agent, i) => {
        if (i === agents.length - 1) {
          newProbs[agent.id] = remaining;
        } else {
          const alloc = Math.floor(Math.random() * (remaining * 0.5));
          newProbs[agent.id] = alloc;
          remaining -= alloc;
        }
      });
      setProbabilities(newProbs);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col gap-8 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <motion.div 
            key={agent.id}
            layout
            className="glass p-6 relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-1 h-full bg-${agent.color}-400`} />
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-white text-lg">{agent.name}</h3>
                <p className={`text-sm text-${agent.color}-400`}>INFLUENCE WEIGHT</p>
              </div>
              <div className="text-3xl font-mono font-bold text-white">
                {probabilities[agent.id] || 0}%
              </div>
            </div>
            
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full bg-${agent.color}-400`}
                animate={{ width: `${probabilities[agent.id] || 0}%` }}
                transition={{ type: "spring", stiffness: 50 }}
              />
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>CONFIDENCE</span>
              <span className="text-white">{(80 + (Number(agent.id) % 20)).toFixed(1)}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass p-8 flex-grow flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent pointer-events-none" />
        <Network className="w-16 h-16 text-cyan-400 mb-6 animate-pulse" />
        <h2 className="text-3xl font-bold tracking-widest text-white mb-2">PROBABILITY ENGINE</h2>
        <p className="text-gray-400 font-mono tracking-widest uppercase">Calculating convergence vectors...</p>
        
        <div className="w-full max-w-2xl mt-12 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-32 text-right font-mono text-sm text-gray-400">PATH A</div>
            <div className="flex-grow h-4 bg-white/5 rounded-full overflow-hidden">
              <motion.div className="h-full bg-cyan-400" animate={{ width: '78%' }} />
            </div>
            <div className="w-12 font-mono text-sm text-cyan-400">78%</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 text-right font-mono text-sm text-gray-400">PATH B</div>
            <div className="flex-grow h-4 bg-white/5 rounded-full overflow-hidden">
              <motion.div className="h-full bg-magenta-400" animate={{ width: '22%' }} />
            </div>
            <div className="w-12 font-mono text-sm text-magenta-400">22%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
