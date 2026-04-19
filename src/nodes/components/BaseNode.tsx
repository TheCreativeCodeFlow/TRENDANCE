import type { NodeProps } from '@xyflow/react';

import type { CanvasWorkflowNode } from '../../types/workflow';

const BaseNode = ({ data, selected }: NodeProps<CanvasWorkflowNode>) => {
  return (
    <div
      style={{
        border: selected ? '2px solid #0f766e' : '1px solid #94a3b8',
        borderRadius: 8,
        background: '#ffffff',
        minWidth: 180,
        padding: '10px 12px',
        boxShadow: selected
          ? '0 0 0 3px rgba(15, 118, 110, 0.2)'
          : '0 1px 2px rgba(15, 23, 42, 0.08)',
      }}
    >
      <strong style={{ display: 'block', marginBottom: 6 }}>{data.label}</strong>
      <small style={{ color: '#475569' }}>Type-safe registry node</small>
    </div>
  );
};

export { BaseNode };
