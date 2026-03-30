import { useState, useMemo, useEffect } from "react";
import { ChevronRight, CheckCircle, AlertCircle, RotateCcw, Workflow, Mail, ShieldCheck, FileUp, Send, Loader2 } from "lucide-react";
import type { FlowNode, FlowEdge } from "../types/flow";
import { getFlows } from "../utils/storage";

interface SimulatorProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export function Simulator({ nodes, edges }: SimulatorProps) {
  // Simulator State Focus
  const startNodeId = nodes.find(n => n.type === "startNode" || n.data.kind === "start")?.id || nodes[0]?.id;
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(startNodeId);
  const [history, setHistory] = useState<{ q: string; a: string; nodeId: string; contextBefore?: Record<string, string> }[]>([]);
  const [context, setContext] = useState<Record<string, string>>({});

  // Sub-flow support
  const [activeNodes, setActiveNodes] = useState<FlowNode[]>(nodes);
  const [activeEdges, setActiveEdges] = useState<FlowEdge[]>(edges);
  const [callStack, setCallStack] = useState<{
    parentNodeId: string;
    parentNodes: FlowNode[];
    parentEdges: FlowEdge[];
    historyBefore: typeof history;
  }[]>([]);

  useEffect(() => {
    if (callStack.length === 0) {
      setActiveNodes(nodes);
      setActiveEdges(edges);
    }
  }, [nodes, edges, callStack.length]);

  const currentNode = useMemo(() => activeNodes.find(n => n.id === currentNodeId), [activeNodes, currentNodeId]);

  // Available options derived from edges leaving the current node
  const currentOptions = useMemo(() => {
    return activeEdges
      .filter(e => e.source === currentNodeId)
      .map(edge => {
        const targetNode = activeNodes.find(n => n.id === edge.target);
        return {
          id: edge.id,
          target: edge.target,
          label: (edge.label as string) || "Option",
          edgeData: edge.data as Record<string, any> | undefined,
          targetNode
        };
      });
  }, [activeEdges, currentNodeId, activeNodes]);

  const navigateSim = (targetId: string, label: string) => {
    if (currentNode) {
      let qLabel = "";
      if (currentNode.data.kind === "decision") qLabel = currentNode.data.question as string;
      else if (currentNode.data.kind === "start") qLabel = currentNode.data.label as string;
      else if (currentNode.data.kind === "flowCall") qLabel = currentNode.data.label as string;
      else qLabel = "Process Step";

      setHistory([...history, { q: qLabel, a: label, nodeId: currentNode.id, contextBefore: context }]);
      setCurrentNodeId(targetId);
    }
  };

  const startSubFlow = (targetFlowId: string) => {
    const allFlows = getFlows();
    const targetFlow = allFlows.find(f => f.id === targetFlowId);

    if (!targetFlow || !currentNode) {
      alert("Target flow not found or invalid.");
      return;
    }

    const subStartNode = targetFlow.nodes.find(n => n.data.kind === "start")?.id || targetFlow.nodes[0]?.id;

    if (!subStartNode) {
      alert("The subflow does not have a valid start node.");
      return;
    }

    setCallStack([...callStack, {
      parentNodeId: currentNode.id,
      parentNodes: activeNodes,
      parentEdges: activeEdges,
      historyBefore: history
    }]);

    setActiveNodes(targetFlow.nodes);
    setActiveEdges(targetFlow.edges);
    setCurrentNodeId(subStartNode);
  };

  useEffect(() => {
    if (currentNode?.data.kind === "flowCall" && currentNode.data.targetFlowId) {
      startSubFlow(currentNode.data.targetFlowId as string);
    }
  }, [currentNode?.id, currentNode?.data.kind]);

