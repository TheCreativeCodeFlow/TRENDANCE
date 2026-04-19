import { simulateWorkflow } from '../simulation/engine/simulateWorkflow';
import type { SimulationResult } from '../types/simulation';
import type { WorkflowGraph } from '../types/workflow';
import { serializeWorkflow } from '../workflow/engine/serializeWorkflow';

interface SimulateWorkflowPayload {
  workflowJson: string;
}

const postSimulation = async (
  payload: SimulateWorkflowPayload,
): Promise<SimulationResult> => {
  const parsedGraph = JSON.parse(payload.workflowJson) as WorkflowGraph;
  return simulateWorkflow(parsedGraph);
};

const simulateWorkflowGraph = async (
  graph: WorkflowGraph,
): Promise<SimulationResult> => {
  const workflowJson = serializeWorkflow(graph);
  return postSimulation({ workflowJson });
};

export { simulateWorkflowGraph };
