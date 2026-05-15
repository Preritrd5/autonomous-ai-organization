"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useDebateEngine, agents } from "@/lib/debateEngine";
import { ShieldAlert, CheckCircle2, Brain, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function DebateArena() {
  const { thoughts, consensus, conflictLevel, isActive, startMission } = useDebateEngine();
  const [missionInput, setMissionInput] = useState("Analyze the impact of a potential 20% stock market correction on our expansion plans.");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thoughts]);

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-6 p-6">
      {/* Agents Column */}
      <div className="w-full lg:w-1/4 space-y-4 flex flex-col">
        <h2 className="text-xl font-bold tracking-widest text-cyan-400 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5" /> ACTIVE AGENTS
        </h2>
        {agents.map(agent => {
          const isSpeaking = thoughts[thoughts.length - 1]?.agentId === agent.id;
          return (
            <motion.div 
              key={agent.id}
              className={`glass p-4 transition-all duration-500 ${isSpeaking ? `glow-ring-${agent.color} scale-105` : 'opacity-70'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-${agent.color}-400/20 flex items-center justify-center border border-${agent.color}-400/50`}>
                  <div className={`w-3 h-3 rounded-full bg-${agent.color}-400 ${isSpeaking ? 'animate-ping' : ''}`} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{agent.name}</h3>
                  <p className={`text-xs text-${agent.color}-400`}>{agent.role}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Conversation Stream */}
      <div className="w-full lg:w-2/4 glass p-6 flex flex-col h-[70vh] overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-6 z-20">
          <h2 className="text-xl font-bold tracking-widest text-white">LIVE REASONING STREAM</h2>
          <div className="flex gap-2">
            <input 
              suppressHydrationWarning
              type="text" 
              value={missionInput}
              onChange={(e) => setMissionInput(e.target.value)}
              placeholder="Enter mission..."
              className="bg-black/50 border border-white/10 rounded px-3 py-1 text-xs text-white w-64 focus:outline-none focus:border-cyan-400"
            />
            <button 
              suppressHydrationWarning
              onClick={() => startMission(missionInput)}
              disabled={isActive}
              className={`p-2 rounded ${isActive ? 'bg-gray-700 cursor-not-allowed' : 'bg-cyan-500 hover:bg-cyan-400 text-black'} transition-colors`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex-grow overflow-y-auto pr-4 space-y-6 pb-20 scrollbar-hide z-0">
          <AnimatePresence>
            {thoughts.map((thought) => {
              const agent = agents.find(a => a.id === thought.agentId)!;
              return (
                <motion.div
                  key={thought.id}
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  className={`flex flex-col ${thought.isConflict ? 'border-l-2 border-red-500 pl-4' : 'border-l-2 border-cyan-500/30 pl-4'}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold text-${agent.color}-400 uppercase tracking-wider`}>
                      {agent.name}
                    </span>
                    {thought.isConflict && <ShieldAlert className="w-3 h-3 text-red-500" />}
                  </div>
                  <div className={`text-lg font-medium leading-relaxed ${thought.isConflict ? 'text-red-100' : 'text-gray-200'}`}>
                    &quot;{thought.text}&quot;
                  </div>
                  <div className="mt-2 text-xs text-gray-500 font-mono">
                    CONFIDENCE: {thought.confidence}% • {(new Date(thought.timestamp)).toISOString().split('T')[1].slice(0,-1)}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Metrics Column */}
      <div className="w-full lg:w-1/4 space-y-6">
        <div className="glass p-6 relative overflow-hidden">
          <div className={`absolute inset-0 opacity-10 transition-colors duration-1000 ${conflictLevel > 50 ? 'bg-red-500' : 'bg-cyan-500'}`} />
          <h3 className="text-sm text-gray-400 font-bold tracking-wider mb-2">CONFLICT LEVEL</h3>
          <div className="text-5xl font-bold font-mono tracking-tighter">
            {Math.round(conflictLevel)}%
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full mt-4 overflow-hidden">
            <motion.div 
              className="h-full bg-red-500"
              animate={{ width: `${conflictLevel}%` }}
              transition={{ type: 'spring' }}
            />
          </div>
        </div>

        <div className="glass p-6 relative overflow-hidden">
          <h3 className="text-sm text-gray-400 font-bold tracking-wider mb-2">CONSENSUS</h3>
          <div className="text-5xl font-bold font-mono tracking-tighter text-cyan-400">
            {Math.round(consensus)}%
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full mt-4 overflow-hidden">
            <motion.div 
              className="h-full bg-cyan-400"
              animate={{ width: `${consensus}%` }}
              transition={{ type: 'spring' }}
            />
          </div>
        </div>
        
        {!isActive && consensus === 100 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-6 border-cyan-400 glow-ring-cyan text-center"
          >
            <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto mb-2" />
            <h3 className="font-bold text-xl text-white">DECISION REACHED</h3>
            <p className="text-sm text-cyan-200 mt-2">Mission parameters approved.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
