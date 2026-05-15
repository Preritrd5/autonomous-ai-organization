"use client";

import { motion } from "framer-motion";
import { Activity, Shield, Zap, Wifi } from "lucide-react";

export default function LiveStatusBar() {
  return (
    <div className="w-full bg-zinc-950/50 border-b border-white/5 backdrop-blur-xl px-6 py-2 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-[10px] font-mono text-cyan-500 tracking-[0.2em] uppercase">System Live</span>
        </div>
        <div className="h-4 w-px bg-white/10" />
        <div className="flex items-center gap-2">
          <Activity className="w-3 h-3 text-white/40" />
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Neural Load: 42%</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-white/40">
          <Shield className="w-3 h-3" />
          <span className="text-[10px] font-mono uppercase tracking-widest">Secure</span>
        </div>
        <div className="flex items-center gap-2 text-cyan-500">
          <Zap className="w-3 h-3" />
          <span className="text-[10px] font-mono uppercase tracking-widest">High Speed</span>
        </div>
        <Wifi className="w-3 h-3 text-white/40" />
      </div>
    </div>
  );
}
