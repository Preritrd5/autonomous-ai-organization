"use client";

import { ReactNode } from "react";

export default function FloatingPanel({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <div className={`glass p-6 relative overflow-hidden group transition-all duration-500 hover:border-cyan-500/40 ${className}`}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {children}
    </div>
  );
}
