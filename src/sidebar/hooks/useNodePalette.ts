import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { listNodeDefinitions } from '../../nodes/nodeRegistry';
import { useWorkflowStore } from '../../store/workflowStore';
import type { WorkflowNodeType } from '../../types/workflow';

const useNodePalette = () => {
  const { addNode } = useWorkflowStore(
    useShallow((state) => ({
      addNode: state.addNode,
    })),
  );

  const definitions = useMemo(() => listNodeDefinitions(), []);

  const addNodeFromRegistry = (type: WorkflowNodeType) => {
    const definition = definitions.find((item) => item.type === type);

    if (!definition) {
      return;
    }

    addNode(definition.type);
  };

  return {
    definitions,
    addNodeFromRegistry,
  };
};

export { useNodePalette };
