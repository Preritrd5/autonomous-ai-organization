"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ArrowRight, Activity, Network, Database } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex-grow flex flex-col items-center justify-center relative px-6 py-20 overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-[0.3em]">
            <Activity className="w-3 h-3 animate-pulse" /> Platform Online
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-8">
            REDEFINING <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">AUTONOMY</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
            The world's first cinematic AI civilization simulator. 
            Observe, interact, and evolve with a network of autonomous agents building the future in real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-20">
            <Link href="/presentation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-full flex items-center gap-3 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all animate-shimmer"
              >
               Get started <Activity className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-full flex items-center gap-3 shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] transition-all"
              >
                ENTER SIMULATION <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left mt-12">
          {[
            { 
              icon: Network, 
              title: "Neural Consensus", 
              desc: "Witness autonomous agents reaching agreements through complex reasoning chains." 
            },
            { 
              icon: Database, 
              title: "Omium Tracing", 
              desc: "Every thought, every decision, perfectly traced and stored in the immutable archive." 
            },
            { 
              icon: BrainCircuit, 
              title: "Memory Galaxy", 
              desc: "Explore the collective intelligence of your AI civilization in a 3D cosmic environment." 
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="glass p-8 group hover:border-cyan-500/30 transition-all"
            >
              <feature.icon className="w-8 h-8 text-cyan-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative footer elements */}
      <div className="absolute bottom-10 left-10 hidden xl:block">
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">
          SOVEREIGN Protocol // v.0.1.0-alpha
        </div>
      </div>
      <div className="absolute bottom-10 right-10 hidden xl:block">
        <div className="flex gap-4">
          <div className="w-2 h-2 rounded-full bg-cyan-500/50" />
          <div className="w-2 h-2 rounded-full bg-white/10" />
          <div className="w-2 h-2 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}
