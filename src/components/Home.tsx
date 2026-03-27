import { useState, useEffect } from "react";
import { getFlows, deleteFlow } from "../utils/storage";
import type { FlowProject } from "../utils/storage";
import { FileText, Plus, Trash2, Clock } from "lucide-react";

interface HomeProps {
  onOpenFlow: (flowId: string) => void;
  onCreateFlow: () => void;
}

export function Home({ onOpenFlow, onCreateFlow }: HomeProps) {
  const [flows, setFlows] = useState<FlowProject[]>([]);

  useEffect(() => {
    setFlows(getFlows());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Tem certeza que deseja excluir este fluxo?")) {
      deleteFlow(id);
      setFlows(getFlows());
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8 overflow-y-auto w-full">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Meus Fluxos</h1>
          <p className="text-slate-500 mt-2 font-medium">Gerencie os fluxos de crédito e operações disponíveis no sistema.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <button 
            onClick={onCreateFlow}
            className="flex flex-col items-center justify-center p-8 bg-white border-2 border-dashed border-slate-300 rounded-2xl hover:border-banestes-blue hover:bg-blue-50 transition-all group group-hover:scale-105"
          >
            <div className="h-14 w-14 bg-blue-100 text-banestes-blue rounded-full flex items-center justify-center mb-4 group-hover:bg-banestes-blue group-hover:text-white transition-colors">
              <Plus size={32} />
            </div>
            <span className="font-bold text-slate-700 group-hover:text-banestes-blue">Novo Fluxo</span>
          </button>

          {flows.map(flow => (
            <div 
              key={flow.id}
              onClick={() => onOpenFlow(flow.id)}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer flex flex-col group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 bg-green-50 text-banestes-green rounded-xl flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <button 
                  onClick={(e) => handleDelete(flow.id, e)}
                  className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Excluir fluxo"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <h3 className="font-bold text-lg text-slate-800 leading-tight mb-2 group-hover:text-banestes-blue transition-colors">
                {flow.name}
              </h3>
              
              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} />
                  {new Date(flow.lastModified).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  {flow.nodes.length} nós
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
