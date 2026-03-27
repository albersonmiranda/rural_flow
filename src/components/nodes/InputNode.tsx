import { Handle, Position } from "@xyflow/react";
import { Keyboard } from "lucide-react";
import type { FlowNode } from "../../types/flow";

interface InputNodeProps {
  data: FlowNode["data"];
}

export function InputNode({ data }: InputNodeProps) {
  return (
    <div className="bg-white border-2 border-banestes-blue/30 rounded-2xl p-4 shadow-lg min-w-[280px] font-sans relative">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-banestes-blue border-2 border-white"
      />
      
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
          <Keyboard size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Coleta de Dados</span>
          <span className="font-black text-slate-800 leading-tight">
            {String(data.question || "Nova Entrada")}
          </span>
        </div>
      </div>
      
      <div className="text-xs text-slate-500 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2">
        Variável: <span className="font-mono text-purple-600">{String(data.variableName || "var")}</span>
      </div>

      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-banestes-blue border-2 border-white"
      />
    </div>
  );
}
