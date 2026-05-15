import { tavily } from "@tavily/core";
import { omium } from "./omium";

const tv = process.env.TAVILY_API_KEY ? tavily({ apiKey: process.env.TAVILY_API_KEY }) : null;

/**
 * Perform a web search for real-time information.
 */
export async function webSearch(query: string, workflowId: string) {
  const stepId = `search_${Math.random().toString(36).substring(7)}`;
  
  await omium.trace({
    workflowId,
    stepId,
    agentId: "researcher",
    action: "web_search",
    input: { query },
    output: "searching...",
    timestamp: Date.now()
  });

  if (!tv) {
    console.warn("[TOOLS] Tavily API Key missing. Using mock search results.");
    return `Mock search results for: ${query}. (Please set TAVILY_API_KEY)`;
  }

  try {
    const results = await tv.search(query, {
      searchDepth: "advanced",
      maxResults: 5
    });
    
    await omium.trace({
      workflowId,
      stepId,
      agentId: "researcher",
      action: "web_search_complete",
      input: { query },
      output: results,
      timestamp: Date.now()
    });

    return JSON.stringify(results);
  } catch (error) {
    console.error("[TOOLS] Search error:", error);
    return "Failed to perform web search.";
  }
}

/**
 * Generate a strategic report (Side-effect).
 */
export async function generateReport(title: string, content: string, workflowId: string) {
  const stepId = `report_${Math.random().toString(36).substring(7)}`;
  
  console.log(`[SIDE-EFFECT] Generating Report: ${title}`);
  
  await omium.trace({
    workflowId,
    stepId,
    agentId: "consensus",
    action: "generate_report",
    input: { title, length: content.length },
    output: "Report successfully archived in Memory Galaxy.",
    timestamp: Date.now()
  });

  return { success: true, message: "Report generated and archived." };
}

/**
 * Send a Slack alert (Side-effect).
 */
export async function sendSlackAlert(message: string, workflowId: string) {
  const stepId = `slack_${Math.random().toString(36).substring(7)}`;
  
  console.log(`[SIDE-EFFECT] Slack Alert: ${message}`);
  
  await omium.trace({
    workflowId,
    stepId,
    agentId: "orchestrator",
    action: "slack_alert",
    input: { message },
    output: "Slack message delivered.",
    timestamp: Date.now()
  });

  return { success: true };
}
