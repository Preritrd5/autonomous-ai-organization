import { NextResponse } from "next/server";
import { activeMissions } from "../trigger/route";
import { runCouncilStep } from "@/lib/agents";
import { generateReport, sendSlackAlert } from "@/lib/tools";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const workflowId = searchParams.get("workflowId");

  if (!workflowId || !activeMissions[workflowId]) {
    return NextResponse.json({ error: "Mission not found" }, { status: 404 });
  }

  const missionData = activeMissions[workflowId];
  
  // Decide who speaks next
  const roles = ["planner", "researcher", "ceo", "security", "finance", "consensus"];
  const currentStep = missionData.history.length;

  if (currentStep >= roles.length) {
    // Consensus reached!
    if (missionData.status !== "completed") {
      missionData.status = "completed";
      await generateReport(
        `Consensus Report: ${missionData.mission}`,
        missionData.history.map((h: { text: string }) => h.text).join("\n\n"),
        workflowId
      );
      await sendSlackAlert(`Mission ${workflowId} completed with consensus.`, workflowId);
    }
    return NextResponse.json({ status: "completed", history: missionData.history });
  }

  const agentId = roles[currentStep];
  const response = await runCouncilStep(agentId, missionData.mission, missionData.history, workflowId);
  
  missionData.history.push(response);

  return NextResponse.json({ 
    status: "active", 
    step: currentStep, 
    response 
  });
}
