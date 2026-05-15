"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Activity, AlertTriangle } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ConflictHeatmap() {
  const shockwaveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shockwaveRef.current) {
      const tl = gsap.timeline({ repeat: -1 });
      tl.to(shockwaveRef.current, {
        scale: 4,
        opacity: 0,
        duration: 2,
        ease: "expo.out",
        stagger: 0.5
      });
    }
  }, []);

  return (
    <div className="w-full h-full p-8 flex flex-col gap-8 lg:flex-row relative overflow-hidden">
      {/* Neural Shockwave Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div ref={shockwaveRef} className="w-[500px] h-[500px] border-4 border-red-500 rounded-full opacity-50" />
        <div ref={shockwaveRef} className="w-[500px] h-[500px] border-2 border-red-400 rounded-full opacity-30" />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col gap-6 relative z-10">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="glass p-8 border-red-500/50 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />
          <h2 className="text-xl font-bold tracking-widest text-red-500 flex items-center gap-2 mb-6">
            <ShieldAlert className="w-6 h-6" />
            ACTIVE CONFLICT
          </h2>
          
          <div className="space-y-4">
            <div className="glass bg-black/50 p-4 border-l-4 border-l-cyan-400">
              <span className="text-xs font-mono text-cyan-400 block mb-1">CEO AGENT (AGGRESSIVE GROWTH)</span>
              <p className="text-white">"We must launch the product without further delays. Revenue depends on it."</p>
            </div>
            
            <div className="flex justify-center my-2">
              <div className="glass px-4 py-1 text-red-500 text-xs font-mono font-bold">VS</div>
            </div>

            <div className="glass bg-black/50 p-4 border-l-4 border-l-red-500">
              <span className="text-xs font-mono text-red-500 block mb-1">SECURITY AGENT (PARANOID)</span>
              <p className="text-white">"Launching now introduces catastrophic data privacy risks. We are not compliant."</p>
            </div>
          </div>
        </motion.div>

        <div className="glass p-6">
          <h3 className="text-sm font-mono text-gray-400 mb-4">RESOLUTION VECTORS</h3>
          <div className="space-y-3">
            <div className="w-full bg-white/5 rounded p-3 flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors">
              <span className="text-sm text-white">Delay launch by 2 weeks for audit</span>
              <span className="text-cyan-400 font-mono text-xs">PROBABILITY: 42%</span>
            </div>
            <div className="w-full bg-white/5 rounded p-3 flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors">
              <span className="text-sm text-white">Launch Private Beta (Restricted)</span>
              <span className="text-cyan-400 font-mono text-xs">PROBABILITY: 58%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 glass p-8 flex flex-col items-center justify-center relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent pointer-events-none" />
        
        <AlertTriangle className="w-20 h-20 text-red-500 mb-6 animate-pulse" />
        <h2 className="text-3xl font-bold tracking-widest text-white mb-2 text-center">CONTRADICTORY REASONING DETECTED</h2>
        <p className="text-red-400 font-mono tracking-widest uppercase">RISK SEVERITY: CRITICAL</p>

        <div className="mt-12 w-full max-w-sm space-y-4">
          <div className="flex justify-between text-xs font-mono text-gray-400">
            <span>SYSTEM STABILITY</span>
            <span>45%</span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div className="h-full bg-red-500" initial={{ width: "100%" }} animate={{ width: '45%' }} transition={{ duration: 1, delay: 0.5 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

