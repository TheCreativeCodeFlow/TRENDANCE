import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { simulateWorkflowGraph } from '../../services/simulation.service';
import { useWorkflowStore } from '../../store/workflowStore';
import type { SimulationResult } from '../../types/simulation';

const useSimulationRunner = () => {
  const { nodes, edges } = useWorkflowStore(
    useShallow((state) => ({
      nodes: state.nodes,
      edges: state.edges,
    })),
  );

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const response = await simulateWorkflowGraph({ nodes, edges });
      setResult(response);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    result,
    runSimulation,
  };
};

export { useSimulationRunner };
