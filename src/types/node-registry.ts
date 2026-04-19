import type { NodeProps } from '@xyflow/react';
import type { ComponentType } from 'react';

import type {
  CanvasWorkflowNode,
  WorkflowNodeData,
  WorkflowNodeType,
} from './workflow';

export interface BaseFieldSchema {
  key: string;
  label: string;
  required?: boolean;
}

export interface InputFieldSchema extends BaseFieldSchema {
  type: 'input';
  inputType?: 'text' | 'email' | 'number';
  placeholder?: string;
}

export interface SelectFieldSchema extends BaseFieldSchema {
  type: 'select';
  options?: Array<{
    label: string;
    value: string;
  }>;
  optionsSource?: 'automations';
}

export interface ToggleFieldSchema extends BaseFieldSchema {
  type: 'toggle';
}

export type NodeSchemaField =
  | InputFieldSchema
  | SelectFieldSchema
  | ToggleFieldSchema;

export interface NodeDefinition {
  type: WorkflowNodeType;
  label: string;
  defaultData: WorkflowNodeData;
  schema: NodeSchemaField[];
  component: ComponentType<NodeProps<CanvasWorkflowNode>>;
}
