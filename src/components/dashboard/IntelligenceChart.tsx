"use client";

import { motion } from "framer-motion";

export default function IntelligenceChart() {
  return (
    <div className="glass p-6 h-64 flex flex-col overflow-hidden">
      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">INTELLIGENCE TRENDS</h3>
      <div className="flex-grow relative mt-4 overflow-hidden">
        <svg className="w-full h-full overflow-visible" viewBox="-5 -5 110 50" preserveAspectRatio="none">
          <motion.path
            d="M0 35 L10 32 L20 34 L30 25 L40 28 L50 15 L60 18 L70 10 L80 12 L90 5 L100 8"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00ffff" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-full h-px bg-white/5" />
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-4 text-[9px] text-white/30 font-mono uppercase tracking-widest">
        <span>Epoch 01</span>
        <span>Epoch 12</span>
        <span>Epoch 24</span>
      </div>
    </div>
  );
}
