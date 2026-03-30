import { Handle, Position } from "@xyflow/react";
import { FileUp } from "lucide-react";
import type { FlowNode } from "../../types/flow";

interface DocumentNodeProps {
  data: FlowNode["data"];
}

export function DocumentNode({ data }: DocumentNodeProps) {
  return (
    <div className="bg-white border-2 border-slate-400/50 rounded-2xl p-4 shadow-lg min-w-[280px] font-sans relative">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-slate-500 border-2 border-white"
      />
      
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
          <FileUp size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Upload</span>
          <span className="font-black text-slate-800 leading-tight">
            {String(data.label || "Upload PDF")}
          </span>
        </div>
      </div>
      
      <div className="text-[10px] text-slate-400 font-bold bg-slate-50 p-2 rounded-lg border border-slate-100 text-center uppercase tracking-tighter">
        Supported format: PDF only
      </div>

      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-slate-500 border-2 border-white"
      />
    </div>
  );
}
