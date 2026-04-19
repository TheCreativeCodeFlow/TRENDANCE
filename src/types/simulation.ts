import type { WorkflowExecutionStep, WorkflowValidationResult } from './workflow';

export interface SimulationResult {
  valid: WorkflowValidationResult;
  steps: WorkflowExecutionStep[];
}
