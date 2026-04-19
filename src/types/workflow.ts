import type { Edge, Node } from '@xyflow/react';

export type WorkflowNodeType =
  | 'start'
  | 'task'
  | 'approval'
  | 'condition'
  | 'end';

export interface WorkflowPosition {
  x: number;
  y: number;
}

export type WorkflowFieldValue = string | number | boolean;

export type WorkflowNodeData = Record<string, unknown>;

export interface WorkflowNode {
  id: string;
  type: WorkflowNodeType;
  data: WorkflowNodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface WorkflowConnection {
  source: string;
  target: string;
}

export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface WorkflowExecutionStep {
  step: number;
  nodeId: string;
  type: WorkflowNodeType;
}

export interface WorkflowValidationResult {
  isValid: boolean;
  errors: string[];
}

export type CanvasNodeData = {
  label: string;
  config: Record<string, WorkflowFieldValue>;
  position: WorkflowPosition;
};

export type CanvasWorkflowNode = Node<CanvasNodeData, WorkflowNodeType>;

export type CanvasWorkflowEdge = Edge;
