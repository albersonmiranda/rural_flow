import type { FlowNode, FlowEdge } from "../types/flow";
import { onboardingNodes, onboardingEdges, itAssetNodes, itAssetEdges } from "../data/exampleFlow";

export interface FlowProject {
  id: string;
  name: string;
  lastModified: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

const STORAGE_KEY = "smart_flows_v1";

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
  const onboardingFlow: FlowProject = {
    id: "onboarding-process",
    name: "Employee Onboarding (Main Showcase)",
    lastModified: Date.now(),
    nodes: onboardingNodes,
    edges: onboardingEdges
  };

  const itAssetsFlow: FlowProject = {
    id: "it-assets-provisioning",
    name: "IT Assets Provisioning (Subflow)",
    lastModified: Date.now(),
    nodes: itAssetNodes,
    edges: itAssetEdges
  };

  const flows = [onboardingFlow, itAssetsFlow];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flows));
  return flows;
}
