"use client";

import { motion } from "framer-motion";

export default function NeuralGraph() {
  return (
    <div className="w-full h-64 relative flex items-center justify-center bg-black/20 rounded-xl overflow-hidden border border-white/5">
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVoNDBWMHptMzkuNSAwVjBIMCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==')] " />
      
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div className="relative">
          {/* Central node */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400 blur-sm shadow-[0_0_20px_#00ffff]" 
          />
          
          {/* Orbiting nodes */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-cyan-400 border border-cyan-300"
              initial={{ x: 0, y: 0 }}
              animate={{ 
                x: Math.round(80 * Math.cos(angle * Math.PI / 180)),
                y: Math.round(80 * Math.sin(angle * Math.PI / 180)),
                opacity: [0.3, 1, 0.3]
              }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
          
          {/* Lines */}
          <svg className="absolute inset-0 w-64 h-64 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <line 
                key={i}
                x1="128" y1="128" 
                x2={Math.round(128 + 80 * Math.cos(angle * Math.PI / 180))} 
                y2={Math.round(128 + 80 * Math.sin(angle * Math.PI / 180))} 
                stroke="#00ffff" 
                strokeWidth="0.5" 
              />
            ))}
          </svg>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-6">
        <h3 className="text-xs font-bold text-white uppercase tracking-widest">Neural Topology</h3>
        <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Status: Stable</p>
      </div>
    </div>
  );
}
