import { useCallback, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useReactFlow,
  type OnConnect,
  type NodeTypes,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { StartNode } from "./nodes/StartNode";
import { DecisionNode } from "./nodes/DecisionNode";
import { ResultNode } from "./nodes/ResultNode";
import { InputNode } from "./nodes/InputNode";
import { FlowCallNode } from "./nodes/FlowCallNode";
import { EmailNode } from "./nodes/EmailNode";
import { ApprovalNode } from "./nodes/ApprovalNode";
import { DocumentNode } from "./nodes/DocumentNode";
import { Sidebar } from "./Sidebar";
import { PropertyPanel } from "./PropertyPanel";
import type { FlowNode, FlowEdge } from "../types/flow";

const nodeTypes: NodeTypes = {
  startNode: StartNode,
  decisionNode: DecisionNode,
  resultNode: ResultNode,
  inputNode: InputNode,
  flowCallNode: FlowCallNode,
  emailNode: EmailNode,
  approvalNode: ApprovalNode,
  documentNode: DocumentNode,
};

interface FlowEditorProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  setNodes: React.Dispatch<React.SetStateAction<FlowNode[]>>;
  setEdges: React.Dispatch<React.SetStateAction<FlowEdge[]>>;
  onNodesChange: any;
  onEdgesChange: any;
}

export function FlowEditor({ nodes, edges, setNodes, setEdges, onNodesChange, onEdgesChange }: FlowEditorProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const { screenToFlowPosition } = useReactFlow();

  const onConnect: OnConnect = useCallback((params) => {
    const newEdge = { 
      ...params, 
      label: "New Path", 
      id: `e_${Date.now()}`,
      data: { conditions: "" }
    } as any;
    setEdges((eds) => addEdge(newEdge, eds));
  }, [setEdges]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData("application/reactflow");
      if (!nodeType) return;

      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      
      const newNode: FlowNode = {
        id: `node_${Date.now()}`,
        type: nodeType,
        position,
        data: nodeType === "decisionNode" 
          ? { kind: "decision", question: "New Question...", options: [] } as any
          : nodeType === "inputNode"
          ? { kind: "input", question: "New List Search", variableName: "var" } as any
          : nodeType === "flowCallNode"
          ? { kind: "flowCall", label: "Call Subflow", targetFlowId: "" } as any
          : nodeType === "emailNode"
          ? { kind: "email", recipient: "example@email.com", body: "Hello..." } as any
          : nodeType === "approvalNode"
          ? { kind: "approval", area: "Manager", description: "Please approve..." } as any
          : nodeType === "documentNode"
          ? { kind: "document", label: "Upload Budget PDF" } as any
          : { kind: "result", title: "New Result", section: "", summary: "", eligible: true } as any,
      };

      setNodes((nds) => nds.concat(newNode));
      setSelectedNodeId(newNode.id);
      setSelectedEdgeId(null);
    },
    [screenToFlowPosition, setNodes],
  );

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId);

  const updateNodeData = useCallback((id: string, partialData: Record<string, unknown>) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...partialData } as any };
        }
        return node;
      })
    );
  }, [setNodes]);

  const deleteNode = useCallback((id: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== id));
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    setSelectedNodeId(null);
  }, [setNodes, setEdges]);

  const updateEdgeData = useCallback((id: string, newLabel: string, newData?: Record<string, any>) => {
    setEdges((eds) =>
      eds.map((edge) => {
        if (edge.id === id) {
          const updatedEdge = { ...edge, label: newLabel };
          if (newData) updatedEdge.data = { ...(edge.data || {}), ...newData };
          return updatedEdge;
        }
        return edge;
      })
    );
  }, [setEdges]);

  const deleteEdge = useCallback((id: string) => {
    setEdges((eds) => eds.filter((e) => e.id !== id));
    setSelectedEdgeId(null);
  }, [setEdges]);

  // Edges updated with node connection logic for labels
  const edgesWithClickableLabels = edges.map(edge => ({
    ...edge,
    type: "default"
  }));

  return (
    <div className="flex-1 flex overflow-hidden">
      <Sidebar />

      <div className="flex-1 h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edgesWithClickableLabels}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={(_, node) => {
            setSelectedNodeId(node.id);
            setSelectedEdgeId(null);
          }}
          onEdgeClick={(_, edge) => {
            setSelectedEdgeId(edge.id);
            setSelectedNodeId(null);
          }}
          onPaneClick={() => {
            setSelectedNodeId(null);
            setSelectedEdgeId(null);
          }}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
          minZoom={0.1}
          defaultEdgeOptions={{
            style: { stroke: "#94a3b8", strokeWidth: 2 },
            labelStyle: { fill: "#64748b", fontSize: 11, fontWeight: 600 },
            labelBgStyle: { fill: "#ffffff", fillOpacity: 0.9 },
            labelBgPadding: [4, 4],
            labelBgBorderRadius: 4
          }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#cbd5e1"
          />
          <Controls className="flow-controls" />
          <MiniMap
            nodeStrokeColor="#0052A1"
            nodeColor="#f8fafc"
            maskColor="rgba(0,0,0,0.1)"
            className="flow-minimap"
          />
        </ReactFlow>
      </div>

      {(selectedNode || selectedEdge) && (
        <PropertyPanel 
          selectedNode={selectedNode} 
          selectedEdge={selectedEdge}
          nodes={nodes}
          updateNode={updateNodeData} 
          updateEdge={updateEdgeData}
          deleteNode={deleteNode} 
          deleteEdge={deleteEdge}
        />
      )}
    </div>
  );
}
