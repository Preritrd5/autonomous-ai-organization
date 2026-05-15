import { NextResponse } from "next/server";
import { omium } from "@/lib/omium";

// Simulated mission store (in a real app, this would be a DB)
export const activeMissions: Record<string, any> = {};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { event, mission, priority = "high" } = body;

    const workflowId = await omium.createWorkflow(`Mission: ${mission || event}`);
    
    const missionData = {
      id: workflowId,
      mission: mission || `Analyze event: ${event}`,
      priority,
      status: "active",
      startTime: Date.now(),
      history: []
    };

    activeMissions[workflowId] = missionData;

    console.log(`[TRIGGER] New mission activated: ${workflowId}`);

    return NextResponse.json({ 
      success: true, 
      workflowId, 
      message: "Autonomous Council activated." 
    });
  } catch (error) {
    console.error("[TRIGGER] Error:", error);
    return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
  }
}
