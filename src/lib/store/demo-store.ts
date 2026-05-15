"use client";

import { create } from "zustand";

export type DemoStep = 
  | "BOOT"           // Step 1: Cinematic Startup
  | "MISSION_INTRO"  // Step 2: Narration
  | "USER_INPUT"     // Step 3: Prompt Entry
  | "ACTIVATION"     // Step 4: Agents Awaken
  | "DEBATE"         // Step 5: Live Interaction
  | "CONFLICT"       // Step 6: Shockwave Trigger
  | "RECOVERY"       // Step 7: Consensus Repair
  | "STRATEGY"       // Step 8: Final Roadmap
  | "GALAXY_REPLAY"; // Step 9: Cinematic Outro

interface DemoState {
  currentStep: DemoStep;
  isAutoPlaying: boolean;
  userInput: string;
  lastThoughtTime: number;
  setStep: (step: DemoStep) => void;
  nextStep: () => void;
  setAutoPlay: (active: boolean) => void;
  setUserInput: (input: string) => void;
  pulse: () => void;
}

export const useDemoStore = create<DemoState>((set, get) => ({
  currentStep: "BOOT",
  isAutoPlaying: false,
  userInput: "",
  lastThoughtTime: 0,
  
  setStep: (step) => set({ currentStep: step }),
  
  nextStep: () => {
    const steps: DemoStep[] = [
      "BOOT", "MISSION_INTRO", "USER_INPUT", "ACTIVATION", 
      "DEBATE", "CONFLICT", "RECOVERY", "STRATEGY", "GALAXY_REPLAY"
    ];
    const currentIndex = steps.indexOf(get().currentStep);
    if (currentIndex < steps.length - 1) {
      set({ currentStep: steps[currentIndex + 1] });
    }
  },
  
  setAutoPlay: (active) => set({ isAutoPlaying: active }),
  
  setUserInput: (input) => set({ userInput: input }),
  
  pulse: () => set({ lastThoughtTime: Date.now() }),
}));
