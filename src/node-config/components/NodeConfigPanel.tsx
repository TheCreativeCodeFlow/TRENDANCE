import { DynamicFormRenderer } from './DynamicFormRenderer';
import { useSelectedNodeConfig } from '../hooks/useSelectedNodeConfig';
import { useAutomations } from '../../shared/hooks/useAutomations';
import { useWorkflowStore } from '../../store/workflowStore';

const NodeConfigPanel = () => {
  const { selectedNode, nodeDefinition, currentConfig, updateField } =
    useSelectedNodeConfig();
  const automations = useAutomations();
  const deleteNode = useWorkflowStore((state) => state.deleteNode);

  const getSelectOptions = (
    field: { options?: Array<{ label: string; value: string }>; optionsSource?: string },
  ) => {
    if (field.optionsSource === 'automations') {
      return automations.map((automation) => ({
        label: automation.label,
        value: automation.id,
      }));
    }

    return field.options ?? [];
  };

  if (!selectedNode || !nodeDefinition) {
    return (
      <aside className="config-panel" aria-label="Node configuration">
        <h2>Node Config</h2>
        <p>Select a node to configure it.</p>
      </aside>
    );
  }

  return (
    <aside className="config-panel" aria-label="Node configuration">
      <h2>{nodeDefinition.label} Config</h2>
      <p>Node ID: {selectedNode.id}</p>
      <DynamicFormRenderer
        schema={nodeDefinition.schema}
        values={currentConfig}
        onFieldChange={updateField}
        getSelectOptions={getSelectOptions}
      />
      <button type="button" onClick={() => deleteNode(selectedNode.id)}>
        Delete Node
      </button>
    </aside>
  );
};

export { NodeConfigPanel };
