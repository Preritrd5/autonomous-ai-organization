"use client";

import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Maximize2 } from "lucide-react";
import { useState, useEffect } from "react";

export function ReplayController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return p + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="glass p-6 w-full max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-6">
        <button onClick={() => setProgress(0)} className="text-gray-400 hover:text-white transition-colors">
          <SkipBack className="w-5 h-5" />
        </button>
        <button onClick={() => setIsPlaying(!isPlaying)} className="w-12 h-12 rounded-full bg-cyan-400 text-black flex items-center justify-center hover:bg-cyan-300 transition-colors shadow-[0_0_15px_#00ffff]">
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
        </button>
        <button onClick={() => setProgress(100)} className="text-gray-400 hover:text-white transition-colors">
          <SkipForward className="w-5 h-5" />
        </button>

        <div className="flex-grow relative h-2 bg-gray-800 rounded-full cursor-pointer group">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-cyan-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_#ffffff] opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `calc(${progress}% - 8px)` }} />
        </div>

        <button className="text-gray-400 hover:text-white transition-colors">
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>
      <div className="flex justify-between text-xs font-mono text-gray-500">
        <span>T-{Math.floor(progress * 10)}ms</span>
        <span>AI BLACK BOX RECORDER</span>
      </div>
    </div>
  );
}

export function ReplayTimeline() {
  return (
    <div className="w-full h-48 glass relative overflow-hidden flex items-center p-4">
      {/* Mock event markers on timeline */}
      {[10, 25, 45, 60, 85].map((pos, i) => (
        <div key={i} className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${pos}%` }}>
          <div className={`w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-cyan-400 shadow-[0_0_10px_#00ffff]' : 'bg-magenta-400 shadow-[0_0_10px_#ff00ff]'}`} />
          <div className="w-px h-12 bg-white/20 my-2" />
          <span className="text-xs font-mono text-gray-400">EVENT_0{i+1}</span>
        </div>
      ))}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/10" />
    </div>
  );
}
