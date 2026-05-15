"use client";

import { motion } from "framer-motion";
import { Target, Play, Shield, Zap, Lock } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const mockMissions = [
  { id: 1, title: "Launch Student AI Startup", status: "Active", progress: 68, icon: Zap, color: "cyan" },
  { id: 2, title: "Cybersecurity Protocol Upgrade", status: "Queued", progress: 0, icon: Shield, color: "alert" },
  { id: 3, title: "Futuristic Education Platform", status: "Locked", progress: 0, icon: Lock, color: "gray" },
];

export default function MissionLauncher() {
  const [activeMission, setActiveMission] = useState(1);

  return (
    <div className="w-full h-full p-8 flex flex-col lg:flex-row gap-8">
      {/* Mission List */}
      <div className="w-full lg:w-1/3 space-y-4">
        <h2 className="text-xl font-bold tracking-widest text-white mb-6 flex items-center gap-2">
          <Target className="w-6 h-6 text-cyan-400" />
          MISSION CONTROL
        </h2>
        
        {mockMissions.map((mission) => {
          const Icon = mission.icon;
          const isActive = activeMission === mission.id;
          return (
            <motion.div
              key={mission.id}
              onClick={() => setActiveMission(mission.id)}
              className={`glass p-4 cursor-pointer transition-all duration-300 ${isActive ? `glow-ring-${mission.color} border-${mission.color}-400` : 'opacity-70 hover:opacity-100'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg bg-${mission.color}-400/20 flex items-center justify-center border border-${mission.color}-400/50`}>
                  <Icon className={`w-6 h-6 text-${mission.color}-400`} />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-white text-sm">{mission.title}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <span className={`text-xs font-mono text-${mission.color}-400 uppercase`}>{mission.status}</span>
                    {mission.progress > 0 && <span className="text-xs font-mono text-gray-400">{mission.progress}%</span>}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mission Details */}
      <div className="w-full lg:w-2/3 glass p-8 relative overflow-hidden flex flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
        
        {activeMission === 1 ? (
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Launch Student AI Startup</h1>
                <p className="text-cyan-400 font-mono text-sm tracking-widest">MISSION ID: AGI-01-X</p>
              </div>
              <Link href="/debate" className="glass px-6 py-3 flex items-center gap-2 glow-ring-cyan hover:bg-cyan-900/30 transition-colors">
                <Play className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-cyan-400 tracking-wider text-sm">OBSERVE SIMULATION</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="glass p-4 bg-black/40 border-white/5">
                <h4 className="text-xs text-gray-400 font-mono mb-1">MISSION CONFIDENCE</h4>
                <div className="text-2xl font-bold text-white">84.2%</div>
              </div>
              <div className="glass p-4 bg-black/40 border-white/5">
                <h4 className="text-xs text-gray-400 font-mono mb-1">ESTIMATED CYCLE TIME</h4>
                <div className="text-2xl font-bold text-white">1.4s</div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-4">STRATEGIC SHIFTS</h3>
            <div className="flex-grow space-y-4 overflow-y-auto pr-2">
              {[
                { time: "04:12:00", text: "Pivot to B2B SaaS model proposed by Finance." },
                { time: "04:12:45", text: "Marketing rejected pivot. Re-focusing on consumer emotional hook." },
                { time: "04:13:10", text: "Security mandated end-to-end encryption for all student data." }
              ].map((shift, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="text-xs font-mono text-cyan-400 mt-1">{shift.time}</div>
                  <div className="glass p-3 flex-grow border-l-2 border-l-cyan-400 text-sm text-gray-200">
                    {shift.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-grow flex items-center justify-center text-gray-500 font-mono tracking-widest">
            SIMULATION DATA NOT AVAILABLE
          </div>
        )}
      </div>
    </div>
  );
}
