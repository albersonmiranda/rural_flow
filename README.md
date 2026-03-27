# Rural Flow - Editor de Fluxo Operacional para Crédito Rural

O **Rural Flow** é um protótipo interativo e dinâmico desenvolvido para simplificar a análise de elegibilidade e o direcionamento de linhas de crédito rural. O projeto substitui planilhas complexas por um editor visual intuitivo.

## Funcionalidades

- **Editor de Fluxo Visual**: Interface drag-and-drop baseada em nós para criar árvores de decisão complexas.
- **Formulários para Entrevista**: Interface focada no gerente, convertendo o fluxograma em uma experiência de formulários guiada.
- **Roteamento Inteligente (Bucketing)**: Suporte a grandes listas de opções (ex: dezenas de empreendimentos) mapeadas diretamente em conectores.
- **Subfluxos**: Capacidade de um fluxo chamar outro, permitindo a criação de processos modulares e reutilizáveis.

## Stack

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Flow (@xyflow/react)**: Motor de visualização e manipulação de fluxogramas (nós e arestas).
- **Lucide React**: Conjunto de ícones vetoriais modernos.
- **LocalStorage API**: Como protótipo, tudo é salvo localmente no front.

## Como Executar

### Pré-requisitos

- Node.js
- npm ou yarn

### Instalação

1. Clone o repositório.
2. No diretório raiz, instale as dependências:
  ```bash
  npm install
  ```

### Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```
Acesse `http://localhost:5173` no seu navegador.

## Arquitetura

- `/src/components`: Editor, Simulador, Home, Nodes.
- `/src/types`: Definições de tipos TypeScript.
- `/src/utils`: Utilitários.
- `/src/data`: Sementes e fluxos fixos para exemplo.

---
