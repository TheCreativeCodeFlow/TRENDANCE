import { create } from 'zustand';

import { getNodeDefinition } from '../nodes/nodeRegistry';
import type {
  WorkflowConnection,
  WorkflowEdge,
  WorkflowFieldValue,
  WorkflowNode,
  WorkflowNodeData,
  WorkflowNodeType,
  WorkflowPosition,
} from '../types/workflow';

type WorkflowNodeConfig = Record<string, WorkflowFieldValue>;

interface WorkflowNodePresentationData {
  label: string;
  config: WorkflowNodeConfig;
  position: WorkflowPosition;
}

interface WorkflowStoreState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  addNode: (type: WorkflowNodeType) => string;
  updateNode: (id: string, data: WorkflowNodeData) => void;
  deleteNode: (id: string) => void;
  connectNodes: (connection: WorkflowConnection) => string;
  setSelectedNode: (id: string | null) => void;
  setNodePosition: (id: string, position: WorkflowPosition) => void;
  removeEdge: (id: string) => void;
}

const createEdgeId = (source: string, target: string): string =>
  `${source}__${target}__${crypto.randomUUID()}`;

const createSuggestedPosition = (index: number): WorkflowPosition => ({
  x: 80 + (index % 3) * 260,
  y: 80 + Math.floor(index / 3) * 140,
});

const normalizeNodeData = (
  data: WorkflowNodeData,
  fallbackLabel: string,
  fallbackPosition: WorkflowPosition,
): WorkflowNodePresentationData => {
  const label = typeof data.label === 'string' ? data.label : fallbackLabel;
  const configValue = data.config;
  const config: WorkflowNodeConfig =
    configValue && typeof configValue === 'object'
      ? (configValue as WorkflowNodeConfig)
      : {};

  const positionValue = data.position;
  const position: WorkflowPosition =
    positionValue &&
    typeof positionValue === 'object' &&
    typeof (positionValue as WorkflowPosition).x === 'number' &&
    typeof (positionValue as WorkflowPosition).y === 'number'
      ? (positionValue as WorkflowPosition)
      : fallbackPosition;

  return {
    label,
    config,
    position,
  };
};

export const useWorkflowStore = create<WorkflowStoreState>((set) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  addNode: (type) => {
    const nextId = crypto.randomUUID();

    set((state) => ({
      selectedNodeId: nextId,
      nodes: [
        ...state.nodes,
        (() => {
          const definition = getNodeDefinition(type);
          const fallbackPosition = createSuggestedPosition(state.nodes.length);
          const normalizedData = normalizeNodeData(
            definition?.defaultData ?? {},
            definition?.label ?? type,
            fallbackPosition,
          );

          return {
            id: nextId,
            type,
            data: {
              ...normalizedData,
            },
          };
        })(),
      ],
    }));

    return nextId;
  },
  updateNode: (id, data) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id !== id) {
          return node;
        }

        return {
          ...node,
          data: {
            ...node.data,
            ...data,
          },
        };
      }),
    }));
  },
  deleteNode: (id) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter((edge) => edge.source !== id && edge.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    }));
  },
  connectNodes: ({ source, target }) => {
    const edgeId = createEdgeId(source, target);

    set((state) => ({
      edges: [
        ...state.edges,
        {
          id: edgeId,
          source,
          target,
        },
      ],
    }));

    return edgeId;
  },
  setSelectedNode: (id) => {
    set({ selectedNodeId: id });
  },
  setNodePosition: (id, position) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id !== id) {
          return node;
        }

        return {
          ...node,
          data: {
            ...node.data,
            position,
          },
        };
      }),
    }));
  },
  removeEdge: (id) => {
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== id),
    }));
  },
}));