  useEffect(() => {
    if (currentNode?.data.kind === "email") {
      const timer = setTimeout(() => {
        const sentEdge = currentOptions.find(opt => opt.label.toLowerCase() === "sent" || opt.label.toLowerCase() === "next") || currentOptions[0];
        if (sentEdge) {
          navigateSim(sentEdge.target, "Email Sent");
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentNode?.id, currentNode?.data.kind, currentOptions]);

  const returnToParent = (resultTitle: string) => {
    if (callStack.length === 0) return;

    const lastCall = callStack[callStack.length - 1];
    const newStack = [...callStack];
    newStack.pop();

    const matchingEdge = lastCall.parentEdges.find(e =>
      e.source === lastCall.parentNodeId &&
      (e.data as any)?.conditions?.split("\n").map((s: string) => s.trim().toLowerCase()).includes(resultTitle.toLowerCase())
    );

    if (!matchingEdge) {
      alert(`The result "${resultTitle}" from the subflow is not mapped to any output connection of the parent node.`);
      returnToParentNoMatch();
      return;
    }

    setCallStack(newStack);
    setActiveNodes(lastCall.parentNodes);
    setActiveEdges(lastCall.parentEdges);

    setHistory([...history, {
      q: `Result from subprocess`,
      a: resultTitle,
      nodeId: currentNode?.id || "",
      contextBefore: context
    }]);

    setCurrentNodeId(matchingEdge.target);
  };

  const returnToParentNoMatch = () => {
    const lastCall = callStack[callStack.length - 1];
    const newStack = [...callStack];
    newStack.pop();
    setCallStack(newStack);
    setActiveNodes(lastCall.parentNodes);
    setActiveEdges(lastCall.parentEdges);
    setCurrentNodeId(lastCall.parentNodeId);
  }

  const goBack = () => {
    if (currentNode?.data.kind === "start" && callStack.length > 0) {
      const lastCall = callStack[callStack.length - 1];
      const newStack = [...callStack];
      newStack.pop();

      setCallStack(newStack);
      setActiveNodes(lastCall.parentNodes);
      setActiveEdges(lastCall.parentEdges);
      setCurrentNodeId(lastCall.parentNodeId);
      setHistory(lastCall.historyBefore);
      return;
    }

    if (history.length > 0) {
      const newHistory = [...history];
      const lastStep = newHistory.pop();
      setHistory(newHistory);
      if (lastStep) {
        setCurrentNodeId(lastStep.nodeId);
        if (lastStep.contextBefore) setContext(lastStep.contextBefore);
      }
    }
  };

  const resetSim = () => {
    setCurrentNodeId(startNodeId);
    setHistory([]);
    setContext({});
    setCallStack([]);
    setActiveNodes(nodes);
    setActiveEdges(edges);
  };

  if (!currentNode) {
    return (
      <div className="flex-1 bg-slate-50 flex items-center justify-center p-8">
        <div className="text-center p-10 bg-amber-50 rounded-3xl border border-amber-200">
          <AlertCircle className="mx-auto text-amber-500 mb-4" size={40} />
          <h3 className="font-bold text-amber-800">Invalid Flow</h3>
          <p className="text-amber-700 text-sm">The flow does not have a valid start node. Adjust in the Editor.</p>
        </div>
      </div>
    );
  }

  const isResult = currentNode.data.kind === "result";
  const isGoodResult = isResult && currentNode.data.eligible;

  return (
    <div className="flex-1 bg-slate-50 transition-opacity duration-500 flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="w-full max-w-xl">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className={`h-2 w-full ${isResult ? (isGoodResult ? 'bg-primary-green' : 'bg-primary-danger') : 'bg-primary-blue'}`}></div>
          <div className="p-10 relative">
            {history.length > 0 && (
              <button
                onClick={goBack}
                className="absolute top-6 left-6 text-slate-400 hover:text-primary-blue flex items-center gap-1 text-sm font-bold transition-colors"
                title="Go back to the previous step"
              >
                <RotateCcw size={16} /> Back
              </button>
            )}

            <div className={history.length > 0 ? "mt-4" : ""}>
              {/* Start node */}
              {currentNode.data.kind === "start" && (
                <>
                  <h2 className="text-3xl font-black text-slate-800 leading-tight mb-8">
                    {currentNode.data.label as string}
                  </h2>
                  <div className="space-y-4">
                    {currentOptions.length > 0 ? (
                      currentOptions.map(opt => (
                        <button
                          key={opt.id}
                          onClick={() => navigateSim(opt.target, opt.label)}
                          className="w-full flex items-center justify-center gap-2 p-4 bg-primary-blue text-white rounded-xl hover:bg-blue-800 transition-all font-bold text-lg shadow-md hover:shadow-lg active:scale-95"
                        >
                          {opt.label} <ChevronRight size={20} />
                        </button>
                      ))
                    ) : (
                      <p className="text-slate-500 text-sm">No next steps defined.</p>
                    )}
                  </div>
                </>
              )}

              {/* Decision node */}
              {currentNode.data.kind === "decision" && (
                <>
                  <p className="text-sm font-bold uppercase tracking-widest text-primary-blue mb-2">Question</p>
                  <h2 className="text-2xl font-black text-slate-800 leading-tight mb-8">
                    {currentNode.data.question as string}
                  </h2>

                  {currentOptions.length > 0 ? (
                    <div className="space-y-4">
                      {currentOptions.map(opt => (
                        <button
                          key={opt.id}
                          onClick={() => navigateSim(opt.target, opt.label)}
                          className="w-full flex items-center justify-between p-6 bg-slate-50 border-2 border-slate-100 rounded-2xl hover:border-primary-blue hover:bg-blue-50 transition-all group"
                        >
                          <span className="text-lg font-bold text-slate-700 group-hover:text-blue-800">{opt.label}</span>
                          <ChevronRight className="text-slate-300 group-hover:text-primary-blue group-hover:translate-x-1 transition-all" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50 text-amber-800 rounded-xl text-center font-semibold">
                      This node has no output options.
                      <br />
                      <button onClick={resetSim} className="mt-4 text-sm font-bold underline">Back to Start</button>
                    </div>
                  )}
                </>
              )}

              {/* List node */}
              {currentNode.data.kind === "input" && (
                <>
                  <p className="text-sm font-bold uppercase tracking-widest text-primary-blue mb-2">Data Search</p>
                  <h2 className="text-2xl font-black text-slate-800 leading-tight mb-8">
                    {currentNode.data.question as string}
                  </h2>

                  <div className="space-y-4">
                    <input
                      type="text"
                      list={`options-${currentNode.id}`}
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-lg font-bold text-slate-800 mb-6 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:font-medium placeholder:text-slate-400"
                      placeholder="Select or type..."
                      id={`input-${currentNode.id}`}
                      autoComplete="off"
                    />
                    <datalist id={`options-${currentNode.id}`}>
                      {Array.from(new Set(
                        currentOptions.flatMap(opt =>
                          (opt.edgeData?.conditions || "").split("\n").map((s: string) => s.trim()).filter(Boolean)
                        )
                      )).map((opt, idx) => (
                        <option key={idx} value={String(opt)} />
                      ))}
                    </datalist>

                    <button
                      onClick={() => {
                        const val = (document.getElementById(`input-${currentNode.id}`) as HTMLInputElement)?.value;
                        if (!val) return;

                        const varName = (currentNode.data.variableName as string) || "var";
                        const newContext = { ...context, [varName]: val };

                        const selectedPath = currentOptions.find(opt =>
                          (opt.edgeData?.conditions || "").split("\n").map((s: string) => s.trim().toLowerCase()).includes(val.toLowerCase())
                        );

                        if (!selectedPath) {
                          alert(`The option "${val}" is not mapped to any output path.`);
                          return;
                        }

                        setHistory([...history, {
                          q: currentNode.data.question as string,
                          a: val,
                          nodeId: currentNode.id,
                          contextBefore: context
                        }]);
                        setContext(newContext);
                        setCurrentNodeId(selectedPath.target);
                      }}
                      className="w-full flex items-center justify-center gap-2 p-4 bg-purple-600 text-white rounded-xl hover:bg-purple-800 transition-all font-bold text-lg shadow-md hover:shadow-lg active:scale-95"
                    >
                      Confirm and Proceed <ChevronRight size={20} />
                    </button>
                  </div>
                </>
              )}

              {/* Email node simulation */}
              {currentNode.data.kind === "email" && (
                <div className="flex flex-col items-center justify-center p-10 text-center">
                  <div className="relative mb-6">
                    <Mail size={64} className="text-sky-400 animate-bounce" />
                    <div className="absolute -top-1 -right-1">
                      <Send size={24} className="text-sky-600 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-2">Sending Notification</h3>
                  <p className="text-slate-500 font-medium mb-6">To: <span className="text-sky-600 font-bold">{currentNode.data.recipient as string}</span></p>
                  
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-8">
                    <div className="bg-sky-500 h-full animate-[progress_2s_ease-in-out]" style={{ width: '100%' }}></div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                    <Loader2 size={16} className="animate-spin" />
                    Processing server request...
                  </div>
                </div>
              )}

              {/* Approval node */}
              {currentNode.data.kind === "approval" && (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                    <ShieldCheck size={32} className="text-indigo-600" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-indigo-500 mb-2">Manual Approval Required</p>
                  <h2 className="text-2xl font-black text-slate-800 text-center leading-tight mb-4">
                    {currentNode.data.area as string}
                  </h2>
                  <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100 w-full mb-8 italic text-slate-600 text-center">
                    "{currentNode.data.description as string}"
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full">
                    <button
                      onClick={() => {
                        const approveOpt = currentOptions.find(o => o.label.toLowerCase().includes("approve") || o.label.toLowerCase().includes("yes")) || currentOptions[0];
                        if (approveOpt) navigateSim(approveOpt.target, "Approved");
                      }}
                      className="flex items-center justify-center gap-2 p-4 bg-primary-green text-white rounded-xl hover:bg-green-700 transition-all font-bold text-lg shadow-md hover:shadow-lg active:scale-95"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        const rejectOpt = currentOptions.find(o => o.label.toLowerCase().includes("reject") || o.label.toLowerCase().includes("no")) || currentOptions[1] || currentOptions[0];
                        if (rejectOpt) navigateSim(rejectOpt.target, "Rejected");
                      }}
                      className="flex items-center justify-center gap-2 p-4 bg-primary-danger text-white rounded-xl hover:bg-red-700 transition-all font-bold text-lg shadow-md hover:shadow-lg active:scale-95"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {/* Document node */}
              {currentNode.data.kind === "document" && (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 border-2 border-dashed border-slate-300">
                    <FileUp size={32} className="text-slate-500" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Submission</p>
                  <h2 className="text-2xl font-black text-slate-800 text-center leading-tight mb-8">
                    {currentNode.data.label as string}
                  </h2>
                  
                  <label className="w-full h-40 border-4 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary-blue hover:bg-blue-50 transition-all group mb-8">
                    <input 
                      type="file" 
                      accept=".pdf" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const nextOpt = currentOptions[0];
                          if (nextOpt) navigateSim(nextOpt.target, `Uploaded: ${file.name}`);
                        }
                      }}
                    />
                    <div className="p-3 bg-slate-100 rounded-xl text-slate-400 group-hover:bg-primary-blue group-hover:text-white transition-all">
                      <FileUp size={32} />
                    </div>
                    <span className="font-bold text-slate-400 group-hover:text-primary-blue">Click to upload PDF document</span>
                  </label>

                  <div className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                    Maximum size: 10MB
                  </div>
                </div>
              )}

              {/* Call flow node */}
              {currentNode.data.kind === "flowCall" && (
                <div className="flex flex-col items-center justify-center p-10 text-center animate-pulse">
                  <Workflow size={48} className="text-amber-400 mb-4" />
                  <h3 className="text-xl font-bold text-slate-700">Loading Subprocess...</h3>
                  <p className="text-sm text-slate-400 mt-2 font-medium">{currentNode.data.label as string}</p>
                  {!currentNode.data.targetFlowId && (
                    <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-bold border border-red-100">
                      ERROR: No target flow configured in this node.
                    </div>
                  )}
                </div>
              )}

              {/* Result node */}
              {isResult && (
                <div className={`p-8 rounded-2xl flex flex-col items-center text-center gap-4 ${isGoodResult ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {isGoodResult ? <CheckCircle size={48} className="text-primary-green" /> : <AlertCircle size={48} className="text-primary-danger" />}
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest opacity-70 mb-1">
                      {currentNode.data.section as string || "Process Conclusion"}
                    </p>
                    <h3 className="text-3xl font-black">{currentNode.data.title as string}</h3>
                    <p className="mt-4 text-sm font-semibold opacity-80 whitespace-pre-line">
                      {String(currentNode.data.summary || "").replace(/\{\{([\w]+)\}\}/g, (_, key) => context[key] || `[${key} not provided]`)}
                    </p>
                  </div>

                  {callStack.length > 0 ? (
                    <button
                      onClick={() => returnToParent(currentNode.data.title as string || "")}
                      className="mt-6 flex items-center gap-2 px-8 py-4 bg-white border-2 border-slate-200 rounded-full shadow-md text-lg font-black text-slate-800 hover:shadow-lg hover:bg-slate-50 transition-all active:scale-95 animate-pulse"
                    >
                      Continue <ChevronRight size={20} />
                    </button>
                  ) : (
                    <button
                      onClick={resetSim}
                      className="mt-6 flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full shadow-sm text-sm font-bold text-slate-700 hover:shadow-md hover:bg-slate-50 transition-all active:scale-95"
                    >
                      <RotateCcw size={16} /> Restart Simulation
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="mt-8 space-y-3">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Analysis History</p>
            {history.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-sm">
                <span className="font-bold text-slate-300 w-4">{idx + 1}</span>
                <span className="text-slate-600 truncate flex-1 font-medium">{item.q}</span>
                <span className="font-black text-primary-blue bg-blue-50 px-3 py-1 rounded-lg text-xs border border-blue-100">{item.a}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
