"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BrainCircuit, Activity, Network, Users, Target, Clock, ShieldAlert, Sparkles, TrendingUp, PlaySquare, History, Database, Telescope } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home", icon: BrainCircuit },
    { href: "/dashboard", label: "Dashboard", icon: Activity },
    { href: "/debate", label: "Debate", icon: Users },
    { href: "/consensus", label: "Consensus", icon: Network },
    { href: "/missions", label: "Missions", icon: Target },
    { href: "/conflict", label: "Conflict", icon: ShieldAlert },
    { href: "/memory-galaxy", label: "Memory Galaxy", icon: Sparkles },
    { href: "/evolution", label: "Evolution", icon: TrendingUp },
    { href: "/replay", label: "Replay Theater", icon: PlaySquare },
    { href: "/civilization-timeline", label: "Civilization", icon: History },
    { href: "/archive", label: "Neural Archive", icon: Database },
    { href: "/observatory", label: "Observatory", icon: Telescope },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-3 flex items-center justify-between overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2 text-cyan-400 font-bold text-xl tracking-widest shrink-0 mr-8">
        <BrainCircuit className="w-6 h-6 animate-pulse" />
        <span>SOVEREIGN</span>
      </div>
      <div className="flex items-center gap-6 shrink-0">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className={`relative flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
              <Icon className="w-4 h-4" />
              {link.label}
              {isActive && (
                <motion.div 
                  layoutId="nav-pill"
                  className="absolute -bottom-4 left-0 right-0 h-1 bg-cyan-400 rounded-t-full shadow-[0_0_10px_#00ffff]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
