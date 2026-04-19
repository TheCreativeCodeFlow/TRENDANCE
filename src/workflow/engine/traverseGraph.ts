import type { WorkflowExecutionStep, WorkflowGraph } from '../../types/workflow';
import { findStartNode } from './validateGraph';

const traverseWorkflow = (graph: WorkflowGraph): WorkflowExecutionStep[] => {
  const adjacency = new Map<string, string[]>();
  const nodeLookup = new Map(graph.nodes.map((node) => [node.id, node]));

  graph.nodes.forEach((node) => {
    adjacency.set(node.id, []);
  });

  graph.edges.forEach((edge) => {
    const neighbors = adjacency.get(edge.source) ?? [];
    neighbors.push(edge.target);
    adjacency.set(edge.source, neighbors);
  });

  const startNode = findStartNode(graph.nodes);
  if (!startNode) {
    return [];
  }

  const queue = [startNode.id];
  const visited = new Set<string>();

  const steps: WorkflowExecutionStep[] = [];

  while (queue.length > 0) {
    const nodeId = queue.shift();

    if (!nodeId) {
      break;
    }

    const node = nodeLookup.get(nodeId);

    if (!node) {
      continue;
    }

    if (visited.has(nodeId)) {
      continue;
    }

    visited.add(nodeId);

    steps.push({
      step: steps.length + 1,
      nodeId: node.id,
      type: node.type,
    });

    for (const nextNodeId of adjacency.get(nodeId) ?? []) {
      if (!visited.has(nextNodeId)) {
        queue.push(nextNodeId);
      }
    }
  }

  return steps;
};

export { traverseWorkflow };
