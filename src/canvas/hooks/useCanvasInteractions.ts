import {
  type EdgeChange,
  type NodeChange,
  type Connection,
  type OnConnect,
  type OnEdgesChange,
  type OnNodesChange,
  type OnSelectionChangeFunc,
} from '@xyflow/react';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useWorkflowStore } from '../../store/workflowStore';
import type {
  CanvasWorkflowEdge,
  CanvasWorkflowNode,
  WorkflowFieldValue,
  WorkflowPosition,
} from '../../types/workflow';

const getNodePosition = (data: Record<string, unknown>): WorkflowPosition => {
  const value = data.position;

  if (
    value &&
    typeof value === 'object' &&
    typeof (value as WorkflowPosition).x === 'number' &&
    typeof (value as WorkflowPosition).y === 'number'
  ) {
    return value as WorkflowPosition;
  }

  return { x: 0, y: 0 };
};

const getNodeLabel = (data: Record<string, unknown>): string => {
  return typeof data.label === 'string' ? data.label : 'Node';
};

const getNodeConfig = (
  data: Record<string, unknown>,
): Record<string, WorkflowFieldValue> => {
  const configValue = data.config;
  if (configValue && typeof configValue === 'object') {
    return configValue as Record<string, WorkflowFieldValue>;
  }

  return {};
};

const useCanvasInteractions = () => {
  const {
    nodes,
    edges,
    connectNodes,
    setSelectedNode,
    setNodePosition,
    deleteNode,
    removeEdge,
  } = useWorkflowStore(
    useShallow((state) => ({
      nodes: state.nodes,
      edges: state.edges,
      connectNodes: state.connectNodes,
      setSelectedNode: state.setSelectedNode,
      setNodePosition: state.setNodePosition,
      deleteNode: state.deleteNode,
      removeEdge: state.removeEdge,
    })),
  );

  const canvasNodes = useMemo<CanvasWorkflowNode[]>(
    () =>
      nodes.map((node) => ({
        id: node.id,
        type: node.type,
        position: getNodePosition(node.data),
        data: {
          label: getNodeLabel(node.data),
          config: getNodeConfig(node.data),
          position: getNodePosition(node.data),
        },
      })),
    [nodes],
  );

  const canvasEdges = useMemo<CanvasWorkflowEdge[]>(
    () =>
      edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
      })),
    [edges],
  );

  const onNodesChange: OnNodesChange<CanvasWorkflowNode> = (
    changes: NodeChange<CanvasWorkflowNode>[],
  ) => {
    for (const change of changes) {
      if (change.type === 'position' && change.position) {
        setNodePosition(change.id, {
          x: change.position.x,
          y: change.position.y,
        });
      }

      if (change.type === 'remove') {
        deleteNode(change.id);
      }
    }
  };

  const onEdgesChange: OnEdgesChange<CanvasWorkflowEdge> = (
    changes: EdgeChange<CanvasWorkflowEdge>[],
  ) => {
    for (const change of changes) {
      if (change.type === 'remove') {
        removeEdge(change.id);
      }
    }
  };

  const onConnect: OnConnect = (connection: Connection) => {
    if (!connection.source || !connection.target) {
      return;
    }

    connectNodes({
      source: connection.source,
      target: connection.target,
    });
  };

  const onSelectionChange: OnSelectionChangeFunc = ({ nodes: selectedNodes }) => {
    const nextSelection = selectedNodes[0]?.id ?? null;
    setSelectedNode(nextSelection);
  };

  return useMemo(
    () => ({
      nodes: canvasNodes,
      edges: canvasEdges,
      onNodesChange,
      onEdgesChange,
      onConnect,
      onSelectionChange,
    }),
    [canvasEdges, canvasNodes],
  );
};

export { useCanvasInteractions };
