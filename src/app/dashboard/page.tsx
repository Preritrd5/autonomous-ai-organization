"use client";

import React from 'react';

import LiveStatusBar from '@/components/dashboard/LiveStatusBar';
import AgentCardGrid from '@/components/dashboard/AgentCardGrid';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import NeuralGraph from '@/components/dashboard/NeuralGraph';
import HolographicMetricCard from '@/components/dashboard/HolographicMetricCard';
import MissionPanel from '@/components/dashboard/MissionPanel';
import IntelligenceChart from '@/components/dashboard/IntelligenceChart';
import MissionControl from '@/components/dashboard/MissionControl';
import FloatingPanel from '@/components/dashboard/FloatingPanel';
import { MotionReveal } from '@/components/animated/MotionReveal';
import { useDebateEngine } from '@/lib/debateEngine';

export default function DashboardPage() {
  const { consensus, conflictLevel } = useDebateEngine();
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <LiveStatusBar />
      <main className="container mx-auto p-6 space-y-8">
        <MotionReveal>
          <MissionControl />
        </MotionReveal>
        <MotionReveal>
          <AgentCardGrid />
        </MotionReveal>
        <MotionReveal>
          <FloatingPanel>
            <NeuralGraph />
          </FloatingPanel>
        </MotionReveal>
        <MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ActivityFeed />
            <IntelligenceChart />
          </div>
        </MotionReveal>
        <MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <HolographicMetricCard title="Organization Health" value="92%" />
            <HolographicMetricCard title="Consensus Rate" value={`${Math.round(consensus)}%`} />
            <HolographicMetricCard title="Conflict Level" value={`${Math.round(conflictLevel)}%`} />
          </div>
        </MotionReveal>
        <MotionReveal>
          <MissionPanel />
        </MotionReveal>
      </main>
    </div>
  );
}
