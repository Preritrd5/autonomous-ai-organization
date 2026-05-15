"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Send, Sparkles, Zap, Target } from "lucide-react";
import { useDebateEngine } from "@/lib/debateEngine";

export default function MissionControl() {
  const [objective, setObjective] = useState("");
  const { startMission, isActive } = useDebateEngine();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="glass p-8 h-[300px] animate-pulse bg-white/5" />;

  const handleInitialize = async () => {
    if (!objective.trim()) return;
    await startMission(objective);
    setObjective("");
  };

  const quickTasks = [
    "Synthesize Startup Idea",
    "Optimize Mars Colony",
    "Solve Carbon Capture",
    "Neural Policy Draft"
  ];

  return (
    <div className="glass p-8 relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.2)]">
          <Target className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-widest uppercase">Command Center</h2>
          <p className="text-xs text-cyan-500/60 font-mono uppercase tracking-[0.2em] mt-1">Direct Neural Input Interface</p>
        </div>
      </div>

      <div className="relative group">
        <input 
          type="text"
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
          placeholder="ENTER MISSION OBJECTIVE (e.g. Generate a Fintech Startup Idea)"
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.07] transition-all duration-300 font-mono text-sm tracking-widest uppercase shadow-inner"
        />
        <button 
          onClick={handleInitialize}
          disabled={isActive}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-700 text-black rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] group-hover:scale-105 active:scale-95"
        >
          {isActive ? (
            <Zap className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-2 mb-4 text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">
          <Sparkles className="w-3 h-3" />
          Quick Initialization Protocols
        </div>
        <div className="grid grid-cols-2 gap-3">
          {quickTasks.map((task) => (
            <button 
              key={task}
              onClick={() => setObjective(task)}
              className="text-left px-4 py-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 text-[10px] text-white/60 font-mono uppercase tracking-widest group"
            >
              <span className="group-hover:text-cyan-400 transition-colors">/ {task}</span>
            </button>
          ))}
        </div>
      </div>

      {isActive && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center z-50 rounded-2xl border border-cyan-500/30"
        >
          <div className="relative w-20 h-20 mb-6">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-cyan-500/20 rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 border-2 border-dashed border-cyan-500/40 rounded-full"
            />
            <Zap className="absolute inset-0 m-auto w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
          <p className="text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase animate-pulse">Initializing Neural Consensus...</p>
        </motion.div>
      )}
    </div>
  );
}
