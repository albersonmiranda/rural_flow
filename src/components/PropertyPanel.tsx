import type { FlowNode, FlowEdge } from "../types/flow";
import { Trash2 } from "lucide-react";
import { getFlows } from "../utils/storage";

interface PropertyPanelProps {
  selectedNode?: FlowNode;
  selectedEdge?: FlowEdge;
  nodes?: FlowNode[];
  updateNode: (id: string, partialData: Record<string, unknown>) => void;
  updateEdge: (id: string, label: string, data?: Record<string, any>) => void;
  deleteNode: (id: string) => void;
  deleteEdge: (id: string) => void;
}

export function PropertyPanel({ selectedNode, selectedEdge, nodes = [], updateNode, updateEdge, deleteNode, deleteEdge }: PropertyPanelProps) {

  const handleChange = (field: string, value: unknown) => {
    if (selectedNode) {
      updateNode(selectedNode.id, { [field]: value });
    }
  };

  const handleEdgeChange = (value: string, field: 'label' | 'conditions' = 'label') => {
    if (selectedEdge) {
      if (field === 'label') {
        updateEdge(selectedEdge.id, value, selectedEdge.data);
      } else {
        updateEdge(selectedEdge.id, selectedEdge.label as string || "", { conditions: value });
      }
    }
  };

  const edgeSourceNode = selectedEdge ? nodes.find(n => n.id === selectedEdge.source) : null;

  return (
    <aside className="w-[320px] bg-white border-l border-slate-200 flex flex-col shadow-[-4px_0_16px_rgba(0,0,0,0.05)] z-10 font-sans">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <h3 className="text-sm font-bold text-slate-800">{selectedNode ? "Editar Nó" : "Editar Conexão"}</h3>
        <span className="text-[10px] text-slate-400 font-mono bg-slate-200 px-2 py-0.5 rounded-full">
          #{selectedNode ? selectedNode.id.split('_')[1] || selectedNode.id : selectedEdge?.id.split('_')[1] || selectedEdge?.id}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
        {/* Conectores */}
        {selectedEdge && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Rótulo da Conexão</label>
              <input
                type="text"
                placeholder="Ex: Culturas de Verão"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all"
                value={String(selectedEdge.label || "")}
                onChange={(e) => handleEdgeChange(e.target.value, 'label')}
              />
            </div>

            {(edgeSourceNode?.data.kind === "input" || edgeSourceNode?.data.kind === "flowCall") && (
              <div className={`flex flex-col gap-1.5 p-3 rounded-xl border ${edgeSourceNode.data.kind === "input" ? "bg-purple-50 border-purple-100" : "bg-amber-50 border-amber-100"}`}>
                <label className={`text-xs font-bold uppercase flex items-center justify-between ${edgeSourceNode.data.kind === "input" ? "text-purple-700" : "text-amber-700"}`}>
                  <span>{edgeSourceNode.data.kind === "input" ? "Itens deste grupo" : "Títulos de Resultado"}</span>
                  <span className={`text-[9px] font-normal normal-case bg-white px-1.5 py-0.5 rounded border ${edgeSourceNode.data.kind === "input" ? "text-purple-400 border-purple-100" : "text-amber-400 border-amber-100"}`}>1 por linha</span>
                </label>
                <textarea
                  rows={6}
                  placeholder={edgeSourceNode.data.kind === "input" ? "Soja\nMilho\nCafé" : "Elegível\nNão Elegível"}
                  className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 transition-all resize-none font-mono leading-relaxed ${edgeSourceNode.data.kind === "input" ? "border-purple-200 focus:border-purple-500 focus:ring-purple-500" : "border-amber-200 focus:border-amber-500 focus:ring-amber-500"}`}
                  value={String((selectedEdge.data as any)?.conditions || "")}
                  onChange={(e) => handleEdgeChange(e.target.value, 'conditions')}
                />
              </div>
            )}
          </div>
        )}

        {/* Nó inicial */}
        {selectedNode && selectedNode.data.kind === "start" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">Rótulo Central</label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all"
              value={String(selectedNode.data.label || "")}
              onChange={(e) => handleChange("label", e.target.value)}
            />
          </div>
        )}

        {/* Nó de decisão */}
        {selectedNode && selectedNode.data.kind === "decision" && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Pergunta</label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all resize-none"
                value={String(selectedNode.data.question || "")}
                onChange={(e) => handleChange("question", e.target.value)}
              />
            </div>

            {/* As opções de resposta são criadas arrastando conectores deste nó para o próximo e o texto do conector será a opção. */}
            {/* O problema disso é que você tem que ter um próximo nó para criar as opções do anterior, porque o conector só é criado quando a conexão é completada. */}
            {/* TODO: Avaliar a possibilidade de criar as opções do nó de decisão sem um nó de saída */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 italic text-xs text-blue-800 font-medium">
              As opções de resposta são criadas arrastando linhas de conexão deste nó para o próximo. O texto da conexão será a opção.
            </div>
          </>
        )}

        {/* Nó de lista */}
        {selectedNode && selectedNode.data.kind === "input" && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Pergunta / Rótulo</label>
              <textarea
                rows={2}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all resize-none"
                value={String(selectedNode.data.question || "")}
                onChange={(e) => handleChange("question", e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Nome da Variável</label>
              <input
                type="text"
                placeholder="Ex: cultura"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 font-mono focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-bold text-purple-600"
                value={String(selectedNode.data.variableName || "")}
                onChange={(e) => handleChange("variableName", e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
              />
            </div>

            <div className="p-3 bg-purple-50 rounded-lg border border-purple-100 italic text-xs text-purple-800 font-medium">
              Agora, as opções desse nó são configuradas nas <b>Conexões (linhas)</b>. Conecte este nó a outro, selecione a linha de conexão e digite quais itens pertencem àquela rota.
            </div>
          </>
        )}

        {/* Chama fluxo (vlw CBS) */}
        {selectedNode && selectedNode.data.kind === "flowCall" && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Rótulo do Nó</label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-bold"
                value={String(selectedNode.data.label || "")}
                onChange={(e) => handleChange("label", e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Fluxo Alvo</label>
              <select
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                value={String(selectedNode.data.targetFlowId || "")}
                onChange={(e) => handleChange("targetFlowId", e.target.value)}
              >
                <option value="">-- Selecione um fluxo --</option>
                {getFlows().map((f: any) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 italic text-xs text-amber-800 font-medium">
              Conecte as saídas deste nó apontando para os possíveis resultados do Subfluxo. Na linha de conexão, digite o <b>Título do Resultado</b> do subfluxo que acionará o caminho.
            </div>
          </>
        )}

        {/* Nó resultado */}
        {selectedNode && selectedNode.data.kind === "result" && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Resultado</label>
              <select
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all"
                value={selectedNode.data.eligible ? "true" : "false"}
                onChange={(e) => handleChange("eligible", e.target.value === "true")}
              >
                <option value="true">✅ Elegível</option>
                <option value="false">❌ Não elegível</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Título da Linha</label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all"
                value={String(selectedNode.data.title || "")}
                onChange={(e) => handleChange("title", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Normativo (Seção)</label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all"
                value={String(selectedNode.data.section || "")}
                placeholder="Ex: MCR 10.3"
                onChange={(e) => handleChange("section", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Resumo</label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-banestes-blue focus:ring-1 focus:ring-banestes-blue transition-all resize-none"
                value={String(selectedNode.data.summary || "")}
                onChange={(e) => handleChange("summary", e.target.value)}
              />
            </div>
          </>
        )}
      </div>

      <div className="p-5 border-t border-slate-100 bg-slate-50">
        <button
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:text-red-700 rounded-lg font-bold text-sm transition-all"
          onClick={() => {
            if (selectedNode) deleteNode(selectedNode.id);
            if (selectedEdge) deleteEdge(selectedEdge.id);
          }}
        >
          <Trash2 size={16} /> {selectedNode ? "Excluir Nó" : "Excluir Conexão"}
        </button>
      </div>
    </aside>
  );
}
