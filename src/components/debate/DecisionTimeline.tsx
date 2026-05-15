"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle2, ShieldAlert, GitMerge } from "lucide-react";

const timelineEvents = [
  { id: 1, type: "start", time: "T-00:00", title: "Mission Initialized", desc: "Goal set: Launch Student AI Startup.", color: "cyan", icon: CheckCircle2 },
  { id: 2, type: "conflict", time: "T+00:14", title: "Security Alert", desc: "Data privacy risk identified.", color: "alert", icon: ShieldAlert },
  { id: 3, type: "alliance", time: "T+00:45", title: "Strategic Alliance", desc: "Marketing & Finance aligned on MVP scope.", color: "magenta", icon: GitMerge },
  { id: 4, type: "consensus", time: "T+01:30", title: "Consensus Reached", desc: "Private Beta approved. Risk mitigated.", color: "cyan", icon: CheckCircle2 },
];

export default function DecisionTimeline() {
  return (
    <div className="w-full h-full p-8 flex flex-col items-center">
      <div className="glass p-8 w-full max-w-4xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-magenta-900/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-xl font-bold tracking-widest text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-magenta-400" />
            DECISION REPLAY
          </h2>
          <div className="text-sm font-mono text-gray-400">SCRUBBER ACTIVE</div>
        </div>

        <div className="relative pl-8 space-y-12 before:absolute before:inset-0 before:ml-[39px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {timelineEvents.map((event, i) => {
            const Icon = event.icon;
            return (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 border-${event.color}-400 bg-black shadow-[0_0_10px_var(--color-${event.color})] text-${event.color}-400 group-[.is-active]:bg-${event.color}-400 group-[.is-active]:text-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-4 group-odd:border-r-${event.color}-400 group-even:border-l-${event.color}-400`}>
                  <div className={`flex items-center justify-between font-mono text-sm text-${event.color}-400 mb-1`}>
                    <span>{event.time}</span>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">{event.title}</h3>
                  <p className="text-gray-400 text-sm">{event.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
