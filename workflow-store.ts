import { createStore } from "zustand/vanilla";
import type { WorkflowEdge, WorkflowNode } from "./workflow-engine";

export type WorkflowNodeType = WorkflowNode["type"];
export const WORKFLOW_NODE_TYPES: WorkflowNodeType[] = [
  "start",
  "task",
  "approval",
  "condition",
  "end",
];

type NodeConnection = {
  source: string;
  target: string;
};

type WorkflowStoreState = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  addNode: (type: WorkflowNodeType) => string;
  updateNode: (id: string, data: Record<string, any>) => void;
  deleteNode: (id: string) => void;
  connectNodes: (connection: NodeConnection) => void;
  setSelectedNode: (id: string | null) => void;
};

function createDefaultNodeData(type: WorkflowNodeType): Record<string, any> {
  switch (type) {
    case "start":
      return { title: "Start", role: "", label: "Start", createdAt: Date.now() };
    case "task":
      return {
        title: "New Task",
        role: "",
        label: "New Task",
        assignee: null,
        status: "pending",
      };
    case "approval":
      return {
        title: "Approval",
        role: "",
        label: "Approval",
        approver: null,
        approved: false,
      };
    case "condition":
      return { title: "Condition", role: "", label: "Condition", expression: "true" };
    case "end":
      return { title: "End", role: "", label: "End", completed: false };
    default:
      return {};
  }
}

let nodeIdCounter = 0;

function getDefaultNodePosition(index: number): { x: number; y: number } {
  return {
    x: index * 220,
    y: 120,
  };
}

function createNode(type: WorkflowNodeType, existingNodes: WorkflowNode[]): WorkflowNode {
  const nextId = generateNodeId(existingNodes);
  const { x, y } = getDefaultNodePosition(existingNodes.length);

  return {
    id: nextId,
    type,
    data: {
      ...createDefaultNodeData(type),
      x,
      y,
    },
  };
}

function generateNodeId(existingNodes: WorkflowNode[]): string {
  let candidateId = "";

  do {
    nodeIdCounter += 1;
    candidateId = `node_${Date.now()}_${nodeIdCounter}`;
  } while (existingNodes.some((node) => node.id === candidateId));

  return candidateId;
}

export const workflowStore = createStore<WorkflowStoreState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  addNode: (type) => {
    const nextNode = createNode(type, get().nodes);

    set((state) => ({
      ...state,
      nodes: [...state.nodes, nextNode],
    }));

    return nextNode.id;
  },

  updateNode: (id, data) => {
    set((state) => ({
      ...state,
      nodes: state.nodes.map((node) =>
        node.id === id
          ? {
              ...node,
              data: {
                ...node.data,
                ...data,
              },
            }
          : node,
      ),
    }));
  },

  deleteNode: (id) => {
    set((state) => ({
      ...state,
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter((edge) => edge.source !== id && edge.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    }));
  },

  connectNodes: (connection) => {
    set((state) => {
      const sourceExists = state.nodes.some((node) => node.id === connection.source);
      const targetExists = state.nodes.some((node) => node.id === connection.target);

      if (!sourceExists || !targetExists) {
        throw new Error(
          `Cannot connect unknown node(s): ${connection.source} -> ${connection.target}`,
        );
      }

      const edgeExists = state.edges.some(
        (edge) =>
          edge.source === connection.source && edge.target === connection.target,
      );

      if (edgeExists) {
        return state;
      }

      return {
        ...state,
        edges: [...state.edges, { source: connection.source, target: connection.target }],
      };
    });
  },

  setSelectedNode: (id) => {
    set((state) => ({
      ...state,
      selectedNodeId: id,
    }));
  },
}));
