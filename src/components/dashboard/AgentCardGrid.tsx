"use client";

import { motion } from "framer-motion";
import { User, Shield, Brain, Zap } from "lucide-react";

const agents = [
  { id: 1, name: "Nexus-7", role: "Architecture", status: "Active", color: "cyan" },
  { id: 2, name: "Cipher", role: "Security", status: "Monitoring", color: "purple" },
  { id: 3, name: "Oracle", role: "Intelligence", status: "Processing", color: "blue" },
  { id: 4, name: "Aegis", role: "Protection", status: "Standby", color: "emerald" },
];

export default function AgentCardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {agents.map((agent) => (
        <div key={agent.id} className="glass p-4 group hover:glow-ring-cyan transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-${agent.color}-500/10 border border-${agent.color}-500/30 flex items-center justify-center`}>
              <Brain className={`w-5 h-5 text-${agent.color}-400`} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{agent.name}</h3>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{agent.role}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-[10px]">
            <span className="text-white/40 uppercase tracking-widest">Status</span>
            <span className={`text-${agent.color}-400 font-bold uppercase tracking-widest`}>{agent.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
