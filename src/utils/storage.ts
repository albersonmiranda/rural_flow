import type { FlowNode, FlowEdge } from "../types/flow";
import { initialNodes, initialEdges } from "../data/pronafFlow";

export interface FlowProject {
  id: string;
  name: string;
  lastModified: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

const STORAGE_KEY = "rural_flows_v1";

export function getFlows(): FlowProject[] {
  try {
    const data = window.localStorage.getItem(STORAGE_KEY);
    if (!data) return seedInitialFlow();

    let parsed = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      parsed = seedInitialFlow();
    }
    return parsed;
  } catch (e) {
    console.error("Error reading localStorage", e);
    return seedInitialFlow();
  }
}

export function saveFlow(flow: FlowProject): void {
  const flows = getFlows();
  const index = flows.findIndex(f => f.id === flow.id);
  if (index >= 0) {
    flows[index] = flow;
  } else {
    flows.push(flow);
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flows));
}

export function deleteFlow(id: string): void {
  let flows = getFlows();
  flows = flows.filter(f => f.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flows));
}

function seedInitialFlow(): FlowProject[] {
  const defaultFlow: FlowProject = {
    id: "pronaf-default",
    name: "Crédito Rural PRONAF (Exemplo)",
    lastModified: Date.now(),
    nodes: initialNodes,
    edges: initialEdges
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultFlow]));
  return [defaultFlow];
}
