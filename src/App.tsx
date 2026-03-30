import { useState } from "react";
import { ReactFlowProvider, useNodesState, useEdgesState } from "@xyflow/react";
import { FlowEditor } from "./components/FlowEditor";
import { Simulator } from "./components/Simulator";
import { Home } from "./components/Home";
import { getFlows, saveFlow } from "./utils/storage";
import { GitBranch, Settings, Play, Database, Home as HomeIcon } from "lucide-react";
import type { FlowProject } from "./utils/storage";
import type { AppMode, FlowNode, FlowEdge } from "./types/flow";

function AppContent() {
  const [mode, setMode] = useState<AppMode>("home");
  const [currentFlow, setCurrentFlow] = useState<FlowProject | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const [nodes, setNodes, onNodesChange] = useNodesState<FlowNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<FlowEdge>([]);

  const handleOpenFlow = (id: string) => {
    const flows = getFlows();
    const flow = flows.find(f => f.id === id);
    if (flow) {
      setCurrentFlow(flow);
      setNodes(flow.nodes);
      setEdges(flow.edges);
      setMode("editor");
    }
  };

  const handleCreateFlow = () => {
    const defaultStartNode: FlowNode = {
      id: "n1",
      type: "startNode",
      position: { x: 250, y: 50 },
      data: { kind: "start", label: "Analysis Start" },
    };

    const newFlow: FlowProject = {
      id: `flow_${Date.now()}`,
      name: "New Flow",
      lastModified: Date.now(),
      nodes: [defaultStartNode],
      edges: []
    };
    saveFlow(newFlow);
    setCurrentFlow(newFlow);
    setNodes([defaultStartNode]);
    setEdges([]);
    setMode("editor");
  };

  const handleSaveFlow = () => {
    if (!currentFlow) return;
    const updatedFlow = {
      ...currentFlow,
      nodes,
      edges,
      lastModified: Date.now()
    };
    saveFlow(updatedFlow);
    setCurrentFlow(updatedFlow);
    return updatedFlow;
  };

  const handleHomeClick = () => {
    if (mode === "editor") {
      setShowExitConfirm(true);
    } else {
      setMode("home");
    }
  };

  const confirmExit = (shouldSave: boolean) => {
    if (shouldSave) {
      handleSaveFlow();
    }
    setShowExitConfirm(false);
    setMode("home");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (currentFlow) setCurrentFlow({ ...currentFlow, name: e.target.value });
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 font-sans overflow-hidden">
      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shadow-sm z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-blue rounded-lg">
            <GitBranch className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-800 tracking-tight">SmartFlow</h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dynamic Flow Editor</p>
          </div>
        </div>

        {mode !== "home" && currentFlow ? (
          <div className="flex items-center gap-2 flex-1 max-w-xs mx-8">
            <input
              type="text"
              value={currentFlow.name}
              onChange={handleNameChange}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 w-full focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue transition-all"
              placeholder="Flow Name"
            />
          </div>
        ) : <div className="flex-1" />}

        {mode !== "home" && (
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 mr-4">
            <button
              onClick={handleHomeClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all text-slate-500 hover:bg-slate-200"
            >
              <HomeIcon size={16} /> HOME
            </button>
            <button
              onClick={() => setMode("editor")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === "editor" ? "bg-white shadow-md text-primary-blue scale-105" : "text-slate-500 hover:bg-slate-200"}`}
            >
              <Settings size={16} /> EDITOR
            </button>
            <button
              onClick={() => setMode("walkthrough")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === "walkthrough" ? "bg-white shadow-md text-primary-blue scale-105" : "text-slate-500 hover:bg-slate-200"}`}
            >
              <Play size={16} /> SIMULATOR
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          {mode !== "home" ? (
            <button
              onClick={handleSaveFlow}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl hover:bg-blue-800 shadow-md font-bold text-xs uppercase transition-transform active:scale-95"
            >
              <Database size={16} /> Save Flow
            </button>
          ) : (
            <div className="flex items-center gap-2 px-5 py-2.5 bg-green-50 text-primary-green border border-green-100 rounded-xl font-bold text-xs uppercase">
              <Database size={16} /> LocalStorage
            </div>
          )}
        </div>
      </header>

      {/* WORKSPACE */}
      <div className="flex-1 relative flex overflow-hidden">
        {mode === "home" ? (
          <Home onOpenFlow={handleOpenFlow} onCreateFlow={handleCreateFlow} />
        ) : mode === "editor" ? (
          <FlowEditor
            nodes={nodes}
            edges={edges}
            setNodes={setNodes}
            setEdges={setEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          />
        ) : (
          <Simulator nodes={nodes} edges={edges} />
        )}
      </div>

      {/* Exit Confirmation */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full border border-slate-100 animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-black text-slate-800 mb-2">Save changes?</h3>
            <p className="text-slate-500 text-sm mb-8 font-medium">You have unsaved changes in the flow. What would you like to do?</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => confirmExit(true)}
                className="w-full py-3 bg-primary-blue text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md active:scale-95"
              >
                Save and Exit
              </button>
              <button
                onClick={() => confirmExit(false)}
                className="w-full py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-95"
              >
                Exit without saving
              </button>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="w-full py-2 text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-all pt-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}
