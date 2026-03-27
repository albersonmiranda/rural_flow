import { Handle, Position } from "@xyflow/react";
import type { FlowNodeData } from "../../types/flow";

export function StartNode({ data }: { data: FlowNodeData }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-banestes-blue border-2 border-blue-800 rounded-2xl shadow-lg min-w-[200px]">
      <span className="text-white font-black text-lg text-center">{data.label as string}</span>
      <span className="mt-1 text-xs text-blue-200 font-bold uppercase tracking-wider">Início do Fluxo</span>
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="!w-3 !h-3 !bg-white !border-2 !border-blue-800" 
      />
    </div>
  );
}
