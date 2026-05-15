"use client";

import { Target, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function MissionPanel() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="glass p-6 h-48 animate-pulse bg-white/5" />;
  return (
    <div className="glass p-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <Target className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Active Mission</h3>
            <p className="text-[10px] text-cyan-500 font-mono tracking-widest mt-0.5">ID: MS-092-ALPHA</p>
          </div>
        </div>
        <button className="text-[10px] text-white/40 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
          Mission Log <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      
      <div className="bg-white/5 border border-white/5 rounded-xl p-4">
        <h4 className="text-xs font-bold text-white mb-2">Operation: Synthetic Expansion</h4>
        <p className="text-[11px] text-white/60 leading-relaxed max-w-xl">
          Coordinating multi-agent consensus on the deployment of distributed neural nodes across the Lunar gateway. Current variance within acceptable limits.
        </p>
        <div className="mt-4 flex gap-2">
          <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-[9px] font-bold rounded uppercase tracking-tighter">In Progress</span>
          <span className="px-2 py-1 bg-white/5 text-white/40 text-[9px] font-bold rounded uppercase tracking-tighter">Priority: High</span>
        </div>
      </div>
    </div>
  );
}
