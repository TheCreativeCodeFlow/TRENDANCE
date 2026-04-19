import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { getNodeDefinition } from '../../nodes/nodeRegistry';
import { useWorkflowStore } from '../../store/workflowStore';
import type { WorkflowFieldValue } from '../../types/workflow';

const useSelectedNodeConfig = () => {
  const { nodes, selectedNodeId, updateNode } = useWorkflowStore(
    useShallow((state) => ({
      nodes: state.nodes,
      selectedNodeId: state.selectedNodeId,
      updateNode: state.updateNode,
    })),
  );

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  const nodeDefinition = useMemo(
    () => (selectedNode ? getNodeDefinition(selectedNode.type) : undefined),
    [selectedNode],
  );

  const currentConfig = useMemo(() => {
    const configValue = selectedNode?.data.config;

    if (configValue && typeof configValue === 'object') {
      return configValue as Record<string, WorkflowFieldValue>;
    }

    return {};
  }, [selectedNode]);

  const updateField = (key: string, value: WorkflowFieldValue) => {
    if (!selectedNode) {
      return;
    }

    updateNode(selectedNode.id, {
      config: {
        ...currentConfig,
        [key]: value,
      },
    });
  };

  return {
    selectedNode,
    nodeDefinition,
    currentConfig,
    updateField,
  };
};

export { useSelectedNodeConfig };
