"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const activities = [
  "Nexus-7 initiated sub-routine 402.",
  "Oracle updated consensus threshold to 82%.",
  "Aegis detected anomalous pattern in node 12.",
  "Cipher encrypted causal chain [TRACE_829].",
  "Mission 'Lunar Base' initialized by system.",
  "Conflict resolved between Nexus and Cipher.",
];

export default function ActivityFeed() {
  const [items, setItems] = useState(activities.slice(0, 4));

  useEffect(() => {
    const interval = setInterval(() => {
      const next = activities[Math.floor(Math.random() * activities.length)];
      setItems(prev => [next, ...prev.slice(0, 3)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass p-6 h-64 flex flex-col">
      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">LIVE ACTIVITY FEED</h3>
      <div className="flex-grow space-y-4 overflow-hidden">
        <AnimatePresence initial={false}>
          {items.map((item, i) => (
            <motion.div
              key={`${item}-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-start gap-3"
            >
              <div className="w-1 h-4 bg-cyan-500 mt-0.5 rounded-full" />
              <p className="text-[11px] text-white/70 font-mono leading-tight">{item}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
