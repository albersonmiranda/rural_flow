import type { Node, Edge } from "@xyflow/react";

// ── Node data payloads ──────────────────────────────────────────────

export interface StartData {
  [key: string]: unknown;
  kind: "start";
  label: string;
}

export interface DecisionData {
  [key: string]: unknown;
  kind: "decision";
  question: string;
  options: { label: string; targetNodeId: string }[];
}

export interface ResultNodeData {
  [key: string]: unknown;
  kind: "result";
  title?: string;
  section?: string;
  summary?: string;
  eligible?: boolean;
  details?: Record<string, string>;
}

export interface InputNodeData {
  [key: string]: unknown;
  kind: "input";
  question?: string;
  variableName?: string;
  optionsList?: string; // newline separated list of options
}

export interface FlowCallNodeData {
  [key: string]: unknown;
  kind: "flowCall";
  label?: string;
  targetFlowId?: string;
}

export interface EmailData {
  [key: string]: unknown;
  kind: "email";
  recipient: string;
  body: string;
}

export interface ApprovalData {
  [key: string]: unknown;
  kind: "approval";
  area: string;
  description: string;
}

export interface DocumentData {
  [key: string]: unknown;
  kind: "document";
  label: string;
}

export type FlowNodeData = (StartData | DecisionData | ResultNodeData | InputNodeData | FlowCallNodeData | EmailData | ApprovalData | DocumentData) & {
  // UI Interactive State (injected at runtime)
  isVisited?: boolean;
  isActive?: boolean;
  mode?: AppMode;
  onOptionClick?: (targetNodeId: string) => void;
  onStartClick?: () => void;
  onRestartClick?: () => void;
};

// ── Typed node / edge aliases ───────────────────────────────────────

export type FlowNode = Node<FlowNodeData>;
export type FlowEdge = Edge;

// ── App‑wide mode ───────────────────────────────────────────────────

export type AppMode = "home" | "editor" | "walkthrough";
