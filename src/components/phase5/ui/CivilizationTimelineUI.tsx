"use client";

import { motion } from "framer-motion";
import { History, Globe, BrainCircuit, Rocket } from "lucide-react";

export function CivilizationTimelineUI() {
  const eras = [
    { year: "EPOCH 01", title: "Genesis Genesis", desc: "Initial agent instantiation. Core logic frameworks established.", icon: Globe, color: "cyan" },
    { year: "EPOCH 02", title: "First Consensus", desc: "Agents successfully aligned on a simulated financial model.", icon: BrainCircuit, color: "magenta" },
    { year: "EPOCH 03", title: "The Great Schism", desc: "Security and CEO agents conflicted over risk tolerance parameters.", icon: History, color: "red" },
    { year: "EPOCH 04", title: "Autonomic Expansion", desc: "Self-directed mission generation initialized.", icon: Rocket, color: "amber" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 py-12 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
      {eras.map((era, i) => {
        const Icon = era.icon;
        return (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            <div className={`flex items-center justify-center w-16 h-16 rounded-full border-4 border-black bg-${era.color}-400 shadow-[0_0_20px_var(--color-${era.color})] text-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10`}>
              <Icon className="w-8 h-8" />
            </div>
            
            <div className={`w-[calc(100%-5rem)] md:w-[calc(50%-3rem)] glass p-6 group-hover:-translate-y-2 transition-transform duration-500`}>
              <div className={`text-sm font-mono font-bold text-${era.color}-400 mb-2 tracking-widest`}>
                {era.year}
              </div>
              <h3 className="font-bold text-white text-2xl mb-3">{era.title}</h3>
              <p className="text-gray-400 leading-relaxed">{era.desc}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
