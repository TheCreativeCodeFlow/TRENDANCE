type WorkflowNodeType = "start" | "task" | "approval" | "condition" | "end";

export type WorkflowNode = {
  id: string;
  type: WorkflowNodeType;
  data: Record<string, any>;
};

export type WorkflowEdge = {
  source: string;
  target: string;
};

export type Workflow = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export function findStartNode(nodes: WorkflowNode[]): WorkflowNode {
  const startNode = nodes.find((node) => node.type === "start");

  if (!startNode) {
    throw new Error("Workflow must contain a start node.");
  }

  return startNode;
}

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): void {
  const startNodes = nodes.filter((node) => node.type === "start");

  if (startNodes.length === 0) {
    throw new Error("Workflow is invalid: no start node found.");
  }

  if (startNodes.length > 1) {
    throw new Error("Workflow must contain exactly one start node.");
  }

  if (edges.length < 1) {
    throw new Error("Workflow is invalid: no edges found.");
  }
}

export function traverseWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
  startId: string,
): string[] {
  const nodeIds = new Set(nodes.map((node) => node.id));

  if (!nodeIds.has(startId)) {
    throw new Error(`Start node with id \"${startId}\" was not found.`);
  }

  const adjacency = new Map<string, string[]>();

  for (const edge of edges) {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      throw new Error(
        `Edge references unknown node(s): ${edge.source} -> ${edge.target}`,
      );
    }

    const targets = adjacency.get(edge.source) ?? [];
    targets.push(edge.target);
    adjacency.set(edge.source, targets);
  }

  const orderedNodeIds: string[] = [];
  const visited = new Set<string>();
  const queue: string[] = [startId];

  while (queue.length > 0) {
    const currentId = queue.shift() as string;

    if (visited.has(currentId)) {
      continue;
    }

    visited.add(currentId);
    orderedNodeIds.push(currentId);

    const nextTargets = adjacency.get(currentId) ?? [];
    for (const targetId of nextTargets) {
      if (!visited.has(targetId)) {
        queue.push(targetId);
      }
    }
  }

  return orderedNodeIds;
}

export function simulate(workflow: Workflow): Array<{ step: number; nodeId: string }> {
  validateWorkflow(workflow.nodes, workflow.edges);

  const startNode = findStartNode(workflow.nodes);
  const orderedNodeIds = traverseWorkflow(workflow.nodes, workflow.edges, startNode.id);

  return orderedNodeIds.map((nodeId, index) => ({
    step: index + 1,
    nodeId,
  }));
}

const exampleWorkflow: Workflow = {
  nodes: [
    { id: "n1", type: "start", data: { label: "Start" } },
    { id: "n2", type: "task", data: { label: "Collect Data" } },
    { id: "n3", type: "approval", data: { label: "Manager Approval" } },
    { id: "n4", type: "condition", data: { label: "Approved?" } },
    { id: "n5", type: "task", data: { label: "Finalize" } },
    { id: "n6", type: "end", data: { label: "End" } },
  ],
  edges: [
    { source: "n1", target: "n2" },
    { source: "n2", target: "n3" },
    { source: "n3", target: "n4" },
    { source: "n4", target: "n5" },
    { source: "n5", target: "n6" },
  ],
};

const simulationOutput = simulate(exampleWorkflow);
console.log("Simulation output:", simulationOutput);
