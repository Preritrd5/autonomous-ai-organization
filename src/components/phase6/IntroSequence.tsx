"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";

export default function IntroSequence() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Hide the intro after 4 seconds
    const timer = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Radial Neural Background */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,255,0.1)_0%,_rgba(0,0,0,1)_70%)]"
          />

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col items-center relative z-10"
          >
            <motion.div
              animate={{
                boxShadow: ["0 0 0px #00ffff", "0 0 50px #00ffff", "0 0 10px #00ffff"]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-full p-4 mb-6 bg-cyan-900/20 border border-cyan-400/30"
            >
              <BrainCircuit className="w-16 h-16 text-cyan-400" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-[0.3em] text-white uppercase text-center ml-[0.3em]">
              Autonomous AI Organization
            </h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 1, ease: "anticipate" }}
              className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-8"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="text-cyan-400/70 mt-6 font-mono text-sm tracking-[0.4em] uppercase text-center"
            >
              Autonomous Civilization Initializing
            </motion.p>
          </motion.div>

          {/* Grid lines */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVoNDBWMHptMzkuNSAwVjBIMCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-50 perspective-1000 origin-bottom" style={{ transform: "rotateX(60deg) scale(2) translateY(50%)" }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
