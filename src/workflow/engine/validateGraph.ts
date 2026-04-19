import type {
  WorkflowGraph,
  WorkflowNode,
  WorkflowValidationResult,
} from '../../types/workflow';

const findStartNode = (nodes: WorkflowNode[]): WorkflowNode | null => {
  const startNodes = nodes.filter((node) => node.type === 'start');

  if (startNodes.length !== 1) {
    return null;
  }

  return startNodes[0];
};

const buildAdjacency = (graph: WorkflowGraph): Map<string, string[]> => {
  const adjacency = new Map<string, string[]>();

  graph.nodes.forEach((node) => {
    adjacency.set(node.id, []);
  });

  graph.edges.forEach((edge) => {
    const neighbors = adjacency.get(edge.source);
    if (!neighbors) {
      return;
    }

    neighbors.push(edge.target);
  });

  return adjacency;
};

const getReachableNodes = (
  startNodeId: string,
  adjacency: Map<string, string[]>,
): Set<string> => {
  const visited = new Set<string>();
  const stack = [startNodeId];

  while (stack.length > 0) {
    const nodeId = stack.pop();

    if (!nodeId || visited.has(nodeId)) {
      continue;
    }

    visited.add(nodeId);

    for (const next of adjacency.get(nodeId) ?? []) {
      if (!visited.has(next)) {
        stack.push(next);
      }
    }
  }

  return visited;
};

const validateWorkflow = (graph: WorkflowGraph): WorkflowValidationResult => {
  const errors: string[] = [];

  if (graph.nodes.length === 0) {
    errors.push('Workflow must contain at least one node.');
    return { isValid: false, errors };
  }

  const startNode = findStartNode(graph.nodes);
  if (!startNode) {
    errors.push('Workflow must contain exactly one start node.');
  }

  const nodeIds = new Set(graph.nodes.map((node) => node.id));

  const invalidEdges = graph.edges.filter(
    (edge) => !nodeIds.has(edge.source) || !nodeIds.has(edge.target),
  );

  if (invalidEdges.length > 0) {
    errors.push('Workflow contains broken connections (edge source/target missing).');
  }

  if (!startNode || invalidEdges.length > 0) {
    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  const adjacency = buildAdjacency(graph);
  const reachable = getReachableNodes(startNode.id, adjacency);
  const disconnectedCount = graph.nodes.filter((node) => !reachable.has(node.id)).length;

  if (disconnectedCount > 0) {
    errors.push('Workflow contains disconnected nodes that are unreachable from start.');
  }

  const missingOutgoing = graph.nodes.filter((node) => {
    if (node.type === 'end') {
      return false;
    }

    const neighbors = adjacency.get(node.id) ?? [];
    return neighbors.length === 0;
  });

  if (missingOutgoing.length > 0) {
    errors.push('Workflow contains broken connections (non-end node with no outgoing edge).');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export { findStartNode, validateWorkflow };
