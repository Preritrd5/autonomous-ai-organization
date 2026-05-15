"use client";

import { motion } from "framer-motion";
import { Brain, GitPullRequest, Zap } from "lucide-react";

export function EvolutionGraph() {
  return (
    <div className="w-full h-64 glass relative overflow-hidden flex items-end p-4 gap-2">
      <div className="absolute top-4 left-4 text-xs font-mono text-cyan-400">ORGANIZATION IQ TRAJECTORY</div>
      
      {/* Mock Bar Chart */}
      {[40, 55, 45, 60, 75, 68, 85, 92, 88, 98].map((height, i) => (
        <motion.div 
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${height}%` }}
          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
          className="flex-1 bg-gradient-to-t from-cyan-900 to-cyan-400 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity">
            {120 + height}
          </div>
        </motion.div>
      ))}
      
      {/* Overlay Line */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <motion.path 
          d="M 0,60 L 10,45 L 20,55 L 30,40 L 40,25 L 50,32 L 60,15 L 70,8 L 80,12 L 90,2 L 100,0"
          fill="none"
          stroke="#00ffff"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}

export function EvolutionTracker() {
  const metrics = [
    { label: "Personality Drift", value: "+14%", icon: Brain, color: "magenta" },
    { label: "Decision Quality", value: "94.2%", icon: Zap, color: "amber" },
    { label: "Consensus Speed", value: "1.2s", icon: GitPullRequest, color: "cyan" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric, i) => {
        const Icon = metric.icon;
        return (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + (i * 0.2) }}
            className={`glass p-6 border-b-2 border-${metric.color}-400 group hover:bg-white/5 transition-colors`}
          >
            <div className="flex justify-between items-start mb-4">
              <Icon className={`w-8 h-8 text-${metric.color}-400 group-hover:animate-pulse`} />
              <div className="text-3xl font-bold font-mono text-white">{metric.value}</div>
            </div>
            <div className="text-sm font-mono text-gray-400 tracking-widest uppercase">{metric.label}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
