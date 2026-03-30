import { Handle, Position } from "@xyflow/react";
import { CheckCircle, AlertCircle } from "lucide-react";
import type { FlowNodeData } from "../../types/flow";

export function ResultNode({ data }: { data: FlowNodeData }) {
  const isGood = data.eligible;

  return (
    <div className={`relative min-w-[250px] bg-white border-2 rounded-xl shadow-md overflow-hidden ${isGood ? 'border-primary-green' : 'border-primary-danger'}`}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className={`!w-3 !h-3 !bg-white !border-2 ${isGood ? '!border-primary-green' : '!border-primary-danger'}`}
      />
      
      <div className={`p-4 flex flex-col items-center text-center gap-2 ${isGood ? 'bg-green-50' : 'bg-red-50'}`}>
        {isGood ? <CheckCircle size={28} className="text-primary-green" /> : <AlertCircle size={28} className="text-primary-danger" />}
        
        <div>
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isGood ? 'text-green-600' : 'text-red-600'}`}>
            {isGood ? 'Positive Result' : 'Negative Result'}
          </span>
          <h3 className="text-lg font-black text-slate-800 leading-tight mt-1">{data.title as string}</h3>
        </div>
      </div>
    </div>
  );
}
