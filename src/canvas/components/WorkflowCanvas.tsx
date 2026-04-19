import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import { useMemo } from 'react';

import { getReactFlowNodeTypes } from '../../nodes/nodeRegistry';
import type { CanvasWorkflowEdge, CanvasWorkflowNode } from '../../types/workflow';
import { useCanvasInteractions } from '../hooks/useCanvasInteractions';

import '@xyflow/react/dist/style.css';

const WorkflowCanvasInner = () => {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onSelectionChange } =
    useCanvasInteractions();
  const nodeTypes = useMemo(() => getReactFlowNodeTypes(), []);

  return (
    <ReactFlow<CanvasWorkflowNode, CanvasWorkflowEdge>
      fitView
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onSelectionChange={onSelectionChange}
    >
      <MiniMap />
      <Controls />
      <Background />
    </ReactFlow>
  );
};

const WorkflowCanvas = () => {
  return (
    <div className="canvas-panel" aria-label="Workflow canvas">
      <ReactFlowProvider>
        <WorkflowCanvasInner />
      </ReactFlowProvider>
    </div>
  );
};

export { WorkflowCanvas };
