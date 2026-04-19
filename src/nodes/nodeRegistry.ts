import type { NodeDefinition } from '../types/node-registry';
import type { WorkflowNodeType } from '../types/workflow';

import { BaseNode } from './components/BaseNode';

const nodeRegistry: Record<WorkflowNodeType, NodeDefinition> = {
  start: {
    type: 'start',
    label: 'Start',
    defaultData: {
      label: 'Start',
      position: { x: 80, y: 80 },
      config: {
        runImmediately: true,
      },
    },
    schema: [
      {
        key: 'runImmediately',
        label: 'Run Immediately',
        type: 'toggle',
      },
    ],
    component: BaseNode,
  },
  task: {
    type: 'task',
    label: 'Task',
    defaultData: {
      label: 'Task',
      position: { x: 80, y: 80 },
      config: {
        actionId: 'send_email',
        retries: 1,
      },
    },
    schema: [
      {
        key: 'actionId',
        label: 'Action',
        type: 'select',
        optionsSource: 'automations',
      },
      {
        key: 'retries',
        label: 'Retries',
        type: 'input',
        inputType: 'number',
        placeholder: '1',
      },
    ],
    component: BaseNode,
  },
  approval: {
    type: 'approval',
    label: 'Approval',
    defaultData: {
      label: 'Approval',
      position: { x: 80, y: 80 },
      config: {
        approverRole: 'manager',
        requiresComment: true,
      },
    },
    schema: [
      {
        key: 'approverRole',
        label: 'Approver Role',
        type: 'input',
        placeholder: 'manager',
      },
      {
        key: 'requiresComment',
        label: 'Requires Comment',
        type: 'toggle',
      },
    ],
    component: BaseNode,
  },
  condition: {
    type: 'condition',
    label: 'Condition',
    defaultData: {
      label: 'Condition',
      position: { x: 80, y: 80 },
      config: {
        field: 'status',
        equals: 'approved',
      },
    },
    schema: [
      {
        key: 'field',
        label: 'Field',
        type: 'input',
        placeholder: 'status',
      },
      {
        key: 'equals',
        label: 'Equals',
        type: 'input',
        placeholder: 'approved',
      },
    ],
    component: BaseNode,
  },
  end: {
    type: 'end',
    label: 'End',
    defaultData: {
      label: 'End',
      position: { x: 80, y: 80 },
      config: {
        outcome: 'completed',
      },
    },
    schema: [
      {
        key: 'outcome',
        label: 'Outcome',
        type: 'input',
        placeholder: 'completed',
      },
    ],
    component: BaseNode,
  },
};

const getNodeDefinition = (type: WorkflowNodeType): NodeDefinition | undefined =>
  nodeRegistry[type];

const listNodeDefinitions = (): NodeDefinition[] => Object.values(nodeRegistry);

const getReactFlowNodeTypes = () =>
  Object.fromEntries(
    Object.values(nodeRegistry).map((definition) => [
      definition.type,
      definition.component,
    ]),
  );

export { getNodeDefinition, getReactFlowNodeTypes, listNodeDefinitions };
