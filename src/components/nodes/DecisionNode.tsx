import { Handle, Position } from "@xyflow/react";
import type { FlowNodeData } from "../../types/flow";

export function DecisionNode({ data }: { data: FlowNodeData }) {
  return (
    <div className="relative min-w-[250px] bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden">
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-white !border-2 !border-banestes-blue"
      />

      <div className="bg-slate-50 border-b border-slate-200 p-3">
        <span className="text-[9px] font-bold uppercase tracking-tighter text-banestes-blue">
          Pergunta
        </span>
        <p className="text-sm font-semibold text-slate-800 mt-1">
          {data.question as string}
        </p>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-white !border-2 !border-banestes-blue"
      />
    </div>
  );
}
