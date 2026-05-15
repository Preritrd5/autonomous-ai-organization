"use client";

import { motion } from "framer-motion";

export default function HolographicMetricCard({ title, value }: { title: string, value: string }) {
  return (
    <div className="glass p-6 relative overflow-hidden group">
      <div className="absolute -right-4 -top-4 w-20 h-20 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />
      <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">{title}</h3>
      <div className="text-3xl font-bold text-white tracking-tighter">
        {value}
      </div>
      <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-cyan-500 shadow-[0_0_10px_#00ffff]"
          initial={{ width: 0 }}
          animate={{ width: "70%" }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </div>
    </div>
  );
}
