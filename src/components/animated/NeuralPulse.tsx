"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function NeuralPulse() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative flex items-center justify-center w-full h-screen bg-black overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at center, #00ffff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />

      {/* Central Core */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="w-32 h-32 rounded-full bg-cyan-500 blur-xl opacity-50 animate-pulse" />
        <div className="absolute inset-0 w-32 h-32 rounded-full border-2 border-cyan-400/50 scale-150 animate-ping" />
      </motion.div>

      {/* Expanding Neural Rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 4], opacity: [0, 0.5, 0] }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            delay: i * 1.2,
            ease: "easeOut" 
          }}
          className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/30"
        />
      ))}

      {/* Glitch Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center"
      >
        <div className="text-cyan-400 font-mono text-xs tracking-[0.8em] uppercase mb-2 animate-pulse">
          Initializing Neural Fabric
        </div>
        <div className="h-1 w-64 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* Random Neural Sparks */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          initial={{ 
            x: Math.random() * 1000 - 500, 
            y: Math.random() * 1000 - 500, 
            opacity: 0 
          }}
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
        />
      ))}
    </div>
  );
}
