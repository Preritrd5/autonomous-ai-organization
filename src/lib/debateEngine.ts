"use client";

import { useState, useEffect, useCallback } from 'react';
import { useDemoStore } from './store/demo-store';

export type Agent = {
  id: string;
  name: string;
  role: string;
  personality: string;
  color: string;
};

export type Thought = {
  id: string;
  agentId: string;
  text: string;
  timestamp: number;
  isConflict: boolean;
  confidence: number;
};

export const agents: Agent[] = [
  { id: 'planner', name: 'Planner Agent', role: 'Strategy Planner', personality: 'Methodical', color: 'blue' },
  { id: 'researcher', name: 'Researcher', role: 'Fact Finder', personality: 'Data-driven', color: 'purple' },
  { id: 'ceo', name: 'CEO Agent', role: 'Chief Executive', personality: 'Aggressive Growth', color: 'cyan' },
  { id: 'security', name: 'Security Agent', role: 'Security', personality: 'Paranoid', color: 'red' },
  { id: 'finance', name: 'Finance Agent', role: 'Finance', personality: 'Analytical', color: 'amber' },
  { id: 'consensus', name: 'Consensus Agent', role: 'Synthesizer', personality: 'Diplomatic', color: 'emerald' },
];

export function useDebateEngine() {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [consensus, setConsensus] = useState(0);
  const [conflictLevel, setConflictLevel] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [workflowId, setWorkflowId] = useState<string | null>(null);

  const pulse = useDemoStore(state => state.pulse);

  const startMission = useCallback(async (mission: string) => {
    setThoughts([]);
    setConsensus(0);
    setConflictLevel(0);
    setIsActive(true);

    try {
      const res = await fetch('/api/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mission })
      });
      
      if (!res.ok) {
        throw new Error(`API Trigger Error: ${res.status}`);
      }
      
      const data = await res.json();
      if (data.success) {
        setWorkflowId(data.workflowId);
      }
    } catch (error) {
      console.error("Failed to start mission:", error);
      setIsActive(false);
    }
  }, []);

  useEffect(() => {
    if (!isActive || !workflowId) return;

    const pollInterval = setInterval(async () => {
      try {
        const res = await fetch(`/api/debate?workflowId=${workflowId}`);
        
        if (!res.ok) {
          console.error("API Error or Mission Lost (Status:", res.status, ")");
          if (res.status === 404) {
            setIsActive(false);
            clearInterval(pollInterval);
          }
          return;
        }
        
        const data = await res.json();

        if (data.status === "completed") {
          setIsActive(false);
          setConsensus(100);
          setConflictLevel(0);
          clearInterval(pollInterval);
          return;
        }

          if (data.response) {
            pulse();
            const newThought: Thought = {
            id: Math.random().toString(36).substring(7),
            ...data.response,
            timestamp: Date.now(),
          };

          setThoughts(prev => {
            // Avoid duplicate thoughts if polling is too fast
            if (prev.length > 0 && prev[prev.length - 1].text === newThought.text) return prev;
            return [...prev, newThought];
          });

          if (newThought.isConflict) {
            setConflictLevel(prev => Math.min(100, prev + 30));
            setConsensus(prev => Math.max(0, prev - 10));
          } else {
            setConflictLevel(prev => Math.max(0, prev - 15));
            setConsensus(prev => Math.min(100, prev + 20));
          }
        }
      } catch (error) {
        console.error("Error during debate step:", error);
      }
    }, 4000); // Poll every 4 seconds for AI processing time

    return () => clearInterval(pollInterval);
  }, [isActive, workflowId]);

  return { thoughts, consensus, conflictLevel, isActive, startMission };
}
