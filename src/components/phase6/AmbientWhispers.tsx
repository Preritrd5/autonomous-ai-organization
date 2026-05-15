"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const whispers = [
  "Recalculating mission trajectory...",
  "Consensus variance detected at node 4.",
  "Security agent memory buffer flushed.",
  "Analyzing parallel decision matrices.",
  "Optimizing neural pathway latency.",
  "Strategic pivot probability: 14%",
];

export default function AmbientWhispers() {
  const [activeWhispers, setActiveWhispers] = useState<{id: number, text: string, x: number, y: number}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        const newWhisper = {
          id: Date.now(),
          text: whispers[Math.floor(Math.random() * whispers.length)],
          x: Math.random() * 80 + 10, // 10% to 90% vw
          y: Math.random() * 80 + 10, // 10% to 90% vh
        };
        setActiveWhispers(prev => [...prev.slice(-4), newWhisper]);
        
        // Auto remove after 5s
        setTimeout(() => {
          setActiveWhispers(prev => prev.filter(w => w.id !== newWhisper.id));
        }, 5000);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence>
        {activeWhispers.map(whisper => (
          <motion.div
            key={whisper.id}
            initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: 0.3, scale: 1, filter: "blur(1px)" }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
            transition={{ duration: 2 }}
            className="absolute text-[10px] font-mono text-cyan-400 whitespace-nowrap tracking-widest"
            style={{ left: `${whisper.x}vw`, top: `${whisper.y}vh` }}
          >
            {whisper.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
