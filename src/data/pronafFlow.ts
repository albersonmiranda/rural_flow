import type { FlowNode, FlowEdge } from "../types/flow";

/* Exemplo subfluxo PRONAF */
/* Para salvar um, copie do navegador em Application/Local storage */

export const initialNodes: FlowNode[] = [



  {
    id: "d1",
    type: "decisionNode",
    position: { x: 325, y: 140 },
    data: {
      kind: "decision",
      question: "O produtor possui DAP válida?",
      options: [
        { label: "Sim", targetNodeId: "d2" },
        { label: "Não", targetNodeId: "r_ineligible" },
      ],
    },
  },

  {
    id: "r_ineligible",
    type: "resultNode",
    position: { x: 750, y: 140 },
    data: {
      kind: "result",
      title: "Não elegível ao PRONAF",
      section: "MCR 10-02",
      summary:
        "O produtor precisa obter a DAP junto aos agentes credenciados pelo MDA antes de acessar qualquer linha do PRONAF.",
      eligible: false,
    },
  },

  {
    id: "d2",
    type: "decisionNode",
    position: { x: 250, y: 340 },
    data: {
      kind: "decision",
      question: "Qual o grupo da DAP?",
      options: [
        { label: "Grupo A (assentado PNRA / PNCF)", targetNodeId: "d3_a" },
        { label: "Grupo B (renda ≤ R$ 6 mil)", targetNodeId: "r_grupo_b" },
        {
          label: "Grupo A/C",
          targetNodeId: "r_grupo_ac",
        },
        {
          label: "Demais agricultores familiares (renda > R$ 6 mil ≤ R$ 110 mil)",
          targetNodeId: "d4_finalidade",
        },
      ],
    },
  },


  {
    id: "r_grupo_b",
    type: "resultNode",
    position: { x: -200, y: 620 },
    data: {
      kind: "result",
      title: "Microcrédito Produtivo Rural (Grupo B)",
      section: "MCR 10-13",
      summary:
        "Crédito de investimento para atividades agropecuárias e não-agropecuárias de agricultores familiares com renda bruta anual de até R$ 6 mil.",
      eligible: true,
      details: {
        "Limite": "Até R$ 2.500,00 por operação",
        "Juros": "0,5% a.a.",
        "Prazo": "Até 2 anos",
        "Bônus de adimplência": "25% sobre cada parcela paga até o vencimento",
      },
    },
  },


  {
    id: "r_grupo_ac",
    type: "resultNode",
    position: { x: -200, y: 340 },
    data: {
      kind: "result",
      title: "Custeio (Grupo A/C)",
      section: "MCR 10-17",
      summary:
        "Crédito de custeio para assentados PNRA ou beneficiários do PNCF que já contrataram investimento no Grupo A.",
      eligible: true,
      details: {
        "Juros": "1,5% a.a.",
        "Prazo": "Até 2 anos",
      },
    },
  },

  {
    id: "d3_a",
    type: "decisionNode",
    position: { x: 100, y: 620 },
    data: {
      kind: "decision",
      question: "Qual a finalidade do crédito para o Grupo A?",
      options: [
        {
          label: "Investimento para estruturação",
          targetNodeId: "r_grupo_a_inv",
        },
        { label: "Custeio", targetNodeId: "r_grupo_ac" },
      ],
    },
  },

  {
    id: "r_grupo_a_inv",
    type: "resultNode",
    position: { x: -200, y: 870 },
    data: {
      kind: "result",
      title: "Investimento (Grupo A)",
      section: "MCR 10-17",
      summary:
        "Crédito de investimento para estruturação de assentados PNRA ou beneficiários do PNCF (primeira operação).",
      eligible: true,
      details: {
        "Limite": "Até R$ 25.000,00",
        "Juros": "0,5% a.a.",
        "Prazo": "Até 10 anos com até 5 anos de carência",
        "Bônus adimplência": "40% sobre cada parcela",
      },
    },
  },

  {
    id: "d4_finalidade",
    type: "decisionNode",
    position: { x: 550, y: 620 },
    data: {
      kind: "decision",
      question: "Qual a finalidade do crédito?",
      options: [
        { label: "Custeio", targetNodeId: "r_custeio" },
        { label: "Investimento", targetNodeId: "d5_investimento" },
        { label: "Comercialização", targetNodeId: "r_comercializacao" },
      ],
    },
  },

  {
    id: "r_custeio",
    type: "resultNode",
    position: { x: 350, y: 870 },
    data: {
      kind: "result",
      title: "Pronaf Custeio",
      section: "MCR 10-04",
      summary:
        "Crédito de custeio para financiar atividades agropecuárias e de beneficiamento/industrialização.",
      eligible: true,
      details: {
        "Limite": "Até R$ 100.000,00",
        "Juros": "1,5% a 4,5% a.a. conforme a faixa",
        "Prazo": "Até 2 anos",
      },
    },
  },

  {
    id: "r_comercializacao",
    type: "resultNode",
    position: { x: 1200, y: 870 },
    data: {
      kind: "result",
      title: "Pronaf Custeio / Comercialização (Agroindústrias Familiares)",
      section: "MCR 10-11",
      summary:
        "Crédito para custeio e comercialização da produção de agroindústrias familiares.",
      eligible: true,
      details: {
        "Juros": "4% a.a.",
        "Prazo": "Até 1 ano",
      },
    },
  },

  {
    id: "d5_investimento",
    type: "decisionNode",
    position: { x: 600, y: 870 },
    data: {
      kind: "decision",
      question: "Qual o perfil ou atividade específica do investimento?",
      options: [
        { label: "Agroindústria", targetNodeId: "r_agroind" },
        { label: "Sistemas agroflorestais", targetNodeId: "r_floresta" },
        { label: "Convivência com o Semi-Árido", targetNodeId: "r_semiarido" },
        { label: "Mulher", targetNodeId: "r_mulher" },
        { label: "Jovem (16–29 anos)", targetNodeId: "r_jovem" },
        { label: "Agroecologia", targetNodeId: "r_agroecologia" },
        { label: "Produção de alimentos", targetNodeId: "r_mais_alimentos" },
        { label: "Investimento padrão", targetNodeId: "r_inv_padrao" },
      ],
    },
  },

  {
    id: "r_agroind",
    type: "resultNode",
    position: { x: -100, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Agroindústria",
      section: "MCR 10-06",
      summary:
        "Investimento para agregação de renda à atividade rural, incluindo beneficiamento, processamento e comercialização da produção.",
      eligible: true,
      details: {
        "Limite individual": "Até R$ 10.000,00",
        "Limite coletivo": "Até R$ 10 milhões",
        "Juros": "1% a 2% a.a.",
        "Prazo": "Até 10 anos com até 3 anos de carência",
      },
    },
  },
  {
    id: "r_floresta",
    type: "resultNode",
    position: { x: 200, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Floresta",
      section: "MCR 10-07",
      summary:
        "Investimento em sistemas agroflorestais, exploração extrativista ecologicamente sustentável, plano de manejo e silvicultura.",
      eligible: true,
      details: {
        "Limite": "Até R$ 12.000,00",
        "Juros": "1% a.a.",
        "Prazo": "Até 12 anos com até 8 anos de carência",
      },
    },
  },
  {
    id: "r_semiarido",
    type: "resultNode",
    position: { x: 500, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Semi-Árido",
      section: "MCR 10-08",
      summary:
        "Investimento em obras hídricas e projetos de convivência com o semi-árido, inclusive cisternas e pequenos açudes.",
      eligible: true,
      details: {
        "Limite": "Até R$ 10.000,00",
        "Juros": "1% a.a.",
        "Prazo": "Até 10 anos com até 3 anos de carência",
      },
    },
  },
  {
    id: "r_mulher",
    type: "resultNode",
    position: { x: 800, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Mulher",
      section: "MCR 10-09",
      summary:
        "Investimento para atividades exploradas por mulheres agricultoras familiares, independente do estado civil.",
      eligible: true,
      details: {
        "Limite": "Conforme a linha de investimento aplicável",
        "Juros": "1% a 4% a.a.",
        "Prazo": "Até 10 anos com até 5 anos de carência",
      },
    },
  },
  {
    id: "r_jovem",
    type: "resultNode",
    position: { x: 1100, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Jovem",
      section: "MCR 10-10",
      summary:
        "Investimento destinado a jovens de 16 a 29 anos integrantes de unidades familiares beneficiárias do Pronaf.",
      eligible: true,
      details: {
        "Limite": "Até R$ 10.000,00",
        "Juros": "1% a.a.",
        "Prazo": "Até 10 anos com até 5 anos de carência",
      },
    },
  },
  {
    id: "r_agroecologia",
    type: "resultNode",
    position: { x: 1400, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Agroecologia",
      section: "MCR 10-14",
      summary:
        "Investimento em sistemas de produção agroecológicos ou orgânicos, incluindo custos de implantação e manutenção.",
      eligible: true,
      details: {
        "Limite": "Até R$ 130.000,00",
        "Juros": "1% a 2% a.a.",
        "Prazo": "Até 10 anos com até 3 anos de carência",
      },
    },
  },
  {
    id: "r_mais_alimentos",
    type: "resultNode",
    position: { x: 1700, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Mais Alimentos",
      section: "MCR 10-18",
      summary:
        "Investimento para produção de alimentos: açafrão, arroz, feijão, mandioca, milho, trigo, pecuária leiteira, fruticultura, olericultura, entre outros.",
      eligible: true,
      details: {
        "Limite": "Até R$ 130.000,00",
        "Juros": "2% a.a.",
        "Prazo": "Até 10 anos com até 3 anos de carência",
      },
    },
  },
  {
    id: "r_inv_padrao",
    type: "resultNode",
    position: { x: 2000, y: 1200 },
    data: {
      kind: "result",
      title: "Pronaf Investimento (Padrão)",
      section: "MCR 10-05",
      summary:
        "Investimento para implantação, ampliação, recuperação de infraestrutura produtiva não coberta por linhas especiais.",
      eligible: true,
      details: {
        "Limite": "Até R$ 130.000,00",
        "Juros": "2% a 4% a.a.",
        "Prazo": "Até 10 anos com até 3 anos de carência",
      },
    },
  },
];

