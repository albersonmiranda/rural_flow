import { Handle, Position } from "@xyflow/react";
import { Workflow } from "lucide-react";
import type { FlowNode } from "../../types/flow";

interface FlowCallNodeProps {
  data: FlowNode["data"];
}

export function FlowCallNode({ data }: FlowCallNodeProps) {
  return (
    <div className="bg-white border-2 border-amber-400/50 rounded-2xl p-4 shadow-lg min-w-[280px] font-sans relative">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-amber-500 border-2 border-white"
      />
      
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
          <Workflow size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Subfluxo</span>
          <span className="font-black text-slate-800 leading-tight">
            {String(data.label || "Chamar Fluxo")}
          </span>
        </div>
      </div>
      
      <div className="text-xs text-slate-500 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2">
        Alvo: {data.targetFlowId ? <span className="font-mono text-amber-600">{String(data.targetFlowId)}</span> : <span className="text-slate-400 italic">Não vinculado</span>}
      </div>

      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-amber-500 border-2 border-white"
      />
    </div>
  );
}
