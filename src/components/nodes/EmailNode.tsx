import { Handle, Position } from "@xyflow/react";
import { Mail } from "lucide-react";
import type { FlowNode } from "../../types/flow";

interface EmailNodeProps {
  data: FlowNode["data"];
}

export function EmailNode({ data }: EmailNodeProps) {
  return (
    <div className="bg-white border-2 border-sky-400/50 rounded-2xl p-4 shadow-lg min-w-[280px] font-sans relative">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-sky-500 border-2 border-white"
      />
      
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-sky-100 text-sky-600 rounded-lg">
          <Mail size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest">Automatic Email</span>
          <span className="font-black text-slate-800 leading-tight">
            {String(data.recipient || "New Email")}
          </span>
        </div>
      </div>
      
      <div className="text-xs text-slate-500 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2 italic">
        "{String((data as any).body || "No content...")}"
      </div>

      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-sky-500 border-2 border-white"
      />
    </div>
  );
}