/* Conectores */

export const initialEdges: FlowEdge[] = [
  // Start → DAP
  { id: "e-start-d1", source: "start", target: "d1", animated: true },

  // DAP → Sim / Não
  { id: "e-d1-d2", source: "d1", target: "d2", label: "Sim" },
  { id: "e-d1-inelig", source: "d1", target: "r_ineligible", label: "Não" },

  // Grupo
  { id: "e-d2-d3a", source: "d2", target: "d3_a", label: "Grupo A" },
  { id: "e-d2-rb", source: "d2", target: "r_grupo_b", label: "Grupo B" },
  { id: "e-d2-rac", source: "d2", target: "r_grupo_ac", label: "A/C" },
  { id: "e-d2-d4", source: "d2", target: "d4_finalidade", label: "Demais" },

  // Grupo A finalidade
  { id: "e-d3a-inv", source: "d3_a", target: "r_grupo_a_inv", label: "Investimento" },
  { id: "e-d3a-custeio", source: "d3_a", target: "r_grupo_ac", label: "Custeio" },

  // Finalidade demais
  { id: "e-d4-custeio", source: "d4_finalidade", target: "r_custeio", label: "Custeio" },
  { id: "e-d4-inv", source: "d4_finalidade", target: "d5_investimento", label: "Investimento" },
  { id: "e-d4-comerc", source: "d4_finalidade", target: "r_comercializacao", label: "Comercialização" },

  // Investimento sub-linhas
  { id: "e-d5-agroind", source: "d5_investimento", target: "r_agroind", label: "Agroindústria" },
  { id: "e-d5-floresta", source: "d5_investimento", target: "r_floresta", label: "Floresta" },
  { id: "e-d5-semiarido", source: "d5_investimento", target: "r_semiarido", label: "Semi-Árido" },
  { id: "e-d5-mulher", source: "d5_investimento", target: "r_mulher", label: "Mulher" },
  { id: "e-d5-jovem", source: "d5_investimento", target: "r_jovem", label: "Jovem" },
  { id: "e-d5-agroeco", source: "d5_investimento", target: "r_agroecologia", label: "Agroecologia" },
  { id: "e-d5-mais", source: "d5_investimento", target: "r_mais_alimentos", label: "Mais Alimentos" },
  { id: "e-d5-padrao", source: "d5_investimento", target: "r_inv_padrao", label: "Padrão" },
];
