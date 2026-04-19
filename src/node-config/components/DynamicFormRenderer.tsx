import type { NodeSchemaField } from '../../types/node-registry';
import type { WorkflowFieldValue } from '../../types/workflow';

interface DynamicFormRendererProps {
  schema: NodeSchemaField[];
  values: Record<string, WorkflowFieldValue>;
  onFieldChange: (key: string, value: WorkflowFieldValue) => void;
  getSelectOptions: (
    field: Extract<NodeSchemaField, { type: 'select' }>,
  ) => Array<{ label: string; value: string }>;
}

const DynamicFormRenderer = ({
  schema,
  values,
  onFieldChange,
  getSelectOptions,
}: DynamicFormRendererProps) => {
  return (
    <form className="node-form" onSubmit={(event) => event.preventDefault()}>
      {schema.map((field) => {
        const value = values[field.key];

        if (field.type === 'toggle') {
          return (
            <label key={field.key} className="form-field form-field-toggle">
              <span>{field.label}</span>
              <input
                checked={Boolean(value)}
                type="checkbox"
                onChange={(event) => onFieldChange(field.key, event.target.checked)}
              />
            </label>
          );
        }

        if (field.type === 'select') {
          const options = getSelectOptions(field);

          return (
            <label key={field.key} className="form-field">
              <span>{field.label}</span>
              <select
                value={typeof value === 'string' ? value : ''}
                onChange={(event) => onFieldChange(field.key, event.target.value)}
              >
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          );
        }

        return (
          <label key={field.key} className="form-field">
            <span>{field.label}</span>
            <input
              placeholder={field.placeholder}
              type={field.inputType ?? 'text'}
              value={value?.toString() ?? ''}
              onChange={(event) => {
                const rawValue = event.target.value;

                if (field.inputType === 'number') {
                  onFieldChange(field.key, Number(rawValue || 0));
                  return;
                }

                onFieldChange(field.key, rawValue);
              }}
            />
          </label>
        );
      })}
    </form>
  );
};

export { DynamicFormRenderer };
