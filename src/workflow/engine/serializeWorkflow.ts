import type { WorkflowGraph } from '../../types/workflow';

const serializeWorkflow = (graph: WorkflowGraph): string => {
  return JSON.stringify(
    {
      nodes: graph.nodes.map((node) => ({
        id: node.id,
        type: node.type,
        data: node.data,
      })),
      edges: graph.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
      })),
    },
    null,
    2,
  );
};

export { serializeWorkflow };
