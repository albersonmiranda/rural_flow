import type { FlowNode, FlowEdge } from "../types/flow";

// ── Onboarding Flow (Main) ──────────────────────────────────────────

export const onboardingNodes: FlowNode[] = [
  {
    id: "start_onb",
    type: "startNode",
    position: { x: 400, y: 0 },
    data: { kind: "start", label: "Employee Onboarding Process" },
  },
  {
    id: "input_level",
    type: "inputNode",
    position: { x: 400, y: 150 },
    data: { 
      kind: "input", 
      question: "Select Employee Seniority Level", 
      variableName: "seniority",
    },
  },
  {
    id: "doc_contract",
    type: "documentNode",
    position: { x: 400, y: 350 },
    data: { 
      kind: "document", 
      label: "Upload Signed Employment Contract (PDF)" 
    },
  },
  {
    id: "call_it",
    type: "flowCallNode",
    position: { x: 400, y: 550 },
    data: { 
      kind: "flowCall", 
      label: "IT Assets Allocation Subflow",
      targetFlowId: "it-assets-provisioning"
    },
  },
  {
    id: "decision_bg",
    type: "decisionNode",
    position: { x: 400, y: 750 },
    data: { 
      kind: "decision", 
      question: "Does the role require a Background Check?", 
      options: [] 
    },
  },
  {
    id: "approval_mgr",
    type: "approvalNode",
    position: { x: 200, y: 950 },
    data: { 
      kind: "approval", 
      area: "Strategic HR Manager", 
      description: "Please review the {{seniority}} onboarding dossier and background check results." 
    },
  },
  {
    id: "email_welcome",
    type: "emailNode",
    position: { x: 200, y: 1150 },
    data: { 
      kind: "email", 
      recipient: "new-hire@company.com", 
      body: "Welcome to the team! Your onboarding as a {{seniority}} is now complete." 
    },
  },
  {
    id: "result_done",
    type: "resultNode",
    position: { x: 400, y: 1350 },
    data: { 
      kind: "result", 
      title: "Onboarding Complete", 
      eligible: true, 
      section: "HR Protocols", 
      summary: "The onboarding process for the {{seniority}} employee was successful." 
    },
  },
  {
    id: "result_fail",
    type: "resultNode",
    position: { x: 700, y: 950 },
    data: { 
      kind: "result", 
      title: "Onboarding Terminated", 
      eligible: false, 
      section: "HR Protocols", 
      summary: "Process was aborted during the approval or compliance phase." 
    },
  }
];

export const onboardingEdges: FlowEdge[] = [
  { id: "e_onb_1", source: "start_onb", target: "input_level", label: "Start" },
  { id: "e_onb_2", source: "input_level", target: "doc_contract", label: "Level Selected", data: { conditions: "Junior\nSenior\nExecutive" } },
  { id: "e_onb_3", source: "doc_contract", target: "call_it", label: "Contract Uploaded" },
  { id: "e_onb_4", source: "call_it", target: "decision_bg", label: "Provisioning Finalized", data: { conditions: "Asset Assigned\nNo Asset needed" } },
  { id: "e_onb_5", source: "call_it", target: "result_fail", label: "IT Provisioning Failed", data: { conditions: "Request Denied" } },
  { id: "e_onb_6", source: "decision_bg", target: "approval_mgr", label: "Yes (Check required)" },
  { id: "e_onb_7", source: "decision_bg", target: "email_welcome", label: "No (Immediate completion)" },
  { id: "e_onb_8", source: "approval_mgr", target: "email_welcome", label: "Approve" },
  { id: "e_onb_9", source: "approval_mgr", target: "result_fail", label: "Reject" },
  { id: "e_onb_10", source: "email_welcome", target: "result_done", label: "Sent" }
];

// ── IT Assets Subflow ───────────────────────────────────────────────

export const itAssetNodes: FlowNode[] = [
  {
    id: "start_it",
    type: "startNode",
    position: { x: 400, y: 0 },
    data: { kind: "start", label: "IT Asset Provisioning" },
  },
  {
    id: "decision_laptop",
    type: "decisionNode",
    position: { x: 400, y: 200 },
    data: { 
      kind: "decision", 
      question: "Which primary workstation is required?", 
      options: [] 
    },
  },
  {
    id: "result_mac",
    type: "resultNode",
    position: { x: 200, y: 400 },
    data: { 
      kind: "result", 
      title: "Asset Assigned", 
      eligible: true, 
      summary: "MacBook Pro 16\" has been allocated." 
    },
  },
  {
    id: "result_pc",
    type: "resultNode",
    position: { x: 400, y: 400 },
    data: { 
      kind: "result", 
      title: "Asset Assigned", 
      eligible: true, 
      summary: "Dell Precision Workstation has been allocated." 
    },
  },
  {
    id: "result_none",
    type: "resultNode",
    position: { x: 600, y: 400 },
    data: { 
      kind: "result", 
      title: "No Asset needed", 
      eligible: true, 
      summary: "Employee will use an existing machine or Bring Your Own Device." 
    },
  },
  {
    id: "result_deny",
    type: "resultNode",
    position: { x: 800, y: 200 },
    data: { 
      kind: "result", 
      title: "Request Denied", 
      eligible: false, 
      summary: "The request for a new asset was denied by IT Compliance." 
    },
  }
];

export const itAssetEdges: FlowEdge[] = [
  { id: "e_it_1", source: "start_it", target: "decision_laptop", label: "Review Hardware" },
  { id: "e_it_2", source: "decision_laptop", target: "result_mac", label: "Designer / Developer (Mac)" },
  { id: "e_it_3", source: "decision_laptop", target: "result_pc", label: "Business Operations (PC)" },
  { id: "e_it_4", source: "decision_laptop", target: "result_none", label: "No Hardware" },
  { id: "e_it_5", source: "decision_laptop", target: "result_deny", label: "Invalid Request" },
];
