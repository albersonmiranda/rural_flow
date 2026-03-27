import { type DragEvent, useCallback } from "react";
import { PlusCircle, CheckCircle, Keyboard, Workflow } from "lucide-react";

const nodeTemplates = [
  { type: "decisionNode", label: "Pergunta", icon: PlusCircle, colorClass: "text-banestes-blue bg-blue-50 hover:bg-blue-100" },
  { type: "inputNode", label: "Coleta em Lista", icon: Keyboard, colorClass: "text-purple-600 bg-purple-50 hover:bg-purple-100" },
  { type: "flowCallNode", label: "Chama Subfluxo", icon: Workflow, colorClass: "text-amber-600 bg-amber-50 hover:bg-amber-100" },
  { type: "resultNode", label: "Resultado", icon: CheckCircle, colorClass: "text-banestes-green bg-green-50 hover:bg-green-100" },
];

export function Sidebar() {
  const onDragStart = useCallback(
    (event: DragEvent, nodeType: string) => {
      event.dataTransfer.setData("application/reactflow", nodeType);
      event.dataTransfer.effectAllowed = "move";
    },
    [],
  );

  return (
    <aside className="w-[250px] flex-shrink-0 bg-white border-r border-slate-200 p-5 flex flex-col gap-4 z-10 shadow-[4px_0_15px_rgba(0,0,0,0.03)]">
      <div>
        <h3 className="text-sm font-bold text-slate-800">Componentes</h3>
        <p className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Arraste para o canvas</p>
      </div>

      <div className="flex flex-col gap-3">
        {nodeTemplates.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.type}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border border-transparent font-bold text-xs cursor-move transition-all active:scale-95 ${t.colorClass}`}
              draggable
              onDragStart={(e) => onDragStart(e, t.type)}
            >
              <Icon size={16} />
              {t.label}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
