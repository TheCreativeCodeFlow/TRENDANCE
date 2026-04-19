import type { SimulationResult } from '../../types/simulation';
import type { WorkflowGraph } from '../../types/workflow';
import { traverseWorkflow } from '../../workflow/engine/traverseGraph';
import { validateWorkflow } from '../../workflow/engine/validateGraph';

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const simulateWorkflow = async (
  graph: WorkflowGraph,
  delayMs = 120,
): Promise<SimulationResult> => {
  const valid = validateWorkflow(graph);

  if (!valid.isValid) {
    return {
      valid,
      steps: [],
    };
  }

  const orderedSteps = traverseWorkflow(graph);
  const steps = [] as SimulationResult['steps'];

  for (const step of orderedSteps) {
    await delay(delayMs);
    steps.push(step);
  }

  return {
    valid,
    steps,
  };
};

export { simulateWorkflow };
